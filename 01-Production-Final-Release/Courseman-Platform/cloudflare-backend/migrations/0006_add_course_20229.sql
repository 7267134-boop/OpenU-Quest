-- Verified Courseman D1 Migration 0006: Add Linear Algebra 2 (20229) v1.0.2
-- Matches live courseman-db schema (0001_init_schema.sql + 0002_modular_registry.sql)
INSERT INTO courses (
  course_id, title_he, subtitle_he, icon_emoji, accent_color,
  latest_version, manifest_key, core_size_bytes, audio_size_bytes,
  status, sort_order, updated_at,
  category_he, chapter_count, total_nodes, voice_clips, created_at
) VALUES (
  '20229', 'אלגברה לינארית 2 (20229)',
  '11 פרקים • 55 יחידות • 660 קולות סטודיו • 11 מעבדות • 176 שאלות אבחון',
  '💎', '#6366F1',
  '1.0.2', 'course-20229/course-manifest.json', 1485427, 16301616,
  'available', 9, strftime('%s','now'),
  'מתמטיקה', 11, 55, 660, strftime('%s','now')
)
ON CONFLICT(course_id) DO UPDATE SET
  title_he=excluded.title_he, subtitle_he=excluded.subtitle_he, icon_emoji=excluded.icon_emoji,
  accent_color=excluded.accent_color, latest_version=excluded.latest_version,
  manifest_key=excluded.manifest_key, core_size_bytes=excluded.core_size_bytes,
  audio_size_bytes=excluded.audio_size_bytes, status=excluded.status,
  sort_order=excluded.sort_order, updated_at=excluded.updated_at,
  category_he=excluded.category_he, chapter_count=excluded.chapter_count,
  total_nodes=excluded.total_nodes, voice_clips=excluded.voice_clips;
