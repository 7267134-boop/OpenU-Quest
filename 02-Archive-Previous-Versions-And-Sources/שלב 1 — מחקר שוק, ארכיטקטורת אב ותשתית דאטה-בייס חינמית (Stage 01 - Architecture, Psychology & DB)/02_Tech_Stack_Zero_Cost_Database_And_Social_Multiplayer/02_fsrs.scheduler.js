/**
 * OpenU Quest — Folder 02: FSRS v4.5 / v5 Mathematical Spaced Repetition Scheduler
 * קובץ: src/core/fsrs.scheduler.js
 *
 * תפקיד:
 * מממש את המודל המתמטי המלא של אלגוריתם FSRS (Free Spaced Repetition Scheduler):
 * 1. מודל DSR (Difficulty, Stability, Retrievability):
 *    - D (קושי הכרטיסייה/שאלה, 1..10)
 *    - S (יציבות הזיכרון בימים: משך הזמן שבו סבירות השליפה יורדת מ-100% ל-90%)
 *    - R(t) = (1 + (19/81) * (t / S))^(-0.5) (סבירות השליפה לאחר t ימים)
 * 2. תזמון אוטומטי משגיאות משחק: כל טעות באחד מ-10 מנועי המשחק או בדו-קרב 1v1
 *    מתזמנת אוטומטית את המושג לתיבת החזרה היומית באפליקציה.
 */

export const FSRS_DEFAULT_WEIGHTS = [
  0.40255, 1.18385, 3.173, 15.69105,
  7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925, 1.9395,
  0.11, 0.29605, 2.2698, 0.2315,
  2.9898, 0.51655, 0.6621
];

export class FSRSScheduler {
  constructor(weights = FSRS_DEFAULT_WEIGHTS, requestRetention = 0.9) {
    this.w = weights;
    this.requestRetention = requestRetention; // 90% סבירות שליפה במבחן
  }

  /**
   * חישוב סבירות השליפה הנוכחית R(t) באחוזים (0..100) לפי עקומת השכחה של FSRS v4.5
   */
  calculateRetrievability(stabilityDays, elapsedDays) {
    if (!stabilityDays || stabilityDays <= 0) return 0;
    const factor = 19 / 81;
    const decay = -0.5;
    const r = Math.pow(1 + factor * (Math.max(0, elapsedDays) / stabilityDays), decay);
    return Math.round(Math.max(0, Math.min(1, r)) * 100);
  }

  /**
   * יציבות התחלתית S_0(G) בחשיפה ראשונה למושג לפי דירוג G in {1,2,3,4}
   */
  initStability(rating) {
    const idx = Math.max(1, Math.min(4, rating)) - 1;
    return Number(this.w[idx].toFixed(2));
  }

  /**
   * קושי התחלתי D_0(G) בחשיפה ראשונה למושג
   */
  initDifficulty(rating) {
    const d0 = this.w[4] - Math.exp(this.w[5] * (rating - 1)) + 1;
    return Number(Math.max(1, Math.min(10, d0)).toFixed(2));
  }

  /**
   * עדכון קושי הכרטיסייה עם Mean Reversion למניעת "Ease Hell" (כמו שהיה ב-SM-2 הישן)
   */
  nextDifficulty(d, rating) {
    const deltaD = -this.w[6] * (rating - 3);
    const dPrime = d + deltaD * ((10 - d) / 9);
    const d0Easy = this.initDifficulty(4);
    const nextD = this.w[7] * d0Easy + (1 - this.w[7]) * dPrime;
    return Number(Math.max(1, Math.min(10, nextD)).toFixed(2));
  }

  /**
   * חישוב יציבות חדשה לאחר שליפה מוצלחת (rating = 2 Hard, 3 Good, 4 Easy)
   */
  nextRecallStability(d, s, rFraction, rating) {
    const hardPenalty = rating === 2 ? this.w[15] : 1;
    const easyBonus = rating === 4 ? this.w[16] : 1;
    const inc =
      Math.exp(this.w[8]) *
      (11 - d) *
      Math.pow(s, -this.w[9]) *
      (Math.exp((1 - rFraction) * this.w[10]) - 1) *
      hardPenalty *
      easyBonus;
    return Number(Math.max(0.5, s * (1 + inc)).toFixed(2));
  }

  /**
   * חישוב יציבות חדשה לאחר שכחה / טעות בשאלה (rating = 1 Again)
   */
  nextForgetStability(d, s, rFraction) {
    const sMin =
      this.w[11] *
      Math.pow(d, -this.w[12]) *
      (Math.pow(s + 1, this.w[13]) - 1) *
      Math.exp((1 - rFraction) * this.w[14]);
    return Number(Math.max(0.3, Math.min(s, sMin)).toFixed(2));
  }

  /**
   * ביצוע דירוג מלא של כרטיסייה והחזרת המצב החדש לשמירה ב-Dexie.js
   */
  reviewCard(card = {}, rating = 3, nowMs = Date.now()) {
    const isFirstReview = !card.reps || card.reps === 0;
    const elapsedDays = card.lastReview ? Math.max(0, (nowMs - card.lastReview) / 86400000) : 0;
    const currentR = isFirstReview ? 0.9 : this.calculateRetrievability(card.s || 1, elapsedDays) / 100;

    let nextS;
    let nextD;
    let lapses = card.lapses || 0;
    let state = 'review';

    if (isFirstReview) {
      nextS = this.initStability(rating);
      nextD = this.initDifficulty(rating);
      if (rating === 1) {
        lapses += 1;
        state = 'learning';
      }
    } else {
      nextD = this.nextDifficulty(card.d || 5, rating);
      if (rating === 1) {
        lapses += 1;
        state = 'relearning';
        nextS = this.nextForgetStability(nextD, card.s || 1, currentR);
      } else {
        nextS = this.nextRecallStability(nextD, card.s || 1, currentR, rating);
      }
    }

    const intervalDays = rating === 1 ? 0.01 : Math.max(1, Math.round(nextS));
    const nextDue = nowMs + Math.round(intervalDays * 86400000);

    return {
      ...card,
      s: nextS,
      d: nextD,
      reps: (card.reps || 0) + 1,
      lapses,
      state,
      retrievabilityPct: Math.round(currentR * 100),
      intervalDays,
      lastReview: nowMs,
      nextDue
    };
  }
}

export const fsrsScheduler = new FSRSScheduler();
