/**
 * OpenU Quest v9.0 — Agent 05: 10x Studio Audio, Natural Male/Female Hebrew Voices & SFX Engine
 * File: w9_05_studio_audio_male_female_voices_10x.module.js
 * Namespace: window.OpenU.Wave9.StudioAudioAndVoices10x
 * Backwards-Compatible Aliases: window.OpenU.Wave8.AudioVoiceAndMusic, window.OpenU.AudioHaptics
 *
 * Key Wave 9 Upgrades:
 *  1. Zero harsh sawtooth/square oscillators — 100% warm sine/triangle/FM-marimba/kalimba/felt-piano DSP.
 *  2. Master Bus: 3-Band EQ (Headphones vs Phone Speaker Profile) -> Warm Lowpass -> DynamicsCompressor -> Soft Limiter -> AnalyserNode.
 *  3. Smooth Auto-Ducking: Background music ramps smoothly to 20% the instant any character speaks, and restores cleanly on end.
 *  4. Smart Hebrew Male/Female Voice Cast Resolver (he-IL) across Windows/Android/Chrome/Edge/Safari + manual voice override per character.
 *  5. Built-in Hebrew CS Pronunciation Lexicon (auto-merges Agent 03's lexicon) + live Settings Hub sync (Agent 06 `settings:changed`).
 *  6. Harmonic Musical Fallback when a device lacks Hebrew TTS + Duolingo-grade warm SFX bank + Voice Preview & Calibration UI.
 *  7. 100% Offline, Zero CDN, Zero eval/new Function, Deterministic cleanup().
 */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.OpenU = root.OpenU || {};
  root.OpenU.Wave9 = root.OpenU.Wave9 || {};
  root.OpenU.Wave8 = root.OpenU.Wave8 || {};
  root.OpenU.Wave9.StudioAudioAndVoices10x = api;
  root.OpenU.Wave8.AudioVoiceAndMusic = api;
  root.OpenU.AudioHaptics = api;
  root.OpenU.StudioAudioV9 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  var STORAGE_KEY = 'openu_quest_v9_audio_studio_prefs';

  // =========================================================================
  // 1. CALIBRATED 5-CHARACTER VOICE PROFILES (NATURAL MALE / FEMALE CAST)
  // =========================================================================
  var CHARACTER_VOICES = {
    avital: {
      id: 'avital',
      nameHe: 'אביטל',
      gender: 'female',
      roleHe: 'הסבר חם ובהיר',
      rate: 1.00,
      pitch: 1.05,
      volume: 0.96,
      motifNotes: [60, 64, 67], // Warm C major felt-piano triad
      motifInstrument: 'felt_piano',
      sampleLineHe: 'שלום! בואו נבין יחד איך מערכת ההפעלה מנהלת תהליכונים וזיכרון בצורה מסודרת ונעימה.'
    },
    maayan: {
      id: 'maayan',
      nameHe: 'מעיין',
      gender: 'female',
      roleHe: 'סקרנית ומלווה אנימציות',
      rate: 1.04,
      pitch: 1.18,
      volume: 0.94,
      motifNotes: [67, 71, 74], // Playful G-B-D wooden marimba bounce
      motifInstrument: 'marimba',
      sampleLineHe: 'וואו! תראו איך הדפים עוברים דרך ה-TLB ברגע שמזיזים את הסליידר!'
    },
    yair: {
      id: 'yair',
      nameHe: 'יאיר',
      gender: 'male',
      roleHe: 'פרקטי, חד ומחובר למבחן',
      rate: 1.02,
      pitch: 0.94,
      volume: 0.96,
      motifNotes: [62, 69], // Crisp D4 -> A4 kalimba fifth
      motifInstrument: 'kalimba',
      sampleLineHe: 'בפועל בקרנל של לינוקס, בחירת גודל קוונטום נכון מונעת עומס החלפות הקשר.'
    },
    dino: {
      id: 'dino',
      nameHe: 'דינו',
      gender: 'male',
      roleHe: 'עליז וקצבי לשאלות חימום',
      rate: 1.06,
      pitch: 1.04,
      volume: 0.95,
      motifNotes: [65, 69, 72], // Cheerful F-A-C marimba triad
      motifInstrument: 'marimba',
      sampleLineHe: 'מוכנים לשאלת חימום מהירה? בואו נבדוק אם זוכרים מה ההבדל בין תהליך לתהליכון!'
    },
    yossi: {
      id: 'yossi',
      nameHe: 'פרופ׳ יוסי',
      gender: 'male',
      roleHe: 'סמכותי, עמוק ופורמלי',
      rate: 0.94,
      pitch: 0.85,
      volume: 0.98,
      motifNotes: [55, 62], // Resonant G3 -> D4 warm Rhodes baritone
      motifInstrument: 'rhodes',
      sampleLineHe: 'שימו לב להגדרה המדויקת: לפי משפט פופק-גולדברג, כל פקודה רגישה חייבת להיות גם מיוחסת.'
    }
  };

  // =========================================================================
  // 2. HEBREW CS PRONUNCIATION LEXICON (AUTO-MERGES AGENT 03 LEXICON)
  // =========================================================================
  var BASE_PRONUNCIATION_LEXICON = {
    'MMU': 'אם אם יו',
    'TLB': 'טי אל בי',
    'Inode': 'איינוד',
    'inode': 'איינוד',
    'xv6': 'אקס וי שש',
    'POSIX': 'פוזיקס',
    'RAID': 'רייד',
    'MESI': 'מסי',
    'CFS': 'סי אף אס',
    'CPU': 'סי פי יו',
    'RAM': 'ראם',
    'I/O': 'קלט פלט',
    'DMA': 'די אם איי',
    'WSClock': 'דאבליו אס קלוק',
    'EPT': 'אי פי טי',
    'VT-x': 'וי טי אקס',
    'KSM': 'קיי אס אם',
    'Docker': 'דוקר',
    'Linux': 'לינוקס',
    'Kernel': 'קרנל',
    'Mutex': 'מיוטקס',
    'Semaphore': 'סמפור',
    'Deadlock': 'קיפאון',
    'RAG': 'גרף הקצאת משאבים',
    'ACL': 'איי סי אל',
    'SETUID': 'סט יו איי די',
    'POLA': 'עקרון ההרשאה המינימלית',
    'TCB': 'טי סי בי',
    'OverlayFS': 'אוברליי אף אס',
    'cgroups': 'סי גרופס',
    'Namespaces': 'ניימספייסס',
    'vCPU': 'וי סי פי יו',
    'VMCS': 'וי אם סי אס',
    'LKM': 'אל קיי אם',
    'SR-IOV': 'אס אר איי או וי',
    'IOMMU': 'איי או אם אם יו',
    'Hypervisor': 'הייפרווייזור',
    'TRAP': 'טראפ',
    'fork()': 'פורק',
    'exec()': 'אקזק',
    'read()': 'ריד',
    'swtch()': 'סוויץ׳',
    'XP': 'נקודות ניסיון',
    'חוטי ליבה': 'תהליכונים',
    'חוט ליבה': 'תהליכון'
  };

  // =========================================================================
  // 3. 6 WARM ADAPTIVE MUSICAL SCENES (ZERO SAWTOOTH / ZERO SQUARE!)
  // =========================================================================
  var SCENES = {
    map_climb: {
      id: 'map_climb',
      nameHe: 'מפת הטיפוס (פסנתר רך)',
      bpm: 76,
      instrument: 'felt_piano',
      scale: [60, 62, 64, 67, 69, 72, 74, 76], // C major pentatonic warm
      pattern: [0, -1, 2, -1, 4, -1, 5, -1, 3, -1, 2, -1, 0, -1, -1, -1],
      bassMidi: 48,
      gain: 0.24
    },
    dialogue_feed: {
      id: 'dialogue_feed',
      nameHe: 'שיחת אביטל ויאיר (Rhodes עדין)',
      bpm: 82,
      instrument: 'rhodes',
      scale: [57, 60, 62, 64, 67, 69, 72, 74], // A minor 9 warm lofi
      pattern: [0, -1, -1, 2, 4, -1, 3, -1, 1, -1, 5, -1, 4, -1, -1, -1],
      bassMidi: 45,
      gain: 0.20
    },
    maayan_sim: {
      id: 'maayan_sim',
      nameHe: 'סימולציות מעיין (מרימבה שובבה)',
      bpm: 96,
      instrument: 'marimba',
      scale: [62, 64, 66, 69, 71, 74, 76, 78], // D major bright wooden marimba
      pattern: [0, 2, -1, 4, 5, -1, 3, 2, 1, -1, 4, -1, 6, 5, -1, -1],
      bassMidi: 50,
      gain: 0.22
    },
    questions_focus: {
      id: 'questions_focus',
      nameHe: 'זירת שאלות (מיקוד רגוע)',
      bpm: 88,
      instrument: 'kalimba',
      scale: [60, 63, 65, 67, 70, 72, 75], // C minor pentatonic gentle focus
      pattern: [0, -1, 3, -1, 4, -1, 2, -1, 5, -1, 3, -1, 1, -1, -1, -1],
      bassMidi: 48,
      gain: 0.19
    },
    arcade_game: {
      id: 'arcade_game',
      nameHe: 'משחקי סיום פרק (ארקייד הרמוני)',
      bpm: 112,
      instrument: 'marimba',
      scale: [60, 64, 67, 69, 72, 74, 76, 79],
      pattern: [0, 2, 4, 2, 5, -1, 4, 3, 2, 4, 6, 5, 4, -1, 2, -1],
      bassMidi: 48,
      gain: 0.25
    },
    victory: {
      id: 'victory',
      nameHe: 'חגיגת ניצחון וליגה',
      bpm: 104,
      instrument: 'felt_piano',
      scale: [60, 64, 67, 71, 72, 76, 79],
      pattern: [0, 2, 4, 5, 6, -1, 4, -1, 2, 4, 6, -1, 4, -1, -1, -1],
      bassMidi: 48,
      gain: 0.26
    }
  };

  // =========================================================================
  // 4. 10x DUOLINGO-GRADE HARMONIC SFX CATALOG
  // =========================================================================
  var SFX_CATALOG = {
    button_3d:      { nameHe: 'כפתור תלת-ממד', kind: 'wood_tap', notes: [72, 79], dur: 0.065, gain: 0.28 },
    button3d:       { nameHe: 'כפתור תלת-ממד', kind: 'wood_tap', notes: [72, 79], dur: 0.065, gain: 0.28 },
    hover_tick:     { nameHe: 'ריחוף כפתור שביל', kind: 'wood_tap', notes: [81], dur: 0.032, gain: 0.12 },
    bubble_pop:     { nameHe: 'פופ בועית דיבור', kind: 'marimba', notes: [69, 76], dur: 0.08, gain: 0.24 },
    pop_in:         { nameHe: 'כניסת דמות', kind: 'marimba', notes: [67, 74], dur: 0.09, gain: 0.25 },
    correct:        { nameHe: 'תשובה נכונה', kind: 'bell_chord', notes: [64, 67, 71, 76], dur: 0.34, gain: 0.34 },
    wrong:          { nameHe: 'תשובה שגויה עדינה', kind: 'soft_wood', notes: [55, 52], dur: 0.20, gain: 0.24 },
    level_up:       { nameHe: 'עליית שלב / ניצחון', kind: 'arpeggio', notes: [60, 64, 67, 72, 76, 79], dur: 0.48, gain: 0.36 },
    chapter_unlock: { nameHe: 'פתיחת פרק חדש', kind: 'swell', notes: [60, 67, 72, 76], dur: 0.55, gain: 0.32 },
    whoosh:         { nameHe: 'מעבר פרק חלק', kind: 'swell', notes: [62, 69, 74], dur: 0.35, gain: 0.24 },
    sim_complete:   { nameHe: 'השלמת סימולציה', kind: 'kalimba', notes: [67, 71, 74, 79], dur: 0.32, gain: 0.30 },
    topic_complete: { nameHe: 'סיום נושא', kind: 'kalimba', notes: [64, 69, 76], dur: 0.28, gain: 0.28 },
    xp_gain:        { nameHe: 'צבירת XP', kind: 'bell_chord', notes: [76, 83], dur: 0.22, gain: 0.26 },
    tlb_hit:        { nameHe: 'פגיעת TLB', kind: 'bell_chord', notes: [79, 86], dur: 0.14, gain: 0.22 },
    page_fault:     { nameHe: 'פסיקת דף', kind: 'soft_wood', notes: [50, 45], dur: 0.22, gain: 0.26 },
    context_switch: { nameHe: 'החלפת הקשר', kind: 'marimba', notes: [64, 69], dur: 0.10, gain: 0.20 },
    combo_step:     { nameHe: 'קומבו מתגבר', kind: 'marimba', notes: [72, 76], dur: 0.11, gain: 0.26 }
  };

  // =========================================================================
  // 5. EQ PROFILES (HEADPHONES VS PHONE SPEAKER)
  // =========================================================================
  var EQ_PROFILES = {
    headphones: {
      id: 'headphones',
      nameHe: 'מצב אוזניות (חם ומאוזן)',
      lowShelfFreq: 110, lowShelfGain: 1.5,
      midPeakFreq: 2200, midPeakGain: 0.5, midPeakQ: 1.0,
      highShelfFreq: 7500, highShelfGain: -1.0,
      highPassFreq: 35
    },
    phone_speaker: {
      id: 'phone_speaker',
      nameHe: 'מצב רמקול טלפון (חד וצלול)',
      lowShelfFreq: 180, lowShelfGain: -2.5,
      midPeakFreq: 2600, midPeakGain: 3.2, midPeakQ: 1.1,
      highShelfFreq: 6800, highShelfGain: 1.5,
      highPassFreq: 130
    }
  };

  // =========================================================================
  // 6. STATE, PREFERENCES & SAFE STORAGE
  // =========================================================================
  function defaultPrefs() {
    return {
      muted: false,
      ttsEnabled: true,
      hapticsEnabled: true,
      speechRateMultiplier: 1.0,
      eqProfile: 'headphones',
      volumes: { master: 0.85, voice: 0.95, music: 0.42, sfx: 0.78 },
      voiceOverrides: {} // characterId -> voiceURI
    };
  }

  function loadPrefs() {
    var base = defaultPrefs();
    try {
      var raw = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          Object.keys(base).forEach(function (k) {
            if (k === 'volumes' && parsed.volumes) {
              Object.assign(base.volumes, parsed.volumes);
            } else if (k === 'voiceOverrides' && parsed.voiceOverrides) {
              Object.assign(base.voiceOverrides, parsed.voiceOverrides);
            } else if (parsed[k] !== undefined) {
              base[k] = parsed[k];
            }
          });
        }
      }
    } catch (_) {}
    return base;
  }

  function savePrefs(p) {
    try {
      if (root.localStorage) root.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch (_) {}
  }

  function clamp(v, lo, hi) {
    var n = Number(v);
    if (!isFinite(n)) return lo;
    return Math.max(lo, Math.min(hi, n));
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  var state = {
    prefs: loadPrefs(),
    ctx: null,
    masterGain: null,
    musicBus: null,
    musicDuckGain: null,
    sfxBus: null,
    voiceBus: null,
    highPass: null,
    eqLow: null,
    eqMid: null,
    eqHigh: null,
    warmLp: null,
    compressor: null,
    limiter: null,
    analyser: null,
    reverbSend: null,
    reverbConvolver: null,
    isDucking: false,
    duckSafetyTimer: 0,
    activeSceneId: null,
    musicTimer: 0,
    musicStep: 0,
    speakingCharacter: null,
    cachedHebrewVoices: [],
    unsubscribers: [],
    rafIds: new Set(),
    gestureUnlocked: false,
    gestureHandler: null,
    appContext: null
  };

  function getEventBus() {
    root.OpenU = root.OpenU || {};
    if (!root.OpenU.EventBus) {
      var map = {};
      root.OpenU.EventBus = {
        on: function (ev, fn) {
          map[ev] = map[ev] || [];
          map[ev].push(fn);
          return function () { map[ev] = (map[ev] || []).filter(function (f) { return f !== fn; }); };
        },
        emit: function (ev, payload) {
          (map[ev] || []).forEach(function (fn) { try { fn(payload); } catch (_) {} });
        }
      };
    }
    return root.OpenU.EventBus;
  }

  // =========================================================================
  // 7. WEB AUDIO MASTERING CHAIN + PROCEDURAL SILK REVERB + AUTO-DUCKING
  // =========================================================================
  function createSilkReverbIR(ctx) {
    var sampleRate = ctx.sampleRate || 44100;
    var length = Math.floor(sampleRate * 1.35);
    var ir = ctx.createBuffer(2, length, sampleRate);
    var preDelay = Math.floor(sampleRate * 0.014);
    for (var ch = 0; ch < 2; ch++) {
      var data = ir.getChannelData(ch);
      var lp = 0;
      for (var i = preDelay; i < length; i++) {
        var t = (i - preDelay) / (length - preDelay);
        var env = Math.pow(1 - t, 3.2) * 0.45;
        // Deterministic LCG noise (zero harsh clicks)
        var white = ((Math.sin(i * 12.9898 + ch * 78.233) * 43758.5453) % 1) * 2 - 1;
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env;
      }
    }
    return ir;
  }

  function ensureAudioContext() {
    if (state.ctx) {
      if (state.ctx.state === 'suspended') {
        try { state.ctx.resume(); } catch (_) {}
      }
      return state.ctx;
    }
    var Ctor = root.AudioContext || root.webkitAudioContext;
    if (!Ctor) return null;
    try {
      var ctx = new Ctor();
      state.ctx = ctx;

      // Sub-buses
      state.musicBus = ctx.createGain();
      state.musicDuckGain = ctx.createGain();
      state.musicDuckGain.gain.value = 1.0;
      state.sfxBus = ctx.createGain();
      state.voiceBus = ctx.createGain();

      // Master EQ + Warm Lowpass + DynamicsCompressor + Brickwall Limiter
      state.highPass = ctx.createBiquadFilter(); state.highPass.type = 'highpass';
      state.eqLow = ctx.createBiquadFilter(); state.eqLow.type = 'lowshelf';
      state.eqMid = ctx.createBiquadFilter(); state.eqMid.type = 'peaking';
      state.eqHigh = ctx.createBiquadFilter(); state.eqHigh.type = 'highshelf';
      state.warmLp = ctx.createBiquadFilter(); state.warmLp.type = 'lowpass';
      state.warmLp.frequency.value = 8500;
      state.warmLp.Q.value = 0.7;

      state.compressor = ctx.createDynamicsCompressor();
      state.compressor.threshold.value = -16;
      state.compressor.knee.value = 18;
      state.compressor.ratio.value = 6;
      state.compressor.attack.value = 0.006;
      state.compressor.release.value = 0.14;

      state.limiter = ctx.createDynamicsCompressor();
      state.limiter.threshold.value = -1.2;
      state.limiter.knee.value = 2;
      state.limiter.ratio.value = 20;
      state.limiter.attack.value = 0.001;
      state.limiter.release.value = 0.05;

      state.masterGain = ctx.createGain();
      state.analyser = ctx.createAnalyser();
      state.analyser.fftSize = 1024;
      state.analyser.smoothingTimeConstant = 0.82;

      // Parallel Silk Reverb Send
      state.reverbSend = ctx.createGain();
      state.reverbSend.gain.value = 0.22;
      state.reverbConvolver = ctx.createConvolver();
      state.reverbConvolver.buffer = createSilkReverbIR(ctx);

      // Routing
      state.musicBus.connect(state.musicDuckGain);
      state.musicDuckGain.connect(state.highPass);
      state.musicDuckGain.connect(state.reverbSend);

      state.sfxBus.connect(state.highPass);
      state.sfxBus.connect(state.reverbSend);

      state.voiceBus.connect(state.highPass);

      state.reverbSend.connect(state.reverbConvolver);
      state.reverbConvolver.connect(state.highPass);

      state.highPass.connect(state.eqLow);
      state.eqLow.connect(state.eqMid);
      state.eqMid.connect(state.eqHigh);
      state.eqHigh.connect(state.warmLp);
      state.warmLp.connect(state.compressor);
      state.compressor.connect(state.limiter);
      state.limiter.connect(state.masterGain);
      state.masterGain.connect(state.analyser);
      state.analyser.connect(ctx.destination);

      applyEqProfile(state.prefs.eqProfile);
      applyBusGains();
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function applyEqProfile(profileId) {
    var prof = EQ_PROFILES[profileId] || EQ_PROFILES.headphones;
    state.prefs.eqProfile = prof.id;
    savePrefs(state.prefs);
    if (!state.ctx || !state.highPass) return;
    var now = state.ctx.currentTime;
    state.highPass.frequency.setTargetAtTime(prof.highPassFreq, now, 0.03);
    state.eqLow.frequency.setTargetAtTime(prof.lowShelfFreq, now, 0.03);
    state.eqLow.gain.setTargetAtTime(prof.lowShelfGain, now, 0.03);
    state.eqMid.frequency.setTargetAtTime(prof.midPeakFreq, now, 0.03);
    state.eqMid.gain.setTargetAtTime(prof.midPeakGain, now, 0.03);
    state.eqMid.Q.setTargetAtTime(prof.midPeakQ, now, 0.03);
    state.eqHigh.frequency.setTargetAtTime(prof.highShelfFreq, now, 0.03);
    state.eqHigh.gain.setTargetAtTime(prof.highShelfGain, now, 0.03);
  }

  function applyBusGains() {
    if (!state.ctx || !state.masterGain) return;
    var now = state.ctx.currentTime;
    var muted = state.prefs.muted;
    var v = state.prefs.volumes;
    state.masterGain.gain.setTargetAtTime(muted ? 0.0001 : clamp(v.master, 0, 1), now, 0.02);
    state.musicBus.gain.setTargetAtTime(clamp(v.music, 0, 1), now, 0.04);
    state.sfxBus.gain.setTargetAtTime(clamp(v.sfx, 0, 1), now, 0.02);
    state.voiceBus.gain.setTargetAtTime(clamp(v.voice, 0, 1), now, 0.02);
  }

  function setMusicDucking(active) {
    state.isDucking = Boolean(active);
    if (state.duckSafetyTimer) {
      root.clearTimeout(state.duckSafetyTimer);
      state.duckSafetyTimer = 0;
    }
    if (!state.ctx || !state.musicDuckGain) return;
    var now = state.ctx.currentTime;
    if (active) {
      // Smoothly duck background music to 20% while any character speaks
      state.musicDuckGain.gain.setTargetAtTime(0.20, now, 0.055);
      // Safety auto-restore after 18s in case browser fails to fire onend
      state.duckSafetyTimer = root.setTimeout(function () { setMusicDucking(false); }, 18000);
    } else {
      // Smoothly rise back to 100% after speech finishes
      state.musicDuckGain.gain.setTargetAtTime(1.0, now, 0.18);
    }
  }

  function bindLazyGestureUnlock() {
    if (state.gestureHandler || !root.addEventListener) return;
    state.gestureHandler = function () {
      state.gestureUnlocked = true;
      ensureAudioContext();
      ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
        try { root.removeEventListener(ev, state.gestureHandler); } catch (_) {}
      });
    };
    ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
      try { root.addEventListener(ev, state.gestureHandler, { passive: true }); } catch (_) {}
    });
  }

  // =========================================================================
  // 8. WARM PHYSICAL INSTRUMENT SYNTHESIS (ZERO SAWTOOTH / ZERO SQUARE!)
  // =========================================================================
  function playWarmInstrument(bus, midiNote, instrument, durationSec, peakGain, startOffset) {
    var ctx = ensureAudioContext();
    if (!ctx || !bus || state.prefs.muted) return;
    var t0 = ctx.currentTime + (startOffset || 0);
    var freq = midiToFreq(midiNote);
    var dur = Math.max(0.04, durationSec || 0.25);
    var vol = clamp(peakGain || 0.22, 0.01, 0.65);

    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);

    var osc1 = ctx.createOscillator();
    var osc2 = ctx.createOscillator();
    var g2 = ctx.createGain();

    if (instrument === 'marimba' || instrument === 'wood_tap' || instrument === 'soft_wood') {
      // Organic wooden marimba: fundamental sine + 4th harmonic brief overtone
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 4, t0);
      g2.gain.setValueAtTime(instrument === 'soft_wood' ? 0.06 : 0.14, t0);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.min(0.05, dur * 0.45));

      env.gain.linearRampToValueAtTime(vol, t0 + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    } else if (instrument === 'kalimba' || instrument === 'bell_chord' || instrument === 'arpeggio') {
      // Crystalline warm kalimba / bell: sine + gentle 2.756 overtone
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, t0);
      g2.gain.setValueAtTime(0.18, t0);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * 0.65);

      env.gain.linearRampToValueAtTime(vol, t0 + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    } else if (instrument === 'rhodes') {
      // Warm FM Rhodes electric piano: sine carrier + gentle sine tine
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 3, t0);
      g2.gain.setValueAtTime(0.10, t0);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);

      env.gain.linearRampToValueAtTime(vol, t0 + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * 1.15);
    } else {
      // Felt Piano / Swell: soft triangle + warm sine octave below
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 0.5, t0);
      g2.gain.setValueAtTime(0.22, t0);

      var atk = instrument === 'swell' ? 0.08 : 0.015;
      env.gain.linearRampToValueAtTime(vol, t0 + atk);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * 1.25);
    }

    osc1.connect(env);
    osc2.connect(g2);
    g2.connect(env);
    env.connect(bus);

    osc1.start(t0);
    osc2.start(t0);
    var stopAt = t0 + dur * 1.35 + 0.04;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  // =========================================================================
  // 9. ADAPTIVE MUSIC SCHEDULER
  // =========================================================================
  function scheduleMusicStep() {
    var scene = SCENES[state.activeSceneId];
    if (!scene || !state.ctx || state.prefs.muted) return;
    var stepVal = scene.pattern[state.musicStep % scene.pattern.length];
    var stepSec = (60 / scene.bpm) / 2;
    if (stepVal >= 0 && scene.scale[stepVal] !== undefined) {
      playWarmInstrument(state.musicBus, scene.scale[stepVal], scene.instrument, stepSec * 1.6, scene.gain, 0);
    }
    if (state.musicStep % 8 === 0) {
      playWarmInstrument(state.musicBus, scene.bassMidi, 'felt_piano', stepSec * 3.5, scene.gain * 0.55, 0);
    }
    state.musicStep = (state.musicStep + 1) % 64;
  }

  function startMusic(sceneId) {
    var id = SCENES[sceneId] ? sceneId : 'map_climb';
    stopMusic();
    ensureAudioContext();
    state.activeSceneId = id;
    state.musicStep = 0;
    var ms = Math.round(((60 / SCENES[id].bpm) / 2) * 1000);
    scheduleMusicStep();
    state.musicTimer = root.setInterval(scheduleMusicStep, ms);
    return id;
  }

  function stopMusic() {
    if (state.musicTimer) {
      root.clearInterval(state.musicTimer);
      state.musicTimer = 0;
    }
    state.activeSceneId = null;
  }

  function crossfadeTo(sceneId) {
    if (state.activeSceneId === sceneId && state.musicTimer) return sceneId;
    return startMusic(sceneId);
  }

  // =========================================================================
  // 10. SMART HEBREW VOICE CAST RESOLVER + PRONUNCIATION LEXICON
  // =========================================================================
  function stripHtml(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function getMergedLexicon() {
    var merged = Object.assign({}, BASE_PRONUNCIATION_LEXICON);
    try {
      var a3 = root.OpenU && root.OpenU.Wave9 && root.OpenU.Wave9.DialogueFlowAndPronunciation;
      if (a3 && a3.pronunciationLexicon) {
        Object.assign(merged, a3.pronunciationLexicon);
      }
    } catch (_) {}
    return merged;
  }

  function prepareSpeechText(rawText) {
    var txt = stripHtml(rawText);
    if (!txt) return '';
    var lex = getMergedLexicon();
    Object.keys(lex).forEach(function (term) {
      if (txt.indexOf(term) !== -1) {
        txt = txt.split(term).join(lex[term]);
      }
    });
    // Ensure gentle breath pauses at dashes and colons
    txt = txt.replace(/\s—\s/g, ', ').replace(/:\s/g, ', ');
    return txt;
  }

  function refreshHebrewVoices() {
    if (!root.speechSynthesis || typeof root.speechSynthesis.getVoices !== 'function') {
      state.cachedHebrewVoices = [];
      return [];
    }
    var all = root.speechSynthesis.getVoices() || [];
    state.cachedHebrewVoices = all.filter(function (v) {
      var lang = String(v.lang || '').toLowerCase();
      var name = String(v.name || '').toLowerCase();
      return lang.indexOf('he') === 0 || lang.indexOf('iw') === 0 || name.indexOf('hebrew') !== -1 || name.indexOf('עברית') !== -1;
    });
    return state.cachedHebrewVoices;
  }

  function scoreVoiceForGender(voice, desiredGender) {
    var n = String(voice.name || '').toLowerCase();
    var score = 10;
    if (n.indexOf('natural') !== -1 || n.indexOf('neural') !== -1 || n.indexOf('google') !== -1) score += 25;
    var femaleHints = ['hila', 'carmit', 'sara', 'noa', 'yael', 'female', 'woman', 'הילה', 'כרמית'];
    var maleHints = ['avri', 'asaf', 'daniel', 'ori', 'male', 'man', 'אברי', 'אסף'];
    var isF = femaleHints.some(function (h) { return n.indexOf(h) !== -1; });
    var isM = maleHints.some(function (h) { return n.indexOf(h) !== -1; });
    if (desiredGender === 'female') {
      if (isF) score += 40;
      else if (isM) score -= 25;
    } else {
      if (isM) score += 40;
      else if (isF) score -= 25;
    }
    return score;
  }

  function resolveVoiceForCharacter(characterId) {
    var profile = CHARACTER_VOICES[characterId] || CHARACTER_VOICES.avital;
    var heVoices = state.cachedHebrewVoices.length ? state.cachedHebrewVoices : refreshHebrewVoices();
    if (!heVoices.length) return null;

    var overrideUri = state.prefs.voiceOverrides && state.prefs.voiceOverrides[profile.id];
    if (overrideUri) {
      var exact = heVoices.find(function (v) { return v.voiceURI === overrideUri || v.name === overrideUri; });
      if (exact) return exact;
    }

    var sorted = heVoices.slice().sort(function (a, b) {
      return scoreVoiceForGender(b, profile.gender) - scoreVoiceForGender(a, profile.gender);
    });
    return sorted[0] || null;
  }

  function playCharacterMotif(characterId) {
    var profile = CHARACTER_VOICES[characterId] || CHARACTER_VOICES.avital;
    ensureAudioContext();
    profile.motifNotes.forEach(function (note, idx) {
      playWarmInstrument(state.voiceBus, note, profile.motifInstrument, 0.22, 0.24, idx * 0.065);
    });
  }

  function speak(characterId, text, opts) {
    var profile = CHARACTER_VOICES[characterId] || CHARACTER_VOICES.avital;
    var cleanText = prepareSpeechText(text);
    var options = opts || {};
    var bus = getEventBus();

    if (state.prefs.muted) return false;

    // Gentle musical signature chime (warm, subtle)
    if (options.playMotif !== false) {
      playCharacterMotif(profile.id);
    }

    if (!state.prefs.ttsEnabled || !cleanText) return false;

    var hasTTS = Boolean(root.speechSynthesis && typeof root.SpeechSynthesisUtterance === 'function');
    var heVoice = hasTTS ? resolveVoiceForCharacter(profile.id) : null;

    if (hasTTS && (heVoice || options.allowFallbackTTS !== false)) {
      try {
        root.speechSynthesis.cancel();
        var utt = new root.SpeechSynthesisUtterance(cleanText);
        utt.lang = 'he-IL';
        if (heVoice) utt.voice = heVoice;
        var mul = clamp(options.rateMultiplier || options.rate || state.prefs.speechRateMultiplier || 1.0, 0.7, 1.35);
        utt.rate = clamp(profile.rate * mul, 0.65, 1.45);
        utt.pitch = clamp(profile.pitch, 0.78, 1.24);
        utt.volume = clamp(profile.volume * state.prefs.volumes.voice * state.prefs.volumes.master, 0, 1);

        utt.onstart = function () {
          state.speakingCharacter = profile.id;
          setMusicDucking(true);
          bus.emit('voice:speakStart', { character: profile.id, text: cleanText, voiceName: heVoice ? heVoice.name : 'default-he-IL' });
        };
        var finish = function () {
          state.speakingCharacter = null;
          setMusicDucking(false);
          bus.emit('voice:speakEnd', { character: profile.id });
        };
        utt.onend = finish;
        utt.onerror = finish;

        setMusicDucking(true);
        root.speechSynthesis.speak(utt);
        return true;
      } catch (_) {
        setMusicDucking(false);
      }
    }

    // Pleasant Harmonic Fallback if device has no TTS engine
    bus.emit('voice:speakStart', { character: profile.id, text: cleanText, fallbackMotif: true });
    root.setTimeout(function () {
      bus.emit('voice:speakEnd', { character: profile.id, fallbackMotif: true });
    }, 350);
    return true;
  }

  function stopSpeaking() {
    try {
      if (root.speechSynthesis && typeof root.speechSynthesis.cancel === 'function') {
        root.speechSynthesis.cancel();
      }
    } catch (_) {}
    state.speakingCharacter = null;
    setMusicDucking(false);
  }

  // =========================================================================
  // 11. SFX, SONIFICATION & HAPTICS API
  // =========================================================================
  function triggerHaptic(pattern) {
    if (!state.prefs.hapticsEnabled) return;
    try {
      if (root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.Haptics) {
        root.Capacitor.Plugins.Haptics.impact({ style: 'LIGHT' });
        return;
      }
      if (root.navigator && typeof root.navigator.vibrate === 'function') {
        root.navigator.vibrate(pattern || 12);
      }
    } catch (_) {}
  }

  function playSFX(name, opts) {
    if (state.prefs.muted) return;
    ensureAudioContext();
    var spec = SFX_CATALOG[name] || SFX_CATALOG.button_3d;
    var comboBoost = (opts && opts.comboStep) ? Math.min(12, Number(opts.comboStep)) : 0;
    spec.notes.forEach(function (n, idx) {
      var stepDelay = spec.kind === 'arpeggio' ? idx * 0.06 : (spec.kind === 'swell' ? idx * 0.045 : idx * 0.055);
      playWarmInstrument(state.sfxBus, n + comboBoost, spec.kind, spec.dur, spec.gain, stepDelay);
    });
    if (name === 'correct' || name === 'level_up') triggerHaptic([12, 24, 18]);
    else if (name === 'button_3d' || name === 'button3d') triggerHaptic(8);
  }

  function sonifyAlgorithmStep(algoName, value, opts) {
    if (state.prefs.muted) return;
    ensureAudioContext();
    var v = clamp(Number(value) || 0, 0, 200);
    if (algoName === 'disk_scan') {
      var maxCyl = (opts && opts.maxCylinder) || 199;
      var midi = Math.round(52 + (v / maxCyl) * 28);
      playWarmInstrument(state.sfxBus, midi, 'marimba', 0.12, 0.24, 0);
    } else if (algoName === 'tlb_hit') {
      playSFX('tlb_hit');
    } else if (algoName === 'page_fault') {
      playSFX('page_fault');
    } else {
      playSFX('context_switch');
    }
  }

  // =========================================================================
  // 12. CONTROLS, SETTINGS SYNC & WAVE 9 CONTRACT
  // =========================================================================
  function setVolume(channel, value) {
    if (!state.prefs.volumes.hasOwnProperty(channel)) return;
    state.prefs.volumes[channel] = clamp(value, 0, 1);
    savePrefs(state.prefs);
    applyBusGains();
  }

  function setMuted(m) {
    state.prefs.muted = Boolean(m);
    if (state.prefs.muted) stopSpeaking();
    savePrefs(state.prefs);
    applyBusGains();
  }

  function toggleMute() { setMuted(!state.prefs.muted); return state.prefs.muted; }
  function setTtsEnabled(en) { state.prefs.ttsEnabled = Boolean(en); if (!en) stopSpeaking(); savePrefs(state.prefs); }
  function setHapticsEnabled(en) { state.prefs.hapticsEnabled = Boolean(en); savePrefs(state.prefs); }

  function setSpeechRateMultiplier(rateMul) {
    state.prefs.speechRateMultiplier = clamp(rateMul, 0.7, 1.35);
    savePrefs(state.prefs);
    getEventBus().emit('voice:rateChanged', { rateMultiplier: state.prefs.speechRateMultiplier });
  }

  function setVoiceOverride(characterId, voiceUri) {
    if (!CHARACTER_VOICES[characterId]) return;
    if (voiceUri) state.prefs.voiceOverrides[characterId] = voiceUri;
    else delete state.prefs.voiceOverrides[characterId];
    savePrefs(state.prefs);
  }

  function applySettingsPayload(payload) {
    if (!payload || typeof payload !== 'object') return;
    var s = payload.settings && typeof payload.settings === 'object' ? payload.settings : payload;
    var eff = payload.effectiveAudio && typeof payload.effectiveAudio === 'object' ? payload.effectiveAudio : null;
    if (payload.muted !== undefined) setMuted(payload.muted);
    else if (eff && eff.mutedAll !== undefined) setMuted(eff.mutedAll);
    else if (s.mutedAll !== undefined) setMuted(s.mutedAll);
    if (payload.ttsEnabled !== undefined) setTtsEnabled(payload.ttsEnabled);
    else if (s.speechAutoRead !== undefined) setTtsEnabled(s.speechAutoRead);
    if (s.hapticsEnabled !== undefined) setHapticsEnabled(s.hapticsEnabled);
    if (s.speechRate !== undefined) setSpeechRateMultiplier(s.speechRate);
    if (s.speechRateMultiplier !== undefined) setSpeechRateMultiplier(s.speechRateMultiplier);
    if (s.eqProfile && EQ_PROFILES[s.eqProfile]) applyEqProfile(s.eqProfile);
    var vols = payload.volumes || eff;
    if (vols && typeof vols === 'object') {
      if (vols.master !== undefined) setVolume('master', vols.master);
      if (vols.voice !== undefined) setVolume('voice', vols.voice);
      else if (vols.voices !== undefined) setVolume('voice', vols.voices);
      if (vols.music !== undefined) setVolume('music', vols.music);
      if (vols.sfx !== undefined) setVolume('sfx', vols.sfx);
    }
  }

  function subscribeBus(bus, ev, fn) {
    var unsub = bus.on(ev, fn);
    if (typeof unsub === 'function') state.unsubscribers.push(unsub);
  }

  function init(appContext) {
    state.appContext = appContext || {};
    bindLazyGestureUnlock();
    refreshHebrewVoices();
    try {
      if (root.speechSynthesis && 'onvoiceschanged' in root.speechSynthesis) {
        root.speechSynthesis.onvoiceschanged = refreshHebrewVoices;
      }
    } catch (_) {}

    var bus = getEventBus();
    subscribeBus(bus, 'settings:changed', applySettingsPayload);
    subscribeBus(bus, 'voice:rateChanged', function (p) {
      if (!p) return;
      var r = typeof p.rateMultiplier === 'number' ? p.rateMultiplier : (typeof p.rate === 'number' ? p.rate : null);
      if (r !== null && Math.abs(r - state.prefs.speechRateMultiplier) > 0.001) {
        state.prefs.speechRateMultiplier = clamp(r, 0.7, 1.35);
      }
    });
    subscribeBus(bus, 'character:speak', function (p) {
      if (p) speak(p.character || 'avital', p.text || p.html || '', p);
    });
    subscribeBus(bus, 'question:answered', function (p) {
      playSFX(p && p.correct === false ? 'wrong' : 'correct');
    });
    subscribeBus(bus, 'xp:gained', function () { playSFX('xp_gain'); });
    subscribeBus(bus, 'topic:completed', function () { playSFX('topic_complete'); });
    subscribeBus(bus, 'game:completed', function () { playSFX('level_up'); });
    subscribeBus(bus, 'node:open', function () { playSFX('button_3d'); });
    subscribeBus(bus, 'path:buttonHover', function () { playSFX('hover_tick'); });
    subscribeBus(bus, 'video:play', function () { playSFX('bubble_pop'); });

    return api;
  }

  // =========================================================================
  // 13. GO-BEYOND VOICE PREVIEW, EQ & MIXER CALIBRATION STUDIO UI
  // =========================================================================
  function mount(containerEl) {
    if (!containerEl) return null;
    refreshHebrewVoices();
    var heVoices = state.cachedHebrewVoices;

    containerEl.innerHTML =
      '<div class="w9-audio-studio" dir="rtl" style="background:#ffffff;color:#0f172a;border:1.5px solid #cbd5e1;border-radius:18px;padding:14px;font-family:system-ui,-apple-system,sans-serif;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:900;color:#0f172a;">🎙️ אולפן הקולות והסאונד</div>' +
            '<div style="font-size:12px;color:#475569;">בדיקת קולות גברים ונשים בעברית, Auto-Ducking אוטומטי (20%), מיקסר ופרופילי EQ</div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button type="button" data-eq="headphones" style="padding:6px 11px;border-radius:999px;border:1.5px solid #0284c7;background:' + (state.prefs.eqProfile === 'headphones' ? '#0284c7;color:#ffffff' : '#ffffff;color:#0f172a') + ';font-size:11.5px;font-weight:800;cursor:pointer;">🎧 אוזניות</button>' +
            '<button type="button" data-eq="phone_speaker" style="padding:6px 11px;border-radius:999px;border:1.5px solid #0284c7;background:' + (state.prefs.eqProfile === 'phone_speaker' ? '#0284c7;color:#ffffff' : '#ffffff;color:#0f172a') + ';font-size:11.5px;font-weight:800;cursor:pointer;">📱 רמקול טלפון</button>' +
          '</div>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:12px;">' +
          Object.keys(CHARACTER_VOICES).map(function (cid) {
            var c = CHARACTER_VOICES[cid];
            var genderBadge = c.gender === 'female' ? '👩 אישה' : '👨 גבר';
            return '<button type="button" data-speak="' + cid + '" style="text-align:right;padding:9px 10px;border-radius:13px;border:1.5px solid #bae6fd;background:#f0f9ff;color:#0f172a;cursor:pointer;">' +
              '<div style="font-weight:900;font-size:13px;color:#0369a1;">' + c.nameHe + ' <span style="font-size:10.5px;color:#475569;">(' + genderBadge + ')</span></div>' +
              '<div style="font-size:11px;color:#334155;margin-top:2px;">' + c.roleHe + '</div>' +
              '<div style="font-size:10.5px;color:#0284c7;font-weight:800;margin-top:4px;">▶ השמע דוגמת קול</div>' +
            '</button>';
          }).join('') +
        '</div>' +

        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">' +
          ['button_3d', 'bubble_pop', 'correct', 'wrong', 'level_up', 'chapter_unlock', 'sim_complete', 'tlb_hit'].map(function (sid) {
            return '<button type="button" data-sfx="' + sid + '" style="padding:6px 10px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:11.5px;font-weight:700;cursor:pointer;">🔊 ' + SFX_CATALOG[sid].nameHe + '</button>';
          }).join('') +
        '</div>' +

        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px;">' +
          '<button type="button" data-music="dialogue_feed" style="padding:6px 11px;border-radius:10px;border:none;background:#4f46e5;color:#ffffff;font-size:12px;font-weight:800;cursor:pointer;">🎵 הפעל מוזיקת רקע (לבדיקת Ducking)</button>' +
          '<button type="button" data-music="maayan_sim" style="padding:6px 11px;border-radius:10px;border:none;background:#059669;color:#ffffff;font-size:12px;font-weight:800;cursor:pointer;">🎶 מרימבה מעיין</button>' +
          '<button type="button" data-music="stop" style="padding:6px 11px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;">⏹ עצור מוזיקה</button>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;padding:10px;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;">' +
          [['master', 'עוצמה ראשית'], ['voice', 'קולות דמויות'], ['music', 'מוזיקת רקע'], ['sfx', 'אפקטים']].map(function (pair) {
            var val = Math.round(state.prefs.volumes[pair[0]] * 100);
            return '<label style="font-size:11.5px;font-weight:700;display:flex;flex-direction:column;gap:4px;">' +
              '<span>' + pair[1] + ' (<span data-vol-lbl="' + pair[0] + '">' + val + '%</span>)</span>' +
              '<input type="range" min="0" max="100" value="' + val + '" data-vol="' + pair[0] + '" />' +
            '</label>';
          }).join('') +
        '</div>' +

        '<div style="margin-top:10px;font-size:11.5px;color:#475569;">קולות עברית שזוהו במכשיר: <strong>' + heVoices.length + '</strong>' +
          (heVoices.length ? ' (' + heVoices.slice(0, 4).map(function (v) { return v.name; }).join(', ') + ')' : ' (מצב חתימות מוזיקליות נעימות פעיל אוטומטית)') +
        '</div>' +
      '</div>';

    var onClick = function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.speak) {
        var cid = btn.dataset.speak;
        speak(cid, CHARACTER_VOICES[cid].sampleLineHe);
      } else if (btn.dataset.sfx) {
        playSFX(btn.dataset.sfx);
      } else if (btn.dataset.music) {
        if (btn.dataset.music === 'stop') stopMusic();
        else startMusic(btn.dataset.music);
      } else if (btn.dataset.eq) {
        applyEqProfile(btn.dataset.eq);
        mount(containerEl);
      }
    };
    var onInput = function (e) {
      var inp = e.target;
      if (inp && inp.dataset && inp.dataset.vol) {
        var ch = inp.dataset.vol;
        setVolume(ch, Number(inp.value) / 100);
        var lbl = containerEl.querySelector('[data-vol-lbl="' + ch + '"]');
        if (lbl) lbl.textContent = inp.value + '%';
      }
    };

    containerEl.addEventListener('click', onClick);
    containerEl.addEventListener('input', onInput);

    var cleanupMount = function () {
      containerEl.removeEventListener('click', onClick);
      containerEl.removeEventListener('input', onInput);
    };
    state.unsubscribers.push(cleanupMount);
    return { destroy: cleanupMount };
  }

  function getStatus() {
    return {
      version: '9.0.0',
      agentId: 'w9_05',
      muted: state.prefs.muted,
      ttsEnabled: state.prefs.ttsEnabled,
      hapticsEnabled: state.prefs.hapticsEnabled,
      speechRateMultiplier: state.prefs.speechRateMultiplier,
      eqProfile: state.prefs.eqProfile,
      isDucking: state.isDucking,
      activeSceneId: state.activeSceneId,
      hebrewVoicesDetected: state.cachedHebrewVoices.length,
      charactersCount: Object.keys(CHARACTER_VOICES).length,
      sfxCount: Object.keys(SFX_CATALOG).length,
      volumes: Object.assign({}, state.prefs.volumes)
    };
  }

  function getHealthStatus() {
    return {
      ok: true,
      version: '9.0.0',
      agentId: 'w9_05',
      audioContextState: state.ctx ? state.ctx.state : 'lazy_uninitialized',
      isDucking: state.isDucking,
      hebrewVoicesCount: state.cachedHebrewVoices.length
    };
  }

  function cleanup() {
    stopMusic();
    stopSpeaking();
    if (state.duckSafetyTimer) { root.clearTimeout(state.duckSafetyTimer); state.duckSafetyTimer = 0; }
    state.rafIds.forEach(function (id) { try { root.cancelAnimationFrame(id); } catch (_) {} });
    state.rafIds.clear();
    state.unsubscribers.forEach(function (u) { try { u(); } catch (_) {} });
    state.unsubscribers = [];
    if (state.ctx && typeof state.ctx.suspend === 'function') {
      try { state.ctx.suspend(); } catch (_) {}
    }
  }

  var api = {
    version: '9.0.0',
    agentId: 'w9_05',
    namespace: 'window.OpenU.Wave9.StudioAudioAndVoices10x',
    CHARACTER_VOICES: CHARACTER_VOICES,
    SFX_CATALOG: SFX_CATALOG,
    SCENES: SCENES,
    EQ_PROFILES: EQ_PROFILES,
    BASE_PRONUNCIATION_LEXICON: BASE_PRONUNCIATION_LEXICON,
    init: init,
    mount: mount,
    cleanup: cleanup,
    cleanupAll: cleanup,
    getHealthStatus: getHealthStatus,
    getStatus: getStatus,
    speak: speak,
    stopSpeaking: stopSpeaking,
    prepareSpeechText: prepareSpeechText,
    resolveVoiceForCharacter: resolveVoiceForCharacter,
    setVoiceOverride: setVoiceOverride,
    setSpeechRateMultiplier: setSpeechRateMultiplier,
    playSFX: playSFX,
    playSfx: playSFX,
    sonifyAlgorithmStep: sonifyAlgorithmStep,
    startMusic: startMusic,
    stopMusic: stopMusic,
    crossfadeTo: crossfadeTo,
    setMusicDucking: setMusicDucking,
    applyEqProfile: applyEqProfile,
    setVolume: setVolume,
    setMuted: setMuted,
    toggleMute: toggleMute,
    setTtsEnabled: setTtsEnabled,
    setHapticsEnabled: setHapticsEnabled,
    triggerHaptic: triggerHaptic,
    getAnalyser: function () { return state.analyser; }
  };

  return api;
});
