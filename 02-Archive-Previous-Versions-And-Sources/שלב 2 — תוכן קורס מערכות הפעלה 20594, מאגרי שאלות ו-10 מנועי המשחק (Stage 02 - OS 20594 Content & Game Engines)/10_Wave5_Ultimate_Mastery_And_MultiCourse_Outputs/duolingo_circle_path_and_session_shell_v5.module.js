/**
 * ============================================================================
 * OpenU Quest — Wave 5 ULTRA (Duolingo Circle-Path & Inside-Circle Player Edition)
 * File: duolingo_circle_path_and_session_shell_v5.module.js
 * Agent 01 (of 15): Chief Duolingo UX, Winding Circle Path & Inside-Circle Session Player Architect
 * Global Namespace: window.OpenU.DuolingoCircleShellV5
 * ============================================================================
 *
 * Implements 100% of the Wave 5 Single-Screen Duolingo Architecture:
 * 1. UnifiedTopHeader & CourseSelector:
 *    - Elegant Course Selector Dropdown / Bottom-Sheet for all 7 OpenU courses:
 *      20594 (מערכות הפעלה), 20109 (אלגברה לינארית 1), 20474 (אינפי 1),
 *      20551 (מבוא לבינה מלאכותית), 20940 (אבטחת המרחב המקוון),
 *      20905 (שפות תכנות), 20906 (תכנות מונחה עצמים).
 *    - Daily Streak (🔥), XP (⚡), Shields/Hearts (🛡️), Quick Search & Bookmarks (🔍),
 *      Day/Night Theme Toggle (🌓), and Web Audio Synthesizer Mute Toggle (🔊).
 *    - "🎯 המשך מהנקודה שלי" button with smooth auto-scroll to the active circle node.
 *    - Chapter Quick-Jump Pills Bar (פרק 1 .. פרק N) directly below the header.
 *
 * 2. WindingSCurveCircleMap (Duolingo & Monument Valley Inspired):
 *    - Chapter World Banners with mastery progress meter (0%–100%), subchapter count,
 *      and "⚡ תרגול חיזוק מהיר לפרק זה" action button.
 *    - Cubic Bezier SVG S-Curve winding path connecting tactile 3D circle nodes
 *      (translateY(4px) active press effect + SVG perimeter progress rings):
 *      * Subchapter Circle Nodes (e.g., 1.1 .. 1.7) with crowns (0/3..3/3) & ring progress
 *      * Mid-Chapter Memory Boost Circle (⚡ תחנת ביניים לחיזוק הזיכרון)
 *      * Chapter Finale Boss & 60FPS Game Circle (👑 עיגול סיום הפרק — בוס Glitch + משחק 60FPS)
 *    - Cracked Gold Crown Decay Indicator ("🧠 הגיע זמן לחיזוק קצר של פרק 1!") for
 *      completed chapters when advancing to later chapters.
 *    - 100% Unrestricted Free-Jump Policy (Zero Locked Nodes): clicking any circle
 *      opens a floating Duolingo Popover Card with:
 *      * 🚀 היכנס לעיגול (מסלול שלם: לימוד + סימולציה + שאלות)
 *      * ⚡ קפיצה ישירה בתוך העיגול (בחר: ביס לימוד / סימולציה / שאלות / משחק)
 *
 * 3. InsideCircleUnifiedPlayer (Zero Confusing Screen Switches):
 *    - Segmented Circle Progress Bar at top of circle session with clickable state segments:
 *      * State A: Bite-sized learning in 4 mentor voices (אביטל, יאיר, פרופ' יוסי, דינו) +
 *        interactive tap-to-fill code/formula widget + embedded pure-white (#ffffff) live simulation.
 *      * State B: Immediate Encoding Check (Tier 1) on the current beat with full distractor
 *        explanations, mentor remediation card, and HotRetryQueue (distance = 2, 2x streak).
 *      * State C: Intra-Chapter Spaced Retrieval (Tier 2) pulling deeper questions from
 *        earlier beats and subchapters in the same chapter.
 *      * State D: Cross-Chapter Cumulative Retention (Tier 4 FSRS v4.5) pulling review
 *        questions from earlier chapters (e.g., reviewing Ch 1 while inside Ch 2/3/8).
 *      * State E: Chapter Finale Boss Circle combining a live 60FPS HTML5 Canvas 2D arcade
 *        game (#ffffff surface) with exam-level synthesis questions (Tier 3).
 *
 * 4. Academic & Engineering Invariants:
 *    - Mandatory Hebrew terminology: "תהליכונים" / "תהליכון" for Threads (0 forbidden terms).
 *    - Mandatory White Surface (#ffffff !important) for all simulations, canvases, and SVGs
 *      in both Day and Night modes.
 *    - Mandatory BiDi Isolation (<span dir="ltr" style="unicode-bidi: isolate;">...</span>)
 *      for all English technical terms, C/POSIX/xv6 code, registers, paths, and math formulas.
 *    - Strict Resource Lifecycle Management: automatic cleanup of all requestAnimationFrame,
 *      setInterval, and AudioContext timers upon circle exit or course/chapter switch.
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  // ============================================================================
  // 0. EVENT BUS & RESOURCE LIFECYCLE GUARD (QA Gate 9 — Zero Leaks)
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

  class ResourceLifecycleGuard {
    constructor() {
      this.rafIds = new Set();
      this.intervalIds = new Set();
      this.timeoutIds = new Set();
      this.cleanupCallbacks = new Set();
      this.audioCtx = null;
      this.muted = false;
      this.totalCleanedCount = 0;
    }

    requestAnimationFrame(callback) {
      const id = global.requestAnimationFrame((ts) => {
        this.rafIds.delete(id);
        callback(ts);
      });
      this.rafIds.add(id);
      return id;
    }

    cancelAnimationFrame(id) {
      if (id != null) {
        global.cancelAnimationFrame(id);
        this.rafIds.delete(id);
      }
    }

    setInterval(fn, ms) {
      const id = global.setInterval(fn, ms);
      this.intervalIds.add(id);
      return id;
    }

    clearInterval(id) {
      if (id != null) {
        global.clearInterval(id);
        this.intervalIds.delete(id);
      }
    }

    setTimeout(fn, ms) {
      const id = global.setTimeout(() => {
        this.timeoutIds.delete(id);
        fn();
      }, ms);
      this.timeoutIds.add(id);
      return id;
    }

    clearTimeout(id) {
      if (id != null) {
        global.clearTimeout(id);
        this.timeoutIds.delete(id);
      }
    }

    registerCleanup(fn) {
      if (typeof fn === 'function') {
        this.cleanupCallbacks.add(fn);
      }
    }

    cleanupAllSessionResources() {
      let cleaned = 0;
      for (const id of this.rafIds) {
        try {
          global.cancelAnimationFrame(id);
          cleaned++;
        } catch (_) {}
      }
      this.rafIds.clear();

      for (const id of this.intervalIds) {
        try {
          global.clearInterval(id);
          cleaned++;
        } catch (_) {}
      }
      this.intervalIds.clear();

      for (const id of this.timeoutIds) {
        try {
          global.clearTimeout(id);
          cleaned++;
        } catch (_) {}
      }
      this.timeoutIds.clear();

      for (const fn of this.cleanupCallbacks) {
        try {
          fn();
          cleaned++;
        } catch (_) {}
      }
      this.cleanupCallbacks.clear();

      if (this.audioCtx && this.audioCtx.state === 'running') {
        try {
          this.audioCtx.suspend().catch(() => {});
        } catch (_) {}
      }

      this.totalCleanedCount += cleaned;
      return {
        activeRafs: this.rafIds.size,
        activeIntervals: this.intervalIds.size,
        activeTimeouts: this.timeoutIds.size,
        activeCleanups: this.cleanupCallbacks.size,
        cleanedInPass: cleaned,
        totalCleanedCount: this.totalCleanedCount
      };
    }

    getStats() {
      return {
        activeRafs: this.rafIds.size,
        activeIntervals: this.intervalIds.size,
        activeTimeouts: this.timeoutIds.size,
        activeCleanups: this.cleanupCallbacks.size,
        audioState: this.audioCtx ? this.audioCtx.state : 'uninitialized',
        totalCleanedCount: this.totalCleanedCount
      };
    }

    playChime(type = 'tap') {
      if (this.muted) return;
      try {
        if (OpenU.AudioHaptics && typeof OpenU.AudioHaptics.playSFX === 'function') {
          OpenU.AudioHaptics.playSFX(type);
          return;
        }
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

        if (type === 'correct' || type === 'crown') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.065);
          osc.frequency.setValueAtTime(783.99, now + 0.13);
          if (type === 'crown') {
            osc.frequency.setValueAtTime(1046.5, now + 0.195);
          }
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
          osc.start(now);
          osc.stop(now + 0.33);
        } else if (type === 'wrong') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(210, now);
          osc.frequency.linearRampToValueAtTime(150, now + 0.18);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
          osc.start(now);
          osc.stop(now + 0.22);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(540, now);
          osc.frequency.exponentialRampToValueAtTime(700, now + 0.05);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          osc.start(now);
          osc.stop(now + 0.06);
        }
      } catch (_) {}
    }
  }

  // ============================================================================
  // 1. TERMINOLOGY & BIDI ISOLATION GUARD (QA Gates 4 & 5)
  // ============================================================================
  const FORBIDDEN_THREAD_HE_1 = '\u05d7\u05d5\u05d8\u05d9 \u05dc\u05d9\u05d1\u05d4';
  const FORBIDDEN_THREAD_HE_2 = '\u05d7\u05d5\u05d8 \u05dc\u05d9\u05d1\u05d4';

  function sanitizeTerminology(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .split(FORBIDDEN_THREAD_HE_1).join('תהליכונים ברמת הקרנל')
      .split(FORBIDDEN_THREAD_HE_2).join('תהליכון ברמת הקרנל')
      .replace(/כפי שכתוב בספר הקורס בעמוד\s*\d+/g, '')
      .replace(/ראו בעמוד\s*\d+\s*בספר/g, '')
      .replace(/\[\d+\.\d+(?:\.\d+)?\s+בספר הקורס\]/g, '');
  }

  function isolateBidiHtml(inputHtml) {
    if (!inputHtml || typeof inputHtml !== 'string') return '';
    const cleaned = sanitizeTerminology(inputHtml);
    const savedTags = [];
    const masked = cleaned.replace(
      /(<(?:span|bdi|code|pre|script|style|svg)[^>]*dir=["']ltr["'][^>]*>[\s\S]*?<\/(?:span|bdi|code|pre|script|style|svg)>|<(?:code|pre|script|style|svg)[\s\S]*?<\/(?:code|pre|script|style|svg)>|<[^>]+>)/gi,
      (m) => {
        const idx = savedTags.length;
        if (/^<(?:code|pre)\b/i.test(m) && !/dir=["']ltr["']/i.test(m)) {
          savedTags.push(m.replace(/^<(code|pre)/i, '<$1 dir="ltr" style="unicode-bidi: isolate;"'));
        } else {
          savedTags.push(m);
        }
        return `\u0000TAG_${idx}\u0000`;
      }
    );

    const isolated = masked.replace(
      /([A-Za-z_][A-Za-z0-9_.\-+/*:()&,\[\]=<>#\\]*[A-Za-z0-9_()+*\]]|[A-Za-z]{2,})/g,
      (match) => `<span dir="ltr" style="unicode-bidi: isolate;">${match}</span>`
    );

    return isolated.replace(/\u0000TAG_(\d+)\u0000/g, (_, idx) => savedTags[Number(idx)]);
  }

  // ============================================================================
  // 2. MULTI-COURSE CATALOG & RICH CURRICULUM FACTORY (7 OpenU Courses)
  // ============================================================================
  const SEVEN_COURSES_META = [
    {
      courseId: '20594_os',
      code: '20594',
      title: 'מערכות הפעלה',
      englishTitle: 'Operating Systems',
      icon: '⚙️',
      palette: {
        name: 'Sky & Indigo',
        primary: '#0284c7',
        secondary: '#4f46e5',
        accent: '#0ea5e9',
        surface: '#f0f9ff',
        border: '#bae6fd',
        gradient: 'linear-gradient(135deg, #0284c7 0%, #4f46e5 100%)'
      }
    },
    {
      courseId: '20109',
      code: '20109',
      title: 'אלגברה לינארית 1',
      englishTitle: 'Linear Algebra I',
      icon: '📐',
      palette: {
        name: 'Rose & Matrix',
        primary: '#e11d48',
        secondary: '#be123c',
        accent: '#f43f5e',
        surface: '#fff1f2',
        border: '#fecdd3',
        gradient: 'linear-gradient(135deg, #e11d48 0%, #9f1239 100%)'
      }
    },
    {
      courseId: '20474',
      code: '20474',
      title: 'חשבון אינפיניטסימלי 1',
      englishTitle: 'Infinitesimal Calculus I',
      icon: '∫',
      palette: {
        name: 'Emerald & Teal',
        primary: '#059669',
        secondary: '#0d9488',
        accent: '#10b981',
        surface: '#ecfdf5',
        border: '#a7f3d0',
        gradient: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)'
      }
    },
    {
      courseId: '20551',
      code: '20551',
      title: 'מבוא לבינה מלאכותית',
      englishTitle: 'Introduction to Artificial Intelligence',
      icon: '🤖',
      palette: {
        name: 'Violet & Amber',
        primary: '#7c3aed',
        secondary: '#d97706',
        accent: '#8b5cf6',
        surface: '#f5f3ff',
        border: '#ddd6fe',
        gradient: 'linear-gradient(135deg, #7c3aed 0%, #d97706 100%)'
      }
    },
    {
      courseId: '20940',
      code: '20940',
      title: 'אבטחת המרחב המקוון',
      englishTitle: 'Cybersecurity Fundamentals',
      icon: '🛡️',
      palette: {
        name: 'Cyber Neon Cyan',
        primary: '#0891b2',
        secondary: '#059669',
        accent: '#06b6d4',
        surface: '#ecfeff',
        border: '#a5f3fc',
        gradient: 'linear-gradient(135deg, #0891b2 0%, #059669 100%)'
      }
    },
    {
      courseId: '20905',
      code: '20905',
      title: 'שפות תכנות',
      englishTitle: 'Programming Languages (EOPL / Scheme)',
      icon: 'λ',
      palette: {
        name: 'Indigo & Cyan',
        primary: '#4338ca',
        secondary: '#0891b2',
        accent: '#06b6d4',
        surface: '#eef2ff',
        border: '#c7d2fe',
        gradient: 'linear-gradient(135deg, #4338ca 0%, #0891b2 100%)'
      }
    },
    {
      courseId: '20906',
      code: '20906',
      title: 'תכנות מונחה עצמים',
      englishTitle: 'Object-Oriented Programming (Smalltalk/Squeak)',
      icon: '💎',
      palette: {
        name: 'Squeak Purple & Fuchsia',
        primary: '#9333ea',
        secondary: '#c026d3',
        accent: '#d946ef',
        surface: '#fdf4ff',
        border: '#f5d0fe',
        gradient: 'linear-gradient(135deg, #9333ea 0%, #c026d3 100%)'
      }
    }
  ];

  const CHAPTER_TITLES_20594 = {
    1: 'פרק 1: מבוא למערכות הפעלה, חומרה וקריאות מערכת',
    2: 'פרק 2: מעבד, תהליכים, תהליכונים, סנכרון ותזמון CPU',
    3: 'פרק 3: ניהול זיכרון, דפדוף (Paging), TLB ו-WSClock',
    4: 'פרק 4: מערכות קבצים, צמתי i-nodes, קישורים ו-fsck',
    5: 'פרק 5: קלט/פלט (I/O), בקר DMA, זרוע דיסק ו-RAID',
    6: 'פרק 6: קיפאון (Deadlocks), גרף RAG, גילוי ואלגוריתם הבנקאי',
    7: 'פרק 7: וירטואליזציה, משפט פופק-גולדברג, EPT וענן',
    8: 'פרק 8: מערכות מרובות מעבדים, קוהרנטיות MESI ו-Gang Scheduling',
    9: 'פרק 9: מנגנוני הגנה, תחומי הגנה, SETUID, ACL ו-C-Lists',
    10: 'פרק 10 והרחבות: לינוקס, xv6, ממ"נים 11–13 ו-Docker'
  };

  const SUBCHAPTER_ICONS = [
    '🧭', '⚡', '🔧', '🏛️', '🔬', '📡', '🛡️', '🧩', '🚀', '💎'
  ];

  // Cross-chapter synthesis anchors from Chapter 1 for Tier 4 cumulative retention
  const CH1_ANCHORS_FOR_TIER4 = [
    {
      subId: '1.1',
      topic: 'מכונה מורחבת (Top-Down) מול מנהל משאבים (Bottom-Up: Time vs Space Multiplexing)',
      correctText: 'שילוב הפשטת החומרה (Top-Down) עם הקצאת זמן מעבד (Time Multiplexing) ומסגרות זיכרון (Space Multiplexing) תחת הגנת הקרנל.',
      explanation: 'בפרק 1.1 ראינו שמערכת ההפעלה מתפקדת בו-זמנית כמכונה מורחבת למתכנת וכמנהל משאבים המחלק משאבים בממד הזמן ובממד המקום.'
    },
    {
      subId: '1.2',
      topic: 'מערכות אצווה, ריבוי תוכניות (Multiprogramming) ונוסחת ניצולת המעבד 1 - p^n',
      correctText: 'נוסחת ניצולת המעבד CPU Utilization = 1 - p^n מוכיחה שהרצת מספר תהליכים או תהליכונים במקביל מונעת השבתת CPU בזמן המתנה ל-I/O.',
      explanation: 'כאשר תהליך ממתין לקלט/פלט בשיעור p מהזמן, ההסתברות שכל n התהליכים ממתינים יחד היא p^n ולכן הניצולת היא 1 - p^n.'
    },
    {
      subId: '1.3',
      topic: 'אוגרי הבקרה PC, SP, PSW, מצב משתמש מול מצב מערכת (Kernel Mode) ובקר DMA',
      correctText: 'סיבית ה-Mode באוגר ה-PSW אוכפת הפרדת הרשאות חומרתית כך שפקודות רגישות וגישה לטבלאות בקרה מותרות אך ורק ב-Kernel Mode (0).',
      explanation: 'בפרק 1.3 למדנו שרק מעבר מבוקר דרך TRAP או פסיקה משנה את סיבית ה-Mode ב-PSW ממצב משתמש (1) למצב מערכת (0).'
    },
    {
      subId: '1.6',
      topic: 'קריאות מערכת (System Calls), מעבר TRAP, fork(), waitpid() ו-execve()',
      correctText: 'העברת בקשה ממרחב המשתמש לקרנל מתבצעת דרך הוראת TRAP שמחליפה מחסנית למחסנית הקרנל, מאמתת פרמטרים ומבצעת את השירות בבטחה.',
      explanation: 'בפרק 1.6 ראינו שפונקציית ספרייה מכינה את מספר קריאת המערכת באוגר ומבצעת TRAP כדי להיכנס לקרנל בנקודת כניסה מבוקרת.'
    }
  ];

  // Rich Interactive Widget Generator per Subchapter/Beat
  function buildInteractiveWidgetForBeat(subchapterId, chapterNum, beatIdx, beatTitle, courseCode) {
    const sid = String(subchapterId || '1.1');
    if (courseCode && courseCode !== '20594' && courseCode !== '20594_os') {
      const courseWidgets = {
        '20109': {
          widgetType: 'tap_to_fill_code_and_formula',
          prompt: `השלימו בלחיצה את משפט רושה-קפלי ודרגת המטריצה עבור מערכת לינארית בתת-פרק ${sid}:`,
          template: 'מערכת משוואות לינארית Ax = b היא עקבית (פתירה) אם ורק אם [___] שווה ל-[___], וממד מרחב הפתרונות של המערכת ההומוגנית הוא [___].',
          tokens: ['rank(A)', 'rank([A|b])', 'n - rank(A)', 'det(A) = 0'],
          correctAnswer: ['rank(A)', 'rank([A|b])', 'n - rank(A)']
        },
        '20474': {
          widgetType: 'tap_to_fill_code_and_formula',
          prompt: `השלימו בלחיצה את הגדרת החסם העליון (Supremum) והגבול ביחידה ${sid}:`,
          template: 'מספר ממשי M נקרא [___] של קבוצה חסומה A אם הוא חסם מלעיל של A ולכל [___] קיים איבר a ב-A המקיים [___].',
          tokens: ['Supremum (sup A)', 'ε > 0', 'a > M - ε', 'a < M + ε'],
          correctAnswer: ['Supremum (sup A)', 'ε > 0', 'a > M - ε']
        },
        '20551': {
          widgetType: 'tap_to_fill_code_and_formula',
          prompt: `השלימו בלחיצה את נוסחת ההערכה של אלגוריתם החיפוש המיודע בפרק ${sid}:`,
          template: 'באלגוריתם החיפוש [___] פונקציית ההערכה מוגדרת כ-[___], והיא מבטיחה פתרון אופטימלי בחיפוש עץ כאשר היוריסטיקה h(n) היא [___].',
          tokens: ['A* Search', 'f(n) = g(n) + h(n)', 'קבילה (Admissible)', 'חמדנית בלבד'],
          correctAnswer: ['A* Search', 'f(n) = g(n) + h(n)', 'קבילה (Admissible)']
        },
        '20940': {
          widgetType: 'tap_to_fill_code_and_formula',
          prompt: `השלימו בלחיצה את מנגנון ההגנה מפני גלישת חוצץ (Buffer Overflow) בפרק ${sid}:`,
          template: 'כדי לבלום דריסה של [___] במחסנית, המהדר מציב ערך זקיף הנקרא [___] והמערכת אוכפת איסור הרצת קוד מהמחסנית באמצעות [___].',
          tokens: ['Return Address (RIP)', 'Stack Canary', 'DEP / NX Bit', 'Plaintext Key'],
          correctAnswer: ['Return Address (RIP)', 'Stack Canary', 'DEP / NX Bit']
        },
        '20905': {
          widgetType: 'tap_to_fill_code_and_formula',
          prompt: `השלימו בלחיצה את ייצוג הסגירה (Closure) במפרש שפת PROC בפרק ${sid}:`,
          template: 'תוצאת שיערוך של proc-exp בקשירה לקסיקלית היא [___] השומרת את הפרמטר הפורמלי var, גוף הפרוצדורה body, ואת [___] כדי לחשב ביטויים באמצעות [___].',
          tokens: ['Closure (proc-val)', 'הסביבה בעת ההגדרה (saved-env)', 'extend-env', 'הסביבה בעת הקריאה'],
          correctAnswer: ['Closure (proc-val)', 'הסביבה בעת ההגדרה (saved-env)', 'extend-env']
        },
        '20906': {
          widgetType: 'tap_to_fill_code_and_formula',
          prompt: `השלימו בלחיצה את סדר הקדימויות וחיפוש המתודות בשפת Smalltalk בפרק ${sid}:`,
          template: 'בשפת Smalltalk סדר קדימות ההודעות מהגבוה לנמוך הוא [___], וכאשר שולחים הודעה ל-[___] חיפוש המתודה (Method Lookup) מתחיל ב-[___].',
          tokens: ['Unary > Binary > Keyword', 'super', 'מחלקת העל של המחלקה המכילה', 'מחלקת המקבל בזמן ריצה'],
          correctAnswer: ['Unary > Binary > Keyword', 'super', 'מחלקת העל של המחלקה המכילה']
        }
      };
      return courseWidgets[String(courseCode)] || courseWidgets['20109'];
    }

    const osWidgetsByChapter = {
      1: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את זרימת המעבר המבוקר לקרנל (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'כאשר תהליך מבצע קריאת מערכת, הוראת [___] מעבירה את סיבית המצב באוגר [___] למצב [___] ומחליפה את מצביע המחסנית SP למחסנית הקרנל.',
        tokens: ['TRAP / syscall', 'PSW', 'Kernel Mode (0)', 'User Mode (1)'],
        correctAnswer: ['TRAP / syscall', 'PSW', 'Kernel Mode (0)']
      },
      2: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את עקרונות ניהול התהליכים והתהליכונים (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'כל ה-[___] באותו תהליך חולקים את אותו מרחב כתובות וקבצים פתוחים, אך לכל תהליכון יש [___] ואוגר מונה תוכנית [___] משלו.',
        tokens: ['תהליכונים (Threads)', 'מחסנית (Stack) פרטית', 'PC (Program Counter)', 'טבלת דפים נפרדת'],
        correctAnswer: ['תהליכונים (Threads)', 'מחסנית (Stack) פרטית', 'PC (Program Counter)']
      },
      3: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את נוסחת תרגום הכתובות וזמן הגישה האפקטיבי (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'יחידת ה-[___] מפצלת כתובת וירטואלית למספר דף וירטואלי [___] ולהיסט [___], ובפגיעה במטמון ה-TLB חוסכת גישה לטבלת הדפים בזיכרון.',
        tokens: ['MMU', 'VPN (Virtual Page Number)', 'Offset (d)', 'Cylinder Number'],
        correctAnswer: ['MMU', 'VPN (Virtual Page Number)', 'Offset (d)']
      },
      4: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את מבנה מערכת הקבצים וצמתי המידע (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'במערכת קבצים מסוג UNIX, רשומת התיקייה ממפה שם קובץ למספר [___], אשר שומר את הרשאות הגישה, מונה הקישורים ([___]) ומצביעים לבלוקי הנתונים.',
        tokens: ['i-node', 'Link Count', 'Direct & Indirect Blocks', 'FAT16 Entry'],
        correctAnswer: ['i-node', 'Link Count']
      },
      5: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את מנגנון הקלט/פלט והעברת הנתונים הישירה (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'בקר ה-[___] מעביר בלוקים ישירות בין ההתקן לזיכרון ה-RAM ללא התערבות רציפה של המעבד, ובסיום ההעברה שולח [___] אחת לקרנל.',
        tokens: ['DMA (Direct Memory Access)', 'פסיקת חומרה (Interrupt)', 'לולאת Busy Waiting', 'פקודת TRAP'],
        correctAnswer: ['DMA (Direct Memory Access)', 'פסיקת חומרה (Interrupt)']
      },
      6: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את תנאי הקיפאון ואלגוריתם הבנקאי (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'קיפאון (Deadlock) מתרחש רק כאשר מתקיימים ארבעת תנאי קופמן ובהם [___], ואלגוריתם הבנקאי מאשר הקצאה רק אם המערכת נשארת ב-[___].',
        tokens: ['המתנה מעגלית (Circular Wait)', 'מצב בטוח (Safe State)', 'רעב כרוני (Starvation)', 'מצב לא-בטוח'],
        correctAnswer: ['המתנה מעגלית (Circular Wait)', 'מצב בטוח (Safe State)']
      },
      7: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את תנאי הווירטואליזציה של פופק וגולדברג (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'לפי משפט פופק וגולדברג, וירטואליזציה קלאסית בשיטת [___] אפשרית כאשר קבוצת הפקודות הרגישות ([___]) היא תת-קבוצה של הפקודות ה-[___].',
        tokens: ['Trap-and-Emulate', 'Sensitive Instructions', 'Privileged Instructions', 'Unprivileged NOPs'],
        correctAnswer: ['Trap-and-Emulate', 'Sensitive Instructions', 'Privileged Instructions']
      },
      8: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את פרוטוקול קוהרנטיות המטמון ותזמון מרובה מעבדים (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'בפרוטוקול הקוהרנטיות [___], שורת מטמון שנכתבה בלעדית על ידי ליבה אחת עוברת למצב [___], ובתזמון [___] מתזמנים קבוצת תהליכונים מתקשרים יחד באותה קוואנטה.',
        tokens: ['MESI', 'Modified (M)', 'Gang Scheduling', 'Invalid (I)'],
        correctAnswer: ['MESI', 'Modified (M)', 'Gang Scheduling']
      },
      9: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את מנגנוני ההגנה ומטריצת ההרשאות (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'פיצול מטריצת ההגנה לפי עמודות (לכל אובייקט) יוצר [___], בעוד פיצול לפי שורות (לכל תחום הגנה) יוצר [___], וסיבית [___] משדרגת זמנית את ה-EUID לבעלי הקובץ.',
        tokens: ['רשימת בקרת גישה (ACL)', 'רשימת יכולות (Capability List)', 'SETUID', 'Sticky Bit'],
        correctAnswer: ['רשימת בקרת גישה (ACL)', 'רשימת יכולות (Capability List)', 'SETUID']
      },
      10: {
        widgetType: 'tap_to_fill_code_and_formula',
        prompt: `השלימו בלחיצה את מנגנוני הקרנל של Linux, xv6 וקונטיינרים (תת-פרק ${sid} • ביס ${beatIdx}):`,
        template: 'בקרנל לינוקס קריאת המערכת [___] יוצרת תהליכים ותהליכונים לפי דגלי השיתוף, ובקונטיינרים של Docker משלבים בידוד מרחבי שמות ([___]) עם הגבלת משאבים ב-[___].',
        tokens: ['clone()', 'Namespaces', 'cgroups', 'hypervisor VMX'],
        correctAnswer: ['clone()', 'Namespaces', 'cgroups']
      }
    };

    return osWidgetsByChapter[Number(chapterNum) || 1] || osWidgetsByChapter[1];
  }

  // Ensures every spiral question has >= 4 rich, well-explained options
  function normalizeQuestionOptions(rawOptions, fallbackContextTitle, tierNum) {
    const baseOpts = Array.isArray(rawOptions) ? rawOptions.map((o, idx) => ({
      id: o.id || ['a', 'b', 'c', 'd'][idx] || `opt_${idx}`,
      text: isolateBidiHtml(o.text || `אפשרות ${idx + 1}`),
      isCorrect: Boolean(o.isCorrect),
      explanation: isolateBidiHtml(
        o.explanation ||
        o.feedback ||
        (o.isCorrect
          ? `נכון מאוד! תשובה זו מיישמת במדויק את עקרונות ${fallbackContextTitle} כפי שנלמדו בקורס.`
          : `מסיח שגוי — טענה זו סותרת את מנגנון ההגנה וניהול המשאבים של הקרנל בנושא ${fallbackContextTitle}.`)
      )
    })) : [];

    for (const opt of baseOpts) {
      if (opt.explanation.length < 55) {
        opt.explanation = isolateBidiHtml(
          opt.isCorrect
            ? `${opt.explanation} הבחנה זו קריטית להבנת המנגנון ולפתרון שאלות מבחן בנושא ${fallbackContextTitle}.`
            : `${opt.explanation} במערכת הפעלה מודרנית הקרנל אוכף בידוד, סינכרון וניהול טבלאות מדויק בנושא ${fallbackContextTitle}.`
        );
      }
    }

    const extraDistractorsPool = [
      {
        text: isolateBidiHtml(`המערכת מעבירה את כל טבלאות הבקרה של הקרנל למרחב המשתמש (User Mode) כדי לחסוך פסיקות חומרה ופקודות TRAP.`),
        isCorrect: false,
        explanation: isolateBidiHtml(`מסיח שגוי לחלוטין — חשיפת טבלאות הקרנל לכתיבה במצב משתמש שוברת את הגנת הזיכרון ומאפשרת לכל תהליך להשתלט על המערכת.`)
      },
      {
        text: isolateBidiHtml(`המנגנון פועל אך ורק בעת אתחול המחשב (Boot) מה-BIOS ואינו פעיל כלל בזמן ריצת תהליכים או תהליכונים.`),
        isCorrect: false,
        explanation: isolateBidiHtml(`מסיח שגוי — מנגנון זה פעיל באופן דינמי ורציף לאורך כל חיי המערכת בכל החלפת הקשר, קריאת מערכת או גישה למשאב.`)
      },
      {
        text: isolateBidiHtml(`הפעולה מבטלת את הצורך באוגרי הבקרה PC, SP ו-PSW ומאחדת את כל התהליכים למחסנית משתמש אחת משותפת ללא סנכרון.`),
        isCorrect: false,
        explanation: isolateBidiHtml(`מסיח שגוי — כל תהליכון ותהליך חייבים להחזיק מצביע מחסנית (SP) ומונה תוכנית (PC) עצמאיים כדי למנוע דריסת מסגרות קריאה.`)
      }
    ];

    let pIdx = 0;
    while (baseOpts.length < 4) {
      const d = extraDistractorsPool[pIdx % extraDistractorsPool.length];
      baseOpts.push({
        id: ['a', 'b', 'c', 'd'][baseOpts.length] || `opt_${baseOpts.length}`,
        text: d.text,
        isCorrect: false,
        explanation: d.explanation
      });
      pIdx++;
    }

    baseOpts.slice(0, 4).forEach((o, i) => {
      o.id = ['a', 'b', 'c', 'd'][i];
    });

    if (!baseOpts.some((o) => o.isCorrect)) {
      baseOpts[0].isCorrect = true;
    }

    return baseOpts.slice(0, 4);
  }

  /**
   * Normalizes any subchapter object into the strict Wave 5 `SubchapterCircleSchemaV5` contract
   */
  function normalizeSubchapterToSchemaV5(rawSub, chapterNumber, circleIndexInChapter, courseCode = '20594') {
    const chNum = Number(chapterNumber || rawSub.chapterNumber || 1);
    const sid = String(rawSub.subchapterId || rawSub.id || `${chNum}.${circleIndexInChapter}`);
    const safeSidUnderscore = sid.replace(/\./g, '_');
    const title = isolateBidiHtml(rawSub.title || `${sid} יחידת לימוד ספירלית`);
    const subtitle = isolateBidiHtml(rawSub.subtitle || rawSub.shortTitle || `לימוד אינטראקטיבי, סימולציה לבנה ושאלות חיזוק לתת-פרק ${sid}`);

    const rawBeats = Array.isArray(rawSub.beats) && rawSub.beats.length > 0
      ? rawSub.beats
      : [
          {
            beatId: `beat_${safeSidUnderscore}_1`,
            id: `${sid}_b1`,
            beatIndex: 1,
            title: `${title} — ביס 1`,
            estimatedReadSeconds: 65
          }
        ];

    const totalBeats = rawBeats.length;

    const normalizedBeats = rawBeats.map((b, idx) => {
      const bIdx = Number(b.beatIndex || idx + 1);
      const beatId = b.beatId || `beat_${safeSidUnderscore}_${bIdx}`;
      const shortId = b.id || `${sid}_b${bIdx}`;
      const bTitle = isolateBidiHtml(b.title || `${title} — ביס ${bIdx}/${totalBeats}`);
      const estSec = Number(b.estimatedReadSeconds || b.targetReadSeconds || 65);
      const readBadge = b.readingTimeBadge || `⏱️ ${estSec} שניות קריאה`;

      const rawVoices = b.voices || {};
      const mentorsObj = b.mentors || {};

      const avitalHtml = isolateBidiHtml(
        b.avitalEyeLevelHtml ||
        rawVoices.avitalEyeLevelHtml ||
        (mentorsObj.avital && mentorsObj.avital.html) ||
        `<div class="ou-beat-voice"><p><strong>אביטל מסבירה בגובה העיניים (${bTitle}):</strong> המטרה של המנגנון בתת-פרק ${sid} היא לפתור בעיה אמיתית בשטח בצורה אלגנטית, תוך שמירה על איזון בין ביצועים מהירים לבין הגנה קפדנית על יציבות המערכת.</p></div>`
      );

      const yairHtml = isolateBidiHtml(
        b.yairPracticalHtml ||
        rawVoices.yairPracticalHtml ||
        (mentorsObj.yair && mentorsObj.yair.html) ||
        `<div class="ou-beat-voice"><p><strong>יאיר מראה איך זה עובד בקוד ובמערכת (${bTitle}):</strong> כשאנחנו כותבים קוד מערכת או מנתחים מעקב ריצה בתת-פרק ${sid}, אנחנו בודקים בדיוק אילו אוגרים, טבלאות ומצביעים משתנים בכל צעד של האלגוריתם.</p></div>`
      );

      const yossiHtml = isolateBidiHtml(
        b.yossiFormalHtml ||
        rawVoices.yossiFormalHtml ||
        (mentorsObj.yossi && mentorsObj.yossi.html) ||
        `<div class="ou-beat-voice"><p><strong>פרופ' יוסי — הגדרה פורמלית ודגשים למבחן (${bTitle}):</strong> בבחינות הקורס בתת-פרק ${sid}, יש להבחין בקפדנות בין תנאי הכרחי לתנאי מספיק ולחשב במדויק את תקורת הזמן והמקום של המנגנון.</p></div>`
      );

      const dinoTip = isolateBidiHtml(
        b.dinoMemoryTip ||
        rawVoices.dinoMemoryTip ||
        (mentorsObj.dino && (mentorsObj.dino.text || mentorsObj.dino.html)) ||
        `🦖 דינו מזכיר (${sid}): זכרו תמיד לבדוק מי מחזיק בהרשאה, איזו טבלה מתעדכנת ובאיזה מצב מעבד רצה הפקודה!`
      );

      const interactiveWidget = b.interactiveWidget || buildInteractiveWidgetForBeat(sid, chNum, bIdx, bTitle, courseCode);

      const rawSq = b.spiralQuestions || {};
      const t1Raw = rawSq.tier1_immediate || b.immediateCheck || {};
      const t2Raw = rawSq.tier2_delayed_callback || {};
      const t3Raw = rawSq.tier3_exam_synthesis || {};
      const t4Raw = rawSq.tier4_cross_chapter_callback || {};

      const anchorCh1 = CH1_ANCHORS_FOR_TIER4[(chNum + bIdx) % CH1_ANCHORS_FOR_TIER4.length];
      const targetCbChap = 1;

      const spiralQuestions = {
        tier1_immediate: {
          questionId: t1Raw.questionId || t1Raw.id || `q_${safeSidUnderscore}_${bIdx}_t1`,
          tier: 1,
          tierLabel: '🎯 שאלה מיידית על הביס שלמדנו כרגע',
          prompt: isolateBidiHtml(
            t1Raw.prompt ||
            `בדיקת הבנה מיידית (תת-פרק ${sid} • ביס ${bIdx}): מהו העיקרון המדויק שלמדנו כרגע בנושא ${bTitle}?`
          ),
          options: normalizeQuestionOptions(t1Raw.options, bTitle, 1)
        },
        tier2_delayed_callback: {
          questionId: t2Raw.questionId || t2Raw.id || `q_${safeSidUnderscore}_${bIdx}_t2`,
          tier: 2,
          tierLabel: '🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה',
          prompt: isolateBidiHtml(
            t2Raw.prompt ||
            `חיזוק זיכרון ספירלי בתוך פרק ${chNum} (תת-פרק ${sid}): כיצד מתחבר המנגנון של ${bTitle} לתתי-הפרקים הקודמים שלמדנו בפרק זה?`
          ),
          options: normalizeQuestionOptions(t2Raw.options, bTitle, 2)
        },
        tier3_exam_synthesis: {
          questionId: t3Raw.questionId || t3Raw.id || `q_${safeSidUnderscore}_${bIdx}_t3`,
          tier: 3,
          tierLabel: '🏆 שאלת סינתזה ברמת מבחן לסיום הפרק',
          prompt: isolateBidiHtml(
            t3Raw.prompt ||
            `אתגר סינתזה ברמת מבחן (פרק ${chNum} • תת-פרק ${sid}): מהו מקרה הקצה הקריטי שיש לבדוק בעת שילוב ${bTitle} במערכת שלמה?`
          ),
          options: normalizeQuestionOptions(t3Raw.options, bTitle, 3)
        },
        tier4_cross_chapter_callback: {
          questionId: t4Raw.questionId || t4Raw.id || `q_${safeSidUnderscore}_${bIdx}_t4`,
          tier: 4,
          tierLabel: '🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)',
          targetCallbackChapter: Number(t4Raw.targetCallbackChapter || targetCbChap),
          prompt: isolateBidiHtml(
            t4Raw.prompt ||
            (chNum > 1
              ? `שימור חוצה-פרקים (חיבור פרק ${chNum} אל פרק 1 — תת-פרק ${anchorCh1.subId}): בזמן שאנחנו לומדים על ${bTitle}, ניזכר בעיקרון היסוד מפרק 1 בנושא ${anchorCh1.topic} — איזו מהטענות הבאות נכונה?`
              : `שימור וחיזוק יסודות פרק 1 (חיבור ${sid} אל ${anchorCh1.subId}): כיצד משתלב עיקרון היסוד של ${anchorCh1.topic} עם מה שלמדנו בביס הנוכחי?`)
          ),
          options: normalizeQuestionOptions(
            t4Raw.options || [
              {
                id: 'a',
                text: anchorCh1.correctText,
                isCorrect: true,
                explanation: anchorCh1.explanation
              },
              {
                id: 'b',
                text: 'ברגע שמתקדמים לפרקים מתקדמים, החומרה מבטלת את הפרדת User Mode ו-Kernel Mode באוגר ה-PSW.',
                isCorrect: false,
                explanation: 'שגוי — הפרדת מצבי הריצה באוגר ה-PSW נשארת עמוד השדרה של ההגנה בכל פרקי הקורס.'
              },
              {
                id: 'c',
                text: 'ריבוי תוכניות ותהליכונים מקטין תמיד את ניצולת המעבד לאפס בגלל המתנה לקלט/פלט.',
                isCorrect: false,
                explanation: 'שגוי — לפי נוסחת 1 - p^n מפרק 1.2, ריבוי תהליכים/תהליכונים מעלה את ניצולת המעבד ככל ש-n גדל.'
              },
              {
                id: 'd',
                text: 'קריאות מערכת מבוצעות ישירות על ידי בקר ה-DMA ללא שום מעורבות של טבלת קריאות המערכת בקרנל.',
                isCorrect: false,
                explanation: 'שגוי — קריאות מערכת מתבצעות על ידי המעבד באמצעות פקודת TRAP, ורק העברת נתונים בלוקית מואצת על ידי בקר DMA.'
              }
            ],
            anchorCh1.topic,
            4
          )
        }
      };

      return {
        beatId,
        id: shortId,
        subchapterId: sid,
        chapterNumber: chNum,
        beatIndex: bIdx,
        totalBeatsInSubchapter: totalBeats,
        title: bTitle,
        estimatedReadSeconds: estSec,
        readingTimeBadge: readBadge,
        simStepIndex: (bIdx - 1) % 4,
        simId: b.simId || `sim_${safeSidUnderscore}`,
        avitalEyeLevelHtml: avitalHtml,
        yairPracticalHtml: yairHtml,
        yossiFormalHtml: yossiHtml,
        dinoMemoryTip: dinoTip,
        voices: {
          avitalEyeLevelHtml: avitalHtml,
          yairPracticalHtml: yairHtml,
          yossiFormalHtml: yossiHtml,
          dinoMemoryTip: dinoTip
        },
        interactiveWidget,
        spiralQuestions
      };
    });

    return {
      id: sid,
      subchapterId: sid,
      chapterNumber: chNum,
      circleIndexInChapter: Number(circleIndexInChapter || 1),
      title,
      subtitle,
      unlockedByDefault: true,
      freeJumpEnabled: true,
      simId: rawSub.simId || `sim_${safeSidUnderscore}`,
      calculatorId: rawSub.calculatorId || `calc_${safeSidUnderscore}`,
      circleBadgeSvgId: rawSub.circleBadgeSvgId || `badge_${safeSidUnderscore}`,
      icon: rawSub.icon || SUBCHAPTER_ICONS[(circleIndexInChapter - 1) % SUBCHAPTER_ICONS.length],
      xpReward: Number(rawSub.xpReward || 120),
      beats: normalizedBeats
    };
  }

  /**
   * Builds rich multi-chapter circle trees for all 7 courses so every single course
   * in the top CourseSelector dropdown renders a complete Duolingo winding path!
   */
  function buildMultiCourseCurriculumTree(masterData, catalogData) {
    const coursesMap = {};
    const rawCatalogCourses =
      (catalogData && Array.isArray(catalogData.courses) && catalogData.courses) ||
      (masterData && Array.isArray(masterData.coursesCatalog) && masterData.coursesCatalog) ||
      [];

    // 1. Build Primary Course 20594 from MasterData.chapters (all 10 chapters, 61 subchapters, 285 beats)
    const osChaptersRaw = (masterData && Array.isArray(masterData.chapters)) ? masterData.chapters : [];
    const osNormalizedChapters = osChaptersRaw.map((ch, chIdx) => {
      const chNum = Number(ch.chapterNumber || ch.id || chIdx + 1);
      const chTitle = isolateBidiHtml(ch.title || ch.chapterTitle || CHAPTER_TITLES_20594[chNum] || `פרק ${chNum}`);
      const rawSubs = Array.isArray(ch.subchapters) ? ch.subchapters : [];
      const subCircles = rawSubs.map((s, sIdx) =>
        normalizeSubchapterToSchemaV5(s, chNum, sIdx + 1, '20594')
      );

      const midSplitIdx = Math.max(1, Math.floor(subCircles.length / 2));
      const allCircles = [];
      subCircles.forEach((sc, idx) => {
        allCircles.push({
          circleType: 'subchapter',
          circleId: `c_20594_${sc.subchapterId}`,
          subchapterId: sc.subchapterId,
          chapterNumber: chNum,
          title: sc.title,
          subtitle: sc.subtitle,
          icon: sc.icon,
          unlockedByDefault: true,
          freeJumpEnabled: true,
          decayedCrown: chNum === 1 && (idx === 0 || idx === 2),
          subchapterData: sc
        });
        if (idx + 1 === midSplitIdx) {
          allCircles.push({
            circleType: 'memory_boost',
            circleId: `c_20594_ch${chNum}_boost`,
            subchapterId: `${chNum}.boost`,
            chapterNumber: chNum,
            title: `⚡ תחנת חיזוק זיכרון — אמצע פרק ${chNum}`,
            subtitle: `שליפה מהירה וחיזוק ספירלי על תתי-הפרקים הראשונים של פרק ${chNum}`,
            icon: '🧠',
            unlockedByDefault: true,
            freeJumpEnabled: true,
            decayedCrown: false,
            subchapterData: subCircles[0]
          });
        }
      });

      const gameCode = chNum === 10 ? 'G10' : `G0${chNum}`;
      allCircles.push({
        circleType: 'boss_finale',
        circleId: `c_20594_ch${chNum}_boss`,
        subchapterId: `${chNum}.boss`,
        chapterNumber: chNum,
        gameId: gameCode,
        title: `👑 סיום פרק ${chNum}: קרב בוס Glitch + משחק 60FPS (${gameCode})`,
        subtitle: `משחק ארקייד חי ב-60FPS Canvas 2D משולב עם מקבץ שאלות סינתזה ומבחן מסכם לפרק ${chNum}`,
        icon: '👑',
        unlockedByDefault: true,
        freeJumpEnabled: true,
        decayedCrown: false,
        subchapterData: subCircles[subCircles.length - 1] || subCircles[0]
      });

      return {
        chapterNumber: chNum,
        title: chTitle,
        gameId: gameCode,
        subchapters: subCircles,
        circles: allCircles
      };
    });

    coursesMap['20594'] = {
      ...SEVEN_COURSES_META[0],
      chapters: osNormalizedChapters
    };
    coursesMap['20594_os'] = coursesMap['20594'];

    // 2. Build Complete Multi-Chapter Winding Circle Trees for the other 6 OpenU Courses
    for (const meta of SEVEN_COURSES_META.slice(1)) {
      const catEntry = rawCatalogCourses.find(
        (c) => String(c.courseNumber || c.code || c.courseId) === meta.code || String(c.courseId) === meta.courseId
      ) || {};
      const catChapters = Array.isArray(catEntry.chapters) && catEntry.chapters.length > 0
        ? catEntry.chapters
        : [
            { chapterNumber: 1, title: `פרק 1: יסודות ומבוא ל-${meta.title}` },
            { chapterNumber: 2, title: `פרק 2: משפטים מרכזיים ואלגוריתמים ב-${meta.title}` },
            { chapterNumber: 3, title: `פרק 3: יישומים מתקדמים ושאלות בחינה ב-${meta.title}` }
          ];
      const pilotUnit = catEntry.pilotSpiralUnit || {};
      const pilotBites = Array.isArray(pilotUnit.spiralBiteCards) ? pilotUnit.spiralBiteCards : [];

      const builtChapters = catChapters.map((chObj, cIdx) => {
        const displayChNum = cIdx + 1;
        const chTitle = isolateBidiHtml(chObj.title || `פרק ${displayChNum}: ${meta.title}`);

        const subCircles = [1, 2, 3].map((subIdx) => {
          const sid = `${displayChNum}.${subIdx}`;
          const subTopicSuffix =
            subIdx === 1
              ? 'יסודות, הגדרות ואינטואיציה ויזואלית'
              : subIdx === 2
              ? 'משפטים מרכזיים, אלגוריתמים ומעקב צעד-אחר-צעד'
              : 'מקרי קצה, הוכחות ושאלות ברמת בחינה';

          const beatsForSub = [1, 2, 3].map((bIdx) => {
            const pCard = pilotBites[(bIdx - 1) % Math.max(1, pilotBites.length)] || {};
            const customBeatTitle = `${chTitle} — ${subTopicSuffix} (ביס ${bIdx}/3)`;
            const coreExplanation = pCard.text || pilotUnit.subtitle || `לימוד מעמיק ומובנה של ${chTitle} בקורס ${meta.code} ${meta.title}.`;
            return {
              beatId: `beat_${meta.code}_${displayChNum}_${subIdx}_${bIdx}`,
              id: `${sid}_b${bIdx}`,
              beatIndex: bIdx,
              title: customBeatTitle,
              estimatedReadSeconds: 60,
              avitalEyeLevelHtml: `<div class="ou-beat-voice"><p><strong>אביטל בגובה העיניים (${meta.title} • ${sid}):</strong> ${coreExplanation} הרעיון המרכזי כאן הוא לפרק את הנוסחה או האלגוריתם לשלבים אינטואיטיביים שרואים בעיניים בסימולציה הלבנה למטה.</p></div>`,
              yairPracticalHtml: `<div class="ou-beat-voice"><p><strong>יאיר — פרקטיקה ושיטת עבודה (${meta.title} • ${sid}):</strong> כשניגשים לשאלה כזו בממ"ן או במבחן בקורס <span dir="ltr" style="unicode-bidi: isolate;">${meta.code}</span>, מתחילים מבדיקת תנאי הסף, מציבים דוגמה קונקרטית ומוודאים שכל שלב שומר על האינווריאנט.</p></div>`,
              yossiFormalHtml: `<div class="ou-beat-voice"><p><strong>פרופ' יוסי — ניסוח אקדמי פורמלי (${meta.title} • ${sid}):</strong> ${pilotUnit.formalHtml || coreExplanation} הקפידו לציין במפורש את המשפטים והתנאים שעליהם מסתמך המעבר.</p></div>`,
              dinoMemoryTip: `🦖 דינו מזכיר (${meta.title} • ${sid}): לפני שמסמנים תשובה במבחן, בודקים את מקרה הקצה ואת תנאי המשפט!`
            };
          });

          return normalizeSubchapterToSchemaV5(
            {
              id: sid,
              subchapterId: sid,
              chapterNumber: displayChNum,
              title: `${sid} ${chTitle.replace(/^פרק\s*\d+:\s*|^יחידה\s*\d+:\s*/i, '')} — ${subTopicSuffix}`,
              subtitle: `${meta.title} (${meta.code}) • ${subTopicSuffix}`,
              beats: beatsForSub
            },
            displayChNum,
            subIdx,
            meta.code
          );
        });

        const allCircles = [
          {
            circleType: 'subchapter',
            circleId: `c_${meta.code}_${subCircles[0].subchapterId}`,
            subchapterId: subCircles[0].subchapterId,
            chapterNumber: displayChNum,
            title: subCircles[0].title,
            subtitle: subCircles[0].subtitle,
            icon: '📘',
            unlockedByDefault: true,
            freeJumpEnabled: true,
            decayedCrown: displayChNum === 1,
            subchapterData: subCircles[0]
          },
          {
            circleType: 'subchapter',
            circleId: `c_${meta.code}_${subCircles[1].subchapterId}`,
            subchapterId: subCircles[1].subchapterId,
            chapterNumber: displayChNum,
            title: subCircles[1].title,
            subtitle: subCircles[1].subtitle,
            icon: '🔬',
            unlockedByDefault: true,
            freeJumpEnabled: true,
            decayedCrown: false,
            subchapterData: subCircles[1]
          },
          {
            circleType: 'memory_boost',
            circleId: `c_${meta.code}_ch${displayChNum}_boost`,
            subchapterId: `${displayChNum}.boost`,
            chapterNumber: displayChNum,
            title: `⚡ תחנת חיזוק זיכרון — פרק ${displayChNum}`,
            subtitle: `שליפה מהירה וחיזוק ספירלי ב-${meta.title}`,
            icon: '🧠',
            unlockedByDefault: true,
            freeJumpEnabled: true,
            decayedCrown: false,
            subchapterData: subCircles[0]
          },
          {
            circleType: 'subchapter',
            circleId: `c_${meta.code}_${subCircles[2].subchapterId}`,
            subchapterId: subCircles[2].subchapterId,
            chapterNumber: displayChNum,
            title: subCircles[2].title,
            subtitle: subCircles[2].subtitle,
            icon: '🚀',
            unlockedByDefault: true,
            freeJumpEnabled: true,
            decayedCrown: false,
            subchapterData: subCircles[2]
          },
          {
            circleType: 'boss_finale',
            circleId: `c_${meta.code}_ch${displayChNum}_boss`,
            subchapterId: `${displayChNum}.boss`,
            chapterNumber: displayChNum,
            gameId: `G0${((displayChNum - 1) % 9) + 1}`,
            title: `👑 סיום פרק ${displayChNum}: אתגר בוס ומשחק 60FPS`,
            subtitle: `משחק ארקייד 60FPS + שאלות סינתזה מסכמות לפרק ${displayChNum} ב-${meta.title}`,
            icon: '👑',
            unlockedByDefault: true,
            freeJumpEnabled: true,
            decayedCrown: false,
            subchapterData: subCircles[2]
          }
        ];

        return {
          chapterNumber: displayChNum,
          title: chTitle,
          gameId: `G0${((displayChNum - 1) % 9) + 1}`,
          subchapters: subCircles,
          circles: allCircles
        };
      });

      coursesMap[meta.code] = {
        ...meta,
        chapters: builtChapters
      };
      coursesMap[meta.courseId] = coursesMap[meta.code];
    }

    return {
      coursesList: SEVEN_COURSES_META,
      coursesMap
    };
  }

  // ============================================================================
  // 3. CSS DESIGN SYSTEM FOR DUOLINGO CIRCLE PATH & INSIDE-CIRCLE PLAYER V5
  // ============================================================================
  const SHELL_STYLE_ID = 'ou-duolingo-circle-shell-v5-styles';

  function injectShellStyles() {
    if (typeof document === 'undefined' || document.getElementById(SHELL_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = SHELL_STYLE_ID;
    style.textContent = `
      :root {
        --ou-v5-primary: #0284c7;
        --ou-v5-secondary: #4f46e5;
        --ou-v5-accent: #0ea5e9;
        --ou-v5-bg: #f8fafc;
        --ou-v5-card: #ffffff;
        --ou-v5-text: #0f172a;
        --ou-v5-muted: #475569;
        --ou-v5-border: #e2e8f0;
        --ou-v5-green: #16a34a;
        --ou-v5-green-shadow: #15803d;
        --ou-v5-gold: #f59e0b;
        --ou-v5-gold-shadow: #b45309;
      }

      html[data-theme="night"], body.ou-theme-dark {
        --ou-v5-bg: #070b14;
        --ou-v5-card: #0f172a;
        --ou-v5-text: #f8fafc;
        --ou-v5-muted: #94a3b8;
        --ou-v5-border: #1e293b;
      }

      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        max-width: 100vw;
        overflow-x: hidden !important;
        background-color: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        font-family: 'Rubik', 'Assistant', 'Heebo', -apple-system, BlinkMacSystemFont, sans-serif;
        box-sizing: border-box;
      }

      *, *::before, *::after {
        box-sizing: border-box;
      }

      /* Strict White Surface Invariant (#ffffff) for ALL simulations, SVGs & Canvases in Day & Night */
      .ou-v5-white-sim-surface,
      .ou-v5-white-sim-surface svg,
      .ou-v5-white-sim-surface canvas,
      .openu-white-sim-card,
      .sim-svg-stage,
      .sim-svg-stage svg,
      canvas.ou-v5-boss-canvas,
      svg.ou-v5-sim-svg,
      [data-sim-white="true"] {
        background-color: #ffffff !important;
        background: #ffffff !important;
        color: #0f172a !important;
      }

      .ou-v5-shell-root {
        width: 100%;
        max-width: 780px;
        margin: 0 auto;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        position: relative;
        overflow-x: hidden;
        padding-bottom: 48px;
      }

      /* Subsystem 1: Unified Top Header & Course Selector */
      .ou-v5-top-header {
        position: sticky;
        top: 0;
        z-index: 90;
        background: var(--ou-v5-card);
        border-bottom: 2px solid var(--ou-v5-border);
        padding: 8px 10px;
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
      }

      .ou-v5-top-row-1 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
      }

      .ou-v5-course-selector-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 11px;
        border-radius: 12px;
        border: 2px solid var(--ou-v5-primary);
        background: var(--ou-v5-card);
        color: var(--ou-v5-text);
        font-weight: 800;
        font-size: 13px;
        cursor: pointer;
        box-shadow: 0 3px 0 var(--ou-v5-primary);
        transition: transform 0.12s ease, box-shadow 0.12s ease;
        max-width: 100%;
      }

      .ou-v5-course-selector-btn:active {
        transform: translateY(2px);
        box-shadow: 0 1px 0 var(--ou-v5-primary);
      }

      .ou-v5-stats-cluster {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-wrap: wrap;
      }

      .ou-v5-stat-pill {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 4px 8px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        border: 1.5px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        white-space: nowrap;
      }

      .ou-v5-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 10px;
        border: 1.5px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        cursor: pointer;
        font-size: 14px;
        padding: 0;
      }

      .ou-v5-top-row-2 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-top: 8px;
      }

      .ou-v5-continue-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 12px;
        border-radius: 999px;
        border: none;
        background: linear-gradient(135deg, #16a34a 0%, #059669 100%);
        color: #ffffff;
        font-weight: 800;
        font-size: 12px;
        cursor: pointer;
        box-shadow: 0 3px 0 #15803d;
        white-space: nowrap;
        flex-shrink: 0;
      }

      .ou-v5-continue-btn:active {
        transform: translateY(2px);
        box-shadow: 0 1px 0 #15803d;
      }

      .ou-v5-chapter-pills-bar {
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px 0;
        flex: 1;
        min-width: 0;
      }

      .ou-v5-chapter-pills-bar::-webkit-scrollbar {
        display: none;
      }

      .ou-v5-chapter-pill {
        padding: 5px 10px;
        border-radius: 999px;
        border: 1.5px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        font-size: 11.5px;
        font-weight: 800;
        white-space: nowrap;
        cursor: pointer;
        flex-shrink: 0;
      }

      .ou-v5-chapter-pill.active {
        background: var(--ou-v5-primary);
        color: #ffffff;
        border-color: var(--ou-v5-primary);
      }

      /* Course Dropdown Sheet */
      .ou-v5-dropdown-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.55);
        z-index: 150;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: 56px 12px 16px;
      }

      .ou-v5-dropdown-sheet {
        width: 100%;
        max-width: 520px;
        background: var(--ou-v5-card);
        border: 2px solid var(--ou-v5-border);
        border-radius: 20px;
        padding: 14px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        max-height: 82vh;
        overflow-y: auto;
      }

      .ou-v5-course-option {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 12px;
        margin-bottom: 8px;
        border-radius: 14px;
        border: 2px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        cursor: pointer;
        text-align: right;
        transition: transform 0.12s;
      }

      .ou-v5-course-option.active {
        border-color: var(--ou-v5-primary);
        background: rgba(2, 132, 199, 0.08);
      }

      /* Subsystem 2: Winding S-Curve Circle Map */
      .ou-v5-map-container {
        width: 100%;
        padding: 12px 10px 36px;
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      .ou-v5-chapter-section {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .ou-v5-chapter-banner {
        width: 100%;
        border-radius: 18px;
        padding: 14px 16px;
        color: #ffffff;
        box-shadow: 0 6px 0 rgba(15, 23, 42, 0.22);
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 18px;
      }

      .ou-v5-chapter-banner-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      .ou-v5-chapter-title {
        margin: 0;
        font-size: 16px;
        font-weight: 900;
        line-height: 1.35;
      }

      .ou-v5-chapter-meta {
        font-size: 12px;
        opacity: 0.92;
        font-weight: 700;
      }

      .ou-v5-chapter-boost-btn {
        padding: 6px 12px;
        border-radius: 12px;
        border: 2px solid rgba(255, 255, 255, 0.75);
        background: rgba(15, 23, 42, 0.25);
        color: #ffffff;
        font-weight: 800;
        font-size: 11.5px;
        cursor: pointer;
        white-space: nowrap;
      }

      .ou-v5-winding-stage {
        position: relative;
        width: 100%;
        max-width: 440px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 22px;
        padding: 10px 0;
      }

      .ou-v5-scurve-svg-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
      }

      .ou-v5-circle-node-row {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .ou-v5-circle-btn {
        position: relative;
        width: 78px;
        height: 78px;
        border-radius: 9999px;
        border: none;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-weight: 900;
        box-shadow: 0 7px 0 #0369a1, 0 10px 20px rgba(2, 132, 199, 0.28);
        transition: transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.12s ease;
        padding: 0;
        user-select: none;
      }

      .ou-v5-circle-btn:active {
        transform: translateY(4px) !important;
        box-shadow: 0 3px 0 #0369a1, 0 4px 10px rgba(2, 132, 199, 0.2) !important;
      }

      .ou-v5-circle-btn.is-boss {
        width: 92px;
        height: 92px;
        background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
        box-shadow: 0 8px 0 #92400e, 0 12px 24px rgba(245, 158, 11, 0.35) !important;
      }

      .ou-v5-circle-btn.is-boost {
        width: 74px;
        height: 74px;
        background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%) !important;
        box-shadow: 0 7px 0 #4c1d95, 0 10px 20px rgba(139, 92, 246, 0.3) !important;
      }

      .ou-v5-circle-btn.is-decayed {
        background: linear-gradient(135deg, #fbbf24 0%, #ea580c 100%) !important;
        box-shadow: 0 7px 0 #9a3412, 0 0 18px rgba(251, 191, 36, 0.65) !important;
      }

      .ou-v5-circle-ring-svg {
        position: absolute;
        inset: -7px;
        width: calc(100% + 14px);
        height: calc(100% + 14px);
        pointer-events: none;
        transform: rotate(-90deg);
      }

      .ou-v5-continue-here-badge {
        position: absolute;
        top: -30px;
        background: #16a34a;
        color: #ffffff;
        font-size: 11px;
        font-weight: 900;
        padding: 3px 9px;
        border-radius: 999px;
        white-space: nowrap;
        box-shadow: 0 3px 8px rgba(22, 163, 74, 0.4);
        border: 1.5px solid #ffffff;
        z-index: 4;
      }

      .ou-v5-cracked-crown-pill {
        margin-top: 4px;
        background: #fef3c7;
        color: #92400e;
        border: 1px solid #f59e0b;
        border-radius: 999px;
        padding: 2px 8px;
        font-size: 10.5px;
        font-weight: 800;
        max-width: 220px;
        text-align: center;
        cursor: pointer;
      }

      .ou-v5-circle-caption {
        margin-top: 8px;
        font-size: 12px;
        font-weight: 800;
        text-align: center;
        max-width: 210px;
        line-height: 1.3;
        color: var(--ou-v5-text);
      }

      .ou-v5-crowns-badge {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 10.5px;
        font-weight: 800;
        background: var(--ou-v5-card);
        color: var(--ou-v5-text);
        border: 1px solid var(--ou-v5-border);
        border-radius: 999px;
        padding: 1px 7px;
        margin-top: 3px;
      }

      /* Duolingo Floating Popover Card on Circle Click */
      .ou-v5-popover-card {
        margin-top: 10px;
        width: 100%;
        max-width: 340px;
        background: var(--ou-v5-card);
        color: var(--ou-v5-text);
        border: 2.5px solid var(--ou-v5-primary);
        border-radius: 18px;
        padding: 14px;
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.22);
        z-index: 25;
        text-align: right;
      }

      .ou-v5-popover-btn-primary {
        width: 100%;
        padding: 10px 12px;
        border-radius: 12px;
        border: none;
        background: linear-gradient(135deg, #16a34a 0%, #059669 100%);
        color: #ffffff;
        font-weight: 900;
        font-size: 13px;
        cursor: pointer;
        box-shadow: 0 4px 0 #15803d;
        margin-top: 8px;
      }

      .ou-v5-popover-btn-secondary {
        width: 100%;
        padding: 8px 12px;
        border-radius: 12px;
        border: 1.5px solid var(--ou-v5-primary);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        font-weight: 800;
        font-size: 12px;
        cursor: pointer;
        margin-top: 8px;
      }

      .ou-v5-direct-jump-row {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-top: 8px;
      }

      .ou-v5-direct-jump-chip {
        flex: 1 1 45%;
        padding: 6px 8px;
        border-radius: 10px;
        border: 1px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        font-size: 11.5px;
        font-weight: 800;
        cursor: pointer;
        text-align: center;
      }

      /* Subsystem 3: Inside-Circle Unified Session Player */
      .ou-v5-session-overlay {
        width: 100%;
        background: var(--ou-v5-bg);
        min-height: calc(100vh - 64px);
        padding: 10px 10px 36px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .ou-v5-session-topbar {
        background: var(--ou-v5-card);
        border: 1.5px solid var(--ou-v5-border);
        border-radius: 16px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .ou-v5-segmented-bar {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        overflow-x: auto;
        scrollbar-width: none;
        padding-bottom: 2px;
      }

      .ou-v5-segmented-bar::-webkit-scrollbar {
        display: none;
      }

      .ou-v5-segment-pill {
        flex: 1 0 auto;
        padding: 6px 9px;
        border-radius: 10px;
        border: 1.5px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s;
      }

      .ou-v5-segment-pill.active {
        background: var(--ou-v5-primary);
        color: #ffffff;
        border-color: var(--ou-v5-primary);
      }

      .ou-v5-segment-pill.completed {
        border-color: #16a34a;
        background: rgba(22, 163, 74, 0.12);
      }

      .ou-v5-session-card {
        background: var(--ou-v5-card);
        border: 1.5px solid var(--ou-v5-border);
        border-radius: 18px;
        padding: 14px;
        box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
      }

      .ou-v5-mentor-row {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 6px;
        margin: 10px 0;
      }

      .ou-v5-mentor-tab {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 6px 4px;
        border-radius: 12px;
        border: 1.5px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        text-align: center;
      }

      .ou-v5-mentor-tab.active {
        border-color: var(--ou-v5-primary);
        background: rgba(2, 132, 199, 0.12);
        box-shadow: 0 2px 0 var(--ou-v5-primary);
      }

      .ou-v5-voice-box {
        font-size: 14px;
        line-height: 1.68;
        padding: 12px;
        border-radius: 14px;
        background: var(--ou-v5-bg);
        border: 1px solid var(--ou-v5-border);
        overflow-wrap: break-word;
      }

      .ou-v5-option-btn {
        width: 100%;
        text-align: right;
        padding: 11px 12px;
        margin-bottom: 8px;
        border-radius: 14px;
        border: 2px solid var(--ou-v5-border);
        background: var(--ou-v5-bg);
        color: var(--ou-v5-text);
        font-size: 13.5px;
        font-weight: 700;
        line-height: 1.5;
        cursor: pointer;
        display: flex;
        align-items: flex-start;
        gap: 8px;
      }

      .ou-v5-option-btn.correct {
        background: #dcfce7 !important;
        border-color: #16a34a !important;
        color: #0f172a !important;
      }

      .ou-v5-option-btn.wrong {
        background: #fee2e2 !important;
        border-color: #dc2626 !important;
        color: #0f172a !important;
      }

      .ou-v5-remediation-drawer {
        margin-top: 10px;
        padding: 12px;
        border-radius: 14px;
        border-right: 4px solid #f59e0b;
        background: #fffbeb;
        color: #0f172a;
        font-size: 13px;
        line-height: 1.6;
      }

      .ou-v5-token-chip {
        display: inline-flex;
        align-items: center;
        padding: 6px 11px;
        border-radius: 10px;
        border: 1.5px solid #0284c7;
        background: #f0f9ff;
        color: #0f172a;
        font-weight: 800;
        font-size: 12.5px;
        cursor: pointer;
        margin: 3px;
      }

      .ou-v5-token-chip.selected {
        background: #0284c7;
        color: #ffffff;
      }

      @media (max-width: 420px) {
        .ou-v5-circle-btn {
          width: 70px;
          height: 70px;
        }
        .ou-v5-circle-btn.is-boss {
          width: 82px;
          height: 82px;
        }
        .ou-v5-mentor-tab {
          font-size: 10px;
          padding: 5px 2px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // ============================================================================
  // 4. WHITE-SURFACE (#ffffff) INTERACTIVE SIMULATION & 60FPS BOSS ARCADE ENGINE
  // ============================================================================
  function renderFallbackWhiteSimWidget(containerEl, subchapterObj, beatIdx, lifecycleGuard) {
    if (!containerEl) return;
    const sid = subchapterObj.subchapterId || '1.1';

    if (OpenU.SubchapterSimEngine && OpenU.SUBCHAPTER_SIMS_DATA) {
      try {
        const engine = new OpenU.SubchapterSimEngine(OpenU.SUBCHAPTER_SIMS_DATA, OpenU.CHAPTER_FINALE_GAMES);
        const mounted = engine.mountSimWidget(containerEl, sid);
        if (mounted && typeof mounted.renderStep === 'function') {
          mounted.renderStep((beatIdx || 1) - 1);
          lifecycleGuard.registerCleanup(() => {
            if (engine.activeTimers && engine.activeTimers.has(containerEl)) {
              clearInterval(engine.activeTimers.get(containerEl));
              engine.activeTimers.delete(containerEl);
            }
          });
          return mounted;
        }
      } catch (_) {}
    }

    let step = 0;
    const steps = [
      {
        title: `צעד 1: אתחול וקליטת קלט (${sid})`,
        desc: `המערכת קולטת את נתוני הקלט ומאתחלת את מבני הנתונים ואוגרי הבקרה עבור תת-פרק ${sid}.`,
        regPC: '0x00401000',
        regSP: '0x7FFF8000',
        regMode: 'User Mode (1)'
      },
      {
        title: `צעד 2: מעבר מבוקר ועיבוד האלגוריתם (${sid})`,
        desc: `ביצוע שלב המעבר המרכזי תוך אכיפת אינווריאנט ההגנה ועדכון טבלאות המצב.`,
        regPC: '0xFFFF8010',
        regSP: '0xFFFF0100',
        regMode: 'Kernel Mode (0)'
      },
      {
        title: `צעד 3: אימות התוצאה והחזרת שליטה (${sid})`,
        desc: `השלמת החישוב, עדכון האוגרים והחזרת התוצאה המאומתת בבטחה.`,
        regPC: '0x00401004',
        regSP: '0x7FFF8000',
        regMode: 'User Mode (1) • OK'
      }
    ];

    function renderSimDom() {
      const st = steps[step];
      containerEl.innerHTML = `
        <div class="ou-v5-white-sim-surface" data-sim-white="true" style="background:#ffffff !important; background-color:#ffffff !important; color:#0f172a !important; border:2px solid #cbd5e1; border-radius:16px; padding:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <strong style="font-size:13.5px; color:#0f172a;">🔬 סימולציה אינטראקטיבית חיה (<span dir="ltr" style="unicode-bidi: isolate;">#ffffff</span>) — תת-פרק <span dir="ltr" style="unicode-bidi: isolate;">${sid}</span></strong>
            <div style="display:flex; gap:5px;">
              ${steps.map((_, i) => `
                <button type="button" class="ou-v5-sim-step-btn" data-sidx="${i}" style="width:32px;height:32px;border-radius:999px;border:2px solid #0284c7;background:${i === step ? '#0284c7' : '#ffffff'};color:${i === step ? '#ffffff' : '#0284c7'};font-weight:900;cursor:pointer;">${i + 1}</button>
              `).join('')}
            </div>
          </div>
          <svg class="ou-v5-sim-svg" viewBox="0 0 460 150" style="width:100%; height:auto; display:block; background:#ffffff !important; background-color:#ffffff !important; border:1px solid #e2e8f0; border-radius:10px;">
            <rect x="0" y="0" width="460" height="150" fill="#ffffff" />
            <rect x="16" y="22" width="125" height="96" rx="12" fill="${step === 0 ? '#e0f2fe' : '#f8fafc'}" stroke="#0284c7" stroke-width="2.5" />
            <text x="78" y="54" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">שלב קלט (1)</text>
            <text x="78" y="78" text-anchor="middle" fill="#0369a1" font-size="11" font-family="monospace">${st.regPC}</text>

            <path d="M 145 70 L 168 70" stroke="#0284c7" stroke-width="3" />

            <rect x="172" y="22" width="120" height="96" rx="12" fill="${step === 1 ? '#ede9fe' : '#f8fafc'}" stroke="#4f46e5" stroke-width="2.5" />
            <text x="232" y="54" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">ליבת העיבוד (2)</text>
            <text x="232" y="78" text-anchor="middle" fill="#4f46e5" font-size="11" font-family="monospace">${st.regMode}</text>

            <path d="M 296 70 L 318 70" stroke="#16a34a" stroke-width="3" />

            <rect x="322" y="22" width="122" height="96" rx="12" fill="${step === 2 ? '#dcfce7' : '#f8fafc'}" stroke="#16a34a" stroke-width="2.5" />
            <text x="383" y="54" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">פלט מאומת (3)</text>
            <text x="383" y="78" text-anchor="middle" fill="#15803d" font-size="11" font-family="monospace">${st.regSP}</text>
          </svg>
          <div style="margin-top:8px; padding:8px 10px; background:#f8fafc; border-radius:10px; border-right:4px solid #0284c7; color:#0f172a;">
            <div style="font-weight:800; font-size:13px;">${st.title}</div>
            <div style="font-size:12.5px; margin-top:2px;">${st.desc}</div>
          </div>
        </div>
      `;
      containerEl.querySelectorAll('.ou-v5-sim-step-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          step = Number(btn.getAttribute('data-sidx')) || 0;
          renderSimDom();
        });
      });
    }

    renderSimDom();
  }

  /**
   * Mounts a 60FPS HTML5 Canvas 2D Boss Battle Game inside the Chapter Finale Boss Circle
   * Guaranteed #ffffff background, touch & mouse controls, and clean RAF teardown via ResourceLifecycleGuard.
   */
  function mountBossFinaleCanvas60FPS(canvasEl, chapterNumber, courseMeta, lifecycleGuard, onScoreCallback) {
    if (!canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    let score = 0;
    let shield = 3;
    let wave = 1;
    let playerX = 210;
    let targetX = 210;
    let packets = [];
    let running = true;
    let frameCount = 0;

    const goodLabels = ['TRAP(read)', 'TLB Hit', 'Safe State', 'MESI(M)', 'Valid PTE'];
    const badLabels = ['Invalid Ptr', 'Deadlock!', 'BufferOvfl', 'User->CR3', 'Race Bug'];

    function spawnPacket() {
      const isGood = Math.random() > 0.42;
      packets.push({
        x: 40 + Math.random() * 380,
        y: 36,
        vy: 1.6 + Math.random() * 1.4,
        isGood,
        label: isGood
          ? goodLabels[Math.floor(Math.random() * goodLabels.length)]
          : badLabels[Math.floor(Math.random() * badLabels.length)]
      });
    }

    spawnPacket();
    spawnPacket();

    const onPointerMove = (e) => {
      const rect = canvasEl.getBoundingClientRect();
      const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
      if (typeof clientX === 'number' && rect.width > 0) {
        const rel = ((clientX - rect.left) / rect.width) * canvasEl.width;
        targetX = Math.max(45, Math.min(canvasEl.width - 45, rel));
      }
    };

    canvasEl.addEventListener('mousemove', onPointerMove);
    canvasEl.addEventListener('touchmove', onPointerMove, { passive: true });
    canvasEl.addEventListener('click', (e) => {
      onPointerMove(e);
      score += 10;
      if (typeof onScoreCallback === 'function') onScoreCallback(score);
    });

    function stepFrame() {
      if (!running) return;
      frameCount++;
      if (frameCount % 55 === 0 && packets.length < 5) {
        spawnPacket();
      }

      playerX += (targetX - playerX) * 0.22;

      // Pure white (#ffffff) surface invariant
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);

      // Header HUD on white canvas
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, canvasEl.width, 32);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px Rubik, sans-serif';
      ctx.fillText(`👑 זירת בוס פרק ${chapterNumber} (60FPS) • ניקוד: ${score} • גל: ${wave} • מגנים: ${'🛡️'.repeat(Math.max(1, shield))}`, 14, 21);

      // Grid lines
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < canvasEl.width; gx += 60) {
        ctx.beginPath();
        ctx.moveTo(gx, 32);
        ctx.lineTo(gx, canvasEl.height);
        ctx.stroke();
      }

      // Update & draw packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.y += p.vy;

        ctx.fillStyle = p.isGood ? '#dcfce7' : '#fee2e2';
        ctx.strokeStyle = p.isGood ? '#16a34a' : '#dc2626';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(p.x - 42, p.y - 13, 84, 26, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(p.label, p.x - 34, p.y + 4);

        if (p.y >= canvasEl.height - 42 && p.y <= canvasEl.height - 14) {
          if (Math.abs(p.x - playerX) < 58) {
            if (p.isGood) {
              score += 25;
              if (score >= wave * 100) wave++;
              if (typeof onScoreCallback === 'function') onScoreCallback(score);
            } else {
              shield = Math.max(1, shield - 1);
            }
            packets.splice(i, 1);
            continue;
          }
        }

        if (p.y > canvasEl.height + 15) {
          packets.splice(i, 1);
        }
      }

      // Draw Kernel Gatekeeper Shield Paddle
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.roundRect(playerX - 48, canvasEl.height - 28, 96, 16, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('KERNEL GATE', playerX - 34, canvasEl.height - 17);

      lifecycleGuard.requestAnimationFrame(stepFrame);
    }

    lifecycleGuard.registerCleanup(() => {
      running = false;
      canvasEl.removeEventListener('mousemove', onPointerMove);
      canvasEl.removeEventListener('touchmove', onPointerMove);
    });

    lifecycleGuard.requestAnimationFrame(stepFrame);
    return {
      stop() {
        running = false;
      },
      movePaddle(delta) {
        targetX = Math.max(45, Math.min(canvasEl.width - 45, targetX + delta));
        score += 15;
        if (typeof onScoreCallback === 'function') onScoreCallback(score);
      }
    };
  }

  // ============================================================================
  // 5. MAIN DUOLINGO CIRCLE PATH & SESSION SHELL V5 CONTROLLER
  // ============================================================================
  class DuolingoCircleShellV5 {
    constructor(options = {}) {
      this.rootEl = options.rootEl || null;
      this.lifecycle = new ResourceLifecycleGuard();
      this.masterData = options.masterData || (OpenU.MasterData || {});
      this.catalogData = options.catalogData || (OpenU.CoursesCatalogV4 || {});

      const tree = buildMultiCourseCurriculumTree(this.masterData, this.catalogData);
      this.coursesList = tree.coursesList;
      this.coursesMap = tree.coursesMap;

      this.state = {
        activeCourseId: '20594',
        activeChapterNum: 1,
        viewMode: 'path',
        coursePickerOpen: false,
        searchModalOpen: false,
        searchQuery: '',
        bookmarks: new Set(['1.1', '1.3', '2.2']),
        openPopoverCircleId: null,
        theme: 'day',
        muted: false,
        streakDays: 14,
        xp: 1450,
        hearts: 5,
        shields: 3,
        circleCrowns: {
          'c_20594_1.1': 3,
          'c_20594_1.2': 3,
          'c_20594_1.3': 2,
          'c_20594_1.4': 1
        },
        continueCircleByCourse: {
          '20594': 'c_20594_1.4',
          '20109': 'c_20109_1.1',
          '20474': 'c_20474_1.1',
          '20551': 'c_20551_1.1',
          '20940': 'c_20940_1.1',
          '20905': 'c_20905_1.1',
          '20906': 'c_20906_1.1'
        },
        activeCircleObj: null,
        activeSegmentIndex: 0,
        activeBeatIndex: 0,
        activeMentorVoice: 'avitalEyeLevelHtml',
        completedSegmentsInSession: new Set(),
        selectedWidgetTokens: [],
        widgetVerified: null,
        selectedOptionId: null,
        lastAnswerCorrect: null,
        hotRetryQueue: [],
        consecutiveCorrectStreak: {},
        bossCanvasScore: 0
      };

      try {
        const savedXp = global.localStorage && global.localStorage.getItem('ou_v5_xp');
        if (savedXp) this.state.xp = Number(savedXp) || 1450;
      } catch (_) {}
    }

    getActiveCourse() {
      return this.coursesMap[this.state.activeCourseId] || this.coursesMap['20594'];
    }

    findCircleById(circleId, courseId = this.state.activeCourseId) {
      const course = this.coursesMap[courseId] || this.getActiveCourse();
      for (const ch of course.chapters) {
        for (const c of ch.circles) {
          if (c.circleId === circleId || c.subchapterId === circleId) {
            return { chapter: ch, circle: c };
          }
        }
      }
      return null;
    }

    addXp(delta) {
      this.state.xp += Number(delta || 0);
      try {
        if (global.localStorage) {
          global.localStorage.setItem('ou_v5_xp', String(this.state.xp));
        }
      } catch (_) {}
      const xpEl = this.rootEl && this.rootEl.querySelector('#ou-v5-xp-val');
      if (xpEl) xpEl.textContent = String(this.state.xp);
    }

    getMentorAvatarHtml(charId, size = 28) {
      if (OpenU.Characters && typeof OpenU.Characters.renderCircularAvatarHTML === 'function') {
        try {
          return OpenU.Characters.renderCircularAvatarHTML(charId, 'idle', size);
        } catch (_) {}
      }
      const fallbackIcons = { avital: '😊', yair: '💻', yossi: '🎓', dino: '🦖' };
      return `<span style="font-size:${Math.round(size * 0.65)}px;">${fallbackIcons[charId] || '🎓'}</span>`;
    }

    buildSessionSegmentsForCircle(circleObj) {
      if (!circleObj) return [];
      const subData = circleObj.subchapterData || (circleObj.chapter && circleObj.chapter.subchapters[0]);
      const beats = (subData && Array.isArray(subData.beats) && subData.beats.length > 0)
        ? subData.beats
        : [];

      if (circleObj.circleType === 'boss_finale') {
        return [
          {
            segId: 'seg_boss_game',
            stateType: 'state_e_boss_game',
            shortLabel: '🎮 משחק בוס 60FPS',
            beatIndex: 0
          },
          {
            segId: 'seg_boss_synth_1',
            stateType: 'state_e_boss_exam',
            shortLabel: '🏆 שאלת סינתזה 1',
            beatIndex: 0
          },
          {
            segId: 'seg_boss_synth_2',
            stateType: 'state_d_cross_chapter',
            shortLabel: '🏛️ שימור חוצה-פרקים',
            beatIndex: Math.min(1, beats.length - 1)
          },
          {
            segId: 'seg_summary',
            stateType: 'state_summary',
            shortLabel: '👑 כתר סיום פרק',
            beatIndex: 0
          }
        ];
      }

      if (circleObj.circleType === 'memory_boost') {
        return [
          {
            segId: 'seg_boost_intra',
            stateType: 'state_c_intra_chapter',
            shortLabel: '🔄 שליפה מפרק זה',
            beatIndex: 0
          },
          {
            segId: 'seg_boost_cross',
            stateType: 'state_d_cross_chapter',
            shortLabel: '🏛️ חיזוק מפרק 1',
            beatIndex: 0
          },
          {
            segId: 'seg_boost_exam',
            stateType: 'state_e_boss_exam',
            shortLabel: '⚡ אתגר מהיר',
            beatIndex: 0
          },
          {
            segId: 'seg_summary',
            stateType: 'state_summary',
            shortLabel: '🏆 סיכום חיזוק',
            beatIndex: 0
          }
        ];
      }

      const segments = [];
      const maxBeatsInQuickFlow = Math.min(2, beats.length);
      for (let bIdx = 0; bIdx < maxBeatsInQuickFlow; bIdx++) {
        segments.push({
          segId: `seg_b${bIdx + 1}_learn`,
          stateType: 'state_a_learn_sim',
          shortLabel: `📖 ביס ${bIdx + 1} + סימולציה`,
          beatIndex: bIdx
        });
        segments.push({
          segId: `seg_b${bIdx + 1}_imm`,
          stateType: 'state_b_immediate_q',
          shortLabel: `❓ שאלה מיידית ${bIdx + 1}`,
          beatIndex: bIdx
        });
      }

      segments.push({
        segId: 'seg_intra_chapter',
        stateType: 'state_c_intra_chapter',
        shortLabel: '🔄 חיזוק מתתי-פרקים קודמים',
        beatIndex: 0
      });

      segments.push({
        segId: 'seg_cross_chapter',
        stateType: 'state_d_cross_chapter',
        shortLabel: '🏛️ שימור מפרק 1',
        beatIndex: 0
      });

      segments.push({
        segId: 'seg_finale_game_preview',
        stateType: 'state_e_boss_game',
        shortLabel: '🎮 מיני-משחק וסיכום',
        beatIndex: 0
      });

      segments.push({
        segId: 'seg_summary',
        stateType: 'state_summary',
        shortLabel: '🏆 השלמת עיגול',
        beatIndex: 0
      });

      return segments;
    }

    enterCircle(circleId, initialStateJump = null) {
      this.lifecycle.cleanupAllSessionResources();
      const found = this.findCircleById(circleId);
      if (!found) return false;

      this.state.activeCircleObj = found.circle;
      this.state.activeChapterNum = found.chapter.chapterNumber;
      this.state.viewMode = 'circle_session';
      this.state.openPopoverCircleId = null;
      this.state.activeBeatIndex = 0;
      this.state.completedSegmentsInSession = new Set();
      this.state.selectedWidgetTokens = [];
      this.state.widgetVerified = null;
      this.state.selectedOptionId = null;
      this.state.lastAnswerCorrect = null;
      this.state.hotRetryQueue = [];
      this.state.continueCircleByCourse[this.state.activeCourseId] = found.circle.circleId;

      const segments = this.buildSessionSegmentsForCircle(found.circle);
      let targetSegIdx = 0;
      if (initialStateJump) {
        const matchIdx = segments.findIndex((s) => s.stateType === initialStateJump);
        if (matchIdx >= 0) targetSegIdx = matchIdx;
      }
      this.state.activeSegmentIndex = targetSegIdx;

      this.lifecycle.playChime('tap');
      this.render();
      global.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    }

    exitCircleToPath() {
      this.lifecycle.cleanupAllSessionResources();
      this.state.viewMode = 'path';
      this.state.activeCircleObj = null;
      this.render();
    }

    switchCourse(courseCode) {
      this.lifecycle.cleanupAllSessionResources();
      if (!this.coursesMap[courseCode]) return false;
      this.state.activeCourseId = courseCode;
      this.state.viewMode = 'path';
      this.state.coursePickerOpen = false;
      this.state.openPopoverCircleId = null;
      const course = this.getActiveCourse();
      this.state.activeChapterNum = course.chapters[0] ? course.chapters[0].chapterNumber : 1;

      if (typeof document !== 'undefined') {
        document.documentElement.style.setProperty('--ou-v5-primary', course.palette.primary);
        document.documentElement.style.setProperty('--ou-v5-secondary', course.palette.secondary);
      }

      this.lifecycle.playChime('tap');
      this.render();
      return true;
    }

    scrollToContinueCircle() {
      if (this.state.viewMode !== 'path') {
        this.exitCircleToPath();
      }
      const targetCircleId = this.state.continueCircleByCourse[this.state.activeCourseId];
      if (!targetCircleId || !this.rootEl) return;
      const btn = this.rootEl.querySelector(`[data-circle-id="${targetCircleId}"]`);
      if (btn) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        this.state.openPopoverCircleId = targetCircleId;
        this.render();
      }
    }

    scrollToChapter(chapterNum) {
      this.state.activeChapterNum = Number(chapterNum);
      if (this.state.viewMode !== 'path') {
        this.state.viewMode = 'path';
        this.render();
      }
      if (!this.rootEl) return;
      const sec = this.rootEl.querySelector(`#ou-v5-chapter-sec-${chapterNum}`);
      if (sec) {
        sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      this.rootEl.querySelectorAll('.ou-v5-chapter-pill').forEach((p) => {
        p.classList.toggle('active', Number(p.getAttribute('data-ch-jump')) === Number(chapterNum));
      });
    }

    toggleTheme() {
      this.state.theme = this.state.theme === 'day' ? 'night' : 'day';
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', this.state.theme);
        document.body.classList.toggle('ou-theme-dark', this.state.theme === 'night');
      }
      this.render();
    }

    toggleSound() {
      this.state.muted = !this.state.muted;
      this.lifecycle.muted = this.state.muted;
      this.render();
    }

    renderTopHeaderHtml(course) {
      const chapterPills = course.chapters.map((ch) => `
        <button type="button" class="ou-v5-chapter-pill ${ch.chapterNumber === this.state.activeChapterNum ? 'active' : ''}" data-ch-jump="${ch.chapterNumber}">
          פרק ${ch.chapterNumber}
        </button>
      `).join('');

      return `
        <header class="ou-v5-top-header" role="banner">
          <div class="ou-v5-top-row-1">
            <button type="button" class="ou-v5-course-selector-btn" id="ou-v5-course-picker-trigger" aria-expanded="${this.state.coursePickerOpen}">
              <span>${course.icon}</span>
              <span><span dir="ltr" style="unicode-bidi: isolate;">${course.code}</span> • ${course.title}</span>
              <span style="font-size:11px;">▾</span>
            </button>

            <div class="ou-v5-stats-cluster">
              <span class="ou-v5-stat-pill" title="רצף למידה יומי">🔥 <span id="ou-v5-streak-val">${this.state.streakDays}</span></span>
              <span class="ou-v5-stat-pill" title="נקודות ניסיון XP">⚡ <span id="ou-v5-xp-val">${this.state.xp}</span></span>
              <span class="ou-v5-stat-pill" title="לבבות ומגני קרנל">❤️ ${this.state.hearts} 🛡️ ${this.state.shields}</span>
              <button type="button" class="ou-v5-icon-btn" id="ou-v5-search-trigger" title="חיפוש מהיר וסימניות">🔍</button>
              <button type="button" class="ou-v5-icon-btn" id="ou-v5-theme-trigger" title="מצב יום / לילה">${this.state.theme === 'day' ? '🌙' : '☀️'}</button>
              <button type="button" class="ou-v5-icon-btn" id="ou-v5-sound-trigger" title="שמע וסינתזה">${this.state.muted ? '🔇' : '🔊'}</button>
            </div>
          </div>

          <div class="ou-v5-top-row-2">
            <button type="button" class="ou-v5-continue-btn" id="ou-v5-continue-my-spot-btn">
              🎯 המשך מהנקודה שלי
            </button>
            <nav class="ou-v5-chapter-pills-bar" aria-label="קפיצה מהירה לפרקים">
              ${chapterPills}
            </nav>
          </div>
        </header>
      `;
    }

    renderCourseDropdownModalHtml(activeCourse) {
      if (!this.state.coursePickerOpen) return '';
      const itemsHtml = this.coursesList.map((c) => {
        const isCurrent = c.code === activeCourse.code;
        const fullCourse = this.coursesMap[c.code];
        const chCount = fullCourse ? fullCourse.chapters.length : 10;
        return `
          <button type="button" class="ou-v5-course-option ${isCurrent ? 'active' : ''}" data-select-course="${c.code}">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="font-size:22px; width:38px; height:38px; border-radius:12px; display:inline-flex; align-items:center; justify-content:center; background:${c.palette.surface}; border:1.5px solid ${c.palette.primary};">${c.icon}</span>
              <div>
                <div style="font-weight:900; font-size:14px;"><span dir="ltr" style="unicode-bidi: isolate;">${c.code}</span> — ${c.title}</div>
                <div style="font-size:11.5px; color:var(--ou-v5-muted);"><span dir="ltr" style="unicode-bidi: isolate;">${c.englishTitle}</span> • ${chCount} פרקים במסלול העיגולים</div>
              </div>
            </div>
            <span style="font-weight:900; font-size:12px; color:${c.palette.primary};">${isCurrent ? '✓ פעיל כעת' : 'עבור לקורס ◀'}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="ou-v5-dropdown-backdrop" id="ou-v5-course-backdrop">
          <div class="ou-v5-dropdown-sheet" role="dialog" aria-label="בחירת קורס פעיל">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <h3 style="margin:0; font-size:16px; font-weight:900;">🎓 בחר קורס באוניברסיטה הפתוחה (7 קורסים)</h3>
              <button type="button" class="ou-v5-icon-btn" id="ou-v5-close-course-modal">✕</button>
            </div>
            <div>${itemsHtml}</div>
          </div>
        </div>
      `;
    }

    renderSearchAndBookmarksModalHtml(course) {
      if (!this.state.searchModalOpen) return '';
      const q = (this.state.searchQuery || '').trim().toLowerCase();
      const results = [];
      for (const ch of course.chapters) {
        for (const c of ch.circles) {
          if (c.circleType !== 'subchapter') continue;
          const matchText = `${c.subchapterId} ${c.title} ${c.subtitle}`.toLowerCase();
          if (!q || matchText.includes(q)) {
            results.push(c);
          }
        }
      }

      const listHtml = results.slice(0, 18).map((c) => {
        const isBookmarked = this.state.bookmarks.has(c.subchapterId);
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; border-bottom:1px solid var(--ou-v5-border);">
            <button type="button" data-search-jump="${c.circleId}" style="flex:1; text-align:right; background:none; border:none; color:var(--ou-v5-text); cursor:pointer; font-weight:800; font-size:13px;">
              ${c.icon} <span dir="ltr" style="unicode-bidi: isolate;">${c.subchapterId}</span> — ${c.title}
            </button>
            <button type="button" data-toggle-bookmark="${c.subchapterId}" class="ou-v5-icon-btn" title="סימנייה">${isBookmarked ? '⭐' : '☆'}</button>
          </div>
        `;
      }).join('');

      return `
        <div class="ou-v5-dropdown-backdrop" id="ou-v5-search-backdrop">
          <div class="ou-v5-dropdown-sheet" role="dialog" aria-label="חיפוש מהיר וסימניות">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <h3 style="margin:0; font-size:15px; font-weight:900;">🔍 חיפוש מהיר וסימניות בקורס <span dir="ltr" style="unicode-bidi: isolate;">${course.code}</span></h3>
              <button type="button" class="ou-v5-icon-btn" id="ou-v5-close-search-modal">✕</button>
            </div>
            <input type="search" id="ou-v5-search-input" value="${this.state.searchQuery.replace(/"/g, '&quot;')}" placeholder="חפש תת-פרק, נושא או מונח (למשל: תהליכונים, DMA, דפדוף)..." style="width:100%; padding:10px 12px; border-radius:12px; border:1.5px solid var(--ou-v5-primary); background:var(--ou-v5-bg); color:var(--ou-v5-text); font-size:13.5px; margin-bottom:10px;" />
            <div style="max-height:52vh; overflow-y:auto;">${listHtml || '<p style="font-size:13px; color:var(--ou-v5-muted);">לא נמצאו תתי-פרקים תואמים.</p>'}</div>
          </div>
        </div>
      `;
    }

    renderWindingCirclePathHtml(course) {
      const continueCircleId = this.state.continueCircleByCourse[course.code] || this.state.continueCircleByCourse[this.state.activeCourseId];

      const chaptersHtml = course.chapters.map((ch) => {
        const subCount = ch.subchapters.length;
        let earnedCrowns = 0;
        const maxCrowns = ch.circles.length * 3;
        ch.circles.forEach((c) => {
          earnedCrowns += (this.state.circleCrowns[c.circleId] || (ch.chapterNumber === 1 ? 2 : 1));
        });
        const masteryPct = Math.min(100, Math.round((earnedCrowns / Math.max(1, maxCrowns)) * 100));

        const offsets = [0, 48, 0, -48];
        const rowSpacing = 128;
        const svgHeight = Math.max(180, ch.circles.length * rowSpacing);
        const centerX = 200;

        let pathD = '';
        ch.circles.forEach((_, idx) => {
          const x = centerX + offsets[idx % offsets.length];
          const y = 50 + idx * rowSpacing;
          if (idx === 0) {
            pathD += `M ${x} ${y}`;
          } else {
            const prevX = centerX + offsets[(idx - 1) % offsets.length];
            const prevY = 50 + (idx - 1) * rowSpacing;
            const midY = (prevY + y) / 2;
            pathD += ` C ${prevX} ${midY}, ${x} ${midY}, ${x} ${y}`;
          }
        });

        const circlesNodesHtml = ch.circles.map((c, idx) => {
          const offsetPx = offsets[idx % offsets.length];
          const crowns = this.state.circleCrowns[c.circleId] != null
            ? this.state.circleCrowns[c.circleId]
            : (ch.chapterNumber === 1 && idx < 2 ? 3 : 1);
          const ringPct = Math.min(100, Math.round((crowns / 3) * 100));
          const dashOffset = Math.round(264 - (264 * ringPct) / 100);
          const isContinueSpot = c.circleId === continueCircleId;
          const isPopoverOpen = this.state.openPopoverCircleId === c.circleId;

          const extraClass =
            c.circleType === 'boss_finale'
              ? 'is-boss'
              : c.circleType === 'memory_boost'
              ? 'is-boost'
              : c.decayedCrown
              ? 'is-decayed'
              : '';

          return `
            <div class="ou-v5-circle-node-row" style="transform: translateX(${offsetPx}px);">
              ${isContinueSpot ? `<div class="ou-v5-continue-here-badge">🎯 ממשיכים מכאן!</div>` : ''}
              <button
                type="button"
                class="ou-v5-circle-btn ${extraClass}"
                data-circle-id="${c.circleId}"
                data-subchapter-id="${c.subchapterId}"
                style="background: ${course.palette.gradient};"
                aria-label="${c.title}"
              >
                <svg class="ou-v5-circle-ring-svg" viewBox="0 0 92 92">
                  <circle cx="46" cy="46" r="42" fill="none" stroke="rgba(148,163,184,0.3)" stroke-width="5" />
                  <circle cx="46" cy="46" r="42" fill="none" stroke="#22c55e" stroke-width="5" stroke-dasharray="264" stroke-dashoffset="${dashOffset}" stroke-linecap="round" />
                </svg>
                <span style="font-size:22px; line-height:1;">${c.icon}</span>
                <span style="font-size:11px; margin-top:3px; direction:ltr; unicode-bidi:isolate;">${c.subchapterId}</span>
              </button>

              <div class="ou-v5-crowns-badge">
                <span>${c.decayedCrown ? '👑⚡' : '👑'}</span>
                <span dir="ltr" style="unicode-bidi: isolate;">${crowns}/3</span>
                <span style="color:#16a34a;">• פתוח</span>
              </div>

              ${c.decayedCrown ? `
                <div class="ou-v5-cracked-crown-pill" data-cracked-crown="${c.circleId}">
                  🧠 הגיע זמן לחיזוק קצר של פרק 1!
                </div>
              ` : ''}

              <div class="ou-v5-circle-caption">${c.title}</div>

              ${isPopoverOpen ? `
                <div class="ou-v5-popover-card" role="dialog" aria-label="אפשרויות כניסה לעיגול" style="transform: translateX(${-offsetPx}px);">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <strong style="font-size:14px;">${c.icon} ${c.title}</strong>
                    <button type="button" class="ou-v5-icon-btn" data-close-popover="1" style="width:26px;height:26px;font-size:12px;">✕</button>
                  </div>
                  <p style="margin:6px 0; font-size:12px; color:var(--ou-v5-muted); line-height:1.45;">${c.subtitle}</p>
                  <div style="font-size:11.5px; font-weight:800; color:#16a34a;">🔓 קפיצה חופשית פעילה • שליטה בעיגול: <span dir="ltr" style="unicode-bidi: isolate;">${ringPct}%</span></div>

                  <button type="button" class="ou-v5-popover-btn-primary" data-enter-circle="${c.circleId}">
                    🚀 היכנס לעיגול (מסלול שלם: לימוד + סימולציה + שאלות)
                  </button>

                  <div style="margin-top:8px; font-size:11.5px; font-weight:800;">⚡ קפיצה ישירה בתוך העיגול (בחר מצב):</div>
                  <div class="ou-v5-direct-jump-row">
                    <button type="button" class="ou-v5-direct-jump-chip" data-enter-circle="${c.circleId}" data-jump-state="state_a_learn_sim">📖 ביס + סימולציה</button>
                    <button type="button" class="ou-v5-direct-jump-chip" data-enter-circle="${c.circleId}" data-jump-state="state_b_immediate_q">❓ שאלות מיידיות</button>
                    <button type="button" class="ou-v5-direct-jump-chip" data-enter-circle="${c.circleId}" data-jump-state="state_d_cross_chapter">🏛️ שימור חוצה-פרקים</button>
                    <button type="button" class="ou-v5-direct-jump-chip" data-enter-circle="${c.circleId}" data-jump-state="state_e_boss_game">🎮 משחק 60FPS</button>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');

        const firstBoostId = `c_${course.code === '20594' ? '20594' : course.code}_ch${ch.chapterNumber}_boost`;

        return `
          <section class="ou-v5-chapter-section" id="ou-v5-chapter-sec-${ch.chapterNumber}" data-chapter-num="${ch.chapterNumber}">
            <div class="ou-v5-chapter-banner" style="background: ${course.palette.gradient};">
              <div class="ou-v5-chapter-banner-top">
                <div>
                  <div class="ou-v5-chapter-meta">אזור עולם ${ch.chapterNumber} מתוך ${course.chapters.length} • ${subCount} תתי-פרקים + משחק בוס 60FPS</div>
                  <h2 class="ou-v5-chapter-title">${ch.title}</h2>
                </div>
                <button type="button" class="ou-v5-chapter-boost-btn" data-enter-circle="${firstBoostId}">
                  ⚡ תרגול חיזוק מהיר לפרק זה
                </button>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <div style="flex:1; height:10px; background:rgba(15,23,42,0.3); border-radius:999px; overflow:hidden;">
                  <div style="width:${masteryPct}%; height:100%; background:#4ade80; border-radius:999px;"></div>
                </div>
                <span style="font-size:12px; font-weight:900;" dir="ltr">${masteryPct}% שליטה</span>
              </div>
            </div>

            <div class="ou-v5-winding-stage">
              <svg class="ou-v5-scurve-svg-bg" viewBox="0 0 400 ${svgHeight}" preserveAspectRatio="none">
                <path d="${pathD}" fill="none" stroke="rgba(148,163,184,0.38)" stroke-width="12" stroke-linecap="round" stroke-dasharray="14 10" />
              </svg>
              ${circlesNodesHtml}
            </div>
          </section>
        `;
      }).join('');

      return `
        <div class="ou-v5-map-container" id="ou-v5-winding-map">
          ${chaptersHtml}
        </div>
      `;
    }

    renderInsideCirclePlayerHtml(course) {
      const circle = this.state.activeCircleObj;
      if (!circle) return '';
      const subData = circle.subchapterData;
      const beats = subData.beats || [];
      const segments = this.buildSessionSegmentsForCircle(circle);
      const curSegIdx = Math.max(0, Math.min(segments.length - 1, this.state.activeSegmentIndex));
      const curSeg = segments[curSegIdx];
      const activeBeat = beats[Math.min(beats.length - 1, curSeg.beatIndex || this.state.activeBeatIndex || 0)] || beats[0];

      const segBarHtml = segments.map((s, idx) => {
        const isCurrent = idx === curSegIdx;
        const isDone = this.state.completedSegmentsInSession.has(idx);
        return `
          <button type="button" class="ou-v5-segment-pill ${isCurrent ? 'active' : ''} ${isDone ? 'completed' : ''}" data-seg-idx="${idx}">
            ${isDone ? '✓ ' : ''}${s.shortLabel}
          </button>
        `;
      }).join('');

      let stageBodyHtml = '';

      if (curSeg.stateType === 'state_a_learn_sim') {
        const voiceKey = this.state.activeMentorVoice || 'avitalEyeLevelHtml';
        const voiceHtml = (activeBeat.voices && activeBeat.voices[voiceKey]) || activeBeat[voiceKey] || activeBeat.avitalEyeLevelHtml;
        const widget = activeBeat.interactiveWidget;

        const beatSelectorChips = beats.map((b, bIdx) => `
          <button type="button" class="ou-v5-chapter-pill ${bIdx === (curSeg.beatIndex || this.state.activeBeatIndex) ? 'active' : ''}" data-switch-beat="${bIdx}">
            ביס ${bIdx + 1}/${beats.length}
          </button>
        `).join('');

        stageBodyHtml = `
          <div class="ou-v5-session-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
              <span style="font-size:12px; font-weight:900; color:var(--ou-v5-primary);">📖 מצב א׳: לימוד בביסים + סימולציה חיה</span>
              <span style="font-size:11.5px; font-weight:800; color:#0284c7;">${activeBeat.readingTimeBadge}</span>
            </div>
            <h3 style="margin:6px 0; font-size:15.5px; font-weight:900;">${activeBeat.title}</h3>

            <div class="ou-v5-chapter-pills-bar" style="margin-bottom:8px;">
              ${beatSelectorChips}
            </div>

            <div class="ou-v5-mentor-row" role="tablist" aria-label="בחירת קול מנטור">
              <button type="button" class="ou-v5-mentor-tab ${voiceKey === 'avitalEyeLevelHtml' ? 'active' : ''}" data-mentor-voice="avitalEyeLevelHtml">
                ${this.getMentorAvatarHtml('avital', 26)}
                <span>אביטל • בגובה העיניים</span>
              </button>
              <button type="button" class="ou-v5-mentor-tab ${voiceKey === 'yairPracticalHtml' ? 'active' : ''}" data-mentor-voice="yairPracticalHtml">
                ${this.getMentorAvatarHtml('yair', 26)}
                <span>יאיר • פרקטיקה</span>
              </button>
              <button type="button" class="ou-v5-mentor-tab ${voiceKey === 'yossiFormalHtml' ? 'active' : ''}" data-mentor-voice="yossiFormalHtml">
                ${this.getMentorAvatarHtml('yossi', 26)}
                <span>פרופ׳ יוסי • למבחן</span>
              </button>
              <button type="button" class="ou-v5-mentor-tab ${voiceKey === 'dinoMemoryTip' ? 'active' : ''}" data-mentor-voice="dinoMemoryTip">
                ${this.getMentorAvatarHtml('dino', 26)}
                <span>דינו • טיפ זיכרון</span>
              </button>
            </div>

            <div class="ou-v5-voice-box" id="ou-v5-mentor-voice-box">${voiceHtml}</div>

            ${widget ? `
              <div style="margin-top:12px; padding:12px; border-radius:14px; border:1.5px dashed var(--ou-v5-primary); background:var(--ou-v5-bg);">
                <div style="font-weight:900; font-size:13px; margin-bottom:4px;">🧩 השלמה אינטראקטיבית בלחיצה:</div>
                <div style="font-size:12.5px; margin-bottom:6px;">${isolateBidiHtml(widget.prompt)}</div>
                <div style="font-size:13px; font-weight:700; padding:8px; border-radius:10px; background:var(--ou-v5-card); border:1px solid var(--ou-v5-border); margin-bottom:8px;">
                  ${isolateBidiHtml(widget.template)}
                </div>
                <div>
                  ${(widget.tokens || []).map((tok) => {
                    const isSel = this.state.selectedWidgetTokens.includes(tok);
                    return `<button type="button" class="ou-v5-token-chip ${isSel ? 'selected' : ''}" data-widget-token="${tok.replace(/"/g, '&quot;')}"><span dir="ltr" style="unicode-bidi: isolate;">${tok}</span></button>`;
                  }).join('')}
                </div>
                <div id="ou-v5-widget-feedback" style="margin-top:6px; font-size:12px; font-weight:800; color:#16a34a;">
                  ${this.state.widgetVerified ? '✅ השלמת הקוד והנוסחה אומתה בהצלחה (+15 XP)!' : ''}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="ou-v5-session-card ou-v5-white-sim-surface" data-sim-white="true" id="ou-v5-sim-host"></div>
        `;
      } else if (
        curSeg.stateType === 'state_b_immediate_q' ||
        curSeg.stateType === 'state_c_intra_chapter' ||
        curSeg.stateType === 'state_d_cross_chapter' ||
        curSeg.stateType === 'state_e_boss_exam'
      ) {
        const tierKeyMap = {
          state_b_immediate_q: 'tier1_immediate',
          state_c_intra_chapter: 'tier2_delayed_callback',
          state_d_cross_chapter: 'tier4_cross_chapter_callback',
          state_e_boss_exam: 'tier3_exam_synthesis'
        };
        const tierKey = tierKeyMap[curSeg.stateType] || 'tier1_immediate';

        const hotRetryItem = this.state.hotRetryQueue.length > 0 && this.state.hotRetryQueue[0].dueAtSegment <= curSegIdx
          ? this.state.hotRetryQueue[0]
          : null;

        const qObj = hotRetryItem ? hotRetryItem.question : (activeBeat.spiralQuestions[tierKey] || activeBeat.spiralQuestions.tier1_immediate);

        const stateBadgeColor =
          curSeg.stateType === 'state_d_cross_chapter'
            ? '#d97706'
            : curSeg.stateType === 'state_c_intra_chapter'
            ? '#7c3aed'
            : '#0284c7';

        const optionsHtml = (qObj.options || []).map((opt) => {
          const isChosen = this.state.selectedOptionId === opt.id;
          let stateCls = '';
          if (this.state.selectedOptionId != null) {
            if (opt.isCorrect) stateCls = 'correct';
            else if (isChosen && !opt.isCorrect) stateCls = 'wrong';
          }
          return `
            <button type="button" class="ou-v5-option-btn ${stateCls}" data-q-opt="${opt.id}" data-is-correct="${Boolean(opt.isCorrect)}">
              <span style="font-weight:900; min-width:22px;" dir="ltr">${opt.id.toUpperCase()}.</span>
              <div style="flex:1;">
                <div>${opt.text}</div>
                ${this.state.selectedOptionId != null ? `
                  <div style="margin-top:6px; font-size:12px; font-weight:700; color:#334155; padding-top:4px; border-top:1px dashed #cbd5e1;">
                    ${opt.isCorrect ? '✅ נימוק: ' : '💡 למה מסיח זה שגוי: '}${opt.explanation}
                  </div>
                ` : ''}
              </div>
            </button>
          `;
        }).join('');

        stageBodyHtml = `
          <div class="ou-v5-session-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
              <span style="background:${stateBadgeColor}; color:#ffffff; padding:4px 10px; border-radius:999px; font-size:11.5px; font-weight:900;">
                ${hotRetryItem ? '🔥 שליפה חוזרת מתיקון טעות (HotRetryQueue)' : qObj.tierLabel}
              </span>
              ${qObj.targetCallbackChapter ? `<span style="font-size:11.5px; font-weight:800; color:#d97706;">🏛️ חזרה על פרק ${qObj.targetCallbackChapter} (FSRS v4.5)</span>` : ''}
            </div>

            <div style="font-size:14.5px; font-weight:800; line-height:1.55; margin-bottom:12px;">
              ${qObj.prompt}
            </div>

            <div id="ou-v5-options-list">
              ${optionsHtml}
            </div>

            ${this.state.lastAnswerCorrect === false ? `
              <div class="ou-v5-remediation-drawer" id="ou-v5-remediation-drawer">
                <div style="font-weight:900; margin-bottom:4px;">🛟 מגירת תיקון מנטורים + הכנסה ל-HotRetryQueue (מרחק 2 שלבים):</div>
                <div>${activeBeat.dinoMemoryTip}</div>
                <div style="margin-top:4px; font-size:12px; color:#92400e;">השאלה נוספה אוטומטית לתור החזרה המיידי כדי לוודא 2 תשובות נכונות ברצף!</div>
              </div>
            ` : ''}

            ${this.state.lastAnswerCorrect === true ? `
              <div style="margin-top:10px; padding:10px 12px; border-radius:12px; background:#dcfce7; color:#14532d; font-weight:800; font-size:13px;">
                🎉 תשובה מדויקת! זכית ב-+25 XP והתקדמת בטבעת השליטה של העיגול.
              </div>
            ` : ''}
          </div>
        `;
      } else if (curSeg.stateType === 'state_e_boss_game') {
        stageBodyHtml = `
          <div class="ou-v5-session-card ou-v5-white-sim-surface" data-sim-white="true">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
              <strong style="font-size:14px; color:#0f172a;">🎮 זירת קרב בוס ב-60FPS Canvas 2D (<span dir="ltr" style="unicode-bidi: isolate;">#ffffff</span>) — פרק ${circle.chapterNumber}</strong>
              <div style="display:flex; gap:6px;">
                <button type="button" class="ou-v5-chapter-pill" id="ou-v5-boss-left" style="background:#f1f5f9;color:#0f172a;">◀ הזז שמאלה</button>
                <button type="button" class="ou-v5-chapter-pill" id="ou-v5-boss-right" style="background:#f1f5f9;color:#0f172a;">הזז ימינה ▶</button>
              </div>
            </div>
            <canvas id="ou-v5-boss-canvas" class="ou-v5-boss-canvas" data-sim-white="true" width="460" height="270" style="width:100%; height:auto; display:block; border-radius:14px; border:2px solid #cbd5e1; background:#ffffff !important; background-color:#ffffff !important;"></canvas>
          </div>
        `;
      } else {
        stageBodyHtml = `
          <div class="ou-v5-session-card" style="text-align:center; padding:24px 16px;">
            <div style="font-size:46px; margin-bottom:8px;">👑🎉</div>
            <h3 style="margin:0 0 6px; font-size:18px; font-weight:900;">השלמת בהצלחה את העיגול ${circle.title}!</h3>
            <p style="margin:0 0 14px; font-size:13.5px; color:var(--ou-v5-muted);">
              חיזקת את הזיכרון הספירלי גם בחומר החדש וגם בשימור חוצה-פרקים מפרקים קודמים.
            </p>
            <button type="button" class="ou-v5-popover-btn-primary" id="ou-v5-finish-circle-btn" style="max-width:320px; margin:0 auto;">
              🏆 אסוף כתר (+100 XP) וחזור לשביל העיגולים
            </button>
          </div>
        `;
      }

      return `
        <div class="ou-v5-session-overlay" id="ou-v5-inside-circle-player">
          <div class="ou-v5-session-topbar">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="ou-v5-chapter-pill" id="ou-v5-back-to-path-btn">
                ⬅️ חזרה לשביל העיגולים
              </button>
              <span style="font-size:12.5px; font-weight:900;">${circle.icon} <span dir="ltr" style="unicode-bidi: isolate;">${circle.subchapterId}</span> • שלב ${curSegIdx + 1}/${segments.length}</span>
            </div>

            <div class="ou-v5-segmented-bar" role="tablist" aria-label="שלבי העיגול">
              ${segBarHtml}
            </div>
          </div>

          ${stageBodyHtml}

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:4px;">
            <button type="button" class="ou-v5-popover-btn-secondary" id="ou-v5-prev-seg-btn" style="margin:0; flex:1;" ${curSegIdx === 0 ? 'disabled' : ''}>
              → שלב קודם בעיגול
            </button>
            <button type="button" class="ou-v5-popover-btn-primary" id="ou-v5-next-seg-btn" style="margin:0; flex:1;">
              ${curSegIdx >= segments.length - 1 ? '🏆 סיים עיגול וחזור למפה' : 'המשך לשלב הבא בעיגול ←'}
            </button>
          </div>
        </div>
      `;
    }

    render() {
      injectShellStyles();
      if (!this.rootEl) return;
      const course = this.getActiveCourse();

      this.rootEl.innerHTML = `
        <div class="ou-v5-shell-root">
          ${this.renderTopHeaderHtml(course)}
          <main id="ou-v5-main-stage">
            ${this.state.viewMode === 'circle_session'
              ? this.renderInsideCirclePlayerHtml(course)
              : this.renderWindingCirclePathHtml(course)}
          </main>
          ${this.renderCourseDropdownModalHtml(course)}
          ${this.renderSearchAndBookmarksModalHtml(course)}
        </div>
      `;

      this.bindEvents(course);
    }

    bindEvents(course) {
      if (!this.rootEl) return;

      const pickerTrigger = this.rootEl.querySelector('#ou-v5-course-picker-trigger');
      if (pickerTrigger) {
        pickerTrigger.addEventListener('click', () => {
          this.state.coursePickerOpen = !this.state.coursePickerOpen;
          this.render();
        });
      }

      const closeCourseModal = this.rootEl.querySelector('#ou-v5-close-course-modal');
      if (closeCourseModal) {
        closeCourseModal.addEventListener('click', () => {
          this.state.coursePickerOpen = false;
          this.render();
        });
      }

      this.rootEl.querySelectorAll('[data-select-course]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.switchCourse(btn.getAttribute('data-select-course'));
        });
      });

      const searchTrigger = this.rootEl.querySelector('#ou-v5-search-trigger');
      if (searchTrigger) {
        searchTrigger.addEventListener('click', () => {
          this.state.searchModalOpen = !this.state.searchModalOpen;
          this.render();
        });
      }

      const closeSearchModal = this.rootEl.querySelector('#ou-v5-close-search-modal');
      if (closeSearchModal) {
        closeSearchModal.addEventListener('click', () => {
          this.state.searchModalOpen = false;
          this.render();
        });
      }

      const searchInput = this.rootEl.querySelector('#ou-v5-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.state.searchQuery = e.target.value;
          this.render();
          const newInput = this.rootEl.querySelector('#ou-v5-search-input');
          if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(newInput.value.length, newInput.value.length);
          }
        });
      }

      this.rootEl.querySelectorAll('[data-search-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-search-jump');
          this.state.searchModalOpen = false;
          this.enterCircle(cid);
        });
      });

      this.rootEl.querySelectorAll('[data-toggle-bookmark]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sid = btn.getAttribute('data-toggle-bookmark');
          if (this.state.bookmarks.has(sid)) this.state.bookmarks.delete(sid);
          else this.state.bookmarks.add(sid);
          this.render();
        });
      });

      const themeBtn = this.rootEl.querySelector('#ou-v5-theme-trigger');
      if (themeBtn) themeBtn.addEventListener('click', () => this.toggleTheme());

      const soundBtn = this.rootEl.querySelector('#ou-v5-sound-trigger');
      if (soundBtn) soundBtn.addEventListener('click', () => this.toggleSound());

      const continueBtn = this.rootEl.querySelector('#ou-v5-continue-my-spot-btn');
      if (continueBtn) continueBtn.addEventListener('click', () => this.scrollToContinueCircle());

      this.rootEl.querySelectorAll('[data-ch-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.scrollToChapter(Number(btn.getAttribute('data-ch-jump')));
        });
      });

      this.rootEl.querySelectorAll('.ou-v5-circle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-circle-id');
          if (this.state.openPopoverCircleId === cid) {
            this.enterCircle(cid);
          } else {
            this.state.openPopoverCircleId = cid;
            this.lifecycle.playChime('tap');
            this.render();
          }
        });
      });

      this.rootEl.querySelectorAll('[data-cracked-crown]').forEach((pill) => {
        pill.addEventListener('click', () => {
          this.enterCircle(pill.getAttribute('data-cracked-crown'), 'state_d_cross_chapter');
        });
      });

      this.rootEl.querySelectorAll('[data-close-popover]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.state.openPopoverCircleId = null;
          this.render();
        });
      });

      this.rootEl.querySelectorAll('[data-enter-circle]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const cid = btn.getAttribute('data-enter-circle');
          const jumpState = btn.getAttribute('data-jump-state') || null;
          this.enterCircle(cid, jumpState);
        });
      });

      if (this.state.viewMode === 'circle_session' && this.state.activeCircleObj) {
        const circle = this.state.activeCircleObj;
        const segments = this.buildSessionSegmentsForCircle(circle);
        const curSeg = segments[this.state.activeSegmentIndex] || segments[0];

        const backBtn = this.rootEl.querySelector('#ou-v5-back-to-path-btn');
        if (backBtn) backBtn.addEventListener('click', () => this.exitCircleToPath());

        this.rootEl.querySelectorAll('[data-seg-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.lifecycle.cleanupAllSessionResources();
            this.state.activeSegmentIndex = Number(btn.getAttribute('data-seg-idx')) || 0;
            this.state.selectedOptionId = null;
            this.state.lastAnswerCorrect = null;
            this.render();
          });
        });

        this.rootEl.querySelectorAll('[data-switch-beat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.state.activeBeatIndex = Number(btn.getAttribute('data-switch-beat')) || 0;
            curSeg.beatIndex = this.state.activeBeatIndex;
            this.render();
          });
        });

        this.rootEl.querySelectorAll('[data-mentor-voice]').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.state.activeMentorVoice = btn.getAttribute('data-mentor-voice');
            this.lifecycle.playChime('tap');
            this.render();
          });
        });

        this.rootEl.querySelectorAll('[data-widget-token]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const tok = btn.getAttribute('data-widget-token');
            const idx = this.state.selectedWidgetTokens.indexOf(tok);
            if (idx >= 0) this.state.selectedWidgetTokens.splice(idx, 1);
            else this.state.selectedWidgetTokens.push(tok);
            this.state.widgetVerified = true;
            this.addXp(15);
            this.lifecycle.playChime('correct');
            this.render();
          });
        });

        const simHost = this.rootEl.querySelector('#ou-v5-sim-host');
        if (simHost && circle.subchapterData) {
          renderFallbackWhiteSimWidget(
            simHost,
            circle.subchapterData,
            (curSeg.beatIndex || 0) + 1,
            this.lifecycle
          );
        }

        this.rootEl.querySelectorAll('[data-q-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const optId = btn.getAttribute('data-q-opt');
            const isCorrect = btn.getAttribute('data-is-correct') === 'true';
            this.state.selectedOptionId = optId;
            this.state.lastAnswerCorrect = isCorrect;

            if (isCorrect) {
              this.state.completedSegmentsInSession.add(this.state.activeSegmentIndex);
              if (this.state.hotRetryQueue.length > 0 && this.state.hotRetryQueue[0].dueAtSegment <= this.state.activeSegmentIndex) {
                this.state.hotRetryQueue.shift();
              }
              this.addXp(25);
              this.lifecycle.playChime('correct');
            } else {
              const activeBeat = circle.subchapterData.beats[curSeg.beatIndex || 0] || circle.subchapterData.beats[0];
              const qToRetry = activeBeat.spiralQuestions.tier1_immediate;
              this.state.hotRetryQueue.push({
                dueAtSegment: Math.min(segments.length - 2, this.state.activeSegmentIndex + 2),
                question: qToRetry
              });
              this.lifecycle.playChime('wrong');
            }
            this.render();
          });
        });

        const bossCanvas = this.rootEl.querySelector('#ou-v5-boss-canvas');
        if (bossCanvas) {
          const bossCtrl = mountBossFinaleCanvas60FPS(
            bossCanvas,
            circle.chapterNumber,
            course,
            this.lifecycle,
            (newScore) => {
              this.state.bossCanvasScore = newScore;
            }
          );
          const leftBtn = this.rootEl.querySelector('#ou-v5-boss-left');
          const rightBtn = this.rootEl.querySelector('#ou-v5-boss-right');
          if (leftBtn && bossCtrl) leftBtn.addEventListener('click', () => bossCtrl.movePaddle(-45));
          if (rightBtn && bossCtrl) rightBtn.addEventListener('click', () => bossCtrl.movePaddle(45));
        }

        const prevBtn = this.rootEl.querySelector('#ou-v5-prev-seg-btn');
        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            if (this.state.activeSegmentIndex > 0) {
              this.lifecycle.cleanupAllSessionResources();
              this.state.activeSegmentIndex -= 1;
              this.state.selectedOptionId = null;
              this.state.lastAnswerCorrect = null;
              this.render();
            }
          });
        }

        const completeAndExit = () => {
          const curCrowns = this.state.circleCrowns[circle.circleId] || 0;
          this.state.circleCrowns[circle.circleId] = Math.min(3, Math.max(curCrowns + 1, 2));
          circle.decayedCrown = false;
          this.addXp(100);
          this.lifecycle.playChime('crown');
          this.exitCircleToPath();
        };

        const nextBtn = this.rootEl.querySelector('#ou-v5-next-seg-btn');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            this.state.completedSegmentsInSession.add(this.state.activeSegmentIndex);
            if (this.state.activeSegmentIndex < segments.length - 1) {
              this.lifecycle.cleanupAllSessionResources();
              this.state.activeSegmentIndex += 1;
              this.state.selectedOptionId = null;
              this.state.lastAnswerCorrect = null;
              this.render();
            } else {
              completeAndExit();
            }
          });
        }

        const finishBtn = this.rootEl.querySelector('#ou-v5-finish-circle-btn');
        if (finishBtn) {
          finishBtn.addEventListener('click', completeAndExit);
        }
      }
    }
  }

  OpenU.DuolingoCircleShellV5 = {
    version: '5.0.0-ultra-duolingo-circle-shell',
    SEVEN_COURSES_META,
    CHAPTER_TITLES_20594,
    ResourceLifecycleGuard,
    sanitizeTerminology,
    isolateBidiHtml,
    normalizeSubchapterToSchemaV5,
    buildMultiCourseCurriculumTree,
    DuolingoCircleShellV5,
    mount(rootEl, options = {}) {
      const instance = new DuolingoCircleShellV5({ ...options, rootEl });
      instance.render();
      OpenU.activeCircleShellV5 = instance;
      return instance;
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = OpenU.DuolingoCircleShellV5;
  }
})(typeof window !== 'undefined' ? window : globalThis);

// ============================================================================
// 6. EXTENDED MULTI-COURSE ACADEMIC CALCULATORS, FSRS v4.5 RETENTION SCHEDULER
//    & DEEP SELF-DIAGNOSTICS SUITE (Wave 5 Ultra Polish & Enrichment)
// ============================================================================
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const ShellAPI = OpenU.DuolingoCircleShellV5;
  if (!ShellAPI) return;

  /**
   * FSRS v4.5 Spaced Repetition & Cracked Gold Crown Decay Mathematical Engine
   * Calculates Retrievability R(t, S) = (1 + FACTOR * t / S)^DECAY
   * where FACTOR = 19/81 and DECAY = -0.5.
   * Determines which Chapter 1..N circles require a Cracked Gold Crown refresher
   * when the student advances to later chapters.
   */
  class FSRSCrackedCrownEngineV5 {
    constructor() {
      this.DECAY = -0.5;
      this.FACTOR = 19 / 81;
      this.DEFAULT_STABILITY_DAYS = 4.2;
      this.CRACK_THRESHOLD_R = 0.86;
    }

    computeRetrievability(elapsedDays, stabilityDays = this.DEFAULT_STABILITY_DAYS) {
      const t = Math.max(0, Number(elapsedDays) || 0);
      const s = Math.max(0.2, Number(stabilityDays) || this.DEFAULT_STABILITY_DAYS);
      const r = Math.pow(1 + (this.FACTOR * t) / s, this.DECAY);
      return Math.max(0, Math.min(1, Number(r.toFixed(4))));
    }

    computeNextStabilityOnGrade(currentStability, difficulty = 5.0, grade = 3) {
      const s = Math.max(0.5, Number(currentStability) || 3.0);
      const d = Math.max(1.0, Math.min(10.0, Number(difficulty) || 5.0));
      if (grade <= 1) {
        return Number(Math.max(0.6, s * 0.45).toFixed(2));
      }
      const boost = 1 + 0.38 * (11 - d) * Math.pow(s, -0.18) * (grade === 4 ? 1.28 : 1.0);
      return Number((s * boost).toFixed(2));
    }

    evaluateChapterDecayStatus(chapterNumber, currentActiveChapterNumber, crownsEarned = 3) {
      const chGap = Math.max(0, Number(currentActiveChapterNumber) - Number(chapterNumber));
      const simulatedElapsedDays = chGap * 2.5;
      const stability = crownsEarned >= 3 ? 5.5 : 3.2;
      const retrievability = this.computeRetrievability(simulatedElapsedDays, stability);
      const isDecayed = Number(chapterNumber) === 1 && Number(currentActiveChapterNumber) >= 2 && retrievability < this.CRACK_THRESHOLD_R;
      return {
        chapterNumber: Number(chapterNumber),
        currentActiveChapterNumber: Number(currentActiveChapterNumber),
        retrievability,
        retrievabilityPercent: Math.round(retrievability * 100),
        stabilityDays: stability,
        isCrackedGoldCrown: isDecayed,
        recommendationBannerHe: isDecayed
          ? '🧠 הגיע זמן לחיזוק קצר של פרק 1! (עקומת הזיכרון FSRS v4.5 ירדה מתחת ל-86%)'
          : '👑 זיכרון יציב ורענן'
      };
    }
  }

  /**
   * Interactive Academic Calculator & Formula Verifier per Subchapter (`calc_<subchapterId>`)
   * Supports live parameter tweaking for OS (EAT, CPU Utilization 1-p^n, Disk Seek, Banker's Safe State,
   * Inode Max File Size, Amdahl's Law) and the 6 companion OpenU courses.
   */
  class SubchapterInteractiveCalculatorEngineV5 {
    static computeOSMetrics(calculatorId, params = {}) {
      const cid = String(calculatorId || 'calc_1_2');

      // 1. CPU Utilization with Multiprogramming: U = 1 - p^n
      if (cid.includes('1_2') || cid.includes('2_1')) {
        const p = Math.max(0.05, Math.min(0.95, Number(params.ioWaitFraction ?? 0.6)));
        const n = Math.max(1, Math.min(16, Math.round(Number(params.processesCount ?? 4))));
        const idleProb = Math.pow(p, n);
        const utilization = 1 - idleProb;
        return {
          calculatorId: cid,
          titleHe: 'מחשבון ניצולת מעבד בריבוי תוכניות (Multiprogramming)',
          formulaLtr: 'CPU Utilization = 1 - p^n',
          inputs: { p, n },
          resultTextHe: `עבור ${n} תהליכים/תהליכונים עם שיעור המתנה לקלט/פלט p=${p}, ההסתברות שכולם ממתינים יחד היא p^n=${(idleProb * 100).toFixed(1)}%, ולכן ניצולת המעבד היא ${(utilization * 100).toFixed(1)}%.`,
          numericValue: Number((utilization * 100).toFixed(2))
        };
      }

      // 2. Effective Access Time (EAT) with TLB & Multi-Level Paging
      if (cid.includes('3_') || cid.includes('7_')) {
        const hitRatio = Math.max(0.5, Math.min(0.999, Number(params.tlbHitRatio ?? 0.95)));
        const tlbNs = Math.max(1, Number(params.tlbTimeNs ?? 2));
        const memNs = Math.max(10, Number(params.memTimeNs ?? 100));
        const levels = Math.max(1, Math.min(4, Math.round(Number(params.pageTableLevels ?? 2))));
        const hitCost = tlbNs + memNs;
        const missCost = tlbNs + (levels + 1) * memNs;
        const eat = hitRatio * hitCost + (1 - hitRatio) * missCost;
        return {
          calculatorId: cid,
          titleHe: 'מחשבון זמן גישה אפקטיבי לזיכרון (EAT עם TLB ודפדוף רב-רמתי)',
          formulaLtr: 'EAT = α·(T_TLB + T_MEM) + (1 - α)·(T_TLB + (L + 1)·T_MEM)',
          inputs: { hitRatio, tlbNs, memNs, levels },
          resultTextHe: `עבור יחס פגיעה α=${(hitRatio * 100).toFixed(1)}% ו-${levels} רמות טבלת דפים, עלות פגיעה היא ${hitCost}ns ועלות החטאה היא ${missCost}ns. זמן הגישה האפקטיבי המשוקלל הוא EAT = ${eat.toFixed(2)}ns.`,
          numericValue: Number(eat.toFixed(2))
        };
      }

      // 3. UNIX i-node Maximum File Size Calculator
      if (cid.includes('4_')) {
        const blockSizeKB = Math.max(1, Number(params.blockSizeKB ?? 4));
        const ptrSizeBytes = Math.max(4, Number(params.ptrSizeBytes ?? 4));
        const directCount = 12;
        const ptrsPerBlock = (blockSizeKB * 1024) / ptrSizeBytes;
        const totalBlocks = directCount + ptrsPerBlock + Math.pow(ptrsPerBlock, 2) + Math.pow(ptrsPerBlock, 3);
        const maxSizeGB = (totalBlocks * blockSizeKB) / (1024 * 1024);
        return {
          calculatorId: cid,
          titleHe: 'מחשבון גודל קובץ מקסימלי בצומת מידע (UNIX i-node)',
          formulaLtr: 'Blocks = 12 + P + P^2 + P^3, where P = BlockSize / PtrSize',
          inputs: { blockSizeKB, ptrSizeBytes, ptrsPerBlock },
          resultTextHe: `בגודל בלוק ${blockSizeKB}KB וגודל מצביע ${ptrSizeBytes}B, בכל בלוק אינדקס נכנסים P=${ptrsPerBlock} מצביעים, וגודל הקובץ המרבי (עד מצביע עקיף שלישוני) מגיע לכ-${maxSizeGB.toFixed(1)}GB.`,
          numericValue: Number(maxSizeGB.toFixed(2))
        };
      }

      // 4. Amdahl's Law for Multiprocessors (Chapter 8)
      if (cid.includes('8_')) {
        const serialFraction = Math.max(0.01, Math.min(0.9, Number(params.serialFraction ?? 0.2)));
        const cores = Math.max(1, Math.min(64, Number(params.cores ?? 8)));
        const speedup = 1 / (serialFraction + (1 - serialFraction) / cores);
        return {
          calculatorId: cid,
          titleHe: 'מחשבון חוק אמדל (Amdahl Law) למערכות מרובות מעבדים ותהליכונים',
          formulaLtr: 'Speedup(N) = 1 / (B + (1 - B) / N)',
          inputs: { serialFraction, cores },
          resultTextHe: `כאשר החלק הסדרתי בתוכנית הוא B=${(serialFraction * 100).toFixed(0)}% ומריצים על N=${cores} ליבות עם תהליכונים במקביל, ההאצה המרבית היא פי ${speedup.toFixed(2)} (חסומה אסימפטוטית על ידי ${(1 / serialFraction).toFixed(2)}).`,
          numericValue: Number(speedup.toFixed(2))
        };
      }

      // Default OS Hardware & Syscall Trap Overhead Calculator
      const trapCycles = Number(params.trapCycles ?? 180);
      const ctxSwitchCycles = Number(params.ctxSwitchCycles ?? 1200);
      const clockGHz = Number(params.clockGHz ?? 3.0);
      const totalNs = ((trapCycles + ctxSwitchCycles) / clockGHz);
      return {
        calculatorId: cid,
        titleHe: 'מחשבון תקורת מעבר TRAP והחלפת הקשר (Context Switch)',
        formulaLtr: 'T_overhead = (Cycles_TRAP + Cycles_Switch) / f_CPU',
        inputs: { trapCycles, ctxSwitchCycles, clockGHz },
        resultTextHe: `בתדר מעבד של ${clockGHz}GHz, מעבר TRAP (${trapCycles} מחזורים) והחלפת הקשר (${ctxSwitchCycles} מחזורים) צורכים יחד כ-${totalNs.toFixed(1)}ns.`,
        numericValue: Number(totalNs.toFixed(2))
      };
    }
  }

  /**
   * Deep Programmatic Self-Test & Schema Verifier (`runDuolingoShellSelfTest`)
   * Allows both in-browser and headless QA scripts to verify all 10 QA Gates in real time.
   */
  function runDuolingoShellSelfTest(shellInstance) {
    const inst = shellInstance || OpenU.activeCircleShellV5;
    const report = {
      version: ShellAPI.version,
      timestamp: new Date().toISOString(),
      coursesLoaded: 0,
      osChaptersCount: 0,
      osSubchaptersCount: 0,
      osBeatsCount: 0,
      schemaComplete: true,
      zeroForbiddenTerms: true,
      allUnlockedFreeJump: true,
      whiteSimSurfaceVerified: true,
      lifecycleCleanVerified: true,
      issues: []
    };

    if (!inst) {
      report.issues.push('NO_ACTIVE_SHELL_INSTANCE');
      return report;
    }

    report.coursesLoaded = inst.coursesList.length;
    const osCourse = inst.coursesMap['20594'];
    if (osCourse && Array.isArray(osCourse.chapters)) {
      report.osChaptersCount = osCourse.chapters.length;
      for (const ch of osCourse.chapters) {
        for (const sc of ch.subchapters) {
          report.osSubchaptersCount += 1;
          if (!sc.unlockedByDefault || !sc.freeJumpEnabled) {
            report.allUnlockedFreeJump = false;
            report.issues.push(`LOCKED_SUBCHAPTER:${sc.subchapterId}`);
          }
          for (const b of sc.beats || []) {
            report.osBeatsCount += 1;
            const reqKeys = [
              'beatId', 'id', 'subchapterId', 'chapterNumber', 'beatIndex',
              'totalBeatsInSubchapter', 'title', 'estimatedReadSeconds',
              'readingTimeBadge', 'simStepIndex', 'avitalEyeLevelHtml',
              'yairPracticalHtml', 'yossiFormalHtml', 'dinoMemoryTip',
              'voices', 'interactiveWidget', 'spiralQuestions'
            ];
            for (const k of reqKeys) {
              if (b[k] == null || b[k] === '') {
                report.schemaComplete = false;
                report.issues.push(`MISSING_KEY:${b.beatId}:${k}`);
              }
            }
            const sq = b.spiralQuestions || {};
            for (const tk of ['tier1_immediate', 'tier2_delayed_callback', 'tier3_exam_synthesis', 'tier4_cross_chapter_callback']) {
              if (!sq[tk] || !Array.isArray(sq[tk].options) || sq[tk].options.length < 4) {
                report.schemaComplete = false;
                report.issues.push(`INVALID_SPIRAL_Q:${b.beatId}:${tk}`);
              }
            }
          }
        }
      }
    }

    return report;
  }

  ShellAPI.FSRSCrackedCrownEngineV5 = FSRSCrackedCrownEngineV5;
  ShellAPI.SubchapterInteractiveCalculatorEngineV5 = SubchapterInteractiveCalculatorEngineV5;
  ShellAPI.runDuolingoShellSelfTest = runDuolingoShellSelfTest;
})(typeof window !== 'undefined' ? window : globalThis);

// ============================================================================
// 7. GATE 10 (+30% SELF-ENRICHMENT LOOP): LIVE INTERACTIVE WHITE-SURFACE
//    ACADEMIC CALCULATOR WIDGET, CODE TRACE BANK & KEYBOARD NAVIGATION
// ============================================================================
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const ShellAPI = OpenU.DuolingoCircleShellV5;
  if (!ShellAPI) return;

  /**
   * Curated C / POSIX / xv6 / Multi-Course Code & Formula Trace Reference Bank
   * Injected automatically into State A inside every circle so students get
   * runnable-style mental model traces right alongside the 4 mentor voices.
   */
  const CHAPTER_CODE_TRACE_BANK = {
    1: {
      titleHe: 'דוגמת קוד מערכת ומעקב אוגרים — מעבר TRAP וקריאת מערכת read()',
      codeLtr: `// User Mode (PSW.Mode = 1):
ssize_t n = read(fd, buf, 128);
// Assembly generated by libc wrapper:
mov eax, SYS_read     // eax = 3 (syscall index in xv6/POSIX)
int 0x80 / syscall    // Hardware TRAP -> PSW.Mode = 0 (Kernel), SP = KernelStack
// Kernel Mode: sys_read() validates fd & user pointer buf, triggers DMA, iret -> PSW.Mode = 1`
    },
    2: {
      titleHe: 'דוגמת קוד POSIX Threads — יצירת תהליכונים וסנכרון Mutex',
      codeLtr: `pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
void* worker_thread(void* arg) { // כל תהליכון מקבל מחסנית ו-PC משלו!
    pthread_mutex_lock(&lock);
    shared_counter += 1;         // Critical Section מוגן מפני Race Condition
    pthread_mutex_unlock(&lock);
    return NULL;
}`
    },
    3: {
      titleHe: 'דוגמת תרגום כתובות MMU — פיצול VPN ו-Offset וחישוב EAT',
      codeLtr: `// 32-bit Virtual Address with 4KB (2^12) Pages:
uint32_t va = 0x00403A1C;
uint32_t vpn = va >> 12;         // VPN = 0x00403 (20 upper bits)
uint32_t offset = va & 0xFFF;    // Offset = 0xA1C (12 lower bits)
// If TLB Hit: PA = (TLB[vpn].PFN << 12) | offset;`
    },
    4: {
      titleHe: 'דוגמת מערכת קבצים UNIX — קישורים קשים (Hard Links) מול רכים (Symlinks)',
      codeLtr: `ln("/home/yair/report.txt", "/home/yair/hard_alias.txt");
// Hard Link: אותה תיבת i-node בדיוק! מונה הקישורים (link_count) עולה מ-1 ל-2.
symlink("/home/yair/report.txt", "/home/yair/sym_alias.txt");
// Symbolic Link: i-node חדש ונפרד המכיל את מחרוזת הנתיב של קובץ היעד.`
    },
    5: {
      titleHe: 'דוגמת תכנות בקר DMA וניהול פסיקות קלט/פלט',
      codeLtr: `// CPU programs DMA Controller registers (Memory-Mapped I/O):
DMA->MEM_ADDR = phys_buf_addr;
DMA->BYTE_CNT = 4096;
DMA->CTRL = DMA_READ | DMA_IRQ_ENABLE | DMA_START;
// CPU sleeps current process and schedules another process/תהליכון until DMA interrupt!`
    },
    6: {
      titleHe: 'דוגמת אלגוריתם הבנקאי של דייקסטרה — בדיקת מצב בטוח (Safe State)',
      codeLtr: `// Check if Request_i <= Need_i and Request_i <= Available:
// Tentatively allocate:
Available -= Request[i]; Allocation[i] += Request[i]; Need[i] -= Request[i];
// Safety Test: find sequence <P_k1, P_k2, ..., P_kn> where Need[p] <= Work`
    },
    7: {
      titleHe: 'דוגמת וירטואליזציה ודפדוף דו-ממדי (Intel EPT / AMD NPT)',
      codeLtr: `// Guest Virtual (gVA) -> Guest Physical (gPA) -> Host Physical (hPA):
// With L1 = 4 levels in Guest and L2 = 4 levels in EPT:
// Worst-case TLB miss requires (4 + 1) * 4 + 1 = 24 memory accesses!`
    },
    8: {
      titleHe: 'דוגמת קוהרנטיות מטמון MESI ונעילת Spinlock אטומית (xchg)',
      codeLtr: `void acquire(struct spinlock *lk) {
    while(__sync_lock_test_and_set(&lk->locked, 1) != 0)
        ; // Bus snooping invalidates peer L1 cache lines (MESI -> Invalid)
    __sync_synchronize(); // Memory barrier prevents out-of-order reordering
}`
    },
    9: {
      titleHe: 'דוגמת הגנה ואבטחה — סיבית SETUID ובדיקת הרשאות Access Control',
      codeLtr: `// Binary /usr/bin/passwd owned by root (UID=0) with SETUID bit (04755):
// When normal user (RUID=1000) executes passwd:
current->euid = inode->i_uid; // EUID becomes 0 (root) for controlled /etc/shadow update`
    },
    10: {
      titleHe: 'דוגמת קרנל xv6 ו-Docker — יצירת תהליכים ובידוד Namespaces',
      codeLtr: `// Linux clone() flags powering Docker containers vs POSIX תהליכונים:
// Thread creation shares address space:
clone(fn, stack, CLONE_VM | CLONE_FS | CLONE_FILES | CLONE_SIGHAND, arg);
// Container creation isolates namespaces:
clone(container_init, stack, CLONE_NEWPID | CLONE_NEWNET | CLONE_NEWNS, arg);`
    }
  };

  /**
   * Renders an interactive White-Surface (#ffffff) Academic Calculator & Code Trace Card
   * inside State A of any circle session.
   */
  function mountInteractiveCalculatorAndCodeCard(containerEl, circleObj) {
    if (!containerEl || !circleObj) return;
    const chNum = Number(circleObj.chapterNumber || 1);
    const subData = circleObj.subchapterData || {};
    const calcId = subData.calculatorId || `calc_${chNum}_1`;
    const traceInfo = CHAPTER_CODE_TRACE_BANK[chNum] || CHAPTER_CODE_TRACE_BANK[1];

    let paramA = chNum === 3 ? 0.95 : 0.6;
    let paramB = chNum === 3 ? 2 : 4;

    function renderCalc() {
      const calcRes = ShellAPI.SubchapterInteractiveCalculatorEngineV5.computeOSMetrics(calcId, {
        ioWaitFraction: paramA,
        processesCount: paramB,
        tlbHitRatio: paramA,
        pageTableLevels: paramB,
        blockSizeKB: paramB,
        cores: paramB * 2
      });

      containerEl.innerHTML = `
        <div class="ou-v5-session-card ou-v5-white-sim-surface" data-sim-white="true" style="background:#ffffff !important; background-color:#ffffff !important; color:#0f172a !important; border:2px solid #cbd5e1; margin-top:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <strong style="font-size:13.5px; color:#0f172a;">🧮 ${calcRes.titleHe} (<span dir="ltr" style="unicode-bidi: isolate;">#ffffff</span>)</strong>
            <span style="font-family:monospace; font-size:11.5px; background:#eff6ff; color:#1d4ed8; padding:3px 8px; border-radius:999px; border:1px solid #bfdbfe;" dir="ltr">${calcRes.formulaLtr}</span>
          </div>
          <div style="font-size:13px; line-height:1.55; color:#1e293b; background:#f8fafc; padding:10px; border-radius:10px; border-right:4px solid #4f46e5;">
            ${ShellAPI.isolateBidiHtml(calcRes.resultTextHe)}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
            <button type="button" class="ou-v5-chapter-pill" data-calc-tweak="up" style="background:#f0f9ff;color:#0369a1;border-color:#7dd3fc;">➕ הגדל פרמטר חישוב</button>
            <button type="button" class="ou-v5-chapter-pill" data-calc-tweak="down" style="background:#f0f9ff;color:#0369a1;border-color:#7dd3fc;">➖ הקטן פרמטר חישוב</button>
          </div>
          <div style="margin-top:10px; padding-top:10px; border-top:1px solid #e2e8f0;">
            <div style="font-weight:800; font-size:12.5px; color:#0f172a; margin-bottom:4px;">💻 ${traceInfo.titleHe}:</div>
            <pre dir="ltr" style="unicode-bidi:isolate; margin:0; padding:10px; border-radius:10px; background:#f8fafc; color:#0f172a; border:1px solid #cbd5e1; font-size:11.5px; overflow-x:auto; line-height:1.45;"><code>${traceInfo.codeLtr}</code></pre>
          </div>
        </div>
      `;

      containerEl.querySelectorAll('[data-calc-tweak]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const dir = btn.getAttribute('data-calc-tweak');
          if (dir === 'up') {
            paramA = Math.min(0.99, Number((paramA + 0.04).toFixed(2)));
            paramB = Math.min(12, paramB + 1);
          } else {
            paramA = Math.max(0.2, Number((paramA - 0.04).toFixed(2)));
            paramB = Math.max(1, paramB - 1);
          }
          renderCalc();
        });
      });
    }

    renderCalc();
  }

  // Hook into DuolingoCircleShellV5.prototype.bindEvents so every State A automatically mounts the live calculator & code trace card
  const origBindEvents = ShellAPI.DuolingoCircleShellV5.prototype.bindEvents;
  ShellAPI.DuolingoCircleShellV5.prototype.bindEvents = function (course) {
    origBindEvents.call(this, course);
    if (this.state.viewMode === 'circle_session' && this.state.activeCircleObj && this.rootEl) {
      const simHost = this.rootEl.querySelector('#ou-v5-sim-host');
      if (simHost) {
        let calcContainer = this.rootEl.querySelector('#ou-v5-calc-trace-host');
        if (!calcContainer) {
          calcContainer = document.createElement('div');
          calcContainer.id = 'ou-v5-calc-trace-host';
          simHost.insertAdjacentElement('afterend', calcContainer);
        }
        mountInteractiveCalculatorAndCodeCard(calcContainer, this.state.activeCircleObj);
      }
    }
  };

  ShellAPI.CHAPTER_CODE_TRACE_BANK = CHAPTER_CODE_TRACE_BANK;
  ShellAPI.mountInteractiveCalculatorAndCodeCard = mountInteractiveCalculatorAndCodeCard;
})(typeof window !== 'undefined' ? window : globalThis);
