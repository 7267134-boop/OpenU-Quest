/**
 * OpenU Quest v8.0 — Cumulative Vertical Dialogue Feed Player
 * Agent 02 | Namespace: window.OpenU.Wave8.DialogueFeedPlayer
 * Implements: Avital -> Yair -> Maayan (in-screen cumulative feed with media/sims)
 *             -> Clean transition to Questions Screen (Dino + Prof. Yossi)
 * Zero external dependencies | Zero dynamic code execution | Full EventBus & Cleanup
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  OpenU.Wave8 = OpenU.Wave8 || {};

  // Canonical EventBus (shared safely across all 15 Wave 8 modules)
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

  // ---------------------------------------------------------------------------
  // 1. Zero Meta-Text Sanitizer, BiDi Isolation & Safe HTML Escaping
  // ---------------------------------------------------------------------------
  const FORBIDDEN_PATTERNS = [
    /בגובה העיניים/g,
    /#ffffff/gi,
    /-36px/gi,
    /היסט אגודל/g,
    /פתח דוגמת קרנל/g,
    /מוקש מבחן וסינתזה/g,
    /Hot-Retry/gi,
    /\bFSRS\b/g,
    /\b60FPS\b/gi,
    /זורם זורם/g,
    /\b24\/7\b/g
  ];

  function sanitizeUiText(input) {
    let s = String(input == null ? '' : input);
    s = s.replace(/חוטי ליבה/g, 'תהליכונים').replace(/חוט ליבה/g, 'תהליכון');
    for (let i = 0; i < FORBIDDEN_PATTERNS.length; i++) {
      s = s.replace(FORBIDDEN_PATTERNS[i], '');
    }
    return s.replace(/\s{2,}/g, ' ').trim();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function wrapLtr(text) {
    return '<span dir="ltr" style="unicode-bidi: isolate; font-weight: 700;">' + escapeHtml(text) + '</span>';
  }

  // ---------------------------------------------------------------------------
  // 2. Deterministic Resource Lifecycle Registry (Zero Memory/CPU Leaks)
  // ---------------------------------------------------------------------------
  function createResourceRegistry() {
    const rafs = new Set();
    const intervals = new Set();
    const timeouts = new Set();
    const cleanups = [];
    let destroyed = false;

    return {
      isDestroyed() { return destroyed; },
      raf(fn) {
        if (destroyed) return 0;
        const id = global.requestAnimationFrame((ts) => {
          rafs.delete(id);
          if (!destroyed) fn(ts);
        });
        rafs.add(id);
        return id;
      },
      setTimeout(fn, ms) {
        if (destroyed) return 0;
        const id = global.setTimeout(() => {
          timeouts.delete(id);
          if (!destroyed) fn();
        }, ms);
        timeouts.add(id);
        return id;
      },
      setInterval(fn, ms) {
        if (destroyed) return 0;
        const id = global.setInterval(() => {
          if (!destroyed) fn();
        }, ms);
        intervals.add(id);
        return id;
      },
      on(el, evt, fn, opts) {
        if (!el || destroyed) return;
        el.addEventListener(evt, fn, opts);
        cleanups.push(() => el.removeEventListener(evt, fn, opts));
      },
      addCleanup(fn) {
        if (typeof fn === 'function') cleanups.push(fn);
      },
      destroy() {
        destroyed = true;
        rafs.forEach((id) => global.cancelAnimationFrame(id));
        intervals.forEach((id) => global.clearInterval(id));
        timeouts.forEach((id) => global.clearTimeout(id));
        rafs.clear();
        intervals.clear();
        timeouts.clear();
        while (cleanups.length) {
          const fn = cleanups.pop();
          try { fn(); } catch (_) {}
        }
      }
    };
  }

  // ---------------------------------------------------------------------------
  // 3. The 5 Permanent Cast Members of OpenU Quest v8 (Including Maayan!)
  //    Zero role descriptions printed on screen — Name Only + Direct Speech
  // ---------------------------------------------------------------------------
  const CAST_PROFILES = {
    avital: {
      id: 'avital',
      nameHe: 'אביטל',
      side: 'right',
      accent: '#0284c7',
      border: '#38bdf8',
      bg: '#f0f9ff',
      typingHe: 'אביטל ממשיכה להסביר...',
      speech: { pitch: 1.12, rate: 1.02 },
      svg: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><path d="M15 50 C17 37 47 37 49 50" fill="#0284c7"/><circle cx="32" cy="25" r="11" fill="#fde68a"/><path d="M19 24 C19 11 45 11 45 24 C42 18 22 18 19 24 Z" fill="#7c2d12"/><circle cx="28" cy="25" r="1.9" fill="#0f172a"/><circle cx="36" cy="25" r="1.9" fill="#0f172a"/><path d="M27.5 30 Q32 33.5 36.5 30" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    yair: {
      id: 'yair',
      nameHe: 'יאיר',
      side: 'left',
      accent: '#7c3aed',
      border: '#a78bfa',
      bg: '#f5f3ff',
      typingHe: 'יאיר מגיב ומחדד...',
      speech: { pitch: 0.94, rate: 1.04 },
      svg: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/><path d="M15 50 C17 37 47 37 49 50" fill="#6d28d9"/><circle cx="32" cy="25" r="11" fill="#fed7aa"/><path d="M20 22 C21 12 43 12 44 22 Z" fill="#1e293b"/><rect x="23.5" y="22" width="7" height="4.8" rx="1.6" fill="none" stroke="#1e293b" stroke-width="1.8"/><rect x="33.5" y="22" width="7" height="4.8" rx="1.6" fill="none" stroke="#1e293b" stroke-width="1.8"/><line x1="30.5" y1="24.2" x2="33.5" y2="24.2" stroke="#1e293b" stroke-width="1.6"/><path d="M28 31 Q32 33.5 36 31" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    maayan: {
      id: 'maayan',
      nameHe: 'מעיין',
      side: 'right',
      accent: '#ec4899',
      border: '#f472b6',
      bg: '#fdf2f8',
      typingHe: 'מעיין מפעילה את ההדמיה...',
      speech: { pitch: 1.28, rate: 1.08 },
      svg: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fce7f3" stroke="#ec4899" stroke-width="3"/><path d="M16 50 C18 39 46 39 48 50" fill="#db2777"/><circle cx="19" cy="21" r="5.5" fill="#78350f"/><circle cx="45" cy="21" r="5.5" fill="#78350f"/><circle cx="32" cy="27" r="11" fill="#fde68a"/><path d="M21 24 C22 14 42 14 43 24 C40 19 24 19 21 24 Z" fill="#78350f"/><rect x="22" y="15" width="8.5" height="5" rx="2.5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><rect x="33.5" y="15" width="8.5" height="5" rx="2.5" fill="#fbbf24" stroke="#d97706" stroke-width="1.4"/><circle cx="28" cy="27" r="2.1" fill="#0f172a"/><circle cx="36" cy="27" r="2.1" fill="#0f172a"/><path d="M27 32 Q32 36.5 37 32" fill="none" stroke="#be185d" stroke-width="2.2" stroke-linecap="round"/></svg>'
    },
    dino: {
      id: 'dino',
      nameHe: 'דינו',
      side: 'left',
      accent: '#16a34a',
      border: '#4ade80',
      bg: '#f0fdf4',
      typingHe: 'דינו מכין שאלה...',
      speech: { pitch: 1.18, rate: 1.06 },
      svg: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><path d="M19 50 C19 36 45 36 45 50" fill="#22c55e"/><ellipse cx="32" cy="27" rx="13" ry="11" fill="#4ade80"/><path d="M24 15 L27 10 L30 15 M32 14 L35 9 L38 14" stroke="#15803d" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="27" cy="25" r="2.2" fill="#0f172a"/><circle cx="37" cy="25" r="2.2" fill="#0f172a"/><path d="M27 31 Q32 35 37 31" fill="none" stroke="#14532d" stroke-width="2.2" stroke-linecap="round"/></svg>'
    },
    yossi: {
      id: 'yossi',
      nameHe: 'פרופ׳ יוסי',
      side: 'right',
      accent: '#b45309',
      border: '#f59e0b',
      bg: '#fffbeb',
      typingHe: 'פרופ׳ יוסי מנסח שאלת בחינה...',
      speech: { pitch: 0.84, rate: 0.96 },
      svg: '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><path d="M15 50 C17 37 47 37 49 50" fill="#92400e"/><circle cx="32" cy="25" r="11" fill="#fde68a"/><path d="M21 21 C24 14 40 14 43 21" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><circle cx="27.5" cy="24.5" r="2.9" fill="none" stroke="#0f172a" stroke-width="1.6"/><circle cx="36.5" cy="24.5" r="2.9" fill="none" stroke="#0f172a" stroke-width="1.6"/><line x1="30.4" y1="24.5" x2="33.6" y2="24.5" stroke="#0f172a" stroke-width="1.5"/><path d="M26 32 Q32 37 38 32" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/></svg>'
    }
  };

  function getCharacterAvatarHtml(charId, pose) {
    // Seamless upgrade hook: if Agent 03 NanoBananaCastStudio is loaded, use its 150+ RGBA poses!
    const studio = OpenU.Wave8 && OpenU.Wave8.NanoBananaCastStudio;
    if (studio && typeof studio.getPoseDataUrl === 'function') {
      const url = studio.getPoseDataUrl(charId, pose || 'default');
      if (url) {
        return '<img class="df8-avatar-img" src="' + escapeHtml(url) + '" alt="' + escapeHtml((CAST_PROFILES[charId] || CAST_PROFILES.avital).nameHe) + '" />';
      }
    }
    return (CAST_PROFILES[charId] || CAST_PROFILES.avital).svg;
  }

  // ---------------------------------------------------------------------------
  // 4. Built-in Audio & Voice Bridge (Delegates to Agent 12 if loaded)
  // ---------------------------------------------------------------------------
  function createAudioBridge() {
    let ctx = null;
    let muted = false;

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
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol || 0.09, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    return {
      setMuted(m) {
        muted = !!m;
        if (muted) this.stopSpeech();
      },
      isMuted() { return muted; },
      playPop(charId) {
        const ext = OpenU.Wave8 && OpenU.Wave8.AudioVoiceAndMusic;
        if (ext && typeof ext.playCharacterChime === 'function' && !muted) {
          try { ext.playCharacterChime(charId); return; } catch (_) {}
        }
        const pitchMap = { avital: 523.25, yair: 440, maayan: 659.25, dino: 587.33, yossi: 349.23 };
        const f = pitchMap[charId] || 523.25;
        tone(f, 0.09, 'triangle', 0.08, 0);
        tone(f * 1.25, 0.11, 'sine', 0.06, 0.05);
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
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.2, 'triangle', 0.1, i * 0.08));
      },
      stopSpeech() {
        try {
          if (global.speechSynthesis) global.speechSynthesis.cancel();
        } catch (_) {}
      },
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
          u.pitch = prof.pitch;
          u.rate = prof.rate;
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
  // ---------------------------------------------------------------------------
  // 5. Built-in Media & Simulation Mounter (Delegates to Agent 05 / 06 if loaded)
  // ---------------------------------------------------------------------------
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

  function mountEmbeddedMedia(hostEl, turn, reg, audio) {
    // Delegate to Agent 05 (Video) or Agent 06 (Sim) when integrated in Master App
    if (turn.mediaId && OpenU.Wave8.AnimatedVideoClipsStudio && typeof OpenU.Wave8.AnimatedVideoClipsStudio.mount === 'function') {
      OpenU.EventBus.emit('video:play', { mediaId: turn.mediaId });
      const inst = OpenU.Wave8.AnimatedVideoClipsStudio.mount(hostEl, { mediaId: turn.mediaId });
      if (inst && typeof inst.cleanup === 'function') reg.addCleanup(() => inst.cleanup());
      return;
    }
    if (turn.simId && OpenU.Wave8.InteractiveSimsMaster && typeof OpenU.Wave8.InteractiveSimsMaster.mount === 'function') {
      const inst = OpenU.Wave8.InteractiveSimsMaster.mount(hostEl, { simId: turn.simId });
      if (inst && typeof inst.cleanup === 'function') reg.addCleanup(() => inst.cleanup());
      return;
    }

    // Rich built-in interactive 60FPS animated clip / simulation
    const mode = turn.simId === 'sim_1_2' ? 'util' : (turn.simId === 'sim_1_6' ? 'trap' : 'layers');
    hostEl.innerHTML =
      '<div class="df8-media-card">' +
        '<div class="df8-media-canvas-wrap"><canvas class="df8-media-canvas"></canvas></div>' +
        '<div class="df8-media-controls"></div>' +
      '</div>';

    const canvas = hostEl.querySelector('.df8-media-canvas');
    const ctrls = hostEl.querySelector('.df8-media-controls');
    const dpr = Math.min(2, global.devicePixelRatio || 1);
    let w = Math.max(280, hostEl.clientWidth - 20 || 480);
    const h = 210;
    function resizeCanvas() {
      w = Math.max(280, (hostEl.clientWidth || 480) - 20);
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

    if (mode === 'layers') {
      let playing = true;
      let progress = 0; // 0..1 loop (10s animated explainer clip)
      let activeLayer = 0;
      const layerNames = ['יישומי משתמש (User Apps)', 'מערכת הפעלה — מצב גרעין (OS Kernel)', 'חומרה פיזית (CPU / RAM / Disk)'];
      ctrls.innerHTML =
        '<button type="button" class="df8-mini-btn" data-act="toggle">⏸ השהה</button>' +
        '<button type="button" class="df8-mini-btn" data-act="step">הדגש שכבה הבאה</button>' +
        '<input type="range" class="df8-scrubber" min="0" max="100" value="0" aria-label="ציר זמן אנימציה" />';
      const btnToggle = ctrls.querySelector('[data-act="toggle"]');
      const btnStep = ctrls.querySelector('[data-act="step"]');
      const scrubber = ctrls.querySelector('.df8-scrubber');

      reg.on(btnToggle, 'click', () => {
        playing = !playing;
        btnToggle.textContent = playing ? '⏸ השהה' : '▶ נגן';
        audio.playPop('maayan');
      });
      reg.on(btnStep, 'click', () => {
        activeLayer = (activeLayer + 1) % 3;
        audio.playPop('maayan');
      });
      reg.on(scrubber, 'input', () => {
        progress = Number(scrubber.value) / 100;
        activeLayer = Math.min(2, Math.floor(progress * 3));
      });

      let last = 0;
      function draw(ts) {
        if (reg.isDestroyed() || !canvas.isConnected) return;
        const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
        last = ts;
        if (playing) {
          progress = (progress + dt * 0.11) % 1;
          activeLayer = Math.min(2, Math.floor(progress * 3));
          scrubber.value = String(Math.round(progress * 100));
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);

        const colors = [
          { bg: '#e0f2fe', stroke: '#0284c7', text: '#0c4a6e' },
          { bg: '#ede9fe', stroke: '#7c3aed', text: '#4c1d95' },
          { bg: '#dcfce7', stroke: '#16a34a', text: '#14532d' }
        ];
        for (let i = 0; i < 3; i++) {
          const y = 18 + i * 58;
          const isHot = i === activeLayer;
          roundRect(ctx, 22, y, w - 44, 46, 12, colors[i].bg, colors[i].stroke, isHot ? 3.2 : 1.5);
          ctx.fillStyle = colors[i].text;
          ctx.font = (isHot ? '800 ' : '700 ') + '13px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(layerNames[i], w / 2, y + 28);
        }
        // Flowing syscall pulse dot
        const py = 40 + progress * 116;
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.arc(w - 42, py, 6, 0, Math.PI * 2);
        ctx.fill();
        reg.raf(draw);
      }
      reg.raf(draw);
    } else if (mode === 'util') {
      let nProcs = 4;
      let pWait = 0.8;
      ctrls.innerHTML =
        '<label class="df8-slider-lbl">תהליכים (<span dir="ltr" style="unicode-bidi:isolate;">n=' + nProcs + '</span>): <input type="range" id="df8-n" min="1" max="10" value="4" /></label>' +
        '<label class="df8-slider-lbl">המתנה ל-I/O (<span dir="ltr" style="unicode-bidi:isolate;">p=80%</span>): <input type="range" id="df8-p" min="20" max="90" step="10" value="80" /></label>';
      const inpN = ctrls.querySelector('#df8-n');
      const inpP = ctrls.querySelector('#df8-p');

      function drawUtil() {
        const util = Math.round((1 - Math.pow(pWait, nProcs)) * 100);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 14px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ניצולת מעבד = 1 - p^n = ' + util + '%', w / 2, 28);

        const barW = Math.min(340, w - 60);
        const bx = (w - barW) / 2;
        roundRect(ctx, bx, 46, barW, 28, 10, '#f1f5f9', '#cbd5e1', 1.5);
        roundRect(ctx, bx, 46, Math.max(12, (barW * util) / 100), 28, 10, util >= 70 ? '#22c55e' : '#f59e0b', null, 0);

        // Curve plot for n=1..10
        const gx = 36, gy = 178, gw = w - 72, gh = 76;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy);
        ctx.stroke();

        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let k = 1; k <= 10; k++) {
          const u = 1 - Math.pow(pWait, k);
          const x = gx + ((k - 1) / 9) * gw;
          const y = gy - u * gh;
          if (k === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const curX = gx + ((nProcs - 1) / 9) * gw;
        const curY = gy - (1 - Math.pow(pWait, nProcs)) * gh;
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.arc(curX, curY, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      reg.on(inpN, 'input', () => {
        nProcs = Number(inpN.value);
        inpN.parentElement.querySelector('span').textContent = 'n=' + nProcs;
        drawUtil();
      });
      reg.on(inpP, 'input', () => {
        pWait = Number(inpP.value) / 100;
        inpP.parentElement.querySelector('span').textContent = 'p=' + Math.round(pWait * 100) + '%';
        drawUtil();
      });
      drawUtil();
    } else {
      let step = 0;
      const steps = [
        '1. תוכנית המשתמש דוחפת פרמטרים וקוראת ל-read()',
        '2. ספריית C טוענת את מספר הקריאה ומבצעת פקודת TRAP',
        '3. המעבד הופך את סיבית המצב ב-PSW מ-1 ל-0 (מצב גרעין)',
        '4. הקרנל קורא את המידע מהדיסק ומחזיר שליטה למצב משתמש'
      ];
      ctrls.innerHTML = '<button type="button" class="df8-mini-btn" data-act="next">שלב הבא ב-TRAP ←</button>';
      const btn = ctrls.querySelector('[data-act="next"]');
      function drawTrap() {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        const inKernel = step === 2 || step === 3;
        roundRect(ctx, 20, 20, w - 40, 56, 12, inKernel ? '#f1f5f9' : '#e0f2fe', '#0284c7', inKernel ? 1.5 : 3);
        roundRect(ctx, 20, 108, w - 40, 56, 12, inKernel ? '#ede9fe' : '#f1f5f9', '#7c3aed', inKernel ? 3 : 1.5);
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('User Mode (PSW=1)', w / 2, 52);
        ctx.fillText('Kernel Mode (PSW=0)', w / 2, 140);
        ctx.fillStyle = '#be185d';
        ctx.font = '700 12.5px system-ui, sans-serif';
        ctx.fillText(steps[step], w / 2, 192);
      }
      reg.on(btn, 'click', () => {
        step = (step + 1) % steps.length;
        audio.playPop('maayan');
        drawTrap();
      });
      drawTrap();
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Scoped CSS Injection (Bright Duolingo Mobile UX + Cumulative Feed)
  // ---------------------------------------------------------------------------
  let stylesAdded = false;
  function injectStyles() {
    if (stylesAdded || !global.document) return;
    stylesAdded = true;
    const st = global.document.createElement('style');
    st.id = 'openu-w8-dialogue-feed-styles';
    st.textContent = `
      .df8-shell {
        direction: rtl;
        font-family: 'Rubik', 'Assistant', 'Heebo', system-ui, -apple-system, sans-serif;
        width: 100%;
        max-width: 680px;
        margin: 0 auto;
        color: #0f172a;
        box-sizing: border-box;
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
        padding: 10px 14px;
        margin-bottom: 12px;
      }
      .df8-topic-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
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
      }
      .df8-pill-btn.active {
        background: #0284c7;
        border-color: #0369a1;
        color: #ffffff;
      }
      .df8-progress-bar {
        width: 100%;
        height: 10px;
        background: #e2e8f0;
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 14px;
      }
      .df8-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #58cc02, #22c55e);
        border-radius: 999px;
        transition: width 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .df8-topic-heading {
        font-size: 19px;
        font-weight: 900;
        margin: 0 0 12px;
        color: #0f172a;
      }
      .df8-feed-list {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding-bottom: 18px;
      }
      .df8-turn-card {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        background: var(--t-bg, #f0f9ff);
        border: 2px solid var(--t-border, #38bdf8);
        border-radius: 20px;
        padding: 13px 14px;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
        position: relative;
      }
      .df8-turn-card.is-reply {
        margin-right: 14px;
      }
      @keyframes df8SpringInRight {
        0% { opacity: 0; transform: translateX(30px) scale(0.96); }
        70% { opacity: 1; transform: translateX(-3px) scale(1.01); }
        100% { opacity: 1; transform: translateX(0) scale(1); }
      }
      @keyframes df8SpringInLeft {
        0% { opacity: 0; transform: translateX(-30px) scale(0.96); }
        70% { opacity: 1; transform: translateX(3px) scale(1.01); }
        100% { opacity: 1; transform: translateX(0) scale(1); }
      }
      .df8-anim-right { animation: df8SpringInRight 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
      .df8-anim-left { animation: df8SpringInLeft 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
      .df8-avatar-box {
        flex: 0 0 54px;
        width: 54px;
        height: 54px;
      }
      .df8-avatar-img {
        width: 54px;
        height: 54px;
        object-fit: contain;
        display: block;
      }
      .df8-turn-body {
        flex: 1;
        min-width: 0;
      }
      .df8-turn-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 4px;
      }
      .df8-char-name {
        font-size: 14.5px;
        font-weight: 900;
        color: var(--t-accent, #0284c7);
      }
      .df8-speak-mini {
        border: 1.5px solid #cbd5e1;
        background: #ffffff;
        border-radius: 999px;
        padding: 2px 8px;
        font-size: 12px;
        cursor: pointer;
      }
      .df8-turn-text {
        font-size: 15px;
        line-height: 1.6;
        color: #0f172a;
      }
      .df8-typing-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 9px 14px;
        border-radius: 999px;
        background: #f1f5f9;
        border: 2px solid #cbd5e1;
        font-size: 13.5px;
        font-weight: 800;
        color: #334155;
      }
      .df8-dots span {
        display: inline-block;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #0284c7;
        margin: 0 2px;
        animation: df8DotPulse 0.9s infinite ease-in-out;
      }
      .df8-dots span:nth-child(2) { animation-delay: 0.15s; }
      .df8-dots span:nth-child(3) { animation-delay: 0.3s; }
      @keyframes df8DotPulse {
        0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
        40% { transform: scale(1.1); opacity: 1; }
      }
      .df8-media-card {
        margin-top: 10px;
        background: #ffffff !important;
        color: #0f172a !important;
        border: 2px solid #f472b6;
        border-radius: 16px;
        padding: 10px;
      }
      .df8-media-canvas-wrap {
        background-color: #ffffff !important;
        border-radius: 10px;
        overflow: hidden;
      }
      .df8-media-canvas {
        display: block;
        width: 100%;
        touch-action: none;
        background-color: #ffffff !important;
      }
      .df8-media-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin-top: 8px;
      }
      .df8-mini-btn {
        border: 2px solid #ec4899;
        background: #fdf2f8;
        color: #9d174d;
        border-radius: 10px;
        padding: 6px 11px;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
      }
      .df8-scrubber {
        flex: 1;
        min-width: 110px;
      }
      .df8-slider-lbl {
        font-size: 12.5px;
        font-weight: 700;
        color: #0f172a;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .df8-sticky-cta {
        position: sticky;
        bottom: 10px;
        z-index: 20;
        padding-top: 8px;
      }
      .df8-btn-3d {
        appearance: none;
        border: none;
        width: 100%;
        padding: 14px 18px;
        border-radius: 16px;
        font-family: inherit;
        font-size: 16px;
        font-weight: 900;
        color: #ffffff;
        background: var(--b-bg, #1cb0f6);
        box-shadow: 0 5px 0 var(--b-lip, #0284c7);
        cursor: pointer;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
      }
      .df8-btn-3d:active {
        transform: translateY(4px);
        box-shadow: 0 1px 0 var(--b-lip, #0284c7);
      }
      .df8-btn-3d.green { --b-bg: #58cc02; --b-lip: #46a302; }
      .df8-btn-3d.opt {
        background: #ffffff;
        color: #0f172a;
        border: 2px solid #cbd5e1;
        box-shadow: 0 4px 0 #cbd5e1;
        text-align: right;
        font-size: 14.5px;
        margin-bottom: 9px;
      }
      .df8-btn-3d.opt.correct {
        background: #dcfce7;
        color: #14532d;
        border-color: #22c55e;
        box-shadow: 0 4px 0 #16a34a;
      }
      .df8-btn-3d.opt.wrong {
        background: #fee2e2;
        color: #7f1d1d;
        border-color: #ef4444;
        box-shadow: 0 4px 0 #dc2626;
      }
      .df8-q-feedback {
        margin: 10px 0 12px;
        padding: 12px 14px;
        border-radius: 14px;
        font-size: 14px;
        line-height: 1.55;
        font-weight: 700;
      }
      .df8-q-feedback.ok { background: #dcfce7; border: 2px solid #22c55e; color: #14532d; }
      .df8-q-feedback.err { background: #fee2e2; border: 2px solid #ef4444; color: #7f1d1d; }
      .df8-summary-box {
        background: #ffffff;
        border: 2px solid #a78bfa;
        border-radius: 18px;
        padding: 16px;
        margin-bottom: 14px;
      }
      .df8-summary-box h3 { margin: 0 0 10px; font-size: 16px; color: #5b21b6; }
      .df8-summary-box ul { margin: 0; padding-right: 18px; line-height: 1.65; font-size: 14.5px; }
    `;
    global.document.head.appendChild(st);
  }

  // ---------------------------------------------------------------------------
  // 7. Main Cumulative Vertical Dialogue Feed Player Controller
  // ---------------------------------------------------------------------------
  let activeRegistries = new Set();
  let appCtx = {};

  function normalizeSubchapter(raw) {
    if (raw && Array.isArray(raw.topics) && raw.topics.length) return raw;
    // Graceful auto-adaptation if a legacy v7 microScreens object is passed
    return {
      subchapterId: (raw && raw.subchapterId) || '1.1',
      chapterNumber: (raw && raw.chapterNumber) || 1,
      title: sanitizeUiText((raw && raw.title) || '1.1 מהי מערכת הפעלה?'),
      topics: [{
        topicId: 't_fallback_1',
        title: sanitizeUiText((raw && raw.title) || 'יסודות הנושא'),
        dialogueThread: [
          { turnId: '1', character: 'avital', pose: 'explain_warm', html: 'בואו נלמד יחד את הרעיון המרכזי של תת-הפרק בצורה ברורה וישירה.' },
          { turnId: '2', character: 'yair', pose: 'sharpen_point', replyTo: '1', html: 'חשוב לשים לב להגדרה המדויקת ולשימוש שלה בשאלות הבחינה.' }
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
    const subchapter = normalizeSubchapter(opts.subchapter || opts);
    const onTopicComplete = typeof opts.onTopicComplete === 'function' ? opts.onTopicComplete : null;
    const onSubchapterComplete = typeof opts.onSubchapterComplete === 'function' ? opts.onSubchapterComplete : null;
    const onExit = typeof opts.onExit === 'function' ? opts.onExit : null;

    const state = {
      topicIdx: Math.max(0, Math.min(subchapter.topics.length - 1, opts.initialTopicIdx || 0)),
      mode: 'feed', // 'feed' | 'questions' | 'summary' | 'complete'
      revealedCount: 1,
      isTyping: false,
      qIdx: 0,
      qQueue: [],
      xpEarned: 0
    };

    const shell = global.document.createElement('div');
    shell.className = 'df8-shell';
    containerEl.innerHTML = '';
    containerEl.appendChild(shell);

    OpenU.EventBus.emit('node:open', { subchapterId: subchapter.subchapterId, title: subchapter.title });

    function currentTopic() {
      return subchapter.topics[state.topicIdx];
    }

    function buildTurnElement(turn) {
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
      card.innerHTML =
        '<div class="df8-avatar-box">' + getCharacterAvatarHtml(charId, turn.pose) + '</div>' +
        '<div class="df8-turn-body">' +
          '<div class="df8-turn-head">' +
            '<span class="df8-char-name">' + escapeHtml(prof.nameHe) + '</span>' +
            '<button type="button" class="df8-speak-mini" aria-label="הקרא הודעה">🔊</button>' +
          '</div>' +
          '<div class="df8-turn-text">' + cleanHtml + '</div>' +
          (turn.mediaType === 'video_or_sim' || turn.simId || turn.mediaId ? '<div class="df8-media-slot"></div>' : '') +
        '</div>';

      reg.on(card.querySelector('.df8-speak-mini'), 'click', () => {
        audio.speak(charId, cleanHtml);
      });

      const mediaSlot = card.querySelector('.df8-media-slot');
      if (mediaSlot) {
        mountEmbeddedMedia(mediaSlot, turn, reg, audio);
      }
      return card;
    }

    function renderTopBar() {
      const topic = currentTopic();
      const totalTurns = topic.dialogueThread.length;
      const pct = state.mode === 'questions'
        ? 100
        : Math.round((Math.min(state.revealedCount, totalTurns) / Math.max(1, totalTurns)) * 100);

      const pillsHtml = subchapter.topics.map((t, i) =>
        '<button type="button" class="df8-pill-btn' + (i === state.topicIdx ? ' active' : '') + '" data-jump-topic="' + i + '">נושא ' + (i + 1) + '</button>'
      ).join('');

      return (
        '<div class="df8-topbar">' +
          '<div class="df8-topic-pills">' + pillsHtml + '</div>' +
          '<div class="df8-topic-pills">' +
            '<button type="button" class="df8-pill-btn' + (state.mode === 'summary' ? ' active' : '') + '" id="df8-btn-summary">⚡ תקציר מהיר</button>' +
            '<button type="button" class="df8-pill-btn" id="df8-btn-readall">🔊 קרא שיחה</button>' +
          '</div>' +
        '</div>' +
        '<div class="df8-progress-bar"><div class="df8-progress-fill" style="width:' + pct + '%"></div></div>'
      );
    }

    function wireTopBar() {
      shell.querySelectorAll('[data-jump-topic]').forEach((b) => {
        reg.on(b, 'click', () => {
          state.topicIdx = Number(b.getAttribute('data-jump-topic'));
          state.mode = 'feed';
          state.revealedCount = 1;
          state.isTyping = false;
          audio.stopSpeech();
          renderFeedView();
        });
      });
      const btnSum = shell.querySelector('#df8-btn-summary');
      if (btnSum) {
        reg.on(btnSum, 'click', () => {
          state.mode = state.mode === 'summary' ? 'feed' : 'summary';
          render();
        });
      }
      const btnRead = shell.querySelector('#df8-btn-readall');
      if (btnRead) {
        reg.on(btnRead, 'click', () => {
          const t = currentTopic();
          const latest = t.dialogueThread[Math.min(state.revealedCount - 1, t.dialogueThread.length - 1)];
          if (latest) audio.speak(latest.character, latest.html);
        });
      }
    }

    function renderFeedView() {
      const topic = currentTopic();
      const turns = topic.dialogueThread || [];
      const allRevealed = state.revealedCount >= turns.length;

      shell.innerHTML =
        renderTopBar() +
        '<h2 class="df8-topic-heading">' + escapeHtml(sanitizeUiText(topic.title)) + '</h2>' +
        '<div class="df8-feed-list" id="df8-feed-list"></div>' +
        '<div id="df8-typing-slot"></div>' +
        '<div class="df8-sticky-cta">' +
          '<button type="button" class="df8-btn-3d' + (allRevealed ? ' green' : '') + '" id="df8-next-turn">' +
            (allRevealed ? 'עבור לשאלות על הנושא ←' : 'המשך ↓') +
          '</button>' +
        '</div>';

      wireTopBar();
      const list = shell.querySelector('#df8-feed-list');
      for (let i = 0; i < Math.min(state.revealedCount, turns.length); i++) {
        list.appendChild(buildTurnElement(turns[i]));
      }

      const btnNext = shell.querySelector('#df8-next-turn');
      reg.on(btnNext, 'click', () => {
        if (state.isTyping) return;
        audio.haptic(14);
        if (state.revealedCount < turns.length) {
          // Cumulative append: NEVER remove previous turns! Show brief 180ms typing indicator, then append below.
          state.isTyping = true;
          const nextTurn = turns[state.revealedCount];
          const prof = CAST_PROFILES[nextTurn.character] || CAST_PROFILES.yair;
          const typingSlot = shell.querySelector('#df8-typing-slot');
          typingSlot.innerHTML =
            '<div class="df8-typing-pill">' +
              '<span>' + escapeHtml(prof.typingHe) + '</span>' +
              '<span class="df8-dots"><span></span><span></span><span></span></span>' +
            '</div>';
          reg.setTimeout(() => {
            typingSlot.innerHTML = '';
            state.revealedCount++;
            state.isTyping = false;
            const newCard = buildTurnElement(nextTurn);
            list.appendChild(newCard);
            audio.playPop(nextTurn.character);
            // Update progress bar & CTA smoothly without re-rendering existing cards!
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
          // All turns in this topic are complete -> Transition to Questions Screen!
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
        '<div class="df8-summary-box">' +
          '<h3>תקציר מהיר לפני מבחן — ' + escapeHtml(sanitizeUiText(topic.title)) + '</h3>' +
          '<ul>' + bullets + '</ul>' +
        '</div>' +
        '<button type="button" class="df8-btn-3d green" id="df8-back-to-feed">חזרה לשיחה המלאה ←</button>';
      wireTopBar();
      reg.on(shell.querySelector('#df8-back-to-feed'), 'click', () => {
        state.mode = 'feed';
        renderFeedView();
      });
    }

    function startQuestionsScreen() {
      const topic = currentTopic();
      const qs = Array.isArray(topic.questionsScreen) ? topic.questionsScreen : [];
      if (!qs.length) {
        finishTopic();
        return;
      }
      state.mode = 'questions';
      state.qQueue = qs.slice();
      state.qIdx = 0;

      // Delegate to Agent 09 if integrated
      if (OpenU.Wave8.PedagogyAndQuestions && typeof OpenU.Wave8.PedagogyAndQuestions.mountQuestions === 'function') {
        shell.innerHTML = renderTopBar() + '<div id="df8-ext-q-slot"></div>';
        wireTopBar();
        const qInst = OpenU.Wave8.PedagogyAndQuestions.mountQuestions(shell.querySelector('#df8-ext-q-slot'), {
          questions: state.qQueue,
          onComplete: () => finishTopic()
        });
        if (qInst && typeof qInst.cleanup === 'function') reg.addCleanup(() => qInst.cleanup());
        return;
      }

      renderCurrentQuestion();
    }

    function renderCurrentQuestion() {
      const q = state.qQueue[state.qIdx];
      if (!q) {
        finishTopic();
        return;
      }
      const charId = CAST_PROFILES[q.character] ? q.character : (q.difficulty === 'hard' ? 'yossi' : 'dino');
      const prof = CAST_PROFILES[charId];
      let answered = false;

      shell.innerHTML =
        renderTopBar() +
        '<div class="df8-turn-card ' + (prof.side === 'right' ? 'df8-anim-right' : 'df8-anim-left') + '" style="--t-bg:' + prof.bg + ';--t-border:' + prof.border + ';--t-accent:' + prof.accent + ';margin-bottom:14px;">' +
          '<div class="df8-avatar-box">' + getCharacterAvatarHtml(charId, q.difficulty === 'hard' ? 'exam_deep' : 'ask_easy') + '</div>' +
          '<div class="df8-turn-body">' +
            '<div class="df8-turn-head"><span class="df8-char-name">' + escapeHtml(prof.nameHe) + '</span><span style="font-size:12px;font-weight:800;color:#64748b;">שאלה ' + (state.qIdx + 1) + ' מתוך ' + state.qQueue.length + '</span></div>' +
            '<div class="df8-turn-text">' + sanitizeUiText(q.promptHtml) + '</div>' +
          '</div>' +
        '</div>' +
        '<div id="df8-q-opts">' +
          (q.options || []).map((opt, idx) =>
            '<button type="button" class="df8-btn-3d opt" data-opt-idx="' + idx + '">' + sanitizeUiText(opt) + '</button>'
          ).join('') +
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
            state.xpEarned += 25;
            audio.playCorrect();
            audio.haptic(18);
            OpenU.EventBus.emit('question:answered', { qId: q.qId, correct: true, character: charId });
            OpenU.EventBus.emit('xp:gained', { amount: 25, source: 'dialogue_question' });
            fb.innerHTML = '<div class="df8-q-feedback ok">מצוין! ' + sanitizeUiText(q.explainHtml || '') + '</div>';
          } else {
            audio.playWrong();
            audio.haptic([25, 35, 25]);
            OpenU.EventBus.emit('question:answered', { qId: q.qId, correct: false, character: charId });
            // Natural retry at end of queue if not already retried
            if (!q._retried) {
              const clone = Object.assign({}, q, { _retried: true });
              state.qQueue.push(clone);
            }
            fb.innerHTML = '<div class="df8-q-feedback err">כמעט — נחזור לזה עוד רגע כדי שזה יישב מצוין: ' + sanitizeUiText(q.explainHtml || '') + '</div>';
          }
          const cont = global.document.createElement('button');
          cont.type = 'button';
          cont.className = 'df8-btn-3d green';
          cont.textContent = state.qIdx + 1 < state.qQueue.length ? 'לשאלה הבאה ←' : 'סיום השאלות ←';
          fb.appendChild(cont);
          reg.on(cont, 'click', () => {
            state.qIdx++;
            renderCurrentQuestion();
          });
        });
      });
    }

    function finishTopic() {
      const topic = currentTopic();
      audio.playCelebrate();
      OpenU.EventBus.emit('topic:completed', {
        subchapterId: subchapter.subchapterId,
        topicId: topic.topicId,
        xpEarned: state.xpEarned
      });
      if (onTopicComplete) onTopicComplete({ subchapterId: subchapter.subchapterId, topicId: topic.topicId, xpEarned: state.xpEarned });

      const hasMoreTopics = state.topicIdx + 1 < subchapter.topics.length;
      state.mode = 'complete';
      shell.innerHTML =
        renderTopBar() +
        '<div class="df8-summary-box" style="text-align:center;">' +
          '<div style="font-size:40px;margin-bottom:6px;">🎉</div>' +
          '<h3>סיימתם בהצלחה את הנושא: ' + escapeHtml(sanitizeUiText(topic.title)) + '</h3>' +
          '<p style="color:#475569;font-weight:700;">צברתם +' + state.xpEarned + ' XP בשיחה ובשאלות.</p>' +
          '<button type="button" class="df8-btn-3d green" id="df8-next-stage">' +
            (hasMoreTopics ? 'עבור לנושא הבא בתת-הפרק ←' : 'סיום תת-הפרק וחזרה למפה ←') +
          '</button>' +
        '</div>';
      wireTopBar();
      reg.on(shell.querySelector('#df8-next-stage'), 'click', () => {
        if (hasMoreTopics) {
          state.topicIdx++;
          state.mode = 'feed';
          state.revealedCount = 1;
          renderFeedView();
        } else {
          if (onSubchapterComplete) onSubchapterComplete({ subchapterId: subchapter.subchapterId, xpEarned: state.xpEarned });
          if (onExit) onExit({ completed: true });
        }
      });
    }

    function render() {
      if (state.mode === 'summary') renderSummaryView();
      else if (state.mode === 'questions') renderCurrentQuestion();
      else renderFeedView();
    }

    renderFeedView();

    return {
      subchapterId: subchapter.subchapterId,
      getState() { return Object.assign({}, state); },
      setMuted(m) { audio.setMuted(m); },
      cleanup() {
        reg.destroy();
        activeRegistries.delete(reg);
      }
    };
  }

  function init(appContext) {
    appCtx = Object.assign({}, appCtx, appContext || {});
    injectStyles();
    return OpenU.Wave8.DialogueFeedPlayer;
  }

  function cleanup() {
    activeRegistries.forEach((r) => r.destroy());
    activeRegistries.clear();
  }

  // Canonical Wave 8 Export
  OpenU.Wave8.DialogueFeedPlayer = {
    version: '8.0.0',
    agentId: 'agent_02',
    CAST_PROFILES,
    sanitizeUiText,
    wrapLtr,
    init,
    mount,
    cleanup
  };
})(typeof window !== 'undefined' ? window : globalThis);
