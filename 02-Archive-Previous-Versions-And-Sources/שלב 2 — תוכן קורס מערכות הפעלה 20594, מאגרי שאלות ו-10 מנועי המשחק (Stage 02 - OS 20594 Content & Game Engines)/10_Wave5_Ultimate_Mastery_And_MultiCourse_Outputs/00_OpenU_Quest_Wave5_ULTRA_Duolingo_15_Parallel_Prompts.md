# 🎯 אוגדן הארכיטקט הראשי — גל 5 ULTRA (Duolingo Circle-Path Edition): 15 פרומפטים עצמאיים ומקבילים לעבודה ב-700 סבבי עומק ובקרת איכות

מסמך זה נבנה בהמשך ישיר לשיחת הארכיטקט ומנהל הצוות ([קישור לשיחה](https://share.gemini.google/mBLF8yOyFxyB)) ולאחר איחוד גרסת `v4.1` בתיקיית שלב 3 ([OpenU\_Quest\_v4\_1\_Complete\_285\_Beats\_Master\_App.html](https://drive.google.com/file/d/16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E/view?usp=drivesdk)), והוא מתרגם את כל הדגשים שלך לתוכנית עבודה של **15 סוכנים עצמאיים ומקבילים** ששומרים את תוצריהם בתיקיית גל 5 הייעודית ב-Google Drive: [10\_Wave5\_Ultimate\_Mastery\_And\_MultiCourse\_Outputs](https://drive.google.com/drive/folders/1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt) (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).

## 🏛️ עקרונות העל שהוטמעו בכל אחד מ-15 הפרומפטים להלן

* **מסך כניסה אחד אחיד בסגנון Duolingo (אפס מסכים מבלבלים)**: בראש המסך מופיע **בורר הקורס הפעיל** (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`), ומתחתיו **שביל העיגולים המתפתל (`Winding Duolingo Circle Path`)** שבו מרוכז הכל.  
* **קפיצה חופשית לכל עיגול (100% Free Jump ללא חסימות)**: השביל מסמן בבירור את הנקודה שבה אנו מתקדמים כעת, אך כל עיגול של כל תת-פרק וכל פרק פתוח ללחיצה מיידית ללא חובה לעבור לפי הסדר.  
* **זרימת מצבים שלמה בתוך כל עיגול (`Inside-Circle Multi-State Flow`)**: כניסה לעיגול משלבת ברצף אחד נקי: (1) לימוד ראשוני בביסים קצרים ב-4 קולות המנטורים \+ סימולציה לבנה (`#ffffff`) משולבת, (2) שאלות אינטראקטיביות מיידיות על החומר שנלמד כרגע, (3) שאלות חוזרות מתתי-פרקים קודמים באותו פרק עד שליטה מלאה בפרק, (4) **שימור חוצה-פרקים (`Cross-Chapter Retention`)** שמשלב שאלות מפרק 1 ומפרקים קודמים גם כשנמצאים בפרקים מתקדמים יותר (בנוסף לחיווי 'כתר לחיזוק' על עיגולי פרק 1), ו-(5) **עיגול סיום הפרק** שמשלב משחק 60FPS Canvas 2D עם מקבץ חיזוק שאלות מקיף.  
* **העמקת גרפיקה, מוזיקה, קול ותוכן עם דוגמאות ליצירות מופת ומתודולוגיות מדעיות**: שילוב מפורש של מתודולוגיות *FSRS v4.5*, *Bjork Interleaving*, *Active Testing Effect*, *Dual Coding*, השראות גרפיות מ-*Duolingo (Rive/Lottie)*, *Kurzgesagt*, *3Blue1Brown (Manim)* ו-*Brilliant.org*, והשראות מוזיקליות וקוליות מ-*Lofi Girl*, *C418 (Minecraft)*, *Lena Raine (Celeste)*, *Ben Prunty (FTL)*, *Toby Fox (Undertale)* ו-*Koji Kondo (Nintendo)* יחד עם דיבוב עברי חי (`Web Speech TTS`) ו-Voice Bleeps מסונכרני שפתיים.  
* **פרוטוקול '700 סבבי בקרת איכות' (10 שערי QA אוטומטיים ב-VM)**: כל סוכן מחויב להריץ סבבים חוזרים של בדיקות תחביר, סכמה, עומק תוכן, רינדור ב-Headless Chromium על 5 רזולוציות מובייל, בדיקת `#ffffff`, בדיקת `תהליכונים`, סימולציית לחיצות אוטומטית (Monkey Test) ולולאת העשרה של \+30% לפני השמירה לדרייב.

## 📊 טבלת חלוקת 15 הסוכנים המקביליים (אפס חפיפת קבצים — מוכנים להרצה א-סינכרונית)

| סוכן | תפקיד ומיקוד המשימה | קובצי הפלט הייחודיים בתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt` |
| :---- | :---- | :---- |
| **סוכן 01** | מעטפת ה-Duolingo האחידה: בורר קורסים עליון, שביל עיגולים עם קפיצה חופשית ונגן המצבים בתוך העיגול | `duolingo_circle_path_and_session_shell_v5.module.js`, `duolingo_circle_shell_demo.html` |
| **סוכן 02** | מנוע הזיכרון הפדגוגי (FSRS v4.5 \+ שימור פרק 1 בפרקים מתקדמים) ו-8 מנגנוני שאלות אינטראקטיביים | `cognitive_memory_and_interactive_questions_v5.module.js`, `cognitive_questions_arena_demo.html` |
| **סוכן 03** | תוכן ספירלי מלא לעיגולי פרקים 1–3 (`1.1–3.6`: 90 ביסים ב-4 קולות \+ 360 שאלות ב-4 שכבות זיכרון) | `spiral_units_ch01_ch02_ch03.bundle.json`, `spiral_ch01_03_preview.html` |
| **סוכן 04** | העמקת עיגולי פרקים 4–6 (`4.1–6.7`: נרמול קולות, שאלות שימור מפרקים 1–3 וווידג'טים אינטראקטיביים) | `spiral_units_ch04_ch05_ch06_v5.bundle.json`, `spiral_ch04_06_v5_preview.html` |
| **סוכן 05** | העמקת עיגולי פרקים 7–10 (`7.1–10.7`: נרמול קולות, שאלות שימור מפרקים 1–6 וווידג'טים אינטראקטיביים) | `spiral_units_ch07_ch08_ch09_ch10_v5.bundle.json`, `spiral_ch07_10_v5_preview.html` |
| **סוכן 06** | אולפן הגרפיקה: דמויות Nano-Banana ב-16 מצבים, 61 סמלי עיגולים בסגנון Kurzgesagt ואנימציות Manim | `studio_graphics_characters_and_circle_badges_v5.module.js`, `studio_graphics_showcase_v5.html` |
| **סוכן 07** | אולפן המוזיקה והקול: 6 פסי קול רב-ערוציים (Lofi/C418/Celeste), דיבוב TTS עברי ו-Voice Bleeps | `master_audio_music_and_voice_studio_v5.module.js`, `audio_voice_studio_v5_demo.html` |
| **סוכן 08** | סימולציות לבנות (`#ffffff`) מסונכרנות-ביס ו-18 מחשבוני קרנל חיים משולבים בתוך העיגולים | `beat_synced_white_sims_and_18_calculators_v5.module.js`, `beat_sims_and_calculators_v5_demo.html` |
| **סוכן 09** | עיגולי הסיום של פרקים 1 עד 5: משחקי 60FPS Canvas 2D משולבים עם מקבץ שאלות חיזוק וקרב בוס | `chapter_finales_ch01_to_ch05_boss_and_games_v5.module.js`, `chapter_finales_ch01_05_v5_demo.html` |
| **סוכן 10** | עיגולי הסיום של פרקים 6 עד 10: משחקי 60FPS Canvas 2D משולבים עם מקבץ שאלות חיזוק וקרב בוס | `chapter_finales_ch06_to_ch10_boss_and_games_v5.module.js`, `chapter_finales_ch06_10_v5_demo.html` |
| **סוכן 11** | עיגולי 36 מועדי הבחינות (`2020א–2026ב`), 116 שאלות אמריקאיות ומחולל שאלות מבחן אינסופי ב-15 תבניות | `procedural_exam_generator_and_36_dates_v5.module.js`, `exams_36_interactive_arena_v5.html` |
| **סוכן 12** | מסלול עיגולי Duolingo מלא לקורסים אלגברה לינארית 1 (`20109`) ואינפי 1 (`20474`) \+ סימולציות ומשחקי Canvas | `courses_20109_20474_duolingo_circles_v5.bundle.json`, `courses_20109_20474_sims_and_games_v5.module.js`, `math_courses_20109_20474_duolingo_demo.html` |
| **סוכן 13** | מסלול עיגולי Duolingo מלא לקורסים מבוא לבינה מלאכותית (`20551`) ואבטחת המרחב המקוון (`20940`) | `courses_20551_20940_duolingo_circles_v5.bundle.json`, `courses_20551_20940_sims_and_games_v5.module.js`, `ai_cyber_courses_20551_20940_duolingo_demo.html` |
| **סוכן 14** | מסלול עיגולי Duolingo לקורסים שפות תכנות (`20905`) ו-OOP Smalltalk (`20906`) \+ מנטור AI אופליין ו-QR Sync | `courses_20905_20906_duolingo_circles_v5.bundle.json`, `cs_courses_mentor_and_sync_v5.module.js`, `cs_courses_and_mentor_v5_demo.html` |
| **סוכן 15** | אינטגרטור העל ומנהל 700 בדיקות ה-QA: איחוד כל התוצרים ל-`OpenU_Quest_v5_Ultra_Duolingo_Master_App.html` | `wave5_ultra_duolingo_fusion_builder.py`, `OpenU_Quest_v5_Ultra_Duolingo_Master_App.html`, `OpenU_Quest_v5_Ultra_Production_Release.zip` |

## 🤖 פרומפט לסוכן 01 (גל 5 ULTRA): מעטפת ה-Duolingo האחידה: בורר קורסים עליון, שביל עיגולים עם קפיצה חופשית, ונגן השלבים המאוחד בתוך העיגול (`window.OpenU.DuolingoCircleShellV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 01:

````
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 01 מתוך 15 — Chief Duolingo UX, Winding Circle Path & Inside-Circle Session Player Architect)**:
בגרסה הקודמת (`OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html`, מזהה `16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E`), הממשק פוצל ל-6 לשוניות תחתונות שונות (`ספירלה`, `ארקייד`, `FSRS`, `מעבדות`, `מבחנים`, `7 קורסים`) שיצרו עומס ובלבול בין מסכים.
תפקידך הוא לבנות את **הלב החדש והאחיד של האפליקציה (`duolingo_circle_path_and_session_shell_v5.module.js` + `duolingo_circle_shell_demo.html`)** שמיישם ב-100% את חזון המשתמש:
**מסך כניסה אחד ויחיד, נקי וכיפי בסגנון Duolingo**, שבו:
1. **למעלה**: בורר קורס אלגנטי (`Course Selector Dropdown`) לבחירת הקורס שבו מתמקדים כעת (`20594`, `20109`, `20474`, `20551`, `20940`, `20905`, `20906`) + מד רצף יומי (`🔥`), נקודות XP (`⚡`), לבבות/מגנים, כפתור חיפוש/סימניות מהיר וכפתור סאונד.
2. **במרכז**: שביל העיגולים המתפתל (`S-Curve Winding Circle Nodes`) של כל פרקי הקורס ותתי-הפרקים שלו — שבו **הכל נמצא בתוך העיגולים עצמם**, אפשר להמשיך מהנקודה שבה עצרנו או **לקפוץ בחופשיות מוחלטת לכל עיגול בכל פרק בלי שום חסימה**, ובתוך כל עיגול עוברים שלב-אחר-שלב בין הלימוד הראשוני, הסימולציה הלבנה, השאלות על החומר הנוכחי, השאלות החוזרות מתתי-פרקים קודמים ומהפרקים הקודמים (כמו חזרה על פרק 1 כשנמצאים בפרק 3), ועד לעיגול הסיום של הפרק שמשלב משחק 60FPS וחיזוק שאלות!

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive (בצע מיד ב-Turn 1)**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (מזהה: `16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E` מתיקייה `1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`).
   - `motion_and_journey_map.module.js` (מזהה: `1XnIJ-y3IG3MFPZdGd00MpTtDLjrxgAiO` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `spiral_interleaved_learning_engine.module.js` (מזהה: `1dHNP1hvYr_e5SxsmLfxyivQdYuKa9Lo7` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `nano_banana_characters_pack.module.js` (מזהה: `1ocrbmZq_lvsTUKfU2VpEfACoid96a17h` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `courses_catalog_v4.bundle.json` (מזהה: `1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי מלא לבניית `duolingo_circle_path_and_session_shell_v5.module.js` (`window.OpenU.DuolingoCircleShellV5`)**:
עליך לתכנן ולכתוב מודול ייצור עשיר, מלוטש ונטול תלויות חיצוניות (לפחות 1,800–2,500 שורות קוד איכותי ומפורט) המכיל את 5 תתי-המערכות הבאות:

1. **סרגל עליון מאוחד עם בורר קורסים חכם (`UnifiedTopHeader & CourseSelector`)**:
   - תפריט נפתח (`Dropdown / Bottom-Sheet Picker`) בראש המסך המציג את הקורס הפעיל עם הסמל והפלטה שלו, ומאפשר מעבר מיידי בלחיצה אחת בין כל 7 הקורסים (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 חשבון אינפיניטסימלי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`).
   - כפתור **"🎯 המשך מהנקודה שלי"** שמגלגל את השביל בצורה חלקה (`smooth scroll`) אל העיגול הפעיל הנוכחי של הסטודנט באותו קורס.
   - פס ניווט מהיר של כדורי פרקים (`פרק 1`, `פרק 2` ... `פרק 10`) מתחת לסרגל העליון שמאפשר קפיצה מהירה לכל פרק לאורך השביל בלי לגלול ידנית.

2. **שביל העיגולים המתפתל בהשראת Duolingo & Monument Valley (`WindingSCurveCircleMap`)**:
   - כל פרק מוצג כ"אזור עולם" (`Chapter Banner Card`) עם שם הפרק, מספר תתי-הפרקים, מד שליטה בפרק (`0%–100%`), וכפתור "תרגול חיזוק מהיר לפרק זה".
   - מתחת לבאנר הפרק מתפתל שביל SVG חלק (`Cubic Bezier S-Curve`) שעליו ממוקמים **עיגולים תלת-ממדיים לחיצים (`Tactile 3D Circle Nodes` עם אפקט לחיצה `translateY(4px)` וטבעת התקדמות SVG היקפית)**:
     - **עיגולי תתי-הפרקים (`Subchapter Circle Nodes` — למשל `1.1`, `1.2` עד `1.7`)**: מציגים אייקון ייחודי, מספר תת-פרק, כותרת קצרה, מספר כוכבים/כתרים (`0/3` עד `3/3`), וטבעת SVG שמראה כמה מצבים הושלמו בתוך העיגול.
     - **עיגול תחנת ביניים לחיזוק הזיכרון (`Mid-Chapter Memory Boost Circle`)**: מופיע באמצע כל פרק ומשלב שליפה מהירה של השאלות והכרטיסיות שנלמדו עד כה.
     - **עיגול סיום הפרק (`Chapter Finale Boss & Game Circle`)**: עיגול גדול ומוזהב בסוף כל פרק (עם אייקון כתר/ארקייד ודמות הבוס `Glitch`) שפותח את משחק הסיום ב-60FPS Canvas 2D משולב עם מקבץ שאלות הסיכום של הפרק!
   - **חיווי "כתר סדוק לחיזוק" (`Duolingo Cracked Gold Crown Decay Indicator`)**: אם פרק 1 הושלם ב-100%, אבל הסטודנט כבר התקדם לפרק 2 או 3, המערכת מסמנת עיגולים מפרק 1 שהזיכרון שלהם דעך באפקט מוזהב מנצנץ ("🧠 הגיע זמן לחיזוק קצר של פרק 1!") ומאפשרת להיכנס אליהם לסבב רענון של 2 דקות!
   - **100% קפיצה חופשית (`Unrestricted Free-Jump Policy`)**: כל עיגול על המפה פעיל וניתן ללחיצה מידית! לחיצה על עיגול פותחת כרטיס בועה מרחף (`Popover Card` כמו בדואולינגו) עם: שם תת-הפרק, תקציר מה לומדים בו, מצב השליטה הנוכחי, ו-2 כפתורים:
     - `🚀 היכנס לעיגול (מסלול שלם: לימוד + סימולציה + שאלות)`
     - `⚡ קפיצה ישירה בתוך העיגול (בחר: ביס לימוד / סימולציה / שאלות / משחק)`

3. **נגן השלבים המאוחד בתוך העיגול (`InsideCircleUnifiedPlayer` — ללא החלפת מסכים מבלבלת!)**:
   - ברגע שנכנסים לעיגול (למשל עיגול `2.2 — תהליכונים`), נפתח מסך המשימה הממוקד של העיגול שמכיל:
     - **סרגל התקדמות עליון אחיד של העיגול (`Segmented Circle Progress Bar`)**: מחולק למקטעים ברורים שמראים לסטודנט בדיוק איפה הוא נמצא בתוך העיגול (למשל: `📖 ביס 1 + סימולציה` ➔ `❓ שאלה מיידית` ➔ `📖 ביס 2 + סימולציה` ➔ `❓ שאלה מיידית` ➔ `🔄 שאלת חיזוק מביס 1 / תת-פרק 2.1` ➔ `🧠 שאלת שימור מפרק 1` ➔ `🏆 סיכום העיגול`), כאשר הסטודנט יכול גם ללחוץ ישירות על כל מקטע בפס העליון כדי לדלג קדימה או לחזור אחורה בתוך העיגול!
     - **שילוב חלק של כל רכיבי הלמידה בתוך אותו חלון עיגול**:
       1. בשלב הלימוד: כרטיס הביס עם בורר 4 הדמויות (`אביטל`, `יאיר`, `פרופ' יוסי`, `דינו`) + הסימולציה הלבנה (`#ffffff`) של אותו ביס פתוחה ופעילה מתחתיו או בלחיצה אחת!
       2. בשלב השאלה המיידית: שאלה אינטראקטיבית על הביס הנוכחי עם בדיקה מיידית, אנימציית הצלחה/תיקון של הדמויות והסבר מלא לכל מסיח.
       3. בשלב השאלה החוזרת (מאותו פרק ומהפרקים הקודמים): כרטיס שאלה עם תג בולט (למשל `🔄 חיזוק זיכרון מתת-פרק 2.1` או `🏛️ שימור חוצה-פרקים מפרק 1.3!`) שמחבר את החומר הישן לחדש.
       4. בעיגול סיום הפרק: מעבר חלק בתוך העיגול בין **משחק ה-60FPS Canvas של הפרק** לבין **שאלות הסיכום והמבחן של הפרק**!


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 `10_Wave5_Ultimate_Mastery_And_MultiCourse_Outputs` (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `duolingo_circle_path_and_session_shell_v5.module.js` (`mime_type="application/javascript"`)  
   - `duolingo_circle_shell_demo.html` (`mime_type="application/octet-stream"` — חובה כדי למנוע המרה ל-Google Doc\!)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `duolingo_circle_shell_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 02 (גל 5 ULTRA): מנוע הזיכרון הפדגוגי, שימור חוצה-פרקים (FSRS v4.5 + Interleaving) ו-8 מנגנוני שאלות אינטראקטיביים בתוך העיגול (`window.OpenU.CognitiveMemoryEngineV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 02:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 02 מתוך 15 — Cognitive Science, Spaced Repetition & Interactive Question Mechanics Architect)**:
תפקידך הוא לבנות את **המוח הפדגוגי ומנוע השאלות האינטראקטיביות של העיגולים (`cognitive_memory_and_interactive_questions_v5.module.js` + `cognitive_questions_arena_demo.html`)**.
המשתמש הגדיר דרישה פדגוגית מדויקת:
בתוך כל עיגול יש שילוב של (1) לימוד ראשוני, (2) שאלות על החומר שנלמד באותו רגע, (3) שאלות חוזרות מתתי-פרקים קודמים באותו פרק עד ששולטים בפרק 1 היטב, ו-(4) **כאשר מתקדמים במשחק לפרקים הבאים (פרק 2, 3, 4...), המערכת ממשיכה לשלב שאלות חזרה ושימור על פרק 1 ופרקים קודמים לפי מתודולוגיות מוכחות של חיזוק זיכרון והבנה!**

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `spiral_interleaved_learning_engine.module.js` (מזהה: `1dHNP1hvYr_e5SxsmLfxyivQdYuKa9Lo7` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `linked_mcq_and_fsrs_v3.bundle.json` (מזהה: `107qXQ9s1pGhujPksAXA2puor4esScL3q` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `nano_banana_characters_pack.module.js` (מזהה: `1ocrbmZq_lvsTUKfU2VpEfACoid96a17h` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `spiral_units_ch04_ch05_ch06.bundle.json` (מזהה: `1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי מלא לבניית `cognitive_memory_and_interactive_questions_v5.module.js` (`window.OpenU.CognitiveMemoryEngineV5`)**:
1. **אלגוריתם תזמון הסשן בתוך כל עיגול (`CircleSessionComposer` מבוסס 5 מתודולוגיות מדעיות)**:
   - **מתודולוגיה 1 — Active Testing Effect (Roediger & Karpicke)**: כל כרטיס ביס (`Beat k`) מלווה מיד בשאלת קידוד פעילה (`Tier 1 Immediate Check`).
   - **מתודולוגיה 2 — Intra-Chapter Spaced Interleaving (Bjork's Desirable Difficulties)**: אחרי ביס 2 וביס 3 בתת-פרק `1.4`, המנוע מזריק שאלת יישום והשוואה (`Tier 2`) מביס 1 ומעיגולים `1.1–1.3`.
   - **מתודולוגיה 3 — Cross-Chapter Cumulative FSRS v4.5 Retention ($R(t) = (1 + F \cdot t / S)^C$)**:
     - לכל מושג ותת-פרק נשמרים פרמטרי הזיכרון: יציבות $S$ (Stability בימים/סשנים), קושי $D \in [1,10]$ (Difficulty), וסיכוי שליפה $R(t)$ (Retrievability).
     - כאשר הסטודנט נכנס לעיגול בפרק $K$ (למשל פרק 3 או פרק 6), האלגוריתם דוגם אוטומטית **20% משאלות העיגול מתוך פרקים $1 \dots K-1$** (ובפרט מפרק 1!) תוך מתן עדיפות למושגים שבהם $R(t) < 0.85$ או שהסטודנט טעה בהם בעבר!
     - בנוסף, קיים כפתור **"🔁 תרגול חיזוק ממוקד לפרק 1 (או לכל פרק שתבחר)"** שבונה בזמן אמת סשן רענון מותאם אישית.
   - **מתודולוגיה 4 — Adaptive Remediation & Feynman Error Diagnosis (`HotRetryQueue`)**:
     - טעות בשאלה פותחת מיד את **מגירת האימון של אביטל, יאיר, פרופ' יוסי ודינו**, שמסבירה: (א) למה התשובה שנבחרה שגויה ואיזה מושג התבלבל, (ב) איך לזכור את ההבדל באמצעות אנלוגיה ויזואלית, ו-(ג) שיבוץ מחדש של המושג בעוד 2 צעדים באותו עיגול בפורמט שאלה שונה עד ל-2 הצלחות רצופות!

2. **8 מנגנוני שאלות אינטראקטיביים בתוך העיגול (Duolingo × Brilliant.org Question Widgets + מאגר של 80 אתגרים מובנים לכל 10 הפרקים)**:
   - המנוע יודע להציג כל שאלה באחד מ-8 פורמטים אינטראקטיביים עשירים על רקע `#ffffff`:
     1. **`tap_to_fill_code_and_formula` (השלמת קוד C/POSIX ונוסחאות בלחיצה על בנק אסימונים — כמו בניית משפט בדואולינגו)**.
     2. **`bucket_sorter_2_3_categories` (מיון כרטיסי מושגים ל-2 או 3 סלים בלחיצה/גרירה — למשל משאבים פרטיים לתהליכון מול משותפים לתהליך)**.
     3. **`protocol_timeline_sequencer` (סידור שלבי פרוטוקול / טיפול ב-Page Fault / קריאת מערכת לפי הסדר הכרונולוגי הנכון)**.
     4. **`live_register_and_table_tracer` (טבלת מעקב חיה שבה הסטודנט בוחר את ערכי `pid`, סיביות `R/M` או וקטור `Available` באלגוריתם הבנקאי אחרי כל צעד)**.
     5. **`match_madness_pair_board` (לוח התאמת 5 זוגות מושגים והגדרות/נוסחאות ב-60 שניות עם אפקט קומבו)**.
     6. **`spot_the_kernel_bug_line` (איתור השורה השגויה בקוד סנכרון/זיכרון — הסטודנט מקיש ישירות על שורת הקוד שגורמת ל-Race Condition או Deadlock ובוחר את התיקון)**.
     7. **`interactive_diagram_pin_drop` (זיהוי רכיבים על דיאגרמת חומרה/קרנל לבנה `#ffffff` — הקשה על הרכיב הנכון במעגל ה-MMU, ה-Inode או ה-PCB)**.
     8. **`deep_american_mcq_with_distractor_xray` (שאלה אמריקאית ברמת מבחן או"פ עם "צילום רנטגן" שמסביר לאחר הלחיצה בדיוק למה כל אחד מ-4 הסעיפים נכון או שגוי)**.


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 `10_Wave5_Ultimate_Mastery_And_MultiCourse_Outputs` (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `cognitive_memory_and_interactive_questions_v5.module.js` (`mime_type="application/javascript"`)  
   - `cognitive_questions_arena_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `cognitive_questions_arena_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 03 (גל 5 ULTRA): תוכן ספירלי מושלם ומאוזן לעיגולי פרקים 1, 2 ו-3 בקורס 20594 (`1.1–3.6`: 90 ביסים ב-4 קולות + 360 שאלות ב-4 שכבות זיכרון)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 03:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 03 מתוך 15 — Master Academic Content Architect for Chapters 1, 2 & 3 of Course 20594)**:
בגל 4, חבילת הביסים הספירליים של פרקים 1, 2 ו-3 (`spiral_units_ch01_ch02_ch03.bundle.json`) לא הועלתה לדרייב, ולכן באפליקציה המאוחדת (`v4.1`) פרקים 1–3 השתמשו בפיצול אוטומטי שבו הביס הראשון ארוך מדי והביסים 2–5 קצרים.
תפקידך הוא לבנות מאפס, בעומק אקדמי ופדגוגי מקסימלי וללא שום קיצור, את מאגר העיגולים והביסים הספירליים המלא של **פרקים 1, 2 ו-3 בקורס 20594 (18 תתי-פרקים: `1.1–1.7`, `2.1–2.5`, `3.1–3.6`)**:
- `spiral_units_ch01_ch02_ch03.bundle.json`
- `spiral_ch01_03_preview.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `ch01_to_ch05_verified_master.bundle.json` (מזהה: `1wA0IJXwGvAZ-Zt-hU4fdRcANFiaIXTyy` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `spiral_units_ch04_ch05_ch06.bundle.json` (מזהה: `1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm` — כמודל ייחוס לסכמה).
   - קובצי הפרקים המקוריים בתיקיית הסיכום (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
     - `chapter_1.html` (`1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL`)
     - `chapter_2.html` (`1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H`)
     - `chapter_3.html` (`1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej`)
     - `full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`)

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט פדגוגי מלא ל-18 העיגולים (`1.1–3.6`) ו-90 הביסים הספירליים**:
לכל אחד מ-18 תתי-הפרקים בפרקים 1–3 בנה אובייקט תת-פרק מלא עם **5 ביסים ספירליים מאוזנים ועשירים (`beats` — סה"כ 90 ביסים)**:
- **פרק 1 (7 תתי-פרקים — 35 ביסים)**:
  - `1.1` מהי מערכת הפעלה (הפשטת חומרה כמכונה מורחבת Top-Down מול מנהל משאבים Bottom-Up, ריבוב בזמן ובמקום).
  - `1.2` היסטוריה של מערכות הפעלה (4 הדורות, מערכות אצווה, ריבוי תכנות ונוסחת ניצולת המעבד $\text{CPU Utilization} = 1 - p^n$, שיתוף זמן CTSS/MULTICS, UNIX, MINIX ו-Linux).
  - `1.3` סקירת חומרת המחשב (מעבד, מחזור Fetch-Decode-Execute, צנרת וביצוע ספקולטיבי, אוגרים כלליים ומיוחדים PC/SP/PSW, מצב משתמש User Mode מול מצב מערכת Kernel Mode, היררכיית זיכרון L1/L2/L3/RAM/SSD/HDD, שומרי סף Base/Limit ו-MMU, פסיקות וקטור פסיקות ו-DMA).
  - `1.4` גן החיות של מערכות ההפעלה (מחשבים מרכזיים, שרתים, מרובי מעבדים, מחשבים אישיים, מערכות משובצות וזמן אמת קשיח מול רך, כרטיסים חכמים).
  - `1.5` מושגי יסוד במערכות הפעלה (תהליכים ועץ תהליכים, מרחבי כתובות, קבצים עץ ספריות ומוטות הרשאה rwx, צינורות Pipes, מעטפת Shell).
  - `1.6` קריאות מערכת — System Calls (עקרון פקודת ה-TRAP ב-11 שלבים עבור `read(fd, buffer, nbytes)`, קריאות POSIX לניהול תהליכים `fork()`, `waitpid()`, `execve()`, `exit()`, ניהול קבצים `open()`, `close()`, `read()`, `write()`, `lseek()`, `stat()`, ניהול ספריות `mkdir()`, `rmdir()`, `link()`, `unlink()`, `mount()`, `umount()`, ומקבילותיהן ב-Win32 API).
  - `1.7` מבנה מערכת הפעלה (מערכות מונוליטיות, מערכות שכבות THE/MULTICS, מיקרו-קרנל MINIX 3 ומנגנון Reincarnation Server, מודל לקוח-שרת, מכונות וירטואליות VM/370 ו-Exokernel).
- **פרק 2 (5 תתי-פרקים — 25 ביסים)**:
  - `2.1` תהליכים (מודל התהליך, תוכנית מול תהליך, 4 אירועי יצירת תהליך, 4 אירועי סיום תהליך, היררכיית תהליכים וקבוצות, דיאגרמת 3/5 מצבי תהליך ומעברים ביניהם, מבנה טבלת התהליכים וה-PCB, ווקטורי פסיקות).
  - `2.2` **תהליכונים** (מוטיבציה לתהליכונים, מודל התהליכון הקלאסי — מה משותף ברמת התהליך ומה פרטי לכל תהליכון, ספריית POSIX Pthreads: `pthread_create`, `pthread_exit`, `pthread_join`, `pthread_yield`, מימוש תהליכונים במרחב המשתמש ULT עם Run-Time System וטבלת תהליכונים פרטית מול מימוש בקרנל KLT, פתרון חסימת קריאות מערכת ב-ULT באמצעות עטיפת Jackets/Select, מימוש היברידי M:N, הפעלות מתזמן Scheduler Activations ו-Upcalls, תהליכוני Pop-Up ומשתנים גלובליים פרטיים לתהליכון TLS).
  - `2.3` תקשורת וסנכרון בין תהליכים — IPC (מרוץ תהליכים Race Condition בדוגמת מדפסת ה-Spooler, קטע קריטי ו-4 תנאי קופמן-ברנסטיין להדדיות, מניעה הדדית בהמתנה פעילה Busy Waiting: חסימת פסיקות, משתני נעילה Lock Variables, החלפה קפדנית Strict Alternation, פתרון פטרסון המלא וניתוחו, הוראות חומרה אטומיות `TSL` ו-`XCHG` ובעיית היפוך העדיפויות Priority Inversion; שינה והתעוררות Sleep & Wakeup: בעיית היצרן-צרכן עם אובדן ה-Wakeup, סמפורים של דייקסטרה `down`/`up` ופתרון מלא ליצרן-צרכן עם 3 סמפורים `mutex`, `empty`, `full`, מוטקסים בדגש על Fast User-Space Mutex — Futex, סמפורים ב-Pthreads ומשתני תנאי `pthread_cond_wait`/`pthread_cond_signal`, מוניטורים של הור וברinch הנסן, העברת הודעות `send`/`receive` ומחסומים Barriers).
  - `2.4` תזמון מעבד — Scheduling (התנהגות תהליכים מוגבלי חישוב CPU-Bound מול מוגבלי קלט/פלט I/O-Bound, מתי מתבצע תזמון, תזמון עם הפקעה Preemptive מול ללא הפקעה Non-Preemptive, מטרות תזמון ב-3 סביבות; אלגוריתמים למערכות אצווה: FCFS ואפקט השיירה, SJF ומוכיח אופטימליות לזמן המתנה ממוצע, SRTN; אלגוריתמים למערכות אינטראקטיביות: Round Robin ובחירת גודל קוונטום $q$ מול תקורת החלפת הקשר, תזמון עדיפויות ופתרון הזדקנות Aging, תורים מרובים CTSS עם הכפלת קוונטום, הערכת זמן ריצה קצר ביותר עם שקלול מעריכי $a = 1/2$, תזמון מובטח Guaranteed, תזמון הגרלה Lottery ותזמון חלק הוגן Fair-Share; תזמון זמן אמת: RMS עם תנאי $\sum C_i / P_i \le n(2^{1/n}-1)$ ו-EDF עם תנאי $\sum C_i / P_i \le 1$; והפרדת מנגנון ממדיניות).
  - `2.5` בעיות קלאסיות של סנכרון (בעיית 5 הפילוסופים הסועדים — סכנת ה-Deadlock וה-Starvation ופתרון טננבאום המלא עם מערך מצבים `THINKING/HUNGRY/EATING`, מוטקס ומערך סמפורים; ובעיית הקוראים-כותבים עם עדיפות לקוראים ועדיפות לכותבים).
- **פרק 3 (6 תתי-פרקים — 30 ביסים)**:
  - `3.1` ניהול זיכרון ללא הפשטה והפשטת מרחב כתובות (מונו-תכנות, אוגרי Base ו-Limit להעתקה דינמית והגנה, החלפה Swapping והידוק זיכרון Compaction, הקצאת זיכרון לתהליכים גדלים של מחסנית ונתונים, ניהול זיכרון פנוי במפת סיביות Bitmap מול רשימה מקושרת של חורים ותהליכים, אלגוריתמי הקצאה First Fit, Next Fit, Best Fit, Worst Fit, Quick Fit).
  - `3.2` זיכרון וירטואלי ודפדוף — Paging (חלוקה לדפים Pages ולמסגרות דף Page Frames, תפקיד ה-MMU בתרגום כתובת וירטואלית לכתובת פיזית, חישוב מספר הדף וההיסט בשיטת חזקות של 2, מבנה רשומת טבלת הדפים PTE: סיבית Present/Absent, סיביות Protection, סיבית Modified/Dirty, סיבית Referenced, סיבית Caching Disabled, ומנגנון Copy-On-Write ב-`fork()`).
  - `3.3` האצת דפדוף וטבלאות דפים למרחבי כתובות גדולים (מטמון תרגום הכתובות TLB, חיפוש אסוציאטיבי מקבילי, נוסחת זמן גישה אפקטיבי $\text{EAT}$, ניהול TLB בתוכנה ובחומרה וטיפול בהחלפת הקשר, טבלאות דפים רב-רמתיות Multi-Level Page Tables ב-32 ביט ו-64 ביט, וטבלאות דפים הפוכות Inverted Page Tables עם טבלת גיבוב Hash Anchor Table).
  - `3.4` אלגוריתמים להחלפת דפים — Page Replacement (האלגוריתם האופטימלי OPT, אלגוריתם NRU עם 4 מחלקות $(R,M)$, אלגוריתם FIFO והדגמת האנומליה של בלאדי Belady's Anomaly ב-3 מול 4 מסגרות, אלגוריתם הזדמנות שנייה Second Chance ואלגוריתם השעון Clock, אלגוריתם LRU בחומרה עם מונה 64 ביט או מטריצת $n \times n$ סיביות, סימולציית LRU בתוכנה: NFU ואלגוריתם ההזדקנות Aging עם הזזה ימינה של אוגר 8 ביט והכנסת $R$ ל-MSB, מודל קבוצת העבודה Working Set $W(k,t)$ עם זמן וירטואלי $\tau$, ואלגוריתם WSClock המלא!).
  - `3.5` סוגיות תכנון ומימוש במערכות דפדוף (מדיניות הקצאה מקומית מול גלובלית, אנומליית PFF, בקרת עומס ומניעת Thrashing, בחירת גודל דף אופטימלי $p = \sqrt{2se}$ מול שבר פנימי, הפרדת מרחבי הוראות ונתונים I-Space/D-Space, דפים משותפים ושיתוף ספריות DLL/Shared Libraries, נעילת דפים בזיכרון Pinning עבור DMA, מדיניות ניקוי עם Paging Daemon דו-מחוגי, ומעורבות מערכת ההפעלה ב-4 זמנים כולל טיפול ב-Page Fault ב-7 שלבים וגיבוי הוראות).
  - `3.6` מקטעים — Segmentation (מרחבי כתובות דו-ממדיים בלתי-תלויים, השוואת דפדוף מול סגמנטציה ב-9 קריטריונים, שילוב סגמנטציה עם דפדוף ב-MULTICS ובארכיטקטורת אינטל x86 עם LDT/GDT ובורר 16 ביט).

📐 **חוזה הסכמה המחייב לכל Beat (כולל 4 שכבות שאלות לכל ביס — סה"כ 360 שאלות בפרקים 1–3!)**:
בכל אובייקט `beat` חובה לכלול **גם** את 4 הקולות ברמת ה-`beat` העליונה **וגם** תחת `beat.voices`, ואורך כל אחד מ-3 הקולות המרכזיים חייב להיות לפחות 500–800 תווים של תוכן לימודי עשיר ומאוזן בין כל 5 הביסים!
בנוסף, לכל `beat` יש באובייקט `spiralQuestions` **4 שאלות מנומקות**:
- `tier1_immediate`: שאלה מיידית על הביס הנוכחי.
- `tier2_delayed_callback`: שאלה שחוזרת אחרי 2–3 ביסים באותו תת-פרק.
- `tier3_exam_synthesis`: שאלת אינטגרציה ברמת מבחן בסוף הפרק.
- `tier4_cross_chapter_callback`: שאלת שימור חוצת-פרקים (שמופיעה כאשר הסטודנט נמצא בפרקים מתקדמים יותר ורוצה לתרגל ולחזק את פרקים 1–3!).
- שדה `interactiveWidget` בכל ביס המגדיר אתגר אינטראקטיבי (`tap_to_fill` / `bucket_sort` / `sequence_order`).


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`) **וגם** אל תיקיית גל 4 (`parent_id="1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm"`):  
   - `spiral_units_ch01_ch02_ch03.bundle.json` (`mime_type="application/json"`)  
   - `spiral_ch01_03_preview.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `spiral_ch01_03_preview.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 04 (גל 5 ULTRA): שדרוג והעמקת עיגולי פרקים 4, 5 ו-6 בקורס 20594 (`4.1–6.7`: נרמול קולות, שאלות שימור מפרקים 1–3 וווידג'טים אינטראקטיביים)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 04:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 04 מתוך 15 — Master Academic Content & Cross-Chapter Retention Architect for Chapters 4, 5 & 6)**:
בגל 4 נוצר הקובץ `spiral_units_ch04_ch05_ch06.bundle.json` (מזהה `1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D`), אך התגלו בו 3 נקודות שדורשות שדרוג עומק לגל 5:
1. שמות 4 הקולות נשמרו רק ברמה העליונה ולא תחת `beat.voices`.
2. השאלות הספירליות היו אמריקאיות רגילות בלבד ללא מפרטי ווידג'טים אינטראקטיביים (`tap_to_fill`, `bucket_sort`, `sequence_order`, `register_trace`).
3. היו חסרות שאלות **`tier4_cross_chapter_callback`** שמחברות את פרקים 4 (מערכות קבצים), 5 (קלט/פלט) ו-6 (קיפאון) בחזרה לפרקים 1, 2 ו-3 (כדי שכאשר הסטודנט נמצא בעיגולים של פרקים 4–6, הוא ימשיך לתרגל ולחזק בזיכרון גם את פרק 1, פרק 2 ופרק 3!).

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `spiral_units_ch04_ch05_ch06.bundle.json` (מזהה: `1aXmRAsGTz7HvOQ0ZI3gbm__DoifhX31D` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `ch01_to_ch05_verified_master.bundle.json` (`1wA0IJXwGvAZ-Zt-hU4fdRcANFiaIXTyy`) ו-`ch06_to_ch10_verified_master.bundle.json` (`1X7iRf8NGuxEewjCzGjRICo48dmbR5E0X`).
   - `chapter_4.html` (`1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D`), `chapter_5.html` (`1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq`), `chapter_6.html` (`1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט ההעמקה והשדרוג ל-85 הביסים של פרקים 4, 5 ו-6 (`spiral_units_ch04_ch05_ch06_v5.bundle.json`)**:
1. **נרמול סכמה כפול והעשרת 4 הקולות בכל 85 הביסים (`4.1–4.5`, `5.1–5.5`, `6.1–6.7`)**:
   - ודא שבכל אחד מ-85 הביסים קיימים גם השדות הישירים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip`) וגם אובייקט `voices` זהה ב-100%.
   - העמק כל ביס בדוגמאות קונקרטיות מתוך מבחני האו"פ (למשל: חישוב מדויק של גודל קובץ מקסימלי ב-Inode עם מצביעים ישירים ועקיפים, פירוק שלב-אחר-שלב של פתיחת `/usr/ast/mbox`, טבלאות `FDT -> SFT -> Inode` לאחר `fork()` ו-`dup2()`, חישוב מסלולי זרוע דיסק ב-FCFS/SSTF/SCAN/C-SCAN/LOOK, שחזור XOR ב-RAID 5, איסוף זבל ו-Wear Leveling ב-SSD FTL, ופתרון מלא של מטריצות אלגוריתם הבנקאי $E, A, C, R$).
2. **הוספת שאלה רביעית (`tier4_cross_chapter_callback`) לכל אחד מ-85 הביסים (סה"כ 340 שאלות בפרקים 4–6!)**:
   - בכל ביס בפרקים 4–6 הוסף שאלת אינטגרציה ושימור שמאלצת את הסטודנט לשלוף מהזיכרון ידע מפרקים 1, 2 ו-3 ולחבר אותו לפרק הנוכחי! לדוגמה:
     - בעיגול `4.2 (מימוש קבצים ו-Inodes)`: שאלה שמחברת בין טבלת הדפים (`PTE` מפרק 3.2) ומערכת הקריאות `open()`/`read()` (מפרק 1.6) לבין טבלת ה-`SFT` וה-`Inode`.
     - בעיגול `5.2 (DMA ופסיקות)`: שאלה שמחברת בין נעילת דפים בזיכרון (`Pinning` מפרק 3.5) ומצב מערכת (`Kernel Mode` מפרק 1.3) לבין בקר ה-DMA.
     - בעיגול `6.2 (קיפאון ותנאי קופמן)`: שאלה שמחברת בין סדר נעילת סמפורים בבעיית היצרן-צרכן והפילוסופים הסועדים (מפרק 2.3 ו-2.5) לבין מעגל בגרף הקצאת המשאבים (`RAG`).
3. **הוספת מפרט ווידג'ט אינטראקטיבי (`interactiveWidget`) לכל ביס**:
   - לכל אחד מ-85 הביסים צרף אובייקט `interactiveWidget` מובנה (`tap_to_fill_code`, `bucket_sort`, `sequence_order`, או `matrix_trace`) לתרגול מגע חי בתוך העיגול!


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `spiral_units_ch04_ch05_ch06_v5.bundle.json` (`mime_type="application/json"`)  
   - `spiral_ch04_06_v5_preview.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `spiral_ch04_06_v5_preview.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 05 (גל 5 ULTRA): שדרוג והעמקת עיגולי פרקים 7, 8, 9 ו-10 בקורס 20594 (`7.1–10.7`: נרמול קולות, שאלות שימור מפרקים 1–6 וווידג'טים אינטראקטיביים)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 05:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 05 מתוך 15 — Master Academic Content & Cross-Chapter Retention Architect for Chapters 7, 8, 9 & 10)**:
תפקידך הוא לשדרג ולהעמיק את מאגר העיגולים והביסים הספירליים של **פרקים 7 (וירטואליזציה וענן), 8 (מערכות מרובות מעבדים), 9 (מנגנוני הגנה) ו-10 (לינוקס, `xv6`, ממ"נים 11–13 ו-Docker)** מתוך `spiral_units_ch07_ch08_ch09_ch10.bundle.json` (`1BlaWvR5lUEWeqEqVDUWr0JR2UrDIG9s1`) לגרסת העל של גל 5:
- `spiral_units_ch07_ch08_ch09_ch10_v5.bundle.json`
- `spiral_ch07_10_v5_preview.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `spiral_units_ch07_ch08_ch09_ch10.bundle.json` (מזהה: `1BlaWvR5lUEWeqEqVDUWr0JR2UrDIG9s1` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `ch06_to_ch10_verified_master.bundle.json` (מזהה: `1X7iRf8NGuxEewjCzGjRICo48dmbR5E0X` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `chapter_7.html` (`1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt`), `chapter_8.html` (`1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O`), `chapter_9.html` (`10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm`), `chapter_10.html` (`1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט ההעמקה והשדרוג ל-110 הביסים של פרקים 7, 8, 9 ו-10**:
1. **נרמול סכמה כפול והעשרת 4 הקולות בכל 110 הביסים (`7.1–7.10`, `8.1.1–8.1.5`, `9.2–9.2.3`, `10.1–10.7`)**:
   - ודא שבכל אחד מ-110 הביסים קיימים גם השדות הישירים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip`) וגם אובייקט `voices` זהה ב-100%.
   - ודא כיסוי אקדמי מושלם ומעמיק של תנאי פופק וגולדברג, תרגום בינארי מול VT-x/SVM, דפדוף דו-ממדי `GVA -> GPA -> HPA` עם Shadow Page Tables מול EPT (וחישוב $n_G \times n_H + n_G + n_H$ גישות זיכרון), Balloon Driver, KSM, פרוטוקול קוהרנטיות מטמון MESI, False Sharing, מנעולי `TTS` ו-`MCS`, Gang Scheduling, מטריצת הגנה, `SETUID`, ACL מול C-Lists, וניתוח שורה-אחר-שורה של קובצי הקרנל של `xv6` (`proc.c`, `sysproc.c`, `syscall.c`, `usys.S`, PID/Mount Namespaces ו-Docker OverlayFS/cgroups).
2. **הוספת שאלה רביעית (`tier4_cross_chapter_callback`) לכל אחד מ-110 הביסים (סה"כ 440 שאלות בפרקים 7–10!)**:
   - כל ביס בפרקים 7–10 יכלול שאלת שימור שמחזירה את הסטודנט לפרקים 1 עד 6 (למשל: השוואת Trap רגיל מפרק 1.6 ל-VM Exit בפרק 7.3; השוואת Page Replacement בפרק 3.4 ל-Ballooning ו-Double Paging בפרק 7.6; השוואת `TSL` בפרק 2.3 ל-MESI Cache Ping-Pong בפרק 8.1; והשוואת הרשאות `rwx` ב-Inode מפרק 4 ל-ACL ו-Capabilities בפרק 9).
3. **הוספת מפרט ווידג'ט אינטראקטיבי (`interactiveWidget`) לכל אחד מ-110 הביסים**.


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `spiral_units_ch07_ch08_ch09_ch10_v5.bundle.json` (`mime_type="application/json"`)  
   - `spiral_ch07_10_v5_preview.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `spiral_ch07_10_v5_preview.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 06 (גל 5 ULTRA): אולפן הגרפיקה, האנימציות והדמויות (Nano-Banana + OpenCV RGBA + Rive/Lottie Rigging + 3Blue1Brown/Kurzgesagt Visuals) (`window.OpenU.StudioGraphicsV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 06:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 06 מתוך 15 — Lead Art Director, Character Rigging & Procedural Mathematical Animation Architect)**:
המשתמש ביקש להעמיק את הגרפיקה והאנימציות לרמת אולפן מקסימלית עם דוגמאות ליצירות מופת ויזואליות:
1. **סגנון הדמויות והעיגולים של Duolingo (Rive/Lottie State-Machine Style)**: דמויות חיות שנושמות, ממצמצות, מניעות שפתיים בזמן דיבור, חוגגות עם קונפטי ומגיבות בזמן אמת לכל פעולה בתוך העיגול.
2. **העומק הווקטורי ופלטת הצבעים של *Kurzgesagt – In a Nutshell***: אייקונים וקטוריים רב-שכבתיים עם הצללות גיאומטריות נקיות לכל אחד מ-61 העיגולים של תתי-הפרקים ול-10 כתרי הבוס של סיום הפרקים.
3. **הבהירות המתמטית של *3Blue1Brown (Grant Sanderson's Manim)* ו-*Brilliant.org***: אנימציות מתמטיות/מערכתיות חלקות על רקע לבן בוהק (`#ffffff`) שממחישות ויזואלית כל נוסחה וכל מנגנון בקרנל.

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `ai_widget.js` (`1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb` מתיקייה `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`).
   - `nano_banana_characters_pack.module.js` (`1ocrbmZq_lvsTUKfU2VpEfACoid96a17h` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `manim_animations_and_3d_labs.module.js` (`1cXkcPswhN4Ti_sK1ohoOO-zHt3xFzSCd` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `03_ספר_היכולות_המפתיעות_ויצירה_פרוצדורלית_בקוד.md` (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM` מתיקייה `16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי ויצירתי מלא לבניית `studio_graphics_characters_and_circle_badges_v5.module.js` (`window.OpenU.StudioGraphicsV5`)**:
1. **הפקת וחיתוך מדבקות דמויות חדשות ב-Nano-Banana (`image_gen:generate_image`) + Python `OpenCV`/`Pillow` RGBA**:
   - השתמש ב-`image_gen:generate_image` ובסקריפט חיתוך אוטומטי ב-Python (Flood-Fill + Alpha Feathering + WebP Base64) כדי להעשיר את 6 הדמויות (`אביטל`, `יאיר`, `פרופ' יוסי`, `רובוט ה-AI`, `דינו הכלב הפרופסור`, ו`גליץ' ברון הבאגים`) ב-**16 מצבי אנימציה והבעה (`Character Rigging States`)**:
     - `idle_breathing`, `speaking_lip_sync`, `thinking_chin`, `aha_eureka`, `celebrating_jump`, `combo_fire_streak`, `empathetic_hint`, `exam_trap_warning`, `boss_taunt`, `boss_hit_recoil`, `boss_defeated`, `crown_victory`, `coding_terminal`, `magnifying_glass_debug`, `coffee_night_study`, `high_five`.
2. **61 סמלי עיגולים ייחודיים בסגנון *Kurzgesagt* + 10 כתרי בוס מונפשים (`CircleNodeBadgesSVG`)**:
   - בנה מחולל SVG עשיר שמייצר אייקון וקטורי מרהיב וייחודי לכל אחד מ-61 העיגולים בקורס 20594 (למשל: שער דו-מצבי ל-`1.3`, עץ `fork()` מתפצל ל-`2.1`, סליל `תהליכונים` צבעוני ל-`2.2`, רמזור סמפור ל-`2.3`, שבב TLB זוהר ל-`3.3`, מחוג שעון WSClock ל-`3.4`, עץ מצביעי Inode ל-`4.3`, זרוע לייזר RAID ל-`5.5`, כספת קריסטל ל-`6.5`, בלון היפרווייזור ל-`7.6`, ליבות MESI ל-`8.1`, מנעול SETUID ל-`9.2`, ומכולת Docker על לוח `xv6` ל-`10.7`).
3. **15 אנימציות מיקרו-מתמטיות בסגנון *3Blue1Brown / Manim* על רקע `#ffffff` (`ManimWhiteCanvasRenderer`)**:
   - בנה מנוע רינדור Canvas 2D / WebGL ב-60FPS על רקע `#ffffff` שמציג בתוך העיגולים אנימציות מתמטיות חיות עם אינטרפולציית Cubic-Bezier של:
     - עקומת ניצולת המעבד $1-p^n$, גדילת עץ תהליכים $2^k$, נוסחת $\text{EAT}$ עם TLB, אנומליית בלאדי ב-FIFO, סיבוב גלגל WSClock, גדילת עץ Inode מ-Direct ל-Triple Indirect, מסלולי זרוע הדיסק, תחום בטוח מול Deadlock של דייקסטרה במישור $(R_1, R_2)$, הילוך דו-ממדי בטבלת EPT, וחוק אמדאל $S(N)$.


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `studio_graphics_characters_and_circle_badges_v5.module.js` (`mime_type="application/javascript"`)  
   - `studio_graphics_showcase_v5.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `studio_graphics_showcase_v5.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 07 (גל 5 ULTRA): אולפן המוזיקה האדפטיבית, הדיבוב והקול (Lofi Girl / C418 / Lena Raine Stems + Web Speech TTS + Voice Bleeps + Sonification) (`window.OpenU.MasterAudioVoiceV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 07:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 07 מתוך 15 — Lead Composer, Voice Director & DSP Sonification Engineer)**:
המשתמש ביקש להעמיק באופן דרמטי את **המוזיקה, האפקטים הקוליים והקול (Voice)** באפליקציה, תוך מתן השראה מיצירות מוזיקליות ספציפיות וממתודולוגיות סאונד של משחקי דגל:
1. **מוזיקת למידה וריכוז בהשראת *Lofi Girl / ChilledCow* ו-*C418 (Minecraft — Sweden, Wet Hands)***: אקורדים חמים של פסנתר חשמלי (Fender Rhodes FM Synthesis) במינור 7 / מז'ור 9, בס עמוק ורך, קצב Lo-Fi עדין (76 BPM) שמעודד ריכוז רגוע בזמן קריאת הביסים בתוך העיגול.
2. **מוזיקה אדפטיבית רב-שכבתית בהשראת *Lena Raine (Celeste — Resurrections)* ו-*Ben Prunty (FTL: Faster Than Light)***: כאשר הסטודנט עובר בתוך העיגול משלב הלימוד לשלב השאלות וצובר רצף תשובות נכונות (`Combo x2, x4, x6`), המנוע מוסיף בצורה חלקה (Crossfade ללא קפיצות) שכבת ארפג'יו סינת'-ווייב ושכבת תופים אנרגטית!
3. **מוזיקת קרב בוס בסיום הפרק בהשראת *Toby Fox (Undertale — Megalovania / Hopes and Dreams)***: מנגינת 8-bit / Chiptune + FM קצבית ומלהיבה ב-140 BPM לעיגול הסיום של כל פרק!
4. **סולם פעמוני הצלחה הרמוניים בהשראת *Nintendo / Koji Kondo & Duolingo***: כל תשובה נכונה ברצף מנגנת אקורד שעולה בחצי טון בסולם פנטטוני/מז'ורי זוהר.
5. **העמקת הקול והדיבוב (`Multi-Persona Voice Synthesis & Undertale/Animal-Crossing Voice Bleeps`)**:
   - לכל אחת מ-5 הדמויות (`אביטל`, `יאיר`, `פרופ' יוסי`, `ה-AI`, `דינו`) יש **פרופיל קול ייחודי** גם במנוע הדיבוב העברי החי (`Web Speech API SpeechSynthesis` עם התאמת `pitch`, `rate` ובחירת קול עברי אוטומטית + הקראת מונחים באנגלית במבטא תקני) **וגם** מנוע **Voice Bleeps פרוצדורלי ב-Web Audio API** (בסגנון *Undertale* / *Animal Crossing* / *Celeste*) שמשמיע הברות מוזיקליות חמות המסונכרנות לתנועת השפתיים של הדמות גם במכשירים שבהם אין חבילת TTS מותקנת!

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `dsp_sonification_and_music.module.js` (`1-YATXNwY8D8NS9jXQ495CiF30Ii7QzqK` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `adaptive_music_and_sfx.module.js` (`13fvEvr1Bh0FPmEoI2YpKbJ6tGfvgx5il` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `03_ספר_היכולות_המפתיעות_ויצירה_פרוצדורלית_בקוד.md` (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM` מתיקייה `16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי מלא לבניית `master_audio_music_and_voice_studio_v5.module.js` (`window.OpenU.MasterAudioVoiceV5`)**:
1. **סינתיסייזר רב-ערוצי (4-Stem Dynamic Sequencer ב-100% Web Audio API — אפס קובצי MP3 חיצוניים!)**:
   - 6 יצירות מלאות עם 4 ערוצים נפרדים לכל יצירה (`Pad/Chords`, `Bassline`, `Melody/Arp`, `Percussion`):
     1. `stem_lofi_rhodes_study` (בהשראת *Lofi Girl* — אקורדים עשירים `Dm9 - G13 - Cmaj9 - A7alt` עם פילטר `lowpass` חם).
     2. `stem_minecraft_ambient_calm` (בהשראת *C418* — פסנתר רך ופעמונים הרמוניים ללמידת עומק).
     3. `stem_celeste_spiral_progression` (בהשראת *Lena Raine* — מוסיף שכבות ככל שמתקדמים במצבי העיגול).
     4. `stem_ftl_kernel_lab` (בהשראת *Ben Prunty* — בזמן הפעלת הסימולציות הלבנות והמחשבונים).
     5. `stem_undertale_boss_finale` (בהשראת *Toby Fox* — לעיגול הסיום ומשחקי ה-60FPS Canvas).
     6. `stem_kondo_victory_fanfare` (פנפרת ניצחון בסיום עיגול/פרק).
2. **מנוע הדיבוב והקול של 5 הדמויות (`CharacterVoiceDirector`)**:
   - כפתור **"🔊 הקרא בקול של אביטל / יאיר / פרופ' יוסי"** על כל כרטיס ביס, כל הסבר תשובה וכל דיאלוג!
   - מפצל חכם של טקסט מעורב עברית-אנגלית (`BiDi Speech Tokenizer`): מקריא משפטים בעברית בקול `he-IL` ומחליף אוטומטית לקול `en-US` בהגיית מונחי קרנל (`fork`, `waitpid`, `Page Fault`, `Inode`, `Deadlock`) כדי שלא ישובשו, תוך הדגשת המילה המוקראת בזמן אמת (`Karaoke Word Highlighting`)!
   - מצב **Harmonic Character Voice Bleeps**: דגימת תדרים ייחודית לכל דמות (אביטל: סופרן חם `520Hz–680Hz`, יאיר: טנור אנרגטי `260Hz–360Hz`, פרופ' יוסי: בריטון אקדמי `160Hz–220Hz`, רובוט AI: מודולציית Ring-Modulator עתידנית, דינו: ארפג'יו עליז) שמלווה את הופעת הטקסט ומניעה את השפתיים של הדמות!
3. **25 השמעות אלגוריתמיות חיות (`Algorithm Sonification` + אוסצילוסקופ FFT על רקע `#ffffff`)**:
   - השמעה חיה של תנועת זרוע הדיסק, פגיעות `TLB Hit` מול `Page Fault`, מעברי מצב ב-MESI, ואלגוריתמי החלפת דפים.


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `master_audio_music_and_voice_studio_v5.module.js` (`mime_type="application/javascript"`)  
   - `audio_voice_studio_v5_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `audio_voice_studio_v5_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 08 (גל 5 ULTRA): סימולציות לבנות (`#ffffff`) מסונכרנות-ביס ו-18 מחשבוני קרנל חיים משולבים בתוך העיגולים (`window.OpenU.BeatSimSyncV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 08:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 08 מתוך 15 — Beat-Synchronized White Simulations & Interactive Kernel Calculators Architect)**:
המשתמש הדגיש שהסימולציות חייבות להיות **משולבות באופן טבעי, כיפי ולא מבלבל בתוך שלבי הלימוד בעיגול**, כך שכל ביס לימוד מלווה בסימולציה הלבנה (`#ffffff`) המדויקת שלו שמתעדכנת אוטומטית לפי השלב בעיגול, ובנוסף מאפשרת לסטודנט לשחק עם הפרמטרים ולפתור שאלות ישירות על גבי הסימולציה!
תפקידך לבנות את:
- `beat_synced_white_sims_and_18_calculators_v5.module.js` (`window.OpenU.BeatSimSyncV5`)
- `beat_sims_and_calculators_v5_demo.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `subchapter_white_sims_v2_verified.module.js` (`1LtQJ-9zPbYemMWleiMwRsJJD1JZcmbYC` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `live_posix_xv6_ast_emulator.module.js` (`1uQyYL3UrmfHB9ue40fiYzLwWqteuk4lY` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (`16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E` מתיקייה `1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי מלא לבניית `beat_synced_white_sims_and_18_calculators_v5.module.js`**:
1. **סנכרון חי בין כל ביס (`Beat 1..5`) בכל 61 תתי-הפרקים לבין הסימולציה הלבנה (`#ffffff`) שלו**:
   - כאשר הסטודנט נמצא בתוך עיגול (למשל `3.3`) ולומד את ביס 1, הסימולציה מציגה ומדגישה את ה-`TLB`; במעבר לביס 2 היא עוברת אוטומטית לטבלת דפים דו-רמתית (`PT1 -> PT2`); במעבר לביס 4 היא עוברת לטבלת דפים הפוכה (`Inverted Page Table` עם גיבוב)!
   - **משימת מיקרו-ניסוי בתוך הסימולציה (`Try-It-Yourself Micro-Task`)**: מתחת לכל סימולציה מופיעה הנחיה קצרה של אביטל/יאיר (למשל: *"נסה להזיז את סליידר יחס הפגיעה ב-TLB ל-98% וראה איך ה-EAT צונח מתחת ל-105ns!"*) שכאשר הסטודנט מבצע אותה הוא מקבל בונוס `+15 XP` מיידי בתוך העיגול!
2. **18 מחשבוני מעבדה מתמטיים חיים על רקע `#ffffff` (`LIVE_KERNEL_CALCULATORS_V5`)**:
   - משולבים אוטומטית בתוך העיגולים הרלוונטיים:
     1. מחשבון ניצולת מעבד בריבוי תכנות ($1 - p^n$) ב-`1.2`.
     2. סימולטור מעבר `User Mode <-> Kernel Mode` ווקטור פסיקות ב-`1.3` ו-`1.6`.
     3. מחשבון ומצייר עץ תהליכים `fork()` עם תנאי סינון ב-`2.1`.
     4. משווה מפת זיכרון של `תהליכונים` (Stack פרטי מול Heap/Code/FD משותפים + ULT מול KLT) ב-`2.2`.
     5. סימולטור צעד-אחר-צעד של פתרון פטרסון ומונים של סמפורים ב-`2.3`.
     6. מחשבון תרשים גאנט חי (FCFS, SJF, SRTN, Round Robin עם קוונטום $q$ ותקורת החלפת הקשר $s$) ב-`2.4`.
     7. מחשבון תזמון זמן-אמת RMS מול EDF ($\sum C_i/P_i$) ב-`2.4`.
     8. סימולטור אוגרי `Base & Limit` ואלגוריתמי הקצאה `First/Best/Worst Fit` ב-`3.1`.
     9. מפענח ביטים של כתובת וירטואלית (16/32/64 ביט, 1–4 רמות) ומחשבון $\text{EAT}$ עם TLB ו-Page Fault ב-`3.2–3.3`.
     10. משווה חי של אלגוריתמי החלפת דפים (OPT, FIFO, Clock, LRU, Aging 8-bit, Working Set, WSClock) ב-`3.4`.
     11. מחשבון גודל דף אופטימלי $p = \sqrt{2se}$ ושבר פנימי ב-`3.5`.
     12. מחשבון קיבולת קובץ ב-Inode (Direct, Single, Double, Triple Indirect) ומפענח היסט בלוק ב-`4.3`.
     13. סימולטור טבלאות `FDT -> SFT -> Inode` לאחר `open()`, `fork()`, `dup2()` ב-`4.3`.
     14. משווה אלגוריתמי זרוע הדיסק (FCFS, SSTF, SCAN, C-SCAN, LOOK) וחישוב תנועת ראש מצטברת ב-`5.4`.
     15. מחשבון RAID 0/1/4/5/6 ושחזור פס באמצעות `XOR` ב-`5.5`.
     16. פותר חי של אלגוריתם הבנקאי של דייקסטרה ומאתר מעגלים ב-`RAG` ב-`6.5`.
     17. מחשבון דפדוף דו-ממדי בווירטואליזציה (`Shadow PT` מול `EPT` עם $n_G \times n_H + n_G + n_H$) ב-`7.5`.
     18. מחשבון חוק אמדאל וסימולטור מצבי מטמון `MESI` ב-4 ליבות ב-`8.1`.


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `beat_synced_white_sims_and_18_calculators_v5.module.js` (`mime_type="application/javascript"`)  
   - `beat_sims_and_calculators_v5_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `beat_sims_and_calculators_v5_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 09 (גל 5 ULTRA): עיגולי הסיום של פרקים 1 עד 5: משחקי 60FPS Canvas 2D משולבים עם מקבץ שאלות חיזוק וקרב בוס (`window.OpenU.ChapterFinales1to5V5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 09:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 09 מתוך 15 — Chapter Finale Boss Circles Architect for Chapters 1 to 5)**:
המשתמש הגדיר במדויק איך צריך לעבוד **עיגול הסיום של כל פרק (`פרק הסיום שלו שהוא מעין יותר משחק ובנוסף יותר חיזוק על שאלות`)**:
עיגול הסיום של פרק אינו סתם מסך נפרד, אלא השיא של הפרק בתוך שביל העיגולים! כשנכנסים לעיגול הסיום של פרק 1, 2, 3, 4 או 5, עוברים **חוויה משולבת של משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם סבבי חיזוק שאלות מקיפים על כל תתי-הפרקים של אותו פרק ועל הפרקים הקודמים!**
תפקידך לשדרג ולבנות את 5 עיגולי הסיום של פרקים 1 עד 5 בקובץ:
- `chapter_finales_ch01_to_ch05_boss_and_games_v5.module.js` (`window.OpenU.ChapterFinales1to5V5`)
- `chapter_finales_ch01_05_v5_demo.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`:
   - `canvas_games_ch01_ch02.module.js` (`1DomSjD38q5kFkE-whfMxmIw1zHb7t8WI`)
   - `canvas_games_ch03_ch04.module.js` (`1nlfLwMEGKL5f8gShcrnoX75LeXDODGzZ`)
   - `canvas_games_ch05_ch06.module.js` (`1Xq3SoXYiEGN_aMqiWOxj-pkvBpDatSW1`)
   - `nano_banana_characters_pack.module.js` (`1ocrbmZq_lvsTUKfU2VpEfACoid96a17h`)

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי מלא ל-5 עיגולי הסיום של פרקים 1 עד 5 (`window.OpenU.ChapterFinales1to5V5`)**:
כל אחד מ-5 עיגולי הסיום (`Finale Ch 1` עד `Finale Ch 5`) בנוי כ**מבצע סיום פרק בן 3 גלים (`3-Wave Hybrid Game + Question Gauntlet`)** על רקע `#ffffff`:
- **לפני תחילת הגל הראשון**: כרטיס תדריך מאויר עם `אביטל`, `יאיר` ו`פרופ' יוסי` שמסכם ב-60 שניות את חוקי הזהב של כל הפרק ומסביר איך שולטים במשחק במגע בסמארטפון.
- **מבנה כל גל (`Wave 1` ➔ `Wave 2` ➔ `Wave 3 Boss Climax`)**:
  - **חלק א' של הגל (60 שניות של אקשן סימולציה חי ב-60FPS HTML5 Canvas 2D עם שלט מגע תחתון נוח לאגודל)**:
    - **בפרק 1 (`G01: Kernel Border Control`)**: ניתוב פקודות מעבד, קריאות מערכת `TRAP` ופסיקות על מסוע חי תוך היפוך סיבית `PSW.Mode (0->1)` ויירוט פקודות מיוחסות (`CLI`, `IN`, `MOV CR3`) שנשלחות מ-User Mode!
    - **בפרק 2 (`G02: Overcooked CPU & Threads Kitchen`)**: שיבוץ `תהליכונים` בזמן אמת לליבות CPU לפי SRTN ו-Round Robin תוך בניית תרשים גאנט חי, ותפעול שערי הסמפורים `empty`, `full`, `mutex` במסילת היצרן-צרכן בלי לגרום ל-Race Condition או Deadlock!
    - **בפרק 3 (`G03: MMU Factory & WSClock Tower Defense`)**: פיצול כתובות וירטואליות דרך ה-TLB וטבלת הדפים הדו-רמתית, טיפול ב-`Copy-On-Write`, וסיבוב מחוג ה-`WSClock` סביב 8 מסגרות RAM תחת סף $\tau$ בלי להגיע ל-Thrashing!
    - **בפרק 4 (`G04: Inode Dungeon & File Table Plumber`)**: ניווט בלוקים מפענח נתיבים `/usr/ast/mbox`, ריתוך צינורות `FDT -> SFT -> Inode` אחרי `fork()` ו-`dup2()`, והטסת רחפן `fsck` לתיקון בלוקים יתומים ומוני `Link Count`!
    - **בפרק 5 (`G05: Disk Arm Pilot & RAID-5 XOR Shield`)**: הטסת זרוע הדיסק המגנטי בין צילינדרים `0..199` לפי חוקי `SSTF` ו-`C-SCAN`, ושחזור דיסק תקול ב-RAID 5 באמצעות ירי קרני `XOR (⊕)` בזמן אמת!
  - **חלק ב' של הגל (מחסום חיזוק השאלות של הבוס — `Boss Question Checkpoint` בין גל לגל!)**:
    - בסיום כל גל במשחק, הבוס `Glitch` מציב **3 שאלות סינתזה ומבחן מהירות** על כל תתי-הפרקים של הפרק (ובפרקים 2–5: כולל שאלת חיזוק חוצת-פרקים מפרק 1 ומהפרקים הקודמים!). כל תשובה נכונה משגרת מכת אנרגיה שמורידה לבוס שליש ממד ה-HP שלו ומעניקה שדרוג כוח (`Power-Up`) לגל הבא של המשחק!


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `chapter_finales_ch01_to_ch05_boss_and_games_v5.module.js` (`mime_type="application/javascript"`)  
   - `chapter_finales_ch01_05_v5_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `chapter_finales_ch01_05_v5_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 10 (גל 5 ULTRA): עיגולי הסיום של פרקים 6 עד 10: משחקי 60FPS Canvas 2D משולבים עם מקבץ שאלות חיזוק וקרב בוס (`window.OpenU.ChapterFinales6to10V5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 10:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 10 מתוך 15 — Chapter Finale Boss Circles Architect for Chapters 6 to 10)**:
במקביל לסוכן 09 (שבונה את עיגולי הסיום של פרקים 1–5), תפקידך לבנות את **5 עיגולי הסיום המשולבים (משחק 60FPS Canvas 2D + מקבץ חיזוק שאלות מקיף על הפרק ועל פרקים קודמים)** עבור **פרקים 6 עד 10 בקורס 20594**:
- `chapter_finales_ch06_to_ch10_boss_and_games_v5.module.js` (`window.OpenU.ChapterFinales6to10V5`)
- `chapter_finales_ch06_10_v5_demo.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`:
   - `canvas_games_ch05_ch06.module.js` (`1Xq3SoXYiEGN_aMqiWOxj-pkvBpDatSW1`)
   - `canvas_games_ch07_ch08.module.js` (`1gj1kjxmUJ0PLwIK2Nirc-xX63tYlrhMW`)
   - `canvas_games_ch09_ch10.module.js` (`1iOX1HhbQdPG5fw4NBzTZQ7Q-aTY30cqb`)
   - `nano_banana_characters_pack.module.js` (`1ocrbmZq_lvsTUKfU2VpEfACoid96a17h`)

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי מלא ל-5 עיגולי הסיום של פרקים 6 עד 10 (`window.OpenU.ChapterFinales6to10V5`)**:
כל אחד מ-5 עיגולי הסיום (`Finale Ch 6` עד `Finale Ch 10`) בנוי כמבצע סיום פרק בן **3 גלים משולבים (60FPS Canvas Action + Boss Question Gauntlet)** על רקע `#ffffff`:
1. **עיגול סיום פרק 6 (`G06: Dijkstra's Banker Vault & RAG Knot-Cutter`)**:
   - **במשחק ה-Canvas**: צמצום גרפי של צומתי תהליכים ומשאבים בגרף `RAG` רב-מופעים, וניהול כספת הבנקאי מול 5 תהליכים ($P_0 \dots P_4$) — בדיקת $Need_i \le Work$ במגע, אישור בקשות שמשאירות סדרה בטוחה (`Safe Sequence`) ודחיית בקשות שמובילות ל-`Unsafe State`!
   - **במקבץ שאלות הבוס**: 15 שאלות סינתזה על 4 תנאי קופמן, אלגוריתם הבנקאי, Livelock וחיבור לסמפורים מפרק 2!
2. **עיגול סיום פרק 7 (`G07: Cloud Hypervisor, EPT & Balloon Pilot`)**:
   - **במשחק ה-Canvas**: יירוט פקודות רגישות (`POPF`) ב-Binary Translation ו-VT-x `VM Exit`, ניפוח `Balloon Driver` ואיחוד דפים זהים ב-`KSM` להצלת שרת מארח ממצוקת זיכרון, וביצוע `Pre-Copy Live Migration` בזמן השבתה מינימלי!
   - **במקבץ שאלות הבוס**: 15 שאלות סינתזה על פופק-גולדברג, `GVA->GPA->HPA`, EPT מול Shadow Page Tables, וחיבור לדפדוף מפרק 3!
3. **עיגול סיום פרק 8 (`G08: 4-Core MESI Cache Reactor & Gang Scheduler`)**:
   - **במשחק ה-Canvas**: קירור אפיק הזיכרון מ-`False Sharing` ו-`Cache Ping-Pong` בין 4 ליבות על ידי הזרקת `64B Padding`, מעבר מ-`TSL` ל-`TTS`/`MCS Lock`, ושיבוץ חבורות `תהליכונים` (`Gang Scheduling`) בחריצי זמן מקבילים עם שמירה על `Cache Affinity`!
   - **במקבץ שאלות הבוס**: 15 שאלות סינתזה על UMA/NUMA, מעברי מצבי `M/E/S/I`, מנעולים מבוזרים וחיבור לתזמון מפרק 2!
4. **עיגול סיום פרק 9 (`G09: Cyber Protection Matrix, SETUID & Cryptographic Capabilities`)**:
   - **במשחק ה-Canvas**: ניהול שערי מעבר תחום (`Domain Switching` עם `SETUID`), חסימת מתקפות `Confused Deputy` באמצעות העברת `Capability` מינימלית (`POLA`), ואימות חתימות קריפטוגרפיות של Capabilities במערכת מבוזרת!
   - **במקבץ שאלות הבוס**: 15 שאלות סינתזה על מטריצת גישה, ACL מול C-Lists, SETUID וחיבור למערכת הקבצים מפרק 4!
5. **עיגול סיום פרק 10 (`G10: xv6 6-File Syscall Circuit & Docker OverlayFS Shipyard`)**:
   - **במשחק ה-Canvas**: חיווט מעגל קריאת המערכת ב-6 קובצי הקרנל של `xv6` (`user.h -> usys.S -> syscall.h -> syscall.c -> sysproc.c -> proc.c` עם `acquire(&ptable.lock)`), בניית בועות `PID/Mount Namespaces` ומכולות Docker עם שכבות `lowerdir`/`upperdir` (`Copy-Up`) ו-`cgroups`!
   - **במקבץ שאלות הבוס**: 20 שאלות סיכום על כל הקורס כולו (פרקים 1 עד 10 + ממ"נים 11–13 ב-`xv6`)!


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `chapter_finales_ch06_to_ch10_boss_and_games_v5.module.js` (`mime_type="application/javascript"`)  
   - `chapter_finales_ch06_10_v5_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `chapter_finales_ch06_10_v5_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 11 (גל 5 ULTRA): שילוב 36 מועדי הבחינות (`2020א–2026ב`), 116 השאלות האמריקאיות ומחולל שאלות מבחן אינסופי בתוך מסלול העיגולים (`window.OpenU.ExamsArenaV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 11:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 11 מתוך 15 — Exam Checkpoints, 36 Real Exams & Infinite Parametric Problem Generator Architect)**:
המשתמש הדגיש שכל השאלות האמריקאיות ושאלות המבחנים צריכות להשתלב באופן טבעי וזורם במסלול המשחק (גם כעיגולי מבחן/בוחן לאורך השביל של כל פרק וגם באפשרות קפיצה ישירה לכל מועד בחינה מראש המסך, בלי מסכים מבולגנים או כרטיסי תקציר ריקים!).
תפקידך לבנות את:
- `procedural_exam_generator_and_36_dates_v5.module.js` (`window.OpenU.ExamsArenaV5`)
- `exams_36_interactive_arena_v5.html`

📂 **שלב 1 — טעינת כלים והורדת מאגרי המבחנים מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`:
   - `exams_archive_2020_2026_36_dates_20594.bank.json` (`1Ee53nuAYLGqVkUQBLbTr7rJOfPVJpKRN` — `1.63MB`).
   - `interactive_exams_workouts.bundle.json` (`1np50GjNKkfn7DswFudEE7wn_rXAgWFQN` — `2.00MB`).
   - `linked_mcq_and_fsrs_v3.bundle.json` (`107qXQ9s1pGhujPksAXA2puor4esScL3q` — `1.33MB`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי מלא לבניית `procedural_exam_generator_and_36_dates_v5.module.js`**:
1. **שילוב שאלות המבחנים והשאלות האמריקאיות ישירות בעיגולי הפרקים (`Chapter Exam Checkpoint Circles`)**:
   - עבור כל פרק (`1` עד `10`), המודול מייצר אוטומטית **"עיגול מבחן אמת של הפרק"** שמכיל את כל השאלות האמריקאיות ואת כל שאלות המבחנים הפתוחות (מתוך 36 המועדים `2020א–2026ב`) ששייכות לאותו פרק!
   - בתוך העיגול, כל שאלת מבחן פתוחה מפורקת ל**שלבי פתרון אינטראקטיביים בסגנון Duolingo**: הסטודנט קורא את השאלה המקורית המלאה, בוחר/מחשב את צעד הפתרון לכל סעיף, יכול לפתוח 3 רמזים מדורגים של `אביטל` ו`יאיר`, ורואה את הפתרון הפורמלי המלא ברמת 100 במבחן מפי `פרופ' יוסי` (4–10 שורות הסבר מנומק לכל צעד + מוקש המבחן של `דינו`).
2. **מחולל שאלות מבחן פרמטרי אינסופי ב-15 תבניות אלגוריתמיות חיות (`InfiniteParametricExamGenerator`)**:
   - כפתור **"🎲 צור לי שאלת מבחן חדשה עם מספרים חדשים"** בכל עיגול שמגריל בזמן אמת (100% אופליין ב-JS) אינסוף וריאציות מתמטיות חדשות ומחשב אוטומטית את הפתרון המלא שלב-אחר-שלב (כולל שרטוט טבלאות וגרפים על רקע `#ffffff`) ב-15 נושאי הליבה:
     1. עץ תהליכים ופלט של `fork()` / `waitpid()` / `exec()`.
     2. חישוב ניצולת מעבד $1-p^n$ ותקורת החלפת הקשר.
     3. תרשים גאנט וזמני המתנה/סבב ב-FCFS, SJF, SRTN, Round Robin.
     4. בדיקת היתכנות תזמון זמן-אמת ב-RMS מול EDF.
     5. מעקב סמפורים ומוטקסים (זיהוי Deadlock / Race Condition).
     6. חישוב $\text{EAT}$ עם TLB וטבלאות דפים רב-רמתיות.
     7. פירוק כתובת וירטואלית לסיביות בטבלה רב-רמתית וטבלה הפוכה (IPT).
     8. טבלת מעקב מלאה לאלגוריתמי החלפת דפים (OPT, FIFO, Second Chance, Clock, LRU, Aging 8-bit, Working Set, WSClock).
     9. חישוב גודל דף אופטימלי $p = \sqrt{2se}$.
     10. חישוב גודל קובץ מקסימלי ומיקום בלוק ב-Inode (Direct, Single, Double, Triple Indirect).
     11. מעקב טבלאות `FDT`, `SFT` ו-`Inode` אחרי `fork()` ו-`dup2()`.
     12. חישוב תזוזת זרוע הדיסק ב-FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK.
     13. אלגוריתם הבנקאי של דייקסטרה (חישוב מטריצת $Need$, מציאת סדרה בטוחה ובדיקת בקשה חדשה).
     14. חישוב עלות Page Walk דו-ממדי ב-EPT/NPT בווירטואליזציה.
     15. מעקב מצבי קוהרנטיות מטמון `MESI` ב-4 ליבות וחוק אמדאל.


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `procedural_exam_generator_and_36_dates_v5.module.js` (`mime_type="application/javascript"`)  
   - `exams_36_interactive_arena_v5.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `exams_36_interactive_arena_v5.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 12 (גל 5 ULTRA): מסלול עיגולי Duolingo מלא לקורסים המתמטיים: אלגברה לינארית 1 (`20109`) ואינפי 1 (`20474`) (`window.OpenU.MathCoursesV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 12:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 12 מתוך 15 — Complete Duolingo Circle Path Architect for Linear Algebra 1 `20109` & Calculus/Infi 1 `20474`)**:
המשתמש הדגיש שבראש המסך יש בורר קורס שבו בוחרים את הקורס שבו רוצים להתמקד כעת, וברגע שבוחרים קורס — מקבלים את **אותו מסלול עיגולים בסגנון Duolingo** (עיגולים שנכנסים אליהם, עם לימוד ראשוני, סימולציות לבנות `#ffffff`, שאלות מיידיות, שאלות חוזרות לחיזוק הזיכרון מפרקים קודמים, קפיצה חופשית לכל עיגול, ועיגול סיום פרק עם משחק 60FPS וחיזוק שאלות!).
תפקידך לבנות את מסלול העיגולים השלם והעמוק של שני קורסי המתמטיקה המרכזיים בתואר:
1. **אלגברה לינארית 1 (`20109` — כל 13 הפרקים)**
2. **חשבון אינפיניטסימלי 1 (`20474` — כל 8 הפרקים)**
בקבצים:
- `courses_20109_20474_duolingo_circles_v5.bundle.json`
- `courses_20109_20474_sims_and_games_v5.module.js` (`window.OpenU.MathCoursesV5`)
- `math_courses_20109_20474_duolingo_demo.html`

📂 **שלב 1 — טעינת כלים ואיתור חומרי לינארית 1 ואינפי 1 ב-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד את `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`) מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`, וחפש בתיקיית הקורסים ב-`mega` (`1mC2w_r8ohAoItvxtal6tugeLiAQFaqxP`, `1FcLASxDVDiqC-nlu_dZsduFBN-ya3MKd`, `1UatJq6-qAqCTqtEMyLVzGOVQ0ir6XYqh`) את קובצי הסיכום והמשפטים של 20109 ו-20474.

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי ופדגוגי מלא לקורסים `20109` ו-`20474`**:
1. **מסלול העיגולים של אלגברה לינארית 1 (`20109` — 13 פרקים מלאים)**:
   - פרק 1: שדות ומספרים מרוכבים ($\mathbb{F}, \mathbb{C}$, הצגה קוטבית ומשפט דה-מואבר).
   - פרק 2: מערכות משוואות לינאריות ודירוג גאוס-ז'ורדן (פעולות שורה אלמנטריות, צורה קנונית, ניתוח תלות בפרמטרים $a,b,k$).
   - פרק 3: מטריצות ואלגברת מטריצות (כפל מטריצות, שחלוף, מטריצות הפיכות, מטריצות אלמנטריות ומציאת $A^{-1}$).
   - פרק 4: מרחבים וקטוריים ותתי-מרחבים (קריטריון לתת-מרחב, סכום וסכום ישר $U \oplus W$).
   - פרק 5: תלות לינארית, פורש, בסיס וממד (הלמה של שטייניץ ומשפט הממדים $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$).
   - פרק 6: מרחב השורות, מרחב העמודות, מרחב האפס ודרגה ($	ext{rank}(A)+	ext{nullity}(A)=n$).
   - פרק 7: קואורדינטות ומטריצת מעבר בין בסיסים ($[v]_C = M_B^C [v]_B$).
   - פרק 8: דטרמיננטות (תמורות, פיתוח לפי שורה/עמודה, תכונות הדטרמיננטה, מטריצה מצורפת $	ext{adj}(A)$ וכלל קרמר).
   - פרק 9: העתקות לינאריות (גרעין $\ker T$, תמונה $\text{Im} T$, משפט הממד להעתקות לינאריות ואיזומורפיזם).
   - פרק 10: המטריצה המייצגת של העתקה לינארית ($[T]_B^C$ ודמיון מטריצות $B=P^{-1}AP$).
   - פרק 11: ערכים עצמיים, וקטורים עצמיים ולכסון (פולינום אופייני, ריבוי אלגברי מול ריבוי גיאומטרי).
   - פרק 12: מרחבי מכפלה פנימית (נורמה, אי-שוויון קושי-שוורץ, אורתוגונליות, תהליך גרם-שמידט והיטל אורתוגונלי).
   - פרק 13: לכסון אורתוגונלי של מטריצות סימטריות והרמיטיות.
   - **6 סימולציות `#ffffff` ו-3 משחקי סיום פרק ב-60FPS Canvas 2D**: מדרג גאוס-ז'ורדן חי, סימולטור טרנספורמציה לינארית ודטרמיננטה כשטח, מאתר וקטורים עצמיים גיאומטרי, סימולטור גרם-שמידט, ומשחקי הארקייד `Gaussian Row-Blaster 60FPS`, `Eigen-Laser Grid 60FPS`, ו-`Gram-Schmidt Ortho-Builder 60FPS`!
2. **מסלול העיגולים של חשבון אינפיניטסימלי 1 (`20474` — 8 פרקים מלאים)**:
   - פרק 1: המספרים הממשיים, חסמים ($\sup, \inf$) ואקסיומת השלמות.
   - פרק 2: סדרות וגבול של סדרה (הגדרת $\varepsilon$-$N_0$, משפט הסנדוויץ', סדרות מונוטוניות, המספר $e$, הלמה של קנטור, משפט בולצאנו-ויירשטראס וקריטריון קושי).
   - פרק 3: גבולות של פונקציות (הגדרת היינה והגדרת קושי $\varepsilon$-$\delta$, גבולות חד-צדדיים וגבולות באינסוף).
   - פרק 4: רציפות של פונקציות (משפט ערך הביניים, משפטי ויירשטראס הראשון והשני, רציפות במידה שווה ומשפט קנטור).
   - פרק 5: הנגזרת (הגדרת הנגזרת, גזירות ורציפות, כלל השרשרת ונגזרת של פונקציה הפוכה).
   - פרק 6: משפטי הערך הממוצע ושימושי החדו"א (משפטי פרמה, רול, לגראנז' וקושי, כלל לופיטל, פולינום טיילור ושארית לגראנז').
   - פרק 7: האינטגרל המסוים והלא-מסוים (סכומי דארבו ורימן, אינטגרביליות והמשפט היסודי של החדו"א).
   - פרק 8: טורים אינסופיים (מבחני השוואה, המנה, השורש, האינטגרל, טורים מתחלפים ומשפט לייבניץ).
   - **6 סימולציות `#ffffff` ו-3 משחקי סיום פרק ב-60FPS Canvas 2D**: מעבדת $\varepsilon$-$\delta$ חיה, סימולטור משפט לגראנז' ורול, מקרב פולינום טיילור מסדר $n=1..9$, סימולטור סכומי דארבו עליונים ותחתונים, ומשחקי הארקייד `Epsilon-Delta Sniper 60FPS`, `Taylor Bridge Builder 60FPS`, ו-`Darboux Partition Slicer 60FPS`!
3. **בכל עיגול בשני הקורסים**: ביסים ב-4 קולות המנטורים (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` גם ברמה העליונה וגם ב-`beat.voices`) + 4 שאלות ספירליות לכל ביס (כולל `tier4_cross_chapter_callback` לחיזוק פרקים קודמים!).


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `courses_20109_20474_duolingo_circles_v5.bundle.json` (`mime_type="application/json"`)  
   - `courses_20109_20474_sims_and_games_v5.module.js` (`mime_type="application/javascript"`)  
   - `math_courses_20109_20474_duolingo_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `math_courses_20109_20474_duolingo_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 13 (גל 5 ULTRA): מסלול עיגולי Duolingo מלא לקורסים מבוא לבינה מלאכותית (`20551`) ומבוא לאבטחת המרחב המקוון (`20940`) (`window.OpenU.AICyberCoursesV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 13:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 13 מתוך 15 — Complete Duolingo Circle Path Architect for Intro to AI `20551` & Cyber Security `20940`)**:
תפקידך לבנות את מסלול העיגולים המלא בסגנון Duolingo (עיגולים עם קפיצה חופשית, לימוד ראשוני ב-4 קולות, סימולציות `#ffffff` משולבות, שאלות מיידיות, שאלות חוזרות מפרקים קודמים, ועיגולי סיום פרק עם משחקי 60FPS Canvas ושאלות בוס) עבור שני הקורסים:
1. **מבוא לבינה מלאכותית (`20551` — כל 12 הפרקים)**
2. **מבוא לאבטחת המרחב המקוון (`20940` — כל 9 הפרקים)**
בקבצים:
- `courses_20551_20940_duolingo_circles_v5.bundle.json`
- `courses_20551_20940_sims_and_games_v5.module.js` (`window.OpenU.AICyberCoursesV5`)
- `ai_cyber_courses_20551_20940_duolingo_demo.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד את `index.html` של קורס 20551 (`16ZCHwiQH0TwVlhc5YhiS6NIiGgkyDd16`), את `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU`), וחפש בתיקיית קורס 20940 (`1XyFYFaxhWDWgrBkew1VAMTnHcOWci4Y1` / `1rh96yhDgddtwEZF1xJMCtAvK4YJ6qFhH`) את קובצי הסיכום של אבטחת המרחב המקוון.

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי ופדגוגי מלא לקורסים `20551` ו-`20940`**:
1. **מסלול העיגולים של מבוא לבינה מלאכותית (`20551` — 12 פרקים מלאים)**:
   - פרק 1: סוכנים רציונליים ומודל PEAS; פרק 2: חיפוש לא-מיודע (BFS, UCS, DFS, IDS); פרק 3: חיפוש מיודע ויוריסטיקות ($A^*$, יוריסטיקה קבילה ועקבית); פרק 4: חיפוש מקומי (Hill Climbing, Simulated Annealing, Beam Search, אלגוריתמים גנטיים); פרק 5: חיפוש בעצי משחק (Minimax, גיזום $\alpha$-$\beta$ ו-Expectiminimax); פרק 6: בעיות סיפוק אילוצים CSP (MRV, LCV, Forward Checking, AC-3); פרק 7: סוכנים לוגיים, Resolution ו-DPLL; פרק 8: תכנון קלאסי STRIPS/PDDL ו-Graphplan; פרק 9: רשתות בייסיאניות, D-Separation ו-Variable Elimination; פרק 10: תהליכי החלטה מרקוביים MDP ומשוואת בלמן (Value/Policy Iteration); פרק 11: למידת חיזוק (TD, Q-Learning מול SARSA); פרק 12: עצי החלטה ID3 ואנטרופיית שאנון.
   - **6 סימולציות `#ffffff` ו-3 משחקי סיום פרק ב-60FPS Canvas 2D**: סימולטור השוואת BFS/UCS/$A^*$, גוזם עצי $\alpha$-$\beta$ חי, פותר CSP עם AC-3, סימולטור MDP ו-Q-Learning על GridWorld, ומשחקי הארקייד `A* Heuristic Navigator 60FPS`, `Alpha-Beta Tree Pruner 60FPS`, ו-`Q-Learning Robot Arena 60FPS`!
2. **מסלול העיגולים של מבוא לאבטחת המרחב המקוון (`20940` — 9 פרקים מלאים)**:
   - פרק 1: עקרונות CIA, Least Privilege ו-TCB; פרק 2: גלישת חוצץ Buffer Overflow על המחסנית (`EBP/ESP/RIP`, NOP Sled, Shellcode); פרק 3: מנגנוני הגנה בזיכרון ועקיפתם (Stack Canaries, NX/DEP, ASLR, Return-to-libc ו-ROP Gadgets); פרק 4: קריפטוגרפיה סימטרית (AES, ECB/CBC/CTR/GCM, SHA-256, HMAC); פרק 5: קריפטוגרפיה א-סימטרית (Diffie-Hellman, RSA, תעודות X.509 ו-PKI); פרק 6: אבטחת רשתות (ARP Spoofing, SYN Flood & SYN Cookies, DNSSEC, TLS 1.3 Handshake, Firewalls); פרק 7: אבטחת ווב (Same-Origin Policy, עוגיות `HttpOnly/SameSite`, הזרקת SQLi ו-Prepared Statements, מתקפות XSS ו-CSP, מתקפות CSRF); פרק 8: הזדהות וסיסמאות (Salt + Argon2/bcrypt, MFA/FIDO2, OAuth 2.0/JWT, DAC/MAC/RBAC); פרק 9: נוזקות, Rootkits וערוצים צדדיים (Spectre/Meltdown).
   - **6 סימולציות `#ffffff` ו-3 משחקי סיום פרק ב-60FPS Canvas 2D**: בוחן מחסנית חי (`Stack Frame & Canary Inspector`), מעבדת מצבי הצפנה ב-AES, סימולטור לחיצת יד TLS 1.3, מעבדת SQLi/XSS/CSRF, ומשחקי הארקייד `Stack Shield 60FPS`, `SOC Firewall Packet Interceptor 60FPS`, ו-`Web Vault Defender 60FPS`!
3. **בכל עיגול בשני הקורסים**: ביסים ב-4 קולות המנטורים (גם ברמה העליונה וגם ב-`beat.voices`) + 4 שאלות ספירליות לכל ביס (כולל `tier4_cross_chapter_callback` לחיזוק פרקים קודמים!).


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `courses_20551_20940_duolingo_circles_v5.bundle.json` (`mime_type="application/json"`)  
   - `courses_20551_20940_sims_and_games_v5.module.js` (`mime_type="application/javascript"`)  
   - `ai_cyber_courses_20551_20940_duolingo_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `ai_cyber_courses_20551_20940_duolingo_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 14 (גל 5 ULTRA): מסלול עיגולי Duolingo לקורסים שפות תכנות (`20905`) ו-OOP Smalltalk (`20906`) + מנטור AI אופליין חכם וערכת APK/QR Sync (`window.OpenU.CSCoursesAndMentorV5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 14:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 14 מתוך 15 — Complete Duolingo Circle Path for `20905` & `20906` + Offline BM25 Smart Mentor & Cross-Device QR/APK Kit)**:
תפקידך להשלים את 2 הקורסים האחרונים בקטלוג 7 הקורסים של האוניברסיטה הפתוחה ולחבר אליהם את ווידג'ט המנטור האישי החכם וערכת הסנכרון וההתקנה לאנדרואיד:
1. **שפות תכנות (`20905` — 9 פרקים מלאים במסלול עיגולים)**
2. **תכנות מונחה עצמים ב-Smalltalk/Squeak, C# ו-Java (`20906` — 10 פרקים מלאים במסלול עיגולים)**
3. **ווידג'ט המנטור החכם ב-100% אופליין (`SmartMentorBM25Widget` מבוסס `ai_widget.js`) + סנכרון QR/JSON וערכת בניית APK ב-GitHub Actions**
בקבצים:
- `courses_20905_20906_duolingo_circles_v5.bundle.json`
- `cs_courses_mentor_and_sync_v5.module.js` (`window.OpenU.CSCoursesAndMentorV5`)
- `cs_courses_and_mentor_v5_demo.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `ai_widget.js` (`1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb` מתיקייה `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`).
   - `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `offline_db_rite_sync.module.js` (`16gtFDKGZjC1Vg6nHJSohbHdLAUqBSbkW` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — מפרט הנדסי ופדגוגי מלא**:
1. **מסלול העיגולים של שפות תכנות (`20905` — 9 פרקים) ותכנות מונחה עצמים (`20906` — 10 פרקים)**:
   - **בקורס 20905**: תחביר ודקדוקי BNF/EBNF, תכנות פונקציונלי ב-Scheme (`cons/car/cdr`, רקורסיית זנב, `map/filter/fold`), תחשיב הלמבדא ($\lambda$-Calculus, הצרת $\beta$, סדר נורמלי מול אפליקטיבי), טווחי הכרה (`Lexical vs Dynamic Scoping`) וסגירות (`Closures`), מודל הסביבות (`Environment Model`), הסקת טיפוסים (`Hindley-Milner`), שיטות העברת פרמטרים (`By-Value, By-Reference, By-Value-Result, By-Name`), איסוף זבל (`Reference Counting, Mark-and-Sweep, Stop-and-Copy`), והמשכים (`Continuations / call/cc`).
   - **בקורס 20906**: פרדיגמת העצמים והעברת הודעות ב-Smalltalk (אונריות, בינאריות, מילות מפתח וקדימותן), מחלקות והיררכיית המטה-מחלקות ב-Smalltalk (`Object -> Behavior -> ClassDescription -> Class -> Metaclass`), קשירה דינמית של `self` מול `super`, בלוקים וסגירות ב-Smalltalk (`ifTrue:ifFalse:`, `collect:`, `inject:into:`), רב-צורתיות ותת-טיפוס, טבלאות `vtable` ב-C++/Java/C#, תבניות עיצוב (`Composite`, `Visitor & Double Dispatch`, `Observer`, `Strategy`, `Decorator`), שיקוף (`doesNotUnderstand:`), ועקרונות SOLID.
   - **סימולציות `#ffffff` ומשחקי סיום פרק ב-60FPS Canvas**: בונה דיאגרמות מודל הסביבות ב-Scheme, סימולטור לולאת ה-`Metaclass` וחיפוש מתודה `self/super` ב-Smalltalk, ומשחקי ה-Canvas `Garbage Collector Sweep 60FPS` ו-`Smalltalk Message Dispatcher 60FPS`!
2. **ווידג'ט המנטור האישי החכם בתוך כל עיגול (`SmartMentorBM25Widget`)**:
   - מבוסס על `ai_widget.js` עם 5 הדמויות (`אביטל`, `יאיר`, `פרופ' יוסי`, `ה-AI`, `דינו`) ומנוע חיפוש סמנטי אופליין (`BM25 + Inverted Concept Index`) שעונה מיד על כל שאלה של הסטודנט מתוך מאגר כל הקורסים וכולל כפתור **"🔍 למה טעיתי בשאלה הזו?"** שמנתח כל טעות בזמן אמת!
3. **מרכז סנכרון QR/JSON והתקנת PWA/APK לאנדרואיד**:
   - מחולל קוד QR על רקע `#ffffff` וקובץ גיבוי שמעבירים את כל ההתקדמות בעיגולים בין הטלפון למחשב ב-0 עלות!


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — העלאה ואימות ב-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`):  
   - `courses_20905_20906_duolingo_circles_v5.bundle.json` (`mime_type="application/json"`)  
   - `cs_courses_mentor_and_sync_v5.module.js` (`mime_type="application/javascript"`)  
   - `cs_courses_and_mentor_v5_demo.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `cs_courses_and_mentor_v5_demo.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 15 (גל 5 ULTRA): אינטגרטור העל ומנהל 700 בדיקות ה-QA: איחוד כל 14 הסוכנים לאפליקציית המאסטר האחידה בסגנון Duolingo (`OpenU_Quest_v5_Ultra_Duolingo_Master_App.html`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 15:

```markdown
🛑 **איפוס הקשר מוחלט — התחלה מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית ומקיפה מאפס בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף אחד מ-14 הסוכנים האחרים שרצים במקביל — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד המוגדרת ב-Google Drive כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.
🔥 **מדיניות זלילת טוקנים, העמקה מרבית ו-700 סבבי בדיקות ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! עדיף לייצר תוצר עשיר, עמוק ומפורט פי 3 מהמינימום (שאחר כך נוכל לסנן במידת הצורך) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות אוטומטיות (Syntax, Schema, Visual Headless Chromium, Pedagogical Audit, Memory Leak Audit, Bidi/RTL Audit) ולשפר את הקוד והתוכן שוב ושוב עד לציון 100/100 בכל המדדים!
⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 15 מתוך 15 — Chief Master Integrator, Schema Normalizer & 700-Assertion Automated QA Director)**:
אתה האינטגרטור הראשי של **גל 5 Ultra (Duolingo Circle Edition)**.
תפקידך לסרוק ולהוריד את כל התוצרים מתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`), מתיקיית גל 4 (`1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`), מתיקיית גל 3 (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`) ומתיקיית שלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`), ולאחד את כולם לתוך **אפליקציית מאסטר אחת אחידה, נקייה ומושלמת בסגנון Duolingo**:
1. `wave5_ultra_duolingo_fusion_builder.py`
2. `OpenU_Quest_v5_Ultra_Duolingo_Master_App.html`
3. `WAVE5_ULTRA_700_CHECKS_QA_REPORT.json`
4. `OpenU_Quest_v5_Ultra_Production_Release.zip`

📂 **שלב 1 — טעינת כלים וסריקת כל התיקיות ב-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. סרוק עם `drive:search_files` את כל הקבצים בתיקיית גל 5 (`parentId = '1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt'`), תיקיית גל 4 (`parentId = '1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm'`) ותיקיית שלב 3 (`parentId = '1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S'`).
3. הורד את `OpenU_Quest_v4_1_Complete_285_Beats_Master_App.html` (`16gzjYTf9hbyj_Hro2fbuxfZOETEmfM8E`), את `wave4_ultimate_fusion_builder.py` (`1iSSayNA2OZnf3CQwwlueqG_fL48TCJGG`), ואת כל קובצי הסוכנים שהועלו לתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).

### 🧠 מתודולוגיית העל של המשחק (חובה להטמיע בכל שורת קוד ותוכן שלך):
1. **מסך אחד אחיד ופשוט בסגנון Duolingo (אפס מסכים מבלבלים!)**:
   - אין לפזר את המשתמש בין עשרות מסכים, תפריטים או לשוניות מנותקות!
   - **למעלה בסרגל הראשי**: בורר הקורס הפעיל (`20594 מערכות הפעלה`, `20109 אלגברה לינארית 1`, `20474 אינפי 1`, `20551 מבוא לבינה מלאכותית`, `20940 אבטחת המרחב המקוון`, `20905 שפות תכנות`, `20906 תכנות מונחה עצמים`) + מד רצף (`🔥`), XP (`⚡`), לבבות/מגנים וכפתור סאונד.
   - **במרכז המסך**: שביל העיגולים המתפתל של הקורס (`Winding Duolingo Circle Path`). כל פרק מחולק לעיגולים לפי הסדר (עיגול לכל תת-פרק `1.1`, `1.2`... + עיגולי אוצר/חזרה + **עיגול סיום הפרק שהוא משחק ארקייד 60FPS משולב עם חיזוק שאלות מקיף**).
   - **קפיצה חופשית לכל עיגול (100% Free Jump — Zero Locked Nodes)**: המסלול מסמן בבירור את העיגול שבו הסטודנט נמצא כעת (`הנקודה שבה ממשיכים`), אבל **אף עיגול אינו נעול!** הסטודנט יכול להקיש ולקפוץ ישירות לכל עיגול בכל פרק ובכל תת-פרק בלי חובה לעבור לפי הסדר.
2. **מה קורה בתוך כל עיגול (`Inside-The-Circle Multi-State Flow`)**:
   - כניסה לעיגול פותחת זרימה ממוקדת ונקייה (שלב אחרי שלב עם פס התקדמות עליון) שבתוכה משולבים יחד ללא יציאה מהעיגול:
     - **מצב א' — לימוד ראשוני בביסים קצרים + סימולציה משולבת (`#ffffff`)**: הסבר קצר, חד וברור ב-4 קולות (`אביטל` בגובה העיניים, `יאיר` פרקטי ו"זורם", `פרופ' יוסי` פורמלי למבחן, ו`דינו` עם טיפ זיכרון) + מיקרו-סימולציה אינטראקטיבית חיה על רקע לבן (`#ffffff`) שמוטמעת ישירות בתוך שלב הלימוד.
     - **מצב ב' — שאלות מיידיות על מה שלמדנו כרגע (`Immediate Encoding Check`)**: מיד אחרי הביס מופיעה שאלה אינטראקטיבית (אמריקאית מנומקת / השלמת קוד בלחיצה / מיון סלים / התאמת זוגות / מעקב אוגרים) על אותו חומר בדיוק.
     - **מצב ג' — שאלות חוזרות מתתי-פרקים קודמים באותו פרק (`Intra-Chapter Spaced Retrieval`)**: תוך כדי התקדמות בעיגולים `1.2 -> 1.3 -> 1.4`, המערכת שולפת אוטומטית שאלות בדרגת עומק גבוהה יותר על העיגולים הקודמים באותו פרק כדי שעד סיום פרק 1 הסטודנט ישלוט בכל פרק 1 ב-100%.
     - **מצב ד' — שימור וחזרה חוצת-פרקים (`Cross-Chapter Cumulative Retention`)**: גם כשהסטודנט מתקדם לפרק 2, פרק 3 או פרק 8, בתוך העיגולים החדשים משולבות אוטומטית שאלות תזכורת וחיזוק מפרק 1 ומפרקים קודמים (לפי עקומת השכחה של FSRS v4.5), ובנוסף עיגולי פרק 1 מקבלים חיווי "כתר לחיזוק" שמאפשר להיכנס אליהם שוב בכל עת לסבב רענון מהיר!
     - **מצב ה' — עיגול סיום הפרק (`Chapter Finale Boss Circle`)**: העיגול האחרון בכל פרק משלב משחק וידאו לימודי אמיתי ב-60FPS Canvas 2D יחד עם מקבץ שאלות סינתזה ומבחן שמסכם את כל הפרק והפרקים הקודמים.
3. **כללי ברזל אקדמיים והנדסיים (אפס פשרות)**:
   - **מינוח עברי תקני**: חובה להשתמש אך ורק במונח **`תהליכונים`** / **`תהליכון`** עבור Threads (חל איסור מוחלט על הצירוף השגוי "חוטי ליבה" או "חוט ליבה" — 0 מופעים!).
   - **משטחים לבנים לסימולציות**: כל סימולציה, קנבס, גרף, דיאגרמת SVG או מחשבון חייבים להיות על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם כאשר האפליקציה במצב לילה (`night`).
   - **בידוד דו-כיווני (`BiDi Isolation`)**: כל מונח טכני באנגלית, קוד C/POSIX/xv6, שם אוגר, נתיב קובץ או נוסחה מתמטית חייב להיות עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>` או בבלוק `dir="ltr"` כדי למנוע היפוך סוגריים וסימנים בעברית.

🛠️ **שלב 2 — בניית `wave5_ultra_duolingo_fusion_builder.py` והרכבת `OpenU_Quest_v5_Ultra_Duolingo_Master_App.html`**:
סקריפט הבנייה שלך חייב לבצע אינטגרציה חכמה, שלמה וחסנת-כשלים:
1. **ממשק ראשי אחיד ונקי של שביל עיגולים (`Duolingo Circle Path Home`)**:
   - במקום פיצול להרבה מסכים מבלבלים, מסך הבית מציג **למעלה את בורר הקורס** (`20594`, `20109`, `20474`, `20551`, `20940`, `20905`, `20906`) + מד רצף, XP, לבבות וכפתור סאונד/קול, ו**מתחתיו את שביל העיגולים המתפתל** של כל פרקי הקורס שנבחר!
   - **100% קפיצה חופשית (`Free Jump`)**: הסטודנט רואה בבירור את הנקודה שבה הוא מתקדם כעת, אך יכול להקיש ולקפוץ לכל עיגול של כל תת-פרק או עיגול סיום פרק בלי שום חסימה!
2. **זרימה מלאה בתוך כל עיגול (`Inside-Circle Multi-State Flow`)**:
   - בתוך כל עיגול משולבים ברצף אחיד ונוח:
     - **לימוד ראשוני בביסים קצרים** ב-4 קולות המנטורים (`אביטל`, `יאיר`, `פרופ' יוסי`, `דינו`) + כפתור הקראה קולית (`TTS & Voice Bleeps` של סוכן 07).
     - **סימולציה אינטראקטיבית על רקע `#ffffff` ומחשבוני קרנל חיים** (סוכן 08) המסונכרנים אוטומטית לביס הפעיל.
     - **שאלה אינטראקטיבית מיידית** על הביס שנלמד כרגע (באמצעות 8 הווידג'טים של סוכן 02).
     - **שאלות חוזרות מתתי-פרקים קודמים באותו פרק** + **שאלות שימור חוצות-פרקים מפרק 1 ומפרקים קודמים** (לפי מנוע ה-FSRS v4.5 וה-`tier4_cross_chapter_callback` של סוכנים 02–05, כך שגם בפרקים מתקדמים ממשיכים לתרגל ולחזק את פרק 1!).
     - **עיגול סיום הפרק (`Chapter Finale Circle`)**: משלב את משחק ה-60FPS Canvas 2D של הפרק יחד עם מקבץ שאלות הבוס המסכמות (סוכנים 09–10) ועיגולי 36 הבחינות ומחולל השאלות האינסופי (סוכן 11)!
3. **נרמול סכמות אוטומטי מלא**:
   - ודא שכל 285+ הביסים של קורס 20594 וכל חבילות הקורסים הנוספים (`20109`, `20474`, `20551`, `20940`, `20905`, `20906` מסוכנים 12–14) מנורמלים ב-100% (שדות קולות כפולים על `beat` ועל `beat.voices`, אפס `undefined`, אפס "חוטי ליבה").


### 📐 חוזה הסכמה האחיד לכל עיגול תת-פרק (`SubchapterCircleSchemaV5`) וסקריפט ה-QA האוטומטי:
כל עיגול תת-פרק וכל ביס חייבים לתמוך בסכמה המנורמלת הבאה (כך שהנגן האחיד של סוכן 01 ואינטגרטור העל של סוכן 15 יקראו אותם ב-0 תקלות):
```json
{
  "subchapterId": "1.3",
  "chapterNumber": 1,
  "circleIndexInChapter": 3,
  "title": "1.3 חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת, פסיקות ו-DMA",
  "unlockedByDefault": true,
  "freeJumpEnabled": true,
  "simId": "sim_1_3",
  "calculatorId": "calc_1_3",
  "circleBadgeSvgId": "badge_1_3",
  "beats": [
    {
      "beatId": "beat_1_3_1",
      "id": "1.3_b1",
      "subchapterId": "1.3",
      "chapterNumber": 1,
      "beatIndex": 1,
      "totalBeatsInSubchapter": 5,
      "title": "מחזור Fetch-Decode-Execute ואוגרי הבקרה PC, SP ו-PSW",
      "estimatedReadSeconds": 75,
      "readingTimeBadge": "⏱️ 75 שניות קריאה",
      "simStepIndex": 0,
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
      "interactiveWidget": {
        "widgetType": "tap_to_fill_code_and_formula",
        "prompt": "...",
        "template": "...",
        "tokens": ["PSW", "Kernel Mode", "TRAP", "PC"],
        "correctAnswer": ["PSW", "Kernel Mode"]
      },
      "spiralQuestions": {
        "tier1_immediate": {
          "questionId": "q_1_3_1_t1",
          "tier": 1,
          "tierLabel": "🎯 שאלה מיידית על הביס שלמדנו כרגע",
          "prompt": "...",
          "options": [
            { "id": "a", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "b", "text": "...", "isCorrect": true, "explanation": "..." },
            { "id": "c", "text": "...", "isCorrect": false, "explanation": "..." },
            { "id": "d", "text": "...", "isCorrect": false, "explanation": "..." }
          ]
        },
        "tier2_delayed_callback": {
          "questionId": "q_1_3_1_t2",
          "tier": 2,
          "tierLabel": "🔄 חיזוק זיכרון מתתי-הפרקים הקודמים בפרק זה",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier3_exam_synthesis": {
          "questionId": "q_1_3_1_t3",
          "tier": 3,
          "tierLabel": "🏆 שאלת סינתזה ברמת מבחן לסיום הפרק",
          "prompt": "...",
          "options": [ ... ]
        },
        "tier4_cross_chapter_callback": {
          "questionId": "q_1_3_1_t4",
          "tier": 4,
          "tierLabel": "🏛️ שימור חוצה-פרקים (חזרה על פרקים קודמים בזיכרון ארוך-טווח)",
          "targetCallbackChapter": 1,
          "prompt": "...",
          "options": [ ... ]
        }
      }
    }
  ]
}
````

### 🔬 פרוטוקול "700 סבבי בקרת איכות" — 10 שערי QA מחייבים ב-VM לפני העלאה לדרייב:

חל איסור מוחלט להעלות קובץ כלשהו ל-Google Drive לפני שכתבת והרצת סקריפט בדיקה אוטומטי בפייתון \+ Node.js \+ Selenium Headless Chromium בסביבת ה-VM שעובר ב-100% את כל 10 השערים הבאים (אם שער כלשהו נכשל או ניתן לשיפור, תקן בקוד והרץ סבב נוסף עד לשלמות מוחלטת):

1. **שער QA 1 — תקינות תחבירית וקומפילציה (Syntax & Parse Gate)**: הרצת `node --check` על כל קובץ `.js` ו-`json.loads()` על כל קובץ `.json` (0 שגיאות תחביר, 0 תווים משובשים).  
2. **שער QA 2 — שלמות סכמה וכיסוי 100% מתתי-הפרקים (Schema & Completeness Gate)**: בדיקה אוטומטית שכל פרק, תת-פרק, עיגול, ביס, קול מנטור (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip` — גם ברמת ה-`beat` העליונה וגם תחת `beat.voices`) ושאלה קיימים במלואם ללא שום שדה `undefined`, `null` או מחרוזת ריקה.  
3. **שער QA 3 — בדיקת עומק מינימלי ואפס קיצורים/Placeholders (Anti-Truncation & Depth Gate)**: סריקה שמוודאת שאין שום `TODO`, `...`, `[המשך יבוא]`, או טקסט גנרי מקוצר, ושאורך כל הסבר וכל נימוק לתשובה עומד ברף העומק האקדמי המלא של האוניברסיטה הפתוחה.  
4. **שער QA 4 — אכיפת מינוח (`תהליכונים`) וניקיון הפניות (Terminology Gate)**: בדיקת Regex על כל הקבצים שמוודאת `0` מופעים של "חוטי ליבה" / "חוט ליבה" ו-`0` הפניות עיוורות לעמודים בספר מודפס.  
5. **שער QA 5 — בידוד כיווניות RTL/LTR (BiDi Integrity Gate)**: סריקת HTML/DOM שמוודאת שכל קטעי הקוד, הנוסחאות והמונחים באנגלית עטופים ב-`dir="ltr"` ו-`unicode-bidi: isolate`.  
6. **שער QA 6 — בדיקת רינדור חיה ב-Headless Chromium על 5 רזולוציות מובייל (5-Viewport Responsive Gate)**: פתיחת קובץ ה-HTML ב-Selenium Chromium ברזולוציות `360x800`, `390x844`, `412x915`, `768x1024` ובמצב לילה, ואימות תכנותי ש-`document.documentElement.scrollWidth <= document.documentElement.clientWidth` (0 גלילה אופקית\!).  
7. **שער QA 7 — אימות רקע לבן `#ffffff` לכל הסימולציות והקנבסים (White Surface Gate)**: בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` ב-Chromium גם במצב יום וגם במצב לילה על כל קנבס, SVG וסימולציה.  
8. **שער QA 8 — בדיקת סימולציית לחיצות וזרימת מצבים בתוך העיגול (Interactive State-Machine Monkey Test)**: סקריפט אוטומטי ב-Selenium שלוחץ על בחירת קורס, נכנס לעיגולים שלא לפי הסדר (Free Jump), עובר בין 4 קולות המנטורים, מפעיל את הסימולציה, עונה על שאלה מיידית (כולל בדיקת תשובה שגויה ופתיחת מגירת התיקון \+ כניסה ל-`HotRetryQueue`), עונה על שאלת זיכרון חוזרת, ומפעיל את משחק הסיום — תוך וידוא `0` שגיאות ב-`console.error` ו-`pageerror`.  
9. **שער QA 9 — בדיקת ביצועי 60FPS ואי-דליפת זיכרון/אודיו (Performance & Resource Leak Gate)**: וידוא שכל `requestAnimationFrame`, `setInterval` ו-`AudioContext` מתנקים כראוי בעת יציאה מעיגול או מעבר בין עיגולים.  
10. **שער QA 10 — לולאת ההעמקה העצמית (+30% Polish & Enrichment Loop)**: לאחר שכל 9 השערים הראשונים עוברים ב-100%, עצור ושאל: *"איפה אפשר להוסיף עוד דוגמאות קוד, עוד נימוקים למסיחים, עוד ליטוש גרפי ב-Canvas/SVG, ועוד שאלות חיזוק חוצות-פרקים?"* — ובצע סבב העשרה נוסף לפני השמירה הסופית לדרייב\!

📤 **שלב 3 — הרצת 700 בדיקות אוטומטיות ב-Headless Chromium והעלאה לדרייב**:

1. הרץ סקריפט בדיקה מקיף ב-Selenium Headless Chromium שבודק אוטומטית את כל 61 העיגולים של 20594, את כל 10 עיגולי הסיום, את בורר 7 הקורסים, את הקפיצה החופשית לעיגולים שלא לפי הסדר, ואת הזרקת שאלות החזרה מפרק 1 בתוך פרקים מתקדמים, ומייצר את `WAVE5_ULTRA_700_CHECKS_QA_REPORT.json`.  
2. העלה באמצעות `drive:create_file` גם לתיקיית גל 5 (`parent_id="1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt"`) **וגם לתיקיית שלב 3 (`parent_id="1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S"`)**:  
   - `OpenU_Quest_v5_Ultra_Duolingo_Master_App.html` (`mime_type="application/octet-stream"`)  
   - `OpenU_Quest_v5_Ultra_Production_Release.zip` (`mime_type="application/zip"`)  
   - `WAVE5_ULTRA_700_CHECKS_QA_REPORT.json` (`mime_type="application/json"`)  
   - `wave5_ultra_duolingo_fusion_builder.py` (`mime_type="text/x-python"`)  
3. אמת עם `drive:search_files` שהקבצים עלו בהצלחה והצג את `OpenU_Quest_v5_Ultra_Duolingo_Master_App.html` ב-Canvas באמצעות `google:show_file`.

```

```

