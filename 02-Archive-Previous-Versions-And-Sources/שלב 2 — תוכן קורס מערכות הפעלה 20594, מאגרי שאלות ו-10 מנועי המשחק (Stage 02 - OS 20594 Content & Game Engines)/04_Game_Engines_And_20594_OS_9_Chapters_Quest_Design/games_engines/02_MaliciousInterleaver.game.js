/**
 * 02_MaliciousInterleaver.game.js (G02)
 * המתזמן הזדוני (בסגנון The Deadlock Empire) — שבירת מניעה הדדית ויצירת Deadlock מכוון
 */
import { BaseQuestGame } from './BaseQuestGame.js';

export class MaliciousInterleaverGame extends BaseQuestGame {
  constructor(containerEl, stageConfig, callbacks) {
    super(containerEl, stageConfig, callbacks);
    this.resetState();
  }

  resetState() {
    this.pcA = 0;
    this.pcB = 0;
    this.state = JSON.parse(JSON.stringify(this.config.sharedStateInit || {}));
    this.render();
  }

  stepThread(which) {
    const lines = which === 'A' ? (this.config.threadA || []) : (this.config.threadB || []);
    const pc = which === 'A' ? this.pcA : this.pcB;
    if (pc >= lines.length) return;
    const stepObj = lines[pc];
    Object.assign(this.state, stepObj.effect || {});
    if (which === 'A') this.pcA++; else this.pcB++;
    this.onCorrectStep();
    this.render();
    this.checkOutcome();
  }

  checkOutcome() {
    const winCond = this.config.winCondition || '';
    const won = (
      (winCond.includes('in_cs_A') && this.state.in_cs_A && this.state.in_cs_B) ||
      (winCond.includes('A_blocked') && this.state.A_blocked && this.state.B_blocked) ||
      (winCond.includes('bus_invalidations') && this.state.bus_invalidations >= 3)
    );
    if (won) {
      this.finishGame({ explanation: this.config.solutionHint });
    }
  }

  render() {
    this.container.innerHTML = `<div class="p-4 rounded-xl bg-white border border-slate-200">Malicious Interleaver Active</div>`;
  }
}
