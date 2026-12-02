/**
 * OpenU Quest — Upgrades #58 to #61: Elite Web Audio API, FM/Additive DSP & Algorithm Sonification Studio
 * File: dsp_sonification_and_music.module.js
 *
 * 1. Multi-layered FM & Additive Synthesis for 5 consistent soundtracks:
 *    - Study Lo-Fi (theme_study_calm / study_lofi)
 *    - Spiral Flow (theme_practice_flow / spiral_flow)
 *    - Canvas Game Action (theme_splash_menu / canvas_game_action)
 *    - Boss Climax (theme_boss_battle / boss_climax)
 *    - Victory Fanfare (theme_victory_fanfare / victory_fanfare)
 *    With dynamic BiquadFilterNode (lowpass/bandpass), soft ADSR envelopes, and Stereo Ping-Pong Delay.
 * 2. Real-Time OS Algorithm Sonification: sonifyAlgorithmStep(algoType, value, meta)
 *    - Disk Arm Scheduling (FCFS vs SSTF vs SCAN/C-SCAN: 220Hz..880Hz cylinder mapping)
 *    - Virtual Memory & Paging (TLB Hit crystal chime vs Page Fault deep bass vs Thrashing)
 *    - CPU Scheduling & MESI Cache Coherence (Per-core stereo pan & M/E/S/I harmonic signatures)
 * 3. Live 60FPS FFT Spectrum & Time-Domain Waveform Visualizer on strictly #ffffff background
 * 4. Full Capacitor Haptics + Web Vibration API Bridge
 *
 * Registered under window.OpenU.AudioHaptics (100% backward-compatible with adaptive_music_and_sfx.module.js)
 */

(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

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
  // 1. PERSISTENT SETTINGS & LIVE DSP STATE
  // =========================================================================
  const STORAGE_KEY = 'ou_audio_haptics_dsp_v3';

  const dspParams = {
    filterType: 'lowpass',
    filterCutoff: 2400,
    filterQ: 1.15,
    fmModRatio: 2.0,
    fmModDepth: 48,
    carrierWave: 'triangle',
    adsr: { attack: 0.018, decay: 0.14, sustain: 0.72, release: 0.28 },
    stereoDelay: { timeL: 0.24, timeR: 0.36, feedback: 0.28, mix: 0.24 }
  };

  function loadSettings() {
    const defaults = {
      musicVolume: 0.55,
      sfxVolume: 0.80,
      sonificationVolume: 0.85,
      muted: false,
      hapticsEnabled: true
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('ou_audio_haptics_settings_v2');
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          musicVolume: typeof parsed.musicVolume === 'number' ? Math.min(1, Math.max(0, parsed.musicVolume)) : defaults.musicVolume,
          sfxVolume: typeof parsed.sfxVolume === 'number' ? Math.min(1, Math.max(0, parsed.sfxVolume)) : defaults.sfxVolume,
          sonificationVolume: typeof parsed.sonificationVolume === 'number' ? Math.min(1, Math.max(0, parsed.sonificationVolume)) : defaults.sonificationVolume,
          muted: Boolean(parsed.muted),
          hapticsEnabled: parsed.hapticsEnabled !== false
        };
      }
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
  // 2. MUSICAL FREQUENCIES & SCALES
  // =========================================================================
  const NOTE_FREQ = {
    C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.00, A2: 110.00, Bb2: 116.54, B2: 123.47,
    C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.00, Bb5: 932.33, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760.00
  };

  const PENTATONIC_COMBO = [
    NOTE_FREQ.C5, NOTE_FREQ.D5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5,
    NOTE_FREQ.C6, NOTE_FREQ.D6, NOTE_FREQ.E6, NOTE_FREQ.G6, NOTE_FREQ.A6
  ];

  // =========================================================================
  // 3. ELITE DSP WEB AUDIO GRAPH (Master Filter + Ping-Pong Stereo Delay + Reverb + FFT)
  // =========================================================================
  let ac = null;
  let masterGain = null;
  let musicMasterGain = null;
  let sfxMasterGain = null;
  let sonificationGain = null;
  let masterBiquadFilter = null;
  let compressor = null;
  let analyser = null;
  let reverbSend = null;
  let stereoDelaySend = null;
  let delayLeft = null;
  let delayRight = null;
  let delayFbGain = null;
  let noiseBuffer = null;
  let unlocked = false;

  // Continuous tone generator for manual DSP Lab exploration
  let labDrone = null;

  // History of recent algorithm sonification events for the visualizer
  const sonificationHistory = [];

  function createImpulseResponse(audioCtx, duration = 1.5, decay = 2.7) {
    const rate = audioCtx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = audioCtx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        const white = (Math.random() * 2 - 1) * env;
        prev = prev * 0.68 + white * 0.32;
        data[i] = prev * 0.48;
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

      masterBiquadFilter = ac.createBiquadFilter();
      masterBiquadFilter.type = dspParams.filterType;
      masterBiquadFilter.frequency.value = dspParams.filterCutoff;
      masterBiquadFilter.Q.value = dspParams.filterQ;

      compressor = ac.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.006;
      compressor.release.value = 0.20;

      analyser = ac.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.80;

      masterGain = ac.createGain();
      masterGain.gain.value = settings.muted ? 0 : 1.0;

      musicMasterGain = ac.createGain();
      musicMasterGain.gain.value = settings.musicVolume;

      sfxMasterGain = ac.createGain();
      sfxMasterGain.gain.value = settings.sfxVolume;

      sonificationGain = ac.createGain();
      sonificationGain.gain.value = settings.sonificationVolume;

      // Studio Warm Convolution Reverb
      const convolver = ac.createConvolver();
      convolver.buffer = createImpulseResponse(ac, 1.5, 2.7);
      reverbSend = ac.createGain();
      reverbSend.gain.value = 0.30;
      reverbSend.connect(convolver);
      convolver.connect(masterBiquadFilter);

      // True Ping-Pong Stereo Delay (L/R Cross-Feedback + Warm Lowpass Damping)
      delayLeft = ac.createDelay(1.5);
      delayRight = ac.createDelay(1.5);
      delayLeft.delayTime.value = dspParams.stereoDelay.timeL;
      delayRight.delayTime.value = dspParams.stereoDelay.timeR;

      delayFbGain = ac.createGain();
      delayFbGain.gain.value = dspParams.stereoDelay.feedback;

      const delayToneFilter = ac.createBiquadFilter();
      delayToneFilter.type = 'lowpass';
      delayToneFilter.frequency.value = 1950;

      const merger = ac.createChannelMerger(2);
      stereoDelaySend = ac.createGain();
      stereoDelaySend.gain.value = dspParams.stereoDelay.mix;

      stereoDelaySend.connect(delayLeft);
      delayLeft.connect(delayRight);
      delayRight.connect(delayToneFilter);
      delayToneFilter.connect(delayFbGain);
      delayFbGain.connect(delayLeft);

      delayLeft.connect(merger, 0, 0);
      delayRight.connect(merger, 0, 1);
      merger.connect(masterBiquadFilter);

      musicMasterGain.connect(masterBiquadFilter);
      sfxMasterGain.connect(masterBiquadFilter);
      sonificationGain.connect(masterBiquadFilter);

      masterBiquadFilter.connect(compressor);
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
    if (sonificationGain) sonificationGain.gain.setTargetAtTime(settings.sonificationVolume, now, 0.04);
  }

  // =========================================================================
  // 4. MULTI-LAYERED FM & ADDITIVE SYNTHESIS INSTRUMENTS
  // =========================================================================

  /**
   * Additive Harmonic Pad: synthesizes fundamental + 3 harmonic partials with ADSR & BiquadFilter
   */
  function playAdditivePad(destBus, freqs, startTime, duration, maxGain = 0.085, cutoff = 1250, filterType = 'lowpass') {
    if (!ac || !destBus || !freqs || !freqs.length) return;
    const filter = ac.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(cutoff * 0.75, startTime);
    filter.frequency.linearRampToValueAtTime(cutoff * 1.15, startTime + duration * 0.5);
    filter.frequency.linearRampToValueAtTime(cutoff * 0.85, startTime + duration);
    filter.Q.value = 0.85;

    const env = ac.createGain();
    const att = Math.min(0.32, duration * 0.28);
    const rel = Math.min(0.60, duration * 0.38);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(maxGain, startTime + att);
    env.gain.setValueAtTime(maxGain * 0.84, Math.max(startTime + att, startTime + duration - rel));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.06);

    filter.connect(env);
    env.connect(destBus);
    if (reverbSend) env.connect(reverbSend);
    if (stereoDelaySend) env.connect(stereoDelaySend);

    const perNote = 1 / Math.sqrt(freqs.length);
    const harmonics = [
      { mult: 1.0, amp: 0.58, type: 'triangle', detune: -4 },
      { mult: 1.0, amp: 0.42, type: 'sine', detune: 4 },
      { mult: 2.0, amp: 0.18, type: 'sine', detune: -2 },
      { mult: 3.0, amp: 0.07, type: 'sine', detune: 3 }
    ];

    freqs.forEach(freq => {
      harmonics.forEach(h => {
        const osc = ac.createOscillator();
        const vGain = ac.createGain();
        osc.type = h.type;
        osc.frequency.setValueAtTime(freq * h.mult, startTime);
        osc.detune.setValueAtTime(h.detune, startTime);
        vGain.gain.value = h.amp * perNote;
        osc.connect(vGain);
        vGain.connect(filter);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.1);
      });
    });
  }

  /**
   * FM Synthesis Voice: Carrier + Modulator with dynamic FM index envelope & BiquadFilter
   */
  function playFMLeadOrPluck(destBus, freq, startTime, duration = 0.32, maxGain = 0.13, cutoff = 2600, modRatio = 2.0, modDepth = 55) {
    if (!ac || !destBus || !freq) return;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(320, cutoff * 0.28), startTime + duration);
    filter.Q.value = dspParams.filterQ;

    const adsr = dspParams.adsr;
    const att = Math.min(adsr.attack, duration * 0.25);
    const dec = Math.min(adsr.decay, duration * 0.35);
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(maxGain, startTime + att);
    env.gain.linearRampToValueAtTime(maxGain * adsr.sustain, startTime + att + dec);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.03);

    // Carrier
    const carrier = ac.createOscillator();
    carrier.type = dspParams.carrierWave || 'triangle';
    carrier.frequency.setValueAtTime(freq, startTime);

    // FM Modulator
    const modulator = ac.createOscillator();
    modulator.type = 'sine';
    modulator.frequency.setValueAtTime(freq * modRatio, startTime);

    const modGain = ac.createGain();
    modGain.gain.setValueAtTime(modDepth, startTime);
    modGain.gain.exponentialRampToValueAtTime(Math.max(1, modDepth * 0.12), startTime + duration);

    modulator.connect(modGain);
    modGain.connect(carrier.frequency);

    carrier.connect(filter);
    filter.connect(env);
    env.connect(destBus);
    if (stereoDelaySend) env.connect(stereoDelaySend);
    if (reverbSend) env.connect(reverbSend);

    carrier.start(startTime);
    modulator.start(startTime);
    carrier.stop(startTime + duration + 0.05);
    modulator.stop(startTime + duration + 0.05);
  }

  function playFMBass(destBus, freq, startTime, duration, maxGain = 0.22, fmPunch = 38) {
    if (!ac || !destBus || !freq) return;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, startTime);
    filter.frequency.exponentialRampToValueAtTime(140, startTime + duration);

    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(maxGain, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const carrier = ac.createOscillator();
    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(freq, startTime);

    const mod = ac.createOscillator();
    mod.type = 'triangle';
    mod.frequency.setValueAtTime(freq * 1.0, startTime);
    const modGain = ac.createGain();
    modGain.gain.setValueAtTime(fmPunch, startTime);
    modGain.gain.exponentialRampToValueAtTime(2, startTime + duration * 0.6);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(filter);
    filter.connect(env);
    env.connect(destBus);

    carrier.start(startTime);
    mod.start(startTime);
    carrier.stop(startTime + duration + 0.04);
    mod.stop(startTime + duration + 0.04);
  }

  function playPercussion(destBus, type, startTime, gainScale = 1.0) {
    if (!ac || !destBus) return;
    if (type === 'kick') {
      const osc = ac.createOscillator();
      const env = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(122, startTime);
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
  // 5. FIVE MULTI-LAYERED FM/ADDITIVE SOUNDTRACKS (WITH ALIAS MAPPING)
  // =========================================================================
  const THEMES = {
    study_lofi: {
      id: 'study_lofi',
      legacyId: 'theme_study_calm',
      title: 'Study Lo-Fi — סינתזת Rhodes FM רכה ללמידה ממושכת',
      bpm: 74,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
        [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
        [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3]
      ],
      bass: [NOTE_FREQ.F2, NOTE_FREQ.E2, NOTE_FREQ.D2, NOTE_FREQ.C2],
      melody: [
        NOTE_FREQ.C5, null, null, NOTE_FREQ.E5, null, null, NOTE_FREQ.G5, null,
        null, NOTE_FREQ.G4, null, null, NOTE_FREQ.B4, null, NOTE_FREQ.E5, null,
        NOTE_FREQ.A4, null, null, NOTE_FREQ.F5, null, null, NOTE_FREQ.C5, null,
        NOTE_FREQ.E5, null, null, NOTE_FREQ.G5, null, null, null, null
      ],
      drums: ['kick', null, null, 'hat', 'snare', null, null, 'hat'],
      padGain: 0.08,
      padCutoff: 920,
      fmRatio: 2.0,
      fmDepth: 28
    },
    spiral_flow: {
      id: 'spiral_flow',
      legacyId: 'theme_practice_flow',
      title: 'Spiral Flow — ארפג׳יו Additive & Stereo Delay לתרגול וסימולציות',
      bpm: 112,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4]
      ],
      bass: [NOTE_FREQ.A2, NOTE_FREQ.F2, NOTE_FREQ.C3, NOTE_FREQ.G2],
      melody: [
        NOTE_FREQ.A4, NOTE_FREQ.C5, NOTE_FREQ.E5, null, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.C5, null,
        NOTE_FREQ.F4, NOTE_FREQ.A4, NOTE_FREQ.C5, null, NOTE_FREQ.E5, NOTE_FREQ.C5, NOTE_FREQ.A4, null,
        NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, null, NOTE_FREQ.A5, NOTE_FREQ.G5, NOTE_FREQ.E5, null,
        NOTE_FREQ.D5, NOTE_FREQ.G5, NOTE_FREQ.B4, null, NOTE_FREQ.G4, null, NOTE_FREQ.E5, null
      ],
      drums: ['kick', 'hat', 'kick', 'hat', 'snare', 'hat', 'kick', 'hat'],
      padGain: 0.08,
      padCutoff: 1500,
      fmRatio: 3.0,
      fmDepth: 42
    },
    canvas_game_action: {
      id: 'canvas_game_action',
      legacyId: 'theme_splash_menu',
      title: 'Canvas Game Action — קצב סינת׳-גל דינמי למשחקי הקנבס',
      bpm: 122,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4],
        [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.E4]
      ],
      bass: [NOTE_FREQ.C3, NOTE_FREQ.A2, NOTE_FREQ.F2, NOTE_FREQ.G2],
      melody: [
        NOTE_FREQ.C5, null, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5, null, NOTE_FREQ.G5, NOTE_FREQ.E5,
        NOTE_FREQ.E5, null, NOTE_FREQ.C5, NOTE_FREQ.D5, NOTE_FREQ.E5, null, NOTE_FREQ.G5, null,
        NOTE_FREQ.F5, null, NOTE_FREQ.E5, NOTE_FREQ.C5, NOTE_FREQ.A4, null, NOTE_FREQ.C5, NOTE_FREQ.E5,
        NOTE_FREQ.D5, null, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.D5, null, NOTE_FREQ.B4, null
      ],
      drums: ['kick', 'hat', 'kick', 'hat', 'snare', 'hat', 'kick', 'hat'],
      padGain: 0.088,
      padCutoff: 1750,
      fmRatio: 2.0,
      fmDepth: 58
    },
    boss_climax: {
      id: 'boss_climax',
      legacyId: 'theme_boss_battle',
      title: 'Boss Climax — סינתזת FM דרמטית למשחקי הסיום F01–F10 ודו-קרב 1v1',
      bpm: 136,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
        [NOTE_FREQ.Bb2, NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3],
        [NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4, NOTE_FREQ.F4],
        [NOTE_FREQ.A3, NOTE_FREQ.Cs4, NOTE_FREQ.E4, NOTE_FREQ.G4]
      ],
      bass: [NOTE_FREQ.D2, NOTE_FREQ.Bb2, NOTE_FREQ.G2, NOTE_FREQ.A2],
      melody: [
        NOTE_FREQ.D5, null, NOTE_FREQ.F5, NOTE_FREQ.A5, NOTE_FREQ.G5, null, NOTE_FREQ.F5, NOTE_FREQ.E5,
        NOTE_FREQ.D5, null, NOTE_FREQ.Bb4, NOTE_FREQ.D5, NOTE_FREQ.F5, null, NOTE_FREQ.E5, NOTE_FREQ.D5,
        NOTE_FREQ.G4, NOTE_FREQ.Bb4, NOTE_FREQ.D5, null, NOTE_FREQ.G5, null, NOTE_FREQ.F5, NOTE_FREQ.D5,
        NOTE_FREQ.E5, null, NOTE_FREQ.Cs5, NOTE_FREQ.A4, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5, null
      ],
      drums: ['kick', 'hat', 'snare', 'hat', 'kick', 'kick', 'snare', 'hat'],
      padGain: 0.098,
      padCutoff: 1950,
      fmRatio: 1.5,
      fmDepth: 85,
      hasTensionLayer: true
    },
    victory_fanfare: {
      id: 'victory_fanfare',
      legacyId: 'theme_victory_fanfare',
      title: 'Victory Fanfare — הרמוניית ניצחון חגיגית בסיום פרק',
      bpm: 120,
      stepsPerBar: 8,
      totalBars: 4,
      chords: [
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.F4],
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4],
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.D5]
      ],
      bass: [NOTE_FREQ.F2, NOTE_FREQ.G2, NOTE_FREQ.C3, NOTE_FREQ.C2],
      melody: [
        NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, null, NOTE_FREQ.A5, null, NOTE_FREQ.G5, NOTE_FREQ.E5,
        NOTE_FREQ.D5, NOTE_FREQ.G5, NOTE_FREQ.B5, null, NOTE_FREQ.A5, null, NOTE_FREQ.G5, null,
        NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6, null, NOTE_FREQ.A5, NOTE_FREQ.G5, null,
        NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6, null, NOTE_FREQ.C6, null, null, null
      ],
      drums: ['kick', 'hat', 'snare', 'hat', 'kick', 'hat', 'snare', 'snare'],
      padGain: 0.10,
      padCutoff: 2100,
      fmRatio: 2.0,
      fmDepth: 50
    }
  };

  // Alias map so both new names and legacy theme_* IDs work seamlessly
  const THEME_ALIASES = {
    theme_study_calm: 'study_lofi',
    theme_practice_flow: 'spiral_flow',
    theme_splash_menu: 'canvas_game_action',
    theme_boss_battle: 'boss_climax',
    theme_victory_fanfare: 'victory_fanfare',
    study_lofi: 'study_lofi',
    spiral_flow: 'spiral_flow',
    canvas_game_action: 'canvas_game_action',
    boss_climax: 'boss_climax',
    victory_fanfare: 'victory_fanfare'
  };

  // Also expose legacy keys directly on THEMES for backward compatibility
  THEMES.theme_study_calm = THEMES.study_lofi;
  THEMES.theme_practice_flow = THEMES.spiral_flow;
  THEMES.theme_splash_menu = THEMES.canvas_game_action;
  THEMES.theme_boss_battle = THEMES.boss_climax;
  THEMES.theme_victory_fanfare = THEMES.victory_fanfare;

  const KERNEL_ANTHEM = {
    title: 'המנון הקרנל — OpenU Quest (20594)',
    bpm: 118,
    lines: [
      { timeSec: 0.0, text: 'מ־User Mode קופצים ב־TRAP אל לב המעבד,' },
      { timeSec: 2.05, text: 'תהליכונים בסנכרון, אף קטע לא כבד!' },
      { timeSec: 4.10, text: 'ב־TLB דפים טסים, הבנקאי שומר על סדר,' },
      { timeSec: 6.15, text: 'גם xv6 וגם דוקר — OpenU Quest על התדר!' }
    ],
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
  // 6. SEQUENCER ENGINE
  // =========================================================================
  let activeSlot = null;
  let fadingSlot = null;
  let bossTension = 0.25;
  let currentThemeId = null;
  let anthemPlaying = false;
  let anthemTimers = [];

  function scheduleThemeStep(slot) {
    if (!ac || !slot || slot.stopped) return;
    const theme = THEMES[slot.themeId];
    if (!theme) return;

    const secondsPerStep = 60 / theme.bpm / 2;
    const totalSteps = theme.stepsPerBar * theme.totalBars;

    while (slot.nextStepTime < ac.currentTime + 0.18) {
      const step = slot.stepIndex % totalSteps;
      const barIdx = Math.floor(step / theme.stepsPerBar);
      const stepInBar = step % theme.stepsPerBar;
      const t = slot.nextStepTime;

      if (stepInBar === 0) {
        const barDur = secondsPerStep * theme.stepsPerBar;
        const dynamicCutoff = theme.hasTensionLayer ? theme.padCutoff + bossTension * 1100 : theme.padCutoff;
        playAdditivePad(slot.busGain, theme.chords[barIdx], t, barDur, theme.padGain, dynamicCutoff, 'lowpass');
      }

      const bassNote = theme.bass[barIdx];
      if (stepInBar === 0 || stepInBar === 4) {
        playFMBass(slot.busGain, bassNote, t, secondsPerStep * 2.1, 0.22, theme.hasTensionLayer ? 55 : 32);
      } else if (theme.hasTensionLayer && (stepInBar === 2 || stepInBar === 6)) {
        playFMBass(slot.busGain, bassNote * (bossTension > 0.5 ? 2 : 1), t, secondsPerStep * 1.05, 0.16, 48);
      }

      const melNote = theme.melody[step];
      if (melNote) {
        const pluckCutoff = theme.hasTensionLayer ? 2300 + bossTension * 1700 : 2500;
        playFMLeadOrPluck(
          slot.busGain,
          melNote,
          t,
          secondsPerStep * 1.4,
          0.13,
          pluckCutoff,
          theme.fmRatio || dspParams.fmModRatio,
          theme.fmDepth || dspParams.fmModDepth
        );
      }

      const drum = theme.drums[stepInBar];
      if (drum) {
        playPercussion(slot.busGain, drum, t, theme.id === 'study_lofi' ? 0.48 : 0.88);
      }

      if (theme.hasTensionLayer && bossTension > 0.25) {
        if (stepInBar % 2 === 1) {
          playPercussion(slot.busGain, 'hat', t, 0.55 + bossTension * 0.85);
        }
        if (bossTension >= 0.55 && (stepInBar === 3 || stepInBar === 7)) {
          const arpNote = theme.chords[barIdx][stepInBar % theme.chords[barIdx].length] * 2;
          playFMLeadOrPluck(slot.busGain, arpNote, t, secondsPerStep * 0.65, 0.085 * bossTension, 3800, 3.0, 70);
        }
      }

      slot.stepIndex += 1;
      slot.nextStepTime += secondsPerStep;
    }
  }

  function stopSlot(slot, fadeSec = 1.0) {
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

  function playTheme(requestedId, crossfadeSec = 1.0) {
    const themeId = THEME_ALIASES[requestedId] || requestedId;
    if (!THEMES[themeId]) return false;
    ensureAudioContext();
    if (!ac) return false;

    if (activeSlot && activeSlot.themeId === themeId && !activeSlot.stopped) {
      return true;
    }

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
      nextStepTime: now + 0.05,
      timerId: null
    };

    slot.timerId = setInterval(() => scheduleThemeStep(slot), 50);
    scheduleThemeStep(slot);

    activeSlot = slot;
    currentThemeId = themeId;
    OpenU.EventBus.emit('audio:theme_changed', { themeId, title: THEMES[themeId].title });
    return true;
  }

  function stopMusic(fadeSec = 0.5) {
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

  // =========================================================================
  // 7. ALGORITHM SONIFICATION ENGINE — sonifyAlgorithmStep(algoType, value, meta)
  // =========================================================================
  let lastDiskFreq = 330;

  /**
   * Real-time OS Algorithm Sonification:
   * @param {string} algoType - 'disk_scan' | 'disk_sstf' | 'disk_fcfs' | 'tlb_hit' | 'page_fault' | 'thrashing' | 'mesi' | 'cpu_schedule'
   * @param {number|string} value - cylinder (0..199), normalized (0..1), or MESI state ('M'|'E'|'S'|'I')
   * @param {object} [meta] - { maxCylinder, prevCylinder, seekDistance, coreId, state, pid, pageNum }
   */
  function sonifyAlgorithmStep(algoType, value = 0.5, meta = {}) {
    if (settings.muted) return null;
    ensureAudioContext();
    if (!ac || !sonificationGain) return null;

    const now = ac.currentTime;
    let freq = 440;
    let label = algoType;
    let description = '';

    // 1. Disk Arm Scheduling: SSTF vs SCAN vs FCFS (220Hz .. 880Hz)
    if (algoType === 'disk_scan' || algoType === 'disk_sstf' || algoType === 'disk_fcfs' || algoType === 'disk_seek') {
      const maxCyl = meta.maxCylinder || 199;
      const cyl = Math.min(maxCyl, Math.max(0, Number(value) || 0));
      const norm = cyl / maxCyl; // 0.0 to 1.0
      // Logarithmic pitch mapping across 2 octaves: 220Hz -> 880Hz
      freq = 220 * Math.pow(2, norm * 2);
      const prevFreq = lastDiskFreq || freq;
      lastDiskFreq = freq;

      const seekDist = meta.seekDistance != null ? meta.seekDistance : Math.abs(freq - prevFreq);
      const dur = algoType === 'disk_fcfs' ? 0.14 : 0.11;

      const osc = ac.createOscillator();
      const mod = ac.createOscillator();
      const modG = ac.createGain();
      const filter = ac.createBiquadFilter();
      const env = ac.createGain();

      osc.type = algoType === 'disk_fcfs' ? 'sawtooth' : 'triangle';
      // Smooth portamento glide from previous cylinder frequency to current cylinder frequency
      osc.frequency.setValueAtTime(prevFreq, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + dur * 0.75);

      mod.type = 'sine';
      mod.frequency.setValueAtTime(freq * (algoType === 'disk_fcfs' ? 1.5 : 2.0), now);
      modG.gain.setValueAtTime(algoType === 'disk_fcfs' ? 45 : 18, now);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(Math.min(4800, freq * 2.4), now);
      filter.Q.value = algoType === 'disk_fcfs' ? 2.4 : 1.1;

      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.18, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      mod.connect(modG);
      modG.connect(osc.frequency);
      osc.connect(filter);
      filter.connect(env);
      env.connect(sonificationGain);
      if (stereoDelaySend) env.connect(stereoDelaySend);

      osc.start(now);
      mod.start(now);
      osc.stop(now + dur + 0.02);
      mod.stop(now + dur + 0.02);

      if (seekDist > 60) vibrate('medium');
      else vibrate('tap');

      label = `${algoType.toUpperCase()} Cyl #${Math.round(cyl)}`;
      description = `צילינדר ${Math.round(cyl)} ← תדר ${Math.round(freq)}Hz (מרחק חיפוש: ${Math.round(seekDist)})`;
    }
    // 2. Virtual Memory & Page Replacement: TLB Hit vs Page Fault vs Thrashing
    else if (algoType === 'tlb_hit') {
      freq = 1318.51; // E6 crystal chime
      playFMLeadOrPluck(sonificationGain, 1318.51, now, 0.075, 0.16, 4800, 3.0, 22);
      playFMLeadOrPluck(sonificationGain, 1975.53, now + 0.025, 0.09, 0.12, 5400, 2.0, 15);
      vibrate('tap');
      label = `TLB Hit (Page #${meta.pageNum ?? value})`;
      description = `פגיעה במטמון ה-TLB! נקישת קריסטל גבוהה ומהירה (${Math.round(freq)}Hz, 0 גישות לדיסק)`;
    }
    else if (algoType === 'page_fault') {
      freq = 65.41; // C2 deep disk bass thud
      playFMBass(sonificationGain, 98.0, now, 0.24, 0.30, 85);
      playFMBass(sonificationGain, 55.0, now + 0.05, 0.26, 0.28, 65);
      if (noiseBuffer) {
        const src = ac.createBufferSource();
        src.buffer = noiseBuffer;
        const bp = ac.createBiquadFilter();
        bp.type = 'lowpass';
        bp.frequency.value = 340;
        const env = ac.createGain();
        env.gain.setValueAtTime(0.14, now);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.20);
        src.connect(bp);
        bp.connect(env);
        env.connect(sonificationGain);
        src.start(now);
        src.stop(now + 0.22);
      }
      vibrate('boss_hit');
      label = `Page Fault! (Page #${meta.pageNum ?? value})`;
      description = `החטאת דף (Page Fault Trap)! תדר בס כבד (${Math.round(freq)}Hz) של גישת I/O לדיסק`;
    }
    else if (algoType === 'thrashing') {
      freq = 146.83;
      [185.0, 174.61, 164.81, 155.56].forEach((f, idx) => {
        playFMLeadOrPluck(sonificationGain, f, now + idx * 0.07, 0.09, 0.18, 1200, 1.414, 110);
      });
      vibrate('wrong');
      label = 'Thrashing Alert!';
      description = 'התראת Thrashing! סכום קבוצות העבודה עולה על הזיכרון הפיזי — קריסת תפוקת ה-CPU';
    }
    // 3. CPU Scheduling & MESI Cache Coherence (M / E / S / I + Per-Core Stereo Pan)
    else if (algoType === 'mesi' || algoType === 'cpu_schedule') {
      const state = String(meta.state || value || 'S').toUpperCase();
      const coreId = Number(meta.coreId ?? 0) % 4;
      const panVal = [-0.75, -0.25, 0.25, 0.75][coreId] || 0;

      let panNode = sonificationGain;
      if (typeof ac.createStereoPanner === 'function') {
        const panner = ac.createStereoPanner();
        panner.pan.setValueAtTime(panVal, now);
        panner.connect(sonificationGain);
        panNode = panner;
      }

      if (state === 'M') {
        // Modified (Dirty, Exclusive to Core): Warm FM brass power fifth
        freq = 440.0;
        playFMLeadOrPluck(panNode, 440.0, now, 0.16, 0.16, 2900, 1.5, 75);
        playFMLeadOrPluck(panNode, 659.25, now + 0.04, 0.18, 0.14, 3100, 1.5, 65);
        vibrate('medium');
        description = `Core ${coreId} [M - Modified]: שורת המטמון מלוכלכת ובלעדית (צליל FM חם בצד ${panVal.toFixed(2)})`;
      } else if (state === 'E') {
        // Exclusive (Clean): Pure bright harmonic major third
        freq = 523.25;
        playFMLeadOrPluck(panNode, 523.25, now, 0.14, 0.15, 3600, 2.0, 30);
        playFMLeadOrPluck(panNode, 659.25, now + 0.03, 0.14, 0.13, 3800, 2.0, 25);
        vibrate('tap');
        description = `Core ${coreId} [E - Exclusive]: שורה נקייה ובלעדית לליבה ${coreId} (${Math.round(freq)}Hz)`;
      } else if (state === 'S') {
        // Shared: Dual-oscillator chorus triad
        freq = 587.33;
        playAdditivePad(panNode, [392.0, 493.88, 587.33], now, 0.18, 0.14, 2800, 'lowpass');
        vibrate('tap');
        description = `Core ${coreId} [S - Shared]: שורת מטמון משותפת לקריאה במספר ליבות (${Math.round(freq)}Hz)`;
      } else if (state === 'I') {
        // Invalid (Bus Snoop Invalidation!): Descending frequency drop
        freq = 196.0;
        playFMLeadOrPluck(panNode, 392.0, now, 0.07, 0.14, 1500, 2.5, 90);
        playFMLeadOrPluck(panNode, 196.0, now + 0.06, 0.12, 0.15, 900, 2.5, 95);
        vibrate('wrong');
        description = `Core ${coreId} [I - Invalid]: פסילת שורת מטמון בעקבות Bus Snooping (Write Invalidate)!`;
      } else {
        // Generic CPU core context switch / quantum dispatch
        const coreFreqs = [261.63, 329.63, 392.00, 523.25];
        freq = coreFreqs[coreId];
        playFMLeadOrPluck(panNode, freq, now, 0.12, 0.15, 2800, 2.0, 40);
        vibrate('tap');
        description = `תזמון מעבד על Core ${coreId} (${Math.round(freq)}Hz, Stereo Pan=${panVal})`;
      }
      label = `Core ${coreId} • MESI [${state}]`;
    }
    // 4. Generic algorithmic value (0..1)
    else {
      const norm = Math.min(1, Math.max(0, Number(value) || 0.5));
      freq = 220 * Math.pow(2, norm * 2);
      playFMLeadOrPluck(sonificationGain, freq, now, 0.10, 0.14, 2600, dspParams.fmModRatio, dspParams.fmModDepth);
      vibrate('tap');
      label = `${algoType} (${ norm.toFixed(2) })`;
      description = `צעד אלגוריתמי בתדר ${Math.round(freq)}Hz`;
    }

    const evtPayload = {
      algoType,
      value,
      freq: Math.round(freq * 10) / 10,
      label,
      description,
      meta,
      timestamp: Date.now()
    };
    sonificationHistory.push(evtPayload);
    if (sonificationHistory.length > 48) sonificationHistory.shift();

    OpenU.EventBus.emit('audio:sonification', evtPayload);
    return evtPayload;
  }

  // =========================================================================
  // 8. LIVE 60FPS FFT SPECTRUM & WAVEFORM OSCILLOSCOPE ON #ffffff BACKGROUND
  // =========================================================================
  function mountFFTVisualizer(targetCanvasOrContainer, options = {}) {
    if (typeof document === 'undefined') return null;
    let canvas = targetCanvasOrContainer;
    if (typeof targetCanvasOrContainer === 'string') {
      canvas = document.querySelector(targetCanvasOrContainer);
    }
    if (!canvas) return null;

    if (canvas.tagName !== 'CANVAS') {
      const cEl = document.createElement('canvas');
      cEl.width = options.width || 720;
      cEl.height = options.height || 220;
      cEl.style.width = '100%';
      cEl.style.height = (options.height || 220) + 'px';
      cEl.style.background = '#ffffff';
      cEl.style.borderRadius = '14px';
      cEl.style.border = '1.5px solid #cbd5e1';
      canvas.innerHTML = '';
      canvas.appendChild(cEl);
      canvas = cEl;
    }

    const ctx2d = canvas.getContext('2d');
    let animId = null;
    let running = true;
    let mode = options.mode || 'combined'; // 'combined' | 'fft' | 'waveform' | 'sonification'

    function renderFrame() {
      if (!running) return;
      animId = requestAnimationFrame(renderFrame);

      const w = canvas.width;
      const h = canvas.height;

      // Strictly #ffffff White Background
      ctx2d.fillStyle = '#ffffff';
      ctx2d.fillRect(0, 0, w, h);

      // Subtle academic grid lines
      ctx2d.strokeStyle = '#f1f5f9';
      ctx2d.lineWidth = 1;
      for (let gx = 0; gx < w; gx += Math.floor(w / 10)) {
        ctx2d.beginPath();
        ctx2d.moveTo(gx, 0);
        ctx2d.lineTo(gx, h);
        ctx2d.stroke();
      }
      for (let gy = 0; gy < h; gy += Math.floor(h / 4)) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, gy);
        ctx2d.lineTo(w, gy);
        ctx2d.stroke();
      }

      if (!analyser || !ac) {
        ctx2d.fillStyle = '#64748b';
        ctx2d.font = 'bold 13px Heebo, sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('לחצו על הפעלת פס קול או אלגוריתם כדי לצפות בגל הקול ובספקטרום ה-FFT ב-60FPS (#ffffff)', w / 2, h / 2);
        return;
      }

      const timeData = new Uint8Array(analyser.fftSize);
      const freqData = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteTimeDomainData(timeData);
      analyser.getByteFrequencyData(freqData);

      // 1. Draw FFT Frequency Spectrum Bars
      if (mode === 'combined' || mode === 'fft') {
        const binsToShow = Math.min(96, freqData.length);
        const barW = w / binsToShow;
        for (let i = 0; i < binsToShow; i++) {
          const val = freqData[i] / 255.0;
          const barH = val * (h * 0.78);
          const x = i * barW;
          const y = h - barH;

          const grad = ctx2d.createLinearGradient(0, y, 0, h);
          grad.addColorStop(0, 'rgba(79, 70, 229, 0.55)');
          grad.addColorStop(1, 'rgba(14, 165, 233, 0.18)');
          ctx2d.fillStyle = grad;
          ctx2d.fillRect(x + 1, y, Math.max(1, barW - 2), barH);
        }
      }

      // 2. Draw Sonification Pitch Trail
      if ((mode === 'combined' || mode === 'sonification') && sonificationHistory.length > 1) {
        ctx2d.strokeStyle = 'rgba(245, 158, 11, 0.75)';
        ctx2d.lineWidth = 2.2;
        ctx2d.beginPath();
        sonificationHistory.forEach((pt, idx) => {
          const px = (idx / Math.max(1, sonificationHistory.length - 1)) * w;
          const normF = Math.min(1, Math.max(0, Math.log2(Math.max(110, pt.freq) / 110) / 3.5));
          const py = h - 18 - normF * (h - 36);
          if (idx === 0) ctx2d.moveTo(px, py);
          else ctx2d.lineTo(px, py);
        });
        ctx2d.stroke();
      }

      // 3. Draw Time-Domain Oscilloscope Waveform
      if (mode === 'combined' || mode === 'waveform') {
        ctx2d.lineWidth = 2.4;
        ctx2d.strokeStyle = '#059669';
        ctx2d.beginPath();
        const sliceWidth = w / timeData.length;
        for (let i = 0; i < timeData.length; i++) {
          const v = timeData[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) ctx2d.moveTo(0, y);
          else ctx2d.lineTo(i * sliceWidth, y);
        }
        ctx2d.stroke();
      }

      // Compute peak frequency & RMS level
      let maxBin = 0;
      let maxVal = 0;
      for (let i = 1; i < freqData.length; i++) {
        if (freqData[i] > maxVal) {
          maxVal = freqData[i];
          maxBin = i;
        }
      }
      const peakHz = maxVal > 8 ? Math.round((maxBin * ac.sampleRate) / analyser.fftSize) : 0;

      ctx2d.fillStyle = '#1e293b';
      ctx2d.font = 'bold 11px JetBrains Mono, monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(`60FPS FFT (${analyser.fftSize}) | Peak: ${peakHz} Hz | Filter: ${dspParams.filterType} ${dspParams.filterCutoff}Hz`, 10, 16);
    }

    renderFrame();

    return {
      canvas,
      setMode(m) { mode = m; },
      stop() {
        running = false;
        if (animId) cancelAnimationFrame(animId);
      }
    };
  }

  // =========================================================================
  // 9. LIVE DSP PARAMETER CONTROLS & MANUAL SYNTH DRONE
  // =========================================================================
  function setFilterParams(params = {}) {
    if (params.type) dspParams.filterType = params.type;
    if (params.cutoff != null) dspParams.filterCutoff = Math.min(12000, Math.max(80, Number(params.cutoff)));
    if (params.q != null) dspParams.filterQ = Math.min(18, Math.max(0.2, Number(params.q)));
    if (ac && masterBiquadFilter) {
      masterBiquadFilter.type = dspParams.filterType;
      masterBiquadFilter.frequency.setTargetAtTime(dspParams.filterCutoff, ac.currentTime, 0.03);
      masterBiquadFilter.Q.setTargetAtTime(dspParams.filterQ, ac.currentTime, 0.03);
    }
    OpenU.EventBus.emit('audio:dsp_updated', { ...dspParams });
  }

  function setFMParams(params = {}) {
    if (params.carrierWave) dspParams.carrierWave = params.carrierWave;
    if (params.modRatio != null) dspParams.fmModRatio = Number(params.modRatio);
    if (params.modDepth != null) dspParams.fmModDepth = Number(params.modDepth);
    if (labDrone && ac) {
      labDrone.carrier.type = dspParams.carrierWave;
      labDrone.modulator.frequency.setTargetAtTime(labDrone.baseFreq * dspParams.fmModRatio, ac.currentTime, 0.03);
      labDrone.modGain.gain.setTargetAtTime(dspParams.fmModDepth, ac.currentTime, 0.03);
    }
    OpenU.EventBus.emit('audio:dsp_updated', { ...dspParams });
  }

  function setAdsrParams(params = {}) {
    Object.assign(dspParams.adsr, params);
    OpenU.EventBus.emit('audio:dsp_updated', { ...dspParams });
  }

  function setDelayParams(params = {}) {
    Object.assign(dspParams.stereoDelay, params);
    if (ac && delayLeft && delayRight && delayFbGain && stereoDelaySend) {
      delayLeft.delayTime.setTargetAtTime(dspParams.stereoDelay.timeL, ac.currentTime, 0.04);
      delayRight.delayTime.setTargetAtTime(dspParams.stereoDelay.timeR, ac.currentTime, 0.04);
      delayFbGain.gain.setTargetAtTime(dspParams.stereoDelay.feedback, ac.currentTime, 0.04);
      stereoDelaySend.gain.setTargetAtTime(dspParams.stereoDelay.mix, ac.currentTime, 0.04);
    }
  }

  function startLabSynthTone(freq = 440) {
    ensureAudioContext();
    if (!ac) return;
    stopLabSynthTone();

    const carrier = ac.createOscillator();
    const modulator = ac.createOscillator();
    const modGain = ac.createGain();
    const env = ac.createGain();

    carrier.type = dspParams.carrierWave;
    carrier.frequency.value = freq;

    modulator.type = 'sine';
    modulator.frequency.value = freq * dspParams.fmModRatio;
    modGain.gain.value = dspParams.fmModDepth;

    env.gain.setValueAtTime(0.001, ac.currentTime);
    env.gain.linearRampToValueAtTime(0.16, ac.currentTime + dspParams.adsr.attack);

    modulator.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(env);
    env.connect(musicMasterGain);
    if (stereoDelaySend) env.connect(stereoDelaySend);

    carrier.start();
    modulator.start();
    labDrone = { carrier, modulator, modGain, env, baseFreq: freq };
  }

  function setLabSynthFrequency(freq) {
    if (!labDrone || !ac) return;
    labDrone.baseFreq = Number(freq) || 440;
    labDrone.carrier.frequency.setTargetAtTime(labDrone.baseFreq, ac.currentTime, 0.02);
    labDrone.modulator.frequency.setTargetAtTime(labDrone.baseFreq * dspParams.fmModRatio, ac.currentTime, 0.02);
  }

  function stopLabSynthTone() {
    if (!labDrone || !ac) return;
    const d = labDrone;
    labDrone = null;
    try {
      const now = ac.currentTime;
      d.env.gain.setValueAtTime(d.env.gain.value, now);
      d.env.gain.exponentialRampToValueAtTime(0.0001, now + dspParams.adsr.release);
      setTimeout(() => {
        try { d.carrier.stop(); d.modulator.stop(); d.env.disconnect(); } catch (_) {}
      }, Math.ceil(dspParams.adsr.release * 1000) + 40);
    } catch (_) {}
  }

  // =========================================================================
  // 10. SFX LIBRARY & CAPACITOR HAPTICS + VIBRATION API BRIDGE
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
        sfxOsc(root, root, 0.14, 'triangle', 0.14, 0, true);
        sfxOsc(root * 1.25, root * 1.25, 0.16, 'triangle', 0.14, 0.06, true);
        sfxOsc(root * 1.5, root * 1.5, 0.24, 'sine', 0.15, 0.12, true);
        break;
      }
      case 'wrong':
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

  function playKernelAnthem(onLyricLine) {
    ensureAudioContext();
    if (!ac) return;
    stopKernelAnthem();

    const wasTheme = currentThemeId;
    if (activeSlot) {
      stopSlot(activeSlot, 0.4);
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
      playAdditivePad(bus, chord, barStart, 8 * stepSec, 0.09, 1750, 'lowpass');
      playFMBass(bus, chord[0] / 2, barStart, 4 * stepSec, 0.22, 42);
      playFMBass(bus, chord[0] / 2, barStart + 4 * stepSec, 4 * stepSec, 0.20, 42);
    });

    KERNEL_ANTHEM.notes.forEach((freq, i) => {
      const t = start + i * stepSec;
      if (freq) playFMLeadOrPluck(bus, freq, t, stepSec * 1.45, 0.15, 3200, 2.0, 50);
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
  function setSonificationVolume(v) {
    settings.sonificationVolume = Math.min(1, Math.max(0, Number(v) || 0));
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
    sonifyAlgorithmStep,
    mountFFTVisualizer,
    setFilterParams,
    setFMParams,
    setAdsrParams,
    setDelayParams,
    startLabSynthTone,
    setLabSynthFrequency,
    stopLabSynthTone,
    getDspParams: () => ({ ...dspParams }),
    getSonificationHistory: () => sonificationHistory.slice(),
    ensureAudioContext,
    getAnalyser: () => analyser,
    getCurrentTheme: () => currentThemeId,
    getBossTension: () => bossTension,
    isUnlocked: () => unlocked,
    setMusicVolume,
    getMusicVolume: () => settings.musicVolume,
    setSfxVolume,
    getSfxVolume: () => settings.sfxVolume,
    setSonificationVolume,
    getSonificationVolume: () => settings.sonificationVolume,
    setMuted,
    isMuted: () => settings.muted,
    setHapticsOff,
    isHapticsEnabled: () => settings.hapticsEnabled,
    THEMES,
    KERNEL_ANTHEM,
    SFX_CATALOG
  };
})(typeof window !== 'undefined' ? window : globalThis);
