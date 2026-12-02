-- ============================================================================
-- OpenU Quest v10.0 — Hardened Supabase Free Tier Schema, Anti-Cheat & Ghost Duels
-- File: supabase_v10_hardened_schema.sql
-- Agent: Wave 10 Agent 06 (Hardened Supabase, Anti-Cheat SQL & Ghost Replay Duels)
--
-- Security & Free-Tier Hardening Guarantees:
--  1. Strict Row-Level Security (RLS) on every public table; zero direct client XP writes.
--  2. Atomic Idempotency via `processed_sync_batches(batch_id PK, user_id, processed_at)`.
--  3. Server-Side Anti-Cheat inside `sync_player_batch`:
--       - MAX_XP_PER_HOUR   = 1200 XP (60-minute sliding window)
--       - MAX_XP_PER_EVENT  = 150 XP per single action
--       - MAX_EVENTS_BATCH  = 100 events per RPC call
--       - MAX_FUTURE_SKEW   = 300 seconds (rejects fabricated future timestamps)
--       - Audit trail in `anti_cheat_audit_log` for rejected/clamped payloads.
--  4. Asynchronous Ghost Replay Duels (`ghost_replay_runs` + RPC matchmaking):
--       - 0 Supabase Realtime WebSocket connections required (preserves 200-conn Free Tier).
--  5. Unified FSRS-6 Card State persistence (`fsrs6_card_states`) compatible with Agent 04.
--  6. Automated Keep-Alive & Health-Check RPC (`health_check`) for GitHub Actions cron.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. PLAYER PROFILES (XP, Streak, Kernel Bits, 6-Tier League Rank)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  user_id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name       TEXT NOT NULL DEFAULT 'סטודנט או"פ' CHECK (char_length(display_name) BETWEEN 2 AND 40),
  avatar_id          TEXT NOT NULL DEFAULT 'avital',
  friend_code        TEXT UNIQUE NOT NULL DEFAULT upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8)),
  total_xp           INTEGER NOT NULL DEFAULT 0 CHECK (total_xp >= 0),
  weekly_xp          INTEGER NOT NULL DEFAULT 0 CHECK (weekly_xp >= 0),
  streak_days        INTEGER NOT NULL DEFAULT 0 CHECK (streak_days >= 0),
  streak_freezes     INTEGER NOT NULL DEFAULT 1 CHECK (streak_freezes BETWEEN 0 AND 5),
  kernel_bits        INTEGER NOT NULL DEFAULT 50 CHECK (kernel_bits >= 0),
  league_tier        TEXT NOT NULL DEFAULT 'bronze'
                     CHECK (league_tier IN ('bronze', 'silver', 'gold', 'diamond', 'kernel_master', 'linus')),
  last_active_date   DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_weekly_league ON public.profiles (league_tier, weekly_xp DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_total_xp ON public.profiles (total_xp DESC);

-- ----------------------------------------------------------------------------
-- 2. COURSE MASTERY & CRDT PROGRESS (9 Canonical OpenU Courses)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.course_mastery (
  user_id            UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id          TEXT NOT NULL CHECK (course_id ~ '^[0-9]{5}(_[a-z0-9_]+)?$'),
  chapters_json      JSONB NOT NULL DEFAULT '{}'::JSONB,
  topics_completed   JSONB NOT NULL DEFAULT '{}'::JSONB,
  achievements_json  JSONB NOT NULL DEFAULT '[]'::JSONB,
  mastery_pct        NUMERIC(5,2) NOT NULL DEFAULT 0.00 CHECK (mastery_pct BETWEEN 0 AND 100),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, course_id)
);

-- ----------------------------------------------------------------------------
-- 3. UNIFIED FSRS-6 CARD STATES (Synced with Wave 10 Agent 04)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.fsrs6_card_states (
  user_id            UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id          TEXT NOT NULL,
  card_id            TEXT NOT NULL,
  stability          DOUBLE PRECISION NOT NULL DEFAULT 0.4 CHECK (stability >= 0),
  difficulty         DOUBLE PRECISION NOT NULL DEFAULT 5.0 CHECK (difficulty BETWEEN 1.0 AND 10.0),
  elapsed_days       INTEGER NOT NULL DEFAULT 0 CHECK (elapsed_days >= 0),
  scheduled_days     INTEGER NOT NULL DEFAULT 0 CHECK (scheduled_days >= 0),
  reps               INTEGER NOT NULL DEFAULT 0 CHECK (reps >= 0),
  lapses             INTEGER NOT NULL DEFAULT 0 CHECK (lapses >= 0),
  state              SMALLINT NOT NULL DEFAULT 0 CHECK (state BETWEEN 0 AND 3), -- 0=New,1=Learning,2=Review,3=Relearning
  due_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_review_at     TIMESTAMPTZ,
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, course_id, card_id)
);

CREATE INDEX IF NOT EXISTS idx_fsrs6_due ON public.fsrs6_card_states (user_id, course_id, due_at ASC);

-- ----------------------------------------------------------------------------
-- 4. IDEMPOTENCY & ANTI-CHEAT TABLES (CRITICAL WAVE 10 HARDENING)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.processed_sync_batches (
  batch_id           UUID PRIMARY KEY,
  user_id            UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  payload_hash       TEXT NOT NULL CHECK (char_length(payload_hash) BETWEEN 8 AND 128),
  events_count       INTEGER NOT NULL DEFAULT 0 CHECK (events_count >= 0),
  xp_requested       INTEGER NOT NULL DEFAULT 0 CHECK (xp_requested >= 0),
  xp_awarded         INTEGER NOT NULL DEFAULT 0 CHECK (xp_awarded >= 0),
  status             TEXT NOT NULL DEFAULT 'accepted'
                     CHECK (status IN ('accepted', 'clamped_rate_limit', 'rejected_anticheat')),
  processed_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_processed_batches_user_window
  ON public.processed_sync_batches (user_id, processed_at DESC);

CREATE TABLE IF NOT EXISTS public.anti_cheat_audit_log (
  audit_id           BIGSERIAL PRIMARY KEY,
  user_id            UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  batch_id           UUID,
  reason_code        TEXT NOT NULL,
  details            JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_anticheat_audit_user ON public.anti_cheat_audit_log (user_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 5. GHOST REPLAY DUELS (DEFAULT COMPETITIVE MODE — 0 REALTIME CONNECTIONS!)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ghost_replay_runs (
  run_id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name       TEXT NOT NULL CHECK (char_length(display_name) BETWEEN 2 AND 40),
  avatar_id          TEXT NOT NULL DEFAULT 'avital',
  course_id          TEXT NOT NULL DEFAULT '20594_os',
  arena_id           TEXT NOT NULL, -- e.g. 'G01'..'G10' or 'exam_2025a'
  score              INTEGER NOT NULL CHECK (score BETWEEN 0 AND 100000),
  duration_ms        INTEGER NOT NULL CHECK (duration_ms BETWEEN 3000 AND 1800000),
  accuracy_pct       NUMERIC(5,2) NOT NULL CHECK (accuracy_pct BETWEEN 0 AND 100),
  max_combo          INTEGER NOT NULL DEFAULT 0 CHECK (max_combo BETWEEN 0 AND 500),
  -- Compact timeline array: [{ tMs, pct, score, combo }] capped to 120 keyframes
  timeline_frames    JSONB NOT NULL DEFAULT '[]'::JSONB
                     CHECK (jsonb_typeof(timeline_frames) = 'array' AND jsonb_array_length(timeline_frames) <= 120),
  league_tier        TEXT NOT NULL DEFAULT 'bronze',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ghost_runs_matchmaking
  ON public.ghost_replay_runs (course_id, arena_id, score DESC, created_at DESC);

-- ----------------------------------------------------------------------------
-- 6. WEEKLY LEAGUE SNAPSHOTS & KEEP-ALIVE HEARTBEAT TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.daily_keepalive_pings (
  ping_id            BIGSERIAL PRIMARY KEY,
  source             TEXT NOT NULL DEFAULT 'github_actions',
  status             TEXT NOT NULL DEFAULT 'ok',
  pinged_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. STRICT ROW-LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_mastery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fsrs6_card_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.processed_sync_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anti_cheat_audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ghost_replay_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_keepalive_pings ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read leaderboard-safe columns or their own profile;
-- direct client UPDATE of total_xp / weekly_xp is BLOCKED (must go through sync_player_batch RPC!)
DROP POLICY IF EXISTS profiles_select_authenticated ON public.profiles;
CREATE POLICY profiles_select_authenticated ON public.profiles
  FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS profiles_insert_own ON public.profiles;
CREATE POLICY profiles_insert_own ON public.profiles
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id AND total_xp = 0 AND weekly_xp = 0);

DROP POLICY IF EXISTS profiles_update_cosmetic_only ON public.profiles;
CREATE POLICY profiles_update_cosmetic_only ON public.profiles
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Course mastery & FSRS-6: strict owner-only read; writes go through hardened RPC
DROP POLICY IF EXISTS mastery_owner_select ON public.course_mastery;
CREATE POLICY mastery_owner_select ON public.course_mastery
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS fsrs6_owner_select ON public.fsrs6_card_states;
CREATE POLICY fsrs6_owner_select ON public.fsrs6_card_states
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Processed sync batches: users may inspect only their own batch receipts
DROP POLICY IF EXISTS batches_owner_select ON public.processed_sync_batches;
CREATE POLICY batches_owner_select ON public.processed_sync_batches
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Anti-cheat audit log: zero client access (service_role only)
DROP POLICY IF EXISTS anticheat_no_client ON public.anti_cheat_audit_log;
CREATE POLICY anticheat_no_client ON public.anti_cheat_audit_log
  FOR SELECT TO authenticated USING (false);

-- Ghost replay runs: authenticated users can read ghosts for matchmaking; inserts via RPC
DROP POLICY IF EXISTS ghost_runs_select_all ON public.ghost_replay_runs;
CREATE POLICY ghost_runs_select_all ON public.ghost_replay_runs
  FOR SELECT TO authenticated USING (true);

-- Keepalive pings: service_role only (no anonymous/authenticated client reads)
DROP POLICY IF EXISTS keepalive_no_client ON public.daily_keepalive_pings;
CREATE POLICY keepalive_no_client ON public.daily_keepalive_pings
  FOR SELECT TO authenticated USING (false);

-- Prevent direct XP tampering via column-level trigger on profiles
CREATE OR REPLACE FUNCTION public.guard_profile_xp_immutable()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF current_setting('app.openu_rpc_trusted', true) IS DISTINCT FROM 'true' THEN
    IF NEW.total_xp <> OLD.total_xp OR NEW.weekly_xp <> OLD.weekly_xp OR NEW.league_tier <> OLD.league_tier THEN
      RAISE EXCEPTION 'Direct XP or league mutation is forbidden; use sync_player_batch RPC';
    END IF;
  END IF;
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_profile_xp ON public.profiles;
CREATE TRIGGER trg_guard_profile_xp
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.guard_profile_xp_immutable();

-- ----------------------------------------------------------------------------
-- 8. HELPER FUNCTIONS: LEAGUE TIER & CRDT MAX-MASTERY MERGE
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.compute_league_tier(p_weekly_xp INTEGER)
RETURNS TEXT
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE
    WHEN p_weekly_xp >= 4500 THEN 'linus'
    WHEN p_weekly_xp >= 2800 THEN 'kernel_master'
    WHEN p_weekly_xp >= 1600 THEN 'diamond'
    WHEN p_weekly_xp >= 800  THEN 'gold'
    WHEN p_weekly_xp >= 300  THEN 'silver'
    ELSE 'bronze'
  END;
$$;

CREATE OR REPLACE FUNCTION public.merge_jsonb_max_numeric(p_old JSONB, p_new JSONB)
RETURNS JSONB
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_res JSONB := COALESCE(p_old, '{}'::JSONB);
  v_key TEXT;
  v_val JSONB;
BEGIN
  IF p_new IS NULL OR jsonb_typeof(p_new) <> 'object' THEN
    RETURN v_res;
  END IF;
  FOR v_key, v_val IN SELECT * FROM jsonb_each(p_new) LOOP
    IF v_res ? v_key AND jsonb_typeof(v_res -> v_key) = 'number' AND jsonb_typeof(v_val) = 'number' THEN
      v_res := jsonb_set(v_res, ARRAY[v_key], to_jsonb(GREATEST((v_res ->> v_key)::NUMERIC, (v_val #>> '{}')::NUMERIC)));
    ELSE
      v_res := jsonb_set(v_res, ARRAY[v_key], v_val);
    END IF;
  END LOOP;
  RETURN v_res;
END;
$$;

-- ----------------------------------------------------------------------------
-- 9. HARDENED IDEMPOTENT & ANTI-CHEAT RPC: sync_player_batch
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.sync_player_batch(
  p_batch_id      UUID,
  p_payload_hash  TEXT,
  p_course_id     TEXT DEFAULT '20594_os',
  p_events        JSONB DEFAULT '[]'::JSONB,
  p_progress      JSONB DEFAULT '{}'::JSONB,
  p_fsrs6_cards   JSONB DEFAULT '[]'::JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  -- Anti-Cheat Constants
  c_max_xp_per_hour    CONSTANT INTEGER := 1200;
  c_max_xp_per_event   CONSTANT INTEGER := 150;
  c_max_events_batch   CONSTANT INTEGER := 100;
  c_max_future_skew    CONSTANT INTERVAL := INTERVAL '5 minutes';

  v_uid                UUID := auth.uid();
  v_existing           RECORD;
  v_events_len         INTEGER;
  v_ev                 JSONB;
  v_ev_xp              INTEGER;
  v_ev_ts              TIMESTAMPTZ;
  v_requested_xp       INTEGER := 0;
  v_valid_xp           INTEGER := 0;
  v_hourly_used        INTEGER := 0;
  v_hourly_remaining   INTEGER := 0;
  v_awarded_xp         INTEGER := 0;
  v_status             TEXT := 'accepted';
  v_new_total_xp       INTEGER := 0;
  v_new_weekly_xp      INTEGER := 0;
  v_new_tier           TEXT := 'bronze';
  v_card               JSONB;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthenticated sync_player_batch call';
  END IF;

  IF p_batch_id IS NULL OR p_payload_hash IS NULL OR char_length(p_payload_hash) < 8 THEN
    RAISE EXCEPTION 'Invalid batch_id or payload_hash';
  END IF;

  -- 1. Idempotency Check: Return cached receipt if batch_id already processed
  SELECT batch_id, xp_awarded, status, processed_at
    INTO v_existing
    FROM public.processed_sync_batches
   WHERE batch_id = p_batch_id;

  IF FOUND THEN
    INSERT INTO public.anti_cheat_audit_log (user_id, batch_id, reason_code, details)
    VALUES (v_uid, p_batch_id, 'DUPLICATE_BATCH_REPLAY', jsonb_build_object('original_xp', v_existing.xp_awarded));
    RETURN jsonb_build_object(
      'ok', true,
      'already_processed', true,
      'batch_id', p_batch_id,
      'xp_awarded', 0,
      'original_xp_awarded', v_existing.xp_awarded,
      'status', v_existing.status
    );
  END IF;

  -- 2. Validate events array shape & batch size
  IF jsonb_typeof(p_events) <> 'array' THEN
    RAISE EXCEPTION 'p_events must be a JSON array';
  END IF;
  v_events_len := jsonb_array_length(p_events);
  IF v_events_len > c_max_events_batch THEN
    INSERT INTO public.anti_cheat_audit_log (user_id, batch_id, reason_code, details)
    VALUES (v_uid, p_batch_id, 'INVALID_EVENT_COUNT', jsonb_build_object('count', v_events_len));
    RAISE EXCEPTION 'Batch exceeds MAX_EVENTS_PER_BATCH (%)', c_max_events_batch;
  END IF;

  -- 3. Per-Event Anti-Cheat Validation (XP Cap & Future Timestamp Skew)
  FOR v_ev IN SELECT * FROM jsonb_array_elements(p_events) LOOP
    v_ev_xp := COALESCE((v_ev ->> 'xp')::INTEGER, 0);
    IF v_ev_xp < 0 THEN
      v_ev_xp := 0;
    END IF;
    v_requested_xp := v_requested_xp + v_ev_xp;

    -- Check future timestamp spoofing
    IF v_ev ? 'ts' THEN
      v_ev_ts := (v_ev ->> 'ts')::TIMESTAMPTZ;
      IF v_ev_ts > NOW() + c_max_future_skew THEN
        INSERT INTO public.anti_cheat_audit_log (user_id, batch_id, reason_code, details)
        VALUES (v_uid, p_batch_id, 'FUTURE_TIMESTAMP_SKEW', jsonb_build_object('ts', v_ev_ts));
        CONTINUE;
      END IF;
    END IF;

    -- Clamp single-event XP to MAX_XP_PER_EVENT
    IF v_ev_xp > c_max_xp_per_event THEN
      INSERT INTO public.anti_cheat_audit_log (user_id, batch_id, reason_code, details)
      VALUES (v_uid, p_batch_id, 'XP_EVENT_CAP_EXCEEDED', jsonb_build_object('requested', v_ev_xp, 'cap', c_max_xp_per_event));
      v_ev_xp := c_max_xp_per_event;
      v_status := 'clamped_rate_limit';
    END IF;

    v_valid_xp := v_valid_xp + v_ev_xp;
  END LOOP;

  -- 4. Sliding 60-Minute Window MAX_XP_PER_HOUR Enforcement
  SELECT COALESCE(SUM(xp_awarded), 0)
    INTO v_hourly_used
    FROM public.processed_sync_batches
   WHERE user_id = v_uid
     AND processed_at >= NOW() - INTERVAL '1 hour';

  v_hourly_remaining := GREATEST(0, c_max_xp_per_hour - v_hourly_used);
  IF v_valid_xp > v_hourly_remaining THEN
    v_awarded_xp := v_hourly_remaining;
    v_status := 'clamped_rate_limit';
    INSERT INTO public.anti_cheat_audit_log (user_id, batch_id, reason_code, details)
    VALUES (v_uid, p_batch_id, 'HOURLY_XP_CAP_EXCEEDED',
            jsonb_build_object('hourly_used', v_hourly_used, 'valid_xp', v_valid_xp, 'awarded', v_awarded_xp, 'cap', c_max_xp_per_hour));
  ELSE
    v_awarded_xp := v_valid_xp;
  END IF;

  -- 5. Atomically record batch receipt (race-condition safe via PK constraint)
  INSERT INTO public.processed_sync_batches (batch_id, user_id, payload_hash, events_count, xp_requested, xp_awarded, status)
  VALUES (p_batch_id, v_uid, p_payload_hash, v_events_len, v_requested_xp, v_awarded_xp, v_status);

  -- 6. Upsert Profile XP & League Tier inside trusted RPC context
  PERFORM set_config('app.openu_rpc_trusted', 'true', true);

  INSERT INTO public.profiles (user_id, total_xp, weekly_xp, league_tier, streak_days, last_active_date)
  VALUES (v_uid, v_awarded_xp, v_awarded_xp, public.compute_league_tier(v_awarded_xp), 1, CURRENT_DATE)
  ON CONFLICT (user_id) DO UPDATE
    SET total_xp = public.profiles.total_xp + v_awarded_xp,
        weekly_xp = public.profiles.weekly_xp + v_awarded_xp,
        league_tier = public.compute_league_tier(public.profiles.weekly_xp + v_awarded_xp),
        streak_days = CASE
          WHEN public.profiles.last_active_date = CURRENT_DATE THEN public.profiles.streak_days
          WHEN public.profiles.last_active_date = CURRENT_DATE - 1 THEN public.profiles.streak_days + 1
          ELSE 1
        END,
        last_active_date = CURRENT_DATE,
        updated_at = NOW()
  RETURNING total_xp, weekly_xp, league_tier INTO v_new_total_xp, v_new_weekly_xp, v_new_tier;

  -- 7. CRDT Merge Course Mastery
  IF p_progress IS NOT NULL AND jsonb_typeof(p_progress) = 'object' THEN
    INSERT INTO public.course_mastery (user_id, course_id, chapters_json, topics_completed, updated_at)
    VALUES (
      v_uid,
      COALESCE(p_course_id, '20594_os'),
      COALESCE(p_progress -> 'chapters', '{}'::JSONB),
      COALESCE(p_progress -> 'topics', '{}'::JSONB),
      NOW()
    )
    ON CONFLICT (user_id, course_id) DO UPDATE
      SET chapters_json = public.merge_jsonb_max_numeric(public.course_mastery.chapters_json, EXCLUDED.chapters_json),
          topics_completed = public.course_mastery.topics_completed || EXCLUDED.topics_completed,
          updated_at = NOW();
  END IF;

  -- 8. Upsert FSRS-6 Card States (Last-Write-Wins by last_review_at)
  IF p_fsrs6_cards IS NOT NULL AND jsonb_typeof(p_fsrs6_cards) = 'array' THEN
    FOR v_card IN SELECT * FROM jsonb_array_elements(p_fsrs6_cards) LOOP
      INSERT INTO public.fsrs6_card_states (
        user_id, course_id, card_id, stability, difficulty, elapsed_days,
        scheduled_days, reps, lapses, state, due_at, last_review_at, updated_at
      )
      VALUES (
        v_uid,
        COALESCE(v_card ->> 'courseId', p_course_id, '20594_os'),
        v_card ->> 'cardId',
        GREATEST(0.0, COALESCE((v_card ->> 'stability')::DOUBLE PRECISION, 0.4)),
        LEAST(10.0, GREATEST(1.0, COALESCE((v_card ->> 'difficulty')::DOUBLE PRECISION, 5.0))),
        GREATEST(0, COALESCE((v_card ->> 'elapsedDays')::INTEGER, 0)),
        GREATEST(0, COALESCE((v_card ->> 'scheduledDays')::INTEGER, 0)),
        GREATEST(0, COALESCE((v_card ->> 'reps')::INTEGER, 0)),
        GREATEST(0, COALESCE((v_card ->> 'lapses')::INTEGER, 0)),
        LEAST(3, GREATEST(0, COALESCE((v_card ->> 'state')::SMALLINT, 0))),
        COALESCE((v_card ->> 'dueAt')::TIMESTAMPTZ, NOW()),
        (v_card ->> 'lastReviewAt')::TIMESTAMPTZ,
        NOW()
      )
      ON CONFLICT (user_id, course_id, card_id) DO UPDATE
        SET stability      = EXCLUDED.stability,
            difficulty     = EXCLUDED.difficulty,
            elapsed_days   = EXCLUDED.elapsed_days,
            scheduled_days = EXCLUDED.scheduled_days,
            reps           = GREATEST(public.fsrs6_card_states.reps, EXCLUDED.reps),
            lapses         = GREATEST(public.fsrs6_card_states.lapses, EXCLUDED.lapses),
            state          = EXCLUDED.state,
            due_at         = EXCLUDED.due_at,
            last_review_at = EXCLUDED.last_review_at,
            updated_at     = NOW()
       WHERE public.fsrs6_card_states.last_review_at IS NULL
          OR EXCLUDED.last_review_at >= public.fsrs6_card_states.last_review_at;
    END LOOP;
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'already_processed', false,
    'batch_id', p_batch_id,
    'xp_requested', v_requested_xp,
    'xp_awarded', v_awarded_xp,
    'hourly_xp_remaining', GREATEST(0, v_hourly_remaining - v_awarded_xp),
    'total_xp', v_new_total_xp,
    'weekly_xp', v_new_weekly_xp,
    'league_tier', v_new_tier,
    'status', v_status
  );
END;
$$;

-- ----------------------------------------------------------------------------
-- 10. GHOST REPLAY DUELS RPCs (0 REALTIME WEBSOCKET CONNECTIONS!)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.submit_ghost_replay(
  p_course_id       TEXT,
  p_arena_id        TEXT,
  p_score           INTEGER,
  p_duration_ms     INTEGER,
  p_accuracy_pct    NUMERIC,
  p_max_combo       INTEGER,
  p_timeline_frames JSONB
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid   UUID := auth.uid();
  v_prof  RECORD;
  v_id    UUID;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthenticated'; END IF;
  SELECT display_name, avatar_id, league_tier INTO v_prof FROM public.profiles WHERE user_id = v_uid;
  INSERT INTO public.ghost_replay_runs (
    user_id, display_name, avatar_id, course_id, arena_id,
    score, duration_ms, accuracy_pct, max_combo, timeline_frames, league_tier
  )
  VALUES (
    v_uid,
    COALESCE(v_prof.display_name, 'סטודנט או"פ'),
    COALESCE(v_prof.avatar_id, 'avital'),
    COALESCE(p_course_id, '20594_os'),
    p_arena_id,
    LEAST(100000, GREATEST(0, p_score)),
    LEAST(1800000, GREATEST(3000, p_duration_ms)),
    LEAST(100, GREATEST(0, p_accuracy_pct)),
    LEAST(500, GREATEST(0, p_max_combo)),
    COALESCE(p_timeline_frames, '[]'::JSONB),
    COALESCE(v_prof.league_tier, 'bronze')
  )
  RETURNING run_id INTO v_id;
  RETURN v_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_ghost_matchmaking(
  p_course_id     TEXT DEFAULT '20594_os',
  p_arena_id      TEXT DEFAULT 'G01',
  p_target_score  INTEGER DEFAULT 1000,
  p_limit         INTEGER DEFAULT 5
)
RETURNS TABLE (
  run_id          UUID,
  display_name    TEXT,
  avatar_id       TEXT,
  score           INTEGER,
  duration_ms     INTEGER,
  accuracy_pct    NUMERIC,
  max_combo       INTEGER,
  timeline_frames JSONB,
  league_tier     TEXT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT g.run_id, g.display_name, g.avatar_id, g.score, g.duration_ms,
         g.accuracy_pct, g.max_combo, g.timeline_frames, g.league_tier
    FROM public.ghost_replay_runs g
   WHERE g.course_id = p_course_id
     AND g.arena_id = p_arena_id
     AND g.user_id IS DISTINCT FROM auth.uid()
   ORDER BY ABS(g.score - p_target_score) ASC, g.created_at DESC
   LIMIT LEAST(10, GREATEST(1, p_limit));
$$;

-- ----------------------------------------------------------------------------
-- 11. KEEP-ALIVE & HEALTH-CHECK RPC (PREVENTS SUPABASE 7-DAY FREE-TIER PAUSE)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.health_check(p_source TEXT DEFAULT 'github_actions')
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ping_id BIGINT;
BEGIN
  INSERT INTO public.daily_keepalive_pings (source, status)
  VALUES (COALESCE(p_source, 'github_actions'), 'ok')
  RETURNING ping_id INTO v_ping_id;

  -- Prune old pings beyond last 90 rows to keep Free Tier storage lean
  DELETE FROM public.daily_keepalive_pings
   WHERE ping_id < (v_ping_id - 90);

  RETURN jsonb_build_object(
    'ok', true,
    'ping_id', v_ping_id,
    'db_time_utc', NOW(),
    'schema_version', '10.0.0-hardened'
  );
END;
$$;

-- Grant execute permissions cleanly
REVOKE ALL ON FUNCTION public.health_check(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.health_check(TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION public.sync_player_batch(UUID, TEXT, TEXT, JSONB, JSONB, JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_ghost_replay(TEXT, TEXT, INTEGER, INTEGER, NUMERIC, INTEGER, JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_ghost_matchmaking(TEXT, TEXT, INTEGER, INTEGER) TO authenticated;
