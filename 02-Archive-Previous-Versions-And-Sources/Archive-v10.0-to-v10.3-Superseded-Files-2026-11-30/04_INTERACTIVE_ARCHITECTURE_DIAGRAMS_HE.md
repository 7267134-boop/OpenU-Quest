

# 

ארכיטקטורת מערכת OpenU Quest (קורס מערכות הפעלה 20594\)

תרשימי עומק ויזואליים: מבנה 3 התיקיות (מודל מגן), 6 שכבות המערכת, זרימת 5 הדמויות וחוק הברזל לארכיון

## 

1\. מבנה 3 התיקיות הקנוניות וחוק הברזל לארכיון (אפס מחיקה)

---

📁 01-Production-Final-Release

הקבצים העדכניים והרלוונטיים בלבד: v10.1 Offline HTML, Android Studio, v10.3 Web Repo, Voice Studio v10.5, סרטוני מעיין Kinetic v2 ו-PRODUCTION-MANIFEST.json

🗄️ 02-Archive-Previous-Versions-And-Sources

ארכיון כל קבצי העבר (0 מחיקות\!): שלבים 1–3, גרסאות v6–v10.0, גרסאות מוחלפות v10.1–v10.3, סרטוני v1 והאב v11 מושהה

📚 03-Architecture-Docs-QA-And-Examples

תיעוד עומק דו-לשוני (עברית \+ אנגלית), README, דיאגרמות ארכיטקטורה, חוק הברזל, דוחות QA ואפיוני גלים היסטוריים

🔒 בכל עדכון: העברה אוטומטית (אפס מחיקה\!)  \|  01-Production ➔ 02-Archive/Archive-vX.Y-YYYY-MM-DD ➔ Update 03-Docs

## 

2\. ארכיטקטורת 6 השכבות הטכנולוגיות של האפליקציה

---

שכבה 1 — ממשק משתמש ומפת 3D

91 שלבים (1.1 ➔ 10.F) • 100% Free Jump • מעלית פרקים • Quick Dock רספונסיבי • מרכז הגדרות (4 Presets)

שכבה 2 — 5 דמויות, אולפן קול ווידאו

אביטל, יאיר, מעיין, דינו, פרופ' יוסי • 369 פוזות RGBA • Voice Studio v10.5 (40 קולות 1.0x \+ Auto-Ducking) • 304 מיקרו-סרטונים \+ 10 סרטוני 720p v2

שכבה 3 — סימולציות ומעבדות קוד

61 סימולציות אינטראקטיביות (\#ffffff) • 10 מנועי משחק 60FPS Canvas (ליטוש v10.3) • 24 מעבדות Tap-to-Code (C / POSIX / xv6)

שכבה 4 — פדגוגיה ובנק בחינות

מנוע FSRS-6 • 65 שאלות גילוי אקטיבי • 258 שאלות QuestionV10 מאומתות • 36 מועדי בחינות (48 שאלות מתוקנות) • מפת חום 10 פרקים

שכבה 5 — נתונים אופליין ו-Lazy Chunks

פיצול Vite Lazy Chunks (מקס' 2.90MB) • Service Worker • IndexedDB Quota Manager • אפס הורדת מודלי AI מקומיים

שכבה 6 — ענן אופציונלי והפצה (\$0)

Supabase מוקשח (RLS \+ Ghost Duels) • Cloudflare Pages \+ Worker AI Proxy (תואם 1.12.2026) • Android Studio / Capacitor (APK/AAB)

## 

3\. זרימת למידה חיה בתת-פרק (5 דמויות \+ מדיה \+ FSRS-6)

---

1\. אביטל

פתיחה אינטואיטיבית בגובה העיניים

2\. יאיר

דוגמאות C/xv6 ומלכודות מבחן

3\. מעיין

סימולציה \#ffffff \+ סרטון 720p

4\. דינו

חימום מהיר וגילוי אקטיבי

5\. פרופ' יוסי

בחינות 20594 \+ FSRS-6  
OpenU Quest — Operating Systems 20594 \| Canonical 3-Folder Architecture \| Verified 2026-11-30