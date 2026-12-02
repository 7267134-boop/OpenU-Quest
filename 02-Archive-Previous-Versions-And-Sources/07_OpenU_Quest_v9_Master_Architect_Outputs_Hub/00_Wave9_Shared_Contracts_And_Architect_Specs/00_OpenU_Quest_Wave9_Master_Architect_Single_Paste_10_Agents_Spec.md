# אוגדן הארכיטקט הכללי — גל 9 (OpenU Quest v9 Master Architect Specification)

## מסמך-על אחיד להדבקה עבור 10 סוכנים מסונכרנים — אפס חפיפה, אפס התנגשויות, שדרוג פי 10

> **הוראת הפעלה למשתמש (Single-Paste Routing):** הדבק מסמך זה בשלמותו בכל אחד מ-10 הצ'אטים, והוסף בסופו משפט אחד בלבד: **`אתה סוכן X. תבצע את המשימה של סוכן X.`** (כאשר X הוא מספר בין 1 ל-10). כל סוכן קורא את **חלק א' (החוקה והחוזה הטכני המשותף)** ואת **חלק ב' (מפת התיקיות והקריאה/כתיבה המבודדות)**, ומבצע **אך ורק את המשימה הבלעדית שלו** מתוך **חלק ג'** — עם חובת הרחבה יזומה מעבר לדרישות הבסיס (Go Beyond Protocol) ושמירה אך ורק בתיקיית היעד המוקצית לו ב-Google Drive.

---

## חלק א': חוקת-העל וחוזה הסנכרון של גל 9 (`window.OpenU.Wave9Contract`)

### 1\. עקרונות עבודה מחייבים לכל 10 הסוכנים

1. **איפוס הקשר וביצוע רציף מקצה לקצה**: התעלם מכל משימה קודמת בצ'אט. אל תעצור לשאלות הבהרה ואל תבקש אישורי ביניים. בצע מחקר, בנייה, בדיקות QA ושיפורים איטרטיביים, והעלה את כל קבצי הפלט המאומתים לתיקיית היעד שלך ב-Google Drive.  
2. **איסור דריסה והפרדת תחומי אחריות (Zero-Collision Isolation)**:  
   - **מקור קריאה בלבד (Read-Only Baseline)**: כל הסוכנים קוראים את קבצי הבסיס מגל 8.2 בתיקיות `05_OpenU_Quest_v8_Unified_Source_And_Assets_Hub` (`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`) ו-`06_OpenU_Quest_v8_Runnable_Flagship_App_And_Android_Studio` (`1zvURy9ur1wg5KmPVPknJ9fyrtUUidVdd`). **חל איסור מוחלט לערוך או למחוק קבצים בתיקיות גל 8.2\!**  
   - **תיקיית כתיבה בלעדית**: כל סוכן כותב **אך ורק** לתת-התיקייה המוקצית לו תחת `07_OpenU_Quest_v9_Master_Architect_Outputs_Hub` (`1CJlCVlhmIRxhm3hTNMpVefK17Zv1Acrv`), ועם קידומת קבצים בלעדית (`w9_01_*` עד `w9_10_*`).  
   - **איסור כפילות**: אם נתקלת בבעיה השייכת לתחום של סוכן אחר, **אל תשכתב את המודול שלו**. במקום זאת, תעד אותה בקובץ המניפסט שלך (`w9_XX_handoff_manifest.json`) תחת שדה `crossAgentNotes` כדי שסוכן 10 (האינטגרטור) יחבר הכל בצורה מסונכרנת.  
3. **פרוטוקול "מעבר למצופה" (Go-Beyond Additive Mandate)**:  
   - כל סוכן מחויב לבצע לא רק את משימת הליבה שלו, אלא גם להקדיש שלב ייעודי של חשיבה יזומה: *"מה עוד בתחום שלי יהפוך את OpenU Quest לפי 10 יותר יפה, חדה, נעימה, מהירה ומדויקת?"*  
   - כל תוספת חייבת להיות **Additive Only** (מוסיפה ומשדרגת בלי לשבור API קיים ובלי למחוק תוכן לימודי קיים).  
4. **סטנדרטים קבועים של האפליקציה (ללא פשרות)**:  
   - **אפס הערות מטא במסך המשתמש**: אסור שיופיעו בטקסט המוצג למשתמש מונחי פיתוח או הנחיות פנימיות (כגון "בגובה העיניים", `#ffffff`, `-36px`, "היסט אגודל", "60FPS", "FSRS", "Hot-Retry", "תכלס", "זורם זורם").  
   - **מינוח עברי תקני**: אך ורק **תהליכונים** / **תהליכון** עבור Threads (0 מופעים של "חוטי ליבה").  
   - **משטח לבן טהור לסימולציות וסרטונים**: כל קנבס סימולציה וסרטון מעוצב ב-CSS בלבד עם `background-color: #ffffff !important; color: #0f172a !important;`.  
   - **בידוד BiDi מושלם**: כל מונח באנגלית, קוד, אוגר או נוסחה עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
   - **100% אופליין ונקי**: 0 תלויות CDN חיצוניות, 0 קריאות `eval()` או `new Function()`, ניקוי מלא של `requestAnimationFrame`, `setInterval` ו-`AudioContext` בכל `cleanup()`.  
   - **כלל העלאת HTML לדרייב**: בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להשתמש ב-`mime_type="application/octet-stream"` ו-`base64_content="file:///..."` כדי למנוע המרה אוטומטית למסמך Google Doc.

### 2\. החוזה הטכני האחיד (`window.OpenU.Wave9`)

כל מודול JS בגל 9 נרשם תחת `window.OpenU.Wave9.<ModuleName>` ושומר תאימות לאחור מלאה עם `window.OpenU.Wave8`:

- שדות חובה בכל מודול: `version: "9.0.0"`, `agentId: "w9_0X"`, `init(appContext)`, `mount(containerEl, params)`, `cleanup()`, `getHealthStatus()`.  
- תקשורת בין-מודולית אך ורק דרך `window.OpenU.EventBus` עם האירועים הקנוניים:  
  - אירועי גל 8: `node:open`, `topic:completed`, `question:answered`, `game:completed`, `xp:gained`, `video:play`, `character:speak`, `db:sync`  
  - אירועי גל 9 חדשים: `settings:changed`, `voice:speakStart`, `voice:speakEnd`, `voice:rateChanged`, `microvideo:ready`, `microvideo:step`, `mcq:rendered`, `mcq:validated`, `path:buttonHover`, `coach:planUpdated`.  
- **קובץ מניפסט חובה בכל תיקיית סוכן**: כל סוכן מסיים בהעלאת `w9_0X_handoff_manifest.json` במבנה:

```json
{
  "wave": "9.0.0",
  "agentId": "w9_0X",
  "namespace": "window.OpenU.Wave9.<ModuleName>",
  "status": "READY_FOR_INTEGRATION",
  "producedFiles": [
    { "filename": "...", "role": "module|bundle|patch|report|demo", "targetIntegrationSlot": "..." }
  ],
  "replacesOrExtendsWave8": ["..."],
  "goBeyondUpgrades": ["..."],
  "qaChecksPassed": { "passed": 0, "failed": 0, "notes": "..." },
  "crossAgentNotes": []
}
```

---

## חלק ב': מפת Google Drive המוכנה מראש — מקורות קריאה ותיקיות כתיבה מבודדות

### 1\. מקורות הבסיס לקריאה בלבד (Wave 8.2 Canonical Baseline — Read-Only\!)

- **תיקיית הפרויקט הראשית**: `OpenU Quest - ארכיטקטורת אפליקציית לימוד ומשחקים (אוניברסיטה פתוחה)` — ID: `19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`  
- **שיחת הייחוס של גל 8.2**: `https://share.gemini.google/5vLqjPdXkgG8`  
- **תיקיית המקור המאוחדת (Single Source of Truth v8.2)**: `05_OpenU_Quest_v8_Unified_Source_And_Assets_Hub` — ID: `1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`  
  - מכילה את כל 11 מודולי ה-JS הקנוניים (`w8_01` עד `w8_13`, כולל `w8_02_cumulative_dialogue_feed_player_v82.module.js`), 9 מאגרי ה-JSON (369 פוזות Nano-Banana, 220 רקעים, 60 סרטונים, 61 סימולציות \+ 183 שלבי מעיין, 61 תתי-פרקים, 258 שאלות OS \+ 36 בחינות), סקריפט הבנייה `build_flagship_v82.py` (`1JjnrUP7PrDK5kddeoRi5J3rsD_utLXAH`), מבקר האיכות `w8_14_master_qa_ui_ux_auditor.py` (`1EB3OC6MePmB2Q54sRRsSMXS-73kUtdMb`), ותיקיית 10 סרטוני ה-720p MP4 (`1yPhoBRqsi7SMOgkRjrB4FycpFSPf5May`).  
- **תיקיית האפליקציה המוכנה ו-Android Studio (v8.2)**: `06_OpenU_Quest_v8_Runnable_Flagship_App_And_Android_Studio` — ID: `1zvURy9ur1wg5KmPVPknJ9fyrtUUidVdd`  
  - `OpenU_Quest_v8_Flagship_Master_App.html` (`1vVWHPkpj722JS-BZqO2SssASRRaX5GBT`)  
  - `OpenU_Quest_v8_Android_Studio_Project.zip` (`1lU4PTtMNUbLe5TTzlvW5hN0LKTA8Bj3Q`)  
  - `WAVE8_FINAL_QA_REPORT.json` (`1DNtI57zKeTdRlkwzJvanHIMi_PWLZjNn`)  
- **חומר הקורס המקורי (פרקים 1–10 וסיכום מלא)**: תיקיית הסיכום (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`), כולל `full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) ו-`chapter_1.html` עד `chapter_10.html`.

### 2\. תיקיית האב החדשה של גל 9 ותתי-התיקיות המבודדות (מוכנות כבר עכשיו ב-Drive\!)

- **תיקיית האב של גל 9**: `07_OpenU_Quest_v9_Master_Architect_Outputs_Hub` — ID: `1CJlCVlhmIRxhm3hTNMpVefK17Zv1Acrv`  
- **תיקיית חוזי הסנכרון והמפרט הראשי**: `00_Wave9_Shared_Contracts_And_Architect_Specs` — ID: `1dq25gtpBhLP8z1ONPhMt522wNNjtad-d`

| סוכן | תחום אחריות בלעדי (אפס חפיפה) | תת-תיקיית יעד בלעדית בדרייב | מזהה תיקייה (`parent_id`) | קובצי הפלט המחייבים |
| :---: | :---- | :---- | :---- | :---- |
| **סוכן 01** | ציד באגים, תיקון שאלות אמריקאיות (MCQ) ויציבות ריצה | `01_Agent01_Bug_Hunter_MCQ_And_Runtime_QA` | `1flzFFjk5IINmgrUEtviNPXoxtLNJfM-w` | `w9_01_runtime_bugfixes_and_mcq_patch.module.js`, `w9_01_bug_audit_and_fix_report.json`, `w9_01_handoff_manifest.json` |
| **סוכן 02** | בקרת דיוק אקדמי 100%, השלמת פערים ומפת סילבוס 20594 | `02_Agent02_Academic_Content_Accuracy_And_Curriculum_Audit` | `1U9sBIjWQdk1TJrB5f4HOnnvfU90No9zx` | `w9_02_academic_accuracy_patches.bundle.json`, `w9_02_curriculum_gap_and_accuracy_report.md`, `w9_02_handoff_manifest.json` |
| **סוכן 03** | ליטוש נוסחים, זרימת דיבורים, הברה ועברית טבעית (ללא טכניות יתר) | `03_Agent03_Dialogue_Copywriting_Pronunciation_And_Flow` | `1ASUg1haab_kewcWPbL66PgJcsrv8GQ1o` | `w9_03_polished_dialogues_and_pronunciation_lexicon.bundle.json`, `w9_03_speech_flow_formatter.module.js`, `w9_03_handoff_manifest.json` |
| **סוכן 04** | הרחבת דמויות, בועיות דיבור מותאמות אישית ו-91 דמויות כפתור לפי תוכן יחידה | `04_Agent04_Characters_SpeechBubbles_And_91_Unit_Buttons` | `12AqNj3gX-_RfBM5dj1W5AjMI-B6HTAf4` | `w9_04_cast_expansion_and_91_unit_buttons_atlas.bundle.json`, `w9_04_character_bubbles_and_button_animator.module.js`, `w9_04_handoff_manifest.json` |
| **סוכן 05** | שדרוג פי 10 לסאונד, ווליום, קולות גבר/אישה טבעיים ו-SFX | `05_Agent05_10x_Audio_Male_Female_Voices_And_SFX_Studio` | `1h2Ed9Bce6wX968RnFcJzWveIEwJTUQob` | `w9_05_studio_audio_male_female_voices_10x.module.js`, `w9_05_voice_profiles_and_sfx_bank.bundle.json`, `w9_05_handoff_manifest.json` |
| **סוכן 06** | מרכז הגדרות ומצבים מלא (דיבור, קריאה, תזוזה, שמע, נגישות) | `06_Agent06_Settings_Modes_Speech_Reading_Motion_Hub` | `1R81jg17Ct_d56SP_-nPs31dB33Jfr5y7` | `w9_06_settings_modes_and_preferences_hub.module.js`, `w9_06_settings_schema_and_presets.json`, `w9_06_handoff_manifest.json` |
| **סוכן 07** | מפעל מאות סרטוני אנימציה קצרים וזורמים לכל יחידה (עם קצב דיבור מכויל) | `07_Agent07_Hundreds_Of_Short_Animated_MicroVideos_Factory` | `1f3B5bgJ9MchvI9DnGhqyzSCUEv3TCpVv` | `w9_07_microvideos_engine_v9.module.js`, `w9_07_hundreds_unit_microvideos.bundle.json`, `w9_07_handoff_manifest.json` |
| **סוכן 08** | שדרוג פי 10 לשביל התלת-ממדי, עולמות Parallax, מעברים וליטוש סימולציות | `08_Agent08_3D_Winding_Path_Worlds_Parallax_And_Sim_Polish` | `1X1PwbWEiTVoiQqNu4ZZxg93REJTuiHyB` | `w9_08_3d_path_worlds_and_sim_polish.module.js`, `w9_08_visual_upgrade_manifest.json`, `w9_08_handoff_manifest.json` |
| **סוכן 09** | תוכנית לימודים חכמה, FSRS-5, מאמן בחינות ל-36 מועדים ושימור ארוך טווח | `09_Agent09_Smart_Curriculum_FSRS_Exam_Coach_And_Retention` | `17YqvfXBU2lXM_ax7dpmFUoLwABhghcrJ` | `w9_09_smart_curriculum_exam_coach.module.js`, `w9_09_study_plans_and_mastery_rules.bundle.json`, `w9_09_handoff_manifest.json` |
| **סוכן 10** | אינטגרטור העל המסונכרן: איחוד 9 הסוכנים, QA מלא, HTML אופליין ו-Android Studio | `10_Agent10_Master_Sync_Integrator_QA_And_Android_Release` | `1eR5eSpzJw4rSPBHdHlw4aB7DilWDlPR3` | `build_flagship_v9.py`, `OpenU_Quest_v9_Flagship_Master_App.html`, `OpenU_Quest_v9_Android_Studio_Project.zip`, `WAVE9_FINAL_QA_REPORT.json` |

---

## חלק ג': 10 מפרטי המשימה המפורטים לגל 9 (הדבק ואמור: "אתה סוכן X. תבצע את המשימה של סוכן X.")

---

### סוכן 01: צייד הבאגים הראשי, מתקן השאלות האמריקאיות (MCQ) ומייצב הריצה (Bug Hunter & Runtime QA)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.RuntimeBugfixAndMCQPatch`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1flzFFjk5IINmgrUEtviNPXoxtLNJfM-w` (`01_Agent01_Bug_Hunter_MCQ_And_Runtime_QA`)  
- **קובצי פלט מחייבים**: `w9_01_runtime_bugfixes_and_mcq_patch.module.js`, `w9_01_bug_audit_and_fix_report.json`, `w9_01_handoff_manifest.json`

#### המשימה הבלעדית שלך:

1. **איסוף ובדיקה חיה של גרסת הבסיס (v8.2)**:  
   - הורד מ-Drive את `OpenU_Quest_v8_Flagship_Master_App.html` (`1vVWHPkpj722JS-BZqO2SssASRRaX5GBT`), את `w8_09_pedagogy_fsrs_and_questions_engine.module.js` ואת `w8_09_master_questions_and_36_exams.bundle.json` מתיקיית `1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`.  
   - הרץ את האפליקציה בתוך Headless Chromium (Playwright/Selenium) ובדוק קליק-אחר-קליק את כל זרימות המשתמש: פתיחת מפה, לחיצה על עיגולי פרקים, מעבר לזרם השיחה, מעבר למסך השאלות, פתיחת מאגר השאלות האמריקאיות, כפתור "בחינות", כפתור "סרטוני מעיין", משחקים וליגה.  
2. **תיקון שורשי של באג השאלות האמריקאיות ("לא רואים את השאלות האמריקאיות")**:  
   - אתר מדויק למה השאלות האמריקאיות אינן מוצגות, נחתכות, נפתחות ריקות או אינן מגיבות ללחיצה (בדוק: אי-התאמת שמות שדות בין `w8_09` ל-JSON כגון `options`/`choices`/`answers`, בעיות `z-index`/`overflow:hidden`/`display:none`, צבע טקסט לבן על רקע לבן במצב יום/לילה, בעיות פתיחת Stage Overlay, או שגיאת JS סמויה ב-`mount()`).  
   - תקן לחלוטין את רינדור השאלות האמריקאיות (כל 258 שאלות OS \+ 116 אמריקאיות \+ 36 מועדי בחינות), כולל: הצגת שאלה מלאה, 4 מסיחים לחיצים וברורים עם אותיות א/ב/ג/ד, סימון תשובה נכונה/שגויה, הצגת הסבר מלא לכל מסיח, ומעבר חלק לשאלה הבאה.  
3. **ציד ותיקון כלל הבאגים באפליקציה**:  
   - תקן כל כפתור שלא מגיב, מסך שנתקע, דליפת זיכרון/טיימר, שגיאת `Uncaught TypeError`, כשל טעינת מאגר דחוס (Gzip/Base64), בעיות גלילה במובייל (`360x800`, `390x844`, `412x915`), ובעיות חזרה אחורה (`Back`) ממסכי שאלות/סימולציות/משחקים.  
   - בנה שכבת פאץ' נקייה (`w9_01_runtime_bugfixes_and_mcq_patch.module.js`) \+ רשימת תיקונים ממוקדת ל-`w8_09` ו-`w8_02` כך שסוכן 10 יוכל להטמיע הכל ללא התנגשויות.  
4. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - בנה **Error Boundary & Self-Healing Guard** מובנה: אם מודול פנימי כלשהו זורק חריגה נדירה, המסך לעולם לא קופא או נשאר לבן — המערכת משחזרת מצב תקין ומציעה כפתור חזרה נקי.  
   - הוסף סקריפט בדיקת רגרסיה אוטומטי (`w9_01_mcq_and_smoke_test.py`) שמוכיח ב-Headless Chromium שכל שאלה אמריקאית נראית ב-100%, לחיצה, ונותנת משוב תקין.

---

### סוכן 02: מבקר הדיוק האקדמי והסילבוס (100% Academic Accuracy & Curriculum Auditor)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.AcademicAccuracyAuditor`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1U9sBIjWQdk1TJrB5f4HOnnvfU90No9zx` (`02_Agent02_Academic_Content_Accuracy_And_Curriculum_Audit`)  
- **קובצי פלט מחייבים**: `w9_02_academic_accuracy_patches.bundle.json`, `w9_02_curriculum_gap_and_accuracy_report.md`, `w9_02_handoff_manifest.json`

#### המשימה הבלעדית שלך:

1. **הצלבה מלאה מול חומר המקור של קורס 20594 (מערכות הפעלה — האוניברסיטה הפתוחה)**:  
   - הורד מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj` את `w8_07_dialogues_ch01_to_ch05.bundle.json`, `w8_08_dialogues_ch06_to_ch10.bundle.json`, ו-`w8_09_master_questions_and_36_exams.bundle.json`.  
   - הצלב אותם מול חומר המקור בתיקיית הסיכום (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`: `full_summary.html` ו-`chapter_1.html` עד `chapter_10.html`).  
2. **ביקורת דיוק מדעית-אקדמית (Zero Errors Policy)**:  
   - בדוק כל הגדרה, אלגוריתם, נוסחה, חישוב (כגון גודל טבלת דפים, חישובי זמן גישה אפקטיבי EAT, אלגוריתם הבנקאי, מספרי אוגרים, סיביות R/M ב-WSClock, מבנה Inode, RAID 5 XOR, MESI, EPT, xv6 `fork`/`swtch`, CFS `vruntime`), ומסיחים בשאלות.  
   - אתר כל אי-דיוק, פשטנות יתר שמטעה במבחן, תשובה שגויה במפתח השאלות, או מושג חסר מפרקים 1–10 (61 תתי-פרקים).  
3. **בניית חבילת תיקוני תוכן והשלמות מובנית (`w9_02_academic_accuracy_patches.bundle.json`)**:  
   - הפק JSON של תיקוני תוכן מדויקים לפי `subchapterId` / `topicId` / `qId` (מבלי לשכתב את סגנון הדיבור — זה תחום סוכן 03\!). כל רשומת פאץ' תציין: מה היה שגוי/חסר, מה הנוסח האקדמי המדויק, ואיזו דוגמה/נוסחה או תת-נושא חסר יש להוסיף.  
   - ענה במפורט בדוח `w9_02_curriculum_gap_and_accuracy_report.md`: האם החומר תואם ב-100% לסילבוס המדויק? מה צריך לשנות? אילו נושאים דורשים העמקה נוספת ברמת ממ"ן ומבחן?  
4. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - צור עבור כל אחד מ-10 הפרקים **"כרטיס מלכודות בוחן של האו"פ"** (3–5 טעויות קלאסיות שסטודנטים נופלים בהן במבחן \+ איך מזהים אותן בשנייה), וכן מפת קישורים צולבים (Cross-Chapter Concept Graph) שמחברת נושאים בין פרקים.

---

### סוכן 03: אמן הנוסחים, הדיבורים, ההברה והזרימה העברית (Dialogue, Copywriting & Pronunciation Polisher)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.DialogueFlowAndPronunciation`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1ASUg1haab_kewcWPbL66PgJcsrv8GQ1o` (`03_Agent03_Dialogue_Copywriting_Pronunciation_And_Flow`)  
- **קובצי פלט מחייבים**: `w9_03_polished_dialogues_and_pronunciation_lexicon.bundle.json`, `w9_03_speech_flow_formatter.module.js`, `w9_03_handoff_manifest.json`

#### המשימה הבלעדית שלך:

1. **ביקורת וליטוש מלא של כל הדיאלוגים (פרקים 1–10)**:  
   - הורד את `w8_07_dialogues_ch01_to_ch05.bundle.json` ואת `w8_08_dialogues_ch06_to_ch10.bundle.json` מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`.  
   - שדרג את כל הנוסחים והדיבורים כך שיהיו **טבעיים, זורמים, חיים, קצרים וקליטים — בלי שום ניסוח רובוטי, טכני יבש או חזרתי**.  
   - ודא קול מובחן, אנושי ואותנטי לכל אחת מ-5 הדמויות:  
     - **אביטל**: ברורה, חמה, סוחפת, פותחת מושגים בצורה מסודרת ונעימה.  
     - **יאיר**: חד, פרקטי, מגיב טבעית לדברי אביטל, מחבר לדוגמאות מהשטח ולמבחן (עברית טבעית נקייה, ללא סלנג מאולץ וללא "תכלס").  
     - **מעיין**: סקרנית, נלהבת, שובבה ובהירה — מתארת מה רואים בסימולציה ובסרטון בצורה אינטואיטיבית וכיפית.  
     - **דינו**: קליל, מעודד, שנון וקצבי בשאלות החימום.  
     - **פרופ' יוסי**: רהוט, סמכותי, מדויק ואלגנטי בשאלות העומק והמבחן.  
2. **דיוק הברה, פיסוק וקריינות עברית (Pronunciation & Prosody Layer)**:  
   - הוסף מילון הגייה וניקוד-עזר פנימי (`pronunciationLexicon` — לשימוש מנוע הדיבור של סוכן 05 ומנוע הסרטונים של סוכן 07\!) עבור מילים עבריות דו-משמעיות ומונחי מדמ"ח (כגון: *תהליכון*, *פסיקה*, *מחיצה*, *דפדוף*, *קיפאון*, *סמפור*, *אוגר*, `MMU`, `TLB`, `Inode`, `xv6`, `POSIX`, `RAID`, `MESI`, `CFS`) כך שהקריינות תישמע מדויקת בהברה ולא תטעה במילים.  
   - פרק משפטים ארוכים ומסורבלים למשפטי דיבור קצרים וקצביים עם סימני פיסוק טבעיים (`—`, `,`, `!`, `?`) המייצרים עצירות נשימה מדויקות בקריינות ובטקסט המוזרם.  
   - ודא 0 מופעים של "חוטי ליבה" (100% **תהליכונים**), 0 הערות מטא, ו-100% בידוד `<span dir="ltr" style="unicode-bidi: isolate;">`.  
3. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - הוסף מנוע `w9_03_speech_flow_formatter.module.js` שמכין אוטומטית גרסת תצוגה נקייה (לעין) \+ גרסת הקראה מכוילת-הברה (`ttsText` עם עצירות נשימה והגייה נכונה של ראשי תיבות באנגלית ובעברית) לכל בועית דיבור באפליקציה\!

---

### סוכן 04: אולפן הדמויות, בועיות הדיבור המותאמות ו-91 דמויות הכפתורים התוכניות (Characters, Bubbles & 91 Unit-Specific Buttons)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.CastBubblesAndUnitButtons`  
- **תיקיית יעד בלעדית (`parent_id`)**: `12AqNj3gX-_RfBM5dj1W5AjMI-B6HTAf4` (`04_Agent04_Characters_SpeechBubbles_And_91_Unit_Buttons`)  
- **קובצי פלט מחייבים**: `w9_04_cast_expansion_and_91_unit_buttons_atlas.bundle.json`, `w9_04_character_bubbles_and_button_animator.module.js`, `w9_04_handoff_manifest.json`

#### המשימה הבלעדית שלך:

1. **שדרוג מאגר הדמויות והאנימציות (על בסיס 369 הפוזות מגל 8.2)**:  
   - הורד מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj` את `w8_03_nanobanana_cast_150_poses_atlas.bundle.json` ואת `w8_03_character_director_engine.module.js`.  
   - הרחב את המאגר עם עוד סגנונות, פוזות פעולה דינמיות, אנימציות קפיצה, ניתור, נפנוף, חשיבה וחגיגה (Spring Physics / WAAPI Damped Harmonic Oscillator) \+ דמויות משנה נושאיות (כגון רובוט הקרנל, שומר הזיכרון, ובקר ה-CPU) חתוכות נקי ל-RGBA WebP שקוף.  
2. **בועיות דיבור מעוצבות ומותאמות אישית לכל דמות וסגנון דיבור**:  
   - עצב ובנה מערכת בועיות דיבור ייחודיות לכל דמות ולכל מצב רגשי/סגנון דיבור (לא עוד אותה בועית גנרית לכולם\!):  
     - **אביטל**: בועית חמה ומעוגלת עם פס צד כחול-תכלת נעים וזנב דיבור מכוון אל הדמות.  
     - **יאיר**: בועית חדה ומודרנית בסגנון טכנולוגי-נקי עם תגית דגש מיוחדת לקוד ולטיפים למבחן.  
     - **מעיין**: בועית שובבה, קלילה ושמחה עם פינות קפיציות, אייקוני ניצוץ/נורה ואנימציית כניסה קופצנית.  
     - **דינו**: בועית חידון אנרגטית וצבעונית.  
     - **פרופ' יוסי**: בועית אקדמית יוקרתית ומסוגננת לניסוחים פורמליים ושאלות בחינה.  
   - בנוסף, התאם את צורת הבועית לסגנון ההודעה (דיבור רגיל, התלהבות, מחשבה/רמז, אזהרת מלכודת מבחן, סיכום).  
3. **משימת הדגל שלך — 91 דמויות כפתור ייעודיות ומותאמות ב-100% לתוכן כל יחידה (`1.1` עד `10.F`)**:  
   - **דרישת ליבה של המשתמש**: אסור שיהיו סתם דמויות עומדות וגנריות על עיגולי הכפתורים בשביל\!  
   - עבור **כל אחד מ-91 עיגולי הכפתורים בשביל המצבים** (61 תתי-פרקים \+ 20 תחנות תרגול/בחינה \+ 10 משחקי סיום פרק), צור ושייך **דמות פעילה שמבצעת פעולה מהותית הקשורה ישירות לתוכן אותה יחידה**\!  
     - דוגמאות: ביחידת `1.1` (מהי מערכת הפעלה) — אביטל מרכיבה שכבות מעל לוח אם; ביחידת `2.1` (תהליכים ותהליכונים) — יאיר מנהל מסלולי ריצה של תהליכונים עם שעון עצר; ביחידת `3.2` (דפדוף ו-TLB) — מעיין שולפת דפים ממגדל זיכרון עם זכוכית מגדלת; ביחידת `6.2` (אלגוריתם הבנקאי) — פרופ' יוסי בוחן כספת משאבים בטוחה; ביחידת `10.5` (Docker) — יאיר מעמיס מכולות מבודדות, וכן הלאה לכל 91 העיגולים\!  
   - ודא שכל דמות כפתור מגיבה ב-Hover / Tap / Active State עם מיקרו-אנימציה חיה (קפיצה קטנה, ניצוץ או תנועת פעולה).  
4. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - הוסף מנגנון "אוסף דמויות ומדבקות" (Character Unlock & Showcase) וכן תנועות מעבר חלקות של הדמויות כשהן "קופצות" מהכפתור בשביל אל תוך המסך בלחיצה.

---

### סוכן 05: אולפן הקולות והסאונד פי 10 — קולות גברים ונשים טבעיים, ווליום מאוזן ו-SFX ברמת אולפן (10x Audio & Voices Studio)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.StudioAudioAndVoices10x`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1h2Ed9Bce6wX968RnFcJzWveIEwJTUQob` (`05_Agent05_10x_Audio_Male_Female_Voices_And_SFX_Studio`)  
- **קובצי פלט מחייבים**: `w9_05_studio_audio_male_female_voices_10x.module.js`, `w9_05_voice_profiles_and_sfx_bank.bundle.json`, `w9_05_handoff_manifest.json`

#### המשימה הבלעדית שלך:

1. **החלפה מלאה של הסאונד הרובוטי והאקראי מגל 8 במנוע אודיו ודיבוב איכותי פי 10**:  
   - הורד מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj` את `w8_12_adaptive_audio_music_and_5voices.module.js` ואת `w8_12_audio_presets_and_sfx.bundle.json` לצורך אבחון למה הצלילים נשמעו רובוטיים, אקראיים או צורמים.  
   - בטל לחלוטין גלי שיניים/מרובעים צורמים, תדרים אקראיים לא הרמוניים וקפיצות ווליום.  
2. **התאמת קולות גברים ונשים טבעיים וזורמים לכל דמות**:  
   - בנה **מנהל קולות חכם (Smart Hebrew Voice Cast Resolver)** המבוסס על `speechSynthesis` (עברית `he-IL`) עם בחירה אוטומטית מדויקת של **קולות נשים מול קולות גברים** הזמינים במערכת (Windows/Android/Chrome/Edge/Safari, כולל זיהוי קולות איכותיים כמו Google Hebrew, Carmit, Asaf, Hila, Avri, או בחירת מגדר מיטבית עם כיול `pitch`, `rate` ו-`volume` עדין וטבעי — בלי עיוותים רובוטיים\!):  
     - **אביטל (קול אישה)**: חם, ברור, שוטף, קצב טבעי נעים (`rate: 1.0`, `pitch: 1.05`).  
     - **מעיין (קול אישה/נערה צעירה)**: בהיר, חיוני וסקרן (`rate: 1.04`, `pitch: 1.18`, בלי להיות צווחני\!).  
     - **יאיר (קול גבר)**: רגוע, צעיר, חד וזורם (`rate: 1.02`, `pitch: 0.94`).  
     - **דינו (קול גבר קליל)**: עליז, קצבי וחביב (`rate: 1.06`, `pitch: 1.04`).  
     - **פרופ' יוסי (קול גבר בוגר)**: עמוק, סמכותי, שקול וברור (`rate: 0.94`, `pitch: 0.85`).  
   - חבר אוטומטית את מילון ההגייה של סוכן 03 (`pronunciationLexicon`) ואת מהירות הדיבור ממרכז ההגדרות של סוכן 06\!  
   - הוסף שכבת **Fallback הרמונית נעימה** למקרים שבהם אין מנוע TTS עברי במכשיר: צלילי Marimba/Kalimba/Piano קצרים ועדינים (לא ביפים רובוטיים\!) שמסמנים תחילת דיבור של כל דמות בחתימה מוזיקלית נעימה לאוזן.  
3. **שדרוג פי 10 לווליום, Audio Ducking ואפקטי SFX**:  
   - בנה **Master Bus עם DynamicsCompressor \+ Limiter \+ Auto-Ducking**: ברגע שדמות מתחילה לדבר, מוזיקת הרקע יורדת אוטומטית ובחלקות ל-20% ועולה בחזרה בסיום הדיבור — 0 צרחות, 0 קליפינג, 0 הפרעה לדיבור.  
   - עצב מחדש את כל אפקטי ה-SFX (לחיצת כפתור 3D מעץ/זכוכית רכה, פופ בועית נעים, תשובה נכונה אקורד מז'ורי חם, תשובה שגויה צליל עץ עדין ולא מעניש, עליית שלב, פתיחת פרק, סיום סימולציה) — כולם הרמוניים, קצרים, מודרניים וכיפיים ברמת Duolingo.  
4. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - הוסף **Voice Preview & Calibration Strip** (יכולת לשמוע דוגמת קול של כל דמות ולבחור ידנית קול חלופי מהמכשיר אם רוצים), וכן פרופיל **"מצב אוזניות / מצב רמקול טלפון"** שמתאים EQ אוטומטית.

---

### סוכן 06: אדריכל מרכז ההגדרות, מצבי הדיבור, הקריאה, התזוזה והשליטה (Settings, Modes & UX Controls Hub)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.SettingsAndModesHub`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1R81jg17Ct_d56SP_-nPs31dB33Jfr5y7` (`06_Agent06_Settings_Modes_Speech_Reading_Motion_Hub`)  
- **קובצי פלט מחייבים**: `w9_06_settings_modes_and_preferences_hub.module.js`, `w9_06_settings_schema_and_presets.json`, `w9_06_handoff_manifest.json`

#### המשימה הבלעדית שלך:

1. **תכנון ובניית מרכז הגדרות ומצבים מקיף, יפה ונגיש מכל מסך באפליקציה**:  
   - בנה חלונית/מגירת הגדרות אלגנטית בסמארטפון ובדסקטופ, הנגישה בכפתור קבוע בסרגל העליון וב-Quick Dock, עם שמירה מיידית ב-IndexedDB / LocalStorage (עם Safe Fallback) ושידור אירוע `settings:changed` בזמן אמת לכל המודולים.  
2. **כל קטגוריות המצבים וההגדרות המחייבות**:  
   - **מצבי דיבור וקריינות (Speech & Voice Modes)**:  
     - הפעלה/כיבוי הקראה אוטומטית, קצב דיבור מדויק (`0.7x` איטי וברור / `0.85x` נינוח / `1.0x` רגיל / `1.15x` זריז / `1.3x` מהיר), השהיה טבעית בין דמויות (ms), והפעלת הקראה בסרטונים קצרים.  
   - **מצבי קריאה והזרמת טקסט (Reading & Text Streaming Modes)**:  
     - קצב הופעת הטקסט בבועית (איטי / טבעי / מהיר / מיידי), גודל גופן (`S / M / L / XL`), ריווח שורות, מצב "מיקוד קריאה" (מעמעם אלמנטים מסיחים), ומצב "סיכום מהיר לפני מבחן".  
   - **מצבי תזוזה ואנימציה (Motion & Animation Modes)**:  
     - רמת אנימציות (`מלאה ועשירה` / `מאוזנת` / `מופחתת — Reduced Motion`), אנימציות קפיצת דמויות, חלקיקי רקע ו-Parallax, ורטט/Haptics במובייל.  
   - **מיקסר שמע מלא (Audio Mixer)**:  
     - שליטה נפרדת ב-4 סליידרים \+ השתקה מהירה: עוצמה ראשית, קולות דמויות, מוזיקת רקע, ואפקטי SFX.  
   - **תצוגה ונגישות (Visual & Study Modes)**:  
     - מצב יום / מצב לילה / ניגודיות גבוהה (תוך שמירה על `#ffffff` בסימולציות ובסרטונים), מצב "לימוד שקט (ללא שמע עם כתוביות מודגשות)", ומצב "לימוד אוטובוס/נייד ביד אחת".  
3. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - הוסף **פרופילי קיצור בלחיצה אחת (Smart Presets)**: "לימוד עמוק ונינוח", "מרתון חזרה מהיר לפני מבחן", "מצב שקט לספרייה/רכבת", ו"חוויית ארקייד מלאה" — שכל אחד מהם מכוון את כל ההגדרות בבת אחת, בתוספת כפתור "איפוס לברירת מחדל".

---

### סוכן 07: מפעל מאות סרטוני האנימציה הקצרים והזורמים לכל יחידה (Hundreds of Smooth Unit Micro-Videos Factory)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.MicroVideosFactoryV9`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1f3B5bgJ9MchvI9DnGhqyzSCUEv3TCpVv` (`07_Agent07_Hundreds_Of_Short_Animated_MicroVideos_Factory`)  
- **קובצי פלט מחייבים**: `w9_07_microvideos_engine_v9.module.js`, `w9_07_hundreds_unit_microvideos.bundle.json`, `w9_07_handoff_manifest.json`

#### המשימה הבלעדית שלך:

1. **שדרוג מהפכני מ-60 סרטונים למאות (200–300+) סרטוני אנימציה קצרים, קלילים, זורמים ומושקעים בכל יחידה ויחידה**:  
   - הורד מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj` את `w8_05_animated_video_clips_engine.module.js` ואת `w8_05_40_animated_clips_library.bundle.json`.  
   - **יעד כמותי ואיכותי**: בנה ספרייה עשירה של **לפחות 200+ סרטוני אנימציה קצרים (Micro-Videos בני 6 עד 18 שניות כל אחד)** המכסים **כל יחידה וכל נושא ב-61 תתי-הפרקים של קורס 20594** (3–4 סרטונים קצרים לכל תת-פרק: סרטון פתיחה/אינטואיציה, סרטון מנגנון חי, סרטון דוגמה/מלכודת מבחן, \+ 10 סרטוני מעבר קולנועיים בין פרקים)\!  
2. **איכות אנימציה זורמת \+ תיקון קצב הדיבור ("לא מהיר מדי — בקצב טוב שמציג היטב את התוכן")**:  
   - כל סרטון רץ חלק ב-60FPS על משטח לבן נקי (`#ffffff`) עם אנימציית Keyframes מתקדמת (Easing קפיצי, חלקיקי מידע, חיצים זורמים, הדגשות צבעוניות, ותנועת מצלמה עדינה Zoom/Pan).  
   - **שילוב הדמויות האמיתיות שלנו בתוך הסרטונים**: אביטל, יאיר, מעיין, דינו ופרופ' יוסי (מתוך אטלס Nano-Banana של סוכנים 03/04\!) מופיעים בתוך הסרטון, מצביעים על אלמנטים ומחליפים הבעות בסנכרון לשלבי הסרטון.  
   - **תיקון קריטי של קצב הדיבור והכתוביות בסרטון**:  
     - המשתמש העיר שבחלק מהמקומות הדיבור/הטקסט בסרטונים היה מהיר מדי\!  
     - בנה **מנגנון תזמון אדפטיבי לפי אורך משפט (`Math.max(2400ms, wordCount * 420ms)`)** \+ סנכרון מלא עם מנוע הקולות של סוכן 05 ועם מהירות הדיבור שנקבעה בסוכן 06 — כך ששום שקף או משפט בסרטון לא בורח לפני שסיימו לקרוא ולשמוע אותו\!  
     - הוסף כפתורי שליטה נוחים בכל סרטון: Play/Pause, הילוך איטי `0.75x`, רגיל `1.0x`, דילוג שלב קדימה/אחורה, ו-Replay.  
3. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - בנה **תיאטרון "Reels / TikTok אקדמי" לחזרה מהירה**: מסך אופציונלי שבו הסטודנט יכול לגלול אנכית בין עשרות סרטוני 10-שניות מרוכזים לפי פרק לפני מבחן, עם סימון "הבנתי" או "שמור לחזרה".

---

### סוכן 08: אדריכל השביל התלת-ממדי, עולמות Parallax, מעברים וליטוש הסימולציות (3D Path, Worlds & Visual Polish 10x)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.PathWorldsAndSimPolish`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1X1PwbWEiTVoiQqNu4ZZxg93REJTuiHyB` (`08_Agent08_3D_Winding_Path_Worlds_Parallax_And_Sim_Polish`)  
- **קובצי פלט מחייבים**: `w9_08_3d_path_worlds_and_sim_polish.module.js`, `w9_08_visual_upgrade_manifest.json`, `w9_08_handoff_manifest.json`

#### המשימה הבלעדית שלך (שדרוג ארכיטקטוני פי 10 — חזות ואינטראקציה):

1. **שדרוג השביל המתפתל התלת-ממדי ועולמות הרקע**:  
   - הורד מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj` את `w8_01_core_shell_map_and_transitions.module.js`, `w8_04_dynamic_world_backdrop_engine.module.js` ו-`w8_06_61_nextgen_interactive_sims.module.js`.  
   - הפוך את שביל המצבים (מלמטה-למעלה: `1.1` עד `10.F`) למסע תלת-ממדי מפואר ברמת משחק דגל: מסלול אבן/סיליקון מואר עם עומק צל, גשרי מעבר קולנועיים בין 10 העולמות, עומק Parallax רב-שכבתי חלק ב-60FPS, ותמיכה מלאה בשכבת **91 דמויות הכפתורים** של סוכן 04 (Slot מוגדר בכל עיגול כך שהדמות יושבת מושלם על הכפתור\!).  
2. **ליטוש חזותי ואינטראקטיבי ל-61 הסימולציות ול-10 המשחקים**:  
   - ודא שכל 61 הסימולציות נפתחות על משטח לבן `#ffffff` חד, קריא ומותאם למגע אצבע אחת במובייל, עם כפתורי "צעד הבא / איפוס / הדגם לי" אחידים ומלוטשים, בלי חפיפות טקסט ובלי גלילה אופקית.  
   - שפר את מעברי המסכים (Shared-Element Zoom מהעיגול בשביל אל תוך היחידה וחזרה, וחגיגת קונפטי/כוכבים עדינה בסיום יחידה).  
3. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - הוסף **"מצפן ניווט מהיר (Chapter Elevator)"** צדדי חכם במפה שמראה באיזו קומה הסטודנט נמצא ומאפשר קפיצה חלקה לכל פרק בנגיעה אחת, וכן תגיות ויזואליות של רמת שליטה (כתר זהב / כסף / בתהליך) על כל כפתור.

---

### סוכן 09: אדריכל תוכנית הלימודים החכמה, FSRS-5 ומאמן 36 הבחינות (Smart Curriculum & Exam Mastery Coach)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.SmartCurriculumAndExamCoach`  
- **תיקיית יעד בלעדית (`parent_id`)**: `17YqvfXBU2lXM_ax7dpmFUoLwABhghcrJ` (`09_Agent09_Smart_Curriculum_FSRS_Exam_Coach_And_Retention`)  
- **קובצי פלט מחייבים**: `w9_09_smart_curriculum_exam_coach.module.js`, `w9_09_study_plans_and_mastery_rules.bundle.json`, `w9_09_handoff_manifest.json`

#### המשימה הבלעדית שלך (שדרוג ארכיטקטוני פי 10 — תוכנית לימודים והישגים):

1. **תוכנית לימודים אישית ומסתגלת לסמסטר ולתקופת מבחנים**:  
   - הורד מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj` את `w8_09_master_questions_and_36_exams.bundle.json` ואת `w8_13_databases_local_and_competitive_sync.module.js`.  
   - בנה מנוע **תוכנית לימודים דינמית (Adaptive Study Planner)** שבו הסטודנט בוחר יעד (למשל: "למידה שוטפת בסמסטר — 20 דקות ביום", "ספרינט 14 יום למבחן 20594", או "חיזוק פרקים חלשים בלבד") ומקבל **משימה יומית ממוקדת** המשלבת: תת-פרק חדש \+ 2 סרטוני חזרה קצרים \+ 5 שאלות חיזוק מפרקים קודמים.  
2. **מנוע שימור זיכרון חכם ורדאר מוכנות למבחן (Exam Readiness Radar)**:  
   - שדרג את אלגוריתם FSRS-5 (בשקיפות מלאה, בלי להציג ז'רגון טכני למשתמש\!) כך שיזהה נושאים שנשכחים ויזריק שאלות חזרה חכמות בעיתוי המדויק.  
   - בנה **סימולטור מבחן אמיתי של האו"פ** מתוך 36 מועדי הבחינות: מצב תרגול (משוב מיידי) מול מצב בחינה (טיימר, ניקוד מדויק, דוח חולשות לפי פרק בסיום, וכפתור "תקן את הטעויות שלי עכשיו").  
   - הרחב את תבנית תוכנית הלימודים כך שתתמוך בצורה חלקה גם ב-6 הקורסים המשלימים (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) שבבורר הקורסים.  
3. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - הוסף **"מפת חום אקדמית של 10 הפרקים"** (ירוק \= שליטה מלאה, צהוב \= דורש חזרה, אדום \= סיכון במבחן) עם חיזוי ציון מוכנות וציון יעד מותאם אישית, וחיבור מלא למערכת הליגה וההישגים.

---

### סוכן 10: אינטגרטור העל המסונכרן, מבקר האיכות הסופי ובונה הגרסה המוכנה (Master Sync Integrator & Android Release)

- **מרחב שמות מחייב**: `window.OpenU.Wave9.MasterSyncIntegrator`  
- **תיקיית יעד בלעדית (`parent_id`)**: `1eR5eSpzJw4rSPBHdHlw4aB7DilWDlPR3` (`10_Agent10_Master_Sync_Integrator_QA_And_Android_Release`)  
- **קובצי פלט מחייבים**: `build_flagship_v9.py`, `OpenU_Quest_v9_Flagship_Master_App.html`, `OpenU_Quest_v9_Android_Studio_Project.zip`, `WAVE9_FINAL_QA_REPORT.json`, `README_v9_RELEASE_NOTES.md`

#### המשימה הבלעדית שלך (מופעל לאחר שסוכנים 01–09 העלו את תוצריהם לתיקיות גל 9):

1. **איסוף מאומת מכל 9 תתי-התיקיות של גל 9 (אפס ניחושים ואפס קבצים ישנים\!)**:  
   - סרוק והורד את כל התוצרים וכל קבצי ה-`w9_0X_handoff_manifest.json` מ-9 תתי-התיקיות תחת `07_OpenU_Quest_v9_Master_Architect_Outputs_Hub` (`1CJlCVlhmIRxhm3hTNMpVefK17Zv1Acrv`):  
     - Agent 01: `1flzFFjk5IINmgrUEtviNPXoxtLNJfM-w`  
     - Agent 02: `1U9sBIjWQdk1TJrB5f4HOnnvfU90No9zx`  
     - Agent 03: `1ASUg1haab_kewcWPbL66PgJcsrv8GQ1o`  
     - Agent 04: `12AqNj3gX-_RfBM5dj1W5AjMI-B6HTAf4`  
     - Agent 05: `1h2Ed9Bce6wX968RnFcJzWveIEwJTUQob`  
     - Agent 06: `1R81jg17Ct_d56SP_-nPs31dB33Jfr5y7`  
     - Agent 07: `1f3B5bgJ9MchvI9DnGhqyzSCUEv3TCpVv`  
     - Agent 08: `1X1PwbWEiTVoiQqNu4ZZxg93REJTuiHyB`  
     - Agent 09: `17YqvfXBU2lXM_ax7dpmFUoLwABhghcrJ`  
   - הורד גם את תשתית הבסיס מ-`05_OpenU_Quest_v8_Unified_Source_And_Assets_Hub` (`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`) ואת תבנית אנדרואיד `OpenU_Quest_v8_Android_Studio_Project.zip` (`1lU4PTtMNUbLe5TTzlvW5hN0LKTA8Bj3Q`).  
2. **סנכרון הרמטי ובניית אפליקציית הדגל `v9` (`build_flagship_v9.py`)**:  
   - החל את הפאצ'ים בסדר הדטרמיניסטי המדויק למניעת כל התנגשות:  
     1. תשתית גל 8.2 כבסיס  
     2. תיקוני באגים ו-MCQ של **סוכן 01**  
     3. תיקוני דיוק אקדמי של **סוכן 02**  
     4. ליטוש נוסחים ומילון הגייה של **סוכן 03**  
     5. הרחבת דמויות, בועיות ו-91 דמויות כפתור של **סוכן 04**  
     6. מנוע קולות גברים/נשים וסאונד פי 10 של **סוכן 05**  
     7. מרכז הגדרות ומצבים של **סוכן 06**  
     8. מפעל מאות הסרטונים הקצרים של **סוכן 07**  
     9. שדרוג השביל התלת-ממדי והסימולציות של **סוכן 08**  
     10. תוכנית הלימודים החכמה ומאמן 36 הבחינות של **סוכן 09**  
   - פתור כל הערה ב-`crossAgentNotes` מתוך המניפסטים של סוכנים 01–09.  
   - ארז הכל לקובץ אחד עצמאי ב-100% אופליין (`OpenU_Quest_v9_Flagship_Master_App.html` עם דחיסת Gzip+Base64 חכמה) \+ חבילת `OpenU_Quest_v9_Android_Studio_Project.zip` מוכנה להרצה מיידית.  
2. **בקרת איכות קצה-לקצה ב-Headless Chromium (Zero-Tolerance Gate)**:  
   - בדוק תחביר JS ב-`node --check` לכל סקריפט (0 שגיאות).  
   - הרץ בדיקות לחיצה ורינדור אמיתיות על 4 רזולוציות (`360x800`, `390x844`, `412x915`, `768x1024`):  
     - 100% שאלות אמריקאיות מוצגות, קריאות ולחיצות.  
     - כל 91 כפתורי השביל מציגים את הדמות הייעודית שלהם.  
     - כל 5 הדמויות מציגות בועית מותאמת \+ קול גבר/אישה מתאים \+ מרכז הגדרות עובד.  
     - סרטונים קצרים רצים חלק בקצב דיבור מכויל (לא מהיר מדי).  
     - 0 שגיאות קונסול, 0 הערות מטא, 0 מופעים של "חוטי ליבה", 0 תלויות CDN חיצוניות.  
2. **פרוטוקול "מעבר למצופה" (Go Beyond)**:  
   - הפק `README_v9_RELEASE_NOTES.md` מסודר עם טבלת השוואה מלאה (v8.2 מול v9.0) של כל 10 הסוכנים, הוראות בדיקה מהירה בטלפון ובמחשב, והצג את `OpenU_Quest_v9_Flagship_Master_App.html` להרצה מיידית\!

---

## הוראות סיום מחייבות לכל סוכן (01 עד 10\)

1. בתחילת העבודה טען את כלי Google Drive (`drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`).  
2. בצע לפחות 3–5 סבבי בדיקה ושיפור לפני העלאה סופית (QA טכני, UI/UX מובייל, דיוק אקדמי, ושלב התוספות היזומות מעבר לדרישה).  
3. העלה את כל הקבצים שלך **אך ורק** לתת-התיקייה המוקצית לך בטבלת חלק ב' (קבצי `.html` אך ורק עם `mime_type="application/octet-stream"`), וודא באמצעות `drive:search_files` שכל הקבצים (כולל `w9_0X_handoff_manifest.json`) עלו בהצלחה.