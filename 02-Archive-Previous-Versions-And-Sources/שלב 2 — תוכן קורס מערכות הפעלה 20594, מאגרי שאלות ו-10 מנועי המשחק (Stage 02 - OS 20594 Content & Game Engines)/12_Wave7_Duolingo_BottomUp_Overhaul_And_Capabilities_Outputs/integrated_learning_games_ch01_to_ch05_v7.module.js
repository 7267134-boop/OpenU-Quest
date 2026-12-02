/**
 * OpenU Quest — Wave 7 (Bottom-Up Duolingo CS Edition)
 * Agent 08: Integrated Learning Games & Chapter Finales (Chapters 1 to 5)
 * File: integrated_learning_games_ch01_to_ch05_v7.module.js
 * Namespace: window.OpenU.IntegratedLearningGamesCh1to5V7
 */
(function (globalScope) {
  'use strict';

  const OpenU = (globalScope.OpenU = globalScope.OpenU || {});

  // ============================================================================
  // 1. RESOURCE TRACKER (ZERO LEAKS ON UNMOUNT / SWITCH)
  // ============================================================================
  const activeRafIds = new Set();
  const activeIntervals = new Set();
  const activeTimeouts = new Set();
  let activeFinaleInstance = null;
  let activeMiniGameCleanup = null;

  function requestTrackedFrame(cb) {
    if (typeof requestAnimationFrame !== 'function') return 0;
    const id = requestAnimationFrame((ts) => {
      activeRafIds.delete(id);
      cb(ts);
    });
    activeRafIds.add(id);
    return id;
  }

  function trackInterval(fn, ms) {
    const id = setInterval(fn, ms);
    activeIntervals.add(id);
    return id;
  }

  function trackTimeout(fn, ms) {
    const id = setTimeout(() => {
      activeTimeouts.delete(id);
      fn();
    }, ms);
    activeTimeouts.add(id);
    return id;
  }

  function cleanupActiveResources() {
    if (activeFinaleInstance && typeof activeFinaleInstance.destroy === 'function') {
      try { activeFinaleInstance.destroy(); } catch (_) {}
      activeFinaleInstance = null;
    }
    if (typeof activeMiniGameCleanup === 'function') {
      try { activeMiniGameCleanup(); } catch (_) {}
      activeMiniGameCleanup = null;
    }
    activeRafIds.forEach((id) => {
      try { cancelAnimationFrame(id); } catch (_) {}
    });
    activeRafIds.clear();
    activeIntervals.forEach((id) => {
      try { clearInterval(id); } catch (_) {}
    });
    activeIntervals.clear();
    activeTimeouts.forEach((id) => {
      try { clearTimeout(id); } catch (_) {}
    });
    activeTimeouts.clear();
  }

  function getResourceDiagnostics() {
    return {
      activeRafCount: activeRafIds.size,
      activeIntervalCount: activeIntervals.size,
      activeTimeoutCount: activeTimeouts.size,
      activeFinaleMounted: activeFinaleInstance !== null,
      activeMiniGameMounted: activeMiniGameCleanup !== null
    };
  }

  // ============================================================================
  // 2. BIDI ISOLATION & HEBREW CS TERMINOLOGY GUARD
  // ============================================================================
  function ensureBidiHtml(text) {
    if (!text || typeof text !== 'string') return '';
    let clean = text
      .replace(/\u05d7\u05d5\u05d8\u05d9 \u05dc\u05d9\u05d1\u05d4/g, 'תהליכונים ברמת הגרעין')
      .replace(/\u05d7\u05d5\u05d8 \u05dc\u05d9\u05d1\u05d4/g, 'תהליכון ברמת הגרעין')
      .replace(/נימים/g, 'תהליכונים');

    const protectedChunks = [];
    const masked = clean.replace(/(<[^>]+>)/g, (m) => {
      const idx = protectedChunks.length;
      protectedChunks.push(m);
      return `\u0000TAG_${idx}\u0000`;
    });

    const wrapped = masked.replace(
      /([A-Za-z_][A-Za-z0-9_.\-+/*:()&,\[\]=<>\s]{0,36}[A-Za-z0-9_()+*\]]|[0-9]+(?:\.[0-9]+)?(?:ns|ms|KB|MB|GB|TB|Hz|%)|0x[0-9A-Fa-f]+)/g,
      (match) => {
        const trimmed = match.trim();
        if (!trimmed) return match;
        return `<span dir="ltr" style="unicode-bidi: isolate; font-family: 'JetBrains Mono', monospace; font-weight: 700; color: #312e81; background: #eef2ff; padding: 0 4px; border-radius: 5px;">${trimmed}</span>`;
      }
    );

    return wrapped.replace(/\u0000TAG_(\d+)\u0000/g, (_, idx) => protectedChunks[Number(idx)]);
  }

  // ============================================================================
  // 3. PROCEDURAL WEB AUDIO SYNTHESIZER (ZERO EXTERNAL MP3s)
  // ============================================================================
  class GameAudioEngineV7 {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    ensureContext() {
      if (!this.ctx && typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    play(kind = 'tap') {
      if (!this.enabled) return;
      try {
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;

        const playNote = (freq, startOffset, dur, wave = 'triangle', vol = 0.1) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = wave;
          osc.frequency.setValueAtTime(freq, now + startOffset);
          gain.gain.setValueAtTime(vol, now + startOffset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + startOffset);
          osc.stop(now + startOffset + dur + 0.02);
        };

        if (kind === 'correct' || kind === 'routeOk') {
          playNote(523.25, 0, 0.14, 'triangle', 0.11);
          playNote(659.25, 0.06, 0.16, 'triangle', 0.11);
          playNote(783.99, 0.12, 0.22, 'triangle', 0.12);
        } else if (kind === 'wrong') {
          playNote(210, 0, 0.14, 'sawtooth', 0.08);
          playNote(155, 0.1, 0.2, 'sawtooth', 0.08);
        } else if (kind === 'trapGate') {
          playNote(440, 0, 0.08, 'sine', 0.09);
          playNote(880, 0.06, 0.12, 'triangle', 0.09);
        } else if (kind === 'blockThreat') {
          playNote(620, 0, 0.07, 'square', 0.06);
          playNote(310, 0.06, 0.14, 'triangle', 0.08);
        } else if (kind === 'waveClear') {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playNote(f, i * 0.08, 0.24, 'triangle', 0.12));
        } else if (kind === 'victory') {
          [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => playNote(f, i * 0.09, 0.32, 'triangle', 0.13));
        } else {
          playNote(480, 0, 0.055, 'sine', 0.06);
        }
      } catch (_) {}
    }

    toggle() {
      this.enabled = !this.enabled;
      return this.enabled;
    }
  }

  const soundStudio = new GameAudioEngineV7();

  // ============================================================================
  // 4. SIDE POP-IN CHARACTER CAST (CLEAN NAMES ONLY — ZERO META ROLE TAGS)
  // ============================================================================
  const CAST_PROFILES_V7 = {
    avital: {
      id: 'avital',
      nameHe: 'אביטל',
      popSide: 'popFromRight',
      accent: '#ec4899',
      bubbleBg: '#fdf2f8',
      bubbleBorder: '#f9a8d4'
    },
    dino: {
      id: 'dino',
      nameHe: 'דינו',
      popSide: 'popFromLeft',
      accent: '#f59e0b',
      bubbleBg: '#fffbeb',
      bubbleBorder: '#fcd34d'
    },
    yair: {
      id: 'yair',
      nameHe: 'יאיר',
      popSide: 'popFromRight',
      accent: '#4f46e5',
      bubbleBg: '#eef2ff',
      bubbleBorder: '#a5b4fc'
    },
    yossi: {
      id: 'yossi',
      nameHe: 'פרופ׳ יוסי',
      popSide: 'popFromLeft',
      accent: '#0284c7',
      bubbleBg: '#f0f9ff',
      bubbleBorder: '#7dd3fc'
    }
  };

  function getCharacterSvg(charId, size = 54) {
    if (charId === 'avital') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="אביטל"><circle cx="32" cy="32" r="30" fill="#fce7f3" stroke="#ec4899" stroke-width="2.5"/><path d="M13,34 C13,14 51,14 51,34" fill="#9d174d"/><circle cx="32" cy="35" r="14" fill="#fde68a"/><circle cx="27" cy="33" r="2.3" fill="#0f172a"/><circle cx="37" cy="33" r="2.3" fill="#0f172a"/><path d="M26,41 Q32,47 38,41" fill="none" stroke="#be185d" stroke-width="2.6" stroke-linecap="round"/></svg>`;
    }
    if (charId === 'yair') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="יאיר"><circle cx="32" cy="32" r="30" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/><circle cx="32" cy="34" r="14" fill="#fed7aa"/><path d="M18,28 Q32,15 46,28" fill="#1e1b4b"/><rect x="21" y="30" width="9" height="6" rx="2" fill="none" stroke="#312e81" stroke-width="2.2"/><rect x="34" y="30" width="9" height="6" rx="2" fill="none" stroke="#312e81" stroke-width="2.2"/><line x1="30" y1="33" x2="34" y2="33" stroke="#312e81" stroke-width="2.2"/><path d="M26,42 Q32,46 38,42" fill="none" stroke="#312e81" stroke-width="2.4" stroke-linecap="round"/></svg>`;
    }
    if (charId === 'yossi') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="פרופ׳ יוסי"><circle cx="32" cy="32" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/><polygon points="32,10 12,20 32,27 52,20" fill="#0f172a"/><circle cx="32" cy="37" r="13" fill="#fde68a"/><circle cx="27" cy="35" r="2.1" fill="#0f172a"/><circle cx="37" cy="35" r="2.1" fill="#0f172a"/><path d="M25,44 Q32,41 39,44" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/></svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="דינו"><circle cx="32" cy="32" r="30" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><ellipse cx="20" cy="24" rx="5" ry="9" fill="#92400e" transform="rotate(-18 20 24)"/><ellipse cx="44" cy="24" rx="5" ry="9" fill="#92400e" transform="rotate(18 44 24)"/><circle cx="32" cy="35" r="14" fill="#f59e0b"/><circle cx="27" cy="32" r="2.4" fill="#0f172a"/><circle cx="37" cy="32" r="2.4" fill="#0f172a"/><ellipse cx="32" cy="37" rx="3.5" ry="2.5" fill="#451a03"/><path d="M27,42 Q32,47 37,42" fill="none" stroke="#451a03" stroke-width="2.3" stroke-linecap="round"/></svg>`;
  }

  // ============================================================================
  // 5. CHAPTER FINALES METADATA, BRIEFINGS, ACADEMIC ACTIONS & HYBRID QUESTIONS (G01–G05)
  // ============================================================================
  const FINALES_CONFIG_V7 = {
    1: {
      id: 'G01',
      nodeId: '1.F',
      chapterNumber: 1,
      titleHe: 'שומר הסף של הקרנל ונתב ה-TRAP',
      shortTitleHe: 'שומר הסף של הקרנל',
      shortBriefingHe: 'בקשות שונות מגיעות כעת אל המעבד מתוכניות משתמש ומהחומרה. עליכם לבחור לכל בקשה את פעולת ההגנה או הניתוב הנכונה לפי מצב המעבד, שלבי קריאת המערכת ומבנה הגרעין.',
      examPrincipleHe: 'הפרדת User Mode מול Kernel Mode ב-PSW, 11 השלבים של read() ובידוד שרתים במיקרו-קרנל.',
      howToWinHe: 'טפלו נכון ב-4 בקשות בכל גל (או השלימו 3 גלים ברצף) כדי להבטיח שליטה מלאה בפרק 1.',
      introSpeaker: 'avital',
      introSpeechHe: 'הגענו לשלב הסיום של פרק 1! כאן נחבר יחד את ביט המצב ב-PSW, את מסלול פקודת TRAP ואת מבנה המיקרו-קרנל מול המונוליטי.',
      waves: [
        {
          waveNumber: 1,
          titleHe: 'גל 1: חומת מצב המשתמש והגרעין (PSW)',
          shortBriefingHe: 'כל בקשה שנכנסת לאפיק המעבד מסווגת כפקודה רגילה, קריאת מערכת חוקית, או ניסיון גישה מיוחסת אסורה. נתבו כל בקשה לנתיב הנכון.',
          actions: [
            { id: 'user_alu', labelHe: 'הרץ במצב משתמש (User Mode)', color: '#10b981', key: 'user' },
            { id: 'trap_kernel', labelHe: 'פתח שער TRAP למצב גרעין (PSW=0)', color: '#4f46e5', key: 'trap' },
            { id: 'block_sigsegv', labelHe: 'חסום פקודה מיוחסת (SIGSEGV)', color: '#ef4444', key: 'block' }
          ],
          packets: [
            { label: 'ADD EAX, EBX', sub: 'PSW.Mode = 1', expected: 'user', okHe: 'נכון! פקודה אריתמטית רצה ישירות במצב משתמש ללא TRAP.', errHe: 'פקודת ADD היא פעולת חישוב רגילה שאינה דורשת מעבר לגרעין.' },
            { label: 'read(fd, &buf, 64)', sub: 'קריאת מערכת', expected: 'trap', okHe: 'מדויק! קריאת קובץ פותחת שער TRAP ומעבירה את המעבד ל-Kernel Mode.', errHe: 'קריאה מקובץ דורשת מעבר מבוקר לגרעין דרך שער TRAP.' },
            { label: 'IN AL, 0x60', sub: 'קלט ישיר במצב משתמש', expected: 'block', okHe: 'מעולה! גישה ישירה לפורט חומרה במצב משתמש נחסמת מיד בחומרה.', errHe: 'פקודת IN היא פקודה מיוחסת — במצב משתמש חובה לחסום אותה!' },
            { label: 'strlen(str)', sub: 'פונקציית ספרייה', expected: 'user', okHe: 'בול! strlen רצה במלואה במצב משתמש ואינה מבצעת TRAP.', errHe: 'strlen רק סורקת זיכרון פרטי של התהליך — אין כאן מעבר לגרעין.' },
            { label: 'CLI (חסימת פסיקות)', sub: 'PSW.Mode = 1', expected: 'block', okHe: 'חד! חסימת פסיקות היא פקודה מיוחסת שנחסמת במצב משתמש.', errHe: 'תהליך משתמש אינו רשאי לחסום פסיקות — החומרה זורקת חריגה.' }
          ]
        },
        {
          waveNumber: 2,
          titleHe: 'גל 2: מסלול 11 השלבים של read()',
          shortBriefingHe: 'עקבו אחר קריאת המערכת read(fd, buffer, nbytes) מהמחסנית אל שגרת הקרנל ובחזרה, והפעילו כל שלב בסדר הנכון.',
          actions: [
            { id: 'push_ref', labelHe: 'דחוף &buffer לפי כתובת למחסנית', color: '#0284c7', key: 'push' },
            { id: 'eax_trap', labelHe: 'הצב SYS_read ב-EAX ושגר TRAP', color: '#7c3aed', key: 'eax' },
            { id: 'iret_clean', labelHe: 'חזור ל-User Mode ונקה מחסנית (SP+)', color: '#10b981', key: 'ret' }
          ],
          packets: [
            { label: 'צעדים 1–3: הכנת פרמטרים', sub: 'read(fd, buffer, nbytes)', expected: 'push', okHe: 'מדויק! buffer מועבר לפי כתובת (&buffer) כדי שהקרנל ימלא אותו.', errHe: 'בתחילת הקריאה דוחפים את הפרמטרים למחסנית — כולל &buffer לפי כתובת.' },
            { label: 'צעדים 5–6: חציית הגבול', sub: 'מעטפת libc', expected: 'eax', okHe: 'מצוין! מספר השירות מוצב באוגר EAX ופקודת TRAP מעבירה לגרעין.', errHe: 'לאחר הכנת המחסנית מציבים את קוד הקריאה ב-EAX ויורים TRAP.' },
            { label: 'צעדים 9–11: סיום הקריאה', sub: 'הנתונים בחוצץ', expected: 'ret', okHe: 'מושלם! הקרנל מחזיר למצב משתמש והתוכנית מגדילה את SP לניקוי המחסנית.', errHe: 'בסיום חוזרים ל-User Mode ומנקים את הפרמטרים מהמחסנית.' },
            { label: 'צעד 2: העברת buffer', sub: 'By Reference', expected: 'push', okHe: 'נכון! מעבירים מצביע לחוצץ ולא העתקה של תאי המערך.', errHe: 'בצעד 2 דוחפים את הכתובת &buffer למחסנית המשתמש.' }
          ]
        },
        {
          waveNumber: 3,
          titleHe: 'גל 3: בידוד שרתים במיקרו-קרנל',
          shortBriefingHe: 'מנהלי התקנים ושרתי קבצים פועלים תחת עומס. שמרו על יציבות המערכת באמצעות בידוד במרחב המשתמש והעברת הודעות IPC.',
          actions: [
            { id: 'isolate_user', labelHe: 'בודד דרייבר במרחב המשתמש', color: '#0ea5e9', key: 'isolate' },
            { id: 'ipc_route', labelHe: 'נתב הודעת IPC דרך המיקרו-קרנל', color: '#4f46e5', key: 'ipc' },
            { id: 'restart_srv', labelHe: 'אתחל שרת תקול ללא קריסת גרעין', color: '#10b981', key: 'restart' }
          ],
          packets: [
            { label: 'דרייבר כרטיס קול חדש', sub: 'קוד צד שלישי', expected: 'isolate', okHe: 'חכם! הרצת הדרייבר ב-User Mode מונעת ממנו להפיל את הגרעין.', errHe: 'במיקרו-קרנל מוציאים דרייברים למרחב המשתמש לבידוד תקלות.' },
            { label: 'לקוח מבקש קובץ משרת FS', sub: 'מודל שרת-לקוח', expected: 'ipc', okHe: 'מדויק! המיקרו-קרנל מתפקד כדוור שמעביר הודעות IPC בין התהליכים.', errHe: 'תקשורת בין לקוח לשרת הקבצים עוברת כהודעת IPC דרך הגרעין.' },
            { label: 'שרת השמע קרס (NULL ptr)', sub: 'User Mode Server', expected: 'restart', okHe: 'אלוף! הגרעין נשאר יציב ומאתחל מחדש את שרת השמע בלבד.', errHe: 'מכיוון שהשרת מבודד במרחב המשתמש, ניתן לאתחל אותו בלי להפיל את המחשב.' },
            { label: 'בקשת רשת אל שרת Net', sub: 'Message Passing', expected: 'ipc', okHe: 'נכון מאוד! העברת ההודעות עובדת באותה צורה גם במערכות מבוזרות.', errHe: 'הבקשה עוברת דרך מנגנון העברת ההודעות (IPC) של המיקרו-קרנל.' }
          ]
        }
      ],
      hybridQuestions: [
        {
          afterWave: 1,
          characterId: 'dino',
          promptHe: 'לפני שממשיכים לגל 2: כשאתם מריצים פקודה ב-Shell (כמו bash) או מקמפלים קוד ב-gcc, באיזה מצב מעבד הם רצים?',
          options: [
            { id: 'a', textHe: 'במצב משתמש (User Mode, Mode Bit = 1) — אלו תוכנות מערכת ולא חלק מהגרעין', isCorrect: true, feedbackHe: 'נכון מאוד! ה-Shell והמהדר הן תוכנות מערכת שרצות במצב משתמש.' },
            { id: 'b', textHe: 'במצב גרעין (Kernel Mode, Mode Bit = 0) כי הן מגיעות עם מערכת ההפעלה', isCorrect: false, feedbackHe: 'שימו לב: למרות שהן תוכנות מערכת, הן רצות כתהליכים רגילים במצב משתמש.' }
          ],
          xrayDiagram: 'shell_user_mode'
        },
        {
          afterWave: 2,
          characterId: 'yossi',
          promptHe: 'שאלת עומק מסכמת לפרק 1: מדוע פקודת TRAP קופצת תמיד לכתובת כניסה קבועה ומוגדרת מראש בגרעין ולא לכתובת שהתהליך שולח כארגומנט?',
          options: [
            { id: 'a', textHe: 'כדי למנוע מתהליך משתמש לקפוץ לאמצע שגרה בגרעין ולעקוף את בדיקות ההרשאות — הגרעין מאמת את הקוד באוגר EAX דרך טבלת הניתוב', isCorrect: true, feedbackHe: 'נימוק מדויק ברמת בחינה! שער כניסה קבוע מבטיח בקרת אבטחה מלאה.' },
            { id: 'b', textHe: 'כי במעבד אין מספיק אוגרים כדי להעביר כתובת זיכרון', isCorrect: false, feedbackHe: 'הסיבה היא אבטחה ובידוד, לא מחסור באוגרים.' }
          ],
          xrayDiagram: 'trap_vector'
        }
      ]
    },

    2: {
      id: 'G02',
      nodeId: '2.F',
      chapterNumber: 2,
      titleHe: 'מפקד התהליכונים, הסנכרון והמתזמן',
      shortTitleHe: 'מפקד התהליכונים והמתזמן',
      shortBriefingHe: 'תהליכים ותהליכונים מתחרים על המעבד ועל חוצץ משותף. תזמנו אותם על ציר Gantt לפי האלגוריתם המבוקש, הפעילו סמפורים בסדר בטוח ומנעו חסימת תהליכונים.',
      examPrincipleHe: 'תזמון SRTN ו-Round-Robin, סדר נעילת סמפורים ב-Bounded Buffer, והבדל ULT מול KLT.',
      howToWinHe: 'השלימו את 3 הגלים (תזמון, סמפורים ופילוסופים/תהליכונים) ושמרו על אפס התנגשויות בקטע הקריטי.',
      introSpeaker: 'avital',
      introSpeechHe: 'ברוכים הבאים לשלב הסיום של פרק 2! ננהל כאן ליבת מעבד עמוסה, נבנה ציר Gantt חי ונשמור על סנכרון תקין בין תהליכונים.',
      waves: [
        {
          waveNumber: 1,
          titleHe: 'גל 1: מתזמן המעבד וציר Gantt חי',
          shortBriefingHe: 'בחרו את פעולת התזמון הנכונה עבור התהליכון הפעיל בהתאם לזמן הריצה הנותר, סיום הקוואנטה או בקשת קלט/פלט.',
          actions: [
            { id: 'sched_srtn', labelHe: 'שבץ תהליכון קצר ביותר (SRTN)', color: '#4f46e5', key: 'srtn' },
            { id: 'sched_rr', labelHe: 'הפקע בתום קוואנטה (Round-Robin)', color: '#f59e0b', key: 'rr' },
            { id: 'sched_block', labelHe: 'העבר לחסום בהמתנת קלט/פלט', color: '#0284c7', key: 'block' }
          ],
          packets: [
            { label: 'הגיע T3 (זמן=2ms) מול T1 (נותר=7ms)', sub: 'אלגוריתם SRTN', expected: 'srtn', okHe: 'מדויק! ב-SRTN מפקיעים לטובת התהליכון שזמן הריצה הנותר שלו קצר יותר.', errHe: 'ב-SRTN משווים את הזמן הנותר — 2ms קצר מ-7ms ולכן משבצים את T3.' },
            { label: 'פסיקת שעון: תמה קוואנטה (10ms)', sub: 'Round-Robin', expected: 'rr', okHe: 'נכון! התהליכון חוזר לסוף תור המוכנים (Running -> Ready) והבא עולה.', errHe: 'בתום קוואנטת זמן ב-Round-Robin מתבצעת הפקעה לתור המוכנים.' },
            { label: 'T2 קורא ל-read() מדיסק איטי', sub: 'קלט/פלט חוסם', expected: 'block', okHe: 'מצוין! T2 עובר ל-Blocked והמעבד מתפנה מיד לתהליכון מוכן אחר.', errHe: 'בעת המתנה לדיסק מעבירים את התהליכון למצב Blocked כדי לא לבזבז מעבד.' },
            { label: 'הגיע T4 (זמן=1ms) מול T2 (נותר=4ms)', sub: 'מזעור זמן סבב ממוצע', expected: 'srtn', okHe: 'אלוף! SRTN ממזער מתמטית את זמן הסבב הממוצע.', errHe: '1ms קצר מ-4ms — הפקעת SRTN היא הפעולה הנכונה.' }
          ]
        },
        {
          waveNumber: 2,
          titleHe: 'גל 2: בקר הסמפורים (Bounded Buffer)',
          shortBriefingHe: 'יצרנים וצרכנים ניגשים לחוצץ משותף בגודל N=4. הקפידו על סדר הסמפורים כדי למנוע מרוץ נתונים וקיפאון.',
          actions: [
            { id: 'sem_empty', labelHe: 'בצע down(&empty) לפני mutex', color: '#10b981', key: 'empty' },
            { id: 'sem_mutex', labelHe: 'נעל קטע קריטי עם down(&mutex)', color: '#4f46e5', key: 'mutex' },
            { id: 'sem_release', labelHe: 'שחרר mutex והגדל full', color: '#f59e0b', key: 'release' }
          ],
          packets: [
            { label: 'יצרן מגיע לחוצץ (empty=2, mutex=1)', sub: 'צעד 1 ביצרן', expected: 'empty', okHe: 'מדויק! תמיד מבצעים down(&empty) לפני נעילת mutex כדי לא להינעל בקיפאון כשהחוצץ מלא.', errHe: 'סכנת קיפאון! חובה לבצע down(&empty) לפני down(&mutex).' },
            { label: 'מקום פנוי הובטח — כניסה לחוצץ', sub: 'צעד 2 ביצרן', expected: 'mutex', okHe: 'נכון! כעת נועלים את mutex להכנסה בטוחה של הפריט ללא מרוץ נתונים.', errHe: 'אחרי down(&empty) נועלים את הקטע הקריטי באמצעות down(&mutex).' },
            { label: 'הפריט הוכנס לחוצץ בהצלחה', sub: 'צעד 3 ביצרן', expected: 'release', okHe: 'מעולה! משחררים את mutex ומבצעים up(&full) כדי להעיר צרכן ממתין.', errHe: 'בסיום הכתיבה לחוצץ יש לשחרר את mutex ולהגדיל את full.' },
            { label: 'יצרן חדש מגיע כשהחוצץ מלא (empty=0)', sub: 'מניעת קיפאון', expected: 'empty', okHe: 'חכם! היצרן ימתין על empty בלי להחזיק את mutex, כך שצרכן יוכל לפנות מקום.', errHe: 'אם תנעל mutex כשהחוצץ מלא, הצרכן לא יוכל להיכנס — קיפאון מובטח!' }
          ]
        },
        {
          waveNumber: 3,
          titleHe: 'גל 3: תהליכונים (ULT מול KLT) ופילוסופים',
          shortBriefingHe: 'שמרו על מקביליות אמיתית בריבוי ליבות ומנעו חסימת תהליך שלם או קיפאון סביב שולחן הפילוסופים.',
          actions: [
            { id: 'use_klt', labelHe: 'הפעל תהליכונים ברמת הגרעין (KLT)', color: '#4f46e5', key: 'klt' },
            { id: 'feed_pair', labelHe: 'אפשר אכילה לשני פילוסופים לא-שכנים', color: '#10b981', key: 'pair' },
            { id: 'order_forks', labelHe: 'אכוף הרמת מזלג בעל מספר נמוך תחילה', color: '#0284c7', key: 'order' }
          ],
          packets: [
            { label: 'תהליכון T1 חוסם ב-read() על 4 ליבות', sub: 'שרת Web מקבילי', expected: 'klt', okHe: 'בול! ב-KLT רק T1 נחסם ושאר התהליכונים ממשיכים לרוץ על הליבות האחרות.', errHe: 'ב-ULT קריאה חוסמת תוקעת את כל התהליך — כאן חובה KLT.' },
            { label: 'פילוסופים 0 ו-2 רעבים (לא שכנים)', sub: 'מקביליות מקסימלית', expected: 'pair', okHe: 'נכון! מכיוון שאינם חולקים מזלג, שניהם יכולים לאכול במקביל.', errHe: 'פילוסופים 0 ו-2 אינם שכנים ולכן מותר להם לאכול בו-זמנית.' },
            { label: 'כל 5 הפילוסופים מרימים מזלג שמאל יחד', sub: 'סכנת קיפאון מעגלי', expected: 'order', okHe: 'מדויק! מספור עולה של המזלגות שובר את מעגל ההמתנה.', errHe: 'כדי למנוע קיפאון מעגלי קובעים סדר הרמה קבוע (מספר נמוך תחילה).' },
            { label: 'תהליכון גרפיקה + תהליכון דיסק במקביל', sub: 'חפיפת CPU ו-I/O', expected: 'klt', okHe: 'מעולה! KLT מאפשר חפיפה מלאה בין קלט/פלט לחישוב.', errHe: 'כדי שתהליכון הדיסק לא יקפיא את הגרפיקה נדרשים תהליכונים ברמת הגרעין (KLT).' }
          ]
        }
      ],
      hybridQuestions: [
        {
          afterWave: 1,
          characterId: 'yair',
          promptHe: 'חיזוק טכני (פרק 2 + פרק 1): מדוע החלפת הקשר בין שני תהליכונים באותו תהליך מהירה יותר מהחלפה בין שני תהליכים נפרדים?',
          options: [
            { id: 'a', textHe: 'כי התהליכונים חולקים את אותו מרחב כתובות ולכן אין צורך להחליף את טבלת הדפים או לרוקן את ה-TLB ב-MMU', isCorrect: true, feedbackHe: 'מדויק! מחליפים רק אוגרים, PC ו-SP של המחסנית הפרטית בלי לפגוע ב-TLB.' },
            { id: 'b', textHe: 'כי לתהליכונים אין מחסנית (Stack) או מונה פקודות (PC)', isCorrect: false, feedbackHe: 'טעות נפוצה: לכל תהליכון יש Stack, אוגרים ו-PC פרטיים משלו!' }
          ],
          xrayDiagram: 'thread_shared_vs_private'
        },
        {
          afterWave: 2,
          characterId: 'yossi',
          promptHe: 'שאלת מבחן (חיבור פרק 1 ופרק 2): במערכת עם ליבת CPU אחת בלבד ותוכנית חישובית טהורה ללא קלט/פלט כלל, האם פיצול ל-8 תהליכונים יאיץ את הריצה?',
          options: [
            { id: 'a', textHe: 'לא — על ליבה יחידה ללא המתנות I/O אין חפיפה, והחלפות ההקשר אף יאריכו מעט את זמן הריצה הכולל', isCorrect: true, feedbackHe: 'ניתוח מושלם! ריבוי תהליכונים מועיל בחפיפת I/O או על מערכת מרובת ליבות (SMP).' },
            { id: 'b', textHe: 'כן — זמן החישוב יתחלק ב-8 אוטומטית', isCorrect: false, feedbackHe: 'ליבה אחת מבצעת הוראה אחת בכל מחזור — היא לא יכולה להכפיל את כוח החישוב שלה.' }
          ],
          xrayDiagram: 'single_core_overhead'
        }
      ]
    },

    3: {
      id: 'G03',
      nodeId: '3.F',
      chapterNumber: 3,
      titleHe: 'ארכיטקט ה-MMU ומגן מחוג ה-WSClock',
      shortTitleHe: 'ארכיטקט ה-MMU וה-WSClock',
      shortBriefingHe: 'כתובות וירטואליות זורמות אל יחידת ניהול הזיכרון. תרגמו כתובות דרך ה-TLB וטבלת הדפים, סובבו את מחוג ה-WSClock לפינוי מסגרות ומנעו Thrashing.',
      examPrincipleHe: 'תרגום TLB ודפדוף דו-רמתי, החלפת דפים ב-WSClock (סיביות R/M וגיל τ) ו-Copy-on-Write.',
      howToWinHe: 'שמרו על קצב החטאות דף נמוך והשלימו בהצלחה את 3 הגלים של תרגום, החלפה והגנה מ-Thrashing.',
      introSpeaker: 'avital',
      introSpeechHe: 'ברוכים הבאים לשלב הסיום של פרק 3! ניקח פיקוד על ה-MMU, נתרגם כתובות במהירות ונמנע מהדיסק לקרוס תחת עומס דפים.',
      waves: [
        {
          waveNumber: 1,
          titleHe: 'גל 1: תרגום כתובת דרך TLB וטבלה דו-רמתית',
          shortBriefingHe: 'בדקו עבור כל כתובת וירטואלית אם התרגום קיים ב-TLB, נמצא ב-RAM בטבלת הדפים, או דורש טיפול בהחטאת דף.',
          actions: [
            { id: 'tlb_hit', labelHe: 'שלוף מסגרת מ-TLB (פגיעה מהירה)', color: '#10b981', key: 'hit' },
            { id: 'pt_walk', labelHe: 'בצע הליכה דו-רמתית בטבלת הדפים', color: '#4f46e5', key: 'walk' },
            { id: 'page_fault', labelHe: 'טען דף מהדיסק (Page Fault)', color: '#ef4444', key: 'fault' }
          ],
          packets: [
            { label: 'כתובת 0x2A04 (דף 2 ב-TLB)', sub: 'TLB Hit ✅', expected: 'hit', okHe: 'מהיר! גישה יחידה ל-RAM לאחר מציאת המסגרת ב-TLB.', errHe: 'הדף כבר נמצא ב-TLB — אין צורך ללכת לטבלת הדפים.' },
            { label: 'כתובת 0x7C10 (החטאת TLB, Present=1)', sub: 'בדף קיים ב-RAM', expected: 'walk', okHe: 'נכון! מבצעים הליכה דו-רמתית בטבלת הדפים ומעדכנים את ה-TLB.', errHe: 'הדף קיים ב-RAM (Present=1) אך חסר ב-TLB — מבצעים הליכה בטבלת הדפים.' },
            { label: 'כתובת 0x9F00 (סיבית Present=0)', sub: 'הדף על הדיסק', expected: 'fault', okHe: 'מדויק! Present=0 מפעיל מלכודת Page Fault לטעינת הדף מהדיסק.', errHe: 'כאשר סיבית Present היא 0, חובה לטפל ב-Page Fault ולטעון מהדיסק.' },
            { label: 'כתובת 0x2A18 (אותו דף 2 ב-TLB)', sub: 'מקומיות מרחבית', expected: 'hit', okHe: 'מצוין! בזכות מקומיות מרחבית המסגרת כבר חמה ב-TLB.', errHe: 'דף 2 כבר נטען ל-TLB — זוהי פגיעה מהירה.' }
          ]
        },
        {
          waveNumber: 2,
          titleHe: 'גל 2: מחוג השעון (WSClock)',
          shortBriefingHe: 'בעת Page Fault בחנו את המסגרת שאליה מצביע מחוג השעון לפי סיביות R, M וגיל הדף ביחס ל-τ.',
          actions: [
            { id: 'clear_r', labelHe: 'אפס סיבית R=1 והזז מחוג', color: '#f59e0b', key: 'clear_r' },
            { id: 'evict_clean', labelHe: 'פנה דף נקי ישן (R=0, M=0, Age>τ)', color: '#10b981', key: 'evict' },
            { id: 'sched_write', labelHe: 'תזמן כתיבה לדיסק לדף מלוכלך (M=1)', color: '#ef4444', key: 'dirty' }
          ],
          packets: [
            { label: 'מסגרת #0: R=1, M=0', sub: 'דף בשימוש לאחרונה', expected: 'clear_r', okHe: 'נכון! מאפסים את R ל-0, מעדכנים זמן שימוש אחרון ומקדמים את המחוג.', errHe: 'לעולם לא מפנים דף עם R=1 — קודם מאפסים את R וממשיכים.' },
            { label: 'מסגרת #1: R=0, M=0, Age=15 > τ=10', sub: 'מחוץ ל-Working Set', expected: 'evict', okHe: 'בול! דף נקי (M=0) שמחוץ לקבוצת העבודה מתפנה מיידית ללא כתיבה לדיסק.', errHe: 'כאן R=0, M=0 והגיל גדול מ-τ — זה המועמד המיידי לפינוי.' },
            { label: 'מסגרת #2: R=0, M=1, Age=18 > τ=10', sub: 'דף ישן אך מלוכלך', expected: 'dirty', okHe: 'מדויק! מתזמנים כתיבה א-סינכרונית לדיסק וממשיכים לסרוק דף נקי.', errHe: 'אסור לדרוס דף עם M=1 לפני שכותבים את השינויים לדיסק!' },
            { label: 'מסגרת #3: R=1, M=1', sub: 'דף פעיל ומעודכן', expected: 'clear_r', okHe: 'מעולה! מאפסים את R=0 ומאפשרים לו להישאר בזיכרון.', errHe: 'בגלל ש-R=1 הדף פעיל כעת — רק מאפסים R ומזיזים מחוג.' }
          ]
        },
        {
          waveNumber: 3,
          titleHe: 'גל 3: Copy-on-Write והגנה מ-Thrashing',
          shortBriefingHe: 'שמרו על יעילות הזיכרון בזמן fork() ובלמו מצב של Thrashing שבו הדיסק עמוס בהחלפות דפים.',
          actions: [
            { id: 'cow_copy', labelHe: 'שכפל דף בכתיבה (Copy-on-Write)', color: '#4f46e5', key: 'cow' },
            { id: 'suspend_thrash', labelHe: 'השהה תהליך לבלימת Thrashing', color: '#ef4444', key: 'thrash' },
            { id: 'keep_shared', labelHe: 'השאר דף משותף לקריאה בלבד', color: '#10b981', key: 'shared' }
          ],
          packets: [
            { label: 'תהליך בן קורא מדף משותף לאחר fork()', sub: 'Read-Only', expected: 'shared', okHe: 'חסכוני! בקריאה בלבד האב והבן חולקים את אותה מסגרת פיזית.', errHe: 'אין סיבה להעתיק דף ב-fork() כל עוד מתבצעת קריאה בלבד.' },
            { label: 'תהליך בן כותב לדף משותף (Write Fault)', sub: 'Copy-on-Write', expected: 'cow', okHe: 'מדויק! הקרנל לוכד את הכתיבה, משכפל רק את הדף הזה ומאפשר כתיבה.', errHe: 'כתיבה לדף COW מחייבת שכפול של הדף הספציפי עבור התהליך הכותב.' },
            { label: 'ניצולת CPU צנחה ל-8% (החלפות דפים 95%)', sub: 'סכנת Thrashing!', expected: 'thrash', okHe: 'חילוץ מעולה! השהיית תהליך מפנה מסגרות ושאר התהליכים חוזרים לעבוד.', errHe: 'ב-Thrashing סך ה-Working Sets גדול מה-RAM — חובה להשהות תהליך.' },
            { label: 'שני תהליכים מריצים את קוד libc', sub: 'מקטע קוד (Text)', expected: 'shared', okHe: 'נכון! מקטע קוד לקריאה בלבד משותף בין תהליכים לחיסכון ב-RAM.', errHe: 'קוד משותף לקריאה בלבד אינו דורש שכפול.' }
          ]
        }
      ],
      hybridQuestions: [
        {
          afterWave: 1,
          characterId: 'dino',
          promptHe: 'בדיקה מהירה על EAT: אם שיעור הפגיעה ב-TLB הוא 90%, זמן גישה ל-TLB הוא 1ns וזמן גישה ל-RAM הוא 50ns (טבלה חד-רמתית), מהו זמן הגישה הממוצע?',
          options: [
            { id: 'a', textHe: '56ns — כי ב-90% מהמקרים משלמים 51ns וב-10% מהמקרים (החטאה) משלמים 101ns', isCorrect: true, feedbackHe: 'חישוב מדויק! 0.9 × 51 + 0.1 × 101 = 45.9 + 10.1 = 56ns.' },
            { id: 'b', textHe: '50ns — כי ה-TLB תמיד בחינם', isCorrect: false, feedbackHe: 'יש לכלול גם את 1ns של ה-TLB וגם את הגישה הנוספת לטבלת הדפים ב-10% ההחטאות.' }
          ],
          xrayDiagram: 'eat_formula'
        },
        {
          afterWave: 2,
          characterId: 'yossi',
          promptHe: 'שאלת מבחן (פרק 3 + פרק 1): איזה אלגוריתם החלפת דפים עלול לסבול מאנומליית Belady (יותר החטאות דף כשמגדילים את מספר המסגרות), ומדוע LRU אינו סובל ממנה?',
          options: [
            { id: 'a', textHe: 'FIFO סובל מאנומליית Belady; LRU (וגם OPT) הם אלגוריתמי מחסנית המקיימים את תכונת ההכלה ולכן לעולם אינם סובלים ממנה', isCorrect: true, feedbackHe: 'תשובה מלאה ומדויקת! תכונת ההכלה מבטיחה שדפים בזיכרון של k מסגרות יהיו גם בזיכרון של k+1 מסגרות.' },
            { id: 'b', textHe: 'LRU סובל מאנומליית Belady ואילו FIFO חסין ממנה', isCorrect: false, feedbackHe: 'בדיוק הפוך — FIFO סובל מאנומליית Belady ו-LRU חסין ממנה.' }
          ],
          xrayDiagram: 'belady_stack'
        }
      ]
    },

    4: {
      id: 'G04',
      nodeId: '4.F',
      chapterNumber: 4,
      titleHe: 'בלש מצביעי ה-Inode וטבלאות הקבצים',
      shortTitleHe: 'בלש ה-Inode וטבלאות הקבצים',
      shortBriefingHe: 'פענחו נתיבי קבצים דרך טבלאות ספרייה, נתבו מספרי בלוקים למצביעי ה-Inode המתאימים, עקבו אחר שלוש טבלאות הקבצים הפתוחים ותקנו תקלות ב-fsck.',
      examPrincipleHe: 'מבנה Inode (ישיר/עקיף בודד/כפול), טבלאות FDT -> SFT -> Inode, קישורים קשיחים מול סמליים ו-fsck.',
      howToWinHe: 'השלימו את 3 הגלים (פענוח נתיב, מצביעי Inode ותיקון fsck) בדיוק מירבי.',
      introSpeaker: 'avital',
      introSpeechHe: 'הגענו לשלב הסיום של פרק 4! נראה איך מערכת הקבצים מוצאת כל בית על הדיסק ושומרת על שלמות המידע גם אחרי הפסקת חשמל.',
      waves: [
        {
          waveNumber: 1,
          titleHe: 'גל 1: פענוח נתיב וקפיצות Inode',
          shortBriefingHe: 'עקבו אחר פתיחת הקובץ /home/yair/os.c מהשורש ועד הגישה לבלוקי הנתונים.',
          actions: [
            { id: 'root_inode', labelHe: 'פתח ספריית שורש (Inode 2)', color: '#4f46e5', key: 'root' },
            { id: 'dir_lookup', labelHe: 'חפש רשומה בספרייה ל-Inode הבא', color: '#0284c7', key: 'lookup' },
            { id: 'check_perm', labelHe: 'אמת הרשאות והחזר מתאר קובץ (fd)', color: '#10b981', key: 'perm' }
          ],
          packets: [
            { label: 'תחילת נתיב מוחלט /home/yair/os.c', sub: 'נקודת המוצא', expected: 'root', okHe: 'נכון! נתיב שמתחיל ב-/ נפתח תמיד מ-Inode ספריית השורש.', errHe: 'נתיב מוחלט מתחיל תמיד בקריאת Inode השורש.' },
            { label: 'מציאת home -> Inode 48 בספרייה', sub: 'מיפוי שם ל-Inode', expected: 'lookup', okHe: 'מדויק! ספרייה ממפה שמות קבצים ותיקיות למספרי Inode.', errHe: 'כדי להתקדם בנתיב מחפשים את שם התיקייה ברשומות הספרייה.' },
            { label: 'מציאת os.c -> Inode 912 בתיקיית yair', sub: 'הגעה לקובץ היעד', expected: 'lookup', okHe: 'מעולה! כעת בידינו מספר ה-Inode של הקובץ os.c.', errHe: 'מחפשים את הרשומה os.c בתוך תיקיית yair כדי לקבל את מספר ה-Inode.' },
            { label: 'טעינת Inode 912 (mode: rw-r--r--)', sub: 'סיום open()', expected: 'perm', okHe: 'בול! בודקים הרשאות פעם אחת בעת open() ומחזירים מתאר קובץ (fd).', errHe: 'בסיום הפתיחה מאמתים הרשאות ב-Inode ומחזירים fd לתהליך.' }
          ]
        },
        {
          waveNumber: 2,
          titleHe: 'גל 2: מפת מצביעי ה-Inode (בלוק 4KB, 12 ישירים)',
          shortBriefingHe: 'נתונים 12 מצביעים ישירים (בלוקים 0–11) ו-1024 מצביעים בכל בלוק עקיף. בחרו באיזו רמת מצביע נמצא כל בלוק.',
          actions: [
            { id: 'ptr_direct', labelHe: 'מצביע ישיר (בלוקים 0–11)', color: '#10b981', key: 'direct' },
            { id: 'ptr_single', labelHe: 'מצביע עקיף בודד (12–1035)', color: '#f59e0b', key: 'single' },
            { id: 'ptr_double', labelHe: 'מצביע עקיף כפול (1036 ומעלה)', color: '#7c3aed', key: 'double' }
          ],
          packets: [
            { label: 'קריאת בלוק נתונים #7', sub: 'קובץ קטן (32KB)', expected: 'direct', okHe: 'מהיר! בלוק 7 נמצא ישירות בתוך 12 המצביעים הישירים של ה-Inode.', errHe: 'בלוקים 0 עד 11 נגישים ישירות במצביעים הישירים.' },
            { label: 'קריאת בלוק נתונים #450', sub: 'קובץ בינוני (~1.8MB)', expected: 'single', okHe: 'מדויק! 12 <= 450 <= 1035 ולכן ניגשים דרך בלוק עקיף בודד.', errHe: 'בלוק 450 עובר את 12 הישירים אך נכנס בטווח 1024 הבלוקים של העקיף הבודד.' },
            { label: 'קריאת בלוק נתונים #15,000', sub: 'קובץ גדול (~60MB)', expected: 'double', okHe: 'מעולה! מעבר לבלוק 1035 עוברים דרך העקיף הכפול (שתי קפיצות מצביעים).', errHe: '15,000 גדול מ-1035 ולכן דורש מצביע עקיף כפול.' },
            { label: 'קריאת בלוק נתונים #0', sub: 'תחילת הקובץ', expected: 'direct', okHe: 'נכון! תחילת הקובץ תמיד במצביע הישיר הראשון (0) בגישה אחת.', errHe: 'בלוק 0 הוא המצביע הישיר הראשון ב-Inode.' }
          ]
        },
        {
          waveNumber: 3,
          titleHe: 'גל 3: שלוש הטבלאות (FDT/SFT) ותיקון fsck',
          shortBriefingHe: 'שמרו על עקביות טבלאות הקבצים הפתוחים ותקנו אי-התאמות במפת הבלוקים לאחר הפסקת חשמל.',
          actions: [
            { id: 'share_sft', labelHe: 'שתף מצביע מיקום ב-SFT (dup/fork)', color: '#4f46e5', key: 'share' },
            { id: 'new_sft', labelHe: 'פתח רשומת SFT נפרדת (open חדש)', color: '#0284c7', key: 'new_sft' },
            { id: 'fsck_fix', labelHe: 'תקן בלוק יתום או כפול ב-fsck', color: '#ef4444', key: 'fsck' }
          ],
          packets: [
            { label: 'תהליך מבצע fork() כשקובץ פתוח', sub: 'אב ובן כותבים ללוג', expected: 'share', okHe: 'מדויק! האב והבן מצביעים לאותה רשומת SFT ולכן חולקים את מצביע המיקום (offset).', errHe: 'ב-fork() וב-dup() שתי כניסות ה-FDT מצביעות לאותה רשומת SFT משותפת.' },
            { label: 'שני תהליכים קוראים open() לאותו קובץ', sub: 'שתי פתיחות נפרדות', expected: 'new_sft', okHe: 'נכון! לכל open() נוצרת רשומת SFT נפרדת עם offset עצמאי, ושניהם מצביעים לאותו Inode.', errHe: 'שתי קריאות open() נפרדות יוצרות שתי רשומות SFT עצמאיות.' },
            { label: 'בלוק #800 אינו בשימוש ואינו ברשימת הפנויים', sub: 'דוח סריקת fsck', expected: 'fsck', okHe: 'תוקן! fsck מחזיר את הבלוק היתום לרשימת הבלוקים הפנויים.', errHe: 'זוהי אי-עקביות של בלוק חסר (Missing Block) שמטופלת ב-fsck.' },
            { label: 'הקובץ נמחק אך Hard Link שני עדיין קיים', sub: 'Link Count = 1', expected: 'fsck', okHe: 'מעולה! הנתונים וה-Inode נשארים שמורים עד שמונה הקישורים יורד ל-0.', errHe: 'בדקו את מונה הקישורים (Link Count) ב-Inode — הנתונים נשמרים כל עוד המונה חיובי.' }
          ]
        }
      ],
      hybridQuestions: [
        {
          afterWave: 1,
          characterId: 'yair',
          promptHe: 'הבחנה חשובה למבחן: אם יצרנו קישור קשיח (Hard Link) וקישור סמלי (Symbolic Link) לקובץ data.txt, ואז מחקנו את data.txt — מה יקרה לכל אחד מהם?',
          options: [
            { id: 'a', textHe: 'הקישור הקשיח ימשיך לעבוד כרגיל (כי הוא מצביע ישירות לאותו Inode ומונה הקישורים עדיין חיובי), ואילו הקישור הסמלי יהפוך לקישור שבור', isCorrect: true, feedbackHe: 'בול! קישור סמלי שומר רק את מחרוזת הנתיב, בעוד קישור קשיח מצביע ישירות ל-Inode.' },
            { id: 'b', textHe: 'שניהם יישברו מיד כי הקובץ המקורי נמחק', isCorrect: false, feedbackHe: 'הקובץ נמחק פיזית רק כשמונה הקישורים ב-Inode מגיע ל-0.' }
          ],
          xrayDiagram: 'hard_vs_soft_link'
        },
        {
          afterWave: 2,
          characterId: 'yossi',
          promptHe: 'שאלת אינטגרציה (פרק 4 + פרק 2): תהליך אב פתח קובץ, ביצע fork(), והבן קרא 100 בתים. מה יקרא האב מיד לאחר מכן?',
          options: [
            { id: 'a', textHe: 'החל מבית 100 — כי ב-fork() האב והבן חולקים את אותה רשומת SFT ולכן את אותו מצביע מיקום (offset)', isCorrect: true, feedbackHe: 'שליטה מלאה במודל 3 הטבלאות!' },
            { id: 'b', textHe: 'שוב מבית 0 — כי לכל תהליך יש SFT משלו', isCorrect: false, feedbackHe: 'ב-fork() רק טבלת ה-FDT משוכפלת, והיא מצביעה לאותה כניסה משותפת ב-SFT.' }
          ],
          xrayDiagram: 'three_tables_sft'
        }
      ]
    },

    5: {
      id: 'G05',
      nodeId: '5.F',
      chapterNumber: 5,
      titleHe: 'נווט זרוע הדיסק ומעבדת ה-RAID/DMA',
      shortTitleHe: 'נווט הדיסק, ה-DMA וה-RAID',
      shortBriefingHe: 'נווטו את זרוע הדיסק במינימום תזוזות צילינדרים, תכנתו את בקר ה-DMA לחיסכון בפסיקות ושחזרו מידע מדיסק תקול במערך RAID 5 באמצעות XOR.',
      examPrincipleHe: 'תזמון זרוע דיסק (SSTF, LOOK, C-SCAN), גניבת מחזורים ב-DMA, שחזור RAID 5 וניהול FTL ב-SSD.',
      howToWinHe: 'השלימו את 3 הגלים (תזמון דיסק, DMA ושחזור RAID 5) כדי לנעול את כל פרקים 1–5!',
      introSpeaker: 'avital',
      introSpeechHe: 'הגענו לשלב הסיום של פרק 5! נחבר כאן את כל שכבות הקלט/פלט — מבקר ה-DMA ועד זרוע הדיסק ומערכי RAID.',
      waves: [
        {
          waveNumber: 1,
          titleHe: 'גל 1: ניווט זרוע הדיסק (LOOK / C-SCAN / SSTF)',
          shortBriefingHe: 'הזרוע נמצאת כעת בצילינדר 50 ונעה כלפי מעלה. בחרו את צעד התזמון המדויק לפי האלגוריתם המבוקש.',
          actions: [
            { id: 'disk_look', labelHe: 'המשך לבקשה הבאה בכיוון העלייה (LOOK)', color: '#4f46e5', key: 'look' },
            { id: 'disk_sstf', labelHe: 'קפוץ לבקשה הקרובה ביותר (SSTF)', color: '#f59e0b', key: 'sstf' },
            { id: 'disk_cscan', labelHe: 'חזור לצילינדר הנמוך בסבב חדש (C-SCAN)', color: '#0284c7', key: 'cscan' }
          ],
          packets: [
            { label: 'ראש ב-50 ↑ | בקשות: 45, 72, 110', sub: 'אלגוריתם LOOK', expected: 'look', okHe: 'מדויק! ב-LOOK ממשיכים בכיוון התנועה (ל-72) ואינם הופכים כיוון ל-45.', errHe: 'ב-LOOK שומרים על כיוון המעלית (כלפי מעלה אל 72) לפני היפוך כיוון.' },
            { label: 'ראש ב-50 ↑ | בקשות: 48, 95, 140', sub: 'אלגוריתם SSTF', expected: 'sstf', okHe: 'נכון! 48 קרוב יותר מ-95 (מרחק 2 בלבד), ולכן SSTF עובר מיד ל-48.', errHe: 'SSTF תמיד בוחר את הצילינדר הקרוב ביותר ללא תלות בכיוון הקודם.' },
            { label: 'ראש סיים בקשה אחרונה ב-180 ↑ | נותרו: 12, 35', sub: 'אלגוריתם C-SCAN', expected: 'cscan', okHe: 'בול! ב-C-SCAN חוזרים להתחלה כדי להעניק זמן המתנה אחיד והוגן לכל הצילינדרים.', errHe: 'ב-C-SCAN משרתים בכיוון אחד בלבד וחוזרים לצילינדר הנמוך ביותר.' },
            { label: 'ראש ב-110 ↑ | בקשות: 20, 130 (אין מעל 130)', sub: 'אלגוריתם LOOK', expected: 'look', okHe: 'מצוין! LOOK עוצר ב-130 ואינו מבזבז תנועה עד קצה הדיסק 199.', errHe: 'היתרון של LOOK על SCAN הוא עצירה בבקשה הקיצונית 130.' }
          ]
        },
        {
          waveNumber: 2,
          titleHe: 'גל 2: בקר ה-DMA וגניבת מחזורים',
          shortBriefingHe: 'העבירו בלוק של 4KB מהדיסק ל-RAM במינימום הפרעות למעבד ובאכיפת אבטחת הזיכרון.',
          actions: [
            { id: 'dma_prog', labelHe: 'תכנת כתובת ואורך ב-DMA (מצב גרעין)', color: '#4f46e5', key: 'prog' },
            { id: 'dma_steal', labelHe: 'העבר ישירות ל-RAM בגניבת מחזור', color: '#0284c7', key: 'steal' },
            { id: 'dma_irq', labelHe: 'טפל בפסיקת סיום אחת בלבד בסוף הבלוק', color: '#10b981', key: 'irq' }
          ],
          packets: [
            { label: 'בקשת קריאת בלוק 4KB מהדיסק', sub: 'שלב 1: אתחול', expected: 'prog', okHe: 'נכון! רק הגרעין רשאי לתכנת את אוגרי ה-DMA כי ה-DMA כותב לכתובות פיזיות.', errHe: 'מתחילים בתכנות אוגרי הכתובת והאורך בבקר ה-DMA במצב גרעין.' },
            { label: 'הדיסק מזרים 4,096 בתים לאפיק', sub: 'שלב 2: העברה', expected: 'steal', okHe: 'מדויק! בקר ה-DMA מעביר ישירות ל-RAM תוך גניבת מחזורי אפיק בודדים.', errHe: 'בזמן ההעברה בקר ה-DMA פועל ישירות מול ה-RAM ללא התערבות ה-CPU בכל בית.' },
            { label: 'מונה הבתים ב-DMA הגיע ל-0', sub: 'שלב 3: סיום', expected: 'irq', okHe: 'מעולה! פסיקה אחת בלבד לכל 4KB במקום 4,096 פסיקות!', errHe: 'כאשר המונה מתאפס, בקר ה-DMA מרים פסיקת סיום אחת למעבד.' },
            { label: 'תהליך משתמש מנסה לתכנת DMA ישירות', sub: 'אבטחת זיכרון', expected: 'prog', okHe: 'חד! פעולת DMA מותרת אך ורק דרך הגרעין למניעת דריסת RAM פיזי.', errHe: 'תכנות ה-DMA הוא פקודה מיוחסת המבוצעת במצב גרעין בלבד.' }
          ]
        },
        {
          waveNumber: 3,
          titleHe: 'גל 3: שחזור RAID 5 (XOR) ו-SSD FTL',
          shortBriefingHe: 'שחזרו מידע מדיסק שכשל במערך RAID 5 באמצעות פעולת XOR, ונהלו בלוקים בכונן SSD.',
          actions: [
            { id: 'raid_xor', labelHe: 'חשב XOR משאר הדיסקים לשחזור הפס', color: '#10b981', key: 'xor' },
            { id: 'raid_dist', labelHe: 'פזר בלוקי זוגיות בכל הדיסקים (RAID 5)', color: '#4f46e5', key: 'dist' },
            { id: 'ssd_ftl', labelHe: 'בצע מיפוי FTL ואיזון שחיקה ב-SSD', color: '#f59e0b', key: 'ftl' }
          ],
          packets: [
            { label: 'דיסק #2 כשל! נתונים: D0=1010, D1=1100, P=0111', sub: 'שחזור ביטים', expected: 'xor', okHe: 'מדויק! 1010 ⊕ 1100 ⊕ 0111 = 0001 — הפס שוחזר במלואו ללא אובדן מידע!', errHe: 'ב-RAID 5 מבצעים XOR על כלל הדיסקים התקינים כולל הזוגיות לשחזור הדיסק התקול.' },
            { label: 'מניעת צוואר בקבוק בכתיבות (לעומת RAID 4)', sub: 'פיזור זוגיות', expected: 'dist', okHe: 'נכון! פיזור בלוקי ה-Parity בין כל הדיסקים פותר את צוואר הבקבוק של דיסק זוגיות יחיד.', errHe: 'RAID 5 מפזר את בלוקי הזוגיות על פני כל הדיסקים במערך.' },
            { label: 'עדכון דף קיים בכונן SSD (אסור לכתוב במקום)', sub: 'מחיקה בבלוק שלם', expected: 'ftl', okHe: 'בול! שכבת ה-FTL כותבת לדף פנוי חדש, מעדכנת מיפוי ומאזנת שחיקה (Wear-Leveling).', errHe: 'ב-SSD אי אפשר לדרוס דף במקום — ה-FTL ממפה לדף חדש ומנהל איסוף אשפה.' },
            { label: 'דיסק #0 כשל! D1=0101, D2=0011, P=0110', sub: 'שחזור RAID 5', expected: 'xor', okHe: 'אלוף! 0101 ⊕ 0011 ⊕ 0110 = 0000 — המערך חזר לפעולה מלאה!', errHe: 'שחזור ב-RAID 5 מתבצע תמיד באמצעות פעולת XOR על הדיסקים הנותרים.' }
          ]
        }
      ],
      hybridQuestions: [
        {
          afterWave: 1,
          characterId: 'dino',
          promptHe: 'בדיקה מהירה: מה ההבדל בין RAID 4 לבין RAID 5 שפותר את צוואר הבקבוק בכתיבות קטנות?',
          options: [
            { id: 'a', textHe: 'ב-RAID 5 בלוקי הזוגיות (Parity) מפוזרים באופן מחזורי על פני כל הדיסקים, ולא מרוכזים בדיסק זוגיות יחיד כמו ב-RAID 4', isCorrect: true, feedbackHe: 'מדויק! כך ניתן לבצע כתיבות מקביליות על פסים שונים בלי לחכות לדיסק אחד.' },
            { id: 'b', textHe: 'ב-RAID 5 אין בכלל חישוב זוגיות (XOR)', isCorrect: false, feedbackHe: 'RAID 5 מבוסס על חישוב XOR, אך מפזר את בלוקי הזוגיות בין כל הדיסקים.' }
          ],
          xrayDiagram: 'raid5_parity'
        },
        {
          afterWave: 2,
          characterId: 'yossi',
          promptHe: 'שאלת סינתזה (פרקים 1–5): בזמן Page Fault (פרק 3), בקר ה-DMA (פרק 5) מסיים להעביר את הדף ל-RAM ומרים פסיקה (פרק 1). לאיזה מצב עובר התהליך שחיכה לדף (פרק 2)?',
          options: [
            { id: 'a', textHe: 'ממצב חסום (Blocked) למצב מוכן (Ready) בלבד — והמתזמן יבחר בו לרוץ בתורו', isCorrect: true, feedbackHe: 'אינטגרציה מושלמת של פרקים 1 עד 5! לעולם אין קפיצה ישירה מ-Blocked ל-Running.' },
            { id: 'b', textHe: 'ישירות ממצב חסום (Blocked) למצב רץ (Running) תוך עקיפת המתזמן', isCorrect: false, feedbackHe: 'זכרו את כלל הברזל מאוטומט המצבים: מ-Blocked עוברים תמיד ל-Ready.' }
          ],
          xrayDiagram: 'ch1_to_5_synthesis'
        }
      ]
    }
  };

  // ============================================================================
  // 6. 15 INTEGRATED SUBCHAPTER MINI-GAMES (3 PER CHAPTER, CH 1 TO CH 5)
  // ============================================================================
  const MINI_GAMES_V7 = [
    // --- CHAPTER 1 ---
    {
      id: 'MG_1_1',
      subchapterId: '1.1',
      chapterNumber: 1,
      titleHe: 'מפריד המשאבים — זמן מול מרחב',
      shortBriefingHe: 'מערכת ההפעלה מנהלת משאבים בשני ממדים: חלוקה בתור בזמן או חיתוך לחלקים במרחב. מיינו כל משאב לממד הנכון שלו.',
      examPrincipleHe: 'Time Multiplexing (מעבד, מדפסת) מול Space Multiplexing (זיכרון RAM, דיסק).',
      speakerId: 'dino',
      mechanic: 'sort_two_buckets',
      buckets: [
        { id: 'time', labelHe: 'ריבוב בממד הזמן (Time)' },
        { id: 'space', labelHe: 'ריבוב בממד המרחב (Space)' }
      ],
      items: [
        { id: 'i1', textHe: 'ליבת מעבד יחידה (CPU)', correct: 'time', hintHe: 'תהליכים מתחלפים על המעבד בקוואנטות זמן.' },
        { id: 'i2', textHe: 'מסגרות זיכרון ראשי (RAM)', correct: 'space', hintHe: 'מספר תהליכים מחזיקים חלקי RAM במקביל.' },
        { id: 'i3', textHe: 'מדפסת משרדית משותפת', correct: 'time', hintHe: 'עבודות הדפסה ממתינות בתור סדרתי בזמן.' },
        { id: 'i4', textHe: 'בלוקים בדיסק הקשיח (Disk)', correct: 'space', hintHe: 'הדיסק מחולק לבלוקים השייכים לקבצים שונים במקביל.' }
      ]
    },
    {
      id: 'MG_1_3',
      subchapterId: '1.3',
      chapterNumber: 1,
      titleHe: 'מעבדת אוגרי Base & Limit ב-MMU',
      shortBriefingHe: 'נתונים Base = 100,000 ו-Limit = 25,000. בחנו כל כתובת לוגית והחליטו האם לתרגם אותה לכתובת פיזית או להפעיל מלכודת חריגה.',
      examPrincipleHe: 'בדיקת 0 <= Logical < Limit לפני חיבור Base + Logical בחומרת ה-MMU.',
      speakerId: 'yair',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'כתובת לוגית: 12,000 (Base=100,000, Limit=25,000)',
          choices: [
            { id: 'ok', labelHe: 'תרגם לכתובת פיזית 112,000', isCorrect: true, fbHe: 'נכון! 12,000 < 25,000 ולכן 100,000 + 12,000 = 112,000.' },
            { id: 'trap', labelHe: 'חסום בחומרה וזרוק Trap', isCorrect: false, fbHe: '12,000 קטן מ-Limit (25,000) ולכן הגישה חוקית.' }
          ]
        },
        {
          scenarioHe: 'כתובת לוגית: 28,000 (Base=100,000, Limit=25,000)',
          choices: [
            { id: 'ok', labelHe: 'תרגם לכתובת פיזית 128,000', isCorrect: false, fbHe: 'חריגה! 28,000 גדול מ-Limit (25,000) וזו פלישה לזיכרון זר.' },
            { id: 'trap', labelHe: 'חסום בחומרה וזרוק Trap (Segmentation Fault)', isCorrect: true, fbHe: 'מדויק! ה-MMU בולם כל כתובת הגדולה או שווה ל-Limit.' }
          ]
        },
        {
          scenarioHe: 'התהליך ב-User Mode מנסה לשנות את אוגר ה-Limit ל-90,000',
          choices: [
            { id: 'ok', labelHe: 'אפשר שינוי אוגר ה-Limit', isCorrect: false, fbHe: 'אסור! שינוי אוגרי MMU היא פקודה מיוחסת המותרת רק בקרנל.' },
            { id: 'trap', labelHe: 'חסום כפקודה מיוחסת והעבר לגרעין', isCorrect: true, fbHe: 'בול! רק Kernel Mode רשאי לטעון אוגרי Base ו-Limit.' }
          ]
        }
      ]
    },
    {
      id: 'MG_1_6',
      subchapterId: '1.6',
      chapterNumber: 1,
      titleHe: 'מרכיב שרשרת קריאת המערכת read()',
      shortBriefingHe: 'הקישו על 4 אבני הדרך של קריאת המערכת read(fd, buffer, nbytes) בדיוק בסדר הכרונולוגי שבו המעבד מבצע אותן.',
      examPrincipleHe: 'סדר 11 השלבים: דחיפת פרמטרים (&buffer), EAX+TRAP, ניתוב בגרעין, חזרה וניקוי SP.',
      speakerId: 'avital',
      mechanic: 'sequence_builder',
      steps: [
        { id: 's1', labelHe: '1. דחיפת nbytes, &buffer, fd למחסנית וקריאה ל-libc' },
        { id: 's2', labelHe: '2. הצבת SYS_read באוגר EAX וביצוע פקודת TRAP' },
        { id: 's3', labelHe: '3. ניתוב ב-sys_call_table[EAX] והרצת שגרת הגרעין' },
        { id: 's4', labelHe: '4. חזרה למצב משתמש (IRET) והגדלת SP לניקוי המחסנית' }
      ]
    },

    // --- CHAPTER 2 ---
    {
      id: 'MG_2_2',
      subchapterId: '2.2',
      chapterNumber: 2,
      titleHe: 'משאבי תהליכונים — משותף מול פרטי',
      shortBriefingHe: 'תהליכונים באותו תהליך חולקים את אותו מרחב כתובות אך מנהלים קו ריצה נפרד. מיינו כל רכיב למשותף או פרטי.',
      examPrincipleHe: 'תהליכונים חולקים Code/Data/Heap/Files; לכל תהליכון Stack, Registers ו-PC פרטיים.',
      speakerId: 'dino',
      mechanic: 'sort_two_buckets',
      buckets: [
        { id: 'shared', labelHe: 'משותף לכל התהליכונים בתהליך' },
        { id: 'private', labelHe: 'פרטי לכל תהליכון בנפרד' }
      ],
      items: [
        { id: 't1', textHe: 'ערימת הזיכרון הדינמי (Heap) וגלובליים', correct: 'shared', hintHe: 'כל התהליכונים רואים את אותו Heap ומשתנים גלובליים.' },
        { id: 't2', textHe: 'מחסנית הקריאות (Stack) ומשתנים מקומיים', correct: 'private', hintHe: 'לכל תהליכון שרשרת פונקציות ומחסנית משלו.' },
        { id: 't3', textHe: 'טבלת הקבצים הפתוחים (FDT)', correct: 'shared', hintHe: 'קובץ שנפתח בתהליכון אחד נגיש לשאר התהליכונים.' },
        { id: 't4', textHe: 'מונה הפקודות (PC) ואוגרי המעבד', correct: 'private', hintHe: 'כל תהליכון נמצא בשורת קוד אחרת ולכן יש לו PC משלו.' }
      ]
    },
    {
      id: 'MG_2_3',
      subchapterId: '2.3',
      chapterNumber: 2,
      titleHe: 'סדר הסמפורים המונע קיפאון',
      shortBriefingHe: 'סדרו את 4 השורות של תהליכון היצרן בבעיית החוצץ המוגבל (Bounded Buffer) בסדר היחיד שמונע קיפאון ומרוץ נתונים.',
      examPrincipleHe: 'תמיד down(&empty) לפני down(&mutex), ואז הכנסה לחוצץ, ואז up(&mutex) ו-up(&full).',
      speakerId: 'yair',
      mechanic: 'sequence_builder',
      steps: [
        { id: 'p1', labelHe: '1. down(&empty) — המתנה למקום פנוי לפני נעילה' },
        { id: 'p2', labelHe: '2. down(&mutex) — נעילת הקטע הקריטי של החוצץ' },
        { id: 'p3', labelHe: '3. insert_item(item) — כתיבת הפריט לחוצץ המשותף' },
        { id: 'p4', labelHe: '4. up(&mutex) ולאחריו up(&full) — שחרור ועדכון צרכנים' }
      ]
    },
    {
      id: 'MG_2_5',
      subchapterId: '2.5',
      chapterNumber: 2,
      titleHe: 'בחירת מתזמן המעבד האופטימלי',
      shortBriefingHe: 'התאימו לכל דרישה מערכתית את אלגוריתם התזמון המדויק ביותר מפרק 2.',
      examPrincipleHe: 'SRTN למזעור זמן סבב ממוצע, Round-Robin לאינטראקטיביות, EDF לזמן-אמת.',
      speakerId: 'yossi',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'מטרה: מזעור זמן הסבב הממוצע (Average Turnaround Time) עם אפשרות הפקעה',
          choices: [
            { id: 'srtn', labelHe: 'SRTN (הזמן הנותר הקצר ביותר)', isCorrect: true, fbHe: 'מדויק! SRTN הוא האופטימלי למזעור זמן הסבב הממוצע.' },
            { id: 'fcfs', labelHe: 'FCFS (ראשון נכנס ראשון יוצא)', isCorrect: false, fbHe: 'FCFS סובל מאפקט השיירה (Convoy Effect) ואינו ממזער זמן סבב.' }
          ]
        },
        {
          scenarioHe: 'מטרה: זמן תגובה מהיר והוגן לעשרות משתמשים אינטראקטיביים ללא הרעבה',
          choices: [
            { id: 'rr', labelHe: 'Round-Robin עם קוואנטה מאוזנת', isCorrect: true, fbHe: 'נכון! כל תהליך מקבל תור קצוב ומהיר ללא הרעבה.' },
            { id: 'sjf', labelHe: 'SJF ללא הפקעה', isCorrect: false, fbHe: 'SJF עלול להרעיב תהליכים ארוכים ולא מתאים לאינטראקטיביות.' }
          ]
        },
        {
          scenarioHe: 'מטרה: עמידה במועדי סיום דינמיים במערכת זמן-אמת עם ניצולת עד 100%',
          choices: [
            { id: 'edf', labelHe: 'EDF (הדדליין הקרוב ביותר תחילה)', isCorrect: true, fbHe: 'בול! EDF משיג תזמון תקין עד ניצולת של 100%.' },
            { id: 'rr2', labelHe: 'Round-Robin רגיל', isCorrect: false, fbHe: 'Round-Robin אינו מתחשב במועדי סיום (Deadlines).' }
          ]
        }
      ]
    },

    // --- CHAPTER 3 ---
    {
      id: 'MG_3_2',
      subchapterId: '3.2',
      chapterNumber: 3,
      titleHe: 'מפצח הכתובת הווירטואלית (Page + Offset)',
      shortBriefingHe: 'במערכת עם גודל דף של 4KB (4,096 בתים = 12 ביטים של Offset), פצלו כל כתובת וירטואלית למספר הדף וההיסט שלה.',
      examPrincipleHe: 'Page = floor(VirtualAddr / PageSize), Offset = VirtualAddr mod PageSize.',
      speakerId: 'yair',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'כתובת וירטואלית: 8,200 (גודל דף: 4,096 בתים)',
          choices: [
            { id: 'c1', labelHe: 'דף #2, היסט (Offset) = 8', isCorrect: true, fbHe: 'מדויק! 2 × 4,096 = 8,192, והשארית היא 8,200 - 8,192 = 8.' },
            { id: 'c2', labelHe: 'דף #8, היסט (Offset) = 200', isCorrect: false, fbHe: 'יש לחלק ב-4,096 (לא ב-1,000).' }
          ]
        },
        {
          scenarioHe: 'כתובת הקסדצימלית: 0x3A15 (דף 4KB = 3 ספרות הקסדצימליות אחרונות הן ההיסט)',
          choices: [
            { id: 'c1', labelHe: 'דף 0x3, היסט 0xA15', isCorrect: true, fbHe: 'חישוב חד! כל ספרה הקסדצימלית היא 4 ביטים, לכן 12 ביטי ההיסט הם 3 הספרות הימניות.' },
            { id: 'c2', labelHe: 'דף 0x3A, היסט 0x15', isCorrect: false, fbHe: 'שתי ספרות הן רק 8 ביטים (256 בתים), ואילו 4KB הם 12 ביטים (3 ספרות).' }
          ]
        }
      ]
    },
    {
      id: 'MG_3_3',
      subchapterId: '3.3',
      chapterNumber: 3,
      titleHe: 'מעבדת ה-TLB וטבלאות דפים רב-רמתיות',
      shortBriefingHe: 'קבעו כמה גישות זיכרון (RAM) נדרשות בכל תרחיש של פגיעה או החטאה ב-TLB.',
      examPrincipleHe: 'בפגיעת TLB: גישה 1 ל-RAM; בהחטאה בטבלה k-רמתית: k+1 גישות ל-RAM.',
      speakerId: 'yossi',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'טבלת דפים דו-רמתית (2-Level), התרחשה פגיעה ב-TLB (TLB Hit)',
          choices: [
            { id: 'g1', labelHe: 'גישה 1 ל-RAM (לנתון עצמו בלבד)', isCorrect: true, fbHe: 'נכון! ברגע שהתרגום נמצא ב-TLB לא משנה כמה רמות יש לטבלת הדפים.' },
            { id: 'g3', labelHe: '3 גישות ל-RAM', isCorrect: false, fbHe: '3 גישות קורות רק בהחטאת TLB, לא בפגיעה.' }
          ]
        },
        {
          scenarioHe: 'טבלת דפים דו-רמתית (2-Level), התרחשה החטאת TLB (TLB Miss) אך הדף ב-RAM',
          choices: [
            { id: 'g3', labelHe: '3 גישות ל-RAM (רמה 1 + רמה 2 + הנתון)', isCorrect: true, fbHe: 'מדויק! 2 גישות להליכה בטבלה ועוד גישה 1 לקריאת הנתון.' },
            { id: 'g2', labelHe: '2 גישות ל-RAM בלבד', isCorrect: false, fbHe: '2 גישות הן עבור טבלה חד-רמתית; בטבלה דו-רמתית יש 2+1 = 3 גישות.' }
          ]
        }
      ]
    },
    {
      id: 'MG_3_5',
      subchapterId: '3.5',
      chapterNumber: 3,
      titleHe: 'סינון אלגוריתמי החלפת הדפים',
      shortBriefingHe: 'מיינו כל אלגוריתם לפי השאלה האם הוא חסין מאנומליית Belady (אלגוריתם מחסנית) או עלול לסבול ממנה.',
      examPrincipleHe: 'OPT ו-LRU מקיימים תכונת הכלה (חסינים); FIFO ו-Second Chance עלולים לסבול מ-Belady.',
      speakerId: 'dino',
      mechanic: 'sort_two_buckets',
      buckets: [
        { id: 'safe', labelHe: 'חסין מאנומליית Belady (תכונת הכלה)' },
        { id: 'belady', labelHe: 'עלול לסבול מאנומליית Belady' }
      ],
      items: [
        { id: 'a1', textHe: 'LRU (Least Recently Used)', correct: 'safe', hintHe: 'LRU הוא אלגוריתם מחסנית קלאסי.' },
        { id: 'a2', textHe: 'FIFO (First-In First-Out)', correct: 'belady', hintHe: 'FIFO היא הדוגמה המפורסמת ביותר לאנומליית Belady.' },
        { id: 'a3', textHe: 'OPT (האלגוריתם האופטימלי של בלדי)', correct: 'safe', hintHe: 'OPT מקיים תכונת הכלה ולעולם אינו מחמיר עם יותר מסגרות.' },
        { id: 'a4', textHe: 'Random / Second Chance המבוסס FIFO', correct: 'belady', hintHe: 'אלגוריתמים שאינם מקיימים תכונת הכלה עלולים לסבול מהאנומליה.' }
      ]
    },

    // --- CHAPTER 4 ---
    {
      id: 'MG_4_2',
      subchapterId: '4.2',
      chapterNumber: 4,
      titleHe: 'בוחר שיטת הקצאת הקבצים בדיסק',
      shortBriefingHe: 'התאימו לכל בעיית אחסון את שיטת ההקצאה הנכונה (רציפה, רשימה מקושרת, FAT או Inode).',
      examPrincipleHe: 'השוואת גישה אקראית, קיטוע חיצוני ונפח זיכרון RAM בין שיטות ההקצאה.',
      speakerId: 'avital',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'מדיה לקריאה בלבד (כמו DVD) שבה גודל הקבצים ידוע מראש ורוצים קריאה רציפה מהירה',
          choices: [
            { id: 'cont', labelHe: 'הקצאה רציפה (Contiguous Allocation)', isCorrect: true, fbHe: 'מעולה! גישה ישירה מהירה וללא בעיית גדילה של קבצים.' },
            { id: 'link', labelHe: 'רשימה מקושרת על הדיסק', isCorrect: false, fbHe: 'רשימה מקושרת איטית מאוד בגישה אקראית.' }
          ]
        },
        {
          scenarioHe: 'מערכת UNIX/Linux מודרנית שרוצה גישה אקראית מהירה בלי להחזיק את כל מפת הדיסק ב-RAM',
          choices: [
            { id: 'inode', labelHe: 'מבנה Inode (מצביעים ישירים ועקיפים)', isCorrect: true, fbHe: 'מדויק! טוענים ל-RAM רק את ה-Inodes של הקבצים הפתוחים כעת.' },
            { id: 'fat', labelHe: 'טבלת FAT של כל הדיסק ב-RAM', isCorrect: false, fbHe: 'בדיסק של כמה טרה-בייט טבלת FAT שלמה תופסת נפח RAM עצום.' }
          ]
        }
      ]
    },
    {
      id: 'MG_4_3',
      subchapterId: '4.3',
      chapterNumber: 4,
      titleHe: 'מחשבון מצביעי ה-Inode',
      shortBriefingHe: 'נתון בלוק של 4KB (4 בתים למצביע -> 1,024 מצביעים בבלוק) ו-12 מצביעים ישירים. חשבו את טווח הבלוקים.',
      examPrincipleHe: 'חישוב מספר בלוקים וגודל קובץ מרבי ב-Inode (12 + 1024 + 1024²).',
      speakerId: 'yair',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'כמה בלוקי נתונים מכסה רמת המצביע העקיף הבודד בלבד (בבלוק 4KB עם מצביעים של 4B)?',
          choices: [
            { id: 'n1024', labelHe: '1,024 בלוקים (= 4MB)', isCorrect: true, fbHe: 'נכון! 4,096 / 4 = 1,024 מצביעים בבלוק העקיף הבודד.' },
            { id: 'n12', labelHe: '12 בלוקים בלבד', isCorrect: false, fbHe: '12 הם המצביעים הישירים; בבלוק העקיף יש 4096/4 = 1,024 מצביעים.' }
          ]
        },
        {
          scenarioHe: 'כמה קריאות דיסק נוספות (מעבר ל-Inode שכבר ב-RAM) נדרשות לקריאת בלוק הנתונים #2,500?',
          choices: [
            { id: 'r3', labelHe: '3 קריאות דיסק (עקיף כפול רמה 1 -> רמה 2 -> בלוק הנתונים)', isCorrect: true, fbHe: 'חישוב מושלם! בלוק 2,500 מעל 1,035 ולכן עובר דרך שני בלוקי מצביעים.' },
            { id: 'r1', labelHe: 'קריאת דיסק 1 בלבד', isCorrect: false, fbHe: 'קריאה 1 מתקיימת רק עבור 12 הבלוקים הישירים (0–11).' }
          ]
        }
      ]
    },
    {
      id: 'MG_4_4',
      subchapterId: '4.4',
      chapterNumber: 4,
      titleHe: 'קישור קשיח (Hard) מול קישור סמלי (Soft)',
      shortBriefingHe: 'מיינו כל מאפיין אל סוג הקישור המתאים לו במערכת הקבצים של UNIX/Linux.',
      examPrincipleHe: 'Hard Link חולק Inode בתוך אותה מחיצה; Soft Link הוא קובץ נפרד עם נתיב שיכול לחצות מחיצות.',
      speakerId: 'dino',
      mechanic: 'sort_two_buckets',
      buckets: [
        { id: 'hard', labelHe: 'קישור קשיח (Hard Link)' },
        { id: 'soft', labelHe: 'קישור סמלי (Symbolic Link)' }
      ],
      items: [
        { id: 'l1', textHe: 'חולק את אותו מספר Inode עם הקובץ המקורי', correct: 'hard', hintHe: 'שתי רשומות ספרייה המצביעות לאותו Inode.' },
        { id: 'l2', textHe: 'יכול להצביע לקובץ במחיצה או מערכת קבצים אחרת', correct: 'soft', hintHe: 'קישור סמלי שומר נתיב טקסט ולכן חוצה מחיצות.' },
        { id: 'l3', textHe: 'הופך לקישור שבור אם מוחקים את הקובץ המקורי', correct: 'soft', hintHe: 'הנתיב שאליו הוא מצביע כבר לא קיים.' },
        { id: 'l4', textHe: 'מגדיל ב-1 את מונה הקישורים (Link Count) ב-Inode', correct: 'hard', hintHe: 'הקובץ יימחק רק כשהמונה יגיע ל-0.' }
      ]
    },

    // --- CHAPTER 5 ---
    {
      id: 'MG_5_1',
      subchapterId: '5.1',
      chapterNumber: 5,
      titleHe: 'מיון שיטות הקלט/פלט (Polling / IRQ / DMA)',
      shortBriefingHe: 'התאימו כל מאפיין לשיטת הקלט/פלט הנכונה כדי למזער בזבוז מעבד.',
      examPrincipleHe: 'Polling מבזבז Busy Waiting; פסיקות מפריעות כל בית; DMA מעביר בלוק שלם בפסיקה אחת.',
      speakerId: 'avital',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'קריאת 4,096 בתים מהדיסק עם פסיקת חומרה אחת בלבד בסיום כל הבלוק',
          choices: [
            { id: 'dma', labelHe: 'בקר DMA (Direct Memory Access)', isCorrect: true, fbHe: 'מדויק! DMA חוסך 4,095 פסיקות ומעביר ישירות ל-RAM.' },
            { id: 'pio', labelHe: 'קלט/פלט מונחה פסיקות ללא DMA', isCorrect: false, fbHe: 'ללא DMA תיווצר פסיקה על כל בית או מילה.' }
          ]
        },
        {
          scenarioHe: 'המעבד בודק בלולאה צפופה (Busy Waiting) את סיבית הסטטוס של המדפסת עד שהיא פנויה',
          choices: [
            { id: 'poll', labelHe: 'קלט/פלט מתוכנת (Polling / Programmed I/O)', isCorrect: true, fbHe: 'נכון! Polling קל למימוש אך מבזבז זמן מעבד יקר.' },
            { id: 'dma2', labelHe: 'DMA בגניבת מחזורים', isCorrect: false, fbHe: 'ב-DMA המעבד חופשי להריץ תהליכים אחרים.' }
          ]
        }
      ]
    },
    {
      id: 'MG_5_4',
      subchapterId: '5.4',
      chapterNumber: 5,
      titleHe: 'סדר שירות זרוע הדיסק ב-LOOK',
      shortBriefingHe: 'זרוע הדיסק נמצאת בצילינדר 40 ונעה כלפי מעלה (↑). סדרו את 4 הבקשות (15, 55, 90, 25) בדיוק לפי סדר השירות של LOOK.',
      examPrincipleHe: 'LOOK עולה עד הבקשה הגבוהה ביותר (90), ואז יורד בדרך חזרה (25 -> 15).',
      speakerId: 'yair',
      mechanic: 'sequence_builder',
      steps: [
        { id: 'd1', labelHe: '1. צילינדר 55 (הבקשה הראשונה מעל 40 בכיוון העלייה)' },
        { id: 'd2', labelHe: '2. צילינדר 90 (הבקשה הגבוהה ביותר — כאן מתהפך הכיוון)' },
        { id: 'd3', labelHe: '3. צילינדר 25 (הבקשה הראשונה בירידה חזרה)' },
        { id: 'd4', labelHe: '4. צילינדר 15 (הבקשה הנמוכה ביותר — סך תנועה: 125 צילינדרים)' }
      ]
    },
    {
      id: 'MG_5_5',
      subchapterId: '5.5',
      chapterNumber: 5,
      titleHe: 'מפצח ה-XOR של RAID 5 וניהול SSD',
      shortBriefingHe: 'שחזרו את רצף הביטים החסר במערך RAID 5 בעזרת פעולת XOR (זוגיות זוגית) ובדקו את כלל הכתיבה של SSD.',
      examPrincipleHe: 'D_missing = XOR של שאר הדיסקים והזוגיות; ב-SSD מחיקה מתבצעת ברמת בלוק שלם.',
      speakerId: 'yossi',
      mechanic: 'decision_cards',
      rounds: [
        {
          scenarioHe: 'במערך RAID 5: דיסק A = 1011, דיסק B = 0110, זוגיות P = 1000. מהו תוכן דיסק C שכשל?',
          choices: [
            { id: 'x1', labelHe: '0101 (כי 1011 ⊕ 0110 ⊕ 1000 = 0101)', isCorrect: true, fbHe: 'חישוב ביטים מושלם! בכל עמדה מספר האחדים יחד עם הזוגיות הוא זוגי.' },
            { id: 'x2', labelHe: '1111', isCorrect: false, fbHe: 'בדקו עמדה-עמדה: 1⊕0⊕1=0, 0⊕1⊕0=1, 1⊕1⊕0=0, 1⊕0⊕0=1 -> 0101.' }
          ]
        },
        {
          scenarioHe: 'מדוע כונן SSD זקוק לשכבת תרגום FTL ולאיסוף אשפה (Garbage Collection)?',
          choices: [
            { id: 'ftl1', labelHe: 'כי בזיכרון Flash ניתן לכתוב ברמת דף (Page) אך למחוק רק ברמת בלוק שלם, ויש לאזן שחיקה (Wear-Leveling)', isCorrect: true, fbHe: 'מדויק! לכן כותבים לדף נקי חדש וממפים מחדש ב-FTL.' },
            { id: 'ftl2', labelHe: 'כדי לסובב את הפלטות המגנטיות מהר יותר', isCorrect: false, fbHe: 'ב-SSD אין חלקים נעים או פלטות מגנטיות.' }
          ]
        }
      ]
    }
  ];

  // ============================================================================
  // 7. X-RAY VISUAL FEEDBACK SVG DIAGRAMS (FOR HYBRID QUESTION FEEDBACK)
  // ============================================================================
  function renderXrayFeedbackSvg(diagramKey) {
    const map = {
      shell_user_mode: `<svg viewBox="0 0 360 92" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="12" y="12" width="160" height="68" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/><text x="92" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#312e81">User Mode (Bit = 1)</text><text x="92" y="54" text-anchor="middle" font-size="10" fill="#334155">bash (Shell) • gcc • Apps</text><rect x="196" y="12" width="152" height="68" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/><text x="272" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Kernel Mode (Bit = 0)</text><text x="272" y="54" text-anchor="middle" font-size="10" fill="#334155">OS Kernel Only</text><line x1="172" y1="46" x2="196" y2="46" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 2"/></svg>`,
      trap_vector: `<svg viewBox="0 0 360 92" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="10" y="24" width="84" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5"/><text x="52" y="50" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e1b4b">EAX = SYS_nr</text><path d="M94,46 L124,46" stroke="#f59e0b" stroke-width="2.5"/><rect x="124" y="20" width="90" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="169" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">שער TRAP קבוע</text><text x="169" y="58" text-anchor="middle" font-size="9.5" fill="#78350f">Mode Bit: 1 ➔ 0</text><path d="M214,46 L242,46" stroke="#10b981" stroke-width="2.5"/><rect x="242" y="24" width="108" height="44" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="296" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">sys_call_table[EAX]</text></svg>`,
      thread_shared_vs_private: `<svg viewBox="0 0 360 96" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="12" y="10" width="336" height="32" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="180" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">משותף: Code • Globals • Heap • Open Files (אותו MMU/TLB)</text><rect x="18" y="52" width="100" height="34" rx="7" fill="#eef2ff" stroke="#4f46e5"/><text x="68" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">T1: Stack+PC</text><rect x="130" y="52" width="100" height="34" rx="7" fill="#eef2ff" stroke="#4f46e5"/><text x="180" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">T2: Stack+PC</text><rect x="242" y="52" width="100" height="34" rx="7" fill="#eef2ff" stroke="#4f46e5"/><text x="292" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">T3: Stack+PC</text></svg>`,
      single_core_overhead: `<svg viewBox="0 0 360 88" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="16" y="28" width="90" height="30" rx="6" fill="#6366f1"/><text x="61" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">T1 חישוב</text><rect x="108" y="28" width="24" height="30" rx="4" fill="#ef4444"/><text x="120" y="47" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">CS</text><rect x="134" y="28" width="90" height="30" rx="6" fill="#0ea5e9"/><text x="179" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">T2 חישוב</text><rect x="226" y="28" width="24" height="30" rx="4" fill="#ef4444"/><text x="238" y="47" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">CS</text><rect x="252" y="28" width="90" height="30" rx="6" fill="#10b981"/><text x="297" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">T3 חישוב</text><text x="180" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">על ליבה אחת בלי I/O: החלפות ההקשר (CS) רק מוסיפות תקורה</text></svg>`,
      eat_formula: `<svg viewBox="0 0 360 86" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="14" y="14" width="332" height="58" rx="10" fill="#f0f9ff" stroke="#0284c7"/><text x="180" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0c4a6e">EAT = 0.90 × (1 + 50) + 0.10 × (1 + 100)</text><text x="180" y="59" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#059669">= 45.9ns + 10.1ns = 56ns</text></svg>`,
      belady_stack: `<svg viewBox="0 0 360 88" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="14" y="14" width="158" height="60" rx="10" fill="#ecfdf5" stroke="#10b981"/><text x="93" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">LRU / OPT</text><text x="93" y="57" text-anchor="middle" font-size="10" fill="#334155">מקיימים הכלה — חסינים</text><rect x="188" y="14" width="158" height="60" rx="10" fill="#fff1f2" stroke="#e11d48"/><text x="267" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">FIFO</text><text x="267" y="57" text-anchor="middle" font-size="10" fill="#334155">סובל מאנומליית Belady</text></svg>`,
      hard_vs_soft_link: `<svg viewBox="0 0 360 92" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="14" y="14" width="146" height="64" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="87" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Hard Link ➔ Inode #90</text><text x="87" y="58" text-anchor="middle" font-size="9.5" fill="#334155">נשאר תקין (Count &gt; 0)</text><rect x="200" y="14" width="146" height="64" rx="8" fill="#fff1f2" stroke="#e11d48"/><text x="273" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Soft Link ➔ "/data.txt"</text><text x="273" y="58" text-anchor="middle" font-size="9.5" fill="#334155">נשבר לאחר מחיקת השם</text></svg>`,
      three_tables_sft: `<svg viewBox="0 0 360 90" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="10" y="10" width="90" height="30" rx="6" fill="#eef2ff" stroke="#4f46e5"/><text x="55" y="29" text-anchor="middle" font-size="10" font-weight="800" fill="#312e81">אב FDT[3]</text><rect x="10" y="50" width="90" height="30" rx="6" fill="#eef2ff" stroke="#4f46e5"/><text x="55" y="69" text-anchor="middle" font-size="10" font-weight="800" fill="#312e81">בן FDT[3]</text><line x1="100" y1="25" x2="136" y2="45" stroke="#4f46e5" stroke-width="2"/><line x1="100" y1="65" x2="136" y2="45" stroke="#4f46e5" stroke-width="2"/><rect x="136" y="24" width="104" height="42" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="188" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">SFT משותף</text><text x="188" y="57" text-anchor="middle" font-size="9.5" fill="#78350f">offset = 100</text><line x1="240" y1="45" x2="268" y2="45" stroke="#10b981" stroke-width="2"/><rect x="268" y="24" width="80" height="42" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="308" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Inode</text></svg>`,
      raid5_parity: `<svg viewBox="0 0 360 88" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="16" y="16" width="72" height="56" rx="8" fill="#eef2ff" stroke="#4f46e5"/><text x="52" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#312e81">Disk 0</text><text x="52" y="58" text-anchor="middle" font-size="9.5" fill="#475569">D0 | P1</text><rect x="100" y="16" width="72" height="56" rx="8" fill="#eef2ff" stroke="#4f46e5"/><text x="136" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#312e81">Disk 1</text><text x="136" y="58" text-anchor="middle" font-size="9.5" fill="#475569">D1 | D2</text><rect x="184" y="16" width="72" height="56" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="220" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Disk 2</text><text x="220" y="58" text-anchor="middle" font-size="9.5" fill="#065f46">P0 | D3</text><rect x="268" y="16" width="76" height="56" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="306" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">XOR</text><text x="306" y="58" text-anchor="middle" font-size="9.5" fill="#78350f">פיזור זוגיות</text></svg>`,
      ch1_to_5_synthesis: `<svg viewBox="0 0 360 88" class="w-full h-auto" style="background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;"><rect x="12" y="24" width="96" height="40" rx="8" fill="#fff1f2" stroke="#e11d48"/><text x="60" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">Blocked</text><path d="M108,44 L138,44" stroke="#4f46e5" stroke-width="2.5"/><rect x="138" y="24" width="92" height="40" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="184" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Ready</text><path d="M230,44 L260,44" stroke="#10b981" stroke-width="2.5"/><rect x="260" y="24" width="88" height="40" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="304" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Running</text><text x="180" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">פסיקת DMA מעבירה תמיד ל-Ready (לעולם לא ישירות ל-Running)</text></svg>`
    };
    return map[diagramKey] || '';
  }

  // ============================================================================
  // 8. Smooth HTML5 CANVAS 2D FINALE GAME ENGINE (G01–G05)
  // ============================================================================
  class FinaleCanvasEngineV7 {
    constructor(canvas, chapterNumber, waveNumber, callbacks = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.chapterNumber = Number(chapterNumber) || 1;
      this.waveNumber = Number(waveNumber) || 1;
      this.callbacks = callbacks;
      this.config = FINALES_CONFIG_V7[this.chapterNumber] || FINALES_CONFIG_V7[1];
      this.waveConfig = this.config.waves[this.waveNumber - 1] || this.config.waves[0];

      this.destroyed = false;
      this.time = 0;
      this.score = 0;
      this.streak = 0;
      this.packetIndex = 0;
      this.solvedCount = 0;
      this.totalPackets = this.waveConfig.packets.length;
      this.packetProgress = 0.08;
      this.particles = [];
      this.floatingTexts = [];
      this.lastStatusText = 'בחרו את הפעולה המדויקת עבור הבקשה הפעילה';
      this.lastStatusColor = '#334155';
      this.ganttBlocks = [];
      this.diskHeadPos = 50;
      this.clockAngle = 0;
      this.waveCompleted = false;

      // Bound canvas tap handler (clicking directly on the active packet triggers hint/pulse)
      this.onPointerDown = this.handlePointerDown.bind(this);
      this.canvas.addEventListener('pointerdown', this.onPointerDown);

      this.loop = this.loop.bind(this);
      requestTrackedFrame(this.loop);
    }

    getCurrentPacket() {
      return this.waveConfig.packets[this.packetIndex] || null;
    }

    spawnParticles(x, y, color, count = 18) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 1.6 + Math.random() * 3.4;
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.2,
          life: 1.0,
          size: 3 + Math.random() * 4,
          color
        });
      }
    }

    spawnFloatText(x, y, text, color) {
      this.floatingTexts.push({ x, y, text, color, life: 1.0 });
    }

    handlePointerDown(ev) {
      if (this.destroyed || this.waveCompleted) return;
      const rect = this.canvas.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * this.canvas.width;
      const y = ((ev.clientY - rect.top) / Math.max(1, rect.height)) * this.canvas.height;
      // Visual ripple on tap
      this.spawnParticles(x, y, '#6366f1', 8);
      soundStudio.play('tap');
    }

    executeAction(actionIndex) {
      if (this.destroyed || this.waveCompleted) return null;
      const action = this.waveConfig.actions[actionIndex];
      const pkt = this.getCurrentPacket();
      if (!action || !pkt) return null;

      const W = this.canvas.width;
      const H = this.canvas.height;
      const isCorrect = action.key === pkt.expected;

      if (isCorrect) {
        this.streak += 1;
        const pts = 40 + this.streak * 10;
        this.score += pts;
        this.solvedCount += 1;
        this.lastStatusText = pkt.okHe;
        this.lastStatusColor = '#047857';

        soundStudio.play(action.key === 'block' ? 'blockThreat' : action.key === 'trap' ? 'trapGate' : 'routeOk');
        this.spawnParticles(W * 0.52, H * 0.46, '#10b981', 22);
        this.spawnFloatText(W * 0.52, H * 0.34, `+${pts} XP ✓`, '#059669');

        // Chapter-specific live visual state mutations
        if (this.chapterNumber === 2) {
          this.ganttBlocks.push({
            label: `T${this.solvedCount}`,
            color: ['#4f46e5', '#10b981', '#0ea5e9', '#f59e0b'][this.solvedCount % 4]
          });
        } else if (this.chapterNumber === 3) {
          this.clockAngle += Math.PI / 3;
        } else if (this.chapterNumber === 5) {
          const targets = [72, 48, 12, 130];
          this.diskHeadPos = targets[(this.solvedCount - 1) % targets.length];
        }

        if (this.callbacks.onScoreDelta) this.callbacks.onScoreDelta(pts, true, pkt.okHe);

        if (this.packetIndex + 1 < this.totalPackets) {
          this.packetIndex += 1;
          this.packetProgress = 0.08;
        } else {
          this.waveCompleted = true;
          soundStudio.play('waveClear');
          this.spawnParticles(W * 0.5, H * 0.45, '#f59e0b', 34);
          this.spawnFloatText(W * 0.5, H * 0.32, 'הגל הושלם בהצלחה!', '#d97706');
          if (this.callbacks.onWaveComplete) {
            this.callbacks.onWaveComplete({
              chapterNumber: this.chapterNumber,
              waveNumber: this.waveNumber,
              score: this.score
            });
          }
        }
      } else {
        this.streak = 0;
        this.lastStatusText = pkt.errHe;
        this.lastStatusColor = '#be123c';
        soundStudio.play('wrong');
        this.spawnParticles(W * 0.52, H * 0.46, '#ef4444', 16);
        this.spawnFloatText(W * 0.52, H * 0.34, 'נסו פעולה אחרת', '#e11d48');
        if (this.callbacks.onScoreDelta) this.callbacks.onScoreDelta(0, false, pkt.errHe);
      }

      return {
        isCorrect,
        feedbackHe: isCorrect ? pkt.okHe : pkt.errHe,
        score: this.score,
        solvedCount: this.solvedCount,
        totalPackets: this.totalPackets,
        waveCompleted: this.waveCompleted
      };
    }

    drawRoundedRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    renderChapterBackdrop(ctx, W, H) {
      // Crisp white surface always
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);

      // Subtle engineering grid
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;
      for (let gx = 24; gx < W; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 24; gy < H; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Header HUD bar inside canvas
      this.drawRoundedRect(ctx, 14, 12, W - 28, 42, 12);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = '800 14px Heebo, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(this.waveConfig.titleHe, W - 28, 38);

      ctx.fillStyle = '#4f46e5';
      ctx.font = '800 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`XP: ${this.score}  |  ${this.solvedCount}/${this.totalPackets}`, 28, 38);

      // Chapter-specific living OS architecture diagrams
      if (this.chapterNumber === 1) {
        // User Space vs Kernel Space boundary + TRAP Gate
        this.drawRoundedRect(ctx, 18, 68, W * 0.43, 180, 14);
        ctx.fillStyle = '#eef2ff';
        ctx.fill();
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#312e81';
        ctx.font = '800 13px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('מרחב המשתמש (User Mode = 1)', 18 + W * 0.215, 92);

        this.drawRoundedRect(ctx, W * 0.55, 68, W * 0.43 - 18, 180, 14);
        ctx.fillStyle = '#ecfdf5';
        ctx.fill();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#065f46';
        ctx.fillText('מרחב הגרעין (Kernel Mode = 0)', W * 0.55 + (W * 0.43 - 18) / 2, 92);

        // Animated TRAP Gate bridge
        const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
        this.drawRoundedRect(ctx, W * 0.455, 118, W * 0.088, 72, 10);
        ctx.fillStyle = `rgba(245, 158, 11, ${0.18 + pulse * 0.16})`;
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#92400e';
        ctx.font = '800 12px "JetBrains Mono", monospace';
        ctx.fillText('TRAP', W * 0.499, 158);
      } else if (this.chapterNumber === 2) {
        // CPU Core + Live Gantt Timeline
        this.drawRoundedRect(ctx, 20, 68, W - 40, 110, 14);
        ctx.fillStyle = '#f8fafc';
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.stroke();
        ctx.fillStyle = '#1e293b';
        ctx.font = '800 13px Heebo, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('ליבת מעבד פעילה וציר תזמון Gantt חי:', W - 36, 92);

        // Draw live Gantt blocks
        const startX = 36;
        const barW = Math.min(120, (W - 72) / Math.max(4, this.totalPackets));
        for (let i = 0; i < this.totalPackets; i++) {
          const bx = startX + i * (barW + 8);
          this.drawRoundedRect(ctx, bx, 106, barW, 48, 10);
          if (this.ganttBlocks[i]) {
            ctx.fillStyle = this.ganttBlocks[i].color;
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '800 13px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText(this.ganttBlocks[i].label + ' ✓', bx + barW / 2, 135);
          } else {
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.strokeStyle = '#cbd5e1';
            ctx.stroke();
            ctx.fillStyle = '#94a3b8';
            ctx.font = '700 11px Heebo, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`חריץ ${i + 1}`, bx + barW / 2, 135);
          }
        }
      } else if (this.chapterNumber === 3) {
        // MMU TLB + WSClock Animated Ring
        const cx = W * 0.24;
        const cy = 156;
        const rad = 64;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fillStyle = '#f8fafc';
        ctx.fill();
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 3;
        ctx.stroke();

        // 6 Frames around the WSClock ring
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI * 2 * k) / 6 - Math.PI / 2;
          const fx = cx + Math.cos(ang) * (rad - 18);
          const fy = cy + Math.sin(ang) * (rad - 18);
          ctx.beginPath();
          ctx.arc(fx, fy, 13, 0, Math.PI * 2);
          ctx.fillStyle = k % 2 === 0 ? '#dbeafe' : '#fef3c7';
          ctx.fill();
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`F${k}`, fx, fy + 3);
        }

        // Rotating Clock Hand
        const handAng = this.clockAngle - Math.PI / 2 + Math.sin(this.time * 2) * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(handAng) * (rad - 26), cy + Math.sin(handAng) * (rad - 26));
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 3;
        ctx.stroke();

        // TLB Box on the right
        this.drawRoundedRect(ctx, W * 0.48, 86, W * 0.48, 134, 14);
        ctx.fillStyle = '#f0f9ff';
        ctx.fill();
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#0c4a6e';
        ctx.font = '800 13px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('יחידת MMU ומטמון TLB מהיר', W * 0.72, 112);
      } else if (this.chapterNumber === 4) {
        // Inode Structure Diagram
        const boxes = [
          { x: 24, w: W * 0.27, title: 'FDT / SFT', sub: 'מתארים ו-Offset', bg: '#eef2ff', br: '#4f46e5' },
          { x: W * 0.36, w: W * 0.28, title: 'Inode #912', sub: '12 ישירים + עקיפים', bg: '#fef3c7', br: '#d97706' },
          { x: W * 0.70, w: W * 0.27, title: 'בלוקי דיסק', sub: '4KB Data Blocks', bg: '#ecfdf5', br: '#10b981' }
        ];
        boxes.forEach((b, idx) => {
          this.drawRoundedRect(ctx, b.x, 82, b.w, 118, 12);
          ctx.fillStyle = b.bg;
          ctx.fill();
          ctx.strokeStyle = b.br;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 13px Heebo, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(b.title, b.x + b.w / 2, 116);
          ctx.fillStyle = '#475569';
          ctx.font = '700 11px Heebo, sans-serif';
          ctx.fillText(b.sub, b.x + b.w / 2, 142);
          if (idx < 2) {
            ctx.beginPath();
            ctx.moveTo(b.x + b.w + 4, 140);
            ctx.lineTo(boxes[idx + 1].x - 4, 140);
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2.5;
            ctx.stroke();
          }
        });
      } else {
        // Chapter 5: Cylinder Track & Animated Disk Arm + RAID 5 Stripes
        this.drawRoundedRect(ctx, 20, 74, W - 40, 122, 14);
        ctx.fillStyle = '#f8fafc';
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Track rail 0..199
        const railY = 126;
        ctx.beginPath();
        ctx.moveTo(46, railY);
        ctx.lineTo(W - 46, railY);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Disk head triangle smoothly interpolating to diskHeadPos
        const headX = 46 + (this.diskHeadPos / 200) * (W - 92);
        ctx.beginPath();
        ctx.arc(headX, railY, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#4f46e5';
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(this.diskHeadPos), headX, railY + 3.5);

        ctx.fillStyle = '#1e293b';
        ctx.font = '800 12.5px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('מסלול זרוע הדיסק (צילינדרים 0–199) ובקר DMA / RAID 5', W / 2, 98);
      }
    }

    renderActivePacket(ctx, W, H) {
      const pkt = this.getCurrentPacket();
      if (!pkt || this.waveCompleted) {
        this.drawRoundedRect(ctx, W * 0.18, H * 0.56, W * 0.64, 78, 16);
        ctx.fillStyle = '#ecfdf5';
        ctx.fill();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#065f46';
        ctx.font = '900 18px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('כל הכבוד! השלמתם את הגל במלואו ✓', W / 2, H * 0.56 + 46);
        return;
      }

      // Smooth spring entrance
      this.packetProgress = Math.min(1, this.packetProgress + 0.055);
      const bob = Math.sin(this.time * 4.5) * 3.5;
      const cardW = Math.min(440, W - 48);
      const cardH = 82;
      const cardX = (W - cardW) / 2;
      const cardY = H * 0.54 + (1 - this.packetProgress) * 28 + bob;

      // Drop shadow
      ctx.save();
      ctx.shadowColor = 'rgba(79, 70, 229, 0.18)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      this.drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 16);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#4f46e5';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = '900 16px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pkt.label, W / 2, cardY + 34);

      ctx.fillStyle = '#475569';
      ctx.font = '700 13px Heebo, sans-serif';
      ctx.fillText(pkt.sub, W / 2, cardY + 60);

      // Status feedback banner at bottom of canvas
      this.drawRoundedRect(ctx, 18, H - 52, W - 36, 38, 10);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = this.lastStatusColor;
      ctx.font = '800 12.5px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.lastStatusText, W / 2, H - 28);
    }

    renderEffects(ctx) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.life -= 0.032;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const f = this.floatingTexts[i];
        f.y -= 1.1;
        f.life -= 0.022;
        if (f.life <= 0) {
          this.floatingTexts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, f.life);
        ctx.fillStyle = f.color;
        ctx.font = '900 16px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;
    }

    loop() {
      if (this.destroyed) return;
      this.time += 0.016;
      const W = this.canvas.width;
      const H = this.canvas.height;
      this.renderChapterBackdrop(this.ctx, W, H);
      this.renderActivePacket(this.ctx, W, H);
      this.renderEffects(this.ctx);
      requestTrackedFrame(this.loop);
    }

    destroy() {
      this.destroyed = true;
      try {
        this.canvas.removeEventListener('pointerdown', this.onPointerDown);
      } catch (_) {}
    }
  }

  function mountFinaleGame(canvasEl, chapterNumber, waveNumber = 1, callbacks = {}) {
    cleanupActiveResources();
    if (!canvasEl) return null;
    activeFinaleInstance = new FinaleCanvasEngineV7(canvasEl, chapterNumber, waveNumber, callbacks);
    return activeFinaleInstance;
  }

  function executeAcademicAction(actionIndex) {
    if (!activeFinaleInstance) return null;
    return activeFinaleInstance.executeAction(Number(actionIndex) || 0);
  }

  // ============================================================================
  // 9. INTERACTIVE SUBCHAPTER MINI-GAME RUNNER (MOUNTS ANY OF THE 15 MINI-GAMES)
  // ============================================================================
  function mountMiniGame(containerEl, miniGameId, callbacks = {}) {
    if (!containerEl) return null;
    const mg = MINI_GAMES_V7.find((m) => m.id === miniGameId || m.subchapterId === miniGameId) || MINI_GAMES_V7[0];
    let solved = false;

    if (mg.mechanic === 'sort_two_buckets') {
      const placements = {};
      const render = () => {
        const itemsHtml = mg.items.map((it) => {
          const picked = placements[it.id];
          return `
            <div style="background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 12px;margin-bottom:8px;">
              <div style="font-weight:800;font-size:13.5px;color:#0f172a;margin-bottom:6px;">${ensureBidiHtml(it.textHe)}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                ${mg.buckets.map((b) => `
                  <button type="button" data-mg-item="${it.id}" data-mg-bucket="${b.id}" style="padding:8px;border-radius:10px;border:2px solid ${picked === b.id ? '#4f46e5' : '#cbd5e1'};background:${picked === b.id ? '#4f46e5' : '#f8fafc'};color:${picked === b.id ? '#ffffff' : '#1e293b'};font-weight:800;font-size:12px;cursor:pointer;">
                    ${ensureBidiHtml(b.labelHe)}
                  </button>
                `).join('')}
              </div>
            </div>
          `;
        }).join('');

        containerEl.innerHTML = `
          <div>${itemsHtml}</div>
          <button type="button" data-mg-check="true" style="width:100%;padding:12px;border-radius:14px;border:none;border-bottom:4px solid #3730a3;background:#4f46e5;color:#ffffff;font-weight:900;font-size:14px;cursor:pointer;margin-top:6px;">
            בדקו את המיון
          </button>
          <div data-mg-fb="true" style="margin-top:8px;"></div>
        `;

        containerEl.querySelectorAll('[data-mg-item]').forEach((btn) => {
          btn.addEventListener('click', () => {
            soundStudio.play('tap');
            placements[btn.getAttribute('data-mg-item')] = btn.getAttribute('data-mg-bucket');
            render();
          });
        });

        containerEl.querySelector('[data-mg-check]')?.addEventListener('click', () => {
          const fbEl = containerEl.querySelector('[data-mg-fb]');
          const allCorrect = mg.items.every((it) => placements[it.id] === it.correct);
          if (allCorrect) {
            solved = true;
            soundStudio.play('waveClear');
            fbEl.innerHTML = `<div style="background:#ecfdf5;border:2px solid #10b981;color:#065f46;padding:10px 12px;border-radius:12px;font-weight:800;font-size:13px;">מצוין! מיינתם את כל הפריטים בדיוק מלא (+60 XP).</div>`;
            if (callbacks.onComplete) callbacks.onComplete({ miniGameId: mg.id, xp: 60 });
          } else {
            soundStudio.play('wrong');
            const firstWrong = mg.items.find((it) => placements[it.id] !== it.correct);
            fbEl.innerHTML = `<div style="background:#fff1f2;border:2px solid #f43f5e;color:#881337;padding:10px 12px;border-radius:12px;font-weight:700;font-size:13px;">עוד רגע שם — רמז עבור "${ensureBidiHtml(firstWrong.textHe)}": ${ensureBidiHtml(firstWrong.hintHe)}</div>`;
          }
        });
      };
      render();
    } else if (mg.mechanic === 'sequence_builder') {
      const shuffled = [...mg.steps].sort((a, b) => (a.id < b.id ? 1 : -1));
      let pickedIds = [];
      const render = () => {
        const pickedHtml = pickedIds.map((id, i) => {
          const st = mg.steps.find((s) => s.id === id);
          return `<div style="background:#ecfdf5;border:1.5px solid #10b981;color:#065f46;border-radius:10px;padding:8px 10px;font-weight:800;font-size:12.5px;margin-bottom:6px;">${ensureBidiHtml(st.labelHe)}</div>`;
        }).join('');

        const remaining = shuffled.filter((s) => !pickedIds.includes(s.id));
        const remHtml = remaining.map((st) => `
          <button type="button" data-seq-id="${st.id}" style="width:100%;text-align:right;background:#ffffff;border:2px solid #cbd5e1;border-bottom:4px solid #94a3b8;color:#0f172a;border-radius:12px;padding:10px 12px;font-weight:800;font-size:13px;cursor:pointer;margin-bottom:7px;">
            ${ensureBidiHtml(st.labelHe.replace(/^\d+\.\s*/, ''))}
          </button>
        `).join('');

        containerEl.innerHTML = `
          <div style="margin-bottom:8px;">${pickedHtml}</div>
          <div>${remHtml}</div>
          <div data-mg-fb="true" style="margin-top:6px;"></div>
        `;

        containerEl.querySelectorAll('[data-seq-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-seq-id');
            const expectedStep = mg.steps[pickedIds.length];
            const fbEl = containerEl.querySelector('[data-mg-fb]');
            if (expectedStep && expectedStep.id === id) {
              soundStudio.play('correct');
              pickedIds.push(id);
              render();
              if (pickedIds.length === mg.steps.length) {
                solved = true;
                soundStudio.play('waveClear');
                const doneFb = containerEl.querySelector('[data-mg-fb]');
                if (doneFb) doneFb.innerHTML = `<div style="background:#ecfdf5;border:2px solid #10b981;color:#065f46;padding:10px 12px;border-radius:12px;font-weight:800;font-size:13px;">שרשרת מושלמת! הרכבתם את כל השלבים בסדר הנכון (+60 XP).</div>`;
                if (callbacks.onComplete) callbacks.onComplete({ miniGameId: mg.id, xp: 60 });
              }
            } else {
              soundStudio.play('wrong');
              if (fbEl) fbEl.innerHTML = `<div style="background:#fff1f2;border:2px solid #f43f5e;color:#881337;padding:9px 12px;border-radius:12px;font-weight:700;font-size:12.5px;">זה לא השלב הבא בסדר הכרונולוגי — נסו לבחור את הפעולה שמגיעה מיד לפניו.</div>`;
            }
          });
        });
      };
      render();
    } else {
      // decision_cards
      let roundIdx = 0;
      let feedback = null;
      const render = () => {
        const rd = mg.rounds[roundIdx];
        if (!rd) {
          solved = true;
          containerEl.innerHTML = `<div style="background:#ecfdf5;border:2px solid #10b981;color:#065f46;padding:14px;border-radius:14px;font-weight:900;font-size:14px;text-align:center;">הושלם בהצלחה! פתרתם את כל התרחישים (+60 XP).</div>`;
          if (callbacks.onComplete) callbacks.onComplete({ miniGameId: mg.id, xp: 60 });
          return;
        }
        containerEl.innerHTML = `
          <div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:12px;margin-bottom:10px;">
            <div style="font-size:11.5px;font-weight:800;color:#4f46e5;margin-bottom:4px;">תרחיש ${roundIdx + 1} מתוך ${mg.rounds.length}</div>
            <div style="font-size:14px;font-weight:900;color:#0f172a;line-height:1.55;">${ensureBidiHtml(rd.scenarioHe)}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${rd.choices.map((ch, idx) => `
              <button type="button" data-dec-idx="${idx}" style="width:100%;text-align:right;background:#ffffff;border:2px solid #cbd5e1;border-bottom:4px solid #94a3b8;color:#0f172a;border-radius:12px;padding:11px 13px;font-weight:800;font-size:13px;cursor:pointer;">
                ${ensureBidiHtml(ch.labelHe)}
              </button>
            `).join('')}
          </div>
          ${feedback ? `
            <div style="margin-top:10px;padding:10px 12px;border-radius:12px;border:2px solid ${feedback.ok ? '#10b981' : '#f43f5e'};background:${feedback.ok ? '#ecfdf5' : '#fff1f2'};color:${feedback.ok ? '#065f46' : '#881337'};font-weight:800;font-size:12.5px;">
              <div>${ensureBidiHtml(feedback.text)}</div>
              ${feedback.ok ? `<button type="button" data-dec-next="true" style="margin-top:8px;padding:8px 16px;border-radius:10px;border:none;background:#10b981;color:#ffffff;font-weight:900;font-size:12.5px;cursor:pointer;">לתרחיש הבא ←</button>` : ''}
            </div>
          ` : ''}
        `;

        containerEl.querySelectorAll('[data-dec-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const ch = rd.choices[Number(btn.getAttribute('data-dec-idx'))];
            if (!ch) return;
            soundStudio.play(ch.isCorrect ? 'correct' : 'wrong');
            feedback = { ok: ch.isCorrect, text: ch.fbHe };
            render();
          });
        });

        containerEl.querySelector('[data-dec-next]')?.addEventListener('click', () => {
          soundStudio.play('tap');
          roundIdx += 1;
          feedback = null;
          render();
        });
      };
      render();
    }

    activeMiniGameCleanup = () => {
      containerEl.innerHTML = '';
    };
    return { miniGame: mg, isSolved: () => solved };
  }

  // ============================================================================
  // 10. PUBLIC EXPORT (WAVE 7 CONTRACT + BACKWARD COMPATIBILITY)
  // ============================================================================
  const IntegratedLearningGamesCh1to5V7 = {
    version: '7.0.0-wave7-bottom-up-integrated',
    agentId: 'Agent 08 — Integrated Learning Games & Chapter Finales (Chapters 1 to 5)',
    chapterOrder: 'bottom_to_top',
    castProfiles: CAST_PROFILES_V7,
    finalesByChapter: FINALES_CONFIG_V7,
    miniGames: MINI_GAMES_V7,
    soundStudio,
    ensureBidiHtml,
    getCharacterSvg,
    renderXrayFeedbackSvg,
    getFinaleConfig(chNum) {
      return FINALES_CONFIG_V7[Number(chNum)] || FINALES_CONFIG_V7[1];
    },
    getMiniGameBySubchapter(subId) {
      return MINI_GAMES_V7.find((m) => m.subchapterId === String(subId) || m.id === String(subId)) || null;
    },
    mountFinaleGame,
    executeAcademicAction,
    mountMiniGame,
    cleanupActiveResources,
    getResourceDiagnostics
  };

  OpenU.IntegratedLearningGamesCh1to5V7 = IntegratedLearningGamesCh1to5V7;
  // Backward-compatible alias for Wave 6 master hooks if invoked
  OpenU.TouchGamesCh1to5V6 = {
    mountTouchArcadeEngine: mountFinaleGame,
    executeOneThumbAction: (_, idx) => executeAcademicAction(idx),
    cleanupActiveResources,
    getResourceDiagnostics
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = IntegratedLearningGamesCh1to5V7;
  }
})(typeof window !== 'undefined' ? window : globalThis);
