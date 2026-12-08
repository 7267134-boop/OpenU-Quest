/**
 * Courseman OTA Course Pack Manager (Native Android Filesystem + Web IndexedDB Fallback)
 * Downloads ONLY the courses the student selects, and updates ONLY changed bundles via SHA-256 delta sync.
 */
(function (global) {
  'use strict';
  const DB_NAME = 'CoursemanPacksDB';
  const DB_VER = 1;

  function hasNativeOta() {
    return !!(global.CoursemanNative && typeof global.CoursemanNative.installOrUpdateCourse === 'function');
  }

  async function clearCourseRuntimeCache() {
    try {
      if (typeof indexedDB !== 'undefined' && typeof indexedDB.deleteDatabase === 'function') {
        indexedDB.deleteDatabase('OpenUQuestV12Cache');
      }
    } catch (_) {}
    try {
      if (navigator.serviceWorker && typeof navigator.serviceWorker.getRegistrations === 'function') {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister().catch(() => false)));
      }
    } catch (_) {}
    try {
      if (typeof caches !== 'undefined' && typeof caches.keys === 'function') {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k).catch(() => false)));
      }
    } catch (_) {}
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('manifests')) db.createObjectStore('manifests', { keyPath: 'courseId' });
        if (!db.objectStoreNames.contains('files')) db.createObjectStore('files', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGet(store, key) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetAll(store) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbPut(store, val) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(val);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbDeleteCourse(courseId) {
    clearCourseRuntimeCache();
    if (hasNativeOta()) {
      try {
        return !!global.CoursemanNative.removeCourse(String(courseId));
      } catch (_) {
        return false;
      }
    }
    const db = await openDb();
    const allFiles = await idbGetAll('files');
    const tx = db.transaction(['manifests', 'files'], 'readwrite');
    tx.objectStore('manifests').delete(courseId);
    const fStore = tx.objectStore('files');
    allFiles.forEach((f) => {
      if (f.courseId === courseId) fStore.delete(f.id);
    });
    return new Promise((resolve) => { tx.oncomplete = () => resolve(true); });
  }

  async function listInstalledCourses() {
    if (hasNativeOta()) {
      try {
        const raw = global.CoursemanNative.listInstalledCourses();
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    }
    try { return await idbGetAll('manifests'); } catch (_) { return []; }
  }

  function cancelDownload() {
    if (hasNativeOta() && typeof global.CoursemanNative.cancelDownload === 'function') {
      try { global.CoursemanNative.cancelDownload(); } catch (_) {}
    }
  }

  function installOrUpdateCourseNative(apiBase, courseId, includeAudio, onProgress) {
    return new Promise((resolve, reject) => {
      global.__cmNativeDownloadProgress = (p) => {
        if (!p || String(p.courseId) !== String(courseId)) return;
        onProgress({ phase: p.phase || 'downloading', pct: Number(p.pct || 0), text: p.text || '' });
      };
      global.__cmNativeDownloadDone = async (res) => {
        if (!res || String(res.courseId) !== String(courseId)) return;
        global.__cmNativeDownloadProgress = null;
        global.__cmNativeDownloadDone = null;
        global.__cmNativeDownloadError = null;
        await clearCourseRuntimeCache();
        resolve({
          updated: !!res.updated,
          version: res.version || '1.0.0',
          downloadedCount: Number(res.downloadedCount || 0),
          downloadedBytes: Number(res.downloadedBytes || 0),
        });
      };
      global.__cmNativeDownloadError = (err) => {
        if (!err || String(err.courseId) !== String(courseId)) return;
        global.__cmNativeDownloadProgress = null;
        global.__cmNativeDownloadDone = null;
        global.__cmNativeDownloadError = null;
        reject(new Error(err.error || 'שגיאה בהורדת חבילת הקורס'));
      };
      try {
        global.CoursemanNative.installOrUpdateCourse(String(apiBase || ''), String(courseId), !!includeAudio);
      } catch (e) {
        reject(e);
      }
    });
  }

  async function installOrUpdateCourse(apiBase, courseId, opts) {
    opts = opts || {};
    const includeAudio = !!opts.includeAudio;
    const onProgress = typeof opts.onProgress === 'function' ? opts.onProgress : () => {};

    if (hasNativeOta()) {
      return installOrUpdateCourseNative(apiBase, courseId, includeAudio, onProgress);
    }

    onProgress({ phase: 'manifest', pct: 5, text: 'בודק גרסה אחרונה בענן...' });
    const mResp = await fetch(`${apiBase}/api/courses/${encodeURIComponent(courseId)}/manifest`);
    if (!mResp.ok) throw new Error('לא ניתן לטעון את מניפסט הקורס מהענן');
    const remoteManifest = await mResp.json();

    const localManifest = await idbGet('manifests', courseId);
    const localHashes = Object.create(null);
    if (localManifest && Array.isArray(localManifest.files)) {
      localManifest.files.forEach((f) => { localHashes[f.path] = f.sha256; });
    }

    const wantedFiles = (remoteManifest.files || []).filter((f) => includeAudio || f.tier === 'core');
    const deltaFiles = wantedFiles.filter((f) => localHashes[f.path] !== f.sha256);

    if (deltaFiles.length === 0 && localManifest) {
      onProgress({ phase: 'done', pct: 100, text: `הקורס כבר מעודכן לגרסה ${remoteManifest.version}!` });
      return { updated: false, version: remoteManifest.version, downloadedCount: 0 };
    }

    const totalBytes = deltaFiles.reduce((s, f) => s + (f.sizeBytes || 0), 0) || 1;
    let doneBytes = 0;

    for (let i = 0; i < deltaFiles.length; i++) {
      const f = deltaFiles[i];
      onProgress({
        phase: 'downloading',
        pct: Math.min(98, Math.round(10 + (doneBytes / totalBytes) * 88)),
        text: `מוריד ${f.path} (${i + 1}/${deltaFiles.length})...`,
      });
      const resp = await fetch(`${apiBase}/api/content/${encodeURIComponent(courseId)}/${f.path}`);
      if (!resp.ok) throw new Error(`שגיאה בהורדת ${f.path}`);
      const buf = await resp.arrayBuffer();
      await idbPut('files', {
        id: `${courseId}::${f.path}`,
        courseId,
        path: f.path,
        sha256: f.sha256,
        bytes: buf.byteLength,
        data: buf,
        savedAt: Date.now(),
      });
      doneBytes += f.sizeBytes || buf.byteLength;
    }

    await idbPut('manifests', {
      courseId,
      version: remoteManifest.version,
      includeAudio: includeAudio || !!(localManifest && localManifest.includeAudio),
      files: wantedFiles,
      installedAt: Date.now(),
    });
    clearCourseRuntimeCache();

    onProgress({ phase: 'done', pct: 100, text: `הותקן בהצלחה (גרסה ${remoteManifest.version})!` });
    return { updated: true, version: remoteManifest.version, downloadedCount: deltaFiles.length, downloadedBytes: doneBytes };
  }

  function supportsShellOta() {
    return !!(global.CoursemanNative && typeof global.CoursemanNative.installOrUpdateShell === 'function');
  }

  function installOrUpdateShell(apiBase, opts) {
    opts = opts || {};
    const onProgress = typeof opts.onProgress === 'function' ? opts.onProgress : () => {};
    if (!supportsShellOta()) {
      return Promise.reject(new Error('עדכון ממשק פנימי (OTA) דורש גרסת אפליקציה 3.0.1 ומעלה'));
    }
    return new Promise((resolve, reject) => {
      global.__cmShellUpdateProgress = (p) => {
        if (p) onProgress(p);
      };
      global.__cmShellUpdateDone = (res) => {
        global.__cmShellUpdateProgress = null;
        global.__cmShellUpdateDone = null;
        global.__cmShellUpdateError = null;
        resolve(res || { updated: true });
      };
      global.__cmShellUpdateError = (err) => {
        global.__cmShellUpdateProgress = null;
        global.__cmShellUpdateDone = null;
        global.__cmShellUpdateError = null;
        reject(new Error((err && err.error) || 'שגיאה בעדכון ממשק האפליקציה'));
      };
      try {
        global.CoursemanNative.installOrUpdateShell(String(apiBase || ''));
      } catch (e) {
        reject(e);
      }
    });
  }

  function reloadApp() {
    if (global.CoursemanNative && typeof global.CoursemanNative.reloadApp === 'function') {
      global.CoursemanNative.reloadApp();
    } else {
      global.location.reload();
    }
  }

  global.CoursePackManager = {
    isNative: hasNativeOta,
    supportsShellOta,
    installOrUpdateShell,
    reloadApp,
    clearCaches: clearCourseRuntimeCache,
    listInstalledCourses,
    installOrUpdateCourse,
    cancelDownload,
    removeCourse: idbDeleteCourse,
    getFile: (courseId, path) => idbGet('files', `${courseId}::${path}`),
  };
})(window);
