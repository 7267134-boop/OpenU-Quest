// src/ui/DailyReview.view.js
// ============================================================================
// OpenU Quest — Daily Boss Review (FSRS Due Queue) & 60s Shield Recovery Arena
// Pulls due cards where Retrievability R(t, S) <= 90% from localDB.fsrsCards
// ============================================================================

export class DailyReviewView {
  constructor(localDB, fsrsScheduler, gamificationEngine) {
    this.db = localDB;
    this.fsrs = fsrsScheduler;
    this.gamification = gamificationEngine;
  }

  async getDueCards(courseId = '20594_os', nowMs = Date.now()) {
    const allCards = await this.db.fsrsCards.where('courseId').equals(courseId).toArray();
    return allCards
      .map(card => {
        const elapsedDays = Math.max(0, (nowMs - (card.lastReview || nowMs)) / 86400000);
        const r = this.fsrs.calculateRetrievability(elapsedDays, card.s);
        return { ...card, currentR: r };
      })
      .filter(card => card.currentR <= this.fsrs.targetRetention || card.nextDue <= nowMs)
      .sort((a, b) => a.currentR - b.currentR);
  }
}
