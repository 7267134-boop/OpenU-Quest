-- OpenU Quest - Supabase PostgreSQL Free Tier Schema
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT NOT NULL,
    friend_code TEXT UNIQUE NOT NULL DEFAULT ('OU-' || substr(md5(random()::text), 1, 6)),
    total_xp INTEGER NOT NULL DEFAULT 0,
    weekly_xp INTEGER NOT NULL DEFAULT 0,
    streak_days INTEGER NOT NULL DEFAULT 0,
    active_course_id TEXT DEFAULT '20594_os',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_profiles_weekly_xp ON public.profiles (active_course_id, weekly_xp DESC);

CREATE TABLE public.course_mastery (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL,
    stars_earned INTEGER NOT NULL DEFAULT 0,
    bosses_defeated INTEGER NOT NULL DEFAULT 0,
    chapters_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, course_id)
);

CREATE TABLE public.friendships (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    friend_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, friend_id)
);

CREATE TABLE public.duel_matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id TEXT NOT NULL DEFAULT '20594_os',
    chapter_id INTEGER NOT NULL,
    challenger_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    opponent_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    question_ids TEXT[] NOT NULL,
    challenger_score INTEGER DEFAULT 0,
    challenger_time_ms INTEGER DEFAULT 0,
    opponent_score INTEGER,
    opponent_time_ms INTEGER,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);
