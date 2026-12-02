/**
 * 06_ConceptMatchMatrix.game.js (G06)
 * לוח התאמה מהיר (בסגנון Quizlet Match) — 12 אריחי מושגים והגדרות
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class ConceptMatchMatrixGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.matchedCount = 0;
  }
}
