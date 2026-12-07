# OpenU Quest 20594 — פרויקט Android Studio מאוחד (v11.0-UNIFIED)

פרויקט Android Studio שלם, מוכן לפתיחה, בנייה והרצה מיידית על מכשיר אנדרואיד או אמולטור (`Android Studio 2026.2.2`, `JBR JDK 25`, `Gradle 9.1.0`, `AGP 8.13.0`, `SDK 36`, `minSdk 24`).

## מה כלול בגרסה המאוחדת (v11.0-UNIFIED)
- **כל 91 שלבי קורס מערכות הפעלה 20594** (61 תתי-פרקים, 61 סימולציות `#ffffff`, 10 משחקי סיום פרק `G01–G10`).
- **40 קולות טבעיים (`1.0x`) מוטמעים מאולפן v10.5** + **גשר Android Native Hebrew TTS (`OpenUNative`)** המדבר עברית טבעית לכל משפט בשיעור גם 100% אופליין.
- **10 סרטוני מעיין הקינטיים ב-720p (`ch01`–`ch10`)** מוטמעים ב-`assets/public/videos/` ומוזרמים מקומית ב-HTTPS עם תמיכת `HTTP 206 Range` להרצה קדימה/אחורה ומסך מלא.
- **מודול ליטוש ואנימציות v10.3** (חלקיקי חגיגה, רצפי קומבו, XP צף).
- **חיווט מלא של כל רכיבי גל 10:**
  - **65 אתגרי גילוי אקטיבי** בתוך כל שיעור (`🔮 גילוי אקטיבי`).
  - **24 מעבדות קוד C / POSIX / xv6** עם גישה ישירה מה-Dock ומפרקים 2, 4, 10.
  - **258 שאלות מאומתות + 36 מועדי בחינות** (0 ספוילרים, 0 placeholder, 0 תגיות `<span` גלויות).
  - **דשבורד ליגה, מפת שליטה FSRS-6 ל-10 פרקים ודו-קרב Ghost Replay** + שיתוף גיבוי אנדרואיד.
  - **בוחן שאלות פתוחות ובעל-פה** (אופליין דטרמיניסטי + Cloud AI אופציונלי בלבד, 0 מודלים מקומיים כבדים).
- **תשתית Android Native מלאה (`MainActivity.java`):**
  - `WebViewAssetLoader` (הרצה מ-`https://appassets.androidplatform.net/` ללא מגבלות `file://` CORS).
  - `EdgeToEdge` + הזרקת `WindowInsets` אוטומטית (אפס חפיפה עם שורת המצב / מגרעת / פס ניווט).
  - טיפול חכם בכפתור חזור (`Predictive Back`) + לחיצה כפולה ליציאה.
  - רטט הפטי (`VibrationEffect`), מסך פתיחה (`SplashScreen API`), אייקון אדפטיבי מלא.

## איך מריצים ב-Android Studio (30 שניות)
1. פתחו את **Android Studio** -> **File -> Open** ובחרו את התיקייה:
   `01-Production-Final-Release/OpenU-Quest-Android-Studio`
2. המתינו מספר שניות ל-**Gradle Sync** (קובץ `local.properties` כבר מכוון ל-SDK המקומי).
3. בחרו אמולטור (למשל `Medium_Phone_API_36.1`) או טלפון מחובר ב-USB ולחצו **Run ▶**.

## פקודות שימושיות מהטרמינל
```powershell
# בנייה מחדש של האפליקציה המאוחדת (index.html + 10 סרטוני 720p)
python scripts\build_v11_unified.py

# בדיקת איכות אוטומטית מלאה (17 בדיקות)
node scripts\run_v11_qa_suite.mjs

# בניית APK להרצה
.\gradlew.bat assembleDebug
```
