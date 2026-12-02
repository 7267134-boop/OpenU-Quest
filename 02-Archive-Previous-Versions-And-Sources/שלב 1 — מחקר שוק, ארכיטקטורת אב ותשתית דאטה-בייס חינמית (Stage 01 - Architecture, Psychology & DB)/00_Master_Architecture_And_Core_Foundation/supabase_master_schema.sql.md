\-- \============================================================================  
\-- OpenU Quest — Folder 00 Master PostgreSQL & Realtime Schema (Supabase Free Tier)  
\-- Zero-Cost Architecture (\$0.00/mo): Compact Row Design \+ Batch RPC \+ CRDT Merge  
\-- \============================================================================

\-- 1\. Player Profiles Table  
CREATE TABLE IF NOT EXISTS public.profiles (  
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,  
    username TEXT NOT NULL,  
    friend\_code TEXT UNIQUE NOT NULL DEFAULT ('OU-' \|\| upper(substr(md5(random()::text), 1, 6))),  
    avatar\_badge TEXT NOT NULL DEFAULT 'kernel\_architect',  
    total\_xp INTEGER NOT NULL DEFAULT 0,  
    weekly\_xp INTEGER NOT NULL DEFAULT 0,  
    streak\_days INTEGER NOT NULL DEFAULT 1,  
    last\_active\_date DATE NOT NULL DEFAULT CURRENT\_DATE,  
    active\_course\_id TEXT NOT NULL DEFAULT '20594\_os',  
    semester\_tag TEXT NOT NULL DEFAULT '2027A',  
    updated\_at TIMESTAMPTZ NOT NULL DEFAULT NOW()  
);

CREATE INDEX IF NOT EXISTS idx\_profiles\_course\_weekly\_xp  
    ON public.profiles (active\_course\_id, semester\_tag, weekly\_xp DESC);

\-- 2\. Compact Course Mastery Table (1 Row Per Player Per Course \-\> 2M+ Records in 500MB\!)  
CREATE TABLE IF NOT EXISTS public.course\_mastery (  
    user\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
    course\_id TEXT NOT NULL,  
    stars\_earned INTEGER NOT NULL DEFAULT 0,  
    bosses\_defeated INTEGER NOT NULL DEFAULT 0,  
    chapters\_json JSONB NOT NULL DEFAULT '{}'::jsonb,  
    updated\_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),  
    PRIMARY KEY (user\_id, course\_id)  
);

\-- 3\. Study Buddies & Friendships Table  
CREATE TABLE IF NOT EXISTS public.friendships (  
    user\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
    friend\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
    created\_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),  
    PRIMARY KEY (user\_id, friend\_id)  
);

\-- 4\. Asynchronous 1v1 Ghost Duels Table  
CREATE TABLE IF NOT EXISTS public.duel\_matches (  
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),  
    course\_id TEXT NOT NULL DEFAULT '20594\_os',  
    chapter\_id INTEGER NOT NULL,  
    challenger\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
    opponent\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
    question\_ids TEXT\[\] NOT NULL,  
    challenger\_score INTEGER NOT NULL DEFAULT 0,  
    challenger\_time\_ms INTEGER NOT NULL DEFAULT 0,  
    challenger\_splits\_ms INTEGER\[\] NOT NULL DEFAULT ARRAY\[\]::INTEGER\[\],  
    opponent\_score INTEGER,  
    opponent\_time\_ms INTEGER,  
    status TEXT NOT NULL DEFAULT 'pending', \-- 'pending' \| 'completed'  
    created\_at TIMESTAMPTZ NOT NULL DEFAULT NOW()  
);

\-- 5\. Row Level Security (RLS) Policies  
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;  
ALTER TABLE public.course\_mastery ENABLE ROW LEVEL SECURITY;  
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;  
ALTER TABLE public.duel\_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by all authenticated and anon players"  
    ON public.profiles FOR SELECT USING (true);  
CREATE POLICY "Players update own profile only"  
    ON public.profiles FOR UPDATE USING (auth.uid() \= id);  
CREATE POLICY "Players insert own profile only"  
    ON public.profiles FOR INSERT WITH CHECK (auth.uid() \= id);

CREATE POLICY "Course mastery viewable by all"  
    ON public.course\_mastery FOR SELECT USING (true);  
CREATE POLICY "Players upsert own course mastery"  
    ON public.course\_mastery FOR ALL USING (auth.uid() \= user\_id);

\-- 6\. Monotonic Max CRDT Batch Sync RPC Function (1 Write Per Session)  
CREATE OR REPLACE FUNCTION public.sync\_player\_batch(  
    p\_course\_id TEXT,  
    p\_xp\_delta INTEGER,  
    p\_streak\_days INTEGER,  
    p\_client\_chapters JSONB,  
    p\_bosses\_defeated INTEGER  
) RETURNS JSONB  
LANGUAGE plpgsql  
SECURITY DEFINER  
AS \$\$  
DECLARE  
    v\_uid UUID := auth.uid();  
    v\_existing JSONB := '{}'::jsonb;  
    v\_merged JSONB := '{}'::jsonb;  
    v\_key TEXT;  
    v\_val INTEGER;  
    v\_total\_stars INTEGER := 0;  
BEGIN  
    IF v\_uid IS NULL THEN  
        RAISE EXCEPTION 'Not authenticated';  
    END IF;

    SELECT chapters\_json INTO v\_existing  
    FROM public.course\_mastery  
    WHERE user\_id \= v\_uid AND course\_id \= p\_course\_id;

    IF v\_existing IS NULL THEN  
        v\_existing := '{}'::jsonb;  
    END IF;

    v\_merged := v\_existing;  
    FOR v\_key, v\_val IN SELECT key, value::text::integer FROM jsonb\_each(p\_client\_chapters)  
    LOOP  
        IF NOT (v\_merged ? v\_key) OR v\_val \> (v\_merged-\>\>v\_key)::integer THEN  
            v\_merged := jsonb\_set(v\_merged, ARRAY\[v\_key\], to\_jsonb(v\_val));  
        END IF;  
    END LOOP;

    SELECT COALESCE(SUM(value::text::integer), 0\) INTO v\_total\_stars  
    FROM jsonb\_each(v\_merged);

    INSERT INTO public.course\_mastery (user\_id, course\_id, stars\_earned, bosses\_defeated, chapters\_json, updated\_at)  
    VALUES (v\_uid, p\_course\_id, v\_total\_stars, p\_bosses\_defeated, v\_merged, NOW())  
    ON CONFLICT (user\_id, course\_id) DO UPDATE SET  
        stars\_earned \= EXCLUDED.stars\_earned,  
        bosses\_defeated \= GREATEST(public.course\_mastery.bosses\_defeated, EXCLUDED.bosses\_defeated),  
        chapters\_json \= EXCLUDED.chapters\_json,  
        updated\_at \= NOW();

    UPDATE public.profiles SET  
        total\_xp \= total\_xp \+ GREATEST(p\_xp\_delta, 0),  
        weekly\_xp \= weekly\_xp \+ GREATEST(p\_xp\_delta, 0),  
        streak\_days \= GREATEST(streak\_days, p\_streak\_days),  
        last\_active\_date \= CURRENT\_DATE,  
        active\_course\_id \= p\_course\_id,  
        updated\_at \= NOW()  
    WHERE id \= v\_uid;

    RETURN jsonb\_build\_object(  
        'status', 'synced',  
        'merged\_chapters', v\_merged,  
        'total\_stars', v\_total\_stars  
    );  
END;  
\$\$;  
