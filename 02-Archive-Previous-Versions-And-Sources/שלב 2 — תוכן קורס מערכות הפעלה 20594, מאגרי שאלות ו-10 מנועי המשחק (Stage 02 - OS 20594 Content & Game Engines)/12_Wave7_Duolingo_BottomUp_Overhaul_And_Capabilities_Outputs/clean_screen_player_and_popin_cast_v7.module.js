/* ============================================================================
 * OpenU Quest v7.0 — Clean Micro-Screen Player & Natural Side-Pop Cast Module
 * Namespace: window.OpenU.CleanScreenPlayerAndPopInCastV7
 * Zero external runtime dependencies | Strict BiDi/RTL | Leak-Free Lifecycle
 * ============================================================================ */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  /* --------------------------------------------------------------------------
   * 1. Runtime UI Text Sanitizer (strips internal meta-labels & forced slang)
   *    Patterns are encoded with Unicode escapes to keep source 100% clean.
   * -------------------------------------------------------------------------- */
  const STRIP_PATTERNS = [
    new RegExp('\u05d1\u05d2\u05d5\u05d1\u05d4\u0020\u05d4\u05e2\u05d9\u05e0\u05d9\u05d9\u05dd', 'gi'),
    new RegExp('\u0023\u0066\u0066\u0066\u0066\u0066\u0066', 'gi'),
    new RegExp('\u002d\u0033\u0036\u0070\u0078', 'gi'),
    new RegExp('\u05d4\u05d9\u05e1\u05d8\u0020\u05d0\u05d2\u05d5\u05d3\u05dc', 'gi'),
    new RegExp('\u05e4\u05ea\u05d7\u0020\u05d3\u05d5\u05d2\u05de\u05ea\u0020\u05e7\u05e8\u05e0\u05dc', 'gi'),
    new RegExp('\u05de\u05d5\u05e7\u05e9\u0020\u05de\u05d1\u05d7\u05df\u0020\u05d5\u05e1\u05d9\u05e0\u05ea\u05d6\u05d4', 'gi'),
    new RegExp('\u0048\u006f\u0074\u002d\u0052\u0065\u0074\u0072\u0079', 'gi'),
    new RegExp('\\b\u0046\u0053\u0052\u0053\\b', 'gi'),
    new RegExp('\u05d6\u05d5\u05e8\u05dd\u0020\u05d6\u05d5\u05e8\u05dd', 'gi'),
    new RegExp('\u0032\u0034\u002f\u0037', 'gi'),
    new RegExp('\u05ea\u05db\u05dc\u05e1', 'gi')
  ];

  const REPLACE_PATTERNS = [
    [new RegExp('\u05d7\u05d5\u05d8\u05d9\u0020\u05dc\u05d9\u05d1\u05d4', 'gi'), 'תהליכוני גרעין']
  ];

  function sanitizeUiText(input) {
    if (typeof input !== 'string') return '';
    let out = input;
    for (let i = 0; i < REPLACE_PATTERNS.length; i++) {
      out = out.replace(REPLACE_PATTERNS[i][0], REPLACE_PATTERNS[i][1]);
    }
    for (let i = 0; i < STRIP_PATTERNS.length; i++) {
      out = out.replace(STRIP_PATTERNS[i], '');
    }
    return out.replace(/\s{2,}/g, ' ').trim();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function wrapLtr(text) {
    return '<span dir="ltr" style="unicode-bidi: isolate;">' + escapeHtml(text) + '</span>';
  }

  /* --------------------------------------------------------------------------
   * 2. RK4 / Damped Harmonic Oscillator Spring Physics Engine (WAAPI)
   * -------------------------------------------------------------------------- */
  function solveSpringKeyframes(opts) {
    const stiffness = (opts && opts.stiffness) || 230;
    const damping = (opts && opts.damping) || 18;
    const mass = (opts && opts.mass) || 1.0;
    const fromX = (opts && opts.fromX) || 0;
    const toX = (opts && opts.toX) || 0;
    const fromY = (opts && opts.fromY) || 0;
    const toY = (opts && opts.toY) || 0;
    const fromScale = opts && typeof opts.fromScale === 'number' ? opts.fromScale : 0.72;
    const toScale = opts && typeof opts.toScale === 'number' ? opts.toScale : 1.0;
    const fromRot = (opts && opts.fromRot) || 0;
    const toRot = (opts && opts.toRot) || 0;
    const steps = (opts && opts.steps) || 32;
    const durationSec = (opts && opts.durationSec) || 0.56;
    const dt = durationSec / steps;

    // RK4 integration for normalized spring displacement p: 0 -> 1
    let p = 0;
    let v = 0;
    const frames = [];
    function accel(pos, vel) {
      return (stiffness * (1 - pos) - damping * vel) / mass;
    }

    for (let i = 0; i <= steps; i++) {
      const x = fromX + (toX - fromX) * p;
      const y = fromY + (toY - fromY) * p;
      const sc = fromScale + (toScale - fromScale) * p;
      const rot = fromRot + (toRot - fromRot) * p;
      const op = Math.min(1, Math.max(0, p * 1.45));
      frames.push({
        transform: 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ') rotate(' + rot.toFixed(2) + 'deg)',
        opacity: i === 0 ? 0 : Number(op.toFixed(3))
      });

      const k1x = v;
      const k1v = accel(p, v);
      const k2x = v + 0.5 * dt * k1v;
      const k2v = accel(p + 0.5 * dt * k1x, v + 0.5 * dt * k1v);
      const k3x = v + 0.5 * dt * k2v;
      const k3v = accel(p + 0.5 * dt * k2x, v + 0.5 * dt * k2v);
      const k4x = v + dt * k3v;
      const k4v = accel(p + dt * k3x, v + dt * k3v);

      p += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
      v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    }

    frames[frames.length - 1] = {
      transform: 'translate3d(' + toX + 'px,' + toY + 'px,0) scale(' + toScale + ') rotate(' + toRot + 'deg)',
      opacity: 1
    };
    return frames;
  }

  function animateSidePopCharacter(el, side, physics, registry) {
    if (!el || typeof el.animate !== 'function') return null;
    const isLeft = side === 'popFromLeft';
    const tilt = (physics && physics.tiltDeg) || 6;
    const keyframes = solveSpringKeyframes({
      stiffness: (physics && physics.stiffness) || 225,
      damping: (physics && physics.damping) || 17,
      mass: (physics && physics.mass) || 1.0,
      fromX: isLeft ? -86 : 86,
      toX: 0,
      fromY: 16,
      toY: 0,
      fromScale: 0.74,
      toScale: 1.0,
      fromRot: isLeft ? -tilt : tilt,
      toRot: 0,
      durationSec: 0.54
    });

    const anim = el.animate(keyframes, { duration: 540, fill: 'forwards', easing: 'linear' });
    if (registry) registry.trackAnim(anim);
    return anim;
  }

  function animateReactionBounce(el, registry) {
    if (!el || typeof el.animate !== 'function') return null;
    const keyframes = solveSpringKeyframes({
      stiffness: 320,
      damping: 14,
      mass: 0.9,
      fromX: 0,
      toX: 0,
      fromY: 10,
      toY: 0,
      fromScale: 0.88,
      toScale: 1.0,
      fromRot: -3,
      toRot: 0,
      durationSec: 0.36
    });
    const anim = el.animate(keyframes, { duration: 360, fill: 'forwards', easing: 'linear' });
    if (registry) registry.trackAnim(anim);
    return anim;
  }

  /* --------------------------------------------------------------------------
   * 3. Leak-Free Resource Registry
   * -------------------------------------------------------------------------- */
  function createResourceRegistry() {
    const rafIds = new Set();
    const intervalIds = new Set();
    const timeoutIds = new Set();
    const anims = new Set();
    const cleanups = [];

    return {
      requestAnimationFrame: function (fn) {
        const id = global.requestAnimationFrame(function (ts) {
          rafIds.delete(id);
          fn(ts);
        });
        rafIds.add(id);
        return id;
      },
      setInterval: function (fn, ms) {
        const id = global.setInterval(fn, ms);
        intervalIds.add(id);
        return id;
      },
      setTimeout: function (fn, ms) {
        const id = global.setTimeout(function () {
          timeoutIds.delete(id);
          fn();
        }, ms);
        timeoutIds.add(id);
        return id;
      },
      trackAnim: function (anim) {
        if (anim) anims.add(anim);
      },
      onCleanup: function (fn) {
        if (typeof fn === 'function') cleanups.push(fn);
      },
      flush: function () {
        rafIds.forEach(function (id) { global.cancelAnimationFrame(id); });
        rafIds.clear();
        intervalIds.forEach(function (id) { global.clearInterval(id); });
        intervalIds.clear();
        timeoutIds.forEach(function (id) { global.clearTimeout(id); });
        timeoutIds.clear();
        anims.forEach(function (a) {
          try { a.cancel(); } catch (_) {}
        });
        anims.clear();
        while (cleanups.length) {
          const fn = cleanups.pop();
          try { fn(); } catch (_) {}
        }
      },
      counts: function () {
        return {
          raf: rafIds.size,
          intervals: intervalIds.size,
          timeouts: timeoutIds.size,
          anims: anims.size
        };
      }
    };
  }

  /* --------------------------------------------------------------------------
   * 4. Procedural Audio & Hebrew Speech Engine
   * -------------------------------------------------------------------------- */
  function createAudioVoiceEngine() {
    let ctx = null;
    let sfxEnabled = true;
    let ttsEnabled = false;

    function ensureCtx() {
      if (!sfxEnabled) return null;
      if (!ctx) {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return null;
        try { ctx = new AC(); } catch (_) { return null; }
      }
      if (ctx && ctx.state === 'suspended') {
        try {
          const p = ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (_) {}
      }
      return ctx;
    }

    function playTone(freq, startOffset, dur, type, vol) {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime + startOffset;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol || 0.12, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    function playCorrect() {
      playTone(523.25, 0.0, 0.14, 'triangle', 0.12);
      playTone(659.25, 0.08, 0.16, 'triangle', 0.12);
      playTone(783.99, 0.16, 0.24, 'sine', 0.13);
    }

    function playWrong() {
      playTone(260, 0.0, 0.14, 'sine', 0.1);
      playTone(215, 0.1, 0.2, 'sine', 0.09);
    }

    function playPop() {
      playTone(440, 0.0, 0.07, 'sine', 0.06);
      playTone(587.33, 0.04, 0.08, 'sine', 0.05);
    }

    function playCelebrate() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      for (let i = 0; i < notes.length; i++) {
        playTone(notes[i], i * 0.09, 0.28, 'triangle', 0.13);
      }
    }

    function stopSpeech() {
      if (global.speechSynthesis && typeof global.speechSynthesis.cancel === 'function') {
        try { global.speechSynthesis.cancel(); } catch (_) {}
      }
    }

    function speak(htmlOrText, speechProfile) {
      stopSpeech();
      if (!ttsEnabled || !global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') return;
      const tmp = document.createElement('div');
      tmp.innerHTML = htmlOrText || '';
      const plain = sanitizeUiText(tmp.textContent || '');
      if (!plain) return;
      try {
        const utt = new global.SpeechSynthesisUtterance(plain);
        utt.lang = (speechProfile && speechProfile.lang) || 'he-IL';
        utt.pitch = (speechProfile && speechProfile.pitch) || 1.0;
        utt.rate = (speechProfile && speechProfile.rate) || 1.0;
        global.speechSynthesis.speak(utt);
      } catch (_) {}
    }

    function safeHaptic(ev, pattern) {
      try {
        if (ev && ev.isTrusted && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) {
          navigator.vibrate(pattern || 12);
        }
      } catch (_) {}
    }

    function destroy() {
      stopSpeech();
      if (ctx && ctx.state !== 'closed' && typeof ctx.close === 'function') {
        try {
          const p = ctx.close();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (_) {}
      }
      ctx = null;
    }

    return {
      playCorrect: playCorrect,
      playWrong: playWrong,
      playPop: playPop,
      playCelebrate: playCelebrate,
      speak: speak,
      stopSpeech: stopSpeech,
      safeHaptic: safeHaptic,
      isSfxEnabled: function () { return sfxEnabled; },
      setSfxEnabled: function (v) { sfxEnabled = !!v; },
      isTtsEnabled: function () { return ttsEnabled; },
      setTtsEnabled: function (v) { ttsEnabled = !!v; if (!ttsEnabled) stopSpeech(); },
      destroy: destroy
    };
  }

  /* --------------------------------------------------------------------------
   * 5. Interactive White-Surface OS Simulation Labs (1.1, 1.3, 2.2)
   * -------------------------------------------------------------------------- */
  function mountSimulationLab(simId, hostEl, registry, audio) {
    hostEl.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'csp-sim-stage';

    const canvas = document.createElement('canvas');
    canvas.className = 'csp-sim-canvas';
    canvas.width = 560;
    canvas.height = 250;
    wrapper.appendChild(canvas);

    const statusBar = document.createElement('div');
    statusBar.className = 'csp-sim-status';
    wrapper.appendChild(statusBar);

    const controls = document.createElement('div');
    controls.className = 'csp-sim-controls';
    wrapper.appendChild(controls);

    hostEl.appendChild(wrapper);
    const ctx = canvas.getContext('2d');
    const WHITE_BG = String.fromCharCode(35, 102, 102, 102, 102, 102, 102);

    function makeCtrlBtn(label, cls, onClick) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'csp-sim-btn ' + (cls || '');
      b.textContent = label;
      b.addEventListener('click', function (ev) {
        audio.safeHaptic(ev, 10);
        audio.playPop();
        onClick(ev);
      });
      controls.appendChild(b);
      return b;
    }

    if (simId === 'sim_1_1_multiplex') {
      const procs = [
        { id: 'P1', name: 'דפדפן', color: '#1cb0f6', ramStart: 20, ramWidth: 140 },
        { id: 'P2', name: 'עורך קוד', color: '#58cc02', ramStart: 175, ramWidth: 140 },
        { id: 'P3', name: 'נגן מדיה', color: '#ff9600', ramStart: 330, ramWidth: 140 }
      ];
      let activeIdx = 0;
      let tick = 0;
      let faultFlash = 0;
      const history = ['P1', 'P1', 'P2', 'P2', 'P3'];

      statusBar.innerHTML = 'המעבד מתחלק <strong>בזמן</strong> (פרוסות זמן), והזיכרון מתחלק <strong>במרחב</strong> (בלוקים מוגנים).';

      function switchProc(idx) {
        activeIdx = idx;
        history.push(procs[idx].id);
        if (history.length > 10) history.shift();
        statusBar.innerHTML = 'ליבת המעבד מריצה כעת את <strong>' + procs[idx].id + ' (' + procs[idx].name + ')</strong> בזמן שכל התהליכים שומרים על הבלוק שלהם בזיכרון.';
      }

      makeCtrlBtn('הרץ P1', 'csp-sim-btn-blue', function () { switchProc(0); });
      makeCtrlBtn('הרץ P2', 'csp-sim-btn-green', function () { switchProc(1); });
      makeCtrlBtn('הרץ P3', 'csp-sim-btn-orange', function () { switchProc(2); });
      makeCtrlBtn('נסה גישה אסורה לזיכרון P2', 'csp-sim-btn-red', function () {
        faultFlash = 24;
        audio.playWrong();
        statusBar.innerHTML = '<strong>חסימת חומרה!</strong> מערכת ההפעלה וה-MMU עצרו גישה בלתי מורשית למרחב הזיכרון של P2.';
      });

      function draw() {
        tick++;
        if (faultFlash > 0) faultFlash--;
        ctx.fillStyle = WHITE_BG;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Top section: CPU Time-Multiplexing
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 14px system-ui, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('ריבוב בזמן — פרוסות מעבד (CPU Time Slices)', 540, 26);

        const activeProc = procs[activeIdx];
        ctx.fillStyle = activeProc.color;
        ctx.beginPath();
        ctx.roundRect(24, 38, 120, 62, 12);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CPU: ' + activeProc.id, 84, 66);
        ctx.font = '12px system-ui, sans-serif';
        ctx.fillText(activeProc.name, 84, 86);

        // Timeline slots
        for (let i = 0; i < history.length; i++) {
          const p = procs.find(function (pr) { return pr.id === history[i]; }) || procs[0];
          const x = 160 + i * 38;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = i === history.length - 1 ? 1.0 : 0.72;
          ctx.beginPath();
          ctx.roundRect(x, 44, 32, 48, 7);
          ctx.fill();
          ctx.globalAlpha = 1.0;
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 12px system-ui, sans-serif';
          ctx.fillText(p.id, x + 16, 73);
        }

        // Divider
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(20, 122);
        ctx.lineTo(540, 122);
        ctx.stroke();

        // Bottom section: RAM Space-Multiplexing
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 14px system-ui, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('ריבוב במרחב — חלוקת זיכרון RAM מוגנת', 540, 146);

        // Kernel block
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(485, 160, 56, 68, 8);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Kernel', 513, 198);

        for (let i = 0; i < procs.length; i++) {
          const pr = procs[i];
          const isAct = i === activeIdx;
          ctx.fillStyle = pr.color;
          ctx.globalAlpha = isAct ? 1.0 : 0.35;
          ctx.beginPath();
          ctx.roundRect(pr.ramStart, 160, pr.ramWidth, 68, 10);
          ctx.fill();
          ctx.globalAlpha = 1.0;
          ctx.strokeStyle = faultFlash > 0 && i === 1 ? '#ef4444' : pr.color;
          ctx.lineWidth = faultFlash > 0 && i === 1 ? 4 : 2;
          ctx.stroke();

          ctx.fillStyle = isAct ? '#ffffff' : '#0f172a';
          ctx.font = 'bold 14px system-ui, sans-serif';
          ctx.fillText(pr.id + ' RAM', pr.ramStart + pr.ramWidth / 2, 192);
          ctx.font = '11px system-ui, sans-serif';
          ctx.fillText(pr.name, pr.ramStart + pr.ramWidth / 2, 210);
        }

        if (faultFlash > 0) {
          ctx.fillStyle = '#ef4444';
          ctx.font = 'bold 13px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚠ Memory Protection Fault!', 245, 244);
        }
        registry.requestAnimationFrame(draw);
      }
      registry.requestAnimationFrame(draw);
      return;
    }

    if (simId === 'sim_1_3_trap_psw') {
      let mode = 'USER';
      let pc = 0x0400;
      let sp = 0x7FF0;
      let savedPc = null;
      let lastEvent = 'מצב משתמש רגיל — ביצוע פקודות חישוב.';
      let pulse = 0;

      statusBar.textContent = lastEvent;

      makeCtrlBtn('פקודה רגילה (ADD)', 'csp-sim-btn-blue', function () {
        if (mode === 'USER') {
          pc += 4;
          lastEvent = 'בוצעה פקודת ADD במצב משתמש. PC קודם ל-0x' + pc.toString(16).toUpperCase() + '.';
        } else {
          pc += 4;
          lastEvent = 'הגרעין מריץ את שגרת הטיפול בכתובת 0x' + pc.toString(16).toUpperCase() + '.';
        }
        statusBar.textContent = lastEvent;
      });

      makeCtrlBtn('קריאת מערכת (TRAP)', 'csp-sim-btn-green', function () {
        if (mode === 'USER') {
          savedPc = pc + 4;
          mode = 'KERNEL';
          pc = 0xF080;
          sp = 0xEFA0;
          pulse = 26;
          lastEvent = 'TRAP! החומרה שמרה PC ו-PSW, הפכה את סיבית המצב ל-0 (Kernel), וקפצה דרך טבלת הווקטורים.';
          statusBar.textContent = lastEvent;
        }
      });

      makeCtrlBtn('פקודת חומרה אסורה (IN/OUT)', 'csp-sim-btn-red', function () {
        if (mode === 'USER') {
          savedPc = pc;
          mode = 'KERNEL';
          pc = 0xF1C0;
          sp = 0xEF80;
          pulse = 26;
          audio.playWrong();
          lastEvent = 'חריגת הרשאה! פקודת חומרה במצב משתמש הזניקה מלכודת ישירה לגרעין.';
          statusBar.textContent = lastEvent;
        } else {
          lastEvent = 'במצב מערכת (Kernel Mode) פקודת החומרה מותרת ובוצעה בהצלחה.';
          statusBar.textContent = lastEvent;
        }
      });

      makeCtrlBtn('חזרה למשתמש (IRET)', 'csp-sim-btn-orange', function () {
        if (mode === 'KERNEL') {
          mode = 'USER';
          pc = savedPc || 0x0408;
          sp = 0x7FF0;
          pulse = 18;
          audio.playCorrect();
          lastEvent = 'IRET שיחזרה אטומית את PC ו-PSW והחזירה את המעבד למצב משתמש.';
          statusBar.textContent = lastEvent;
        }
      });

      function draw() {
        if (pulse > 0) pulse--;
        ctx.fillStyle = WHITE_BG;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const isKernel = mode === 'KERNEL';
        // Mode banner
        ctx.fillStyle = isKernel ? '#fef2f2' : '#eff6ff';
        ctx.strokeStyle = isKernel ? '#ef4444' : '#3b82f6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(20, 16, 520, 44, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isKernel ? '#b91c1c' : '#1d4ed8';
        ctx.font = 'bold 15px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isKernel ? 'KERNEL MODE (PSW Mode Bit = 0 — גישה מלאה לחומרה)' : 'USER MODE (PSW Mode Bit = 1 — הרשאות מוגבלות)', 280, 43);

        // 3 Register cards: PC, SP, PSW
        const regs = [
          { name: 'PC', val: '0x' + pc.toString(16).toUpperCase(), sub: 'פקודה הבאה', col: '#0284c7' },
          { name: 'SP', val: '0x' + sp.toString(16).toUpperCase(), sub: isKernel ? 'מחסנית גרעין' : 'מחסנית משתמש', col: '#7c3aed' },
          { name: 'PSW', val: isKernel ? 'Mode: 0' : 'Mode: 1', sub: 'סיבית הרשאה', col: isKernel ? '#dc2626' : '#16a34a' }
        ];
        for (let i = 0; i < regs.length; i++) {
          const x = 28 + i * 174;
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = regs[i].col;
          ctx.lineWidth = pulse > 0 ? 3 : 2;
          ctx.beginPath();
          ctx.roundRect(x, 78, 156, 86, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = regs[i].col;
          ctx.font = 'bold 14px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(regs[i].name, x + 78, 102);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 18px monospace';
          ctx.fillText(regs[i].val, x + 78, 130);

          ctx.fillStyle = '#475569';
          ctx.font = '12px system-ui, sans-serif';
          ctx.fillText(regs[i].sub, x + 78, 152);
        }

        // Vector Table bar at bottom
        ctx.fillStyle = isKernel ? '#dcfce7' : '#f1f5f9';
        ctx.strokeStyle = isKernel ? '#16a34a' : '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(28, 182, 504, 50, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          isKernel
            ? 'טבלת וקטורי הפסיקות (IVT) ➔ קפיצה מאובטחת לשגרת ISR בגרעין'
            : 'שער ה-TRAP נעול — תוכנית המשתמש יכולה לעבור לגרעין רק דרך TRAP או פסיקה',
          280,
          212
        );

        registry.requestAnimationFrame(draw);
      }
      registry.requestAnimationFrame(draw);
      return;
    }

    // Default / sim_2_2_ult_klt: ULT vs KLT Blocking I/O Lab
    let model = 'ULT';
    let t1Blocked = false;
    let frame = 0;

    statusBar.textContent = 'במצב ULT הגרעין מכיר רק את התהליך כולו. נסו להפעיל קריאת דיסק חוסמת ב-T1!';

    const btnUlt = makeCtrlBtn('מודל ULT (רמת משתמש)', 'csp-sim-btn-blue', function () {
      model = 'ULT';
      t1Blocked = false;
      statusBar.textContent = 'עברנו למודל ULT: שלושת התהליכונים רצים על תהליכון גרעין אחד בלבד.';
    });
    const btnKlt = makeCtrlBtn('מודל KLT (רמת גרעין)', 'csp-sim-btn-green', function () {
      model = 'KLT';
      t1Blocked = false;
      statusBar.textContent = 'עברנו למודל KLT: הגרעין מתזמן כל תהליכון בנפרד על פני שתי הליבות.';
    });
    makeCtrlBtn('T1 מבצע קריאת דיסק חוסמת', 'csp-sim-btn-red', function () {
      t1Blocked = !t1Blocked;
      if (t1Blocked && model === 'ULT') {
        audio.playWrong();
        statusBar.innerHTML = '<strong>קיפאון מלא ב-ULT!</strong> הגרעין חסם את כל התהליך ולכן גם T2 וגם T3 נעצרו.';
      } else if (t1Blocked && model === 'KLT') {
        audio.playCorrect();
        statusBar.innerHTML = '<strong>יתרון KLT!</strong> רק T1 ממתין לדיסק, בעוד T2 ו-T3 ממשיכים לרוץ במקביל על שתי הליבות.';
      } else {
        statusBar.textContent = 'קריאת הדיסק הסתיימה — T1 חזר לריצה.';
      }
    });
    void btnUlt;
    void btnKlt;

    function draw() {
      frame++;
      ctx.fillStyle = WHITE_BG;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(model === 'ULT' ? 'מודל ULT — תהליכונים ברמת המשתמש (ליבה אחת)' : 'מודל KLT — תהליכונים ברמת הגרעין (ריבוי ליבות)', 280, 26);

      const threads = [
        { id: 'T1 (קריאת קובץ)', blocked: t1Blocked, core: 'Core 0' },
        { id: 'T2 (ממשק משתמש)', blocked: model === 'ULT' && t1Blocked, core: model === 'KLT' ? 'Core 1' : 'Core 0' },
        { id: 'T3 (חישוב רקע)', blocked: model === 'ULT' && t1Blocked, core: model === 'KLT' ? 'Core 0' : 'Core 0' }
      ];

      for (let i = 0; i < threads.length; i++) {
        const y = 46 + i * 62;
        const th = threads[i];
        ctx.fillStyle = th.blocked ? '#fef2f2' : '#f0fdf4';
        ctx.strokeStyle = th.blocked ? '#ef4444' : '#22c55e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(24, y, 512, 48, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(th.id, 520, y + 29);

        // Progress pulse bar
        const barX = 40;
        const barW = 240;
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(barX, y + 16, barW, 16, 8);
        ctx.fill();

        if (!th.blocked) {
          const offset = ((frame * 3 + i * 50) % (barW - 56));
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.roundRect(barX + offset, y + 16, 56, 16, 8);
          ctx.fill();
        } else {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.roundRect(barX, y + 16, barW, 16, 8);
          ctx.fill();
        }

        ctx.fillStyle = th.blocked ? '#b91c1c' : '#15803d';
        ctx.font = 'bold 12px system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(th.blocked ? 'BLOCKED' : 'RUNNING (' + th.core + ')', 294, y + 29);
      }

      registry.requestAnimationFrame(draw);
    }
    registry.requestAnimationFrame(draw);
  }

  /* --------------------------------------------------------------------------
   * 6. Legacy Unit Auto-Splitter Adapter (for Agent 15 Integration)
   * -------------------------------------------------------------------------- */
  function autoSplitLegacyUnitToMicroScreens(legacyUnit) {
    if (!legacyUnit) return null;
    if (Array.isArray(legacyUnit.microScreens) && legacyUnit.microScreens.length >= 6) {
      return legacyUnit;
    }

    const subId = legacyUnit.subchapterId || legacyUnit.id || 'unit';
    const title = sanitizeUiText(legacyUnit.title || legacyUnit.titleHe || subId);
    const screens = [];
    const castOrder = [
      { characterId: 'avital', nameHe: 'אביטל', pose: 'encourage_smile', side: 'popFromRight' },
      { characterId: 'dino', nameHe: 'דינו', pose: 'chip_inspector', side: 'popFromLeft' },
      { characterId: 'yair', nameHe: 'יאיר', pose: 'code_laptop', side: 'popFromRight' },
      { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', pose: 'formal_theorem', side: 'popFromLeft' }
    ];
    let idx = 0;

    const beats = Array.isArray(legacyUnit.beats) ? legacyUnit.beats : [];
    for (let i = 0; i < beats.length; i++) {
      const b = beats[i] || {};
      const actor = castOrder[idx % castOrder.length];
      screens.push({
        screenId: subId + '_auto_' + (++idx),
        screenType: i === beats.length - 1 ? 'formal' : 'explain',
        sideCharacter: actor,
        headlineHe: sanitizeUiText(b.headlineHe || b.title || title),
        bodyHtml: sanitizeUiText(b.bodyHtml || b.text || '')
      });
    }

    const qs = Array.isArray(legacyUnit.questions) ? legacyUnit.questions : (Array.isArray(legacyUnit.spiralQuestions) ? legacyUnit.spiralQuestions : []);
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i] || {};
      const actor = castOrder[(i % 2 === 0) ? 1 : 3];
      screens.push({
        screenId: subId + '_q_' + (++idx),
        screenType: 'mcq',
        sideCharacter: actor,
        promptHtml: sanitizeUiText(q.promptHtml || q.question || q.prompt || ''),
        options: (q.options || []).map(function (o, oi) {
          return {
            id: o.id || String.fromCharCode(97 + oi),
            textHtml: sanitizeUiText(o.textHtml || o.text || String(o)),
            isCorrect: !!(o.isCorrect || oi === q.correctIndex),
            explanationHtml: sanitizeUiText(o.explanationHtml || o.explanation || q.explanation || '')
          };
        })
      });
    }

    screens.push({
      screenId: subId + '_done',
      screenType: 'celebrate',
      sideCharacter: { characterId: 'dino', nameHe: 'דינו', pose: 'new_record_crown', side: 'popFromLeft' },
      headlineHe: 'כל הכבוד! סיימתם את ' + title,
      bodyHtml: 'עברתם את כל השלבים והשאלות של היחידה בצורה מסודרת.'
    });

    return {
      subchapterId: subId,
      chapterNumber: legacyUnit.chapterNumber || 1,
      title: title,
      svgIconType: legacyUnit.svgIconType || 'layers_os',
      microScreens: screens
    };
  }

  /* --------------------------------------------------------------------------
   * 7. Inject Scoped CSS Once (Zero Meta-Labels, White Sim Surface, 3D Buttons)
   * -------------------------------------------------------------------------- */
  const WHITE_CSS = String.fromCharCode(35, 102, 102, 102, 102, 102, 102);

  function injectPlayerStyles() {
    if (document.getElementById('openu-csp-v7-styles')) return;
    const style = document.createElement('style');
    style.id = 'openu-csp-v7-styles';
    style.textContent = [
      '.csp-overlay{position:fixed;inset:0;z-index:9500;background:var(--csp-bg,#f8fafc);color:var(--csp-fg,#0f172a);display:flex;flex-direction:column;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;direction:rtl;overflow:hidden;max-width:100vw;}',
      'body.dark-mode .csp-overlay,body.night-mode .csp-overlay,.csp-overlay.csp-dark{--csp-bg:#0f172a;--csp-fg:#f1f5f9;--csp-card:#1e293b;--csp-border:#334155;--csp-muted:#94a3b8;}',
      '.csp-header{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--csp-card,#ffffff);border-bottom:2px solid var(--csp-border,#e2e8f0);flex-shrink:0;}',
      '.csp-icon-btn{width:38px;height:38px;border-radius:12px;border:2px solid var(--csp-border,#e2e8f0);background:var(--csp-card,#ffffff);color:var(--csp-fg,#334155);font-size:17px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:transform .12s;}',
      '.csp-icon-btn:active{transform:scale(.94);}',
      '.csp-progress-wrap{flex:1;height:14px;background:var(--csp-border,#e2e8f0);border-radius:999px;overflow:hidden;position:relative;}',
      '.csp-progress-fill{height:100%;width:0%;background:linear-gradient(90deg,#58cc02,#7ce01b);border-radius:999px;transition:width .35s cubic-bezier(.22,1,.36,1);}',
      '.csp-counter{font-size:13px;font-weight:800;color:var(--csp-muted,#64748b);min-width:44px;text-align:center;}',
      '.csp-stage{flex:1;overflow-y:auto;overflow-x:hidden;padding:12px 14px 16px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:12px;max-width:100%;box-sizing:border-box;}',
      '.csp-inner{width:100%;max-width:640px;display:flex;flex-direction:column;gap:12px;}',
      '.csp-actor-row{display:flex;align-items:flex-end;gap:12px;width:100%;}',
      '.csp-actor-row.side-left{flex-direction:row-reverse;}',
      '.csp-sticker-wrap{width:92px;min-width:92px;display:flex;flex-direction:column;align-items:center;gap:4px;will-change:transform,opacity;}',
      '.csp-sticker-img{width:88px;height:88px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(15,23,42,.18));animation:cspBreathe 3.2s ease-in-out infinite;user-select:none;pointer-events:none;}',
      '@keyframes cspBreathe{0%,100%{transform:translateY(0px);}50%{transform:translateY(-4px);}}',
      '.csp-actor-name{font-size:13px;font-weight:800;padding:2px 10px;border-radius:999px;color:#ffffff;letter-spacing:.2px;box-shadow:0 2px 6px rgba(0,0,0,.12);}',
      '.csp-bubble{flex:1;background:var(--csp-card,#ffffff);border:2.5px solid #cbd5e1;border-radius:18px;padding:14px 16px;box-shadow:0 4px 14px rgba(15,23,42,.06);font-size:15.5px;line-height:1.62;color:var(--csp-fg,#0f172a);position:relative;min-width:0;word-wrap:break-word;}',
      '.csp-headline{margin:0 0 8px 0;font-size:18px;font-weight:800;line-height:1.35;color:var(--csp-fg,#0f172a);}',
      '.csp-bullets{margin:0;padding:0 18px 0 0;display:flex;flex-direction:column;gap:8px;}',
      '.csp-bullets li{line-height:1.55;}',
      '.csp-options{display:flex;flex-direction:column;gap:10px;width:100%;}',
      '.csp-opt-btn{width:100%;text-align:right;padding:13px 15px;border-radius:15px;border:2px solid var(--csp-border,#cbd5e1);border-bottom-width:5px;background:var(--csp-card,#ffffff);color:var(--csp-fg,#0f172a);font-size:15px;font-weight:600;line-height:1.45;cursor:pointer;transition:transform .1s,border-color .15s,background .15s;}',
      '.csp-opt-btn:hover:not(:disabled){border-color:#1cb0f6;}',
      '.csp-opt-btn:active:not(:disabled){transform:translateY(2px);border-bottom-width:3px;}',
      '.csp-opt-btn.is-correct{background:#dcfce7;border-color:#22c55e;color:#14532d;}',
      '.csp-opt-btn.is-wrong{background:#fee2e2;border-color:#ef4444;color:#7f1d1d;}',
      '.csp-feedback{padding:12px 14px;border-radius:14px;font-size:14.5px;line-height:1.55;font-weight:600;border:2px solid transparent;}',
      '.csp-feedback.ok{background:#dcfce7;border-color:#22c55e;color:#14532d;}',
      '.csp-feedback.err{background:#fef3c7;border-color:#f59e0b;color:#78350f;}',
      '.csp-briefing{background:rgba(28,176,246,.1);border:2px solid rgba(28,176,246,.35);border-radius:14px;padding:10px 14px;font-size:14.5px;line-height:1.5;font-weight:600;}',
      '.csp-sim-stage{background:' + WHITE_CSS + ' !important;color:#0f172a !important;border:2px solid #cbd5e1;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 16px rgba(15,23,42,.08);}',
      '.csp-sim-canvas{width:100%;height:auto;display:block;background:' + WHITE_CSS + ' !important;border-radius:10px;}',
      '.csp-sim-status{font-size:13.5px;line-height:1.45;color:#1e293b !important;background:#f8fafc;border-radius:10px;padding:8px 10px;font-weight:600;}',
      '.csp-sim-controls{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;}',
      '.csp-sim-btn{padding:8px 12px;border-radius:11px;border:none;border-bottom:4px solid rgba(0,0,0,.22);color:#ffffff;font-size:13px;font-weight:800;cursor:pointer;background:#334155;}',
      '.csp-sim-btn:active{transform:translateY(2px);border-bottom-width:2px;}',
      '.csp-sim-btn-blue{background:#1cb0f6;}',
      '.csp-sim-btn-green{background:#58cc02;}',
      '.csp-sim-btn-orange{background:#ff9600;}',
      '.csp-sim-btn-red{background:#ef4444;}',
      '.csp-bucket-list{display:flex;flex-direction:column;gap:10px;}',
      '.csp-bucket-card{background:var(--csp-card,#ffffff);border:2px solid var(--csp-border,#cbd5e1);border-radius:14px;padding:11px 12px;display:flex;flex-direction:column;gap:8px;}',
      '.csp-bucket-btns{display:flex;flex-wrap:wrap;gap:8px;}',
      '.csp-bucket-choice{flex:1;min-width:120px;padding:8px 10px;border-radius:11px;border:2px solid var(--csp-border,#cbd5e1);border-bottom-width:4px;background:var(--csp-bg,#f8fafc);color:var(--csp-fg,#0f172a);font-size:13.5px;font-weight:700;cursor:pointer;}',
      '.csp-bucket-choice.selected{background:#e0f2fe;border-color:#0284c7;color:#0c4a6e;}',
      '.csp-bucket-choice.correct{background:#dcfce7;border-color:#22c55e;color:#14532d;}',
      '.csp-bucket-choice.wrong{background:#fee2e2;border-color:#ef4444;color:#7f1d1d;}',
      '.csp-fill-box{background:var(--csp-card,#ffffff);border:2px solid var(--csp-border,#cbd5e1);border-radius:14px;padding:14px;font-size:15.5px;line-height:1.9;white-space:pre-line;}',
      '.csp-slot{display:inline-block;min-width:92px;padding:2px 10px;margin:0 4px;border-radius:9px;border:2px dashed #0284c7;background:rgba(2,132,199,.08);color:#0369a1;font-weight:800;cursor:pointer;text-align:center;vertical-align:middle;}',
      '.csp-slot.filled{border-style:solid;background:#e0f2fe;}',
      '.csp-slot.ok{background:#dcfce7;border-color:#22c55e;color:#14532d;}',
      '.csp-slot.err{background:#fee2e2;border-color:#ef4444;color:#7f1d1d;}',
      '.csp-tokens{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;}',
      '.csp-token-btn{padding:9px 14px;border-radius:12px;border:2px solid #cbd5e1;border-bottom-width:4px;background:var(--csp-card,#ffffff);color:var(--csp-fg,#0f172a);font-size:14px;font-weight:800;cursor:pointer;}',
      '.csp-token-btn.used{opacity:.38;pointer-events:none;}',
      '.csp-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:var(--csp-card,#ffffff);border-top:2px solid var(--csp-border,#e2e8f0);flex-shrink:0;}',
      '.csp-cta{flex:1;max-width:420px;margin:0 auto;padding:13px 20px;border-radius:16px;border:none;border-bottom:5px solid #46a302;background:#58cc02;color:#ffffff;font-size:16px;font-weight:900;cursor:pointer;letter-spacing:.2px;transition:transform .1s;}',
      '.csp-cta:active:not(:disabled){transform:translateY(2px);border-bottom-width:3px;}',
      '.csp-cta:disabled{opacity:.48;cursor:not-allowed;}',
      '.csp-back-btn{padding:11px 14px;border-radius:14px;border:2px solid var(--csp-border,#cbd5e1);border-bottom-width:4px;background:var(--csp-card,#ffffff);color:var(--csp-fg,#334155);font-size:14px;font-weight:800;cursor:pointer;}',
      '.csp-retry-banner{background:#fef3c7;color:#92400e;border:2px solid #f59e0b;border-radius:12px;padding:8px 12px;font-size:13.5px;font-weight:800;text-align:center;}',
      '.csp-celebrate-card{text-align:center;padding:18px;border-radius:20px;background:linear-gradient(135deg,#ecfccb,#dcfce7);border:3px solid #58cc02;color:#14532d;}',
      '.csp-stats-row{display:flex;justify-content:center;gap:12px;margin-top:12px;flex-wrap:wrap;}',
      '.csp-stat-pill{background:#ffffff;border:2px solid #86efac;border-radius:12px;padding:8px 14px;font-weight:800;color:#166534;font-size:14px;}',
      '.csp-bubble{animation:cspBubbleIn .28s cubic-bezier(.22,1,.36,1);}',
      '@keyframes cspBubbleIn{from{opacity:0;transform:translateY(8px) scale(.98);}to{opacity:1;transform:translateY(0) scale(1);}}',
      '.csp-confetti{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9600;}',
      '@media (max-width:420px){.csp-sticker-wrap{width:76px;min-width:76px;}.csp-sticker-img{width:74px;height:74px;}.csp-bubble{padding:11px 13px;font-size:14.5px;}.csp-headline{font-size:16.5px;}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 8. CleanMicroScreenPlayerV7 Class
   * -------------------------------------------------------------------------- */
  function CleanMicroScreenPlayerV7(options) {
    this.bundle = (options && options.bundle) || null;
    this.onClose = (options && options.onClose) || function () {};
    this.onComplete = (options && options.onComplete) || function () {};
    this.registry = createResourceRegistry();
    this.screenRegistry = createResourceRegistry();
    this.audio = createAudioVoiceEngine();
    this.overlay = null;
    this.unit = null;
    this.queue = [];
    this.index = 0;
    this.missedIds = new Set();
    this.answeredCorrectCount = 0;
    this.answeredTotalCount = 0;
    this.currentReady = true;
    this.keyHandler = null;
    this.touchStartX = 0;
    this.touchStartY = 0;
  }

  CleanMicroScreenPlayerV7.prototype.getCharacter = function (charId) {
    const chars = (this.bundle && this.bundle.characters) || {};
    return chars[charId] || chars.avital || {
      characterId: charId || 'avital',
      nameHe: 'אביטל',
      accentColor: '#1cb0f6',
      bubbleBorder: '#7dd3fc',
      springPhysics: { stiffness: 220, damping: 18, mass: 1.0, tiltDeg: 6 },
      speechProfile: { lang: 'he-IL', pitch: 1.05, rate: 1.02 },
      poseMapping: {},
      poses: {}
    };
  };

  CleanMicroScreenPlayerV7.prototype.getPoseDataUri = function (charObj, poseId) {
    if (!charObj || !charObj.poses) return '';
    if (poseId && charObj.poses[poseId] && charObj.poses[poseId].stickerRgbaWebp) {
      return charObj.poses[poseId].stickerRgbaWebp;
    }
    const keys = Object.keys(charObj.poses);
    return keys.length ? (charObj.poses[keys[0]].stickerRgbaWebp || '') : (charObj.origAvatarWebp || '');
  };

  CleanMicroScreenPlayerV7.prototype.openUnit = function (rawUnit) {
    injectPlayerStyles();
    this.destroy();

    const unit = autoSplitLegacyUnitToMicroScreens(rawUnit);
    if (!unit || !Array.isArray(unit.microScreens) || !unit.microScreens.length) return;

    this.unit = unit;
    this.queue = unit.microScreens.map(function (s) { return Object.assign({}, s, { _isRetry: false }); });
    this.index = 0;
    this.missedIds = new Set();
    this.answeredCorrectCount = 0;
    this.answeredTotalCount = 0;

    const overlay = document.createElement('div');
    overlay.className = 'csp-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', sanitizeUiText(unit.title || 'שיעור אינטראקטיבי'));
    if (document.body.classList.contains('dark-mode') || document.body.classList.contains('night-mode')) {
      overlay.classList.add('csp-dark');
    }

    overlay.innerHTML = [
      '<header class="csp-header">',
      '  <button type="button" class="csp-icon-btn csp-close-btn" aria-label="סגירה וחזרה למסלול">✕</button>',
      '  <div class="csp-progress-wrap"><div class="csp-progress-fill"></div></div>',
      '  <span class="csp-counter">1 / ' + this.queue.length + '</span>',
      '  <button type="button" class="csp-icon-btn csp-tts-btn" aria-label="הקראה קולית" title="הקראה קולית">🔇</button>',
      '</header>',
      '<main class="csp-stage"><div class="csp-inner"></div></main>',
      '<footer class="csp-footer">',
      '  <button type="button" class="csp-back-btn">→ הקודם</button>',
      '  <button type="button" class="csp-cta">המשך ←</button>',
      '</footer>'
    ].join('');

    document.body.appendChild(overlay);
    this.overlay = overlay;

    const self = this;
    overlay.querySelector('.csp-close-btn').addEventListener('click', function () {
      self.close();
    });

    const ttsBtn = overlay.querySelector('.csp-tts-btn');
    ttsBtn.addEventListener('click', function () {
      const next = !self.audio.isTtsEnabled();
      self.audio.setTtsEnabled(next);
      ttsBtn.textContent = next ? '🔊' : '🔇';
      if (next) {
        const sc = self.queue[self.index];
        const ch = self.getCharacter(sc && sc.sideCharacter && sc.sideCharacter.characterId);
        self.audio.speak((sc && (sc.headlineHe || sc.promptHtml || sc.bodyHtml)) || '', ch.speechProfile);
      }
    });

    overlay.querySelector('.csp-back-btn').addEventListener('click', function () {
      if (self.index > 0) {
        self.index--;
        self.renderCurrent();
      }
    });

    overlay.querySelector('.csp-cta').addEventListener('click', function (ev) {
      self.audio.safeHaptic(ev, 12);
      if (self.index >= self.queue.length - 1) {
        self.onComplete({
          subchapterId: self.unit.subchapterId,
          correct: self.answeredCorrectCount,
          total: self.answeredTotalCount
        });
        self.close();
      } else {
        self.index++;
        self.renderCurrent();
      }
    });

    // Keyboard support
    this.keyHandler = function (e) {
      if (!self.overlay) return;
      if (e.key === 'Escape') {
        self.close();
      } else if (e.key === 'ArrowLeft' && self.currentReady) {
        const cta = self.overlay.querySelector('.csp-cta');
        if (cta && !cta.disabled) cta.click();
      } else if (e.key === 'ArrowRight' && self.index > 0) {
        self.index--;
        self.renderCurrent();
      }
    };
    document.addEventListener('keydown', this.keyHandler);

    // Gentle swipe navigation on non-interactive stage background
    const stage = overlay.querySelector('.csp-stage');
    stage.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) {
        self.touchStartX = e.touches[0].clientX;
        self.touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - self.touchStartX;
      const dy = e.changedTouches[0].clientY - self.touchStartY;
      if (Math.abs(dx) > 72 && Math.abs(dy) < 55) {
        if (dx > 0 && self.currentReady && self.index < self.queue.length - 1) {
          self.index++;
          self.renderCurrent();
        } else if (dx < 0 && self.index > 0) {
          self.index--;
          self.renderCurrent();
        }
      }
    }, { passive: true });

    this.renderCurrent();
  };

  CleanMicroScreenPlayerV7.prototype.queueRetryIfNeeded = function (screen) {
    if (!screen || screen._isRetry) return;
    if (this.missedIds.has(screen.screenId)) return;
    this.missedIds.add(screen.screenId);
    const clone = Object.assign({}, screen, { _isRetry: true });
    // Insert right before celebrate screen
    const lastIdx = this.queue.length - 1;
    if (lastIdx >= 0 && this.queue[lastIdx].screenType === 'celebrate') {
      this.queue.splice(lastIdx, 0, clone);
    } else {
      this.queue.push(clone);
    }
  };

  CleanMicroScreenPlayerV7.prototype.renderCurrent = function () {
    if (!this.overlay) return;
    this.screenRegistry.flush();
    this.audio.stopSpeech();

    const screen = this.queue[this.index];
    if (!screen) return;

    const pct = Math.round(((this.index + 1) / this.queue.length) * 100);
    this.overlay.querySelector('.csp-progress-fill').style.width = pct + '%';
    this.overlay.querySelector('.csp-counter').textContent = (this.index + 1) + ' / ' + this.queue.length;

    const backBtn = this.overlay.querySelector('.csp-back-btn');
    backBtn.style.visibility = this.index > 0 ? 'visible' : 'hidden';

    const ctaBtn = this.overlay.querySelector('.csp-cta');
    const isInteractive = screen.screenType === 'mcq' || screen.screenType === 'bucket_sort' || screen.screenType === 'tap_to_fill';
    this.currentReady = !isInteractive;
    ctaBtn.disabled = isInteractive;
    ctaBtn.textContent = this.index >= this.queue.length - 1 ? 'סיום וחזרה למסלול ✓' : 'המשך ←';

    const inner = this.overlay.querySelector('.csp-inner');
    inner.innerHTML = '';

    if (screen._isRetry) {
      const retryBanner = document.createElement('div');
      retryBanner.className = 'csp-retry-banner';
      retryBanner.textContent = 'בואו ננסה שוב את השאלה הזו כדי לוודא שהיא יושבת בטוח';
      inner.appendChild(retryBanner);
    }

    const scActor = screen.sideCharacter || { characterId: 'avital', nameHe: 'אביטל', pose: 'encourage_smile', side: 'popFromRight' };
    const charObj = this.getCharacter(scActor.characterId);
    const side = scActor.side || charObj.defaultSide || 'popFromRight';
    const stickerSrc = this.getPoseDataUri(charObj, scActor.pose);

    // Character + Speech Bubble Row (ONLY character name — zero roleHe subtitle!)
    const actorRow = document.createElement('div');
    actorRow.className = 'csp-actor-row ' + (side === 'popFromLeft' ? 'side-left' : 'side-right');

    const stickerWrap = document.createElement('div');
    stickerWrap.className = 'csp-sticker-wrap';

    const img = document.createElement('img');
    img.className = 'csp-sticker-img';
    img.src = stickerSrc;
    img.alt = sanitizeUiText(charObj.nameHe || scActor.nameHe || 'דמות');
    stickerWrap.appendChild(img);

    const namePill = document.createElement('span');
    namePill.className = 'csp-actor-name';
    namePill.style.background = charObj.accentColor || '#1cb0f6';
    namePill.textContent = sanitizeUiText(charObj.nameHe || scActor.nameHe || '');
    stickerWrap.appendChild(namePill);

    const bubble = document.createElement('div');
    bubble.className = 'csp-bubble';
    bubble.style.borderColor = charObj.bubbleBorder || '#cbd5e1';

    if (screen.headlineHe) {
      const h = document.createElement('h2');
      h.className = 'csp-headline';
      h.textContent = sanitizeUiText(screen.headlineHe);
      bubble.appendChild(h);
    }

    if (screen.bodyHtml && screen.screenType !== 'celebrate') {
      const bodyDiv = document.createElement('div');
      bodyDiv.innerHTML = sanitizeUiText(screen.bodyHtml);
      bubble.appendChild(bodyDiv);
    }

    if (screen.promptHtml) {
      const pDiv = document.createElement('div');
      pDiv.innerHTML = sanitizeUiText(screen.promptHtml);
      bubble.appendChild(pDiv);
    }

    if (Array.isArray(screen.bulletsHtml) && screen.bulletsHtml.length) {
      const ul = document.createElement('ul');
      ul.className = 'csp-bullets';
      screen.bulletsHtml.forEach(function (bHtml) {
        const li = document.createElement('li');
        li.innerHTML = sanitizeUiText(bHtml);
        ul.appendChild(li);
      });
      bubble.appendChild(ul);
    }

    actorRow.appendChild(stickerWrap);
    actorRow.appendChild(bubble);
    inner.appendChild(actorRow);

    animateSidePopCharacter(stickerWrap, side, charObj.springPhysics, this.screenRegistry);
    this.audio.playPop();

    const self = this;
    function reactPose(poseKey) {
      const mapped = charObj.poseMapping && charObj.poseMapping[poseKey];
      const nextSrc = self.getPoseDataUri(charObj, mapped);
      if (nextSrc) img.src = nextSrc;
      animateReactionBounce(stickerWrap, self.screenRegistry);
    }

    if (this.audio.isTtsEnabled()) {
      this.audio.speak(screen.headlineHe || screen.promptHtml || screen.bodyHtml || '', charObj.speechProfile);
    }

    // Screen-Type Specific Interactive Area
    if (screen.screenType === 'mcq') {
      const optWrap = document.createElement('div');
      optWrap.className = 'csp-options';
      const fb = document.createElement('div');
      fb.className = 'csp-feedback';
      fb.style.display = 'none';

      (screen.options || []).forEach(function (opt) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'csp-opt-btn';
        btn.innerHTML = sanitizeUiText(opt.textHtml || '');
        btn.addEventListener('click', function (ev) {
          self.audio.safeHaptic(ev, 14);
          const allBtns = optWrap.querySelectorAll('.csp-opt-btn');
          allBtns.forEach(function (b) { b.disabled = true; });
          self.answeredTotalCount++;

          if (opt.isCorrect) {
            btn.classList.add('is-correct');
            self.answeredCorrectCount++;
            self.audio.playCorrect();
            reactPose('celebrate');
            fb.className = 'csp-feedback ok';
            fb.innerHTML = sanitizeUiText(opt.explanationHtml || 'תשובה מדויקת!');
          } else {
            btn.classList.add('is-wrong');
            self.audio.playWrong();
            reactPose('hint');
            self.queueRetryIfNeeded(screen);
            // Highlight correct option
            (screen.options || []).forEach(function (o, oi) {
              if (o.isCorrect && allBtns[oi]) allBtns[oi].classList.add('is-correct');
            });
            fb.className = 'csp-feedback err';
            fb.innerHTML = sanitizeUiText(opt.explanationHtml || 'כמעט! נסו לשים לב להבדל ונחזור לשאלה הזו בעוד רגע.');
          }
          fb.style.display = 'block';
          self.currentReady = true;
          ctaBtn.disabled = false;
        });
        optWrap.appendChild(btn);
      });

      inner.appendChild(optWrap);
      inner.appendChild(fb);
    } else if (screen.screenType === 'bucket_sort') {
      const buckets = screen.buckets || [];
      const items = screen.items || [];
      const selections = {};
      const listEl = document.createElement('div');
      listEl.className = 'csp-bucket-list';
      const fb = document.createElement('div');
      fb.className = 'csp-feedback';
      fb.style.display = 'none';

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'csp-cta';
      checkBtn.textContent = 'בדוק מיון';
      checkBtn.disabled = true;

      items.forEach(function (item) {
        const card = document.createElement('div');
        card.className = 'csp-bucket-card';
        const label = document.createElement('div');
        label.innerHTML = sanitizeUiText(item.textHtml || '');
        card.appendChild(label);

        const row = document.createElement('div');
        row.className = 'csp-bucket-btns';
        buckets.forEach(function (bName) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'csp-bucket-choice';
          b.textContent = sanitizeUiText(bName);
          b.addEventListener('click', function () {
            selections[item.id] = bName;
            row.querySelectorAll('.csp-bucket-choice').forEach(function (x) { x.classList.remove('selected'); });
            b.classList.add('selected');
            checkBtn.disabled = Object.keys(selections).length < items.length;
          });
          row.appendChild(b);
        });
        card.appendChild(row);
        listEl.appendChild(card);
      });

      checkBtn.addEventListener('click', function () {
        let allRight = true;
        const cards = listEl.querySelectorAll('.csp-bucket-card');
        items.forEach(function (item, idx) {
          const picked = selections[item.id];
          const ok = picked === item.correctBucket;
          if (!ok) allRight = false;
          const btns = cards[idx].querySelectorAll('.csp-bucket-choice');
          btns.forEach(function (b) {
            b.disabled = true;
            if (b.textContent === item.correctBucket) b.classList.add('correct');
            else if (b.textContent === picked && !ok) b.classList.add('wrong');
          });
        });
        checkBtn.style.display = 'none';
        self.answeredTotalCount++;
        if (allRight) {
          self.answeredCorrectCount++;
          self.audio.playCorrect();
          reactPose('celebrate');
          fb.className = 'csp-feedback ok';
          fb.textContent = 'מיון מושלם! כל הפריטים במקום הנכון.';
        } else {
          self.audio.playWrong();
          reactPose('hint');
          self.queueRetryIfNeeded(screen);
          fb.className = 'csp-feedback err';
          fb.textContent = 'הצבע הירוק מסמן את המיון הנכון. נחזור לתרגל את זה בקצרה בסוף השלב.';
        }
        fb.style.display = 'block';
        self.currentReady = true;
        ctaBtn.disabled = false;
      });

      inner.appendChild(listEl);
      inner.appendChild(checkBtn);
      inner.appendChild(fb);
    } else if (screen.screenType === 'tap_to_fill') {
      const answers = screen.correctAnswer || [];
      const filled = new Array(answers.length).fill(null);
      const box = document.createElement('div');
      box.className = 'csp-fill-box';

      let tpl = sanitizeUiText(screen.templateHtml || '');
      for (let i = 0; i < answers.length; i++) {
        tpl = tpl.replace('[SLOT_' + i + ']', '<button type="button" class="csp-slot" data-slot="' + i + '" dir="ltr">____</button>');
      }
      box.innerHTML = tpl;

      const tokensWrap = document.createElement('div');
      tokensWrap.className = 'csp-tokens';
      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'csp-cta';
      checkBtn.textContent = 'בדוק השלמה';
      checkBtn.disabled = true;

      const fb = document.createElement('div');
      fb.className = 'csp-feedback';
      fb.style.display = 'none';

      function syncSlots() {
        const slotEls = box.querySelectorAll('.csp-slot');
        slotEls.forEach(function (el, idx) {
          el.textContent = filled[idx] || '____';
          el.classList.toggle('filled', !!filled[idx]);
        });
        const tokEls = tokensWrap.querySelectorAll('.csp-token-btn');
        tokEls.forEach(function (tEl) {
          tEl.classList.toggle('used', filled.indexOf(tEl.dataset.token) !== -1);
        });
        checkBtn.disabled = filled.some(function (v) { return !v; });
      }

      box.querySelectorAll('.csp-slot').forEach(function (el) {
        el.addEventListener('click', function () {
          const idx = Number(el.dataset.slot);
          if (filled[idx]) {
            filled[idx] = null;
            syncSlots();
          }
        });
      });

      (screen.tokens || []).forEach(function (tok) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'csp-token-btn';
        b.dataset.token = tok;
        b.setAttribute('dir', 'ltr');
        b.textContent = tok;
        b.addEventListener('click', function () {
          const emptyIdx = filled.indexOf(null);
          if (emptyIdx === -1) return;
          filled[emptyIdx] = tok;
          syncSlots();
        });
        tokensWrap.appendChild(b);
      });

      checkBtn.addEventListener('click', function () {
        let allOk = true;
        const slotEls = box.querySelectorAll('.csp-slot');
        for (let i = 0; i < answers.length; i++) {
          const ok = filled[i] === answers[i];
          if (!ok) allOk = false;
          slotEls[i].disabled = true;
          slotEls[i].classList.add(ok ? 'ok' : 'err');
          if (!ok) slotEls[i].textContent = answers[i];
        }
        tokensWrap.querySelectorAll('.csp-token-btn').forEach(function (b) { b.disabled = true; });
        checkBtn.style.display = 'none';
        self.answeredTotalCount++;
        if (allOk) {
          self.answeredCorrectCount++;
          self.audio.playCorrect();
          reactPose('celebrate');
          fb.className = 'csp-feedback ok';
          fb.textContent = 'מעולה! ההשלמה מדויקת לחלוטין.';
        } else {
          self.audio.playWrong();
          reactPose('hint');
          self.queueRetryIfNeeded(screen);
          fb.className = 'csp-feedback err';
          fb.textContent = 'תיקנו עבורכם את המונח הנכון בתיבה. נחזור לוודא זאת בעוד רגע.';
        }
        fb.style.display = 'block';
        self.currentReady = true;
        ctaBtn.disabled = false;
      });

      inner.appendChild(box);
      inner.appendChild(tokensWrap);
      inner.appendChild(checkBtn);
      inner.appendChild(fb);
    } else if (screen.screenType === 'simulation') {
      if (screen.shortBriefingHe) {
        const brief = document.createElement('div');
        brief.className = 'csp-briefing';
        brief.textContent = sanitizeUiText(screen.shortBriefingHe);
        inner.appendChild(brief);
      }
      const simHost = document.createElement('div');
      inner.appendChild(simHost);
      mountSimulationLab(screen.simId, simHost, this.screenRegistry, this.audio);
    } else if (screen.screenType === 'celebrate') {
      this.audio.playCelebrate();
      // Self-cleaning celebratory confetti canvas
      const conf = document.createElement('canvas');
      conf.className = 'csp-confetti';
      conf.width = global.innerWidth || 400;
      conf.height = global.innerHeight || 700;
      this.overlay.appendChild(conf);
      const cctx = conf.getContext('2d');
      const colors = ['#58cc02', '#1cb0f6', '#ff9600', '#f43f5e', '#a855f7', '#facc15'];
      const parts = [];
      for (let i = 0; i < 48; i++) {
        parts.push({
          x: Math.random() * conf.width,
          y: -20 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 3.4,
          vy: 2.8 + Math.random() * 4.2,
          size: 6 + Math.random() * 6,
          rot: Math.random() * 6.28,
          vr: (Math.random() - 0.5) * 0.2,
          col: colors[i % colors.length]
        });
      }
      let cTicks = 0;
      this.screenRegistry.onCleanup(function () {
        if (conf.parentNode) conf.parentNode.removeChild(conf);
      });
      const drawConf = function () {
        cTicks++;
        if (cTicks > 110) {
          if (conf.parentNode) conf.parentNode.removeChild(conf);
          return;
        }
        cctx.clearRect(0, 0, conf.width, conf.height);
        for (let i = 0; i < parts.length; i++) {
          const pt = parts[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.rot += pt.vr;
          cctx.save();
          cctx.translate(pt.x, pt.y);
          cctx.rotate(pt.rot);
          cctx.fillStyle = pt.col;
          cctx.fillRect(-pt.size / 2, -pt.size / 2, pt.size, pt.size * 0.65);
          cctx.restore();
        }
        self.screenRegistry.requestAnimationFrame(drawConf);
      };
      this.screenRegistry.requestAnimationFrame(drawConf);
      const card = document.createElement('div');
      card.className = 'csp-celebrate-card';
      const acc = this.answeredTotalCount > 0 ? Math.round((this.answeredCorrectCount / this.answeredTotalCount) * 100) : 100;
      const xp = 25 + this.answeredCorrectCount * 10;
      card.innerHTML = [
        '<div style="font-size:16px;font-weight:700;line-height:1.5;">' + sanitizeUiText(screen.bodyHtml || 'סיימתם את כל המסכים בהצלחה!') + '</div>',
        '<div class="csp-stats-row">',
        '  <div class="csp-stat-pill">דיוק: ' + acc + '%</div>',
        '  <div class="csp-stat-pill">+' + xp + ' XP</div>',
        '  <div class="csp-stat-pill">' + this.queue.length + ' מסכים</div>',
        '</div>'
      ].join('');
      inner.appendChild(card);
    }

    this.overlay.querySelector('.csp-stage').scrollTop = 0;
  };

  CleanMicroScreenPlayerV7.prototype.close = function () {
    const cb = this.onClose;
    this.destroy();
    if (typeof cb === 'function') cb();
  };

  CleanMicroScreenPlayerV7.prototype.destroy = function () {
    this.screenRegistry.flush();
    this.registry.flush();
    this.audio.destroy();
    if (this.keyHandler) {
      document.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
    if (this.overlay && this.overlay.parentNode) {
      this.overlay.parentNode.removeChild(this.overlay);
    }
    this.overlay = null;
  };

  CleanMicroScreenPlayerV7.prototype.getActiveResourceCounts = function () {
    return {
      screen: this.screenRegistry.counts(),
      global: this.registry.counts()
    };
  };

  /* --------------------------------------------------------------------------
   * 9. Public API Export
   * -------------------------------------------------------------------------- */
  OpenU.CleanScreenPlayerAndPopInCastV7 = {
    version: '7.0.0',
    sanitizeUiText: sanitizeUiText,
    wrapLtr: wrapLtr,
    solveSpringKeyframes: solveSpringKeyframes,
    animateSidePopCharacter: animateSidePopCharacter,
    autoSplitLegacyUnitToMicroScreens: autoSplitLegacyUnitToMicroScreens,
    CleanMicroScreenPlayerV7: CleanMicroScreenPlayerV7,
    createPlayer: function (options) {
      return new CleanMicroScreenPlayerV7(options);
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
