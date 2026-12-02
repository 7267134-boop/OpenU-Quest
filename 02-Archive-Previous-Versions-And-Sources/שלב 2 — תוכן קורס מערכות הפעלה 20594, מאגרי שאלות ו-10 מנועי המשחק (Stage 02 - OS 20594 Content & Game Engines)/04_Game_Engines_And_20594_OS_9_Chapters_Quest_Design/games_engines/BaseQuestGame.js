/**
 * BaseQuestGame.js — חוזה הממשק האחיד לכל 10 מנועי המשחק ב-OpenU Quest
 * Course: 20594 Operating Systems (The Open University of Israel)
 */
export class BaseQuestGame {
  /**
   * @param {HTMLElement} containerEl - אלמנט ה-DOM שבו המשחק מצייר את עצמו (רקע לבן נקי #ffffff)
   * @param {Object} stageConfig - קונפיגורציית השלב מתוך קובץ ה-*.quest.json
   * @param {Object} callbacks - פונקציות תקשורת חזרה לאפליקציה הראשית
   */
  constructor(containerEl, stageConfig, callbacks = {}) {
    this.container = containerEl;
    this.config = stageConfig || {};
    this.startTimeMs = Date.now();
    this.mistakesCount = 0;
    this.score = 0;
    this.onCorrectStep = callbacks.onCorrectStep || (() => {});
    this.onMistake = callbacks.onMistake || (() => {});
    this.onHintRequest = callbacks.onHintRequest || (() => {});
    this.onComplete = callbacks.onComplete || (() => {});
  }

  getElapsedMs() {
    return Math.max(1, Date.now() - this.startTimeMs);
  }

  computeStars() {
    if (this.mistakesCount === 0) return 3;
    if (this.mistakesCount === 1) return 2;
    return 1;
  }

  finishGame(extraData = {}) {
    const stars = this.computeStars();
    const xpEarned = stars === 3 ? 60 : stars === 2 ? 45 : 30;
    this.onComplete({
      stageId: this.config.stageId || 'stage',
      gameType: this.config.gameType || 'generic',
      stars,
      xpEarned,
      mistakes: this.mistakesCount,
      timeMs: this.getElapsedMs(),
      ...extraData
    });
  }
}
