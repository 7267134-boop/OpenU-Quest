-- ============================================================================
-- OpenU Quest — Agent 14: Unified Supabase PostgreSQL Master Schema (v4.0)
-- Target: Supabase Free Tier ($0.00/mo — 500MB DB, 50,000 MAU, Realtime)
-- Includes:
--   1. Core Tables: profiles, course_mastery, friendships, duel_matches, rite_processed_ops
--   2. Strict Row Level Security (RLS) Policies
--   3. Deterministic CRDT Monotonic Max-Stars Merge (`merge_chapters_max_stars`)
--   4. Idempotent RITE Sync RPC (`submit_rite_sync_batch`)
--   5. Friend Code Claim RPC (`claim_friend_code`) + Leaderboard RPC (`get_course_leaderboard`)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE (1 row per student, ~180B)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL CHECK (char_length(username) BETWEEN 2 AND 32),
  friend_code TEXT UNIQUE NOT NULL DEFAULT ('OU-' || upper(substr(md5(random()::text), 1, 6))),
  avatar_badge TEXT NOT NULL DEFAULT 'kernel_rookie',
  league_tier TEXT NOT NULL DEFAULT 'bronze_ring3',
  total_xp INTEGER NOT NULL DEFAULT 0 CHECK (total_xp >= 0),
  weekly_xp INTEGER NOT NULL DEFAULT 0 CHECK (weekly_xp >= 0),
  streak_days INTEGER NOT NULL DEFAULT 0 CHECK (streak_days >= 0),
  hearts INTEGER NOT NULL DEFAULT 5 CHECK (hearts BETWEEN 0 AND 5),
  last_active_date DATE NOT NULL DEFAULT CURRENT_DATE,
  active_course_id TEXT NOT NULL DEFAULT '20594_os',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_course_weekly_xp
  ON public.profiles (active_course_id, league_tier, weekly_xp DESC);

CREATE INDEX IF NOT EXISTS idx_profiles_friend_code
  ON public.profiles (friend_code);

-- ----------------------------------------------------------------------------
-- 2. COURSE MASTERY TABLE (1 compact JSONB row per student per course, ~220B)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.course_mastery (
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL,
  stars_earned INTEGER NOT NULL DEFAULT 0 CHECK (stars_earned >= 0),
  bosses_defeated INTEGER NOT NULL DEFAULT 0 CHECK (bosses_defeated >= 0),
  chapters_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, course_id)
);

CREATE INDEX IF NOT EXISTS idx_course_mastery_stars
  ON public.course_mastery (course_id, stars_earned DESC);

-- ----------------------------------------------------------------------------
-- 3. FRIENDSHIPS TABLE (Study Buddies)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.friendships (
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  friend_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, friend_id),
  CONSTRAINT no_self_friendship CHECK (user_id <> friend_id)
);

-- ----------------------------------------------------------------------------
-- 4. 1v1 GHOST & LIVE DUEL MATCHES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.duel_matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id TEXT NOT NULL DEFAULT '20594_os',
  chapter_id INTEGER NOT NULL CHECK (chapter_id BETWEEN 1 AND 15),
  duel_mode TEXT NOT NULL DEFAULT 'ghost' CHECK (duel_mode IN ('ghost', 'live_broadcast')),
  challenger_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  opponent_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  question_ids TEXT[] NOT NULL,
  challenger_score INTEGER NOT NULL DEFAULT 0,
  challenger_time_ms INTEGER NOT NULL DEFAULT 0,
  challenger_timeline JSONB NOT NULL DEFAULT '[]'::jsonb,
  opponent_score INTEGER,
  opponent_time_ms INTEGER,
  opponent_timeline JSONB DEFAULT '[]'::jsonb,
  winner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'expired')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_duel_matches_participants
  ON public.duel_matches (course_id, status, challenger_id, opponent_id);

-- ----------------------------------------------------------------------------
-- 5. RITE IDEMPOTENCY LEDGER (Prevents duplicate XP on network retries!)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.rite_processed_ops (
  idempotency_key UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL,
  xp_delta INTEGER NOT NULL DEFAULT 0,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rite_ops_user_time
  ON public.rite_processed_ops (user_id, processed_at DESC);

-- ----------------------------------------------------------------------------
-- 6. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_mastery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.duel_matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rite_processed_ops ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_public" ON public.profiles;
CREATE POLICY "profiles_select_public" ON public.profiles FOR SELECT USING (true);

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "course_mastery_select_public" ON public.course_mastery;
CREATE POLICY "course_mastery_select_public" ON public.course_mastery FOR SELECT USING (true);

DROP POLICY IF EXISTS "course_mastery_upsert_own" ON public.course_mastery;
CREATE POLICY "course_mastery_upsert_own" ON public.course_mastery
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "friendships_own_only" ON public.friendships;
CREATE POLICY "friendships_own_only" ON public.friendships
  FOR ALL USING (auth.uid() = user_id OR auth.uid() = friend_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "duels_participants_only" ON public.duel_matches;
CREATE POLICY "duels_participants_only" ON public.duel_matches
  FOR ALL USING (auth.uid() = challenger_id OR auth.uid() = opponent_id OR opponent_id IS NULL)
  WITH CHECK (auth.uid() = challenger_id OR auth.uid() = opponent_id);

DROP POLICY IF EXISTS "rite_ops_own_only" ON public.rite_processed_ops;
CREATE POLICY "rite_ops_own_only" ON public.rite_processed_ops
  FOR SELECT USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 7. DETERMINISTIC CRDT MERGE & LEAGUE TIER HELPERS
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.merge_chapters_max_stars(
  old_json JSONB,
  new_json JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  result_json JSONB := COALESCE(old_json, '{}'::jsonb);
  k TEXT;
  v_new INTEGER;
  v_old INTEGER;
BEGIN
  IF new_json IS NULL THEN
    RETURN result_json;
  END IF;

  FOR k IN SELECT jsonb_object_keys(new_json)
  LOOP
    v_new := LEAST(3, GREATEST(0, COALESCE((new_json ->> k)::INTEGER, 0)));
    v_old := COALESCE((result_json ->> k)::INTEGER, 0);
    IF v_new > v_old THEN
      result_json := jsonb_set(result_json, ARRAY[k], to_jsonb(v_new), true);
    END IF;
  END LOOP;

  RETURN result_json;
END;
$$;

CREATE OR REPLACE FUNCTION public.compute_league_tier(p_weekly_xp INTEGER, p_bosses INTEGER)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
BEGIN
  IF p_weekly_xp >= 2200 OR p_bosses >= 8 THEN
    RETURN 'kernel_master_ring0';
  ELSIF p_weekly_xp >= 1400 OR p_bosses >= 5 THEN
    RETURN 'diamond_hypervisor';
  ELSIF p_weekly_xp >= 800 OR p_bosses >= 3 THEN
    RETURN 'gold_scheduler';
  ELSIF p_weekly_xp >= 350 OR p_bosses >= 1 THEN
    RETURN 'silver_syscall';
  ELSE
    RETURN 'bronze_ring3';
  END IF;
END;
$$;

-- ----------------------------------------------------------------------------
-- 8. IDEMPOTENT RITE SYNC RPC: `submit_rite_sync_batch`
-- Checks `rite_processed_ops` first so network retries never double-credit XP!
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.submit_rite_sync_batch(
  p_idempotency_key UUID,
  p_course_id TEXT DEFAULT '20594_os',
  p_xp_delta INTEGER DEFAULT 0,
  p_streak_days INTEGER DEFAULT 1,
  p_hearts INTEGER DEFAULT 5,
  p_bosses_defeated INTEGER DEFAULT 0,
  p_chapters_patch JSONB DEFAULT '{}'::jsonb
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_already_processed BOOLEAN;
  v_merged_chapters JSONB;
  v_total_stars INTEGER := 0;
  v_new_total_xp INTEGER;
  v_new_weekly_xp INTEGER;
  v_new_tier TEXT;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required for RITE sync';
  END IF;

  -- 1. Idempotency Guard
  SELECT EXISTS (
    SELECT 1 FROM public.rite_processed_ops
    WHERE idempotency_key = p_idempotency_key
  ) INTO v_already_processed;

  IF v_already_processed THEN
    RETURN jsonb_build_object(
      'status', 'already_processed_idempotent',
      'idempotency_key', p_idempotency_key,
      'course_id', p_course_id
    );
  END IF;

  -- 2. Record idempotency key atomically
  INSERT INTO public.rite_processed_ops (idempotency_key, user_id, course_id, xp_delta)
  VALUES (p_idempotency_key, v_uid, p_course_id, GREATEST(0, p_xp_delta));

  -- 3. CRDT Merge on course_mastery
  INSERT INTO public.course_mastery (user_id, course_id, bosses_defeated, chapters_json, updated_at)
  VALUES (v_uid, p_course_id, GREATEST(0, p_bosses_defeated), COALESCE(p_chapters_patch, '{}'::jsonb), NOW())
  ON CONFLICT (user_id, course_id) DO UPDATE
  SET chapters_json = public.merge_chapters_max_stars(course_mastery.chapters_json, EXCLUDED.chapters_json),
      bosses_defeated = GREATEST(course_mastery.bosses_defeated, EXCLUDED.bosses_defeated),
      updated_at = NOW()
  RETURNING chapters_json INTO v_merged_chapters;

  SELECT COALESCE(SUM((value)::INTEGER), 0)
  INTO v_total_stars
  FROM jsonb_each_text(v_merged_chapters);

  UPDATE public.course_mastery
  SET stars_earned = v_total_stars
  WHERE user_id = v_uid AND course_id = p_course_id;

  -- 4. Update profile XP, Streak & League Tier
  UPDATE public.profiles
  SET total_xp = total_xp + GREATEST(0, p_xp_delta),
      weekly_xp = weekly_xp + GREATEST(0, p_xp_delta),
      streak_days = GREATEST(streak_days, p_streak_days),
      hearts = LEAST(5, GREATEST(0, p_hearts)),
      active_course_id = p_course_id,
      league_tier = public.compute_league_tier(weekly_xp + GREATEST(0, p_xp_delta), p_bosses_defeated),
      last_active_date = CURRENT_DATE,
      updated_at = NOW()
  WHERE id = v_uid
  RETURNING total_xp, weekly_xp, league_tier
  INTO v_new_total_xp, v_new_weekly_xp, v_new_tier;

  RETURN jsonb_build_object(
    'status', 'synced',
    'idempotency_key', p_idempotency_key,
    'course_id', p_course_id,
    'stars_earned', v_total_stars,
    'total_xp', v_new_total_xp,
    'weekly_xp', v_new_weekly_xp,
    'league_tier', v_new_tier,
    'merged_chapters', v_merged_chapters,
    'synced_at', NOW()
  );
END;
$$;

-- ----------------------------------------------------------------------------
-- 9. FRIEND CODE CLAIM RPC: `claim_friend_code`
-- Allows adding a Study Buddy using their 'OU-XXXXXX' code in 1 atomic call
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.claim_friend_code(p_friend_code TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_target RECORD;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required to claim friend code';
  END IF;

  SELECT id, username, friend_code, avatar_badge, league_tier, total_xp, streak_days
  INTO v_target
  FROM public.profiles
  WHERE upper(friend_code) = upper(trim(p_friend_code))
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('status', 'not_found', 'friend_code', p_friend_code);
  END IF;

  IF v_target.id = v_uid THEN
    RETURN jsonb_build_object('status', 'self_code_not_allowed');
  END IF;

  -- Create mutual study buddy link
  INSERT INTO public.friendships (user_id, friend_id)
  VALUES (v_uid, v_target.id)
  ON CONFLICT DO NOTHING;

  INSERT INTO public.friendships (user_id, friend_id)
  VALUES (v_target.id, v_uid)
  ON CONFLICT DO NOTHING;

  RETURN jsonb_build_object(
    'status', 'claimed',
    'friend', jsonb_build_object(
      'id', v_target.id,
      'username', v_target.username,
      'friend_code', v_target.friend_code,
      'avatar_badge', v_target.avatar_badge,
      'league_tier', v_target.league_tier,
      'total_xp', v_target.total_xp,
      'streak_days', v_target.streak_days
    )
  );
END;
$$;

-- ----------------------------------------------------------------------------
-- 10. WEEKLY COURSE LEADERBOARD RPC: `get_course_leaderboard`
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_course_leaderboard(
  p_course_id TEXT DEFAULT '20594_os',
  p_limit INTEGER DEFAULT 30
)
RETURNS TABLE (
  rank_num BIGINT,
  user_id UUID,
  username TEXT,
  friend_code TEXT,
  avatar_badge TEXT,
  league_tier TEXT,
  weekly_xp INTEGER,
  total_xp INTEGER,
  streak_days INTEGER,
  stars_earned INTEGER
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    ROW_NUMBER() OVER (ORDER BY p.weekly_xp DESC, COALESCE(cm.stars_earned, 0) DESC, p.total_xp DESC) AS rank_num,
    p.id AS user_id,
    p.username,
    p.friend_code,
    p.avatar_badge,
    p.league_tier,
    p.weekly_xp,
    p.total_xp,
    p.streak_days,
    COALESCE(cm.stars_earned, 0) AS stars_earned
  FROM public.profiles p
  LEFT JOIN public.course_mastery cm
    ON cm.user_id = p.id AND cm.course_id = p_course_id
  WHERE p.active_course_id = p_course_id
  ORDER BY p.weekly_xp DESC, COALESCE(cm.stars_earned, 0) DESC
  LIMIT LEAST(100, GREATEST(1, p_limit));
$$;
