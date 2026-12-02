// src/core/audio.haptics.js
// ============================================================================
// OpenU Quest — Procedural Web Audio Synthesizer & Capacitor Haptics Bridge
// ============================================================================

export class AudioHapticsController {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, wave = 'sine', duration = 0.15, delay = 0, volume = 0.12) {
    if (this.muted) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(volume, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch (_) {}
  }

  onCorrectAnswer(combo = 1) {
    const pitchBoost = Math.min(1.35, 1 + (combo - 1) * 0.05);
    this.playTone(523.25 * pitchBoost, 'sine', 0.12, 0);
    this.playTone(659.25 * pitchBoost, 'sine', 0.14, 0.08);
    this.playTone(783.99 * pitchBoost, 'triangle', 0.24, 0.16);
  }

  onMistake() {
    this.playTone(196.0, 'sawtooth', 0.16, 0, 0.10);
    this.playTone(146.83, 'sawtooth', 0.24, 0.11, 0.11);
  }
}
