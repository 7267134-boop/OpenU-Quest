/**
 * OpenU Quest — Gamification & Behavioral Retention Engine
 * File: src/core/gamification.engine.js
 * Implements Folder 01 Psychology Specification:
 *   1. XP & Level Progression Curve (User Mode Rookie -> Ring-0 Kernel Architect)
 *   2. Combo Streak Multipliers (x1, x1.5, x2, x3, x5)
 *   3. Daily Streak + Streak Freeze (Loss Aversion without frustration)
 *   4. Smart Hearts / Kernel Shields (5 max) + 60-Second Shield Recovery Mini-Game
 *   5. Weekly Leagues (Bronze -> Silver -> Gold -> Kernel Master)
 */

export const LEAGUE_TIERS = [
  { id: 'bronze', name: 'ליגת הארד (Bronze Ring-3)', minWeeklyXp: 0, icon: '🥉', badgeColor: '#d97706' },
  { id: 'silver', name: 'ליגת הכסף (Silver Ring-2)', minWeeklyXp: 250, icon: '🥈', badgeColor: '#64748b' },
  { id: 'gold', name: 'ליגת הזהב (Gold Ring-1)', minWeeklyXp: 600, icon: '🥇', badgeColor: '#eab308' },
  { id: 'kernel_master', name: 'ליגת מאסטר הקרנל (Ring-0 Kernel Master)', minWeeklyXp: 1200, icon: '👑', badgeColor: '#2563eb' }
];

export const PLAYER_RANKS = [
  { level: 1, minXp: 0, title: 'טירון מרחב משתמש (User Mode Rookie)' },
  { level: 2, minXp: 150, title: 'קורא מערכת (Syscall Invoker)' },
  { level: 3, minXp: 400, title: 'מתזמן תהליכונים (Thread Scheduler)' },
  { level: 4, minXp: 800, title: 'מפצח כתובות MMU (Page Table Navigator)' },
  { level: 5, minXp: 1400, title: 'צייד הקיפאון (Deadlock Hunter)' },
  { level: 6, minXp: 2200, title: 'אדריכל הקרנל (Ring-0 Kernel Architect)' }
];

export class GamificationEngine {
  constructor(initialProfile = {}) {
    this.maxHearts = 5;
    this.state = {
      username: initialProfile.username || 'יאיר קורצמן',
      friendCode: initialProfile.friendCode || 'OU-20594K',
      totalXp: initialProfile.totalXp ?? 640,
      weeklyXp: initialProfile.weeklyXp ?? 420,
      streakDays: initialProfile.streakDays ?? 7,
      streakFreezes: initialProfile.streakFreezes ?? 2,
      lastStudyDate: initialProfile.lastStudyDate || new Date().toISOString().slice(0, 10),
      hearts: initialProfile.hearts ?? 5,
      comboCount: 0,
      shieldRecoveryActive: false,
      activeCourseId: initialProfile.activeCourseId || '20594_os'
    };
  }

  getComboMultiplier(combo = this.state.comboCount) {
    if (combo >= 8) return 5.0;
    if (combo >= 5) return 3.0;
    if (combo >= 3) return 2.0;
    if (combo >= 2) return 1.5;
    return 1.0;
  }

  getPlayerRank(xp = this.state.totalXp) {
    let current = PLAYER_RANKS[0];
    let next = PLAYER_RANKS[1] || null;
    for (let i = 0; i < PLAYER_RANKS.length; i++) {
      if (xp >= PLAYER_RANKS[i].minXp) {
        current = PLAYER_RANKS[i];
        next = PLAYER_RANKS[i + 1] || null;
      }
    }
    const progressPct = next
      ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    return { ...current, nextRank: next, progressPct };
  }

  getCurrentLeague(weeklyXp = this.state.weeklyXp) {
    let tier = LEAGUE_TIERS[0];
    for (const t of LEAGUE_TIERS) {
      if (weeklyXp >= t.minWeeklyXp) tier = t;
    }
    return tier;
  }

  /**
   * Processes a correct step inside any of the 10 mini-games
   */
  recordCorrectStep(baseXp = 15) {
    this.state.comboCount += 1;
    const multiplier = this.getComboMultiplier(this.state.comboCount);
    const earnedXp = Math.round(baseXp * multiplier);
    const prevLevel = this.getPlayerRank(this.state.totalXp).level;
    this.state.totalXp += earnedXp;
    this.state.weeklyXp += earnedXp;
    const newRank = this.getPlayerRank(this.state.totalXp);
    return {
      earnedXp,
      multiplier,
      comboCount: this.state.comboCount,
      leveledUp: newRank.level > prevLevel,
      rank: newRank,
      league: this.getCurrentLeague(this.state.weeklyXp)
    };
  }

  /**
   * Processes a mistake: resets combo, decrements 1 heart, and triggers 60s Shield Recovery if hearts == 0
   */
  recordMistake(conceptId = '') {
    this.state.comboCount = 0;
    this.state.hearts = Math.max(0, this.state.hearts - 1);
    const needsRecovery = this.state.hearts === 0;
    if (needsRecovery) {
      this.state.shieldRecoveryActive = true;
    }
    return {
      heartsRemaining: this.state.hearts,
      needsShieldRecovery: needsRecovery,
      scheduledForFsrs: conceptId
    };
  }

  /**
   * Completes the 60-Second Shield Recovery Mini-Game (restores up to 5 hearts for free!)
   */
  completeShieldRecovery(correctAnswersCount = 3) {
    const restored = Math.min(this.maxHearts, Math.max(3, correctAnswersCount + 2));
    this.state.hearts = restored;
    this.state.shieldRecoveryActive = false;
    this.state.totalXp += 35;
    this.state.weeklyXp += 35;
    return {
      hearts: this.state.hearts,
      bonusXp: 35
    };
  }

  /**
   * Evaluates daily streak continuity with automatic Streak Freeze protection
   */
  checkAndAdvanceDailyStreak(todayIso = new Date().toISOString().slice(0, 10)) {
    const last = new Date(this.state.lastStudyDate);
    const curr = new Date(todayIso);
    const diffDays = Math.round((curr - last) / 86400000);

    if (diffDays === 1) {
      this.state.streakDays += 1;
      this.state.lastStudyDate = todayIso;
      return { status: 'incremented', streakDays: this.state.streakDays };
    } else if (diffDays === 2 && this.state.streakFreezes > 0) {
      this.state.streakFreezes -= 1;
      this.state.streakDays += 1;
      this.state.lastStudyDate = todayIso;
      return { status: 'frozen_saved', streakDays: this.state.streakDays, freezesLeft: this.state.streakFreezes };
    } else if (diffDays > 1) {
      this.state.streakDays = 1;
      this.state.lastStudyDate = todayIso;
      return { status: 'reset', streakDays: 1 };
    }
    return { status: 'already_active_today', streakDays: this.state.streakDays };
  }
}
