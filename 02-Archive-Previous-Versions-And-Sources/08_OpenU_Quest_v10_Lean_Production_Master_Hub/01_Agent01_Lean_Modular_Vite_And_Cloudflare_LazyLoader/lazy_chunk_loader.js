/* OpenU Quest v10 — Agent 01: Production Lazy Chunk Loader
 * Namespace: window.OpenU.Wave10.LazyChunkLoader
 * Features:
 *  - Per-chapter lazy loading (ch01..ch10, videos_chXX, cast_chXX, bg_chXX, exams_pack_X)
 *  - Cloudflare R2 CDN base URL + automatic local Cloudflare Pages fallback
 *  - Bounded LRU RAM Cache (keeps mobile WebView memory lean)
 *  - Request deduplication, AbortController, exponential backoff retry, idle prefetching
 *  - Zero local AI model downloads
 */
export class LazyChunkLoader {
  constructor(options = {}) {
    this.version = "10.0.0";
    this.agentId = "w10_01";
    this.basePath = options.basePath || "./chunks";
    this.r2BaseUrl = options.r2BaseUrl || "";
    this.maxRamEntries = Math.max(2, options.maxRamEntries || 8);
    this.eventBus = options.eventBus || (typeof window !== "undefined" && window.OpenU && window.OpenU.EventBus) || null;
    this.inlineRegistry = options.inlineRegistry || (typeof window !== "undefined" && window.OpenU_V10_INLINE_CHUNKS) || null;

    this.manifest = null;
    this.ramCache = new Map(); // key -> { data, bytes, ts }
    this.inFlight = new Map(); // key -> Promise
    this.controllers = new Set();
    this.metrics = {
      cacheHits: 0,
      networkFetches: 0,
      inlineHits: 0,
      bytesLoaded: 0,
      lastLoadMs: 0,
      r2Fallbacks: 0,
    };
  }

  _emit(name, payload) {
    if (this.eventBus && typeof this.eventBus.emit === "function") {
      this.eventBus.emit(name, payload);
    }
  }

  _touchLru(key, entry) {
    if (this.ramCache.has(key)) this.ramCache.delete(key);
    this.ramCache.set(key, entry);
    while (this.ramCache.size > this.maxRamEntries) {
      const oldestKey = this.ramCache.keys().next().value;
      this.ramCache.delete(oldestKey);
    }
  }

  _buildUrls(relPath) {
    const cleanRel = String(relPath).replace(/^\/+/, "");
    const localUrl = `${this.basePath.replace(/\/+$/, "")}/${cleanRel}`;
    if (this.r2BaseUrl) {
      return [`${this.r2BaseUrl.replace(/\/+$/, "")}/${cleanRel}`, localUrl];
    }
    return [localUrl];
  }

  async _fetchJsonWithRetry(relPath, retries = 2) {
    // Support zero-network standalone preview mode (preview_ch01.html)
    if (this.inlineRegistry && Object.prototype.hasOwnProperty.call(this.inlineRegistry, relPath)) {
      this.metrics.inlineHits++;
      return { data: this.inlineRegistry[relPath], bytes: 0 };
    }

    const urls = this._buildUrls(relPath);
    let lastErr = null;

    for (let uIdx = 0; uIdx < urls.length; uIdx++) {
      const url = urls[uIdx];
      for (let attempt = 0; attempt <= retries; attempt++) {
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        if (controller) this.controllers.add(controller);
        try {
          const resp = await fetch(url, {
            method: "GET",
            credentials: "same-origin",
            signal: controller ? controller.signal : undefined,
          });
          if (!resp.ok) {
            throw new Error(`HTTP ${resp.status} for ${url}`);
          }
          const text = await resp.text();
          const data = JSON.parse(text);
          return { data, bytes: text.length };
        } catch (err) {
          lastErr = err;
          if (err && err.name === "AbortError") throw err;
          if (attempt < retries) {
            await new Promise((r) => setTimeout(r, 120 * Math.pow(2, attempt)));
          }
        } finally {
          if (controller) this.controllers.delete(controller);
        }
      }
      if (uIdx === 0 && urls.length > 1) {
        this.metrics.r2Fallbacks++;
      }
    }
    throw lastErr || new Error(`Failed to load chunk: ${relPath}`);
  }

  async loadChunk(relPath) {
    if (this.ramCache.has(relPath)) {
      this.metrics.cacheHits++;
      const hit = this.ramCache.get(relPath);
      this._touchLru(relPath, hit);
      return hit.data;
    }

    if (this.inFlight.has(relPath)) {
      return this.inFlight.get(relPath);
    }

    const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
    this._emit("chunk:loading", { relPath });

    const promise = this._fetchJsonWithRetry(relPath)
      .then(({ data, bytes }) => {
        const dt = (typeof performance !== "undefined" ? performance.now() : Date.now()) - t0;
        this.metrics.networkFetches++;
        this.metrics.bytesLoaded += bytes;
        this.metrics.lastLoadMs = Math.round(dt * 10) / 10;
        this._touchLru(relPath, { data, bytes, ts: Date.now() });
        this._emit("chunk:loaded", { relPath, bytes, loadMs: this.metrics.lastLoadMs });
        return data;
      })
      .catch((err) => {
        this._emit("chunk:error", { relPath, message: String(err && err.message ? err.message : err) });
        throw err;
      })
      .finally(() => {
        this.inFlight.delete(relPath);
      });

    this.inFlight.set(relPath, promise);
    return promise;
  }

  async loadManifest() {
    if (this.manifest) return this.manifest;
    this.manifest = await this.loadChunk("manifest.json");
    return this.manifest;
  }

  async loadChapterBundle(chapterNum, opts = {}) {
    const ch = Number(chapterNum);
    const pad = String(ch).padStart(2, "0");
    const tasks = [this.loadChunk(`chapters/ch${pad}.json`)];
    if (opts.includeVideos !== false) tasks.push(this.loadChunk(`videos/videos_ch${pad}.json`).catch(() => null));
    if (opts.includeCast !== false) tasks.push(this.loadChunk(`cast/cast_ch${pad}.json`).catch(() => null));
    if (opts.includeBackgrounds === true) tasks.push(this.loadChunk(`backgrounds/bg_ch${pad}.json`).catch(() => null));

    const [chapterData, videosData, castData, bgData] = await Promise.all(tasks);

    // Gentle idle prefetch of next chapter if network is not in Save-Data mode
    if (opts.prefetchNext !== false && ch < 10) {
      this.scheduleIdlePrefetch(ch + 1);
    }

    return {
      chapter: ch,
      chapterData,
      videosData,
      castData,
      bgData,
    };
  }

  async loadExamPack(packIndex = 1) {
    return this.loadChunk(`exams/exams_pack_${packIndex}.json`);
  }

  async loadCoreCastHd() {
    return this.loadChunk("cast/core_cast_hd.json");
  }

  scheduleIdlePrefetch(nextChapterNum) {
    try {
      const conn = typeof navigator !== "undefined" && navigator.connection;
      if (conn && (conn.saveData || conn.effectiveType === "2g")) return;
      const pad = String(nextChapterNum).padStart(2, "0");
      const rel = `chapters/ch${pad}.json`;
      if (this.ramCache.has(rel) || this.inFlight.has(rel)) return;

      const run = () => {
        this.loadChunk(rel).catch(() => {});
      };
      if (typeof requestIdleCallback === "function") {
        requestIdleCallback(run, { timeout: 2500 });
      } else {
        setTimeout(run, 1200);
      }
    } catch (_e) {}
  }

  evictChapterFromRam(chapterNum) {
    const pad = String(chapterNum).padStart(2, "0");
    const token = `ch${pad}.json`;
    let removed = 0;
    for (const k of Array.from(this.ramCache.keys())) {
      if (k.includes(token)) {
        this.ramCache.delete(k);
        removed++;
      }
    }
    return removed;
  }

  cleanup() {
    for (const c of this.controllers) {
      try {
        c.abort();
      } catch (_e) {}
    }
    this.controllers.clear();
    this.inFlight.clear();
  }

  getHealthStatus() {
    return {
      ok: true,
      version: this.version,
      agentId: this.agentId,
      ramCachedEntries: this.ramCache.size,
      maxRamEntries: this.maxRamEntries,
      inFlightCount: this.inFlight.size,
      metrics: { ...this.metrics },
    };
  }
}

export function registerLazyChunkLoader(options = {}) {
  const root = typeof window !== "undefined" ? window : globalThis;
  root.OpenU = root.OpenU || {};
  root.OpenU.Wave10 = root.OpenU.Wave10 || {};
  const instance = new LazyChunkLoader(options);
  root.OpenU.Wave10.LazyChunkLoader = instance;
  return instance;
}
