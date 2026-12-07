# קורסמן (Courseman) — סטטוס ארכיטקטורה, חיבור Cloudflare R2/D1 ומוכנות ל-Google Play

**תאריך עדכון:** 2026-12-06  
**גרסת פלטפורמה:** `Courseman v1.0.0 Lean OTA Android` + `Cloudflare Backend v1.1 LIVE` + `Course 20594 v17.0.0`  
**מזהה חבילה (Package ID):** `app.courseman.learn` (ללא כל אזכור של האוניברסיטה הפתוחה / OpenU / דומיינים חיצוניים)

---

## 1. תשתית הענן החיה ב-Cloudflare (100% במגבלה החינמית — `$0`)

| רכיב | מזהה / כתובת | סטטוס | שימוש מול מכסה חינמית |
| :--- | :--- | :--- | :--- |
| **Worker API** | `https://courseman-api.7267134.workers.dev` | חי ומאומת (`/api/health` → `ok: true`) | Worker סטנדרטי (100,000 בקשות/יום חינם) |
| **D1 SQLite DB** | `courseman-db` (`d0ce5958-1db9-4b3a-b8dd-1c768f7da7f4`, אזור `WEUR`) | חי — 4 טבלאות, 6 אינדקסים, 4 קורסים | `0.08 MB` מתוך `5 GB` (`5M` קריאות/יום) |
| **R2 Bucket** | `courseman-content` | חי — 41 קבצי קורס `20594` + `course-manifest.json` | `48.06 MB` מתוך `10 GB` (`~0.48%`), `$0` Egress |
| **JWT Secret** | שמור בכספת Cloudflare (`wrangler secret`) | פעיל (256-bit אקראי, אינו שמור בקוד) | כלול בחינם |

### נקודות קצה מאומתות
- `GET /api/health` — תקינות שרת
- `GET /api/catalog` — קטלוג קורסים חי מ-D1 (`20594` זמין ב-`v17.0.0`, `20109`/`20407`/`20471` בקרוב)
- `GET /api/courses/20594/manifest` — מניפסט OTA חי מ-R2 (41 קבצים עם SHA-256)
- `GET /api/content/20594/<path>` — הזרמת חבילות `.json.gz`, JS, CSS, PNG מ-R2 ב-`$0` תעבורה
- `POST /api/auth/guest` | `/api/auth/register` | `/api/auth/login` — אימות PBKDF2 + JWT
- `GET` / `PUT /api/progress/:courseId` — סנכרון התקדמות ו-XP בין מכשירים
- `GET /api/leaderboard` — טבלת מובילים לפי קורס/כללי × שבועי/חודשי/כל הזמנים × XP/רצף/דיוק

---

## 2. ארכיטקטורת אפליקציית האנדרואיד הרזה (`app.courseman.learn`)

- **קובץ APK רזה בלבד (`6.79 MB` Debug, ~`2.5–3 MB` ב-Release AAB):** לא מכיל אף קורס בפנים — אפילו לא את מערכות הפעלה.
- **הורדת קורסים לפי בחירה (`OtaPackEngine.java`):**
  - הסטודנט בוחר קורס (למשל `מערכות הפעלה 20594`) ומוריד ליבה (`9.2 MB`, 31 קבצים) ישירות מ-R2 אל האחסון הפנימי של האפליקציה עם אימות `SHA-256` לכל קובץ.
  - חבילת השמע המלאה (`38.9 MB`, 10 קבצי `voiceCh01..10.json.gz`) ניתנת להורדה לאופליין או נטענת אוטומטית לפי דרישה ונשמרת במטמון המקומי.
  - **Delta OTA:** בעדכונים עתידיים או בהוספת קורסים חדשים (`20109`, `20407`, `20471`...), יורדים רק הקבצים שהשתנו — **ללא צורך בהעלאה מחדש לגוגל פליי**.
- **ניקוי זכויות יוצרים ומיתוג מלא:**
  - שם אפליקציה: **קורסמן** (`Courseman`), מזהה: `app.courseman.learn`.
  - לוגו חדש ונקי עם הכיתוב **"פלטפורמת למידה חכמה"** (הוסר לחלוטין הכיתוב הישן מהטבעת התחתונה).
  - 0 אזכורים ל"האוניברסיטה הפתוחה" / `il.ac.openu` / `OpenU Quest` בכל קבצי הפרויקט והממשק.
- **אימות חי על אמולטור Android 16 (`Medium_Phone_API_36.1`):**
  - 0 קריסות, 0 שגיאות JS בעלייה, הורדת 31/31 קבצי קורס `20594` אומתה על מערכת הקבצים של המכשיר, טעינת המפה ב-0.6 שניות, כפתור **🏠 קורסים** וניווט Back עובדים חלק, וקורסים מותקנים נשמרים גם אחרי עדכון APK.

---

## 3. מבנה תיקיית `01-Production-Final-Release` המעודכן (זהה מקומית וב-Google Drive)

1. `Courseman_v1_0_0_Lean_Debug.apk` — אפליקציית האנדרואיד הרזה המאומתת לבדיקה ישירה.
2. `Courseman_Android_Studio_v1.0.0_Lean_OTA.zip` — פרויקט Android Studio מלא ונקי (`app.courseman.learn`, Gradle 9.1 / SDK 36).
3. `Courseman_Platform_Cloudflare_v1.1_LIVE_CONNECTED.zip` — קוד השרת החי (`cloudflare-backend` מחובר ל-D1/R2) + `frontend` הנקי והמעודכן + מניפסט R2.
4. `Courseman_OpenU_OS20594_v17_0_Core_App_PWA.zip` — חבילת ליבת קורס `20594` (v17.0.0).
5. `v17-Studio-Voice-Shards-Ch01-Ch10/` — 10 חבילות שמע הסטודיו (ב-Drive + מועלות חיות ב-R2).
6. `PRODUCTION-MANIFEST.json` — מניפסט הייצור הקנוני המעודכן.

*(כל הגרסאות הקודמות — v14.1, v11.4, `Courseman_Platform_Cloudflare_v1.0.zip` וסרטוני העזר — הועברו בשלמותן ללא מחיקה אל `02-Archive-Previous-Versions-And-Sources/Archive-v14.1-and-Cloudflare-v1.0-Superseded-2026-12-06`.)*

---

## 4. תוכנית השלב הבא — העלאה ל-Google Play

1. הוספת נתיבי `/privacy` (מדיניות פרטיות) ו-`/delete-account` (מחיקת חשבון — דרישת חובה בגוגל פליי) ב-Worker ובאפליקציה.
2. יצירת Upload Keystore שמור וגיבוי מאובטח, ובניית `app-release.aab` חתום ומכווץ (~3 MB).
3. העלאה ל-Google Play Console (מסלול Closed Testing — 12 בודקים למשך 14 יום לחשבון פרטי) ושחרור מלא ל-Production.
