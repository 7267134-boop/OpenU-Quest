/**
 * OpenU Quest v8.5 Deep Flagship — Agent 06: 61 Interactive CS Simulations (Chapters 1 to 10)
 * Namespace: window.OpenU.Wave8.InteractiveSimsMaster
 * Features: 6 Nano-Banana Maayan Poses, X-Ray Formula/Trap Inspector, Guided Tour, Direct Canvas Manipulation
 * Zero CDN dependencies, zero eval/new Function, 100% deterministic cleanup.
 */

/**
 * OpenU Quest v7.0 — Agent 06: Next-Gen Interactive CS Simulations (Chapters 1 to 5)
 * File: nextgen_interactive_sims_ch01_to_ch05_v7.module.js
 * Global Namespace: window.OpenU.NextGenInteractiveSimsCh1to5V7
 * Covers all 28 subchapters (1.1 through 5.5) of Course 20594 Operating Systems.
 */



/* ============================================================================
 * OpenU Quest v7 — Agent 06 Core Simulation Runtime & Studio Rendering Kit
 * Namespace: window.OpenU.NextGenInteractiveSimsCh1to5V7
 * Clean white-surface Canvas 2D renderer, spring physics, pointer-drag physics,
 * procedural harmonic audio chimes, and zero-leak lifecycle management.
 * ============================================================================ */

(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  // -------------------------------------------------------------------------
  // 1. ZERO-LEAK LIFECYCLE & PROCEDURAL SOUND ENGINE
  // -------------------------------------------------------------------------
  const activeHandles = new Set();
  let audioCtx = null;
  let soundMuted = false;

  function ensureAudio() {
    if (soundMuted) return null;
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playChime(kind) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (kind === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (kind === 'alert') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (kind === 'step') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.07);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.1);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.07);
      }
    } catch (_) {}
  }

  // -------------------------------------------------------------------------
  // 2. STUDIO DRAWING PRIMITIVES (3Blue1Brown x Kurzgesagt x Brilliant)
  // -------------------------------------------------------------------------
  const PALETTE = {
    bg: '#ffffff',
    ink: '#0f172a',
    muted: '#475569',
    subtle: '#94a3b8',
    grid: '#f1f5f9',
    border: '#e2e8f0',
    blue: '#0284c7',
    blueLight: '#e0f2fe',
    indigo: '#4f46e5',
    indigoLight: '#e0e7ff',
    emerald: '#10b981',
    emeraldDark: '#047857',
    emeraldLight: '#d1fae5',
    amber: '#f59e0b',
    amberDark: '#b45309',
    amberLight: '#fef3c7',
    rose: '#f43f5e',
    roseDark: '#be123c',
    roseLight: '#ffe4e6',
    purple: '#8b5cf6',
    purpleLight: '#ede9fe',
    cyan: '#06b6d4',
    cyanLight: '#cffafe',
    slateCard: '#f8fafc'
  };

  function roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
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

  function drawCard(ctx, x, y, w, h, opts) {
    const o = opts || {};
    ctx.save();
    if (o.shadow !== false) {
      ctx.shadowColor = o.shadowColor || 'rgba(15, 23, 42, 0.08)';
      ctx.shadowBlur = o.shadowBlur || 12;
      ctx.shadowOffsetY = o.shadowY || 4;
    }
    roundRect(ctx, x, y, w, h, o.r || 12);
    ctx.fillStyle = o.fill || '#ffffff';
    ctx.fill();
    ctx.restore();
    if (o.stroke) {
      roundRect(ctx, x, y, w, h, o.r || 12);
      ctx.strokeStyle = o.stroke;
      ctx.lineWidth = o.lineWidth || 2;
      ctx.stroke();
    }
  }

  function drawPill(ctx, x, y, w, h, text, fill, color, fontSize) {
    if (typeof text === 'string' && (text.startsWith('#') || text.startsWith('rgb'))) {
      var _bg = text; text = fill; fill = _bg; color = color || '#ffffff';
    }
    roundRect(ctx, x, y, w, h, h / 2);
    ctx.fillStyle = fill || '#0284c7';
    ctx.fill();
    ctx.fillStyle = color || '#ffffff';
    ctx.font = '800 ' + (fontSize || 11) + 'px "Heebo", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width, dashed) {
    ctx.save();
    ctx.strokeStyle = color || PALETTE.blue;
    ctx.fillStyle = color || PALETTE.blue;
    ctx.lineWidth = width || 2.5;
    if (dashed) ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang - 0.42), y2 - len * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - len * Math.cos(ang + 0.42), y2 - len * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPulseDot(ctx, x1, y1, x2, y2, t, color, radius) {
    const p = ((t % 1) + 1) % 1;
    const px = x1 + (x2 - x1) * p;
    const py = y1 + (y2 - y1) * p;
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, (radius || 5) + 3, 0, Math.PI * 2);
    ctx.fillStyle = color + '33';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, radius || 5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawBlueprintGrid(ctx, W, H, step) {
    const s = step || 24;
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = s; x < W; x += s) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let y = s; y < H; y += s) {
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawText(ctx, text, x, y, opts) {
    const o = opts || {};
    ctx.save();
    ctx.fillStyle = o.color || PALETTE.ink;
    ctx.font = (o.weight || '700') + ' ' + ((o.size || 13) + 1) + 'px ' + (o.mono ? '"JetBrains Mono", monospace' : '"Heebo", system-ui, sans-serif');
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = o.baseline || 'middle';
    ctx.fillText(String(text), x, y);
    ctx.restore();
  }

  function createParticles() {
    const list = [];
    return {
      burst(x, y, color, count) {
        const n = count || 14;
        for (let i = 0; i < n; i++) {
          const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
          const sp = 55 + Math.random() * 95;
          list.push({
            x, y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 20,
            life: 1,
            size: 3 + Math.random() * 3,
            color: color || PALETTE.emerald
          });
        }
      },
      updateAndDraw(ctx, dt) {
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 180 * dt;
          p.life -= dt * 1.9;
          if (p.life <= 0) {
            list.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };
  }

  function attachTouchDrag(canvas, handlers) {
    const LIFT_Y = -36;
    let dragging = false;
    let activePointerId = null;

    function toCanvas(e) {
      const rect = canvas.getBoundingClientRect();
      const sx = canvas.width / Math.max(1, rect.width);
      const sy = canvas.height / Math.max(1, rect.height);
      const isTouch = e.pointerType === 'touch';
      return {
        x: (e.clientX - rect.left) * sx,
        y: (e.clientY - rect.top) * sy + (isTouch ? LIFT_Y : 0),
        rawY: (e.clientY - rect.top) * sy,
        isTouch
      };
    }

    function onDown(e) {
      const pt = toCanvas(e);
      if (handlers.onDown && handlers.onDown(pt, e)) {
        dragging = true;
        activePointerId = e.pointerId;
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
    }
    function onMove(e) {
      if (!dragging || e.pointerId !== activePointerId) return;
      const pt = toCanvas(e);
      if (handlers.onMove) handlers.onMove(pt, e);
    }
    function onUp(e) {
      if (!dragging || e.pointerId !== activePointerId) return;
      dragging = false;
      activePointerId = null;
      const pt = toCanvas(e);
      if (handlers.onUp) handlers.onUp(pt, e);
    }

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    return function detach() {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }

  // -------------------------------------------------------------------------
  // 3. STYLE INJECTION (Pure white sim surface, Duolingo 3D tactile buttons)
  // -------------------------------------------------------------------------
  let stylesInjected = false;
  function ensureStyles() {
    if (stylesInjected || typeof document === 'undefined') return;
    stylesInjected = true;
    const style = document.createElement('style');
    style.id = 'ou-nextgen-sims-ch1-5-v7-styles';
    style.textContent = `
      .ng7-lab-root {
        background-color: #ffffff !important;
        color: #0f172a !important;
        border: 2px solid #e2e8f0;
        border-radius: 20px;
        padding: 14px;
        font-family: 'Heebo', system-ui, -apple-system, sans-serif;
        direction: rtl;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
        max-width: 100%;
        overflow: hidden;
      }
      .ng7-briefing {
        background: linear-gradient(135deg, #f0f9ff 0%, #f8fafc 100%);
        border: 1.5px solid #bae6fd;
        border-radius: 14px;
        padding: 10px 13px;
        margin-bottom: 10px;
        font-size: 13.5px;
        line-height: 1.55;
        color: #0f172a !important;
      }
      .ng7-briefing-title {
        font-weight: 900;
        font-size: 14.5px;
        color: #0369a1 !important;
        margin-bottom: 3px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }
      .ng7-canvas-wrap {
        position: relative;
        background-color: #ffffff !important;
        border: 1.5px solid #cbd5e1;
        border-radius: 16px;
        overflow: hidden;
        width: 100%;
      }
      .ng7-canvas {
        display: block;
        width: 100%;
        height: auto;
        background-color: #ffffff !important;
        touch-action: none;
        cursor: pointer;
      }
      .ng7-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        margin-top: 10px;
        align-items: center;
      }
      .ng7-btn {
        border: none;
        border-radius: 12px;
        padding: 8px 13px;
        font-weight: 800;
        font-size: 12.5px;
        cursor: pointer;
        font-family: inherit;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-height: 38px;
      }
      .ng7-btn:active { transform: translateY(3px); }
      .ng7-btn-blue { background: #0ea5e9; color: #ffffff; box-shadow: 0 4px 0 #0369a1; }
      .ng7-btn-blue:active { box-shadow: 0 1px 0 #0369a1; }
      .ng7-btn-green { background: #22c55e; color: #ffffff; box-shadow: 0 4px 0 #15803d; }
      .ng7-btn-green:active { box-shadow: 0 1px 0 #15803d; }
      .ng7-btn-amber { background: #f59e0b; color: #ffffff; box-shadow: 0 4px 0 #b45309; }
      .ng7-btn-amber:active { box-shadow: 0 1px 0 #b45309; }
      .ng7-btn-rose { background: #f43f5e; color: #ffffff; box-shadow: 0 4px 0 #be123c; }
      .ng7-btn-rose:active { box-shadow: 0 1px 0 #be123c; }
      .ng7-btn-ghost { background: #f1f5f9; color: #0f172a; box-shadow: 0 3px 0 #cbd5e1; border: 1px solid #cbd5e1; }
      .ng7-btn-ghost.active { background: #4f46e5; color: #ffffff; box-shadow: 0 3px 0 #3730a3; border-color: #4f46e5; }
      .ng7-slider-row {
        display: flex;
        align-items: center;
        gap: 8px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 6px 10px;
        font-size: 12px;
        font-weight: 700;
        color: #0f172a !important;
        flex: 1 1 150px;
      }
      .ng7-slider-row input[type="range"] {
        flex: 1;
        accent-color: #0284c7;
        min-width: 70px;
      }
      .ng7-telemetry {
        margin-top: 9px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
        gap: 7px;
      }
      .ng7-metric {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 11px;
        padding: 7px 9px;
        text-align: center;
      }
      .ng7-metric-val {
        font-size: 15px;
        font-weight: 900;
        color: #0284c7 !important;
        font-family: 'JetBrains Mono', monospace;
        direction: ltr;
        unicode-bidi: isolate;
      }
      .ng7-metric-lbl {
        font-size: 11px;
        color: #475569 !important;
        font-weight: 700;
        margin-top: 2px;
      }
      .ng7-challenge {
        margin-top: 10px;
        border-radius: 13px;
        padding: 9px 12px;
        font-size: 12.5px;
        line-height: 1.5;
        background: #fffbeb;
        border: 1.5px solid #fcd34d;
        color: #78350f !important;
        display: flex;
        align-items: flex-start;
        gap: 8px;
        transition: all 0.25s ease;
      }

      .w8-maayan-bar {
        display: flex; align-items: center; gap: 11px;
        background: linear-gradient(135deg, #f0f9ff 0%, #fff7ed 100%);
        border: 1.5px solid #7dd3fc; border-radius: 16px;
        padding: 10px 12px; margin-bottom: 10px; color: #0f172a !important;
      }
      .w8-maayan-avatar {
        width: 58px; height: 58px; border-radius: 50%; object-fit: cover;
        background: #ffffff; border: 2.5px solid #0284c7; flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(2,132,199,0.22);
        transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .w8-maayan-avatar.pop { transform: scale(1.14) rotate(-5deg); }
      .w8-maayan-name { font-size: 12.5px; font-weight: 900; color: #0369a1 !important; margin-bottom: 2px; }
      .w8-maayan-text { font-size: 12.5px; line-height: 1.5; color: #0f172a !important; }
      .w8-sim-toolbar {
        display: flex; align-items: center; justify-content: space-between;
        flex-wrap: wrap; gap: 6px; margin: 8px 0 6px;
      }
      .w8-tool-pill {
        border: 1.5px solid #cbd5e1; background: #ffffff; color: #0f172a !important;
        border-radius: 999px; padding: 5px 10px; font-size: 11.5px; font-weight: 800;
        cursor: pointer; box-shadow: 0 2px 0 #cbd5e1; transition: transform 0.1s ease;
      }
      .w8-tool-pill:active { transform: translateY(2px); box-shadow: none; }
      .w8-tool-pill.active { background: #0284c7; color: #ffffff !important; border-color: #0369a1; box-shadow: 0 2px 0 #0369a1; }
      .w8-xray-panel {
        display: none; margin-top: 8px; border-radius: 14px; padding: 11px 13px;
        background: #f8fafc; border: 1.5px solid #94a3b8; color: #0f172a !important;
        font-size: 12.5px; line-height: 1.55;
      }
      .w8-xray-panel.open { display: block; }
      .w8-xray-formula {
        margin-top: 6px; padding: 7px 10px; border-radius: 9px;
        background: #eef2ff; border: 1px solid #c7d2fe; color: #1e1b4b !important;
        font-family: ui-monospace, monospace; font-size: 12px; direction: ltr; text-align: left;
      }
      .w8-xray-trap {
        margin-top: 7px; padding: 7px 10px; border-radius: 9px;
        background: #fff1f2; border: 1px solid #fecdd3; color: #881337 !important;
        font-weight: 700;
      }
    
      .ng7-challenge.solved {
        background: #ecfdf5;
        border-color: #34d399;
        color: #065f46 !important;
      }
    `;
    document.head.appendChild(style);
  }

  // Registry populated by chapter definitions
  const SIM_DEFS = {};

  function registerSim(def) {
    SIM_DEFS[def.id] = def;
  }


  const MAAYAN_POSES = {"point_excited":"data:image/webp;base64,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","celebrate":"data:image/webp;base64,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","thinking":"data:image/webp;base64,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","surprised_wow":"data:image/webp;base64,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","eureka":"data:image/webp;base64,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","warning_oops":"data:image/webp;base64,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"};
  const MAAYAN_GUIDES_INLINE = {"1.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את מכונה מורחבת מול ריבוב משאבים במרחב ובזמן. עברו בין שני התפקידים של מערכת ההפעלה: הפשטת חומרה (מכונה מורחבת) וחלוקת משאבים בין תהליכים בזמן (מעבד) ובמרחב (זיכרון ודיסק).","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מכונה מורחבת מול ריבוב משאבים במרחב ובזמן?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 1.1!"}],"celebration":"יש!! פיצחת את האתגר! מערכת ההפעלה פועלת כמכונה מורחבת כלפי מעלה (הפשטה) וכמנהל משאבים כלפי מטה (ריבוב בזמן למעבד ובמרחב לזיכרון).","challenge":"עברו למצב ריבוב משאבים והעלו את מספר התהליכים ל-4 כדי לראות איך הזיכרון והמעבד מתחלקים.","formula":"Kernel Mode (Ring 0) vs User Mode (Ring 3) | Time & Space Multiplexing","trap":"הדיסק הקשיח משלב ריבוב במרחב (בלוקים) וגם ריבוב בזמן (זרוע הקריאה)!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מכונה מורחבת מול ריבוב משאבים במרחב ובזמן ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: מערכת ההפעלה פועלת כמכונה מורחבת כלפי מעלה (הפשטה) וכמנהל משאבים כלפי מטה (ריבוב בזמן למעבד ובמרחב לזיכרון)."}],"xp":25},"1.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את נוסחת ניצולת המעבד בריבוי תכנות. שנו את אחוז ההמתנה לקלט/פלט (p) ואת מספר התהליכים בזיכרון (n) כדי לראות בגרף כיצד ריבוי תכנות מזניק את ניצולת המעבד.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-נוסחת ניצולת המעבד בריבוי תכנות?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 1.2!"}],"celebration":"יש!! פיצחת את האתגר! כאשר p = 0.8, כבר עם n = 8 תהליכים בזיכרון ניצולת המעבד מגיעה ל-83.2% (1 - 0.8^8), לעומת 20% בלבד עם תהליך בודד!","challenge":"הגדירו המתנת קלט/פלט של 80% ומצאו מה מספר התהליכים המינימלי (n) שדרוש כדי לעבור 80% ניצולת מעבד.","formula":"מנגנון ליבה — תת-פרק 1.2: נוסחת ניצולת המעבד בריבוי תכנות","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-נוסחת ניצולת המעבד בריבוי תכנות.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של נוסחת ניצולת המעבד בריבוי תכנות ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: כאשר p = 0.8, כבר עם n = 8 תהליכים בזיכרון ניצולת המעבד מגיעה ל-83.2% (1 - 0.8^8), לעומת 20% בלבד עם תהליך בודד!"}],"xp":25},"1.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את צינור המעבד, אוגרים, MMU ופסיקות חומרה. הריצו מחזורי Fetch-Decode-Execute במעבד וצפו באוגרי PC, IR ו-PSW. שגרו פסיקה סינכרונית או א-סינכרונית כדי לראות את המעבר למצב גרעין.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-צינור המעבד, אוגרים, MMU ופסיקות חומרה?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 1.3!"}],"celebration":"יש!! פיצחת את האתגר! פסיקה סינכרונית (Trap/Exception) נובעת ישירות מהפקודה הנוכחית (כמו syscall או חלוקה באפס), ואילו א-סינכרונית מגיעה מהתקן חיצוני בכל רגע.","challenge":"שגרו גם פסיקה סינכרונית (TRAP) וגם פסיקה א-סינכרונית (טיימר/דיסק) כדי להשוות ביניהן.","formula":"CPU Pipeline: Fetch → Decode → Execute | Memory Hierarchy: L1 < L2 < RAM < SSD","trap":"במבחן: פסיקה מדויקת (Precise Interrupt) מחייבת השלמת כל הפקודות לפני ה-PC וביטול אלו שאחריו.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של צינור המעבד, אוגרים, MMU ופסיקות חומרה ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: פסיקה סינכרונית (Trap/Exception) נובעת ישירות מהפקודה הנוכחית (כמו syscall או חלוקה באפס), ואילו א-סינכרונית מגיעה מהתקן חיצוני בכל רגע."}],"xp":25},"1.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את מערכות זמן-אמת קשיחות מול רכות (RTOS). העלו את עומס המעבד וצפו בהבדל הקריטי בין החמצת דד-ליין במערכת זמן-אמת קשיחה (כמו כרית אוויר) לבין מערכת זמן-אמת רכה (סטרימינג).","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מערכות זמן-אמת קשיחות מול רכות (RTOS)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 1.4!"}],"celebration":"יש!! פיצחת את האתגר! ב-Hard RTOS חריגה בודדת מהדד-ליין היא כשל מערכתי מוחלט; ב-Soft RTOS חריגה נקודתית גורמת לירידה זמנית באיכות בלבד.","challenge":"העלו את עומס הרקע ל-80% ובדקו את התנהגות המערכת גם במצב קשיח (Hard) וגם במצב רך (Soft).","formula":"מנגנון ליבה — תת-פרק 1.4: מערכות זמן-אמת קשיחות מול רכות (RTOS)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-מערכות זמן-אמת קשיחות מול רכות (RTOS).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מערכות זמן-אמת קשיחות מול רכות (RTOS) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-Hard RTOS חריגה בודדת מהדד-ליין היא כשל מערכתי מוחלט; ב-Soft RTOS חריגה נקודתית גורמת לירידה זמנית באיכות בלבד."}],"xp":25},"1.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את עץ תהליכים (fork), צינור (Pipe) והרשאות rwx. שכפלו תהליכים בעזרת fork(), הזרימו נתונים בצינור Pipe בין אב לבן, ושנו ביטים של הרשאות rwx כדי לראות את הקוד האוקטלי.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-עץ תהליכים (fork), צינור (Pipe) והרשאות rwx?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 1.5!"}],"celebration":"יש!! פיצחת את האתגר! קריאת fork() יוצרת עץ תהליכים היררכי (אב ➔ בן), צינור Pipe מחבר פלט של תהליך אחד לקלט של אחר, והרשאות rwx מקודדות ב-9 ביטים.","challenge":"בצעו לפחות 2 קריאות fork() ושלחו חבילת מידע דרך ה-Pipe.","formula":"מנגנון ליבה — תת-פרק 1.5: עץ תהליכים (fork), צינור (Pipe) והרשאות rwx","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-עץ תהליכים (fork), צינור (Pipe) והרשאות rwx.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של עץ תהליכים (fork), צינור (Pipe) והרשאות rwx ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: קריאת fork() יוצרת עץ תהליכים היררכי (אב ➔ בן), צינור Pipe מחבר פלט של תהליך אחד לקלט של אחר, והרשאות rwx מקודדות ב-9 ביטים."}],"xp":25},"1.6":{"intro":"היי! אני מעיין — בואו נחקור יחד את 11 השלבים המלאים של קריאת מערכת read(). התקדמו שלב-אחר-שלב לאורך 11 שלבי קריאת המערכת read(fd, buf, nbytes) וצפו במעבר ממצב משתמש אל הקרנל ובחזרה.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-11 השלבים המלאים של קריאת מערכת read()?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 1.6!"}],"celebration":"יש!! פיצחת את האתגר! פקודת ה-TRAP בשלב 6 היא הגשר הבטיחותי היחיד שמעביר את המעבד ממצב משתמש (1) למצב גרעין (0) כדי להריץ את שגרת הקרנל.","challenge":"השלימו את כל 11 השלבים עד לניקוי המחסנית (שלב 11) וצפו בהיפוך ביט ה-Mode בשלב 6.","formula":"read(fd, buf, nbytes) → 11 Syscall Steps via TRAP (INT/SYSCALL)","trap":"קריאת read() ב-C אינה מבצעת TRAP ישירות — היא קוראת לפונקציית מעטפת בספריית libc שמבצעת TRAP.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של 11 השלבים המלאים של קריאת מערכת read() ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: פקודת ה-TRAP בשלב 6 היא הגשר הבטיחותי היחיד שמעביר את המעבד ממצב משתמש (1) למצב גרעין (0) כדי להריץ את שגרת הקרנל."}],"xp":25},"1.7":{"intro":"היי! אני מעיין — בואו נחקור יחד את קרנל מונוליטי מול מיקרו-קרנל (MINIX 3). השוו בין ארכיטקטורה מונוליטית למיקרו-קרנל. לחצו על \"הפל דרייבר רשת\" וראו מדוע במיקרו-קרנל שרת ה-Reincarnation מציל את המערכת.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-קרנל מונוליטי מול מיקרו-קרנל (MINIX 3)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 1.7!"}],"celebration":"יש!! פיצחת את האתגר! במיקרו-קרנל הדרייברים רצים במצב משתמש; קריסת דרייבר אינה מפילה את הקרנל, וה-Reincarnation Server מאתחל אותו אוטומטית.","challenge":"הפילו את הדרייבר גם במצב מונוליטי וגם במיקרו-קרנל כדי לראות את ההבדל באמינות המערכת.","formula":"מנגנון ליבה — תת-פרק 1.7: קרנל מונוליטי מול מיקרו-קרנל (MINIX 3)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-קרנל מונוליטי מול מיקרו-קרנל (MINIX 3).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של קרנל מונוליטי מול מיקרו-קרנל (MINIX 3) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: במיקרו-קרנל הדרייברים רצים במצב משתמש; קריסת דרייבר אינה מפילה את הקרנל, וה-Reincarnation Server מאתחל אותו אוטומטית."}],"xp":25},"2.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את דיאגרמת 5 מצבי התהליך וטבלת PCB חיה. הפעילו מעברי מצבים של תהליך (הקצאת מעבד, המתנה לקלט/פלט והתעוררות) וצפו כיצד טבלת ה-PCB שומרת את מצב התהליך בהחלפת הקשר.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-דיאגרמת 5 מצבי התהליך וטבלת PCB חיה?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 2.1!"}],"celebration":"יש!! פיצחת את האתגר! תהליך לא יכול לעבור ישירות מ-Blocked ל-Running: בסיום ה-I/O הוא חוזר תמיד לתור Ready וממתין למתזמן.","challenge":"העבירו תהליך דרך המסלול המלא: Ready ➔ Running ➔ Blocked ➔ Ready.","formula":"CPU Utilization = 1 - p^n (p = I/O wait fraction, n = processes in RAM)","trap":"אל תשכחו: ככל ש-n גדל, ניצולת המעבד עולה אך אם אין מספיק RAM מתרחש Swapping.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של דיאגרמת 5 מצבי התהליך וטבלת PCB חיה ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: תהליך לא יכול לעבור ישירות מ-Blocked ל-Running: בסיום ה-I/O הוא חוזר תמיד לתור Ready וממתין למתזמן."}],"xp":25},"2.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את תהליכונים: ULT מול KLT ו-Scheduler Activations. השוו בין תהליכונים במרחב המשתמש (ULT), תהליכונים בגרעין (KLT) ו-Scheduler Activations. לחצו על \"קריאת I/O חוסמת\" וצפו מי ממשיך לרוץ!","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-תהליכונים: ULT מול KLT ו-Scheduler Activations?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 2.2!"}],"celebration":"יש!! פיצחת את האתגר! ב-ULT הקרנל מכיר רק תהליך אחד ולכן קריאה חוסמת של תהליכון אחד תוקעת את כולם; ב-KLT שאר התהליכונים ממשיכים לרוץ במקביל.","challenge":"הפעילו קריאת I/O חוסמת ב-T1 גם במצב ULT וגם במצב KLT כדי לראות מדוע כל התהליכונים נעצרים ב-ULT.","formula":"ULT (User-Level) vs KLT (Kernel-Level) — תהליכונים חולקים Heap/Code/Files","trap":"ב-ULT, קריאת מערכת חוסמת של תהליכון אחד תוקעת את כל התהליך כולו!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של תהליכונים: ULT מול KLT ו-Scheduler Activations ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-ULT הקרנל מכיר רק תהליך אחד ולכן קריאה חוסמת של תהליכון אחד תוקעת את כולם; ב-KLT שאר התהליכונים ממשיכים לרוץ במקביל."}],"xp":25},"2.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את מרוץ נתונים (Race Condition), פטרסון והיפוך עדיפויות. הריצו שני תהליכונים שמעדכנים יחד משתנה משותף ללא נעילה כדי לחזות באובדן עדכון, ואז הפעילו את אלגוריתם פטרסון כדי להגן על הקטע הקריטי.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מרוץ נתונים (Race Condition), פטרסון והיפוך עדיפויות?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 2.3!"}],"celebration":"יש!! פיצחת את האתגר! פעולת count++ אינה אטומית (LOAD, ADD, STORE). פתרון פטרסון או פקודות חומרה אטומיות (TSL/CAS) מבטיחים מניעה הדדית.","challenge":"הריצו קודם מרוץ נתונים (ללא הגנה) כדי לראות count=11 במקום 12, ואז הפעילו את פתרון פטרסון.","formula":"Peterson's Algorithm: flag[i]=1; turn=j; while(flag[j] && turn==j);","trap":"היפוך סדר השורות ב-Peterson שובר את המניעה ההדדית (Mutual Exclusion)!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מרוץ נתונים (Race Condition), פטרסון והיפוך עדיפויות ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: פעולת count++ אינה אטומית (LOAD, ADD, STORE). פתרון פטרסון או פקודות חומרה אטומיות (TSL/CAS) מבטיחים מניעה הדדית."}],"xp":25},"2.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את הפילוסופים הסועדים ובעיית הקוראים-כותבים. הרימו מזלג שמאלי לכל 5 הפילוסופים כדי ליצור קיפאון מעגלי, ואז עברו לפתרון הא-סימטרי שבו פילוסוף 4 מרים קודם ימין — ושברו את הקיפאון!","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-הפילוסופים הסועדים ובעיית הקוראים-כותבים?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 2.4!"}],"celebration":"יש!! פיצחת את האתגר! שבירת הסימטריה (פילוסוף אחד מרים קודם את המזלג הימני) מונעת המתנה מעגלית (Circular Wait) ומבטיחה היעדר קיפאון.","challenge":"צרו קיפאון (Deadlock) אצל הפילוסופים ואז הפעילו את הפתרון הא-סימטרי כדי לשבור אותו.","formula":"Bounded Buffer: down(&empty); down(&mutex); ... up(&mutex); up(&full);","trap":"החלפת סדר down(&empty) ו-down(&mutex) יוצרת קיפאון (Deadlock) מיידי כשהחוצץ מלא!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של הפילוסופים הסועדים ובעיית הקוראים-כותבים ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: שבירת הסימטריה (פילוסוף אחד מרים קודם את המזלג הימני) מונעת המתנה מעגלית (Circular Wait) ומבטיחה היעדר קיפאון."}],"xp":25},"2.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את מעבדת תזמון מעבד ותרשים Gantt חי. החליפו בין אלגוריתמי התזמון (FCFS, SJF, SRTN, Round-Robin) ושנו את קוונטום הזמן q כדי לראות את ההשפעה על זמן ההמתנה הממוצע.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מעבדת תזמון מעבד ותרשים Gantt חי?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 2.5!"}],"celebration":"יש!! פיצחת את האתגר! SJF ו-SRTN ממזערים מתמטית את זמן ההמתנה הממוצע (ומבטלים את אפקט השיירה של FCFS), בעוד Round-Robin מבטיח הוגנות וזמן תגובה מהיר.","challenge":"השוו בין FCFS לבין SJF או SRTN וראו כיצד SJF/SRTN מורידים את זמן ההמתנה הממוצע.","formula":"Turnaround = Finish - Arrival | Waiting = Turnaround - Burst","trap":"ב-Round-Robin, קוונטום קטן מדי גורם לתקורת Context Switch גבוהה; גדול מדי הופך אותו ל-FCFS.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מעבדת תזמון מעבד ותרשים Gantt חי ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: SJF ו-SRTN ממזערים מתמטית את זמן ההמתנה הממוצע (ומבטלים את אפקט השיירה של FCFS), בעוד Round-Robin מבטיח הוגנות וזמן תגובה מהיר."}],"xp":25},"3.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את אוגרי Base & Limit, תרגום כתובות ודחיסת זיכרון. שנו את הכתובת הלוגית ובדקו כיצד החומרה משווה מול אוגר ה-Limit לפני חיבור ה-Base. נסו גם לבצע דחיסת זיכרון (Compaction) לאיחוד חורים.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-אוגרי Base & Limit, תרגום כתובות ודחיסת זיכרון?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 3.1!"}],"celebration":"יש!! פיצחת את האתגר! כל גישה לזיכרון נבדקת בחומרה: אם כתובת לוגית >= Limit מופעלת פסיקת חריגה (Trap); אחרת הכתובת הפיזית היא Base + Logical.","challenge":"הזינו כתובת לוגית שחורגת מ-Limit (מעל 4096) כדי להפעיל מלכודת הגנה, ואז בצעו דחיסת זיכרון.","formula":"מנגנון ליבה — תת-פרק 3.1: אוגרי Base & Limit, תרגום כתובות ודחיסת זיכרון","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-אוגרי Base & Limit, תרגום כתובות ודחיסת זיכרון.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של אוגרי Base & Limit, תרגום כתובות ודחיסת זיכרון ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: כל גישה לזיכרון נבדקת בחומרה: אם כתובת לוגית >= Limit מופעלת פסיקת חריגה (Trap); אחרת הכתובת הפיזית היא Base + Logical."}],"xp":25},"3.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את פיצול כתובת וירטואלית (Page + Offset) וטבלת דפים. בחרו דף וירטואלי והיסט (Offset) וראו כיצד ה-MMU שולף את מספר המסגרת מטבלת הדפים, מעדכן את סיביות R ו-M, או מפעיל Page Fault.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-פיצול כתובת וירטואלית (Page + Offset) וטבלת דפים?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 3.2!"}],"celebration":"יש!! פיצחת את האתגר! ה-Offset עובר לכתובת הפיזית ללא שינוי; רק מספר הדף (Page Number) מוחלף במספר המסגרת (Frame) מטבלת הדפים.","challenge":"גשו לדף שאינו בזיכרון (Present = 0, דף 2) כדי לחזות ב-Page Fault, ואז בצעו כתיבה לדף קיים (דף 1) כדי להדליק את סיבית M.","formula":"Virtual Address = [VPN | Offset] → Physical = [PFN | Offset]","trap":"ב-Copy-on-Write (COW), דפים משותפים מסומנים Read-Only ומועתקים רק בניסיון כתיבה ראשון.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של פיצול כתובת וירטואלית (Page + Offset) וטבלת דפים ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ה-Offset עובר לכתובת הפיזית ללא שינוי; רק מספר הדף (Page Number) מוחלף במספר המסגרת (Frame) מטבלת הדפים."}],"xp":25},"3.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את מטמון TLB מקבילי ומחשבון זמן גישה אפקטיבי (EAT). שגרו בקשת כתובת וצפו בחיפוש המקבילי בכל שורות ה-TLB. שנו את אחוז הפגיעה (α) כדי לראות כיצד TLB Hit מציל את הביצועים.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מטמון TLB מקבילי ומחשבון זמן גישה אפקטיבי (EAT)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 3.3!"}],"celebration":"יש!! פיצחת את האתגר! בפגיעה ב-TLB נדרשת גישת RAM אחת בלבד (TLB + RAM), ואילו בהחטאה נדרשות 2 גישות RAM (טבלת דפים + נתון).","challenge":"בדקו גם TLB Hit וגם TLB Miss והעלו את אחוז הפגיעה α ל-95% ומעלה כדי לראות את צניחת ה-EAT.","formula":"EAT = α·(t_TLB + t_mem) + (1 - α)·(t_TLB + 2·t_mem)","trap":"טבלת דפים הפוכה (Inverted PT) גודלה פרופורציונלי לזיכרון הפיזי, לא לווירטואלי!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מטמון TLB מקבילי ומחשבון זמן גישה אפקטיבי (EAT) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: בפגיעה ב-TLB נדרשת גישת RAM אחת בלבד (TLB + RAM), ואילו בהחטאה נדרשות 2 גישות RAM (טבלת דפים + נתון)."}],"xp":25},"3.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את החלפת דפים: OPT, FIFO (אנומליית Belady) ו-Second Chance. השוו בין OPT ל-FIFO על סדרת הבלאדי הקלאסית (1,2,3,4,1,2,5,1,2,3,4,5). העלו את מספר המסגרות מ-3 ל-4 ב-FIFO וראו את אנומליית Belady קורת מול העיניים!","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-החלפת דפים: OPT, FIFO (אנומליית Belady) ו-Second Chance?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 3.4!"}],"celebration":"יש!! פיצחת את האתגר! ב-FIFO הוספת מסגרות זיכרון עלולה להעלות את מספר ה-Page Faults (אנומליית Belady: 9 ➔ 10), תופעה שלא תיתכן באלגוריתמי מחסנית כמו OPT ו-LRU.","challenge":"במצב FIFO, השוו בין 3 מסגרות (9 החטאות) ל-4 מסגרות (10 החטאות!) כדי להוכיח את אנומליית Belady.","formula":"Belady's Anomaly (FIFO only) | LRU / Aging / WSClock (R & M bits)","trap":"WSClock משלב ביצועים של Clock עם קירוב מעולה ל-Working Set בסיבוכיות O(1) בממוצע.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של החלפת דפים: OPT, FIFO (אנומליית Belady) ו-Second Chance ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-FIFO הוספת מסגרות זיכרון עלולה להעלות את מספר ה-Page Faults (אנומליית Belady: 9 ➔ 10), תופעה שלא תיתכן באלגוריתמי מחסנית כמו OPT ו-LRU."}],"xp":25},"3.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את מחוג Clock, אלגוריתם Aging (הזזה ימינה) ו-WSClock. סובבו את מחוג השעון ב-Clock/WSClock כדי לפנות דף (איפוס ביט R מ-1 ל-0 או פינוי כש-R=0), או הפעילו פעימת Aging לצפייה בהזזת מוני ה-8 ביט.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מחוג Clock, אלגוריתם Aging (הזזה ימינה) ו-WSClock?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 3.5!"}],"celebration":"יש!! פיצחת את האתגר! ב-Clock מאפסים R=1 וממשיכים עד שמוצאים R=0; ב-Aging מזיזים את מונה הדף ימינה (>>1) ומזריקים את R לביט השמאלי ביותר (MSB).","challenge":"סובבו את מחוג השעון עד לפינוי דף אחד וגם הפעילו פעימת Aging כדי לראות הזזה של ביט R ל-MSB.","formula":"מנגנון ליבה — תת-פרק 3.5: מחוג Clock, אלגוריתם Aging (הזזה ימינה) ו-WSClock","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-מחוג Clock, אלגוריתם Aging (הזזה ימינה) ו-WSClock.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מחוג Clock, אלגוריתם Aging (הזזה ימינה) ו-WSClock ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-Clock מאפסים R=1 וממשיכים עד שמוצאים R=0; ב-Aging מזיזים את מונה הדף ימינה (>>1) ומזריקים את R לביט השמאלי ביותר (MSB)."}],"xp":25},"3.6":{"intro":"היי! אני מעיין — בואו נחקור יחד את Copy-on-Write (COW) ב-fork() ועקומת Thrashing. ראו כיצד אב ובן משתפים את אותן מסגרות זיכרון (Read-Only) אחרי fork(), ורק בעת כתיבה משוכפל הדף הספציפי. בדקו גם כיצד עומס יתר גורם ל-Thrashing.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-Copy-on-Write (COW) ב-fork() ועקומת Thrashing?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 3.6!"}],"celebration":"יש!! פיצחת את האתגר! Copy-on-Write חוסך העתקת זיכרון מיותרת ב-fork(); אך אם סך ה-Working Sets עולה על ה-RAM הפיזי, המערכת קורסת ל-Thrashing.","challenge":"לחצו על \"תהליך הבן כותב לדף 2\" כדי להפעיל Copy-on-Write, והעלו את מספר התהליכים מעבר ל-9 כדי לזהות Thrashing.","formula":"מנגנון ליבה — תת-פרק 3.6: Copy-on-Write (COW) ב-fork() ועקומת Thrashing","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-Copy-on-Write (COW) ב-fork() ועקומת Thrashing.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של Copy-on-Write (COW) ב-fork() ועקומת Thrashing ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Copy-on-Write חוסך העתקת זיכרון מיותרת ב-fork(); אך אם סך ה-Working Sets עולה על ה-RAM הפיזי, המערכת קורסת ל-Thrashing."}],"xp":25},"4.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את שיטות הקצאת בלוקים: רציפה, רשימה מקושרת, FAT ו-Inode. בחרו שיטת הקצאה וקפצו לבלוק הלוגי #4 בקובץ כדי לראות כמה גישות דיסק נדרשות בכל שיטה.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-שיטות הקצאת בלוקים: רציפה, רשימה מקושרת, FAT ו-Inode?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 4.1!"}],"celebration":"יש!! פיצחת את האתגר! רשימה מקושרת בדיסק דורשת O(n) גישות לגישה אקראית; FAT מעבירה את השרשרת ל-RAM, ו-Inode שומר מצביעים ישירים רק לקבצים פתוחים.","challenge":"השוו קריאה ישירה של בלוק #4 בשיטת רשימה מקושרת (5 גישות דיסק!) לעומת Inode (גישה אחת ישירה!).","formula":"מנגנון ליבה — תת-פרק 4.1: שיטות הקצאת בלוקים: רציפה, רשימה מקושרת, FAT ו-Inode","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-שיטות הקצאת בלוקים: רציפה, רשימה מקושרת, FAT ו-Inode.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של שיטות הקצאת בלוקים: רציפה, רשימה מקושרת, FAT ו-Inode ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: רשימה מקושרת בדיסק דורשת O(n) גישות לגישה אקראית; FAT מעבירה את השרשרת ל-RAM, ו-Inode שומר מצביעים ישירים רק לקבצים פתוחים."}],"xp":25},"4.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את ניהול מקום פנוי (Bitmap מול Free List) וגודל בלוק. הקצו או מחקו קבצים וראו כיצד מפת הביטים (Bitmap) מתעדכנת. הזיזו את סליידר גודל הבלוק כדי לצפות בטרייד-אוף בין קיטוע פנימי לקצב העברה.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-ניהול מקום פנוי (Bitmap מול Free List) וגודל בלוק?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 4.2!"}],"celebration":"יש!! פיצחת את האתגר! בלוקים גדולים מעלים את קצב הקריאה הרציפה אך מגדילים את הקיטוע הפנימי (חצי בלוק מבוזבז בממוצע לכל קובץ).","challenge":"שנו את גודל הבלוק ל-16KB ובצעו הקצאת בלוק חדש כדי לראות את ההשפעה על הבזבוז הפנימי.","formula":"Inode Max Size = (12 + N + N^2 + N^3) × BlockSize","trap":"שימו לב: מצביעים עקיפים כפולים מאפשרים קבצים עצומים בלי לנפח את ה-Inode לקבצים קטנים.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של ניהול מקום פנוי (Bitmap מול Free List) וגודל בלוק ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: בלוקים גדולים מעלים את קצב הקריאה הרציפה אך מגדילים את הקיטוע הפנימי (חצי בלוק מבוזבז בממוצע לכל קובץ)."}],"xp":25},"4.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את מצביעי Inode (ישיר ועקיף) ופענוח הנתיב /usr/ast/mbox. חקרו את מבנה ה-Inode (12 מצביעים ישירים + עקיף בודד/כפול/משולש) והריצו צעד-אחר-צעד את פענוח הנתיב /usr/ast/mbox מהשורש.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מצביעי Inode (ישיר ועקיף) ופענוח הנתיב /usr/ast/mbox?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 4.3!"}],"celebration":"יש!! פיצחת את האתגר! שמות הקבצים אינם שמורים בתוך ה-Inode אלא בטבלאות הספריות (שם ➔ מספר Inode), ופענוח נתיב מדלג שלב-אחר-שלב מהשורש (/).","challenge":"השלימו את פענוח הנתיב /usr/ast/mbox עד לשלב 4 (מציאת Inode של mbox).","formula":"Hard Link (same Inode, link_count++) vs Soft Link (new Inode with path)","trap":"מחיקת קובץ המקור שוברת Soft Link (Dangling Pointer) אך לא פוגעת ב-Hard Link!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מצביעי Inode (ישיר ועקיף) ופענוח הנתיב /usr/ast/mbox ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: שמות הקבצים אינם שמורים בתוך ה-Inode אלא בטבלאות הספריות (שם ➔ מספר Inode), ופענוח נתיב מדלג שלב-אחר-שלב מהשורש (/)."}],"xp":25},"4.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את 3 הטבלאות בקרנל (FDT ➔ SFT ➔ Inode): dup(), fork() ו-open(). בדקו מה קורה למצביע המיקום בקובץ (Offset) ב-SFT כשמשתמשים ב-dup()/fork() (שיתוף אותה רשומת SFT) לעומת שני open() נפרדים.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-3 הטבלאות בקרנל (FDT ➔ SFT ➔ Inode): dup(), fork() ו-open()?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 4.4!"}],"celebration":"יש!! פיצחת את האתגר! dup() ו-fork() מצביעים לאותה רשומה בטבלת הקבצים הפתוחים (SFT) ולכן חולקים Offset; שני open() נפרדים יוצרים שתי רשומות SFT עצמאיות לאותו Inode.","challenge":"בצעו dup() ואז קראו 10 בתים כדי לראות ששני המזהים זזים יחד, ואז בצעו open() נפרד להשוואה.","formula":"מנגנון ליבה — תת-פרק 4.4: 3 הטבלאות בקרנל (FDT ➔ SFT ➔ Inode): dup(), fork() ו-open()","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-3 הטבלאות בקרנל (FDT ➔ SFT ➔ Inode): dup(), fork() ו-open().","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של 3 הטבלאות בקרנל (FDT ➔ SFT ➔ Inode): dup(), fork() ו-open() ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: dup() ו-fork() מצביעים לאותה רשומה בטבלת הקבצים הפתוחים (SFT) ולכן חולקים Offset; שני open() נפרדים יוצרים שתי רשומות SFT עצמאיות לאותו Inode."}],"xp":25},"4.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את בודק העקביות fsck ויומן פעולות (Journaling). הזריקו תקלת עקביות בדיסק (בלוק יתום או בלוק כפול בשני קבצים) והפעילו fsck לתיקון. בדקו גם כיצד Journaling מונע אי-עקביות בהפסקת חשמל.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-בודק העקביות fsck ויומן פעולות (Journaling)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 4.5!"}],"celebration":"יש!! פיצחת את האתגר! fsck משווה בין טבלת הבלוקים שבשימוש לבין רשימת הפנויים (סכום תקין = 1 לכל בלוק); Journaling כותב קודם ליומן (WAL) לשחזור מיידי.","challenge":"הזריקו תקלת בלוק כפול (Duplicate) והריצו fsck כדי לתקן את טבלאות הבלוקים.","formula":"מנגנון ליבה — תת-פרק 4.5: בודק העקביות fsck ויומן פעולות (Journaling)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-בודק העקביות fsck ויומן פעולות (Journaling).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של בודק העקביות fsck ויומן פעולות (Journaling) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: fsck משווה בין טבלת הבלוקים שבשימוש לבין רשימת הפנויים (סכום תקין = 1 לכל בלוק); Journaling כותב קודם ליומן (WAL) לשחזור מיידי."}],"xp":25},"5.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את מירוץ מצבי קלט/פלט: Polling, פסיקות ו-DMA. השוו העברת בלוק של 4KB מהדיסק לזיכרון ב-3 שיטות וצפו באחוז הזמינות של המעבד להרצת תהליכונים אחרים.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מירוץ מצבי קלט/פלט: Polling, פסיקות ו-DMA?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 5.1!"}],"celebration":"יש!! פיצחת את האתגר! בקר ה-DMA מעביר את הבלוק ישירות לזיכרון בגניבת מחזורי אפיק ושולח למעבד פסיקה אחת בלבד בסיום, וכך משחרר את המעבד לעבודה אחרת.","challenge":"עברו מ-Polling (מעבד תקוע ב-100% המתנה פעילה) אל DMA כדי לשחרר את המעבד ולהעביר נתונים ישירות ל-RAM.","formula":"מנגנון ליבה — תת-פרק 5.1: מירוץ מצבי קלט/פלט: Polling, פסיקות ו-DMA","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-מירוץ מצבי קלט/פלט: Polling, פסיקות ו-DMA.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מירוץ מצבי קלט/פלט: Polling, פסיקות ו-DMA ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: בקר ה-DMA מעביר את הבלוק ישירות לזיכרון בגניבת מחזורי אפיק ושולח למעבד פסיקה אחת בלבד בסיום, וכך משחרר את המעבד לעבודה אחרת."}],"xp":25},"5.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את אוגרי בקר התקן (MMIO) וטבלת וקטור הפסיקות (IVT). שלחו פקודת קריאה לאוגר ה-Control בבקר ההתקן, ראו את דגל Status מתעדכן, ועקבו אחרי קפיצת החומרה לטבלת וקטור הפסיקות (IVT).","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-אוגרי בקר התקן (MMIO) וטבלת וקטור הפסיקות (IVT)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 5.2!"}],"celebration":"יש!! פיצחת את האתגר! טבלת וקטור הפסיקות (IVT) ממפה כל מספר פסיקה לכתובת שגרת הטיפול (ISR) לאחר שמירת PC ו-PSW על מחסנית הקרנל.","challenge":"שלחו פקודת קריאה ואז הפעילו את הפסיקה (IRQ #14) כדי לצפות בקפיצה לשגרת ה-ISR.","formula":"מנגנון ליבה — תת-פרק 5.2: אוגרי בקר התקן (MMIO) וטבלת וקטור הפסיקות (IVT)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-אוגרי בקר התקן (MMIO) וטבלת וקטור הפסיקות (IVT).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של אוגרי בקר התקן (MMIO) וטבלת וקטור הפסיקות (IVT) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: טבלת וקטור הפסיקות (IVT) ממפה כל מספר פסיקה לכתובת שגרת הטיפול (ISR) לאחר שמירת PC ו-PSW על מחסנית הקרנל."}],"xp":25},"5.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את מחסנית 4 שכבות התוכנה של הקלט/פלט. שגרו קריאת קובץ וצפו במסע הבקשה דרך 4 השכבות. הפעילו \"פגיעה במטמון (Cache Hit)\" וראו כיצד השכבה הבלתי-תלויה בהתקן מחזירה תשובה מיד בלי לרדת לדרייבר!","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מחסנית 4 שכבות התוכנה של הקלט/פלט?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 5.3!"}],"celebration":"יש!! פיצחת את האתגר! השכבה הבלתי-תלויה בהתקן (שכבה 2) מטפלת בשמות, הגנה ומטמון חוצצים (Buffering/Caching) ולכן חוסכת גישה איטית לחומרה.","challenge":"שגרו בקשה גם במצב Cache Miss (יורדת עד החומרה) וגם במצב Cache Hit (חוזרת משכבה 2).","formula":"מנגנון ליבה — תת-פרק 5.3: מחסנית 4 שכבות התוכנה של הקלט/פלט","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-מחסנית 4 שכבות התוכנה של הקלט/פלט.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מחסנית 4 שכבות התוכנה של הקלט/פלט ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: השכבה הבלתי-תלויה בהתקן (שכבה 2) מטפלת בשמות, הגנה ומטמון חוצצים (Buffering/Caching) ולכן חוסכת גישה איטית לחומרה."}],"xp":25},"5.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את תזמון זרוע דיסק (FCFS..C-LOOK) ושחזור RAID 5 ב-XOR. השוו תזוזת זרוע דיסק בין FCFS, SSTF, SCAN ו-C-LOOK, או עברו למעבדת RAID 5, הפילו דיסק אחד ושחזרו את המידע האבוד באמצעות XOR!","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-תזמון זרוע דיסק (FCFS..C-LOOK) ושחזור RAID 5 ב-XOR?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 5.4!"}],"celebration":"יש!! פיצחת את האתגר! SSTF ו-LOOK חוסכים מאות צילינדרים של תנועת זרוע לעומת FCFS; ב-RAID 5 פס זוגיות מסתובב (XOR) מאפשר שחזור מלא של כל דיסק בודד שכשל.","challenge":"השוו בין FCFS ל-SSTF/LOOK, ואז עברו ל-RAID 5 ושחזרו דיסק תקול באמצעות XOR.","formula":"RAID 5 Capacity = (N - 1) × DiskSize | Parity = D1 ⊕ D2 ⊕ ... ⊕ Dn-1","trap":"ב-RAID 5 כתיבה קטנה דורשת 4 פעולות I/O (קריאת מידע ישן + Parity ישן, כתיבת מידע + Parity).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של תזמון זרוע דיסק (FCFS..C-LOOK) ושחזור RAID 5 ב-XOR ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: SSTF ו-LOOK חוסכים מאות צילינדרים של תנועת זרוע לעומת FCFS; ב-RAID 5 פס זוגיות מסתובב (XOR) מאפשר שחזור מלא של כל דיסק בודד שכשל."}],"xp":25},"5.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את פנימיות כונן SSD: טבלת FTL, דפים מיושנים, TRIM ו-GC. עדכנו דף לוגי (LBA) וראו שכונן SSD אינו דורס במקום אלא כותב לדף פיזי חדש ומסמן את הישן כ-Stale. הפעילו TRIM ואיסוף אשפה (GC) למחיקת הבלוק!","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-פנימיות כונן SSD: טבלת FTL, דפים מיושנים, TRIM ו-GC?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 5.5!"}],"celebration":"יש!! פיצחת את האתגר! ב-Flash כותבים ברמת דף (Page) אך מוחקים רק ברמת בלוק שלם (Erase Block) — לכן FTL ממפה מחדש, ו-TRIM + GC מפנים בלוקים ומפחיתים Write Amplification.","challenge":"עדכנו את LBA 0 פעמיים כדי לצבור דפים מיושנים (Stale), ואז הפעילו Garbage Collection כדי לפנות את בלוק ה-Flash.","formula":"מנגנון ליבה — תת-פרק 5.5: פנימיות כונן SSD: טבלת FTL, דפים מיושנים, TRIM ו-GC","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-פנימיות כונן SSD: טבלת FTL, דפים מיושנים, TRIM ו-GC.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של פנימיות כונן SSD: טבלת FTL, דפים מיושנים, TRIM ו-GC ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-Flash כותבים ברמת דף (Page) אך מוחקים רק ברמת בלוק שלם (Erase Block) — לכן FTL ממפה מחדש, ו-TRIM + GC מפנים בלוקים ומפחיתים Write Amplification."}],"xp":25},"6.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את משאבים ניתנים להפקעה מול בלתי ניתנים להפקעה. השוו בין משאב בלתי ניתן להפקעה (מדפסת/מנעול) לבין משאב שניתן להפקיע בבטחה (מסגרת RAM הנשמרת ל-Swap). לחצו על הקנבס או על הכפתורים לניסיון הפקעה.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-משאבים ניתנים להפקעה מול בלתי ניתנים להפקעה?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 6.1!"}],"celebration":"יש!! פיצחת את האתגר! קיפאון נוצר רק סביב משאבים בלתי ניתנים להפקעה; משאבים כמו RAM או מעבד ניתנים להפקעה דרך שמירת מצב (Swap / Context Switch).","challenge":"נסו להפקיע את המדפסת באמצע הדפסה, ואז עברו ל-RAM והפקיעו אותו בבטחה לטובת P2.","formula":"מנגנון ליבה — תת-פרק 6.1: משאבים ניתנים להפקעה מול בלתי ניתנים להפקעה","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-משאבים ניתנים להפקעה מול בלתי ניתנים להפקעה.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של משאבים ניתנים להפקעה מול בלתי ניתנים להפקעה ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: קיפאון נוצר רק סביב משאבים בלתי ניתנים להפקעה; משאבים כמו RAM או מעבד ניתנים להפקעה דרך שמירת מצב (Swap / Context Switch)."}],"xp":25},"6.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את 4 תנאי קופמן וגרף הקצאת משאבים (RAG) אינטראקטיבי. לחצו ישירות על הקשתות או הכפתורים כדי להוסיף ולבטל בקשות משאבים בגרף ה-RAG. אלגוריתם DFS בודק מעגל קיפאון בזמן אמת!","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-4 תנאי קופמן וגרף הקצאת משאבים (RAG) אינטראקטיבי?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 6.2!"}],"celebration":"יש!! פיצחת את האתגר! כאשר לכל משאב יש מופע יחיד, מעגל בגרף ה-RAG הוא תנאי הכרחי ומספיק לקיפאון; בריבוי מופעים מעגל הוא הכרחי אך לא מספיק.","challenge":"צרו מעגל קיפאון מלא (P1 → R2 → P2 → R3 → P3 → R1 → P1) ואז שברו קשת אחת לשחרור.","formula":"4 Coffman Conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait","trap":"בריבוי מופעים למשאב, מעגל ב-RAG הוא תנאי הכרחי אך לא מספיק לקיפאון!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של 4 תנאי קופמן וגרף הקצאת משאבים (RAG) אינטראקטיבי ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: כאשר לכל משאב יש מופע יחיד, מעגל בגרף ה-RAG הוא תנאי הכרחי ומספיק לקיפאון; בריבוי מופעים מעגל הוא הכרחי אך לא מספיק."}],"xp":25},"6.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את אסטרטגיות התמודדות ואלגוריתם בת היענה. שנו את שכיחות הקיפאון ורמת הקריטיות (מחשב ביתי מול בקר טיסה) וצפו בעקומת העלות מול הסיכון בזמן אמת.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-אסטרטגיות התמודדות ואלגוריתם בת היענה?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 6.3!"}],"celebration":"יש!! פיצחת את האתגר! מערכות הפעלה כלליות (Linux/Windows) בוחרות באלגוריתם בת היענה כשהתקורה המתמדת של מניעה יקרה יותר מקיפאון נדיר.","challenge":"העלו את הקריטיות ל-90% ומעלה כדי לראות מדוע במערכת קריטית חייבים לעבור מבת היענה למניעה/התחמקות.","formula":"מנגנון ליבה — תת-פרק 6.3: אסטרטגיות התמודדות ואלגוריתם בת היענה","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-אסטרטגיות התמודדות ואלגוריתם בת היענה.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של אסטרטגיות התמודדות ואלגוריתם בת היענה ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: מערכות הפעלה כלליות (Linux/Windows) בוחרות באלגוריתם בת היענה כשהתקורה המתמדת של מניעה יקרה יותר מקיפאון נדיר."}],"xp":25},"6.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את גילוי קיפאון והתאוששות (Detection & Recovery). הריצו את סורק הגילוי (Detection) כדי לזהות תהליכים חסומים, ואז בחרו קורבן בעלות מינימלית (Rollback או Termination) לשחרור המשאבים.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-גילוי קיפאון והתאוששות (Detection & Recovery)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 6.4!"}],"celebration":"יש!! פיצחת את האתגר! לאחר גילוי קבוצת התהליכים התקועים, בוחרים שיטת התאוששות (הפקעה, שחזור Checkpoint או חיסול) תוך מזעור אובדן עבודה.","challenge":"סרקו לגילוי קיפאון ובחרו התאוששות בעלות הנמוכה ביותר (Checkpoint Rollback על P2).","formula":"מנגנון ליבה — תת-פרק 6.4: גילוי קיפאון והתאוששות (Detection & Recovery)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-גילוי קיפאון והתאוששות (Detection & Recovery).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של גילוי קיפאון והתאוששות (Detection & Recovery) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: לאחר גילוי קבוצת התהליכים התקועים, בוחרים שיטת התאוששות (הפקעה, שחזור Checkpoint או חיסול) תוך מזעור אובדן עבודה."}],"xp":25},"6.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את אלגוריתם הבנקאי המלא (3 משאבים A, B, C). לחצו ישירות על שורות התהליכים בטבלה (או על הכפתורים) כדי להריץ כל תהליך שמקיים Need ≤ Work בכל 3 המשאבים (A, B, C) ולבנות סדרה בטוחה!","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-אלגוריתם הבנקאי המלא (3 משאבים A, B, C)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 6.5!"}],"celebration":"יש!! פיצחת את האתגר! באלגוריתם הבנקאי עם m סוגי משאבים, תהליך יכול לסיים רק אם Need[i] ≤ Work בכל רכיב (A, B, C), ואז Work = Work + Allocation[i].","challenge":"מצאו סדרה בטוחה מלאה עבור כל 4 התהליכים (למשל P1 → P3 → P0 → P2).","formula":"Banker's Safety: Need[i] = Max[i] - Alloc[i] ≤ Work → Work += Alloc[i]","trap":"מצב לא בטוח (Unsafe) לא בהכרח כבר בקיפאון — אך קיימת סדרת בקשות שתוביל לקיפאון.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של אלגוריתם הבנקאי המלא (3 משאבים A, B, C) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: באלגוריתם הבנקאי עם m סוגי משאבים, תהליך יכול לסיים רק אם Need[i] ≤ Work בכל רכיב (A, B, C), ואז Work = Work + Allocation[i]."}],"xp":25},"6.6":{"intro":"היי! אני מעיין — בואו נחקור יחד את מניעת קיפאון (Deadlock Prevention) ומספור משאבים. בחרו איזה מתנאי קופמן לשבור (Spooling, בקשה מראש, הפקעה או מספור משאבים עולה R1 < R2 < R3) ונסו ליצור בקשה הפוכה.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מניעת קיפאון (Deadlock Prevention) ומספור משאבים?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 6.6!"}],"celebration":"יש!! פיצחת את האתגר! שבירת תנאי ההמתנה המעגלית באמצעות מספור משאבים מוחלט היא שיטת המניעה המעשית והנפוצה ביותר בקרנלים מודרניים.","challenge":"הפעילו מספור משאבים עולה ובדקו שהבקשה ההפוכה (R2 → R1) נחסמת אוטומטית.","formula":"Resource Ordering: Request R_j only if j > max(held R_i)","trap":"מספור משאבים שובר מתמטית את תנאי ההמתנה המעגלית ללא צורך בידיעת דרישות עתידיות.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מניעת קיפאון (Deadlock Prevention) ומספור משאבים ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: שבירת תנאי ההמתנה המעגלית באמצעות מספור משאבים מוחלט היא שיטת המניעה המעשית והנפוצה ביותר בקרנלים מודרניים."}],"xp":25},"6.7":{"intro":"היי! אני מעיין — בואו נחקור יחד את נעילה דו-שלבית (2PL), Livelock והרעבה (Starvation). הבחינו בין Livelock (שני תהליכים מנומסים שמשנים מצב בלי להתקדם) לבין הרעבה, והפעילו מנגנון Aging שגורם לתהליך המורעב לטפס לראש התור.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-נעילה דו-שלבית (2PL), Livelock והרעבה (Starvation)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 6.7!"}],"celebration":"יש!! פיצחת את האתגר! ב-Livelock יש פעילות CPU של 100% ללא התקדמות; בהרעבה תהליך נדחק לתחתית התור, ו-Aging מעלה את קדימותו עם הזמן.","challenge":"עברו למצב הרעבה והפעילו Aging עד שהתהליך P_low עוקף ומקבל מעבד.","formula":"מנגנון ליבה — תת-פרק 6.7: נעילה דו-שלבית (2PL), Livelock והרעבה (Starvation)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-נעילה דו-שלבית (2PL), Livelock והרעבה (Starvation).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של נעילה דו-שלבית (2PL), Livelock והרעבה (Starvation) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-Livelock יש פעילות CPU של 100% ללא התקדמות; בהרעבה תהליך נדחק לתחתית התור, ו-Aging מעלה את קדימותו עם הזמן."}],"xp":25},"7.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את מיקום שכבת ה-VMM ואיחוד שרתים (Consolidation). אחדו עד 3 מכונות וירטואליות על שרת פיזי יחיד, ולחצו על כל מכונה כדי לבדוק בידוד תקלות מלא בזמן אמת.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מיקום שכבת ה-VMM ואיחוד שרתים (Consolidation)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.1!"}],"celebration":"יש!! פיצחת את האתגר! שכבת ה-VMM מאפשרת איחוד שרתים לניצולת גבוהה תוך בידוד הרמטי של תקלות ואבטחה בין מכונות אורח.","challenge":"אחדו 3 מכונות וירטואליות והפעילו קריסת קרנל ב-VM1 כדי לוודא ש-VM2 ו-VM3 ממשיכות לרוץ חלק.","formula":"מנגנון ליבה — תת-פרק 7.1: מיקום שכבת ה-VMM ואיחוד שרתים (Consolidation)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-מיקום שכבת ה-VMM ואיחוד שרתים (Consolidation).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מיקום שכבת ה-VMM ואיחוד שרתים (Consolidation) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: שכבת ה-VMM מאפשרת איחוד שרתים לניצולת גבוהה תוך בידוד הרמטי של תקלות ואבטחה בין מכונות אורח."}],"xp":25},"7.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את משפט Popek-Goldberg ו-Trap-and-Emulate. שגרו פקודות מ-Guest OS (Ring 1) ובדקו את תנאי Popek-Goldberg: האם כל פקודה רגישה אכן גורמת למלכודת Trap אל ה-VMM?","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-משפט Popek-Goldberg ו-Trap-and-Emulate?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.2!"}],"celebration":"יש!! פיצחת את האתגר! לפי משפט Popek-Goldberg, ארכיטקטורה ניתנת לווירטואליזציה קלאסית רק אם Sensitive ⊆ Privileged; ב-x86 היו 17 פקודות שהפרו זאת (כמו POPF).","challenge":"שגרו פקודת POPF (רגישה אך לא מיוחסת ב-x86) כדי לחשוף את הכשל השקט.","formula":"Popek-Goldberg Theorem: Sensitive Instructions ⊆ Privileged Instructions","trap":"פקודת POPF ב-x86 רגישה אך אינה מיוחסת ולכן נכשלת בשקט ב-Ring 1 ללא Trap.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של משפט Popek-Goldberg ו-Trap-and-Emulate ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: לפי משפט Popek-Goldberg, ארכיטקטורה ניתנת לווירטואליזציה קלאסית רק אם Sensitive ⊆ Privileged; ב-x86 היו 17 פקודות שהפרו זאת (כמו POPF)."}],"xp":25},"7.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את Type 1 (Bare-Metal) מול Type 2 (Hosted) ו-KVM. צפו במרוץ ביצועים חי של שכבות מעבר בין Type 1, Type 2 ו-Linux KVM והשוו את התקורה.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-Type 1 (Bare-Metal) מול Type 2 (Hosted) ו-KVM?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.3!"}],"celebration":"יש!! פיצחת את האתגר! Type 1 ו-KVM רצים ישירות ב-Ring 0 על החומרה, בעוד Type 2 עובר דרך Host OS ומוסיף תקורה משמעותית.","challenge":"השוו בין שלוש הארכיטקטורות ובחרו Type 1 להשגת תקורה מינימלית.","formula":"מנגנון ליבה — תת-פרק 7.3: Type 1 (Bare-Metal) מול Type 2 (Hosted) ו-KVM","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-Type 1 (Bare-Metal) מול Type 2 (Hosted) ו-KVM.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של Type 1 (Bare-Metal) מול Type 2 (Hosted) ו-KVM ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Type 1 ו-KVM רצים ישירות ב-Ring 0 על החומרה, בעוד Type 2 עובר דרך Host OS ומוסיף תקורה משמעותית."}],"xp":25},"7.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את תרגום בינארי דינמי (BT) מול סיוע חומרה (VT-x). השוו שכתוב קוד דינמי במטמון תרגום (Binary Translation) מול מצבי VMX Non-Root / Root ו-VM Exit בחומרת Intel VT-x.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-תרגום בינארי דינמי (BT) מול סיוע חומרה (VT-x)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.4!"}],"celebration":"יש!! פיצחת את האתגר! Intel VT-x מוסיף מצב Root ו-Non-Root כך שאורח רץ ב-Ring 0 ללא שכתוב קוד ופקודות רגישות מבצעות VM Exit חומרתי.","challenge":"עברו ל-Intel VT-x והפעילו VM Exit כדי לצפות בשמירת המצב ב-VMCS וחזרה ב-VM Entry.","formula":"Intel VT-x: VMX Root (Hypervisor) ↔ VMX Non-Root (Guest) via VMCS","trap":"VT-x מאפשר ל-Guest OS לרוץ ב-Ring 0 משלו (Non-Root) ולבצע VM Exit חומרתי נקי.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של תרגום בינארי דינמי (BT) מול סיוע חומרה (VT-x) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Intel VT-x מוסיף מצב Root ו-Non-Root כך שאורח רץ ב-Ring 0 ללא שכתוב קוד ופקודות רגישות מבצעות VM Exit חומרתי."}],"xp":25},"7.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את פרא-וירטואליזציה (Paravirtualization) ו-Hypercalls. שנו את גודל האצווה (Batch Size) של עדכוני טבלאות דפים וצפו בצניחת מספר ה-Hypercalls הנשלחים ל-Hypervisor.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-פרא-וירטואליזציה (Paravirtualization) ו-Hypercalls?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.5!"}],"celebration":"יש!! פיצחת את האתגר! בפרא-וירטואליזציה האורח מותאם מראש ומאגד פעולות ל-Hypercalls בודדים במקום ליצור מלכודות נפרדות.","challenge":"העלו את גודל האצווה ל-8 ומעלה כדי לחסוך מעל 85% ממעברי ההקשר.","formula":"מנגנון ליבה — תת-פרק 7.5: פרא-וירטואליזציה (Paravirtualization) ו-Hypercalls","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-פרא-וירטואליזציה (Paravirtualization) ו-Hypercalls.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של פרא-וירטואליזציה (Paravirtualization) ו-Hypercalls ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: בפרא-וירטואליזציה האורח מותאם מראש ומאגד פעולות ל-Hypercalls בודדים במקום ליצור מלכודות נפרדות."}],"xp":25},"7.6":{"intro":"היי! אני מעיין — בואו נחקור יחד את וירטואליזציה של זיכרון: EPT 2D Walk, Ballooning ו-KSM. צפו בטיול הדו-ממדי המלא בטבלאות EPT (עד 24 גישות זיכרון בהחטאת TLB!), נפחו את נהג הבלון והפעילו KSM לאיחוד דפים.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-וירטואליזציה של זיכרון: EPT 2D Walk, Ballooning ו-KSM?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.6!"}],"celebration":"יש!! פיצחת את האתגר! בדפדוף דו-ממדי 4-רמות (Guest × Host EPT) החטאת TLB דורשת 4×4 + 4 + 4 = 24 גישות זיכרון; Ballooning ו-KSM חוסכים RAM בין VMs.","challenge":"הריצו החטאת TLB ב-EPT (24 גישות), נפחו את הבלון ל-40%+ והפעילו KSM.","formula":"2D EPT Miss: 4×4 + 4 + 4 = 24 Memory Accesses | GVA → GPA → HPA","trap":"אל תשכחו: בהחטאת TLB ב-EPT דו-ממדי 4-רמות, כל שלב בטבלת האורח דורש 4 גישות EPT!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של וירטואליזציה של זיכרון: EPT 2D Walk, Ballooning ו-KSM ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: בדפדוף דו-ממדי 4-רמות (Guest × Host EPT) החטאת TLB דורשת 4×4 + 4 + 4 = 24 גישות זיכרון; Ballooning ו-KSM חוסכים RAM בין VMs."}],"xp":25},"7.7":{"intro":"היי! אני מעיין — בואו נחקור יחד את וירטואליזציה של קלט/פלט: אמולציה, VirtIO ו-SR-IOV. השוו קצב העברת נתונים (Gbps) ועומס CPU בין אמולציה מלאה, VirtIO עם Ring Buffers, וגישת חומרה ישירה ב-SR-IOV + IOMMU.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-וירטואליזציה של קלט/פלט: אמולציה, VirtIO ו-SR-IOV?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.7!"}],"celebration":"יש!! פיצחת את האתגר! SR-IOV מקצה Virtual Functions מהכרטיס הפיזי ישירות ל-VM, ו-IOMMU מתרגם כתובות DMA להגנת זיכרון המארח.","challenge":"הפעילו SR-IOV + IOMMU להשגת 38.5 Gbps בעומס מעבד מזערי.","formula":"מנגנון ליבה — תת-פרק 7.7: וירטואליזציה של קלט/פלט: אמולציה, VirtIO ו-SR-IOV","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-וירטואליזציה של קלט/פלט: אמולציה, VirtIO ו-SR-IOV.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של וירטואליזציה של קלט/פלט: אמולציה, VirtIO ו-SR-IOV ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: SR-IOV מקצה Virtual Functions מהכרטיס הפיזי ישירות ל-VM, ו-IOMMU מתרגם כתובות DMA להגנת זיכרון המארח."}],"xp":25},"7.8":{"intro":"היי! אני מעיין — בואו נחקור יחד את Lock Holder Preemption ותזמון Co-Scheduling. ראו את בזבוז הסיבובים של vCPU1 כש-vCPU0 האוחז במנעול מופקע, ופתרו את הבעיה עם Co-Scheduling.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-Lock Holder Preemption ותזמון Co-Scheduling?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.8!"}],"celebration":"יש!! פיצחת את האתגר! Co-Scheduling מריץ יחד את כל המעבדים הווירטואליים של אותה VM ומונע מ-vCPU אחד לסובב Spinlock בזמן שבעל המנעול ישן.","challenge":"הפעילו Co-Scheduling כדי להריץ את שני ה-vCPUs במקביל ולשחרר את המנעול מיד.","formula":"מנגנון ליבה — תת-פרק 7.8: Lock Holder Preemption ותזמון Co-Scheduling","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-Lock Holder Preemption ותזמון Co-Scheduling.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של Lock Holder Preemption ותזמון Co-Scheduling ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Co-Scheduling מריץ יחד את כל המעבדים הווירטואליים של אותה VM ומונע מ-vCPU אחד לסובב Spinlock בזמן שבעל המנעול ישן."}],"xp":25},"7.9":{"intro":"היי! אני מעיין — בואו נחקור יחד את הגירה חיה בענן (Pre-Copy Live Migration). צפו ב-32 דפי RAM מועתקים משרת A לשרת B בזמן שה-VM ממשיכה לרוץ! בכל סבב מעתיקים רק דפים מלוכלכים (Dirty Pages) עד ל-Stop-and-Copy קצרצר.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-הגירה חיה בענן (Pre-Copy Live Migration)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.9!"}],"celebration":"יש!! פיצחת את האתגר! Pre-Copy Live Migration משלב העתקה איטרטיבית של Dirty Pages כדי לצמצם את ה-Downtime הסופי למילישניות בודדות.","challenge":"השלימו את 3 סבבי ההעתקה עד שזמן ההשבתה יורד מתחת ל-20ms.","formula":"Pre-Copy Live Migration: Iterative Dirty Pages → Short Stop-and-Copy","trap":"אם קצב לכלוך הדפים (W) גבוה מקצב הרשת (R), נדרש מעבר יזום ל-Stop-and-Copy.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של הגירה חיה בענן (Pre-Copy Live Migration) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Pre-Copy Live Migration משלב העתקה איטרטיבית של Dirty Pages כדי לצמצם את ה-Downtime הסופי למילישניות בודדות."}],"xp":25},"7.10":{"intro":"היי! אני מעיין — בואו נחקור יחד את קונטיינרים (Containers) מול מכונות וירטואליות (VM). השוו בזמן אמת צריכת RAM וזמן עלייה בין מכונות וירטואליות (קרנל לכל VM) לבין קונטיינרים החולקים קרנל אחד.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-קונטיינרים (Containers) מול מכונות וירטואליות (VM)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 7.10!"}],"celebration":"יש!! פיצחת את האתגר! קונטיינרים משתמשים ב-Namespaces, cgroups ו-OverlayFS מעל קרנל מארח משותף ולכן קלים ומהירים בהרבה מ-VMs.","challenge":"עברו לקונטיינרים והריצו 4 מופעים כדי לראות חיסכון אדיר ב-RAM ועלייה תוך 0.4 שניות.","formula":"מנגנון ליבה — תת-פרק 7.10: קונטיינרים (Containers) מול מכונות וירטואליות (VM)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-קונטיינרים (Containers) מול מכונות וירטואליות (VM).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של קונטיינרים (Containers) מול מכונות וירטואליות (VM) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: קונטיינרים משתמשים ב-Namespaces, cgroups ו-OverlayFS מעל קרנל מארח משותף ולכן קלים ומהירים בהרבה מ-VMs."}],"xp":25},"8.1.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את חומרת ריבוי ליבות ופרוטוקול קוהרנטיות MESI. לחצו על כל ליבה (או על הכפתורים) כדי לבצע Read/Write ולראות הודעות BusRd / Invalidate טסות על אפיק הסנופינג!","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-חומרת ריבוי ליבות ופרוטוקול קוהרנטיות MESI?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 8.1.1!"}],"celebration":"יש!! פיצחת את האתגר! בפרוטוקול MESI כתיבה בליבה אחת מעבירה אותה למצב Modified (M) ומשדרת Invalidate על האפיק לכל שאר הליבות.","challenge":"גרמו ל-Core 0 לקרוא (E), ל-Core 1 לקרוא (S), ואז ל-Core 2 לכתוב (M) כדי לבטל את שאר הליבות (I).","formula":"MESI States: Modified (M), Exclusive (E), Shared (S), Invalid (I)","trap":"במעבר מ-E ל-M אין צורך לשדר Invalidate על האפיק כי לליבה יש עותק בלעדי!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של חומרת ריבוי ליבות ופרוטוקול קוהרנטיות MESI ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: בפרוטוקול MESI כתיבה בליבה אחת מעבירה אותה למצב Modified (M) ומשדרת Invalidate על האפיק לכל שאר הליבות."}],"xp":25},"8.1.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את מערכות הפעלה מרובות מעבדים: Master-Slave מול SMP. שנו את מספר הליבות והשוו בזמן אמת איך Master-Slave נחנק בצוואר בקבוק לעומת SMP עם מנעולים עדינים.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מערכות הפעלה מרובות מעבדים: Master-Slave מול SMP?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 8.1.2!"}],"celebration":"יש!! פיצחת את האתגר! ב-Master-Slave ליבה יחידה מטפלת בכל קריאות המערכת ויוצרת צוואר בקבוק; ב-SMP כל ליבה מריצה את הקרנל במקביל.","challenge":"עברו ל-SMP עם 8 ליבות כדי לשחרר את צוואר הבקבוק ולהשיג האצה של מעל 7×.","formula":"מנגנון ליבה — תת-פרק 8.1.2: מערכות הפעלה מרובות מעבדים: Master-Slave מול SMP","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-מערכות הפעלה מרובות מעבדים: Master-Slave מול SMP.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מערכות הפעלה מרובות מעבדים: Master-Slave מול SMP ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-Master-Slave ליבה יחידה מטפלת בכל קריאות המערכת ויוצרת צוואר בקבוק; ב-SMP כל ליבה מריצה את הקרנל במקביל."}],"xp":25},"8.1.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את שיתוף כוזב (False Sharing), ריפוד 64B וגרף ביצועים חי. שני תהליכונים מעדכנים מונים נפרדים שיושבים באותה שורת מטמון של 64 בתים. צפו בגרף התפוקה החי בזמן אמת כשהופכים את המבנה למרופד!","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-שיתוף כוזב (False Sharing), ריפוד 64B וגרף ביצועים חי?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 8.1.3!"}],"celebration":"יש!! פיצחת את האתגר! False Sharing מתרחש כשתהליכונים בליבות שונות כותבים למשתנים נפרדים באותה שורת מטמון (64B), וריפוד מפריד אותם לשורות נפרדות.","challenge":"הוסיפו ריפוד 64B (Padding) וראו את גרף התפוקה קופץ פי 8 בזמן אמת.","formula":"False Sharing: 2 Threads in same 64B Cache Line → Fix: alignas(64) / Padding","trap":"False Sharing אינו שגיאת סנכרון לוגית — התוצאה נכונה אך הביצועים צונחים בסדר גודל!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של שיתוף כוזב (False Sharing), ריפוד 64B וגרף ביצועים חי ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: False Sharing מתרחש כשתהליכונים בליבות שונות כותבים למשתנים נפרדים באותה שורת מטמון (64B), וריפוד מפריד אותם לשורות נפרדות."}],"xp":25},"8.1.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את תזמון מרובה מעבדים: Gang Scheduling ו-Cache Affinity. צפו בקרן הזמן העוברת על 4 חריצי הזמן והשוו תזמון אקראי מול Gang Scheduling שבו כל תהליכוני הצוות רצים יחד.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-תזמון מרובה מעבדים: Gang Scheduling ו-Cache Affinity?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 8.1.4!"}],"celebration":"יש!! פיצחת את האתגר! Gang Scheduling מתזמן במקביל קבוצת תהליכונים משתפי-פעולה ומונע המתנה הדדית יקרה להודעות.","challenge":"הפעילו Gang Scheduling לסנכרון מלא של הצוות והעלאת הניצולת ל-95%.","formula":"Gang Scheduling: Schedule cooperating threads simultaneously across cores","trap":"ללא Gang Scheduling, תהליכון שולח הודעה עלול להמתין חריץ זמן שלם עד שהנמען ירוץ.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של תזמון מרובה מעבדים: Gang Scheduling ו-Cache Affinity ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Gang Scheduling מתזמן במקביל קבוצת תהליכונים משתפי-פעולה ומונע המתנה הדדית יקרה להודעות."}],"xp":25},"8.1.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את סוגיות קצה בחומרה: Store Buffers ו-Memory Barrier. צפו בשיבוש סדר כתיבות עקב Store Buffer בין שתי ליבות, והוסיפו מחסום זיכרון (mfence) לאכיפת הסדר הנכון.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-סוגיות קצה בחומרה: Store Buffers ו-Memory Barrier?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 8.1.5!"}],"celebration":"יש!! פיצחת את האתגר! מחסום זיכרון (Memory Barrier / mfence) מאלץ את המעבד לרוקן את ה-Store Buffer לפני ביצוע הוראות עוקבות.","challenge":"הוסיפו מחסום זיכרון mfence כדי ש-Core 1 יקרא תמיד data = 99.","formula":"מנגנון ליבה — תת-פרק 8.1.5: סוגיות קצה בחומרה: Store Buffers ו-Memory Barrier","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-סוגיות קצה בחומרה: Store Buffers ו-Memory Barrier.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של סוגיות קצה בחומרה: Store Buffers ו-Memory Barrier ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: מחסום זיכרון (Memory Barrier / mfence) מאלץ את המעבד לרוקן את ה-Store Buffer לפני ביצוע הוראות עוקבות."}],"xp":25},"9.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את עקרונות הגנה ואבטחה: POLA וצמצום ה-TCB. שנו את רמת ההרשאות של אפליקציית עורך הטקסט ואכפו את עקרון ההרשאה המינימלית (POLA) כדי לבלום תוקף המנסה לקרוא את /etc/shadow.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-עקרונות הגנה ואבטחה: POLA וצמצום ה-TCB?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 9.2!"}],"celebration":"יש!! פיצחת את האתגר! עקרון ההרשאה המינימלית (POLA) מעניק לכל תהליך רק את המשאבים הנדרשים לתפקידו ומונע הסלמת הרשאות.","challenge":"אכפו POLA כדי לבלום את בקשת הקריאה ל-/etc/shadow ולצמצם את שטח התקיפה.","formula":"מנגנון ליבה — תת-פרק 9.2: עקרונות הגנה ואבטחה: POLA וצמצום ה-TCB","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-עקרונות הגנה ואבטחה: POLA וצמצום ה-TCB.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של עקרונות הגנה ואבטחה: POLA וצמצום ה-TCB ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: עקרון ההרשאה המינימלית (POLA) מעניק לכל תהליך רק את המשאבים הנדרשים לתפקידו ומונע הסלמת הרשאות."}],"xp":25},"9.2.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את תחומי הגנה (Protection Domains) ומטריצת הגישה. לחצו ישירות על שורות התחומים במטריצת הגישה (או על הכפתורים) כדי לעבור מ-Domain 1 ל-Domain 2 דרך זכות enter / SETUID.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-תחומי הגנה (Protection Domains) ומטריצת הגישה?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 9.2.1!"}],"celebration":"יש!! פיצחת את האתגר! מטריצת הגישה מגדירה שורות כתחומים ועמודות כאובייקטים; החלפת תחום מתבצעת רק כאשר קיימת הרשאת enter (כמו ביט SETUID).","challenge":"עברו מ-Domain 1 ל-Domain 2 דרך זכות enter כדי לקבל הרשאת r,w ל-File B.","formula":"Access Matrix: Rows = Protection Domains, Columns = Objects | enter right","trap":"ביט SETUID הוא מימוש מעשי של מעבר תחום (Domain Switch) דרך זכות enter.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של תחומי הגנה (Protection Domains) ומטריצת הגישה ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: מטריצת הגישה מגדירה שורות כתחומים ועמודות כאובייקטים; החלפת תחום מתבצעת רק כאשר קיימת הרשאת enter (כמו ביט SETUID)."}],"xp":25},"9.2.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את רשימות בקרת גישה (Access Control Lists — ACL). כל קובץ שומר עמודה ממטריצת הגישה. שללו מ-Bob את הרשאת הכתיבה ושגרו ניסיון כתיבה כדי לראות שלילה מיידית (Instant Revocation).","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-רשימות בקרת גישה (Access Control Lists — ACL)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 9.2.2!"}],"celebration":"יש!! פיצחת את האתגר! רשימת ACL מאוחסנת לצד הקובץ (עמודה במטריצה), ולכן שלילת הרשאה (Revocation) ממשתמש מתבצעת במקום אחד ובאופן מיידי.","challenge":"בטלו ל-Bob את הרשאת w ב-ACL ובדקו שניסיון הכתיבה שלו נדחה.","formula":"ACL = Column of Access Matrix stored with Object → Fast Revocation","trap":"היתרון המובהק של ACL על פני Capabilities הוא שלילת הרשאה מיידית במקום אחד.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של רשימות בקרת גישה (Access Control Lists — ACL) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: רשימת ACL מאוחסנת לצד הקובץ (עמודה במטריצה), ולכן שלילת הרשאה (Revocation) ממשתמש מתבצעת במקום אחד ובאופן מיידי."}],"xp":25},"9.2.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את רשימות יכולות (Capabilities) ומניעת Confused Deputy. ראו כיצד מתקפת Confused Deputy מנצלת הרשאות סביבתיות של הקומפיילר, ואיך הצמדת כרטיס Capability מפורש לבקשה מונעת אותה.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-רשימות יכולות (Capabilities) ומניעת Confused Deputy?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 9.2.3!"}],"celebration":"יש!! פיצחת את האתגר! Capabilities שומרים שורה ממטריצת הגישה אצל התהליך ומונעים Confused Deputy כי ההרשאה והאובייקט מוצמדים יחד בכרטיס אחד.","challenge":"עברו להעברת Capability מפורש כדי להגן על קובץ החיובים BILL.","formula":"Capabilities = Row of Access Matrix stored with Subject → Prevents Confused Deputy","trap":"החיסרון המרכזי של Capabilities הוא קושי בשלילת הרשאה (Revocation) שכבר הופצה.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של רשימות יכולות (Capabilities) ומניעת Confused Deputy ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Capabilities שומרים שורה ממטריצת הגישה אצל התהליך ומונעים Confused Deputy כי ההרשאה והאובייקט מוצמדים יחד בכרטיס אחד."}],"xp":25},"10.1":{"intro":"היי! אני מעיין — בואו נחקור יחד את לינוקס: קרנל מונוליטי-מודולרי (LKM — insmod/rmmod). טענו והסירו מודולי קרנל (usb_driver, ext4_fs) ישירות לתוך Ring 0 בזמן ריצה ללא אתחול!","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-לינוקס: קרנל מונוליטי-מודולרי (LKM — insmod/rmmod)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 10.1!"}],"celebration":"יש!! פיצחת את האתגר! לינוקס היא ארכיטקטורה מונוליטית התומכת ב-Loadable Kernel Modules (LKM), המשלבת מהירות של מרחב כתובות אחיד עם גמישות.","challenge":"טענו את שני המודולים (usb_driver ו-ext4_fs) אל הקרנל ללא אתחול.","formula":"מנגנון ליבה — תת-פרק 10.1: לינוקס: קרנל מונוליטי-מודולרי (LKM — insmod/rmmod)","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-לינוקס: קרנל מונוליטי-מודולרי (LKM — insmod/rmmod).","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של לינוקס: קרנל מונוליטי-מודולרי (LKM — insmod/rmmod) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: לינוקס היא ארכיטקטורה מונוליטית התומכת ב-Loadable Kernel Modules (LKM), המשלבת מהירות של מרחב כתובות אחיד עם גמישות."}],"xp":25},"10.2":{"intro":"היי! אני מעיין — בואו נחקור יחד את שורת הפקודה: צינורות (Pipes) והפניית קלט/פלט. שגרו זרם שורות דרך צינור לינוקס (cat | grep \"ERR\" | wc -l) וראו כיצד stdout של תהליך אחד זורם ישירות ל-stdin של הבא דרך הקרנל.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-שורת הפקודה: צינורות (Pipes) והפניית קלט/פלט?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 10.2!"}],"celebration":"יש!! פיצחת את האתגר! צינור (Pipe) מחבר fd 1 (stdout) ל-fd 0 (stdin) דרך חוצץ בזיכרון הקרנל ללא יצירת קבצים זמניים בדיסק.","challenge":"הריצו את כל 3 שלבי הצינור עד לקבלת ספירת השגיאות הסופית (2).","formula":"מנגנון ליבה — תת-פרק 10.2: שורת הפקודה: צינורות (Pipes) והפניית קלט/פלט","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-שורת הפקודה: צינורות (Pipes) והפניית קלט/פלט.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של שורת הפקודה: צינורות (Pipes) והפניית קלט/פלט ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: צינור (Pipe) מחבר fd 1 (stdout) ל-fd 0 (stdin) דרך חוצץ בזיכרון הקרנל ללא יצירת קבצים זמניים בדיסק."}],"xp":25},"10.3":{"intro":"היי! אני מעיין — בואו נחקור יחד את ארכיטקטורת xv6 ומעברי מצבים (proc[] ו-swtch). עקבו אחר מחזור חיי תהליך בטבלת proc[] של xv6 וצפו בהחלפת אוגרי callee-saved בפונקציה swtch().","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-ארכיטקטורת xv6 ומעברי מצבים (proc[] ו-swtch)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 10.3!"}],"celebration":"יש!! פיצחת את האתגר! ב-xv6 כל החלפת הקשר עוברת דרך תהליכון ה-scheduler() של הליבה בעזרת swtch() השומרת את %ebx, %ebp, %esi, %edi ו-%eip.","challenge":"השלימו מחזור חיים מלא עד ZOMBIE ואספו את התהליך חזרה ל-UNUSED באמצעות wait().","formula":"xv6 struct context { edi, esi, ebx, ebp, eip } | swtch(&c->scheduler, p->context)","trap":"ב-xv6 תהליך אף פעם לא קופץ ישירות לתהליך אחר — תמיד עוברים דרך תהליכון ה-scheduler!","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של ארכיטקטורת xv6 ומעברי מצבים (proc[] ו-swtch) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: ב-xv6 כל החלפת הקשר עוברת דרך תהליכון ה-scheduler() של הליבה בעזרת swtch() השומרת את %ebx, %ebp, %esi, %edi ו-%eip."}],"xp":25},"10.4":{"intro":"היי! אני מעיין — בואו נחקור יחד את מסלול קריאת מערכת ב-xv6 (ממ\"ן 11 — הוספת ps). עקבו אחר קריאת המערכת cps() מהמעטפת ב-user/ps.c דרך INT $64 ב-usys.S, טבלת syscalls[] ונעילת ptable.lock.","introPose":"eureka","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-מסלול קריאת מערכת ב-xv6 (ממ\"ן 11 — הוספת ps)?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 10.4!"}],"celebration":"יש!! פיצחת את האתגר! הוספת קריאת מערכת ב-xv6 מחייבת עדכון syscall.h, usys.S, user.h, syscall.c ומימוש ב-proc.c עם acquire(&ptable.lock).","challenge":"עברו את כל 5 התחנות עד לחזרה ב-iret עם פלט טבלת התהליכים.","formula":"xv6 Syscall: user → usys.S (INT 64) → trap.c → syscall.c → proc.c","trap":"בסריקת ptable ב-xv6 חובה לבצע acquire(&ptable.lock) לפני ו-release אחרי למניעת מרוץ.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של מסלול קריאת מערכת ב-xv6 (ממ\"ן 11 — הוספת ps) ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: הוספת קריאת מערכת ב-xv6 מחייבת עדכון syscall.h, usys.S, user.h, syscall.c ומימוש ב-proc.c עם acquire(&ptable.lock)."}],"xp":25},"10.5":{"intro":"היי! אני מעיין — בואו נחקור יחד את ממ\"ן 12 ב-xv6: עולם הבועות ו-PID Namespaces. צרו תהליכים בשתי בועות מבודדות וראו כיצד לכל בועה יש PID 1 פרטי משלה בעוד הקרנל שומר Global PIDs ייחודיים.","introPose":"surprised_wow","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-ממ\"ן 12 ב-xv6: עולם הבועות ו-PID Namespaces?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 10.5!"}],"celebration":"יש!! פיצחת את האתגר! PID Namespace ממפה מרחב מזהים פרטי לכל קונטיינר כך שהתהליך הראשון בכל בועה הוא init (PID 1) המקומי.","challenge":"צרו תהליך חדש בבועה B כדי לראות שני תהליכים שונים בעלי Local PID 1.","formula":"PID Namespace: Local PID 1 per container ↔ Unique Global Host PID","trap":"תהליך PID 1 בתוך בועה אחראי לאיסוף תהליכי זומבי יתומים בתוך הבועה שלו.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של ממ\"ן 12 ב-xv6: עולם הבועות ו-PID Namespaces ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: PID Namespace ממפה מרחב מזהים פרטי לכל קונטיינר כך שהתהליך הראשון בכל בועה הוא init (PID 1) המקומי."}],"xp":25},"10.6":{"intro":"היי! אני מעיין — בואו נחקור יחד את ממ\"ן 13 ב-xv6: Mount Namespace ובידוד מערכת קבצים. הפעילו Mount Namespace Isolation כדי להעניק לקונטיינר עץ שורש (/) פרטי ולהסתיר את קבצי המארח.","introPose":"thinking","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-ממ\"ן 13 ב-xv6: Mount Namespace ובידוד מערכת קבצים?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 10.6!"}],"celebration":"יש!! פיצחת את האתגר! Mount Namespace יוצר לכל קונטיינר תצוגת עץ ספריות ושורש (/) עצמאית ומבודדת ממערכת הקבצים של המארח.","challenge":"הפעילו Mount Namespace כדי לחסום גישה ל-/etc/host_secret מתוך הקונטיינר.","formula":"מנגנון ליבה — תת-פרק 10.6: ממ\"ן 13 ב-xv6: Mount Namespace ובידוד מערכת קבצים","trap":"שימו לב במבחן למקרי הקצה ולשינוי המדדים בזמן אמת ב-ממ\"ן 13 ב-xv6: Mount Namespace ובידוד מערכת קבצים.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של ממ\"ן 13 ב-xv6: Mount Namespace ובידוד מערכת קבצים ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Mount Namespace יוצר לכל קונטיינר תצוגת עץ ספריות ושורש (/) עצמאית ומבודדת ממערכת הקבצים של המארח."}],"xp":25},"10.7":{"intro":"היי! אני מעיין — בואו נחקור יחד את Docker במציאות: cgroups ו-OverlayFS Copy-Up. הגבילו את תקרת המעבד ב-cgroups ובצעו כתיבה לקובץ מתוך Image לקריאה בלבד כדי לצפות ב-Copy-Up אל שכבת upperdir.","introPose":"point_excited","reactions":[{"pose":"surprised_wow","textHe":"וואו! שמת לב איך שינוי הפרמטר שינה מיד את המדדים ב-Docker במציאות: cgroups ו-OverlayFS Copy-Up?"},{"pose":"eureka","textHe":"איזה ניסוי מגניב! ככה בדיוק הקרנל פועל מאחורי הקלעים."},{"pose":"thinking","textHe":"מעניין! מה יקרה אם תנסה עכשיו לשנות פרמטר נוסף ולבדוק את מקרה הקצה?"},{"pose":"point_excited","textHe":"אתה ממש קרוב להשלים את האתגר של תת-פרק 10.7!"}],"celebration":"יש!! פיצחת את האתגר! Docker מאחד Namespaces לבידוד, cgroups להגבלת CPU/RAM, ו-OverlayFS לשיתוף שכבות Image לקריאה בלבד עם Copy-on-Write.","challenge":"הגבילו cgroup CPU ל-30% ומטה ובצעו כתיבה ל-config.yml להפעלת OverlayFS Copy-Up.","formula":"Docker = Namespaces (Isolation) + cgroups (Quotas) + OverlayFS (COW Layers)","trap":"ב-OverlayFS שכבות ה-Image (lowerdir) הן Read-Only; כל כתיבה מפעילה Copy-Up ל-upperdir.","tour":[{"step":1,"pose":"point_excited","textHe":"שלב 1 — הכירו את המצב ההתחלתי של Docker במציאות: cgroups ו-OverlayFS Copy-Up ושימו לב למדדים מתחת לקנבס."},{"step":2,"pose":"surprised_wow","textHe":"שלב 2 — שנו עכשיו פרמטר או לחצו על פקודת המערכת ובדקו איך הגרפיקה והמדדים מגיבים בזמן אמת!"},{"step":3,"pose":"eureka","textHe":"שלב 3 — התובנה המרכזית למבחן: Docker מאחד Namespaces לבידוד, cgroups להגבלת CPU/RAM, ו-OverlayFS לשיתוף שכבות Image לקריאה בלבד עם Copy-on-Write."}],"xp":25}};

  function getEventBus() {
    if (!OpenU.EventBus) {
      const listeners = {};
      OpenU.EventBus = {
        on(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); return () => { listeners[ev] = (listeners[ev] || []).filter(f => f !== fn); }; },
        emit(ev, payload) { (listeners[ev] || []).forEach(fn => { try { fn(payload); } catch (_) {} }); }
      };
    }
    return OpenU.EventBus;
  }

  function resolveMaayanAvatar(pose) {
    const p = pose || 'point_excited';
    try {
      if (OpenU.Wave8 && OpenU.Wave8.NanoBananaCastStudio && typeof OpenU.Wave8.NanoBananaCastStudio.getPoseUri === 'function') {
        const u = OpenU.Wave8.NanoBananaCastStudio.getPoseUri('maayan', p);
        if (u) return u;
      }
    } catch (_) {}
    return MAAYAN_POSES[p] || MAAYAN_POSES.point_excited;
  }

  function isoBiDi(str) {
    return String(str || '').replace(/([A-Za-z][A-Za-z0-9_\-\.\/: ]{0,32}[A-Za-z0-9])/g, function (m) {
      return '<span dir="ltr" style="unicode-bidi:isolate;">' + m.trim() + '</span>';
    });
  }

  function createSimHost(containerEl, def, options) {
    ensureStyles();
    const opts = options || {};
    containerEl.innerHTML = '';

    const guide = MAAYAN_GUIDES_INLINE[def.id] || {
      intro: 'היי! אני מעיין — בואו נחקור יחד את הסימולציה.',
      introPose: 'point_excited',
      reactions: [{ pose: 'surprised_wow', textHe: 'מגניב! שמת לב איך המדדים מגיבים בזמן אמת?' }],
      celebration: def.keyInsightHe || 'כל הכבוד!',
      challenge: def.challengePromptHe || '',
      formula: def.titleHe || '',
      trap: def.keyInsightHe || '',
      tour: [],
      xp: 25
    };

    const root = document.createElement('div');
    root.className = 'ng7-lab-root';
    root.setAttribute('data-sim-id', def.id);
    root.setAttribute('dir', 'rtl');

    // 1. Briefing Header
    const briefing = document.createElement('div');
    briefing.className = 'ng7-briefing';
    briefing.innerHTML =
      '<div class="ng7-briefing-title"><span>' + isoBiDi(def.titleHe) + '</span><span style="font-size:11.5px;color:#475569;font-weight:800;">תת-פרק ' + def.id + '</span></div>' +
      '<div>' + isoBiDi(def.shortBriefingHe) + '</div>';
    root.appendChild(briefing);

    // 2. Maayan Live Multi-Pose Companion Bar (6 Consistent Nano-Banana Expressions!)
    const maayanBar = document.createElement('div');
    maayanBar.className = 'w8-maayan-bar';
    const maayanImg = document.createElement('img');
    maayanImg.className = 'w8-maayan-avatar';
    maayanImg.src = resolveMaayanAvatar(guide.introPose);
    maayanImg.alt = 'מעיין';
    const maayanBody = document.createElement('div');
    maayanBody.style.flex = '1';
    maayanBody.innerHTML = '<div class="w8-maayan-name">מעיין</div><div class="w8-maayan-text"></div>';
    const maayanTextEl = maayanBody.querySelector('.w8-maayan-text');
    maayanTextEl.innerHTML = isoBiDi(guide.intro);
    maayanBar.appendChild(maayanImg);
    maayanBar.appendChild(maayanBody);
    root.appendChild(maayanBar);

    let reactionIdx = 0;
    let popTimer = 0;
    let tourTimer = 0;
    function maayanReact(customText, pose) {
      const fallback = guide.reactions[reactionIdx % guide.reactions.length] || { pose: 'surprised_wow', textHe: 'יפה!' };
      const txt = customText || fallback.textHe;
      const chosenPose = pose || fallback.pose || 'point_excited';
      reactionIdx++;
      maayanTextEl.innerHTML = isoBiDi(txt);
      maayanImg.src = resolveMaayanAvatar(chosenPose);
      maayanImg.classList.remove('pop');
      void maayanImg.offsetWidth;
      maayanImg.classList.add('pop');
      if (popTimer) global.clearTimeout(popTimer);
      popTimer = global.setTimeout(() => maayanImg.classList.remove('pop'), 380);
      getEventBus().emit('character:speak', { character: 'maayan', simId: def.id, text: txt, pose: chosenPose });
    }

    // 3. Crisp White Canvas Wrap (CSS-only white surface)
    const wrap = document.createElement('div');
    wrap.className = 'ng7-canvas-wrap';
    const canvas = document.createElement('canvas');
    canvas.className = 'ng7-canvas';
    canvas.width = def.width || 620;
    canvas.height = def.height || 340;
    wrap.appendChild(canvas);
    root.appendChild(wrap);

    // 4. Studio Playback + Guided Tour + X-Ray Inspector Toolbar
    const toolbar = document.createElement('div');
    toolbar.className = 'w8-sim-toolbar';
    let paused = false;
    let speedMul = 1.0;

    const pauseBtn = document.createElement('button');
    pauseBtn.type = 'button'; pauseBtn.className = 'w8-tool-pill'; pauseBtn.textContent = '⏸ השהה';
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.textContent = paused ? '▶ המשך' : '⏸ השהה';
      pauseBtn.classList.toggle('active', paused);
    });

    const speedWrap = document.createElement('div');
    speedWrap.style.cssText = 'display:flex;gap:4px;align-items:center;';
    [0.5, 1, 1.5].forEach((sp) => {
      const sb = document.createElement('button');
      sb.type = 'button'; sb.className = 'w8-tool-pill' + (sp === 1 ? ' active' : ''); sb.textContent = sp + '×';
      sb.addEventListener('click', () => {
        speedMul = sp;
        Array.from(speedWrap.children).forEach(c => c.classList.remove('active'));
        sb.classList.add('active');
      });
      speedWrap.appendChild(sb);
    });

    const tourBtn = document.createElement('button');
    tourBtn.type = 'button'; tourBtn.className = 'w8-tool-pill'; tourBtn.textContent = '🧭 סיור עם מעיין';
    let tourStepIdx = 0;
    tourBtn.addEventListener('click', () => {
      const steps = guide.tour || [];
      if (!steps.length) return;
      const st = steps[tourStepIdx % steps.length];
      tourStepIdx++;
      maayanReact(st.textHe, st.pose);
      tourBtn.textContent = '🧭 צעד ' + (((tourStepIdx - 1) % steps.length) + 1) + '/' + steps.length;
    });

    const xrayBtn = document.createElement('button');
    xrayBtn.type = 'button'; xrayBtn.className = 'w8-tool-pill'; xrayBtn.textContent = '🔍 מבט רנטגן';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button'; resetBtn.className = 'w8-tool-pill'; resetBtn.textContent = '↺ אפס';

    toolbar.appendChild(pauseBtn);
    toolbar.appendChild(speedWrap);
    toolbar.appendChild(tourBtn);
    toolbar.appendChild(xrayBtn);
    toolbar.appendChild(resetBtn);
    root.appendChild(toolbar);

    // X-Ray Inspector Panel (Formulas, Kernel Structs & Exam Trap)
    const xrayPanel = document.createElement('div');
    xrayPanel.className = 'w8-xray-panel';
    xrayPanel.innerHTML =
      '<div style="font-weight:900;color:#1e293b;">🔍 מבט רנטגן — נוסחה ומבנה בקרנל:</div>' +
      '<div class="w8-xray-formula">' + guide.formula + '</div>' +
      '<div class="w8-xray-trap">⚠️ דגש למבחן: ' + isoBiDi(guide.trap) + '</div>';
    root.appendChild(xrayPanel);

    xrayBtn.addEventListener('click', () => {
      const open = xrayPanel.classList.toggle('open');
      xrayBtn.classList.toggle('active', open);
      if (open) maayanReact('פתחתי לך את מבט הרנטגן — כאן רואים את הנוסחה המדויקת ואת המוקש הנפוץ במבחן!', 'eureka');
    });

    // 5. Controls, Telemetry & Maayan 10-Second Mini-Challenge
    const controls = document.createElement('div');
    controls.className = 'ng7-controls';
    root.appendChild(controls);

    const telemetry = document.createElement('div');
    telemetry.className = 'ng7-telemetry';
    root.appendChild(telemetry);

    const challengeBox = document.createElement('div');
    challengeBox.className = 'ng7-challenge';
    challengeBox.innerHTML = '<span style="font-size:16px;line-height:1.2;">🎯</span><div><strong>אתגר מעיין (+25 XP):</strong> ' + isoBiDi(def.challengePromptHe) + '</div>';
    root.appendChild(challengeBox);

    containerEl.appendChild(root);

    let solved = false;
    const particles = createParticles();
    let rafId = 0;
    let running = true;
    let lastTs = 0;
    const cleanups = [];

    function markSolved(customMsg) {
      if (solved) return;
      solved = true;
      challengeBox.classList.add('solved');
      challengeBox.innerHTML =
        '<span style="font-size:17px;line-height:1.2;">🏆</span><div><strong>הצלחתם! (+25 XP)</strong> ' +
        isoBiDi(customMsg || def.keyInsightHe) + '</div>';
      maayanReact(guide.celebration, 'celebrate');
      particles.burst(canvas.width * 0.5, canvas.height * 0.35, PALETTE.emerald, 26);
      playChime('success');
      getEventBus().emit('xp:gained', { source: 'maayan_sim_challenge', simId: def.id, amount: guide.xp || 25 });
      if (typeof opts.onChallengeSolved === 'function') {
        try { opts.onChallengeSolved(def.id, guide.xp || 25); } catch (_) {}
      }
    }

    function setTelemetry(items) {
      telemetry.innerHTML = items.map(function (it) {
        return '<div class="ng7-metric"><div class="ng7-metric-val" style="color:' + (it.color || '#0284c7') + ' !important;">' + it.val + '</div><div class="ng7-metric-lbl">' + isoBiDi(it.label) + '</div></div>';
      }).join('');
    }

    function addButton(label, cls, onClick) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ng7-btn ' + (cls || 'ng7-btn-blue');
      btn.innerHTML = isoBiDi(label);
      btn.addEventListener('click', function () {
        playChime('click');
        onClick(btn);
        if (!solved && def.chapter <= 5) maayanReact();
      });
      controls.appendChild(btn);
      return btn;
    }

    function addSlider(label, min, max, val, step, onInput) {
      const row = document.createElement('label');
      row.className = 'ng7-slider-row';
      const span = document.createElement('span');
      span.innerHTML = isoBiDi(label);
      const inp = document.createElement('input');
      inp.type = 'range'; inp.min = String(min); inp.max = String(max); inp.value = String(val); inp.step = String(step || 1);
      const valSpan = document.createElement('span');
      valSpan.style.cssText = 'font-family:monospace;direction:ltr;unicode-bidi:isolate;min-width:34px;text-align:center;color:#0284c7;';
      valSpan.textContent = String(val);
      let reactThrottle = 0;
      inp.addEventListener('input', function () {
        valSpan.textContent = inp.value;
        onInput(Number(inp.value), valSpan);
        const now = Date.now();
        if (!solved && def.chapter <= 5 && now - reactThrottle > 850) {
          reactThrottle = now;
          maayanReact();
        }
      });
      row.appendChild(span); row.appendChild(inp); row.appendChild(valSpan);
      controls.appendChild(row);
      return { row, input: inp, valSpan };
    }

    const ctx = canvas.getContext('2d');
    const api = {
      canvas, ctx, W: canvas.width, H: canvas.height, controls, particles,
      markSolved, setTelemetry, addButton, addSlider, playChime, maayanReact,
      onCleanup(fn) { cleanups.push(fn); }
    };

    const simInstance = def.setup(api, opts) || {};

    let simTime = 0;
    function loop(ts) {
      if (!running) return;
      if (!lastTs) lastTs = ts;
      const rawDt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      const dt = paused ? 0 : rawDt * speedMul;
      simTime += dt;
      try {
        if (simInstance.draw) simInstance.draw(ctx, dt, simTime);
        particles.updateAndDraw(ctx, dt);
      } catch (_) {}
      rafId = global.requestAnimationFrame(loop);
    }
    rafId = global.requestAnimationFrame(loop);

    const handle = {
      id: def.id, container: containerEl, canvas,
      destroy() {
        running = false;
        if (rafId) global.cancelAnimationFrame(rafId);
        if (popTimer) global.clearTimeout(popTimer);
        if (tourTimer) global.clearTimeout(tourTimer);
        if (simInstance.destroy) { try { simInstance.destroy(); } catch (_) {} }
        for (let i = 0; i < cleanups.length; i++) { try { cleanups[i](); } catch (_) {} }
        activeHandles.delete(handle);
      }
    };

    resetBtn.addEventListener('click', () => {
      handle.destroy();
      createSimHost(containerEl, def, opts);
    });

    activeHandles.add(handle);
    return handle;
  }

  const __KIT__ = {
    PALETTE, roundRect, drawCard, drawPill, drawArrow, drawPulseDot, drawBlueprintGrid, drawText,
    attachTouchDrag, playChime, registerSim, SIM_DEFS, createSimHost, activeHandles,
    MAAYAN_POSES, resolveMaayanAvatar,
    setMuted(m) { soundMuted = Boolean(m); },
    isMuted() { return soundMuted; }
  };

  OpenU.__Wave8SimKit = __KIT__;
  OpenU.__NextGenSimKitV7 = __KIT__;
})(typeof window !== 'undefined' ? window : globalThis);

/* ============================================================================
 * Chapter 1 Simulations (1.1 - 1.7) — Introduction to Operating Systems
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // -------------------------------------------------------------------------
  // 1.1: Extended Machine vs Resource Multiplexing (Space & Time)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '1.1',
    chapter: 1,
    chapterTitleHe: 'פרק 1: מבוא למערכות הפעלה',
    titleHe: 'מכונה מורחבת מול ריבוב משאבים במרחב ובזמן',
    shortBriefingHe: 'עברו בין שני התפקידים של מערכת ההפעלה: הפשטת חומרה (מכונה מורחבת) וחלוקת משאבים בין תהליכים בזמן (מעבד) ובמרחב (זיכרון ודיסק).',
    challengePromptHe: 'עברו למצב ריבוב משאבים והעלו את מספר התהליכים ל-4 כדי לראות איך הזיכרון והמעבד מתחלקים.',
    keyInsightHe: 'מערכת ההפעלה פועלת כמכונה מורחבת כלפי מעלה (הפשטה) וכמנהל משאבים כלפי מטה (ריבוב בזמן למעבד ובמרחב לזיכרון).',
    setup(api) {
      let mode = 'extended';
      let procCount = 3;
      let pulseT = 0;
      let triggeredWrite = false;
      const colors = [P.blue, P.emerald, P.purple, P.amber];

      const btnExt = api.addButton('מבט מלמעלה: מכונה מורחבת', 'ng7-btn-ghost active', () => {
        mode = 'extended';
        btnExt.classList.add('active');
        btnMux.classList.remove('active');
        updateMeta();
      });
      const btnMux = api.addButton('מבט מלמטה: ריבוב משאבים', 'ng7-btn-ghost', () => {
        mode = 'mux';
        btnMux.classList.add('active');
        btnExt.classList.remove('active');
        if (procCount >= 4) api.markSolved();
        updateMeta();
      });
      api.addButton('שלח פקודת write()', 'ng7-btn-blue', () => {
        triggeredWrite = true;
        pulseT = 0;
        api.particles.burst(310, 170, P.blue, 12);
      });
      api.addSlider('תהליכים פעילים', 2, 4, 3, 1, (v) => {
        procCount = v;
        if (mode === 'mux' && procCount >= 4) api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        api.setTelemetry([
          { label: 'נקודת מבט פעילה', val: mode === 'extended' ? 'Top-Down' : 'Bottom-Up', color: P.indigo },
          { label: 'פרוסת זמן (Time Mux)', val: Math.round(100 / procCount) + '%', color: P.emerald },
          { label: 'נתח זיכרון (Space Mux)', val: Math.round(64 / procCount) + ' MB', color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          pulseT += dt * 0.9;

          if (mode === 'extended') {
            K.drawText(ctx, 'המכונה המורחבת — הפשטה מעל חומרה מורכבת', 310, 26, { size: 14, weight: '900', color: P.indigo });
            const layers = [
              { y: 52, h: 48, title: 'תוכנית משתמש: write(fd, "Hello", 5)', sub: 'פקודה פשוטה ואחידה בלי לדעת איזה דיסק מותקן', fill: P.blueLight, stroke: P.blue },
              { y: 122, h: 52, title: 'מערכת ההפעלה (שכבת ההפשטה)', sub: 'ממירה קובץ לבלוקים, מנהלת הרשאות ומטמון', fill: P.indigoLight, stroke: P.indigo },
              { y: 196, h: 52, title: 'בקר דיסק ודרייבר חומרה', sub: 'פקודות DMA, סקטורים, צילינדרים וקודי תיקון ECC', fill: P.amberLight, stroke: P.amber },
              { y: 270, h: 48, title: 'חומרה פיזית גולמית (פלטות מגנטיות / תאי Flash)', sub: 'אותות חשמליים, מנוע סיבוב וראש קריאה/כתיבה', fill: '#f1f5f9', stroke: '#64748b' }
            ];
            layers.forEach((L, idx) => {
              K.drawCard(ctx, 48, L.y, 524, L.h, { fill: L.fill, stroke: L.stroke, r: 12 });
              K.drawText(ctx, L.title, 310, L.y + 17, { size: 12.5, weight: '800', color: P.ink });
              K.drawText(ctx, L.sub, 310, L.y + 35, { size: 11, weight: '600', color: P.muted });
              if (idx < layers.length - 1) {
                K.drawArrow(ctx, 310, L.y + L.h + 2, 310, layers[idx + 1].y - 3, P.indigo, 2.5);
                if (triggeredWrite) {
                  K.drawPulseDot(ctx, 310, L.y + L.h, 310, layers[idx + 1].y, pulseT - idx * 0.25, P.blue, 5);
                }
              }
            });
          } else {
            K.drawText(ctx, 'ריבוב משאבים: חלוקת זמן (מעבד) וחלוקת מרחב (זיכרון)', 310, 26, { size: 14, weight: '900', color: P.emeraldDark });

            // Time Multiplexing (CPU timeline)
            K.drawCard(ctx, 28, 52, 564, 112, { fill: '#f8fafc', stroke: P.blue, r: 14 });
            K.drawText(ctx, 'ריבוב בזמן (Time Multiplexing) — תור ליבת המעבד', 310, 72, { size: 12.5, weight: '800', color: P.blue });
            const slotW = 520 / (procCount * 2);
            const activeSlot = Math.floor(t * 2.2) % (procCount * 2);
            for (let i = 0; i < procCount * 2; i++) {
              const pid = i % procCount;
              const sx = 50 + i * slotW;
              const isAct = i === activeSlot;
              K.drawCard(ctx, sx + 2, 92, slotW - 4, 48, {
                fill: isAct ? colors[pid] : colors[pid] + '33',
                stroke: colors[pid],
                lineWidth: isAct ? 3 : 1.5,
                r: 8,
                shadow: isAct
              });
              K.drawText(ctx, 'P' + (pid + 1), sx + slotW / 2, 116, { size: 12, weight: '900', mono: true, color: isAct ? '#ffffff' : P.ink });
            }
            K.drawText(ctx, 'המעבד מדלג במהירות בין התהליכים (תורנות פרוסות זמן)', 310, 152, { size: 11, color: P.muted });

            // Space Multiplexing (RAM blocks)
            K.drawCard(ctx, 28, 184, 564, 134, { fill: '#f8fafc', stroke: P.emerald, r: 14 });
            K.drawText(ctx, 'ריבוב במרחב (Space Multiplexing) — חלוקת זיכרון RAM בו-זמנית', 310, 204, { size: 12.5, weight: '800', color: P.emeraldDark });
            const ramW = 430 / procCount;
            K.drawCard(ctx, 48, 224, 90, 68, { fill: '#1e293b', stroke: '#0f172a', r: 8 });
            K.drawText(ctx, 'OS Kernel', 93, 258, { size: 11.5, weight: '800', mono: true, color: '#ffffff' });
            for (let i = 0; i < procCount; i++) {
              const rx = 144 + i * ramW;
              K.drawCard(ctx, rx + 2, 224, ramW - 4, 68, { fill: colors[i] + '26', stroke: colors[i], r: 8 });
              K.drawText(ctx, 'P' + (i + 1) + ' RAM', rx + ramW / 2, 250, { size: 12, weight: '800', mono: true, color: P.ink });
              K.drawText(ctx, Math.round(64 / procCount) + ' MB', rx + ramW / 2, 270, { size: 10.5, mono: true, color: P.muted });
            }
            K.drawText(ctx, 'כל תהליך מקבל מחיצה מבודדת משלו בזיכרון במקביל', 310, 305, { size: 11, color: P.muted });
          }
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 1.2: CPU Utilization Calculator & Interactive 1 - p^n Curve
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '1.2',
    chapter: 1,
    chapterTitleHe: 'פרק 1: מבוא למערכות הפעלה',
    titleHe: 'נוסחת ניצולת המעבד בריבוי תכנות',
    shortBriefingHe: 'שנו את אחוז ההמתנה לקלט/פלט (p) ואת מספר התהליכים בזיכרון (n) כדי לראות בגרף כיצד ריבוי תכנות מזניק את ניצולת המעבד.',
    challengePromptHe: 'הגדירו המתנת קלט/פלט של 80% ומצאו מה מספר התהליכים המינימלי (n) שדרוש כדי לעבור 80% ניצולת מעבד.',
    keyInsightHe: 'כאשר p = 0.8, כבר עם n = 8 תהליכים בזיכרון ניצולת המעבד מגיעה ל-83.2% (1 - 0.8^8), לעומת 20% בלבד עם תהליך בודד!',
    setup(api) {
      let pPct = 80;
      let n = 3;

      api.addSlider('המתנת I/O (%)', 20, 95, 80, 5, (v) => {
        pPct = v;
        checkState();
      });
      api.addSlider('מספר תהליכים (n)', 1, 12, 3, 1, (v) => {
        n = v;
        checkState();
      });

      function checkState() {
        const p = pPct / 100;
        const util = (1 - Math.pow(p, n)) * 100;
        const idle = Math.pow(p, n) * 100;
        api.setTelemetry([
          { label: 'ניצולת מעבד (1 - p^n)', val: util.toFixed(1) + '%', color: util >= 80 ? P.emeraldDark : P.blue },
          { label: 'זמן סרק (p^n)', val: idle.toFixed(1) + '%', color: P.rose },
          { label: 'שיפור מול תהליך 1', val: 'x' + (util / Math.max(1, (1 - p) * 100)).toFixed(2), color: P.indigo }
        ]);
        if (pPct === 80 && n >= 8) api.markSolved();
      }
      checkState();

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const p = pPct / 100;
          const util = 1 - Math.pow(p, n);

          // Left: Plot area
          const gx = 58, gy = 46, gw = 350, gh = 228;
          K.drawCard(ctx, 20, 18, 412, 302, { fill: '#ffffff', stroke: P.border, r: 14 });
          K.drawText(ctx, 'עקומת ניצולת המעבד  U(n) = 1 - p^n', 226, 34, { size: 13, weight: '900', color: P.ink });

          // Axes
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(gx, gy + gh);
          ctx.lineTo(gx + gw, gy + gh);
          ctx.stroke();

          // Horizontal guides 20..100%
          for (let pct = 20; pct <= 100; pct += 20) {
            const yy = gy + gh - (pct / 100) * gh;
            ctx.strokeStyle = pct === 80 ? '#10b98155' : '#e2e8f0';
            ctx.beginPath();
            ctx.moveTo(gx, yy);
            ctx.lineTo(gx + gw, yy);
            ctx.stroke();
            K.drawText(ctx, pct + '%', gx - 22, yy, { size: 10, mono: true, color: P.muted });
          }

          // Smooth curve
          ctx.save();
          ctx.beginPath();
          for (let i = 1; i <= 12; i++) {
            const xx = gx + ((i - 1) / 11) * gw;
            const yy = gy + gh - (1 - Math.pow(p, i)) * gh;
            if (i === 1) ctx.moveTo(xx, yy);
            else ctx.lineTo(xx, yy);
          }
          ctx.strokeStyle = P.blue;
          ctx.lineWidth = 3.5;
          ctx.stroke();

          // Fill area under curve up to n
          ctx.beginPath();
          ctx.moveTo(gx, gy + gh);
          for (let i = 1; i <= n; i++) {
            const xx = gx + ((i - 1) / 11) * gw;
            const yy = gy + gh - (1 - Math.pow(p, i)) * gh;
            ctx.lineTo(xx, yy);
          }
          const nx = gx + ((n - 1) / 11) * gw;
          const ny = gy + gh - util * gh;
          ctx.lineTo(nx, gy + gh);
          ctx.closePath();
          ctx.fillStyle = 'rgba(2, 132, 199, 0.14)';
          ctx.fill();
          ctx.restore();

          // Dots on curve
          for (let i = 1; i <= 12; i++) {
            const xx = gx + ((i - 1) / 11) * gw;
            const yy = gy + gh - (1 - Math.pow(p, i)) * gh;
            ctx.beginPath();
            ctx.arc(xx, yy, i === n ? 7 : 3.5, 0, Math.PI * 2);
            ctx.fillStyle = i === n ? P.emerald : P.blue;
            ctx.fill();
            if (i === n) {
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2.5;
              ctx.stroke();
            }
            if (i % 2 === 1 || i === 12) {
              K.drawText(ctx, String(i), xx, gy + gh + 16, { size: 10, mono: true, color: P.muted });
            }
          }
          K.drawText(ctx, 'n (תהליכים בזיכרון)', gx + gw / 2, gy + gh + 34, { size: 11, color: P.muted });

          // Right: Live CPU Gauge & Process States
          K.drawCard(ctx, 444, 18, 158, 302, { fill: '#f8fafc', stroke: P.border, r: 14 });
          K.drawText(ctx, 'מעבד בזמן אמת', 523, 38, { size: 12.5, weight: '800', color: P.ink });

          // Circular gauge
          const cx = 523, cy = 104, r = 42;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 10;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * util);
          ctx.strokeStyle = util >= 0.8 ? P.emerald : P.blue;
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.stroke();
          K.drawText(ctx, Math.round(util * 100) + '%', cx, cy, { size: 16, weight: '900', mono: true, color: P.ink });

          // Animated process pills
          const shown = Math.min(n, 6);
          for (let i = 0; i < shown; i++) {
            const phase = (t * 1.1 + i * 0.73) % 1;
            const isCpu = phase > p;
            const py = 166 + i * 24;
            K.drawPill(ctx, 460, py, 126, 19, 'P' + (i + 1) + (isCpu ? ' • CPU' : ' • I/O Wait'), isCpu ? P.emeraldLight : P.amberLight, isCpu ? P.emeraldDark : P.amberDark, 10.5);
          }
          if (n > 6) {
            K.drawText(ctx, '+ עוד ' + (n - 6) + ' תהליכים', 523, 308, { size: 10.5, color: P.muted });
          }
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 1.3: Live CPU Pipeline (Fetch-Decode-Execute), Registers, MMU & Interrupts
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '1.3',
    chapter: 1,
    chapterTitleHe: 'פרק 1: מבוא למערכות הפעלה',
    titleHe: 'צינור המעבד, אוגרים, MMU ופסיקות חומרה',
    shortBriefingHe: 'הריצו מחזורי Fetch-Decode-Execute במעבד וצפו באוגרי PC, IR ו-PSW. שגרו פסיקה סינכרונית או א-סינכרונית כדי לראות את המעבר למצב גרעין.',
    challengePromptHe: 'שגרו גם פסיקה סינכרונית (TRAP) וגם פסיקה א-סינכרונית (טיימר/דיסק) כדי להשוות ביניהן.',
    keyInsightHe: 'פסיקה סינכרונית (Trap/Exception) נובעת ישירות מהפקודה הנוכחית (כמו syscall או חלוקה באפס), ואילו א-סינכרונית מגיעה מהתקן חיצוני בכל רגע.',
    setup(api) {
      let stage = 0; // 0:Fetch, 1:Decode, 2:Execute
      let pc = 0x1000;
      let sp = 0x7FF0;
      let mode = 1; // 1=User, 0=Kernel
      let lastEvent = 'ריצה רגילה במצב משתמש';
      let seenSync = false;
      let seenAsync = false;
      const instrs = ['LOAD R1, [0x240]', 'ADD R1, R2', 'STORE [0x244], R1', 'CMP R1, #10'];

      api.addButton('צעד מחזור שעון ⏭', 'ng7-btn-blue', () => {
        stage = (stage + 1) % 3;
        if (stage === 0) {
          pc += 4;
          mode = 1;
          lastEvent = 'שליפת פקודה חדשה מ-RAM';
        } else if (stage === 1) {
          lastEvent = 'פענוח פקודה באוגר IR';
        } else {
          lastEvent = 'ביצוע ב-ALU ותרגום כתובת ב-MMU';
        }
        updateMeta();
      });
      api.addButton('פסיקה סינכרונית (TRAP)', 'ng7-btn-amber', () => {
        mode = 0;
        sp -= 8;
        seenSync = true;
        lastEvent = 'TRAP סינכרוני! PSW.Mode הפך ל-0, שמירת PC במחסנית';
        api.particles.burst(310, 170, P.amber, 16);
        if (seenSync && seenAsync) api.markSolved();
        updateMeta();
      });
      api.addButton('פסיקה א-סינכרונית (IRQ)', 'ng7-btn-rose', () => {
        mode = 0;
        sp -= 8;
        seenAsync = true;
        lastEvent = 'IRQ חיצוני (דיסק/טיימר)! קפיצה לווקטור הפסיקות';
        api.particles.burst(520, 170, P.rose, 16);
        if (seenSync && seenAsync) api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        api.setTelemetry([
          { label: 'אוגר PC', val: '0x' + pc.toString(16).toUpperCase(), color: P.blue },
          { label: 'אוגר SP', val: '0x' + sp.toString(16).toUpperCase(), color: P.indigo },
          { label: 'PSW.Mode', val: mode === 0 ? '0 (Kernel)' : '1 (User)', color: mode === 0 ? P.rose : P.emeraldDark }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // CPU Chip Container
          K.drawCard(ctx, 22, 20, 396, 236, { fill: '#f8fafc', stroke: mode === 0 ? P.rose : P.blue, lineWidth: 2.5, r: 16 });
          K.drawText(ctx, 'ליבת המעבד (CPU)', 220, 40, { size: 13.5, weight: '900', color: P.ink });
          K.drawPill(ctx, 36, 28, 96, 24, mode === 0 ? 'Kernel (0)' : 'User (1)', mode === 0 ? P.roseLight : P.emeraldLight, mode === 0 ? P.roseDark : P.emeraldDark, 11);

          // Pipeline 3 stages
          const stages = ['Fetch', 'Decode', 'Execute'];
          stages.forEach((st, i) => {
            const sx = 40 + i * 124;
            const act = stage === i;
            K.drawCard(ctx, sx, 64, 110, 54, {
              fill: act ? P.blue : '#ffffff',
              stroke: act ? P.indigo : '#cbd5e1',
              r: 10,
              shadow: act
            });
            K.drawText(ctx, st, sx + 55, 84, { size: 12.5, weight: '900', mono: true, color: act ? '#ffffff' : P.ink });
            K.drawText(ctx, i === 0 ? 'שליפה' : i === 1 ? 'פענוח' : 'ביצוע', sx + 55, 102, { size: 11, color: act ? '#e0f2fe' : P.muted });
            if (i < 2) K.drawArrow(ctx, sx + 112, 91, sx + 122, 91, P.blue, 2);
          });

          // Registers Bank
          const regs = [
            { k: 'PC', v: '0x' + pc.toString(16).toUpperCase(), c: P.blue },
            { k: 'SP', v: '0x' + sp.toString(16).toUpperCase(), c: P.indigo },
            { k: 'PSW', v: 'M=' + mode + ' IF=1', c: mode === 0 ? P.rose : P.emeraldDark },
            { k: 'IR', v: instrs[(pc / 4) % instrs.length].slice(0, 12), c: P.purple }
          ];
          regs.forEach((r, i) => {
            const rx = 40 + (i % 2) * 184;
            const ry = 136 + Math.floor(i / 2) * 52;
            K.drawCard(ctx, rx, ry, 172, 42, { fill: '#ffffff', stroke: r.c, r: 10 });
            K.drawText(ctx, r.k, rx + 26, ry + 21, { size: 12, weight: '900', mono: true, color: r.c });
            K.drawText(ctx, r.v, rx + 112, ry + 21, { size: 11.5, weight: '800', mono: true, color: P.ink });
          });

          // MMU & RAM / Interrupt Controller on Right
          K.drawCard(ctx, 444, 20, 156, 108, { fill: P.indigoLight, stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'MMU', 522, 42, { size: 13, weight: '900', mono: true, color: P.indigo });
          K.drawText(ctx, 'תרגום כתובת + הגנה', 522, 66, { size: 11, color: P.ink });
          K.drawPill(ctx, 462, 86, 120, 26, 'VA ➔ PA OK', '#ffffff', P.emeraldDark, 11);

          K.drawCard(ctx, 444, 146, 156, 110, { fill: P.roseLight, stroke: P.rose, r: 14 });
          K.drawText(ctx, 'בקר פסיקות (APIC)', 522, 168, { size: 12, weight: '900', color: P.roseDark });
          K.drawText(ctx, 'Timer / Disk / NIC', 522, 192, { size: 11, mono: true, color: P.ink });
          K.drawPill(ctx, 462, 214, 120, 26, mode === 0 ? 'IRQ מטופל!' : 'המתנה לפסיקה', '#ffffff', mode === 0 ? P.roseDark : P.muted, 10.5);

          K.drawArrow(ctx, 418, 74, 442, 74, P.indigo, 2.5);
          K.drawArrow(ctx, 442, 200, 420, 200, P.rose, 2.5);
          K.drawPulseDot(ctx, 418, 74, 442, 74, t * 1.4, P.indigo, 4);

          // Event Banner
          K.drawCard(ctx, 22, 272, 578, 48, { fill: mode === 0 ? P.amberLight : P.blueLight, stroke: mode === 0 ? P.amber : P.blue, r: 12 });
          K.drawText(ctx, lastEvent, 311, 296, { size: 12.5, weight: '800', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 1.4: Hard Real-Time vs Soft Real-Time OS Lab
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '1.4',
    chapter: 1,
    chapterTitleHe: 'פרק 1: מבוא למערכות הפעלה',
    titleHe: 'מערכות זמן-אמת קשיחות מול רכות (RTOS)',
    shortBriefingHe: 'העלו את עומס המעבד וצפו בהבדל הקריטי בין החמצת דד-ליין במערכת זמן-אמת קשיחה (כמו כרית אוויר) לבין מערכת זמן-אמת רכה (סטרימינג).',
    challengePromptHe: 'העלו את עומס הרקע ל-80% ובדקו את התנהגות המערכת גם במצב קשיח (Hard) וגם במצב רך (Soft).',
    keyInsightHe: 'ב-Hard RTOS חריגה בודדת מהדד-ליין היא כשל מערכתי מוחלט; ב-Soft RTOS חריגה נקודתית גורמת לירידה זמנית באיכות בלבד.',
    setup(api) {
      let rtMode = 'hard';
      let load = 30;
      let checkedHard = false;
      let checkedSoft = false;
      let progress = 0;
      let missedCount = 0;

      const bHard = api.addButton('Hard RTOS (בלמי רכב)', 'ng7-btn-ghost active', () => {
        rtMode = 'hard';
        bHard.classList.add('active');
        bSoft.classList.remove('active');
        progress = 0;
        if (load >= 80) { checkedHard = true; checkSolve(); }
      });
      const bSoft = api.addButton('Soft RTOS (וידאו חי)', 'ng7-btn-ghost', () => {
        rtMode = 'soft';
        bSoft.classList.add('active');
        bHard.classList.remove('active');
        progress = 0;
        if (load >= 80) { checkedSoft = true; checkSolve(); }
      });
      api.addSlider('עומס מעבד (%)', 10, 95, 30, 5, (v) => {
        load = v;
        if (load >= 80) {
          if (rtMode === 'hard') checkedHard = true;
          else checkedSoft = true;
          checkSolve();
        }
      });

      function checkSolve() {
        if (checkedHard && checkedSoft) api.markSolved();
      }

      return {
        draw(ctx, dt) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const speed = Math.max(0.18, 1.15 - load / 105);
          progress += dt * speed;
          const deadlineX = 480;
          const taskX = 60 + Math.min(1.18, progress) * 430;
          const missed = load >= 75 && progress > 0.95;

          if (progress >= 1.25) {
            if (missed) {
              missedCount++;
              api.playChime('alert');
            }
            progress = 0;
          }

          K.drawText(ctx, rtMode === 'hard' ? 'Hard Real-Time: בקר בלמים ABS (אפס סובלנות לחריגה)' : 'Soft Real-Time: הזרמת וידאו חי (סובלנות לדחייה קלה)', 310, 28, { size: 13.5, weight: '900', color: P.ink });

          // Track
          K.drawCard(ctx, 32, 58, 556, 130, { fill: '#f8fafc', stroke: missed ? P.rose : P.border, r: 16 });
          // Deadline vertical line
          ctx.save();
          ctx.strokeStyle = P.rose;
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.moveTo(deadlineX, 72);
          ctx.lineTo(deadlineX, 174);
          ctx.stroke();
          ctx.restore();
          K.drawPill(ctx, deadlineX - 44, 68, 88, 22, 'Deadline (D)', P.roseLight, P.roseDark, 10.5);

          // Moving task bar
          const barW = Math.max(10, Math.min(470, taskX - 54));
          K.drawCard(ctx, 54, 106, barW, 46, {
            fill: missed ? P.rose : P.emerald,
            stroke: missed ? P.roseDark : P.emeraldDark,
            r: 10
          });
          K.drawText(ctx, rtMode === 'hard' ? 'משימת בלימה קריטית' : 'פענוח פריים וידאו', 54 + barW / 2, 129, { size: 11.5, weight: '800', color: '#ffffff' });

          // Status Outcome Card
          const statusFill = !missed ? P.emeraldLight : (rtMode === 'hard' ? P.roseLight : P.amberLight);
          const statusStroke = !missed ? P.emerald : (rtMode === 'hard' ? P.rose : P.amber);
          K.drawCard(ctx, 32, 208, 556, 106, { fill: statusFill, stroke: statusStroke, r: 14 });
          if (!missed) {
            K.drawText(ctx, '✅ עמידה בזמנים: המשימה הושלמה לפני ה-Deadline', 310, 246, { size: 14, weight: '900', color: P.emeraldDark });
            K.drawText(ctx, 'זמן תגובה צפוי ויציב תחת העומס הנוכחי (' + load + '%)', 310, 276, { size: 12, color: P.ink });
          } else if (rtMode === 'hard') {
            K.drawText(ctx, '🚨 כשל מערכתי קריטי! חריגה מה-Deadline ב-Hard RTOS', 310, 246, { size: 14, weight: '900', color: P.roseDark });
            K.drawText(ctx, 'תוצאה שמגיעה באיחור במערכת קשיחה שוות ערך לתוצאה שגויה ומסוכנת', 310, 276, { size: 12, color: P.ink });
          } else {
            K.drawText(ctx, '⚠️ דילוג על פריים בודד (Graceful Degradation)', 310, 246, { size: 14, weight: '900', color: P.amberDark });
            K.drawText(ctx, 'המערכת ממשיכה לעבוד כרגיל עם קפיצה קלה וזמנית בתמונה', 310, 276, { size: 12, color: P.ink });
          }

          api.setTelemetry([
            { label: 'סוג מערכת', val: rtMode === 'hard' ? 'Hard RTOS' : 'Soft RTOS', color: rtMode === 'hard' ? P.rose : P.amberDark },
            { label: 'עומס רקע', val: load + '%', color: P.blue },
            { label: 'חריגות שנרשמו', val: String(missedCount), color: missedCount > 0 ? P.rose : P.emeraldDark }
          ]);
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 1.5: Process Tree fork(), UNIX Pipe & File Permissions (rwx)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '1.5',
    chapter: 1,
    chapterTitleHe: 'פרק 1: מבוא למערכות הפעלה',
    titleHe: 'עץ תהליכים (fork), צינור (Pipe) והרשאות rwx',
    shortBriefingHe: 'שכפלו תהליכים בעזרת fork(), הזרימו נתונים בצינור Pipe בין אב לבן, ושנו ביטים של הרשאות rwx כדי לראות את הקוד האוקטלי.',
    challengePromptHe: 'בצעו לפחות 2 קריאות fork() ושלחו חבילת מידע דרך ה-Pipe.',
    keyInsightHe: 'קריאת fork() יוצרת עץ תהליכים היררכי (אב ➔ בן), צינור Pipe מחבר פלט של תהליך אחד לקלט של אחר, והרשאות rwx מקודדות ב-9 ביטים.',
    setup(api) {
      const nodes = [{ pid: 100, parent: null, x: 165, y: 78, label: 'init (100)' }];
      let nextPid = 101;
      let pipePackets = [];
      let perms = [1, 1, 1, 1, 0, 1, 1, 0, 0]; // rwxr-xr-- = 754
      let forks = 0;
      let sentPipe = false;

      api.addButton('בצע fork() 🌿', 'ng7-btn-green', () => {
        if (nodes.length >= 6) {
          nodes.length = 1;
          nextPid = 101;
        }
        const parent = nodes[Math.floor((nodes.length - 1) / 2)];
        const idx = nodes.length;
        const pos = [
          { x: 165, y: 78 }, { x: 92, y: 158 }, { x: 238, y: 158 },
          { x: 58, y: 238 }, { x: 138, y: 238 }, { x: 238, y: 238 }
        ][idx];
        nodes.push({ pid: nextPid, parent: parent.pid, x: pos.x, y: pos.y, label: 'PID ' + nextPid });
        nextPid++;
        forks++;
        api.particles.burst(pos.x, pos.y, P.emerald, 10);
        if (forks >= 2 && sentPipe) api.markSolved();
        updateMeta();
      });

      api.addButton('שלח נתונים ב-Pipe ➔', 'ng7-btn-blue', () => {
        pipePackets.push({ p: 0, text: '42B' });
        sentPipe = true;
        if (forks >= 2 && sentPipe) api.markSolved();
        updateMeta();
      });

      api.addButton('הפוך הרשאת כתיבה (Group)', 'ng7-btn-amber', () => {
        perms[4] = perms[4] ? 0 : 1;
        updateMeta();
      });

      function getOctal() {
        const u = perms[0] * 4 + perms[1] * 2 + perms[2];
        const g = perms[3] * 4 + perms[4] * 2 + perms[5];
        const o = perms[6] * 4 + perms[7] * 2 + perms[8];
        return '0' + u + g + o;
      }

      function updateMeta() {
        api.setTelemetry([
          { label: 'תהליכים בעץ', val: String(nodes.length), color: P.emeraldDark },
          { label: 'קוד chmod', val: getOctal(), color: P.amberDark },
          { label: 'חבילות ב-Pipe', val: String(pipePackets.length), color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Left: Process Tree
          K.drawCard(ctx, 18, 18, 294, 302, { fill: '#f8fafc', stroke: P.emerald, r: 14 });
          K.drawText(ctx, 'עץ תהליכים (fork)', 165, 38, { size: 13, weight: '900', color: P.emeraldDark });
          nodes.forEach((nd) => {
            if (nd.parent !== null) {
              const par = nodes.find((x) => x.pid === nd.parent);
              if (par) K.drawArrow(ctx, par.x, par.y + 18, nd.x, nd.y - 20, P.emerald, 2);
            }
          });
          nodes.forEach((nd, i) => {
            K.drawCard(ctx, nd.x - 38, nd.y - 18, 76, 36, { fill: i === 0 ? P.emerald : '#ffffff', stroke: P.emerald, r: 10 });
            K.drawText(ctx, nd.label, nd.x, nd.y, { size: 11, weight: '800', mono: true, color: i === 0 ? '#ffffff' : P.ink });
          });

          // Right Top: UNIX Pipe
          K.drawCard(ctx, 326, 18, 276, 140, { fill: '#f8fafc', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'צינור תקשורת (UNIX Pipe)', 464, 38, { size: 13, weight: '900', color: P.blue });
          K.drawCard(ctx, 342, 68, 62, 46, { fill: P.blueLight, stroke: P.blue, r: 8 });
          K.drawText(ctx, 'fd[1]', 373, 91, { size: 11.5, mono: true, weight: '800', color: P.blue });
          K.drawCard(ctx, 524, 68, 62, 46, { fill: P.indigoLight, stroke: P.indigo, r: 8 });
          K.drawText(ctx, 'fd[0]', 555, 91, { size: 11.5, mono: true, weight: '800', color: P.indigo });
          // Pipe tube
          K.drawCard(ctx, 408, 76, 112, 30, { fill: '#e0f2fe', stroke: P.blue, r: 15, shadow: false });
          for (let i = pipePackets.length - 1; i >= 0; i--) {
            pipePackets[i].p += dt * 0.7;
            if (pipePackets[i].p > 1) {
              pipePackets.splice(i, 1);
              continue;
            }
            const px = 416 + pipePackets[i].p * 94;
            K.drawPill(ctx, px - 16, 81, 32, 20, '42B', P.blue, '#ffffff', 10);
          }
          K.drawText(ctx, 'זרימת בתים FIFO בתוך באפר הקרנל', 464, 134, { size: 11, color: P.muted });

          // Right Bottom: rwx Permissions
          K.drawCard(ctx, 326, 174, 276, 146, { fill: '#f8fafc', stroke: P.amber, r: 14 });
          K.drawText(ctx, 'הרשאות קובץ (chmod ' + getOctal() + ')', 464, 196, { size: 13, weight: '900', color: P.amberDark });
          const letters = ['r', 'w', 'x', 'r', 'w', 'x', 'r', 'w', 'x'];
          const groups = ['Owner', 'Group', 'Other'];
          for (let g = 0; g < 3; g++) {
            const gx = 342 + g * 84;
            K.drawText(ctx, groups[g], gx + 36, 222, { size: 10.5, mono: true, color: P.muted });
            for (let b = 0; b < 3; b++) {
              const idx = g * 3 + b;
              const on = perms[idx] === 1;
              K.drawCard(ctx, gx + b * 25, 238, 22, 32, { fill: on ? P.amber : '#e2e8f0', stroke: on ? P.amberDark : '#cbd5e1', r: 6, shadow: false });
              K.drawText(ctx, on ? letters[idx] : '-', gx + b * 25 + 11, 254, { size: 12, mono: true, weight: '900', color: on ? '#ffffff' : P.muted });
            }
          }
          K.drawText(ctx, 'ביט דלוק = הרשאה מותרת (4=r, 2=w, 1=x)', 464, 296, { size: 10.5, color: P.muted });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 1.6: Full 11-Step System Call read(fd, buf, nbytes) Animation
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '1.6',
    chapter: 1,
    chapterTitleHe: 'פרק 1: מבוא למערכות הפעלה',
    titleHe: '11 השלבים המלאים של קריאת מערכת read()',
    shortBriefingHe: 'התקדמו שלב-אחר-שלב לאורך 11 שלבי קריאת המערכת read(fd, buf, nbytes) וצפו במעבר ממצב משתמש אל הקרנל ובחזרה.',
    challengePromptHe: 'השלימו את כל 11 השלבים עד לניקוי המחסנית (שלב 11) וצפו בהיפוך ביט ה-Mode בשלב 6.',
    keyInsightHe: 'פקודת ה-TRAP בשלב 6 היא הגשר הבטיחותי היחיד שמעביר את המעבד ממצב משתמש (1) למצב גרעין (0) כדי להריץ את שגרת הקרנל.',
    setup(api) {
      let step = 1;
      let autoPlay = false;
      let timer = 0;

      const STEPS = [
        { n: 1, space: 'user', title: 'דחיפת nbytes למחסנית', detail: 'התוכנית דוחפת את הפרמטר השלישי בסדר הפוך (C calling convention)' },
        { n: 2, space: 'user', title: 'דחיפת כתובת &buffer למחסנית', detail: 'המצביע לחוצץ שבו יישמרו הנתונים נדחף למחסנית המשתמש' },
        { n: 3, space: 'user', title: 'דחיפת fd למחסנית', detail: 'מזהה הקובץ הפתוח (File Descriptor) נדחף אחרון לראש המחסנית' },
        { n: 4, space: 'user', title: 'קריאה לפונקציית הספרייה read()', detail: 'פקודת CALL דוחפת כתובת חזרה וקופצת למעטפת הספרייה (libc stub)' },
        { n: 5, space: 'user', title: 'טעינת מספר קריאת המערכת לאוגר', detail: 'פונקציית הספרייה מציבה את קוד הקריאה (למשל SYS_read) באוגר ייעודי' },
        { n: 6, space: 'trap', title: 'ביצוע פקודת TRAP — כניסה לקרנל!', detail: 'החומרה הופכת PSW.Mode מ-1 ל-0 וקופצת לקוד הקרנל המוגן' },
        { n: 7, space: 'kernel', title: 'חיפוש בטבלת הפנייה (Dispatch Table)', detail: 'הקרנל מאתר לפי קוד הקריאה את המצביע לשגרת הטיפול המתאימה' },
        { n: 8, space: 'kernel', title: 'הרצת שגרת הקרנל sys_read()', detail: 'הקרנל מאמת הרשאות, קורא מהדיסק/מטמון ומעתיק בתים ל-buffer' },
        { n: 9, space: 'trap', title: 'חזרה למצב משתמש (Return to Stub)', detail: 'הקרנל מחזיר את מספר הבתים שנקראו והופך PSW.Mode חזרה ל-1' },
        { n: 10, space: 'user', title: 'חזרה מפונקציית הספרייה לתוכנית', detail: 'המעטפת מבצעת RET וחוזרת לשורה הבאה בקוד של המשתמש' },
        { n: 11, space: 'user', title: 'ניקוי המחסנית (הזזת SP)', detail: 'התוכנית מקדמת את מצביע המחסנית SP ומשחררת את 3 הפרמטרים' }
      ];

      api.addButton('שלב הבא ⏭', 'ng7-btn-blue', () => {
        step = step < 11 ? step + 1 : 1;
        if (step === 11) api.markSolved();
        updateMeta();
      });
      const bAuto = api.addButton('ניגון אוטומטי ▶', 'ng7-btn-green', () => {
        autoPlay = !autoPlay;
        bAuto.textContent = autoPlay ? 'השהה ⏸' : 'ניגון אוטומטי ▶';
      });
      api.addButton('איפוס ↺', 'ng7-btn-ghost', () => {
        step = 1;
        autoPlay = false;
        bAuto.textContent = 'ניגון אוטומטי ▶';
        updateMeta();
      });

      function updateMeta() {
        const s = STEPS[step - 1];
        const inKernel = step >= 6 && step <= 8;
        api.setTelemetry([
          { label: 'שלב נוכחי', val: step + ' / 11', color: P.blue },
          { label: 'מצב מעבד (PSW)', val: inKernel ? '0 (Kernel)' : '1 (User)', color: inKernel ? P.rose : P.emeraldDark },
          { label: 'שכבה פעילה', val: s.space.toUpperCase(), color: P.indigo }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (autoPlay) {
            timer += dt;
            if (timer >= 1.15) {
              timer = 0;
              step = step < 11 ? step + 1 : 1;
              if (step === 11) api.markSolved();
              updateMeta();
            }
          }

          // User Space Box (Top)
          K.drawCard(ctx, 20, 16, 580, 114, { fill: '#f0f9ff', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'מרחב המשתמש (User Space — PSW.Mode = 1)', 310, 34, { size: 12, weight: '900', color: P.blue });

          // Kernel Space Box (Bottom)
          K.drawCard(ctx, 20, 162, 580, 96, { fill: '#fff1f2', stroke: P.rose, r: 14 });
          K.drawText(ctx, 'מרחב הגרעין (Kernel Space — PSW.Mode = 0)', 310, 180, { size: 12, weight: '900', color: P.roseDark });

          // Boundary line
          ctx.save();
          ctx.strokeStyle = P.amber;
          ctx.lineWidth = 2.5;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          ctx.moveTo(20, 146);
          ctx.lineTo(600, 146);
          ctx.stroke();
          ctx.restore();
          K.drawPill(ctx, 250, 134, 120, 24, 'TRAP Boundary', P.amberLight, P.amberDark, 10.5);

          // Step nodes layout
          const coords = [
            { x: 64, y: 84 }, { x: 132, y: 84 }, { x: 200, y: 84 }, { x: 274, y: 84 }, { x: 350, y: 84 },
            { x: 382, y: 146 },
            { x: 350, y: 222 }, { x: 250, y: 222 },
            { x: 454, y: 146 },
            { x: 486, y: 84 }, { x: 554, y: 84 }
          ];
          for (let i = 0; i < coords.length - 1; i++) {
            const done = i + 1 < step;
            K.drawArrow(ctx, coords[i].x, coords[i].y, coords[i + 1].x, coords[i + 1].y, done ? P.emerald : '#cbd5e1', done ? 2.5 : 1.5);
          }
          coords.forEach((c, idx) => {
            const n = idx + 1;
            const isCur = n === step;
            const isDone = n < step;
            ctx.beginPath();
            ctx.arc(c.x, c.y, isCur ? 18 : 14, 0, Math.PI * 2);
            ctx.fillStyle = isCur ? P.indigo : isDone ? P.emerald : '#ffffff';
            ctx.fill();
            ctx.strokeStyle = isCur ? P.amber : isDone ? P.emeraldDark : '#94a3b8';
            ctx.lineWidth = isCur ? 3 : 2;
            ctx.stroke();
            K.drawText(ctx, String(n), c.x, c.y + 0.5, { size: isCur ? 13 : 11, weight: '900', mono: true, color: (isCur || isDone) ? '#ffffff' : P.ink });
          });

          // Current step explanation footer
          const cur = STEPS[step - 1];
          K.drawCard(ctx, 20, 270, 580, 54, { fill: '#f8fafc', stroke: P.indigo, r: 12 });
          K.drawText(ctx, 'שלב ' + cur.n + ': ' + cur.title, 310, 287, { size: 13, weight: '900', color: P.indigo });
          K.drawText(ctx, cur.detail, 310, 308, { size: 11.5, color: P.muted });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 1.7: Monolithic Kernel vs Microkernel (MINIX 3 Reincarnation Server)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '1.7',
    chapter: 1,
    chapterTitleHe: 'פרק 1: מבוא למערכות הפעלה',
    titleHe: 'קרנל מונוליטי מול מיקרו-קרנל (MINIX 3)',
    shortBriefingHe: 'השוו בין ארכיטקטורה מונוליטית למיקרו-קרנל. לחצו על "הפל דרייבר רשת" וראו מדוע במיקרו-קרנל שרת ה-Reincarnation מציל את המערכת.',
    challengePromptHe: 'הפילו את הדרייבר גם במצב מונוליטי וגם במיקרו-קרנל כדי לראות את ההבדל באמינות המערכת.',
    keyInsightHe: 'במיקרו-קרנל הדרייברים רצים במצב משתמש; קריסת דרייבר אינה מפילה את הקרנל, וה-Reincarnation Server מאתחל אותו אוטומטית.',
    setup(api) {
      let arch = 'micro';
      let crashed = false;
      let recoverTimer = 0;
      let triedMono = false;
      let triedMicro = false;

      const bMicro = api.addButton('מיקרו-קרנל (MINIX 3)', 'ng7-btn-ghost active', () => {
        arch = 'micro';
        crashed = false;
        recoverTimer = 0;
        bMicro.classList.add('active');
        bMono.classList.remove('active');
      });
      const bMono = api.addButton('קרנל מונוליטי (Linux)', 'ng7-btn-ghost', () => {
        arch = 'mono';
        crashed = false;
        recoverTimer = 0;
        bMono.classList.add('active');
        bMicro.classList.remove('active');
      });
      api.addButton('💥 הפל דרייבר רשת!', 'ng7-btn-rose', () => {
        crashed = true;
        recoverTimer = 2.0;
        api.playChime('alert');
        api.particles.burst(310, arch === 'mono' ? 210 : 95, P.rose, 20);
        if (arch === 'mono') triedMono = true;
        else triedMicro = true;
        if (triedMono && triedMicro) api.markSolved();
      });
      api.addButton('אתחל מחדש ↺', 'ng7-btn-blue', () => {
        crashed = false;
        recoverTimer = 0;
      });

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (crashed && arch === 'micro' && recoverTimer > 0) {
            recoverTimer -= dt;
            if (recoverTimer <= 0) {
              crashed = false;
              api.particles.burst(470, 95, P.emerald, 18);
              api.playChime('success');
            }
          }

          if (arch === 'mono') {
            K.drawCard(ctx, 26, 20, 568, 86, { fill: '#f0f9ff', stroke: P.blue, r: 14 });
            K.drawText(ctx, 'מרחב המשתמש (אפליקציות)', 310, 42, { size: 12.5, weight: '800', color: P.blue });
            K.drawPill(ctx, 180, 62, 110, 28, 'דפדפן', '#ffffff', P.ink, 11.5);
            K.drawPill(ctx, 320, 62, 110, 28, 'טרמינל', '#ffffff', P.ink, 11.5);

            const kFill = crashed ? '#fecdd3' : '#ecfdf5';
            const kStroke = crashed ? P.rose : P.emerald;
            K.drawCard(ctx, 26, 126, 568, 186, { fill: kFill, stroke: kStroke, lineWidth: 3, r: 16 });
            K.drawText(ctx, crashed ? '🚨 KERNEL PANIC — כל מערכת ההפעלה קרסה!' : 'קרנל מונוליטי (הכל רץ במצב גרעין Ring 0)', 310, 152, { size: 13.5, weight: '900', color: crashed ? P.roseDark : P.emeraldDark });
            const comps = ['מערכת קבצים', 'ניהול זיכרון', 'דרייבר רשת', 'מתזמן CPU'];
            comps.forEach((c, i) => {
              const cx = 44 + i * 136;
              K.drawCard(ctx, cx, 182, 124, 58, { fill: crashed && i === 2 ? P.rose : '#ffffff', stroke: crashed ? P.rose : P.emerald, r: 10 });
              K.drawText(ctx, c, cx + 62, 211, { size: 11.5, weight: '800', color: crashed && i === 2 ? '#ffffff' : P.ink });
            });
            K.drawText(ctx, crashed ? 'באג בדרייבר אחד דורס זיכרון של כל הקרנל ומחייב אתחול מלא!' : 'ביצועים מהירים (קריאת פונקציה ישירה), אך בידוד נמוך בין רכיבים', 310, 278, { size: 12, weight: '700', color: P.ink });
          } else {
            K.drawCard(ctx, 26, 20, 568, 140, { fill: '#f0f9ff', stroke: P.blue, r: 14 });
            K.drawText(ctx, 'מרחב המשתמש (שרתים ודרייברים מבודדים)', 310, 42, { size: 12.5, weight: '900', color: P.blue });
            const srv = [
              { t: 'שרת קבצים', x: 42, c: P.blue },
              { t: 'Reincarnation', x: 180, c: P.emerald },
              { t: 'שרת זיכרון', x: 318, c: P.indigo },
              { t: crashed ? 'דרייבר (משתקם!)' : 'דרייבר רשת', x: 456, c: crashed ? P.rose : P.purple }
            ];
            srv.forEach((s) => {
              K.drawCard(ctx, s.x, 66, 124, 68, { fill: crashed && s.x === 456 ? P.roseLight : '#ffffff', stroke: s.c, r: 12 });
              K.drawText(ctx, s.t, s.x + 62, 100, { size: 11, weight: '800', color: P.ink });
            });
            if (crashed) {
              K.drawArrow(ctx, 242, 144, 518, 144, P.emerald, 3);
              K.drawPulseDot(ctx, 242, 144, 518, 144, t * 2.2, P.emerald, 6);
            }

            K.drawCard(ctx, 26, 184, 568, 128, { fill: '#ecfdf5', stroke: P.emerald, lineWidth: 2.5, r: 16 });
            K.drawText(ctx, 'מיקרו-קרנל מינימלי (IPC, פסיקות ותזמון בסיסי בלבד) — יציב ופעיל ✅', 310, 218, { size: 13, weight: '900', color: P.emeraldDark });
            K.drawText(ctx, crashed ? 'ה-Reincarnation Server זיהה את הנפילה ומפעיל עותק נקי של הדרייבר...' : 'תקשורת באמצעות העברת הודעות (IPC) — אמינות גבוהה אך תקורה קלה בביצועים', 310, 258, { size: 12, color: P.ink });
          }

          api.setTelemetry([
            { label: 'ארכיטקטורה', val: arch === 'micro' ? 'Microkernel' : 'Monolithic', color: P.indigo },
            { label: 'מצב קרנל', val: crashed && arch === 'mono' ? 'CRASHED' : 'HEALTHY', color: crashed && arch === 'mono' ? P.rose : P.emeraldDark },
            { label: 'תקורת תקשורת', val: arch === 'micro' ? 'IPC Messages' : 'Direct Call', color: P.blue }
          ]);
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 2 Simulations (2.1 - 2.5) — Processes, Threads, Sync & Scheduling
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // -------------------------------------------------------------------------
  // 2.1: 5-State Process Diagram & Live PCB Context Switch
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '2.1',
    chapter: 2,
    chapterTitleHe: 'פרק 2: תהליכים, תהליכונים, סנכרון ותזמון',
    titleHe: 'דיאגרמת 5 מצבי התהליך וטבלת PCB חיה',
    shortBriefingHe: 'הפעילו מעברי מצבים של תהליך (הקצאת מעבד, המתנה לקלט/פלט והתעוררות) וצפו כיצד טבלת ה-PCB שומרת את מצב התהליך בהחלפת הקשר.',
    challengePromptHe: 'העבירו תהליך דרך המסלול המלא: Ready ➔ Running ➔ Blocked ➔ Ready.',
    keyInsightHe: 'תהליך לא יכול לעבור ישירות מ-Blocked ל-Running: בסיום ה-I/O הוא חוזר תמיד לתור Ready וממתין למתזמן.',
    setup(api) {
      let procState = 'READY';
      let ctxSwitches = 0;
      let pc = 0x4010;
      let pathSeen = new Set(['READY']);

      function go(next) {
        procState = next;
        pathSeen.add(next);
        ctxSwitches++;
        pc += 8;
        api.particles.burst(250, 140, P.blue, 10);
        if (pathSeen.has('READY') && pathSeen.has('RUNNING') && pathSeen.has('BLOCKED')) {
          api.markSolved();
        }
        updateMeta();
      }

      api.addButton('הקצה מעבד (Dispatch)', 'ng7-btn-green', () => { if (procState === 'READY' || procState === 'NEW') go('RUNNING'); });
      api.addButton('בקש I/O (Block)', 'ng7-btn-amber', () => { if (procState === 'RUNNING') go('BLOCKED'); });
      api.addButton('סיום I/O (Wakeup)', 'ng7-btn-blue', () => { if (procState === 'BLOCKED') go('READY'); });
      api.addButton('פסיקת שעון (Preempt)', 'ng7-btn-ghost', () => { if (procState === 'RUNNING') go('READY'); });
      api.addButton('סיים (Exit)', 'ng7-btn-rose', () => { if (procState === 'RUNNING') go('TERMINATED'); else go('READY'); });

      function updateMeta() {
        api.setTelemetry([
          { label: 'מצב התהליך', val: procState, color: procState === 'RUNNING' ? P.emeraldDark : procState === 'BLOCKED' ? P.amberDark : P.blue },
          { label: 'החלפות הקשר', val: String(ctxSwitches), color: P.indigo },
          { label: 'PCB.PC', val: '0x' + pc.toString(16).toUpperCase(), color: P.purple }
        ]);
      }
      updateMeta();

      const coords = {
        NEW: { x: 66, y: 112, c: P.subtle, lbl: 'New' },
        READY: { x: 184, y: 80, c: P.blue, lbl: 'Ready' },
        RUNNING: { x: 342, y: 80, c: P.emerald, lbl: 'Running' },
        BLOCKED: { x: 264, y: 212, c: P.amber, lbl: 'Blocked' },
        TERMINATED: { x: 376, y: 212, c: P.rose, lbl: 'Exit' }
      };

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Edges
          K.drawArrow(ctx, 102, 102, 144, 88, '#94a3b8', 2);
          K.drawArrow(ctx, 224, 72, 300, 72, P.emerald, 2.5);
          K.drawArrow(ctx, 300, 92, 224, 92, P.blue, 2);
          K.drawArrow(ctx, 332, 114, 286, 180, P.amber, 2.5);
          K.drawArrow(ctx, 240, 180, 196, 114, P.blue, 2.5);
          K.drawArrow(ctx, 356, 114, 372, 180, P.rose, 2);

          // State nodes
          Object.keys(coords).forEach((k) => {
            const nd = coords[k];
            const act = procState === k;
            K.drawCard(ctx, nd.x - 42, nd.y - 24, 84, 48, {
              fill: act ? nd.c : '#ffffff',
              stroke: nd.c,
              lineWidth: act ? 3 : 2,
              r: 14,
              shadow: act
            });
            K.drawText(ctx, nd.lbl, nd.x, nd.y, { size: 12, weight: '900', mono: true, color: act ? '#ffffff' : P.ink });
          });

          // Live PCB Inspector Panel on Right
          K.drawCard(ctx, 434, 22, 168, 294, { fill: '#f8fafc', stroke: P.indigo, lineWidth: 2, r: 14 });
          K.drawText(ctx, 'טבלת PCB חיה', 518, 44, { size: 13, weight: '900', color: P.indigo });
          const rows = [
            ['PID', '4092'],
            ['State', procState],
            ['PC', '0x' + pc.toString(16).toUpperCase()],
            ['SP', '0x7FE4'],
            ['Priority', 'High (2)'],
            ['Open FDs', '0, 1, 2, 3']
          ];
          rows.forEach((r, i) => {
            const ry = 68 + i * 38;
            K.drawCard(ctx, 446, ry, 144, 30, { fill: '#ffffff', stroke: '#e2e8f0', r: 8, shadow: false });
            K.drawText(ctx, r[0], 470, ry + 15, { size: 10.5, mono: true, color: P.muted });
            K.drawText(ctx, r[1], 545, ry + 15, { size: 11, mono: true, weight: '800', color: i === 1 ? P.indigo : P.ink });
          });

          // Helpful rule note
          K.drawCard(ctx, 20, 268, 400, 48, { fill: P.blueLight, stroke: P.blue, r: 12 });
          K.drawText(ctx, 'במעבר Blocked ➔ Ready התהליך ממתין בתור ולא חוזר מיידית למעבד', 220, 292, { size: 11.5, weight: '700', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 2.2: Threads Lab — ULT vs KLT vs Scheduler Activations
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '2.2',
    chapter: 2,
    chapterTitleHe: 'פרק 2: תהליכים, תהליכונים, סנכרון ותזמון',
    titleHe: 'תהליכונים: ULT מול KLT ו-Scheduler Activations',
    shortBriefingHe: 'השוו בין תהליכונים במרחב המשתמש (ULT), תהליכונים בגרעין (KLT) ו-Scheduler Activations. לחצו על "קריאת I/O חוסמת" וצפו מי ממשיך לרוץ!',
    challengePromptHe: 'הפעילו קריאת I/O חוסמת ב-T1 גם במצב ULT וגם במצב KLT כדי לראות מדוע כל התהליכונים נעצרים ב-ULT.',
    keyInsightHe: 'ב-ULT הקרנל מכיר רק תהליך אחד ולכן קריאה חוסמת של תהליכון אחד תוקעת את כולם; ב-KLT שאר התהליכונים ממשיכים לרוץ במקביל.',
    setup(api) {
      let arch = 'ULT';
      let t1Blocked = false;
      let upcallFlash = 0;
      let testedULT = false;
      let testedKLT = false;

      const bULT = api.addButton('ULT (מרחב משתמש)', 'ng7-btn-ghost active', () => setArch('ULT', bULT));
      const bKLT = api.addButton('KLT (מרחב גרעין)', 'ng7-btn-ghost', () => setArch('KLT', bKLT));
      const bSA = api.addButton('Scheduler Activations', 'ng7-btn-ghost', () => setArch('SA', bSA));

      function setArch(a, btn) {
        arch = a;
        t1Blocked = false;
        [bULT, bKLT, bSA].forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        updateMeta();
      }

      api.addButton('בצע קריאת I/O חוסמת ב-T1', 'ng7-btn-amber', () => {
        t1Blocked = !t1Blocked;
        if (t1Blocked) {
          if (arch === 'ULT') testedULT = true;
          if (arch === 'KLT') testedKLT = true;
          if (arch === 'SA') upcallFlash = 1.6;
          api.playChime(arch === 'ULT' ? 'alert' : 'step');
          if (testedULT && testedKLT) api.markSolved();
        }
        updateMeta();
      });

      function updateMeta() {
        const running = !t1Blocked ? 3 : (arch === 'ULT' ? 0 : 2);
        api.setTelemetry([
          { label: 'מודל תהליכונים', val: arch, color: P.indigo },
          { label: 'תהליכונים רצים כעת', val: running + ' / 3', color: running === 0 ? P.rose : P.emeraldDark },
          { label: 'תקורת החלפת תהליכון', val: arch === 'ULT' ? 'נמוכה מאוד' : arch === 'KLT' ? 'קריאת מערכת' : 'Upcall', color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (upcallFlash > 0) upcallFlash -= dt;

          // User Space
          K.drawCard(ctx, 22, 18, 576, 134, { fill: '#f0f9ff', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'מרחב המשתמש — תהליך אחד עם 3 תהליכונים (T1, T2, T3)', 310, 38, { size: 12.5, weight: '900', color: P.blue });

          const tStates = [
            { name: 'תהליכון T1', blocked: t1Blocked, frozen: false },
            { name: 'תהליכון T2', blocked: false, frozen: t1Blocked && arch === 'ULT' },
            { name: 'תהליכון T3', blocked: false, frozen: t1Blocked && arch === 'ULT' }
          ];
          tStates.forEach((th, i) => {
            const tx = 48 + i * 184;
            const active = !th.blocked && !th.frozen;
            const fill = th.blocked ? P.amberLight : th.frozen ? P.roseLight : P.emeraldLight;
            const stroke = th.blocked ? P.amber : th.frozen ? P.rose : P.emerald;
            K.drawCard(ctx, tx, 58, 156, 76, { fill, stroke, lineWidth: 2, r: 12 });
            K.drawText(ctx, th.name, tx + 78, 82, { size: 12.5, weight: '900', color: P.ink });
            K.drawText(ctx, th.blocked ? 'חסום על I/O' : th.frozen ? 'קפוא! (תלוי ב-T1)' : 'רץ ביעילות ⚡', tx + 78, 108, { size: 11.5, weight: '700', color: active ? P.emeraldDark : P.roseDark });
          });

          // Kernel Space
          K.drawCard(ctx, 22, 180, 576, 138, { fill: '#f8fafc', stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'מרחב הגרעין (Kernel) + ליבות המעבד', 310, 200, { size: 12.5, weight: '900', color: P.indigo });

          if (arch === 'ULT') {
            K.drawCard(ctx, 210, 224, 200, 52, { fill: t1Blocked ? P.roseLight : P.emeraldLight, stroke: t1Blocked ? P.rose : P.emerald, r: 12 });
            K.drawText(ctx, t1Blocked ? 'רשומת קרנל יחידה: חסומה!' : 'רשומת קרנל יחידה (1:N)', 310, 250, { size: 12, weight: '800', color: P.ink });
            K.drawArrow(ctx, 126, 136, 270, 222, P.blue, 2);
            K.drawArrow(ctx, 310, 136, 310, 222, P.blue, 2);
            K.drawArrow(ctx, 494, 136, 350, 222, P.blue, 2);
          } else {
            for (let i = 0; i < 3; i++) {
              const kx = 48 + i * 184;
              const blk = i === 0 && t1Blocked;
              K.drawCard(ctx, kx, 224, 156, 52, { fill: blk ? P.amberLight : P.emeraldLight, stroke: blk ? P.amber : P.emerald, r: 12 });
              K.drawText(ctx, arch === 'KLT' ? ('KLT #' + (i + 1) + (blk ? ' חסום' : ' פעיל')) : ('VP #' + (i + 1) + (blk ? ' Upcall!' : ' פעיל')), kx + 78, 250, { size: 11.5, weight: '800', color: P.ink });
              K.drawArrow(ctx, kx + 78, 136, kx + 78, 222, blk ? P.amber : P.emerald, 2.5);
            }
            if (arch === 'SA' && upcallFlash > 0) {
              K.drawArrow(ctx, 126, 222, 310, 136, P.amber, 3.5);
              K.drawPulseDot(ctx, 126, 222, 310, 136, t * 2.5, P.amber, 6);
            }
          }
          K.drawText(ctx, arch === 'ULT' ? 'יתרון: החלפה מהירה ללא קרנל | חיסרון: חסימה אחת תוקעת הכל' : arch === 'KLT' ? 'יתרון: מקביליות אמיתית על ריבוי ליבות | חיסרון: תקורת קרנל' : 'שילוב: הקרנל מודיע לספריית המשתמש ב-Upcall כדי להריץ תהליכון אחר', 310, 298, { size: 11, color: P.muted });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 2.3: Race Condition, Peterson's Algorithm, TSL/CAS & Priority Inversion
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '2.3',
    chapter: 2,
    chapterTitleHe: 'פרק 2: תהליכים, תהליכונים, סנכרון ותזמון',
    titleHe: 'מרוץ נתונים (Race Condition), פטרסון והיפוך עדיפויות',
    shortBriefingHe: 'הריצו שני תהליכונים שמעדכנים יחד משתנה משותף ללא נעילה כדי לחזות באובדן עדכון, ואז הפעילו את אלגוריתם פטרסון כדי להגן על הקטע הקריטי.',
    challengePromptHe: 'הריצו קודם מרוץ נתונים (ללא הגנה) כדי לראות count=11 במקום 12, ואז הפעילו את פתרון פטרסון.',
    keyInsightHe: 'פעולת count++ אינה אטומית (LOAD, ADD, STORE). פתרון פטרסון או פקודות חומרה אטומיות (TSL/CAS) מבטיחים מניעה הדדית.',
    setup(api) {
      let mode = 'race'; // race | peterson | prio
      let count = 10;
      let stepIdx = 0;
      let flag = [false, false];
      let turn = 0;
      let seenRace = false;
      let seenPeterson = false;
      let logMsg = 'לחצו על "הרץ צעד" כדי להריץ את שני התהליכונים במקביל';

      const bRace = api.addButton('מרוץ נתונים (Race)', 'ng7-btn-ghost active', () => switchMode('race', bRace));
      const bPet = api.addButton('אלגוריתם פטרסון', 'ng7-btn-ghost', () => switchMode('peterson', bPet));
      const bPrio = api.addButton('היפוך עדיפויות', 'ng7-btn-ghost', () => switchMode('prio', bPrio));

      function switchMode(m, btn) {
        mode = m;
        count = 10;
        stepIdx = 0;
        flag = [false, false];
        turn = 0;
        [bRace, bPet, bPrio].forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        logMsg = m === 'race' ? 'שני תהליכונים עומדים לבצע count++ על count=10 ללא נעילה' : m === 'peterson' ? 'פטרסון: flag[0], flag[1] ו-turn מונעים כניסה משותפת לקטע הקריטי' : 'תהליך L נמוך עדיפות מחזיק מנעול, H גבוה ממתין, ו-M בינוני קוטע את L!';
        updateMeta();
      }

      api.addButton('הרץ תרחיש צעד-אחר-צעד ⏭', 'ng7-btn-blue', () => {
        stepIdx++;
        if (mode === 'race') {
          if (stepIdx === 1) logMsg = 'T0 קורא count=10 לאוגר R0 (R0=10)';
          else if (stepIdx === 2) logMsg = 'החלפת הקשר! T1 קורא גם הוא count=10 לאוגר R1 (R1=10)';
          else if (stepIdx === 3) { count = 11; logMsg = 'T0 מחשב 10+1 וכותב count=11 לזיכרון'; }
          else {
            count = 11;
            logMsg = '🚨 T1 מחשב 10+1 ודורס ל-count=11! עדכון אחד אבד (Lost Update)!';
            seenRace = true;
            api.playChime('alert');
            stepIdx = 0;
            if (seenRace && seenPeterson) api.markSolved();
          }
        } else if (mode === 'peterson') {
          if (stepIdx === 1) { flag[0] = true; turn = 1; logMsg = 'T0 מגדיר flag[0]=true, turn=1 ונכנס לקטע הקריטי'; }
          else if (stepIdx === 2) { flag[1] = true; turn = 0; logMsg = 'T1 מנסה להיכנס: flag[0]=true וגם turn=0 ➔ T1 ממתין בחוץ!'; }
          else if (stepIdx === 3) { count = 11; flag[0] = false; logMsg = 'T0 מסיים (count=11) ומשחרר flag[0]=false'; }
          else {
            count = 12;
            flag[1] = false;
            logMsg = '✅ T1 נכנס בבטחה, מעלה ל-count=12! אפס דריסות!';
            seenPeterson = true;
            api.playChime('success');
            stepIdx = 0;
            if (seenRace && seenPeterson) api.markSolved();
          }
        } else {
          if (stepIdx === 1) logMsg = 'L (עדיפות נמוכה) נועל Mutex ונכנס לקטע הקריטי';
          else if (stepIdx === 2) logMsg = 'H (עדיפות גבוהה) מגיע ונחסם בהמתנה למנעול של L';
          else if (stepIdx === 3) logMsg = '🚨 M (עדיפות בינונית) קוטע את L — H תקוע מאחורי M! (Priority Inversion)';
          else { logMsg = '✅ פתרון (Priority Inheritance): L יורש זמנית את עדיפות H, מסיים ומשחרר את H!'; stepIdx = 0; }
        }
        updateMeta();
      });

      function updateMeta() {
        api.setTelemetry([
          { label: 'ערך count בזיכרון', val: String(count), color: count === 12 ? P.emeraldDark : P.blue },
          { label: 'מצב הגנה', val: mode === 'race' ? 'ללא נעילה' : mode === 'peterson' ? 'Peterson Lock' : 'Inheritance', color: mode === 'race' ? P.rose : P.emeraldDark },
          { label: 'שלב בתרחיש', val: stepIdx + ' / 4', color: P.indigo }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (mode === 'prio') {
            K.drawText(ctx, 'בעיית היפוך עדיפויות (Priority Inversion)', 310, 30, { size: 14, weight: '900', color: P.roseDark });
            const lanes = [
              { lbl: 'H (גבוהה)', y: 72, c: P.rose, state: stepIdx === 2 || stepIdx === 3 ? 'ממתין למנעול של L!' : stepIdx === 0 ? 'מוכן / רץ' : 'ממתין' },
              { lbl: 'M (בינונית)', y: 136, c: P.amber, state: stepIdx === 3 ? 'רץ וקוטע את L!' : 'לא פעיל' },
              { lbl: 'L (נמוכה)', y: 200, c: P.blue, state: stepIdx === 1 ? 'מחזיק Mutex' : stepIdx === 3 ? 'נקטע ע"י M!' : 'משחרר מנעול' }
            ];
            lanes.forEach((ln) => {
              K.drawCard(ctx, 32, ln.y, 556, 48, { fill: '#ffffff', stroke: ln.c, r: 12 });
              K.drawPill(ctx, 44, ln.y + 10, 102, 28, ln.lbl, ln.c, '#ffffff', 11.5);
              K.drawText(ctx, ln.state, 360, ln.y + 24, { size: 12.5, weight: '800', color: P.ink });
            });
          } else {
            // Shared memory box
            K.drawCard(ctx, 210, 22, 200, 68, { fill: P.indigoLight, stroke: P.indigo, lineWidth: 2.5, r: 14 });
            K.drawText(ctx, 'זיכרון משותף: count', 310, 44, { size: 12, weight: '800', color: P.indigo });
            K.drawText(ctx, String(count), 310, 70, { size: 22, weight: '900', mono: true, color: P.ink });

            // Thread 0 & Thread 1
            K.drawCard(ctx, 32, 118, 240, 126, { fill: '#ffffff', stroke: P.blue, r: 14 });
            K.drawText(ctx, 'תהליכון T0', 152, 142, { size: 13, weight: '900', color: P.blue });
            K.drawText(ctx, 'flag[0] = ' + flag[0], 152, 174, { size: 12, mono: true, color: P.ink });
            K.drawPill(ctx, 72, 198, 160, 28, stepIdx === 1 || stepIdx === 3 ? 'פעיל בקטע הקריטי' : 'ממתין', P.blueLight, P.blue, 11);

            K.drawCard(ctx, 348, 118, 240, 126, { fill: '#ffffff', stroke: P.purple, r: 14 });
            K.drawText(ctx, 'תהליכון T1', 468, 142, { size: 13, weight: '900', color: P.purple });
            K.drawText(ctx, 'flag[1] = ' + flag[1] + ' | turn = ' + turn, 468, 174, { size: 12, mono: true, color: P.ink });
            K.drawPill(ctx, 388, 198, 160, 28, stepIdx === 2 && mode === 'peterson' ? 'חסום ב-while (מוגן!)' : 'פעיל', P.purpleLight, P.purple, 11);
          }

          K.drawCard(ctx, 24, 266, 572, 54, { fill: '#f8fafc', stroke: P.border, r: 12 });
          K.drawText(ctx, logMsg, 310, 293, { size: 12, weight: '800', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 2.4: Dining Philosophers & Readers-Writers Lab
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '2.4',
    chapter: 2,
    chapterTitleHe: 'פרק 2: תהליכים, תהליכונים, סנכרון ותזמון',
    titleHe: 'הפילוסופים הסועדים ובעיית הקוראים-כותבים',
    shortBriefingHe: 'הרימו מזלג שמאלי לכל 5 הפילוסופים כדי ליצור קיפאון מעגלי, ואז עברו לפתרון הא-סימטרי שבו פילוסוף 4 מרים קודם ימין — ושברו את הקיפאון!',
    challengePromptHe: 'צרו קיפאון (Deadlock) אצל הפילוסופים ואז הפעילו את הפתרון הא-סימטרי כדי לשבור אותו.',
    keyInsightHe: 'שבירת הסימטריה (פילוסוף אחד מרים קודם את המזלג הימני) מונעת המתנה מעגלית (Circular Wait) ומבטיחה היעדר קיפאון.',
    setup(api) {
      let deadlocked = false;
      let solvedMode = false;
      let sawDeadlock = false;

      api.addButton('כולם מרימים שמאל (Deadlock!)', 'ng7-btn-rose', () => {
        deadlocked = true;
        solvedMode = false;
        sawDeadlock = true;
        api.playChime('alert');
        updateMeta();
      });
      api.addButton('פתרון א-סימטרי (שבירת מעגל)', 'ng7-btn-green', () => {
        deadlocked = false;
        solvedMode = true;
        if (sawDeadlock) api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        api.setTelemetry([
          { label: 'מצב השולחן', val: deadlocked ? 'DEADLOCK!' : solvedMode ? 'אכילה בטוחה' : 'חשיבה', color: deadlocked ? P.rose : P.emeraldDark },
          { label: 'פילוסופים אוכלים', val: deadlocked ? '0 / 5' : solvedMode ? '2 / 5' : '0 / 5', color: P.blue },
          { label: 'מניעת מעגל', val: solvedMode ? 'פעיל (P4 הפוך)' : 'כבוי', color: P.indigo }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const cx = 210, cy = 170, R = 96;

          // Table
          ctx.beginPath();
          ctx.arc(cx, cy, 62, 0, Math.PI * 2);
          ctx.fillStyle = deadlocked ? '#ffe4e6' : '#f8fafc';
          ctx.fill();
          ctx.strokeStyle = deadlocked ? P.rose : P.indigo;
          ctx.lineWidth = 3;
          ctx.stroke();
          K.drawText(ctx, deadlocked ? 'קיפאון!' : 'שולחן', cx, cy, { size: 13, weight: '900', color: deadlocked ? P.roseDark : P.indigo });

          const eatingPair = Math.floor(t * 0.7) % 5;
          for (let i = 0; i < 5; i++) {
            const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
            const px = cx + Math.cos(ang) * R;
            const py = cy + Math.sin(ang) * R;
            const isEating = solvedMode && (i === eatingPair || i === (eatingPair + 2) % 5);
            const fill = deadlocked ? P.rose : isEating ? P.emerald : P.blueLight;
            ctx.beginPath();
            ctx.arc(px, py, 24, 0, Math.PI * 2);
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3;
            ctx.stroke();
            K.drawText(ctx, 'P' + i, px, py, { size: 12, weight: '900', mono: true, color: (deadlocked || isEating) ? '#ffffff' : P.ink });

            // Fork between i and i+1
            const fang = ang + Math.PI / 5;
            const fx = cx + Math.cos(fang) * 70;
            const fy = cy + Math.sin(fang) * 70;
            ctx.beginPath();
            ctx.arc(fx, fy, 8, 0, Math.PI * 2);
            ctx.fillStyle = deadlocked ? P.amber : P.subtle;
            ctx.fill();
          }

          // Right Side: Readers-Writers Panel
          K.drawCard(ctx, 370, 26, 232, 286, { fill: '#f8fafc', stroke: P.indigo, r: 16 });
          K.drawText(ctx, 'בעיית הקוראים-כותבים', 486, 52, { size: 13.5, weight: '900', color: P.indigo });
          K.drawCard(ctx, 388, 76, 196, 94, { fill: P.emeraldLight, stroke: P.emerald, r: 12 });
          K.drawText(ctx, 'קוראים (Readers)', 486, 98, { size: 12, weight: '900', color: P.emeraldDark });
          K.drawText(ctx, 'יכולים לקרוא יחד במקביל!', 486, 122, { size: 11.5, color: P.ink });
          K.drawText(ctx, 'rc++  (רק הראשון נועל db)', 486, 146, { size: 10.5, mono: true, color: P.emeraldDark });

          K.drawCard(ctx, 388, 188, 196, 102, { fill: P.amberLight, stroke: P.amber, r: 12 });
          K.drawText(ctx, 'כותב (Writer)', 486, 212, { size: 12, weight: '900', color: P.amberDark });
          K.drawText(ctx, 'גישה בלעדית מוחלטת!', 486, 236, { size: 11.5, color: P.ink });
          K.drawText(ctx, 'down(&db) ... up(&db)', 486, 262, { size: 10.5, mono: true, color: P.amberDark });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 2.5: Interactive CPU Scheduling Gantt Lab (FCFS, SJF, SRTN, RR, EDF)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '2.5',
    chapter: 2,
    chapterTitleHe: 'פרק 2: תהליכים, תהליכונים, סנכרון ותזמון',
    titleHe: 'מעבדת תזמון מעבד ותרשים Gantt חי',
    shortBriefingHe: 'החליפו בין אלגוריתמי התזמון (FCFS, SJF, SRTN, Round-Robin) ושנו את קוונטום הזמן q כדי לראות את ההשפעה על זמן ההמתנה הממוצע.',
    challengePromptHe: 'השוו בין FCFS לבין SJF או SRTN וראו כיצד SJF/SRTN מורידים את זמן ההמתנה הממוצע.',
    keyInsightHe: 'SJF ו-SRTN ממזערים מתמטית את זמן ההמתנה הממוצע (ומבטלים את אפקט השיירה של FCFS), בעוד Round-Robin מבטיח הוגנות וזמן תגובה מהיר.',
    setup(api) {
      let algo = 'FCFS';
      let quantum = 2;
      const procs = [
        { id: 'P1', arr: 0, burst: 7, color: P.blue },
        { id: 'P2', arr: 1, burst: 3, color: P.emerald },
        { id: 'P3', arr: 2, burst: 2, color: P.purple },
        { id: 'P4', arr: 3, burst: 4, color: P.amber }
      ];
      let gantt = [];
      let avgWait = 0;
      let avgTurn = 0;
      let triedFCFS = true;
      let triedSJF = false;

      const algoBtns = {};
      ['FCFS', 'SJF', 'SRTN', 'RR'].forEach((a) => {
        algoBtns[a] = api.addButton(a, 'ng7-btn-ghost' + (a === 'FCFS' ? ' active' : ''), () => {
          algo = a;
          Object.values(algoBtns).forEach((b) => b.classList.remove('active'));
          algoBtns[a].classList.add('active');
          if (a === 'SJF' || a === 'SRTN') triedSJF = true;
          if (triedFCFS && triedSJF) api.markSolved();
          compute();
        });
      });

      api.addSlider('קוונטום (RR q)', 1, 5, 2, 1, (v) => {
        quantum = v;
        compute();
      });

      function compute() {
        const list = procs.map((p) => ({ ...p, rem: p.burst, finish: 0 }));
        const slots = [];
        let time = 0;
        const totalBurst = list.reduce((s, x) => s + x.burst, 0);

        if (algo === 'FCFS' || algo === 'SJF') {
          const done = new Set();
          while (done.size < list.length) {
            const avail = list.filter((p) => !done.has(p.id) && p.arr <= time);
            if (!avail.length) { time++; continue; }
            avail.sort((a, b) => algo === 'SJF' ? (a.burst - b.burst || a.arr - b.arr) : (a.arr - b.arr));
            const cur = avail[0];
            slots.push({ id: cur.id, start: time, end: time + cur.burst, color: cur.color });
            time += cur.burst;
            cur.finish = time;
            done.add(cur.id);
          }
        } else if (algo === 'SRTN') {
          while (list.some((p) => p.rem > 0)) {
            const avail = list.filter((p) => p.rem > 0 && p.arr <= time);
            if (!avail.length) { time++; continue; }
            avail.sort((a, b) => a.rem - b.rem || a.arr - b.arr);
            const cur = avail[0];
            const last = slots[slots.length - 1];
            if (last && last.id === cur.id && last.end === time) last.end++;
            else slots.push({ id: cur.id, start: time, end: time + 1, color: cur.color });
            cur.rem--;
            time++;
            if (cur.rem === 0) cur.finish = time;
          }
        } else {
          const q = [];
          const pushed = new Set();
          while (list.some((p) => p.rem > 0)) {
            list.forEach((p) => { if (p.arr <= time && !pushed.has(p.id)) { q.push(p); pushed.add(p.id); } });
            if (!q.length) { time++; continue; }
            const cur = q.shift();
            const run = Math.min(quantum, cur.rem);
            slots.push({ id: cur.id, start: time, end: time + run, color: cur.color });
            time += run;
            cur.rem -= run;
            list.forEach((p) => { if (p.arr <= time && !pushed.has(p.id)) { q.push(p); pushed.add(p.id); } });
            if (cur.rem > 0) q.push(cur);
            else cur.finish = time;
          }
        }

        gantt = slots;
        avgTurn = list.reduce((s, p) => s + (p.finish - p.arr), 0) / list.length;
        avgWait = list.reduce((s, p) => s + (p.finish - p.arr - p.burst), 0) / list.length;

        api.setTelemetry([
          { label: 'אלגוריתם פעיל', val: algo + (algo === 'RR' ? ' (q=' + quantum + ')' : ''), color: P.indigo },
          { label: 'זמן המתנה ממוצע', val: avgWait.toFixed(2) + ' ms', color: avgWait <= 3.5 ? P.emeraldDark : P.amberDark },
          { label: 'זמן סבב ממוצע', val: avgTurn.toFixed(2) + ' ms', color: P.blue }
        ]);
      }
      compute();

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawText(ctx, 'תרשים Gantt חי — אלגוריתם ' + algo, 310, 26, { size: 14, weight: '900', color: P.ink });

          // Process Cards row
          procs.forEach((pr, i) => {
            const px = 26 + i * 146;
            K.drawCard(ctx, px, 48, 134, 58, { fill: '#ffffff', stroke: pr.color, r: 12 });
            K.drawPill(ctx, px + 10, 56, 40, 22, pr.id, pr.color, '#ffffff', 11);
            K.drawText(ctx, 'הגעה: ' + pr.arr, px + 92, 67, { size: 11, color: P.muted });
            K.drawText(ctx, 'זמן ריצה: ' + pr.burst + 'ms', px + 67, 92, { size: 11.5, weight: '800', color: P.ink });
          });

          // Gantt Chart Box
          K.drawCard(ctx, 24, 126, 572, 122, { fill: '#f8fafc', stroke: P.border, r: 14 });
          const maxT = gantt.length ? gantt[gantt.length - 1].end : 16;
          const scale = 532 / Math.max(1, maxT);
          const scanT = (t * 2.2) % maxT;

          gantt.forEach((s) => {
            const sx = 44 + s.start * scale;
            const sw = Math.max(8, (s.end - s.start) * scale - 2);
            const active = scanT >= s.start && scanT <= s.end;
            K.drawCard(ctx, sx, 150, sw, 56, { fill: s.color, stroke: active ? P.ink : '#ffffff', lineWidth: active ? 3 : 1.5, r: 8, shadow: active });
            if (sw >= 22) K.drawText(ctx, s.id, sx + sw / 2, 178, { size: 12, weight: '900', mono: true, color: '#ffffff' });
            K.drawText(ctx, String(s.start), sx, 224, { size: 10, mono: true, color: P.muted });
          });
          K.drawText(ctx, String(maxT), 44 + maxT * scale, 224, { size: 10, mono: true, color: P.muted });

          // Moving playhead
          const headX = 44 + scanT * scale;
          ctx.strokeStyle = P.rose;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(headX, 140);
          ctx.lineTo(headX, 214);
          ctx.stroke();

          K.drawCard(ctx, 24, 264, 572, 54, { fill: P.emeraldLight, stroke: P.emerald, r: 12 });
          K.drawText(ctx, 'זמן המתנה ממוצע: ' + avgWait.toFixed(2) + 'ms  |  זמן סבב (Turnaround) ממוצע: ' + avgTurn.toFixed(2) + 'ms', 310, 291, { size: 12.5, weight: '800', color: P.emeraldDark });
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 3 Simulations (3.1 - 3.6) — Memory Management & Virtual Memory
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // -------------------------------------------------------------------------
  // 3.1: Base & Limit Hardware Protection + Swapping & Compaction
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '3.1',
    chapter: 3,
    chapterTitleHe: 'פרק 3: ניהול זיכרון וזיכרון וירטואלי',
    titleHe: 'אוגרי Base & Limit, תרגום כתובות ודחיסת זיכרון',
    shortBriefingHe: 'שנו את הכתובת הלוגית ובדקו כיצד החומרה משווה מול אוגר ה-Limit לפני חיבור ה-Base. נסו גם לבצע דחיסת זיכרון (Compaction) לאיחוד חורים.',
    challengePromptHe: 'הזינו כתובת לוגית שחורגת מ-Limit (מעל 4096) כדי להפעיל מלכודת הגנה, ואז בצעו דחיסת זיכרון.',
    keyInsightHe: 'כל גישה לזיכרון נבדקת בחומרה: אם כתובת לוגית >= Limit מופעלת פסיקת חריגה (Trap); אחרת הכתובת הפיזית היא Base + Logical.',
    setup(api) {
      const base = 16384;
      const limit = 4096;
      let logical = 1200;
      let compacted = false;
      let sawTrap = false;

      api.addSlider('כתובת לוגית', 0, 6000, 1200, 200, (v) => {
        logical = v;
        if (logical >= limit) {
          sawTrap = true;
          api.playChime('alert');
          if (sawTrap && compacted) api.markSolved();
        }
        updateMeta();
      });

      api.addButton('בצע דחיסת זיכרון (Compaction)', 'ng7-btn-green', () => {
        compacted = !compacted;
        api.particles.burst(310, 250, P.emerald, 14);
        if (sawTrap && compacted) api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        const ok = logical < limit;
        api.setTelemetry([
          { label: 'בדיקת Limit', val: ok ? logical + ' < ' + limit : 'TRAP! חריגה', color: ok ? P.emeraldDark : P.rose },
          { label: 'כתובת פיזית', val: ok ? String(base + logical) : 'נחסם', color: ok ? P.blue : P.rose },
          { label: 'מצב קיטוע חיצוני', val: compacted ? 'מאוחד (חור 1)' : '3 חורים מפוצלים', color: compacted ? P.emeraldDark : P.amberDark }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const ok = logical < limit;

          // Top: Base & Limit hardware circuit
          K.drawCard(ctx, 22, 18, 576, 152, { fill: '#f8fafc', stroke: ok ? P.blue : P.rose, r: 14 });
          K.drawText(ctx, 'מעגל תרגום והגנה בחומרה: Base = ' + base + ' | Limit = ' + limit, 310, 38, { size: 12.5, weight: '900', color: P.ink });

          K.drawCard(ctx, 38, 66, 118, 62, { fill: P.blueLight, stroke: P.blue, r: 10 });
          K.drawText(ctx, 'כתובת לוגית', 97, 86, { size: 11, color: P.blue });
          K.drawText(ctx, String(logical), 97, 108, { size: 15, weight: '900', mono: true, color: P.ink });

          K.drawArrow(ctx, 158, 97, 198, 97, P.blue, 2.5);

          K.drawCard(ctx, 200, 62, 134, 70, { fill: ok ? P.emeraldLight : P.roseLight, stroke: ok ? P.emerald : P.rose, r: 12 });
          K.drawText(ctx, '< Limit ?', 267, 84, { size: 12.5, weight: '900', mono: true, color: P.ink });
          K.drawText(ctx, ok ? 'כן ✅' : 'לא! TRAP 🚨', 267, 110, { size: 13, weight: '900', color: ok ? P.emeraldDark : P.roseDark });

          K.drawArrow(ctx, 336, 97, 376, 97, ok ? P.emerald : P.rose, 2.5);

          K.drawCard(ctx, 378, 66, 90, 62, { fill: ok ? P.indigoLight : '#f1f5f9', stroke: ok ? P.indigo : '#cbd5e1', r: 10 });
          K.drawText(ctx, '+ Base', 423, 97, { size: 13, weight: '900', mono: true, color: ok ? P.indigo : P.subtle });

          K.drawArrow(ctx, 470, 97, 494, 97, ok ? P.indigo : '#cbd5e1', 2.5);

          K.drawCard(ctx, 496, 66, 88, 62, { fill: ok ? P.emerald : P.rose, stroke: ok ? P.emeraldDark : P.roseDark, r: 10 });
          K.drawText(ctx, ok ? String(base + logical) : 'FAULT', 540, 97, { size: 13, weight: '900', mono: true, color: '#ffffff' });

          // Bottom: Swapping & External Fragmentation
          K.drawCard(ctx, 22, 188, 576, 132, { fill: '#ffffff', stroke: P.border, r: 14 });
          K.drawText(ctx, compacted ? 'לאחר Compaction: כל המקום הפנוי אוחד לבלוק רציף אחד!' : 'קיטוע חיצוני (External Fragmentation): חורים קטנים מפוזרים בין תהליכים', 310, 210, { size: 12, weight: '800', color: compacted ? P.emeraldDark : P.amberDark });

          const blocks = compacted
            ? [
                { lbl: 'OS', w: 70, c: '#1e293b', tc: '#fff' },
                { lbl: 'P1', w: 110, c: P.blue, tc: '#fff' },
                { lbl: 'P2', w: 95, c: P.indigo, tc: '#fff' },
                { lbl: 'P3', w: 85, c: P.purple, tc: '#fff' },
                { lbl: 'חור פנוי מאוחד (180KB)', w: 180, c: P.emeraldLight, tc: P.emeraldDark }
              ]
            : [
                { lbl: 'OS', w: 70, c: '#1e293b', tc: '#fff' },
                { lbl: 'P1', w: 110, c: P.blue, tc: '#fff' },
                { lbl: 'חור 60KB', w: 60, c: P.amberLight, tc: P.amberDark },
                { lbl: 'P2', w: 95, c: P.indigo, tc: '#fff' },
                { lbl: 'חור 50KB', w: 50, c: P.amberLight, tc: P.amberDark },
                { lbl: 'P3', w: 85, c: P.purple, tc: '#fff' },
                { lbl: 'חור 70KB', w: 70, c: P.amberLight, tc: P.amberDark }
              ];
          let cx = 40;
          blocks.forEach((b) => {
            K.drawCard(ctx, cx, 232, b.w - 4, 62, { fill: b.c, stroke: '#cbd5e1', r: 8, shadow: false });
            K.drawText(ctx, b.lbl, cx + (b.w - 4) / 2, 263, { size: 10.5, weight: '800', color: b.tc });
            cx += b.w;
          });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 3.2: Virtual Address Splitter & Page Table (Present / R / M bits)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '3.2',
    chapter: 3,
    chapterTitleHe: 'פרק 3: ניהול זיכרון וזיכרון וירטואלי',
    titleHe: 'פיצול כתובת וירטואלית (Page + Offset) וטבלת דפים',
    shortBriefingHe: 'בחרו דף וירטואלי והיסט (Offset) וראו כיצד ה-MMU שולף את מספר המסגרת מטבלת הדפים, מעדכן את סיביות R ו-M, או מפעיל Page Fault.',
    challengePromptHe: 'גשו לדף שאינו בזיכרון (Present = 0, דף 2) כדי לחזות ב-Page Fault, ואז בצעו כתיבה לדף קיים (דף 1) כדי להדליק את סיבית M.',
    keyInsightHe: 'ה-Offset עובר לכתובת הפיזית ללא שינוי; רק מספר הדף (Page Number) מוחלף במספר המסגרת (Frame) מטבלת הדפים.',
    setup(api) {
      let pageNum = 1;
      let offset = 0x1A4;
      let isWrite = false;
      let sawFault = false;
      let sawDirty = false;
      const pageTable = [
        { p: 0, frame: 5, present: 1, R: 1, M: 0 },
        { p: 1, frame: 2, present: 1, R: 1, M: 0 },
        { p: 2, frame: -1, present: 0, R: 0, M: 0 },
        { p: 3, frame: 7, present: 1, R: 0, M: 1 }
      ];

      api.addSlider('מספר דף (Page #)', 0, 3, 1, 1, (v) => {
        pageNum = v;
        triggerAccess();
      });
      api.addButton('קריאה (Read)', 'ng7-btn-blue', () => { isWrite = false; triggerAccess(); });
      api.addButton('כתיבה (Write ➔ M=1)', 'ng7-btn-amber', () => { isWrite = true; triggerAccess(); });

      function triggerAccess() {
        const entry = pageTable[pageNum];
        if (entry.present) {
          entry.R = 1;
          if (isWrite) { entry.M = 1; sawDirty = true; }
          api.particles.burst(470, 170, P.emerald, 10);
        } else {
          sawFault = true;
          api.playChime('alert');
        }
        if (sawFault && sawDirty) api.markSolved();
        updateMeta();
      }

      function updateMeta() {
        const e = pageTable[pageNum];
        const va = '0x' + pageNum.toString(16).toUpperCase() + offset.toString(16).toUpperCase().padStart(3, '0');
        const pa = e.present ? ('0x' + e.frame.toString(16).toUpperCase() + offset.toString(16).toUpperCase().padStart(3, '0')) : 'PAGE FAULT!';
        api.setTelemetry([
          { label: 'כתובת וירטואלית', val: va, color: P.blue },
          { label: 'כתובת פיזית', val: pa, color: e.present ? P.emeraldDark : P.rose },
          { label: 'סיביות (P/R/M)', val: e.present + '/' + e.R + '/' + e.M, color: P.indigo }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const e = pageTable[pageNum];

          // Virtual Address Split Bar
          K.drawText(ctx, 'כתובת וירטואלית (16 ביט) = מספר דף (4 ביט) + היסט Offset (12 ביט)', 310, 26, { size: 12.5, weight: '900', color: P.ink });
          K.drawCard(ctx, 130, 46, 150, 44, { fill: P.indigoLight, stroke: P.indigo, r: 10 });
          K.drawText(ctx, 'Page = ' + pageNum + ' (' + pageNum.toString(2).padStart(4, '0') + ')', 205, 68, { size: 12, weight: '900', mono: true, color: P.indigo });
          K.drawCard(ctx, 286, 46, 204, 44, { fill: P.blueLight, stroke: P.blue, r: 10 });
          K.drawText(ctx, 'Offset = 0x' + offset.toString(16).toUpperCase(), 388, 68, { size: 12, weight: '900', mono: true, color: P.blue });

          // Page Table
          K.drawCard(ctx, 28, 114, 336, 198, { fill: '#f8fafc', stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'טבלת דפים (Page Table)', 196, 134, { size: 12.5, weight: '900', color: P.indigo });
          K.drawText(ctx, 'Page    Frame    P    R    M', 196, 156, { size: 11, mono: true, color: P.muted });

          pageTable.forEach((row, idx) => {
            const ry = 172 + idx * 32;
            const act = idx === pageNum;
            K.drawCard(ctx, 42, ry, 308, 26, {
              fill: act ? (row.present ? P.emeraldLight : P.roseLight) : '#ffffff',
              stroke: act ? (row.present ? P.emerald : P.rose) : '#e2e8f0',
              r: 7,
              shadow: false
            });
            const txt = '  ' + row.p + '         ' + (row.present ? row.frame : '-') + '        ' + row.present + '    ' + row.R + '    ' + row.M;
            K.drawText(ctx, txt, 196, ry + 13, { size: 12, mono: true, weight: act ? '900' : '700', color: P.ink });
          });

          // Output Physical Address Box
          K.drawArrow(ctx, 368, 210, 404, 210, e.present ? P.emerald : P.rose, 3);
          K.drawCard(ctx, 408, 134, 188, 154, { fill: e.present ? P.emeraldLight : P.roseLight, stroke: e.present ? P.emerald : P.rose, lineWidth: 2.5, r: 14 });
          if (e.present) {
            K.drawText(ctx, 'כתובת פיזית ב-RAM', 502, 160, { size: 12.5, weight: '900', color: P.emeraldDark });
            K.drawCard(ctx, 424, 182, 74, 42, { fill: P.emerald, stroke: P.emeraldDark, r: 8, shadow: false });
            K.drawText(ctx, 'F=' + e.frame, 461, 203, { size: 13, mono: true, weight: '900', color: '#ffffff' });
            K.drawCard(ctx, 502, 182, 80, 42, { fill: P.blue, stroke: P.indigo, r: 8, shadow: false });
            K.drawText(ctx, '0x1A4', 542, 203, { size: 12.5, mono: true, weight: '900', color: '#ffffff' });
            K.drawText(ctx, isWrite ? 'כתיבה ➔ סיבית M=1 (Dirty)' : 'קריאה ➔ סיבית R=1', 502, 254, { size: 11.5, weight: '800', color: P.ink });
          } else {
            K.drawText(ctx, '🚨 PAGE FAULT!', 502, 186, { size: 15, weight: '900', color: P.roseDark });
            K.drawText(ctx, 'סיבית Present = 0', 502, 216, { size: 12, mono: true, color: P.ink });
            K.drawText(ctx, 'פסיקה לקרנל לטעינה מהדיסק', 502, 246, { size: 11, color: P.roseDark });
          }
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 3.3: Parallel Associative TLB Lookup & Live EAT Calculator
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '3.3',
    chapter: 3,
    chapterTitleHe: 'פרק 3: ניהול זיכרון וזיכרון וירטואלי',
    titleHe: 'מטמון TLB מקבילי ומחשבון זמן גישה אפקטיבי (EAT)',
    shortBriefingHe: 'שגרו בקשת כתובת וצפו בחיפוש המקבילי בכל שורות ה-TLB. שנו את אחוז הפגיעה (α) כדי לראות כיצד TLB Hit מציל את הביצועים.',
    challengePromptHe: 'בדקו גם TLB Hit וגם TLB Miss והעלו את אחוז הפגיעה α ל-95% ומעלה כדי לראות את צניחת ה-EAT.',
    keyInsightHe: 'בפגיעה ב-TLB נדרשת גישת RAM אחת בלבד (TLB + RAM), ואילו בהחטאה נדרשות 2 גישות RAM (טבלת דפים + נתון).',
    setup(api) {
      let hitRate = 90;
      const tlbNs = 10;
      const ramNs = 100;
      let lastHit = true;
      let seenHit = false;
      let seenMiss = false;
      let pulse = 0;

      api.addSlider('אחוז פגיעה α (%)', 50, 99, 90, 1, (v) => {
        hitRate = v;
        if (hitRate >= 95 && seenHit && seenMiss) api.markSolved();
        updateMeta();
      });
      api.addButton('שגר TLB Hit ⚡', 'ng7-btn-green', () => {
        lastHit = true;
        seenHit = true;
        pulse = 0;
        if (hitRate >= 95 && seenHit && seenMiss) api.markSolved();
        updateMeta();
      });
      api.addButton('שגר TLB Miss 🐢', 'ng7-btn-amber', () => {
        lastHit = false;
        seenMiss = true;
        pulse = 0;
        if (hitRate >= 95 && seenHit && seenMiss) api.markSolved();
        updateMeta();
      });

      function calcEAT() {
        const a = hitRate / 100;
        return a * (tlbNs + ramNs) + (1 - a) * (tlbNs + 2 * ramNs);
      }

      function updateMeta() {
        const eat = calcEAT();
        api.setTelemetry([
          { label: 'EAT מחושב', val: eat.toFixed(1) + ' ns', color: eat <= 120 ? P.emeraldDark : P.amberDark },
          { label: 'עלות TLB Hit', val: (tlbNs + ramNs) + ' ns', color: P.emeraldDark },
          { label: 'עלות TLB Miss', val: (tlbNs + 2 * ramNs) + ' ns', color: P.rose }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          pulse = Math.min(1, pulse + dt * 1.4);

          K.drawText(ctx, 'EAT = α·(T_TLB + T_RAM) + (1-α)·(T_TLB + 2·T_RAM) = ' + calcEAT().toFixed(1) + ' ns', 310, 26, { size: 12.5, weight: '900', mono: true, color: P.indigo });

          // CPU -> TLB
          K.drawCard(ctx, 22, 108, 96, 84, { fill: P.blueLight, stroke: P.blue, r: 12 });
          K.drawText(ctx, 'CPU', 70, 138, { size: 14, weight: '900', mono: true, color: P.blue });
          K.drawText(ctx, lastHit ? 'Page #5' : 'Page #9', 70, 166, { size: 12, mono: true, weight: '800', color: P.ink });

          K.drawArrow(ctx, 120, 150, 162, 150, P.blue, 2.5);

          // Associative TLB Box
          K.drawCard(ctx, 166, 56, 178, 192, { fill: '#f8fafc', stroke: lastHit ? P.emerald : P.amber, lineWidth: 2.5, r: 14 });
          K.drawText(ctx, 'TLB (חיפוש מקבילי)', 255, 78, { size: 12.5, weight: '900', color: P.ink });
          const entries = [
            { p: 2, f: 14 }, { p: 5, f: 3 }, { p: 7, f: 9 }, { p: 11, f: 1 }
          ];
          entries.forEach((en, idx) => {
            const ey = 98 + idx * 34;
            const match = lastHit && en.p === 5;
            K.drawCard(ctx, 180, ey, 150, 26, { fill: match ? P.emerald : '#ffffff', stroke: match ? P.emeraldDark : '#cbd5e1', r: 7, shadow: false });
            K.drawText(ctx, 'P:' + en.p + '  ➔  F:' + en.f, 255, ey + 13, { size: 11.5, mono: true, weight: '800', color: match ? '#ffffff' : P.ink });
          });

          // Right Side: Fast Path (RAM) vs Slow Path (Page Table -> RAM)
          if (lastHit) {
            K.drawArrow(ctx, 346, 150, 444, 150, P.emerald, 3.5);
            K.drawPulseDot(ctx, 346, 150, 444, 150, pulse, P.emerald, 6);
            K.drawPill(ctx, 358, 118, 76, 22, 'HIT! 110ns', P.emeraldLight, P.emeraldDark, 10.5);
          } else {
            K.drawArrow(ctx, 346, 196, 444, 232, P.amber, 3);
            K.drawPulseDot(ctx, 346, 196, 444, 232, pulse, P.amber, 6);
            K.drawCard(ctx, 446, 200, 152, 66, { fill: P.amberLight, stroke: P.amber, r: 12 });
            K.drawText(ctx, 'טבלת דפים ב-RAM', 522, 224, { size: 11.5, weight: '900', color: P.amberDark });
            K.drawText(ctx, '+100ns נוספים!', 522, 248, { size: 11, mono: true, color: P.ink });
            K.drawArrow(ctx, 522, 198, 522, 174, P.amber, 2.5);
          }

          K.drawCard(ctx, 446, 86, 152, 86, { fill: P.emeraldLight, stroke: P.emerald, r: 14 });
          K.drawText(ctx, 'נתון ב-RAM', 522, 118, { size: 13, weight: '900', color: P.emeraldDark });
          K.drawText(ctx, lastHit ? 'גישת RAM אחת ✅' : '2 גישות RAM (Miss)', 522, 146, { size: 11.5, weight: '700', color: P.ink });

          // EAT visual bar
          K.drawCard(ctx, 22, 276, 576, 42, { fill: '#f8fafc', stroke: P.border, r: 10 });
          const barW = Math.min(540, (calcEAT() / 220) * 540);
          K.drawCard(ctx, 38, 286, barW, 22, { fill: calcEAT() <= 125 ? P.emerald : P.amber, r: 8, shadow: false });
          K.drawText(ctx, 'זמן גישה אפקטיבי: ' + calcEAT().toFixed(1) + 'ns (מתוך 210ns ללא TLB)', 310, 297, { size: 11.5, weight: '900', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 3.4: Page Replacement Arena Part 1 (OPT, FIFO + Belady's Anomaly, 2nd Chance)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '3.4',
    chapter: 3,
    chapterTitleHe: 'פרק 3: ניהול זיכרון וזיכרון וירטואלי',
    titleHe: 'החלפת דפים: OPT, FIFO (אנומליית Belady) ו-Second Chance',
    shortBriefingHe: 'השוו בין OPT ל-FIFO על סדרת הבלאדי הקלאסית (1,2,3,4,1,2,5,1,2,3,4,5). העלו את מספר המסגרות מ-3 ל-4 ב-FIFO וראו את אנומליית Belady קורת מול העיניים!',
    challengePromptHe: 'במצב FIFO, השוו בין 3 מסגרות (9 החטאות) ל-4 מסגרות (10 החטאות!) כדי להוכיח את אנומליית Belady.',
    keyInsightHe: 'ב-FIFO הוספת מסגרות זיכרון עלולה להעלות את מספר ה-Page Faults (אנומליית Belady: 9 ➔ 10), תופעה שלא תיתכן באלגוריתמי מחסנית כמו OPT ו-LRU.',
    setup(api) {
      const refStr = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
      let algo = 'FIFO';
      let numFrames = 3;
      let saw3 = false;
      let saw4 = false;
      let history = [];
      let totalFaults = 0;

      const bFIFO = api.addButton('FIFO', 'ng7-btn-ghost active', () => setAlgo('FIFO', bFIFO));
      const bOPT = api.addButton('OPT (אופטימלי)', 'ng7-btn-ghost', () => setAlgo('OPT', bOPT));
      const bSC = api.addButton('Second Chance', 'ng7-btn-ghost', () => setAlgo('SC', bSC));

      function setAlgo(a, btn) {
        algo = a;
        [bFIFO, bOPT, bSC].forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        runSim();
      }

      api.addButton('3 מסגרות', 'ng7-btn-blue', () => {
        numFrames = 3;
        if (algo === 'FIFO') saw3 = true;
        runSim();
      });
      api.addButton('4 מסגרות (Belady!)', 'ng7-btn-amber', () => {
        numFrames = 4;
        if (algo === 'FIFO') saw4 = true;
        runSim();
      });

      function runSim() {
        const frames = [];
        const rBits = [];
        let ptr = 0;
        let faults = 0;
        history = [];

        refStr.forEach((pg, idx) => {
          const hitIdx = frames.indexOf(pg);
          if (hitIdx !== -1) {
            rBits[hitIdx] = 1;
            history.push({ pg, frames: frames.slice(), fault: false });
          } else {
            faults++;
            if (frames.length < numFrames) {
              frames.push(pg);
              rBits.push(1);
            } else if (algo === 'FIFO') {
              frames[ptr] = pg;
              ptr = (ptr + 1) % numFrames;
            } else if (algo === 'OPT') {
              let farthest = -1, victim = 0;
              for (let f = 0; f < frames.length; f++) {
                const nextUse = refStr.indexOf(frames[f], idx + 1);
                if (nextUse === -1) { victim = f; break; }
                if (nextUse > farthest) { farthest = nextUse; victim = f; }
              }
              frames[victim] = pg;
            } else {
              while (rBits[ptr] === 1) {
                rBits[ptr] = 0;
                ptr = (ptr + 1) % numFrames;
              }
              frames[ptr] = pg;
              rBits[ptr] = 1;
              ptr = (ptr + 1) % numFrames;
            }
            history.push({ pg, frames: frames.slice(), fault: true });
          }
        });
        totalFaults = faults;
        if (algo === 'FIFO' && numFrames === 3) saw3 = true;
        if (algo === 'FIFO' && numFrames === 4) saw4 = true;
        if (saw3 && saw4) api.markSolved();

        api.setTelemetry([
          { label: 'אלגוריתם', val: algo, color: P.indigo },
          { label: 'מספר מסגרות', val: String(numFrames), color: P.blue },
          { label: 'סה"כ Page Faults', val: String(totalFaults), color: totalFaults >= 10 ? P.rose : P.emeraldDark }
        ]);
      }
      runSim();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawText(ctx, 'סדרת הגישות: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5   (' + algo + ' עם ' + numFrames + ' מסגרות)', 310, 26, { size: 12.5, weight: '900', color: P.ink });

          const colW = 46;
          const startX = 34;
          history.forEach((step, i) => {
            const x = startX + i * colW;
            // Requested Page Header
            K.drawCard(ctx, x, 48, 40, 30, { fill: step.fault ? P.roseLight : P.emeraldLight, stroke: step.fault ? P.rose : P.emerald, r: 8, shadow: false });
            K.drawText(ctx, String(step.pg), x + 20, 63, { size: 13, mono: true, weight: '900', color: P.ink });

            // Frame slots
            for (let f = 0; f < numFrames; f++) {
              const fy = 88 + f * 38;
              const val = step.frames[f];
              K.drawCard(ctx, x, fy, 40, 32, { fill: val !== undefined ? '#ffffff' : '#f1f5f9', stroke: val === step.pg ? P.blue : '#cbd5e1', lineWidth: val === step.pg ? 2.5 : 1.5, r: 7, shadow: false });
              if (val !== undefined) {
                K.drawText(ctx, String(val), x + 20, fy + 16, { size: 13, mono: true, weight: '800', color: val === step.pg ? P.blue : P.ink });
              }
            }

            // Fault / Hit badge
            const by = 88 + numFrames * 38 + 8;
            K.drawText(ctx, step.fault ? 'PF' : '✓', x + 20, by + 10, { size: 11.5, weight: '900', mono: true, color: step.fault ? P.rose : P.emeraldDark });
          });

          const isBelady = algo === 'FIFO' && numFrames === 4;
          K.drawCard(ctx, 24, 274, 572, 48, { fill: isBelady ? P.roseLight : P.blueLight, stroke: isBelady ? P.rose : P.blue, r: 12 });
          K.drawText(ctx, isBelady ? '🚨 אנומליית Belady! עם 4 מסגרות קיבלנו 10 Page Faults — יותר מאשר עם 3 מסגרות (9)!' : 'סה"כ Page Faults: ' + totalFaults + ' מתוך 12 גישות (' + (12 - totalFaults) + ' פגיעות Hit)', 310, 298, { size: 12, weight: '800', color: isBelady ? P.roseDark : P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 3.5: Page Replacement Part 2 — Clock, Aging (8-bit Shift) & WSClock
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '3.5',
    chapter: 3,
    chapterTitleHe: 'פרק 3: ניהול זיכרון וזיכרון וירטואלי',
    titleHe: 'מחוג Clock, אלגוריתם Aging (הזזה ימינה) ו-WSClock',
    shortBriefingHe: 'סובבו את מחוג השעון ב-Clock/WSClock כדי לפנות דף (איפוס ביט R מ-1 ל-0 או פינוי כש-R=0), או הפעילו פעימת Aging לצפייה בהזזת מוני ה-8 ביט.',
    challengePromptHe: 'סובבו את מחוג השעון עד לפינוי דף אחד וגם הפעילו פעימת Aging כדי לראות הזזה של ביט R ל-MSB.',
    keyInsightHe: 'ב-Clock מאפסים R=1 וממשיכים עד שמוצאים R=0; ב-Aging מזיזים את מונה הדף ימינה (>>1) ומזריקים את R לביט השמאלי ביותר (MSB).',
    setup(api) {
      let mode = 'CLOCK';
      let hand = 0;
      const pages = [
        { id: 'P1', R: 1, M: 0, age: 0b10100000 },
        { id: 'P2', R: 1, M: 1, age: 0b01000000 },
        { id: 'P3', R: 0, M: 0, age: 0b00100000 },
        { id: 'P4', R: 1, M: 0, age: 0b11000000 },
        { id: 'P5', R: 0, M: 1, age: 0b00010000 },
        { id: 'P6', R: 1, M: 0, age: 0b01100000 }
      ];
      let msg = 'לחצו "סובב מחוג" לבדיקת הדף הנוכחי, או עברו ל-Aging';
      let evicted = false;
      let aged = false;

      const bClk = api.addButton('Clock / WSClock', 'ng7-btn-ghost active', () => { mode = 'CLOCK'; bClk.classList.add('active'); bAge.classList.remove('active'); });
      const bAge = api.addButton('Aging (8-bit)', 'ng7-btn-ghost', () => { mode = 'AGING'; bAge.classList.add('active'); bClk.classList.remove('active'); });

      api.addButton('סובב מחוג / פעימת שעון ⏱', 'ng7-btn-blue', () => {
        if (mode === 'CLOCK') {
          const cur = pages[hand];
          if (cur.R === 1) {
            cur.R = 0;
            msg = cur.id + ': סיבית R הייתה 1 ➔ מאפסים ל-0 ונותנים הזדמנות שנייה!';
            hand = (hand + 1) % pages.length;
          } else {
            msg = '🎯 ' + cur.id + ' נבחר לפינוי (R=0)' + (cur.M ? ' — מלוכלך (M=1), מתזמנים כתיבה לדיסק!' : ' — נקי, פינוי מיידי!');
            cur.R = 1;
            cur.M = 0;
            evicted = true;
            api.particles.burst(195, 165, P.emerald, 14);
            hand = (hand + 1) % pages.length;
          }
        } else {
          pages.forEach((pg) => {
            pg.age = (pg.age >> 1) | (pg.R << 7);
            pg.R = Math.random() > 0.5 ? 1 : 0;
          });
          aged = true;
          msg = 'פעימת Aging: כל מוני ה-8 ביט הוזזו ימינה (>> 1) וסיבית R הוכנסה ל-MSB!';
        }
        if (evicted && aged) api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        const minPg = pages.reduce((a, b) => (a.age < b.age ? a : b));
        api.setTelemetry([
          { label: 'מצב נוכחי', val: mode, color: P.indigo },
          { label: 'המחוג מצביע על', val: pages[hand].id, color: P.blue },
          { label: 'מועמד Aging לפינוי', val: minPg.id, color: P.rose }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Left: Circular Clock Dial
          const cx = 178, cy = 152, R = 92;
          ctx.beginPath();
          ctx.arc(cx, cy, R, 0, Math.PI * 2);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 3;
          ctx.stroke();

          // Clock Hand
          const hang = -Math.PI / 2 + (hand * Math.PI * 2) / pages.length;
          K.drawArrow(ctx, cx, cy, cx + Math.cos(hang) * (R - 28), cy + Math.sin(hang) * (R - 28), P.rose, 3.5);
          ctx.beginPath();
          ctx.arc(cx, cy, 8, 0, Math.PI * 2);
          ctx.fillStyle = P.rose;
          ctx.fill();

          pages.forEach((pg, i) => {
            const ang = -Math.PI / 2 + (i * Math.PI * 2) / pages.length;
            const px = cx + Math.cos(ang) * R;
            const py = cy + Math.sin(ang) * R;
            const act = i === hand;
            K.drawCard(ctx, px - 28, py - 20, 56, 40, {
              fill: act ? P.indigo : pg.R === 0 ? P.emeraldLight : '#ffffff',
              stroke: act ? P.amber : P.indigo,
              lineWidth: act ? 3 : 1.5,
              r: 10
            });
            K.drawText(ctx, pg.id, px, py - 6, { size: 11, weight: '900', mono: true, color: act ? '#ffffff' : P.ink });
            K.drawText(ctx, 'R=' + pg.R + ' M=' + pg.M, px, py + 10, { size: 9.5, mono: true, color: act ? '#e0e7ff' : P.muted });
          });

          // Right: Aging 8-bit Counters Table
          K.drawCard(ctx, 326, 22, 274, 240, { fill: '#f8fafc', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'מוני Aging (8-bit Shift Register)', 463, 44, { size: 12.5, weight: '900', color: P.blue });
          const minAge = Math.min.apply(null, pages.map((x) => x.age));
          pages.forEach((pg, i) => {
            const ry = 66 + i * 31;
            const isMin = pg.age === minAge;
            K.drawCard(ctx, 340, ry, 246, 25, { fill: isMin ? P.roseLight : '#ffffff', stroke: isMin ? P.rose : '#e2e8f0', r: 7, shadow: false });
            const bin = pg.age.toString(2).padStart(8, '0');
            K.drawText(ctx, pg.id + '  [' + bin + ']  (' + pg.age + ')', 463, ry + 12.5, { size: 11.5, mono: true, weight: isMin ? '900' : '700', color: isMin ? P.roseDark : P.ink });
          });

          K.drawCard(ctx, 22, 276, 578, 46, { fill: P.amberLight, stroke: P.amber, r: 12 });
          K.drawText(ctx, msg, 311, 299, { size: 11.5, weight: '800', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 3.6: Copy-on-Write (COW) on fork() & Thrashing Utilization Curve
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '3.6',
    chapter: 3,
    chapterTitleHe: 'פרק 3: ניהול זיכרון וזיכרון וירטואלי',
    titleHe: 'Copy-on-Write (COW) ב-fork() ועקומת Thrashing',
    shortBriefingHe: 'ראו כיצד אב ובן משתפים את אותן מסגרות זיכרון (Read-Only) אחרי fork(), ורק בעת כתיבה משוכפל הדף הספציפי. בדקו גם כיצד עומס יתר גורם ל-Thrashing.',
    challengePromptHe: 'לחצו על "תהליך הבן כותב לדף 2" כדי להפעיל Copy-on-Write, והעלו את מספר התהליכים מעבר ל-9 כדי לזהות Thrashing.',
    keyInsightHe: 'Copy-on-Write חוסך העתקת זיכרון מיותרת ב-fork(); אך אם סך ה-Working Sets עולה על ה-RAM הפיזי, המערכת קורסת ל-Thrashing.',
    setup(api) {
      let cowSplit = false;
      let multiDeg = 5;

      api.addButton('תהליך הבן כותב לדף 2 (COW!) ✍️', 'ng7-btn-amber', () => {
        cowSplit = !cowSplit;
        api.particles.burst(190, 175, P.amber, 16);
        if (cowSplit && multiDeg >= 9) api.markSolved();
        updateMeta();
      });

      api.addSlider('ריבוי תכנות (Thrashing N)', 1, 12, 5, 1, (v) => {
        multiDeg = v;
        if (cowSplit && multiDeg >= 9) api.markSolved();
        updateMeta();
      });

      function cpuUtil(n) {
        if (n <= 7) return 18 + n * 10.5;
        return Math.max(8, 91.5 - Math.pow(n - 7, 2.2) * 5.2);
      }

      function updateMeta() {
        const u = cpuUtil(multiDeg);
        api.setTelemetry([
          { label: 'מסגרות פיזיות ב-COW', val: cowSplit ? '4 (דף 2 שוכפל)' : '3 (שיתוף מלא)', color: P.indigo },
          { label: 'ניצולת מעבד (N=' + multiDeg + ')', val: u.toFixed(0) + '%', color: multiDeg >= 9 ? P.rose : P.emeraldDark },
          { label: 'מצב מערכת', val: multiDeg >= 9 ? 'THRASHING!' : 'יציב', color: multiDeg >= 9 ? P.rose : P.emeraldDark }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Left: Copy-on-Write diagram
          K.drawCard(ctx, 18, 18, 290, 302, { fill: '#f8fafc', stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'Copy-on-Write אחרי fork()', 163, 38, { size: 13, weight: '900', color: P.indigo });

          // Parent & Child boxes
          K.drawText(ctx, 'אב (Parent)', 66, 68, { size: 11.5, weight: '800', color: P.blue });
          K.drawText(ctx, 'בן (Child)', 260, 68, { size: 11.5, weight: '800', color: P.purple });
          K.drawText(ctx, 'RAM פיזי', 163, 68, { size: 11.5, weight: '800', color: P.emeraldDark });

          for (let i = 0; i < 3; i++) {
            const y = 92 + i * 58;
            K.drawCard(ctx, 32, y, 66, 36, { fill: P.blueLight, stroke: P.blue, r: 8, shadow: false });
            K.drawText(ctx, 'דף ' + (i + 1), 65, y + 18, { size: 11, weight: '800', color: P.ink });

            K.drawCard(ctx, 228, y, 66, 36, { fill: P.purpleLight, stroke: P.purple, r: 8, shadow: false });
            K.drawText(ctx, 'דף ' + (i + 1), 261, y + 18, { size: 11, weight: '800', color: P.ink });

            K.drawCard(ctx, 126, y, 74, 36, { fill: (cowSplit && i === 1) ? P.emeraldLight : '#ffffff', stroke: P.emerald, r: 8, shadow: false });
            K.drawText(ctx, 'F' + (i + 1) + (cowSplit && i === 1 ? ' RW' : ' RO'), 163, y + 18, { size: 11, mono: true, weight: '800', color: P.emeraldDark });

            K.drawArrow(ctx, 100, y + 18, 124, y + 18, P.blue, 2);
            if (!(cowSplit && i === 1)) {
              K.drawArrow(ctx, 226, y + 18, 202, y + 18, P.purple, 2);
            }
          }
          if (cowSplit) {
            K.drawCard(ctx, 126, 264, 74, 38, { fill: P.amberLight, stroke: P.amber, lineWidth: 2.5, r: 8 });
            K.drawText(ctx, 'F4 (עותק)', 163, 283, { size: 10.5, weight: '900', color: P.amberDark });
            K.drawArrow(ctx, 261, 188, 202, 280, P.amber, 2.5);
          }

          // Right: Thrashing Curve
          K.drawCard(ctx, 320, 18, 282, 302, { fill: '#ffffff', stroke: multiDeg >= 9 ? P.rose : P.border, r: 14 });
          K.drawText(ctx, 'עקומת Thrashing (קריסת מעבד)', 461, 38, { size: 13, weight: '900', color: multiDeg >= 9 ? P.roseDark : P.ink });

          const gx = 352, gy = 66, gw = 224, gh = 176;
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh);
          ctx.stroke();

          ctx.beginPath();
          for (let n = 1; n <= 12; n++) {
            const x = gx + ((n - 1) / 11) * gw;
            const y = gy + gh - (cpuUtil(n) / 100) * gh;
            if (n === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = P.blue;
          ctx.lineWidth = 3;
          ctx.stroke();

          const cx = gx + ((multiDeg - 1) / 11) * gw;
          const cy = gy + gh - (cpuUtil(multiDeg) / 100) * gh;
          ctx.beginPath();
          ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
          ctx.fillStyle = multiDeg >= 9 ? P.rose : P.emerald;
          ctx.fill();

          K.drawText(ctx, multiDeg >= 9 ? '🚨 Thrashing! רוב הזמן מבוזבז על החלפות דפים' : 'אזור עבודה תקין — Working Sets נכנסים ב-RAM', 461, 286, { size: 11, weight: '800', color: multiDeg >= 9 ? P.roseDark : P.emeraldDark });
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 4 Simulations (4.1 - 4.5) — File Systems, Inodes, FDT/SFT & fsck
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // -------------------------------------------------------------------------
  // 4.1: File Allocation Methods (Contiguous, Linked, FAT, Inode)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '4.1',
    chapter: 4,
    chapterTitleHe: 'פרק 4: מערכות קבצים',
    titleHe: 'שיטות הקצאת בלוקים: רציפה, רשימה מקושרת, FAT ו-Inode',
    shortBriefingHe: 'בחרו שיטת הקצאה וקפצו לבלוק הלוגי #4 בקובץ כדי לראות כמה גישות דיסק נדרשות בכל שיטה.',
    challengePromptHe: 'השוו קריאה ישירה של בלוק #4 בשיטת רשימה מקושרת (5 גישות דיסק!) לעומת Inode (גישה אחת ישירה!).',
    keyInsightHe: 'רשימה מקושרת בדיסק דורשת O(n) גישות לגישה אקראית; FAT מעבירה את השרשרת ל-RAM, ו-Inode שומר מצביעים ישירים רק לקבצים פתוחים.',
    setup(api) {
      let method = 'LINKED';
      let targetIdx = 4;
      let sawLinked = true;
      let sawInode = false;

      const btns = {};
      [
        ['CONTIG', 'הקצאה רציפה'],
        ['LINKED', 'רשימה מקושרת'],
        ['FAT', 'טבלת FAT'],
        ['INODE', 'מבנה Inode']
      ].forEach(([m, lbl]) => {
        btns[m] = api.addButton(lbl, 'ng7-btn-ghost' + (m === 'LINKED' ? ' active' : ''), () => {
          method = m;
          Object.values(btns).forEach((b) => b.classList.remove('active'));
          btns[m].classList.add('active');
          if (m === 'LINKED') sawLinked = true;
          if (m === 'INODE') sawInode = true;
          if (sawLinked && sawInode) api.markSolved();
          updateMeta();
        });
      });

      api.addSlider('אינדקס בלוק לוגי לקריאה', 0, 4, 4, 1, (v) => {
        targetIdx = v;
        updateMeta();
      });

      function diskReads() {
        if (method === 'LINKED') return targetIdx + 1;
        return 1;
      }

      function updateMeta() {
        api.setTelemetry([
          { label: 'שיטת הקצאה', val: method, color: P.indigo },
          { label: 'גישות דיסק לבלוק #' + targetIdx, val: String(diskReads()), color: diskReads() > 1 ? P.rose : P.emeraldDark },
          { label: 'גישה אקראית', val: method === 'LINKED' ? 'O(n) איטית' : 'O(1) מהירה', color: method === 'LINKED' ? P.rose : P.emeraldDark }
        ]);
      }
      updateMeta();

      const chain = [2, 7, 13, 19, 25];
      const contig = [4, 5, 6, 7, 8];

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawText(ctx, 'מפת 28 בלוקים בדיסק — קריאת בלוק לוגי #' + targetIdx + ' בשיטת ' + method, 310, 26, { size: 13, weight: '900', color: P.ink });

          const blocks = method === 'CONTIG' ? contig : chain;
          const cols = 7;
          for (let i = 0; i < 28; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = 44 + col * 78;
            const y = 52 + row * 52;
            const posInFile = blocks.indexOf(i);
            const isTarget = posInFile === targetIdx;
            const isVisited = method === 'LINKED' && posInFile !== -1 && posInFile <= targetIdx;
            const fill = isTarget ? P.emerald : isVisited ? P.amberLight : posInFile !== -1 ? P.blueLight : '#f8fafc';
            const stroke = isTarget ? P.emeraldDark : isVisited ? P.amber : posInFile !== -1 ? P.blue : '#cbd5e1';
            K.drawCard(ctx, x, y, 66, 40, { fill, stroke, lineWidth: isTarget ? 3 : 1.5, r: 8, shadow: isTarget });
            K.drawText(ctx, 'B' + i, x + 33, y + 14, { size: 11, mono: true, weight: '900', color: isTarget ? '#ffffff' : P.ink });
            if (posInFile !== -1) {
              K.drawText(ctx, 'חלק #' + posInFile, x + 33, y + 30, { size: 9.5, weight: '700', color: isTarget ? '#ecfdf5' : P.blue });
            }
          }

          K.drawCard(ctx, 24, 268, 572, 52, { fill: method === 'LINKED' ? P.roseLight : P.emeraldLight, stroke: method === 'LINKED' ? P.rose : P.emerald, r: 12 });
          const note =
            method === 'CONTIG' ? 'הקצאה רציפה: קפיצה ישירה ל-Start + ' + targetIdx + ' (מהיר מאוד, אך סובל מקיטוע חיצוני)' :
            method === 'LINKED' ? 'רשימה מקושרת: חייבים לקרוא מהדיסק ' + (targetIdx + 1) + ' בלוקים בשרשרת כדי להגיע לבלוק #' + targetIdx + '!' :
            method === 'FAT' ? 'FAT: מדלגים על השרשרת ב-RAM וקוראים מהדיסק ישירות את B' + blocks[targetIdx] + ' (אך כל הטבלה תופסת RAM!)' :
            'Inode: מצביע ישיר #' + targetIdx + ' מוביל מיד אל B' + blocks[targetIdx] + ' — גישה O(1) ובזכרון רק קבצים פתוחים!';
          K.drawText(ctx, note, 310, 294, { size: 11.5, weight: '800', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 4.2: Free Space Management (Bitmap vs Free List) & Block Size Trade-Off
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '4.2',
    chapter: 4,
    chapterTitleHe: 'פרק 4: מערכות קבצים',
    titleHe: 'ניהול מקום פנוי (Bitmap מול Free List) וגודל בלוק',
    shortBriefingHe: 'הקצו או מחקו קבצים וראו כיצד מפת הביטים (Bitmap) מתעדכנת. הזיזו את סליידר גודל הבלוק כדי לצפות בטרייד-אוף בין קיטוע פנימי לקצב העברה.',
    challengePromptHe: 'שנו את גודל הבלוק ל-16KB ובצעו הקצאת בלוק חדש כדי לראות את ההשפעה על הבזבוז הפנימי.',
    keyInsightHe: 'בלוקים גדולים מעלים את קצב הקריאה הרציפה אך מגדילים את הקיטוע הפנימי (חצי בלוק מבוזבז בממוצע לכל קובץ).',
    setup(api) {
      const bitmap = [1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 1];
      let blockKB = 4;
      let allocatedOnce = false;

      api.addButton('הקצה בלוק פנוי ➕', 'ng7-btn-blue', () => {
        const idx = bitmap.indexOf(0);
        if (idx !== -1) { bitmap[idx] = 1; allocatedOnce = true; }
        if (allocatedOnce && blockKB >= 16) api.markSolved();
        updateMeta();
      });
      api.addButton('שחרר בלוק תפוס 🗑', 'ng7-btn-amber', () => {
        const idx = bitmap.lastIndexOf(1);
        if (idx > 0) bitmap[idx] = 0;
        updateMeta();
      });
      api.addSlider('גודל בלוק (KB)', 1, 16, 4, 1, (v) => {
        blockKB = v;
        if (allocatedOnce && blockKB >= 16) api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        const free = bitmap.filter((b) => b === 0).length;
        const avgWaste = (blockKB / 2).toFixed(1);
        const speed = Math.round(45 + Math.log2(blockKB) * 32);
        api.setTelemetry([
          { label: 'בלוקים פנויים', val: free + ' / 16', color: P.emeraldDark },
          { label: 'בזבוז פנימי ממוצע', val: avgWaste + ' KB/קובץ', color: blockKB >= 12 ? P.rose : P.amberDark },
          { label: 'קצב העברה יחסי', val: speed + ' MB/s', color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Top: Bitmap Visualization
          K.drawCard(ctx, 20, 18, 580, 118, { fill: '#f8fafc', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'מפת ביטים (Bitmap): 1 = תפוס, 0 = פנוי', 310, 38, { size: 13, weight: '900', color: P.blue });
          bitmap.forEach((bit, i) => {
            const x = 34 + i * 34.5;
            K.drawCard(ctx, x, 58, 30, 44, { fill: bit ? P.indigo : P.emeraldLight, stroke: bit ? P.indigo : P.emerald, r: 7, shadow: false });
            K.drawText(ctx, String(bit), x + 15, 76, { size: 13, mono: true, weight: '900', color: bit ? '#ffffff' : P.emeraldDark });
            K.drawText(ctx, String(i), x + 15, 94, { size: 9, mono: true, color: bit ? '#c7d2fe' : P.muted });
          });

          // Bottom: Block Size Trade-off Bars
          K.drawCard(ctx, 20, 154, 580, 166, { fill: '#ffffff', stroke: P.border, r: 14 });
          K.drawText(ctx, 'טרייד-אוף גודל בלוק: ' + blockKB + ' KB (לדוגמה עבור קובץ של 2KB)', 310, 178, { size: 13, weight: '900', color: P.ink });

          // Bar 1: Throughput
          const thW = Math.min(360, ((45 + Math.log2(blockKB) * 32) / 180) * 360);
          K.drawText(ctx, 'קצב קריאה רציפה', 515, 222, { size: 11.5, weight: '800', color: P.blue });
          K.drawCard(ctx, 44, 208, 370, 26, { fill: '#f1f5f9', r: 8, shadow: false });
          K.drawCard(ctx, 44, 208, thW, 26, { fill: P.blue, r: 8, shadow: false });

          // Bar 2: Internal Fragmentation
          const wastePct = Math.max(0, ((blockKB - 2) / blockKB));
          const wBar = Math.max(18, wastePct * 360);
          K.drawText(ctx, 'קיטוע פנימי (בזבוז)', 515, 270, { size: 11.5, weight: '800', color: P.rose });
          K.drawCard(ctx, 44, 256, 370, 26, { fill: '#f1f5f9', r: 8, shadow: false });
          K.drawCard(ctx, 44, 256, wBar, 26, { fill: wastePct > 0.6 ? P.rose : P.amber, r: 8, shadow: false });
          K.drawText(ctx, Math.round(wastePct * 100) + '% מהבלוק מבוזבז', 224, 269, { size: 11, weight: '900', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 4.3: Interactive Inode Pointers & /usr/ast/mbox Path Resolution
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '4.3',
    chapter: 4,
    chapterTitleHe: 'פרק 4: מערכות קבצים',
    titleHe: 'מצביעי Inode (ישיר ועקיף) ופענוח הנתיב /usr/ast/mbox',
    shortBriefingHe: 'חקרו את מבנה ה-Inode (12 מצביעים ישירים + עקיף בודד/כפול/משולש) והריצו צעד-אחר-צעד את פענוח הנתיב /usr/ast/mbox מהשורש.',
    challengePromptHe: 'השלימו את פענוח הנתיב /usr/ast/mbox עד לשלב 4 (מציאת Inode של mbox).',
    keyInsightHe: 'שמות הקבצים אינם שמורים בתוך ה-Inode אלא בטבלאות הספריות (שם ➔ מספר Inode), ופענוח נתיב מדלג שלב-אחר-שלב מהשורש (/).',
    setup(api) {
      let pathStep = 0;
      let blockKB = 4;
      const ptrBytes = 4;

      const STEPS = [
        'שלב 1: קריאת Inode השורש (/) ומציאת בלוק הספרייה של /',
        'שלב 2: חיפוש "usr" בתיקיית השורש ➔ מצביע ל-Inode #6',
        'שלב 3: קריאת תיקיית usr וחיפוש "ast" ➔ מצביע ל-Inode #26',
        'שלב 4: קריאת תיקיית ast וחיפוש "mbox" ➔ נמצא Inode #60 של הקובץ!'
      ];

      api.addButton('פענח שלב הבא ב-/usr/ast/mbox ⏭', 'ng7-btn-blue', () => {
        pathStep = (pathStep + 1) % 4;
        if (pathStep === 3) api.markSolved();
        updateMeta();
      });
      api.addSlider('גודל בלוק (KB)', 1, 8, 4, 1, (v) => {
        blockKB = v;
        updateMeta();
      });

      function calcMaxGB() {
        const B = blockKB * 1024;
        const k = B / ptrBytes;
        const blocks = 12 + k + k * k + k * k * k;
        return (blocks * B) / (1024 * 1024 * 1024);
      }

      function updateMeta() {
        const k = (blockKB * 1024) / ptrBytes;
        const gb = calcMaxGB();
        api.setTelemetry([
          { label: 'מצביעים בבלוק (k)', val: String(k), color: P.indigo },
          { label: 'גודל קובץ מקסימלי', val: gb > 1024 ? (gb / 1024).toFixed(1) + ' TB' : gb.toFixed(1) + ' GB', color: P.emeraldDark },
          { label: 'שלב פענוח נתיב', val: (pathStep + 1) + ' / 4', color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Top: Path Resolution /usr/ast/mbox
          K.drawCard(ctx, 20, 18, 580, 114, { fill: '#f0f9ff', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'פענוח נתיב היררכי: /usr/ast/mbox', 310, 36, { size: 13, weight: '900', color: P.blue });
          const hops = [
            { lbl: 'Root /', sub: 'Inode #2' },
            { lbl: 'usr/', sub: 'Inode #6' },
            { lbl: 'ast/', sub: 'Inode #26' },
            { lbl: 'mbox', sub: 'Inode #60' }
          ];
          hops.forEach((h, i) => {
            const x = 38 + i * 144;
            const act = i === pathStep;
            const done = i < pathStep;
            K.drawCard(ctx, x, 54, 114, 56, { fill: act ? P.indigo : done ? P.emeraldLight : '#ffffff', stroke: act ? P.amber : P.blue, lineWidth: act ? 3 : 1.5, r: 10 });
            K.drawText(ctx, h.lbl, x + 57, 74, { size: 12.5, mono: true, weight: '900', color: act ? '#ffffff' : P.ink });
            K.drawText(ctx, h.sub, x + 57, 94, { size: 10.5, mono: true, color: act ? '#e0e7ff' : P.muted });
            if (i < 3) K.drawArrow(ctx, x + 116, 82, x + 142, 82, done ? P.emerald : P.blue, 2.5);
          });

          // Bottom: Inode Pointer Tiers
          K.drawCard(ctx, 20, 148, 580, 122, { fill: '#f8fafc', stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'מבנה מצביעי Inode (בלוק ' + blockKB + 'KB, מצביע 4B)', 310, 168, { size: 12.5, weight: '900', color: P.indigo });
          const k = (blockKB * 1024) / ptrBytes;
          const tiers = [
            { name: '12 ישירים', cnt: '12 בלוקים', c: P.emerald },
            { name: 'עקיף בודד', cnt: k + ' בלוקים', c: P.blue },
            { name: 'עקיף כפול', cnt: 'k² בלוקים', c: P.purple },
            { name: 'עקיף משולש', cnt: 'k³ בלוקים', c: P.amber }
          ];
          tiers.forEach((t, i) => {
            const x = 36 + i * 140;
            K.drawCard(ctx, x, 188, 128, 66, { fill: '#ffffff', stroke: t.c, lineWidth: 2, r: 10 });
            K.drawPill(ctx, x + 12, 196, 104, 22, t.name, t.c, '#ffffff', 10.5);
            K.drawText(ctx, t.cnt, x + 64, 236, { size: 11.5, mono: true, weight: '800', color: P.ink });
          });

          K.drawCard(ctx, 20, 280, 580, 42, { fill: P.emeraldLight, stroke: P.emerald, r: 10 });
          K.drawText(ctx, STEPS[pathStep], 310, 301, { size: 11.5, weight: '800', color: P.emeraldDark });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 4.4: 3 Kernel File Tables (FDT -> SFT -> Inode Table): open, dup, fork
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '4.4',
    chapter: 4,
    chapterTitleHe: 'פרק 4: מערכות קבצים',
    titleHe: '3 הטבלאות בקרנל (FDT ➔ SFT ➔ Inode): dup(), fork() ו-open()',
    shortBriefingHe: 'בדקו מה קורה למצביע המיקום בקובץ (Offset) ב-SFT כשמשתמשים ב-dup()/fork() (שיתוף אותה רשומת SFT) לעומת שני open() נפרדים.',
    challengePromptHe: 'בצעו dup() ואז קראו 10 בתים כדי לראות ששני המזהים זזים יחד, ואז בצעו open() נפרד להשוואה.',
    keyInsightHe: 'dup() ו-fork() מצביעים לאותה רשומה בטבלת הקבצים הפתוחים (SFT) ולכן חולקים Offset; שני open() נפרדים יוצרים שתי רשומות SFT עצמאיות לאותו Inode.',
    setup(api) {
      let mode = 'DUP'; // DUP | OPEN2
      let sft1Offset = 0;
      let sft2Offset = 0;
      let sawDupRead = false;
      let sawOpen2 = false;

      const bDup = api.addButton('dup() / fork() (שיתוף SFT)', 'ng7-btn-ghost active', () => {
        mode = 'DUP';
        bDup.classList.add('active');
        bOpen.classList.remove('active');
        updateMeta();
      });
      const bOpen = api.addButton('שני open() נפרדים', 'ng7-btn-ghost', () => {
        mode = 'OPEN2';
        sawOpen2 = true;
        bOpen.classList.add('active');
        bDup.classList.remove('active');
        if (sawDupRead && sawOpen2) api.markSolved();
        updateMeta();
      });
      api.addButton('read(fd3, 10 בתים) 📖', 'ng7-btn-blue', () => {
        sft1Offset += 10;
        if (mode === 'DUP') sawDupRead = true;
        if (sawDupRead && sawOpen2) api.markSolved();
        api.particles.burst(310, 125, P.blue, 10);
        updateMeta();
      });

      function updateMeta() {
        api.setTelemetry([
          { label: 'Offset של fd=3', val: sft1Offset + ' B', color: P.blue },
          { label: 'Offset של fd=4', val: (mode === 'DUP' ? sft1Offset : sft2Offset) + ' B', color: mode === 'DUP' ? P.emeraldDark : P.amberDark },
          { label: 'רשומות SFT פעילות', val: mode === 'DUP' ? '1 משותפת' : '2 עצמאיות', color: P.indigo }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Column 1: FDT (Per-Process)
          K.drawCard(ctx, 20, 26, 150, 232, { fill: '#f0f9ff', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'FDT (לתהליך)', 95, 48, { size: 12.5, weight: '900', color: P.blue });
          K.drawCard(ctx, 34, 78, 122, 54, { fill: '#ffffff', stroke: P.blue, r: 10 });
          K.drawText(ctx, 'fd = 3', 95, 105, { size: 13, mono: true, weight: '900', color: P.ink });
          K.drawCard(ctx, 34, 166, 122, 54, { fill: '#ffffff', stroke: P.purple, r: 10 });
          K.drawText(ctx, 'fd = 4', 95, 193, { size: 13, mono: true, weight: '900', color: P.ink });

          // Column 2: SFT (System Open File Table)
          K.drawCard(ctx, 222, 26, 176, 232, { fill: '#f5f3ff', stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'SFT (מערכתית)', 310, 48, { size: 12.5, weight: '900', color: P.indigo });
          K.drawCard(ctx, 236, 78, 148, 60, { fill: P.emeraldLight, stroke: P.emerald, r: 10 });
          K.drawText(ctx, 'SFT #1', 310, 98, { size: 11.5, mono: true, weight: '900', color: P.emeraldDark });
          K.drawText(ctx, 'Offset = ' + sft1Offset, 310, 120, { size: 12.5, mono: true, weight: '900', color: P.ink });

          if (mode === 'OPEN2') {
            K.drawCard(ctx, 236, 166, 148, 60, { fill: P.amberLight, stroke: P.amber, r: 10 });
            K.drawText(ctx, 'SFT #2', 310, 186, { size: 11.5, mono: true, weight: '900', color: P.amberDark });
            K.drawText(ctx, 'Offset = ' + sft2Offset, 310, 208, { size: 12.5, mono: true, weight: '900', color: P.ink });
          }

          // Column 3: Inode Table
          K.drawCard(ctx, 450, 26, 150, 232, { fill: '#ecfdf5', stroke: P.emerald, r: 14 });
          K.drawText(ctx, 'טבלת Inodes', 525, 48, { size: 12.5, weight: '900', color: P.emeraldDark });
          K.drawCard(ctx, 464, 114, 122, 74, { fill: '#ffffff', stroke: P.emerald, lineWidth: 2.5, r: 12 });
          K.drawText(ctx, 'Inode #60', 525, 140, { size: 13, mono: true, weight: '900', color: P.emeraldDark });
          K.drawText(ctx, 'data.txt', 525, 166, { size: 11.5, mono: true, color: P.muted });

          // Arrows
          K.drawArrow(ctx, 158, 105, 234, 105, P.blue, 2.5);
          if (mode === 'DUP') {
            K.drawArrow(ctx, 158, 193, 234, 116, P.purple, 2.5);
            K.drawArrow(ctx, 386, 108, 462, 145, P.emerald, 2.5);
          } else {
            K.drawArrow(ctx, 158, 193, 234, 193, P.purple, 2.5);
            K.drawArrow(ctx, 386, 108, 462, 140, P.emerald, 2.5);
            K.drawArrow(ctx, 386, 193, 462, 162, P.amber, 2.5);
          }

          K.drawCard(ctx, 20, 274, 580, 48, { fill: mode === 'DUP' ? P.emeraldLight : P.amberLight, stroke: mode === 'DUP' ? P.emerald : P.amber, r: 12 });
          K.drawText(ctx, mode === 'DUP' ? 'dup() / fork(): fd=3 ו-fd=4 חולקים את SFT #1 ➔ קריאה ב-fd=3 קידמה את שניהם ל-' + sft1Offset + '!' : 'שני open() נפרדים: לכל מזהה רשומת SFT משלו ➔ fd=3 ב-' + sft1Offset + ' בעוד fd=4 נשאר ב-0!', 310, 298, { size: 11.5, weight: '800', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 4.5: fsck Consistency Checker & Journaling Crash Recovery
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '4.5',
    chapter: 4,
    chapterTitleHe: 'פרק 4: מערכות קבצים',
    titleHe: 'בודק העקביות fsck ויומן פעולות (Journaling)',
    shortBriefingHe: 'הזריקו תקלת עקביות בדיסק (בלוק יתום או בלוק כפול בשני קבצים) והפעילו fsck לתיקון. בדקו גם כיצד Journaling מונע אי-עקביות בהפסקת חשמל.',
    challengePromptHe: 'הזריקו תקלת בלוק כפול (Duplicate) והריצו fsck כדי לתקן את טבלאות הבלוקים.',
    keyInsightHe: 'fsck משווה בין טבלת הבלוקים שבשימוש לבין רשימת הפנויים (סכום תקין = 1 לכל בלוק); Journaling כותב קודם ליומן (WAL) לשחזור מיידי.',
    setup(api) {
      // For 6 blocks: [inUseCount, inFreeListCount]
      let blocks = [[1, 0], [1, 0], [0, 1], [1, 0], [0, 1], [0, 1]];
      let statusMsg = 'כל הבלוקים עקביים: כל בלוק מופיע בדיוק פעם אחת (בקובץ או בפנויים).';
      let injectedDup = false;

      api.addButton('הזרק בלוק יתום (0,0)', 'ng7-btn-amber', () => {
        blocks[2] = [0, 0];
        statusMsg = '⚠️ בלוק #2 נעלם! לא בקובץ ולא בפנויים (Missing Block — אובדן מקום).';
        api.playChime('alert');
        updateMeta();
      });
      api.addButton('הזרק בלוק כפול (2,0)', 'ng7-btn-rose', () => {
        blocks[3] = [2, 0];
        injectedDup = true;
        statusMsg = '🚨 בלוק #3 שייך לשני קבצים במקביל! סכנת דריסת נתונים (Duplicate Block)!';
        api.playChime('alert');
        updateMeta();
      });
      api.addButton('הרץ fsck לתיקון 🔧', 'ng7-btn-green', () => {
        let fixed = 0;
        blocks = blocks.map((b) => {
          if (b[0] === 0 && b[1] === 0) { fixed++; return [0, 1]; }
          if (b[0] > 1) { fixed++; return [1, 0]; }
          return b;
        });
        statusMsg = fixed ? '✅ fsck תיקן ' + fixed + ' תקלות! בלוק יתום הוחזר לפנויים ובלוק כפול שוכפל.' : '✅ המערכת כבר עקבית ב-100%.';
        if (injectedDup && fixed > 0) api.markSolved();
        api.particles.burst(310, 150, P.emerald, 16);
        updateMeta();
      });

      function countErrors() {
        return blocks.filter((b) => (b[0] + b[1]) !== 1).length;
      }

      function updateMeta() {
        const errs = countErrors();
        api.setTelemetry([
          { label: 'סטטוס מערכת קבצים', val: errs ? errs + ' שגיאות!' : 'עקבית ✅', color: errs ? P.rose : P.emeraldDark },
          { label: 'בלוקים נסרקים', val: '6', color: P.blue },
          { label: 'שחזור מהיר', val: 'WAL Journal', color: P.indigo }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawText(ctx, 'טבלת אימות fsck: סכום (בשימוש + בפנויים) חייב להיות בדיוק 1', 310, 28, { size: 13, weight: '900', color: P.ink });

          blocks.forEach((b, i) => {
            const x = 32 + i * 94;
            const ok = (b[0] + b[1]) === 1;
            const isDup = b[0] > 1;
            const isMiss = b[0] === 0 && b[1] === 0;
            K.drawCard(ctx, x, 54, 84, 148, { fill: ok ? '#ffffff' : isDup ? P.roseLight : P.amberLight, stroke: ok ? P.emerald : isDup ? P.rose : P.amber, lineWidth: ok ? 1.5 : 3, r: 12 });
            K.drawText(ctx, 'Block #' + i, x + 42, 74, { size: 11.5, mono: true, weight: '900', color: P.ink });
            K.drawText(ctx, 'בקבצים: ' + b[0], x + 42, 108, { size: 11, weight: '700', color: P.blue });
            K.drawText(ctx, 'בפנויים: ' + b[1], x + 42, 134, { size: 11, weight: '700', color: P.indigo });
            K.drawPill(ctx, x + 8, 162, 68, 24, ok ? 'תקין ✓' : isDup ? 'כפול!' : 'יתום!', ok ? P.emeraldLight : P.rose, ok ? P.emeraldDark : '#ffffff', 10.5);
          });

          // Journaling strip
          K.drawCard(ctx, 24, 218, 572, 42, { fill: P.indigoLight, stroke: P.indigo, r: 10 });
          K.drawText(ctx, 'Journaling (WAL): כתיבה ליומן ➔ Commit ➔ ביצוע בדיסק ➔ מחיקה מהיומן', 310, 239, { size: 11.5, weight: '800', color: P.indigo });

          K.drawCard(ctx, 24, 272, 572, 50, { fill: countErrors() ? P.roseLight : P.emeraldLight, stroke: countErrors() ? P.rose : P.emerald, r: 12 });
          K.drawText(ctx, statusMsg, 310, 297, { size: 11.5, weight: '800', color: P.ink });
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 5 Simulations (5.1 - 5.5) — I/O, DMA, Disk Scheduling, RAID & SSD
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // -------------------------------------------------------------------------
  // 5.1: Programmed I/O (Polling) vs Interrupt-Driven vs DMA (Cycle Stealing)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '5.1',
    chapter: 5,
    chapterTitleHe: 'פרק 5: קלט/פלט, דיסקים ו-SSD',
    titleHe: 'מירוץ מצבי קלט/פלט: Polling, פסיקות ו-DMA',
    shortBriefingHe: 'השוו העברת בלוק של 4KB מהדיסק לזיכרון ב-3 שיטות וצפו באחוז הזמינות של המעבד להרצת תהליכונים אחרים.',
    challengePromptHe: 'עברו מ-Polling (מעבד תקוע ב-100% המתנה פעילה) אל DMA כדי לשחרר את המעבד ולהעביר נתונים ישירות ל-RAM.',
    keyInsightHe: 'בקר ה-DMA מעביר את הבלוק ישירות לזיכרון בגניבת מחזורי אפיק ושולח למעבד פסיקה אחת בלבד בסיום, וכך משחרר את המעבד לעבודה אחרת.',
    setup(api) {
      let mode = 'POLL';
      let progress = 0;
      let interrupts = 0;
      let sawPoll = true;
      let sawDMA = false;

      const bPoll = api.addButton('Polling (מתוכנת)', 'ng7-btn-ghost active', () => setMode('POLL', bPoll));
      const bIrq = api.addButton('מונחה פסיקות', 'ng7-btn-ghost', () => setMode('IRQ', bIrq));
      const bDMA = api.addButton('DMA (גניבת מחזורים)', 'ng7-btn-ghost', () => setMode('DMA', bDMA));

      function setMode(m, btn) {
        mode = m;
        progress = 0;
        interrupts = 0;
        [bPoll, bIrq, bDMA].forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (m === 'DMA') { sawDMA = true; if (sawPoll && sawDMA) api.markSolved(); }
        updateMeta();
      }

      function updateMeta() {
        const cpuFree = mode === 'POLL' ? '0%' : mode === 'IRQ' ? '55%' : '95%';
        const irqTxt = mode === 'POLL' ? '0 (Busy Wait)' : mode === 'IRQ' ? '1024 פסיקות' : '1 פסיקה בסיום!';
        api.setTelemetry([
          { label: 'שיטת קלט/פלט', val: mode, color: P.indigo },
          { label: 'זמינות מעבד לתהליכונים', val: cpuFree, color: mode === 'DMA' ? P.emeraldDark : mode === 'POLL' ? P.rose : P.amberDark },
          { label: 'פסיקות להעברת 4KB', val: irqTxt, color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx, dt, t) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          progress = (progress + dt * (mode === 'DMA' ? 0.45 : mode === 'IRQ' ? 0.32 : 0.25)) % 1;

          // System Bus
          K.drawCard(ctx, 32, 160, 556, 26, { fill: '#e2e8f0', stroke: '#94a3b8', r: 10, shadow: false });
          K.drawText(ctx, 'אפיק המערכת (System Bus — נתונים וכתובות)', 310, 173, { size: 11, weight: '800', color: P.muted });

          // 3 Components above bus
          K.drawCard(ctx, 36, 36, 156, 98, { fill: mode === 'POLL' ? P.roseLight : P.emeraldLight, stroke: mode === 'POLL' ? P.rose : P.emerald, lineWidth: 2.5, r: 14 });
          K.drawText(ctx, 'מעבד (CPU)', 114, 62, { size: 13.5, weight: '900', color: P.ink });
          K.drawText(ctx, mode === 'POLL' ? 'תקוע ב-Busy Wait!' : mode === 'IRQ' ? 'נקטע בכל מילה' : 'חופשי לתהליכונים! ⚡', 114, 92, { size: 11.5, weight: '800', color: mode === 'POLL' ? P.roseDark : P.emeraldDark });

          K.drawCard(ctx, 232, 36, 156, 98, { fill: mode === 'DMA' ? P.indigoLight : '#f8fafc', stroke: mode === 'DMA' ? P.indigo : '#cbd5e1', lineWidth: mode === 'DMA' ? 2.5 : 1.5, r: 14 });
          K.drawText(ctx, 'בקר DMA', 310, 62, { size: 13.5, weight: '900', color: mode === 'DMA' ? P.indigo : P.subtle });
          K.drawText(ctx, mode === 'DMA' ? 'מעביר 4KB ישירות!' : 'כבוי במצב זה', 310, 92, { size: 11.5, weight: '700', color: mode === 'DMA' ? P.indigo : P.subtle });

          K.drawCard(ctx, 428, 36, 156, 98, { fill: P.blueLight, stroke: P.blue, r: 14 });
          K.drawText(ctx, 'בקר דיסק', 506, 62, { size: 13.5, weight: '900', color: P.blue });
          K.drawText(ctx, Math.round(progress * 4096) + ' / 4096 B', 506, 92, { size: 11.5, mono: true, weight: '800', color: P.ink });

          // RAM below bus
          K.drawCard(ctx, 210, 214, 200, 64, { fill: P.emeraldLight, stroke: P.emerald, r: 14 });
          K.drawText(ctx, 'זיכרון ראשי (RAM)', 310, 238, { size: 13, weight: '900', color: P.emeraldDark });
          K.drawCard(ctx, 232, 254, 156, 12, { fill: '#ffffff', r: 6, shadow: false });
          K.drawCard(ctx, 232, 254, 156 * progress, 12, { fill: P.emerald, r: 6, shadow: false });

          // Data flow pulses
          if (mode === 'DMA') {
            K.drawArrow(ctx, 506, 136, 506, 158, P.indigo, 2.5);
            K.drawArrow(ctx, 310, 188, 310, 212, P.indigo, 2.5);
            K.drawPulseDot(ctx, 506, 173, 310, 173, t * 1.8, P.indigo, 6);
          } else {
            K.drawArrow(ctx, 506, 136, 506, 158, P.amber, 2.5);
            K.drawArrow(ctx, 114, 158, 114, 136, P.rose, 2.5);
            K.drawPulseDot(ctx, 506, 173, 114, 173, t * 1.6, P.rose, 6);
          }

          K.drawText(ctx, mode === 'DMA' ? 'ב-DMA הנתונים זורמים ישירות מדיסק ל-RAM דרך האפיק בלי להטריד את המעבד!' : 'בלי DMA כל בית עובר דרך אוגרי המעבד ומבזבז מחזורי חישוב יקרים.', 310, 306, { size: 11.5, weight: '700', color: P.muted });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 5.2: Device Controller Registers (Control/Status/Data) & Interrupt Vector Table
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '5.2',
    chapter: 5,
    chapterTitleHe: 'פרק 5: קלט/פלט, דיסקים ו-SSD',
    titleHe: 'אוגרי בקר התקן (MMIO) וטבלת וקטור הפסיקות (IVT)',
    shortBriefingHe: 'שלחו פקודת קריאה לאוגר ה-Control בבקר ההתקן, ראו את דגל Status מתעדכן, ועקבו אחרי קפיצת החומרה לטבלת וקטור הפסיקות (IVT).',
    challengePromptHe: 'שלחו פקודת קריאה ואז הפעילו את הפסיקה (IRQ #14) כדי לצפות בקפיצה לשגרת ה-ISR.',
    keyInsightHe: 'טבלת וקטור הפסיקות (IVT) ממפה כל מספר פסיקה לכתובת שגרת הטיפול (ISR) לאחר שמירת PC ו-PSW על מחסנית הקרנל.',
    setup(api) {
      let step = 0; // 0=idle, 1=cmd written, 2=irq raised, 3=isr running
      api.addButton('1. כתוב פקודה ל-Control', 'ng7-btn-blue', () => { step = 1; updateMeta(); });
      api.addButton('2. הרם קו פסיקה IRQ #14', 'ng7-btn-amber', () => { step = 2; api.playChime('step'); updateMeta(); });
      api.addButton('3. קפוץ ל-IVT והרץ ISR ⚡', 'ng7-btn-green', () => {
        step = 3;
        api.particles.burst(490, 170, P.emerald, 14);
        api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        api.setTelemetry([
          { label: 'אוגר Status', val: step === 0 ? 'IDLE' : step === 1 ? 'BUSY' : 'READY (IRQ)', color: step >= 2 ? P.emeraldDark : P.amberDark },
          { label: 'וקטור פסיקה', val: step >= 2 ? 'IVT[14]' : '—', color: P.indigo },
          { label: 'מצב ISR', val: step === 3 ? 'רץ בקרנל' : 'ממתין', color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Left: Controller Registers
          K.drawCard(ctx, 20, 32, 186, 224, { fill: '#f8fafc', stroke: P.blue, r: 14 });
          K.drawText(ctx, 'בקר התקן (MMIO)', 113, 54, { size: 12.5, weight: '900', color: P.blue });
          const regs = [
            { k: 'Control', v: step >= 1 ? 'READ_SEC' : '0x00', act: step === 1 },
            { k: 'Status', v: step >= 2 ? 'DONE|IRQ' : step === 1 ? 'BUSY' : 'IDLE', act: step === 2 },
            { k: 'Data', v: step >= 2 ? '0x4F5321' : '—', act: step === 3 }
          ];
          regs.forEach((r, i) => {
            const ry = 78 + i * 54;
            K.drawCard(ctx, 34, ry, 158, 42, { fill: r.act ? P.blueLight : '#ffffff', stroke: r.act ? P.blue : '#cbd5e1', r: 8, shadow: false });
            K.drawText(ctx, r.k + ': ' + r.v, 113, ry + 21, { size: 11.5, mono: true, weight: '800', color: P.ink });
          });

          // Middle: IVT
          K.drawArrow(ctx, 208, 144, 240, 144, step >= 2 ? P.amber : '#cbd5e1', 3);
          K.drawCard(ctx, 244, 32, 148, 224, { fill: '#f5f3ff', stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'טבלת IVT', 318, 54, { size: 12.5, weight: '900', color: P.indigo });
          [12, 13, 14, 15].forEach((v, i) => {
            const ry = 78 + i * 40;
            const act = step >= 2 && v === 14;
            K.drawCard(ctx, 256, ry, 124, 30, { fill: act ? P.indigo : '#ffffff', stroke: act ? P.amber : '#cbd5e1', r: 7, shadow: false });
            K.drawText(ctx, 'IRQ ' + v + ' ➔ 0xF' + v + '0', 318, ry + 15, { size: 10.5, mono: true, weight: '800', color: act ? '#ffffff' : P.ink });
          });

          // Right: ISR Handler
          K.drawArrow(ctx, 394, 173, 426, 173, step === 3 ? P.emerald : '#cbd5e1', 3);
          K.drawCard(ctx, 430, 68, 170, 158, { fill: step === 3 ? P.emeraldLight : '#f8fafc', stroke: step === 3 ? P.emerald : '#cbd5e1', lineWidth: 2.5, r: 14 });
          K.drawText(ctx, 'שגרת ISR בקרנל', 515, 96, { size: 12.5, weight: '900', color: step === 3 ? P.emeraldDark : P.muted });
          K.drawText(ctx, '1. שמירת אוגרים', 515, 132, { size: 11.5, color: P.ink });
          K.drawText(ctx, '2. העתקת Data', 515, 158, { size: 11.5, color: P.ink });
          K.drawText(ctx, '3. אישור + IRET', 515, 184, { size: 11.5, color: P.ink });

          K.drawCard(ctx, 20, 272, 580, 48, { fill: P.blueLight, stroke: P.blue, r: 12 });
          K.drawText(ctx, step === 3 ? '✅ הפסיקה טופלה בהצלחה (Precise Interrupt) והתהליך הממתין התעורר!' : 'התקדמו בשלבים 1 ➔ 2 ➔ 3 כדי לעקוב אחרי טיפול חומרה בפסיקה', 310, 296, { size: 11.5, weight: '800', color: P.ink });
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 5.3: 4-Layer I/O Software Stack (with Buffer Cache Hit/Miss toggle)
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '5.3',
    chapter: 5,
    chapterTitleHe: 'פרק 5: קלט/פלט, דיסקים ו-SSD',
    titleHe: 'מחסנית 4 שכבות התוכנה של הקלט/פלט',
    shortBriefingHe: 'שגרו קריאת קובץ וצפו במסע הבקשה דרך 4 השכבות. הפעילו "פגיעה במטמון (Cache Hit)" וראו כיצד השכבה הבלתי-תלויה בהתקן מחזירה תשובה מיד בלי לרדת לדרייבר!',
    challengePromptHe: 'שגרו בקשה גם במצב Cache Miss (יורדת עד החומרה) וגם במצב Cache Hit (חוזרת משכבה 2).',
    keyInsightHe: 'השכבה הבלתי-תלויה בהתקן (שכבה 2) מטפלת בשמות, הגנה ומטמון חוצצים (Buffering/Caching) ולכן חוסכת גישה איטית לחומרה.',
    setup(api) {
      let cacheHit = false;
      let animY = 0;
      let runningReq = false;
      let sawMiss = false;
      let sawHit = false;

      api.addButton('שגר read() — Cache Miss 🐢', 'ng7-btn-blue', () => {
        cacheHit = false;
        animY = 0;
        runningReq = true;
        sawMiss = true;
        if (sawMiss && sawHit) api.markSolved();
        updateMeta();
      });
      api.addButton('שגר read() — Cache Hit ⚡', 'ng7-btn-green', () => {
        cacheHit = true;
        animY = 0;
        runningReq = true;
        sawHit = true;
        if (sawMiss && sawHit) api.markSolved();
        updateMeta();
      });

      function updateMeta() {
        api.setTelemetry([
          { label: 'מצב מטמון', val: cacheHit ? 'Buffer Cache HIT' : 'Cache MISS', color: cacheHit ? P.emeraldDark : P.amberDark },
          { label: 'עומק ירידה', val: cacheHit ? '2 שכבות (ללא דיסק)' : '4 שכבות (עד חומרה)', color: P.indigo },
          { label: 'זמן תגובה משוער', val: cacheHit ? '0.02 ms' : '8.50 ms', color: cacheHit ? P.emeraldDark : P.rose }
        ]);
      }
      updateMeta();

      const layers = [
        { y: 26, title: '1. תוכנת קלט/פלט במרחב המשתמש', sub: 'ספריות stdio (printf/read) ו-Spooling', c: P.blue },
        { y: 100, title: '2. תוכנה בלתי-תלויה בהתקן (OS)', sub: 'שמות אחידים, הגנה, Buffering ו-Cache', c: P.indigo },
        { y: 174, title: '3. מנהל התקן (Device Driver)', sub: 'תרגום בלוק לוגי לפקודות אוגרי הבקר', c: P.purple },
        { y: 248, title: '4. מטפל פסיקות וחומרה (ISR + HW)', sub: 'העברת נתונים מהבקר והערת התהליך', c: P.emerald }
      ];

      return {
        draw(ctx, dt) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (runningReq) {
            animY += dt * 0.9;
            if (animY > 2) runningReq = false;
          }
          const maxLayer = cacheHit ? 1 : 3;
          const curFrac = animY <= 1 ? animY : (2 - animY);
          const packetY = 56 + curFrac * (layers[maxLayer].y - layers[0].y);

          layers.forEach((L, i) => {
            const bypassed = cacheHit && i > 1;
            K.drawCard(ctx, 44, L.y, 532, 58, {
              fill: bypassed ? '#f8fafc' : '#ffffff',
              stroke: bypassed ? '#cbd5e1' : L.c,
              lineWidth: bypassed ? 1.5 : 2.5,
              r: 12
            });
            K.drawText(ctx, L.title, 310, L.y + 20, { size: 13, weight: '900', color: bypassed ? P.subtle : L.c });
            K.drawText(ctx, L.sub, 310, L.y + 42, { size: 11.5, color: bypassed ? P.subtle : P.muted });
            if (i < 3) K.drawArrow(ctx, 310, L.y + 60, 310, layers[i + 1].y - 3, bypassed ? '#cbd5e1' : L.c, 2);
          });

          if (runningReq) {
            K.drawPill(ctx, 56, packetY - 13, 108, 26, animY <= 1 ? 'בקשה ⬇' : 'נתונים ⬆', cacheHit ? P.emerald : P.blue, '#ffffff', 11);
          }
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 5.4: Disk Arm Scheduling (FCFS..C-LOOK) & Live RAID 5 XOR Failure Recovery
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '5.4',
    chapter: 5,
    chapterTitleHe: 'פרק 5: קלט/פלט, דיסקים ו-SSD',
    titleHe: 'תזמון זרוע דיסק (FCFS..C-LOOK) ושחזור RAID 5 ב-XOR',
    shortBriefingHe: 'השוו תזוזת זרוע דיסק בין FCFS, SSTF, SCAN ו-C-LOOK, או עברו למעבדת RAID 5, הפילו דיסק אחד ושחזרו את המידע האבוד באמצעות XOR!',
    challengePromptHe: 'השוו בין FCFS ל-SSTF/LOOK, ואז עברו ל-RAID 5 ושחזרו דיסק תקול באמצעות XOR.',
    keyInsightHe: 'SSTF ו-LOOK חוסכים מאות צילינדרים של תנועת זרוע לעומת FCFS; ב-RAID 5 פס זוגיות מסתובב (XOR) מאפשר שחזור מלא של כל דיסק בודד שכשל.',
    setup(api) {
      let tab = 'DISK';
      let algo = 'FCFS';
      const startHead = 50;
      const reqs = [95, 180, 34, 119, 11, 123, 62, 64];
      let failedDisk = 1;
      let recovered = false;
      let sawDisk = false;
      let sawRaid = false;

      const bDisk = api.addButton('תזמון זרוע דיסק', 'ng7-btn-ghost active', () => { tab = 'DISK'; bDisk.classList.add('active'); bRaid.classList.remove('active'); updateMeta(); });
      const bRaid = api.addButton('RAID 5 + שחזור XOR', 'ng7-btn-ghost', () => { tab = 'RAID'; bRaid.classList.add('active'); bDisk.classList.remove('active'); updateMeta(); });

      ['FCFS', 'SSTF', 'SCAN', 'C-SCAN', 'LOOK', 'C-LOOK'].forEach((a) => {
        api.addButton(a, 'ng7-btn-blue', () => {
          tab = 'DISK';
          algo = a;
          bDisk.classList.add('active'); bRaid.classList.remove('active');
          if (a === 'SSTF' || a === 'LOOK') sawDisk = true;
          if (sawDisk && sawRaid) api.markSolved();
          updateMeta();
        });
      });

      api.addButton('שחזר דיסק תקול ב-XOR 🔧', 'ng7-btn-green', () => {
        tab = 'RAID';
        bRaid.classList.add('active'); bDisk.classList.remove('active');
        recovered = true;
        sawRaid = true;
        api.particles.burst(310, 170, P.emerald, 18);
        if (sawDisk && sawRaid) api.markSolved();
        updateMeta();
      });

      function computeOrder() {
        const order = [startHead];
        if (algo === 'FCFS') return order.concat(reqs);
        if (algo === 'SSTF') {
          const rem = reqs.slice();
          let cur = startHead;
          while (rem.length) {
            rem.sort((a, b) => Math.abs(a - cur) - Math.abs(b - cur));
            cur = rem.shift();
            order.push(cur);
          }
          return order;
        }
        const right = reqs.filter((r) => r >= startHead).sort((a, b) => a - b);
        const left = reqs.filter((r) => r < startHead).sort((a, b) => b - a);
        if (algo === 'SCAN') return order.concat(right, [199], left);
        if (algo === 'C-SCAN') return order.concat(right, [199, 0], left.slice().reverse());
        if (algo === 'C-LOOK') return order.concat(right, left.slice().reverse());
        return order.concat(right, left);
      }

      function totalSeek(ord) {
        let sum = 0;
        for (let i = 1; i < ord.length; i++) sum += Math.abs(ord[i] - ord[i - 1]);
        return sum;
      }

      function updateMeta() {
        const ord = computeOrder();
        const dist = totalSeek(ord);
        api.setTelemetry([
          { label: 'אלגוריתם דיסק', val: algo, color: P.indigo },
          { label: 'סה"כ תזוזת ראש', val: dist + ' צילינדרים', color: dist < 350 ? P.emeraldDark : P.rose },
          { label: 'סטטוס RAID 5', val: recovered ? 'שוחזר ב-XOR ✅' : 'דיסק #2 תקול', color: recovered ? P.emeraldDark : P.amberDark }
        ]);
      }
      updateMeta();

      const raidData = [
        { name: 'Disk 0', bits: '10110010', val: 0b10110010 },
        { name: 'Disk 1 (תקול!)', bits: '01101101', val: 0b01101101 },
        { name: 'Disk 2', bits: '11001010', val: 0b11001010 },
        { name: 'Parity P (XOR)', bits: '00010101', val: 0b10110010 ^ 0b01101101 ^ 0b11001010 }
      ];

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (tab === 'DISK') {
            const ord = computeOrder();
            const dist = totalSeek(ord);
            K.drawText(ctx, 'מסלול זרוע הדיסק (' + algo + ') — התחלה בצילינדר 50 | סה"כ: ' + dist + ' צילינדרים', 310, 26, { size: 12.5, weight: '900', color: P.ink });

            const gx = 36, gw = 548;
            // Top cylinder scale 0..199
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(gx, 54); ctx.lineTo(gx + gw, 54); ctx.stroke();
            [0, 50, 100, 150, 199].forEach((c) => {
              const x = gx + (c / 199) * gw;
              K.drawText(ctx, String(c), x, 44, { size: 10, mono: true, color: P.muted });
            });

            // Polyline path
            ctx.strokeStyle = P.blue;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ord.forEach((cyl, idx) => {
              const x = gx + (cyl / 199) * gw;
              const y = 74 + idx * 24;
              if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            });
            ctx.stroke();

            ord.forEach((cyl, idx) => {
              const x = gx + (cyl / 199) * gw;
              const y = 74 + idx * 24;
              ctx.beginPath();
              ctx.arc(x, y, idx === 0 ? 7 : 5.5, 0, Math.PI * 2);
              ctx.fillStyle = idx === 0 ? P.emerald : P.indigo;
              ctx.fill();
              K.drawText(ctx, String(cyl), x + (cyl > 170 ? -20 : 20), y - 2, { size: 10.5, mono: true, weight: '900', color: P.ink });
            });
          } else {
            K.drawText(ctx, 'מערך RAID 5 — שחזור דיסק תקול באמצעות פעולת XOR (D0 ⊕ D2 ⊕ P = D1)', 310, 28, { size: 12.5, weight: '900', color: P.indigo });
            raidData.forEach((d, i) => {
              const x = 28 + i * 144;
              const isFail = i === failedDisk;
              const fill = isFail ? (recovered ? P.emeraldLight : P.roseLight) : i === 3 ? P.indigoLight : '#ffffff';
              const stroke = isFail ? (recovered ? P.emerald : P.rose) : i === 3 ? P.indigo : P.blue;
              K.drawCard(ctx, x, 62, 132, 154, { fill, stroke, lineWidth: 2.5, r: 14 });
              K.drawText(ctx, d.name, x + 66, 88, { size: 11.5, weight: '900', color: P.ink });
              K.drawCard(ctx, x + 12, 114, 108, 42, { fill: '#ffffff', stroke: '#cbd5e1', r: 8, shadow: false });
              K.drawText(ctx, isFail && !recovered ? '????????' : d.bits, x + 66, 135, { size: 12.5, mono: true, weight: '900', color: isFail && !recovered ? P.rose : P.ink });
              K.drawText(ctx, isFail ? (recovered ? 'שוחזר ✅' : 'דיסק מושבת') : i === 3 ? 'זוגיות Parity' : 'נתונים תקינים', x + 66, 184, { size: 11, weight: '800', color: isFail && !recovered ? P.roseDark : P.emeraldDark });
            });
            K.drawCard(ctx, 28, 240, 564, 68, { fill: recovered ? P.emeraldLight : P.amberLight, stroke: recovered ? P.emerald : P.amber, r: 12 });
            K.drawText(ctx, '10110010 ⊕ 11001010 ⊕ 00010101 = 01101101', 310, 264, { size: 13.5, mono: true, weight: '900', color: P.ink });
            K.drawText(ctx, recovered ? '✅ המידע של Disk 1 שוחזר במלואו ללא אובדן ביט אחד!' : 'לחצו על "שחזר דיסק תקול ב-XOR" כדי לחשב את הנתונים האבודים', 310, 290, { size: 11.5, weight: '800', color: P.ink });
          }
        }
      };
    }
  });

  // -------------------------------------------------------------------------
  // 5.5: SSD Internals — FTL Mapping, Stale Pages, TRIM & Garbage Collection
  // -------------------------------------------------------------------------
  K.registerSim({
    id: '5.5',
    chapter: 5,
    chapterTitleHe: 'פרק 5: קלט/פלט, דיסקים ו-SSD',
    titleHe: 'פנימיות כונן SSD: טבלת FTL, דפים מיושנים, TRIM ו-GC',
    shortBriefingHe: 'עדכנו דף לוגי (LBA) וראו שכונן SSD אינו דורס במקום אלא כותב לדף פיזי חדש ומסמן את הישן כ-Stale. הפעילו TRIM ואיסוף אשפה (GC) למחיקת הבלוק!',
    challengePromptHe: 'עדכנו את LBA 0 פעמיים כדי לצבור דפים מיושנים (Stale), ואז הפעילו Garbage Collection כדי לפנות את בלוק ה-Flash.',
    keyInsightHe: 'ב-Flash כותבים ברמת דף (Page) אך מוחקים רק ברמת בלוק שלם (Erase Block) — לכן FTL ממפה מחדש, ו-TRIM + GC מפנים בלוקים ומפחיתים Write Amplification.',
    setup(api) {
      // 2 Flash Blocks of 4 pages each: status = 'FREE' | 'LIVE' | 'STALE'
      let pages = [
        { p: 0, st: 'LIVE', lba: 0 }, { p: 1, st: 'LIVE', lba: 1 }, { p: 2, st: 'FREE', lba: -1 }, { p: 3, st: 'FREE', lba: -1 },
        { p: 4, st: 'FREE', lba: -1 }, { p: 5, st: 'FREE', lba: -1 }, { p: 6, st: 'FREE', lba: -1 }, { p: 7, st: 'FREE', lba: -1 }
      ];
      let ftl = { 0: 0, 1: 1 };
      let updates = 0;
      let writesPhysical = 2;
      let writesLogical = 2;

      api.addButton('עדכן LBA 0 (כתיבה חדשה) ✍️', 'ng7-btn-blue', () => {
        const freeSlot = pages.find((x) => x.st === 'FREE');
        if (!freeSlot) return;
        const oldIdx = ftl[0];
        if (oldIdx !== undefined && pages[oldIdx]) pages[oldIdx].st = 'STALE';
        freeSlot.st = 'LIVE';
        freeSlot.lba = 0;
        ftl[0] = freeSlot.p;
        updates++;
        writesLogical++;
        writesPhysical++;
        api.particles.burst(180 + (freeSlot.p % 4) * 90, freeSlot.p < 4 ? 120 : 210, P.blue, 10);
        updateMeta();
      });

      api.addButton('שלח TRIM + Garbage Collection ♻️', 'ng7-btn-green', () => {
        // Move live pages from Block 0 to Block 1, erase Block 0
        const liveInB0 = pages.slice(0, 4).filter((x) => x.st === 'LIVE');
        const freeInB1 = pages.slice(4, 8).filter((x) => x.st === 'FREE');
        if (liveInB0.length <= freeInB1.length) {
          liveInB0.forEach((lp, idx) => {
            const dst = freeInB1[idx];
            dst.st = 'LIVE';
            dst.lba = lp.lba;
            ftl[lp.lba] = dst.p;
            writesPhysical++;
          });
          for (let i = 0; i < 4; i++) {
            pages[i].st = 'FREE';
            pages[i].lba = -1;
          }
          api.particles.burst(200, 120, P.emerald, 18);
          if (updates >= 2) api.markSolved();
        }
        updateMeta();
      });

      function updateMeta() {
        const staleCnt = pages.filter((x) => x.st === 'STALE').length;
        const wa = (writesPhysical / Math.max(1, writesLogical)).toFixed(2);
        api.setTelemetry([
          { label: 'מיפוי FTL[LBA 0]', val: 'Page #' + ftl[0], color: P.indigo },
          { label: 'דפים מיושנים (Stale)', val: String(staleCnt), color: staleCnt > 0 ? P.amberDark : P.emeraldDark },
          { label: 'Write Amplification', val: wa + 'x', color: P.blue }
        ]);
      }
      updateMeta();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Left: FTL Mapping Table
          K.drawCard(ctx, 20, 26, 154, 240, { fill: '#f5f3ff', stroke: P.indigo, r: 14 });
          K.drawText(ctx, 'טבלת FTL', 97, 50, { size: 13, weight: '900', color: P.indigo });
          [0, 1].forEach((lba, i) => {
            const ry = 84 + i * 56;
            K.drawCard(ctx, 34, ry, 126, 42, { fill: '#ffffff', stroke: P.indigo, r: 9, shadow: false });
            K.drawText(ctx, 'LBA ' + lba + ' ➔ P#' + ftl[lba], 97, ry + 21, { size: 12, mono: true, weight: '900', color: P.ink });
          });
          K.drawText(ctx, 'ללא דריסה במקום!', 97, 224, { size: 11, weight: '800', color: P.indigo });

          // Right: 2 NAND Flash Erase Blocks
          [0, 1].forEach((blk) => {
            const by = 26 + blk * 124;
            K.drawCard(ctx, 194, by, 406, 110, { fill: '#f8fafc', stroke: P.blue, r: 14 });
            K.drawText(ctx, 'NAND Erase Block #' + blk + ' (מחיקה ברמת בלוק שלם)', 397, by + 20, { size: 12, weight: '900', color: P.blue });
            for (let i = 0; i < 4; i++) {
              const pg = pages[blk * 4 + i];
              const px = 210 + i * 96;
              const fill = pg.st === 'LIVE' ? P.emeraldLight : pg.st === 'STALE' ? P.amberLight : '#ffffff';
              const stroke = pg.st === 'LIVE' ? P.emerald : pg.st === 'STALE' ? P.amber : '#cbd5e1';
              K.drawCard(ctx, px, by + 38, 86, 56, { fill, stroke, lineWidth: 2, r: 10, shadow: false });
              K.drawText(ctx, 'P#' + pg.p, px + 43, by + 56, { size: 11, mono: true, weight: '900', color: P.ink });
              K.drawText(ctx, pg.st === 'LIVE' ? 'LBA ' + pg.lba : pg.st === 'STALE' ? 'Stale' : 'פנוי', px + 43, by + 78, { size: 11, weight: '800', color: pg.st === 'LIVE' ? P.emeraldDark : pg.st === 'STALE' ? P.amberDark : P.subtle });
            }
          });

          K.drawCard(ctx, 20, 280, 580, 42, { fill: P.blueLight, stroke: P.blue, r: 10 });
          K.drawText(ctx, 'TRIM מודיע ל-SSD אילו דפים נמחקו כדי ש-Garbage Collection לא יעתיק אותם סתם!', 310, 301, { size: 11.5, weight: '800', color: P.ink });
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);



/* ============================================================================
 * Chapter 6 DEEP STUDIO Simulations (6.1 - 6.7) — Deadlocks (קיפאון)
 * Direct Canvas Manipulation + Continuous 60FPS Motion + 6 Maayan Poses
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // 6.1: Preemptable vs Non-Preemptable Resources (Animated Print Head + Swap Transfer)
  K.registerSim({
    id: '6.1',
    chapter: 6,
    chapterTitleHe: 'פרק 6: קיפאון (Deadlocks)',
    titleHe: 'משאבים ניתנים להפקעה מול בלתי ניתנים להפקעה',
    shortBriefingHe: 'השוו בין משאב בלתי ניתן להפקעה (מדפסת/מנעול) לבין משאב שניתן להפקיע בבטחה (מסגרת RAM הנשמרת ל-Swap). לחצו על הקנבס או על הכפתורים לניסיון הפקעה.',
    challengePromptHe: 'נסו להפקיע את המדפסת באמצע הדפסה, ואז עברו ל-RAM והפקיעו אותו בבטחה לטובת P2.',
    keyInsightHe: 'קיפאון נוצר רק סביב משאבים בלתי ניתנים להפקעה; משאבים כמו RAM או מעבד ניתנים להפקעה דרך שמירת מצב (Swap / Context Switch).',
    setup(api) {
      let resType = 'printer';
      let owner = 'P1';
      let printProgress = 0.25;
      let swapAnim = 0;
      let shakeT = 0;
      let triedPrinter = false;
      let solvedRam = false;
      let t = 0;

      const bPr = api.addButton('מדפסת (בלתי ניתן להפקעה)', 'ng7-btn-ghost active', () => {
        resType = 'printer'; owner = 'P1'; printProgress = 0.3; swapAnim = 0;
        bPr.classList.add('active'); bRam.classList.remove('active');
        api.maayanReact('מדפסת מדפיסה כרגע עמודים ל-P1 — אי אפשר לקטוע אותה באמצע בלי לערבב את הדפים!', 'thinking');
        update();
      });
      const bRam = api.addButton('מסגרת RAM (ניתן להפקעה)', 'ng7-btn-ghost', () => {
        resType = 'ram'; owner = 'P1'; swapAnim = 0;
        bRam.classList.add('active'); bPr.classList.remove('active');
        api.maayanReact('מסגרת RAM אפשר לפנות לדיסק (Swap) ולהחזיר אחר כך בלי ש-P1 ירגיש!', 'eureka');
        update();
      });
      api.addButton('נסה להפקיע לטובת P2', 'ng7-btn-amber', () => triggerPreempt());

      function triggerPreempt() {
        if (resType === 'printer') {
          triedPrinter = true;
          shakeT = 0.5;
          api.particles.burst(310, 130, P.rose, 16);
          api.maayanReact('עצור! הפקעת מדפסת באמצע תשחית את הפלט של P1 ו-P2. נסה עכשיו את מסגרת ה-RAM!', 'warning_oops');
        } else {
          owner = 'P2';
          swapAnim = 1;
          solvedRam = true;
          api.particles.burst(310, 130, P.emerald, 18);
          api.maayanReact('מדהים! התוכן של P1 נשמר ב-Swap ו-P2 קיבל את ה-RAM מיידית!', 'surprised_wow');
          if (triedPrinter && solvedRam) api.markSolved();
        }
        update();
      }

      const onPtr = (ev) => {
        const rect = api.canvas.getBoundingClientRect();
        const x = (ev.clientX - rect.left) * (api.W / rect.width);
        if (x > 210 && x < 410) triggerPreempt();
      };
      api.canvas.addEventListener('pointerdown', onPtr);
      api.onCleanup(() => api.canvas.removeEventListener('pointerdown', onPtr));

      function update() {
        api.setTelemetry([
          { label: 'סוג משאב', val: resType === 'printer' ? 'Non-Preemptable' : 'Preemptable', color: resType === 'printer' ? P.rose : P.emerald },
          { label: 'מחזיק נוכחי', val: owner, color: P.blue },
          { label: 'שמירה ב-Swap', val: swapAnim > 0 ? 'פעילה ✓' : 'אין', color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
          if (resType === 'printer') printProgress = (printProgress + dt * 0.12) % 1;
          K.drawBlueprintGrid(ctx, api.W, api.H);

          const shakeX = shakeT > 0 ? Math.sin(t * 55) * 6 : 0;

          // P1 Card
          K.drawCard(ctx, 28, 36, 152, 136, owner === 'P1' ? '#eff6ff' : '#f8fafc', owner === 'P1' ? P.blue : P.border, 14);
          K.drawText(ctx, 'תהליך P1', 104, 64, { bold: true, size: 15, color: P.ink });
          K.drawPill(ctx, 48, 86, 112, 28, owner === 'P1' ? 'רץ עם המשאב' : 'נשמר ב-Swap', owner === 'P1' ? P.blue : P.slate, '#ffffff');
          K.drawText(ctx, owner === 'P1' ? 'עבודה פעילה...' : 'מוכן להמשך', 104, 140, { size: 11.5, color: P.slate });

          // Center Resource Card (clickable)
          K.drawCard(ctx, 224 + shakeX, 28, 172, 152, resType === 'printer' ? '#fff1f2' : '#ecfdf5', resType === 'printer' ? P.rose : P.emerald, 16);
          K.drawText(ctx, resType === 'printer' ? '🖨️ מדפסת לייזר' : '🧠 מסגרת RAM #4', 310 + shakeX, 56, { bold: true, size: 14, color: P.ink });
          if (resType === 'printer') {
            // Animated paper feeding out
            K.roundRect(ctx, 260 + shakeX, 74, 100, 52, 6); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = P.rose; ctx.lineWidth = 1.5; ctx.stroke();
            for (let l = 0; l < 4; l++) {
              const ly = 84 + l * 10;
              const lw = l <= Math.floor(printProgress * 4) ? 74 : 20;
              K.roundRect(ctx, 272 + shakeX, ly, lw, 4, 2); ctx.fillStyle = P.blue; ctx.fill();
            }
          } else {
            // Animated memory cells
            for (let b = 0; b < 6; b++) {
              const bx = 244 + (b % 3) * 46;
              const by = 74 + Math.floor(b / 3) * 28;
              K.roundRect(ctx, bx, by, 38, 22, 5);
              ctx.fillStyle = owner === 'P2' ? '#d1fae5' : '#dbeafe'; ctx.fill();
              ctx.strokeStyle = owner === 'P2' ? P.emerald : P.blue; ctx.lineWidth = 1.2; ctx.stroke();
              K.drawText(ctx, owner, bx + 19, by + 11, { size: 10, bold: true, color: P.ink });
            }
          }
          K.drawText(ctx, 'לחצו כאן לניסיון הפקעה', 310 + shakeX, 162, { size: 10.5, bold: true, color: P.slate });

          // P2 Card
          K.drawCard(ctx, 440, 36, 152, 136, owner === 'P2' ? '#ecfdf5' : '#fffbeb', owner === 'P2' ? P.emerald : P.amber, 14);
          K.drawText(ctx, 'תהליך P2', 516, 64, { bold: true, size: 15, color: P.ink });
          K.drawPill(ctx, 460, 86, 112, 28, owner === 'P2' ? 'קיבל משאב ✓' : 'ממתין בתור', owner === 'P2' ? P.emerald : P.amber, '#ffffff');
          K.drawText(ctx, owner === 'P2' ? 'מעבד נתונים' : 'בקשת הפקעה', 516, 140, { size: 11.5, color: P.slate });

          // Arrows + traveling pulses
          if (owner === 'P1') {
            K.drawArrow(ctx, 222, 102, 182, 102, P.blue, 2.5);
            K.drawArrow(ctx, 438, 102, 398, 102, P.amber, 2.2, true);
            K.drawPulseDot(ctx, 438 - ((t * 40) % 40), 102, P.amber, 4.5);
          } else {
            K.drawArrow(ctx, 398, 102, 438, 102, P.emerald, 2.5);
            K.drawPulseDot(ctx, 398 + ((t * 45) % 40), 102, P.emerald, 4.5);
          }

          // Swap Disk Box at bottom
          K.drawCard(ctx, 28, 206, 564, 96, '#ffffff', swapAnim > 0 ? P.indigo : P.border, 14);
          K.drawText(ctx, '💾 שטח החלפה בדיסק (Swap Space)', 310, 232, { bold: true, size: 13.5, color: P.indigo });
          K.drawText(ctx, swapAnim > 0 ? '✓ עותק הדף של P1 נשמר בשלמותו ב-Swap וניתן להחזרה בכל רגע!' : (resType === 'printer' ? 'לא ניתן לשמור מצב הדפסה חלקית ל-Swap — הפקעה חסומה.' : 'מוכן לשמירת דף RAM של P1 בעת הפקעה.'), 310, 266, { size: 12, color: P.ink });
        }
      };
    }
  });

  // 6.2: Interactive 3-Process Resource Allocation Graph (RAG) with Live DFS Cycle Detection
  K.registerSim({
    id: '6.2',
    chapter: 6,
    chapterTitleHe: 'פרק 6: קיפאון (Deadlocks)',
    titleHe: '4 תנאי קופמן וגרף הקצאת משאבים (RAG) אינטראקטיבי',
    shortBriefingHe: 'לחצו ישירות על הקשתות או הכפתורים כדי להוסיף ולבטל בקשות משאבים בגרף ה-RAG. אלגוריתם DFS בודק מעגל קיפאון בזמן אמת!',
    challengePromptHe: 'צרו מעגל קיפאון מלא (P1 → R2 → P2 → R3 → P3 → R1 → P1) ואז שברו קשת אחת לשחרור.',
    keyInsightHe: 'כאשר לכל משאב יש מופע יחיד, מעגל בגרף ה-RAG הוא תנאי הכרחי ומספיק לקיפאון; בריבוי מופעים מעגל הוא הכרחי אך לא מספיק.',
    setup(api) {
      let edgeP3R1 = false;
      let multiInstance = false;
      let sawDeadlock = false;
      let t = 0;

      const bCycle = api.addButton('חבר בקשה P3 → R1 (סגור מעגל)', 'ng7-btn-rose', () => {
        edgeP3R1 = !edgeP3R1;
        bCycle.textContent = edgeP3R1 ? 'נתק בקשה P3 → R1 (שבור מעגל)' : 'חבר בקשה P3 → R1 (סגור מעגל)';
        if (edgeP3R1 && !multiInstance) {
          sawDeadlock = true;
          api.particles.burst(310, 145, P.rose, 20);
          api.maayanReact('אזעקת קיפאון! נוצר מעגל סגור בין P1, P2 ו-P3. נסה עכשיו לשבור את הקשת או להוסיף עותק שני ל-R1!', 'warning_oops');
        } else if (!edgeP3R1 && sawDeadlock) {
          api.particles.burst(310, 145, P.emerald, 18);
          api.maayanReact('יש! ניתקת את ההמתנה המעגלית — כל שלושת התהליכים חופשיים להמשיך!', 'celebrate');
          api.markSolved();
        }
        update();
      });
      const bInst = api.addButton('הוסף מופע שני למשאב R1', 'ng7-btn-blue', () => {
        multiInstance = !multiInstance;
        bInst.classList.toggle('active', multiInstance);
        api.maayanReact(multiInstance ? 'וואו! תראה מקרה קצה קלאסי למבחן: יש מעגל ב-RAG, אבל בגלל של-R1 יש 2 מופעים — אין קיפאון!' : 'חזרנו למופע יחיד לכל משאב — מעגל כאן אומר קיפאון ודאי.', 'eureka');
        if (multiInstance && sawDeadlock) api.markSolved();
        update();
      });

      const onPtr = () => bCycle.click();
      api.canvas.addEventListener('pointerdown', onPtr);
      api.onCleanup(() => api.canvas.removeEventListener('pointerdown', onPtr));

      function isDeadlocked() { return edgeP3R1 && !multiInstance; }
      function update() {
        api.setTelemetry([
          { label: 'מעגל ב-RAG', val: edgeP3R1 ? 'קיים' : 'אין', color: edgeP3R1 ? P.amber : P.emerald },
          { label: 'מופעים ל-R1', val: multiInstance ? '2 מופעים' : '1 (יחיד)', color: P.blue },
          { label: 'קיפאון בפועל', val: isDeadlocked() ? 'DEADLOCK!' : 'אין קיפאון ✓', color: isDeadlocked() ? P.rose : P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const dead = isDeadlocked();
          // Positions in hexagon ring: P1(110,80), R2(310,55), P2(510,80), R3(510,205), P3(310,230), R1(110,205)
          const nodes = {
            P1: [110, 80], R2: [310, 58], P2: [510, 80],
            R3: [510, 200], P3: [310, 224], R1: [110, 200]
          };
          const edges = [
            ['R1', 'P1', P.emerald, false],
            ['P1', 'R2', dead ? P.rose : P.blue, true],
            ['R2', 'P2', P.emerald, false],
            ['P2', 'R3', dead ? P.rose : P.blue, true],
            ['R3', 'P3', P.emerald, false]
          ];
          if (edgeP3R1) edges.push(['P3', 'R1', dead ? P.rose : P.amber, true]);

          edges.forEach(([a, b, col, dashed], idx) => {
            const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
            const ang = Math.atan2(y2 - y1, x2 - x1);
            const sx = x1 + Math.cos(ang) * 32, sy = y1 + Math.sin(ang) * 32;
            const ex = x2 - Math.cos(ang) * 32, ey = y2 - Math.sin(ang) * 32;
            K.drawArrow(ctx, sx, sy, ex, ey, col, dead ? 3 : 2.3, dashed);
            if (edgeP3R1) {
              const p = (t * 0.8 + idx * 0.15) % 1;
              K.drawPulseDot(ctx, sx + (ex - sx) * p, sy + (ey - sy) * p, dead ? P.rose : P.amber, 4.5);
            }
          });

          // Draw Processes (Circles)
          ['P1', 'P2', 'P3'].forEach((id) => {
            const [x, y] = nodes[id];
            ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2);
            ctx.fillStyle = dead ? '#fff1f2' : '#eff6ff'; ctx.fill();
            ctx.lineWidth = 2.5; ctx.strokeStyle = dead ? P.rose : P.blue; ctx.stroke();
            K.drawText(ctx, id, x, y, { bold: true, size: 14, color: P.ink });
          });

          // Draw Resources (Squares with instance dots)
          ['R1', 'R2', 'R3'].forEach((id) => {
            const [x, y] = nodes[id];
            const cnt = (id === 'R1' && multiInstance) ? 2 : 1;
            K.drawCard(ctx, x - 30, y - 24, 60, 48, '#f8fafc', P.indigo, 10);
            K.drawText(ctx, id, x, y - 7, { bold: true, size: 13, color: P.indigo });
            for (let d = 0; d < cnt; d++) {
              ctx.beginPath(); ctx.arc(x + (cnt === 2 ? (d === 0 ? -9 : 9) : 0), y + 11, 4.5, 0, Math.PI * 2);
              ctx.fillStyle = P.indigo; ctx.fill();
            }
          });

          // 4 Coffman badges at bottom
          const conds = ['מניעה הדדית', 'החזק והמתן', 'אי-הפקעה', 'המתנה מעגלית'];
          conds.forEach((c, i) => {
            const on = i < 3 || dead;
            K.drawPill(ctx, 20 + i * 147, 290, 140, 28, c, on ? (i === 3 ? P.rose : P.indigo) : P.slate, '#ffffff', 10.5);
          });
        }
      };
    }
  });

  // 6.3: Ostrich Algorithm Economic & Risk Curve
  K.registerSim({
    id: '6.3',
    chapter: 6,
    chapterTitleHe: 'פרק 6: קיפאון (Deadlocks)',
    titleHe: 'אסטרטגיות התמודדות ואלגוריתם בת היענה',
    shortBriefingHe: 'שנו את שכיחות הקיפאון ורמת הקריטיות (מחשב ביתי מול בקר טיסה) וצפו בעקומת העלות מול הסיכון בזמן אמת.',
    challengePromptHe: 'העלו את הקריטיות ל-90% ומעלה כדי לראות מדוע במערכת קריטית חייבים לעבור מבת היענה למניעה/התחמקות.',
    keyInsightHe: 'מערכות הפעלה כלליות (Linux/Windows) בוחרות באלגוריתם בת היענה כשהתקורה המתמדת של מניעה יקרה יותר מקיפאון נדיר.',
    setup(api) {
      let rarity = 88;
      let crit = 25;
      let animO = 4, animD = 28, animP = 68;

      api.addSlider('נדירות קיפאון (%)', 10, 99, 88, 1, (v) => {
        rarity = v;
        api.maayanReact(v > 80 ? 'כשהקיפאון נדיר מאוד, חבל להאט את כל המערכת ב-30% כל היום!' : 'כשהקיפאון קורה לעיתים קרובות, אסור להתעלם ממנו!', 'thinking');
        update();
      });
      api.addSlider('קריטיות מערכת (%)', 10, 100, 25, 5, (v) => {
        crit = v;
        if (v >= 90) {
          api.maayanReact('בבקר טיסה או מכשור רפואי, אפילו סיכוי של 0.1% לקיפאון אסור — עוברים מיד למניעה!', 'eureka');
          api.markSolved();
        }
        update();
      });

      function rec() {
        if (crit >= 75) return { name: 'מניעה / בנקאי', col: P.rose };
        if (rarity >= 70 && crit < 55) return { name: 'בת היענה (Ostrich)', col: P.emerald };
        return { name: 'גילוי והתאוששות', col: P.blue };
      }
      function update() {
        const r = rec();
        api.setTelemetry([
          { label: 'המלצת מערכת', val: r.name, color: r.col },
          { label: 'מדד סיכון', val: Math.round((100 - rarity) * crit / 100) + '%', color: P.rose },
          { label: 'תקורת מניעה', val: Math.round(70 - rarity * 0.25) + '%', color: P.amber }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const r = rec();
          const tO = Math.min(100, Math.round((100 - rarity) * (crit / 45)));
          const tD = Math.min(100, 28 + Math.round((100 - rarity) * 0.2));
          const tP = 68;
          animO += (tO - animO) * Math.min(1, dt * 8);
          animD += (tD - animD) * Math.min(1, dt * 8);
          animP += (tP - animP) * Math.min(1, dt * 8);

          const items = [
            { name: 'בת היענה (Ostrich)', cost: 4, risk: animO, col: P.emerald },
            { name: 'גילוי והתאוששות (Detection)', cost: animD, risk: Math.max(5, animO * 0.25), col: P.blue },
            { name: 'מניעה קשיחה (Prevention)', cost: animP, risk: 2, col: P.indigo }
          ];
          items.forEach((it, i) => {
            const y = 32 + i * 76;
            K.drawCard(ctx, 28, y, 564, 64, '#ffffff', P.border, 12);
            K.drawText(ctx, it.name, 576, y + 20, { align: 'right', bold: true, size: 13, color: P.ink });
            K.drawText(ctx, 'תקורה: ' + Math.round(it.cost) + '%', 48, y + 20, { align: 'left', size: 11, color: P.slate });
            K.roundRect(ctx, 48, y + 36, 220, 14, 7); ctx.fillStyle = '#e2e8f0'; ctx.fill();
            K.roundRect(ctx, 48, y + 36, Math.max(10, it.cost * 2.2), 14, 7); ctx.fillStyle = it.col; ctx.fill();

            K.drawText(ctx, 'סיכון: ' + Math.round(it.risk) + '%', 292, y + 20, { align: 'left', size: 11, color: P.rose });
            K.roundRect(ctx, 292, y + 36, 175, 14, 7); ctx.fillStyle = '#fee2e2'; ctx.fill();
            K.roundRect(ctx, 292, y + 36, Math.max(8, it.risk * 1.75), 14, 7); ctx.fillStyle = P.rose; ctx.fill();
          });
          K.drawPill(ctx, 130, 274, 360, 36, 'בחירה מיטבית: ' + r.name, r.col, '#ffffff', 12.5);
        }
      };
    }
  });

  // 6.4: Deadlock Detection Matrix & Recovery Victim Picker
  K.registerSim({
    id: '6.4',
    chapter: 6,
    chapterTitleHe: 'פרק 6: קיפאון (Deadlocks)',
    titleHe: 'גילוי קיפאון והתאוששות (Detection & Recovery)',
    shortBriefingHe: 'הריצו את סורק הגילוי (Detection) כדי לזהות תהליכים חסומים, ואז בחרו קורבן בעלות מינימלית (Rollback או Termination) לשחרור המשאבים.',
    challengePromptHe: 'סרקו לגילוי קיפאון ובחרו התאוששות בעלות הנמוכה ביותר (Checkpoint Rollback על P2).',
    keyInsightHe: 'לאחר גילוי קבוצת התהליכים התקועים, בוחרים שיטת התאוששות (הפקעה, שחזור Checkpoint או חיסול) תוך מזעור אובדן עבודה.',
    setup(api) {
      let scanned = false;
      let recovered = false;
      let method = 'ממתין';
      let scanX = 0;

      api.addButton('1. סרוק מטריצות לגילוי', 'ng7-btn-blue', () => {
        scanned = true; scanX = 0;
        api.particles.burst(380, 130, P.rose, 16);
        api.maayanReact('הסורק מצא קיפאון בין P1 ל-P2! שים לב של-P2 יש Checkpoint טרי ולכן שחזור שלו זול בהרבה!', 'warning_oops');
        update();
      });
      api.addButton('2. שחזר Checkpoint ל-P2 (עלות נמוכה)', 'ng7-btn-emerald', () => {
        if (!scanned) { api.maayanReact('בוא נריץ קודם את סורק הגילוי כדי לזהות מי תקוע!', 'thinking'); return; }
        recovered = true; method = 'Checkpoint Rollback';
        api.particles.burst(310, 150, P.emerald, 20);
        api.maayanReact('בחירה חכמה! P2 חזר רק 2 שניות אחורה, שחרר את R3 וכל המערכת השתחררה!', 'celebrate');
        api.markSolved();
        update();
      });
      api.addButton('אפס תרחיש', 'ng7-btn-ghost', () => { scanned = false; recovered = false; method = 'ממתין'; update(); });

      function update() {
        api.setTelemetry([
          { label: 'סטטוס סריקה', val: scanned ? 'נסרק ✓' : 'טרם נסרק', color: P.blue },
          { label: 'תהליכים תקועים', val: recovered ? '0' : '2 (P1, P2)', color: recovered ? P.emerald : P.rose },
          { label: 'התאוששות', val: method, color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          if (scanned && !recovered) scanX = (scanX + dt * 240) % 560;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const procs = [
            { id: 'P0', hold: 'R1', req: '—', ckpt: 'רץ תקין', dead: false },
            { id: 'P1', hold: 'R2', req: 'R3', ckpt: 'עבודה: 45 דק׳', dead: true },
            { id: 'P2', hold: 'R3', req: 'R2', ckpt: 'Checkpoint: לפני 2 שנ׳', dead: true }
          ];
          procs.forEach((p, i) => {
            const x = 32 + i * 190;
            const isD = p.dead && scanned && !recovered;
            K.drawCard(ctx, x, 42, 174, 174, recovered ? '#ecfdf5' : (isD ? '#fff1f2' : '#ffffff'), recovered ? P.emerald : (isD ? P.rose : P.blue), 14);
            K.drawText(ctx, p.id, x + 87, 68, { bold: true, size: 17, color: P.ink });
            K.drawText(ctx, 'מחזיק: ' + p.hold + ' | מבקש: ' + p.req, x + 87, 102, { size: 11.5, color: P.slate });
            K.drawText(ctx, p.ckpt, x + 87, 130, { size: 11, bold: i === 2, color: i === 2 ? P.emerald : P.slate });
            K.drawPill(ctx, x + 22, 162, 130, 30, isD ? 'תקוע בקיפאון!' : (recovered ? 'משוחרר ✓' : 'במעקב'), isD ? P.rose : (recovered ? P.emerald : P.blue), '#ffffff');
          });
          if (scanned && !recovered) {
            ctx.strokeStyle = 'rgba(225,29,72,0.45)'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(32 + scanX, 42); ctx.lineTo(32 + scanX, 216); ctx.stroke();
          }
          K.drawCard(ctx, 32, 238, 554, 62, '#ffffff', P.border, 12);
          K.drawText(ctx, recovered ? '✓ ההתאוששות הושלמה במינימום אובדן עבודה!' : (scanned ? 'נמצא קיפאון! ל-P2 יש Checkpoint טרי — שחזרו אותו לשחרור R3.' : 'לחצו על "סרוק מטריצות" להפעלת אלגוריתם הגילוי.'), 309, 269, { bold: true, size: 12.5, color: P.ink });
        }
      };
    }
  });

  // 6.5: FULL 3-Resource Vector (A, B, C) Banker's Algorithm Interactive Matrix!
  K.registerSim({
    id: '6.5',
    chapter: 6,
    chapterTitleHe: 'פרק 6: קיפאון (Deadlocks)',
    titleHe: 'אלגוריתם הבנקאי המלא (3 משאבים A, B, C)',
    shortBriefingHe: 'לחצו ישירות על שורות התהליכים בטבלה (או על הכפתורים) כדי להריץ כל תהליך שמקיים Need ≤ Work בכל 3 המשאבים (A, B, C) ולבנות סדרה בטוחה!',
    challengePromptHe: 'מצאו סדרה בטוחה מלאה עבור כל 4 התהליכים (למשל P1 → P3 → P0 → P2).',
    keyInsightHe: 'באלגוריתם הבנקאי עם m סוגי משאבים, תהליך יכול לסיים רק אם Need[i] ≤ Work בכל רכיב (A, B, C), ואז Work = Work + Allocation[i].',
    setup(api) {
      let work = [3, 3, 2];
      let seq = [];
      const initProcs = () => [
        { id: 'P0', alloc: [0, 1, 0], max: [7, 5, 3], done: false },
        { id: 'P1', alloc: [2, 0, 0], max: [3, 2, 2], done: false },
        { id: 'P2', alloc: [3, 0, 2], max: [9, 0, 2], done: false },
        { id: 'P3', alloc: [2, 1, 1], max: [2, 2, 2], done: false }
      ];
      let procs = initProcs();

      function needOf(p) { return [p.max[0] - p.alloc[0], p.max[1] - p.alloc[1], p.max[2] - p.alloc[2]]; }
      function fits(n) { return n[0] <= work[0] && n[1] <= work[1] && n[2] <= work[2]; }

      function tryRun(idx) {
        const p = procs[idx];
        if (p.done) return;
        const n = needOf(p);
        if (fits(n)) {
          p.done = true;
          work = [work[0] + p.alloc[0], work[1] + p.alloc[1], work[2] + p.alloc[2]];
          seq.push(p.id);
          api.particles.burst(310, 96 + idx * 46, P.emerald, 16);
          api.maayanReact('מעולה! עבור ' + p.id + ' מתקיים (' + n.join(',') + ') ≤ Work! הוא מסיים ומחזיר (' + p.alloc.join(',') + ') לקופה!', 'eureka');
          if (seq.length === 4) api.markSolved();
        } else {
          api.particles.burst(310, 96 + idx * 46, P.rose, 14);
          api.maayanReact('עצור! ל-' + p.id + ' דרוש Need=(' + n.join(',') + ') אבל ב-Work יש רק (' + work.join(',') + '). בחר תהליך אחר קודם!', 'warning_oops');
        }
        update();
      }

      ['P0', 'P1', 'P2', 'P3'].forEach((id, i) => {
        api.addButton('הרץ ' + id, i === 1 || i === 3 ? 'ng7-btn-emerald' : 'ng7-btn-blue', () => tryRun(i));
      });
      api.addButton('אפס בנקאי', 'ng7-btn-ghost', () => {
        work = [3, 3, 2]; seq = []; procs = initProcs(); update();
      });

      const onPtr = (ev) => {
        const rect = api.canvas.getBoundingClientRect();
        const y = (ev.clientY - rect.top) * (api.H / rect.height);
        const idx = Math.floor((y - 74) / 46);
        if (idx >= 0 && idx < 4) tryRun(idx);
      };
      api.canvas.addEventListener('pointerdown', onPtr);
      api.onCleanup(() => api.canvas.removeEventListener('pointerdown', onPtr));

      function update() {
        api.setTelemetry([
          { label: 'Work (A,B,C)', val: '(' + work.join(', ') + ')', color: P.emerald },
          { label: 'סדרה בטוחה', val: seq.length ? seq.join(' → ') : 'בחרו תהליך', color: P.blue },
          { label: 'הושלמו', val: seq.length + ' / 4', color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawPill(ctx, 165, 14, 290, 32, 'וקטור קופה פנויה Work = (' + work.join(', ') + ')', P.indigo, '#ffffff', 12);
          // Header
          K.drawText(ctx, 'תהליך', 555, 62, { bold: true, size: 12, color: P.slate });
          K.drawText(ctx, 'Allocation', 440, 62, { bold: true, size: 12, color: P.slate });
          K.drawText(ctx, 'Max', 320, 62, { bold: true, size: 12, color: P.slate });
          K.drawText(ctx, 'Need (Max-Alloc)', 200, 62, { bold: true, size: 12, color: P.slate });
          K.drawText(ctx, 'סטטוס', 78, 62, { bold: true, size: 12, color: P.slate });

          procs.forEach((p, i) => {
            const y = 74 + i * 46;
            const n = needOf(p);
            const ok = !p.done && fits(n);
            K.drawCard(ctx, 20, y, 580, 40, p.done ? '#ecfdf5' : (ok ? '#eff6ff' : '#fff1f2'), p.done ? P.emerald : (ok ? P.blue : P.rose), 10);
            K.drawText(ctx, p.id, 555, y + 20, { bold: true, size: 14, color: P.ink });
            K.drawText(ctx, '(' + p.alloc.join(', ') + ')', 440, y + 20, { size: 12.5, color: P.ink });
            K.drawText(ctx, '(' + p.max.join(', ') + ')', 320, y + 20, { size: 12.5, color: P.slate });
            K.drawText(ctx, '(' + n.join(', ') + ')', 200, y + 20, { bold: true, size: 12.5, color: ok ? P.emerald : P.rose });
            K.drawPill(ctx, 30, y + 7, 98, 26, p.done ? 'סיים ✓' : (ok ? 'ניתן להרצה' : 'ממתין'), p.done ? P.emerald : (ok ? P.blue : P.rose), '#ffffff', 10.5);
          });

          K.drawCard(ctx, 20, 268, 580, 50, '#ffffff', P.border, 12);
          K.drawText(ctx, seq.length === 4 ? '🏆 סדרה בטוחה מאומתת: ' + seq.join(' → ') : 'לחצו על כל שורה ירוקה/כחולה בטבלה להרצת התהליך!', 310, 293, { bold: true, size: 13, color: P.ink });
        }
      };
    }
  });

  // 6.6: Deadlock Prevention — Breaking Each of the 4 Coffman Conditions
  K.registerSim({
    id: '6.6',
    chapter: 6,
    chapterTitleHe: 'פרק 6: קיפאון (Deadlocks)',
    titleHe: 'מניעת קיפאון (Deadlock Prevention) ומספור משאבים',
    shortBriefingHe: 'בחרו איזה מתנאי קופמן לשבור (Spooling, בקשה מראש, הפקעה או מספור משאבים עולה R1 < R2 < R3) ונסו ליצור בקשה הפוכה.',
    challengePromptHe: 'הפעילו מספור משאבים עולה ובדקו שהבקשה ההפוכה (R2 → R1) נחסמת אוטומטית.',
    keyInsightHe: 'שבירת תנאי ההמתנה המעגלית באמצעות מספור משאבים מוחלט היא שיטת המניעה המעשית והנפוצה ביותר בקרנלים מודרניים.',
    setup(api) {
      let ordered = false;
      let blocked = false;
      let t = 0;

      const bOrd = api.addButton('הפעל חוק סדר עולה (R1 < R2 < R3)', 'ng7-btn-emerald', () => {
        ordered = !ordered;
        bOrd.classList.toggle('active', ordered);
        api.maayanReact(ordered ? 'חוק הסדר העולה פעיל! כעת נסה לשגר בקשה הפוכה מ-R2 ל-R1.' : 'החוק כובה — תהליכים חופשיים ליצור מעגלים.', 'thinking');
        update();
      });
      api.addButton('שגר בקשה הפוכה (R2 → R1)', 'ng7-btn-amber', () => {
        if (ordered) {
          blocked = true;
          api.particles.burst(310, 170, P.emerald, 18);
          api.maayanReact('נחסם! בגלל ש-1 < 2, אי אפשר לבקש את R1 כשכבר מחזיקים את R2 — ולכן מעגל בלתי אפשרי מתמטית!', 'celebrate');
          api.markSolved();
        } else {
          api.particles.burst(310, 170, P.rose, 14);
          api.maayanReact('הבקשה ההפוכה עברה ויצרה סיכון למעגל! הפעל את חוק הסדר העולה.', 'warning_oops');
        }
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מספור משאבים', val: ordered ? 'R1 < R2 < R3 ✓' : 'ללא סדר', color: ordered ? P.emerald : P.rose },
          { label: 'בקשה הפוכה', val: blocked ? 'נחסמה ✓' : 'ממתין', color: P.blue }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          ['R1 (#1)', 'R2 (#2)', 'R3 (#3)'].forEach((lbl, i) => {
            const x = 44 + i * 190;
            K.drawCard(ctx, x, 66, 152, 76, '#eff6ff', P.blue, 14);
            K.drawText(ctx, lbl, x + 76, 104, { bold: true, size: 15, color: P.ink });
            if (i < 2) {
              K.drawArrow(ctx, x + 154, 104, x + 188, 104, P.emerald, 3);
              K.drawPulseDot(ctx, x + 154 + ((t * 36) % 34), 104, P.emerald, 4.5);
            }
          });
          // Reverse arc
          ctx.beginPath();
          ctx.strokeStyle = ordered ? P.slate : P.rose;
          ctx.lineWidth = 2.8;
          ctx.setLineDash([6, 5]);
          ctx.moveTo(310, 148);
          ctx.quadraticCurveTo(215, 224, 120, 148);
          ctx.stroke();
          ctx.setLineDash([]);
          K.drawPill(ctx, 130, 196, 360, 32, ordered ? '🛡️ בקשה יורדת (R2 → R1) חסומה מתמטית!' : '⚠️ בקשה יורדת מותרת — סכנת מעגל!', ordered ? P.emerald : P.rose, '#ffffff', 12);
          K.drawCard(ctx, 40, 248, 540, 56, '#ffffff', P.border, 12);
          K.drawText(ctx, 'הוכחה בשלילה: בכל מעגל סגור קיים קודקוד מקסימלי המבקש משאב קטן ממנו — סתירה!', 310, 276, { bold: true, size: 12, color: P.ink });
        }
      };
    }
  });

  // 6.7: 2PL, Livelock & Starvation + Aging
  K.registerSim({
    id: '6.7',
    chapter: 6,
    chapterTitleHe: 'פרק 6: קיפאון (Deadlocks)',
    titleHe: 'נעילה דו-שלבית (2PL), Livelock והרעבה (Starvation)',
    shortBriefingHe: 'הבחינו בין Livelock (שני תהליכים מנומסים שמשנים מצב בלי להתקדם) לבין הרעבה, והפעילו מנגנון Aging שגורם לתהליך המורעב לטפס לראש התור.',
    challengePromptHe: 'עברו למצב הרעבה והפעילו Aging עד שהתהליך P_low עוקף ומקבל מעבד.',
    keyInsightHe: 'ב-Livelock יש פעילות CPU של 100% ללא התקדמות; בהרעבה תהליך נדחק לתחתית התור, ו-Aging מעלה את קדימותו עם הזמן.',
    setup(api) {
      let mode = 'livelock';
      let aging = false;
      let pLowPrio = 1;
      let t = 0;

      const bL = api.addButton('Livelock (מסדרון מנומס)', 'ng7-btn-ghost active', () => {
        mode = 'livelock'; aging = false;
        bL.classList.add('active'); bS.classList.remove('active');
        api.maayanReact('בדיוק כמו שני אנשים במסדרון שזזים יחד ימינה ושמאלה — עבודה של 100%, התקדמות 0!', 'surprised_wow');
        update();
      });
      const bS = api.addButton('הרעבה (Starvation)', 'ng7-btn-ghost', () => {
        mode = 'starvation'; pLowPrio = 1; aging = false;
        bS.classList.add('active'); bL.classList.remove('active');
        api.maayanReact('מסכן P_low... תהליכים בקדימות גבוהה עוקפים אותו בלי סוף. נסה להפעיל Aging!', 'thinking');
        update();
      });
      api.addButton('הפעל התיישנות (Aging)', 'ng7-btn-emerald', () => {
        mode = 'starvation'; aging = true; pLowPrio = 9;
        bS.classList.add('active'); bL.classList.remove('active');
        api.particles.burst(310, 110, P.emerald, 18);
        api.maayanReact('איזה יופי! כל שנייה של המתנה העלתה את הקדימות של P_low עד שקיבל מעבד!', 'celebrate');
        api.markSolved();
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מצב', val: mode === 'livelock' ? 'Livelock' : 'Starvation', color: P.indigo },
          { label: 'קדימות P_low', val: String(pLowPrio), color: aging ? P.emerald : P.rose },
          { label: 'Aging', val: aging ? 'פעיל ✓' : 'כבוי', color: aging ? P.emerald : P.amber }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (mode === 'livelock') {
            const sway = Math.sin(t * 5.2) * 55;
            K.drawCard(ctx, 130 + sway, 68, 136, 92, '#fffbeb', P.amber, 14);
            K.drawText(ctx, 'תהליך A', 198 + sway, 102, { bold: true, size: 15, color: P.ink });
            K.drawText(ctx, 'זז הצידה...', 198 + sway, 132, { size: 12, color: P.amber, bold: true });
            K.drawCard(ctx, 354 + sway, 68, 136, 92, '#fff1f2', P.rose, 14);
            K.drawText(ctx, 'תהליך B', 422 + sway, 102, { bold: true, size: 15, color: P.ink });
            K.drawText(ctx, 'זז לאותו צד!', 422 + sway, 132, { size: 12, color: P.rose, bold: true });
            K.drawPill(ctx, 120, 214, 380, 34, 'CPU = 100%  |  התקדמות אמיתית = 0!', P.rose, '#ffffff', 12.5);
          } else {
            const targetY = aging ? 52 : 188;
            K.drawCard(ctx, 44, 120, 240, 56, '#eff6ff', P.blue, 12);
            K.drawText(ctx, 'תהליכים קצרים (קדימות 7)', 164, 148, { bold: true, size: 13, color: P.ink });
            K.drawCard(ctx, 326, targetY, 250, 62, aging ? '#ecfdf5' : '#fff1f2', aging ? P.emerald : P.rose, 14);
            K.drawText(ctx, 'P_low (קדימות ' + pLowPrio + ')', 451, targetY + 31, { bold: true, size: 14.5, color: aging ? P.emerald : P.rose });
            K.drawPill(ctx, 110, 266, 400, 32, aging ? '✓ Aging העלה את P_low לראש התור!' : '⚠️ P_low תקוע בתחתית התור ללא מעבד', aging ? P.emerald : P.rose, '#ffffff', 12);
          }
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 7 DEEP STUDIO Simulations (7.1 - 7.10) — Virtualization & Cloud
 * 24-Access EPT 2D Walk + 32-Page Pre-Copy Grid + Direct Manipulation + 6 Poses
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // 7.1: VMM Consolidation & Fault Isolation
  K.registerSim({
    id: '7.1',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'מיקום שכבת ה-VMM ואיחוד שרתים (Consolidation)',
    shortBriefingHe: 'אחדו עד 3 מכונות וירטואליות על שרת פיזי יחיד, ולחצו על כל מכונה כדי לבדוק בידוד תקלות מלא בזמן אמת.',
    challengePromptHe: 'אחדו 3 מכונות וירטואליות והפעילו קריסת קרנל ב-VM1 כדי לוודא ש-VM2 ו-VM3 ממשיכות לרוץ חלק.',
    keyInsightHe: 'שכבת ה-VMM מאפשרת איחוד שרתים לניצולת גבוהה תוך בידוד הרמטי של תקלות ואבטחה בין מכונות אורח.',
    setup(api) {
      let vmCount = 2;
      let crashed = [false, false, false];
      let t = 0;

      api.addSlider('מספר מכונות (VMs)', 1, 3, 2, 1, (v) => {
        vmCount = v;
        api.maayanReact('מעולה! ניצולת השרת הפיזי קפצה ל-' + (v * 31) + '% בלי להוסיף חומרה!', 'surprised_wow');
        update();
      });
      api.addButton('הדמה קריסת קרנל ב-VM1', 'ng7-btn-rose', () => {
        crashed[0] = !crashed[0];
        api.particles.burst(118, 95, crashed[0] ? P.rose : P.emerald, 16);
        if (crashed[0]) {
          api.maayanReact('VM1 קרסה, אבל תראה — שכבת ה-Hypervisor מבודדת אותה ו-VM2/VM3 לא מרגישות כלום!', 'eureka');
          if (vmCount >= 3) api.markSolved();
        }
        update();
      });

      function update() {
        const alive = Array.from({ length: vmCount }, (_, i) => !crashed[i]).filter(Boolean).length;
        api.setTelemetry([
          { label: 'מכונות פעילות', val: alive + ' / ' + vmCount, color: P.emerald },
          { label: 'ניצולת שרת', val: (vmCount * 31) + '%', color: P.blue },
          { label: 'בידוד תקלות', val: '100% ✓', color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const names = ['VM1 (Ubuntu)', 'VM2 (Windows)', 'VM3 (FreeBSD)'];
          for (let i = 0; i < vmCount; i++) {
            const x = 32 + i * 190;
            const cr = crashed[i];
            K.drawCard(ctx, x, 30, 172, 126, cr ? '#fff1f2' : '#eff6ff', cr ? P.rose : P.blue, 14);
            K.drawText(ctx, names[i], x + 86, 58, { bold: true, size: 13.5, color: P.ink });
            K.drawPill(ctx, x + 24, 84, 124, 28, cr ? 'Kernel Panic!' : 'רצה חלק ✓', cr ? P.rose : P.emerald, '#ffffff');
            // Animated heartbeat bar
            if (!cr) {
              const w = 40 + (Math.sin(t * 4 + i * 2) * 0.5 + 0.5) * 80;
              K.roundRect(ctx, x + 26, 126, 120, 10, 5); ctx.fillStyle = '#dbeafe'; ctx.fill();
              K.roundRect(ctx, x + 26, 126, w, 10, 5); ctx.fillStyle = P.blue; ctx.fill();
            }
          }
          K.drawCard(ctx, 32, 180, 554, 52, '#eef2ff', P.indigo, 12);
          K.drawText(ctx, 'Hypervisor / VMM — בידוד מלא בין המכונות', 309, 206, { bold: true, size: 14, color: P.indigo });
          K.drawCard(ctx, 32, 246, 554, 52, '#f1f5f9', P.slate, 12);
          K.drawText(ctx, 'חומרה פיזית משותפת (CPU • RAM • SSD • NIC)', 309, 272, { bold: true, size: 13.5, color: P.ink });
        }
      };
    }
  });

  // 7.2: Trap-and-Emulate & Popek-Goldberg
  K.registerSim({
    id: '7.2',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'משפט Popek-Goldberg ו-Trap-and-Emulate',
    shortBriefingHe: 'שגרו פקודות מ-Guest OS (Ring 1) ובדקו את תנאי Popek-Goldberg: האם כל פקודה רגישה אכן גורמת למלכודת Trap אל ה-VMM?',
    challengePromptHe: 'שגרו פקודת POPF (רגישה אך לא מיוחסת ב-x86) כדי לחשוף את הכשל השקט.',
    keyInsightHe: 'לפי משפט Popek-Goldberg, ארכיטקטורה ניתנת לווירטואליזציה קלאסית רק אם Sensitive ⊆ Privileged; ב-x86 היו 17 פקודות שהפרו זאת (כמו POPF).',
    setup(api) {
      let inst = 'HLT';
      let trapped = true;
      let pulseY = 0;

      api.addButton('שגר HLT (רגישה + מיוחסת)', 'ng7-btn-emerald', () => {
        inst = 'HLT'; trapped = true; pulseY = 0;
        api.particles.burst(310, 165, P.emerald, 14);
        api.maayanReact('יופי! HLT מיוחסת ולכן מפעילה Trap ל-VMM שמבצע אמולציה מושלמת.', 'eureka');
        update();
      });
      api.addButton('שגר POPF ב-x86 (רגישה ולא מיוחסת!)', 'ng7-btn-rose', () => {
        inst = 'POPF'; trapped = false; pulseY = 0;
        api.particles.burst(310, 165, P.rose, 20);
        api.maayanReact('תפסת את הפרצה ההיסטורית של x86! POPF לא גורמת ל-Trap ב-Ring 1 אלא נכשלת בשקט!', 'warning_oops');
        api.markSolved();
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'פקודה', val: inst, color: P.indigo },
          { label: 'Trap ל-VMM', val: trapped ? 'כן ✓' : 'לא! (כשל שקט)', color: trapped ? P.emerald : P.rose },
          { label: 'Popek-Goldberg', val: trapped ? 'מתקיים' : 'מופר!', color: trapped ? P.emerald : P.rose }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          pulseY = (pulseY + dt * 75) % 66;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 38, 30, 544, 68, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'Guest OS (Ring 1) — פקודה נוכחית: ' + inst, 310, 64, { bold: true, size: 15, color: P.ink });
          K.drawArrow(ctx, 310, 100, 310, 166, trapped ? P.emerald : P.rose, 3);
          K.drawPulseDot(ctx, 310, 100 + pulseY, trapped ? P.emerald : P.rose, 5.5);

          K.drawCard(ctx, 38, 170, 544, 76, trapped ? '#ecfdf5' : '#fff1f2', trapped ? P.emerald : P.rose, 14);
          K.drawText(ctx, trapped ? '⚡ Trap ל-VMM (Ring 0) → אמולציה מדויקת!' : '⚠️ אין Trap! דגל הפסיקות IF לא השתנה והאורח לא יודע!', 310, 208, { bold: true, size: 13.5, color: trapped ? P.emerald : P.rose });
          K.drawPill(ctx, 130, 266, 360, 34, 'תנאי Popek-Goldberg: Sensitive ⊆ Privileged', P.indigo, '#ffffff', 12);
        }
      };
    }
  });

  // 7.3: Type 1 vs Type 2 vs KVM Animated Latency Race
  K.registerSim({
    id: '7.3',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'Type 1 (Bare-Metal) מול Type 2 (Hosted) ו-KVM',
    shortBriefingHe: 'צפו במרוץ ביצועים חי של שכבות מעבר בין Type 1, Type 2 ו-Linux KVM והשוו את התקורה.',
    challengePromptHe: 'השוו בין שלוש הארכיטקטורות ובחרו Type 1 להשגת תקורה מינימלית.',
    keyInsightHe: 'Type 1 ו-KVM רצים ישירות ב-Ring 0 על החומרה, בעוד Type 2 עובר דרך Host OS ומוסיף תקורה משמעותית.',
    setup(api) {
      let arch = 'type2';
      const seen = new Set(['type2']);
      const map = {
        type1: { ov: 3, layers: ['Guest Apps', 'Guest OS', 'Type 1 Hypervisor (ESXi / Xen)', 'Physical Hardware'] },
        type2: { ov: 19, layers: ['Guest Apps', 'Guest OS', 'Type 2 VMM (VirtualBox)', 'Host OS (Windows/macOS)', 'Physical Hardware'] },
        kvm: { ov: 4, layers: ['Guest Apps', 'Guest OS', 'Linux Kernel + KVM Module', 'Physical Hardware'] }
      };
      let t = 0;

      function pick(a, msg, pose) {
        arch = a; seen.add(a);
        api.maayanReact(msg, pose);
        if (seen.size >= 3 && a === 'type1') api.markSolved();
        update();
      }
      api.addButton('Type 1 (Bare-Metal)', 'ng7-btn-emerald', () => pick('type1', 'Type 1 יושב ישר על הברזל — תקורה זעירה של 3% בלבד!', 'eureka'));
      api.addButton('Type 2 (Hosted)', 'ng7-btn-amber', () => pick('type2', 'ב-Type 2 כל בקשת חומרה עוברת גם דרך ה-Host OS!', 'thinking'));
      api.addButton('Linux KVM', 'ng7-btn-blue', () => pick('kvm', 'KVM הופך את קרנל לינוקס עצמו להיפרווייזור מהיר!', 'surprised_wow'));

      function update() {
        api.setTelemetry([
          { label: 'ארכיטקטורה', val: arch.toUpperCase(), color: P.indigo },
          { label: 'שכבות מעבר', val: String(map[arch].layers.length), color: P.blue },
          { label: 'תקורת CPU', val: map[arch].ov + '%', color: arch === 'type2' ? P.rose : P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const L = map[arch].layers;
          const cols = [P.sky, P.blue, P.indigo, P.amber, P.slate];
          L.forEach((lbl, i) => {
            const y = 26 + i * 56;
            K.drawCard(ctx, 72, y, 476, 46, '#ffffff', cols[i % cols.length], 10);
            K.drawText(ctx, lbl, 310, y + 23, { bold: true, size: 13.5, color: P.ink });
          });
          // Moving packet dot traveling vertically through layers
          const maxY = 26 + (L.length - 1) * 56 + 23;
          const py = 49 + ((t * 95) % (maxY - 49));
          K.drawPulseDot(ctx, 50, py, arch === 'type2' ? P.rose : P.emerald, 6);
        }
      };
    }
  });

  // 7.4: Binary Translation vs Hardware-Assisted VT-x
  K.registerSim({
    id: '7.4',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'תרגום בינארי דינמי (BT) מול סיוע חומרה (VT-x)',
    shortBriefingHe: 'השוו שכתוב קוד דינמי במטמון תרגום (Binary Translation) מול מצבי VMX Non-Root / Root ו-VM Exit בחומרת Intel VT-x.',
    challengePromptHe: 'עברו ל-Intel VT-x והפעילו VM Exit כדי לצפות בשמירת המצב ב-VMCS וחזרה ב-VM Entry.',
    keyInsightHe: 'Intel VT-x מוסיף מצב Root ו-Non-Root כך שאורח רץ ב-Ring 0 ללא שכתוב קוד ופקודות רגישות מבצעות VM Exit חומרתי.',
    setup(api) {
      let mode = 'bt';
      let exits = 0;
      let anim = 0;

      api.addButton('Binary Translation (BT)', 'ng7-btn-amber', () => { mode = 'bt'; api.maayanReact('בתרגום בינארי משכתבים פקודות בעייתיות לתוך Translation Cache בזמן ריצה.', 'thinking'); update(); });
      api.addButton('Intel VT-x / AMD-V', 'ng7-btn-blue', () => { mode = 'vtx'; api.maayanReact('מעולה! ב-VT-x מערכת האורח רצה טבעית ב-Non-Root Ring 0. עכשיו בצע VM Exit!', 'eureka'); update(); });
      api.addButton('בצע VM Exit / תרגם בלוק', 'ng7-btn-emerald', () => {
        exits++; anim = 1;
        api.particles.burst(310, 120, P.emerald, 16);
        if (mode === 'vtx') {
          api.maayanReact('בול! המעבד שמר את אוגרי האורח ב-VMCS, קפץ ב-VM Exit להיפרווייזור וחזר ב-VM Entry!', 'celebrate');
          api.markSolved();
        }
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מצב', val: mode === 'vtx' ? 'Intel VT-x' : 'Binary Translation', color: P.indigo },
          { label: 'שכתוב בתוכנה', val: mode === 'vtx' ? '0% ✓' : 'נדרש', color: mode === 'vtx' ? P.emerald : P.amber },
          { label: 'אירועי מעבר', val: String(exits), color: P.blue }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          if (anim > 0) anim = Math.max(0, anim - dt * 1.4);
          K.drawBlueprintGrid(ctx, api.W, api.H);
          if (mode === 'bt') {
            K.drawCard(ctx, 32, 54, 166, 122, '#fffbeb', P.amber, 14);
            K.drawText(ctx, 'Guest x86 Code', 115, 92, { bold: true, size: 13.5, color: P.ink });
            K.drawPill(ctx, 56, 120, 118, 28, 'POPF / CLI', P.rose, '#ffffff');
            K.drawArrow(ctx, 200, 115, 236, 115, P.amber, 2.8);
            K.drawCard(ctx, 238, 54, 144, 122, '#eff6ff', P.blue, 14);
            K.drawText(ctx, 'מנוע שכתוב BT', 310, 102, { bold: true, size: 13, color: P.blue });
            K.drawText(ctx, 'החלפה דינמית', 310, 132, { size: 11.5, color: P.slate });
            K.drawArrow(ctx, 384, 115, 420, 115, P.emerald, 2.8);
            K.drawCard(ctx, 422, 54, 166, 122, '#ecfdf5', P.emerald, 14);
            K.drawText(ctx, 'Translation Cache', 505, 92, { bold: true, size: 13, color: P.emerald });
            K.drawPill(ctx, 444, 120, 122, 28, 'קוד בטוח ✓', P.emerald, '#ffffff');
          } else {
            K.drawCard(ctx, 34, 46, 240, 146, '#eff6ff', P.blue, 14);
            K.drawText(ctx, 'VMX Non-Root Mode', 154, 78, { bold: true, size: 14, color: P.blue });
            K.drawText(ctx, 'Guest OS (Ring 0 טבעי!)', 154, 112, { size: 12.5, color: P.ink });
            K.drawPill(ctx, 84, 140, 140, 28, 'מבנה VMCS פעיל', P.blue, '#ffffff');

            K.drawCard(ctx, 346, 46, 240, 146, '#eef2ff', P.indigo, 14);
            K.drawText(ctx, 'VMX Root Mode', 466, 78, { bold: true, size: 14, color: P.indigo });
            K.drawText(ctx, 'Hypervisor (Ring 0)', 466, 112, { size: 12.5, color: P.ink });
            K.drawPill(ctx, 396, 140, 140, 28, 'VM Exits: ' + exits, P.emerald, '#ffffff');

            K.drawArrow(ctx, 276, 94, 344, 94, P.rose, 2.8);
            K.drawText(ctx, 'VM Exit', 310, 76, { size: 11.5, bold: true, color: P.rose });
            K.drawArrow(ctx, 344, 144, 276, 144, P.emerald, 2.8);
            K.drawText(ctx, 'VM Entry', 310, 166, { size: 11.5, bold: true, color: P.emerald });
            if (anim > 0) K.drawPulseDot(ctx, 276 + (1 - anim) * 68, 94, P.rose, 6);
          }
          K.drawCard(ctx, 34, 224, 552, 64, '#ffffff', P.border, 12);
          K.drawText(ctx, mode === 'vtx' ? '✓ VT-x מעביר שליטה בחומרה ללא תקורת שכתוב קוד.' : 'BT מאפשר הרצת Guest OS ללא שינוי גם על מעבד ללא VT-x.', 310, 256, { bold: true, size: 12.5, color: P.ink });
        }
      };
    }
  });

  // 7.5: Paravirtualization & Hypercall Batching
  K.registerSim({
    id: '7.5',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'פרא-וירטואליזציה (Paravirtualization) ו-Hypercalls',
    shortBriefingHe: 'שנו את גודל האצווה (Batch Size) של עדכוני טבלאות דפים וצפו בצניחת מספר ה-Hypercalls הנשלחים ל-Hypervisor.',
    challengePromptHe: 'העלו את גודל האצווה ל-8 ומעלה כדי לחסוך מעל 85% ממעברי ההקשר.',
    keyInsightHe: 'בפרא-וירטואליזציה האורח מותאם מראש ומאגד פעולות ל-Hypercalls בודדים במקום ליצור מלכודות נפרדות.',
    setup(api) {
      let batch = 1;
      const total = 32;
      let t = 0;

      api.addSlider('גודל אצווה (Batch Size)', 1, 16, 1, 1, (v) => {
        batch = v;
        const calls = Math.ceil(total / batch);
        api.maayanReact('במקום 32 מלכודות יקרות, האורח שולח רק ' + calls + ' קריאות Hypercall!', batch >= 8 ? 'celebrate' : 'surprised_wow');
        if (batch >= 8) api.markSolved();
        update();
      });

      function update() {
        const calls = Math.ceil(total / batch);
        api.setTelemetry([
          { label: 'עדכוני טבלה', val: String(total), color: P.blue },
          { label: 'Hypercalls', val: String(calls), color: P.emerald },
          { label: 'חיסכון', val: Math.round((1 - calls / total) * 100) + '%', color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const calls = Math.ceil(total / batch);
          K.drawCard(ctx, 36, 36, 548, 82, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'Guest OS מותאם (paravirt_ops / Xen)', 310, 66, { bold: true, size: 14, color: P.ink });
          K.drawText(ctx, 'מקבץ ' + batch + ' עדכונים בכל Hypercall', 310, 96, { size: 12.5, bold: true, color: P.blue });

          const n = Math.min(calls, 16);
          for (let i = 0; i < n; i++) {
            const x = 58 + i * (504 / Math.max(1, n));
            K.drawArrow(ctx, x, 122, x, 186, calls <= 4 ? P.emerald : P.amber, 2.2);
            K.drawPulseDot(ctx, x, 122 + ((t * 50 + i * 11) % 62), calls <= 4 ? P.emerald : P.amber, 3.8);
          }

          K.drawCard(ctx, 36, 194, 548, 86, '#ecfdf5', P.emerald, 14);
          K.drawText(ctx, 'Hypervisor — מטפל ב-' + calls + ' Hypercalls בלבד!', 310, 237, { bold: true, size: 15, color: P.emerald });
        }
      };
    }
  });

  // 7.6: 2D EPT Page-Walk (24 Memory Accesses Visualizer!) + Ballooning + KSM
  K.registerSim({
    id: '7.6',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'וירטואליזציה של זיכרון: EPT 2D Walk, Ballooning ו-KSM',
    shortBriefingHe: 'צפו בטיול הדו-ממדי המלא בטבלאות EPT (עד 24 גישות זיכרון בהחטאת TLB!), נפחו את נהג הבלון והפעילו KSM לאיחוד דפים.',
    challengePromptHe: 'הריצו החטאת TLB ב-EPT (24 גישות), נפחו את הבלון ל-40%+ והפעילו KSM.',
    keyInsightHe: 'בדפדוף דו-ממדי 4-רמות (Guest × Host EPT) החטאת TLB דורשת 4×4 + 4 + 4 = 24 גישות זיכרון; Ballooning ו-KSM חוסכים RAM בין VMs.',
    setup(api) {
      let tlbHit = true;
      let balloon = 10;
      let ksm = false;
      let walkStep = 0;
      let sawMiss = false;

      api.addButton('החלף TLB Hit / EPT Miss (24 גישות)', 'ng7-btn-amber', () => {
        tlbHit = !tlbHit;
        if (!tlbHit) {
          sawMiss = true; walkStep = 0;
          api.maayanReact('וואו! תראה את נקודת החיפוש על רשת 4×4 — בהחטאת TLB צריך עד 24 גישות זיכרון לתרגום כתובת אחת!', 'surprised_wow');
        } else {
          api.maayanReact('פגיעה ב-TLB! גישה אחת ישירה מ-GVA ל-HPA!', 'eureka');
        }
        check(); update();
      });
      api.addSlider('ניפוח Balloon (%)', 0, 60, 10, 10, (v) => {
        balloon = v;
        api.maayanReact('הבלון בתוך האורח התנפח ל-' + v + '% ושחרר דפים פנויים חזרה ל-Hypervisor!', 'thinking');
        check(); update();
      });
      api.addButton('הפעל KSM (איחוד דפים זהים)', 'ng7-btn-emerald', () => {
        ksm = !ksm;
        api.particles.burst(460, 195, P.emerald, 16);
        api.maayanReact(ksm ? 'KSM איחד דפים זהים לדף פיזי יחיד במנגנון Copy-on-Write!' : 'KSM כובה.', 'eureka');
        check(); update();
      });

      function check() { if (sawMiss && balloon >= 40 && ksm) api.markSolved(); }
      function update() {
        api.setTelemetry([
          { label: 'גישות EPT', val: tlbHit ? '1 (TLB Hit)' : '24 (EPT Miss)', color: tlbHit ? P.emerald : P.rose },
          { label: 'Balloon', val: balloon + '%', color: P.amber },
          { label: 'KSM', val: ksm ? 'פעיל (COW)' : 'כבוי', color: P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          if (!tlbHit) walkStep = (walkStep + dt * 7) % 24;
          K.drawBlueprintGrid(ctx, api.W, api.H);

          // Left: 2D EPT 4x4 Matrix Visualizer
          K.drawCard(ctx, 22, 26, 266, 272, '#ffffff', tlbHit ? P.emerald : P.rose, 14);
          K.drawText(ctx, 'רשת תרגום דו-ממדית (Guest × EPT)', 155, 50, { bold: true, size: 12.5, color: P.ink });
          const curIdx = Math.floor(walkStep);
          for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
              const id = r * 4 + c;
              const x = 44 + c * 56, y = 70 + r * 44;
              const lit = !tlbHit && id <= curIdx;
              K.roundRect(ctx, x, y, 48, 34, 7);
              ctx.fillStyle = tlbHit ? '#ecfdf5' : (lit ? '#fee2e2' : '#f8fafc'); ctx.fill();
              ctx.strokeStyle = tlbHit ? P.emerald : (lit ? P.rose : P.border); ctx.lineWidth = 1.5; ctx.stroke();
              K.drawText(ctx, 'G' + (r + 1) + 'E' + (c + 1), x + 24, y + 17, { size: 10, bold: lit, color: lit ? P.rose : P.slate });
            }
          }
          K.drawPill(ctx, 42, 254, 226, 30, tlbHit ? 'TLB Hit: גישה 1 בלבד ✓' : 'גישת זיכרון #' + (curIdx + 1) + ' / 24', tlbHit ? P.emerald : P.rose, '#ffffff', 11.5);

          // Right Top: Balloon Driver
          K.drawCard(ctx, 306, 26, 290, 128, '#eff6ff', P.blue, 14);
          K.drawText(ctx, '🎈 Balloon Driver בתוך VM', 451, 50, { bold: true, size: 13, color: P.ink });
          const rad = 16 + balloon * 0.55;
          ctx.beginPath(); ctx.arc(451, 102, rad, 0, Math.PI * 2);
          ctx.fillStyle = '#fef3c7'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = P.amber; ctx.stroke();
          K.drawText(ctx, balloon + '%', 451, 102, { bold: true, size: 12, color: P.ink });

          // Right Bottom: KSM
          K.drawCard(ctx, 306, 170, 290, 128, ksm ? '#ecfdf5' : '#f8fafc', ksm ? P.emerald : P.border, 14);
          K.drawText(ctx, '🧩 KSM (מיזוג דפים זהים)', 451, 196, { bold: true, size: 13, color: P.ink });
          K.drawPill(ctx, 342, 226, 218, 32, ksm ? 'דפים אוחדו (Copy-on-Write) ✓' : 'דפים כפולים בזיכרון', ksm ? P.emerald : P.slate, '#ffffff', 11.5);
        }
      };
    }
  });

  // 7.7: I/O Virtualization (Emulation vs VirtIO vs SR-IOV + IOMMU)
  K.registerSim({
    id: '7.7',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'וירטואליזציה של קלט/פלט: אמולציה, VirtIO ו-SR-IOV',
    shortBriefingHe: 'השוו קצב העברת נתונים (Gbps) ועומס CPU בין אמולציה מלאה, VirtIO עם Ring Buffers, וגישת חומרה ישירה ב-SR-IOV + IOMMU.',
    challengePromptHe: 'הפעילו SR-IOV + IOMMU להשגת 38.5 Gbps בעומס מעבד מזערי.',
    keyInsightHe: 'SR-IOV מקצה Virtual Functions מהכרטיס הפיזי ישירות ל-VM, ו-IOMMU מתרגם כתובות DMA להגנת זיכרון המארח.',
    setup(api) {
      let mode = 'emu';
      let curGbps = 1.2, curCpu = 78;
      const stats = {
        emu: { gbps: 1.2, cpu: 78, name: 'אמולציה (QEMU)' },
        virtio: { gbps: 9.8, cpu: 26, name: 'VirtIO Split-Driver' },
        sriov: { gbps: 38.5, cpu: 6, name: 'SR-IOV + IOMMU' }
      };

      api.addButton('אמולציה מלאה', 'ng7-btn-rose', () => { mode = 'emu'; api.maayanReact('באמולציה כל כתיבה לאוגר I/O גורמת ל-VM Exit כבד!', 'warning_oops'); update(); });
      api.addButton('VirtIO (Ring Buffers)', 'ng7-btn-blue', () => { mode = 'virtio'; api.maayanReact('VirtIO משתף טבעת זיכרון בין האורח למארח ומאיץ פי 8!', 'surprised_wow'); update(); });
      api.addButton('SR-IOV + IOMMU', 'ng7-btn-emerald', () => {
        mode = 'sriov'; api.particles.burst(310, 150, P.emerald, 18);
        api.maayanReact('שיא מהירות! SR-IOV מחבר ישירות ל-NIC ו-IOMMU מוודא שה-DMA בטוח!', 'celebrate');
        api.markSolved(); update();
      });

      function update() {
        const s = stats[mode];
        api.setTelemetry([
          { label: 'מנגנון', val: s.name.split(' ')[0], color: P.indigo },
          { label: 'קצב', val: s.gbps + ' Gbps', color: P.emerald },
          { label: 'עומס CPU', val: s.cpu + '%', color: s.cpu > 40 ? P.rose : P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          const s = stats[mode];
          curGbps += (s.gbps - curGbps) * Math.min(1, dt * 8);
          curCpu += (s.cpu - curCpu) * Math.min(1, dt * 8);
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 36, 36, 548, 66, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'נתיב I/O פעיל: ' + s.name, 310, 69, { bold: true, size: 15, color: P.ink });

          K.drawCard(ctx, 36, 126, 548, 160, '#ffffff', P.border, 14);
          K.drawText(ctx, 'קצב תעבורה: ' + curGbps.toFixed(1) + ' Gbps', 560, 160, { align: 'right', bold: true, size: 13.5, color: P.emerald });
          K.roundRect(ctx, 60, 176, 500, 24, 12); ctx.fillStyle = '#e2e8f0'; ctx.fill();
          K.roundRect(ctx, 60, 176, Math.max(16, (curGbps / 40) * 500), 24, 12); ctx.fillStyle = P.emerald; ctx.fill();

          K.drawText(ctx, 'עומס Hypervisor CPU: ' + Math.round(curCpu) + '%', 560, 232, { align: 'right', bold: true, size: 13.5, color: curCpu > 40 ? P.rose : P.blue });
          K.roundRect(ctx, 60, 248, 500, 24, 12); ctx.fillStyle = '#e2e8f0'; ctx.fill();
          K.roundRect(ctx, 60, 248, Math.max(16, (curCpu / 100) * 500), 24, 12); ctx.fillStyle = curCpu > 40 ? P.rose : P.blue; ctx.fill();
        }
      };
    }
  });

  // 7.8: vCPU, Lock Holder Preemption & Co-Scheduling
  K.registerSim({
    id: '7.8',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'Lock Holder Preemption ותזמון Co-Scheduling',
    shortBriefingHe: 'ראו את בזבוז הסיבובים של vCPU1 כש-vCPU0 האוחז במנעול מופקע, ופתרו את הבעיה עם Co-Scheduling.',
    challengePromptHe: 'הפעילו Co-Scheduling כדי להריץ את שני ה-vCPUs במקביל ולשחרר את המנעול מיד.',
    keyInsightHe: 'Co-Scheduling מריץ יחד את כל המעבדים הווירטואליים של אותה VM ומונע מ-vCPU אחד לסובב Spinlock בזמן שבעל המנעול ישן.',
    setup(api) {
      let co = false;
      let t = 0;

      api.addButton('תזמון עצמאי (יוצר LHP)', 'ng7-btn-rose', () => { co = false; api.maayanReact('תראה את הגלגל של vCPU1 מסתובב בטירוף — בעל המנעול vCPU0 בכלל מופקע!', 'warning_oops'); update(); });
      api.addButton('הפעל Co-Scheduling', 'ng7-btn-emerald', () => {
        co = true; api.particles.burst(310, 140, P.emerald, 18);
        api.maayanReact('בול! שני ה-vCPUs רצים בו-זמנית על ליבות פיזיות — המנעול משתחרר מיד!', 'celebrate');
        api.markSolved(); update();
      });

      function update() {
        api.setTelemetry([
          { label: 'תזמון', val: co ? 'Co-Scheduling ✓' : 'LHP Active!', color: co ? P.emerald : P.rose },
          { label: 'בזבוז Spin', val: co ? '0%' : '94%', color: co ? P.emerald : P.rose },
          { label: 'שחרור מנעול', val: co ? '2 µs' : '15,000 µs', color: P.blue }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 36, 42, 246, 166, co ? '#ecfdf5' : '#f1f5f9', co ? P.emerald : P.slate, 14);
          K.drawText(ctx, 'vCPU 0 (מחזיק Spinlock 🔒)', 159, 76, { bold: true, size: 13.5, color: P.ink });
          K.drawPill(ctx, 68, 118, 182, 32, co ? 'רץ ומשחרר מנעול ✓' : 'מופקע מהמעבד!', co ? P.emerald : P.slate, '#ffffff');

          K.drawCard(ctx, 338, 42, 246, 166, co ? '#ecfdf5' : '#fff1f2', co ? P.emerald : P.rose, 14);
          K.drawText(ctx, 'vCPU 1 (ממתין ל-Lock)', 461, 76, { bold: true, size: 13.5, color: P.ink });
          if (!co) {
            // Spinning indicator ring
            ctx.beginPath(); ctx.arc(461, 142, 24, t * 8, t * 8 + Math.PI * 1.35);
            ctx.strokeStyle = P.rose; ctx.lineWidth = 4.5; ctx.stroke();
            K.drawText(ctx, 'SPIN', 461, 142, { bold: true, size: 10, color: P.rose });
          } else {
            K.drawPill(ctx, 370, 118, 182, 32, 'נכנס לקטע הקריטי ✓', P.emerald, '#ffffff');
          }
          K.drawCard(ctx, 36, 232, 548, 56, '#ffffff', P.border, 12);
          K.drawText(ctx, co ? '✓ Co-Scheduling מונע LHP על ידי סנכרון חריצי זמן לכל vCPUs של אותה VM.' : '⚠️ בעיית LHP: המתנה אקטיבית (Spin) על vCPU שבעל המנעול שלו מופקע!', 310, 260, { bold: true, size: 12, color: P.ink });
        }
      };
    }
  });

  // 7.9: 32-Page Live RAM Grid Pre-Copy Live Migration
  K.registerSim({
    id: '7.9',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'הגירה חיה בענן (Pre-Copy Live Migration)',
    shortBriefingHe: 'צפו ב-32 דפי RAM מועתקים משרת A לשרת B בזמן שה-VM ממשיכה לרוץ! בכל סבב מעתיקים רק דפים מלוכלכים (Dirty Pages) עד ל-Stop-and-Copy קצרצר.',
    challengePromptHe: 'השלימו את 3 סבבי ההעתקה עד שזמן ההשבתה יורד מתחת ל-20ms.',
    keyInsightHe: 'Pre-Copy Live Migration משלב העתקה איטרטיבית של Dirty Pages כדי לצמצם את ה-Downtime הסופי למילישניות בודדות.',
    setup(api) {
      let round = 0;
      const dirtyCounts = [32, 11, 4, 0];
      const downtimes = [1200, 320, 75, 14];
      let flyT = 0;

      api.addButton('בצע סבב העתקת Dirty Pages', 'ng7-btn-blue', () => {
        if (round < 3) round++;
        flyT = 1;
        api.particles.burst(310, 120, P.emerald, 16);
        if (round === 3) {
          api.maayanReact('בול! ה-VM עברה לשרת B עם השבתה של 14ms בלבד — אף משתמש לא התנתק!', 'celebrate');
          api.markSolved();
        } else {
          api.maayanReact('סבב ' + round + ' הסתיים! נשארו רק ' + dirtyCounts[round] + ' דפים מלוכלכים להעתיק.', 'surprised_wow');
        }
        update();
      });
      api.addButton('אפס הגירה', 'ng7-btn-ghost', () => { round = 0; update(); });

      function update() {
        api.setTelemetry([
          { label: 'סבב Pre-Copy', val: round + ' / 3', color: P.indigo },
          { label: 'Dirty Pages', val: String(dirtyCounts[round]), color: round === 3 ? P.emerald : P.amber },
          { label: 'Downtime', val: downtimes[round] + ' ms', color: downtimes[round] < 20 ? P.emerald : P.rose }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          if (flyT > 0) flyT = Math.max(0, flyT - dt * 1.5);
          K.drawBlueprintGrid(ctx, api.W, api.H);
          // Host A 32-page grid
          K.drawCard(ctx, 24, 34, 232, 186, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'שרת מקור (Host A)', 140, 56, { bold: true, size: 13.5, color: P.ink });
          for (let i = 0; i < 32; i++) {
            const c = i % 8, r = Math.floor(i / 8);
            const isDirty = i < dirtyCounts[round];
            K.roundRect(ctx, 40 + c * 25, 74 + r * 28, 20, 22, 4);
            ctx.fillStyle = isDirty ? P.amber : '#cbd5e1'; ctx.fill();
          }
          K.drawText(ctx, round === 3 ? 'הועברה ליעד ✓' : 'VM רצה חי!', 140, 198, { size: 11.5, bold: true, color: P.blue });

          // Network Bridge
          K.drawArrow(ctx, 260, 126, 360, 126, P.indigo, 3);
          if (flyT > 0) K.drawPulseDot(ctx, 260 + (1 - flyT) * 100, 126, P.emerald, 6);
          K.drawText(ctx, round === 3 ? '14ms!' : 'סבב ' + round, 310, 108, { bold: true, size: 12, color: P.indigo });

          // Host B 32-page grid
          K.drawCard(ctx, 364, 34, 232, 186, round === 3 ? '#ecfdf5' : '#f8fafc', round === 3 ? P.emerald : P.border, 14);
          K.drawText(ctx, 'שרת יעד (Host B)', 480, 56, { bold: true, size: 13.5, color: P.ink });
          const synced = 32 - dirtyCounts[round];
          for (let i = 0; i < 32; i++) {
            const c = i % 8, r = Math.floor(i / 8);
            K.roundRect(ctx, 380 + c * 25, 74 + r * 28, 20, 22, 4);
            ctx.fillStyle = i < synced ? P.emerald : '#e2e8f0'; ctx.fill();
          }
          K.drawText(ctx, round === 3 ? '🏆 VM פעילה ב-Host B!' : synced + ' / 32 דפים מסונכרנים', 480, 198, { size: 11.5, bold: true, color: round === 3 ? P.emerald : P.slate });

          K.drawPill(ctx, 130, 246, 360, 34, 'זמן השבתה צפוי: ' + downtimes[round] + ' ms', downtimes[round] < 20 ? P.emerald : P.amber, '#ffffff', 12.5);
        }
      };
    }
  });

  // 7.10: Containers vs VMs
  K.registerSim({
    id: '7.10',
    chapter: 7,
    chapterTitleHe: 'פרק 7: וירטואליזציה וענן',
    titleHe: 'קונטיינרים (Containers) מול מכונות וירטואליות (VM)',
    shortBriefingHe: 'השוו בזמן אמת צריכת RAM וזמן עלייה בין מכונות וירטואליות (קרנל לכל VM) לבין קונטיינרים החולקים קרנל אחד.',
    challengePromptHe: 'עברו לקונטיינרים והריצו 4 מופעים כדי לראות חיסכון אדיר ב-RAM ועלייה תוך 0.4 שניות.',
    keyInsightHe: 'קונטיינרים משתמשים ב-Namespaces, cgroups ו-OverlayFS מעל קרנל מארח משותף ולכן קלים ומהירים בהרבה מ-VMs.',
    setup(api) {
      let mode = 'vm';
      let count = 2;

      api.addButton('מכונות וירטואליות (VM)', 'ng7-btn-amber', () => { mode = 'vm'; api.maayanReact('כל VM טוענת קרנל ומערכת הפעלה שלמה — כבד יותר אבל בידוד ברמת חומרה.', 'thinking'); update(); });
      api.addButton('קונטיינרים (Containers)', 'ng7-btn-emerald', () => {
        mode = 'container';
        api.maayanReact('קונטיינרים חולקים את הקרנל של המארח! נסה להעלות ל-4 מופעים.', 'eureka');
        if (count >= 4) api.markSolved();
        update();
      });
      api.addSlider('מספר מופעים', 1, 4, 2, 1, (v) => {
        count = v;
        if (mode === 'container' && count >= 4) {
          api.maayanReact('מדהים! 4 קונטיינרים צורכים רק 240MB במקום 8GB של VMs!', 'celebrate');
          api.markSolved();
        }
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מצב', val: mode === 'vm' ? 'VM' : 'Containers', color: mode === 'vm' ? P.amber : P.emerald },
          { label: 'צריכת RAM', val: mode === 'vm' ? (count * 2048) + ' MB' : (count * 60) + ' MB', color: mode === 'vm' ? P.rose : P.emerald },
          { label: 'זמן עלייה', val: mode === 'vm' ? (count * 18) + ' sec' : '0.4 sec', color: P.blue }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const w = Math.floor(528 / count) - 8;
          for (let i = 0; i < count; i++) {
            const x = 44 + i * (w + 10);
            K.drawCard(ctx, x, 32, w, mode === 'vm' ? 132 : 84, mode === 'vm' ? '#fffbeb' : '#ecfdf5', mode === 'vm' ? P.amber : P.emerald, 12);
            K.drawText(ctx, (mode === 'vm' ? 'VM ' : 'App ') + (i + 1), x + w / 2, 60, { bold: true, size: 13, color: P.ink });
            if (mode === 'vm') K.drawPill(ctx, x + 8, 98, w - 16, 28, 'Guest OS', P.rose, '#ffffff', 10.5);
            else K.drawText(ctx, 'NS + cgroups', x + w / 2, 92, { size: 11, color: P.emerald, bold: true });
          }
          K.drawCard(ctx, 44, 184, 532, 48, '#eef2ff', P.indigo, 12);
          K.drawText(ctx, mode === 'vm' ? 'Hypervisor (Type 1 / 2)' : 'קרנל לינוקס משותף (Namespaces • cgroups • OverlayFS)', 310, 208, { bold: true, size: 13, color: P.indigo });
          K.drawCard(ctx, 44, 246, 532, 44, '#f1f5f9', P.slate, 12);
          K.drawText(ctx, 'חומרה פיזית משותפת', 310, 268, { bold: true, size: 13, color: P.ink });
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 8 DEEP STUDIO Simulations (8.1.1 - 8.1.5) — Multiprocessor Systems
 * 4-Core MESI Snooping Bus + Live Scrolling False-Sharing Oscilloscope + 6 Poses
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // 8.1.1: UMA/NUMA & 4-Core MESI Cache Coherence with Flying Bus Packets
  K.registerSim({
    id: '8.1.1',
    chapter: 8,
    chapterTitleHe: 'פרק 8: מערכות מרובות מעבדים',
    titleHe: 'חומרת ריבוי ליבות ופרוטוקול קוהרנטיות MESI',
    shortBriefingHe: 'לחצו על כל ליבה (או על הכפתורים) כדי לבצע Read/Write ולראות הודעות BusRd / Invalidate טסות על אפיק הסנופינג!',
    challengePromptHe: 'גרמו ל-Core 0 לקרוא (E), ל-Core 1 לקרוא (S), ואז ל-Core 2 לכתוב (M) כדי לבטל את שאר הליבות (I).',
    keyInsightHe: 'בפרוטוקול MESI כתיבה בליבה אחת מעבירה אותה למצב Modified (M) ומשדרת Invalidate על האפיק לכל שאר הליבות.',
    setup(api) {
      let states = ['I', 'I', 'I', 'I'];
      let val = 42;
      let arch = 'UMA';
      let busMsg = 'לחצו על ליבה או כפתור לקריאה / כתיבה';
      let busAnim = 0;
      let busColor = P.blue;
      let sawS = false;

      function doRead(c) {
        const any = states.some((s, i) => i !== c && s !== 'I');
        if (!any) {
          states[c] = 'E';
          busMsg = 'Core ' + c + ' שלח BusRd → עותק בלעדי (Exclusive)';
          busColor = P.emerald;
          api.maayanReact('ליבה ' + c + ' היא היחידה שמחזיקה את השורה, לכן המצב שלה הוא E (Exclusive)!', 'eureka');
        } else {
          states = states.map((s, i) => (i === c || s !== 'I') ? 'S' : 'I');
          sawS = true;
          busMsg = 'Core ' + c + ' שלח BusRd → השורה כעת Shared (S)';
          busColor = P.blue;
          api.maayanReact('עכשיו שתי ליבות חולקות את השורה במצב S! נסה עכשיו לכתוב מ-Core 2.', 'thinking');
        }
        busAnim = 1;
        api.particles.burst(92 + c * 144, 102, busColor, 14);
        update();
      }
      function doWrite(c) {
        val += 1;
        states = states.map((_, i) => (i === c ? 'M' : 'I'));
        busMsg = 'Core ' + c + ' שלח BusRdX / Invalidate → ערך חדש x=' + val;
        busColor = P.rose; busAnim = 1;
        api.particles.burst(92 + c * 144, 102, P.rose, 18);
        api.maayanReact('בום! כתיבה ב-Core ' + c + ' העבירה אותו ל-M וביטלה (Invalid) את כל העותקים הישנים!', 'surprised_wow');
        if (sawS && c === 2) api.markSolved();
        update();
      }

      api.addButton('Core 0: Read', 'ng7-btn-blue', () => doRead(0));
      api.addButton('Core 1: Read', 'ng7-btn-blue', () => doRead(1));
      api.addButton('Core 2: Write', 'ng7-btn-rose', () => doWrite(2));
      api.addButton('החלף UMA / NUMA', 'ng7-btn-ghost', () => {
        arch = arch === 'UMA' ? 'NUMA' : 'UMA';
        api.maayanReact(arch === 'NUMA' ? 'ב-NUMA גישה לזיכרון מקומי מהירה בהרבה מגישה לזיכרון של צומת מרוחק!' : 'ב-UMA לכל הליבות יש זמן גישה אחיד לזיכרון הראשי.', 'thinking');
        update();
      });

      const onPtr = (ev) => {
        const rect = api.canvas.getBoundingClientRect();
        const x = (ev.clientX - rect.left) * (api.W / rect.width);
        const y = (ev.clientY - rect.top) * (api.H / rect.height);
        if (y >= 34 && y <= 168) {
          const idx = Math.floor((x - 24) / 146);
          if (idx >= 0 && idx < 4) doRead(idx);
        }
      };
      api.canvas.addEventListener('pointerdown', onPtr);
      api.onCleanup(() => api.canvas.removeEventListener('pointerdown', onPtr));

      function update() {
        api.setTelemetry([
          { label: 'מצבי MESI', val: states.join(' | '), color: P.indigo },
          { label: 'ארכיטקטורה', val: arch, color: P.blue },
          { label: 'ערך עדכני', val: 'x = ' + val, color: P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          if (busAnim > 0) busAnim = Math.max(0, busAnim - dt * 1.3);
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const colMap = { M: P.rose, E: P.emerald, S: P.blue, I: P.slate };
          for (let i = 0; i < 4; i++) {
            const x = 24 + i * 146;
            const st = states[i];
            K.drawCard(ctx, x, 34, 134, 130, '#ffffff', colMap[st], 14);
            K.drawText(ctx, 'Core ' + i, x + 67, 60, { bold: true, size: 14, color: P.ink });
            K.drawPill(ctx, x + 32, 82, 70, 30, st, colMap[st], '#ffffff', 13);
            K.drawText(ctx, st === 'I' ? 'Invalid' : ('x = ' + val), x + 67, 138, { size: 12, bold: st !== 'I', color: st === 'I' ? P.slate : P.ink });
          }
          // Snooping Bus
          K.drawCard(ctx, 24, 194, 572, 46, '#eef2ff', busAnim > 0 ? busColor : P.indigo, 12);
          K.drawText(ctx, busMsg, 310, 217, { bold: true, size: 12, color: busAnim > 0 ? busColor : P.indigo });
          if (busAnim > 0) {
            const px = 36 + (1 - busAnim) * 548;
            K.drawPulseDot(ctx, px, 194, busColor, 6);
          }
          K.drawCard(ctx, 24, 254, 572, 48, '#f8fafc', P.border, 12);
          K.drawText(ctx, arch === 'UMA' ? 'UMA Shared RAM — זמן גישה אחיד לכל 4 הליבות' : 'NUMA Nodes — Node 0 (Local: 40ns) ↔ Node 1 (Remote: 110ns)', 310, 278, { bold: true, size: 12, color: P.ink });
        }
      };
    }
  });

  // 8.1.2: Master-Slave vs SMP Scalability
  K.registerSim({
    id: '8.1.2',
    chapter: 8,
    chapterTitleHe: 'פרק 8: מערכות מרובות מעבדים',
    titleHe: 'מערכות הפעלה מרובות מעבדים: Master-Slave מול SMP',
    shortBriefingHe: 'שנו את מספר הליבות והשוו בזמן אמת איך Master-Slave נחנק בצוואר בקבוק לעומת SMP עם מנעולים עדינים.',
    challengePromptHe: 'עברו ל-SMP עם 8 ליבות כדי לשחרר את צוואר הבקבוק ולהשיג האצה של מעל 7×.',
    keyInsightHe: 'ב-Master-Slave ליבה יחידה מטפלת בכל קריאות המערכת ויוצרת צוואר בקבוק; ב-SMP כל ליבה מריצה את הקרנל במקביל.',
    setup(api) {
      let arch = 'ms';
      let cores = 4;
      let animSp = 1.8;

      api.addButton('Master-Slave', 'ng7-btn-rose', () => { arch = 'ms'; api.maayanReact('כל הליבות שולחות קריאות מערכת לליבה 0 — תראה את צוואר הבקבוק האדום!', 'warning_oops'); update(); });
      api.addButton('SMP (מנעולים עדינים)', 'ng7-btn-emerald', () => {
        arch = 'smp'; api.maayanReact('ב-SMP כל ליבה מריצה קרנל עצמאית! העלו עכשיו ל-8 ליבות.', 'eureka');
        if (cores >= 8) api.markSolved();
        update();
      });
      api.addSlider('מספר ליבות', 2, 8, 4, 2, (v) => {
        cores = v;
        if (arch === 'smp' && cores >= 8) api.markSolved();
        update();
      });

      function targetSp() { return arch === 'ms' ? Math.min(2.1, 1 + cores * 0.18) : cores * 0.9; }
      function update() {
        api.setTelemetry([
          { label: 'ארכיטקטורה', val: arch === 'ms' ? 'Master-Slave' : 'SMP ✓', color: arch === 'ms' ? P.rose : P.emerald },
          { label: 'ליבות', val: String(cores), color: P.blue },
          { label: 'האצה (Speedup)', val: targetSp().toFixed(1) + '×', color: arch === 'smp' ? P.emerald : P.rose }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          animSp += (targetSp() - animSp) * Math.min(1, dt * 8);
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const cw = (564 / cores) - 6;
          for (let i = 0; i < cores; i++) {
            const x = 28 + i * (564 / cores);
            const isM = arch === 'ms' && i === 0;
            K.drawCard(ctx, x, 40, cw, 98, isM ? '#fff1f2' : '#eff6ff', isM ? P.rose : P.blue, 10);
            K.drawText(ctx, 'C' + i, x + cw / 2, 72, { bold: true, size: 13.5, color: P.ink });
            K.drawText(ctx, isM ? 'עומס!' : (arch === 'smp' ? 'קרנל ✓' : 'Slave'), x + cw / 2, 106, { size: 10.5, bold: true, color: isM ? P.rose : P.emerald });
          }
          K.drawCard(ctx, 28, 168, 564, 124, '#ffffff', P.border, 14);
          K.drawText(ctx, 'תפוקה אפקטיבית: ' + animSp.toFixed(1) + '× מתוך ' + cores + ' ליבות', 310, 202, { bold: true, size: 14.5, color: P.ink });
          K.roundRect(ctx, 52, 228, 516, 28, 14); ctx.fillStyle = '#e2e8f0'; ctx.fill();
          K.roundRect(ctx, 52, 228, Math.min(516, (animSp / 8) * 516), 28, 14); ctx.fillStyle = arch === 'smp' ? P.emerald : P.rose; ctx.fill();
        }
      };
    }
  });

  // 8.1.3: False Sharing 64B Cache Line + LIVE SCROLLING THROUGHPUT OSCILLOSCOPE!
  K.registerSim({
    id: '8.1.3',
    chapter: 8,
    chapterTitleHe: 'פרק 8: מערכות מרובות מעבדים',
    titleHe: 'שיתוף כוזב (False Sharing), ריפוד 64B וגרף ביצועים חי',
    shortBriefingHe: 'שני תהליכונים מעדכנים מונים נפרדים שיושבים באותה שורת מטמון של 64 בתים. צפו בגרף התפוקה החי בזמן אמת כשהופכים את המבנה למרופד!',
    challengePromptHe: 'הוסיפו ריפוד 64B (Padding) וראו את גרף התפוקה קופץ פי 8 בזמן אמת.',
    keyInsightHe: 'False Sharing מתרחש כשתהליכונים בליבות שונות כותבים למשתנים נפרדים באותה שורת מטמון (64B), וריפוד מפריד אותם לשורות נפרדות.',
    setup(api) {
      let padded = false;
      let t = 0;
      const history = new Array(52).fill(14);
      let sampleTimer = 0;

      api.addButton('ללא ריפוד (False Sharing)', 'ng7-btn-rose', () => {
        padded = false;
        api.maayanReact('אוי! תראה את הגרף צונח ואת שורת המטמון טסה בפינג-פונג בין ליבה 0 לליבה 1!', 'warning_oops');
        update();
      });
      api.addButton('הוסף ריפוד 64B (Padding)', 'ng7-btn-emerald', () => {
        padded = true;
        api.particles.burst(310, 150, P.emerald, 20);
        api.maayanReact('וואו!! תראה את גרף התפוקה מזנק לשמיים ברגע שכל מונה יושב בשורת 64B משלו!', 'celebrate');
        api.markSolved();
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'שורות מטמון', val: padded ? '2 נפרדות ✓' : '1 משותפת!', color: padded ? P.emerald : P.rose },
          { label: 'ביטולי MESI/שנייה', val: padded ? '0' : '4.2M', color: padded ? P.emerald : P.rose },
          { label: 'תפוקה', val: padded ? '8.4×' : '1.0×', color: padded ? P.emerald : P.amber }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          sampleTimer += dt;
          if (sampleTimer > 0.08) {
            sampleTimer = 0;
            history.shift();
            history.push(padded ? (82 + Math.sin(t * 7) * 6) : (12 + Math.sin(t * 14) * 4));
          }
          K.drawBlueprintGrid(ctx, api.W, api.H);

          // Top: Two Cores & 64B Cache Line
          K.drawCard(ctx, 26, 20, 174, 72, '#eff6ff', P.blue, 12);
          K.drawText(ctx, 'תהליכון T0 (Core 0)', 113, 46, { bold: true, size: 12.5, color: P.ink });
          K.drawText(ctx, 'cnt[0]++', 113, 72, { size: 12, bold: true, color: P.blue });

          K.drawCard(ctx, 420, 20, 174, 72, '#eef2ff', P.indigo, 12);
          K.drawText(ctx, 'תהליכון T1 (Core 1)', 507, 46, { bold: true, size: 12.5, color: P.ink });
          K.drawText(ctx, 'cnt[1]++', 507, 72, { size: 12, bold: true, color: P.indigo });

          if (!padded) {
            const bx = 212 + (Math.sin(t * 10) * 0.5 + 0.5) * 196;
            K.drawPulseDot(ctx, bx, 56, P.rose, 7);
            K.drawCard(ctx, 130, 108, 360, 52, '#fff1f2', P.rose, 12);
            K.drawText(ctx, '64B Cache Line: [ cnt[0] (4B) | cnt[1] (4B) | ... ]', 310, 134, { bold: true, size: 12, color: P.rose });
          } else {
            K.drawCard(ctx, 26, 108, 272, 52, '#ecfdf5', P.emerald, 12);
            K.drawText(ctx, 'Line #1 (64B): [ cnt[0] | 60B Pad ]', 162, 134, { bold: true, size: 11.5, color: P.emerald });
            K.drawCard(ctx, 322, 108, 272, 52, '#ecfdf5', P.emerald, 12);
            K.drawText(ctx, 'Line #2 (64B): [ cnt[1] | 60B Pad ]', 458, 134, { bold: true, size: 11.5, color: P.emerald });
          }

          // Bottom: Live Scrolling Throughput Oscilloscope!
          K.drawCard(ctx, 26, 178, 568, 136, '#ffffff', P.border, 14);
          K.drawText(ctx, '📈 גרף תפוקה חי (מיליוני עדכונים לשנייה)', 310, 200, { bold: true, size: 12.5, color: P.ink });
          ctx.beginPath();
          history.forEach((v, i) => {
            const px = 46 + i * (528 / (history.length - 1));
            const py = 296 - (v / 100) * 84;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          });
          ctx.strokeStyle = padded ? P.emerald : P.rose;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      };
    }
  });

  // 8.1.4: Gang Scheduling Matrix with Animated Time-Slot Sweep Beam
  K.registerSim({
    id: '8.1.4',
    chapter: 8,
    chapterTitleHe: 'פרק 8: מערכות מרובות מעבדים',
    titleHe: 'תזמון מרובה מעבדים: Gang Scheduling ו-Cache Affinity',
    shortBriefingHe: 'צפו בקרן הזמן העוברת על 4 חריצי הזמן והשוו תזמון אקראי מול Gang Scheduling שבו כל תהליכוני הצוות רצים יחד.',
    challengePromptHe: 'הפעילו Gang Scheduling לסנכרון מלא של הצוות והעלאת הניצולת ל-95%.',
    keyInsightHe: 'Gang Scheduling מתזמן במקביל קבוצת תהליכונים משתפי-פעולה ומונע המתנה הדדית יקרה להודעות.',
    setup(api) {
      let gang = false;
      let t = 0;

      api.addButton('תזמון רגיל (לא מסונכרן)', 'ng7-btn-amber', () => { gang = false; api.maayanReact('בלי Gang Scheduling, תהליכון A0 מחכה לתשובה בזמן ש-A1 בכלל לא רץ!', 'warning_oops'); update(); });
      api.addButton('הפעל Gang Scheduling', 'ng7-btn-emerald', () => {
        gang = true; api.particles.burst(310, 140, P.emerald, 18);
        api.maayanReact('מושלם! כל עמודה מריצה את כל צוות A או B יחד באותו חריץ זמן!', 'celebrate');
        api.markSolved(); update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מצב', val: gang ? 'Gang Scheduling ✓' : 'אקראי', color: gang ? P.emerald : P.amber },
          { label: 'המתנה להודעות', val: gang ? '1 ms' : '45 ms', color: gang ? P.emerald : P.rose },
          { label: 'ניצולת', val: gang ? '95%' : '38%', color: gang ? P.emerald : P.rose }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          const activeCol = Math.floor(t * 1.1) % 4;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const grid = gang
            ? [['A0', 'B0', 'A0', 'B0'], ['A1', 'B1', 'A1', 'B1'], ['A2', 'B2', 'A2', 'B2']]
            : [['A0', 'B0', 'A0', 'B1'], ['B1', 'A1', 'B2', 'A1'], ['B2', 'B0', 'A2', 'B0']];

          // Highlight active time-slot column
          K.roundRect(ctx, 96 + activeCol * 122, 32, 114, 224, 12);
          ctx.fillStyle = gang ? 'rgba(16,185,129,0.12)' : 'rgba(245,158,11,0.12)'; ctx.fill();

          for (let r = 0; r < 3; r++) {
            K.drawText(ctx, 'Core ' + r, 52, 74 + r * 68, { bold: true, size: 13, color: P.ink });
            for (let c = 0; c < 4; c++) {
              const cell = grid[r][c];
              const isA = cell.startsWith('A');
              const x = 102 + c * 122, y = 48 + r * 68;
              K.drawCard(ctx, x, y, 102, 52, isA ? '#eff6ff' : '#f5f3ff', c === activeCol ? (gang ? P.emerald : P.rose) : (isA ? P.blue : P.purple), 10);
              K.drawText(ctx, cell, x + 51, y + 26, { bold: true, size: 14, color: isA ? P.blue : P.purple });
            }
          }
          K.drawPill(ctx, 115, 272, 390, 32, gang ? '✓ חריץ זמן #' + (activeCol + 1) + ': כל הצוות מסונכרן!' : '⚠️ חריץ זמן #' + (activeCol + 1) + ': צוות מפוצל!', gang ? P.emerald : P.rose, '#ffffff', 12);
        }
      };
    }
  });

  // 8.1.5: Store Buffers & Memory Barrier (mfence)
  K.registerSim({
    id: '8.1.5',
    chapter: 8,
    chapterTitleHe: 'פרק 8: מערכות מרובות מעבדים',
    titleHe: 'סוגיות קצה בחומרה: Store Buffers ו-Memory Barrier',
    shortBriefingHe: 'צפו בשיבוש סדר כתיבות עקב Store Buffer בין שתי ליבות, והוסיפו מחסום זיכרון (mfence) לאכיפת הסדר הנכון.',
    challengePromptHe: 'הוסיפו מחסום זיכרון mfence כדי ש-Core 1 יקרא תמיד data = 99.',
    keyInsightHe: 'מחסום זיכרון (Memory Barrier / mfence) מאלץ את המעבד לרוקן את ה-Store Buffer לפני ביצוע הוראות עוקבות.',
    setup(api) {
      let barrier = false;
      let t = 0;

      api.addButton('ללא מחסום זיכרון', 'ng7-btn-rose', () => { barrier = false; api.maayanReact('תראה את flag=1 עוקף את data=99 בדרך לזיכרון! זה באג Out-of-Order קלאסי!', 'warning_oops'); update(); });
      api.addButton('הוסף Memory Barrier (mfence)', 'ng7-btn-emerald', () => {
        barrier = true; api.particles.burst(310, 140, P.emerald, 18);
        api.maayanReact('בול! ה-mfence רוקן את ה-Store Buffer והבטיח ש-data=99 מגיע לפני flag=1!', 'celebrate');
        api.markSolved(); update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מחסום זיכרון', val: barrier ? 'mfence פעיל ✓' : 'כבוי', color: barrier ? P.emerald : P.rose },
          { label: 'קריאת Core 1', val: barrier ? 'data = 99 ✓' : 'data = 0 (באג!)', color: barrier ? P.emerald : P.rose }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 34, 48, 224, 168, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'Core 0 (כותב)', 146, 78, { bold: true, size: 14, color: P.ink });
          K.drawText(ctx, '1. data = 99', 146, 114, { bold: true, size: 13, color: P.blue });
          if (barrier) K.drawPill(ctx, 72, 132, 148, 26, '── mfence ──', P.emerald, '#ffffff', 11);
          K.drawText(ctx, '2. flag = 1', 146, 180, { bold: true, size: 13, color: P.indigo });

          K.drawArrow(ctx, 262, 132, 354, 132, barrier ? P.emerald : P.rose, 3);
          K.drawPulseDot(ctx, 262 + ((t * 55) % 90), 132, barrier ? P.emerald : P.rose, 5);

          K.drawCard(ctx, 362, 48, 224, 168, barrier ? '#ecfdf5' : '#fff1f2', barrier ? P.emerald : P.rose, 14);
          K.drawText(ctx, 'Core 1 (קורא)', 474, 78, { bold: true, size: 14, color: P.ink });
          K.drawText(ctx, 'while (!flag);', 474, 118, { size: 13, color: P.slate });
          K.drawPill(ctx, 392, 148, 164, 34, barrier ? 'קרא: data = 99 ✓' : 'קרא: data = 0!', barrier ? P.emerald : P.rose, '#ffffff', 12);
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 9 DEEP STUDIO Simulations (9.2, 9.2.1 - 9.2.3) — Security & Protection
 * Clickable Access Matrix + Interactive ACL Editor + Confused Deputy Defense
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // 9.2: Security Foundations (POLA & TCB)
  K.registerSim({
    id: '9.2',
    chapter: 9,
    chapterTitleHe: 'פרק 9: אבטחה ומנגנוני הגנה',
    titleHe: 'עקרונות הגנה ואבטחה: POLA וצמצום ה-TCB',
    shortBriefingHe: 'שנו את רמת ההרשאות של אפליקציית עורך הטקסט ואכפו את עקרון ההרשאה המינימלית (POLA) כדי לבלום תוקף המנסה לקרוא את /etc/shadow.',
    challengePromptHe: 'אכפו POLA כדי לבלום את בקשת הקריאה ל-/etc/shadow ולצמצם את שטח התקיפה.',
    keyInsightHe: 'עקרון ההרשאה המינימלית (POLA) מעניק לכל תהליך רק את המשאבים הנדרשים לתפקידו ומונע הסלמת הרשאות.',
    setup(api) {
      let pola = false;
      let t = 0;

      api.addButton('הרשאות Root מלאות', 'ng7-btn-rose', () => { pola = false; api.maayanReact('עם הרשאות Root מלאות, חולשה קטנה בעורך הטקסט חושפת את כל קובץ הסיסמאות!', 'warning_oops'); update(); });
      api.addButton('אכוף POLA (הרשאה מינימלית)', 'ng7-btn-emerald', () => {
        pola = true; api.particles.burst(340, 190, P.emerald, 18);
        api.maayanReact('מעולה! POLA חוסם את הגישה ל-/etc/shadow ומאפשר גישה רק ל-notes.txt!', 'celebrate');
        api.markSolved(); update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מדיניות', val: pola ? 'POLA ✓' : 'Root מלא', color: pola ? P.emerald : P.rose },
          { label: '/etc/shadow', val: pola ? 'מוגן ✓' : 'פרוץ!', color: pola ? P.emerald : P.rose },
          { label: 'גודל TCB', val: pola ? 'מינימלי' : 'ענק', color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 34, 60, 186, 140, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'תהליך עורך טקסט', 127, 98, { bold: true, size: 13.5, color: P.ink });
          K.drawPill(ctx, 60, 134, 134, 30, pola ? 'UID=1000 (POLA)' : 'UID=0 (Root!)', pola ? P.emerald : P.rose, '#ffffff', 11.5);

          K.drawCard(ctx, 356, 36, 228, 82, '#ecfdf5', P.emerald, 14);
          K.drawText(ctx, '📄 notes.txt', 470, 66, { bold: true, size: 13.5, color: P.emerald });
          K.drawText(ctx, 'קריאה/כתיבה מאושרת ✓', 470, 94, { size: 11.5, color: P.ink });
          K.drawArrow(ctx, 224, 108, 352, 78, P.emerald, 2.5);

          K.drawCard(ctx, 356, 144, 228, 88, pola ? '#f8fafc' : '#fff1f2', pola ? P.slate : P.rose, 14);
          K.drawText(ctx, '🔐 /etc/shadow', 470, 174, { bold: true, size: 13.5, color: pola ? P.slate : P.rose });
          K.drawPill(ctx, 396, 192, 148, 28, pola ? '🛡️ נחסם ע"י POLA' : '⚠️ נחשף לתוקף!', pola ? P.emerald : P.rose, '#ffffff', 11);
          K.drawArrow(ctx, 224, 152, 352, 188, pola ? P.slate : P.rose, 2.5, pola);
          if (!pola) K.drawPulseDot(ctx, 224 + ((t * 70) % 125), 152 + ((t * 70) % 125) * 0.28, P.rose, 5);
        }
      };
    }
  });

  // 9.2.1: Clickable Protection Domains & Access Matrix + SETUID
  K.registerSim({
    id: '9.2.1',
    chapter: 9,
    chapterTitleHe: 'פרק 9: אבטחה ומנגנוני הגנה',
    titleHe: 'תחומי הגנה (Protection Domains) ומטריצת הגישה',
    shortBriefingHe: 'לחצו ישירות על שורות התחומים במטריצת הגישה (או על הכפתורים) כדי לעבור מ-Domain 1 ל-Domain 2 דרך זכות enter / SETUID.',
    challengePromptHe: 'עברו מ-Domain 1 ל-Domain 2 דרך זכות enter כדי לקבל הרשאת r,w ל-File B.',
    keyInsightHe: 'מטריצת הגישה מגדירה שורות כתחומים ועמודות כאובייקטים; החלפת תחום מתבצעת רק כאשר קיימת הרשאת enter (כמו ביט SETUID).',
    setup(api) {
      let dom = 0;
      const mat = [
        ['r', '—', 'enter D2'],
        ['r, w', 'r, w', '—'],
        ['r', 'r, x', '—']
      ];

      function selectDom(d) {
        dom = d;
        if (d === 1) {
          api.particles.burst(310, 148, P.emerald, 18);
          api.maayanReact('מעולה! השתמשת בזכות enter (בדיוק כמו SETUID) כדי לעבור ל-Domain 2 ולקבל r,w על File B!', 'celebrate');
          api.markSolved();
        } else {
          api.maayanReact('עברת ל-Domain ' + (d + 1) + '. בדוק את עמודת File B וראה אילו הרשאות זמינות כאן!', 'thinking');
        }
        update();
      }
      api.addButton('Domain 1 (רגיל)', 'ng7-btn-blue', () => selectDom(0));
      api.addButton('enter → Domain 2 (SETUID)', 'ng7-btn-emerald', () => selectDom(1));
      api.addButton('Domain 3 (מפעיל)', 'ng7-btn-purple', () => selectDom(2));

      const onPtr = (ev) => {
        const rect = api.canvas.getBoundingClientRect();
        const y = (ev.clientY - rect.top) * (api.H / rect.height);
        const r = Math.floor((y - 66) / 68);
        if (r >= 0 && r < 3) selectDom(r);
      };
      api.canvas.addEventListener('pointerdown', onPtr);
      api.onCleanup(() => api.canvas.removeEventListener('pointerdown', onPtr));

      function update() {
        api.setTelemetry([
          { label: 'תחום פעיל', val: 'Domain ' + (dom + 1), color: P.indigo },
          { label: 'גישה ל-File B', val: mat[dom][1], color: mat[dom][1] === '—' ? P.rose : P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          ['תחום', 'File A', 'File B', 'Domain 2'].forEach((c, i) => {
            K.drawText(ctx, c, 94 + i * 142, 42, { bold: true, size: 13, color: P.indigo });
          });
          for (let r = 0; r < 3; r++) {
            const y = 66 + r * 68;
            const act = r === dom;
            K.drawCard(ctx, 26, y, 568, 56, act ? '#eff6ff' : '#ffffff', act ? P.blue : P.border, 12);
            K.drawText(ctx, 'Domain ' + (r + 1), 94, y + 28, { bold: true, size: 13.5, color: act ? P.blue : P.ink });
            for (let c = 0; c < 3; c++) {
              K.drawText(ctx, mat[r][c], 236 + c * 142, y + 28, { bold: act, size: 13, color: mat[r][c] === '—' ? P.slate : P.emerald });
            }
          }
          K.drawText(ctx, 'טיפ: ניתן ללחוץ ישירות על כל שורה במטריצה להחלפת תחום!', 310, 286, { size: 12, color: P.slate });
        }
      };
    }
  });

  // 9.2.2: Interactive ACL Editor
  K.registerSim({
    id: '9.2.2',
    chapter: 9,
    chapterTitleHe: 'פרק 9: אבטחה ומנגנוני הגנה',
    titleHe: 'רשימות בקרת גישה (Access Control Lists — ACL)',
    shortBriefingHe: 'כל קובץ שומר עמודה ממטריצת הגישה. שללו מ-Bob את הרשאת הכתיבה ושגרו ניסיון כתיבה כדי לראות שלילה מיידית (Instant Revocation).',
    challengePromptHe: 'בטלו ל-Bob את הרשאת w ב-ACL ובדקו שניסיון הכתיבה שלו נדחה.',
    keyInsightHe: 'רשימת ACL מאוחסנת לצד הקובץ (עמודה במטריצה), ולכן שלילת הרשאה (Revocation) ממשתמש מתבצעת במקום אחד ובאופן מיידי.',
    setup(api) {
      let bobW = true;
      let tested = false;

      api.addButton('בטל/החזר Write ל-Bob', 'ng7-btn-amber', () => {
        bobW = !bobW;
        api.maayanReact(bobW ? 'החזרנו ל-Bob הרשאת כתיבה.' : 'שללנו ל-Bob את הכתיבה במקום אחד ב-ACL! עכשיו נסה לבדוק כתיבה של Bob.', 'eureka');
        update();
      });
      api.addButton('בדוק ניסיון כתיבה של Bob', 'ng7-btn-blue', () => {
        tested = true;
        if (!bobW) {
          api.particles.burst(310, 150, P.emerald, 18);
          api.maayanReact('נחסם מיידית! זה היתרון הכי גדול של ACL לעומת Capabilities: שלילת הרשאות קלה ומיידית!', 'celebrate');
          api.markSolved();
        } else {
          api.maayanReact('ל-Bob עדיין יש הרשאת w ב-ACL — שלול לו אותה קודם!', 'warning_oops');
        }
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'הרשאת Bob', val: bobW ? 'r, w' : 'r בלבד ✓', color: bobW ? P.amber : P.emerald },
          { label: 'ניסיון כתיבה', val: tested ? (bobW ? 'אושר' : 'נדחה ✓') : 'טרם נבדק', color: P.blue }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 110, 34, 400, 196, '#ffffff', P.indigo, 16);
          K.drawText(ctx, '📄 grades.db — רשימת ACL (עמודה במטריצה)', 310, 64, { bold: true, size: 14, color: P.indigo });
          const rows = [['Alice (בעלים)', 'r, w', P.blue], ['Bob', bobW ? 'r, w' : 'r בלבד', bobW ? P.amber : P.emerald], ['Guest', 'ללא גישה', P.slate]];
          rows.forEach(([u, r, col], i) => {
            const y = 104 + i * 42;
            K.drawText(ctx, u, 475, y, { align: 'right', bold: i === 1, size: 13.5, color: P.ink });
            K.drawPill(ctx, 140, y - 14, 116, 28, r, col, '#ffffff', 11.5);
          });
          K.drawPill(ctx, 90, 254, 440, 34, 'יתרון ACL: שלילת הרשאה מיידית בקובץ עצמו (Instant Revocation)', P.indigo, '#ffffff', 11.5);
        }
      };
    }
  });

  // 9.2.3: Capability Lists & Confused Deputy Defense
  K.registerSim({
    id: '9.2.3',
    chapter: 9,
    chapterTitleHe: 'פרק 9: אבטחה ומנגנוני הגנה',
    titleHe: 'רשימות יכולות (Capabilities) ומניעת Confused Deputy',
    shortBriefingHe: 'ראו כיצד מתקפת Confused Deputy מנצלת הרשאות סביבתיות של הקומפיילר, ואיך הצמדת כרטיס Capability מפורש לבקשה מונעת אותה.',
    challengePromptHe: 'עברו להעברת Capability מפורש כדי להגן על קובץ החיובים BILL.',
    keyInsightHe: 'Capabilities שומרים שורה ממטריצת הגישה אצל התהליך ומונעים Confused Deputy כי ההרשאה והאובייקט מוצמדים יחד בכרטיס אחד.',
    setup(api) {
      let useCap = false;
      let t = 0;

      api.addButton('Ambient Authority (פגיע!)', 'ng7-btn-rose', () => { useCap = false; api.maayanReact('הקומפיילר התבלבל והשתמש בהרשאות שלו כדי לדרוס את קובץ החיובים BILL!', 'warning_oops'); update(); });
      api.addButton('העברת Capability מפורש', 'ng7-btn-emerald', () => {
        useCap = true; api.particles.burst(490, 120, P.emerald, 18);
        api.maayanReact('אלוף! בלי כרטיס Capability ל-BILL, הקומפיילר מסרב לכתוב — מתקפת Confused Deputy נכשלה!', 'celebrate');
        api.markSolved(); update();
      });

      function update() {
        api.setTelemetry([
          { label: 'מנגנון', val: useCap ? 'Capability Ticket ✓' : 'Ambient Authority', color: useCap ? P.emerald : P.rose },
          { label: 'קובץ BILL', val: useCap ? 'מוגן ✓' : 'נדרס!', color: useCap ? P.emerald : P.rose }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 26, 56, 162, 134, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'לקוח תוקף', 107, 92, { bold: true, size: 14, color: P.ink });
          K.drawText(ctx, 'שולח יעד: BILL', 107, 126, { size: 12, color: P.rose, bold: true });
          K.drawText(ctx, useCap ? '(אין לו כרטיס!)' : '(מנצל את השרת)', 107, 156, { size: 11, color: P.slate });

          K.drawArrow(ctx, 192, 122, 228, 122, P.amber, 2.8);
          K.drawCard(ctx, 232, 56, 156, 134, '#eef2ff', P.indigo, 14);
          K.drawText(ctx, 'קומפיילר (Deputy)', 310, 92, { bold: true, size: 13, color: P.indigo });
          K.drawPill(ctx, 248, 122, 124, 30, useCap ? 'דורש Capability' : 'כותב בשם עצמו', useCap ? P.emerald : P.rose, '#ffffff', 10.5);

          K.drawArrow(ctx, 392, 122, 428, 122, useCap ? P.slate : P.rose, 2.8, useCap);
          if (!useCap) K.drawPulseDot(ctx, 392 + ((t * 45) % 36), 122, P.rose, 5);

          K.drawCard(ctx, 432, 56, 162, 134, useCap ? '#ecfdf5' : '#fff1f2', useCap ? P.emerald : P.rose, 14);
          K.drawText(ctx, '📄 קובץ BILL', 513, 94, { bold: true, size: 14, color: P.ink });
          K.drawPill(ctx, 452, 126, 122, 30, useCap ? 'מוגן הרמטית ✓' : 'נדרס בהצלחה!', useCap ? P.emerald : P.rose, '#ffffff', 11);
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Chapter 10 DEEP STUDIO Simulations (10.1 - 10.7) — Linux, xv6 & Docker
 * Live Kernel Modules + Pipe Stream + xv6 swtch()/INT 64 + Namespaces + OverlayFS
 * ============================================================================ */
(function (global) {
  'use strict';
  const K = global.OpenU.__Wave8SimKit;
  const P = K.PALETTE;

  // 10.1: Linux Modular Monolithic Kernel (insmod / rmmod)
  K.registerSim({
    id: '10.1',
    chapter: 10,
    chapterTitleHe: 'פרק 10: לינוקס, xv6 ו-Docker',
    titleHe: 'לינוקס: קרנל מונוליטי-מודולרי (LKM — insmod/rmmod)',
    shortBriefingHe: 'טענו והסירו מודולי קרנל (usb_driver, ext4_fs) ישירות לתוך Ring 0 בזמן ריצה ללא אתחול!',
    challengePromptHe: 'טענו את שני המודולים (usb_driver ו-ext4_fs) אל הקרנל ללא אתחול.',
    keyInsightHe: 'לינוקס היא ארכיטקטורה מונוליטית התומכת ב-Loadable Kernel Modules (LKM), המשלבת מהירות של מרחב כתובות אחיד עם גמישות.',
    setup(api) {
      const mods = { net: true, usb: false, ext4: false };

      api.addButton('insmod / rmmod usb_driver', 'ng7-btn-blue', () => {
        mods.usb = !mods.usb;
        api.particles.burst(310, 210, P.blue, 14);
        api.maayanReact(mods.usb ? 'דרייבר USB עגן בתוך Ring 0 בלי לאתחל את המחשב!' : 'דרייבר USB הוסר מהקרנל.', 'eureka');
        if (mods.usb && mods.ext4) api.markSolved();
        update();
      });
      api.addButton('insmod / rmmod ext4_fs', 'ng7-btn-emerald', () => {
        mods.ext4 = !mods.ext4;
        api.particles.burst(470, 210, P.emerald, 14);
        api.maayanReact(mods.ext4 ? 'מודול ext4 נטען דינמית לקרנל!' : 'מודול ext4 הוסר.', 'surprised_wow');
        if (mods.usb && mods.ext4) api.markSolved();
        update();
      });

      function update() {
        const cnt = Object.values(mods).filter(Boolean).length;
        api.setTelemetry([
          { label: 'מודולים ב-Ring 0', val: cnt + ' / 3', color: P.emerald },
          { label: 'אתחולים', val: '0 ✓', color: P.blue }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 34, 28, 552, 64, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'User Space (Shell • insmod • rmmod • lsmod)', 310, 60, { bold: true, size: 14, color: P.ink });
          K.drawCard(ctx, 34, 114, 552, 174, '#eef2ff', P.indigo, 16);
          K.drawText(ctx, 'Linux Monolithic Kernel — מרחב כתובות אחיד (Ring 0)', 310, 144, { bold: true, size: 14, color: P.indigo });
          [['net_stack', mods.net], ['usb_driver', mods.usb], ['ext4_fs', mods.ext4]].forEach(([name, on], i) => {
            const x = 60 + i * 172;
            K.drawCard(ctx, x, 174, 154, 88, on ? '#ecfdf5' : '#f8fafc', on ? P.emerald : P.border, 12);
            K.drawText(ctx, name, x + 77, 202, { bold: true, size: 13.5, color: P.ink });
            K.drawPill(ctx, x + 28, 224, 98, 26, on ? 'נטען ✓' : 'לא טעון', on ? P.emerald : P.slate, '#ffffff', 11);
          });
        }
      };
    }
  });

  // 10.2: Terminal Pipes & Redirection
  K.registerSim({
    id: '10.2',
    chapter: 10,
    chapterTitleHe: 'פרק 10: לינוקס, xv6 ו-Docker',
    titleHe: 'שורת הפקודה: צינורות (Pipes) והפניית קלט/פלט',
    shortBriefingHe: 'שגרו זרם שורות דרך צינור לינוקס (cat | grep "ERR" | wc -l) וראו כיצד stdout של תהליך אחד זורם ישירות ל-stdin של הבא דרך הקרנל.',
    challengePromptHe: 'הריצו את כל 3 שלבי הצינור עד לקבלת ספירת השגיאות הסופית (2).',
    keyInsightHe: 'צינור (Pipe) מחבר fd 1 (stdout) ל-fd 0 (stdin) דרך חוצץ בזיכרון הקרנל ללא יצירת קבצים זמניים בדיסק.',
    setup(api) {
      let stage = 0;
      let t = 0;

      api.addButton('הזרם שלב הבא בצינור (|)', 'ng7-btn-blue', () => {
        stage = (stage + 1) % 4;
        api.particles.burst(110 + stage * 130, 130, P.emerald, 14);
        if (stage === 3) {
          api.maayanReact('מגניב! cat קרא 5 שורות, grep סינן ל-2 שורות ERR ו-wc -l ספר 2 — הכל בזיכרון הקרנל!', 'celebrate');
          api.markSolved();
        } else {
          api.maayanReact('שלב ' + stage + ' הושלם! הנתונים זורמים עכשיו לצינור הבא.', 'surprised_wow');
        }
        update();
      });

      function update() {
        const lbls = ['מוכן', '5 שורות מ-cat', '2 שורות ERR', 'תוצאה: 2 ✓'];
        api.setTelemetry([
          { label: 'שלב', val: stage + ' / 3', color: P.indigo },
          { label: 'פלט פעיל', val: lbls[stage], color: P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          t += dt;
          K.drawBlueprintGrid(ctx, api.W, api.H);
          const cmds = ['cat log.txt', 'grep "ERR"', 'wc -l'];
          const outs = ['5 שורות', '2 שורות', 'פלט: 2'];
          cmds.forEach((cmd, i) => {
            const x = 32 + i * 194;
            const on = stage > i;
            K.drawCard(ctx, x, 64, 166, 126, on ? '#ecfdf5' : '#f8fafc', on ? P.emerald : P.border, 14);
            K.drawText(ctx, cmd, x + 83, 100, { bold: true, size: 14, color: P.ink });
            K.drawPill(ctx, x + 28, 134, 110, 30, on ? outs[i] : 'ממתין', on ? P.emerald : P.slate, '#ffffff', 11.5);
            if (i < 2) {
              K.drawArrow(ctx, x + 170, 126, x + 190, 126, on ? P.blue : P.slate, 3);
              if (on) K.drawPulseDot(ctx, x + 170 + ((t * 32) % 20), 126, P.blue, 4.5);
            }
          });
          K.drawCard(ctx, 32, 222, 554, 64, '#eef2ff', P.indigo, 12);
          K.drawText(ctx, 'fd 1 (stdout) ──▶ [ Kernel Ring Buffer Pipe ] ──▶ fd 0 (stdin)', 309, 254, { bold: true, size: 13, color: P.indigo });
        }
      };
    }
  });

  // 10.3: xv6 Process Lifecycle & swtch() Register Swap
  K.registerSim({
    id: '10.3',
    chapter: 10,
    chapterTitleHe: 'פרק 10: לינוקס, xv6 ו-Docker',
    titleHe: 'ארכיטקטורת xv6 ומעברי מצבים (proc[] ו-swtch)',
    shortBriefingHe: 'עקבו אחר מחזור חיי תהליך בטבלת proc[] של xv6 וצפו בהחלפת אוגרי callee-saved בפונקציה swtch().',
    challengePromptHe: 'השלימו מחזור חיים מלא עד ZOMBIE ואספו את התהליך חזרה ל-UNUSED באמצעות wait().',
    keyInsightHe: 'ב-xv6 כל החלפת הקשר עוברת דרך תהליכון ה-scheduler() של הליבה בעזרת swtch() השומרת את %ebx, %ebp, %esi, %edi ו-%eip.',
    setup(api) {
      const states = ['UNUSED', 'EMBRYO', 'RUNNABLE', 'RUNNING', 'SLEEPING', 'ZOMBIE'];
      let idx = 1;

      api.addButton('התקדם במצב התהליך ב-xv6', 'ng7-btn-blue', () => {
        idx = (idx + 1) % states.length;
        if (idx === 0) {
          api.particles.burst(310, 150, P.emerald, 18);
          api.maayanReact('האב קרא ל-wait(), אסף את ה-ZOMBIE ופינה את התא בטבלת proc[] חזרה ל-UNUSED!', 'celebrate');
          api.markSolved();
        } else {
          api.maayanReact('מעבר מצב ב-proc->state אל ' + states[idx] + '!', 'eureka');
        }
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'proc->state', val: states[idx], color: P.indigo },
          { label: 'החלפת הקשר', val: 'swtch() x86', color: P.blue }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          states.forEach((st, i) => {
            const x = 20 + i * 97;
            const cur = i === idx;
            K.drawCard(ctx, x, 64, 88, 86, cur ? '#eff6ff' : '#ffffff', cur ? P.blue : P.border, 12);
            K.drawText(ctx, st, x + 44, 107, { bold: cur, size: 10.5, color: cur ? P.blue : P.slate });
          });
          K.drawCard(ctx, 20, 184, 580, 102, '#eef2ff', P.indigo, 14);
          K.drawText(ctx, 'swtch(&c->scheduler, p->context)', 310, 214, { bold: true, size: 14, color: P.indigo });
          K.drawText(ctx, 'שמירת אוגרי struct context: %edi  |  %esi  |  %ebx  |  %ebp  |  %eip', 310, 250, { size: 12.5, color: P.ink });
        }
      };
    }
  });

  // 10.4: xv6 MMN 11 Syscall Path (ps / cps)
  K.registerSim({
    id: '10.4',
    chapter: 10,
    chapterTitleHe: 'פרק 10: לינוקס, xv6 ו-Docker',
    titleHe: 'מסלול קריאת מערכת ב-xv6 (ממ"ן 11 — הוספת ps)',
    shortBriefingHe: 'עקבו אחר קריאת המערכת cps() מהמעטפת ב-user/ps.c דרך INT $64 ב-usys.S, טבלת syscalls[] ונעילת ptable.lock.',
    challengePromptHe: 'עברו את כל 5 התחנות עד לחזרה ב-iret עם פלט טבלת התהליכים.',
    keyInsightHe: 'הוספת קריאת מערכת ב-xv6 מחייבת עדכון syscall.h, usys.S, user.h, syscall.c ומימוש ב-proc.c עם acquire(&ptable.lock).',
    setup(api) {
      const steps = [
        { file: 'user/ps.c', desc: 'קריאת משתמש רגילה ל-cps()' },
        { file: 'usys.S', desc: 'movl $SYS_cps, %eax ; int $64 (מלכודת לקרנל)' },
        { file: 'syscall.c', desc: 'חיפוש syscalls[num] לפי הערך באוגר %eax' },
        { file: 'proc.c (cps)', desc: 'acquire(&ptable.lock) וסריקת כל proc[]' },
        { file: 'iret ל-User', desc: 'release(&ptable.lock) וחזרה בטוחה למשתמש' }
      ];
      let step = 0;

      api.addButton('צעד הבא במסלול ממ"ן 11', 'ng7-btn-blue', () => {
        step = (step + 1) % steps.length;
        api.particles.burst(74 + step * 118, 100, P.blue, 14);
        api.maayanReact('תחנה ' + (step + 1) + ': ' + steps[step].file + ' — ' + steps[step].desc, step === 4 ? 'celebrate' : 'eureka');
        if (step === 4) api.markSolved();
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'קובץ', val: steps[step].file, color: P.indigo },
          { label: 'תחנה', val: (step + 1) + ' / 5', color: P.emerald }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          steps.forEach((s, i) => {
            const x = 18 + i * 118;
            const act = i === step;
            K.drawCard(ctx, x, 54, 108, 92, act ? '#eff6ff' : (i < step ? '#ecfdf5' : '#ffffff'), act ? P.blue : (i < step ? P.emerald : P.border), 12);
            K.drawText(ctx, '#' + (i + 1), x + 54, 78, { bold: true, size: 12, color: P.indigo });
            K.drawText(ctx, s.file, x + 54, 112, { bold: act, size: 10.5, color: P.ink });
          });
          K.drawCard(ctx, 22, 180, 576, 100, '#ffffff', P.blue, 14);
          K.drawText(ctx, steps[step].file, 310, 212, { bold: true, size: 15, color: P.blue });
          K.drawText(ctx, steps[step].desc, 310, 248, { size: 13, color: P.ink });
        }
      };
    }
  });

  // 10.5: xv6 MMN 12 Containers & PID Namespaces
  K.registerSim({
    id: '10.5',
    chapter: 10,
    chapterTitleHe: 'פרק 10: לינוקס, xv6 ו-Docker',
    titleHe: 'ממ"ן 12 ב-xv6: עולם הבועות ו-PID Namespaces',
    shortBriefingHe: 'צרו תהליכים בשתי בועות מבודדות וראו כיצד לכל בועה יש PID 1 פרטי משלה בעוד הקרנל שומר Global PIDs ייחודיים.',
    challengePromptHe: 'צרו תהליך חדש בבועה B כדי לראות שני תהליכים שונים בעלי Local PID 1.',
    keyInsightHe: 'PID Namespace ממפה מרחב מזהים פרטי לכל קונטיינר כך שהתהליך הראשון בכל בועה הוא init (PID 1) המקומי.',
    setup(api) {
      const b1 = [{ local: 1, global: 4 }];
      const b2 = [];
      let nextG = 5;

      api.addButton('צור תהליך בבועה A', 'ng7-btn-blue', () => {
        if (b1.length < 3) b1.push({ local: b1.length + 1, global: nextG++ });
        api.particles.burst(165, 130, P.blue, 12);
        update();
      });
      api.addButton('צור תהליך בבועה B', 'ng7-btn-emerald', () => {
        if (b2.length < 3) b2.push({ local: b2.length + 1, global: nextG++ });
        api.particles.burst(455, 130, P.emerald, 16);
        if (b2.length >= 1) {
          api.maayanReact('איזה קסם! גם בבועה A וגם בבועה B יש Local PID 1, אבל הקרנל מבדיל ביניהם לפי Global PID!', 'celebrate');
          api.markSolved();
        }
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'בועה A', val: b1.length + ' תהליכים', color: P.blue },
          { label: 'בועה B', val: b2.length + ' תהליכים', color: P.emerald },
          { label: 'Global PIDs', val: String(b1.length + b2.length), color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          [['בועה A (PID NS #1)', b1, 32, P.blue], ['בועה B (PID NS #2)', b2, 326, P.emerald]].forEach(([ttl, arr, x, col]) => {
            K.drawCard(ctx, x, 36, 262, 182, '#ffffff', col, 16);
            K.drawText(ctx, ttl, x + 131, 64, { bold: true, size: 13.5, color: col });
            arr.forEach((p, idx) => {
              K.drawPill(ctx, x + 22, 88 + idx * 40, 218, 30, 'Local PID ' + p.local + '  (Host ' + p.global + ')', col, '#ffffff', 11.5);
            });
            if (!arr.length) K.drawText(ctx, 'לחצו ליצירת PID 1 בבועה B', x + 131, 134, { size: 12, color: P.slate });
          });
          K.drawCard(ctx, 32, 236, 556, 54, '#eef2ff', P.indigo, 12);
          K.drawText(ctx, 'Host xv6 Kernel ptable — ניהול אחיד של כל ה-Global PIDs', 310, 263, { bold: true, size: 13, color: P.indigo });
        }
      };
    }
  });

  // 10.6: xv6 MMN 13 Mount Namespace Isolation
  K.registerSim({
    id: '10.6',
    chapter: 10,
    chapterTitleHe: 'פרק 10: לינוקס, xv6 ו-Docker',
    titleHe: 'ממ"ן 13 ב-xv6: Mount Namespace ובידוד מערכת קבצים',
    shortBriefingHe: 'הפעילו Mount Namespace Isolation כדי להעניק לקונטיינר עץ שורש (/) פרטי ולהסתיר את קבצי המארח.',
    challengePromptHe: 'הפעילו Mount Namespace כדי לחסום גישה ל-/etc/host_secret מתוך הקונטיינר.',
    keyInsightHe: 'Mount Namespace יוצר לכל קונטיינר תצוגת עץ ספריות ושורש (/) עצמאית ומבודדת ממערכת הקבצים של המארח.',
    setup(api) {
      let isolated = false;

      api.addButton('ללא בידוד (שורש משותף)', 'ng7-btn-rose', () => { isolated = false; api.maayanReact('בלי Mount Namespace הקונטיינר רואה את כל ספריית השורש של המארח!', 'warning_oops'); update(); });
      api.addButton('הפעל Mount Namespace Isolation', 'ng7-btn-emerald', () => {
        isolated = true; api.particles.burst(460, 130, P.emerald, 18);
        api.maayanReact('מעולה! לקונטיינר יש כעת נקודת שורש (/) מבודדת — קבצי המארח בלתי נראים עבורו!', 'celebrate');
        api.markSolved(); update();
      });

      function update() {
        api.setTelemetry([
          { label: 'Mount Namespace', val: isolated ? 'מבודד ✓' : 'משותף', color: isolated ? P.emerald : P.rose },
          { label: 'גישה ל-Host FS', val: isolated ? 'חסומה ✓' : 'פתוחה!', color: isolated ? P.emerald : P.rose }
        ]);
      }
      update();

      return {
        draw(ctx) {
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 36, 48, 244, 174, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'Host FS (/)', 158, 78, { bold: true, size: 14, color: P.ink });
          K.drawPill(ctx, 64, 108, 188, 28, '🔐 /etc/host_secret', P.rose, '#ffffff', 11.5);
          K.drawPill(ctx, 64, 152, 188, 28, '📁 /containers/A/app', P.emerald, '#ffffff', 11.5);

          K.drawCard(ctx, 340, 48, 244, 174, isolated ? '#ecfdf5' : '#fff1f2', isolated ? P.emerald : P.rose, 14);
          K.drawText(ctx, 'תצוגה מתוך קונטיינר A', 462, 78, { bold: true, size: 14, color: P.ink });
          K.drawPill(ctx, 366, 124, 192, 34, isolated ? '/ → רואה רק /app ✓' : '/ → חשוף ל-host_secret!', isolated ? P.emerald : P.rose, '#ffffff', 11.5);
        }
      };
    }
  });

  // 10.7: Docker cgroups & OverlayFS Copy-Up
  K.registerSim({
    id: '10.7',
    chapter: 10,
    chapterTitleHe: 'פרק 10: לינוקס, xv6 ו-Docker',
    titleHe: 'Docker במציאות: cgroups ו-OverlayFS Copy-Up',
    shortBriefingHe: 'הגבילו את תקרת המעבד ב-cgroups ובצעו כתיבה לקובץ מתוך Image לקריאה בלבד כדי לצפות ב-Copy-Up אל שכבת upperdir.',
    challengePromptHe: 'הגבילו cgroup CPU ל-30% ומטה ובצעו כתיבה ל-config.yml להפעלת OverlayFS Copy-Up.',
    keyInsightHe: 'Docker מאחד Namespaces לבידוד, cgroups להגבלת CPU/RAM, ו-OverlayFS לשיתוף שכבות Image לקריאה בלבד עם Copy-on-Write.',
    setup(api) {
      let cpu = 80;
      let copied = false;
      let animY = 0;

      api.addSlider('מגבלת cgroup CPU (%)', 10, 100, 80, 10, (v) => {
        cpu = v;
        api.maayanReact('תקרת ה-cgroup עודכנה ל-' + v + '% CPU — הקונטיינר מוגבל ולא חונק שכנים!', 'thinking');
        if (cpu <= 30 && copied) api.markSolved();
        update();
      });
      api.addButton('כתוב ל-config.yml (Copy-Up)', 'ng7-btn-emerald', () => {
        copied = true; animY = 1;
        api.particles.burst(310, 90, P.emerald, 18);
        api.maayanReact('הופה! OverlayFS ביצע Copy-Up של config.yml משכבת lowerdir אל upperdir בלי לגעת בתדמית המקור!', 'eureka');
        if (cpu <= 30 && copied) api.markSolved();
        update();
      });

      function update() {
        api.setTelemetry([
          { label: 'cgroup CPU', val: cpu + '%', color: cpu <= 30 ? P.emerald : P.blue },
          { label: 'OverlayFS', val: copied ? 'Copy-Up ✓' : 'Read-Only', color: copied ? P.emerald : P.amber },
          { label: 'Image Layer', val: 'מוגנת (RO)', color: P.indigo }
        ]);
      }
      update();

      return {
        draw(ctx, dt) {
          if (animY > 0) animY = Math.max(0, animY - dt * 1.6);
          K.drawBlueprintGrid(ctx, api.W, api.H);
          K.drawCard(ctx, 36, 30, 548, 72, copied ? '#ecfdf5' : '#f8fafc', copied ? P.emerald : P.border, 14);
          K.drawText(ctx, 'Upperdir (שכבת כתיבה פרטית לקונטיינר)', 310, 54, { bold: true, size: 13.5, color: P.emerald });
          K.drawText(ctx, copied ? '📄 config.yml (עותק חדש לאחר Copy-Up ✓)' : '(שכבה ריקה — טרם נכתבו שינויים)', 310, 82, { size: 12, color: P.ink });

          if (copied) {
            K.drawArrow(ctx, 310, 134, 310, 104, P.emerald, 3);
            if (animY > 0) K.drawPulseDot(ctx, 310, 104 + animY * 30, P.emerald, 6);
          }

          K.drawCard(ctx, 36, 136, 548, 72, '#eff6ff', P.blue, 14);
          K.drawText(ctx, 'Lowerdir (שכבות Image משותפות לקריאה בלבד)', 310, 160, { bold: true, size: 13.5, color: P.blue });
          K.drawText(ctx, '📄 config.yml (מקור מוגן)  •  Ubuntu Base  •  Node.js', 310, 188, { size: 12, color: P.slate });

          K.drawCard(ctx, 36, 226, 548, 66, '#eef2ff', P.indigo, 12);
          K.drawText(ctx, 'cgroup CPU Quota: ' + cpu + '%', 132, 259, { bold: true, size: 13, color: P.indigo });
          K.roundRect(ctx, 232, 246, 324, 24, 12); ctx.fillStyle = '#e2e8f0'; ctx.fill();
          K.roundRect(ctx, 232, 246, cpu * 3.24, 24, 12); ctx.fillStyle = cpu <= 30 ? P.emerald : P.indigo; ctx.fill();
        }
      };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
 * Public Export Surface — window.OpenU.Wave8.InteractiveSimsMaster (v8.5.0)
 * ============================================================================ */
(function (global) {
  'use strict';
  const OpenU = (global.OpenU = global.OpenU || {});
  const Wave8 = (OpenU.Wave8 = OpenU.Wave8 || {});
  const K = OpenU.__Wave8SimKit;

  const ORDERED_IDS = [
    '1.1','1.2','1.3','1.4','1.5','1.6','1.7',
    '2.1','2.2','2.3','2.4','2.5',
    '3.1','3.2','3.3','3.4','3.5','3.6',
    '4.1','4.2','4.3','4.4','4.5',
    '5.1','5.2','5.3','5.4','5.5',
    '6.1','6.2','6.3','6.4','6.5','6.6','6.7',
    '7.1','7.2','7.3','7.4','7.5','7.6','7.7','7.8','7.9','7.10',
    '8.1.1','8.1.2','8.1.3','8.1.4','8.1.5',
    '9.2','9.2.1','9.2.2','9.2.3',
    '10.1','10.2','10.3','10.4','10.5','10.6','10.7'
  ];

  const ID_ALIASES = {
    '8.1': '8.1.1', '8.2': '8.1.2', '8.3': '8.1.3', '8.4': '8.1.4', '8.5': '8.1.5',
    '9.1': '9.2', '9.3': '9.2.2', '9.4': '9.2.3'
  };

  function resolveSimId(raw) {
    if (!raw) return '1.1';
    let s = String(raw).trim();
    if (s.startsWith('sim_')) s = s.slice(4).replace(/_/g, '.');
    if (K.SIM_DEFS[s]) return s;
    if (ID_ALIASES[s] && K.SIM_DEFS[ID_ALIASES[s]]) return ID_ALIASES[s];
    return '1.1';
  }

  const SIMULATIONS_REGISTRY = ORDERED_IDS.filter(id => Boolean(K.SIM_DEFS[id])).map(function (id) {
    const d = K.SIM_DEFS[id];
    return {
      id: d.id,
      simId: 'sim_' + d.id.replace(/\./g, '_'),
      chapter: d.chapter,
      chapterTitleHe: d.chapterTitleHe,
      titleHe: d.titleHe,
      shortBriefingHe: d.shortBriefingHe,
      challengePromptHe: d.challengePromptHe,
      keyInsightHe: d.keyInsightHe
    };
  });

  let _appContext = null;

  function init(appContext) { _appContext = appContext || {}; return InteractiveSimsMaster; }
  function getSimulationMeta(subId) { const id = resolveSimId(subId); return SIMULATIONS_REGISTRY.find(s => s.id === id) || SIMULATIONS_REGISTRY[0]; }
  function listSimulations(chapterNum) { return chapterNum ? SIMULATIONS_REGISTRY.filter(s => s.chapter === Number(chapterNum)) : SIMULATIONS_REGISTRY.slice(); }

  function mount(containerEl, paramsOrId, maybeOpts) {
    if (!containerEl) return null;
    let subId = '1.1', opts = maybeOpts || {};
    if (typeof paramsOrId === 'object' && paramsOrId !== null) {
      subId = paramsOrId.simId || paramsOrId.subchapterId || paramsOrId.id || '1.1';
      opts = Object.assign({}, paramsOrId, opts);
    } else if (paramsOrId) {
      subId = paramsOrId;
    }
    const id = resolveSimId(subId);
    const def = K.SIM_DEFS[id] || K.SIM_DEFS['1.1'];
    return K.createSimHost(containerEl, def, opts);
  }

  function cleanup() {
    Array.from(K.activeHandles).forEach(function (h) { try { h.destroy(); } catch (_) {} });
    K.activeHandles.clear();
  }

  const InteractiveSimsMaster = {
    version: '8.5.0',
    agentId: 'Agent_06_InteractiveSimsMaster',
    courseId: '20594',
    chapterRange: [1, 10],
    totalSimulations: SIMULATIONS_REGISTRY.length,
    ORDERED_IDS,
    SIMULATIONS_REGISTRY,
    MAAYAN_POSES: K.MAAYAN_POSES,
    getMaayanPoseUri: K.resolveMaayanAvatar,
    init,
    getSimulationMeta,
    listSimulations,
    mount,
    mountSimulation: mount,
    cleanup,
    destroyAll: cleanup,
    cleanupAll: cleanup,
    setMuted: K.setMuted,
    isMuted: K.isMuted,
    getAppContext() { return _appContext; }
  };

  Wave8.InteractiveSimsMaster = InteractiveSimsMaster;
  OpenU.InteractiveSimsMaster = InteractiveSimsMaster;
  OpenU.NextGenInteractiveSimsV8 = InteractiveSimsMaster;
  OpenU.NextGenInteractiveSimsCh1to5V7 = InteractiveSimsMaster;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = InteractiveSimsMaster;
  }
})(typeof window !== 'undefined' ? window : globalThis);
