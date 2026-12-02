# **02A — מפרט הנדסי מלא: ארכיטקטורת 3 השכבות (3-Tier Zero-Cost Data Architecture), Offline-First ו-Dexie.js**

מסמך זה מהווה את מפרט היישום ההנדסי המלא של החלק הראשון ב-[תיקייה 02 (02\_Tech\_Stack\_Zero\_Cost\_Database\_And\_Social\_Multiplayer)](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr) תחת [תיקיית-העל של ארכיטקטורת OpenU Quest](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0), ומפרט את המימוש המעשי של שכבת הנתונים החינמית (\$0.00 לחודש) עבור [אתר הסיכום של קורס מערכות הפעלה (20594)](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) ושאר הקורסים ב-[תיקיית mega באחסון שלי](https://drive.google.com/drive/folders/11TaA1L90p5Costdq1iybDxpL-5IsVbYa).

## **1\. ארכיטקטורת 3 השכבות לחיסכון של 100% בעלויות ענן**

כפי שמודגם ב-[ניתוח העלויות של Supabase מול Firebase לשנת 2026 ב-Activepieces](https://www.activepieces.com/blog/supabase-vs-firebase-pricing-and-overages-in-2026) וב-[מדריך השוואת ה-Free Tiers לשנת 2026 ב-Digital Applied](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide), מערכות לימוד ששומרות וטוענות כל כרטיסייה ושאלה ישירות ממסד נתונים בענן צוברות מיליוני קריאות (Reads) בחודש. ב-OpenU Quest אנו מונעים זאת לחלוטין באמצעות חלוקה קשיחה ל-3 שכבות:

| שכבה | טכנולוגיה | תכולת נתונים מדויקת | קריאות/כתיבות ענן | עלות חודשית   |
| ----: | ----: | ----: | ----: | ----- |
| **שכבה 1: Static Content CDN** | Cloudflare Pages \+ GitHub \+ Service Worker Cache API | כל קובצי התוכן של הקורסים (\*.quest.json, \*.deck.json, \*.bank.json), נוסחאות KaTeX ודיאגרמות SVG עבור [מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH), [אלגברה לינארית 1 (20109)](https://drive.google.com/drive/folders/1_hyh-kPP-MavudNDidLCqfJ4lTv7orKq) ו-[אינפי 1 (20474)](https://drive.google.com/drive/folders/1gmm2npZRs19uykXd3mvaF-QXvSOAohWl). | 0 קריאות DB בענן (100% סטטי ומטמון מקומי) | **\$0.00** (תעבורה ללא הגבלה ב-Cloudflare Pages) |
| **שכבה 2: Local Offline-First DB** | [Dexie.js (IndexedDB)](https://github.com/dexie/Dexie.js/blob/master/README.md) \+ [Capacitor SQLite](https://capacitorjs.com/docs/getting-started) | 7 טבלאות מקומיות על המכשיר: profile, questProgress, fsrsCards ([אלגוריתם FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler)), examAttempts, achievements, socialCache ו-syncQueue (תור Outbox). | 0ms זמן גישה מקומי (עובד ב-100% Offline במילואים/רכבת) | **\$0.00** (רץ על מכשיר הסטודנט) |
| **שכבה 3: Cloud Social & Multiplayer DB** | [Supabase Free Tier](https://selfhost.dev/blog/supabase-vs-firebase-2026/) (PostgreSQL \+ Realtime WebSockets) | שורות קומפקטיות בלבד: profiles (\~180B), course\_mastery (\~220B לקורס שלם ב-JSONB\!), friendships (\~90B) ו-duel\_matches (\~260B). | שאילתת sync\_player\_batch אחת בלבד בסיום שלב\! | **\$0.00** (500MB SQL \= מעל 2,000,000 רשומות \+ 50,000 MAU) |

## **2\. מתמטיקת הקיבולת של 500MB ב-Supabase Free Tier**

> * **פרופיל שחקן (public.profiles)**: שורה אחת לכל סטודנט (\~180 בייטים).  
> * **שליטה בקורס (public.course\_mastery)**: במקום לשמור שורה נפרדת לכל תת-פרק (מה שהיה מכפיל את כמות השורות פי 40), אנו שומרים **שורה אחת בלבד לכל קורס של סטודנט** עם עמודת chapters\_json JSONB קומפקטית (למשל {"1.1":3,"1.2":3,"2.3":2}) שתופסת כ-220 בייטים בלבד\!  
> * **חישוב ל-10,000 סטודנטים פעילים של האו"פ**: גם אם כל סטודנט לומד 3 קורסים במקביל, מחזיק 4 חברים ומשחק דו-קרבות שבועיים, סך הנפח של שחקן הוא כ-1.6KB בלבד — כלומר 10,000 סטודנטים תופסים **16MB בלבד מתוך 500MB החינמיים (3.2% ניצולת\!)**.

## **3\. פתרון קונפליקטים דטרמיניסטי (CRDT Monotonic Max Merge)**

כאשר הסטודנט מתרגל באופליין גם בסמארטפון האנדרואיד וגם בלפטופ Windows 11, פונקציית ה-SQL public.merge\_chapters\_max\_stars(old\_json, new\_json) ממזגת אוטומטית את מפת הכוכבים על ידי בחירת הערך המקסימלי MAX(old\_stars, new\_stars) לכל תת-פרק, כך שלעולם לא נדרסת התקדמות קיימת.