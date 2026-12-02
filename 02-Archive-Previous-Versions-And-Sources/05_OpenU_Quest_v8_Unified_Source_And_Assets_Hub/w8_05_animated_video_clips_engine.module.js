/**
 * OpenU Quest — Wave 8 Agent 05: Animated Video Clips & Chapter Transitions Studio (v8.2 Ultimate Cinema)
 * File: w8_05_animated_video_clips_engine.module.js
 * Namespace: window.OpenU.Wave8.AnimatedVideoClipsStudio
 * Contract: Wave8Contract (version "8.0.0", studioEdition "8.2.0", agentId "w8_05", init, mount, cleanup)
 * Security: 100% Vanilla JS, zero dynamic code evaluation, zero external CDN dependencies.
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

  let library = { clips: [], maayanStickerWebp: '', maayanPoses: {} };
  let activeInstances = [];

  const STYLE_ID = 'ou-w8-05-video-studio-styles-v82';
  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      .w8v-shell { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; direction: rtl; color: #0f172a; }
      .w8v-card { background: #ffffff; border: 2px solid #e2e8f0; border-radius: 22px; overflow: hidden; box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08); }
      .w8v-header { padding: 14px 18px; background: linear-gradient(90deg, #f8fafc, #f0f9ff); border-bottom: 1px solid #e2e8f0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
      .w8v-title { font-size: 16.5px; font-weight: 900; color: #0f172a; margin: 0; }
      .w8v-chip-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .w8v-chip { background: #e0f2fe; color: #0369a1; border-radius: 999px; padding: 4px 11px; font-size: 12px; font-weight: 800; }
      .w8v-chip-bonus { background: #ede9fe; color: #5b21b6; }
      .w8v-stage-wrap { position: relative; width: 100%; background-color: #ffffff !important; color: #0f172a !important; border-bottom: 1px solid #e2e8f0; overflow: hidden; }
      .w8v-canvas { display: block; width: 100%; height: auto; background-color: #ffffff !important; }
      .w8v-hotspot { position: absolute; transform: translate(-50%, -50%); background: rgba(14, 165, 233, 0.95); color: #ffffff; border: 2px solid #ffffff; border-radius: 999px; padding: 5px 11px; font-size: 11.5px; font-weight: 800; cursor: pointer; box-shadow: 0 4px 14px rgba(14, 165, 233, 0.42); transition: transform 0.16s ease, background 0.16s ease; z-index: 6; white-space: nowrap; }
      .w8v-hotspot:hover { transform: translate(-50%, -50%) scale(1.09); background: #0284c7; }
      .w8v-caption-bar { background: rgba(15, 23, 42, 0.94); color: #f8fafc; padding: 10px 16px; font-size: 13.5px; font-weight: 700; line-height: 1.5; text-align: center; min-height: 46px; display: flex; align-items: center; justify-content: center; }
      .w8v-controls { padding: 12px 14px; background: #f8fafc; display: flex; flex-wrap: wrap; align-items: center; gap: 7px; border-bottom: 1px solid #e2e8f0; }
      .w8v-btn { border: 2px solid #cbd5e1; background: #ffffff; color: #0f172a; border-radius: 12px; padding: 6px 11px; font-size: 12.5px; font-weight: 800; cursor: pointer; box-shadow: 0 3px 0 #cbd5e1; transition: transform 0.08s ease, background 0.15s ease; }
      .w8v-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #cbd5e1; }
      .w8v-btn-primary { background: linear-gradient(180deg, #38bdf8, #0ea5e9); color: #ffffff; border-color: #0284c7; box-shadow: 0 3px 0 #0284c7; }
      .w8v-btn.active { background: #e0f2fe; color: #0369a1; border-color: #0ea5e9; }
      .w8v-scrub-wrap { flex: 1; min-width: 130px; display: flex; align-items: center; gap: 8px; }
      .w8v-scrub { width: 100%; accent-color: #0ea5e9; cursor: pointer; }
      .w8v-time { font-size: 12px; font-weight: 800; color: #475569; min-width: 72px; text-align: center; direction: ltr; }
      .w8v-maayan-row { padding: 12px 16px; background: linear-gradient(90deg, #f0f9ff, #ecfeff); display: flex; align-items: center; gap: 14px; }
      .w8v-maayan-img { width: 88px; height: 88px; object-fit: contain; flex-shrink: 0; animation: w8vMaayanBob 2.8s ease-in-out infinite; filter: drop-shadow(0 6px 10px rgba(15, 23, 42, 0.12)); }
      .w8v-maayan-img.w8v-pop { animation: w8vPosePop 0.36s cubic-bezier(0.34, 1.56, 0.64, 1); }
      @keyframes w8vMaayanBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
      @keyframes w8vPosePop { 0% { transform: scale(0.84) translateY(6px); } 65% { transform: scale(1.07) translateY(-3px); } 100% { transform: scale(1) translateY(0); } }
      .w8v-maayan-bubble { background: #ffffff; border: 2px solid #bae6fd; border-radius: 16px; padding: 10px 14px; flex: 1; box-shadow: 0 4px 12px rgba(14, 165, 233, 0.10); }
      .w8v-maayan-name { font-size: 12.5px; font-weight: 900; color: #0284c7; margin-bottom: 3px; display: flex; align-items: center; justify-content: space-between; }
      .w8v-maayan-pose-tag { font-size: 11px; background: #e0f2fe; color: #0369a1; border-radius: 999px; padding: 2px 8px; font-weight: 800; }
      .w8v-maayan-text { font-size: 13.5px; line-height: 1.55; color: #0f172a; font-weight: 600; }
      .w8v-quiz-box { padding: 14px 16px; background: #fffbeb; border-top: 2px solid #fde68a; }
      .w8v-quiz-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
      .w8v-quiz-title { font-size: 13.5px; font-weight: 900; color: #92400e; }
      .w8v-quiz-q { font-size: 14px; font-weight: 800; color: #0f172a; margin-bottom: 10px; line-height: 1.45; }
      .w8v-quiz-opts { display: grid; gap: 7px; }
      .w8v-quiz-opt { text-align: right; background: #ffffff; border: 2px solid #fcd34d; border-radius: 12px; padding: 9px 12px; font-size: 13px; font-weight: 700; color: #0f172a; cursor: pointer; transition: transform 0.1s ease, border-color 0.15s ease, background 0.15s ease; }
      .w8v-quiz-opt:hover { border-color: #f59e0b; background: #fef3c7; }
      .w8v-quiz-opt.correct { background: #dcfce7; border-color: #16a34a; color: #14532d; }
      .w8v-quiz-opt.wrong { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
      .w8v-quiz-fb { margin-top: 9px; padding: 9px 12px; border-radius: 12px; font-size: 13px; font-weight: 700; line-height: 1.5; display: none; }
      .w8v-quiz-fb.show { display: block; }
      .w8v-quiz-fb.ok { background: #dcfce7; color: #14532d; border: 1px solid #86efac; }
      .w8v-quiz-fb.err { background: #fee2e2; color: #7f1d1d; border: 1px solid #fca5a5; }
    `;
    document.head.appendChild(st);
  }

  const POSE_LABELS_HE = {
    point_excited: 'מסבירה בהתלהבות',
    magnifying_glass: 'חוקרת לעומק',
    eureka_bulb: 'רגע תובנה',
    cheering_stars: 'מעודדת אתכם',
    thinking_chin: 'נקודה למחשבה',
    director_clapper: 'אקשן באולפן'
  };

  function createAudioHelper() {
    let ctx = null;
    let musicTimer = null;
    let musicStep = 0;
    const pentatonic = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];

    function ensureCtx() {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    return {
      chime(freq = 587.33, dur = 0.09) {
        try {
          const ac = ensureCtx();
          if (!ac) return;
          const now = ac.currentTime;
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.055, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now);
          osc.stop(now + dur + 0.01);
        } catch (_) {}
      },
      setMusic(enabled) {
        if (musicTimer) {
          clearInterval(musicTimer);
          musicTimer = null;
        }
        if (!enabled) return;
        const playNote = () => {
          try {
            const ac = ensureCtx();
            if (!ac) return;
            const now = ac.currentTime;
            const f = pentatonic[musicStep % pentatonic.length];
            musicStep += 1;
            const osc = ac.createOscillator();
            const filt = ac.createBiquadFilter();
            const gain = ac.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now);
            filt.type = 'lowpass';
            filt.frequency.setValueAtTime(720, now);
            gain.gain.setValueAtTime(0.0005, now);
            gain.gain.exponentialRampToValueAtTime(0.028, now + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
            osc.connect(filt);
            filt.connect(gain);
            gain.connect(ac.destination);
            osc.start(now);
            osc.stop(now + 0.65);
          } catch (_) {}
        };
        playNote();
        musicTimer = setInterval(playNote, 680);
      },
      close() {
        if (musicTimer) {
          clearInterval(musicTimer);
          musicTimer = null;
        }
        if (ctx && ctx.close) {
          try { ctx.close(); } catch (_) {}
        }
        ctx = null;
      }
    };
  }

  function speakHebrew(text, enabled) {
    try {
      if (!global.speechSynthesis) return;
      global.speechSynthesis.cancel();
      if (!enabled || !text) return;
      const u = new global.SpeechSynthesisUtterance(text.replace(/^מעיין:\s*/, ''));
      u.lang = 'he-IL';
      u.rate = 1.04;
      u.pitch = 1.06;
      global.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function easeInOut(t) {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  }

  function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke, lw = 2) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  // 2.5D Isometric extruded block for depth on clean white background
  function drawIsoBlock(ctx, x, y, w, h, r, fill, lipColor, stroke, lw = 2) {
    drawRoundedRect(ctx, x, y + 6, w, h, r, lipColor, null, 0);
    drawRoundedRect(ctx, x, y, w, h, r, fill, stroke, lw);
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 3) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 10 * Math.cos(ang - 0.42), y2 - 10 * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - 10 * Math.cos(ang + 0.42), y2 - 10 * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
  }

  // Smooth Bezier curved data conduit + glowing animated packet trail
  function drawCurvedPacket(ctx, x1, y1, cx, cy, x2, y2, u, color) {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let k = 3; k >= 0; k--) {
      const tk = Math.max(0, Math.min(1, u - k * 0.045));
      const inv = 1 - tk;
      const px = inv * inv * x1 + 2 * inv * tk * cx + tk * tk * x2;
      const py = inv * inv * y1 + 2 * inv * tk * cy + tk * tk * y2;
      ctx.fillStyle = color;
      ctx.globalAlpha = k === 0 ? 1 : 0.25 * (4 - k) / 3;
      ctx.beginPath();
      ctx.arc(px, py, k === 0 ? 8.5 : 6 - k, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // =========================================================================
  // 11 BESPOKE CINEMATIC PROCEDURAL CS & MATH SCENE RENDERERS (CLEAN WHITE BG)
  // =========================================================================
  function drawScene(ctx, clip, t, progress, beatIdx, particles) {
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    const accent = clip.accentColor || '#0ea5e9';

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Subtle engineering dot grid
    ctx.fillStyle = '#e2e8f0';
    for (let gx = 24; gx < w; gx += 32) {
      for (let gy = 24; gy < h; gy += 32) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }

    const pulse = 0.5 + 0.5 * Math.sin(t * 4.5);
    const type = clip.sceneType;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (type === 'layers_architecture') {
      const labels = clip.clipId.includes('overlay') || clip.clipId.includes('pouch')
        ? ['UpperDir / Mount Namespace (מבודד)', 'בקרת משאבים (cgroups: CPU / RAM / PIDs)', 'LowerDir (תמונת בסיס לקריאה בלבד)', 'גרעין מערכת ההפעלה המשותף']
        : clip.clipId.includes('minix')
        ? ['יישומי משתמש', 'שרתים מבודדים (דרייברים + שרת תחייה)', 'מיקרו-קרנל MINIX 3', 'חומרה פיזית']
        : clip.clipId.includes('cpu_util')
        ? ['ריבוי תוכניות: n תהליכים בזיכרון', 'הסתברות המתנה משותפת: p^n', 'נוסחת ניצולת מעבד: 1 - p^n', 'איזון בין ניצולת לזיכרון RAM']
        : ['אפליקציות במצב משתמש', 'הפשטות (קבצים, תהליכים, זיכרון)', 'גרעין מערכת ההפעלה', 'חומרה (מעבד, RAM, דיסק)'];
      const colors = ['#e0f2fe', '#ede9fe', '#dcfce7', '#fef3c7'];
      const lips = ['#bae6fd', '#ddd6fe', '#bbf7d0', '#fde68a'];
      const borders = ['#0284c7', '#6366f1', '#059669', '#d97706'];
      for (let i = 0; i < 4; i++) {
        const y = 34 + i * 74;
        const active = beatIdx === i;
        const lift = active ? -5 * pulse : 0;
        drawIsoBlock(ctx, 108, y + lift, w - 216, 54, 14, colors[i], lips[i], borders[i], active ? 3.5 : 2);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 15.5px system-ui, sans-serif';
        ctx.fillText(labels[i], w * 0.5, y + lift + 27);
      }
      drawCurvedPacket(ctx, w - 72, 54, w - 34, 172, w - 72, 290, (t * 0.42) % 1, accent);
    } else if (type === 'cpu_pipeline_trap') {
      drawIsoBlock(ctx, 34, 34, 240, 272, 16, '#f0f9ff', '#bae6fd', '#0284c7', 2.5);
      drawIsoBlock(ctx, w - 274, 34, 240, 272, 16, '#eef2ff', '#c7d2fe', '#4f46e5', 2.5);
      ctx.fillStyle = '#0369a1';
      ctx.font = 'bold 15.5px system-ui, sans-serif';
      ctx.fillText(clip.clipId.includes('vtx') ? 'VMX Non-Root (Guest)' : 'User Mode (Mode = 1)', 154, 62);
      ctx.fillStyle = '#3730a3';
      ctx.fillText(clip.clipId.includes('vtx') ? 'VMX Root (Hypervisor)' : 'Kernel Mode (Mode = 0)', w - 154, 62);

      const regs = ['PC: 0x04A0', 'SP: 0x7FF8', beatIdx >= 1 && beatIdx <= 2 ? 'PSW.Mode = 0' : 'PSW.Mode = 1'];
      regs.forEach((rg, i) => {
        drawIsoBlock(ctx, 62, 94 + i * 56, 184, 40, 10, '#ffffff', '#e2e8f0', '#0ea5e9', 2);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13.5px monospace';
        ctx.fillText(rg, 154, 114 + i * 56);
      });

      const kItems = clip.clipId.includes('vtx')
        ? ['VMCS State Save', 'Hypervisor Emulate', 'VM Entry Return']
        : ['Syscall Table', 'Driver / Handler', 'Return to User'];
      kItems.forEach((it, i) => {
        const hl = beatIdx === i + 1;
        drawIsoBlock(ctx, w - 246, 94 + i * 56, 184, 40, 10, hl ? '#dcfce7' : '#ffffff', hl ? '#bbf7d0' : '#e2e8f0', hl ? '#059669' : '#6366f1', hl ? 3 : 2);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13.5px system-ui, sans-serif';
        ctx.fillText(it, w - 154, 114 + i * 56);
      });

      const gateActive = beatIdx >= 1;
      drawIsoBlock(ctx, w * 0.5 - 52, 134, 104, 70, 16, gateActive ? '#fef3c7' : '#f1f5f9', '#fde68a', '#d97706', 3);
      ctx.fillStyle = '#92400e';
      ctx.font = 'bold 15px monospace';
      ctx.fillText(clip.clipId.includes('vtx') ? 'VM EXIT' : 'TRAP', w * 0.5, 169);

      drawCurvedPacket(ctx, 274, 169, w * 0.5, 92, w - 274, 169, (t * 0.5) % 1, '#e11d48');
    } else if (type === 'threads_scheduler') {
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 16px system-ui, sans-serif';
      ctx.fillText('ציר זמן מעבד ותהליכונים', w * 0.5, 32);
      const lanes = [
        { name: 'תהליכון T1', color: '#0ea5e9', blocks: [[96, 120], [326, 95]] },
        { name: 'תהליכון T2', color: '#6366f1', blocks: [[216, 110], [496, 105]] },
        { name: 'תהליכון T3', color: '#10b981', blocks: [[421, 75], [601, 52]] }
      ];
      const cursorX = 96 + ((t * 82) % (w - 135));
      lanes.forEach((ln, idx) => {
        const y = 72 + idx * 78;
        drawIsoBlock(ctx, 24, y, w - 48, 54, 12, '#f8fafc', '#e2e8f0', '#cbd5e1', 1.5);
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 12.5px system-ui, sans-serif';
        ctx.fillText(ln.name, 62, y + 27);
        ln.blocks.forEach(([bx, bw]) => {
          const drawW = Math.max(0, Math.min(bw, cursorX - bx));
          if (drawW > 2) {
            drawRoundedRect(ctx, bx, y + 7, drawW, 40, 8, ln.color, '#0f172a', 1.5);
          }
        });
      });
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(cursorX, 56); ctx.lineTo(cursorX, 306); ctx.stroke();
    } else if (type === 'concurrency_sync') {
      drawIsoBlock(ctx, w * 0.5 - 115, 82, 230, 170, 18, beatIdx === 0 ? '#fee2e2' : '#dcfce7', beatIdx === 0 ? '#fecaca' : '#bbf7d0', beatIdx === 0 ? '#dc2626' : '#059669', 3);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 16px system-ui, sans-serif';
      const centerTitle = clip.clipId.includes('philosophers')
        ? (beatIdx === 0 ? '5 מזלגות — קיפאון!' : 'test(i) + סמפורים')
        : clip.clipId.includes('readers')
        ? (beatIdx === 1 ? 'הרעבת כותב!' : 'סמפור תור הוגן')
        : clip.clipId.includes('lhp')
        ? (beatIdx < 2 ? 'vCPU 0 מופקע עם מנעול!' : 'Co-Scheduling פעיל')
        : (beatIdx === 0 ? 'התנגשות! (Race)' : 'קטע קריטי מוגן');
      ctx.fillText(centerTitle, w * 0.5, 132);
      ctx.font = 'bold 19px monospace';
      ctx.fillText(beatIdx === 0 ? 'LOCK CONFLICT' : 'MUTEX SAFE ✓', w * 0.5, 178);

      const p1x = 92 + (beatIdx === 0 ? Math.abs(Math.sin(t * 2.4)) * 130 : (beatIdx % 2 === 1 ? 110 : 25));
      const p2x = w - 92 - (beatIdx === 0 ? Math.abs(Math.sin(t * 2.4)) * 130 : (beatIdx % 2 === 0 ? 110 : 25));
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath(); ctx.arc(p1x, 168, 27, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 13px monospace'; ctx.fillText('T1', p1x, 168);

      ctx.fillStyle = '#6366f1';
      ctx.beginPath(); ctx.arc(p2x, 168, 27, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillText('T2', p2x, 168);
    } else if (type === 'memory_mmu_tlb') {
      drawIsoBlock(ctx, 32, 50, 170, 72, 14, '#e0f2fe', '#bae6fd', '#0284c7', 2.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13.5px monospace';
      ctx.fillText(clip.clipId.includes('base_limit') ? 'Logical Addr + Base' : 'VPN: 0x03 | Off: 42', 117, 86);

      drawIsoBlock(ctx, w * 0.5 - 92, 40, 184, 92, 14, beatIdx === 1 ? '#dcfce7' : '#fef3c7', '#fde68a', '#059669', 2.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillText(clip.clipId.includes('live_migration') ? 'שלב Pre-Copy' : 'מטמון TLB', w * 0.5, 70);
      ctx.font = 'bold 13px monospace';
      ctx.fillText(clip.clipId.includes('live_migration') ? 'Dirty Pages -> 0' : '0x03 -> Frame 0x19', w * 0.5, 100);

      drawIsoBlock(ctx, w * 0.5 - 92, 182, 184, 108, 14, '#eef2ff', '#c7d2fe', '#6366f1', 2.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillText('טבלת דפים (RAM)', w * 0.5, 212);
      ctx.font = '13px monospace';
      ctx.fillText('P=1 | R=1 | M=0', w * 0.5, 248);

      drawIsoBlock(ctx, w - 202, 112, 170, 120, 14, '#dcfce7', '#bbf7d0', '#059669', 2.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillText('מסגרת פיזית', w - 117, 152);
      ctx.font = 'bold 13.5px monospace';
      ctx.fillText('0x19 | Off: 42', w - 117, 190);

      drawCurvedPacket(ctx, 202, 86, w * 0.5, 22, w - 202, 152, (t * 0.55) % 1, '#f59e0b');
    } else if (type === 'clock_paging') {
      const cx = w * 0.5, cy = h * 0.5, rad = 110;
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
      const handAng = (t * 0.95) % (Math.PI * 2);
      drawArrow(ctx, cx, cy, cx + Math.cos(handAng) * (rad - 26), cy + Math.sin(handAng) * (rad - 26), '#f59e0b', 4.5);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const fx = cx + Math.cos(a) * rad;
        const fy = cy + Math.sin(a) * rad;
        const isVictim = i === 5 && beatIdx >= 2;
        ctx.fillStyle = isVictim ? '#fee2e2' : '#e0f2fe';
        ctx.strokeStyle = isVictim ? '#dc2626' : '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(fx, fy, 25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px monospace';
        ctx.fillText(`F${i} R:${i % 2}`, fx, fy);
      }
    } else if (type === 'filesystem_inode') {
      drawIsoBlock(ctx, 40, 66, 166, 200, 14, '#e0f2fe', '#bae6fd', '#0284c7', 2.5);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillText(clip.clipId.includes('journal') ? 'Journal Log' : 'I-Node #402', 123, 98);
      ctx.font = '13px monospace';
      ctx.fillText(clip.clipId.includes('journal') ? '1. Begin Tx' : 'Direct[0..11]', 123, 142);
      ctx.fillText(clip.clipId.includes('journal') ? '2. Log Metadata' : 'Single Indirect', 123, 186);
      ctx.fillText(clip.clipId.includes('journal') ? '3. Commit ✓' : 'Double Indirect', 123, 230);

      for (let i = 0; i < 4; i++) {
        const by = 48 + i * 68;
        drawIsoBlock(ctx, w - 212, by, 168, 46, 10, i === beatIdx ? '#dcfce7' : '#f8fafc', i === beatIdx ? '#bbf7d0' : '#e2e8f0', '#059669', i === beatIdx ? 3 : 2);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px monospace';
        ctx.fillText(`Data Block #${100 + i * 7}`, w - 128, by + 23);
        drawArrow(ctx, 208, 142 + Math.min(2, i) * 44, w - 216, by + 23, i === beatIdx ? '#059669' : '#94a3b8', i === beatIdx ? 3 : 1.8);
      }
    } else if (type === 'disk_io_raid') {
      const cx = 172, cy = h * 0.5;
      for (let r = 112; r >= 34; r -= 26) {
        ctx.strokeStyle = r === 60 ? '#0ea5e9' : '#cbd5e1';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      }
      const armAng = -0.6 + Math.sin(t * 2.2) * 0.45;
      drawArrow(ctx, 308, 270, cx + Math.cos(armAng) * 78, cy + Math.sin(armAng) * 78, '#e11d48', 5);
      for (let i = 0; i < 4; i++) {
        const bx = 365 + i * 72;
        const failed = i === 2 && beatIdx === 2 && clip.clipId.includes('raid');
        drawIsoBlock(ctx, bx, 80, 58, 174, 12, failed ? '#fee2e2' : '#eef2ff', failed ? '#fecaca' : '#c7d2fe', failed ? '#dc2626' : '#4f46e5', 2.5);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px monospace';
        ctx.fillText(`D${i}`, bx + 29, 112);
        ctx.fillText(failed ? 'XOR!' : '1011', bx + 29, 172);
      }
    } else if (type === 'deadlock_banker') {
      const p1 = { x: 185, y: 108 }, p2 = { x: 495, y: 230 };
      const r1 = { x: 495, y: 108 }, r2 = { x: 185, y: 230 };
      const safe = (clip.clipId.includes('banker') || clip.clipId.includes('detect')) && beatIdx >= 2;
      const edgeCol = safe ? '#059669' : '#e11d48';
      drawArrow(ctx, p1.x + 34, p1.y, r1.x - 36, r1.y, edgeCol, 3.2);
      drawArrow(ctx, r1.x, r1.y + 34, p2.x, p2.y - 34, edgeCol, 3.2);
      drawArrow(ctx, p2.x - 34, p2.y, r2.x + 36, r2.y, edgeCol, 3.2);
      if (!safe) drawArrow(ctx, r2.x, r2.y - 34, p1.x, p1.y + 34, edgeCol, 3.2);

      [p1, p2].forEach((pt, idx) => {
        ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 16px monospace'; ctx.fillText(`P${idx + 1}`, pt.x, pt.y);
      });
      [r1, r2].forEach((rt, idx) => {
        drawIsoBlock(ctx, rt.x - 32, rt.y - 32, 64, 64, 10, '#fef3c7', '#fde68a', '#d97706', 3);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 16px monospace'; ctx.fillText(`R${idx + 1}`, rt.x, rt.y);
      });
    } else if (type === 'multicourse_math_cs') {
      // Dedicated visual renderer for Multi-Course Bonus Pack (20109, 20474, 20551, 20940, 20905)
      if (clip.clipId.includes('gauss')) {
        const rows = beatIdx >= 2
          ? [['1', '0', '2', '|', '5'], ['0', '1', '-1', '|', '3'], ['0', '0', '0', '|', '0']]
          : [['2', '1', '3', '|', '13'], ['4', '3', '5', '|', '29'], ['2', '2', '2', '|', '16']];
        drawIsoBlock(ctx, 130, 56, w - 260, 224, 18, '#eff6ff', '#bfdbfe', '#2563eb', 2.5);
        rows.forEach((row, r) => {
          row.forEach((val, c) => {
            const x = 195 + c * 74;
            const y = 112 + r * 58;
            const isPivot = r === c && c < 2;
            if (isPivot) {
              ctx.fillStyle = '#dbeafe';
              ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
            }
            ctx.fillStyle = isPivot ? '#1d4ed8' : '#0f172a';
            ctx.font = 'bold 20px monospace';
            ctx.fillText(val, x, y);
          });
        });
      } else if (clip.clipId.includes('epsilon')) {
        // Epsilon-Delta visual band + curve
        const epsH = Math.max(18, 56 - beatIdx * 11);
        ctx.fillStyle = 'rgba(236, 72, 153, 0.14)';
        ctx.fillRect(70, 170 - epsH, w - 140, epsH * 2);
        ctx.fillStyle = 'rgba(124, 58, 237, 0.14)';
        ctx.fillRect(w * 0.5 - epsH * 1.1, 40, epsH * 2.2, 260);
        ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 80; x <= w - 80; x += 6) {
          const nx = (x - w * 0.5) / 140;
          const y = 170 - nx * 62 - nx * nx * 16;
          if (x === 80) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w * 0.5, 170, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px monospace';
        ctx.fillText('L ± ε', 110, 170 - epsH - 12);
        ctx.fillText('x₀ ± δ', w * 0.5, 316);
      } else if (clip.clipId.includes('alpha_beta')) {
        // Minimax + Alpha-Beta pruned tree
        const root = [w * 0.5, 62];
        const mids = [[200, 165], [480, 165]];
        const leaves = [[120, 272], [260, 272], [420, 272], [560, 272]];
        mids.forEach((m, i) => {
          drawArrow(ctx, root[0], root[1] + 22, m[0], m[1] - 24, '#059669', 2.8);
          [leaves[i * 2], leaves[i * 2 + 1]].forEach((lf, j) => {
            const pruned = i === 1 && j === 1 && beatIdx >= 2;
            drawArrow(ctx, m[0], m[1] + 22, lf[0], lf[1] - 22, pruned ? '#dc2626' : '#0ea5e9', 2.5);
            drawIsoBlock(ctx, lf[0] - 32, lf[1] - 20, 64, 40, 10, pruned ? '#fee2e2' : '#f0fdf4', '#bbf7d0', pruned ? '#dc2626' : '#059669', 2);
            ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px monospace';
            ctx.fillText(pruned ? 'PRUNE' : String([7, 4, 2, 9][i * 2 + j]), lf[0], lf[1]);
          });
          drawIsoBlock(ctx, m[0] - 42, m[1] - 22, 84, 44, 12, '#e0f2fe', '#bae6fd', '#0284c7', 2.5);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px monospace';
          ctx.fillText(i === 0 ? 'MIN=4' : 'MIN≤2', m[0], m[1]);
        });
        drawIsoBlock(ctx, root[0] - 54, root[1] - 22, 108, 44, 12, '#dcfce7', '#bbf7d0', '#059669', 3);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px monospace';
        ctx.fillText('MAX (α=4)', root[0], root[1]);
      } else {
        // TLS 1.3 / AST Closure dual-node animated flow
        drawIsoBlock(ctx, 56, 78, 195, 184, 16, '#e0f2fe', '#bae6fd', '#0891b2', 2.5);
        drawIsoBlock(ctx, w - 251, 78, 195, 184, 16, '#fef3c7', '#fde68a', '#d97706', 2.5);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 15px system-ui, sans-serif';
        ctx.fillText(clip.clipId.includes('tls') ? 'לקוח (Client)' : 'קוד Lambda (AST)', 153, 130);
        ctx.fillText(clip.clipId.includes('tls') ? 'שרת (Server)' : 'סביבה לקסיקלית', w - 153, 130);
        ctx.font = 'bold 13px monospace';
        ctx.fillText(clip.clipId.includes('tls') ? 'ClientHello + Key' : '(λx. x + n)', 153, 185);
        ctx.fillText(clip.clipId.includes('tls') ? '1-RTT AES-GCM ✓' : 'Env { n: 10 }', w - 153, 185);
        drawCurvedPacket(ctx, 251, 145, w * 0.5, 86, w - 251, 145, (t * 0.55) % 1, accent);
        drawCurvedPacket(ctx, w - 251, 200, w * 0.5, 258, 251, 200, ((t * 0.55) + 0.5) % 1, '#059669');
      }
    } else {
      if (clip.kind === 'transition') {
        const climbY = h - 42 - easeInOut(progress) * (h - 110);
        for (let lv = 1; lv <= 5; lv++) {
          const ly = h - lv * 58;
          drawIsoBlock(ctx, 130, ly, w - 260, 40, 12, lv === 5 ? '#dcfce7' : '#f1f5f9', '#e2e8f0', accent, 2.2);
        }
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(w * 0.5, climbY, 23 + pulse * 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 15px system-ui, sans-serif';
        ctx.fillText(`פרק ${clip.chapter}`, w * 0.5, climbY);
      } else {
        const states = beatIdx >= 2 ? ['M', 'I', 'I', 'I'] : ['S', 'S', 'E', 'I'];
        const stateCols = { M: '#fee2e2', E: '#dcfce7', S: '#e0f2fe', I: '#f1f5f9' };
        for (let i = 0; i < 4; i++) {
          const bx = 68 + i * 145;
          drawIsoBlock(ctx, bx, 60, 120, 118, 16, stateCols[states[i]], '#e2e8f0', accent, 2.5);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 15px monospace';
          ctx.fillText(`Core ${i}`, bx + 60, 98);
          ctx.font = 'bold 26px monospace';
          ctx.fillText(states[i], bx + 60, 142);
        }
        drawIsoBlock(ctx, 68, 224, w - 136, 48, 12, '#eef2ff', '#c7d2fe', '#4f46e5', 2.5);
        ctx.fillStyle = '#3730a3'; ctx.font = 'bold 15px system-ui, sans-serif';
        ctx.fillText('אפיק תקשורת משותף (Snooping Bus)', w * 0.5, 248);
        drawCurvedPacket(ctx, 128, 180, w * 0.5, 218, w - 128, 180, (t * 0.55) % 1, accent);
      }
    }

    // Beat transition celebration particles
    if (particles && particles.length) {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Top-left live beat pill & sleek bottom progress bar
    const totalBeats = (clip.beats || []).length || 1;
    drawRoundedRect(ctx, 14, 12, 88, 26, 13, 'rgba(15, 23, 42, 0.84)', null, 0);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11.5px system-ui, sans-serif';
    ctx.fillText(`שלב ${beatIdx + 1} / ${totalBeats}`, 58, 25);

    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, h - 5, w, 5);
    ctx.fillStyle = accent;
    ctx.fillRect(0, h - 5, w * Math.max(0, Math.min(1, progress)), 5);
  }

  function getMaayanPose(poseName = 'point_excited') {
    if (library.maayanPoses && library.maayanPoses[poseName]) {
      return library.maayanPoses[poseName];
    }
    if (Wave8.NanoBananaCastStudio && typeof Wave8.NanoBananaCastStudio.getPose === 'function') {
      const ext = Wave8.NanoBananaCastStudio.getPose('maayan', poseName);
      if (ext) return ext;
    }
    return library.maayanStickerWebp || '';
  }

  function mount(containerEl, params = {}) {
    injectStyles();
    if (!containerEl) return null;
    const clipId = params.clipId || (library.clips[0] && library.clips[0].clipId);
    const clip = library.clips.find((c) => c.clipId === clipId) || library.clips[0];
    if (!clip) {
      containerEl.textContent = 'לא נמצא סרטון לתצוגה.';
      return null;
    }

    let playing = params.autoplay !== false;
    let speed = 1.0;
    let currentTime = 0;
    let showCaptions = true;
    let voiceEnabled = false;
    let musicEnabled = false;
    let lastBeatIdx = -1;
    let currentPose = 'point_excited';
    let activeHotspotMsg = null;
    let rafId = null;
    let lastFrameTs = performance.now();
    let destroyed = false;
    const particles = [];
    const audio = createAudioHelper();

    function spawnParticles(color) {
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        particles.push({
          x: 340, y: 170,
          vx: Math.cos(ang) * (1.8 + Math.random() * 2.4),
          vy: Math.sin(ang) * (1.8 + Math.random() * 2.4),
          r: 3 + Math.random() * 3,
          life: 0.9,
          color: i % 2 === 0 ? color : '#f59e0b'
        });
      }
    }

    const hotspotsHtml = (clip.hotspots || []).map((hs, i) =>
      `<button type="button" class="w8v-hotspot" data-hs="${i}" style="left:${Math.round(hs.nx * 100)}%;top:${Math.round(hs.ny * 100)}%;">? ${hs.labelHe}</button>`
    ).join('');

    const quizHtml = clip.flashQuiz ? `
      <div class="w8v-quiz-box" data-role="quizBox">
        <div class="w8v-quiz-head">
          <span class="w8v-quiz-title">שאלת בזק של מעיין — בודקים הבנה!</span>
        </div>
        <div class="w8v-quiz-q">${clip.flashQuiz.questionHe}</div>
        <div class="w8v-quiz-opts">
          ${clip.flashQuiz.optionsHe.map((opt, idx) => `<button type="button" class="w8v-quiz-opt" data-qopt="${idx}">${opt}</button>`).join('')}
        </div>
        <div class="w8v-quiz-fb" data-role="quizFb"></div>
      </div>
    ` : '';

    const badgeLabel = clip.kind === 'transition'
      ? `מעבר פרק • פרק ${clip.chapter}`
      : clip.kind === 'multicourse'
      ? `בונוס קורס ${clip.courseCode || ''}`
      : `סרטון הסבר • פרק ${clip.chapter}`;

    containerEl.innerHTML = `
      <div class="w8v-shell">
        <div class="w8v-card">
          <div class="w8v-header">
            <h3 class="w8v-title">${clip.titleHe}</h3>
            <div class="w8v-chip-row">
              <span class="w8v-chip ${clip.kind === 'multicourse' ? 'w8v-chip-bonus' : ''}">${badgeLabel}</span>
            </div>
          </div>
          <div class="w8v-stage-wrap">
            <canvas class="w8v-canvas" width="680" height="340"></canvas>
            ${hotspotsHtml}
          </div>
          <div class="w8v-caption-bar" data-role="caption"></div>
          <div class="w8v-controls">
            <button type="button" class="w8v-btn w8v-btn-primary" data-act="toggle">${playing ? 'השהה' : 'נגן'}</button>
            <button type="button" class="w8v-btn" data-act="restart">מהתחלה</button>
            <div class="w8v-scrub-wrap">
              <input type="range" class="w8v-scrub" min="0" max="${clip.durationSec}" step="0.05" value="0" />
              <span class="w8v-time" data-role="time">0:00 / 0:${String(clip.durationSec).padStart(2, '0')}</span>
            </div>
            <button type="button" class="w8v-btn" data-spd="0.5">0.5x</button>
            <button type="button" class="w8v-btn active" data-spd="1">1x</button>
            <button type="button" class="w8v-btn" data-spd="1.5">1.5x</button>
            <button type="button" class="w8v-btn active" data-act="captions">כתוביות</button>
            <button type="button" class="w8v-btn" data-act="voice">קריינות</button>
            <button type="button" class="w8v-btn" data-act="music">מוזיקת רקע</button>
          </div>
          <div class="w8v-maayan-row">
            <img class="w8v-maayan-img" data-role="maayanImg" src="${getMaayanPose('point_excited')}" alt="מעיין" />
            <div class="w8v-maayan-bubble">
              <div class="w8v-maayan-name">
                <span>מעיין</span>
                <span class="w8v-maayan-pose-tag" data-role="poseTag">${POSE_LABELS_HE.point_excited}</span>
              </div>
              <div class="w8v-maayan-text" data-role="maayan">${clip.shortIntroHe}</div>
            </div>
          </div>
          ${quizHtml}
        </div>
      </div>
    `;

    const canvas = containerEl.querySelector('.w8v-canvas');
    const ctx = canvas.getContext('2d');
    const toggleBtn = containerEl.querySelector('[data-act="toggle"]');
    const restartBtn = containerEl.querySelector('[data-act="restart"]');
    const capBtn = containerEl.querySelector('[data-act="captions"]');
    const voiceBtn = containerEl.querySelector('[data-act="voice"]');
    const musicBtn = containerEl.querySelector('[data-act="music"]');
    const scrub = containerEl.querySelector('.w8v-scrub');
    const timeEl = containerEl.querySelector('[data-role="time"]');
    const capEl = containerEl.querySelector('[data-role="caption"]');
    const maayanEl = containerEl.querySelector('[data-role="maayan"]');
    const maayanImg = containerEl.querySelector('[data-role="maayanImg"]');
    const poseTagEl = containerEl.querySelector('[data-role="poseTag"]');

    function setMaayanPose(poseKey) {
      const target = poseKey || 'point_excited';
      if (target === currentPose) return;
      currentPose = target;
      const src = getMaayanPose(target);
      if (src) maayanImg.src = src;
      poseTagEl.textContent = POSE_LABELS_HE[target] || 'מעיין';
      maayanImg.classList.remove('w8v-pop');
      void maayanImg.offsetWidth;
      maayanImg.classList.add('w8v-pop');
    }

    function fmtTime(sec) {
      const s = Math.floor(sec);
      return `0:${String(s).padStart(2, '0')}`;
    }

    function syncUI() {
      const beats = clip.beats || [];
      let bIdx = 0;
      for (let i = 0; i < beats.length; i++) {
        if (currentTime >= beats[i].tStart) bIdx = i;
      }
      const beat = beats[bIdx] || { captionHe: clip.titleHe, maayanTextHe: clip.shortIntroHe, maayanPose: 'point_excited' };
      if (bIdx !== lastBeatIdx) {
        lastBeatIdx = bIdx;
        activeHotspotMsg = null;
        setMaayanPose(beat.maayanPose || 'point_excited');
        spawnParticles(clip.accentColor || '#0ea5e9');
        if (playing) {
          audio.chime(523.25 + bIdx * 65, 0.08);
          if (voiceEnabled) speakHebrew(beat.maayanTextHe, true);
        }
      }
      capEl.style.display = showCaptions ? 'flex' : 'none';
      capEl.textContent = beat.captionHe;
      maayanEl.textContent = activeHotspotMsg || beat.maayanTextHe;
      scrub.value = currentTime.toFixed(2);
      timeEl.textContent = `${fmtTime(currentTime)} / ${fmtTime(clip.durationSec)}`;
      toggleBtn.textContent = playing ? 'השהה' : 'נגן';
      drawScene(ctx, clip, currentTime, currentTime / Math.max(1, clip.durationSec), bIdx, particles);
    }

    toggleBtn.addEventListener('click', () => {
      playing = !playing;
      if (playing && currentTime >= clip.durationSec) currentTime = 0;
      activeHotspotMsg = null;
      lastFrameTs = performance.now();
      if (!playing) speakHebrew('', false);
      if (playing) OpenU.EventBus.emit('video:play', { clipId: clip.clipId });
      syncUI();
    });

    restartBtn.addEventListener('click', () => {
      currentTime = 0;
      lastBeatIdx = -1;
      playing = true;
      activeHotspotMsg = null;
      lastFrameTs = performance.now();
      syncUI();
    });

    capBtn.addEventListener('click', () => {
      showCaptions = !showCaptions;
      capBtn.classList.toggle('active', showCaptions);
      syncUI();
    });

    voiceBtn.addEventListener('click', () => {
      voiceEnabled = !voiceEnabled;
      voiceBtn.classList.toggle('active', voiceEnabled);
      if (!voiceEnabled) speakHebrew('', false);
      else speakHebrew(maayanEl.textContent, true);
    });

    musicBtn.addEventListener('click', () => {
      musicEnabled = !musicEnabled;
      musicBtn.classList.toggle('active', musicEnabled);
      audio.setMusic(musicEnabled);
    });

    scrub.addEventListener('input', (e) => {
      currentTime = Number(e.target.value) || 0;
      activeHotspotMsg = null;
      syncUI();
    });

    containerEl.querySelectorAll('[data-spd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speed = Number(btn.dataset.spd) || 1;
        containerEl.querySelectorAll('[data-spd]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    containerEl.querySelectorAll('[data-hs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hs = clip.hotspots[Number(btn.dataset.hs)];
        if (!hs) return;
        playing = false;
        activeHotspotMsg = `${hs.labelHe}: ${hs.maayanAnswerHe}`;
        setMaayanPose('magnifying_glass');
        audio.chime(783.99, 0.11);
        if (voiceEnabled) speakHebrew(activeHotspotMsg, true);
        OpenU.EventBus.emit('hotspot:clicked', { clipId: clip.clipId, label: hs.labelHe });
        syncUI();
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
          fbEl.textContent = clip.flashQuiz.explanationHe;
          fbEl.className = `w8v-quiz-fb show ${ok ? 'ok' : 'err'}`;
        }
        setMaayanPose(ok ? 'cheering_stars' : 'thinking_chin');
        audio.chime(ok ? 880 : 311.13, 0.14);
        if (ok) spawnParticles('#10b981');
        OpenU.EventBus.emit('quiz:answered', { clipId: clip.clipId, correct: ok });
      });
    });

    function loop(now) {
      if (destroyed) return;
      const dt = Math.min(0.05, (now - lastFrameTs) * 0.001) * speed;
      lastFrameTs = now;
      if (playing) {
        currentTime += dt;
        if (currentTime >= clip.durationSec) {
          currentTime = clip.durationSec;
          playing = false;
          setMaayanPose('cheering_stars');
          spawnParticles('#10b981');
          OpenU.EventBus.emit('video:completed', { clipId: clip.clipId, chapter: clip.chapter });
          if (typeof params.onComplete === 'function') params.onComplete(clip);
        }
      }
      syncUI();
      rafId = global.requestAnimationFrame(loop);
    }
    syncUI();
    rafId = global.requestAnimationFrame(loop);

    const handle = {
      clipId: clip.clipId,
      pause() { playing = false; speakHebrew('', false); syncUI(); },
      play() { playing = true; lastFrameTs = performance.now(); syncUI(); },
      setPose: setMaayanPose,
      destroy() {
        if (destroyed) return;
        destroyed = true;
        if (rafId !== null) global.cancelAnimationFrame(rafId);
        speakHebrew('', false);
        audio.close();
      }
    };
    activeInstances.push(handle);
    return handle;
  }

  function cleanup() {
    activeInstances.forEach((h) => { try { h.destroy(); } catch (_) {} });
    activeInstances = [];
  }

  function init(appContext = {}) {
    injectStyles();
    if (appContext && appContext.clipsLibrary) {
      library = appContext.clipsLibrary;
    }
    return true;
  }

  function playTransition(chapterNum, containerEl, onDone) {
    const cid = `trans_ch${String(chapterNum).padStart(2, '0')}`;
    return mount(containerEl, { clipId: cid, autoplay: true, onComplete: onDone });
  }

  const API = {
    version: '8.0.0',
    studioEdition: '8.2.0',
    agentId: 'w8_05',
    init,
    mount,
    cleanup,
    playTransition,
    getMaayanPose,
    setLibrary(lib) { if (lib && Array.isArray(lib.clips)) library = lib; },
    listClips(filter = {}) {
      return (library.clips || []).filter((c) => {
        if (filter.kind && c.kind !== filter.kind) return false;
        if (filter.chapter && Number(c.chapter) !== Number(filter.chapter)) return false;
        return true;
      });
    },
    getClip(clipId) {
      return (library.clips || []).find((c) => c.clipId === clipId) || null;
    }
  };

  Wave8.AnimatedVideoClipsStudio = API;
})(typeof window !== 'undefined' ? window : globalThis);
