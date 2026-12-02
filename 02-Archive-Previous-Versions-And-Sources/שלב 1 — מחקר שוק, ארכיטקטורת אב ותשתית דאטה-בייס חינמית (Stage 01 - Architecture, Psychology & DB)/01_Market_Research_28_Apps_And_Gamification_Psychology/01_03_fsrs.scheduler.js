// src/core/fsrs.scheduler.js
// ============================================================================
// OpenU Quest — Free Spaced Repetition Scheduler (FSRS v4.5 / v5 Engine)
// Models Memory State { s: Stability, d: Difficulty, r: Retrievability }
// Automatically schedules Daily Boss Review when Retrievability drops to 90%.
// ============================================================================

export const DEFAULT_FSRS_WEIGHTS = [
  0.40255, 1.18385, 3.173, 15.69105,
  7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925, 1.9395,
  0.11, 0.29605, 2.2698, 0.2315,
  2.9898, 0.51655, 0.6621
];

export class FSRSScheduler {
  constructor(targetRetention = 0.90, weights = DEFAULT_FSRS_WEIGHTS) {
    this.targetRetention = targetRetention;
    this.w = weights;
    this.FACTOR = 19 / 81;
    this.DECAY = -0.5;
  }

  calculateRetrievability(elapsedDays, stability) {
    if (!stability || stability <= 0) return 0;
    return Math.pow(1 + this.FACTOR * (elapsedDays / stability), this.DECAY);
  }

  calculateInterval(stability) {
    const r = Math.min(0.99, Math.max(0.70, this.targetRetention));
    const rawInterval = (stability / this.FACTOR) * (Math.pow(r, 1 / this.DECAY) - 1);
    return Math.max(1, Math.round(rawInterval));
  }

  initCard(courseId, chapterId, itemId, itemType = 'concept', firstRating = 3) {
    const g = Math.min(4, Math.max(1, firstRating));
    const s0 = this.w[g - 1];
    const d0 = Math.min(10, Math.max(1, this.w[4] - Math.exp(this.w[5] * (g - 1)) + 1));
    const intervalDays = this.calculateInterval(s0);
    const now = Date.now();
    return {
      courseId,
      chapterId,
      itemId,
      itemType,
      s: Number(s0.toFixed(3)),
      d: Number(d0.toFixed(3)),
      reps: 1,
      lapses: g === 1 ? 1 : 0,
      state: g === 1 ? 'relearning' : 'review',
      lastReview: now,
      nextDue: now + intervalDays * 86400000
    };
  }

  reviewCard(card, rating, nowMs = Date.now()) {
    const g = Math.min(4, Math.max(1, rating));
    const elapsedDays = Math.max(0, (nowMs - (card.lastReview || nowMs)) / 86400000);
    const r = this.calculateRetrievability(elapsedDays, card.s);

    let nextD = card.d - this.w[6] * (g - 3);
    nextD = this.w[7] * this.w[4] + (1 - this.w[7]) * nextD;
    nextD = Math.min(10, Math.max(1, nextD));

    let nextS = card.s;
    let nextState = 'review';
    let nextLapses = card.lapses || 0;

    if (g === 1) {
      nextS = this.w[11] *
              Math.pow(nextD, -this.w[12]) *
              (Math.pow(card.s + 1, this.w[13]) - 1) *
              Math.exp(this.w[14] * (1 - r));
      nextS = Math.max(0.4, Math.min(card.s, nextS));
      nextState = 'relearning';
      nextLapses += 1;
    } else {
      const hardPenalty = g === 2 ? this.w[15] : 1;
      const easyBonus = g === 4 ? this.w[16] : 1;
      const growth = Math.exp(this.w[8]) *
                     (11 - nextD) *
                     Math.pow(card.s, -this.w[9]) *
                     (Math.exp(this.w[10] * (1 - r)) - 1) *
                     hardPenalty *
                     easyBonus;
      nextS = card.s * (1 + growth);
    }

    const intervalDays = g === 1 ? 1 : this.calculateInterval(nextS);
    return {
      ...card,
      s: Number(nextS.toFixed(3)),
      d: Number(nextD.toFixed(3)),
      reps: (card.reps || 0) + 1,
      lapses: nextLapses,
      state: nextState,
      lastReview: nowMs,
      nextDue: nowMs + intervalDays * 86400000,
      lastRetrievability: Number(r.toFixed(4)),
      scheduledIntervalDays: intervalDays
    };
  }
}
