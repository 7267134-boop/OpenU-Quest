# **02 — ארכיטקטורת דאטה-בייס חינמית (Offline-First \+ Multiplayer), שפות תכנות ותשתית Tech Stack**

# **1\. החלטת הארכיטקט: למה ארכיטקטורה היברידית (Local-First \+ Cloud Sync) היא הסוד לעלות \$0?**

כאשר מתכננים אפליקציית לימוד שצריכה להיות **חינמית לחלוטין לשחקנים** ובו-זמנית **לעלות \$0 למפתח** (גם אם יהיו אלפי סטודנטים מהאוניברסיטה הפתוחה שנכנסים לתרגל כל יום לפני מבחן), אסור לעשות את הטעות הנפוצה של שמירת כל שאלה, כל סיכום וכל לחיצה בתוך דאטה-בייס בענן (כמו Firebase Firestore).

כפי שעולה מ-[ניתוח העלויות של Supabase מול Firebase לשנת 2026 ב-Activepieces](https://www.activepieces.com/blog/supabase-vs-firebase-pricing-and-overages-in-2026) ומ-[השוואת ה-Free Tiers לשנת 2026 ב-Digital Applied](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide), מודל תמחור לפי קריאות (Per-Read Pricing ב-Firestore) עלול ליצור חיובים מפתיעים כאשר אלפי משתמשים טוענים מאות כרטיסיות ושאלות בכל סשן.

לכן, אנו בונים **ארכיטקטורת Data תלת-שכבתית חכמה (3-Tier Zero-Cost Data Architecture)**:

## **שכבה 1: Static Content CDN (עלות: \$0 לנצח — Cloudflare Pages / GitHub)**

* **מה יושב כאן?** כל התוכן הקבוע של הקורסים: טקסטי הסיכום של הפרקים ותתי-הפרקים, שאלות אמריקאיות, הגדרות שלבי המשחקים, איורים ודיאגרמות SVG.  
* **איך זה עובד?** כל קורס (למשל `course_20594_os`) ארוז כקובצי JSON סטטיים קלים מאוד (בגודל של 150KB–400KB לקורס שלם אחרי דחיסת Gzip/Brotli) שיושבים ב-Cloudflare Pages (שכבר משמש את אתרי הסיכום של יאיר עם תעבורה בלתי מוגבלת בחינם) או ארוזים ישירות בתוך קובץ ה-APK של האפליקציה.  
* **משמעות כלכלית:** 0 קריאות לדאטה-בייס בענן בעת טעינת שיעור או משחק\!

## **שכבה 2: Local Offline-First Database במכשיר (עלות: \$0 — IndexedDB עם Dexie.js / SQLite)**

* **מה יושב כאן?** כל ההתקדמות האישית של הסטודנט בזמן אמת: אילו תתי-פרקים נפתחו, ציוני כוכבים בכל שלב (1–3 כוכבים), היסטוריית תשובות, ונתוני אלגוריתם השינון המרווח [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler) לכל מושג וכרטיסייה.  
* **איזו טכנולוגיה?** ספריית [Dexie.js](https://github.com/dexie/Dexie.js/blob/master/README.md) (מעטפת מודרנית וקלה מעל `IndexedDB` המובנה בכל דפדפן ובכל WebView באנדרואיד) או `@capacitor-community/sqlite` באפליקציית [Capacitor](https://capacitorjs.com/).  
* **יתרון אדיר:** האפליקציה עובדת ב-**100% Offline** (באוטובוס, ברכבת, במילואים או בכיתה ללא קליטה) במהירות תגובה של 0 מילי-שניות\!

## **שכבה 3: Cloud Social & Multiplayer Database (עלות: \$0 — Supabase Free Tier PostgreSQL)**

* **מה יושב כאן?** אך ורק נתוני המשתמש הקלים והחברתיים: פרופיל שחקן (`xp`, `streak_days`, `level`), טבלת חברים (`friendships`), טבלת מובילים שבועית (`leaderboards`), וחדרי דו-קרב בזמן אמת (`duel_rooms`).  
* **למה [Supabase](https://selfhost.dev/blog/supabase-vs-firebase-2026/) ולא Firebase?**  
  1. **PostgreSQL אמיתי (SQL מלא)**: יאיר שולט היטב ב-SQL וב-PostgreSQL. ב-Supabase מקבלים מסד נתונים PostgreSQL מלא עם יכולת לכתוב שאילתות `JOIN`, אינדקסים, ופונקציות RPC לחישוב דירוג שבועי בקלות ([Internative Comparison](https://internative.net/insights/blog/supabase-vs-firebase-2026)).  
  2. **מכסה חינמית נדיבה ומוגנת**: המסלול החינמי (\$0/חודש) של Supabase נותן **500MB של אחסון שורות SQL** ו-**50,000 משתמשים פעילים בחודש (MAU)** ([Digital Applied Guide](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide)). מכיוון שכל שורת משתמש/ציון תופסת כ-200 בייטים בלבד (כי תוכן הקורס יושב ב-JSON סטטי ולא ב-DB\!), **500MB מספיקים ליותר מ-2,000,000 רשומות של ציונים ושחקנים בחינם לגמרי\!**  
  3. **סנכרון חסכוני (Debounced Batch Sync)**: האפליקציה מסנכרנת את ה-XP והרצף ל-Supabase רק בסיום שלב (פעם ב-3–5 דקות) בשאילתת `UPSERT` אחת ויחידה.

# **2\. טבלת השוואת ה-Tech Stack המומלץ (מותאם ליכולות של יאיר קורצמן)**

| רכיב במערכת | הטכנולוגיה המומלצת | חלופות שנפסלו ולמה | למה זו הבחירה המנצחת עבורנו? |
| ----: | ----- | ----- | ----- |
| **שפת ליבה ו-UI** | **HTML5 \+ Tailwind CSS \+ JavaScript / TypeScript** (אופציונלי עם React/Vite) | Flutter (Dart) או Kotlin Native | כל אתרי הסיכום של יאיר ב-[מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) כבר כתובים ב-HTML5, Tailwind CSS ו-JavaScript עם תמיכה מושלמת ב-RTL, Heebo ו-MathJax/KaTeX. שימוש ב-Web Stack מאפשר למחזר 100% מהנכסים הקיימים ולרוץ גם כאתר וגם כאפליקציית אנדרואיד מאותו קוד\! |
| **מעטפת אנדרואיד (Android Wrapper)** | [**Capacitor**](https://capacitorjs.com/) או [**Bubblewrap TWA**](https://github.com/chromeos/pwa-play-billing/blob/main/README.md) | React Native או Unity 3D | Unity כבד מאוד (100MB+), זולל סוללה ומסבך תצוגת טקסט עברי ונוסחאות מתמטיות. Capacitor ו-TWA עוטפים את אפליקציית ה-Web לקובץ APK/AAB קל (פחות מ-5MB) עם גישה לרטט (Haptics), התראות מקומיות ועבודה אופליין ([Capacitor Docs](https://capacitorjs.com/docs/getting-started)). |
| **מנוע משחקים 2D ואינטראקציה** | **HTML5 Canvas \+ Vanilla JS / [Phaser](https://docs.phaser.io/)** | מנועי 3D כבדים | ל-80% מהמשחקים (מיון תהליכים, פאזל MMU, בחירת שורת קוד ב-Deadlock, כרטיסיות מתהפכות) שילוב של DOM \+ CSS Animations \+ Canvas 2D הוא הכי חד, נגיש ומהיר בנייד. למשחקי ארקייד (כמו מעלית הדיסק או הגנת הקרנל) משלבים מודול [Phaser](https://phaser.io/download) קל. |
| **דאטה-בייס מקומי (Offline)** | [**Dexie.js**](https://github.com/dexie/Dexie.js/blob/master/README.md) **(IndexedDB)** | `localStorage` בלבד | ל-`localStorage` יש מגבלת 5MB והוא חוסם את ה-Main Thread. `IndexedDB` עם Dexie מאפשר לשמור עשרות קורסים שלמים, אלפי כרטיסיות FSRS ולוגים אסינכרונית ללא הגבלה. |
| **דאטה-בייס ענן וחברים (Online)** | [**Supabase**](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide) **(PostgreSQL \+ Realtime)** | Firebase או שרת VPS בתשלום | חינמי (\$0), מבוסס SQL מוכר, כולל Google Sign-In מובנה, Row Level Security (RLS) לאבטחה, ו-Realtime Channels לקרבות 1v1 בין חברים לקורס. |

# **3\. איך עובד מנגנון השיתוף, החברים והתחרות (Social & Multiplayer) בחינם?**

ביקשת שאם יש אופציה חינמית לשיתוף בין שחקנים, צבירה וחברות — שנתכנן אותה מהיסוד. כך בדיוק היא עובדת ב-Supabase בעלות \$0:

1. **כניסה ללא חיכוך (Anonymous-First \+ Optional Google Login)**:  
   * הסטודנט מוריד את האפליקציה ומתחיל לשחק מיד **ללא חובת הרשמה** (הכל נשמר מקומית ב-Dexie.js).  
   * ברגע שהוא רוצה להופיע בטבלת המובילים של הקורס, לגבות את ההתקדמות לענן או להוסיף חברים, הוא לוחץ "התחבר עם Google" (Supabase Auth חינם עד 50,000 משתמשים פעילים בחודש).  
2. **קבוצות לימוד וליגות לפי קורס וסמסטר (Course Semester Leagues)**:  
   * כל סטודנט בוחר את הסמסטר שלו (למשל `2027A - מערכות הפעלה 20594`).  
   * טבלת המובילים מציגה את 30 הסטודנטים בקבוצה שלו לפי XP שבועי שנצבר מהשלמת תתי-פרקים, משחקים ומבחנים.  
3. **חברות וקודי הזמנה (Friend Codes & Study Buddies)**:  
   * לכל שחקן יש קוד קצר (למשל `YAIR-20594`). הוספת חבר מאפשרת לראות את ה-Streak שלו, לשלוח לו "דחיפת עידוד" (Nudge) אם הוא עוד לא תרגל היום, ולהשוות אחוזי שליטה ב-9 הפרקים.  
4. **דו-קרב סינכרוני או אסינכרוני (1v1 Kernel Duel)**:  
   * **מצב אסינכרוני (חוסך 95% ממשאבי השרת)**: שחקן א' לוחץ "אתגר חבר על פרק 6 (Deadlock)", פותר 5 שאלות מהירות ב-60 שניות, והתוצאה שלו (זמן \+ דיוק לכל שאלה) נשמרת בשורה אחת בטבלת `duels`. שחקן ב' מקבל התראה, פותר את אותן 5 שאלות כשנוח לו, ובכל שאלה רואה בזמן אמת מתי שחקן א' ענה ("Ghost Replay"\!). זה מרגיש כמו משחק חי לגמרי, אבל צורך רק 2 כתיבות קטנות לדאטה-בייס\!  
   * **מצב סינכרוני חי (Supabase Broadcast)**: כששני חברים מחוברים יחד, הם פותחים חדר ב-Supabase Realtime Broadcast (עובר ב-WebSockets בזיכרון ללא כתיבה לדיסק) ומתחרים ראש בראש בזמן אמת.

