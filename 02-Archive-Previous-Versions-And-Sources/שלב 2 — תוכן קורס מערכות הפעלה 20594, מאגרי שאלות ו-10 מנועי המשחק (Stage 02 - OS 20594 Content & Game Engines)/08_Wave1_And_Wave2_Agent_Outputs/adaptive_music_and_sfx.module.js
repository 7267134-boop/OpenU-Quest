/**
 * OpenU Quest — Agent 03: Lead Sound Designer, Composer & Mobile Haptics Engineer
 * File: adaptive_music_and_sfx.module.js
 *
 * 100% Offline Procedural Web Audio API Engine + Multi-Track Sequencer + Haptics Bridge
 * Registered under window.OpenU.AudioHaptics (also ES6 exportable)
 * CSS Prefix: .ou-audio-
 * EventBus-integrated for seamless transitions across all screens, FSRS, and Finale Boss Battles.
 */

(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  // Ensure lightweight EventBus exists if loaded standalone
  if (!OpenU.EventBus) {
    const _listeners = {};
    OpenU.EventBus = {
      on(evt, fn) {
        (_listeners[evt] = _listeners[evt] || []).push(fn);
        return () => this.off(evt, fn);
      },
      off(evt, fn) {
        if (!_listeners[evt]) return;
        _listeners[evt] = _listeners[evt].filter(f => f !== fn);
      },
      emit(evt, payload) {
        (_listeners[evt] || []).forEach(fn => {
          try { fn(payload); } catch (_) {}
        });
      }
    };
  }

  // =========================================================================
  // 1. PERSISTENT SETTINGS & STATE
  // =========================================================================
  const STORAGE_KEY = 'ou_audio_haptics_settings_v2';

  function loadSettings() {
    const defaults = {
      musicVolume: 0.55,
      sfxVolume: 0.78,
      muted: false,
      hapticsEnabled: true
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          musicVolume: typeof parsed.musicVolume === 'number' ? Math.min(1, Math.max(0, parsed.musicVolume)) : defaults.musicVolume,
          sfxVolume: typeof parsed.sfxVolume === 'number' ? Math.min(1, Math.max(0, parsed.sfxVolume)) : defaults.sfxVolume,
          muted: Boolean(parsed.muted),
          hapticsEnabled: parsed.hapticsEnabled !== false
        };
      }
      // Backward compatibility with v1 keys
      if (localStorage.getItem('ou_muted') === '1') defaults.muted = true;
      if (localStorage.getItem('ou_haptics_off') === '1') defaults.hapticsEnabled = false;
    } catch (_) {}
    return defaults;
  }

  const settings = loadSettings();

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      localStorage.setItem('ou_muted', settings.muted ? '1' : '0');
      localStorage.setItem('ou_haptics_off', settings.hapticsEnabled ? '0' : '1');
    } catch (_) {}
  }

  // =========================================================================
  // 2. MUSICAL THEORY, FREQUENCIES & OPENU QUEST LEITMOTIF
  // =========================================================================
  const NOTE_FREQ = {
    C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.00, A2: 110.00, Bb2: 116.54, B2: 123.47,
    C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.00, Bb5: 932.33, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760.00
  };

  // C Major Pentatonic for harmonic combo climb (1..10)
  const PENTATONIC_COMBO = [
    NOTE_FREQ.C5, NOTE_FREQ.D5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5,
    NOTE_FREQ.C6, NOTE_FREQ.D6, NOTE_FREQ.E6, NOTE_FREQ.G6, NOTE_FREQ.A6
  ];

  // =========================================================================
  // 3. STUDIO WEB AUDIO GRAPH (Compressor + Reverb + Stereo Delay + Analyser)
  // =========================================================================
  let ac = null;
  let masterGain = null;
  let musicMasterGain = null;
  let sfxMasterGain = null;
  let compressor = null;
  let analyser = null;
  let reverbSend = null;
  let delaySend = null;
  let noiseBuffer = null;
  let unlocked = false;

  function createImpulseResponse(audioCtx, duration = 1.45, decay = 2.6) {
    const rate = audioCtx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = audioCtx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        // One-pole lowpass on noise for warm studio room tail
        const white = (Math.random() * 2 - 1) * env;
        prev = prev * 0.65 + white * 0.35;
        data[i] = prev * 0.5;
      }
    }
    return impulse;
  }

  function createNoiseBuffer(audioCtx) {
    const bufferSize = audioCtx.sampleRate * 1.0;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function ensureAudioContext() {
    const Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;

    if (!ac) {
      ac = new Ctx();

      compressor = ac.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.22;

      analyser = ac.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;

      masterGain = ac.createGain();
      masterGain.gain.value = settings.muted ? 0 : 1.0;

      musicMasterGain = ac.createGain();
      musicMasterGain.gain.value = settings.musicVolume;

      sfxMasterGain = ac.createGain();
      sfxMasterGain.gain.value = settings.sfxVolume;

      // Studio Warm Reverb
      const convolver = ac.createConvolver();
      convolver.buffer = createImpulseResponse(ac, 1.45, 2.7);
      reverbSend = ac.createGain();
      reverbSend.gain.value = 0.32;
      reverbSend.connect(convolver);
      convolver.connect(compressor);

      // Filtered Tape-style Delay
      const delayNode = ac.createDelay(1.0);
      delayNode.delayTime.value = 0.27;
      const delayFb = ac.createGain();
      delayFb.gain.value = 0.26;
      const delayFilter = ac.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1850;
      delaySend = ac.createGain();
      delaySend.gain.value = 0.22;

      delaySend.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(delayFb);
      delayFb.connect(delayNode);
      delayFilter.connect(compressor);

      musicMasterGain.connect(compressor);
      sfxMasterGain.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(analyser);
      analyser.connect(ac.destination);

      noiseBuffer = createNoiseBuffer(ac);
    }

    if (ac.state === 'suspended') {
      ac.resume().then(() => { unlocked = true; }).catch(() => {});
    } else {
      unlocked = true;
    }

    return ac;
  }

  // Unlock AudioContext on first mobile touch / click / keydown
  function installMobileUnlock() {
    const unlockHandler = () => {
      ensureAudioContext();
      if (ac && ac.state === 'running') {
        unlocked = true;
        OpenU.EventBus.emit('audio:unlocked', { state: ac.state });
      }
    };
    ['touchstart', 'pointerdown', 'mousedown', 'keydown'].forEach(evt => {
      global.addEventListener(evt, unlockHandler, { passive: true, once: false });
    });
  }
  if (typeof global !== 'undefined' && global.addEventListener) {
    installMobileUnlock();
  }

  function applyVolumes() {
    if (!ac) return;
    const now = ac.currentTime;
    if (masterGain) masterGain.gain.setTargetAtTime(settings.muted ? 0 : 1, now, 0.04);
    if (musicMasterGain) musicMasterGain.gain.setTargetAtTime(settings.musicVolume, now, 0.05);
    if (sfxMasterGain) sfxMasterGain.gain.setTargetAtTime(settings.sfxVolume, now, 0.04);
  }

  // =========================================================================
  // 4. STUDIO SYNTHESIS INSTRUMENTS (Warm Pad, Bass, Pluck, Percussion)
  // =========================================================================
  function playWarmPad(destBus, freqs, startTime, duration, maxGain = 0.09, cutoff = 1150) {
    if (!ac || !destBus || !freqs || !freqs.length) return;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.Q.value = 0.7;

    const env = ac.createGain();
    const att = Math.min(0.35, duration * 0.3);
    const rel = Math.min(0.65, duration * 0.4);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(maxGain, startTime + att);
    env.gain.setValueAtTime(maxGain * 0.85, Math.max(startTime + att, startTime + duration - rel));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.05);

    filter.connect(env);
    env.connect(destBus);
    if (reverbSend) env.connect(reverbSend);

    const perVoice = 1 / Math.sqrt(freqs.length);
    freqs.forEach(freq => {
      [-5, 5].forEach(detuneCents => {
        const osc = ac.createOscillator();
        const vGain = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);
        osc.detune.setValueAtTime(detuneCents, startTime);
        vGain.gain.value = 0.5 * perVoice;
        osc.connect(vGain);
        vGain.connect(filter);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.12);
      });
    });
  }

  function playSoftBass(destBus, freq, startTime, duration, maxGain = 0.22) {
    if (!ac || !destBus || !freq) return;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, startTime);

    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(maxGain, startTime + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const oscSub = ac.createOscillator();
    oscSub.type = 'sine';
    oscSub.frequency.setValueAtTime(freq, startTime);

    const oscWarm = ac.createOscillator();
    oscWarm.type = 'triangle';
    oscWarm.frequency.setValueAtTime(freq, startTime);
    const warmGain = ac.createGain();
    warmGain.gain.value = 0.28;

    oscSub.connect(filter);
    oscWarm.connect(warmGain);
    warmGain.connect(filter);
    filter.connect(env);
    env.connect(destBus);

    oscSub.start(startTime);
    oscWarm.start(startTime);
    oscSub.stop(startTime + duration + 0.04);
    oscWarm.stop(startTime + duration + 0.04);
  }

  function playMelodicPluck(destBus, freq, startTime, duration = 0.34, maxGain = 0.14, cutoff = 2600) {
    if (!ac || !destBus || !freq) return;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(650, startTime + duration);

    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(maxGain, startTime + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const osc1 = ac.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = ac.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    const overtoneGain = ac.createGain();
    overtoneGain.gain.value = 0.22;

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(destBus);
    if (delaySend) env.connect(delaySend);
    if (reverbSend) env.connect(reverbSend);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  function playPercussion(destBus, type, startTime, gainScale = 1.0) {
    if (!ac || !destBus) return;
    if (type === 'kick') {
      const osc = ac.createOscillator();
      const env = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, startTime);
      osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.11);
      env.gain.setValueAtTime(0.28 * gainScale, startTime);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);
      osc.connect(env);
      env.connect(destBus);
      osc.start(startTime);
      osc.stop(startTime + 0.18);
    } else if (type === 'snare' && noiseBuffer) {
      const src = ac.createBufferSource();
      src.buffer = noiseBuffer;
      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1750;
      bp.Q.value = 1.4;
      const env = ac.createGain();
      env.gain.setValueAtTime(0.09 * gainScale, startTime);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.11);
      src.connect(bp);
      bp.connect(env);
      env.connect(destBus);
      if (reverbSend) env.connect(reverbSend);
      src.start(startTime);
      src.stop(startTime + 0.13);
    } else if (type === 'hat' && noiseBuffer) {
      const src = ac.createBufferSource();
      src.buffer = noiseBuffer;
      const hp = ac.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 7200;
      const env = ac.createGain();
      env.gain.setValueAtTime(0.038 * gainScale, startTime);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);
      src.connect(hp);
      hp.connect(env);
      env.connect(destBus);
      src.start(startTime);
      src.stop(startTime + 0.06);
    }
  }

  // =========================================================================
  // 5. FIVE ADAPTIVE THEMES + LEITMOTIF + KERNEL ANTHEM
  // =========================================================================
  const THEMES = {
    theme_splash_menu: {
      id: 'theme_splash_menu',
      title: 'נעימת פתיחה ומפת המסע (Leitmotif)',
      bpm: 104,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4], // Cmaj7
        [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4], // Am7
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4], // Fmaj7
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.E4]  // G6
      ],
      bass: [NOTE_FREQ.C3, NOTE_FREQ.A2, NOTE_FREQ.F2, NOTE_FREQ.G2],
      // Shared OpenU Quest Leitmotif: C5 - E5 - G5 - A5 - G5 - E5
      melody: [
        NOTE_FREQ.C5, null, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5, null, NOTE_FREQ.G5, NOTE_FREQ.E5,
        NOTE_FREQ.E5, null, NOTE_FREQ.C5, NOTE_FREQ.D5, NOTE_FREQ.E5, null, NOTE_FREQ.G5, null,
        NOTE_FREQ.F5, null, NOTE_FREQ.E5, NOTE_FREQ.C5, NOTE_FREQ.A4, null, NOTE_FREQ.C5, NOTE_FREQ.E5,
        NOTE_FREQ.D5, null, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.D5, null, NOTE_FREQ.B4, null
      ],
      drums: ['kick', 'hat', null, 'hat', 'snare', 'hat', 'kick', 'hat'],
      padGain: 0.085,
      padCutoff: 1350
    },
    theme_study_calm: {
      id: 'theme_study_calm',
      title: 'מוזיקת Focus / Lo-Fi רכה לקריאת תתי-פרקים',
      bpm: 74,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4], // Fmaj7
        [NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4], // Em7
        [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4], // Dm7
        [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3]  // Cmaj7
      ],
      bass: [NOTE_FREQ.F2, NOTE_FREQ.E2, NOTE_FREQ.D2, NOTE_FREQ.C2],
      melody: [
        NOTE_FREQ.C5, null, null, NOTE_FREQ.E5, null, null, NOTE_FREQ.G5, null,
        null, NOTE_FREQ.G4, null, null, NOTE_FREQ.B4, null, NOTE_FREQ.E5, null,
        NOTE_FREQ.A4, null, null, NOTE_FREQ.F5, null, null, NOTE_FREQ.C5, null,
        NOTE_FREQ.E5, null, null, NOTE_FREQ.G5, null, null, null, null
      ],
      drums: ['kick', null, null, null, 'hat', null, null, null],
      padGain: 0.075,
      padCutoff: 880
    },
    theme_practice_flow: {
      id: 'theme_practice_flow',
      title: 'מקצב אנרגטי עדין לתרגול FSRS ושאלות',
      bpm: 114,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4], // Am7
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4], // Fmaj7
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4], // Cmaj7
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4]  // G
      ],
      bass: [NOTE_FREQ.A2, NOTE_FREQ.F2, NOTE_FREQ.C3, NOTE_FREQ.G2],
      melody: [
        NOTE_FREQ.A4, NOTE_FREQ.C5, NOTE_FREQ.E5, null, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.C5, null,
        NOTE_FREQ.F4, NOTE_FREQ.A4, NOTE_FREQ.C5, null, NOTE_FREQ.E5, NOTE_FREQ.C5, NOTE_FREQ.A4, null,
        NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, null, NOTE_FREQ.A5, NOTE_FREQ.G5, NOTE_FREQ.E5, null,
        NOTE_FREQ.D5, NOTE_FREQ.G5, NOTE_FREQ.B4, null, NOTE_FREQ.G4, null, NOTE_FREQ.E5, null
      ],
      drums: ['kick', 'hat', 'kick', 'hat', 'snare', 'hat', 'kick', 'hat'],
      padGain: 0.075,
      padCutoff: 1450
    },
    theme_boss_battle: {
      id: 'theme_boss_battle',
      title: 'אקשן דינמי למשחקי סיום F01–F10 ודו-קרב 1v1',
      bpm: 134,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],  // Dm7
        [NOTE_FREQ.Bb2, NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3], // Bbmaj7
        [NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4, NOTE_FREQ.F4], // Gm7
        [NOTE_FREQ.A3, NOTE_FREQ.Cs4, NOTE_FREQ.E4, NOTE_FREQ.G4]  // A7
      ],
      bass: [NOTE_FREQ.D2, NOTE_FREQ.Bb2, NOTE_FREQ.G2, NOTE_FREQ.A2],
      melody: [
        NOTE_FREQ.D5, null, NOTE_FREQ.F5, NOTE_FREQ.A5, NOTE_FREQ.G5, null, NOTE_FREQ.F5, NOTE_FREQ.E5,
        NOTE_FREQ.D5, null, NOTE_FREQ.Bb4, NOTE_FREQ.D5, NOTE_FREQ.F5, null, NOTE_FREQ.E5, NOTE_FREQ.D5,
        NOTE_FREQ.G4, NOTE_FREQ.Bb4, NOTE_FREQ.D5, null, NOTE_FREQ.G5, null, NOTE_FREQ.F5, NOTE_FREQ.D5,
        NOTE_FREQ.E5, null, NOTE_FREQ.Cs5, NOTE_FREQ.A4, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5, null
      ],
      drums: ['kick', 'hat', 'snare', 'hat', 'kick', 'kick', 'snare', 'hat'],
      padGain: 0.095,
      padCutoff: 1550,
      hasTensionLayer: true
    },
    theme_victory_fanfare: {
      id: 'theme_victory_fanfare',
      title: 'מנגינת ניצחון חגיגית בסיום פרק והישגים',
      bpm: 120,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],  // Fmaj7
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.F4],  // G7
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4],  // Cmaj7
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.D5]   // Cmaj9
      ],
      bass: [NOTE_FREQ.F2, NOTE_FREQ.G2, NOTE_FREQ.C3, NOTE_FREQ.C2],
      melody: [
        NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, null, NOTE_FREQ.A5, null, NOTE_FREQ.G5, NOTE_FREQ.E5,
        NOTE_FREQ.D5, NOTE_FREQ.G5, NOTE_FREQ.B5, null, NOTE_FREQ.A5, null, NOTE_FREQ.G5, null,
        NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6, null, NOTE_FREQ.A5, NOTE_FREQ.G5, null,
        NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6, null, NOTE_FREQ.C6, null, null, null
      ],
      drums: ['kick', 'hat', 'snare', 'hat', 'kick', 'hat', 'snare', 'snare'],
      padGain: 0.1,
      padCutoff: 1850
    }
  };

  // Stage B: "המנון הקרנל" — Kernel Anthem Jingle & Synchronized Hebrew Lyrics
  const KERNEL_ANTHEM = {
    title: 'המנון הקרנל — OpenU Quest (20594)',
    bpm: 118,
    lines: [
      { timeSec: 0.0, text: 'מ־User Mode קופצים ב־TRAP אל לב המעבד,' },
      { timeSec: 2.05, text: 'תהליכונים בסנכרון, אף קטע לא כבד!' },
      { timeSec: 4.10, text: 'ב־TLB דפים טסים, הבנקאי שומר על סדר,' },
      { timeSec: 6.15, text: 'גם xv6 וגם דוקר — OpenU Quest על התדר!' }
    ],
    // 32 eighth-note steps (~8.1 seconds total)
    notes: [
      NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.D5, NOTE_FREQ.E5,
      NOTE_FREQ.F5, NOTE_FREQ.E5, NOTE_FREQ.D5, NOTE_FREQ.C5, NOTE_FREQ.G4, NOTE_FREQ.A4, NOTE_FREQ.B4, null,
      NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6, NOTE_FREQ.B5, NOTE_FREQ.A5, NOTE_FREQ.G5, NOTE_FREQ.E5,
      NOTE_FREQ.F5, NOTE_FREQ.G5, NOTE_FREQ.A5, NOTE_FREQ.B5, NOTE_FREQ.C6, null, NOTE_FREQ.C6, null
    ],
    chords: [
      [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
      [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
      [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
      [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.C5]
    ]
  };

  // =========================================================================
  // 6. MULTI-TRACK SEQUENCER WITH 1.2s SMOOTH CROSSFADE & TENSION LAYER
  // =========================================================================
  let activeSlot = null; // { themeId, busGain, timerId, stepIndex, nextStepTime }
  let fadingSlot = null;
  let bossTension = 0.2; // 0.0 to 1.0
  let currentThemeId = null;
  let wasPlayingBeforeHide = false;
  let anthemPlaying = false;
  let anthemTimers = [];

  function scheduleThemeStep(slot) {
    if (!ac || !slot || slot.stopped) return;
    const theme = THEMES[slot.themeId];
    if (!theme) return;

    const secondsPerStep = 60 / theme.bpm / 2; // eighth-note grid
    const totalSteps = theme.stepsPerBar * theme.totalBars;

    while (slot.nextStepTime < ac.currentTime + 0.18) {
      const step = slot.stepIndex % totalSteps;
      const barIdx = Math.floor(step / theme.stepsPerBar);
      const stepInBar = step % theme.stepsPerBar;
      const t = slot.nextStepTime;

      // 1. Warm Pad on bar start
      if (stepInBar === 0) {
        const barDur = secondsPerStep * theme.stepsPerBar;
        const dynamicCutoff = theme.hasTensionLayer
          ? theme.padCutoff + bossTension * 1200
          : theme.padCutoff;
        playWarmPad(slot.busGain, theme.chords[barIdx], t, barDur, theme.padGain, dynamicCutoff);
      }

      // 2. Soft Bass on beats 0 and 4 (plus driving 2 & 6 in boss battle)
      const bassNote = theme.bass[barIdx];
      if (stepInBar === 0 || stepInBar === 4) {
        playSoftBass(slot.busGain, bassNote, t, secondsPerStep * 2.2, 0.22);
      } else if (theme.hasTensionLayer && (stepInBar === 2 || stepInBar === 6)) {
        playSoftBass(slot.busGain, bassNote * (bossTension > 0.5 ? 2 : 1), t, secondsPerStep * 1.1, 0.16);
      }

      // 3. Melodic Pluck
      const melNote = theme.melody[step];
      if (melNote) {
        const pluckCutoff = theme.hasTensionLayer ? 2200 + bossTension * 1800 : 2400;
        playMelodicPluck(slot.busGain, melNote, t, secondsPerStep * 1.4, 0.125, pluckCutoff);
      }

      // 4. Filtered Percussion
      const drum = theme.drums[stepInBar];
      if (drum) {
        playPercussion(slot.busGain, drum, t, theme.id === 'theme_study_calm' ? 0.5 : 0.9);
      }

      // 5. Dynamic Boss Tension Layer (escalates when timer or HP drops!)
      if (theme.hasTensionLayer && bossTension > 0.25) {
        if (stepInBar % 2 === 1) {
          playPercussion(slot.busGain, 'hat', t, 0.6 + bossTension * 0.9);
        }
        if (bossTension >= 0.6 && (stepInBar === 3 || stepInBar === 7)) {
          const arpNote = theme.chords[barIdx][stepInBar % theme.chords[barIdx].length] * 2;
          playMelodicPluck(slot.busGain, arpNote, t, secondsPerStep * 0.7, 0.08 * bossTension, 3800);
        }
      }

      slot.stepIndex += 1;
      slot.nextStepTime += secondsPerStep;
    }
  }

  function stopSlot(slot, fadeSec = 1.2) {
    if (!slot || slot.stopped) return;
    slot.stopped = true;
    if (slot.timerId) {
      clearInterval(slot.timerId);
      slot.timerId = null;
    }
    if (ac && slot.busGain) {
      const now = ac.currentTime;
      slot.busGain.gain.cancelScheduledValues(now);
      slot.busGain.gain.setValueAtTime(slot.busGain.gain.value, now);
      slot.busGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      setTimeout(() => {
        try { slot.busGain.disconnect(); } catch (_) {}
      }, Math.ceil(fadeSec * 1000) + 120);
    }
  }

  function playTheme(themeId, crossfadeSec = 1.2) {
    if (!THEMES[themeId]) return false;
    ensureAudioContext();
    if (!ac) return false;

    if (activeSlot && activeSlot.themeId === themeId && !activeSlot.stopped) {
      return true;
    }

    // Crossfade out previous slot
    if (activeSlot) {
      if (fadingSlot) stopSlot(fadingSlot, 0.2);
      fadingSlot = activeSlot;
      stopSlot(fadingSlot, crossfadeSec);
    }

    const busGain = ac.createGain();
    const now = ac.currentTime;
    busGain.gain.setValueAtTime(0.0001, now);
    busGain.gain.linearRampToValueAtTime(1.0, now + crossfadeSec);
    busGain.connect(musicMasterGain);

    const slot = {
      themeId,
      busGain,
      stopped: false,
      stepIndex: 0,
      nextStepTime: now + 0.06,
      timerId: null
    };

    slot.timerId = setInterval(() => scheduleThemeStep(slot), 55);
    scheduleThemeStep(slot);

    activeSlot = slot;
    currentThemeId = themeId;
    OpenU.EventBus.emit('audio:theme_changed', { themeId, title: THEMES[themeId].title });
    return true;
  }

  function stopMusic(fadeSec = 0.6) {
    if (activeSlot) {
      stopSlot(activeSlot, fadeSec);
      activeSlot = null;
    }
    if (fadingSlot) {
      stopSlot(fadingSlot, 0.2);
      fadingSlot = null;
    }
    currentThemeId = null;
    OpenU.EventBus.emit('audio:theme_stopped', {});
  }

  function setBossTension(level) {
    bossTension = Math.min(1, Math.max(0, Number(level) || 0));
    OpenU.EventBus.emit('audio:tension_changed', { tension: bossTension });
  }

  function playKernelAnthem(onLyricLine) {
    ensureAudioContext();
    if (!ac) return;
    stopKernelAnthem();

    const wasTheme = currentThemeId;
    if (activeSlot) {
      stopSlot(activeSlot, 0.45);
      activeSlot = null;
    }

    anthemPlaying = true;
    const bus = ac.createGain();
    bus.gain.value = 1.0;
    bus.connect(musicMasterGain);

    const stepSec = 60 / KERNEL_ANTHEM.bpm / 2;
    const start = ac.currentTime + 0.08;

    KERNEL_ANTHEM.chords.forEach((chord, idx) => {
      const barStart = start + idx * 8 * stepSec;
      playWarmPad(bus, chord, barStart, 8 * stepSec, 0.09, 1650);
      playSoftBass(bus, chord[0] / 2, barStart, 4 * stepSec, 0.22);
      playSoftBass(bus, chord[0] / 2, barStart + 4 * stepSec, 4 * stepSec, 0.20);
    });

    KERNEL_ANTHEM.notes.forEach((freq, i) => {
      const t = start + i * stepSec;
      if (freq) playMelodicPluck(bus, freq, t, stepSec * 1.45, 0.16, 3200);
      if (i % 4 === 0) playPercussion(bus, 'kick', t, 0.85);
      if (i % 8 === 4) playPercussion(bus, 'snare', t, 0.8);
      if (i % 2 === 1) playPercussion(bus, 'hat', t, 0.7);
    });

    KERNEL_ANTHEM.lines.forEach((lineObj, idx) => {
      const tid = setTimeout(() => {
        if (!anthemPlaying) return;
        if (typeof onLyricLine === 'function') onLyricLine(lineObj, idx);
        OpenU.EventBus.emit('audio:anthem_lyric', { index: idx, text: lineObj.text });
      }, Math.round(lineObj.timeSec * 1000));
      anthemTimers.push(tid);
    });

    const totalMs = Math.round(KERNEL_ANTHEM.notes.length * stepSec * 1000) + 400;
    const endTid = setTimeout(() => {
      anthemPlaying = false;
      try { bus.disconnect(); } catch (_) {}
      OpenU.EventBus.emit('audio:anthem_finished', {});
      if (wasTheme) playTheme(wasTheme, 1.0);
    }, totalMs);
    anthemTimers.push(endTid);
  }

  function stopKernelAnthem() {
    anthemPlaying = false;
    anthemTimers.forEach(t => clearTimeout(t));
    anthemTimers = [];
  }

  // Background auto-pause on visibilitychange / blur
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (activeSlot && !activeSlot.stopped) {
          wasPlayingBeforeHide = currentThemeId;
          if (ac && ac.state === 'running') ac.suspend().catch(() => {});
        }
      } else {
        if (ac && ac.state === 'suspended' && !settings.muted) {
          ac.resume().catch(() => {});
        }
        if (wasPlayingBeforeHide && !activeSlot) {
          playTheme(wasPlayingBeforeHide, 0.8);
          wasPlayingBeforeHide = null;
        }
      }
    });
  }

  // =========================================================================
  // 7. LIBRARY OF 18 HARMONIC SFX EFFECTS
  // =========================================================================
  function sfxOsc(freqStart, freqEnd, dur, type = 'sine', gainVal = 0.14, delay = 0, useReverb = false) {
    if (settings.muted) return;
    ensureAudioContext();
    if (!ac || !sfxMasterGain) return;
    const t = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const env = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    }
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainVal, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(env);
    env.connect(sfxMasterGain);
    if (useReverb && reverbSend) env.connect(reverbSend);
    osc.start(t);
    osc.stop(t + dur + 0.04);
  }

  function sfxNoise(dur, filterType, freq, gainVal = 0.08, delay = 0) {
    if (settings.muted) return;
    ensureAudioContext();
    if (!ac || !noiseBuffer || !sfxMasterGain) return;
    const t = ac.currentTime + delay;
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ac.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    const env = ac.createGain();
    env.gain.setValueAtTime(gainVal, t);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(env);
    env.connect(sfxMasterGain);
    src.start(t);
    src.stop(t + dur + 0.03);
  }

  const SFX_CATALOG = [
    'tap', 'nav_switch', 'toggle', 'card_flip', 'correct', 'wrong',
    'hint', 'unlock', 'chest_open', 'xp_tick', 'coin_collect',
    'timer_warning', 'boss_hit', 'boss_block', 'boss_defeated',
    'level_up', 'chapter_complete', 'streak_freeze_save'
  ];

  function play(sfxName, param = 1) {
    if (settings.muted) return;
    ensureAudioContext();
    if (!ac) return;

    switch (sfxName) {
      case 'tap':
        sfxOsc(620, 420, 0.045, 'sine', 0.10, 0, false);
        break;
      case 'nav_switch':
        sfxOsc(380, 560, 0.08, 'triangle', 0.11, 0, true);
        sfxNoise(0.04, 'bandpass', 2200, 0.03, 0);
        break;
      case 'toggle': {
        const on = param !== false && param !== 0;
        sfxOsc(on ? 480 : 620, on ? 720 : 420, 0.065, 'triangle', 0.11, 0, false);
        break;
      }
      case 'card_flip':
        sfxNoise(0.075, 'bandpass', 1600, 0.06, 0);
        sfxOsc(440, 660, 0.09, 'sine', 0.09, 0.02, true);
        break;
      case 'correct': {
        const comboIdx = Math.min(9, Math.max(0, (Number(param) || 1) - 1));
        const root = PENTATONIC_COMBO[comboIdx];
        const third = root * 1.25;
        const fifth = root * 1.5;
        sfxOsc(root, root, 0.14, 'triangle', 0.14, 0, true);
        sfxOsc(third, third, 0.16, 'triangle', 0.14, 0.06, true);
        sfxOsc(fifth, fifth, 0.24, 'sine', 0.15, 0.12, true);
        break;
      }
      case 'wrong':
        // Warm rounded non-harsh descending minor third
        sfxOsc(246.94, 220.0, 0.16, 'sine', 0.14, 0, true);
        sfxOsc(196.0, 174.61, 0.24, 'triangle', 0.12, 0.11, true);
        break;
      case 'hint':
        sfxOsc(659.25, 659.25, 0.14, 'sine', 0.11, 0, true);
        sfxOsc(987.77, 987.77, 0.22, 'sine', 0.12, 0.08, true);
        break;
      case 'unlock':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
          sfxOsc(f, f, 0.18, 'triangle', 0.12, i * 0.065, true)
        );
        break;
      case 'chest_open':
        sfxOsc(220, 440, 0.18, 'triangle', 0.13, 0, true);
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
          sfxOsc(f, f, 0.26, 'sine', 0.13, 0.12 + i * 0.06, true)
        );
        break;
      case 'xp_tick':
        sfxOsc(880, 960, 0.04, 'sine', 0.09, 0, false);
        break;
      case 'coin_collect':
        sfxOsc(987.77, 987.77, 0.08, 'sine', 0.12, 0, true);
        sfxOsc(1318.51, 1318.51, 0.22, 'sine', 0.13, 0.065, true);
        break;
      case 'timer_warning':
        sfxOsc(587.33, 523.25, 0.11, 'triangle', 0.13, 0, false);
        sfxOsc(587.33, 523.25, 0.11, 'triangle', 0.12, 0.16, false);
        break;
      case 'boss_hit':
        sfxOsc(155, 55, 0.20, 'triangle', 0.24, 0, true);
        sfxNoise(0.12, 'lowpass', 1200, 0.14, 0);
        sfxOsc(330, 220, 0.14, 'sawtooth', 0.07, 0.02, false);
        break;
      case 'boss_block':
        sfxOsc(320, 180, 0.14, 'triangle', 0.15, 0, true);
        sfxNoise(0.08, 'bandpass', 2600, 0.10, 0);
        break;
      case 'boss_defeated':
        sfxOsc(196, 55, 0.35, 'triangle', 0.22, 0, true);
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
          sfxOsc(f, f, 0.36, 'triangle', 0.15, 0.16 + i * 0.08, true)
        );
        break;
      case 'level_up':
        [440, 554.37, 659.25, 880, 1174.66].forEach((f, i) =>
          sfxOsc(f, f, 0.24, 'triangle', 0.14, i * 0.075, true)
        );
        break;
      case 'chapter_complete':
        [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((f, i) =>
          sfxOsc(f, f, 0.34, 'triangle', 0.15, i * 0.085, true)
        );
        break;
      case 'streak_freeze_save':
        [1046.5, 880, 987.77, 1318.51].forEach((f, i) =>
          sfxOsc(f, f, 0.25, 'sine', 0.13, i * 0.075, true)
        );
        break;
      default:
        sfxOsc(520, 520, 0.06, 'sine', 0.08, 0, false);
    }

    OpenU.EventBus.emit('audio:sfx_played', { sfx: sfxName, param });
  }

  // =========================================================================
  // 8. FULL HAPTICS BRIDGE (Capacitor Haptics + Web Vibration API)
  // =========================================================================
  const HAPTIC_PATTERNS = {
    tap: { cap: 'impact_light', web: 12 },
    nav_switch: { cap: 'impact_light', web: 14 },
    toggle: { cap: 'impact_light', web: 15 },
    card_flip: { cap: 'impact_light', web: 16 },
    correct: { cap: 'notify_success', web: [18, 28, 38] },
    wrong: { cap: 'notify_error', web: [35, 45, 35] },
    hint: { cap: 'impact_medium', web: [15, 25, 15] },
    unlock: { cap: 'notify_success', web: [20, 25, 45] },
    chest_open: { cap: 'notify_success', web: [25, 30, 25, 30, 60] },
    xp_tick: { cap: 'impact_light', web: 8 },
    coin_collect: { cap: 'impact_light', web: [12, 20, 22] },
    timer_warning: { cap: 'notify_warning', web: [30, 40, 30] },
    boss_hit: { cap: 'impact_heavy', web: [45, 25, 30] },
    boss_block: { cap: 'impact_medium', web: [25, 20, 25] },
    boss_defeated: { cap: 'notify_success', web: [40, 30, 40, 30, 90] },
    level_up: { cap: 'notify_success', web: [25, 30, 35, 30, 75] },
    chapter_complete: { cap: 'notify_success', web: [30, 30, 40, 30, 95] },
    streak_freeze_save: { cap: 'notify_warning', web: [20, 30, 50] },
    light: { cap: 'impact_light', web: 14 },
    medium: { cap: 'impact_medium', web: 26 },
    heavy: { cap: 'impact_heavy', web: 45 },
    success: { cap: 'notify_success', web: [20, 30, 45] },
    error: { cap: 'notify_error', web: [35, 45, 35] }
  };

  function vibrate(pattern = 'light') {
    if (!settings.hapticsEnabled) return false;
    const spec = HAPTIC_PATTERNS[pattern] || HAPTIC_PATTERNS.light;
    try {
      const cap = global.Capacitor?.Plugins?.Haptics;
      if (cap) {
        if (spec.cap === 'notify_success') cap.notification({ type: 'SUCCESS' });
        else if (spec.cap === 'notify_error') cap.notification({ type: 'ERROR' });
        else if (spec.cap === 'notify_warning') cap.notification({ type: 'WARNING' });
        else if (spec.cap === 'impact_heavy') cap.impact({ style: 'HEAVY' });
        else if (spec.cap === 'impact_medium') cap.impact({ style: 'MEDIUM' });
        else cap.impact({ style: 'LIGHT' });
        return true;
      }
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(spec.web);
        return true;
      }
    } catch (_) {}
    return false;
  }

  // =========================================================================
  // 9. FLOATING MIXER PANEL (.ou-audio-*)
  // =========================================================================
  let mixerInjected = false;
  function ensureMixerStyles() {
    if (mixerInjected || typeof document === 'undefined') return;
    mixerInjected = true;
    const style = document.createElement('style');
    style.id = 'ou-audio-mixer-styles';
    style.textContent = `
      .ou-audio-floating-wrap {
        position: fixed; bottom: 16px; left: 16px; z-index: 9999;
        font-family: 'Heebo', system-ui, sans-serif; direction: rtl;
      }
      .ou-audio-fab {
        width: 48px; height: 48px; border-radius: 9999px;
        background: linear-gradient(135deg, #4f46e5, #0ea5e9);
        color: #ffffff; border: 2px solid rgba(255,255,255,0.85);
        box-shadow: 0 8px 24px rgba(79,70,229,0.35);
        font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center;
      }
      .ou-audio-panel {
        width: 280px; background: #ffffff; color: #0f172a;
        border: 1.5px solid #cbd5e1; border-radius: 18px;
        box-shadow: 0 18px 45px rgba(15,23,42,0.22);
        padding: 14px; margin-bottom: 10px; display: none;
      }
      .ou-audio-panel.ou-audio-open { display: block; }
      .ou-audio-row { margin-bottom: 10px; }
      .ou-audio-label {
        display: flex; justify-content: space-between; font-size: 12px; font-weight: 800; color: #334155; margin-bottom: 4px;
      }
      .ou-audio-range { width: 100%; accent-color: #4f46e5; cursor: pointer; }
      .ou-audio-btn-row { display: flex; gap: 6px; margin-top: 8px; }
      .ou-audio-pill-btn {
        flex: 1; padding: 7px 8px; border-radius: 10px; font-size: 11.5px; font-weight: 800;
        border: 1.5px solid #cbd5e1; background: #f8fafc; color: #1e293b; cursor: pointer;
      }
      .ou-audio-pill-btn.ou-audio-active {
        background: #4f46e5; color: #ffffff; border-color: #4338ca;
      }
    `;
    document.head.appendChild(style);
  }

  function mountFloatingMixer(parentEl) {
    if (typeof document === 'undefined') return null;
    ensureMixerStyles();
    const host = parentEl || document.body;
    const existing = host.querySelector('.ou-audio-floating-wrap');
    if (existing) return existing;

    const wrap = document.createElement('div');
    wrap.className = 'ou-audio-floating-wrap';
    wrap.innerHTML = `
      <div class="ou-audio-panel" role="dialog" aria-label="מיקסר סאונד ורטט">
        <div class="ou-audio-label" style="font-size:13px; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:6px; margin-bottom:10px;">
          <span>🎛️ מיקסר סאונד ורטט (OpenU)</span>
          <button type="button" class="ou-audio-close" style="background:none;border:none;cursor:pointer;font-weight:900;color:#64748b;">✕</button>
        </div>
        <div class="ou-audio-row">
          <div class="ou-audio-label"><span>🎵 עוצמת מוזיקה</span><span class="ou-audio-music-pct">${Math.round(settings.musicVolume * 100)}%</span></div>
          <input type="range" min="0" max="100" value="${Math.round(settings.musicVolume * 100)}" class="ou-audio-range ou-audio-music-slider" />
        </div>
        <div class="ou-audio-row">
          <div class="ou-audio-label"><span>🔊 עוצמת אפקטים (SFX)</span><span class="ou-audio-sfx-pct">${Math.round(settings.sfxVolume * 100)}%</span></div>
          <input type="range" min="0" max="100" value="${Math.round(settings.sfxVolume * 100)}" class="ou-audio-range ou-audio-sfx-slider" />
        </div>
        <div class="ou-audio-btn-row">
          <button type="button" class="ou-audio-pill-btn ou-audio-haptics-btn ${settings.hapticsEnabled ? 'ou-audio-active' : ''}">
            ${settings.hapticsEnabled ? '📳 רטט פעיל' : '📳 רטט כבוי'}
          </button>
          <button type="button" class="ou-audio-pill-btn ou-audio-mute-btn ${settings.muted ? 'ou-audio-active' : ''}">
            ${settings.muted ? '🔇 מושתק' : '🔊 שמע פעיל'}
          </button>
        </div>
      </div>
      <button type="button" class="ou-audio-fab" title="הגדרות סאונד ורטט" aria-label="פתח מיקסר סאונד">${settings.muted ? '🔇' : '🎧'}</button>
    `;

    const panel = wrap.querySelector('.ou-audio-panel');
    const fab = wrap.querySelector('.ou-audio-fab');
    const closeBtn = wrap.querySelector('.ou-audio-close');
    const musicSlider = wrap.querySelector('.ou-audio-music-slider');
    const sfxSlider = wrap.querySelector('.ou-audio-sfx-slider');
    const musicPct = wrap.querySelector('.ou-audio-music-pct');
    const sfxPct = wrap.querySelector('.ou-audio-sfx-pct');
    const hapticsBtn = wrap.querySelector('.ou-audio-haptics-btn');
    const muteBtn = wrap.querySelector('.ou-audio-mute-btn');

    fab.addEventListener('click', () => {
      play('tap');
      vibrate('tap');
      panel.classList.toggle('ou-audio-open');
    });
    closeBtn.addEventListener('click', () => {
      play('tap');
      panel.classList.remove('ou-audio-open');
    });
    musicSlider.addEventListener('input', e => {
      const val = Number(e.target.value) / 100;
      setMusicVolume(val);
      musicPct.textContent = `${Math.round(val * 100)}%`;
    });
    sfxSlider.addEventListener('input', e => {
      const val = Number(e.target.value) / 100;
      setSfxVolume(val);
      sfxPct.textContent = `${Math.round(val * 100)}%`;
    });
    sfxSlider.addEventListener('change', () => play('xp_tick'));
    hapticsBtn.addEventListener('click', () => {
      setHapticsOff(settings.hapticsEnabled);
      hapticsBtn.classList.toggle('ou-audio-active', settings.hapticsEnabled);
      hapticsBtn.textContent = settings.hapticsEnabled ? '📳 רטט פעיל' : '📳 רטט כבוי';
      if (settings.hapticsEnabled) vibrate('toggle');
    });
    muteBtn.addEventListener('click', () => {
      setMuted(!settings.muted);
      muteBtn.classList.toggle('ou-audio-active', settings.muted);
      muteBtn.textContent = settings.muted ? '🔇 מושתק' : '🔊 שמע פעיל';
      fab.textContent = settings.muted ? '🔇' : '🎧';
    });

    host.appendChild(wrap);
    return wrap;
  }

  // =========================================================================
  // 10. EVENTBUS INTEGRATION
  // =========================================================================
  OpenU.EventBus.on('screen:changed', d => {
    const screen = d?.screen || '';
    if (screen === 'splash' || screen === 'map' || screen === 'home') playTheme('theme_splash_menu');
    else if (screen === 'study' || screen === 'reader') playTheme('theme_study_calm');
    else if (screen === 'practice' || screen === 'fsrs') playTheme('theme_practice_flow');
    else if (screen === 'boss' || screen === 'finale' || screen === 'duel') playTheme('theme_boss_battle');
    else if (screen === 'victory') playTheme('theme_victory_fanfare');
    play('nav_switch');
    vibrate('nav_switch');
  });

  OpenU.EventBus.on('answer:correct', d => { play('correct', d?.streak || d?.combo || 1); vibrate('correct'); });
  OpenU.EventBus.on('answer:wrong', () => { play('wrong'); vibrate('wrong'); });
  OpenU.EventBus.on('quest:stage_completed', () => { play('chapter_complete'); playTheme('theme_victory_fanfare'); vibrate('chapter_complete'); });
  OpenU.EventBus.on('boss:hit', () => { play('boss_hit'); vibrate('boss_hit'); });
  OpenU.EventBus.on('boss:block', () => { play('boss_block'); vibrate('boss_block'); });
  OpenU.EventBus.on('boss:defeated', () => { play('boss_defeated'); playTheme('theme_victory_fanfare'); vibrate('boss_defeated'); });
  OpenU.EventBus.on('boss:tension', d => { setBossTension(d?.tension ?? 0.5); });
  OpenU.EventBus.on('ui:tap', () => { play('tap'); vibrate('tap'); });
  OpenU.EventBus.on('ui:card_flip', () => { play('card_flip'); vibrate('card_flip'); });
  OpenU.EventBus.on('ui:unlock', () => { play('unlock'); vibrate('unlock'); });
  OpenU.EventBus.on('ui:chest_open', () => { play('chest_open'); vibrate('chest_open'); });
  OpenU.EventBus.on('ui:level_up', () => { play('level_up'); vibrate('level_up'); });
  OpenU.EventBus.on('timer:warning', () => { play('timer_warning'); vibrate('timer_warning'); });
  OpenU.EventBus.on('streak:freeze_saved', () => { play('streak_freeze_save'); vibrate('streak_freeze_save'); });

  // =========================================================================
  // 11. PUBLIC API UNDER window.OpenU.AudioHaptics
  // =========================================================================
  function setMusicVolume(v) {
    settings.musicVolume = Math.min(1, Math.max(0, Number(v) || 0));
    saveSettings();
    applyVolumes();
  }
  function setSfxVolume(v) {
    settings.sfxVolume = Math.min(1, Math.max(0, Number(v) || 0));
    saveSettings();
    applyVolumes();
  }
  function setMuted(v) {
    settings.muted = Boolean(v);
    saveSettings();
    applyVolumes();
  }
  function setHapticsOff(v) {
    settings.hapticsEnabled = !Boolean(v);
    saveSettings();
  }

  OpenU.AudioHaptics = {
    play,
    vibrate,
    playTheme,
    stopMusic,
    setBossTension,
    playKernelAnthem,
    stopKernelAnthem,
    mountFloatingMixer,
    ensureAudioContext,
    getAnalyser: () => analyser,
    getCurrentTheme: () => currentThemeId,
    getBossTension: () => bossTension,
    isUnlocked: () => unlocked,
    setMusicVolume,
    getMusicVolume: () => settings.musicVolume,
    setSfxVolume,
    getSfxVolume: () => settings.sfxVolume,
    setMuted,
    isMuted: () => settings.muted,
    setHapticsOff,
    isHapticsEnabled: () => settings.hapticsEnabled,
    THEMES,
    KERNEL_ANTHEM,
    SFX_CATALOG
  };
})(typeof window !== 'undefined' ? window : globalThis);
