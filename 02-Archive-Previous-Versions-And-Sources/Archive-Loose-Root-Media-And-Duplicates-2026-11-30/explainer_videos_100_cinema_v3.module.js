/**
 * OpenU Quest — Cinema Explainer Videos Engine v3.0 (60FPS HTML5 Canvas 2D)
 * File: explainer_videos_100_cinema_v3.module.js
 * Namespaces:
 *   - window.OpenU.CinemaVideosV3 (Primary v3 API)
 *   - window.OpenU.AnimatedVideos (Backward-compatible alias)
 *   - window.OpenU.Wave8.AnimatedVideoClipsStudio (Wave 8 backward-compatible contract)
 * Architecture:
 *   - 100% Vanilla JS, zero external dependencies, zero eval/new Function
 *   - 16 bespoke 60FPS procedural CS/Math scene engines on pure #ffffff stage
 *   - 5 Duolingo-style animated vector presenters with real-time Lip-Sync
 *   - Synchronized Hebrew Web Speech API + Procedural Web Audio API (ambient pad + SFX)
 *   - Full HiDPI (devicePixelRatio) responsive scaling & clean destroy() lifecycle
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const Wave8 = (OpenU.Wave8 = OpenU.Wave8 || {});

  if (!OpenU.EventBus) {
    const listeners = {};
    OpenU.EventBus = {
      on(evt, fn) {
        (listeners[evt] = listeners[evt] || []).push(fn);
        return () => this.off(evt, fn);
      },
      off(evt, fn) {
        if (listeners[evt]) listeners[evt] = listeners[evt].filter((f) => f !== fn);
      },
      emit(evt, payload) {
        (listeners[evt] || []).forEach((fn) => {
          try { fn(payload); } catch (_) {}
        });
      }
    };
  }

  let library = { clips: [], videos: [], maayanStickerWebp: '', maayanPoses: {} };
  let activeInstances = [];

  const STAGE_W = 960;
  const STAGE_H = 540;

  const SCENE_TYPES = [
    'dual_mode_rings',
    'cpu_pipeline_trap',
    'process_lifecycle',
    'threads_scheduler',
    'sync_mutex_sem',
    'memory_mmu_tlb',
    'page_replacement',
    'filesystem_inode',
    'disk_io_raid',
    'io_dma_interrupts',
    'deadlock_banker',
    'virtualization_vtx',
    'multicore_mesi',
    'security_acl_cap',
    'linux_docker_layers',
    'exam_calc_board'
  ];

  const LEGACY_SCENE_MAP = {
    layers_architecture: 'linux_docker_layers',
    concurrency_sync: 'sync_mutex_sem',
    clock_paging: 'page_replacement',
    multicourse_math_cs: 'exam_calc_board'
  };

  const CHARACTERS = {
    maayan: {
      id: 'maayan',
      nameHe: 'מעיין',
      roleHe: 'מנחת מדעי המחשב',
      primary: '#0ea5e9',
      secondary: '#0284c7',
      accent: '#38bdf8',
      skin: '#fde2c8',
      hair: '#3b2416',
      pitch: 1.12,
      rateMul: 1.02,
      preferFemale: true
    },
    avital: {
      id: 'avital',
      nameHe: 'אביטל',
      roleHe: 'מנטורית מערכות',
      primary: '#10b981',
      secondary: '#059669',
      accent: '#34d399',
      skin: '#fbd8bc',
      hair: '#7c2d12',
      pitch: 1.04,
      rateMul: 0.98,
      preferFemale: true
    },
    yair: {
      id: 'yair',
      nameHe: 'יאיר',
      roleHe: 'מהנדס קוד',
      primary: '#6366f1',
      secondary: '#4f46e5',
      accent: '#818cf8',
      skin: '#f6d0b1',
      hair: '#1e293b',
      pitch: 0.96,
      rateMul: 1.08,
      preferFemale: false
    },
    prof_yossi: {
      id: 'prof_yossi',
      nameHe: "פרופ' יוסי",
      roleHe: 'מרצה בכיר',
      primary: '#1e3a8a',
      secondary: '#172554',
      accent: '#f59e0b',
      skin: '#f3cfb4',
      hair: '#94a3b8',
      pitch: 0.82,
      rateMul: 0.94,
      preferFemale: false
    },
    dino: {
      id: 'dino',
      nameHe: 'דינו',
      roleHe: 'קמע הלמידה',
      primary: '#22c55e',
      secondary: '#16a34a',
      accent: '#facc15',
      skin: '#4ade80',
      hair: '#eab308',
      pitch: 1.28,
      rateMul: 1.12,
      preferFemale: false
    }
  };

  const POSE_ALIASES = {
    wave: 'wave',
    director_clapper: 'wave',
    thinking: 'thinking',
    thinking_chin: 'thinking',
    magnifying_glass: 'thinking',
    point_excited: 'point_excited',
    eureka: 'eureka',
    eureka_bulb: 'eureka',
    warning: 'warning',
    celebrate: 'celebrate',
    cheering_stars: 'celebrate'
  };

  const POSE_LABELS_HE = {
    wave: 'שלום וברוכים הבאים',
    thinking: 'נקודה למחשבה',
    point_excited: 'הסבר ממוקד',
    eureka: 'רגע תובנה!',
    warning: 'שימו לב למלכודת',
    celebrate: 'כל הכבוד!'
  };

  const STYLE_ID = 'ou-cinema-v3-video-studio-styles';
  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      .cv3-shell { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; direction: rtl; color: #0f172a; max-width: 980px; margin: 0 auto; }
      .cv3-card { background: #ffffff; border: 2px solid #e2e8f0; border-radius: 24px; overflow: hidden; box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08); }
      .cv3-header { padding: 12px 18px; background: linear-gradient(90deg, #f8fafc, #f0f9ff); border-bottom: 1px solid #e2e8f0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
      .cv3-title { font-size: 16.5px; font-weight: 900; color: #0f172a; margin: 0; }
      .cv3-chip-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .cv3-chip { background: #e0f2fe; color: #0369a1; border-radius: 999px; padding: 4px 11px; font-size: 11.5px; font-weight: 800; }
      .cv3-chip-v3 { background: #dcfce7; color: #15803d; }
      .cv3-stage-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #ffffff !important; border-bottom: 1px solid #e2e8f0; overflow: hidden; }
      .cv3-canvas { display: block; width: 100%; height: 100%; background: #ffffff !important; cursor: pointer; }
      .cv3-hotspot { position: absolute; transform: translate(-50%, -50%); background: rgba(14, 165, 233, 0.94); color: #ffffff; border: 2px solid #ffffff; border-radius: 999px; padding: 5px 11px; font-size: 11.5px; font-weight: 800; cursor: pointer; box-shadow: 0 4px 14px rgba(14, 165, 233, 0.42); transition: transform 0.16s ease, background 0.16s ease; z-index: 6; white-space: nowrap; }
      .cv3-hotspot:hover { transform: translate(-50%, -50%) scale(1.08); background: #0284c7; }
      .cv3-caption-bar { background: #0f172a; color: #f8fafc; padding: 11px 18px; font-size: 14px; font-weight: 700; line-height: 1.55; text-align: center; min-height: 48px; display: flex; align-items: center; justify-content: center; gap: 8px; }
      .cv3-beat-strip { padding: 9px 14px; background: #ffffff; border-bottom: 1px solid #e2e8f0; display: flex; align-items: center; gap: 6px; overflow-x: auto; }
      .cv3-beat-pill { border: 2px solid #e2e8f0; background: #f8fafc; color: #475569; border-radius: 999px; padding: 4px 11px; font-size: 12px; font-weight: 800; cursor: pointer; white-space: nowrap; transition: all 0.15s ease; }
      .cv3-beat-pill:hover { border-color: #38bdf8; color: #0369a1; }
      .cv3-beat-pill.active { background: #0ea5e9; border-color: #0284c7; color: #ffffff; box-shadow: 0 2px 8px rgba(14, 165, 233, 0.35); }
      .cv3-controls { padding: 12px 14px; background: #f8fafc; display: flex; flex-wrap: wrap; align-items: center; gap: 7px; border-bottom: 1px solid #e2e8f0; }
      .cv3-btn { border: 2px solid #cbd5e1; background: #ffffff; color: #0f172a; border-radius: 12px; padding: 6px 11px; font-size: 12.5px; font-weight: 800; cursor: pointer; box-shadow: 0 3px 0 #cbd5e1; transition: transform 0.08s ease, background 0.15s ease; }
      .cv3-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #cbd5e1; }
      .cv3-btn-primary { background: linear-gradient(180deg, #38bdf8, #0ea5e9); color: #ffffff; border-color: #0284c7; box-shadow: 0 3px 0 #0284c7; }
      .cv3-btn.active { background: #e0f2fe; color: #0369a1; border-color: #0ea5e9; }
      .cv3-scrub-wrap { flex: 1; min-width: 150px; display: flex; align-items: center; gap: 8px; }
      .cv3-scrub { width: 100%; accent-color: #0ea5e9; cursor: pointer; }
      .cv3-time { font-size: 12px; font-weight: 800; color: #475569; min-width: 78px; text-align: center; direction: ltr; }
      .cv3-quiz-box { padding: 14px 16px; background: #fffbeb; border-top: 2px solid #fde68a; }
      .cv3-quiz-title { font-size: 13.5px; font-weight: 900; color: #92400e; margin-bottom: 6px; }
      .cv3-quiz-q { font-size: 14px; font-weight: 800; color: #0f172a; margin-bottom: 10px; line-height: 1.45; }
      .cv3-quiz-opts { display: grid; gap: 7px; }
      .cv3-quiz-opt { text-align: right; background: #ffffff; border: 2px solid #fcd34d; border-radius: 12px; padding: 9px 12px; font-size: 13px; font-weight: 700; color: #0f172a; cursor: pointer; }
      .cv3-quiz-opt:hover { border-color: #f59e0b; background: #fef3c7; }
      .cv3-quiz-opt.correct { background: #dcfce7; border-color: #16a34a; color: #14532d; }
      .cv3-quiz-opt.wrong { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
      .cv3-quiz-fb { margin-top: 9px; padding: 9px 12px; border-radius: 12px; font-size: 13px; font-weight: 700; line-height: 1.5; display: none; }
      .cv3-quiz-fb.show { display: block; }
      .cv3-quiz-fb.ok { background: #dcfce7; color: #14532d; border: 1px solid #86efac; }
      .cv3-quiz-fb.err { background: #fee2e2; color: #7f1d1d; border: 1px solid #fca5a5; }
    `;
    document.head.appendChild(st);
  }

  // =========================================================================
  // MATH, SPRING EASING & CANVAS 2D PRIMITIVES
  // =========================================================================
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOut(t) {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  }

  function springEase(t) {
    const c = clamp(t, 0, 1);
    if (c === 0 || c === 1) return c;
    return 1 - Math.exp(-6.5 * c) * Math.cos(11.5 * c);
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r || 0, Math.abs(w) * 0.5, Math.abs(h) * 0.5);
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, rad);
    } else {
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    }
  }

  function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke, lw = 2) {
    roundRectPath(ctx, x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function drawCard3D(ctx, x, y, w, h, r, fill, lipColor, stroke, lw = 2, depth = 5) {
    if (lipColor) {
      drawRoundedRect(ctx, x, y + depth, w, h, r, lipColor, null, 0);
    }
    drawRoundedRect(ctx, x, y, w, h, r, fill, stroke, lw);
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 3, dashOffset = null) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    if (dashOffset !== null) {
      ctx.setLineDash([7, 6]);
      ctx.lineDashOffset = -dashOffset;
    }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    const head = Math.max(8, lw * 3.1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPulseRing(ctx, x, y, maxR, phase, color) {
    const p = ((phase % 1) + 1) % 1;
    const r = 8 + p * maxR;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = (1 - p) * 0.7;
    ctx.lineWidth = 3 * (1 - p * 0.5);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawCurvedPacket(ctx, x1, y1, cx, cy, x2, y2, u, color, label) {
    const prog = ((u % 1) + 1) % 1;
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Glowing comet trail
    for (let k = 6; k >= 0; k--) {
      const tk = clamp(prog - k * 0.032, 0, 1);
      const inv = 1 - tk;
      const px = inv * inv * x1 + 2 * inv * tk * cx + tk * tk * x2;
      const py = inv * inv * y1 + 2 * inv * tk * cy + tk * tk * y2;
      ctx.fillStyle = color;
      ctx.globalAlpha = k === 0 ? 1 : ((7 - k) / 7) * 0.34;
      ctx.beginPath();
      ctx.arc(px, py, k === 0 ? 9 : 7 - k * 0.7, 0, Math.PI * 2);
      ctx.fill();
      if (k === 0) {
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
        if (label) {
          ctx.font = 'bold 11.5px system-ui, monospace';
          const tw = Math.max(46, ctx.measureText(String(label)).width + 16);
          drawRoundedRect(ctx, px - tw * 0.5, py - 28, tw, 20, 10, '#0f172a', color, 1.5);
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(label), px, py - 18);
        }
      }
    }
    ctx.restore();
  }

  function createParticleSystem() {
    const list = [];
    return {
      burst(x, y, color = '#0ea5e9', count = 18, mode = 'normal') {
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2 + Math.random() * 0.25;
          const spd = (mode === 'celebrate' ? 2.4 : 1.5) + Math.random() * 2.8;
          list.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - (mode === 'celebrate' ? 1.4 : 0.3),
            r: 2.8 + Math.random() * 3.4,
            life: 1.0,
            decay: 0.018 + Math.random() * 0.015,
            color: i % 3 === 0 ? '#f59e0b' : i % 3 === 1 ? color : '#10b981',
            shape: mode === 'celebrate' && i % 2 === 0 ? 'star' : 'dot'
          });
        }
      },
      updateAndDraw(ctx) {
        if (!list.length) return;
        ctx.save();
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.045;
          p.life -= p.decay;
          if (p.life <= 0) {
            list.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = clamp(p.life, 0, 1);
          ctx.fillStyle = p.color;
          if (p.shape === 'star') {
            ctx.fillRect(p.x - p.r, p.y - p.r * 0.35, p.r * 2, p.r * 0.7);
            ctx.fillRect(p.x - p.r * 0.35, p.y - p.r, p.r * 0.7, p.r * 2);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      },
      clear() {
        list.length = 0;
      }
    };
  }

  // =========================================================================
  // PROCEDURAL WEB AUDIO API ENGINE (AMBIENT PAD + HARMONIC SFX)
  // =========================================================================
  function createAudioEngine() {
    let ctx = null;
    let padNodes = null;
    let padTimer = null;
    let chordIdx = 0;
    let musicOn = false;
    let closed = false;

    const CHORDS = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 392.00]  // G6
    ];

    function ensureCtx() {
      if (closed) return null;
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        try { ctx.resume(); } catch (_) {}
      }
      return ctx;
    }

    function stopPad() {
      if (padTimer) {
        clearInterval(padTimer);
        padTimer = null;
      }
      if (padNodes) {
        try {
          const ac = ctx;
          if (ac && padNodes.master) {
            const now = ac.currentTime;
            padNodes.master.gain.cancelScheduledValues(now);
            padNodes.master.gain.setTargetAtTime(0.0001, now, 0.12);
          }
          const toStop = padNodes.oscs || [];
          setTimeout(() => {
            toStop.forEach((o) => { try { o.stop(); o.disconnect(); } catch (_) {} });
          }, 260);
        } catch (_) {}
        padNodes = null;
      }
    }

    function startPad() {
      stopPad();
      const ac = ensureCtx();
      if (!ac) return;
      try {
        const master = ac.createGain();
        const filter = ac.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(560, ac.currentTime);
        master.gain.setValueAtTime(0.0001, ac.currentTime);
        master.gain.linearRampToValueAtTime(0.022, ac.currentTime + 0.8);
        filter.connect(master);
        master.connect(ac.destination);

        const oscs = CHORDS[0].map((f, idx) => {
          const osc = ac.createOscillator();
          const g = ac.createGain();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, ac.currentTime);
          g.gain.setValueAtTime(0.24 / (idx + 1), ac.currentTime);
          osc.connect(g);
          g.connect(filter);
          osc.start();
          return osc;
        });

        padNodes = { master, filter, oscs };
        padTimer = setInterval(() => {
          if (!musicOn || closed || !ctx || !padNodes) return;
          chordIdx = (chordIdx + 1) % CHORDS.length;
          const chord = CHORDS[chordIdx];
          const now = ctx.currentTime;
          padNodes.oscs.forEach((osc, i) => {
            try { osc.frequency.setTargetAtTime(chord[i], now, 0.45); } catch (_) {}
          });
        }, 4200);
      } catch (_) {}
    }

    function playTone(freq, dur, type = 'triangle', peak = 0.045, delay = 0) {
      const ac = ensureCtx();
      if (!ac) return;
      try {
        const now = ac.currentTime + delay;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      } catch (_) {}
    }

    return {
      setMusic(enabled) {
        musicOn = !!enabled;
        if (musicOn) startPad();
        else stopPad();
      },
      isMusicEnabled() {
        return musicOn;
      },
      transition(beatIdx = 0) {
        const base = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.5][beatIdx % 6];
        playTone(base, 0.14, 'sine', 0.042, 0);
        playTone(base * 1.25, 0.18, 'triangle', 0.032, 0.06);
      },
      pulse() {
        playTone(660, 0.07, 'sine', 0.028, 0);
      },
      warning() {
        playTone(230, 0.13, 'sawtooth', 0.028, 0);
        playTone(185, 0.16, 'sawtooth', 0.028, 0.11);
      },
      success() {
        playTone(523.25, 0.12, 'triangle', 0.045, 0);
        playTone(659.25, 0.14, 'triangle', 0.045, 0.07);
        playTone(783.99, 0.22, 'sine', 0.05, 0.14);
      },
      chime(freq = 587.33, dur = 0.09) {
        playTone(freq, dur, 'triangle', 0.045, 0);
      },
      close() {
        closed = true;
        musicOn = false;
        stopPad();
        if (ctx && typeof ctx.close === 'function') {
          try { ctx.close(); } catch (_) {}
        }
        ctx = null;
      }
    };
  }

  // =========================================================================
  // HEBREW WEB SPEECH API + REAL-TIME LIP-SYNC ENGINE
  // =========================================================================
  function createSpeechEngine() {
    let speaking = false;
    let mouthLevel = 0;
    let boundaryBoost = 0;
    let safetyTimer = null;
    let activeUtterance = null;
    let cachedVoices = [];

    function refreshVoices() {
      try {
        if (global.speechSynthesis && typeof global.speechSynthesis.getVoices === 'function') {
          cachedVoices = global.speechSynthesis.getVoices() || [];
        }
      } catch (_) {}
    }
    refreshVoices();
    try {
      if (global.speechSynthesis && 'onvoiceschanged' in global.speechSynthesis) {
        global.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
      }
    } catch (_) {}

    function pickBestHebrewVoice(charCfg) {
      refreshVoices();
      const heVoices = cachedVoices.filter((v) => /he(-|_)?il|^he$/i.test(v.lang || ''));
      if (!heVoices.length) return null;
      let best = heVoices[0];
      let bestScore = -1;
      for (let i = 0; i < heVoices.length; i++) {
        const v = heVoices[i];
        const name = (v.name || '').toLowerCase();
        let score = 10;
        if (/google|microsoft|natural|online|carmit|hila|avri/i.test(name)) score += 12;
        if (charCfg && charCfg.preferFemale && /female|hila|carmit|woman/i.test(name)) score += 6;
        if (charCfg && !charCfg.preferFemale && /male|avri|man/i.test(name)) score += 6;
        if (v.localService === false) score += 3;
        if (score > bestScore) {
          bestScore = score;
          best = v;
        }
      }
      return best;
    }

    function stop() {
      speaking = false;
      mouthLevel = 0;
      boundaryBoost = 0;
      activeUtterance = null;
      if (safetyTimer) {
        clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      try {
        if (global.speechSynthesis) global.speechSynthesis.cancel();
      } catch (_) {}
    }

    function speak(text, opts = {}) {
      stop();
      if (!text || !global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') {
        if (typeof opts.onEnd === 'function') opts.onEnd();
        return false;
      }
      const clean = String(text).replace(/^(מעיין|אביטל|יאיר|פרופ' יוסי|דינו):\s*/, '').trim();
      if (!clean) {
        if (typeof opts.onEnd === 'function') opts.onEnd();
        return false;
      }
      try {
        const charCfg = CHARACTERS[opts.character] || CHARACTERS.maayan;
        const u = new global.SpeechSynthesisUtterance(clean);
        u.lang = 'he-IL';
        const voice = pickBestHebrewVoice(charCfg);
        if (voice) u.voice = voice;
        const speed = clamp(Number(opts.speed) || 1.0, 0.7, 1.6);
        u.rate = clamp(speed * charCfg.rateMul, 0.75, 1.8);
        u.pitch = charCfg.pitch;
        activeUtterance = u;
        speaking = true;

        const finish = () => {
          if (activeUtterance !== u) return;
          speaking = false;
          mouthLevel = 0;
          if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
          if (typeof opts.onEnd === 'function') opts.onEnd();
        };

        u.onboundary = () => {
          boundaryBoost = 1.0;
        };
        u.onend = finish;
        u.onerror = finish;

        // Safety guard against browser speech stall
        const estMs = Math.max(4500, Math.min(26000, (clean.length * 95) / speed + 2500));
        safetyTimer = setTimeout(finish, estMs);

        global.speechSynthesis.speak(u);
        return true;
      } catch (_) {
        speaking = false;
        if (typeof opts.onEnd === 'function') opts.onEnd();
        return false;
      }
    }

    function updateLipSync(t, dt, isPlayingFallback) {
      boundaryBoost = Math.max(0, boundaryBoost - dt * 4.5);
      if (speaking) {
        const syll = 0.5 + 0.5 * Math.sin(t * 21.0) * Math.cos(t * 7.3);
        const target = clamp(0.22 + syll * 0.58 + boundaryBoost * 0.35, 0.08, 1.0);
        mouthLevel = lerp(mouthLevel, target, clamp(dt * 18, 0.15, 0.65));
      } else if (isPlayingFallback) {
        mouthLevel = lerp(mouthLevel, 0, clamp(dt * 12, 0.15, 0.5));
      } else {
        mouthLevel = 0;
      }
      return mouthLevel;
    }

    return {
      speak,
      stop,
      isSpeaking: () => speaking,
      getMouthLevel: () => mouthLevel,
      updateLipSync,
      destroy() {
        stop();
        try {
          if (global.speechSynthesis && 'onvoiceschanged' in global.speechSynthesis) {
            global.speechSynthesis.removeEventListener('voiceschanged', refreshVoices);
          }
        } catch (_) {}
      }
    };
  }

  // =========================================================================
  // ANIMATED VECTOR PRESENTER (5 DUOLINGO-STYLE CHARACTERS + LIP-SYNC)
  // =========================================================================
  function normalizePose(pose) {
    return POSE_ALIASES[pose] || 'point_excited';
  }

  function normalizeCharacter(charId) {
    return CHARACTERS[charId] ? charId : 'maayan';
  }

  function drawVectorPresenter(ctx, opts) {
    const { cx, cy, t, charId, pose, mouthOpen, speaking } = opts;
    const cfg = CHARACTERS[normalizeCharacter(charId)];
    const p = normalizePose(pose);

    // Subtle sine-wave breathing & natural periodic blinking
    const breath = Math.sin(t * 2.7);
    const bobY = breath * 3.2;
    const scaleY = 1 + breath * 0.018;
    const blinkCycle = t % 3.8;
    const isBlinking = blinkCycle > 3.66 && blinkCycle < 3.79;

    ctx.save();
    ctx.translate(cx, cy + bobY);

    // Soft studio pedestal shadow on pure white stage
    ctx.fillStyle = 'rgba(15, 23, 42, 0.08)';
    ctx.beginPath();
    ctx.ellipse(0, 74 - bobY * 0.5, 58, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle circular studio aura behind presenter
    const auraColor = p === 'warning' ? '#fee2e2' : p === 'celebrate' ? '#fef3c7' : p === 'eureka' ? '#ede9fe' : '#f0f9ff';
    const auraStroke = p === 'warning' ? '#fca5a5' : p === 'celebrate' ? '#fcd34d' : cfg.accent;
    ctx.fillStyle = auraColor;
    ctx.strokeStyle = auraStroke;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Speaking audio ripple rings around aura
    if (speaking) {
      drawPulseRing(ctx, 0, 0, 22, (t * 1.1) % 1, cfg.primary);
    }

    ctx.save();
    ctx.scale(1, scaleY);

    if (cfg.id === 'dino') {
      // ---- DUOLINGO-INSPIRED DINO MASCOT ----
      // Cute dorsal spikes
      ctx.fillStyle = cfg.accent;
      for (let i = 0; i < 3; i++) {
        const sy = -42 + i * 16;
        ctx.beginPath();
        ctx.moveTo(22, sy);
        ctx.lineTo(38, sy - 6);
        ctx.lineTo(28, sy + 10);
        ctx.closePath();
        ctx.fill();
      }
      // Body
      drawRoundedRect(ctx, -34, 8, 68, 56, 26, cfg.primary, cfg.secondary, 3);
      // Yellow belly
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.ellipse(-4, 40, 20, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      // Head
      ctx.fillStyle = cfg.primary;
      ctx.strokeStyle = cfg.secondary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-2, -16, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Snout highlight
      ctx.fillStyle = '#86efac';
      ctx.beginPath();
      ctx.ellipse(-18, -10, 14, 10, -0.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // ---- HUMAN PRESENTERS (maayan, avital, yair, prof_yossi) ----
      // Back hair for long/bob styles
      if (cfg.id === 'maayan' || cfg.id === 'avital') {
        ctx.fillStyle = cfg.hair;
        ctx.beginPath();
        ctx.arc(0, -14, 37, 0, Math.PI * 2);
        ctx.fill();
        drawRoundedRect(ctx, -35, -14, 70, 44, 18, cfg.hair, null, 0);
      }

      // Shoulders / Torso (hoodie or blazer)
      drawRoundedRect(ctx, -40, 16, 80, 48, 22, cfg.primary, cfg.secondary, 3);

      // Hoodie drawstrings or Prof. Yossi tie
      if (cfg.id === 'prof_yossi') {
        // White shirt V + amber tie
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-12, 16);
        ctx.lineTo(12, 16);
        ctx.lineTo(0, 42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = cfg.accent;
        ctx.beginPath();
        ctx.moveTo(-4, 22);
        ctx.lineTo(4, 22);
        ctx.lineTo(6, 52);
        ctx.lineTo(0, 58);
        ctx.lineTo(-6, 52);
        ctx.closePath();
        ctx.fill();
      } else {
        // Collar highlight
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 18, 16, 0.25, Math.PI - 0.25);
        ctx.stroke();
      }

      // Neck
      drawRoundedRect(ctx, -9, 6, 18, 16, 6, cfg.skin, null, 0);

      // Head
      ctx.fillStyle = cfg.skin;
      ctx.strokeStyle = '#d4a373';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -16, 31, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rosy cheeks
      ctx.fillStyle = 'rgba(244, 114, 182, 0.24)';
      ctx.beginPath(); ctx.ellipse(-18, -8, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(18, -8, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();

      // Hair crown / bangs
      ctx.fillStyle = cfg.hair;
      if (cfg.id === 'maayan') {
        ctx.beginPath();
        ctx.arc(0, -24, 32, Math.PI * 0.96, Math.PI * 2.04);
        ctx.fill();
        // Cute cyan hairclip
        drawRoundedRect(ctx, 14, -36, 12, 5, 2.5, '#38bdf8', '#ffffff', 1);
      } else if (cfg.id === 'avital') {
        ctx.beginPath();
        ctx.arc(0, -23, 33, Math.PI * 0.92, Math.PI * 2.08);
        ctx.fill();
      } else if (cfg.id === 'yair') {
        ctx.beginPath();
        ctx.arc(0, -25, 31, Math.PI * 0.98, Math.PI * 2.02);
        ctx.fill();
        // Energetic hair tuft
        ctx.beginPath();
        ctx.moveTo(-10, -47);
        ctx.lineTo(4, -56);
        ctx.lineTo(14, -44);
        ctx.closePath();
        ctx.fill();
      } else if (cfg.id === 'prof_yossi') {
        ctx.beginPath();
        ctx.arc(0, -26, 30, Math.PI * 1.05, Math.PI * 1.95);
        ctx.fill();
        // Neat professorial beard
        ctx.fillStyle = cfg.hair;
        ctx.beginPath();
        ctx.arc(0, -10, 26, 0.28, Math.PI - 0.28);
        ctx.fill();
      }
    }

    // ---- EXPRESSIVE EYES & BROWS ----
    const eyeY = -18;
    const eyeLX = -11;
    const eyeRX = 11;
    const browOffset = p === 'eureka' || p === 'celebrate' ? -4 : p === 'warning' ? 2 : 0;

    // Eyebrows
    ctx.strokeStyle = cfg.id === 'dino' ? '#14532d' : cfg.hair;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (p === 'warning') {
      ctx.moveTo(eyeLX - 7, eyeY - 12); ctx.lineTo(eyeLX + 6, eyeY - 8);
      ctx.moveTo(eyeRX + 7, eyeY - 12); ctx.lineTo(eyeRX - 6, eyeY - 8);
    } else if (p === 'thinking') {
      ctx.moveTo(eyeLX - 7, eyeY - 11); ctx.lineTo(eyeLX + 6, eyeY - 12);
      ctx.moveTo(eyeRX - 6, eyeY - 15); ctx.lineTo(eyeRX + 7, eyeY - 11);
    } else {
      ctx.moveTo(eyeLX - 6, eyeY - 11 + browOffset); ctx.quadraticCurveTo(eyeLX, eyeY - 14 + browOffset, eyeLX + 6, eyeY - 11 + browOffset);
      ctx.moveTo(eyeRX - 6, eyeY - 11 + browOffset); ctx.quadraticCurveTo(eyeRX, eyeY - 14 + browOffset, eyeRX + 6, eyeY - 11 + browOffset);
    }
    ctx.stroke();

    // Eyes
    if (isBlinking) {
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(eyeLX - 5, eyeY); ctx.lineTo(eyeLX + 5, eyeY);
      ctx.moveTo(eyeRX - 5, eyeY); ctx.lineTo(eyeRX + 5, eyeY);
      ctx.stroke();
    } else {
      const lookX = p === 'point_excited' ? -2 : p === 'thinking' ? 2.5 : Math.sin(t * 0.9) * 1.2;
      [eyeLX, eyeRX].forEach((ex) => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(ex, eyeY, 6, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(ex + lookX, eyeY, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ex + lookX - 1.2, eyeY - 1.6, 1.3, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Stylish glasses for Avital & Prof. Yossi
    if (cfg.id === 'avital' || cfg.id === 'prof_yossi') {
      ctx.strokeStyle = cfg.id === 'prof_yossi' ? '#334155' : '#0f766e';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(eyeLX, eyeY, 9.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(eyeRX, eyeY, 9.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(eyeLX + 9.5, eyeY); ctx.lineTo(eyeRX - 9.5, eyeY); ctx.stroke();
    }

    // ---- REAL-TIME LIP-SYNC MOUTH ----
    const mY = -1;
    const openAmt = clamp(mouthOpen || 0, 0, 1);
    if (openAmt > 0.08) {
      const mh = 3.5 + openAmt * 10.5;
      const mw = 8 + openAmt * 5.5;
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath();
      ctx.ellipse(0, mY + mh * 0.25, mw, mh * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      // Upper teeth highlight
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, mY - mh * 0.15, mw * 0.72, Math.min(2.6, mh * 0.28), 0, 0, Math.PI);
      ctx.fill();
      // Tongue hint
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.ellipse(0, mY + mh * 0.55, mw * 0.52, mh * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (p === 'warning') {
        ctx.arc(0, mY + 6, 7, Math.PI * 1.18, Math.PI * 1.82);
      } else if (p === 'thinking') {
        ctx.moveTo(-6, mY + 2);
        ctx.quadraticCurveTo(0, mY, 7, mY + 3);
      } else {
        ctx.arc(0, mY - 2, 9, 0.2, Math.PI - 0.2);
      }
      ctx.stroke();
    }

    // ---- ANIMATED HANDS & POSE PROPS ----
    const handColor = cfg.id === 'dino' ? cfg.primary : cfg.skin;
    if (p === 'wave') {
      const waveAng = Math.sin(t * 9) * 0.35;
      ctx.save();
      ctx.translate(-44, 18);
      ctx.rotate(waveAng);
      ctx.fillStyle = handColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -14, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if (p === 'point_excited') {
      const px = -52 + Math.sin(t * 7) * 5;
      ctx.fillStyle = handColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.8;
      drawRoundedRect(ctx, px - 14, 10, 24, 11, 5, handColor, '#0f172a', 1.8);
    } else if (p === 'thinking') {
      // Hand on chin + floating thought bubbles
      ctx.fillStyle = handColor;
      ctx.beginPath(); ctx.arc(-14, 12, 8.5, 0, Math.PI * 2); ctx.fill();
      const tb = Math.sin(t * 3) * 3;
      ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(-44, -36 + tb, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-56, -50 + tb, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0369a1'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('?', -56, -50 + tb);
    } else if (p === 'eureka') {
      // Glowing lightbulb above head
      const glow = 0.7 + 0.3 * Math.sin(t * 8);
      ctx.save();
      ctx.translate(42, -52);
      ctx.fillStyle = `rgba(250, 204, 21, ${0.35 * glow})`;
      ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, -2, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawRoundedRect(ctx, -5, 8, 10, 6, 2, '#94a3b8', '#475569', 1.2);
      ctx.restore();
    } else if (p === 'warning') {
      // Pulsing amber/red alert triangle
      const sc = 1 + 0.08 * Math.sin(t * 9);
      ctx.save();
      ctx.translate(-48, -44);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#fee2e2'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(14, 11); ctx.lineTo(-14, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#dc2626'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('!', 0, 1);
      ctx.restore();
    } else if (p === 'celebrate') {
      // Floating golden sparkles
      for (let i = 0; i < 3; i++) {
        const sx = -52 + i * 52;
        const sy = -54 + Math.sin(t * 6 + i * 2) * 6;
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(sx - 6, sy - 2, 12, 4);
        ctx.fillRect(sx - 2, sy - 6, 4, 12);
      }
    }

    ctx.restore(); // end breathing scale

    // ---- HEBREW NAME BADGE BELOW CHARACTER ----
    drawCard3D(ctx, -56, 62, 112, 27, 13, cfg.primary, cfg.secondary, '#ffffff', 2, 3);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cfg.nameHe, 0, 75.5);

    ctx.restore();
  }

  // =========================================================================
  // CINEMA HUD ON CANVAS (TOP BAR, LIVE METRICS CARD, LTR FORMULA, TIMELINE)
  // =========================================================================
  function normalizeMetrics(rawMetrics) {
    if (!rawMetrics) return [];
    if (Array.isArray(rawMetrics)) {
      return rawMetrics.slice(0, 4).map((m) => ({
        label: String(m.label || m.key || ''),
        value: String(m.value ?? ''),
        color: m.color || '#0ea5e9'
      }));
    }
    if (typeof rawMetrics === 'object') {
      return Object.keys(rawMetrics).slice(0, 4).map((k, idx) => ({
        label: k,
        value: String(rawMetrics[k]),
        color: ['#0ea5e9', '#10b981', '#6366f1', '#f59e0b'][idx % 4]
      }));
    }
    return [];
  }

  function drawCinemaHUD(ctx, state) {
    const { clip, beat, beatIdx, totalBeats, progress, accent, vs, t } = state;

    // 1. Top Cinema Header Bar (y: 0..54)
    ctx.save();
    drawRoundedRect(ctx, 14, 10, STAGE_W - 28, 42, 14, '#f8fafc', '#e2e8f0', 1.8);

    // Right side (RTL): Chapter badge
    const chLabel = clip.chapterTitleHe
      ? clip.chapterTitleHe
      : clip.chapter
      ? `פרק ${clip.chapter}`
      : (clip.courseCode ? `קורס ${clip.courseCode}` : 'OpenU Quest');
    ctx.font = 'bold 12.5px system-ui, sans-serif';
    const chW = clamp(ctx.measureText(chLabel).width + 24, 88, 190);
    drawRoundedRect(ctx, STAGE_W - 22 - chW, 17, chW, 28, 10, '#e0f2fe', '#bae6fd', 1.5);
    ctx.fillStyle = '#0369a1';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(chLabel, STAGE_W - 22 - chW * 0.5, 31);

    // Left side: Step pill "שלב X מתוך Y"
    const stepText = `שלב ${beatIdx + 1} מתוך ${totalBeats}`;
    drawRoundedRect(ctx, 22, 17, 118, 28, 10, '#0f172a', null, 0);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(stepText, 81, 31);

    // Center: Scene Stage Title (stageTitleHe)
    const stageTitle = beat.stageTitleHe || beat.titleHe || clip.titleHe || '';
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(stageTitle, STAGE_W * 0.5 - 12, 31, 460);

    // 2. Live Metrics Card (Right panel top: x 744..944, y 64..248)
    const metrics = normalizeMetrics(vs.metrics);
    const displayMetrics = metrics.length ? metrics : [
      { label: 'מצב סצנה', value: vs.alertMode ? 'אזהרה!' : 'פעיל 60FPS', color: vs.alertMode ? '#dc2626' : '#10b981' },
      { label: 'שלב נוכחי', value: `${beatIdx + 1} / ${totalBeats}`, color: accent }
    ];

    const cardH = Math.min(182, 40 + displayMetrics.length * 36);
    drawCard3D(ctx, 748, 66, 196, cardH, 16, '#ffffff', '#e2e8f0', '#cbd5e1', 1.8, 4);
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 11.5px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('מדדים חיים', 930, 84);

    // Live pulsing dot
    ctx.fillStyle = vs.alertMode ? '#ef4444' : '#10b981';
    ctx.beginPath();
    ctx.arc(764, 84, 4.5 + Math.sin(t * 6) * 1.1, 0, Math.PI * 2);
    ctx.fill();

    displayMetrics.forEach((m, idx) => {
      const my = 102 + idx * 35;
      drawRoundedRect(ctx, 758, my, 176, 28, 9, '#f8fafc', '#e2e8f0', 1.2);
      ctx.fillStyle = m.color || accent;
      ctx.fillRect(928, my + 5, 4, 18);
      ctx.fillStyle = '#475569';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(m.label, 922, my + 14.5, 92);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11.5px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(m.value, 766, my + 14.5, 82);
    });

    // 3. Bottom LTR Formula / Code Bar (y: 472..512)
    const formula = beat.keyFormulaOrCode || clip.keyFormulaOrCode || '';
    if (formula) {
      drawRoundedRect(ctx, 18, 472, STAGE_W - 36, 38, 12, '#0f172a', accent, 1.8);
      ctx.save();
      ctx.direction = 'ltr';
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 13.5px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(formula), STAGE_W * 0.5, 491, STAGE_W - 72);
      ctx.restore();
    }

    // 4. Bottom Interactive Segmented Timeline Bar (y: 520..532)
    const barX = 18;
    const barY = 522;
    const barW = STAGE_W - 36;
    const barH = 8;
    drawRoundedRect(ctx, barX, barY, barW, barH, 4, '#e2e8f0', null, 0);
    const fillW = Math.max(8, barW * clamp(progress, 0, 1));
    drawRoundedRect(ctx, barX, barY, fillW, barH, 4, accent, null, 0);

    // Beat divider ticks
    if (totalBeats > 1) {
      for (let i = 1; i < totalBeats; i++) {
        const tx = barX + (i / totalBeats) * barW;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(tx - 1, barY, 2, barH);
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // 16 BESPOKE 60FPS SCIENTIFIC CANVAS 2D SCENE ENGINES (PURE #FFFFFF STAGE)
  // =========================================================================
  function isNodeActive(activeNodes, key) {
    if (!Array.isArray(activeNodes) || !activeNodes.length) return false;
    const k = String(key).toLowerCase();
    return activeNodes.some((n) => String(n).toLowerCase().includes(k));
  }

  const SCENE_RENDERERS = {};

  // 1. dual_mode_rings: Rotating Ring 3->0 concentric privilege rings, TRAP gate, red block beam or green kernel entry
  SCENE_RENDERERS.dual_mode_rings = function (ctx, s) {
    const cx = s.x + s.w * 0.44;
    const cy = s.y + s.h * 0.52;
    const warn = !!s.alertMode;
    const rings = [
      { r: 162, label: 'Ring 3 — User Space', fill: '#f0f9ff', stroke: '#0284c7', dash: [12, 8], speed: 0.25 },
      { r: 122, label: 'Ring 2', fill: '#eef2ff', stroke: '#818cf8', dash: [6, 8], speed: -0.32 },
      { r: 86, label: 'Ring 1', fill: '#f5f3ff', stroke: '#a78bfa', dash: [5, 7], speed: 0.4 },
      { r: 54, label: 'Ring 0\nKernel', fill: warn ? '#fee2e2' : '#dcfce7', stroke: warn ? '#dc2626' : '#059669', dash: null, speed: 0 }
    ];

    rings.forEach((rg, idx) => {
      ctx.save();
      ctx.translate(cx, cy);
      if (rg.speed) ctx.rotate(s.t * rg.speed);
      ctx.fillStyle = rg.fill;
      ctx.strokeStyle = rg.stroke;
      ctx.lineWidth = idx === 0 || idx === 3 ? 3.2 : 2;
      if (rg.dash) ctx.setLineDash(rg.dash);
      ctx.beginPath();
      ctx.arc(0, 0, rg.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Core pulse
    drawPulseRing(ctx, cx, cy, 42, (s.t * 0.8) % 1, warn ? '#ef4444' : '#10b981');

    // Ring labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText('Ring 3 — מרחב משתמש (CPL=3)', cx, cy - 140);

    ctx.fillStyle = warn ? '#991b1b' : '#065f46';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('Ring 0', cx, cy - 9);
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText('KERNEL', cx, cy + 11);

    // Pulsing TRAP Gate on right edge of Ring 3 -> Ring 0 bridge
    const gateX = cx + 162;
    const gateY = cy;
    const gateScale = 1 + 0.06 * s.pulse;
    ctx.save();
    ctx.translate(gateX, gateY);
    ctx.scale(gateScale, gateScale);
    drawCard3D(ctx, -46, -28, 92, 56, 14, warn ? '#fee2e2' : '#fef3c7', warn ? '#fecaca' : '#fde68a', warn ? '#dc2626' : '#d97706', 3, 4);
    ctx.fillStyle = warn ? '#991b1b' : '#92400e';
    ctx.font = 'bold 13.5px monospace';
    ctx.fillText(warn ? 'BLOCKED!' : 'TRAP GATE', 0, -6);
    ctx.font = 'bold 11px monospace';
    ctx.fillText(warn ? 'SIGSEGV / GPF' : 'SYSCALL', 0, 13);
    ctx.restore();

    // Right status panel: Mode Bit & CPL
    const px = s.x + s.w - 144;
    drawCard3D(ctx, px, s.y + 52, 134, 86, 14, '#ffffff', '#e2e8f0', '#0ea5e9', 2, 4);
    ctx.fillStyle = '#475569'; ctx.font = 'bold 11.5px system-ui';
    ctx.fillText('אוגר PSW / CPL', px + 67, s.y + 74);
    ctx.fillStyle = warn ? '#dc2626' : '#059669'; ctx.font = 'bold 17px monospace';
    ctx.fillText(warn ? 'CPL=3 (DENY)' : (s.beatIdx >= 2 ? 'Mode = 0' : 'Mode = 1'), px + 67, s.y + 108);

    // Packet trajectory: blocked red laser OR smooth green kernel crossing
    const u = (s.t * 0.55) % 1;
    if (warn) {
      // Red laser barrier
      ctx.save();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5 + s.pulse * 3;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.moveTo(cx + 96, cy - 68);
      ctx.lineTo(cx + 96, cy + 68);
      ctx.stroke();
      ctx.restore();
      const bounceU = u < 0.5 ? u * 2 : (1 - u) * 2;
      drawCurvedPacket(ctx, px + 10, s.y + 225, cx + 190, cy + 60, cx + 115, cy, bounceU, '#dc2626', s.packetLabel || 'Illegal I/O');
    } else {
      drawCurvedPacket(ctx, px + 10, s.y + 225, cx + 170, cy - 95, cx + 22, cy, u, '#10b981', s.packetLabel || 'read()');
    }
  };

  // 2. cpu_pipeline_trap: 4-stage CPU pipeline, live Register Bank (PC/SP/PSW/CR3), IVT, User->Kernel Stack packet
  SCENE_RENDERERS.cpu_pipeline_trap = function (ctx, s) {
    const stages = ['IF (Fetch)', 'ID (Decode)', 'EX (Execute)', 'WB (Write)'];
    const stageCols = ['#e0f2fe', '#ede9fe', '#fef3c7', '#dcfce7'];
    const stageStrk = ['#0284c7', '#6366f1', '#d97706', '#059669'];
    const activeStage = Math.floor(s.t * 1.8) % 4;

    // Top 4-Stage CPU Pipeline
    const pw = 148;
    const gap = 22;
    const startX = s.x + 18;
    const py = s.y + 22;
    stages.forEach((st, i) => {
      const bx = startX + i * (pw + gap);
      const isAct = i === activeStage || isNodeActive(s.activeNodes, st.slice(0, 2));
      const lift = isAct ? -5 * s.pulse : 0;
      drawCard3D(ctx, bx, py + lift, pw, 56, 13, stageCols[i], '#cbd5e1', stageStrk[i], isAct ? 3.2 : 2, 4);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13.5px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st, bx + pw * 0.5, py + lift + 28);
      if (i < 3) {
        drawArrow(ctx, bx + pw + 3, py + 28, bx + pw + gap - 3, py + 28, '#64748b', 2.5, s.t * 28);
      }
    });

    // Bottom Left: Live Register Bank (PC / SP / PSW / CR3)
    const regX = s.x + 18;
    const regY = s.y + 114;
    drawCard3D(ctx, regX, regY, 198, 252, 16, '#f8fafc', '#e2e8f0', '#0284c7', 2.2, 5);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('בנק אוגרים חי (Registers)', regX + 99, regY + 24);
    const pcVal = `0x04${((0xA0 + s.beatIdx * 16 + Math.floor(s.t * 2) * 4) % 255).toString(16).toUpperCase().padStart(2, '0')}`;
    const regs = [
      { k: 'PC', v: pcVal, hl: s.beatIdx === 0 },
      { k: 'SP', v: s.beatIdx >= 2 ? '0xK_8FF0' : '0xU_7FF8', hl: s.beatIdx === 2 },
      { k: 'PSW', v: s.beatIdx >= 1 ? 'Mode=0 IE=0' : 'Mode=1 IE=1', hl: s.beatIdx === 1 },
      { k: 'CR3', v: '0x001A4000', hl: s.beatIdx >= 3 }
    ];
    regs.forEach((r, idx) => {
      const ry = regY + 46 + idx * 48;
      drawRoundedRect(ctx, regX + 12, ry, 174, 38, 9, r.hl ? '#fef3c7' : '#ffffff', r.hl ? '#d97706' : '#cbd5e1', r.hl ? 2.5 : 1.5);
      ctx.fillStyle = '#475569'; ctx.font = 'bold 12.5px monospace'; ctx.textAlign = 'left';
      ctx.fillText(r.k, regX + 22, ry + 19);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12.5px monospace'; ctx.textAlign = 'right';
      ctx.fillText(r.v, regX + 176, ry + 19);
    });

    // Bottom Center: IVT (Interrupt Vector Table)
    const ivtX = s.x + 244;
    const ivtY = s.y + 114;
    drawCard3D(ctx, ivtX, ivtY, 214, 252, 16, '#eef2ff', '#c7d2fe', '#4f46e5', 2.2, 5);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('טבלת וקטורי פסיקות (IVT)', ivtX + 107, ivtY + 24);
    const vecs = ['0x00: Divide Error', '0x0E: Page Fault', '0x20: Timer IRQ', '0x80: Syscall Trap'];
    const activeVec = s.alertMode ? 1 : (s.beatIdx % 4);
    vecs.forEach((vc, idx) => {
      const vy = ivtY + 46 + idx * 48;
      const act = idx === activeVec;
      drawRoundedRect(ctx, ivtX + 12, vy, 190, 38, 9, act ? (s.alertMode ? '#fee2e2' : '#dcfce7') : '#ffffff', act ? (s.alertMode ? '#dc2626' : '#059669') : '#c7d2fe', act ? 2.8 : 1.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(vc, ivtX + 107, vy + 19);
    });

    // Bottom Right: User Stack -> Kernel Stack
    const stX = s.x + 486;
    drawCard3D(ctx, stX, s.y + 114, 200, 108, 14, '#f0f9ff', '#bae6fd', '#0284c7', 2.2, 4);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 13.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('User Stack', stX + 100, s.y + 138);
    ctx.fillStyle = '#334155'; ctx.font = '12px monospace';
    ctx.fillText('[locals] [ret addr]', stX + 100, s.y + 178);

    drawCard3D(ctx, stX, s.y + 258, 200, 108, 14, '#dcfce7', '#bbf7d0', '#059669', 2.5, 4);
    ctx.fillStyle = '#065f46'; ctx.font = 'bold 13.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('Kernel Stack', stX + 100, s.y + 282);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
    ctx.fillText('Saved PC + PSW ✓', stX + 100, s.y + 322);

    // Flying Interrupt Packet from User Stack -> IVT -> Kernel Stack
    drawCurvedPacket(ctx, stX + 20, s.y + 168, ivtX + 190, s.y + 240, stX + 20, s.y + 312, (s.t * 0.52) % 1, s.alertMode ? '#dc2626' : '#e11d48', s.packetLabel || 'IRQ Trap');
  };

  // 3. process_lifecycle: 5 rounded state nodes (New, Ready, Running, Blocked, Terminated) + hopping P1/P2/P3 + Context Switch
  SCENE_RENDERERS.process_lifecycle = function (ctx, s) {
    const nodes = [
      { id: 'new', label: 'New\nחדש', x: s.x + 86, y: s.y + 102, fill: '#f1f5f9', stroke: '#64748b' },
      { id: 'ready', label: 'Ready\nמוכן', x: s.x + 266, y: s.y + 102, fill: '#e0f2fe', stroke: '#0284c7' },
      { id: 'running', label: 'Running\nרץ ב-CPU', x: s.x + 462, y: s.y + 102, fill: '#dcfce7', stroke: '#059669' },
      { id: 'blocked', label: 'Blocked\nממתין I/O', x: s.x + 364, y: s.y + 288, fill: '#fef3c7', stroke: '#d97706' },
      { id: 'terminated', label: 'Terminated\nהסתיים', x: s.x + 622, y: s.y + 196, fill: '#ede9fe', stroke: '#7c3aed' }
    ];

    // Transition arrows
    const edges = [
      [0, 1, '#0284c7'],
      [1, 2, '#059669'],
      [2, 1, '#0ea5e9'],
      [2, 3, '#d97706'],
      [3, 1, '#0284c7'],
      [2, 4, '#7c3aed']
    ];
    edges.forEach(([a, b, col], idx) => {
      const n1 = nodes[a], n2 = nodes[b];
      const offY = idx === 2 ? -18 : idx === 1 ? 14 : 0;
      const dx = n2.x - n1.x, dy = n2.y - n1.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist, uy = dy / dist;
      drawArrow(ctx, n1.x + ux * 58, n1.y + uy * 34 + offY, n2.x - ux * 58, n2.y - uy * 34 + offY, col, 2.8, s.t * 30);
    });

    // Draw 5 State Nodes
    nodes.forEach((n) => {
      const act = isNodeActive(s.activeNodes, n.id) || (s.highlightZone === n.id);
      const lift = act ? -5 * s.pulse : 0;
      drawCard3D(ctx, n.x - 58, n.y - 34 + lift, 116, 68, 18, n.fill, '#cbd5e1', n.stroke, act ? 3.5 : 2.2, 5);
      const lines = n.label.split('\n');
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px monospace';
      ctx.fillText(lines[0], n.x, n.y - 8 + lift);
      ctx.fillStyle = '#475569'; ctx.font = 'bold 12px system-ui';
      ctx.fillText(lines[1], n.x, n.y + 13 + lift);
    });

    // Hopping Processes P1, P2, P3
    const paths = [
      { name: 'P1', color: '#0ea5e9', seq: [0, 1, 2, 3, 1, 2, 4] },
      { name: 'P2', color: '#8b5cf6', seq: [1, 2, 1, 2, 3, 1, 2] },
      { name: 'P3', color: '#f97316', seq: [3, 1, 1, 2, 1, 3, 1] }
    ];
    const hopProg = easeInOut((s.t * 0.65) % 1);
    paths.forEach((pr, idx) => {
      const step = (s.beatIdx + idx) % (pr.seq.length - 1);
      const from = nodes[pr.seq[step]];
      const to = nodes[pr.seq[step + 1]];
      const px = lerp(from.x, to.x, hopProg) + (idx - 1) * 16;
      const py = lerp(from.y, to.y, hopProg) - Math.sin(hopProg * Math.PI) * 28 - 44;
      ctx.fillStyle = pr.color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(px, py, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(pr.name, px, py);
    });

    // Context Switch Indicator Card
    const csX = s.x + 28, csY = s.y + 244;
    drawCard3D(ctx, csX, csY, 212, 114, 16, '#ffffff', '#e2e8f0', '#6366f1', 2.2, 4);
    ctx.fillStyle = '#4f46e5'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('Context Switch (PCB)', csX + 106, csY + 24);
    ctx.fillStyle = '#334155'; ctx.font = '12px monospace';
    ctx.fillText('Save P1 → Load P2', csX + 106, csY + 54);
    drawRoundedRect(ctx, csX + 18, csY + 76, 176, 18, 9, '#e2e8f0', null, 0);
    drawRoundedRect(ctx, csX + 18, csY + 76, 176 * hopProg, 18, 9, '#6366f1', null, 0);
  };

  // 4. threads_scheduler: 4-lane Gantt chart with moving time cursor, priority queues, real-time quantum blocks, ULT->KLT arrows
  SCENE_RENDERERS.threads_scheduler = function (ctx, s) {
    // Left-Top: 4-Lane Gantt Chart
    const gx = s.x + 18, gy = s.y + 18, gw = 468, gh = 248;
    drawCard3D(ctx, gx, gy, gw, gh, 16, '#ffffff', '#e2e8f0', '#cbd5e1', 2, 4);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('תרשים Gantt רב-נתיבי (4 תהליכונים + קוונטים)', gx + gw * 0.5, gy + 22);

    const lanes = [
      { name: 'T1', col: '#0ea5e9', blocks: [[0, 72], [188, 66], [312, 54]] },
      { name: 'T2', col: '#6366f1', blocks: [[72, 64], [254, 58]] },
      { name: 'T3', col: '#10b981', blocks: [[136, 52], [366, 42]] },
      { name: 'T4', col: '#f59e0b', blocks: [[102, 34], [290, 22]] }
    ];
    const chartLeft = gx + 54;
    const chartW = gw - 70;
    const cursorOff = ((s.t * 78) % chartW);
    const cursorX = chartLeft + cursorOff;

    lanes.forEach((ln, idx) => {
      const ly = gy + 44 + idx * 48;
      drawRoundedRect(ctx, gx + 12, ly, gw - 24, 38, 10, '#f8fafc', '#e2e8f0', 1.4);
      ctx.fillStyle = '#334155'; ctx.font = 'bold 13px monospace'; ctx.textAlign = 'center';
      ctx.fillText(ln.name, gx + 32, ly + 19);
      ln.blocks.forEach(([bx, bw]) => {
        const wDraw = clamp(cursorOff - bx, 0, bw);
        if (wDraw > 2) {
          drawRoundedRect(ctx, chartLeft + bx, ly + 5, wDraw, 28, 7, ln.col, '#0f172a', 1.3);
          if (wDraw > 26) {
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10.5px monospace';
            ctx.fillText('q', chartLeft + bx + wDraw * 0.5, ly + 19);
          }
        }
      });
    });

    // Moving time cursor
    ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(cursorX, gy + 38); ctx.lineTo(cursorX, gy + gh - 12); ctx.stroke();
    drawRoundedRect(ctx, cursorX - 24, gy + gh - 24, 48, 18, 6, '#e11d48', null, 0);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px monospace';
    ctx.fillText(`t=${Math.floor(cursorOff / 10)}ms`, cursorX, gy + gh - 15);

    // Right: Priority Queues
    const pqX = gx + gw + 16, pqY = gy, pqW = 188, pqH = 248;
    drawCard3D(ctx, pqX, pqY, pqW, pqH, 16, '#f8fafc', '#e2e8f0', '#6366f1', 2, 4);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('תורי עדיפויות (MLFQ)', pqX + pqW * 0.5, pqY + 24);
    ['Q0 (גבוהה • q=4ms)', 'Q1 (בינונית • q=8ms)', 'Q2 (נמוכה • FCFS)'].forEach((ql, idx) => {
      const qy = pqY + 48 + idx * 62;
      const act = (s.beatIdx % 3) === idx;
      drawRoundedRect(ctx, pqX + 12, qy, pqW - 24, 48, 11, act ? '#eef2ff' : '#ffffff', act ? '#4f46e5' : '#cbd5e1', act ? 2.5 : 1.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11.5px system-ui';
      ctx.fillText(ql, pqX + pqW * 0.5, qy + 16);
      // mini queue items
      for (let k = 0; k < 3; k++) {
        drawRoundedRect(ctx, pqX + 24 + k * 46, qy + 27, 36, 15, 5, ['#0ea5e9', '#6366f1', '#10b981'][(idx + k) % 3], null, 0);
      }
    });

    // Bottom: ULT -> KLT Mapping bar
    const my = gy + gh + 18;
    drawCard3D(ctx, gx, my, gw + pqW + 16, 102, 16, '#f0f9ff', '#bae6fd', '#0284c7', 2, 4);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'right';
    ctx.fillText('מיפוי ULT → KLT (M:N)', gx + gw + pqW - 4, my + 22);
    for (let i = 0; i < 4; i++) {
      const ux = gx + 70 + i * 118;
      drawRoundedRect(ctx, ux - 36, my + 14, 72, 26, 8, '#ffffff', '#0ea5e9', 2);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`ULT ${i + 1}`, ux, my + 27);
      const targetK = Math.min(2, Math.floor(i * 0.75));
      const kx = gx + 128 + targetK * 175;
      drawArrow(ctx, ux, my + 42, kx, my + 66, '#0284c7', 2.2, s.t * 25);
    }
    for (let k = 0; k < 3; k++) {
      const kx = gx + 128 + k * 175;
      drawRoundedRect(ctx, kx - 48, my + 68, 96, 24, 8, '#dcfce7', '#059669', 2);
      ctx.fillStyle = '#065f46'; ctx.font = 'bold 11.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`KLT Core ${k}`, kx, my + 80);
    }
  };

  // 5. sync_mutex_sem: Critical Section vault with mechanical lock, Ring Buffer, live Semaphore counter, Race Condition alert
  SCENE_RENDERERS.sync_mutex_sem = function (ctx, s) {
    const race = !!s.alertMode || s.beatIdx === 0;
    const vx = s.x + 22, vy = s.y + 34, vw = 310, vh = 326;

    // Left: Critical Section Vault + Mechanical Lock Gate
    drawCard3D(ctx, vx, vy, vw, vh, 20, race ? '#fef2f2' : '#f0fdf4', race ? '#fecaca' : '#bbf7d0', race ? '#dc2626' : '#059669', 3, 6);
    ctx.fillStyle = race ? '#991b1b' : '#065f46';
    ctx.font = 'bold 15.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(race ? 'התנגשות! Race Condition' : 'קטע קריטי מוגן (Critical Section)', vx + vw * 0.5, vy + 28);

    // Mechanical rotating lock shackle
    const lockX = vx + vw * 0.5, lockY = vy + 106;
    const shackleLift = race ? 14 : 0;
    ctx.strokeStyle = race ? '#dc2626' : '#059669';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(lockX, lockY - 16 - shackleLift, 18, Math.PI, 0);
    ctx.stroke();
    drawRoundedRect(ctx, lockX - 28, lockY - 16, 56, 44, 10, race ? '#ef4444' : '#10b981', '#0f172a', 2.2);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px monospace';
    ctx.fillText(race ? 'OPEN!' : 'LOCK', lockX, lockY + 6);

    // Two threads T1, T2 approaching vault
    const t1x = vx + 58 + (race ? Math.abs(Math.sin(s.t * 3.5)) * 75 : (s.beatIdx % 2 === 1 ? 82 : 10));
    const t2x = vx + vw - 58 - (race ? Math.abs(Math.sin(s.t * 3.5)) * 75 : (s.beatIdx % 2 === 0 ? 82 : 10));
    const ty = vy + 206;
    ctx.fillStyle = '#0ea5e9'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(t1x, ty, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 13px monospace'; ctx.fillText('T1', t1x, ty);

    ctx.fillStyle = '#6366f1';
    ctx.beginPath(); ctx.arc(t2x, ty, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.fillText('T2', t2x, ty);

    if (race) {
      drawPulseRing(ctx, lockX, ty, 46, (s.t * 1.4) % 1, '#ef4444');
    }

    // Live Semaphore Counter
    const semVal = race ? -1 : (s.beatIdx % 2 === 1 ? 0 : 1);
    drawCard3D(ctx, vx + 36, vy + 256, vw - 72, 48, 12, '#ffffff', '#e2e8f0', '#0284c7', 2, 3);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px monospace';
    ctx.fillText(`Semaphore S = ${semVal}  (${semVal > 0 ? 'FREE' : 'WAIT'})`, vx + vw * 0.5, vy + 280);

    // Right: Circular Ring Buffer (Producer / Consumer)
    const rcx = s.x + 528, rcy = s.y + 196, rad = 114;
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('חוצץ מעגלי (Ring Buffer)', rcx, s.y + 42);

    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.arc(rcx, rcy, rad, 0, Math.PI * 2); ctx.stroke();

    const fillCount = 2 + (Math.floor(s.t * 1.2) % 5);
    const headIdx = Math.floor(s.t * 0.8) % 8;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
      const sx = rcx + Math.cos(a) * rad;
      const sy = rcy + Math.sin(a) * rad;
      const occupied = ((i - headIdx + 8) % 8) < fillCount;
      ctx.fillStyle = occupied ? '#0ea5e9' : '#f8fafc';
      ctx.strokeStyle = occupied ? '#0369a1' : '#94a3b8';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(sx, sy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = occupied ? '#ffffff' : '#64748b';
      ctx.font = 'bold 11.5px monospace';
      ctx.fillText(occupied ? `D${i}` : `${i}`, sx, sy);
    }

    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px monospace';
    ctx.fillText(`full=${fillCount}`, rcx, rcy - 12);
    ctx.fillStyle = '#059669';
    ctx.fillText(`empty=${8 - fillCount}`, rcx, rcy + 12);
  };

  // 6. memory_mmu_tlb: Virtual Address (VPN|Offset), glowing TLB HIT/MISS, Page Table tree, RAM physical frames with laser beam
  SCENE_RENDERERS.memory_mmu_tlb = function (ctx, s) {
    const isHit = !s.alertMode && (s.beatIdx !== 2);

    // Top: Virtual Address Split (VPN | Offset)
    const vx = s.x + 28, vy = s.y + 20;
    drawCard3D(ctx, vx, vy, 230, 62, 14, '#e0f2fe', '#bae6fd', '#0284c7', 2.4, 4);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('כתובת וירטואלית (Virtual Address)', vx + 115, vy + 18);
    drawRoundedRect(ctx, vx + 14, vy + 30, 100, 24, 6, '#ffffff', '#0284c7', 1.6);
    drawRoundedRect(ctx, vx + 120, vy + 30, 96, 24, 6, '#f8fafc', '#64748b', 1.6);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
    ctx.fillText('VPN: 0x05', vx + 64, vy + 42);
    ctx.fillText('Off: 0x1A2', vx + 168, vy + 42);

    // Center-Top: TLB Cache with HIT/MISS flash
    const tx = s.x + 284, ty = s.y + 20;
    const tlbFill = isHit ? '#dcfce7' : '#fee2e2';
    const tlbStroke = isHit ? '#059669' : '#dc2626';
    drawCard3D(ctx, tx, ty, 206, 134, 15, tlbFill, isHit ? '#bbf7d0' : '#fecaca', tlbStroke, 2.8, 5);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px system-ui';
    ctx.fillText('מטמון TLB (אסוציאטיבי)', tx + 103, ty + 24);
    ['0x02 → Frame 0x09', '0x05 → Frame 0x1C', '0x0B → Frame 0x04'].forEach((row, idx) => {
      const ry = ty + 44 + idx * 27;
      const hl = idx === 1;
      drawRoundedRect(ctx, tx + 12, ry, 182, 22, 6, hl ? '#ffffff' : 'rgba(255,255,255,0.6)', hl ? tlbStroke : '#cbd5e1', hl ? 2 : 1);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11.5px monospace';
      ctx.fillText(row, tx + 103, ry + 11);
    });
    // HIT/MISS pill
    drawRoundedRect(ctx, tx + 52, ty - 12, 102, 22, 11, tlbStroke, '#ffffff', 1.5);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11.5px monospace';
    ctx.fillText(isHit ? 'TLB HIT ⚡' : 'TLB MISS !', tx + 103, ty - 1);

    // Bottom-Center: Multi-level Page Table Tree
    const ptx = s.x + 178, pty = s.y + 204;
    drawCard3D(ctx, ptx, pty, 312, 162, 16, '#eef2ff', '#c7d2fe', '#4f46e5', 2.2, 5);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 14px system-ui';
    ctx.fillText('עץ טבלאות דפים (Page Table in RAM)', ptx + 156, pty + 24);
    drawRoundedRect(ctx, ptx + 18, pty + 46, 116, 98, 10, '#ffffff', '#6366f1', 1.8);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11.5px monospace';
    ctx.fillText('L1 Directory', ptx + 76, pty + 64);
    ctx.fillText('[0] → 0x400', ptx + 76, pty + 92);
    ctx.fillStyle = '#4f46e5';
    ctx.fillText('[1] → 0x800*', ptx + 76, pty + 118);

    drawRoundedRect(ctx, ptx + 174, pty + 46, 120, 98, 10, '#ffffff', '#6366f1', 1.8);
    ctx.fillStyle = '#0f172a';
    ctx.fillText('L2 Page Table', ptx + 234, pty + 64);
    ctx.fillStyle = '#059669';
    ctx.fillText('PFN: 0x1C', ptx + 234, pty + 92);
    ctx.fillStyle = '#475569';
    ctx.fillText('P=1 R=1 M=0', ptx + 234, pty + 118);
    drawArrow(ctx, ptx + 136, pty + 116, ptx + 172, pty + 92, '#4f46e5', 2.4, s.t * 25);

    // Right: Physical RAM Frames
    const rx = s.x + 528, ry = s.y + 42;
    drawCard3D(ctx, rx, ry, 158, 322, 16, '#f0fdf4', '#bbf7d0', '#059669', 2.4, 5);
    ctx.fillStyle = '#065f46'; ctx.font = 'bold 14px system-ui';
    ctx.fillText('זיכרון פיזי (RAM)', rx + 79, ry + 24);
    ['Frame 0x04', 'Frame 0x09', 'Frame 0x1C ★', 'Frame 0x22', 'Frame 0x3F'].forEach((fr, idx) => {
      const fy = ry + 48 + idx * 52;
      const target = idx === 2;
      drawRoundedRect(ctx, rx + 14, fy, 130, 40, 9, target ? '#dcfce7' : '#ffffff', target ? '#059669' : '#cbd5e1', target ? 2.8 : 1.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
      ctx.fillText(fr, rx + 79, fy + 20);
    });

    // Connecting laser beam packet
    const u = (s.t * 0.58) % 1;
    if (isHit) {
      drawCurvedPacket(ctx, tx + 206, ty + 82, rx - 10, ry + 110, rx + 14, ry + 172, u, '#10b981', s.packetLabel || '0x1C|1A2');
    } else {
      drawCurvedPacket(ctx, vx + 64, vy + 62, ptx + 40, pty + 40, ptx + 234, pty + 92, u, '#f59e0b', 'Walk');
      drawCurvedPacket(ctx, ptx + 294, pty + 92, rx - 15, ry + 230, rx + 14, ry + 172, (u + 0.45) % 1, '#6366f1', '0x1C');
    }
  };

  // 7. page_replacement: 5 physical RAM frames + rotating Clock dial with R-bit pointer + incoming page tape + Page Fault/Eviction flash
  SCENE_RENDERERS.page_replacement = function (ctx, s) {
    // Top: Incoming Page Reference Tape
    const tapeX = s.x + 24, tapeY = s.y + 16, tapeW = 656, tapeH = 58;
    drawCard3D(ctx, tapeX, tapeY, tapeW, tapeH, 14, '#f8fafc', '#e2e8f0', '#cbd5e1', 1.8, 3);
    ctx.fillStyle = '#475569'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'right';
    ctx.fillText('סרט דפים נכנסים:', tapeX + tapeW - 14, tapeY + 29);
    const refs = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3];
    const curRef = (s.beatIdx + Math.floor(s.t * 0.7)) % refs.length;
    refs.forEach((pg, i) => {
      const bx = tapeX + 18 + i * 51;
      const isCur = i === curRef;
      drawRoundedRect(ctx, bx, tapeY + 11, 40, 36, 9, isCur ? '#0ea5e9' : '#ffffff', isCur ? '#0369a1' : '#cbd5e1', isCur ? 2.5 : 1.4);
      ctx.fillStyle = isCur ? '#ffffff' : '#0f172a';
      ctx.font = 'bold 15px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`P${pg}`, bx + 20, tapeY + 29);
    });

    // Left: 5 Physical RAM Frames Stack
    const fx = s.x + 24, fy = s.y + 96;
    drawCard3D(ctx, fx, fy, 246, 280, 16, '#ffffff', '#e2e8f0', '#0284c7', 2.2, 5);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('5 מסגרות RAM פיזיות', fx + 123, fy + 24);
    const victimIdx = (s.beatIdx + 2) % 5;
    const isFault = !!s.alertMode || (Math.sin(s.t * 2.5) > 0.35);
    for (let i = 0; i < 5; i++) {
      const ry = fy + 44 + i * 45;
      const isVic = i === victimIdx && isFault;
      drawRoundedRect(ctx, fx + 14, ry, 218, 36, 9, isVic ? '#fee2e2' : '#f0f9ff', isVic ? '#dc2626' : '#0ea5e9', isVic ? 2.8 : 1.6);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12.5px monospace'; ctx.textAlign = 'left';
      ctx.fillText(`Frame ${i}: Page ${[7, 0, 1, 2, 3][i]}`, fx + 24, ry + 18);
      ctx.fillStyle = isVic ? '#dc2626' : '#059669'; ctx.textAlign = 'right';
      ctx.fillText(isVic ? 'EVICT!' : `R=${i % 2}`, fx + 222, ry + 18);
    }

    // Right: Rotating Clock Algorithm Circular Dial
    const cx = s.x + 492, cy = s.y + 236, rad = 114;
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();

    const handAng = (s.t * 1.05) % (Math.PI * 2);
    drawArrow(ctx, cx, cy, cx + Math.cos(handAng) * (rad - 30), cy + Math.sin(handAng) * (rad - 30), '#f59e0b', 5);
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(a) * rad;
      const ny = cy + Math.sin(a) * rad;
      const isV = i === victimIdx;
      const rBit = isV ? 0 : (i % 2);
      ctx.fillStyle = isV && isFault ? '#fee2e2' : rBit ? '#dcfce7' : '#e0f2fe';
      ctx.strokeStyle = isV && isFault ? '#dc2626' : rBit ? '#059669' : '#0284c7';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(nx, ny, 27, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`F${i}`, nx, ny - 7);
      ctx.fillStyle = rBit ? '#065f46' : '#dc2626';
      ctx.fillText(`R=${rBit}`, nx, ny + 9);
    }

    if (isFault) {
      drawRoundedRect(ctx, cx - 76, cy + 126, 152, 26, 13, '#dc2626', '#ffffff', 1.8);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
      ctx.fillText('PAGE FAULT → EVICT', cx, cy + 139);
    }
  };

  // 8. filesystem_inode: Detailed I-Node block (Direct/Single/Double/Triple), elastic Bezier pointers to data blocks, directory tree
  SCENE_RENDERERS.filesystem_inode = function (ctx, s) {
    // Left: Directory Tree Graph
    const tx = s.x + 18, ty = s.y + 22;
    drawCard3D(ctx, tx, ty, 162, 344, 16, '#f8fafc', '#e2e8f0', '#64748b', 2, 4);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('עץ תיקיות (VFS)', tx + 81, ty + 24);
    const tree = [
      { label: '/ (root)', y: 74, col: '#e0f2fe', strk: '#0284c7' },
      { label: 'home/', y: 146, col: '#eef2ff', strk: '#6366f1' },
      { label: 'openu/', y: 218, col: '#fef3c7', strk: '#d97706' },
      { label: 'notes.pdf', y: 290, col: '#dcfce7', strk: '#059669' }
    ];
    tree.forEach((nd, idx) => {
      const ny = ty + nd.y;
      if (idx > 0) drawArrow(ctx, tx + 81, ty + tree[idx - 1].y + 18, tx + 81, ny - 18, '#64748b', 2, s.t * 20);
      drawRoundedRect(ctx, tx + 18, ny - 18, 126, 36, 10, nd.col, nd.strk, idx === 3 ? 2.8 : 1.8);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
      ctx.fillText(nd.label, tx + 81, ny);
    });

    // Center: Detailed I-Node #402
    const ix = s.x + 208, iy = s.y + 22;
    drawCard3D(ctx, ix, iy, 212, 344, 16, '#f0f9ff', '#bae6fd', '#0284c7', 2.5, 5);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 14.5px monospace'; ctx.textAlign = 'center';
    ctx.fillText('I-Node #402', ix + 106, iy + 26);
    ctx.fillStyle = '#475569'; ctx.font = '11px monospace';
    ctx.fillText('mode: rw-r--r-- | size: 48KB', ix + 106, iy + 48);

    const ptrs = [
      { label: 'Direct[0..11]', col: '#dcfce7', strk: '#059669' },
      { label: 'Single Indirect →', col: '#fef3c7', strk: '#d97706' },
      { label: 'Double Indirect →→', col: '#ede9fe', strk: '#7c3aed' },
      { label: 'Triple Indirect →→→', col: '#fee2e2', strk: '#e11d48' }
    ];
    ptrs.forEach((pt, idx) => {
      const py = iy + 72 + idx * 64;
      const act = (s.beatIdx % 4) === idx;
      drawRoundedRect(ctx, ix + 14, py, 184, 46, 10, act ? pt.col : '#ffffff', pt.strk, act ? 3 : 1.8);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12.5px monospace';
      ctx.fillText(pt.label, ix + 106, py + 23);

      // Elastic Bezier pointer stretching to Data Blocks on right
      const bx = s.x + 516;
      const by = s.y + 58 + idx * 80;
      const bend = Math.sin(s.t * 3 + idx) * 14;
      drawCurvedPacket(ctx, ix + 198, py + 23, ix + 258, (py + by) * 0.5 + bend, bx, by + 24, (s.t * 0.45 + idx * 0.22) % 1, pt.strk, act ? 'ptr' : '');

      drawCard3D(ctx, bx, by, 166, 48, 11, pt.col, '#cbd5e1', pt.strk, act ? 3 : 2, 4);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
      ctx.fillText(idx === 0 ? 'Data Block #104' : `Index L${idx} → Data`, bx + 83, by + 24);
    });
  };

  // 9. disk_io_raid: Physically spinning magnetic disk platter with moving Seek arm + 4 RAID drives with XOR parity pulses & rebuild
  SCENE_RENDERERS.disk_io_raid = function (ctx, s) {
    const cx = s.x + 158, cy = s.y + 196;

    // Physically spinning platter
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(s.t * 2.1);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 124, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Sector lines rotating
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx.strokeStyle = k === 0 ? '#0ea5e9' : '#e2e8f0';
      ctx.lineWidth = k === 0 ? 3 : 1.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 124, Math.sin(a) * 124); ctx.stroke();
    }
    // Highlighted sector wedge
    ctx.fillStyle = 'rgba(14, 165, 233, 0.22)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 96, 0, Math.PI * 0.25); ctx.closePath(); ctx.fill();
    ctx.restore();

    // Concentric cylinder tracks
    [116, 90, 64, 38].forEach((r, idx) => {
      ctx.strokeStyle = idx === 1 ? '#0ea5e9' : '#cbd5e1';
      ctx.lineWidth = idx === 1 ? 3 : 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();

    // Articulated Seek Arm moving across cylinders
    const pivotX = cx + 132, pivotY = cy + 124;
    const armAng = -2.28 + Math.sin(s.t * 2.2) * 0.34;
    const tipX = pivotX + Math.cos(armAng) * 145;
    const tipY = pivotY + Math.sin(armAng) * 145;
    ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(tipX, tipY); ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(pivotX, pivotY, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(tipX, tipY, 6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('פלטת דיסק + זרוע Seek', cx, s.y + 356);

    // Right: 4 RAID-5 Drives with XOR Parity Pulses & Fault Rebuild
    const failed = !!s.alertMode || s.beatIdx >= 2;
    const rx0 = s.x + 332;
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(failed ? 'שחזור RAID-5 באמצעות XOR ⚡' : 'מערך 4 כונני RAID-5 + Parity', rx0 + 174, s.y + 38);

    const drives = [
      { id: 'D0', bits: '1011', col: '#e0f2fe', strk: '#0284c7' },
      { id: 'D1', bits: '0110', col: '#eef2ff', strk: '#4f46e5' },
      { id: 'D2', bits: failed ? 'FAIL!' : '1101', col: failed ? '#fee2e2' : '#dcfce7', strk: failed ? '#dc2626' : '#059669' },
      { id: 'P (XOR)', bits: '0000', col: '#fef3c7', strk: '#d97706' }
    ];
    drives.forEach((dr, i) => {
      const dx = rx0 + i * 88;
      drawCard3D(ctx, dx, s.y + 66, 76, 224, 14, dr.col, '#cbd5e1', dr.strk, failed && i === 2 ? 3.2 : 2.2, 5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px monospace';
      ctx.fillText(dr.id, dx + 38, s.y + 92);
      for (let b = 0; b < 3; b++) {
        drawRoundedRect(ctx, dx + 10, s.y + 114 + b * 50, 56, 36, 8, '#ffffff', dr.strk, 1.5);
        ctx.fillStyle = failed && i === 2 ? '#dc2626' : '#0f172a';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(b === 1 ? dr.bits : `Blk ${b}`, dx + 38, s.y + 132 + b * 50);
      }
    });

    // Glowing XOR parity pulse flying to/from degraded drive
    drawCurvedPacket(ctx, rx0 + 38, s.y + 312, rx0 + 174, s.y + 368, rx0 + 214, s.y + 294, (s.t * 0.6) % 1, failed ? '#dc2626' : '#f59e0b', s.packetLabel || 'XOR');
    drawCurvedPacket(ctx, rx0 + 302, s.y + 312, rx0 + 258, s.y + 362, rx0 + 214, s.y + 294, ((s.t * 0.6) + 0.35) % 1, '#10b981', 'Rebuild');
  };

  // 10. io_dma_interrupts: Triangle CPU — DMA Controller — Disk/RAM with high-speed DMA Bus block stream + IRQ signal to CPU
  SCENE_RENDERERS.io_dma_interrupts = function (ctx, s) {
    const cpu = { x: s.x + 352, y: s.y + 72 };
    const dma = { x: s.x + 150, y: s.y + 296 };
    const ram = { x: s.x + 554, y: s.y + 296 };

    // Top: CPU
    drawCard3D(ctx, cpu.x - 118, cpu.y - 42, 236, 84, 16, '#eef2ff', '#c7d2fe', '#4f46e5', 2.8, 5);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'center';
    ctx.fillText('CPU (מעבד ראשי)', cpu.x, cpu.y - 12);
    ctx.fillStyle = '#059669'; ctx.font = 'bold 12.5px system-ui';
    ctx.fillText(s.beatIdx >= 2 ? 'פנוי להריץ תהליך P2 ✓' : 'מגדיר רגיסטרים ל-DMA', cpu.x, cpu.y + 16);

    // Bottom-Left: DMA Controller
    drawCard3D(ctx, dma.x - 112, dma.y - 48, 224, 96, 16, '#fef3c7', '#fde68a', '#d97706', 2.8, 5);
    ctx.fillStyle = '#92400e'; ctx.font = 'bold 15px monospace';
    ctx.fillText('DMA Controller', dma.x, dma.y - 18);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
    const countLeft = Math.max(0, 4096 - Math.floor(((s.t * 900) % 4096)));
    ctx.fillText(`Addr: 0x4000 | Cnt: ${countLeft}B`, dma.x, dma.y + 14);

    // Bottom-Right: Disk / RAM
    drawCard3D(ctx, ram.x - 112, ram.y - 48, 224, 96, 16, '#dcfce7', '#bbf7d0', '#059669', 2.8, 5);
    ctx.fillStyle = '#065f46'; ctx.font = 'bold 15px monospace';
    ctx.fillText('RAM ↔ Disk Controller', ram.x, ram.y - 18);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
    ctx.fillText('Direct Burst Transfer', ram.x, ram.y + 14);

    // High-speed DMA Bus (Direct block stream between DMA & RAM)
    drawArrow(ctx, dma.x + 114, dma.y, ram.x - 114, ram.y, '#059669', 4, s.t * 60);
    for (let b = 0; b < 3; b++) {
      const u = ((s.t * 0.85) + b * 0.33) % 1;
      const bx = lerp(dma.x + 120, ram.x - 120, u);
      drawRoundedRect(ctx, bx - 18, dma.y - 26, 36, 20, 6, '#10b981', '#065f46', 1.5);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px monospace';
      ctx.fillText(`B${b + 1}`, bx, dma.y - 16);
    }
    ctx.fillStyle = '#065f46'; ctx.font = 'bold 12px system-ui';
    ctx.fillText('DMA Bus (העברה ישירה ללא התערבות CPU)', s.x + 352, dma.y + 28);

    // Setup arrow CPU -> DMA
    drawCurvedPacket(ctx, cpu.x - 90, cpu.y + 42, s.x + 140, s.y + 145, dma.x - 10, dma.y - 48, (s.t * 0.45) % 1, '#4f46e5', 'CMD');

    // IRQ Interrupt signal flying DMA -> CPU upon completion
    drawCurvedPacket(ctx, dma.x + 56, dma.y - 48, s.x + 352, s.y + 184, cpu.x, cpu.y + 42, ((s.t * 0.6) + 0.5) % 1, '#e11d48', s.packetLabel || 'IRQ Done!');
  };

  // 11. deadlock_banker: Resource Allocation Graph (circular P, square R with dots) + red cycle OR green safe sequence + Need<=Work table
  SCENE_RENDERERS.deadlock_banker = function (ctx, s) {
    const safe = !s.alertMode && s.beatIdx >= 2;
    const edgeCol = safe ? '#059669' : '#dc2626';

    // Left: Resource Allocation Graph (RAG)
    const p1 = { x: s.x + 106, y: s.y + 108 };
    const r1 = { x: s.x + 286, y: s.y + 108 };
    const p2 = { x: s.x + 286, y: s.y + 286 };
    const r2 = { x: s.x + 106, y: s.y + 286 };

    // Edges
    drawArrow(ctx, p1.x + 34, p1.y, r1.x - 38, r1.y, edgeCol, 3.2, s.t * 32);
    drawArrow(ctx, r1.x, r1.y + 38, p2.x, p2.y - 34, edgeCol, 3.2, s.t * 32);
    drawArrow(ctx, p2.x - 34, p2.y, r2.x + 38, r2.y, edgeCol, 3.2, s.t * 32);
    if (!safe) {
      drawArrow(ctx, r2.x, r2.y - 38, p1.x, p1.y + 34, edgeCol, 3.2, s.t * 32);
      drawPulseRing(ctx, s.x + 196, s.y + 197, 88, (s.t * 0.9) % 1, '#ef4444');
    }

    // Processes (circles)
    [p1, p2].forEach((pt, idx) => {
      ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`P${idx + 1}`, pt.x, pt.y);
    });

    // Resources (squares with instance dots)
    [r1, r2].forEach((rt, idx) => {
      drawCard3D(ctx, rt.x - 34, rt.y - 34, 68, 68, 12, '#fef3c7', '#fde68a', '#d97706', 2.8, 4);
      ctx.fillStyle = '#92400e'; ctx.font = 'bold 14px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`R${idx + 1}`, rt.x, rt.y - 11);
      // instance dots
      for (let d = 0; d < (safe ? 2 : 1); d++) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(rt.x + (safe ? (d === 0 ? -10 : 10) : 0), rt.y + 12, 5.5, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Status pill under RAG
    drawRoundedRect(ctx, s.x + 74, s.y + 338, 244, 30, 15, safe ? '#dcfce7' : '#fee2e2', edgeCol, 2);
    ctx.fillStyle = safe ? '#065f46' : '#991b1b'; ctx.font = 'bold 12.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(safe ? 'רצף בטוח: <P2, P1, P3> ✓' : 'מעגל קיפאון זוהה! (Deadlock)', s.x + 196, s.y + 353);

    // Right: Live Banker's Algorithm Table (Need <= Work)
    const tx = s.x + 368, ty = s.y + 42, tw = 318, th = 318;
    drawCard3D(ctx, tx, ty, tw, th, 16, '#ffffff', '#e2e8f0', '#6366f1', 2.2, 5);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 14.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText("טבלת הבנקאי (Need ≤ Work)", tx + tw * 0.5, ty + 26);

    const rows = [
      { p: 'P1', alloc: '0 1 0', need: '7 4 3', ok: safe && s.beatIdx >= 3 },
      { p: 'P2', alloc: '2 0 0', need: '1 2 2', ok: safe },
      { p: 'P3', alloc: '3 0 2', need: '6 0 0', ok: safe && s.beatIdx >= 4 }
    ];
    // Header
    drawRoundedRect(ctx, tx + 14, ty + 48, tw - 28, 30, 8, '#eef2ff', null, 0);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 11.5px monospace';
    ctx.fillText('Proc   Alloc    Need    Need≤Work', tx + tw * 0.5, ty + 63);

    rows.forEach((r, idx) => {
      const ry = ty + 88 + idx * 52;
      drawRoundedRect(ctx, tx + 14, ry, tw - 28, 42, 10, r.ok ? '#dcfce7' : '#f8fafc', r.ok ? '#059669' : '#cbd5e1', r.ok ? 2.4 : 1.4);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12.5px monospace';
      ctx.fillText(`${r.p}    [${r.alloc}]  [${r.need}]   ${r.ok ? '✓ YES' : '… WAIT'}`, tx + tw * 0.5, ry + 21);
    });

    drawRoundedRect(ctx, tx + 24, ty + 258, tw - 48, 40, 11, '#0f172a', '#38bdf8', 1.8);
    ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 13px monospace';
    ctx.fillText(safe ? 'Work = [5, 3, 2]  → SAFE ✓' : 'Work = [1, 0, 0]  → UNSAFE!', tx + tw * 0.5, ty + 278);
  };

  // 12. virtualization_vtx: VMX Non-Root (Guest) over Hypervisor (VMX Root), VM Exit/Entry via VMCS, Memory Balloon, Live Migration
  SCENE_RENDERERS.virtualization_vtx = function (ctx, s) {
    // Host A (Left)
    const hx = s.x + 20, hy = s.y + 22, hw = 408, hh = 344;
    drawCard3D(ctx, hx, hy, hw, hh, 18, '#f8fafc', '#e2e8f0', '#64748b', 2, 4);
    ctx.fillStyle = '#334155'; ctx.font = 'bold 13px monospace'; ctx.textAlign = 'center';
    ctx.fillText('Host Server A (Intel VT-x)', hx + hw * 0.5, hy + 20);

    // VMX Non-Root (Guest OS)
    drawCard3D(ctx, hx + 18, hy + 38, hw - 36, 116, 14, '#e0f2fe', '#bae6fd', '#0284c7', 2.4, 4);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 14px system-ui';
    ctx.fillText('VMX Non-Root — Guest OS (VM #1)', hx + hw * 0.5, hy + 60);

    // Animated Memory Balloon inside Guest
    const bRad = 18 + Math.sin(s.t * 2.4) * 8;
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(hx + 86, hy + 106, bRad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px monospace';
    ctx.fillText('Balloon', hx + 86, hy + 106);

    drawRoundedRect(ctx, hx + 150, hy + 82, 210, 48, 10, '#ffffff', '#0ea5e9', 1.8);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
    ctx.fillText('Guest Apps + Guest Kernel', hx + 255, hy + 106);

    // Central VMCS bridge
    const vmcsY = hy + 172;
    drawCard3D(ctx, hx + 118, vmcsY, 172, 44, 12, '#fef3c7', '#fde68a', '#d97706', 2.6, 3);
    ctx.fillStyle = '#92400e'; ctx.font = 'bold 13px monospace';
    ctx.fillText('VMCS (Exit / Entry)', hx + 204, vmcsY + 22);

    // VMX Root (Hypervisor)
    drawCard3D(ctx, hx + 18, hy + 234, hw - 36, 92, 14, '#eef2ff', '#c7d2fe', '#4f46e5', 2.6, 4);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 14.5px system-ui';
    ctx.fillText('VMX Root — Hypervisor (VMM)', hx + hw * 0.5, hy + 266);
    ctx.fillStyle = '#475569'; ctx.font = 'bold 12px monospace';
    ctx.fillText('EPT Translation • vCPU Scheduler', hx + hw * 0.5, hy + 298);

    // VM Exit / Entry vertical animated packets
    drawCurvedPacket(ctx, hx + 150, hy + 154, hx + 102, vmcsY + 22, hx + 150, hy + 234, (s.t * 0.65) % 1, '#e11d48', 'VM Exit');
    drawCurvedPacket(ctx, hx + 260, hy + 234, hx + 308, vmcsY + 22, hx + 260, hy + 154, ((s.t * 0.65) + 0.5) % 1, '#10b981', 'VM Entry');

    // Right: Host Server B + Live Migration Stream
    const h2x = s.x + 486, h2y = s.y + 62, h2w = 200, h2h = 264;
    drawCard3D(ctx, h2x, h2y, h2w, h2h, 18, '#f0fdf4', '#bbf7d0', '#059669', 2.4, 5);
    ctx.fillStyle = '#065f46'; ctx.font = 'bold 13.5px monospace';
    ctx.fillText('Host Server B', h2x + h2w * 0.5, h2y + 26);
    drawRoundedRect(ctx, h2x + 18, h2y + 58, h2w - 36, 108, 12, '#ffffff', '#10b981', 2);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12.5px system-ui';
    ctx.fillText('VM #1 (Target)', h2x + h2w * 0.5, h2y + 92);
    const migPct = Math.floor(((s.t * 28) % 100));
    ctx.fillStyle = '#059669'; ctx.font = 'bold 13px monospace';
    ctx.fillText(`Pre-Copy: ${migPct}%`, h2x + h2w * 0.5, h2y + 132);

    // Live Migration curved packet A -> B
    drawCurvedPacket(ctx, hx + hw - 10, hy + 106, s.x + 458, s.y + 42, h2x + 16, h2y + 112, (s.t * 0.55) % 1, '#0ea5e9', s.packetLabel || 'Live Migrate');
  };

  // 13. multicore_mesi: 4 CPU Cores with colored MESI badges + bottom Snooping Bus with Invalidate/BusRdX waves
  SCENE_RENDERERS.multicore_mesi = function (ctx, s) {
    const patterns = [
      ['S', 'S', 'E', 'I'],
      ['M', 'I', 'I', 'I'],
      ['S', 'S', 'S', 'I'],
      ['I', 'M', 'I', 'I']
    ];
    const states = patterns[s.beatIdx % patterns.length];
    const badgeCol = {
      M: { bg: '#fee2e2', strk: '#dc2626', txt: '#991b1b', name: 'Modified' },
      E: { bg: '#dcfce7', strk: '#059669', txt: '#065f46', name: 'Exclusive' },
      S: { bg: '#e0f2fe', strk: '#0284c7', txt: '#0369a1', name: 'Shared' },
      I: { bg: '#f1f5f9', strk: '#64748b', txt: '#475569', name: 'Invalid' }
    };

    const cw = 152, gap = 18, x0 = s.x + 22, cy0 = s.y + 36;
    for (let i = 0; i < 4; i++) {
      const cx = x0 + i * (cw + gap);
      const st = states[i];
      const bc = badgeCol[st];
      const lift = st === 'M' ? -6 * s.pulse : 0;
      drawCard3D(ctx, cx, cy0 + lift, cw, 186, 16, '#ffffff', '#e2e8f0', bc.strk, st === 'M' ? 3.2 : 2.2, 5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`Core ${i}`, cx + cw * 0.5, cy0 + lift + 26);

      // L1 Cache box
      drawRoundedRect(ctx, cx + 14, cy0 + lift + 46, cw - 28, 92, 12, bc.bg, bc.strk, 2.2);
      ctx.fillStyle = bc.txt; ctx.font = 'bold 34px monospace';
      ctx.fillText(st, cx + cw * 0.5, cy0 + lift + 86);
      ctx.font = 'bold 11.5px monospace';
      ctx.fillText(bc.name, cx + cw * 0.5, cy0 + lift + 122);

      ctx.fillStyle = '#475569'; ctx.font = '11px monospace';
      ctx.fillText('L1: 0x20A0', cx + cw * 0.5, cy0 + lift + 164);

      // Vertical bus drop line
      drawArrow(ctx, cx + cw * 0.5, cy0 + 190, cx + cw * 0.5, s.y + 278, bc.strk, 2.8);
    }

    // Bottom Snooping Bus
    const busY = s.y + 282;
    drawCard3D(ctx, x0, busY, 4 * cw + 3 * gap, 68, 16, '#eef2ff', '#c7d2fe', '#4f46e5', 2.8, 5);
    ctx.fillStyle = '#3730a3'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('אפיק האזנה משותף — Snooping Bus (Invalidate / BusRdX)', s.x + s.w * 0.5, busY + 34);

    // Propagating Invalidate / BusRdX shockwave along the bus
    const waveX = x0 + 30 + ((s.t * 210) % (4 * cw + 3 * gap - 60));
    drawPulseRing(ctx, waveX, busY + 34, 34, (s.t * 1.6) % 1, s.alertMode ? '#dc2626' : '#f59e0b');
    drawRoundedRect(ctx, waveX - 44, busY - 14, 88, 22, 11, '#dc2626', '#ffffff', 1.5);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10.5px monospace';
    ctx.fillText(s.packetLabel || 'BusRdX / INV', waveX, busY - 3);
  };

  // 14. security_acl_cap: Access Control Matrix, ACL/Capability cards, Memory Stack showing Buffer Overflow vs Stack Canary/ASLR
  SCENE_RENDERERS.security_acl_cap = function (ctx, s) {
    // Left: Access Control Matrix + ACL/Capability Toggle
    const mx = s.x + 18, my = s.y + 22, mw = 392, mh = 344;
    drawCard3D(ctx, mx, my, mw, mh, 16, '#ffffff', '#e2e8f0', '#0284c7', 2.2, 5);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 14.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('מטריצת הרשאות (ACL vs Capabilities)', mx + mw * 0.5, my + 24);

    const cols = ['Subject', 'File A', 'File B', 'Socket'];
    const rows = [
      ['Alice', 'r w', 'r -', 'x'],
      ['Bob', 'r -', 'r w', '-'],
      ['Guest', '- -', 'r -', '-']
    ];
    const isCap = s.beatIdx % 2 === 1;
    // Header
    drawRoundedRect(ctx, mx + 14, my + 44, mw - 28, 30, 8, '#f0f9ff', null, 0);
    cols.forEach((c, ci) => {
      ctx.fillStyle = '#0369a1'; ctx.font = 'bold 11.5px monospace';
      ctx.fillText(c, mx + 58 + ci * 92, my + 59);
    });
    rows.forEach((row, ri) => {
      const ry = my + 84 + ri * 46;
      const hlRow = isCap && ri === 0;
      drawRoundedRect(ctx, mx + 14, ry, mw - 28, 38, 9, hlRow ? '#dcfce7' : '#f8fafc', hlRow ? '#059669' : '#e2e8f0', hlRow ? 2.4 : 1.2);
      row.forEach((cell, ci) => {
        const hlCol = !isCap && ci === 1;
        if (hlCol) {
          drawRoundedRect(ctx, mx + 114, ry + 3, 76, 32, 6, '#fef3c7', '#d97706', 1.6);
        }
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
        ctx.fillText(cell, mx + 58 + ci * 92, ry + 19);
      });
    });

    // ACL / Capability explanation card
    drawCard3D(ctx, mx + 18, my + 236, mw - 36, 88, 14, isCap ? '#dcfce7' : '#fef3c7', '#cbd5e1', isCap ? '#059669' : '#d97706', 2.4, 4);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13.5px system-ui';
    ctx.fillText(isCap ? 'כרטיס Capability (שורה — צמוד לתהליך)' : 'רשימת ACL (עמודה — צמוד לאובייקט)', mx + mw * 0.5, my + 266);
    ctx.fillStyle = '#475569'; ctx.font = 'bold 12px monospace';
    ctx.fillText(isCap ? 'Token[Alice] → {FileA: rw, FileB: r}' : 'ACL[FileA] → {Alice: rw, Bob: r}', mx + mw * 0.5, my + 298);

    // Right: Memory Stack (Buffer Overflow vs Stack Canary + ASLR)
    const sx = s.x + 436, sy = s.y + 22, sw = 250, sh = 344;
    const attack = !!s.alertMode || s.beatIdx === 2;
    drawCard3D(ctx, sx, sy, sw, sh, 16, '#f8fafc', '#e2e8f0', attack ? '#dc2626' : '#059669', 2.4, 5);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px system-ui';
    ctx.fillText('מחסנית זיכרון (Stack Defense)', sx + sw * 0.5, sy + 24);

    const stackItems = [
      { label: 'Return Address (ASLR)', col: '#eef2ff', strk: '#4f46e5' },
      { label: '🛡 Stack Canary: 0x9F2A', col: '#fef3c7', strk: '#d97706' },
      { label: 'Saved EBP / Frame', col: '#f1f5f9', strk: '#64748b' },
      { label: 'char buf[64]', col: '#e0f2fe', strk: '#0284c7' }
    ];
    stackItems.forEach((it, idx) => {
      const iy = sy + 50 + idx * 66;
      drawRoundedRect(ctx, sx + 18, iy, sw - 36, 52, 10, it.col, it.strk, idx === 1 ? 2.8 : 1.8);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px monospace';
      ctx.fillText(it.label, sx + sw * 0.5, iy + 26);
    });

    // Red overflow wave rising from buf[64] and colliding with Stack Canary!
    const waveH = ((s.t * 75) % 138);
    ctx.fillStyle = 'rgba(220, 38, 38, 0.34)';
    drawRoundedRect(ctx, sx + 22, sy + 298 - waveH, sw - 44, waveH, 8, 'rgba(220, 38, 38, 0.28)', '#dc2626', 2);
    ctx.fillStyle = '#991b1b'; ctx.font = 'bold 11.5px monospace';
    ctx.fillText(waveH > 110 ? 'CANARY BLOCKED! 🛡' : 'AAAA overflow ↑', sx + sw * 0.5, sy + 324);
  };

  // 15. linux_docker_layers: Floating OverlayFS layers (Lower/Upper/Merged), Namespaces/cgroups boxes, CFS Red-Black tree
  SCENE_RENDERERS.linux_docker_layers = function (ctx, s) {
    // Left: Floating Isometric OverlayFS Layer Tower
    const lx = s.x + 22, ly = s.y + 34, lw = 292;
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('שכבות OverlayFS (Copy-on-Write)', lx + lw * 0.5, s.y + 22);

    const layers = [
      { label: 'Merged View (Container /)', fill: '#dcfce7', lip: '#bbf7d0', strk: '#059669' },
      { label: 'UpperDir (RW — שינויי מכולה)', fill: '#fef3c7', lip: '#fde68a', strk: '#d97706' },
      { label: 'LowerDir (RO — תמונת בסיס)', fill: '#e0f2fe', lip: '#bae6fd', strk: '#0284c7' },
      { label: 'Host Linux Kernel (משותף)', fill: '#eef2ff', lip: '#c7d2fe', strk: '#4f46e5' }
    ];
    layers.forEach((lr, i) => {
      const floatY = Math.sin(s.t * 2.4 + i * 0.8) * 3.5;
      const y = ly + 18 + i * 78 + floatY;
      const act = (s.beatIdx % 4) === i;
      drawCard3D(ctx, lx, y, lw, 54, 14, lr.fill, lr.lip, lr.strk, act ? 3.2 : 2, 6);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px system-ui';
      ctx.fillText(lr.label, lx + lw * 0.5, y + 27);
    });
    // CoW packet lifting from LowerDir to UpperDir
    drawCurvedPacket(ctx, lx + lw - 12, ly + 196, lx + lw + 32, ly + 150, lx + lw - 12, ly + 118, (s.t * 0.55) % 1, '#d97706', 'CoW');

    // Top-Right: Namespaces & cgroups containment boxes
    const nx = s.x + 348, ny = s.y + 22, nw = 340, nh = 152;
    drawCard3D(ctx, nx, ny, nw, nh, 16, '#f8fafc', '#e2e8f0', '#0ea5e9', 2.2, 4);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 13.5px system-ui';
    ctx.fillText('Namespaces (בידוד) + cgroups (מכסות)', nx + nw * 0.5, ny + 22);
    const boxes = ['PID NS', 'NET NS', 'MNT NS', 'CPU 50%', 'RAM 512M', 'I/O Cap'];
    boxes.forEach((bx, idx) => {
      const col = idx % 3, row = Math.floor(idx / 3);
      const x = nx + 16 + col * 106;
      const y = ny + 44 + row * 50;
      const isCg = row === 1;
      drawRoundedRect(ctx, x, y, 96, 38, 9, isCg ? '#ede9fe' : '#e0f2fe', isCg ? '#7c3aed' : '#0284c7', 1.8);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11.5px monospace';
      ctx.fillText(bx, x + 48, y + 19);
    });

    // Bottom-Right: CFS Red-Black Tree (vruntime)
    const rx = s.x + 348, ry = s.y + 192, rw = 340, rh = 176;
    drawCard3D(ctx, rx, ry, rw, rh, 16, '#ffffff', '#e2e8f0', '#64748b', 2, 4);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px system-ui';
    ctx.fillText('עץ Red-Black של מתזמן CFS (vruntime)', rx + rw * 0.5, ry + 20);
    const treeNodes = [
      { x: rx + 170, y: ry + 58, v: 'v=12', red: false },
      { x: rx + 96, y: ry + 108, v: 'v=7', red: true },
      { x: rx + 244, y: ry + 108, v: 'v=19', red: true },
      { x: rx + 58, y: ry + 148, v: 'v=3★', red: false },
      { x: rx + 134, y: ry + 148, v: 'v=9', red: false }
    ];
    [[0, 1], [0, 2], [1, 3], [1, 4]].forEach(([a, b]) => {
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(treeNodes[a].x, treeNodes[a].y); ctx.lineTo(treeNodes[b].x, treeNodes[b].y); ctx.stroke();
    });
    treeNodes.forEach((nd, i) => {
      const isMin = i === 3;
      if (isMin) drawPulseRing(ctx, nd.x, nd.y, 26, (s.t * 1.1) % 1, '#10b981');
      ctx.fillStyle = nd.red ? '#dc2626' : '#0f172a';
      ctx.strokeStyle = isMin ? '#10b981' : '#ffffff';
      ctx.lineWidth = isMin ? 3.5 : 2;
      ctx.beginPath(); ctx.arc(nd.x, nd.y, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10.5px monospace';
      ctx.fillText(nd.v, nd.x, nd.y);
    });
  };

  // 16. exam_calc_board: Elegant academic calculation whiteboard with animated substitution steps, formula box & celebration result gauge
  SCENE_RENDERERS.exam_calc_board = function (ctx, s) {
    const bx = s.x + 20, by = s.y + 18, bw = 666, bh = 354;
    drawCard3D(ctx, bx, by, bw, bh, 20, '#ffffff', '#e2e8f0', '#0284c7', 2.4, 5);

    // Highlighted Formula Header Box
    const formulaText = s.beat.keyFormulaOrCode || s.clip.keyFormulaOrCode || 'EMAT = h · t_TLB + (1 - h) · (t_TLB + 2 · t_RAM)';
    drawRoundedRect(ctx, bx + 22, by + 20, bw - 44, 54, 14, '#eff6ff', '#3b82f6', 2.4);
    ctx.save();
    ctx.direction = 'ltr';
    ctx.fillStyle = '#1e40af'; ctx.font = 'bold 16px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(formulaText, bx + bw * 0.5, by + 47, bw - 72);
    ctx.restore();

    // Animated Step-by-Step Substitution Cards
    const steps = [
      { title: 'שלב 1 — זיהוי נתוני השאלה', expr: 'h = 0.90,  t_TLB = 10ns,  t_RAM = 100ns' },
      { title: 'שלב 2 — הצבה מדויקת בנוסחה', expr: '0.90 × (10 + 100) + 0.10 × (10 + 200)' },
      { title: 'שלב 3 — חישוב ואימות יחידות', expr: '99 ns + 21 ns = 120 ns ✓' }
    ];
    steps.forEach((st, idx) => {
      const sy = by + 92 + idx * 66;
      const unlocked = s.beatIdx >= idx;
      const pop = unlocked ? springEase(clamp(s.beatT * 2.2, 0, 1)) : 0.4;
      ctx.save();
      ctx.globalAlpha = unlocked ? 1 : 0.42;
      drawCard3D(ctx, bx + 24, sy, 434, 52, 12, unlocked ? '#f0fdf4' : '#f8fafc', '#cbd5e1', unlocked ? '#059669' : '#cbd5e1', unlocked ? 2.4 : 1.5, 3);
      ctx.fillStyle = '#065f46'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'right';
      ctx.fillText(st.title, bx + 444, sy + 16);
      ctx.save();
      ctx.direction = 'ltr';
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px monospace'; ctx.textAlign = 'left';
      ctx.fillText(st.expr, bx + 38, sy + 36, 400);
      ctx.restore();
      ctx.restore();
    });

    // Right: Final Result Circular Gauge + Celebration Halo
    const gx = bx + 560, gy = by + 208, grad = 74;
    const fillProg = clamp((s.beatIdx + 1) / Math.max(1, s.totalBeats), 0.15, 1);
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(gx, gy, grad, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = fillProg >= 0.85 ? '#10b981' : '#0ea5e9';
    ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(gx, gy, grad, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * fillProg);
    ctx.stroke();

    if (fillProg >= 0.85) {
      drawPulseRing(ctx, gx, gy, 32, (s.t * 1.1) % 1, '#f59e0b');
    }

    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12.5px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('תוצאה סופית', gx, gy - 16);
    ctx.fillStyle = '#059669'; ctx.font = 'bold 22px monospace';
    ctx.fillText(s.packetLabel || '120 ns', gx, gy + 14);
    ctx.fillStyle = '#f59e0b'; ctx.font = 'bold 12px system-ui';
    ctx.fillText(fillProg >= 0.85 ? '★ 100% מדויק!' : 'מחשב...', gx, gy + 42);
  };

  function resolveSceneType(rawType) {
    if (SCENE_RENDERERS[rawType]) return rawType;
    if (LEGACY_SCENE_MAP[rawType]) return LEGACY_SCENE_MAP[rawType];
    return 'dual_mode_rings';
  }

  // =========================================================================
  // CLIP NORMALIZATION & TIMELINE HELPERS
  // =========================================================================
  function normalizeClip(raw) {
    if (!raw) return null;
    const rawBeats = Array.isArray(raw.beats) && raw.beats.length
      ? raw.beats
      : [{ stageTitleHe: raw.titleHe || 'הסבר', narrationHe: raw.shortIntroHe || '', durationSec: raw.durationSec || 8 }];

    let acc = 0;
    const defaultBeatDur = (raw.durationSec && rawBeats.length)
      ? Math.max(3, raw.durationSec / rawBeats.length)
      : 6;

    const beats = rawBeats.map((b, idx) => {
      const tStart = typeof b.tStart === 'number'
        ? b.tStart
        : typeof b.startSec === 'number'
        ? b.startSec
        : acc;
      const dur = typeof b.durationSec === 'number' && b.durationSec > 0
        ? b.durationSec
        : (idx < rawBeats.length - 1 && typeof rawBeats[idx + 1].tStart === 'number')
        ? Math.max(1, rawBeats[idx + 1].tStart - tStart)
        : defaultBeatDur;
      acc = tStart + dur;
      return Object.assign({}, b, {
        tStart,
        durationSec: dur,
        tEnd: tStart + dur,
        stageTitleHe: b.stageTitleHe || b.titleHe || raw.titleHe || `שלב ${idx + 1}`,
        narrationHe: b.narrationHe || b.maayanTextHe || b.captionHe || '',
        captionHe: b.captionHe || b.narrationHe || b.maayanTextHe || '',
        pose: normalizePose(b.pose || b.maayanPose || 'point_excited'),
        character: normalizeCharacter(b.character || b.speaker || raw.character || raw.presenter || 'maayan'),
        visualState: b.visualState || {}
      });
    });

    const totalDur = Math.max(raw.durationSec || 0, beats[beats.length - 1].tEnd || 12);
    return Object.assign({}, raw, {
      clipId: raw.clipId || raw.id || 'cinema_clip_01',
      titleHe: raw.titleHe || raw.title || 'סרטון הסבר קולנועי',
      accentColor: raw.accentColor || '#0ea5e9',
      sceneType: resolveSceneType(raw.sceneType),
      durationSec: totalDur,
      beats
    });
  }

  // =========================================================================
  // MAIN MOUNT & 60FPS CINEMA ENGINE LIFECYCLE
  // =========================================================================
  function getMaayanPose(poseName = 'point_excited') {
    if (library.maayanPoses && library.maayanPoses[poseName]) return library.maayanPoses[poseName];
    if (Wave8.NanoBananaCastStudio && typeof Wave8.NanoBananaCastStudio.getPose === 'function') {
      const ext = Wave8.NanoBananaCastStudio.getPose('maayan', poseName);
      if (ext) return ext;
    }
    return library.maayanStickerWebp || '';
  }

  function findClipById(clipId) {
    const all = [].concat(library.clips || [], library.videos || []);
    if (!all.length) return null;
    if (!clipId) return all[0];
    return all.find((c) => c && (c.clipId === clipId || c.id === clipId)) || all[0];
  }

  function mount(containerEl, params = {}) {
    injectStyles();
    if (!containerEl) return null;

    const rawClip = params.video || params.clip || findClipById(params.clipId || params.videoId);
    const clip = normalizeClip(rawClip);
    if (!clip) {
      containerEl.textContent = 'לא נמצא סרטון לתצוגה.';
      return null;
    }

    let playing = params.autoplay !== false;
    let speed = clamp(Number(params.speed) || 1.0, 0.85, 1.4);
    let currentTime = 0;
    let beatElapsed = 0;
    let currentBeatIdx = 0;
    let lastEnteredBeat = -1;
    let showCaptions = params.captions !== false;
    let voiceEnabled = params.voiceEnabled !== undefined ? !!params.voiceEnabled : true;
    let musicEnabled = !!params.musicEnabled;
    let overridePose = null;
    let overrideChar = null;
    let activeHotspotMsg = null;
    let waitingForSpeech = false;
    let rafId = null;
    let resizeObs = null;
    let destroyed = false;
    let lastFrameTs = (global.performance && typeof global.performance.now === 'function') ? global.performance.now() : Date.now();

    const particles = createParticleSystem();
    const audio = createAudioEngine();
    const speech = createSpeechEngine();

    if (musicEnabled) audio.setMusic(true);

    const hotspotsHtml = (clip.hotspots || []).map((hs, i) =>
      `<button type="button" class="cv3-hotspot" data-hs="${i}" style="left:${Math.round((hs.nx || 0.5) * 100)}%;top:${Math.round((hs.ny || 0.5) * 100)}%;">? ${hs.labelHe}</button>`
    ).join('');

    const beatsStripHtml = clip.beats.map((b, i) =>
      `<button type="button" class="cv3-beat-pill ${i === 0 ? 'active' : ''}" data-beat="${i}">${i + 1}. ${b.stageTitleHe}</button>`
    ).join('');

    const quizHtml = clip.flashQuiz ? `
      <div class="cv3-quiz-box" data-role="quizBox">
        <div class="cv3-quiz-title">שאלת בזק — בודקים הבנה!</div>
        <div class="cv3-quiz-q">${clip.flashQuiz.questionHe}</div>
        <div class="cv3-quiz-opts">
          ${(clip.flashQuiz.optionsHe || []).map((opt, idx) => `<button type="button" class="cv3-quiz-opt" data-qopt="${idx}">${opt}</button>`).join('')}
        </div>
        <div class="cv3-quiz-fb" data-role="quizFb"></div>
      </div>
    ` : '';

    containerEl.innerHTML = `
      <div class="cv3-shell">
        <div class="cv3-card">
          <div class="cv3-header">
            <h3 class="cv3-title">${clip.titleHe}</h3>
            <div class="cv3-chip-row">
              <span class="cv3-chip cv3-chip-v3">Cinema V3 • 60FPS</span>
              ${clip.chapter ? `<span class="cv3-chip">פרק ${clip.chapter}</span>` : ''}
            </div>
          </div>
          <div class="cv3-stage-wrap">
            <canvas class="cv3-canvas" width="${STAGE_W}" height="${STAGE_H}"></canvas>
            ${hotspotsHtml}
          </div>
          <div class="cv3-caption-bar" data-role="caption"></div>
          <div class="cv3-beat-strip" data-role="beatStrip">${beatsStripHtml}</div>
          <div class="cv3-controls">
            <button type="button" class="cv3-btn cv3-btn-primary" data-act="toggle">${playing ? 'השהה' : 'נגן'}</button>
            <button type="button" class="cv3-btn" data-act="restart">מהתחלה</button>
            <div class="cv3-scrub-wrap">
              <input type="range" class="cv3-scrub" min="0" max="${clip.durationSec}" step="0.05" value="0" />
              <span class="cv3-time" data-role="time">0:00 / 0:00</span>
            </div>
            <button type="button" class="cv3-btn ${speed === 0.85 ? 'active' : ''}" data-spd="0.85">0.85x</button>
            <button type="button" class="cv3-btn ${speed === 1.0 ? 'active' : ''}" data-spd="1">1.0x</button>
            <button type="button" class="cv3-btn ${speed === 1.2 ? 'active' : ''}" data-spd="1.2">1.2x</button>
            <button type="button" class="cv3-btn ${speed === 1.4 ? 'active' : ''}" data-spd="1.4">1.4x</button>
            <button type="button" class="cv3-btn ${showCaptions ? 'active' : ''}" data-act="captions">כתוביות</button>
            <button type="button" class="cv3-btn ${voiceEnabled ? 'active' : ''}" data-act="voice">קריינות</button>
            <button type="button" class="cv3-btn ${musicEnabled ? 'active' : ''}" data-act="music">מוזיקה</button>
          </div>
          ${quizHtml}
        </div>
      </div>
    `;

    const canvas = containerEl.querySelector('.cv3-canvas');
    const ctx = canvas.getContext('2d');
    const toggleBtn = containerEl.querySelector('[data-act="toggle"]');
    const restartBtn = containerEl.querySelector('[data-act="restart"]');
    const capBtn = containerEl.querySelector('[data-act="captions"]');
    const voiceBtn = containerEl.querySelector('[data-act="voice"]');
    const musicBtn = containerEl.querySelector('[data-act="music"]');
    const scrub = containerEl.querySelector('.cv3-scrub');
    const timeEl = containerEl.querySelector('[data-role="time"]');
    const capEl = containerEl.querySelector('[data-role="caption"]');
    const beatPills = Array.from(containerEl.querySelectorAll('[data-beat]'));

    // HiDPI Canvas Sizing
    function resizeCanvas() {
      if (destroyed || !canvas) return;
      const dpr = Math.min(2, Number(global.devicePixelRatio) || 1);
      const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: STAGE_W, height: STAGE_H };
      const cssW = Math.max(320, rect.width || STAGE_W);
      const cssH = Math.max(180, rect.height || (cssW * STAGE_H) / STAGE_W);
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    }
    resizeCanvas();
    if (typeof global.ResizeObserver === 'function') {
      resizeObs = new global.ResizeObserver(resizeCanvas);
      resizeObs.observe(canvas);
    }

    function fmtTime(sec) {
      const s = Math.max(0, Math.floor(sec));
      const m = Math.floor(s / 60);
      return `${m}:${String(s % 60).padStart(2, '0')}`;
    }

    function computeBeatIdxForTime(tSec) {
      let idx = 0;
      for (let i = 0; i < clip.beats.length; i++) {
        if (tSec >= clip.beats[i].tStart) idx = i;
      }
      return idx;
    }

    function enterBeat(idx, triggerAudio) {
      currentBeatIdx = clamp(idx, 0, clip.beats.length - 1);
      lastEnteredBeat = currentBeatIdx;
      beatElapsed = 0;
      waitingForSpeech = false;
      activeHotspotMsg = null;
      overridePose = null;

      const beat = clip.beats[currentBeatIdx];
      beatPills.forEach((p, i) => p.classList.toggle('active', i === currentBeatIdx));

      // Burst celebration or warning particles
      const vs = beat.visualState || {};
      if (beat.pose === 'celebrate' || beat.pose === 'eureka') {
        particles.burst(380, 260, clip.accentColor, 24, 'celebrate');
      } else {
        particles.burst(380, 260, vs.alertMode ? '#ef4444' : clip.accentColor, 14, 'normal');
      }

      if (triggerAudio && playing) {
        if (vs.alertMode) audio.warning();
        else if (beat.pose === 'celebrate') audio.success();
        else audio.transition(currentBeatIdx);

        if (voiceEnabled && beat.narrationHe) {
          speech.speak(beat.narrationHe, {
            character: overrideChar || beat.character,
            speed,
            onEnd: () => {
              if (!destroyed && waitingForSpeech && playing) {
                waitingForSpeech = false;
                advanceBeatOrComplete();
              }
            }
          });
        }
      }

      OpenU.EventBus.emit('video:beat', { clipId: clip.clipId, beatIndex: currentBeatIdx, beat });
      if (typeof params.onBeatChange === 'function') {
        try { params.onBeatChange(currentBeatIdx, beat); } catch (_) {}
      }
    }

    function advanceBeatOrComplete() {
      if (currentBeatIdx < clip.beats.length - 1) {
        const nextIdx = currentBeatIdx + 1;
        currentTime = clip.beats[nextIdx].tStart;
        enterBeat(nextIdx, true);
      } else {
        currentTime = clip.durationSec;
        playing = false;
        overridePose = 'celebrate';
        particles.burst(460, 260, '#10b981', 32, 'celebrate');
        audio.success();
        OpenU.EventBus.emit('video:completed', { clipId: clip.clipId, chapter: clip.chapter });
        if (typeof params.onComplete === 'function') {
          try { params.onComplete(clip); } catch (_) {}
        }
      }
    }

    function seek(timeSec) {
      currentTime = clamp(Number(timeSec) || 0, 0, clip.durationSec);
      speech.stop();
      waitingForSpeech = false;
      const idx = computeBeatIdxForTime(currentTime);
      enterBeat(idx, playing);
      OpenU.EventBus.emit('video:seek', { clipId: clip.clipId, time: currentTime, beatIndex: idx });
      renderFrame(0.016);
    }

    function seekToBeat(idx) {
      const targetIdx = clamp(Number(idx) || 0, 0, clip.beats.length - 1);
      currentTime = clip.beats[targetIdx].tStart;
      speech.stop();
      waitingForSpeech = false;
      enterBeat(targetIdx, playing);
      OpenU.EventBus.emit('video:seek', { clipId: clip.clipId, time: currentTime, beatIndex: targetIdx });
      renderFrame(0.016);
    }

    // Main 60FPS Render Function
    function renderFrame(dt) {
      if (destroyed || !ctx) return;
      const beat = clip.beats[currentBeatIdx] || clip.beats[0];
      const vs = beat.visualState || {};
      const progress = clamp(currentTime / Math.max(1, clip.durationSec), 0, 1);
      const scaleX = canvas.width / STAGE_W;
      const scaleY = canvas.height / STAGE_H;

      ctx.save();
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

      // Pure white stage (#ffffff)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, STAGE_W, STAGE_H);

      // Subtle engineering dot grid inside stage area
      ctx.fillStyle = '#e2e8f0';
      for (let gx = 32; gx < 732; gx += 32) {
        for (let gy = 76; gy < 462; gy += 32) {
          ctx.fillRect(gx, gy, 2, 2);
        }
      }

      // Draw active 60FPS Scientific Scene Engine
      const sceneKey = resolveSceneType(beat.sceneType || clip.sceneType);
      const renderer = SCENE_RENDERERS[sceneKey] || SCENE_RENDERERS.dual_mode_rings;
      const renderState = {
        x: 22,
        y: 64,
        w: 708,
        h: 396,
        t: currentTime + beatElapsed * 0.0001,
        beatT: beatElapsed,
        beatProgress: clamp(beatElapsed / Math.max(1, beat.durationSec), 0, 1),
        beatIdx: currentBeatIdx,
        totalBeats: clip.beats.length,
        progress,
        clip,
        beat,
        vs,
        accent: clip.accentColor,
        pulse: 0.5 + 0.5 * Math.sin(currentTime * 4.5),
        alertMode: !!vs.alertMode,
        activeNodes: vs.activeNodes || [],
        highlightZone: vs.highlightZone || '',
        packetLabel: vs.packetLabel || ''
      };
      renderer(ctx, renderState);

      // Update & Draw Particles
      particles.updateAndDraw(ctx);

      // Draw Animated Vector Presenter with Real-Time Lip-Sync
      const mouthOpen = speech.updateLipSync(currentTime, dt, playing);
      drawVectorPresenter(ctx, {
        cx: 846,
        cy: 364,
        t: currentTime,
        charId: overrideChar || beat.character,
        pose: overridePose || beat.pose,
        mouthOpen,
        speaking: speech.isSpeaking()
      });

      // Draw Cinema HUD (Top bar, Metrics card, LTR Formula, Bottom Timeline)
      drawCinemaHUD(ctx, renderState);

      ctx.restore();

      // Sync DOM controls
      if (capEl) {
        capEl.style.display = showCaptions ? 'flex' : 'none';
        const charName = CHARACTERS[overrideChar || beat.character].nameHe;
        capEl.textContent = activeHotspotMsg || `${charName}: ${beat.captionHe}`;
      }
      if (scrub) scrub.value = currentTime.toFixed(2);
      if (timeEl) timeEl.textContent = `${fmtTime(currentTime)} / ${fmtTime(clip.durationSec)}`;
      if (toggleBtn) toggleBtn.textContent = playing ? 'השהה' : 'נגן';
    }

    // ---- EVENT LISTENERS ----
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        playing = !playing;
        if (playing && currentTime >= clip.durationSec) {
          currentTime = 0;
          enterBeat(0, true);
        } else if (!playing) {
          speech.stop();
          OpenU.EventBus.emit('video:pause', { clipId: clip.clipId });
        } else {
          lastFrameTs = (global.performance && global.performance.now) ? global.performance.now() : Date.now();
          enterBeat(currentBeatIdx, true);
          OpenU.EventBus.emit('video:play', { clipId: clip.clipId });
        }
        renderFrame(0.016);
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        playing = true;
        currentTime = 0;
        lastFrameTs = (global.performance && global.performance.now) ? global.performance.now() : Date.now();
        enterBeat(0, true);
        renderFrame(0.016);
      });
    }

    if (capBtn) {
      capBtn.addEventListener('click', () => {
        showCaptions = !showCaptions;
        capBtn.classList.toggle('active', showCaptions);
        renderFrame(0.016);
      });
    }

    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        voiceEnabled = !voiceEnabled;
        voiceBtn.classList.toggle('active', voiceEnabled);
        if (!voiceEnabled) {
          speech.stop();
          waitingForSpeech = false;
        } else if (playing) {
          const beat = clip.beats[currentBeatIdx];
          if (beat && beat.narrationHe) {
            speech.speak(beat.narrationHe, { character: overrideChar || beat.character, speed });
          }
        }
      });
    }

    if (musicBtn) {
      musicBtn.addEventListener('click', () => {
        musicEnabled = !musicEnabled;
        musicBtn.classList.toggle('active', musicEnabled);
        audio.setMusic(musicEnabled);
      });
    }

    if (scrub) {
      scrub.addEventListener('input', (e) => seek(Number(e.target.value) || 0));
    }

    beatPills.forEach((pill) => {
      pill.addEventListener('click', () => seekToBeat(Number(pill.dataset.beat) || 0));
    });

    containerEl.querySelectorAll('[data-spd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speed = clamp(Number(btn.dataset.spd) || 1.0, 0.85, 1.4);
        containerEl.querySelectorAll('[data-spd]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    // Click on bottom timeline of Canvas to seek directly
    canvas.addEventListener('click', (e) => {
      if (!canvas.getBoundingClientRect) return;
      const rect = canvas.getBoundingClientRect();
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      if (ny >= 0.92) {
        seek(clamp(nx, 0, 1) * clip.durationSec);
      }
    });

    containerEl.querySelectorAll('[data-hs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hs = (clip.hotspots || [])[Number(btn.dataset.hs)];
        if (!hs) return;
        playing = false;
        speech.stop();
        activeHotspotMsg = `${hs.labelHe}: ${hs.maayanAnswerHe || hs.answerHe || ''}`;
        overridePose = 'thinking';
        audio.chime(783.99, 0.11);
        if (voiceEnabled) speech.speak(activeHotspotMsg, { character: overrideChar || clip.beats[currentBeatIdx].character, speed });
        OpenU.EventBus.emit('hotspot:clicked', { clipId: clip.clipId, label: hs.labelHe });
        renderFrame(0.016);
      });
    });

    containerEl.querySelectorAll('[data-qopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!clip.flashQuiz) return;
        const chosen = Number(btn.dataset.qopt);
        const ok = chosen === clip.flashQuiz.correctIndex;
        containerEl.querySelectorAll('[data-qopt]').forEach((b) => {
          const bi = Number(b.dataset.qopt);
          b.classList.remove('correct', 'wrong');
          if (bi === clip.flashQuiz.correctIndex) b.classList.add('correct');
          else if (bi === chosen && !ok) b.classList.add('wrong');
        });
        const fbEl = containerEl.querySelector('[data-role="quizFb"]');
        if (fbEl) {
          fbEl.textContent = clip.flashQuiz.explanationHe || '';
          fbEl.className = `cv3-quiz-fb show ${ok ? 'ok' : 'err'}`;
        }
        overridePose = ok ? 'celebrate' : 'thinking';
        if (ok) { audio.success(); particles.burst(460, 260, '#10b981', 26, 'celebrate'); }
        else { audio.warning(); }
        OpenU.EventBus.emit('quiz:answered', { clipId: clip.clipId, correct: ok });
      });
    });

    // ---- 60FPS ANIMATION & SMART SYNC LOOP ----
    function loop(now) {
      if (destroyed) return;
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastFrameTs) * 0.001));
      lastFrameTs = now;
      const dt = rawDt * speed;

      if (playing) {
        beatElapsed += dt;
        const beat = clip.beats[currentBeatIdx];
        if (!waitingForSpeech) {
          currentTime = Math.min(beat.tEnd, currentTime + dt);
          if (currentTime >= beat.tEnd - 0.01) {
            if (voiceEnabled && speech.isSpeaking()) {
              // Patiently hold beat while narration finishes (animation stays alive at 60FPS!)
              waitingForSpeech = true;
            } else {
              advanceBeatOrComplete();
            }
          }
        }
      }

      renderFrame(rawDt);
      if (typeof global.requestAnimationFrame === 'function') {
        rafId = global.requestAnimationFrame(loop);
      }
    }

    enterBeat(0, playing);
    renderFrame(0.016);
    if (typeof global.requestAnimationFrame === 'function') {
      rafId = global.requestAnimationFrame(loop);
    }

    const handle = {
      clipId: clip.clipId,
      play() {
        playing = true;
        lastFrameTs = (global.performance && global.performance.now) ? global.performance.now() : Date.now();
        enterBeat(currentBeatIdx, true);
        renderFrame(0.016);
      },
      pause() {
        playing = false;
        speech.stop();
        renderFrame(0.016);
      },
      restart() {
        playing = true;
        currentTime = 0;
        enterBeat(0, true);
        renderFrame(0.016);
      },
      seek,
      seekToBeat,
      setSpeed(rate) {
        speed = clamp(Number(rate) || 1.0, 0.85, 1.4);
      },
      setVoiceEnabled(en) {
        voiceEnabled = !!en;
        if (!voiceEnabled) { speech.stop(); waitingForSpeech = false; }
      },
      setMusicEnabled(en) {
        musicEnabled = !!en;
        audio.setMusic(musicEnabled);
      },
      setPose(poseName) {
        overridePose = normalizePose(poseName);
        renderFrame(0.016);
      },
      setCharacter(charId) {
        overrideChar = normalizeCharacter(charId);
        renderFrame(0.016);
      },
      getState() {
        return {
          clipId: clip.clipId,
          playing,
          speed,
          currentTime,
          durationSec: clip.durationSec,
          beatIndex: currentBeatIdx,
          totalBeats: clip.beats.length,
          voiceEnabled,
          musicEnabled,
          destroyed
        };
      },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        if (rafId !== null && typeof global.cancelAnimationFrame === 'function') {
          global.cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (resizeObs && typeof resizeObs.disconnect === 'function') {
          resizeObs.disconnect();
          resizeObs = null;
        }
        speech.destroy();
        audio.close();
        particles.clear();
        activeInstances = activeInstances.filter((h) => h !== handle);
      }
    };

    activeInstances.push(handle);
    return handle;
  }

  function cleanup() {
    activeInstances.slice().forEach((h) => { try { h.destroy(); } catch (_) {} });
    activeInstances = [];
  }

  function setLibrary(lib) {
    if (Array.isArray(lib)) {
      library = Object.assign({}, library, { clips: lib, videos: lib });
    } else if (lib && typeof lib === 'object') {
      const clips = Array.isArray(lib.clips) ? lib.clips : Array.isArray(lib.videos) ? lib.videos : [];
      library = Object.assign({}, library, lib, { clips, videos: clips });
    }
  }

  function init(appContext = {}) {
    injectStyles();
    if (appContext && (appContext.clipsLibrary || appContext.videos || appContext.library)) {
      setLibrary(appContext.clipsLibrary || appContext.videos || appContext.library);
    }
    return true;
  }

  function playTransition(chapterNum, containerEl, onDone) {
    const cid = `trans_ch${String(chapterNum).padStart(2, '0')}`;
    return mount(containerEl, { clipId: cid, autoplay: true, onComplete: onDone });
  }

  function listClips(filter = {}) {
    const all = [].concat(library.clips || []);
    return all.filter((c) => {
      if (filter.kind && c.kind !== filter.kind) return false;
      if (filter.chapter && Number(c.chapter) !== Number(filter.chapter)) return false;
      if (filter.sceneType && resolveSceneType(c.sceneType) !== resolveSceneType(filter.sceneType)) return false;
      return true;
    });
  }

  const API = {
    version: '10.3.0',
    cinemaEdition: '3.0.0',
    studioEdition: '8.2.0',
    agentId: 'cinema_v3',
    init,
    mount,
    cleanup,
    playTransition,
    getMaayanPose,
    setLibrary,
    listClips,
    listVideos: listClips,
    getClip: findClipById,
    getVideo: findClipById,
    getSceneTypes: () => SCENE_TYPES.slice(),
    getCharacters: () => Object.values(CHARACTERS).map((c) => ({ id: c.id, nameHe: c.nameHe, roleHe: c.roleHe })),
    resolveSceneType
  };

  // Expose primary Cinema V3 API + full backward-compatible namespaces
  OpenU.CinemaVideosV3 = API;
  OpenU.AnimatedVideos = API;
  Wave8.AnimatedVideoClipsStudio = API;
})(typeof window !== 'undefined' ? window : globalThis);
