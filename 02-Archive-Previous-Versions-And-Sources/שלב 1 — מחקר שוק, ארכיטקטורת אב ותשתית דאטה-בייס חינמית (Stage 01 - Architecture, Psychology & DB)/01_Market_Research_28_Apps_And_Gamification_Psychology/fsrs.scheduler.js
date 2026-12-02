/**
 * OpenU Quest — FSRS v4.5/v5 (Free Spaced Repetition Scheduler) Engine
 * File: src/core/fsrs.scheduler.js
 * Grounded in Jarrett Ye's FSRS algorithm (https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler)
 * Models memory state per concept/question across 3 DSR variables:
 *   - D (Difficulty): [1.0, 10.0]
 *   - S (Stability): days until Retrievability R drops from 100% to 90%
 *   - R (Retrievability): probability of recall at elapsed time t days
 */

export const FSRS_DEFAULT_WEIGHTS = [
  0.4072, 1.1829, 3.1262, 15.4722, // w0..w3: Initial Stability S0 for ratings 1..4 (Again, Hard, Good, Easy)
  7.2102, 0.5316, 1.0651, 0.0234,  // w4..w7: Initial Difficulty D0 & Difficulty update weights
  1.6160, 0.1544, 1.0824,          // w8..w10: Recall Stability S'_r growth weights
  1.9813, 0.0953, 0.2975, 2.2042,  // w11..w14: Forget/Lapse Stability S'_f weights
  0.2407, 2.9466,                  // w15..w16: Hard penalty & Easy bonus multipliers
  0.5034, 0.6567                   // w17..w18: Short-term stability adjustments
];

export const FSRS_RATING = {
  AGAIN: 1, // שגיאה במשחק / שכחתי
  HARD: 2,  // מענה נכון לאחר רמז או זמן ארוך
  GOOD: 3,  // מענה נכון בקצב תקין
  EASY: 4   // שליפה מיידית ב-Speed Blitz ללא טעויות
};

export const OS_MASTERY_STATE = {
  NEW: { id: 'new', label: 'New (טרם נלמד)', color: '#94a3b8', badge: '⚪ New' },
  BLOCKED: { id: 'blocked', label: 'Blocked (דורש חילוץ FSRS)', color: '#f97316', badge: '🟠 Blocked' },
  READY: { id: 'ready', label: 'Ready (נלמד ראשונית)', color: '#eab308', badge: '🟡 Ready' },
  RUNNING: { id: 'running', label: 'Running (שליטה פעילה)', color: '#10b981', badge: '🟢 Running' },
  KERNEL_MASTER: { id: 'kernel_master', label: 'Kernel Master (שליטה מלאה למבחן)', color: '#2563eb', badge: '🔵 Kernel Master' }
};

export class FSRSScheduler {
  /**
   * @param {Object} options
   * @param {number} [options.requestRetention=0.90] - Target retrievability R_target (default 90%)
   * @param {number} [options.maximumInterval=365] - Max scheduled interval in days
   * @param {number[]} [options.w=FSRS_DEFAULT_WEIGHTS] - 19 FSRS model weights
   */
  constructor(options = {}) {
    this.requestRetention = options.requestRetention || 0.90;
    this.maximumInterval = options.maximumInterval || 365;
    this.w = options.w || FSRS_DEFAULT_WEIGHTS;
    // FSRS-4.5 power-law constants: R(t, S) = (1 + F * t / S)^C where R(S, S) = 0.90
    this.DECAY = -0.5;
    this.FACTOR = 19 / 81; // (0.9^(-2) - 1) = 19/81 ≈ 0.2345679
  }

  /**
   * Creates a fresh FSRS card record for IndexedDB (Dexie.js fsrsCards store)
   */
  createEmptyCard(courseId, chapterId, itemId, itemType = 'concept', title = '') {
    return {
      courseId,
      chapterId,
      itemId,
      itemType,
      title,
      s: 0,           // Stability in days
      d: 5.0,         // Difficulty [1..10]
      reps: 0,        // Total reviews
      lapses: 0,      // Total mistakes / lapses
      state: 'new',   // 'new' | 'learning' | 'review' | 'relearning'
      lastReview: null,
      nextDue: Date.now()
    };
  }

  /**
   * Computes Retrievability R(t, S) in [0, 1] after t elapsed days
   * Formula: R(t, S) = (1 + (19/81) * (t / S))^(-0.5)
   */
  calculateRetrievability(elapsedDays, stability) {
    if (!stability || stability <= 0) return 0;
    if (elapsedDays <= 0) return 1.0;
    return Math.pow(1 + this.FACTOR * (elapsedDays / stability), this.DECAY);
  }

  /**
   * Converts Stability S into optimal interval I (days) for target retention R_target
   * Formula: I(S, R) = S / FACTOR * (R^(1/DECAY) - 1)
   */
  calculateInterval(stability, requestRetention = this.requestRetention) {
    if (!stability || stability <= 0) return 1;
    const rawInterval = (stability / this.FACTOR) * (Math.pow(requestRetention, 1 / this.DECAY) - 1);
    return Math.min(this.maximumInterval, Math.max(1, Math.round(rawInterval)));
  }

  /**
   * Initial Stability S_0(G) for first review with rating G in {1,2,3,4}
   */
  initStability(rating) {
    const idx = Math.min(4, Math.max(1, rating)) - 1;
    return Math.max(0.1, Number(this.w[idx].toFixed(2)));
  }

  /**
   * Initial Difficulty D_0(G) clamped to [1.0, 10.0]
   * Formula: D_0(G) = w_4 - exp(w_5 * (G - 1)) + 1
   */
  initDifficulty(rating) {
    const rawD = this.w[4] - Math.exp(this.w[5] * (rating - 1)) + 1;
    return this.clampDifficulty(rawD);
  }

  /**
   * Updates Difficulty D' with mean reversion toward D_0(4)
   */
  nextDifficulty(d, rating) {
    const deltaD = -this.w[6] * (rating - 3);
    const dampedD = d + deltaD * ((10 - d) / 9);
    const d0Easy = this.initDifficulty(FSRS_RATING.EASY);
    const revertedD = this.w[7] * d0Easy + (1 - this.w[7]) * dampedD;
    return this.clampDifficulty(revertedD);
  }

  /**
   * Stability after successful recall (rating 2=Hard, 3=Good, 4=Easy)
   * Formula: S'_r(D, S, R, G) = S * (1 + exp(w_8) * (11 - D) * S^(-w_9) * (exp(w_10 * (1 - R)) - 1) * hardPenalty * easyBonus)
   */
  nextRecallStability(d, s, r, rating) {
    const hardPenalty = rating === FSRS_RATING.HARD ? this.w[15] : 1;
    const easyBonus = rating === FSRS_RATING.EASY ? this.w[16] : 1;
    const growth =
      Math.exp(this.w[8]) *
      (11 - d) *
      Math.pow(Math.max(0.1, s), -this.w[9]) *
      (Math.exp(this.w[10] * (1 - r)) - 1) *
      hardPenalty *
      easyBonus;
    return Number(Math.min(365, s * (1 + growth)).toFixed(2));
  }

  /**
   * Stability after lapse / mistake (rating 1=Again)
   * Formula: S'_f(D, S, R) = w_11 * D^(-w_12) * ((S + 1)^w_13 - 1) * exp(w_14 * (1 - R))
   */
  nextForgetStability(d, s, r) {
    const sf =
      this.w[11] *
      Math.pow(Math.max(1, d), -this.w[12]) *
      (Math.pow(s + 1, this.w[13]) - 1) *
      Math.exp(this.w[14] * (1 - r));
    return Number(Math.max(0.2, Math.min(s, sf)).toFixed(2));
  }

  clampDifficulty(d) {
    return Number(Math.min(10.0, Math.max(1.0, d)).toFixed(2));
  }

  /**
   * Schedules the next review for a card given rating G in {1, 2, 3, 4} and elapsedDays
   */
  reviewCard(card, rating, elapsedDays = null, nowMs = Date.now()) {
    const updated = { ...card };
    const actualElapsed =
      elapsedDays !== null
        ? Math.max(0, elapsedDays)
        : updated.lastReview
        ? Math.max(0, (nowMs - updated.lastReview) / 86400000)
        : 0;

    const currentR =
      updated.reps === 0 || updated.s <= 0
        ? 0.90
        : this.calculateRetrievability(actualElapsed, updated.s);

    if (updated.reps === 0 || updated.s <= 0) {
      updated.d = this.initDifficulty(rating);
      updated.s = this.initStability(rating);
      updated.state = rating === FSRS_RATING.AGAIN ? 'learning' : 'review';
      if (rating === FSRS_RATING.AGAIN) updated.lapses += 1;
    } else if (rating === FSRS_RATING.AGAIN) {
      updated.d = this.nextDifficulty(updated.d, rating);
      updated.s = this.nextForgetStability(updated.d, updated.s, currentR);
      updated.lapses += 1;
      updated.state = 'relearning';
    } else {
      updated.d = this.nextDifficulty(updated.d, rating);
      updated.s = this.nextRecallStability(updated.d, updated.s, currentR, rating);
      updated.state = 'review';
    }

    updated.reps += 1;
    updated.lastReview = nowMs;
    const nextIntervalDays =
      rating === FSRS_RATING.AGAIN ? 1 : this.calculateInterval(updated.s, this.requestRetention);
    updated.nextIntervalDays = nextIntervalDays;
    updated.nextDue = nowMs + nextIntervalDays * 86400000;
    updated.retrievabilityNow = Number(
      this.calculateRetrievability(0, updated.s).toFixed(4)
    );
    updated.masteryState = this.classifyMasteryState(updated, actualElapsed);
    return updated;
  }

  /**
   * Maps card FSRS metrics to the 5-State OS Mastery Heatmap (Memrise + Brainscape synthesis)
   */
  classifyMasteryState(card, elapsedDays = 0) {
    if (!card || card.reps === 0 || card.s <= 0) return OS_MASTERY_STATE.NEW;
    const r = this.calculateRetrievability(elapsedDays, card.s);
    if (card.state === 'relearning' || r < 0.85) return OS_MASTERY_STATE.BLOCKED;
    if (card.s >= 21 && r >= 0.90) return OS_MASTERY_STATE.KERNEL_MASTER;
    if (card.s >= 7 && r >= 0.90) return OS_MASTERY_STATE.RUNNING;
    return OS_MASTERY_STATE.READY;
  }

  /**
   * Filters a deck of cards to return the Daily Boss Review queue (R <= requestRetention or state === 'relearning')
   */
  getDailyBossReviewQueue(cards, nowMs = Date.now(), limit = 15) {
    return cards
      .map((card) => {
        const elapsed = card.lastReview ? Math.max(0, (nowMs - card.lastReview) / 86400000) : 0;
        const r = card.reps === 0 ? 0 : this.calculateRetrievability(elapsed, card.s);
        return { ...card, currentR: r, elapsedDays: elapsed };
      })
      .filter((c) => c.reps > 0 && (c.currentR <= this.requestRetention || c.state === 'relearning' || c.nextDue <= nowMs))
      .sort((a, b) => a.currentR - b.currentR)
      .slice(0, limit);
  }
}
