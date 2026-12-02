/**
 * ============================================================================
 * OpenU Quest — Agent 07 (Wave 5 ULTRA):
 * Master Adaptive Music, Multi-Persona Voice Synthesis, Character Bleeps &
 * 25-Algorithm DSP Sonification Studio
 * ============================================================================
 * File: master_audio_music_and_voice_studio_v5.module.js
 * Global Namespace: window.OpenU.MasterAudioVoiceV5
 * Backward-Compatible Alias: window.OpenU.AudioHaptics
 *
 * Engineered for Yair Kurtzman — The Open University of Israel (20594 & 7-Course Hub)
 *
 * Key Capabilities:
 * 1. 4-Stem Dynamic Sequencer (100% Procedural Web Audio API — Zero external MP3s):
 *    - 6 full multi-bar compositions with 4 independent controllable stems per track
 *      (Pad/Chords, Bassline, Melody/Arp, Percussion):
 *      (1) stem_lofi_rhodes_study (Lofi Girl / ChilledCow inspired — 76 BPM Fender Rhodes FM Dm9-G13-Cmaj9-A7alt)
 *      (2) stem_minecraft_ambient_calm (C418 Sweden / Wet Hands inspired — 68 BPM felt piano & harmonic bells)
 *      (3) stem_celeste_spiral_progression (Lena Raine Celeste Resurrections inspired — 116 BPM dynamic Combo x2/x4/x6 stems)
 *      (4) stem_ftl_kernel_lab (Ben Prunty FTL inspired — 108 BPM analog synth & space arpeggio for #ffffff simulations)
 *      (5) stem_undertale_boss_finale (Toby Fox Megalovania / Hopes and Dreams inspired — 140 BPM 8-bit Chiptune + FM Boss Finale)
 *      (6) stem_kondo_victory_fanfare (Koji Kondo / Nintendo inspired — 124 BPM celebratory harmonic fanfare)
 * 2. Nintendo / Koji Kondo & Duolingo Harmonic Success Chime Scale:
 *    - Consecutive correct answers climb chromatically/pentatonically with luminous Major 9th shimmer chords.
 * 3. Multi-Persona Voice Synthesis & Undertale/Animal-Crossing Character Voice Bleeps (CharacterVoiceDirector):
 *    - 5 Distinct Character Profiles: Avital (אביטל), Yair (יאיר), Prof. Yossi (פרופ' יוסי), AI Robot (ה-AI), Dino (דינו).
 *    - Smart BiDi Speech Tokenizer: splits mixed Hebrew-English text so Hebrew sentences use 'he-IL' and kernel/CS
 *      terms (fork, waitpid, Page Fault, Inode, Deadlock, TLB, PSW, TRAP, MESI, DMA, xv6, POSIX) use 'en-US'
 *      with real-time Karaoke Word Highlighting and live SVG lip-sync mouth modulation.
 *    - Procedural Web Audio API Harmonic Voice Bleeps for every character syllable (works 100% offline even without OS TTS).
 * 4. 25 Live Algorithm Sonification Engines + 60FPS FFT Spectrum & Waveform Oscilloscope on #ffffff White Surface.
 * 5. Complete SubchapterCircleSchemaV5 normalized curriculum circles for seamless integration with Agent 01 & Agent 15.
 * ============================================================================
 */

(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  // Lightweight EventBus for cross-module synchronization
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
  // 1. PERSISTENT SETTINGS & STUDIO DSP PARAMETERS
  // =========================================================================
  const STORAGE_KEY = 'ou_master_audio_voice_v5';

  const dspParams = {
    filterType: 'lowpass',
    filterCutoff: 2600,
    filterQ: 1.15,
    fmModRatio: 2.0,
    fmModDepth: 48,
    carrierWave: 'triangle',
    adsr: { attack: 0.016, decay: 0.14, sustain: 0.74, release: 0.28 },
    stereoDelay: { timeL: 0.24, timeR: 0.36, feedback: 0.26, mix: 0.22 },
    vinylWarmth: 0.18
  };

  function loadSettings() {
    const defaults = {
      musicVolume: 0.58,
      sfxVolume: 0.82,
      voiceVolume: 0.90,
      sonificationVolume: 0.85,
      muted: false,
      hapticsEnabled: true,
      voiceBleepsEnabled: true,
      webSpeechEnabled: true,
      activePersona: 'avital',
      comboStreak: 0,
      stemStates: {
        pad_chords: true,
        bassline: true,
        melody_arp: true,
        percussion: true
      }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('ou_audio_haptics_dsp_v3');
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          musicVolume: typeof parsed.musicVolume === 'number' ? Math.min(1, Math.max(0, parsed.musicVolume)) : defaults.musicVolume,
          sfxVolume: typeof parsed.sfxVolume === 'number' ? Math.min(1, Math.max(0, parsed.sfxVolume)) : defaults.sfxVolume,
          voiceVolume: typeof parsed.voiceVolume === 'number' ? Math.min(1, Math.max(0, parsed.voiceVolume)) : defaults.voiceVolume,
          sonificationVolume: typeof parsed.sonificationVolume === 'number' ? Math.min(1, Math.max(0, parsed.sonificationVolume)) : defaults.sonificationVolume,
          muted: Boolean(parsed.muted),
          hapticsEnabled: parsed.hapticsEnabled !== false,
          voiceBleepsEnabled: parsed.voiceBleepsEnabled !== false,
          webSpeechEnabled: parsed.webSpeechEnabled !== false,
          activePersona: parsed.activePersona || 'avital',
          comboStreak: Number(parsed.comboStreak) || 0,
          stemStates: Object.assign({}, defaults.stemStates, parsed.stemStates || {})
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
  // 2. MUSICAL FREQUENCIES, HARMONIC SCALES & CHORD VOICINGS
  // =========================================================================
  const NOTE_FREQ = {
    C2: 65.41, Cs2: 69.30, D2: 73.42, Eb2: 77.78, E2: 82.41, F2: 87.31, Fs2: 92.50, G2: 98.00, Ab2: 103.83, A2: 110.00, Bb2: 116.54, B2: 123.47,
    C3: 130.81, Cs3: 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.00, Bb5: 932.33, B5: 987.77,
    C6: 1046.50, Cs6: 1108.73, D6: 1174.66, Eb6: 1244.51, E6: 1318.51, F6: 1396.91, Fs6: 1479.98, G6: 1567.98, A6: 1760.00, B6: 1975.53, C7: 2093.00
  };

  // Radiant Pentatonic / Major9 scale for Koji Kondo & Duolingo combo chimes
  const PENTATONIC_COMBO = [
    NOTE_FREQ.C5, NOTE_FREQ.D5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5,
    NOTE_FREQ.C6, NOTE_FREQ.D6, NOTE_FREQ.E6, NOTE_FREQ.G6, NOTE_FREQ.A6,
    NOTE_FREQ.C7
  ];

  // =========================================================================
  // 3. WEB AUDIO API DSP GRAPH (4-Stem Buses, Voice Bus, Sonification Bus, FFT)
  // =========================================================================
  let ac = null;
  let masterGain = null;
  let musicMasterGain = null;
  let sfxMasterGain = null;
  let voiceMasterGain = null;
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

  // Individual 4-Stem Gain Nodes for real-time dynamic layering & combo crossfade
  let stemBusGains = {
    pad_chords: null,
    bassline: null,
    melody_arp: null,
    percussion: null
  };

  // Track active animations/timers for zero-leak cleanup (QA Gate 9)
  const activeVisualizers = new Set();
  const activeTimers = new Set();
  let labDrone = null;
  const sonificationHistory = [];

  function createImpulseResponse(audioCtx, duration = 1.5, decay = 2.6) {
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

      voiceMasterGain = ac.createGain();
      voiceMasterGain.gain.value = settings.voiceVolume;

      sonificationGain = ac.createGain();
      sonificationGain.gain.value = settings.sonificationVolume;

      // Create 4 independent Stem Gain Buses connected to musicMasterGain
      ['pad_chords', 'bassline', 'melody_arp', 'percussion'].forEach(stemKey => {
        const g = ac.createGain();
        g.gain.value = settings.stemStates[stemKey] !== false ? 1.0 : 0.0001;
        g.connect(musicMasterGain);
        stemBusGains[stemKey] = g;
      });

      // Studio Warm Convolution Reverb
      const convolver = ac.createConvolver();
      convolver.buffer = createImpulseResponse(ac, 1.5, 2.6);
      reverbSend = ac.createGain();
      reverbSend.gain.value = 0.28;
      reverbSend.connect(convolver);
      convolver.connect(masterBiquadFilter);

      // True Ping-Pong Stereo Delay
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
      voiceMasterGain.connect(masterBiquadFilter);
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
    if (voiceMasterGain) voiceMasterGain.gain.setTargetAtTime(settings.voiceVolume, now, 0.04);
    if (sonificationGain) sonificationGain.gain.setTargetAtTime(settings.sonificationVolume, now, 0.04);
    Object.keys(stemBusGains).forEach(k => {
      if (stemBusGains[k]) {
        const target = settings.stemStates[k] !== false ? 1.0 : 0.0001;
        stemBusGains[k].gain.setTargetAtTime(target, now, 0.06);
      }
    });
  }

  // =========================================================================
  // 4. PROCEDURAL INSTRUMENTS (Fender Rhodes FM, C418 Felt Piano, Celeste Synth, 8-Bit Chiptune)
  // =========================================================================

  /**
   * Fender Rhodes FM Electric Piano Chord Voicing (Lofi Girl / ChilledCow style)
   * Warm carrier:modulator 1:1 + 1:7 tine bell overtone with gentle chorus detune & lowpass warmth
   */
  function playFenderRhodesChord(destBus, freqs, startTime, duration, maxGain = 0.088, cutoff = 1180) {
    if (!ac || !destBus || !freqs || !freqs.length) return;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, cutoff * 0.62), startTime + duration);
    filter.Q.value = 0.9;

    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(maxGain, startTime + 0.022);
    env.gain.exponentialRampToValueAtTime(maxGain * 0.58, startTime + duration * 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.08);

    filter.connect(env);
    env.connect(destBus);
    if (reverbSend) env.connect(reverbSend);
    if (stereoDelaySend) env.connect(stereoDelaySend);

    const perVoice = 1 / Math.sqrt(freqs.length);
    freqs.forEach((freq, idx) => {
      const noteStart = startTime + idx * 0.014; // Subtle human strum roll
      const carrier = ac.createOscillator();
      const modBody = ac.createOscillator();
      const modTine = ac.createOscillator();
      const modBodyGain = ac.createGain();
      const modTineGain = ac.createGain();
      const voiceGain = ac.createGain();

      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(freq, noteStart);
      carrier.detune.setValueAtTime((idx % 2 === 0 ? -3 : 3), noteStart);

      // Warm Rhodes body (1:1 ratio)
      modBody.type = 'sine';
      modBody.frequency.setValueAtTime(freq * 1.0, noteStart);
      modBodyGain.gain.setValueAtTime(freq * 0.42, noteStart);
      modBodyGain.gain.exponentialRampToValueAtTime(freq * 0.08, noteStart + duration * 0.7);

      // Metallic Rhodes tine bell attack (1:7 ratio, fast decay)
      modTine.type = 'sine';
      modTine.frequency.setValueAtTime(freq * 7.0, noteStart);
      modTineGain.gain.setValueAtTime(freq * 0.16, noteStart);
      modTineGain.gain.exponentialRampToValueAtTime(0.01, noteStart + 0.14);

      voiceGain.gain.value = 0.65 * perVoice;

      modBody.connect(modBodyGain);
      modBodyGain.connect(carrier.frequency);
      modTine.connect(modTineGain);
      modTineGain.connect(carrier.frequency);

      carrier.connect(voiceGain);
      voiceGain.connect(filter);

      carrier.start(noteStart);
      modBody.start(noteStart);
      modTine.start(noteStart);
      const stopAt = noteStart + duration + 0.1;
      carrier.stop(stopAt);
      modBody.stop(stopAt);
      modTine.stop(stopAt);
    });
  }

  /**
   * Additive Harmonic Pad (C418 / Ambient / Ben Prunty style)
   */
  function playAdditivePad(destBus, freqs, startTime, duration, maxGain = 0.085, cutoff = 1280, filterType = 'lowpass') {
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
   * FM Lead / Synthwave Arpeggio / Chiptune Pulse Lead (Lena Raine / Toby Fox style)
   */
  function playFMLeadOrPluck(destBus, freq, startTime, duration = 0.32, maxGain = 0.13, cutoff = 2600, modRatio = 2.0, modDepth = 55, waveType = null) {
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

    const carrier = ac.createOscillator();
    carrier.type = waveType || dspParams.carrierWave || 'triangle';
    carrier.frequency.setValueAtTime(freq, startTime);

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
      osc.frequency.setValueAtTime(124, startTime);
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
      env.gain.setValueAtTime(0.095 * gainScale, startTime);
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
      env.gain.setValueAtTime(0.04 * gainScale, startTime);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);
      src.connect(hp);
      hp.connect(env);
      env.connect(destBus);
      src.start(startTime);
      src.stop(startTime + 0.06);
    }
  }

  // =========================================================================
  // 5. SIX 4-STEM COMPOSITIONS (Lofi Girl, C418, Lena Raine, Ben Prunty, Toby Fox, Koji Kondo)
  // =========================================================================
  const THEMES = {
    stem_lofi_rhodes_study: {
      id: 'stem_lofi_rhodes_study',
      legacyId: 'study_lofi',
      inspiration: 'Lofi Girl / ChilledCow — Fender Rhodes FM (Dm9 - G13 - Cmaj9 - A7alt)',
      title: '1. Lofi Girl Rhodes Study — אקורדים חמים ב-76 BPM לקריאת ביסים בריכוז',
      bpm: 76,
      stepsPerBar: 8,
      totalBars: 4,
      useRhodes: true,
      // Dm9 (D3-F3-A3-C4-E4) -> G13 (G2-F3-B3-E4) -> Cmaj9 (C3-E3-G3-B3-D4) -> A7alt (A2-G3-Cs4-F4)
      chords: [
        [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.F4, NOTE_FREQ.E4],
        [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
        [NOTE_FREQ.A3, NOTE_FREQ.Cs4, NOTE_FREQ.F4, NOTE_FREQ.G4]
      ],
      bass: [NOTE_FREQ.D2, NOTE_FREQ.G2, NOTE_FREQ.C2, NOTE_FREQ.A2],
      melody: [
        NOTE_FREQ.F5, null, NOTE_FREQ.E5, null, NOTE_FREQ.D5, null, NOTE_FREQ.A4, null,
        NOTE_FREQ.B4, null, null, NOTE_FREQ.D5, null, NOTE_FREQ.E5, null, null,
        NOTE_FREQ.E5, null, NOTE_FREQ.D5, null, NOTE_FREQ.B4, null, NOTE_FREQ.G4, null,
        NOTE_FREQ.A4, null, NOTE_FREQ.Cs5, null, NOTE_FREQ.E5, null, null, null
      ],
      drums: ['kick', null, 'hat', null, 'snare', null, 'hat', 'kick'],
      padGain: 0.088,
      padCutoff: 1050,
      fmRatio: 2.0,
      fmDepth: 24,
      leadWave: 'sine'
    },
    stem_minecraft_ambient_calm: {
      id: 'stem_minecraft_ambient_calm',
      legacyId: 'theme_study_calm',
      inspiration: 'C418 (Minecraft — Sweden / Wet Hands) — Ambient Felt Piano & Harmonic Bells',
      title: '2. C418 Ambient Calm — פסנתר לבד רך ופעמונים הרמוניים ללמידת עומק',
      bpm: 68,
      stepsPerBar: 8,
      totalBars: 4,
      useRhodes: false,
      chords: [
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4],
        [NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
        [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4]
      ],
      bass: [NOTE_FREQ.F2, NOTE_FREQ.G2, NOTE_FREQ.E2, NOTE_FREQ.A2],
      melody: [
        NOTE_FREQ.C5, null, NOTE_FREQ.G5, null, NOTE_FREQ.E5, null, null, null,
        NOTE_FREQ.D5, null, NOTE_FREQ.B4, null, NOTE_FREQ.G4, null, null, null,
        NOTE_FREQ.B4, null, NOTE_FREQ.E5, null, NOTE_FREQ.G5, null, NOTE_FREQ.E5, null,
        NOTE_FREQ.A4, null, NOTE_FREQ.C5, null, NOTE_FREQ.E5, null, null, null
      ],
      drums: ['kick', null, null, null, 'hat', null, null, null],
      padGain: 0.084,
      padCutoff: 940,
      fmRatio: 3.0,
      fmDepth: 18,
      leadWave: 'triangle'
    },
    stem_celeste_spiral_progression: {
      id: 'stem_celeste_spiral_progression',
      legacyId: 'spiral_flow',
      inspiration: 'Lena Raine (Celeste — Resurrections) — Dynamic Combo x2/x4/x6 Arpeggio Layering',
      title: '3. Celeste Spiral Progression — שכבות ארפג׳יו ותופים נפתחות ב-Combo x2/x4/x6',
      bpm: 116,
      stepsPerBar: 8,
      totalBars: 4,
      useRhodes: true,
      hasComboLayers: true,
      chords: [
        [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.F4]
      ],
      bass: [NOTE_FREQ.A2, NOTE_FREQ.F2, NOTE_FREQ.C3, NOTE_FREQ.G2],
      melody: [
        NOTE_FREQ.A4, NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.A5, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.C5, NOTE_FREQ.E5,
        NOTE_FREQ.F4, NOTE_FREQ.A4, NOTE_FREQ.C5, NOTE_FREQ.F5, NOTE_FREQ.E5, NOTE_FREQ.C5, NOTE_FREQ.A4, NOTE_FREQ.C5,
        NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.B5, NOTE_FREQ.A5, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.G5,
        NOTE_FREQ.D5, NOTE_FREQ.G5, NOTE_FREQ.B5, NOTE_FREQ.D6, NOTE_FREQ.B5, NOTE_FREQ.G5, NOTE_FREQ.D5, NOTE_FREQ.B4
      ],
      drums: ['kick', 'hat', 'kick', 'hat', 'snare', 'hat', 'kick', 'hat'],
      padGain: 0.085,
      padCutoff: 1580,
      fmRatio: 2.0,
      fmDepth: 46,
      leadWave: 'triangle'
    },
    stem_ftl_kernel_lab: {
      id: 'stem_ftl_kernel_lab',
      legacyId: 'canvas_game_action',
      inspiration: 'Ben Prunty (FTL: Faster Than Light) — Exploratory Space Synth & Kernel Lab Groove',
      title: '4. FTL Kernel Lab — סינת׳ חלל אלגוריתמי לסימולציות לבנות ומחשבונים',
      bpm: 108,
      stepsPerBar: 8,
      totalBars: 4,
      useRhodes: false,
      chords: [
        [NOTE_FREQ.C4, NOTE_FREQ.Eb4, NOTE_FREQ.G4, NOTE_FREQ.Bb4],
        [NOTE_FREQ.Ab3, NOTE_FREQ.C4, NOTE_FREQ.Eb4, NOTE_FREQ.G4],
        [NOTE_FREQ.F3, NOTE_FREQ.Ab3, NOTE_FREQ.C4, NOTE_FREQ.Eb4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.F4]
      ],
      bass: [NOTE_FREQ.C3, NOTE_FREQ.Ab2, NOTE_FREQ.F2, NOTE_FREQ.G2],
      melody: [
        NOTE_FREQ.C5, null, NOTE_FREQ.Eb5, NOTE_FREQ.G5, NOTE_FREQ.Bb5, null, NOTE_FREQ.G5, NOTE_FREQ.Eb5,
        NOTE_FREQ.Ab4, null, NOTE_FREQ.C5, NOTE_FREQ.Eb5, NOTE_FREQ.G5, null, NOTE_FREQ.Eb5, NOTE_FREQ.C5,
        NOTE_FREQ.F4, null, NOTE_FREQ.Ab4, NOTE_FREQ.C5, NOTE_FREQ.Eb5, null, NOTE_FREQ.C5, NOTE_FREQ.Ab4,
        NOTE_FREQ.G4, null, NOTE_FREQ.B4, NOTE_FREQ.D5, NOTE_FREQ.F5, null, NOTE_FREQ.D5, NOTE_FREQ.B4
      ],
      drums: ['kick', 'hat', null, 'hat', 'snare', 'hat', 'kick', 'hat'],
      padGain: 0.086,
      padCutoff: 1720,
      fmRatio: 1.5,
      fmDepth: 54,
      leadWave: 'sawtooth'
    },
    stem_undertale_boss_finale: {
      id: 'stem_undertale_boss_finale',
      legacyId: 'boss_climax',
      inspiration: 'Toby Fox (Undertale — Megalovania / Hopes and Dreams) — 140 BPM 8-Bit Chiptune + FM Boss Finale',
      title: '5. Undertale Boss Finale — 140 BPM Chiptune + FM לעיגול הסיום ומשחקי ה-60FPS',
      bpm: 140,
      stepsPerBar: 8,
      totalBars: 4,
      useRhodes: false,
      hasTensionLayer: true,
      chords: [
        [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
        [NOTE_FREQ.Bb2, NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3],
        [NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4, NOTE_FREQ.F4],
        [NOTE_FREQ.A3, NOTE_FREQ.Cs4, NOTE_FREQ.E4, NOTE_FREQ.G4]
      ],
      bass: [NOTE_FREQ.D2, NOTE_FREQ.Bb2, NOTE_FREQ.G2, NOTE_FREQ.A2],
      // Iconic energetic D-D-D6-A5-Ab5-G5-F5-D5-F5-G5 inspired motif
      melody: [
        NOTE_FREQ.D5, NOTE_FREQ.D5, NOTE_FREQ.D6, NOTE_FREQ.A5, NOTE_FREQ.Ab5, NOTE_FREQ.G5, NOTE_FREQ.F5, NOTE_FREQ.D5,
        NOTE_FREQ.Bb4, NOTE_FREQ.Bb4, NOTE_FREQ.D6, NOTE_FREQ.A5, NOTE_FREQ.Ab5, NOTE_FREQ.G5, NOTE_FREQ.F5, NOTE_FREQ.G5,
        NOTE_FREQ.G4, NOTE_FREQ.G4, NOTE_FREQ.D6, NOTE_FREQ.A5, NOTE_FREQ.Ab5, NOTE_FREQ.G5, NOTE_FREQ.F5, NOTE_FREQ.D5,
        NOTE_FREQ.A4, NOTE_FREQ.Cs5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.A5, NOTE_FREQ.G5, NOTE_FREQ.E5, NOTE_FREQ.Cs5
      ],
      drums: ['kick', 'hat', 'snare', 'hat', 'kick', 'kick', 'snare', 'hat'],
      padGain: 0.096,
      padCutoff: 2100,
      fmRatio: 1.5,
      fmDepth: 85,
      leadWave: 'square'
    },
    stem_kondo_victory_fanfare: {
      id: 'stem_kondo_victory_fanfare',
      legacyId: 'victory_fanfare',
      inspiration: 'Koji Kondo / Nintendo — Celebratory Major9 Brass & Crystal Bell Fanfare',
      title: '6. Kondo Victory Fanfare — פנפרת ניצחון הרמונית בסיום עיגול ופרק',
      bpm: 124,
      stepsPerBar: 8,
      totalBars: 4,
      useRhodes: true,
      chords: [
        [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
        [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.F4],
        [NOTE_FREQ.Ab3, NOTE_FREQ.C4, NOTE_FREQ.Eb4, NOTE_FREQ.G4],
        [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4, NOTE_FREQ.D5]
      ],
      bass: [NOTE_FREQ.F2, NOTE_FREQ.G2, NOTE_FREQ.Ab2, NOTE_FREQ.C3],
      melody: [
        NOTE_FREQ.C5, NOTE_FREQ.F5, NOTE_FREQ.A5, NOTE_FREQ.C6, null, NOTE_FREQ.A5, NOTE_FREQ.C6, null,
        NOTE_FREQ.D5, NOTE_FREQ.G5, NOTE_FREQ.B5, NOTE_FREQ.D6, null, NOTE_FREQ.B5, NOTE_FREQ.D6, null,
        NOTE_FREQ.Eb5, NOTE_FREQ.Ab5, NOTE_FREQ.C6, NOTE_FREQ.Eb6, null, NOTE_FREQ.C6, NOTE_FREQ.Eb6, null,
        NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6, NOTE_FREQ.E6, NOTE_FREQ.G6, null, NOTE_FREQ.C7, null
      ],
      drums: ['kick', 'hat', 'snare', 'hat', 'kick', 'hat', 'snare', 'snare'],
      padGain: 0.10,
      padCutoff: 2300,
      fmRatio: 2.0,
      fmDepth: 50,
      leadWave: 'triangle'
    }
  };

  const THEME_ALIASES = {
    stem_lofi_rhodes_study: 'stem_lofi_rhodes_study',
    stem_minecraft_ambient_calm: 'stem_minecraft_ambient_calm',
    stem_celeste_spiral_progression: 'stem_celeste_spiral_progression',
    stem_ftl_kernel_lab: 'stem_ftl_kernel_lab',
    stem_undertale_boss_finale: 'stem_undertale_boss_finale',
    stem_kondo_victory_fanfare: 'stem_kondo_victory_fanfare',
    study_lofi: 'stem_lofi_rhodes_study',
    theme_study_calm: 'stem_lofi_rhodes_study',
    spiral_flow: 'stem_celeste_spiral_progression',
    theme_practice_flow: 'stem_celeste_spiral_progression',
    canvas_game_action: 'stem_ftl_kernel_lab',
    theme_splash_menu: 'stem_ftl_kernel_lab',
    boss_climax: 'stem_undertale_boss_finale',
    theme_boss_battle: 'stem_undertale_boss_finale',
    victory_fanfare: 'stem_kondo_victory_fanfare',
    theme_victory_fanfare: 'stem_kondo_victory_fanfare'
  };

  Object.keys(THEME_ALIASES).forEach(alias => {
    const target = THEME_ALIASES[alias];
    if (!THEMES[alias] && THEMES[target]) {
      THEMES[alias] = THEMES[target];
    }
  });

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
  // 6. 4-STEM SEQUENCER ENGINE WITH ADAPTIVE COMBO LAYER CROSSFADING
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

      // STEM 1: Pad / Fender Rhodes Chords
      if (stepInBar === 0 && settings.stemStates.pad_chords !== false) {
        const barDur = secondsPerStep * theme.stepsPerBar;
        const dynamicCutoff = theme.hasTensionLayer ? theme.padCutoff + bossTension * 1100 : theme.padCutoff;
        const padDest = stemBusGains.pad_chords || slot.busGain;
        if (theme.useRhodes) {
          playFenderRhodesChord(padDest, theme.chords[barIdx], t, barDur, theme.padGain, dynamicCutoff);
        } else {
          playAdditivePad(padDest, theme.chords[barIdx], t, barDur, theme.padGain, dynamicCutoff, 'lowpass');
        }
      }

      // STEM 2: Deep FM Bassline
      if (settings.stemStates.bassline !== false) {
        const bassDest = stemBusGains.bassline || slot.busGain;
        const bassNote = theme.bass[barIdx];
        if (stepInBar === 0 || stepInBar === 4) {
          playFMBass(bassDest, bassNote, t, secondsPerStep * 2.1, 0.22, theme.hasTensionLayer ? 58 : 32);
        } else if ((theme.hasTensionLayer || settings.comboStreak >= 4) && (stepInBar === 2 || stepInBar === 6)) {
          playFMBass(bassDest, bassNote * (bossTension > 0.5 ? 2 : 1), t, secondsPerStep * 1.05, 0.16, 48);
        }
      }

      // STEM 3: Melody / Adaptive Synthwave Arpeggio (escalates at Combo x2, x4, x6!)
      if (settings.stemStates.melody_arp !== false) {
        const melDest = stemBusGains.melody_arp || slot.busGain;
        const melNote = theme.melody[step];
        if (melNote) {
          const pluckCutoff = theme.hasTensionLayer ? 2400 + bossTension * 1600 : 2600;
          playFMLeadOrPluck(
            melDest,
            melNote,
            t,
            secondsPerStep * 1.35,
            0.13,
            pluckCutoff,
            theme.fmRatio || dspParams.fmModRatio,
            theme.fmDepth || dspParams.fmModDepth,
            theme.leadWave
          );
        }
        // Lena Raine / Celeste Combo Arpeggio Layer (activates smoothly when comboStreak >= 2)
        if (settings.comboStreak >= 2 || (theme.hasTensionLayer && bossTension >= 0.45)) {
          const chord = theme.chords[barIdx];
          const arpFreq = chord[stepInBar % chord.length] * (settings.comboStreak >= 6 ? 2.0 : 1.0);
          const arpGain = Math.min(0.11, 0.045 + settings.comboStreak * 0.01);
          playFMLeadOrPluck(melDest, arpFreq, t + secondsPerStep * 0.5, secondsPerStep * 0.55, arpGain, 3400, 3.0, 42, 'triangle');
        }
      }

      // STEM 4: Percussion (escalates at Combo x4 / x6 or Boss Tension)
      if (settings.stemStates.percussion !== false) {
        const percDest = stemBusGains.percussion || slot.busGain;
        const drum = theme.drums[stepInBar];
        if (drum) {
          const baseScale = theme.id === 'stem_lofi_rhodes_study' || theme.id === 'stem_minecraft_ambient_calm' ? 0.52 : 0.88;
          playPercussion(percDest, drum, t, baseScale);
        }
        if ((settings.comboStreak >= 4 || (theme.hasTensionLayer && bossTension > 0.3)) && stepInBar % 2 === 1) {
          playPercussion(percDest, 'hat', t + secondsPerStep * 0.5, 0.55);
        }
      }

      slot.stepIndex += 1;
      slot.nextStepTime += secondsPerStep;
    }
  }

  function stopSlot(slot, fadeSec = 0.8) {
    if (!slot || slot.stopped) return;
    slot.stopped = true;
    if (slot.timerId) {
      clearInterval(slot.timerId);
      activeTimers.delete(slot.timerId);
      slot.timerId = null;
    }
    if (ac && slot.busGain) {
      const now = ac.currentTime;
      slot.busGain.gain.cancelScheduledValues(now);
      slot.busGain.gain.setValueAtTime(slot.busGain.gain.value, now);
      slot.busGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      const tid = setTimeout(() => {
        activeTimers.delete(tid);
        try { slot.busGain.disconnect(); } catch (_) {}
      }, Math.ceil(fadeSec * 1000) + 100);
      activeTimers.add(tid);
    }
  }

  function playTheme(requestedId, crossfadeSec = 0.9) {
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
    activeTimers.add(slot.timerId);
    scheduleThemeStep(slot);

    activeSlot = slot;
    currentThemeId = themeId;
    OpenU.EventBus.emit('audio:theme_changed', {
      themeId,
      title: THEMES[themeId].title,
      bpm: THEMES[themeId].bpm,
      inspiration: THEMES[themeId].inspiration
    });
    return true;
  }

  function stopMusic(fadeSec = 0.4) {
    if (activeSlot) {
      stopSlot(activeSlot, fadeSec);
      activeSlot = null;
    }
    if (fadingSlot) {
      stopSlot(fadingSlot, 0.15);
      fadingSlot = null;
    }
    currentThemeId = null;
    OpenU.EventBus.emit('audio:theme_stopped', {});
  }

  function setStemEnabled(stemName, enabled) {
    if (!(stemName in settings.stemStates)) return false;
    settings.stemStates[stemName] = Boolean(enabled);
    saveSettings();
    applyVolumes();
    OpenU.EventBus.emit('audio:stem_toggled', { stem: stemName, enabled: settings.stemStates[stemName] });
    return settings.stemStates[stemName];
  }

  function setComboStreak(comboCount) {
    settings.comboStreak = Math.max(0, Number(comboCount) || 0);
    saveSettings();
    OpenU.EventBus.emit('audio:combo_updated', { comboStreak: settings.comboStreak });
    return settings.comboStreak;
  }

  function setBossTension(level) {
    bossTension = Math.min(1, Math.max(0, Number(level) || 0));
    OpenU.EventBus.emit('audio:tension_changed', { tension: bossTension });
  }

  // =========================================================================
  // 7. KOJI KONDO / NINTENDO & DUOLINGO HARMONIC SUCCESS CHIME SCALE
  // =========================================================================
  function playHarmonicComboChime(comboStep = 1) {
    if (settings.muted) return null;
    ensureAudioContext();
    if (!ac || !sfxMasterGain) return null;

    const clampedStep = Math.min(16, Math.max(1, Number(comboStep) || 1));
    setComboStreak(clampedStep);

    // Chromatic semitone climb (2^((step-1)/12)) anchored on C5 (523.25Hz) + Major 9th chord intervals
    const semitoneRatio = Math.pow(2, (clampedStep - 1) / 12);
    const rootFreq = Math.min(1567.98, 523.25 * semitoneRatio);
    const now = ac.currentTime;

    // Interval ratios for Major 9th Nintendo/Duolingo crystal chime: Root (1), Major 3rd (1.25), Perfect 5th (1.5), Major 7th (1.875), 9th (2.25)
    const intervals = clampedStep >= 4 ? [1.0, 1.25, 1.5, 1.875, 2.25] : [1.0, 1.25, 1.5, 2.0];
    intervals.forEach((mult, idx) => {
      const f = rootFreq * mult;
      const t = now + idx * 0.048;
      playFMLeadOrPluck(sfxMasterGain, f, t, 0.24 + idx * 0.04, 0.14, 4800, 3.0, 22, 'triangle');
    });

    vibrate('correct');
    const info = {
      comboStep: clampedStep,
      rootHz: Math.round(rootFreq * 10) / 10,
      chordNotesHz: intervals.map(m => Math.round(rootFreq * m))
    };
    OpenU.EventBus.emit('audio:combo_chime', info);
    return info;
  }

  // =========================================================================
  // 8. CHARACTER VOICE DIRECTOR (5 Personas: Web Speech BiDi TTS + Undertale/Celeste Voice Bleeps)
  // =========================================================================
  const CHARACTER_VOICE_PROFILES = {
    avital: {
      id: 'avital',
      nameHe: 'אביטל (בגובה העיניים)',
      roleHe: 'הסבר אינטואיטיבי וחם עם דוגמאות מהחיים',
      emoji: '👩‍🏫',
      color: '#ec4899',
      baseFreqMin: 520,
      baseFreqMax: 680,
      waveType: 'triangle',
      fmRatio: 2.0,
      fmDepth: 18,
      bleepDurationSec: 0.058,
      bleepIntervalMs: 62,
      ttsPitch: 1.14,
      ttsRate: 1.02
    },
    yair: {
      id: 'yair',
      nameHe: 'יאיר (פרקטי והנדסי)',
      roleHe: 'איך זה עובד בקוד, ב-xv6, ב-Linux ובדיבאג אמיתי',
      emoji: '👨‍💻',
      color: '#3b82f6',
      baseFreqMin: 260,
      baseFreqMax: 360,
      waveType: 'sawtooth',
      fmRatio: 1.5,
      fmDepth: 32,
      bleepDurationSec: 0.054,
      bleepIntervalMs: 58,
      ttsPitch: 0.98,
      ttsRate: 1.08
    },
    yossi: {
      id: 'yossi',
      nameHe: 'פרופ׳ יוסי (פורמלי למבחן)',
      roleHe: 'הגדרות מדויקות, משפטים ומוקשים בבחינות האו״פ',
      emoji: '🎓',
      color: '#8b5cf6',
      baseFreqMin: 160,
      baseFreqMax: 220,
      waveType: 'triangle',
      fmRatio: 1.0,
      fmDepth: 26,
      bleepDurationSec: 0.068,
      bleepIntervalMs: 74,
      ttsPitch: 0.84,
      ttsRate: 0.95
    },
    ai: {
      id: 'ai',
      nameHe: 'ה-AI (סינתזת Ring-Modulator)',
      roleHe: 'ניתוח מורכבות, מפות זיכרון והשוואות מהירות',
      emoji: '🤖',
      color: '#06b6d4',
      baseFreqMin: 380,
      baseFreqMax: 740,
      waveType: 'sine',
      fmRatio: 3.1415, // Inharmonic futuristic Ring-Modulator character timbre
      fmDepth: 95,
      bleepDurationSec: 0.048,
      bleepIntervalMs: 52,
      ttsPitch: 1.06,
      ttsRate: 1.12
    },
    dino: {
      id: 'dino',
      nameHe: 'דינו (טיפ זיכרון ושליפה)',
      roleHe: 'טריקים קצרים לזכירה מהירה לפני מבחן',
      emoji: '🦖',
      color: '#10b981',
      baseFreqMin: 440,
      baseFreqMax: 880,
      waveType: 'square',
      fmRatio: 2.0,
      fmDepth: 40,
      bleepDurationSec: 0.052,
      bleepIntervalMs: 55,
      ttsPitch: 1.26,
      ttsRate: 1.10
    }
  };

  let activeVoiceSession = null;

  /**
   * Smart BiDi Speech Tokenizer:
   * Splits mixed Hebrew-English text into tokens and classifies each word/phrase as 'he-IL' or 'en-US'
   * so English kernel terms (fork, waitpid, Page Fault, Inode, Deadlock, TLB, PSW, TRAP, MESI)
   * are pronounced accurately in English while Hebrew text is spoken in Hebrew.
   */
  function tokenizeBiDiSpeech(inputHtmlOrText) {
    const plain = String(inputHtmlOrText || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();

    if (!plain) return { plainText: '', words: [], segments: [] };

    const rawWords = plain.split(' ');
    const words = rawWords.map((w, idx) => {
      const hasHebrew = /[\u0590-\u05FF]/.test(w);
      const hasLatin = /[A-Za-z]/.test(w);
      const lang = (!hasHebrew && hasLatin) ? 'en-US' : 'he-IL';
      return {
        index: idx,
        word: w,
        lang,
        isTechnical: lang === 'en-US'
      };
    });

    // Group adjacent words of the same language into speech segments for smooth TTS switching
    const segments = [];
    words.forEach(item => {
      const last = segments[segments.length - 1];
      if (last && last.lang === item.lang) {
        last.words.push(item);
        last.text += ' ' + item.word;
      } else {
        segments.push({
          lang: item.lang,
          text: item.word,
          words: [item]
        });
      }
    });

    return { plainText: plain, words, segments };
  }

  /**
   * Play a single Undertale / Animal Crossing / Celeste style harmonic syllable bleep
   * tailored to the character persona and letter hash.
   */
  function playCharacterVoiceBleep(personaId = 'avital', charCode = 65) {
    if (settings.muted || !settings.voiceBleepsEnabled) return null;
    ensureAudioContext();
    if (!ac || !voiceMasterGain) return null;

    const profile = CHARACTER_VOICE_PROFILES[personaId] || CHARACTER_VOICE_PROFILES.avital;
    const norm = ((charCode * 37) % 100) / 100;
    const freq = profile.baseFreqMin + norm * (profile.baseFreqMax - profile.baseFreqMin);
    const now = ac.currentTime;
    const dur = profile.bleepDurationSec;

    const osc = ac.createOscillator();
    const mod = ac.createOscillator();
    const modG = ac.createGain();
    const filter = ac.createBiquadFilter();
    const env = ac.createGain();

    osc.type = profile.waveType;
    osc.frequency.setValueAtTime(freq * 0.92, now);
    osc.frequency.exponentialRampToValueAtTime(freq * (personaId === 'dino' ? 1.35 : 1.06), now + dur * 0.65);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(freq * profile.fmRatio, now);
    modG.gain.setValueAtTime(profile.fmDepth, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(personaId === 'yair' ? 1850 : 2800, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    mod.connect(modG);
    modG.connect(osc.frequency);
    osc.connect(filter);
    filter.connect(env);
    env.connect(voiceMasterGain);

    osc.start(now);
    mod.start(now);
    osc.stop(now + dur + 0.015);
    mod.stop(now + dur + 0.015);

    const lipOpen = 0.35 + norm * 0.65;
    OpenU.EventBus.emit('voice:lip_sync', { personaId, freq: Math.round(freq), mouthOpen: lipOpen });
    return { personaId, freq, mouthOpen: lipOpen };
  }

  function stopCharacterSpeech() {
    if (activeVoiceSession) {
      activeVoiceSession.cancelled = true;
      (activeVoiceSession.timers || []).forEach(tid => {
        clearTimeout(tid);
        activeTimers.delete(tid);
      });
      activeVoiceSession = null;
    }
    try {
      if (global.speechSynthesis && global.speechSynthesis.speaking) {
        global.speechSynthesis.cancel();
      }
    } catch (_) {}
    OpenU.EventBus.emit('voice:stopped', {});
    OpenU.EventBus.emit('voice:lip_sync', { personaId: settings.activePersona, freq: 0, mouthOpen: 0 });
  }

  /**
   * Speak text with a specific Character Persona:
   * - Highlights words in real time (Karaoke Word Highlighting) inside targetElement (if provided)
   * - Plays Undertale/Animal-Crossing harmonic voice bleeps synced to lip movement
   * - Uses Web Speech API SpeechSynthesis with automatic he-IL / en-US language switching
   */
  function speakCharacterText(personaId, textOrHtml, options = {}) {
    stopCharacterSpeech();
    const profile = CHARACTER_VOICE_PROFILES[personaId] || CHARACTER_VOICE_PROFILES.avital;
    settings.activePersona = profile.id;
    saveSettings();

    const tokenized = tokenizeBiDiSpeech(textOrHtml);
    if (!tokenized.words.length) return null;

    const session = {
      personaId: profile.id,
      cancelled: false,
      timers: [],
      tokenized
    };
    activeVoiceSession = session;

    // Optional target DOM container for live Karaoke Word Highlighting
    const karaokeContainer = options.karaokeElement || null;
    if (karaokeContainer && typeof document !== 'undefined') {
      karaokeContainer.innerHTML = tokenized.words
        .map(w => {
          const safeWord = w.word.replace(/</g, '&lt;').replace(/>/g, '&gt;');
          const dirAttr = w.lang === 'en-US' ? 'dir="ltr" style="unicode-bidi: isolate;"' : '';
          return `<span class="ou-karaoke-word" data-word-idx="${w.index}" ${dirAttr}>${safeWord}</span>`;
        })
        .join(' ');
    }

    OpenU.EventBus.emit('voice:started', {
      personaId: profile.id,
      profile,
      totalWords: tokenized.words.length
    });

    // Schedule synchronized Karaoke Word Highlighting + Harmonic Voice Bleeps
    const msPerWord = Math.round(215 / (profile.ttsRate || 1.0));
    tokenized.words.forEach((wObj, idx) => {
      const tid = setTimeout(() => {
        if (session.cancelled) return;
        activeTimers.delete(tid);

        // Highlight active karaoke word
        if (karaokeContainer) {
          const prev = karaokeContainer.querySelectorAll('.ou-karaoke-word.ou-karaoke-active');
          prev.forEach(el => el.classList.remove('ou-karaoke-active'));
          const curr = karaokeContainer.querySelector(`.ou-karaoke-word[data-word-idx="${idx}"]`);
          if (curr) curr.classList.add('ou-karaoke-active');
        }

        // Trigger harmonic character voice bleep + lip-sync
        const code = wObj.word.charCodeAt(0) || 65;
        playCharacterVoiceBleep(profile.id, code + idx * 7);

        if (typeof options.onWordBoundary === 'function') {
          options.onWordBoundary(wObj, idx, tokenized.words.length);
        }
        OpenU.EventBus.emit('voice:word_boundary', {
          personaId: profile.id,
          wordIndex: idx,
          word: wObj.word,
          lang: wObj.lang,
          totalWords: tokenized.words.length
        });
      }, idx * msPerWord);

      session.timers.push(tid);
      activeTimers.add(tid);
    });

    const endTid = setTimeout(() => {
      if (session.cancelled) return;
      activeTimers.delete(endTid);
      OpenU.EventBus.emit('voice:lip_sync', { personaId: profile.id, freq: 0, mouthOpen: 0 });
      OpenU.EventBus.emit('voice:finished', { personaId: profile.id });
      if (typeof options.onEnd === 'function') options.onEnd();
    }, tokenized.words.length * msPerWord + 140);
    session.timers.push(endTid);
    activeTimers.add(endTid);

    // Web Speech API SpeechSynthesis with BiDi language switching (he-IL vs en-US)
    if (settings.webSpeechEnabled && !settings.muted && global.speechSynthesis && typeof global.SpeechSynthesisUtterance === 'function') {
      try {
        const voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
        const heVoice = voices.find(v => /he|iw/i.test(v.lang)) || null;
        const enVoice = voices.find(v => /^en[-_](US|GB)/i.test(v.lang)) || null;

        tokenized.segments.slice(0, 12).forEach(seg => {
          const u = new global.SpeechSynthesisUtterance(seg.text);
          u.lang = seg.lang;
          if (seg.lang === 'he-IL' && heVoice) u.voice = heVoice;
          if (seg.lang === 'en-US' && enVoice) u.voice = enVoice;
          u.pitch = profile.ttsPitch;
          u.rate = profile.ttsRate;
          u.volume = settings.voiceVolume;
          global.speechSynthesis.speak(u);
        });
      } catch (_) {}
    }

    return session;
  }

  // =========================================================================
  // 9. 25 LIVE ALGORITHM SONIFICATION ENGINES (ALGORITHM_SONIFICATION_CATALOG)
  // =========================================================================
  const ALGORITHM_SONIFICATION_CATALOG = [
    { id: 'disk_fcfs', course: '20594', category: 'Disk I/O', title: '1. תזמון דיסק FCFS', desc: 'קפיצות תדר חדות לפי מרחק הצילינדרים בתור הכניסה (220Hz–880Hz)' },
    { id: 'disk_sstf', course: '20594', category: 'Disk I/O', title: '2. תזמון דיסק SSTF', desc: 'גלישת פורטמנטו חלקה לצילינדר הקרוב ביותר (Shortest Seek Time First)' },
    { id: 'disk_scan', course: '20594', category: 'Disk I/O', title: '3. אלגוריתם המעלית SCAN', desc: 'סריקת תדרים רציפה מקצה לקצה של הדיסק ובחזרה' },
    { id: 'disk_cscan', course: '20594', category: 'Disk I/O', title: '4. אלגוריתם C-SCAN', desc: 'עלייה מונוטונית בתדר וקפיצת Flyback מהירה לצילינדר 0' },
    { id: 'disk_look', course: '20594', category: 'Disk I/O', title: '5. אלגוריתם LOOK', desc: 'סריקה חכמה עד הבקשה האחרונה בכיוון הנוכחי ללא הגעה לקצה הפיזי' },
    { id: 'tlb_hit', course: '20594', category: 'Virtual Memory', title: '6. פגיעה במטמון TLB Hit', desc: 'פעמון קריסטל FM ב-1318Hz + 1975Hz (תרגום דף ב-0 גישות לדיסק)' },
    { id: 'page_fault', course: '20594', category: 'Virtual Memory', title: '7. החטאת דף Page Fault Trap', desc: 'בס FM עמוק ב-65Hz ורעש גישת דיסק בעת פסיקת החטאת דף' },
    { id: 'thrashing_alert', course: '20594', category: 'Virtual Memory', title: '8. התראת Thrashing', desc: 'סירנת דעיכה כרומטית כשסכום קבוצות העבודה עולה על הזיכרון הפיזי' },
    { id: 'mesi_modified', course: '20594', category: 'Cache Coherency', title: '9. פרוטוקול MESI [M - Modified]', desc: 'אקורד קווינטה FM חם במיקום הסטריאו של הליבה המחזיקה בשורה מלוכלכת' },
    { id: 'mesi_exclusive', course: '20594', category: 'Cache Coherency', title: '10. פרוטוקול MESI [E - Exclusive]', desc: 'טרצה מז׳ורית בהירה ונקייה לשורת מטמון בלעדית' },
    { id: 'mesi_shared', course: '20594', category: 'Cache Coherency', title: '11. פרוטוקול MESI [S - Shared]', desc: 'אקורד משולש Additive הרמוני לשורה המשותפת לקריאה במספר ליבות' },
    { id: 'mesi_invalid', course: '20594', category: 'Cache Coherency', title: '12. פרוטוקול MESI [I - Invalid]', desc: 'צניחת תדר חדה בעת פסילת שורת מטמון ב-Bus Snooping' },
    { id: 'page_repl_fifo', course: '20594', category: 'Page Replacement', title: '13. החלפת דפים FIFO (אנומליית בלדי)', desc: 'פינוי הדף הוותיק ביותר בתור והדגמת Belady Anomaly' },
    { id: 'page_repl_lru', course: '20594', category: 'Page Replacement', title: '14. החלפת דפים LRU', desc: 'מחסנית תדרים הרמונית המדרגת דפים לפי זמן השימוש האחרון' },
    { id: 'page_repl_clock', course: '20594', category: 'Page Replacement', title: '15. אלגוריתם השעון Clock (Second-Chance)', desc: 'נקישות מחוג השעון ואיפוס סיבית הייחוס R=1 ל-R=0' },
    { id: 'page_repl_opt', course: '20594', category: 'Page Replacement', title: '16. החלפת דפים אופטימלית OPT', desc: 'הרמוניה מינימלית המפנה את הדף שהשימוש הבא בו הוא הרחוק ביותר בעתיד' },
    { id: 'cpu_rr_quantum', course: '20594', category: 'CPU Scheduling', title: '17. תזמון Round-Robin (Quantum)', desc: 'תקתוק קוונטום זמן ופסיקת שעון להחלפת הקשר בין תהליכונים' },
    { id: 'cpu_mlfq_boost', course: '20594', category: 'CPU Scheduling', title: '18. תזמון MLFQ & Priority Boost', desc: 'ירידת תורי עדיפות לתהליכונים חישוביים והקפצת Priority Boost למניעת הרעבה' },
    { id: 'sync_mutex_lock', course: '20594', category: 'Synchronization', title: '19. נעילת Mutex והמתנה בתור שינה', desc: 'נקישת נעילה אטומית ומעבר תהליכון למצב Blocked ללא בזבוז CPU' },
    { id: 'sync_spinlock_tas', course: '20594', category: 'Synchronization', title: '20. המתנה פעילה ב-Spinlock (Test-And-Set)', desc: 'רטט תדר מהיר הממחיש Busy-Waiting על ליבה מרובת מעבדים' },
    { id: 'deadlock_banker_safe', course: '20594', category: 'Deadlocks', title: '21. אלגוריתם הבנקאי — סדרה בטוחה (Safe)', desc: 'סולם פנטטוני עולה לכל תהליך שמסיים ומשחרר את משאביו בבטחה' },
    { id: 'deadlock_cycle_detected', course: '20594', category: 'Deadlocks', title: '22. זיהוי מעגל Deadlock בגרף הקצאה', desc: 'מרווח טריטון דיסוננטי מתריע בעת זיהוי מעגל המתנה הדדית (Circular Wait)' },
    { id: 'syscall_fork_clone', course: '20594', category: 'System Calls', title: '23. קריאת מערכת fork() ופיצול אב/בן', desc: 'פיצול תדר בסטריאו (אב בצד שמאל עם PID>0, בן בצד ימין עם 0) ו-Copy-on-Write' },
    { id: 'fs_inode_indirect', course: '20594', category: 'File Systems', title: '24. פענוח מצביעי Inode (Direct/Indirect)', desc: 'סדרת נקישות מדורגת למצביעים ישירים, עקיף יחיד, כפול ומשולש ב-ext2/xv6' },
    { id: 'ai_simulated_annealing', course: '20551', category: 'AI Search', title: '25. התכנסות Simulated Annealing', desc: 'קפיצות תדר אקראיות בטמפרטורה גבוהה המתכנסות לצליל יציב עם קירור T(t)' }
  ];

  let lastDiskFreq = 330;

  function sonifyAlgorithmStep(algoType, value = 0.5, meta = {}) {
    if (settings.muted) return null;
    ensureAudioContext();
    if (!ac || !sonificationGain) return null;

    const now = ac.currentTime;
    let freq = 440;
    let label = algoType;
    let description = '';

    // Group 1: Disk Arm Scheduling (1..5)
    if (['disk_fcfs', 'disk_sstf', 'disk_scan', 'disk_cscan', 'disk_look', 'disk_seek'].includes(algoType)) {
      const maxCyl = meta.maxCylinder || 199;
      const cyl = Math.min(maxCyl, Math.max(0, Number(value) || 0));
      const norm = cyl / maxCyl;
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

      osc.type = algoType === 'disk_fcfs' ? 'sawtooth' : (algoType === 'disk_cscan' ? 'square' : 'triangle');
      osc.frequency.setValueAtTime(prevFreq, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + dur * 0.75);

      mod.type = 'sine';
      mod.frequency.setValueAtTime(freq * 2.0, now);
      modG.gain.setValueAtTime(algoType === 'disk_fcfs' ? 42 : 18, now);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(Math.min(4800, freq * 2.4), now);
      filter.Q.value = 1.4;

      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.18, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      mod.connect(modG);
      modG.connect(osc.frequency);
      osc.connect(filter);
      filter.connect(env);
      env.connect(sonificationGain);

      osc.start(now);
      mod.start(now);
      osc.stop(now + dur + 0.02);
      mod.stop(now + dur + 0.02);

      vibrate(seekDist > 60 ? 'medium' : 'tap');
      label = `${algoType.toUpperCase()} • Cyl #${Math.round(cyl)}`;
      description = `צילינדר ${Math.round(cyl)} ← תדר ${Math.round(freq)}Hz (מרחק חיפוש: ${Math.round(seekDist)})`;
    }
    // Group 2: Virtual Memory & Page Replacement
    else if (algoType === 'tlb_hit') {
      freq = 1318.51;
      playFMLeadOrPluck(sonificationGain, 1318.51, now, 0.08, 0.16, 4800, 3.0, 22);
      playFMLeadOrPluck(sonificationGain, 1975.53, now + 0.028, 0.095, 0.13, 5400, 2.0, 15);
      vibrate('tap');
      label = `TLB Hit (Page #${meta.pageNum ?? value})`;
      description = `פגיעה במטמון ה-TLB! פעמון קריסטל (${Math.round(freq)}Hz, 0 גישות לדיסק)`;
    }
    else if (algoType === 'page_fault') {
      freq = 65.41;
      playFMBass(sonificationGain, 98.0, now, 0.22, 0.28, 80);
      playFMBass(sonificationGain, 55.0, now + 0.05, 0.25, 0.26, 65);
      vibrate('boss_hit');
      label = `Page Fault! (Page #${meta.pageNum ?? value})`;
      description = `החטאת דף (Page Fault Trap)! בס כבד (${Math.round(freq)}Hz) של גישת I/O לדיסק`;
    }
    else if (algoType === 'thrashing' || algoType === 'thrashing_alert') {
      freq = 155.56;
      [196.0, 185.0, 174.61, 155.56].forEach((f, idx) => {
        playFMLeadOrPluck(sonificationGain, f, now + idx * 0.065, 0.09, 0.17, 1300, 1.414, 105, 'sawtooth');
      });
      vibrate('wrong');
      label = 'Thrashing Alert!';
      description = 'התראת Thrashing! סכום קבוצות העבודה עולה על הזיכרון הפיזי — קריסת תפוקת ה-CPU';
    }
    // Group 3: MESI Cache Coherency
    else if (algoType === 'mesi' || algoType.startsWith('mesi_')) {
      const stateMap = { mesi_modified: 'M', mesi_exclusive: 'E', mesi_shared: 'S', mesi_invalid: 'I' };
      const state = stateMap[algoType] || String(meta.state || value || 'S').toUpperCase();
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
        freq = 440.0;
        playFMLeadOrPluck(panNode, 440.0, now, 0.15, 0.16, 2900, 1.5, 75);
        playFMLeadOrPluck(panNode, 659.25, now + 0.04, 0.17, 0.14, 3100, 1.5, 65);
        description = `Core ${coreId} [M - Modified]: שורת מטמון מלוכלכת ובלעדית (Pan=${panVal})`;
      } else if (state === 'E') {
        freq = 523.25;
        playFMLeadOrPluck(panNode, 523.25, now, 0.14, 0.15, 3600, 2.0, 30);
        playFMLeadOrPluck(panNode, 659.25, now + 0.03, 0.14, 0.13, 3800, 2.0, 25);
        description = `Core ${coreId} [E - Exclusive]: שורה נקייה ובלעדית לליבה ${coreId}`;
      } else if (state === 'S') {
        freq = 587.33;
        playAdditivePad(panNode, [392.0, 493.88, 587.33], now, 0.18, 0.14, 2800, 'lowpass');
        description = `Core ${coreId} [S - Shared]: שורת מטמון משותפת לקריאה במספר ליבות`;
      } else {
        freq = 196.0;
        playFMLeadOrPluck(panNode, 392.0, now, 0.07, 0.14, 1500, 2.5, 90);
        playFMLeadOrPluck(panNode, 196.0, now + 0.06, 0.12, 0.15, 900, 2.5, 95);
        description = `Core ${coreId} [I - Invalid]: פסילת שורת מטמון בעקבות Bus Snooping!`;
      }
      vibrate('tap');
      label = `Core ${coreId} • MESI [${state}]`;
    }
    // Group 4: Deadlock Banker & RAG Cycle
    else if (algoType === 'deadlock_banker_safe') {
      const stepIdx = Math.min(9, Math.max(0, Number(meta.stepIndex ?? 2)));
      freq = PENTATONIC_COMBO[stepIdx];
      playFMLeadOrPluck(sonificationGain, freq, now, 0.15, 0.15, 3400, 2.0, 30, 'triangle');
      playFMLeadOrPluck(sonificationGain, freq * 1.25, now + 0.05, 0.18, 0.13, 3600, 2.0, 24, 'sine');
      vibrate('tap');
      label = `Banker Safe Step #${stepIdx + 1}`;
      description = `אלגוריתם הבנקאי: תהליך P${stepIdx} משלים ריצה ומשחרר משאבים בסדרה בטוחה (${Math.round(freq)}Hz)`;
    }
    else if (algoType === 'deadlock_cycle_detected') {
      freq = 369.99; // F#4 tritone against C4 (261.63Hz)
      playFMLeadOrPluck(sonificationGain, 261.63, now, 0.24, 0.16, 1900, 1.414, 95, 'sawtooth');
      playFMLeadOrPluck(sonificationGain, 369.99, now + 0.02, 0.24, 0.16, 1900, 1.414, 95, 'sawtooth');
      vibrate('wrong');
      label = 'Deadlock Cycle (RAG)!';
      description = 'זיהוי מעגל קיפאון (Deadlock) בגרף הקצאת המשאבים — מרווח טריטון דיסוננטי!';
    }
    // Group 5: Fork / Clone Stereo Split
    else if (algoType === 'syscall_fork_clone') {
      freq = 523.25;
      playFMLeadOrPluck(sonificationGain, 440.0, now, 0.14, 0.14, 3000, 2.0, 35, 'triangle');
      playFMLeadOrPluck(sonificationGain, 659.25, now + 0.045, 0.16, 0.14, 3400, 2.0, 35, 'triangle');
      vibrate('tap');
      label = 'fork() -> Parent & Child';
      description = 'קריאת מערכת fork(): פיצול הרמוני לתהליך אב (440Hz) ותהליך בן (659Hz) עם Copy-on-Write';
    }
    // Remaining 25 catalog algorithms (Page Replacement, CPU RR/MLFQ, Mutex/Spinlock, Inode, Simulated Annealing)
    else {
      const catIdx = ALGORITHM_SONIFICATION_CATALOG.findIndex(item => item.id === algoType);
      const norm = catIdx >= 0 ? ((catIdx % 12) / 12) : Math.min(1, Math.max(0, Number(value) || 0.5));
      freq = 240 * Math.pow(2, norm * 2);
      const wave = algoType.includes('spinlock') ? 'square' : (algoType.includes('clock') ? 'sine' : 'triangle');
      playFMLeadOrPluck(sonificationGain, freq, now, 0.12, 0.15, 2900, 2.0, 42, wave);
      playFMLeadOrPluck(sonificationGain, freq * 1.25, now + 0.04, 0.12, 0.11, 3100, 2.0, 30, 'sine');
      vibrate('tap');
      const catItem = ALGORITHM_SONIFICATION_CATALOG[catIdx];
      label = catItem ? catItem.title : `${algoType} (${norm.toFixed(2)})`;
      description = catItem ? `${catItem.desc} (${Math.round(freq)}Hz)` : `צעד אלגוריתמי בתדר ${Math.round(freq)}Hz`;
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

  /**
   * Play a multi-step animated sequence for any of the 25 algorithms
   */
  function playAlgorithmSequence(algoType, onStepCallback) {
    ensureAudioContext();
    const steps = [0.18, 0.42, 0.68, 0.35, 0.84, 0.62];
    steps.forEach((val, idx) => {
      const tid = setTimeout(() => {
        activeTimers.delete(tid);
        const res = sonifyAlgorithmStep(algoType, val * 199, {
          stepIndex: idx,
          maxCylinder: 199,
          pageNum: (idx + 1) * 4,
          coreId: idx % 4
        });
        if (typeof onStepCallback === 'function' && res) onStepCallback(res, idx, steps.length);
      }, idx * 170);
      activeTimers.add(tid);
    });
  }

  // =========================================================================
  // 10. LIVE 60FPS FFT SPECTRUM & WAVEFORM OSCILLOSCOPE ON #ffffff BACKGROUND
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
      cEl.width = options.width || 680;
      cEl.height = options.height || 200;
      cEl.style.width = '100%';
      cEl.style.height = (options.height || 200) + 'px';
      cEl.style.backgroundColor = '#ffffff';
      cEl.style.color = '#0f172a';
      cEl.style.borderRadius = '14px';
      cEl.style.border = '1.5px solid #cbd5e1';
      canvas.innerHTML = '';
      canvas.appendChild(cEl);
      canvas = cEl;
    } else {
      canvas.style.backgroundColor = '#ffffff';
      canvas.style.color = '#0f172a';
    }

    const ctx2d = canvas.getContext('2d');
    let animId = null;
    let running = true;
    let mode = options.mode || 'combined';
    let syntheticPhase = 0;

    function renderFrame() {
      if (!running) return;
      animId = requestAnimationFrame(renderFrame);

      const w = canvas.width;
      const h = canvas.height;
      syntheticPhase += 0.06;

      // Strictly #ffffff White Surface (Gate 7)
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

      let peakHz = 440;
      if (analyser && ac && ac.state === 'running') {
        const timeData = new Uint8Array(analyser.fftSize);
        const freqData = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteTimeDomainData(timeData);
        analyser.getByteFrequencyData(freqData);

        if (mode === 'combined' || mode === 'fft') {
          const binsToShow = Math.min(72, freqData.length);
          const barW = w / binsToShow;
          for (let i = 0; i < binsToShow; i++) {
            const val = freqData[i] / 255.0;
            const barH = Math.max(4, val * (h * 0.74));
            const x = i * barW;
            const y = h - barH;
            ctx2d.fillStyle = i % 2 === 0 ? 'rgba(79, 70, 229, 0.55)' : 'rgba(14, 165, 233, 0.45)';
            ctx2d.fillRect(x + 1, y, Math.max(2, barW - 2), barH);
          }
        }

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

        let maxBin = 0;
        let maxVal = 0;
        for (let i = 1; i < freqData.length; i++) {
          if (freqData[i] > maxVal) {
            maxVal = freqData[i];
            maxBin = i;
          }
        }
        peakHz = maxVal > 6 ? Math.round((maxBin * ac.sampleRate) / analyser.fftSize) : 432;
      } else {
        // Live mathematical preview wave when waiting for first user tap
        const bars = 48;
        const barW = w / bars;
        for (let i = 0; i < bars; i++) {
          const v = 0.22 + 0.18 * Math.sin(syntheticPhase + i * 0.24) + 0.08 * Math.cos(syntheticPhase * 1.7 - i * 0.15);
          const barH = Math.max(6, v * h * 0.65);
          ctx2d.fillStyle = 'rgba(79, 70, 229, 0.28)';
          ctx2d.fillRect(i * barW + 1, h - barH, Math.max(2, barW - 2), barH);
        }
        ctx2d.lineWidth = 2.2;
        ctx2d.strokeStyle = '#059669';
        ctx2d.beginPath();
        for (let x = 0; x < w; x += 4) {
          const y = h / 2 + Math.sin(x * 0.03 + syntheticPhase) * 24 + Math.sin(x * 0.07 - syntheticPhase * 1.4) * 10;
          if (x === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      }

      if (sonificationHistory.length > 1) {
        ctx2d.strokeStyle = '#d97706';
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

      ctx2d.fillStyle = '#0f172a';
      ctx2d.font = 'bold 11px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(`60FPS FFT Oscilloscope (#ffffff) | Peak: ${peakHz}Hz | Filter: ${dspParams.filterType} ${dspParams.filterCutoff}Hz`, 10, 16);
    }

    renderFrame();

    const handle = {
      canvas,
      setMode(m) { mode = m; },
      stop() {
        running = false;
        if (animId) cancelAnimationFrame(animId);
        activeVisualizers.delete(handle);
      }
    };
    activeVisualizers.add(handle);
    return handle;
  }

  // =========================================================================
  // 11. SFX LIBRARY, CAPACITOR HAPTICS & RESOURCE CLEANUP (QA GATE 9)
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
        break;
      case 'toggle': {
        const on = param !== false && param !== 0;
        sfxOsc(on ? 480 : 620, on ? 720 : 420, 0.065, 'triangle', 0.11, 0, false);
        break;
      }
      case 'card_flip':
        sfxOsc(440, 660, 0.09, 'sine', 0.09, 0.01, true);
        break;
      case 'correct':
        playHarmonicComboChime(Number(param) || (settings.comboStreak + 1));
        break;
      case 'wrong':
        setComboStreak(0);
        sfxOsc(246.94, 220.0, 0.16, 'sine', 0.14, 0, true);
        sfxOsc(196.0, 174.61, 0.24, 'triangle', 0.12, 0.11, true);
        break;
      case 'hint':
        sfxOsc(659.25, 659.25, 0.14, 'sine', 0.11, 0, true);
        sfxOsc(987.77, 987.77, 0.22, 'sine', 0.12, 0.08, true);
        break;
      case 'unlock':
      case 'chest_open':
      case 'level_up':
      case 'chapter_complete':
      case 'boss_defeated':
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
          sfxOsc(f, f, 0.26, 'triangle', 0.14, i * 0.065, true)
        );
        break;
      case 'boss_hit':
        sfxOsc(155, 55, 0.20, 'triangle', 0.22, 0, true);
        break;
      default:
        sfxOsc(520, 520, 0.06, 'sine', 0.08, 0, false);
    }
    OpenU.EventBus.emit('audio:sfx_played', { sfx: sfxName, param });
  }

  function vibrate(pattern = 'light') {
    if (!settings.hapticsEnabled) return false;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern === 'wrong' ? [35, 40, 35] : 14);
        return true;
      }
    } catch (_) {}
    return false;
  }

  function cleanupCircleResources() {
    stopCharacterSpeech();
    stopMusic(0.15);
    if (labDrone) {
      try { labDrone.carrier.stop(); labDrone.modulator.stop(); } catch (_) {}
      labDrone = null;
    }
    Array.from(activeVisualizers).forEach(v => {
      try { v.stop(); } catch (_) {}
    });
    activeVisualizers.clear();
    Array.from(activeTimers).forEach(tid => {
      clearTimeout(tid);
      clearInterval(tid);
    });
    activeTimers.clear();
    OpenU.EventBus.emit('audio:resources_cleaned', { timestamp: Date.now() });
    return true;
  }

  // =========================================================================
  // 12. SUBCHAPTER CIRCLE SCHEMA V5 NORMALIZED CURRICULUM DATASET (SubchapterCircleSchemaV5)
  // =========================================================================
  const SUBCHAPTER_CIRCLES_V5 = [
    {
      subchapterId: '1.1',
      chapterNumber: 1,
      circleIndexInChapter: 1,
      title: '1.1 תפקיד מערכת ההפעלה: מכונה מורחבת (Extended Machine) ומנהל משאבים (Resource Manager)',
      unlockedByDefault: true,
      freeJumpEnabled: true,
      simId: 'sim_1_1',
      calculatorId: 'calc_1_1',
      circleBadgeSvgId: 'badge_1_1',
      recommendedStem: 'stem_lofi_rhodes_study',
      recommendedSonification: 'syscall_fork_clone',
      beats: [
        {
          beatId: 'beat_1_1_1',
          id: '1.1_b1',
          subchapterId: '1.1',
          chapterNumber: 1,
          beatIndex: 1,
          totalBeatsInSubchapter: 2,
          title: 'מערכת ההפעלה כמכונה מורחבת (Top-Down) לעומת מנהל משאבים (Bottom-Up)',
          estimatedReadSeconds: 70,
          readingTimeBadge: '⏱️ 70 שניות קריאה',
          simStepIndex: 0,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">תחשבו על מערכת ההפעלה כמו על שף ראשי ומלצר במסעדה עמוסה: מול הסועד (תוכנית המשתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>) היא מציגה תפריט פשוט ונקי של קריאות מערכת כמו <span dir="ltr" style="unicode-bidi: isolate;">read()</span> או <span dir="ltr" style="unicode-bidi: isolate;">write()</span> בלי שהמתכנת יצטרך להזיז מנועי דיסק או ראשי קריאה בעצמו — זו גישת <strong>המכונה המורחבת (<span dir="ltr" style="unicode-bidi: isolate;">Extended Machine</span>)</strong>. במקביל, בתוך המטבח (מול החומרה ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>), היא מחלקת בהוגנות את זמן המעבד, הזיכרון והדיסק בין עשרות תהליכים ותהליכונים הרצים יחד — וזו גישת <strong>מנהל המשאבים (<span dir="ltr" style="unicode-bidi: isolate;">Resource Manager</span>)</strong>.</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">בקוד מערכות אמיתי ב-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span> וב-<span dir="ltr" style="unicode-bidi: isolate;">Linux</span>, תוכנית שקוראת ל-<span dir="ltr" style="unicode-bidi: isolate;">open("file.txt", O_RDONLY)</span> לא מדברת ישירות עם בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">NVMe</span>. היא מפעילה הוראת <span dir="ltr" style="unicode-bidi: isolate;">TRAP / syscall</span> שמעבירה את המעבד ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>. שם הקרנל בודק הרשאות, מתרגם את הנתיב ל-<span dir="ltr" style="unicode-bidi: isolate;">Inode</span>, ומשתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">Multiplexing</span> בממד הזמן (כמו תזמון מעבד בין תהליכונים) ובממד המקום (כמו חלוקת מסגרות <span dir="ltr" style="unicode-bidi: isolate;">RAM</span> ודפי דיסק) כדי שאף תהליך לא ידרוס זיכרון של תהליך אחר.</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">בהגדרה הפורמלית של טננבאום לקורס <span dir="ltr" style="unicode-bidi: isolate;">20594</span>: מערכת ההפעלה מממשת שני תפקידים משלימים. בגישת <span dir="ltr" style="unicode-bidi: isolate;">Top-Down</span> היא מספקת הפשטה (<span dir="ltr" style="unicode-bidi: isolate;">Abstraction</span>) של משאבי החומרה הגולמיים לממשק קריאות מערכת סדור (<span dir="ltr" style="unicode-bidi: isolate;">System Calls</span>). בגישת <span dir="ltr" style="unicode-bidi: isolate;">Bottom-Up</span> היא מבצעת ריבוב (<span dir="ltr" style="unicode-bidi: isolate;">Multiplexing</span>) בשני ממדים: <strong>ריבוב בממד הזמן (<span dir="ltr" style="unicode-bidi: isolate;">Time Multiplexing</span>)</strong> שבו תהליכים ותהליכונים חולקים את ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> לסירוגין, ו<strong>ריבוב בממד המקום (<span dir="ltr" style="unicode-bidi: isolate;">Space Multiplexing</span>)</strong> שבו הזיכרון הפיזי והדיסק מחולקים במקביל בין מספר תהליכים פעילים.</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: Top-Down = הפשטה נוחה למתכנת (קבצים ותהליכונים במקום אוגרי בקר); Bottom-Up = ריבוב משאבים בממד הזמן (CPU) ובממד המקום (RAM ודיסק)!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">תחשבו על מערכת ההפעלה כמו על שף ראשי ומלצר במסעדה עמוסה: מול הסועד (תוכנית המשתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>) היא מציגה תפריט פשוט ונקי של קריאות מערכת כמו <span dir="ltr" style="unicode-bidi: isolate;">read()</span> או <span dir="ltr" style="unicode-bidi: isolate;">write()</span> בלי שהמתכנת יצטרך להזיז מנועי דיסק או ראשי קריאה בעצמו — זו גישת <strong>המכונה המורחבת (<span dir="ltr" style="unicode-bidi: isolate;">Extended Machine</span>)</strong>. במקביל, בתוך המטבח (מול החומרה ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>), היא מחלקת בהוגנות את זמן המעבד, הזיכרון והדיסק בין עשרות תהליכים ותהליכונים הרצים יחד — וזו גישת <strong>מנהל המשאבים (<span dir="ltr" style="unicode-bidi: isolate;">Resource Manager</span>)</strong>.</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">בקוד מערכות אמיתי ב-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span> וב-<span dir="ltr" style="unicode-bidi: isolate;">Linux</span>, תוכנית שקוראת ל-<span dir="ltr" style="unicode-bidi: isolate;">open("file.txt", O_RDONLY)</span> לא מדברת ישירות עם בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">NVMe</span>. היא מפעילה הוראת <span dir="ltr" style="unicode-bidi: isolate;">TRAP / syscall</span> שמעבירה את המעבד ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>. שם הקרנל בודק הרשאות, מתרגם את הנתיב ל-<span dir="ltr" style="unicode-bidi: isolate;">Inode</span>, ומשתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">Multiplexing</span> בממד הזמן (כמו תזמון מעבד בין תהליכונים) ובממד המקום (כמו חלוקת מסגרות <span dir="ltr" style="unicode-bidi: isolate;">RAM</span> ודפי דיסק) כדי שאף תהליך לא ידרוס זיכרון של תהליך אחר.</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">בהגדרה הפורמלית של טננבאום לקורס <span dir="ltr" style="unicode-bidi: isolate;">20594</span>: מערכת ההפעלה מממשת שני תפקידים משלימים. בגישת <span dir="ltr" style="unicode-bidi: isolate;">Top-Down</span> היא מספקת הפשטה (<span dir="ltr" style="unicode-bidi: isolate;">Abstraction</span>) של משאבי החומרה הגולמיים לממשק קריאות מערכת סדור (<span dir="ltr" style="unicode-bidi: isolate;">System Calls</span>). בגישת <span dir="ltr" style="unicode-bidi: isolate;">Bottom-Up</span> היא מבצעת ריבוב (<span dir="ltr" style="unicode-bidi: isolate;">Multiplexing</span>) בשני ממדים: <strong>ריבוב בממד הזמן (<span dir="ltr" style="unicode-bidi: isolate;">Time Multiplexing</span>)</strong> שבו תהליכים ותהליכונים חולקים את ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> לסירוגין, ו<strong>ריבוב בממד המקום (<span dir="ltr" style="unicode-bidi: isolate;">Space Multiplexing</span>)</strong> שבו הזיכרון הפיזי והדיסק מחולקים במקביל בין מספר תהליכים פעילים.</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: Top-Down = הפשטה נוחה למתכנת (קבצים ותהליכונים במקום אוגרי בקר); Bottom-Up = ריבוב משאבים בממד הזמן (CPU) ובממד המקום (RAM ודיסק)!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את שני ממדי הריבוב של מנהל המשאבים בקרנל:',
            template: 'הקצאת מעבד לתהליכונים לסירוגין היא [___], ואילו חלוקת מסגרות ה-RAM בין תהליכים במקביל היא [___].',
            tokens: ['Time Multiplexing', 'Space Multiplexing', 'DMA Polling', 'User Mode'],
            correctAnswer: ['Time Multiplexing', 'Space Multiplexing']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_1_1_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'איזו מהדוגמאות הבאות מייצגת באופן המדויק ביותר ריבוב בממד המקום (<span dir="ltr" style="unicode-bidi: isolate;">Space Multiplexing</span>) על ידי מערכת ההפעלה?',
              options: [
                { id: 'a', text: 'הקצאת המעבד (<span dir="ltr" style="unicode-bidi: isolate;">CPU</span>) לתהליכון א׳ למשך קוונטום של <span dir="ltr" style="unicode-bidi: isolate;">10ms</span> ואז החלפת הקשר לתהליכון ב׳.', isCorrect: false, explanation: 'חלוקת המעבד לפי פרקי זמן עוקבים היא ריבוב בממד הזמן (<span dir="ltr" style="unicode-bidi: isolate;">Time Multiplexing</span>), שכן רק תהליכון אחד רץ על ליבה נתונה בכל רגע.' },
                { id: 'b', text: 'חלוקת הזיכרון הפיזי (<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>) למסגרות דפים (<span dir="ltr" style="unicode-bidi: isolate;">Page Frames</span>) כך שמספר תהליכים שוהים בזיכרון בו-זמנית כל אחד באזור מבודד.', isCorrect: true, explanation: 'מדויק! בריבוב בממד המקום (<span dir="ltr" style="unicode-bidi: isolate;">Space Multiplexing</span>) משאב קיבולת כמו <span dir="ltr" style="unicode-bidi: isolate;">RAM</span> או שטח דיסק מחולק לתתי-יחידות המוקצות למספר תהליכים במקביל.' },
                { id: 'c', text: 'תור הדפסה שבו עבודות נשלחות למדפסת אחת זו אחר זו לפי סדר הגעתן (<span dir="ltr" style="unicode-bidi: isolate;">FCFS</span>).', isCorrect: false, explanation: 'שיתוף מדפסת יחידה בין מספר עבודות בטור לאורך הזמן הוא ריבוב בממד הזמן (<span dir="ltr" style="unicode-bidi: isolate;">Time Multiplexing</span>).' },
                { id: 'd', text: 'קריאה לפונקציית ספרייה <span dir="ltr" style="unicode-bidi: isolate;">strlen()</span> הרצה כולה ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> ללא התערבות הקרנל.', isCorrect: false, explanation: 'פונקציה טהורה במרחב המשתמש אינה מבצעת ריבוב משאבי מערכת כלל.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_1_1_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'מדוע מתכנת אפליקציה יעדיף להשתמש בהפשטת קובץ (<span dir="ltr" style="unicode-bidi: isolate;">File Abstraction</span>) של המכונה המורחבת במקום לתכנת ישירות את אוגרי בקר הדיסק?',
              options: [
                { id: 'a', text: 'מכיוון שהקרנל אוסר על גישה ישירה לרגיסטרים של התקני <span dir="ltr" style="unicode-bidi: isolate;">I/O</span> מ-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>, וההפשטה מסתירה פרטי תזמון, סקטורים וטיפול בשגיאות חומרה.', isCorrect: true, explanation: 'נכון מאוד! המכונה המורחבת מספקת ממשק אחיד ובטוח של קריאות מערכת ומונעת מתהליכי משתמש להשחית נתונים של תהליכים אחרים על הדיסק.' },
                { id: 'b', text: 'מכיוון שקריאת מערכת תמיד רצה ב-0 מחזורי שעון ללא החלפת מצב מעבד.', isCorrect: false, explanation: 'קריאת מערכת כרוכה בהוראת <span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> ומעבר ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>, ולכן יש לה תקורה מסוימת.' },
                { id: 'c', text: 'מכיוון שבקרי דיסק מודרניים אינם תומכים כלל ב-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span>.', isCorrect: false, explanation: 'בקרי דיסק מודרניים מבוססים על <span dir="ltr" style="unicode-bidi: isolate;">DMA</span> להעברת בלוקים ישירות לזיכרון.' },
                { id: 'd', text: 'מכיוון שרק ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> ניתן לעדכן את אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span>.', isCorrect: false, explanation: 'שינוי סיביות הבקרה באוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> הוא פעולה חסויה המותרת אך ורק ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>.' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_1_1_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'מערכת הפעלה מריצה 8 תהליכים שכל אחד מהם צורך <span dir="ltr" style="unicode-bidi: isolate;">512MB</span> בזיכרון של <span dir="ltr" style="unicode-bidi: isolate;">4GB RAM</span>. מדוע העדפת ריבוב בממד המקום (<span dir="ltr" style="unicode-bidi: isolate;">Space Multiplexing</span>) על פני החלפת תהליך שלם לדיסק (<span dir="ltr" style="unicode-bidi: isolate;">Full Process Swapping</span>) בכל קוונטום משפרת דרמטית את ביצועי המערכת?',
              options: [
                { id: 'a', text: 'שמירת מספר תהליכים בזיכרון הפיזי במקביל מונעת העתקה של מאות מגה-בייטים לדיסק האיטי בכל החלפת הקשר (<span dir="ltr" style="unicode-bidi: isolate;">Context Switch</span>), ומאפשרת למעבד לעבור לתהליכון מוכן אחר בזמן שתהליך ממתין ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span>.', isCorrect: true, explanation: 'מדויק! גישה לדיסק איטית בסדרי גודל מה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>; שילוב ריבוב מקום ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> עם ריבוב זמן ב-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> הוא הבסיס ל-<span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span> יעיל.' },
                { id: 'b', text: 'מכיוון שריבוב בממד המקום מבטל את הצורך בטבלאות דפים וב-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span>.', isCorrect: false, explanation: 'להפך, ריבוב מקום בטוח דורש <span dir="ltr" style="unicode-bidi: isolate;">MMU</span> וטבלאות דפים להגנה ולתרגום כתובות.' },
                { id: 'c', text: 'מכיוון שכל תהליך מקבל מעבד פיזי ייעודי משלו ללא פסיקות שעון.', isCorrect: false, explanation: 'המעבד עדיין משותף בממד הזמן באמצעות פסיקות שעון. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' },
                { id: 'd', text: 'מכיוון שבמצב זה כל התהליכים רצים ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>.', isCorrect: false, explanation: 'תהליכי משתמש רצים ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> מטעמי הגנה ובידוד.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_1_1_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 1,
              prompt: 'כיצד עקרון המכונה המורחבת מפרק 1 בא לידי ביטוי במימוש תהליכונים (<span dir="ltr" style="unicode-bidi: isolate;">Threads</span>) בפרק 2?',
              options: [
                { id: 'a', text: 'מערכת ההפעלה מספקת הפשטה של יחידת ביצוע עצמאית (עם <span dir="ltr" style="unicode-bidi: isolate;">PC</span>, אוגרים ומחסנית משלה) החולקת מרחב כתובות משותף עם תהליכונים אחרים באותו תהליך.', isCorrect: true, explanation: 'בדיוק! התהליכון הוא הפשטה קלה ונוחה למתכנת למקביליות בתוך אותו מרחב כתובות, בעוד הקרנל מתזמן את התהליכונים על ליבות ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span>.' },
                { id: 'b', text: 'כל תהליכון מקבל דיסק פיזי נפרד משלו.', isCorrect: false, explanation: 'תהליכונים חולקים את הקבצים הפתוחים ואת מרחב הכתובות של התהליך.' },
                { id: 'c', text: 'תהליכונים אינם משתמשים במחסנית (<span dir="ltr" style="unicode-bidi: isolate;">Stack</span>) כלל.', isCorrect: false, explanation: 'לכל תהליכון חייבת להיות מחסנית פרטית משלו עבור מסגרות הפונקציות שהוא מפעיל.' },
                { id: 'd', text: 'יצירת תהליכון מוחקת את טבלת הדפים של התהליך.', isCorrect: false, explanation: 'כל התהליכונים באותו תהליך חולקים את אותה טבלת דפים. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' }
              ]
            }
          }
        },
        {
          beatId: 'beat_1_1_2',
          id: '1.1_b2',
          subchapterId: '1.1',
          chapterNumber: 1,
          beatIndex: 2,
          totalBeatsInSubchapter: 2,
          title: 'דורות מערכות ההפעלה: מ-Batch ו-Spooling ועד Multiprogramming ו-Time-Sharing',
          estimatedReadSeconds: 75,
          readingTimeBadge: '⏱️ 75 שניות קריאה',
          simStepIndex: 1,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">איך הגענו למערכות ההפעלה של היום? בדור הראשון והשני הרצנו עבודות באצווה (<span dir="ltr" style="unicode-bidi: isolate;">Batch Systems</span>) אחת אחרי השנייה, אבל בכל פעם שעבודה חיכתה לקלט/פלט איטי, המעבד היקר פשוט ישב בטל! הפריצה הגדולה הגיעה בדור השלישי עם <strong>ריבוי תכנות (<span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span>)</strong>: מחזיקים מספר עבודות בזיכרון ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> במקביל, וברגע שעבודה אחת ממתינה לדיסק, המעבד קופץ מיד להריץ עבודה אחרת!</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">שימו לב לנוסחה הקלאסית שמופיעה במבחנים בקורס <span dir="ltr" style="unicode-bidi: isolate;">20594</span>: אם יש לנו <span dir="ltr" style="unicode-bidi: isolate;">n</span> תהליכים בזיכרון וכל תהליך מבלה חלק <span dir="ltr" style="unicode-bidi: isolate;">p</span> מזמנו בהמתנה ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span>, אז ההסתברות שכל <span dir="ltr" style="unicode-bidi: isolate;">n</span> התהליכים ממתינים יחד (והמעבד בטל) היא <span dir="ltr" style="unicode-bidi: isolate;">p^n</span>, ולכן ניצולת המעבד היא <span dir="ltr" style="unicode-bidi: isolate;">CPU Utilization = 1 - p^n</span>. מערכות <span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing (CTSS / MULTICS / UNIX)</span> שדרגו זאת עם קוונטום זמן קצר כדי שכל משתמש אינטראקטיבי יקבל תגובה מהירה.</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">בניתוח הכמותי של דור שלישי (<span dir="ltr" style="unicode-bidi: isolate;">Third Generation — ICs &amp; Multiprogramming</span>): מנגנון <span dir="ltr" style="unicode-bidi: isolate;">Spooling (Simultaneous Peripheral Operations On Line)</span> ביטל את התלות בהעברת סרטים מגנטיים ידנית, ואילו חומרת הגנת זיכרון אפשרה להחזיק <span dir="ltr" style="unicode-bidi: isolate;">n</span> עבודות במחיצות זיכרון נפרדות. תחת הנחת אי-תלות סטטיסטית, נצילות המעבד נתונה על ידי <span dir="ltr" style="unicode-bidi: isolate;">U = 1 - p^n</span>. מערכות שיתוף זמן (<span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span>) הוסיפו הפקעת מעבד יזומה (<span dir="ltr" style="unicode-bidi: isolate;">Preemption</span>) לקיצור זמן התגובה (<span dir="ltr" style="unicode-bidi: isolate;">Response Time</span>).</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: נוסחת המבחן המנצחת לנצילות מעבד בריבוי תכנות היא 1 פחות p בחזקת n! אם p=0.8 ויש n=3 תהליכים, אז p^3 = 0.512 ונצילות המעבד מזנקת מ-20% ל-48.8%!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">איך הגענו למערכות ההפעלה של היום? בדור הראשון והשני הרצנו עבודות באצווה (<span dir="ltr" style="unicode-bidi: isolate;">Batch Systems</span>) אחת אחרי השנייה, אבל בכל פעם שעבודה חיכתה לקלט/פלט איטי, המעבד היקר פשוט ישב בטל! הפריצה הגדולה הגיעה בדור השלישי עם <strong>ריבוי תכנות (<span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span>)</strong>: מחזיקים מספר עבודות בזיכרון ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> במקביל, וברגע שעבודה אחת ממתינה לדיסק, המעבד קופץ מיד להריץ עבודה אחרת!</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">שימו לב לנוסחה הקלאסית שמופיעה במבחנים בקורס <span dir="ltr" style="unicode-bidi: isolate;">20594</span>: אם יש לנו <span dir="ltr" style="unicode-bidi: isolate;">n</span> תהליכים בזיכרון וכל תהליך מבלה חלק <span dir="ltr" style="unicode-bidi: isolate;">p</span> מזמנו בהמתנה ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span>, אז ההסתברות שכל <span dir="ltr" style="unicode-bidi: isolate;">n</span> התהליכים ממתינים יחד (והמעבד בטל) היא <span dir="ltr" style="unicode-bidi: isolate;">p^n</span>, ולכן ניצולת המעבד היא <span dir="ltr" style="unicode-bidi: isolate;">CPU Utilization = 1 - p^n</span>. מערכות <span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing (CTSS / MULTICS / UNIX)</span> שדרגו זאת עם קוונטום זמן קצר כדי שכל משתמש אינטראקטיבי יקבל תגובה מהירה.</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">בניתוח הכמותי של דור שלישי (<span dir="ltr" style="unicode-bidi: isolate;">Third Generation — ICs &amp; Multiprogramming</span>): מנגנון <span dir="ltr" style="unicode-bidi: isolate;">Spooling (Simultaneous Peripheral Operations On Line)</span> ביטל את התלות בהעברת סרטים מגנטיים ידנית, ואילו חומרת הגנת זיכרון אפשרה להחזיק <span dir="ltr" style="unicode-bidi: isolate;">n</span> עבודות במחיצות זיכרון נפרדות. תחת הנחת אי-תלות סטטיסטית, נצילות המעבד נתונה על ידי <span dir="ltr" style="unicode-bidi: isolate;">U = 1 - p^n</span>. מערכות שיתוף זמן (<span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span>) הוסיפו הפקעת מעבד יזומה (<span dir="ltr" style="unicode-bidi: isolate;">Preemption</span>) לקיצור זמן התגובה (<span dir="ltr" style="unicode-bidi: isolate;">Response Time</span>).</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: נוסחת המבחן המנצחת לנצילות מעבד בריבוי תכנות היא 1 פחות p בחזקת n! אם p=0.8 ויש n=3 תהליכים, אז p^3 = 0.512 ונצילות המעבד מזנקת מ-20% ל-48.8%!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את נוסחת נצילות המעבד במערכת Multiprogramming:',
            template: 'כאשר יש n תהליכים בזיכרון וכל אחד ממתין ל-I/O בשיעור p, ההסתברות שהמעבד בטל היא [___] ונצילות המעבד היא [___].',
            tokens: ['p^n', '1 - p^n', 'n / p', '1 - n*p'],
            correctAnswer: ['p^n', '1 - p^n']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_1_2_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'במערכת <span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span> רצים 4 תהליכים במקביל בזיכרון, וכל תהליך ממתין ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span> בדיוק <span dir="ltr" style="unicode-bidi: isolate;">50%</span> מזמנו (<span dir="ltr" style="unicode-bidi: isolate;">p = 0.5</span>). מהי נצילות המעבד התיאורטית?',
              options: [
                { id: 'a', text: '<span dir="ltr" style="unicode-bidi: isolate;">93.75%</span> (כי <span dir="ltr" style="unicode-bidi: isolate;">1 - 0.5^4 = 1 - 0.0625 = 0.9375</span>).', isCorrect: true, explanation: 'מצוין! ההסתברות שכל 4 התהליכים ממתינים יחד ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span> היא <span dir="ltr" style="unicode-bidi: isolate;">0.5^4 = 0.0625</span>, ולכן המעבד מנוצל ב-<span dir="ltr" style="unicode-bidi: isolate;">93.75%</span> מהזמן.' },
                { id: 'b', text: '<span dir="ltr" style="unicode-bidi: isolate;">50%</span> (כי הממוצע של <span dir="ltr" style="unicode-bidi: isolate;">0.5</span> נשאר <span dir="ltr" style="unicode-bidi: isolate;">50%</span>).', isCorrect: false, explanation: 'זהו הערך עבור תהליך בודד (<span dir="ltr" style="unicode-bidi: isolate;">n=1</span>). כשיש 4 תהליכים בזיכרון, כאשר אחד ממתין ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span> תהליך אחר תופס את המעבד.' },
                { id: 'c', text: '<span dir="ltr" style="unicode-bidi: isolate;">6.25%</span> (כי <span dir="ltr" style="unicode-bidi: isolate;">0.5^4 = 0.0625</span>).', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">6.25%</span> הוא שיעור הזמן שבו המעבד <strong>בטל</strong>, ולא נצילות המעבד.' },
                { id: 'd', text: '<span dir="ltr" style="unicode-bidi: isolate;">100%</span> תמיד עבור כל <span dir="ltr" style="unicode-bidi: isolate;">n &gt; 2</span>.', isCorrect: false, explanation: 'קיימת עדיין הסתברות של <span dir="ltr" style="unicode-bidi: isolate;">p^n = 6.25%</span> שבה כל 4 התהליכים ממתינים ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span> באותו רגע.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_1_2_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'מהו ההבדל המהותי במטרת התכנון בין מערכת <span dir="ltr" style="unicode-bidi: isolate;">Batch Multiprogramming</span> לבין מערכת <span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span>?',
              options: [
                { id: 'a', text: 'מערכת <span dir="ltr" style="unicode-bidi: isolate;">Batch</span> מתמקדת במקסום תפוקת המעבד הכוללת (<span dir="ltr" style="unicode-bidi: isolate;">Throughput</span>), בעוד <span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span> מקצה קוונטومي זמן קצרים כדי למזער את זמן התגובה (<span dir="ltr" style="unicode-bidi: isolate;">Response Time</span>) למשתמשים אינטראקטיביים.', isCorrect: true, explanation: 'מדויק! ב-<span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span> הפקעת מעבד תכופה על ידי פסיקת שעון מבטיחה שכל משתמש מול מסוף ירגיש שהמחשב מגיב אליו מיידית.' },
                { id: 'b', text: 'מערכת <span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span> אינה משתמשת בזיכרון <span dir="ltr" style="unicode-bidi: isolate;">RAM</span> אלא רק בסרטים מגנטיים.', isCorrect: false, explanation: 'מערכות <span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span> מסתמכות על <span dir="ltr" style="unicode-bidi: isolate;">RAM</span> וזיכרון וירטואלי.' },
                { id: 'c', text: 'במערכת <span dir="ltr" style="unicode-bidi: isolate;">Batch</span> אין כלל שימוש ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>.', isCorrect: false, explanation: 'הגנת זיכרון ו-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> הכרחיים בכל מערכת <span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span>.' },
                { id: 'd', text: 'מערכת <span dir="ltr" style="unicode-bidi: isolate;">Time-Sharing</span> אוסרת על הרצת יותר מתהליכון אחד במערכת.', isCorrect: false, explanation: 'להפך, היא מתזמנת עשרות או מאות תהליכונים במקביל. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_1_2_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'במחשב עם <span dir="ltr" style="unicode-bidi: isolate;">RAM</span> בגודל <span dir="ltr" style="unicode-bidi: isolate;">8GB</span> מערכת ההפעלה תופסת <span dir="ltr" style="unicode-bidi: isolate;">2GB</span>, וכל תהליך משתמש דורש <span dir="ltr" style="unicode-bidi: isolate;">2GB</span> וממתין ל-<span dir="ltr" style="unicode-bidi: isolate;">I/O</span> במשך <span dir="ltr" style="unicode-bidi: isolate;">80%</span> מזמנו (<span dir="ltr" style="unicode-bidi: isolate;">p = 0.8</span>). בכמה אחוזים תעלה נצילות המעבד אם נוסיף עוד <span dir="ltr" style="unicode-bidi: isolate;">2GB RAM</span> שיאפשרו להחזיק תהליך רביעי בזיכרון?',
              options: [
                { id: 'a', text: 'הנצילות תעלה מ-<span dir="ltr" style="unicode-bidi: isolate;">48.8%</span> (עבור <span dir="ltr" style="unicode-bidi: isolate;">n=3</span>) ל-<span dir="ltr" style="unicode-bidi: isolate;">59.04%</span> (עבור <span dir="ltr" style="unicode-bidi: isolate;">n=4</span>), כלומר תוספת של <span dir="ltr" style="unicode-bidi: isolate;">10.24%</span>.', isCorrect: true, explanation: 'חישוב מושלם! עם <span dir="ltr" style="unicode-bidi: isolate;">8GB</span> (פחות <span dir="ltr" style="unicode-bidi: isolate;">2GB</span> לקרנל) נכנסים <span dir="ltr" style="unicode-bidi: isolate;">n=3</span> תהליכים: <span dir="ltr" style="unicode-bidi: isolate;">1 - 0.8^3 = 1 - 0.512 = 48.8%</span>. עם <span dir="ltr" style="unicode-bidi: isolate;">n=4</span> תהליכים: <span dir="ltr" style="unicode-bidi: isolate;">1 - 0.8^4 = 1 - 0.4096 = 59.04%</span>. ההפרש הוא <span dir="ltr" style="unicode-bidi: isolate;">10.24%</span>.' },
                { id: 'b', text: 'הנצילות תוכפל מ-<span dir="ltr" style="unicode-bidi: isolate;">40%</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">80%</span>.', isCorrect: false, explanation: 'התוספת השולית של כל תהליך פוחתת לפי החזקה <span dir="ltr" style="unicode-bidi: isolate;">p^n</span> ואינה ליניארית.' },
                { id: 'c', text: 'הנצילות תרד בגלל תקורת טבלאות הדפים.', isCorrect: false, explanation: 'במודל ההסתברותי הוספת תהליך ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> בלי גלישה ל-<span dir="ltr" style="unicode-bidi: isolate;">Thrashing</span> מעלה את נצילות ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span>.' },
                { id: 'd', text: 'הנצילות תישאר <span dir="ltr" style="unicode-bidi: isolate;">20%</span> ללא שינוי.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">20%</span> היא הנצילות עבור תהליך בודד (<span dir="ltr" style="unicode-bidi: isolate;">n=1</span>).' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_1_2_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 3,
              prompt: 'מה קורה בפרק 3 (זיכרון וירטואלי) אם נעמיס יותר מדי תהליכים (<span dir="ltr" style="unicode-bidi: isolate;">n</span> גבוה מדי) כך שסכום קבוצות העבודה שלהם (<span dir="ltr" style="unicode-bidi: isolate;">Working Sets</span>) יעלה על כמות מסגרות ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> הפיזיות?',
              options: [
                { id: 'a', text: 'המערכת תיקלע ל-<span dir="ltr" style="unicode-bidi: isolate;">Thrashing</span>: שיעור ה-<span dir="ltr" style="unicode-bidi: isolate;">Page Faults</span> יזנק, <span dir="ltr" style="unicode-bidi: isolate;">p</span> יתקרב ל-<span dir="ltr" style="unicode-bidi: isolate;">1.0</span>, ונצילות המעבד תקרוס קרוב ל-<span dir="ltr" style="unicode-bidi: isolate;">0%</span>.', isCorrect: true, explanation: 'חיבור חוצה-פרקים מבריק! כאשר אין מספיק מסגרות להחזיק את ה-<span dir="ltr" style="unicode-bidi: isolate;">Working Set</span> של כל תהליך, התהליכים מדיחים זה את דפיו של זה ללא הרף ו-<span dir="ltr" style="unicode-bidi: isolate;">p</span> שואף ל-1.' },
                { id: 'b', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB Hit Ratio</span> יעלה ל-<span dir="ltr" style="unicode-bidi: isolate;">100%</span>.', isCorrect: false, explanation: 'בזמן <span dir="ltr" style="unicode-bidi: isolate;">Thrashing</span> דפים מוחלפים כל הזמן ולכן שיעור ההחטאות מזנק.' },
                { id: 'c', text: 'המעבד יעבור אוטומטית למצב <span dir="ltr" style="unicode-bidi: isolate;">Real Mode</span> ללא דפדוף.', isCorrect: false, explanation: 'המעבד אינו מבטל את מנגנון ה-<span dir="ltr" style="unicode-bidi: isolate;">Paging</span> בעת עומס זיכרון.' },
                { id: 'd', text: 'אלגוריתם הבנקאי יכריז על סדרה בטוחה.', isCorrect: false, explanation: 'אלגוריתם הבנקאי עוסק במניעת <span dir="ltr" style="unicode-bidi: isolate;">Deadlock</span> ולא ב-<span dir="ltr" style="unicode-bidi: isolate;">Thrashing</span> של דפי זיכרון.' }
              ]
            }
          }
        }
      ]
    },
    {
      subchapterId: '1.3',
      chapterNumber: 1,
      circleIndexInChapter: 3,
      title: '1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA',
      unlockedByDefault: true,
      freeJumpEnabled: true,
      simId: 'sim_1_3',
      calculatorId: 'calc_1_3',
      circleBadgeSvgId: 'badge_1_3',
      recommendedStem: 'stem_celeste_spiral_progression',
      recommendedSonification: 'tlb_hit',
      beats: [
        {
          beatId: 'beat_1_3_1',
          id: '1.3_b1',
          subchapterId: '1.3',
          chapterNumber: 1,
          beatIndex: 1,
          totalBeatsInSubchapter: 2,
          title: 'מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW',
          estimatedReadSeconds: 75,
          readingTimeBadge: '⏱️ 75 שניות קריאה',
          simStepIndex: 0,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">בתוך ליבת המעבד רץ שעון בלתי פוסק שמבצע שלושה צעדים לכל פקודה: שלוף הוראה מהזיכרון (<span dir="ltr" style="unicode-bidi: isolate;">Fetch</span>), פענח אותה (<span dir="ltr" style="unicode-bidi: isolate;">Decode</span>), ובצע (<span dir="ltr" style="unicode-bidi: isolate;">Execute</span>). כדי לא לאבד את המקום, המעבד נעזר בשלושה אוגרים מיוחדים: ה-<span dir="ltr" style="unicode-bidi: isolate;">PC (Program Counter)</span> שמצביע על הפקודה הבאה, ה-<span dir="ltr" style="unicode-bidi: isolate;">SP (Stack Pointer)</span> שמצביע על ראש המחסנית של התהליכון הנוכחי, ואוגר המצב <span dir="ltr" style="unicode-bidi: isolate;">PSW (Program Status Word)</span> שמחזיק את סיבית המצב הקריטית שקובעת אם אנחנו ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> או ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>!</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">בארכיטקטורות <span dir="ltr" style="unicode-bidi: isolate;">x86-64</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">RISC-V (xv6)</span>, כשמתרחשת החלפת הקשר (<span dir="ltr" style="unicode-bidi: isolate;">Context Switch</span>) בין שני תהליכונים, הקרנל חייב לשמור את ה-<span dir="ltr" style="unicode-bidi: isolate;">PC</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> וה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> של התהליכון היוצא לתוך טבלת התהליכים/תהליכונים, ולטעון את הערכים של התהליכון הנכנס. אם תהליך ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> מנסה לבצע פקודה חסויה (<span dir="ltr" style="unicode-bidi: isolate;">Privileged Instruction</span>) כמו השבתת פסיקות או שינוי טבלת הדפים ב-<span dir="ltr" style="unicode-bidi: isolate;">CR3</span>, החומרה בודקת את סיבית המצב ב-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> וזורקת מיד מלכודת חריגה (<span dir="ltr" style="unicode-bidi: isolate;">Exception Trap</span>) לקרנל.</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW (Program Status Word)</span> מאגד את סיביות הדגלים האריתמטיים (<span dir="ltr" style="unicode-bidi: isolate;">Condition Codes: Z, N, C, V</span>), סיבית מסכת הפסיקות (<span dir="ltr" style="unicode-bidi: isolate;">Interrupt Mask</span>), וסיבית רמת ההרשאה (<span dir="ltr" style="unicode-bidi: isolate;">Mode Bit: 0=Kernel, 1=User</span>). מעבר חוקי מ-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> מתבצע באופן סינכרוני באמצעות הוראת <span dir="ltr" style="unicode-bidi: isolate;">TRAP (System Call)</span> או באופן אסינכרוני בעקבות פסיקת חומרה (<span dir="ltr" style="unicode-bidi: isolate;">Hardware Interrupt</span>).</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: TRAP היא מלכודת סינכרונית שהתוכנית יזמה בעצמה (כמו קריאת מערכת), ואילו Interrupt היא פסיקה אסינכרונית שמגיעה מבחוץ (כמו שעון או סיום DMA)!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">בתוך ליבת המעבד רץ שעון בלתי פוסק שמבצע שלושה צעדים לכל פקודה: שלוף הוראה מהזיכרון (<span dir="ltr" style="unicode-bidi: isolate;">Fetch</span>), פענח אותה (<span dir="ltr" style="unicode-bidi: isolate;">Decode</span>), ובצע (<span dir="ltr" style="unicode-bidi: isolate;">Execute</span>). כדי לא לאבד את המקום, המעבד נעזר בשלושה אוגרים מיוחדים: ה-<span dir="ltr" style="unicode-bidi: isolate;">PC (Program Counter)</span> שמצביע על הפקודה הבאה, ה-<span dir="ltr" style="unicode-bidi: isolate;">SP (Stack Pointer)</span> שמצביע על ראש המחסנית של התהליכון הנוכחי, ואוגר המצב <span dir="ltr" style="unicode-bidi: isolate;">PSW (Program Status Word)</span> שמחזיק את סיבית המצב הקריטית שקובעת אם אנחנו ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> או ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>!</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">בארכיטקטורות <span dir="ltr" style="unicode-bidi: isolate;">x86-64</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">RISC-V (xv6)</span>, כשמתרחשת החלפת הקשר (<span dir="ltr" style="unicode-bidi: isolate;">Context Switch</span>) בין שני תהליכונים, הקרנל חייב לשמור את ה-<span dir="ltr" style="unicode-bidi: isolate;">PC</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> וה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> של התהליכון היוצא לתוך טבלת התהליכים/תהליכונים, ולטעון את הערכים של התהליכון הנכנס. אם תהליך ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> מנסה לבצע פקודה חסויה (<span dir="ltr" style="unicode-bidi: isolate;">Privileged Instruction</span>) כמו השבתת פסיקות או שינוי טבלת הדפים ב-<span dir="ltr" style="unicode-bidi: isolate;">CR3</span>, החומרה בודקת את סיבית המצב ב-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> וזורקת מיד מלכודת חריגה (<span dir="ltr" style="unicode-bidi: isolate;">Exception Trap</span>) לקרנל.</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW (Program Status Word)</span> מאגד את סיביות הדגלים האריתמטיים (<span dir="ltr" style="unicode-bidi: isolate;">Condition Codes: Z, N, C, V</span>), סיבית מסכת הפסיקות (<span dir="ltr" style="unicode-bidi: isolate;">Interrupt Mask</span>), וסיבית רמת ההרשאה (<span dir="ltr" style="unicode-bidi: isolate;">Mode Bit: 0=Kernel, 1=User</span>). מעבר חוקי מ-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> מתבצע באופן סינכרוני באמצעות הוראת <span dir="ltr" style="unicode-bidi: isolate;">TRAP (System Call)</span> או באופן אסינכרוני בעקבות פסיקת חומרה (<span dir="ltr" style="unicode-bidi: isolate;">Hardware Interrupt</span>).</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: TRAP היא מלכודת סינכרונית שהתוכנית יזמה בעצמה (כמו קריאת מערכת), ואילו Interrupt היא פסיקה אסינכרונית שמגיעה מבחוץ (כמו שעון או סיום DMA)!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את תהליך המעבר ממצב משתמש למצב מערכת בעת קריאת מערכת:',
            template: 'בעת ביצוע פקודת [___], החומרה מעדכנת את סיבית המצב באוגר ה-[___] ומעבירה את המעבד ל-[___].',
            tokens: ['TRAP', 'PSW', 'Kernel Mode', 'DMA'],
            correctAnswer: ['TRAP', 'PSW', 'Kernel Mode']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_3_1_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'איזה אוגר במעבד מכיל את סיבית המצב (<span dir="ltr" style="unicode-bidi: isolate;">Mode Bit</span>) המבחינה בין <span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> לבין <span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>?',
              options: [
                { id: 'a', text: 'אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PC (Program Counter)</span>.', isCorrect: false, explanation: 'אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PC</span> מחזיק את כתובת ההוראה הבאה לביצוע בזיכרון, ולא את סיביות ההרשאה והדגלים.' },
                { id: 'b', text: 'אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW (Program Status Word)</span>.', isCorrect: true, explanation: 'מדויק! אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> מחזיק את סיבית המצב (<span dir="ltr" style="unicode-bidi: isolate;">Mode Bit</span>), את דגלי התנאי (<span dir="ltr" style="unicode-bidi: isolate;">Condition Codes</span>) ואת מסכת הפסיקות.' },
                { id: 'c', text: 'אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">SP (Stack Pointer)</span>.', isCorrect: false, explanation: 'אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> מצביע על ראש המחסנית הנוכחית בזיכרון.' },
                { id: 'd', text: 'אוגר הנתונים של בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span>.', isCorrect: false, explanation: 'בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> הוא רכיב להעברת בלוקים בין התקני <span dir="ltr" style="unicode-bidi: isolate;">I/O</span> לזיכרון ואינו קובע את רמת ההרשאה של ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span>.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_3_1_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'מהו ההבדל המדויק בין הוראת <span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> לבין פסיקת חומרה (<span dir="ltr" style="unicode-bidi: isolate;">Hardware Interrupt</span>)?',
              options: [
                { id: 'a', text: '<span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> היא אירוע סינכרוני הנגרם ישירות מקוד התהליכון הרץ (כגון קריאת מערכת), ואילו <span dir="ltr" style="unicode-bidi: isolate;">Interrupt</span> הוא אירוע אסינכרוני המגיע מרכיב חומרה חיצוני.', isCorrect: true, explanation: 'נכון מאוד! אם נריץ את אותה תוכנית שוב עם אותו קלט, ה-<span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> יתרחש בדיוק באותה הוראה, בעוד פסיקת חומרה תלויה בתזמון אירועים חיצוניים.' },
                { id: 'b', text: '<span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> משאיר את המעבד ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> בעוד <span dir="ltr" style="unicode-bidi: isolate;">Interrupt</span> מעביר ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>.', isCorrect: false, explanation: 'שניהם מעבירים את המעבד ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> כדי להריץ קוד קרנל מוגן.' },
                { id: 'c', text: 'פסיקת חומרה מוחקת את תוכן ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> של התהליך הנוכחי.', isCorrect: false, explanation: 'פסיקת חומרה שומרת את מצב המעבד על מחסנית הקרנל ומחזירה את השליטה לתהליך בסיום הטיפול.' },
                { id: 'd', text: '<span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> מבוצע אך ורק על ידי בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span>.', isCorrect: false, explanation: 'בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> שולח פסיקת חומרה אסינכרונית בסיום העברת הבלוק.' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_3_1_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'מדוע בעת מעבר מ-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> (בעקבות <span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> או פסיקה), החומרה והקרנל מחליפים את מצביע המחסנית (<span dir="ltr" style="unicode-bidi: isolate;">SP</span>) ממחסנית המשתמש אל מחסנית הקרנל (<span dir="ltr" style="unicode-bidi: isolate;">Kernel Stack</span>) של אותו תהליכון?',
              options: [
                { id: 'a', text: 'מכיוון שמחסנית המשתמש עלולה להיות מלאה, מצביעה לכתובת לא ממופה (שיגרום ל-<span dir="ltr" style="unicode-bidi: isolate;">Page Fault</span> באמצע שמירת הפסיקה), או נתונה לשינוי זדוני על ידי תהליכון אחר באותו תהליך.', isCorrect: true, explanation: 'ניתוח ברמת מבחן! הקרנל אינו יכול לסמוך על תקינות ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> של מרחב המשתמש או על כך שתהליכון אחר באותו מרחב כתובות לא ישנה את כתובת החזרה על המחסנית בזמן ריצת הקרנל.' },
                { id: 'b', text: 'מכיוון שמחסנית המשתמש נמצאת תמיד על הדיסק הקשיח ולא ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>.', isCorrect: false, explanation: 'גם מחסנית המשתמש נמצאת ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>, אך בהרשאות משתמש.' },
                { id: 'c', text: 'מכיוון שב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> המעבד אינו משתמש באוגר <span dir="ltr" style="unicode-bidi: isolate;">SP</span> כלל.', isCorrect: false, explanation: 'קוד ה-C של הקרנל נשען לחלוטין על אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> ועל מחסנית הקרנל.' },
                { id: 'd', text: 'כדי לאפס את ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> בכל קריאת פונקציה רגילה.', isCorrect: false, explanation: 'החלפת מחסנית לקרנל באותו תהליך אינה דורשת איפוס של ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span>.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_3_1_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 1,
              prompt: 'כיצד מנגנון ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA (Direct Memory Access)</span> משלים את מודל ה-<span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span> שלמדנו בעיגול <span dir="ltr" style="unicode-bidi: isolate;">1.1</span>?',
              options: [
                { id: 'a', text: 'בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מעביר בלוק שלם בין ההתקן ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> באופן עצמאי ושולח פסיקה אחת בלבד בסיום, וכך ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> פנוי להריץ תהליכונים אחרים במקום לבזבז מחזורים ב-<span dir="ltr" style="unicode-bidi: isolate;">Programmed I/O</span>.', isCorrect: true, explanation: 'שליטה מלאה! <span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מפחית דרמטית את כמות הפסיקות (פסיקה אחת לבלוק במקום פסיקה לכל בית) ומשחרר את ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> לחישובים.' },
                { id: 'b', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מחליף את הצורך במעבד מרכזי (<span dir="ltr" style="unicode-bidi: isolate;">CPU</span>) ומריץ קוד משתמש.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> רק מעתיק בתים בין זיכרון להתקן לפי פקודת הקרנל.' },
                { id: 'c', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מבטל את הצורך בפסיקות חומרה.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מסתמך על פסיקת חומרה כדי להודיע לקרנל שהעברת הבלוק הסתיימה.' },
                { id: 'd', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> פועל רק כאשר המעבד כבוי.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> פועל במקביל למעבד תוך שימוש ב-<span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span> על אפיק הזיכרון.' }
              ]
            }
          }
        },
        {
          beatId: 'beat_1_3_2',
          id: '1.3_b2',
          subchapterId: '1.3',
          chapterNumber: 1,
          beatIndex: 2,
          totalBeatsInSubchapter: 2,
          title: 'מדרג הזיכרון (Cache L1/L2/L3, TLB, RAM, SSD) וגניבת מחזורים ב-DMA',
          estimatedReadSeconds: 80,
          readingTimeBadge: '⏱️ 80 שניות קריאה',
          simStepIndex: 1,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">למה שלא נבנה את כל הזיכרון של המחשב מאוגרים סופר-מהירים? כי זה יקר פי אלף וצורך המון חשמל! לכן בנו את <strong>פירמידת הזיכרון (<span dir="ltr" style="unicode-bidi: isolate;">Memory Hierarchy</span>)</strong>: בראש הפירמידה אוגרי המעבד (<span dir="ltr" style="unicode-bidi: isolate;">&lt; 1ns</span>), מתחתיהם זיכרון המטמון <span dir="ltr" style="unicode-bidi: isolate;">Cache L1/L2/L3</span> (<span dir="ltr" style="unicode-bidi: isolate;">1–15ns</span>), אחריו ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> (<span dir="ltr" style="unicode-bidi: isolate;">~60–100ns</span>), ובתחתית ה-<span dir="ltr" style="unicode-bidi: isolate;">SSD / Disk</span>. בזכות עקרון המקומיות בזמן ובמקום (<span dir="ltr" style="unicode-bidi: isolate;">Temporal &amp; Spatial Locality</span>), רוב הגישות פוגעות במטמון המהיר!</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">כשאתם מפעילים באולפן הסאונד שלנו את ההשמעה של <span dir="ltr" style="unicode-bidi: isolate;">TLB Hit</span> מול <span dir="ltr" style="unicode-bidi: isolate;">Page Fault</span>, אתם ממש שומעים את הפער הזה: פגיעה ב-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> או ב-<span dir="ltr" style="unicode-bidi: isolate;">Cache Line</span> לוקחת ננו-שניות בודדות (נקישת קריסטל גבוהה ב-<span dir="ltr" style="unicode-bidi: isolate;">1318Hz</span>), בעוד החטאת דף שדורשת גישה לדיסק באמצעות <span dir="ltr" style="unicode-bidi: isolate;">DMA</span> לוקחת אלפי מיקרו-שניות (בס עמוק ב-<span dir="ltr" style="unicode-bidi: isolate;">65Hz</span>). בזמן שה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מעביר נתונים על ה-<span dir="ltr" style="unicode-bidi: isolate;">Bus</span>, הוא מבצע <span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span> — גונב מחזורי אפיק בודדים מה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> בלי להקפיא את הריצה שלו.</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">זמן הגישה האפקטיבי לזיכרון (<span dir="ltr" style="unicode-bidi: isolate;">EAT — Effective Access Time</span>) מחושב כתוחלת מתמטית לפי שיעור הפגיעה במטמון (<span dir="ltr" style="unicode-bidi: isolate;">Hit Ratio = h</span>): <span dir="ltr" style="unicode-bidi: isolate;">EAT = h * T_cache + (1 - h) * (T_cache + T_memory)</span>. בנוסף, במערכות מרובות ליבות (<span dir="ltr" style="unicode-bidi: isolate;">Multicore</span>), שמירה על קוהרנטיות שורות המטמון (<span dir="ltr" style="unicode-bidi: isolate;">Cache Lines</span> בגודל <span dir="ltr" style="unicode-bidi: isolate;">64 Bytes</span>) מתבצעת בחומרה באמצעות פרוטוקול <span dir="ltr" style="unicode-bidi: isolate;">MESI (Modified, Exclusive, Shared, Invalid)</span>.</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: ב-Cycle Stealing בקר ה-DMA "גונב" מחזור אפיק פה ושם מהמעבד תוך כדי ריצה, אבל חוסך למעבד אלפי מחזורים של המתנה ב-Polling!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">למה שלא נבנה את כל הזיכרון של המחשב מאוגרים סופר-מהירים? כי זה יקר פי אלף וצורך המון חשמל! לכן בנו את <strong>פירמידת הזיכרון (<span dir="ltr" style="unicode-bidi: isolate;">Memory Hierarchy</span>)</strong>: בראש הפירמידה אוגרי המעבד (<span dir="ltr" style="unicode-bidi: isolate;">&lt; 1ns</span>), מתחתיהם זיכרון המטמון <span dir="ltr" style="unicode-bidi: isolate;">Cache L1/L2/L3</span> (<span dir="ltr" style="unicode-bidi: isolate;">1–15ns</span>), אחריו ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> (<span dir="ltr" style="unicode-bidi: isolate;">~60–100ns</span>), ובתחתית ה-<span dir="ltr" style="unicode-bidi: isolate;">SSD / Disk</span>. בזכות עקרון המקומיות בזמן ובמקום (<span dir="ltr" style="unicode-bidi: isolate;">Temporal &amp; Spatial Locality</span>), רוב הגישות פוגעות במטמון המהיר!</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">כשאתם מפעילים באולפן הסאונד שלנו את ההשמעה של <span dir="ltr" style="unicode-bidi: isolate;">TLB Hit</span> מול <span dir="ltr" style="unicode-bidi: isolate;">Page Fault</span>, אתם ממש שומעים את הפער הזה: פגיעה ב-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> או ב-<span dir="ltr" style="unicode-bidi: isolate;">Cache Line</span> לוקחת ננו-שניות בודדות (נקישת קריסטל גבוהה ב-<span dir="ltr" style="unicode-bidi: isolate;">1318Hz</span>), בעוד החטאת דף שדורשת גישה לדיסק באמצעות <span dir="ltr" style="unicode-bidi: isolate;">DMA</span> לוקחת אלפי מיקרו-שניות (בס עמוק ב-<span dir="ltr" style="unicode-bidi: isolate;">65Hz</span>). בזמן שה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מעביר נתונים על ה-<span dir="ltr" style="unicode-bidi: isolate;">Bus</span>, הוא מבצע <span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span> — גונב מחזורי אפיק בודדים מה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> בלי להקפיא את הריצה שלו.</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">זמן הגישה האפקטיבי לזיכרון (<span dir="ltr" style="unicode-bidi: isolate;">EAT — Effective Access Time</span>) מחושב כתוחלת מתמטית לפי שיעור הפגיעה במטמון (<span dir="ltr" style="unicode-bidi: isolate;">Hit Ratio = h</span>): <span dir="ltr" style="unicode-bidi: isolate;">EAT = h * T_cache + (1 - h) * (T_cache + T_memory)</span>. בנוסף, במערכות מרובות ליבות (<span dir="ltr" style="unicode-bidi: isolate;">Multicore</span>), שמירה על קוהרנטיות שורות המטמון (<span dir="ltr" style="unicode-bidi: isolate;">Cache Lines</span> בגודל <span dir="ltr" style="unicode-bidi: isolate;">64 Bytes</span>) מתבצעת בחומרה באמצעות פרוטוקול <span dir="ltr" style="unicode-bidi: isolate;">MESI (Modified, Exclusive, Shared, Invalid)</span>.</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: ב-Cycle Stealing בקר ה-DMA "גונב" מחזור אפיק פה ושם מהמעבד תוך כדי ריצה, אבל חוסך למעבד אלפי מחזורים של המתנה ב-Polling!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את נוסחת זמן הגישה האפקטיבי (EAT) עם מטמון:',
            template: 'כאשר שיעור הפגיעה במטמון הוא [___], זמן הגישה האפקטיבי משקלל פגיעה מהירה מול החטאה הניגשת ל-[___].',
            tokens: ['Hit Ratio (h)', 'Main Memory (RAM)', 'Interrupt Vector', 'Spooling'],
            correctAnswer: ['Hit Ratio (h)', 'Main Memory (RAM)']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_3_2_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'זמן חיפוש ב-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> הוא <span dir="ltr" style="unicode-bidi: isolate;">2ns</span>, זמן גישה לזיכרון ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> הוא <span dir="ltr" style="unicode-bidi: isolate;">100ns</span>, ושיעור הפגיעה ב-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> הוא <span dir="ltr" style="unicode-bidi: isolate;">90% (h = 0.9)</span>. בהנחה של טבלת דפים ברמה אחת בזיכרון, מהו זמן הגישה האפקטיבי (<span dir="ltr" style="unicode-bidi: isolate;">EAT</span>)?',
              options: [
                { id: 'a', text: '<span dir="ltr" style="unicode-bidi: isolate;">112ns</span> (כי ב-<span dir="ltr" style="unicode-bidi: isolate;">TLB Hit</span> משלמים <span dir="ltr" style="unicode-bidi: isolate;">2 + 100 = 102ns</span>, וב-<span dir="ltr" style="unicode-bidi: isolate;">TLB Miss</span> משלמים <span dir="ltr" style="unicode-bidi: isolate;">2 + 100 + 100 = 202ns</span>, ולכן <span dir="ltr" style="unicode-bidi: isolate;">0.9*102 + 0.1*202 = 112ns</span>).', isCorrect: true, explanation: 'חישוב מדויק! ב-<span dir="ltr" style="unicode-bidi: isolate;">Hit</span> ניגשים ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> פעם אחת בלבד (לקריאת הנתון עצמו), ואילו ב-<span dir="ltr" style="unicode-bidi: isolate;">Miss</span> ניגשים ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> פעמיים (פעם לטבלת הדפים ופעם לנתון).' },
                { id: 'b', text: '<span dir="ltr" style="unicode-bidi: isolate;">200ns</span> בכל גישה.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">200ns</span> הוא הזמן ללא <span dir="ltr" style="unicode-bidi: isolate;">TLB</span> כלל (שתי גישות ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> בכל פקודה).' },
                { id: 'c', text: '<span dir="ltr" style="unicode-bidi: isolate;">2ns</span> בלבד.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> רק מתרגם את הכתובת הווירטואלית לפיזית; לאחר התרגום עדיין יש לגשת לנתון ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> (או במטמון הנתונים).' },
                { id: 'd', text: '<span dir="ltr" style="unicode-bidi: isolate;">50ns</span>.', isCorrect: false, explanation: 'אין אפשרות שזמן הגישה ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> יהיה קצר מ-<span dir="ltr" style="unicode-bidi: isolate;">102ns</span> ללא מטמון נתונים <span dir="ltr" style="unicode-bidi: isolate;">L1</span>.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_3_2_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'מהי המשמעות של המושג <span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span> בהקשר של בקר <span dir="ltr" style="unicode-bidi: isolate;">DMA</span>?',
              options: [
                { id: 'a', text: 'בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> משתמש באפיק הזיכרון (<span dir="ltr" style="unicode-bidi: isolate;">Memory Bus</span>) למשך מחזור שעון בודד כדי להעביר מילה ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>, תוך עיכוב רגעי בלבד של ה-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span> אם שניהם פונים ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> באותו מחזור.', isCorrect: true, explanation: 'נכון מאוד! בניגוד ל-<span dir="ltr" style="unicode-bidi: isolate;">Burst Mode</span> שבו ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> תופס את האפיק לבלוק שלם, ב-<span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span> הוא מעביר מילה-מילה במקביל לריצת המעבד.' },
                { id: 'b', text: 'תהליכון משתמש גונב זמן מעבד מתהליכון של הקרנל ללא הרשאה.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span> הוא מנגנון חומרה של בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> על אפיק הזיכרון.' },
                { id: 'c', text: 'הורדת תדר השעון של המעבד ל-<span dir="ltr" style="unicode-bidi: isolate;">0Hz</span> בעת המתנה לקלט מהמקלדת.', isCorrect: false, explanation: 'המעבד ממשיך להריץ תהליכונים אחרים בזמן פעולת ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span>.' },
                { id: 'd', text: 'מחיקת שורות מטמון במצב <span dir="ltr" style="unicode-bidi: isolate;">Modified</span> ללא כתיבתן ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>.', isCorrect: false, explanation: 'שורה במצב <span dir="ltr" style="unicode-bidi: isolate;">Modified</span> חייבת להיכתב חזרה (<span dir="ltr" style="unicode-bidi: isolate;">Write-Back</span>) לפני פינויה.' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_3_2_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'במערכת מרובת ליבות עם פרוטוקול <span dir="ltr" style="unicode-bidi: isolate;">MESI</span>, ליבה 0 מחזיקה שורת מטמון במצב <span dir="ltr" style="unicode-bidi: isolate;">Shared (S)</span> וגם ליבה 1 מחזיקה את אותה שורה במצב <span dir="ltr" style="unicode-bidi: isolate;">Shared (S)</span>. מה קורה כאשר תהליכון הרץ על ליבה 0 מבצע כתיבה (<span dir="ltr" style="unicode-bidi: isolate;">Store</span>) למשתנה בתוך שורה זו?',
              options: [
                { id: 'a', text: 'ליבה 0 משדרת אות <span dir="ltr" style="unicode-bidi: isolate;">Read-For-Ownership / Invalidate</span> על האפיק; ליבה 1 קולטת אותו ב-<span dir="ltr" style="unicode-bidi: isolate;">Bus Snooping</span> ומעבירה את השורה אצלה למצב <span dir="ltr" style="unicode-bidi: isolate;">Invalid (I)</span>, וליבה 0 עוברת למצב <span dir="ltr" style="unicode-bidi: isolate;">Modified (M)</span>.', isCorrect: true, explanation: 'תשובה מושלמת! כך פרוטוקול <span dir="ltr" style="unicode-bidi: isolate;">MESI</span> מונע מצב שבו ליבה 1 קוראת ערך מיושן (<span dir="ltr" style="unicode-bidi: isolate;">Stale Data</span>) לאחר הכתיבה של ליבה 0.' },
                { id: 'b', text: 'שתי הליבות נשארות במצב <span dir="ltr" style="unicode-bidi: isolate;">Shared (S)</span> עם ערכים שונים בכל מטמון.', isCorrect: false, explanation: 'מצב כזה יפר את קוהרנטיות המטמון (<span dir="ltr" style="unicode-bidi: isolate;">Cache Coherency</span>).' },
                { id: 'c', text: 'ליבה 0 עוברת למצב <span dir="ltr" style="unicode-bidi: isolate;">Invalid (I)</span> וליבה 1 עוברת למצב <span dir="ltr" style="unicode-bidi: isolate;">Exclusive (E)</span>.', isCorrect: false, explanation: 'הליבה הכותבת (ליבה 0) היא זו שמקבלת בעלות בלעדית ועוברת למצב <span dir="ltr" style="unicode-bidi: isolate;">Modified (M)</span>.' },
                { id: 'd', text: 'המעבד זורק <span dir="ltr" style="unicode-bidi: isolate;">Segmentation Fault</span> כי אסור לכתוב לשורה שהייתה במצב <span dir="ltr" style="unicode-bidi: isolate;">Shared</span>.', isCorrect: false, explanation: 'מותר בהחלט לכתוב; חומרת המטמון מטפלת במעבר מ-<span dir="ltr" style="unicode-bidi: isolate;">S</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">M</span> באופן שקוף.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_3_2_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 2,
              prompt: 'מדוע בפרק 2 (סנכרון תהליכונים), שימוש ב-<span dir="ltr" style="unicode-bidi: isolate;">Spinlock</span> המבצע הוראת <span dir="ltr" style="unicode-bidi: isolate;">TSL / XCHG</span> בלולאה צפופה ללא בדיקת קריאה מקדימה (<span dir="ltr" style="unicode-bidi: isolate;">Test-And-Test-And-Set</span>) פוגע קשות בביצועי מערכת מרובת ליבות?',
              options: [
                { id: 'a', text: 'מכיוון שכל הוראת <span dir="ltr" style="unicode-bidi: isolate;">TSL</span> היא פעולת כתיבה שמכריחה את פרוטוקול <span dir="ltr" style="unicode-bidi: isolate;">MESI</span> לפסול (<span dir="ltr" style="unicode-bidi: isolate;">Invalidate</span>) את שורת המטמון אצל כל שאר הליבות הממתינות ויוצרת סופת תעבורה (<span dir="ltr" style="unicode-bidi: isolate;">Bus Storm</span>).', isCorrect: true, explanation: 'חיבור עמוק בין פרק 1 לפרק 2! ב-<span dir="ltr" style="unicode-bidi: isolate;">Test-And-Test-And-Set</span> הליבות הממתינות קוראות את המנעול במצב <span dir="ltr" style="unicode-bidi: isolate;">Shared (S)</span> מהמטמון המקומי שלהן ב-0 תעבורת אפיק עד שהמנעול באמת משתחרר!' },
                { id: 'b', text: 'מכיוון שהוראת <span dir="ltr" style="unicode-bidi: isolate;">TSL</span> מוחקת את טבלת ה-<span dir="ltr" style="unicode-bidi: isolate;">Inodes</span> בדיסק.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">TSL</span> פועלת על מילה בזיכרון ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>/מטמון ואינה קשורה למערכת הקבצים.' },
                { id: 'c', text: 'מכיוון ש-<span dir="ltr" style="unicode-bidi: isolate;">Spinlock</span> מרדים את התהליכון בתור של הקרנל למשך שעה.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">Spinlock</span> מבצע המתנה פעילה (<span dir="ltr" style="unicode-bidi: isolate;">Busy-Waiting</span>) ואינו מרדים את התהליכון.' },
                { id: 'd', text: 'מכיוון שרק ליבה אחת במחשב יכולה להריץ תהליכונים.', isCorrect: false, explanation: 'מערכות מודרניות מריצות תהליכונים במקביל על כל הליבות. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' }
              ]
            }
          }
        }
      ]
    },
    {
      subchapterId: '1.5',
      chapterNumber: 1,
      circleIndexInChapter: 5,
      title: '1.5 קריאות מערכת (POSIX / xv6), מבנים מונוליתיים מול מיקרו-קרנל ווירטואליזציה',
      unlockedByDefault: true,
      freeJumpEnabled: true,
      simId: 'sim_1_5',
      calculatorId: 'calc_1_5',
      circleBadgeSvgId: 'badge_1_5',
      recommendedStem: 'stem_undertale_boss_finale',
      recommendedSonification: 'deadlock_banker_safe',
      beats: [
        {
          beatId: 'beat_1_5_1',
          id: '1.5_b1',
          subchapterId: '1.5',
          chapterNumber: 1,
          beatIndex: 1,
          totalBeatsInSubchapter: 2,
          title: 'מחזור החיים של fork(), waitpid() ו-execve() במעטפת (Shell)',
          estimatedReadSeconds: 80,
          readingTimeBadge: '⏱️ 80 שניות קריאה',
          simStepIndex: 0,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">איך ה-<span dir="ltr" style="unicode-bidi: isolate;">Shell</span> שלכם מריץ פקודה כמו <span dir="ltr" style="unicode-bidi: isolate;">ls</span>? ב-<span dir="ltr" style="unicode-bidi: isolate;">UNIX / Linux</span> וב-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span> אין פקודה אחת שגם יוצרת תהליך וגם טוענת תוכנית חדשה, אלא הפרדה גאונית לשני שלבים: קודם קוראים ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> שמשכפלת את התהליך הנוכחי לתהליך אב ותהליך בן כמעט זהים. באב <span dir="ltr" style="unicode-bidi: isolate;">fork()</span> מחזירה את ה-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> של הבן, ובבן היא מחזירה <span dir="ltr" style="unicode-bidi: isolate;">0</span>! מיד אחר כך הבן קורא ל-<span dir="ltr" style="unicode-bidi: isolate;">execve()</span> שמחליפה את הקוד והנתונים שלו בתוכנית החדשה, בזמן שהאב ממתין לו עם <span dir="ltr" style="unicode-bidi: isolate;">waitpid()</span>.</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">למה ההפרדה הזו בין <span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">exec()</span> כל כך חזקה בקוד? כי בחלון הקטן שבין <span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">exec()</span>, תהליך הבן יכול לשנות את טבלת ה-<span dir="ltr" style="unicode-bidi: isolate;">File Descriptors</span> שלו — למשל לסגור את <span dir="ltr" style="unicode-bidi: isolate;">fd 1 (stdout)</span> ולפתוח קובץ או <span dir="ltr" style="unicode-bidi: isolate;">pipe()</span> במקומו! כך מימשו ב-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span> הפניית פלט (<span dir="ltr" style="unicode-bidi: isolate;">ls &gt; out.txt</span>) בלי שהתוכנית <span dir="ltr" style="unicode-bidi: isolate;">ls</span> תדע בכלל שהפלט שלה מופנה לקובץ.</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">בממשק <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span>: קריאת המערכת <span dir="ltr" style="unicode-bidi: isolate;">pid = fork()</span> יוצרת תהליך בן היורש עותק של מרחב הכתובות (הממומש ביעילות באמצעות <span dir="ltr" style="unicode-bidi: isolate;">Copy-on-Write</span> על טבלאות הדפים), את טבלת הקבצים הפתוחים (<span dir="ltr" style="unicode-bidi: isolate;">Open File Table References</span>) ואת סביבת העבודה. קריאת <span dir="ltr" style="unicode-bidi: isolate;">execve(path, argv, envp)</span> דורסת את מקטעי ה-<span dir="ltr" style="unicode-bidi: isolate;">Text</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">Data</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">BSS</span> וה-<span dir="ltr" style="unicode-bidi: isolate;">Stack</span> של התהליך הקורא אך <strong>שומרת על אותו <span dir="ltr" style="unicode-bidi: isolate;">PID</span> ועל מצביעי הקבצים הפתוחים</strong> (למעט אלו שסומנו ב-<span dir="ltr" style="unicode-bidi: isolate;">FD_CLOEXEC</span>).</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: מוקש קלאסי במבחן — execve() לא יוצרת תהליך חדש ולא משנה את ה-PID! היא מחליפה את התוכנית בתוך אותו תהליך בדיוק!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">איך ה-<span dir="ltr" style="unicode-bidi: isolate;">Shell</span> שלכם מריץ פקודה כמו <span dir="ltr" style="unicode-bidi: isolate;">ls</span>? ב-<span dir="ltr" style="unicode-bidi: isolate;">UNIX / Linux</span> וב-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span> אין פקודה אחת שגם יוצרת תהליך וגם טוענת תוכנית חדשה, אלא הפרדה גאונית לשני שלבים: קודם קוראים ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> שמשכפלת את התהליך הנוכחי לתהליך אב ותהליך בן כמעט זהים. באב <span dir="ltr" style="unicode-bidi: isolate;">fork()</span> מחזירה את ה-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> של הבן, ובבן היא מחזירה <span dir="ltr" style="unicode-bidi: isolate;">0</span>! מיד אחר כך הבן קורא ל-<span dir="ltr" style="unicode-bidi: isolate;">execve()</span> שמחליפה את הקוד והנתונים שלו בתוכנית החדשה, בזמן שהאב ממתין לו עם <span dir="ltr" style="unicode-bidi: isolate;">waitpid()</span>.</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">למה ההפרדה הזו בין <span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">exec()</span> כל כך חזקה בקוד? כי בחלון הקטן שבין <span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">exec()</span>, תהליך הבן יכול לשנות את טבלת ה-<span dir="ltr" style="unicode-bidi: isolate;">File Descriptors</span> שלו — למשל לסגור את <span dir="ltr" style="unicode-bidi: isolate;">fd 1 (stdout)</span> ולפתוח קובץ או <span dir="ltr" style="unicode-bidi: isolate;">pipe()</span> במקומו! כך מימשו ב-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span> הפניית פלט (<span dir="ltr" style="unicode-bidi: isolate;">ls &gt; out.txt</span>) בלי שהתוכנית <span dir="ltr" style="unicode-bidi: isolate;">ls</span> תדע בכלל שהפלט שלה מופנה לקובץ.</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">בממשק <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span>: קריאת המערכת <span dir="ltr" style="unicode-bidi: isolate;">pid = fork()</span> יוצרת תהליך בן היורש עותק של מרחב הכתובות (הממומש ביעילות באמצעות <span dir="ltr" style="unicode-bidi: isolate;">Copy-on-Write</span> על טבלאות הדפים), את טבלת הקבצים הפתוחים (<span dir="ltr" style="unicode-bidi: isolate;">Open File Table References</span>) ואת סביבת העבודה. קריאת <span dir="ltr" style="unicode-bidi: isolate;">execve(path, argv, envp)</span> דורסת את מקטעי ה-<span dir="ltr" style="unicode-bidi: isolate;">Text</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">Data</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">BSS</span> וה-<span dir="ltr" style="unicode-bidi: isolate;">Stack</span> של התהליך הקורא אך <strong>שומרת על אותו <span dir="ltr" style="unicode-bidi: isolate;">PID</span> ועל מצביעי הקבצים הפתוחים</strong> (למעט אלו שסומנו ב-<span dir="ltr" style="unicode-bidi: isolate;">FD_CLOEXEC</span>).</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: מוקש קלאסי במבחן — execve() לא יוצרת תהליך חדש ולא משנה את ה-PID! היא מחליפה את התוכנית בתוך אותו תהליך בדיוק!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את ערכי ההחזרה של fork() ואת פעולת execve():',
            template: 'לאחר קריאה מוצלחת ל-fork(), תהליך הבן מקבל ערך החזרה [___], ואילו קריאה ל-[___] טוענת תוכנית חדשה תוך שמירה על אותו PID.',
            tokens: ['0', 'execve()', '-1', 'waitpid()'],
            correctAnswer: ['0', 'execve()']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_5_1_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'תהליך עם <span dir="ltr" style="unicode-bidi: isolate;">PID = 4200</span> קורא ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ויוצר תהליך בן עם <span dir="ltr" style="unicode-bidi: isolate;">PID = 4201</span>. מיד לאחר מכן תהליך הבן קורא בהצלחה ל-<span dir="ltr" style="unicode-bidi: isolate;">execve("/bin/ls", argv, envp)</span>. מה יהיה ה-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> של תהליך ה-<span dir="ltr" style="unicode-bidi: isolate;">ls</span> ומה תחזיר הפונקציה <span dir="ltr" style="unicode-bidi: isolate;">execve()</span>?',
              options: [
                { id: 'a', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> יישאר <span dir="ltr" style="unicode-bidi: isolate;">4201</span>, ופונקציית <span dir="ltr" style="unicode-bidi: isolate;">execve()</span> לא תחזור כלל לקוד הקורא (כי תמונת הזיכרון הוחלפה בתוכנית <span dir="ltr" style="unicode-bidi: isolate;">/bin/ls</span>).', isCorrect: true, explanation: 'מדויק לחלוטין! <span dir="ltr" style="unicode-bidi: isolate;">execve()</span> מחליפה את מרחב הכתובות של התהליך הקיים (לכן ה-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> נשאר <span dir="ltr" style="unicode-bidi: isolate;">4201</span>), והיא חוזרת רק אם אירעה שגיאה (עם <span dir="ltr" style="unicode-bidi: isolate;">-1</span>).' },
                { id: 'b', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> ישתנה ל-<span dir="ltr" style="unicode-bidi: isolate;">4202</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">execve()</span> תחזיר <span dir="ltr" style="unicode-bidi: isolate;">0</span>.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">execve()</span> אינה יוצרת תהליך חדש ואינה משנה <span dir="ltr" style="unicode-bidi: isolate;">PID</span>.' },
                { id: 'c', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> יחזור להיות <span dir="ltr" style="unicode-bidi: isolate;">4200</span> והאב יימחק.', isCorrect: false, explanation: 'תהליך האב (<span dir="ltr" style="unicode-bidi: isolate;">4200</span>) ממשיך להתקיים בנפרד.' },
                { id: 'd', text: 'כל הקבצים הפתוחים ייסגרו אוטומטית כולל <span dir="ltr" style="unicode-bidi: isolate;">stdin/stdout</span>.', isCorrect: false, explanation: 'קבצים פתוחים נשמרים מעבר ל-<span dir="ltr" style="unicode-bidi: isolate;">execve()</span> אלא אם סומנו במפורש ב-<span dir="ltr" style="unicode-bidi: isolate;">FD_CLOEXEC</span>.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_5_1_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'כיצד טכניקת <span dir="ltr" style="unicode-bidi: isolate;">Copy-on-Write (COW)</span> מונעת בזבוז זיכרון וזמן מעבד כאשר תהליך גדול קורא ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ומיד אחריו ל-<span dir="ltr" style="unicode-bidi: isolate;">execve()</span>?',
              options: [
                { id: 'a', text: 'הקרנל אינו משכפל את מסגרות ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> הפיזיות ב-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span>, אלא מסמן את הדפים בטבלאות הדפים של האב והבן כ-<span dir="ltr" style="unicode-bidi: isolate;">Read-Only</span>; רק אם אחד מהם יכתוב לדף תתרחש <span dir="ltr" style="unicode-bidi: isolate;">Page Fault</span> שתשכפל את אותו דף בלבד.', isCorrect: true, explanation: 'מצוין! כך קריאה ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ואחריה <span dir="ltr" style="unicode-bidi: isolate;">execve()</span> מעתיקה רק את טבלת הדפים ולא את גיגה-בייטים של הזיכרון הפיזי.' },
                { id: 'b', text: 'הקרנל מעתיק את כל ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> לדיסק הקשיח בזמן <span dir="ltr" style="unicode-bidi: isolate;">fork()</span>.', isCorrect: false, explanation: 'כתיבה לדיסק תהיה איטית פי אלפים; <span dir="ltr" style="unicode-bidi: isolate;">COW</span> פועל בזיכרון ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> באמצעות הרשאות ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span>.' },
                { id: 'c', text: 'האב והבן חולקים את אותו מרחב כתובות לתמיד גם לאחר כתיבה (כמו שני תהליכונים).', isCorrect: false, explanation: 'תהליכים הם מבודדים; כתיבה של הבן מפעילה שכפול של הדף הנכתב כדי לא לשנות את הזיכרון של האב.' },
                { id: 'd', text: '<span dir="ltr" style="unicode-bidi: isolate;">COW</span> מבוצע על ידי בקר הקול בלבד.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">COW</span> מבוצע על ידי ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> ומטפל החטאות הדף בקרנל.' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_5_1_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'נתון קטע קוד ב-C המבצע שתי קריאות רצופות ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ואחריהן פקודת <span dir="ltr" style="unicode-bidi: isolate;">printf("Hi\\n")</span> (כאשר הפלט מרוצף שורתית). כמה פעמים יודפס <span dir="ltr" style="unicode-bidi: isolate;">Hi</span>, ומה קורה אם תהליך בן מסיים (<span dir="ltr" style="unicode-bidi: isolate;">exit</span>) לפני שהאב קרא ל-<span dir="ltr" style="unicode-bidi: isolate;">wait()</span>?',
              options: [
                { id: 'a', text: 'המחרוזת תודפס 4 פעמים (<span dir="ltr" style="unicode-bidi: isolate;">2^2 = 4</span> תהליכים), ותהליך בן שסיים לפני שהאב קרא ל-<span dir="ltr" style="unicode-bidi: isolate;">wait()</span> הופך לתהליך זומבי (<span dir="ltr" style="unicode-bidi: isolate;">Zombie</span>) השומר רשומה בטבלת התהליכים עד שהאב יאסוף את קוד היציאה שלו.', isCorrect: true, explanation: 'פתרון מדויק! <span dir="ltr" style="unicode-bidi: isolate;">k</span> קריאות ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ברצף יוצרות <span dir="ltr" style="unicode-bidi: isolate;">2^k</span> תהליכים, ותהליך שסיים אך טרם נאסף ב-<span dir="ltr" style="unicode-bidi: isolate;">wait()</span> נשאר במצב <span dir="ltr" style="unicode-bidi: isolate;">ZOMBIE</span>.' },
                { id: 'b', text: 'המחרוזת תודפס פעמיים בלבד והבן יימחק מיידית מטבלת התהליכים גם ללא <span dir="ltr" style="unicode-bidi: isolate;">wait()</span>.', isCorrect: false, explanation: 'שתי קריאות ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> יוצרות 4 תהליכים (האב, שני בנים ישירים, ונכד אחד).' },
                { id: 'c', text: 'המחרוזת תודפס 8 פעמים.', isCorrect: false, explanation: '8 תהליכים נוצרים מ-3 קריאות רצופות ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> (<span dir="ltr" style="unicode-bidi: isolate;">2^3 = 8</span>).' },
                { id: 'd', text: 'המערכת תיכנס ל-<span dir="ltr" style="unicode-bidi: isolate;">Deadlock</span> אוטומטי.', isCorrect: false, explanation: 'בקוד זה אין נעילת משאבים משותפים או המתנה מעגלית (<span dir="ltr" style="unicode-bidi: isolate;">Circular Wait</span>), ולכן כל אחד מ-4 התהליכים מדפיס ומסיים ללא <span dir="ltr" style="unicode-bidi: isolate;">Deadlock</span>.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_5_1_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 4,
              prompt: 'בפרק 4 (מערכות קבצים), כאשר תהליך קורא ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span>, כיצד מתנהג היסט הקריאה/כתיבה (<span dir="ltr" style="unicode-bidi: isolate;">File Offset / lseek position</span>) של קובץ שהיה פתוח לפני ה-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span>?',
              options: [
                { id: 'a', text: 'האב והבן חולקים את אותה רשומה בטבלת הקבצים הפתוחים של המערכת (<span dir="ltr" style="unicode-bidi: isolate;">System-Wide Open File Table</span>), ולכן קריאה של הבן מקדמת את ה-<span dir="ltr" style="unicode-bidi: isolate;">File Offset</span> המשותף גם עבור האב!', isCorrect: true, explanation: 'שאלת מבחן קלאסית ב-<span dir="ltr" style="unicode-bidi: isolate;">20594</span>! שכפול טבלת ה-<span dir="ltr" style="unicode-bidi: isolate;">FD</span> ב-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> מעתיק את המצביעים לאותו <span dir="ltr" style="unicode-bidi: isolate;">Open File Description</span> בקרנל שמחזיק את ה-<span dir="ltr" style="unicode-bidi: isolate;">Offset</span> הנוכחי.' },
                { id: 'b', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">Offset</span> מתאפס ל-0 אצל האב והבן.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">Offset</span> נשמר ומשותף דרך טבלת הקבצים הפתוחים של הקרנל.' },
                { id: 'c', text: 'הקובץ נמחק מה-<span dir="ltr" style="unicode-bidi: isolate;">Inode</span> בעת <span dir="ltr" style="unicode-bidi: isolate;">fork()</span>.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> רק מגדילה את מונה ההפניות (<span dir="ltr" style="unicode-bidi: isolate;">refcount</span>) לרשומת הקובץ הפתוח.' },
                { id: 'd', text: 'לכל תהליך נוצר עותק פיזי חדש של הקובץ על הדיסק.', isCorrect: false, explanation: 'הקובץ הפיזי על הדיסק וה-<span dir="ltr" style="unicode-bidi: isolate;">Inode</span> שלו אינם משוכפלים בקריאת <span dir="ltr" style="unicode-bidi: isolate;">fork()</span>; רק מצביעי טבלת ה-<span dir="ltr" style="unicode-bidi: isolate;">File Descriptors</span> בזיכרון הקרנל משותפים.' }
              ]
            }
          }
        },
        {
          beatId: 'beat_1_5_2',
          id: '1.5_b2',
          subchapterId: '1.5',
          chapterNumber: 1,
          beatIndex: 2,
          totalBeatsInSubchapter: 2,
          title: 'קרנל מונוליתי מול מיקרו-קרנל (Microkernel) ווירטואליזציה (Hypervisor Type 1/2 & Containers)',
          estimatedReadSeconds: 85,
          readingTimeBadge: '⏱️ 85 שניות קריאה',
          simStepIndex: 1,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">איך בונים את הקרנל עצמו? בגישה <strong>המונוליתית (<span dir="ltr" style="unicode-bidi: isolate;">Monolithic Kernel</span> — כמו <span dir="ltr" style="unicode-bidi: isolate;">Linux</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span>)</strong>, כל השירותים — מערכת הקבצים, מנהלי ההתקנים (<span dir="ltr" style="unicode-bidi: isolate;">Drivers</span>) והתזמון — רצים יחד ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>. זה מהיר בטירוף, אבל באג בדרייבר של כרטיס קול עלול להפיל את כל המערכת! לעומת זאת, בגישת <strong>המיקרו-קרנל (<span dir="ltr" style="unicode-bidi: isolate;">Microkernel</span> — כמו <span dir="ltr" style="unicode-bidi: isolate;">MINIX 3</span>)</strong>, משאירים בקרנל רק את המינימום ההכרחי (תקשורת <span dir="ltr" style="unicode-bidi: isolate;">IPC</span>, תזמון בסיסי וזיכרון), ומוציאים את הדרייברים ומערכת הקבצים לרוץ כתהליכי שרת מוגנים ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>!</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">ומה ההבדל בין מכונה וירטואלית (<span dir="ltr" style="unicode-bidi: isolate;">VMware / KVM Hypervisor</span>) לבין קונטיינרים (<span dir="ltr" style="unicode-bidi: isolate;">Docker / Linux Namespaces &amp; cgroups</span>)? ב-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span> כל מכונה אורחת מריצה <strong>קרנל שלם משלה</strong> מעל חומרה מדומה (<span dir="ltr" style="unicode-bidi: isolate;">Trap-and-Emulate / VT-x</span>). לעומת זאת, בקונטיינרים כל הקונטיינרים חולקים את <strong>אותו קרנל לינוקס מארח</strong>, והבידוד ביניהם מושג באמצעות <span dir="ltr" style="unicode-bidi: isolate;">Namespaces</span> (לבידוד מרחבי <span dir="ltr" style="unicode-bidi: isolate;">PID, Network, Mount</span>) ו-<span dir="ltr" style="unicode-bidi: isolate;">cgroups</span> (להגבלת צריכת <span dir="ltr" style="unicode-bidi: isolate;">CPU</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>).</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">בניתוח השוואתי: קרנל מונוליתי נהנה מתקורת קריאה נמוכה (קריאת פונקציה ישירה בתוך מרחב הקרנל), אך סובל מפגיעות יציבות (<span dir="ltr" style="unicode-bidi: isolate;">Single Fault Domain</span>). מיקרו-קרנל ממזער את ה-<span dir="ltr" style="unicode-bidi: isolate;">TCB (Trusted Computing Base)</span> ומאפשר התאוששות אוטומטית מדרייבר שקרס (<span dir="ltr" style="unicode-bidi: isolate;">Reincarnation Server</span>), במחיר תקורת החלפות הקשר והעברת הודעות <span dir="ltr" style="unicode-bidi: isolate;">IPC</span> בין תהליכי משתמש.</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: מונוליתי = מהיר מאוד אבל באג בדרייבר מפיל את הקרנל; מיקרו-קרנל = אמין ומבודד (דרייברים ב-User Mode) אבל משלם תקורת הודעות IPC!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">איך בונים את הקרנל עצמו? בגישה <strong>המונוליתית (<span dir="ltr" style="unicode-bidi: isolate;">Monolithic Kernel</span> — כמו <span dir="ltr" style="unicode-bidi: isolate;">Linux</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">xv6</span>)</strong>, כל השירותים — מערכת הקבצים, מנהלי ההתקנים (<span dir="ltr" style="unicode-bidi: isolate;">Drivers</span>) והתזמון — רצים יחד ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>. זה מהיר בטירוף, אבל באג בדרייבר של כרטיס קול עלול להפיל את כל המערכת! לעומת זאת, בגישת <strong>המיקרו-קרנל (<span dir="ltr" style="unicode-bidi: isolate;">Microkernel</span> — כמו <span dir="ltr" style="unicode-bidi: isolate;">MINIX 3</span>)</strong>, משאירים בקרנל רק את המינימום ההכרחי (תקשורת <span dir="ltr" style="unicode-bidi: isolate;">IPC</span>, תזמון בסיסי וזיכרון), ומוציאים את הדרייברים ומערכת הקבצים לרוץ כתהליכי שרת מוגנים ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>!</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">ומה ההבדל בין מכונה וירטואלית (<span dir="ltr" style="unicode-bidi: isolate;">VMware / KVM Hypervisor</span>) לבין קונטיינרים (<span dir="ltr" style="unicode-bidi: isolate;">Docker / Linux Namespaces &amp; cgroups</span>)? ב-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span> כל מכונה אורחת מריצה <strong>קרנל שלם משלה</strong> מעל חומרה מדומה (<span dir="ltr" style="unicode-bidi: isolate;">Trap-and-Emulate / VT-x</span>). לעומת זאת, בקונטיינרים כל הקונטיינרים חולקים את <strong>אותו קרנל לינוקס מארח</strong>, והבידוד ביניהם מושג באמצעות <span dir="ltr" style="unicode-bidi: isolate;">Namespaces</span> (לבידוד מרחבי <span dir="ltr" style="unicode-bidi: isolate;">PID, Network, Mount</span>) ו-<span dir="ltr" style="unicode-bidi: isolate;">cgroups</span> (להגבלת צריכת <span dir="ltr" style="unicode-bidi: isolate;">CPU</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>).</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">בניתוח השוואתי: קרנל מונוליתי נהנה מתקורת קריאה נמוכה (קריאת פונקציה ישירה בתוך מרחב הקרנל), אך סובל מפגיעות יציבות (<span dir="ltr" style="unicode-bidi: isolate;">Single Fault Domain</span>). מיקרו-קרנל ממזער את ה-<span dir="ltr" style="unicode-bidi: isolate;">TCB (Trusted Computing Base)</span> ומאפשר התאוששות אוטומטית מדרייבר שקרס (<span dir="ltr" style="unicode-bidi: isolate;">Reincarnation Server</span>), במחיר תקורת החלפות הקשר והעברת הודעות <span dir="ltr" style="unicode-bidi: isolate;">IPC</span> בין תהליכי משתמש.</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: מונוליתי = מהיר מאוד אבל באג בדרייבר מפיל את הקרנל; מיקרו-קרנל = אמין ומבודד (דרייברים ב-User Mode) אבל משלם תקורת הודעות IPC!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את ההבחנה בין מיקרו-קרנל לקונטיינרים:',
            template: 'בארכיטקטורת [___] מנהלי ההתקנים רצים ב-User Mode ומתקשרים ב-IPC, ואילו בקונטיינרים של Docker הבידוד מבוסס על [___] על גבי אותו קרנל מארח.',
            tokens: ['Microkernel', 'Namespaces & cgroups', 'Monolithic BIOS', 'DMA Spooling'],
            correctAnswer: ['Microkernel', 'Namespaces & cgroups']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_5_2_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'מהו היתרון המרכזי של ארכיטקטורת מיקרו-קרנל (<span dir="ltr" style="unicode-bidi: isolate;">Microkernel</span>) דוגמת <span dir="ltr" style="unicode-bidi: isolate;">MINIX 3</span> לעומת קרנל מונוליתי?',
              options: [
                { id: 'a', text: 'אמינות ושרידות גבוהה: מנהלי ההתקנים ומערכת הקבצים רצים כתהליכים נפרדים ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>, כך שבאג של דריסת מצביע בדרייבר אינו מפיל את הקרנל כולו.', isCorrect: true, explanation: 'מדויק! במיקרו-קרנל כל שירות מערכת מבודד במרחב כתובות משלו ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> וניתן להפעלה מחדש במקרה של תקלה.' },
                { id: 'b', text: 'ביטול מוחלט של הצורך בהחלפות הקשר (<span dir="ltr" style="unicode-bidi: isolate;">Context Switches</span>).', isCorrect: false, explanation: 'להפך — מיקרו-קרנל דורש יותר החלפות הקשר והעברת הודעות <span dir="ltr" style="unicode-bidi: isolate;">IPC</span> בין תהליכי השרת.' },
                { id: 'c', text: 'הרצת כל אפליקציות המשתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>.', isCorrect: false, explanation: 'אפליקציות משתמש ושרתי המערכת רצים ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>.' },
                { id: 'd', text: 'חוסר צורך ב-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> או בטבלאות דפים.', isCorrect: false, explanation: 'המיקרו-קרנל מסתמך באופן הדוק על ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> כדי לבודד את תהליכי השרת זה מזה.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_5_2_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'כיצד עובד מנגנון <span dir="ltr" style="unicode-bidi: isolate;">Trap-and-Emulate</span> בווירטואליזציה קלאסית כאשר מערכת ההפעלה האורחת (<span dir="ltr" style="unicode-bidi: isolate;">Guest OS</span>) מנסה לבצע הוראה חסויה?',
              options: [
                { id: 'a', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">Guest OS</span> רצה ברמת הרשאה מופחתת, ולכן ניסיון שלה לבצע הוראה חסויה גורם ל-<span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> אל ה-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span>, שבודק ומדמה את הפעולה על המצב הווירטואלי של המכונה האורחת.', isCorrect: true, explanation: 'נכון מאוד! כך ה-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span> שומר על שליטה מלאה בחומרה הפיזית מבלי שה-<span dir="ltr" style="unicode-bidi: isolate;">Guest OS</span> תוכל לשנות ישירות את אוגרי המעבד הפיזיים.' },
                { id: 'b', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">Guest OS</span> מכבה את ה-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span> ועוברת ל-<span dir="ltr" style="unicode-bidi: isolate;">Ring 0</span> הפיזי ללא פיקוח.', isCorrect: false, explanation: 'מכונה אורחת אינה מורשית לעקוף את ה-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span>.' },
                { id: 'c', text: 'ההוראה מתבצעת על ידי בקר הקול.', isCorrect: false, explanation: 'לכידת ההוראה החסויה והדמייתה (<span dir="ltr" style="unicode-bidi: isolate;">Trap-and-Emulate</span>) מבוצעות על ידי ה-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor (VMM)</span> הרץ במצב מועדף על המעבד המרכזי.' },
                { id: 'd', text: 'המכונה האורחת נמחקת מהזיכרון בכל קריאת מערכת.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span> מדמה את ההוראה ומחזיר את השליטה ל-<span dir="ltr" style="unicode-bidi: isolate;">Guest OS</span>.' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_5_2_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'מדוע קונטיינר של <span dir="ltr" style="unicode-bidi: isolate;">Docker</span> עולה תוך עשרות מילי-שניות וצורך מעט מאוד זיכרון <span dir="ltr" style="unicode-bidi: isolate;">RAM</span> בהשוואה למכונה וירטואלית מלאה (<span dir="ltr" style="unicode-bidi: isolate;">Full VM</span>)?',
              options: [
                { id: 'a', text: 'מכיוון שקונטיינר אינו מאתחל <span dir="ltr" style="unicode-bidi: isolate;">Guest OS Kernel</span> נפרד ואינו מדמה חומרה וירטואלית, אלא מריץ תהליכים ותהליכונים רגילים על הקרנל המארח תחת בידוד <span dir="ltr" style="unicode-bidi: isolate;">Namespaces</span> והגבלת <span dir="ltr" style="unicode-bidi: isolate;">cgroups</span>.', isCorrect: true, explanation: 'סינתזה מדויקת! קונטיינר הוא למעשה קבוצת תהליכים מבודדת על אותו קרנל מארח, אך בשל כך הוא גם חייב לחלוק את אותה ארכיטקטורת קרנל (למשל לינוקס).' },
                { id: 'b', text: 'מכיוון שקונטיינרים רצים ללא זיכרון וירטואלי וללא טבלאות דפים.', isCorrect: false, explanation: 'תהליכים בתוך קונטיינר משתמשים בזיכרון וירטואלי ובטבלאות דפים כמו כל תהליך אחר.' },
                { id: 'c', text: 'מכיוון שקונטיינר יכול להריץ קרנל של <span dir="ltr" style="unicode-bidi: isolate;">Windows NT</span> ישירות ללא תרגום על קרנל <span dir="ltr" style="unicode-bidi: isolate;">Linux</span> ללא <span dir="ltr" style="unicode-bidi: isolate;">VM</span>.', isCorrect: false, explanation: 'קונטיינרים חולקים את הקרנל של המארח; כדי להריץ קרנל שונה נדרשת וירטואליזציה (<span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span>).' },
                { id: 'd', text: 'מכיוון שקונטיינרים רצים כולם בתוך ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> בלבד.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> הוא מטמון קטן לתרגום כתובות דפים בלבד.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_5_2_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 3,
              prompt: 'כיצד מתמודד <span dir="ltr" style="unicode-bidi: isolate;">Hypervisor</span> עם תרגום כתובות זיכרון וירטואלי של מכונה אורחת (<span dir="ltr" style="unicode-bidi: isolate;">Guest Virtual -> Guest Physical -> Host Physical</span>)?',
              options: [
                { id: 'a', text: 'באמצעות דפדוף דו-ממדי בחומרה (<span dir="ltr" style="unicode-bidi: isolate;">Nested / Extended Page Tables — EPT</span>) או באמצעות טבלאות דפים מוצללות (<span dir="ltr" style="unicode-bidi: isolate;">Shadow Page Tables</span>) הממפות כתובת וירטואלית אורחת למסגרת פיזית של המארח.', isCorrect: true, explanation: 'חיבור מושלם לפרק הזיכרון הווירטואלי! תמיכת חומרה ב-<span dir="ltr" style="unicode-bidi: isolate;">EPT / NPT</span> מאפשרת ל-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> לבצע את התרגום הדו-שלבי ללא <span dir="ltr" style="unicode-bidi: isolate;">VM Exit</span> בכל שינוי טבלת דפים.' },
                { id: 'b', text: 'באמצעות ביטול ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> במעבד המארח.', isCorrect: false, explanation: 'ביטול ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> ימנע בידוד זיכרון בין המכונות הווירטואליות.' },
                { id: 'c', text: 'באמצעות אלגוריתם <span dir="ltr" style="unicode-bidi: isolate;">SSTF</span> של זרוע הדיסק.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">SSTF</span> מתזמן בקשות דיסק ואינו מתרגם כתובות זיכרון.' },
                { id: 'd', text: 'באמצעות העתקת כל הזיכרון לאוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span>.', isCorrect: false, explanation: 'אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> הוא אוגר בקרה של מילה בודדת.' }
              ]
            }
          }
        }
      ]
    },
    {
      subchapterId: '1.2',
      chapterNumber: 1,
      circleIndexInChapter: 2,
      title: '1.2 היסטוריית מערכות ההפעלה: מ-Batch ו-Spooling ועד MULTICS, UNIX ו-Linux',
      unlockedByDefault: true,
      freeJumpEnabled: true,
      simId: 'sim_1_2',
      calculatorId: 'calc_1_2',
      circleBadgeSvgId: 'badge_1_2',
      recommendedStem: 'stem_minecraft_ambient_calm',
      recommendedSonification: 'disk_scan',
      beats: [
        {
          beatId: 'beat_1_2_1',
          id: '1.2_b1',
          subchapterId: '1.2',
          chapterNumber: 1,
          beatIndex: 1,
          totalBeatsInSubchapter: 1,
          title: 'מערכות אצווה (Batch), Spooling והولדת UNIX ו-POSIX',
          estimatedReadSeconds: 75,
          readingTimeBadge: '⏱️ 75 שניות קריאה',
          simStepIndex: 0,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">בדור השני מחשבי מרכז (<span dir="ltr" style="unicode-bidi: isolate;">Mainframes</span>) קראו כרטיסים מנוקבים דרך סרט מגנטי במצב אצווה (<span dir="ltr" style="unicode-bidi: isolate;">Batch</span>). בדור השלישי נכנס מנגנון ה-<span dir="ltr" style="unicode-bidi: isolate;">Spooling</span> שהזרים עבודות ישירות מהדיסק לזיכרון, וממנו צמחו <span dir="ltr" style="unicode-bidi: isolate;">CTSS</span>, <span dir="ltr" style="unicode-bidi: isolate;">MULTICS</span> ובהמשך <span dir="ltr" style="unicode-bidi: isolate;">UNIX</span> של תומפסון וריצ׳י ותקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> שמאפשר לתוכניות לרוץ על מערכות הפעלה שונות באמצעות ממשק קריאות מערכת אחיד!</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">כשאנחנו כותבים קוד ב-<span dir="ltr" style="unicode-bidi: isolate;">C</span> שמשתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">pthread_create</span> ליצירת תהליכונים או ב-<span dir="ltr" style="unicode-bidi: isolate;">open/read/write</span>, אנחנו נשענים על תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX (IEEE 1003)</span>. בקרנל החינוכי <span dir="ltr" style="unicode-bidi: isolate;">xv6</span> (שמבוסס על <span dir="ltr" style="unicode-bidi: isolate;">UNIX V6</span> על ארכיטקטורת <span dir="ltr" style="unicode-bidi: isolate;">RISC-V</span>), כל עקרונות הליבה של דור שלישי ורביעי ממומשים בכמה אלפי שורות קוד נקיות שקל לנתח שורה-שורה.</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX (Portable Operating System Interface)</span> מגדיר את החוזה הפורמלי ברמת קוד המקור (<span dir="ltr" style="unicode-bidi: isolate;">API</span>) בין תוכניות המשתמש לבין מערכת ההפעלה, לרבות ניהול תהליכים, ניהול תהליכונים (<span dir="ltr" style="unicode-bidi: isolate;">pthreads</span>), אותות (<span dir="ltr" style="unicode-bidi: isolate;">Signals</span>) ופעולות קלט/פלט.</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: Spooling = Simultaneous Peripheral Operations On Line — טעינת עבודות לדיסק במקביל לחישוב המעבד!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">בדור השני מחשבי מרכז (<span dir="ltr" style="unicode-bidi: isolate;">Mainframes</span>) קראו כרטיסים מנוקבים דרך סרט מגנטי במצב אצווה (<span dir="ltr" style="unicode-bidi: isolate;">Batch</span>). בדור השלישי נכנס מנגנון ה-<span dir="ltr" style="unicode-bidi: isolate;">Spooling</span> שהזרים עבודות ישירות מהדיסק לזיכרון, וממנו צמחו <span dir="ltr" style="unicode-bidi: isolate;">CTSS</span>, <span dir="ltr" style="unicode-bidi: isolate;">MULTICS</span> ובהמשך <span dir="ltr" style="unicode-bidi: isolate;">UNIX</span> של תומפסון וריצ׳י ותקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> שמאפשר לתוכניות לרוץ על מערכות הפעלה שונות באמצעות ממשק קריאות מערכת אחיד!</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">כשאנחנו כותבים קוד ב-<span dir="ltr" style="unicode-bidi: isolate;">C</span> שמשתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">pthread_create</span> ליצירת תהליכונים או ב-<span dir="ltr" style="unicode-bidi: isolate;">open/read/write</span>, אנחנו נשענים על תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX (IEEE 1003)</span>. בקרנל החינוכי <span dir="ltr" style="unicode-bidi: isolate;">xv6</span> (שמבוסס על <span dir="ltr" style="unicode-bidi: isolate;">UNIX V6</span> על ארכיטקטורת <span dir="ltr" style="unicode-bidi: isolate;">RISC-V</span>), כל עקרונות הליבה של דור שלישי ורביעי ממומשים בכמה אלפי שורות קוד נקיות שקל לנתח שורה-שורה.</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX (Portable Operating System Interface)</span> מגדיר את החוזה הפורמלי ברמת קוד המקור (<span dir="ltr" style="unicode-bidi: isolate;">API</span>) בין תוכניות המשתמש לבין מערכת ההפעלה, לרבות ניהול תהליכים, ניהול תהליכונים (<span dir="ltr" style="unicode-bidi: isolate;">pthreads</span>), אותות (<span dir="ltr" style="unicode-bidi: isolate;">Signals</span>) ופעולות קלט/פלט.</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: Spooling = Simultaneous Peripheral Operations On Line — טעינת עבודות לדיסק במקביל לחישוב המעבד!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את המונחים ההיסטוריים של מערכות ההפעלה:',
            template: 'מנגנון [___] מאפשר קריאת עבודות לדיסק במקביל לריצת המעבד, ותקן [___] מגדיר ממשק קריאות מערכת נייד בין מערכות UNIX.',
            tokens: ['Spooling', 'POSIX', 'BIOS', 'TLB'],
            correctAnswer: ['Spooling', 'POSIX']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_2_1_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'מהי התרומה המרכזית של מנגנון <span dir="ltr" style="unicode-bidi: isolate;">Spooling</span> בדור השלישי של מערכות ההפעלה?',
              options: [
                { id: 'a', text: 'אפשרות לקרוא עבודות חדשות מכרטיסים מנוקבים אל תור בדיסק במקביל לריצת עבודות קיימות ב-<span dir="ltr" style="unicode-bidi: isolate;">CPU</span>, ובכך לבטל את ההמתנה לסרטים מגנטיים חיצוניים.', isCorrect: true, explanation: 'מדויק! <span dir="ltr" style="unicode-bidi: isolate;">Spooling</span> חיבר בין התקני הקלט/פלט האיטיים לבין הדיסק המהיר ברקע והניח את התשתית ל-<span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span>.' },
                { id: 'b', text: 'ביטול הצורך בזיכרון <span dir="ltr" style="unicode-bidi: isolate;">RAM</span>.', isCorrect: false, explanation: 'עבודות עדיין חייבות להיטען ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> כדי לרוץ על המעבד.' },
                { id: 'c', text: 'הרצת כל התוכניות ללא מערכת הפעלה כלל.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">Spooling</span> הוא שירות המנוהל על ידי מערכת ההפעלה.' },
                { id: 'd', text: 'החלפת המעבד בבקר תצוגה גרפי.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">Spooling</span> עוסק בניהול תורי קלט/פלט והדפסה על גבי דיסק.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_2_1_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'כיצד תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> קשור לתפקיד מערכת ההפעלה כמכונה מורחבת (<span dir="ltr" style="unicode-bidi: isolate;">Extended Machine</span>) מעיגול <span dir="ltr" style="unicode-bidi: isolate;">1.1</span>?',
              options: [
                { id: 'a', text: 'תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> מתקנן את ממשק קריאות המערכת והספריות (כגון <span dir="ltr" style="unicode-bidi: isolate;">fork, read, write, pthreads</span>) שהמכונה המורחבת חושפת לתוכניות המשתמש.', isCorrect: true, explanation: 'נכון מאוד! בזכות <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> קוד מקור ב-C יכול להתקמפל ולרוץ על מערכות הפעלה שונות התומכות באותה הפשטה.' },
                { id: 'b', text: 'תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> קובע את מתח החשמל של ספק הכוח.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> הוא תקן תוכנה לממשק מערכת ההפעלה.' },
                { id: 'c', text: 'תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> אוסר על שימוש בתהליכונים.', isCorrect: false, explanation: 'להפך, תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX Threads (pthreads)</span> הוא התקן המרכזי לתהליכונים.' },
                { id: 'd', text: 'תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> מחייב שימוש בכרטיסים מנוקבים.', isCorrect: false, explanation: 'התקן מגדיר מערכות הפעלה מודרניות מבוססות קבצים ותהליכים. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_2_1_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'מדוע מעבר ממערכת <span dir="ltr" style="unicode-bidi: isolate;">Spooling</span> חד-תכנותית למערכת <span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span> חייב הוספת תמיכת חומרה בהגנת זיכרון (<span dir="ltr" style="unicode-bidi: isolate;">Base/Limit Registers</span> או <span dir="ltr" style="unicode-bidi: isolate;">MMU</span>) והפרדת <span dir="ltr" style="unicode-bidi: isolate;">User/Kernel Mode</span>?',
              options: [
                { id: 'a', text: 'מכיוון שכאשר מספר עבודות שוהות ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> בו-זמנית, באג או קוד זדוני בעבודה אחת עלול לקרוא או לדרוס זיכרון של עבודה אחרת או של מערכת ההפעלה ללא בידוד חומרתי.', isCorrect: true, explanation: 'תשובה מדויקת! ללא הגנת חומרה (<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> וסיבית מצב ב-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span>), לא ניתן להבטיח בידוד בין תהליכים השוהים יחד ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>.' },
                { id: 'b', text: 'מכיוון שדיסק קשיח אינו יכול לפעול ללא שני מסכים.', isCorrect: false, explanation: 'אין קשר בין מסכים להגנת זיכרון ב-<span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span>.' },
                { id: 'c', text: 'מכיוון שב-<span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span> אין שימוש במעבד כלל.', isCorrect: false, explanation: 'במערכת <span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span> המעבד (<span dir="ltr" style="unicode-bidi: isolate;">CPU</span>) הוא המשאב המרכזי המשותף בממד הזמן בין כל העבודות השוהות ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span>.' },
                { id: 'd', text: 'כדי למנוע מתוכניות להשתמש במשתנים מקומיים.', isCorrect: false, explanation: 'משתנים מקומיים מוקצים כרגיל על מחסנית התהליכון (<span dir="ltr" style="unicode-bidi: isolate;">Thread Stack</span>) ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>, והגנת הזיכרון נועדה לבודד בין תהליכים שונים ולא למנוע הקצאת משתנים.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_2_1_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 2,
              prompt: 'כיצד מימוש ספריית <span dir="ltr" style="unicode-bidi: isolate;">pthreads</span> ב-<span dir="ltr" style="unicode-bidi: isolate;">Linux</span> מודרני משלב בין מרחב המשתמש לקרנל (פרק 2)?',
              options: [
                { id: 'a', text: 'באמצעות מודל <span dir="ltr" style="unicode-bidi: isolate;">1:1</span> שבו כל תהליכון <span dir="ltr" style="unicode-bidi: isolate;">pthread</span> ממופה לתהליכון קרנל באמצעות קריאת המערכת <span dir="ltr" style="unicode-bidi: isolate;">clone()</span> ומתוזמן ישירות על ליבות המעבד.', isCorrect: true, explanation: 'מצוין! ב-<span dir="ltr" style="unicode-bidi: isolate;">NPTL (Native POSIX Thread Library)</span> ב-<span dir="ltr" style="unicode-bidi: isolate;">Linux</span>, קריאה ל-<span dir="ltr" style="unicode-bidi: isolate;">pthread_create</span> מפעילה את <span dir="ltr" style="unicode-bidi: isolate;">clone(CLONE_VM | CLONE_FILES | ...)</span>.' },
                { id: 'b', text: 'כל תהליכוני ה-<span dir="ltr" style="unicode-bidi: isolate;">pthreads</span> רצים על סרט מגנטי.', isCorrect: false, explanation: 'תהליכונים רצים בזיכרון ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> ועל ליבות המעבד.' },
                { id: 'c', text: 'אין תמיכה ב-<span dir="ltr" style="unicode-bidi: isolate;">Mutex</span> בתקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span>.', isCorrect: false, explanation: 'תקן <span dir="ltr" style="unicode-bidi: isolate;">POSIX</span> כולל את <span dir="ltr" style="unicode-bidi: isolate;">pthread_mutex_lock / unlock</span>.' },
                { id: 'd', text: 'כל תהליכון מקבל מרחב כתובות נפרד ומבודד לחלוטין.', isCorrect: false, explanation: 'תהליכונים באותו תהליך חולקים את אותו מרחב כתובות. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' }
              ]
            }
          }
        }
      ]
    },
    {
      subchapterId: '1.4',
      chapterNumber: 1,
      circleIndexInChapter: 4,
      title: '1.4 גן החיות של מערכות ההפעלה ומושגי היסוד: תהליכים, מרחבי כתובות, קבצים והרשאות',
      unlockedByDefault: true,
      freeJumpEnabled: true,
      simId: 'sim_1_4',
      calculatorId: 'calc_1_4',
      circleBadgeSvgId: 'badge_1_4',
      recommendedStem: 'stem_ftl_kernel_lab',
      recommendedSonification: 'fs_inode_indirect',
      beats: [
        {
          beatId: 'beat_1_4_1',
          id: '1.4_b1',
          subchapterId: '1.4',
          chapterNumber: 1,
          beatIndex: 1,
          totalBeatsInSubchapter: 1,
          title: 'מערכות זמן-אמת (Hard vs. Soft Real-Time), טבלת התהליכים ועץ הקבצים',
          estimatedReadSeconds: 75,
          readingTimeBadge: '⏱️ 75 שניות קריאה',
          simStepIndex: 0,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">לא כל מערכות ההפעלה נולדו לאותה מטרה: מערכת הפעלה של רכב אוטונומי או קוצב לב היא <strong>מערכת זמן-אמת קשיחה (<span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span>)</strong> שבה איחור בדדליין של מילי-שנייה עלול להיות קטלני, בעוד שנגן וידאו או סטרימינג אודיו הוא <strong>זמן-אמת רך (<span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span>)</strong> שבו איחור רגעי רק יגרום לקפיצה קטנה בפריים או בצליל.</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">ובתוך כל מערכת כזו, הקרנל מחזיק את <strong>טבלת התהליכים (<span dir="ltr" style="unicode-bidi: isolate;">Process Table / PCB</span>)</strong> ששומרת לכל תהליך את אוגרי המעבד, מפת הזיכרון, טבלת הקבצים הפתוחים, והרשאות ה-<span dir="ltr" style="unicode-bidi: isolate;">UID / GID</span> שלו, לצד מערכת קבצים היררכית עם נתיבים מוחלטים ויחסיים וצינורות תקשורת (<span dir="ltr" style="unicode-bidi: isolate;">Pipes</span>) בין תהליכים.</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">במערכת <span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> עמידה בחסם הזמן העליון (<span dir="ltr" style="unicode-bidi: isolate;">Deterministic Deadline</span>) היא תנאי הכרחי לנכונות החישוב. לעומת זאת, במערכת <span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span> אי-עמידה בדדליין פוגעת באיכות השירות (<span dir="ltr" style="unicode-bidi: isolate;">QoS</span>) אך אינה גורמת לכשל מערכתי קטסטרופלי.</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: Hard Real-Time = בלימת חירום ברכב (אסור לפספס דדליין לעולם!); Soft Real-Time = סטרימינג של וידאו או מוזיקה!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">לא כל מערכות ההפעלה נולדו לאותה מטרה: מערכת הפעלה של רכב אוטונומי או קוצב לב היא <strong>מערכת זמן-אמת קשיחה (<span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span>)</strong> שבה איחור בדדליין של מילי-שנייה עלול להיות קטלני, בעוד שנגן וידאו או סטרימינג אודיו הוא <strong>זמן-אמת רך (<span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span>)</strong> שבו איחור רגעי רק יגרום לקפיצה קטנה בפריים או בצליל.</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">ובתוך כל מערכת כזו, הקרנל מחזיק את <strong>טבלת התהליכים (<span dir="ltr" style="unicode-bidi: isolate;">Process Table / PCB</span>)</strong> ששומרת לכל תהליך את אוגרי המעבד, מפת הזיכרון, טבלת הקבצים הפתוחים, והרשאות ה-<span dir="ltr" style="unicode-bidi: isolate;">UID / GID</span> שלו, לצד מערכת קבצים היררכית עם נתיבים מוחלטים ויחסיים וצינורות תקשורת (<span dir="ltr" style="unicode-bidi: isolate;">Pipes</span>) בין תהליכים.</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">במערכת <span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> עמידה בחסם הזמן העליון (<span dir="ltr" style="unicode-bidi: isolate;">Deterministic Deadline</span>) היא תנאי הכרחי לנכונות החישוב. לעומת זאת, במערכת <span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span> אי-עמידה בדדליין פוגעת באיכות השירות (<span dir="ltr" style="unicode-bidi: isolate;">QoS</span>) אך אינה גורמת לכשל מערכתי קטסטרופלי.</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: Hard Real-Time = בלימת חירום ברכב (אסור לפספס דדליין לעולם!); Soft Real-Time = סטרימינג של וידאו או מוזיקה!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את סוג מערכת זמן-האמת ומבנה הנתונים של התהליך בקרנל:',
            template: 'מערכת בקרת טיסה המחייבת עמידה דטרמיניסטית בדדליין היא [___], והקרנל שומר את מצב כל תהליך ברשומת ה-[___].',
            tokens: ['Hard Real-Time', 'PCB (Process Table Entry)', 'Soft Real-Time', 'TLB'],
            correctAnswer: ['Hard Real-Time', 'PCB (Process Table Entry)']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_4_1_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'מהו ההבדל המגדיר בין מערכת <span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> לבין מערכת <span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span>?',
              options: [
                { id: 'a', text: 'ב-<span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> החמצת מועד סיום (<span dir="ltr" style="unicode-bidi: isolate;">Deadline</span>) מהווה כשל מערכתי מוחלט, ואילו ב-<span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span> חריגה אקראית רק פוגעת זמנית באיכות השירות (כמו השמטת פריים בווידאו).', isCorrect: true, explanation: 'מדויק! מערכות <span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> מתוכננות עם זמני תגובה חסומים מראש ללא רכיבים בלתי צפויים.' },
                { id: 'b', text: '<span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> רצה רק על שרתים בענן ואילו <span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span> רצה רק על מיקרו-בקרים.', isCorrect: false, explanation: 'דווקא מיקרו-בקרים ומערכות משובצות מחשב מריצים לרוב מערכות <span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span>.' },
                { id: 'c', text: 'ב-<span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> אין שימוש במעבד כלל.', isCorrect: false, explanation: 'המעבד מתוזמן בקפדנות לפי עדיפויות זמן-אמת. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' },
                { id: 'd', text: '<span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span> אוסרת על השמעת אודיו.', isCorrect: false, explanation: 'עיבוד אודיו ומולטימדיה הוא הדוגמה הקלאסית ל-<span dir="ltr" style="unicode-bidi: isolate;">Soft Real-Time</span>.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_4_1_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'מדוע במערכות <span dir="ltr" style="unicode-bidi: isolate;">Hard Real-Time</span> נמנעים לרוב משימוש בדפדוף לפי דרישה (<span dir="ltr" style="unicode-bidi: isolate;">Demand Paging</span>) לדיסק איטי?',
              options: [
                { id: 'a', text: 'מכיוון שהחטאת דף (<span dir="ltr" style="unicode-bidi: isolate;">Page Fault</span>) גוררת גישה לדיסק שזמנה ארוך ובלתי-דטרמיניסטי, מה שעלול לגרום להחמצת ה-<span dir="ltr" style="unicode-bidi: isolate;">Deadline</span> הקשיח.', isCorrect: true, explanation: 'חיבור מצוין! במערכות זמן-אמת קשיחות נועלים את דפי הזיכרון ב-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> (<span dir="ltr" style="unicode-bidi: isolate;">mlock</span>) כדי להבטיח זמני גישה צפויים.' },
                { id: 'b', text: 'מכיוון שאין להן אוגר <span dir="ltr" style="unicode-bidi: isolate;">PC</span>.', isCorrect: false, explanation: 'לכל מעבד יש אוגר <span dir="ltr" style="unicode-bidi: isolate;">PC</span>.' },
                { id: 'c', text: 'מכיוון שהן אינן תומכות בפסיקות חומרה.', isCorrect: false, explanation: 'הן מסתמכות על פסיקות חומרה מהירות עם השהיה מינימלית. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' },
                { id: 'd', text: 'מכיוון שהן כותבות רק לסרטים מגנטיים.', isCorrect: false, explanation: 'סרטים מגנטיים איטיים אף יותר ואינם מתאימים לזמן-אמת. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_4_1_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'אילו מהנתונים הבאים חייבים להישמר ב-<span dir="ltr" style="unicode-bidi: isolate;">PCB</span> ברמת התהליך, ואילו חייבים להישמר בנפרד עבור כל תהליכון (<span dir="ltr" style="unicode-bidi: isolate;">TCB</span>) בתוך אותו תהליך?',
              options: [
                { id: 'a', text: 'מרחב הכתובות וטבלת הקבצים הפתוחים משותפים ברמת התהליך (<span dir="ltr" style="unicode-bidi: isolate;">PCB</span>), ואילו אוגרי ה-<span dir="ltr" style="unicode-bidi: isolate;">PC</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> והמחסנית נשמרים בנפרד לכל תהליכון (<span dir="ltr" style="unicode-bidi: isolate;">TCB</span>).', isCorrect: true, explanation: 'הפרדה מדויקת! כל תהליכון מריץ זרם פקודות עצמאי ולכן זקוק ל-<span dir="ltr" style="unicode-bidi: isolate;">PC, SP, Registers</span> ומחסנית משלו, אך חולק את הזיכרון והקבצים עם שאר התהליכונים בתהליך.' },
                { id: 'b', text: 'כל תהליכון מקבל טבלת דפים נפרדת ו-<span dir="ltr" style="unicode-bidi: isolate;">PID</span> שונה לחלוטין ללא שיתוף זיכרון.', isCorrect: false, explanation: 'זהו תיאור של תהליכים נפרדים, לא של תהליכונים באותו תהליך. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' },
                { id: 'c', text: 'כל התהליכונים בתהליך חולקים את אותו אוגר <span dir="ltr" style="unicode-bidi: isolate;">SP</span> ואת אותה מחסנית בדיוק.', isCorrect: false, explanation: 'שיתוף אותה מחסנית ואותו <span dir="ltr" style="unicode-bidi: isolate;">SP</span> בין תהליכונים הרצים במקביל ישחית מיד את מסגרות הקריאה.' },
                { id: 'd', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">PCB</span> נשמר כולו בתוך אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span>.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">PCB</span> הוא מבנה נתונים רחב בזיכרון הקרנל.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_4_1_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 2,
              prompt: 'כיצד עובד צינור תקשורת (<span dir="ltr" style="unicode-bidi: isolate;">Pipe</span>) בין שני תהליכים ב-<span dir="ltr" style="unicode-bidi: isolate;">UNIX</span> כאשר התהליך הקורא מנסה לקרוא מצינור ריק?',
              options: [
                { id: 'a', text: 'הקרנל מעביר את התהליכון הקורא למצב חסום (<span dir="ltr" style="unicode-bidi: isolate;">Blocked / Sleep</span>) עד שהתהליך הכותב יכתוב נתונים לצינור או יסגור את קצה הכתיבה (שאז <span dir="ltr" style="unicode-bidi: isolate;">read</span> תחזיר <span dir="ltr" style="unicode-bidi: isolate;">0 / EOF</span>).', isCorrect: true, explanation: 'מדויק! ה-<span dir="ltr" style="unicode-bidi: isolate;">Pipe</span> הוא חוצץ טבעתי בזיכרון הקרנל המסנכרן אוטומטית בין יצרן לצרכן.' },
                { id: 'b', text: 'המעבד נכבה מיידית.', isCorrect: false, explanation: 'המעבד אינו נכבה אלא מבצע החלפת הקשר (<span dir="ltr" style="unicode-bidi: isolate;">Context Switch</span>) ומתזמן תהליכון אחר שמצבו <span dir="ltr" style="unicode-bidi: isolate;">Ready</span> בזמן שהתהליכון הקורא ממתין במצב <span dir="ltr" style="unicode-bidi: isolate;">Blocked</span>.' },
                { id: 'c', text: 'הצינור כותב נתונים אקראיים לדיסק.', isCorrect: false, explanation: '<span dir="ltr" style="unicode-bidi: isolate;">Pipe</span> פועל בזיכרון הקרנל וממתין לכתיבה אמיתית.' },
                { id: 'd', text: 'התהליך הקורא עובר ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> לתמיד.', isCorrect: false, explanation: 'לאחר הגעת הנתונים התהליך מתעורר וחוזר ל-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> עם המידע.' }
              ]
            }
          }
        }
      ]
    },
    {
      subchapterId: '1.6',
      chapterNumber: 1,
      circleIndexInChapter: 6,
      title: '1.6 עיגול סיום פרק 1 (Boss Finale): מגן הקרנל, DMA, פסיקות וסינתזת מבחן ב-60FPS',
      unlockedByDefault: true,
      freeJumpEnabled: true,
      simId: 'sim_1_6_boss',
      calculatorId: 'calc_1_6',
      circleBadgeSvgId: 'badge_1_6_boss',
      recommendedStem: 'stem_undertale_boss_finale',
      recommendedSonification: 'mesi_modified',
      beats: [
        {
          beatId: 'beat_1_6_1',
          id: '1.6_b1',
          subchapterId: '1.6',
          chapterNumber: 1,
          beatIndex: 1,
          totalBeatsInSubchapter: 1,
          title: 'קרב הבוס המסכם של פרק 1: שילוב TRAP, PSW, DMA, Multiprogramming וקריאות מערכת',
          estimatedReadSeconds: 90,
          readingTimeBadge: '⏱️ 90 שניות קריאה + משחק בוס 60FPS',
          simStepIndex: 0,
          avitalEyeLevelHtml: '<div class="ou-beat-voice">הגענו לעיגול הבוס של פרק 1! כאן כל החלקים מתחברים לתמונה אחת: תוכנית משתמש מבקשת שירות ב-<span dir="ltr" style="unicode-bidi: isolate;">TRAP</span>, המעבד מחליף ב-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> ומכוון את ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> למחסנית הקרנל, בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מעביר את הבלוק ב-<span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span>, ובזמן ההמתנה מתזמן הקרנל תהליכונים מוכנים אחרים כדי לשמור על נצילות <span dir="ltr" style="unicode-bidi: isolate;">1 - p^n</span> מקסימלית!</div>',
          yairPracticalHtml: '<div class="ou-beat-voice">במשחק הבוס ב-<span dir="ltr" style="unicode-bidi: isolate;">60FPS</span> שבנינו כאן על משטח <span dir="ltr" style="unicode-bidi: isolate;">#ffffff</span>, אתם שולטים בליבת הקרנל בזמן אמת תחת פסקול <span dir="ltr" style="unicode-bidi: isolate;">Undertale Boss Finale (140 BPM)</span>: מיירטים בקשות <span dir="ltr" style="unicode-bidi: isolate;">SYSCALL / DMA / TLB HIT</span> וחוסמים ניסיונות של תהליכי <span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> לגשת ישירות לאוגרי החומרה!</div>',
          yossiFormalHtml: '<div class="ou-beat-voice">במבחני הסיום של קורס <span dir="ltr" style="unicode-bidi: isolate;">20594</span> שאלות הסינתזה דורשות לשלב בין חישוב נצילות מעבד (<span dir="ltr" style="unicode-bidi: isolate;">1 - p^n</span>), מעקב אחרי עץ תהליכים הנוצר מ-<span dir="ltr" style="unicode-bidi: isolate;">fork() / execve() / waitpid()</span>, והבנת מנגנוני ההגנה החומרתיים (<span dir="ltr" style="unicode-bidi: isolate;">PSW Mode Bit, MMU, Kernel Stack</span>).</div>',
          dinoMemoryTip: '🦖 דינו מזכיר: בעיגול הבוס כל תשובה נכונה מעלה את סולם הקומבו הפנטטוני ומחלישה את מגן הבוס עד לפנפרת הניצחון של Koji Kondo!',
          voices: {
            avitalEyeLevelHtml: '<div class="ou-beat-voice">הגענו לעיגול הבוס של פרק 1! כאן כל החלקים מתחברים לתמונה אחת: תוכנית משתמש מבקשת שירות ב-<span dir="ltr" style="unicode-bidi: isolate;">TRAP</span>, המעבד מחליף ב-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> ומכוון את ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> למחסנית הקרנל, בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מעביר את הבלוק ב-<span dir="ltr" style="unicode-bidi: isolate;">Cycle Stealing</span>, ובזמן ההמתנה מתזמן הקרנל תהליכונים מוכנים אחרים כדי לשמור על נצילות <span dir="ltr" style="unicode-bidi: isolate;">1 - p^n</span> מקסימלית!</div>',
            yairPracticalHtml: '<div class="ou-beat-voice">במשחק הבוס ב-<span dir="ltr" style="unicode-bidi: isolate;">60FPS</span> שבנינו כאן על משטח <span dir="ltr" style="unicode-bidi: isolate;">#ffffff</span>, אתם שולטים בליבת הקרנל בזמן אמת תחת פסקול <span dir="ltr" style="unicode-bidi: isolate;">Undertale Boss Finale (140 BPM)</span>: מיירטים בקשות <span dir="ltr" style="unicode-bidi: isolate;">SYSCALL / DMA / TLB HIT</span> וחוסמים ניסיונות של תהליכי <span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> לגשת ישירות לאוגרי החומרה!</div>',
            yossiFormalHtml: '<div class="ou-beat-voice">במבחני הסיום של קורס <span dir="ltr" style="unicode-bidi: isolate;">20594</span> שאלות הסינתזה דורשות לשלב בין חישוב נצילות מעבד (<span dir="ltr" style="unicode-bidi: isolate;">1 - p^n</span>), מעקב אחרי עץ תהליכים הנוצר מ-<span dir="ltr" style="unicode-bidi: isolate;">fork() / execve() / waitpid()</span>, והבנת מנגנוני ההגנה החומרתיים (<span dir="ltr" style="unicode-bidi: isolate;">PSW Mode Bit, MMU, Kernel Stack</span>).</div>',
            dinoMemoryTip: '🦖 דינו מזכיר: בעיגול הבוס כל תשובה נכונה מעלה את סולם הקומבו הפנטטוני ומחלישה את מגן הבוס עד לפנפרת הניצחון של Koji Kondo!'
          },
          interactiveWidget: {
            widgetType: 'tap_to_fill_code_and_formula',
            prompt: 'השלימו את שרשרת הטיפול המלאה בקריאת מערכת לקריאת בלוק מהדיסק:',
            template: 'תהליך המשתמש מפעיל [___], הקרנל מתכנת את בקר ה-[___] וחוסם את התהליכון עד להגעת פסיקת סיום.',
            tokens: ['TRAP', 'DMA', 'User Stack', 'Spinlock'],
            correctAnswer: ['TRAP', 'DMA']
          },
          spiralQuestions: {
            tier1_immediate: {
              questionId: 'q_1_6_1_t1',
              tier: 1,
              tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
              prompt: 'מהו סדר האירועים המדויק כאשר תהליכון ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> מבצע קריאת מערכת <span dir="ltr" style="unicode-bidi: isolate;">read(fd, buf, 4096)</span> לקריאת בלוק מהדיסק (שאינו נמצא במטמון)?',
              options: [
                { id: 'a', text: 'ביצוע <span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> ומעבר ל-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> ← תכנות בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> ← העברת התהליכון למצב <span dir="ltr" style="unicode-bidi: isolate;">Blocked</span> ותזמון תהליכון אחר ← קבלת פסיקת חומרה בסיום ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> והעברת התהליכון למצב <span dir="ltr" style="unicode-bidi: isolate;">Ready</span>.', isCorrect: true, explanation: 'סדר מושלם! שילוב זה ממחיש את שיתוף הפעולה בין <span dir="ltr" style="unicode-bidi: isolate;">TRAP</span>, <span dir="ltr" style="unicode-bidi: isolate;">DMA</span>, פסיקות ומתזמן התהליכונים.' },
                { id: 'b', text: 'התהליכון קורא ישירות מהדיסק ב-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> ללא <span dir="ltr" style="unicode-bidi: isolate;">TRAP</span> וללא <span dir="ltr" style="unicode-bidi: isolate;">DMA</span>.', isCorrect: false, explanation: 'גישה ישירה לבקר דיסק מ-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> אסורה ונחסמת על ידי החומרה.' },
                { id: 'c', text: 'המעבד כבוי לאורך כל העברת ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> ואינו מריץ אף תהליכון אחר.', isCorrect: false, explanation: 'במערכת <span dir="ltr" style="unicode-bidi: isolate;">Multiprogramming</span> המעבד מריץ תהליכונים מוכנים אחרים בזמן שה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> עובד.' },
                { id: 'd', text: 'בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> קורא ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> ויוצר תהליך חדש.', isCorrect: false, explanation: 'בקר ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> הוא רכיב חומרה המעתיק נתונים ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> ואינו מבצע קריאות מערכת.' }
              ]
            },
            tier2_delayed_callback: {
              questionId: 'q_1_6_1_t2',
              tier: 2,
              tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
              prompt: 'בסיום הטיפול בקריאת המערכת, כיצד הקרנל מחזיר את השליטה לתהליכון המשתמש בבטחה?',
              options: [
                { id: 'a', text: 'באמצעות הוראת חזרה ממלכודת (כגון <span dir="ltr" style="unicode-bidi: isolate;">IRET / SYSRET / sret</span>) המשחזרת באופן אטומי את ה-<span dir="ltr" style="unicode-bidi: isolate;">PC</span>, ה-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> וסיבית המצב ב-<span dir="ltr" style="unicode-bidi: isolate;">PSW</span> חזרה ל-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span>.', isCorrect: true, explanation: 'מדויק! השחזור והורדת ההרשאה ל-<span dir="ltr" style="unicode-bidi: isolate;">User Mode</span> חייבים להתבצע באופן אטומי בחומרה.' },
                { id: 'b', text: 'התהליכון נשאר ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> גם לאחר החזרה לפונקציית <span dir="ltr" style="unicode-bidi: isolate;">main()</span>.', isCorrect: false, explanation: 'השארת קוד משתמש ב-<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span> תבטל את כל הגנת המערכת.' },
                { id: 'c', text: 'באמצעות אתחול מחדש (<span dir="ltr" style="unicode-bidi: isolate;">Reboot</span>) של המחשב כולו.', isCorrect: false, explanation: 'חזרה מקריאת מערכת מתבצעת מיליוני פעמים בשנייה באמצעות הוראת <span dir="ltr" style="unicode-bidi: isolate;">SYSRET / sret</span>.' },
                { id: 'd', text: 'באמצעות מחיקת טבלת התהליכים.', isCorrect: false, explanation: 'טבלת התהליכים ממשיכה לנהל את כל התהליכים הפעילים. (עקרון יסוד בארכיטקטורת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Kernel Mode &amp; MMU</span> בקורס <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">20594</span>).' }
              ]
            },
            tier3_exam_synthesis: {
              questionId: 'q_1_6_1_t3',
              tier: 3,
              tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
              prompt: 'תהליך אב פותח קובץ (<span dir="ltr" style="unicode-bidi: isolate;">fd = 3</span>), קורא ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span>, והבן קורא <span dir="ltr" style="unicode-bidi: isolate;">100</span> בתים מ-<span dir="ltr" style="unicode-bidi: isolate;">fd = 3</span> ומסיים. לאחר שהאב אוסף את הבן ב-<span dir="ltr" style="unicode-bidi: isolate;">waitpid()</span>, מאיזה היסט (<span dir="ltr" style="unicode-bidi: isolate;">Offset</span>) בקובץ תתבצע קריאת <span dir="ltr" style="unicode-bidi: isolate;">read(3, buf, 50)</span> של האב?',
              options: [
                { id: 'a', text: 'מהיסט <span dir="ltr" style="unicode-bidi: isolate;">100</span> (כלומר הבתים <span dir="ltr" style="unicode-bidi: isolate;">100..149</span>), מכיוון שהאב והבן חלקו את אותה רשומה בטבלת הקבצים הפתוחים של הקרנל.', isCorrect: true, explanation: 'שליטה אבסולוטית! ה-<span dir="ltr" style="unicode-bidi: isolate;">File Offset</span> שמור בטבלת הקבצים הפתוחים של הקרנל המשותפת לאב ולבן לאחר <span dir="ltr" style="unicode-bidi: isolate;">fork()</span>.' },
                { id: 'b', text: 'מהיסט <span dir="ltr" style="unicode-bidi: isolate;">0</span>, כי לכל תהליך יש היסט קובץ פרטי בטבלת ה-<span dir="ltr" style="unicode-bidi: isolate;">FD</span> שלו.', isCorrect: false, explanation: 'טבלת ה-<span dir="ltr" style="unicode-bidi: isolate;">FD</span> הפרטית של התהליך מחזיקה רק מצביע לרשומה בטבלת הקבצים הפתוחים הכלל-מערכתית שבה שמור ה-<span dir="ltr" style="unicode-bidi: isolate;">Offset</span>.' },
                { id: 'c', text: 'הקריאה תיכשל כי סיום הבן סוגר את הקובץ גם אצל האב.', isCorrect: false, explanation: 'סיום הבן מקטין את מונה ההפניות (<span dir="ltr" style="unicode-bidi: isolate;">refcount</span>) מ-2 ל-1, ולכן הקובץ נשאר פתוח אצל האב.' },
                { id: 'd', text: 'מהיסט אקראי בגלל <span dir="ltr" style="unicode-bidi: isolate;">DMA</span>.', isCorrect: false, explanation: 'האב קרא ל-<span dir="ltr" style="unicode-bidi: isolate;">waitpid()</span> ולכן הקריאה שלו מתבצעת באופן דטרמיניסטי אחרי שהבן סיים לקרוא <span dir="ltr" style="unicode-bidi: isolate;">100</span> בתים.' }
              ]
            },
            tier4_cross_chapter_callback: {
              questionId: 'q_1_6_1_t4',
              tier: 4,
              tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
              targetCallbackChapter: 3,
              prompt: 'כיצד ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> וה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> משתלבים בעת החלפת הקשר (<span dir="ltr" style="unicode-bidi: isolate;">Context Switch</span>) בין שני תהליכונים השייכים לאותו תהליך לעומת שני תהליכונים השייכים לתהליכים שונים?',
              options: [
                { id: 'a', text: 'במעבר בין תהליכונים של אותו תהליך מרחב הכתובות זהה ולכן אין צורך להחליף טבלת דפים או לשטוף את ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span>, בעוד שבמעבר בין תהליכים שונים יש לעדכן את אוגר טבלת הדפים (<span dir="ltr" style="unicode-bidi: isolate;">CR3 / satp</span>).', isCorrect: true, explanation: 'זוהי הסיבה המרכזית לכך שהחלפת הקשר בין תהליכונים באותו תהליך מהירה משמעותית מהחלפת הקשר בין תהליכים כבדים!' },
                { id: 'b', text: 'בשני המקרים מוחקים את כל ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> הפיזי.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> אינו נמחק בהחלפת הקשר.' },
                { id: 'c', text: 'במעבר בין תהליכים שונים לא שומרים את אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PC</span>.', isCorrect: false, explanation: 'אוגר ה-<span dir="ltr" style="unicode-bidi: isolate;">PC</span> נשמר תמיד בכל החלפת הקשר.' },
                { id: 'd', text: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> נמצא בתוך הדיסק הקשיח.', isCorrect: false, explanation: 'ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> הוא מטמון חומרה מהיר בתוך ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> על שבב המעבד.' }
              ]
            }
          }
        }
      ]
    }
  ].sort((a, b) => a.circleIndexInChapter - b.circleIndexInChapter);

  // =========================================================================
  // 13. LIVE DSP CONTROLS & MANUAL SYNTH DRONE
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
    OpenU.EventBus.emit('audio:dsp_updated', { ...dspParams });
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
  function setVoiceVolume(v) {
    settings.voiceVolume = Math.min(1, Math.max(0, Number(v) || 0));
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

  // =========================================================================
  // 14. PUBLIC API EXPORT (window.OpenU.MasterAudioVoiceV5 & window.OpenU.AudioHaptics)
  // =========================================================================
  const MasterAudioVoiceV5 = {
    version: '5.0.0-ULTRA',
    agentId: 'Agent_07_MasterAudioVoiceV5',

    // 4-Stem Sequencer & Music Controls
    THEMES,
    THEME_ALIASES,
    KERNEL_ANTHEM,
    playTheme,
    stopMusic,
    setStemEnabled,
    getStemStates: () => ({ ...settings.stemStates }),
    setComboStreak,
    getComboStreak: () => settings.comboStreak,
    setBossTension,
    getBossTension: () => bossTension,
    playHarmonicComboChime,

    // Character Voice Director (5 Personas + BiDi Speech Tokenizer + Harmonic Voice Bleeps)
    CHARACTER_VOICE_PROFILES,
    CharacterVoiceDirector: {
      PROFILES: CHARACTER_VOICE_PROFILES,
      tokenizeBiDiSpeech,
      speakCharacterText,
      stopCharacterSpeech,
      playCharacterVoiceBleep,
      setActivePersona(p) {
        if (CHARACTER_VOICE_PROFILES[p]) {
          settings.activePersona = p;
          saveSettings();
        }
        return settings.activePersona;
      },
      getActivePersona: () => settings.activePersona
    },
    tokenizeBiDiSpeech,
    speakCharacterText,
    stopCharacterSpeech,
    playCharacterVoiceBleep,

    // 25 Live Algorithm Sonification Engines & 60FPS FFT Visualizer
    ALGORITHM_SONIFICATION_CATALOG,
    sonifyAlgorithmStep,
    playAlgorithmSequence,
    mountFFTVisualizer,
    getSonificationHistory: () => sonificationHistory.slice(),

    // Normalized SubchapterCircleSchemaV5 Curriculum Dataset
    SUBCHAPTER_CIRCLES_V5,
    getSubchapterCircle: (id) => SUBCHAPTER_CIRCLES_V5.find(c => c.subchapterId === id) || SUBCHAPTER_CIRCLES_V5[0],

    // SFX, Haptics, Volumes & Resource Cleanup
    SFX_CATALOG,
    play,
    vibrate,
    setFilterParams,
    setFMParams,
    getDspParams: () => ({ ...dspParams }),
    ensureAudioContext,
    getAnalyser: () => analyser,
    getCurrentTheme: () => currentThemeId,
    isUnlocked: () => unlocked,
    setMusicVolume,
    getMusicVolume: () => settings.musicVolume,
    setSfxVolume,
    getSfxVolume: () => settings.sfxVolume,
    setVoiceVolume,
    getVoiceVolume: () => settings.voiceVolume,
    setSonificationVolume,
    getSonificationVolume: () => settings.sonificationVolume,
    setMuted,
    isMuted: () => settings.muted,
    setHapticsOff,
    isHapticsEnabled: () => settings.hapticsEnabled,
    cleanupCircleResources
  };

  OpenU.MasterAudioVoiceV5 = MasterAudioVoiceV5;
  OpenU.AudioHaptics = MasterAudioVoiceV5;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MasterAudioVoiceV5;
  }
})(typeof window !== 'undefined' ? window : globalThis);
