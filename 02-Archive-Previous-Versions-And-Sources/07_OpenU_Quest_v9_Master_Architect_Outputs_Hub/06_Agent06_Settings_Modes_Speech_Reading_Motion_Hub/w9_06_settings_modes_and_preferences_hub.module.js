/**
 * OpenU Quest Wave 9 — Agent 06
 * Settings, Modes, Speech, Reading, Motion, Audio Mixer & Accessibility Preferences Hub
 *
 * File: w9_06_settings_modes_and_preferences_hub.module.js
 * Namespace: window.OpenU.Wave9.SettingsAndModesHub
 * Contract: Wave9Contract v9.0.0 (version, agentId, init, mount, cleanup, getHealthStatus)
 * Security: 100% Vanilla JS, zero dynamic code evaluation, zero external CDN dependencies
 */
(function(globalScope) {
  "use strict";

  var VERSION = "9.0.0";
  var AGENT_ID = "w9_06";
  var STORAGE_KEY = "openu_quest_v9_preferences";
  var IDB_NAME = "OpenUQuestV9PrefsDB";
  var IDB_STORE = "preferences";
  var IDB_RECORD_KEY = "active_user_settings";

  var DEFAULTS = {
    activePreset: "deep_relaxed",
    speechAutoRead: true,
    speechRate: 1.0,
    characterPauseMs: 450,
    microVideoNarration: true,
    textStreamSpeed: "natural",
    fontSize: "M",
    lineSpacing: "normal",
    readingFocusMode: false,
    quickSummaryMode: false,
    motionLevel: "full",
    characterBounce: true,
    backdropParticles: true,
    backdropParallax: true,
    hapticsEnabled: true,
    masterVolume: 85,
    masterMuted: false,
    voicesVolume: 95,
    voicesMuted: false,
    musicVolume: 45,
    musicMuted: false,
    sfxVolume: 75,
    sfxMuted: false,
    themeMode: "day",
    quietStudyMode: false,
    oneHandMode: false
  };

  var SMART_PRESETS = {
    deep_relaxed: {
      id: "deep_relaxed",
      titleHe: "לימוד עמוק ונינוח",
      icon: "🌿",
      descriptionHe: "קצב דיבור רגוע, קריאה מרווחת ומוזיקת רקע עדינה.",
      values: {
        speechAutoRead: true, speechRate: 0.85, characterPauseMs: 600, microVideoNarration: true,
        textStreamSpeed: "natural", fontSize: "M", lineSpacing: "relaxed",
        readingFocusMode: false, quickSummaryMode: false,
        motionLevel: "balanced", characterBounce: true, backdropParticles: true, backdropParallax: true,
        masterVolume: 80, masterMuted: false, voicesVolume: 95, voicesMuted: false,
        musicVolume: 35, musicMuted: false, sfxVolume: 65, sfxMuted: false,
        quietStudyMode: false, oneHandMode: false
      }
    },
    exam_sprint: {
      id: "exam_sprint",
      titleHe: "מרתון חזרה מהיר לפני מבחן",
      icon: "⚡",
      descriptionHe: "טקסט מיידי, דיבור זריז, סיכום מהיר ומיקוד קריאה.",
      values: {
        speechAutoRead: true, speechRate: 1.15, characterPauseMs: 200, microVideoNarration: true,
        textStreamSpeed: "instant", fontSize: "M", lineSpacing: "compact",
        readingFocusMode: true, quickSummaryMode: true,
        motionLevel: "reduced", characterBounce: false, backdropParticles: false, backdropParallax: false,
        masterVolume: 85, masterMuted: false, voicesVolume: 100, voicesMuted: false,
        musicVolume: 15, musicMuted: false, sfxVolume: 50, sfxMuted: false,
        quietStudyMode: false, oneHandMode: false
      }
    },
    quiet_library: {
      id: "quiet_library",
      titleHe: "מצב שקט לספרייה או רכבת",
      icon: "🤫",
      descriptionHe: "ללא שמע, כתוביות מודגשות, גופן גדול וניווט ביד אחת.",
      values: {
        speechAutoRead: false, speechRate: 1.0, characterPauseMs: 300, microVideoNarration: false,
        textStreamSpeed: "fast", fontSize: "L", lineSpacing: "relaxed",
        readingFocusMode: true, quickSummaryMode: false,
        motionLevel: "balanced", characterBounce: true, backdropParticles: true, backdropParallax: true,
        masterVolume: 0, masterMuted: true, voicesMuted: true, musicMuted: true, sfxMuted: true,
        quietStudyMode: true, oneHandMode: true
      }
    },
    full_arcade: {
      id: "full_arcade",
      titleHe: "חוויית ארקייד מלאה",
      icon: "🎮",
      descriptionHe: "אנימציות מלאות, חלקיקי רקע, עומק תנועה, רטט ומיקס שמע עשיר.",
      values: {
        speechAutoRead: true, speechRate: 1.0, characterPauseMs: 350, microVideoNarration: true,
        textStreamSpeed: "natural", fontSize: "M", lineSpacing: "normal",
        readingFocusMode: false, quickSummaryMode: false,
        motionLevel: "full", characterBounce: true, backdropParticles: true, backdropParallax: true,
        hapticsEnabled: true,
        masterVolume: 95, masterMuted: false, voicesVolume: 100, voicesMuted: false,
        musicVolume: 65, musicMuted: false, sfxVolume: 90, sfxMuted: false,
        quietStudyMode: false, oneHandMode: false
      }
    }
  };

  var FONT_SCALES = { S: 0.9, M: 1.0, L: 1.14, XL: 1.28 };
  var LINE_HEIGHTS = { compact: 1.4, normal: 1.6, relaxed: 1.85 };
  var STREAM_MS = { slow: 36, natural: 20, fast: 9, instant: 0 };

  var state = {
    initialized: false,
    settings: cloneObj(DEFAULTS),
    storageBackend: "memory",
    drawerOpen: false,
    activeTab: "presets",
    resetConfirmOpen: false,
    exportAreaOpen: false,
    styleEl: null,
    drawerRoot: null,
    quickDockBtn: null,
    keyHandler: null,
    unsubCallbacks: [],
    lastSavedAt: null
  };

  function cloneObj(o) {
    var out = {};
    for (var k in o) {
      if (Object.prototype.hasOwnProperty.call(o, k)) out[k] = o[k];
    }
    return out;
  }

  function ensureEventBus() {
    globalScope.OpenU = globalScope.OpenU || {};
    if (!globalScope.OpenU.EventBus) {
      var map = {};
      globalScope.OpenU.EventBus = {
        on: function(evt, fn) {
          if (!map[evt]) map[evt] = [];
          map[evt].push(fn);
          return function off() {
            var arr = map[evt];
            if (!arr) return;
            var idx = arr.indexOf(fn);
            if (idx !== -1) arr.splice(idx, 1);
          };
        },
        emit: function(evt, payload) {
          var arr = map[evt];
          if (!arr) return;
          for (var i = 0; i < arr.length; i++) {
            try { arr[i](payload); } catch (e) {}
          }
        }
      };
    }
    return globalScope.OpenU.EventBus;
  }

  function computeEffectiveAudio(s) {
    var quiet = Boolean(s.quietStudyMode || s.masterMuted);
    var m = quiet ? 0 : Math.max(0, Math.min(1, (Number(s.masterVolume) || 0) / 100));
    var v = (quiet || s.voicesMuted) ? 0 : m * Math.max(0, Math.min(1, (Number(s.voicesVolume) || 0) / 100));
    var mu = (quiet || s.musicMuted) ? 0 : m * Math.max(0, Math.min(1, (Number(s.musicVolume) || 0) / 100));
    var sf = (quiet || s.sfxMuted) ? 0 : m * Math.max(0, Math.min(1, (Number(s.sfxVolume) || 0) / 100));
    return {
      master: Number(m.toFixed(3)),
      voices: Number(v.toFixed(3)),
      music: Number(mu.toFixed(3)),
      sfx: Number(sf.toFixed(3)),
      mutedAll: quiet
    };
  }

  function sanitizeSettings(candidate) {
    var next = cloneObj(DEFAULTS);
    if (!candidate || typeof candidate !== "object") return next;
    for (var k in DEFAULTS) {
      if (!Object.prototype.hasOwnProperty.call(candidate, k)) continue;
      var defVal = DEFAULTS[k];
      var val = candidate[k];
      if (typeof defVal === "boolean") {
        next[k] = Boolean(val);
      } else if (typeof defVal === "number") {
        var n = Number(val);
        if (!isNaN(n)) next[k] = n;
      } else if (typeof defVal === "string") {
        next[k] = String(val);
      }
    }
    /* Clamp bounds */
    var allowedRates = [0.7, 0.85, 1.0, 1.15, 1.3];
    if (allowedRates.indexOf(next.speechRate) === -1) next.speechRate = 1.0;
    next.characterPauseMs = Math.max(150, Math.min(1200, Math.round(next.characterPauseMs)));
    ["masterVolume", "voicesVolume", "musicVolume", "sfxVolume"].forEach(function(vk) {
      next[vk] = Math.max(0, Math.min(100, Math.round(next[vk])));
    });
    if (!FONT_SCALES[next.fontSize]) next.fontSize = "M";
    if (!LINE_HEIGHTS[next.lineSpacing]) next.lineSpacing = "normal";
    if (typeof STREAM_MS[next.textStreamSpeed] !== "number") next.textStreamSpeed = "natural";
    if (["full", "balanced", "reduced"].indexOf(next.motionLevel) === -1) next.motionLevel = "full";
    if (["day", "night", "high_contrast"].indexOf(next.themeMode) === -1) next.themeMode = "day";
    return next;
  }

  /* Triple-Fallback Persistence: IndexedDB -> Safe localStorage -> Memory */
  function loadFromLocalStorage() {
    try {
      if (typeof globalScope.localStorage === "undefined") return null;
      var raw = globalScope.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      state.storageBackend = "localStorage";
      return sanitizeSettings(JSON.parse(raw));
    } catch (e) {
      return null;
    }
  }

  function saveToLocalStorage(s) {
    try {
      if (typeof globalScope.localStorage !== "undefined") {
        globalScope.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
        state.storageBackend = "localStorage";
      }
    } catch (e) {}
  }

  function saveToIndexedDb(s) {
    try {
      if (typeof globalScope.indexedDB === "undefined") return;
      var req = globalScope.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function(ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = function(ev) {
        try {
          var db = ev.target.result;
          var tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put(s, IDB_RECORD_KEY);
          state.storageBackend = "indexedDB";
          db.close();
        } catch (err) {}
      };
    } catch (e) {}
  }

  function loadFromIndexedDb(callback) {
    try {
      if (typeof globalScope.indexedDB === "undefined") {
        if (callback) callback(null);
        return;
      }
      var req = globalScope.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function(ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = function(ev) {
        try {
          var db = ev.target.result;
          var tx = db.transaction(IDB_STORE, "readonly");
          var getReq = tx.objectStore(IDB_STORE).get(IDB_RECORD_KEY);
          getReq.onsuccess = function() {
            var val = getReq.result ? sanitizeSettings(getReq.result) : null;
            if (val) state.storageBackend = "indexedDB";
            db.close();
            if (callback) callback(val);
          };
          getReq.onerror = function() {
            db.close();
            if (callback) callback(null);
          };
        } catch (err) {
          if (callback) callback(null);
        }
      };
      req.onerror = function() {
        if (callback) callback(null);
      };
    } catch (e) {
      if (callback) callback(null);
    }
  }

  function persistSettings() {
    state.lastSavedAt = new Date().toISOString();
    saveToLocalStorage(state.settings);
    saveToIndexedDb(state.settings);
    ensureEventBus().emit("db:sync", {
      source: AGENT_ID,
      type: "preferences",
      savedAt: state.lastSavedAt
    });
  }

  function applyToDocument(s) {
    if (typeof document === "undefined" || !document.documentElement) return;
    var root = document.documentElement;
    var effAudio = computeEffectiveAudio(s);
    root.style.setProperty("--ou-font-scale", String(FONT_SCALES[s.fontSize] || 1.0));
    root.style.setProperty("--ou-line-height", String(LINE_HEIGHTS[s.lineSpacing] || 1.6));
    root.style.setProperty("--ou-text-stream-ms", String(STREAM_MS[s.textStreamSpeed]));
    root.style.setProperty("--ou-speech-rate", String(s.speechRate));
    root.style.setProperty("--ou-master-vol", String(effAudio.master));
    root.style.setProperty("--ou-voices-vol", String(effAudio.voices));
    root.style.setProperty("--ou-music-vol", String(effAudio.music));
    root.style.setProperty("--ou-sfx-vol", String(effAudio.sfx));

    if (!document.body) return;
    var b = document.body;
    b.classList.remove("ou-theme-day", "ou-theme-night", "ou-theme-high-contrast", "night");
    if (s.themeMode === "night") {
      b.classList.add("ou-theme-night", "night");
    } else if (s.themeMode === "high_contrast") {
      b.classList.add("ou-theme-high-contrast");
    } else {
      b.classList.add("ou-theme-day");
    }

    b.classList.remove("ou-motion-full", "ou-motion-balanced", "ou-motion-reduced");
    b.classList.add("ou-motion-" + s.motionLevel);

    b.classList.toggle("ou-reading-focus", Boolean(s.readingFocusMode));
    b.classList.toggle("ou-quick-summary", Boolean(s.quickSummaryMode));
    b.classList.toggle("ou-quiet-study", Boolean(s.quietStudyMode));
    b.classList.toggle("ou-one-hand-mode", Boolean(s.oneHandMode));
    b.classList.toggle("ou-no-char-bounce", !s.characterBounce);

    /* Bridge cleanly to Wave 8 DynamicWorldBackdrop if mounted */
    if (globalScope.OpenU && globalScope.OpenU.Wave8 && globalScope.OpenU.Wave8.DynamicWorldBackdrop) {
      var bd = globalScope.OpenU.Wave8.DynamicWorldBackdrop;
      try {
        if (typeof bd.setThemeMode === "function") bd.setThemeMode(s.themeMode === "night" ? "night" : "day");
        if (typeof bd.setWeatherEnabled === "function") bd.setWeatherEnabled(Boolean(s.backdropParticles && s.motionLevel !== "reduced"));
      } catch (e) {}
    }
  }

  function updateSettings(partialObj, presetId) {
    var changedKeys = [];
    var prev = state.settings;
    var merged = cloneObj(prev);
    for (var k in partialObj) {
      if (Object.prototype.hasOwnProperty.call(DEFAULTS, k)) {
        if (merged[k] !== partialObj[k]) {
          merged[k] = partialObj[k];
          changedKeys.push(k);
        }
      }
    }
    if (presetId) {
      merged.activePreset = presetId;
    } else if (changedKeys.length > 0 && changedKeys.indexOf("activePreset") === -1) {
      merged.activePreset = "custom";
    }
    /* Sync quietStudyMode with masterMuted */
    if (changedKeys.indexOf("quietStudyMode") !== -1) {
      if (merged.quietStudyMode) {
        merged.masterMuted = true;
        merged.speechAutoRead = false;
      } else {
        merged.masterMuted = false;
        if (merged.masterVolume === 0) merged.masterVolume = 80;
      }
    }

    state.settings = sanitizeSettings(merged);
    applyToDocument(state.settings);
    persistSettings();

    var bus = ensureEventBus();
    var effAudio = computeEffectiveAudio(state.settings);
    bus.emit("settings:changed", {
      settings: cloneObj(state.settings),
      changedKeys: changedKeys,
      presetId: state.settings.activePreset,
      effectiveAudio: effAudio,
      speechRate: state.settings.speechRate,
      motionLevel: state.settings.motionLevel,
      reducedMotion: state.settings.motionLevel === "reduced",
      narrationEnabled: state.settings.microVideoNarration,
      ttsEnabled: state.settings.speechAutoRead,
      muted: effAudio.mutedAll,
      hapticsEnabled: state.settings.hapticsEnabled,
      backdropParallax: state.settings.backdropParallax,
      backdropParticles: state.settings.backdropParticles,
      volumes: { master: effAudio.master, voice: effAudio.voices, voices: effAudio.voices, music: effAudio.music, sfx: effAudio.sfx },
      timestamp: Date.now()
    });

    if (
      changedKeys.indexOf("speechRate") !== -1 ||
      changedKeys.indexOf("characterPauseMs") !== -1 ||
      changedKeys.indexOf("speechAutoRead") !== -1 ||
      changedKeys.indexOf("microVideoNarration") !== -1
    ) {
      bus.emit("voice:rateChanged", {
        rate: state.settings.speechRate,
        characterPauseMs: state.settings.characterPauseMs,
        autoRead: state.settings.speechAutoRead,
        microVideoNarration: state.settings.microVideoNarration
      });
    }

    if (state.drawerRoot && state.drawerOpen) {
      renderDrawerBody();
    }
    return cloneObj(state.settings);
  }

  function applyPreset(presetId) {
    var p = SMART_PRESETS[presetId];
    if (!p) return null;
    return updateSettings(p.values, presetId);
  }

  function resetToDefaults() {
    state.resetConfirmOpen = false;
    return updateSettings(cloneObj(DEFAULTS), "deep_relaxed");
  }

  function exportPreferencesJson() {
    return JSON.stringify({
      wave: VERSION,
      agentId: AGENT_ID,
      exportedAt: new Date().toISOString(),
      settings: state.settings
    }, null, 2);
  }

  function importPreferencesJson(jsonText) {
    try {
      var parsed = JSON.parse(jsonText);
      var src = (parsed && parsed.settings) ? parsed.settings : parsed;
      updateSettings(src, src.activePreset || "custom");
      return { ok: true, settings: cloneObj(state.settings) };
    } catch (e) {
      return { ok: false, error: "מבנה הקובץ אינו תקין" };
    }
  }

  /* =========================================================================
   * Drawer Styles & UI Renderer (Zero Meta-Labels, CSS-Only White Surface)
   * ========================================================================= */
  function injectStyles() {
    if (typeof document === "undefined" || state.styleEl) return;
    var css = [
      ":root { --ou-font-scale: 1; --ou-line-height: 1.6; }",
      ".ou-white-sim-surface, .w8-sim-surface, .ou-w9-sim-preview { background-color: #ffffff !important; color: #0f172a !important; }",
      "body.ou-theme-night .ou-white-sim-surface, body.ou-theme-night .w8-sim-surface, body.ou-theme-night .ou-w9-sim-preview, body.ou-theme-high-contrast .ou-white-sim-surface, body.ou-theme-high-contrast .w8-sim-surface, body.ou-theme-high-contrast .ou-w9-sim-preview { background-color: #ffffff !important; color: #0f172a !important; }",
      "body.ou-theme-high-contrast { background-color: #000000 !important; color: #ffffff !important; }",
      "body.ou-theme-high-contrast .ou-w9-drawer-panel { background-color: #000000 !important; color: #ffffff !important; border-color: #facc15 !important; }",
      "body.ou-reading-focus .ou-nonessential-chrome { opacity: 0.28 !important; transition: opacity 0.25s ease; }",
      "body.ou-motion-reduced *, body.ou-motion-reduced *::before, body.ou-motion-reduced *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }",
      ".ou-w9-quick-dock-btn { position: fixed; bottom: 16px; left: 16px; z-index: 9990; width: 52px; height: 52px; border-radius: 50%; border: 3px solid #1d4ed8; background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #ffffff; font-size: 22px; cursor: pointer; box-shadow: 0 6px 18px rgba(37,99,235,0.35); display: flex; align-items: center; justify-content: center; }",
      "body.ou-one-hand-mode .ou-w9-quick-dock-btn { bottom: 20px; right: 16px; left: auto; width: 58px; height: 58px; }",
      ".ou-w9-drawer-backdrop { position: fixed; inset: 0; z-index: 9995; background: rgba(15, 23, 42, 0.68); display: none; justify-content: flex-end; align-items: stretch; direction: rtl; }",
      ".ou-w9-drawer-backdrop.open { display: flex; }",
      ".ou-w9-drawer-panel { width: 100%; max-width: 440px; height: 100%; background: #ffffff; color: #0f172a; border-right: 2px solid #e2e8f0; display: flex; flex-direction: column; overflow: hidden; box-shadow: -8px 0 28px rgba(15,23,42,0.22); }",
      "body.ou-theme-night .ou-w9-drawer-panel { background: #1e293b; color: #f8fafc; border-color: #334155; }",
      ".ou-w9-drawer-header { padding: 14px 16px; border-bottom: 2px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; gap: 8px; }",
      "body.ou-theme-night .ou-w9-drawer-header { border-color: #334155; }",
      ".ou-w9-tabs-strip { display: flex; gap: 4px; padding: 8px 10px; overflow-x: auto; border-bottom: 1px solid #e2e8f0; flex-shrink: 0; }",
      "body.ou-theme-night .ou-w9-tabs-strip { border-color: #334155; }",
      ".ou-w9-tab-btn { font-size: 12px; font-weight: 700; padding: 6px 10px; border-radius: 999px; border: 1px solid #cbd5e1; background: transparent; color: inherit; cursor: pointer; white-space: nowrap; }",
      ".ou-w9-tab-btn.active { background: #2563eb; color: #ffffff; border-color: #1d4ed8; }",
      ".ou-w9-drawer-body { flex: 1 1 auto; overflow-y: auto; padding: 14px 16px 24px 16px; }",
      ".ou-w9-card { border: 1px solid #cbd5e1; border-radius: 12px; padding: 12px; margin-bottom: 10px; background: rgba(248, 250, 252, 0.7); }",
      "body.ou-theme-night .ou-w9-card { border-color: #334155; background: rgba(15, 23, 42, 0.55); }",
      ".ou-w9-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px dashed rgba(148,163,184,0.35); }",
      ".ou-w9-row:last-child { border-bottom: none; }",
      ".ou-w9-chip-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }",
      ".ou-w9-chip { font-size: 12px; font-weight: 700; padding: 6px 10px; border-radius: 8px; border: 1px solid #94a3b8; background: transparent; color: inherit; cursor: pointer; }",
      ".ou-w9-chip.active { background: #2563eb; color: #ffffff; border-color: #1d4ed8; }",
      ".ou-w9-preset-btn { width: 100%; text-align: right; padding: 11px 12px; border-radius: 12px; border: 2px solid #cbd5e1; background: transparent; color: inherit; cursor: pointer; margin-bottom: 8px; display: block; }",
      ".ou-w9-preset-btn.active { border-color: #16a34a; background: rgba(22, 163, 74, 0.12); }",
      ".ou-w9-drawer-footer { padding: 10px 14px; border-top: 2px solid #e2e8f0; display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }",
      "body.ou-theme-night .ou-w9-drawer-footer { border-color: #334155; }",
      ".ou-w9-btn { font-size: 12px; font-weight: 700; padding: 7px 12px; border-radius: 9px; border: 1px solid #94a3b8; background: transparent; color: inherit; cursor: pointer; }",
      ".ou-w9-btn-danger { border-color: #dc2626; color: #dc2626; }",
      ".ou-w9-btn-primary { background: #2563eb; color: #ffffff; border-color: #1d4ed8; }"
    ].join("\n");
    var st = document.createElement("style");
    st.id = "ou-w9-settings-hub-styles";
    st.textContent = css;
    document.head.appendChild(st);
    state.styleEl = st;
  }

  function renderCheckboxRow(key, labelHe) {
    var checked = state.settings[key] ? " checked" : "";
    return '<label class="ou-w9-row" style="cursor:pointer;">' +
      '<span style="font-size:13px;font-weight:700;">' + labelHe + '</span>' +
      '<input type="checkbox" data-setting-bool="' + key + '"' + checked + ' style="width:18px;height:18px;cursor:pointer;">' +
    '</label>';
  }

  function renderEnumGroup(key, labelHe, options) {
    var curr = state.settings[key];
    return '<div style="padding:8px 0;border-bottom:1px dashed rgba(148,163,184,0.35);">' +
      '<div style="font-size:13px;font-weight:700;">' + labelHe + '</div>' +
      '<div class="ou-w9-chip-row">' +
      options.map(function(o) {
        var act = (String(curr) === String(o.value)) ? " active" : "";
        return '<button type="button" class="ou-w9-chip' + act + '" data-setting-enum="' + key + '" data-val="' + o.value + '" data-num="' + (typeof o.value === "number" ? "1" : "0") + '">' +
          o.labelHe + (o.badge ? ' <span dir="ltr" style="unicode-bidi:isolate">(' + o.badge + ')</span>' : '') +
        '</button>';
      }).join("") +
      '</div></div>';
  }

  function renderMixerChannel(volKey, muteKey, labelHe) {
    var vol = state.settings[volKey];
    var muted = state.settings[muteKey];
    return '<div style="padding:8px 0;border-bottom:1px dashed rgba(148,163,184,0.35);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
        '<strong style="font-size:13px;">' + labelHe + ' (<span dir="ltr" style="unicode-bidi:isolate">' + (muted ? '0%' : vol + '%') + '</span>)</strong>' +
        '<button type="button" class="ou-w9-btn" data-toggle-mute="' + muteKey + '">' + (muted ? '🔇 מושתק' : '🔊 פעיל') + '</button>' +
      '</div>' +
      '<input type="range" min="0" max="100" value="' + vol + '" data-setting-range="' + volKey + '" style="width:100%;"' + (muted ? ' disabled' : '') + '>' +
    '</div>';
  }

  function renderDrawerBody() {
    if (!state.drawerRoot) return;
    var bodyEl = state.drawerRoot.querySelector(".ou-w9-drawer-body");
    var tabsEl = state.drawerRoot.querySelector(".ou-w9-tabs-strip");
    if (!bodyEl || !tabsEl) return;

    var tabs = [
      { id: "presets", label: "⚡ פרופילים" },
      { id: "speech", label: "🗣️ דיבור" },
      { id: "reading", label: "📖 קריאה" },
      { id: "motion", label: "✨ תזוזה" },
      { id: "audio", label: "🎚️ שמע" },
      { id: "visual", label: "👁️ נגישות" }
    ];
    tabsEl.innerHTML = tabs.map(function(t) {
      return '<button type="button" class="ou-w9-tab-btn' + (t.id === state.activeTab ? ' active' : '') + '" data-w9-tab="' + t.id + '">' + t.label + '</button>';
    }).join("");

    var s = state.settings;
    var html = "";

    if (state.activeTab === "presets") {
      html += '<div style="font-size:13px;font-weight:800;margin-bottom:8px;">בחר פרופיל למידה בלחיצה אחת:</div>';
      var pKeys = ["deep_relaxed", "exam_sprint", "quiet_library", "full_arcade"];
      for (var i = 0; i < pKeys.length; i++) {
        var pr = SMART_PRESETS[pKeys[i]];
        var isAct = s.activePreset === pr.id ? " active" : "";
        html += '<button type="button" class="ou-w9-preset-btn' + isAct + '" data-apply-preset="' + pr.id + '">' +
          '<div style="font-weight:800;font-size:14px;">' + pr.icon + ' ' + pr.titleHe + '</div>' +
          '<div style="font-size:12px;opacity:0.85;margin-top:3px;">' + pr.descriptionHe + '</div>' +
        '</button>';
      }
    } else if (state.activeTab === "speech") {
      html += '<div class="ou-w9-card">';
      html += renderCheckboxRow("speechAutoRead", "הקראה אוטומטית של הדמויות");
      html += renderEnumGroup("speechRate", "קצב דיבור וקריינות", [
        { value: 0.7, labelHe: "איטי וברור", badge: "0.7x" },
        { value: 0.85, labelHe: "נינוח", badge: "0.85x" },
        { value: 1.0, labelHe: "רגיל", badge: "1.0x" },
        { value: 1.15, labelHe: "זריז", badge: "1.15x" },
        { value: 1.3, labelHe: "מהיר", badge: "1.3x" }
      ]);
      html += '<div style="padding:8px 0;border-bottom:1px dashed rgba(148,163,184,0.35);">' +
        '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">' +
          '<span>השהיה טבעית בין דמויות</span><span dir="ltr" style="unicode-bidi:isolate">' + s.characterPauseMs + ' ms</span>' +
        '</div>' +
        '<input type="range" min="150" max="1200" step="50" value="' + s.characterPauseMs + '" data-setting-range="characterPauseMs" style="width:100%;margin-top:4px;">' +
      '</div>';
      html += renderCheckboxRow("microVideoNarration", "הפעלת קריינות בסרטונים קצרים");
      html += '</div>';
    } else if (state.activeTab === "reading") {
      html += '<div class="ou-w9-card">';
      html += renderEnumGroup("textStreamSpeed", "קצב הופעת הטקסט בבועית", [
        { value: "slow", labelHe: "איטי" },
        { value: "natural", labelHe: "טבעי" },
        { value: "fast", labelHe: "מהיר" },
        { value: "instant", labelHe: "מיידי" }
      ]);
      html += renderEnumGroup("fontSize", "גודל גופן", [
        { value: "S", labelHe: "קטן", badge: "S" },
        { value: "M", labelHe: "רגיל", badge: "M" },
        { value: "L", labelHe: "גדול", badge: "L" },
        { value: "XL", labelHe: "גדול מאוד", badge: "XL" }
      ]);
      html += renderEnumGroup("lineSpacing", "ריווח שורות", [
        { value: "compact", labelHe: "צפוף" },
        { value: "normal", labelHe: "מאוזן" },
        { value: "relaxed", labelHe: "מרווח" }
      ]);
      html += renderCheckboxRow("readingFocusMode", "מצב מיקוד קריאה (מעמעם הסחות דעת)");
      html += renderCheckboxRow("quickSummaryMode", "מצב סיכום מהיר לפני מבחן");
      html += '</div>';
    } else if (state.activeTab === "motion") {
      html += '<div class="ou-w9-card">';
      html += renderEnumGroup("motionLevel", "רמת אנימציות ותזוזה", [
        { value: "full", labelHe: "מלאה ועשירה" },
        { value: "balanced", labelHe: "מאוזנת" },
        { value: "reduced", labelHe: "מופחתת" }
      ]);
      html += renderCheckboxRow("characterBounce", "אנימציות קפיצת דמויות");
      html += renderCheckboxRow("backdropParticles", "חלקיקי רקע בעולם");
      html += renderCheckboxRow("backdropParallax", "עומק תנועה בשביל העולמות");
      html += renderCheckboxRow("hapticsEnabled", "משוב רטט במובייל");
      html += '</div>';
    } else if (state.activeTab === "audio") {
      html += '<div class="ou-w9-card">';
      html += renderMixerChannel("masterVolume", "masterMuted", "עוצמה ראשית");
      html += renderMixerChannel("voicesVolume", "voicesMuted", "קולות דמויות");
      html += renderMixerChannel("musicVolume", "musicMuted", "מוזיקת רקע");
      html += renderMixerChannel("sfxVolume", "sfxMuted", "אפקטי צליל");
      html += '</div>';
    } else if (state.activeTab === "visual") {
      html += '<div class="ou-w9-card">';
      html += renderEnumGroup("themeMode", "ערכת תצוגה וצבעים", [
        { value: "day", labelHe: "☀️ מצב יום" },
        { value: "night", labelHe: "🌙 מצב לילה" },
        { value: "high_contrast", labelHe: "🌗 ניגודיות גבוהה" }
      ]);
      html += renderCheckboxRow("quietStudyMode", "מצב לימוד שקט (ללא שמע עם כתוביות מודגשות)");
      html += renderCheckboxRow("oneHandMode", "מצב נייד ביד אחת (אוטובוס ונסיעה)");
      html += '</div>';
    }

    /* Live Typography & White-Surface Preview Card */
    var fPx = Math.round(14 * (FONT_SCALES[s.fontSize] || 1.0));
    var lh = LINE_HEIGHTS[s.lineSpacing] || 1.6;
    html += '<div class="ou-w9-card">' +
      '<div style="font-size:12px;font-weight:800;margin-bottom:6px;">👁️ תצוגה מקדימה חיה של ההגדרות שלך:</div>' +
      '<div style="font-size:' + fPx + 'px;line-height:' + lh + ';padding:8px;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:8px;">' +
        '<strong>אביטל:</strong> בתהליכונים של אותו תהליך, הזיכרון המשותף מאפשר תקשורת מהירה דרך <span dir="ltr" style="unicode-bidi:isolate">Heap</span>.' +
      '</div>' +
      '<div class="ou-w9-sim-preview" style="padding:8px;border-radius:8px;border:1px solid #94a3b8;font-size:12px;font-weight:700;">' +
        'משטח סימולציה וסרטונים (נשאר תמיד לבן וחד גם במצב לילה ובניגודיות גבוהה)' +
      '</div>' +
    '</div>';

    if (state.resetConfirmOpen) {
      html += '<div class="ou-w9-card" style="border-color:#dc2626;">' +
        '<div style="font-size:13px;font-weight:800;margin-bottom:6px;">לאפס את כל ההגדרות לברירת המחדל?</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="ou-w9-btn ou-w9-btn-danger" data-confirm-reset="1">כן, אפס עכשיו</button>' +
          '<button type="button" class="ou-w9-btn" data-cancel-reset="1">ביטול</button>' +
        '</div>' +
      '</div>';
    }

    if (state.exportAreaOpen) {
      html += '<div class="ou-w9-card">' +
        '<div style="font-size:12px;font-weight:800;margin-bottom:4px;">גיבוי או שחזור העדפות (<span dir="ltr" style="unicode-bidi:isolate">JSON</span>):</div>' +
        '<textarea id="ou-w9-prefs-io" dir="ltr" style="unicode-bidi:isolate;width:100%;height:96px;font-family:monospace;font-size:11px;padding:6px;border-radius:8px;border:1px solid #94a3b8;">' + exportPreferencesJson() + '</textarea>' +
        '<div style="display:flex;gap:6px;margin-top:6px;">' +
          '<button type="button" class="ou-w9-btn ou-w9-btn-primary" data-import-json="1">טען העדפות מהטקסט</button>' +
          '<button type="button" class="ou-w9-btn" data-close-export="1">סגור</button>' +
        '</div>' +
      '</div>';
    }

    bodyEl.innerHTML = html;
    bindDrawerEvents();
  }

  function bindDrawerEvents() {
    if (!state.drawerRoot) return;
    var tabBtns = state.drawerRoot.querySelectorAll("[data-w9-tab]");
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].onclick = function(ev) {
        state.activeTab = ev.currentTarget.getAttribute("data-w9-tab");
        renderDrawerBody();
      };
    }

    var presetBtns = state.drawerRoot.querySelectorAll("[data-apply-preset]");
    for (var p = 0; p < presetBtns.length; p++) {
      presetBtns[p].onclick = function(ev) {
        applyPreset(ev.currentTarget.getAttribute("data-apply-preset"));
      };
    }

    var bools = state.drawerRoot.querySelectorAll("[data-setting-bool]");
    for (var b = 0; b < bools.length; b++) {
      bools[b].onchange = function(ev) {
        var patch = {};
        patch[ev.currentTarget.getAttribute("data-setting-bool")] = ev.currentTarget.checked;
        updateSettings(patch);
      };
    }

    var enums = state.drawerRoot.querySelectorAll("[data-setting-enum]");
    for (var e = 0; e < enums.length; e++) {
      enums[e].onclick = function(ev) {
        var k = ev.currentTarget.getAttribute("data-setting-enum");
        var rawV = ev.currentTarget.getAttribute("data-val");
        var isNum = ev.currentTarget.getAttribute("data-num") === "1";
        var patch = {};
        patch[k] = isNum ? Number(rawV) : rawV;
        updateSettings(patch);
      };
    }

    var ranges = state.drawerRoot.querySelectorAll("[data-setting-range]");
    for (var r = 0; r < ranges.length; r++) {
      ranges[r].oninput = function(ev) {
        var k = ev.currentTarget.getAttribute("data-setting-range");
        var patch = {};
        patch[k] = Number(ev.currentTarget.value);
        updateSettings(patch);
      };
    }

    var mutes = state.drawerRoot.querySelectorAll("[data-toggle-mute]");
    for (var m = 0; m < mutes.length; m++) {
      mutes[m].onclick = function(ev) {
        var mk = ev.currentTarget.getAttribute("data-toggle-mute");
        var patch = {};
        patch[mk] = !state.settings[mk];
        updateSettings(patch);
      };
    }

    var confirmRst = state.drawerRoot.querySelector("[data-confirm-reset]");
    if (confirmRst) confirmRst.onclick = function() { resetToDefaults(); };
    var cancelRst = state.drawerRoot.querySelector("[data-cancel-reset]");
    if (cancelRst) cancelRst.onclick = function() { state.resetConfirmOpen = false; renderDrawerBody(); };

    var impBtn = state.drawerRoot.querySelector("[data-import-json]");
    if (impBtn) {
      impBtn.onclick = function() {
        var ta = state.drawerRoot.querySelector("#ou-w9-prefs-io");
        if (ta) importPreferencesJson(ta.value);
      };
    }
    var closeExp = state.drawerRoot.querySelector("[data-close-export]");
    if (closeExp) closeExp.onclick = function() { state.exportAreaOpen = false; renderDrawerBody(); };
  }

  function ensureDrawerDom() {
    if (typeof document === "undefined" || state.drawerRoot) return;
    injectStyles();

    var backdrop = document.createElement("div");
    backdrop.className = "ou-w9-drawer-backdrop";
    backdrop.id = "ou-w9-settings-drawer";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "מרכז ההגדרות ומצבי הלמידה");

    backdrop.innerHTML =
      '<div class="ou-w9-drawer-panel">' +
        '<div class="ou-w9-drawer-header">' +
          '<strong style="font-size:16px;">⚙️ מרכז ההגדרות ומצבי הלמידה</strong>' +
          '<button type="button" class="ou-w9-btn" id="ou-w9-btn-close-drawer">✖ סגור</button>' +
        '</div>' +
        '<div class="ou-w9-tabs-strip"></div>' +
        '<div class="ou-w9-drawer-body"></div>' +
        '<div class="ou-w9-drawer-footer">' +
          '<button type="button" class="ou-w9-btn" id="ou-w9-btn-export-io">💾 גיבוי / שחזור</button>' +
          '<button type="button" class="ou-w9-btn ou-w9-btn-danger" id="ou-w9-btn-reset-defaults">🔄 איפוס לברירת מחדל</button>' +
        '</div>' +
      '</div>';

    backdrop.addEventListener("click", function(ev) {
      if (ev.target === backdrop) closeDrawer();
    });

    document.body.appendChild(backdrop);
    state.drawerRoot = backdrop;

    var closeBtn = backdrop.querySelector("#ou-w9-btn-close-drawer");
    if (closeBtn) closeBtn.onclick = closeDrawer;
    var rstBtn = backdrop.querySelector("#ou-w9-btn-reset-defaults");
    if (rstBtn) rstBtn.onclick = function() { state.resetConfirmOpen = true; renderDrawerBody(); };
    var expBtn = backdrop.querySelector("#ou-w9-btn-export-io");
    if (expBtn) expBtn.onclick = function() { state.exportAreaOpen = !state.exportAreaOpen; renderDrawerBody(); };

    state.keyHandler = function(ev) {
      if (ev.key === "Escape" && state.drawerOpen) closeDrawer();
    };
    document.addEventListener("keydown", state.keyHandler);
  }

  function openDrawer(tabId) {
    ensureDrawerDom();
    if (tabId) state.activeTab = tabId;
    state.drawerOpen = true;
    if (state.drawerRoot) {
      state.drawerRoot.classList.add("open");
      renderDrawerBody();
    }
    return true;
  }

  function closeDrawer() {
    state.drawerOpen = false;
    state.resetConfirmOpen = false;
    if (state.drawerRoot) {
      state.drawerRoot.classList.remove("open");
    }
    return true;
  }

  function mountQuickDock() {
    if (typeof document === "undefined" || state.quickDockBtn) return;
    injectStyles();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ou-w9-quick-dock-btn";
    btn.id = "ou-w9-quick-settings-trigger";
    btn.setAttribute("aria-label", "פתח מרכז הגדרות");
    btn.title = "מרכז ההגדרות ומצבי הלמידה";
    btn.textContent = "⚙️";
    btn.onclick = function() { openDrawer(); };
    document.body.appendChild(btn);
    state.quickDockBtn = btn;
  }

  /* Wave9Contract: init(appContext) */
  function init(appContext) {
    var ctx = appContext || {};
    var lsLoaded = loadFromLocalStorage();
    if (lsLoaded) state.settings = lsLoaded;
    if (ctx.initialSettings) state.settings = sanitizeSettings(ctx.initialSettings);
    applyToDocument(state.settings);
    state.initialized = true;

    loadFromIndexedDb(function(idbSettings) {
      if (idbSettings) {
        state.settings = idbSettings;
        applyToDocument(state.settings);
        var effInit = computeEffectiveAudio(state.settings);
        ensureEventBus().emit("settings:changed", {
          settings: cloneObj(state.settings),
          changedKeys: Object.keys(state.settings),
          presetId: state.settings.activePreset,
          effectiveAudio: effInit,
          speechRate: state.settings.speechRate,
          motionLevel: state.settings.motionLevel,
          reducedMotion: state.settings.motionLevel === "reduced",
          narrationEnabled: state.settings.microVideoNarration,
          ttsEnabled: state.settings.speechAutoRead,
          muted: effInit.mutedAll,
          hapticsEnabled: state.settings.hapticsEnabled,
          backdropParallax: state.settings.backdropParallax,
          backdropParticles: state.settings.backdropParticles,
          volumes: { master: effInit.master, voice: effInit.voices, voices: effInit.voices, music: effInit.music, sfx: effInit.sfx },
          timestamp: Date.now()
        });
      }
    });

    return {
      version: VERSION,
      agentId: AGENT_ID,
      storageBackend: state.storageBackend,
      settings: cloneObj(state.settings)
    };
  }

  /* Wave9Contract: mount(containerEl, params) */
  function mount(containerEl, params) {
    var p = params || {};
    if (!state.initialized) init(p);
    ensureDrawerDom();
    if (p.showQuickDock !== false) mountQuickDock();

    if (containerEl) {
      var trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "ou-w9-btn ou-w9-btn-primary";
      trigger.id = "ou-w9-topbar-settings-btn";
      trigger.textContent = "⚙️ הגדרות ומצבים";
      trigger.onclick = function() { openDrawer(); };
      containerEl.appendChild(trigger);
    }
    if (p.openImmediately) openDrawer(p.initialTab || "presets");
    return true;
  }

  /* Wave9Contract: cleanup() */
  function cleanup() {
    closeDrawer();
    if (state.keyHandler && typeof document !== "undefined") {
      document.removeEventListener("keydown", state.keyHandler);
      state.keyHandler = null;
    }
    while (state.unsubCallbacks.length > 0) {
      var fn = state.unsubCallbacks.pop();
      try { fn(); } catch (e) {}
    }
    if (state.drawerRoot && state.drawerRoot.parentNode) {
      state.drawerRoot.parentNode.removeChild(state.drawerRoot);
      state.drawerRoot = null;
    }
    if (state.quickDockBtn && state.quickDockBtn.parentNode) {
      state.quickDockBtn.parentNode.removeChild(state.quickDockBtn);
      state.quickDockBtn = null;
    }
    return true;
  }

  /* Wave9Contract: getHealthStatus() */
  function getHealthStatus() {
    return {
      ok: true,
      version: VERSION,
      agentId: AGENT_ID,
      initialized: state.initialized,
      storageBackend: state.storageBackend,
      drawerOpen: state.drawerOpen,
      activePreset: state.settings.activePreset,
      lastSavedAt: state.lastSavedAt
    };
  }

  var SettingsAndModesHub = {
    version: VERSION,
    agentId: AGENT_ID,
    DEFAULTS: cloneObj(DEFAULTS),
    SMART_PRESETS: SMART_PRESETS,
    init: init,
    mount: mount,
    cleanup: cleanup,
    getHealthStatus: getHealthStatus,
    getSettings: function() { return cloneObj(state.settings); },
    getEffectiveAudio: function() { return computeEffectiveAudio(state.settings); },
    updateSettings: updateSettings,
    applyPreset: applyPreset,
    resetToDefaults: resetToDefaults,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    exportPreferencesJson: exportPreferencesJson,
    importPreferencesJson: importPreferencesJson
  };

  globalScope.OpenU = globalScope.OpenU || {};
  globalScope.OpenU.Wave9 = globalScope.OpenU.Wave9 || {};
  globalScope.OpenU.Wave9.SettingsAndModesHub = SettingsAndModesHub;
  globalScope.OpenU.Wave8 = globalScope.OpenU.Wave8 || {};
  globalScope.OpenU.Wave8.SettingsHub = SettingsAndModesHub;

  ensureEventBus();

  if (typeof module !== "undefined" && module.exports) {
    module.exports = SettingsAndModesHub;
  }
})(typeof window !== "undefined" ? window : globalThis);
