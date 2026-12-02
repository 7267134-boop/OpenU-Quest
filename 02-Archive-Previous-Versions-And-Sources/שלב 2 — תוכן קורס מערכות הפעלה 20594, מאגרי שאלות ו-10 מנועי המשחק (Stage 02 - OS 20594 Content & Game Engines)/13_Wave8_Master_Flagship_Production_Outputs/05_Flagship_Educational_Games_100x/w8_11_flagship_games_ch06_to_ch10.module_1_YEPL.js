/**
 * OpenU Quest — Wave 8 Flagship Master Production
 * Agent 11: Flagship Educational Games Upgraded 100x — Chapters 6 to 10 (G06–G10)
 * File: w8_11_flagship_games_ch06_to_ch10.module.js
 * Namespace: window.OpenU.Wave8.FlagshipGamesCh6to10
 *
 * Wave 8 Contract:
 * - version: "8.0.0", agentId: "agent_11_flagship_games_ch06_to_ch10"
 * - Exports: init(appContext), mount(containerEl, params), cleanup(), getCatalog(),
 *   getDailyChallenge(), setMuted(bool), getDiagnostics()
 * - Communicates strictly via window.OpenU.EventBus (game:completed, xp:gained,
 *   question:answered, character:speak, db:sync)
 * - Zero dynamic code execution, Zero external CDN dependencies, Zero meta-labels
 * - 100% mobile-first one-finger touch controls (PointerEvents + internal thumb offset)
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const Wave8 = (OpenU.Wave8 = OpenU.Wave8 || {});

  // ---------------------------------------------------------------------------
  // 1. Safe EventBus Shim & OWASP-Safe HTML / BiDi Helpers
  // ---------------------------------------------------------------------------
  if (!OpenU.EventBus) {
    const listeners = new Map();
    OpenU.EventBus = {
      on(evt, fn) {
        if (!listeners.has(evt)) listeners.set(evt, new Set());
        listeners.get(evt).add(fn);
        return () => listeners.get(evt) && listeners.get(evt).delete(fn);
      },
      emit(evt, payload) {
        const set = listeners.get(evt);
        if (set) {
          set.forEach((fn) => {
            try { fn(payload); } catch (_) {}
          });
        }
      }
    };
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function ltr(text) {
    return '<span dir="ltr" style="unicode-bidi: isolate;" class="w8g-ltr">' + escHtml(text) + '</span>';
  }

  // ---------------------------------------------------------------------------
  // 2. Deterministic Resource Lifecycle Registry (Zero RAF / Interval / Audio Leaks)
  // ---------------------------------------------------------------------------
  class LifecycleManager {
    constructor() {
      this.rafs = new Set();
      this.intervals = new Set();
      this.timeouts = new Set();
      this.disposers = [];
    }
    raf(cb) {
      const id = global.requestAnimationFrame((ts) => {
        this.rafs.delete(id);
        cb(ts);
      });
      this.rafs.add(id);
      return id;
    }
    setInterval(cb, ms) {
      const id = global.setInterval(cb, ms);
      this.intervals.add(id);
      return id;
    }
    setTimeout(cb, ms) {
      const id = global.setTimeout(() => {
        this.timeouts.delete(id);
        cb();
      }, ms);
      this.timeouts.add(id);
      return id;
    }
    on(el, evt, fn, opts) {
      if (!el) return;
      el.addEventListener(evt, fn, opts);
      this.disposers.push(() => el.removeEventListener(evt, fn, opts));
    }
    cleanup() {
      this.rafs.forEach((id) => global.cancelAnimationFrame(id));
      this.rafs.clear();
      this.intervals.forEach((id) => global.clearInterval(id));
      this.intervals.clear();
      this.timeouts.forEach((id) => global.clearTimeout(id));
      this.timeouts.clear();
      this.disposers.forEach((fn) => {
        try { fn(); } catch (_) {}
      });
      this.disposers = [];
    }
    diagnostics() {
      return {
        activeRafs: this.rafs.size,
        activeIntervals: this.intervals.size,
        activeTimeouts: this.timeouts.size,
        activeListeners: this.disposers.length
      };
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Procedural Web Audio SFX Engine (Zero External Audio Files, Lazy Init)
  // ---------------------------------------------------------------------------
  class ProceduralArcadeAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }
    _ensureCtx() {
      if (this.muted) return null;
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) {
        try { this.ctx = new AC(); } catch (_) { return null; }
      }
      if (this.ctx.state === 'suspended') {
        try { this.ctx.resume(); } catch (_) {}
      }
      return this.ctx;
    }
    setMuted(flag) {
      this.muted = Boolean(flag);
      if (this.muted && this.ctx && this.ctx.state === 'running') {
        try { this.ctx.suspend(); } catch (_) {}
      }
    }
    suspend() {
      if (this.ctx && this.ctx.state === 'running') {
        try { this.ctx.suspend(); } catch (_) {}
      }
    }
    play(kind, combo = 1) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const pitchBoost = Math.min(1.6, 1 + (combo - 1) * 0.08);
      if (kind === 'correct' || kind === 'snap') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25 * pitchBoost, now);
        osc.frequency.exponentialRampToValueAtTime(783.99 * pitchBoost, now + 0.11);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (kind === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.linearRampToValueAtTime(135, now + 0.18);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (kind === 'victory') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((f, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, now + idx * 0.08);
          g.gain.setValueAtTime(0.09, now + idx * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.22);
          o.connect(g);
          g.connect(ctx.destination);
          o.start(now + idx * 0.08);
          o.stop(now + idx * 0.08 + 0.24);
        });
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    }
  }

  const audioEngine = new ProceduralArcadeAudio();

  // ---------------------------------------------------------------------------
  // 4. Clean Character SVG Portraits (Maayan, Dino, Prof. Yossi)
  //    Automatically upgrades to NanoBananaCastStudio sprites if present!
  // ---------------------------------------------------------------------------
  const CHARACTER_SVGS = {
    maayan: `<svg viewBox="0 0 80 80" width="56" height="56" aria-label="מעיין">
      <circle cx="40" cy="40" r="38" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
      <path d="M16 40 C16 18 64 18 64 40 C64 26 54 16 40 16 C26 16 16 26 16 40 Z" fill="#78350F"/>
      <circle cx="40" cy="43" r="19" fill="#FDE68A"/>
      <rect x="23" y="24" width="14" height="8" rx="4" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
      <rect x="43" y="24" width="14" height="8" rx="4" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
      <line x1="37" y1="28" x2="43" y2="28" stroke="#0284C7" stroke-width="2"/>
      <circle cx="33" cy="42" r="2.8" fill="#1E293B"/>
      <circle cx="47" cy="42" r="2.8" fill="#1E293B"/>
      <path d="M32 51 Q40 58 48 51" fill="none" stroke="#B45309" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
    dino: `<svg viewBox="0 0 80 80" width="52" height="52" aria-label="דינו">
      <circle cx="40" cy="40" r="38" fill="#DCFCE7" stroke="#22C55E" stroke-width="3"/>
      <ellipse cx="40" cy="45" rx="20" ry="18" fill="#4ADE80"/>
      <circle cx="33" cy="39" r="3" fill="#0F172A"/>
      <circle cx="47" cy="39" r="3" fill="#0F172A"/>
      <path d="M31 50 Q40 56 49 50" fill="none" stroke="#14532D" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="34,20 40,12 46,20" fill="#16A34A"/>
    </svg>`,
    yossi: `<svg viewBox="0 0 80 80" width="52" height="52" aria-label="פרופ׳ יוסי">
      <circle cx="40" cy="40" r="38" fill="#EDE9FE" stroke="#7C3AED" stroke-width="3"/>
      <circle cx="40" cy="42" r="19" fill="#FED7AA"/>
      <path d="M22 34 Q40 16 58 34" fill="none" stroke="#64748B" stroke-width="7" stroke-linecap="round"/>
      <rect x="26" y="37" width="12" height="8" rx="3" fill="none" stroke="#1E293B" stroke-width="2.2"/>
      <rect x="42" y="37" width="12" height="8" rx="3" fill="none" stroke="#1E293B" stroke-width="2.2"/>
      <line x1="38" y1="41" x2="42" y2="41" stroke="#1E293B" stroke-width="2"/>
      <path d="M33 52 Q40 54 47 52" fill="none" stroke="#475569" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
  };

  function renderCharacterAvatar(charKey) {
    const cast = Wave8.NanoBananaCastStudio;
    if (cast && typeof cast.getPoseDataUri === 'function') {
      const uri = cast.getPoseDataUri(charKey, 'explain');
      if (uri) {
        return `<img src="${escHtml(uri)}" alt="${escHtml(charKey)}" class="w8g-avatar-img" />`;
      }
    }
    return CHARACTER_SVGS[charKey] || CHARACTER_SVGS.maayan;
  }

  // ---------------------------------------------------------------------------
  // 5. Complete Academic Game Catalog (G06–G10): Scenarios, Waves & Boss Questions
  // ---------------------------------------------------------------------------
  const GAMES_CATALOG = {
    G06: {
      gameId: 'G06',
      nodeId: '6.F',
      chapterNumber: 6,
      title: 'כספת הבנקאי ושובר מעגלי הקיפאון',
      subtitle: 'פרק 6 · קיפאון, גרף הקצאת משאבים ואלגוריתם הבנקאי',
      accent: '#D97706',
      lipColor: '#B45309',
      badge: '🏦 פרק 6',
      maayanIntro: 'היי, אני מעיין! כאן תהליכים מבקשים משאבים בקצב עולה. תבדוק איתי את וקטור הזמינות והדרישות, תאשר רק בקשות שמשאירות סדרה בטוחה, ותגזור מעגלים לפני שהמערכת קופאת!',
      controlsHint: 'בחר בכל תור אם לאשר בקשה, לדחות אותה, או לגזור קשת מעגלית כדי למנוע קיפאון.',
      actions: [
        { id: 'approve', label: '✅ אשר בקשה (מצב בטוח)', style: 'duo-btn-3d-green' },
        { id: 'deny', label: '🛡️ דחה והמתן (לא בטוח)', style: 'duo-btn-3d-blue' },
        { id: 'preempt', label: '✂️ גזור קשת מעגלית (שחרור קיפאון)', style: 'duo-btn-3d-gold' }
      ],
      rounds: [
        // Wave 1 (Tutorial)
        {
          wave: 1,
          tag: 'בקשה של P1: דרוש [1, 0, 1] · זמין: [2, 1, 1]',
          detail: 'לאחר ההקצאה יישאר זמין [1, 1, 0], שמספיק להשלמת P2 ואחריו P0 ו-P1.',
          visualState: { nodes: ['P0', 'P1', 'P2'], resources: ['R1', 'R2', 'R3'], avail: [2, 1, 1], req: [1, 0, 1], cycle: false, safeSeq: 'P2 → P0 → P1' },
          correctAction: 'approve',
          successFeedback: 'מעולה! קיימת סדרה בטוחה P2 → P0 → P1 ולכן ההקצאה בטוחה לחלוטין.',
          wrongFeedback: 'בדוק שוב: מאחר שמתקיים Need <= Work וקיימת סדרה בטוחה, מותר ורצוי לאשר את הבקשה!'
        },
        {
          wave: 1,
          tag: 'בקשה של P0: דרוש [2, 1, 0] · זמין: [2, 1, 0]',
          detail: 'אם נאשר, וקטור הזמין יהפוך ל-[0, 0, 0] ואף תהליך לא יוכל לסיים (Need > [0,0,0] לכולם).',
          visualState: { nodes: ['P0', 'P1', 'P2'], resources: ['R1', 'R2', 'R3'], avail: [2, 1, 0], req: [2, 1, 0], cycle: false, safeSeq: 'אין סדרה בטוחה!' },
          correctAction: 'deny',
          successFeedback: 'בול! זיהית מצב לא בטוח לפני שהקצית את המשאבים ודחית את הבקשה בזמן.',
          wrongFeedback: 'זהירות! אישור הבקשה היה מרוקן את Available ומכניס את המערכת למצב לא בטוח.'
        },
        // Wave 2 (Live Load)
        {
          wave: 2,
          tag: 'זוהה מעגל בגרף RAG: P1 → R2 → P2 → R1 → P1 (מופע יחיד!)',
          detail: 'כל ארבעת תנאי קופמן מתקיימים: מניעה הדדית, החזק-והמתן, אי-הפקעה והמתנה מעגלית.',
          visualState: { nodes: ['P1', 'P2'], resources: ['R1', 'R2'], avail: [0, 0], req: [1, 1], cycle: true, safeSeq: 'מעגל קיפאון פעיל!' },
          correctAction: 'preempt',
          successFeedback: 'חיתוך חד! בגרף משאבים בעלי מופע יחיד, מעגל הוא תנאי הכרחי ומספיק לקיפאון — הפקעת משאב שברה אותו!',
          wrongFeedback: 'כשיש מעגל פעיל במשאבים בעלי מופע יחיד, חייבים לשבור את המעגל בגזירת קשת (הפקעה)!'
        },
        {
          wave: 2,
          tag: 'בקשה של P2: דרוש [0, 2, 1] · זמין: [1, 3, 2]',
          detail: 'אחרי ההקצאה יישאר [1, 1, 1], שמאפשר לסיים את P0, להחזיר משאבים ולסיים את כל השאר.',
          visualState: { nodes: ['P0', 'P1', 'P2'], resources: ['R1', 'R2', 'R3'], avail: [1, 3, 2], req: [0, 2, 1], cycle: false, safeSeq: 'P0 → P2 → P1' },
          correctAction: 'approve',
          successFeedback: 'שליטה מושלמת באלגוריתם הבנקאי! הווקטור הנותר מאפשר סדרה בטוחה מלאה.',
          wrongFeedback: 'חשב שוב את השארית: [1,3,2] פחות [0,2,1] משאיר [1,1,1] שמספיק להשלמת P0.'
        },
        // Wave 3 (Boss Round)
        {
          wave: 3,
          tag: 'אתגר בוס: P3 מבקש [1, 2, 1] · זמין: [1, 2, 1] (P3 עדיין צריך עוד [1,0,0])',
          detail: 'אישור ישאיר [0, 0, 0] בעוד שלכל התהליכים נותר Need חיובי — סכנת קיפאון ודאית!',
          visualState: { nodes: ['P0', 'P1', 'P2', 'P3'], resources: ['R1', 'R2', 'R3'], avail: [1, 2, 1], req: [1, 2, 1], cycle: false, safeSeq: 'מצב לא בטוח — דחה!' },
          correctAction: 'deny',
          successFeedback: 'ניצחת את גל הבוס! עמדת בלחץ ושמרת על הכספת במצב בטוח.',
          wrongFeedback: 'שים לב: גם כש-Request <= Available, חובה לבדוק שנשארת סדרה בטוחה לאחר ההקצאה!'
        }
      ],
      bossQuestions: [
        {
          character: 'dino',
          difficulty: 'easy',
          promptHtml: 'שואל אתכם שאלה מהירה: מתי מעגל בגרף הקצאת משאבים (' + ltr('RAG') + ') הוא תנאי <strong>הכרחי ומספיק</strong> לקיום קיפאון (' + ltr('Deadlock') + ')?',
          options: [
            { id: 'a', text: 'כאשר לכל סוג משאב במערכת יש מופע יחיד בלבד', isCorrect: true, explanation: 'נכון מאוד! במופע יחיד לכל משאב, מעגל ב-RAG מבטיח קיפאון בוודאות.' },
            { id: 'b', text: 'רק כאשר יש לפחות 10 תהליכים פעילים במערכת', isCorrect: false, explanation: 'לא מדויק — קיפאון יכול להתרחש כבר בין 2 תהליכים בלבד.' },
            { id: 'c', text: 'בכל מקרה, גם אם לכל משאב יש 5 מופעים פנויים', isCorrect: false, explanation: 'בריבוי מופעים מעגל הוא תנאי הכרחי בלבד ולא תנאי מספיק.' },
            { id: 'd', text: 'רק כאשר מתזמן המעבד עובד בשיטת Round-Robin', isCorrect: false, explanation: 'קיום קיפאון אינו תלוי במדיניות Round-Robin.' }
          ]
        },
        {
          character: 'yossi',
          difficulty: 'hard',
          promptHtml: 'נבחן דיוק פורמלי: באלגוריתם הבנקאי (' + ltr("Banker's Algorithm") + '), האם מצב לא-בטוח (' + ltr('Unsafe State') + ') גורר בהכרח שהמערכת נמצאת כרגע בקיפאון?',
          options: [
            { id: 'a', text: 'כן, כל מצב לא-בטוח זהה מתמטית למצב קיפאון מיידי', isCorrect: false, explanation: 'טעות נפוצה במבחן! מצב קיפאון הוא תת-קבוצה ממש של המצבים הלא-בטוחים.' },
            { id: 'b', text: 'לא — במצב לא-בטוח המערכת עלולה להגיע לקיפאון אם התהליכים יבקשו את מלוא המקסימום שלהם, אך ייתכן שיסתיימו בלי קיפאון', isCorrect: true, explanation: 'מדויק לחלוטין! כל מצב קיפאון הוא לא-בטוח, אך לא כל מצב לא-בטוח מוביל בהכרח לקיפאון בפועל.' },
            { id: 'c', text: 'רק אם וקטור Allocation של כל התהליכים שווה לאפס', isCorrect: false, explanation: 'כאשר כל ההקצאות הן אפס, המצב תמיד בטוח.' },
            { id: 'd', text: 'אלגוריתם הבנקאי אינו בודק מצבים בטוחים אלא מזהה קיפאון רק בדיעבד', isCorrect: false, explanation: 'להפך — אלגוריתם הבנקאי הוא אלגוריתם מניעה דינמית (Deadlock Avoidance).' }
          ]
        }
      ]
    },

    G07: {
      gameId: 'G07',
      nodeId: '7.F',
      chapterNumber: 7,
      title: 'מפקד ההיפרווייזור ומרכז הענן',
      subtitle: 'פרק 7 · וירטואליזציה, VM Exit, דפדוף EPT ו-Ballooning',
      accent: '#0284C7',
      lipColor: '#0369A1',
      badge: '☁️ פרק 7',
      maayanIntro: 'היי, אני מעיין! המכונות הווירטואליות בענן עובדות במרץ. תיירט איתי פקודות רגישות ב-VM Exit, תאזן זיכרון עם בלון ה-Balloon Driver, ותאחד דפים זהים ב-KSM!',
      controlsHint: 'בחר את פעולת ההיפרווייזור הנכונה לכל אירוע שמופיע בענן החי.',
      actions: [
        { id: 'vmexit', label: '⚡ יירט ב-VM Exit + אמולציה', style: 'duo-btn-3d-blue' },
        { id: 'balloon', label: '🎈 נפח Balloon Driver (אזן זיכרון)', style: 'duo-btn-3d-gold' },
        { id: 'ksm', label: '🧬 אחד דפים זהים ב-KSM (COW)', style: 'duo-btn-3d-green' }
      ],
      rounds: [
        {
          wave: 1,
          tag: 'אורח VM-A מריץ פקודת CR3 / CLI רגישה במצב Non-Root',
          detail: 'מעבד Intel VT-x מזהה פקודה רגישה ומעביר שליטה אל ההיפרווייזור (Root Mode).',
          visualState: { vmA: 48, vmB: 44, eptActive: true, eventType: 'Sensitive Instruction (CLI)', balloonSize: 20, dupPages: 12 },
          correctAction: 'vmexit',
          successFeedback: 'יירוט מדויק! פקודה רגישה ב-Non-Root מפעילה VM Exit אוטומטי בחומרה ומטופלת בטוחה ב-VMM.',
          wrongFeedback: 'פקודה רגישה (כגון שינוי CR3 או CLI) דורשת יירוט ב-VM Exit ואמולציה על ידי ההיפרווייזור!'
        },
        {
          wave: 1,
          tag: 'עומס זיכרון: VM-B על 92% זיכרון, בעוד VM-A מנצלת רק 25%',
          detail: 'ההיפרווייזור צריך לקחת דפים פנויים מ-VM-A בצורה שקופה למערכת האורח ולהעבירם ל-VM-B.',
          visualState: { vmA: 25, vmB: 92, eptActive: true, eventType: 'Memory Imbalance', balloonSize: 75, dupPages: 10 },
          correctAction: 'balloon',
          successFeedback: 'מצוין! ניפוח ה-Balloon Driver בתוך VM-A משכנע את מערכת האורח להקצות לו דפים פנויים שמוחזרים למארח!',
          wrongFeedback: 'כדי להחזיר זיכרון מ-VM רדומה ל-VM עמוסה, מפעילים את דרייבר הבלון (Balloon Driver)!'
        },
        {
          wave: 2,
          tag: 'זוהו 1,400 דפי קוד זהים (Linux Kernel) בין VM-A ל-VM-B',
          detail: 'שתי המכונות מריצות אותה הפצת לינוקס ומחזיקות עותקים זהים של אותם דפים בזיכרון הפיזי.',
          visualState: { vmA: 64, vmB: 66, eptActive: true, eventType: '1,400 Identical Pages', balloonSize: 30, dupPages: 1400 },
          correctAction: 'ksm',
          successFeedback: 'חיסכון אדיר בזיכרון! מנגנון KSM מאחד דפים זהים למסגרת פיזית אחת מסוג Read-Only עם Copy-on-Write!',
          wrongFeedback: 'כאשר קיימים אלפי דפים זהים בין מכונות וירטואליות, מאחדים אותם בעזרת KSM (Kernel Samepage Merging)!'
        },
        {
          wave: 2,
          tag: 'אורח VM-B מנסה לגשת ישירות לפורט I/O פיזי (IN/OUT)',
          detail: 'אסור למכונה אורחת לגשת ישירות לחומרה הפיזית של שרת הענן ללא תיווך ה-Hypervisor.',
          visualState: { vmA: 55, vmB: 72, eptActive: true, eventType: 'Direct I/O Port Trap', balloonSize: 35, dupPages: 40 },
          correctAction: 'vmexit',
          successFeedback: 'חסימה מושלמת! פקודת I/O רגישה יורטה ב-VM Exit ותווכה דרך התקן וירטואלי מבודד.',
          wrongFeedback: 'ניסיון גישה ישירה לפורט I/O פיזי חייב להיעצר ב-VM Exit ואמולציה!'
        },
        {
          wave: 3,
          tag: 'אתגר בוס: זינוק עומס ב-VM-B (98% RAM) בזמן ש-VM-A מחזיקה 4GB פנויים',
          detail: 'לפני שמערכת המארח נכנסת ל-Swapping כפול איטי לדיסק, חלץ זיכרון מ-VM-A!',
          visualState: { vmA: 18, vmB: 98, eptActive: true, eventType: 'Critical RAM Pressure', balloonSize: 90, dupPages: 25 },
          correctAction: 'balloon',
          successFeedback: 'ניצחת את גל הבוס! מנעת Swapping כפול ואיזנת את אשכול הענן בזמן שיא.',
          wrongFeedback: 'הפתרון המדויק לעומס זיכרון בין מכונות וירטואליות הוא ניפוח ה-Balloon Driver!'
        }
      ],
      bossQuestions: [
        {
          character: 'dino',
          difficulty: 'easy',
          promptHtml: 'מה תפקידו של מנגנון ' + ltr('EPT (Extended Page Tables)') + ' בווירטואליזציית זיכרון בחומרה?',
          options: [
            { id: 'a', text: 'תרגום חומרתי דו-ממדי מכתובת פיזית של האורח (gPA) לכתובת פיזית של המארח (hPA) ללא Shadow Page Tables בתוכנה', isCorrect: true, explanation: 'נכון! EPT מאפשר ל-MMU לבצע את התרגום הדו-ממדי ישירות בחומרה ומצמצם VM Exits.' },
            { id: 'b', text: 'דחיסת קבצים בדיסק הקשיח של מערכת המארח', isCorrect: false, explanation: 'EPT עוסק בתרגום כתובות זיכרון ולא בדחיסת קבצים.' },
            { id: 'c', text: 'ביטול הצורך במערכת הפעלה אורחת (Guest OS)', isCorrect: false, explanation: 'ב-VM מלאה עדיין רצה מערכת הפעלה אורחת שלמה.' },
            { id: 'd', text: 'שיתוף אוגרי המעבד ללא החלפת הקשר', isCorrect: false, explanation: 'החלפת הקשר בין אורח למארח מנוהלת באמצעות VMCS.' }
          ]
        },
        {
          character: 'yossi',
          difficulty: 'hard',
          promptHtml: 'על פי משפט ' + ltr('Popek & Goldberg (1974)') + ', מהו התנאי ההכרחי והמספיק לכך שארכיטקטורת מעבד תהיה ניתנת לווירטואליזציה מלאה באמצעות ' + ltr('Trap-and-Emulate') + '?',
          options: [
            { id: 'a', text: 'קבוצת הפקודות הרגישות (Sensitive Instructions) חייבת להיות תת-קבוצה של הפקודות הפריווילגיות (Privileged Instructions)', isCorrect: true, explanation: 'מדויק! כך כל פקודה רגישה שתורץ במצב משתמש תגרום אוטומטית לפסיקה (Trap) אל ההיפרווייזור.' },
            { id: 'b', text: 'כל הפקודות האריתמטיות חייבות לגרום ל-VM Exit בכל הפעלה', isCorrect: false, explanation: 'פקודות אריתמטיות רגילות חייבות לרוץ ישירות על המעבד ללא Trap כדי לשמור על יעילות.' },
            { id: 'c', text: 'המעבד חייב להכיל לפחות 8 ליבות פיזיות וזיכרון מטמון L3', isCorrect: false, explanation: 'משפט Popek & Goldberg מתייחס לאוסף הפקודות (ISA) ולא למספר הליבות.' },
            { id: 'd', text: 'קבוצת הפקודות הפריווילגיות חייבת להיות ריקה לחלוטין', isCorrect: false, explanation: 'ללא פקודות פריווילגיות לא ניתן להפריד בין מצב משתמש למצב מערכת.' }
          ]
        }
      ]
    },

    G08: {
      gameId: 'G08',
      nodeId: '8.F',
      chapterNumber: 8,
      title: 'זירת 4 הליבות, קוהרנטיות MESI ותזמון כנופיה',
      subtitle: 'פרק 8 · מערכות מרובות מעבדים, MESI, מניעת False Sharing ותהליכונים',
      accent: '#7C3AED',
      lipColor: '#6D28D9',
      badge: '⚡ פרק 8',
      maayanIntro: 'היי, אני מעיין! ארבע ליבות המעבד שלנו משתפות זיכרון בקצב מסחרר. תעדכן איתי את מצבי ה-MESI, תעצור False Sharing עם Padding, ותשגר תהליכונים משתפי-פעולה יחד ב-Gang Scheduling!',
      controlsHint: 'בחר את פעולת הקוהרנטיות או התזמון הנכונה עבור 4 הליבות והתהליכונים.',
      actions: [
        { id: 'mesi_inv', label: '🔄 עדכן MESI (הפוך ל-M ובטל עותקים ל-I)', style: 'duo-btn-3d-purple' },
        { id: 'padding', label: '🧱 הוסף Padding (מנע False Sharing)', style: 'duo-btn-3d-gold' },
        { id: 'gang', label: '🤝 הפעל Gang Scheduling (שיבוץ תהליכונים יחד)', style: 'duo-btn-3d-green' }
      ],
      rounds: [
        {
          wave: 1,
          tag: 'ליבה 0 כותבת לשורת מטמון שמשותפת כרגע (Shared) גם בליבה 1 ובליבה 2',
          detail: 'כדי לשמור על קוהרנטיות מטמון, ליבה 0 משדרת Invalidate על האפיק לפני העדכון.',
          visualState: { cores: ['S→M', 'S→I', 'S→I', 'I'], busMsg: 'BusUpgr / Invalidate', falseSharing: false, gangThreads: 2 },
          correctAction: 'mesi_inv',
          successFeedback: 'מדויק! ליבה 0 עוברת למצב Modified (M) והעותקים בליבות 1 ו-2 עוברים מיד ל-Invalid (I)!',
          wrongFeedback: 'בעת כתיבה לשורה במצב Shared, פרוטוקול MESI משדר Invalidate כדי להעביר ליבות אחרות ל-I ואת הכותבת ל-M.'
        },
        {
          wave: 1,
          tag: 'ליבה 0 מעדכנת countA וליבה 1 מעדכנת countB — שני משתנים צמודים באותה שורת 64B!',
          detail: 'אף שהמשתנים שונים לוגית, שורת המטמון קופצת הלוך-ושוב בין הליבות (Cache Ping-Pong).',
          visualState: { cores: ['M↔I', 'I↔M', 'I', 'I'], busMsg: 'Cache Line Ping-Pong!', falseSharing: true, gangThreads: 2 },
          correctAction: 'padding',
          successFeedback: 'פתרון הנדסי מבריק! הוספת Padding של 64 בתים מפרידה את המשתנים לשתי שורות מטמון שונות ומחסלת False Sharing!',
          wrongFeedback: 'זהו מקרה קלאסי של False Sharing! הפתרון הוא הוספת Padding כדי להפריד לשורות מטמון שונות.'
        },
        {
          wave: 2,
          tag: '4 תהליכונים של אותו חישוב מקבילי ממתינים זה לזה על מחסום (Barrier) בכל אלפית שנייה',
          detail: 'אם הם ירוצו בזמנים שונים, תהליכון אחד יסתובב ב-Spin-Wait בזמן שחברו כלל לא רץ על ליבה!',
          visualState: { cores: ['T1', 'T2', 'T3', 'T4'], busMsg: 'Barrier Sync Burst', falseSharing: false, gangThreads: 4 },
          correctAction: 'gang',
          successFeedback: 'שיבוץ מנצח! תזמון כנופיה (Gang Scheduling) משבץ את כל 4 התהליכונים של אותה קבוצה לרוץ בו-זמנית!',
          wrongFeedback: 'כאשר תהליכונים מתקשרים בתדירות גבוהה מאוד, שיבוץ משותף ב-Gang Scheduling מונע המתנה מבוזבזת!'
        },
        {
          wave: 2,
          tag: 'ליבה 3 מבצעת כתיבה לשורת מטמון שהייתה במצב Exclusive (E) רק אצלה',
          detail: 'אין לאף ליבה אחרת עותק של השורה — מעבר שקט מ-E אל M בלי להעמיס על האפיק!',
          visualState: { cores: ['I', 'I', 'I', 'E→M'], busMsg: 'Silent Upgrade E → M', falseSharing: false, gangThreads: 1 },
          correctAction: 'mesi_inv',
          successFeedback: 'חשיבה חדה! זהו היתרון הגדול של מצב Exclusive ב-MESI — שדרוג מיידי ל-Modified ללא צורך בשידור אפיק!',
          wrongFeedback: 'שינוי מצב מ-E אל M הוא חלק ממעברי פרוטוקול הקוהרנטיות MESI.'
        },
        {
          wave: 3,
          tag: 'אתגר בוס: מערך מונים int counters[4] מואץ על 4 ליבות וקורס בביצועים!',
          detail: 'כל 4 איברי המערך (16 בתים סה״כ) יושבים על אותה שורת מטמון יחידה של 64 בתים!',
          visualState: { cores: ['M↔I', 'M↔I', 'M↔I', 'M↔I'], busMsg: '4-Way False Sharing Storm!', falseSharing: true, gangThreads: 4 },
          correctAction: 'padding',
          successFeedback: 'ניצחת את גל הבוס! יישור (Alignment) ו-Padding ל-64 בתים לכל מונה העיפו את הביצועים פי 4!',
          wrongFeedback: '4 איברי int צמודים תופסים רק 16 בתים — כולם על אותה שורת מטמון (False Sharing)! הוסף Padding.'
        }
      ],
      bossQuestions: [
        {
          character: 'dino',
          difficulty: 'easy',
          promptHtml: 'בפרוטוקול הקוהרנטיות ' + ltr('MESI') + ', מה ההבדל בין מצב ' + ltr('Exclusive (E)') + ' לבין מצב ' + ltr('Modified (M)') + '?',
          options: [
            { id: 'a', text: 'בשניהם השורה קיימת רק במטמון של ליבה אחת, אך ב-E היא נקייה (זהה ל-RAM) וב-M היא מלוכלכת (עודכנה וטרם נכתבה ל-RAM)', isCorrect: true, explanation: 'מצוין! ההבחנה בין E ל-M מאפשרת לדעת האם נדרש Write-Back בעת פינוי השורה.' },
            { id: 'b', text: 'מצב E אומר שהשורה משותפת לכל 4 הליבות יחד', isCorrect: false, explanation: 'שורה משותפת לכמה ליבות נמצאת במצב Shared (S).' },
            { id: 'c', text: 'מצב M אומר שהשורה לא תקפה ואסור לקרוא ממנה', isCorrect: false, explanation: 'שורה לא תקפה היא במצב Invalid (I).' },
            { id: 'd', text: 'אין הבדל בין E ל-M בשום מצב', isCorrect: false, explanation: 'מצב E מונע תעבורת אפיק מיותרת בכתיבה ראשונה לשורה פרטית.' }
          ]
        },
        {
          character: 'yossi',
          difficulty: 'hard',
          promptHtml: 'מדוע שימוש ב-' + ltr('Processor Affinity') + ' (זיקת מעבד) משפר משמעותית את ביצועי ' + ltr('תהליכונים') + ' במערכות מרובות ליבות?',
          options: [
            { id: 'a', text: 'הוא משאיר תהליכון על אותה ליבה שעליה רץ קודם ולכן מנצל מטמון חם (Warm Cache) ומונע החטאות מטמון קרות ונדידת שורות', isCorrect: true, explanation: 'מדויק! שימור התהליכון על אותה ליבה חוסך מילוי מחדש של מטמוני L1/L2 ושל ה-TLB.' },
            { id: 'b', text: 'הוא מכפיל את תדר השעון הפיזי של המעבד בחומרה', isCorrect: false, explanation: 'זיקת מעבד היא מדיניות תזמון בתוכנה ואינה משנה תדר שעון.' },
            { id: 'c', text: 'הוא מבטל את הצורך במנעולים ובסמפורים בקטע הקריטי', isCorrect: false, explanation: 'סנכרון בין תהליכונים נדרש תמיד ללא קשר ל-Processor Affinity.' },
            { id: 'd', text: 'הוא מכריח את כל התהליכונים לרוץ אך ורק על ליבה 0', isCorrect: false, explanation: 'המטרה היא פיזור מאוזן על כלל הליבות תוך העדפה להשאיר כל תהליכון על הליבה שכבר חימם.' }
          ]
        }
      ]
    },

    G09: {
      gameId: 'G09',
      nodeId: '9.F',
      chapterNumber: 9,
      title: 'מבצר אפס-אמון ושער ה-Capability',
      subtitle: 'פרק 9 · מטריצת הגנה, ACL מול Capabilities, עקרון POLA ו-SETUID',
      accent: '#DC2626',
      lipColor: '#B91C1C',
      badge: '🛡️ פרק 9',
      maayanIntro: 'היי, אני מעיין! המבצר שלנו מגן על כל הקבצים והתהליכים במערכת. תבדוק איתי מפתחות Capability ורשימות ACL, תאכוף את עקרון הסמכות המזערית (POLA), ותעצור מתקפות SETUID!',
      controlsHint: 'בחן כל בקשת גישה למבצר ובחר את פעולת ההגנה הנכונה.',
      actions: [
        { id: 'allow_cap', label: '🔑 אשר גישה (Capability / ACL תקין)', style: 'duo-btn-3d-green' },
        { id: 'strip_pola', label: '✂️ צמצם הרשאות לפי POLA (הסר עודף)', style: 'duo-btn-3d-gold' },
        { id: 'block_attack', label: '🚫 חסום מתקפה (SETUID / Confused Deputy)', style: 'duo-btn-3d-blue' }
      ],
      rounds: [
        {
          wave: 1,
          tag: 'תהליך בדומיין D2 מציג מפתח Capability חתום {Object: /data/report, Rights: R}',
          detail: 'הבקשה היא לקריאה (Read) בלבד והמפתח אומת בטבלת הקרנל ללא זיוף.',
          visualState: { domain: 'D2', target: '/data/report', reqRight: 'READ', capValid: true, attack: false, excessRights: false },
          correctAction: 'allow_cap',
          successFeedback: 'מעולה! מפתח ה-Capability מאמת הרשאת קריאה מדויקת בדומיין D2 — הגישה מאושרת.',
          wrongFeedback: 'כאשר המפתח תקין ותואם בדיוק לבקשת הקריאה, יש לאשר את הגישה!'
        },
        {
          wave: 1,
          tag: 'תוכנית מדפסת תמימה מבקשת הרשאות Root מלאות (R/W/X על כל הדיסק) רק כדי לקרוא תור הדפסה',
          detail: 'מתן הרשאות רחבות מדי מפר את עקרון הסמכות המזערית (Principle of Least Authority).',
          visualState: { domain: 'PrintSvc', target: '/var/spool', reqRight: 'ALL(*)', capValid: true, attack: false, excessRights: true },
          correctAction: 'strip_pola',
          successFeedback: 'אכיפת POLA מופתית! השארת רק הרשאת קריאה לתיקיית ההדפסה והקטנת את שטח התקיפה.',
          wrongFeedback: 'לפי עקרון POLA (Principle of Least Authority), חובה לצמצם הרשאות עודפות למינימום הנדרש!'
        },
        {
          wave: 2,
          tag: 'מתקפת Confused Deputy: משתמש רגיל מזין לתוכנית SETUID נתיב /etc/shadow כקובץ פלט!',
          detail: 'התוכנית רצה עם Effective UID=0 ומנוצלת לרעה כדי לדרוס קובץ סיסמאות מוגן.',
          visualState: { domain: 'SETUID(0)', target: '/etc/shadow', reqRight: 'WRITE', capValid: false, attack: true, excessRights: false },
          correctAction: 'block_attack',
          successFeedback: 'עצרת את המתקפה! מנעת ניצול של תוכנית SETUID כ-Confused Deputy נגד קובץ מערכת קריטי!',
          wrongFeedback: 'זוהי מתקפת Confused Deputy קלאסית על תוכנית SETUID — חובה לחסום מיד!'
        },
        {
          wave: 2,
          tag: 'בדיקת ACL על /home/yair/notes.txt: רשומת המשתמש yair מכילה R+W, הבקשה היא Write',
          detail: 'ברשימת בקרת הגישה (עמודת האובייקט במטריצה) קיימת הרשאה מפורשת למשתמש המבקש.',
          visualState: { domain: 'User:yair', target: 'notes.txt', reqRight: 'WRITE', capValid: true, attack: false, excessRights: false },
          correctAction: 'allow_cap',
          successFeedback: 'אישור נקי! רשומת ה-ACL מאמתת ש-yair רשאי לכתוב לקובץ.',
          wrongFeedback: 'המשתמש מופיע במפורש ב-ACL של הקובץ עם הרשאת Write — הגישה לגיטימית.'
        },
        {
          wave: 3,
          tag: 'אתגר בוס: תהליך זר מזריק קישור סמלי זדוני בזמן ריצת סקריפט SETUID (TOCTOU Race)',
          detail: 'תוקף החליף קובץ בין שלב בדיקת access() לשלב open() כדי להשיג הרשאות Root!',
          visualState: { domain: 'TOCTOU!', target: '/tmp/link→/etc', reqRight: 'ESCALATE', capValid: false, attack: true, excessRights: false },
          correctAction: 'block_attack',
          successFeedback: 'ניצחת את גל הבוס! זיהית וחסמת מתקפת TOCTOU על תוכנית SETUID לפני הסלמת ההרשאות!',
          wrongFeedback: 'החלפת קישור סמלי בין בדיקה לשימוש היא מתקפת TOCTOU — יש לחסום מיד!'
        }
      ],
      bossQuestions: [
        {
          character: 'dino',
          difficulty: 'easy',
          promptHtml: 'כיצד מחולקת מטריצת ההגנה (' + ltr('Protection Matrix') + ') כאשר שומרים אותה כ-' + ltr('ACL') + ' לעומת ' + ltr('Capability List') + '?',
          options: [
            { id: 'a', text: 'ACL שומר את מטריצת ההגנה לפי עמודות (לכל אובייקט רשימת מורשים), ואילו Capabilities שומרים לפי שורות (לכל דומיין רשימת מפתחות)', isCorrect: true, explanation: 'מדויק! ACL = לפי עמודה (אובייקט), Capability = לפי שורה (דומיין/נושא).' },
            { id: 'b', text: 'שניהם שומרים את המטריצה אך ורק לפי שורות', isCorrect: false, explanation: 'ACL מאוחסן ליד האובייקט (לפי עמודות המטריצה).' },
            { id: 'c', text: 'Capability List נשמר בתוך הקובץ עצמו ו-ACL נשמר בתוך ה-CPU', isCorrect: false, explanation: 'ההפך הוא הנכון: ה-ACL צמוד לאובייקט וה-Capabilities צמודים לדומיין.' },
            { id: 'd', text: 'אין קשר בין ACL לבין מטריצת ההגנה', isCorrect: false, explanation: 'שניהם ייצוגים דלילים שונים של אותה מטריצת הגנה.' }
          ]
        },
        {
          character: 'yossi',
          difficulty: 'hard',
          promptHtml: 'מדוע שימוש ב-' + ltr('Capabilities') + ' עמיד יותר באופן טבעי בפני בעיית ה-' + ltr('Confused Deputy') + ' מאשר שימוש ב-' + ltr('ACL') + ' בלבד?',
          options: [
            { id: 'a', text: 'משום ש-Capability מאגד יחד את זיהוי האובייקט ואת ההרשאה (Designation + Authority), כך שהשליח מפעיל רק את המפתח שהלקוח העביר לו ולא את מלוא סמכותו שלו', isCorrect: true, explanation: 'ניסוח מצוין ברמת בחינה! איחוד היעד וההרשאה מונע מהשליח להשתמש בטעות בהרשאות Ambient Authority של עצמו.' },
            { id: 'b', text: 'משום ש-Capabilities אינם מאפשרים הרשאות קריאה או כתיבה', isCorrect: false, explanation: 'Capabilities תומכים בכל סוגי ההרשאות (R/W/X).' },
            { id: 'c', text: 'משום ש-ACL אינו עובד במערכות קבצים היררכיות', isCorrect: false, explanation: 'ACL נפוץ מאוד במערכות קבצים כמו Linux ו-Windows.' },
            { id: 'd', text: 'משום ש-Capability מבטל את הפרדת מצב משתמש ומצב מערכת', isCorrect: false, explanation: 'הקרנל עדיין חייב להגן על טבלאות ה-Capabilities במצב מערכת.' }
          ]
        }
      ]
    },

    G10: {
      gameId: 'G10',
      nodeId: '10.F',
      chapterNumber: 10,
      title: 'קברניט xv6 ונמל המכולות Docker',
      subtitle: 'פרק 10 · ליבת xv6, מתזמן CFS ומכולות Linux/Docker — משחק הגמר האפי!',
      accent: '#059669',
      lipColor: '#047857',
      badge: '🏆 הגמר · פרק 10',
      maayanIntro: 'הגענו לפסגת הקורס! כאן משלבים את כל מה שלמדנו: תפעיל איתי את sys_fork ו-swtch בליבת xv6, תבחר את המשימה עם ה-vruntime הקטן ביותר ב-CFS, ותארוז מכולות Docker מבודדות!',
      controlsHint: 'נהל את ליבת xv6, את עץ ה-CFS ואת מכולות ה-Docker כדי לכבוש את הפסגה!',
      actions: [
        { id: 'xv6_swtch', label: '⚙️ הפעל xv6 swtch() / sys_fork()', style: 'duo-btn-3d-green' },
        { id: 'cfs_pick', label: '🌳 בחר מינימום vruntime ב-CFS', style: 'duo-btn-3d-blue' },
        { id: 'docker_pack', label: '🐳 בודד מכולה (Namespaces + cgroups)', style: 'duo-btn-3d-gold' }
      ],
      rounds: [
        {
          wave: 1,
          tag: 'ליבת xv6: התהליך הפעיל סיים קוונטום שעון ומוחלף אל המתזמן (scheduler)',
          detail: 'שומרים את אוגרי ה-Callee-Saved של התהליך במבנה struct context וקופצים להקשר של הליבה.',
          visualState: { stage: 'xv6 Kernel', procState: 'RUNNING → RUNNABLE', vruntimeMin: 12, containers: 1 },
          correctAction: 'xv6_swtch',
          successFeedback: 'החלפת הקשר חלקה ב-xv6! הפונקציה swtch() שמרה את אוגרי התהליך והעבירה שליטה למתזמן!',
          wrongFeedback: 'מעבר הקשר בין תהליך למתזמן בליבת xv6 מתבצע באמצעות swtch()!'
        },
        {
          wave: 1,
          tag: 'מתזמן Linux CFS: בעץ האדום-שחור ממתינות 3 משימות עם vruntime = 14, 42, 88',
          detail: 'המתזמן ההוגן בוחר תמיד את העלה השמאלי ביותר בעץ (הערך הנמוך ביותר של vruntime).',
          visualState: { stage: 'Linux CFS RB-Tree', procState: 'Leftmost = 14ms', vruntimeMin: 14, containers: 2 },
          correctAction: 'cfs_pick',
          successFeedback: 'מדויק! ב-CFS העלה השמאלי ביותר בעץ האדום-שחור (vruntime=14) נבחר בזמן O(1) דרך מצביע שמור!',
          wrongFeedback: 'מתזמן CFS בוחר תמיד את המשימה בעלת ה-vruntime הקטן ביותר כדי לשמור על הוגנות!'
        },
        {
          wave: 2,
          tag: 'נמל Docker: צריך להריץ שירות חדש עם עץ PID פרטי, מגבלת 512MB RAM ושכבות OverlayFS',
          detail: 'המכולה חולקת את אותו קרנל לינוקס של המארח ללא היפרווייזור כבד!',
          visualState: { stage: 'Docker Harbor', procState: 'PID NS + cgroups + OverlayFS', vruntimeMin: 20, containers: 3 },
          correctAction: 'docker_pack',
          successFeedback: 'אריזה מושלמת! Namespaces מבודדים ראייה, cgroups מגבילים משאבים, ו-OverlayFS מספק שכבת כתיבה מהירה!',
          wrongFeedback: 'לבידוד מכולת Docker עם הגבלת זיכרון ושכבות קבצים מפעילים Namespaces + cgroups + OverlayFS!'
        },
        {
          wave: 2,
          tag: 'ליבת xv6: תהליך אב קורא ל-fork() — יצירת תהליך בן חדש ושכפול מרחב הכתובות',
          detail: 'הפונקציה allocproc() מקצה רשומה חדשה בטבלת התהליכים ומחזירה 0 אצל הבן ו-PID אצל האב.',
          visualState: { stage: 'xv6 sys_fork()', procState: 'Parent→PID | Child→0', vruntimeMin: 25, containers: 3 },
          correctAction: 'xv6_swtch',
          successFeedback: 'בול! ב-xv6 הקריאה fork() משכפלת את מרחב הכתובות והקבצים הפתוחים ומסמנת את הבן כ-RUNNABLE.',
          wrongFeedback: 'יצירת תהליך בן בליבת xv6 מתבצעת דרך sys_fork()!'
        },
        {
          wave: 3,
          tag: 'אתגר הגמר של הקורס: מכולת ייצור רצה על לינוקס וצריכה גם בידוד רשת וגם תזמון הוגן',
          detail: 'השלב הראשון הוא נעילת המכולה ב-Network Namespace ומגבלת CPU ב-cgroups לפני ההרצה!',
          visualState: { stage: 'GRAND FINALE 20594', procState: 'Full Stack Isolation', vruntimeMin: 8, containers: 5 },
          correctAction: 'docker_pack',
          successFeedback: 'כבוד אדיר! סיימת את משחק הגמר של קורס 20594 וכבשת את פסגת מערכות ההפעלה!',
          wrongFeedback: 'כדי לבודד רשת ולהגביל משאבים למכולה לפני ההרצה, בחר בבידוד Docker (Namespaces + cgroups)!'
        }
      ],
      bossQuestions: [
        {
          character: 'dino',
          difficulty: 'easy',
          promptHtml: 'מה ההבדל העיקרי בין מכולת ' + ltr('Docker Container') + ' לבין מכונה וירטואלית (' + ltr('VM') + ')?',
          options: [
            { id: 'a', text: 'מכולת Docker חולקת את קרנל הלינוקס של המארח באמצעות Namespaces ו-cgroups, ואילו VM מריצה קרנל שלם משלה מעל Hypervisor', isCorrect: true, explanation: 'נכון מאוד! לכן מכולות עולות תוך מילי-שניות וצורכות הרבה פחות זיכרון מ-VM.' },
            { id: 'b', text: 'מכולת Docker דורשת מעבד פיזי נפרד לכל מכולה', isCorrect: false, explanation: 'מכולות הן תהליכים מבודדים הרצים על אותו מעבד ואותו קרנל.' },
            { id: 'c', text: 'ל-VM אין מערכת הפעלה אורחת ואילו ל-Docker יש', isCorrect: false, explanation: 'ההפך הוא הנכון.' },
            { id: 'd', text: 'Docker אינו יכול להשתמש במערכת קבצים שכבתית', isCorrect: false, explanation: 'Docker מבוסס על Union/OverlayFS לשכבות תמונה יעילות.' }
          ]
        },
        {
          character: 'yossi',
          difficulty: 'hard',
          promptHtml: 'במתזמן ' + ltr('Linux CFS (Completely Fair Scheduler)') + ', כיצד משפיע ערך ' + ltr('nice') + ' נמוך יותר (עדיפות גבוהה יותר) על קצב גדילת ה-' + ltr('vruntime') + ' של תהליכון?',
          options: [
            { id: 'a', text: 'משקל המשימה גדול יותר, ולכן ה-vruntime שלה גדל לאט יותר — מה שגורם לה להישאר קרובה יותר לשמאל העץ האדום-שחור ולקבל יותר זמן מעבד', isCorrect: true, explanation: 'מדויק לחלוטין! Δvruntime = Δexec × (weight_0 / weight_i), לכן משקל גבוה מאט את קצב צבירת ה-vruntime.' },
            { id: 'b', text: 'ה-vruntime גדל מהר יותר פי 10 כדי שתסיים מוקדם', isCorrect: false, explanation: 'אם ה-vruntime גדל מהר יותר, המשימה נדחקת לימין העץ ומקבלת פחות זמן מעבד.' },
            { id: 'c', text: 'מתזמן CFS מתעלם מערכי nice ומחלק זמן שווה תמיד', isCorrect: false, explanation: 'CFS מתרגם ערכי nice לטבלת משקלים מדויקת.' },
            { id: 'd', text: 'המשימה יוצאת מהעץ האדום-שחור ועוברת ל-FIFO קבוע', isCorrect: false, explanation: 'ערכי nice משמשים משימות רגילות בתוך מחלקת SCHED_NORMAL של CFS.' }
          ]
        }
      ]
    }
  };

  // ---------------------------------------------------------------------------
  // 6. CSS Design System Injector (Duolingo 3D Lip Buttons + #ffffff Canvas)
  // ---------------------------------------------------------------------------
  function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('w8-11-games-css')) return;
    const style = document.createElement('style');
    style.id = 'w8-11-games-css';
    style.textContent = `
      .w8g-root {
        direction: rtl;
        font-family: 'Heebo', 'Rubik', system-ui, -apple-system, sans-serif;
        color: #0F172A;
        max-width: 100%;
      }
      .w8g-ltr {
        direction: ltr;
        unicode-bidi: isolate;
        display: inline-block;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-weight: 700;
      }
      .w8g-card {
        background: #FFFFFF;
        border: 2px solid #E2E8F0;
        border-radius: 20px;
        padding: 14px;
        box-shadow: 0 4px 0 rgba(15, 23, 42, 0.06);
      }
      body.night-mode .w8g-card {
        background: #1E293B;
        border-color: #334155;
        color: #F8FAFC;
      }
      .w8g-canvas-stage,
      body.night-mode .w8g-canvas-stage {
        background-color: #ffffff !important;
        color: #0f172a !important;
        border: 2px solid #CBD5E1;
        border-radius: 16px;
        width: 100%;
        display: block;
        touch-action: none;
        cursor: pointer;
      }
      .w8g-avatar-img {
        width: 54px;
        height: 54px;
        border-radius: 999px;
        object-fit: cover;
        border: 2px solid #FFFFFF;
        box-shadow: 0 3px 8px rgba(15, 23, 42, 0.16);
      }
      .w8g-dialogue-bubble {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        background: #FFFBEB;
        border: 2px solid #FDE68A;
        border-radius: 16px;
        padding: 12px;
        color: #0F172A;
        animation: w8gPopIn 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      }
      .w8g-dialogue-bubble.dino {
        background: #F0FDF4;
        border-color: #86EFAC;
      }
      .w8g-dialogue-bubble.yossi {
        background: #F5F3FF;
        border-color: #C4B5FD;
      }
      @keyframes w8gPopIn {
        0% { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.92); }
        70% { opacity: 1; transform: translate3d(0, -3px, 0) scale(1.02); }
        100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
      }
      .duo-btn-3d {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 48px;
        padding: 10px 16px;
        border-radius: 15px;
        font-family: inherit;
        font-weight: 800;
        font-size: 14px;
        border: 2px solid transparent;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease;
        max-width: 100%;
      }
      .duo-btn-3d:active {
        transform: translateY(4px);
        box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
      }
      .duo-btn-3d-green {
        background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
        color: #FFFFFF;
        box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
      }
      .duo-btn-3d-blue {
        background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
        color: #FFFFFF;
        box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
      }
      .duo-btn-3d-gold {
        background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
        color: #0F172A;
        box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
      }
      .duo-btn-3d-purple {
        background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
        color: #FFFFFF;
        box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
      }
      .duo-btn-3d-option {
        background: #FFFFFF;
        color: #0F172A;
        border: 2px solid #CBD5E1;
        box-shadow: 0 4px 0 #CBD5E1;
        width: 100%;
        justify-content: flex-start;
        text-align: right;
      }
      .duo-btn-3d-option.correct {
        background: #D7FFB8;
        border-color: #58CC02;
        color: #14532D;
        box-shadow: 0 4px 0 #58CC02;
      }
      .duo-btn-3d-option.wrong {
        background: #FFDFE0;
        border-color: #FF4B4B;
        color: #991B1B;
        box-shadow: 0 4px 0 #FF4B4B;
      }
      .w8g-hud-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 10px;
      }
      .w8g-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        background: #F1F5F9;
        color: #0F172A;
      }
      .w8g-actions-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 8px;
        margin-top: 10px;
      }
      @media (min-width: 640px) {
        .w8g-actions-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
    `;
    document.head.appendChild(style);
  }

  // ---------------------------------------------------------------------------
  // 7. Game Renderer & Interactive Canvas Engine (G06–G10 with Particle Juice)
  // ---------------------------------------------------------------------------
  let activeLifecycle = new LifecycleManager();
  let appContextRef = null;

  function resolveGameKey(input) {
    const k = String(input || 'G06').trim().toUpperCase();
    if (GAMES_CATALOG[k]) return k;
    const nodeMap = { '6.F': 'G06', '7.F': 'G07', '8.F': 'G08', '9.F': 'G09', '10.F': 'G10', '6': 'G06', '7': 'G07', '8': 'G08', '9': 'G09', '10': 'G10' };
    return nodeMap[k] || 'G06';
  }

  function computeMedal(score, maxPossible) {
    const ratio = maxPossible > 0 ? score / maxPossible : 0;
    if (ratio >= 0.92) return { id: 'platinum', label: '🏅 מדליית פלטינה', color: '#0284C7' };
    if (ratio >= 0.75) return { id: 'gold', label: '🥇 מדליית זהב', color: '#D97706' };
    if (ratio >= 0.5) return { id: 'silver', label: '🥈 מדליית כסף', color: '#475569' };
    return { id: 'bronze', label: '🥉 מדליית ארד', color: '#B45309' };
  }

  function drawAnimatedGameCanvas(ctx, w, h, game, roundObj, timeSec, particles, flashAlpha, flashColor, dragToken) {
    // Crisp white canvas surface
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Subtle engineering grid
    ctx.strokeStyle = '#F1F5F9';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 36) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 36) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const vs = roundObj.visualState || {};
    const pulse = 0.5 + 0.5 * Math.sin(timeSec * 4.2);

    // Header badge on canvas
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(`WAVE ${roundObj.wave} · ${game.gameId} (Ch.${game.chapterNumber})`, 14, 22);

    if (game.gameId === 'G06') {
      // Banker's Safe Vault & RAG Cycle Visualizer
      const nodes = vs.nodes || ['P0', 'P1', 'P2'];
      const res = vs.resources || ['R1', 'R2'];
      nodes.forEach((n, idx) => {
        const nx = 95 + idx * 110;
        const ny = 68;
        ctx.beginPath();
        ctx.arc(nx, ny, 22 + (vs.cycle ? pulse * 3 : 0), 0, Math.PI * 2);
        ctx.fillStyle = vs.cycle ? '#FEE2E2' : '#FEF3C7';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = vs.cycle ? '#DC2626' : '#D97706';
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(n, nx, ny + 4);
      });
      res.forEach((r, idx) => {
        const rx = 125 + idx * 120;
        const ry = 148;
        ctx.fillStyle = '#E0F2FE';
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 2.5;
        ctx.fillRect(rx - 24, ry - 18, 48, 36);
        ctx.strokeRect(rx - 24, ry - 18, 48, 36);
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.fillText(r, rx, ry + 5);
        // Animated edge arrows
        ctx.beginPath();
        ctx.moveTo(rx, ry - 18);
        ctx.lineTo(95 + (idx % nodes.length) * 110, 90);
        ctx.strokeStyle = vs.cycle ? '#DC2626' : '#64748B';
        ctx.lineWidth = vs.cycle ? 3 : 2;
        ctx.stroke();
      });
      ctx.textAlign = 'start';
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`Available: [${(vs.avail || []).join(', ')}]   Request: [${(vs.req || []).join(', ')}]`, 14, h - 14);
    } else if (game.gameId === 'G07') {
      // Cloud Hypervisor, VM-A / VM-B RAM Bars & Balloon Pressure
      const drawVmBox = (x, label, pct, color) => {
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.fillRect(x, 42, 165, 92);
        ctx.strokeRect(x, 42, 165, 92);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(`${label} (RAM: ${pct}%)`, x + 12, 64);
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(x + 12, 76, 140, 18);
        ctx.fillStyle = pct > 85 ? '#EF4444' : color;
        ctx.fillRect(x + 12, 76, Math.round(1.4 * pct), 18);
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`EPT: gVA → gPA → hPA`, x + 12, 118);
      };
      drawVmBox(24, 'VM-A (Guest)', vs.vmA || 40, '#0284C7');
      drawVmBox(215, 'VM-B (Guest)', vs.vmB || 70, '#7C3AED');

      // Animated Balloon indicator on right
      const bRad = 18 + ((vs.balloonSize || 30) / 100) * 18 + pulse * 2;
      ctx.beginPath();
      ctx.arc(445, 86, bRad, 0, Math.PI * 2);
      ctx.fillStyle = '#FEF08A';
      ctx.fill();
      ctx.strokeStyle = '#CA8A04';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('Balloon', 445, 89);
      ctx.textAlign = 'start';
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`Hypervisor Event: ${vs.eventType || 'Active'} | Shared KSM Pages: ${vs.dupPages || 0}`, 14, h - 14);
    } else if (game.gameId === 'G08') {
      // 4-Core MESI Cache & Shared Bus Snoop Visualizer
      const cores = vs.cores || ['M', 'S', 'I', 'E'];
      cores.forEach((st, idx) => {
        const cx = 22 + idx * 124;
        ctx.fillStyle = vs.falseSharing ? '#FEE2E2' : '#F5F3FF';
        ctx.strokeStyle = vs.falseSharing ? '#DC2626' : '#7C3AED';
        ctx.lineWidth = 2.5;
        ctx.fillRect(cx, 44, 108, 72);
        ctx.strokeRect(cx, 44, 108, 72);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`Core ${idx}`, cx + 10, 64);
        ctx.fillStyle = '#5B21B6';
        ctx.font = 'bold 15px monospace';
        ctx.fillText(st, cx + 10, 96);
      });
      // Shared Bus animated pulse
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(22, 146);
      ctx.lineTo(w - 22, 146);
      ctx.stroke();
      const pulseX = 30 + ((timeSec * 140) % (w - 60));
      ctx.beginPath();
      ctx.arc(pulseX, 146, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`Bus Snoop: ${vs.busMsg || 'MESI Coherent'} | Cooperating Threads: ${vs.gangThreads || 2}`, 14, h - 12);
    } else if (game.gameId === 'G09') {
      // Zero-Trust Protection Matrix & Capability Gate
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.fillRect(24, 46, 145, 86);
      ctx.strokeRect(24, 46, 145, 86);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`Subject Domain`, 36, 70);
      ctx.fillStyle = vs.attack ? '#DC2626' : '#0284C7';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(vs.domain || 'D1', 36, 104);

      // Gate Shield in Center
      ctx.beginPath();
      ctx.arc(255, 88, 34 + pulse * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = vs.attack ? '#FEE2E2' : (vs.excessRights ? '#FEF3C7' : '#DCFCE7');
      ctx.fill();
      ctx.strokeStyle = vs.attack ? '#DC2626' : (vs.excessRights ? '#D97706' : '#16A34A');
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(vs.reqRight || 'CHECK', 255, 92);
      ctx.textAlign = 'start';

      // Target Object on Right
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2;
      ctx.fillRect(340, 46, 155, 86);
      ctx.strokeRect(340, 46, 155, 86);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('Protected Object', 352, 70);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(vs.target || '/etc/file', 352, 104);
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`Zero-Trust Gate: ${vs.attack ? 'ALERT: Privilege Escalation Attempt!' : 'Inspect ACL / Capability'}`, 14, h - 14);
    } else {
      // G10: xv6 Kernel, Linux CFS Tree & Docker Harbor Master
      const cards = [
        { x: 20, title: 'xv6 Kernel', sub: vs.procState || 'swtch()', color: '#059669', bg: '#ECFDF5' },
        { x: 185, title: 'CFS RB-Tree', sub: `min vruntime: ${vs.vruntimeMin || 12}`, color: '#0284C7', bg: '#F0F9FF' },
        { x: 350, title: 'Docker Harbor', sub: `Containers: ${vs.containers || 3}`, color: '#D97706', bg: '#FFFBEB' }
      ];
      cards.forEach((c) => {
        ctx.fillStyle = c.bg;
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 2.5;
        ctx.fillRect(c.x, 46, 150, 88);
        ctx.strokeRect(c.x, 46, 150, 88);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(c.title, c.x + 12, 72);
        ctx.fillStyle = c.color;
        ctx.font = 'bold 11px monospace';
        ctx.fillText(c.sub, c.x + 12, 106);
      });
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`Active Stage: ${vs.stage || 'Grand Finale'} · Touch or Tap Command Below`, 14, h - 14);
    }

    // Optional draggable interactive packet token (Thumb-Offset lift applied internally on pointermove)
    if (dragToken) {
      ctx.beginPath();
      ctx.arc(dragToken.x, dragToken.y, 16, 0, Math.PI * 2);
      ctx.fillStyle = dragToken.dragging ? '#FDE047' : '#E0E7FF';
      ctx.fill();
      ctx.strokeStyle = '#4338CA';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('REQ', dragToken.x, dragToken.y + 4);
      ctx.textAlign = 'start';
    }

    // Render Game Juice Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.life -= 0.025;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size * 0.7);
      ctx.globalAlpha = 1;
    }

    // Hit Flash Overlay
    if (flashAlpha > 0.01) {
      ctx.fillStyle = flashColor;
      ctx.globalAlpha = flashAlpha;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }
  }

  // ---------------------------------------------------------------------------
  // 8. Core Mount Function (Intro -> 3-Wave Arcade -> Dino/Yossi Boss -> Victory)
  // ---------------------------------------------------------------------------
  function mount(containerEl, params = {}) {
    if (!containerEl) return null;
    injectStyles();
    activeLifecycle.cleanup();

    const gameKey = resolveGameKey(params.gameId || params.nodeId || params.chapter || 'G06');
    const game = GAMES_CATALOG[gameKey];
    const isDailyMode = Boolean(params.dailyChallenge);
    const isEndlessMode = Boolean(params.endlessMode);

    const state = {
      phase: 'intro', // intro | playing | boss_questions | victory
      mode: isDailyMode ? 'daily' : (isEndlessMode ? 'endless' : 'campaign'),
      roundIdx: 0,
      score: 0,
      combo: 1,
      maxCombo: 1,
      correctCount: 0,
      lives: 3,
      bossQIdx: 0,
      particles: [],
      flashAlpha: 0,
      flashColor: '#22C55E',
      dragToken: { x: 468, y: 146, dragging: false }
    };

    const THUMB_LIFT_Y = -36; // Internal mobile thumb lift so finger never hides token

    function spawnParticles(cx, cy, color, count = 26) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.8 + Math.random() * 4.2;
        state.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.2,
          size: 4 + Math.random() * 4,
          color: i % 2 === 0 ? color : '#FFC800',
          life: 1.0
        });
      }
    }

    function renderIntro() {
      activeLifecycle.cleanup();
      containerEl.innerHTML = `
        <div class="w8g-root w8g-card">
          <div class="w8g-hud-bar">
            <span class="w8g-pill" style="background:#FEF3C7; color:#78350F;">${escHtml(game.badge)}</span>
            <span class="w8g-pill">🎮 3 גלים + שאלות חיזוק</span>
          </div>
          <h2 style="margin:4px 0 4px 0; font-size:19px; font-weight:900;">${escHtml(game.title)}</h2>
          <p style="margin:0 0 12px 0; font-size:13px; color:#475569;">${escHtml(game.subtitle)}</p>

          <div class="w8g-dialogue-bubble">
            <div style="flex-shrink:0;">${renderCharacterAvatar('maayan')}</div>
            <div>
              <div style="font-weight:900; font-size:14px; color:#B45309; margin-bottom:2px;">מעיין</div>
              <div style="font-size:13px; line-height:1.55;">${escHtml(game.maayanIntro)}</div>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:14px;">
            <button type="button" id="w8g-start-campaign" class="duo-btn-3d duo-btn-3d-green" style="flex:1;">
              🚀 התחל משימה (3 גלים)
            </button>
            <button type="button" id="w8g-start-daily" class="duo-btn-3d duo-btn-3d-gold">
              🏆 אתגר יומי תחרותי
            </button>
            <button type="button" id="w8g-start-endless" class="duo-btn-3d duo-btn-3d-purple">
              ♾️ מצב אינסופי לשיאים
            </button>
          </div>
        </div>
      `;

      OpenU.EventBus.emit('character:speak', { character: 'maayan', gameId: game.gameId, text: game.maayanIntro });

      activeLifecycle.on(containerEl.querySelector('#w8g-start-campaign'), 'click', () => {
        audioEngine.play('tap');
        state.mode = 'campaign';
        startPlaying();
      });
      activeLifecycle.on(containerEl.querySelector('#w8g-start-daily'), 'click', () => {
        audioEngine.play('tap');
        state.mode = 'daily';
        startPlaying();
      });
      activeLifecycle.on(containerEl.querySelector('#w8g-start-endless'), 'click', () => {
        audioEngine.play('tap');
        state.mode = 'endless';
        startPlaying();
      });
    }

    function startPlaying() {
      activeLifecycle.cleanup();
      state.phase = 'playing';
      state.roundIdx = 0;
      state.score = 0;
      state.combo = 1;
      state.maxCombo = 1;
      state.correctCount = 0;
      state.lives = 3;

      const modeBadge = state.mode === 'daily'
        ? '🏆 אתגר יומי תחרותי (בונוס ×1.5)'
        : state.mode === 'endless'
        ? '♾️ מצב אינסופי לשיאים'
        : '🎯 משימת פרק (3 גלים)';

      containerEl.innerHTML = `
        <div class="w8g-root w8g-card">
          <div class="w8g-hud-bar">
            <span class="w8g-pill" style="background:#E0F2FE; color:#0369A1;">${modeBadge}</span>
            <span class="w8g-pill">גל: <strong id="w8g-wave-num" dir="ltr">1 / 3</strong></span>
            <span class="w8g-pill">ניקוד: <strong id="w8g-score-val" dir="ltr">0</strong></span>
            <span class="w8g-pill">קומבו: <strong id="w8g-combo-val" dir="ltr">×1</strong></span>
            <span class="w8g-pill">❤️ <strong id="w8g-lives-val" dir="ltr">3</strong></span>
            <button type="button" id="w8g-maayan-hint-btn" class="duo-btn-3d duo-btn-3d-gold" style="min-height:34px; padding:4px 10px; font-size:12px;">💡 רמז ממעיין</button>
          </div>

          <div id="w8g-round-banner" style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; padding:10px; margin-bottom:10px; color:#0F172A;">
            <div id="w8g-round-tag" style="font-weight:900; font-size:14px;"></div>
            <div id="w8g-round-detail" style="font-size:12px; color:#334155; margin-top:2px;"></div>
          </div>

          <canvas id="w8g-arcade-canvas" width="520" height="196" class="w8g-canvas-stage"></canvas>

          <div id="w8g-feedback-strip" style="display:none; margin-top:10px; padding:10px; border-radius:12px; font-size:13px; font-weight:800;"></div>

          <div class="w8g-actions-grid" id="w8g-action-buttons">
            ${game.actions.map((act) => `
              <button type="button" data-action-id="${escHtml(act.id)}" class="w8g-act-btn duo-btn-3d ${escHtml(act.style)}">
                ${escHtml(act.label)}
              </button>
            `).join('')}
          </div>

          ${state.mode === 'endless' ? `
          <div style="margin-top:10px; text-align:left;">
            <button type="button" id="w8g-endless-finish" class="duo-btn-3d duo-btn-3d-gold" style="min-height:38px; padding:6px 14px; font-size:12px;">
              🏁 סיים ושמור שיא לליגה
            </button>
          </div>` : ''}
        </div>
      `;

      const canvasEl = containerEl.querySelector('#w8g-arcade-canvas');
      const ctx = canvasEl.getContext('2d');

      // Attach One-Finger Pointer Dragging on Canvas (internal thumb lift)
      activeLifecycle.on(canvasEl, 'pointerdown', (e) => {
        const rect = canvasEl.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvasEl.width / (rect.width || 1));
        const y = (e.clientY - rect.top) * (canvasEl.height / (rect.height || 1));
        if (Math.hypot(x - state.dragToken.x, y - state.dragToken.y) <= 28) {
          state.dragToken.dragging = true;
          if (canvasEl.setPointerCapture && e.pointerId !== undefined) {
            try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
          }
          if (global.navigator && global.navigator.vibrate) {
            try { global.navigator.vibrate(10); } catch (_) {}
          }
        }
      });
      activeLifecycle.on(canvasEl, 'pointermove', (e) => {
        if (!state.dragToken.dragging) return;
        const rect = canvasEl.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvasEl.width / (rect.width || 1));
        const y = (e.clientY - rect.top) * (canvasEl.height / (rect.height || 1)) + THUMB_LIFT_Y;
        state.dragToken.x = Math.max(20, Math.min(canvasEl.width - 20, x));
        state.dragToken.y = Math.max(28, Math.min(canvasEl.height - 24, y));
      });
      activeLifecycle.on(canvasEl, 'pointerup', () => {
        if (state.dragToken.dragging) {
          state.dragToken.dragging = false;
          spawnParticles(state.dragToken.x, state.dragToken.y, '#1CB0F6', 14);
          audioEngine.play('snap', state.combo);
        }
      });

      function updateRoundUI() {
        const r = game.rounds[state.roundIdx % game.rounds.length];
        containerEl.querySelector('#w8g-wave-num').textContent = state.mode === 'endless'
          ? `אינסופי #${state.roundIdx + 1}`
          : `${r.wave} / 3`;
        containerEl.querySelector('#w8g-score-val').textContent = String(state.score);
        containerEl.querySelector('#w8g-combo-val').textContent = `×${state.combo}`;
        containerEl.querySelector('#w8g-lives-val').textContent = String(state.lives);
        containerEl.querySelector('#w8g-round-tag').textContent = r.tag;
        containerEl.querySelector('#w8g-round-detail').textContent = r.detail;
      }

      updateRoundUI();

      // Action buttons handler
      containerEl.querySelectorAll('.w8g-act-btn').forEach((btn) => {
        activeLifecycle.on(btn, 'click', () => {
          const chosen = btn.getAttribute('data-action-id');
          const r = game.rounds[state.roundIdx % game.rounds.length];
          const fb = containerEl.querySelector('#w8g-feedback-strip');
          fb.style.display = 'block';

          if (chosen === r.correctAction) {
            const mult = state.mode === 'daily' ? 1.5 : 1;
            const gained = Math.round(100 * state.combo * mult);
            state.score += gained;
            state.correctCount += 1;
            state.combo += 1;
            state.maxCombo = Math.max(state.maxCombo, state.combo);
            state.flashAlpha = 0.22;
            state.flashColor = '#22C55E';
            spawnParticles(canvasEl.width / 2, canvasEl.height / 2, '#58CC02', 32);
            audioEngine.play('correct', state.combo);
            fb.style.background = '#D7FFB8';
            fb.style.color = '#14532D';
            fb.textContent = `✅ +${gained} נקודות! ${r.successFeedback}`;
          } else {
            state.combo = 1;
            state.lives = Math.max(1, state.lives - 1);
            state.flashAlpha = 0.25;
            state.flashColor = '#EF4444';
            spawnParticles(canvasEl.width / 2, canvasEl.height / 2, '#FF4B4B', 20);
            audioEngine.play('wrong');
            fb.style.background = '#FFDFE0';
            fb.style.color = '#991B1B';
            fb.textContent = `❌ ${r.wrongFeedback}`;
          }

          state.roundIdx += 1;
          updateRoundUI();

          if (state.mode !== 'endless' && state.roundIdx >= game.rounds.length) {
            activeLifecycle.setTimeout(() => renderBossQuestions(), 420);
          }
        });
      });


      const hintBtn = containerEl.querySelector('#w8g-maayan-hint-btn');
      if (hintBtn) {
        activeLifecycle.on(hintBtn, 'click', () => {
          const r = game.rounds[state.roundIdx % game.rounds.length];
          const fb = containerEl.querySelector('#w8g-feedback-strip');
          fb.style.display = 'block';
          fb.style.background = '#FEF3C7';
          fb.style.color = '#78350F';
          fb.textContent = `💡 מעיין לוחשת: ${r.detail}`;
          audioEngine.play('tap');
        });
      }

      const endBtn = containerEl.querySelector('#w8g-endless-finish');
      if (endBtn) {
        activeLifecycle.on(endBtn, 'click', () => renderVictory());
      }

      // Main Animation Loop
      let startTs = 0;
      function frameLoop(ts) {
        if (!startTs) startTs = ts;
        const timeSec = (ts - startTs) / 1000;
        state.flashAlpha *= 0.88;
        const currentRound = game.rounds[state.roundIdx % game.rounds.length];
        drawAnimatedGameCanvas(ctx, canvasEl.width, canvasEl.height, game, currentRound, timeSec, state.particles, state.flashAlpha, state.flashColor, state.dragToken);
        activeLifecycle.raf(frameLoop);
      }
      activeLifecycle.raf(frameLoop);
    }

    function renderBossQuestions() {
      activeLifecycle.cleanup();
      state.phase = 'boss_questions';
      const q = game.bossQuestions[state.bossQIdx];
      if (!q) {
        renderVictory();
        return;
      }
      const isDino = q.character === 'dino';
      const speakerName = isDino ? 'דינו' : 'פרופ׳ יוסי';

      containerEl.innerHTML = `
        <div class="w8g-root w8g-card">
          <div class="w8g-hud-bar">
            <span class="w8g-pill" style="background:#EDE9FE; color:#5B21B6;">🏆 שאלת בוס ${state.bossQIdx + 1} מתוך ${game.bossQuestions.length}</span>
            <span class="w8g-pill">ניקוד מצטבר: <strong dir="ltr">${state.score}</strong></span>
          </div>

          <div class="w8g-dialogue-bubble ${isDino ? 'dino' : 'yossi'}" style="margin-bottom:12px;">
            <div style="flex-shrink:0;">${renderCharacterAvatar(q.character)}</div>
            <div>
              <div style="font-weight:900; font-size:14px; color:${isDino ? '#15803D' : '#5B21B6'}; margin-bottom:3px;">${speakerName}</div>
              <div style="font-size:14px; line-height:1.55;">${q.promptHtml}</div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;" id="w8g-boss-options">
            ${q.options.map((opt) => `
              <button type="button" data-opt-id="${escHtml(opt.id)}" class="w8g-boss-opt duo-btn-3d duo-btn-3d-option">
                <span><strong>${escHtml(opt.id.toUpperCase())}.</strong> ${escHtml(opt.text)}</span>
              </button>
            `).join('')}
          </div>

          <div id="w8g-boss-feedback" style="display:none; margin-top:10px; padding:10px; border-radius:12px; font-size:13px; font-weight:700;"></div>
          <div style="margin-top:12px; text-align:left;">
            <button type="button" id="w8g-boss-next" class="duo-btn-3d duo-btn-3d-green" style="display:none;">
              ${state.bossQIdx + 1 < game.bossQuestions.length ? 'המשך לשאלה של פרופ׳ יוסי ←' : 'סיים וקבל מדליה 🏆'}
            </button>
          </div>
        </div>
      `;

      containerEl.querySelectorAll('.w8g-boss-opt').forEach((btn) => {
        activeLifecycle.on(btn, 'click', () => {
          const oid = btn.getAttribute('data-opt-id');
          const opt = q.options.find((o) => o.id === oid);
          if (!opt) return;
          const fb = containerEl.querySelector('#w8g-boss-feedback');
          const nextBtn = containerEl.querySelector('#w8g-boss-next');
          fb.style.display = 'block';
          nextBtn.style.display = 'inline-flex';

          containerEl.querySelectorAll('.w8g-boss-opt').forEach((b) => b.classList.remove('correct', 'wrong'));
          if (opt.isCorrect) {
            btn.classList.add('correct');
            state.score += 150;
            audioEngine.play('correct', 2);
            fb.style.background = '#D7FFB8';
            fb.style.color = '#14532D';
            fb.textContent = `✅ תשובה מדויקת! (+150 נקודות) ${opt.explanation}`;
          } else {
            btn.classList.add('wrong');
            audioEngine.play('wrong');
            fb.style.background = '#FFDFE0';
            fb.style.color = '#991B1B';
            fb.textContent = `❌ ${opt.explanation}`;
          }

          OpenU.EventBus.emit('question:answered', {
            gameId: game.gameId,
            chapterNumber: game.chapterNumber,
            character: q.character,
            isCorrect: opt.isCorrect
          });
        });
      });

      activeLifecycle.on(containerEl.querySelector('#w8g-boss-next'), 'click', () => {
        state.bossQIdx += 1;
        renderBossQuestions();
      });
    }

    function renderVictory() {
      activeLifecycle.cleanup();
      state.phase = 'victory';
      audioEngine.play('victory');

      const medal = computeMedal(state.score, 900);
      const xpEarned = Math.max(120, Math.round(state.score * 0.25));

      OpenU.EventBus.emit('game:completed', {
        gameId: game.gameId,
        nodeId: game.nodeId,
        chapterNumber: game.chapterNumber,
        mode: state.mode,
        score: state.score,
        maxCombo: state.maxCombo,
        medal: medal.id,
        xpEarned
      });
      OpenU.EventBus.emit('xp:gained', { amount: xpEarned, source: game.gameId });
      OpenU.EventBus.emit('db:sync', { type: 'game_score', gameId: game.gameId, score: state.score, medal: medal.id });

      if (typeof params.onComplete === 'function') {
        try { params.onComplete({ gameId: game.gameId, score: state.score, medal: medal.id, xpEarned }); } catch (_) {}
      }

      containerEl.innerHTML = `
        <div class="w8g-root w8g-card" style="text-align:center;">
          <div style="font-size:36px; margin-bottom:4px;">🏆</div>
          <h2 style="margin:0 0 6px 0; font-size:20px; font-weight:900;">כל הכבוד! השלמת את ${escHtml(game.title)}</h2>
          <div class="w8g-pill" style="background:#FEF3C7; color:${medal.color}; font-size:14px; padding:6px 14px; margin-bottom:12px;">
            ${medal.label} · +${xpEarned} XP
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-bottom:14px;">
            <span class="w8g-pill">ניקוד סופי: <strong dir="ltr">${state.score}</strong></span>
            <span class="w8g-pill">רצף שיא: <strong dir="ltr">×${state.maxCombo}</strong></span>
            <span class="w8g-pill">תשובות נכונות: <strong dir="ltr">${state.correctCount}</strong></span>
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px;">
            <button type="button" id="w8g-replay-btn" class="duo-btn-3d duo-btn-3d-blue">🔄 שחק שוב</button>
            <button type="button" id="w8g-daily-btn" class="duo-btn-3d duo-btn-3d-gold">🏆 אתגר יומי תחרותי</button>
          </div>
        </div>
      `;

      activeLifecycle.on(containerEl.querySelector('#w8g-replay-btn'), 'click', () => renderIntro());
      activeLifecycle.on(containerEl.querySelector('#w8g-daily-btn'), 'click', () => {
        state.mode = 'daily';
        startPlaying();
      });
    }

    if (params.skipIntro) {
      startPlaying();
    } else {
      renderIntro();
    }

    return {
      gameId: game.gameId,
      cleanup: () => {
        activeLifecycle.cleanup();
        audioEngine.suspend();
      }
    };
  }

  function getDailyChallenge() {
    const keys = Object.keys(GAMES_CATALOG);
    const dayIndex = new Date().getDate() % keys.length;
    const chosen = GAMES_CATALOG[keys[dayIndex]];
    return {
      dateIso: new Date().toISOString().slice(0, 10),
      gameId: chosen.gameId,
      title: chosen.title,
      bonusMultiplier: 1.5,
      targetPlatinumScore: 950
    };
  }

  const FlagshipGamesCh6to10 = {
    version: '8.0.0',
    agentId: 'agent_11_flagship_games_ch06_to_ch10',
    courseId: '20594',
    chapters: [6, 7, 8, 9, 10],
    GAMES_CATALOG,
    init(appContext) {
      appContextRef = appContext || {};
      injectStyles();
      return { status: 'initialized', games: Object.keys(GAMES_CATALOG) };
    },
    mount,
    cleanup() {
      activeLifecycle.cleanup();
      audioEngine.suspend();
    },
    getCatalog() {
      return Object.values(GAMES_CATALOG).map((g) => ({
        gameId: g.gameId,
        nodeId: g.nodeId,
        chapterNumber: g.chapterNumber,
        title: g.title,
        subtitle: g.subtitle,
        badge: g.badge
      }));
    },
    getDailyChallenge,
    setMuted(flag) {
      audioEngine.setMuted(flag);
    },
    getDiagnostics() {
      return activeLifecycle.diagnostics();
    }
  };

  Wave8.FlagshipGamesCh6to10 = FlagshipGamesCh6to10;
  OpenU.FlagshipGamesCh6to10 = FlagshipGamesCh6to10;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = FlagshipGamesCh6to10;
  }
})(typeof window !== 'undefined' ? window : globalThis);
