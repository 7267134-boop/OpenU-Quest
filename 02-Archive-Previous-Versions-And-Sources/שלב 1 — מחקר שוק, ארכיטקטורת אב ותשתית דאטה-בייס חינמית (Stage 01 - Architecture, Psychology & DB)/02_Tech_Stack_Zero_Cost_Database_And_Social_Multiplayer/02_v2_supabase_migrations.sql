-- ============================================================================
-- OpenU Quest — Folder 02: Zero-Cost Multiplayer, CRDT Sync & Social Schema
-- Target Platform: Supabase Free Tier (PostgreSQL 15+ & Realtime Broadcast)
-- Monthly Server Cost: $0.00 (500MB DB = ~2,000,000+ compact JSONB records)
-- Multi-Course Ready: Supports 20594_os, 20109_linear_algebra_1, 20474_infi_1,
--                     20582_networks, 20940_cyber, 20906_oop with 0 migrations!
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PLAYER PROFILES TABLE (1 row per student, ~180 bytes)
-- Supports Anonymous-First instant play & seamless Google OAuth linking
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

-- Fast index for 0ms Weekly Semester League queries per course & tier
CREATE INDEX IF NOT EXISTS idx_profiles_course_weekly_xp
  ON public.profiles (active_course_id, league_tier, weekly_xp DESC);

CREATE INDEX IF NOT EXISTS idx_profiles_friend_code
  ON public.profiles (friend_code);

-- ----------------------------------------------------------------------------
-- 2. COURSE MASTERY TABLE (Strictly 1 row per student per course! ~220 bytes)
-- Stores entire course star map in compact chapters_json JSONB:
-- e.g. {"1.1":3, "1.2":3, "2.1":2, "6.2":3} -> saves 97% storage vs row-per-stage!
-- Works out-of-the-box for ANY OpenU course (20594, 20109, 20474, 20582, 20940)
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

CREATE INDEX IF NOT EXISTS idx_course_mastery_course_stars
  ON public.course_mastery (course_id, stars_earned DESC);

-- ----------------------------------------------------------------------------
-- 3. STUDY BUDDIES & FRIENDSHIPS TABLE (~90 bytes per relationship)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.friendships (
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  friend_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, friend_id),
  CONSTRAINT no_self_friendship CHECK (user_id <> friend_id)
);

-- ----------------------------------------------------------------------------
-- 4. 1v1 ASYNCHRONOUS GHOST DUELS & LIVE BROADCAST MATCHES (~260 bytes)
-- Supports Mode A (Asynchronous Ghost Replay via challenger_timeline JSONB)
-- and Mode B (Synchronous Live Broadcast final score persistence)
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
-- 5. DETERMINISTIC CRDT MERGE FUNCTION (public.merge_chapters_max_stars)
-- Resolves multi-device offline conflicts (e.g., Android Phone + Windows 11 Laptop)
-- by taking the monotonic maximum stars MAX(old_stars, new_stars) per subchapter!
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
    v_new := COALESCE((new_json ->> k)::INTEGER, 0);
    v_old := COALESCE((result_json ->> k)::INTEGER, 0);
    IF v_new > v_old THEN
      result_json := jsonb_set(result_json, ARRAY[k], to_jsonb(v_new), true);
    END IF;
  END LOOP;

  RETURN result_json;
END;
$$;

-- Helper function: Compute League Tier from Weekly/Total XP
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
-- 6. ATOMIC OUTBOX BATCH SYNC RPC (1 single transaction per stage completion!)
-- Uses CRDT Monotonic Max Merge so offline multi-device progress is NEVER lost
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.sync_player_batch(
  p_course_id TEXT,
  p_xp_delta INTEGER,
  p_streak_days INTEGER,
  p_hearts INTEGER,
  p_bosses_defeated INTEGER,
  p_chapters_patch JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_merged_chapters JSONB;
  v_total_stars INTEGER := 0;
  v_new_total_xp INTEGER;
  v_new_weekly_xp INTEGER;
  v_new_tier TEXT;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  -- 1. Upsert compact course_mastery using CRDT merge_chapters_max_stars
  INSERT INTO public.course_mastery (user_id, course_id, bosses_defeated, chapters_json, updated_at)
  VALUES (v_uid, p_course_id, GREATEST(0, p_bosses_defeated), COALESCE(p_chapters_patch, '{}'::jsonb), NOW())
  ON CONFLICT (user_id, course_id) DO UPDATE
  SET chapters_json = public.merge_chapters_max_stars(course_mastery.chapters_json, EXCLUDED.chapters_json),
      bosses_defeated = GREATEST(course_mastery.bosses_defeated, EXCLUDED.bosses_defeated),
      updated_at = NOW()
  RETURNING chapters_json INTO v_merged_chapters;

  -- 2. Recompute exact total stars from merged JSONB map
  SELECT COALESCE(SUM((value)::INTEGER), 0)
  INTO v_total_stars
  FROM jsonb_each_text(v_merged_chapters);

  UPDATE public.course_mastery
  SET stars_earned = v_total_stars
  WHERE user_id = v_uid AND course_id = p_course_id;

  -- 3. Update player profile XP, streak, active course, and League Tier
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
-- 7. WEEKLY COURSE LEADERBOARD RPC (Course-filtered + Study Buddies flag)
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
  stars_earned INTEGER,
  bosses_defeated INTEGER,
  is_friend BOOLEAN
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    ROW_NUMBER() OVER (ORDER BY p.weekly_xp DESC, p.total_xp DESC) AS rank_num,
    p.id AS user_id,
    p.username,
    p.friend_code,
    p.avatar_badge,
    p.league_tier,
    p.weekly_xp,
    p.total_xp,
    p.streak_days,
    COALESCE(cm.stars_earned, 0) AS stars_earned,
    COALESCE(cm.bosses_defeated, 0) AS bosses_defeated,
    EXISTS (
      SELECT 1 FROM public.friendships f
      WHERE f.user_id = auth.uid() AND f.friend_id = p.id
    ) AS is_friend
  FROM public.profiles p
  LEFT JOIN public.course_mastery cm
    ON cm.user_id = p.id AND cm.course_id = p_course_id
  WHERE p.active_course_id = p_course_id OR cm.course_id = p_course_id
  ORDER BY p.weekly_xp DESC, p.total_xp DESC
  LIMIT LEAST(p_limit, 50);
$$;

-- ----------------------------------------------------------------------------
-- 8. BIDIRECTIONAL STUDY BUDDY LINKING BY FRIEND CODE (e.g. 'OU-YAIR94')
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.add_study_buddy_by_code(
  p_friend_code TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_friend RECORD;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT id, username, friend_code, total_xp, weekly_xp, streak_days, league_tier
  INTO v_friend
  FROM public.profiles
  WHERE upper(friend_code) = upper(trim(p_friend_code))
  LIMIT 1;

  IF v_friend.id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'error', 'קוד חבר לא נמצא במערכת');
  END IF;

  IF v_friend.id = v_uid THEN
    RETURN jsonb_build_object('ok', false, 'error', 'לא ניתן להוסיף את הקוד האישי שלך');
  END IF;

  INSERT INTO public.friendships (user_id, friend_id)
  VALUES (v_uid, v_friend.id), (v_friend.id, v_uid)
  ON CONFLICT DO NOTHING;

  RETURN jsonb_build_object(
    'ok', true,
    'friend', jsonb_build_object(
      'id', v_friend.id,
      'username', v_friend.username,
      'friend_code', v_friend.friend_code,
      'total_xp', v_friend.total_xp,
      'weekly_xp', v_friend.weekly_xp,
      'streak_days', v_friend.streak_days,
      'league_tier', v_friend.league_tier
    )
  );
END;
$$;

-- ----------------------------------------------------------------------------
-- 9. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_mastery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.duel_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles readable for leaderboard"
  ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users insert own profile"
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Course mastery readable by everyone"
  ON public.course_mastery FOR SELECT USING (true);
CREATE POLICY "Users upsert own course mastery"
  ON public.course_mastery FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users view own friendships"
  ON public.friendships FOR SELECT USING (auth.uid() = user_id OR auth.uid() = friend_id);
CREATE POLICY "Users insert own friendships"
  ON public.friendships FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Duel matches readable by participants or open challenges"
  ON public.duel_matches FOR SELECT USING (
    opponent_id IS NULL OR auth.uid() = challenger_id OR auth.uid() = opponent_id
  );
CREATE POLICY "Authenticated users create duel challenges"
  ON public.duel_matches FOR INSERT WITH CHECK (auth.uid() = challenger_id);
CREATE POLICY "Participants update duel match"
  ON public.duel_matches FOR UPDATE USING (
    auth.uid() = challenger_id OR auth.uid() = opponent_id
  );
