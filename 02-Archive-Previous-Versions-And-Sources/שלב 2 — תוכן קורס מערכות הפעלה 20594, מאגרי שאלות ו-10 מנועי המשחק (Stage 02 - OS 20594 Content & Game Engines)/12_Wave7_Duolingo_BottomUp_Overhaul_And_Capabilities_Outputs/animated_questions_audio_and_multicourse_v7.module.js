/**
 * OpenU Quest (Wave 7 — Bottom-Up Duolingo CS Edition)
 * Agent 10: Animated Question Cards, Adaptive Multi-Stem Music & Voice Studio,
 *           and 7-Course Bottom-Up Catalog Controller
 *
 * Global Namespace: window.OpenU.AnimatedQuestionsAudioAndMultiCourseV7
 * Zero external dependencies, zero eval/new Function, zero meta-labels in UI.
 * Hebrew Threads terminology: תהליכונים / תהליכון exclusively.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (typeof root !== "undefined") {
    root.OpenU = root.OpenU || {};
    root.OpenU.AnimatedQuestionsAudioAndMultiCourseV7 = api;
    root.OpenU.AudioStudioV7 = api.StudioAudioAndVoiceEngineV7;
    root.OpenU.QuestionEngineV7 = api.AnimatedQuestionCardEngineV7;
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const STORAGE_KEY = "openu_quest_v7_agent10_state";

  // ==========================================================================
  // 1. SIDE-POPPING CHARACTER PORTRAITS (Clean Illustrated SVG Avatars)
  // ==========================================================================
  const CHARACTER_PROFILES = {
    avital: {
      characterId: "avital",
      nameHe: "אביטל",
      accent: "#58CC02",
      accentDark: "#46A302",
      bgSoft: "#F0FDF4",
      popDirection: "popFromRight",
      pitch: 1.12,
      rate: 1.0,
      chimeNotes: [523.25, 659.25, 783.99],
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" width="68" height="68" aria-hidden="true">
        <circle cx="40" cy="40" r="37" fill="#DCFCE7" stroke="#58CC02" stroke-width="3.5"/>
        <path d="M18 38 C18 18, 62 18, 62 38 L62 56 C62 60, 56 62, 52 58 L28 58 C24 62, 18 60, 18 56 Z" fill="#451A03"/>
        <circle cx="40" cy="41" r="19" fill="#FDE68A"/>
        <circle cx="33" cy="39" r="2.7" fill="#0F172A"/>
        <circle cx="47" cy="39" r="2.7" fill="#0F172A"/>
        <path d="M33 48 Q40 54 47 48" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M22 72 C24 60, 56 60, 58 72" fill="#16A34A"/>
      </svg>`
    },
    dino: {
      characterId: "dino",
      nameHe: "דינו",
      accent: "#FF9600",
      accentDark: "#CC7700",
      bgSoft: "#FFFBEB",
      popDirection: "popFromLeft",
      pitch: 1.28,
      rate: 1.12,
      chimeNotes: [587.33, 739.99, 880.0],
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" width="68" height="68" aria-hidden="true">
        <circle cx="40" cy="40" r="37" fill="#FEF3C7" stroke="#FF9600" stroke-width="3.5"/>
        <ellipse cx="22" cy="38" rx="7" ry="13" fill="#B45309" transform="rotate(14 22 38)"/>
        <ellipse cx="58" cy="38" rx="7" ry="13" fill="#B45309" transform="rotate(-14 58 38)"/>
        <circle cx="40" cy="42" r="20" fill="#F59E0B"/>
        <ellipse cx="40" cy="48" rx="11" ry="8" fill="#FEF3C7"/>
        <circle cx="33" cy="37" r="2.8" fill="#0F172A"/>
        <circle cx="47" cy="37" r="2.8" fill="#0F172A"/>
        <ellipse cx="40" cy="45" rx="4.2" ry="3" fill="#0F172A"/>
        <path d="M35 51 Q40 55 45 51" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    yair: {
      characterId: "yair",
      nameHe: "יאיר",
      accent: "#1CB0F6",
      accentDark: "#1899D6",
      bgSoft: "#F0F9FF",
      popDirection: "popFromRight",
      pitch: 0.98,
      rate: 1.04,
      chimeNotes: [392.0, 493.88, 587.33],
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" width="68" height="68" aria-hidden="true">
        <circle cx="40" cy="40" r="37" fill="#E0F2FE" stroke="#1CB0F6" stroke-width="3.5"/>
        <path d="M22 33 C22 18, 58 18, 58 33 L56 29 L46 25 L34 25 L24 29 Z" fill="#1E293B"/>
        <circle cx="40" cy="41" r="18" fill="#FED7AA"/>
        <rect x="27" y="34" width="11" height="8" rx="3" fill="none" stroke="#0F172A" stroke-width="2.2"/>
        <rect x="42" y="34" width="11" height="8" rx="3" fill="none" stroke="#0F172A" stroke-width="2.2"/>
        <line x1="38" y1="38" x2="42" y2="38" stroke="#0F172A" stroke-width="2"/>
        <circle cx="32.5" cy="38" r="2" fill="#0F172A"/>
        <circle cx="47.5" cy="38" r="2" fill="#0F172A"/>
        <path d="M34 49 Q40 53 46 49" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M22 72 C24 60, 56 60, 58 72" fill="#0284C7"/>
      </svg>`
    },
    yossi: {
      characterId: "yossi",
      nameHe: "פרופ׳ יוסי",
      accent: "#CE82FF",
      accentDark: "#A568CC",
      bgSoft: "#FAF5FF",
      popDirection: "popFromLeft",
      pitch: 0.84,
      rate: 0.94,
      chimeNotes: [261.63, 329.63, 392.0],
      svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" width="68" height="68" aria-hidden="true">
        <circle cx="40" cy="40" r="37" fill="#F3E8FF" stroke="#CE82FF" stroke-width="3.5"/>
        <polygon points="40,12 63,21 40,29 17,21" fill="#312E81"/>
        <rect x="27" y="23" width="26" height="6" rx="2" fill="#4338CA"/>
        <circle cx="40" cy="43" r="17" fill="#FDE68A"/>
        <circle cx="33.5" cy="41" r="2.4" fill="#0F172A"/>
        <circle cx="46.5" cy="41" r="2.4" fill="#0F172A"/>
        <path d="M29 52 Q40 60 51 52 Q48 63 40 63 Q32 63 29 52 Z" fill="#CBD5E1"/>
        <path d="M35 50 Q40 53 45 50" fill="none" stroke="#0F172A" stroke-width="2.1" stroke-linecap="round"/>
      </svg>`
    }
  };

  // ==========================================================================
  // 2. ADAPTIVE MULTI-STEM MUSIC & HEBREW VOICE STUDIO (Web Audio API)
  // ==========================================================================
  class StudioAudioAndVoiceEngineV7 {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.analyser = null;
      this.stemGains = {};
      this.stemsEnabled = { chords: true, bass: true, melody: true, percussion: true };
      this.masterVolume = 0.42;
      this.muted = false;
      this.voiceEnabled = true;
      this.activeWorldId = "c418_ambient";
      this.isPlaying = false;
      this.stepTimer = null;
      this.stepIndex = 0;
      this.comboLevel = 1;
      this.rainNode = null;
      this.vizRafId = null;

      this.worlds = {
        lofi_rhodes: {
          id: "lofi_rhodes",
          title: "אווירת לימוד רגועה (Lofi Rhodes)",
          bpm: 76,
          chords: [
            [293.66, 349.23, 440.0, 523.25],
            [196.0, 246.94, 329.63, 440.0],
            [261.63, 329.63, 392.0, 493.88],
            [220.0, 277.18, 329.63, 392.0]
          ],
          bass: [146.83, 98.0, 130.81, 110.0],
          melody: [587.33, 0, 523.25, 440.0, 493.88, 0, 392.0, 440.0],
          wave: "sine"
        },
        c418_ambient: {
          id: "c418_ambient",
          title: "אמביינט מפת העולמות (Felt Piano)",
          bpm: 68,
          chords: [
            [261.63, 329.63, 392.0],
            [220.0, 261.63, 329.63],
            [174.61, 220.0, 261.63],
            [196.0, 246.94, 293.66]
          ],
          bass: [130.81, 110.0, 87.31, 98.0],
          melody: [523.25, 0, 659.25, 0, 783.99, 659.25, 0, 587.33],
          wave: "triangle"
        },
        lena_raine_focus: {
          id: "lena_raine_focus",
          title: "פוקוס מבחנים מתפתח (Synth Pulse)",
          bpm: 114,
          chords: [
            [220.0, 261.63, 329.63],
            [174.61, 220.0, 261.63],
            [261.63, 329.63, 392.0],
            [196.0, 246.94, 293.66]
          ],
          bass: [110.0, 87.31, 130.81, 98.0],
          melody: [440.0, 523.25, 659.25, 523.25, 587.33, 659.25, 783.99, 659.25],
          wave: "triangle"
        },
        ben_prunty_kernel: {
          id: "ben_prunty_kernel",
          title: "מעבדת קרנל חללית (Space Arpeggio)",
          bpm: 106,
          chords: [
            [246.94, 293.66, 369.99],
            [196.0, 246.94, 293.66],
            [220.0, 277.18, 329.63],
            [185.0, 220.0, 277.18]
          ],
          bass: [123.47, 98.0, 110.0, 92.5],
          melody: [493.88, 587.33, 739.99, 587.33, 440.0, 554.37, 659.25, 554.37],
          wave: "sawtooth"
        },
        toby_kondo_arcade: {
          id: "toby_kondo_arcade",
          title: "אנרגיית משחק ורצף (Chiptune Hero)",
          bpm: 134,
          chords: [
            [261.63, 329.63, 392.0],
            [293.66, 369.99, 440.0],
            [329.63, 392.0, 493.88],
            [261.63, 329.63, 523.25]
          ],
          bass: [130.81, 146.83, 164.81, 130.81],
          melody: [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33],
          wave: "square"
        },
        calm_rain_binaural: {
          id: "calm_rain_binaural",
          title: "גשם עדין לריכוז בחינה",
          bpm: 60,
          chords: [
            [196.0, 293.66],
            [220.0, 329.63],
            [174.61, 261.63],
            [196.0, 293.66]
          ],
          bass: [98.0, 110.0, 87.31, 98.0],
          melody: [392.0, 0, 0, 440.0, 0, 0, 349.23, 0],
          wave: "sine"
        }
      };
    }

    ensureContext() {
      if (typeof window === "undefined") return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.masterVolume;

        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.masterGain.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);

        ["chords", "bass", "melody", "percussion"].forEach((s) => {
          const g = this.ctx.createGain();
          g.gain.value = this.stemsEnabled[s] ? 1.0 : 0.0;
          g.connect(this.masterGain);
          this.stemGains[s] = g;
        });
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setMasterVolume(val) {
      this.masterVolume = Math.max(0, Math.min(1, Number(val) || 0));
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.masterVolume, this.ctx.currentTime, 0.03);
      }
    }

    setMuted(flag) {
      this.muted = Boolean(flag);
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.masterVolume, this.ctx.currentTime, 0.03);
      }
      if (this.muted) this.stopSpeech();
    }

    setStemEnabled(stemName, enabled) {
      this.stemsEnabled[stemName] = Boolean(enabled);
      if (this.stemGains[stemName] && this.ctx) {
        this.stemGains[stemName].gain.setTargetAtTime(enabled ? 1.0 : 0.0, this.ctx.currentTime, 0.04);
      }
    }

    setComboLevel(combo) {
      this.comboLevel = Math.max(1, Math.min(5, Number(combo) || 1));
    }

    startWorld(worldId) {
      if (worldId && this.worlds[worldId]) {
        this.activeWorldId = worldId;
      }
      const ctx = this.ensureContext();
      if (!ctx) return false;

      this.stopMusic();
      this.isPlaying = true;
      this.stepIndex = 0;

      const world = this.worlds[this.activeWorldId];
      const eighthMs = Math.round((60 / world.bpm / 2) * 1000);

      if (this.activeWorldId === "calm_rain_binaural") {
        this.startRainLayer();
      }

      this.scheduleStep();
      this.stepTimer = setInterval(() => this.scheduleStep(), eighthMs);
      return true;
    }

    startRainLayer() {
      if (!this.ctx || !this.stemGains.percussion) return;
      try {
        const bufferSize = this.ctx.sampleRate * 2;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 0.9;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = noiseBuffer;
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 950;
        const gain = this.ctx.createGain();
        gain.gain.value = 0.08;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.stemGains.percussion);
        src.start();
        this.rainNode = src;
      } catch (_e) {}
    }

    scheduleStep() {
      if (!this.isPlaying || !this.ctx || this.muted) return;
      const world = this.worlds[this.activeWorldId];
      const now = this.ctx.currentTime;
      const step = this.stepIndex;
      const barIdx = Math.floor(step / 8) % world.chords.length;

      // 1. Chords stem on beat 1 of each bar
      if (step % 8 === 0 && this.stemsEnabled.chords) {
        const notes = world.chords[barIdx];
        notes.forEach((freq) => {
          this.triggerTone(freq, now, 1.45, world.wave === "square" ? "triangle" : "sine", 0.055, this.stemGains.chords, 1200 + this.comboLevel * 220);
        });
      }

      // 2. Bass stem on beats 1 and 5
      if ((step % 4 === 0) && this.stemsEnabled.bass) {
        const bFreq = world.bass[barIdx];
        this.triggerTone(bFreq, now, 0.42, "triangle", 0.11, this.stemGains.bass, 650);
      }

      // 3. Melody / Arp stem
      if (this.stemsEnabled.melody) {
        const mFreq = world.melody[step % world.melody.length];
        if (mFreq > 0) {
          const boost = 0.045 + (this.comboLevel - 1) * 0.012;
          this.triggerTone(mFreq, now, 0.24, world.wave, boost, this.stemGains.melody, 1800 + this.comboLevel * 300);
        }
      }

      // 4. Percussion stem (soft kick + crisp hat)
      if (this.stemsEnabled.percussion && this.activeWorldId !== "calm_rain_binaural") {
        if (step % 4 === 0) this.triggerKick(now, 0.09);
        if (step % 4 === 2) this.triggerHat(now, 0.025);
      }

      this.stepIndex += 1;
    }

    triggerTone(freq, startTime, duration, waveType, peakGain, destNode, cutoffHz) {
      try {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        osc.type = waveType || "sine";
        osc.frequency.setValueAtTime(freq, startTime);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(cutoffHz || 2000, startTime);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(destNode || this.masterGain);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.02);
      } catch (_e) {}
    }

    triggerKick(now, peak) {
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
        gain.gain.setValueAtTime(peak, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(gain);
        gain.connect(this.stemGains.percussion);
        osc.start(now);
        osc.stop(now + 0.15);
      } catch (_e) {}
    }

    triggerHat(now, peak) {
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(5200, now);
        gain.gain.setValueAtTime(peak, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        osc.connect(gain);
        gain.connect(this.stemGains.percussion);
        osc.start(now);
        osc.stop(now + 0.05);
      } catch (_e) {}
    }

    stopMusic() {
      this.isPlaying = false;
      if (this.stepTimer) {
        clearInterval(this.stepTimer);
        this.stepTimer = null;
      }
      if (this.rainNode) {
        try { this.rainNode.stop(); } catch (_e) {}
        this.rainNode = null;
      }
    }

    playButtonPress() {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.triggerTone(420, ctx.currentTime, 0.055, "triangle", 0.08, this.masterGain, 2400);
    }

    playCardPop() {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      this.triggerTone(340, t, 0.06, "sine", 0.06, this.masterGain, 1800);
      this.triggerTone(520, t + 0.045, 0.08, "sine", 0.07, this.masterGain, 2200);
    }

    playCorrect(combo) {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      const shift = Math.pow(1.06, Math.min(6, (combo || 1) - 1));
      [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) => {
        this.triggerTone(n * shift, t + idx * 0.065, 0.22, "triangle", 0.11, this.masterGain, 3200);
      });
    }

    playWrong() {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      this.triggerTone(220, t, 0.16, "sawtooth", 0.07, this.masterGain, 700);
      this.triggerTone(185, t + 0.11, 0.22, "sawtooth", 0.07, this.masterGain, 600);
    }

    playCharacterChime(characterId) {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const prof = CHARACTER_PROFILES[characterId] || CHARACTER_PROFILES.avital;
      const t = ctx.currentTime;
      prof.chimeNotes.forEach((freq, idx) => {
        this.triggerTone(freq, t + idx * 0.06, 0.16, "sine", 0.075, this.masterGain, 2600);
      });
    }

    speakCharacter(characterId, text) {
      this.playCharacterChime(characterId);
      if (!this.voiceEnabled || this.muted || typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const cleanText = String(text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 240);
        if (!cleanText) return;
        const prof = CHARACTER_PROFILES[characterId] || CHARACTER_PROFILES.avital;
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = "he-IL";
        utter.pitch = prof.pitch;
        utter.rate = prof.rate;
        window.speechSynthesis.speak(utter);
      } catch (_e) {}
    }

    stopSpeech() {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (_e) {}
      }
    }

    attachVisualizer(canvasEl) {
      this.stopVisualizer();
      if (!canvasEl) return;
      const c2d = canvasEl.getContext("2d");
      let phase = 0;

      const draw = () => {
        this.vizRafId = requestAnimationFrame(draw);
        const w = canvasEl.width;
        const h = canvasEl.height;
        c2d.fillStyle = "#ffffff";
        c2d.fillRect(0, 0, w, h);

        // Subtle grid
        c2d.strokeStyle = "#f1f5f9";
        c2d.lineWidth = 1;
        for (let y = 24; y < h; y += 28) {
          c2d.beginPath();
          c2d.moveTo(0, y);
          c2d.lineTo(w, y);
          c2d.stroke();
        }

        if (this.analyser && this.isPlaying && !this.muted) {
          const freqData = new Uint8Array(this.analyser.frequencyBinCount);
          const timeData = new Uint8Array(this.analyser.fftSize);
          this.analyser.getByteFrequencyData(freqData);
          this.analyser.getByteTimeDomainData(timeData);

          const bars = 36;
          const barW = (w - 28) / bars;
          for (let i = 0; i < bars; i++) {
            const val = freqData[i * 2] / 255;
            const bh = Math.max(6, val * (h - 32));
            c2d.fillStyle = i % 2 === 0 ? "#0ea5e9" : "#6366f1";
            c2d.fillRect(14 + i * barW, h - 14 - bh, barW - 3, bh);
          }

          c2d.strokeStyle = "#10b981";
          c2d.lineWidth = 2.4;
          c2d.beginPath();
          const slice = w / timeData.length;
          for (let i = 0; i < timeData.length; i++) {
            const y = (timeData[i] / 128.0) * (h / 2);
            if (i === 0) c2d.moveTo(0, y);
            else c2d.lineTo(i * slice, y);
          }
          c2d.stroke();
        } else {
          // Gentle live harmonic preview when paused
          phase += 0.04;
          c2d.strokeStyle = "#0ea5e9";
          c2d.lineWidth = 2.2;
          c2d.beginPath();
          for (let x = 0; x < w; x += 4) {
            const y = h / 2 + Math.sin(x * 0.03 + phase) * 14 + Math.cos(x * 0.015 - phase) * 7;
            if (x === 0) c2d.moveTo(x, y);
            else c2d.lineTo(x, y);
          }
          c2d.stroke();
          c2d.fillStyle = "#475569";
          c2d.font = "bold 12px Heebo, sans-serif";
          c2d.textAlign = "center";
          c2d.fillText("לחצו על הפעל מוזיקה כדי לראות ולשמוע את הספקטרום החי", w / 2, h - 16);
        }
      };

      draw();
    }

    stopVisualizer() {
      if (this.vizRafId) {
        cancelAnimationFrame(this.vizRafId);
        this.vizRafId = null;
      }
    }

    cleanupAll() {
      this.stopMusic();
      this.stopSpeech();
      this.stopVisualizer();
    }
  }

  // ==========================================================================
  // 3. ANIMATED VISUAL EXPLANATION DIAGRAMS & CUSTOM 3D BUTTON EMBLEMS
  // ==========================================================================
  class VisualExplanationDiagramEngineV7 {
    static renderButtonEmblem(motif, accentColor) {
      const col = accentColor || "#0284c7";
      const map = {
        layers_stack: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><polygon points="22,6 38,14 22,22 6,14" fill="#ffffff" opacity="0.95"/><polyline points="6,22 22,30 38,22" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><polyline points="6,29 22,37 38,29" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/></svg>`,
        threads_cpu: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><rect x="11" y="11" width="22" height="22" rx="5" fill="none" stroke="#ffffff" stroke-width="2.8"/><path d="M16 17 C20 17, 24 27, 28 27" fill="none" stroke="#fde047" stroke-width="2.5"/><path d="M16 27 C20 27, 24 17, 28 17" fill="none" stroke="#ffffff" stroke-width="2.5"/><circle cx="22" cy="6" r="2.3" fill="#ffffff"/><circle cx="22" cy="38" r="2.3" fill="#ffffff"/></svg>`,
        mmu_paging: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><rect x="6" y="10" width="12" height="24" rx="3" fill="none" stroke="#ffffff" stroke-width="2.5"/><rect x="26" y="10" width="12" height="24" rx="3" fill="none" stroke="#fde047" stroke-width="2.5"/><path d="M18 16 L26 26" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/><path d="M18 26 L26 16" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/></svg>`,
        inode_tree: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><circle cx="22" cy="10" r="5" fill="#fde047"/><circle cx="11" cy="32" r="4.5" fill="#ffffff"/><circle cx="22" cy="32" r="4.5" fill="#ffffff"/><circle cx="33" cy="32" r="4.5" fill="#ffffff"/><path d="M22 15 L11 27 M22 15 L22 27 M22 15 L33 27" stroke="#ffffff" stroke-width="2.3"/></svg>`,
        disk_raid: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><circle cx="22" cy="22" r="15" fill="none" stroke="#ffffff" stroke-width="2.8"/><circle cx="22" cy="22" r="5" fill="#fde047"/><line x1="22" y1="22" x2="34" y2="12" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/></svg>`,
        deadlock_rag: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><circle cx="13" cy="14" r="5.5" fill="none" stroke="#ffffff" stroke-width="2.5"/><rect x="26" y="9" width="10" height="10" rx="2" fill="none" stroke="#fde047" stroke-width="2.5"/><rect x="8" y="26" width="10" height="10" rx="2" fill="none" stroke="#fde047" stroke-width="2.5"/><circle cx="31" cy="31" r="5.5" fill="none" stroke="#ffffff" stroke-width="2.5"/><path d="M19 14 L25 14 M31 20 L31 25 M25 31 L19 31 M13 25 L13 20" stroke="#ffffff" stroke-width="2"/></svg>`,
        hypervisor_vm: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><rect x="7" y="29" width="30" height="7" rx="2.5" fill="#ffffff"/><rect x="7" y="19" width="30" height="6" rx="2.5" fill="#fde047"/><rect x="8" y="8" width="12" height="8" rx="2" fill="none" stroke="#ffffff" stroke-width="2.3"/><rect x="24" y="8" width="12" height="8" rx="2" fill="none" stroke="#ffffff" stroke-width="2.3"/></svg>`,
        mesi_cores: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2.5" fill="#ffffff"/><rect x="25" y="8" width="11" height="11" rx="2.5" fill="#fde047"/><rect x="8" y="25" width="11" height="11" rx="2.5" fill="#fde047"/><rect x="25" y="25" width="11" height="11" rx="2.5" fill="#ffffff"/><line x1="19" y1="13" x2="25" y2="13" stroke="#ffffff" stroke-width="2.2"/><line x1="19" y1="30" x2="25" y2="30" stroke="#ffffff" stroke-width="2.2"/></svg>`,
        acl_shield: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><path d="M22 6 L35 11 V22 C35 30 28 36 22 38 C16 36 9 30 9 22 V11 Z" fill="none" stroke="#ffffff" stroke-width="2.8"/><path d="M16 22 L20.5 26.5 L29 17.5" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        docker_xv6: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><rect x="8" y="22" width="28" height="12" rx="4" fill="#ffffff"/><rect x="12" y="13" width="6" height="6" rx="1.2" fill="#fde047"/><rect x="20" y="13" width="6" height="6" rx="1.2" fill="#fde047"/><rect x="28" y="13" width="6" height="6" rx="1.2" fill="#fde047"/></svg>`,
        trophy_crown: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><path d="M8 31 L11 14 L18 22 L22 11 L26 22 L33 14 L36 31 Z" fill="#fde047" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
        matrix_grid: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><path d="M12 10 H8 V34 H12 M32 10 H36 V34 H32" fill="none" stroke="#ffffff" stroke-width="2.8"/><circle cx="17" cy="17" r="2.6" fill="#fde047"/><circle cx="27" cy="17" r="2.6" fill="#ffffff"/><circle cx="17" cy="27" r="2.6" fill="#ffffff"/><circle cx="27" cy="27" r="2.6" fill="#fde047"/></svg>`,
        real_line: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><line x1="6" y1="26" x2="38" y2="26" stroke="#ffffff" stroke-width="2.8"/><path d="M10 30 Q22 6 34 16" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/><circle cx="28" cy="15" r="3" fill="#ffffff"/></svg>`,
        astar_graph: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><circle cx="10" cy="31" r="4.5" fill="#ffffff"/><circle cx="22" cy="12" r="4.5" fill="#fde047"/><circle cx="34" cy="29" r="4.5" fill="#ffffff"/><path d="M13 27 L20 16 L31 25" fill="none" stroke="#fde047" stroke-width="2.8"/></svg>`,
        cia_triad: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><polygon points="22,8 36,33 8,33" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/><circle cx="22" cy="24" r="4" fill="#fde047"/></svg>`,
        ast_tree: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><circle cx="22" cy="11" r="5" fill="#fde047"/><circle cx="12" cy="31" r="4.5" fill="#ffffff"/><circle cx="32" cy="31" r="4.5" fill="#ffffff"/><line x1="19" y1="15" x2="14" y2="27" stroke="#ffffff" stroke-width="2.5"/><line x1="25" y1="15" x2="30" y2="27" stroke="#ffffff" stroke-width="2.5"/></svg>`,
        oop_obj: `<svg viewBox="0 0 44 44" width="34" height="34" aria-hidden="true"><rect x="9" y="10" width="26" height="24" rx="5" fill="none" stroke="#ffffff" stroke-width="2.8"/><line x1="9" y1="18" x2="35" y2="18" stroke="#fde047" stroke-width="2.4"/><line x1="14" y1="24" x2="30" y2="24" stroke="#ffffff" stroke-width="2.2"/></svg>`
      };
      return map[motif] || map.layers_stack;
    }

    static renderAnimatedXRayDiagram(diagramType, chapterId) {
      const key = String(diagramType || `os_ch${chapterId || 1}`);
      const diagrams = {
        os_ch1: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="18" y="26" width="136" height="88" rx="12" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          <text x="86" y="54" text-anchor="middle" font-family="Heebo, sans-serif" font-size="13" font-weight="800" fill="#0369a1">מרחב משתמש</text>
          <text x="86" y="76" text-anchor="middle" font-family="monospace" font-size="11" fill="#0f172a">PSW.Mode = 1</text>
          <text x="86" y="96" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#475569">read(fd, buf, n)</text>
          <path d="M156 54 L224 54" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.1s" repeatCount="indefinite"/></path>
          <text x="190" y="45" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#dc2626">TRAP</text>
          <rect x="226" y="22" width="130" height="96" rx="12" fill="#fef2f2" stroke="#ef4444" stroke-width="2.2"/>
          <text x="291" y="50" text-anchor="middle" font-family="Heebo, sans-serif" font-size="13" font-weight="800" fill="#991b1b">מצב גרעין</text>
          <text x="291" y="72" text-anchor="middle" font-family="monospace" font-size="11" fill="#0f172a">PSW.Mode = 0</text>
          <text x="291" y="94" text-anchor="middle" font-family="monospace" font-size="10" fill="#b91c1c">sys_call_table[i]</text>
          <path d="M358 70 L398 70" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.1s" repeatCount="indefinite"/></path>
          <rect x="400" y="34" width="102" height="72" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="451" y="64" text-anchor="middle" font-family="Heebo, sans-serif" font-size="12" font-weight="800" fill="#065f46">חומרה / I/O</text>
          <text x="451" y="84" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#047857">IRET ➔ User</text>
        </svg>`,
        os_ch2: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="18" y="24" width="128" height="92" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="82" y="50" text-anchor="middle" font-family="Heebo, sans-serif" font-size="12.5" font-weight="800" fill="#1e40af">מוכן (READY)</text>
          <text x="82" y="74" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#334155">T1, T2 תהליכונים</text>
          <path d="M148 56 L196 56" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <rect x="198" y="24" width="132" height="92" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2.2"/>
          <text x="264" y="50" text-anchor="middle" font-family="Heebo, sans-serif" font-size="12.5" font-weight="800" fill="#065f46">רץ (RUNNING)</text>
          <text x="264" y="74" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#047857">CPU Core • PC/SP</text>
          <text x="264" y="96" text-anchor="middle" font-family="monospace" font-size="10" fill="#059669">Mutex / Sem</text>
          <path d="M332 70 L374 70" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.2s" repeatCount="indefinite"/></path>
          <rect x="376" y="24" width="126" height="92" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
          <text x="439" y="50" text-anchor="middle" font-family="Heebo, sans-serif" font-size="12.5" font-weight="800" fill="#92400e">חסום (BLOCKED)</text>
          <text x="439" y="74" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#b45309">I/O or sem_wait</text>
        </svg>`,
        os_ch3: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="16" y="28" width="128" height="86" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          <text x="80" y="56" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#0369a1">Virtual Addr</text>
          <text x="80" y="78" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">[ VPN | Offset ]</text>
          <path d="M146 70 L186 70" stroke="#6366f1" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <rect x="188" y="22" width="144" height="98" rx="10" fill="#f5f3ff" stroke="#6366f1" stroke-width="2.2"/>
          <text x="260" y="48" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#4338ca">MMU + TLB</text>
          <text x="260" y="72" text-anchor="middle" font-family="monospace" font-size="10" fill="#4f46e5">Hit ➔ PFN Fast</text>
          <text x="260" y="94" text-anchor="middle" font-family="monospace" font-size="10" fill="#dc2626">Miss ➔ Page Walk</text>
          <path d="M334 70 L376 70" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <rect x="378" y="28" width="126" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="441" y="56" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#065f46">Physical RAM</text>
          <text x="441" y="78" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#047857">[ PFN | Offset ]</text>
        </svg>`,
        os_ch4: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="16" y="28" width="126" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="79" y="56" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#1e40af">Process FDT</text>
          <text x="79" y="78" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">fd[3] ➔ SFT#1</text>
          <path d="M144 70 L186 70" stroke="#7c3aed" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <rect x="188" y="28" width="136" height="86" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="256" y="56" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#5b21b6">System SFT</text>
          <text x="256" y="78" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#4c1d95">offset • refCount</text>
          <path d="M326 70 L368 70" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <rect x="370" y="24" width="134" height="94" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="437" y="52" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#065f46">Inode #42</text>
          <text x="437" y="74" text-anchor="middle" font-family="monospace" font-size="10" fill="#047857">12 Direct + Indirect</text>
          <text x="437" y="94" text-anchor="middle" font-family="monospace" font-size="10" fill="#059669">nlink • Data Blocks</text>
        </svg>`,
        os_ch5: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="18" y="26" width="136" height="88" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="86" y="54" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#92400e">DMA Controller</text>
          <text x="86" y="78" text-anchor="middle" font-family="monospace" font-size="10" fill="#b45309">Direct Bus Transfer</text>
          <path d="M156 70 L204 70" stroke="#d97706" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <rect x="206" y="26" width="144" height="88" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          <text x="278" y="54" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#0369a1">Disk Arm (LOOK)</text>
          <text x="278" y="78" text-anchor="middle" font-family="monospace" font-size="10" fill="#0f172a">Seek + Rotation</text>
          <rect x="374" y="26" width="128" height="88" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="438" y="54" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#065f46">RAID-5 XOR</text>
          <text x="438" y="78" text-anchor="middle" font-family="monospace" font-size="10" fill="#047857">P = D1 ⊕ D2 ⊕ D3</text>
        </svg>`,
        os_ch6: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <circle cx="90" cy="48" r="24" fill="#fef2f2" stroke="#ef4444" stroke-width="2.2"/>
          <text x="90" y="53" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#991b1b">P1</text>
          <rect x="180" y="28" width="44" height="40" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="202" y="53" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#92400e">R1</text>
          <circle cx="202" cy="108" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
          <text x="202" y="113" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#1e40af">P2</text>
          <path d="M115 48 L178 48" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="5 3"><animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite"/></path>
          <path d="M202 70 L202 84" stroke="#ef4444" stroke-width="2.5"/>
          <rect x="278" y="24" width="222" height="96" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="389" y="52" text-anchor="middle" font-family="Heebo, sans-serif" font-size="13" font-weight="800" fill="#065f46">אלגוריתם הבנקאי (Safe State)</text>
          <text x="389" y="76" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#047857">Need[i] &lt;= Work</text>
          <text x="389" y="98" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#059669">Work = Work + Allocation[i]</text>
        </svg>`,
        os_ch7: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="20" y="18" width="215" height="44" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          <text x="127" y="45" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#0369a1">Guest VM (VMX Non-Root)</text>
          <rect x="285" y="18" width="215" height="44" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="392" y="45" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#5b21b6">EPT: GVA ➔ GPA ➔ HPA</text>
          <path d="M127 64 L127 84" stroke="#ef4444" stroke-width="2.8" stroke-dasharray="4 3"><animate attributeName="stroke-dashoffset" from="14" to="0" dur="0.9s" repeatCount="indefinite"/></path>
          <rect x="20" y="86" width="480" height="42" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2.2"/>
          <text x="260" y="112" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#065f46">Hypervisor (VMX Root) • Trap-and-Emulate / VT-x</text>
        </svg>`,
        os_ch8: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="24" y="20" width="136" height="60" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="92" y="46" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#065f46">Core 0 [M]</text>
          <text x="92" y="66" text-anchor="middle" font-family="monospace" font-size="10" fill="#047857">Modified Line</text>
          <rect x="192" y="20" width="136" height="60" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          <text x="260" y="46" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#0369a1">Core 1 [S]</text>
          <text x="260" y="66" text-anchor="middle" font-family="monospace" font-size="10" fill="#0f172a">Shared Copy</text>
          <rect x="360" y="20" width="136" height="60" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>
          <text x="428" y="46" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#991b1b">Core 2 [I]</text>
          <text x="428" y="66" text-anchor="middle" font-family="monospace" font-size="10" fill="#b91c1c">Invalidated</text>
          <line x1="24" y1="108" x2="496" y2="108" stroke="#6366f1" stroke-width="4" stroke-dasharray="10 6"><animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.1s" repeatCount="indefinite"/></line>
          <text x="260" y="130" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#4338ca">MESI Cache Coherency Snooping Bus (BusRd / BusRdX)</text>
        </svg>`,
        os_ch9: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="20" y="24" width="215" height="96" rx="12" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          <text x="127" y="52" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#0369a1">ACL (עמודה לאובייקט)</text>
          <text x="127" y="76" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">file.txt ➔ {U1:rw, U2:r}</text>
          <text x="127" y="98" text-anchor="middle" font-family="Heebo, sans-serif" font-size="11" fill="#475569">שמור צמוד לקובץ</text>
          <rect x="285" y="24" width="215" height="96" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="392" y="52" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#5b21b6">C-List (שורה לתהליך)</text>
          <text x="392" y="76" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">Proc D1 ➔ [Cap(F1, rw)]</text>
          <text x="392" y="98" text-anchor="middle" font-family="Heebo, sans-serif" font-size="11" fill="#475569">שמור צמוד לדומיין</text>
        </svg>`,
        os_ch10: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="18" y="24" width="222" height="96" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="129" y="52" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#1e40af">xv6 Kernel (proc.c)</text>
          <text x="129" y="76" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">acquire(&amp;ptable.lock)</text>
          <text x="129" y="98" text-anchor="middle" font-family="monospace" font-size="10" fill="#1d4ed8">Namespaces + cgroups</text>
          <rect x="268" y="24" width="234" height="96" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="385" y="52" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#065f46">Docker OverlayFS</text>
          <text x="385" y="76" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#047857">LowerDir (RO) ➔ Copy-Up</text>
          <text x="385" y="98" text-anchor="middle" font-family="monospace" font-size="10" fill="#059669">UpperDir (Writable Layer)</text>
        </svg>`,
        linear_algebra: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="24" y="24" width="200" height="96" rx="12" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <text x="124" y="56" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#9f1239">RREF [A | b]</text>
          <text x="124" y="84" text-anchor="middle" font-family="monospace" font-size="11" fill="#0f172a">rank(A) = rank([A|b])</text>
          <path d="M226 72 L286 72" stroke="#e11d48" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.1s" repeatCount="indefinite"/></path>
          <rect x="288" y="24" width="208" height="96" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="392" y="56" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#065f46">dim(Null) = n - r</text>
          <text x="392" y="84" text-anchor="middle" font-family="Heebo, sans-serif" font-size="11.5" fill="#047857">בסיס, ממד והעתקה לינארית</text>
        </svg>`,
        calculus: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <line x1="40" y1="102" x2="480" y2="102" stroke="#0f172a" stroke-width="2"/>
          <line x1="360" y1="26" x2="360" y2="112" stroke="#059669" stroke-width="2.5" stroke-dasharray="4 3"/>
          <rect x="275" y="42" width="85" height="60" fill="#d1fae5" opacity="0.7"/>
          <text x="360" y="20" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#065f46">S = sup(A)</text>
          <text x="275" y="126" text-anchor="middle" font-family="monospace" font-size="11" fill="#047857">S - ε</text>
          <circle cx="322" cy="102" r="6" fill="#059669"><animate attributeName="r" values="5;8;5" dur="1.3s" repeatCount="indefinite"/></circle>
          <text x="322" y="82" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#065f46">∃ a₀ ∈ A</text>
        </svg>`,
        ai: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <circle cx="80" cy="72" r="24" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.2"/>
          <text x="80" y="77" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#5b21b6">S</text>
          <path d="M106 72 L212 72" stroke="#7c3aed" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <circle cx="240" cy="72" r="28" fill="#fffbeb" stroke="#d97706" stroke-width="2.2"/>
          <text x="240" y="68" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#92400e">A* Node</text>
          <text x="240" y="84" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#b45309">f = g + h</text>
          <path d="M270 72 L374 72" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite"/></path>
          <circle cx="406" cy="72" r="26" fill="#ecfdf5" stroke="#10b981" stroke-width="2.2"/>
          <text x="406" y="77" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#065f46">Goal G</text>
        </svg>`,
        cyber: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="20" y="42" width="110" height="58" rx="8" fill="#eff6ff" stroke="#0891b2" stroke-width="2"/>
          <text x="75" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#155e75">buf[16]</text>
          <rect x="142" y="42" width="110" height="58" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.2"/>
          <text x="197" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#92400e">Canary</text>
          <rect x="264" y="42" width="110" height="58" rx="8" fill="#f5f3ff" stroke="#6366f1" stroke-width="2"/>
          <text x="319" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#4338ca">Saved EBP</text>
          <rect x="386" y="42" width="114" height="58" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>
          <text x="443" y="75" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="bold" fill="#991b1b">Ret Addr</text>
          <text x="260" y="25" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#0f172a">Stack Frame Protection: Canary + DEP/NX + ASLR</text>
        </svg>`,
        pl: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="24" y="26" width="210" height="92" rx="12" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
          <text x="129" y="54" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#312e81">Closure (PROC)</text>
          <text x="129" y="78" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#4338ca">(var, body, saved-env)</text>
          <path d="M236 72 L284 72" stroke="#0891b2" stroke-width="3" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.1s" repeatCount="indefinite"/></path>
          <rect x="286" y="26" width="210" height="92" rx="12" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
          <text x="391" y="54" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#155e75">Lexical Binding</text>
          <text x="391" y="78" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">extend-env(saved-env)</text>
        </svg>`,
        oop: `<svg viewBox="0 0 520 145" xmlns="http://www.w3.org/2000/svg" class="ou-white-diagram">
          <rect width="520" height="145" fill="#ffffff"/>
          <rect x="20" y="34" width="132" height="74" rx="10" fill="#fdf4ff" stroke="#9333ea" stroke-width="2"/>
          <text x="86" y="66" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#7e22ce">1. Unary</text>
          <text x="86" y="88" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">3 squared</text>
          <path d="M154 71 L192 71" stroke="#9333ea" stroke-width="2.6"/>
          <rect x="194" y="34" width="132" height="74" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
          <text x="260" y="66" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#0369a1">2. Binary L➔R</text>
          <text x="260" y="88" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">(2 + 9) * 4</text>
          <path d="M328 71 L366 71" stroke="#0284c7" stroke-width="2.6"/>
          <rect x="368" y="34" width="132" height="74" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="434" y="66" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#065f46">3. Keyword</text>
          <text x="434" y="88" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f172a">between:and:</text>
        </svg>`
      };
      return diagrams[key] || diagrams.os_ch1;
    }
  }

  // ==========================================================================
  // 4. SILENT ADAPTIVE SPACED RETENTION ENGINE (Internal Math — Zero UI Jargon)
  // ==========================================================================
  class AdaptiveRetentionTracker {
    constructor(state) {
      this.state = state;
      this.state.memoryCards = this.state.memoryCards || {};
      this.requeueBuffer = [];
    }

    recordAnswer(questionId, isCorrect) {
      const prev = this.state.memoryCards[questionId] || { stability: 1.0, difficulty: 5.0, reps: 0, lapses: 0 };
      if (isCorrect) {
        prev.reps += 1;
        prev.stability = Number((prev.stability * (1.85 + Math.max(0.2, (10 - prev.difficulty) * 0.12))).toFixed(2));
        prev.difficulty = Math.max(1.5, Number((prev.difficulty - 0.35).toFixed(2)));
        this.requeueBuffer = this.requeueBuffer.filter((id) => id !== questionId);
      } else {
        prev.lapses += 1;
        prev.stability = 0.4;
        prev.difficulty = Math.min(9.5, Number((prev.difficulty + 0.8).toFixed(2)));
        if (!this.requeueBuffer.includes(questionId)) {
          this.requeueBuffer.push(questionId);
        }
      }
      prev.lastSeen = Date.now();
      this.state.memoryCards[questionId] = prev;
      return prev;
    }

    popDueRequeueId() {
      return this.requeueBuffer.length ? this.requeueBuffer.shift() : null;
    }

    getMasterySummary(allQuestions) {
      let mastered = 0;
      let practicing = 0;
      for (const q of allQuestions || []) {
        const rec = this.state.memoryCards[q.questionId];
        if (!rec) continue;
        if (rec.reps > 0 && rec.stability >= 1.8) mastered += 1;
        else practicing += 1;
      }
      return { mastered, practicing, total: (allQuestions || []).length };
    }
  }

  // ==========================================================================
  // 5. ANIMATED QUESTION CARD ENGINE (218 MCQs + 36 Exams + X-Ray Diagrams)
  // ==========================================================================
  class AnimatedQuestionCardEngineV7 {
    constructor(catalog, audioEngine, state) {
      this.catalog = catalog;
      this.audio = audioEngine;
      this.state = state;
      this.retention = new AdaptiveRetentionTracker(state);
      this.mcqs = (catalog && catalog.osMcqsBank) || [];
      this.mcqsById = {};
      this.mcqs.forEach((q) => { this.mcqsById[q.questionId] = q; });
      this.exams36 = (catalog && catalog.examSessions36) || [];
      this.streak = 0;
      this.activeFilterChapter = "all";
      this.activeFilterDiff = "all";
      this.queue = [];
      this.currentIndex = 0;
      this.answeredCurrent = false;
      this.activeExamSession = null;
      this.examTimerHandle = null;
      this.examSecondsLeft = 0;
      this.rebuildQueue();
    }

    rebuildQueue(chapterFilter, diffFilter) {
      if (chapterFilter !== undefined) this.activeFilterChapter = chapterFilter;
      if (diffFilter !== undefined) this.activeFilterDiff = diffFilter;
      this.queue = this.mcqs.filter((q) => {
        const chOk = this.activeFilterChapter === "all" || String(q.chapterId) === String(this.activeFilterChapter);
        const dfOk = this.activeFilterDiff === "all" || q.difficulty === this.activeFilterDiff;
        return chOk && dfOk;
      });
      if (!this.queue.length) this.queue = this.mcqs.slice();
      this.currentIndex = 0;
      this.answeredCurrent = false;
      return this.getCurrentQuestion();
    }

    getCurrentQuestion() {
      return this.queue[this.currentIndex] || this.mcqs[0] || null;
    }

    submitAnswer(questionObj, selectedIdx) {
      const q = questionObj || this.getCurrentQuestion();
      if (!q) return null;
      const chosen = q.options[selectedIdx];
      const isCorrect = Boolean(chosen && chosen.isCorrect) || Number(selectedIdx) === Number(q.correctIndex);

      if (isCorrect) {
        this.streak += 1;
        this.state.xp = (this.state.xp || 0) + (q.xpReward || 25);
        this.audio.setComboLevel(Math.min(5, 1 + Math.floor(this.streak / 2)));
        this.audio.playCorrect(this.streak);
      } else {
        this.streak = 0;
        this.audio.setComboLevel(1);
        this.audio.playWrong();
      }

      this.retention.recordAnswer(q.questionId, isCorrect);
      const charId = (q.sideCharacter && q.sideCharacter.characterId) || "dino";
      const diagramSvg = VisualExplanationDiagramEngineV7.renderAnimatedXRayDiagram(q.diagramType, q.chapterId);

      const encouragement = isCorrect
        ? (this.streak >= 3 ? `מעולה! רצף של ${this.streak} תשובות נכונות ברציפות.` : "תשובה מדויקת! בואו נסתכל בתרשים כדי לקבע את העיקרון.")
        : "לא נורא, בדיוק ככה לומדים לעומק. נסתכל יחד בתרשים ונחזור לשאלה הזו בעוד רגע.";

      return {
        isCorrect,
        streak: this.streak,
        xp: this.state.xp,
        correctIndex: q.correctIndex,
        chosenExplanation: (chosen && chosen.explanation) || "",
        generalExplanation: q.generalExplanation || "",
        encouragement,
        diagramSvg,
        character: CHARACTER_PROFILES[charId] || CHARACTER_PROFILES.dino
      };
    }

    nextQuestion() {
      const requeueId = this.retention.popDueRequeueId();
      if (requeueId && this.mcqsById[requeueId] && Math.random() < 0.45) {
        const idx = this.queue.findIndex((x) => x.questionId === requeueId);
        if (idx !== -1) {
          this.currentIndex = idx;
          this.answeredCurrent = false;
          return this.getCurrentQuestion();
        }
      }
      this.currentIndex = (this.currentIndex + 1) % Math.max(1, this.queue.length);
      this.answeredCurrent = false;
      return this.getCurrentQuestion();
    }

    startExamSession(examId, timedMode, onTick) {
      this.stopExamTimer();
      const ex = this.exams36.find((e) => e.examId === examId) || this.exams36[0];
      if (!ex) return null;
      const sessionQuestions = (ex.mcqIds || []).map((id) => this.mcqsById[id]).filter(Boolean);
      const fallbackQs = sessionQuestions.length ? sessionQuestions : this.mcqs.slice(0, 6);
      this.activeExamSession = {
        exam: ex,
        timedMode: Boolean(timedMode),
        questions: fallbackQs,
        index: 0,
        answers: {},
        startedAt: Date.now()
      };
      this.examSecondsLeft = fallbackQs.length * 120;
      if (timedMode) {
        this.audio.startWorld("calm_rain_binaural");
        this.examTimerHandle = setInterval(() => {
          this.examSecondsLeft = Math.max(0, this.examSecondsLeft - 1);
          if (typeof onTick === "function") onTick(this.examSecondsLeft);
          if (this.examSecondsLeft === 0) this.stopExamTimer();
        }, 1000);
      }
      return this.activeExamSession;
    }

    stopExamTimer() {
      if (this.examTimerHandle) {
        clearInterval(this.examTimerHandle);
        this.examTimerHandle = null;
      }
    }
  }

  // ==========================================================================
  // 6. MULTI-COURSE BOTTOM-UP HUB CONTROLLER (All 7 Courses)
  // ==========================================================================
  class MultiCourseBottomUpHubV7 {
    constructor(catalog, state, audioEngine) {
      this.catalog = catalog;
      this.state = state;
      this.audio = audioEngine;
      this.courses = (catalog && catalog.courses) || [];
      this.activeCourseNumber = state.activeCourseNumber || "20594";
    }

    getCourse(courseNumber) {
      return this.courses.find((c) => c.courseNumber === String(courseNumber)) || this.courses[0];
    }

    selectCourse(courseNumber) {
      const c = this.getCourse(courseNumber);
      if (c) {
        this.activeCourseNumber = c.courseNumber;
        this.state.activeCourseNumber = c.courseNumber;
        this.audio.playCardPop();
      }
      return c;
    }

    getActiveNodeId(courseNumber) {
      const map = this.state.activeNodeByCourse || {};
      const c = this.getCourse(courseNumber || this.activeCourseNumber);
      if (!c || !c.chapters.length) return "1.1";
      const defaultFirst = c.chapters[0].circlesAscending[0] ? c.chapters[0].circlesAscending[0].nodeId : "1.1";
      return map[c.courseNumber] || defaultFirst;
    }

    markNodeCompleted(courseNumber, nodeId) {
      this.state.completedNodes = this.state.completedNodes || {};
      const key = `${courseNumber}:${nodeId}`;
      if (!this.state.completedNodes[key]) {
        this.state.completedNodes[key] = true;
        this.state.xp = (this.state.xp || 0) + 50;
      }
      this.state.activeNodeByCourse = this.state.activeNodeByCourse || {};
      this.state.activeNodeByCourse[courseNumber] = nodeId;
    }

    isNodeCompleted(courseNumber, nodeId) {
      return Boolean(this.state.completedNodes && this.state.completedNodes[`${courseNumber}:${nodeId}`]);
    }
  }

  // ==========================================================================
  // 7. UNIFIED CONTROLLER (`window.OpenU.AnimatedQuestionsAudioAndMultiCourseV7`)
  // ==========================================================================
  class AnimatedQuestionsAudioAndMultiCourseV7 {
    constructor(catalog) {
      this.catalog = catalog || (typeof window !== "undefined" && window.OpenU && window.OpenU.MultiCourseCatalogV7) || { courses: [], osMcqsBank: [], examSessions36: [] };
      this.state = this.loadState();
      this.audio = new StudioAudioAndVoiceEngineV7();
      this.questions = new AnimatedQuestionCardEngineV7(this.catalog, this.audio, this.state);
      this.hub = new MultiCourseBottomUpHubV7(this.catalog, this.state, this.audio);
    }

    loadState() {
      const defaults = {
        activeCourseNumber: "20594",
        xp: 1250,
        streakDays: 7,
        completedNodes: {},
        activeNodeByCourse: {},
        memoryCards: {},
        theme: "day"
      };
      try {
        if (typeof localStorage === "undefined") return defaults;
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? Object.assign(defaults, JSON.parse(raw)) : defaults;
      } catch (_e) {
        return defaults;
      }
    }

    saveState() {
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        }
      } catch (_e) {}
    }

    cleanupAll() {
      this.audio.cleanupAll();
      this.questions.stopExamTimer();
    }
  }

  AnimatedQuestionsAudioAndMultiCourseV7.CHARACTER_PROFILES = CHARACTER_PROFILES;
  AnimatedQuestionsAudioAndMultiCourseV7.StudioAudioAndVoiceEngineV7 = StudioAudioAndVoiceEngineV7;
  AnimatedQuestionsAudioAndMultiCourseV7.VisualExplanationDiagramEngineV7 = VisualExplanationDiagramEngineV7;
  AnimatedQuestionsAudioAndMultiCourseV7.AnimatedQuestionCardEngineV7 = AnimatedQuestionCardEngineV7;
  AnimatedQuestionsAudioAndMultiCourseV7.MultiCourseBottomUpHubV7 = MultiCourseBottomUpHubV7;

  return AnimatedQuestionsAudioAndMultiCourseV7;
});
