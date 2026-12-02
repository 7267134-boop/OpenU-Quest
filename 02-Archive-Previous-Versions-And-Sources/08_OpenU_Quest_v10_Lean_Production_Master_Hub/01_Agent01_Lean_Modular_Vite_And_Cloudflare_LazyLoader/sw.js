/* OpenU Quest v10 — Production Lean Service Worker
 * Strategy: Cache-First App Shell (<500KB) + On-Demand Chapter Lazy Chunks + Smart Quota Eviction
 * Strict Lean Policy: ZERO local AI model downloads (.gguf/.onnx/gemma explicitly blocked)
 */
const SHELL_CACHE = "openu-quest-v10-shell-v1";
const CHUNK_CACHE = "openu-quest-v10-chunks-v1";
const MAX_CHUNK_ENTRIES = 64;

const SHELL_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./chunks/manifest.json",
  "./chunks/config/app_config.json",
  "./chunks/cast/core_cast_hd.json",
];

const BLOCKED_AI_PATTERNS = [/\.gguf(\?|$)/i, /\.onnx(\?|$)/i, /\.safetensors(\?|$)/i, /gemma-?\d/i];

function isBlockedLocalModel(url) {
  return BLOCKED_AI_PATTERNS.some((rx) => rx.test(url));
}

function isChunkRequest(url) {
  return url.includes("/chunks/") || url.includes("chunks/");
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(
          SHELL_URLS.map((u) =>
            cache.add(new Request(u, { cache: "reload" })).catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL_CACHE, CHUNK_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

async function enforceChunkQuota(cache) {
  const keys = await cache.keys();
  if (keys.length <= MAX_CHUNK_ENTRIES) return 0;
  const excess = keys.length - MAX_CHUNK_ENTRIES;
  let removed = 0;
  for (let i = 0; i < excess; i++) {
    if (await cache.delete(keys[i])) removed++;
  }
  return removed;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = req.url || "";

  // Enforce Wave 10 Lean Policy: never cache or fetch heavy local AI model weights
  if (isBlockedLocalModel(url)) {
    event.respondWith(
      new Response(JSON.stringify({ error: "LOCAL_AI_MODELS_DISABLED_IN_WAVE10_LEAN" }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      })
    );
    return;
  }

  // Only intercept same-origin or configured R2 CDN GET requests
  if (!url.startsWith(self.location.origin) && !url.includes(".r2.dev")) {
    return;
  }

  if (isChunkRequest(url)) {
    // Cache-First for immutable chapter/video/cast/bg lazy chunks
    event.respondWith(
      caches.open(CHUNK_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const resp = await fetch(req);
        if (resp && resp.ok) {
          cache.put(req, resp.clone()).then(() => enforceChunkQuota(cache)).catch(() => {});
        }
        return resp;
      })
    );
    return;
  }

  // Cache-First with background refresh for App Shell
  event.respondWith(
    caches.open(SHELL_CACHE).then(async (cache) => {
      const hit = await cache.match(req);
      if (hit) {
        fetch(req)
          .then((fresh) => {
            if (fresh && fresh.ok) cache.put(req, fresh.clone()).catch(() => {});
          })
          .catch(() => {});
        return hit;
      }
      const resp = await fetch(req);
      if (resp && resp.ok) {
        cache.put(req, resp.clone()).catch(() => {});
      }
      return resp;
    })
  );
});

self.addEventListener("message", (event) => {
  const msg = event.data || {};
  const reply = (payload) => {
    if (event.ports && event.ports[0]) {
      event.ports[0].postMessage(payload);
    } else if (event.source && typeof event.source.postMessage === "function") {
      event.source.postMessage(payload);
    }
  };

  if (msg.type === "SKIP_WAITING") {
    self.skipWaiting();
    reply({ ok: true, type: "SKIP_WAITING_ACK" });
    return;
  }

  if (msg.type === "EVICT_CHAPTER" && msg.chapter != null) {
    const pad = String(msg.chapter).padStart(2, "0");
    const token = `ch${pad}.json`;
    event.waitUntil(
      caches.open(CHUNK_CACHE).then(async (cache) => {
        const keys = await cache.keys();
        let evicted = 0;
        for (const req of keys) {
          if (req.url.includes(token)) {
            if (await cache.delete(req)) evicted++;
          }
        }
        reply({ ok: true, chapter: Number(msg.chapter), evicted });
      })
    );
    return;
  }

  if (msg.type === "PREFETCH_CHAPTER" && Array.isArray(msg.urls)) {
    event.waitUntil(
      caches.open(CHUNK_CACHE).then(async (cache) => {
        let cached = 0;
        for (const u of msg.urls) {
          if (isBlockedLocalModel(u)) continue;
          try {
            const hit = await cache.match(u);
            if (!hit) {
              const resp = await fetch(u);
              if (resp && resp.ok) {
                await cache.put(u, resp.clone());
                cached++;
              }
            }
          } catch (_e) {}
        }
        await enforceChunkQuota(cache);
        reply({ ok: true, cached });
      })
    );
    return;
  }

  if (msg.type === "CLEAR_CHUNKS") {
    event.waitUntil(
      caches.delete(CHUNK_CACHE).then((deleted) => {
        reply({ ok: true, deleted });
      })
    );
    return;
  }

  if (msg.type === "GET_CACHE_STATS") {
    event.waitUntil(
      caches.open(CHUNK_CACHE).then(async (cache) => {
        const keys = await cache.keys();
        const urls = keys.map((k) => k.url);
        reply({ ok: true, cacheName: CHUNK_CACHE, count: urls.length, urls });
      })
    );
  }
});
