/**
 * w8_12_adaptive_audio_music_and_5voices.module.js
 * ================================================
 * Agent 12 (Wave 8) — Adaptive Music, Web Audio API DSP, 5-Character Voice
 * Interaction (Avital, Yair, Maayan, Dino, Prof. Yossi), Algorithm Sonification,
 * Haptics & Quick Volume Mixer for OpenU Quest v8.
 *
 * Namespace: window.OpenU.Wave8.AudioVoiceAndMusic
 * Contract:  Wave8Contract (version, agentId, init, mount, cleanup)
 * Security:  OWASP-clean (0 eval, 0 new Function, 0 external CDN fetches)
 */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.OpenU = root.OpenU || {};
    root.OpenU.Wave8 = root.OpenU.Wave8 || {};
    root.OpenU.Wave8.AudioVoiceAndMusic = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  var VERSION = '8.0.0';
  var AGENT_ID = 'agent_12';

  // =========================================================================
  // 1. PURE-MATH SCALES, EUCLIDEAN RHYTHMS & MUSICAL PRESETS (6 SCENES)
  // =========================================================================
  var SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11],
    pentatonicMajor: [0, 2, 4, 7, 9],
    pentatonicMinor: [0, 3, 5, 7, 10]
  };

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function bjorklund(steps, pulses) {
    steps = Math.max(1, Math.floor(steps));
    pulses = Math.max(0, Math.min(steps, Math.floor(pulses)));
    var pattern = [];
    for (var i = 0; i < steps; i++) {
      pattern.push(((i * pulses) % steps) < pulses ? 1 : 0);
    }
    return pattern;
  }

  var SCENES = {
    map_ambient: {
      id: 'map_ambient',
      labelHe: 'מפת הטיפוס',
      style: 'C418 Ambient Felt Piano',
      bpm: 74,
      rootMidi: 60,
      scale: 'lydian',
      chords: [[0, 2, 4, 6], [3, 5, 0, 2], [4, 6, 1, 3], [0, 2, 4, 6]],
      melodyPattern: bjorklund(8, 3),
      bassPattern: bjorklund(8, 2),
      instrument: 'felt_piano',
      padGain: 0.18,
      leadGain: 0.22
    },
    dialogue_lofi: {
      id: 'dialogue_lofi',
      labelHe: 'זרם השיחה',
      style: 'Lofi Rhodes',
      bpm: 84,
      rootMidi: 57,
      scale: 'dorian',
      chords: [[0, 2, 4, 6], [2, 4, 6, 1], [3, 5, 0, 2], [4, 6, 1, 3]],
      melodyPattern: bjorklund(8, 5),
      bassPattern: bjorklund(8, 3),
      instrument: 'rhodes',
      padGain: 0.16,
      leadGain: 0.20
    },
    maayan_playful: {
      id: 'maayan_playful',
      labelHe: 'מעבדת מעיין',
      style: 'Playful Marimba & Pluck',
      bpm: 108,
      rootMidi: 64,
      scale: 'pentatonicMajor',
      chords: [[0, 2, 4], [1, 3, 0], [2, 4, 1], [0, 2, 4]],
      melodyPattern: bjorklund(8, 5),
      bassPattern: bjorklund(8, 4),
      instrument: 'marimba',
      padGain: 0.12,
      leadGain: 0.24
    },
    questions_focus: {
      id: 'questions_focus',
      labelHe: 'זירת השאלות',
      style: 'Lena Raine Focus Pulse',
      bpm: 98,
      rootMidi: 55,
      scale: 'minor',
      chords: [[0, 2, 4], [5, 0, 2], [3, 5, 0], [4, 6, 1]],
      melodyPattern: bjorklund(8, 6),
      bassPattern: bjorklund(8, 4),
      instrument: 'pulse_synth',
      padGain: 0.14,
      leadGain: 0.19
    },
    games_arcade: {
      id: 'games_arcade',
      labelHe: 'זירת המשחקים',
      style: 'Toby Fox & Koji Kondo Arcade',
      bpm: 132,
      rootMidi: 62,
      scale: 'major',
      chords: [[0, 2, 4], [3, 5, 0], [4, 6, 1], [0, 2, 4]],
      melodyPattern: bjorklund(8, 7),
      bassPattern: bjorklund(8, 4),
      instrument: 'arcade_lead',
      padGain: 0.12,
      leadGain: 0.23
    },
    victory_league: {
      id: 'victory_league',
      labelHe: 'ניצחון וליגה',
      style: 'Celebratory Fanfare & League Hall',
      bpm: 118,
      rootMidi: 65,
      scale: 'major',
      chords: [[0, 2, 4, 6], [3, 5, 0, 2], [4, 6, 1, 3], [0, 2, 4, 6]],
      melodyPattern: bjorklund(8, 6),
      bassPattern: bjorklund(8, 4),
      instrument: 'fanfare_brass',
      padGain: 0.18,
      leadGain: 0.26
    }
  };

  // =========================================================================
  // 2. 5 CHARACTER VOICE SIGNATURES (AVITAL, YAIR, MAAYAN, DINO, PROF. YOSSI)
  // =========================================================================
  var CHARACTER_VOICES = {
    avital: {
      id: 'avital',
      nameHe: 'אביטל',
      timbre: 'warm_bright',
      lang: 'he-IL',
      pitch: 1.12,
      rate: 1.02,
      preferredGender: 'female',
      chimeNotes: [72, 76, 79],
      chimeWave: 'sine',
      formantHz: [620, 1480],
      chimeDuration: 0.14,
      haptic: [10]
    },
    yair: {
      id: 'yair',
      nameHe: 'יאיר',
      timbre: 'calm_crisp',
      lang: 'he-IL',
      pitch: 0.92,
      rate: 1.04,
      preferredGender: 'male',
      chimeNotes: [57, 64, 69],
      chimeWave: 'triangle',
      formantHz: [460, 1180],
      chimeDuration: 0.13,
      haptic: [12]
    },
    maayan: {
      id: 'maayan',
      nameHe: 'מעיין',
      timbre: 'playful_curious',
      lang: 'he-IL',
      pitch: 1.38,
      rate: 1.12,
      preferredGender: 'female',
      chimeNotes: [79, 83, 86, 91],
      chimeWave: 'triangle',
      formantHz: [820, 2150],
      chimeDuration: 0.10,
      haptic: [8, 24, 8]
    },
    dino: {
      id: 'dino',
      nameHe: 'דינו',
      timbre: 'rhythmic_upbeat',
      lang: 'he-IL',
      pitch: 1.18,
      rate: 1.08,
      preferredGender: 'male',
      chimeNotes: [65, 69, 72, 77],
      chimeWave: 'square',
      formantHz: [580, 1620],
      chimeDuration: 0.09,
      haptic: [10, 18, 10]
    },
    yossi: {
      id: 'yossi',
      nameHe: 'פרופ\' יוסי',
      timbre: 'deep_authoritative',
      lang: 'he-IL',
      pitch: 0.80,
      rate: 0.95,
      preferredGender: 'male',
      chimeNotes: [50, 57, 62],
      chimeWave: 'sawtooth',
      formantHz: [360, 960],
      chimeDuration: 0.18,
      haptic: [16]
    }
  };

  // =========================================================================
  // 3. SFX & OS ALGORITHM SONIFICATION CATALOG
  // =========================================================================
  var SFX_CATALOG = {
    button_3d: { notes: [64, 71], wave: 'triangle', dur: 0.06, gain: 0.20, haptic: [8] },
    pop_in: { notes: [60, 67, 72], wave: 'sine', dur: 0.055, gain: 0.16, haptic: [6] },
    typing_tick: { notes: [76], wave: 'sine', dur: 0.025, gain: 0.07, haptic: [] },
    whoosh: { sweep: [320, 960], wave: 'sine', dur: 0.16, gain: 0.14, haptic: [8] },
    magnetic_lock: { notes: [69, 81], wave: 'triangle', dur: 0.07, gain: 0.22, haptic: [14] },
    tlb_hit: { notes: [76, 83, 88], wave: 'sine', dur: 0.05, gain: 0.20, haptic: [10] },
    tlb_miss: { notes: [55, 51], wave: 'sawtooth', dur: 0.11, gain: 0.16, haptic: [22] },
    page_fault: { notes: [52, 48, 43], wave: 'sawtooth', dur: 0.13, gain: 0.20, haptic: [25, 25, 25] },
    context_switch: { sweep: [440, 660], wave: 'triangle', dur: 0.09, gain: 0.15, haptic: [10] },
    trap_gate: { notes: [62, 69, 74, 81], wave: 'square', dur: 0.06, gain: 0.17, haptic: [12, 16, 12] },
    raid_xor: { notes: [67, 72, 79, 84], wave: 'triangle', dur: 0.065, gain: 0.19, haptic: [10, 12, 18] },
    deadlock_alert: { notes: [46, 45, 46, 45], wave: 'sawtooth', dur: 0.10, gain: 0.22, haptic: [35, 30, 35] },
    safe_sequence: { notes: [60, 64, 67, 72, 76], wave: 'sine', dur: 0.08, gain: 0.22, haptic: [12, 18, 20] },
    correct: { notes: [64, 68, 71, 76], wave: 'triangle', dur: 0.08, gain: 0.24, haptic: [12, 20, 14] },
    wrong: { notes: [52, 49], wave: 'sawtooth', dur: 0.14, gain: 0.18, haptic: [30, 20, 30] },
    xp_gain: { notes: [72, 76, 79, 84], wave: 'sine', dur: 0.06, gain: 0.20, haptic: [10] },
    topic_complete: { notes: [60, 64, 67, 72, 76, 79], wave: 'triangle', dur: 0.09, gain: 0.24, haptic: [15, 25, 25] },
    level_up: { notes: [60, 64, 67, 72, 76, 79, 84], wave: 'triangle', dur: 0.10, gain: 0.26, haptic: [20, 30, 20, 40] },
    combo_step: { notes: [60], wave: 'triangle', dur: 0.07, gain: 0.22, haptic: [10] }
  };

  // =========================================================================
  // 4. STATE, SAFE STORAGE & WEB AUDIO ENGINE
  // =========================================================================
  var STORAGE_KEY = 'openu_w8_audio_prefs_v1';

  function createDefaultPrefs() {
    return {
      muted: false,
      musicVolume: 0.45,
      voiceVolume: 0.85,
      sfxVolume: 0.75,
      ttsEnabled: true,
      hapticsEnabled: true
    };
  }

  function safeLoadPrefs() {
    var base = createDefaultPrefs();
    try {
      if (root && root.localStorage) {
        var raw = root.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            Object.keys(base).forEach(function (k) {
              if (typeof parsed[k] === typeof base[k]) base[k] = parsed[k];
            });
          }
        }
      }
    } catch (_e) { /* sandboxed iframe fallback */ }
    return base;
  }

  function safeSavePrefs(prefs) {
    try {
      if (root && root.localStorage) {
        root.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      }
    } catch (_e) { /* ignore storage quota/sandbox error */ }
  }

  var state = {
    initialized: false,
    ctx: null,
    masterGain: null,
    musicBus: null,
    voiceBus: null,
    sfxBus: null,
    compressor: null,
    currentScene: 'map_ambient',
    isPlayingMusic: false,
    stepIndex: 0,
    schedulerId: null,
    prefs: safeLoadPrefs(),
    unsubscribers: [],
    gestureBound: false,
    gestureHandler: null,
    mountedEl: null,
    eventBus: null
  };

  function clamp01(v) {
    var n = Number(v);
    if (!isFinite(n)) return 0.5;
    return Math.max(0, Math.min(1, n));
  }

  function getAudioContextCtor() {
    if (!root) return null;
    return root.AudioContext || root.webkitAudioContext || null;
  }

  function ensureAudioContext() {
    if (state.ctx) {
      if (state.ctx.state === 'suspended' && typeof state.ctx.resume === 'function') {
        try { state.ctx.resume(); } catch (_e) {}
      }
      return state.ctx;
    }
    var Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    try {
      var ctx = new Ctor();
      var comp = ctx.createDynamicsCompressor ? ctx.createDynamicsCompressor() : null;
      var master = ctx.createGain();
      var musicBus = ctx.createGain();
      var voiceBus = ctx.createGain();
      var sfxBus = ctx.createGain();

      master.gain.value = state.prefs.muted ? 0 : 0.85;
      musicBus.gain.value = state.prefs.musicVolume;
      voiceBus.gain.value = state.prefs.voiceVolume;
      sfxBus.gain.value = state.prefs.sfxVolume;

      musicBus.connect(master);
      voiceBus.connect(master);
      sfxBus.connect(master);
      if (comp) {
        comp.threshold.value = -10;
        comp.knee.value = 18;
        comp.ratio.value = 6;
        master.connect(comp);
        comp.connect(ctx.destination);
      } else {
        master.connect(ctx.destination);
      }

      state.ctx = ctx;
      state.compressor = comp;
      state.masterGain = master;
      state.musicBus = musicBus;
      state.voiceBus = voiceBus;
      state.sfxBus = sfxBus;
      return ctx;
    } catch (_e) {
      return null;
    }
  }

  function bindLazyGestureUnlock() {
    if (state.gestureBound || !root || !root.addEventListener) return;
    state.gestureHandler = function () {
      ensureAudioContext();
      if (state.gestureBound && root && root.removeEventListener) {
        ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
          root.removeEventListener(ev, state.gestureHandler, true);
        });
        state.gestureBound = false;
      }
    };
    ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
      root.addEventListener(ev, state.gestureHandler, true);
    });
    state.gestureBound = true;
  }

  function applyBusGains() {
    if (!state.ctx || !state.masterGain) return;
    var now = state.ctx.currentTime;
    try {
      state.masterGain.gain.setTargetAtTime(state.prefs.muted ? 0 : 0.85, now, 0.03);
      state.musicBus.gain.setTargetAtTime(state.prefs.musicVolume, now, 0.04);
      state.voiceBus.gain.setTargetAtTime(state.prefs.voiceVolume, now, 0.03);
      state.sfxBus.gain.setTargetAtTime(state.prefs.sfxVolume, now, 0.03);
    } catch (_e) {
      state.masterGain.gain.value = state.prefs.muted ? 0 : 0.85;
      state.musicBus.gain.value = state.prefs.musicVolume;
      state.voiceBus.gain.value = state.prefs.voiceVolume;
      state.sfxBus.gain.value = state.prefs.sfxVolume;
    }
  }

  function triggerHaptic(pattern) {
    if (!state.prefs.hapticsEnabled || !pattern || !pattern.length) return false;
    try {
      if (root && root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.Haptics) {
        root.Capacitor.Plugins.Haptics.impact({ style: 'LIGHT' });
        return true;
      }
      if (root && root.navigator && typeof root.navigator.vibrate === 'function') {
        root.navigator.vibrate(pattern);
        return true;
      }
    } catch (_e) {}
    return false;
  }

  function playToneOnBus(bus, freq, opts) {
    var ctx = ensureAudioContext();
    if (!ctx || !bus || state.prefs.muted) return;
    opts = opts || {};
    var now = ctx.currentTime + (opts.delay || 0);
    var dur = Math.max(0.02, opts.dur || 0.12);
    var gainVal = Math.min(0.45, Math.max(0.005, opts.gain || 0.16));

    var osc = ctx.createOscillator();
    var env = ctx.createGain();
    var filter = ctx.createBiquadFilter ? ctx.createBiquadFilter() : null;

    osc.type = opts.wave || 'sine';
    osc.frequency.setValueAtTime(Math.max(40, freq), now);
    if (opts.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFreq), now + dur);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.015, dur * 0.25));
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    if (filter) {
      filter.type = opts.filterType || 'lowpass';
      filter.frequency.setValueAtTime(opts.cutoff || 2800, now);
      osc.connect(filter);
      filter.connect(env);
    } else {
      osc.connect(env);
    }
    env.connect(bus);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  // =========================================================================
  // 5. ADAPTIVE MUSIC SEQUENCER & EQUAL-POWER CROSSFADE
  // =========================================================================
  function scheduleMusicStep() {
    if (!state.isPlayingMusic || state.prefs.muted || state.prefs.musicVolume <= 0.001) return;
    var ctx = ensureAudioContext();
    if (!ctx || !state.musicBus) return;

    var scene = SCENES[state.currentScene] || SCENES.map_ambient;
    var scaleArr = SCALES[scene.scale] || SCALES.major;
    var step = state.stepIndex % 8;
    var bar = Math.floor(state.stepIndex / 8) % scene.chords.length;
    var chord = scene.chords[bar];

    // Pad / Chord on beat 0
    if (step === 0) {
      for (var c = 0; c < chord.length; c++) {
        var deg = chord[c] % scaleArr.length;
        var midi = scene.rootMidi + scaleArr[deg];
        playToneOnBus(state.musicBus, midiToFreq(midi), {
          wave: scene.instrument === 'arcade_lead' ? 'triangle' : 'sine',
          dur: (60 / scene.bpm) * 3.6,
          gain: scene.padGain / chord.length,
          cutoff: scene.instrument === 'felt_piano' ? 1400 : 2200
        });
      }
    }

    // Bass pulse
    if (scene.bassPattern[step]) {
      var bassMidi = scene.rootMidi - 12 + scaleArr[chord[0] % scaleArr.length];
      playToneOnBus(state.musicBus, midiToFreq(bassMidi), {
        wave: 'triangle',
        dur: (60 / scene.bpm) * 0.45,
        gain: 0.14,
        cutoff: 700
      });
    }

    // Lead melody voice
    if (scene.melodyPattern[step]) {
      var pickIdx = (state.stepIndex * 3 + bar) % chord.length;
      var leadMidi = scene.rootMidi + 12 + scaleArr[chord[pickIdx] % scaleArr.length];
      var leadWave = scene.instrument === 'arcade_lead' ? 'square' :
                     scene.instrument === 'marimba' ? 'sine' : 'triangle';
      var leadDur = scene.instrument === 'marimba' ? 0.14 : (60 / scene.bpm) * 0.42;
      playToneOnBus(state.musicBus, midiToFreq(leadMidi), {
        wave: leadWave,
        dur: leadDur,
        gain: scene.leadGain * 0.65,
        cutoff: scene.instrument === 'felt_piano' ? 1900 : 3200
      });
    }

    state.stepIndex += 1;
  }

  function startMusic(sceneId) {
    if (sceneId && SCENES[sceneId]) {
      state.currentScene = sceneId;
    }
    stopMusic();
    state.isPlayingMusic = true;
    var scene = SCENES[state.currentScene] || SCENES.map_ambient;
    var stepMs = Math.round(((60 / scene.bpm) / 2) * 1000);
    state.schedulerId = setInterval(scheduleMusicStep, stepMs);
    scheduleMusicStep();
    return state.currentScene;
  }

  function stopMusic() {
    state.isPlayingMusic = false;
    if (state.schedulerId !== null) {
      clearInterval(state.schedulerId);
      state.schedulerId = null;
    }
  }

  function crossfadeTo(sceneId, durationSec) {
    if (!SCENES[sceneId]) return false;
    if (state.currentScene === sceneId && state.isPlayingMusic) return true;
    var dur = Math.max(0.15, Number(durationSec) || 0.6);
    if (state.ctx && state.musicBus) {
      var now = state.ctx.currentTime;
      try {
        state.musicBus.gain.cancelScheduledValues(now);
        state.musicBus.gain.setValueAtTime(state.musicBus.gain.value, now);
        state.musicBus.gain.linearRampToValueAtTime(0.001, now + dur * 0.45);
        state.musicBus.gain.linearRampToValueAtTime(state.prefs.musicVolume, now + dur);
      } catch (_e) {}
    }
    state.currentScene = sceneId;
    if (state.isPlayingMusic) {
      startMusic(sceneId);
    }
    return true;
  }

  // =========================================================================
  // 6. 5-CHARACTER HARMONIC VOICE CHIMES & HEBREW TTS (Web Speech API)
  // =========================================================================
  function stripHtml(text) {
    return String(text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function playCharacterChime(characterId) {
    var profile = CHARACTER_VOICES[characterId] || CHARACTER_VOICES.avital;
    triggerHaptic(profile.haptic);
    if (state.prefs.muted || state.prefs.voiceVolume <= 0.001) return profile;
    var ctx = ensureAudioContext();
    if (!ctx || !state.voiceBus) return profile;

    for (var i = 0; i < profile.chimeNotes.length; i++) {
      playToneOnBus(state.voiceBus, midiToFreq(profile.chimeNotes[i]), {
        wave: profile.chimeWave,
        dur: profile.chimeDuration,
        delay: i * (profile.chimeDuration * 0.68),
        gain: 0.16,
        cutoff: profile.formantHz[1] || 2200
      });
    }
    return profile;
  }

  function pickHebrewVoice(preferredGender) {
    if (!root || !root.speechSynthesis || typeof root.speechSynthesis.getVoices !== 'function') {
      return null;
    }
    var voices = root.speechSynthesis.getVoices() || [];
    var heVoices = voices.filter(function (v) {
      return v && v.lang && v.lang.toLowerCase().indexOf('he') === 0;
    });
    if (!heVoices.length) return null;
    var femaleHints = ['carmit', 'hila', 'female', 'woman', 'avital'];
    var maleHints = ['asaf', 'avri', 'male', 'man'];
    var hints = preferredGender === 'female' ? femaleHints : maleHints;
    for (var i = 0; i < heVoices.length; i++) {
      var n = (heVoices[i].name || '').toLowerCase();
      for (var j = 0; j < hints.length; j++) {
        if (n.indexOf(hints[j]) !== -1) return heVoices[i];
      }
    }
    return heVoices[0];
  }

  function speak(characterId, text, opts) {
    opts = opts || {};
    var profile = playCharacterChime(characterId);
    var cleanText = stripHtml(text);
    if (!cleanText || state.prefs.muted || !state.prefs.ttsEnabled) {
      return { spoken: false, character: profile.id, chimePlayed: true };
    }
    try {
      if (root && root.speechSynthesis && typeof root.SpeechSynthesisUtterance === 'function') {
        if (opts.interrupt !== false) {
          root.speechSynthesis.cancel();
        }
        var utt = new root.SpeechSynthesisUtterance(cleanText);
        utt.lang = profile.lang;
        utt.pitch = profile.pitch;
        utt.rate = profile.rate;
        utt.volume = clamp01(state.prefs.voiceVolume);
        var voice = pickHebrewVoice(profile.preferredGender);
        if (voice) utt.voice = voice;
        root.speechSynthesis.speak(utt);
        return { spoken: true, character: profile.id, chimePlayed: true };
      }
    } catch (_e) {}
    return { spoken: false, character: profile.id, chimePlayed: true };
  }

  function stopSpeaking() {
    try {
      if (root && root.speechSynthesis && typeof root.speechSynthesis.cancel === 'function') {
        root.speechSynthesis.cancel();
      }
    } catch (_e) {}
  }

  // =========================================================================
  // 7. SFX & ALGORITHM SONIFICATION API
  // =========================================================================
  function playSFX(name, opts) {
    opts = opts || {};
    var spec = SFX_CATALOG[name] || SFX_CATALOG.button_3d;
    triggerHaptic(spec.haptic);
    if (state.prefs.muted || state.prefs.sfxVolume <= 0.001) {
      return { played: false, sfx: name };
    }
    var ctx = ensureAudioContext();
    if (!ctx || !state.sfxBus) {
      return { played: false, sfx: name };
    }

    if (name === 'combo_step') {
      var comboIdx = Math.max(0, Math.min(14, Number(opts.comboIndex) || 0));
      var scale = SCALES.pentatonicMajor;
      var midi = 60 + Math.floor(comboIdx / scale.length) * 12 + scale[comboIdx % scale.length];
      playToneOnBus(state.sfxBus, midiToFreq(midi), {
        wave: 'triangle',
        dur: 0.09,
        gain: 0.22
      });
      return { played: true, sfx: name, midi: midi };
    }

    if (spec.sweep) {
      playToneOnBus(state.sfxBus, spec.sweep[0], {
        endFreq: spec.sweep[1],
        wave: spec.wave,
        dur: spec.dur,
        gain: spec.gain
      });
      return { played: true, sfx: name };
    }

    var notes = spec.notes || [64];
    for (var i = 0; i < notes.length; i++) {
      playToneOnBus(state.sfxBus, midiToFreq(notes[i]), {
        wave: spec.wave,
        dur: spec.dur,
        delay: i * (spec.dur * 0.72),
        gain: spec.gain
      });
    }
    return { played: true, sfx: name };
  }

  // =========================================================================
  // 8. MIXER CONTROLS & PREFERENCES
  // =========================================================================
  function setVolume(channel, value) {
    var v = clamp01(value);
    if (channel === 'music') state.prefs.musicVolume = v;
    else if (channel === 'voice') state.prefs.voiceVolume = v;
    else if (channel === 'sfx') state.prefs.sfxVolume = v;
    else return false;
    applyBusGains();
    safeSavePrefs(state.prefs);
    return true;
  }

  function setMuted(muted) {
    state.prefs.muted = !!muted;
    if (state.prefs.muted) stopSpeaking();
    applyBusGains();
    safeSavePrefs(state.prefs);
    return state.prefs.muted;
  }

  function toggleMute() {
    return setMuted(!state.prefs.muted);
  }

  function setTtsEnabled(enabled) {
    state.prefs.ttsEnabled = !!enabled;
    if (!state.prefs.ttsEnabled) stopSpeaking();
    safeSavePrefs(state.prefs);
    return state.prefs.ttsEnabled;
  }

  function setHapticsEnabled(enabled) {
    state.prefs.hapticsEnabled = !!enabled;
    safeSavePrefs(state.prefs);
    return state.prefs.hapticsEnabled;
  }

  function getStatus() {
    return {
      version: VERSION,
      agentId: AGENT_ID,
      initialized: state.initialized,
      currentScene: state.currentScene,
      isPlayingMusic: state.isPlayingMusic,
      prefs: Object.assign({}, state.prefs),
      scenes: Object.keys(SCENES),
      characters: Object.keys(CHARACTER_VOICES),
      sfxCount: Object.keys(SFX_CATALOG).length
    };
  }

  // =========================================================================
  // 9. WAVE8 CONTRACT: init(appContext), mount(containerEl, params), cleanup()
  // =========================================================================
  function subscribeEvent(bus, evt, handler) {
    if (!bus || typeof bus.on !== 'function') return;
    var unsub = bus.on(evt, handler);
    state.unsubscribers.push(function () {
      if (typeof unsub === 'function') unsub();
      else if (typeof bus.off === 'function') bus.off(evt, handler);
    });
  }

  function init(appContext) {
    if (state.initialized) return api;
    state.initialized = true;
    bindLazyGestureUnlock();

    var bus = (appContext && appContext.eventBus) || (root && root.OpenU && root.OpenU.EventBus) || null;
    state.eventBus = bus;

    if (bus) {
      subscribeEvent(bus, 'character:speak', function (payload) {
        if (!payload) return;
        speak(payload.character || 'avital', payload.text || payload.html || '', payload);
      });
      subscribeEvent(bus, 'audio:toggled', function (payload) {
        if (payload && typeof payload.muted === 'boolean') setMuted(payload.muted);
        else toggleMute();
      });
      subscribeEvent(bus, 'xp:gained', function () { playSFX('xp_gain'); });
      subscribeEvent(bus, 'question:answered', function (payload) {
        if (payload && payload.correct === false) playSFX('wrong');
        else playSFX('correct');
      });
      subscribeEvent(bus, 'topic:completed', function () { playSFX('topic_complete'); });
      subscribeEvent(bus, 'game:completed', function () {
        playSFX('level_up');
        crossfadeTo('victory_league', 0.8);
      });
      subscribeEvent(bus, 'video:play', function () {
        playSFX('pop_in');
        crossfadeTo('maayan_playful', 0.6);
      });
      subscribeEvent(bus, 'node:open', function () {
        playSFX('button_3d');
        crossfadeTo('dialogue_lofi', 0.7);
      });
      subscribeEvent(bus, 'chapter:changed', function () {
        playSFX('whoosh');
      });
    }
    return api;
  }

  function mount(containerEl, params) {
    if (!containerEl || typeof containerEl.innerHTML === 'undefined') return null;
    init(params && params.appContext);
    state.mountedEl = containerEl;

    var p = state.prefs;
    containerEl.innerHTML =
      '<div class="w8-audio-mixer" dir="rtl" style="font-family:system-ui,-apple-system,sans-serif;background:#ffffff;color:#0f172a;border:2px solid #e2e8f0;border-radius:18px;padding:16px;max-width:420px;box-shadow:0 8px 24px rgba(15,23,42,0.08);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
          '<strong style="font-size:16px;">מיקסר שמע וקולות</strong>' +
          '<button type="button" data-action="mute" style="border:none;border-radius:12px;padding:8px 14px;font-weight:700;cursor:pointer;background:' + (p.muted ? '#ef4444' : '#10b981') + ';color:#ffffff;">' +
            (p.muted ? 'מושתק' : 'שמע פעיל') +
          '</button>' +
        '</div>' +
        '<div style="display:grid;gap:10px;margin-bottom:14px;">' +
          '<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;">' +
            '<span>מוזיקת רקע</span>' +
            '<input type="range" min="0" max="100" value="' + Math.round(p.musicVolume * 100) + '" data-vol="music" style="flex:1;" />' +
          '</label>' +
          '<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;">' +
            '<span>קולות דמויות</span>' +
            '<input type="range" min="0" max="100" value="' + Math.round(p.voiceVolume * 100) + '" data-vol="voice" style="flex:1;" />' +
          '</label>' +
          '<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;">' +
            '<span>אפקטים</span>' +
            '<input type="range" min="0" max="100" value="' + Math.round(p.sfxVolume * 100) + '" data-vol="sfx" style="flex:1;" />' +
          '</label>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">' +
          Object.keys(CHARACTER_VOICES).map(function (cid) {
            return '<button type="button" data-voice="' + cid + '" style="border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:10px;padding:6px 10px;font-size:13px;font-weight:600;cursor:pointer;">' +
              CHARACTER_VOICES[cid].nameHe +
            '</button>';
          }).join('') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          Object.keys(SCENES).map(function (sid) {
            return '<button type="button" data-scene="' + sid + '" style="border:1px solid #cbd5e1;background:' + (state.currentScene === sid ? '#2563eb' : '#f1f5f9') + ';color:' + (state.currentScene === sid ? '#ffffff' : '#0f172a') + ';border-radius:10px;padding:6px 10px;font-size:12px;font-weight:600;cursor:pointer;">' +
              SCENES[sid].labelHe +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>';

    var onClick = function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!btn) return;
      if (btn.getAttribute('data-action') === 'mute') {
        toggleMute();
        mount(containerEl, params);
      } else if (btn.getAttribute('data-voice')) {
        var cid = btn.getAttribute('data-voice');
        var sampleLines = {
          avital: 'שלום! בואו נבין יחד איך מערכת ההפעלה מנהלת תהליכונים בצורה מסודרת.',
          yair: 'שימו לב לדגש החשוב הזה למבחן ולמה שמתרחש בקרנל.',
          maayan: 'היי! בואו נלחץ כאן ונראה ביחד מה קורה באנימציה!',
          dino: 'מוכנים לשאלה זריזה כדי לוודא שהכל יושב מצוין?',
          yossi: 'נבחן כעת את התנאי ההכרחי והמספיק בצורה פורמלית ומדויקת.'
        };
        speak(cid, sampleLines[cid] || 'שלום!');
      } else if (btn.getAttribute('data-scene')) {
        var sid = btn.getAttribute('data-scene');
        if (!state.isPlayingMusic) startMusic(sid);
        else crossfadeTo(sid, 0.5);
        mount(containerEl, params);
      }
    };

    var onInput = function (e) {
      var ch = e.target && e.target.getAttribute ? e.target.getAttribute('data-vol') : null;
      if (ch) setVolume(ch, Number(e.target.value) / 100);
    };

    containerEl.addEventListener('click', onClick);
    containerEl.addEventListener('input', onInput);

    state.unsubscribers.push(function () {
      try {
        containerEl.removeEventListener('click', onClick);
        containerEl.removeEventListener('input', onInput);
      } catch (_e) {}
    });

    return containerEl;
  }

  function cleanup() {
    stopMusic();
    stopSpeaking();
    while (state.unsubscribers.length) {
      var fn = state.unsubscribers.pop();
      try { fn(); } catch (_e) {}
    }
    if (state.gestureBound && root && root.removeEventListener && state.gestureHandler) {
      ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
        root.removeEventListener(ev, state.gestureHandler, true);
      });
      state.gestureBound = false;
    }
    if (state.ctx) {
      try {
        if (typeof state.ctx.suspend === 'function') state.ctx.suspend();
        if (typeof state.ctx.close === 'function') state.ctx.close();
      } catch (_e) {}
      state.ctx = null;
      state.masterGain = null;
      state.musicBus = null;
      state.voiceBus = null;
      state.sfxBus = null;
      state.compressor = null;
    }
    state.initialized = false;
    state.mountedEl = null;
    return true;
  }

  var api = {
    version: VERSION,
    agentId: AGENT_ID,
    SCENES: SCENES,
    CHARACTER_VOICES: CHARACTER_VOICES,
    SFX_CATALOG: SFX_CATALOG,
    init: init,
    mount: mount,
    cleanup: cleanup,
    startMusic: startMusic,
    stopMusic: stopMusic,
    crossfadeTo: crossfadeTo,
    setScene: crossfadeTo,
    speak: speak,
    stopSpeaking: stopSpeaking,
    playCharacterChime: playCharacterChime,
    playSFX: playSFX,
    triggerHaptic: triggerHaptic,
    setVolume: setVolume,
    setMuted: setMuted,
    toggleMute: toggleMute,
    setTtsEnabled: setTtsEnabled,
    setHapticsEnabled: setHapticsEnabled,
    getStatus: getStatus,
    bjorklund: bjorklund,
    midiToFreq: midiToFreq
  };

  return api;
});
