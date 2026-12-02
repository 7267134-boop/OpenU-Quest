/**
 * OpenU Quest — Folder 02: Local Offline-First Database Engine (src/core/db.local.js)
 * Built on Dexie.js (IndexedDB Wrapper) with Automatic Fallback & CRDT Monotonic Merge.
 *
 * Implements the 7 Core Local Stores specified in Doc 02A + contentCache for Folder 03:
 * 1. profile       — Local student identity, XP, streak, hearts, activeCourseId, leagueTier
 * 2. questProgress — Subchapter stars (0-3), status, bestScore, attempts (compound key: [courseId+chapterId+subchapterId])
 * 3. fsrsCards     — Memory state {s, d, reps, lapses, state, lastReview, nextDue} per [courseId+itemId]
 * 4. examAttempts  — Full exam & speed-blitz attempt logs per courseId
 * 5. achievements  — Unlocked badges & Kernel milestones
 * 6. socialCache   — Cached weekly leaderboard, study buddies & Ghost Duels for 100% offline viewing
 * 7. syncQueue     — Transactional Outbox Pattern queue for zero-data-loss background cloud sync
 * 8. contentCache  — Offline JSON cache used by Folder 03's CoursePluginLoader
 */

import Dexie from 'dexie';

/**
 * Client-side deterministic CRDT Monotonic Max Merge (mirrors public.merge_chapters_max_stars in SQL).
 * Ensures that practicing offline on both Android phone and Windows 11 laptop always preserves
 * the highest star rating per subchapter: MAX(oldStars, newStars).
 */
export function mergeChaptersMaxStars(oldJson = {}, newJson = {}) {
  const merged = { ...(oldJson || {}) };
  for (const [subchapterKey, newStarsRaw] of Object.entries(newJson || {})) {
    const newStars = Number(newStarsRaw) || 0;
    const oldStars = Number(merged[subchapterKey]) || 0;
    if (newStars > oldStars) {
      merged[subchapterKey] = Math.min(3, newStars);
    }
  }
  return merged;
}

export class OpenUQuestLocalDB extends Dexie {
  constructor(dbName = 'OpenUQuestLocalDB') {
    super(dbName);

    this.version(2).stores({
      profile: 'id, username, friendCode, totalXp, weeklyXp, streakDays, lastStudyDate, hearts, activeCourseId, leagueTier',
      questProgress: '[courseId+chapterId+subchapterId], courseId, chapterId, status, stars, bestScore, attempts, updatedAt',
      fsrsCards: '[courseId+itemId], courseId, chapterId, itemType, s, d, reps, lapses, state, lastReview, nextDue',
      examAttempts: '++id, [courseId+examId], courseId, score, totalQuestions, timeMs, completedAt',
      achievements: 'id, courseId, unlockedAt',
      socialCache: 'key, courseId, updatedAt',
      syncQueue: '++id, actionType, courseId, createdAt, synced',
      contentCache: 'key, updatedAt'
    });
  }

  /**
   * Backward-compatible getter so modules referencing localDB.progress or localDB.questProgress both work.
   */
  get progress() {
    return this.questProgress;
  }

  /**
   * Initializes or retrieves the local student profile in 0ms (Anonymous-First Onboarding).
   */
  async ensureDefaultProfile(defaultCourseId = '20594_os') {
    let prof = await this.profile.get('local_player');
    if (!prof) {
      const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
      prof = {
        id: 'local_player',
        cloudUserId: null,
        username: 'יאיר קורצמן',
        friendCode: `OU-${randomSuffix}`,
        avatarBadge: 'kernel_master',
        leagueTier: 'gold_scheduler',
        totalXp: 1450,
        weeklyXp: 640,
        streakDays: 14,
        streakFreezeCount: 2,
        hearts: 5,
        maxHearts: 5,
        activeCourseId: defaultCourseId,
        lastStudyDate: new Date().toISOString().slice(0, 10),
        updatedAt: Date.now()
      };
      await this.profile.put(prof);
    }
    return prof;
  }

  /**
   * Switches the active OpenU course (e.g. '20594_os' -> '20109_linear_algebra_1' -> '20474_infi_1')
   * without losing progress in any course!
   */
  async switchActiveCourse(newCourseId) {
    const prof = await this.ensureDefaultProfile(newCourseId);
    prof.activeCourseId = newCourseId;
    prof.updatedAt = Date.now();
    await this.profile.put(prof);
    return prof;
  }

  /**
   * Saves stage completion atomically to questProgress, updates profile XP/Streak,
   * and appends a single compact delta to syncQueue (Outbox Pattern).
   */
  async recordSubchapterCompletion({
    courseId = '20594_os',
    chapterId,
    subchapterId,
    stars,
    score,
    xpEarned = 50,
    isBoss = false
  }) {
    const now = Date.now();
    const clampedStars = Math.max(0, Math.min(3, Number(stars) || 0));

    return this.transaction('rw', this.profile, this.questProgress, this.syncQueue, async () => {
      const existing = await this.questProgress.get([courseId, chapterId, String(subchapterId)]);
      const bestStars = existing ? Math.max(existing.stars || 0, clampedStars) : clampedStars;
      const bestScore = existing ? Math.max(existing.bestScore || 0, score || 0) : (score || 0);
      const attempts = existing ? (existing.attempts || 0) + 1 : 1;

      const record = {
        courseId,
        chapterId: Number(chapterId),
        subchapterId: String(subchapterId),
        status: bestStars >= 3 ? 'mastered' : 'completed',
        stars: bestStars,
        bestScore,
        attempts,
        isBoss: Boolean(isBoss),
        updatedAt: now
      };
      await this.questProgress.put(record);

      const prof = await this.ensureDefaultProfile(courseId);
      const todayStr = new Date(now).toISOString().slice(0, 10);
      let nextStreak = prof.streakDays || 1;
      if (prof.lastStudyDate !== todayStr) {
        nextStreak += 1;
      }

      prof.totalXp = (prof.totalXp || 0) + xpEarned;
      prof.weeklyXp = (prof.weeklyXp || 0) + xpEarned;
      prof.streakDays = nextStreak;
      prof.lastStudyDate = todayStr;
      prof.activeCourseId = courseId;
      prof.updatedAt = now;
      await this.profile.put(prof);

      await this.syncQueue.add({
        actionType: 'STAGE_COMPLETE',
        courseId,
        payload: {
          courseId,
          chapterId: Number(chapterId),
          subchapterId: String(subchapterId),
          stars: bestStars,
          xpDelta: xpEarned,
          isBoss: Boolean(isBoss),
          streakDays: nextStreak,
          hearts: prof.hearts
        },
        createdAt: now,
        synced: 0
      });

      return { progress: record, profile: prof };
    });
  }

  /**
   * Builds the compact chapters_json JSONB map (e.g. {"1.1":3, "1.2":2}) for a given courseId
   * and merges it with any remote JSONB map using CRDT Monotonic Max Merge.
   */
  async buildCourseMasteryPayload(courseId = '20594_os', remoteChaptersJson = {}) {
    const rows = await this.questProgress.where('courseId').equals(courseId).toArray();
    const localMap = {};
    let bossesDefeated = 0;

    for (const r of rows) {
      if (r.stars > 0) {
        localMap[String(r.subchapterId)] = r.stars;
      }
      if (r.isBoss && r.stars > 0) {
        bossesDefeated += 1;
      }
    }

    const chaptersJson = mergeChaptersMaxStars(remoteChaptersJson, localMap);
    const starsEarned = Object.values(chaptersJson).reduce((acc, v) => acc + Number(v || 0), 0);

    return {
      courseId,
      starsEarned,
      bossesDefeated,
      chaptersJson
    };
  }
}

export const localDB = new OpenUQuestLocalDB();
