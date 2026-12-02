/**
 * OpenU Quest v9.0 — Smart Curriculum, Transparent Memory Retention & 36-Exam Mastery Coach
 * Agent 09 | Namespace: window.OpenU.Wave9.SmartCurriculumAndExamCoach
 * Contract: version "9.0.0", agentId "w9_09", init(), mount(), cleanup(), getHealthStatus()
 * Zero external dependencies | Zero dynamic code execution | Zero visible meta-jargon
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  OpenU.Wave9 = OpenU.Wave9 || {};
  OpenU.Wave8 = OpenU.Wave8 || {};

  // Canonical EventBus
  if (!OpenU.EventBus) {
    const listeners = Object.create(null);
    OpenU.EventBus = {
      on(ev, fn) { if (!listeners[ev]) listeners[ev] = new Set(); listeners[ev].add(fn); return () => listeners[ev] && listeners[ev].delete(fn); },
      off(ev, fn) { if (listeners[ev]) listeners[ev].delete(fn); },
      emit(ev, payload) { if (!listeners[ev]) return; listeners[ev].forEach((fn) => { try { fn(payload); } catch (_) {} }); }
    };
  }

  // ---------------------------------------------------------------------------
  // 1. Safe Helpers, Zero-Meta Sanitizer & BiDi Isolation
  // ---------------------------------------------------------------------------
  const FORBIDDEN_UI = [
    /בגובה העיניים/g, /#ffffff/gi, /-36px/gi, /היסט אגודל/g,
    /\bFSRS\b/g, /Hot-Retry/gi, /\b60FPS\b/gi, /תכלס/g, /זורם זורם/g
  ];

  function cleanText(str) {
    let s = String(str == null ? '' : str);
    s = s.replace(/חוטי ליבה/g, 'תהליכונים').replace(/חוט ליבה/g, 'תהליכון');
    for (let i = 0; i < FORBIDDEN_UI.length; i++) s = s.replace(FORBIDDEN_UI[i], '');
    return s.replace(/\s{2,}/g, ' ').trim();
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function ltr(text) {
    return '<span dir="ltr" style="unicode-bidi: isolate; font-weight: 700;">' + escHtml(text) + '</span>';
  }

  // ---------------------------------------------------------------------------
  // 2. Deterministic Zero-Leak Lifecycle Registry
  // ---------------------------------------------------------------------------
  function createRegistry() {
    const rafs = new Set(), intervals = new Set(), timeouts = new Set(), cleanups = [];
    let destroyed = false;
    return {
      isDestroyed() { return destroyed; },
      raf(fn) { if (destroyed) return 0; const id = global.requestAnimationFrame((t) => { rafs.delete(id); if (!destroyed) fn(t); }); rafs.add(id); return id; },
      setInterval(fn, ms) { if (destroyed) return 0; const id = global.setInterval(() => { if (!destroyed) fn(); }, ms); intervals.add(id); return id; },
      setTimeout(fn, ms) { if (destroyed) return 0; const id = global.setTimeout(() => { timeouts.delete(id); if (!destroyed) fn(); }, ms); timeouts.add(id); return id; },
      on(el, ev, fn, opts) { if (!el || destroyed) return; el.addEventListener(ev, fn, opts); cleanups.push(() => el.removeEventListener(ev, fn, opts)); },
      addCleanup(fn) { if (typeof fn === 'function') cleanups.push(fn); },
      destroy() {
        destroyed = true;
        rafs.forEach((id) => global.cancelAnimationFrame(id));
        intervals.forEach((id) => global.clearInterval(id));
        timeouts.forEach((id) => global.clearTimeout(id));
        rafs.clear(); intervals.clear(); timeouts.clear();
        while (cleanups.length) { try { cleanups.pop()(); } catch (_) {} }
      }
    };
  }

  // ---------------------------------------------------------------------------
  // 3. Internal Transparent Memory Curve Scheduler (19-Weight Spaced Repetition)
  //    (Algorithmic logic runs silently under the hood; zero technical jargon in UI)
  // ---------------------------------------------------------------------------
  const DEFAULT_WEIGHTS = [
    0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046,
    1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315,
    2.9898, 0.51655, 0.6621
  ];

  function computeRetrievability(elapsedDays, stability) {
    const s = Math.max(0.1, Number(stability) || 1);
    const t = Math.max(0, Number(elapsedDays) || 0);
    return Math.pow(1 + t / (9 * s), -1);
  }

  function scheduleMemoryCard(card, rating, weights) {
    // rating: 1=Again (wrong), 2=Hard, 3=Good (correct), 4=Easy
    const w = Array.isArray(weights) && weights.length >= 19 ? weights : DEFAULT_WEIGHTS;
    const now = Date.now();
    const prev = card || { difficulty: 5.0, stability: 0.8, reps: 0, lapses: 0, lastReviewMs: now };
    const elapsedDays = Math.max(0, (now - (prev.lastReviewMs || now)) / 86400000);
    const r = computeRetrievability(elapsedDays, prev.stability);

    let d = prev.difficulty;
    let s = prev.stability;
    let reps = prev.reps || 0;
    let lapses = prev.lapses || 0;

    if (reps === 0) {
      s = w[Math.min(3, Math.max(0, rating - 1))];
      d = Math.min(10, Math.max(1, w[4] - Math.exp(w[5] * (rating - 1)) + 1));
    } else if (rating === 1) {
      lapses += 1;
      d = Math.min(10, Math.max(1, d + w[6] * 2));
      s = Math.max(0.25, w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp(w[14] * (1 - r)));
    } else {
      d = Math.min(10, Math.max(1, d - w[6] * (rating - 3)));
      const mult = 1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp(w[10] * (1 - r)) - 1);
      s = Math.min(180, Math.max(0.5, s * mult * (rating === 2 ? 0.82 : rating === 4 ? 1.25 : 1.0)));
    }
    reps += 1;
    const intervalDays = rating === 1 ? 0.01 : Math.max(1, Math.round(s * 0.9));
    return {
      difficulty: Number(d.toFixed(2)),
      stability: Number(s.toFixed(2)),
      retrievability: Number(computeRetrievability(0, s).toFixed(3)),
      reps,
      lapses,
      lastReviewMs: now,
      dueMs: now + intervalDays * 86400000
    };
  }

  // ---------------------------------------------------------------------------
  // 4. Default State & Safe Persistence (Synced with w8_13 Databases when present)
  // ---------------------------------------------------------------------------
  const STORAGE_KEY = 'openu_quest_w9_09_coach_state_v1';

  const DEFAULT_CHAPTER_TITLES = {
    1: 'מבוא, חומרה וקריאות מערכת',
    2: 'תהליכים, תהליכונים וסנכרון',
    3: 'ניהול זיכרון, MMU ו-TLB',
    4: 'מערכות קבצים ו-Inodes',
    5: 'קלט/פלט, דיסקים ו-RAID',
    6: 'קיפאון ואלגוריתם הבנקאי',
    7: 'וירטואליזציה וענן',
    8: 'מערכות מרובות מעבדים',
    9: 'מנגנוני הגנה',
    10: 'לינוקס, xv6 ו-Docker'
  };

  function createDefaultState() {
    const chMastery = {};
    for (let i = 1; i <= 10; i++) {
      chMastery[i] = {
        chapter: i,
        correct: i <= 2 ? 8 : (i <= 5 ? 5 : 2),
        attempts: i <= 2 ? 9 : (i <= 5 ? 8 : 6),
        scorePct: i <= 2 ? 88 : (i <= 5 ? 64 : 38),
        lastStudiedMs: Date.now() - i * 86400000
      };
    }
    return {
      activeCourse: '20594',
      planId: 'semester_steady',
      targetGrade: 90,
      examDateIso: '2026-12-15',
      sprintDay: 1,
      weeklyXp: 420,
      streakDays: 4,
      dailyCompleted: { subchapter: false, videos: false, retention: false },
      chapterMastery: chMastery,
      memoryCards: {},
      examHistory: [],
      openMistakes: [],
      unlockedAchievements: {}
    };
  }

  function loadCoachState() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Object.assign(createDefaultState(), parsed);
      }
    } catch (_) {}
    return createDefaultState();
  }

  function saveCoachState(st) {
    try {
      if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
    OpenU.EventBus.emit('db:sync', { source: 'w9_09', weeklyXp: st.weeklyXp, planId: st.planId });
  }

  function computeReadinessScore(st, bundle) {
    const weights = (bundle && bundle.chapterWeights20594) || [];
    let wSum = 0, valSum = 0;
    for (let ch = 1; ch <= 10; ch++) {
      const m = st.chapterMastery[ch] || { scorePct: 40 };
      const wObj = weights.find((x) => x.chapterNumber === ch);
      const w = wObj ? wObj.examWeightRatio : 0.1;
      wSum += w;
      valSum += m.scorePct * w;
    }
    const chapterAvg = wSum ? valSum / wSum : 50;
    const examAvg = st.examHistory.length
      ? st.examHistory.slice(-5).reduce((a, b) => a + b.scorePct, 0) / Math.min(5, st.examHistory.length)
      : chapterAvg;
    const ch1Bonus = ((st.chapterMastery[1] && st.chapterMastery[1].scorePct) || 50) * 0.1;
    const predicted = Math.round(Math.min(100, Math.max(0, chapterAvg * 0.65 + examAvg * 0.25 + ch1Bonus)));
    return {
      predictedScore: predicted,
      chapterAvg: Math.round(chapterAvg),
      examAvg: Math.round(examAvg),
      gapToTarget: Math.max(0, (st.targetGrade || 90) - predicted)
    };
  }

  function getLeagueForXp(xp) {
    const tiers = [
      { id: 'bronze', nameHe: 'ליגת ברונזה', min: 0, badge: '🥉', color: '#b45309' },
      { id: 'silver', nameHe: 'ליגת כסף', min: 300, badge: '🥈', color: '#64748b' },
      { id: 'gold', nameHe: 'ליגת זהב', min: 800, badge: '🥇', color: '#ca8a04' },
      { id: 'diamond', nameHe: 'ליגת יהלום', min: 1600, badge: '💎', color: '#0284c7' },
      { id: 'kernel_master', nameHe: 'קרנל מאסטר', min: 2800, badge: '⚙️', color: '#7c3aed' },
      { id: 'linus_torvalds', nameHe: 'ליגת לינוס טורבאלדס', min: 4500, badge: '👑', color: '#059669' }
    ];
    let cur = tiers[0], next = tiers[1];
    for (let i = 0; i < tiers.length; i++) {
      if (xp >= tiers[i].min) { cur = tiers[i]; next = tiers[i + 1] || null; }
    }
    return { current: cur, next };
  }
  // ---------------------------------------------------------------------------
  // 5. Scoped CSS (Clean Mobile-First Coach Hub, White Canvas Surfaces, Zero Overflow)
  // ---------------------------------------------------------------------------
  let stylesAdded = false;
  function injectCoachStyles() {
    if (stylesAdded || !global.document) return;
    stylesAdded = true;
    const st = global.document.createElement('style');
    st.id = 'openu-w9-09-coach-styles';
    st.textContent = `
      .c9-root {
        direction: rtl;
        font-family: 'Rubik', 'Assistant', 'Heebo', system-ui, -apple-system, sans-serif;
        width: 100%; max-width: 760px; margin: 0 auto; color: #0f172a; box-sizing: border-box;
      }
      .c9-root *, .c9-root *::before, .c9-root *::after { box-sizing: border-box; }
      .c9-tabs {
        display: flex; gap: 6px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 12px;
      }
      .c9-tab-btn {
        flex: 0 0 auto; border: 2px solid #cbd5e1; background: #ffffff; color: #0f172a;
        border-radius: 14px; padding: 8px 13px; font-family: inherit; font-size: 13.5px; font-weight: 800; cursor: pointer;
        white-space: nowrap;
      }
      .c9-tab-btn.active { background: #0284c7; border-color: #0369a1; color: #ffffff; box-shadow: 0 3px 0 #0369a1; }
      .c9-card {
        background: #ffffff; border: 2px solid #cbd5e1; border-radius: 20px; padding: 15px;
        margin-bottom: 12px; box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
      }
      .c9-title { margin: 0 0 8px; font-size: 17.5px; font-weight: 900; color: #0f172a; }
      .c9-sub { margin: 0 0 12px; font-size: 13.5px; color: #475569; line-height: 1.5; }
      .c9-grid-2 { display: grid; grid-template-columns: 1fr; gap: 10px; }
      @media (min-width: 540px) { .c9-grid-2 { grid-template-columns: 1fr 1fr; } }
      .c9-heatmap-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
      @media (min-width: 560px) { .c9-heatmap-grid { grid-template-columns: repeat(5, 1fr); } }
      .c9-heat-cell {
        border-radius: 14px; padding: 10px 8px; text-align: center; cursor: pointer; border: 2px solid transparent;
        transition: transform 0.12s ease;
      }
      .c9-heat-cell:active { transform: scale(0.97); }
      .c9-heat-cell.green { background: #dcfce7; border-color: #22c55e; color: #14532d; }
      .c9-heat-cell.amber { background: #fef3c7; border-color: #f59e0b; color: #78350f; }
      .c9-heat-cell.red { background: #fee2e2; border-color: #ef4444; color: #7f1d1d; }
      .c9-heat-num { font-size: 12px; font-weight: 900; opacity: 0.85; }
      .c9-heat-pct { font-size: 20px; font-weight: 900; margin: 2px 0; }
      .c9-heat-name { font-size: 11.5px; font-weight: 700; line-height: 1.3; }
      .c9-plan-card {
        border: 2px solid #cbd5e1; border-radius: 16px; padding: 12px; cursor: pointer; background: #f8fafc;
        text-align: right; font-family: inherit; width: 100%;
      }
      .c9-plan-card.active { background: #e0f2fe; border-color: #0284c7; box-shadow: 0 4px 0 #0284c7; }
      .c9-mission-row {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 10px 12px; border-radius: 14px; background: #f8fafc; border: 1.5px solid #e2e8f0; margin-bottom: 8px;
      }
      .c9-mission-row.done { background: #dcfce7; border-color: #22c55e; }
      .c9-btn-3d {
        appearance: none; border: none; border-radius: 14px; padding: 11px 16px;
        font-family: inherit; font-size: 14.5px; font-weight: 900; color: #ffffff;
        background: var(--b-bg, #0284c7); box-shadow: 0 4px 0 var(--b-lip, #0369a1); cursor: pointer;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
      }
      .c9-btn-3d:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--b-lip, #0369a1); }
      .c9-btn-3d.green { --b-bg: #58cc02; --b-lip: #46a302; }
      .c9-btn-3d.amber { --b-bg: #f59e0b; --b-lip: #b45309; }
      .c9-btn-3d.red { --b-bg: #e11d48; --b-lip: #be123c; }
      .c9-btn-3d.opt {
        width: 100%; text-align: right; background: #ffffff; color: #0f172a;
        border: 2px solid #cbd5e1; box-shadow: 0 4px 0 #cbd5e1; margin-bottom: 8px; font-size: 14px;
      }
      .c9-btn-3d.opt.selected { background: #e0f2fe; border-color: #0284c7; box-shadow: 0 4px 0 #0284c7; }
      .c9-btn-3d.opt.correct { background: #dcfce7; color: #14532d; border-color: #22c55e; box-shadow: 0 4px 0 #16a34a; }
      .c9-btn-3d.opt.wrong { background: #fee2e2; color: #7f1d1d; border-color: #ef4444; box-shadow: 0 4px 0 #dc2626; }
      .c9-canvas-box {
        background-color: #ffffff !important; color: #0f172a !important;
        border: 2px solid #cbd5e1; border-radius: 16px; overflow: hidden; margin-bottom: 12px;
      }
      .c9-canvas { display: block; width: 100%; background-color: #ffffff !important; }
      .c9-select {
        width: 100%; padding: 9px 12px; border-radius: 12px; border: 2px solid #cbd5e1;
        font-family: inherit; font-size: 14px; font-weight: 700; background: #ffffff; color: #0f172a;
      }
      .c9-pill {
        display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px;
        font-size: 12px; font-weight: 800; background: #f1f5f9; border: 1.5px solid #cbd5e1; color: #0f172a;
      }
      .c9-feedback { padding: 11px 13px; border-radius: 13px; font-size: 13.5px; font-weight: 700; margin: 10px 0; line-height: 1.5; }
      .c9-feedback.ok { background: #dcfce7; border: 2px solid #22c55e; color: #14532d; }
      .c9-feedback.err { background: #fee2e2; border: 2px solid #ef4444; color: #7f1d1d; }
    `;
    global.document.head.appendChild(st);
  }

  // ---------------------------------------------------------------------------
  // 6. Smart Curriculum & 36-Exam Coach Controller
  // ---------------------------------------------------------------------------
  const activeRegistries = new Set();
  let appCtx = { bundle: null, questionsBank: [], examSessions36: [] };
  let coachState = loadCoachState();
  let healthMetrics = { initialized: false, mountedInstances: 0, lastPlanUpdateMs: 0, examsCompleted: 0 };

  function recordAnswerToMastery(question, isCorrect) {
    const ch = Number(question.chapterId || question.chapter || 1);
    const m = coachState.chapterMastery[ch] || { chapter: ch, correct: 0, attempts: 0, scorePct: 50, lastStudiedMs: Date.now() };
    m.attempts += 1;
    if (isCorrect) m.correct += 1;
    m.scorePct = Math.round((m.correct / Math.max(1, m.attempts)) * 100);
    m.lastStudiedMs = Date.now();
    coachState.chapterMastery[ch] = m;

    const qid = question.questionId || question.qId || ('q_' + ch);
    const w = appCtx.bundle && appCtx.bundle.memorySchedulingRules ? appCtx.bundle.memorySchedulingRules.weights : DEFAULT_WEIGHTS;
    coachState.memoryCards[qid] = scheduleMemoryCard(coachState.memoryCards[qid], isCorrect ? 3 : 1, w);

    if (!isCorrect) {
      if (!coachState.openMistakes.includes(qid)) coachState.openMistakes.push(qid);
    } else {
      coachState.openMistakes = coachState.openMistakes.filter((id) => id !== qid);
      coachState.weeklyXp += 20;
    }
    saveCoachState(coachState);
  }

  function getQuestionsPool() {
    if (Array.isArray(appCtx.questionsBank) && appCtx.questionsBank.length) return appCtx.questionsBank;
    // Clean built-in fallback questions across Chapters 1-10 if mounted standalone without full 4MB bank
    return [
      { questionId: 'fb_1', chapterId: 1, moedTitle: '2026א', prompt: 'מהו תפקידה העיקרי של פקודת החומרה ' + ltr('TRAP') + ' במערכת ההפעלה?', options: ['מעבר מבוקר ממצב משתמש למצב גרעין לשם ביצוע קריאת מערכת', 'כיבוי המעבד בעת עומס יתר', 'מחיקת מטמון ה-TLB בכל מחזור שעון', 'הקצאת דיסק קשיח ישירות מתוכנית משתמש'], correctIndex: 0, generalExplanation: 'פקודת TRAP הופכת את סיבית המצב ב-PSW ומעבירה שליטה מבוקרת לקרנל.' },
      { questionId: 'fb_2', chapterId: 2, moedTitle: '2025ב', prompt: 'מהו החיסרון המרכזי של תהליכונים ברמת המשתמש (' + ltr('ULT') + ') לעומת תהליכונים ברמת הגרעין (' + ltr('KLT') + ')?', options: ['קריאת מערכת חוסמת של תהליכון אחד עוצרת את כל התהליכונים באותו תהליך', 'לא ניתן להחליף בין תהליכונים ללא פסיקת שעון', 'תהליכוני ULT צורכים יותר זיכרון גרעין', 'תהליכוני ULT אינם חולקים את אותו Heap'], correctIndex: 0, generalExplanation: 'מכיוון שהקרנל אינו מכיר תהליכוני ULT, חסימה של אחד מהם חוסמת את התהליך כולו.' },
      { questionId: 'fb_3', chapterId: 3, moedTitle: '2025א', prompt: 'אם זמן גישה ל-' + ltr('TLB') + ' הוא ' + ltr('10ns') + ', זמן גישה ל-' + ltr('RAM') + ' הוא ' + ltr('100ns') + ', ושיעור הפגיעה הוא ' + ltr('90%') + ', מהו ה-' + ltr('EAT') + '?', options: ['120ns', '110ns', '210ns', '100ns'], correctIndex: 0, generalExplanation: 'EAT = 0.9*(10+100) + 0.1*(10+200) = 99 + 21 = 120ns.' },
      { questionId: 'fb_4', chapterId: 4, moedTitle: '2024ב', prompt: 'מה ההבדל המרכזי בין קישור קשיח (' + ltr('Hard Link') + ') לבין קישור סמלי (' + ltr('Symbolic Link') + ')?', options: ['קישור קשיח מצביע ישירות לאותו Inode ומעלה את מונה הקישורים, בעוד קישור סמלי שומר נתיב טקסטואלי', 'קישור סמלי אינו יכול להצביע על ספרייה', 'קישור קשיח נשבר מיד כשמוחקים את שם הקובץ המקורי', 'אין שום הבדל ב-Inode'], correctIndex: 0, generalExplanation: 'קישור קשיח חולק את אותו מספר Inode; הקובץ נמחק רק כשמונה הקישורים מתאפס.' },
      { questionId: 'fb_5', chapterId: 6, moedTitle: '2024א', prompt: 'באלגוריתם הבנקאי, איזה תנאי חייב להתקיים כדי שתהליך ' + ltr('Pi') + ' יוכל להצטרף לסדרה הבטוחה?', options: [ltr('Need[i] <= Work'), ltr('Allocation[i] > Available'), ltr('Max[i] == 0'), ltr('Request[i] > Need[i]')], correctIndex: 0, generalExplanation: 'תהליך יכול לסיים ולשחרר את משאביו רק אם הדרישה הנותרת שלו אינה עולה על המשאבים הזמינים Work.' },
      { questionId: 'fb_6', chapterId: 7, moedTitle: '2026א', prompt: 'מדוע פקודת ' + ltr('POPF') + ' בארכיטקטורת ' + ltr('x86') + ' מפרה את משפט ' + ltr('Popek & Goldberg') + '?', options: ['היא פקודה רגישה שאינה חסויה ולכן נכשלת בשקט בלי לייצר Trap', 'היא פקודה חסויה שאינה רגישה', 'היא עובדת רק במצב 64-bit', 'היא מונעת הפעלת Balloon Driver'], correctIndex: 0, generalExplanation: 'משפט Popek & Goldberg דורש שכל פקודה רגישה תהיה גם חסויה.' },
      { questionId: 'fb_7', chapterId: 8, moedTitle: '2025ב', prompt: 'כיצד פותרים תופעת ' + ltr('False Sharing') + ' בין שני תהליכונים המעדכנים מונים סמוכים על ליבות שונות?', options: ['הוספת Padding להפרדת המונים לשורות מטמון נפרדות של 64B', 'ביטול פסיקות השעון בליבה 0', 'מעבר משימוש ב-KLT ל-ULT', 'הגדלת גודל הדף ל-4MB'], correctIndex: 0, generalExplanation: 'הפרדת המשתנים לשורות מטמון שונות מונעת ביטולי שורה הדדיים (MESI Invalidations).' },
      { questionId: 'fb_8', chapterId: 10, moedTitle: '2026ב', prompt: 'במתזמן ' + ltr('CFS') + ' של לינוקס, איזה תהליכון נבחר תמיד לריצה הבאה מהעץ האדום-שחור?', options: ['התהליכון השמאלי ביותר — בעל ה-vruntime הקטן ביותר', 'התהליכון הימני ביותר — בעל ה-vruntime הגדול ביותר', 'התהליכון האחרון שנוצר ב-fork()', 'תהליכון אקראי מתוך השורש'], correctIndex: 0, generalExplanation: 'CFS מעניק הוגנות על ידי הרצת המשימה שצברה הכי מעט זמן ריצה וירטואלי (vruntime).' }
    ];
  }

  function mount(containerEl, params) {
    injectCoachStyles();
    const reg = createRegistry();
    activeRegistries.add(reg);
    healthMetrics.mountedInstances += 1;

    const opts = params || {};
    if (opts.bundle) appCtx.bundle = opts.bundle;
    if (opts.questionsBank) appCtx.questionsBank = opts.questionsBank;
    if (opts.examSessions36) appCtx.examSessions36 = opts.examSessions36;

    const uiState = {
      tab: opts.initialTab || 'planner', // 'planner' | 'exams' | 'heatmap' | 'league'
      examMode: 'practice', // 'practice' | 'timed_exam'
      selectedExamId: 'SMART_MIX',
      activeExam: null // { title, mode, questions, idx, answers, remainingSec, finished, isRepair }
    };

    const root = global.document.createElement('div');
    root.className = 'c9-root';
    containerEl.innerHTML = '';
    containerEl.appendChild(root);

    function renderTabsBar() {
      const tabs = [
        { id: 'planner', label: '📅 תוכנית לימודים' },
        { id: 'exams', label: '📝 מאמן 36 בחינות' },
        { id: 'heatmap', label: '🔥 מפת חום ורדאר' },
        { id: 'league', label: '🏆 הישגים וליגה' }
      ];
      return '<nav class="c9-tabs" aria-label="ניווט מאמן הבחינות">' +
        tabs.map((t) => '<button type="button" class="c9-tab-btn' + (uiState.tab === t.id ? ' active' : '') + '" data-c9-tab="' + t.id + '">' + t.label + '</button>').join('') +
      '</nav>';
    }

    function wireTabsBar() {
      root.querySelectorAll('[data-c9-tab]').forEach((b) => {
        reg.on(b, 'click', () => {
          uiState.tab = b.getAttribute('data-c9-tab');
          render();
        });
      });
    }

    function drawReadinessGauge(canvas, readiness) {
      const dpr = Math.min(2, global.devicePixelRatio || 1);
      const w = Math.max(260, (canvas.parentElement && canvas.parentElement.clientWidth) || 340);
      const h = 155;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = '100%';
      canvas.style.height = h + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2, cy = 112, rad = Math.min(82, w * 0.28);
      // Background arc
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(cx, cy, rad, Math.PI, Math.PI * 2); ctx.stroke();

      // Readiness arc
      const frac = Math.min(1, Math.max(0, readiness.predictedScore / 100));
      ctx.strokeStyle = readiness.predictedScore >= 80 ? '#22c55e' : (readiness.predictedScore >= 60 ? '#f59e0b' : '#ef4444');
      ctx.beginPath(); ctx.arc(cx, cy, rad, Math.PI, Math.PI + Math.PI * frac); ctx.stroke();

      // Target grade marker dot
      const tAng = Math.PI + Math.PI * Math.min(1, (coachState.targetGrade || 90) / 100);
      ctx.fillStyle = '#0284c7';
      ctx.beginPath(); ctx.arc(cx + Math.cos(tAng) * rad, cy + Math.sin(tAng) * rad, 6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.font = '900 28px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(readiness.predictedScore), cx, cy - 12);
      ctx.fillStyle = '#475569';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.fillText('חיזוי ציון מוכנות (יעד: ' + coachState.targetGrade + ')', cx, cy + 12, w - 24);
    }

    function renderPlannerTab() {
      const b = appCtx.bundle || {};
      const modes = b.studyPlanModes || [
        { planId: 'semester_steady', titleHe: 'למידה שוטפת בסמסטר (20 דק׳ ביום)', subtitleHe: 'תת-פרק חדש + 2 סרטוני חזרה + 5 שאלות שימור' },
        { planId: 'exam_sprint_14d', titleHe: 'ספרינט 14 יום למבחן 20594', subtitleHe: 'כיסוי 10 הפרקים לפי משקל במבחן + סימולציות' },
        { planId: 'weakness_rescue', titleHe: 'חיזוק פרקים חלשים בלבד', subtitleHe: 'התמקדות אוטומטית בפרקים האדומים והצהובים' }
      ];
      const courses = b.coursesCatalog7 || [{ courseNumber: '20594', titleHe: 'מערכות הפעלה', chaptersCount: 10 }];
      const weakestCh = Object.values(coachState.chapterMastery).sort((a, c) => a.scorePct - c.scorePct)[0] || { chapter: 6, scorePct: 40 };
      const sprintDayObj = (b.sprint14DaysSchedule || [])[Math.min(13, Math.max(0, (coachState.sprintDay || 1) - 1))];

      root.innerHTML =
        renderTabsBar() +
        '<div class="c9-card">' +
          '<h2 class="c9-title">בחירת קורס ויעד לימודים</h2>' +
          '<div class="c9-grid-2" style="margin-bottom:12px;">' +
            '<div><label style="font-size:12.5px;font-weight:800;display:block;margin-bottom:4px;">קורס פעיל (7 קורסים):</label>' +
              '<select id="c9-course-sel" class="c9-select">' +
                courses.map((c) => '<option value="' + escHtml(c.courseNumber) + '"' + (c.courseNumber === coachState.activeCourse ? ' selected' : '') + '>' + escHtml(c.courseNumber + ' — ' + c.titleHe) + '</option>').join('') +
              '</select></div>' +
            '<div><label style="font-size:12.5px;font-weight:800;display:block;margin-bottom:4px;">ציון יעד אישי: <span id="c9-target-val">' + coachState.targetGrade + '</span></label>' +
              '<input type="range" id="c9-target-range" min="70" max="100" step="1" value="' + coachState.targetGrade + '" style="width:100%;margin-top:8px;" /></div>' +
          '</div>' +
          '<div class="c9-grid-2">' +
            modes.map((m) =>
              '<button type="button" class="c9-plan-card' + (coachState.planId === m.planId ? ' active' : '') + '" data-plan-id="' + escHtml(m.planId) + '">' +
                '<div style="font-weight:900;font-size:14px;color:#0f172a;margin-bottom:4px;">' + escHtml(cleanText(m.titleHe)) + '</div>' +
                '<div style="font-size:12.5px;color:#475569;line-height:1.4;">' + escHtml(cleanText(m.subtitleHe)) + '</div>' +
              '</button>'
            ).join('') +
          '</div>' +
        '</div>' +
        '<div class="c9-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">' +
            '<h2 class="c9-title" style="margin:0;">המשימה היומית המומלצת שלך</h2>' +
            '<span class="c9-pill">🔥 רצף: ' + coachState.streakDays + ' ימים</span>' +
          '</div>' +
          (coachState.planId === 'exam_sprint_14d' && sprintDayObj
            ? '<p class="c9-sub"><strong>יום ' + sprintDayObj.day + ' מתוך 14:</strong> ' + escHtml(sprintDayObj.titleHe) + '</p>'
            : '<p class="c9-sub">התוכנית משלבת חומר חדש, סרטוני חזרה קצרים ושאלות שימור מפרקים קודמים (כולל פרק 1).</p>') +
          '<div class="c9-mission-row' + (coachState.dailyCompleted.subchapter ? ' done' : '') + '">' +
            '<div><strong>1. תת-פרק מומלץ היום:</strong> פרק ' + weakestCh.chapter + ' (' + escHtml(DEFAULT_CHAPTER_TITLES[weakestCh.chapter] || '') + ')</div>' +
            '<button type="button" class="c9-btn-3d" data-daily-act="subchapter">' + (coachState.dailyCompleted.subchapter ? '✓ הושלם' : 'התחל') + '</button>' +
          '</div>' +
          '<div class="c9-mission-row' + (coachState.dailyCompleted.videos ? ' done' : '') + '">' +
            '<div><strong>2. 2 סרטוני חזרה קצרים:</strong> ריענון מנגנוני הליבה לפני תרגול</div>' +
            '<button type="button" class="c9-btn-3d amber" data-daily-act="videos">' + (coachState.dailyCompleted.videos ? '✓ הושלם' : 'צפה') + '</button>' +
          '</div>' +
          '<div class="c9-mission-row' + (coachState.dailyCompleted.retention ? ' done' : '') + '">' +
            '<div><strong>3. 5 שאלות חיזוק ושימור:</strong> שליפה מפרק 1 ומהפרקים החלשים שלך</div>' +
            '<button type="button" class="c9-btn-3d green" data-daily-act="retention">' + (coachState.dailyCompleted.retention ? '✓ הושלם' : 'תרגל עכשיו') + '</button>' +
          '</div>' +
        '</div>';

      wireTabsBar();
      reg.on(root.querySelector('#c9-course-sel'), 'change', (e) => {
        coachState.activeCourse = e.target.value;
        saveCoachState(coachState);
        OpenU.EventBus.emit('coach:planUpdated', { course: coachState.activeCourse, planId: coachState.planId });
        renderPlannerTab();
      });
      reg.on(root.querySelector('#c9-target-range'), 'input', (e) => {
        coachState.targetGrade = Number(e.target.value);
        root.querySelector('#c9-target-val').textContent = String(coachState.targetGrade);
        coachState.unlockedAchievements.coach_plan_set = true;
        saveCoachState(coachState);
      });
      root.querySelectorAll('[data-plan-id]').forEach((b) => {
        reg.on(b, 'click', () => {
          coachState.planId = b.getAttribute('data-plan-id');
          coachState.unlockedAchievements.coach_plan_set = true;
          healthMetrics.lastPlanUpdateMs = Date.now();
          saveCoachState(coachState);
          OpenU.EventBus.emit('coach:planUpdated', { planId: coachState.planId, targetGrade: coachState.targetGrade });
          renderPlannerTab();
        });
      });
      root.querySelectorAll('[data-daily-act]').forEach((b) => {
        reg.on(b, 'click', () => {
          const act = b.getAttribute('data-daily-act');
          if (act === 'retention') {
            startExamSession('WEAK_RESCUE', 'practice', weakestCh.chapter);
            return;
          }
          coachState.dailyCompleted[act] = true;
          coachState.weeklyXp += 35;
          if (act === 'subchapter') OpenU.EventBus.emit('node:open', { chapter: weakestCh.chapter, source: 'w9_09_coach' });
          if (act === 'videos') OpenU.EventBus.emit('video:play', { chapter: weakestCh.chapter, source: 'w9_09_coach' });
          OpenU.EventBus.emit('xp:gained', { amount: 35, source: 'w9_09_daily_mission' });
          saveCoachState(coachState);
          renderPlannerTab();
        });
      });
    }

    function startExamSession(examId, mode, filterChapter, customQuestions, isRepair) {
      const pool = getQuestionsPool();
      let picked = [];
      let title = 'סימולציית בחינה מעורבת (10 פרקים)';

      if (Array.isArray(customQuestions) && customQuestions.length) {
        picked = customQuestions;
        title = isRepair ? 'סבב תיקון הטעויות שלי (' + picked.length + ' שאלות)' : 'תרגול ממוקד פרק ' + filterChapter;
      } else if (filterChapter) {
        picked = pool.filter((q) => Number(q.chapterId) === Number(filterChapter)).slice(0, 6);
        if (!picked.length) picked = pool.slice(0, 5);
        title = 'חיזוק ממוקד — פרק ' + filterChapter + ' (' + (DEFAULT_CHAPTER_TITLES[filterChapter] || '') + ')';
      } else if (examId && examId !== 'SMART_MIX') {
        const examsIdx = (appCtx.bundle && appCtx.bundle.examSessions36Index) || [];
        const ex = examsIdx.find((x) => x.examId === examId);
        if (ex && ex.mcqIds && ex.mcqIds.length) {
          const idSet = new Set(ex.mcqIds);
          picked = pool.filter((q) => idSet.has(q.questionId));
          title = 'מועד בחינה: ' + (ex.displayTitle || ex.moedTitle || ex.examId);
        }
        if (!picked.length) picked = pool.slice(0, 8);
      } else {
        // Smart mix: prioritizes weakest chapters + guaranteed Chapter 1 retention!
        const ch1 = pool.filter((q) => Number(q.chapterId) === 1).slice(0, 2);
        const rest = pool.filter((q) => Number(q.chapterId) !== 1).slice(0, 6);
        picked = ch1.concat(rest);
      }

      uiState.tab = 'exams';
      uiState.activeExam = {
        examId: examId || 'SMART_MIX',
        title,
        mode: mode || 'practice',
        questions: picked,
        idx: 0,
        answers: [],
        remainingSec: picked.length * 90,
        finished: false,
        isRepair: !!isRepair
      };
      renderExamsTab();
    }

    function renderExamsTab() {
      const ex = uiState.activeExam;
      const examsIdx = (appCtx.bundle && appCtx.bundle.examSessions36Index) || [];

      if (!ex) {
        root.innerHTML =
          renderTabsBar() +
          '<div class="c9-card">' +
            '<h2 class="c9-title">סימולטור 36 מועדי הבחינות של האוניברסיטה הפתוחה</h2>' +
            '<p class="c9-sub">בחרו מועד בחינה אמיתי או מבחן מעורב חכם, והחליטו בין מצב תרגול (משוב מיידי) למצב בחינת אמת עם טיימר ודוח חולשות בסיום.</p>' +
            '<label style="font-size:12.5px;font-weight:800;display:block;margin-bottom:5px;">בחירת מועד בחינה (' + (examsIdx.length || 36) + ' מועדים):</label>' +
            '<select id="c9-exam-sel" class="c9-select" style="margin-bottom:12px;">' +
              '<option value="SMART_MIX">מבחן מעורב חכם מכל 10 הפרקים (כולל שימור פרק 1)</option>' +
              examsIdx.map((item) => '<option value="' + escHtml(item.examId) + '">' + escHtml(item.displayTitle + ' (' + item.mcqCount + ' שאלות)') + '</option>').join('') +
            '</select>' +
            '<div class="c9-grid-2" style="margin-bottom:12px;">' +
              '<button type="button" class="c9-plan-card' + (uiState.examMode === 'practice' ? ' active' : '') + '" data-emode="practice"><strong>מצב תרגול</strong><div style="font-size:12px;color:#475569;margin-top:3px;">משוב והסבר מלא מיד אחרי כל שאלה</div></button>' +
              '<button type="button" class="c9-plan-card' + (uiState.examMode === 'timed_exam' ? ' active' : '') + '" data-emode="timed_exam"><strong>מצב בחינת אמת</strong><div style="font-size:12px;color:#475569;margin-top:3px;">טיימר רץ, ציון מדויק ודוח חולשות לפי פרק</div></button>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
              '<button type="button" class="c9-btn-3d green" id="c9-start-exam" style="flex:1;">התחל סימולציית בחינה ←</button>' +
              (coachState.openMistakes.length
                ? '<button type="button" class="c9-btn-3d red" id="c9-repair-open">🔧 תקן את הטעויות שלי (' + coachState.openMistakes.length + ')</button>'
                : '') +
            '</div>' +
          '</div>';

        wireTabsBar();
        reg.on(root.querySelector('#c9-exam-sel'), 'change', (e) => { uiState.selectedExamId = e.target.value; });
        root.querySelectorAll('[data-emode]').forEach((b) => reg.on(b, 'click', () => { uiState.examMode = b.getAttribute('data-emode'); renderExamsTab(); }));
        reg.on(root.querySelector('#c9-start-exam'), 'click', () => startExamSession(uiState.selectedExamId, uiState.examMode, null));
        const repBtn = root.querySelector('#c9-repair-open');
        if (repBtn) {
          reg.on(repBtn, 'click', () => {
            const pool = getQuestionsPool();
            const qs = pool.filter((q) => coachState.openMistakes.includes(q.questionId));
            startExamSession('REPAIR', 'practice', null, qs.length ? qs : pool.slice(0, 3), true);
          });
        }
        return;
      }

      if (ex.finished) {
        const rightCount = ex.answers.filter((a) => a.correct).length;
        const pct = Math.round((rightCount / Math.max(1, ex.questions.length)) * 100);
        const missedQs = ex.answers.filter((a) => !a.correct).map((a) => a.question);
        // Chapter breakdown
        const byCh = {};
        ex.answers.forEach((a) => {
          const ch = Number(a.question.chapterId || 1);
          if (!byCh[ch]) byCh[ch] = { ok: 0, tot: 0 };
          byCh[ch].tot += 1;
          if (a.correct) byCh[ch].ok += 1;
        });

        root.innerHTML =
          renderTabsBar() +
          '<div class="c9-card" style="text-align:center;">' +
            '<div style="font-size:40px;">' + (pct >= 85 ? '🏆' : pct >= 65 ? '🎯' : '💪') + '</div>' +
            '<h2 class="c9-title">דוח סיום — ' + escHtml(ex.title) + '</h2>' +
            '<div style="font-size:34px;font-weight:900;color:' + (pct >= 75 ? '#16a34a' : '#d97706') + ';margin:6px 0;">ציון: ' + pct + ' / 100</div>' +
            '<p class="c9-sub">עניתם נכון על ' + rightCount + ' מתוך ' + ex.questions.length + ' שאלות.</p>' +
            '<div style="text-align:right;margin:12px 0;">' +
              Object.keys(byCh).map((ch) => {
                const s = byCh[ch];
                const cp = Math.round((s.ok / s.tot) * 100);
                return '<div class="c9-mission-row"><span><strong>פרק ' + ch + ':</strong> ' + escHtml(DEFAULT_CHAPTER_TITLES[ch] || '') + '</span><span class="c9-pill">' + s.ok + '/' + s.tot + ' (' + cp + '%)</span></div>';
              }).join('') +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">' +
              (missedQs.length ? '<button type="button" class="c9-btn-3d red" id="c9-fix-now">🔧 תקן את הטעויות שלי עכשיו (' + missedQs.length + ')</button>' : '') +
              '<button type="button" class="c9-btn-3d green" id="c9-back-exams">חזרה לבחירת מועדים</button>' +
            '</div>' +
          '</div>';

        wireTabsBar();
        const fixBtn = root.querySelector('#c9-fix-now');
        if (fixBtn) reg.on(fixBtn, 'click', () => startExamSession('REPAIR', 'practice', null, missedQs, true));
        reg.on(root.querySelector('#c9-back-exams'), 'click', () => { uiState.activeExam = null; renderExamsTab(); });
        return;
      }

      // Active Question Screen inside Exam Simulator
      const q = ex.questions[ex.idx];
      const letters = ['א', 'ב', 'ג', 'ד'];
      let locked = false;
      const mins = Math.floor(ex.remainingSec / 60), secs = ex.remainingSec % 60;

      root.innerHTML =
        renderTabsBar() +
        '<div class="c9-card">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-bottom:10px;">' +
            '<span class="c9-pill">' + escHtml(ex.title) + '</span>' +
            '<span class="c9-pill">שאלה ' + (ex.idx + 1) + ' מתוך ' + ex.questions.length + '</span>' +
            (ex.mode === 'timed_exam' ? '<span class="c9-pill" id="c9-timer">⏱️ ' + mins + ':' + String(secs).padStart(2, '0') + '</span>' : '<span class="c9-pill">מצב תרגול</span>') +
          '</div>' +
          '<div style="font-size:15.5px;font-weight:800;line-height:1.58;margin-bottom:14px;">' + cleanText(q.prompt || q.promptHtml || '') + '</div>' +
          '<div id="c9-exam-opts">' +
            (q.options || []).map((o, i) => {
              const txt = typeof o === 'string' ? o : (o.text || o.label || '');
              return '<button type="button" class="c9-btn-3d opt" data-opt="' + i + '"><strong>' + (letters[i] || (i + 1)) + '.</strong> ' + cleanText(txt) + '</button>';
            }).join('') +
          '</div>' +
          '<div id="c9-exam-fb"></div>' +
        '</div>';

      wireTabsBar();
      if (ex.mode === 'timed_exam') {
        const timerId = reg.setInterval(() => {
          if (!uiState.activeExam || uiState.activeExam.finished) return;
          ex.remainingSec = Math.max(0, ex.remainingSec - 1);
          const tEl = root.querySelector('#c9-timer');
          if (tEl) tEl.textContent = '⏱️ ' + Math.floor(ex.remainingSec / 60) + ':' + String(ex.remainingSec % 60).padStart(2, '0');
        }, 1000);
        reg.addCleanup(() => global.clearInterval(timerId));
      }

      const optBtns = root.querySelectorAll('#c9-exam-opts button');
      optBtns.forEach((btn) => {
        reg.on(btn, 'click', () => {
          if (locked) return;
          locked = true;
          const picked = Number(btn.getAttribute('data-opt'));
          const corrIdx = typeof q.correctIndex === 'number' ? q.correctIndex : 0;
          const isOk = picked === corrIdx;
          ex.answers.push({ question: q, picked, correct: isOk });
          recordAnswerToMastery(q, isOk);
          OpenU.EventBus.emit('question:answered', { qId: q.questionId, correct: isOk, source: 'w9_09_exam_coach' });

          if (ex.mode === 'timed_exam') {
            btn.classList.add('selected');
            advanceExam();
            return;
          }
          optBtns.forEach((b, i) => {
            if (i === corrIdx) b.classList.add('correct');
            else if (i === picked && !isOk) b.classList.add('wrong');
          });
          const fb = root.querySelector('#c9-exam-fb');
          fb.innerHTML =
            '<div class="c9-feedback ' + (isOk ? 'ok' : 'err') + '">' +
              (isOk ? 'תשובה מדויקת! ' : 'לא מדויק — שימו לב להסבר: ') + cleanText(q.generalExplanation || '') +
            '</div>' +
            '<button type="button" class="c9-btn-3d green" id="c9-next-q">' + (ex.idx + 1 < ex.questions.length ? 'לשאלה הבאה ←' : 'הצג ציון ודוח חולשות ←') + '</button>';
          reg.on(root.querySelector('#c9-next-q'), 'click', advanceExam);
        });
      });

      function advanceExam() {
        if (ex.idx + 1 < ex.questions.length) {
          ex.idx += 1;
          renderExamsTab();
        } else {
          ex.finished = true;
          const rightCount = ex.answers.filter((a) => a.correct).length;
          const pct = Math.round((rightCount / Math.max(1, ex.questions.length)) * 100);
          coachState.examHistory.push({ examId: ex.examId, title: ex.title, scorePct: pct, ts: Date.now() });
          coachState.weeklyXp += Math.max(30, pct);
          if (pct >= 75) coachState.unlockedAchievements.coach_exam_pass = true;
          if (pct >= 90) coachState.unlockedAchievements.coach_exam_90 = true;
          if (ex.isRepair && coachState.openMistakes.length === 0) coachState.unlockedAchievements.coach_mistake_zero = true;
          healthMetrics.examsCompleted += 1;
          saveCoachState(coachState);
          OpenU.EventBus.emit('xp:gained', { amount: Math.max(30, pct), source: 'w9_09_exam_complete' });
          renderExamsTab();
        }
      }
    }

    function renderHeatmapTab() {
      const readiness = computeReadinessScore(coachState, appCtx.bundle);
      const dueChapters = [];
      for (let ch = 1; ch <= 10; ch++) {
        const m = coachState.chapterMastery[ch] || { scorePct: 40 };
        if (m.scorePct < 80) dueChapters.push({ ch, scorePct: m.scorePct });
      }

      root.innerHTML =
        renderTabsBar() +
        '<div class="c9-card">' +
          '<h2 class="c9-title">רדאר מוכנות למבחן וחיזוי ציון</h2>' +
          '<div class="c9-canvas-box"><canvas class="c9-canvas" id="c9-gauge-canvas"></canvas></div>' +
          '<p class="c9-sub" style="text-align:center;">' +
            (readiness.gapToTarget === 0
              ? 'מעולה! עמדתם בציון היעד האישי שלכם (' + coachState.targetGrade + ').'
              : 'חסרות לכם עוד ' + readiness.gapToTarget + ' נקודות לציון היעד (' + coachState.targetGrade + ') — לחצו על פרק אדום או צהוב במפת החום לחיזוק מיידי!') +
          '</p>' +
        '</div>' +
        '<div class="c9-card">' +
          '<h2 class="c9-title">מפת חום אקדמית של 10 הפרקים (לחצו לתרגול ממוקד)</h2>' +
          '<div class="c9-heatmap-grid">' +
            Array.from({ length: 10 }, (_, idx) => {
              const ch = idx + 1;
              const m = coachState.chapterMastery[ch] || { scorePct: 40 };
              const cls = m.scorePct >= 80 ? 'green' : (m.scorePct >= 55 ? 'amber' : 'red');
              const statusTxt = cls === 'green' ? 'שליטה מלאה' : (cls === 'amber' ? 'דורש חזרה' : 'סיכון במבחן');
              return '<button type="button" class="c9-heat-cell ' + cls + '" data-heat-ch="' + ch + '">' +
                '<div class="c9-heat-num">פרק ' + ch + '</div>' +
                '<div class="c9-heat-pct">' + m.scorePct + '%</div>' +
                '<div class="c9-heat-name">' + statusTxt + '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="c9-card">' +
          '<h2 class="c9-title">תור חיזוק זיכרון חכם להיום</h2>' +
          (dueChapters.length
            ? dueChapters.slice(0, 3).map((d) =>
                '<div class="c9-mission-row"><span><strong>פרק ' + d.ch + ':</strong> ' + escHtml(DEFAULT_CHAPTER_TITLES[d.ch] || '') + ' (' + d.scorePct + '%)</span>' +
                '<button type="button" class="c9-btn-3d amber" data-rescue-ch="' + d.ch + '">חזק עכשיו</button></div>'
              ).join('')
            : '<p class="c9-sub">כל 10 הפרקים בירוק! מומלץ לבצע סימולציית מועד מלאה לשמירה על חדות.</p>') +
        '</div>';

      wireTabsBar();
      const cvs = root.querySelector('#c9-gauge-canvas');
      if (cvs) {
        drawReadinessGauge(cvs, readiness);
        reg.raf(() => { if (cvs.isConnected) drawReadinessGauge(cvs, readiness); });
      }
      root.querySelectorAll('[data-heat-ch], [data-rescue-ch]').forEach((b) => {
        reg.on(b, 'click', () => {
          const ch = Number(b.getAttribute('data-heat-ch') || b.getAttribute('data-rescue-ch'));
          startExamSession('CHAPTER_' + ch, 'practice', ch);
        });
      });
    }

    function renderLeagueTab() {
      const league = getLeagueForXp(coachState.weeklyXp);
      const achs = (appCtx.bundle && appCtx.bundle.coachAchievements) || [
        { id: 'coach_plan_set', titleHe: 'מתכנן אסטרטגי', descHe: 'בחירת תוכנית לימודים וציון יעד', xpBonus: 40 },
        { id: 'coach_exam_pass', titleHe: 'עובר בחינת אמת', descHe: 'סיום סימולציית בחינה בציון 75+', xpBonus: 150 },
        { id: 'coach_exam_90', titleHe: 'הצטיינות במועד בחינה', descHe: 'ציון 90 ומעלה בסימולציית מועד', xpBonus: 250 }
      ];
      root.innerHTML =
        renderTabsBar() +
        '<div class="c9-card" style="text-align:center;">' +
          '<div style="font-size:42px;">' + league.current.badge + '</div>' +
          '<h2 class="c9-title">' + escHtml(league.current.nameHe) + '</h2>' +
          '<p class="c9-sub">ניקוד שבועי: <strong>' + coachState.weeklyXp + ' XP</strong>' +
            (league.next ? ' • עוד ' + Math.max(0, league.next.min - coachState.weeklyXp) + ' XP ל' + escHtml(league.next.nameHe) : ' • הגעתם לפסגת הליגה!') +
          '</p>' +
        '</div>' +
        '<div class="c9-card">' +
          '<h2 class="c9-title">הישגי מאמן הבחינות</h2>' +
          achs.map((a) => {
            const ok = !!coachState.unlockedAchievements[a.id];
            return '<div class="c9-mission-row' + (ok ? ' done' : '') + '">' +
              '<div><strong>' + (ok ? '🏆 ' : '🔒 ') + escHtml(a.titleHe) + '</strong><div style="font-size:12.5px;color:#475569;">' + escHtml(a.descHe) + '</div></div>' +
              '<span class="c9-pill">+' + a.xpBonus + ' XP</span>' +
            '</div>';
          }).join('') +
        '</div>';
      wireTabsBar();
    }

    function render() {
      if (uiState.tab === 'exams') renderExamsTab();
      else if (uiState.tab === 'heatmap') renderHeatmapTab();
      else if (uiState.tab === 'league') renderLeagueTab();
      else renderPlannerTab();
    }

    render();

    return {
      getState() { return Object.assign({}, coachState); },
      openTab(tabId) { uiState.tab = tabId; render(); },
      startChapterRescue(ch) { startExamSession('CHAPTER_' + ch, 'practice', ch); },
      cleanup() {
        reg.destroy();
        activeRegistries.delete(reg);
        healthMetrics.mountedInstances = Math.max(0, healthMetrics.mountedInstances - 1);
      }
    };
  }

  function init(appContext) {
    appCtx = Object.assign({}, appCtx, appContext || {});
    injectCoachStyles();
    healthMetrics.initialized = true;
    // Sync external question answers into mastery automatically
    OpenU.EventBus.on('question:answered', (ev) => {
      if (ev && ev.source !== 'w9_09_exam_coach' && ev.chapterId) {
        recordAnswerToMastery({ questionId: ev.qId || ev.questionId, chapterId: ev.chapterId }, !!ev.correct);
      }
    });
    OpenU.EventBus.on('mcq:validated', (ev) => {
      if (ev && ev.source !== 'w9_09_exam_coach') {
        const ch = ev.chapterId || ev.chapter || 1;
        recordAnswerToMastery({ questionId: ev.qId || ev.questionId || 'mcq_ext', chapterId: ch }, !!(ev.isCorrect !== undefined ? ev.isCorrect : ev.correct));
      }
    });
    return OpenU.Wave9.SmartCurriculumAndExamCoach;
  }

  function cleanup() {
    activeRegistries.forEach((r) => r.destroy());
    activeRegistries.clear();
    healthMetrics.mountedInstances = 0;
  }

  function getHealthStatus() {
    return Object.assign({
      version: '9.0.0',
      agentId: 'w9_09',
      status: 'HEALTHY',
      activeCourse: coachState.activeCourse,
      planId: coachState.planId,
      openMistakesCount: coachState.openMistakes.length,
      readiness: computeReadinessScore(coachState, appCtx.bundle)
    }, healthMetrics);
  }


  function getMasteryMap() {
    const out = {};
    const chMap = (coachState && coachState.chapterMastery) || {};
    for (let ch = 1; ch <= 10; ch++) {
      const rec = chMap[ch] || chMap[String(ch)];
      const pct = rec && typeof rec.accuracy === 'number' ? rec.accuracy : (rec && rec.total ? Math.round((rec.correct / rec.total) * 100) : 0);
      const tier = pct >= 80 ? 'gold' : (pct >= 55 ? 'silver' : 'active');
      out[String(ch)] = tier;
      out[ch + '.1'] = tier;
    }
    return out;
  }

  OpenU.Wave9.SmartCurriculumAndExamCoach = {
    version: '9.0.0',
    agentId: 'w9_09',
    init,
    mount,
    cleanup,
    getHealthStatus,
    scheduleMemoryCard,
    computeRetrievability,
    computeReadinessScore: () => computeReadinessScore(coachState, appCtx.bundle),
    getMasteryMap
  };
})(typeof window !== 'undefined' ? window : globalThis);
