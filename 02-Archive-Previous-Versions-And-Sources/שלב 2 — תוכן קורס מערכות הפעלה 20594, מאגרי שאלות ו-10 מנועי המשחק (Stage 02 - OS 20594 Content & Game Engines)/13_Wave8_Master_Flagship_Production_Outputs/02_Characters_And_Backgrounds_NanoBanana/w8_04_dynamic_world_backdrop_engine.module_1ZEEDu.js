/**
 * OpenU Quest Wave 8 Flagship — Agent 04
 * Dynamic World Backdrop, Bottom-to-Top Parallax, Procedural CS Weather & Time-of-Day Engine
 *
 * File: w8_04_dynamic_world_backdrop_engine.module.js
 * Namespace: window.OpenU.Wave8.DynamicWorldBackdrop
 * Contract: Wave8Contract v8.0.0 (init, mount, cleanup, EventBus)
 * Security: 100% Vanilla JS, zero dynamic code evaluation, zero external CDN dependencies
 */
(function(globalScope) {
  "use strict";

  var VERSION = "8.0.0";
  var AGENT_ID = "agent_04_dynamic_world_backdrop";

  /* Safe EventBus bootstrap */
  function ensureEventBus() {
    globalScope.OpenU = globalScope.OpenU || {};
    if (!globalScope.OpenU.EventBus) {
      var listeners = {};
      globalScope.OpenU.EventBus = {
        on: function(evt, fn) {
          if (!listeners[evt]) listeners[evt] = [];
          listeners[evt].push(fn);
          return function off() {
            var arr = listeners[evt];
            if (!arr) return;
            var idx = arr.indexOf(fn);
            if (idx !== -1) arr.splice(idx, 1);
          };
        },
        emit: function(evt, payload) {
          var arr = listeners[evt];
          if (!arr) return;
          for (var i = 0; i < arr.length; i++) {
            try { arr[i](payload); } catch (e) {}
          }
        }
      };
    }
    return globalScope.OpenU.EventBus;
  }

  /* 10 Chapter Digital Weather Presets */
  var WEATHER_PRESETS = {
    copper_sparks: { colorA: "rgba(245, 158, 11, 0.55)", colorB: "rgba(20, 184, 166, 0.45)", shape: "circuit", speedY: -0.55, count: 28 },
    thread_streams: { colorA: "rgba(56, 189, 248, 0.58)", colorB: "rgba(251, 146, 60, 0.52)", shape: "stream", speedY: -0.95, count: 30 },
    page_blocks: { colorA: "rgba(129, 140, 248, 0.45)", colorB: "rgba(52, 211, 153, 0.45)", shape: "block", speedY: -0.35, count: 24 },
    data_leaves: { colorA: "rgba(52, 211, 153, 0.50)", colorB: "rgba(250, 204, 21, 0.48)", shape: "diamond", speedY: 0.32, count: 26 },
    disk_pulses: { colorA: "rgba(96, 165, 250, 0.42)", colorB: "rgba(192, 132, 252, 0.40)", shape: "ring", speedY: -0.25, count: 16 },
    vault_dust: { colorA: "rgba(251, 191, 36, 0.52)", colorB: "rgba(59, 130, 246, 0.40)", shape: "orb", speedY: -0.28, count: 28 },
    cloud_mist: { colorA: "rgba(224, 231, 255, 0.48)", colorB: "rgba(196, 181, 253, 0.36)", shape: "mist", speedY: -0.18, count: 18 },
    mesi_signals: { colorA: "rgba(232, 121, 249, 0.55)", colorB: "rgba(34, 211, 238, 0.55)", shape: "circuit", speedY: -0.70, count: 28 },
    shield_glyphs: { colorA: "rgba(52, 211, 153, 0.50)", colorB: "rgba(251, 191, 36, 0.45)", shape: "hex", speedY: -0.30, count: 22 },
    harbor_breeze: { colorA: "rgba(56, 189, 248, 0.48)", colorB: "rgba(251, 146, 60, 0.42)", shape: "orb", speedY: -0.40, count: 26 }
  };

  /* Time-of-Day Atmospheric Lighting Gradients (Automatic Climb Progression) */
  var TOD_GRADIENTS = {
    dawn: "linear-gradient(180deg, rgba(251, 146, 60, 0.14) 0%, rgba(253, 224, 71, 0.08) 50%, rgba(15, 23, 42, 0.16) 100%)",
    midday: "linear-gradient(180deg, rgba(56, 189, 248, 0.10) 0%, rgba(255, 255, 255, 0.04) 55%, rgba(15, 23, 42, 0.12) 100%)",
    dusk: "linear-gradient(180deg, rgba(168, 85, 247, 0.18) 0%, rgba(249, 115, 22, 0.14) 55%, rgba(15, 23, 42, 0.24) 100%)",
    starry_code: "linear-gradient(180deg, rgba(15, 23, 42, 0.42) 0%, rgba(30, 27, 75, 0.28) 55%, rgba(2, 6, 23, 0.50) 100%)"
  };

  var READABILITY_SCRIMS = {
    map: "linear-gradient(180deg, rgba(15,23,42,0.14) 0%, rgba(15,23,42,0.04) 50%, rgba(15,23,42,0.24) 100%)",
    dialogue: "linear-gradient(180deg, rgba(248,250,252,0.82) 0%, rgba(248,250,252,0.88) 100%)",
    dialogue_night: "linear-gradient(180deg, rgba(15,23,42,0.84) 0%, rgba(15,23,42,0.90) 100%)",
    questions: "linear-gradient(180deg, rgba(248,250,252,0.86) 0%, rgba(241,245,249,0.90) 100%)",
    questions_night: "linear-gradient(180deg, rgba(15,23,42,0.86) 0%, rgba(2,6,23,0.92) 100%)",
    arena: "linear-gradient(180deg, rgba(2,6,23,0.34) 0%, rgba(2,6,23,0.18) 50%, rgba(2,6,23,0.44) 100%)"
  };

  /* Internal State */
  var state = {
    atlas: null,
    bgById: {},
    bgBySubchapter: {},
    containerEl: null,
    rootLayer: null,
    imgLayerA: null,
    imgLayerB: null,
    activeImgSlot: "A",
    todLayer: null,
    scrimLayer: null,
    canvasEl: null,
    ctx: null,
    particles: [],
    rafId: null,
    running: false,
    weatherEnabled: true,
    reducedMotion: false,
    themeMode: "day",
    readabilityMode: "map",
    currentBgId: "bg_ch01_map_day",
    currentWeather: "copper_sparks",
    climbProgress: 0.0,
    scrollOffset: 0.0,
    unsubCallbacks: [],
    resizeHandler: null
  };

  function indexAtlas(atlasObj) {
    if (!atlasObj || !Array.isArray(atlasObj.backgrounds)) return 0;
    state.atlas = atlasObj;
    state.bgById = {};
    state.bgBySubchapter = {};
    for (var i = 0; i < atlasObj.backgrounds.length; i++) {
      var bg = atlasObj.backgrounds[i];
      if (!bg || !bg.bgId) continue;
      state.bgById[bg.bgId] = bg;
      if (bg.category === "subchapter_dialogue" && bg.subchapterId) {
        state.bgBySubchapter[bg.subchapterId] = bg;
      }
    }
    return atlasObj.backgrounds.length;
  }

  function getBackground(bgId) {
    return state.bgById[bgId] || null;
  }

  function getBackgroundForChapter(chapterNum, mode) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var pad = ch < 10 ? ("0" + ch) : String(ch);
    var suffix = (mode === "night" || state.themeMode === "night") ? "night" : "day";
    return state.bgById["bg_ch" + pad + "_map_" + suffix] || state.bgById["bg_ch01_map_day"] || null;
  }

  function getBackgroundForSubchapter(subchapterId) {
    if (state.bgBySubchapter[subchapterId]) return state.bgBySubchapter[subchapterId];
    var safe = String(subchapterId || "1.1").replace(/\./g, "_");
    if (state.bgById["bg_sub_" + safe]) return state.bgById["bg_sub_" + safe];
    var ch = parseInt(String(subchapterId || "1"), 10) || 1;
    return getBackgroundForChapter(ch, state.themeMode);
  }

  function getBackgroundForGame(chapterNum) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var pad = ch < 10 ? ("0" + ch) : String(ch);
    return state.bgById["bg_game_G" + pad] || getBackgroundForChapter(ch, "night");
  }

  function getBackgroundForTransition(chapterNum) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var pad = ch < 10 ? ("0" + ch) : String(ch);
    return state.bgById["bg_trans_ch" + pad] || getBackgroundForChapter(ch, "day");
  }

  function getBackgroundForCourse(courseId) {
    var cid = String(courseId || "20594");
    if (cid === "20594") return getBackgroundForChapter(1, state.themeMode);
    return state.bgById["bg_course_" + cid] || getBackgroundForChapter(1, state.themeMode);
  }

  function seedParticles(w, h) {
    var preset = WEATHER_PRESETS[state.currentWeather] || WEATHER_PRESETS.copper_sparks;
    var count = preset.count || 24;
    state.particles = [];
    for (var i = 0; i < count; i++) {
      state.particles.push({
        x: Math.random() * (w || 400),
        y: Math.random() * (h || 700),
        vx: (Math.random() - 0.5) * 0.45,
        vy: preset.speedY * (0.65 + Math.random() * 0.7),
        size: 2.2 + Math.random() * 4.5,
        phase: Math.random() * Math.PI * 2,
        useAlt: (i % 2 === 1)
      });
    }
  }

  function drawParticleFrame() {
    if (!state.running || !state.ctx || !state.canvasEl) return;
    var ctx = state.ctx;
    var w = state.canvasEl.width;
    var h = state.canvasEl.height;
    ctx.clearRect(0, 0, w, h);

    if (state.weatherEnabled && !state.reducedMotion) {
      var preset = WEATHER_PRESETS[state.currentWeather] || WEATHER_PRESETS.copper_sparks;
      for (var i = 0; i < state.particles.length; i++) {
        var p = state.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.03;

        if (p.y < -20) { p.y = h + 15; p.x = Math.random() * w; }
        if (p.y > h + 20) { p.y = -15; p.x = Math.random() * w; }
        if (p.x < -20) p.x = w + 15;
        if (p.x > w + 20) p.x = -15;

        ctx.save();
        ctx.fillStyle = p.useAlt ? preset.colorB : preset.colorA;
        ctx.strokeStyle = p.useAlt ? preset.colorB : preset.colorA;
        var pulse = 0.65 + 0.35 * Math.sin(p.phase);
        ctx.globalAlpha = pulse * (state.readabilityMode === "dialogue" ? 0.35 : 0.85);

        if (preset.shape === "circuit" || preset.shape === "stream") {
          ctx.lineWidth = Math.max(1.5, p.size * 0.35);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 18, p.y - p.vy * 14);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else if (preset.shape === "block") {
          ctx.fillRect(p.x, p.y, p.size * 2.1, p.size * 1.4);
        } else if (preset.shape === "diamond") {
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
        } else if (preset.shape === "ring") {
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
          ctx.stroke();
        } else if (preset.shape === "hex") {
          ctx.beginPath();
          for (var s = 0; s < 6; s++) {
            var ang = (Math.PI / 3) * s;
            var hx = p.x + Math.cos(ang) * p.size * 1.5;
            var hy = p.y + Math.sin(ang) * p.size * 1.5;
            if (s === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.stroke();
        } else if (preset.shape === "mist") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    state.rafId = globalScope.requestAnimationFrame(drawParticleFrame);
  }

  function applyParallaxTransform() {
    if (!state.imgLayerA || !state.imgLayerB) return;
    /* Bottom-to-top climbing parallax: progress 0 at bottom -> progress 1 at summit */
    var shiftPct = (0.5 - state.climbProgress) * 6.0;
    var transformStr = state.reducedMotion
      ? "translate3d(0, 0, 0) scale(1.04)"
      : ("translate3d(0, " + shiftPct.toFixed(2) + "%, 0) scale(1.10)");
    state.imgLayerA.style.transform = transformStr;
    state.imgLayerB.style.transform = transformStr;
  }

  function updateLightingAndScrim() {
    if (state.todLayer) {
      var p = state.climbProgress;
      var todKey = "dawn";
      if (state.themeMode === "night" || p >= 0.78) todKey = "starry_code";
      else if (p >= 0.52) todKey = "dusk";
      else if (p >= 0.25) todKey = "midday";
      state.todLayer.style.background = TOD_GRADIENTS[todKey] || TOD_GRADIENTS.midday;
    }
    if (state.scrimLayer) {
      var key = state.readabilityMode;
      if (state.themeMode === "night" && (key === "dialogue" || key === "questions")) {
        key = key + "_night";
      }
      state.scrimLayer.style.background = READABILITY_SCRIMS[key] || READABILITY_SCRIMS.map;
    }
  }

  function setBackdropById(bgId) {
    var bg = getBackground(bgId);
    if (!bg) return false;
    state.currentBgId = bg.bgId;
    state.currentWeather = bg.weatherType || "copper_sparks";

    if (state.imgLayerA && state.imgLayerB) {
      var incoming = state.activeImgSlot === "A" ? state.imgLayerB : state.imgLayerA;
      var outgoing = state.activeImgSlot === "A" ? state.imgLayerA : state.imgLayerB;
      incoming.style.backgroundImage = 'url("' + bg.dataUri + '")';
      incoming.style.opacity = "1";
      outgoing.style.opacity = "0";
      state.activeImgSlot = state.activeImgSlot === "A" ? "B" : "A";
    }
    if (state.canvasEl) {
      seedParticles(state.canvasEl.width, state.canvasEl.height);
    }
    updateLightingAndScrim();
    return true;
  }

  function setClimbProgress(progress01) {
    state.climbProgress = Math.max(0, Math.min(1, Number(progress01) || 0));
    applyParallaxTransform();
    updateLightingAndScrim();
  }

  function setThemeMode(mode) {
    state.themeMode = (mode === "night") ? "night" : "day";
    var curr = getBackground(state.currentBgId);
    if (curr && (curr.category === "world_map_day" || curr.category === "world_map_night")) {
      var switched = getBackgroundForChapter(curr.chapterNumber, state.themeMode);
      if (switched) setBackdropById(switched.bgId);
    }
    updateLightingAndScrim();
  }

  function setReadabilityMode(mode) {
    state.readabilityMode = mode || "map";
    updateLightingAndScrim();
  }

  function setWeatherEnabled(enabled) {
    state.weatherEnabled = Boolean(enabled);
    if (!state.weatherEnabled && state.ctx && state.canvasEl) {
      state.ctx.clearRect(0, 0, state.canvasEl.width, state.canvasEl.height);
    }
  }

  function triggerCelebrationBurst() {
    if (!state.canvasEl) return;
    for (var i = 0; i < 10; i++) {
      state.particles.push({
        x: state.canvasEl.width * 0.5 + (Math.random() - 0.5) * 120,
        y: state.canvasEl.height * 0.55,
        vx: (Math.random() - 0.5) * 2.4,
        vy: -1.5 - Math.random() * 1.8,
        size: 3.5 + Math.random() * 3.0,
        phase: 0,
        useAlt: (i % 2 === 0)
      });
    }
    if (state.particles.length > 52) {
      state.particles.splice(0, state.particles.length - 52);
    }
  }

  function syncCanvasSize() {
    if (!state.canvasEl || !state.containerEl) return;
    var rect = state.containerEl.getBoundingClientRect();
    var w = Math.max(240, Math.floor(rect.width || 360));
    var h = Math.max(320, Math.floor(rect.height || 640));
    if (state.canvasEl.width !== w || state.canvasEl.height !== h) {
      state.canvasEl.width = w;
      state.canvasEl.height = h;
      seedParticles(w, h);
    }
  }

  /* Wave8Contract: init(appContext) */
  function init(appContext) {
    var ctx = appContext || {};
    if (ctx.atlas) indexAtlas(ctx.atlas);
    if (typeof globalScope.matchMedia === "function") {
      try {
        state.reducedMotion = globalScope.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch (e) {}
    }
    var bus = ensureEventBus();
    state.unsubCallbacks.push(bus.on("node:open", function(payload) {
      if (!payload) return;
      if (payload.subchapterId) {
        var bg = getBackgroundForSubchapter(payload.subchapterId);
        if (bg) {
          setReadabilityMode("dialogue");
          setBackdropById(bg.bgId);
        }
      } else if (payload.chapterNumber) {
        var chBg = getBackgroundForChapter(payload.chapterNumber, state.themeMode);
        if (chBg) {
          setReadabilityMode("map");
          setBackdropById(chBg.bgId);
        }
      }
    }));
    state.unsubCallbacks.push(bus.on("topic:completed", function() {
      setClimbProgress(Math.min(1, state.climbProgress + 0.14));
      triggerCelebrationBurst();
    }));
    state.unsubCallbacks.push(bus.on("question:answered", function(payload) {
      if (payload && payload.isCorrect) triggerCelebrationBurst();
    }));
    state.unsubCallbacks.push(bus.on("game:completed", function() {
      setBackdropById("bg_mode_victory_gold");
      triggerCelebrationBurst();
    }));
    return {
      version: VERSION,
      agentId: AGENT_ID,
      indexedCount: Object.keys(state.bgById).length
    };
  }

  function unmountDomOnly() {
    state.running = false;
    if (state.rafId !== null) {
      try { globalScope.cancelAnimationFrame(state.rafId); } catch (e) {}
      state.rafId = null;
    }
    if (state.resizeHandler && globalScope.removeEventListener) {
      globalScope.removeEventListener("resize", state.resizeHandler);
      state.resizeHandler = null;
    }
    if (state.rootLayer && state.rootLayer.parentNode) {
      state.rootLayer.parentNode.removeChild(state.rootLayer);
    }
    state.rootLayer = null;
    state.imgLayerA = null;
    state.imgLayerB = null;
    state.todLayer = null;
    state.scrimLayer = null;
    state.canvasEl = null;
    state.ctx = null;
    state.particles = [];
  }

  /* Wave8Contract: mount(containerEl, params) */
  function mount(containerEl, params) {
    unmountDomOnly();
    if (!containerEl) return false;
    var p = params || {};
    if (p.atlas) indexAtlas(p.atlas);

    state.containerEl = containerEl;
    if (globalScope.getComputedStyle && globalScope.getComputedStyle(containerEl).position === "static") {
      containerEl.style.position = "relative";
    }

    var root = document.createElement("div");
    root.className = "ou-w8-backdrop-root";
    root.setAttribute("aria-hidden", "true");
    root.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;border-radius:inherit;";

    function makeImgLayer(zIdx, initialOpacity) {
      var el = document.createElement("div");
      el.style.cssText = "position:absolute;inset:-6%;background-size:cover;background-position:center;background-repeat:no-repeat;transition:opacity 0.55s ease,transform 0.12s linear;will-change:transform,opacity;z-index:" + zIdx + ";opacity:" + initialOpacity + ";";
      return el;
    }

    state.imgLayerA = makeImgLayer(1, 1);
    state.imgLayerB = makeImgLayer(2, 0);
    state.activeImgSlot = "A";

    state.todLayer = document.createElement("div");
    state.todLayer.style.cssText = "position:absolute;inset:0;transition:background 0.6s ease;z-index:3;";

    state.scrimLayer = document.createElement("div");
    state.scrimLayer.style.cssText = "position:absolute;inset:0;transition:background 0.35s ease;z-index:4;";

    state.canvasEl = document.createElement("canvas");
    state.canvasEl.className = "ou-w8-backdrop-particles";
    state.canvasEl.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;z-index:5;background:transparent !important;";

    root.appendChild(state.imgLayerA);
    root.appendChild(state.imgLayerB);
    root.appendChild(state.todLayer);
    root.appendChild(state.scrimLayer);
    root.appendChild(state.canvasEl);
    containerEl.insertBefore(root, containerEl.firstChild);
    state.rootLayer = root;

    state.ctx = state.canvasEl.getContext("2d");
    syncCanvasSize();

    state.resizeHandler = function() { syncCanvasSize(); };
    if (globalScope.addEventListener) {
      globalScope.addEventListener("resize", state.resizeHandler, { passive: true });
    }

    if (p.themeMode) state.themeMode = p.themeMode;
    if (p.readabilityMode) state.readabilityMode = p.readabilityMode;
    if (typeof p.climbProgress === "number") state.climbProgress = p.climbProgress;

    var initialBgId = p.bgId || (p.chapterNumber ? getBackgroundForChapter(p.chapterNumber, state.themeMode).bgId : "bg_ch01_map_day");
    if (initialBgId && state.bgById[initialBgId]) {
      state.imgLayerA.style.backgroundImage = 'url("' + state.bgById[initialBgId].dataUri + '")';
      state.currentBgId = initialBgId;
      state.currentWeather = state.bgById[initialBgId].weatherType || "copper_sparks";
    }
    applyParallaxTransform();
    updateLightingAndScrim();

    state.running = true;
    if (typeof globalScope.requestAnimationFrame === "function") {
      state.rafId = globalScope.requestAnimationFrame(drawParticleFrame);
    }
    return true;
  }

  /* Wave8Contract: cleanup() — Zero Leak Guarantee */
  function cleanup() {
    state.running = false;
    if (state.rafId !== null) {
      try { globalScope.cancelAnimationFrame(state.rafId); } catch (e) {}
      state.rafId = null;
    }
    if (state.resizeHandler && globalScope.removeEventListener) {
      globalScope.removeEventListener("resize", state.resizeHandler);
      state.resizeHandler = null;
    }
    while (state.unsubCallbacks.length > 0) {
      var unsub = state.unsubCallbacks.pop();
      try { unsub(); } catch (e) {}
    }
    if (state.rootLayer && state.rootLayer.parentNode) {
      state.rootLayer.parentNode.removeChild(state.rootLayer);
    }
    state.rootLayer = null;
    state.imgLayerA = null;
    state.imgLayerB = null;
    state.todLayer = null;
    state.scrimLayer = null;
    state.canvasEl = null;
    state.ctx = null;
    state.particles = [];
    return true;
  }

  var DynamicWorldBackdrop = {
    version: VERSION,
    agentId: AGENT_ID,
    init: init,
    mount: mount,
    cleanup: cleanup,
    loadAtlas: indexAtlas,
    getBackground: getBackground,
    getBackgroundForChapter: getBackgroundForChapter,
    getBackgroundForSubchapter: getBackgroundForSubchapter,
    getBackgroundForGame: getBackgroundForGame,
    getBackgroundForTransition: getBackgroundForTransition,
    getBackgroundForCourse: getBackgroundForCourse,
    setBackdropById: setBackdropById,
    setClimbProgress: setClimbProgress,
    setThemeMode: setThemeMode,
    setReadabilityMode: setReadabilityMode,
    setWeatherEnabled: setWeatherEnabled,
    triggerCelebrationBurst: triggerCelebrationBurst,
    getStats: function() {
      return {
        version: VERSION,
        agentId: AGENT_ID,
        totalLoadedBackgrounds: Object.keys(state.bgById).length,
        currentBgId: state.currentBgId,
        currentWeather: state.currentWeather,
        themeMode: state.themeMode,
        readabilityMode: state.readabilityMode,
        climbProgress: state.climbProgress,
        isRunning: state.running
      };
    }
  };

  globalScope.OpenU = globalScope.OpenU || {};
  globalScope.OpenU.Wave8 = globalScope.OpenU.Wave8 || {};
  globalScope.OpenU.Wave8.DynamicWorldBackdrop = DynamicWorldBackdrop;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = DynamicWorldBackdrop;
  }
})(typeof window !== "undefined" ? window : globalThis);
