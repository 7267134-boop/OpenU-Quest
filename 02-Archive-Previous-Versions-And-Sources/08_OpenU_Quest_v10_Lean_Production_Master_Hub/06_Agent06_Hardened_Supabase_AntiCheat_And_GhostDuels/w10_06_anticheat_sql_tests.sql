-- ============================================================================
-- OpenU Quest v10.0 — Automated Anti-Cheat & Idempotency SQL Verification Suite
-- File: w10_06_anticheat_sql_tests.sql
-- Run against a staging/dev Supabase PostgreSQL database inside a rollback transaction:
--   psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f w10_06_anticheat_sql_tests.sql
-- ============================================================================

BEGIN;

DO $$
DECLARE
  v_test_uid UUID := gen_random_uuid();
  v_b1       UUID := gen_random_uuid();
  v_b2       UUID := gen_random_uuid();
  v_b3       UUID := gen_random_uuid();
  v_r1       JSONB;
  v_r2       JSONB;
  v_r3       JSONB;
  v_r4       JSONB;
  v_ghost_id UUID;
BEGIN
  -- Seed synthetic auth user for transactional test
  INSERT INTO auth.users (id, email) VALUES (v_test_uid, 'qa_agent06@openu.quest') ON CONFLICT DO NOTHING;
  PERFORM set_config('request.jwt.claim.sub', v_test_uid::text, true);

  -- TEST 1: Normal sync batch (+50 XP)
  v_r1 := public.sync_player_batch(
    v_b1, 'hash_normal_001', '20594_os',
    jsonb_build_array(jsonb_build_object('xp', 25, 'ts', NOW()), jsonb_build_object('xp', 25, 'ts', NOW())),
    '{"chapters":{"1":3}}'::JSONB, '[]'::JSONB
  );
  ASSERT (v_r1 ->> 'xp_awarded')::INT = 50, 'TEST 1 FAILED: Expected 50 XP awarded';
  ASSERT (v_r1 ->> 'already_processed')::BOOLEAN = false, 'TEST 1 FAILED: Should not be duplicate';

  -- TEST 2: Idempotent Duplicate Batch Replay Attack (same batch_id must award 0 XP!)
  v_r2 := public.sync_player_batch(
    v_b1, 'hash_normal_001', '20594_os',
    jsonb_build_array(jsonb_build_object('xp', 25, 'ts', NOW())),
    '{}'::JSONB, '[]'::JSONB
  );
  ASSERT (v_r2 ->> 'already_processed')::BOOLEAN = true, 'TEST 2 FAILED: Duplicate batch not detected';
  ASSERT (v_r2 ->> 'xp_awarded')::INT = 0, 'TEST 2 FAILED: Duplicate batch awarded XP!';

  -- TEST 3: Single-Event XP Injection Attack (+99999 XP must clamp to MAX_XP_PER_EVENT = 150)
  v_r3 := public.sync_player_batch(
    v_b2, 'hash_cheat_99999', '20594_os',
    jsonb_build_array(jsonb_build_object('xp', 99999, 'ts', NOW())),
    '{}'::JSONB, '[]'::JSONB
  );
  ASSERT (v_r3 ->> 'xp_awarded')::INT = 150, 'TEST 3 FAILED: Single-event XP injection not clamped to 150';
  ASSERT (v_r3 ->> 'status') = 'clamped_rate_limit', 'TEST 3 FAILED: Expected clamped_rate_limit status';

  -- TEST 4: Burst Hourly Cap Attack (15 events x 150 XP = 2250 XP must clamp to remaining 1000 of 1200/hr)
  v_r4 := public.sync_player_batch(
    v_b3, 'hash_burst_hourly', '20594_os',
    (SELECT jsonb_agg(jsonb_build_object('xp', 150, 'ts', NOW())) FROM generate_series(1, 15)),
    '{}'::JSONB, '[]'::JSONB
  );
  ASSERT (v_r4 ->> 'xp_awarded')::INT = 1000, 'TEST 4 FAILED: Hourly cap 1200 not enforced (50+150+1000=1200)';
  ASSERT (v_r4 ->> 'hourly_xp_remaining')::INT = 0, 'TEST 4 FAILED: Remaining hourly XP should be 0';

  -- TEST 5: Ghost Replay Duel submission
  v_ghost_id := public.submit_ghost_replay(
    '20594_os', 'G01', 1420, 48500, 94.5, 9,
    '[{"tMs":0,"pct":0,"score":0},{"tMs":24000,"pct":50,"score":700},{"tMs":48500,"pct":100,"score":1420}]'::JSONB
  );
  ASSERT v_ghost_id IS NOT NULL, 'TEST 5 FAILED: Ghost replay not stored';

  RAISE NOTICE 'ALL 5 ANTI-CHEAT, IDEMPOTENCY & GHOST DUEL SQL TESTS PASSED!';
END;
$$;

ROLLBACK;
