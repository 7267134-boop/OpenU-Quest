-- Courseman v5.0: Update all 11 OpenU academic courses to exact v5.0 versions & R2 byte sizes
-- Generated automatically from publish_course_to_r2.mjs --dry-run manifests (GK v4.2.0 untouched, Discrete Math excluded)

UPDATE courses SET latest_version='22.2.0', core_size_bytes=3105098, audio_size_bytes=37195299, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20594';
UPDATE courses SET latest_version='6.2.0', core_size_bytes=2469054, audio_size_bytes=34702356, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20940';
UPDATE courses SET latest_version='3.1.0', core_size_bytes=2544689, audio_size_bytes=30930172, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20906';
UPDATE courses SET latest_version='2.2.0', core_size_bytes=1771438, audio_size_bytes=16096284, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20905';
UPDATE courses SET latest_version='3.1.0', core_size_bytes=1723015, audio_size_bytes=26384454, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20948';
UPDATE courses SET latest_version='2.0.2', core_size_bytes=2817876, audio_size_bytes=13691131, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20604';
UPDATE courses SET latest_version='2.3.0', core_size_bytes=2131949, audio_size_bytes=12053681, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20474';
UPDATE courses SET latest_version='2.2.0', core_size_bytes=2317872, audio_size_bytes=9386990, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20475';
UPDATE courses SET latest_version='2.1.0', core_size_bytes=2745603, audio_size_bytes=18071892, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20229';
UPDATE courses SET latest_version='2.0.0', core_size_bytes=2914930, audio_size_bytes=21245401, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20109';
UPDATE courses SET latest_version='3.1.0', core_size_bytes=2718085, audio_size_bytes=25934925, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20551';
