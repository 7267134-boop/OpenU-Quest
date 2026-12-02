# OpenU Quest — מפרט הנדסי מלא לתיקייה 05: צינור בניית אנדרואיד (APK / AAB), אוטומציית CI/CD והפצה חינמית או ב-Google Play

**מזהה תיקייה בדרייב**: [05\_Android\_Build\_Pipeline\_And\_Google\_Play\_Publishing](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE)  
**מסמך ליבה מקושר**: [05\_מדריך\_מעשי\_מאפס\_לבניית\_אנדרואיד\_APK\_AAB\_והפצה\_חינמית](https://docs.google.com/document/d/17nSJPFy0YW4AmEQ20td8wQqriuNKZISqvIpaWkV8uOI/edit)  
**תוכנית-על**: [00\_Master\_Architecture\_Blueprint\_OpenU\_Quest](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit)  
**מזהה חבילת אנדרואיד (Application ID)**: `il.ac.openu.yair.quest`

## 1\. סקירה ארכיטקטונית וחיבור לשאר התיקיות במערכת (01–06)

תיקייה 05 מהווה את שכבת האריזה, האינטגרציה עם מערכת ההפעלה אנדרואיד (Native Bridge), הבנייה האוטומטית (CI/CD Build Pipeline) וההפצה לסטודנטים של כל הרכיבים שפותחו בתיקיות המקבילות של פרויקט **OpenU Quest**:

| תיקייה במערכת | מה תיקייה 05 קולטת ממנה? | איך תיקייה 05 אורזת ומריצה זאת באנדרואיד? |
| :---- | :---- | :---- |
| [**תיקייה 01 — פסיכולוגיית גיימיפיקציה ו-FSRS**](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t) | אלגוריתם [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler) לשינון מרווח, מנגנון רצף יומי (Streak), לבבות חכמים (Smart Shields) ומשוב מיידי. | מתרגמת אירועי הצלחה/טעות לרטט פיזי מדויק (`@capacitor/haptics`) ולצלילי סינתיסייזר ב-Web Audio API, ומתזמנת התראות מקומיות (`@capacitor/local-notifications`) בשעה 19:30 לשמירה על ה-Streak ולחזרה על כרטיסיות שהגיע מועד ה-Due שלהן. |
| [**תיקייה 02 — דאטה-בייס Offline-First ו-Multiplayer**](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr) | מסד נתונים מקומי ב-[Dexie.js / IndexedDB](https://github.com/dexie/Dexie.js/blob/master/README.md) ולקוח ענן חברתי ב-[Supabase Free Tier](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide). | שומרת את כל קורסי ה-JSON במטמון `Service Worker` ובנכסי ה-APK (`android/app/src/main/assets/public`), מאפשרת עבודה ב-100% מצב טיסה/מילואים, ומגדירה Deep Links (`openuquest://auth-callback`) להתחברות מהירה ב-Google Sign-In ולפתיחת הזמנות דו-קרב 1v1. |
| [**תיקייה 03 — מבנה קבצים מודולרי וריבוי קורסים**](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv) | עץ התיקיות `public/courses/<course_id>/`, סיומות הקבצים (`.manifest.json`, `.quest.json`, `.deck.json`, `.bank.json`) וחוזה `BaseQuestGame`. | אורזת את כל העץ באמצעות Vite \+ Capacitor עם תמיכה ב-Lazy Loading של חבילות קורסים חדשות מ-Cloudflare Pages ללא צורך בהורדת APK מחדש. |
| [**תיקייה 04 — 10 מנועי המשחק ו-9 עולמות קורס 20594**](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC) | 10 מנועי המשחק (`G01`–`G10`) ומיפוי 9 העולמות של קורס [מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH). | מקנפגת האצת חומרה מלאה ב-Android WebView (`hardwareAccelerated="true"`), נעילת כיוון מסך אנכית (`portrait`), והתאמת אזורי מגע (Safe Areas & Touch Targets \>= 48dp). |
| [**תיקייה 06 — סכימות SQL/JSON וסקריפט ההמרה**](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL) | סקריפט ה-ETL בפייתון (`html_to_quest_packager.py`) ומאמת הסכימות (`validate_course_schema.py`). | משלבת את הרצת סקריפט הפייתון כשלב קדם-בנייה אוטומטי (`prebuild`) גם בסקריפט ה-PowerShell המקומי וגם בצינור ה-GitHub Actions בענן. |

## 2\. שלושת מסלולי ההפצה לאנדרואיד — ארכיטקטורה משולבת (Triple-Track Deployment)

הפרויקט תומך במקביל בשלושת מסלולי ההפצה מתוך אותו מאגר קוד (Single Codebase):

### מסלול א': PWA מותקן \+ קובץ APK ישיר מ-GitHub Releases (עלות: \$0.00 מוחלט)

1. **איך זה עובד**: האפליקציה מתארחת בחינם ב-Cloudflare Pages (`https://openu-quest.pages.dev`) תחת חשבון ה-GitHub של יאיר (`7267134-boop`).  
2. **התקנה מהדפדפן (Add to Home Screen / WebAPK)**: בזכות הקובץ `05_04_manifest.webmanifest` וה-Service Worker (`05_05_service-worker.js`), דפדפן Chrome באנדרואיד מזהה את האתר כ-PWA תקני ומקפיץ כפתור התקנה רשמי שיוצר אייקון באפליקציות של המכשיר ומריץ אותו במסך מלא (`display: standalone`) ללא שורת כתובת.  
3. **הורדת APK ישירה**: צינור ה-GitHub Actions (`05_09_github_actions_android_ci_cd.yml`) מקמפל וחותם אוטומטית על הקובץ `OpenU-Quest-v1.0.0.apk` בכל Push ומפרסם אותו תחת לשונית `Releases` ב-GitHub להורדה ישירה ע"י סטודנטים באו"פ.

### מסלול ב': מעטפת [Bubblewrap TWA](https://github.com/chromeos/pwa-play-billing/blob/main/README.md) (Trusted Web Activity)

1. **איך זה עובד**: כלי ה-CLI הרשמי של Google Chrome אורז את כתובת ה-Cloudflare Pages לקובץ APK/AAB קל משקל (פחות מ-2MB) שמשתמש במנוע ה-Chrome המותקן במכשיר.  
2. **אימות דו-כיווני עם Digital Asset Links**:  
   - הקובץ `05_07_assetlinks.json` מתפרסם בכתובת `https://openu-quest.pages.dev/.well-known/assetlinks.json`.  
   - הקובץ מכיל את טביעת האצבע הקריפטוגרפית (`sha256_cert_fingerprints`) של מפתח החתימה `openu-quest-release.keystore`.  
   - כאשר מערכת ההפעלה אנדרואיד פותחת את האפליקציה, היא מאמתת שה-SHA-256 של ה-APK זהה לזה שמופיע ב-`assetlinks.json` באתר, ומעניקה לאפליקציה הרשאת מסך מלא Native ללא שום סרגל דפדפן.

### מסלול ג': חבילת [Capacitor Native Android](https://capacitorjs.com/docs/getting-started) (Offline Bundle \+ Native APIs)

1. **איך זה עובד**: כל קובצי ה-HTML, ה-CSS, ה-JS וחבילות הקורסים (`public/courses/20594_os/*.json`) נארזים פיזית בתוך תיקיית `assets/public` של קובץ ה-APK/AAB.  
2. **יתרונות Native**:  
   - הקורס כולו זמין ב-0ms מרגע פתיחת האפליקציה הראשונה גם ללא אינטרנט כלל.  
   - גישה ישירה למנוע הרטט הפיזי של אנדרואיד (`@capacitor/haptics`) לקבלת משוב תחושתי שונה על תשובה נכונה, שבירת שיא Combo, או טעות ב-MMU/Deadlock.  
   - תזמון התראות מערכת מקומיות (`@capacitor/local-notifications`) שמזכירות לסטודנט לשמור על ה-Streak היומי גם כשהאפליקציה סגורה.

## 3\. מדריך הקמת Keystore וחילוץ SHA-256 (למחשב Lenovo Windows 11 של יאיר)

### שלב א': יצירת מפתח החתימה הקבוע (פעם אחת בלבד)

הרץ ב-PowerShell בתיקיית השורש של הפרויקט:

```
keytool -genkeypair -v `
  -keystore openu-quest-release.keystore `
  -alias openu_key `
  -keyalg RSA `
  -keysize 2048 `
  -validity 10000 `
  -dname "CN=Yair Kurtzman, OU=Computer Science, O=OpenU Quest, L=Lod, S=Center, C=IL"
```

### שלב ב': חילוץ טביעת האצבע SHA-256 עבור `assetlinks.json` ו-Supabase Google Auth

```
keytool -list -v -keystore openu-quest-release.keystore -alias openu_key | Select-String "SHA256:"
```

העתק את מחרוזת 32 הבתים (בפורמט `AA:BB:CC:...`) לתוך הקובץ `public/.well-known/assetlinks.json` (ראה קובץ `05_07_assetlinks.json` בתיקייה זו).

### שלב ג': המרת ה-Keystore ל-Base64 עבור GitHub Actions Secrets (קימפול אוטומטי בענן בחינם)

כדי ש-GitHub Actions יוכל לקמפל ולחתום עבורך על ה-APK וה-AAB בענן בכל `git push` (בלי שתצטרך להריץ Gradle מקומית):

```
[Convert]::ToBase64String([IO.File]::ReadAllBytes("openu-quest-release.keystore")) | Set-Clipboard
```

הגדר ב-GitHub Repository שלך תחת `Settings -> Secrets and variables -> Actions` את 4 המשתנים הבאים:

1. `ANDROID_KEYSTORE_BASE64`: תוכן ה-Base64 שהועתק ללוח.  
2. `ANDROID_KEYSTORE_PASSWORD`: סיסמת ה-Keystore שבחרת.  
3. `ANDROID_KEY_ALIAS`: הערך `openu_key`.  
4. `ANDROID_KEY_PASSWORD`: סיסמת המפתח.

## 4\. מדריך רישום והעלאה ל-Google Play Console (כולל טופס Data Safety ומדיניות פרטיות)

אם וכאשר תחליט להעלות את האפליקציה גם לחנות הרשמית של Google Play (אגרה חד-פעמית של \$25 לכל החיים):

### 4.1 הגדרות כרטיס החנות (Store Listing — עברית)

* **שם האפליקציה (עד 30 תווים)**: `OpenU Quest - לימוד ומשחקים`  
* **תיאור קצר (עד 80 תווים)**: `מסע שלבים משחקי, שינון מרווח FSRS ודו-קרב חברים לקורסי מדמ"ח באוניברסיטה הפתוחה`  
* **תיאור מלא**:  
    
  > **OpenU Quest** הופכת את הלמידה לקורסי מדעי המחשב באוניברסיטה הפתוחה (החל מקורס מערכות הפעלה 20594\) למסע שלבים אינטראקטיבי, קליל וממכר בסגנון Duolingo ו-Brilliant — ב-100% חינם וללא פרסומות\!  
  >   
  > **מה מחכה לכם בפנים?**  
  >   
  * **מסע של 9 עולמות מובנים**: כל פרק בקורס מפורק לתתי-פרקים קצרים של 3–5 דקות עם כרטיסיות מיקרו-לימוד ב-3 מצבים (בגובה העיניים, הגדרה פורמלית ודגשים למבחן).  
  * **10 מנועי מיני-משחקים הנדסיים**: מתזמן הציר (CPU & Disk Scheduling), המתזמן הזדוני (The Deadlock Empire Style), מפצח כתובות MMU ו-I-Nodes, צייד הקיפאון ואלגוריתם הבנקאי, טטריס דפי זיכרון (LRU/Clock), בונה קריאות מערכת ב-xv6 וזירת בליץ אמריקאיות.  
  * **אלגוריתם שינון מרווח חכם (FSRS)**: המערכת מזהה אוטומטית באילו מושגים טעיתם ומתזמנת אותם לחזרה בדיוק בנקודת הזמן האופטימלית לפני הבחינה.  
  * **עבודה ב-100% Offline**: כל חומר הקורס והמשחקים שמורים במכשיר וזמינים ברכבת, באוטובוס או במילואים ללא צורך בחיבור לאינטרנט.  
  * **ליגות שבועיות ודו-קרב 1v1**: התחרו מול חברים לסמסטר בדו-קרב שאלות מהיר בזמן אמת וטפסו בליגת Kernel Master\!  
* **קטגוריה בחנות**: `Education` (חינוך) \| **דירוג תוכן (IARC)**: `Everyone` (לכל הגילאים) \| **מודל תמחור**: `Free` (חינם, ללא רכישות בתוך האפליקציה וללא פרסומות).

### 4.2 תשובות מדויקות לטופס Google Play Data Safety (בטיחות נתונים)

מכיוון שהאפליקציה משתמשת ב-Dexie.js מקומית וב-Supabase רק לסנכרון XP וחברים (אופציונלי), מילוי שאלון ה-Data Safety ב-Play Console הוא פשוט ומהיר:

1. **Does your app collect or share any of the required user data types?** \-\> `Yes` (רק עבור משתמשים שבוחרים להתחבר לאזור החברתי).  
2. **Is all of the user data collected by your app encrypted in transit?** \-\> `Yes` (כל התעבורה ל-Supabase עוברת מעל HTTPS/TLS 1.3 ו-WSS).  
3. **Do you provide a way for users to request that their data is deleted?** \-\> `Yes` (כפתור "מחק חשבון ונתונים מהענן" במסך הפרופיל שמפעיל מחיקת שורה ב-`public.profiles` עם `ON DELETE CASCADE`).  
4. **סוגי הנתונים המסומנים**:  
   - `Account Info -> User IDs / Username`: נאסף לצורך הצגת שם השחקן וקוד החבר (`OU-XXXXXX`) בטבלת המובילים ובדו-קרב (Optional, App functionality).  
   - `App Activity -> App interactions / Game progress`: סך XP, רצף ימים וכוכבים בפרקים (`course_mastery`), לצורך גיבוי ענן ולידרבורד שבועי.  
   - **אפס איסוף מיקום, אפס גישה לאנשי קשר, אפס מזהי פרסום (Advertising ID \= No)**.

## 5\. אינדקס הקבצים בתיקייה 05 בדרייב

כל הקבצים בתיקייה זו נבנו בקפידה כדי לתת לך ערכת ייצור שלמה (Production-Ready):

1. `05_מדריך_מעשי_מאפס_לבניית_אנדרואיד_APK_AAB_והפצה_חינמית` — מסמך ההדרכה המרכזי ב-Google Docs.  
2. `05_01_Engineering_Spec_And_Play_Store_Guide.md` — מפרט ההנדסה, ה-Keystore ורישום ה-Play Console (מסמך זה).  
3. `05_02_package.json` — הגדרת חבילת ה-NPM והתלויות המלאה של הפרויקט.  
4. `05_03_capacitor.config.json` — קונפיגורציית Capacitor לאנדרואיד (`il.ac.openu.yair.quest`).  
5. `05_04_manifest.webmanifest` — מניפסט ה-PWA להתקנה מהדפדפן ול-Bubblewrap TWA.  
6. `05_05_service-worker.js` — מנוע ה-Offline-First caching המלא לכל קורסי ה-JSON, ה-HTML והמשחקים.  
7. `05_06_twa-manifest.json` — קונפיגורציית Bubblewrap TWA לחיבור ישיר ל-Cloudflare Pages.  
8. `05_07_assetlinks.json` — קובץ Digital Asset Links לאימות החתימה הקריפטוגרפית מול אנדרואיד.  
9. `05_08_native_android_bridge.js` — מודול ה-Native Bridge (רטט Haptics, סינתיסייזר Web Audio, התראות Streak/FSRS, כפתור חזור והתקנת PWA).  
10. `05_09_github_actions_android_ci_cd.yml` — צינור ה-GitHub Actions לקימפול אוטומטי של APK ו-AAB חתומים בענן בחינם.  
11. `05_10_build_android_all_in_one.ps1` — סקריפט אוטומציה מלא ב-PowerShell למחשב ה-Windows 11 שלך.  
12. `05_11_android_app_build.gradle` — קובץ ה-Gradle והגדרות ה-AndroidManifest הממוטבים.  
13. `05_12_OpenU_Quest_Android_Build_Studio.html` — סימולטור מעבדת הבנייה ואמולטור האנדרואיד האינטראקטיבי של OpenU Quest.  
14. `05_13_OpenU_Quest_Android_Complete_Starter_Kit.zip` — חבילת ה-ZIP המאוחדת של כל קובצי תיקייה 05 להורדה והרצה מיידית.