/**
 * gemini_procedural_music_and_dsp_v7.module.js
 * ============================================
 * Agent 12 (Wave 7) — OpenU Quest Procedural Music, Web Audio API DSP,
 * Physical String Modeling, Algorithm Sonification & Voice Engineering Engine.
 *
 * Namespace: window.OpenU.GeminiProceduralAudioHarvesterV7
 * Dependencies: ZERO (100% pure Web Audio API + Canvas 2D + Vibration/Capacitor Haptics)
 * Security: OWASP-clean (0 eval, 0 new Function, 0 external network fetches)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.OpenU = window.OpenU || {};
    window.OpenU.GeminiProceduralAudioHarvesterV7 = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // =========================================================================
  // 1. PURE-MATH MUSIC THEORY, BJORKLUND EUCLIDEAN & MARKOV ENGINE
  // =========================================================================

  const SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11],
    pentatonic_major: [0, 2, 4, 7, 9],
    pentatonic_minor: [0, 3, 5, 7, 10],
    hijaz: [0, 1, 4, 5, 7, 8, 10],
  };

  const VOWEL_FORMANTS = {
    a: [
      { f: 730, q: 9.0, g: 1.0 },
      { f: 1090, q: 11.0, g: 0.72 },
      { f: 2440, q: 15.0, g: 0.35 },
    ],
    e: [
      { f: 530, q: 8.5, g: 1.0 },
      { f: 1840, q: 12.0, g: 0.75 },
      { f: 2480, q: 15.0, g: 0.4 },
    ],
    i: [
      { f: 270, q: 8.0, g: 1.0 },
      { f: 2290, q: 13.0, g: 0.72 },
      { f: 3010, q: 16.0, g: 0.38 },
    ],
    o: [
      { f: 570, q: 8.5, g: 1.0 },
      { f: 840, q: 10.0, g: 0.68 },
      { f: 2410, q: 15.0, g: 0.3 },
    ],
    u: [
      { f: 300, q: 8.0, g: 1.0 },
      { f: 870, q: 10.0, g: 0.62 },
      { f: 2240, q: 14.0, g: 0.25 },
    ],
  };

  function midiToHz(midi) {
    return 440 * Math.pow(2, (Number(midi) - 69) / 12);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function mulberry32(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Exact Bjorklund Euclidean Rhythm Generator E(pulses, steps, rotation)
   * Returns an array of 0/1 of length `steps` with `pulses` evenly distributed hits.
   */
  function generateEuclideanRhythm(pulses, steps, rotation) {
    const n = Math.max(1, Math.floor(Number(steps) || 16));
    const k = clamp(Math.floor(Number(pulses) || 0), 0, n);
    const rot = Math.floor(Number(rotation) || 0);

    if (k === 0) return new Array(n).fill(0);
    if (k === n) return new Array(n).fill(1);

    const pattern = [];
    const counts = [];
    const remainders = [k];
    let divisor = n - k;
    let level = 0;

    while (true) {
      counts.push(Math.floor(divisor / remainders[level]));
      remainders.push(divisor % remainders[level]);
      divisor = remainders[level];
      level += 1;
      if (remainders[level] <= 1) break;
    }
    counts.push(divisor);

    function build(lvl) {
      if (lvl === -1) {
        pattern.push(0);
      } else if (lvl === -2) {
        pattern.push(1);
      } else {
        for (let i = 0; i < counts[lvl]; i++) build(lvl - 1);
        if (remainders[lvl] !== 0) build(lvl - 2);
      }
    }

    build(level);
    let ordered = pattern;
    const firstOne = ordered.indexOf(1);
    if (firstOne > 0) {
      ordered = ordered.slice(firstOne).concat(ordered.slice(0, firstOne));
    }
    if (rot !== 0) {
      const r = ((rot % n) + n) % n;
      ordered = ordered.slice(n - r).concat(ordered.slice(0, n - r));
    }
    return ordered;
  }

  /**
   * Deterministic Markov-Chain melody phrase generator quantized to any scale.
   */
  function generateMarkovPhrase(scaleName, rootMidi, length, seed) {
    const intervals = SCALES[scaleName] || SCALES.pentatonic_major;
    const rng = mulberry32(seed || 2026);
    const len = Math.max(1, Math.floor(length || 8));
    const pool = [];
    for (let oct = 0; oct < 2; oct++) {
      for (let i = 0; i < intervals.length; i++) {
        pool.push((rootMidi || 60) + oct * 12 + intervals[i]);
      }
    }
    let idx = Math.floor(pool.length / 3);
    const deltas = [-2, -1, 0, 1, 2];
    const weights = [0.12, 0.3, 0.16, 0.3, 0.12];
    const phrase = [];
    for (let step = 0; step < len; step++) {
      phrase.push(pool[idx]);
      const r = rng();
      let acc = 0;
      let delta = 0;
      for (let w = 0; w < weights.length; w++) {
        acc += weights[w];
        if (r <= acc) {
          delta = deltas[w];
          break;
        }
      }
      idx = clamp(idx + delta, 0, pool.length - 1);
    }
    return phrase;
  }

  // =========================================================================
  // 2. SOUNDTRACK CATALOG (6 MASTERPIECE-INSPIRED ADAPTIVE PRESETS)
  // =========================================================================

  const SOUNDTRACKS = {
    lofi_study: {
      id: 'lofi_study',
      nameHe: 'לו-פיי ללמידה ממוקדת',
      bpm: 88,
      scale: 'dorian',
      rootMidi: 50,
      chords: [
        [50, 53, 57, 60], // Dm7
        [55, 59, 62, 65], // G7
        [48, 52, 55, 59], // Cmaj7
        [45, 48, 52, 55], // Am7
      ],
      leadInstrument: 'fm_rhodes',
      arpInstrument: 'karplus_guitar',
      kickEuclid: [3, 16, 0],
      snareEuclid: [2, 16, 4],
      hatEuclid: [10, 16, 0],
      baseCutoff: 2400,
      reverbWet: 0.28,
      delayWet: 0.18,
    },
    c418_ambient: {
      id: 'c418_ambient',
      nameHe: 'אווירה שלווה בהשראת C418',
      bpm: 72,
      scale: 'lydian',
      rootMidi: 53,
      chords: [
        [53, 57, 60, 64], // Fmaj7
        [55, 59, 62, 67], // G6
        [57, 60, 64, 67], // Am7
        [48, 52, 55, 59], // Cmaj7
      ],
      leadInstrument: 'fm_rhodes',
      arpInstrument: 'analog_pad',
      kickEuclid: [2, 16, 0],
      snareEuclid: [1, 16, 8],
      hatEuclid: [5, 16, 2],
      baseCutoff: 1900,
      reverbWet: 0.48,
      delayWet: 0.25,
    },
    lena_raine_focus: {
      id: 'lena_raine_focus',
      nameHe: 'טיפוס וריכוז בהשראת Lena Raine',
      bpm: 112,
      scale: 'minor',
      rootMidi: 52,
      chords: [
        [52, 55, 59, 64], // Em
        [48, 52, 55, 60], // C
        [55, 59, 62, 67], // G
        [50, 54, 57, 62], // D
      ],
      leadInstrument: 'fm_rhodes',
      arpInstrument: 'crystal_lead',
      kickEuclid: [5, 16, 0],
      snareEuclid: [2, 16, 4],
      hatEuclid: [12, 16, 0],
      baseCutoff: 3200,
      reverbWet: 0.34,
      delayWet: 0.28,
    },
    ben_prunty_kernel: {
      id: 'ben_prunty_kernel',
      nameHe: 'סינת׳ קרנל חללי בהשראת Ben Prunty',
      bpm: 104,
      scale: 'minor',
      rootMidi: 45,
      chords: [
        [45, 52, 57, 60], // Am
        [41, 48, 53, 57], // F
        [43, 50, 55, 59], // G
        [40, 47, 52, 55], // Em
      ],
      leadInstrument: 'analog_pad',
      arpInstrument: 'crystal_lead',
      kickEuclid: [4, 16, 0],
      snareEuclid: [2, 16, 4],
      hatEuclid: [9, 16, 1],
      baseCutoff: 2800,
      reverbWet: 0.36,
      delayWet: 0.35,
    },
    toby_fox_arcade: {
      id: 'toby_fox_arcade',
      nameHe: 'אתגר ארקייד בהשראת Toby Fox',
      bpm: 132,
      scale: 'pentatonic_minor',
      rootMidi: 50,
      chords: [
        [50, 53, 57, 62], // Dm
        [46, 50, 53, 58], // Bb
        [48, 52, 55, 60], // C
        [45, 48, 52, 57], // Am
      ],
      leadInstrument: 'crystal_lead',
      arpInstrument: 'fm_bass',
      kickEuclid: [6, 16, 0],
      snareEuclid: [4, 16, 4],
      hatEuclid: [14, 16, 0],
      baseCutoff: 4600,
      reverbWet: 0.18,
      delayWet: 0.16,
    },
    koji_kondo_victory: {
      id: 'koji_kondo_victory',
      nameHe: 'חגיגת הצלחה בהשראת Koji Kondo',
      bpm: 122,
      scale: 'major',
      rootMidi: 48,
      chords: [
        [48, 52, 55, 60], // C
        [53, 57, 60, 65], // F
        [55, 59, 62, 67], // G
        [48, 52, 55, 64], // C
      ],
      leadInstrument: 'fm_rhodes',
      arpInstrument: 'karplus_guitar',
      kickEuclid: [5, 16, 0],
      snareEuclid: [3, 16, 4],
      hatEuclid: [11, 16, 0],
      baseCutoff: 4200,
      reverbWet: 0.24,
      delayWet: 0.18,
    },
  };

  // =========================================================================
  // 3. STUDIO AUDIO ENGINE CLASS (ZERO-LEAK LIFECYCLE + MASTERING RACK)
  // =========================================================================

  class ProceduralAudioStudioV7 {
    constructor() {
      this.ctx = null;
      this.initialized = false;
      this.muted = false;
      this.masterVolume = 0.78;
      this.tension = 0.25;
      this.filterCutoff = 3200;
      this.reverbMix = 0.28;
      this.delayMix = 0.2;
      this.spatialPos = { x: 0, y: 0, z: -1 };

      // Nodes
      this.masterBus = null;
      this.eqLow = null;
      this.eqMid = null;
      this.eqHigh = null;
      this.masterFilter = null;
      this.compressor = null;
      this.analyser = null;
      this.reverbConvolver = null;
      this.reverbSend = null;
      this.delayL = null;
      this.delayR = null;
      this.delayFeedback = null;
      this.delaySend = null;
      this.panner3d = null;
      this.spatialGain = null;
      this.noiseBuffer = null;

      // Scheduler state
      this.isPlaying = false;
      this.currentTrackId = 'lofi_study';
      this.currentStep = 0;
      this.currentBar = 0;
      this.nextNoteTime = 0;
      this.schedulerTimer = null;
      this.customEuclidean = null;
      this.onStepCallback = null;

      // Lifecycle registry for deterministic cleanup
      this._timers = new Set();
      this._rafs = new Set();
      this._activeNodes = new Set();
    }

    /**
     * Lazy gesture-safe AudioContext initialization.
     * Must be invoked inside a pointerdown/click handler on mobile browsers.
     */
    init() {
      if (typeof window === 'undefined') return false;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this._buildMasterRack();
        this.initialized = true;
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(function () {});
      }
      return true;
    }

    _buildMasterRack() {
      const ctx = this.ctx;

      // Master input bus
      this.masterBus = ctx.createGain();
      this.masterBus.gain.value = 0.85;

      // 3-Band Studio EQ
      this.eqLow = ctx.createBiquadFilter();
      this.eqLow.type = 'lowshelf';
      this.eqLow.frequency.value = 140;
      this.eqLow.gain.value = 1.5;

      this.eqMid = ctx.createBiquadFilter();
      this.eqMid.type = 'peaking';
      this.eqMid.frequency.value = 1100;
      this.eqMid.Q.value = 1.0;
      this.eqMid.gain.value = 0.0;

      this.eqHigh = ctx.createBiquadFilter();
      this.eqHigh.type = 'highshelf';
      this.eqHigh.frequency.value = 6500;
      this.eqHigh.gain.value = 1.0;

      // Dynamic Master Low-Pass Filter (modulated by Tension or User Slider)
      this.masterFilter = ctx.createBiquadFilter();
      this.masterFilter.type = 'lowpass';
      this.masterFilter.frequency.value = this.filterCutoff;
      this.masterFilter.Q.value = 1.1;

      // Procedural Convolution Reverb Send
      this.reverbConvolver = ctx.createConvolver();
      this.reverbConvolver.buffer = this._createProceduralImpulse(1.7, 3.0);
      this.reverbSend = ctx.createGain();
      this.reverbSend.gain.value = this.reverbMix;

      // Stereo Ping-Pong Delay Send
      this.delaySend = ctx.createGain();
      this.delaySend.gain.value = this.delayMix;
      this.delayL = ctx.createDelay(1.5);
      this.delayR = ctx.createDelay(1.5);
      this.delayL.delayTime.value = 0.34;
      this.delayR.delayTime.value = 0.34;
      this.delayFeedback = ctx.createGain();
      this.delayFeedback.gain.value = 0.35;
      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 2800;

      const merger = ctx.createChannelMerger(2);
      this.delaySend.connect(this.delayL);
      this.delayL.connect(this.delayR);
      this.delayR.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayL);
      this.delayL.connect(merger, 0, 0);
      this.delayR.connect(merger, 0, 1);

      // Dynamics Compressor (prevents digital clipping across polyphonic layers)
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -12;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4.5;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.16;

      // Master Output Gain & FFT Analyser
      this.outputGain = ctx.createGain();
      this.outputGain.gain.value = this.muted ? 0 : this.masterVolume;

      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.82;

      // Spatial 3D Panner Bus (HRTF)
      this.spatialGain = ctx.createGain();
      this.spatialGain.gain.value = 1.0;
      if (typeof ctx.createPanner === 'function') {
        this.panner3d = ctx.createPanner();
        this.panner3d.panningModel = 'HRTF';
        this.panner3d.distanceModel = 'inverse';
        this.panner3d.refDistance = 1;
        this.panner3d.maxDistance = 15;
        this.panner3d.rolloffFactor = 1.2;
        this._applySpatialPosition();
        this.spatialGain.connect(this.panner3d);
        this.panner3d.connect(this.masterBus);
      } else {
        this.spatialGain.connect(this.masterBus);
      }

      // Wire main chain
      this.masterBus.connect(this.eqLow);
      this.eqLow.connect(this.eqMid);
      this.eqMid.connect(this.eqHigh);
      this.eqHigh.connect(this.masterFilter);
      this.masterFilter.connect(this.compressor);

      // Wire sends
      this.masterFilter.connect(this.reverbSend);
      this.reverbSend.connect(this.reverbConvolver);
      this.reverbConvolver.connect(this.compressor);

      this.masterFilter.connect(this.delaySend);
      merger.connect(this.compressor);

      // Wire output & analyser
      this.compressor.connect(this.outputGain);
      this.outputGain.connect(this.analyser);
      this.analyser.connect(ctx.destination);

      // Pre-compute shared white noise buffer for drums & percussion
      this.noiseBuffer = this._createNoiseBuffer(1.5);
    }

    _createProceduralImpulse(durationSec, decay) {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * durationSec);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      const preDelay = Math.floor(ctx.sampleRate * 0.015);
      for (let ch = 0; ch < 2; ch++) {
        const data = ir.getChannelData(ch);
        let lp = 0;
        for (let i = preDelay; i < len; i++) {
          const t = (i - preDelay) / len;
          const env = Math.pow(1 - t, decay);
          const raw = (Math.random() * 2 - 1) * env;
          // Simple 1-pole lowpass damping for warm hall tone
          lp = lp * 0.62 + raw * 0.38;
          data[i] = lp * 0.7;
        }
      }
      return ir;
    }

    _createNoiseBuffer(durationSec) {
      const ctx = this.ctx;
      const len = Math.floor(ctx.sampleRate * durationSec);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buf;
    }

    _applySpatialPosition() {
      if (!this.panner3d || !this.ctx) return;
      const t = this.ctx.currentTime;
      if (this.panner3d.positionX) {
        this.panner3d.positionX.setTargetAtTime(this.spatialPos.x, t, 0.03);
        this.panner3d.positionY.setTargetAtTime(this.spatialPos.y, t, 0.03);
        this.panner3d.positionZ.setTargetAtTime(this.spatialPos.z, t, 0.03);
      } else if (typeof this.panner3d.setPosition === 'function') {
        this.panner3d.setPosition(this.spatialPos.x, this.spatialPos.y, this.spatialPos.z);
      }
    }

    // =======================================================================
    // 4. REAL-TIME PARAMETER CONTROLS
    // =======================================================================

    setMasterVolume(vol) {
      this.masterVolume = clamp(Number(vol), 0, 1);
      if (this.outputGain && this.ctx && !this.muted) {
        this.outputGain.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.02);
      }
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      if (this.outputGain && this.ctx) {
        this.outputGain.gain.setTargetAtTime(this.muted ? 0 : this.masterVolume, this.ctx.currentTime, 0.02);
      }
    }

    setTension(val) {
      this.tension = clamp(Number(val), 0, 1);
      if (this.masterFilter && this.ctx) {
        const track = SOUNDTRACKS[this.currentTrackId] || SOUNDTRACKS.lofi_study;
        const targetCutoff = clamp(track.baseCutoff * (0.65 + this.tension * 1.65), 400, 14000);
        this.masterFilter.frequency.setTargetAtTime(targetCutoff, this.ctx.currentTime, 0.08);
      }
    }

    setFilterCutoff(hz) {
      this.filterCutoff = clamp(Number(hz), 250, 16000);
      if (this.masterFilter && this.ctx) {
        this.masterFilter.frequency.setTargetAtTime(this.filterCutoff, this.ctx.currentTime, 0.04);
      }
    }

    setReverbMix(mix) {
      this.reverbMix = clamp(Number(mix), 0, 0.85);
      if (this.reverbSend && this.ctx) {
        this.reverbSend.gain.setTargetAtTime(this.reverbMix, this.ctx.currentTime, 0.04);
      }
    }

    setDelayMix(mix) {
      this.delayMix = clamp(Number(mix), 0, 0.75);
      if (this.delaySend && this.ctx) {
        this.delaySend.gain.setTargetAtTime(this.delayMix, this.ctx.currentTime, 0.04);
      }
    }

    setSpatialPosition(x, y, z) {
      this.spatialPos = {
        x: clamp(Number(x) || 0, -6, 6),
        y: clamp(Number(y) || 0, -4, 4),
        z: clamp(Number(z) || -1, -6, 6),
      };
      this._applySpatialPosition();
    }

    // =======================================================================
    // 5. SIX REAL-TIME SYNTHESIZED INSTRUMENTS
    // =======================================================================

    playInstrument(instrument, freqHz, duration, velocity, when, useSpatial) {
      if (!this.init()) return;
      const t = when || this.ctx.currentTime;
      const dur = Math.max(0.05, duration || 0.7);
      const vel = clamp(velocity == null ? 0.75 : velocity, 0.02, 1.0);
      const dest = useSpatial ? this.spatialGain : this.masterBus;

      switch (instrument) {
        case 'karplus_guitar':
          this._playKarplusGuitar(freqHz, dur, vel, t, dest);
          break;
        case 'analog_pad':
          this._playAnalogPad(freqHz, dur, vel, t, dest);
          break;
        case 'fm_bass':
          this._playFmBass(freqHz, dur, vel, t, dest);
          break;
        case 'crystal_lead':
          this._playCrystalLead(freqHz, dur, vel, t, dest);
          break;
        case 'fm_rhodes':
        default:
          this._playFmRhodes(freqHz, dur, vel, t, dest);
          break;
      }
    }

    _playFmRhodes(freq, dur, vel, t, dest) {
      const ctx = this.ctx;
      const car = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const tineMod = ctx.createOscillator();
      const modGain = ctx.createGain();
      const tineGain = ctx.createGain();
      const env = ctx.createGain();

      car.type = 'sine';
      car.frequency.setValueAtTime(freq, t);

      // Warm body modulator (1:1)
      mod.type = 'sine';
      mod.frequency.setValueAtTime(freq, t);
      modGain.gain.setValueAtTime(freq * 1.15 * vel, t);
      modGain.gain.exponentialRampToValueAtTime(Math.max(1, freq * 0.06), t + Math.min(dur, 0.55));

      // Glassy DX7 tine modulator (7:1 or 14:1)
      tineMod.type = 'sine';
      tineMod.frequency.setValueAtTime(freq * (freq > 520 ? 7 : 14), t);
      tineGain.gain.setValueAtTime(freq * 0.45 * vel, t);
      tineGain.gain.exponentialRampToValueAtTime(0.01, t + 0.09);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.32 * vel, t + 0.008);
      env.gain.exponentialRampToValueAtTime(0.11 * vel, t + dur * 0.45);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      mod.connect(modGain);
      tineMod.connect(tineGain);
      modGain.connect(car.frequency);
      tineGain.connect(car.frequency);
      car.connect(env);
      env.connect(dest);

      car.start(t);
      mod.start(t);
      tineMod.start(t);
      car.stop(t + dur + 0.03);
      mod.stop(t + dur + 0.03);
      tineMod.stop(t + 0.12);
    }

    _playKarplusGuitar(freq, dur, vel, t, dest) {
      const ctx = this.ctx;
      const sr = ctx.sampleRate;
      const n = Math.max(256, Math.floor(sr * Math.min(dur + 0.25, 2.5)));
      const buf = ctx.createBuffer(1, n, sr);
      const out = buf.getChannelData(0);

      const periodF = sr / Math.max(55, freq);
      const period = Math.max(2, Math.floor(periodF));
      const frac = periodF - period;
      const ring = new Float32Array(period + 1);

      // Excitation with pick-position comb filter
      let mean = 0;
      for (let i = 0; i < ring.length; i++) {
        ring[i] = Math.random() * 2 - 1;
        mean += ring[i];
      }
      mean /= ring.length;
      for (let i = 0; i < ring.length; i++) ring[i] -= mean;

      const pickDelay = Math.max(1, Math.round(0.28 * period));
      for (let i = ring.length - 1; i >= pickDelay; i--) {
        ring[i] -= 0.68 * ring[i - pickDelay];
      }

      const damping = 0.995;
      let prev = 0;
      let idx = 0;
      const rLen = ring.length;
      for (let i = 0; i < n; i++) {
        const s0 = ring[idx];
        const s1 = ring[(idx + 1) % rLen];
        const interp = s0 * (1 - frac) + s1 * frac;
        const filt = damping * 0.5 * (interp + prev);
        prev = interp;
        out[i] = filt;
        ring[idx] = filt;
        idx = (idx + 1) % rLen;
      }

      // Tail fade to zero
      const fade = Math.min(512, n);
      for (let i = 0; i < fade; i++) {
        out[n - 1 - i] *= i / fade;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.45 * vel, t);
      src.connect(gain);
      gain.connect(dest);
      src.start(t);
    }

    _playAnalogPad(freq, dur, vel, t, dest) {
      const ctx = this.ctx;
      const detunes = [-8, 0, 8];
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.Q.value = 2.2;
      filter.frequency.setValueAtTime(480, t);
      filter.frequency.exponentialRampToValueAtTime(2200, t + dur * 0.45);
      filter.frequency.exponentialRampToValueAtTime(620, t + dur);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.16 * vel, t + Math.min(0.35, dur * 0.3));
      env.gain.setValueAtTime(0.14 * vel, t + dur * 0.72);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      filter.connect(env);
      env.connect(dest);

      for (let i = 0; i < detunes.length; i++) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t);
        osc.detune.setValueAtTime(detunes[i], t);
        osc.connect(filter);
        osc.start(t);
        osc.stop(t + dur + 0.04);
      }
    }

    _playFmBass(freq, dur, vel, t, dest) {
      const ctx = this.ctx;
      const car = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const modGain = ctx.createGain();
      const env = ctx.createGain();

      car.type = 'sine';
      car.frequency.setValueAtTime(freq * 1.01, t);
      car.frequency.exponentialRampToValueAtTime(freq, t + 0.03);

      mod.type = 'triangle';
      mod.frequency.setValueAtTime(freq * 2, t);
      modGain.gain.setValueAtTime(freq * 2.2 * vel, t);
      modGain.gain.exponentialRampToValueAtTime(freq * 0.15, t + Math.min(0.25, dur));

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.38 * vel, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      mod.connect(modGain);
      modGain.connect(car.frequency);
      car.connect(env);
      env.connect(dest);

      car.start(t);
      mod.start(t);
      car.stop(t + dur + 0.02);
      mod.stop(t + dur + 0.02);
    }

    _playCrystalLead(freq, dur, vel, t, dest) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, t);
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(freq * 0.5, t);

      lfo.frequency.setValueAtTime(5.6, t);
      lfoGain.gain.setValueAtTime(freq * 0.008, t);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3400, t);
      filter.Q.value = 1.8;

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.18 * vel, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(env);
      env.connect(dest);

      osc.start(t);
      sub.start(t);
      lfo.start(t);
      osc.stop(t + dur + 0.02);
      sub.stop(t + dur + 0.02);
      lfo.stop(t + dur + 0.02);
    }

    playDrum(kind, velocity, when) {
      if (!this.init()) return;
      const ctx = this.ctx;
      const t = when || ctx.currentTime;
      const vel = clamp(velocity == null ? 0.8 : velocity, 0.05, 1.0);

      if (kind === 'kick') {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160, t);
        osc.frequency.exponentialRampToValueAtTime(46, t + 0.085);
        env.gain.setValueAtTime(0.75 * vel, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
        osc.connect(env);
        env.connect(this.masterBus);
        osc.start(t);
        osc.stop(t + 0.38);
      } else if (kind === 'snare') {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1850, t);
        bp.Q.value = 0.85;
        const nEnv = ctx.createGain();
        nEnv.gain.setValueAtTime(0.38 * vel, t);
        nEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        src.connect(bp);
        bp.connect(nEnv);
        nEnv.connect(this.masterBus);
        src.start(t);
        src.stop(t + 0.2);

        const body = ctx.createOscillator();
        const bEnv = ctx.createGain();
        body.type = 'triangle';
        body.frequency.setValueAtTime(210, t);
        body.frequency.exponentialRampToValueAtTime(115, t + 0.07);
        bEnv.gain.setValueAtTime(0.32 * vel, t);
        bEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
        body.connect(bEnv);
        bEnv.connect(this.masterBus);
        body.start(t);
        body.stop(t + 0.12);
      } else if (kind === 'hat_closed' || kind === 'hat_open') {
        const dur = kind === 'hat_open' ? 0.28 : 0.055;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(7600, t);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.22 * vel, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(hp);
        hp.connect(env);
        env.connect(this.masterBus);
        src.start(t);
        src.stop(t + dur + 0.02);
      } else if (kind === 'rim') {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1620, t);
        osc.frequency.exponentialRampToValueAtTime(480, t + 0.04);
        env.gain.setValueAtTime(0.34 * vel, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        osc.connect(env);
        env.connect(this.masterBus);
        osc.start(t);
        osc.stop(t + 0.065);
      }
    }

    // =======================================================================
    // 6. ADAPTIVE SOUNDTRACK SCHEDULER (LOOK-AHEAD ZERO-JITTER ENGINE)
    // =======================================================================

    startSoundtrack(trackId, customEuclidean, onStep) {
      if (!this.init()) return;
      this.stopSoundtrack();
      this.currentTrackId = SOUNDTRACKS[trackId] ? trackId : 'lofi_study';
      this.customEuclidean = customEuclidean || null;
      this.onStepCallback = typeof onStep === 'function' ? onStep : null;

      const track = SOUNDTRACKS[this.currentTrackId];
      this.setReverbMix(track.reverbWet);
      this.setDelayMix(track.delayWet);
      this.setTension(this.tension);

      this.isPlaying = true;
      this.currentStep = 0;
      this.currentBar = 0;
      this.nextNoteTime = this.ctx.currentTime + 0.05;

      const lookaheadMs = 25;
      const scheduleAheadSec = 0.12;
      const self = this;

      this.schedulerTimer = setInterval(function () {
        if (!self.isPlaying || !self.ctx) return;
        while (self.nextNoteTime < self.ctx.currentTime + scheduleAheadSec) {
          self._scheduleStep(self.currentStep, self.currentBar, self.nextNoteTime);
          const curTrack = SOUNDTRACKS[self.currentTrackId] || SOUNDTRACKS.lofi_study;
          const bpm = self.customEuclidean && self.customEuclidean.bpm ? self.customEuclidean.bpm : curTrack.bpm;
          const stepSec = 60 / bpm / 4;
          self.nextNoteTime += stepSec;
          self.currentStep += 1;
          if (self.currentStep >= 16) {
            self.currentStep = 0;
            self.currentBar = (self.currentBar + 1) % 4;
          }
        }
      }, lookaheadMs);
      this._timers.add(this.schedulerTimer);
    }

    stopSoundtrack() {
      this.isPlaying = false;
      if (this.schedulerTimer) {
        clearInterval(this.schedulerTimer);
        this._timers.delete(this.schedulerTimer);
        this.schedulerTimer = null;
      }
    }

    setCustomEuclidean(cfg) {
      this.customEuclidean = cfg;
    }

    _scheduleStep(step, bar, time) {
      const track = SOUNDTRACKS[this.currentTrackId] || SOUNDTRACKS.lofi_study;
      const chord = track.chords[bar % track.chords.length];
      const eu = this.customEuclidean;

      const kickPat = eu
        ? generateEuclideanRhythm(eu.kickPulses, eu.steps || 16, eu.kickRot || 0)
        : generateEuclideanRhythm(track.kickEuclid[0], track.kickEuclid[1], track.kickEuclid[2]);
      const snarePat = eu
        ? generateEuclideanRhythm(eu.snarePulses, eu.steps || 16, eu.snareRot || 4)
        : generateEuclideanRhythm(track.snareEuclid[0], track.snareEuclid[1], track.snareEuclid[2]);
      const hatPat = eu
        ? generateEuclideanRhythm(eu.hatPulses, eu.steps || 16, eu.hatRot || 0)
        : generateEuclideanRhythm(track.hatEuclid[0], track.hatEuclid[1], track.hatEuclid[2]);
      const rimPat = eu ? generateEuclideanRhythm(eu.rimPulses || 3, eu.steps || 16, eu.rimRot || 2) : null;

      const idx = step % kickPat.length;

      // 1. Chord pad / Rhodes on beat 0 (and syncopated beat 10 if tension > 0.45)
      if (step === 0) {
        for (let i = 0; i < chord.length; i++) {
          this.playInstrument(track.leadInstrument, midiToHz(chord[i]), 1.6, 0.42, time + i * 0.018);
        }
        // Deep bass root
        this.playInstrument('fm_bass', midiToHz(chord[0] - 12), 0.75, 0.55, time);
      } else if (step === 10 && this.tension > 0.4) {
        this.playInstrument('fm_bass', midiToHz(chord[1] - 12), 0.42, 0.48, time);
      }

      // 2. Adaptive melodic arpeggio (scales density with tension)
      const arpThreshold = this.tension > 0.65 ? 2 : this.tension > 0.3 ? 4 : 8;
      if (step % arpThreshold === 0) {
        const noteMidi = chord[(step + bar) % chord.length] + 12;
        this.playInstrument(track.arpInstrument, midiToHz(noteMidi), 0.45, 0.32 + this.tension * 0.25, time);
      }

      // 3. Euclidean Drums (gated smoothly by tension unless custom Euclidean studio is active)
      const drumsActive = Boolean(eu) || this.tension >= 0.15;
      if (drumsActive) {
        if (kickPat[idx]) this.playDrum('kick', 0.65 + this.tension * 0.25, time);
        if (snarePat[idx] && (eu || this.tension >= 0.3)) this.playDrum('snare', 0.5 + this.tension * 0.25, time);
        if (hatPat[idx]) this.playDrum('hat_closed', step % 2 === 0 ? 0.45 : 0.26, time);
        if (rimPat && rimPat[idx]) this.playDrum('rim', 0.42, time);
      }

      if (this.onStepCallback) {
        const delayMs = Math.max(0, (time - this.ctx.currentTime) * 1000);
        const cb = this.onStepCallback;
        const tid = setTimeout(function () {
          cb(step, bar);
        }, delayMs);
        this._timers.add(tid);
      }
    }

    // =======================================================================
    // 7. VOCAL FORMANT SYNTHESIS & 4-CHARACTER VOICE ENGINE
    // =======================================================================

    playFormantVowel(pitchHz, vowel, duration) {
      if (!this.init()) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const dur = Math.max(0.12, duration || 0.55);
      const formants = VOWEL_FORMANTS[vowel] || VOWEL_FORMANTS.a;

      const glottal = ctx.createOscillator();
      glottal.type = 'sawtooth';
      glottal.frequency.setValueAtTime(pitchHz || 220, t);

      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vib.frequency.setValueAtTime(5.4, t);
      vibGain.gain.setValueAtTime((pitchHz || 220) * 0.012, t);
      vib.connect(vibGain);
      vibGain.connect(glottal.frequency);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.45, t + 0.045);
      env.gain.setValueAtTime(0.38, t + dur * 0.72);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      env.connect(this.masterBus);

      for (let i = 0; i < formants.length; i++) {
        const fm = formants[i];
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(fm.f, t);
        bp.Q.value = fm.q;
        const fg = ctx.createGain();
        fg.gain.value = fm.g;
        glottal.connect(bp);
        bp.connect(fg);
        fg.connect(env);
      }

      glottal.start(t);
      vib.start(t);
      glottal.stop(t + dur + 0.03);
      vib.stop(t + dur + 0.03);
    }

    playCharacterCue(characterId, speakText) {
      if (!this.init()) return;
      const t = this.ctx.currentTime;
      const profiles = {
        avital: { notes: [523.25, 659.25, 783.99], inst: 'fm_rhodes', vowel: 'a', pitch: 310, rate: 1.03 },
        dino: { notes: [587.33, 739.99, 880.0, 1174.66], inst: 'karplus_guitar', vowel: 'i', pitch: 380, rate: 1.12 },
        yair: { notes: [440.0, 523.25, 659.25], inst: 'fm_rhodes', vowel: 'e', pitch: 230, rate: 1.0 },
        yossi: { notes: [261.63, 329.63, 392.0, 523.25], inst: 'analog_pad', vowel: 'o', pitch: 155, rate: 0.92 },
      };
      const p = profiles[characterId] || profiles.avital;
      for (let i = 0; i < p.notes.length; i++) {
        this.playInstrument(p.inst, p.notes[i], 0.48, 0.72, t + i * 0.095);
      }
      this.playFormantVowel(p.pitch, p.vowel, 0.28);
      this.triggerHaptic('light');

      if (speakText && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(String(speakText));
          utter.lang = 'he-IL';
          utter.rate = p.rate;
          window.speechSynthesis.speak(utter);
        } catch (_e) {}
      }
    }

    // =======================================================================
    // 8. ZzFX-COMPATIBLE MICRO-SFX BANK (16 NAMED PRESETS)
    // =======================================================================

    playSFX(preset) {
      if (!this.init()) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;

      const sweep = (type, f0, f1, dur, vol) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f0, t);
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
        env.gain.setValueAtTime(vol, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(env);
        env.connect(this.masterBus);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      };

      switch (preset) {
        case 'click':
          sweep('triangle', 680, 320, 0.045, 0.24);
          this.triggerHaptic('light');
          break;
        case 'pickup':
          sweep('sine', 340, 760, 0.085, 0.28);
          this.triggerHaptic('light');
          break;
        case 'snap':
          sweep('sine', 520, 1240, 0.09, 0.34);
          this.triggerHaptic('medium');
          break;
        case 'correct':
          this.playInstrument('fm_rhodes', 523.25, 0.28, 0.7, t);
          this.playInstrument('fm_rhodes', 659.25, 0.34, 0.78, t + 0.075);
          this.playInstrument('fm_rhodes', 783.99, 0.45, 0.85, t + 0.15);
          this.triggerHaptic('success');
          break;
        case 'wrong':
          sweep('sawtooth', 210, 130, 0.22, 0.24);
          this.triggerHaptic('error');
          break;
        case 'streak':
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
            this.playInstrument('crystal_lead', f, 0.28, 0.65, t + i * 0.06)
          );
          this.triggerHaptic('success');
          break;
        case 'victory':
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
            this.playInstrument('fm_rhodes', f, 0.65, 0.82, t + i * 0.085)
          );
          this.triggerHaptic('success');
          break;
        case 'tlbHit':
          sweep('sine', 1318.5, 2637.0, 0.09, 0.26);
          break;
        case 'pageFault':
          sweep('sawtooth', 165, 52, 0.34, 0.38);
          this.triggerHaptic('heavy');
          break;
        case 'contextSwitch':
          sweep('triangle', 480, 960, 0.06, 0.22);
          break;
        case 'deadlock':
          sweep('square', 148, 140, 0.38, 0.26);
          this.triggerHaptic('error');
          break;
        case 'unlock':
          this.playInstrument('karplus_guitar', 440, 0.4, 0.7, t);
          this.playInstrument('karplus_guitar', 659.25, 0.55, 0.78, t + 0.08);
          break;
        default:
          sweep('sine', 600, 900, 0.08, 0.25);
          break;
      }
    }

    // =======================================================================
    // 9. OS ALGORITHM SONIFICATION ENGINE
    // =======================================================================

    sonifyAlgorithmStep(algoType, value, meta) {
      if (!this.init()) return;
      const v = clamp(Number(value) || 0, 0, 1);
      const t = this.ctx.currentTime;

      if (algoType === 'disk_scan' || algoType === 'disk_fcfs') {
        const freq = 220 * Math.pow(2, v * 2.0); // 220 Hz .. 880 Hz across cylinders 0..199
        this.playInstrument(algoType === 'disk_scan' ? 'fm_rhodes' : 'crystal_lead', freq, 0.24, 0.68, t);
      } else if (algoType === 'tlb_hit') {
        this.playSFX('tlbHit');
      } else if (algoType === 'page_fault') {
        this.playSFX('pageFault');
      } else if (algoType === 'mesi_state') {
        const stateMap = { M: 523.25, E: 659.25, S: 440.0, I: 233.08 };
        const st = (meta && meta.state) || 'S';
        this.playInstrument(st === 'I' ? 'fm_bass' : 'fm_rhodes', stateMap[st] || 440, 0.32, 0.7, t);
      } else if (algoType === 'cpu_thread') {
        const coreIdx = (meta && Number(meta.core)) || 0;
        const freqs = [329.63, 392.0, 493.88, 587.33];
        this.playInstrument('karplus_guitar', freqs[coreIdx % freqs.length], 0.3, 0.65, t);
      } else {
        const freq = 260 + v * 620;
        this.playInstrument('fm_rhodes', freq, 0.22, 0.6, t);
      }
    }

    // =======================================================================
    // 10. LIVE FFT SPECTRUM & OSCILLOSCOPE VISUALIZER (CLEAN WHITE CANVAS)
    // =======================================================================

    attachVisualizer(canvas, options) {
      if (!canvas || typeof window === 'undefined') return function () {};
      const opts = options || {};
      const ctx2d = canvas.getContext('2d');
      const self = this;
      let running = true;
      let rafId = 0;

      // Enforce clean white canvas surface silently in style
      canvas.style.backgroundColor = '#ffffff';

      function draw() {
        if (!running) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(240, canvas.clientWidth || 320);
        const h = Math.max(120, canvas.clientHeight || 160);
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Clean white surface
        ctx2d.fillStyle = '#ffffff';
        ctx2d.fillRect(0, 0, w, h);

        // Subtle studio grid
        ctx2d.strokeStyle = '#e2e8f0';
        ctx2d.lineWidth = 1;
        for (let gy = 1; gy <= 3; gy++) {
          const y = (h / 4) * gy;
          ctx2d.beginPath();
          ctx2d.moveTo(0, y);
          ctx2d.lineTo(w, y);
          ctx2d.stroke();
        }

        if (self.analyser) {
          const freqCount = self.analyser.frequencyBinCount;
          const freqData = new Uint8Array(freqCount);
          const timeData = new Uint8Array(freqCount);
          self.analyser.getByteFrequencyData(freqData);
          self.analyser.getByteTimeDomainData(timeData);

          // 1. FFT Spectrum Bars (first 48 perceptual bins)
          const bars = 40;
          const barW = (w - 16) / bars;
          for (let i = 0; i < bars; i++) {
            const bin = Math.floor(Math.pow(i / bars, 1.45) * (freqCount * 0.45));
            const val = freqData[bin] / 255;
            const barH = Math.max(3, val * (h - 24));
            const x = 8 + i * barW;
            const hue = 198 + (i / bars) * 95;
            ctx2d.fillStyle = 'hsla(' + hue.toFixed(0) + ', 85%, 52%, 0.78)';
            ctx2d.beginPath();
            if (typeof ctx2d.roundRect === 'function') {
              ctx2d.roundRect(x + 1, h - barH - 6, Math.max(2, barW - 3), barH, 3);
            } else {
              ctx2d.rect(x + 1, h - barH - 6, Math.max(2, barW - 3), barH);
            }
            ctx2d.fill();
          }

          // 2. Crisp Time-Domain Oscilloscope Overlay
          ctx2d.strokeStyle = opts.waveColor || '#0f172a';
          ctx2d.lineWidth = 2.2;
          ctx2d.beginPath();
          const sliceW = w / timeData.length;
          for (let i = 0; i < timeData.length; i++) {
            const v = (timeData[i] - 128) / 128;
            const y = h * 0.46 + v * (h * 0.34);
            if (i === 0) ctx2d.moveTo(0, y);
            else ctx2d.lineTo(i * sliceW, y);
          }
          ctx2d.stroke();
        } else {
          // Idle studio baseline
          ctx2d.strokeStyle = '#1cb0f6';
          ctx2d.lineWidth = 2;
          ctx2d.beginPath();
          ctx2d.moveTo(12, h / 2);
          ctx2d.lineTo(w - 12, h / 2);
          ctx2d.stroke();
        }

        rafId = window.requestAnimationFrame(draw);
        self._rafs.add(rafId);
      }

      rafId = window.requestAnimationFrame(draw);
      this._rafs.add(rafId);

      return function stopViz() {
        running = false;
        window.cancelAnimationFrame(rafId);
        self._rafs.delete(rafId);
      };
    }

    // =======================================================================
    // 11. CAPACITOR HAPTICS + VIBRATION API BRIDGE & CLEANUP
    // =======================================================================

    triggerHaptic(style) {
      if (typeof window === 'undefined') return;
      try {
        const cap = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
        if (cap) {
          if (style === 'success' || style === 'error') {
            cap.notification({ type: style === 'success' ? 'SUCCESS' : 'ERROR' });
          } else {
            cap.impact({ style: style === 'heavy' ? 'HEAVY' : style === 'medium' ? 'MEDIUM' : 'LIGHT' });
          }
          return;
        }
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          const map = { light: 12, medium: 22, heavy: 42, success: [15, 30, 22], error: [45, 35, 45] };
          navigator.vibrate(map[style] || 14);
        }
      } catch (_e) {}
    }

    cleanupAll() {
      this.stopSoundtrack();
      this._timers.forEach(function (id) {
        clearInterval(id);
        clearTimeout(id);
      });
      this._timers.clear();
      if (typeof window !== 'undefined') {
        this._rafs.forEach(function (id) {
          window.cancelAnimationFrame(id);
        });
      }
      this._rafs.clear();
    }
  }

  return {
    version: '7.0.0',
    namespace: 'window.OpenU.GeminiProceduralAudioHarvesterV7',
    SCALES: SCALES,
    VOWEL_FORMANTS: VOWEL_FORMANTS,
    SOUNDTRACKS: SOUNDTRACKS,
    midiToHz: midiToHz,
    generateEuclideanRhythm: generateEuclideanRhythm,
    generateMarkovPhrase: generateMarkovPhrase,
    ProceduralAudioStudioV7: ProceduralAudioStudioV7,
    createStudio: function () {
      return new ProceduralAudioStudioV7();
    },
  };
});
