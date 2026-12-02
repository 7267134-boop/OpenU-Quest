/**
 * 03_AddressTranslatorMMU.game.js (G03)
 * מפצח הכתובות וצמתי המידע — תרגום כתובות ב-MMU/TLB/EPT ומצביעי I-Node עקיפים
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class AddressTranslatorMMUGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.currentStepIdx = 0;
  }
}
