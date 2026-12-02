/**
 * 07_CodeBlockBuilder.game.js (G07)
 * בונה הקוד ב-xv6 וב-C (בסגנון Mimo) — השלמת טוקנים ב-fork(), סמפורים ו-System Calls
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class CodeBlockBuilderGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.filledSlots = [];
  }
}
