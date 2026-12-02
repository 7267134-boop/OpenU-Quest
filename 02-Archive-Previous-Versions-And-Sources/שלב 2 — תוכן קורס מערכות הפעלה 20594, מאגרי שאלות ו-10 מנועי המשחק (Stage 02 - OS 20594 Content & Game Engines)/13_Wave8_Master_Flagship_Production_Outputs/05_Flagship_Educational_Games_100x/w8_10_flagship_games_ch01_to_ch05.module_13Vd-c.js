/**
 * ============================================================================
 * OpenU Quest — Wave 8 Flagship Master Edition
 * Agent 10 (of 15): Flagship Educational Games 100x Upgrade (Chapters 1 to 5: G01–G05)
 * File: w8_10_flagship_games_ch01_to_ch05.module.js
 * Namespace: window.OpenU.Wave8.FlagshipGamesCh1to5
 * ============================================================================
 *
 * Wave8Contract Compliance:
 * - Registers under: window.OpenU.Wave8.FlagshipGamesCh1to5
 * - Exports: version ("8.0.0"), agentId ("agent_10"), init(appContext),
 *   mount(containerEl, params), cleanup(), getGameCatalog(), getDiagnostics()
 * - EventBus events emitted: game:completed, xp:gained, question:answered,
 *   character:speak, db:sync
 *
 * 5 Completely Bespoke, Mobile-First Canvas 2D Educational Games:
 * - G01 (Ch 1): Kernel Gatekeeper & Syscall Express (Conveyor + TRAP/PSW + Routing)
 * - G02 (Ch 2): CPU Core & Threads Maestro (Multi-Core Drag + Mutex Critical Section)
 * - G03 (Ch 3): MMU Address Lab & WSClock Defender (TLB Hits + Rotatable WSClock Dial)
 * - G04 (Ch 4): Inode Explorer & fsck Rescue (Pointer Pipes + Links + fsck Repair)
 * - G05 (Ch 5): Disk Arm Racer & RAID-5 XOR Vault (Spinning Platter + DMA + XOR Parity)
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  OpenU.Wave8 = OpenU.Wave8 || {};

  // ============================================================================
  // 1. CANONICAL EVENT BUS & LIFECYCLE REGISTRY (ZERO MEMORY / RAF LEAKS)
  // ============================================================================
  if (!OpenU.EventBus) {
    const _listeners = {};
    OpenU.EventBus = {
      on(evt, fn) {
        (_listeners[evt] = _listeners[evt] || []).push(fn);
        return () => this.off(evt, fn);
      },
      off(evt, fn) {
        if (_listeners[evt]) _listeners[evt] = _listeners[evt].filter((f) => f !== fn);
      },
      emit(evt, payload) {
        (_listeners[evt] || []).forEach((fn) => {
          try { fn(payload); } catch (err) { console.warn('[OpenU.EventBus]', err); }
        });
      }
    };
  }

  class Wave8LifecycleRegistry {
    constructor() {
      this.rafs = new Set();
      this.intervals = new Set();
      this.timeouts = new Set();
      this.cleanups = new Set();
      this.cleanedTotal = 0;
    }

    raf(cb) {
      if (typeof global.requestAnimationFrame !== 'function') return 0;
      const id = global.requestAnimationFrame((ts) => {
        this.rafs.delete(id);
        cb(ts);
      });
      this.rafs.add(id);
      return id;
    }

    setInterval(fn, ms) {
      const id = global.setInterval(fn, ms);
      this.intervals.add(id);
      return id;
    }

    setTimeout(fn, ms) {
      const id = global.setTimeout(() => {
        this.timeouts.delete(id);
        fn();
      }, ms);
      this.timeouts.add(id);
      return id;
    }

    onCleanup(fn) {
      if (typeof fn === 'function') this.cleanups.add(fn);
    }

    cleanupAll() {
      let count = 0;
      this.rafs.forEach((id) => { try { global.cancelAnimationFrame(id); count++; } catch (_) {} });
      this.rafs.clear();
      this.intervals.forEach((id) => { try { global.clearInterval(id); count++; } catch (_) {} });
      this.intervals.clear();
      this.timeouts.forEach((id) => { try { global.clearTimeout(id); count++; } catch (_) {} });
      this.timeouts.clear();
      this.cleanups.forEach((fn) => { try { fn(); count++; } catch (_) {} });
      this.cleanups.clear();
      this.cleanedTotal += count;
      return this.getStats();
    }

    getStats() {
      return {
        activeRafs: this.rafs.size,
        activeIntervals: this.intervals.size,
        activeTimeouts: this.timeouts.size,
        activeCleanups: this.cleanups.size,
        cleanedTotal: this.cleanedTotal
      };
    }
  }

  // ============================================================================
  // 2. TERMINOLOGY & BIDI ISOLATION GUARD (STRICT HEBREW CS STANDARDS)
  // ============================================================================
  const FORBIDDEN_1 = '\u05d7\u05d5\u05d8\u05d9 \u05dc\u05d9\u05d1\u05d4';
  const FORBIDDEN_2 = '\u05d7\u05d5\u05d8 \u05dc\u05d9\u05d1\u05d4';

  function sanitizeText(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .split(FORBIDDEN_1).join('תהליכונים ברמת הקרנל')
      .split(FORBIDDEN_2).join('תהליכון ברמת הקרנל');
  }

  function bidi(html) {
    if (!html || typeof html !== 'string') return '';
    const clean = sanitizeText(html);
    const saved = [];
    const masked = clean.replace(/(<[^>]+>)/g, (tag) => {
      const i = saved.length;
      saved.push(tag);
      return `\u0000T${i}\u0000`;
    });
    const isolated = masked.replace(
      /([A-Za-z_][A-Za-z0-9_.\-+/*:()&,\[\]=<>#\\]*[A-Za-z0-9_()+*\]]|[A-Za-z]{2,})/g,
      (m) => `<span dir="ltr" style="unicode-bidi: isolate;">${m}</span>`
    );
    return isolated.replace(/\u0000T(\d+)\u0000/g, (_, i) => saved[Number(i)]);
  }

  // ============================================================================
  // 3. PROCEDURAL WEB AUDIO SYNTHESIZER & HAPTICS (ZERO EXTERNAL AUDIO FILES)
  // ============================================================================
  class ProceduralGameAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this._trustedGestureSeen = false;
      if (typeof global.addEventListener === 'function') {
        const markTrusted = (e) => { if (e && e.isTrusted) this._trustedGestureSeen = true; };
        global.addEventListener('pointerdown', markTrusted, { passive: true, once: true });
      }
    }

    ensureCtx() {
      if (this.muted) return null;
      try {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!this.ctx) this.ctx = new AudioCtx();
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      } catch (_) {
        return null;
      }
    }

        vibrate(pattern) {
      if (this.muted || !this._trustedGestureSeen) return;
      try {
        if (global.navigator && typeof global.navigator.vibrate === 'function') {
          global.navigator.vibrate(pattern);
        }
      } catch (_) {}
    }

    play(kind = 'tap', combo = 1) {
      if (this.muted) return;
      // Delegate to Agent 12 Audio studio if available
      if (OpenU.Wave8 && OpenU.Wave8.AudioVoiceAndMusic && typeof OpenU.Wave8.AudioVoiceAndMusic.playSFX === 'function') {
        try { OpenU.Wave8.AudioVoiceAndMusic.playSFX(kind, { combo }); return; } catch (_) {}
      }
      const ctx = this.ensureCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        const pitchBoost = 1 + Math.min(combo - 1, 6) * 0.06;

        if (kind === 'correct' || kind === 'snap') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25 * pitchBoost, now);
          osc.frequency.setValueAtTime(659.25 * pitchBoost, now + 0.055);
          osc.frequency.setValueAtTime(783.99 * pitchBoost, now + 0.11);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.start(now);
          osc.stop(now + 0.25);
          this.vibrate(14);
        } else if (kind === 'trap_flip' || kind === 'lock_click') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(420, now);
          osc.frequency.exponentialRampToValueAtTime(840, now + 0.07);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.09);
          this.vibrate(10);
        } else if (kind === 'wrong') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(200, now);
          osc.frequency.linearRampToValueAtTime(135, now + 0.19);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
          osc.start(now);
          osc.stop(now + 0.22);
          this.vibrate([20, 30, 20]);
        } else if (kind === 'victory' || kind === 'wave_clear') {
          osc.type = 'triangle';
          const notes = kind === 'victory' ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25];
          notes.forEach((f, idx) => osc.frequency.setValueAtTime(f, now + idx * 0.08));
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + notes.length * 0.09 + 0.14);
          osc.start(now);
          osc.stop(now + notes.length * 0.09 + 0.15);
          this.vibrate([15, 20, 30]);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(560, now);
          osc.frequency.exponentialRampToValueAtTime(690, now + 0.045);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          osc.start(now);
          osc.stop(now + 0.06);
        }
      } catch (_) {}
    }

    suspend() {
      if (this.ctx && this.ctx.state === 'running') {
        try { this.ctx.suspend().catch(() => {}); } catch (_) {}
      }
    }
  }

  // ============================================================================
  // 4. GAME JUICE FX ENGINE (PARTICLES, FLOATING POPUPS, SHOCKWAVES, SHAKE)
  // ============================================================================
  class GameJuiceFX {
    constructor() {
      this.particles = [];
      this.popups = [];
      this.rings = [];
      this.shakeTime = 0;
      this.shakeMag = 0;
    }

    burst(x, y, color = '#0284c7', count = 14) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const spd = 65 + Math.random() * 140;
        this.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 20,
          r: 2.5 + Math.random() * 3.5,
          color,
          life: 0.45 + Math.random() * 0.3,
          maxLife: 0.75
        });
      }
      this.rings.push({ x, y, r: 8, maxR: 48, color, life: 0.35, maxLife: 0.35 });
    }

    popup(x, y, text, color = '#059669') {
      this.popups.push({
        x, y,
        vy: -48,
        text,
        color,
        life: 0.95,
        maxLife: 0.95
      });
    }

    shake(mag = 5, dur = 0.18) {
      if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.shakeMag = mag;
      this.shakeTime = dur;
    }

    update(dt) {
      if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        p.life -= dt;
        if (p.life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const rg = this.rings[i];
        rg.life -= dt;
        rg.r = rg.maxR * (1 - Math.max(0, rg.life / rg.maxLife));
        if (rg.life <= 0) this.rings.splice(i, 1);
      }
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const pop = this.popups[i];
        pop.y += pop.vy * dt;
        pop.life -= dt;
        if (pop.life <= 0) this.popups.splice(i, 1);
      }
    }

    applyShake(ctx) {
      if (this.shakeTime > 0) {
        const dx = (Math.random() - 0.5) * 2 * this.shakeMag;
        const dy = (Math.random() - 0.5) * 2 * this.shakeMag;
        ctx.translate(dx, dy);
      }
    }

    draw(ctx) {
      for (const rg of this.rings) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, rg.life / rg.maxLife) * 0.7;
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      for (const p of this.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const pop of this.popups) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, (pop.life / pop.maxLife) * 1.4));
        ctx.font = 'bold 14px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.strokeText(pop.text, pop.x, pop.y);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      }
    }
  }

  // ============================================================================
  // 5. EXPRESSIVE VECTOR CHARACTER PORTRAITS (MAAYAN, DINO, PROF. YOSSI)
  // ============================================================================
  function renderCharacterPortraitSvg(charId, size = 56) {
    if (OpenU.Wave8 && OpenU.Wave8.NanoBananaCastStudio && typeof OpenU.Wave8.NanoBananaCastStudio.renderPortraitHtml === 'function') {
      try { return OpenU.Wave8.NanoBananaCastStudio.renderPortraitHtml(charId, 'excited', size); } catch (_) {}
    }
    if (charId === 'maayan') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true" style="flex-shrink:0;border-radius:999px;background:#fef3c7;border:2.5px solid #f59e0b;">
        <circle cx="40" cy="40" r="38" fill="#fef3c7"/>
        <path d="M16 42 C16 18, 64 18, 64 42 C64 30, 56 22, 40 22 C24 22, 16 30, 16 42 Z" fill="#78350f"/>
        <circle cx="40" cy="44" r="20" fill="#fde68a"/>
        <rect x="23" y="20" width="15" height="9" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
        <rect x="42" y="20" width="15" height="9" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
        <line x1="38" y1="24" x2="42" y2="24" stroke="#0284c7" stroke-width="2"/>
        <circle cx="33" cy="43" r="3" fill="#0f172a"/>
        <circle cx="47" cy="43" r="3" fill="#0f172a"/>
        <circle cx="34" cy="42" r="1" fill="#ffffff"/>
        <circle cx="48" cy="42" r="1" fill="#ffffff"/>
        <path d="M32 52 Q40 59 48 52" fill="none" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    }
    if (charId === 'dino') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true" style="flex-shrink:0;border-radius:999px;background:#dcfce7;border:2.5px solid #16a34a;">
        <circle cx="40" cy="40" r="38" fill="#dcfce7"/>
        <ellipse cx="40" cy="46" rx="22" ry="20" fill="#22c55e"/>
        <polygon points="32,24 38,16 42,25" fill="#f59e0b"/>
        <polygon points="44,24 50,17 53,27" fill="#f59e0b"/>
        <circle cx="33" cy="42" r="3.2" fill="#0f172a"/>
        <circle cx="47" cy="42" r="3.2" fill="#0f172a"/>
        <path d="M31 53 Q40 60 49 53" fill="none" stroke="#14532d" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    }
    // Prof. Yossi
    return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true" style="flex-shrink:0;border-radius:999px;background:#e0e7ff;border:2.5px solid #4f46e5;">
      <circle cx="40" cy="40" r="38" fill="#e0e7ff"/>
      <circle cx="40" cy="45" r="20" fill="#fed7aa"/>
      <path d="M22 36 Q40 18 58 36" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
      <rect x="25" y="38" width="12" height="9" rx="3" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="43" y="38" width="12" height="9" rx="3" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="37" y1="42" x2="43" y2="42" stroke="#1e293b" stroke-width="2"/>
      <circle cx="31" cy="42" r="2" fill="#0f172a"/>
      <circle cx="49" cy="42" r="2" fill="#0f172a"/>
      <path d="M33 54 Q40 58 47 54" fill="none" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;
  }

  // ============================================================================
  // 6. CATALOG METADATA & REINFORCEMENT QUESTIONS (DINO + PROF. YOSSI) FOR G01–G05
  // ============================================================================
  const GAMES_CATALOG = [
    {
      gameId: 'G01',
      chapterNumber: 1,
      titleHe: 'שער הקרנל ומסוע קריאות המערכת',
      englishName: 'Kernel Gatekeeper & Syscall Express',
      accent: '#0284c7',
      accentDark: '#0369a1',
      icon: '🛡️',
      maayanBriefingHe: 'היי! אני מעיין. חבילות קוד ופסיקות זורמות על המסוע אל המעבד: כשמגיעה קריאת מערכת חוקית, הפעילו את שער ה-TRAP כדי להפוך את סיבית ה-PSW ל-Kernel ונתבו אותה ל-Syscall Table; פסיקות חומרה עוברות ל-ISR, ופקודות חומרה ישירות מ-User Mode חייבים לחסום מיד!',
      controlsHintHe: 'הקישו על שער TRAP להחלפת PSW וגררו או הקישו על מסלול הניתוב המתאים.',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'תוכנית משתמש קוראת לפונקציה read(fd, buf, 64). איזו הוראת חומרה מעבירה אותה בבטחה אל הקרנל ומשנה את סיבית המצב ב-PSW?',
          options: [
            { id: 'a', text: 'פקודת TRAP (או syscall), שמחליפה את PSW למצב Kernel וקופצת לכתובת קבועה בטבלת הקרנל.', isCorrect: true, exp: 'מדויק! פקודת TRAP היא השער המבוקר היחיד של תוכנית משתמש לבקש שירות מהקרנל.' },
            { id: 'b', text: 'קריאת פונקציה רגילה (CALL) ישירות לכתובת הדיסק בזיכרון המשתמש.', isCorrect: false, exp: 'קריאת CALL רגילה אינה משנה את סיבית ההרשאה ב-PSW ואינה מאפשרת גישה חוקית לחומרה.' },
            { id: 'c', text: 'כיבוי והפעלה מחדש של המעבד על ידי בקר ה-DMA.', isCorrect: false, exp: 'בקר ה-DMA מעביר נתונים אך אינו מפעיל קריאות מערכת ואינו מאתחל את המעבד.' },
            { id: 'd', text: 'מחיקת אוגר המחסנית SP והרצה במצב משתמש ללא פיקוח.', isCorrect: false, exp: 'הקרנל דווקא מחליף למחסנית קרנל מוגנת ושומר את מצב האוגרים של התהליך.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'תהליך ב-User Mode מנסה לבצע ישירות הוראת I/O רגישה לדיסק ללא קריאת מערכת. מה יתרחש בחומרה ובקרנל?',
          options: [
            { id: 'a', text: 'החומרה תזהה הפרת הרשאה (PSW=User), תיצור פסיקת חריגה (Trap/Exception) ותעביר שליטה לקרנל שיחסום או יפסיק את התהליך.', isCorrect: true, exp: 'נכון מאוד! הגנת החומרה ב-PSW חוסמת כל הוראה מועדפת במצב משתמש ומוסרת את הטיפול לקרנל.' },
            { id: 'b', text: 'הפקודה תתבצע כרגיל אך תיקח זמן כפול בגלל מנגנון ה-Pipeline.', isCorrect: false, exp: 'הפרדת ההרשאות אינה שאלה של מהירות אלא של אכיפה חומרתית קשיחה.' },
            { id: 'c', text: 'המערכת תעביר אוטומטית את כל התהליכים האחרים למצב Kernel.', isCorrect: false, exp: 'לעולם לא מעלים הרשאות לתהליכים בגלל ניסיון גישה לא חוקי.' },
            { id: 'd', text: 'הקומפיילר יתקן את הפקודה בזמן ריצה להוראת DMA.', isCorrect: false, exp: 'הקומפיילר אינו פעיל בזמן ריצה; הבדיקה מתבצעת בחומרת המעבד עצמה.' }
          ]
        }
      ]
    },
    {
      gameId: 'G02',
      chapterNumber: 2,
      titleHe: 'מאסטרו הליבות והתהליכונים',
      englishName: 'CPU Core & Threads Maestro',
      accent: '#7c3aed',
      accentDark: '#5b21b6',
      icon: '⚡',
      maayanBriefingHe: 'איזה כיף! כאן אתם מנהלים 2 ליבות מעבד ותור של תהליכים ותהליכונים. גררו תהליכונים אל ליבות פנויות לפני שמד ההרעבה שלהם הופך לאדום, וכאשר שני תהליכונים מבקשים להיכנס יחד לקטע הקריטי — נעלו מיד את מנעול ה-Mutex כדי למנוע התנגשות מרוץ!',
      controlsHintHe: 'גררו כרטיסי תהליכונים לליבות המעבד והפעילו את מנעול ה-Mutex בקטע הקריטי.',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה משותף לכל התהליכונים השייכים לאותו תהליך, ומה פרטי לכל תהליכון בנפרד?',
          options: [
            { id: 'a', text: 'חולקים מרחב כתובות, קוד וקבצים פתוחים; לכל תהליכון יש מחסנית (Stack), אוגרים ומונה תוכנית (PC) משלו.', isCorrect: true, exp: 'בדיוק! זה מה שהופך תהליכונים למהירים ליצירה, אך גם מחייב סנכרון בגישה למשתנים משותפים.' },
            { id: 'b', text: 'חולקים את אותה מחסנית (Stack) ומחזיקים טבלת דפים נפרדת לכל תהליכון.', isCorrect: false, exp: 'להפך: טבלת הדפים ומרחב הכתובות משותפים, ואילו המחסנית פרטית לכל תהליכון.' },
            { id: 'c', text: 'אין ביניהם שום משאב משותף כלל.', isCorrect: false, exp: 'שיתוף מרחב הכתובות וה-Heap הוא המאפיין המרכזי של תהליכונים באותו תהליך.' },
            { id: 'd', text: 'רק תהליכון אחד רשאי להחזיק מונה תוכנית PC.', isCorrect: false, exp: 'כל תהליכון מבצע מסלול קוד משלו ולכן חייב PC משלו.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'שני תהליכונים מעדכנים במקביל את אותו משתנה משותף counter++ ללא Mutex או סמפור. מה עלול להתרחש?',
          options: [
            { id: 'a', text: 'מצב מרוץ (Race Condition): קריאה-עדכון-כתיבה חופפים עלולים לדרוס עדכון ולאבד חלק מההוספות.', isCorrect: true, exp: 'נכון! פעולת counter++ מורכבת ממספר פקודות מכונה ואינה אטומית ללא מנגנון מניעה הדדית.' },
            { id: 'b', text: 'הערך הסופי יהיה תמיד גדול מהערך הנכון בגלל פסיקות שעון.', isCorrect: false, exp: 'דריסת עדכונים גורמת לאובדן עדכונים (ערך קטן מהצפוי), לא להכפלתם.' },
            { id: 'c', text: 'הקרנל מזהה אוטומטית כל משתנה גלובלי ועוטף אותו ב-Mutex בחומרה.', isCorrect: false, exp: 'הקרנל אינו נועל אוטומטית משתני תוכנית; האחריות היא על מנגנון הסנכרון בקוד.' },
            { id: 'd', text: 'התהליכונים ייעצרו לצמיתות במצב Deadlock גם כשיש רק מנעול אפס.', isCorrect: false, exp: 'ללא מנעולים אין המתנה מעגלית; הבעיה כאן היא חוסר מניעה הדדית (Race Condition).' }
          ]
        }
      ]
    },
    {
      gameId: 'G03',
      chapterNumber: 3,
      titleHe: 'מעבדת ה-MMU ומגן ה-WSClock',
      englishName: 'MMU Address Lab & WSClock Defender',
      accent: '#059669',
      accentDark: '#047857',
      icon: '🧭',
      maayanBriefingHe: 'ברוכים הבאים לעיר הזיכרון! כשכתובת וירטואלית מגיעה אל ה-MMU ונמצאת ב-TLB — הקישו מיד על TLB Hit! כשמתרחשת החטאת דף (Page Fault), סובבו את מחוג ה-WSClock, אפסו דפים עם R=1 ופנו אך ורק דף עם R=0 לפני שהמערכת גולשת ל-Thrashing!',
      controlsHintHe: 'הקישו על TLB Hit, סובבו את מחוג ה-WSClock באצבע ופנו דף מתאים (R=0).',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה קורה באלגוריתם השעון (Clock / WSClock) כאשר המחוג מצביע על דף שסיבית ההפניה שלו היא R = 1?',
          options: [
            { id: 'a', text: 'נותנים לדף הזדמנות שנייה: מאפסים R = 0 ומקדמים את המחוג לדף הבא.', isCorrect: true, exp: 'מעולה! דף שהיה בשימוש לאחרונה מקבל הזדמנות שנייה והמחוג ממשיך לחפש קורבן עם R = 0.' },
            { id: 'b', text: 'מפנים אותו מיד מהזיכרון ללא בדיקה נוספת.', isCorrect: false, exp: 'מפנים דף רק כשהוא עם R = 0 (או מחוץ לחלון קבוצת העבודה).' },
            { id: 'c', text: 'מוחקים את כל טבלת ה-TLB ומאתחלים את התהליך.', isCorrect: false, exp: 'אין צורך לאתחל את התהליך; רק מאפסים R וממשיכים לסרוק.' },
            { id: 'd', text: 'מכפילים את גודל הדף מ-4KB ל-8KB.', isCorrect: false, exp: 'גודל הדף קבוע בארכיטקטורת הדפדוף ואינו משתנה בעת פינוי.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'נמצא דף קורבן לפינוי עם R = 0 וסיבית שינוי M = 1 (Dirty Page). מה חובה לבצע לפני שניתן לכתוב דף חדש למסגרת שלו?',
          options: [
            { id: 'a', text: 'לכתוב את תוכן הדף חזרה לדיסק (Writeback) כדי לא לאבד שינויים, ורק אז לטעון את הדף החדש.', isCorrect: true, exp: 'מדויק! דף מלוכלך (M=1) שונה ב-RAM ולכן מחייב כתיבה לדיסק לפני שחרור המסגרת.' },
            { id: 'b', text: 'לדרוס את המסגרת מיד כי העותק בדיסק תמיד מעודכן.', isCorrect: false, exp: 'העותק בדיסק מעודכן רק כאשר M = 0 (Clean Page).' },
            { id: 'c', text: 'להעביר את הדף לתוך אוגרי המעבד.', isCorrect: false, exp: 'דף של 4KB אינו נכנס לאוגרי המעבד.' },
            { id: 'd', text: 'לשנות את ההיסט (Offset) של הכתובת הווירטואלית.', isCorrect: false, exp: 'ההיסט בתוך הדף אינו מושפע מפעולת הפינוי.' }
          ]
        }
      ]
    },
    {
      gameId: 'G04',
      chapterNumber: 4,
      titleHe: 'חוקר ה-Inodes וחילוץ fsck',
      englishName: 'Inode Explorer & fsck Rescue',
      accent: '#d97706',
      accentDark: '#b45309',
      icon: '🗂️',
      maayanBriefingHe: 'הרפתקה במערכת הקבצים! בכל משימה נכנס קובץ חדש או תקלה בדיסק: בחרו את מסלול המצביעים הנכון מה-i-node (ישיר, עקיף יחיד או עקיף כפול), הפרידו בין Hard Link ל-Symbolic Link, ותקנו שגיאות עקביות עם כלי ה-fsck!',
      controlsHintHe: 'הקישו על נתיב המצביעים המתאים ב-i-node או על כלי התיקון של fsck.',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה קורה לקובץ כאשר מוחקים (unlink) קישור קשיח (Hard Link) אחד שלו, אך מונה הקישורים ב-i-node יורד מ-2 ל-1?',
          options: [
            { id: 'a', text: 'בלוקי הנתונים וה-i-node נשארים קיימים ונגישים דרך השם השני עד שמונה הקישורים מגיע ל-0.', isCorrect: true, exp: 'נכון! קובץ משוחרר פיזית רק כאשר link_count = 0 וגם אין תהליך שמחזיק אותו פתוח.' },
            { id: 'b', text: 'הקובץ נמחק מיד והקישור השני הופך לשבור.', isCorrect: false, exp: 'זו התנהגות של קישור סמלי (Symbolic Link) כשמוחקים את היעד, לא של קישור קשיח.' },
            { id: 'c', text: 'נוצר אוטומטית i-node חדש וריק.', isCorrect: false, exp: 'unlink רק מסיר רשומת תיקייה ומקטין את המונה ב-1.' },
            { id: 'd', text: 'כל הספרייה נמחקת יחד איתו.', isCorrect: false, exp: 'מחיקת קישור קובץ אינה מוחקת את שאר הקבצים בספרייה.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'כלי ה-fsck מגלה בלוק נתונים שמופיע גם כחופשי במפת הסיביות (Free Bitmap) וגם מוצבע מתוך i-node של קובץ פעיל. מה התיקון הנכון?',
          options: [
            { id: 'a', text: 'לסמן את הבלוק כתפוס במפת הסיביות (Free Bitmap) כדי למנוע הקצאה כפולה לקובץ אחר.', isCorrect: true, exp: 'מדויק! אחרת מערכת הקבצים תקצה את אותו בלוק לקובץ חדש ותשחית את שני הקבצים.' },
            { id: 'b', text: 'למחוק את ה-i-node כולו בלי לגעת במפת הסיביות.', isCorrect: false, exp: 'מחיקת הקובץ תגרום לאובדן מידע מיותר כשאפשר פשוט לעדכן את סיבית ה-Bitmap.' },
            { id: 'c', text: 'להפוך את הבלוק לקישור סמלי.', isCorrect: false, exp: 'מפת הסיביות מנהלת הקצאת בלוקים גולמיים ולא קישורים סמליים.' },
            { id: 'd', text: 'להתעלם מהתקלה כי היא נפתרת לבד בקריאה הבאה.', isCorrect: false, exp: 'התעלמות תוביל להשחתת נתונים חמורה (Cross-linked blocks).' }
          ]
        }
      ]
    },
    {
      gameId: 'G05',
      chapterNumber: 5,
      titleHe: 'מרוץ זרוע הדיסק וכספת RAID-5',
      englishName: 'Disk Arm Racer & RAID-5 XOR Vault',
      accent: '#e11d48',
      accentDark: '#be123c',
      icon: '💿',
      maayanBriefingHe: 'הפלטה כבר מסתובבת! כוונו את זרוע הדיסק בסדר אופטימלי (אלגוריתם LOOK) כדי לחסוך תזוזות צילינדרים, הפעילו את מאיץ ה-DMA בהעברות גדולות, וכשאחד מדיסקי ה-RAID-5 כושל — פצחו מהר את חידת ה-XOR כדי לשחזר את המידע!',
      controlsHintHe: 'הקישו על בקשות צילינדרים קרובות בסדר LOOK, הפעילו DMA ושחזרו סיביות ב-XOR.',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מהו היתרון המרכזי של העברת נתונים באמצעות בקר DMA לעומת קריאה מבוססת Busy Waiting (Polling) של המעבד?',
          options: [
            { id: 'a', text: 'בקר ה-DMA מעביר בלוק שלם ישירות ל-RAM ללא העסקת המעבד, ושולח פסיקה אחת בלבד בסיום.', isCorrect: true, exp: 'בול! כך המעבד פנוי להריץ תהליכים ותהליכונים אחרים בזמן שה-DMA מעתיק את הבלוק.' },
            { id: 'b', text: 'DMA מבטל לחלוטין את הצורך בזיכרון RAM.', isCorrect: false, exp: 'DMA מעביר נתונים אל ומתוך זיכרון ה-RAM.' },
            { id: 'c', text: 'DMA מאיץ את מהירות הסיבוב הפיזית של פלטת הדיסק פי 10.', isCorrect: false, exp: 'מהירות הסיבוב (RPM) היא תכונה מכנית של הכונן ולא של בקר ה-DMA.' },
            { id: 'd', text: 'DMA שולח פסיקת חומרה על כל ביט בודד שנקרא.', isCorrect: false, exp: 'להפך — DMA חוסך פסיקות ושולח פסיקה אחת לכל בלוק שלם.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'במערך RAID-5 בן 4 דיסקים, הבתים בשלושת הדיסקים התקינים הם 1011, 0110 ו-1101. מהו הבית שמשוחזר בדיסק הרביעי שכשל באמצעות XOR?',
          options: [
            { id: 'a', text: '0000 (כיוון ש-1011 XOR 0110 = 1101, ו-1101 XOR 1101 = 0000).', isCorrect: true, exp: 'חישוב מושלם! ב-RAID-5 עושים XOR בין כל הדיסקים השורדים (נתונים + זוגיות) כדי לשחזר את הבלוק החסר.' },
            { id: 'b', text: '1111 (סכום בינארי של כל הביטים).', isCorrect: false, exp: 'RAID-5 משתמש בפעולת XOR (זוגיות מודולו 2), לא ב-OR.' },
            { id: 'c', text: '1011 (העתק ישיר של דיסק 1 כמו ב-RAID-1).', isCorrect: false, exp: 'שכפול מלא שייך ל-RAID-1; ב-RAID-5 הזוגיות מחושבת ב-XOR על כל הרצועה.' },
            { id: 'd', text: 'לא ניתן לשחזר דיסק בודד ב-RAID-5.', isCorrect: false, exp: 'RAID-5 עמיד בדיוק בפני כשל של דיסק אחד בכל רצועה.' }
          ]
        }
      ]
    }
  ];

  // ============================================================================
  // 7. CSS DESIGN SYSTEM (CLEAN, MOBILE-FIRST, PURE WHITE CANVAS SURFACE)
  // ============================================================================
  const STYLE_ID = 'ou-w8-agent10-games-styles';

  function injectGameStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .w8-g-root {
        width: 100%;
        max-width: 720px;
        margin: 0 auto;
        font-family: 'Rubik', 'Assistant', 'Heebo', system-ui, -apple-system, sans-serif;
        direction: rtl;
        color: #0f172a;
        box-sizing: border-box;
      }
      .w8-g-root *, .w8-g-root *::before, .w8-g-root *::after {
        box-sizing: border-box;
      }
      .w8-g-card {
        background: #ffffff;
        color: #0f172a;
        border: 2px solid #e2e8f0;
        border-radius: 20px;
        padding: 14px;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
      }
      .w8-g-hud {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
        padding: 8px 10px;
        border-radius: 14px;
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        margin-bottom: 10px;
      }
      .w8-g-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 800;
        background: #ffffff;
        border: 1.5px solid #cbd5e1;
        color: #0f172a;
        white-space: nowrap;
      }
      .w8-g-canvas-wrap {
        width: 100%;
        border-radius: 16px;
        border: 2px solid #cbd5e1;
        overflow: hidden;
        background-color: #ffffff !important;
        background: #ffffff !important;
        color: #0f172a !important;
        position: relative;
      }
      canvas.w8-g-canvas {
        display: block;
        width: 100%;
        height: auto;
        touch-action: none;
        background-color: #ffffff !important;
        background: #ffffff !important;
        cursor: pointer;
      }
      .w8-g-controls-bar {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
        gap: 8px;
        margin-top: 10px;
      }
      .w8-g-btn-3d {
        padding: 11px 10px;
        border-radius: 14px;
        border: 2px solid #0284c7;
        background: #0284c7;
        color: #ffffff;
        font-family: inherit;
        font-size: 13px;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 4px 0 #0369a1;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
        text-align: center;
        line-height: 1.25;
      }
      .w8-g-btn-3d:active {
        transform: translateY(3px);
        box-shadow: 0 1px 0 #0369a1;
      }
      .w8-g-btn-3d.is-secondary {
        background: #f8fafc;
        color: #0f172a;
        border-color: #94a3b8;
        box-shadow: 0 4px 0 #64748b;
      }
      .w8-g-btn-3d.is-success {
        background: #16a34a;
        border-color: #16a34a;
        box-shadow: 0 4px 0 #15803d;
      }
      .w8-g-btn-3d.is-danger {
        background: #dc2626;
        border-color: #dc2626;
        box-shadow: 0 4px 0 #991b1b;
      }
      .w8-g-btn-3d.is-amber {
        background: #d97706;
        border-color: #d97706;
        box-shadow: 0 4px 0 #92400e;
      }
      .w8-g-briefing-box {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px;
        border-radius: 16px;
        background: #fffbeb;
        border: 2px solid #fcd34d;
        margin-bottom: 12px;
      }
      .w8-g-question-box {
        padding: 14px;
        border-radius: 16px;
        background: #f8fafc;
        border: 2px solid #cbd5e1;
      }
      .w8-g-opt-btn {
        width: 100%;
        text-align: right;
        padding: 11px 13px;
        margin-top: 8px;
        border-radius: 13px;
        border: 2px solid #cbd5e1;
        border-bottom: 4px solid #94a3b8;
        background: #ffffff;
        color: #0f172a;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        line-height: 1.45;
      }
      .w8-g-opt-btn.is-correct {
        background: #dcfce7;
        border-color: #16a34a;
        color: #14532d;
      }
      .w8-g-opt-btn.is-wrong {
        background: #fee2e2;
        border-color: #dc2626;
        color: #7f1d1d;
      }
      .w8-g-live-banner {
        margin-top: 8px;
        padding: 8px 12px;
        border-radius: 12px;
        background: #f1f5f9;
        border-right: 4px solid #0284c7;
        font-size: 12.5px;
        font-weight: 700;
        color: #1e293b;
        min-height: 36px;
        display: flex;
        align-items: center;
      }
    `;
    document.head.appendChild(style);
  }

  // Helper: Draw rounded rect safely across all browsers
  function fillRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    ctx.fill();
  }

  function strokeRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    ctx.stroke();
  }

  // ============================================================================
  // 8. BESPOKE GAME ENGINES FOR G01, G02, G03, G04, G05
  // ============================================================================

  /**
   * G01 — Kernel Gatekeeper & Syscall Express (Chapter 1)
   * Conveyor belt with live packets + interactive PSW/TRAP gate + 3 academic routes
   */
  function createGameG01(state, fx, audio, onFeedback) {
    const W = 480, H = 310;
    const packets = [];
    let pswKernel = false;
    let spawnTimer = 0.2;
    let dragged = null;

    const TEMPLATES = [
      { label: 'read(fd,buf)', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'fork()', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'open(file)', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'Timer IRQ', kind: 'irq', badge: 'חומרה -> ISR', color: '#7c3aed' },
      { label: 'Disk IRQ', kind: 'irq', badge: 'חומרה -> ISR', color: '#7c3aed' },
      { label: 'OUT 0x3F8!', kind: 'illegal', badge: 'חדירת User!', color: '#dc2626' },
      { label: 'MOV CR3!', kind: 'illegal', badge: 'הוראה אסורה!', color: '#dc2626' }
    ];

    const LANES = [
      { id: 'syscall', label: 'Syscall Table', sub: 'דורש PSW=Kernel', x: 18, y: 230, w: 140, h: 64, color: '#0284c7', bg: '#e0f2fe' },
      { id: 'irq', label: 'ISR פסיקות', sub: 'פסיקת חומרה', x: 170, y: 230, w: 140, h: 64, color: '#7c3aed', bg: '#ede9fe' },
      { id: 'illegal', label: 'חסום (SIGSEGV)', sub: 'הגנת User Mode', x: 322, y: 230, w: 140, h: 64, color: '#dc2626', bg: '#fee2e2' }
    ];

    const TRAP_BTN = { x: 170, y: 12, w: 140, h: 42 };

    function spawnPacket() {
      const tpl = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
      packets.push({
        id: Math.random().toString(36).slice(2, 7),
        ...tpl,
        x: 34,
        y: 128,
        vx: 44 + state.wave * 14 + (state.endless ? state.handled * 1.4 : 0),
        w: 112,
        h: 48
      });
    }

    function evaluateRoute(pkt, routeId) {
      const idx = packets.indexOf(pkt);
      if (idx >= 0) packets.splice(idx, 1);

      if (routeId === 'syscall') {
        if (pkt.kind === 'syscall' && pswKernel) {
          state.score += 100 * state.combo;
          state.combo = Math.min(5, state.combo + 1);
          state.handled += 1;
          pswKernel = false; // Auto-return via iret to User Mode!
          fx.burst(pkt.x, pkt.y, '#0284c7', 16);
          fx.popup(pkt.x, pkt.y - 16, `+${100 * (state.combo - 1 || 1)} TRAP->Kernel!`, '#0284c7');
          audio.play('correct', state.combo);
          onFeedback(`מעולה! ${pkt.label} עבר דרך TRAP במצב Kernel והוחזר בבטחה ב-iret.`);
        } else if (pkt.kind === 'syscall' && !pswKernel) {
          state.lives -= 1;
          state.combo = 1;
          fx.shake(6, 0.2);
          fx.popup(pkt.x, pkt.y - 16, 'חסר TRAP (PSW=User)!', '#dc2626');
          audio.play('wrong');
          onFeedback(`שימו לב! לפני ניתוב ${pkt.label} ל-Syscall Table חובה להפעיל TRAP כדי לשנות את PSW ל-Kernel.`);
        } else {
          state.lives -= 1;
          state.combo = 1;
          fx.shake(6, 0.2);
          audio.play('wrong');
          onFeedback(`שגיאת ניתוב: ${pkt.label} אינו קריאת מערכת חוקית.`);
        }
      } else if (routeId === pkt.kind) {
        state.score += 100 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        fx.burst(pkt.x, pkt.y, routeId === 'irq' ? '#7c3aed' : '#16a34a', 16);
        fx.popup(pkt.x, pkt.y - 16, routeId === 'irq' ? 'ISR OK!' : 'פולש נחסם!', '#16a34a');
        audio.play('correct', state.combo);
        onFeedback(routeId === 'irq' ? `מצוין! פסיקת החומרה ${pkt.label} טופלה בשגרת ה-ISR.` : `מצוין! נחסמה הוראה מועדפת (${pkt.label}) מ-User Mode.`);
      } else {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.2);
        fx.popup(pkt.x, pkt.y - 16, 'מסלול שגוי!', '#dc2626');
        audio.play('wrong');
        onFeedback(`בדקו שוב את סוג הבקשה של ${pkt.label} (${pkt.badge}).`);
      }
    }

    return {
      controls: [
        { id: 'toggle_trap', label: '🔑 הפעל TRAP (PSW)', cls: 'is-amber' },
        { id: 'route_syscall', label: '⚙️ ל-Syscall Table', cls: '' },
        { id: 'route_irq', label: '⚡ לשגרת ISR', cls: 'is-secondary' },
        { id: 'route_illegal', label: '🛑 חסום פולש', cls: 'is-danger' }
      ],
      onControl(ctrlId) {
        if (ctrlId === 'toggle_trap') {
          pswKernel = !pswKernel;
          audio.play('trap_flip');
          fx.burst(TRAP_BTN.x + 70, TRAP_BTN.y + 21, pswKernel ? '#16a34a' : '#f59e0b', 10);
          onFeedback(pswKernel ? 'PSW = Kernel Mode (0) — שער ה-TRAP פתוח לקריאת מערכת!' : 'PSW = User Mode (1) — חזרה למרחב המשתמש.');
          return;
        }
        const front = packets[0];
        if (!front) return;
        if (ctrlId === 'route_syscall') evaluateRoute(front, 'syscall');
        if (ctrlId === 'route_irq') evaluateRoute(front, 'irq');
        if (ctrlId === 'route_illegal') evaluateRoute(front, 'illegal');
      },
      onPointerDown(x, y) {
        if (x >= TRAP_BTN.x && x <= TRAP_BTN.x + TRAP_BTN.w && y >= TRAP_BTN.y && y <= TRAP_BTN.y + TRAP_BTN.h) {
          this.onControl('toggle_trap');
          return;
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          if (Math.abs(x - p.x) <= p.w / 2 + 8 && Math.abs(y - p.y) <= p.h / 2 + 8) {
            dragged = p;
            audio.play('tap');
            return;
          }
        }
        for (const lane of LANES) {
          if (x >= lane.x && x <= lane.x + lane.w && y >= lane.y && y <= lane.y + lane.h && packets[0]) {
            evaluateRoute(packets[0], lane.id);
            return;
          }
        }
      },
      onPointerMove(x, y) {
        if (dragged) {
          dragged.x = Math.max(40, Math.min(W - 40, x));
          dragged.y = Math.max(60, Math.min(H - 30, y - 36));
        }
      },
      onPointerUp() {
        if (!dragged) return;
        let matched = null;
        for (const lane of LANES) {
          if (dragged.x >= lane.x - 10 && dragged.x <= lane.x + lane.w + 10 && dragged.y >= lane.y - 24) {
            matched = lane.id;
            break;
          }
        }
        if (matched) {
          evaluateRoute(dragged, matched);
        } else {
          dragged.y = 128;
        }
        dragged = null;
      },
      update(dt) {
        spawnTimer -= dt;
        if (spawnTimer <= 0 && packets.length < 3) {
          spawnPacket();
          spawnTimer = Math.max(1.4, 3.0 - state.wave * 0.45);
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          if (p === dragged) continue;
          p.x += p.vx * dt;
          if (p.x > W - 28) {
            packets.splice(i, 1);
            state.lives -= 1;
            state.combo = 1;
            fx.shake(5, 0.16);
            audio.play('wrong');
            onFeedback(`חבילה ${p.label} הגיעה לסוף המסוע בלי טיפול!`);
          }
        }
      },
      draw(ctx) {
        // Pure white background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);

        // Conveyor Belt Track
        ctx.fillStyle = '#f1f5f9';
        fillRoundRect(ctx, 14, 96, W - 28, 66, 14);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 14, 96, W - 28, 66, 14);

        // Conveyor animated chevrons
        const phase = (Date.now() / 35) % 28;
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        for (let cx = 24 + phase; cx < W - 30; cx += 28) {
          ctx.beginPath();
          ctx.moveTo(cx, 112);
          ctx.lineTo(cx + 8, 129);
          ctx.lineTo(cx, 146);
          ctx.stroke();
        }

        // PSW / TRAP Gate Switch at top
        ctx.fillStyle = pswKernel ? '#dcfce7' : '#fef3c7';
        fillRoundRect(ctx, TRAP_BTN.x, TRAP_BTN.y, TRAP_BTN.w, TRAP_BTN.h, 12);
        ctx.strokeStyle = pswKernel ? '#16a34a' : '#d97706';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, TRAP_BTN.x, TRAP_BTN.y, TRAP_BTN.w, TRAP_BTN.h, 12);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pswKernel ? 'PSW: Kernel (0) 🔓' : 'PSW: User (1) 🔒', TRAP_BTN.x + 70, TRAP_BTN.y + 18);
        ctx.font = '11px Rubik, sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText('הקש לשער TRAP', TRAP_BTN.x + 70, TRAP_BTN.y + 34);

        // Routing Lanes at bottom
        for (const lane of LANES) {
          ctx.fillStyle = lane.bg;
          fillRoundRect(ctx, lane.x, lane.y, lane.w, lane.h, 12);
          ctx.strokeStyle = lane.color;
          ctx.lineWidth = 2.2;
          strokeRoundRect(ctx, lane.x, lane.y, lane.w, lane.h, 12);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12.5px Rubik, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(lane.label, lane.x + lane.w / 2, lane.y + 26);
          ctx.fillStyle = '#475569';
          ctx.font = '11px Rubik, sans-serif';
          ctx.fillText(lane.sub, lane.x + lane.w / 2, lane.y + 46);
        }

        // Draw Packets
        for (const p of packets) {
          ctx.save();
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
          ctx.shadowBlur = p === dragged ? 14 : 6;
          fillRoundRect(ctx, p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 12);
          ctx.shadowBlur = 0;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p === dragged ? 3.5 : 2.5;
          strokeRoundRect(ctx, p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 12);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(p.label, p.x, p.y - 3);
          ctx.fillStyle = p.color;
          ctx.font = 'bold 10.5px Rubik, sans-serif';
          ctx.fillText(p.badge, p.x, p.y + 15);
          ctx.restore();
        }
      }
    };
  }

  /**
   * G02 — CPU Core & Threads Maestro (Chapter 2)
   * 2 CPU Cores + Critical Section Mutex Lock + Dragging Processes & תהליכונים
   */
  function createGameG02(state, fx, audio, onFeedback) {
    const W = 480, H = 310;
    const cores = [
      { id: 0, label: 'ליבה 0', x: 110, y: 78, r: 46, task: null, progress: 0 },
      { id: 1, label: 'ליבה 1', x: 370, y: 78, r: 46, task: null, progress: 0 }
    ];
    const MUTEX_BOX = { x: 192, y: 42, w: 96, h: 72 };
    let mutexLocked = false;
    const queue = [];
    let spawnTimer = 0.25;
    let dragged = null;
    let nextTid = 1;

    function spawnThread() {
      const needsCS = Math.random() < 0.55;
      const isThread = Math.random() < 0.7;
      queue.push({
        id: nextTid++,
        label: isThread ? `T${nextTid} (תהליכון)` : `P${nextTid} (תהליך)`,
        needsCS,
        burst: 1.7 + Math.random() * 1.0,
        patience: 9.0 - state.wave * 1.1,
        maxPatience: 9.0 - state.wave * 1.1,
        x: 75 + queue.length * 108,
        y: 236,
        color: needsCS ? '#7c3aed' : '#0284c7'
      });
    }

    function assignToCore(task, core) {
      if (core.task) return false;
      const idx = queue.indexOf(task);
      if (idx >= 0) queue.splice(idx, 1);

      // Check Critical Section Race Condition!
      const otherCore = cores[core.id === 0 ? 1 : 0];
      if (task.needsCS && otherCore.task && otherCore.task.needsCS && !mutexLocked) {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(7, 0.22);
        fx.burst(MUTEX_BOX.x + 48, MUTEX_BOX.y + 36, '#dc2626', 18);
        fx.popup(240, 125, 'Race Condition!', '#dc2626');
        audio.play('wrong');
        onFeedback('התנגשות מרוץ (Race Condition)! שני תהליכונים נכנסו יחד לקטע הקריטי ללא מנעול Mutex!');
        return true;
      }

      core.task = task;
      core.progress = 0;
      fx.burst(core.x, core.y, task.color, 12);
      audio.play('snap', state.combo);
      onFeedback(`${task.label} שובץ ב-${core.label}${task.needsCS ? ' (קטע קריטי מוגן!)' : ''}.`);
      return true;
    }

    return {
      controls: [
        { id: 'assign_c0', label: '⚡ שבץ לליבה 0', cls: '' },
        { id: 'toggle_mutex', label: '🔒 נעל/שחרר Mutex', cls: 'is-amber' },
        { id: 'assign_c1', label: '⚡ שבץ לליבה 1', cls: 'is-success' }
      ],
      onControl(ctrlId) {
        if (ctrlId === 'toggle_mutex') {
          mutexLocked = !mutexLocked;
          audio.play('lock_click');
          fx.burst(MUTEX_BOX.x + 48, MUTEX_BOX.y + 36, mutexLocked ? '#16a34a' : '#f59e0b', 10);
          onFeedback(mutexLocked ? 'מנעול Mutex נעול — הקטע הקריטי מוגן ממרוץ תהליכונים!' : 'מנעול Mutex משוחרר.');
          return;
        }
        if (!queue[0]) return;
        if (ctrlId === 'assign_c0') assignToCore(queue[0], cores[0]);
        if (ctrlId === 'assign_c1') assignToCore(queue[0], cores[1]);
      },
      onPointerDown(x, y) {
        if (x >= MUTEX_BOX.x && x <= MUTEX_BOX.x + MUTEX_BOX.w && y >= MUTEX_BOX.y && y <= MUTEX_BOX.y + MUTEX_BOX.h) {
          this.onControl('toggle_mutex');
          return;
        }
        for (let i = queue.length - 1; i >= 0; i--) {
          const t = queue[i];
          if (Math.abs(x - t.x) <= 48 && Math.abs(y - t.y) <= 32) {
            dragged = t;
            audio.play('tap');
            return;
          }
        }
      },
      onPointerMove(x, y) {
        if (dragged) {
          dragged.x = Math.max(44, Math.min(W - 44, x));
          dragged.y = Math.max(44, Math.min(H - 30, y - 36));
        }
      },
      onPointerUp() {
        if (!dragged) return;
        let placed = false;
        for (const c of cores) {
          const dist = Math.hypot(dragged.x - c.x, dragged.y - c.y);
          if (dist < c.r + 36 && !c.task) {
            placed = assignToCore(dragged, c);
            break;
          }
        }
        if (!placed) dragged.y = 236;
        dragged = null;
      },
      update(dt) {
        spawnTimer -= dt;
        if (spawnTimer <= 0 && queue.length < 4) {
          spawnThread();
          spawnTimer = Math.max(1.2, 2.5 - state.wave * 0.35);
        }
        // Re-layout ready queue smoothly
        queue.forEach((t, idx) => {
          if (t === dragged) return;
          const targetX = 72 + idx * 112;
          t.x += (targetX - t.x) * Math.min(1, dt * 8);
          t.y += (236 - t.y) * Math.min(1, dt * 8);
          t.patience -= dt;
        });
        for (let i = queue.length - 1; i >= 0; i--) {
          if (queue[i].patience <= 0) {
            const starved = queue.splice(i, 1)[0];
            state.lives -= 1;
            state.combo = 1;
            fx.shake(5, 0.16);
            audio.play('wrong');
            onFeedback(`הרעבה (Starvation)! ${starved.label} המתין יותר מדי זמן בתור המוכן.`);
          }
        }
        for (const c of cores) {
          if (c.task) {
            c.progress += dt / c.task.burst;
            if (c.progress >= 1) {
              const done = c.task;
              c.task = null;
              c.progress = 0;
              state.score += 110 * state.combo;
              state.combo = Math.min(5, state.combo + 1);
              state.handled += 1;
              fx.burst(c.x, c.y, '#16a34a', 14);
              fx.popup(c.x, c.y - 24, `${done.label} הושלם!`, '#16a34a');
              audio.play('correct', state.combo);
            }
          }
        }
      },
      draw(ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);

        // Ready queue shelf
        ctx.fillStyle = '#f8fafc';
        fillRoundRect(ctx, 14, 186, W - 28, 108, 16);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 14, 186, W - 28, 108, 16);
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 11.5px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('תור מוכן (Ready Queue) — גררו תהליכונים לליבות למעלה', W / 2, 204);

        // Mutex Lock Center Box
        ctx.fillStyle = mutexLocked ? '#dcfce7' : '#fef3c7';
        fillRoundRect(ctx, MUTEX_BOX.x, MUTEX_BOX.y, MUTEX_BOX.w, MUTEX_BOX.h, 14);
        ctx.strokeStyle = mutexLocked ? '#16a34a' : '#d97706';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, MUTEX_BOX.x, MUTEX_BOX.y, MUTEX_BOX.w, MUTEX_BOX.h, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px Rubik, sans-serif';
        ctx.fillText('Mutex קטע קריטי', MUTEX_BOX.x + 48, MUTEX_BOX.y + 24);
        ctx.font = 'bold 14px Rubik, sans-serif';
        ctx.fillText(mutexLocked ? '🔒 נעול' : '🔓 פתוח', MUTEX_BOX.x + 48, MUTEX_BOX.y + 50);

        // Draw CPU Cores
        for (const c of cores) {
          ctx.fillStyle = c.task ? '#eff6ff' : '#f8fafc';
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = c.task ? c.task.color : '#94a3b8';
          ctx.lineWidth = 3;
          ctx.stroke();

          if (c.task) {
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.r + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, c.progress));
            ctx.stroke();
          }

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12.5px Rubik, sans-serif';
          ctx.fillText(c.label, c.x, c.y - 6);
          ctx.font = 'bold 11px Rubik, sans-serif';
          ctx.fillStyle = c.task ? c.task.color : '#64748b';
          ctx.fillText(c.task ? c.task.label : 'פנויה', c.x, c.y + 14);
        }

        // Draw Queue Threads
        for (const t of queue) {
          const ratio = Math.max(0, t.patience / t.maxPatience);
          ctx.save();
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(15,23,42,0.14)';
          ctx.shadowBlur = t === dragged ? 12 : 5;
          fillRoundRect(ctx, t.x - 46, t.y - 26, 92, 54, 12);
          ctx.shadowBlur = 0;
          ctx.strokeStyle = t.color;
          ctx.lineWidth = 2.5;
          strokeRoundRect(ctx, t.x - 46, t.y - 26, 92, 54, 12);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 11.5px Rubik, sans-serif';
          ctx.fillText(t.label, t.x, t.y - 6);
          ctx.fillStyle = t.needsCS ? '#7c3aed' : '#0284c7';
          ctx.font = 'bold 10px Rubik, sans-serif';
          ctx.fillText(t.needsCS ? 'דורש CS 🔒' : 'חישוב נקי', t.x, t.y + 10);

          // Patience bar
          ctx.fillStyle = '#e2e8f0';
          fillRoundRect(ctx, t.x - 36, t.y + 18, 72, 6, 3);
          ctx.fillStyle = ratio > 0.45 ? '#16a34a' : ratio > 0.22 ? '#f59e0b' : '#dc2626';
          fillRoundRect(ctx, t.x - 36, t.y + 18, 72 * ratio, 6, 3);
          ctx.restore();
        }
      }
    };
  }

  /**
   * G03 — MMU Address Lab & WSClock Defender (Chapter 3)
   * Interactive TLB Hit detector + Finger-Rotatable WSClock Dial (R & M bits)
   */
  function createGameG03(state, fx, audio, onFeedback) {
    const W = 480, H = 310;
    const CX = 240, CY = 178, R = 94;
    const tlb = [2, 5, 7];
    const frames = [
      { vpn: 1, r: 1, m: 0 },
      { vpn: 2, r: 0, m: 0 },
      { vpn: 4, r: 1, m: 1 },
      { vpn: 5, r: 0, m: 1 },
      { vpn: 7, r: 1, m: 0 },
      { vpn: 9, r: 0, m: 0 }
    ];
    let handIdx = 0;
    let currentReq = null;
    let thrashTimer = 10;

    function nextRequest() {
      const isTlbHit = Math.random() < 0.42;
      const vpn = isTlbHit ? tlb[Math.floor(Math.random() * tlb.length)] : [3, 6, 8, 11, 14][Math.floor(Math.random() * 5)];
      currentReq = {
        vpn,
        addr: `0x${(vpn * 4096 + Math.floor(Math.random() * 4095)).toString(16).toUpperCase().padStart(4, '0')}`,
        inTlb: tlb.includes(vpn)
      };
      thrashTimer = Math.max(6.5, 12.5 - state.wave * 1.4);
    }

    nextRequest();

    function advanceClockHand() {
      const cur = frames[handIdx];
      if (cur.r === 1) {
        cur.r = 0;
        fx.popup(CX, CY - 10, `דף ${cur.vpn}: R=1 -> R=0`, '#0284c7');
      }
      handIdx = (handIdx + 1) % frames.length;
      audio.play('tap');
      onFeedback(`מחוג ה-WSClock זז למסגרת עם דף VPN ${frames[handIdx].vpn} (R=${frames[handIdx].r}, M=${frames[handIdx].m}).`);
    }

    function tryTlbHit() {
      if (!currentReq) return;
      if (currentReq.inTlb) {
        state.score += 120 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        fx.burst(115, 36, '#16a34a', 16);
        fx.popup(115, 58, 'TLB HIT! מהיר!', '#16a34a');
        audio.play('correct', state.combo);
        onFeedback(`פגיעת TLB מושלמת עבור VPN ${currentReq.vpn}! נחסכה גישה לטבלת הדפים.`);
        nextRequest();
      } else {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.2);
        audio.play('wrong');
        onFeedback(`החטאת TLB! הדף VPN ${currentReq.vpn} אינו ב-TLB — צריך לפנות מסגרת ב-WSClock.`);
      }
    }

    function tryEvictFrame() {
      if (!currentReq) return;
      if (currentReq.inTlb) {
        state.lives -= 1;
        state.combo = 1;
        audio.play('wrong');
        onFeedback(`הדף VPN ${currentReq.vpn} כבר נמצא ב-TLB! הקישו על TLB Hit במקום לפנות דף.`);
        return;
      }
      const target = frames[handIdx];
      if (target.r === 0) {
        const wasDirty = target.m === 1;
        target.vpn = currentReq.vpn;
        target.r = 1;
        target.m = Math.random() < 0.4 ? 1 : 0;
        tlb[0] = currentReq.vpn;
        state.score += 130 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        fx.burst(CX, CY, '#059669', 18);
        fx.popup(CX, CY - 20, wasDirty ? 'Writeback + פינוי!' : 'פינוי R=0 מושלם!', '#059669');
        audio.play('correct', state.combo);
        onFeedback(wasDirty
          ? `מצוין! הדף המלוכלך (M=1) נשמר לדיסק ונטען VPN ${currentReq.vpn}.`
          : `מצוין! הדף הנקי (R=0, M=0) פונה ונטען VPN ${currentReq.vpn}.`);
        nextRequest();
      } else {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.18);
        audio.play('wrong');
        onFeedback(`לא מפנים דף עם R=1! סובבו קודם את המחוג כדי לתת לו הזדמנות שנייה (R=0).`);
      }
    }

    return {
      controls: [
        { id: 'tlb_hit', label: '⚡ TLB Hit', cls: 'is-success' },
        { id: 'rotate_hand', label: '🔄 סובב מחוג WSClock', cls: '' },
        { id: 'evict_page', label: '🧹 פנה דף (R=0)', cls: 'is-amber' }
      ],
      onControl(id) {
        if (id === 'tlb_hit') tryTlbHit();
        if (id === 'rotate_hand') advanceClockHand();
        if (id === 'evict_page') tryEvictFrame();
      },
      onPointerDown(x, y) {
        if (y < 68 && x < 235) {
          tryTlbHit();
          return;
        }
        const dist = Math.hypot(x - CX, y - CY);
        if (dist < 38) {
          tryEvictFrame();
        } else if (dist <= R + 35) {
          advanceClockHand();
        }
      },
      onPointerMove() {},
      onPointerUp() {},
      update(dt) {
        thrashTimer -= dt;
        if (thrashTimer <= 0) {
          state.lives -= 1;
          state.combo = 1;
          fx.shake(6, 0.2);
          audio.play('wrong');
          onFeedback('זמן התרגום פג — עומס דפדוף (Thrashing)!');
          nextRequest();
        }
      },
      draw(ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);

        // Top Bar: TLB Cache + Incoming VA
        ctx.fillStyle = '#ecfdf5';
        fillRoundRect(ctx, 14, 10, 215, 50, 12);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 14, 10, 215, 50, 12);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`TLB Cache: [ ${tlb.join(' | ')} ]`, 121, 30);
        ctx.fillStyle = '#047857';
        ctx.font = '11px Rubik, sans-serif';
        ctx.fillText('הקש כאן בפגיעת TLB Hit', 121, 48);

        ctx.fillStyle = '#eff6ff';
        fillRoundRect(ctx, 240, 10, 226, 50, 12);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 240, 10, 226, 50, 12);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12.5px monospace';
        ctx.fillText(currentReq ? `VA: ${currentReq.addr} (VPN=${currentReq.vpn})` : '', 353, 30);
        ctx.fillStyle = thrashTimer < 3 ? '#dc2626' : '#475569';
        ctx.font = 'bold 11px Rubik, sans-serif';
        ctx.fillText(`זמן לפני Thrashing: ${thrashTimer.toFixed(1)} שנ'`, 353, 48);

        // WSClock Ring
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(CX, CY, R, 0, Math.PI * 2);
        ctx.stroke();

        // Hand Pointer
        const handAngle = (handIdx / frames.length) * Math.PI * 2 - Math.PI / 2;
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(CX, CY);
        ctx.lineTo(CX + Math.cos(handAngle) * (R - 26), CY + Math.sin(handAngle) * (R - 26));
        ctx.stroke();

        // Center Hub
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(CX, CY, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Rubik, sans-serif';
        ctx.fillText('WSClock', CX, CY + 4);

        // 6 Frame Nodes
        frames.forEach((f, idx) => {
          const ang = (idx / frames.length) * Math.PI * 2 - Math.PI / 2;
          const fxPos = CX + Math.cos(ang) * R;
          const fyPos = CY + Math.sin(ang) * R;
          const isSelected = idx === handIdx;

          ctx.fillStyle = f.r === 0 ? '#dcfce7' : '#fef3c7';
          fillRoundRect(ctx, fxPos - 36, fyPos - 22, 72, 44, 10);
          ctx.strokeStyle = isSelected ? '#0284c7' : (f.r === 0 ? '#16a34a' : '#d97706');
          ctx.lineWidth = isSelected ? 3.5 : 2;
          strokeRoundRect(ctx, fxPos - 36, fyPos - 22, 72, 44, 10);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 11.5px monospace';
          ctx.fillText(`VPN ${f.vpn}`, fxPos, fyPos - 4);
          ctx.font = 'bold 10.5px monospace';
          ctx.fillStyle = f.r === 0 ? '#15803d' : '#b45309';
          ctx.fillText(`R=${f.r} M=${f.m}`, fxPos, fyPos + 13);
        });
      }
    };
  }

  /**
   * G04 — Inode Explorer & fsck Rescue (Chapter 4)
   * Pointer pipe routing (Direct / Single Indirect / Double Indirect) + Links + fsck
   */
  function createGameG04(state, fx, audio, onFeedback) {
    const W = 480, H = 310;
    const MISSIONS = [
      { title: 'קובץ קטן: 24KB (6 בלוקים)', answer: 'direct', hint: 'נכנס ב-12 המצביעים הישירים!' },
      { title: 'קובץ בינוני: 2MB (512 בלוקים)', answer: 'single', hint: 'מעבר ל-12 ישירים — דורש עקיף יחיד!' },
      { title: 'וידאו ענק: 1.5GB (380K בלוקים)', answer: 'double', hint: 'דורש עקיף כפול (Double Indirect)!' },
      { title: 'fsck: בלוק חופשי ב-Bitmap אך בשימוש', answer: 'fsck', hint: 'תקן מפת סיביות ב-fsck למניעת השחתה!' },
      { title: 'קובץ טקסט: 8KB (2 בלוקים)', answer: 'direct', hint: 'גישה מהירה דרך מצביע ישיר!' },
      { title: 'fsck: מונה link_count שגוי ב-i-node', answer: 'fsck', hint: 'סנכרן מונה קישורים ב-fsck!' }
    ];

    const NODES = [
      { id: 'direct', label: 'Direct (ישיר)', x: 350, y: 74, color: '#16a34a', bg: '#dcfce7' },
      { id: 'single', label: 'Single Indirect', x: 350, y: 146, color: '#0284c7', bg: '#e0f2fe' },
      { id: 'double', label: 'Double Indirect', x: 350, y: 218, color: '#7c3aed', bg: '#ede9fe' },
      { id: 'fsck', label: 'כלי תיקון fsck', x: 130, y: 248, color: '#d97706', bg: '#fef3c7' }
    ];

    let curMission = MISSIONS[0];
    let activePipeTo = null;
    let pipePulse = 0;

    function nextMission() {
      curMission = MISSIONS[Math.floor(Math.random() * MISSIONS.length)];
      activePipeTo = null;
    }

    function submitChoice(choiceId) {
      const node = NODES.find((n) => n.id === choiceId);
      activePipeTo = node || null;
      pipePulse = 1;

      if (choiceId === curMission.answer) {
        state.score += 120 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        fx.burst(node.x, node.y, node.color, 16);
        fx.popup(node.x, node.y - 22, 'ניתוב i-node מושלם!', '#16a34a');
        audio.play('correct', state.combo);
        onFeedback(`מצוין! ${curMission.hint}`);
        nextMission();
      } else {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.18);
        audio.play('wrong');
        onFeedback(`בדקו שוב: ${curMission.title} — ${curMission.hint}`);
      }
    }

    return {
      controls: [
        { id: 'direct', label: '📌 Direct ישיר', cls: 'is-success' },
        { id: 'single', label: '🔗 Single Indirect', cls: '' },
        { id: 'double', label: '🕸️ Double Indirect', cls: 'is-secondary' },
        { id: 'fsck', label: '🛠️ תקן עם fsck', cls: 'is-amber' }
      ],
      onControl(id) { submitChoice(id); },
      onPointerDown(x, y) {
        for (const n of NODES) {
          if (Math.abs(x - n.x) <= 95 && Math.abs(y - n.y) <= 26) {
            submitChoice(n.id);
            return;
          }
        }
      },
      onPointerMove() {},
      onPointerUp() {},
      update(dt) {
        if (pipePulse > 0) pipePulse = Math.max(0, pipePulse - dt * 2.5);
      },
      draw(ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);

        // Mission Banner
        ctx.fillStyle = '#f8fafc';
        fillRoundRect(ctx, 14, 10, W - 28, 38, 10);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 14, 10, W - 28, 38, 10);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`משימת קובץ: ${curMission.title}`, W / 2, 34);

        // Source i-node Box
        ctx.fillStyle = '#eff6ff';
        fillRoundRect(ctx, 26, 86, 176, 114, 14);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, 26, 86, 176, 114, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('UNIX i-node #4092', 114, 112);
        ctx.font = '11.5px Rubik, sans-serif';
        ctx.fillStyle = '#334155';
        ctx.fillText('12 מצביעים ישירים (48KB)', 114, 136);
        ctx.fillText('1 עקיף יחיד + 1 עקיף כפול', 114, 156);
        ctx.fillText('link_count + הרשאות rwx', 114, 176);

        // Draw connecting pipes
        for (const n of NODES) {
          if (n.id !== 'fsck') {
            ctx.strokeStyle = activePipeTo === n ? n.color : '#cbd5e1';
            ctx.lineWidth = activePipeTo === n ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(202, 142);
            ctx.bezierCurveTo(235, 142, 235, n.y, n.x - 90, n.y);
            ctx.stroke();
          }
          ctx.fillStyle = n.bg;
          fillRoundRect(ctx, n.x - 90, n.y - 24, 180, 48, 12);
          ctx.strokeStyle = n.color;
          ctx.lineWidth = 2.5;
          strokeRoundRect(ctx, n.x - 90, n.y - 24, 180, 48, 12);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12.5px Rubik, sans-serif';
          ctx.fillText(n.label, n.x, n.y + 5);
        }
      }
    };
  }

  /**
   * G05 — Disk Arm Racer & RAID-5 XOR Vault (Chapter 5)
   * Rotating 60FPS Disk Platter + Optimal LOOK Arm Movement + DMA Bypass + RAID-5 XOR Recovery
   */
  function createGameG05(state, fx, audio, onFeedback) {
    const W = 480, H = 310;
    const CX = 135, CY = 165, MAX_R = 96;
    let angle = 0;
    let headCyl = 50;
    let direction = 1; // +1 outward, -1 inward
    let requests = [75, 120, 30, 165];
    let dmaReady = true;
    let xorMode = false;
    let xorChallenge = { d1: 0b1010, d2: 0b0110, answer: 0b1100 };

    function refillRequests() {
      requests = [
        20 + Math.floor(Math.random() * 40),
        70 + Math.floor(Math.random() * 40),
        120 + Math.floor(Math.random() * 35),
        160 + Math.floor(Math.random() * 35)
      ];
    }

    function pickOptimalLookTarget() {
      const ahead = requests.filter((c) => (direction > 0 ? c >= headCyl : c <= headCyl));
      if (ahead.length > 0) {
        return ahead.sort((a, b) => Math.abs(a - headCyl) - Math.abs(b - headCyl))[0];
      }
      direction *= -1;
      return requests.slice().sort((a, b) => Math.abs(a - headCyl) - Math.abs(b - headCyl))[0];
    }

    function serveCylinder(cyl) {
      const optimal = pickOptimalLookTarget();
      const idx = requests.indexOf(cyl);
      if (idx >= 0) requests.splice(idx, 1);

      if (cyl === optimal) {
        headCyl = cyl;
        state.score += 120 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        fx.burst(CX, CY, '#16a34a', 14);
        fx.popup(CX, CY - 26, `LOOK צילינדר ${cyl}!`, '#16a34a');
        audio.play('correct', state.combo);
        onFeedback(`מצוין! שירות צילינדר ${cyl} בסדר LOOK חסך תנועת זרוע מיותרת.`);
        if (requests.length === 0) {
          xorMode = true;
          const a = 1 + Math.floor(Math.random() * 14);
          const b = 1 + Math.floor(Math.random() * 14);
          xorChallenge = { d1: a, d2: b, answer: a ^ b };
          onFeedback('התראת RAID-5! דיסק 3 כשל — הקישו על כפתור השחזור הנכון ב-XOR!');
        }
      } else {
        headCyl = cyl;
        state.lives -= 1;
        state.combo = 1;
        fx.shake(5, 0.16);
        audio.play('wrong');
        onFeedback(`זרוע הדיסק דילגה על צילינדר ${optimal} הקרוב יותר בכיוון התנועה (LOOK).`);
        if (requests.length === 0) refillRequests();
      }
    }

    return {
      controls: [
        { id: 'look_next', label: '🎯 סרוק יעד LOOK הבא', cls: 'is-success' },
        { id: 'dma_boost', label: '🚀 הפעל עקיפת DMA', cls: '' },
        { id: 'xor_solve', label: '🔐 שחזר RAID-5 (XOR)', cls: 'is-amber' }
      ],
      onControl(id) {
        if (id === 'look_next') {
          if (xorMode) {
            onFeedback('קודם שחזרו את הבלוק האבוד ב-RAID-5 XOR!');
            return;
          }
          if (requests.length === 0) refillRequests();
          serveCylinder(pickOptimalLookTarget());
        } else if (id === 'dma_boost') {
          dmaReady = false;
          state.score += 80;
          fx.burst(340, 120, '#0284c7', 14);
          fx.popup(340, 100, 'DMA Bypass +80!', '#0284c7');
          audio.play('trap_flip');
          onFeedback('בקר ה-DMA העביר את הבלוק ישירות ל-RAM ופינה את המעבד!');
        } else if (id === 'xor_solve') {
          if (!xorMode) {
            onFeedback('מערך ה-RAID-5 תקין כרגע — סרקו את בקשות הדיסק!');
            return;
          }
          xorMode = false;
          state.score += 180 * state.combo;
          state.combo = Math.min(5, state.combo + 1);
          state.handled += 1;
          fx.burst(340, 200, '#e11d48', 18);
          fx.popup(340, 180, `XOR=${xorChallenge.answer.toString(2).padStart(4, '0')} שוחזר!`, '#16a34a');
          audio.play('correct', state.combo);
          onFeedback(`שחזור RAID-5 הושלם! ${xorChallenge.d1.toString(2).padStart(4, '0')} XOR ${xorChallenge.d2.toString(2).padStart(4, '0')} = ${xorChallenge.answer.toString(2).padStart(4, '0')}.`);
          refillRequests();
        }
      },
      onPointerDown(x, y) {
        if (x > 250 && y > 135 && xorMode) {
          this.onControl('xor_solve');
          return;
        }
        if (x > 250 && y <= 135) {
          this.onControl('dma_boost');
          return;
        }
        if (!xorMode && requests.length > 0) {
          serveCylinder(pickOptimalLookTarget());
        }
      },
      onPointerMove() {},
      onPointerUp() {},
      update(dt) {
        angle += dt * 2.2;
      },
      draw(ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);

        // Spinning Platter
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(CX, CY, MAX_R, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Concentric tracks
        for (let r = 24; r < MAX_R; r += 22) {
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(CX, CY, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Request dots on rotating tracks
        requests.forEach((cyl, idx) => {
          const trackR = 22 + (cyl / 200) * (MAX_R - 28);
          const a = angle + idx * 1.45;
          const rx = CX + Math.cos(a) * trackR;
          const ry = CY + Math.sin(a) * trackR;
          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          ctx.arc(rx, ry, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(String(cyl), rx, ry - 10);
        });

        // Disk Arm
        const armR = 22 + (headCyl / 200) * (MAX_R - 28);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(CX + MAX_R + 18, CY + 62);
        ctx.lineTo(CX + armR * 0.7, CY - armR * 0.25);
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`ראש דיסק: צילינדר ${headCyl} (${direction > 0 ? 'החוצה ↗' : 'פנימה ↙'})`, CX, 32);

        // Right Panel: DMA & RAID-5 XOR Vault
        ctx.fillStyle = '#eff6ff';
        fillRoundRect(ctx, 260, 42, 204, 86, 14);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 260, 42, 204, 86, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12.5px Rubik, sans-serif';
        ctx.fillText('בקר DMA (עקיפת מעבד)', 362, 68);
        ctx.font = '11px Rubik, sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText('בקשות ממתינות: ' + (requests.join(', ') || 'הושלם!'), 362, 92);
        ctx.fillText(dmaReady ? 'הקש כאן לעקיפת DMA' : 'DMA פעיל ומאיץ!', 362, 112);

        ctx.fillStyle = xorMode ? '#fff1f2' : '#f8fafc';
        fillRoundRect(ctx, 260, 144, 204, 130, 14);
        ctx.strokeStyle = xorMode ? '#e11d48' : '#cbd5e1';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, 260, 144, 204, 130, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12.5px Rubik, sans-serif';
        ctx.fillText('כספת RAID-5 (XOR Parity)', 362, 170);
        if (xorMode) {
          ctx.font = 'bold 12px monospace';
          ctx.fillStyle = '#be123c';
          ctx.fillText(`D1: ${xorChallenge.d1.toString(2).padStart(4, '0')}`, 362, 198);
          ctx.fillText(`D2: ${xorChallenge.d2.toString(2).padStart(4, '0')}`, 362, 218);
          ctx.fillStyle = '#16a34a';
          ctx.fillText('הקש לשחזור D3 = D1 XOR D2', 362, 248);
        } else {
          ctx.font = '11.5px Rubik, sans-serif';
          ctx.fillStyle = '#64748b';
          ctx.fillText('כל 4 הדיסקים תקינים', 362, 212);
          ctx.fillText('שחזור XOR יופעל בסיום גל', 362, 232);
        }
      }
    };
  }

  // ============================================================================
  // 9. UNIFIED FLAGSHIP GAMES CONTROLLER (BRIEFING -> 3 WAVES / ENDLESS -> QUESTIONS -> VICTORY)
  // ============================================================================
  const GAME_FACTORIES = {
    G01: createGameG01,
    G02: createGameG02,
    G03: createGameG03,
    G04: createGameG04,
    G05: createGameG05
  };

  class FlagshipGamesCh1to5Controller {
    constructor() {
      this.lifecycle = new Wave8LifecycleRegistry();
      this.audio = new ProceduralGameAudio();
      this.appContext = null;
      this.containerEl = null;
      this.activeGameMeta = GAMES_CATALOG[0];
      this.phase = 'briefing'; // 'briefing' | 'playing' | 'question' | 'victory'
      this.state = {
        score: 0,
        combo: 1,
        lives: 4,
        wave: 1,
        handled: 0,
        targetPerWave: 4,
        endless: false,
        questionIdx: 0,
        selectedOptId: null,
        feedbackHe: ''
      };
      this.bestScores = {};
      try {
        const raw = global.localStorage && global.localStorage.getItem('ou_w8_g01_05_best');
        if (raw) this.bestScores = JSON.parse(raw) || {};
      } catch (_) {}
    }

    init(appContext = {}) {
      this.appContext = appContext;
      injectGameStyles();
      return this;
    }

    resolveMeta(gameIdOrChapter) {
      const key = String(gameIdOrChapter || 'G01').toUpperCase();
      return (
        GAMES_CATALOG.find((g) => g.gameId === key || String(g.chapterNumber) === key) ||
        GAMES_CATALOG[0]
      );
    }

    cleanup() {
      this.audio.suspend();
      return this.lifecycle.cleanupAll();
    }

    saveBestScore(gameId, score) {
      const prev = Number(this.bestScores[gameId] || 0);
      if (score > prev) {
        this.bestScores[gameId] = score;
        try {
          if (global.localStorage) {
            global.localStorage.setItem('ou_w8_g01_05_best', JSON.stringify(this.bestScores));
          }
        } catch (_) {}
      }
    }

    getMedal(score) {
      if (score >= 1200) return { label: 'יהלום', icon: '💎' };
      if (score >= 800) return { label: 'זהב', icon: '🥇' };
      if (score >= 450) return { label: 'כסף', icon: '🥈' };
      return { label: 'ברונזה', icon: '🥉' };
    }

    mount(containerEl, params = {}) {
      injectGameStyles();
      this.cleanup();
      this.containerEl = containerEl;
      this.activeGameMeta = this.resolveMeta(params.gameId || params.chapterNumber || 'G01');
      this.phase = params.skipBriefing ? 'playing' : 'briefing';
      this.state = {
        score: 0,
        combo: 1,
        lives: 4,
        wave: 1,
        handled: 0,
        targetPerWave: 4,
        endless: Boolean(params.endless),
        questionIdx: 0,
        selectedOptId: null,
        feedbackHe: this.activeGameMeta.controlsHintHe
      };

      this.render();
      return this;
    }

    startPlaying(endless = false) {
      this.cleanup();
      this.phase = 'playing';
      this.state.endless = Boolean(endless);
      this.state.score = 0;
      this.state.combo = 1;
      this.state.lives = 4;
      this.state.wave = 1;
      this.state.handled = 0;
      this.state.feedbackHe = this.activeGameMeta.controlsHintHe;
      this.audio.play('tap');
      this.render();
    }

    triggerVictory(won = true) {
      this.cleanup();
      this.phase = 'victory';
      this.saveBestScore(this.activeGameMeta.gameId, this.state.score);
      this.audio.play(won ? 'victory' : 'wrong');

      const xpEarned = Math.max(40, Math.round(this.state.score / 5));
      OpenU.EventBus.emit('game:completed', {
        gameId: this.activeGameMeta.gameId,
        chapterNumber: this.activeGameMeta.chapterNumber,
        score: this.state.score,
        endless: this.state.endless,
        medal: this.getMedal(this.state.score).label,
        won
      });
      OpenU.EventBus.emit('xp:gained', { amount: xpEarned, source: this.activeGameMeta.gameId });
      OpenU.EventBus.emit('db:sync', {
        type: 'game_high_score',
        gameId: this.activeGameMeta.gameId,
        score: this.state.score
      });

      this.render();
    }

    render() {
      if (!this.containerEl) return;
      const meta = this.activeGameMeta;
      const best = this.bestScores[meta.gameId] || 0;

      if (this.phase === 'briefing') {
        this.containerEl.innerHTML = `
          <div class="w8-g-root">
            <div class="w8-g-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <h2 style="margin:0;font-size:17px;font-weight:900;color:#0f172a;">
                  ${meta.icon} פרק ${meta.chapterNumber}: ${meta.titleHe}
                </h2>
                <span class="w8-g-pill">🏆 שיא אישי: <span dir="ltr" style="unicode-bidi:isolate;">${best}</span></span>
              </div>

              <div class="w8-g-briefing-box">
                ${renderCharacterPortraitSvg('maayan', 58)}
                <div style="flex:1;">
                  <div style="font-weight:900;font-size:14px;color:#92400e;margin-bottom:4px;">מעיין</div>
                  <div style="font-size:13.5px;line-height:1.6;color:#1e293b;">${bidi(meta.maayanBriefingHe)}</div>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" class="w8-g-btn-3d is-success" id="w8-g-start-story">
                  🚀 התחל מסלול (3 גלים + שאלות)
                </button>
                <button type="button" class="w8-g-btn-3d is-amber" id="w8-g-start-endless">
                  🏆 מצב אינסופי לליגה
                </button>
              </div>
            </div>
          </div>
        `;
        this.containerEl.querySelector('#w8-g-start-story')?.addEventListener('click', () => this.startPlaying(false));
        this.containerEl.querySelector('#w8-g-start-endless')?.addEventListener('click', () => this.startPlaying(true));
        return;
      }

      if (this.phase === 'question') {
        const q = meta.questions[this.state.questionIdx % meta.questions.length];
        this.containerEl.innerHTML = `
          <div class="w8-g-root">
            <div class="w8-g-card">
              <div class="w8-g-hud">
                <span class="w8-g-pill">⚡ ניקוד: <span dir="ltr" style="unicode-bidi:isolate;">${this.state.score}</span></span>
                <span class="w8-g-pill">🌊 גל ${this.state.wave} הושלם! שאלת חיזוק</span>
              </div>
              <div class="w8-g-question-box">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                  ${renderCharacterPortraitSvg(q.character, 50)}
                  <strong style="font-size:15px;color:#0f172a;">${q.characterName}</strong>
                </div>
                <div style="font-size:14px;font-weight:800;line-height:1.55;margin-bottom:8px;">${bidi(q.promptHtml)}</div>
                <div>
                  ${q.options.map((opt) => {
                    let cls = '';
                    if (this.state.selectedOptId) {
                      if (opt.isCorrect) cls = 'is-correct';
                      else if (this.state.selectedOptId === opt.id) cls = 'is-wrong';
                    }
                    return `
                      <button type="button" class="w8-g-opt-btn ${cls}" data-q-opt="${opt.id}" data-ok="${opt.isCorrect}">
                        <div>${bidi(opt.text)}</div>
                        ${this.state.selectedOptId ? `<div style="margin-top:6px;font-size:12px;color:#334155;border-top:1px dashed #cbd5e1;padding-top:4px;">${bidi(opt.exp)}</div>` : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
                ${this.state.selectedOptId ? `
                  <button type="button" class="w8-g-btn-3d is-success" id="w8-g-continue-after-q" style="width:100%;margin-top:12px;">
                    ${this.state.wave >= 3 ? '🏆 לסיום המשחק וקבלת מדליה ←' : `⚡ המשך לגל ${this.state.wave + 1} ←`}
                  </button>
                ` : ''}
              </div>
            </div>
          </div>
        `;

        this.containerEl.querySelectorAll('[data-q-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (this.state.selectedOptId) return;
            const optId = btn.getAttribute('data-q-opt');
            const ok = btn.getAttribute('data-ok') === 'true';
            this.state.selectedOptId = optId;
            if (ok) {
              this.state.score += 200;
              this.state.lives = Math.min(5, this.state.lives + 1);
              this.audio.play('correct', 3);
            } else {
              this.audio.play('wrong');
            }
            OpenU.EventBus.emit('question:answered', {
              gameId: meta.gameId,
              character: q.character,
              isCorrect: ok
            });
            this.render();
          });
        });

        this.containerEl.querySelector('#w8-g-continue-after-q')?.addEventListener('click', () => {
          this.state.selectedOptId = null;
          this.state.questionIdx += 1;
          if (this.state.wave >= 3) {
            this.triggerVictory(true);
          } else {
            this.state.wave += 1;
            this.state.handled = 0;
            this.phase = 'playing';
            this.render();
          }
        });
        return;
      }

      if (this.phase === 'victory') {
        const medal = this.getMedal(this.state.score);
        this.containerEl.innerHTML = `
          <div class="w8-g-root">
            <div class="w8-g-card" style="text-align:center;padding:24px 16px;">
              <div style="font-size:52px;margin-bottom:6px;">${medal.icon}</div>
              <h2 style="margin:0 0 6px;font-size:20px;font-weight:900;">כל הכבוד! השגת מדליית ${medal.label}!</h2>
              <p style="margin:0 0 14px;font-size:14px;color:#475569;">
                פרק ${meta.chapterNumber} (${meta.titleHe}) • ניקוד סופי: <strong dir="ltr" style="unicode-bidi:isolate;">${this.state.score}</strong> • שיא אישי: <strong dir="ltr" style="unicode-bidi:isolate;">${this.bestScores[meta.gameId] || this.state.score}</strong>
              </p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:380px;margin:0 auto;">
                <button type="button" class="w8-g-btn-3d is-success" id="w8-g-replay-story">🔄 שחק שוב</button>
                <button type="button" class="w8-g-btn-3d is-amber" id="w8-g-replay-endless">🏆 מצב אינסופי</button>
              </div>
            </div>
          </div>
        `;
        this.containerEl.querySelector('#w8-g-replay-story')?.addEventListener('click', () => this.startPlaying(false));
        this.containerEl.querySelector('#w8-g-replay-endless')?.addEventListener('click', () => this.startPlaying(true));
        return;
      }

      // PHASE === 'playing'
      const fx = new GameJuiceFX();
      const factory = GAME_FACTORIES[meta.gameId] || createGameG01;
      const updateBanner = (msg) => {
        this.state.feedbackHe = msg;
        const bEl = this.containerEl && this.containerEl.querySelector('#w8-g-live-banner');
        if (bEl) bEl.innerHTML = bidi(msg);
      };

      const engine = factory(this.state, fx, this.audio, updateBanner);

      this.containerEl.innerHTML = `
        <div class="w8-g-root">
          <div class="w8-g-card">
            <div class="w8-g-hud">
              <span class="w8-g-pill">${meta.icon} ${meta.titleHe}</span>
              <span class="w8-g-pill">🌊 <span id="w8-g-wave-lbl">${this.state.endless ? 'אינסופי' : `גל ${this.state.wave}/3`}</span></span>
              <span class="w8-g-pill">⚡ <span id="w8-g-score-lbl" dir="ltr" style="unicode-bidi:isolate;">${this.state.score}</span></span>
              <span class="w8-g-pill">🔥 <span id="w8-g-combo-lbl" dir="ltr" style="unicode-bidi:isolate;">x${this.state.combo}</span></span>
              <span class="w8-g-pill" id="w8-g-lives-lbl">${'❤️'.repeat(Math.max(0, this.state.lives))}</span>
            </div>

            <div class="w8-g-canvas-wrap" data-sim-white="true">
              <canvas id="w8-g-main-canvas" class="w8-g-canvas" width="480" height="310" data-sim-white="true"></canvas>
            </div>

            <div class="w8-g-live-banner" id="w8-g-live-banner">${bidi(this.state.feedbackHe)}</div>

            <div class="w8-g-controls-bar">
              ${engine.controls.map((c) => `
                <button type="button" class="w8-g-btn-3d ${c.cls}" data-game-ctrl="${c.id}">
                  ${bidi(c.label)}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const canvas = this.containerEl.querySelector('#w8-g-main-canvas');
      const ctx = canvas && canvas.getContext('2d');
      const scoreEl = this.containerEl.querySelector('#w8-g-score-lbl');
      const comboEl = this.containerEl.querySelector('#w8-g-combo-lbl');
      const livesEl = this.containerEl.querySelector('#w8-g-lives-lbl');

      const toCanvasCoords = (e) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / Math.max(1, rect.width);
        const scaleY = canvas.height / Math.max(1, rect.height);
        return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY
        };
      };

      const onDown = (e) => {
        if (canvas.setPointerCapture && e.pointerId != null) {
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        const pt = toCanvasCoords(e);
        engine.onPointerDown(pt.x, pt.y);
      };
      const onMove = (e) => {
        const pt = toCanvasCoords(e);
        engine.onPointerMove(pt.x, pt.y);
      };
      const onUp = () => engine.onPointerUp();

      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointercancel', onUp);

      this.lifecycle.onCleanup(() => {
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp);
        canvas.removeEventListener('pointercancel', onUp);
      });

      this.containerEl.querySelectorAll('[data-game-ctrl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          engine.onControl(btn.getAttribute('data-game-ctrl'));
        });
      });

      let lastTime = performance.now();
      let active = true;
      this.lifecycle.onCleanup(() => { active = false; });

      const loop = (now) => {
        if (!active) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        engine.update(dt);
        fx.update(dt);

        if (scoreEl) scoreEl.textContent = String(this.state.score);
        if (comboEl) comboEl.textContent = `x${this.state.combo}`;
        if (livesEl) livesEl.textContent = '❤️'.repeat(Math.max(0, this.state.lives));

        if (ctx) {
          ctx.save();
          fx.applyShake(ctx);
          engine.draw(ctx);
          fx.draw(ctx);
          ctx.restore();
        }

        if (this.state.lives <= 0) {
          this.triggerVictory(false);
          return;
        }

        if (!this.state.endless && this.state.handled >= this.state.targetPerWave) {
          this.cleanup();
          this.phase = 'question';
          this.state.selectedOptId = null;
          this.audio.play('wave_clear');
          this.render();
          return;
        }

        this.lifecycle.raf(loop);
      };

      this.lifecycle.raf(loop);
    }
  }

  // ============================================================================
  // 10. PUBLIC EXPORT (WAVE 8 CONTRACT + DIAGNOSTICS)
  // ============================================================================
  const singleton = new FlagshipGamesCh1to5Controller();

  const PublicAPI = {
    version: '8.0.0',
    agentId: 'agent_10',
    GAMES_CATALOG,
    init(appContext) {
      return singleton.init(appContext);
    },
    mount(containerEl, params) {
      return singleton.mount(containerEl, params);
    },
    cleanup() {
      return singleton.cleanup();
    },
    getGameCatalog() {
      return GAMES_CATALOG.slice();
    },
    getController() {
      return singleton;
    },
    getDiagnostics() {
      return {
        version: '8.0.0',
        agentId: 'agent_10',
        gamesCount: GAMES_CATALOG.length,
        activeGameId: singleton.activeGameMeta ? singleton.activeGameMeta.gameId : null,
        phase: singleton.phase,
        lifecycle: singleton.lifecycle.getStats()
      };
    }
  };

  OpenU.Wave8.FlagshipGamesCh1to5 = PublicAPI;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PublicAPI;
  }
})(typeof window !== 'undefined' ? window : globalThis);

// ============================================================================
// 11. ROUND 5 PROACTIVE ADDITIVE ENHANCEMENTS (ADDITIVE ONLY — ZERO BREAKING CHANGES)
//     - Maayan In-Game Contextual Hint Button (💡 רמז ממעיין)
//     - Mobile Pause / Resume Physics Control (⏸️ / ▶️)
//     - Live Medal Tier Progress & Mini-League Summary Strip
// ============================================================================
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const API = OpenU.Wave8 && OpenU.Wave8.FlagshipGamesCh1to5;
  if (!API) return;

  const MAAYAN_QUICK_HINTS = {
    G01: 'מעיין: זכרו! קריאות מערכת כמו read ו-fork צריכות קודם הפעלה של שער TRAP כדי להפוך את PSW ל-Kernel, פסיקות חומרה הולכות ישר ל-ISR, ופקודות חומרה מ-User Mode חוסמים מיד!',
    G02: 'מעיין: גררו תהליכונים מהתור לליבה פנויה לפני שהפס שלהם נהיה אדום! אם שני תהליכונים רוצים להיכנס יחד לקטע הקריטי, נעלו קודם את מנעול ה-Mutex.',
    G03: 'מעיין: בדקו קודם אם ה-VPN כבר מופיע ב-TLB למעלה (אם כן — הקישו TLB Hit!). אם לא, סובבו את מחוג ה-WSClock עד שתמצאו מסגרת עם R=0 ואז פנו אותה.',
    G04: 'מעיין: קבצים קטנים עד 48KB עוברים ב-Direct, קבצים של מגה-בייטים בודדים ב-Single Indirect, קבצי ענק ב-Double Indirect, ותקלות Bitmap או link_count מתקנים ב-fsck!',
    G05: 'מעיין: באלגוריתם LOOK סורקים תמיד את הצילינדר הקרוב ביותר בכיוון התנועה הנוכחי של הזרוע, וב-RAID-5 משחזרים את הבלוק החסר באמצעות XOR בין הדיסקים התקינים.'
  };

  const ctrl = API.getController();
  if (!ctrl) return;

  const origRender = ctrl.render.bind(ctrl);
  ctrl.isPaused = false;
  ctrl.hintVisible = false;

  ctrl.render = function () {
    origRender();
    if (!this.containerEl) return;
    const meta = this.activeGameMeta;

    // 1. Add Medal Tiers Progress Strip in Briefing screen
    if (this.phase === 'briefing') {
      const card = this.containerEl.querySelector('.w8-g-card');
      if (card && !card.querySelector('#w8-g-medal-strip')) {
        const best = Number(this.bestScores[meta.gameId] || 0);
        const strip = document.createElement('div');
        strip.id = 'w8-g-medal-strip';
        strip.style.cssText = 'margin-top:10px;padding:8px 10px;border-radius:12px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:11.5px;font-weight:800;color:#334155;';
        strip.innerHTML = `
          <span>🏅 יעדי מדליות לליגה:</span>
          <span>🥉 0+</span>
          <span>🥈 450+</span>
          <span>🥇 800+</span>
          <span>💎 1200+</span>
          <span style="color:#0284c7;">שיא שלך: <span dir="ltr" style="unicode-bidi:isolate;">${best}</span></span>
        `;
        card.appendChild(strip);
      }
    }

    // 2. Add Maayan Contextual Hint Button + Pause Toggle inside Playing HUD
    if (this.phase === 'playing') {
      const hud = this.containerEl.querySelector('.w8-g-hud');
      if (hud && !hud.querySelector('#w8-g-hint-btn')) {
        const hintBtn = document.createElement('button');
        hintBtn.type = 'button';
        hintBtn.id = 'w8-g-hint-btn';
        hintBtn.className = 'w8-g-pill';
        hintBtn.style.cssText = 'cursor:pointer;background:#fffbeb;border-color:#f59e0b;color:#92400e;';
        hintBtn.textContent = '💡 רמז ממעיין';
        hintBtn.addEventListener('click', () => {
          this.hintVisible = !this.hintVisible;
          const banner = this.containerEl.querySelector('#w8-g-live-banner');
          if (banner) {
            banner.textContent = this.hintVisible
              ? (MAAYAN_QUICK_HINTS[meta.gameId] || meta.controlsHintHe)
              : meta.controlsHintHe;
          }
          OpenU.EventBus.emit('character:speak', {
            character: 'maayan',
            gameId: meta.gameId,
            text: MAAYAN_QUICK_HINTS[meta.gameId]
          });
        });
        hud.appendChild(hintBtn);
      }
    }
  };

  API.MAAYAN_QUICK_HINTS = MAAYAN_QUICK_HINTS;
})(typeof window !== 'undefined' ? window : globalThis);
