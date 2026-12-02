/**
 * 05_PageReplacementTetris.game.js (G05)
 * טטריס דפי זיכרון ומטמון — החלפת דפים (LRU, FIFO, Clock) וקוהרנטיות מטמון (MESI)
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class PageReplacementTetrisGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.roundIdx = 0;
  }
}
