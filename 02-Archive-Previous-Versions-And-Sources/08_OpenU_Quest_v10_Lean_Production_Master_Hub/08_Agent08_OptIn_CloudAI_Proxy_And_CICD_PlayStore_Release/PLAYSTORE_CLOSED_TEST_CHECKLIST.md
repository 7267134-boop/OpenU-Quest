# מדריך השקה וצ'קליסט Closed Testing ב-Google Play — OpenU Quest v10 (`il.ac.openu.quest`)

> **מטרה:** עמידה מלאה בדרישות Google Play Console לחשבונות מפתח אישיים (לפחות **12–20 בודקים רשומים ב-Closed Testing במשך 14 ימים רצופים**), עם גיוס ממוקד של **20 סטודנטים בקורס 20594 (מערכות הפעלה — האוניברסיטה הפתוחה)** ואפס הפתעות בדחיית אפליקציה.

---

## 1. תצורת Capacitor 6 ו-Android Studio לפני הפקת ה-AAB
1. **מזהה חבילה (`applicationId`)**: `il.ac.openu.quest` (קבוע ב-`capacitor.config.json` וב-`android/app/build.gradle`).
2. **גרסאות SDK מחייבות לשנת 2026**:
   - `compileSdk = 35` / `targetSdk = 35` (Android 15 — חובה לעדכונים ולהגשות חדשות ב-Google Play).
   - `minSdk = 24` (Android 7.0+ — כיסוי של מעל 97% ממכשירי האנדרואיד).
   - `versionCode`: מספר שלם עולה בכל העלאה (למשל `10001`, `10002`).
   - `versionName`: `"10.0.0"`.
3. **חתימה דיגיטלית (`Play App Signing`)**:
   - הפעל **Play App Signing** ב-Google Play Console (Google מנהלת את מפתח ההפצה, ואתה שומר את ה-Upload Key בלבד).
   - הפק Upload Keystore מקומי פעם אחת:
     ```bash
     keytool -genkey -v -keystore openu-quest-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias openu_quest_upload
     ```
   - המר ל-Base64 והזן ב-GitHub Repository Secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) — **לעולם אל תבצע commit לקובץ `.jks`!**
4. **הרשאות מינימליות (`AndroidManifest.xml`)**:
   - `INTERNET` ו-`ACCESS_NETWORK_STATE` (עבור סנכרון אופציונלי ו-Cloud AI Opt-In).
   - `RECORD_AUDIO` — **אופציונלית בלבד** (עם `android:required="false"` ב-`uses-feature` למיקרופון!) ומתבקשת בזמן ריצה רק אם המשתמש לוחץ על פיילוט הבחינה בעל-פה עם פרופ' יוסי.
   - `VIBRATE` (עבור משוב Haptics עדין בלחיצת כפתורים).

---

## 2. טופס בטיחות נתונים (Data Safety) ומדיניות פרטיות (Privacy Policy)
כדי לעבור את הביקורת האוטומטית של Google Play ללא עיכובים, הצהר במדויק על ארכיטקטורת גל 10:
- **ללא מודלי AI מקומיים וללא איסוף מידע מזהה (0 PII)**:
  - האפליקציה פועלת **100% אופליין** כברירת מחדל (`IndexedDB` מקומי).
  - שירותי Cloud AI (`gemini-decision-1` לבדיקת תשובות פתוחות, `gemini-3.8-live` לבחינה בעל-פה) הם **Opt-In מפורש בלבד** ועוברים דרך שרת פרוקסי (`cloudflare_worker_ai_proxy.js`) שמנקה אוטומטית כתובות מייל, מספרי טלפון ותעודות זהות (`scrubPii`) לפני שליחה.
  - מפתח BYOK (אם הוזן ע"י המשתמש) נשמר ב-`sessionStorage` בלבד ואינו נשמר בשרת ואינו נרשם בלוגים.
- **קישור למדיניות פרטיות**: פרסם דף סטטי `https://openu-quest.pages.dev/privacy.html` עם הסבר קצר בעברית ובאנגלית על שמירה מקומית, סנכרון ליגה אופציונלי, ומחיקת נתונים בלחיצת כפתור.

---

## 3. סודות GitHub Actions (`Repository Secrets`) שיש להגדיר לפני הרצת `release_pages_and_playstore.yml`
| שם הסוד ב-GitHub | ייעוד |
| :--- | :--- |
| `CLOUDFLARE_API_TOKEN` | פריסת Worker Proxy + Cloudflare Pages |
| `CLOUDFLARE_ACCOUNT_ID` | מזהה חשבון Cloudflare |
| `ANDROID_KEYSTORE_BASE64` | קובץ `openu-quest-upload.jks` מקודד ב-Base64 |
| `ANDROID_KEYSTORE_PASSWORD` | סיסמת ה-Keystore |
| `ANDROID_KEY_ALIAS` | כינוי המפתח (`openu_quest_upload`) |
| `ANDROID_KEY_PASSWORD` | סיסמת המפתח |
| `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` | JSON של Service Account עם הרשאת `Release Manager` ב-Play Console |

*(בנוסף, ב-Cloudflare Workers יש להגדיר פעם אחת בלבד: `npx wrangler secret put GEMINI_API_KEY`.)*

---

## 4. פרוטוקול Closed Testing ל-20 סטודנטים בקורס 20594 (14 ימים רצופים)
1. **גיוס 20 בודקים** (מומלץ 22–25 סטודנטים כדי שגם אם 3 ינטשו עדיין תישאר מעל הרף של Google Play!):
   - פתח קבוצת Google Group ייעודית (למשל `openu-quest-20594-testers@googlegroups.com`) או רשימת 20+ כתובות Gmail ב-Play Console תחת **Testing → Closed testing → Alpha**.
   - שלח לסטודנטים את קישור ה-Opt-In הרשמי של Google Play ובקש מכולם להתקין את הגרסה ביום 1 ולפתוח אותה לפחות 3 פעמים בשבוע במשך 14 ימים.
2. **תסריט בדיקה שבועי ל-20 הסטודנטים**:
   - **ימים 1–3 (עלייה וניווט):** בדיקת זמן עלייה (`< 1.2s`), מפת הטיפוס מלמטה-למעלה (`1.1` → `10.F`), וזרם השיחה המצטבר של אביטל, יאיר ומעיין.
   - **ימים 4–7 (שאלות, קוד וסימולציות):** פתרון 20 שאלות MCQ בפרקים 1–4, בדיקת אתגר Tap-to-Code (`fork`/`pipe`), ושמע Opus 16kbps + Ducking.
   - **ימים 8–11 (משחקים, אופליין וליגה):** הפעלת מצב טיסה מלא, משחק ב-`G01` ו-`G06`, שמירת XP והתקדמות, וסנכרון בחזרה לרשת.
   - **ימים 12–14 (פיילוט Opt-In Cloud AI):** בדיקת תשובה פתוחה אחת במועד בחינה + ניסיון אחד בבחינה בעל-פה עם פרופ' יוסי (3 דקות), ומילוי טופס משוב קצר (5 שאלות).
3. **מעקב יומי ב-Play Console (Android Vitals)**:
   - יעד קשיח לפני הגשה ל-Production: **Crash-Free Sessions >= 99.5%**, **ANR Rate < 0.4%**, `0` תקלות חוסמות ב-WebView.
4. **הגשה ל-Production**:
   - ביום ה-15 (לאחר שהמונה ב-Play Console מסומן ירוק), העלה גרסת Release מעודכנת המטמיעה את משוב הסטודנטים, ענה על שאלון ה-Production Access ב-Play Console (פרט את תוצאות הבדיקה של 20 הסטודנטים ב-20594), ולחץ **Apply for production**!
