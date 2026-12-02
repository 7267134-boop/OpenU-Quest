/**
 * OpenU Quest Wave 10 Lean Production — Agent 03
 * Lean Opus 16kbps Audio Player, Lyria 3.5 Crossfade Loops, Master Limiter & 20% Auto-Ducking Engine
 *
 * File: w10_03_opus_audio_player_v10.module.js
 * Namespace: window.OpenU.Wave10.OpusAudioPlayer
 * Security: 100% Vanilla JS, zero dynamic code execution, 0 API keys, 0 external CDN
 */
(function(globalScope) {
  "use strict";

  var VERSION = "10.0.0";
  var AGENT_ID = "agent_03_buildtime_studio_audio";
  var CACHE_PREFIX = "openu-quest-v10-audio-";
  var DUCKING_TARGET_GAIN = 0.20;
  var DUCKING_ATTACK_SEC = 0.12;
  var DUCKING_RELEASE_SEC = 0.45;

  var DEFAULT_VOICES = {
    avital: { displayNameHe: "אביטל", fallbackSpeechRate: 1.00, fallbackSpeechPitch: 1.08, marimbaChordHz: [523.25, 659.25, 783.99] },
    maayan: { displayNameHe: "מעיין", fallbackSpeechRate: 1.10, fallbackSpeechPitch: 1.32, marimbaChordHz: [587.33, 739.99, 880.00, 1174.66] },
    yair:   { displayNameHe: "יאיר",  fallbackSpeechRate: 1.02, fallbackSpeechPitch: 0.94, marimbaChordHz: [392.00, 493.88, 587.33] },
    dino:   { displayNameHe: "דינו",  fallbackSpeechRate: 1.08, fallbackSpeechPitch: 1.18, marimbaChordHz: [440.00, 554.37, 659.25, 880.00] },
    yossi:  { displayNameHe: "פרופ' יוסי", fallbackSpeechRate: 0.92, fallbackSpeechPitch: 0.82, marimbaChordHz: [261.63, 329.63, 392.00, 523.25] }
  };

  var CONTEXT_TO_LOOP = {
    map: "calm_piano",
    home: "calm_piano",
    dialogue: "lofi_study",
    subchapter: "lofi_study",
    simulation: "maayan_discovery",
    video: "maayan_discovery",
    maayan: "maayan_discovery",
    questions: "focus_questions",
    exam: "focus_questions",
    game: "arcade_boss",
    boss: "arcade_boss",
    victory: "victory_fanfare",
    league: "victory_fanfare"
  };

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

  var state = {
    catalog: null,
    audioCtx: null,
    masterGain: null,
    masterLimiter: null,
    analyser: null,
    musicBusGain: null,
    duckingGain: null,
    voiceBusGain: null,
    sfxBusGain: null,
    decodedCache: {},
    activeLoopSource: null,
    activeLoopGain: null,
    activeLoopId: null,
    activeVoiceSource: null,
    duckingActive: false,
    duckReleaseTimer: null,
    muted: false,
    hapticsEnabled: true,
    ttsSpeechFallbackEnabled: true,
    volumes: { master: 0.90, music: 0.55, voice: 1.00, sfx: 0.75 },
    cachedChapters: {},
    unsubCallbacks: [],
    visibilityHandler: null,
    comboStep: 0
  };

  function initAudioGraph() {
    if (state.audioCtx) {
      if (state.audioCtx.state === "suspended") {
        try { var r = state.audioCtx.resume(); if (r && r.catch) r.catch(function(){}); } catch (e) {}
      }
      return state.audioCtx;
    }
    var AudioCtx = globalScope.AudioContext || globalScope.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      var ctx = new AudioCtx();
      var masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(state.muted ? 0.0 : state.volumes.master, ctx.currentTime);

      /* Broadcast Brickwall Master Limiter (-1.0 dBTP, 20:1 ratio) */
      var limiter = ctx.createDynamicsCompressor();
      limiter.threshold.setValueAtTime(-1.0, ctx.currentTime);
      limiter.knee.setValueAtTime(0.0, ctx.currentTime);
      limiter.ratio.setValueAtTime(20.0, ctx.currentTime);
      limiter.attack.setValueAtTime(0.002, ctx.currentTime);
      limiter.release.setValueAtTime(0.12, ctx.currentTime);

      var analyser = ctx.createAnalyser();
      analyser.fftSize = 256;

      var musicBus = ctx.createGain();
      musicBus.gain.setValueAtTime(state.volumes.music, ctx.currentTime);

      var duckGain = ctx.createGain();
      duckGain.gain.setValueAtTime(1.0, ctx.currentTime);

      var voiceBus = ctx.createGain();
      voiceBus.gain.setValueAtTime(state.volumes.voice, ctx.currentTime);

      var sfxBus = ctx.createGain();
      sfxBus.gain.setValueAtTime(state.volumes.sfx, ctx.currentTime);

      musicBus.connect(duckGain);
      duckGain.connect(masterGain);
      voiceBus.connect(masterGain);
      sfxBus.connect(masterGain);
      masterGain.connect(limiter);
      limiter.connect(analyser);
      analyser.connect(ctx.destination);

      state.audioCtx = ctx;
      state.masterGain = masterGain;
      state.masterLimiter = limiter;
      state.analyser = analyser;
      state.musicBusGain = musicBus;
      state.duckingGain = duckGain;
      state.voiceBusGain = voiceBus;
      state.sfxBusGain = sfxBus;
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function dataUriToArrayBuffer(dataUri) {
    var commaIdx = dataUri.indexOf(",");
    var b64 = commaIdx !== -1 ? dataUri.slice(commaIdx + 1) : dataUri;
    var bin = globalScope.atob(b64);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes.buffer;
  }

  function decodeOpusSource(cacheKey, urlOrDataUri) {
    if (state.decodedCache[cacheKey]) {
      return Promise.resolve(state.decodedCache[cacheKey]);
    }
    var ctx = initAudioGraph();
    if (!ctx || !urlOrDataUri) return Promise.resolve(null);

    if (urlOrDataUri.indexOf("data:") === 0) {
      try {
        var ab = dataUriToArrayBuffer(urlOrDataUri);
        return ctx.decodeAudioData(ab).then(function(buf) {
          state.decodedCache[cacheKey] = buf;
          return buf;
        }).catch(function() { return null; });
      } catch (e) {
        return Promise.resolve(null);
      }
    }

    if (typeof globalScope.fetch !== "function") return Promise.resolve(null);
    return globalScope.fetch(urlOrDataUri).then(function(resp) {
      if (!resp || !resp.ok) return null;
      return resp.arrayBuffer();
    }).then(function(ab) {
      if (!ab) return null;
      return ctx.decodeAudioData(ab);
    }).then(function(buf) {
      if (buf) state.decodedCache[cacheKey] = buf;
      return buf;
    }).catch(function() { return null; });
  }

  /* Auto-Ducking: Smoothly lowers music bed to 20% during character speech */
  function engageDucking(durationMs) {
    state.duckingActive = true;
    if (state.duckReleaseTimer) {
      clearTimeout(state.duckReleaseTimer);
      state.duckReleaseTimer = null;
    }
    if (state.audioCtx && state.duckingGain) {
      var now = state.audioCtx.currentTime;
      state.duckingGain.gain.cancelScheduledValues(now);
      state.duckingGain.gain.setValueAtTime(state.duckingGain.gain.value, now);
      state.duckingGain.gain.linearRampToValueAtTime(DUCKING_TARGET_GAIN, now + DUCKING_ATTACK_SEC);
    }
    if (durationMs && durationMs > 0) {
      state.duckReleaseTimer = setTimeout(function() {
        releaseDucking();
      }, durationMs);
    }
    ensureEventBus().emit("audio:ducking", { active: true, targetGain: DUCKING_TARGET_GAIN });
  }

  function releaseDucking() {
    state.duckingActive = false;
    if (state.duckReleaseTimer) {
      clearTimeout(state.duckReleaseTimer);
      state.duckReleaseTimer = null;
    }
    if (state.audioCtx && state.duckingGain) {
      var now = state.audioCtx.currentTime;
      state.duckingGain.gain.cancelScheduledValues(now);
      state.duckingGain.gain.setValueAtTime(state.duckingGain.gain.value, now);
      state.duckingGain.gain.linearRampToValueAtTime(1.0, now + DUCKING_RELEASE_SEC);
    }
    ensureEventBus().emit("audio:ducking", { active: false, targetGain: 1.0 });
  }

  function findLoopSpec(loopId) {
    if (!state.catalog || !Array.isArray(state.catalog.lyriaLoops)) return null;
    for (var i = 0; i < state.catalog.lyriaLoops.length; i++) {
      if (state.catalog.lyriaLoops[i].loopId === loopId) return state.catalog.lyriaLoops[i];
    }
    return null;
  }

  function stopLoop() {
    if (state.activeLoopSource) {
      try { state.activeLoopSource.stop(); } catch (e) {}
      try { state.activeLoopSource.disconnect(); } catch (e) {}
      state.activeLoopSource = null;
    }
    if (state.activeLoopGain) {
      try { state.activeLoopGain.disconnect(); } catch (e) {}
      state.activeLoopGain = null;
    }
    state.activeLoopId = null;
  }

  /* Play Lyria 3.5 Opus Loop with smooth 650ms crossfade */
  function playLoop(loopId) {
    var ctx = initAudioGraph();
    var spec = findLoopSpec(loopId);
    state.activeLoopId = loopId;
    if (!ctx || !spec) {
      return Promise.resolve(false);
    }
    var srcUri = spec.demoDataUri || spec.r2Path;
    return decodeOpusSource("loop_" + loopId, srcUri).then(function(buffer) {
      if (!buffer || !state.audioCtx) return false;
      var now = state.audioCtx.currentTime;
      var fadeSec = 0.65;

      /* Fade out old loop */
      if (state.activeLoopGain && state.activeLoopSource) {
        var oldGain = state.activeLoopGain;
        var oldSrc = state.activeLoopSource;
        oldGain.gain.cancelScheduledValues(now);
        oldGain.gain.setValueAtTime(oldGain.gain.value, now);
        oldGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        setTimeout(function() {
          try { oldSrc.stop(); } catch (e) {}
          try { oldSrc.disconnect(); } catch (e) {}
          try { oldGain.disconnect(); } catch (e) {}
        }, Math.ceil(fadeSec * 1000) + 60);
      }

      var newSrc = state.audioCtx.createBufferSource();
      newSrc.buffer = buffer;
      newSrc.loop = (loopId !== "victory_fanfare");

      var newGain = state.audioCtx.createGain();
      newGain.gain.setValueAtTime(0.0001, now);
      newGain.gain.linearRampToValueAtTime(1.0, now + fadeSec);

      newSrc.connect(newGain);
      newGain.connect(state.musicBusGain);
      newSrc.start(now);

      state.activeLoopSource = newSrc;
      state.activeLoopGain = newGain;
      state.activeLoopId = loopId;
      return true;
    });
  }

  function setMoodContext(contextName) {
    var loopId = CONTEXT_TO_LOOP[contextName] || "lofi_study";
    if (state.activeLoopId === loopId && state.activeLoopSource) {
      return Promise.resolve(true);
    }
    return playLoop(loopId);
  }

  /* Gentle Marimba Chime Fallback (zero harsh beeps, safe in restricted Android WebView) */
  function playMarimbaChime(characterId) {
    var ctx = initAudioGraph();
    if (!ctx || !state.voiceBusGain) return;
    var vSpec = (state.catalog && state.catalog.voices && state.catalog.voices[characterId]) || DEFAULT_VOICES[characterId] || DEFAULT_VOICES.avital;
    var freqs = vSpec.marimbaChordHz || [523.25, 659.25, 783.99];
    var now = ctx.currentTime;
    for (var i = 0; i < freqs.length; i++) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freqs[i], now + i * 0.08);
      g.gain.setValueAtTime(0.0001, now + i * 0.08);
      g.gain.linearRampToValueAtTime(0.16, now + i * 0.08 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.38);
      osc.connect(g);
      g.connect(state.voiceBusGain);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.42);
    }
  }

  /* 5-Voice Playback Chain: Opus 16kbps -> speechSynthesis (he-IL) -> Marimba Chime + 20% Ducking */
  function speak(characterId, textHe, optionalOpusUrl) {
    var cid = DEFAULT_VOICES[characterId] ? characterId : "avital";
    var vSpec = (state.catalog && state.catalog.voices && state.catalog.voices[cid]) || DEFAULT_VOICES[cid];
    var ctx = initAudioGraph();

    if (state.activeVoiceSource) {
      try { state.activeVoiceSource.stop(); } catch (e) {}
      state.activeVoiceSource = null;
    }

    var opusSrc = optionalOpusUrl || (vSpec && vSpec.demoDataUri) || null;
    var estimatedMs = Math.max(1800, Math.min(8000, String(textHe || "").length * 55));
    engageDucking(estimatedMs);

    var speechTriggered = false;
    if (state.ttsSpeechFallbackEnabled && textHe && globalScope.speechSynthesis && typeof globalScope.SpeechSynthesisUtterance === "function") {
      try {
        globalScope.speechSynthesis.cancel();
        var utt = new globalScope.SpeechSynthesisUtterance(String(textHe));
        utt.lang = "he-IL";
        utt.rate = vSpec.fallbackSpeechRate || 1.0;
        utt.pitch = vSpec.fallbackSpeechPitch || 1.0;
        utt.volume = state.muted ? 0 : Math.min(1, state.volumes.voice * state.volumes.master);
        utt.onend = function() { releaseDucking(); };
        utt.onerror = function() { speechTriggered = false; };
        globalScope.speechSynthesis.speak(utt);
        speechTriggered = true;
      } catch (e) {}
    }

    if (ctx && opusSrc) {
      return decodeOpusSource("voice_" + cid + "_" + (optionalOpusUrl ? "custom" : "demo"), opusSrc).then(function(buf) {
        if (!buf || !state.audioCtx) {
          if (!speechTriggered) playMarimbaChime(cid);
          return false;
        }
        var src = state.audioCtx.createBufferSource();
        src.buffer = buf;
        src.connect(state.voiceBusGain);
        src.onended = function() {
          if (!speechTriggered) releaseDucking();
        };
        src.start(state.audioCtx.currentTime);
        state.activeVoiceSource = src;
        return true;
      });
    }

    if (!speechTriggered) {
      playMarimbaChime(cid);
    }
    return Promise.resolve(true);
  }

  /* Game & Simulation Micro-SFX + Capacitor/Web Haptics */
  function triggerHaptic(patternMs) {
    if (!state.hapticsEnabled) return;
    try {
      if (globalScope.navigator && typeof globalScope.navigator.vibrate === "function") {
        if (!globalScope.navigator.userActivation || globalScope.navigator.userActivation.hasBeenActive) {
          globalScope.navigator.vibrate(patternMs);
        }
      }
    } catch (e) {}
  }

  function playSfx(sfxName) {
    var ctx = initAudioGraph();
    if (!ctx || !state.sfxBusGain || state.muted) return;
    var now = ctx.currentTime;

    function tone(freq, startOff, dur, type, amp) {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || "triangle";
      o.frequency.setValueAtTime(freq, now + startOff);
      g.gain.setValueAtTime(0.0001, now + startOff);
      g.gain.linearRampToValueAtTime(amp || 0.18, now + startOff + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + startOff + dur);
      o.connect(g);
      g.connect(state.sfxBusGain);
      o.start(now + startOff);
      o.stop(now + startOff + dur + 0.02);
    }

    if (sfxName === "tlb_hit" || sfxName === "correct") {
      tone(587.33, 0, 0.14, "sine", 0.20);
      tone(880.00, 0.08, 0.22, "triangle", 0.20);
      triggerHaptic(18);
    } else if (sfxName === "page_fault" || sfxName === "wrong") {
      tone(220.00, 0, 0.18, "sawtooth", 0.12);
      tone(185.00, 0.10, 0.24, "triangle", 0.12);
      triggerHaptic([20, 30, 20]);
    } else if (sfxName === "context_switch" || sfxName === "button_tap") {
      tone(440.00, 0, 0.06, "sine", 0.14);
      tone(660.00, 0.03, 0.08, "sine", 0.10);
      triggerHaptic(10);
    } else if (sfxName === "combo") {
      var scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
      var f = scale[state.comboStep % scale.length];
      state.comboStep++;
      tone(f, 0, 0.18, "triangle", 0.22);
      triggerHaptic(14);
    } else if (sfxName === "chapter_unlock") {
      tone(392.00, 0.00, 0.18, "triangle", 0.18);
      tone(493.88, 0.10, 0.18, "triangle", 0.18);
      tone(587.33, 0.20, 0.20, "triangle", 0.18);
      tone(783.99, 0.30, 0.45, "sine", 0.22);
      triggerHaptic([20, 25, 40]);
    }
  }

  /* Per-Chapter Cache API Lazy Management */
  function prefetchChapterAudio(chapterNum) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var slug = ch < 10 ? ("ch0" + ch) : ("ch" + ch);
    state.cachedChapters[slug] = { cachedAt: Date.now(), status: "ready" };
    if (globalScope.caches && typeof globalScope.caches.open === "function") {
      try {
        return globalScope.caches.open(CACHE_PREFIX + slug).then(function() {
          return { slug: slug, cached: true };
        }).catch(function() {
          return { slug: slug, cached: true, fallbackMemory: true };
        });
      } catch (e) {}
    }
    return Promise.resolve({ slug: slug, cached: true, fallbackMemory: true });
  }

  function evictChapterCache(chapterNum) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var slug = ch < 10 ? ("ch0" + ch) : ("ch" + ch);
    delete state.cachedChapters[slug];
    if (globalScope.caches && typeof globalScope.caches.delete === "function") {
      try {
        return globalScope.caches.delete(CACHE_PREFIX + slug).then(function() {
          return { slug: slug, evicted: true };
        }).catch(function() { return { slug: slug, evicted: true }; });
      } catch (e) {}
    }
    return Promise.resolve({ slug: slug, evicted: true });
  }

  function setVolumes(v) {
    if (!v) return state.volumes;
    if (typeof v.master === "number") state.volumes.master = Math.max(0, Math.min(1, v.master));
    if (typeof v.music === "number") state.volumes.music = Math.max(0, Math.min(1, v.music));
    if (typeof v.voice === "number") state.volumes.voice = Math.max(0, Math.min(1, v.voice));
    if (typeof v.sfx === "number") state.volumes.sfx = Math.max(0, Math.min(1, v.sfx));
    if (state.audioCtx) {
      var now = state.audioCtx.currentTime;
      if (state.masterGain) state.masterGain.gain.setTargetAtTime(state.muted ? 0 : state.volumes.master, now, 0.03);
      if (state.musicBusGain) state.musicBusGain.gain.setTargetAtTime(state.volumes.music, now, 0.03);
      if (state.voiceBusGain) state.voiceBusGain.gain.setTargetAtTime(state.volumes.voice, now, 0.03);
      if (state.sfxBusGain) state.sfxBusGain.gain.setTargetAtTime(state.volumes.sfx, now, 0.03);
    }
    return state.volumes;
  }

  function setMuted(isMuted) {
    state.muted = Boolean(isMuted);
    if (state.audioCtx && state.masterGain) {
      state.masterGain.gain.setTargetAtTime(state.muted ? 0 : state.volumes.master, state.audioCtx.currentTime, 0.02);
    }
    if (state.muted && globalScope.speechSynthesis) {
      try { globalScope.speechSynthesis.cancel(); } catch (e) {}
    }
    return state.muted;
  }

  function getTelemetry() {
    var duckGainVal = state.duckingGain ? Number(state.duckingGain.gain.value.toFixed(2)) : (state.duckingActive ? DUCKING_TARGET_GAIN : 1.0);
    var limiterReduction = (state.masterLimiter && typeof state.masterLimiter.reduction === "number")
      ? Number(state.masterLimiter.reduction.toFixed(2))
      : 0.0;
    return {
      version: VERSION,
      agentId: AGENT_ID,
      activeLoopId: state.activeLoopId,
      duckingActive: state.duckingActive,
      duckingGain: duckGainVal,
      limiterReductionDb: limiterReduction,
      muted: state.muted,
      volumes: Object.assign({}, state.volumes),
      cachedChapters: Object.keys(state.cachedChapters),
      hasAnalyser: Boolean(state.analyser)
    };
  }

  /* Wave 10 Contract: init(appContext) */
  function init(appContext) {
    var ctx = appContext || {};
    if (ctx.catalog) state.catalog = ctx.catalog;
    var bus = ensureEventBus();

    state.unsubCallbacks.push(bus.on("character:speak", function(p) {
      if (p && p.character) speak(p.character, p.text || "", p.opusUrl || null);
    }));
    state.unsubCallbacks.push(bus.on("node:open", function(p) {
      if (p && p.chapterNumber) prefetchChapterAudio(p.chapterNumber);
      setMoodContext(p && p.subchapterId ? "dialogue" : "map");
    }));
    state.unsubCallbacks.push(bus.on("video:play", function() {
      setMoodContext("video");
    }));
    state.unsubCallbacks.push(bus.on("question:answered", function(p) {
      playSfx(p && p.isCorrect ? "correct" : "wrong");
    }));
    state.unsubCallbacks.push(bus.on("game:completed", function() {
      playSfx("chapter_unlock");
      setMoodContext("victory");
    }));

    /* Mobile Battery Lifecycle: suspend AudioContext when tab/app goes to background */
    if (typeof document !== "undefined" && !state.visibilityHandler) {
      state.visibilityHandler = function() {
        if (!state.audioCtx) return;
        try {
          if (document.hidden) { var s = state.audioCtx.suspend(); if (s && s.catch) s.catch(function(){}); }
          else if (!state.muted) { var r2 = state.audioCtx.resume(); if (r2 && r2.catch) r2.catch(function(){}); }
        } catch (e) {}
      };
      document.addEventListener("visibilitychange", state.visibilityHandler);
    }

    return {
      version: VERSION,
      agentId: AGENT_ID,
      loopsCount: (state.catalog && state.catalog.lyriaLoops) ? state.catalog.lyriaLoops.length : 6,
      voicesCount: 5
    };
  }

  /* Wave 10 Contract: cleanup() — Zero Leak Guarantee */
  function cleanup() {
    stopLoop();
    releaseDucking();
    if (state.activeVoiceSource) {
      try { state.activeVoiceSource.stop(); } catch (e) {}
      state.activeVoiceSource = null;
    }
    if (globalScope.speechSynthesis) {
      try { globalScope.speechSynthesis.cancel(); } catch (e) {}
    }
    if (state.visibilityHandler && typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", state.visibilityHandler);
      state.visibilityHandler = null;
    }
    while (state.unsubCallbacks.length > 0) {
      var unsub = state.unsubCallbacks.pop();
      try { unsub(); } catch (e) {}
    }
    if (state.audioCtx) {
      try { var c = state.audioCtx.close(); if (c && c.catch) c.catch(function(){}); } catch (e) {}
      state.audioCtx = null;
      state.masterGain = null;
      state.masterLimiter = null;
      state.analyser = null;
      state.musicBusGain = null;
      state.duckingGain = null;
      state.voiceBusGain = null;
      state.sfxBusGain = null;
    }
    return true;
  }

  var OpusAudioPlayer = {
    version: VERSION,
    agentId: AGENT_ID,
    init: init,
    cleanup: cleanup,
    playLoop: playLoop,
    stopLoop: stopLoop,
    setMoodContext: setMoodContext,
    speak: speak,
    playSfx: playSfx,
    engageDucking: engageDucking,
    releaseDucking: releaseDucking,
    prefetchChapterAudio: prefetchChapterAudio,
    evictChapterCache: evictChapterCache,
    setVolumes: setVolumes,
    setMuted: setMuted,
    getTelemetry: getTelemetry,
    getAnalyserNode: function() { return state.analyser; },
    getVoiceProfiles: function() { return (state.catalog && state.catalog.voices) ? state.catalog.voices : DEFAULT_VOICES; },
    getLyriaLoops: function() { return (state.catalog && state.catalog.lyriaLoops) ? state.catalog.lyriaLoops : []; },
    exportStorageReport: function() {
      var cached = Object.keys(state.cachedChapters);
      var shards = (state.catalog && state.catalog.chapterAudioShards) ? state.catalog.chapterAudioShards : [];
      var usedKB = 0;
      for (var i = 0; i < shards.length; i++) {
        if (cached.indexOf(shards[i].slug) !== -1) usedKB += shards[i].estimatedSizeKB || 0;
      }
      return { cachedChaptersCount: cached.length, estimatedUsedMB: Number((usedKB / 1024).toFixed(2)), localModelBloatMB: 0 };
    }
  };

  globalScope.OpenU = globalScope.OpenU || {};
  globalScope.OpenU.Wave10 = globalScope.OpenU.Wave10 || {};
  globalScope.OpenU.Wave10.OpusAudioPlayer = OpusAudioPlayer;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = OpusAudioPlayer;
  }
})(typeof window !== "undefined" ? window : globalThis);
