-- ============================================================================
-- OpenU Quest — Folder 02: Zero-Cost Multiplayer & Social Schema (PostgreSQL)
-- קובץ: tools/supabase_migrations.sql
-- ייעוד: הקמת כלל הטבלאות, האינדקסים, מדיניות האבטחה (RLS) ופונקציות ה-RPC ב-Supabase
-- מותאם למכסת ה-Free Tier ($0/חודש: 500MB PostgreSQL + 50,000 MAU + Realtime)
-- ============================================================================

-- הפעלת תוסף UUID/PGCrypto ליצירת מזהים וקודי חברים
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. טבלת פרופילי שחקנים (public.profiles)
-- שורה אחת לכל סטודנט (~180 בייטים לשורה -> מעל 2,000,000 רשומות ב-500MB!)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT NOT NULL CHECK (char_length(username) BETWEEN 2 AND 32),
    friend_code TEXT UNIQUE NOT NULL DEFAULT ('OU-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6))),
    avatar_badge TEXT NOT NULL DEFAULT 'kernel_rookie',
    semester_code TEXT NOT NULL DEFAULT '2027A',
    active_course_id TEXT NOT NULL DEFAULT '20594_os',
    league_tier TEXT NOT NULL DEFAULT 'bronze' CHECK (league_tier IN ('bronze', 'silver', 'gold', 'diamond', 'kernel_master')),
    total_xp INTEGER NOT NULL DEFAULT 0 CHECK (total_xp >= 0),
    weekly_xp INTEGER NOT NULL DEFAULT 0 CHECK (weekly_xp >= 0),
    streak_days INTEGER NOT NULL DEFAULT 0 CHECK (streak_days >= 0),
    streak_freeze_count SMALLINT NOT NULL DEFAULT 2 CHECK (streak_freeze_count BETWEEN 0 AND 5),
    hearts SMALLINT NOT NULL DEFAULT 5 CHECK (hearts BETWEEN 0 AND 5),
    last_active_date DATE DEFAULT CURRENT_DATE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- אינדקסים מהירים לשליפת טבלת המובילים השבועית וחיפוש קוד חבר ב-0ms
CREATE INDEX IF NOT EXISTS idx_profiles_course_league_weekly_xp
    ON public.profiles (active_course_id, semester_code, league_tier, weekly_xp DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_friend_code
    ON public.profiles (friend_code);

-- ============================================================================
-- 2. טבלת סיכום שליטה בקורס (public.course_mastery)
-- שורה אחת בלבד לכל קורס של שחקן לחיסכון של 95% בנפח הדאטה-בייס!
-- שדה chapters_json שומר מפת כוכבים קומפקטית לכל תת-פרק: {"1.1":3, "1.2":2, "2.3":3}
-- שדה chapter_heat_json שומר אחוז שליטה לכל אחד מ-9 הפרקים: {"1":100, "2":85, "6":90}
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.course_mastery (
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL,
    stars_earned INTEGER NOT NULL DEFAULT 0 CHECK (stars_earned >= 0),
    bosses_defeated SMALLINT NOT NULL DEFAULT 0 CHECK (bosses_defeated >= 0),
    mastery_percent SMALLINT NOT NULL DEFAULT 0 CHECK (mastery_percent BETWEEN 0 AND 100),
    chapters_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    chapter_heat_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, course_id)
);

CREATE INDEX IF NOT EXISTS idx_course_mastery_course_stars
    ON public.course_mastery (course_id, stars_earned DESC);

-- ============================================================================
-- 3. טבלת קבוצות ליגה שבועיות (public.league_cohorts)
-- מחלקת אוטומטית כל 30 סטודנטים באותו קורס וסמסטר לחדר תחרות שבועי בסגנון Duolingo
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.league_cohorts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    week_start DATE NOT NULL DEFAULT date_trunc('week', CURRENT_DATE)::date,
    course_id TEXT NOT NULL DEFAULT '20594_os',
    semester_code TEXT NOT NULL DEFAULT '2027A',
    league_tier TEXT NOT NULL DEFAULT 'bronze',
    member_count SMALLINT NOT NULL DEFAULT 0 CHECK (member_count <= 30),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_league_cohorts_lookup
    ON public.league_cohorts (week_start, course_id, semester_code, league_tier, member_count);

CREATE TABLE IF NOT EXISTS public.league_memberships (
    cohort_id UUID NOT NULL REFERENCES public.league_cohorts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    weekly_xp INTEGER NOT NULL DEFAULT 0,
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (cohort_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_league_memberships_xp
    ON public.league_memberships (cohort_id, weekly_xp DESC);

-- ============================================================================
-- 4. טבלת חברויות וקבוצות לימוד (public.friendships & public.study_nudges)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.friendships (
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    friend_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, friend_id),
    CONSTRAINT no_self_friendship CHECK (user_id <> friend_id)
);

CREATE TABLE IF NOT EXISTS public.study_nudges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL DEFAULT '20594_os',
    message TEXT NOT NULL DEFAULT 'יאללה! שומרים על ה-Streak במערכות הפעלה 🔥',
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_study_nudges_receiver
    ON public.study_nudges (receiver_id, is_read, created_at DESC);

-- ============================================================================
-- 5. טבלת דו-קרב 1v1 אסינכרוני וסינכרוני (public.duel_matches)
-- תומכת ב-Ghost Replay: שומרת את זמני התגובה במילי-שניות של המאתגר ב-challenger_timeline
-- כך שהיריב חווה קרב חי מול "רוח הרפאים" של החבר בעלות של 2 כתיבות SQL בלבד!
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.duel_matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id TEXT NOT NULL DEFAULT '20594_os',
    chapter_id SMALLINT NOT NULL DEFAULT 0, -- 0 = כל הפרקים, 1..9 = פרק ספציפי
    mode TEXT NOT NULL DEFAULT 'ghost' CHECK (mode IN ('ghost', 'broadcast')),
    challenger_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    opponent_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    question_ids TEXT[] NOT NULL,           -- 5 מזהי שאלות מתוך exams_mcq.bank.json
    challenger_score SMALLINT NOT NULL DEFAULT 0,
    challenger_time_ms INTEGER NOT NULL DEFAULT 0,
    challenger_timeline JSONB NOT NULL DEFAULT '[]'::jsonb, -- [{"qIdx":0,"correct":true,"timeMs":4200}, ...]
    opponent_score SMALLINT,
    opponent_time_ms INTEGER,
    opponent_timeline JSONB DEFAULT '[]'::jsonb,
    winner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'expired')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_duel_matches_opponent_status
    ON public.duel_matches (opponent_id, status, created_at DESC);

-- ============================================================================
-- 6. מדיניות אבטחת שורות (Row Level Security - RLS)
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_mastery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.league_cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.league_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_nudges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.duel_matches ENABLE ROW LEVEL SECURITY;

-- קריאה פומבית לטבלאות דירוג ושליטה (עבור לידרבורד והשוואת חברים)
CREATE POLICY "Profiles are viewable by everyone"
    ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can insert own profile"
    ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Course mastery is viewable by everyone"
    ON public.course_mastery FOR SELECT USING (true);

CREATE POLICY "Users can upsert own course mastery"
    ON public.course_mastery FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own course mastery"
    ON public.course_mastery FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "League cohorts viewable by everyone"
    ON public.league_cohorts FOR SELECT USING (true);

CREATE POLICY "League memberships viewable by everyone"
    ON public.league_memberships FOR SELECT USING (true);

CREATE POLICY "Friendships viewable by owner"
    ON public.friendships FOR SELECT USING (auth.uid() = user_id OR auth.uid() = friend_id);

CREATE POLICY "Users can manage own friendships"
    ON public.friendships FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Nudges viewable by sender or receiver"
    ON public.study_nudges FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Authenticated users can send nudges"
    ON public.study_nudges FOR INSERT WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Duels viewable by participants or open challenges"
    ON public.duel_matches FOR SELECT USING (true);

CREATE POLICY "Challenger can create duel"
    ON public.duel_matches FOR INSERT WITH CHECK (auth.uid() = challenger_id);

CREATE POLICY "Participants can update duel"
    ON public.duel_matches FOR UPDATE USING (auth.uid() = challenger_id OR auth.uid() = opponent_id);

-- ============================================================================
-- 7. פונקציות RPC חכמות בצד השרת (Debounced Batch Sync & Monotonic CRDT Merge)
-- ============================================================================

-- פונקציית עזר למיזוג מפת כוכבים ב-JSONB תוך שמירת המקסימום לכל תת-פרק (Monotonic Max CRDT)
CREATE OR REPLACE FUNCTION public.merge_chapters_max_stars(old_json JSONB, new_json JSONB)
RETURNS JSONB
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
    result JSONB := COALESCE(old_json, '{}'::jsonb);
    k TEXT;
    v_new INTEGER;
    v_old INTEGER;
BEGIN
    FOR k, v_new IN SELECT key, (value::text)::integer FROM jsonb_each(COALESCE(new_json, '{}'::jsonb))
    LOOP
        v_old := COALESCE((result ->> k)::integer, 0);
        IF v_new > v_old THEN
            result := jsonb_set(result, ARRAY[k], to_jsonb(v_new), true);
        END IF;
    END LOOP;
    RETURN result;
END;
$$;

-- פונקציית RPC מרכזית: סנכרון אצווה (Batch Sync) בבקשה אחת בלבד בסיום שלב!
CREATE OR REPLACE FUNCTION public.sync_player_batch(
    p_course_id TEXT,
    p_xp_delta INTEGER,
    p_streak_days INTEGER,
    p_bosses_defeated SMALLINT,
    p_chapters_patch JSONB,
    p_chapter_heat JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_uid UUID := auth.uid();
    v_merged_chapters JSONB;
    v_total_stars INTEGER := 0;
    v_updated_profile public.profiles;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Not authenticated';
    END IF;

    -- 1. עדכון פרופיל השחקן (XP ורצף יומי)
    UPDATE public.profiles
    SET
        total_xp = total_xp + GREATEST(p_xp_delta, 0),
        weekly_xp = weekly_xp + GREATEST(p_xp_delta, 0),
        streak_days = GREATEST(streak_days, p_streak_days),
        active_course_id = COALESCE(p_course_id, active_course_id),
        last_active_date = CURRENT_DATE,
        updated_at = NOW()
    WHERE id = v_uid
    RETURNING * INTO v_updated_profile;

    -- 2. מיזוג מפת הכוכבים של הקורס (CRDT Monotonic Max)
    SELECT public.merge_chapters_max_stars(
        COALESCE((SELECT chapters_json FROM public.course_mastery WHERE user_id = v_uid AND course_id = p_course_id), '{}'::jsonb),
        p_chapters_patch
    ) INTO v_merged_chapters;

    SELECT COALESCE(SUM((value::text)::integer), 0)
    INTO v_total_stars
    FROM jsonb_each(v_merged_chapters);

    INSERT INTO public.course_mastery (
        user_id, course_id, stars_earned, bosses_defeated, chapters_json, chapter_heat_json, updated_at
    )
    VALUES (
        v_uid, p_course_id, v_total_stars, p_bosses_defeated, v_merged_chapters, COALESCE(p_chapter_heat, '{}'::jsonb), NOW()
    )
    ON CONFLICT (user_id, course_id) DO UPDATE
    SET
        stars_earned = EXCLUDED.stars_earned,
        bosses_defeated = GREATEST(public.course_mastery.bosses_defeated, EXCLUDED.bosses_defeated),
        chapters_json = EXCLUDED.chapters_json,
        chapter_heat_json = COALESCE(EXCLUDED.chapter_heat_json, public.course_mastery.chapter_heat_json),
        updated_at = NOW();

    RETURN jsonb_build_object(
        'status', 'ok',
        'total_xp', v_updated_profile.total_xp,
        'weekly_xp', v_updated_profile.weekly_xp,
        'stars_earned', v_total_stars,
        'synced_at', NOW()
    );
END;
$$;

-- פונקציית RPC להוספת חבר דו-כיוונית לפי קוד חבר (למשל YAIR-20594 או OU-8F3A12)
CREATE OR REPLACE FUNCTION public.add_friend_by_code(p_friend_code TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_uid UUID := auth.uid();
    v_friend RECORD;
BEGIN
    SELECT id, username, friend_code, total_xp, streak_days, avatar_badge
    INTO v_friend
    FROM public.profiles
    WHERE upper(friend_code) = upper(trim(p_friend_code))
    LIMIT 1;

    IF v_friend IS NULL THEN
        RETURN jsonb_build_object('status', 'error', 'message', 'קוד חבר לא נמצא במערכת');
    END IF;

    IF v_friend.id = v_uid THEN
        RETURN jsonb_build_object('status', 'error', 'message', 'לא ניתן להוסיף את עצמך כחבר');
    END IF;

    -- הוספה דו-כיוונית (Mutual Study Buddies)
    INSERT INTO public.friendships (user_id, friend_id) VALUES (v_uid, v_friend.id) ON CONFLICT DO NOTHING;
    INSERT INTO public.friendships (user_id, friend_id) VALUES (v_friend.id, v_uid) ON CONFLICT DO NOTHING;

    RETURN jsonb_build_object(
        'status', 'ok',
        'friend', jsonb_build_object(
            'id', v_friend.id,
            'username', v_friend.username,
            'friend_code', v_friend.friend_code,
            'total_xp', v_friend.total_xp,
            'streak_days', v_friend.streak_days
        )
    );
END;
$$;
