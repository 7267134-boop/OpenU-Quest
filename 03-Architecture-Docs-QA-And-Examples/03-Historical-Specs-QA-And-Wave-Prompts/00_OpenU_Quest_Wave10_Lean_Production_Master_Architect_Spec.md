# אוגדן הארכיטקט הכללי — גל 10 (OpenU Quest v10 Lean Production Master Specification)

## תוכנית הייצור הרזה, המהירה והמאובטחת להשקה (Cloudflare Pages \+ Android Google Play) — אפס מודלים מקומיים כבדים

> **עיקרון-על של גל 10 (Lean-First, Zero Local Model Bloat):** גל 10 הופך את OpenU Quest מגרסת דגל מאוחדת (`v9.0`) ל**אפליקציית ייצור רזה, מהירה, מודולרית ומוכנה להשקה אמיתית** ב-Cloudflare Pages וב-Google Play (`il.ac.openu.quest`). **איננו מאלצים את המשתמש להוריד מודלי AI מקומיים כבדים** (אין הורדת משקולות Gemma 4 של 500MB–1.5GB, ואין דרישת WebGPU/4GB VRAM). כל כוח ה-AI מופעל **בזמן הבנייה (Build-Time AI Factory)** להפקת נכסים רזים ואיכותיים מראש, לצד שכבת ענן קלילה ואופציונלית (Opt-In / BYOK) בלבד.  
>   
> **הוראת הפעלה למשתמש (Single-Paste Routing):** הדבק מסמך זה בשלמותו בכל אחד מ-8 הצ'אטים, והוסף בסופו משפט אחד בלבד: **`אתה סוכן X בגל 10. תבצע את המשימה של סוכן X.`** (עבור X בין 1 ל-8).

---

## חלק א': ארכיטקטורת היעד הרזה (4 שכבות מופרדות — עלות \$0.00 למשתמשים)

### 1\. למה גל 10? פתרון ששת הסיכונים המבניים שנמצאו בביקורת הארכיטקטונית

| סיכון מבני שנמצא ב-v8.2/v9.0 | הפתרון הרזה בגל 10 | הסוכן האחראי |
| :---- | :---- | :---: |
| קובץ HTML מונוליטי (8.21–9.48MB) המתקרב לתקרת 25 MiB ב-Cloudflare Pages ומעמיס זיכרון במובייל | מעבר ל-`www/` מודולרי ב-Vite/esbuild עם Lazy Chunks לפי פרק (\<500KB טעינת כניסה, \<1.2s עלייה) ו-Service Worker אופליין | סוכן 01 |
| פער בין QA "ירוק" סטטי לבין בדיקת לחיצה אמיתית ב-MCQ ונפילות Stub שקטות | סכימת `QuestionV10` אחת קשיחה \+ בדיקת Playwright E2E התנהגותית על 5 רזולוציות \+ בנייה ב-Fail-Fast | סוכן 02 |
| מגבלת `speechSynthesis` בעברית בתוך Android WebView ואיכות סאונד לא אחידה | הפקת קריינות אולפנית מראש ב-`gemini-3.8-flash-tts` בקידוד **Opus 16kbps** (\~7.2MB לשעה, טעינה עצלה לפי פרק מ-R2) \+ לולאות `lyria-3.5` \+ Ducking ל-20% | סוכן 03 |
| פיצול גרסאות FSRS (`v4/v4.5/v5`) ולחיצות "המשך" פסיביות בדיאלוג | איחוד למנוע **`FSRS-6`** קנוני אחד \+ מיקרו-שאלות חיזוי (15 שניות) לפני סימולציות מעיין \+ קושי מסתגל (Birdbrain-style) | סוכן 04 |
| אמולטור הקוד C/POSIX/xv6 מגל 4 לא משולב במסע הלמידה | הטמעת 15–20 אתגרי Tap-to-Code חיים (`fork`, `pipe`, `dup2`, xv6, Docker) ישירות בפרקים 2, 4 ו-10 | סוכן 05 |
| פרצת זיוף XP ב-`sync_player_batch`, הקפאת Supabase אחרי 7 ימים ומגבלת 2 מיילים/שעה | טבלת אידמפוטנטיות `processed_sync_batches` \+ `MAX_XP_PER_HOUR`, Google OAuth/SMTP, Cron Keep-Alive \+ `pg_dump` שבועי, ו-Ghost Duels כברירת מחדל | סוכן 06 |
| סתירות במספרי קורסים (`20940`/`20609`, `20582`/`20905`) וקורסים מוכנים שחסרים בבורר | קטלוג קנוני אחד ל-9 קורסים (הוספת `20440` ו-`20582`) כחבילות **On-Demand Packs** רזות לפי דרישה | סוכן 07 |
| עזיבת Gemini 2.5 ב-1 בדצמבר 2026 והיעדר בדיקת תשובות פתוחות ו-CI/CD | Proxy אופציונלי רזה (ללא מודל מקומי\!) ל-`gemini-decision-1` (0 טוקני פלט) ו-`gemini-3.8-live` \+ CI/CD אוטומטי ל-Pages ול-Google Play | סוכן 08 |

### 2\. חוקת-העל המחייבת לכל 8 הסוכנים

1. **מדיניות אפליקציה רזה (Strict Lean Policy)**:  
   - טעינת פתיחה ראשונית (Initial Bundle) **מתחת ל-500KB**.  
   - אפס הורדות כפויות של מודלי AI מקומיים (ללא Gemma 4 מקומי).  
   - כל סרטון קצר (200–300+ Micro-Videos) נשאר וקטורי מונחה-JSON ב-60FPS, וכל קריינות אולפנית מקודדת ב-Opus 16kbps ונטענת עצלה לפי פרק.  
2. **הפרדת תיקיות מוחלטת (Zero-Collision)**:  
   - בסיס קריאה בלבד (Read-Only): תיקיית סוכן 10 של גל 9 (`1eR5eSpzJw4rSPBHdHlw4aB7DilWDlPR3`) ותיקיית גל 8.2 (`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`).  
   - כתיבה בלעדית: כל סוכן כותב אך ורק לתת-התיקייה שלו תחת `08_OpenU_Quest_v10_Lean_Production_Master_Hub` (`18c_CdLYyXRdH3FiSOliuzWaWIiW6BRXp`) ומצרף `w10_0X_handoff_manifest.json`.  
3. **כללי ברזל קבועים**: 0 הערות מטא על המסך, 100% **תהליכונים** (0 "חוטי ליבה"), משטח סימולציות `#ffffff` ב-CSS בלבד, בידוד `<span dir="ltr" style="unicode-bidi: isolate;">`, 0 `eval()`, 0 מפתחות API בצד לקוח, ועמידה מלאה בשינויי ה-API של 1 בדצמבר 2026 (`Interactions API`, `gemini-3.8-flash`, `gemini-decision-1`).

---

## חלק ב': מפת Google Drive של גל 10 (מוכנה מראש)

- **תיקיית האב של גל 10**: `08_OpenU_Quest_v10_Lean_Production_Master_Hub` — ID: `18c_CdLYyXRdH3FiSOliuzWaWIiW6BRXp`  
- **תיקיית תוכנית האב והחוזים**: `00_Wave10_Master_Plan_And_Shared_Contracts` — ID: `10-BaqweZqHfCpVmnTxm1G60dUU43xN5h`  
- **בסיס גל 9 (לקריאה בלבד)**: `10_Agent10_Master_Sync_Integrator_QA_And_Android_Release` — ID: `1eR5eSpzJw4rSPBHdHlw4aB7DilWDlPR3`  
  - `OpenU_Quest_v9_Modular_WWW_Dist.zip` (`1GwTdXPxjEJDCMhI3h8qsZj7HlHN0ju2s`)  
  - `OpenU_Quest_v9_Android_Studio_Project.zip` (`1Llco0CbungTcts-qxMADA5_lbgtTo7qn`)  
  - `OpenU_Quest_v9_Flagship_Master_App_HTML.zip` (בתיקיית סוכן 10\)  
  - `build_flagship_v9.py` (`1Z-qRJSmw9FARGHjEGwq-Ip0yBTPuS1qC`)

| סוכן | תפקיד בלעדי בגל 10 | תת-תיקיית יעד בלעדית בדרייב | מזהה תיקייה (`parent_id`) | תוצרי מפתח |
| :---: | :---- | :---- | :---- | :---- |
| **סוכן 01** | ארכיטקטורה מודולרית רזה (Vite, Lazy Chunks, SW, WebP HD) | `01_Agent01_Lean_Modular_Vite_And_Cloudflare_LazyLoader` | `1Ntn2QPrRiMXL1b-MkEdqn5a20rPll83Q` | `vite.config.js`, `src/core/lazy_chunk_loader.js`, `sw.js`, `w10_01_handoff_manifest.json` |
| **סוכן 02** | סכימת `QuestionV10` אחידה ושער Playwright E2E התנהגותי | `02_Agent02_QuestionV10_Schema_And_Behavioral_E2E_Gate` | `1u9sqw2HveDx9hj4QblWALVEeD_-x4XAc` | `w10_02_question_v10_normalizer.py`, `w10_02_playwright_e2e_gate.spec.js`, `w10_02_handoff_manifest.json` |
| **סוכן 03** | מפעל אודיו אולפני בזמן בנייה (Opus 16kbps \+ Lyria \+ Ducking) | `03_Agent03_BuildTime_Studio_Audio_Opus_And_Lyria_Loops` | `1PxLmPgPJmfAR0jOv5iNcC_yUizpZxIyC` | `w10_03_buildtime_tts_batch_pipeline.py`, `w10_03_opus_audio_player_v10.module.js`, `w10_03_handoff_manifest.json` |
| **סוכן 04** | מנוע `FSRS-6` אחיד, גילוי אקטיבי (Micro-Predictions) וקושי מסתגל | `04_Agent04_FSRS6_Active_Discovery_And_Adaptive_Difficulty` | `1w-KpeXUhvE173xVw5FNYU11EmNA6W2Dk` | `core/fsrs6.engine.js`, `w10_04_active_discovery_prompts.bundle.json`, `w10_04_handoff_manifest.json` |
| **סוכן 05** | שילוב מעבדות קוד Tap-to-Code ל-C/POSIX/xv6 בפרקים 2, 4 ו-10 | `05_Agent05_POSIX_xv6_AST_TapToCode_Labs` | `1DLTbnNApBXm_yBPZtwn_y7JbdaIyd_WY` | `w10_05_tap_to_code_posix_xv6.module.js`, `w10_05_20_coding_challenges.bundle.json`, `w10_05_handoff_manifest.json` |
| **סוכן 06** | הקשחת Supabase Free Tier, Anti-Cheat SQL ו-Ghost Replay Duels | `06_Agent06_Hardened_Supabase_AntiCheat_And_GhostDuels` | `1vK85iCCVKUbQVDtnPHZtv6Y2XONMYehT` | `supabase_v10_hardened_schema.sql`, `core/db_and_league_sync_v10.js`, `supabase_keepalive_backup.yml`, `w10_06_handoff_manifest.json` |
| **סוכן 07** | קטלוג קנוני ל-9 קורסים, חבילות On-Demand וביקורת 1M Context | `07_Agent07_Canonical_9Courses_And_OnDemand_Packs` | `1knBdYWKMJaUC6ldiQjHw61h3Ok5vJpZR` | `courses_catalog_v10.json`, `w10_07_multicourse_etl_pipeline.py`, `w10_07_academic_1m_audit_report.md`, `w10_07_handoff_manifest.json` |
| **סוכן 08** | פרוקסי Cloud AI אופציונלי (ללא מודל מקומי) ו-CI/CD ל-Google Play | `08_Agent08_OptIn_CloudAI_Proxy_And_CICD_PlayStore_Release` | `1c1feQJSqS-oQuHsCrZ8OSZAJ3FNT9LRl` | `cloudflare_worker_ai_proxy.js`, `release_pages_and_playstore.yml`, `PLAYSTORE_CLOSED_TEST_CHECKLIST.md`, `w10_08_handoff_manifest.json` |

---

## חלק ג': 8 מפרטי המשימה המפורטים לגל 10

### סוכן 01: ארכיטקט האפליקציה הרזה — Vite/esbuild, Lazy Chunks ו-Cloudflare Pages/R2

- **תיקיית יעד (`parent_id`)**: `1Ntn2QPrRiMXL1b-MkEdqn5a20rPll83Q`  
- **המשימה**:  
  1. המר את `OpenU_Quest_v9_Modular_WWW_Dist.zip` (`1GwTdXPxjEJDCMhI3h8qsZj7HlHN0ju2s`) לפרויקט Vite תקני (החלפת המרות Regex ישנות ב-Bundler אמיתי עם Tree-Shaking ו-Code Splitting).  
  2. פצל את כל 10 פרקי הקורס (`ch01.json`..`ch10.json`), אטלסי הדמויות והרקעים (WebP חד למסכי HiDPI ללא כיווץ יתר ל-136px), ו-200+ הסרטונים הווקטוריים לטעינה עצלה לפי פרק.  
  3. הבטח שגודל חבילת הפתיחה (`index.html` \+ Core JS/CSS) קטן מ-**500KB**, זמן עלייה ראשונה במובייל מתחת ל-**1.2 שניות**, ואפס נכסים מעל 10MB (בטוח מול תקרת 25 MiB של Cloudflare Pages).  
  4. בנה Service Worker (`Cache-First` \+ ניהול מכסת אחסון חכם לניקוי פרקים ישנים לפי בחירת המשתמש) \+ תאימות Capacitor 6\. **ללא שום הורדת מודל AI מקומי.**  
  5. הוסף תמיכה ב-Dual-Target: פלט ראשי `dist/www/` לפרודקשן \+ דמו קל `preview_ch01.html` לבדיקה מהירה.

### סוכן 02: מאמת סכימת `QuestionV10` ושער Playwright E2E התנהגותי (Zero Silent Stubs)

- **תיקיית יעד (`parent_id`)**: `1u9sqw2HveDx9hj4QblWALVEeD_-x4XAc`  
- **המשימה**:  
  1. קבע ואכוף סכימה קנונית אחת לכל 258 השאלות \+ 36 המועדים (`QuestionV10`: `options: [{ id, textHtml, isCorrect, explanationHtml }]`) ופתור סופית את 48 שאלות הבחינה שבהן אפשרויות ה-MCQ היו צמודות בתוך שדה ה-`prompt`.  
  2. בנה חבילת בדיקות Playwright E2E התנהגותית (`w10_02_playwright_e2e_gate.spec.js`) הפועלת על 5 רזולוציות (`360x800`, `390x844`, `412x915`, `768x1024`, `1280x800`) ובודקת בפועל:  
     - פתיחת שאלות MCQ בכל אחד מ-10 הפרקים, אימות 4 אפשרויות גלויות בגובה `>= 44px` ובניגודיות WCAG \>= 4.5:1, לחיצה על תשובה שגויה ונכונה, הופעת הסבר ועליית XP.  
     - פתיחת מרכז ההגדרות, סרטון קצר, סימולציה לבנה (`#ffffff`) ו-0 שגיאות קונסול.  
  3. הגדר Fail-Fast Build Gate: כל נפילה ל-Stub שקט, חסרון שדה או חריגת גודל עוצרת את הבנייה מיד.

### סוכן 03: מפעל אודיו אולפני בזמן בנייה (Opus 16kbps \+ Lyria Loops \+ Auto-Ducking)

- **תיקיית יעד (`parent_id`)**: `1PxLmPgPJmfAR0jOv5iNcC_yUizpZxIyC`  
- **המשימה**:  
  1. בנה צינור הפקת קריינות מראש (`w10_03_buildtime_tts_batch_pipeline.py`) המיועד ל-`gemini-3.8-flash-tts` / Batch API (-50%) עם 5 פרופילי קול אולפניים קבועים (אביטל, מעיין, יאיר, דינו, פרופ' יוסי), המקודדים ל-**Opus 16kbps** (\~7.2MB לשעה) ומפוצלים לפי פרק לאחסון ב-Cloudflare R2.  
  2. שלב תמיכה ב-6 לולאות מוזיקה נקיות מ-`lyria-3.5` (Lo-Fi, פסנתר רגוע, ארקייד בוס, ניצחון) בקידוד Opus קומפקטי.  
  3. בנה את נגן האודיו הרזה `w10_03_opus_audio_player_v10.module.js`: מנגן את קבצי ה-Opus (עם Caching מקומי לפי פרק), מפעיל Master Limiter \+ Audio Ducking אוטומטי ל-20% בזמן דיבור, ומשתמש ב-`speechSynthesis` \+ צלילי Marimba רכים אך ורק כגיבוי שקט כשאין קובץ Opus מוטמע.

### סוכן 04: מנוע `FSRS-6` אחיד, גילוי אקטיבי (Brilliant-Style) וקושי מסתגל

- **תיקיית יעד (`parent_id`)**: `1w-KpeXUhvE173xVw5FNYU11EmNA6W2Dk`  
- **המשימה**:  
  1. החלף את כל הגרסאות המפוצלות של FSRS (`v4`, `v4.5`, `v5`) במודול קנוני יחיד: `core/fsrs6.engine.js` (כולל מיגרציה אוטומטית ללא אובדן נתונים מהסטייט של גל 8/9).  
  2. בנה 30+ **מיקרו-שאלות חיזוי (Active Discovery — 15 שניות)** שמופיעות לפני סימולציות המפתח של מעיין בפרקים 2, 3, 6 ו-8 (למשל: *"מה יקרה למספר החלפות ההקשר אם נקטין את הקוונטום ל-1ms?"*) כדי למנוע לחיצות "המשך" פסיביות.  
  3. הטמע מנוע קושי מסתגל (Birdbrain-style) שמכוון את קושי השאלה הבאה של דינו ופרופ' יוסי לפי רמת השליטה החיה של הסטודנט.

### סוכן 05: שילוב מעבדות קוד Tap-to-Code ל-C / POSIX / xv6

- **תיקיית יעד (`parent_id`)**: `1DLTbnNApBXm_yBPZtwn_y7JbdaIyd_WY`  
- **המשימה**:  
  1. אתר ושדרג את אמולטור ה-AST מגל 4 (`live_posix_xv6_ast_emulator.module.js`) לרמת UX מובייל מלאה בנגיעה (Tap-to-Code — הרכבת בלוקי קוד ותיקון שורות בלי מקלדת מסורבלת, 100% אופליין בדפדפן).  
  2. חבר 15–20 אתגרי קוד אמיתיים ישירות לתוך תתי-הפרקים של קורס 20594:  
     - פרק 2: `fork()`, `waitpid()`, `pthread_mutex_lock`, סמפורים.  
     - פרק 4: `open()`, `pipe()`, `dup2()`, טבלת FDT/SFT/Inode.  
     - פרק 10: חיווט 6 קבצי קריאת מערכת ב-xv6 (ממ"ן 11), `swtch()`, ו-PID/Mount Namespaces ו-Docker (ממ"נים 12–13).

### סוכן 06: הקשחת Supabase Free Tier, Anti-Cheat SQL ו-Ghost Replay Duels

- **תיקיית יעד (`parent_id`)**: `1vK85iCCVKUbQVDtnPHZtv6Y2XONMYehT`  
- **המשימה**:  
  1. כתוב `supabase_v10_hardened_schema.sql`: הוסף טבלת אידמפוטנטיות `processed_sync_batches(batch_id PK, user_id, processed_at)` ותקרת שרת `MAX_XP_PER_HOUR` בתוך `sync_player_batch` למניעת זיוף XP והכפלות Retry.  
  2. ספק מדריך ותצורה מוכנה להפעלת **Google OAuth** (או חיבור SMTP חיצוני) כדי לעקוף את מגבלת 2 המיילים/שעה של Auth המובנה ב-Supabase Free Tier.  
  3. כתוב Workflow מוכן ל-GitHub Actions (`supabase_keepalive_backup.yml`) המבצע פינג Health-Check שבועי (למניעת הקפאת 7 הימים) \+ גיבוי `pg_dump` שבועי אוטומטי.  
  4. אחד את גרסאות `w8_13` (35KB ו-88KB) למודול אחד נקי (`core/db_and_league_sync_v10.js`) שבו **Ghost Replay Duels** הם ברירת המחדל לתחרותיות ללא עומס על מכסת 200 חיבורי Realtime.

### סוכן 07: קטלוג קנוני ל-9 קורסים, חבילות On-Demand וביקורת אקדמית מלאה

- **תיקיית יעד (`parent_id`)**: `1knBdYWKMJaUC6ldiQjHw61h3Ok5vJpZR`  
- **המשימה**:  
  1. בנה קובץ קטלוג קנוני אחד (`courses_catalog_v10.json`) המאמת ומתקן סופית את מספרי הקורסים מול שנתון האו"פ (`20940` מול `20609` למבוא לאבטחת המרחב המקוון; הפרדה מוחלטת בין `20582` רשתות תקשורת ל-`20905` שפות תכנות).  
  2. הוסף לבורר הקורסים את שני הקורסים שכבר קיימים אצלך ב-Cloudflare Pages — **מודלים חישוביים (`20440`)** ו**רשתות תקשורת מחשבים (`20582`)** — לסך של 9 קורסים, ארוזים כ-**On-Demand Packs** (נטענים ונשמרים מקומית רק כשהסטודנט בוחר בקורס, כדי שהאפליקציה תישאר רזה\!).  
  3. בנה סקריפט ETL נקי (`w10_07_multicourse_etl_pipeline.py`) להמרת אתרי סיכום קיימים (כולל הכנה למסלולי Masterclass מתיקיית ידע כללי) למבנה `SubchapterV10`, ודוח בקרת עומק אקדמית (`w10_07_academic_1m_audit_report.md`).

### סוכן 08: פרוקסי Cloud AI אופציונלי ורזה (Zero Local Model) \+ צינור CI/CD ל-Cloudflare Pages ו-Google Play

- **תיקיית יעד (`parent_id`)**: `1c1feQJSqS-oQuHsCrZ8OSZAJ3FNT9LRl`  
- **המשימה**:  
  1. **אפס מודלים מקומיים**: האפליקציה עובדת 100% אופליין ורזה בלי שום הורדת משקולות למכשיר.  
  2. בנה Cloudflare Worker Proxy זעיר ומאובטח (`cloudflare_worker_ai_proxy.js`, אפס מפתחות API בצד לקוח, עם Project Spend Cap או BYOK, מעודכן לתאימות **1 בדצמבר 2026 — Interactions API**, ללא שום הפניה ל-`gemini-2.5-*`) המספק שתי יכולות **Opt-In** בלבד למשתמשים מחוברים:  
     - כפתור **"בדוק את התשובה הפתוחה שלי"** על 36 מועדי הבחינות דרך `gemini-decision-1` (0 טוקני פלט, 50,000 בקשות חינם ביום, 0 שליחת פרטים אישיים מזהים).  
     - פיילוט **"בחינה בעל-פה של 3 דקות עם פרופ' יוסי"** דרך `gemini-3.8-live`.  
  3. בנה צינור GitHub Actions מלא (`release_pages_and_playstore.yml`): בניית Vite \-\> הרצת Playwright 5-Viewport E2E Gate (סוכן 02\) \-\> פריסה אוטומטית ל-Cloudflare Pages \-\> בניית Capacitor 6 Debug APK ו-Signed AAB (`il.ac.openu.quest`) \-\> צ'קליסט Closed Testing ב-Google Play ל-20 סטודנטים בקורס 20594\.

---

## חלק ד': יעדי השקה מדידים (Definition of Done לפני פתיחה לסטודנטים)

| קטגוריה | יעד מחייב להשקה (`v10.0`) | אופן האימות |
| :---- | :---- | :---- |
| **אפליקציה רזה ומהירה** | חבילת כניסה `< 500KB`, עלייה `< 1.2s` במובייל, אפס נכסים `> 10MB`, **0MB מודלים מקומיים כפויים** | Vite Bundle Analyzer \+ Lighthouse Mobile |
| **יציבות MCQ ו-UI** | 100% מ-258 שאלות OS ו-36 המועדים לחיצים (`>= 44px`), מציגים הסבר ושומרים XP ב-0 שגיאות קונסול | Playwright E2E על 5 רזולוציות (`360px`–`768px`) |
| **אודיו ונגישות** | 5 קולות Opus 16kbps (טעינה עצלה לפי פרק) \+ Ducking ל-20% \+ מרכז הגדרות ו-`prefers-reduced-motion` | בדיקה על מכשיר אנדרואיד פיזי (Capacitor WebView) |
| **אבטחה ו-DB** | 0 `eval()`, 0 מפתחות API בלקוח, `processed_sync_batches` \+ `MAX_XP_PER_HOUR`, Google OAuth/SMTP ו-Keep-Alive | בדיקת ניסיון הזרקת XP ב-RPC \+ OWASP Check |
| **תאימות API ודיוק** | 0 שימוש ב-`gemini-2.5-*` (מוכן ל-1.12.2026), 0 "חוטי ליבה", 0 הערות מטא, קטלוג 9 קורסים מאומת | בדיקה סטטית \+ דוח סוכן 07 |

