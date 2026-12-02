/**
 * OpenU Quest — Folder 00: Reactive Global State Store & Event Bus
 * קובץ: src/core/state.store.js
 *
 * תפקיד:
 * 1. מנהל את מצב האפליקציה המרכזי (Active Course, Profile, XP, Streak, Smart Hearts, Outbox Queue).
 * 2. מחבר בין שכבת ה-UI בתיקייה 00 לבין Dexie.js (תיקייה 02), FSRS (תיקייה 01) ו-Supabase (תיקייה 02).
 * 3. מממש מיזוג כוכבים מונוטוני (CRDT Monotonic Max Merge) ומפעיל את מיני-משחק חילוץ הלבבות (Smart Shield Recovery).
 */

export class OpenUQuestStateStore {
  constructor() {
    this.listeners = new Set();
    this.state = {
      activeView: 'map',           // 'map' | 'arena' | 'fsrs' | 'social' | 'arch' | 'code'
      activeCourseId: '20594_os',
      activeWorldId: 1,
      activeSubchapterId: '1.1',
      activeGameId: 'G01',
      networkOnline: true,
      outboxPendingCount: 0,
      profile: {
        id: 'local-yair-20594',
        username: 'יאיר קורצמן',
        friendCode: 'YAIR-20594',
        semesterCode: '2027A',
        leagueTier: 'Gold League (CPU Scheduler)',
        totalXp: 1450,
        weeklyXp: 480,
        streakDays: 14,
        hearts: 5,
        maxHearts: 5
      },
      mastery: {
        '1.1': 3, '1.2': 3, '1.3': 3, '1.4': 3,
        '2.1': 3, '2.2': 3, '2.3': 2, '2.4': 2, '2.5': 3,
        '3.1': 3, '3.2': 2
      }
    };
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  setView(viewName, extra = {}) {
    this.state = { ...this.state, activeView: viewName, ...extra };
    this.notify();
  }

  setCourse(courseId) {
    this.state = { ...this.state, activeCourseId: courseId, activeWorldId: 1 };
    this.notify();
  }

  recordStageSuccess({ subchapterId, stars = 3, xpEarned = 50 }) {
    const prevStars = this.state.mastery[subchapterId] || 0;
    const mergedStars = Math.max(prevStars, Math.min(3, stars));
    this.state = {
      ...this.state,
      outboxPendingCount: this.state.outboxPendingCount + 1,
      profile: {
        ...this.state.profile,
        totalXp: this.state.profile.totalXp + xpEarned,
        weeklyXp: this.state.profile.weeklyXp + xpEarned
      },
      mastery: {
        ...this.state.mastery,
        [subchapterId]: mergedStars
      }
    };
    this.notify();
    return mergedStars;
  }

  recordMistake({ conceptId, loseHeart = true }) {
    const currentHearts = this.state.profile.hearts;
    const nextHearts = loseHeart ? Math.max(0, currentHearts - 1) : currentHearts;
    this.state = {
      ...this.state,
      profile: {
        ...this.state.profile,
        hearts: nextHearts
      }
    };
    this.notify();
    return {
      heartsRemaining: nextHearts,
      triggerShieldRecovery: nextHearts === 0,
      scheduledInFsrs: conceptId
    };
  }

  restoreAllHeartsViaShieldGame() {
    this.state = {
      ...this.state,
      profile: {
        ...this.state.profile,
        hearts: this.state.profile.maxHearts,
        totalXp: this.state.profile.totalXp + 25
      }
    };
    this.notify();
  }
}

export const appStore = new OpenUQuestStateStore();
