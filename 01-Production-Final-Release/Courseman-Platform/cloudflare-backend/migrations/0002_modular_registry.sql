-- Courseman D1 Migration 0002: Dynamic Multi-Course Registry & Auto-Discovery (5 Live Courses!)
-- Safe to run on an existing live courseman-db instance.

ALTER TABLE courses ADD COLUMN category_he TEXT NOT NULL DEFAULT 'מדעי המחשב';
ALTER TABLE courses ADD COLUMN chapter_count INTEGER NOT NULL DEFAULT 8;
ALTER TABLE courses ADD COLUMN total_nodes INTEGER NOT NULL DEFAULT 50;
ALTER TABLE courses ADD COLUMN voice_clips INTEGER NOT NULL DEFAULT 0;
ALTER TABLE courses ADD COLUMN created_at INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS course_releases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id TEXT NOT NULL,
  version TEXT NOT NULL,
  core_size_bytes INTEGER NOT NULL DEFAULT 0,
  audio_size_bytes INTEGER NOT NULL DEFAULT 0,
  changelog_he TEXT NOT NULL DEFAULT '',
  published_at INTEGER NOT NULL,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_releases_course ON course_releases(course_id, published_at DESC);

-- Remove legacy placeholder coming_soon rows (courses appear dynamically once published!)
DELETE FROM courses WHERE status = 'coming_soon' AND latest_version = '0.0.0';
