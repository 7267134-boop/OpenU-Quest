# ביקורת מצב אמת (Ground-Truth Audit), איחוד גל 10 ותוכנית עבודה לגל 11 — OpenU Quest

**תאריך אימות בדרייב:** 20 בנובמבר 2026 \| **ארכיטקטורה:** אפליקציה רזה (Lean Production), אפס הורדת מודלים מקומיים כבדים

---

## 1\. מה קיים בפועל בדרייב? (מיפוי מלא: בוצע מלא / בוצע חלקית / טרם בוצע)

בבדיקה ישירה של כל 9 תתי-התיקיות של גל 9 וכל 8 תתי-התיקיות של גל 10 (כולל הרצת `node --check`, בדיקת קבצי ה-ZIP וספירת אובייקטים ב-JSON), זוהי תמונת המצב המדויקת:

| רכיב / תחום | סטטוס אמת | מה קיים ומאומת בדרייב | מה עדיין חסר / חלקי |
| :---- | :---: | :---- | :---- |
| **גרסת גל 9 מאוחדת (`v9.0`)** | **בוצע מלא** | `OpenU_Quest_v9_Flagship_Master_App_HTML.zip` (8.21MB HTML), `OpenU_Quest_v9_Android_Studio_Project.zip` (6.25MB), `OpenU_Quest_v9_Modular_WWW_Dist.zip`, וכל 9 סוכני גל 9 מאומתים | אין — בסיס יציב וחתום |
| **סוכן 10.1 — שלד Vite מודולרי רזה** | **בוצע מלא** | `OpenU_Quest_v10_Lean_Vite_Project.zip` (66 קבצים, `ch01..10.json`, `videos_ch01..10.json`, `sw.js`, `lazy_chunk_loader.js`, `storage_quota_manager.js`, `capacitor.config.json`, `preview_ch01.html`) | נבנה במקביל ולכן לא כלל את סוכנים 10.2–10.8 — **אוחד כעת בריפוזיטורי v10** |
| **סוכן 10.2 — סכימת `QuestionV10` ושער Playwright E2E** | **בוצע מלא** | `w10_02_questions_v10_canonical.bundle.json` (1.11MB), `w10_02_playwright_e2e_gate.spec.js`, `w10_02_question_v10_normalizer.py`, דוח אימות JSON | נדרשת הרצה חיה של `npx playwright test` על הריפוזיטורי המאוחד (GitHub / מקומי) |
| **סוכן 10.3 — אודיו אולפני Opus 16kbps \+ Lyria** | **בוצע חלקית** | נגן `w10_03_opus_audio_player_v10.module.js` (24KB, עבר `node --check`), קטלוג 5 קולות ו-Lyria (321KB), וסקריפט הפקה `w10_03_buildtime_tts_batch_pipeline.py` | **חסרים קבצי ה-`.opus` האמיתיים ב-Cloudflare R2** — חובה להריץ את הסקריפט מקומית עם מפתח Google AI Studio שלך (לא אפשרי בסנדבוקס אופליין) |
| **סוכן 10.4 — `FSRS-6` אחיד \+ גילוי אקטיבי** | **בוצע מלא** | `fsrs6.engine.js` (24KB, 20/20 בדיקות מתמטיות ומיגרציה, 10,000 חזרות ב-32ms), `w10_04_active_discovery_widget.module.js`, ו-**65** שאלות חיזוי ב-`w10_04_active_discovery_prompts.bundle.json` | נדרש חיבור UI מלא בתוך `src/main.js` לפני סימולציות מעיין |
| **סוכן 10.5 — מעבדות קוד C/POSIX/xv6** | **בוצע מלא** | `w10_05_tap_to_code_posix_xv6.module.js` (28.4KB) \+ **24** אתגרי Tap-to-Code מאומתים ב-AST (`w10_05_20_coding_challenges.bundle.json`) | נדרש שילוב כפתורי כניסה ישירים מתתי-הפרקים בפרקים 2, 4 ו-10 בתוך ה-UI של Vite |
| **סוכן 10.6 — הקשחת Supabase \+ Anti-Cheat \+ Ghost Duels** | **בוצע חלקית** | `supabase_v10_hardened_schema.sql` (26.7KB, 7/7 RLS, אידמפוטנטיות ו-XP clamp), `db_and_league_sync_v10.js` (27.3KB), `supabase_keepalive_backup.yml` ומדריך OAuth/SMTP | **טרם נפרס ב-Supabase חי** — נדרש להריץ את ה-SQL בחשבון Supabase שלך ולהפעיל Google OAuth / SMTP ו-Secrets ב-GitHub |
| **סוכן 10.7 — קטלוג 9 קורסים וחבילות On-Demand** | **בוצע חלקית** | קטלוג קנוני `courses_catalog_v10.json` (9 קורסים כולל `20440` ו-`20582`), לואדר On-Demand ו-`w10_07_ondemand_packs_bundle.zip` (12 חבילות כולל 3 Masterclasses) | **עומק התוכן חלקי ל-8 הקורסים הנוספים**: כל 12 החבילות שוקלות יחד 171KB בלבד (מבנה סילבוס ו-Starter Packs). רק קורס `20594` נמצא כרגע ברמת דגל מלאה |
| **סוכן 10.8 — פרוקסי Cloud AI רזה \+ CI/CD ל-Google Play** | **בוצע חלקית** | `cloudflare_worker_ai_proxy.js` (תואם 1.12.2026, אפס מודלים מקומיים), `w10_08_optin_cloud_ai_client.module.js`, `release_pages_and_playstore.yml`, וצ'קליסט Play Store | **טרם נפרס חי** — נדרש `wrangler deploy` ל-Worker, חיבור GitHub Actions ל-Cloudflare Pages ובניית Signed AAB |
| **איחוד גל 10 לריפוזיטורי אחד (`v10.0`)** | **בוצע כעת\!** | נבנה והועלה כעת **`OpenU_Quest_v10_Unified_Production_Repo.zip`** (6.58MB, 96 קבצים, קובץ בודד מקסימלי **2.90MB** בלבד\!) | נותר חיבור Entry-Point ב-`src/main.js` (סוכן 11.1) ופריסה חיה |

---

## 2\. מה נכלל באיחוד השלם שנבנה כעת (`OpenU_Quest_v10_Unified_Production_Repo.zip`)

הריפוזיטורי המאוחד (שמור בתיקיית `09_Unified_v10_Production_Repo_And_NextWave_Plan` תחת גל 10\) מאגד לראשונה את כל 8 סוכני גל 10 תחת קורת גג אחת רזה ונקייה:

- **ליבת Vite ו-Lazy Chunks (סוכן 10.1)**: `vite.config.js`, `package.json`, `capacitor.config.json`, `public/sw.js`, ו-`public/chunks/chapters/ch01..10.json` \+ `videos_ch01..10.json`.  
- **מודולי הליבה והתוספות של גל 10 (סוכנים 10.3–10.8)**:  
  - `src/core/fsrs6.engine.js` \+ `src/core/db_and_league_sync_v10.js`  
  - `src/wave10/wave10_unified_bootstrap.js` (שכבת רישום וטעינה עצלה אחידה)  
  - `src/wave10/w10_03_opus_audio_player_v10.module.js`, `w10_04_active_discovery_widget.module.js`, `w10_05_tap_to_code_posix_xv6.module.js`, `w10_07_ondemand_pack_loader.module.js`, `w10_08_optin_cloud_ai_client.module.js`  
- **מאגרי הנתונים המאומתים**: `public/chunks/questions/questions_v10_canonical.json`, `public/chunks/wave10/` (65 שאלות גילוי אקטיבי, 24 אתגרי קוד, קטלוג אודיו), ו-`public/packs/` (קטלוג 9 קורסים \+ 12 חבילות On-Demand).  
- **תשתית פרודקשן מוכנה לפריסה**: `supabase/supabase_v10_hardened_schema.sql`, `workers/cloudflare_worker_ai_proxy.js`, `tests/w10_02_playwright_e2e_gate.spec.js`, ו-`.github/workflows/` (`release_pages_and_playstore.yml` \+ `supabase_keepalive_backup.yml`).

---

## 3\. תוכנית העבודה לגל הקרוב (גל 11 — השקה חיה \+ השלמת הפערים האמיתיים בלבד)

כדי לא לחזור על עבודה שכבר בוצעה, גל 11 מחולק לשני מסלולים ברורים: **מסלול א' (פעולות פריסה חיות שלך — 45 דקות)** ו**מסלול ב' (5 סוכני גל 11 ממוקדים להשלמת מה שנותר חלקי)**.

### מסלול א': צ'קליסט השקה חיה (דורש את החשבונות שלך — מחוץ לסנדבוקס)

1. **הקמת ריפו GitHub ובדיקת E2E אמיתית (10 דקות)**:  
   - פרוס את `OpenU_Quest_v10_Unified_Production_Repo.zip` לריפו GitHub, הרץ `npm install && npm run build && npx playwright test tests/w10_02_playwright_e2e_gate.spec.js`.  
2. **הקשחת Supabase חי (10 דקות)**:  
   - הרץ את `supabase/supabase_v10_hardened_schema.sql` ב-SQL Editor של Supabase, הפעל **Google OAuth** (או SMTP חיצוני), והזן `SUPABASE_DB_URL` ב-GitHub Secrets כדי שה-Cron השבועי (`supabase_keepalive_backup.yml`) ימנע הקפאה וייצור גיבויים.  
3. **פריסת Cloudflare Pages \+ R2 \+ Worker AI Proxy (10 דקות)**:  
   - חבר את הריפו ל-Cloudflare Pages (תיקיית פלט `dist/`), פרוס את `workers/cloudflare_worker_ai_proxy.js` עם `wrangler deploy` והגדר Project Spend Cap למפתח ה-Gemini (ללא מודלים מקומיים במכשיר\!).  
4. **הפקת קריינות Opus 16kbps אולפנית (10 דקות ריצת Batch)**:  
   - הרץ מקומית את `w10_03_buildtime_tts_batch_pipeline.py` (מתיקיית סוכן 10.3) עם מפתח Google AI Studio שלך והעלה את תיקיות `audio_ch01..ch10/` ל-Cloudflare R2.  
5. **פיילוט אנדרואיד ל-20 סטודנטים (Closed Testing)**:  
   - הרץ `npx cap sync android` ובנה Signed AAB ב-Android Studio / GitHub Actions לפי `PLAYSTORE_CLOSED_TEST_CHECKLIST.md` (`il.ac.openu.quest`).

### מסלול ב': 5 סוכני גל 11 (לסגירת 100% מהפערים החלקיים — אפס כפילות\!)

| סוכן בגל 11 | משימה בלעדית (מה שחסר/חלקי כעת) | תוצר נדרש |
| :---: | :---- | :---- |
| **סוכן 11.1** | **חיווט UI מלא ב-`src/main.js`**: חיבור אוטומטי של כל 5 המודולים החדשים (`FSRS-6`, 65 מיקרו-שאלות גילוי אקטיבי לפני סימולציות מעיין, 24 מעבדות Tap-to-Code בפרקים 2/4/10, נגן Opus 16kbps, וכפתור Cloud AI אופציונלי) לתוך מסכי Vite \+ הרצת `npm run build` מאומת מתחת ל-500KB | `src/main.js` מאוחד \+ דוח Vite Bundle Analyzer (\<500KB) |
| **סוכן 11.2** | **העמקת קורסים `20440` (מודלים חישוביים) ו-`20582` (רשתות תקשורת)**: שדרוג חבילות ה-Starter הדקות שלהם מתוך אתרי ה-Pages הקיימים שלך ל-On-Demand Packs מלאים (דיאלוגי 5 דמויות, סימולציות `#ffffff`, שאלות `QuestionV10` ובחינות) | `pack_20440_full.json`, `pack_20582_full.json` |
| **סוכן 11.3** | **העמקת קורסי המתמטיקה `20109` (אלגברה לינארית 1\) ו-`20474` (אינפי 1\)**: בניית On-Demand Packs מלאים עם סימולציות אינטראקטיביות, הוכחות שלב-אחר-שלב ושאלות בחינה בפורמט `QuestionV10` | `pack_20109_full.json`, `pack_20474_full.json` |
| **סוכן 11.4** | **העמקת `20551`, `20940`, `20905`, `20906` \+ אימות מספר קורס `20940/20609`**: הרחבת 4 חבילות הקורסים הנותרות לרמת לימוד מלאה ויישור סופי של קטלוג הקורסים | `pack_20551_full.json`, `pack_20940_full.json`, `pack_20905_full.json`, `pack_20906_full.json` |
| **סוכן 11.5** | **בקרת איכות טרום-השקה (Pre-Flight Release Gate)**: בדיקת רגרסיה כוללת על הריפו החי לאחר חיווט סוכן 11.1 (Playwright על 5 רזולוציות, ניקוי סופי של כל אזכור `gemini-2.5-*` לפני 1.12.2026, בדיקת Lighthouse Mobile ואימות 0MB מודלים מקומיים) | `WAVE11_PREFLIGHT_GO_LIVE_REPORT.json` \+ תיקוני ליטוש |

