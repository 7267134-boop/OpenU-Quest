# OpenU Quest 20594 — פרויקט Android Studio מאוחד (`v14.1 FINAL VERIFIED`)

פרויקט Android Studio שלם, מאומת ומוכן לפתיחה, בנייה והרצה מיידית על מכשיר אנדרואיד או אמולטור (`Android Studio 2026.2.2`, `JBR OpenJDK 25.0.4.1`, `Gradle 9.1.0`, `AGP 8.13.0`, `compileSdk 36`, `targetSdk 36`, `minSdk 24`).

## מה כלול בגרסת `v14.1 FINAL VERIFIED`
- **מבנה מודולרי מהיר (60FPS, טעינת Tier 0 מידית + Lazy Tier 1):**
  - 4 קובצי Shell/Engine (`script_00.js`, `all_modules_v14.js` עם 27 מודולים, `boot_v14.js`, `styles_v14.css`) + `sw.js` + 18 מאגרי `.json.gz` מאומתי SHA-256.
  - **91 שלבי קורס מערכות הפעלה 20594** (61 תתי-פרקים, 61 סימולציות `#ffffff`, 10 משחקי סיום פרק `1.F–10.F`).
  - **304 מיקרו-אנימציות אינטראקטיביות ב-Canvas 2D** (ללא סרטוני MP4 כבדים — 0 קובצי `.mp4`, 0 תגיות `<video>`).
  - **40 קולות טבעיים של Gemini 3.8 Flash TTS** (מעיין, אביטל, יאיר, פרופ' יוסי, דינו) + **גשר Android Native Hebrew TTS (`OpenUNative`)** אופליין מלא.
  - **258 שאלות אמריקאיות מאומתות + 36 מועדי בחינות** (0 ספוילרים, 0 אפשרויות דמה).
  - **65 אתגרי גילוי אקטיבי** בתוך כל שיעור + **24 מעבדות קוד C / POSIX / xv6** + **ליגה ו-FSRS-6** + **מאמן בחינות AI אופציונלי**.
  - **220 רקעי עולמות (`bgAtlas`) + 369 פוזות דמויות (`castAtlas`)**.
- **תשתית Android Native משודרגת (`MainActivity.java`):**
  - `WebViewAssetLoader` + `ServiceWorkerControllerCompat` (הרצה מלאה מ-`https://appassets.androidplatform.net/` עם 0 שגיאות רשת).
  - **גשר `aapt2` אוטומטי ל-`.json.gz` (`serveGzippedJsonAsset` / `FastGzipOutputStream`)**: מטפל שקופה בעובדה ש-`aapt2` פותח קבצי `.gz` באריזת APK, כך שכל חבילת Modular PWA עתידית מהדרייב היא Drop-In ישיר לתוך `assets/public/`.
  - `EdgeToEdge` + הזרקת `WindowInsets` אוטומטית (`--android-inset-top` / `--android-inset-bottom`).
  - `Predictive Back` חכם (סוגר בורר פרקים, תפריט "עוד", מגירת הגדרות ומסכי שיעור לפני יציאה כפולה).
  - רטט הפטי (`VibrationEffect`), שיתוף גיבוי נייטיב (`shareText`), מסך פתיחה (`SplashScreen API`).
- **APK קל במיוחד (`12.60 MB`)** — קטן ב-55% מ-`v11.0` (`28.08 MB`).

## איך מריצים ב-Android Studio (30 שניות)
1. פתחו את **Android Studio 2026.2.2** → **File → Open** ובחרו את התיקייה:
   `01-Production-Final-Release\OpenU-Quest-Android-Studio`
   > **חשוב:** פתחו את תיקיית `OpenU-Quest-Android-Studio` עצמה (ולא את תיקיית האב `אפליקציה`).
2. המתינו מספר שניות ל-**Gradle Sync** (`local.properties` כבר מכוון ל-`C:\Users\72671\AppData\Local\Android\Sdk`).
3. בחרו את האמולטור המוכן (`Medium_Phone_API_36.1`) או מכשיר אנדרואיד ב-USB ולחצו **Run ▶**.

> **הערה טכנית (Google Drive Desktop):** קובץ `build.gradle` הראשי כבר מפנה אוטומטית את תיקיית ה-`build` הזמנית לנתיב מקומי שאינו מסונכרן לדרייב (`%LOCALAPPDATA%\OpenUQuest-Build`), כך ש-`Clean`, `Rebuild` ו-`Run ▶` עובדים חלק ללא נעילות קבצים.

## פקודות שימושיות מהטרמינל
```powershell
# בדיקת איכות ותקינות מלאה (22 בדיקות: JS, 18 bundles + SHA-256, תוכן, גשר אנדרואיד ו-APK)
node scripts\run_v14_1_qa_suite.mjs --check-apk

# בניית Debug APK (עם ה-JBR המובנה של Android Studio)
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
.\gradlew.bat assembleDebug --no-daemon
```
