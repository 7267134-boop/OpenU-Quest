# ארכיטקטורת מערכת OpenU Quest (מערכות הפעלה 20594\) — מדריך עומק ודיאגרמות

**גרסה מתועדת:** v10.1-FINAL / v10.3-ULTIMATE / v10.5-KINETIC  
**תאריך עדכון:** 30 בנובמבר 2026

---

## 1\. דיאגרמת-על: ארכיטקטורת 6 השכבות (System Architecture Diagram)

```
flowchart TB
    subgraph L1["שכבה 1: ממשק משתמש ומפת טיפוס 3D (Mobile-First RTL)"]
        PATH["שביל 91 שלבים 3D (1.1 ➔ 10.F)<br/>100% Free Jump + מעלית פרקים"]
        DOCK["Quick Dock תחתון רספונסיבי<br/>המשך | מעבדות קוד | מאמן | בחינות | סרטונים | אודיו | הגדרות | ליגה"]
        SETTINGS["מרכז הגדרות (5 קטגוריות + 4 Smart Presets)"]
    end

    subgraph L2["שכבה 2: חוויית למידה חיה — 5 דמויות, דיבורים ומדיה"]
        FEED["זרם שיחה אנכי מצטבר<br/>אביטל ➔ יאיר ➔ מעיין ➔ דינו ➔ פרופ' יוסי"]
        CAST["369 פוזות RGBA + 25 בועיות דיבור + 91 דמויות כפתור"]
        AUDIO["אולפן Web Audio + Voice Studio v10.5 (40 קולות 1.0x)<br/>EQ + Compressor + Auto-Ducking 20% + מילון הגייה 203 מונחים"]
        VIDEO["304 מיקרו-סרטונים (Reels) + 10 סרטוני Maayan Kinetic 720p v2"]
    end

    subgraph L3["שכבה 3: סימולציות ומעבדות קוד"]
        SIMS["61 סימולציות אינטראקטיביות (משטח #ffffff טהור)"]
        GAMES["10 מנועי משחק 60FPS Canvas + מודול ליטוש v10.3"]
        CODELABS["24 מעבדות Tap-to-Code (C / POSIX / xv6)"]
    end

    subgraph L4["שכבה 4: מנוע פדגוגי ומאגרי בחינות"]
        FSRS["מנוע FSRS-6 לחזרה מרווחת + ספרינט 14 יום + מפת חום"]
        DISC["65 מיקרו-שאלות גילוי אקטיבי (Active Discovery)"]
        EXAMS["סכימת QuestionV10: 258 שאלות מאומתות + 36 מועדי בחינות (48 מתוקנות)"]
    end

    subgraph L5["שכבה 5: שכבת נתונים ו-Lazy Chunks (100% אופליין)"]
        CHUNKS["Vite Lazy Chunks (מקס' 2.90MB לקובץ)<br/>chapters/ | cast/ | backgrounds/ | videos/ | exams/ | wave10/"]
        SW["Service Worker + IndexedDB / Quota Manager"]
    end

    subgraph L6["שכבה 6: ענן אופציונלי והפצה (Zero-Cost Stack)"]
        SUPA["Supabase (סכימה מוקשחת v10, אידמפוטנטיות, XP Clamp, Ghost Duels)"]
        CF["Cloudflare Pages + Worker AI Proxy (תואם 1.12.2026)"]
        ANDROID["Capacitor / Android Studio (APK & AAB)"]
    end

    L1 --> L2
    L2 --> L3
    L2 --> L4
    L3 --> L5
    L4 --> L5
    L5 --> L6
```

---

## 2\. דיאגרמת זרימת שיעור בתת-פרק (Lesson Flow & Character Handoff)

```
┌──────────────────────────────────────────────────────────────────────────┐
│  [מפת 91 השלבים 3D] ──► לחיצה על יחידה (למשל 1.1 או 4.2)               │
└──────────────────────────────────┬───────────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  1. אביטל (פתיחה אינטואיטיבית)                                           │
│     • הסבר בהיר בגובה העיניים + Streaming Text + בידוד BiDi מלא          │
│     • קריינות טבעית (Voice Studio 1.0x) + Auto-Ducking למוזיקת הרקע      │
└──────────────────────────────────┬───────────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  2. יאיר (עומק הנדסי ומלכודות בחינה של האו"פ)                            │
│     • מצטרף מתחת לאביטל באותו פיד אנכי מצטבר (ללא מחיקת ההסבר הקודם)   │
│     • מציג דוגמאות C/POSIX/xv6 ודגשים חוזרים מ-36 מועדי בחינות           │
└──────────────────────────────────┬───────────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  3. מעיין (המחשה חיה: סימולציה #ffffff + סרטון 720p)                     │
│     • מפעילה סימולציה אינטראקטיבית על רקע לבן טהור (#ffffff)             │
│     • מציעה מיקרו-סרטון (מתוך 304) או סרטון פרק קינטי 720p (v2)          │
└──────────────────────────────────┬───────────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  4. תרגול ובקרה: דינו (חימום) ──► פרופ' יוסי (בחינות) ──► FSRS-6         │
│     • גילוי אקטיבי (65 שאלות) + שאלות QuestionV10 (258 שאלות מאומתות)    │
│     • מעבדות קוד (24 אתגרי C/POSIX/xv6) + עדכון מפת חום וליגת Ghost      │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## 3\. פירוט מבנה הקבצים והמודולים (Vite Web Repo — 84 קבצים)

### א. ליבת האפליקציה (`src/`)

- `src/app_shell.js` & `src/styles/app_shell.css` — מעטפת הממשק, מפת 91 השלבים, ה-Quick Dock והגנת `file://`.  
- `src/core/event_bus.js` — אפיק אירועים פנימי (`node:open`, `settings:changed`, `mcq:validated`) עם מגן כניסה כפולה (`isOpeningNode`) המונע לולאות רקורסיה.  
- `src/core/fsrs6.engine.js` — אלגוריתם חזרה מרווחת FSRS-6 \+ מפת שליטה ב-10 פרקים.  
- `src/core/lazy_chunk_loader.js` & `src/core/storage_quota_manager.js` — טעינה עצלה של נכסים לפי פרק \+ ניהול מכסת אחסון בדפדפן.  
- `src/core/db_and_league_sync_v10.js` — סנכרון מאובטח מול Supabase, מנגנון XP Clamp ו-Ghost Duels.

### ב. מודולי גל 10 (`src/wave10/` ומודולי v10.3)

- `w10_03_opus_audio_player_v10.module.js` — נגן אודיו Opus 16kbps \+ גיבוי Web Audio API ומיקסר 4 ערוצים.  
- `w10_04_active_discovery_widget.module.js` — 65 מיקרו-שאלות גילוי אקטיבי לפני הצגת הנוסחה/פתרון.  
- `w10_05_tap_to_code_posix_xv6.module.js` — 24 מעבדות קוד במגע (Tap-to-Code) ל-`fork`, `exec`, `pipe`, סמפורים, נעילות ו-xv6.  
- `w10_08_optin_cloud_ai_client.module.js` — לקוח Cloud AI אופציונלי בלבד (ללא הורדת מודלים מקומיים, 0 אזכורי `gemini-2.5-*`).  
- `w10_3_ultra_polish_animations_and_games.module.js` (ב-`01`) — שדרוג אנימציות 60FPS וליטוש 10 מנועי המשחק.

### ג. מאגרי תוכן מפוצלים (`public/chunks/`)

- `chapters/ch01.json` .. `ch10.json` — כל 10 הפרקים של קורס 20594 (61 תתי-פרקים).  
- `cast/core_cast_hd.json` \+ `cast_ch01.json` .. `cast_ch10.json` — 369 פוזות RGBA של 5 הדמויות ודמויות העזר.  
- `backgrounds/bg_shared.json` \+ `bg_ch01.json` .. `bg_ch10.json` — 220 רקעי עולמות Parallax.  
- `videos/videos_ch01.json` .. `videos_ch10.json` — 304 מיקרו-סרטונים מכוילים.  
- `exams/exams_36_index.json` \+ `exams_pack_1..4.json` \+ `questions/questions_v10_canonical.json` — 36 מועדי בחינות ו-258 שאלות מאומתות (0 ספוילרים, 0 אפשרויות placeholder).  
- `wave10/` — `active_discovery_65.json`, `audio_catalog_v10.json`, `coding_challenges_24.json`.

### ד. תשתית, בדיקות ופריסה

- `supabase/supabase_v10_hardened_schema.sql` — סכימת Postgres מוקשחת (RLS, אידמפוטנטיות).  
- `workers/cloudflare_worker_ai_proxy.js` & `wrangler.toml` — פרוקסי מאובטח ל-Cloud AI.  
- `.github/workflows/release_pages_and_playstore.yml` & `supabase_keepalive_backup.yml` — צינור CI/CD אוטומטי \+ Keep-Alive.  
- `tests/w10_02_playwright_e2e_gate.spec.js` & `tests/run_openu_quest_full_qa_suite.mjs` — שער QA אוטומטי על 4 רזולוציות (`360x800`, `390x844`, `412x915`, `768x1024`, 0px גלילה אופקית).

---

## 4\. כיסוי הסילבוס של קורס מערכות הפעלה (20594 — סדר Tanenbaum הרשמי של האו"פ)

| פרק | נושא מרכזי בקורס 20594 | תתי-פרקים ושלבים | סרטון מעיין 720p v2 |
| :---- | :---- | :---- | :---- |
| **פרק 1** | מבוא למערכות הפעלה, מכונה מורחבת, קריאות מערכת ומבנה המערכת | `1.1`–`1.F` | `ch01_kinetic_720p.mp4` |
| **פרק 2** | תהליכים (Processes), תהליכונים (Threads), סנכרון, IPC ותזמון מעבד | `2.1`–`2.F` | `ch02_kinetic_720p.mp4` |
| **פרק 3** | ניהול זיכרון, דפדוף (Paging), TLB, זיכרון וירטואלי והחלפת דפים | `3.1`–`3.F` | `ch03_kinetic_720p.mp4` |
| **פרק 4** | מערכות קבצים, i-nodes, ספריות, יומנים (Journaling) ו-VFS | `4.1`–`4.F` | `ch04_kinetic_720p.mp4` |
| **פרק 5** | קלט/פלט (I/O), בקרי DMA, פסיקות, דיסקים ו-RAID | `5.1`–`5.F` | `ch05_kinetic_720p.mp4` |
| **פרק 6** | קיפאון (Deadlocks), תנאי קופמן ואלגוריתם הבנקאי | `6.1`–`6.F` | `ch06_kinetic_720p.mp4` |
| **פרק 7** | וירטואליזציה, היפרבייזור (VMM), VT-x ומכונות וירטואליות בענן | `7.1`–`7.F` | `ch07_kinetic_720p.mp4` |
| **פרק 8** | מערכות מרובות מעבדים (UMA/NUMA, קוהרנטיות מטמון MESI וריבוי ליבות) | `8.1.1`–`8.F` | `ch08_kinetic_720p.mp4` |
| **פרק 9** | הגנה ואבטחת מערכות הפעלה (ACL, Capabilities, הצפנה והרשאות) | `9.2`–`9.F` | `ch09_kinetic_720p.mp4` |
| **פרק 10** | לינוקס, ליבת xv6, קונטיינרים (Docker/Namespaces) וסיכום לבחינה | `10.1`–`10.F` | `ch10_kinetic_720p.mp4` |

