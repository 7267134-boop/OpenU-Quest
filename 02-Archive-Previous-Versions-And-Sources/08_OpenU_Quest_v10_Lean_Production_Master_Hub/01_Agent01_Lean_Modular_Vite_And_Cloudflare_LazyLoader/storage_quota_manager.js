/* OpenU Quest v10 — Agent 01: Smart Offline Storage & Quota Manager
 * Namespace: window.OpenU.Wave10.StorageQuotaManager
 * Lets students download/evict individual chapters offline, monitors real browser quota,
 * and communicates with public/sw.js (zero forced local AI models).
 */
const PREF_KEY = "openu_quest_v10_offline_chapters_v1";

export class StorageQuotaManager {
  constructor(options = {}) {
    this.version = "10.0.0";
    this.agentId = "w10_01";
    this.quotaBudgetMb = options.quotaBudgetMb || 40;
    this.loader = options.loader || null;
    this.eventBus = options.eventBus || (typeof window !== "undefined" && window.OpenU && window.OpenU.EventBus) || null;
    this.savedChapters = this._loadSavedSet();
  }

  _emit(name, payload) {
    if (this.eventBus && typeof this.eventBus.emit === "function") {
      this.eventBus.emit(name, payload);
    }
  }

  _loadSavedSet() {
    const out = new Set([1]); // Chapter 1 pinned by default for instant first-time experience
    try {
      const raw = typeof localStorage !== "undefined" && localStorage.getItem(PREF_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) arr.forEach((n) => out.add(Number(n)));
      }
    } catch (_e) {}
    return out;
  }

  _persistSavedSet() {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(PREF_KEY, JSON.stringify(Array.from(this.savedChapters).sort((a, b) => a - b)));
      }
    } catch (_e) {}
  }

  _postToSw(message) {
    return new Promise((resolve) => {
      try {
        if (typeof navigator === "undefined" || !navigator.serviceWorker || !navigator.serviceWorker.controller) {
          resolve({ ok: false, offlineMode: "memory_only" });
          return;
        }
        const channel = new MessageChannel();
        const timer = setTimeout(() => resolve({ ok: false, timeout: true }), 2500);
        channel.port1.onmessage = (ev) => {
          clearTimeout(timer);
          resolve(ev.data || { ok: true });
        };
        navigator.serviceWorker.controller.postMessage(message, [channel.port2]);
      } catch (_e) {
        resolve({ ok: false });
      }
    });
  }

  async getQuotaEstimate() {
    let usageBytes = 0;
    let quotaBytes = this.quotaBudgetMb * 1024 * 1024;
    try {
      if (typeof navigator !== "undefined" && navigator.storage && typeof navigator.storage.estimate === "function") {
        const est = await navigator.storage.estimate();
        usageBytes = est.usage || 0;
        if (est.quota) quotaBytes = est.quota;
      }
    } catch (_e) {}

    return {
      usageBytes,
      quotaBytes,
      usageMb: Math.round((usageBytes / 1048576) * 100) / 100,
      budgetMb: this.quotaBudgetMb,
      savedChapters: Array.from(this.savedChapters).sort((a, b) => a - b),
    };
  }

  async prefetchChapterOffline(chapterNum, basePath = "./chunks") {
    const ch = Number(chapterNum);
    const pad = String(ch).padStart(2, "0");
    const urls = [
      `${basePath}/chapters/ch${pad}.json`,
      `${basePath}/videos/videos_ch${pad}.json`,
      `${basePath}/cast/cast_ch${pad}.json`,
      `${basePath}/backgrounds/bg_ch${pad}.json`,
    ];

    const swRes = await this._postToSw({ type: "PREFETCH_CHAPTER", chapter: ch, urls });
    if (this.loader && typeof this.loader.loadChapterBundle === "function") {
      await this.loader.loadChapterBundle(ch, { includeVideos: true, includeCast: true, prefetchNext: false }).catch(() => {});
    }
    this.savedChapters.add(ch);
    this._persistSavedSet();
    this._emit("storage:updated", { action: "prefetch", chapter: ch, swRes });
    return { ok: true, chapter: ch, swRes };
  }

  async evictChapter(chapterNum) {
    const ch = Number(chapterNum);
    const swRes = await this._postToSw({ type: "EVICT_CHAPTER", chapter: ch });
    if (this.loader && typeof this.loader.evictChapterFromRam === "function") {
      this.loader.evictChapterFromRam(ch);
    }
    this.savedChapters.delete(ch);
    this._persistSavedSet();
    this._emit("storage:evicted", { chapter: ch, swRes });
    return { ok: true, chapter: ch, swRes };
  }

  async clearAllOfflineChapters() {
    const swRes = await this._postToSw({ type: "CLEAR_CHUNKS" });
    this.savedChapters.clear();
    this._persistSavedSet();
    this._emit("storage:evicted", { chapter: "all", swRes });
    return { ok: true, swRes };
  }

  isChapterSaved(chapterNum) {
    return this.savedChapters.has(Number(chapterNum));
  }
}

export function registerStorageQuotaManager(options = {}) {
  const root = typeof window !== "undefined" ? window : globalThis;
  root.OpenU = root.OpenU || {};
  root.OpenU.Wave10 = root.OpenU.Wave10 || {};
  const instance = new StorageQuotaManager(options);
  root.OpenU.Wave10.StorageQuotaManager = instance;
  return instance;
}
