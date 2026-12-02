/**
 * registry.games.js — מרשם 10 מנועי המשחק המודולריים (Factory Pattern)
 * ממפה כל קוד מנוע (G01..G10) למחלקת המנוע המתאימה
 */
import { SchedulerTimelineGame } from './01_SchedulerTimeline.game.js';
import { MaliciousInterleaverGame } from './02_MaliciousInterleaver.game.js';
import { AddressTranslatorMMUGame } from './03_AddressTranslatorMMU.game.js';
import { ResourceGraphHunterGame } from './04_ResourceGraphHunter.game.js';
import { PageReplacementTetrisGame } from './05_PageReplacementTetris.game.js';
import { ConceptMatchMatrixGame } from './06_ConceptMatchMatrix.game.js';
import { CodeBlockBuilderGame } from './07_CodeBlockBuilder.game.js';
import { LayerStackSorterGame } from './08_LayerStackSorter.game.js';
import { SpeedBlitzQuizGame } from './09_SpeedBlitzQuiz.game.js';
import { BossRaidSimulatorGame } from './10_BossRaidSimulator.game.js';
import { F10_Xv6SyscallAndContainerArchitect } from './F10_Xv6SyscallAndContainerArchitect.game.js';

export const GAME_ENGINES_REGISTRY = {
  G01_SchedulerTimeline: SchedulerTimelineGame,
  G02_MaliciousInterleaver: MaliciousInterleaverGame,
  G03_AddressTranslatorMMU: AddressTranslatorMMUGame,
  G04_ResourceGraphHunter: ResourceGraphHunterGame,
  G05_PageReplacementTetris: PageReplacementTetrisGame,
  G06_ConceptMatchMatrix: ConceptMatchMatrixGame,
  G07_CodeBlockBuilder: CodeBlockBuilderGame,
  G08_LayerStackSorter: LayerStackSorterGame,
  G09_SpeedBlitzQuiz: SpeedBlitzQuizGame,
  G10_BossRaidSimulator: BossRaidSimulatorGame,
  F10_Xv6SyscallAndContainerArchitect: F10_Xv6SyscallAndContainerArchitect
};

export function createQuestGameInstance(gameType, containerEl, stageConfig, callbacks) {
  const EngineClass = GAME_ENGINES_REGISTRY[gameType] || ConceptMatchMatrixGame;
  return new EngineClass(containerEl, stageConfig, callbacks);
}
