# **01B — מפרט יישום הנדסי ופסיכולוגי מלא: 28 פלטפורמות, מודל ה-Hook, אלגוריתם FSRS v5, מנוע הגיימיפיקציה ומסע עולם 1 (20594)**

מסמך זה מהווה את מפרט היישום ההנדסי המלא של **תיקייה 01** ([01\_Market\_Research\_28\_Apps\_And\_Gamification\_Psychology](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t)) בתוך ארכיטקטורת-העל של [OpenU Quest](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0), בהתאם ל-[תוכנית האב הארכיטקטונית 00](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit), למסמך המחקר [01\_ניתוח\_עומק\_28\_פלטפורמות\_לימוד\_ופסיכולוגיית\_גיימיפיקציה](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit) ולסינתזה המשולבת עם תיקיות [02 Tech Stack & Supabase](https://docs.google.com/document/d/1c2LUT_R3ygX9srro__xRWIvl_UrD7YAkVbeoAYFK9zs/edit), [03 Modular File System](https://docs.google.com/document/d/1YNCJ2QOhUm9dU1GwCvTePJXxMkTDRrLQucJRgbJPAuU/edit), [04 Game Engines & 20594 Quest Design](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit), [05 Android Build Pipeline](https://docs.google.com/document/d/17nSJPFy0YW4AmEQ20td8wQqriuNKZISqvIpaWkV8uOI/edit) ו-[06 Schemas & HTML-to-Quest Parser](https://docs.google.com/document/d/17NZ2u_X1WlZ605Kp5wSldXEvKoznlWEMp-54zxP6MZE/edit).

## **1\. ארבעת עמודי התווך של הפסיכולוגיה המשחקית ומודל ה-Hook**

> 1. **פירוק אטומי ל-3 מצבי למידה (Micro-Chunking & 3-Mode Progressive Disclosure — StudyModal.view.js)**: פירוק כל פרק בקורס [מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) לצמתים (Nodes) של 3–5 דקות. כל צומת נפתח בכרטיסיית מיקרו-הסבר של 4–8 שורות בשלושה מצבים: *בגובה העיניים (eyelevel)*, *הגדרה פורמלית (formal)*, ו-*דגשים ומלכודות למבחן (exam\_tip)*, בליווי כפתור **"קפוץ לפסקה באתר הסיכום"** (בהשראת [RemNote](https://www.remnote.com/blog/spaced-repetition-algorithms)) המקשר ישירות אל [chapter\_1.html](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk).  
> 2. **לולאת משוב מיידית וסינתיסייזר קולי בפחות מ-100ms (audio.haptics.js)**: הפקת צלילים הרמוניים פרוצדורלית באמצעות Web Audio API (אפס קובצי MP3 חיצוניים, 0KB תקורת רשת) לאישור תשובה נכונה (C5-E5-G5), מכפיל רצף (Arpeggio Shift), שגיאת הרשאה/Trap (Sawtooth 174Hz→130Hz), שחזור מגן ופגיעה בבוס, לצד רטט מובייל ב-[Capacitor Haptics](https://capacitorjs.com/docs/getting-started).  
> 3. **שימור התנהגותי הוגן ולבבות חכמים ללא חומות תשלום (gamification.engine.js)**: רצף למידה יומי (Daily Streak \+ Streak Freeze), מכפילי קומבו (x1.5, x2, x3, x5), ליגות שבועיות ב-[Supabase](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide) (Bronze → Silver → Gold → Kernel Master), ומנגנון **5 לבבות חכמים (Smart Hearts)**: איבוד כל הלבבות מפעיל אוטומטית **"מיני-משחק חילוץ מהיר" (Shield Recovery Mini-Game)** של 60 שניות על מושגי יסוד שמחזיר 5/5 לבבות בחינם.  
> 4. **אלגוריתם שינון מרווח מהדור החדש FSRS v4.5/v5 (fsrs.scheduler.js)**: מבוסס על [מאגר הקוד הפתוח של FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler) ועל [בנצ'מרק FSRS של Anki](https://github.com/ankitects/fsrs-benchmark). ממדל לכל מושג ושאלה שלושה משתנים עצמאיים: קושי **D ∈ \[1, 10\]**, יציבות הזיכרון בימים **S (Stability)**, וסבירות השליפה כרגע **R(t, S) \= (1 \+ (19/81) · (t / S))^(-0.5)**. כאשר R יורד ל-90% (בדיוק ב-t \= S ימים), המושג מתוזמן אוטומטית ל**"תיבת החזרה היומית" (Daily Boss Review)**.

## **2\. מפת החום של 5 מצבי השליטה בקורס (5-State OS Mastery Heatmap)**

בהשראת [Memrise](https://www.memrise.com/) ו-[Brainscape](https://www.brainscape.com/), כל תת-פרק וכרטיסיית FSRS מקבלים דירוג ויזואלי חי המותאם למצבי התהליך במערכות הפעלה:

> * **⚪ New (אפור)**: טרם נלמד (S \= 0).  
> * **🟠 Blocked / Needs Review (כתום-אדום)**: סבירות שליפה R \< 85% או שגיאה אחרונה במשחק — נכנס אוטומטית לתיבת החזרה היומית.  
> * **🟡 Ready (צהוב-ענבר)**: נלמד ראשונית (1 \< S \< 7 ימים).  
> * **🟢 Running (ירוק-אזמרגד)**: שליטה פעילה ויציבה (S ≥ 7 ימים ו-R ≥ 90%).  
> * **🔵 Kernel Master (כחול-רויאל)**: שליטה ארוכת-טווח מוכנה למבחן (S ≥ 21 ימים \+ ניצחון בבוס הפרק).

## **3\. אינדקס הקבצים והמודולים שנוצרו בתיקייה 01**

> 1. openu\_quest\_01\_gamification\_and\_fsrs\_lab.html — אפליקציית ה-Web והסימולטור האינטראקטיבי המאוחד של תיקייה 01 (מטריצת 28 הפלטפורמות, מעבדת FSRS v5 חיה עם גרף עקומת השכחה, סינתיסייזר קולי ב-Web Audio API, משחקון חילוץ לבבות ב-60 שניות, ומסע עולם 1 המלא לקורס מערכות הפעלה 20594).  
> 2. openu\_quest\_01\_psychology\_and\_fsrs\_pack.zip — ארכיון ה-ZIP המלא של כלל קובצי הקוד והנתונים של תיקייה 01\.  
> 3. fsrs.scheduler.js — מימוש מלא של אלגוריתם FSRS-4.5/v5 (מודל DSR, חישוב מרווחים, תור Daily Boss Review וסיווג מפת חום).  
> 4. gamification.engine.js — מנוע הגיימיפיקציה (XP, דרגות שחקן, מכפילי קומבו, רצף יומי \+ הקפאות רצף, 5 לבבות חכמים \+ משחקון חילוץ, וליגות שבועיות).  
> 5. audio.haptics.js — סינתיסייזר סאונד פרוצדורלי ב-Web Audio API ומשוב רטט ב-Capacitor Haptics.  
> 6. platforms\_28\_benchmark\_and\_psychology.json — מסד הנתונים המובנה ב-JSON של 28 הפלטפורמות ו-4 עמודי התווך הפסיכולוגיים.  
> 7. ch01\_intro.quest.json — חבילת הקווסט המלאה של **עולם 1 (פרק 1: מבוא למערכות הפעלה — קורס 20594\)** שחולצה מתוך [chapter\_1.html](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk) ו-[american\_question.html](https://drive.google.com/file/d/1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF/view?usp=drivesdk) (תתי-פרקים 1.1–1.4, כרטיסיות 3-מצבים, שלבי משחק G06, G03, G08, G07 וקרב בוס G10).