# 🚀 OpenU Quest — תוכנית-על גל 5 (Wave 5): 15 פרומפטים עצמאיים ומקבילים להשלמת מאסטר v5.0 והרחבה רב-קורסית מלאה

---

## 📊 חלק א': דוח בקרת איכות, מיזוג גל 4 (v4.1) וסידור התיקיות ב-Google Drive

### 1. מה התגלה בביקורת העומק של גל 4 ומה תוקן ומוזג כעת אוטומטית לגרסת `v4.1 Complete`?
בבדיקה כירורגית של כל הקבצים והשיחות שרצו בגל 4 אותרו **4 פערים קריטיים שנבעו מריצה מקבילית לא-מסונכרנת**, וכולם **טופלו ומוזגו כעת** לתוך גרסת המאסטר המאוחדת החדשה בשלב 3:
1. **מיזוג חבילות התוכן הספירליות שהסתיימו באיחור (פרקים 4–10)**:
   - סוכן 15 (`wave4_ultimate_fusion_builder.py`) סיים לרוץ בשעה `08:53Z`, בעוד שסוכן 04 (`spiral_units_ch04_ch05_ch06.bundle.json`, בגודל `1.29MB` עם **85 ביסים ספירליים ו-255 שאלות**) סיים ב-`09:11Z`, וסוכן 05 (`spiral_units_ch07_ch08_ch09_ch10.bundle.json`, בגודל `3.00MB` עם **110 ביסים ספירליים ו-330 שאלות**) סיים ב-`09:26Z`.
   - בנוסף, סוכנים 04 ו-05 שמרו את 4 הקולות (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip`) ישירות על אובייקט ה-`beat`, בעוד שה-HTML חיפש אותם תחת `beat.voices`.
   - **התיקון שבוצע כעת (`v4.1`)**: ביצענו נרמול סכמה מלא ומיזגנו את שתי החבילות הענקיות לתוך אפליקציית המאסטר. כעת יש באפליקציה **285 ביסים ספירליים ו-855 שאלות ספירליות ב-3 דרגות עומק** לאורך 61 תתי-הפרקים!
2. **החלפת ה-Stub של מנוע הספירלה במנוע המלא של סוכן 02 (`324KB`)**:
   - בגרסה מ-`08:53Z` הוטמע קובץ דמה קצר (`2.1KB`) של `spiral_interleaved_learning_engine.module.js`. כעת הוטמע במקומו המנוע המלא שבנה סוכן 02 (`1dHNP1hvYr_e5SxsmLfxyivQdYuKa9Lo7`, בגודל `324,460` בתים) הכולל את `SpiralRetrievalScheduler`, `HotRetryQueue`, `delayedTier2Queue` ו-`BeatReadingTimeCalculator`.
3. **תיקון מיפוי השדות בקטלוג 7 הקורסים (`courses_catalog_v4.bundle.json`)**:
   - תוקן המיפוי של `courseNumber`, `stats.chaptersCount`, `stats.subchaptersCount` ו-`pilotSpiralUnit`, כך שבלשונית **7 קורסים** מוצגים כעת כל 7 הקורסים (`20594`, `20109`, `20474`, `20551`, `20906`, `20905`, `20940`) עם מספרי הפרקים, תתי-הפרקים ויחידות הפיילוט ללא שום `undefined`.
4. **ניקוי וסידור התיקיות ב-Google Drive**:
   - כל קובצי ה-Google Docs שנוצרו בטעות מהמרה אוטומטית של קובצי HTML וכל גרסאות הביניים הכפולות הועברו לתיקיית ארכיון ייעודית: `99_Archive_Duplicates_And_AutoConverted_Docs` (`1-jRxYosM-xtNFaxymcDPh2pKUe7aZIWH`).
   - הוקמה תיקיית יעד נקייה ומסודרת עבור **גל 5**: `10_Wave5_Ultimate_Mastery_And_MultiCourse_Outputs` (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`) תחת תיקיית שלב 2 (`1F6tMrqmZ64-swHdwQnLo9rxMZcDKsRzn`).

---

### 2. מיפוי הקבצים המאומתים והנקיים ב-Google Drive (נכון לעכשיו)

* **תיקיית שלב 3 — אפליקציית המאסטר המאוחדת (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`)**:
  * `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (מזהה: `16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E` | גודל: `5.35MB` — **אפליקציית המאסטר המאוחדת v4.1 לאחר מיזוג 285 הביסים, 855 השאלות הספירליות, 10 משחקי ה-Canvas ב-60FPS, מנוע ה-DSP, אמולטור ה-AST וקטלוג 7 הקורסים**).
  * `OpenU_Quest_v4_1_Complete_Production_Release.zip` (מזהה: `1QpyZ1N4cmlpUQJS7olq0aWhjrOmNmBzc` | גודל: `5.20MB` — חבילת ההפצה המלאה כולל `www/index.html`, דוח ה-QA וסקריפט הבנייה).
* **תיקיית גל 4 הנקייה (`09_Wave4_Ultimate_70_Upgrades_Outputs` — מזהה: `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
  * **סוכן 01 (דמויות Nano-Banana חתוכות ב-RGBA)**: `nano_banana_characters_pack.module.js` (`1ocrbmZq_lvsTUKfU2VpEfACoid96a17h`, `1.10MB`), `characters_cutout_sprites.bundle.json` (`1m3LuMVHZFY-fYjpIw9WFTT7KDWYICMz1`, `1.07MB`), `Agent_01_Nano_Banana_Characters_Pack.zip` (`1ImUqjtgRNgy9mx6flcQLsMGgIwXHNYbo`, `7.35MB`), `nano_banana_showcase.html` (`14iWozqdZ45QiFbvW_7h3aqUsCfHXlJBp`).
  * **סוכן 02 (מנוע הלמידה הספירלי)**: `spiral_interleaved_learning_engine.module.js` (`1dHNP1hvYr_e5SxsmLfxyivQdYuKa9Lo7`, `324KB`), `spiral_engine_demo.html` (`1La55FvOhgEfVQ4GuPJ8imBQJC99JExz4`, `405KB`).
  * **סוכן 04 (ביסים ספירליים פרקים 4–6)**: `spiral_units_ch04_ch05_ch06.bundle.json` (`1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D`, `1.29MB` — 85 ביסים ו-255 שאלות), `spiral_ch04_06_preview.html` (`1Kh9EVQA6oUyGsJZyoM-viLT-RGzyRVcN`, `1.18MB`).
  * **סוכן 05 (ביסים ספירליים פרקים 7–10)**: `spiral_units_ch07_ch08_ch09_ch10.bundle.json` (`1BlaWvR5lUEWeqEqVDUWr0JR2UrDIG9s1`, `3.00MB` — 110 ביסים ו-330 שאלות), `spiral_ch07_10_preview.html` (`1EfogGiPzmNhyBAWq5qlAYjJOFpKxr63k`, `1.50MB`).
  * **סוכנים 06–10 (10 משחקי סיום פרק ב-60FPS Canvas 2D)**:
    * `canvas_games_ch01_ch02.module.js` (`1DomSjD38q5kFkE-whfMxmIw1zHb7t8WI`, `66.5KB`)
    * `canvas_games_ch03_ch04.module.js` (`1nlfLwMEGKL5f8gShcrnoX75LeXDODGzZ`, `46.6KB`)
    * `canvas_games_ch05_ch06.module.js` (`1Xq3SoXYiEGN_aMqiWOxj-pkvBpDatSW1`, `61.9KB`)
    * `canvas_games_ch07_ch08.module.js` (`1gj1kjxmUJ0PLwIK2Nirc-xX63tYlrhMW`, `57.2KB`) + `Agent_09_Canvas_Games_Ch07_Ch08_Pack.zip` (`1P520Dg2tXbE0mL5WGqPj3hkJwHXpTw3X`)
    * `canvas_games_ch09_ch10.module.js` (`1iOX1HhbQdPG5fw4NBzTZQ7Q-aTY30cqb`, `50.8KB`)
  * **סוכן 11 (10 אנימציות Manim + 3 מעבדות תלת-ממד)**: `manim_animations_and_3d_labs.module.js` (`1cXkcPswhN4Ti_sK1ohoOO-zHt3xFzSCd`, `1.16MB`), `manim_10_animations_base64.bundle.json` (`1Uml74jZSfd5xR27VJCVh6T2J2VAf46YH`, `1.15MB`), `manim_3d_showcase.html` (`1xIcJe05ABq2PIzTjIaZSNGAwcYQUNcLG`, `1.17MB`).
  * **סוכן 12 (אולפן סינתזת FM/DSP והאנשה קולית)**: `dsp_sonification_and_music.module.js` (`1-YATXNwY8D8NS9jXQ495CiF30Ii7QzqK`, `60.2KB`), `dsp_audio_lab.html` (`1PG30P75y6MyAE0COsSzrxq0TXM9Y1IAf`, `86.4KB`).
  * **סוכן 13 (אמולטור AST ל-C/POSIX/xv6 ודו-קרב קרנל)**: `live_posix_xv6_ast_emulator.module.js` (`1uQyYL3UrmfHB9ue40fiYzLwWqteuk4lY`, `117.4KB`), `posix_xv6_emulator_demo.html` (`10oVg1qScpukIiVu8X4xybvr4csHxOntJ`, `146.6KB`).
  * **סוכן 14 (קטלוג 7 קורסים ו-ETL אוניברסלי)**: `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`, `83.9KB`), `multi_course_hub_and_responsive_shell.module.js` (`1YhnRCIjC3QrRvRg_Ucyjs8Umx6GOduL0`, `39.6KB`), `universal_course_to_spiral_etl.py` (`1E7ssO8T-v10iAzvbtOEHWv8gjcERo8JT`, `17.6KB`), `multi_course_demo.html` (`1V7Zu746DA6OvxNBkLPoddPuE8K0ddvm7`, `129KB`).
  * **סוכן 15 (אינטגרציה ובקרת איכות ויזואלית)**: `wave4_ultimate_fusion_builder.py` (`1iSSayNA2OZnf3CQwwlueqG_fL48TCJGG`, `60.9KB`), `WAVE4_1_COMPLETE_285_BEATS_QA_REPORT.json` (`1yD4kSZnHXo4DZjARLQsnG_568kI_79pC`), `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (`1_HEnrSFCrBie_3-8ac6ZoDBgEWariMvb`, `5.35MB`).
* **תיקיית היעד החדשה לגל 5 (`10_Wave5_Ultimate_Mastery_And_MultiCourse_Outputs` — מזהה: `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`)**.

---

### 3. מה חסר עדיין להשלמה של 100% וכיצד גל 5 (15 סוכנים במקביל) משלים את המערכת לקצה?
1. **השלמת חבילת הביסים הספירליים המאוזנת לפרקים 1, 2 ו-3 (סוכן 01 בגל 5)**: בגל 4 סוכן 03 (שעבד על פרקים 1–3) נתקע בשלב המיניפיקציה האחרון ולא העלה את `spiral_units_ch01_ch02_ch03.bundle.json`, ולכן ב-`v4.1` פרקים 1–3 משתמשים בחלוקה אוטומטית שבה הביס הראשון ארוך מדי והביסים 2–5 קצרים. סוכן 01 בגל 5 יבנה את חבילת העומק המלאה והמאוזנת ל-18 תתי-הפרקים של פרקים 1–3 בדיוק ברמה של סוכנים 04 ו-05!
2. **שדרוג השאלות הספירליות מ-MCQ רגיל ל-6 סוגי אינטראקציות מגע בסגנון Duolingo/Brilliant (סוכן 02 בגל 5)**: השלמת פקודות קוד בלחיצה (`Tap-to-Fill`), מיון בגרירה/לחיצה (`Drag/Tap Bucket Sort`), החלקת כרטיסי בינארי (`Kernel vs User Swipe`), מעקב אוגרים חי, חיבור זוגות, ומגירת תיקון שגיאות מונפשת עם אביטל ויאיר.
3. **פתרון אינטראקטיבי מלא ל-36 מועדי הבחינות + מחולל שאלות מבחן פרמטרי אינסופי (סוכן 03 בגל 5)**: כרגע לשונית `מבחנים` ב-`v4.1` מציגה כרטיס תקציר בלבד לכל מועד. סוכן 03 יהפוך את כל 36 המועדים (`2020א–2026ב`) לזירת פתרון שלב-אחר-שלב סעיף-אחר-סעיף + מחולל פרוצדורלי שמגריל אינסוף וריאציות מתמטיות חדשות עם פתרון מלא!
4. **פיתוח תוכן ספירלי, סימולציות לבנות ומשחקי Canvas ל-6 הקורסים הנוספים באו"פ (סוכנים 04–08 בגל 5)**: כרגע ל-6 הקורסים הנוספים (`20109` אלגברה לינארית 1, `20474` אינפי 1, `20551` בינה מלאכותית, `20940` אבטחת המרחב המקוון, `20905` שפות תכנות, `20906` תכנות מונחה עצמים) יש בקטלוג רק יחידת פיילוט בודדת. סוכנים 04–08 יבנו להם חבילות תוכן ספירליות, סימולציות `#ffffff` ומשחקי Canvas!
5. **בקר ארקייד מאוחד ל-10 משחקי ה-Canvas (סוכן 09), סימולציות מסונכרנות-ביס ומחשבונים חיים (סוכן 10), קומיקס ודיאלוגים מונפשים בין פרקים (סוכן 11), ווידג'ט מנטור AI חכם מבוסס חיפוש אופליין (סוכן 12), ליגות ומפת מסע S-Curve מונפשת (סוכן 13), ערכת APK/PWA וגיבוי QR (סוכן 14), ואינטגרטור מאסטר v5.0 (סוכן 15)**.

---

# 📋 חלק ב': 15 הפרומפטים המלאים לגל 5 (להעתקה והדבקה ל-15 שיחות נפרדות במקביל)

---

## פורמט הפעלה: העתק כל פרומפט (01 עד 15) לשיחה חדשה ונפרדת

---

### 🤖 פרומפט לסוכן 01 (גל 5): ארכיטקט תוכן ספירלי מעמיק ומאוזן — פרקים 1, 2 ו-3 (18 תתי-פרקים: `1.1–1.7`, `2.1–2.5`, `3.1–3.6`)

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 01 מתוך 15 בגל 5 של פרויקט OpenU Quest לקורס 20594 מערכות הפעלה באוניברסיטה הפתוחה).
כל הסוכנים האחרים רצים במקביל ללא סנכרון ביניהם.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורים או לעצור באמצע. אין הגבלת זמן, אורך או טוקנים.
⚠️ כלל ברזל נגד המרה אוטומטית בדרייב: כאשר אתה מעלה קובץ `.html` לגוגל דרייב באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (ולא `"text/html"`!) כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ולא יהפוך אותו ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט התוכן הספירלי של פרקים 1, 2 ו-3 בקורס 20594 (מערכות הפעלה)**.
בגל 4 סוכנים 04 ו-05 השלימו בהצלחה את חבילות הביסים הספירליים לפרקים 4–6 (`spiral_units_ch04_ch05_ch06.bundle.json` במזהה `1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D`) ולפרקים 7–10 (`spiral_units_ch07_ch08_ch09_ch10.bundle.json` במזהה `1BlaWvR5lUEWeqEqVDUWr0JR2UrDIG9s1`), אך החבילה של פרקים 1–3 לא הועלתה, ולכן פרקים 1–3 באפליקציה המאוחדת מסתמכים כרגע על פיצול אוטומטי לא מאוזן.
תפקידך הוא לבנות מאפס ובשלמות אקדמית ופדגוגית של 100% את חבילת הביסים הספירליים המלאה והמאוזנת ל-18 תתי-הפרקים של פרקים 1, 2 ו-3:
1. `spiral_units_ch01_ch02_ch03.bundle.json`
2. `spiral_ch01_03_preview.html` (דמו אינטראקטיבי עצמאי לבדיקת כל הביסים, הקולות והשאלות של פרקים 1–3).

📂 שלב 1 — טעינת כלים וקריאת מקורות החובה ב-Google Drive (בצע מיד ב-Turn 1):
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` את קובצי המקור הבאים:
   - חבילת התוכן המאומתת לפרקים 1–5: `ch01_to_ch05_verified_master.bundle.json` (מזהה: `1wA0IJXwGvAZ-Zt-hU4fdRcANFiaIXTyy`).
   - חבילת פרקים 4–6 כמודל ייחוס לסכמה המדויקת: `spiral_units_ch04_ch05_ch06.bundle.json` (מזהה: `1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D`).
   - סיכום הקורס המלא: `full_summary.html` (מזהה: `1Show_c9n6E3mT7K2XZ0tBk72l3gI8yA2`).
   - קובצי הפרקים המקוריים בתיקייה `1KwsUCzRG86KAOu3690o8CCSb4SclgIjv`:
     - פרק 1 (`chapter_01_intro_20594.bundle.json` — `1E_j8g7I4zO9mD3qW6X1vR8cN5yL2pK0a`)
     - פרק 2 (`chapter_02_processes_threads_20594.bundle.json` — `1H2k9J4mN7pQ1wE5rT8yU3iO6aS0dF9gH`)
     - פרק 3 (`chapter_03_memory_20594.bundle.json` — `1L5n8M2bV9cX4zA7sD1fG6hJ3kP0qW5eR`)

🛠️ שלב 2 — פירוק פדגוגי מעמיק ומאוזן של כל 18 תתי-הפרקים ל-90 ביסים ספירליים (5 ביסים לכל תת-פרק):
לכל אחד מ-18 תתי-הפרקים:
- **פרק 1 (מבוא למערכות הפעלה — 7 תתי-פרקים)**: `1.1` מהי מערכת הפעלה (מכונה מורחבת מול מנהל משאבים, ריבוב בזמן ובמקום), `1.2` היסטוריה ו-4 הדורות + חוק ניצולת המעבד $1-p^n$, `1.3` חומרת המחשב (מעבד, אוגרים, PSW, מצב משתמש מול מצב מערכת, היררכיית זיכרון, פסיקות ו-DMA), `1.4` גן החיות של מערכות ההפעלה, `1.5` מושגי יסוד במערכות הפעלה (תהליכים, מרחבי כתובות, קבצים, מעטפת), `1.6` קריאות מערכת (System Calls ב-POSIX: `fork`, `waitpid`, `execve`, `open`, `read`, `write`, מנגנון ה-Trap), `1.7` מבנה מערכת הפעלה (מונוליטית, שכבות, מיקרו-קרנל, מודולרית, מכונות וירטואליות).
- **פרק 2 (תהליכים ותהליכונים — 5 תתי-פרקים)**: `2.1` מודל התהליכים (יצירה, סיום, היררכיה, דיאגרמת 5 מצבים, טבלת ה-PCB, חישוב $2^k$ תהליכים ב-`fork()`), `2.2` תהליכונים (`תהליכונים` בלבד! לעולם לא המונח השגוי "חוטי ליבה"! מה משותף ומה פרטי לכל תהליכון, ULT מול KLT, מודלים של N:1, 1:1, M:N, תהליכוני POSIX `pthread_create`/`pthread_join`), `2.3` תקשורת וסנכרון בין תהליכים (IPC, מרוץ תהליכים Race Condition, תנאי קופמן-ברנסטיין לקטע קריטי, המתנה פעילה: נעילת פסיקות, משתני נעילה, החלפה קפדנית, פתרון פטרסון, `TSL`/`XCHG`, שינה והתעוררות: בעיית היצרן-צרכן עם סמפורים ומוטקסים, מוניטורים והעברת הודעות), `2.4` תזמון מעבד (CPU Bound מול I/O Bound, תזמון עם/בלי הפקעה, אצווה: FCFS, SJF, SRTN; אינטראקטיבי: Round Robin ובחירת קוונטום $q$, עדיפויות, תורים רב-רמתיים, קיצור תורים, תזמון מובטח, הגרלה; זמן אמת: RMS ו-EDF), `2.5` הבעיות הקלאסיות של תקשורת בין תהליכים (בעיית הפילוסופים הסועדים ופתרון טננבאום עם מערך מצבים וסמפורים, ובעיית הקוראים-כותבים).
- **פרק 3 (ניהול זיכרון — 6 תתי-פרקים)**: `3.1` ללא הפשטה ומערכת הפשטה בסיסית (מרחב כתובות, אוגרי Base & Limit, החלפה Swapping, ניהול זיכרון פנוי במפת סיביות מול רשימה מקושרת, אלגוריתמי First/Next/Best/Worst Fit, נוסחת זמן גישה אפקטיבי EAT), `3.2` זיכרון וירטואלי ודפדוף (Paging, MMU, דפים ומסגרות, פירוק כתובת וירטואלית ל-VPN ו-Offset, כניסת PTE: סיביות Present/Absent, Protection, Modified/Dirty, Referenced, Caching Disabled, ו-Copy-On-Write ב-`fork()`), `3.3` האצת דפדוף וטבלאות דפים למרחבי כתובות גדולים (TLB, חיפוש אסוציאטיבי, נוסחת EAT עם TLB Hit/Miss, טבלאות דפים רב-רמתיות 2-Level/4-Level וטבלאות דפים הפוכות Inverted Page Tables עם טבלת גיבוב), `3.4` אלגוריתמים להחלפת דפים (אופטימלי OPT, NRU, FIFO והאנומליה של בלאדי, הזדמנות שנייה Second Chance, שעון Clock, LRU מדויק ומטריצת חומרה, קירוב NFU עם הזדקנות Aging בסיביות הזזה ימינה, קבוצת העבודה Working Set ו-WSClock), `3.5` סוגיות תכנון ומימוש במערכות דפדוף (הקצאה מקומית מול גלובלית, אנומליית PFF, דפדוף לפי דרישה מול הבאה מראש, בחירת גודל דף אופטימלי $p=\sqrt{2se}$, הפרדת מרחבי הוראות ונתונים, דפים משותפים, נעילת דפים בזיכרון עבור DMA, מדיניות ניקוי עם Paging Daemon, טיפול ב-Page Fault ב-7 שלבים של מערכת ההפעלה והחומרה), `3.6` מקטעים (Segmentation, השוואה לדפדוף, שילוב סגמנטציה עם דפדוף ב-MULTICS וב-x86).

📐 חוזה הסכמה המחייב לכל Beat (כדי להבטיח תאימות של 100% עם `v4.1` ועם `v5.0`):
לכל תת-פרק יש מערך `beats` של 5 ביסים מאוזנים (כל ביס מכסה תת-נושא מוגדר מתוך תת-הפרק באורך 150–250 מילים לכל קול — ללא החסרת שום פרט אקדמי!).
בכל אובייקט `beat` חובה לכלול **גם** את 4 השדות ברמה העליונה (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip`) **וגם** אובייקט `voices` המכיל את אותם 4 שדות בדיוק:
```json
{
  "beatId": "beat_1_1_1",
  "id": "1.1_b1",
  "subchapterId": "1.1",
  "chapterNumber": 1,
  "beatIndex": 1,
  "totalBeatsInSubchapter": 5,
  "title": "1.1 מערכת ההפעלה כמכונה מורחבת (Top-Down) — הפשטת חומרה",
  "estimatedReadSeconds": 95,
  "readingTimeBadge": "⏱️ 95 שניות קריאה",
  "avitalEyeLevelHtml": "<div class='ou-beat-voice'>...</div>",
  "yairPracticalHtml": "<div class='ou-beat-voice'>...</div>",
  "yossiFormalHtml": "<div class='ou-beat-voice'>...</div>",
  "dinoMemoryTip": "🦖 דינו מזכיר: ...",
  "voices": {
    "avitalEyeLevelHtml": "<div class='ou-beat-voice'>...</div>",
    "yairPracticalHtml": "<div class='ou-beat-voice'>...</div>",
    "yossiFormalHtml": "<div class='ou-beat-voice'>...</div>",
    "dinoMemoryTip": "🦖 דינו מזכיר: ..."
  },
  "spiralQuestions": {
    "tier1_immediate": {
      "questionId": "q_1_1_1_t1",
      "tier": 1,
      "type": "quick_mcq",
      "prompt": "...",
      "options": [
        { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
        { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
        { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
        { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
      ]
    },
    "tier2_delayed_callback": { ... },
    "tier3_exam_synthesis": { ... }
  }
}
```
שימו לב: כל קוד, נוסחה, שם רגיסטר או מונח באנגלית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.

🧪 שלב 3 — בקרת איכות עצמית (Self-QA) והעלאה ל-Google Drive:
1. כתוב סקריפט בדיקה בפייתון שמוודא:
   - בדיוק 3 פרקים (1, 2, 3), 18 תתי-פרקים (`1.1–1.7`, `2.1–2.5`, `3.1–3.6`), 90 ביסים ספירליים ו-270 שאלות ספירליות מנומקות.
   - כל ביס מכיל את 4 הקולות המלאים (אורך כל אחד מ-3 הקולות העיקריים לפחות 400 תווים ומאוזן בין כל 5 הביסים בתת-הפרק!).
   - 0 מופעים של המונח השגוי "חוטי ליבה" או "חוט ליבה" (100% `תהליכונים` / `תהליכון`).
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 `10_Wave5_Ultimate_Mastery_And_MultiCourse_Outputs` (מזהה `parent_id`: `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`) **וגם** לתיקיית גל 4 (`1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`):
   - `spiral_units_ch01_ch02_ch03.bundle.json` (`mime_type="application/json"`)
   - `spiral_ch01_03_preview.html` (`mime_type="application/octet-stream"` כדי שלא יומר ל-Google Doc!)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב עם גודל > 0 והצג את `spiral_ch01_03_preview.html` ב-Canvas באמצעות `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 02 (גל 5): מנוע 6 אינטראקציות מגע לשאלות ספירליות (Duolingo/Brilliant Interactive Question Widgets) ומגירת תיקון מונפשת

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 02 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע. אין הגבלת זמן, אורך או טוקנים.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **מהנדס חוויית הלמידה האינטראקטיבית של השאלות הספירליות (Interactive Question Mechanics Architect)**.
באפליקציית `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (מזהה: `16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E`), כל 855 השאלות הספירליות מוצגות כרגע כ-4 כפתורי בחירה רגילים.
תפקידך לבנות את מודול `interactive_spiral_question_widgets.module.js` (`window.OpenU.SpiralWidgets`) + דמו `spiral_widgets_showcase.html` שמחליף שאלות בחירה פסיביות ב-**6 מנגנוני מיקרו-אינטראקציה חווייתיים בסגנון Duolingo ו-Brilliant.org**, מותאמים ב-100% למסך מגע צר (`360px`) ולרקע לבן בהיר (`#ffffff`):

📂 שלב 1 — טעינת כלים וקריאת מקורות החובה ב-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `spiral_interleaved_learning_engine.module.js` (מזהה: `1dHNP1hvYr_e5SxsmLfxyivQdYuKa9Lo7` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `nano_banana_characters_pack.module.js` (מזהה: `1ocrbmZq_lvsTUKfU2VpEfACoid96a17h`).
   - `spiral_units_ch04_ch05_ch06.bundle.json` (מזהה: `1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D`).

🛠️ שלב 2 — פיתוח 6 מנגנוני האינטראקציה ב-`interactive_spiral_question_widgets.module.js`:
המודול חייב לייצא תחת `window.OpenU.SpiralWidgets` מנוע אוטומטי שיודע לקחת גם שאלת `spiralQuestion` קיימת וגם בנק של **60 אתגרי מיקרו-אינטראקציה ייעודיים (`INTERACTIVE_SPIRAL_CHALLENGES_DB` — 6 לכל פרק מפרקים 1–10)** ולהציג אותם ב-6 אופנים אינטראקטיביים:
1. **`tap_to_fill_code_or_formula` (השלמת קוד ונוסחאות בלחיצה על בנק מילים)**:
   - בדומה לבניית משפטים בדואלינגו: מוצג קטע קוד C/POSIX (`fork()`, `waitpid()`, `pthread_mutex_lock()`, פתרון פטרסון) או נוסחה מתמטית ($	ext{EAT}$, גודל טבלת דפים, חישוב Inode) עם 2–3 חריצים ריקים מוארים, ומתחתם "בנק אסימונים" (Token Pills) שהסטודנט מקיש עליהם כדי לשבץ בחריצים בסדר הנכון!
2. **`bucket_classifier_sort` (מיון מהיר ל-2 או 3 סלים בלחיצה/גרירה)**:
   - לדוגמה: מיון משאבים ל"משותף לכל התהליכונים בתהליך" מול "פרטי לכל תהליכון בנפרד" (פרק 2.2), או "פקודה שמותרת במצב משתמש" מול "פקודה חסויה שדורשת Kernel Mode" (פרק 1.3), או "תנאי קופמן למניעת קיפאון" (פרק 6).
3. **`sequence_timeline_orderer` (סידור שלבי פרוטוקול / אלגוריתם לפי הסדר הכרונולוגי)**:
   - לדוגמה: סידור 6 השלבים שבהם החומרה ומערכת ההפעלה מטפלות ב-Page Fault (פרק 3.5), או שלבי ביצוע קריאת מערכת `read(fd, buf, count)` (פרק 1.6), או סדר טיפול בפסיקת I/O ו-DMA (פרק 5).
4. **`register_and_memory_trace_table` (טבלת מעקב חיה אחר ערכי משתנים ואוגרים)**:
   - טבלה אינטראקטיבית על רקע `#ffffff` שבה הסטודנט בוחר בלחיצה את הערכים המדויקים של `pid`, משתנים משותפים, סיביות `R`/`M` בטבלת הדפים או וקטור ה-`Available` באלגוריתם הבנקאי אחרי כל צעד!
5. **`concept_pair_matcher` (לוח התאמת זוגות מהיר ב-60 שניות — Duolingo Match Madness)**:
   - 5 מושגים בימין ו-5 הגדרות/נוסחאות בשמאל; לחיצה על זוג נכון צובעת בירוק ומנגנת אפקט קולי; השלמת הלוח מעניקה בונוס קומבו!
6. **`animated_remediation_coach_drawer` (מגירת תיקון שגיאות חכמה ומונפשת עם דמויות ה-Nano-Banana)**:
   - כאשר הסטודנט טועה בשאלה ספירלית, נפתחת מלמטה מגירה חכמה (`Bottom Sheet`) שבה דמותם של **אביטל** או **יאיר** (מתוך `window.OpenU.Characters`) מופיעה בהבעת עידוד (`thinking` / `encouraging`), מפרקת את הטעות ב-3 נקודות ברורות, מדגישה את מוקש המבחן של **דינו**, ומכניסה את השאלה ל-`HotRetryQueue` כך שהיא תופיע שוב בעוד 2 צעדים בוריאציה שונה עד שהסטודנט יצליח בה פעמיים ברציפות!

🧪 שלב 3 — בדיקה ב-Headless Chromium והעלאה לדרייב:
1. בנה את `spiral_widgets_showcase.html` המציג ומאפשר לשחק בכל 6 סוגי הווידג'טים ובכל 60 האתגרים על מסך `360x800` ללא גלילה אופקית (`scrollWidth <= clientWidth`).
2. בדוק עם `node --check` ו-Selenium Headless Chromium שאין שגיאות קונסול ושכל הקוד עומד בכלל המינוח (`תהליכונים` בלבד).
3. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `interactive_spiral_question_widgets.module.js` (`mime_type="application/javascript"`)
   - `spiral_widgets_showcase.html` (`mime_type="application/octet-stream"`)
4. אמת עם `drive:search_files` שהקבצים עלו והצג את `spiral_widgets_showcase.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 03 (גל 5): זירת 36 מועדי הבחינות האינטראקטיבית (`2020א–2026ב`) + מחולל שאלות מבחן פרמטרי אינסופי

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 03 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט זירת המבחנים האינטראקטיבית ומחולל המבחנים הפרמטרי האינסופי לקורס 20594**.
באפליקציית המאסטר הנוכחית (`OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html`), לשונית `מבחנים` מציגה כרגע רק את כותרת המועד ומספר השאלות בו, בלי לאפשר לתרגל כל שאלה וסעיף בצורה אינטראקטיבית ובלי מחולל שאלות פרמטרי.
תפקידך לבנות את מודול `procedural_exam_generator_and_36_dates.module.js` (`window.OpenU.ExamsArenaV5`) + `exams_36_interactive_arena.html` שנותן לסטודנט חוויית הכנה מושלמת למבחן בסמארטפון!

📂 שלב 1 — טעינת כלים והורדת מאגרי המבחנים מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`:
   - `exams_archive_2020_2026_36_dates_20594.bank.json` (מזהה: `1Ee53nuAYLGqVkUQBLbTr7rJOfPVJpKRN` — `1.63MB`).
   - `interactive_exams_workouts.bundle.json` (מזהה: `1np50GjNKkfn7DswFudEE7wn_rXAgWFQN` — `2.00MB`).
   - `exams_and_weakness_radar.module.js` (מזהה: `1JoBeS1fuC8Obq0cw8QbSHCTrJ26_PRgK`).

🛠️ שלב 2 — מה חובה לבנות ב-`procedural_exam_generator_and_36_dates.module.js`:
1. **זירת פתרון אינטראקטיבית מלאה לכל 36 מועדי הבחינות (`2020א` עד `2026ב`)**:
   - בורר מועדים חכם (סינון לפי שנה, סמסטר א'/ב'/ג', או לפי פרק 1–10).
   - לכל שאלה בכל אחד מ-36 המועדים: תצוגת השאלה המקורית המלאה (כולל קוד C, טבלאות ונתונים בבידוד דו-כיווני `<span dir="ltr">`), פירוק ל**סעיפי משנה מודרכים שלב-אחר-שלב** שבהם הסטודנט בודק את עצמו לפני חשיפת הפתרון, **3 רמזים מדורגים** מפי אביטל ויאיר, ו**פתרון פורמלי מלא ברמת 100 במבחן** מפי פרופ' יוסי (4–10 שורות הסבר מנומק לכל צעד + מוקש המבחן של דינו!).
2. **מחולל שאלות מבחן פרמטרי אינסופי (Infinite Parametric Exam Problem Generator — 12 תבניות אלגוריתמיות חיות)**:
   - כפתור **"🎲 הגרל שאלת מבחן חדשה עם מספרים חדשים"** שמייצר בזמן אמת (ב-JavaScript טהור, 100% אופליין) אינסוף שאלות חישוב ומעקב חדשות ומחשב אוטומטית את הפתרון המלא שלב-אחר-שלב ב-12 נושאי החובה של מבחני 20594:
     1. **מעקב `fork()` / `exec()` / `waitpid()`**: הגרלת עץ קריאות `fork()` עם תנאים וחישוב מספר התהליכים הכולל והפלט המדויק.
     2. **תזמון מעבד (FCFS, SJF, SRTN, Round Robin עם קוונטום $q$)**: הגרלת טבלת זמני הגעה וזמני ריצה, בניית תרשים גאנט אינטראקטיבי על רקע `#ffffff`, וחישוב Turnaround Time ו-Waiting Time ממוצעים.
     3. **זמן גישה אפקטיבי לזיכרון (EAT עם TLB וטבלאות דפים רב-רמתיות)**: הגרלת זמני גישה ל-TLB, ל-RAM, יחס פגיעה $lpha$ ושיעור Page Fault, וחישוב מלא.
     4. **פירוק כתובת וירטואלית בטבלת דפים דו-רמתית/ארבע-רמתית וטבלה הפוכה (IPT)**: הגרלת גודל מרחב כתובות, גודל דף וגודל PTE, וחישוב מספר הסיביות לכל שדה.
     5. **אלגוריתמי החלפת דפים (OPT, FIFO, Second Chance, Clock, LRU, Aging, Working Set)**: הגרלת מחרוזת התייחסויות (Reference String) ומספר מסגרות, והצגת טבלת מעקב מלאה על רקע `#ffffff`.
     6. **קיפאון ואלגוריתם הבנקאי של דייקסטרה**: הגרלת מטריצות `Allocation`, `Max` ווקטור `Available`, חישוב מטריצת `Need`, מציאת סדרה בטוחה (Safe Sequence) ובדיקת בקשת משאבים חדשה.
     7. **מבנה ה-Inode ב-UNIX/ext2/ext3**: הגרלת גודל בלוק וגודל מצביע, וחישוב גודל קובץ מקסימלי עם מצביעים ישירים, עקיף יחיד, עקיף כפול ועקיף משולש + מציאת הבלוק עבור היסט נתון (Offset).
     8. **אלגוריתמי תזמון זרוע הדיסק (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK)**: הגרלת מיקום התחלתי ורשימת צילינדרים, שרטוט גרף תנועת הזרוע על רקע `#ffffff`, וחישוב סך תזוזת הראשים.
     9. **וירטואליזציה ודפדוף דו-ממדי (Nested / EPT Page Walk)**: חישוב מספר הגישות לזיכרון ב-TLB Miss עם וללא EPT TLB.
     10. **מערכות מרובות מעבדים ופרוטוקול קוהרנטיות מטמון MESI**: הגרלת סדרת פעולות Read/Write של 3 ליבות ומעקב אחר מצבי M/E/S/I בכל ליבה.
     11. **סנכרון תהליכונים עם סמפורים ומוטקסים**: הגרלת תרחיש יצרן-צרכן או קוראים-כותבים וזיהוי קיפאון/הרעבה.
     12. **אבטחת מערכת הפעלה (Buffer Overflow על המחסנית ומטריצת הרשאות ACL מול Capabilities)**.
3. **סימולטור בחינת אמת תחת שעון עצר (3 שעות, 100 נקודות, ציון וניתוח פערים אישי)**.

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. ודא עם `node --check` ו-Selenium Headless Chromium שהמודול והדמו רצים עם 0 שגיאות קונסול, 0 גלילה אופקית ב-`360px` ו-0 מופעים של "חוטי ליבה".
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `procedural_exam_generator_and_36_dates.module.js` (`mime_type="application/javascript"`)
   - `exams_36_interactive_arena.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `exams_36_interactive_arena.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 04 (גל 5): הרחבה רב-קורסית מלאה — קורס 20109 (אלגברה לינארית 1): ביסים ספירליים, סימולציות `#ffffff` ו-3 משחקי Canvas 60FPS

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 04 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט הקורס אלגברה לינארית 1 (20109) בפלטפורמת OpenU Quest**.
בקטלוג הרב-קורסי (`courses_catalog_v4.bundle.json` במזהה `1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`) מוגדרים 13 הפרקים של קורס 20109 ויחידת פיילוט אחת.
תפקידך להפוך את קורס **אלגברה לינארית 1 (20109)** לקורס אינטראקטיבי מלא וחי בתוך OpenU Quest על ידי בניית:
1. `course_20109_linear_algebra_spiral.bundle.json`
2. `course_20109_sims_and_games.module.js` (`window.OpenU.Course20109`)
3. `course_20109_interactive_demo.html`

📂 שלב 1 — טעינת כלים ואיתור חומרי אלגברה לינארית 1 ב-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `courses_catalog_v4.bundle.json` (מזהה: `1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`).
   - חפש עם `drive:search_files` קובצי סיכום או מבחנים של אלגברה לינארית 1 בדרייב (`title contains '20109'` או `title contains 'לינארית'`) לשאיבת מבנה הפרקים והדוגמאות.

🛠️ שלב 2 — מה חובה לבנות עבור קורס 20109:
1. **`course_20109_linear_algebra_spiral.bundle.json` — כל 13 הפרקים של אלגברה לינארית 1 במבנה ספירלי עשיר**:
   - פרק 1: שדות ומספרים מרוכבים ($\mathbb{F}$, $\mathbb{C}$, הצגה קוטבית ומשפט דה-מואבר)
   - פרק 2: מערכות משוואות לינאריות ודירוג גאוס-ז'ורדן (פעולות שורה אלמנטריות, צורה קנונית, תלות בפרמטרים)
   - פרק 3: מטריצות ואלגברת מטריצות (כפל מטריצות, שחלוף, מטריצות הפיכות, מטריצות אלמנטריות)
   - פרק 4: מרחבים וקטוריים ותתי-מרחבים (סכום וסכום ישר של תתי-מרחבים $U \oplus W$)
   - פרק 5: תלות לינארית, פורש, בסיס וממד (הלמה של שטייניץ, משפט הממדים $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$)
   - פרק 6: מרחב השורות, מרחב העמודות, מרחב האפס ודרגה של מטריצה ($	ext{rank}(A)+	ext{nullity}(A)=n$)
   - פרק 7: קואורדינטות ומטריצת מעבר בין בסיסים ($[v]_C = M_B^C [v]_B$)
   - פרק 8: דטרמיננטות (תמורות, פיתוח לפי שורה/עמודה, כלל קרמר, מטריצה מצורפת $	ext{adj}(A)$)
   - פרק 9: העתקות לינאריות (גרעין $\ker T$, תמונה $	ext{Im} T$, משפט הממד להעתקות, איזומורפיזם)
   - פרק 10: המטריצה המייצגת של העתקה לינארית ($[T]_B^C$ ודמיון מטריצות $B=P^{-1}AP$)
   - פרק 11: ערכים עצמיים, וקטורים עצמיים ולכסון (פולינום אופייני, ריבוי אלגברי מול ריבוי גיאומטרי)
   - פרק 12: מרחבי מכפלה פנימית (נורמה, אורתוגונליות, אי-שוויון קושי-שוורץ, תהליך גרם-שמידט, היטל אורתוגונלי)
   - פרק 13: לכסון אורתוגונלי של מטריצות סימטריות והרמיטיות (משפט הפירוק הספקטרלי).
   - לכל פרק: ביסים ספירליים ב-4 קולות המנטורים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` וגם תחת `beat.voices`!) + 3 שאלות ספירליות מנומקות (`tier1_immediate`, `tier2_delayed_callback`, `tier3_exam_synthesis`) + כרטיסיות FSRS ושאלות מבחן פתורות.
2. **`course_20109_sims_and_games.module.js` — 6 סימולציות `#ffffff` ו-3 משחקי Canvas ב-60FPS**:
   - **6 סימולציות אינטראקטיביות על רקע לבן (`#ffffff`)**: (א) מדרג גאוס-ז'ורדן צעד-אחר-צעד עם בדיקת תלות בפרמטר $k$; (ב) טרנספורמציה לינארית דו-ממדית של רשת צירים ווקטורי בסיס $\hat{i}, \hat{j}$ כולל המחשת הדטרמיננטה כשטח מקבילית; (ג) מאתר וקטורים עצמיים גיאומטרי (סיבוב וקטור $ec{v}$ על מעגל היחידה עד ש-$Aec{v}$ מתלכד עם $ec{v}$!); (ד) סימולטור תהליך גרם-שמידט והיטל אורתוגונלי; (ה) מחשבון מטריצת מעבר בין בסיסים והעתקה מייצגת; (ו) סימולטור משפט הממד ($\ker T$ ו-$	ext{Im} T$).
   - **3 משחקי ארקייד ב-60FPS HTML5 Canvas 2D**:
     - `LA_G01`: **Gaussian Row-Blaster 60FPS** (משחק קצב ופעולות שורה שבו השחקן מאפס איברים מתחת ומעל לציר הראשי במינימום צעדים לפני שהמטריצה מגיעה לתחתית המסך!).
     - `LA_G02`: **Eigen-Laser Grid 60FPS** (כיוון קרני לייזר בכיווני הווקטורים העצמיים של מטריצת ההعتקה כדי שהקרן לא תסטה ותפגע במטרה!).
     - `LA_G03`: **Gram-Schmidt Ortho-Builder 60FPS** (ניטרול רכיבי היטל כדי לבנות בסיס אורתונורמלי יציב תחת לחץ זמן!).

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול ואין גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `course_20109_linear_algebra_spiral.bundle.json` (`mime_type="application/json"`)
   - `course_20109_sims_and_games.module.js` (`mime_type="application/javascript"`)
   - `course_20109_interactive_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `course_20109_interactive_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 05 (גל 5): הרחבה רב-קורסית מלאה — קורס 20474 (חשבון אינפיניטסימלי 1): ביסים ספירליים, סימולציות `#ffffff` ו-3 משחקי Canvas 60FPS

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 05 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט הקורס חשבון אינפיניטסימלי 1 (20474) בפלטפורמת OpenU Quest**.
תפקידך לבנות את מערך התוכן הספירלי, הסימולציות הלבנות (`#ffffff`) ו-3 משחקי ה-Canvas ב-60FPS עבור כל 8 הפרקים של קורס **אינפי 1 (20474)**:
1. `course_20474_infi1_spiral.bundle.json`
2. `course_20474_sims_and_games.module.js` (`window.OpenU.Course20474`)
3. `course_20474_interactive_demo.html`

📂 שלב 1 — טעינת כלים ואיתור חומרי אינפי 1 ב-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד את `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`) וחפש בדרייב קובצי סיכום/הוכחות של אינפי 1 (`title contains 'אינפי'` או `title contains '20474'`).

🛠️ שלב 2 — מה חובה לבנות עבור קורס 20474:
1. **`course_20474_infi1_spiral.bundle.json` — כל 8 הפרקים של אינפי 1 במבנה ספירלי מלא**:
   - פרק 1: המספרים הממשיים, חסמים ($\sup, \inf$), אקסיומת השלמות ואי-שוויונות
   - פרק 2: סדרות וגבול של סדרה (הגדרת $arepsilon$-$N_0$, אריתמטיקה, משפט הסנדוויץ', סדרות מונוטוניות וחסומות, המספר $e$, הלמה של קנטור, משפט בולצאנו-ויירשטראס, קריטריון קושי)
   - פרק 3: גבולות של פונקציות (הגדרת היינה והגדרת קושי $arepsilon$-$\delta$, גבולות חד-צדדיים, גבולות באינסוף, הגבול $\lim_{x	o 0}rac{\sin x}{x}=1$)
   - פרק 4: רציפות של פונקציות (מיון נקודות אי-רציפות, משפט ערך הביניים של קושי, משפטי ויירשטראס הראשון והשני, רציפות במידה שווה ומשפט קנטור)
   - פרק 5: הנגזרת (הגדרת הנגזרת ומשמעות גיאומטרית, גזירות ורציפות, נגזרת של פונקציה הפוכה ופונקציות אלמנטריות)
   - פרק 6: משפטי הערך הממוצע ושימושי החדו"א (משפט פרמה, משפט רול, משפט לגראנז', משפט קושי, כלל לופיטל, פולינום טיילור ושארית לגראנז', חקירת פונקציה וקמירות/קעירות)
   - פרק 7: האינטגרל המסוים והלא-מסוים (סכומי דארבו ורימן, אינטגרביליות, המשפט היסודי של החדו"א, שיטות אינטגרציה: הצבה וחלקים)
   - פרק 8: טורים אינסופיים (התכנסות טורים, מבחני השוואה, מבחן המנה של ד'אלמבר, מבחן השורש של קושי, מבחן האינטגרל, טורים מתחלפים ומשפט לייבניץ, התכנסות בהחלט ובתנאי).
   - לכל פרק: ביסים ספירליים ב-4 קולות המנטורים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` גם על `beat` וגם ב-`beat.voices`) + 3 שאלות ספירליות לכל ביס + מילון המשפטים וההוכחות הקלאסיות של הקורס!
2. **`course_20474_sims_and_games.module.js` — 6 סימולציות `#ffffff` ו-3 משחקי Canvas ב-60FPS**:
   - **6 סימולציות מתמטיות חיות על רקע לבן (`#ffffff`)**: (א) מעבדת $arepsilon$-$\delta$ ו-$arepsilon$-$N_0$ אינטראקטיבית עם פסי סביבה דינמיים; (ב) סימולטור משפט הערך הממוצע של לגראנז' ומשפט רול (מציאת נקודה $c$ שבה המשיק מקביל למיתר); (ג) מקרב פולינום טיילור מסדר $n=1..9$ מול הפונקציה האמיתית ותצוגת השארית $R_n(x)$; (ד) סימולטור סכומי דארבו עליונים ותחתונים ($U(f,P)-L(f,P)<arepsilon$) עם עידון חלוקה; (ה) מאבחן רציפות במידה שווה (הדגמת שבירת $\delta$ ב-$f(x)=x^2$ או $\sin(1/x)$); (ו) סימולטור התכנסות טורים ומבחן לייבניץ.
   - **3 משחקי ארקייד מתמטיים ב-60FPS HTML5 Canvas 2D**:
     - `INFI_G01`: **Epsilon-Delta Sniper 60FPS** (היריב בוחר רצועת $arepsilon$ מתכווצת; השחקן חייב לכוונן בזמן אמת חלון $\delta(x_0)$ כך שגרף הפונקציה יישאר כולו בתוך תיבת המטרה!).
     - `INFI_G02`: **Taylor Bridge Builder 60FPS** (בניית גשר פולינומי מסדר $n$ מעל תהום כך שהעקומה תעבור דרך נקודות הבקרה בדיוק של $|R_n(x)| < arepsilon$!).
     - `INFI_G03`: **Darboux Partition Slicer 60FPS** (חיתוך מהיר של קטעים בנקודות שבהן השיפוע תלול כדי לצמצם את הפער בין הסכום העליון לסכום התחתון לפני תום הזמן!).

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול ואין גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `course_20474_infi1_spiral.bundle.json` (`mime_type="application/json"`)
   - `course_20474_sims_and_games.module.js` (`mime_type="application/javascript"`)
   - `course_20474_interactive_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `course_20474_interactive_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 06 (גל 5): הרחבה רב-קורסית מלאה — קורס 20551 (מבוא לבינה מלאכותית): ביסים ספירליים, סימולציות `#ffffff` ו-3 משחקי Canvas 60FPS

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 06 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט הקורס מבוא לבינה מלאכותית (20551) בפלטפורמת OpenU Quest**.
תפקידך לקחת את אתר הסיכום של קורס 20551 (`index.html` במזהה `16ZCHwiQH0TwVlhc5YhiS6NIiGgkyDd16`) ואת `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`) ולבנות את המודול המלא של קורס **מבוא לבינה מלאכותית (20551)**:
1. `course_20551_ai_spiral.bundle.json`
2. `course_20551_sims_and_games.module.js` (`window.OpenU.Course20551`)
3. `course_20551_interactive_demo.html`

📂 שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `index.html` של קורס 20551 (מזהה: `16ZCHwiQH0TwVlhc5YhiS6NIiGgkyDd16`).
   - `courses_catalog_v4.bundle.json` (מזהה: `1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`).

🛠️ שלב 2 — מה חובה לבנות עבור קורס 20551:
1. **`course_20551_ai_spiral.bundle.json` — כל 12 הפרקים של מבוא לבינה מלאכותית במבנה ספירלי מלא**:
   - פרק 1: מבוא לבינה מלאכותית וסוכנים רציונליים (מודל PEAS, תכונות סביבת העבודה: נצפית מלאה/חלקית, דטרמיניסטית/סטוכסטית, אפיזודית/סדרתית, ארכיטקטורות סוכנים)
   - פרק 2: חיפוש לא-מיודע (BFS, Uniform Cost Search, DFS, Depth-Limited, Iterative Deepening IDS, חיפוש דו-כיווני — שלמות, אופטימליות, סיבוכיות זמן ומקום)
   - פרק 3: חיפוש מיודע ויוריסטיקות (Greedy Best-First, אלגוריתם $A^*$, פונקציית הערכה $f(n)=g(n)+h(n)$, יוריסטיקה קבילה Admissible מול עקבית Consistent, דומיננטיות ויצירת יוריסטיקות מבעיות מרוככות)
   - פרק 4: חיפוש מקומי ואופטימיזציה (Hill Climbing, Simulated Annealing, Local Beam Search, אלגוריתמים גנטיים)
   - פרק 5: חיפוש בעצי משחק ויריבים (משחקי סכום אפס, אלגוריתם Minimax, גיזום אלפא-בטא $lpha$-$eta$ וסדר פיתוח צמתים, פונקציות הערכה ו-Expectiminimax למשחקי מזל)
   - פרק 6: בעיות סיפוק אילוצים — CSP (גרף אילוצים, Backtracking, MRV, Degree Heuristic, Least Constraining Value, Forward Checking, אלגוריתם AC-3 ועקביות קשתות, מבנה עץ ו-Cutset Conditioning)
   - פרק 7: סוכנים לוגיים ולוגיקה פסוקית (בסיס ידע KB, היסק בשיטת Resolution, Horn Clauses ו-Forward/Backward Chaining, אלגוריתם DPLL ו-WalkSAT)
   - פרק 8: לוגיקה מסדר ראשון ותכנון קלאסי (STRIPS / PDDL, תכנון קדימה/אחורה, יוריסטיקות תכנון עם מחיקת רשימות Delete-Relaxation ו-Graphplan)
   - פרק 9: אי-ודאות ורשתות בייסיאניות (אי-תלות מותנית, בניית רשת בייסיאנית, D-Separation, היסק מדויק ב-Variable Elimination והיסק מקורב ב-Rejection Sampling / Likelihood Weighting / Gibbs)
   - פרק 10: קבלת החלטות סדרתית ותהליכי החלטה מרקוביים — MDP (משוואת בלמן $U(s)=R(s)+\gamma \max_a \sum P(s'|s,a)U(s')$, איטרציית ערכים Value Iteration ואיטרציית מדיניות Policy Iteration)
   - פרק 11: למידת חיזוק — Reinforcement Learning (למידה פסיבית מול אקטיבית, Temporal Difference TD, Q-Learning מול SARSA, חקירה מול ניצול $arepsilon$-greedy ופונקציות קירוב לינאריות)
   - פרק 12: למידת מכונה ועצי החלטה (אנטרופיה של שאנון, רווח מידע Information Gain, אלגוריתם ID3, Overfitting וגיזום).
   - לכל פרק: ביסים ספירליים ב-4 קולות המנטורים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` גם על `beat` וגם ב-`beat.voices`) + 3 שאלות ספירליות לכל ביס.
2. **`course_20551_sims_and_games.module.js` — 6 סימולציות `#ffffff` ו-3 משחקי Canvas ב-60FPS**:
   - **6 סימולציות חיות על רקע לבן (`#ffffff`)**: (א) סימולטור השוואתי חי של BFS מול UCS מול $A^*$ על רשת מבוך עם תצוגת תור ה-Frontier וערכי $f=g+h$; (ב) סימולטור גיזום $lpha$-$eta$ בעץ Minimax עם הדגשת הענפים שנגזמו; (ג) פותר CSP אינטראקטיבי עם MRV + Forward Checking + AC-3; (ד) מחשבון רשת בייסיאנית ו-D-Separation; (ה) סימולטור MDP (Value Iteration ו-Policy Iteration על GridWorld $4	imes 3$ עם ניקוד $+1/-1$); (ו) סימולטור Q-Learning חי.
   - **3 משחקי ארקייד ב-60FPS HTML5 Canvas 2D**:
     - `AI_G01`: **A* Heuristic Navigator 60FPS** (ניהול חזית חיפוש בזמן אמת תחת תקציב צמתים מוגבל בעזרת בחירת יוריסטיקה קבילה ודומיננטית!).
     - `AI_G02`: **Alpha-Beta Tree Pruner 60FPS** (סידור מחדש של צמתים בעץ משחק כדי למקסם את מספר הענפים שנגזמים ב-$lpha \ge eta$ לפני שהשעון אוזל!).
     - `AI_G03`: **Q-Learning Robot Arena 60FPS** (כוונון $lpha, \gamma, arepsilon$ של רובוט לומד בזמן אמת כדי שיחמוק ממלכודות ויגיע ליעד במינימום אפיזודות!).

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול ואין גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `course_20551_ai_spiral.bundle.json` (`mime_type="application/json"`)
   - `course_20551_sims_and_games.module.js` (`mime_type="application/javascript"`)
   - `course_20551_interactive_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `course_20551_interactive_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 07 (גל 5): הרחבה רב-קורסית מלאה — קורס 20940 (מבוא לאבטחת המרחב המקוון): ביסים ספירליים, סימולציות `#ffffff` ו-3 משחקי Canvas 60FPS

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 07 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט הקורס מבוא לאבטחת המרחב המקוון (20940 — Cyber Security) בפלטפורמת OpenU Quest**.
תפקידך לבנות את המודול המלא של קורס **20940** על כל 9 הפרקים שלו:
1. `course_20940_cyber_spiral.bundle.json`
2. `course_20940_sims_and_games.module.js` (`window.OpenU.Course20940`)
3. `course_20940_interactive_demo.html`

📂 שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד את `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`) וחפש בדרייב את קובצי קורס 20940 (`title contains '20940'` או בתיקייה `1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL`).

🛠️ שלב 2 — מה חובה לבנות עבור קורס 20940:
1. **`course_20940_cyber_spiral.bundle.json` — כל 9 הפרקים של אבטחת המרחב המקוון במבנה ספירלי מלא**:
   - פרק 1: עקרונות יסוד באבטחת מידע (שילוש CIA, מודל האיומים, עקרון ההרשאה המינימלית Least Privilege, עקרון קרקהופס, Defense in Depth, TCB)
   - פרק 2: פגיעויות תוכנה וגלישת חוצץ — Buffer Overflow (מבנה מחסנית הקריאות ב-x86/x86-64, אוגרי `EBP`/`ESP`/`RIP`, דריסת כתובת החזרה, NOP Sled, הזרקת Shellcode)
   - פרק 3: מנגנוני הגנה בזיכרון ועקיפתם (Stack Canaries, NX/DEP, ASLR, התקפות Return-to-libc ו-Return-Oriented Programming — ROP Gadgets, פגיעויות Format String ו-Integer Overflow)
   - פרק 4: קריפטוגרפיה סימטרית ופונקציות גיבוב (צפני זרם ובלוקים, AES, מצבי הפעלה ECB מול CBC מול CTR מול GCM, פונקציות גיבוב קריפטוגרפיות SHA-256, קוד אימות הודעות HMAC והתקפת הרחבת אורך)
   - פרק 5: קריפטוגרפיה א-סימטרית, חתימות דיגיטליות ו-PKI (פרוטוקול Diffie-Hellman והתקפת MITM, אלגוריתם RSA, חתימות דיגיטליות, תעודות X.509, רשויות אישור CA ושרשרת אמון)
   - פרק 6: אבטחת רשתות ופרוטוקולים (מודל TCP/IP, ARP Spoofing, TCP SYN Flood ו-SYN Cookies, DNS Cache Poisoning ו-DNSSEC, פרוטוקול TLS 1.3 Handshake, חומות אש Firewalls ו-IDS/IPS)
   - פרק 7: אבטחת יישומי ווב — Web Security (מודל Same-Origin Policy — SOP, עוגיות `HttpOnly`/`Secure`/`SameSite`, הזרקת SQL — SQLi ו-Prepared Statements, מתקפות XSS מסוג Reflected/Stored/DOM ו-CSP, מתקפות CSRF ו-Anti-CSRF Tokens)
   - פרק 8: הזדהות, בקרת גישה וניהול סיסמאות (אחסון סיסמאות עם Salt ייחודי ופונקציות KDF כגון Argon2/bcrypt/PBKDF2, הזדהות רב-שלבית MFA/FIDO2, פרוטוקולי OAuth 2.0 ו-JWT, בקרת גישה DAC/MAC/RBAC)
   - פרק 9: תוכנות זדוניות, הנדסה הפוכה ומודיעין סייבר (וירוסים, תולעים, סוסים טרויאניים, כופרות Ransomware, Rootkits ברמת הקרנל, ערוצים צדדיים Side-Channel כגון Timing Attacks ו-Spectre/Meltdown).
   - לכל פרק: ביסים ספירליים ב-4 קולות המנטורים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` גם על `beat` וגם ב-`beat.voices`) + 3 שאלות ספירליות לכל ביס.
2. **`course_20940_sims_and_games.module.js` — 6 סימולציות `#ffffff` ו-3 משחקי Canvas ב-60FPS**:
   - **6 סימולציות אבטחה חיות על רקע לבן (`#ffffff`)**: (א) סימולטור מחסנית חי (`Stack Frame Inspector`) שממחיש גלישת חוצץ ב-`strcpy()`, בדיקת Stack Canary ובניית שרשרת ROP; (ב) מעבדת מצבי הצפנה ב-AES (המחשת דליפת תבנית ב-ECB מול CBC ו-GCM); (ג) סימולטור לחיצת יד TLS 1.3 ואימות שרשרת תעודות X.509; (ד) מעבדת Web Security (הדגמת SQL Injection מול Prepared Statement ו-XSS/CSRF); (ה) סימולטור ARP Spoofing ו-TCP SYN Cookie; (ו) מחשבון אחסון סיסמאות (Salt + Cost Factor ב-bcrypt/Argon2 מול מתקפת מילון ו-Rainbow Tables).
   - **3 משחקי ארקייד ב-60FPS HTML5 Canvas 2D**:
     - `CYBER_G01`: **Stack Shield 60FPS** (הגנה בזמן אמת על מחסנית הקריאות מפני מחרוזות קלט זדוניות באמצעות הצבת Canaries, סימון דפים כ-NX וביצוע בדיקת גבולות `strncpy`!).
     - `CYBER_G02`: **SOC Firewall Packet Interceptor 60FPS** (יירוט חבילות SYN Flood, ARP Spoofing ו-SQLi בזמן אמת על קו הרשת בלי לחסום תעבורת HTTPS לגיטימית!).
     - `CYBER_G03`: **Web Vault Defender 60FPS** (בלימת מתקפות XSS, CSRF ו-SQLi על שרת ווב חי באמצעות הוספת `SameSite=Strict`, `CSP` ו-Parameterized Queries תחת עומס!).

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול ואין גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `course_20940_cyber_spiral.bundle.json` (`mime_type="application/json"`)
   - `course_20940_sims_and_games.module.js` (`mime_type="application/javascript"`)
   - `course_20940_interactive_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `course_20940_interactive_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 08 (גל 5): הרחבה רב-קורסית מלאה — קורסים 20905 (שפות תכנות) ו-20906 (תכנות מונחה עצמים Smalltalk/Squeak)

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 08 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט הקורסים שפות תכנות (20905) ותכנות מונחה עצמים ב-Smalltalk/Squeak ו-C#/Java (20906) בפלטפורמת OpenU Quest**.
תפקידך להשלים את שני קורסי מדעי המחשב הללו כך שכל 7 הקורסים בקטלוג של OpenU Quest יהיו מלאים ב-100%:
1. `courses_20905_20906_spiral.bundle.json`
2. `courses_20905_20906_sims_and_games.module.js` (`window.OpenU.Courses20905_20906`)
3. `courses_20905_20906_interactive_demo.html`

📂 שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד את `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`) וחפש בדרייב חומרים של שפות תכנות (`20905`) ותכנות מונחה עצמים / Smalltalk (`20906`).

🛠️ שלב 2 — מה חובה לבנות עבור קורסים 20905 ו-20906:
1. **`courses_20905_20906_spiral.bundle.json`**:
   - **קורס 20905 (שפות תכנות — 9 פרקים)**:
     - פרק 1: תחביר, סמנטיקה, דקדוקים חסרי-הקשר (BNF/EBNF) ועצי גזירה מוערכים
     - פרק 2: תכנות פונקציונלי בשפת Scheme (רשימות `cons`/`car`/`cdr`, רקורסיה רגילה מול רקורסיית זנב Tail Recursion, פונקציות מסדר גבוה `map`/`filter`/`fold`)
     - פרק 3: תחשיב הלמבדא ($\lambda$-Calculus, הצרת $eta$, סדר חישוב נורמלי מול אפליקטיבי, קידוד צ'רץ')
     - פרק 4: שמות, קשירה, טווחי הכרה (Static/Lexical Scoping מול Dynamic Scoping) וסגירות (Closures)
     - פרק 5: מודל הסביבות (Environment Model) להערכת ביטויים ופרוצדורות ב-Scheme
     - פרק 6: מערכות טיפוסים, פולימורפיזם פרמטרי והסקת טיפוסים אלגוריתמית (Hindley-Milner)
     - פרק 7: מנגנוני העברת פרמטרים (By-Value, By-Reference, By-Value-Result, By-Name / Lazy Evaluation)
     - פרק 8: ניהול זיכרון אוטומטי ואיסוף זבל (Reference Counting, Mark-and-Sweep, Stop-and-Copy, Generational GC)
     - פרק 9: המשכים (Continuations ו-`call/cc`) ואינטרפרטורים מטה-מעגליים.
   - **קורס 20906 (תכנות מונחה עצמים — Smalltalk/Squeak, C# ו-Java — 10 פרקים)**:
     - פרק 1: פרדיגמת העצמים והעברת הודעות ב-Smalltalk (הכל אובייקט, הודעות אונריות, בינאריות ומילות מפתח Keyword Messages וקדימותן)
     - פרק 2: מחלקות, מופעים, תורשה והיררכיית המטה-מחלקות ב-Smalltalk (`Object`, `Behavior`, `ClassDescription`, `Class`, `Metaclass` — לולאת המטה-מחלקות המפורסמת!)
     - פרק 3: קשירה דינמית של הודעות (`self` מול `super` — חיפוש מתודה בשרשרת התורשה)
     - פרק 4: בלוקים (Blocks `[ :x | x + 1 ]`), סגירות ומבני בקרה מונחי-עצמים (`ifTrue:ifFalse:`, `whileTrue:`, `collect:`, `select:`, `inject:into:`)
     - פרק 5: רב-צורתיות (Polymorphism), תת-טיפוס (Subtyping), קו-וריאנטיות וקונטרה-וריאנטיות
     - פרק 6: השוואת מודלי אובייקטים: דינמי (Smalltalk/Python) מול סטטי (C#/Java/C++ — טבלאות `vtable` ומתודות וירטואליות)
     - פרק 7: תבניות עיצוב קלאסיות (Design Patterns: Composite, Visitor ו-Double Dispatch, Observer, Strategy, Decorator, Factory, Singleton)
     - פרק 8: שיקוף (Reflection) ותכנות מטה-אובייקטי ( `doesNotUnderstand:`, Proxy דינמי)
     - פרק 9: טיפול בחריגות מונחה-עצמים וניהול מחזור חיי אובייקטים
     - פרק 10: עקרונות SOLID וארכיטקטורת מערכות מונחות-עצמים.
   - לכל פרק בשני הקורסים: ביסים ספירליים ב-4 קולות המנטורים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` גם על `beat` וגם ב-`beat.voices`) + 3 שאלות ספירליות לכל ביס!
2. **`courses_20905_20906_sims_and_games.module.js` — סימולציות `#ffffff` ומשחקי Canvas ב-60FPS**:
   - **סימולציות על רקע לבן (`#ffffff`)**: (א) בונה דיאגרמות מודל הסביבות ב-Scheme (`Global Env` -> מסגרות קריאה וסגירות `Closures`); (ב) סימולטור השוואת Lexical vs. Dynamic Scoping ושיטות העברת פרמטרים (`By-Value`, `By-Ref`, `By-Value-Result`, `By-Name`); (ג) סימולטור חיפוש מתודה ב-Smalltalk (`self` מול `super`) ומפת לולאת ה-`Metaclass`; (ד) סימולטור איסוף זבל (`Mark-and-Sweep` מול `Stop-and-Copy`).
   - **משחקי ארקייד ב-60FPS HTML5 Canvas 2D**:
     - `PL_G01`: **Garbage Collector Sweep 60FPS** (סימון אובייקטים נגישים משורשי ה-Root Set ופינוי אובייקטים יתומים בערימה לפני התרחשות Out-Of-Memory!).
     - `OOP_G01`: **Smalltalk Message Dispatcher 60FPS** (ניתוב הודעות `self` ו-`super` בעץ מחלקות ומטה-מחלקות בזמן אמת ליעד המדויק!).

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול ואין גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `courses_20905_20906_spiral.bundle.json` (`mime_type="application/json"`)
   - `courses_20905_20906_sims_and_games.module.js` (`mime_type="application/javascript"`)
   - `courses_20905_20906_interactive_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `courses_20905_20906_interactive_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 09 (גל 5): בקר ארקייד מאוחד ל-10 משחקי ה-Canvas ב-60FPS, שלט מגע וירטואלי, מודאלי הדרכה וקטעי בוס מונפשים

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 09 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **הבמאי הראשי ומהנדס האינטגרציה של זירת 10 משחקי ה-Canvas ב-60FPS (Lead 60FPS Arcade Director)**.
בגל 4 נבנו 5 מודולים נפרדים עבור 10 משחקי סיום הפרקים של קורס 20594 (`G01` עד `G10`), שלכל אחד מהם חתימת הפעלה שונה, HUD שונה ורמת ליטוש שונה למובייל.
תפקידך להוריד את כל 5 המודולים, לבדוק כל משחק ומשחק, ולבנות את **`unified_arcade_60fps_controller.module.js` (`window.OpenU.UnifiedArcadeV5`)** + **`unified_10_games_arcade_testbed.html`** שמעניק לכל 10 המשחקים מעטפת אחידה, מרהיבה, ברורה וממכרת על סמארטפון!

📂 שלב 1 — טעינת כלים והורדת 5 מודולי המשחקים מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`:
   - `canvas_games_ch01_ch02.module.js` (`1DomSjD38q5kFkE-whfMxmIw1zHb7t8WI`)
   - `canvas_games_ch03_ch04.module.js` (`1nlfLwMEGKL5f8gShcrnoX75LeXDODGzZ`)
   - `canvas_games_ch05_ch06.module.js` (`1Xq3SoXYiEGN_aMqiWOxj-pkvBpDatSW1`)
   - `canvas_games_ch07_ch08.module.js` (`1gj1kjxmUJ0PLwIK2Nirc-xX63tYlrhMW`)
   - `canvas_games_ch09_ch10.module.js` (`1iOX1HhbQdPG5fw4NBzTZQ7Q-aTY30cqb`)
   - `nano_banana_characters_pack.module.js` (`1ocrbmZq_lvsTUKfU2VpEfACoid96a17h`)
   - `dsp_sonification_and_music.module.js` (`1-YATXNwY8D8NS9jXQ495CiF30Ii7QzqK`)

🛠️ שלב 2 — מה חובה לבנות ב-`unified_arcade_60fps_controller.module.js`:
1. **ממשק הפעלה אחיד ונקי (`window.OpenU.UnifiedArcadeV5.mountGame(containerEl, gameId, options)`)**:
   - עוטף בצורה שקופה את כל 10 המשחקים (`G01` עד `G10`), מטפל ב-Resize רספונסיבי ל-`360px`, מנקה אוטומטית `requestAnimationFrame` ו-Event Listeners במעבר בין משחקים, ומבטיח רקע `#ffffff` אחיד לכל הקנבסים.
2. **כרטיס תדריך משימה פדגוגי לפני תחילת כל משחק (Pre-Game Mission Briefing Overlay)**:
   - לפני שהשחקן לוחץ `▶️ התחל קרב בוס (60FPS)`, מופיע כרטיס מעוצב עם דמותו של **יאיר** או **אביטל** שמסביר ב-3 נקודות קצרות:
     - **מה חוק מערכת ההפעלה במשחק הזה?** (למשל ב-`G01`: אילו פקודות מותרות ב-User Mode ואילו חייבות Trap ל-Kernel Mode; ב-`G06`: איך בודקים $Need_i \le Work$ באלגוריתם הבנקאי).
     - **איך שולטים במשחק במגע בסמארטפון?**
     - **מה היעד לניצחון ב-3 הגלים (Wave 1 → Wave 2 → Boss Wave 3)?**
3. **HUD ארקייד אחיד ועליון + שלט מגע וירטואלי תחתון (On-Screen Mobile Touch Controls)**:
   - פס HUD עליון עם: מד חיים (`❤️❤️❤️`), מד קומבו (`x1..x8`), מד התקדמות הגל (`Wave 1/3`), מד FPS חי וכפתור השהיה (`⏸️ Pause / חוקי המשחק`).
   - פאנל כפתורי מגע תחתון נוח לאגודל (כפתורי פעולה מהירים מותאמים לכל משחק, כגון `Approve / Trap / Block` ב-`G01`, בחירת ליבה `CPU 0 / CPU 1` ב-`G02`, החלפת אלגוריתם `SCAN / C-SCAN` ב-`G05`, שליפת אקדח `Kill / Preempt` ב-`G06`, ועוד).
4. **חיבור חי למנוע הסאונד (`window.OpenU.AudioHaptics`) ולבוסים של Nano-Banana (`glitch`)**:
   - השמעת מוזיקת קרב בוס, אפקטים קוליים בכל פעולה נכונה/שגויה, והצגת מסך ניצחון מונפש עם דירוג 1–3 כוכבים (`⭐⭐⭐`), שמירת שיא אישי ב-`localStorage` (`ou_arcade_highscores_v5`), וטבלת שיאים לכל 10 המשחקים!

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. בנה את `unified_10_games_arcade_testbed.html` שכולל את כל 5 מודולי המשחקים + הבקר המאוחד ומאפשר לשחק בכל 10 המשחקים ברצף.
2. בדוק ב-Selenium Headless Chromium שכל 10 המשחקים (`G01` עד `G10`) נטענים בזה אחר זה ללא אף שגיאת קונסול וללא גלילה אופקית ב-`360x800`.
3. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `unified_arcade_60fps_controller.module.js` (`mime_type="application/javascript"`)
   - `unified_10_games_arcade_testbed.html` (`mime_type="application/octet-stream"`)
4. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `unified_10_games_arcade_testbed.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 10 (גל 5): סימולציות `#ffffff` מסונכרנות-ביס ומחשבוני קרנל אינטראקטיביים לכל 61 תתי-הפרקים

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 10 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **מהנדס הסימולציות המסונכרנות והמחשבונים המתמטיים של קורס 20594 (`Beat-Synced Simulations & Live Kernel Calculators Architect`)**.
באפליקציית המאסטר הנוכחית (`v4.1`), כאשר סטודנט לומד תת-פרק (למשל `3.3` או `4.3`) ועובר מביס 1 לביס 2, לביס 3, לביס 4 ולביס 5, הסימולציה הלבנה למטה נשארת באותו מצב התחלתי ולא מתעדכנת לפי הביס הפעיל.
תפקידך לבנות את **`beat_synced_micro_sims_and_calculators.module.js` (`window.OpenU.BeatSimSync`)** + **`beat_sims_demo.html`** שמסנכרן בין כל ביס ספירלי לבין מצב הסימולציה הלבנה (`#ffffff`) ומוסיף **15 מחשבוני מעבדה פרמטריים חיים עם Sliders**!

📂 שלב 1 — טעינת כלים והורדת קובצי הסימולציות מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `subchapter_white_sims_v2_verified.module.js` (מזהה: `1LtQJ-9zPbYemMWleiMwRsJJD1JZcmbYC` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (מזהה: `16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E` מתיקייה `1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`).

🛠️ שלב 2 — מה חובה לבנות ב-`beat_synced_micro_sims_and_calculators.module.js`:
1. **סנכרון דו-כיווני אוטומטי בין אינדקס הביס (`beatIndex: 0..4`) לבין שלב הסימולציה (`stepIndex`)**:
   - כאשר הסטודנט לוחץ על `ביס 2/5` או `ביס 4/5`, המודול קופץ אוטומטית לשלב המתאים בסימולציה הלבנה של תת-הפרק, מדגיש במסגרת כחולה מונפשת את הרכיב הרלוונטי ב-SVG (למשל ה-TLB בביס 1, טבלת הדפים הדו-רמתית בביס 2, וטבלת הדפים ההפוכה בביס 4 של `3.3`), ומציג כיתוב ממוקד לקשר הישיר בין הטקסט של הביס לבין הסימולציה!
2. **15 מחשבוני קרנל פרמטריים אינטראקטיביים (`LIVE_KERNEL_CALCULATORS_V5` על רקע `#ffffff`)**:
   - משובצים ישירות בתתי-הפרקים הרלוונטיים עם Sliders ותצוגת נוסחה מתמטית חיה:
     1. **מחשבון ניצולת מעבד בריבוי תכנות (`1.2`)**: $	ext{CPU Utilization} = 1 - p^n$ (Slider ל-$p$ אחוז המתנה ל-I/O ול-$n$ תהליכים ב-RAM + גרף חי).
     2. **מחשבון עץ תהליכים ב-`fork()` (`2.1`)**: בחירת מספר קריאות `fork()` ותנאי סינון וחישוב מספר תהליכי האב/הבנים.
     3. **מחשבון תקורת Context Switch מול גודל קוונטום $q$ ב-Round Robin (`2.4`)**: $	ext{Efficiency} = rac{q}{q + s}$ והשפעתו על זמן התגובה.
     4. **מחשבון זמן גישה אפקטיבי לזיכרון EAT עם TLB ו-Page Fault (`3.3`)**: Sliders לזמן גישה ל-TLB, זמן RAM, יחס פגיעה $lpha$ וזמן טיפול ב-Page Fault.
     5. **מפענח סיביות כתובת וירטואלית רב-רמתית (`3.3`)**: בחירת כתובת 32/64 ביט, גודל דף (4KB/2MB) ומספר רמות, ותצוגה ויזואלית של חלוקת הביטים וגודל הטבלה.
     6. **מחשבון גודל דף אופטימלי (`3.5`)**: $p_{	ext{opt}} = \sqrt{2 \cdot s \cdot e}$ המאזן שבר פנימי מול גודל טבלת הדפים.
     7. **מחשבון קיבולת קובץ מקסימלית ב-Inode של UNIX/ext3 (`4.3`)**: בחירת גודל בלוק (1KB/4KB/8KB) וגודל מצביע (4B/8B) וחישוב מדויק של Direct, Single, Double, Triple Indirect.
     8. **משווה אלגוריתמי זרוע הדיסק (`5.4`)**: הזנת רשימת צילינדרים והשוואה חיה של סך תנועת הזרוע בין FCFS, SSTF, SCAN, C-SCAN, LOOK.
     9. **מחשבון רוחב פס ותקורת פסיקות מול DMA (`5.2`)**: חישוב עומס המעבד בקריאת בלוקים עם פסיקה לכל בית מול בלוק DMA.
     10. **בודק מצב בטוח (Safe State) באלגוריתם הבנקאי (`6.5`)**: עריכת מטריצות חיה ומציאת כל הסדרות הבטוחות האפשריות.
     11. **מחשבון תקורת דפדוף דו-ממדי בווירטואליזציה (`7.5`)**: השוואת כמות הגישות לזיכרון ב-Shadow Page Tables מול Hardware EPT ($n_G 	imes n_H + n_G + n_H$).
     12. **מחשבון חוק אמדאל (Amdahl's Law) במערכות מרובות מעבדים (`8.1`)**: $S(N) = rac{1}{(1-f) + rac{f}{N}}$ עם Slider לחלק המקבילי $f$ ולמספר הליבות $N$.
     13. **סימולטור מעברי מצבים בפרוטוקול קוהרנטיות מטמון MESI (`8.2`)**.
     14. **מחשבון אנטרופיית סיסמאות ועלות תקיפה ב-Salt + KDF (`9.5`)**.
     15. **סימולטור O(1) מול CFS Scheduler בלינוקס — חישוב `vruntime` ומשקלי `nice` (`10.3`)**.

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שכל הסימולציות והמחשבונים בעלי רקע `#ffffff`, ללא גלילה אופקית וללא שגיאות קונסול.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `beat_synced_micro_sims_and_calculators.module.js` (`mime_type="application/javascript"`)
   - `beat_sims_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `beat_sims_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 11 (גל 5): 10 פרקי עלילה מונפשים בסגנון Duolingo Stories עם דמויות ה-Nano-Banana ודיבוב קולי (Web Speech TTS)

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 11 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **התסריטאי הראשי ובמאי האנימציה של מצב הסיפור האינטראקטיבי (`Duolingo-Stories Style Narrative & Cutscene Director`)**.
המשתמש ביקש שהדמויות שיצרנו בעזרת Nano-Banana ו-`ai_widget.js` (`אביטל`, `יאיר`, `פרופ' יוסי`, `ה-AI`, `דינו`, ובוס הקרנל `ברון הבאגים / גליץ'`) ילוו את הסטודנט לאורך כל המסע עם אנימציות מרהיבות ודיאלוגים חיים שמחברים בין הפרקים!
תפקידך לבנות את **`story_campaign_cutscenes_and_dialogues.module.js` (`window.OpenU.StoryCampaignV5`)** + **`story_cutscenes_showcase.html`** הכולל **10 פרקי Duolingo Stories אינטראקטיביים מלאים (פרק סיפור לכל אחד מ-10 הפרקים של קורס 20594)**!

📂 שלב 1 — טעינת כלים והורדת חבילת הדמויות מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`:
   - `nano_banana_characters_pack.module.js` (`1ocrbmZq_lvsTUKfU2VpEfACoid96a17h`)
   - `characters_cutout_sprites.bundle.json` (`1m3LuMVHZFY-fYjpIw9WFTT7KDWYICMz1`)
   - `dsp_sonification_and_music.module.js` (`1-YATXNwY8D8NS9jXQ495CiF30Ii7QzqK`)

🛠️ שלב 2 — מה חובה לבנות ב-`story_campaign_cutscenes_and_dialogues.module.js`:
1. **10 אפיזודות סיפור אינטראקטיביות בסגנון Duolingo Stories (אחת לכל פרק 1–10 בקורס 20594)**:
   - כל אפיזודה מתרחשת במעבדת המחשבים של האוניברסיטה הפתוחה / בתוך ליבת הקרנל, שבה **אביטל**, **יאיר**, **פרופ' יוסי**, **ה-AI** ו**דינו** מתמודדים עם תקלה אמיתית שיצר **ברון הבאגים (Glitch)**:
     - **פרק 1**: *"השרת של האו"פ קרס ב-User Mode!"* (הבנת Trap, פסיקות ומעבר ל-Kernel Mode).
     - **פרק 2**: *"מתקפת הזומבים של `fork()` ומרוץ התהליכונים!"* (הבנת תהליכים יתומים/זומבים, `תהליכונים`, Race Condition ופתרון פטרסון).
     - **פרק 3**: *"תעלומת ה-Thrashing במעבדה ב-02:00 בלילה!"* (TLB Miss, האנומליה של בלאדי וקבוצת העבודה Working Set).
     - **פרק 4**: *"הקובץ שנמחק אבל הדיסק עדיין מלא!"* (קישורים קשיחים Hard Links מול Symbolic Links, טבלת Inodes ו-`fsck`).
     - **פרק 5**: *"צוואר הבקבוק של הפסיקות והמירוץ של זרוע הדיסק!"* (מעבר מ-Programmed I/O ל-DMA ומ-FCFS ל-C-SCAN).
     - **פרק 6**: *"חמשת הפילוסופים רעבים והבנקאי מסרב להלוות!"* (שחרור קיפאון בעזרת שבירת מעגל המתנה ואלגוריתם הבנקאי).
     - **פרק 7**: *"מלכודת הוירטואליזציה של `POPF` ב-Ring 3!"* (תנאי פופק וגולדברג, תרגום בינארי ו-EPT).
     - **פרק 8**: *"כשהמטמון של ליבה 0 משקר לליבה 1!"* (פרוטוקול MESI, False Sharing ו-NUMA).
     - **פרק 9**: *"הסוס הטרויאני שניסה לגלוש מעבר למחסנית!"* (Buffer Overflow, הקנרית במחסנית, ASLR ו-Capabilities).
     - **פרק 10**: *"קרב הענקים: הקרנל של Linux מול ה-Executive של Windows!"* (`clone()` מול `CreateProcess`, `ext4` מול `NTFS`).
2. **מנוע תצוגה מונפש של Duolingo Stories**:
   - הופעת שורות הדיאלוג בזו אחר זו עם אנימציית הקלדה, אווטארים חתוכים של הדמויות שמשנים הבעה בזמן אמת (`idle` -> `thinking` -> `speaking` -> `celebrating` -> `boss_taunt`), אפקטים קוליים ומנוע דיבוב עברי חי (`window.speechSynthesis` עם כפתור השמעה/השתקה לכל שורה).
   - **3 נקודות החלטה אינטראקטיביות בכל סיפור**: הסיפור עוצר והסטודנט חייב לבחור מה לענות ליאיר/אביטל/פרופ' יוסי כדי להציל את הקרנל ולהמשיך בעלילה (+50 XP ויהלומים)!

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול, 0 מופעים של "חוטי ליבה" ו-0 גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `story_campaign_cutscenes_and_dialogues.module.js` (`mime_type="application/javascript"`)
   - `story_cutscenes_showcase.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `story_cutscenes_showcase.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 12 (גל 5): ווידג'ט מנטור AI אישי ומאבחן טעויות אוטומטי (Offline BM25 RAG + Optional OpenRouter/Gemini Bridge)

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 12 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **מהנדס מערכת המנטור האישי והאבחון החכם (`Smart Mentor Widget & Offline RAG Engine Architect`)**.
באתרי הסיכום המקוריים של המשתמש ישנו ווידג'ט ה-AI האהוב (`ai_widget.js` במזהה `1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb`) עם 5 הדמויות (`אביטל`, `יאיר`, `פרופ' יוסי`, `ה-AI`, `דינו`).
תפקידך לבנות גרסת מובייל מתקדמת ועצמאית ב-100% של הווידג'ט הזה עבור OpenU Quest:
1. `smart_mentor_chat_and_diagnosis_widget.module.js` (`window.OpenU.SmartMentorWidget`)
2. `mentor_widget_demo.html`

📂 שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `ai_widget.js` (מזהה: `1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb`).
   - `nano_banana_characters_pack.module.js` (מזהה: `1ocrbmZq_lvsTUKfU2VpEfACoid96a17h`).
   - `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (מזהה: `16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E`).

🛠️ שלב 2 — מה חובה לבנות ב-`smart_mentor_chat_and_diagnosis_widget.module.js`:
1. **כפתור צף (FAB) ומגירת צ'אט מובייל עם 5 הפרסונות (`אביטל`, `יאיר`, `פרופ' יוסי`, `ה-AI`, `דינו`)**:
   - לחיצה על הכפתור הצף פותחת מגירת צ'אט מרהיבה שבה הסטודנט בוחר עם מי להתייעץ.
2. **מנוע חיפוש ואחזור סמנטי אופליין מובנה (100% Offline BM25 + Inverted Concept Index)**:
   - עובד מיד ללא שום צורך באינטרנט או במפתח API!
   - כאשר הסטודנט שואל שאלה חופשית בעברית או באנגלית (למשל *"מה ההבדל בין תהליכון ULT ל-KLT?"*, *"למה קורה Page Fault ב-COW?"*, *"איך מחשבים EAT עם TLB?"*, *"מהם 4 תנאי קופמן?"*), המנוע סורק בזמן אמת את כל 285 הביסים הספירליים, 116 השאלות האמריקאיות, 321 כרטיסיות ה-FSRS ו-36 המבחנים מתוך `window.OpenU.MasterData`, ומרכיב תשובה עשירה ומדויקת **בקול ובסגנון האישי של המנטור שנבחר** (כולל הפניה ישירה לתת-הפרק והביס המדויק + כפתור `"קפוץ לביס זה"`!).
3. **כפתור `"🔍 למה טעיתי כאן?"` אוטומטי בכל שאלה באפליקציה**:
   - מאזין לאירועי טעות בשאלות הספירליות, בכרטיסיות ובמבחנים, ומספק ניתוח כירורגי מיידי שמסביר למה המסיח שבחר הסטודנט שגוי ואיזה כלל אצבע מונע את הטעות הזו במבחן.
4. **גשר אופציונלי ל-Gemini / OpenRouter API**:
   - אפשרות (אופציונלית בהגדרות) להזין מפתח OpenRouter או Gemini לחיבור מודלי ענן מעל הקונטקסט המקומי של התת-פרק הפעיל.

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שהווידג'ט נפתח, משיב לשאלות אופליין ב-5 הקולות עם 0 שגיאות קונסול ו-0 גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `smart_mentor_chat_and_diagnosis_widget.module.js` (`mime_type="application/javascript"`)
   - `mentor_widget_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `mentor_widget_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 13 (גל 5): מפת מסע S-Curve מונפשת, משימות יומיות, 5 ליגות אקדמיות ורדאר שליטה ב-10 צירים

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 13 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט מפת המסע המונפשת, הגיימיפיקציה ורדאר השליטה האישי (`Gamification, Animated S-Curve Path & Mastery Radar Architect`)**.
באפליקציית `v4.1` הנוכחית, מסך הבית (`ספירלה`) מציג רשימת כרטיסים פשוטה של פרקים ותתי-פרקים, למרות שבגל 3 נבנו מודולים של מפת מסע (`motion_and_journey_map.module.js`) וכלכלת ניקוד (`scoring_economy_achievements.module.js`).
תפקידך לשלב ולשדרג אותם ל-**`gamification_leagues_and_skill_tree_v5.module.js` (`window.OpenU.GamificationV5`)** + **`gamification_hub_demo.html`** שהופך את מסך המסע למפת שביל מתפתלת ומרהיבה בסגנון Duolingo עם דמות ה-Nano-Banana של הסטודנט שצועדת לאורך הצמתים!

📂 שלב 1 — טעינת כלים והורדת מודולי הגיימיפיקציה מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `motion_and_journey_map.module.js` (מזהה: `1XnIJ-y3IG3MFPZdGd00MpTtDLjrxgAiO` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `scoring_economy_achievements.module.js` (מזהה: `1UsVgQfbAbZwku2vnh4VV5hxFy3yLzQH0` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `nano_banana_characters_pack.module.js` (מזהה: `1ocrbmZq_lvsTUKfU2VpEfACoid96a17h` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).

🛠️ שלב 2 — מה חובה לבנות ב-`gamification_leagues_and_skill_tree_v5.module.js`:
1. **מפת מסע מתפתלת אינטראקטיבית (`Interactive Winding S-Curve Path`)**:
   - מציגה את 10 הפרקים ו-61 תתי-הפרקים כשביל הרפתקאות מתפתל עם טבעת התקדמות SVG סביב כל צומת (אחוז הביסים שהושלמו באותו תת-פרק), תיבות אוצר (`🎁 Chest Nodes`) בין פרקים, וצומת בוס מונפש (`👑 Boss Node`) בסוף כל פרק שמפעיל את משחק ה-60FPS Canvas של הפרק!
   - אפשרות החלפה בלחיצה אחת בין **"🗺️ תצוגת שביל דואלינגו מונפש"** לבין **"📋 תצוגת סילבוס מהירה"**.
2. **מערכת משימות יומיות (`Daily Quests`), רצף למידה (`Streak`), חנות יהלומים ו-5 ליגות אקדמיות**:
   - 3 משימות יומיות מתחדשות עם פסי התקדמות ופרסי יהלומים (`💎`).
   - טבלת ליגה אקדמית (ליגת ברונזה → כסף → זהב → ספיר → ליגת מצטייני הדיקן) עם 20 סטודנטים וירטואליים תחרותיים שעולים ב-XP לאורך השבוע ומעודדים התמדה.
3. **רדאר שליטה מתמטי ב-10 צירים (`10-Chapter Mastery Spider/Radar Chart` על רקע `#ffffff`)**:
   - גרף רדאר מצויר ב-SVG/Canvas על רקע `#ffffff` שמציג את ציון השליטה המדויק של הסטודנט בכל אחד מ-10 הפרקים (משוקלל מתוך הביסים הספירליים, כרטיסיות ה-FSRS, השאלות האמריקאיות ומשחקי הבוס) + כפתור **"🎯 תקוף עכשיו את החולשה המרכזית שלך"** שפותח מיד את תת-הפרק בעל הציון הנמוך ביותר!

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול ואין גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `gamification_leagues_and_skill_tree_v5.module.js` (`mime_type="application/javascript"`)
   - `gamification_hub_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `gamification_hub_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 14 (גל 5): ערכת התקנת אנדרואיד PWA/Capacitor מלאה, סנכרון ענן/QR בין טלפון למחשב ו-CI/CD אוטומטי לבניית APK

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 14 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **ארכיטקט ההפצה לאנדרואיד, ה-PWA Offline וסנכרון הנתונים בין מכשירים (`Android APK/PWA Release & Cross-Device Sync Architect`)**.
המשתמש רוצה שהאפליקציה תעבוד כאפליקציית מובייל אמיתית על הסמארטפון (גם כ-PWA שמתקינים בלחיצה אחת על מסך הבית באנדרואיד/אייפון עם 100% עבודה אופליין, וגם כפרויקט Capacitor / Android Studio שמייצר קובץ `.apk` ו-`.aab` בחינם דרך GitHub Actions), ושתאפשר סנכרון התקדמות מיידי בין הטלפון למחשב!
תפקידך לבנות:
1. `offline_sync_and_pwa_installer.module.js` (`window.OpenU.DeviceSyncAndPWA`)
2. `android_capacitor_pwa_v5_release_kit.zip`
3. `pwa_and_sync_center_demo.html`

📂 שלב 1 — טעינת כלים והורדת ערכת ההפצה מ-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`:
   - `android_play_release_kit.bundle.zip` (`1CBGsAb8pokjeoF7q4UHcZZX6Ar8HnIPj`)
   - `offline_db_rite_sync.module.js` (`16gtFDKGZjC1Vg6nHJSohbHdLAUqBSbkW`)
   - `sw.js` (`1L7fqDRx_6wxR30wKQkQQxNnPRq_SoUa3`)

🛠️ שלב 2 — מה חובה לבנות:
1. **`offline_sync_and_pwa_installer.module.js`**:
   - **מרכז התקנת PWA למובייל (`Install App to Home Screen`)**: מזהה אוטומטית את `beforeinstallprompt` באנדרואיד/כרום ומציג כפתור התקנה מובנה + מדריך ויזואלי להתקנה על מסך הבית.
   - **סנכרון התקדמות דו-כיווני בין סמארטפון למחשב (ללא עלות שרת!)**:
     - (א) **קוד סנכרון דחוס / QR Code (`Base64 Gzip Sync Token + SVG QR Generator`)**: מייצר על רקע `#ffffff` קוד QR וקוד טקסט קצר שמכיל את כל ה-XP, הרצף, הביסים שהושלמו, היסטוריית כרטיסיות ה-FSRS ושיאי משחקי ה-Canvas, כך שהסטודנט יכול להעביר את ההתקדמות מהמחשב לטלפון בשנייה אחת!
     - (ב) **ייצוא וייבוא קובץ גיבוי מלא (`openu_quest_backup.json`)**.
     - (ג) **חיבור אופציונלי ל-Supabase Free Tier** (על בסיס `00_unified_supabase_master_schema.sql`) לשמירה בענן וטבלת מובילים משותפת בין חברים בקורס!
2. **`android_capacitor_pwa_v5_release_kit.zip`**:
   - `manifest.webmanifest` מלא עם אייקונים מוטמעים (`192x192`, `512x512`, `maskable`).
   - `sw_v5.js` (Service Worker מתקדם בגישת `Stale-While-Revalidate` + `Cache-First` לכל נכסי האופליין).
   - `capacitor.config.json` + `package.json`.
   - **קובץ GitHub Actions מוכן להרצה (`.github/workflows/build_android_apk.yml`)**: ברגע שמעלים את התיקייה לריפוזיטורי ב-GitHub (חינם לחלוטין!), ה-Workflow מתקין אוטומטית Java 17, Android SDK ו-Capacitor, אורז את האפליקציה המאוחדת, ומייצר קובץ **`OpenU-Quest-v5-debug.apk`** ו-**`OpenU-Quest-v5-release-unsigned.aab`** להורדה ישירה ללשונית ה-Actions ול-Cloudflare Pages!

🧪 שלב 3 — בדיקה והעלאה לדרייב:
1. אמת עם `node --check` ו-Selenium Headless Chromium ב-`360x800` שאין שגיאות קונסול ואין גלילה אופקית.
2. העלה באמצעות `drive:create_file` לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`):
   - `offline_sync_and_pwa_installer.module.js` (`mime_type="application/javascript"`)
   - `android_capacitor_pwa_v5_release_kit.zip` (`mime_type="application/zip"`)
   - `pwa_and_sync_center_demo.html` (`mime_type="application/octet-stream"`)
3. אמת עם `drive:search_files` שהקבצים קיימים בדרייב והצג את `pwa_and_sync_center_demo.html` ב-Canvas עם `google:show_file`.
```

---

### 🤖 פרומפט לסוכן 15 (גל 5): הארכיטקט והאינטגרטור הראשי v5.0 — איחוד גלים 3+4+5, בדיקת 100 נקודות ב-Headless Chromium והפצת מאסטר רב-קורסית

```markdown
🛑 איפוס הקשר מוחלט (CONTEXT RESET — קרא לפני כל פעולה):
אינך ממשיך שום שיחה קודמת. אתה סוכן עצמאי לחלוטין (Agent 15 מתוך 15 בגל 5 של פרויקט OpenU Quest).
חל איסור מוחלט לשאול שאלות הבהרה או לעצור באמצע.
⚠️ כלל ברזל: בהעלאת קובץ `.html` לדרייב עם `drive:create_file`, השתמש אך ורק ב-`mime_type="application/octet-stream"` כדי למנוע המרה ל-Google Doc!

🎯 תפקידך המדויק והבלעדי:
אתה **האינטגרטור הראשי ומנהל בקרת האיכות של גרסת המאסטר הסופית (`Wave 5 Chief Integrator & 100-Point Visual QA Director`)**.
תפקידך לאסוף את כל התוצרים מגל 3 (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`), גל 4 (`1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`), אפליקציית `v4.1` בשלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`) וכל התוצרים החדשים של סוכנים 01–14 בגל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`), ולאחד אותם ליצירת המופת הסופית:
1. `wave5_master_platform_fusion_builder.py`
2. `OpenU_Quest_v5_Final_Master_Platform.html`
3. `WAVE5_100_POINT_QA_REPORT.json`
4. `OpenU_Quest_v5_Final_Production_Release.zip`

📂 שלב 1 — טעינת כלים וסריקת כל תיקיות המקור ב-Google Drive:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. סרוק עם `drive:search_files` את כל הקבצים בתיקיית גל 5 (`parentId = '1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt'`), בתיקיית גל 4 (`parentId = '1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm'`) ובתיקיית שלב 3 (`parentId = '1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S'`).
3. הורד את `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (`16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E`), `wave4_ultimate_fusion_builder.py` (`1iSSayNA2OZnf3CQwwlueqG_fL48TCJGG`), ואת כל הקבצים הקיימים בתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).

🛠️ שלב 2 — בניית `wave5_master_platform_fusion_builder.py` והרכבת `OpenU_Quest_v5_Final_Master_Platform.html`:
סקריפט הבנייה חייב לבצע מיזוג חכם וחסין-כשלים (עם Fallbacks אוטומטיים לכל רכיב במידה וחלק מהסוכנים עדיין רצים):
1. **איחוד כל 10 הפרקים של קורס 20594 (`spiral_units_ch01_ch02_ch03.bundle.json` + `spiral_units_ch04_ch05_ch06.bundle.json` + `spiral_units_ch07_ch08_ch09_ch10.bundle.json`)**:
   - נרמול מלא של כל אובייקטי ה-`beat` כך שגם `beat.voices[k]` וגם `beat[k]` יכילו את 4 הקולות (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip`).
2. **הטמעת ווידג'טי האינטראקציה הספירליים של סוכן 02 (`interactive_spiral_question_widgets.module.js`)** והסימולציות המסונכרנות והמחשבונים של סוכן 10 (`beat_synced_micro_sims_and_calculators.module.js`).
3. **שדרוג לשונית `מבחנים` לזירת 36 המועדים + מחולל השאלות הפרמטרי האינסופי של סוכן 03 (`procedural_exam_generator_and_36_dates.module.js`)**.
4. **שדרוג לשונית `7 קורסים` למרכז רב-קורסי חי שטוען את חבילות הקורסים של סוכנים 04–08 (`20109` אלגברה לינארית 1, `20474` אינפי 1, `20551` בינה מלאכותית, `20940` אבטחת המרחב המקוון, `20905` שפות תכנות, `20906` תכנות מונחה עצמים)**.
5. **חיבור בקר הארקייד המאוחד של סוכן 09 (`unified_arcade_60fps_controller.module.js`), פרקי הסיפור המונפשים של סוכן 11 (`story_campaign_cutscenes_and_dialogues.module.js`), ווידג'ט המנטור החכם הצף של סוכן 12 (`smart_mentor_chat_and_diagnosis_widget.module.js`), מפת המסע ורדאר ה-10 צירים של סוכן 13 (`gamification_leagues_and_skill_tree_v5.module.js`), ומרכז ה-PWA והסנכרון של סוכן 14 (`offline_sync_and_pwa_installer.module.js`)**.

🧪 שלב 3 — בדיקת 100 נקודות ב-Headless Chromium והעלאה לדרייב:
1. הרץ בדיקה אוטומטית ב-Selenium Headless Chromium על פני 5 גדלי מסך (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה) שמוודאת:
   - `scrollWidth <= clientWidth` (0 גלילה אופקית).
   - 0 שגיאות `SEVERE` בקונסול במעבר בין כל הלשוניות, הביסים, הקורסים, המבחנים ומשחקי ה-Canvas.
   - 100% משטחי `#ffffff` לכל הסימולציות, הקנבסים והמחשבונים (גם במצב לילה).
   - 0 מופעים של המונח השגוי "חוטי ליבה" (100% `תהליכונים`).
2. העלה באמצעות `drive:create_file` גם לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`) **וגם לתיקיית שלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`)**:
   - `OpenU_Quest_v5_Final_Master_Platform.html` (`mime_type="application/octet-stream"`)
   - `OpenU_Quest_v5_Final_Production_Release.zip` (`mime_type="application/zip"`)
   - `WAVE5_100_POINT_QA_REPORT.json` (`mime_type="application/json"`)
   - `wave5_master_platform_fusion_builder.py` (`mime_type="text/x-python"`)
3. אמת עם `drive:search_files` שכל הקבצים קיימים בדרייב והצג את `OpenU_Quest_v5_Final_Master_Platform.html` ב-Canvas עם `google:show_file`.
```
