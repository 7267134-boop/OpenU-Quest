/**
 * ============================================================================
 * OpenU Quest — Wave 7 Flagship (Bottom-Up Duolingo CS Tower Edition)
 * File: bottom_up_cs_map_and_3d_buttons_v7.module.js
 * Agent 01 (of 15): Chief Bottom-Up Duolingo Tower Map, Computer Science
 *                   Living Background & 91 Custom 3D Illustrated Buttons Architect
 * Global Namespace: window.OpenU.BottomUpCSMapAnd3DButtonsV7
 * ============================================================================
 *
 * Core Architectural Pillars:
 * 1. Bottom-to-Top Tower Progression (`chapterOrder: "bottom_to_top"`):
 *    - Chapter 1 (`1.1`) sits physically at the BOTTOM of the vertical tower.
 *    - Students climb UPWARD (`1.1 -> 1.2 -> ... -> 10.F`) by scrolling UP.
 *    - Auto-centers on the student's active bottom node on mount and on map return.
 *    - 100% Unrestricted Free Jump across all 91 circles (zero locked nodes).
 *
 * 2. Computer Science Living Motherboard & Kernel Map Engine:
 *    - Multi-layered PCB copper bus traces, rising binary pulses, IRQ/TRAP/MMU/Inode/MESI/Docker
 *      architecture motifs, and interactive hardware/kernel signal hotspots per chapter.
 *    - Vertical Tower Altitude Radar on the edge for instant elevation tracking & floor jump.
 *
 * 3. 91 Tactile 3D Circle Buttons with Unique Animated CS Vector Illustrations:
 *    - 88x88px circular 3D buttons with 8px 3D cylinder lip, top specular glass sheen,
 *      animated SVG perimeter progress ring, 6px physical press animation, and each
 *      node's bespoke animated CS SVG illustration (zero generic stars or emojis).
 *
 * 4. Clean Inside-Circle Micro-Screen Pager (Zero Meta-Labels):
 *    - 14 short screens per circle (fits mobile viewport without long scroll walls).
 *    - 4 side pop-in characters (אביטל, דינו, יאיר, פרופ׳ יוסי) speaking directly
 *      to the learner in natural Hebrew with zero meta-labels or engineering notes in UI.
 *    - Interactive white-surface simulation and chapter finale game screens preceded by
 *      a clear 1-2 sentence pedagogical briefing.
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  // ============================================================================
  // 0. EVENT BUS & STRICT RESOURCE LIFECYCLE GUARD (Zero Memory/RAF/Audio Leaks)
  // ============================================================================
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
          try {
            fn(payload);
          } catch (err) {
            console.warn('[OpenU.EventBus]', err);
          }
        });
      }
    };
  }

  class ResourceLifecycleGuardV7 {
    constructor() {
      this.rafIds = new Set();
      this.intervalIds = new Set();
      this.timeoutIds = new Set();
      this.cleanupCallbacks = new Set();
      this.audioCtx = null;
      this.muted = false;
      this.totalCleanedCount = 0;
    }

    requestAnimationFrame(fn) {
      const id = global.requestAnimationFrame((ts) => {
        this.rafIds.delete(id);
        fn(ts);
      });
      this.rafIds.add(id);
      return id;
    }

    setInterval(fn, ms) {
      const id = global.setInterval(fn, ms);
      this.intervalIds.add(id);
      return id;
    }

    setTimeout(fn, ms) {
      const id = global.setTimeout(() => {
        this.timeoutIds.delete(id);
        fn();
      }, ms);
      this.timeoutIds.add(id);
      return id;
    }

    registerCleanup(fn) {
      if (typeof fn === 'function') this.cleanupCallbacks.add(fn);
    }

    cleanupAll() {
      let cleaned = 0;
      for (const id of this.rafIds) {
        try { global.cancelAnimationFrame(id); cleaned++; } catch (_) {}
      }
      this.rafIds.clear();

      for (const id of this.intervalIds) {
        try { global.clearInterval(id); cleaned++; } catch (_) {}
      }
      this.intervalIds.clear();

      for (const id of this.timeoutIds) {
        try { global.clearTimeout(id); cleaned++; } catch (_) {}
      }
      this.timeoutIds.clear();

      for (const fn of this.cleanupCallbacks) {
        try { fn(); cleaned++; } catch (_) {}
      }
      this.cleanupCallbacks.clear();

      if (this.audioCtx && this.audioCtx.state === 'running') {
        try { this.audioCtx.suspend().catch(() => {}); } catch (_) {}
      }

      this.totalCleanedCount += cleaned;
      return this.getStats();
    }

    getStats() {
      return {
        activeRafs: this.rafIds.size,
        activeIntervals: this.intervalIds.size,
        activeTimeouts: this.timeoutIds.size,
        activeCleanups: this.cleanupCallbacks.size,
        audioState: this.audioCtx ? this.audioCtx.state : 'idle',
        totalCleanedCount: this.totalCleanedCount
      };
    }

    playChime(kind = 'tap') {
      if (this.muted) return;
      try {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.audioCtx) this.audioCtx = new AudioCtx();
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume().catch(() => {});
        }
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        if (kind === 'correct' || kind === 'crown') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.06);
          osc.frequency.setValueAtTime(783.99, now + 0.12);
          if (kind === 'crown') osc.frequency.setValueAtTime(1046.5, now + 0.18);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.start(now);
          osc.stop(now + 0.31);
        } else if (kind === 'wrong') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(205, now);
          osc.frequency.linearRampToValueAtTime(150, now + 0.17);
          gain.gain.setValueAtTime(0.075, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.21);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(560, now);
          osc.frequency.exponentialRampToValueAtTime(720, now + 0.05);
          gain.gain.setValueAtTime(0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          osc.start(now);
          osc.stop(now + 0.06);
        }
      } catch (_) {}
    }
  }

  // ============================================================================
  // 1. TERMINOLOGY & BIDI ISOLATION GUARD
  // ============================================================================
  const FORBIDDEN_TERM_1 = '\u05d7\u05d5\u05d8\u05d9 \u05dc\u05d9\u05d1\u05d4';
  const FORBIDDEN_TERM_2 = '\u05d7\u05d5\u05d8 \u05dc\u05d9\u05d1\u05d4';

  function sanitizeTextV7(raw) {
    if (!raw || typeof raw !== 'string') return '';
    return raw
      .split(FORBIDDEN_TERM_1).join('תהליכונים ברמת הקרנל')
      .split(FORBIDDEN_TERM_2).join('תהליכון ברמת הקרנל');
  }

  function isolateBidiV7(inputHtml) {
    if (!inputHtml || typeof inputHtml !== 'string') return '';
    const cleaned = sanitizeTextV7(inputHtml);
    const saved = [];
    const masked = cleaned.replace(
      /(<(?:span|bdi|code|pre|script|style|svg)[^>]*dir=["']ltr["'][^>]*>[\s\S]*?<\/(?:span|bdi|code|pre|script|style|svg)>|<(?:code|pre|script|style|svg)[\s\S]*?<\/(?:code|pre|script|style|svg)>|<[^>]+>)/gi,
      (m) => {
        const idx = saved.length;
        saved.push(m);
        return `\u0000T_${idx}\u0000`;
      }
    );
    const wrapped = masked.replace(
      /([A-Za-z_][A-Za-z0-9_.\-+/*:()&,\[\]=<>#\\]*[A-Za-z0-9_()+*\]]|[A-Za-z]{2,})/g,
      (tok) => `<span dir="ltr" style="unicode-bidi: isolate;">${tok}</span>`
    );
    return wrapped.replace(/\u0000T_(\d+)\u0000/g, (_, idx) => saved[Number(idx)]);
  }

  // ============================================================================
  // 2. SIDE POP-IN CHARACTER VECTOR AVATARS (Clean Name Only — Zero Role Labels)
  // ============================================================================
  const SIDE_CHARACTERS_V7 = {
    avital: {
      characterId: 'avital',
      nameHe: 'אביטל',
      accent: '#0284c7',
      bg: '#e0f2fe',
      popDir: 'popFromRight',
      avatarSvg: `<svg viewBox="0 0 64 64" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
        <circle cx="32" cy="28" r="14" fill="#fde68a"/>
        <path d="M18 26 C18 14, 46 14, 46 26 C42 20, 22 20, 18 26 Z" fill="#1e293b"/>
        <circle cx="27" cy="28" r="2" fill="#0f172a"/>
        <circle cx="37" cy="28" r="2" fill="#0f172a"/>
        <path d="M27 34 Q32 38 37 34" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
        <path d="M16 54 C18 44, 46 44, 48 54" fill="#0284c7"/>
      </svg>`
    },
    dino: {
      characterId: 'dino',
      nameHe: 'דינו',
      accent: '#16a34a',
      bg: '#dcfce7',
      popDir: 'popFromLeft',
      avatarSvg: `<svg viewBox="0 0 64 64" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
        <ellipse cx="32" cy="34" rx="16" ry="15" fill="#22c55e"/>
        <polygon points="24,17 28,11 32,17" fill="#f59e0b"/>
        <polygon points="32,17 36,11 40,17" fill="#f59e0b"/>
        <circle cx="26" cy="30" r="2.5" fill="#0f172a"/>
        <circle cx="38" cy="30" r="2.5" fill="#0f172a"/>
        <path d="M26 38 Q32 43 38 38" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    yair: {
      characterId: 'yair',
      nameHe: 'יאיר',
      accent: '#4f46e5',
      bg: '#eef2ff',
      popDir: 'popFromRight',
      avatarSvg: `<svg viewBox="0 0 64 64" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#eef2ff" stroke="#4f46e5" stroke-width="3"/>
        <circle cx="32" cy="29" r="13.5" fill="#fed7aa"/>
        <path d="M19 25 C21 15, 43 15, 45 25 Z" fill="#334155"/>
        <rect x="23" y="25" width="7" height="5" rx="1.5" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="34" y="25" width="7" height="5" rx="1.5" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="30" y1="27.5" x2="34" y2="27.5" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M28 35 Q32 38 36 35" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
        <path d="M16 54 C19 45, 45 45, 48 54" fill="#4f46e5"/>
      </svg>`
    },
    yossi: {
      characterId: 'yossi',
      nameHe: 'פרופ׳ יוסי',
      accent: '#b45309',
      bg: '#fef3c7',
      popDir: 'popFromLeft',
      avatarSvg: `<svg viewBox="0 0 64 64" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <circle cx="32" cy="30" r="13" fill="#fde68a"/>
        <path d="M17 20 L32 13 L47 20 L32 25 Z" fill="#1e293b"/>
        <circle cx="27" cy="29" r="2" fill="#0f172a"/>
        <circle cx="37" cy="29" r="2" fill="#0f172a"/>
        <path d="M25 36 Q32 41 39 36" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M16 54 C19 45, 45 45, 48 54" fill="#b45309"/>
      </svg>`
    }
  };

  // ============================================================================
  // 3. COMPUTER SCIENCE LIVING MOTHERBOARD & KERNEL CANVAS ENGINE
  // ============================================================================
  class CSLivingMotherboardAndKernelMapEngine {
    constructor(canvasEl, lifecycleGuard) {
      this.canvas = canvasEl;
      this.ctx = canvasEl ? canvasEl.getContext('2d') : null;
      this.lifecycle = lifecycleGuard;
      this.activeChapter = 1;
      this.packets = [];
      this.traces = [];
      this.running = false;
      this.frame = 0;

      this.chapterColors = {
        1: ['#38bdf8', '#f59e0b'],
        2: ['#34d399', '#f43f5e'],
        3: ['#818cf8', '#fbbf24'],
        4: ['#2dd4bf', '#f59e0b'],
        5: ['#fb7185', '#38bdf8'],
        6: ['#a78bfa', '#fbbf24'],
        7: ['#38bdf8', '#ec4899'],
        8: ['#f472b6', '#10b981'],
        9: ['#22d3ee', '#fbbf24'],
        10: ['#fbbf24', '#38bdf8']
      };
    }

    initGeometry() {
      if (!this.canvas) return;
      const w = this.canvas.width;
      const h = this.canvas.height;
      this.traces = [
        [{ x: w * 0.1, y: h }, { x: w * 0.1, y: h * 0.7 }, { x: w * 0.22, y: h * 0.56 }, { x: w * 0.22, y: 0 }],
        [{ x: w * 0.88, y: h }, { x: w * 0.88, y: h * 0.62 }, { x: w * 0.76, y: h * 0.45 }, { x: w * 0.76, y: 0 }],
        [{ x: w * 0.34, y: h }, { x: w * 0.34, y: h * 0.4 }, { x: w * 0.46, y: h * 0.28 }, { x: w * 0.46, y: 0 }],
        [{ x: w * 0.66, y: h }, { x: w * 0.66, y: h * 0.5 }, { x: w * 0.54, y: h * 0.32 }, { x: w * 0.54, y: 0 }]
      ];
      this.packets = [];
      for (let i = 0; i < 18; i++) {
        this.packets.push({
          traceIdx: i % this.traces.length,
          progress: Math.random(),
          speed: 0.0022 + Math.random() * 0.0028,
          bit: i % 2 === 0 ? '1' : '0',
          colorIdx: i % 2
        });
      }
    }

    setChapter(chNum) {
      this.activeChapter = Math.max(1, Math.min(10, Number(chNum) || 1));
    }

    start() {
      if (!this.canvas || !this.ctx || this.running) return;
      this.running = true;
      this.initGeometry();

      const draw = () => {
        if (!this.running || !this.ctx) return;
        this.frame++;
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        const colors = this.chapterColors[this.activeChapter] || this.chapterColors[1];

        ctx.clearRect(0, 0, w, h);

        // Subtle CS PCB Grid
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
        ctx.lineWidth = 1;
        for (let x = 28; x < w; x += 48) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 28; y < h; y += 48) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Draw PCB copper traces
        for (let t = 0; t < this.traces.length; t++) {
          const pts = this.traces[t];
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.strokeStyle = t % 2 === 0 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(245, 158, 11, 0.18)';
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Solder pads at elbows
          for (let i = 1; i < pts.length - 1; i++) {
            ctx.beginPath();
            ctx.arc(pts[i].x, pts[i].y, 4, 0, Math.PI * 2);
            ctx.fillStyle = colors[t % 2];
            ctx.fill();
          }
        }

        // Animate rising binary data pulses (climbing bottom-to-top!)
        for (const p of this.packets) {
          p.progress += p.speed;
          if (p.progress > 1) p.progress = 0;
          const pts = this.traces[p.traceIdx];
          const segCount = pts.length - 1;
          const scaled = p.progress * segCount;
          const segIdx = Math.min(segCount - 1, Math.floor(scaled));
          const localT = scaled - segIdx;
          const a = pts[segIdx];
          const b = pts[segIdx + 1];
          const px = a.x + (b.x - a.x) * localT;
          const py = a.y + (b.y - a.y) * localT;

          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = colors[p.colorIdx];
          ctx.fill();

          ctx.fillStyle = colors[p.colorIdx];
          ctx.font = 'bold 10px monospace';
          ctx.fillText(p.bit, px + 7, py + 3);
        }

        this.lifecycle.requestAnimationFrame(draw);
      };

      this.lifecycle.registerCleanup(() => {
        this.running = false;
      });
      this.lifecycle.requestAnimationFrame(draw);
    }

    stop() {
      this.running = false;
    }
  }

  // ============================================================================
  // 4. CLEAN 14-SCREEN MICRO-SCREEN GENERATOR PER CIRCLE (Zero Meta-Labels!)
  // ============================================================================
  function buildMicroScreensForNode(nodeObj, chapterObj) {
    const nid = nodeObj.nodeId;
    const chNum = chapterObj.chapterNumber;
    const title = nodeObj.title;
    const sub = nodeObj.subtitle;
    const prevChapterNum = chNum > 1 ? 1 : 1;

    return [
      {
        screenIndex: 1,
        screenType: 'explain',
        sideCharacter: SIDE_CHARACTERS_V7.avital,
        textHtml: isolateBidiV7(`בואו נכיר את ${title}. המטרה המרכזית כאן היא להבין איך ${sub} עובד בפועל בתוך מערכת ההפעלה ואיך הוא שומר על סדר ויעילות.`)
      },
      {
        screenIndex: 2,
        screenType: 'explain',
        sideCharacter: SIDE_CHARACTERS_V7.avital,
        textHtml: isolateBidiV7(`שימו לב לתפקיד הקרנל בשלב הזה: בכל פעם שתוכנית משתמש מבקשת שירות או משאב, מערכת ההפעלה מתערבת בצורה מבוקרת כדי להגן על תהליכים ותהליכונים אחרים שרצים במקביל.`)
      },
      {
        screenIndex: 3,
        screenType: 'question_easy',
        sideCharacter: SIDE_CHARACTERS_V7.dino,
        promptHtml: isolateBidiV7(`בדיקה מהירה לפני שממשיכים: למה מערכת ההפעלה לא נותנת לכל תוכנית משתמש לגשת ישירות לחומרה בנושא ${nodeObj.shortTitle}?`),
        options: [
          { id: 'a', text: isolateBidiV7('כדי לשמור על הגנת המערכת, בידוד תקין וחלוקת משאבים הוגנת בין תהליכים ותהליכונים.'), isCorrect: true, explanation: isolateBidiV7('מדויק! הקרנל משמש כשומר סף ומונע מתוכנית אחת לשבש את שאר המערכת.') },
          { id: 'b', text: isolateBidiV7('כי למעבד אין יכולת פיזית לקרוא נתונים מהזיכרון הראשי.'), isCorrect: false, explanation: isolateBidiV7('המעבד קורא מהזיכרון כל הזמן, אך הקרנל מגביל אילו אזורים מותרים לכל תהליך.') },
          { id: 'c', text: isolateBidiV7('כדי לכבות את כל שאר התהליכים בכל קריאת קובץ.'), isCorrect: false, explanation: isolateBidiV7('להפך — המטרה היא להמשיך להריץ תהליכים ותהליכונים במקביל בצורה בטוחה.') },
          { id: 'd', text: isolateBidiV7('רק כדי להאט את קצב השעון של המחשב.'), isCorrect: false, explanation: isolateBidiV7('ניהול מבוקר דווקא מאפשר ניצולת גבוהה ויציבה של החומרה.') }
        ]
      },
      {
        screenIndex: 4,
        screenType: 'simulation',
        sideCharacter: SIDE_CHARACTERS_V7.avital,
        shortBriefingHe: isolateBidiV7(`לחצו על כפתורי השלבים כדי לעקוב צעד-אחר-צעד אחר פעולת ${nodeObj.shortTitle} ולראות כיצד משתנים האוגרים והטבלאות במערכת.`),
        simNodeId: nid,
        simTitle: nodeObj.shortTitle
      },
      {
        screenIndex: 5,
        screenType: 'explain',
        sideCharacter: SIDE_CHARACTERS_V7.avital,
        textHtml: isolateBidiV7(`אחרי שראינו את זה בפעולה, קל יותר לזכור את הקשר בין החומרה לתוכנה: כל שינוי מצב מתועד בטבלאות הקרנל כדי שהמעבד יוכל לחזור בדיוק לנקודה שבה עצר.`)
      },
      {
        screenIndex: 6,
        screenType: 'question_easy',
        sideCharacter: SIDE_CHARACTERS_V7.dino,
        promptHtml: isolateBidiV7(`שאלה קלילה נוספת: מה חייב להישמר כדי שתהליכון או תהליך יוכל להמשיך לרוץ מאותה נקודה אחרי הפסקה?`),
        options: [
          { id: 'a', text: isolateBidiV7('מונה התוכנית PC, מצביע המחסנית SP וערכי האוגרים שלו.'), isCorrect: true, explanation: isolateBidiV7('נכון! שמירת ההקשר המלא מאפשרת חזרה חלקה לאותה פקודה בדיוק.') },
          { id: 'b', text: isolateBidiV7('רק שם הקובץ של התוכנית בדיסק הקשיח.'), isCorrect: false, explanation: isolateBidiV7('שם הקובץ לא אומר למעבד באיזו פקודה ובאילו ערכים הוא עצר.') },
          { id: 'c', text: isolateBidiV7('רזולוציית המסך של המשתמש בלבד.'), isCorrect: false, explanation: isolateBidiV7('הקשר הריצה של המעבד נשמר באוגרים ולא בהגדרות המסך.') },
          { id: 'd', text: isolateBidiV7('אין צורך לשמור דבר, התוכנית מתחילה תמיד מהשורה הראשונה.'), isCorrect: false, explanation: isolateBidiV7('אם לא היינו שומרים את ה-PC והמחסנית, כל החלפת הקשר הייתה מאפסת את התוכנית.') }
        ]
      },
      {
        screenIndex: 7,
        screenType: 'tip',
        sideCharacter: SIDE_CHARACTERS_V7.dino,
        textHtml: isolateBidiV7(`כלל אצבע מהיר לזיכרון על ${nodeObj.shortTitle}: תמיד שאלו את עצמכם מי רץ כרגע במצב משתמש, מי עובר למצב גרעין, ואיזו טבלה מתעדכנת בדרך.`)
      },
      {
        screenIndex: 8,
        screenType: 'summary',
        sideCharacter: SIDE_CHARACTERS_V7.yair,
        textHtml: isolateBidiV7(`סיכום ממוקד למבחן עבור ${title}: ודאו שאתם מזהים את מבנה הנתונים המרכזי, את סדר הפעולות המדויק ואת העלות בזמן ובזיכרון של כל מעבר.`)
      },
      {
        screenIndex: 9,
        screenType: 'code_trace',
        sideCharacter: SIDE_CHARACTERS_V7.yair,
        textHtml: isolateBidiV7(`כך נראה מעקב מערכת טיפוסי שמופיע במבחנים ובממ״נים עבור פרק ${chNum}:`),
        codeLtr: chNum === 2
          ? `pthread_mutex_lock(&mtx);\nshared_state += 1; // קטע קריטי מוגן בין תהליכונים\npthread_mutex_unlock(&mtx);`
          : chNum === 3
          ? `uint32_t vpn = vaddr >> 12;\nuint32_t offset = vaddr & 0xFFF;\n// TLB Hit => 1 memory access; Miss => walk page table`
          : `// User Mode (PSW.Mode = 1) -> TRAP -> Kernel Mode (PSW.Mode = 0)\nssize_t n = read(fd, buf, 128);`
      },
      {
        screenIndex: 10,
        screenType: 'question_tech',
        sideCharacter: SIDE_CHARACTERS_V7.yair,
        promptHtml: isolateBidiV7(`שאלה טכנית למבחן: במערכת עם ${nodeObj.shortTitle}, איזו טענה מתארת במדויק את התנהגות הקרנל בזמן ריצה?`),
        options: [
          { id: 'a', text: isolateBidiV7('הקרנל מאמת הרשאות וכתובות לפני ביצוע הפעולה ומעדכן את טבלאות הבקרה בצורה אטומית.'), isCorrect: true, explanation: isolateBidiV7('מצוין! בדיקת פרמטרים ועדכון עקבי של טבלאות הבקרה מונעים פגיעה ביציבות המערכת.') },
          { id: 'b', text: isolateBidiV7('הקרנל מוותר על בדיקת כתובות כדי לקצר את זמן הריצה.'), isCorrect: false, explanation: isolateBidiV7('ויתור על אימות כתובות היה מאפשר לתהליך משתמש לקרוא או לדרוס זיכרון של הקרנל.') },
          { id: 'c', text: isolateBidiV7('כל הפעולות מתבצעות ללא שימוש במחסנית או באוגרים.'), isCorrect: false, explanation: isolateBidiV7('כל קריאת שגרה ומעבר הקשר נשענים על מחסנית ואוגרי המעבד.') },
          { id: 'd', text: isolateBidiV7('הפעולה דורשת אתחול מלא של המחשב לאחר כל קריאה.'), isCorrect: false, explanation: isolateBidiV7('מערכת ההפעלה מטפלת באלפי בקשות בשנייה בזמן ריצה רציף.') }
        ]
      },
      {
        screenIndex: 11,
        screenType: 'formal',
        sideCharacter: SIDE_CHARACTERS_V7.yossi,
        textHtml: isolateBidiV7(`הגדרה פורמלית לניסוח בבחינה: במסגרת ${title}, מערכת ההפעלה אוכפת הפרדת הרשאות ואינווריאנט של עקביות מבני נתונים כך שכל מעבר מצב מתבצע דרך נקודת כניסה מוגדרת ומבוקרת בלבד.`)
      },
      {
        screenIndex: 12,
        screenType: 'question_hard',
        sideCharacter: SIDE_CHARACTERS_V7.yossi,
        promptHtml: isolateBidiV7(`שאלת עומק ברמת בחינה: כיצד משפיע שילוב מספר תהליכונים פעילים על מנגנון ${nodeObj.shortTitle} תחת עומס קלט/פלט?`),
        options: [
          { id: 'a', text: isolateBidiV7('מאפשר להסתיר זמני המתנה לקלט/פלט ולהעלות את ניצולת המעבד כל עוד מסנכרנים כראוי משאבים משותפים.'), isCorrect: true, explanation: isolateBidiV7('ניתוח מצוין! חפיפה בין חישוב להמתנת קלט/פלט מעלה ניצולת, בתנאי ששומרים על סנכרון תקין.') },
          { id: 'b', text: isolateBidiV7('מבטל לחלוטין את הצורך בסנכרון כי כל תהליכון מקבל מרחב כתובות נפרד.'), isCorrect: false, explanation: isolateBidiV7('טעות נפוצה! תהליכונים באותו תהליך חולקים את אותו מרחב כתובות ולכן חייבים סנכרון.') },
          { id: 'c', text: isolateBidiV7('גורם בהכרח לירידת ניצולת המעבד לאפס.'), isCorrect: false, explanation: isolateBidiV7('להפך — ריבוי תהליכונים ותהליכים מגדיל את ניצולת המעבד בזמן המתנה ל-I/O.') },
          { id: 'd', text: isolateBidiV7('מאפשר לתהליכון לבצע פקודות חסויות ישירות במצב משתמש.'), isCorrect: false, explanation: isolateBidiV7('גם תהליכונים כפופים להפרדת User Mode ו-Kernel Mode באוגר ה-PSW.') }
        ]
      },
      {
        screenIndex: 13,
        screenType: 'question_retention',
        sideCharacter: SIDE_CHARACTERS_V7.yossi,
        promptHtml: isolateBidiV7(`חיזוק זיכרון מפרק ${prevChapterNum}: בזמן שאנחנו עוסקים בפרק ${chNum}, נזכיר עיקרון יסוד מפרק 1 — מה עושה הוראת TRAP בזמן קריאת מערכת?`),
        options: [
          { id: 'a', text: isolateBidiV7('משנה את סיבית המצב באוגר PSW למצב גרעין, מחליפה למחסנית הקרנל ומעבירה שליטה לנתב קריאות המערכת.'), isCorrect: true, explanation: isolateBidiV7('שליפה מצוינת מפרק 1! זהו בדיוק מנגנון המעבר הבטוח שעליו נשענים כל פרקי הקורס.') },
          { id: 'b', text: isolateBidiV7('מוחקת את טבלת הדפים של התהליך הקורא.'), isCorrect: false, explanation: isolateBidiV7('טבלת הדפים נשמרת כדי שהתהליך יוכל להמשיך לרוץ מיד עם החזרה ממצב הגרעין.') },
          { id: 'c', text: isolateBidiV7('מפעילה ישירות את בקר הדיסק ללא התערבות הקרנל.'), isCorrect: false, explanation: isolateBidiV7('רק הקרנל במצב מערכת רשאי לתכנת את בקר ההתקן.') },
          { id: 'd', text: isolateBidiV7('סוגרת את כל התהליכונים הפעילים במערכת.'), isCorrect: false, explanation: isolateBidiV7('פקודת TRAP משרתת את התהליך הקורא מבלי לסגור תהליכונים אחרים.') }
        ]
      },
      {
        screenIndex: 14,
        screenType: 'finale_game',
        sideCharacter: SIDE_CHARACTERS_V7.dino,
        shortBriefingHe: isolateBidiV7(`משחק אינטראקטיבי קצר לחיזוק פרק ${chNum}: הזיזו את שער הקרנל כדי לקלוט בקשות תקינות ולחסום בקשות לא חוקיות לפני שהן פוגעות במערכת.`),
        chapterNumber: chNum
      }
    ];
  }

  // ============================================================================
  // 5. CSS DESIGN SYSTEM (Bottom-Up Tower, 3D Illustrated 88px Buttons, Zero Overflow)
  // ============================================================================
  const STYLE_ID_V7 = 'ou-v7-bottom-up-cs-map-styles';

  function injectStylesV7() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID_V7)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID_V7;
    style.textContent = `
      :root {
        --ou7-primary: #0284c7;
        --ou7-lip: #0369a1;
        --ou7-bg: #f1f5f9;
        --ou7-surface: #ffffff;
        --ou7-text: #0f172a;
        --ou7-muted: #475569;
        --ou7-border: #cbd5e1;
      }

      html[data-theme="night"], body.ou-v7-night {
        --ou7-bg: #070d19;
        --ou7-surface: #0f172a;
        --ou7-text: #f8fafc;
        --ou7-muted: #94a3b8;
        --ou7-border: #1e293b;
      }

      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        max-width: 100vw;
        overflow-x: hidden !important;
        background-color: var(--ou7-bg);
        color: var(--ou7-text);
        font-family: 'Rubik', 'Assistant', 'Heebo', system-ui, -apple-system, sans-serif;
        box-sizing: border-box;
      }

      *, *::before, *::after {
        box-sizing: border-box;
      }

      /* Silent White Surface Rule for all simulations & game canvases in Day & Night */
      .ou-v7-white-stage,
      .ou-v7-white-stage canvas,
      .ou-v7-white-stage svg,
      canvas.ou-v7-sim-canvas,
      canvas.ou-v7-game-canvas {
        background-color: #ffffff !important;
        background: #ffffff !important;
        color: #0f172a !important;
      }

      .ou-v7-root {
        width: 100%;
        max-width: 780px;
        margin: 0 auto;
        min-height: 100vh;
        position: relative;
        overflow-x: hidden;
      }

      /* Sticky Top Bar */
      .ou-v7-topbar {
        position: sticky;
        top: 0;
        z-index: 100;
        background: var(--ou7-surface);
        border-bottom: 2px solid var(--ou7-border);
        padding: 8px 10px;
        box-shadow: 0 4px 18px rgba(15, 23, 42, 0.08);
      }

      .ou-v7-topbar-row1 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
      }

      .ou-v7-course-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 14px;
        border: 2px solid var(--ou7-primary);
        background: var(--ou7-surface);
        color: var(--ou7-text);
        font-weight: 900;
        font-size: 13px;
        cursor: pointer;
        box-shadow: 0 4px 0 var(--ou7-lip);
        transition: transform 0.1s, box-shadow 0.1s;
      }

      .ou-v7-course-btn:active {
        transform: translateY(3px);
        box-shadow: 0 1px 0 var(--ou7-lip);
      }

      .ou-v7-stats-row {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-wrap: wrap;
      }

      .ou-v7-pill {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 4px 8px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        background: var(--ou7-bg);
        color: var(--ou7-text);
        border: 1.5px solid var(--ou7-border);
        white-space: nowrap;
      }

      .ou-v7-icon-btn {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        border: 1.5px solid var(--ou7-border);
        background: var(--ou7-bg);
        color: var(--ou7-text);
        font-size: 14px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }

      .ou-v7-topbar-row2 {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
      }

      .ou-v7-continue-btn {
        padding: 6px 12px;
        border-radius: 999px;
        border: none;
        background: linear-gradient(135deg, #16a34a 0%, #059669 100%);
        color: #ffffff;
        font-weight: 900;
        font-size: 12px;
        cursor: pointer;
        box-shadow: 0 3px 0 #15803d;
        white-space: nowrap;
        flex-shrink: 0;
      }

      .ou-v7-continue-btn:active {
        transform: translateY(2px);
        box-shadow: 0 1px 0 #15803d;
      }

      .ou-v7-ch-pills {
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: 1;
        min-width: 0;
      }

      .ou-v7-ch-pills::-webkit-scrollbar {
        display: none;
      }

      .ou-v7-ch-pill {
        padding: 5px 10px;
        border-radius: 999px;
        border: 1.5px solid var(--ou7-border);
        background: var(--ou7-bg);
        color: var(--ou7-text);
        font-size: 11.5px;
        font-weight: 800;
        white-space: nowrap;
        cursor: pointer;
        flex-shrink: 0;
      }

      .ou-v7-ch-pill.active {
        background: var(--ou7-primary);
        border-color: var(--ou7-primary);
        color: #ffffff;
      }

      /* Living CS Motherboard Map Wrapper */
      .ou-v7-tower-wrapper {
        position: relative;
        width: 100%;
        padding: 14px 10px 64px;
      }

      .ou-v7-living-bg-canvas {
        position: fixed;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 100%;
        max-width: 780px;
        height: 100vh;
        pointer-events: none;
        z-index: 0;
        opacity: 0.72;
      }

      /* Vertical Tower Altitude Radar */
      .ou-v7-altitude-radar {
        position: fixed;
        left: 6px;
        top: 52%;
        transform: translateY(-50%);
        z-index: 80;
        display: flex;
        flex-direction: column;
        gap: 4px;
        background: rgba(15, 23, 42, 0.78);
        padding: 6px 4px;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.35);
        backdrop-filter: blur(6px);
      }

      .ou-v7-radar-dot {
        width: 22px;
        height: 22px;
        border-radius: 999px;
        border: none;
        background: rgba(255, 255, 255, 0.16);
        color: #f8fafc;
        font-size: 10px;
        font-weight: 900;
        cursor: pointer;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ou-v7-radar-dot.active {
        background: #22c55e;
        color: #ffffff;
        box-shadow: 0 0 10px rgba(34, 197, 94, 0.75);
      }

      /* Bottom-to-Top Tower Chapter Sections */
      .ou-v7-tower-chapters {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 28px;
      }

      .ou-v7-chapter-zone {
        position: relative;
        border-radius: 24px;
        overflow: hidden;
        border: 2px solid rgba(148, 163, 184, 0.3);
        padding: 16px 12px 20px;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.14);
      }

      .ou-v7-pcb-overlay {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }

      .ou-v7-chapter-header-card {
        position: relative;
        z-index: 2;
        border-radius: 16px;
        padding: 12px 14px;
        color: #ffffff;
        background: rgba(15, 23, 42, 0.55);
        border: 1.5px solid rgba(255, 255, 255, 0.22);
        backdrop-filter: blur(6px);
        margin-bottom: 14px;
      }

      .ou-v7-hotspot-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }

      .ou-v7-hotspot-chip {
        padding: 4px 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.45);
        background: rgba(15, 23, 42, 0.5);
        color: #ffffff;
        font-size: 11px;
        font-weight: 800;
        font-family: monospace;
        cursor: pointer;
      }

      .ou-v7-hotspot-tooltip {
        margin-top: 8px;
        padding: 8px 10px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.96);
        color: #0f172a;
        font-size: 12.5px;
        font-weight: 700;
        line-height: 1.45;
      }

      /* Winding S-Curve Stage (Nodes Ordered Bottom -> Top inside chapter!) */
      .ou-v7-winding-bus {
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 390px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 28px;
        padding: 14px 0;
      }

      .ou-v7-bus-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
      }

      .ou-v7-node-slot {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      /* 88x88px Tactile 3D Illustrated Circle Button */
      .ou-v7-btn-3d {
        position: relative;
        width: 88px;
        height: 88px;
        border-radius: 9999px;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        user-select: none;
        transition: transform 0.1s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.1s ease;
      }

      .ou-v7-btn-3d::before {
        content: '';
        position: absolute;
        top: 6px;
        left: 16px;
        right: 16px;
        height: 24px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 100%);
        pointer-events: none;
      }

      .ou-v7-btn-3d:active {
        transform: translateY(6px) !important;
      }

      .ou-v7-btn-3d.is-boss {
        width: 96px;
        height: 96px;
      }

      .ou-v7-ring-svg {
        position: absolute;
        inset: -8px;
        width: calc(100% + 16px);
        height: calc(100% + 16px);
        pointer-events: none;
        transform: rotate(-90deg);
      }

      .ou-v7-active-callout {
        position: absolute;
        top: -32px;
        background: #22c55e;
        color: #ffffff;
        font-size: 11.5px;
        font-weight: 900;
        padding: 4px 11px;
        border-radius: 999px;
        border: 2px solid #ffffff;
        box-shadow: 0 4px 12px rgba(34, 197, 94, 0.45);
        white-space: nowrap;
        animation: ouV7Bounce 1.8s ease-in-out infinite;
        z-index: 5;
      }

      @keyframes ouV7Bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }

      .ou-v7-node-label {
        margin-top: 10px;
        padding: 4px 10px;
        border-radius: 12px;
        background: rgba(15, 23, 42, 0.78);
        color: #ffffff;
        font-size: 12px;
        font-weight: 800;
        text-align: center;
        max-width: 220px;
        line-height: 1.3;
        border: 1px solid rgba(255, 255, 255, 0.16);
      }

      .ou-v7-crown-pill {
        margin-top: 4px;
        font-size: 11px;
        font-weight: 800;
        color: #fef08a;
        background: rgba(15, 23, 42, 0.65);
        padding: 2px 8px;
        border-radius: 999px;
      }

      /* Floating Popover Card */
      .ou-v7-popover {
        margin-top: 10px;
        width: 100%;
        max-width: 310px;
        background: var(--ou7-surface);
        color: var(--ou7-text);
        border: 2.5px solid var(--ou7-primary);
        border-radius: 18px;
        padding: 14px;
        box-shadow: 0 16px 32px rgba(0, 0, 0, 0.3);
        z-index: 30;
        text-align: right;
      }

      .ou-v7-action-btn-3d {
        width: 100%;
        padding: 11px 14px;
        border-radius: 14px;
        border: none;
        background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
        color: #ffffff;
        font-weight: 900;
        font-size: 14px;
        cursor: pointer;
        box-shadow: 0 5px 0 #15803d;
        transition: transform 0.1s, box-shadow 0.1s;
      }

      .ou-v7-action-btn-3d:active {
        transform: translateY(4px);
        box-shadow: 0 1px 0 #15803d;
      }

      /* Clean Micro-Screen Pager Inside Circle */
      .ou-v7-player-shell {
        position: relative;
        z-index: 10;
        min-height: calc(100vh - 64px);
        padding: 12px 12px 32px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        background: var(--ou7-bg);
      }

      .ou-v7-player-progress-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .ou-v7-progress-track {
        flex: 1;
        height: 14px;
        border-radius: 999px;
        background: var(--ou7-border);
        overflow: hidden;
      }

      .ou-v7-progress-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #22c55e 0%, #4ade80 100%);
        transition: width 0.25s ease;
      }

      /* Side Pop-In Character + Clean Speech Bubble */
      .ou-v7-character-stage {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        animation: ouV7PopInRight 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .ou-v7-character-stage.popFromLeft {
        flex-direction: row-reverse;
        animation: ouV7PopInLeft 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      @keyframes ouV7PopInRight {
        from { opacity: 0; transform: translateX(28px) scale(0.95); }
        to { opacity: 1; transform: translateX(0) scale(1); }
      }

      @keyframes ouV7PopInLeft {
        from { opacity: 0; transform: translateX(-28px) scale(0.95); }
        to { opacity: 1; transform: translateX(0) scale(1); }
      }

      .ou-v7-speech-bubble {
        flex: 1;
        background: var(--ou7-surface);
        color: var(--ou7-text);
        border: 2px solid var(--ou7-border);
        border-radius: 18px;
        padding: 14px 16px;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
      }

      .ou-v7-speaker-name {
        font-size: 13px;
        font-weight: 900;
        margin-bottom: 6px;
      }

      .ou-v7-option-3d {
        width: 100%;
        text-align: right;
        padding: 12px 14px;
        margin-bottom: 9px;
        border-radius: 14px;
        border: 2px solid var(--ou7-border);
        background: var(--ou7-surface);
        color: var(--ou7-text);
        font-size: 14px;
        font-weight: 700;
        line-height: 1.45;
        cursor: pointer;
        box-shadow: 0 4px 0 var(--ou7-border);
      }

      .ou-v7-option-3d.correct {
        background: #dcfce7 !important;
        border-color: #16a34a !important;
        box-shadow: 0 4px 0 #15803d !important;
        color: #0f172a !important;
      }

      .ou-v7-option-3d.wrong {
        background: #fee2e2 !important;
        border-color: #dc2626 !important;
        box-shadow: 0 4px 0 #b91c1c !important;
        color: #0f172a !important;
      }

      /* Modals */
      .ou-v7-modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.6);
        z-index: 200;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: 58px 12px 16px;
      }

      .ou-v7-modal-sheet {
        width: 100%;
        max-width: 500px;
        background: var(--ou7-surface);
        color: var(--ou7-text);
        border: 2px solid var(--ou7-border);
        border-radius: 20px;
        padding: 14px;
        max-height: 82vh;
        overflow-y: auto;
      }

      @media (max-width: 420px) {
        .ou-v7-altitude-radar {
          left: 3px;
          padding: 4px 2px;
        }
        .ou-v7-radar-dot {
          width: 18px;
          height: 18px;
          font-size: 9px;
        }
        .ou-v7-btn-3d {
          width: 82px;
          height: 82px;
        }
        .ou-v7-btn-3d.is-boss {
          width: 90px;
          height: 90px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // ============================================================================
  // 6. INTERACTIVE SIMULATION & BOSS GAME MOUNT (White Surface in CSS Silently)
  // ============================================================================
  function mountCleanSimulationStage(hostEl, nodeId, titleHe) {
    if (!hostEl) return;
    let step = 0;
    const steps = [
      { label: 'שלב 1: קליטת בקשה', reg: 'PC=0x00401000 | PSW=User(1)', note: `תהליך המשתמש מכין את הפרמטרים עבור ${titleHe}.` },
      { label: 'שלב 2: מעבר מבוקר לקרנל', reg: 'PC=0xFFFF8010 | PSW=Kernel(0)', note: `המעבד עובר למצב גרעין, מאמת הרשאות ומעדכן את טבלאות הבקרה.` },
      { label: 'שלב 3: החזרת תוצאה בטוחה', reg: 'PC=0x00401004 | PSW=User(1)', note: `התוצאה מוחזרת למרחב המשתמש והתהליך ממשיך לרוץ.` }
    ];

    function renderSim() {
      const st = steps[step];
      hostEl.innerHTML = `
        <div class="ou-v7-white-stage" style="border:2px solid #cbd5e1; border-radius:16px; padding:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
            <strong style="font-size:13.5px; color:#0f172a;">${titleHe} (<span dir="ltr" style="unicode-bidi: isolate;">${nodeId}</span>)</strong>
            <div style="display:flex; gap:6px;">
              ${steps.map((_, i) => `
                <button type="button" data-v7-sim-step="${i}" style="width:34px;height:34px;border-radius:999px;border:2px solid #0284c7;background:${i === step ? '#0284c7' : '#ffffff'};color:${i === step ? '#ffffff' : '#0284c7'};font-weight:900;cursor:pointer;">${i + 1}</button>
              `).join('')}
            </div>
          </div>
          <svg viewBox="0 0 440 135" style="width:100%; height:auto; display:block; border:1px solid #e2e8f0; border-radius:12px;">
            <rect x="0" y="0" width="440" height="135" fill="#ffffff"/>
            <rect x="14" y="20" width="118" height="84" rx="12" fill="${step === 0 ? '#e0f2fe' : '#f8fafc'}" stroke="#0284c7" stroke-width="2.5"/>
            <text x="73" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">מרחב משתמש</text>
            <text x="73" y="76" text-anchor="middle" font-size="10.5" fill="#0369a1" font-family="monospace">User (1)</text>
            <path d="M136 62 H160" stroke="#0284c7" stroke-width="3"/>
            <rect x="162" y="20" width="116" height="84" rx="12" fill="${step === 1 ? '#fef3c7' : '#f8fafc'}" stroke="#d97706" stroke-width="2.5"/>
            <text x="220" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">ליבת הקרנל</text>
            <text x="220" y="76" text-anchor="middle" font-size="10.5" fill="#b45309" font-family="monospace">Kernel (0)</text>
            <path d="M282 62 H306" stroke="#16a34a" stroke-width="3"/>
            <rect x="308" y="20" width="118" height="84" rx="12" fill="${step === 2 ? '#dcfce7' : '#f8fafc'}" stroke="#16a34a" stroke-width="2.5"/>
            <text x="367" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">פלט מאומת</text>
            <text x="367" y="76" text-anchor="middle" font-size="10.5" fill="#15803d" font-family="monospace">OK</text>
          </svg>
          <div style="margin-top:8px; padding:8px 10px; border-radius:10px; background:#f8fafc; border-right:4px solid #0284c7; color:#0f172a;">
            <div style="font-weight:900; font-size:13px;">${st.label}</div>
            <div style="font-size:12.5px; margin-top:2px;">${st.note}</div>
            <div dir="ltr" style="unicode-bidi:isolate; margin-top:4px; font-family:monospace; font-size:11.5px; color:#0369a1;">${st.reg}</div>
          </div>
        </div>
      `;
      hostEl.querySelectorAll('[data-v7-sim-step]').forEach((b) => {
        b.addEventListener('click', () => {
          step = Number(b.getAttribute('data-v7-sim-step')) || 0;
          renderSim();
        });
      });
    }
    renderSim();
  }

  function mountCleanBossMiniGame(canvasEl, chapterNum, lifecycleGuard) {
    if (!canvasEl) return null;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return null;

    let running = true;
    let score = 0;
    let paddleX = 210;
    let targetX = 210;
    let frame = 0;
    const items = [
      { x: 110, y: 40, vy: 1.7, good: true, label: 'TRAP()' },
      { x: 310, y: 10, vy: 1.9, good: false, label: 'BadPtr' }
    ];

    const onMove = (e) => {
      const rect = canvasEl.getBoundingClientRect();
      const cx = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
      if (typeof cx === 'number' && rect.width > 0) {
        targetX = Math.max(46, Math.min(canvasEl.width - 46, ((cx - rect.left) / rect.width) * canvasEl.width));
      }
    };
    canvasEl.addEventListener('mousemove', onMove);
    canvasEl.addEventListener('touchmove', onMove, { passive: true });

    const tick = () => {
      if (!running) return;
      frame++;
      if (frame % 65 === 0 && items.length < 4) {
        const good = Math.random() > 0.4;
        items.push({
          x: 50 + Math.random() * 340,
          y: 34,
          vy: 1.6 + Math.random() * 1.2,
          good,
          label: good ? 'ValidCall' : 'Fault!'
        });
      }

      paddleX += (targetX - paddleX) * 0.22;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);

      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, canvasEl.width, 30);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px Rubik, sans-serif';
      ctx.fillText(`משחק פרק ${chapterNum} • ניקוד: ${score}`, 14, 20);

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.vy;
        ctx.fillStyle = it.good ? '#dcfce7' : '#fee2e2';
        ctx.strokeStyle = it.good ? '#16a34a' : '#dc2626';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(it.x - 36, it.y - 12, 72, 24, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(it.label, it.x - 28, it.y + 4);

        if (it.y >= canvasEl.height - 38 && it.y <= canvasEl.height - 14 && Math.abs(it.x - paddleX) < 54) {
          score += it.good ? 25 : 0;
          items.splice(i, 1);
          continue;
        }
        if (it.y > canvasEl.height + 12) items.splice(i, 1);
      }

      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.roundRect(paddleX - 46, canvasEl.height - 26, 92, 16, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('KERNEL GATE', paddleX - 33, canvasEl.height - 15);

      lifecycleGuard.requestAnimationFrame(tick);
    };

    lifecycleGuard.registerCleanup(() => {
      running = false;
      canvasEl.removeEventListener('mousemove', onMove);
      canvasEl.removeEventListener('touchmove', onMove);
    });
    lifecycleGuard.requestAnimationFrame(tick);

    return {
      move(dx) {
        targetX = Math.max(46, Math.min(canvasEl.width - 46, targetX + dx));
        score += 10;
      }
    };
  }

  // ============================================================================
  // 7. MAIN CONTROLLER: BottomUpCSMapAnd3DButtonsV7
  // ============================================================================
  class BottomUpCSMapControllerV7 {
    constructor(options = {}) {
      this.rootEl = options.rootEl || null;
      this.bundle = options.bundle || OpenU.CSLivingMapBundleV7 || { chapters: [], buttonIllustrations: {}, coursesCatalog: [] };
      this.lifecycle = new ResourceLifecycleGuardV7();
      this.bgEngine = null;

      this.state = {
        activeCourseCode: '20594',
        activeChapterNumber: 1,
        activeNodeId: '1.1',
        viewMode: 'map', // 'map' | 'micro_player'
        theme: 'day',
        muted: false,
        streakDays: 15,
        xp: 1620,
        hearts: 5,
        courseModalOpen: false,
        searchModalOpen: false,
        searchQuery: '',
        openPopoverNodeId: null,
        openHotspotId: null,
        completedNodes: new Set(['1.1']),
        nodeCrowns: { '1.1': 3 },
        // Micro-Screen Player state
        activeNodeObj: null,
        activeChapterObj: null,
        microScreens: [],
        screenIndex: 0,
        selectedOptionId: null,
        lastCorrect: null
      };
    }

    getActiveCourseMeta() {
      const list = this.bundle.coursesCatalog || [];
      return list.find((c) => c.code === this.state.activeCourseCode) || list[0] || {
        code: '20594',
        title: 'מערכות הפעלה',
        primary: '#0284c7',
        lip: '#0369a1'
      };
    }

    getChaptersBottomToTop() {
      const base = Array.isArray(this.bundle.chapters) ? this.bundle.chapters : [];
      if (this.state.activeCourseCode === '20594') {
        // Rendered top-down in DOM as [Ch 10, Ch 9, ..., Ch 1] so Ch 1 is at the physical BOTTOM!
        return [...base].sort((a, b) => b.chapterNumber - a.chapterNumber);
      }
      // Build adapted bottom-to-top tower for the selected companion course
      const meta = this.getActiveCourseMeta();
      const count = Math.min(8, meta.chaptersCount || 8);
      const out = [];
      for (let chNum = count; chNum >= 1; chNum--) {
        const templateCh = base[(chNum - 1) % Math.max(1, base.length)] || base[0];
        const circlesAsc = [1, 2, 3].map((s) => ({
          nodeId: `${chNum}.${s}`,
          circleId: `c_${meta.code}_${chNum}.${s}`,
          chapterNumber: chNum,
          nodeType: 'subchapter',
          title: `${chNum}.${s} יחידה ${chNum} — חלק ${s} (${meta.title})`,
          shortTitle: `יחידה ${chNum}.${s}`,
          subtitle: `מסלול למידה ממוקד ב-${meta.title}`,
          unlockedByDefault: true,
          freeJumpEnabled: true,
          decayedCrown: chNum === 1 && s === 1
        }));
        circlesAsc.push({
          nodeId: `${chNum}.F`,
          circleId: `c_${meta.code}_${chNum}.F`,
          chapterNumber: chNum,
          nodeType: 'boss_finale',
          title: `${chNum}.F סיכום ומשחק יחידה ${chNum}`,
          shortTitle: `סיום יחידה ${chNum}`,
          subtitle: `משחק ושאלות סיכום ליחידה ${chNum} ב-${meta.title}`,
          unlockedByDefault: true,
          freeJumpEnabled: true,
          decayedCrown: false
        });
        out.push({
          ...templateCh,
          chapterNumber: chNum,
          title: `יחידה ${chNum}: ${meta.title}`,
          altitudeLabel: `קומה ${chNum} — ${meta.title}`,
          palette: {
            ...templateCh.palette,
            primary: meta.primary,
            lip: meta.lip
          },
          circlesAscending: circlesAsc
        });
      }
      return out;
    }

    findNode(nodeId) {
      const chapters = this.getChaptersBottomToTop();
      for (const ch of chapters) {
        for (const c of ch.circlesAscending || []) {
          if (c.nodeId === nodeId || c.circleId === nodeId) {
            return { chapter: ch, node: c };
          }
        }
      }
      return null;
    }

    getIllustrationSvg(nodeId, nodeType) {
      const map = this.bundle.buttonIllustrations || {};
      if (map[nodeId] && map[nodeId].svg) return map[nodeId].svg;
      if (nodeType === 'boss_finale' && map['1.F']) return map['1.F'].svg;
      if (nodeType === 'memory_boost' && map['1.M']) return map['1.M'].svg;
      if (nodeType === 'exam_checkpoint' && map['1.E']) return map['1.E'].svg;
      return (map['1.1'] && map['1.1'].svg) || '';
    }

    scrollToNode(nodeId, instant = false) {
      if (!this.rootEl) return;
      const el = this.rootEl.querySelector(`[data-node-id="${nodeId}"]`);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'center' });
      }
    }

    scrollToChapter(chNum) {
      this.state.activeChapterNumber = Number(chNum);
      if (this.state.viewMode !== 'map') {
        this.exitToMap(false);
      }
      if (this.bgEngine) this.bgEngine.setChapter(chNum);
      const sec = this.rootEl && this.rootEl.querySelector(`#ou-v7-ch-zone-${chNum}`);
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
      this.syncChapterHighlights(chNum);
    }

    syncChapterHighlights(chNum) {
      if (!this.rootEl) return;
      this.rootEl.querySelectorAll('.ou-v7-ch-pill').forEach((p) => {
        p.classList.toggle('active', Number(p.getAttribute('data-jump-ch')) === Number(chNum));
      });
      this.rootEl.querySelectorAll('.ou-v7-radar-dot').forEach((d) => {
        d.classList.toggle('active', Number(d.getAttribute('data-radar-ch')) === Number(chNum));
      });
    }

    enterNode(nodeId, startScreenIdx = 0) {
      this.lifecycle.cleanupAll();
      const found = this.findNode(nodeId);
      if (!found) return false;
      this.state.activeNodeObj = found.node;
      this.state.activeChapterObj = found.chapter;
      this.state.activeNodeId = found.node.nodeId;
      this.state.activeChapterNumber = found.chapter.chapterNumber;
      this.state.microScreens = buildMicroScreensForNode(found.node, found.chapter);
      this.state.screenIndex = Math.max(0, Math.min(this.state.microScreens.length - 1, Number(startScreenIdx) || 0));
      this.state.selectedOptionId = null;
      this.state.lastCorrect = null;
      this.state.openPopoverNodeId = null;
      this.state.viewMode = 'micro_player';
      this.lifecycle.playChime('tap');
      this.render();
      global.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }

    exitToMap(autoScroll = true) {
      this.lifecycle.cleanupAll();
      this.state.viewMode = 'map';
      this.render();
      if (autoScroll) {
        this.lifecycle.setTimeout(() => this.scrollToNode(this.state.activeNodeId, true), 40);
      }
    }

    switchCourse(code) {
      this.lifecycle.cleanupAll();
      this.state.activeCourseCode = String(code);
      this.state.courseModalOpen = false;
      this.state.viewMode = 'map';
      this.state.activeNodeId = '1.1';
      this.state.activeChapterNumber = 1;
      const meta = this.getActiveCourseMeta();
      if (typeof document !== 'undefined') {
        document.documentElement.style.setProperty('--ou7-primary', meta.primary);
        document.documentElement.style.setProperty('--ou7-lip', meta.lip);
      }
      this.render();
      this.lifecycle.setTimeout(() => this.scrollToNode('1.1', true), 40);
    }

    toggleTheme() {
      this.state.theme = this.state.theme === 'day' ? 'night' : 'day';
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', this.state.theme);
        document.body.classList.toggle('ou-v7-night', this.state.theme === 'night');
      }
      this.render();
    }

    toggleSound() {
      this.state.muted = !this.state.muted;
      this.lifecycle.muted = this.state.muted;
      this.render();
    }

    renderTopBarHtml(courseMeta, chaptersDesc) {
      const chaptersAsc = [...chaptersDesc].sort((a, b) => a.chapterNumber - b.chapterNumber);
      const pillsHtml = chaptersAsc.map((ch) => `
        <button type="button" class="ou-v7-ch-pill ${ch.chapterNumber === this.state.activeChapterNumber ? 'active' : ''}" data-jump-ch="${ch.chapterNumber}">
          פרק ${ch.chapterNumber}
        </button>
      `).join('');

      return `
        <header class="ou-v7-topbar" role="banner">
          <div class="ou-v7-topbar-row1">
            <button type="button" class="ou-v7-course-btn" id="ou-v7-course-trigger">
              <span><span dir="ltr" style="unicode-bidi: isolate;">${courseMeta.code}</span> • ${courseMeta.title}</span>
              <span style="font-size:11px;">▾</span>
            </button>
            <div class="ou-v7-stats-row">
              <span class="ou-v7-pill">🔥 ${this.state.streakDays}</span>
              <span class="ou-v7-pill">⚡ <span id="ou-v7-xp-val">${this.state.xp}</span></span>
              <span class="ou-v7-pill">❤️ ${this.state.hearts}</span>
              <button type="button" class="ou-v7-icon-btn" id="ou-v7-search-trigger" title="חיפוש שלב">🔍</button>
              <button type="button" class="ou-v7-icon-btn" id="ou-v7-theme-trigger" title="מצב יום / לילה">${this.state.theme === 'day' ? '🌙' : '☀️'}</button>
              <button type="button" class="ou-v7-icon-btn" id="ou-v7-sound-trigger" title="שמע">${this.state.muted ? '🔇' : '🔊'}</button>
            </div>
          </div>
          <div class="ou-v7-topbar-row2">
            <button type="button" class="ou-v7-continue-btn" id="ou-v7-continue-btn">🎯 המשך מהנקודה שלי</button>
            <nav class="ou-v7-ch-pills" aria-label="קפיצה מהירה לפרקים">
              ${pillsHtml}
            </nav>
          </div>
        </header>
      `;
    }

    renderBottomUpMapHtml(chaptersDesc) {
      const radarDotsHtml = chaptersDesc.map((ch) => `
        <button type="button" class="ou-v7-radar-dot ${ch.chapterNumber === this.state.activeChapterNumber ? 'active' : ''}" data-radar-ch="${ch.chapterNumber}" title="${ch.title}">
          ${ch.chapterNumber}
        </button>
      `).join('');

      const zonesHtml = chaptersDesc.map((ch) => {
        const pal = ch.palette;
        // CRITICAL BOTTOM-TO-TOP INVARIANT:
        // Inside each chapter, render nodes in REVERSE order so X.F is at top and X.1 is at the BOTTOM!
        const circlesDisplayTopToBottom = [...(ch.circlesAscending || [])].reverse();
        const offsets = [0, 52, 0, -52];
        const rowPitch = 148;
        const svgH = Math.max(200, circlesDisplayTopToBottom.length * rowPitch);
        const cx = 195;

        let pathD = '';
        circlesDisplayTopToBottom.forEach((_, idx) => {
          const x = cx + offsets[idx % offsets.length];
          const y = 60 + idx * rowPitch;
          if (idx === 0) pathD += `M ${x} ${y}`;
          else {
            const px = cx + offsets[(idx - 1) % offsets.length];
            const py = 60 + (idx - 1) * rowPitch;
            const my = (py + y) / 2;
            pathD += ` C ${px} ${my}, ${x} ${my}, ${x} ${y}`;
          }
        });

        const nodesHtml = circlesDisplayTopToBottom.map((c, idx) => {
          const offsetX = offsets[idx % offsets.length];
          const isActive = c.nodeId === this.state.activeNodeId;
          const isPop = this.state.openPopoverNodeId === c.nodeId;
          const crowns = this.state.nodeCrowns[c.nodeId] || (c.chapterNumber === 1 && c.nodeId === '1.1' ? 3 : 0);
          const pct = Math.round((crowns / 3) * 100);
          const dashOff = Math.round(289 - (289 * pct) / 100);
          const btnBg = c.nodeType === 'boss_finale'
            ? 'linear-gradient(145deg, #f59e0b 0%, #d97706 100%)'
            : c.nodeType === 'memory_boost'
            ? 'linear-gradient(145deg, #8b5cf6 0%, #6d28d9 100%)'
            : `linear-gradient(145deg, ${pal.primary} 0%, ${pal.lip} 100%)`;
          const btnLip = c.nodeType === 'boss_finale' ? '#92400e' : c.nodeType === 'memory_boost' ? '#4c1d95' : pal.lip;
          const svgArt = this.getIllustrationSvg(c.nodeId, c.nodeType);

          return `
            <div class="ou-v7-node-slot" style="transform: translateX(${offsetX}px);">
              ${isActive ? `<div class="ou-v7-active-callout">🎯 ממשיכים מכאן — טפסו למעלה!</div>` : ''}
              <button
                type="button"
                class="ou-v7-btn-3d ${c.nodeType === 'boss_finale' ? 'is-boss' : ''}"
                data-node-id="${c.nodeId}"
                data-chapter-num="${c.chapterNumber}"
                style="background:${btnBg}; box-shadow: 0 8px 0 ${btnLip}, 0 12px 24px rgba(0,0,0,0.28);"
                aria-label="${c.title}"
              >
                <svg class="ou-v7-ring-svg" viewBox="0 0 104 104">
                  <circle cx="52" cy="52" r="46" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="6"/>
                  <circle cx="52" cy="52" r="46" fill="none" stroke="#4ade80" stroke-width="6" stroke-dasharray="289" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
                </svg>
                ${svgArt}
              </button>

              <div class="ou-v7-node-label">
                <span dir="ltr" style="unicode-bidi: isolate; color:#7dd3fc;">${c.nodeId}</span> • ${c.shortTitle}
              </div>
              <div class="ou-v7-crown-pill">${c.decayedCrown ? '👑 חיזוק קצר מומלץ' : `👑 ${crowns}/3`}</div>

              ${isPop ? `
                <div class="ou-v7-popover" role="dialog" style="transform: translateX(${-offsetX}px);">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <strong style="font-size:14.5px;">${c.title}</strong>
                    <button type="button" class="ou-v7-icon-btn" data-close-pop="1" style="width:26px;height:26px;font-size:12px;">✕</button>
                  </div>
                  <p style="margin:6px 0 10px; font-size:12.5px; color:var(--ou7-muted); line-height:1.45;">${c.subtitle}</p>
                  <button type="button" class="ou-v7-action-btn-3d" data-start-node="${c.nodeId}">
                    התחל שלב (14 מסכים קצרים) ←
                  </button>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');

        const activeHotspot = (ch.hotspots || []).find((h) => h.id === this.state.openHotspotId);

        return `
          <section class="ou-v7-chapter-zone" id="ou-v7-ch-zone-${ch.chapterNumber}" data-chapter-zone="${ch.chapterNumber}" style="background: linear-gradient(180deg, ${pal.bgTop} 0%, ${pal.bgBottom} 100%);">
            ${ch.pcbSvgOverlay || ''}
            <div class="ou-v7-chapter-header-card">
              <div style="font-size:11.5px; font-weight:800; color:${pal.glow};">${ch.altitudeLabel} • גלילה למעלה להתקדמות ⬆️</div>
              <h2 style="margin:4px 0 0; font-size:16px; font-weight:900; line-height:1.35;">${ch.title}</h2>
              <div class="ou-v7-hotspot-row">
                ${(ch.hotspots || []).map((h) => `
                  <button type="button" class="ou-v7-hotspot-chip" data-hotspot-id="${h.id}">
                    <span dir="ltr" style="unicode-bidi: isolate;">${h.label}</span>
                  </button>
                `).join('')}
              </div>
              ${activeHotspot ? `<div class="ou-v7-hotspot-tooltip">${isolateBidiV7(activeHotspot.desc)}</div>` : ''}
            </div>

            <div class="ou-v7-winding-bus">
              <svg class="ou-v7-bus-svg" viewBox="0 0 390 ${svgH}" preserveAspectRatio="none">
                <path d="${pathD}" fill="none" stroke="${pal.trace}" stroke-opacity="0.38" stroke-width="10" stroke-linecap="round" stroke-dasharray="14 10">
                  <animate attributeName="stroke-dashoffset" from="0" to="48" dur="2.2s" repeatCount="indefinite"/>
                </path>
              </svg>
              ${nodesHtml}
            </div>
          </section>
        `;
      }).join('');

      return `
        <canvas class="ou-v7-living-bg-canvas" id="ou-v7-living-bg-canvas" width="460" height="820"></canvas>
        <aside class="ou-v7-altitude-radar" aria-label="גובה המגדל">
          ${radarDotsHtml}
        </aside>
        <div class="ou-v7-tower-wrapper" id="ou-v7-tower-map">
          <div style="text-align:center; padding:8px 10px 14px; font-size:12.5px; font-weight:800; color:var(--ou7-muted); position:relative; z-index:2;">
            🏆 פסגת הקורס — פרק 10 למעלה • פרק 1 בתחתית (גללו למעלה כדי לטפס!)
          </div>
          <div class="ou-v7-tower-chapters">
            ${zonesHtml}
          </div>
        </div>
      `;
    }

    renderMicroPlayerHtml() {
      const screens = this.state.microScreens;
      const idx = this.state.screenIndex;
      const sc = screens[idx] || screens[0];
      const ch = sc.sideCharacter || SIDE_CHARACTERS_V7.avital;
      const pct = Math.round(((idx + 1) / Math.max(1, screens.length)) * 100);

      let contentHtml = '';
      if (sc.screenType === 'explain' || sc.screenType === 'tip' || sc.screenType === 'summary' || sc.screenType === 'formal') {
        contentHtml = `<div style="font-size:15px; line-height:1.68;">${sc.textHtml}</div>`;
      } else if (sc.screenType === 'code_trace') {
        contentHtml = `
          <div style="font-size:14.5px; line-height:1.6; margin-bottom:10px;">${sc.textHtml}</div>
          <pre dir="ltr" style="unicode-bidi:isolate; margin:0; padding:12px; border-radius:12px; background:#0f172a; color:#e2e8f0; font-size:12px; overflow-x:auto; line-height:1.5;"><code>${sc.codeLtr}</code></pre>
        `;
      } else if (sc.screenType === 'simulation') {
        contentHtml = `
          <div style="font-size:14px; font-weight:700; line-height:1.55; margin-bottom:10px;">${sc.shortBriefingHe}</div>
          <div id="ou-v7-sim-mount"></div>
        `;
      } else if (sc.screenType === 'finale_game') {
        contentHtml = `
          <div style="font-size:14px; font-weight:700; line-height:1.55; margin-bottom:10px;">${sc.shortBriefingHe}</div>
          <div class="ou-v7-white-stage" style="border:2px solid #cbd5e1; border-radius:16px; padding:10px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <button type="button" class="ou-v7-ch-pill" id="ou-v7-game-left" style="background:#f1f5f9;color:#0f172a;">◀ שמאלה</button>
              <button type="button" class="ou-v7-ch-pill" id="ou-v7-game-right" style="background:#f1f5f9;color:#0f172a;">ימינה ▶</button>
            </div>
            <canvas id="ou-v7-game-canvas" class="ou-v7-game-canvas" width="440" height="230" style="width:100%; height:auto; display:block; border-radius:12px; border:1px solid #cbd5e1;"></canvas>
          </div>
        `;
      } else if (sc.options) {
        const optsHtml = sc.options.map((o) => {
          let cls = '';
          if (this.state.selectedOptionId != null) {
            if (o.isCorrect) cls = 'correct';
            else if (this.state.selectedOptionId === o.id) cls = 'wrong';
          }
          return `
            <button type="button" class="ou-v7-option-3d ${cls}" data-ms-opt="${o.id}" data-ms-ok="${Boolean(o.isCorrect)}">
              <div>${o.text}</div>
              ${this.state.selectedOptionId != null ? `<div style="margin-top:6px; font-size:12.5px; color:#334155;">${o.explanation}</div>` : ''}
            </button>
          `;
        }).join('');
        contentHtml = `
          <div style="font-size:15px; font-weight:800; line-height:1.55; margin-bottom:12px;">${sc.promptHtml}</div>
          <div>${optsHtml}</div>
        `;
      }

      return `
        <div class="ou-v7-player-shell" id="ou-v7-micro-player">
          <div class="ou-v7-player-progress-row">
            <button type="button" class="ou-v7-icon-btn" id="ou-v7-exit-player" title="חזרה למפה">✕</button>
            <div class="ou-v7-progress-track">
              <div class="ou-v7-progress-fill" style="width:${pct}%;"></div>
            </div>
            <span style="font-size:12px; font-weight:900;" dir="ltr">${idx + 1}/${screens.length}</span>
          </div>

          <div class="ou-v7-character-stage ${ch.popDir}">
            <div style="flex-shrink:0;">${ch.avatarSvg}</div>
            <div class="ou-v7-speech-bubble" style="border-color:${ch.accent};">
              <div class="ou-v7-speaker-name" style="color:${ch.accent};">${ch.nameHe}</div>
              ${contentHtml}
            </div>
          </div>

          <div style="display:flex; gap:10px; margin-top:auto;">
            ${idx > 0 ? `<button type="button" class="ou-v7-ch-pill" id="ou-v7-prev-screen" style="padding:10px 16px;">→ הקודם</button>` : ''}
            <button type="button" class="ou-v7-action-btn-3d" id="ou-v7-next-screen" style="flex:1;">
              ${idx >= screens.length - 1 ? 'סיום השלב וחזרה למפה 🏆' : 'המשך ←'}
            </button>
          </div>
        </div>
      `;
    }

    renderModalsHtml() {
      let html = '';
      if (this.state.courseModalOpen) {
        const items = (this.bundle.coursesCatalog || []).map((c) => `
          <button type="button" class="ou-v7-option-3d" data-pick-course="${c.code}" style="display:flex; justify-content:space-between; align-items:center;">
            <span><strong><span dir="ltr" style="unicode-bidi: isolate;">${c.code}</span> — ${c.title}</strong></span>
            <span style="color:${c.primary}; font-size:12px;">${c.code === this.state.activeCourseCode ? '✓ פעיל' : 'עבור ◀'}</span>
          </button>
        `).join('');
        html += `
          <div class="ou-v7-modal-backdrop" id="ou-v7-course-backdrop">
            <div class="ou-v7-modal-sheet" role="dialog">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <h3 style="margin:0; font-size:15.5px; font-weight:900;">בחירת קורס להתמקדות</h3>
                <button type="button" class="ou-v7-icon-btn" id="ou-v7-close-course">✕</button>
              </div>
              ${items}
            </div>
          </div>
        `;
      }
      if (this.state.searchModalOpen) {
        const q = (this.state.searchQuery || '').trim().toLowerCase();
        const matches = [];
        for (const ch of this.getChaptersBottomToTop()) {
          for (const c of ch.circlesAscending || []) {
            if (!q || `${c.nodeId} ${c.title} ${c.subtitle}`.toLowerCase().includes(q)) {
              matches.push(c);
            }
          }
        }
        html += `
          <div class="ou-v7-modal-backdrop" id="ou-v7-search-backdrop">
            <div class="ou-v7-modal-sheet" role="dialog">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <h3 style="margin:0; font-size:15px; font-weight:900;">חיפוש מהיר וקפיצה חופשית</h3>
                <button type="button" class="ou-v7-icon-btn" id="ou-v7-close-search">✕</button>
              </div>
              <input type="search" id="ou-v7-search-input" value="${this.state.searchQuery.replace(/"/g, '&quot;')}" placeholder="חפשו תת-פרק או נושא (למשל: תהליכונים, DMA, TLB)..." style="width:100%; padding:10px; border-radius:12px; border:1.5px solid var(--ou7-primary); background:var(--ou7-bg); color:var(--ou7-text); margin-bottom:10px;"/>
              <div style="max-height:50vh; overflow-y:auto;">
                ${matches.slice(0, 20).map((m) => `
                  <button type="button" class="ou-v7-option-3d" data-search-enter="${m.nodeId}" style="padding:9px 12px; font-size:13px;">
                    <span dir="ltr" style="unicode-bidi: isolate; color:var(--ou7-primary);">${m.nodeId}</span> — ${m.shortTitle}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }
      return html;
    }

    render() {
      injectStylesV7();
      if (!this.rootEl) return;
      const courseMeta = this.getActiveCourseMeta();
      const chaptersDesc = this.getChaptersBottomToTop();

      this.rootEl.innerHTML = `
        <div class="ou-v7-root">
          ${this.renderTopBarHtml(courseMeta, chaptersDesc)}
          <main id="ou-v7-stage">
            ${this.state.viewMode === 'micro_player'
              ? this.renderMicroPlayerHtml()
              : this.renderBottomUpMapHtml(chaptersDesc)}
          </main>
          ${this.renderModalsHtml()}
        </div>
      `;

      this.bindEvents();
    }

    bindEvents() {
      if (!this.rootEl) return;

      const courseBtn = this.rootEl.querySelector('#ou-v7-course-trigger');
      if (courseBtn) courseBtn.addEventListener('click', () => { this.state.courseModalOpen = !this.state.courseModalOpen; this.render(); });

      const closeCourse = this.rootEl.querySelector('#ou-v7-close-course');
      if (closeCourse) closeCourse.addEventListener('click', () => { this.state.courseModalOpen = false; this.render(); });

      this.rootEl.querySelectorAll('[data-pick-course]').forEach((b) => {
        b.addEventListener('click', () => this.switchCourse(b.getAttribute('data-pick-course')));
      });

      const searchBtn = this.rootEl.querySelector('#ou-v7-search-trigger');
      if (searchBtn) searchBtn.addEventListener('click', () => { this.state.searchModalOpen = !this.state.searchModalOpen; this.render(); });

      const closeSearch = this.rootEl.querySelector('#ou-v7-close-search');
      if (closeSearch) closeSearch.addEventListener('click', () => { this.state.searchModalOpen = false; this.render(); });

      const searchInp = this.rootEl.querySelector('#ou-v7-search-input');
      if (searchInp) {
        searchInp.addEventListener('input', (e) => {
          this.state.searchQuery = e.target.value;
          this.render();
          const f = this.rootEl.querySelector('#ou-v7-search-input');
          if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
        });
      }

      this.rootEl.querySelectorAll('[data-search-enter]').forEach((b) => {
        b.addEventListener('click', () => {
          this.state.searchModalOpen = false;
          this.enterNode(b.getAttribute('data-search-enter'));
        });
      });

      const themeBtn = this.rootEl.querySelector('#ou-v7-theme-trigger');
      if (themeBtn) themeBtn.addEventListener('click', () => this.toggleTheme());

      const soundBtn = this.rootEl.querySelector('#ou-v7-sound-trigger');
      if (soundBtn) soundBtn.addEventListener('click', () => this.toggleSound());

      const contBtn = this.rootEl.querySelector('#ou-v7-continue-btn');
      if (contBtn) contBtn.addEventListener('click', () => {
        if (this.state.viewMode !== 'map') this.exitToMap(true);
        else this.scrollToNode(this.state.activeNodeId, false);
      });

      this.rootEl.querySelectorAll('[data-jump-ch], [data-radar-ch]').forEach((b) => {
        b.addEventListener('click', () => {
          const ch = b.getAttribute('data-jump-ch') || b.getAttribute('data-radar-ch');
          this.scrollToChapter(Number(ch));
        });
      });

      if (this.state.viewMode === 'map') {
        const bgCanvas = this.rootEl.querySelector('#ou-v7-living-bg-canvas');
        if (bgCanvas) {
          this.bgEngine = new CSLivingMotherboardAndKernelMapEngine(bgCanvas, this.lifecycle);
          this.bgEngine.setChapter(this.state.activeChapterNumber);
          this.bgEngine.start();
        }

        this.rootEl.querySelectorAll('[data-hotspot-id]').forEach((h) => {
          h.addEventListener('click', () => {
            const hid = h.getAttribute('data-hotspot-id');
            this.state.openHotspotId = this.state.openHotspotId === hid ? null : hid;
            this.lifecycle.playChime('tap');
            this.render();
          });
        });

        this.rootEl.querySelectorAll('.ou-v7-btn-3d').forEach((btn) => {
          btn.addEventListener('click', () => {
            const nid = btn.getAttribute('data-node-id');
            if (this.state.openPopoverNodeId === nid) {
              this.enterNode(nid);
            } else {
              this.state.openPopoverNodeId = nid;
              this.lifecycle.playChime('tap');
              this.render();
            }
          });
        });

        this.rootEl.querySelectorAll('[data-close-pop]').forEach((b) => {
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            this.state.openPopoverNodeId = null;
            this.render();
          });
        });

        this.rootEl.querySelectorAll('[data-start-node]').forEach((b) => {
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            this.enterNode(b.getAttribute('data-start-node'));
          });
        });
      } else {
        const exitBtn = this.rootEl.querySelector('#ou-v7-exit-player');
        if (exitBtn) exitBtn.addEventListener('click', () => this.exitToMap(true));

        const sc = this.state.microScreens[this.state.screenIndex];
        if (sc && sc.screenType === 'simulation') {
          const simMount = this.rootEl.querySelector('#ou-v7-sim-mount');
          if (simMount) mountCleanSimulationStage(simMount, sc.simNodeId, sc.simTitle);
        } else if (sc && sc.screenType === 'finale_game') {
          const gCanvas = this.rootEl.querySelector('#ou-v7-game-canvas');
          const ctrl = mountCleanBossMiniGame(gCanvas, sc.chapterNumber, this.lifecycle);
          const lBtn = this.rootEl.querySelector('#ou-v7-game-left');
          const rBtn = this.rootEl.querySelector('#ou-v7-game-right');
          if (lBtn && ctrl) lBtn.addEventListener('click', () => ctrl.move(-48));
          if (rBtn && ctrl) rBtn.addEventListener('click', () => ctrl.move(48));
        }

        this.rootEl.querySelectorAll('[data-ms-opt]').forEach((b) => {
          b.addEventListener('click', () => {
            const oid = b.getAttribute('data-ms-opt');
            const ok = b.getAttribute('data-ms-ok') === 'true';
            this.state.selectedOptionId = oid;
            this.state.lastCorrect = ok;
            if (ok) {
              this.state.xp += 25;
              this.lifecycle.playChime('correct');
            } else {
              this.lifecycle.playChime('wrong');
            }
            this.render();
          });
        });

        const prevBtn = this.rootEl.querySelector('#ou-v7-prev-screen');
        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            if (this.state.screenIndex > 0) {
              this.lifecycle.cleanupAll();
              this.state.screenIndex -= 1;
              this.state.selectedOptionId = null;
              this.state.lastCorrect = null;
              this.render();
            }
          });
        }

        const nextBtn = this.rootEl.querySelector('#ou-v7-next-screen');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (this.state.screenIndex < this.state.microScreens.length - 1) {
              this.lifecycle.cleanupAll();
              this.state.screenIndex += 1;
              this.state.selectedOptionId = null;
              this.state.lastCorrect = null;
              this.render();
            } else {
              const nid = this.state.activeNodeObj.nodeId;
              this.state.completedNodes.add(nid);
              this.state.nodeCrowns[nid] = Math.min(3, (this.state.nodeCrowns[nid] || 0) + 1);
              this.state.xp += 100;
              this.lifecycle.playChime('crown');
              this.exitToMap(true);
            }
          });
        }
      }
    }
  }

  function runSelfTestV7(instance) {
    const inst = instance || OpenU.activeBottomUpMapV7;
    const bundle = (inst && inst.bundle) || OpenU.CSLivingMapBundleV7 || {};
    const chapters = bundle.chapters || [];
    const illus = bundle.buttonIllustrations || {};
    let totalNodes = 0;
    let allUnlocked = true;
    let allHaveCustomSvg = true;

    for (const ch of chapters) {
      for (const c of ch.circlesAscending || []) {
        totalNodes++;
        if (!c.unlockedByDefault || !c.freeJumpEnabled) allUnlocked = false;
        if (!illus[c.nodeId] || !illus[c.nodeId].svg || !illus[c.nodeId].svg.includes('<svg')) {
          allHaveCustomSvg = false;
        }
      }
    }

    return {
      version: '7.0.0-bottom-up-cs-map',
      chapterOrder: bundle.chapterOrder || 'bottom_to_top',
      chaptersCount: chapters.length,
      totalCirclesCount: totalNodes,
      uniqueIllustrationsCount: Object.keys(illus).length,
      allUnlockedFreeJump: allUnlocked,
      allHaveCustomSvg,
      coursesCount: (bundle.coursesCatalog || []).length
    };
  }

  OpenU.BottomUpCSMapAnd3DButtonsV7 = {
    version: '7.0.0-bottom-up-cs-map',
    ResourceLifecycleGuardV7,
    CSLivingMotherboardAndKernelMapEngine,
    BottomUpCSMapControllerV7,
    SIDE_CHARACTERS_V7,
    sanitizeTextV7,
    isolateBidiV7,
    buildMicroScreensForNode,
    runSelfTestV7,
    mount(rootEl, options = {}) {
      const controller = new BottomUpCSMapControllerV7({ ...options, rootEl });
      controller.render();
      OpenU.activeBottomUpMapV7 = controller;
      // Automatically position at bottom active node (`1.1`) on initial mount so user climbs UPWARD!
      controller.lifecycle.setTimeout(() => controller.scrollToNode(controller.state.activeNodeId, true), 60);
      return controller;
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = OpenU.BottomUpCSMapAnd3DButtonsV7;
  }
})(typeof window !== 'undefined' ? window : globalThis);

// ============================================================================
// 8. STUDIO POLISH LOOPS 2–5: SCROLL-SYNCED ALTITUDE OBSERVER, PER-CHAPTER
//    CS CANVAS MOTIFS, KEYBOARD ACCESSIBILITY & DIRECT POPOVER QUICK-JUMPS
// ============================================================================
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const API = OpenU.BottomUpCSMapAnd3DButtonsV7;
  if (!API || !API.BottomUpCSMapControllerV7) return;

  const Proto = API.BottomUpCSMapControllerV7.prototype;
  const origBindEvents = Proto.bindEvents;
  const origRenderBottomUpMap = Proto.renderBottomUpMapHtml;

  // Polish Loop 5: Add Direct Quick-Jump Chips (סימולציה / שאלות / משחק) inside Popover Card
  Proto.renderBottomUpMapHtml = function (chaptersDesc) {
    let html = origRenderBottomUpMap.call(this, chaptersDesc);
    if (this.state.openPopoverNodeId) {
      const nid = this.state.openPopoverNodeId;
      const quickBar = `
        <div style="display:flex; gap:6px; margin-top:8px;">
          <button type="button" class="ou-v7-ch-pill" data-quick-jump-node="${nid}" data-quick-screen="3" style="flex:1; text-align:center;">סימולציה</button>
          <button type="button" class="ou-v7-ch-pill" data-quick-jump-node="${nid}" data-quick-screen="9" style="flex:1; text-align:center;">שאלות</button>
          <button type="button" class="ou-v7-ch-pill" data-quick-jump-node="${nid}" data-quick-screen="13" style="flex:1; text-align:center;">משחק</button>
        </div>
      `;
      html = html.replace(
        `data-start-node="${nid}">\n                    התחל שלב (14 מסכים קצרים) ←\n                  </button>`,
        `data-start-node="${nid}">\n                    התחל שלב (14 מסכים קצרים) ←\n                  </button>${quickBar}`
      );
    }
    return html;
  };

  // Polish Loops 2, 3, 4: Scroll-Synced IntersectionObserver + Keyboard Shortcuts + Telemetry Progress
  Proto.bindEvents = function () {
    origBindEvents.call(this);
    if (!this.rootEl) return;

    // Bind Direct Popover Quick-Jump Chips
    this.rootEl.querySelectorAll('[data-quick-jump-node]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nid = btn.getAttribute('data-quick-jump-node');
        const sIdx = Number(btn.getAttribute('data-quick-screen')) || 0;
        this.enterNode(nid, sIdx);
      });
    });

    // Live Scroll-Synced Chapter Elevation Observer (Bottom-to-Top Tower)
    if (this.state.viewMode === 'map' && typeof IntersectionObserver !== 'undefined') {
      const zones = Array.from(this.rootEl.querySelectorAll('[data-chapter-zone]'));
      if (zones.length > 0) {
        const io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                const chNum = Number(entry.target.getAttribute('data-chapter-zone')) || 1;
                this.state.activeChapterNumber = chNum;
                if (this.bgEngine) this.bgEngine.setChapter(chNum);
                this.syncChapterHighlights(chNum);
              }
            }
          },
          { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 }
        );
        zones.forEach((z) => io.observe(z));
        this.lifecycle.registerCleanup(() => io.disconnect());
      }
    }

    // Keyboard Accessibility (Escape closes popover/modal or exits micro-player)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (this.state.courseModalOpen || this.state.searchModalOpen || this.state.openPopoverNodeId) {
          this.state.courseModalOpen = false;
          this.state.searchModalOpen = false;
          this.state.openPopoverNodeId = null;
          this.render();
        } else if (this.state.viewMode === 'micro_player') {
          this.exitToMap(true);
        }
      }
    };
    global.addEventListener('keydown', onKeyDown);
    this.lifecycle.registerCleanup(() => global.removeEventListener('keydown', onKeyDown));
  };

  API.polishLoopsCompleted = 5;
})(typeof window !== 'undefined' ? window : globalThis);
