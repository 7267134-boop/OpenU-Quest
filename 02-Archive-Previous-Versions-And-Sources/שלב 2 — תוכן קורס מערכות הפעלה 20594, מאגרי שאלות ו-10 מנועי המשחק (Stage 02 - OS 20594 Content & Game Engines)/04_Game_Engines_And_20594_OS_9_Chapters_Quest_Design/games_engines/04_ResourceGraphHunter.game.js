/**
 * 04_ResourceGraphHunter.game.js (G04)
 * צייד הקיפאון והבנקאי — גרפי הקצאת משאבים (RAG) ואלגוריתם הבנקאי של דייקסטרה
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class ResourceGraphHunterGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.completedProcs = [];
    this.currentAvailable = [...(this.config.available || [0, 0, 0])];
  }
}
