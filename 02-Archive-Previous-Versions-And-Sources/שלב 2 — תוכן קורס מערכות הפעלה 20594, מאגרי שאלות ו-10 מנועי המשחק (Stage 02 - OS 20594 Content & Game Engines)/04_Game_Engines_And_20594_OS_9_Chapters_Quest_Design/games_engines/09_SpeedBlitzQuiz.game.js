/**
 * 09_SpeedBlitzQuiz.game.js (G09)
 * זירת בליץ אמריקאיות (בסגנון Kahoot!) — 5 שאלות מהירות עם מכפיל רצף ופירוק מסיחים
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class SpeedBlitzQuizGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.qIdx = 0;
    this.combo = 1;
  }
}
