/**
 * OpenU Quest — Folder 02: Gamification, Smart Hearts & Shield Recovery Engine
 * קובץ: src/core/gamification.engine.js
 *
 * תפקיד:
 * 1. חישוב נקודות ניסיון (XP), דרגות שחקן (Levels) ומכפילי רצף (Combo Multiplier).
 * 2. ניהול רצף יומי (Daily Streak) ומגיני הקפאת רצף (Streak Freeze) לתקופות מבחנים/מילואים.
 * 3. ניהול מערכת "לבבות חכמים" (Smart Hearts): איבוד לבבות לעולם אינו חוסם למידה בתשלום,
 *    אלא מפעיל אוטומטית מיני-משחק חילוץ מהיר (Shield Recovery) על כרטיסיות FSRS חלשות.
 */

export const LEAGUE_DIVISIONS = [
  { id: 'bronze', title: 'Bronze — User Mode (Ring 3)', minWeeklyXp: 0, badge: '🥉' },
  { id: 'silver', title: 'Silver — System Call Interface', minWeeklyXp: 250, badge: '🥈' },
  { id: 'gold', title: 'Gold — CPU Scheduler', minWeeklyXp: 500, badge: '🥇' },
  { id: 'diamond', title: 'Diamond — Hypervisor & KVM', minWeeklyXp: 850, badge: '💎' },
  { id: 'kernel_master', title: 'Kernel Master — Ring 0 Architect', minWeeklyXp: 1200, badge: '👑' }
];

export class GamificationEngine {
  /**
   * חישוב רמת השחקן ואחוז התקדמות לרמה הבאה לפי סך ה-XP
   */
  calculateLevelProgress(totalXp = 0) {
    const level = Math.floor(Math.sqrt(Math.max(0, totalXp) / 80)) + 1;
    const currentLevelMinXp = Math.pow(level - 1, 2) * 80;
    const nextLevelMinXp = Math.pow(level, 2) * 80;
    const progressPct = Math.min(
      100,
      Math.round(((totalXp - currentLevelMinXp) / Math.max(1, nextLevelMinXp - currentLevelMinXp)) * 100)
    );
    return { level, currentLevelMinXp, nextLevelMinXp, progressPct };
  }

  /**
   * חישוב עדכון רצף יומי (Daily Streak) עם הגנת Streak Freeze אוטומטית
   */
  evaluateDailyStreak(profile, todayIso = new Date().toISOString().slice(0, 10)) {
    const lastDate = profile.lastStudyDate;
    let streakDays = profile.streakDays || 1;
    let streakFreezeCount = profile.streakFreezeCount ?? 2;
    let usedFreeze = false;

    if (!lastDate) {
      return { streakDays: 1, streakFreezeCount, usedFreeze, lastStudyDate: todayIso };
    }

    if (lastDate === todayIso) {
      return { streakDays, streakFreezeCount, usedFreeze, lastStudyDate: todayIso };
    }

    const diffDays = Math.round((new Date(todayIso) - new Date(lastDate)) / 86400000);
    if (diffDays === 1) {
      streakDays += 1;
    } else if (diffDays === 2 && streakFreezeCount > 0) {
      // הסטודנט פספס יום אחד (למשל בגלל מילואים) — מגן הרצף שומר לו על ה-Streak!
      streakFreezeCount -= 1;
      streakDays += 1;
      usedFreeze = true;
    } else if (diffDays > 1) {
      streakDays = 1;
    }

    return { streakDays, streakFreezeCount, usedFreeze, lastStudyDate: todayIso };
  }

  /**
   * הורדת לב בעת שגיאה ובדיקה האם להפעיל את מיני-משחק חילוץ הלבבות החינמי
   */
  applyMistakeHeartPenalty(currentHearts = 5) {
    const nextHearts = Math.max(0, currentHearts - 1);
    return {
      hearts: nextHearts,
      triggerShieldRecovery: nextHearts === 0
    };
  }
}

export const gamificationEngine = new GamificationEngine();
