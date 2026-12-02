/**
 * 08_LayerStackSorter.game.js (G08)
 * ממיין השכבות והמצבים — מיון מהיר של פקודות User/Kernel, מצבי תהליך, שכבות I/O ו-Namespaces/Cgroups
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class LayerStackSorterGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.itemIdx = 0;
  }
}
