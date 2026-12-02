/**
 * OpenU Quest — Zero-Cost Procedural Sound Synthesizer & Mobile Haptics
 * File: src/core/audio.haptics.js
 * Delivers <100ms sensory dopamine feedback using pure Web Audio API oscillators
 * (0 external MP3 files, 0 KB network overhead) + Capacitor Haptics / Vibration API.
 */

export class AudioHapticsEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  vibrate(pattern = 25) {
    if (this.muted) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(pattern);
      }
    } catch (_) {}
  }

  playTone(freq, durationSec, type = 'sine', startTimeOffset = 0, peakGain = 0.16) {
    if (this.muted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + startTimeOffset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  /** Chime for correct answer (<100ms trigger) */
  playSuccess() {
    this.vibrate(25);
    this.playTone(523.25, 0.11, 'triangle', 0.0, 0.18); // C5
    this.playTone(659.25, 0.12, 'triangle', 0.07, 0.18); // E5
    this.playTone(783.99, 0.22, 'sine', 0.14, 0.20);     // G5
  }

  /** Pitch-escalating arpeggio for Combo Streaks (x2, x3, x5) */
  playCombo(comboStep = 2) {
    this.vibrate([20, 30, 35]);
    const shift = Math.pow(1.059463, Math.min(12, comboStep));
    this.playTone(523.25 * shift, 0.09, 'triangle', 0.0, 0.18);
    this.playTone(659.25 * shift, 0.09, 'triangle', 0.06, 0.18);
    this.playTone(783.99 * shift, 0.11, 'triangle', 0.12, 0.20);
    this.playTone(1046.50 * shift, 0.24, 'sine', 0.18, 0.22);
  }

  /** Low sawtooth thud when losing a heart / privilege violation Trap */
  playMistake() {
    this.vibrate([60, 40, 80]);
    this.playTone(174.61, 0.16, 'sawtooth', 0.0, 0.15);
    this.playTone(130.81, 0.26, 'sawtooth', 0.12, 0.16);
  }

  /** Energetic shield recharge pulse when completing 60s Shield Recovery */
  playShieldRecovery() {
    this.vibrate([30, 25, 30, 25, 60]);
    [329.63, 440.0, 554.37, 659.25, 880.0].forEach((f, idx) => {
      this.playTone(f, 0.14, 'sine', idx * 0.06, 0.18);
    });
  }

  /** Boss damage hit sound for G10 Boss Raid */
  playBossHit() {
    this.vibrate([40, 20, 50]);
    this.playTone(220.0, 0.08, 'square', 0.0, 0.15);
    this.playTone(440.0, 0.12, 'triangle', 0.05, 0.18);
    this.playTone(880.0, 0.18, 'sine', 0.10, 0.20);
  }

  /** Full stage/boss victory fanfare */
  playVictoryFanfare() {
    this.vibrate([40, 30, 40, 30, 120]);
    const notes = [
      { f: 523.25, t: 0.0, d: 0.12 },
      { f: 659.25, t: 0.10, d: 0.12 },
      { f: 783.99, t: 0.20, d: 0.12 },
      { f: 1046.50, t: 0.32, d: 0.35 }
    ];
    notes.forEach((n) => this.playTone(n.f, n.d, 'triangle', n.t, 0.22));
  }
}
