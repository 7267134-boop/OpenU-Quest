// src/core/gamification.engine.js
// ============================================================================
// OpenU Quest — Gamification, XP, Streaks, Smart Hearts & Leagues Engine
// Implements non-punitive Smart Hearts with 60-Second Shield Recovery Mini-Game
// ============================================================================

export const KERNEL_RANKS = [
  { level: 1, title: 'Kernel Rookie', minXp: 0 },
  { level: 2, title: 'User Mode Explorer', minXp: 150 },
  { level: 3, title: 'Trap & Syscall Hacker', minXp: 400 },
  { level: 4, title: 'PCB & Thread Weaver', minXp: 750 },
  { level: 5, title: 'Mutex & Semaphore Guardian', minXp: 1200 },
  { level: 6, title: 'MMU & TLB Architect', minXp: 1800 },
  { level: 7, title: 'Inode & DMA Detective', minXp: 2500 },
  { level: 8, title: 'Deadlock & Banker Slayer', minXp: 3400 },
  { level: 9, title: 'Hypervisor & SMP Commander', minXp: 4500 },
  { level: 10, title: 'YairOS Kernel Master', minXp: 6000 }
];

export class GamificationEngine {
  constructor(initialProfile = {}) {
    this.state = {
      totalXp: initialProfile.totalXp ?? 120,
      weeklyXp: initialProfile.weeklyXp ?? 120,
      streakDays: initialProfile.streakDays ?? 14,
      streakFreezeAvailable: initialProfile.streakFreezeAvailable ?? true,
      hearts: initialProfile.hearts ?? 5,
      maxHearts: 5,
      comboCount: 0,
      lastStudyDate: initialProfile.lastStudyDate ?? new Date().toISOString().slice(0, 10)
    };
  }

  getComboMultiplier() {
    if (this.state.comboCount >= 8) return 3.0;
    if (this.state.comboCount >= 5) return 2.0;
    if (this.state.comboCount >= 3) return 1.5;
    return 1.0;
  }

  getCurrentRank() {
    let current = KERNEL_RANKS[0];
    for (const rank of KERNEL_RANKS) {
      if (this.state.totalXp >= rank.minXp) current = rank;
    }
    return current;
  }

  registerCorrectStep(baseXp = 15) {
    this.state.comboCount += 1;
    const mult = this.getComboMultiplier();
    const earned = Math.round(baseXp * mult);
    this.state.totalXp += earned;
    this.state.weeklyXp += earned;
    return { earnedXp: earned, multiplier: mult, totalXp: this.state.totalXp, rank: this.getCurrentRank() };
  }

  registerMistake() {
    this.state.comboCount = 0;
    this.state.hearts = Math.max(0, this.state.hearts - 1);
    return {
      heartsRemaining: this.state.hearts,
      requiresShieldRecovery: this.state.hearts === 0
    };
  }

  completeShieldRecoveryMiniGame() {
    this.state.hearts = this.state.maxHearts;
    this.state.totalXp += 25;
    return { heartsRemaining: this.state.hearts, bonusXp: 25 };
  }
}
