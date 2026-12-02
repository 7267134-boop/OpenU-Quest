# אוגדן הארכיטקט הכללי — גל 11: גל השלמות הסופי (OpenU Quest v11 Grand Finale — 10 Agents Master Specification)

## מסמך-על אחיד להדבקה עבור 10 סוכנים מקביליים — אפס חפיפה, אפליקציה רזה ללא מודלים מקומיים, מוכנות מלאה ל-Cloudflare Pages ול-Google Play

> **הוראת הפעלה למשתמש (Single-Paste Routing):** הדבק מסמך זה בשלמותו בכל אחד מ-10 הצ'אטים, והוסף בסופו משפט אחד בלבד: **`אתה סוכן X בגל 11. תבצע את המשימה של סוכן X.`** (עבור X בין 1 ל-10). **שים לב:** כל 10 הסוכנים פועלים במקביל ללא תלות הדדית. את **מלאכת האיחוד הסופית של כל 10 התוצרים לאפליקציית ההשקה `v11.0`** יבצע הארכיטקט הכללי בצ'אט הראשי לאחר שכל 10 קבצי `w11_XX_handoff_manifest.json` יועלו לתיקיות גל 11 בדרייב\!

---

## חלק א': חוקת-העל של גל 11 (`window.OpenU.Wave11Contract`)

### 1\. עקרונות מחייבים לכל 10 הסוכנים

1. **איפוס הקשר וביצוע רציף מקצה לקצה**: התעלם מכל משימה קודמת בצ'אט. אל תשאל שאלות הבהרה ואל תעצור לאישורי ביניים. בצע מחקר, בנייה, 3–5 סבבי שיפור ו-QA (כולל שלב **"מעבר למצופה — Go Beyond"** שבו אתה מוסיף שדרוגים יזומים נקיים בתחומך), והעלה את כל קבצי הפלט לתיקיית היעד הבלעדית שלך בדרייב.  
2. **מדיניות אפליקציה רזה (Strict Lean Policy — אפס מודלים מקומיים\!)**:  
   - **אין שום הורדת מודלי AI מקומיים למכשיר** (ללא Gemma 4 / משקולות של 500MB+).  
   - חבילת הפתיחה של האפליקציה נשארת מתחת ל-**500KB**, וכל קורס נוסף או פרק כבד נטען אך ורק כ-**On-Demand Pack** (טעינה עצלה \+ שמירה מקומית ב-Service Worker / IndexedDB).  
   - אפס קובצי מדיה בודדים מעל **10MB** (הרחק מתקרת 25 MiB של Cloudflare Pages).  
3. **הפרדת קריאה וכתיבה מוחלטת (Zero-Collision Isolation)**:  
   - **בסיס הקריאה המאוחד (Read-Only Baseline)**: `OpenU_Quest_v10_Unified_Production_Repo.zip` (`1Q-ajd2WzWbOUA-ZBwDbOY_vSgvziTy6m`, תחת `1q4GwFZka6IwWgOwMtG_cFpWXWlV2pvyt`) \+ תיקיית גל 8.2 (`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`) \+ חומר הקורס המקורי (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`). **אין לערוך או למחוק קבצים בתיקיות הבסיס.**  
   - **כתיבה בלעדית**: כל סוכן מעלה קבצים **אך ורק** לתת-התיקייה שלו תחת `09_OpenU_Quest_v11_Grand_Finale_10_Agents_Hub` (`12NMCrRZCGSLcwbcr13L0wSAVYnTD7rJQ`), עם קידומת קבצים `w11_01_*` עד `w11_10_*`.  
4. **כללי איכות ואבטחה בלתי מתפשרים**:  
   - **0 הערות מטא על המסך** (לעולם לא להציג למשתמש ביטויים כמו "בגובה העיניים", `#ffffff`, `-36px`, "היסט אגודל", "60FPS", "FSRS", "Hot-Retry", "תכלס").  
   - **מינוח עברי תקני**: 100% **תהליכונים** (0 מופעים של "חוטי ליבה").  
   - **משטח לבן לסימולציות**: CSS בלבד (`background-color: #ffffff !important; color: #0f172a !important;`), גם במצב לילה.  
   - **בידוד BiDi**: כל מונח אנגלי, קוד, פקודה או נוסחה עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
   - **אבטחה ותאימות 1 בדצמבר 2026**: 0 `eval()`, 0 `new Function()`, 0 מפתחות API בצד לקוח, 0 אזכורים ל-`gemini-2.5-*` (Interactions API / `gemini-3.8-flash` / `gemini-decision-1` בלבד).  
   - **כלל העלאת HTML לדרייב**: קובצי `.html` מועלים אך ורק עם `mime_type="application/octet-stream"` ו-`base64_content="file:///..."`.

### 2\. חוזה המניפסט וה-API האחיד (לטובת האיחוד הסופי של הארכיטקט)

כל מודול JS נרשם תחת `window.OpenU.Wave11.<ModuleName>` ומייצא: `version: "11.0.0"`, `agentId`, `init(appContext)`, `mount(containerEl, params)`, `cleanup()`, `getHealthStatus()`. כל סוכן חותם את עבודתו בהעלאת `w11_XX_handoff_manifest.json` במבנה:

```json
{
  "wave": "11.0.0",
  "agentId": "w11_XX",
  "namespace": "window.OpenU.Wave11.<ModuleName>",
  "status": "READY_FOR_FINAL_INTEGRATION",
  "producedFiles": [
    { "filename": "...", "role": "module|pack|test|config|doc|demo", "targetRepoPath": "..." }
  ],
  "leanBudgetBytes": { "initialLoadAddedBytes": 0, "lazyPackBytes": 0 },
  "goBeyondUpgrades": ["..."],
  "qaChecksPassed": { "passed": 0, "failed": 0, "notes": "..." },
  "integrationNotesForArchitect": []
}
```

---

## חלק ב': מפת Google Drive של גל 11 (11 תיקיות מבודדות מוכנות כבר עכשיו\!)

- **תיקיית האב של גל 11**: `09_OpenU_Quest_v11_Grand_Finale_10_Agents_Hub` — ID: `12NMCrRZCGSLcwbcr13L0wSAVYnTD7rJQ`  
- **תיקיית מפרט העל והחוזים**: `00_Wave11_Master_Spec_And_Shared_Contracts` — ID: `13nQS4SAXpr9yzB6ZQdFE05mstwJD6erM`  
- **ריפוזיטורי הבסיס המאוחד מגל 10 (לקריאה בלבד)**: `OpenU_Quest_v10_Unified_Production_Repo.zip` — ID: `1Q-ajd2WzWbOUA-ZBwDbOY_vSgvziTy6m`

| סוכן | תפקיד בלעדי בגל 11 (אפס חפיפה) | תת-תיקיית יעד בלעדית בדרייב | מזהה תיקייה (`parent_id`) | קובצי הפלט המחייבים |
| :---: | :---- | :---- | :---- | :---- |
| **סוכן 01** | חיווט UI מלא ב-Vite (`src/main.js`) ואיחוד כל מסכי v10 לשלד רזה `<500KB` | `01_Agent01_Full_Vite_UI_Wiring_And_Main_Orchestrator` | `1ZNP69wTnQNeqYMDSR0PP84vZuZhO1iD2` | `w11_01_main_orchestrator.js`, `w11_01_app_shell_index.html`, `w11_01_bundle_budget_report.json`, `w11_01_handoff_manifest.json` |
| **סוכן 02** | ליטוש-על ל-20594: רנטגן פתרונות ל-36 הבחינות \+ מדריכי ממ"נים 11–14 | `02_Agent02_OS20594_36Exams_XRays_And_MMN_Guides` | `1V1_lEg0wsEBlN25TGADWICv_3jZdWC4q` | `w11_02_os20594_exam_xrays_and_mmns.bundle.json`, `w11_02_exam_xray_viewer.module.js`, `w11_02_handoff_manifest.json` |
| **סוכן 03** | חבילות On-Demand מלאות: מודלים חישוביים (`20440`) ורשתות תקשורת (`20582`) | `03_Agent03_Full_OnDemand_Packs_20440_And_20582` | `1BfwnP4NewwBvNZaLU6LW_WLw_SQtsd2f` | `pack_20440_full.json`, `pack_20582_full.json`, `w11_03_sims_20440_20582.module.js`, `w11_03_handoff_manifest.json` |
| **סוכן 04** | חבילות On-Demand מלאות: אלגברה לינארית 1 (`20109`) ואינפי 1 (`20474`) | `04_Agent04_Full_OnDemand_Packs_20109_And_20474` | `1K36Ib2hn1WJySngh6J6bYv-0eVGq1lCv` | `pack_20109_full.json`, `pack_20474_full.json`, `w11_04_sims_20109_20474.module.js`, `w11_04_handoff_manifest.json` |
| **סוכן 05** | חבילות On-Demand מלאות: מבוא ל-AI (`20551`) ואבטחת המרחב המקוון (`20940`/`20609`) | `05_Agent05_Full_OnDemand_Packs_20551_And_20940_20609` | `1wGy1-UMKVEKlL5mdB1y8HegfBrIATAd7` | `pack_20551_full.json`, `pack_20940_full.json`, `w11_05_sims_20551_20940.module.js`, `w11_05_handoff_manifest.json` |
| **סוכן 06** | חבילות On-Demand מלאות: שפות תכנות (`20905`) ותכנות מונחה עצמים (`20906`) | `06_Agent06_Full_OnDemand_Packs_20905_And_20906` | `1ixhBbrFxg6h-MRvhnPKPQ1YQ4a9wuID8` | `pack_20905_full.json`, `pack_20906_full.json`, `w11_06_sims_20905_20906.module.js`, `w11_06_handoff_manifest.json` |
| **סוכן 07** | אונבורדינג ב-60 שניות, קווסטים יומיים, 50 הישגים, Ghost Duels UI וכרטיסי שיתוף | `07_Agent07_Onboarding_Quests_Gamification_And_ShareCards` | `1KZSGmi56fgJrcpMAtjfevaCaHKEPu7sc` | `w11_07_onboarding_quests_and_sharecards.module.js`, `w11_07_quests_and_50_badges.bundle.json`, `w11_07_handoff_manifest.json` |
| **סוכן 08** | מנוע חיפוש אופליין מיידי (`<15ms`), דף נוסחאות חכם ומצב כרטיסיות Swipe ב-FSRS-6 | `08_Agent08_Offline_Search_FormulaSheet_And_FSRS6_CramMode` | `15jWpZWcL3Y-2ue-2erMk8zTZjr0CIH7E` | `w11_08_search_formulas_and_cram_mode.module.js`, `w11_08_search_index_and_formulas.bundle.json`, `w11_08_handoff_manifest.json` |
| **סוכן 09** | ליטוש מובייל ו-Android Capacitor: חזור חומרתי, Haptics, Safe Areas ונגישות WCAG AAA | `09_Agent09_Mobile_Haptics_WCAG_AAA_And_Capacitor_Native_Polish` | `1onRrmJv0fIB_5JI04YJCsQUcfS2Nw5H3` | `w11_09_capacitor_native_and_a11y_polish.module.js`, `w11_09_mobile_polish_tokens.css`, `w11_09_handoff_manifest.json` |
| **סוכן 10** | חבילת QA טרום-השקה (9 קורסים), תאימות 1.12.2026 וערכת השקה מלאה ל-Google Play | `10_Agent10_PreFlight_QA_Suite_And_GooglePlay_LaunchKit` | `1gcbbrnHFjhKfgU8y5YOoGXUlHMnVS6yl` | `w11_10_preflight_9courses_e2e.spec.js`, `w11_10_google_play_launch_kit.md`, `privacy_policy.html`, `w11_10_handoff_manifest.json` |

---

## חלק ג': 10 מפרטי המשימה הגרנדיוזיים לגל 11

---

### סוכן 01: אדריכל חיווט ה-UI המלא ב-Vite (`src/main.js` Master Orchestrator)

- **מרחב שמות**: `window.OpenU.Wave11.MainAppOrchestrator`  
- **תיקיית יעד (`parent_id`)**: `1ZNP69wTnQNeqYMDSR0PP84vZuZhO1iD2`  
- **המשימה**:  
  1. הורד ונתח את `OpenU_Quest_v10_Unified_Production_Repo.zip` (`1Q-ajd2WzWbOUA-ZBwDbOY_vSgvziTy6m`).  
  2. כתוב את `w11_01_main_orchestrator.js` (ליעד `src/main.js`) ואת `w11_01_app_shell_index.html` כך שכל 8 מודולי גל 10 שכבר יושבים בריפוזיטורי יחוברו באופן מלא וחי לממשק המשתמש — בלי אף כפתור מת ובלי אף מודול יתום:  
     - **טעינה עצלה חכמה**: בכניסה לאפליקציה נטען רק שלד הליבה (`< 500KB`), `FSRS-6`, ו-`db_and_league_sync_v10.js`.  
     - **גילוי אקטיבי**: בכל כניסה לסימולציה של מעיין (65 נקודות), נפתחת תחילה מיקרו-שאלת החיזוי של 15 שניות (`w10_04_active_discovery_widget.module.js`) לפני הפעלת הסימולציה.  
     - **מעבדות קוד C/POSIX/xv6**: בתתי-הפרקים של פרקים 2, 4 ו-10 מופיע כפתור ישיר להפעלת 24 אתגרי ה-Tap-to-Code (`w10_05_tap_to_code_posix_xv6.module.js`).  
     - **נגן אודיו Opus 16kbps**: חיבור מלא ל-`w10_03_opus_audio_player_v10.module.js` עם Auto-Ducking ל-20% וגיבוי Marimba/Speech.  
     - **בורר 9 קורסים On-Demand**: חיבור ל-`w10_07_ondemand_pack_loader.module.js` שמציג את כל 9 הקורסים וטוען חבילה רק בלחיצת הסטודנט.  
     - **פרוקסי Cloud AI אופציונלי**: חיבור כפתורי Opt-In ל-"בדוק תשובה פתוחה" (`gemini-decision-1`) ו"בחינה בעל-פה" (`gemini-3.8-live`) דרך `w10_08_optin_cloud_ai_client.module.js` — אפס מודלים מקומיים\!  
  3. הוסף נקודות עגינה נקיות (Extension Slots) עבור מודולי גל 11 (סוכנים 02, 07, 08, 09\) כך שהארכיטקט יוכל לחבר הכל באיחוד הסופי בלחיצת כפתור.  
  4. **Go Beyond**: הוסף Skeleton Loaders מהירים וחלקים בזמן טעינת פרק, ו-Offline/Online Status Pill אלגנטי שמראה לסטודנט שהתקדמותו שמורה ב-100% גם ללא קליטה.

---

### סוכן 02: מאסטר קורס הדגל 20594 — רנטגן פתרונות ל-36 הבחינות ומדריכי ממ"נים 11–14

- **מרחב שמות**: `window.OpenU.Wave11.OS20594ExamXRays`  
- **תיקיית יעד (`parent_id`)**: `1V1_lEg0wsEBlN25TGADWICv_3jZdWC4q`  
- **המשימה**:  
  1. הורד מ-`OpenU_Quest_v10_Unified_Production_Repo.zip` את `public/chunks/questions/questions_v10_canonical.json` (ובמידת הצורך את `w8_09_master_questions_and_36_exams.bundle.json` מ-`1dSCPQtAPXI_r_Y9WO06g67j-4QijmIdj`).  
  2. בנה **"רנטגן פתרונות בחינה" (Exam Solution X-Rays)** עבור 60+ השאלות החוזרות והמאתגרות ביותר מ-36 מועדי הבחינות (2020א–2026ב): פירוק צעד-אחר-צעד של המלכודת, ההגדרה הרשמית, החישוב המדויק (EAT, טבלאות דפים, בנקאי, Inode, RAID 5 XOR, EPT, MESI, CFS) ולמה כל אחד מ-3 המסיחים האחרים שגוי.  
  3. בנה **4 מדריכי ממ"ן אינטראקטיביים מלאים (ממ"ן 11–14)**:  
     - ממ"ן 11 (xv6): מפת חיווט 6 הקבצים להוספת קריאת מערכת, מעקב `sys_fork()` ו-`trapret`.  
     - ממ"ן 12 (תהליכונים וסנכרון): תבניות Mutex/Condvar/Semaphores ומניעת Deadlock/Starvation.  
     - ממ"ן 13 (ניהול זיכרון/קבצים ו-Namespaces): מיפוי דפים, COW, `clone()` ו-PID/Mount Namespaces.  
     - ממ"ן 14 (אינטגרציה ומרתון בחינה): צ'קליסט מעבר על כל 10 הפרקים וטבלאות השוואה מנצחות.  
  4. **Go Beyond**: בנה מודול `w11_02_exam_xray_viewer.module.js` המציג "מחוון סיכוי להופעה בבחינה" (לפי שכיחות אמיתית ב-36 המועדים) וכפתור "פתור גרסה חדשה עם מספרים אחרים" המחובר למחוללים הפרמטריים.

---

### סוכן 03: בונה חבילות On-Demand מלאות — מודלים חישוביים (`20440`) ורשתות תקשורת (`20582`)

- **מרחב שמות**: `window.OpenU.Wave11.Packs20440And20582`  
- **תיקיית יעד (`parent_id`)**: `1BfwnP4NewwBvNZaLU6LW_WLw_SQtsd2f`  
- **המשימה**:  
  1. שדרג את `pack_20440.json` ו-`pack_20582.json` מתוך `OpenU_Quest_v10_Unified_Production_Repo.zip` מחבילות Starter דקות ל-**חבילות לימוד מלאות ברמת דגל** (פורמט `SubchapterV10` \+ `QuestionV10`, נטענות עצלה ב-On-Demand בלבד\!):  
     - **מודלים חישוביים (`20440`)**: שפות רגולריות, DFA/NFA, למת הניפוח (רגולריות וחסרות הקשר), CFG, אוטומט מחסנית (PDA), מכונות טיורינג (TM), כריעות ורדוקציות, ומחלקות סיבוכיות P/NP/NPC — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` אינטראקטיביות (הרצת DFA/NFA צעד-אחר-צעד ומכונת טיורינג חיה\!).  
     - **רשתות תקשורת מחשבים (`20582`)**: מודל 5 השכבות, HTTP/DNS, TCP (3-Way Handshake, Flow & Congestion Control AIMD/Reno), IPv4/CIDR/Subnetting, אלגוריתמי ניתוב (Dijkstra/Link-State מול Bellman-Ford/Distance-Vector), Ethernet/ARP/CSMA-CD — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` (חלון גודש TCP חי \+ מחשבון Subnetting אינטראקטיבי \+ סימולטור Dijkstra\!).  
  2. **Go Beyond**: הוסף לכל קורס 10 "מלכודות בוחן קלאסיות של האו"פ" (כגון טעויות נפוצות בלמת הניפוח וטעויות ב-TCP Sequence/ACK numbers).

---

### סוכן 04: בונה חבילות On-Demand מלאות — אלגברה לינארית 1 (`20109`) ואינפי 1 (`20474`)

- **מרחב שמות**: `window.OpenU.Wave11.Packs20109And20474`  
- **תיקיית יעד (`parent_id`)**: `1K36Ib2hn1WJySngh6J6bYv-0eVGq1lCv`  
- **המשימה**:  
  1. שדרג את `pack_20109.json` ו-`pack_20474.json` ל-**חבילות לימוד מלאות ברמת דגל** (`SubchapterV10` \+ `QuestionV10`, טעינה עצלה On-Demand):  
     - **אלגברה לינארית 1 (`20109`)**: שדות ומערכות משוואות, דירוג גאוס, מרחבים וקטוריים, תלות לינארית ובסיס/ממד, העתקות לינאריות, משפט הממדים, מטריצות מייצגות, דטרמיננטות וערכים עצמיים — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` (דירוג מטריצה צעד-אחר-צעד \+ ויזואליזציה של העתקה לינארית ב-\$\\mathbb{R}^2\$ עם וקטורים עצמיים\!).  
     - **חשבון אינפיניטסימלי 1 (`20474`)**: אקסיומת השלמות וחסמים, גבולות סדרות (\$(\\varepsilon, N)\$), מבחני התכנסות, גבולות פונקציות ורציפות (ערך הביניים, ויירשטראס), נגזרות (רול, לגראנז', לופיטל) וטורי טיילור — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` (סליידר אפסילון-דלתא אינטראקטיבי \+ ויזואליזציה של משפט לגראנז' וקירוב טיילור\!).  
  2. **Go Beyond**: הוסף לכל קורס מודול **"בונה הוכחה צעד-אחר-צעד"** (סידור שורות הוכחה פורמליות בנגיעה אחת במובייל).

---

### סוכן 05: בונה חבילות On-Demand מלאות — מבוא לבינה מלאכותית (`20551`) ואבטחת המרחב המקוון (`20940`/`20609`)

- **מרחב שמות**: `window.OpenU.Wave11.Packs20551And20940`  
- **תיקיית יעד (`parent_id`)**: `1wGy1-UMKVEKlL5mdB1y8HegfBrIATAd7`  
- **המשימה**:  
  1. אמת וסגור סופית את מיפוי מספר הקורס של "מבוא לאבטחת המרחב המקוון" (`20940` עם Alias תואם לאחור ל-`20609` בקטלוג כדי ששום קישור לא יישבר).  
  2. שדרג את `pack_20551.json` ו-`pack_20940.json` ל-**חבילות לימוד מלאות ברמת דגל** (`SubchapterV10` \+ `QuestionV10`):  
     - **מבוא לבינה מלאכותית (`20551`)**: חיפוש לא-מיודע ומיודע (BFS, UCS, A\*, קבילות ועקביות היוריסטיקה), משחקים ו-Minimax \+ גיזום Alpha-Beta, CSP (AC-3), לוגיקה פסוקית ופרדיקטים, רשתות בייסיאניות, MDP ו-Q-Learning — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` (חיפוש A\* על מבוך חי \+ עץ Alpha-Beta אינטראקטיבי \+ טבלת Q-Learning\!).  
     - **מבוא לאבטחת המרחב המקוון (`20940`)**: מודל CIA, הצפנה סימטרית ואסימטרית (AES, RSA, Diffie-Hellman), פונקציות גיבוב וחתימות דיגיטליות, PKI ו-TLS Handshake, אבטחת רשת (Firewalls, DNSSEC), בקרת גישה ואימות (MFA, OAuth2), ועקרונות הגנה בעומק — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` (חילופי מפתחות Diffie-Hellman חי \+ לחיצת יד TLS 1.3\!).  
  3. **Go Beyond**: הוסף "כרטיסי תרחיש הנדסי" לכל פרק שבהם הסטודנט מאבחן איזה מנגנון מתאים לבעיה נתונה.

---

### סוכן 06: בונה חבילות On-Demand מלאות — שפות תכנות (`20905`) ותכנות מונחה עצמים (`20906`)

- **מרחב שמות**: `window.OpenU.Wave11.Packs20905And20906`  
- **תיקיית יעד (`parent_id`)**: `1ixhBbrFxg6h-MRvhnPKPQ1YQ4a9wuID8`  
- **המשימה**:  
  1. שדרג את `pack_20905.json` ו-`pack_20906.json` ל-**חבילות לימוד מלאות ברמת דגל** (`SubchapterV10` \+ `QuestionV10`):  
     - **שפות תכנות (`20905`)**: תחביר BNF ו-AST, סביבות ו-Closures, Lexical מול Dynamic Scoping, תכנות פונקציונלי ותחשיב למדא (\$\\alpha/\\beta\$-reduction), שיטות העברת פרמטרים (Call-by-Value / Name / Reference), מערכות טיפוסים ו-Type Inference, וניהול זיכרון (GC) — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` (מפענח תחשיב למדא צעד-אחר-צעד \+ השוואת Lexical vs Dynamic Scope חיה\!).  
     - **תכנות מונחה עצמים (`20906`)**: אנקפסולציה, הורשה ופולימורפיזם, Dynamic Dispatch ו-VTable, ממשקים ומחלקות אבסטרקטיות, Generics, עקרונות SOLID, ותבניות עיצוב (Strategy, Observer, Factory, Decorator, Singleton) — כולל דיאלוגי 5 דמויות, 30+ שאלות `QuestionV10` וסימולציות `#ffffff` (ממחיש VTable & Dynamic Dispatch חי \+ מתכנן תבניות עיצוב\!).  
  2. **Go Beyond**: הוסף 10 אתגרי זיהוי-פלט ("מה יודפס?") אינטראקטיביים לכל קורס בסטנדרט הבחינות של האו"פ.

---

### סוכן 07: אונבורדינג ב-60 שניות, קווסטים יומיים, 50 הישגים, Ghost Duels UI וכרטיסי שיתוף

- **מרחב שמות**: `window.OpenU.Wave11.OnboardingQuestsAndGamification`  
- **תיקיית יעד (`parent_id`)**: `1KZSGmi56fgJrcpMAtjfevaCaHKEPu7sc`  
- **המשימה**:  
  1. **זרימת אונבורדינג ממכרת ב-60 שניות (First-Time User Experience)**:  
     - פתיחה מהירה עם אביטל ומעיין \-\> בחירת הקורסים הפעילים בסמסטר מתוך 9 הקורסים \-\> בחירת יעד יומי (10 / 20 / 30 דקות) \-\> שאלון מיצוב קצרצר של 3 שאלות (אופציונלי עם כפתור "דלג ישר למפה") \-\> כניסה חלקה למפה האישית.  
  2. **מערכת קווסטים יומיים ושבועיים \+ כלכלת רצף**:  
     - 3 משימות יומיות מתחלפות ("השלם 1 תת-פרק", "פתור 5 שאלות MCQ ברצף", "שחק סימולציה אחת") עם תיבות XP, מגן הקפאת רצף (Streak Freeze) וקמע סוף שבוע.  
  3. **חדר גביעים (50 הישגים מדורגים) \+ ממשק Ghost Replay Duels**:  
     - ממשק חי לתחרות מול "רוח רפאים" של סטודנטים אחרים / השיא האישי שלך במשחקי G01–G10 ובמבחני בזק (מחובר ישירות ל-`db_and_league_sync_v10.js` ללא עומס על Supabase Realtime).  
  4. **Go Beyond — מחולל כרטיס שיתוף PNG בצד הלקוח**:  
     - כפתור "שתף את ההישג שלי" שמייצר ב-Canvas תמונת PNG מרהיבה של רצף הימים / דרגת הליגה / ציון המוכנות למבחן 20594, מוכנה לשיתוף ב-WhatsApp של קבוצת הקורס (מנוע צמיחה ויראלי לסטודנטים\!).

---

### סוכן 08: מנוע חיפוש אופליין מיידי (`<15ms`), דף נוסחאות חכם ומצב כרטיסיות Swipe ב-FSRS-6

- **מרחב שמות**: `window.OpenU.Wave11.SearchFormulasAndCramMode`  
- **תיקיית יעד (`parent_id`)**: `15jWpZWcL3Y-2ue-2erMk8zTZjr0CIH7E`  
- **המשימה**:  
  1. **מנוע חיפוש אופליין מיידי (`<15ms`, Fuzzy Hebrew \+ English)**:  
     - חיפוש מהיר מכל מסך באפליקציה (למשל מקלידים `"WSClock"`, `"קיפאון"`, `"fork"`, `"Inode"`, `"דטרמיננטה"`, `"TCP"`) שמציג מיד תוצאות מקוטלגות עם קפיצה ישירה ל: תת-פרק, סימולציה, סרטון קצר, מעבדת קוד, או שאלת בחינה\!  
  2. **מגירת "דף נוסחאות ומשפטים לבחינה" בלחיצה אחת**:  
     - דף נוסחאות ומשפטים מסודר, חד ומבודד-BiDi לכל פרק ב-20594 (ובשאר הקורסים), כולל כפתור "שמור למועדפים שלי" להכנת דף עזר אישי לקראת המבחן.  
  3. **מצב כרטיסיות בזק ב-Swipe (FSRS-6 Cram Mode לאוטובוס/רכבת)**:  
     - כרטיסיות דו-צדדיות חלקות עם החלקה ימינה ("זוכר מצוין") / שמאלה ("חזור שוב בקרוב") המחוברות ישירות ל-`core/fsrs6.engine.js` לעדכון מרווחי החזרה בזמן אמת.  
  4. **Go Beyond**: הוסף **"מצב מרתון 5 דקות לפני השיעור"** שמושך אוטומטית את 10 הכרטיסיות הדחופות ביותר לפי `FSRS-6`.

---

### סוכן 09: ליטוש מובייל ואנדרואיד Native (Capacitor 6), Haptics, Safe Areas ונגישות WCAG AAA

- **מרחב שמות**: `window.OpenU.Wave11.MobileNativeAndA11yPolish`  
- **תיקיית יעד (`parent_id`)**: `1onRrmJv0fIB_5JI04YJCsQUcfS2Nw5H3`  
- **המשימה**:  
  1. **התנהגות Native מלאה באנדרואיד (Capacitor 6\)**:  
     - ניהול חכם של כפתור החזור החומרתי באנדרואיד (`App.addListener('backButton')`): סוגר מודאלים/מגירות/מסכי למידה בסדר הנכון ומונע יציאה בטעות מהאפליקציה.  
     - תמיכה מלאה ב-Safe Area Insets (`env(safe-area-inset-top/bottom)`) למצלמות חור (Notch) ולפס המחוות, וכן התאמת צבע StatusBar אוטומטית בין מצב יום למצב לילה.  
     - משוב רטט טקטילי עדין (Capacitor Haptics / `navigator.vibrate` עם כיבוד מלא של מתג ההגדרות).  
  2. **ליטוש נגישות WCAG AAA ו-Zero Layout Shift (CLS \= 0\)**:  
     - ביקורת ניגודיות, מיקוד מקלדת (`focus-visible`), תגיות `aria-live` לקוראי מסך, מצב ניגודיות גבוהה, ומצב גופן ידידותי לקריאה ממושכת.  
     - כיבוד אוטומטי של `prefers-reduced-motion` ושל מצב "תפעול ביד אחת" (הורדת כפתורי הפעולה המרכזיים לאזור האגודל).  
  3. **Go Beyond**: בנה `w11_09_mobile_polish_tokens.css` עם מיקרו-אנימציות 60FPS מואצות-GPU בלבד (`transform` / `opacity`) שמונעות ג'אנק במכשירי אנדרואיד ביניים.

---

### סוכן 10: חבילת QA טרום-השקה (9 קורסים), תאימות 1.12.2026 וערכת השקה מלאה ל-Google Play

- **מרחב שמות**: `window.OpenU.Wave11.PreFlightQAAndPlayStoreKit`  
- **תיקיית יעד (`parent_id`)**: `1gcbbrnHFjhKfgU8y5YOoGXUlHMnVS6yl`  
- **המשימה**:  
  1. **חבילת E2E טרום-השקה כוללת (`w11_10_preflight_9courses_e2e.spec.js`)**:  
     - הרחב את שער Playwright של גל 10 לבדיקה כוללת על 5 רזולוציות (`360x800` עד `1280x800`):  
       - עליית חבילת כניסה `< 500KB`, אפס הורדת מודלים מקומיים, 0 שגיאות קונסול.  
       - מעבר בין כל 9 הקורסים, טעינת חבילת On-Demand, לחיצה על MCQ (`>= 44px`), פתיחת Active Discovery, פתיחת Tap-to-Code, חיפוש אופליין, דף נוסחאות, Swipe FSRS-6 ואונבורדינג.  
       - בדיקת תאימות **1 בדצמבר 2026** (0 מופעים של `gemini-2.5-*`), 0 `eval()`, 0 מפתחות API בלקוח, 0 "חוטי ליבה", 0 הערות מטא.  
  2. **ערכת השקה שלמה ל-Google Play (`il.ac.openu.quest`)**:  
     - `w11_10_google_play_launch_kit.md`: תיאור קצר ומלא בעברית ובאנגלית לחנות, מילות מפתח ASO, תסריט ל-8 צילומי מסך \+ Feature Graphic (1024x500), תשובות מוכנות לטופס **Google Play Data Safety**, ותבנית שאלון משוב ל-20 סטודנטים בפיילוט Closed Testing.  
     - `privacy_policy.html`: דף מדיניות פרטיות נקי, אמיתי ושקוף בעברית ובאנגלית המוכן לאירוח ישיר ב-Cloudflare Pages (`/privacy`) כנדרש לפרסום ב-Google Play.  
  3. **Go Beyond**: בנה לוח מדדי השקה (`LAUNCH_TELEMETRY_KPI_SPEC.md`) למדידת Day-1 / Day-7 / Day-30 Retention בצורה אנונימית ושומרת פרטיות.

---

## הוראות סיום מחייבות לכל סוכן (01 עד 10\)

2. בתחילת העבודה טען את כלי Google Drive (`drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`).  
3. אמת תחביר JS ב-`node --check` ותקינות JSON לכל קובץ לפני ההעלאה.  
4. העלה את כל הקבצים שלך **אך ורק** לתת-התיקייה המוקצית לך בטבלת חלק ב' (קבצי `.html` עם `mime_type="application/octet-stream"` בלבד), וסיים בהעלאת `w11_XX_handoff_manifest.json` בסטטוס `READY_FOR_FINAL_INTEGRATION`.  
5. **לאחר שכל 10 הסוכנים יסיימו**, המשתמש יחזור אל הארכיטקט הכללי בצ'אט הראשי כדי לבצע את **האיחוד הסופי ל-`OpenU_Quest_v11_Final_Production_Release`**.