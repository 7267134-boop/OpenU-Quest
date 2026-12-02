/**
 * OpenU Quest — Folder 02: Cloud Sync & Zero-Cost Supabase Client
 * קובץ: src/core/db.cloud.js
 *
 * תפקיד:
 * 1. ניהול חיבור ל-Supabase Free Tier בעלות $0.
 * 2. תמיכה במצב Anonymous-First ושדרוג חלק ל-Google Sign-In בלי לאבד התקדמות מקומית.
 * 3. Debounced Batch Sync: איחוד כל פעולות ה-Outbox המקומיות לקריאת RPC אחת (sync_player_batch).
 * 4. שליפת טבלת המובילים השבועית (Top 30 Cohort), ניהול חברים ושליחת דחיפות עידוד (Nudges).
 */

import { createClient } from '@supabase/supabase-js';
import { localDB, getOrInitLocalProfile, buildCompactCourseSyncPayload, mergeLocalAndCloudMastery } from './db.local.js';

const SUPABASE_URL = import.meta?.env?.VITE_SUPABASE_URL || 'https://your-project-ref.supabase.co';
const SUPABASE_ANON_KEY = import.meta?.env?.VITE_SUPABASE_ANON_KEY || 'your-public-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});

let syncTimer = null;
const SYNC_DEBOUNCE_MS = 4000; // מאחד פעולות רצופות לשאילתת UPSERT אחת בלבד

/**
 * התחברות עם Google ושדרוג הפרופיל המקומי לענן ללא איבוד נתונים
 */
export async function signInWithGoogleAndMergeLocal() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });
  if (error) throw error;
  return data;
}

/**
 * סנכרון אצווה חסכוני (Debounced Batch Sync) מה-Outbox המקומי אל Supabase
 */
export function scheduleDebouncedCloudSync(courseId = '20594_os') {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    flushSyncQueueToCloud(courseId).catch((err) => {
      console.warn('[OpenU Quest Sync] שמור בתור אופליין עד לחזרת הרשת:', err.message);
    });
  }, SYNC_DEBOUNCE_MS);
}

/**
 * שידור כל הפעולות הממתינות ב-syncQueue בבקשת RPC אטומית אחת בלבד
 */
export async function flushSyncQueueToCloud(courseId = '20594_os') {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { status: 'offline_queued', pendingCount: await localDB.syncQueue.where('synced').equals(0).count() };
  }

  const pendingItems = await localDB.syncQueue.where('synced').equals(0).toArray();
  if (pendingItems.length === 0) {
    return { status: 'up_to_date', pendingCount: 0 };
  }

  const profile = await getOrInitLocalProfile();
  const xpDelta = pendingItems.reduce((sum, item) => sum + (item.payload?.xpDelta || 0), 0);
  const bossesDelta = pendingItems.filter((item) => item.payload?.isBossStage).length;
  const { chaptersPatch, chapterHeat } = await buildCompactCourseSyncPayload(courseId);

  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData?.session) {
    return { status: 'anonymous_local_only', pendingCount: pendingItems.length, chaptersPatch };
  }

  const { data, error } = await supabase.rpc('sync_player_batch', {
    p_course_id: courseId,
    p_xp_delta: xpDelta,
    p_streak_days: profile.streakDays || 1,
    p_bosses_defeated: bossesDelta,
    p_chapters_patch: chaptersPatch,
    p_chapter_heat: chapterHeat
  });

  if (error) throw error;

  // סימון כל הפעולות כמסונכרנות ומחיקת היסטוריה ישנה לחיסכון במקום
  const ids = pendingItems.map((i) => i.id);
  await localDB.syncQueue.bulkDelete(ids);

  return {
    status: 'synced',
    flushedOperations: ids.length,
    dbWritesUsed: 1, // שאילתת RPC אחת בלבד לכל האצווה!
    serverResponse: data
  };
}

/**
 * שליפת טבלת המובילים השבועית לקורס ולסמסטר (עם גיבוי למטמון אופליין ב-Dexie)
 */
export async function fetchCourseLeaderboard({ courseId = '20594_os', semesterCode = '2027A', leagueTier = 'gold' }) {
  const cacheKey = `leaderboard_${courseId}_${semesterCode}_${leagueTier}`;
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, username, friend_code, avatar_badge, total_xp, weekly_xp, streak_days, league_tier')
      .eq('active_course_id', courseId)
      .eq('semester_code', semesterCode)
      .eq('league_tier', leagueTier)
      .order('weekly_xp', { ascending: false })
      .limit(30);

    if (error) throw error;

    await localDB.socialCache.put({
      cacheKey,
      payload: data,
      updatedAt: Date.now()
    });
    return data;
  } catch (err) {
    const cached = await localDB.socialCache.get(cacheKey);
    return cached?.payload || [];
  }
}

/**
 * הוספת חבר ללימודים לפי קוד חבר (למשל YAIR-20594)
 */
export async function addStudyBuddyByCode(friendCode) {
  const { data, error } = await supabase.rpc('add_friend_by_code', {
    p_friend_code: friendCode
  });
  if (error) throw error;
  return data;
}

/**
 * שליחת דחיפת עידוד (Study Nudge) לחבר שעדיין לא תרגל היום
 */
export async function sendStudyNudge(receiverId, courseId = '20594_os', customMessage = null) {
  const { data: sessionData } = await supabase.auth.getSession();
  const senderId = sessionData?.session?.user?.id;
  if (!senderId) throw new Error('יש להתחבר כדי לשלוח דחיפת עידוד לחבר');

  const { data, error } = await supabase.from('study_nudges').insert({
    sender_id: senderId,
    receiver_id: receiverId,
    course_id: courseId,
    message: customMessage || 'יאללה! 5 דקות על מערכות הפעלה ושומרים על ה-Streak שלנו 🔥'
  });
  if (error) throw error;
  return data;
}

// האזנה אוטומטית לחזרת אינטרנט לצורך ריקון תור ה-Outbox
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    flushSyncQueueToCloud().catch(() => {});
  });
}
