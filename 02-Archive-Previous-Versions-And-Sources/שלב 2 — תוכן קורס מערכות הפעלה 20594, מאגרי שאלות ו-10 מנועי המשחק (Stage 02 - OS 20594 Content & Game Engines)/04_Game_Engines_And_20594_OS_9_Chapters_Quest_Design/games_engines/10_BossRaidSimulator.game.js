/**
 * 10_BossRaidSimulator.game.js (G10)
 * קרב הבוס של סוף הפרק — שילוב אתגרים ושאלות מבחן אמיתיות להורדת מד החיים של הבוס מ-100% ל-0%
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class BossRaidSimulatorGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.bossHp = 100;
  }
}
