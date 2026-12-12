-- Verified Courseman D1 Migration 0008: Add Infinitesimal Calculus 2 (20475) v1.0.1
-- Matches live courseman-db schema (0001_init_schema.sql + 0002_modular_registry.sql)
INSERT INTO courses (
  course_id, title_he, subtitle_he, icon_emoji, accent_color,
  latest_version, manifest_key, core_size_bytes, audio_size_bytes,
  status, sort_order, updated_at,
  category_he, chapter_count, total_nodes, voice_clips, created_at
) VALUES (
  '20475', 'חשבון אינפיניטסימלי 2 (20475)',
  '7 פרקים • 35 יחידות • 420 קולות סטודיו • 7 מעבדות • 24 מבחנים פתורים',
  '∫', '#10B981',
  '1.0.1', 'course-20475/course-manifest.json', 1111181, 9575204,
  'available', 11, strftime('%s','now'),
  'מתמטיקה', 7, 35, 420, strftime('%s','now')
)
ON CONFLICT(course_id) DO UPDATE SET
  title_he=excluded.title_he, subtitle_he=excluded.subtitle_he, icon_emoji=excluded.icon_emoji,
  accent_color=excluded.accent_color, latest_version=excluded.latest_version,
  manifest_key=excluded.manifest_key, core_size_bytes=excluded.core_size_bytes,
  audio_size_bytes=excluded.audio_size_bytes, status=excluded.status,
  sort_order=excluded.sort_order, updated_at=excluded.updated_at,
  category_he=excluded.category_he, chapter_count=excluded.chapter_count,
  total_nodes=excluded.total_nodes, voice_clips=excluded.voice_clips;
