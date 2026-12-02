הפעולה בוצעה בהצלחה

תיקייה 05 `il.ac.openu.yair.quest` \$0.00 Zero-Cost Build

# **OpenU Quest — מעבדת בניית אנדרואיד (APK / AAB), אמולטור חי וצינור הפצה**

סאונד ורטט: פעיל מצב: Online (Supabase \+ Local)  [תיקייה 05 בדרייב](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE)  
1\. אמולטור אנדרואיד חי (קורס 20594 \+ משחקים) 2\. מחולל קובצי APK / TWA / Keystore 3\. סימולטור צינור הבנייה ו-GitHub Actions CI/CD 4\. ערכת Google Play Console ואינדקס תיקיות 00–06

23:25 OFFLINE  
`98%`

🔥  
OpenU Quest • התראת Streak מקומית  
אל תאבד רצף של 12 ימים במערכות הפעלה\!  
מחכות לך 8 כרטיסיות FSRS לחזרה מהירה (3 דק').  
עכשיו

20594 מערכות הפעלה  
12   1,450   5  
מפת מסע מיקרו-לימוד זירת משחק FSRS וליגה

## 

בחר מסלול אריזה והפצה לאנדרואיד (Triple-Track Architecture)

3 מסלולים מאותו קוד מקור

מסלול א': PWA \+ Direct APK \$0.00  
התקנה ישירות מדפדפן Chrome בנייד \+ הורדת קובץ `OpenU-Quest.apk` מ-GitHub Releases.  
מסלול ב': Bubblewrap TWA \< 2MB APK  
עטיפת כתובת ה-Cloudflare Pages עם אימות `assetlinks.json` למסך מלא ועדכון חי ב-0 שניות.  
מסלול ג': Capacitor Native 100% Native  
אריזת כל קובצי ה-JSON של הקורס בתוך ה-APK יחד עם Haptics, התראות מקומיות ו-IndexedDB/SQLite.

### 

שליטה חיה באמולטור — בחר מיני-משחק מתוך קורס מערכות הפעלה (20594)

G02: המתזמן הזדוני  
פרק 2 ו-6 • The Deadlock Empire  
לחץ להפעלה באמולטור ←  
G03: מפצח כתובות MMU  
פרק 3 ו-4 • Paging, TLB & Inodes  
לחץ להפעלה באמולטור ←  
G08/G09: בליץ מצבי מעבד  
פרק 1, 7 ו-10 • User vs Kernel & xv6  
לחץ להפעלה באמולטור ←

### 

מעבדת בדיקת Native Bridge באנדרואיד (`05_08_native_android_bridge.js`)

Web Audio \+ Haptics \+ Notifications  
צליל \+ רטט הצלחה Combo x3 Chime רטט שגיאה \+ FSRS הדמיית Push באנדרואיד

`[00:00.000] OpenUAndroidBridge initialized (appId: il.ac.openu.yair.quest)`  
`[00:00.012] ServiceWorker cache 'openu-quest-v1.0.0-courses' ready (9 OS worlds offline)`  
`[00:00.025] Dexie.js IndexedDB connected: profile, progress, fsrsCards, syncQueue`

## 

הגדרות פרויקט האנדרואיד והחתימה הדיגיטלית

כל שינוי בשדות הבאים מעדכן בזמן אמת את קובצי הקונפיגורציה של Capacitor, ה-PWA Manifest, ה-Bubblewrap TWA, קובץ ה-`assetlinks.json` ופקודות הטרמינל למחשב ה-Lenovo שלך.

שם האפליקציה (App Name)  
מזהה חבילה באנדרואיד (Application ID)  
דומיין Cloudflare Pages (ל-PWA ו-TWA)

Keystore Alias  
צבע ערכת נושא (Theme)  
טביעת אצבע SHA-256 (עבור Digital Asset Links) הגרל SHA-256 לבדיקה  
חבילות קורסים לאריזה ב-Offline Precache  
20594 — מערכות הפעלה 20109 — אלגברה לינארית 1 20474 — אינפי 1 20582 — רשתות תקשורת

capacitor.config.json manifest.webmanifest assetlinks.json twa-manifest.json פקודות Windows 11 CLI  
העתק קוד הורד קובץ

## 

סימולטור צינור הבנייה האוטומטי (HTML-to-Quest ETL → Vite → Capacitor → Signed APK/AAB)

מדגים שלב-אחר-שלב מה קורה כשאתה מריץ את `.\05_10_build_android_all_in_one.ps1` במחשב או מבצע `git push` ל-GitHub Actions.  
הרץ סימולציית Build מלאה (6 שלבים) איפוס

`PS C:\Users\Yair\openu-quest> .\05_10_build_android_all_in_one.ps1 READY`

`# לחץ על "הרץ סימולציית Build מלאה" למעלה או על כל אחד מ-6 השלבים כדי לצפות בפקודות ובתוצרים המדויקים.`

### 

ניתוח משקל קובץ ה-APK / AAB וביצועי Offline

מנוע WebView \+ Capacitor Core & Plugins `1.45 MB (42%)`  
חבילת קורס 20594 מלאה (9 עולמות \+ 100+ אמריקאיות ב-JSON) `0.38 MB (11%)`  
10 מנועי המשחק (G01–G10) \+ סינתיסייזר סאונד `0.52 MB (15%)`  
גופני Heebo \+ KaTeX Math \+ דיאגרמות SVG נקיות `1.10 MB (32%)`

גודל APK כולל  
`3.45 MB`  
גודל TWA APK  
`1.62 MB`  
זמן טעינת שלב  
`< 15 ms`

## 

צ'קליסט מוכנות להפצה (GitHub Releases חינם \+ Google Play Console)

8 / 8 מוכנים

טקסט מוכן להדבקה ב-Google Play Console (עברית) העתק טקסט לחנות

**שם האפליקציה:** OpenU Quest \- לימוד ומשחקים  
**תיאור קצר:** מסע שלבים משחקי, שינון מרווח FSRS ודו-קרב חברים לקורסי מדמ"ח באוניברסיטה הפתוחה  
**תמחור ופרטיות:** 100% חינם (\$0), ללא פרסומות, מוצפן ב-TLS מול Supabase, ותומך במחיקת חשבון מלאה.

### 

אינדקס קישורים ישירים לתיקיית-העל ולתיקיות 01–06 ב-Drive

[00 — תוכנית האב הארכיטקטונית (Master Blueprint)](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit)  
[חזון המערכת, עקרונות \$0 Cost ומיפוי 9 העולמות בקורס 20594](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit)  
   
[תיקייה 01 — מחקר 28 פלטפורמות, מודל ה-Hook ואלגוריתם FSRS](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t)  
[פסיכולוגיית גיימיפיקציה, שינון מרווח ושימור רצף למידה](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t)  
   
[תיקייה 02 — דאטה-בייס תלת-שכבתי (Dexie.js \+ Supabase Multiplayer)](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr)  
[עבודה ב-100% אופליין, חברים, ליגות שבועיות ודו-קרב 1v1](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr)  
   
[תיקייה 03 — מבנה קבצים מודולרי וריבוי קורסים ומשחקים](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv)  
[סיומות קבצים (.quest.json, .deck.json, .bank.json) וחוזה BaseQuestGame](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv)  
   
[תיקייה 04 — קטלוג 10 מנועי המשחק ומסע 9 הפרקים ב-20594](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC)  
[תכנון מפורט של G01–G10 וחיבור ל-chapter\_1.html עד chapter\_10.html](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC)  
   
[תיקייה 05 — צינור בניית אנדרואיד (APK/AAB) והפצה ב-Google Play (נוכחית)](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE)  
[כל 14 קובצי הקונפיגורציה, ה-CI/CD, ה-Native Bridge והסימולטור](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE)  
   
[תיקייה 06 — סכימות SQL ו-JSON וסקריפט ההמרה מ-HTML לקווסטים](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL)  
[סקריפט הפייתון html\_to\_quest\_packager.py והגדרות הטבלאות](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL)