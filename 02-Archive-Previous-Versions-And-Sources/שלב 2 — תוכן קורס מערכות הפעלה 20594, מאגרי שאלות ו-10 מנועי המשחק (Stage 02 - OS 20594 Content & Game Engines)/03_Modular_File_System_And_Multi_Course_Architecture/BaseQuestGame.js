/**
 * OpenU Quest — Universal Game Engine Interface Contract (src/games/BaseQuestGame.js)
 * Every modular mini-game cartridge (G01..G10 and future course games) inherits from BaseQuestGame.
 */

export class BaseQuestGame {
  /**
   * @param {HTMLElement} containerEl - Clean white/pastel DOM container (#ffffff)
   * @param {Object} stageConfig - Stage configuration object from *.quest.json
   * @param {Object} callbacks - Standard lifecycle hooks back to GameArena.view.js
   */
  constructor(containerEl, stageConfig, callbacks = {}) {
    if (!containerEl) throw new Error('BaseQuestGame requires a valid containerEl');
    this.container = containerEl;
    this.config = stageConfig || {};
    this.startTimeMs = performance.now();
    this.mistakesCount = 0;
    this.weakConcepts = new Set();

    this.onCorrectStep = callbacks.onCorrectStep || (() => {});
    this.onMistake = callbacks.onMistake || (() => {});
    this.onHintRequest = callbacks.onHintRequest || (() => {});
    this.onComplete = callbacks.onComplete || (() => {});
  }

  /**
   * Renders the interactive game UI inside this.container
   */
  mount() {
    throw new Error('BaseQuestGame.mount() must be implemented by subclass');
  }

  /**
   * Records a student mistake, decrements Heart (or triggers 60s Shield Recovery),
   * and schedules the concept into the FSRS queue.
   */
  recordMistake(conceptTag, feedbackMessage) {
    this.mistakesCount += 1;
    if (conceptTag) this.weakConcepts.add(conceptTag);
    this.onMistake({
      stageId: this.config.stageId,
      mistakesCount: this.mistakesCount,
      conceptTag,
      feedbackMessage
    });
  }

  /**
   * Completes the stage and calculates 1-3 Stars & XP reward
   */
  finishStage(extraPayload = {}) {
    const timeMs = Math.round(performance.now() - this.startTimeMs);
    const stars = this.mistakesCount === 0 ? 3 : (this.mistakesCount === 1 ? 2 : 1);
    const baseXp = this.config.xpReward || 50;
    const xpEarned = stars === 3 ? baseXp : (stars === 2 ? Math.round(baseXp * 0.8) : Math.round(baseXp * 0.6));

    const result = {
      stageId: this.config.stageId,
      gameType: this.config.gameType,
      stars,
      xpEarned,
      mistakes: this.mistakesCount,
      timeMs,
      weakConcepts: Array.from(this.weakConcepts),
      ...extraPayload
    };
    this.onComplete(result);
    return result;
  }

  /**
   * Cleans up timers, animation frames, and event listeners
   */
  destroy() {
    this.container.innerHTML = '';
  }
}
