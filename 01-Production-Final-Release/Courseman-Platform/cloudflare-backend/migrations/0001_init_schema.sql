-- Courseman (קורסמן) — Cloudflare D1 (SQLite) Production Schema v1.0
-- Supports: Multi-Course Users, Cross-Device Progress Sync,
--           Multi-Period & Multi-Rule Leaderboards (Course / Global × Weekly / Monthly / All-Time × XP / Streak / Mastery),
--           and OTA Course Pack Version Registry.

PRAGMA foreign_keys = ON;

-- 1. Users & Authentication
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,                         -- UUID v4
  username TEXT UNIQUE NOT NULL,               -- Login handle or guest_xxxx
  display_name TEXT NOT NULL,                  -- Shown on leaderboards
  email TEXT UNIQUE,                           -- Optional (NULL for guest accounts)
  password_hash TEXT,                          -- PBKDF2-SHA256 "salt:hash"
  avatar_id TEXT NOT NULL DEFAULT 'avital',    -- avital | yair | maayan | yossi | dino
  is_guest INTEGER NOT NULL DEFAULT 0,         -- 1 = anonymous device account, 0 = registered
  created_at INTEGER NOT NULL,                 -- Unix timestamp (seconds)
  last_seen_at INTEGER NOT NULL
);

-- 2. Course Catalog Registry (mirrored with R2 manifests for OTA updates)
CREATE TABLE IF NOT EXISTS courses (
  course_id TEXT PRIMARY KEY,                  -- e.g. '20594', '20109', '20407'
  title_he TEXT NOT NULL,
  subtitle_he TEXT NOT NULL DEFAULT '',
  icon_emoji TEXT NOT NULL DEFAULT '🖥️',
  accent_color TEXT NOT NULL DEFAULT '#2563EB',
  latest_version TEXT NOT NULL DEFAULT '1.0.0',
  manifest_key TEXT NOT NULL,                  -- R2 key e.g. 'course-20594/course-manifest.json'
  core_size_bytes INTEGER NOT NULL DEFAULT 0,
  audio_size_bytes INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'available',    -- 'available' | 'coming_soon' | 'beta'
  sort_order INTEGER NOT NULL DEFAULT 100,
  updated_at INTEGER NOT NULL
);

-- 3. Per-User, Per-Course Progress & Stats (1 row per user × course)
CREATE TABLE IF NOT EXISTS user_course_progress (
  user_id TEXT NOT NULL,
  course_id TEXT NOT NULL,
  xp INTEGER NOT NULL DEFAULT 0,
  streak_days INTEGER NOT NULL DEFAULT 0,
  nodes_completed INTEGER NOT NULL DEFAULT 0,
  total_nodes INTEGER NOT NULL DEFAULT 91,
  accuracy_pct REAL NOT NULL DEFAULT 0.0,      -- 0..100
  installed_pack_version TEXT NOT NULL DEFAULT '',
  state_json TEXT NOT NULL DEFAULT '{}',       -- Full FSRS/bookmarks/node-states JSON blob
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, course_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
);

-- 4. Time-Stamped XP & Activity Ledger (powers Weekly / Monthly / Custom-Period Leaderboards!)
CREATE TABLE IF NOT EXISTS xp_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  course_id TEXT NOT NULL,
  delta_xp INTEGER NOT NULL,
  event_type TEXT NOT NULL DEFAULT 'lesson',   -- 'lesson' | 'quiz' | 'exam' | 'game' | 'streak_bonus'
  node_id TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,                 -- Unix timestamp (seconds)
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
);

-- 5. High-Performance Indexes for <5ms Leaderboard & Sync Queries
CREATE INDEX IF NOT EXISTS idx_ucp_course_xp ON user_course_progress(course_id, xp DESC);
CREATE INDEX IF NOT EXISTS idx_ucp_course_streak ON user_course_progress(course_id, streak_days DESC);
CREATE INDEX IF NOT EXISTS idx_ucp_course_mastery ON user_course_progress(course_id, accuracy_pct DESC, nodes_completed DESC);
CREATE INDEX IF NOT EXISTS idx_xpe_period_course ON xp_events(course_id, created_at, user_id);
CREATE INDEX IF NOT EXISTS idx_xpe_period_global ON xp_events(created_at, user_id);
CREATE INDEX IF NOT EXISTS idx_users_last_seen ON users(last_seen_at DESC);

-- 6. Seed Initial Courses (OS 20594 + Cyber 20940 Live + Extensible Future Slots)
INSERT OR IGNORE INTO courses (course_id, title_he, subtitle_he, icon_emoji, accent_color, latest_version, manifest_key, core_size_bytes, audio_size_bytes, status, sort_order, updated_at)
VALUES
  ('20594', 'מערכות הפעלה (20594)', '10 פרקים • 71 יחידות • 961 קולות סטודיו (5.4 שעות) • 10 מעבדות • מתכנן לימוד חכם • 36 מבחנים', '🖥️', '#2563EB', '19.2.0', 'course-20594/course-manifest.json', 2368431, 36599325, 'available', 1, strftime('%s','now')),
  ('20940', 'מבוא לאבטחת המרחב המקוון (20940)', '8 פרקים • 57 יחידות • 799 קולות סטודיו (4.6 שעות, 5 דמויות) • 8 מעבדות • 49 סימולציות • 30 מבחנים', '🛡️', '#0D9488', '3.2.0', 'course-20940/course-manifest.json', 2097539, 31253711, 'available', 2, strftime('%s','now')),
  ('20109', 'אלגברה לינארית 1 (20109)', 'מרחבים וקטוריים, מטריצות, דטרמיננטות וערכים עצמיים', '📐', '#7C3AED', '0.0.0', 'course-20109/course-manifest.json', 0, 0, 'coming_soon', 3, strftime('%s','now')),
  ('20407', 'מבני נתונים ומבוא לאלגוריתמים (20407)', 'עצים, גרפים, תכנות דינמי וניתוח סיבוכיות', '🌳', '#059669', '0.0.0', 'course-20407/course-manifest.json', 0, 0, 'coming_soon', 4, strftime('%s','now')),
  ('20471', 'ארגון המחשב (20471)', 'שפת סף, ארכיטקטורת מעבד, צנרת וזיכרון מטמון', '⚡', '#D97706', '0.0.0', 'course-20471/course-manifest.json', 0, 0, 'coming_soon', 5, strftime('%s','now'));
