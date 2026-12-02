/**
 * w8_12_adaptive_audio_music_and_5voices.module.js
 * ================================================
 * Agent 12 (Wave 8) — Adaptive Audio, 6-Mode Procedural Music,
 * 5-Character Voice Signatures (Avital, Yair, Maayan, Dino, Prof. Yossi),
 * OS/Game Sonification & 3-Channel Quick Mixer.
 *
 * Namespace: window.OpenU.Wave8.AudioVoiceAndMusic
 * Contract:  version 8.0.0 | agentId: "agent_12" | init / mount / cleanup
 * Security:  OWASP-clean (0 eval, 0 new Function, 0 external network fetches)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.OpenU = window.OpenU || {};
    window.OpenU.Wave8 = window.OpenU.Wave8 || {};
    window.OpenU.Wave8.AudioVoiceAndMusic = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PRESETS = {"bundleId": "w8_12_audio_presets_and_sfx_v8", "version": "8.0.0", "agentId": "agent_12", "namespace": "window.OpenU.Wave8.AudioVoiceAndMusic", "zeroDependencies": true, "mobileAutoplaySafe": true, "adaptiveMusicModes": {"map": {"id": "map", "titleHe": "מפת הטיפוס", "style": "C418 Ambient Felt Piano", "bpm": 76, "scale": "lydian", "rootMidi": 60, "chords": [[0, 4, 7, 11], [2, 5, 9, 12], [4, 7, 11, 14], [0, 4, 7, 9]], "instrument": "felt_piano", "euclideanPulses": 3, "euclideanSteps": 8, "crossfadeSec": 1.4, "gain": 0.24}, "dialogue": {"id": "dialogue", "titleHe": "זרם השיחה", "style": "Lofi Rhodes Warmth", "bpm": 82, "scale": "dorian", "rootMidi": 57, "chords": [[0, 3, 7, 10], [5, 9, 12, 16], [2, 5, 9, 12], [7, 10, 14, 17]], "instrument": "fm_rhodes", "euclideanPulses": 4, "euclideanSteps": 16, "crossfadeSec": 1.2, "gain": 0.2}, "maayan_media": {"id": "maayan_media", "titleHe": "אנימציות וסימולציות עם מעיין", "style": "Playful Marimba & Pluck", "bpm": 104, "scale": "pentatonic_major", "rootMidi": 64, "chords": [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], "instrument": "marimba_pluck", "euclideanPulses": 5, "euclideanSteps": 8, "crossfadeSec": 0.9, "gain": 0.22}, "questions": {"id": "questions", "titleHe": "מסך השאלות", "style": "Lena Raine Focus Pulse", "bpm": 96, "scale": "minor", "rootMidi": 62, "chords": [[0, 3, 7], [8, 12, 15], [5, 8, 12], [7, 10, 14]], "instrument": "soft_synth_pulse", "euclideanPulses": 5, "euclideanSteps": 16, "crossfadeSec": 0.8, "gain": 0.21}, "game": {"id": "game", "titleHe": "משחקי סיום הפרקים", "style": "Toby Fox & Koji Kondo Arcade", "bpm": 128, "scale": "major", "rootMidi": 65, "chords": [[0, 4, 7], [5, 9, 12], [7, 11, 14], [9, 12, 16]], "instrument": "chiptune_lead", "euclideanPulses": 7, "euclideanSteps": 16, "crossfadeSec": 0.6, "gain": 0.26}, "victory": {"id": "victory", "titleHe": "ניצחון וליגה", "style": "Triumphant League Fanfare", "bpm": 116, "scale": "lydian", "rootMidi": 67, "chords": [[0, 4, 7, 12], [7, 11, 14, 19], [9, 12, 16, 21], [0, 4, 7, 12]], "instrument": "brass_bell", "euclideanPulses": 4, "euclideanSteps": 8, "crossfadeSec": 0.5, "gain": 0.28}}, "characterVoices": {"avital": {"id": "avital", "nameHe": "אביטל", "toneHe": "חם ובהיר", "ttsLang": "he-IL", "ttsPitch": 1.12, "ttsRate": 1.0, "preferredGender": "female", "chimeMidi": [69, 73, 76], "chimeWave": "sine", "formantF0": 235, "vowel": "a", "durationMs": 140}, "yair": {"id": "yair", "nameHe": "יאיר", "toneHe": "רגוע וחד", "ttsLang": "he-IL", "ttsPitch": 0.92, "ttsRate": 1.03, "preferredGender": "male", "chimeMidi": [57, 62, 64], "chimeWave": "triangle", "formantF0": 132, "vowel": "e", "durationMs": 135}, "maayan": {"id": "maayan", "nameHe": "מעיין", "toneHe": "קליל, סקרן, שובב ומלא חיים", "ttsLang": "he-IL", "ttsPitch": 1.42, "ttsRate": 1.1, "preferredGender": "female", "chimeMidi": [76, 81, 83, 88], "chimeWave": "sine", "formantF0": 320, "vowel": "i", "durationMs": 120}, "dino": {"id": "dino", "nameHe": "דינו", "toneHe": "קצבי ועליז", "ttsLang": "he-IL", "ttsPitch": 1.24, "ttsRate": 1.08, "preferredGender": "male", "chimeMidi": [67, 71, 74, 79], "chimeWave": "triangle", "formantF0": 195, "vowel": "o", "durationMs": 125}, "yossi": {"id": "yossi", "nameHe": "פרופ' יוסי", "toneHe": "עמוק, סמכותי ומדויק", "ttsLang": "he-IL", "ttsPitch": 0.78, "ttsRate": 0.94, "preferredGender": "male", "chimeMidi": [48, 55, 60], "chimeWave": "sawtooth", "formantF0": 102, "vowel": "u", "durationMs": 170}}, "sfxLibrary": {"button_3d_press": {"type": "tactile_pop", "freq": 320, "endFreq": 520, "dur": 0.065, "haptic": "light"}, "dialogue_pop": {"type": "bubble", "freq": 420, "endFreq": 640, "dur": 0.08, "haptic": "light"}, "magnetic_lock": {"type": "click_snap", "freq": 880, "endFreq": 440, "dur": 0.055, "haptic": "medium"}, "tlb_hit": {"type": "sparkle_ping", "notes": [76, 83, 88], "dur": 0.14, "haptic": "light"}, "page_fault": {"type": "low_alert", "freq": 220, "endFreq": 115, "dur": 0.24, "haptic": "error"}, "context_switch": {"type": "whoosh_swap", "freq": 340, "endFreq": 690, "dur": 0.12, "haptic": "light"}, "trap_gate": {"type": "gate_chime", "notes": [60, 67, 72], "dur": 0.16, "haptic": "medium"}, "raid_xor": {"type": "harmonic_lock", "notes": [64, 68, 71, 76], "dur": 0.18, "haptic": "medium"}, "mesi_invalidate": {"type": "bus_blip", "freq": 740, "endFreq": 510, "dur": 0.09, "haptic": "light"}, "combo_step": {"type": "ascending_scale", "baseMidi": 60, "dur": 0.11, "haptic": "light"}, "correct": {"type": "triad_win", "notes": [64, 68, 71, 76], "dur": 0.22, "haptic": "success"}, "wrong": {"type": "soft_buzz", "freq": 195, "endFreq": 148, "dur": 0.22, "haptic": "error"}, "chapter_unlock": {"type": "fanfare", "notes": [60, 64, 67, 72, 76, 79], "dur": 0.45, "haptic": "success"}, "league_up": {"type": "fanfare", "notes": [62, 66, 69, 74, 78, 81], "dur": 0.5, "haptic": "success"}}, "eventBusRouting": {"node:open": "Switch music to dialogue & play button_3d_press", "topic:completed": "Play correct & transition music to questions", "question:answered": "Play combo_step/correct or wrong with haptic", "game:completed": "Play victory fanfare & switch music to victory", "xp:gained": "Play subtle sparkle chime", "video:play": "Crossfade music to maayan_media & play Maayan chime", "character:speak": "Play character harmonic voice chime & optional Hebrew TTS", "db:sync": "Play subtle confirmation tick"}};

  const SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11],
    pentatonic_major: [0, 2, 4, 7, 9],
    pentatonic_minor: [0, 3, 5, 7, 10]
  };

  const VOWEL_FORMANTS = {
    a: [{ f: 730, q: 9, g: 1.0 }, { f: 1090, q: 11, g: 0.72 }, { f: 2440, q: 15, g: 0.32 }],
    e: [{ f: 530, q: 8.5, g: 1.0 }, { f: 1840, q: 12, g: 0.72 }, { f: 2480, q: 15, g: 0.35 }],
    i: [{ f: 290, q: 8, g: 1.0 }, { f: 2320, q: 13, g: 0.78 }, { f: 3050, q: 16, g: 0.38 }],
    o: [{ f: 570, q: 8.5, g: 1.0 }, { f: 840, q: 10, g: 0.68 }, { f: 2410, q: 15, g: 0.28 }],
    u: [{ f: 300, q: 8, g: 1.0 }, { f: 870, q: 10, g: 0.62 }, { f: 2240, q: 14, g: 0.24 }]
  };

  function midiToHz(midi) {
    return 440 * Math.pow(2, (Number(midi) - 69) / 12);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function generateEuclideanRhythm(pulses, steps) {
    const n = Math.max(1, Math.floor(steps || 16));
    const k = clamp(Math.floor(pulses || 0), 0, n);
    if (k === 0) return new Array(n).fill(0);
    if (k === n) return new Array(n).fill(1);
    const out = [];
    for (let i = 0; i < n; i++) {
      out.push(Math.floor(((i + 1) * k) / n) > Math.floor((i * k) / n) ? 1 : 0);
    }
    return out;
  }

  class Wave8AudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicBus = null;
      this.voiceBus = null;
      this.sfxBus = null;
      this.limiter = null;

      this.volumes = { music: 0.55, voice: 0.85, sfx: 0.80 };
      this.muted = { all: false, music: false, voice: false, sfx: false };
      this.hapticsEnabled = true;
      this.ttsEnabled = false;

      this.currentMode = null;
      this.isPlayingMusic = false;
      this.stepIndex = 0;
      this.musicTimer = null;
      this.comboCount = 0;

      this._timers = new Set();
      this._unsubscribers = [];
      this._mountedEl = null;
      this._gestureBound = false;
      this._onGesture = this._handleFirstGesture.bind(this);
    }

    _handleFirstGesture() {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(function () {});
      }
    }

    _bindGestureUnlock() {
      if (this._gestureBound || typeof window === 'undefined') return;
      this._gestureBound = true;
      window.addEventListener('pointerdown', this._onGesture, { passive: true, once: false });
      window.addEventListener('keydown', this._onGesture, { passive: true, once: false });
    }

    ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(function () {});
        }
        return this.ctx;
      }
      if (typeof window === 'undefined') return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
        this.limiter = this.ctx.createDynamicsCompressor();
        this.limiter.threshold.value = -10;
        this.limiter.knee.value = 18;
        this.limiter.ratio.value = 8;
        this.limiter.attack.value = 0.004;
        this.limiter.release.value = 0.14;

        this.masterGain = this.ctx.createGain();
        this.musicBus = this.ctx.createGain();
        this.voiceBus = this.ctx.createGain();
        this.sfxBus = this.ctx.createGain();

        this.musicBus.connect(this.masterGain);
        this.voiceBus.connect(this.masterGain);
        this.sfxBus.connect(this.masterGain);
        this.masterGain.connect(this.limiter);
        this.limiter.connect(this.ctx.destination);

        this._applyMixerGains();
        return this.ctx;
      } catch (_e) {
        return null;
      }
    }

    _applyMixerGains() {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const masterVal = this.muted.all ? 0.0001 : 0.92;
      this.masterGain.gain.setTargetAtTime(masterVal, now, 0.04);
      this.musicBus.gain.setTargetAtTime(this.muted.music ? 0.0001 : this.volumes.music, now, 0.06);
      this.voiceBus.gain.setTargetAtTime(this.muted.voice ? 0.0001 : this.volumes.voice, now, 0.04);
      this.sfxBus.gain.setTargetAtTime(this.muted.sfx ? 0.0001 : this.volumes.sfx, now, 0.03);
    }

    setChannelVolume(channel, value) {
      if (!(channel in this.volumes)) return;
      this.volumes[channel] = clamp(Number(value), 0, 1);
      this._applyMixerGains();
    }

    toggleMute(channel) {
      const key = channel || 'all';
      if (!(key in this.muted)) return false;
      this.muted[key] = !this.muted[key];
      this._applyMixerGains();
      if (this.muted.all || this.muted.voice) {
        this.stopSpeech();
      }
      return this.muted[key];
    }

    setTtsEnabled(flag) {
      this.ttsEnabled = Boolean(flag);
      if (!this.ttsEnabled) this.stopSpeech();
    }

    setHapticsEnabled(flag) {
      this.hapticsEnabled = Boolean(flag);
    }

    triggerHaptic(style) {
      if (!this.hapticsEnabled || typeof window === 'undefined') return;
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
          const patterns = {
            light: 10,
            medium: 20,
            heavy: 38,
            success: [14, 28, 20],
            error: [40, 30, 40]
          };
          navigator.vibrate(patterns[style] || 12);
        }
      } catch (_e) {}
    }

    // =====================================================================
    // ADAPTIVE 6-MODE PROCEDURAL SOUNDTRACK WITH SMOOTH CROSSFADE
    // =====================================================================

    crossfadeToMode(modeId, fadeSec) {
      const preset = PRESETS.adaptiveMusicModes[modeId] || PRESETS.adaptiveMusicModes.map;
      if (this.currentMode === preset.id && this.isPlayingMusic) return;

      const ctx = this.ensureContext();
      this.currentMode = preset.id;
      if (!ctx) return;

      const fade = Number(fadeSec) || preset.crossfadeSec || 0.8;
      const now = ctx.currentTime;
      this.musicBus.gain.cancelScheduledValues(now);
      this.musicBus.gain.setTargetAtTime(0.0001, now, Math.max(0.05, fade * 0.25));

      const self = this;
      const switchTimer = setTimeout(function () {
        self._timers.delete(switchTimer);
        self._startPatternLoop(preset);
        if (self.ctx && self.musicBus && !self.muted.music && !self.muted.all) {
          self.musicBus.gain.setTargetAtTime(self.volumes.music, self.ctx.currentTime, Math.max(0.08, fade * 0.35));
        }
      }, Math.round(fade * 220));
      this._timers.add(switchTimer);
    }

    _startPatternLoop(preset) {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this._timers.delete(this.musicTimer);
        this.musicTimer = null;
      }
      this.isPlayingMusic = true;
      this.stepIndex = 0;

      const stepMs = Math.max(110, Math.round((60000 / preset.bpm) / 2));
      const rhythm = generateEuclideanRhythm(preset.euclideanPulses, preset.euclideanSteps);
      const scale = SCALES[preset.scale] || SCALES.major;
      const self = this;

      this.musicTimer = setInterval(function () {
        if (!self.ctx || self.ctx.state !== 'running' || self.muted.all || self.muted.music) return;
        const step = self.stepIndex % rhythm.length;
        const bar = Math.floor(self.stepIndex / rhythm.length) % preset.chords.length;
        const chord = preset.chords[bar];

        if (step === 0) {
          chord.forEach(function (interval, idx) {
            self._playInstrumentNote(
              preset.instrument,
              preset.rootMidi + interval - 12,
              (stepMs / 1000) * 3.4,
              (preset.gain || 0.22) * (idx === 0 ? 0.55 : 0.36)
            );
          });
        }

        if (rhythm[step] === 1) {
          const deg = scale[(step + bar * 2) % scale.length];
          const octaveShift = (step % 4 === 0) ? 12 : 0;
          self._playInstrumentNote(
            preset.instrument,
            preset.rootMidi + deg + octaveShift,
            (stepMs / 1000) * 1.4,
            (preset.gain || 0.22) * 0.65
          );
        }
        self.stepIndex += 1;
      }, stepMs);
      this._timers.add(this.musicTimer);
    }

    stopMusic() {
      this.isPlayingMusic = false;
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this._timers.delete(this.musicTimer);
        this.musicTimer = null;
      }
    }

    _playInstrumentNote(instrument, midi, durSec, peakGain) {
      const ctx = this.ctx;
      if (!ctx || !this.musicBus) return;
      const now = ctx.currentTime;
      const freq = midiToHz(midi);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      if (instrument === 'felt_piano') {
        osc.type = 'triangle';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, now);
      } else if (instrument === 'fm_rhodes') {
        osc.type = 'sine';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, now);
      } else if (instrument === 'marimba_pluck') {
        osc.type = 'sine';
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(freq * 1.5, now);
        filter.Q.value = 1.4;
      } else if (instrument === 'chiptune_lead') {
        osc.type = 'square';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, now);
      } else if (instrument === 'brass_bell') {
        osc.type = 'sawtooth';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400, now);
      } else {
        osc.type = 'triangle';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, now);
      }

      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(clamp(peakGain, 0.01, 0.35), now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.08, durSec));

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);

      osc.start(now);
      osc.stop(now + Math.max(0.1, durSec) + 0.03);
    }

    // =====================================================================
    // 5 CHARACTER VOICE SIGNATURES + HEBREW TTS (AVITAL, YAIR, MAAYAN, DINO, YOSSI)
    // =====================================================================

    playCharacterChime(characterId) {
      const profile = PRESETS.characterVoices[characterId] || PRESETS.characterVoices.avital;
      const ctx = this.ensureContext();
      if (!ctx || !this.voiceBus || this.muted.all || this.muted.voice) return;

      const now = ctx.currentTime;
      const stepSec = 0.055;
      profile.chimeMidi.forEach(function (midi, idx) {
        const t0 = now + idx * stepSec;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const filt = ctx.createBiquadFilter();
        osc.type = profile.chimeWave || 'sine';
        osc.frequency.setValueAtTime(midiToHz(midi), t0);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(2600, t0);

        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.18, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + (profile.durationMs / 1000));

        osc.connect(filt);
        filt.connect(g);
        g.connect(this.voiceBus);
        osc.start(t0);
        osc.stop(t0 + (profile.durationMs / 1000) + 0.02);
      }, this);

      // Subtle formant resonance burst giving each character distinct vocal timbre
      const formants = VOWEL_FORMANTS[profile.vowel] || VOWEL_FORMANTS.a;
      const src = ctx.createOscillator();
      src.type = 'sawtooth';
      src.frequency.setValueAtTime(profile.formantF0 || 180, now);
      formants.forEach(function (fm) {
        const bp = ctx.createBiquadFilter();
        const fg = ctx.createGain();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(fm.f, now);
        bp.Q.value = fm.q;
        fg.gain.setValueAtTime(0.0001, now);
        fg.gain.linearRampToValueAtTime(0.045 * fm.g, now + 0.02);
        fg.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        src.connect(bp);
        bp.connect(fg);
        fg.connect(this.voiceBus);
      }, this);
      src.start(now);
      src.stop(now + 0.16);
    }

    speakCharacter(characterId, text, options) {
      const opts = options || {};
      this.playCharacterChime(characterId);
      if ((!this.ttsEnabled && !opts.forceTts) || this.muted.all || this.muted.voice) return false;
      if (typeof window === 'undefined' || !window.speechSynthesis || !text) return false;

      const profile = PRESETS.characterVoices[characterId] || PRESETS.characterVoices.avital;
      try {
        window.speechSynthesis.cancel();
        const cleanText = String(text).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (!cleanText) return false;
        const utter = new window.SpeechSynthesisUtterance(cleanText);
        utter.lang = profile.ttsLang || 'he-IL';
        utter.pitch = profile.ttsPitch || 1.0;
        utter.rate = profile.ttsRate || 1.0;
        utter.volume = clamp(this.volumes.voice, 0, 1);

        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const heVoices = voices.filter(function (v) { return /he|iw/i.test(v.lang || ''); });
        if (heVoices.length > 0) {
          utter.voice = heVoices[0];
        }
        window.speechSynthesis.speak(utter);
        return true;
      } catch (_e) {
        return false;
      }
    }

    stopSpeech() {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (_e) {}
      }
    }

    // =====================================================================
    // OS / GAME SONIFICATION SFX LIBRARY
    // =====================================================================

    playSfx(sfxId, extra) {
      const spec = PRESETS.sfxLibrary[sfxId];
      if (!spec) return;
      if (spec.haptic) this.triggerHaptic(spec.haptic);

      const ctx = this.ensureContext();
      if (!ctx || !this.sfxBus || this.muted.all || this.muted.sfx) return;

      const now = ctx.currentTime;

      if (spec.type === 'ascending_scale') {
        const combo = clamp(Number((extra && extra.combo) || this.comboCount || 1), 1, 12);
        const scale = SCALES.major;
        const midi = spec.baseMidi + scale[(combo - 1) % scale.length] + Math.floor((combo - 1) / scale.length) * 12;
        this._playToneOnSfx(midiToHz(midi), midiToHz(midi) * 1.01, spec.dur, 'triangle', 0.24, now);
        return;
      }

      if (Array.isArray(spec.notes)) {
        const gap = spec.dur / Math.max(1, spec.notes.length);
        spec.notes.forEach(function (m, i) {
          const t0 = now + i * gap * 0.72;
          this._playToneOnSfx(midiToHz(m), midiToHz(m), Math.max(0.08, gap * 1.5), 'triangle', 0.22, t0);
        }, this);
        return;
      }

      const wave = (spec.type === 'soft_buzz' || spec.type === 'low_alert') ? 'sawtooth' : 'sine';
      this._playToneOnSfx(spec.freq || 440, spec.endFreq || 440, spec.dur || 0.1, wave, 0.22, now);
    }

    _playToneOnSfx(startHz, endHz, durSec, wave, peakGain, startTime) {
      const ctx = this.ctx;
      if (!ctx || !this.sfxBus) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      osc.type = wave || 'sine';
      osc.frequency.setValueAtTime(Math.max(40, startHz), startTime);
      if (endHz && endHz !== startHz) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), startTime + durSec);
      }
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3200, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(clamp(peakGain, 0.01, 0.35), startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.04, durSec));

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(startTime);
      osc.stop(startTime + Math.max(0.05, durSec) + 0.02);
    }

    // =====================================================================
    // EVENTBUS INTEGRATION & QUICK 3-CHANNEL MIXER UI
    // =====================================================================

    bindEventBus(eventBus) {
      const bus = eventBus || (typeof window !== 'undefined' && window.OpenU && window.OpenU.EventBus);
      if (!bus || typeof bus.on !== 'function') return;
      const self = this;

      const subscribe = function (evt, fn) {
        const unsub = bus.on(evt, fn);
        if (typeof unsub === 'function') self._unsubscribers.push(unsub);
      };

      subscribe('node:open', function () {
        self.playSfx('button_3d_press');
        self.crossfadeToMode('dialogue');
      });
      subscribe('topic:completed', function () {
        self.playSfx('correct');
        self.crossfadeToMode('questions');
      });
      subscribe('question:answered', function (payload) {
        if (payload && payload.correct) {
          self.comboCount = Math.min(12, self.comboCount + 1);
          self.playSfx('combo_step', { combo: self.comboCount });
        } else {
          self.comboCount = 0;
          self.playSfx('wrong');
        }
      });
      subscribe('game:completed', function () {
        self.playSfx('chapter_unlock');
        self.crossfadeToMode('victory');
      });
      subscribe('xp:gained', function () {
        self.playSfx('tlb_hit');
      });
      subscribe('video:play', function () {
        self.crossfadeToMode('maayan_media');
        self.playCharacterChime('maayan');
      });
      subscribe('character:speak', function (payload) {
        if (!payload) return;
        self.speakCharacter(payload.character || 'avital', payload.text || '', payload);
      });
      subscribe('db:sync', function () {
        self.playSfx('magnetic_lock');
      });
    }

    mountMixerUI(containerEl) {
      if (!containerEl) return;
      this._mountedEl = containerEl;
      const self = this;
      containerEl.innerHTML = [
        '<div dir="rtl" style="background:#ffffff;color:#0f172a;border:1px solid #e2e8f0;border-radius:16px;padding:16px;font-family:system-ui,sans-serif;max-width:440px;">',
        '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">',
        '    <strong style="font-size:1rem;">🎛️ מיקסר שמע וקולות</strong>',
        '    <button type="button" data-action="mute-all" style="border:none;border-radius:999px;padding:6px 12px;background:#eef2ff;color:#3730a3;font-weight:700;cursor:pointer;">',
        this.muted.all ? '🔇 מושתק' : '🔊 פעיל',
        '    </button>',
        '  </div>',
        '  <div style="display:grid;gap:10px;margin-bottom:14px;">',
        '    <label style="display:flex;align-items:center;gap:10px;font-size:0.88rem;font-weight:700;">',
        '      <span style="min-width:74px;">🎵 מוזיקה</span>',
        '      <input type="range" min="0" max="100" value="' + Math.round(this.volumes.music * 100) + '" data-vol="music" style="flex:1;" />',
        '    </label>',
        '    <label style="display:flex;align-items:center;gap:10px;font-size:0.88rem;font-weight:700;">',
        '      <span style="min-width:74px;">🗣️ קולות</span>',
        '      <input type="range" min="0" max="100" value="' + Math.round(this.volumes.voice * 100) + '" data-vol="voice" style="flex:1;" />',
        '    </label>',
        '    <label style="display:flex;align-items:center;gap:10px;font-size:0.88rem;font-weight:700;">',
        '      <span style="min-width:74px;">✨ אפקטים</span>',
        '      <input type="range" min="0" max="100" value="' + Math.round(this.volumes.sfx * 100) + '" data-vol="sfx" style="flex:1;" />',
        '    </label>',
        '  </div>',
        '  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">',
        Object.keys(PRESETS.characterVoices).map(function (cid) {
          const c = PRESETS.characterVoices[cid];
          return '<button type="button" data-voice="' + cid + '" style="border:1px solid #cbd5e1;border-radius:999px;padding:5px 10px;background:#f8fafc;color:#0f172a;font-size:0.8rem;font-weight:700;cursor:pointer;">' + c.nameHe + '</button>';
        }).join(''),
        '  </div>',
        '  <div style="display:flex;flex-wrap:wrap;gap:6px;">',
        Object.keys(PRESETS.adaptiveMusicModes).map(function (mid) {
          const m = PRESETS.adaptiveMusicModes[mid];
          return '<button type="button" data-mode="' + mid + '" style="border:1px solid #c7d2fe;border-radius:8px;padding:5px 9px;background:#eef2ff;color:#312e81;font-size:0.78rem;font-weight:700;cursor:pointer;">' + m.titleHe + '</button>';
        }).join(''),
        '  </div>',
        '</div>'
      ].join('\n');

      containerEl.querySelectorAll('input[data-vol]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          self.setChannelVolume(inp.getAttribute('data-vol'), Number(inp.value) / 100);
        });
      });
      const muteBtn = containerEl.querySelector('button[data-action="mute-all"]');
      if (muteBtn) {
        muteBtn.addEventListener('click', function () {
          const isMuted = self.toggleMute('all');
          muteBtn.textContent = isMuted ? '🔇 מושתק' : '🔊 פעיל';
        });
      }
      containerEl.querySelectorAll('button[data-voice]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const cid = btn.getAttribute('data-voice');
          self.speakCharacter(cid, PRESETS.characterVoices[cid].nameHe, { forceTts: self.ttsEnabled });
        });
      });
      containerEl.querySelectorAll('button[data-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          self.crossfadeToMode(btn.getAttribute('data-mode'));
        });
      });
    }

    cleanup() {
      this.stopMusic();
      this.stopSpeech();
      this._timers.forEach(function (t) { clearInterval(t); clearTimeout(t); });
      this._timers.clear();
      this._unsubscribers.forEach(function (fn) { try { fn(); } catch (_e) {} });
      this._unsubscribers = [];
      if (this._gestureBound && typeof window !== 'undefined') {
        window.removeEventListener('pointerdown', this._onGesture);
        window.removeEventListener('keydown', this._onGesture);
        this._gestureBound = false;
      }
      if (this.ctx) {
        try { this.ctx.close(); } catch (_e) {}
        this.ctx = null;
      }
      if (this._mountedEl) {
        this._mountedEl.innerHTML = '';
        this._mountedEl = null;
      }
    }
  }

  const singleton = new Wave8AudioEngine();

  return {
    version: '8.0.0',
    agentId: 'agent_12',
    namespace: 'window.OpenU.Wave8.AudioVoiceAndMusic',
    PRESETS: PRESETS,
    SCALES: SCALES,
    VOWEL_FORMANTS: VOWEL_FORMANTS,
    midiToHz: midiToHz,
    generateEuclideanRhythm: generateEuclideanRhythm,
    engine: singleton,
    init: function (appContext) {
      singleton._bindGestureUnlock();
      singleton.bindEventBus(appContext && appContext.eventBus);
      return singleton;
    },
    mount: function (containerEl, params) {
      singleton._bindGestureUnlock();
      singleton.mountMixerUI(containerEl, params);
      return singleton;
    },
    cleanup: function () {
      singleton.cleanup();
    },
    crossfadeToMode: function (modeId, fadeSec) { return singleton.crossfadeToMode(modeId, fadeSec); },
    speakCharacter: function (characterId, text, options) { return singleton.speakCharacter(characterId, text, options); },
    playCharacterChime: function (characterId) { return singleton.playCharacterChime(characterId); },
    playSfx: function (sfxId, extra) { return singleton.playSfx(sfxId, extra); },
    setChannelVolume: function (channel, value) { return singleton.setChannelVolume(channel, value); },
    toggleMute: function (channel) { return singleton.toggleMute(channel); },
    triggerHaptic: function (style) { return singleton.triggerHaptic(style); }
  };
});
