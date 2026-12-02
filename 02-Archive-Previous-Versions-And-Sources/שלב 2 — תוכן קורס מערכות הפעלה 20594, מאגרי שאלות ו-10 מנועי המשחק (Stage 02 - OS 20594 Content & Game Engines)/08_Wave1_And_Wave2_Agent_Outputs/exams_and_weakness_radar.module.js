/**
 * OpenU Quest (20594) — Agent 11: Exam Simulator, MasteryTracker, 10-Axis Radar & 5-Min Rescue Engine
 * File: exams_and_weakness_radar.module.js
 * Exports:
 *   - MasteryTracker
 *   - MistakeBank
 *   - ExamsAndWeaknessRadarEngine
 * Also registers under window.OpenU.ExamsAndWeaknessRadarEngine & window.ExamsAndWeaknessRadarEngine
 */

const CHAPTER_LABELS_10 = [
  { id: 1, short: '1. מבוא', full: 'פרק 1: מבוא למערכות הפעלה' },
  { id: 2, short: '2. תהליכים', full: 'פרק 2: תהליכים, תהליכונים וסנכרון' },
  { id: 3, short: '3. זיכרון', full: 'פרק 3: ניהול זיכרון ודפדוף' },
  { id: 4, short: '4. קבצים', full: 'פרק 4: מערכות קבצים' },
  { id: 5, short: '5. קלט/פלט', full: 'פרק 5: קלט/פלט (I/O) ודיסקים' },
  { id: 6, short: '6. קיפאון', full: 'פרק 6: קיפאון (Deadlock)' },
  { id: 7, short: '7. וירטואליזציה', full: 'פרק 7: וירטואליזציה וענן' },
  { id: 8, short: '8. מרובי מעבדים', full: 'פרק 8: מערכות מרובות מעבדים' },
  { id: 9, short: '9. הגנה', full: 'פרק 9: מנגנוני הגנה ואבטחה' },
  { id: 10, short: '10. לינוקס/xv6', full: 'פרק 10: לינוקס, xv6 ו-Docker' }
];

const STORAGE_KEY_MASTERY = 'openu_20594_mastery_tracker_v1';
const STORAGE_KEY_MISTAKES = 'openu_20594_mistake_bank_v1';

function safeStorageGet(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota/sandbox errors
  }
}

/**
 * MasteryTracker:
 * Tracks granular successes and failures across all 58+ subchapters (1.1–10.7)
 * and computes per-subchapter, per-chapter (1–10), and overall Exam Readiness Score (0%–100%).
 */
export class MasteryTracker {
  constructor(subchapterCatalog = {}) {
    this.subchapterCatalog = subchapterCatalog;
    this.subchapterIds = Object.keys(subchapterCatalog);
    this.stats = safeStorageGet(STORAGE_KEY_MASTERY, {});
    this.ensureAllSubchapters();
  }

  ensureAllSubchapters() {
    for (const scId of this.subchapterIds) {
      if (!this.stats[scId]) {
        this.stats[scId] = { attempts: 0, successes: 0, failures: 0, streak: 0, lastUpdated: null };
      }
    }
  }

  recordAttempt(subchapterIds = [], isCorrect) {
    const now = Date.now();
    const list = Array.isArray(subchapterIds) && subchapterIds.length ? subchapterIds : [];
    for (const scId of list) {
      if (!this.stats[scId]) {
        this.stats[scId] = { attempts: 0, successes: 0, failures: 0, streak: 0, lastUpdated: null };
      }
      const entry = this.stats[scId];
      entry.attempts += 1;
      if (isCorrect) {
        entry.successes += 1;
        entry.streak += 1;
      } else {
        entry.failures += 1;
        entry.streak = 0;
      }
      entry.lastUpdated = now;
    }
    safeStorageSet(STORAGE_KEY_MASTERY, this.stats);
  }

  getSubchapterMastery(scId) {
    const e = this.stats[scId];
    if (!e || e.attempts === 0) return null; // Untested
    const rawRatio = e.successes / e.attempts;
    const streakBonus = Math.min(0.15, e.streak * 0.05);
    return Math.min(100, Math.round((rawRatio * 0.85 + streakBonus) * 100));
  }

  getChapterMastery(chapterId) {
    const prefix = `${chapterId}.`;
    const matching = this.subchapterIds.filter(id => id.startsWith(prefix));
    if (!matching.length) return 0;

    let testedSum = 0;
    let testedCount = 0;
    for (const scId of matching) {
      const m = this.getSubchapterMastery(scId);
      if (m !== null) {
        testedSum += m;
        testedCount += 1;
      }
    }
    if (testedCount === 0) return 0;
    const avgTested = testedSum / testedCount;
    const coverageFactor = Math.min(1, testedCount / Math.max(1, matching.length * 0.6));
    return Math.round(avgTested * (0.45 + 0.55 * coverageFactor));
  }

  getAllChapterScores() {
    return CHAPTER_LABELS_10.map(ch => ({
      ...ch,
      score: this.getChapterMastery(ch.id)
    }));
  }

  getExamReadinessScore() {
    const scores = this.getAllChapterScores();
    const sum = scores.reduce((acc, s) => acc + s.score, 0);
    return Math.round(sum / scores.length);
  }

  getWeakestChapters(limit = 3) {
    return this.getAllChapterScores()
      .slice()
      .sort((a, b) => a.score - b.score)
      .slice(0, limit);
  }

  getTestedSubchapterCount() {
    return this.subchapterIds.filter(id => this.stats[id] && this.stats[id].attempts > 0).length;
  }

  seedDemoProfile() {
    const sample = {
      '1.1': { attempts: 4, successes: 4, failures: 0, streak: 4 },
      '1.6': { attempts: 3, successes: 3, failures: 0, streak: 3 },
      '2.1': { attempts: 5, successes: 4, failures: 1, streak: 2 },
      '2.3': { attempts: 6, successes: 3, failures: 3, streak: 0 },
      '3.2': { attempts: 4, successes: 3, failures: 1, streak: 1 },
      '3.4': { attempts: 5, successes: 2, failures: 3, streak: 0 },
      '4.2': { attempts: 3, successes: 2, failures: 1, streak: 1 },
      '5.4': { attempts: 4, successes: 3, failures: 1, streak: 2 },
      '6.5': { attempts: 5, successes: 1, failures: 4, streak: 0 },
      '7.6': { attempts: 3, successes: 2, failures: 1, streak: 1 },
      '8.1.3': { attempts: 3, successes: 2, failures: 1, streak: 1 },
      '9.2.2': { attempts: 2, successes: 2, failures: 0, streak: 2 },
      '10.4': { attempts: 4, successes: 3, failures: 1, streak: 2 }
    };
    this.ensureAllSubchapters();
    for (const [k, v] of Object.entries(sample)) {
      this.stats[k] = { ...v, lastUpdated: Date.now() };
    }
    safeStorageSet(STORAGE_KEY_MASTERY, this.stats);
  }

  reset() {
    this.stats = {};
    this.ensureAllSubchapters();
    safeStorageSet(STORAGE_KEY_MASTERY, this.stats);
  }
}

/**
 * MistakeBank:
 * Automatically records failed workout steps and removes them ONLY after
 * 2 consecutive correct answers (consecutiveCorrect >= 2).
 */
export class MistakeBank {
  constructor() {
    this.items = safeStorageGet(STORAGE_KEY_MISTAKES, {});
  }

  recordMistake(workout, stepIndex) {
    const key = `${workout.workoutId}::${stepIndex}`;
    const existing = this.items[key];
    this.items[key] = {
      key,
      workoutId: workout.workoutId,
      workoutTitle: workout.title,
      chapterId: workout.chapterId,
      subchapterIds: workout.subchapterIds || [],
      stepIndex,
      stepTitle: (workout.steps && workout.steps[stepIndex] && workout.steps[stepIndex].stepTitle) || `שלב ${stepIndex + 1}`,
      mistakeCount: existing ? existing.mistakeCount + 1 : 1,
      consecutiveCorrect: 0,
      lastMistakeAt: Date.now()
    };
    safeStorageSet(STORAGE_KEY_MISTAKES, this.items);
  }

  recordCorrect(workoutId, stepIndex) {
    const key = `${workoutId}::${stepIndex}`;
    const item = this.items[key];
    if (!item) return { graduated: false, item: null };

    item.consecutiveCorrect += 1;
    if (item.consecutiveCorrect >= 2) {
      delete this.items[key];
      safeStorageSet(STORAGE_KEY_MISTAKES, this.items);
      return { graduated: true, item };
    }
    safeStorageSet(STORAGE_KEY_MISTAKES, this.items);
    return { graduated: false, item };
  }

  getActiveMistakes() {
    return Object.values(this.items).sort((a, b) => b.lastMistakeAt - a.lastMistakeAt);
  }

  clearAll() {
    this.items = {};
    safeStorageSet(STORAGE_KEY_MISTAKES, this.items);
  }
}

/**
 * ExamsAndWeaknessRadarEngine:
 * Upgraded interactive exam workouts arena + 10-Axis SVG Radar (#ffffff) +
 * Multi-axis filters (date/semester, topic/chapter, difficulty) + 5-Min Rescue Session.
 */
export class ExamsAndWeaknessRadarEngine {
  constructor(bundleData, options = {}) {
    this.bundle = bundleData || {};
    this.workouts = this.bundle.workouts || [];
    this.mastery = new MasteryTracker(this.bundle.subchapterCatalog || {});
    this.mistakeBank = new MistakeBank();
    this.callbacks = options.callbacks || {};

    this.activeWorkout = null;
    this.unlockedStepIndex = 0;
    this.completedSteps = new Set();
    this.hintActivated = false;
    this.xpEarned = 0;

    // Rescue Session State
    this.rescueSession = {
      active: false,
      queue: [],
      currentIdx: 0,
      remainingSec: 300,
      timerId: null,
      graduatedCount: 0
    };
  }

  static getDifficulty(workout) {
    const pts = Number(workout.points || 0);
    const stepsLen = (workout.steps || []).length;
    if (workout.questionType === 'open_major' || pts >= 20 || stepsLen >= 4) return 'hard';
    if (pts >= 10 || stepsLen === 3) return 'medium';
    return 'easy';
  }

  static getDifficultyLabel(diff) {
    if (diff === 'hard') return 'אתגר (בחינה מורכבת)';
    if (diff === 'medium') return 'בינוני';
    return 'בסיסי / קצר';
  }

  filterWorkouts({ semester = 'ALL', chapterId = 'ALL', difficulty = 'ALL', search = '' } = {}) {
    const q = String(search || '').trim().toLowerCase();
    return this.workouts.filter(w => {
      if (semester !== 'ALL') {
        if (semester === 'PRACTICE') {
          if (w.questionType !== 'practice_workout') return false;
        } else if (w.semester !== semester) {
          return false;
        }
      }
      if (chapterId !== 'ALL' && Number(w.chapterId) !== Number(chapterId)) return false;
      if (difficulty !== 'ALL' && ExamsAndWeaknessRadarEngine.getDifficulty(w) !== difficulty) return false;
      if (q) {
        const hay = `${w.title || ''} ${w.cleanPromptText || ''} ${(w.subchapterIds || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  pickRandomWorkout(filters = {}) {
    const pool = this.filterWorkouts(filters);
    if (!pool.length) return null;
    const idx = Math.floor(Math.random() * pool.length);
    return pool[idx];
  }

  getSvgForWorkout(workout) {
    if (workout.whiteSvgDiagram) return workout.whiteSvgDiagram;
    const key = String(workout.svgDomainKey || workout.chapterId || '2');
    const map = (this.bundle && this.bundle.domainWhiteSvgs) || {};
    return map[key] || map['2'] || '';
  }

  loadWorkout(workoutId, containerEl, targetStepIdx = 0) {
    const found = this.workouts.find(w => w.workoutId === workoutId);
    if (!found) return null;
    this.activeWorkout = found;
    this.unlockedStepIndex = Math.max(0, targetStepIdx);
    this.completedSteps = new Set();
    this.hintActivated = false;
    if (containerEl) this.renderActiveWorkout(containerEl);
    return found;
  }

  triggerSmartHint(containerEl) {
    if (!this.activeWorkout) return;
    const targetIdx = this.activeWorkout.hintJumpStepIndex ?? 1;
    if (this.unlockedStepIndex < targetIdx) {
      this.unlockedStepIndex = targetIdx;
    }
    this.hintActivated = true;
    if (containerEl) {
      this.renderActiveWorkout(containerEl);
      setTimeout(() => {
        const el = containerEl.querySelector(`[data-step-card="${targetIdx}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }

  submitStepAnswer(stepIndex, value, containerEl) {
    if (!this.activeWorkout) return { isCorrect: false };
    const step = this.activeWorkout.steps[stepIndex];
    if (!step) return { isCorrect: false };

    let isCorrect = false;
    if (step.interactionType === 'numeric_input') {
      const numVal = parseFloat(String(value).trim());
      isCorrect = !isNaN(numVal) && Math.abs(numVal - Number(step.expectedValue)) < 0.01;
    } else {
      isCorrect = Number(value) === Number(step.correctIndex ?? 0);
    }

    this.mastery.recordAttempt(this.activeWorkout.subchapterIds || [], isCorrect);

    let mistakeStatus = { graduated: false, item: null };
    if (isCorrect) {
      mistakeStatus = this.mistakeBank.recordCorrect(this.activeWorkout.workoutId, stepIndex);
      if (mistakeStatus.graduated && this.rescueSession.active) {
        this.rescueSession.graduatedCount += 1;
      }
      const firstTime = !this.completedSteps.has(stepIndex);
      this.completedSteps.add(stepIndex);
      if (stepIndex + 1 < this.activeWorkout.steps.length && this.unlockedStepIndex <= stepIndex) {
        this.unlockedStepIndex = stepIndex + 1;
      }
      if (firstTime) this.xpEarned += 25;
      if (containerEl) this.renderActiveWorkout(containerEl);
    } else {
      this.mistakeBank.recordMistake(this.activeWorkout, stepIndex);
      if (containerEl) {
        const feedbackEl = containerEl.querySelector(`[data-step-feedback="${stepIndex}"]`);
        const expEl = containerEl.querySelector(`[data-step-explanation="${stepIndex}"]`);
        if (feedbackEl) {
          feedbackEl.className = 'mt-2.5 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium';
          feedbackEl.innerHTML = `❌ לא מדויק — נשמר ב<strong>בנק הטעויות האישי</strong> (נדרשות 2 הצלחות רצופות למחיקה). <strong>רמז:</strong> ${step.hintText || 'בדוק את נתוני השאלה ונסה שנית.'}`;
        }
        if (expEl) expEl.classList.remove('hidden');
      }
    }

    if (this.callbacks.onAnalyticsUpdated) {
      this.callbacks.onAnalyticsUpdated({
        isCorrect,
        mistakeStatus,
        readiness: this.mastery.getExamReadinessScore(),
        xpEarned: this.xpEarned
      });
    }
    return { isCorrect, mistakeStatus };
  }

  /**
   * Renders the 10-Axis Spider/Radar Chart in SVG on a pure #ffffff background.
   */
  renderSpiderRadarSvg(containerEl, onChapterClick) {
    if (!containerEl) return;
    const scores = this.mastery.getAllChapterScores();
    const size = 340;
    const cx = 170;
    const cy = 165;
    const maxR = 105;
    const n = scores.length;

    const polar = (idx, pct) => {
      const angle = (-Math.PI / 2) + (idx * 2 * Math.PI / n);
      const r = (pct / 100) * maxR;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
        lx: cx + (maxR + 28) * Math.cos(angle),
        ly: cy + (maxR + 22) * Math.sin(angle)
      };
    };

    const rings = [20, 40, 60, 80, 100].map(pct => {
      const pts = scores.map((_, i) => {
        const p = polar(i, pct);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="#e2e8f0" stroke-width="1" />`;
    }).join('');

    const axes = scores.map((_, i) => {
      const p = polar(i, 100);
      return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1" />`;
    }).join('');

    const dataPts = scores.map((s, i) => {
      const p = polar(i, Math.max(8, s.score)); // minimal 8% dot visibility
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');

    const nodes = scores.map((s, i) => {
      const p = polar(i, Math.max(8, s.score));
      const color = s.score >= 70 ? '#059669' : (s.score >= 40 ? '#0284c7' : '#e11d48');
      return `
        <g class="cursor-pointer" data-radar-ch="${s.id}">
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="${color}" stroke="#ffffff" stroke-width="1.5" />
          <text x="${p.lx.toFixed(1)}" y="${p.ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-family="Heebo, sans-serif" font-size="10" font-weight="800" fill="#1e293b">${s.short} (${s.score}%)</text>
        </g>`;
    }).join('');

    containerEl.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;width:100%;max-width:380px;height:auto;display:block;margin:0 auto;">
        <rect width="${size}" height="${size}" rx="16" fill="#ffffff" />
        ${rings}
        ${axes}
        <polygon points="${dataPts}" fill="rgba(79, 70, 229, 0.22)" stroke="#4f46e5" stroke-width="2.5" stroke-linejoin="round" />
        ${nodes}
      </svg>`;

    if (onChapterClick) {
      containerEl.querySelectorAll('[data-radar-ch]').forEach(g => {
        g.addEventListener('click', () => onChapterClick(Number(g.getAttribute('data-radar-ch'))));
      });
    }
  }

  /**
   * Builds a focused 5-minute Rescue Session prioritizing Mistake Bank items
   * and weakest chapters on the 10-axis radar.
   */
  buildRescueQueue(maxItems = 5) {
    const queue = [];
    const seen = new Set();

    // 1. Prioritize active mistakes
    for (const m of this.mistakeBank.getActiveMistakes()) {
      const w = this.workouts.find(x => x.workoutId === m.workoutId);
      if (w && !seen.has(w.workoutId)) {
        seen.add(w.workoutId);
        queue.push({ workout: w, focusStepIndex: m.stepIndex, reason: `תיקון טעות (${m.consecutiveCorrect}/2 הצלחות)` });
      }
      if (queue.length >= maxItems) break;
    }

    // 2. Fill remaining slots from weakest chapters
    if (queue.length < maxItems) {
      const weakest = this.mastery.getWeakestChapters(4);
      for (const ch of weakest) {
        const candidates = this.filterWorkouts({ chapterId: ch.id });
        for (const w of candidates) {
          if (!seen.has(w.workoutId)) {
            seen.add(w.workoutId);
            queue.push({ workout: w, focusStepIndex: 0, reason: `חיזוק ${ch.short} (${ch.score}%)` });
            break;
          }
        }
        if (queue.length >= maxItems) break;
      }
    }
    return queue;
  }

  renderActiveWorkout(containerEl) {
    if (!containerEl || !this.activeWorkout) return;
    const w = this.activeWorkout;
    const svgHtml = this.getSvgForWorkout(w);
    const diff = ExamsAndWeaknessRadarEngine.getDifficulty(w);
    const diffLabel = ExamsAndWeaknessRadarEngine.getDifficultyLabel(diff);

    const subBadges = (w.subchapterIds || []).map(sc => {
      const scName = (this.bundle.subchapterCatalog && this.bundle.subchapterCatalog[sc]) || '';
      return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 text-sky-800 border border-sky-200" title="${scName}">תת-פרק ${sc}</span>`;
    }).join(' ');

    const codeHtml = (w.codeBlocks || []).map(cb =>
      `<pre dir="ltr" class="mt-3 p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-700">${cb.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`
    ).join('');

    const stepsHtml = (w.steps || []).map((st, idx) => {
      const isUnlocked = idx <= this.unlockedStepIndex || this.completedSteps.has(idx);
      const isDone = this.completedSteps.has(idx);
      const isHintTarget = idx === (w.hintJumpStepIndex ?? 1);

      let inputControlHtml = '';
      if (st.interactionType === 'numeric_input') {
        inputControlHtml = `
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <input type="number" step="any" data-step-input="${idx}" value="${isDone ? st.expectedValue : ''}"
              placeholder="הזן ערך..." class="px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono w-36" dir="ltr" />
            <span class="text-xs text-slate-600 font-medium">${st.unitLabel || ''}</span>
            <button type="button" data-step-submit="${idx}" class="px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm">
              בדוק שלב ${idx + 1}
            </button>
          </div>`;
      } else {
        const opts = (st.options || []).map((opt, oIdx) => {
          const selectedClass = isDone && oIdx === (st.correctIndex ?? 0)
            ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800';
          return `<button type="button" data-step-choice="${idx}" data-choice-idx="${oIdx}"
            class="w-full text-right p-3 rounded-xl border ${selectedClass} text-xs leading-relaxed transition flex items-start gap-2.5">
            <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-bold text-[11px] shrink-0 mt-0.5">${['א','ב','ג','ד'][oIdx] || (oIdx + 1)}</span>
            <span class="flex-1">${opt}</span>
          </button>`;
        }).join('');
        inputControlHtml = `<div class="mt-3 space-y-2">${opts}</div>`;
      }

      const expLinesHtml = (st.explanationLines || []).map(ln => `<li class="leading-relaxed">${ln}</li>`).join('');

      return `
        <div data-step-card="${idx}" class="rounded-2xl border ${isDone ? 'border-emerald-300 bg-emerald-50/30' : (isHintTarget && this.hintActivated ? 'border-amber-400 bg-amber-50/40 ring-2 ring-amber-300' : 'border-slate-200 bg-white')} p-4 shadow-sm transition">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold ${isDone ? 'bg-emerald-600 text-white' : (isUnlocked ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-500')}">
                ${isDone ? '✓' : (idx + 1)}
              </span>
              <h4 class="text-sm font-extrabold text-slate-900">${st.stepTitle}</h4>
            </div>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${isDone ? 'bg-emerald-100 text-emerald-800' : (isUnlocked ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-500')}">
              ${isDone ? '+25 XP הושלם' : (isUnlocked ? 'פעיל' : 'נעול עד השלב הקודם')}
            </span>
          </div>
          ${isHintTarget && this.hintActivated ? `
            <div class="mt-2.5 p-3 rounded-xl bg-amber-100/80 border border-amber-300 text-amber-950 text-xs leading-relaxed">
              <strong>💡 רמז חכם (קפיצה לשלב 2):</strong> ${w.smartHintBanner || st.hintText}
            </div>` : ''}
          <div class="${isUnlocked ? 'mt-2.5' : 'mt-2 opacity-60 pointer-events-none'}">
            <p class="text-xs font-bold text-slate-700">${st.actionPrompt}</p>
            ${inputControlHtml}
            <div data-step-feedback="${idx}" class="${isDone ? 'mt-2.5 p-2.5 rounded-lg bg-emerald-100/70 border border-emerald-300 text-emerald-900 text-xs font-bold' : 'hidden'}">
              ${isDone ? '✅ תשובה מדויקת! הסבר השלב:' : ''}
            </div>
            <div data-step-explanation="${idx}" class="${isDone ? 'mt-3' : 'hidden'} p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
              <div class="font-extrabold text-slate-900 mb-1.5">הסבר מודרך (תתי-פרקים ${(w.subchapterIds || []).join(', ')}):</div>
              <ul class="list-disc pr-4 space-y-1">${expLinesHtml}</ul>
            </div>
          </div>
        </div>`;
    }).join('');

    containerEl.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap items-center gap-1.5">
              ${subBadges}
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">${diffLabel}</span>
            </div>
            <span class="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">${w.readingTimeBadge || ''}</span>
          </div>
          <h3 class="text-base font-black text-slate-900 leading-snug">${w.title}</h3>
          <div class="mt-3 text-xs text-slate-800 leading-relaxed whitespace-pre-line bg-slate-50 p-3.5 rounded-xl border border-slate-200">${w.cleanPromptText}</div>
          ${codeHtml}
          <div class="mt-3">${svgHtml}</div>
          <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <button type="button" data-action="smart-hint"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-sm transition">
              💡 רמז חכם (קפוץ לשלב 2)
            </button>
            <button type="button" data-action="unlock-all-steps"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
              🔓 פתח את כל ${w.steps.length} השלבים
            </button>
          </div>
        </div>
        <div class="space-y-3">${stepsHtml}</div>
      </div>`;

    const hintBtn = containerEl.querySelector('[data-action="smart-hint"]');
    if (hintBtn) hintBtn.addEventListener('click', () => this.triggerSmartHint(containerEl));

    const unlockAllBtn = containerEl.querySelector('[data-action="unlock-all-steps"]');
    if (unlockAllBtn) {
      unlockAllBtn.addEventListener('click', () => {
        this.unlockedStepIndex = this.activeWorkout.steps.length - 1;
        this.activeWorkout.steps.forEach((_, idx) => this.completedSteps.add(idx));
        this.renderActiveWorkout(containerEl);
      });
    }

    containerEl.querySelectorAll('[data-step-submit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-step-submit'));
        const inp = containerEl.querySelector(`[data-step-input="${idx}"]`);
        if (inp) this.submitStepAnswer(idx, inp.value, containerEl);
      });
    });

    containerEl.querySelectorAll('[data-step-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-step-choice'));
        const choiceIdx = Number(btn.getAttribute('data-choice-idx'));
        this.submitStepAnswer(idx, choiceIdx, containerEl);
      });
    });
  }
}

if (typeof window !== 'undefined') {
  window.OpenU = window.OpenU || {};
  window.OpenU.MasteryTracker = MasteryTracker;
  window.OpenU.MistakeBank = MistakeBank;
  window.OpenU.ExamsAndWeaknessRadarEngine = ExamsAndWeaknessRadarEngine;
  window.ExamsAndWeaknessRadarEngine = ExamsAndWeaknessRadarEngine;
}
