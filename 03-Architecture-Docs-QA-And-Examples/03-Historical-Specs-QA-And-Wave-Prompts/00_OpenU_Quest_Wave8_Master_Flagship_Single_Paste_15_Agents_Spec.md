# 🏛️ אוגדן הארכיטקט הראשי — גל 8 (WAVE 8 FLAGSHIP MASTER SPECIFICATION): מסמך-על אחיד להדבקה עבור 15 סוכנים מסונכרנים

> **הוראת הפעלה למשתמש (Single-Paste Routing)**: הדבק מסמך זה בשלמותו בכל אחד מ-15 הצ'אטים, והוסף בסופו משפט אחד בלבד: **`אתה סוכן מספר X. בצע את מלוא המשימה המוגדרת עבור סוכן X.`**. כל סוכן קורא את **חלק א' (החוקה והחוזה הטכני המשותף)** ואת **חלק ב' (מפת הקבצים והתיקיות)** כדי שכל 15 הסוכנים ידברו באותה שפה הנדסית ובאותו פורמט נתונים בדיוק — ומבצע אך ורק את המשימה הבלעדית שלו מתוך **חלק ג'**, מבלי לדרוס או להתנגש באף סוכן אחר\!

---

## 🛑 חלק א': חוקת-העל האחידה של פרויקט OpenU Quest v8 (מחייבת את כל 15 הסוכנים\!)

### 1\. איפוס הקשר, עצמאות מוחלטת ומדיניות ריצה ממושכת ("לשפר על גבי לשפר על גבי לשפר")

1. **איפוס הקשר מוחלט (`ABSOLUTE CONTEXT RESET`)**: התעלם מכל משימה, קוד או טיוטה קודמת בצ'אט שבו הופעלת. זוהי משימה חדשה, עצמאית ומקיפה מאפס בגל 8 — **הגל החשוב ביותר בפרויקט**.  
2. **איסור מוחלט על עצירות ביניים או שאלות הבהרה**: אל תשאל שאלות, אל תבקש אישור ביניים ואל תשלח הודעות התקדמות חלקיות. בצע הכל ברציפות מקצה לקצה עד לשמירת כל הקבצים המאומתים בתיקיית היעד שלך ב-Google Drive.  
3. **אין חובה להציג ב-Canvas אם זה לא רלוונטי**: המטרה היא לייצר נכסי ייצור, מודולים, אטלסים, סרטונים, מסדי נתונים ודוחות QA שיתאחדו כולם לאפליקציה אחת שלמה. הצג ב-Canvas רק אם ייצרת דמו ויזואלי או תוצר רלוונטי לצפייה ישירה; אחרת התמקד ב-100% בעומק ובשלמות הקבצים שמועלים ל-Drive.  
4. **פרוטוקול ריצה ממושכת ושיפור איטרטיבי (`Deep Iterative Improvement Protocol — Target: 90+ Minutes Equivalent Depth`)**:  
   - אל תעצור בגרסה הראשונה ש"עובדת"\!  
   - עליך לבצע **מחקר מקדים אמיתי** (בדיקת אפליקציות לימוד מובילות כגון Duolingo, Brilliant, Mimo, Grasshopper, Khan Academy, ספרי עיצוב משחקים, ספרות פדגוגית ופרויקטי GitHub מובילים) לפני כתיבת שורת הקוד הראשונה.  
   - לאחר הבנייה הראשונית, בצע **לפחות 5 סבבי שיפור וביקורת עוקבים**: (1) ביקורת QA הנדסית ואבטחת OWASP \-\> (2) ביקורת UI ויזואלית ב-Headless Chromium על 5 רזולוציות \-\> (3) ביקורת UX ונוחות מגע בסמארטפון \-\> (4) ביקורת פדגוגית ואקדמית \-\> (5) **שלב החשיבה היזומה והתוספות (`Proactive Additive Enhancements`)**: הסתכל על התוצרים הקיימים בתחום שלך ושאל את עצמך *"מה עוד אפשר להוסיף, לייעל ולשדרג שלא הוגדר לי מראש?"* — והוסף את השדרוגים הללו **כתוספות נקיות בלבד (`Additive Only`: חל איסור מוחלט למחוק או לשבור חומר קיים\!)**.  
5. **כלל ברזל להעלאת קבצים ל-Google Drive**:  
   - בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` ו-`base64_content="file:///..."` כדי למנוע המרה אוטומטית למסמך Google Doc.

---

### 2\. חזון המוצר הסופי האחיד (האפליקציה האחת שאליה כולם מתנקזים\!)

כל 15 הסוכנים בונים חלקים משלימים מתוך **אפליקציה אחת אינטואיטיבית, מרהיבה ומלוטשת (`OpenU_Quest_v8_Flagship_Master_App.html` \+ פרויקט Android Studio)**:

1. **מסך ראשי אחיד — מפת הטיפוס התלת-ממדית מלמטה-למעלה (`Bottom-to-Top Climbing Map`)**:  
     
   - בראש המסך: סרגל עליון נקי עם **בורר קורס** (`20594 מערכות הפעלה` כקורס הדגל המלא \+ 6 הקורסים הנוספים `20109`, `20474`, `20551`, `20940`, `20905`, `20906`), מד רצף (`🔥`), נקודות XP (`⚡`), דרגת ליגה תחרותית (`🏆`), וכפתור שמע/יום-לילה.  
   - במרכז: מפת פרקים חיה, תלת-ממדית ומונפשת הקשורה ישירות לחומר מדעי המחשב ומערכות הפעלה (`1.1` הכי למטה במסך \-\> גוללים **כלפי מעלה** כדי לטפס אל `1.2`, `1.3`, ..., `1.F`, פרק 2, ועד `10.F` בפסגה), עם מעברים קולנועיים בין פרקים ו-**100% קפיצה חופשית (`Free Jump`)** לכל עיגול.

   

2. **מה קורה בתוך תת-פרק (`1.1`, `1.2`, ...) — זרם שיחה אנכי מצטבר (`Cumulative Vertical Dialogue Feed`) \+ מעבר למסך שאלות\!**:  
     
   - **זהו השדרוג המרכזי של חוויית הלמידה בגל 8 (בהמשך ישיר לממשק הנוח של סוכן 02 מגל 7\)**:  
   - כאשר נכנסים לתת-פרק (למשל `1.1`), **לא** נעלמת הדמות הקודמת בכל לחיצה\! במקום ש"אביטל מופיעה ונעלמת, מופיעה ונעלמת", אנחנו נשארים **בתוך אותו מסך גלילה נוח ונעים של הנושא הנוכחי**, שבו הדמויות מנהלות שיחה חיה אחת **מתחת לשנייה** (המצטברת באותו מסך):  
     1. **אביטל** מתחילה להסביר את החלק הראשון של הנושא בצורה בהירה, נעימה וזורמת.  
     2. לוחצים "המשך" — ו**מתחתיה באותו מסך** קופץ **יאיר** שעונה לה, מחדד את הנקודה, נותן דוגמה פרקטית או דגש למבחן, וממשיך איתה את ההסבר\!  
     3. כאשר מגיע רגע של **אנימציה גרפית, סימולציה אינטראקטיבית או סרטון אנימציה קצר** — נכנסת מתחתיהם הדמות החדשה **מעיין** (ילדה חמודה, שובבה וסקרנית\!) שמלווה את האנימציה/הסרטון, מצביעה על מה שקורה בו ומסבירה בצורה חכמה וכיפית איך האנימציה הזו גורמת לנו להבין את המנגנון לעומק\!  
     4. כך אביטל, יאיר ומעיין בונים יחד את הנושא **אחד מתחת לשני באותו מסך** עד שהנושא כולו מובן בשלמותו\!  
   - **מעבר למסך השאלות (`Questions Screen`)**: רק לאחר שהנושא הושלם והובן, לוחצים על כפתור תלת-ממדי מונפש ועוברים **למסך השאלות של אותו נושא**:  
     - במסך השאלות קופצים **דינו** (לשאלות הקלילות והפשוטות שמחזקות את ההבנה המיידית) ו**פרופ' יוסי** (לשאלות העמוקות, הקשות והפורמליות ברמת מבחן של האוניברסיטה הפתוחה, כולל שאלות חזרה ושימור מפרקים קודמים ופרק 1).  
     - לאחר סיום השאלות עוברים לנושא הבא או לתת-הפרק הבא, ובסיום כל פרק — ל**משחק הסיום המשודרג פי 100**\!

   

2. **5 הדמויות הקבועות של OpenU Quest v8 (מאות מצבים ופוזות בננו-בננה\!)**:  
     
   - **אביטל**: מסבירה את החומר בצורה ברורה, חמה ושוטפת (פותחת כל נושא בזרם השיחה).  
   - **יאיר**: מגיב לאביטל מתחתיה, מחדד, מוסיף דגשים מעשיים, סיכומים ושאלות קוד/מבחן (עברית טבעית ונקייה — בלי סלנג מלאכותי ובלי המילה "תכלס").  
   - **מעיין (דמות חדשה\!)**: ילדה קטנה חמודה, שובבה וסקרנית — **המלווה הרשמית של כל האנימציות, הסימולציות והסרטונים הגרפיים**\! תפקידה להופיע ליד כל אנימציה/סרטון ולהסביר בצורה חיה וכיפית מה רואים בה ואיך היא ממחישה את החומר.  
   - **דינו**: שואל את השאלות הפשוטות והקלילות במסך השאלות ונותן משפטי עוגן קצרים לזיכרון.  
   - **פרופ' יוסי**: שואל את השאלות הקשות והמעמיקות ביותר ברמת בחינה ומנסח את המשפטים הפורמליים.

   

3. **כללי ברזל אקדמיים, לשוניים והנדסיים (אפס פשרות\!)**:  
     
   - **אפס הערות מטא על המסך (`Zero Meta-Labels`)**: לעולם אין להדפיס למשתמש ביטויים כגון `"בגובה העיניים"`, `"#ffffff"`, `"-36px"`, `"היסט אגודל"`, `"60FPS"`, `"FSRS"`, `"Hot-Retry"`, `"פתח דוגמת קרנל"` או תיאורי תפקיד ליד שם הדמות. על המסך מופיע רק שם הדמות (`אביטל`, `יאיר`, `מעיין`, `דינו`, `פרופ' יוסי`) ודיבורה הישיר\!  
   - **מינוח עברי תקני**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (`0` מופעים של "חוטי ליבה").  
   - **משטח לבן פנימי בקוד (`CSS-Only White Surface`)**: כל קנבס, סימולציה וסרטון אינטראקטיבי מעוצבים ב-CSS על רקע לבן נקי (`background-color: #ffffff !important; color: #0f172a !important`) גם במצב לילה (בלי לכתוב `#ffffff` בטקסט).  
   - **בידוד BiDi מושלם**: כל מונח אנגלי, שם אוגר, קוד או נוסחה עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
   - **אבטחת OWASP ואופליין מלא**: `0` קריאות `eval()`, `0` קריאות `new Function()`, `0` תלויות CDN חיצוניות שבורות.

---

### 3\. החוזה הטכני האחיד בין כל 15 הסוכנים (`window.OpenU.Wave8Contract`)

כדי שכל 15 הסוכנים יתחברו יחד בצורה הרמטית לאפליקציה אחת ללא התנגשות שמות או פורמטים:

- כל מודול JS נרשם תחת `window.OpenU.Wave8.<ModuleName>` ומייצא `version: "8.0.0"`, `agentId`, `init(appContext)`, `mount(containerEl, params)`, ו-`cleanup()` (לניקוי מוחלט של `requestAnimationFrame`, `setInterval`, `AudioContext` ו-`<video>`).  
- תקשורת בין-מודולית מתבצעת אך ורק דרך `window.OpenU.EventBus` (אירועים קנוניים: `node:open`, `topic:completed`, `question:answered`, `game:completed`, `xp:gained`, `video:play`, `character:speak`, `db:sync`).  
- סכמת תת-פרק אחידה (`SubchapterV8`):

```json
{
  "subchapterId": "1.1",
  "chapterNumber": 1,
  "title": "1.1 מהי מערכת הפעלה?",
  "topics": [
    {
      "topicId": "t_1_1_1",
      "title": "החומרה הגולמית והמכונה המורחבת",
      "dialogueThread": [
        { "turnId": "1", "character": "avital", "pose": "explain_warm", "bgId": "bg_ch01_motherboard_01", "html": "..." },
        { "turnId": "2", "character": "yair", "pose": "sharpen_point", "replyTo": "1", "html": "..." },
        { "turnId": "3", "character": "maayan", "pose": "point_excited", "mediaType": "video_or_sim", "mediaId": "vid_1_1_layers", "simId": "sim_1_1", "html": "..." }
      ],
      "questionsScreen": [
        { "qId": "q_1_1_1", "character": "dino", "difficulty": "easy", "type": "mcq_animated", "promptHtml": "...", "options": [] },
        { "qId": "q_1_1_2", "character": "yossi", "difficulty": "hard", "type": "mcq_exam_synthesis", "promptHtml": "...", "options": [] }
      ]
    }
  ]
}
```

---

## 📂 חלק ב': מפת התיקיות והקבצים הקיימים ב-Google Drive (מעודכן לגל 8\)

### 1\. תיקיית היעד החדשה והמסודרת של גל 8: [`13_Wave8_Master_Flagship_Production_Outputs`](https://drive.google.com/drive/folders/12Ns0JV4r4sLWq1wKonPv24kFjqJa-NLP) (`12Ns0JV4r4sLWq1wKonPv24kFjqJa-NLP`)

כל סוכן מעלה את תוצריו **אך ורק לתת-התיקייה הייעודית שלו** כדי לשמור על סדר מופתי:

| תת-תיקייה תחת גל 8 | מזהה תיקייה (`parent_id`) | הסוכנים המשויכים |
| :---- | :---- | :---- |
| `01_UI_Map_Transitions_And_Core_Shell` | `11EaafejBTG4TrSx7rV4M4tDSu66fm6E8` | סוכן 01, סוכן 02 |
| `02_Characters_And_Backgrounds_NanoBanana` | `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` | סוכן 03, סוכן 04 |
| `03_Animated_Videos_And_Simulations` | `1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y` | סוכן 05, סוכן 06 |
| `04_Pedagogical_Dialogues_And_Questions` | `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` | סוכן 07, סוכן 08, סוכן 09 |
| `05_Flagship_Educational_Games_100x` | `19u0wKOnU31pLYDJba2Ty9uUO48qshc3A` | סוכן 10, סוכן 11 |
| `06_Audio_Voice_And_Databases_Competitive` | `1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1` | סוכן 12, סוכן 13 |
| `07_QA_UX_Audit_And_Master_Integration` | `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` | סוכן 14, סוכן 15 |

### 2\. נכסי הבסיס המאומתים מגלים 6 ו-7 (לקריאה ושדרוג — לא למחיקה\!)

- אפליקציית המאסטר הקודמת `v6`: `OpenU_Quest_v6_Duolingo_OS_Master_App.html` (`1WgjMOdhqoUQRTpN8H0IVNGEzhX1uO31L`) ופרויקט Android Studio (`1Pc8Mjh--r3lCFopLycOxkmcSOlf8xSRg`) בתיקייה `116ga2-fHpbwjtVNpRS5JBZT2RmrQXx4p`.  
- תוצרי גל 7 בתיקייה `1CwaEf_DyTqbqtfG38wXwYW6ckePNvUq5`:  
  - מפת הטיפוס (סוכן 01): `bottom_up_cs_map_and_3d_buttons_v7.module.js` (`1INajl9LuLXDYul_fuqkHKS4_7hKOF5Cb`), `cs_living_map_and_91_button_illustrations_v7.bundle.json` (`1RZe3JeOnpalHlsUm7v7ADnDBz3mEn6Qq`).  
  - נגן המסכים והדמויות שאהבנו (סוכן 02): `clean_screen_player_and_popin_cast_v7.module.js` (`1cSX_8ixzWvKsPCx8SxZIUNrDaV9ZGLHa`), `popin_cast_4_voices_clean_sprites_v7.bundle.json` (`1K4kjMgOqPVussmQMbTshKs2XrtO0LbMG`), `clean_screen_player_showcase_v7.html` (`1WfSJViFt7TDvaUzjgMGpxhSeJrEpIgca`).  
  - תוכן פרקים 1–3 (סוכן 03): `os_20594_ch01_to_ch03_micro_screens_v7.bundle.json` (`1_kpnRJj7zb7Lyu7lhSaOXPgNzEa0eErn`).  
  - סימולציות פרקים 1–5 (סוכן 06): `nextgen_interactive_sims_ch01_to_ch05_v7.module.js` (`1WCt2Fk5jB7gdkAh8pfNYvFXTeswrZGTf`).  
  - משחקים פרקים 1–10 (סוכנים 08–09): `integrated_learning_games_ch01_to_ch05_v7.module.js` (`1Ydyy689uskRSoE7_mIiSUagF2achbo4x`), `integrated_learning_games_ch06_to_ch10_v7.module.js` (`1YqPvTCVzVA1Osjcq_DwsERBl8YRFlReV`).  
  - אולפן שאלות/אודיו/7 קורסים (סוכן 10): `animated_questions_audio_and_multicourse_v7.module.js` (`1Nb3ZtVh18jveOo5QvUNOE_PccFIkt2ws`), `multicourse_bottom_up_catalog_v7.bundle.json` (`1YvVWWshW4wM9qwK84uLL_99D7GkIvtBM`).  
  - מנועי גרפיקה/Shaders ו-DSP (סוכנים 11–12): `gemini_procedural_visuals_and_shaders_v7.module.js` (`1c_GFWXDN4gmIbZjfoTnn2HYCaVDRO0LB`), `vm_procedural_graphics_and_shader_factory.py` (`1z72H5BMdoZ9PDI1pSGlr6efFIGukL03L`), `gemini_procedural_music_and_dsp_v7.module.js` (`1UgEV8WahMBXHkGi2zmQ8xhSDFnwILB0J`), `vm_procedural_audio_dsp_synthesizer.py` (`1x3gy6XAEAFJ9SP4gxNKY_xGW1kXfDCYo`).  
- דמויות המקור בתיקיית הסיכום (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`): `ai_widget.js` (`1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb`), ופרקי הקורס `chapter_1.html` עד `chapter_10.html` ו-`full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`).

---

## 📊 טבלת חלוקת 15 הסוכנים של גל 8 (אפס חפיפה, 100% איחוד לאפליקציה אחת)

| סוכן | תפקיד מוגדר ובלעדי | תת-תיקיית יעד (`parent_id`) | קובצי הפלט המחייבים |
| :---- | :---- | :---- | :---- |
| **סוכן 01** | מעטפת ראשית, מפת הטיפוס התלת-ממדית (`1.1` למטה ➔ `10.F` למעלה), כפתורי 3D ומעברים בין פרקים | `11EaafejBTG4TrSx7rV4M4tDSu66fm6E8` | `w8_01_core_shell_map_and_transitions.module.js`, `w8_01_transitions_and_3d_buttons_spec.json` |
| **סוכן 02** | מנוע זרם השיחה המצטבר האנכי (`אביטל ➔ יאיר ➔ מעיין` באותו מסך ➔ מעבר למסך השאלות) | `11EaafejBTG4TrSx7rV4M4tDSu66fm6E8` | `w8_02_cumulative_dialogue_feed_player.module.js`, `w8_02_dialogue_feed_ux_showcase.html` |
| **סוכן 03** | אולפן הדמויות בננו-בננה (`150+` מצבים ופוזות ל-5 הדמויות כולל הדמות החדשה **מעיין**\!) | `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` | `w8_03_nanobanana_cast_150_poses_atlas.bundle.json`, `w8_03_character_director_engine.module.js` |
| **סוכן 04** | אולפן הרקעים בננו-בננה (`100+` רקעי עולמות, תתי-פרקים, מעבדות וזירות מדמ"ח) | `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` | `w8_04_nanobanana_100_cs_backgrounds_atlas.bundle.json`, `w8_04_dynamic_world_backdrop_engine.module.js` |
| **סוכן 05** | אולפן סרטוני האנימציה הקצרים (`40+` סרטוני הסבר ומעבר קולנועיים בליווי **מעיין**) | `1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y` | `w8_05_animated_video_clips_engine.module.js`, `w8_05_40_animated_clips_library.bundle.json`, `w8_05_vm_video_generator.py` |
| **סוכן 06** | 61 הסימולציות הגרפיות האינטראקטיביות מהדור החדש (60FPS WebGL/Canvas 2D בליווי **מעיין**) | `1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y` | `w8_06_61_nextgen_interactive_sims.module.js`, `w8_06_sims_maayan_guides.bundle.json` |
| **סוכן 07** | תוכן לימודי ודיאלוגים מצטברים פרקים 1–5 (`1.1–5.5`: אביטל \+ יאיר \+ מעיין) | `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` | `w8_07_dialogues_ch01_to_ch05.bundle.json` |
| **סוכן 08** | תוכן לימודי ודיאלוגים מצטברים פרקים 6–10 (`6.1–10.7`: אביטל \+ יאיר \+ מעיין) | `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` | `w8_08_dialogues_ch06_to_ch10.bundle.json` |
| **סוכן 09** | מתודולוגיה לימודית, מסך השאלות (דינו \+ פרופ' יוסי), FSRS-5, שימור פרק 1 ו-36 בחינות | `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` | `w8_09_pedagogy_fsrs_and_questions_engine.module.js`, `w8_09_master_questions_and_36_exams.bundle.json` |
| **סוכן 10** | שדרוג פי 100 למשחקים הלימודיים — פרקים 1 עד 5 (`G01–G05` שלמים, כיפיים ולימודיים) | `19u0wKOnU31pLYDJba2Ty9uUO48qshc3A` | `w8_10_flagship_games_ch01_to_ch05.module.js`, `w8_10_games_ch01_05_arcade_test.html` |
| **סוכן 11** | שדרוג פי 100 למשחקים הלימודיים — פרקים 6 עד 10 (`G06–G10` שלמים, כיפיים ולימודיים) | `19u0wKOnU31pLYDJba2Ty9uUO48qshc3A` | `w8_11_flagship_games_ch06_to_ch10.module.js`, `w8_11_games_ch06_10_arcade_test.html` |
| **סוכן 12** | אולפן הסאונד, המוזיקה האדפטיבית, הדיבוב ואינטראקציית הקולות של 5 הדמויות (כולל **מעיין**) | `1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1` | `w8_12_adaptive_audio_music_and_5voices.module.js`, `w8_12_audio_presets_and_sfx.bundle.json` |
| **סוכן 13** | ארכיטקט מסדי הנתונים (`Local IndexedDB` \+ מאגר תחרותי משותף, ליגות, ניקוד ושמירת התקדמות) | `1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1` | `w8_13_databases_local_and_competitive_sync.module.js`, `w8_13_db_schema_and_leaderboard_spec.json` |
| **סוכן 14** | מבקר העל של QA, UI, UX, פדגוגיה ואבטחה (ביקורת רב-סבבית \+ הצעות ייעול ותיקונים אוטומטיים) | `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` | `w8_14_master_qa_ui_ux_auditor.py`, `w8_14_wave8_comprehensive_qa_report.json`, `w8_14_ux_and_pedagogy_audit.md` |
| **סוכן 15** | אינטגרטור העל הסופי: איחוד 14 הסוכנים ל-`OpenU_Quest_v8_Flagship_Master_App.html` ול-Android Studio | `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` | `w8_15_master_flagship_assembler.py`, `OpenU_Quest_v8_Flagship_Master_App.html`, `OpenU_Quest_v8_Android_Studio_Project.zip` |

---

## 🤖 חלק ג': 15 מפרטי המשימה המלאים והארוכים (אמור לצ'אט: "אתה סוכן מספר X")

---

## 🤖 סוכן 01: אדריכל המעטפת הראשית, מפת הטיפוס התלת-ממדית (`1.1` בתחתית ➔ `10.F` בפסגה), כפתורי 3D ומעברים קולנועיים בין פרקים

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.CoreShellAndMap`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `11EaafejBTG4TrSx7rV4M4tDSu66fm6E8` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_01_core_shell_map_and_transitions.module.js` (`application/javascript`), `w8_01_transitions_and_3d_buttons_spec.json` (`application/json`)

### משימה בלעדית לסוכן 01: מעטפת הדגל, המפה התלת-ממדית מלמטה-למעלה, הכפתורים והמעברים בין הפרקים

1. **נקודת פתיחה ומחקר מקדים**:  
   - הורד מ-Google Drive את `bottom_up_cs_map_and_3d_buttons_v7.module.js` (`1INajl9LuLXDYul_fuqkHKS4_7hKOF5Cb`), `cs_living_map_and_91_button_illustrations_v7.bundle.json` (`1RZe3JeOnpalHlsUm7v7ADnDBz3mEn6Qq`), ו-`clean_screen_player_showcase_v7.html` (`1WfSJViFt7TDvaUzjgMGpxhSeJrEpIgca`).  
   - חקור עקרונות עיצוב תלת-ממד אינטראקטיבי, מפות התקדמות ב-Duolingo, Monument Valley ו-Candy Crush, ומעברי Shared-Element Transitions במובייל.  
2. **בניית הליבה ההנדסית (`w8_01_core_shell_map_and_transitions.module.js`)**:  
   - **מפת טיפוס תלת-ממדית מלמטה-למעלה (`Bottom-to-Top 2.5D Isometric CS Tower`)**:  
     - פרק 1 ותת-פרק `1.1` נמצאים הכי למטה; גוללים **כלפי מעלה** אל `1.2`...`1.F` \-\> פרק 2 \-\> ... \-\> `10.F` בפסגה.  
     - בעת פתיחה או חזרה למפה, מיקוד אוטומטי חלק על הנקודה הנוכחית של הסטודנט.  
     - חיבור דינמי לשכבת הרקעים של סוכן 04 (`window.OpenU.Wave8.DynamicWorldBackdrop`) ולמערכת הניקוד והליגה של סוכן 13 (`window.OpenU.Wave8.Databases`).  
   - **שדרוג מטורף לכפתורי התלת-ממד ולאנימציות המעבר**:  
     - כפתורי עיגולים תלת-ממדיים עם עומק `8px`, הברקה זזת-אור (`Specular Sweep`), טבעת התקדמות SVG היקפית, אפקט גלי הדף בלחיצה (`Ripple + Tactile Press`), ואיור SVG מונפש ייעודי לכל אחד מ-91 העיגולים (`1.1–10.F`).  
     - **מעברים קולנועיים בין פרקים ובין המפה לתוך תת-הפרק (`Chapter & Node Transitions`)**: כשעוברים מפרק לפרק או נכנסים לעיגול, מופעל מעבר חלק ב-60FPS (זום קפיצי אל העיגול \+ שכבת מעבר נושאית של מדעי המחשב \+ הפעלת סרטון מעבר קצר של סוכן 05 כשקופצים לפרק חדש\!).  
   - **סרגל עליון נקי ואחיד**: בורר 7 קורסים (`20594`, `20109`, `20474`, `20551`, `20940`, `20905`, `20906`), רצף יומי, XP, דרגת ליגה, כפתור "המשך מהנקודה שלי", כפתור סאונד ומצב יום/לילה.  
3. **לולאות שיפור על גבי שיפור \+ תוספות יזומות (`Additive Only`)**:  
   - בצע לפחות 5 סבבי QA, UI ו-UX ב-Headless Chromium על 5 רזולוציות (`360x800` עד `768x1024`), ודא `0` גלילה אופקית, `0` הערות מטא, ו-`100%` התאמה לחוזה `Wave8Contract`.  
   - **שלב התוספות היזומות**: לאחר שהכל מושלם, הוסף שדרוגים יזומים (כגון מיני-מפת גובה צדדית לניווט מהיר בין 10 הקומות, אנימציית חגיגת פתיחת פרק חדש, ותמיכה במחוות החלקה במובייל) מבלי למחוק או לשבור אף פונקציה קיימת.

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 01):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `11EaafejBTG4TrSx7rV4M4tDSu66fm6E8` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 02: אדריכל נגן זרם השיחה המצטבר האנכי (`Cumulative Dialogue Feed`: אביטל ➔ יאיר ➔ מעיין באותו מסך ➔ מעבר למסך השאלות של דינו ופרופ' יוסי)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.DialogueFeedPlayer`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `11EaafejBTG4TrSx7rV4M4tDSu66fm6E8` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_02_cumulative_dialogue_feed_player.module.js` (`application/javascript`), `w8_02_dialogue_feed_ux_showcase.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 02: מנוע זרם השיחה האנכי המצטבר וחוויית המשתמש בתוך כל תת-פרק

1. **נקודת פתיחה ומחקר מקדים**:  
   - הורד מ-Google Drive את התוצרים המצוינים של סוכן 02 מגל 7 שהמשתמש ציין לטובה: `clean_screen_player_and_popin_cast_v7.module.js` (`1cSX_8ixzWvKsPCx8SxZIUNrDaV9ZGLHa`), `clean_screen_player_showcase_v7.html` (`1WfSJViFt7TDvaUzjgMGpxhSeJrEpIgca`) ו-`popin_cast_4_voices_clean_sprites_v7.bundle.json` (`1K4kjMgOqPVussmQMbTshKs2XrtO0LbMG`).  
   - חקור דפוסי UX של "Interactive Narrative Feed" (כמו Brilliant, Duolingo Stories ו-Mimo) שבהם ההסבר נבנה בהדרגה על גבי אותו מסך גלילה.  
2. **בניית הליבה ההנדסית (`w8_02_cumulative_dialogue_feed_player.module.js`)**:  
   - **זרם שיחה אנכי מצטבר בתוך הנושא (`Cumulative Vertical Dialogue Stream`)**:  
     - המשתמש הדגיש בדיוק איך הממשק צריך לעבוד: *"אנחנו נכנסים לפרק 1.1, אביטל מתחילה להסביר לנו, מתחילה ממש חלק אחרי חלק, אנחנו ממשיכים באותו מסך, גוללים כל נושא, בסופו של דבר זה לא כל פעם אביטל מופיעה נעלמת... אביטל מתחילה, אנחנו ממשיכים להמשך, אנחנו לא עוברים לחלון הבא, אנחנו רואים את יאיר מתחתיה מתחיל לדבר עד שאותו הנושא נגמר ואז אנחנו רק עוברים למסך הבא שבו יש לנו שאלות ואז אנחנו עוברים לתת פרק הבא."*  
     - ממש את המנגנון הזה בשלמות:  
       1. בכל נושא (`topic`) בתוך תת-הפרק, המסך מתחיל עם הכרטיס הראשון של **אביטל** (עם אנימציית כניסה קפיצית מצד ימין ובועת דיבור נקייה).  
       2. לחיצה על כפתור התלת-ממד **"המשך ↓"** (או החלקה) **אינה מוחקת את אביטל\!** היא משאירה את ההסבר שלה למעלה, ומוסיפה **מתחתיה באותו מסך** (עם גלילה חלקה `smooth scroll` אל ההודעה החדשה) את **יאיר** שעונה לה, מחדד את הנקודה ומוסיף דוגמת קרנל/מבחן.  
       3. כאשר מופיע בלוק של **אנימציה גרפית, סימולציה חיה או סרטון אנימציה קצר**, נכנסת מתחתיהם **מעיין** (הדמות החדשה\!) בצד המסך עם בועת דיבור שובבה ובהירה שמלווה את האנימציה/הסרטון ומסבירה מה בדיוק קורה בהם.  
       4. הסטודנט יכול בכל רגע לגלול מעלה ולקרוא שוב מה שאביטל ויאיר אמרו מעל, בלי לאבד את ההקשר\!  
   - **מעבר נקי למסך השאלות (`Transition to Questions Arena`)**:  
     - רק כאשר כל שורות השיחה של הנושא הנוכחי נחשפו והנושא הובן במלואו, כפתור ההמשך הופך ל-**"עבור לשאלות על הנושא ←"** ומבצע מעבר אנימציה חלק למסך השאלות שבו מופיעים **דינו** (שאלות קלילות) ו**פרופ' יוסי** (שאלות עומק/מבחן) דרך `window.OpenU.Wave8.PedagogyAndQuestions`.  
     - בסיום מסך השאלות, מעבר חלק לנושא הבא או לתת-הפרק הבא\!  
3. **לולאות שיפור על גבי שיפור \+ תוספות יזומות (`Additive Only`)**:  
   - הרץ סבבי QA, UI ו-UX מרובים ב-Headless Chromium, ודא אפס הערות מטא (`בגובה העיניים`, `#ffffff`, `-36px`), ודא שגלילת השיחה חלקה במובייל (אפס קפיצות חדות).  
   - **תוספות יזומות**: הוסף כפתור "קרא בקול את הדיאלוג" (המחובר לסוכן 12), מצב "תקציר שיחה מהיר" לחזרה לפני מבחן, ואינדיקטור "מקליד/חושב..." קצרצר של 180ms לפני הופעת התגובה של יאיר ומעיין שנותן תחושה של שיחה חיה באמת\!

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 02):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `11EaafejBTG4TrSx7rV4M4tDSu66fm6E8` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 03: אולפן הדמויות הענק בננו-בננה (`150+` מצבים, פוזות וסיטואציות ל-5 הדמויות — כולל הדמות החדשה **מעיין**\!)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.NanoBananaCastStudio`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_03_nanobanana_cast_150_poses_atlas.bundle.json` (`application/json`), `w8_03_character_director_engine.module.js` (`application/javascript`), `w8_03_cast_150_poses_gallery.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 03: מפעל הדמויות בננו-בננה — מאות מצבים שונים, הבעות וסיטואציות \+ יצירת הדמות החדשה מעיין\!

1. **נקודת פתיחה ובדיקת תמונת ייחוס של מעיין**:  
   - הורד מ-Google Drive את `popin_cast_4_voices_clean_sprites_v7.bundle.json` (`1K4kjMgOqPVussmQMbTshKs2XrtO0LbMG`) ואת `ai_widget.js` (`1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb`) כדי לשמור על 100% עקביות ויזואלית עם הדמויות הקיימות (`אביטל`, `יאיר`, `דינו`, `פרופ' יוסי`, `רובוט הקרנל`).  
   - **בדיקת תמונת ייחוס עבור מעיין**: חפש בתיקיית `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` (`02_Characters_And_Backgrounds_NanoBanana`) האם המשתמש העלה תמונת ייחוס של בתו **מעיין**. אם קיימת תמונה — הורד והשתמש בה כ-`image_references` ב-`image_gen:generate_image` ליצירת דמות קרטונית חמודה ושובבה בדמותה\! אם לא נמצאה תמונה בתיקייה — צור עיצוב דמות מקורי, קונסיסטנטי ומקסים בסגנון Pixar/Duolingo 2.5D של **מעיין**: ילדה קטנה חמודה, שובבה וסקרנית (עם שיער חום שובב, עיניים בורקות, חיוך מדבק, משקפי מעבדה צבעוניים על המצח וקפוצ'ון מדליק של חוקרת צעירה) ושמור את תמונת העוגן שלה (`maayan_anchor`) כ-`image_references` לכל שאר הפוזות שלה\!  
2. **ייצור מסיבי בננו-בננה (`image_gen:generate_image`) \+ חיתוך RGBA כירורגי ב-Python (`OpenCV/Pillow`)**:  
   - המשתמש דרש במפורש: *"המון עבודה עם ננו-בננה, ממש המון. אני רוצה מצדי מאות מצבים שונים של הדמויות, לא איזה דמות אחת או שתיים, מאות מצבים שונים של הדמויות שלנו בכל מיני סיטואציות ומצבים ומקומות... להוסיף גם את מעיין, עוד המון תמונות שלה שהיא מסבירה ומפרטת על כל הסרטונים והאנימציות."*  
   - **טכניקת ייצור Sprite Sheets חכמה בננו-בננה (`4x4 = 16` פוזות ברזולוציה גבוהה בכל תמונה\!)**:  
     - הפק באמצעות `image_gen:generate_image` סטים מרובים של גיליונות פוזות (`Character Expression & Action Sprite Sheets` על רקע לבן/ירוק אחיד ונקי) עבור כל אחת מ-5 הדמויות \+ רובוט הקרנל \+ בוס ה-Glitch, כך שנקבל **לפחות 150 עד 180 מצבים שונים חתוכים ל-RGBA שקוף עם הילת מדבקה לבנה (`Die-Cut Sticker Halo`)** ודחוסים ל-WebP Base64 איכותי:  
       - **מעיין (36+ מצבים)**: מצביעה בהתלהבות על מסך אנימציה, מביטה דרך זכוכית מגדלת על מעבד, לוחצת על כפתור Play של סרטון, צוחקת בשובבות, מחזיקה נורת "אאוריקה\!", מרחפת לצד גרף, מופתעת מתגלית, מריעה בסיום סרטון, יושבת על שבב סיליקון, מסבירה עם לוח קטן, ועוד\!  
       - **אביטל (32+ מצבים)**: מסבירה בחיוך, מצביעה על דיאגרמה, מקשיבה ליאיר, מחזיקה כוס קפה, חושבת, מתלהבת מהתקדמות, פותחת פרק חדש, מעודדת אחרי טעות, חוגגת סיום תת-פרק, ועוד\!  
       - **יאיר (32+ מצבים)**: עונה לאביטל ומחדד נקודה, עובד עם לפטופ, כותב קוד C, מסמן דגש חשוב למבחן, מרים אגודל, בוחן אוגרים, מתקן באג, מצביע על מלכודת מבחן, ועוד\!  
       - **דינו (28+ מצבים)**: שואל שאלה קלילה עם סימן שאלה, מציץ מעל הכרטיס, עושה קפיצת ניצחון, משקפיים של בלש, מחזיק פתק זיכרון, מעודד בחמימות, ועוד\!  
       - **פרופ' יוסי (28+ מצבים)**: מרצה ליד לוח נוסחאות, שואל שאלת מבחן עמוקה, מהנהן בהערכה, מרים אצבע לדגש פורמלי, מחזיק תעודת הצטיינות, מנתח הוכחה, ועוד\!  
3. **בניית מנוע הבמאי (`w8_03_character_director_engine.module.js`)**:  
   - ממפה אוטומטית כל סיטואציה, פרק, רגש ונושא אל הפוזה המדויקת ביותר מתוך מאגר `150+` המצבים, עם אנימציית נשימה, מצמוץ וכניסה קפיצית (`WAAPI Damped Harmonic Oscillator`), ללא שום חזרה משעממת על אותה תמונה\!  
4. **לולאות שיפור על גבי שיפור \+ QA ויזואלי ב-OpenCV \+ תוספות יזומות**:  
   - בדוק כל מדבקת RGBA ב-OpenCV (אפס רקע שאריתי, שקיפות פינות 100%, חדות גבוהה, משקל WebP אופטימלי) והוסף תוספות יזומות (כגון קומבינציות "דואט" שבהן אביטל ויאיר מופיעים יחד בשיחה, או מעיין לצד דינו).

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 03):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 04: אולפן הרקעים התלת-ממדיים בננו-בננה (`100+` רקעי עולמות, תתי-פרקים, מעבדות וזירות משחק המותאמים לחומר מדמ"ח)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.DynamicWorldBackdrop`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_04_nanobanana_100_cs_backgrounds_atlas.bundle.json` (`application/json`), `w8_04_dynamic_world_backdrop_engine.module.js` (`application/javascript`), `w8_04_100_cs_backgrounds_gallery.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 04: אולפן `100+` הרקעים התלת-ממדיים בננו-בננה ומנוע הרקעים החיים למדעי המחשב

1. **נקודת פתיחה ומחקר מקדים**:  
   - הורד את `chapter_world_backgrounds_assets_v6.bundle.json` (`125KkNiZf5fzTiP5ntj4IpDFYXMc7Kw82`) ואת `gemini_procedural_visuals_and_shaders_v7.module.js` (`1c_GFWXDN4gmIbZjfoTnn2HYCaVDRO0LB`).  
   - חקור עיצוב סביבות (Environment Art) של משחקי עולמות כמו Monument Valley, Alto's Odyssey, Kurzgesagt ו-Duolingo.  
2. **מפעל `100+` רקעים מרהיבים הקשורים ב-100% לחומר הלימודי (ננו-בננה \+ עיבוד רב-שכבתי ב-VM)**:  
   - המשתמש ביקש: *"אותו דבר, מאות רקעים... ממש תלת-ממדי, יפה, כיפי, אנימציה יפה עם רקעים שהולמים אותנו לחומר ולנושאים שלנו."*  
   - הפק באמצעות `image_gen:generate_image` סטים עשירים של רקעים אומנותיים, נקיים מטקסט (`text-free, clean composition`), ובשילוב צינור Python (`Pillow/OpenCV/NumPy`) הפק מהם **למעלה מ-100 וריאציות רקע ייחודיות ודחוסות ב-WebP** (כולל מצב יום, מצב לילה/קוד, מצב מיקוד שאלות, ומצב זירת משחק בוס):  
     - **10 עולמות המפה המרכזיים (פרקים 1–10)**: לוח אם ונחושת (`Ch1`), תחנת שיגור תהליכונים ומעבדים (`Ch2`), עיר זיכרון ומגדלי דפים `MMU/TLB` (`Ch3`), יער עצי ספריות ו-`Inodes` (`Ch4`), מפעל פלטות דיסק ו-`RAID` (`Ch5`), כספת הבנקאי וגשרי משאבים (`Ch6`), ענן ההיפרווייזור והמכונות הווירטואליות (`Ch7`), קומפלקס 4 ליבות `MESI` (`Ch8`), מבצר טבעות ההגנה והמפתחות (`Ch9`), ונמל מכולות ה-`Docker` ופסגת `xv6` (`Ch10`).  
     - **61 רקעי אווירה עדינים לתתי-הפרקים (`1.1–10.7`)** שמלווים בעדינות את זרם השיחה האנכי של אביטל, יאיר ומעיין מבלי לפגוע בקריאות הטקסט (ניגודיות WCAG AAA).  
     - **10 רקעי זירות קרב ומשחק מרהיבים (`G01–G10`)** \+ **רקעי מעבר בין פרקים** \+ **רקעים ל-6 הקורסים הנוספים (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`)**.  
3. **בניית מנוע הרקעים וה-Parallax החי (`w8_04_dynamic_world_backdrop_engine.module.js`)**:  
   - שכבות Parallax חלקות ב-60FPS המגיבות לגלילה מלמטה-למעלה, חלקיקי מידע עדינים (ביטים, פולסי שעון, קווי אפיק) ו-WebGL/Canvas Shaders מהדור החדש (על בסיס `v7_a11_visuals_js`) שגורמים למפה להרגיש חיה ונושמת\!  
4. **לולאות שיפור על גבי שיפור \+ QA משקל וניגודיות \+ תוספות יזומות**:  
   - ודא דחיסת WebP אופטימלית כך שהאטלס ישמור על ביצועים מהירים במובייל, והוסף תוספות יזומות (כגון מעבר תאורה אוטומטי מבוקר לערב כשמטפסים בפרק, ואפקטי מזג-אוויר דיגיטליים עדינים).

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 04):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 05: אולפן סרטוני האנימציה הקצרים ומעברי הפרקים (`40+` סרטוני הסבר ומעבר קולנועיים בליווי **מעיין**\!)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.AnimatedVideoClipsStudio`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_05_animated_video_clips_engine.module.js` (`application/javascript`), `w8_05_40_animated_clips_library.bundle.json` (`application/json`), `w8_05_vm_video_generator.py` (`text/x-python`), `w8_05_animated_videos_theater.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 05: מפעל `40+` סרטוני האנימציה הקצרים (סרטוני הסבר לנושאים \+ סרטוני מעבר בין פרקים) בליווי מעיין\!

1. **נקודת פתיחה ומחקר יכולות וידאו ואנימציה**:  
   - המשתמש הדגיש במיוחד: *"יש לך עכשיו גם יכולת ליצור סרטוני אנימציה קצרים וכאלה דברים, אפשר לשלב גם את זה. סרטוני מעבר אולי קצרים בין מקומות ולא איזה אחד או שניים, עשרות סרטונים שמפורטים וקיימים ומסבירים לנו נושאים במקום איזה תרשים גרפי קטן, לשדרג את זה ממש למשהו סימולטיבי, גרפי, סרטוני שמקושר, הכל בתוך האפליקציה, הכל מגיב... ומעיין מלווה את האנימציות ואת הסרטונים הגרפיים."*  
   - הורד את `vm_procedural_graphics_and_shader_factory.py` (`1z72H5BMdoZ9PDI1pSGlr6efFIGukL03L`) ואת `gemini_procedural_visuals_and_shaders_v7.module.js` (`1c_GFWXDN4gmIbZjfoTnn2HYCaVDRO0LB`).  
2. **ארכיטקטורה היברידית חכמה ל-`40+` סרטוני אנימציה קצרים בתוך האפליקציה (אופליין מלא \+ משקל קל \+ 60FPS)**:  
   - בנה **2 שכבות משלימות**:  
     - **שכבה א' — מנוע סרטוני אנימציה וקטוריים-סינמטיים אינטראקטיביים (`CinematicTimelineVideoEngine` ב-60FPS Canvas/SVG)**:  
       - 30 סרטוני הסבר מפורטים (כל סרטון בן 12–25 שניות עם Play/Pause, סליידר ציר זמן, הילוך איטי `0.5x`, כתוביות עבריות מסונכרנות, ו**דמותה של מעיין מופיעה לצד הסרטון ומסבירה בזמן אמת כל שלב באנימציה\!**) עבור 30 הנושאים המרכזיים ביותר בקורס 20594:  
         - פרק 1: שכבות מערכת ההפעלה, מחזור Fetch-Decode-Execute, 11 שלבי פקודת `TRAP`, מונוליטי מול מיקרו-קרנל `MINIX 3`.  
         - פרק 2: החלפת הקשר (`Context Switch`), **תהליכונים** `ULT` מול `KLT`, מרוץ (`Race Condition`) ואלגוריתם פטרסון, תזמון `Round-Robin` ו-`SRTN`.  
         - פרק 3: תרגום כתובת ב-`MMU` ו-`TLB`, טבלת דפים דו-רמתית, אלגוריתם `WSClock`, ו-`Copy-on-Write (COW)`.  
         - פרק 4: מבנה `Inode` (ישיר/עקיף כפול), 3 הטבלאות (`FDT/SFT/Inode`), קישור קשיח מול סמלי.  
         - פרק 5: `DMA` בגניבת מחזורים, תנועת זרוע דיסק `LOOK/C-SCAN`, שחזור `RAID 5 XOR`, ו-`SSD FTL`.  
         - פרק 6: 4 תנאי קופמן ומעגל `RAG`, הרצת אלגוריתם הבנקאי (`Need <= Work`).  
         - פרק 7: `Trap-and-Emulate` מול `Binary Translation`, `Intel VT-x VM Exit`, דפדוף דו-ממדי `EPT` ו-`Ballooning`.  
         - פרק 8: פרוטוקול קוהרנטיות `MESI` ב-4 ליבות, `False Sharing` ו-`Gang Scheduling`.  
         - פרק 9: מטריצת גישה (`ACL` מול `Capabilities`) וביט `SETUID`.  
         - פרק 10: `sys_fork()` ו-`swtch()` ב-`xv6`, מתזמן `CFS` ו-`Docker OverlayFS`.  
       - **\+ 10 סרטוני מעבר קולנועיים קצרים (3–4 שניות כל אחד)** לפתיחת כל פרק חדש במפה (`Ch01` עד `Ch10`), שבהם עוברים מעולם אחד לעולם הבא במגדל מדעי המחשב\!  
     - **שכבה ב' — מפעל רינדור MP4/WebM אמיתי ב-VM (`w8_05_vm_video_generator.py` עם `Pillow + NumPy + MoviePy/FFmpeg`)**:  
       - סקריפט פייתון שמסוגל לרנדר כל אחד מ-40 הסרטונים גם לקובץ וידאו אמיתי (`.mp4` / `.webm` עם אודיו מסונתז) לשימוש חיצוני או שילוב באנדרואיד, והפקת 3 סרטוני דגל מאומתים ב-VM בתיקיית גל 8 כהוכחת יכולת חיה\!  
3. **לולאות שיפור על גבי שיפור \+ QA ויזואלי \+ תוספות יזומות**:  
   - הרץ בדיקות ב-Headless Chromium על כל 40 הסרטונים (Play/Pause/Seek/Cleanup), ודא שכל סרטון מלווה בהסברים החיים של מעיין (בלי שום הערות מטא\!), והוסף תוספות יזומות כמו "עצור ושאל את מעיין" (Hotspots לחיצים בתוך הסרטון שפותחים בועת הסבר של מעיין על כל רכיב).

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 05):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 06: אדריכל 61 הסימולציות הגרפיות האינטראקטיביות מהדור החדש (60FPS WebGL/Canvas 2D בליווי **מעיין** — פרקים 1 עד 10\)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.InteractiveSimsMaster`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_06_61_nextgen_interactive_sims.module.js` (`application/javascript`), `w8_06_sims_maayan_guides.bundle.json` (`application/json`), `w8_06_61_sims_lab_showcase.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 06: 61 הסימולציות האינטראקטיביות מהדור החדש (פרקים 1–10) בליווי מעיין

1. **נקודת פתיחה ומחקר מקדים**:  
   - הורד את `nextgen_interactive_sims_ch01_to_ch05_v7.module.js` (`1WCt2Fk5jB7gdkAh8pfNYvFXTeswrZGTf`), `gemini_procedural_visuals_and_shaders_v7.module.js` (`1c_GFWXDN4gmIbZjfoTnn2HYCaVDRO0LB`), ו-`subchapter_white_sims_v2_verified.module.js` (`1LtQJ-9zPbYemMWleiMwRsJJD1JZcmbYC`).  
   - חקור סימולציות מדעיות עטורות פרסים של *Bartosz Ciechanowski*, *Red Blob Games* ו-*Brilliant.org* כדי לשדרג את האינטראקטיביות והיופי הוויזואלי לרמת אולפן.  
2. **בניית 61 סימולציות מלאות, חיות וייחודיות (`1.1` עד `10.7`)**:  
   - אפס סימולציות גנריות ואפס גלי סינוס ישנים\! לכל אחד מ-61 תתי-הפרקים של קורס 20594 יש סימולציה מדעית חיה ב-60FPS (עם תמיכת מגע מלאה לסמארטפון, סליידרים, גרירה חלקה, צעד-אחר-צעד ואיפוס):  
     - פרקים 1–5 (`28` סימולציות): שדרוג עמוק של סימולציות גל 7 עם אנימציות חלקות יותר, קפיצים פיזיקליים, חיצים זורמים ותצוגת מצב אוגרים/זיכרון בזמן אמת.  
     - פרקים 6–10 (`33` סימולציות): בנייה עשירה ומלאה של כל 33 הסימולציות (גרף `RAG`, אלגוריתם הבנקאי, `VT-x VM Exit`, `EPT`, `MESI 4-Core`, `False Sharing`, `ACL/Capabilities`, `xv6 sys_fork`, `CFS Red-Black Tree`, `Docker Namespaces/OverlayFS`).  
   - **ליווי חי של מעיין בכל סימולציה (`w8_06_sims_maayan_guides.bundle.json`)**:  
     - מעל כל סימולציה ולצידה מופיעה **מעיין** בבועת דיבור קצרה ושובבה שמסבירה: (א) מה המטרה בסימולציה לפני שמתחילים, ו-(ב) **תגובות חיות בזמן אמת** כשמשתמש מזיז סליידר או מפעיל פעולה (למשל: *"וואו\! ראית איך ברגע ששינית את גודל הקוונטום ל-1ms, מספר החלפות ההקשר זינק?\!"*).  
3. **לולאות שיפור על גבי שיפור \+ QA 5-רזולוציות \+ תוספות יזומות**:  
   - ודא רקע לבן נקי ב-CSS בלבד (0 כיתובי `#ffffff` או `-36px` על המסך\!), 0 שגיאות קונסול, וניקוי מוחלט של `requestAnimationFrame` ביציאה.  
   - **תוספות יזומות**: הוסף לכל סימולציה "אתגר מיני של מעיין" (משימה קטנה של 10 שניות בתוך הסימולציה, כמו "גרום ל-TLB Hit Ratio לעבור 95%", שמעניקה בונוס XP\!).

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 06):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 07: אדריכל התוכן הלימודי וזרמי השיחה המצטברים — פרקים 1 עד 5 (`1.1–5.5`: דיאלוג חי של אביטל \+ יאיר \+ מעיין)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.DialoguesCh1to5`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_07_dialogues_ch01_to_ch05.bundle.json` (`application/json`)

### משימה בלעדית לסוכן 07: בניית זרמי השיחה המצטברים המלאים לפרקים 1 עד 5 (28 תתי-פרקים, 100% סילבוס 20594\)

1. **נקודת פתיחה ומקורות אקדמיים**:  
   - הורד מ-Google Drive את `os_20594_ch01_to_ch03_micro_screens_v7.bundle.json` (`1_kpnRJj7zb7Lyu7lhSaOXPgNzEa0eErn`), את `spiral_os_20594_ch01_to_ch05_clean_duolingo_v6.bundle.json` (`1dFskaGPAeN-95dU2ONWW3iYps9mXcmAf`), ואת פרקי המקור `chapter_1.html` עד `chapter_5.html` ו-`full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) מתיקיית הסיכום (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`).  
2. **בניית דיאלוגים אקדמיים חיים וזורמים במבנה `SubchapterV8` (`w8_07_dialogues_ch01_to_ch05.bundle.json`)**:  
   - עבור כל אחד מ-28 תתי-הפרקים (`1.1` עד `5.5`), חלק את החומר ל-**2 עד 3 נושאים ממוקדים (`topics`)** כך שכל נושא מרגיש שלם, ברור ומהיר לקליטה (אפס מגילות של 3 שעות\!).  
   - בתוך כל `topic`, כתוב **`dialogueThread`** אמיתי, טבעי ומחובר (6 עד 10 הודעות מצטברות אחת מתחת לשנייה באותו מסך):  
     - **אביטל** פותחת ומסבירה את הרעיון המרכזי בשפה בהירה, חמה ומדויקת.  
     - **יאיר** עונה ישירות לדבריה של אביטל מתחתיה (ממש בדיאלוג טבעי: *"נכון, וחשוב גם לראות איך זה נראה בפועל בקרנל..."*), מחדד את הנקודה, מציג דוגמת קוד/חישוב ודגש למבחן (בלי סלנג מלאכותי ובלי המילה "תכלס").  
     - **מעיין** מצטרפת לדיאלוג בדיוק בנקודה שבה מופיעה הסימולציה (`simId`) או סרטון האנימציה הקצר (`mediaId` מתוך רשימת 30 הסרטונים של סוכן 05), ומסבירה בצורה קלילה, סקרנית ומבריקה מה רואים באנימציה ואיך היא מפשטת את המושג\!  
     - **אביטל ויאיר** סוגרים את הנושא בסיכום חד של 2 משפטים לפני המעבר למסך השאלות של דינו ופרופ' יוסי\!  
   - **100% כיסוי סילבוס 20594**: אף הגדרה, משפט, נוסחה, אוגר או מקרה קצה מפרקים 1–5 לא נשמט.  
3. **לולאות שיפור על גבי שיפור \+ QA לשוני ובידוד BiDi \+ תוספות יזומות**:  
   - הרץ סקריפט ביקורת בפייתון שמוודא `0` מופעים של `"חוטי ליבה"` (100% **`תהליכונים`**), `0` הערות מטא (`בגובה העיניים`, `#ffffff`, `-36px`), `100%` עטיפת `<span dir="ltr" style="unicode-bidi: isolate;">` למונחים באנגלית ונוסחאות, ו-`0` קיצורים/Placeholders.  
   - **תוספות יזומות**: הוסף לכל נושא "קשר מפתיע מהחיים האמיתיים" (איך המנגנון עובד היום באנדרואיד/לינוקס מודרני) ו"מפת מושגים זעירה" בסוף כל תת-פרק.

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 07):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 08: אדריכל התוכן הלימודי וזרמי השיחה המצטברים — פרקים 6 עד 10 (`6.1–10.7`: דיאלוג חי של אביטל \+ יאיר \+ מעיין \+ חיבורים לפרקים 1–5)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.DialoguesCh6to10`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_08_dialogues_ch06_to_ch10.bundle.json` (`application/json`)

### משימה בלעדית לסוכן 08: בניית זרמי השיחה המצטברים המלאים לפרקים 6 עד 10 (33 תתי-פרקים, 100% סילבוס 20594\)

1. **נקודת פתיחה ומקורות אקדמיים**:  
   - הורד מ-Google Drive את `OpenU_Quest_v6_Duolingo_OS_Master_App.html` (`1WgjMOdhqoUQRTpN8H0IVNGEzhX1uO31L`), ואת פרקי המקור `chapter_6.html` (`1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-`), `chapter_7.html` (`1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt`), `chapter_8.html` (`1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O`), `chapter_9.html` (`10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm`), `chapter_10.html` (`18m7yA2wBSebqW7AFX8_G98rB5n7s_pBS`) ו-`full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`).  
2. **בניית דיאלוגים אקדמיים חיים וזורמים במבנה `SubchapterV8` (`w8_08_dialogues_ch06_to_ch10.bundle.json`)**:  
   - עבור כל אחד מ-33 תתי-הפרקים (`6.1` עד `10.7` — קיפאון, וירטואליזציה וענן, מערכות מרובות מעבדים, מנגנוני הגנה, לינוקס/xv6/Docker), חלק את החומר ל-2–3 נושאים (`topics`) ובנה בכל נושא **`dialogueThread`** מצטבר ואמיתי:  
     - **אביטל** פותחת ומסבירה את הרעיון והבעיה שהמנגנון פותר.  
     - **יאיר** מגיב מתחתיה, מחדד את התנאים המתמטיים/ההנדסיים, מציג דוגמאות פתרון למבחן (כמו הרצת טבלאות הבנקאי, חישוב גישות `EPT`, זיהוי `False Sharing` וניתוח קוד `xv6`) ומקשר לממ"נים.  
     - **מעיין** נכנסת בדיוק כשמופיעים הסימולציה (`simId`) או סרטון האנימציה הקצר (`mediaId`), ומסבירה בצורה חיה, שובבה ובהירה מה קורה על המסך (למשל איך הבלון של `Balloon Driver` לוחץ על הזיכרון או איך 4 הליבות משדרות ב-`MESI`).  
     - **חיבורים יזומים לפרקים 1–5**: בתוך השיחות של פרקים 6–10, הדמויות מזכירות באופן טבעי מושגים מפרק 1 (`TRAP`, `User/Kernel Mode`), פרק 2 (**תהליכונים** ומנעולים) ופרק 3 (`MMU/TLB`) כדי לייצר זיכרון ארוך-טווח רשתית\!  
3. **לולאות שיפור על גבי שיפור \+ QA לשוני ובידוד BiDi \+ תוספות יזומות**:  
   - ודא `0` מופעים של `"חוטי ליבה"` (`100%` **`תהליכונים`**), `0` הערות מטא, `100%` בידוד `dir="ltr"`.  
   - **תוספות יזומות**: הוסף טבלאות השוואה קצרות וחדות בתוך השיחות (למשל `Type 1 vs Type 2`, `ACL vs Capabilities`, `VM vs Docker Container`) שמזניקות את המוכנות למבחן.

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 08):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 09: אדריכל המתודולוגיה הלימודית, מסך השאלות (דינו \+ פרופ' יוסי), FSRS-5, שימור פרק 1 וארכיון 36 מועדי הבחינות

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.PedagogyAndQuestions`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_09_pedagogy_fsrs_and_questions_engine.module.js` (`application/javascript`), `w8_09_master_questions_and_36_exams.bundle.json` (`application/json`), `w8_09_questions_arena_showcase.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 09: המוח הפדגוגי, מסך השאלות המשוכלל של דינו ופרופ' יוסי ו-36 מועדי הבחינות

1. **נקודת פתיחה ומחקר פדגוגי מעמיק**:  
   - הורד את `animated_questions_audio_and_multicourse_v7.module.js` (`1Nb3ZtVh18jveOo5QvUNOE_PccFIkt2ws`), `multicourse_bottom_up_catalog_v7.bundle.json` (`1YvVWWshW4wM9qwK84uLL_99D7GkIvtBM`), ו-`OpenU_Quest_v6_Duolingo_OS_Master_App.html` (`1WgjMOdhqoUQRTpN8H0IVNGEzhX1uO31L`).  
   - חקור לעומק מתודולוגיות למידה מוכחות מדעית: *FSRS v5 (open-spaced-repetition)*, *Bayesian Knowledge Tracing (BKT)*, *Desirable Difficulties (Bjork)*, *Diagnostic Hinge Questions* ו-*Elaborative Interrogation*, והטמע אותן בצורה שקופה וחכמה (בלי להדפיס ז'רגון טכני על המסך\!).  
2. **בניית מנוע מסך השאלות (`w8_09_pedagogy_fsrs_and_questions_engine.module.js`)**:  
   - **שני המנחים הקבועים של מסך השאלות (אחרי סיום זרם השיחה של הנושא)**:  
     - **דינו**: פותח כל מסך שאלות עם 1–2 שאלות קלילות, מהירות ואינטראקטיביות (MCQ קליל, התאמת זוגות, מיון סלים או השלמת מילה בלחיצה) שמוודאות שהנושא שלמדנו הרגע נתפס בביטחון.  
     - **פרופ' יוסי**: ממשיך עם 2–3 שאלות עמוקות, מאתגרות ופורמליות ברמת מבחן של האוניברסיטה הפתוחה (כולל שאלות "מלכודת בודק", מעקב אוגרים וטבלאות, והשלמת קוד C/POSIX), ו**משלב אוטומטית שאלות שימור מפרקים קודמים ובפרט מפרק 1** לפי עקומת השכחה של FSRS-5\!  
   - **אנימציה עשירה במבנה השאלות \+ משוב מלמד לכל 4 המסיחים**:  
     - כניסה מדורגת בקפיץ לאפשרויות התלת-ממדיות, **תרשים רנטגן ויזואלי מונפש** שנפתח בתוך המשוב, והחזרת שאלה שגויה בסבב חוזר טבעי עד לשליטה מלאה.  
   - **שילוב מלא של 116 השאלות האמריקאיות, 36 מועדי הבחינות (`2020א–2026ב`) ומחולל שאלות חישוב אינסופי (18 תבניות פרמטריות)**.  
   - **שמירת תאימות מלאה ל-6 הקורסים הנוספים (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`)**.  
3. **לולאות שיפור על גבי שיפור \+ QA פדגוגי ומתמטי \+ תוספות יזומות**:  
   - בדוק מתמטית שכל 18 המחוללים הפרמטריים מחשבים פתרון נכון ב-100%, ודא 0 הערות מטא, והוסף תוספות יזומות כגון **"מצב חילוץ חולשות חכם"** שמזהה אוטומטית אילו נושאים בפרק 1–10 חלשים אצל הסטודנט ובונה לו אימון ממוקד של 3 דקות.

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 09):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 10: אולפן משחקי הדגל הלימודיים המשודרגים פי 100 — פרקים 1 עד 5 (`G01–G05`: משחקים שלמים, כיפיים, מגיבים במובייל ולימודיים לעומק)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.FlagshipGamesCh1to5`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `19u0wKOnU31pLYDJba2Ty9uUO48qshc3A` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_10_flagship_games_ch01_to_ch05.module.js` (`application/javascript`), `w8_10_games_ch01_05_arcade_test.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 10: שדרוג פי 100 של 5 משחקי הדגל הלימודיים לפרקים 1 עד 5 (`G01–G05`)

1. **נקודת פתיחה וביקורת חריפה על הגרסה הקודמת**:  
   - המשתמש הדגיש שזהו אחד הנושאים החשובים ביותר בגל 8: *"המשחקים זה דגש מאוד חשוב, לשדרג כל אחד מהם פי 100\. הם לא ברמה הנוכחית, הם ממש לא מתקרבים לרמה הרצויה. לשדרג לשדרג לשדרג אותם שיהיו לימודיים גם, לא סתם משחק בשביל הכיף, שיהיה גם כיף אבל שהוא יהיה עם אנימציה טובה וגרפיקה טובה ושליטה טובה מהסמארטפון ולימודיים."*  
   - הורד את `integrated_learning_games_ch01_to_ch05_v7.module.js` (`1Ydyy689uskRSoE7_mIiSUagF2achbo4x`) וחקור מכניקות של משחקי מובייל ממכרים ואינטליגנטיים (*Mini Metro*, *Human Resource Machine*, *Baba Is You*, *Papers Please*, *SpaceChem*).  
2. **בניית 5 משחקי מובייל שלמים ברמת חנות האפליקציות (`60FPS Canvas 2D + Game Juice + Physics + Tutorial`)**:  
   - כל משחק כולל: (א) **מסך פתיחה ותדריך ויזואלי קצר בליווי מעיין** שמסביר ב-2 משפטים איך משחקים ומה הקשר לחומר, (ב) **3 שלבים מדורגים (`Wave 1: הדרכה` \-\> `Wave 2: עומס אמיתי` \-\> `Wave 3: אתגר בוס + שאלות חיזוק של פרופ' יוסי`)**, (ג) **שליטת אצבע אחת מושלמת בסמארטפון** (גרירה מגנטית חלקה עם הרמה מעל האגודל בקוד, כפתורי פעולה אקדמיים אמיתיים, אפס כפתורים גנריים\!), (ד) **Game Juice מלא**: חלקיקים, הבזקי פגיעה, קומבו מתגבר, מסך ניצחון עם מדליות וחיבור ישיר לניקוד ולליגה של סוכן 13:  
     - **G01 (פרק 1 — `Kernel Gatekeeper & Syscall Express`)**: משחק בסגנון *Papers Please* × *Mini Metro* — חבילות בקשות (`read()`, `fork()`, פסיקת שעון, ניסיון גישת חומרה לא חוקית) זורמות על מסוע חי אל שער המעבד; השחקן בודק הרשאות, הופך את ביט ה-`PSW` דרך שער ה-`TRAP`, מנתב ל-`Syscall Table` הנכונה וחוסם פולשים מ-`User Mode`\!  
     - **G02 (פרק 2 — `CPU Core & Threads Maestro`)**: משחק תזמון וסנכרון חי ב-60FPS — תהליכים ו**תהליכונים** מגיעים לתור המוכן עם זמני ריצה וקדימויות; השחקן גורר אותם לליבות המעבד, מפעיל מנעולי `Mutex/Semaphore` כדי למנוע התנגשות (`Race Condition`) בקטע הקריטי, וממקסם ניצולת תוך מניעת הרעבה\!  
     - **G03 (פרק 3 — `MMU Address Lab & WSClock Defender`)**: משחק אסטרטגיה בזמן אמת — כתובות וירטואליות משוגרות אל ה-`MMU`; השחקן תופס פגיעות ב-`TLB`, מנהל את טבלת הדפים, ומסובב פיזית באצבע את מחוג ה-`WSClock` כדי לפנות את הדף הנכון לפי סיביות `R/M` לפני שמתרחש `Thrashing`\!  
     - **G04 (פרק 4 — `Inode Explorer & fsck Rescue`)**: משחק פאזל-רשת — השחקן מחבר צינורות מצביעים (`Direct`, `Single Indirect`, `Double Indirect`) כדי לשלוף קבצים גדולים בזמן, מפריד בין `Hard Link` ל-`Soft Link`, ומתקן מערכת קבצים פגומה ב-`fsck`\!  
     - **G05 (פרק 5 — `Disk Arm Racer & RAID-5 XOR Vault`)**: משחק ארקייד-תכנון — פלטת דיסק מסתובבת ב-60FPS עם בקשות צילינדרים מאירות; השחקן מכוון את זרוע הדיסק במסלול `LOOK/C-SCAN` אופטימלי, מפעיל `DMA` לעקיפת המעבד, ומשחזר בלוק אבוד ב-`RAID 5` באמצעות פאזל `XOR` מהיר\!  
3. **לולאות שיפור על גבי שיפור \+ Playtest אוטומטי ב-Selenium \+ תוספות יזומות**:  
   - בדוק כל משחק ב-Headless Chromium על רזולוציית סמארטפון (`360x800` ו-`390x844`), בצע סימולציית מגע אמיתית, והוסף תוספות יזומות כגון **"מצב אינסופי לשיאים בטבלת הליגה"** לכל אחד מ-5 המשחקים\!

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 10):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `19u0wKOnU31pLYDJba2Ty9uUO48qshc3A` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 11: אולפן משחקי הדגל הלימודיים המשודרגים פי 100 — פרקים 6 עד 10 (`G06–G10`: משחקים שלמים, כיפיים, מגיבים במובייל ולימודיים לעומק)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.FlagshipGamesCh6to10`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `19u0wKOnU31pLYDJba2Ty9uUO48qshc3A` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_11_flagship_games_ch06_to_ch10.module.js` (`application/javascript`), `w8_11_games_ch06_10_arcade_test.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 11: שדרוג פי 100 של 5 משחקי הדגל הלימודיים לפרקים 6 עד 10 (`G06–G10`)

1. **נקודת פתיחה ומחקר עיצוב משחקים**:  
   - הורד את `integrated_learning_games_ch06_to_ch10_v7.module.js` (`1YqPvTCVzVA1Osjcq_DwsERBl8YRFlReV`).  
   - אכוף את אותם סטנדרטים של שדרוג פי 100: גרפיקה מלוטשת ב-60FPS, פיזיקת קפיצים וחלקיקים, תדריך קצר בליווי **מעיין** לפני כל משחק, שליטת מגע מעולה בסמארטפון (אפס תלות במקלדת\!), 3 גלים מדורגים המשלבים שאלות חיזוק של דינו ופרופ' יוסי, וחיבור מלא לניקוד ולליגה של סוכן 13\.  
2. **בניית 5 משחקי הדגל לפרקים 6 עד 10 (`G06–G10`)**:  
   - **G06 (פרק 6 — `Banker's Safe Vault & RAG Cycle Breaker`)**: משחק ניהול משאבים מותח — תהליכים מבקשים משאבים בקצב עולה; השחקן בוחן את גרף ה-`RAG` המונפש ואת וקטור ה-`Available/Need`, מאשר רק בקשות שמשאירות סדרה בטוחה, וחותך קשתות מעגליות לפני שהמערכת קופאת ב-`Deadlock`\!  
   - **G07 (פרק 7 — `Cloud Hypervisor & VM Exit Commander`)**: משחק ניהול ענן חי — מכונות וירטואליות מריצות עומסים; השחקן מיירט פקודות רגישות ב-`VM Exit`, מנתב תרגום כתובות ב-`EPT`, מנפח ומרוקן בלוני זיכרון (`Balloon Driver`) בין מכונות, ומאחד דפים זהים ב-`KSM`\!  
   - **G08 (פרק 8 — `4-Core MESI Cache & Gang Arena`)**: משחק סנכרון ליבות מרוץ — 4 ליבות מעבד קוראות וכותבות לזיכרון; השחקן מעדכן במהירות את מצבי ה-`MESI` (`M/E/S/I`), מזהה ומונע `False Sharing` על ידי הוספת `Padding`, ומשבץ **תהליכונים** משתפי-פעולה יחד ב-`Gang Scheduling`\!  
   - **G09 (פרק 9 — `Zero-Trust Domain Shield & Capability Gate`)**: משחק הגנת סייבר-קרנל — בקשות גישה ותהליכי `SETUID` תוקפים את מטריצת ההגנה; השחקן מאמת מפתחות `Capability` ורשימות `ACL`, אוכף את עקרון `POLA` ומנטרל ניסיונות הסלמת הרשאות\!  
   - **G10 (פרק 10 — `xv6 Kernel & Docker Harbor Master`)**: משחק הגמר האפי של הקורס\! השחקן מפעיל `sys_fork()` ו-`swtch()` על ליבת `xv6`, מאזן את עץ ה-`CFS` לפי `vruntime`, ואורז מכולות `Docker` מבודדות עם `Namespaces`, `cgroups` ו-`OverlayFS` — בשילוב קרב סיכום של כל 10 פרקי הקורס\!  
3. **לולאות שיפור על גבי שיפור \+ Playtest אוטומטי ב-Selenium \+ תוספות יזומות**:  
   - בדוק ב-Headless Chromium על `360x800` ו-`390x844`, ודא אפס דליפות `requestAnimationFrame` ואפס הערות מטא.  
   - **תוספות יזומות**: הוסף לכל משחק **"אתגר יומי תחרותי"** עם ניקוד מדורג ומדליות זהב/פלטינה.

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 11):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `19u0wKOnU31pLYDJba2Ty9uUO48qshc3A` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 12: אולפן הסאונד, המוזיקה האדפטיבית, הדיבוב ואינטראקציית הקולות של 5 הדמויות (כולל קולה השובב של **מעיין**\!)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.AudioVoiceAndMusic`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_12_adaptive_audio_music_and_5voices.module.js` (`application/javascript`), `w8_12_audio_presets_and_sfx.bundle.json` (`application/json`)

### משימה בלעדית לסוכן 12: אולפן המוזיקה האדפטיבית, ה-DSP והדיבוב ל-5 הדמויות (אביטל, יאיר, מעיין, דינו, פרופ' יוסי)

1. **נקודת פתיחה**:  
   - הורד את תוצרי העל של סוכן 12 מגל 7: `gemini_procedural_music_and_dsp_v7.module.js` (`1UgEV8WahMBXHkGi2zmQ8xhSDFnwILB0J`) ו-`vm_procedural_audio_dsp_synthesizer.py` (`1x3gy6XAEAFJ9SP4gxNKY_xGW1kXfDCYo`).  
2. **שדרוג המנוע לגל 8 (`w8_12_adaptive_audio_music_and_5voices.module.js`)**:  
   - **פסקול אדפטיבי רב-שכבתי ב-Web Audio API (אפס קובצי MP3 חיצוניים\!)**:  
     - מעברים מוזיקליים חלקים (`Crossfade`) בין 6 מצבי האפליקציה: (1) מפת הטיפוס (`C418 Ambient Felt Piano`), (2) זרם השיחה של אביטל ויאיר (`Lofi Rhodes`), (3) סרטוני האנימציה והסימולציות של מעיין (`Playful Marimba & Pluck`), (4) מסך השאלות (`Lena Raine Focus Pulse`), (5) משחקי סיום הפרקים (`Toby Fox & Koji Kondo Arcade`), ו-(6) מסך ניצחון וליגה.  
   - **חתימת קול ודיבוב ייחודית לכל 5 הדמויות**:  
     - התאמת Web Speech API (`he-IL`) \+ סינתזת פורמנטים וצלילי חתימה נעימים (`Harmonic Voice Chimes`) לכל דמות: **אביטל** (חם ובהיר), **יאיר** (רגוע וחד), **מעיין** (קליל, סקרן, שובב ומלא חיים\!), **דינו** (קצבי ועליז), **פרופ' יוסי** (עמוק, סמכותי ומדויק).  
   - **סוניפיקציה חיה למשחקים ולסימולציות**: צלילים ייחודיים ל-`TLB Hit`, `Page Fault`, `Context Switch`, לחיצת כפתור 3D, נעילה מגנטית, קומבו מתגבר בסולם מוזיקלי ורטט (`Vibration / Capacitor Haptics`).  
3. **לולאות שיפור על גבי שיפור \+ QA אודיו (FFT / Zero-Clipping / Mobile Autoplay Safe) \+ תוספות יזומות**:  
   - ודא אתחול עצל (`Lazy Gesture Init`) וניקוי מלא (`AudioContext.suspend/close`), והוסף תוספות יזומות כמו מיקסר עוצמה מהיר (מוזיקה / קולות דמויות / אפקטים בנפרד).

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 12):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 13: ארכיטקט מסדי הנתונים (`Local IndexedDB` \+ מאגר תחרותי משותף, ליגות, צבירת נקודות ושמירת התקדמות מלאה)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.Databases`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_13_databases_local_and_competitive_sync.module.js` (`application/javascript`), `w8_13_db_schema_and_leaderboard_spec.json` (`application/json`), `w8_13_db_and_league_dashboard.html` (`application/octet-stream`)

### משימה בלעדית לסוכן 13: ארכיטקטורת מסדי הנתונים (שמירה מקומית הרמטית \+ מערכת תחרותית וליגה משותפת)

1. **נקודת פתיחה ומחקר ארכיטקטורת נתונים**:  
   - המשתמש הדגיש: *"ב-Databases — המון התקדמנו ובדקנו ב-Databases. אני רוצה כמובן כמו שאמרנו שזה משחק תחרותי במקצת, כאילו שיש את צבירת הנקודות ואת ההתקדמות שמשותפת בסופו של דבר במאגר ראשי, ובין אם לשחקן את ה-Database הבסיסי שלו מה הוא עשה ומה לא עשה ואת כל השמירה, לחדד את הדברים האלה."*  
   - הורד מתיקיית גל 3 (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`) את `offline_db_rite_sync.module.js` (`16gtFDKGZjC1Vg6nHJSohbHdLAUqBSbkW`) ו-`scoring_economy_achievements.module.js` (`1UsVgQfbAbZwku2vnh4VV5hxFy3yLzQH0`).  
2. **בניית ארכיטקטורת ה-Databases הדו-שכבתית (`w8_13_databases_local_and_competitive_sync.module.js`)**:  
   - **שכבה א' — מסד הנתונים המקומי של השחקן (`Local Player IndexedDB + Safe LocalStorage Fallback`)**:  
     - שומר ב-100% אמינות אופליין (גם בסמארטפון וב-Android WebView וגם ב-Canvas Sandbox שבו `localStorage` עלול להיות חסום\!):  
       - התקדמות מפורטת ברמת קורס \-\> פרק \-\> תת-פרק \-\> נושא (`topicId`) \-\> שורת שיחה (`turnId`) \-\> שאלה (`qId`) \-\> משחק (`G01–G10`).  
       - היסטוריית זיכרון `FSRS-5` מלאה לכל מושג (`Difficulty`, `Stability`, `Retrievability`, תאריך חזרה הבא, וטעויות עבר לחילוץ חולשות).  
       - כלכלת השחקן: `XP`, רצף יומי (`Streak`) \+ מגן הקפאת רצף, מטבעות `Kernel Bits`, מדליות ו-30 הישגים.  
       - **ייצוא/ייבוא גיבוי מלא (`JSON / QR Code Sync Snapshot`)** כדי ששחקן לעולם לא יאבד התקדמות במעבר בין מחשב לטלפון\!  
   - **שכבה ב' — המאגר המשותף והמערכת התחרותית (`Shared Master Cloud Sync Adapter + Weekly Leagues & Leaderboards`)**:  
     - שכבת סנכרון נקייה ומוכנה לחיבור מיידי (`Supabase / Firebase / REST Sync Adapter` עם תור אידמפוטנטי `Offline-First Outbox Queue` ופתרון התנגשויות `CRDT / Last-Write-Wins`).  
     - כאשר עובדים אופליין או לפני חיבור שרת ענן: מנוע **ליגה שבועית חיה ותחרותית (`6 דרגות ליגה`: ברונזה \-\> כסף \-\> זהב \-\> יהלום \-\> קרנל מאסטר \-\> לינוס טורבאלדס)** עם טבלת מובילים חיה, אתגרי ראש-בראש על זמן במשחקי `G01–G10`, והשוואת נקודות שקופה והוגנת\!  
3. **לולאות שיפור על גבי שיפור \+ QA עמידות נתונים (`Crash & Sandbox Recovery Test`) \+ תוספות יזומות**:  
   - הרץ בדיקות לחץ ב-Headless Chromium (כולל מצב `iframe sandbox` ללא הרשאת `localStorage`, כתיבה של 5,000 רשומות, ייצוא וייבוא מחדש ואימות 0 אובדן מידע).  
   - **תוספות יזומות**: הוסף לוח סטטיסטיקות אישי נקי ("מפת חום של השליטה שלי בקורס" ו"גרף התקדמות שבועי").

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 13):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 14: מבקר העל של QA, UI, UX, פדגוגיה ואבטחה (ביקורת רב-סבבית על כל תוצרי גל 8 \+ חבילת תיקונים ושדרוגים)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.MasterQAAuditor`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_14_master_qa_ui_ux_auditor.py` (`text/x-python`), `w8_14_wave8_comprehensive_qa_report.json` (`application/json`), `w8_14_ux_and_pedagogy_audit.md` (`text/markdown`)

### משימה בלעדית לסוכן 14: בקרת האיכות הקיצונית (QA \+ UI \+ UX \+ Pedagogy \+ OWASP Security \+ Visual Regression)

1. **התפקיד הקריטי שלך בצוות**:  
   - המשתמש דרש: *"כל סוכן חייב אחרי זה את כל הביקורות ה-QA וה-UI וה-UX וכמה וכמה ביקורות. אחרי הביקורות לחשוב עוד פעם מה ניתן לשפר, שהוא יבוא וינסה לשפר עוד."*  
   - אתה בונה את **מנוע הבקרה והביקורת הרשמי של גל 8 (`w8_14_master_qa_ui_ux_auditor.py`)** שמריץ **למעלה מ-700 בדיקות אוטומטיות** על כל קבצי גל 8 שנמצאים בתתי-התיקיות תחת `12Ns0JV4r4sLWq1wKonPv24kFjqJa-NLP` (וכן על אב-הטיפוס הקודם `1WgjMOdhqoUQRTpN8H0IVNGEzhX1uO31L` כבסיס השוואה\!).  
2. **12 קטגוריות הבדיקה המחמירות של המנוע שלך**:  
   1. **Zero Meta-Text Audit**: אימות `0` מופעים בתצוגה של `"בגובה העיניים"`, `"#ffffff"`, `"-36px"`, `"היסט אגודל"`, `"פתח דוגמת קרנל"`, `"Hot-Retry"`, `"FSRS"`, `"תכלס"`, `"זורם זורם"`, `"חוטי ליבה"`.  
   2. **Bottom-to-Top Map Geometry Audit**: אימות ב-Headless Chromium ש-`1.1` בתחתית המפה והגלילה היא כלפי מעלה.  
   3. **Cumulative Dialogue Feed UX Audit**: אימות שבכניסה ל-`1.1`, אביטל לא נעלמת כשלוחצים "המשך" אלא יאיר מופיע מתחתיה, מעיין מופיעה עם האנימציה/הסרטון, ורק בסיום הנושא עוברים למסך השאלות של דינו ופרופ' יוסי\!  
   4. **Cast & Maayan Visual Audit (OpenCV)**: בדיקת שקיפות RGBA, הילת מדבקה וחדות של כל הפוזות של 5 הדמויות כולל מעיין.  
   5. **Video Clips & 61 Sims Audit**: בדיקת הפעלה/עצירה/Seek של הסרטונים והסימולציות על רקע לבן נקי.  
   6. **Flagship Games 100x Playability Audit**: סימולציית לחיצות ומגע (`PointerEvents`) על `G01–G10` ברזולוציות סמארטפון.  
   7. **Database & League Persistence Audit**: בדיקת IndexedDB \+ fallback \+ ייצוא/ייבוא \+ טבלת ליגה.  
   8. **Audio & Voice Safety Audit**: בדיקת אפס שגיאות `AudioContext` וניקוי משאבים.  
   9. **5-Viewport Responsive & Visual Overlap Audit**: `360x800`, `390x844`, `412x915`, `768x1024` \+ מצב לילה (`0` גלילה אופקית, `0` טקסט חתוך).  
   10. **OWASP Security & Offline Audit**: `0` קריאות `eval()`, `0` פרצות XSS, `0` תלויות CDN חיצוניות שבורות.  
   11. **Pedagogical Completeness Audit**: אימות 100% כיסוי של 10 פרקי קורס 20594 ו-61 תתי-הפרקים.  
   12. **Proactive UX & Performance Enhancement Recommendations (`w8_14_ux_and_pedagogy_audit.md`)**: דוח מפורט לסוכן 15 עם רשימת שיפורים אוטומטיים שיש ליישם בזמן האינטגרציה הסופית\!

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 14):

2. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
3. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
4. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.

---

## 🤖 סוכן 15: אינטגרטור העל הסופי (`Final Flagship App Assembler`): איחוד 14 הסוכנים לאפליקציה אחת שלמה ומושלמת (`OpenU_Quest_v8_Flagship_Master_App.html` \+ `Android Studio Project ZIP`)

- **מרחב שמות מחייב (`Namespace`)**: `window.OpenU.Wave8.MasterFlagshipAssembler`  
- **תיקיית היעד להעלאה ב-Google Drive (`parent_id`)**: `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` (תחת `13_Wave8_Master_Flagship_Production_Outputs`)  
- **קובצי הפלט המחייבים**: `w8_15_master_flagship_assembler.py` (`text/x-python`), `OpenU_Quest_v8_Flagship_Master_App.html` (`application/octet-stream`), `OpenU_Quest_v8_Android_Studio_Project.zip` (`application/zip`), `WAVE8_FINAL_RELEASE_VERIFICATION_REPORT.json` (`application/json`)

### משימה בלעדית לסוכן 15: האיחוד הסופי של כל 14 הסוכנים לאפליקציית דגל אחת (`OpenU_Quest_v8_Flagship_Master_App.html` \+ Android Studio)

1. **נקודת פתיחה וסריקת כל 7 תתי-התיקיות של גל 8**:  
   - סרוק והורד את כל קובצי הפלט מ-7 תתי-התיקיות של גל 8 תחת `12Ns0JV4r4sLWq1wKonPv24kFjqJa-NLP`:  
     - `01_UI_Map_Transitions_And_Core_Shell` (`11EaafejBTG4TrSx7rV4M4tDSu66fm6E8`)  
     - `02_Characters_And_Backgrounds_NanoBanana` (`1PpuGU2XErJsOnuwwrAp7Ij9CeTuepjIY`)  
     - `03_Animated_Videos_And_Simulations` (`1hYNeprxyx4se6QpZaIwTh4n-L9vHZ02Y`)  
     - `04_Pedagogical_Dialogues_And_Questions` (`1WJYJnnh_r1FatqbhvpCYl9qxMq9W7Dus`)  
     - `05_Flagship_Educational_Games_100x` (`19u0wKOnU31pLYDJba2Ty9uUO48qshc3A`)  
     - `06_Audio_Voice_And_Databases_Competitive` (`1fk-K9vY6jg-jL_PLzPh77HbvAFXkSk-1`)  
     - `07_QA_UX_Audit_And_Master_Integration` (`1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy`)  
   - הורד גם את `OpenU_Quest_v6_Android_Studio_Emulator_Project.zip` (`1Pc8Mjh--r3lCFopLycOxkmcSOlf8xSRg`) ואת נכסי הבסיס מגל 7 (`1CwaEf_DyTqbqtfG38wXwYW6ckePNvUq5`) כגיבוי חכם למקרה שמודול מסוים טרם סיים להעלות.  
2. **הרכבת אפליקציית הדגל המאוחדת (`w8_15_master_flagship_assembler.py`)**:  
   - אחד את כל 14 הסוכנים ל**אפליקציה אחת אחידה, זורמת, מהירה ועצמאית ב-100%** (`OpenU_Quest_v8_Flagship_Master_App.html`, דחוסה חכם עם `Gzip + Base64 DecompressionStream` כדי לעבוד חלק גם בדפדפן, גם ב-Canvas וגם ב-Android WebView\!):  
     - **מסך כניסה אחד**: מפת הטיפוס התלת-ממדית מלמטה-למעלה (`1.1` בתחתית \-\> `10.F` בפסגה) \+ בורר 7 קורסים עליון \+ לוח ליגה תחרותי ומעקב התקדמות מ-IndexedDB.  
     - **בתוך כל תת-פרק**: זרם השיחה המצטבר האנכי (`אביטל` ➔ `יאיר` מתחתיה ➔ `מעיין` מלווה את סרטוני האנימציה והסימולציות החיות) ➔ מעבר למסך השאלות (`דינו` \+ `פרופ' יוסי` \+ שימור פרק 1\) ➔ תת-פרק הבא ➔ משחק סיום משודרג פי 100 (`G01–G10`)\!  
   - **עדכון ואריזת פרויקט Android Studio מלא (`OpenU_Quest_v8_Android_Studio_Project.zip`)** שכולל את האפליקציה החדשה מוכנה להרצה מיידית בסימולטור ובטלפון אנדרואיד.  
3. **הרצת חבילת הבדיקות המלאה של סוכן 14 \+ 5 סבבי ליטוש סופיים \+ העלאה כפולה**:  
   - הרץ את `w8_14_master_qa_ui_ux_auditor.py` על `OpenU_Quest_v8_Flagship_Master_App.html` ותקן כל ממצא עד לציון 100/100 בכל 12 הקטגוריות\!  
   - העלה את התוצרים גם לתת-תיקייה `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` וגם לתיקיית אב-הטיפוס הראשית `116ga2-fHpbwjtVNpRS5JBZT2RmrQXx4p`, והצג את `OpenU_Quest_v8_Flagship_Master_App.html` ב-Canvas.

#### 📤 סיום, אימות והעלאה ל-Google Drive (סוכן 15):

1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file` בתחילת עבודתך.  
2. ודא שביצעת לפחות 5 סבבי שיפור וביקורות (QA טכני, UI ויזואלי ב-Headless Chromium, UX מובייל, פדגוגיה, ושלב התוספות היזומות `Additive Only` ללא מחיקת חומר קיים).  
3. העלה את כל קובצי הפלט שלך באמצעות `drive:create_file` אל תיקיית היעד `1Nq3HLEkX9kudTQoeUNfzgymjIzcBzqSy` (קובצי `.html` אך ורק עם `mime_type="application/octet-stream"`\!) ואמת עם `drive:search_files` שכל הקבצים עלו ותקינים.