# **00B — מפרט הנדסי מלא של מעטפת הליבה (Root App Shell), מנהל המצב הגלובלי, נתב המסכים וקטלוג הקורסים**

מסמך זה משלים את [00A — תוכנית האב הארכיטקטונית המאוחדת](https://docs.google.com/document/d/1NYm72cbb45BHqg03IH1Qr5n7stWyIJY_JKe2QfZHXQ0/edit) בתוך [תיקייה 00 (00\_Master\_Architecture\_And\_Core\_App\_Shell)](https://drive.google.com/drive/folders/1KQJSd8vyiZSa_l8deiMvQP_kkpp1N7zK) תחת [תיקיית הארכיטקטורה הראשית של OpenU Quest](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0), ומתעד את קובצי השורש של האפליקציה וממשקי התקשורת שלהם מול [אתר הסיכום של קורס מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH).

# **1\. אינדקס 12 קובצי הליבה בתיקייה 00 ב-Google Drive**

| שם הקובץ בתיקייה 00 | קישור ישיר ב-Google Drive | תפקיד הנדסי במעטפת האפליקציה |
| ----- | ----: | ----: |
| `00A_תוכנית_האב_הארכיטקטונית_המאוחדת` | פתח מסמך 00A | תוכנית האב המאוחדת ומטריצת האינטגרציה של תיקיות 00–06. |
| `00B_מפרט_הנדסי_מלא_של_מעטפת_הליבה` | פתח מסמך 00B | מפרט ה-App Shell, ה-Router, ה-State Store וקטלוג הקורסים. |
| `OpenU_Quest_00_Master_Command_And_Game_Portal` | פתח פורטל מאסטר | אפליקציית ה-SPA האינטראקטיבית המלאה המאחדת את מפת 9 העולמות, 10 מנועי המשחק, FSRS ודו-קרב 1v1. |
| `OpenU_Quest_Folder_00_Master_Core_Package.zip` | הורד חבילת ZIP מלאה | ארכיון ZIP הכולל את כל קובצי השורש והאפליקציה של תיקייה 00\. |
| `00_index.html` | פתח קובץ | מעטפת ה-HTML5 הראשית (RTL, Heebo, JetBrains Mono, KaTeX 0.16.11 BiDi-safe, Tailwind CSS). |
| `00_main.js` | פתח קובץ | נקודת הכניסה הראשית (`src/main.js`) המאתחלת את ה-Service Worker, מסד הנתונים ב-[Dexie.js](https://github.com/dexie/Dexie.js/blob/master/README.md) וקטלוג הקורסים. |
| `00_app.router.js` | פתח קובץ | נתב ה-Hash וה-Deep Links (`#/map`, `#/arena`, `#/fsrs`, `#/social`, `#/arch`, `#/code`). |
| `00_state.store.js` | פתח קובץ | מנהל המצב הגלובלי המממש מיזוג כוכבים מונוטוני (CRDT Max Merge), לבבות חכמים ותור Outbox ל-[Supabase](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide). |
| `00_package.json` | פתח קובץ | הגדרת תלויות הפרויקט ופקודות הבנייה ל-Vite ול-[Capacitor](https://capacitorjs.com/docs/getting-started). |
| `00_vite.config.js` | פתח קובץ | הגדרות ה-Bundler של Vite לפיצול Chunks ואירוח סטטי ב-Cloudflare Pages. |
| `00_capacitor.config.json` | פתח קובץ | הגדרות מעטפת האנדרואיד (`il.ac.openu.yair.quest`), רטט והתראות מקומיות. |
| `00_manifest.webmanifest` | פתח קובץ | קובץ ה-PWA התקני להתקנה ישירה מהדפדפן ולעטיפת [Bubblewrap TWA](https://github.com/chromeos/pwa-play-billing/blob/main/README.md). |
| `00_catalog.courses.json` | פתח קובץ | קטלוג הקורסים הרב-קורסי המחבר את 20594, 20109, 20474, 20940 ו-20582. |
| `00_20594_os_course.manifest.json` | פתח קובץ | מניפסט 9 העולמות, 35 תתי-הפרקים ומאגרי השאלות של קורס מערכות הפעלה 20594\. |

# **2\. זרימת האירועים במעטפת האפליקציה (End-to-End Event Lifecycle)**

1. **אתחול ללא חיכוך (0ms Anonymous-First Startup)**  
   בעת פתיחת `00_index.html`, הקובץ `00_main.js` טוען את הפרופיל המקומי מ-IndexedDB, רושם את `service-worker.js` לעבודה ב-100% אופליין, ומציג את מסך מפת 9 העולמות (`MapScreen`).  
2. **למידה ב-3 מצבים והפעלת מנוע המשחק**  
   בחירת כל תת-פרק מציגה כרטיסיות מיקרו-לימוד ב-3 מצבים (`בגובה העיניים`, `הגדרה פורמלית`, `דגש למבחן`) עם דיאגרמת SVG על רקע לבן נקי (`#ffffff`), ומזריקה את אובייקט ה-JSON של השלב אל אחד מ-10 מנועי המשחק ב-`GameArena`.  
3. **טיפול בטעויות, FSRS וחילוץ לבבות חכם**  
   טעות בשלב משחק מתזמנת אוטומטית את המושג במנוע [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler) למועד שבו סבירות השליפה יורדת ל-90%. אם הסטודנט מאבד את כל 5 הלבבות, נפתח אוטומטית מיני-משחק חילוץ מהיר (Smart Shield Recovery) המחזיר 5/5 לבבות ללא חסימת הלמידה.  
4. **סנכרון אצווה חסכוני לענן (Debounced Batch Sync)**  
   בסיום שלב, `00_state.store.js` שומר את הכוכבים ב-Dexie.js לפי כלל מקסימום מונוטוני (`MAX(old_stars, new_stars)`) ומוסיף רשומה לתור `syncQueue`, המשודרת בבקשת RPC בודדת (`sync_player_batch`) אל Supabase.

