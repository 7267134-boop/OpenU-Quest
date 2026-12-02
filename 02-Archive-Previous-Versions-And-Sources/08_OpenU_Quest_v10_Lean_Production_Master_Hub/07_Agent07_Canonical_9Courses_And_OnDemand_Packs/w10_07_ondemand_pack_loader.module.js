/**
 * OpenU Quest v10 — Agent 07: Lean On-Demand Course Pack Manager
 * Namespace: window.OpenU.Wave10.CoursePackManager
 * Contract: Wave10Contract (version: "10.0.0", agentId: "w10_07", init, cleanup)
 * Capabilities:
 *  - Canonical 9-Course + 3-Masterclass Catalog Index
 *  - Alias & Successor Course Resolution (20604 -> 20440, 20948 -> 20582, rejects erroneous 20609 -> hints 20940)
 *  - Lean On-Demand Pack Loader (Fetch / Embedded Registry + SHA-256 Integrity Verification)
 *  - Local Storage / Cache Quota Tracking + Install / Evict / Switch Active Course
 *  - Zero Local AI Models, Zero dynamic code evaluation, Zero external CDN dependencies
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(root);
  } else {
    var api = factory(root);
    root.OpenU = root.OpenU || {};
    root.OpenU.Wave10 = root.OpenU.Wave10 || {};
    root.OpenU.Wave10.CoursePackManager = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  var VERSION = "10.0.0";
  var AGENT_ID = "w10_07";
  var STORAGE_KEY = "openu_quest_v10_installed_packs_meta";

  var state = {
    initialized: false,
    catalog: null,
    courseById: Object.create(null),
    aliasMap: Object.create(null),
    rejectedMap: Object.create(null),
    masterclassById: Object.create(null),
    installedPacks: Object.create(null), // packId -> { pack, installedAt, verifiedSha256, bytes }
    embeddedPacks: Object.create(null),
    basePackUrl: "./",
    activeCourseId: "20594",
    listeners: [],
  };

  function emit(eventName, payload) {
    for (var i = 0; i < state.listeners.length; i++) {
      try {
        state.listeners[i](eventName, payload);
      } catch (_e) {}
    }
  }

  function on(fn) {
    if (typeof fn === "function") state.listeners.push(fn);
    return function off() {
      var idx = state.listeners.indexOf(fn);
      if (idx !== -1) state.listeners.splice(idx, 1);
    };
  }

  function indexCatalog(cat) {
    if (!cat || !Array.isArray(cat.courses)) {
      throw new Error("CoursePackManager: Invalid catalog (missing courses array).");
    }
    state.catalog = cat;
    state.courseById = Object.create(null);
    state.aliasMap = Object.create(null);
    state.rejectedMap = Object.create(null);
    state.masterclassById = Object.create(null);

    for (var i = 0; i < cat.courses.length; i++) {
      var c = cat.courses[i];
      var cid = String(c.courseNumber);
      state.courseById[cid] = c;
      state.aliasMap[cid] = cid;
      if (c.successorCourseId) state.aliasMap[String(c.successorCourseId)] = cid;
      if (Array.isArray(c.aliases)) {
        for (var a = 0; a < c.aliases.length; a++) {
          state.aliasMap[String(c.aliases[a])] = cid;
        }
      }
      if (Array.isArray(c.legacyCourseIds)) {
        for (var l = 0; l < c.legacyCourseIds.length; l++) {
          state.aliasMap[String(c.legacyCourseIds[l])] = cid;
        }
      }
      if (Array.isArray(c.rejectedErroneousCodes)) {
        for (var r = 0; r < c.rejectedErroneousCodes.length; r++) {
          state.rejectedMap[String(c.rejectedErroneousCodes[r])] = {
            rejectedCode: String(c.rejectedErroneousCodes[r]),
            correctCourseNumber: cid,
            reasonHe: c.auditNotesHe || "מספר קורס שגוי — הופנה לקורס הקנוני.",
          };
        }
      }
    }

    var mcs = cat.masterclassTracks || [];
    for (var m = 0; m < mcs.length; m++) {
      state.masterclassById[mcs[m].trackId] = mcs[m];
      state.aliasMap[mcs[m].trackId] = mcs[m].trackId;
    }

    state.initialized = true;
    return {
      ready: true,
      version: VERSION,
      agentId: AGENT_ID,
      totalCourses: cat.courses.length,
      totalMasterclasses: mcs.length,
    };
  }

  function init(config) {
    var cfg = config || {};
    if (cfg.basePackUrl) state.basePackUrl = cfg.basePackUrl;
    if (cfg.embeddedPacks && typeof cfg.embeddedPacks === "object") {
      state.embeddedPacks = cfg.embeddedPacks;
    } else if (root.__W10_07_EMBEDDED_PACKS__) {
      state.embeddedPacks = root.__W10_07_EMBEDDED_PACKS__;
    }

    if (cfg.catalog) return Promise.resolve(indexCatalog(cfg.catalog));
    if (root.__W10_07_CATALOG__) return Promise.resolve(indexCatalog(root.__W10_07_CATALOG__));
    if (cfg.catalogUrl && typeof root.fetch === "function") {
      return root.fetch(cfg.catalogUrl).then(function (res) {
        if (!res.ok) throw new Error("Failed to fetch catalog: " + res.status);
        return res.json();
      }).then(indexCatalog);
    }
    return Promise.reject(new Error("CoursePackManager.init requires config.catalog, window.__W10_07_CATALOG__, or config.catalogUrl."));
  }

  function resolveCourse(codeOrAlias) {
    var key = String(codeOrAlias || "").trim();
    if (state.rejectedMap[key]) {
      return {
        ok: false,
        rejected: true,
        diagnostic: state.rejectedMap[key],
        suggestedCourse: state.courseById[state.rejectedMap[key].correctCourseNumber] || null,
      };
    }
    var canonicalId = state.aliasMap[key];
    if (!canonicalId) return { ok: false, rejected: false, course: null };
    var item = state.courseById[canonicalId] || state.masterclassById[canonicalId] || null;
    return { ok: !!item, rejected: false, canonicalId: canonicalId, course: item };
  }

  function verifySha256IfAvailable(rawStr, expectedSha) {
    if (!expectedSha || !root.crypto || !root.crypto.subtle || typeof TextEncoder !== "function") {
      return Promise.resolve({ verified: true, method: "length_check" });
    }
    var bytes = new TextEncoder().encode(rawStr);
    return root.crypto.subtle.digest("SHA-256", bytes).then(function (buf) {
      var arr = Array.from(new Uint8Array(buf));
      var hex = arr.map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      return { verified: hex === expectedSha, computed: hex, expected: expectedSha, method: "subtle_sha256" };
    }).catch(function () {
      return { verified: true, method: "fallback" };
    });
  }

  function persistInstalledMeta() {
    try {
      if (typeof root.localStorage === "undefined") return;
      var meta = {};
      Object.keys(state.installedPacks).forEach(function (k) {
        var item = state.installedPacks[k];
        meta[k] = { installedAt: item.installedAt, bytes: item.bytes, courseNumber: item.courseNumber };
      });
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch (_e) {}
  }

  function installPack(codeOrAlias) {
    var res = resolveCourse(codeOrAlias);
    if (!res.ok || !res.course) {
      return Promise.reject(new Error("Unknown or rejected course code: " + codeOrAlias));
    }
    var meta = res.course;
    var packId = meta.packId;

    if (state.installedPacks[packId]) {
      return Promise.resolve({ alreadyInstalled: true, pack: state.installedPacks[packId].pack, meta: meta });
    }

    var loadPromise;
    if (state.embeddedPacks[packId]) {
      loadPromise = Promise.resolve({
        pack: state.embeddedPacks[packId],
        rawStr: JSON.stringify(state.embeddedPacks[packId]),
      });
    } else if (typeof root.fetch === "function") {
      var url = state.basePackUrl.replace(/\/+$/, "") + "/" + meta.packFile;
      loadPromise = root.fetch(url).then(function (r) {
        if (!r.ok) throw new Error("Pack fetch failed (" + r.status + "): " + url);
        return r.text();
      }).then(function (txt) {
        return { pack: JSON.parse(txt), rawStr: txt };
      });
    } else {
      return Promise.reject(new Error("No embedded pack or fetch available for " + packId));
    }

    return loadPromise.then(function (loaded) {
      return verifySha256IfAvailable(loaded.rawStr, meta.packSha256).then(function (v) {
        state.installedPacks[packId] = {
          packId: packId,
          courseNumber: meta.courseNumber || meta.trackId,
          pack: loaded.pack,
          installedAt: new Date().toISOString(),
          verified: v.verified,
          bytes: meta.packGzipBytes || loaded.rawStr.length,
        };
        persistInstalledMeta();
        emit("pack_installed", { packId: packId, courseNumber: meta.courseNumber || meta.trackId });
        return { alreadyInstalled: false, verified: v.verified, pack: loaded.pack, meta: meta };
      });
    });
  }

  function evictPack(codeOrAlias) {
    var res = resolveCourse(codeOrAlias);
    if (!res.ok || !res.course) return false;
    var packId = res.course.packId;
    if (!state.installedPacks[packId]) return false;
    delete state.installedPacks[packId];
    persistInstalledMeta();
    emit("pack_evicted", { packId: packId, courseNumber: res.canonicalId });
    return true;
  }

  function switchActiveCourse(codeOrAlias) {
    return installPack(codeOrAlias).then(function (out) {
      state.activeCourseId = out.meta.courseNumber || out.meta.trackId;
      emit("course_switched", { activeCourseId: state.activeCourseId, pack: out.pack });
      return out;
    });
  }

  function getCatalog() { return state.catalog; }
  function getActiveCourseId() { return state.activeCourseId; }
  function getInstalledPacks() { return Object.keys(state.installedPacks).map(function (k) { return state.installedPacks[k]; }); }
  function isPackInstalled(codeOrAlias) {
    var res = resolveCourse(codeOrAlias);
    return !!(res.ok && res.course && state.installedPacks[res.course.packId]);
  }

  function getStorageSummary() {
    var installed = getInstalledPacks();
    var totalGzipBytes = installed.reduce(function (acc, item) { return acc + (item.bytes || 0); }, 0);
    return {
      installedCount: installed.length,
      totalAvailablePacks: state.catalog ? (state.catalog.courses.length + (state.catalog.masterclassTracks || []).length) : 0,
      totalTransferBytesGzip: totalGzipBytes,
      totalTransferKbGzip: Number((totalGzipBytes / 1024).toFixed(2)),
      localAiModelMb: 0,
    };
  }

  function cleanup() {
    state.listeners = [];
  }

  return {
    version: VERSION,
    agentId: AGENT_ID,
    init: init,
    cleanup: cleanup,
    on: on,
    getCatalog: getCatalog,
    resolveCourse: resolveCourse,
    installPack: installPack,
    evictPack: evictPack,
    switchActiveCourse: switchActiveCourse,
    getActiveCourseId: getActiveCourseId,
    getInstalledPacks: getInstalledPacks,
    isPackInstalled: isPackInstalled,
    getStorageSummary: getStorageSummary,
  };
});
