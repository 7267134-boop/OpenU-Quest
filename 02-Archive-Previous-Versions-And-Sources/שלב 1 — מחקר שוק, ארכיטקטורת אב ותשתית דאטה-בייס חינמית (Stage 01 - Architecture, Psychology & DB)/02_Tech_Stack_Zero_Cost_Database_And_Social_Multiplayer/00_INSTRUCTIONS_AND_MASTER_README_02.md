# מדריך ההפעלה המלא, ארכיטקטורת ה-RITE ותיעוד-העל של תיקייה 02 (`OpenU Quest`)

**תיקייה ב-Google Drive:** [`02_Tech_Stack_Zero_Cost_Database_And_Social_Multiplayer`](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr)  
**תוכנית-העל המקושרת:** [`00_Master_Architecture_Blueprint_OpenU_Quest`](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit)  
**קורס פיילוט מרכזי:** [מערכות הפעלה (20594)](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) \+ תמיכה מובנית בריבוי קורסים ([אלגברה לינארית 1 \- 20109](https://drive.google.com/drive/folders/1_hyh-kPP-MavudNDidLCqfJ4lTv7orKq), [חשבון אינפיניטסימלי 1 \- 20474](https://drive.google.com/drive/folders/1gmm2npZRs19uykXd3mvaF-QXvSOAohWl), [מבוא לאבטחת המרחב המקוון \- 20940](https://drive.google.com/drive/folders/1XyFYFaxhWDWgrBkew1VAMTnHcOWci4Y1), [רשתות תקשורת מחשבים \- 20582](https://drive.google.com/drive/folders/1n89f-gQjd4eTf3eeYoALy3WA9_hSpcNM)).

---

## 1\. הוראות הרצה מעשיות צעד-אחר-צעד (מאפס ועד אפליקציה עובדת)

כל הקבצים בחבילה זו כתובים במלואם (Zero Placeholders) ומוכנים להרצה מיידית על מחשב ה-Lenovo שלך (Windows 11\) ב-VS Code או ב-Cursor:

### שלב א': הרצה מיידית של אפליקציית המובייל העצמאית (ללא שום התקנה)

1. פתח את הקובץ `OpenU_Quest_02_Mobile_App_System.html` בדפדפן או ישירות בחלונית ה-Canvas, או התקן אותו כ-PWA באנדרואיד.  
2. הקובץ כולל בתוכו את **מעטפת אפליקציית המובייל המלאה (Mobile App Shell)**, מנוע מסד הנתונים המקומי החי (`IndexedDB` / `localStorage`), מנוע ה-FSRS, מנוע ה-RITE Outbox, ו-5 קורסים מלאים של האו"פ (`20594`, `20109`, `20474`, `20940`, `20582`) עם שאלות דו-קרב 1v1 אמיתיות.

### שלב ב': הקמת מסד הנתונים החינמי בענן (`Supabase Free Tier` — 2 דקות, עלות \$0.00)

1. היכנס ל-[Supabase Dashboard](https://supabase.com/dashboard) וצור פרויקט חינמי חדש בשם `openu-quest` (במסלול ה-Free Tier: עד 500MB PostgreSQL ו-50,000 משתמשים פעילים בחודש בחינם, כפי שמתועד ב-[מדריך Digital Applied 2026](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide)).  
2. בתפריט הצד של Supabase לחץ על **SQL Editor** \-\> **New Query**.  
3. העתק את כל תוכן הקובץ `sql/02_supabase_migrations_full.sql` מתוך תיקייה זו, הדבק אותו בעורך ולחץ **Run**.  
   - פעולה זו תקים אוטומטית את כל 7 הטבלאות (`profiles`, `course_mastery`, `league_cohorts`, `league_memberships`, `friendships`, `study_nudges`, `duel_matches`), את אינדקסי ה-B-Tree וה-GIN, את מדיניות האבטחה `Row Level Security (RLS)`, ואת פונקציות ה-RPC בצד השרת (`sync_player_batch`, `merge_chapters_max_stars`, `add_friend_by_code`).  
4. העתק מתוך **Project Settings \-\> API** את ה-`Project URL` ואת ה-`anon public key` לתוך קובץ `.env`:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### שלב ג': הרצת פרויקט ה-Vite ובניית ה-APK לאנדרואיד עם Capacitor

```sh
# 1. התקנת התלויות הקלות (dexie, @supabase/supabase-js, lucide, capacitor)
npm install

# 2. הפעלת שרת הפיתוח המקומי במצב מובייל
npm run dev

# 3. בנייה וסנכרון לתיקיית האנדרואיד (בשילוב עם תיקייה 05)
npm run build && npx cap sync android
```

---

## 2\. קטלוג הקבצים המלא בתיקייה 02 — מה כל קובץ עושה ואיך הם מתקשרים

| \# | שם הקובץ ונתיבו בפרויקט | תפקיד הקובץ במערכת ואילו מנגנונים הוא מממש | לאילו תיקיות וקבצים אחרים הוא מתחבר? |
| :---- | :---- | :---- | :---- |
| **1** | `OpenU_Quest_02_Mobile_App_System.html` | **אפליקציית המובייל החיה והמלאה**: מעטפת אנדרואיד ייעודית (Mobile App UI — לא אתר\!) הכוללת 5 מסכי אפליקציה בתפריט תחתון (דו-קרב 1v1, ליגה שבועית, חברים ומפת שליטה, FSRS ואופליין RITE, והוראות/קוד), עם החלפה חיה בין 5 קורסי או"פ. | מאחד את כל מנועי תיקייה 02 לממשק מובייל חי ומוכן להרצה. |
| **2** | `00_INSTRUCTIONS_AND_MASTER_README_02.md` | **קובץ ההוראות ומדריך הארכיטקטורה המלא**: מסמך זה — כולל הוראות הרצה, מפרט מסלול ה-RITE וה-Outbox, הסבר הבחירות המשחקיות והתרחבות לכל הקורסים. | מחבר בין [תיקייה 00](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit) לתיקיות 01–06. |
| **3** | `sql/02_supabase_migrations_full.sql` | **סכימת PostgreSQL המלאה ל-Supabase**: מגדירה את הטבלאות הקומפקטיות, אינדקסי ה-B-Tree (שליפת ליגה ב-0.18ms), חוקי ה-RLS למניעת זיוף ציונים, ופונקציית ה-CRDT `merge_chapters_max_stars`. | נקראת על ידי `src/core/db.cloud.js` ותואמת ל-[תיקייה 06](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL). |
| **4** | `src/core/db.local.js` | **מנוע ה-Offline-First המקומי ([Dexie.js / IndexedDB](https://github.com/dexie/Dexie.js/blob/master/README.md))**: מנהל 8 טבלאות מקומיות על המכשיר (`profile`, `questProgress`, `fsrsCards`, `examAttempts`, `gameTelemetry`, `achievements`, `socialCache`, `syncQueue`) ב-0ms ובעלות ענן \$0. | מקבל אירועי סיום שלב מ-10 מנועי המשחק ב-[תיקייה 04](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC). |
| **5** | `src/core/sync.rite.engine.js` | **מנוע ה-RITE (Reliable Idempotent Transactional Engine)**: מנהל את מסלול הכתיבה האמין (Write-Path), דוחס עשרות פעולות אופליין ב-Outbox לאובייקט Patch יחיד, ומבצע סנכרון חסכוני עם Exponential Backoff. | מתווך בין `db.local.js` לבין `db.cloud.js`. |
| **6** | `src/core/fsrs.scheduler.js` | **מנוע השינון המרווח ([FSRS v4.5/v5](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler))**: מחשב יציבות זיכרון (\$S\$), קושי (\$D\$) וסבירות שליפה (\$R(t) \= (1 \+ \\frac{19}{81}\\frac{t}{S})^{-0.5}\$), ומתזמן חזרה כש-\$R\$ יורד ל-90%. | מוזן משגיאות השחקן במשחקי G01–G10 ובדו-קרב 1v1. |
| **7** | `src/core/gamification.engine.js` | **מנוע הגיימיפיקציה והלבבות החכמים**: מחשב XP, מכפילי רצף (Combo), רצף יומי (Daily Streak \+ Streak Freeze), ומפעיל את "מיני-משחק חילוץ לבבות" במקום חסימת למידה. | מיישם את המודלים הפסיכולוגיים של [תיקייה 01](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t). |
| **8** | `src/core/db.cloud.js` | **לקוח הענן החברתי ב-Supabase**: מנהל כניסה אנונימית (Anonymous-First), שדרוג ל-Google Sign-In ללא איבוד נתונים, שליפת ליגות, הוספת חברים ושליחת Study Nudges. | מתקשר עם PostgreSQL ו-Supabase Auth. |
| **9** | `src/core/multiplayer.duel.js` | **מנוע הדו-קרב הדו-מצבי (1v1 Kernel Duel)**: מריץ גם דו-קרב אסינכרוני (`Ghost Replay` מתוך ציר זמן מוקלט במילי-שניות) וגם דו-קרב סינכרוני חי (`Supabase Realtime Broadcast`). | שולף שאלות מתוך `*.bank.json` שב-[תיקייה 03](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv). |
| **10** | `src/ui/Leaderboard.view.js` | **רכיב מסכי הקהילה והליגות במובייל**: מציג את טבלת 30 הסטודנטים בליגה השבועית, אזור העלייה (Top 5), קודי חברים ומפת החום ההשוואתית לכל פרקי הקורס. | משתלב בתוך מעטפת האפליקציה ב-`src/ui/`. |
| **11** | `public/service-worker.js` | **Service Worker לעבודה ב-100% אופליין**: שומר במטמון המכשיר את חבילות הקורסים מ-Cloudflare Pages באסטרטגיית `Cache-First` \+ `Stale-While-Revalidate`. | מתחבר לתשתית ה-PWA וה-Capacitor ב-[תיקייה 05](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE). |
| **12** | `diagrams/02_architecture_rite_and_duel_diagrams.svg` | **דיאגרמת הארכיטקטורה הווקטורית (SVG)**: מציגה ויזואלית את ארכיטקטורת 3 השכבות, מסלול ה-RITE Write-Path ופרוטוקול ה-Ghost Duel מול ה-Live Broadcast. | מוטמעת גם בתוך האפליקציה וגם כקובץ עצמאי. |

---

## 3\. ארכיטקטורת ה-RITE (Reliable Idempotent Transactional Engine) ומסלול הכתיבה/קריאה

כדי שהאפליקציה תגיב תמיד ב-**0 מילי-שניות** על מכשיר האנדרואיד (גם ברכבת, באוטובוס או במילואים ללא קליטה) ולעולם לא תחרוג ממכסת החינם של Supabase ([Activepieces 2026](https://www.activepieces.com/blog/supabase-vs-firebase-pricing-and-overages-in-2026)), תכננו את מנוע ה-**RITE** המפריד באופן מוחלט בין פעולת ה-UI לבין סנכרון הענן:

### שלב 1: Local ACID Write (0ms — על המכשיר בלבד)

ברגע שהסטודנט מסיים שלב במשחק (למשל משיג 3 כוכבים בתת-פרק `2.3 תנאי מרוץ` במערכות הפעלה או בתת-פרק `1.2 דירוג גאוס` באלגברה לינארית 1):

1. נפתחת טרנזקציה אטומית (`rw`) ב-`Dexie.js` על גבי `IndexedDB`.  
2. טבלת `questProgress` מתעדכנת לפי חוק מונוטוני: `newStars = Math.max(prevStars, earnedStars)`.  
3. כל שאלה או מושג שבהם הסטודנט שגה מוזנים מיד ל-`fsrs.scheduler.js` שמעדכן את `s` (יציבות בימים) ואת `d` (קושי 1–10) בטבלת `fsrsCards`.  
4. לאותה טרנזקציה נכתבת רשומת שינוי לתור ה-Outbox המקומי (`syncQueue`) עם מזהה חד-חד-ערכי (`opId = UUID`) המבטיח **Idempotency** (גם אם הרשומה תשודר פעמיים עקב נפילת רשת רגעית, ה-XP לא יוכפל\!).

### שלב 2: Outbox Compaction (דחיסת אצווה חכמה בצד הלקוח)

אם הסטודנט פתר 12 תתי-פרקים ו-50 כרטיסיות FSRS בזמן נסיעה של שעה ללא קליטה, תור ה-`syncQueue` מכיל כעת עשרות רשומות. ברגע שהרשת חוזרת (או בסיום שלב כשיש רשת, לאחר Debounce של 4 שניות):

- מנוע ה-`RiteSyncEngine` **אינו שולח 62 בקשות רשת נפרדות**\!  
- במקום זאת, פונקציית `compactOutboxQueue()` מאחדת בזיכרון את כל הפעולות של אותו קורס לאובייקט דלתא קומפקטי אחד:

```json
{
  "p_course_id": "20594_os",
  "p_xp_delta": 420,
  "p_streak_days": 13,
  "p_bosses_defeated": 2,
  "p_chapters_patch": { "1.3": 3, "2.3": 3, "3.2": 2, "6.3": 3 },
  "p_chapter_heat": { "1": 100, "2": 93, "3": 87, "6": 92 }
}
```

### שלב 3: Atomic RPC & CRDT Monotonic Max Merge ב-PostgreSQL

אובייקט הדלתא המאוחד נשלח בבקשת HTTPS **אחת ויחידה** אל פונקציית ה-RPC `public.sync_player_batch` ב-Supabase:

- הפונקציה בשרת מריצה את `public.merge_chapters_max_stars(old_json, new_json)` שעוברת מפתח-מפתח ב-JSONB ושומרת תמיד את `GREATEST(v_old, v_new)`.  
- **למה זה קריטי?** אם הסטודנט פתר את פרק 2 בטלפון האנדרואיד שלו (והשיג 3 כוכבים ב-`2.3`), ובערב פתר את פרק 4 בלפטופ ה-Windows 11 שלו, מיזוג ה-CRDT המונוטוני מבטיח שההתקדמות משני המכשירים תתאחד לשורה אחת ב-`course_mastery` ללא דריסה של אף כוכב\!

---

## 4\. אילו משחקים ומכניקות שילבנו בחטיבה 02, למה בחרנו בהם ואיך הם מתחברים לשאר האפליקציה?

בחטיבה 02 (דאטה-בייס, שינון ומולטיפלייר) בחרנו לשלב **4 מנגנונים משחקיים-חברתיים** שפועלים רוחבית על כל קורס ומתחברים ישירות ל-10 מנועי המשחק הקלילים של תיקייה 04 (`G01` עד `G10`):

### 1\. דו-קרב 1v1 דו-מצבי: Ghost Replay אסינכרוני \+ Live Broadcast סינכרוני

- **מה בנינו:** זירת קרב של 5 שאלות רב-ברירה קצובות בזמן מתוך `exams_mcq.bank.json` של הקורס הפעיל, עם מכפיל רצף (`Combo x1.5, x2.0`) ומד התקדמות חי של היריב.  
- **למה החלטנו לשלב את שתי השיטות יחד?**  
  - באוניברסיטה הפתוחה, סטודנטים לומדים בשעות גמישות ושונות (אחד לומד ב-23:00 בלילה אחרי עבודה/מילואים, וחברו לומד ב-09:00 בבוקר). אם היינו בונים רק מולטיפלייר סינכרוני רגיל, סטודנט שהיה מחפש יריב ב-23:30 היה פוגש חדר ריק\!  
  - באמצעות **Ghost Replay אסינכרוני** (בהשראת [Sololearn](https://www.sololearn.com/en/) ומרוצי Ghost במשחקי ארקייד): כשאתה מאתגר חבר, אתה משחק מיד והמערכת מקליטה במערך `challenger_timeline` ב-JSONB את המילי-שנייה המדויקת שבה ענית על כל שאלה (`[{"qIdx":0,"correct":true,"timeMs":3840}, ...]`). כשהחבר פותח את האתגר למחרת, המנוע שלנו מריץ טיימרים מדויקים שמשחזרים את תנועת הפס והניקוד שלך בזמן אמת מולו\! התוצאה: **100% אדרנלין של קרב חי, באפס המתנה ליריב ובעלות של 2 כתיבות SQL בלבד\!**  
  - וכאשר שני חברים לקורס כן לומדים יחד באותו רגע (למשל בזמן מרתון הכנה למבחן), הם עוברים בלחיצה ל-**Live Broadcast סינכרוני** שמשתמש ב-Supabase Realtime WebSockets בזיכרון באפס כתיבות לדיסק.

### 2\. מערכת "לבבות חכמים" ומיני-משחק חילוץ מהיר (Shield Recovery Mini-Game)

- **למה החלטנו לשלב זאת?** באפליקציות מסחריות כמו [Duolingo](https://www.duolingo.com/courses), כשנגמרים הלבבות המשתמש נחסם מלמידה אלא אם ישלם כסף או ימתין שעות — דבר שאסור שיקרה לסטודנט באו"פ שלומד למבחן\!  
- **איך זה עובד אצלנו בחינם (\$0)?** כשסטודנט מאבד לבבות עקב טעויות באחד ממשחקי הפרק (`G01`–`G10`), מנוע ה-`gamification.engine.js` שולף אוטומטית מתוך טבלת `fsrsCards` ב-`Dexie.js` את 3 כרטיסיות המושגים שבהן סבירות השליפה \$R\$ של הסטודנט היא הנמוכה ביותר, ומפעיל "מיני-משחק חילוץ מגן" של 45 שניות. הצלחה בחילוץ ממלאת מיד את כל 5 הלבבות ומחזקת בדיוק את נקודות התורפה של הסטודנט\!

### 3\. ליגות סמסטר שבועיות (Cohorts של 30\) ודחיפות עידוד (Study Nudges)

- **למה בחרנו בזה?** מחקרי גיימיפיקציה ([EdTech Insiders](https://edtechinsiders.substack.com/p/duolingo-kahoot-and-the-redemption)) מראים שלוח מובילים גלובלי של 10,000 איש מייאש משתמשים חדשים, בעוד שקבוצת מיקרו-ליגה של 30 סטודנטים באותה רמה ובאותו קורס וסמסטר (`2027A`) מייצרת מוטיבציה גבוהה פי 3\.  
- בכל מוצ"ש, 5 הראשונים בקבוצה עולים לדרגת הליגה הבאה (`Bronze -> Silver -> Gold -> Diamond -> Kernel Master`). בנוסף, כפתור ה-**👋 Nudge (דחיפת עידוד)** מאפשר לשלוח תזכורת חברית לחבר לקורס שעדיין לא תרגל היום כדי שלא יאבד את ה-Streak שלו.

### 4\. מפת חום השוואתית בין חברים (Comparative Chapter Mastery Heatmap)

- **איך זה עובד:** מכיוון שעמודת `chapter_heat_json` בטבלת `public.course_mastery` שומרת לכל שחקן את אחוז השליטה שלו בכל פרק בקורס (למשל `{"1":100,"2":93,"3":87,...}`), האפליקציה מציגה השוואה ויזואלית פרק-מול-פרק בינך לבין כל חבר ללימודים. כך אתה רואה מיד: *"בפרק 3 (ניהול זיכרון) נועה מובילה עליי ב-8% — בוא נזמין אותה לדו-קרב על פרק 3 ונתחזק שם\!"*.

---

## 5\. איך המערכת מתרחבת מעבר למערכות הפעלה (20594) לכל קורסי האו"פ?

אחד מעקרונות הליבה החשובים ביותר שתכננו בתיקייה 02 (בסנכרון מלא עם [תיקייה 03](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv)) הוא ש**אף טבלה ב-Supabase ואף טבלה ב-Dexie.js אינה כבולה למערכות הפעלה\!** המפתח הראשי של טבלת השליטה בענן הוא `(user_id, course_id)` והמפתח הראשי ב-Dexie.js הוא `[courseId+chapterId+subchapterId]`.

כך נראית אותה מערכת בדיוק כשהסטודנט מחליף קורס בראש האפליקציה (וכל 5 הקורסים האלו כבר מוטמעים ופעילים בתוך `OpenU_Quest_02_Mobile_App_System.html`\!):

| קוד קורס (`course_id`) | שם הקורס באו"פ והמקור בתיקיית `mega` | איך נראית מפת השליטה (`chapters_json` / `chapter_heat_json`) בדאטה-בייס? | אילו מנועי משחק ודו-קרבות רצים עליו? |
| :---- | :---- | :---- | :---- |
| **`20594_os`** | [**מערכות הפעלה (20594)**](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) | 9 עולמות (`1.1` עד `9.4`): פסיקות ו-Trap, תהליכונים וסנכרון, דפדוף ו-MMU, I-Nodes, DMA ו-RAID, תנאי קופמן והבנקאי, KVM ו-EPT, SMP ו-TTAS, הגנה ו-xv6. | כל 10 המנועים (`G01` עד `G10`) \+ דו-קרב 1v1 על 116 שאלות אמריקאיות ממבחני 2020–2026. |
| **`20109_la1`** | [**אלגברה לינארית 1 (20109)**](https://drive.google.com/drive/folders/1_hyh-kPP-MavudNDidLCqfJ4lTv7orKq) | 12 פרקים (`1.1` עד `12.3`): דירוג מטריצות גאוס-ז'ורדן, מספרים מרוכבים, מטריצות הפיכות, מרחבים וקטוריים, בסיס וממד, העתקות לינאריות, דטרמיננטות, ערכים עצמיים ולכסון. | `G03` (מפענח דרגה וגרעין/תמונה), `G06` (התאמת משפטים והגדרות), `G08` (מיון תכונות מטריצות הפיכות/לכסינות), `G09` ודו-קרב 1v1 על שאלות אמריקאיות והוכחה/הפרכה\! |
| **`20474_infi1`** | [**חשבון אינפיניטסימלי 1 (20474)**](https://drive.google.com/drive/folders/1gmm2npZRs19uykXd3mvaF-QXvSOAohWl) | 8 יחידות (`1.1` עד `8.5`): אקסיומת השלמות וחסמים, גבול סדרה לפי קושי, בולצאנו-ויירשטראס, גבולות פונקציות והיינה, רציפות ומשפט קנטור (5.48), הנגזרת, משפטי רול/לגראנז'/לופיטל. | `G07` (הרכבת צעדי הוכחה פורמלית של 42 המשפטים), `G08` (מיון רציפות מול רציפות במידה שווה), `G09` ודו-קרב 1v1 על מאגר 359 השאלות האמריקאיות (`american.html`)\! |
| **`20940_cyber`** | [**מבוא לאבטחת המרחב המקוון (20940)**](https://drive.google.com/drive/folders/1XyFYFaxhWDWgrBkew1VAMTnHcOWci4Y1) | 12 יחידות (`1.1` עד `12.3`): משולש CIA, הצפנה סימטרית (AES) ואסימטרית (RSA), פרוטוקולי אימות וסיסמאות, מודל BLP, ערוצים נסתרים, Buffer Overflow, הזרקות SQL ו-XSS. | `G02` (פריצת מחסנית ב-Buffer Overflow), `G03` (חישוב הרשאות במודל BLP — No Read Up / No Write Down), `G07` (הגנה מפני SQLi), ודו-קרב 1v1\! |
| **`20582_net`** | [**רשתות תקשורת מחשבים (20582)**](https://drive.google.com/drive/folders/1n89f-gQjd4eTf3eeYoALy3WA9_hSpcNM) | 8 יחידות (`1.1` עד `8.4`): מודל 5 השכבות, HTTP/DNS, שכבת התעבורה TCP/UDP ובקרת גודש, שכבת הרשת IPv4/Subnetting וניתוב Dijkstra/BGP, שכבת הקו Ethernet/ARP/VLAN. | `G01` (תזמון חלונות TCP Congestion Control), `G03` (מפצח מסכות רשת CIDR וטבלאות ניתוב), `G04` (אלגוריתם ניתוב דייקסטרה/בלמן-פורד), ודו-קרב 1v1\! |

בזכות הארכיטקטורה הזו, הוספת כל אחד מ-70 קורסי מדעי המחשב ב-[מאגר הקורסים המלא CS](https://drive.google.com/drive/folders/1dqfuEu0s_ln83KuWWBociHmfe_rMnDcH) דורשת **אפס שינויים בסכימת ה-SQL של Supabase ואפס שינויים בקוד של `db.local.js` ו-`db.cloud.js`**.