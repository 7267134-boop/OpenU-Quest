# OpenU Quest — מדריך הרצה ראשי, ארכיטקטורת מערכת, שלבי RITE וצינור בניית האפליקציה לאנדרואיד (תיקייה 05\)

**פרויקט:** OpenU Quest — אפליקציית המובייל הלימודית והמשחקית לסטודנטים באוניברסיטה הפתוחה  
**מפתח ראשי וארכיטקט מערכת:** יאיר קורצמן (Yair Kurtzman — `7267134-boop`)  
**מזהה חבילת אנדרואיד (Application ID):** `il.ac.openu.quest`  
**תיקיית יעד ב-Google Drive:** [05\_Android\_Build\_Pipeline\_And\_Google\_Play\_Publishing](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE) תחת [OpenU Quest — תיקיית-העל של הארכיטקטורה](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0)

---

## 1\. חזון המערכת: אפליקציית מובייל טהורה (Pure Mobile App) מרובת-קורסים

**OpenU Quest** אינה "אתר אינטרנט מותאם לנייד" אלא **אפליקציית מובייל ייעודית וטהורה (Pure Native-Feel Android Application)**, הפועלת במסך מלא (`display: standalone` / `fullscreen`), עם ניווט תחתון קבוע (Bottom Navigation Bar), סרגל מצב עליון (HUD Status Bar) המציג לבבות אנרגיה, רצף למידה (Streak), נקודות XP ובורר קורסים מהיר, משוב רטט פיזי (Haptic Feedback), שמירת מסך פעיל בזמן מבחן (`WakeLock`), ועבודה מלאה ללא אינטרנט (`100% Offline-First`).

המערכת תוכננה מהיסוד כך ש**המנוע הגרעיני (App Shell & Game Engines) מופרד לחלוטין מתוכן הקורסים (Course Data Plug-ins)**. קורס הפיילוט המלא הראשון הוא **20594 — מערכות הפעלה** (המבוסס על [תיקיית הסיכום של קורס 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH)), אך הארכיטקטורה תומכת באופן מובנה ומיידי בטעינת כל קורסי מדעי המחשב והמתמטיקה מתיקיית [mega ב-Google Drive](https://drive.google.com/drive/folders/11TaA1L90p5Costdq1iybDxpL-5IsVbYa):

1. **20594 — מערכות הפעלה (`20594_os`):** 9 עולמות (פרקים 1–9), 200 כרטיסיות FSRS, 116 שאלות אמריקאיות ומבחני עבר ([ארכיון מבחנים 20594](https://drive.google.com/file/d/1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma/view?usp=drivesdk)).  
2. **20109 — אלגברה לינארית 1 (`20109_linear_algebra_1`):** מבוסס על [תיקיית 20109 אלגברה לינארית 1](https://drive.google.com/drive/folders/1_hyh-kPP-MavudNDidLCqfJ4lTv7orKq) ו-[קובץ הסיכום המלא](https://drive.google.com/file/d/1JMkj86nZZd3fnuqOS1SsyEEM3T0lcqKq/view?usp=drivesdk) — דירוג מטריצות גאוס-ז'ורדן, מרחבים וקטוריים, העתקות לינאריות ודטרמיננטות.  
3. **20474 — חשבון אינפיניטסימלי 1 (`20474_infi_1`):** מבוסס על [תיקיית 20474 אינפי 1](https://drive.google.com/drive/folders/1gmm2npZRs19uykXd3mvaF-QXvSOAohWl) ו-[סיכום אינפי 1](https://drive.google.com/file/d/19w1BVN6TVdbhPVu_9GdVWmL3oQ--i_lZ/view?usp=drivesdk) — הגדרת הגבול \$\\varepsilon-\\delta\$, סדרות, רציפות במידה שווה (משפט קנטור 5.48), נגזרות ומשפטי רול/לגראנז'.  
4. **20582 — רשתות תקשורת מחשבים (`20582_networks`):** מבוסס על [תיקיית 20582 רשתות תקשורת](https://drive.google.com/drive/folders/1n89f-gQjd4eTf3eeYoALy3WA9_hSpcNM) — מודל 5 השכבות, TCP Congestion Control, ניתוב BGP/OSPF וטבלאות Forwarding.  
5. **20940 — מבוא לאבטחת המרחב המקוון (`20940_cyber`):** מבוסס על [תיקיית 20940 סייבר](https://drive.google.com/drive/folders/1XyFYFaxhWDWgrBkew1VAMTnHcOWci4Y1) — הצפנה סימטרית/א-סימטרית, TLS Handshake, הזרקות SQL/XSS וניתוח חולשות Kernel.  
6. **20906 — תכנות מונחה עצמים (`20906_oop`):** מבוסס על [תיקיית 20906 תכנות מונחה עצמים](https://drive.google.com/drive/folders/1nq4OggqioIdbpb9VAd1ZO-jstowkqRCK) — ירושה, פולימורפיזם, טבלאות `vtable` ותבניות עיצוב (Design Patterns).

---

## 2\. דיאגרמת הארכיטקטורה המלאה (End-to-End System & Build Pipeline Diagram)

```
====================================================================================================
                  OPENU QUEST — END-TO-END MOBILE APP & ANDROID BUILD ARCHITECTURE
====================================================================================================

 [מקורות התוכן ב-Google Drive]
 ├── 20594 מערכות הפעלה (chapter_1..9.html, american_question.html, exams_archive.html)
 ├── 20109 אלגברה לינארית 1 | 20474 אינפי 1 | 20582 רשתות תקשורת | 20940 סייבר | 20906 OOP
         │
         ▼ (שלב 1: חילוץ, ולידציה ואריזת קורסים - תיקיות 06 + 05)
 ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
 │  tools/html_to_quest_packager.py  +  tools/05_16_multi_course_apk_packager.py                  │
 │  • מחלץ מושגים, נוסחאות KaTeX, שאלות אמריקאיות ושלבי סימולציה מתוך קובצי ה-HTML                │
 │  • בונה: course.manifest.json, flashcards.deck.json, exams_mcq.bank.json, quests/*.quest.json  │
 │  • מאמת תקינות סכימה ומעתיק ל-public/courses/<course_id>/ לאריזה אופליין בתוך ה-APK           │
 └────────────────────────────────────────────────────────────────────────────────────────────────┘
         │
         ▼ (שלב 2: ליבת האפליקציה - Pure Mobile App Shell & 10 Game Engines - תיקיות 01–04)
 ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
 │  PURE ANDROID MOBILE APP SHELL (RTL, Dark OLED #0B1020, Bottom Nav, Native Touch Gestures)     │
 │  ┌──────────────┐ ┌──────────────┐ ┌──────────────────┐ ┌────────────────┐ ┌────────────────┐  │
 │  │ 1. מפת מסע   │ │ 2. כרטיסיות  │ │ 3. זירת משחקים   │ │ 4. שינון ומבחן │ │ 5. דו-קרב ובנייה│  │
 │  │ (Duolingo    │ │ 3 מצבי עומק  │ │ 10 מנועי G01-G10 │ │ אלגוריתם FSRS  │ │ 1v1 Kernel Duel│  │
 │  │  Skill Tree) │ │ קליק/מעמיק/קוד│ │ (OS/Math/Net)    │ │ + 116 שאלות    │ │ + APK Studio   │  │
 │  └──────────────┘ └──────────────┘ └──────────────────┘ └────────────────┘ └────────────────┘  │
 │                                                                                                │
 │  [שכבת אחסון תלת-שכבתית (3-Tier Offline-First Data Architecture)]                             │
 │  • Tier 1: Static JSON Course Bundles + Service Worker Cache (05_05_service-worker.js)         │
 │  • Tier 2: IndexedDB / Dexie.js Local Store (user_progress, fsrs_cards, sync_outbox_queue)     │
 │  • Tier 3: Supabase Free Tier Cloud Sync + Ghost Snapshot 1v1 Matchmaking                     │
 └────────────────────────────────────────────────────────────────────────────────────────────────┘
         │
         ▼ (שלב 3: הידור, גישור Native וצינור בניית אנדרואיד - תיקייה 05)
 ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
 │  VITE BUNDLER (05_14_vite.config.js)  ──►  dist/ (Minified Assets + Offline Course Bundles)    │
 │         │                                                                                      │
 │         ├──────────────────────────────┬────────────────────────────────────────┐              │
 │         ▼ (מסלול A: Capacitor Native)  ▼ (מסלול B: Bubblewrap TWA)              ▼ (מסלול C: PWA)│
 │  ┌─────────────────────────────┐ ┌──────────────────────────────┐ ┌──────────────────────────┐ │
 │  │ Capacitor 6 Android Project │ │ Trusted Web Activity (TWA)   │ │ Cloudflare Pages Direct  │ │
 │  │ • 05_03_capacitor.config    │ │ • 05_06_twa-manifest.json    │ │ • 05_04_manifest.json    │ │
 │  │ • 05_08_native_bridge.js    │ │ • 05_07_assetlinks.json      │ │ • 05_05_service-worker   │ │
 │  │ • 05_11_build.gradle        │ │   (SHA-256 Domain Verify)    │ │ • Direct "Add to Home"   │ │
 │  │ • 05_15_MainActivity.java   │ │ • Bubblewrap CLI Build       │ │   Zero-Install Cost      │ │
 │  └─────────────────────────────┘ └──────────────────────────────┘ └──────────────────────────┘ │
 │         │                                      │                                               │
 │         └──────────────────┬───────────────────┘                                               │
 │                            ▼ (שלב 4: חתימה קריפטוגרפית ו-CI/CD אוטומטי)                       │
 │  ┌──────────────────────────────────────────────────────────────────────────────────────────┐  │
 │  │ • סקריפט הרצה אוטומטי ל-Windows 11: 05_10_build_android_all_in_one.ps1                   │  │
 │  │ • צינור GitHub Actions אוטומטי: 05_09_github_actions_android_ci_cd.yml                   │  │
 │  │ • תוצרים חתומים ב-Keystore (RSA 2048-bit):                                               │  │
 │  │   1. openu-quest-debug.apk / openu-quest-release-signed.apk (הפצה ישירה חינמית ב-GitHub) │  │
 │  │   2. openu-quest-release.aab (Android App Bundle להעלאה ל-Google Play Console)           │  │
 │  └──────────────────────────────────────────────────────────────────────────────────────────┘  │
 └────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3\. מתודולוגיית המימוש וההרצה: שלבי ה-RITE (Rapid Iterative Testing & Execution)

כדי להבטיח שהאפליקציה עובדת מקצה לקצה באפס שגיאות, תהליך הפיתוח והבנייה בתיקייה 05 בנוי לפי **5 שלבי RITE** סדורים:

### שלב RITE 1 — הרצה מיידית ללא התקנות (Zero-Setup Standalone Mobile App)

- הקובץ `05_OpenU_Quest_Mobile_App.html` (וכן `index.html` בתוך ערכת ה-ZIP) הוא אפליקציית מובייל עצמאית לחלוטין.  
- פתיחה שלו בדפדפן או בתצוגת האפליקציה מציגה מיד את **מסגרת האפליקציה הטהורה לאנדרואיד** עם 4 קורסים פעילים, עץ שלבים, כרטיסיות ב-3 רמות עומק, 5 סימולטורים/משחקים אינטראקטיביים מלאים, מנוע FSRS, בנק שאלות ממבחנים, זירת דו-קרב 1v1, ומגירת בניית APK.

### שלב RITE 2 — אריזת קורסים רב-תחומית (Multi-Course Static Packaging)

- הרצת הסקריפט `python tools/05_16_multi_course_apk_packager.py` סורקת את כלל הקורסים (`20594_os`, `20109_linear_algebra_1`, `20474_infi_1`, `20582_networks`), בודקת שאין שדות חסרים או קבצים של 0 בייט, ומייצרת קובץ אינדקס מאוחד `public/courses/catalog.manifest.json` לצד תיקיות הקורסים לטעינה אופליין.

### שלב RITE 3 — הידור Vite והזרקת Service Worker אופליין

- הרצת `npm run build` משתמשת ב-`05_14_vite.config.js` כדי לארוז את ה-App Shell, להעתיק את `manifest.webmanifest`, `service-worker.js` ו-`.well-known/assetlinks.json` אל תיקיית `dist/`, ולוודא שכל חבילות הקורסים נגישות ללא חיבור רשת.

### שלב RITE 4 — סנכרון Capacitor והידור Native Android (Gradle APK & AAB)

- הרצת `npx cap sync android` מעתיקה את תכולת `dist/` אל `android/app/src/main/assets/public/` ומחברת את הגשר הנייטיבי (`05_08_native_android_bridge.js`) לקוד ה-Java (`05_15_MainActivity_And_AndroidManifest_Native.java`).  
- הרצת `.\05_10_build_android_all_in_one.ps1 -Mode apk-release` בטרמינל PowerShell על מחשב ה-Lenovo שלך (Windows 11, מעבד i7-13620H) מפיקה קובץ `openu-quest-release-signed.apk` מוכן להתקנה בכל מכשיר אנדרואיד.

### שלב RITE 5 — הפצה אוטומטית ב-GitHub Releases או ב-Google Play Console

- דחיפת תגית גרסה (`git tag v1.0.0 && git push origin v1.0.0`) מפעילה אוטומטית את `05_09_github_actions_android_ci_cd.yml` בענן של GitHub, בונה גם APK וגם AAB חתומים, ומפרסמת אותם להורדה ישירה ב-GitHub Releases בעלות `$0`.

---

## 4\. מדריך הרצה מהיר צעד-אחר-צעד (Quick-Start Instructions)

### אפשרות א': הרצה אוטומטית בפקודה אחת ב-Windows 11 (מומלץ)

1. חלץ את הקובץ `05_13_OpenU_Quest_Android_Complete_Starter_Kit.zip` לתיקייה במחשב (למשל `C:\Projects\openu-quest`).  
2. פתח טרמינל **PowerShell** בתיקיית הפרויקט והרץ:

```
# להרצת שרת פיתוח מקומי ובדיקת האפליקציה:
npm install
npm run dev

# או לבנייה מלאה של קובץ APK להתקנה בטלפון (כולל יצירת Keystore אוטומטית):
.\05_10_build_android_all_in_one.ps1 -Mode apk-debug
```

3. לייצור קובץ **Release APK** חתום להפצה לחברים בקורס או **AAB** לחנות Google Play:

```
.\05_10_build_android_all_in_one.ps1 -Mode apk-release
.\05_10_build_android_all_in_one.ps1 -Mode aab-release
```

4. הקובץ המוכן יחכה לך בנתיב:  
   - `android/app/build/outputs/apk/debug/app-debug.apk`  
   - `android/app/build/outputs/apk/release/app-release.apk`  
   - `android/app/build/outputs/bundle/release/app-release.aab`

---

## 5\. פירוט מלא של כל קובצי תיקייה 05 ותפקידם במערכת

| מס' | שם הקובץ בתיקייה 05 | תפקיד הקובץ במערכת ואיך הוא משתלב באפליקציה |
| :---- | :---- | :---- |
| **05\_00** | `05_00_README_INSTRUCTIONS_AND_ARCHITECTURE.md` | **מסמך ההוראות והארכיטקטורה הראשי (קובץ זה):** מדריך הרצה צעד-אחר-צעד, דיאגרמות מערכת, שלבי RITE, הרחבה לכלל הקורסים בפתוחה ונימוקי בחירת מנועי המשחק. |
| **05\_01** | `05_01_Engineering_Spec_And_Play_Store_Guide.md` | **מפרט הנדסי מלא ומדריך רישום ל-Google Play:** השוואת 3 מסלולי האנדרואיד (Capacitor מול TWA מול PWA), פקודות `keytool` לייצור חתימת RSA-2048, הגדרת מסלול Closed Testing ב-Play Console ומדיניות פרטיות. |
| **05\_02** | `05_02_package.json` | **מניפסט התלויות ותסריטי ה-NPM:** מגדיר את תלויות `@capacitor/core`, `@capacitor/android`, `@capacitor/haptics`, `@capacitor/status-bar`, `dexie`, `@supabase/supabase-js` ופקודות הבנייה (`build:apk`, `build:aab`, `package:courses`). |
| **05\_03** | `05_03_capacitor.config.json` | **קובץ התצורה של Capacitor 6:** מגדיר `appId: "il.ac.openu.quest"`, צבע רקע `#0B1020` למניעת הבהוב לבן בטעינה, סכמת `https` לאנדרואיד, והגדרות SplashScreen ו-Keyboard. |
| **05\_04** | `05_04_manifest.webmanifest` | **מניפסט האפליקציה (W3C PWA & TWA):** מגדיר כיווניות `dir: "rtl"`, `lang: "he"`, תצוגת `standalone` בנעילת `portrait-primary`, אייקונים אדפטיביים (`maskable`) וקיצורי דרך מובנים (Shortcuts) מתוך אייקון האפליקציה באנדרואיד. |
| **05\_05** | `05_05_service-worker.js` | **מנוע ה-Offline-First וה-Background Sync:** שומר במטמון (Cache-First) את מעטפת האפליקציה ואת חבילות ה-JSON של כל הקורסים (`20594_os`, `20109_linear_algebra_1`, `20474_infi_1`, `20582_networks`), ומסנכרן את תור ה-Outbox ל-Supabase ברגע שהרשת חוזרת. |
| **05\_06** | `05_06_twa-manifest.json` | **תצורת Bubblewrap TWA:** עוטף את האפליקציה מ-Cloudflare Pages לתוך קובץ APK/AAB קליל (פחות מ-3MB) הרץ על מנוע Chrome בנייד ללא סרגל כתובת. |
| **05\_07** | `05_07_assetlinks.json` | **אימות Digital Asset Links (`.well-known/assetlinks.json`):** מחבר קריפטוגרפית בין הדומיין ב-Cloudflare Pages לבין חתימת ה-SHA-256 של ה-Keystore כדי שאנדרואיד יסתיר את סרגל הדפדפן ויאפשר פתיחת קישורי Deep Links ישירות באפליקציה. |
| **05\_08** | `05_08_native_android_bridge.js` | **גשר ה-Native לאנדרואיד (`OpenUNativeBridge`):** מספק API אחיד לרטט מותאם לפעולה (תשובה נכונה, שגיאת Deadlock, ניצחון בבוס), נעילת מסך ער (`WakeLock`) בזמן מבחן, שיתוף קוד חבר ב-WhatsApp/Telegram, וטיפול בכפתור ה-"חזור" הפיזי של אנדרואיד. |
| **05\_09** | `05_09_github_actions_android_ci_cd.yml` | **צינור CI/CD אוטומטי ב-GitHub Actions:** מריץ בשרתי Ubuntu בדיקת תקינות לקורסים, בונה את האפליקציה, מקמפל APK ו-AAB עם JDK 17 ו-Android SDK 34, חותם עליהם עם Secrets ומפרסם אותם ב-GitHub Releases. |
| **05\_10** | `05_10_build_android_all_in_one.ps1` | **סקריפט PowerShell אוטומטי לבנייה ב-Windows 11:** בודק התקנת Node ו-JDK 17, יוצר Keystore אוטומטי אם אינו קיים, מריץ את אורז הקורסים, מסנכרן Capacitor ומריץ את `gradlew.bat` לייצור ה-APK/AAB. |
| **05\_11** | `05_11_android_app_build.gradle` | **קובץ ה-Gradle של מודול האפליקציה (`android/app/build.gradle`):** מגדיר `compileSdk 34`, `targetSdk 34`, `minSdk 24`, כיווץ קוד ומשאבים עם R8 (`minifyEnabled true`), וחתימה אוטומטית ממשתני סביבה או מ-`keystore.properties`. |
| **05\_12** | `05_12_OpenU_Quest_Android_Build_Studio.html` | **אפליקציית המובייל הפעילה (Pure Android Mobile App):** המימוש האינטראקטיבי המלא של האפליקציה בחזות מובייל טהורה — כולל 4 קורסים פעילים, מפת שלבים, כרטיסיות ב-3 רמות, 5 משחקי סימולציה חינוכיים, מנוע FSRS, מבחנים, דו-קרב 1v1 ומגירת בניית APK. |
| **05\_13** | `05_13_OpenU_Quest_Android_Complete_Starter_Kit.zip` | **חבילת ה-ZIP המלאה להרצה מקומית:** כוללת את כל עץ התיקיות (`src/`, `public/`, `tools/`, `android/`, `.github/`) מוכן לחילוץ והרצה מיידית. |
| **05\_14** | `05_14_vite.config.js` | **תצורת הבנייה של Vite:** מגדירה פיצול חבילות חכם (Code Splitting), העתקת נכסי הקורסים הסטטיים והגדרת נתיבים יחסיים לתאימות מלאה עם Android WebView (`capacitor://localhost`). |
| **05\_15** | `05_15_MainActivity_And_AndroidManifest_Native.java` | **קובצי ה-Native של אנדרואיד (`MainActivity.java` \+ `AndroidManifest.xml` \+ `proguard-rules.pro`):** קוד ה-Java והמניפסט של פרויקט האנדרואיד, כולל הרשאות רטט, אינטרנט, `WAKE_LOCK`, תמיכת RTL מלאה ו-Deep Linking (`openuquest://`). |
| **05\_16** | `05_16_multi_course_apk_packager.py` | **אורז הקורסים הרב-תחומי ל-APK:** סקריפט Python המאמת ואורז קורסים מרובים (`20594_os`, `20109_linear_algebra_1`, `20474_infi_1`, `20582_networks`) לתוך תיקיית ה-Assets של האנדרואיד לפני הקומפילציה. |

---

## 6\. אילו משחקים ומנגנונים שולבו באפליקציה, למה בחרנו בהם ואיך הם מתרחבים לקורסים הבאים

בהתאם למחקר 28 הפלטפורמות ב-[מסמך 01](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit) ולקטלוג מנועי המשחק ב-[מסמך 04](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit), לא בנינו "משחקי טריוויה גנריים", אלא בחרנו **מכונאות משחק (Game Mechanics) שמדמות ישירות את המודל המנטלי של האלגוריתם הנלמד**:

### 1\. `G02_StateGraphWalker` — סימולטור מעברי מצבים, תזמון תהליכים ודירוג מטריצות

- **למה בחרנו בו (השראה: [VisuAlgo](https://visualgo.net/) ו-[Brilliant](https://brilliant.org/)):** סטודנטים מתקשים להבין מתי תהליך עובר מ-`RUNNING` ל-`BLOCKED` לעומת `READY`, או איך אלגוריתם תזמון (RR / SJF) בוחר את התהליך הבא. ב-StateGraphWalker הסטודנט שולט פיזית בשעון המעבד ובמעברי התהליכים.  
- **איך הוא פועל ב-20594 (מערכות הפעלה):** סימולטור תזמון מעבד חי (FCFS, SJF, SRTF, Round Robin) שמחשב בזמן אמת Turnaround Time ו-Waiting Time, וסימולטור מצבי תהליך ומעבר User/Kernel Mode.  
- **איך הוא משתלב בקורסים הבאים:**  
  - ב-**20109 (אלגברה לינארית 1):** הופך לסימולטור **דירוג מטריצות גאוס-ז'ורדן חי** שבו הסטודנט בוחר פעולות שורה אלמנטריות (\$R\_i \\leftrightarrow R\_j\$, \$R\_i \\leftarrow R\_i \+ cR\_j\$) כדי להגיע לצורה קנונית.  
  - ב-**20582 (רשתות תקשורת):** הופך לסימולטור מכונת המצבים של פרוטוקול **TCP (3-Way Handshake & FIN Tear-down)**.

### 2\. `G03_RaceConditionDebugger` — מעבדת סנכרון, מניעת הרעבה וציד קיפאון (Deadlock Hunter)

- **למה בחרנו בו (השראה: [The Deadlock Empire](https://deadlockempire.github.io/)):** הבנת תנאי תחרות (Race Conditions), אלגוריתם פטרסון, סמפורים ואלגוריתם הבנקאי של דייקסטרה דורשת ראייה של שני **תהליכונים** הרצים במקביל. במשחק זה הסטודנט משחק בתפקיד ה-Scheduler או הבנקאי וחייב למנוע כניסה כפולה לקטע הקריטי או מצב Unsafe.  
- **איך הוא פועל ב-20594 (מערכות הפעלה):** סימולטור אינטראקטיבי של **אלגוריתם הבנקאי (Banker's Algorithm)** ומעבדת סנכרון תהליכונים שבה הסטודנט בודק וקטור משאבים פנויים \$\\text{Available}\$ מול מטריצת \$\\text{Need} \= \\text{Max} \- \\text{Allocation}\$ ובונה סדרה בטוחה (Safe Sequence).  
- **איך הוא משתלב בקורסים הבאים:**  
  - ב-**20474 (אינפי 1):** הופך ל-**משחק הוכחת הגבול \$\\varepsilon-\\delta\$ (Adversary Game)** — היריב בוחר \$\\varepsilon \> 0\$, והסטודנט חייב לבחור \$\\delta(\\varepsilon) \> 0\$ או \$N(\\varepsilon)\$ שמונע "הפרכה" של הגבול או של הרציפות במידה שווה (משפט קנטור).  
  - ב-**20940 (אבטחת המרחב המקוון):** הופך למעבדת זיהוי חולשות **TOCTOU (Time-of-Check to Time-of-Use)** והזרקות פקודה.

### 3\. `G06_AddressTranslator` — מתרגם כתובות MMU, דפדוף (Paging) וניתוב חבילות

- **למה בחרנו בו (השראה: [NandGame](https://nandgame.com/)):** פיצול כתובת וירטואלית בת 32 סיביות ל-`PD Index (10 bits) | PT Index (10 bits) | Offset (12 bits)` וחישוב זמן גישה אפקטיבי (EAT) עם TLB הם שאלות חובה בכל מבחן ב-20594.  
- **איך הוא פועל ב-20594 (מערכות הפעלה):** מחשבון וסימולטור חי של תרגום כתובות דו-שכבתי \+ סימולטור החלפת דפים (FIFO / LRU / Optimal) כולל הדגמת אנומליית בלדי (Belady's Anomaly).  
- **איך הוא משתלב בקורסים הבאים:**  
  - ב-**20582 (רשתות תקשורת):** מתרגם כתובות IP עם **Longest Prefix Match (CIDR Subnetting)** בטבלאות ניתוב.  
  - ב-**20906 (תכנות מונחה עצמים):** מתרגם קריאה פולימורפית דרך מצביע `vptr` וטבלת `vtable` לכתובת הפונקציה בזיכרון.

### 4\. `G05_ResourceGraphBuilder` \+ `G07_CodePatchCompletion` — מצביעי Inodes, השלמת קוד C/POSIX ו-Fork Tree

- **למה בחרנו בהם (השראה: [Mimo](https://mimo.org/) ו-[Elevator Saga](https://play.elevatorsaga.com/)):** בכתיבת קוד במבחן ובממ"נים בפתוחה אין מקלדת מלאה נוחה בנייד; לכן בנינו ממשק **השלמת אסימוני קוד חכמים (Smart Code Token Tap)** להשלמת פקודות `fork()`, `execvp()`, `waitpid()`, `pthread_mutex_lock()`, וסימולטור חישוב קיבולת קובץ מרבית במבנה Inode של UNIX (12 ישירים \+ מצביע עקיף יחיד/כפול/משולש) ואלגוריתמי תזמון דיסק (SSTF / SCAN / C-SCAN).

### 5\. מנוע השינון האדפטיבי `FSRS v4.5` \+ מערכת "לבבות חכמים" (Smart Hearts) \+ זירת `1v1 Kernel Duel`

- **למה שילבנו אותם (השראה: [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler), [Duolingo](https://www.duolingo.com/courses), [Kahoot\!](https://kahoot.com/)):**  
  - **FSRS v4.5** מחשב לכל כרטיסייה יציבות זיכרון (\$S\$) וקושי (\$D\$) לפי נוסחת השליפה \$R(t,S) \= (1 \+ \\frac{19}{81}\\frac{t}{S})^{-0.5}\$, מה שחוסך כ-30% מזמן השינון לקראת הבחינה.  
  - **Smart Hearts (לבבות שלא נועלים למידה):** בניגוד לאפליקציות מסחריות שנועלות את המשתמש כדי למכור מנוי, אצלנו כאשר נגמרים 5 הלבבות, הסטודנט משחזר אותם מיד על ידי פתרון 3 כרטיסיות FSRS מהירות מתוך מושגים שטעה בהם\!  
  - **1v1 Kernel Duel (Ghost Snapshots):** מאפשר להתחרות ראש-בראש מול חברים לקורס ב-5 שאלות קצובות בזמן גם כשאחד הצדדים אופליין, באמצעות הקלטת זמני התגובה ב-Supabase.

---

## 7\. איך להוסיף קורס חדש לאפליקציה ב-60 שניות (Plug-and-Play Course Expansion)

הודות לארכיטקטורה המודולרית (תיקיות 03, 05 ו-06), הוספת קורס חדש מתיקיית הסיכומים שלך ב-Google Drive אינה דורשת שינוי בשורת קוד אחת במנוע האפליקציה:

1. הרץ את סקריפט החילוץ על תיקיית ה-HTML של הקורס החדש:

```sh
python tools/html_to_quest_packager.py --input ./raw_html/20474_infi_1 --course-id 20474_infi_1 --course-num 20474 --title "חשבון אינפיניטסימלי 1" --output ./public/courses/20474_infi_1
```

2. הרץ את אורז הקורסים לאנדרואיד:

```sh
python tools/05_16_multi_course_apk_packager.py
```

3. הקורס החדש יופיע אוטומטית בבורר הקורסים העליון של האפליקציה וייארז לתוך ה-APK בבנייה הבאה\!