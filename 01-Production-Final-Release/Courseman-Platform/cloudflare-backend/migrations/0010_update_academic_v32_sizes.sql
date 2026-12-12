-- Courseman v4.0.0: Update 8 upgraded academic courses to v*.2 exact R2 sizes & ensure mode='academic' across all 11 academic courses
UPDATE courses SET latest_version='21.2.0', core_size_bytes=2121713, audio_size_bytes=36599325, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20594';
UPDATE courses SET latest_version='5.2.0',  core_size_bytes=2154300, audio_size_bytes=31253711, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20940';
UPDATE courses SET latest_version='2.2.0',  core_size_bytes=2328168, audio_size_bytes=27764901, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20906';
UPDATE courses SET latest_version='2.2.0',  core_size_bytes=2583363, audio_size_bytes=15648078, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20551';
UPDATE courses SET latest_version='2.2.0',  core_size_bytes=1668155, audio_size_bytes=25620665, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20948';
UPDATE courses SET latest_version='1.2.0',  core_size_bytes=1760456, audio_size_bytes=11302594, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20604';
UPDATE courses SET latest_version='1.2.0',  core_size_bytes=1446825, audio_size_bytes=23261645, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20109';
UPDATE courses SET latest_version='1.2.0',  core_size_bytes=1575788, audio_size_bytes=14259656, mode='academic', updated_at=strftime('%s','now') WHERE course_id='20905';
UPDATE courses SET mode='academic' WHERE course_id IN ('20229', '20474', '20475');
