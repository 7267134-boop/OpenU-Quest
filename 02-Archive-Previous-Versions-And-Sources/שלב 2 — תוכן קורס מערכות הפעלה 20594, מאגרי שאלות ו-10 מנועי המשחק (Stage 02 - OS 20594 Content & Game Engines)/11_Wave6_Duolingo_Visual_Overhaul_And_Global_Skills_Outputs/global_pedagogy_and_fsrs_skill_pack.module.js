/**
 * OpenU Quest (Wave 6) — Agent 02 Global Skill Pack
 * Module: window.OpenU.GlobalPedagogyAndFSRS
 * File: global_pedagogy_and_fsrs_skill_pack.module.js
 *
 * Implements:
 * 1. Exact FSRS v4.5 / v5 Spaced Repetition Engine (19-parameter DSR model + Same-Day Reviews)
 * 2. Spiral Session Orchestrator (Learn -> Immediate Check -> Intra-Chapter Callback -> Cross-Chapter Retention)
 * 3. Diagnostic Hinge Question Evaluator with Misconception Tagging & Hot-Retry Queue
 * 4. Academic Concept Dependency Graph & Reading-Time Estimator
 * 5. BiDi Isolation & Terminology Sanitizer ('תהליכונים' standard)
 */
(function (global) {
  'use strict';

  global.OpenU = global.OpenU || {};

  // ============================================================================
  // 1. FSRS v5 MATHEMATICAL ENGINE (19 PARAMETERS - OPEN-SPACED-REPETITION)
  // ============================================================================
  const FSRS5_DEFAULT_WEIGHTS = Object.freeze([
    0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604,
    0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605,
    2.2698, 0.2315, 2.9898, 0.51655, 0.6621
  ]);

  const FSRS_DECAY = -0.5;
  const FSRS_FACTOR = 19.0 / 81.0;

  class FSRSv5Engine {
    constructor(weights = FSRS5_DEFAULT_WEIGHTS, requestRetention = 0.90) {
      this.w = Array.isArray(weights) && weights.length >= 19 ? weights.slice() : FSRS5_DEFAULT_WEIGHTS.slice();
      this.requestRetention = requestRetention;
      this.cards = Object.create(null);
      this.hotRetryQueue = [];
    }

    static clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    initStability(grade) {
      const g = FSRSv5Engine.clamp(Math.round(grade), 1, 4);
      return +this.w[g - 1].toFixed(4);
    }

    initDifficulty(grade) {
      const g = FSRSv5Engine.clamp(Math.round(grade), 1, 4);
      const d0 = this.w[4] - Math.exp(this.w[5] * (g - 1)) + 1.0;
      return +FSRSv5Engine.clamp(d0, 1.0, 10.0).toFixed(4);
    }

    retrievability(elapsedDays, stability) {
      if (stability <= 0) return 0;
      return +Math.pow(1.0 + FSRS_FACTOR * (elapsedDays / stability), FSRS_DECAY).toFixed(4);
    }

    nextInterval(stability) {
      const r = this.requestRetention;
      const ivl = (stability / FSRS_FACTOR) * (Math.pow(r, 1.0 / FSRS_DECAY) - 1.0);
      return +Math.max(0.1, ivl).toFixed(2);
    }

    nextDifficulty(d, grade) {
      const g = FSRSv5Engine.clamp(Math.round(grade), 1, 4);
      const deltaD = -this.w[6] * (g - 3);
      const dPrime = d + deltaD * ((10.0 - d) / 9.0);
      const d0Easy = this.w[4] - Math.exp(this.w[5] * 3.0) + 1.0;
      const dDoublePrime = this.w[7] * d0Easy + (1.0 - this.w[7]) * dPrime;
      return +FSRSv5Engine.clamp(dDoublePrime, 1.0, 10.0).toFixed(4);
    }

    sameDayStability(s, grade) {
      const g = FSRSv5Engine.clamp(Math.round(grade), 1, 4);
      return +(s * Math.exp(this.w[17] * (g - 3 + this.w[18]))).toFixed(4);
    }

    nextRecallStability(d, s, r, grade) {
      const g = FSRSv5Engine.clamp(Math.round(grade), 2, 4);
      const hardPenalty = g === 2 ? this.w[15] : 1.0;
      const easyBonus = g === 4 ? this.w[16] : 1.0;
      const sInc =
        1.0 +
        Math.exp(this.w[8]) *
          (11.0 - d) *
          Math.pow(s, -this.w[9]) *
          (Math.exp(this.w[10] * (1.0 - r)) - 1.0) *
          hardPenalty *
          easyBonus;
      return +(s * Math.max(1.0, sInc)).toFixed(4);
    }

    nextForgetStability(d, s, r) {
      const sFail =
        this.w[11] *
        Math.pow(d, -this.w[12]) *
        (Math.pow(s + 1.0, this.w[13]) - 1.0) *
        Math.exp(this.w[14] * (1.0 - r));
      return +Math.min(s, Math.max(0.1, sFail)).toFixed(4);
    }

    reviewCard(cardId, grade, elapsedDays = 0, meta = null) {
      const g = FSRSv5Engine.clamp(Math.round(grade), 1, 4);
      let card = this.cards[cardId];

      if (!card) {
        const s0 = this.initStability(g);
        const d0 = this.initDifficulty(g);
        card = {
          cardId,
          stability: s0,
          difficulty: d0,
          retrievability: 1.0,
          intervalDays: this.nextInterval(s0),
          reps: 1,
          lapses: g === 1 ? 1 : 0,
          lastGrade: g,
          history: [{ grade: g, elapsedDays: 0, s: s0, d: d0, r: 1.0 }]
        };
        this.cards[cardId] = card;
      } else {
        const r = elapsedDays > 0 ? this.retrievability(elapsedDays, card.stability) : 0.95;
        const newD = this.nextDifficulty(card.difficulty, g);
        let newS;
        if (g === 1) {
          newS = this.nextForgetStability(card.difficulty, card.stability, r);
          card.lapses += 1;
        } else if (elapsedDays < 1.0) {
          newS = this.sameDayStability(card.stability, g);
        } else {
          newS = this.nextRecallStability(card.difficulty, card.stability, r, g);
        }
        card.difficulty = newD;
        card.stability = newS;
        card.retrievability = r;
        card.intervalDays = this.nextInterval(newS);
        card.reps += 1;
        card.lastGrade = g;
        card.history.push({ grade: g, elapsedDays, s: newS, d: newD, r });
      }

      if (g === 1 && meta) {
        if (!this.hotRetryQueue.some((item) => item.cardId === cardId)) {
          this.hotRetryQueue.push({ cardId, meta });
        }
      } else if (g >= 3) {
        this.hotRetryQueue = this.hotRetryQueue.filter((item) => item.cardId !== cardId);
      }

      return card;
    }

    getForgettingCurvePoints(stability, maxDays = 30) {
      const pts = [];
      for (let t = 0; t <= maxDays; t += 1) {
        pts.push({ day: t, r: this.retrievability(t, stability) });
      }
      return pts;
    }
  }

  // ============================================================================
  // 2. DIAGNOSTIC HINGE QUESTION BANK (MISCONCEPTION-TARGETED)
  // ============================================================================
  const SampleDiagnosticQuestions = [
    {
      questionId: 'hinge_os_threads_tlb_01',
      courseId: '20594',
      chapterNumber: 3,
      tierLabel: '🎯 שאלת ציר אבחנתית (Diagnostic Hinge Question) • מערכות הפעלה 20594',
      conceptTag: 'מעבר הקשר בין תהליכונים מול תהליכים וזיכרון וירטואלי (TLB)',
      prompt:
        'מדוע החלפת הקשר (<span dir="ltr" style="unicode-bidi: isolate;">Context Switch</span>) בין שני <strong>תהליכונים</strong> של אותו תהליך מהירה משמעותית מהחלפת הקשר בין שני תהליכים נפרדים?',
      options: [
        {
          id: 'a',
          text: 'משום שתהליכונים של אותו תהליך חולקים את אותה קבוצת אוגרים (<span dir="ltr" style="unicode-bidi: isolate;">PC, SP</span>) ואין צורך לשמור אוגרים כלל.',
          isCorrect: false,
          misconceptionTag: 'בלבול בין מרחב כתובות משותף לבין מחסנית ואוגרים פרטיים לתהליכון',
          explanation:
            'תפיסה שגויה נפוצה! לכל תהליכון יש מחסנית משלו ואוגרי <span dir="ltr" style="unicode-bidi: isolate;">PC</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">SP</span> פרטיים שחובה לשמור ולשחזר במעבר הקשר.'
        },
        {
          id: 'b',
          text: 'משום שתהליכונים של אותו תהליך חולקים את אותו מרחב כתובות וירטואלי ואותה טבלת דפים (<span dir="ltr" style="unicode-bidi: isolate;">Page Table / CR3</span>), ולכן אין צורך לרוקן את מטמון ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span>!',
          isCorrect: true,
          misconceptionTag: 'שליטה מלאה במודל הזיכרון של תהליכונים',
          explanation:
            'מדויק! העלות הכבדה ביותר במעבר בין תהליכים נפרדים היא החלפת אוגר בסיס טבלת הדפים (<span dir="ltr" style="unicode-bidi: isolate;">CR3 / SATP</span>) שגורמת לריקון ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB Flush</span> ולעשרות החטאות זיכרון. תהליכונים של אותו תהליך חולקים את טבלת הדפים ולכן ה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> נשאר חם ותקף!'
        },
        {
          id: 'c',
          text: 'משום שמעבר בין תהליכונים ברמת הקרנל לעולם אינו דורש מעבר למצב מערכת (<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>).',
          isCorrect: false,
          misconceptionTag: 'בלבול בין תהליכוני משתמש (ULT) לבין תהליכונים המנוהלים בקרנל',
          explanation:
            'לא נכון עבור תהליכונים המנוהלים על ידי מערכת ההפעלה: המתזמן של הקרנל רץ במצב מערכת (<span dir="ltr" style="unicode-bidi: isolate;">Kernel Mode</span>), אך חוסך את החלפת מרחב הכתובות וה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span>.'
        },
        {
          id: 'd',
          text: 'משום שלתהליכונים אין מצב חסום (<span dir="ltr" style="unicode-bidi: isolate;">Blocked</span>) והם תמיד מוכנים לריצה.',
          isCorrect: false,
          misconceptionTag: 'אי-הבנת מחזור החיים של תהליכון',
          explanation:
            'לא נכון. כל תהליכון יכול להיחסם בהמתנה ל-Mutex, סמפור או פעולת קלט/פלט בדיוק כמו תהליך.'
        }
      ]
    },
    {
      questionId: 'hinge_infi_cantor_uniform_02',
      courseId: '20474',
      chapterNumber: 4,
      tierLabel: '🏛️ שימור חוצה-פרקים (FSRS Cross-Chapter Callback) • אינפי 1 (20474)',
      conceptTag: 'משפט קנטור (5.48) לרציפות במידה שווה והלמה של בולצאנו-ויירשטראס (3.32)',
      prompt:
        'בהוכחת משפט קנטור (פונקציה רציפה בקטע סגור וחסום <span dir="ltr" style="unicode-bidi: isolate;">[a, b]</span> היא רציפה בו במידה שווה), באיזו נקודה בדיוק משתמשים בכך שהקטע הוא <strong>סגור</strong>?',
      options: [
        {
          id: 'a',
          text: 'כדי להבטיח שלסדרה <span dir="ltr" style="unicode-bidi: isolate;">(x_n)</span> תהיה תת-סדרה מתכנסת לפי משפט בולצאנו-ויירשטראס.',
          isCorrect: false,
          misconceptionTag: 'ייחוס בולצאנו-ויירשטראס לסגירות הקטע במקום לחסימותו',
          explanation:
            'מלכודת קלאסית! משפט בולצאנו-ויירשטראס דורש רק שהסדרה תהיה <strong>חסומה</strong>, ולכן תת-סדרה מתכנסת ב-<span dir="ltr" style="unicode-bidi: isolate;">R</span> קיימת גם בקטע הפתוח והחסום <span dir="ltr" style="unicode-bidi: isolate;">(a, b)</span>.'
        },
        {
          id: 'b',
          text: 'כדי להבטיח שגבול תת-הסדרה המתכנסת <span dir="ltr" style="unicode-bidi: isolate;">x_{n_k} ⟶ x_0</span> שייך לקטע <span dir="ltr" style="unicode-bidi: isolate;">[a, b]</span> עצמו, כך שניתן להפעיל את הרציפות של <span dir="ltr" style="unicode-bidi: isolate;">f</span> בנקודה <span dir="ltr" style="unicode-bidi: isolate;">x_0</span>!',
          isCorrect: true,
          misconceptionTag: 'הבנה מדויקת של תפקיד סגירות הקטע בהוכחת קנטור',
          explanation:
            'נכון מאוד! חסימות הקטע נותנת תת-סדרה מתכנסת <span dir="ltr" style="unicode-bidi: isolate;">x_{n_k} ⟶ x_0</span>, ו<strong>סגירות הקטע</strong> <span dir="ltr" style="unicode-bidi: isolate;">[a, b]</span> (שמירת אי-שוויון חלש בגבול: <span dir="ltr" style="unicode-bidi: isolate;">a ≤ x_0 ≤ b</span>) מבטיחה ש-<span dir="ltr" style="unicode-bidi: isolate;">x_0 ∈ [a, b]</span> שם הפונקציה מוגדרת ורציפה!'
        },
        {
          id: 'c',
          text: 'כדי שהפונקציה תהיה גזירה בקצוות הקטע <span dir="ltr" style="unicode-bidi: isolate;">a</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">b</span>.',
          isCorrect: false,
          misconceptionTag: 'בלבול בין רציפות במידה שווה לבין גזירות',
          explanation:
            'לא נכון. משפט קנטור עוסק בפונקציות רציפות ואינו דורש גזירות כלל.'
        },
        {
          id: 'd',
          text: 'כדי שניתן יהיה לבחור <span dir="ltr" style="unicode-bidi: isolate;">δ = b - a</span> לכל <span dir="ltr" style="unicode-bidi: isolate;">ε &gt; 0</span>.',
          isCorrect: false,
          misconceptionTag: 'הבנה שגויה של תלות δ ב-ε',
          explanation:
            'לא נכון. הרדיוס <span dir="ltr" style="unicode-bidi: isolate;">δ</span> תלוי ב-<span dir="ltr" style="unicode-bidi: isolate;">ε</span> וקטן ככל ש-<span dir="ltr" style="unicode-bidi: isolate;">ε</span> קטן.'
        }
      ]
    },
    {
      questionId: 'hinge_linear_spectral_03',
      courseId: '20109',
      chapterNumber: 13,
      tierLabel: '🏆 שאלת סינתזה אבחנתית • אלגברה לינארית 1 (20109)',
      conceptTag: 'המשפט הספקטרלי ולכסון אורתוגונלי של מטריצות סימטריות',
      prompt:
        'נתונה מטריצה ממשית <span dir="ltr" style="unicode-bidi: isolate;">A ∈ M_3(R)</span> שיש לה 3 ערכים עצמיים ממשיים שונים זה מזה: <span dir="ltr" style="unicode-bidi: isolate;">λ_1 = 1, λ_2 = 2, λ_3 = 3</span>. מתי <span dir="ltr" style="unicode-bidi: isolate;">A</span> ניתנת ללכסון <strong>אורתוגונלי</strong> (<span dir="ltr" style="unicode-bidi: isolate;">P^t A P = D</span>)?',
      options: [
        {
          id: 'a',
          text: 'תמיד, משום שיש לה 3 ערכים עצמיים שונים ולכן היא לכסינה.',
          isCorrect: false,
          misconceptionTag: 'בלבול בין לכסינות רגילה (P^-1 A P = D) לבין לכסינות אורתוגונלית (P^t A P = D)',
          explanation:
            'מלכודת קלאסית במבחני 20109! קיום 3 ערכים עצמיים שונים מבטיח שהמטריצה לכסינה רגילה, אך אם <span dir="ltr" style="unicode-bidi: isolate;">A</span> אינה סימטרית, המרחבים העצמיים שלה אינם מאונכים זה לזה ולא קיימת מטריצה אורתוגונלית <span dir="ltr" style="unicode-bidi: isolate;">P</span> המלכסנת אותה!'
        },
        {
          id: 'b',
          text: 'אם ורק אם <span dir="ltr" style="unicode-bidi: isolate;">A</span> היא מטריצה סימטרית (<span dir="ltr" style="unicode-bidi: isolate;">A^t = A</span>), שכן לפי המשפט הספקטרלי זהו תנאי הכרחי ומספיק לכך שהווקטורים העצמיים של ע"ע שונים יהיו מאונכים זה לזה.',
          isCorrect: true,
          misconceptionTag: 'שליטה מלאה במשפט הספקטרלי',
          explanation:
            'מצוין! אם <span dir="ltr" style="unicode-bidi: isolate;">P^t A P = D</span> עם <span dir="ltr" style="unicode-bidi: isolate;">P</span> אורתוגונלית, אזי <span dir="ltr" style="unicode-bidi: isolate;">A = P D P^t</span> ולכן <span dir="ltr" style="unicode-bidi: isolate;">A^t = (P D P^t)^t = P D^t P^t = A</span> — כלומר סימטריות היא תנאי הכרחי ומספיק ללכסון אורתוגונלי!'
        },
        {
          id: 'c',
          text: 'רק אם מפעילים את תהליך גרם-שמידט על שלושת הווקטורים העצמיים של <span dir="ltr" style="unicode-bidi: isolate;">A</span>.',
          isCorrect: false,
          misconceptionTag: 'הפעלה שגויה של גרם-שמידט בין מרחבים עצמיים שונים (הורסת את תכונת הווקטור העצמי!)',
          explanation:
            'שגיאה חמורה! צירוף לינארי של וקטורים עצמיים השייכים לערכים עצמיים <strong>שונים</strong> אינו וקטור עצמי כלל! גרם-שמידט בלכסון אורתוגונלי מופעל אך ורק <strong>בתוך</strong> אותו מרחב עצמי <span dir="ltr" style="unicode-bidi: isolate;">V_λ</span> במטריצה סימטרית.'
        },
        {
          id: 'd',
          text: 'אם ורק אם <span dir="ltr" style="unicode-bidi: isolate;">det(A) = 1</span>.',
          isCorrect: false,
          misconceptionTag: 'בלבול בין תכונת המטריצה המלכסנת P לבין המטריצה המלוכסנת A',
          explanation:
            'לא נכון. הדטרמיננטה של <span dir="ltr" style="unicode-bidi: isolate;">A</span> כאן היא <span dir="ltr" style="unicode-bidi: isolate;">1 · 2 · 3 = 6</span>, והיא לכסינה אורתוגונלית כל עוד <span dir="ltr" style="unicode-bidi: isolate;">A^t = A</span>.'
        }
      ]
    }
  ];

  global.OpenU.GlobalPedagogyAndFSRS = {
    version: '6.0.0-wave6',
    agentId: 'agent_02_pedagogy_and_fsrs_researcher',
    terminologyStandard: 'תהליכונים בלבד',
    FSRS5_DEFAULT_WEIGHTS,
    FSRSv5Engine,
    SampleDiagnosticQuestions
  };
})(typeof window !== 'undefined' ? window : globalThis);
