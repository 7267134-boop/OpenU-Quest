/* === w10_3_ultra_polish_animations_and_games.module.js ===
 * OpenU Quest (OS 20594) - Wave 10.3 Ultra Polish Animations, Game Juice & Micro-Video Voice Sync
 * 100% Offline | 0 CDN | 0 eval | Wave 9/10 Contract (init, mount, cleanup, getHealthStatus)
 */
(function (root) {
  'use strict';

  root.OpenU = root.OpenU || {};
  root.OpenU.Wave10 = root.OpenU.Wave10 || {};

  var MODULE_VERSION = '10.3.0';
  var MODULE_AGENT_ID = 'w10_3_ultra_polish_animations_and_games';
  var STYLE_ID = 'w10-3-ultra-polish-styles';

  var COLORS = [
    '#58CC02', // Duolingo bright green
    '#1CB0F6', // Sky blue
    '#FFC800', // Gold yellow
    '#FF9600', // Warm orange
    '#CE82FF', // Soft violet
    '#FF4B4B'  // Coral red
  ];

  var state = {
    initialized: false,
    mounted: false,
    bus: null,
    reducedMotion: false,
    playbackRate: 1.0,
    maxParticles: 160,
    particles: [],
    rafId: null,
    lastFrameTs: 0,
    canvas: null,
    ctx: null,
    floaterLayer: null,
    activeFloaters: 0,
    currentStreak: 0,
    bestStreak: 0,
    unsubs: [],
    timers: [],
    observer: null,
    resizeHandler: null,
    gameJuiceCount: 0,
    microVideoSyncCount: 0,
    activeVoiceButton: null,
    lastChapterNum: 1
  };

  function hasDom() {
    return typeof root !== 'undefined' && !!root.document && !!root.document.body;
  }

  function getBus(overrideBus) {
    if (overrideBus && typeof overrideBus.on === 'function') return overrideBus;
    if (root.OpenU && root.OpenU.EventBus && typeof root.OpenU.EventBus.on === 'function') {
      return root.OpenU.EventBus;
    }
    return null;
  }

  function getHumanVoicesStudio() {
    if (
      root.OpenU &&
      root.OpenU.Wave10 &&
      root.OpenU.Wave10.StudioHumanVoicesV102 &&
      typeof root.OpenU.Wave10.StudioHumanVoicesV102.playChapterMicroVideo === 'function'
    ) {
      return root.OpenU.Wave10.StudioHumanVoicesV102;
    }
    return null;
  }

  function detectSystemReducedMotion() {
    try {
      if (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return true;
      }
    } catch (_e) {}
    return false;
  }

  function scheduleTimer(fn, ms) {
    var id = root.setTimeout(function () {
      var idx = state.timers.indexOf(id);
      if (idx !== -1) state.timers.splice(idx, 1);
      try {
        fn();
      } catch (_e) {}
    }, ms);
    state.timers.push(id);
    return id;
  }

  function clearAllTimers() {
    for (var i = 0; i < state.timers.length; i++) {
      try {
        root.clearTimeout(state.timers[i]);
      } catch (_e) {}
    }
    state.timers = [];
  }

  function stopRafLoop() {
    if (state.rafId !== null && typeof root.cancelAnimationFrame === 'function') {
      try {
        root.cancelAnimationFrame(state.rafId);
      } catch (_e) {}
    }
    state.rafId = null;
    state.lastFrameTs = 0;
  }

  /* =========================================================================
   * 1. SCOPED STYLES (Strictly namespaced .w10-3-* — never alters existing buttons)
   * ========================================================================= */
  function injectStyles() {
    if (!hasDom()) return;
    if (root.document.getElementById(STYLE_ID)) return;
    var style = root.document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.w10-3-fx-canvas {',
      '  position: fixed;',
      '  inset: 0;',
      '  width: 100vw;',
      '  height: 100vh;',
      '  pointer-events: none;',
      '  z-index: 9998;',
      '  background: transparent;',
      '}',
      '.w10-3-floater-layer {',
      '  position: fixed;',
      '  inset: 0;',
      '  pointer-events: none;',
      '  z-index: 9999;',
      '  overflow: hidden;',
      '}',
      '.w10-3-floater {',
      '  position: absolute;',
      '  left: 50%;',
      '  top: 22%;',
      '  transform: translate(-50%, 0);',
      '  direction: rtl;',
      '  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;',
      '  font-weight: 800;',
      '  font-size: 16px;',
      '  line-height: 1.25;',
      '  padding: 8px 16px;',
      '  border-radius: 999px;',
      '  background: #ffffff;',
      '  color: #1f2937;',
      '  border: 2px solid #58CC02;',
      '  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.14);',
      '  white-space: nowrap;',
      '  pointer-events: none;',
      '  user-select: none;',
      '  animation: w10-3-float-up 1.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;',
      '}',
      '.w10-3-floater--streak { border-color: #FF9600; color: #b45309; background: #fffbeb; }',
      '.w10-3-floater--level { border-color: #1CB0F6; color: #0369a1; background: #f0f9ff; }',
      '.w10-3-floater--win { border-color: #58CC02; color: #15803d; background: #f0fdf4; }',
      '.w10-3-floater--reduced { animation: w10-3-fade-only 1.35s ease forwards; }',
      '@keyframes w10-3-float-up {',
      '  0% { opacity: 0; transform: translate(-50%, 16px) scale(0.92); }',
      '  18% { opacity: 1; transform: translate(-50%, 0) scale(1.03); }',
      '  75% { opacity: 1; transform: translate(-50%, -26px) scale(1); }',
      '  100% { opacity: 0; transform: translate(-50%, -44px) scale(0.97); }',
      '}',
      '@keyframes w10-3-fade-only {',
      '  0% { opacity: 0; }',
      '  20% { opacity: 1; }',
      '  80% { opacity: 1; }',
      '  100% { opacity: 0; }',
      '}',
      '@keyframes w10-3-micro-shake {',
      '  0%, 100% { transform: translateX(0); }',
      '  20% { transform: translateX(-4px); }',
      '  40% { transform: translateX(4px); }',
      '  60% { transform: translateX(-3px); }',
      '  80% { transform: translateX(3px); }',
      '}',
      '.w10-3-shake { animation: w10-3-micro-shake 0.28s ease-in-out; }',
      '.w10-3-error-tint { box-shadow: 0 0 0 3px rgba(255, 75, 75, 0.35) !important; transition: box-shadow 0.25s ease; }',
      '.w10-3-success-glow { box-shadow: 0 0 0 4px rgba(88, 204, 2, 0.38), 0 8px 20px rgba(88, 204, 2, 0.18) !important; transition: box-shadow 0.28s ease; }',
      /* Game Juice Layer — #ffffff standard canvas surface */
      '.w10-3-game-stage {',
      '  position: relative;',
      '  background: #ffffff;',
      '  border: 2px solid #e5e7eb;',
      '  border-radius: 16px;',
      '  overflow: hidden;',
      '}',
      '.w10-3-game-canvas {',
      '  display: block;',
      '  background: #ffffff;',
      '}',
      '.w10-3-hud {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  padding: 10px 14px;',
      '  background: #ffffff;',
      '  border-bottom: 1px solid #e5e7eb;',
      '  direction: rtl;',
      '  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;',
      '}',
      '.w10-3-hud-group { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }',
      '.w10-3-hud-lives { font-size: 16px; letter-spacing: 2px; font-weight: 700; color: #dc2626; }',
      '.w10-3-hud-score { font-size: 14px; font-weight: 800; color: #15803d; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 10px; border-radius: 999px; }',
      '.w10-3-hud-timer-wrap { display: flex; align-items: center; gap: 8px; min-width: 140px; flex: 1 1 160px; max-width: 240px; }',
      '.w10-3-hud-timer-track { flex: 1; height: 10px; background: #f1f5f9; border-radius: 999px; overflow: hidden; border: 1px solid #e2e8f0; }',
      '.w10-3-hud-timer-fill { height: 100%; width: 100%; background: #58CC02; border-radius: 999px; transition: width 0.25s linear, background-color 0.25s ease; }',
      '.w10-3-hud-timer-label { font-size: 13px; font-weight: 700; color: #334155; min-width: 38px; text-align: left; }',
      '.w10-3-game-overlay {',
      '  position: absolute;',
      '  inset: 0;',
      '  z-index: 20;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  padding: 18px;',
      '  background: rgba(255, 255, 255, 0.92);',
      '  backdrop-filter: blur(4px);',
      '  direction: rtl;',
      '}',
      '.w10-3-game-card {',
      '  background: #ffffff;',
      '  border: 2px solid #e2e8f0;',
      '  border-radius: 18px;',
      '  padding: 22px 24px;',
      '  max-width: 400px;',
      '  width: 100%;',
      '  text-align: center;',
      '  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.12);',
      '  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;',
      '}',
      '.w10-3-game-title { margin: 0 0 8px; font-size: 20px; font-weight: 800; color: #0f172a; }',
      '.w10-3-game-sub { margin: 0 0 16px; font-size: 14px; color: #475569; line-height: 1.5; }',
      '.w10-3-game-stats { display: flex; justify-content: center; gap: 12px; margin: 0 0 16px; flex-wrap: wrap; }',
      '.w10-3-game-stat { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 8px 12px; font-size: 13px; font-weight: 700; color: #1e293b; }',
      '.w10-3-game-btn {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 8px;',
      '  padding: 11px 22px;',
      '  border-radius: 12px;',
      '  border: none;',
      '  border-bottom: 4px solid #46a302;',
      '  background: #58CC02;',
      '  color: #ffffff;',
      '  font-size: 15px;',
      '  font-weight: 800;',
      '  cursor: pointer;',
      '  transition: transform 0.1s ease, filter 0.15s ease;',
      '}',
      '.w10-3-game-btn:hover { filter: brightness(1.04); }',
      '.w10-3-game-btn:active { transform: translateY(2px); border-bottom-width: 2px; }',
      /* Micro-Video Human Voices Sync Companion Bar */
      '.w10-3-voice-sync-bar {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  margin-top: 10px;',
      '  padding: 8px 12px;',
      '  background: #f8fafc;',
      '  border: 1.5px solid #cbd5e1;',
      '  border-radius: 12px;',
      '  direction: rtl;',
      '  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;',
      '}',
      '.w10-3-voice-sync-label { font-size: 13px; font-weight: 700; color: #334155; }',
      '.w10-3-voice-sync-btn {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  padding: 7px 14px;',
      '  border-radius: 10px;',
      '  border: 1.5px solid #0284c7;',
      '  background: #ffffff;',
      '  color: #0369a1;',
      '  font-size: 13px;',
      '  font-weight: 800;',
      '  cursor: pointer;',
      '  flex-shrink: 0;',
      '  transition: background-color 0.15s ease, color 0.15s ease;',
      '}',
      '.w10-3-voice-sync-btn:hover { background: #e0f2fe; }',
      '.w10-3-voice-sync-btn.is-playing { background: #0284c7; color: #ffffff; }'
    ].join('\n');
    (root.document.head || root.document.documentElement).appendChild(style);
  }

  /* =========================================================================
   * 2. CANVAS FX OVERLAY (Particle Feedback Engine)
   * ========================================================================= */
  function resizeCanvas() {
    if (!state.canvas || !state.ctx) return;
    var w = Math.max(1, root.innerWidth || 1024);
    var h = Math.max(1, root.innerHeight || 768);
    var dpr = Math.min(root.devicePixelRatio || 1, 2);
    state.canvas.width = Math.floor(w * dpr);
    state.canvas.height = Math.floor(h * dpr);
    if (typeof state.ctx.setTransform === 'function') {
      state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function ensureOverlayElements() {
    if (!hasDom()) return;
    injectStyles();

    if (!state.canvas) {
      var canvas = root.document.createElement('canvas');
      canvas.className = 'w10-3-fx-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      root.document.body.appendChild(canvas);
      state.canvas = canvas;
      try {
        state.ctx = canvas.getContext('2d');
      } catch (_e) {
        state.ctx = null;
      }
      resizeCanvas();
      if (!state.resizeHandler && typeof root.addEventListener === 'function') {
        state.resizeHandler = function () {
          resizeCanvas();
        };
        root.addEventListener('resize', state.resizeHandler, { passive: true });
      }
    }

    if (!state.floaterLayer) {
      var layer = root.document.createElement('div');
      layer.className = 'w10-3-floater-layer';
      layer.setAttribute('aria-hidden', 'true');
      root.document.body.appendChild(layer);
      state.floaterLayer = layer;
    }
  }

  function spawnParticles(kind, originX, originY) {
    if (state.reducedMotion) return 0;
    ensureOverlayElements();
    if (!state.ctx) return 0;

    var w = root.innerWidth || 1024;
    var h = root.innerHeight || 768;
    var cx = typeof originX === 'number' ? originX : w * 0.5;
    var cy = typeof originY === 'number' ? originY : h * 0.32;

    var count = 28;
    var speedBase = 240;
    var spread = Math.PI * 1.4;
    var angleOffset = -Math.PI * 0.5;

    if (kind === 'levelup') {
      count = 54;
      speedBase = 310;
      spread = Math.PI * 1.8;
    } else if (kind === 'gamewin') {
      count = 72;
      speedBase = 340;
      spread = Math.PI * 2;
    }

    var available = Math.max(0, state.maxParticles - state.particles.length);
    var toSpawn = Math.min(count, available);
    var shapes = ['confetti', 'spark', 'dot'];

    for (var i = 0; i < toSpawn; i++) {
      var angle = angleOffset + (Math.random() - 0.5) * spread;
      var speed = speedBase * (0.45 + Math.random() * 0.85);
      var size = 5 + Math.random() * 5;
      state.particles.push({
        x: cx + (Math.random() - 0.5) * (kind === 'correct' ? 40 : 140),
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (kind === 'correct' ? 60 : 110),
        gravity: 460 + Math.random() * 140,
        drag: 0.985,
        size: size,
        color: COLORS[i % COLORS.length],
        shape: shapes[i % shapes.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 10,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.55
      });
    }

    if (state.particles.length > 0 && state.rafId === null) {
      startRafLoop();
    }
    return toSpawn;
  }

  function startRafLoop() {
    if (state.rafId !== null) return;
    if (typeof root.requestAnimationFrame !== 'function') return;
    state.lastFrameTs = 0;

    function tick(ts) {
      if (state.reducedMotion || !state.ctx || !state.canvas) {
        state.particles = [];
        clearCanvas();
        stopRafLoop();
        return;
      }

      if (!state.lastFrameTs) state.lastFrameTs = ts;
      var dt = Math.min(0.05, Math.max(0.001, (ts - state.lastFrameTs) / 1000));
      state.lastFrameTs = ts;

      var ctx = state.ctx;
      var w = root.innerWidth || 1024;
      var h = root.innerHeight || 768;
      ctx.clearRect(0, 0, w, h);

      var alive = [];
      for (var i = 0; i < state.particles.length; i++) {
        var p = state.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) continue;

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vRot * dt;

        var alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'confetti') {
          ctx.fillRect(-p.size * 0.6, -p.size * 0.3, p.size * 1.2, p.size * 0.6);
        } else if (p.shape === 'spark') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.75);
          ctx.lineTo(p.size * 0.25, -p.size * 0.25);
          ctx.lineTo(p.size * 0.75, 0);
          ctx.lineTo(p.size * 0.25, p.size * 0.25);
          ctx.lineTo(0, p.size * 0.75);
          ctx.lineTo(-p.size * 0.25, p.size * 0.25);
          ctx.lineTo(-p.size * 0.75, 0);
          ctx.lineTo(-p.size * 0.25, -p.size * 0.25);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        alive.push(p);
      }

      state.particles = alive;
      if (state.particles.length > 0) {
        state.rafId = root.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        stopRafLoop();
      }
    }

    state.rafId = root.requestAnimationFrame(tick);
  }

  function clearCanvas() {
    if (!state.ctx || !state.canvas) return;
    var w = root.innerWidth || 1024;
    var h = root.innerHeight || 768;
    try {
      state.ctx.clearRect(0, 0, w, h);
    } catch (_e) {}
  }

  /* =========================================================================
   * 3. COMBO & STREAK FLOATERS (pointer-events: none, auto-dismiss)
   * ========================================================================= */
  function showFloater(text, variant, coords) {
    if (!hasDom() || !text) return null;
    ensureOverlayElements();
    if (!state.floaterLayer) return null;

    if (state.activeFloaters >= 4 && state.floaterLayer.firstChild) {
      state.floaterLayer.removeChild(state.floaterLayer.firstChild);
      state.activeFloaters = Math.max(0, state.activeFloaters - 1);
    }

    var el = root.document.createElement('div');
    var cls = 'w10-3-floater';
    if (variant === 'streak') cls += ' w10-3-floater--streak';
    else if (variant === 'level') cls += ' w10-3-floater--level';
    else if (variant === 'win') cls += ' w10-3-floater--win';
    if (state.reducedMotion) cls += ' w10-3-floater--reduced';

    el.className = cls;
    el.textContent = text;
    if (coords && typeof coords.x === 'number' && typeof coords.y === 'number') {
      el.style.left = Math.round(coords.x) + 'px';
      el.style.top = Math.round(coords.y) + 'px';
    }

    state.floaterLayer.appendChild(el);
    state.activeFloaters += 1;

    scheduleTimer(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      state.activeFloaters = Math.max(0, state.activeFloaters - 1);
    }, state.reducedMotion ? 1400 : 1600);

    return el;
  }

  function isCorrectPayload(payload) {
    if (!payload || typeof payload !== 'object') return false;
    if (payload.correct === true || payload.isCorrect === true || payload.passed === true || payload.ok === true) {
      return true;
    }
    if (typeof payload.status === 'string' && payload.status.toLowerCase() === 'correct') {
      return true;
    }
    return false;
  }

  function isWrongPayload(payload) {
    if (!payload || typeof payload !== 'object') return false;
    if (payload.correct === false || payload.isCorrect === false || payload.passed === false || payload.ok === false) {
      return true;
    }
    if (typeof payload.status === 'string' && (payload.status.toLowerCase() === 'wrong' || payload.status.toLowerCase() === 'incorrect')) {
      return true;
    }
    return false;
  }

  function handleAnswerEvent(payload) {
    if (isCorrectPayload(payload)) {
      state.currentStreak += 1;
      if (state.currentStreak > state.bestStreak) state.bestStreak = state.currentStreak;

      var xpBonus = (payload && typeof payload.xp === 'number' && payload.xp > 0)
        ? payload.xp
        : state.currentStreak * 5;

      var coords = payload && typeof payload.x === 'number' && typeof payload.y === 'number'
        ? { x: payload.x, y: payload.y }
        : null;

      spawnParticles('correct', coords ? coords.x : undefined, coords ? coords.y : undefined);

      if (state.currentStreak >= 2) {
        showFloater('🔥 רצף x' + state.currentStreak + '! +' + xpBonus + ' XP', 'streak', coords);
      } else {
        showFloater('✓ תשובה נכונה! +' + xpBonus + ' XP', 'win', coords);
      }

      if (payload && payload.targetEl) {
        triggerSuccessGlow(payload.targetEl);
      }
    } else if (isWrongPayload(payload)) {
      state.currentStreak = 0;
      if (payload && payload.targetEl) {
        triggerErrorShake(payload.targetEl);
      }
    }
  }

  function handleTopicCompleted(payload) {
    spawnParticles('levelup');
    var xp = (payload && typeof payload.xp === 'number' && payload.xp > 0) ? payload.xp : 25;
    showFloater('⭐ שלב הושלם! +' + xp + ' XP', 'level');
  }

  function handleGameCompleted(payload) {
    var won = !(payload && (payload.won === false || payload.passed === false || payload.success === false));
    if (won) {
      spawnParticles('gamewin');
      var scoreText = (payload && typeof payload.score === 'number') ? (' (' + payload.score + ' נק׳)') : '';
      showFloater('🏆 ניצחון במשחק!' + scoreText, 'win');
    } else {
      state.currentStreak = 0;
      if (payload && payload.targetEl) {
        triggerErrorShake(payload.targetEl);
      }
    }
  }

  /* =========================================================================
   * 4. GAME JUICE LAYER (Polished Overlays, Lives/Timer HUD, #ffffff Canvas, Glow/Shake)
   * ========================================================================= */
  function triggerSuccessGlow(el) {
    if (!el || !el.classList) return;
    el.classList.remove('w10-3-success-glow');
    el.classList.add('w10-3-success-glow');
    scheduleTimer(function () {
      if (el && el.classList) el.classList.remove('w10-3-success-glow');
    }, 450);
  }

  function triggerErrorShake(el) {
    if (!el || !el.classList) return;
    if (state.reducedMotion) {
      el.classList.add('w10-3-error-tint');
      scheduleTimer(function () {
        if (el && el.classList) el.classList.remove('w10-3-error-tint');
      }, 360);
      return;
    }
    el.classList.remove('w10-3-shake');
    el.classList.add('w10-3-shake');
    el.classList.add('w10-3-error-tint');
    scheduleTimer(function () {
      if (el && el.classList) {
        el.classList.remove('w10-3-shake');
        el.classList.remove('w10-3-error-tint');
      }
    }, 320);
  }

  function formatHearts(lives, maxLives) {
    var total = Math.max(1, Number(maxLives) || 3);
    var cur = Math.max(0, Math.min(total, Number(lives !== undefined ? lives : total)));
    var out = '';
    for (var i = 0; i < total; i++) {
      out += i < cur ? '❤️' : '🤍';
    }
    return out;
  }

  function formatSeconds(sec) {
    var s = Math.max(0, Math.ceil(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function enhanceGameContainer(containerEl, opts) {
    if (!hasDom() || !containerEl) return null;
    injectStyles();
    var o = opts || {};

    containerEl.classList.add('w10-3-game-stage');
    containerEl.style.backgroundColor = '#ffffff';

    var existingCanvas = containerEl.querySelector('canvas');
    if (existingCanvas) {
      existingCanvas.classList.add('w10-3-game-canvas');
      existingCanvas.style.backgroundColor = '#ffffff';
    }

    var maxLives = Math.max(1, Number(o.maxLives || o.lives || 3));
    var maxTimeSec = Math.max(1, Number(o.maxTimeSec || o.timeSec || 60));

    var hud = containerEl.querySelector('.w10-3-hud');
    if (!hud) {
      hud = root.document.createElement('div');
      hud.className = 'w10-3-hud';

      var rightGrp = root.document.createElement('div');
      rightGrp.className = 'w10-3-hud-group';

      var livesEl = root.document.createElement('span');
      livesEl.className = 'w10-3-hud-lives';
      livesEl.textContent = formatHearts(o.lives !== undefined ? o.lives : maxLives, maxLives);

      var scoreEl = root.document.createElement('span');
      scoreEl.className = 'w10-3-hud-score';
      scoreEl.textContent = 'ניקוד: ' + (Number(o.score) || 0);

      rightGrp.appendChild(livesEl);
      rightGrp.appendChild(scoreEl);

      var timerWrap = root.document.createElement('div');
      timerWrap.className = 'w10-3-hud-timer-wrap';

      var track = root.document.createElement('div');
      track.className = 'w10-3-hud-timer-track';

      var fill = root.document.createElement('div');
      fill.className = 'w10-3-hud-timer-fill';
      track.appendChild(fill);

      var timerLbl = root.document.createElement('span');
      timerLbl.className = 'w10-3-hud-timer-label';
      timerLbl.textContent = formatSeconds(o.timeSec !== undefined ? o.timeSec : maxTimeSec);

      timerWrap.appendChild(track);
      timerWrap.appendChild(timerLbl);

      hud.appendChild(rightGrp);
      hud.appendChild(timerWrap);
      containerEl.insertBefore(hud, containerEl.firstChild);
    }

    state.gameJuiceCount += 1;

    var handle = {
      container: containerEl,
      hud: hud,
      maxLives: maxLives,
      maxTimeSec: maxTimeSec,
      updateHud: function (nextState) {
        var ns = nextState || {};
        var livesNode = hud.querySelector('.w10-3-hud-lives');
        var scoreNode = hud.querySelector('.w10-3-hud-score');
        var fillNode = hud.querySelector('.w10-3-hud-timer-fill');
        var timeNode = hud.querySelector('.w10-3-hud-timer-label');

        if (livesNode && ns.lives !== undefined) {
          livesNode.textContent = formatHearts(ns.lives, ns.maxLives || handle.maxLives);
        }
        if (scoreNode && ns.score !== undefined) {
          scoreNode.textContent = 'ניקוד: ' + Number(ns.score);
        }
        if (fillNode && ns.timeSec !== undefined) {
          var maxT = Math.max(1, Number(ns.maxTimeSec || handle.maxTimeSec));
          var ratio = Math.max(0, Math.min(1, Number(ns.timeSec) / maxT));
          fillNode.style.width = Math.round(ratio * 100) + '%';
          if (ratio > 0.5) fillNode.style.backgroundColor = '#58CC02';
          else if (ratio > 0.25) fillNode.style.backgroundColor = '#FFC800';
          else fillNode.style.backgroundColor = '#FF4B4B';
        }
        if (timeNode && ns.timeSec !== undefined) {
          timeNode.textContent = formatSeconds(ns.timeSec);
        }
      },
      showStartOverlay: function (startOpts) {
        return showGameOverlay(containerEl, 'start', startOpts);
      },
      showEndOverlay: function (endOpts) {
        return showGameOverlay(containerEl, 'end', endOpts);
      },
      clearOverlay: function () {
        var ov = containerEl.querySelector('.w10-3-game-overlay');
        if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
      },
      successFeedback: function () {
        triggerSuccessGlow(containerEl);
        spawnParticles('correct');
      },
      errorFeedback: function () {
        triggerErrorShake(containerEl);
      }
    };

    return handle;
  }

  function showGameOverlay(containerEl, mode, opts) {
    if (!hasDom() || !containerEl) return null;
    injectStyles();
    var o = opts || {};

    var prev = containerEl.querySelector('.w10-3-game-overlay');
    if (prev && prev.parentNode) prev.parentNode.removeChild(prev);

    var overlay = root.document.createElement('div');
    overlay.className = 'w10-3-game-overlay';

    var card = root.document.createElement('div');
    card.className = 'w10-3-game-card';

    var title = root.document.createElement('h3');
    title.className = 'w10-3-game-title';
    title.textContent = o.title || (mode === 'start' ? 'מוכנים לאתגר סיום הפרק?' : (o.won === false ? 'ננסה שוב!' : 'כל הכבוד! סיימת את האתגר'));

    var sub = root.document.createElement('p');
    sub.className = 'w10-3-game-sub';
    sub.textContent = o.subtitle || (mode === 'start'
      ? 'שמרו על הרצף, עקבו אחרי סרגל החיים והזמן, וצברו נקודות XP.'
      : 'התוצאות נשמרו. אפשר לשחק שוב לשיפור השיא.');

    card.appendChild(title);
    card.appendChild(sub);

    if (mode === 'end' && (o.score !== undefined || o.bestStreak !== undefined || o.xp !== undefined)) {
      var stats = root.document.createElement('div');
      stats.className = 'w10-3-game-stats';

      if (o.score !== undefined) {
        var s1 = root.document.createElement('span');
        s1.className = 'w10-3-game-stat';
        s1.textContent = 'ניקוד: ' + o.score;
        stats.appendChild(s1);
      }
      if (o.xp !== undefined) {
        var s2 = root.document.createElement('span');
        s2.className = 'w10-3-game-stat';
        s2.textContent = '+' + o.xp + ' XP';
        stats.appendChild(s2);
      }
      if (o.bestStreak !== undefined) {
        var s3 = root.document.createElement('span');
        s3.className = 'w10-3-game-stat';
        s3.textContent = 'רצף שיא: x' + o.bestStreak;
        stats.appendChild(s3);
      }
      card.appendChild(stats);
    }

    var btn = root.document.createElement('button');
    btn.type = 'button';
    btn.className = 'w10-3-game-btn';
    btn.textContent = o.buttonText || (mode === 'start' ? '▶ התחל משחק' : '↻ שחק שוב');
    btn.addEventListener('click', function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (typeof o.onAction === 'function') {
        try {
          o.onAction();
        } catch (_e) {}
      }
    });

    card.appendChild(btn);
    overlay.appendChild(card);
    containerEl.appendChild(overlay);
    return overlay;
  }

  /* =========================================================================
   * 5. MICRO-VIDEO AUTO-SYNC WITH HUMAN VOICES STUDIO
   * ========================================================================= */
  function extractChapterNumber(payload, containerEl) {
    if (payload && typeof payload === 'object') {
      var direct = payload.chapterNum || payload.chapter || payload.chapterNumber;
      if (typeof direct === 'number' && direct >= 1 && direct <= 20) return Math.floor(direct);
      if (typeof direct === 'string') {
        var dm = direct.match(/(\d{1,2})/);
        if (dm) return Math.max(1, Math.min(20, parseInt(dm[1], 10)));
      }
      var clipStr = String(payload.clipId || payload.videoId || payload.id || payload.title || '');
      var cm = clipStr.match(/(?:ch|chapter|mv_ch|פרק)[\s_-]*0?(\d{1,2})/i) || clipStr.match(/^0?(\d{1,2})[_-]/);
      if (cm) return Math.max(1, Math.min(20, parseInt(cm[1], 10)));
    }

    if (containerEl && containerEl.getAttribute) {
      var attrCh = containerEl.getAttribute('data-chapter') || containerEl.getAttribute('data-clip-id') || '';
      var am = attrCh.match(/(\d{1,2})/);
      if (am) return Math.max(1, Math.min(20, parseInt(am[1], 10)));
      var txt = (containerEl.textContent || '').slice(0, 200);
      var tm = txt.match(/פרק\s*0?(\d{1,2})/);
      if (tm) return Math.max(1, Math.min(20, parseInt(tm[1], 10)));
    }

    return state.lastChapterNum || 1;
  }

  function resetActiveVoiceButton() {
    if (state.activeVoiceButton) {
      var ch = state.activeVoiceButton.getAttribute('data-chapter') || '1';
      state.activeVoiceButton.classList.remove('is-playing');
      state.activeVoiceButton.textContent = '🎙️ הפעל קריינות אנושית (פרק ' + ch + ')';
      state.activeVoiceButton = null;
    }
  }

  function attachHumanVoiceSyncBar(targetContainer, chapterNum) {
    if (!hasDom() || !targetContainer) return null;
    injectStyles();

    var ch = Math.max(1, Math.min(20, Number(chapterNum) || 1));
    state.lastChapterNum = ch;

    var existing = targetContainer.querySelector('.w10-3-voice-sync-bar');
    if (existing) {
      var existingBtn = existing.querySelector('.w10-3-voice-sync-btn');
      if (existingBtn) {
        existingBtn.setAttribute('data-chapter', String(ch));
        if (!existingBtn.classList.contains('is-playing')) {
          existingBtn.textContent = '🎙️ הפעל קריינות אנושית (פרק ' + ch + ')';
        }
      }
      return existing;
    }

    var bar = root.document.createElement('div');
    bar.className = 'w10-3-voice-sync-bar';
    bar.setAttribute('data-chapter', String(ch));

    var label = root.document.createElement('span');
    label.className = 'w10-3-voice-sync-label';
    label.textContent = '🎧 קריינות אולפן אנושית מסונכרנת לפרק ' + ch;

    var btn = root.document.createElement('button');
    btn.type = 'button';
    btn.className = 'w10-3-voice-sync-btn';
    btn.setAttribute('data-chapter', String(ch));
    btn.textContent = '🎙️ הפעל קריינות אנושית (פרק ' + ch + ')';

    btn.addEventListener('click', function () {
      var studio = getHumanVoicesStudio();
      var currentCh = parseInt(btn.getAttribute('data-chapter') || String(ch), 10) || ch;

      if (btn.classList.contains('is-playing')) {
        if (studio && typeof studio.stop === 'function') studio.stop();
        resetActiveVoiceButton();
        return;
      }

      resetActiveVoiceButton();
      if (!studio) {
        label.textContent = '🎧 אולפן הקולות האנושיים עדיין בטעינה עבור פרק ' + currentCh;
        return;
      }

      var started = studio.playChapterMicroVideo(currentCh, {
        rate: state.playbackRate,
        onEnd: function () {
          resetActiveVoiceButton();
        }
      });

      if (started !== false) {
        btn.classList.add('is-playing');
        btn.textContent = '⏹ עצור קריינות (פרק ' + currentCh + ')';
        state.activeVoiceButton = btn;
      } else {
        label.textContent = '🎧 אין הקלטת מיקרו-וידאו זמינה לפרק ' + currentCh;
      }
    });

    bar.appendChild(label);
    bar.appendChild(btn);

    var controlsAnchor = targetContainer.querySelector('.w9mv-controls');
    if (controlsAnchor && controlsAnchor.parentNode) {
      controlsAnchor.parentNode.insertBefore(bar, controlsAnchor.nextSibling);
    } else {
      targetContainer.appendChild(bar);
    }

    state.microVideoSyncCount += 1;
    return bar;
  }

  function handleVideoEvent(payload) {
    if (!hasDom()) return;
    var container = (payload && (payload.container || payload.containerEl || payload.el)) || null;
    if (!container) {
      container = root.document.querySelector('.w9mv-card, .w9mv-stage, [data-microvideo], .micro-video-player');
    }
    var ch = extractChapterNumber(payload, container);
    if (container) {
      attachHumanVoiceSyncBar(container, ch);
    }
  }

  function scanMicroVideosInDom() {
    if (!hasDom()) return;
    var nodes = root.document.querySelectorAll('.w9mv-controls');
    for (var i = 0; i < nodes.length; i++) {
      var card = nodes[i].parentNode;
      if (card && !card.querySelector('.w10-3-voice-sync-bar')) {
        var ch = extractChapterNumber(null, card);
        attachHumanVoiceSyncBar(card, ch);
      }
    }
  }

  function startDomObserver() {
    if (!hasDom() || typeof root.MutationObserver !== 'function' || state.observer) return;
    var pending = false;
    state.observer = new root.MutationObserver(function () {
      if (pending) return;
      pending = true;
      scheduleTimer(function () {
        pending = false;
        scanMicroVideosInDom();
      }, 120);
    });
    state.observer.observe(root.document.body, { childList: true, subtree: true });
  }

  /* =========================================================================
   * 6. SETTINGS & EVENT BUS WIRING
   * ========================================================================= */
  function applySettings(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    var src = cfg.settings && typeof cfg.settings === 'object' ? cfg.settings : cfg;
    if (typeof cfg.reducedMotion === 'boolean') {
      state.reducedMotion = cfg.reducedMotion;
    } else if (typeof src.reducedMotion === 'boolean') {
      state.reducedMotion = src.reducedMotion;
    } else if (src.motionLevel === 'reduced' || cfg.motionLevel === 'reduced') {
      state.reducedMotion = true;
    } else if (src.motionLevel === 'full' || src.motionLevel === 'standard' || cfg.motionLevel === 'full') {
      state.reducedMotion = false;
    }

    if (typeof src.playbackRate === 'number' && src.playbackRate > 0) {
      state.playbackRate = src.playbackRate;
    }

    if (state.reducedMotion) {
      state.particles = [];
      clearCanvas();
      stopRafLoop();
    }
  }

  function subscribe(eventName, handler) {
    if (!state.bus || typeof state.bus.on !== 'function') return;
    var unsub = state.bus.on(eventName, handler);
    if (typeof unsub === 'function') {
      state.unsubs.push(unsub);
    } else if (typeof state.bus.off === 'function') {
      state.unsubs.push(function () {
        state.bus.off(eventName, handler);
      });
    }
  }

  /* =========================================================================
   * 7. WAVE 9/10 CONTRACT (init, mount, cleanup, getHealthStatus)
   * ========================================================================= */
  function init(config) {
    if (state.initialized) cleanup();
    var cfg = config || {};

    state.bus = getBus(cfg.eventBus);
    state.reducedMotion = typeof cfg.reducedMotion === 'boolean'
      ? cfg.reducedMotion
      : detectSystemReducedMotion();
    if (typeof cfg.maxParticles === 'number' && cfg.maxParticles >= 20) {
      state.maxParticles = Math.min(300, Math.floor(cfg.maxParticles));
    }

    ensureOverlayElements();
    startDomObserver();
    scanMicroVideosInDom();

    subscribe('settings:changed', applySettings);
    subscribe('voice:rateChanged', function (p) {
      if (p && typeof p.rate === 'number' && p.rate > 0) state.playbackRate = p.rate;
    });
    subscribe('voice:speakEnd', function () {
      resetActiveVoiceButton();
    });
    subscribe('question:answered', handleAnswerEvent);
    subscribe('mcq:validated', handleAnswerEvent);
    subscribe('topic:completed', handleTopicCompleted);
    subscribe('game:completed', handleGameCompleted);
    subscribe('game:hit', function (p) {
      if (p && p.targetEl) triggerSuccessGlow(p.targetEl);
      spawnParticles('correct', p && p.x, p && p.y);
    });
    subscribe('game:miss', function (p) {
      state.currentStreak = 0;
      if (p && p.targetEl) triggerErrorShake(p.targetEl);
    });
    subscribe('video:play', handleVideoEvent);
    subscribe('microvideo:ready', handleVideoEvent);
    subscribe('microvideo:open', handleVideoEvent);

    state.initialized = true;
    return api;
  }

  function mount(containerEl, opts) {
    if (!state.initialized) init(opts || {});
    ensureOverlayElements();
    state.mounted = true;

    if (containerEl && opts && opts.mode === 'game') {
      return enhanceGameContainer(containerEl, opts);
    }
    if (containerEl && opts && opts.mode === 'microvideo') {
      return attachHumanVoiceSyncBar(containerEl, extractChapterNumber(opts, containerEl));
    }
    return api;
  }

  function cleanup() {
    stopRafLoop();
    clearAllTimers();
    state.particles = [];
    clearCanvas();

    for (var i = 0; i < state.unsubs.length; i++) {
      try {
        state.unsubs[i]();
      } catch (_e) {}
    }
    state.unsubs = [];

    if (state.observer) {
      try {
        state.observer.disconnect();
      } catch (_e) {}
      state.observer = null;
    }

    if (state.resizeHandler && typeof root.removeEventListener === 'function') {
      try {
        root.removeEventListener('resize', state.resizeHandler);
      } catch (_e) {}
      state.resizeHandler = null;
    }

    if (state.canvas && state.canvas.parentNode) {
      state.canvas.parentNode.removeChild(state.canvas);
    }
    state.canvas = null;
    state.ctx = null;

    if (state.floaterLayer && state.floaterLayer.parentNode) {
      state.floaterLayer.parentNode.removeChild(state.floaterLayer);
    }
    state.floaterLayer = null;
    state.activeFloaters = 0;
    state.currentStreak = 0;
    resetActiveVoiceButton();

    state.mounted = false;
    state.initialized = false;
  }

  function getHealthStatus() {
    return {
      ok: state.initialized,
      version: MODULE_VERSION,
      agentId: MODULE_AGENT_ID,
      initialized: state.initialized,
      mounted: state.mounted,
      reducedMotion: state.reducedMotion,
      rafActive: state.rafId !== null,
      activeParticles: state.particles.length,
      currentStreak: state.currentStreak,
      bestStreak: state.bestStreak,
      gameJuiceAttached: state.gameJuiceCount,
      microVideoSyncCount: state.microVideoSyncCount,
      humanVoicesAvailable: !!getHumanVoicesStudio()
    };
  }

  var api = {
    version: MODULE_VERSION,
    agentId: MODULE_AGENT_ID,
    init: init,
    mount: mount,
    cleanup: cleanup,
    getHealthStatus: getHealthStatus,
    spawnParticles: spawnParticles,
    showFloater: showFloater,
    enhanceGameContainer: enhanceGameContainer,
    showGameOverlay: showGameOverlay,
    triggerSuccessGlow: triggerSuccessGlow,
    triggerErrorShake: triggerErrorShake,
    attachHumanVoiceSyncBar: attachHumanVoiceSyncBar
  };

  root.OpenU.Wave10.UltraPolishAnimationsAndGames = api;
})(typeof window !== 'undefined' ? window : globalThis);
