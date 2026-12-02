/**
 * OpenU Quest v8.2 Flagship — Cumulative Vertical Dialogue Feed Player
 * Agent 02 | Namespace: window.OpenU.Wave8.DialogueFeedPlayer
 * Features:
 *  - Cumulative Vertical Conversation Thread (Avital -> Yair -> Maayan in ONE smooth screen)
 *  - Thread Spine & Reply Quote Pills + 180ms Live Typing Indicator
 *  - 5 High-Res Cast Profiles (Avital, Yair, Maayan, Dino, Prof. Yossi) + Nano-Banana WebP support
 *  - 5 Studio 60FPS Interactive Labs embedded inside Maayan's turns (with live reactive commentary!)
 *  - 3 Question Formats in Questions Arena (Animated MCQ + X-Ray SVG, Pair Matching, Exam Trap) + Confetti
 *  - Bookmarks Drawer, Quick Exam Summary, Spotlight Mode, Voice Read-Aloud, EventBus & Zero-Leak Cleanup
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  OpenU.Wave8 = OpenU.Wave8 || {};

  if (!OpenU.EventBus) {
    const listeners = Object.create(null);
    OpenU.EventBus = {
      on(event, fn) {
        if (!listeners[event]) listeners[event] = new Set();
        listeners[event].add(fn);
        return () => listeners[event] && listeners[event].delete(fn);
      },
      off(event, fn) {
        if (listeners[event]) listeners[event].delete(fn);
      },
      emit(event, payload) {
        if (!listeners[event]) return;
        listeners[event].forEach((fn) => {
          try { fn(payload); } catch (_) {}
        });
      }
    };
  }

  // 1. Zero Meta-Text Sanitizer & BiDi Isolation
  const FORBIDDEN_PATTERNS = [
    /בגובה העיניים/g, /#ffffff/gi, /-36px/gi, /היסט אגודל/g,
    /פתח דוגמת קרנל/g, /מוקש מבחן וסינתזה/g, /Hot-Retry/gi,
    /\bFSRS\b/g, /\b60FPS\b/gi, /זורם זורם/g, /\b24\/7\b/g
  ];

  function sanitizeUiText(input) {
    let s = String(input == null ? '' : input);
    s = s.replace(/חוטי ליבה/g, 'תהליכונים').replace(/חוט ליבה/g, 'תהליכון');
    for (let i = 0; i < FORBIDDEN_PATTERNS.length; i++) s = s.replace(FORBIDDEN_PATTERNS[i], '');
    return s.replace(/\s{2,}/g, ' ').trim();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function wrapLtr(text) {
    return '<span dir="ltr" style="unicode-bidi: isolate; font-weight: 700;">' + escapeHtml(text) + '</span>';
  }

  // 2. Deterministic Zero-Leak Lifecycle Registry
  function createResourceRegistry() {
    const rafs = new Set(), intervals = new Set(), timeouts = new Set(), cleanups = [];
    let destroyed = false;
    return {
      isDestroyed() { return destroyed; },
      raf(fn) {
        if (destroyed) return 0;
        const id = global.requestAnimationFrame((ts) => { rafs.delete(id); if (!destroyed) fn(ts); });
        rafs.add(id);
        return id;
      },
      setTimeout(fn, ms) {
        if (destroyed) return 0;
        const id = global.setTimeout(() => { timeouts.delete(id); if (!destroyed) fn(); }, ms);
        timeouts.add(id);
        return id;
      },
      setInterval(fn, ms) {
        if (destroyed) return 0;
        const id = global.setInterval(() => { if (!destroyed) fn(); }, ms);
        intervals.add(id);
        return id;
      },
      on(el, evt, fn, opts) {
        if (!el || destroyed) return;
        el.addEventListener(evt, fn, opts);
        cleanups.push(() => el.removeEventListener(evt, fn, opts));
      },
      addCleanup(fn) { if (typeof fn === 'function') cleanups.push(fn); },
      destroy() {
        destroyed = true;
        rafs.forEach((id) => global.cancelAnimationFrame(id));
        intervals.forEach((id) => global.clearInterval(id));
        timeouts.forEach((id) => global.clearTimeout(id));
        rafs.clear(); intervals.clear(); timeouts.clear();
        while (cleanups.length) { try { cleanups.pop()(); } catch (_) {} }
      }
    };
  }

  // 3. Five Cast Profiles (Name Only on Screen, Zero Role Meta-Labels)
  const CAST_PROFILES = {
    avital: {
      id: 'avital', nameHe: 'אביטל', side: 'right',
      accent: '#0284c7', border: '#38bdf8', bg: '#f0f9ff',
      typingHe: 'אביטל ממשיכה להסביר...', speech: { pitch: 1.12, rate: 1.02 },
      svg: '<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><path d="M15 50 C17 37 47 37 49 50" fill="#0284c7"/><circle cx="32" cy="25" r="11" fill="#fde68a"/><path d="M19 24 C19 11 45 11 45 24 C42 18 22 18 19 24 Z" fill="#7c2d12"/><circle cx="28" cy="25" r="1.9" fill="#0f172a"/><circle cx="36" cy="25" r="1.9" fill="#0f172a"/><path d="M27.5 30 Q32 33.5 36.5 30" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    yair: {
      id: 'yair', nameHe: 'יאיר', side: 'left',
      accent: '#7c3aed', border: '#a78bfa', bg: '#f5f3ff',
      typingHe: 'יאיר מגיב ומחדד...', speech: { pitch: 0.94, rate: 1.04 },
      svg: '<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/><path d="M15 50 C17 37 47 37 49 50" fill="#6d28d9"/><circle cx="32" cy="25" r="11" fill="#fed7aa"/><path d="M20 22 C21 12 43 12 44 22 Z" fill="#1e293b"/><rect x="23.5" y="22" width="7" height="4.8" rx="1.6" fill="none" stroke="#1e293b" stroke-width="1.8"/><rect x="33.5" y="22" width="7" height="4.8" rx="1.6" fill="none" stroke="#1e293b" stroke-width="1.8"/><line x1="30.5" y1="24.2" x2="33.5" y2="24.2" stroke="#1e293b" stroke-width="1.6"/><path d="M28 31 Q32 33.5 36 31" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    maayan: {
      id: 'maayan', nameHe: 'מעיין', side: 'right',
      accent: '#ec4899', border: '#f472b6', bg: '#fdf2f8',
      typingHe: 'מעיין מפעילה את ההדמיה...', speech: { pitch: 1.28, rate: 1.08 },
      svg: '<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fce7f3" stroke="#ec4899" stroke-width="3"/><path d="M16 50 C18 39 46 39 48 50" fill="#db2777"/><circle cx="19" cy="21" r="5.5" fill="#78350f"/><circle cx="45" cy="21" r="5.5" fill="#78350f"/><circle cx="32" cy="27" r="11" fill="#fde68a"/><path d="M21 24 C22 14 42 14 43 24 C40 19 24 19 21 24 Z" fill="#78350f"/><rect x="22" y="15" width="8.5" height="5" rx="2.5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><rect x="33.5" y="15" width="8.5" height="5" rx="2.5" fill="#fbbf24" stroke="#d97706" stroke-width="1.4"/><circle cx="28" cy="27" r="2.1" fill="#0f172a"/><circle cx="36" cy="27" r="2.1" fill="#0f172a"/><path d="M27 32 Q32 36.5 37 32" fill="none" stroke="#be185d" stroke-width="2.2" stroke-linecap="round"/></svg>'
    },
    dino: {
      id: 'dino', nameHe: 'דינו', side: 'left',
      accent: '#16a34a', border: '#4ade80', bg: '#f0fdf4',
      typingHe: 'דינו מכין שאלה...', speech: { pitch: 1.18, rate: 1.06 },
      svg: '<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><path d="M19 50 C19 36 45 36 45 50" fill="#22c55e"/><ellipse cx="32" cy="27" rx="13" ry="11" fill="#4ade80"/><path d="M24 15 L27 10 L30 15 M32 14 L35 9 L38 14" stroke="#15803d" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="27" cy="25" r="2.2" fill="#0f172a"/><circle cx="37" cy="25" r="2.2" fill="#0f172a"/><path d="M27 31 Q32 35 37 31" fill="none" stroke="#14532d" stroke-width="2.2" stroke-linecap="round"/></svg>'
    },
    yossi: {
      id: 'yossi', nameHe: 'פרופ׳ יוסי', side: 'right',
      accent: '#b45309', border: '#f59e0b', bg: '#fffbeb',
      typingHe: 'פרופ׳ יוסי מנסח שאלת בחינה...', speech: { pitch: 0.84, rate: 0.96 },
      svg: '<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><path d="M15 50 C17 37 47 37 49 50" fill="#92400e"/><circle cx="32" cy="25" r="11" fill="#fde68a"/><path d="M21 21 C24 14 40 14 43 21" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><circle cx="27.5" cy="24.5" r="2.9" fill="none" stroke="#0f172a" stroke-width="1.6"/><circle cx="36.5" cy="24.5" r="2.9" fill="none" stroke="#0f172a" stroke-width="1.6"/><line x1="30.4" y1="24.5" x2="33.6" y2="24.5" stroke="#0f172a" stroke-width="1.5"/><path d="M26 32 Q32 37 38 32" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/></svg>'
    }
  };

  let registeredSprites = {};

  function setCharacterSprites(spriteMap) {
    if (spriteMap && typeof spriteMap === 'object') {
      registeredSprites = Object.assign({}, registeredSprites, spriteMap);
    }
  }

  function getCharacterAvatarHtml(charId, pose) {
    const prof = CAST_PROFILES[charId] || CAST_PROFILES.avital;
    // 1. Agent 03 NanoBananaCastStudio hook (150+ poses)
    const studio = OpenU.Wave8 && OpenU.Wave8.NanoBananaCastStudio;
    if (studio) {
      let url = null;
      if (typeof studio.getPoseDataUrl === 'function') {
        url = studio.getPoseDataUrl(charId, pose || 'default');
      } else if (typeof studio.resolvePose === 'function') {
        const res = studio.resolvePose({ characterId: charId, emotion: pose || 'default', context: 'dialogue' });
        url = res && res.src ? res.src : null;
      }
      if (url) return '<img class="df8-avatar-img df8-pop-sprite" src="' + escapeHtml(url) + '" alt="' + escapeHtml(prof.nameHe) + '" />';
    }
    // 2. Registered high-res WebP sprites (including Maayan Nano-Banana die-cut stickers!)
    const sp = registeredSprites[charId];
    if (sp) {
      const src = (pose && sp[pose]) || sp.default || sp.point_excited || sp.celebrate;
      if (src) return '<img class="df8-avatar-img" src="' + escapeHtml(src) + '" alt="' + escapeHtml(prof.nameHe) + '" />';
    }
    return prof.svg;
  }

  // 4. Studio Procedural Audio & Voice Bridge (Delegates to Agent 12 when loaded)
  function createAudioBridge() {
    let ctx = null, muted = false;
    function ensureCtx() {
      if (muted) return null;
      try {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        return ctx;
      } catch (_) { return null; }
    }
    function tone(freq, dur, type, vol, delaySec) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + (delaySec || 0);
      const osc = c.createOscillator(), g = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol || 0.09, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g); g.connect(c.destination);
      osc.start(now); osc.stop(now + dur + 0.02);
    }
    return {
      setMuted(m) { muted = !!m; if (muted) this.stopSpeech(); },
      isMuted() { return muted; },
      playPop(charId) {
        const ext = OpenU.Wave8 && OpenU.Wave8.AudioVoiceAndMusic;
        if (ext && typeof ext.playCharacterChime === 'function' && !muted) {
          try { ext.playCharacterChime(charId); return; } catch (_) {}
        }
        const m = { avital: 523.25, yair: 440, maayan: 659.25, dino: 587.33, yossi: 349.23 };
        const f = m[charId] || 523.25;
        tone(f, 0.09, 'triangle', 0.08, 0);
        tone(f * 1.25, 0.11, 'sine', 0.06, 0.05);
      },
      playSparkle(step) {
        const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
        tone(notes[Math.min(notes.length - 1, step || 0)], 0.12, 'triangle', 0.09, 0);
      },
      playCorrect() {
        tone(523.25, 0.12, 'triangle', 0.11, 0);
        tone(659.25, 0.14, 'triangle', 0.11, 0.07);
        tone(783.99, 0.18, 'sine', 0.1, 0.14);
      },
      playWrong() {
        tone(220, 0.15, 'triangle', 0.1, 0);
        tone(175, 0.18, 'sine', 0.09, 0.08);
      },
      playCelebrate() {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.22, 'triangle', 0.1, i * 0.08));
      },
      stopSpeech() { try { if (global.speechSynthesis) global.speechSynthesis.cancel(); } catch (_) {} },
      speak(charId, htmlText) {
        if (muted) return;
        const plain = String(htmlText || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (!plain) return;
        OpenU.EventBus.emit('character:speak', { character: charId, text: plain });
        const ext = OpenU.Wave8 && OpenU.Wave8.AudioVoiceAndMusic;
        if (ext && typeof ext.speakAsCharacter === 'function') {
          try { ext.speakAsCharacter(charId, plain); return; } catch (_) {}
        }
        try {
          if (!global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') return;
          global.speechSynthesis.cancel();
          const u = new global.SpeechSynthesisUtterance(plain);
          u.lang = 'he-IL';
          const prof = (CAST_PROFILES[charId] || CAST_PROFILES.avital).speech;
          u.pitch = prof.pitch; u.rate = prof.rate;
          global.speechSynthesis.speak(u);
        } catch (_) {}
      },
      haptic(pattern) {
        try {
          const nav = global.navigator;
          const active = !nav || !nav.userActivation || nav.userActivation.hasBeenActive;
          if (nav && active && typeof nav.vibrate === 'function') nav.vibrate(pattern || 14);
        } catch (_) {}
      }
    };
  }
  // 5. Five Studio-Grade 60FPS Interactive Labs Embedded Inside Maayan's Turns
  function roundRect(ctx, x, y, w, h, r, fill, stroke, lw) {
    ctx.beginPath();
    const rad = Math.min(r || 8, w / 2, h / 2);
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
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw) {
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw || 2.2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const a = Math.atan2(y2 - y1, x2 - x1), l = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - l * Math.cos(a - 0.45), y2 - l * Math.sin(a - 0.45));
    ctx.lineTo(x2 - l * Math.cos(a + 0.45), y2 - l * Math.sin(a + 0.45));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function mountEmbeddedMedia(hostEl, turn, reg, audio) {
    const hasVideo = !!(turn.mediaId && OpenU.Wave8.AnimatedVideoClipsStudio && typeof OpenU.Wave8.AnimatedVideoClipsStudio.mount === 'function');
    const hasSim = !!(turn.simId && OpenU.Wave8.InteractiveSimsMaster && typeof OpenU.Wave8.InteractiveSimsMaster.mount === 'function');
    const rawSvg = turn.inlineVisualSvg || turn.animatedSvgHtml || '';
    const hasSvg = !!(rawSvg && rawSvg.indexOf('<svg') !== -1);

    if (hasVideo || hasSim || hasSvg) {
      const tabs = [];
      if (hasSim) tabs.push({ id: 'sim', label: '🧪 סימולציה חיה' });
      if (hasVideo) tabs.push({ id: 'video', label: '🎬 סרטון מעיין' });
      if (hasSvg) tabs.push({ id: 'svg', label: '📊 תרשים גרפי' });

      hostEl.innerHTML =
        '<div class="df8-media-card w8-sim-surface" style="background:#ffffff!important;color:#0f172a!important;">' +
          (tabs.length > 1
            ? '<div class="df8-media-tabs">' + tabs.map((t, idx) =>
                '<button type="button" class="df8-media-tab' + (idx === 0 ? ' active' : '') + '" data-mtab="' + t.id + '">' + t.label + '</button>'
              ).join('') + '</div>'
            : '') +
          '<div class="df8-media-stage w8-sim-surface" style="background:#ffffff!important;color:#0f172a!important;"></div>' +
        '</div>';

      const stage = hostEl.querySelector('.df8-media-stage');
      let currentInstCleanup = null;

      function clearCurrent() {
        if (typeof currentInstCleanup === 'function') {
          try { currentInstCleanup(); } catch (_) {}
          currentInstCleanup = null;
        }
        stage.innerHTML = '';
      }
      reg.addCleanup(clearCurrent);

      function activateTab(tabId) {
        clearCurrent();
        hostEl.querySelectorAll('.df8-media-tab').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-mtab') === tabId);
        });
        if (tabId === 'sim' && hasSim) {
          const inst = OpenU.Wave8.InteractiveSimsMaster.mount(stage, { simId: turn.simId });
          if (inst && typeof inst.cleanup === 'function') currentInstCleanup = () => inst.cleanup();
        } else if (tabId === 'video' && hasVideo) {
          OpenU.EventBus.emit('video:play', { clipId: turn.mediaId, mediaId: turn.mediaId });
          const inst = OpenU.Wave8.AnimatedVideoClipsStudio.mount(stage, { clipId: turn.mediaId, mediaId: turn.mediaId, autoplay: false });
          if (inst && typeof inst.cleanup === 'function') currentInstCleanup = () => inst.cleanup();
        } else if (tabId === 'svg' && hasSvg) {
          stage.innerHTML = '<div class="df8-svg-box" style="background:#ffffff;padding:10px;border-radius:12px;overflow-x:auto;">' + rawSvg + '</div>';
        }
      }

      hostEl.querySelectorAll('.df8-media-tab').forEach((b) => {
        reg.on(b, 'click', () => activateTab(b.getAttribute('data-mtab')));
      });
      activateTab(tabs[0].id);
      return;
    }

    const simId = turn.simId || 'sim_1_1';
    hostEl.innerHTML =
      '<div class="df8-media-card">' +
        '<div class="df8-media-canvas-wrap"><canvas class="df8-media-canvas"></canvas></div>' +
        '<div class="df8-maayan-live-tip" aria-live="polite"></div>' +
        '<div class="df8-media-controls"></div>' +
      '</div>';

    const canvas = hostEl.querySelector('.df8-media-canvas');
    const tipEl = hostEl.querySelector('.df8-maayan-live-tip');
    const ctrls = hostEl.querySelector('.df8-media-controls');
    const dpr = Math.min(2, global.devicePixelRatio || 1);
    const h = 220;
    let w = 460;
    function resizeCanvas() {
      const wrapW = (canvas.parentElement && canvas.parentElement.clientWidth) || (hostEl.clientWidth - 24) || 320;
      w = Math.max(220, Math.round(wrapW));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = '100%';
      canvas.style.height = h + 'px';
      const c = canvas.getContext('2d');
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      return c;
    }
    let ctx = resizeCanvas();
    reg.on(global, 'resize', () => { ctx = resizeCanvas(); });
    reg.raf(() => { ctx = resizeCanvas(); });

    if (simId === 'sim_1_1') {
      // Lab 1: 3-Layer Extended Machine Animated Explainer with live Scrubber & Clickable Layer Focus
      let playing = true, prog = 0, focus = 0;
      const layerNotes = [
        'שכבת האפליקציות (User Mode): תוכניות רגילות אינן נוגעות בחומרה ישירות — הן שולחות בקשת read().',
        'שכבת מערכת ההפעלה (Kernel Mode): הקרנל בודק הרשאות ומתרגם את הבקשה לפקודות בקר הדיסק.',
        'שכבת החומרה: המעבד והדיסק מבצעים את הקריאה ומחזירים פסיקה למעלה!'
      ];
      tipEl.textContent = 'מעיין: ' + layerNotes[0];
      ctrls.innerHTML =
        '<button type="button" class="df8-mini-btn" data-act="toggle">⏸ השהה</button>' +
        '<button type="button" class="df8-mini-btn" data-act="step">שכבה הבאה ↓</button>' +
        '<input type="range" class="df8-scrubber" min="0" max="100" value="0" aria-label="ציר זמן אנימציה" />';
      const btnT = ctrls.querySelector('[data-act="toggle"]');
      const btnS = ctrls.querySelector('[data-act="step"]');
      const scrub = ctrls.querySelector('.df8-scrubber');

      reg.on(btnT, 'click', () => { playing = !playing; btnT.textContent = playing ? '⏸ השהה' : '▶ נגן'; audio.playPop('maayan'); });
      reg.on(btnS, 'click', () => { playing = false; btnT.textContent = '▶ נגן'; focus = (focus + 1) % 3; prog = focus / 3 + 0.1; scrub.value = String(Math.round(prog * 100)); tipEl.textContent = 'מעיין: ' + layerNotes[focus]; audio.playPop('maayan'); });
      reg.on(scrub, 'input', () => { playing = false; btnT.textContent = '▶ נגן'; prog = Number(scrub.value) / 100; focus = Math.min(2, Math.floor(prog * 3)); tipEl.textContent = 'מעיין: ' + layerNotes[focus]; });

      let last = 0;
      function draw1(ts) {
        if (reg.isDestroyed() || !canvas.isConnected) return;
        const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
        last = ts;
        if (playing) {
          prog = (prog + dt * 0.11) % 1;
          const nf = Math.min(2, Math.floor(prog * 3));
          if (nf !== focus) { focus = nf; tipEl.textContent = 'מעיין: ' + layerNotes[focus]; }
          scrub.value = String(Math.round(prog * 100));
        }
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        const layers = [
          { title: 'יישומי משתמש (User Apps)', sub: 'Browser • Editor • Shell', bg: '#e0f2fe', stroke: '#0284c7', fg: '#0c4a6e' },
          { title: 'מערכת ההפעלה (OS Kernel — Ring 0)', sub: 'Syscalls • Scheduler • MMU • Drivers', bg: '#ede9fe', stroke: '#7c3aed', fg: '#4c1d95' },
          { title: 'חומרה פיזית (Hardware)', sub: 'CPU • RAM • SSD • I/O Bus', bg: '#dcfce7', stroke: '#16a34a', fg: '#14532d' }
        ];
        layers.forEach((L, i) => {
          const y = 14 + i * 66;
          const hot = i === focus;
          roundRect(ctx, 8, y, w - 34, 52, 13, L.bg, L.stroke, hot ? 3.2 : 1.5);
          ctx.fillStyle = L.fg; ctx.font = (hot ? '800 ' : '700 ') + '13px system-ui, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(L.title, 8 + (w - 34) / 2, y + 23, w - 48);
          ctx.font = '600 11px monospace'; ctx.fillStyle = '#475569';
          ctx.fillText(L.sub, 8 + (w - 34) / 2, y + 41, w - 48);
        });
        // Animated packet highway on right
        const hx = w - 12;
        ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(hx, 34); ctx.lineTo(hx, 186); ctx.stroke();
        const py = 34 + (prog < 0.5 ? prog * 2 : (1 - prog) * 2) * 152;
        ctx.fillStyle = '#ec4899'; ctx.beginPath(); ctx.arc(hx, py, 7, 0, Math.PI * 2); ctx.fill();
        reg.raf(draw1);
      }
      reg.raf(draw1);
    } else if (simId === 'sim_1_6') {
      // Lab 2: Interactive TRAP & read(fd, buf, nbytes) Mode Switcher
      let step = 0, t = 0;
      const steps = [
        { mode: 'user', badge: 'PSW=1 (User)', text: 'שלב 1: תוכנית המשתמש דוחפת (nbytes, buf, fd) למחסנית וקוראת ל-read().' },
        { mode: 'trap', badge: 'TRAP -> Gate', text: 'שלב 2: ספריית C טוענת את מספר הקריאה ומבצעת פקודת TRAP חומרתית.' },
        { mode: 'kernel', badge: 'PSW=0 (Kernel)', text: 'שלב 3: החומרה הופכת את סיבית המצב ל-0 וקופצת אל טבלת קריאות המערכת.' },
        { mode: 'kernel', badge: 'sys_read()', text: 'שלב 4: הקרנל קורא את הנתונים מהדיסק ומעתיק בבטחה אל buf.' },
        { mode: 'user', badge: 'IRET -> PSW=1', text: 'שלב 5: הקרנל מחזיר את השליטה לתוכנית במצב משתמש עם מספר הבתים שנקראו.' }
      ];
      tipEl.textContent = 'מעיין: ' + steps[0].text;
      ctrls.innerHTML =
        '<button type="button" class="df8-mini-btn" data-act="next">שלב הבא ב-TRAP ←</button>' +
        '<button type="button" class="df8-mini-btn" data-act="reset">התחל מחדש</button>';
      reg.on(ctrls.querySelector('[data-act="next"]'), 'click', () => { step = (step + 1) % steps.length; tipEl.textContent = 'מעיין: ' + steps[step].text; audio.playPop('maayan'); });
      reg.on(ctrls.querySelector('[data-act="reset"]'), 'click', () => { step = 0; tipEl.textContent = 'מעיין: ' + steps[0].text; audio.playPop('maayan'); });
      let last = 0;
      function drawTrap(ts) {
        if (reg.isDestroyed() || !canvas.isConnected) return;
        const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
        last = ts; t += dt;
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        const s = steps[step];
        const uHot = s.mode === 'user', kHot = s.mode === 'kernel';
        roundRect(ctx, 18, 16, w - 36, 66, 14, uHot ? '#e0f2fe' : '#f8fafc', '#0284c7', uHot ? 3.2 : 1.5);
        roundRect(ctx, 18, 134, w - 36, 66, 14, kHot ? '#ede9fe' : '#f8fafc', '#7c3aed', kHot ? 3.2 : 1.5);
        ctx.fillStyle = '#0c4a6e'; ctx.font = '800 13px monospace'; ctx.textAlign = 'center';
        ctx.fillText('User Space • PSW Mode = 1', w / 2, 43, w - 48);
        ctx.font = '600 11.5px monospace'; ctx.fillStyle = '#475569';
        ctx.fillText('read(fd, buf, nbytes) | Stack Push', w / 2, 65, w - 48);
        ctx.fillStyle = '#4c1d95'; ctx.font = '800 13px monospace';
        ctx.fillText('Kernel Space • PSW Mode = 0', w / 2, 161, w - 48);
        ctx.font = '600 11.5px monospace'; ctx.fillStyle = '#475569';
        ctx.fillText('Syscall Dispatch Table -> sys_read()', w / 2, 183, w - 48);
        // Gate pill in middle
        const gPulse = s.mode === 'trap' ? Math.sin(t * 10) * 3 : 0;
        roundRect(ctx, w / 2 - 78, 92 + gPulse, 156, 32, 16, s.mode === 'trap' ? '#fef3c7' : '#fdf2f8', '#ec4899', 2.4);
        ctx.fillStyle = '#9d174d'; ctx.font = '800 12px monospace';
        ctx.fillText(s.badge, w / 2, 112 + gPulse);
        drawArrow(ctx, w / 2 - 96, 82, w / 2 - 96, 132, '#7c3aed', 2.4);
        drawArrow(ctx, w / 2 + 96, 132, w / 2 + 96, 82, '#16a34a', 2.4);
        reg.raf(drawTrap);
      }
      reg.raf(drawTrap);
    } else if (simId === 'sim_1_2') {
      // Lab 3: Multiprogramming CPU Utilization 1 - p^n Live Curve + Reactive Maayan Commentary
      let n = 4, p = 0.8;
      ctrls.innerHTML =
        '<label class="df8-slider-lbl">תהליכים (<span dir="ltr" style="unicode-bidi:isolate;">n=4</span>): <input type="range" id="df8-n" min="1" max="12" value="4" /></label>' +
        '<label class="df8-slider-lbl">המתנת I/O (<span dir="ltr" style="unicode-bidi:isolate;">p=80%</span>): <input type="range" id="df8-p" min="10" max="90" step="10" value="80" /></label>';
      const iN = ctrls.querySelector('#df8-n'), iP = ctrls.querySelector('#df8-p');
      function drawU() {
        const util = Math.round((1 - Math.pow(p, n)) * 100);
        if (util >= 85) tipEl.textContent = 'מעיין: וואו! ניצולת המעבד הגיעה ל-' + util + '% — המעבד כמעט לא נח לרגע!';
        else if (util <= 35) tipEl.textContent = 'מעיין: המעבד בטל רוב הזמן (' + util + '%). נסו להגדיל את n כדי לראות את הקפיצה!';
        else tipEl.textContent = 'מעיין: עם ' + n + ' תהליכים, ההסתברות שכולם ממתינים יחד יורדת ל-' + Math.round(Math.pow(p, n) * 100) + '%.';

        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 14px system-ui, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('ניצולת מעבד: 1 - p^n = ' + util + '%', w / 2, 26);
        const bw = Math.min(340, w - 56), bx = (w - bw) / 2;
        roundRect(ctx, bx, 38, bw, 24, 9, '#f1f5f9', '#cbd5e1', 1.5);
        roundRect(ctx, bx, 38, Math.max(12, (bw * util) / 100), 24, 9, util >= 75 ? '#22c55e' : (util >= 45 ? '#f59e0b' : '#ef4444'), null, 0);

        const gx = 36, gy = 192, gw = w - 72, gh = 104;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let k = 1; k <= 12; k++) {
          const u = 1 - Math.pow(p, k);
          const x = gx + ((k - 1) / 11) * gw, y = gy - u * gh;
          if (k === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const cx = gx + ((n - 1) / 11) * gw, cy = gy - (1 - Math.pow(p, n)) * gh;
        ctx.fillStyle = '#ec4899'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
      }
      reg.on(iN, 'input', () => { n = Number(iN.value); iN.parentElement.querySelector('span').textContent = 'n=' + n; drawU(); });
      reg.on(iP, 'input', () => { p = Number(iP.value) / 100; iP.parentElement.querySelector('span').textContent = 'p=' + Math.round(p * 100) + '%'; drawU(); });
      drawU();
    } else if (simId === 'sim_2_2') {
      // Lab 4: Threads (ULT vs KLT) Blocking Syscall Live Race Lab
      let model = 'ULT', blocked = false, prog = [0.1, 0.2, 0.15];
      tipEl.textContent = 'מעיין: ב-ULT הקרנל לא מכיר את התהליכונים. לחצו על "קריאה חוסמת ב-T1" וראו מה קורה ל-T2 ול-T3!';
      ctrls.innerHTML =
        '<button type="button" class="df8-mini-btn" data-act="mode">החלף מודל: ULT ⇄ KLT</button>' +
        '<button type="button" class="df8-mini-btn" data-act="block">בצע read() חוסם ב-T1</button>';
      reg.on(ctrls.querySelector('[data-act="mode"]'), 'click', () => {
        model = model === 'ULT' ? 'KLT' : 'ULT';
        blocked = false;
        tipEl.textContent = model === 'ULT'
          ? 'מעיין: עברנו ל-ULT (תהליכוני משתמש). נסו לבצע קריאה חוסמת ב-T1!'
          : 'מעיין: עברנו ל-KLT (תהליכוני גרעין)! עכשיו נסו לבצע קריאה חוסמת ב-T1 וראו את ההבדל!';
        audio.playPop('maayan');
      });
      reg.on(ctrls.querySelector('[data-act="block"]'), 'click', () => {
        blocked = !blocked;
        tipEl.textContent = blocked
          ? (model === 'ULT'
              ? 'מעיין: אוי! ב-ULT הקרנל חסם את התהליך כולו — גם T2 וגם T3 קפאו למרות שהם מוכנים לרוץ!'
              : 'מעיין: איזה קסם! ב-KLT רק T1 ממתין לדיסק, והקרנל ממשיך להריץ את T2 ואת T3 במקביל!')
          : 'מעיין: כל התהליכונים חזרו לרוץ!';
        audio.playPop('maayan');
      });
      let last = 0;
      function drawThreads(ts) {
        if (reg.isDestroyed() || !canvas.isConnected) return;
        const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
        last = ts;
        for (let i = 0; i < 3; i++) {
          const frozen = blocked && (model === 'ULT' || i === 0);
          if (!frozen) prog[i] = (prog[i] + dt * (0.28 + i * 0.06)) % 1;
        }
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        roundRect(ctx, 18, 12, w - 36, 30, 10, model === 'ULT' ? '#fef3c7' : '#dcfce7', model === 'ULT' ? '#d97706' : '#16a34a', 2);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 13px monospace'; ctx.textAlign = 'center';
        ctx.fillText('Model: ' + model + (blocked ? ' | T1 Blocked' : ' | All Running'), w / 2, 31, w - 48);
        ['T1 (read)', 'T2 (UI)', 'T3 (Calc)'].forEach((nm, i) => {
          const y = 58 + i * 52;
          const frozen = blocked && (model === 'ULT' || i === 0);
          roundRect(ctx, 20, y, w - 40, 38, 10, frozen ? '#fee2e2' : '#f0f9ff', frozen ? '#dc2626' : '#0284c7', 2);
          roundRect(ctx, 26, y + 6, Math.max(24, (w - 52) * prog[i]), 26, 7, frozen ? '#fca5a5' : '#38bdf8', null, 0);
          ctx.fillStyle = '#0f172a'; ctx.font = '800 12px monospace'; ctx.textAlign = 'center';
          ctx.fillText(nm + (frozen ? ' — BLOCKED' : ' — RUNNING'), w / 2, y + 23);
        });
        reg.raf(drawThreads);
      }
      reg.raf(drawThreads);
    } else {
      // Lab 5 (sim_3_3): MMU + TLB + Page Table & Live EAT Calculator
      let hitRate = 90, lastEvent = 'hit';
      ctrls.innerHTML =
        '<button type="button" class="df8-mini-btn" data-act="hit">סמלץ TLB Hit (110ns)</button>' +
        '<button type="button" class="df8-mini-btn" data-act="miss">סמלץ TLB Miss (210ns)</button>' +
        '<label class="df8-slider-lbl">שיעור פגיעה (<span dir="ltr" style="unicode-bidi:isolate;">90%</span>): <input type="range" id="df8-hr" min="50" max="99" value="90" /></label>';
      const inpHr = ctrls.querySelector('#df8-hr');
      function drawMmu() {
        const a = hitRate / 100;
        const eat = Math.round(a * (10 + 100) + (1 - a) * (10 + 100 + 100));
        tipEl.textContent = lastEvent === 'hit'
          ? 'מעיין: פגיעת TLB! חסכנו גישה לטבלת הדפים ב-RAM. זמן הגישה הממוצע (EAT) כרגע: ' + eat + 'ns.'
          : 'מעיין: החטאת TLB — נדרשו 2 גישות ל-RAM (טבלת דפים + הנתון עצמו). EAT נוכחי: ' + eat + 'ns.';
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        const bw = (w - 64) / 3;
        roundRect(ctx, 16, 26, bw, 86, 12, '#e0f2fe', '#0284c7', 2.2);
        roundRect(ctx, 32 + bw, 26, bw, 86, 12, lastEvent === 'hit' ? '#dcfce7' : '#fee2e2', lastEvent === 'hit' ? '#16a34a' : '#dc2626', 2.8);
        roundRect(ctx, 48 + bw * 2, 26, bw, 86, 12, lastEvent === 'miss' ? '#fef3c7' : '#f8fafc', '#d97706', lastEvent === 'miss' ? 2.8 : 1.5);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 12px monospace'; ctx.textAlign = 'center';
        ctx.fillText('CPU (VPN|Off)', 16 + bw / 2, 62);
        ctx.fillText('TLB (10ns)', 32 + bw * 1.5, 62);
        ctx.fillText('RAM (100ns)', 48 + bw * 2.5, 62);
        ctx.font = '700 11px monospace'; ctx.fillStyle = lastEvent === 'hit' ? '#15803d' : '#b91c1c';
        ctx.fillText(lastEvent === 'hit' ? 'HIT!' : 'MISS', 32 + bw * 1.5, 84);
        roundRect(ctx, 20, 134, w - 40, 62, 14, '#f5f3ff', '#7c3aed', 2);
        ctx.fillStyle = '#4c1d95'; ctx.font = '800 14px monospace';
        ctx.fillText('EAT = ' + eat + ' ns  (Hit: ' + hitRate + '%)', w / 2, 162, w - 52);
        ctx.font = '600 11.5px monospace'; ctx.fillStyle = '#475569';
        ctx.fillText('EAT = a*(10+100) + (1-a)*(10+200)', w / 2, 184, w - 52);
      }
      reg.on(ctrls.querySelector('[data-act="hit"]'), 'click', () => { lastEvent = 'hit'; audio.playCorrect(); drawMmu(); });
      reg.on(ctrls.querySelector('[data-act="miss"]'), 'click', () => { lastEvent = 'miss'; audio.playWrong(); drawMmu(); });
      reg.on(inpHr, 'input', () => { hitRate = Number(inpHr.value); inpHr.parentElement.querySelector('span').textContent = hitRate + '%'; drawMmu(); });
      drawMmu();
    }
  }
  // 6. Scoped CSS (v8.2 Studio Polish — Thread Spine, Bookmarks, Confetti, Spotlight)
  let stylesAdded = false;
  function injectStyles() {
    if (stylesAdded || !global.document) return;
    stylesAdded = true;
    const st = global.document.createElement('style');
    st.id = 'openu-w8-dialogue-feed-styles-v82';
    st.textContent = `
      .df8-shell {
        direction: rtl;
        font-family: 'Rubik', 'Assistant', 'Heebo', system-ui, -apple-system, sans-serif;
        width: 100%;
        max-width: 700px;
        margin: 0 auto;
        color: #0f172a;
        box-sizing: border-box;
        position: relative;
      }
      .df8-shell *, .df8-shell *::before, .df8-shell *::after { box-sizing: border-box; }
      .df8-topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        background: #ffffff;
        border: 2px solid #cbd5e1;
        border-radius: 18px;
        padding: 10px 12px;
        margin-bottom: 10px;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
      }
      .df8-topic-pills { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
      .df8-pill-btn {
        border: 2px solid #cbd5e1;
        background: #f8fafc;
        color: #0f172a;
        border-radius: 999px;
        padding: 5px 11px;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
        transition: background 0.15s ease, transform 0.1s ease;
      }
      .df8-pill-btn:active { transform: scale(0.96); }
      .df8-pill-btn.active { background: #0284c7; border-color: #0369a1; color: #ffffff; }
      .df8-progress-bar {
        width: 100%; height: 11px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-bottom: 14px;
      }
      .df8-progress-fill {
        height: 100%; background: linear-gradient(90deg, #58cc02, #22c55e); border-radius: 999px;
        transition: width 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .df8-topic-heading { font-size: 20px; font-weight: 900; margin: 0 0 14px; color: inherit; }
      .df8-feed-list {
        display: flex; flex-direction: column; gap: 14px; padding-bottom: 20px; position: relative;
      }
      .df8-feed-list::before {
        content: ''; position: absolute; top: 28px; bottom: 28px; right: 32px; width: 3px;
        background: linear-gradient(180deg, #38bdf8, #a78bfa, #f472b6); border-radius: 999px; opacity: 0.35; pointer-events: none;
      }
      .df8-feed-list.spotlight .df8-turn-card:not(:last-child) { opacity: 0.62; filter: saturate(0.8); }
      .df8-feed-list.spotlight .df8-turn-card:not(:last-child):hover { opacity: 1; filter: none; }
      .df8-turn-card {
        display: flex; align-items: flex-start; gap: 12px;
        background: var(--t-bg, #f0f9ff); border: 2px solid var(--t-border, #38bdf8);
        border-radius: 22px; padding: 14px; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.07);
        position: relative; z-index: 2; transition: opacity 0.25s ease, transform 0.2s ease;
      }
      
      @keyframes df8PopJump {
        0%   { opacity: 0; transform: translateY(24px) scale(0.72) rotate(-3deg); }
        55%  { opacity: 1; transform: translateY(-7px) scale(1.07) rotate(1.5deg); }
        78%  { transform: translateY(2px) scale(0.98) rotate(-0.5deg); }
        100% { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); }
      }
      @keyframes df8SpeakBob {
        0%, 100% { transform: translateY(0) scale(1); }
        50%      { transform: translateY(-4px) scale(1.04); }
      }
      @keyframes df8CaretBlink {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0; }
      }
      .df8-turn-card .df8-avatar-box {
        animation: df8PopJump 0.46s cubic-bezier(0.22, 1.32, 0.36, 1) both;
      }
      .df8-turn-card.is-streaming .df8-avatar-box {
        animation: df8SpeakBob 0.42s ease-in-out infinite;
      }
      .df8-avatar-img.df8-pop-sprite {
        width: 100%;
        height: 100%;
        object-fit: contain;
        filter: drop-shadow(0 6px 10px rgba(15,23,42,0.18));
      }
      .df8-stream-caret {
        display: inline-block;
        color: var(--t-accent, #2563eb);
        font-weight: 900;
        margin-right: 2px;
        animation: df8CaretBlink 0.65s steps(1, end) infinite;
      }
      .df8-turn-card.is-streaming .df8-turn-text {
        cursor: pointer;
      }
      .df8-media-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 8px 10px 6px;
        border-bottom: 1px solid #e2e8f0;
        background: #f8fafc;
        border-radius: 12px 12px 0 0;
      }
      .df8-media-tab {
        border: 1.5px solid #cbd5e1;
        background: #ffffff;
        color: #334155;
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .df8-media-tab.active {
        background: #2563eb;
        border-color: #1d4ed8;
        color: #ffffff;
        box-shadow: 0 2px 0 #1e40af;
      }
      .df8-svg-box svg {
        max-width: 100%;
        height: auto;
        display: block;
        margin: 0 auto;
      }

      .df8-turn-card.is-reply { margin-right: 16px; }
      @keyframes df8SpringRight {
        0% { opacity: 0; transform: translateX(34px) scale(0.95); }
        68% { opacity: 1; transform: translateX(-4px) scale(1.012); }
        100% { opacity: 1; transform: translateX(0) scale(1); }
      }
      @keyframes df8SpringLeft {
        0% { opacity: 0; transform: translateX(-34px) scale(0.95); }
        68% { opacity: 1; transform: translateX(4px) scale(1.012); }
        100% { opacity: 1; transform: translateX(0) scale(1); }
      }
      @keyframes df8Float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
      .df8-anim-right { animation: df8SpringRight 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
      .df8-anim-left { animation: df8SpringLeft 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
      .df8-avatar-box { flex: 0 0 64px; width: 64px; height: 64px; animation: df8Float 3.6s ease-in-out infinite; }
      .df8-avatar-img { width: 64px; height: 64px; object-fit: contain; display: block; filter: drop-shadow(0 3px 6px rgba(15,23,42,0.16)); }
      .df8-turn-body { flex: 1; min-width: 0; }
      .df8-turn-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 5px; }
      .df8-char-name { font-size: 15px; font-weight: 900; color: var(--t-accent, #0284c7); }
      .df8-reply-quote {
        font-size: 12px; font-weight: 700; color: #475569; background: rgba(255,255,255,0.78);
        border-right: 3px solid var(--t-accent, #7c3aed); border-radius: 8px;
        padding: 4px 8px; margin-bottom: 7px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .df8-turn-text { font-size: 15px; line-height: 1.62; color: #0f172a; }
      .df8-turn-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
      .df8-react-btn {
        border: 1.5px solid #cbd5e1; background: rgba(255,255,255,0.88); color: #334155;
        border-radius: 999px; padding: 3px 10px; font-family: inherit; font-size: 12px; font-weight: 800; cursor: pointer;
      }
      .df8-react-btn.active { background: #dcfce7; border-color: #22c55e; color: #14532d; }
      .df8-react-btn.saved { background: #fef3c7; border-color: #f59e0b; color: #92400e; }
      .df8-typing-pill {
        display: inline-flex; align-items: center; gap: 8px; padding: 9px 15px; border-radius: 999px;
        background: #ffffff; border: 2px solid #cbd5e1; font-size: 13.5px; font-weight: 800; color: #334155; margin-bottom: 10px;
      }
      .df8-dots span {
        display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #0284c7; margin: 0 2px;
        animation: df8DotPulse 0.9s infinite ease-in-out;
      }
      .df8-dots span:nth-child(2) { animation-delay: 0.15s; }
      .df8-dots span:nth-child(3) { animation-delay: 0.3s; }
      @keyframes df8DotPulse { 0%,80%,100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1.15); opacity: 1; } }
      .df8-media-card {
        margin-top: 10px; background: #ffffff !important; color: #0f172a !important;
        border: 2px solid #f472b6; border-radius: 16px; padding: 10px;
      }
      .df8-media-canvas-wrap { background-color: #ffffff !important; border-radius: 10px; overflow: hidden; }
      .df8-media-canvas { display: block; width: 100%; touch-action: none; background-color: #ffffff !important; }
      .df8-maayan-live-tip {
        margin-top: 8px; padding: 7px 10px; border-radius: 10px;
        background: #fdf2f8; border: 1.5px solid #fbcfe8; color: #831843; font-size: 13px; font-weight: 700; line-height: 1.45;
      }
      .df8-media-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
      .df8-mini-btn {
        border: 2px solid #ec4899; background: #fdf2f8; color: #9d174d; border-radius: 10px;
        padding: 6px 11px; font-family: inherit; font-size: 12.5px; font-weight: 800; cursor: pointer;
      }
      .df8-scrubber { flex: 1; min-width: 110px; }
      .df8-slider-lbl { font-size: 12.5px; font-weight: 700; color: #0f172a; display: inline-flex; align-items: center; gap: 6px; }
      .df8-sticky-cta { position: sticky; bottom: 10px; z-index: 25; padding-top: 8px; }
      .df8-btn-3d {
        appearance: none; border: none; width: 100%; padding: 14px 18px; border-radius: 16px;
        font-family: inherit; font-size: 16px; font-weight: 900; color: #ffffff;
        background: var(--b-bg, #1cb0f6); box-shadow: 0 5px 0 var(--b-lip, #0284c7); cursor: pointer;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
      }
      .df8-btn-3d:active { transform: translateY(4px); box-shadow: 0 1px 0 var(--b-lip, #0284c7); }
      .df8-btn-3d.green { --b-bg: #58cc02; --b-lip: #46a302; }
      .df8-btn-3d.opt {
        background: #ffffff; color: #0f172a; border: 2px solid #cbd5e1; box-shadow: 0 4px 0 #cbd5e1;
        text-align: right; font-size: 14.5px; margin-bottom: 9px;
      }
      .df8-btn-3d.opt.selected { background: #e0f2fe; border-color: #0284c7; box-shadow: 0 4px 0 #0284c7; }
      .df8-btn-3d.opt.correct { background: #dcfce7; color: #14532d; border-color: #22c55e; box-shadow: 0 4px 0 #16a34a; }
      .df8-btn-3d.opt.wrong { background: #fee2e2; color: #7f1d1d; border-color: #ef4444; box-shadow: 0 4px 0 #dc2626; }
      .df8-pairs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
      .df8-q-feedback { margin: 10px 0 12px; padding: 12px 14px; border-radius: 14px; font-size: 14px; line-height: 1.55; font-weight: 700; }
      .df8-q-feedback.ok { background: #dcfce7; border: 2px solid #22c55e; color: #14532d; }
      .df8-q-feedback.err { background: #fee2e2; border: 2px solid #ef4444; color: #7f1d1d; }
      .df8-summary-box { background: #ffffff; border: 2px solid #a78bfa; border-radius: 18px; padding: 16px; margin-bottom: 14px; color: #0f172a; }
      .df8-summary-box h3 { margin: 0 0 10px; font-size: 16px; color: #5b21b6; }
      .df8-summary-box ul { margin: 0; padding-right: 18px; line-height: 1.68; font-size: 14.5px; }
      .df8-confetti-canvas { width: 100%; height: 110px; display: block; margin-bottom: 8px; background-color: #ffffff !important; border-radius: 12px; }
    `;
    global.document.head.appendChild(st);
  }

  // 7. Main Cumulative Vertical Dialogue Feed Controller
  const activeRegistries = new Set();
  let appCtx = {};

  function normalizeSubchapter(raw) {
    if (raw && Array.isArray(raw.topics) && raw.topics.length) return raw;
    return {
      subchapterId: (raw && raw.subchapterId) || '1.1',
      chapterNumber: (raw && raw.chapterNumber) || 1,
      title: sanitizeUiText((raw && raw.title) || '1.1 מהי מערכת הפעלה?'),
      topics: [{
        topicId: 't_fallback_1', title: sanitizeUiText((raw && raw.title) || 'יסודות הנושא'),
        dialogueThread: [
          { turnId: '1', character: 'avital', pose: 'default', html: 'בואו נלמד יחד את הרעיון המרכזי של תת-הפרק.' },
          { turnId: '2', character: 'yair', pose: 'default', replyTo: '1', html: 'ונחדד מיד את הדגש החשוב לבחינה.' }
        ],
        questionsScreen: []
      }]
    };
  }

  function mount(containerEl, params) {
    injectStyles();
    const reg = createResourceRegistry();
    activeRegistries.add(reg);
    const audio = createAudioBridge();
    reg.addCleanup(() => audio.stopSpeech());

    const opts = params || {};
    if (opts.sprites) setCharacterSprites(opts.sprites);
    const subchapter = normalizeSubchapter(opts.subchapter || opts);
    const onTopicComplete = typeof opts.onTopicComplete === 'function' ? opts.onTopicComplete : null;
    const onSubchapterComplete = typeof opts.onSubchapterComplete === 'function' ? opts.onSubchapterComplete : null;
    const onExit = typeof opts.onExit === 'function' ? opts.onExit : null;

    const state = {
      topicIdx: Math.max(0, Math.min(subchapter.topics.length - 1, opts.initialTopicIdx || 0)),
      mode: 'feed', // 'feed' | 'questions' | 'summary' | 'bookmarks' | 'complete'
      revealedCount: 1,
      spotlight: false,
      isTyping: false,
      qIdx: 0,
      qQueue: [],
      xpEarned: 0,
      understoodIds: {},
      bookmarks: []
    };

    const shell = global.document.createElement('div');
    shell.className = 'df8-shell';
    containerEl.innerHTML = '';
    containerEl.appendChild(shell);

    OpenU.EventBus.emit('node:open', { subchapterId: subchapter.subchapterId, title: subchapter.title });

    function currentTopic() { return subchapter.topics[state.topicIdx]; }

    let activeStreamFinish = null;
    if (typeof state.streamSpeed === 'undefined') state.streamSpeed = 'normal'; // 'normal' | 'fast' | 'instant'

    function tokenizeHtmlForStream(htmlStr) {
      const tokens = [];
      const re = /(<[^>]+>|&[a-zA-Z0-9#]+;|.)/gs;
      let m;
      while ((m = re.exec(htmlStr)) !== null) {
        tokens.push(m[0]);
      }
      return tokens;
    }

    function streamHtmlIntoCard(card, textEl, fullHtml) {
      if (typeof activeStreamFinish === 'function') {
        activeStreamFinish();
        activeStreamFinish = null;
      }
      if (state.streamSpeed === 'instant' || !fullHtml || fullHtml.length < 18) {
        textEl.innerHTML = fullHtml;
        card.classList.remove('is-streaming');
        return;
      }
      const tokens = tokenizeHtmlForStream(fullHtml);
      let idx = 0;
      let acc = '';
      let done = false;
      const chunkChars = state.streamSpeed === 'fast' ? 5 : 2;
      const tickMs = state.streamSpeed === 'fast' ? 12 : 16;

      card.classList.add('is-streaming');
      textEl.innerHTML = '<span class="df8-stream-caret">▍</span>';

      function finishNow() {
        if (done) return;
        done = true;
        textEl.innerHTML = fullHtml;
        card.classList.remove('is-streaming');
        if (activeStreamFinish === finishNow) activeStreamFinish = null;
      }

      activeStreamFinish = finishNow;
      reg.addCleanup(finishNow);

      reg.on(textEl, 'click', () => {
        if (!done) finishNow();
      });

      function step() {
        if (done || reg.isDestroyed() || !textEl.isConnected) return;
        let visibleAdded = 0;
        while (idx < tokens.length && visibleAdded < chunkChars) {
          const tk = tokens[idx++];
          acc += tk;
          if (!tk.startsWith('<')) visibleAdded++;
        }
        if (idx >= tokens.length) {
          finishNow();
          return;
        }
        textEl.innerHTML = acc + '<span class="df8-stream-caret">▍</span>';
        reg.setTimeout(step, tickMs);
      }
      reg.setTimeout(step, 24);
    }

    function buildTurnElement(turn, turnsList, shouldStream) {
      const charId = CAST_PROFILES[turn.character] ? turn.character : 'avital';
      const prof = CAST_PROFILES[charId];
      const card = global.document.createElement('article');
      card.className = 'df8-turn-card ' + (prof.side === 'right' ? 'df8-anim-right' : 'df8-anim-left') + (turn.replyTo ? ' is-reply' : '');
      card.setAttribute('data-turn-id', String(turn.turnId || ''));
      card.setAttribute('data-character', charId);
      card.style.setProperty('--t-bg', prof.bg);
      card.style.setProperty('--t-border', prof.border);
      card.style.setProperty('--t-accent', prof.accent);

      const cleanHtml = sanitizeUiText(turn.html || '');
      let quoteHtml = '';
      if (turn.replyTo && Array.isArray(turnsList)) {
        const parent = turnsList.find((x) => String(x.turnId) === String(turn.replyTo));
        if (parent) {
          const pName = (CAST_PROFILES[parent.character] || CAST_PROFILES.avital).nameHe;
          const plain = sanitizeUiText(parent.html || '').replace(/<[^>]+>/g, ' ').trim().slice(0, 56);
          quoteHtml = '<div class="df8-reply-quote">בתגובה ל' + escapeHtml(pName) + ': "' + escapeHtml(plain) + '..."</div>';
        }
      }

      const key = currentTopic().topicId + '_' + turn.turnId;
      const isUnderstood = !!state.understoodIds[key];
      const isSaved = state.bookmarks.some((b) => b.key === key);

      card.innerHTML =
        '<div class="df8-avatar-box">' + getCharacterAvatarHtml(charId, turn.pose) + '</div>' +
        '<div class="df8-turn-body">' +
          '<div class="df8-turn-head">' +
            '<span class="df8-char-name">' + escapeHtml(prof.nameHe) + '</span>' +
          '</div>' +
          quoteHtml +
          '<div class="df8-turn-text">' + cleanHtml + '</div>' +
          (turn.mediaType === 'video_or_sim' || turn.simId || turn.mediaId || turn.inlineVisualSvg || turn.animatedSvgHtml ? '<div class="df8-media-slot"></div>' : '') +
          '<div class="df8-turn-actions">' +
            '<button type="button" class="df8-react-btn' + (isUnderstood ? ' active' : '') + '" data-react="ok">' + (isUnderstood ? '✓ הבנתי!' : '💡 הבנתי') + '</button>' +
            '<button type="button" class="df8-react-btn' + (isSaved ? ' saved' : '') + '" data-react="save">' + (isSaved ? '🔖 נשמר' : '🔖 שמור לחזרה') + '</button>' +
            '<button type="button" class="df8-react-btn" data-react="speak">🔊 הקרא</button>' +
          '</div>' +
        '</div>';

      reg.on(card.querySelector('[data-react="ok"]'), 'click', (ev) => {
        const b = ev.currentTarget;
        if (!state.understoodIds[key]) {
          state.understoodIds[key] = true;
          state.xpEarned += 5;
          b.classList.add('active');
          b.textContent = '✓ הבנתי!';
          audio.playSparkle(2);
          OpenU.EventBus.emit('xp:gained', { amount: 5, source: 'dialogue_understood' });
        }
      });
      reg.on(card.querySelector('[data-react="save"]'), 'click', (ev) => {
        const b = ev.currentTarget;
        const idx = state.bookmarks.findIndex((x) => x.key === key);
        if (idx === -1) {
          state.bookmarks.push({ key, character: prof.nameHe, html: cleanHtml, topicTitle: currentTopic().title });
          b.classList.add('saved'); b.textContent = '🔖 נשמר';
          audio.playSparkle(4);
        } else {
          state.bookmarks.splice(idx, 1);
          b.classList.remove('saved'); b.textContent = '🔖 שמור לחזרה';
        }
        const bmBtn = shell.querySelector('#df8-btn-bm');
        if (bmBtn) bmBtn.textContent = '🔖 שמורים (' + state.bookmarks.length + ')';
      });
      reg.on(card.querySelector('[data-react="speak"]'), 'click', () => { audio.speak(charId, cleanHtml); });

      const textEl = card.querySelector('.df8-turn-text');
      if (shouldStream && textEl) {
        streamHtmlIntoCard(card, textEl, cleanHtml);
      }
      const mediaSlot = card.querySelector('.df8-media-slot');
      if (mediaSlot) mountEmbeddedMedia(mediaSlot, turn, reg, audio);
      return card;
    }

    function renderTopBar() {
      const topic = currentTopic();
      const totalTurns = topic.dialogueThread.length;
      const pct = state.mode === 'questions' ? 100 : Math.round((Math.min(state.revealedCount, totalTurns) / Math.max(1, totalTurns)) * 100);
      const pillsHtml = subchapter.topics.map((t, i) =>
        '<button type="button" class="df8-pill-btn' + (i === state.topicIdx ? ' active' : '') + '" data-jump-topic="' + i + '">נושא ' + (i + 1) + '</button>'
      ).join('');
      return (
        '<div class="df8-topbar">' +
          '<div class="df8-topic-pills">' + pillsHtml + '</div>' +
          '<div class="df8-topic-pills">' +
            '<button type="button" class="df8-pill-btn' + (state.spotlight ? ' active' : '') + '" id="df8-btn-spot">🎯 מיקוד</button>' +
            '<button type="button" class="df8-pill-btn" id="df8-btn-speed">' + (state.streamSpeed === 'instant' ? '⚡ מיידי' : (state.streamSpeed === 'fast' ? '⚡ מהיר' : '✍ זורם')) + '</button>' +
            '<button type="button" class="df8-pill-btn' + (state.mode === 'summary' ? ' active' : '') + '" id="df8-btn-summary">⚡ תקציר</button>' +
            '<button type="button" class="df8-pill-btn' + (state.mode === 'bookmarks' ? ' active' : '') + '" id="df8-btn-bm">🔖 שמורים (' + state.bookmarks.length + ')</button>' +
            '<button type="button" class="df8-pill-btn" id="df8-btn-readall">🔊 קרא</button>' +
          '</div>' +
        '</div>' +
        '<div class="df8-progress-bar"><div class="df8-progress-fill" style="width:' + pct + '%"></div></div>'
      );
    }

    function wireTopBar() {
      shell.querySelectorAll('[data-jump-topic]').forEach((b) => {
        reg.on(b, 'click', () => {
          state.topicIdx = Number(b.getAttribute('data-jump-topic'));
          state.mode = 'feed'; state.revealedCount = 1; state.isTyping = false;
          audio.stopSpeech(); renderFeedView();
        });
      });
      const bSpeed = shell.querySelector('#df8-btn-speed');
      if (bSpeed) reg.on(bSpeed, 'click', () => {
        state.streamSpeed = state.streamSpeed === 'normal' ? 'fast' : (state.streamSpeed === 'fast' ? 'instant' : 'normal');
        bSpeed.textContent = state.streamSpeed === 'instant' ? '⚡ מיידי' : (state.streamSpeed === 'fast' ? '⚡ מהיר' : '✍ זורם');
        if (state.streamSpeed === 'instant' && typeof activeStreamFinish === 'function') { activeStreamFinish(); activeStreamFinish = null; }
      });
      const bSpot = shell.querySelector('#df8-btn-spot');
      if (bSpot) reg.on(bSpot, 'click', () => { state.spotlight = !state.spotlight; bSpot.classList.toggle('active', state.spotlight); const fl = shell.querySelector('#df8-feed-list'); if (fl) fl.classList.toggle('spotlight', state.spotlight); });
      const bSum = shell.querySelector('#df8-btn-summary');
      if (bSum) reg.on(bSum, 'click', () => { state.mode = state.mode === 'summary' ? 'feed' : 'summary'; render(); });
      const bBm = shell.querySelector('#df8-btn-bm');
      if (bBm) reg.on(bBm, 'click', () => { state.mode = state.mode === 'bookmarks' ? 'feed' : 'bookmarks'; render(); });
      const bRead = shell.querySelector('#df8-btn-readall');
      if (bRead) reg.on(bRead, 'click', () => {
        const t = currentTopic();
        const latest = t.dialogueThread[Math.min(state.revealedCount - 1, t.dialogueThread.length - 1)];
        if (latest) audio.speak(latest.character, latest.html);
      });
    }

    function renderFeedView() {
      const topic = currentTopic();
      const turns = topic.dialogueThread || [];
      const allRevealed = state.revealedCount >= turns.length;

      shell.innerHTML =
        renderTopBar() +
        '<h2 class="df8-topic-heading">' + escapeHtml(sanitizeUiText(topic.title)) + '</h2>' +
        '<div class="df8-feed-list' + (state.spotlight ? ' spotlight' : '') + '" id="df8-feed-list"></div>' +
        '<div id="df8-typing-slot"></div>' +
        '<div class="df8-sticky-cta">' +
          '<button type="button" class="df8-btn-3d' + (allRevealed ? ' green' : '') + '" id="df8-next-turn">' +
            (allRevealed ? 'עבור לשאלות על הנושא ←' : 'המשך ↓') +
          '</button>' +
        '</div>';

      wireTopBar();
      const list = shell.querySelector('#df8-feed-list');
      const showLen = Math.min(state.revealedCount, turns.length);
      for (let i = 0; i < showLen; i++) {
        list.appendChild(buildTurnElement(turns[i], turns, i === showLen - 1));
      }

      const btnNext = shell.querySelector('#df8-next-turn');
      reg.on(btnNext, 'click', () => {
        if (typeof activeStreamFinish === 'function') {
          activeStreamFinish();
          activeStreamFinish = null;
          return;
        }
        if (state.isTyping) return;
        audio.haptic(14);
        if (state.revealedCount < turns.length) {
          state.isTyping = true;
          const nextTurn = turns[state.revealedCount];
          const prof = CAST_PROFILES[nextTurn.character] || CAST_PROFILES.yair;
          const typingSlot = shell.querySelector('#df8-typing-slot');
          typingSlot.innerHTML =
            '<div class="df8-typing-pill"><span>' + escapeHtml(prof.typingHe) + '</span><span class="df8-dots"><span></span><span></span><span></span></span></div>';
          reg.setTimeout(() => {
            typingSlot.innerHTML = '';
            state.revealedCount++;
            state.isTyping = false;
            const newCard = buildTurnElement(nextTurn, turns, true);
            list.appendChild(newCard);
            audio.playPop(nextTurn.character);
            const pct = Math.round((state.revealedCount / Math.max(1, turns.length)) * 100);
            const fill = shell.querySelector('.df8-progress-fill');
            if (fill) fill.style.width = pct + '%';
            if (state.revealedCount >= turns.length) {
              btnNext.textContent = 'עבור לשאלות על הנושא ←';
              btnNext.classList.add('green');
            }
            try { newCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
          }, 180);
        } else {
          startQuestionsScreen();
        }
      });
    }

    function renderSummaryView() {
      const topic = currentTopic();
      const bullets = (topic.dialogueThread || []).map((turn) => {
        const name = (CAST_PROFILES[turn.character] || CAST_PROFILES.avital).nameHe;
        return '<li><strong>' + escapeHtml(name) + ':</strong> ' + sanitizeUiText(turn.html) + '</li>';
      }).join('');
      shell.innerHTML =
        renderTopBar() +
        '<div class="df8-summary-box"><h3>תקציר מהיר לפני מבחן — ' + escapeHtml(sanitizeUiText(topic.title)) + '</h3><ul>' + bullets + '</ul></div>' +
        '<button type="button" class="df8-btn-3d green" id="df8-back-to-feed">חזרה לשיחה המלאה ←</button>';
      wireTopBar();
      reg.on(shell.querySelector('#df8-back-to-feed'), 'click', () => { state.mode = 'feed'; renderFeedView(); });
    }

    function renderBookmarksView() {
      const items = state.bookmarks.length
        ? '<ul>' + state.bookmarks.map((b) => '<li><strong>' + escapeHtml(b.character) + ' (' + escapeHtml(b.topicTitle) + '):</strong> ' + b.html + '</li>').join('') + '</ul>'
        : '<p style="color:#475569;margin:0;">עדיין לא שמרתם משפטים לחזרה. לחצו על 🔖 בכל הודעה בשיחה כדי לשמור אותה כאן!</p>';
      shell.innerHTML =
        renderTopBar() +
        '<div class="df8-summary-box"><h3>משפטים ששמרתם לחזרה לפני מבחן</h3>' + items + '</div>' +
        '<button type="button" class="df8-btn-3d green" id="df8-back-bm">חזרה לשיחה ←</button>';
      wireTopBar();
      reg.on(shell.querySelector('#df8-back-bm'), 'click', () => { state.mode = 'feed'; renderFeedView(); });
    }

    function startQuestionsScreen() {
      const topic = currentTopic();
      const qs = Array.isArray(topic.questionsScreen) ? topic.questionsScreen : [];
      if (!qs.length) { finishTopic(); return; }
      state.mode = 'questions';
      state.qQueue = qs.slice();
      state.qIdx = 0;

      if (OpenU.Wave8.PedagogyAndQuestions && typeof OpenU.Wave8.PedagogyAndQuestions.mountQuestions === 'function') {
        shell.innerHTML = renderTopBar() + '<div id="df8-ext-q-slot"></div>';
        wireTopBar();
        const qInst = OpenU.Wave8.PedagogyAndQuestions.mountQuestions(shell.querySelector('#df8-ext-q-slot'), {
          questions: state.qQueue, onComplete: () => finishTopic()
        });
        if (qInst && typeof qInst.cleanup === 'function') reg.addCleanup(() => qInst.cleanup());
        return;
      }
      renderCurrentQuestion();
    }

    function renderCurrentQuestion() {
      const q = state.qQueue[state.qIdx];
      if (!q) { finishTopic(); return; }
      const charId = CAST_PROFILES[q.character] ? q.character : (q.difficulty === 'hard' ? 'yossi' : 'dino');
      const prof = CAST_PROFILES[charId];

      if (q.type === 'match_pairs' && Array.isArray(q.pairs)) {
        // Interactive Pair-Matching Question with Dino!
        let selLeft = null;
        const matched = {};
        const rightOrder = q.pairs.slice().reverse();
        function drawPairs() {
          const done = Object.keys(matched).length === q.pairs.length;
          shell.innerHTML =
            renderTopBar() +
            '<div class="df8-turn-card ' + (prof.side === 'right' ? 'df8-anim-right' : 'df8-anim-left') + '" style="--t-bg:' + prof.bg + ';--t-border:' + prof.border + ';--t-accent:' + prof.accent + ';margin-bottom:14px;">' +
              '<div class="df8-avatar-box">' + getCharacterAvatarHtml(charId, 'default') + '</div>' +
              '<div class="df8-turn-body"><div class="df8-turn-head"><span class="df8-char-name">' + escapeHtml(prof.nameHe) + '</span><span style="font-size:12px;font-weight:800;color:#64748b;">שאלה ' + (state.qIdx + 1) + ' מתוך ' + state.qQueue.length + '</span></div><div class="df8-turn-text">' + sanitizeUiText(q.promptHtml) + '</div></div>' +
            '</div>' +
            '<div class="df8-pairs-grid">' +
              '<div>' + q.pairs.map((p, i) => '<button type="button" class="df8-btn-3d opt' + (matched[i] ? ' correct' : (selLeft === i ? ' selected' : '')) + '" data-pl="' + i + '"' + (matched[i] ? ' disabled' : '') + '>' + sanitizeUiText(p.left) + '</button>').join('') + '</div>' +
              '<div>' + rightOrder.map((p) => { const idx = q.pairs.indexOf(p); return '<button type="button" class="df8-btn-3d opt' + (matched[idx] ? ' correct' : '') + '" data-pr="' + idx + '"' + (matched[idx] ? ' disabled' : '') + '>' + sanitizeUiText(p.right) + '</button>'; }).join('') + '</div>' +
            '</div>' +
            '<div id="df8-pair-fb">' + (done ? '<div class="df8-q-feedback ok">כל הזוגות הותאמו במדויק! ' + sanitizeUiText(q.explainHtml || '') + '</div><button type="button" class="df8-btn-3d green" id="df8-pair-next">' + (state.qIdx + 1 < state.qQueue.length ? 'לשאלה הבאה ←' : 'סיום השאלות ←') + '</button>' : '') + '</div>';
          wireTopBar();
          if (done) {
            reg.on(shell.querySelector('#df8-pair-next'), 'click', () => { state.qIdx++; renderCurrentQuestion(); });
            return;
          }
          shell.querySelectorAll('[data-pl]').forEach((b) => reg.on(b, 'click', () => { selLeft = Number(b.getAttribute('data-pl')); audio.playPop('dino'); drawPairs(); }));
          shell.querySelectorAll('[data-pr]').forEach((b) => reg.on(b, 'click', () => {
            if (selLeft === null) return;
            const rIdx = Number(b.getAttribute('data-pr'));
            if (rIdx === selLeft) {
              matched[selLeft] = true; selLeft = null; state.xpEarned += 15;
              audio.playCorrect();
              OpenU.EventBus.emit('xp:gained', { amount: 15, source: 'match_pair' });
              if (Object.keys(matched).length === q.pairs.length) OpenU.EventBus.emit('question:answered', { qId: q.qId, correct: true, character: charId });
              drawPairs();
            } else {
              audio.playWrong();
              shell.querySelector('#df8-pair-fb').innerHTML = '<div class="df8-q-feedback err">לא הזוג הזה — נסו התאמה אחרת!</div>';
            }
          }));
        }
        drawPairs();
        return;
      }

      // Animated 3D MCQ / Exam Trap
      let answered = false;
      shell.innerHTML =
        renderTopBar() +
        '<div class="df8-turn-card ' + (prof.side === 'right' ? 'df8-anim-right' : 'df8-anim-left') + '" style="--t-bg:' + prof.bg + ';--t-border:' + prof.border + ';--t-accent:' + prof.accent + ';margin-bottom:14px;">' +
          '<div class="df8-avatar-box">' + getCharacterAvatarHtml(charId, q.difficulty === 'hard' ? 'default' : 'default') + '</div>' +
          '<div class="df8-turn-body">' +
            '<div class="df8-turn-head"><span class="df8-char-name">' + escapeHtml(prof.nameHe) + '</span><span style="font-size:12px;font-weight:800;color:#64748b;">שאלה ' + (state.qIdx + 1) + ' מתוך ' + state.qQueue.length + '</span></div>' +
            '<div class="df8-turn-text">' + sanitizeUiText(q.promptHtml) + '</div>' +
          '</div>' +
        '</div>' +
        '<div id="df8-q-opts">' +
          (q.options || []).map((opt, idx) => '<button type="button" class="df8-btn-3d opt" data-opt-idx="' + idx + '">' + sanitizeUiText(opt) + '</button>').join('') +
        '</div>' +
        '<div id="df8-q-fb"></div>';

      wireTopBar();
      const optBtns = shell.querySelectorAll('#df8-q-opts button');
      optBtns.forEach((btn) => {
        reg.on(btn, 'click', () => {
          if (answered) return;
          answered = true;
          const picked = Number(btn.getAttribute('data-opt-idx'));
          const isOk = picked === q.correctIndex;
          optBtns.forEach((b, i) => {
            if (i === q.correctIndex) b.classList.add('correct');
            else if (i === picked && !isOk) b.classList.add('wrong');
          });
          const fb = shell.querySelector('#df8-q-fb');
          if (isOk) {
            state.xpEarned += 25; audio.playCorrect(); audio.haptic(18);
            OpenU.EventBus.emit('question:answered', { qId: q.qId, correct: true, character: charId });
            OpenU.EventBus.emit('xp:gained', { amount: 25, source: 'dialogue_question' });
            fb.innerHTML = '<div class="df8-q-feedback ok">מצוין! ' + sanitizeUiText(q.explainHtml || '') + '</div>';
          } else {
            audio.playWrong(); audio.haptic([25, 35, 25]);
            OpenU.EventBus.emit('question:answered', { qId: q.qId, correct: false, character: charId });
            if (!q._retried) state.qQueue.push(Object.assign({}, q, { _retried: true }));
            fb.innerHTML = '<div class="df8-q-feedback err">כמעט — נחזור לזה עוד רגע כדי שזה יישב מצוין: ' + sanitizeUiText(q.explainHtml || '') + '</div>';
          }
          const cont = global.document.createElement('button');
          cont.type = 'button'; cont.className = 'df8-btn-3d green';
          cont.textContent = state.qIdx + 1 < state.qQueue.length ? 'לשאלה הבאה ←' : 'סיום השאלות ←';
          fb.appendChild(cont);
          reg.on(cont, 'click', () => { state.qIdx++; renderCurrentQuestion(); });
        });
      });
    }

    function finishTopic() {
      const topic = currentTopic();
      audio.playCelebrate();
      OpenU.EventBus.emit('topic:completed', { subchapterId: subchapter.subchapterId, topicId: topic.topicId, xpEarned: state.xpEarned });
      if (onTopicComplete) onTopicComplete({ subchapterId: subchapter.subchapterId, topicId: topic.topicId, xpEarned: state.xpEarned });

      const hasMore = state.topicIdx + 1 < subchapter.topics.length;
      state.mode = 'complete';
      shell.innerHTML =
        renderTopBar() +
        '<div class="df8-summary-box" style="text-align:center;">' +
          '<canvas class="df8-confetti-canvas" id="df8-confetti"></canvas>' +
          '<div style="display:flex;justify-content:center;margin-bottom:6px;">' + getCharacterAvatarHtml('maayan', 'celebrate') + '</div>' +
          '<h3>סיימתם בהצלחה את הנושא: ' + escapeHtml(sanitizeUiText(topic.title)) + '</h3>' +
          '<p style="color:#475569;font-weight:700;">צברתם +' + state.xpEarned + ' XP בשיחה ובשאלות.</p>' +
          '<button type="button" class="df8-btn-3d green" id="df8-next-stage">' +
            (hasMore ? 'עבור לנושא הבא בתת-הפרק ←' : 'סיום תת-הפרק והמשך לתת-הפרק הבא ←') +
          '</button>' +
        '</div>';
      wireTopBar();

      // Animated Confetti burst on white surface
      const c = shell.querySelector('#df8-confetti');
      if (c) {
        const dpr = Math.min(2, global.devicePixelRatio || 1);
        const cw = Math.max(260, c.clientWidth || 420), ch = 110;
        c.width = cw * dpr; c.height = ch * dpr;
        const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const pieces = Array.from({ length: 36 }, (_, i) => ({
          x: Math.random() * cw, y: Math.random() * ch * 0.4,
          vx: (Math.random() - 0.5) * 90, vy: 35 + Math.random() * 75,
          col: ['#58cc02', '#1cb0f6', '#ec4899', '#f59e0b', '#7c3aed'][i % 5],
          sz: 5 + Math.random() * 5
        }));
        let last = 0;
        function confLoop(ts) {
          if (reg.isDestroyed() || !c.isConnected) return;
          const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
          last = ts;
          ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cw, ch);
          pieces.forEach((p) => {
            p.x += p.vx * dt; p.y += p.vy * dt;
            if (p.y > ch) { p.y = -6; p.x = Math.random() * cw; }
            ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, p.sz, p.sz * 0.7);
          });
          reg.raf(confLoop);
        }
        reg.raf(confLoop);
      }

      reg.on(shell.querySelector('#df8-next-stage'), 'click', () => {
        if (hasMore) { state.topicIdx++; state.mode = 'feed'; state.revealedCount = 1; renderFeedView(); }
        else {
          if (onSubchapterComplete) onSubchapterComplete({ subchapterId: subchapter.subchapterId, xpEarned: state.xpEarned });
          if (onExit) onExit({ completed: true });
        }
      });
    }

    function render() {
      if (state.mode === 'summary') renderSummaryView();
      else if (state.mode === 'bookmarks') renderBookmarksView();
      else if (state.mode === 'questions') renderCurrentQuestion();
      else renderFeedView();
    }

    renderFeedView();

    return {
      subchapterId: subchapter.subchapterId,
      getState() { return Object.assign({}, state); },
      setMuted(m) { audio.setMuted(m); },
      cleanup() { reg.destroy(); activeRegistries.delete(reg); }
    };
  }

  function init(appContext) {
    appCtx = Object.assign({}, appCtx, appContext || {});
    if (appCtx.sprites) setCharacterSprites(appCtx.sprites);
    injectStyles();
    return OpenU.Wave8.DialogueFeedPlayer;
  }

  function cleanup() {
    activeRegistries.forEach((r) => r.destroy());
    activeRegistries.clear();
  }

  OpenU.Wave8.DialogueFeedPlayer = {
    version: '8.3.0-streaming-popup-maayan',
    agentId: 'agent_02',
    CAST_PROFILES,
    setCharacterSprites,
    sanitizeUiText,
    wrapLtr,
    init,
    mount,
    cleanup
  };
})(typeof window !== 'undefined' ? window : globalThis);
