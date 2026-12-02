# אוגדן 15 פרומפטים לעבודה במקביל (Parallel Agent Swarm) — השלמת התוכן המלא ו-10 משחקי הסיום של OpenU Quest (מערכות הפעלה 20594\)

מסמך זה מכיל **15 פרומפטים עצמאיים, מפורטים ומדויקים מקצה לקצה**, המתוכננים להרצה במקביל ב-15 סוכנים/שיחות נפרדות. כל פרומפט כולל את כל ההקשר, הקישורים המדויקים לקובצי המקור ב-Google Drive, רשימת תתי-הפרקים המלאה מתוך קובצי הקורס, נוסחת חישוב זמן הקריאה, כללי העיצוב לסמארטפון, מפרט משחק הסיום הייעודי (ללא שאלות אמריקאיות), וחוזה הפלט (`JSON` \+ `ES6 Module`) כדי שנוכל לחבר את כל 15 התוצרים בחזרה לאפליקציה אחת שלמה ב-0 התנגשויות.

---

## טבלת חלוקת 15 המשימות במקביל (ארכיטקטורת ה-Swarm)

| מס' משימה | שם המשימה והמיקוד שלה | קובצי מקור ב-Google Drive | תתי-פרקים כלולים (100% כיסוי) | משחק הסיום הייעודי / רכיב הקוד שמיוצר | קובץ הפלט שהסוכן מייצר |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **משימה 01** | **פרק 1: מבוא למערכות הפעלה** (תוכן מלא \+ מיקרו-סימולציות \+ משחק סיום פרק 1\) | [chapter\_1.html](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `1.1` עד `1.7` (7 יחידות מלאות) | **F01: Kernel Gatekeeper & Syscall Router** (ניתוב פסיקות, מלכודות, ביט Mode ומבני קרנל) | `ch01_full_mobile_unit.bundle.json` |
| **משימה 02** | **פרק 2: מעבד, תהליכים, תהליכונים, סנכרון ותזמון** (תוכן מלא \+ משחק סיום פרק 2\) | [chapter\_2.html](https://drive.google.com/file/d/1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `2.1` עד `2.5` (5 יחידות מאסיביות) | **F02: Dispatcher & Concurrency Commander** (בניית ציר Gantt ושיבוץ מנעולי סמפור/מוניטור) | `ch02_full_mobile_unit.bundle.json` |
| **משימה 03** | **פרק 3: ניהול זיכרון ודפדוף** (תוכן מלא \+ משחק סיום פרק 3\) | [chapter\_3.html](https://drive.google.com/file/d/1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `3.1` עד `3.6` (כולל COW, TLB ו-WSClock) | **F03: MMU Translator & Clock Hand Defender** (תרגום כתובות וסימולטור פינוי דפים חי) | `ch03_full_mobile_unit.bundle.json` |
| **משימה 04** | **פרק 4: מערכות קבצים** (תוכן מלא \+ משחק סיום פרק 4\) | [chapter\_4.html](https://drive.google.com/file/d/1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `4.1` עד `4.5` (5 יחידות מלאות) | **F04: Inode Pointer & File Table Detective** (ניתוב מצביעי Inode, טבלאות FDT/SFT ו-fsck) | `ch04_full_mobile_unit.bundle.json` |
| **משימה 05** | **פרק 5: קלט/פלט (I/O) ודיסקים** (תוכן מלא \+ משחק סיום פרק 5\) | [chapter\_5.html](https://drive.google.com/file/d/1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `5.1` עד `5.5` (כולל RAID, SSD/FTL ו-DMA) | **F05: Disk Arm Navigator & RAID/DMA Lab** (אופטימיזציית מסלול ראש דיסק ושחזור XOR ב-RAID) | `ch05_full_mobile_unit.bundle.json` |
| **משימה 06** | **פרק 6: קיפאון (Deadlock)** (תוכן מלא \+ משחק סיום פרק 6\) | [chapter\_6.html](https://drive.google.com/file/d/1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `6.1` עד `6.7` (7 יחידות מלאות) | **F06: Banker's Safe-State Vault & RAG Breaker** (אישור/דחיית בקשות משאבים ומציאת סדר בטוח) | `ch06_full_mobile_unit.bundle.json` |
| **משימה 07** | **פרק 7: וירטואליזציה וענן** (תוכן מלא \+ משחק סיום פרק 7\) | [chapter\_7.html](https://drive.google.com/file/d/1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `7.1` עד `7.10` (10 יחידות מלאות) | **F07: Hypervisor Trap-and-Emulate & EPT Architect** (יירוט פקודות רגישות, EPT ו-Ballooning) | `ch07_full_mobile_unit.bundle.json` |
| **משימה 08** | **פרק 8: מערכות מרובות מעבדים** (תוכן מלא \+ משחק סיום פרק 8\) | [chapter\_8.html](https://drive.google.com/file/d/1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `8.1.1` עד `8.1.4` \+ סוגיות קצה בחומרה | **F08: Multicore MESI Cache & Gang Scheduler** (מניעת False Sharing, מצבי MESI ו-Affinity) | `ch08_full_mobile_unit.bundle.json` |
| **משימה 09** | **פרק 9: מנגנוני הגנה (Protection Mechanisms)** (תוכן מלא \+ משחק סיום פרק 9\) | [chapter\_9.html](https://drive.google.com/file/d/10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `9.2` עד `9.2.3` (4 יחידות מלאות) | **F09: Protection Domain & ACL/C-List Guardian** (הקשחת מטריצת גישה, SETUID ומעברי תחום) | `ch09_full_mobile_unit.bundle.json` |
| **משימה 10** | **פרק 10 והרחבות: לינוקס, xv6, ממ"נים 11–13 ו-Docker** (תוכן מלא \+ משחק סיום פרק 10\) | [chapter\_10.html](https://drive.google.com/file/d/1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8/view?usp=drivesdk), [full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) | `10.1` עד `10.7` (כולל ממ"ן 11/12/13) | **F10: xv6 Syscall Wire-Up & Container Builder** (חיבור קריאת מערכת ב-xv6 ובידוד Namespaces) | `ch10_full_mobile_unit.bundle.json` |
| **משימה 11** | **מנוע הקריאה והעיצוב לסמארטפון \+ מחשבון זמן קריאה אמיתי** (`MobileReaderEngine`) | [Stage 02 Bundle](https://drive.google.com/file/d/1PlCHQErYyUvbKvZcDjr5SejHl-6XziGc/view?usp=drivesdk), [Stage 03 Release](https://drive.google.com/file/d/1XEhUmU9KjMBihZsRDJGxB1lWPRSalG36/view?usp=drivesdk) | רוחבי לכל 58 תתי-הפרקים | רכיב UI/UX של הקורא הסלולרי, מחשבון זמן קריאה דינמי, שורת 3 מצבים קומפקטית וניווט באגודל | `mobile_reader_engine.module.js` |
| **משימה 12** | **ספריית המיקרו-סימולציות לתתי-הפרקים על רקע לבן (`#ffffff`)** (`SubchapterSimEngine`) | [chapter\_1.html](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk) עד [chapter\_10.html](https://drive.google.com/file/d/1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8/view?usp=drivesdk) | 25 מיקרו-סימולציות מובנות לתתי-הפרקים | מנוע סימולציות צעד-אחר-צעד על רקע `#ffffff` עם כפתורים עגולים (ללא באג צעד 1 ריק) | `subchapter_white_sims.module.js` |
| **משימה 13** | **הפיכת 36 מועדי הבחינות (2020–2026) ושאלות התרגול לאימונים אינטראקטיביים מדורגים** | [exams\_archive.html](https://drive.google.com/file/d/1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma/view?usp=drivesdk), [exams\_practice.html](https://drive.google.com/file/d/12aXHC0I4UrsUJNnQhNW0BHu-XLWPdVbx/view?usp=drivesdk) | 36 מועדי בחינות \+ מאגר שאלות פתוחות | מנוע פתרון מודרך שלב-אחר-שלב (רמז קופץ לשלב 2, הסבר ב-4–10 שורות בהירות לכל שלב) | `interactive_exams_workouts.bundle.json` |
| **משימה 14** | **שדרוג 116 השאלות האמריקאיות ו-321 כרטיסיות ה-FSRS וקישורן לתתי-הפרקים** | [american\_question.html](https://drive.google.com/file/d/1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF/view?usp=drivesdk), [Stage 02 Bundle](https://drive.google.com/file/d/1PlCHQErYyUvbKvZcDjr5SejHl-6XziGc/view?usp=drivesdk) | 116 שאלות MCQ \+ 321 כרטיסיות FSRS | מיפוי דו-כיווני לתתי-פרקים (`1.1`–`10.7`), הסבר לכל מסיח שגוי, ורנדומיזציה של סדר השאלות | `linked_mcq_and_fsrs_v3.bundle.json` |
| **משימה 15** | **אינטגרטור העל, נעילה הדרגתית של שלבים ואריזת ה-Master App** (`MasterAppAssembler`) | [OpenU\_Quest\_Unified\_3\_Stages\_Master\_Release.zip](https://drive.google.com/file/d/1XEhUmU9KjMBihZsRDJGxB1lWPRSalG36/view?usp=drivesdk) | כל 14 התוצרים \+ תמיכה רב-קורסית | סקריפט האיחוד הסופי, מנגנון פתיחה הדרגתית של שלבים, ובדיקת QA אוטומטית מקצה לקצה | `master_integrator_and_qa.py` |

---

## חוזה אחיד מחייב לכל 15 הסוכנים (Shared Technical & Pedagogical Contract)

העתק את בלוק החוזה הבא בראש כל אחד מ-15 הפרומפטים (או ודא שהסוכן עובד לפיו), כדי שכל הקבצים יתחברו אוטומטית:

1. **נאמנות של 100% לתוכן הקורס (אפס השמטות ואפס קיצורים שטחיים)**:  
   * כל תת-פרק (`1.1`, `1.2` וכו') חייב להכיל את **כל** התוכן, המושגים, ההגדרות, הנוסחאות, האלגוריתמים, היתרונות/חסרונות ומקרי הקצה המופיעים בקובץ הפרק המקביל ([chapter\_1.html](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk) עד [chapter\_10.html](https://drive.google.com/file/d/1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8/view?usp=drivesdk)) ובקובץ הסיכום המלא ([full\_summary.html](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk)).  
   * **איסור הפניות חיצוניות מיותרות**: אין לכתוב "כפי שכתוב בספר הקורס בעמוד X" או "ראו יחידה 8". ההסבר חייב לעמוד בפני עצמו ב-100%.  
   * **מינוח עברי תקני מחייב**: חובה להשתמש במונח **תהליכונים** עבור Threads (לעולם לא "חוטי ליבה" או "נימים").  
2. **שפה קלילה, בגובה העיניים, ומותאמת למסך סמארטפון**:  
   * כל תת-פרק מחולק ל-3 מצבי תצוגה המשלימים זה את זה (ולא משכפלים סתם משפטים):  
     * `eyeLevelHtml` (**מצב "בגובה העיניים" — ברירת המחדל לסמארטפון**): הסבר רציף, קליל, חי וזורם שמלמד את הרעיון כמו מורה פרטי מעולה — מה הבעיה האמיתית, למה המנגנון הזה קיים, איך הוא עובד מאחורי הקלעים, ודוגמה מוחשית מהחיים — מחולק לפסקאות קצרות של 2–4 שורות, בולטים מאווררים, כרטיסי "💡 אינטואיציה מהירה" וכרטיסי "⚠️ מוקש נפוץ במבחן".  
     * `formalHtml` (**מצב "פורמלי ומדויק למבחן"**): כל ההגדרות המדויקות, הנוסחאות המתמטיות, מבני הנתונים בקרנל, טבלאות ההשוואה האנכיות (מותאמות למובייל ללא גלילה אופקית) וקטעי הקוד ב-C/POSIX.  
     * `summaryCheatSheetHtml` (**מצב "סיכום בזק לפני מבחן"**): תמצית מזוקקת של חוקי הברזל, סיבוכיות ונוסחאות החישוב של אותו תת-פרק.  
3. **חישוב מתמטי אמין של זמן קריאה משוער (`readingTime`)**:  
   * בכל תת-פרק יחושב ויוצג למעלה זמן קריאה אמיתי (ולא מספר אקראי) לפי הנוסחה הבאה: \$\$\\text{ReadSeconds} \= \\left\\lceil \\frac{\\text{HebrewWords}}{3.0} \+ \\frac{\\text{TechnicalEnglishTerms}}{1.8} \+ (\\text{CodeLinesOrFormulas} \\times 8\) \+ (\\text{InteractiveSimSteps} \\times 12\) \\right\\rceil\$\$  
   * השדה `estimatedReadMinutes` יכיל את הזמן בדקות (למשל `4` דקות), והשדה `readingTimeBadge` יכיל מחרוזת תצוגה מדויקת לראש המסך: `"⏱️ זמן קריאה משוער: 4 דק' (640 מילים + סימולציה אינטראקטיבית)"`.  
4. **משחק סיום פרק מלא (Chapter Finale Game — ללא שאלות אמריקאיות\!)**:  
   * השלב האחרון בכל פרק (`finaleGame`) **אינו** שאלון אמריקאי (`MCQ`). הוא חייב להיות משחק חשיבה/סימולציה אינטראקטיבי מלא למסך מגע עם לוגיקת מצבים (State Machine), 3 שלבי קושי מתפתחים (Wave 1, Wave 2, Wave 3), משוב מיידי שמסביר *למה* פעולה הצליחה או גרמה לכשל בקרנל, ניקוד XP וכוכבים (1–3 כוכבים).

---

## פרומפט 01 — פרק 1: מבוא למערכות הפעלה (תוכן מלא 1.1–1.7 \+ משחק סיום F01)

העתק ושלח לסוכן 1:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 01) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)" של האוניברסיטה הפתוחה.
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 1 המלאה (פרק 1: מבוא למערכות הפעלה)** עבור אפליקציית המובייל שלנו, ולייצר את קובץ הפלט `ch01_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100% (אפס השמטות!)
חפש וקרא ב-Google Drive את הקבצים הבאים מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`) ותיקיית הפרויקט (`19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`):
1. `chapter_1.html` (File ID: `1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL`) — קובץ המקור המלא של פרק 1.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — פרק 1 המלא ("פרק 1: מבוא למערכות הפעלה", תתי-פרקים 1.1 עד 1.7).
3. `american_question.html` (File ID: `1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (File ID: `1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת עקרונות ודוגמאות משאלות מבחן של פרק 1.

### 2. מה קיים כרגע ומה הבעיה שעליך לפתור
כרגע בקובץ הקווסט של פרק 1 (`ch01_intro.quest.json`) יש רק תקצירים קצרים ובסוף הפרק יש `bossRaid` שמבוסס על `questionIds` של שאלות אמריקאיות.
עליך להחליף זאת ב-**7 תתי-פרקים מלאים לחלוטין** המכילים 100% מהחומר של פרק 1 בשפה קלילה, בהירה ומותאמת לסמארטפון, עם חישוב זמן קריאה אמיתי לכל תת-פרק, מיקרו-סימולציה על רקע לבן (`#ffffff`) בכל תת-פרק, ו-**משחק סיום פרק מלא וייחודי (ללא שאלות אמריקאיות)**.

### 3. פירוט 7 תתי-הפרקים שעליך לכתוב במלואם (1.1 עד 1.7)
עבור כל אחד מ-7 תתי-הפרקים הבאים, כתוב את כל התוכן ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`):
* **תת-פרק 1.1: מהי מערכת הפעלה?**
  * שני התפקידים המרכזיים: (א) מכונה מורחבת / הפשטה (Extended Machine / Abstraction) — הסתרת סיבוכיות החומרה ומתן ממשק אחיד (כמו קבצים במקום סקטורים בדיסק); (ב) מנהל משאבים (Resource Manager) — ריבוי (Multiplexing) בממד הזמן (Time Multiplexing — כמו המעבד והמדפסת) ובממד המקום (Space Multiplexing — כמו הזיכרון הראשי והדיסק).
  * מיקרו-סימולציה (`#ffffff`): סימולטור ויזואלי של Time Multiplexing מול Space Multiplexing בין 3 אפליקציות שרצות במקביל על סמארטפון.
* **תת-פרק 1.2: היסטוריה והתפתחות של מערכות הפעלה (4 הדורות)**
  * דור ראשון (1945–1955): שפופרות ריק ולוחות תקעים ללא מערכת הפעלה; דור שני (1955–1965): טרנזיסטורים ומערכות אצווה (Batch Systems, FMS, IBM 1401/7094); דור שלישי (1965–1980): מעגלים משולבים (IC), IBM/360, המצאת ה-Multiprogramming (ניצול המעבד בזמן המתנה ל-I/O), Spooling, מערכות Timesharing (CTSS, MULTICS) ולידת UNIX; דור רביעי (1980–היום): מחשבים אישיים, מערכות הפעלה רשתיות ומבוזרות, ומערכות מובייל (Android/iOS).
  * מיקרו-סימולציה (`#ffffff`): השוואת ניצולת מעבד (CPU Utilization) בין מערכת סדרתית (Batch) לבין Multiprogramming כשיש השהיות I/O.
* **תת-פרק 1.3: סקירת חומרה רלוונטית (מבנה המעבד, זיכרון ופסיקות)**
  * מחזור Fetch-Decode-Execute, אוגרים מיוחדים: מונה התוכנית (`PC`), מצביע המחסנית (`SP`), אוגר מילת מצב התוכנית (`PSW` — כולל ביט ה-Mode: `0` = User Mode, `1` = Kernel Mode, ביטי תנאי וביט איפשור פסיקות).
  * צינור עיבוד (Pipeline) ומעבדים סופר-סקלריים, היררכיית הזיכרון (אוגרים → Cache L1/L2/L3 → RAM → SSD/HDD), תפקיד ה-MMU, ומנגנון הפסיקות (Interrupt Controller, וקטור פסיקות, שמירת `PC` ו-`PSW` על המחסנית).
  * מיקרו-סימולציה (`#ffffff`): מסלול הטיפול בפסיקת חומרה (Interrupt) לעומת מלכודת תוכנה (Trap) צעד-אחר-צעד על אוגרי `PC`, `SP` ו-`PSW`.
* **תת-פרק 1.4: גן החיות של מערכות ההפעלה**
  * מערכות למחשבים מרכזיים (Mainframe), שרתים, מערכות מרובות מעבדים, מחשבים אישיים, מחשבי כף יד וסמארטפונים, מערכות משובצות מחשב (Embedded), מערכות זמן אמת קשיחות (Hard Real-Time) לעומת רכות (Soft Real-Time), ומערכות כרטיסים חכמים / חיישנים.
* **תת-פרק 1.5: מושגי יסוד במערכות הפעלה**
  * סקירה מושגית מחברת של תהליכים, מרחבי כתובות, קבצים, עץ ספריות, צינורות (Pipes), מעטפת (Shell) והרשאות.
* **תת-פרק 1.6: קריאות מערכת (System Calls)**
  * ההבדל בין פונקציית ספרייה (`printf`, `malloc`) לקריאת מערכת (`write`, `sbrk`, `fork`, `waitpid`, `execve`, `open`, `close`, `stat`, `mkdir`, `mount`).
  * 11 השלבים המדויקים של ביצוע קריאת מערכת `read(fd, buffer, nbytes)` מהדחיפה למחסנית ב-User Space, דרך פקודת `TRAP`, טבלת הניתוב בקרנל, ביצוע הפעולה וחזרה ל-User Mode.
  * מיקרו-סימולציה (`#ffffff`): סימולטור 11 השלבים של קריאת מערכת `read(fd, buf, count)` עם מעקב חי אחרי המחסנית, האוגרים וביט ה-Mode ב-`PSW`.
* **תת-פרק 1.7: המבנה של מערכות הפעלה (ארכיטקטורות קרנל)**
  * מערכות מונוליטיות (הכל ב-Kernel Mode: תרשים 3 השכבות — נהלי שירות ראשיים, נהלי שירות, נהלי עזר), מערכות שכבות (THE, MULTICS Rings), מיקרו-קרנל (Microkernel — MINIX 3: מנגנון מינימלי בקרנל, דרייברים ושרתי קבצים ב-User Space, תקשורת בהודעות IPC ועמידות לקריסות), מודל לקוח-שרת, מכונות וירטואליות (VM/370, Exokernel) וקרנל היברידי/מודולרי (Linux LKMs, Windows).
  * מיקרו-סימולציה (`#ffffff`): השוואת מסלול קריסה של דרייבר קול בקרנל מונוליטי (Kernel Panic) לעומת מיקרו-קרנל (הפעלה מחדש של שרת הדרייבר ב-User Mode ללא הפלת המערכת).

### 4. משחק הסיום המלא של פרק 1 (`F01: Kernel Gatekeeper & Syscall Router`)
בנה מנוע משחק אינטראקטיבי מלא ב-JavaScript/HTML5 (ללא שאלות אמריקאיות!) הסוגר את פרק 1:
* **הרעיון המרכזי**: השחקן הוא יחידת הבקרה והניתוב של המעבד והקרנל. בכל גל (Wave) מגיעים אירועים חיים מתוכניות משתמש ומהחומרה, והשחקן צריך לתפעל את המערכת בזמן אמת:
  * **שלב 1 במשחק (The Dual-Mode Firewall)**: על המסך מופיע תור של הוראות מעבד ופעולות (`ADD R1, R2`, `IN AL, 0x60` קריאה ישירה מבקר מקלדת, `CLI` חסימת פסיקות, `MOV CR3, EAX` החלפת טבלת דפים, `SYSCALL #4 (write)`, `DIV R1, 0`). השחקן רואה את אוגר ה-`PSW` הנוכחי (`Mode Bit = 0` או `1`) וחייב לנתב כל פקודה ליעד הנכון: ביצוע ישיר ב-ALU, זריקת `General Protection Fault (Trap)` לקרנל (כי תהליך משתמש ניסה לבצע פקודה מיוחסת!), או מעבר חוקי ל-Kernel Mode דרך שער ה-Trap.
  * **שלב 2 במשחק (The 11-Step Syscall Assembler)**: תוכנית משתמש קראה ל-`count = read(fd, buffer, nbytes)`. השחקן צריך להרכיב ולהפעיל על לוח הזיכרון והאוגרים את רצף השלבים המדויק (דחיפת פרמטרים למחסנית → קריאה לפונקציית הספרייה → הצבת קוד קריאת המערכת באוגר → פקודת `TRAP` והיפוך ביט ה-Mode ל-1 → שימוש בטבלת המצביעים של ה-SysCall Handler → הפעלת דרייבר הדיסק והרדמת התהליך → החזרת הערך וניקוי המחסנית).
  * **שלב 3 במשחק (Kernel Architecture Crisis Simulator)**: השחקן מקבל 4 תרחישי מערכת אמת (למשל: מערכת בלימה ברכב אוטונומי שחייבת שרידות מפני באג בדרייבר רשת; שרת מסד נתונים עתיר ביצועים שרגיש לתקורת Context Switch של העברת הודעות; מערכת לינוקס שצריכה לטעון דרייבר USB בזמן ריצה) ומרכיב על גבי לוח השכבות (User Space מול Kernel Space) את הרכיבים (File System, Network Driver, Process Scheduler, IPC Manager) לארכיטקטורה המתאימה (Monolithic / Microkernel / Modular) תוך בדיקת מדדי Performance מול Fault Isolation.

### 5. פורמט הפלט המחייב
צור קובץ JSON תקני ומלא בשם `ch01_full_mobile_unit.bundle.json` (וגם דמו HTML עצמאי לבדיקה `ch01_preview.html`) הכולל את כל 7 תתי-הפרקים, חישוב המילים וזמן הקריאה המדויק של כל תת-פרק, 4 המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F01`.
```

---

## פרומפט 02 — פרק 2: מעבד, תהליכים, תהליכונים, סנכרון ותזמון (תוכן מלא 2.1–2.5 \+ משחק סיום F02)

העתק ושלח לסוכן 2:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 02) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)" של האוניברסיטה הפתוחה.
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 2 המלאה (פרק 2: מעבד, תהליכים, תהליכונים, סנכרון ותזמון)** עבור אפליקציית המובייל שלנו, ולייצר את קובץ הפלט `ch02_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100% (אפס השמטות!)
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_2.html` (File ID: `1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H`) — קובץ המקור המלא של פרק 2.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 2: מעבד ותהליכים" (תתי-פרקים 2.1 עד 2.5).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת תרחישי מבחנים על עצי `fork()`, תהליכונים, סמפורים ותזמון מעבד.

### 2. דגש מינוח מחייב
הקפד ב-100% להשתמש אך ורק במונח **תהליכונים** עבור Threads (לעולם אל תכתוב "חוטי ליבה" או "נימים").

### 3. פירוט 5 תתי-הפרקים המאסיביים שעליך לכתוב במלואם (2.1 עד 2.5)
עבור כל תת-פרק, כתוב את מלוא התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 2.1: מודל התהליכים (Processes)**
  * מהו תהליך לעומת תוכנית, 4 אירועי יצירת תהליך, `fork()` ב-UNIX (שכפול מרחב הכתובות, ערכי החזרה: `0` לבן, `PID` לאב, `-1` בשגיאה), `execve()`, `waitpid()`, תהליכי Zombie ותהליכי Orphan (אימוץ על ידי `init`/`systemd`).
  * דיאגרמת 5/3 מצבי התהליך (`Running`, `Ready`, `Blocked` וכל המעברים החוקיים והאסורים ביניהם!), מבנה טבלת התהליכים וה-`PCB` (שדות ניהול תהליך, ניהול זיכרון, ניהול קבצים), עלות החלפת הקשר (Context Switch), ומודל חישוב ניצולת מעבד במולטי-פרוגרמינג: $1 - p^n$.
  * מיקרו-סימולציה (`#ffffff`): סימולטור חי של עץ `fork()` + דיאגרמת מצבי התהליך שבה הלחיצה על אירועים (Timer Interrupt, `read()` מדיסק, סיום I/O) מעבירה תהליכים בין התורים ומעדכנת את ה-`PCB`.
* **תת-פרק 2.2: תהליכונים (Threads)**
  * למה צריך תהליכונים בתוך תהליך (שיתוף משאבים, יצירה מהירה פי 10–100, החלפת הקשר מהירה, ניצול ליבות מרובות).
  * טבלת השוואה מלאה למובייל: מה משותף לכל התהליכונים בתהליך (מרחב כתובות, קוד Text, משתנים גלובליים Data/BSS, ערימה Heap, קבצים פתוחים FDT, תהליכי בן, אותות) לעומת מה פרטי לכל תהליכון (מחסנית Stack משלו, מונה תוכנית `PC`, אוגרים, מצב ריצה).
  * **תהליכונים ברמת משתמש (ULT)** לעומת **תהליכונים ברמת גרעין (KLT)**: טבלת יתרונות וחסרונות מלאה (מהירות החלפה ללא Trap וגמישות תזמון ב-ULT לעומת חסימת כל התהליך בקריאת מערכת חוסמת וחוסר יכולת לרוץ במקביל על מספר ליבות; וההפך ב-KLT), מודלי מיפוי היברידיים (Multiplexing M:N), מימושי Pop-Up Threads ו-Scheduler Activations (Upcalls).
  * מיקרו-סימולציה (`#ffffff`): הדמיית ULT מול KLT בזמן ש-Thread A מבצע קריאת `read()` חוסמת מהרשת — מה קורה ל-Thread B בשני המודלים?
* **תת-פרק 2.3: תקשורת בין תהליכים (IPC) וסנכרון**
  * מרוץ תהליכונים (Race Condition — דוגמת מדפסת ה-Spooler והמונה המשותף), הגדרת הקטע הקריטי (Critical Section) ו-4 התנאים ההכרחיים לפתרון תקין (מניעה הדדית, אי-הנחה על מהירות/מספר מעבדים, תהליך מחוץ לקטע הקריטי לא חוסם אחרים, והמתנה חסומה / העדר הרעבה).
  * פתרונות בהמתנה פעילה (Busy Waiting): חסימת פסיקות (ולמה מסוכנת למשתמש ולא עובדת בריבוי מעבדים), משתני נעילה (ולמה כושלים), החלפה קפדנית (Strict Alternation — מפרה תנאי 3!), פתרון פטרסון (Peterson's Solution — ניתוח מלא של `interested[]` ו-`turn`), והוראות חומרה אטומיות (`TSL` ו-`XCHG`) + בעיית היפוך העדיפויות (Priority Inversion).
  * פרימיטיבים עם השהיה (`Sleep & Wakeup`), סמפורים של דייקסטרה (`down`/`P` ו-`up`/`V` אטומיים), מנעולי Mutex (ומנעולי Futex בלינוקס), מוניטורים (Monitors ומשתני תנאי `wait`/`signal` ב-Hoare לעומת Brinch Hansen/Mesa), העברת הודעות (`send`/`receive`) ומחסומים (Barriers).
* **תת-פרק 2.4: בעיות סנכרון קלאסיות**
  * **בעיית היצרן-צרכן וחוצץ חסום (Bounded Buffer)**: מדוע `Sleep/Wakeup` נאיבי נכשל (אובדן ה-Wakeup), הפתרון המלא עם 3 סמפורים (`mutex = 1`, `empty = N`, `full = 0`), ולמה סדר הקריאות `down(&empty)` לפני `down(&mutex)` הוא קריטי (היפוך הסדר גורם ל-Deadlock!).
  * **בעיית הפילוסופים הסועדים (Dining Philosophers)**: מדוע הרמת מזלג שמאל ואז ימין גורמת ל-Deadlock ו-Livelock, והפתרון של Tanenbaum עם מערך מצבים (`THINKING`, `HUNGRY`, `EATING`) וסמפור פרטי לכל פילוסוף.
  * **בעיית הקוראים והכותבים (Readers-Writers)**: מימוש עם מונה קוראים `rc`, סמפור `mutex` להגנה על `rc` וסמפור `db` לגישה למסד הנתונים, והתמודדות עם הרעבת כותבים.
  * מיקרו-סימולציה (`#ffffff`): סימולטור Bounded Buffer אינטראקטיבי שבו השחקן מריץ צעד-אחר-צעד את היצרן והצרכן ורואה מה קורה כשמחליפים בטעות בין `down(&mutex)` ל-`down(&empty)`.
* **תת-פרק 2.5: תזמון מעבד (CPU Scheduling)**
  * תהליכים מוגבלי חישוב (CPU-Bound) מול מוגבלי קלט/פלט (I/O-Bound), מתי מתקבלות החלטות תזמון, תזמון לא-מפקיע (Non-Preemptive) מול מפקיע (Preemptive), ומדדי ביצועים לפי סוג המערכת (Throughput, Turnaround Time, Waiting Time, Response Time, קוונטום $q$ מול תקורת Context Switch).
  * כל אלגוריתמי התזמון במלואם: **FCFS** (ואפקט השיירה Convoy Effect), **SJF** ו-**SRTF** (כולל הוכחת אופטימליות לזמן סבב ממוצע ונוסחת שיעור אקספוננציאלי $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$), **Round Robin** (בחירת אורך הקוונטום $q$), **Priority Scheduling** ו-Aging, **Multiple Queues (CTSS)** עם הכפלת קוונטום, **Shortest Process Next**, **Guaranteed Scheduling**, **Lottery Scheduling**, **Fair-Share Scheduling**, ותזמון מערכות זמן אמת (**RMS** סטטי עם $\sum \frac{C_i}{P_i} \le n(2^{1/n}-1)$ מול **EDF** דינמי עם $\sum \frac{C_i}{P_i} \le 1$) + תזמון **תהליכונים** ב-ULT מול KLT.

### 4. משחק הסיום המלא של פרק 2 (`F02: Dispatcher & Concurrency Commander`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The Gantt Timeline Architect)**: השחקן מקבל טבלת תהליכים עם זמני הגעה (`Arrival`) וזמני ריצה (`Burst`), וצריך לבנות על ציר זמן אינטראקטיבי במגע את שיבוץ המעבד תחת FCFS, SRTF ו-Round Robin ($q=3$), תוך חישוב חי של Turnaround Time ו-Waiting Time ועמידה ביעד SLA של המערכת.
* **שלב 2 במשחק (The Race Condition & Deadlock Bug-Fixer)**: על המסך מוצג קוד C של יצרן-צרכן ושל הפילוסופים הסועדים עם חריצים ריקים לפקודות `down()` ו-`up()`. השחקן משבץ את הסמפורים ומריץ "בדיקת ריסוק מקבילית" (Stress Test של 2 מעבדים) שבודקת אם שני **תהליכונים** נכנסו יחד לקטע הקריטי או נתקעו ב-Deadlock.
* **שלב 3 במשחק (Real-Time EDF/RMS Emergency Control)**: מערכת בקרת טיסה מקבלת משימות מחזוריות $(C_i, P_i)$. השחקן צריך לבדוק האם המערכת ניתנת לתזמון תחת RMS ותחת EDF ולתזמן את המשימות על ציר הזמן מבלי לפספס אף Deadline.

### 5. פורמט הפלט המחייב
צור קובץ `ch02_full_mobile_unit.bundle.json` (ודמו `ch02_preview.html`) הכולל את כל 5 תתי-הפרקים במלואם, חישובי זמן הקריאה המדויקים, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F02`.
```

---

## פרומפט 03 — פרק 3: ניהול זיכרון ודפדוף (תוכן מלא 3.1–3.6 \+ משחק סיום F03)

העתק ושלח לסוכן 3:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 03) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 3 המלאה (פרק 3: ניהול זיכרון ודפדוף)** ולייצר את `ch03_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_3.html` (File ID: `1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej`) — קובץ המקור המלא של פרק 3.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 3: ניהול זיכרון" (תתי-פרקים 3.1 עד 3.6).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת תרגילי חישוב כתובות, טבלאות דפים דו-רמתיות ואלגוריתמי החלפת דפים.

### 2. פירוט 6 תתי-הפרקים שעליך לכתוב במלואם (3.1 עד 3.6)
כתוב את כל התוכן בשפה קלילה, בהירה ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 3.1: ניהול זיכרון בסיסי והחלפה (Swapping)**
  * מערכות ללא הפשטה, בעיית הרלוקציה והגנת הזיכרון, אוגרי `Base` ו-`Limit`, החלפה (Swapping) ודחיסת זיכרון (Memory Compaction), ניהול זיכרון פנוי באמצעות **מפת סיביות (Bitmaps)** לעומת **רשימות מקושרות (Linked Lists)**, וכל אלגוריתמי ההקצאה הרציפה: First Fit, Next Fit, Best Fit (ומדוע מייצר חורים זעירים בלתי שמישים!), Worst Fit ו-Quick Fit.
  * מיקרו-סימולציה (`#ffffff`): סימולטור הקצאת בלוקים בזיכרון רציף המשווה בין First Fit ל-Best Fit ומדגים שברור חיצוני (External Fragmentation).
* **תת-פרק 3.2: זיכרון וירטואלי, דפדוף (Paging) ו-Copy-On-Write (COW)**
  * הפרדת מרחב כתובות וירטואלי מפיזי, תפקיד ה-MMU, חלוקה לדפים (Pages) ולמסגרות דף (Page Frames), חלוקת כתובת לוגית למספר דף $p$ ולהיסט $d$ (Offset), מבנה רשומת טבלת דפים (PTE: מספר מסגרת, ביט `Present/Absent`, ביטי `Protection` R/W/X, ביט `Modified/Dirty`, ביט `Referenced`, וביט `Caching Disabled`).
  * **מנגנון העתקה בעת כתיבה (Copy-On-Write - COW)**: איך `fork()` משכפל רק את טבלת הדפים ומסמן דפים כ-`Read-Only`, ואיך ניסיון כתיבה מפעיל `Page Fault` שמשכפל אך ורק את הדף הספציפי שנכתב אליו.
  * מיקרו-סימולציה (`#ffffff`): סימולטור חי של תרגום כתובת וירטואלית 16-ביט לכתובת פיזית דרך ה-MMU + הדמיית `fork()` עם COW.
* **תת-פרק 3.3: מבני טבלאות דפים ומנגנוני האצה**
  * שתי הבעיות הקריטיות בדפדוף: גודל טבלת הדפים וזמן המיפוי.
  * **TLB (Translation Lookaside Buffer)**: מטמון אסוציאטיבי בחומרה, TLB Hit מול Soft Miss מול Hard Miss (Page Fault), ונוסחת חישוב זמן גישה אפקטיבי (EAT).
  * **טבלאות דפים מרובות רמות (Multi-Level Page Tables)**: דוגמת 32-ביט ($10 + 10 + 12$ ביטים) ומדוע חוסכת עשרות מגה-בייטים של PTEs עבור אזורי זיכרון לא מנוצלים בין ה-Heap ל-Stack.
  * **טבלאות דפים הפוכות (Inverted Page Tables)**: רשומה אחת לכל מסגרת פיזית ב-RAM במקום לכל דף וירטואלי (קריטי ב-64-ביט!) ושימוש בטבלת גיבוב (Hash Table) + TLB להאצת החיפוש.
* **תת-פרק 3.4: אלגוריתמים להחלפת דפים (Page Replacement Algorithms)**
  * הסבר מלא, מעמיק ומדויק של כל 10 האלגוריתמים בקורס:
    1. **OPT (האלגוריתם האופטימלי)** — החלפת הדף שהשימוש הבא בו הוא הרחוק ביותר בעתיד (מדד ייחוס תיאורטי).
    2. **NRU (Not Recently Used)** — חלוקה ל-4 מחלקות (0 עד 3) לפי ביטי $(R, M)$ ואיפוס מחזורי של $R$.
    3. **FIFO** — תור כניסה ו**אנומליית בלאדי (Belady's Anomaly)** (הוספת מסגרות מגדילה את מספר ה-Page Faults!).
    4. **Second Chance (הזדמנות שנייה)** — בדיקת ביט $R$ של הדף הוותיק ביותר; אם $R=1$ מאפסים ל-$0$ ומעבירים לסוף התור.
    5. **Clock (אלגוריתם השעון)** — מימוש Second Chance ברשימה מעגלית עם מחוג (ללא העברת צמתים).
    6. **LRU (Least Recently Used)** — החלפת הדף שלא נעשה בו שימוש הזמן הארוך ביותר, ומימושי חומרה (מונה 64-ביט או מטריצת $n \times n$ ביטים).
    7. **NFU (Not Frequently Used) ואלגוריתם ההזדקנות (Aging)** — סימולציית LRU בתוכנה באמצעות הזזה ימינה (`>> 1`) והוספת ביט $R$ לביט השמאלי ביותר (MSB) בכל תקתוק שעון!
    8. **מודל קבוצת העבודה (Working Set Model)** — עקרון המקומיות, $W(k, t)$ או $W(\tau, t)$, ודפדוף מראש (Prepaging).
    9. **WSClock** — השילוב המנצח בין Clock ל-Working Set (בדיקת $R$, בדיקת גיל $> \tau$ ובדיקת $M$ לכתיבה אסינכרונית לדיסק).
* **תת-פרק 3.5: סוגיות עיצוב במערכות דפדוף**
  * מדיניות הקצאה מקומית (Local) מול גלובלית (Global), בקרת עומס והשתוללות דפדוף (**Thrashing** + אלגוריתם PFF - Page Fault Frequency), בחירת גודל דף (שברור פנימי מול גודל טבלת הדפים ונוסחת גודל דף אופטימלי $p = \sqrt{2se}$), מרחבי הוראות ונתונים נפרדים (I-Space / D-Space), דפים משותפים, נעילת דפים בזיכרון (Pinning עבור באפרים של DMA!), מרחב ההחלפה (Swap Area) ומנגנון הפרדת מדיניות ממנגנון בטיפול ב-Page Fault.
* **תת-פרק 3.6: סגמנטציה (Segmentation)**
  * מרחב כתובות חד-ממדי מול רב-ממדי (טבלת סמלים, מחסנית, קוד שגדלים בנפרד), שברור חיצוני (Checkerboarding), טבלת השוואה מלאה בין דפדוף לסגמנטציה, ושילוב סגמנטציה עם דפדוף (MULTICS ו-Intel x86: `LDT`/`GDT`, Selector, Descriptor ודפדוף דו-רמתי).

### 3. משחק הסיום המלא של פרק 3 (`F03: MMU Translator & Clock Hand Defender`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The 32-Bit MMU Pipeline)**: השחקן מקבל כתובות וירטואליות בהקסדצימלית/בינארית, מפרק אותן ל-`PT1 | PT2 | Offset`, בודק את ה-TLB, מנווט בטבלת הדפים הדו-רמתית ומחשב את הכתובת הפיזית ואת ה-EAT.
* **שלב 2 במשחק (Aging Register & Belady Lab)**: השחקן מפעיל את אלגוריתם ה-**Aging** על אוגרי 8-ביט של 4 דפים לאורך 5 תקתוקי שעון (מבצע Shift Right ומזריק את ביט $R$ ל-MSB) ובוחר את הדף המפונה, ולאחר מכן מפעיל סימולציית FIFO/LRU/OPT על מחרוזת התייחסויות חיה.
* **שלב 3 במשחק (The WSClock Wheel Master)**: על המסך מוצג גלגל ה-**WSClock** עם 6 מסגרות דף, זמן וירטואלי נוכחי $T = 2200$, פרמטר $\tau = 400$, וביטי $(R, M)$ לכל מסגרת. מתרחש Page Fault והשחקן מסובב את מחוג השעון ומבצע את הפעולה המדויקת על כל מסגרת (איפוס $R$, תזמון כתיבה לדיסק עבור דף מלוכלך שגילו $> \tau$, או פינוי מיידי של דף נקי שגילו $> \tau$).

### 4. פורמט הפלט המחייב
צור קובץ `ch03_full_mobile_unit.bundle.json` (ודמו `ch03_preview.html`) הכולל את כל 6 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F03`.
```

---

## פרומפט 04 — פרק 4: מערכות קבצים (תוכן מלא 4.1–4.5 \+ משחק סיום F04)

העתק ושלח לסוכן 4:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 04) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 4 המלאה (פרק 4: מערכות קבצים)** ולייצר את `ch04_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_4.html` (File ID: `1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D`) — קובץ המקור המלא של פרק 4.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 4: מערכות קבצים" (תתי-פרקים 4.1 עד 4.5).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת תרגילי חישוב גודל קובץ מקסימלי ב-Inode, קישורים קשיחים מול סמליים ומסלול חיפוש ספריות.

### 2. פירוט 5 תתי-הפרקים שעליך לכתוב במלואם (4.1 עד 4.5)
כתוב את כל התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 4.1: קבצים וספריות (Files and Directories)**
  * שמות קבצים וסיומות, מבני קבצים (זרם בתים חסר מבנה ב-UNIX/Windows, רשומות באורך קבוע, עץ מפתחות), סוגי קבצים (רגילים, ספריות, קבצים מיוחדים תוויים Character Special Files ובלוקיים Block Special Files), קבצי ASCII לעומת בינאריים (ומבנה קובץ הרצה: Header, Text, Data, Relocation Bits, Symbol Table + מספר הקסם Magic Number), גישה סדרתית מול אקראית (`seek`), תכונות קובץ (Metadata), קריאות מערכת לקבצים (`create`, `open`, `read`, `write`, `lseek`, `close`, `stat`) ומבנה מערכות ספריות היררכיות (נתיב מוחלט מול יחסי, `.` ו-`..`).
* **תת-פרק 4.2: מימוש קבצים והקצאת בלוקים (File Implementation)**
  * פריסת הדיסק (MBR, טבלת מחיצות, Boot Block, Superblock, ניהול שטח פנוי, Inodes, ספריית שורש, קבצים וספריות).
  * 4 שיטות הקצאת בלוקים לקובץ עם כל היתרונות והחסרונות:
    1. **הקצאה רציפה (Contiguous Allocation)** — מהירה מאוד ומצוינת ל-CD-ROM/DVD, אך סובלת משברור חיצוני כשהקבצים גדלים/נמחקים.
    2. **רשימה מקושרת של בלוקים (Linked List Allocation)** — אין שברור חיצוני, אך גישה אקראית איטית מאוד בגלל סריקת מצביעים בדיסק, והמצביע גוזל בתים כך שגודל הנתונים בבלוק אינו חזקה של 2.
    3. **טבלת הקצאת קבצים בזיכרון (FAT - File Allocation Table)** — הוצאת כל המצביעים לטבלה ב-RAM: גישה אקראית מהירה ובלוק מלא לנתונים, אך הטבלה כולה חייבת לשבת ב-RAM וגודלה גדל ליניארית עם גודל הדיסק!
    4. **צמתי מידע (i-nodes)** — ב-RAM נמצאים רק ה-Inodes של קבצים פתוחים! מבנה ה-Inode ב-UNIX (תכונות + מצביעים ישירים Direct Blocks + מצביע עקיף יחיד Single Indirect + עקיף כפול Double Indirect + עקיף משולש Triple Indirect) ונוסחת חישוב גודל הקובץ המקסימלי.
* **תת-פרק 4.3: מימוש ספריות וקבצים משותפים (Directory Implementation & Shared Files)**
  * מבנה רשומת ספרייה (ב-MS-DOS לעומת UNIX שבה רשומת ספרייה היא רק `שם קובץ + מספר i-node`), טיפול בשמות קבצים ארוכים (אורך קבוע לעומת Heap בתוך בלוק הספרייה), והאצת חיפוש בספריות גדולות באמצעות Hash Table.
  * **קבצים משותפים (Shared Files)**: הפיכת עץ הספריות ל-DAG, וההשוואה המלאה בין:
    * **קישור קשיח (Hard Link — `ln`)**: שתי רשומות ספרייה המצביעות לאותו מספר `i-node` ומונות במונה הקישורים (`Link Count`). בעיית הבעלות/מכסה במחיקה חלקית ומדוע אי אפשר ליצור Hard Link בין מחיצות/דיסקים שונים.
    * **קישור סמלי (Symbolic/Soft Link — `ln -s`)**: קובץ חדש מסוג `LINK` עם `i-node` משלו המכיל את מחרוזת הנתיב לקובץ היעד. פותר חציית דיסקים ורשת, אך דורש גישות דיסק נוספות ויוצר Dangling Link כשקובץ המקור נמחק.
  * כל השלבים של פתיחת הקובץ `/usr/ast/mbox` ב-UNIX דרך `i-node 1` (השורש) → בלוק ספריית `/` → `i-node 6` (`usr`) → בלוק ספריית `/usr` → `i-node 26` (`ast`) → בלוק ספריית `/usr/ast` → `i-node 60` (`mbox`).
* **תת-פרק 4.4: ניהול שטח הדיסק (Disk Space Management)**
  * בחירת גודל בלוק (ניצולת שטח לעומת קצב העברת נתונים), מעקב אחר בלוקים פנויים באמצעות **רשימה מקושרת של בלוקים המחזיקה מספרי בלוקים פנויים** (ומניעת Thrashing של בלוק הרשימה באמצעות פיצול לבלוק חצי-מלא!) לעומת **מפת סיביות (Bitmap)**, ומכסות דיסק (Disk Quotas: רכות Soft Limits וקשיחות Hard Limits על בלוקים ועל Inodes).
* **תת-פרק 4.5: אמינות וביצועים של מערכות קבצים (Reliability and Performance)**
  * גיבויים (פיזי מול לוגי, Incremental Dumps וסימון ספריות שהשתנו), עקביות מערכת הקבצים ובדיקת `fsck` (בדיקת בלוקים עם שני מונים לטיפול בבלוק חסר או בלוק משוכפל בשני קבצים, ובדיקת מונה הקישורים של Inodes), **מערכות קבצים מתעדות (Journaling File Systems — ext3/ext4/NTFS)** ופעולות אידמפוטנטיות (Idempotent), **מטמון הבלוקים (Buffer Cache)** (רשימת LRU דו-כיוונית + Hash Table, טיפול בבלוקים קריטיים כמו Inodes, `sync` ו-Write-Through), הפחתת תנועות זרוע הדיסק (Block Read Ahead, קבוצות צילינדרים Cylinder Groups ב-FFS והצבת Inodes באמצע הדיסק), ומערכות קבצים במבנה יומן (**LFS - Log-Structured File System** וטבלת ה-i-node Map).

### 3. משחק הסיום המלא של פרק 4 (`F04: Inode Pointer & File Table Detective`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The UNIX Path & Inode Resolver)**: השחקן מקבל פקודה כגון `open("/usr/ast/mbox", O_RDONLY)` וטבלאות Inodes ובלוקי דיסק אמיתיים על המסך, וצריך לצעוד ידנית מבלוק לבלוק כדי לאתר את ה-Inode הסופי ולחשב לאיזה מצביע (Direct / Single Indirect / Double Indirect) שייך בת מסוים בקובץ (למשל בת בכתובת `50,000` כשגודל בלוק הוא 4KB וגודל מצביע 4B).
* **שלב 2 במשחק (FDT / SFT / Inode & Links Puzzle)**: שני תהליכים מבצעים `fork()`, `dup2(fd1, fd2)`, `lseek()` ויצירת Hard Link ו-Soft Link. השחקן מחבר את החיצים בין טבלת המצביעים של התהליך (`FDT`), טבלת הקבצים הפתוחים של המערכת (`SFT` המחזיקה את ה-File Offset!) וטבלת ה-`Inode`, ומחשב מה יקרא כל תהליך ומה יהיה ה-`Link Count` אחרי `unlink()`.
* **שלב 3 במשחק (`fsck` Crash Recovery Surgeon)**: הדיסק קרס באמצע כתיבה! השחקן רואה את וקטורי הבלוקים בשימוש והבלוקים הפנויים ואת מוני הקישורים של ה-Inodes, מזהה אילו בלוקים הם "יתומים" (Missing), אילו משוכפלים פעמיים (Duplicate), ואילו Inodes דורשים תיקון מונה קישורים, ומתקן את מערכת הקבצים למצב עקבי.

### 4. פורמט הפלט המחייב
צור קובץ `ch04_full_mobile_unit.bundle.json` (ודמו `ch04_preview.html`) הכולל את כל 5 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F04`.
```

---

## פרומפט 05 — פרק 5: קלט/פלט (I/O) ודיסקים (תוכן מלא 5.1–5.5 \+ משחק סיום F05)

העתק ושלח לסוכן 5:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 05) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 5 המלאה (פרק 5: קלט/פלט ודיסקים)** ולייצר את `ch05_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_5.html` (File ID: `1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq`) — קובץ המקור המלא של פרק 5.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 5: קלט/פלט (I/O)" (תתי-פרקים 5.1 עד 5.5).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת תרגילי תזמון זרוע דיסק, DMA ו-RAID.

### 2. פירוט 5 תתי-הפרקים שעליך לכתוב במלואם (5.1 עד 5.5)
כתוב את כל התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 5.1: עקרונות חומרת קלט/פלט**
  * התקני בלוקים (Block Devices) מול התקני תווים (Character Devices), תפקיד בקרי ההתקנים (Device Controllers), תקשורת עם אוגרי הבקר: פורטים נפרדים (`IN`/`OUT`) לעומת **קלט/פלט ממופה זיכרון (Memory-Mapped I/O)** (יתרונות: כתיבה ב-C רגיל ללא אסמבלי, אין צורך במנגנון הגנה מיוחד מעבר לטבלת הדפים; חסרונות: חובת ביטול Caching על דפי ה-I/O וניהול שני אפיקים), **גישה ישירה לזיכרון (DMA - Direct Memory Access)** (מחזור העבודה המלא, גניבת מחזורים Cycle Stealing מול מצב פרץ Burst Mode, כתובות פיזיות מול וירטואליות ב-DMA), ופסיקות מדויקות (Precise Interrupts — 4 התנאים) מול לא-מדויקות.
* **תת-פרק 5.2: עקרונות תוכנת קלט/פלט**
  * מטרות תוכנת ה-I/O: אי-תלות בהתקן, מתן שמות אחיד (Uniform Naming), טיפול בשגיאות קרוב לחומרה, העברות סינכרוניות (חוסמות) מול אסינכרוניות (מונחות פסיקות), חציצה (Buffering: ללא באפר, באפר יחיד במרחב משתמש, באפר ב-Kernel ואז למשתמש, **חציצה כפולה Double Buffering** וחוצץ מעגלי Circular Buffer), והתקנים משותפים מול ייעודיים.
  * 3 שיטות לביצוע קלט/פלט וההשוואה ביניהן: **קלט/פלט מבוקר תוכנית (Programmed I/O / Polling / Busy Waiting)**, **קלט/פלט מונחה פסיקות (Interrupt-Driven I/O)**, ו-**קלט/פלט באמצעות DMA**.
* **תת-פרק 5.3: מודל 4 השכבות של תוכנת קלט/פלט**
  * פירוט מלא מלמטה למעלה ומלמעלה למטה: (1) שגרות טיפול בפסיקות (Interrupt Handlers — השכבה התחתונה ביותר), (2) מנהלי התקנים (Device Drivers — הקוד היחיד שמכיר את אוגרי הבקר הספציפי, דרישת ה-Reentrant ואיך מתבצע הרישום בקרנל), (3) תוכנת קלט/פלט בלתי תלויה בהתקן (Device-Independent I/O Software — ממשק אחיד, Buffer Cache, דיווח שגיאות), (4) תוכנת קלט/פלט במרחב המשתמש (User-Space I/O Software — ספריות כגון `printf` ודמוני **Spooling**).
* **תת-פרק 5.4: דיסקים מגנטיים, אלגוריתמי זרוע, מערכי RAID וכונני SSD**
  * גיאומטריית דיסק מגנטי (צילינדרים, מסלולים, סקטורים, Zone Bit Recording, גורם שזירה Interleaving ו-Cylinder Skew), 3 מרכיבי זמן הגישה לדיסק: **זמן חיפוש (Seek Time — הדומיננטי ביותר!)**, **זמן השהיית סיבוב (Rotational Delay)** ו**זמן העברה (Transfer Time)**.
  * אלגוריתמי תזמון זרוע הדיסק: **FCFS**, **SSF / SSTF (Shortest Seek Time First)** (והרעבת בקשות בקצוות), **האלגוריתם של המעלית (Elevator / SCAN / LOOK)** ו-**C-SCAN (One-Way Elevator)**.
  * טיפול בשגיאות (Sector Sparing מול Sector Shifting), וכל רמות **RAID 0 עד RAID 6** (פירוק לפסים Striping ב-RAID 0, שיקוף Mirroring ב-RAID 1, קוד המינג ב-RAID 2, ביט זוגיות ייעודי ב-RAID 3/4, **זוגיות מבוזרת באמצעות XOR ב-RAID 5**, וזוגיות כפולה ב-RAID 6).
  * **כונני SSD מול דיסקים מגנטיים (HDD)**: זיכרון NAND Flash, קריאה/כתיבה ברמת Page אך מחיקה ברמת Block בלבד, שכבת ה-**FTL (Flash Translation Layer)**, פיזור שחיקה (Wear Leveling), איסוף אשפה (Garbage Collection), פקודת `TRIM` ומערכות קבצים ייעודיות ל-Flash (כגון F2FS ו-LFS).
* **תת-פרק 5.5: שעונים וקוצבי זמן (Clocks & Timers)**
  * חומרת שעונים (תדר קו מתח מול גביש קוורץ עם מונה ואוגר החזקה במצב One-Shot או Square-Wave), ותוכנת השעון (ניהול שעה ותאריך, אכיפת קוונטום ריצה, Accounting, מימוש קריאת `alarm()`, קוצבי זמן Watchdog לצורכי הקרנל באמצעות רשימה ממוינת של הפרשי זמן, וביצוע Profiling).

### 3. משחק הסיום המלא של פרק 5 (`F05: Disk Arm Navigator & RAID/DMA Lab`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The Disk Arm Optimizer)**: על המסך מוצגת זרוע דיסק בצילינדר התחלתי (למשל `11`) ורשימת בקשות ממתינות (`1, 36, 16, 34, 9, 12`). השחקן מנווט את הזרוע במגע לפי אלגוריתם SSF ולפי אלגוריתם המעלית (SCAN/LOOK) ומשווה את סך תנועות הצילינדרים שנחסכו.
* **שלב 2 במשחק (RAID 5 XOR Disaster Recovery)**: מערך RAID 5 בן 4 דיסקים ספג קריסה של דיסק 2! השחקן רואה את הבלוקים הבינאריים ביתר הדיסקים ואת בלוקי הזוגיות המבוזרים ($P$), ומבצע שחזור חי באמצעות פעולת `XOR` כדי להציל את המידע שאבד.
* **שלב 3 במשחק (DMA vs Interrupt-Driven I/O Pipeline)**: השחקן מקנפג העברת קובץ מבקר הרשת ל-RAM דרך בקר ה-DMA (הגדרת כתובת פיזית נעולה ב-RAM, מונה בתים, פקודת התחלה, שחרור ה-CPU לעבודה אחרת עד פסיקת הסיום) ומונע באג של פינוי דף בזמן DMA (Pinning).

### 4. פורמט הפלט המחייב
צור קובץ `ch05_full_mobile_unit.bundle.json` (ודמו `ch05_preview.html`) הכולל את כל 5 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F05`.
```

---

## פרומפט 06 — פרק 6: קיפאון (Deadlock) (תוכן מלא 6.1–6.7 \+ משחק סיום F06)

העתק ושלח לסוכן 6:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 06) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 6 המלאה (פרק 6: קיפאון - Deadlock)** ולייצר את `ch06_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_6.html` (File ID: `1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-`) — קובץ המקור המלא של פרק 6.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 6: קיפאון (Deadlock)" (תתי-פרקים 6.1 עד 6.7).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת שאלות מבחן על אלגוריתם הבנקאי, מטריצות $C/R$ ותנאי קופמן.

### 2. פירוט 7 תתי-הפרקים שעליך לכתוב במלואם (6.1 עד 6.7)
כתוב את כל התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 6.1: משאבים (Resources)**
  * משאבים נפקעים (Preemptable — כמו זיכרון RAM) מול משאבים לא-נפקעים (Nonpreemptable — כמו צורב תקליטורים או מדפסת באמצע הדפסה), ורצף השימוש התקני במשאב (בקשה → שימוש → שחרור).
* **תת-פרק 6.2: הגדרת קיפאון, 4 תנאי קופמן וגרף הקצאת משאבים (RAG)**
  * ההגדרה הפורמלית של קיפאון, **4 התנאים ההכרחיים לקיפאון של קופמן (Coffman Conditions)**: (1) מניעה הדדית (Mutual Exclusion), (2) החזקה והמתנה (Hold and Wait), (3) אין הפקעה (No Preemption), (4) המתנה מעגלית (Circular Wait).
  * **מידול באמצעות גרפי משאבים (Resource Allocation Graphs - RAG)**: צמתי תהליכים (עיגולים) וצמתי משאבים (ריבועים), קשת ממשאב לתהליך (מוקצה) וקשת מתהליך למשאב (מבוקש), ומשמעות קיום מעגל בגרף (כשיש מופע יחיד לכל משאב: מעגל $\iff$ קיפאון; כשיש מספר מופעים: מעגל הוא תנאי הכרחי אך לא מספיק!).
* **תת-פרק 6.3: אסטרטגיות התמודדות ואלגוריתם בת היענה (The Ostrich Algorithm)**
  * 4 האסטרטגיות להתמודדות עם קיפאון, ומדוע UNIX ו-Windows בוחרות לא פעם באלגוריתם בת היענה (התעלמות מבעיות נדירות מאוד כאשר מחיר המניעה וההגבלות הקבועות על המשתמשים גבוה בהרבה ממחיר הנזק הנדיר).
* **תת-פרק 6.4: גילוי והתאוששות (Detection and Recovery)**
  * אלגוריתם גילוי קיפאון עם משאב יחיד מכל סוג (מציאת מעגלים בגרף ב-$O(n^2)$).
  * **אלגוריתם גילוי קיפאון עם מספר משאבים מכל סוג**: וקטור משאבים קיימים $E$ (Existing), וקטור משאבים פנויים $A$ (Available), מטריצת הקצאה נוכחית $C$ (Current Allocation), ומטריצת בקשות $R$ (Request), חוק שימור המשאבים $\sum_{i=1}^n C_{ij} + A_j = E_j$, והרצת האלגוריתם צעד-אחר-צעד (חיפוש תהליך לא מסומן שצרכיו $R_i \le A$, הוספת $C_i$ ל-$A$ וסימון התהליך).
  * מתי מריצים את האלגוריתם, ו-3 דרכי ההתאוששות מקיפאון (הפקעה, נסיגה לאחור באמצעות Checkpoints, או חיסול תהליכים — עדיפות לחיסול תהליכים שניתן להריץ מחדש ללא תופעות לוואי).
* **תת-פרק 6.5: התחמקות מקיפאון (Deadlock Avoidance) ואלגוריתם הבנקאי**
  * גרף מסלולי משאבים ואזורי חוסר בטיחות, **מצב בטוח (Safe State) לעומת מצב לא בטוח (Unsafe State)** — מדוע מצב לא בטוח **אינו** מצב קיפאון בהכרח (כי תהליך עשוי לשחרר משאבים לפני שידרוש את מלוא ה-Max שהצהיר עליו!).
  * **אלגוריתם הבנקאי של דייקסטרה (Banker's Algorithm)**: עבור משאב יחיד ועבור משאבים מרובים (מטריצות Max, Allocation, ו-$Need = Max - Allocation$), סימולציית הענקת הבקשה ובדיקה האם המצב החדש בטוח, ומדוע האלגוריתם מוגבל במערכות הפעלה כלליות (תהליכים לא יודעים מראש את ה-Max שלהם ומספר התהליכים דינמי).
* **תת-פרק 6.6: מניעת קיפאון (Deadlock Prevention)**
  * תקיפת כל אחד מ-4 תנאי קופמן:
    1. תקיפת מניעה הדדית (Spooling במקום גישה ישירה למדפסת).
    2. תקיפת החזקה והמתנה (דרישת כל המשאבים מראש או שחרור כל המשאבים המוחזקים לפני בקשה חדשה).
    3. תקיפת אי-הפקעה (וירטואליזציה של המשאב).
    4. **תקיפת ההמתנה המעגלית (המעשית ביותר!)**: מספור גלובלי של כל המשאבים וחוק ברזל שמתיר לתהליך לבקש משאבים **אך ורק בסדר מספרי עולה מונוטונית** ($j > i$), עם ההוכחה מדוע חוק זה מונע מעגל ב-100%.
* **תת-פרק 6.7: נושאים נוספים (קיפאון דו-שלבי, קיפאון תקשורת, Livelock והרעבה)**
  * נעילה דו-שלבית (Two-Phase Locking) במסדי נתונים, קיפאון תקשורת ברשתות (חנק באפרים לעומת קיפאון משאבים), **קיפאון חי (Livelock)** (תהליכים משנים מצב וצורכים CPU אך לא מתקדמים — כמו שני אנשים במסדרון או `fork()` כשטבלת התהליכים מלאה), ו**הרעבה (Starvation)** ופתרונה באמצעות FCFS/Aging.

### 3. משחק הסיום המלא של פרק 6 (`F06: Banker's Safe-State Vault & RAG Breaker`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The RAG Cycle Hunter)**: השחקן מקבל גרפי הקצאת משאבים (עם מופע יחיד ועם מספר מופעים למשאב), מזהה האם קיים מעגל והאם המעגל גורם לקיפאון אמיתי או שניתן לשחרר תהליך שמחזיק מופע שני, ושובר את הקיפאון במינימום עלות.
* **שלב 2 במשחק (The Banker's Live Decision Desk)**: השחקן יושב על כסא הבנקאי מול 5 תהליכים ($P_0 \dots P_4$) ו-3 סוגי משאבים ($A, B, C$). תהליך מבקש וקטור משאבים חדש: השחקן מבצע הקצאה מדומה, ומחפש סדר הרצה בטוח (למשל $\langle P_1, P_3, P_4, P_0, P_2 \rangle$) תוך עדכון חי של וקטור ה-`Work/Available`. אם הבקשה מובילה למצב Unsafe — השחקן חייב לדחות/להשהות אותה!
* **שלב 3 במשחק (Resource Ordering Architect)**: השחקן מתקן קוד של 3 **תהליכונים** שמבצעים העברות בנקאיות וננעלים ב-Deadlock על ידי אכיפת מספור משאבים עולה (`lock(min(acct1, acct2))` ואז `lock(max(acct1, acct2))`).

### 4. פורמט הפלט המחייב
צור קובץ `ch06_full_mobile_unit.bundle.json` (ודמו `ch06_preview.html`) הכולל את כל 7 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F06`.
```

---

## פרומפט 07 — פרק 7: וירטואליזציה וענן (תוכן מלא 7.1–7.10 \+ משחק סיום F07)

העתק ושלח לסוכן 7:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 07) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 7 המלאה (פרק 7: וירטואליזציה וענן)** ולייצר את `ch07_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_7.html` (File ID: `1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt`) — קובץ המקור המלא של פרק 7.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 7: וירטואליזציה וענן" (תתי-פרקים 7.1 עד 7.10).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת שאלות מבחן על משפט Popek-Goldberg, Shadow Page Tables מול EPT, ו-Ballooning.

### 2. פירוט 10 תתי-הפרקים שעליך לכתוב במלואם (7.1 עד 7.10)
כתוב את כל התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 7.1: מוטיבציה ושימושים של וירטואליזציה** — איחוד שרתים (Server Consolidation), בידוד תקלות ואבטחה, הרצת מערכות הפעלה שונות (Legacy), בדיקות תוכנה וניידות (Live Migration).
* **תת-פרק 7.2: דרישות חומרה ומודל Popek-Goldberg** — טבעות ההגנה ב-x86 (Ring 0 עד Ring 3), מנגנון **Trap-and-Emulate (לכוד וחקה)** ודה-פריבילגיה של מערכת ההפעלה האורחת ל-Ring 1/3, ההבחנה הקריטית בין **פקודות מיוחסות (Privileged Instructions — זורקות Trap מחוץ ל-Ring 0)** לבין **פקודות רגישות (Sensitive Instructions)**, **משפט Popek ו-Goldberg (1974)** (ארכיטקטורה ניתנת לווירטואליזציה אם ורק אם קבוצת הפקודות הרגישות היא תת-קבוצה של קבוצת הפקודות המיוחסות!), ומדוע x86 הקלאסית נכשלה במבחן זה (למשל פקודת `POPF` שנכשלת בשקט ב-Ring 3 בלי לזרוק Trap!).
* **תת-פרק 7.3: טיפוסי Hypervisor (Type 1 מול Type 2)** — השוואה מלאה בין Type 1 (Bare-Metal, רץ ישירות על החומרה ב-Ring 0, כגון VMware ESXi, Xen, KVM) לבין Type 2 (Hosted, רץ כתהליך מעל מערכת הפעלה מארחת כגון VirtualBox ו-VMware Workstation, ומשתמש ב-Kernel Driver לביצועים).
* **תת-פרק 7.4: וירטואליזציה יעילה: תרגום בינארי (BT) לעומת סיוע חומרה (VT-x / AMD-V)** — איך תרגום בינארי דינמי סורק בלוקי קוד של הגרעין האורח ומחליף פקודות רגישות בקריאות ל-Hypervisor (למה הוא לעיתים מהיר מ-Trap-and-Emulate בזכות מניעת מלכודות יקרות!), ואיך תמיכת החומרה של אינטל (`VT-x`) ו-AMD (`AMD-V`) מוסיפה ציר מצבים חדש: **VMX Root Mode** (ל-Hypervisor) מול **VMX Non-Root Mode** (לאורחת, כך שהגרעין האורח רץ ב-Ring 0 של עצמו ורק פעולות רגישות גורמות ל-**VM Exit** ולשמירת מצב ב-**VMCS**).
* **תת-פרק 7.5: פרא-וירטואליזציה (Paravirtualization)** — וירטואליזציה מלאה לעומת פרא-וירטואליזציה (שינוי קוד המקור של מערכת ההפעלה האורחת כך שבמקום לבצע פקודות רגישות היא מבצעת **Hypercalls** ישירות ל-Hypervisor, וממשק `VMI` / `virtio`).
* **תת-פרק 7.6: וירטואליזציה של זיכרון (GVA → GPA → HPA, Shadow Page Tables, EPT ו-Ballooning)** — 3 שכבות הכתובות (וירטואלית של האורח `GVA`, פיזית של האורח `GPA`, פיזית של המארח `HPA`), שני הפתרונות למיפוי דו-שלבי:
  1. **טבלאות דפים מוצללות (Shadow Page Tables)** — ה-Hypervisor מתחזק טבלה המאחדת `GVA → HPA` ישירות עבור ה-MMU, מסמן את טבלאות הדפים של האורחת כ-`Read-Only` כדי לתפוס כל שינוי באמצעות Page Fault (יקר מאוד ב-VM Exits!).
  2. **דפדוף מקונן בחומרה (EPT של אינטל / NPT של AMD)** — ה-MMU עצמו מטייל בשתי טבלאות הדפים בחומרה ללא מעורבות ה-Hypervisor (אפס VM Exits בעדכון טבלת דפים, אך יקר מאוד כשיש TLB Miss כי נדרש טיול דו-ממדי $m \times n$ בזיכרון!).
  * הקצאת יתר של זיכרון (Memory Overcommitment), **דרייבר הבלון (Balloon Driver)** (איך ה-Hypervisor מבקש מדרייבר הבלון בתוך האורחת "להתנפח", לתפוס דפי זיכרון ולנעול אותם ב-Pinning כך שהאורחת עצמה תבחר אילו דפים שלה לפנות לדיסק, ואז ה-Hypervisor לוקח את המסגרות הפיזיות!), ואיחוד דפים זהים (**KSM / Content-Based Page Sharing** עם גיבוב ו-COW).
* **תת-פרק 7.7: וירטואליזציה של קלט/פלט (I/O)** — אמולציית התקנים מלאה, דרייברים וירטואליים ב-Split-Driver (Front-End באורחת מול Back-End במארחת / `Dom0`), שיוך ישיר של התקן פיזי (`Device Passthrough` בעזרת **IOMMU / VT-d** שמתרגם כתובות DMA מ-`GPA` ל-`HPA`), ו-**SR-IOV** (התקן רשת פיזי אחד שמציג את עצמו כמספר פונקציות וירטואליות VFs).
* **תת-פרק 7.8: מכונות וירטואליות מרובות מעבדים (vCPU)** — בעיית **Lock Holder Preemption** (כש-vCPU שמחזיק Spinlock מופקע על ידי ה-Hypervisor בעוד vCPU אחר של אותה מכונה טוחן CPU ב-Busy Waiting לשווא!) ופתרונה באמצעות Co-scheduling / Pause-Loop Exiting.
* **תת-פרק 7.9: מחשוב ענן ו-Live Migration** — מודלי השירות (IaaS, PaaS, SaaS), והאלגוריתם המלא של **הגירה חיה (Live Migration)** של מכונה וירטואלית בין שרתים בזמן שהיא עובדת (העתקה איטרטיבית Pre-Copy של דפי ה-RAM תוך סימון דפים מלוכלכים ב-Dirty Bitmap עד להשהיה רגעית של אלפיות שנייה להעברת הדפים האחרונים ומצב המעבד).
* **תת-פרק 7.10: קונטיינרים (Containers)** — וירטואליזציה ברמת מערכת ההפעלה (שיתוף אותו Kernel של המארח ללא Hypervisor וללא מערכת הפעלה אורחת שלמה), שני עמודי התווך בלינוקס: **Namespaces** (בידוד הראייה של התהליך: `PID`, `NET`, `MNT`, `UTS`, `IPC`, `USER`) ו-**cgroups (Control Groups)** (הגבלת צריכת משאבים: CPU, RAM, I/O).

### 3. משחק הסיום המלא של פרק 7 (`F07: Hypervisor Trap-and-Emulate & EPT Architect`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The Popek-Goldberg & VMX Inspector)**: מערכת הפעלה אורחת מריצה קוד ב-Ring 1 / VMX Non-Root Mode. השחקן צריך לזהות אילו פקודות הן רגישות אך לא מיוחסות ב-x86 הקלאסית (ודורשות Binary Translation או Paravirtualization Hypercall) ואילו גורמות ל-VM Exit ב-VT-x.
* **שלב 2 במשחק (2D EPT Page Walk & Balloon Memory Manager)**: השרת הפיזי חווה מצוקת RAM! השחקן מנפח את ה-**Balloon Driver** בתוך המכונות הווירטואליות, מפעיל איחוד דפים זהים ב-KSM עם Copy-On-Write, ומבצע תרגום כתובת דו-ממדי מלא `GVA → GPA → HPA` דרך טבלת ה-EPT.
* **שלב 3 במשחק (Zero-Downtime Live Migration Commander)**: השחקן מבצע הגירה חיה (Pre-Copy Live Migration) של שרת ייצור לשרת יעד על פני הרשת תוך מעקב אחרי קצב לכלוך הדפים (Dirty Rate מול קצב הרשת) ובחירת הרגע האופטימלי לביצוע שלב ה-Stop-and-Copy במינימום השבתה.

### 4. פורמט הפלט המחייב
צור קובץ `ch07_full_mobile_unit.bundle.json` (ודמו `ch07_preview.html`) הכולל את כל 10 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F07`.
```

---

## פרומפט 08 — פרק 8: מערכות מרובות מעבדים (תוכן מלא 8.1.1–8.1.4 \+ משחק סיום F08)

העתק ושלח לסוכן 8:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 08) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 8 המלאה (פרק 8: מערכות מרובות מעבדים)** ולייצר את `ch08_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_8.html` (File ID: `1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O`) — קובץ המקור המלא של פרק 8.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 8: מערכות מרובות מעבדים" (כל תתי-הפרקים 8.1.1 עד 8.1.4 + סוגיות קצה ברמת החומרה).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת שאלות מבחן על קוהרנטיות מטמון, False Sharing, TSL מול TTS, מנעולי MCS ו-Gang Scheduling.

### 2. פירוט 5 תתי-הפרקים שעליך לכתוב במלואם (8.1.1 עד סוגיות קצה)
כתוב את כל התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת (הקפד על המונח **תהליכונים**):
* **תת-פרק 8.1.1: חומרת ריבוי ליבות ומעבדים (UMA, NUMA וקוהרנטיות מטמון)**
  * ארכיטקטורת **UMA (Uniform Memory Access)** מבוססת אפיק יחיד (Bus-Based) או ממתג מוצלב (Crossbar Switch) / רשת רב-שלבית (Omega Network).
  * בעיית קוהרנטיות המטמון (Cache Coherency), פרוטוקולי **Snooping** (Write-Through עם Invalidate לעומת Write-Back / פרוטוקול **MESI**: ארבעת המצבים `Modified`, `Exclusive`, `Shared`, `Invalid`), יחידת השיתוף הקטנה ביותר (**שורת מטמון — Cache Line**, לרוב 64 בתים), וארכיטקטורת **NUMA (Non-Uniform Memory Access)** (זמן גישה לזיכרון מקומי מהיר בהרבה מזיכרון מרוחק, ו-NC-NUMA לעומת CC-NUMA מבוסס ספרייה Directory-Based).
* **תת-פרק 8.1.2: סוגי מערכות הפעלה למערכות מרובות מעבדים**
  *1. **לכל מעבד מערכת הפעלה משלו** (חלוקה סטטית של ה-RAM ושיתוף דיסק בלבד — למה נכשל בגלל חוסר איזון עומסים וחוסר שיתוף דפי זיכרון).
  *2. **רב-מעבדים אסימטרי (Master-Slave)** — הקרנל רץ רק על CPU 1; למה מעבד ה-Master הופך לצוואר בקבוק חמור כשיש קריאות מערכת רבות.
  *3. **רב-מעבדים סימטרי (SMP - Symmetric Multiproiprocessors)** — עותק אחד של מערכת ההפעלה בזיכרון וכל מעבד יכול להריץ קוד קרנל; הסכנה של מנעול קרנל יחיד (**Big Kernel Lock**) ופתרונה על ידי פיצול הקרנל לתתי-מנעולים עצמאיים (Fine-Grained Locking) ומניעת Deadlocks על ידי סדר נעילה קבוע של מנעולי הקרנל.
* **תת-פרק 8.1.3: אתגרי סנכרון, שיתוף כוזב (False Sharing), CAS ומנעולי MCS**
  * מדוע פקודת `TSL` היא **פעולת כתיבה תמיד** שנועלת את אפיק הזיכרון ופוסלת (Invalidates) את שורת המטמון אצל כל שאר הליבות בכל סיבוב לולאה (**Cache Ping-Pong**!), וכיצד **שיתוף כוזב (False Sharing)** הורס ביצועים כשמשתנים שונים של **תהליכונים** שונים יושבים באותה שורת מטמון של 64 בתים (ופתרון הריפוד Padding).
  *4 פתרונות הנדסיים להפחתת התעבורה על האפיק:
    1. **קריאה לפני TSL (Test-and-Test-and-Set - TTS)** — לולאת ה-Spin קוראת מקומית מה-Cache ב-Shared בלי לכתוב לאפיק עד שהמנעול משתחרר!
    2. **השהיה מעריכית (Exponential Backoff)** — הכפלת ההשהיה בין בדיקות כדי למנוע סערת `TSL` ברגע השחרור.
    3. **הוראת `CAS` (Compare-And-Swap) וסנכרון ללא חסימה (Lock-Free)** — פעולה אטומית `CAS(addr, old, new)` שכותבת רק אם הערך שווה ל-`old`.
    4. **מנעולי תור פרטיים (MCS Locks)** — כל מעבד ממתין בבדיקת Spin על משתנה בוליאני מקומי משלו בשורת מטמון פרטית משלו, ובעל המנעול שמסיים משחרר ישירות רק את הבא אחריו בתור ($O(1)$ תעבורת אפיק!).
  * מיתוג הקשר מול המתנה פעילה (Spinning vs Switching): מתי כדאי להמתין ב-Spin (כאשר זמן החזקת המנעול קצר מפעמיים עלות Context Switch + איבוד ה-Cache החם!).
* **תת-פרק 8.1.4: תזמון מרובה מעבדים (Timesharing, Space Sharing, Gang Scheduling ו-Affinity)**
  * **שיתוף זמן (Timesharing)** עם תור גלובלי אחד (ומדוע סובל מהתנגשויות נעילה ומאובדן מטמון) לעומת **תזמון זיקה דו-שכבתי (Two-Level Affinity Scheduling)** (כל תהליך משובץ למעבד קבוע כדי לשמור על Cache חם ו-TLB חם, בשילוב גניבת עבודה Work Stealing לאיזון עומסים).
  * **שיתוף מרחב (Space Sharing)** — הקצאת קבוצת ליבות קבועה למקבץ תהליכונים מתקשרים ללא החלפות הקשר.
  * **תזמון חבורה (Gang Scheduling)** — פתרון בעיית תקשורת בין תהליכונים תלויים (שבה אם תהליכון A שולח הודעה לתהליכון B שאינו רץ כעת, נוצר פיגור אדיר): תזמון כל התהליכונים של חבורה במקביל על ליבות שונות באותם חריצי זמן מסונכרנים!
* **תת-פרק 8.1.5: סוגיות קצה ברמת החומרה (משאלות החזרה והסיכום)**
  * סיכום 12 שאלות העומק של פרק 8 (צוואר הבקבוק ב-Master-Slave, ריפוד שורות מטמון, יתרון ה-CAS על פני ה-TSL ועוד).

### 3. משחק הסיום המלא של פרק 8 (`F08: Multicore MESI Cache & Gang Scheduler`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The MESI Cache Coherency & False Sharing Buster)**: על המסך מוצגות 4 ליבות מעבד עם שורות מטמון של 64 בתים ואפיק משותף. השחקן רואה אילו ליבות קוראות וכותבות למשתנים, מזהה מתי נוצר **False Sharing** או סערת `TSL` שחונקת את האפיק ב-100%, ומתקן זאת על ידי הוספת `Cache Line Padding`, מעבר ל-`Test-and-Test-and-Set` ושימוש ב-`MCS Lock`.
* **שלב 2 במשחק (Gang Scheduling Matrix Puzzle)**: 3 יישומים מקביליים (שלכל אחד 2–4 **תהליכונים** המחליפים הודעות בתדירות גבוהה) מתחרים על 4 ליבות. השחקן משבץ אותם במטריצת זמן $\times$ ליבות לפי כללי ה-**Gang Scheduling** כך שכל התהליכונים של אותה חבורה ירוצו באותו חריץ זמן וזמן ההמתנה להודעות יצנח לאפס.
* **שלב 3 במשחק (NUMA & Two-Level Affinity Balancer)**: מערכת CC-NUMA בת 4 צמתים חווה עומס יתר בצומת 0 בעוד צומת 3 פנוי. השחקן מחליט אילו תהליכונים להעביר ב-Work Stealing תוך שקלול קנס איבוד ה-Cache המקומי מול עלות הגישה לזיכרון מרוחק.

### 4. פורמט הפלט המחייב
צור קובץ `ch08_full_mobile_unit.bundle.json` (ודמו `ch08_preview.html`) הכולל את כל 5 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F08`.
```

---

## פרומפט 09 — פרק 9: מנגנוני הגנה (Protection Mechanisms) (תוכן מלא 9.2–9.2.3 \+ משחק סיום F09)

העתק ושלח לסוכן 9:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 09) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 9 המלאה (פרק 9: מנגנוני הגנה - Protection Mechanisms)** ולייצר את `ch09_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_9.html` (File ID: `10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm`) — קובץ המקור המלא של פרק 9.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "פרק 9: מנגנוני הגנה (Protection Mechanisms)" (תתי-פרקים 9.2 עד 9.2.3).
3. `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) ו-`exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — לשליפת שאלות מבחן על מטריצת הגישה, ביט ה-SETUID, ו-ACL מול Capability Lists.

### 2. פירוט 4 תתי-הפרקים שעליך לכתוב במלואם (9.2 עד 9.2.3)
כתוב את כל התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 9.2: מבוא ועקרונות יסוד של הגנה ואבטחה**
  * ההבדל בין אבטחה (Security — מדיניות מול איומים חיצוניים) לבין הגנה (Protection — המנגנונים הפנימיים של מערכת ההפעלה האוכפים את המדיניות), הפרדת מנגנון ממדיניות, ו**עקרון ההרשאה המינימלית (POLA - Principle of Least Authority / Least Privilege)**.
* **תת-פרק 9.2.1: הגנה על ידי קביעת תחומים (Protection Domains) ומטריצת הגישה**
  * מהו אובייקט (קובץ, סמפור, מסגרת זיכרון, מדפסת) ומהן זכויות גישה (Rights: `Read`, `Write`, `Execute`), מהו **תחום הגנה (Protection Domain)** — קבוצת זוגות `(אובייקט, זכויות)`, איך ב-UNIX תחום ההגנה של תהליך מוגדר על ידי ה-`(UID, GID)` האפקטיביים שלו, וכיצד **ביט ה-SETUID (ו-SETGID)** מאפשר מעבר תחומים מבוקר (למשל פקודת `passwd` שרצה עם `EUID = 0` של `root` כדי לעדכן את `/etc/shadow`).
  * **מטריצת הגישה (Protection Matrix)**: שורות = תחומי הגנה (`Domains`), עמודות = אובייקטים (`Objects`), כולל הכללת התחומים עצמם כעמודות במטריצה עם זכות `enter` כדי לאכוף אילו מעברי תחום מותרים ואילו אסורים! מדוע אי אפשר לשמור את המטריצה כולה בזיכרון (היא ענקית ורובה המוחלט ריק/דליל — Sparse).
* **תת-פרק 9.2.2: רשימות בקרת גישה (Access Control Lists - ACL)**
  * פירוק מטריצת הגישה **לפי עמודות**: לכל אובייקט מוצמדת רשימת התחומים/המשתמשים והרשאותיהם על אותו אובייקט (דילוג על תאים ריקים!).
  * שילוב משתמשים וקבוצות (`UID:GID`), ג'וקרים (Wildcards `*`), קבוצות שלילה/הרחקה, סדר בדיקת הכללים ב-ACL, וההשוואה מול 9 סיביות ההרשאה המסורתיות של UNIX (`rwxr-xr--`: Owner, Group, Others).
* **תת-פרק 9.2.3: רשימות יכולות (Capability Lists - C-Lists)**
  * פירוק מטריצת הגישה **לפי שורות**: לכל תהליך/תחום מוצמדת רשימת האובייקטים שהוא רשאי לגשת אליהם (`Capability` = מצביע לאובייקט + מפת סיביות של זכויות).
  * 3 שיטות להגנה על יושרת ה-Capability מפני זיוף על ידי המשתמש: (1) ארכיטקטורת זיכרון מתויג (Tagged Architecture — ביט חומרה מיוחד), (2) שמירת ה-C-List בתוך ה-Kernel ופנייה אליה באמצעות אינדקס (מזהה קובץ `File Descriptor` ב-UNIX הוא למעשה מצביע ליכולת בקרנל!), (3) **הגנה קריפטוגרפית במרחב המשתמש** (במערכות מבוזרות כמו Amoeba: `Server Port | Object | Rights | Check = f(Rights XOR Random)`).
  * זכויות גנריות לניהול יכולות (`Copy`, `Copy Object`, `Remove`, `Destroy`), וההשוואה המלאה בין ACL ל-C-Lists (ביטול הרשאות Revocation קל ב-ACL וקשה ב-C-List; ביקורת "מי רשאי לגשת לקובץ X" קלה ב-ACL; ואכיפת עקרון ההרשאה המינימלית POLA והאצלת סמכויות לתתי-תהליכים טבעית וחזקה בהרבה ב-C-List).

### 3. משחק הסיום המלא של פרק 9 (`F09: Protection Domain & ACL/C-List Guardian`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The Dynamic Protection Matrix & Domain Switcher)**: על המסך מוצגת מטריצת הגישה עם 3 תחומי הגנה (`Domain 1`, `Domain 2`, `Domain 3`), קבצים ומדפסות, וזכויות `enter`. השחקן צריך להוביל תהליך דרך מעברי תחומים חוקיים (כולל הפעלת תוכנית עם ביט `SETUID`) כדי לבצע משימה מוגדרת, תוך חסימת ניסיון של תהליך זדוני לבצע הסלמת הרשאות (Privilege Escalation) לתחום שאין לו זכות `enter` אליו.
* **שלב 2 במשחק (Cryptographic Capability Forgery Detector)**: במערכת מבוזרת מבוססת C-Lists, מגיעות בקשות גישה מלקוחות עם שדות `Object | Rights | Check`. השחקן מחשב באמצעות הטבלה הקריפטוגרפית בקרנל אילו יכולות הן אותנטיות ואילו עברו ניסיון זיוף של ביט ה-`Write` על ידי הלקוח.
* **שלב 3 במשחק (ACL vs C-List Architecture Showdown)**: השחקן מתקן פרצת Confused Deputy (תהליך בעל הרשאות גבוהות שמופעל על ידי משתמש כדי לדרוס קובץ מערכת) על ידי המרת הבדיקה מ-ACL מבוסס זהות למעבר מפורש של Capability מינימלית (POLA).

### 4. פורמט הפלט המחייב
צור קובץ `ch09_full_mobile_unit.bundle.json` (ודמו `ch09_preview.html`) הכולל את כל 4 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F09`.
```

---

## פרומפט 10 — פרק 10 והרחבות מעשיות: לינוקס, xv6, ממ"נים 11–13 ו-Docker (תוכן מלא 10.1–10.7 \+ משחק סיום F10)

העתק ושלח לסוכן 10:

```
אתה סוכן פיתוח ותוכן בכיר (Agent 10) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבנות מאפס ובאופן מושלם את **יחידה 10 המלאה (פרק 10 והרחבות: מבוא ללינוקס, מערכת ההפעלה xv6, ממ"נים 11–13 ו-Docker)** ולייצר את `ch10_full_mobile_unit.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ולמזג ב-100%
חפש וקרא ב-Google Drive מתוך תיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
1. `chapter_10.html` (File ID: `1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8`) — קובץ המקור המלא של פרק 10.
2. `full_summary.html` (File ID: `1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) — "הרחבות: מבוא ללינוקס, xv6 ו-docker" (תתי-פרקים 10.1 עד 10.7).

### 2. פירוט 7 תתי-הפרקים שעליך לכתוב במלואם (10.1 עד 10.7)
כתוב את כל התוכן בשפה קלילה, זורמת ומותאמת לסמארטפון ב-3 מצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) עם זמן קריאה מחושב אמת:
* **תת-פרק 10.1: לינוקס — עקרונות ומשפחות (Linux & Distributions)** — פילוסופיית UNIX ("הכל הוא קובץ", כלים קטנים שמתחברים בצינורות), ארכיטקטורת הליבה של לינוקס ומשפחות ההפצות (Debian/Ubuntu, RHEL/Fedora, Arch).
* **תת-פרק 10.2: שורת הפקודה (The Terminal)** — ניווט, ניהול תהליכים (`ps`, `top`, `kill`), הפניית קלט/פלט (`>`, `>>`, `<`, `2>&1`) וצינורות (`|`).
* **תת-פרק 10.3: מערכת ההפעלה הלימודית xv6** — מבנה קוד המקור של xv6 (MIT), תהליך האתחול, מבנה טבלת התהליכים `ptable` ומבנה ה-`struct proc` ב-`proc.h` (`state`, `pid`, `pgdir`, `kstack`, `tf`, `context`, `ofile`, `cwd`).
* **תת-פרק 10.4: מבנה הגרעין וקריאות מערכת ב-xv6 (ממ"ן 11 — הוספת קריאת מערכת ופקודת `ps`)** — המסלול המלא של הוספת קריאת מערכת חדשה ב-xv6 דרך כל 6 הקבצים: `user.h` (הצהרה למרחב המשתמש), `usys.S` (מקרו ה-`SYSCALL` שטוען את המספר לאוגר `%eax` ומבצע `int $T_SYSCALL`), `syscall.h` (קבוע מספר הקריאה `SYS_...`), `syscall.c` (מערך המצביעים לפונקציות `syscalls[]`), `sysproc.c` (שליפת פרמטרים עם `argint`/`argptr`/`argstr`) ו-`proc.c` (נעילת `ptable.lock` וסריקת מערך `ptable.proc` להדפסת תהליכים במצבי `SLEEPING`, `RUNNABLE`, `RUNNING`).
* **תת-פרק 10.5: קונטיינרים ווירטואליזציה ב-xv6 (ממ"ן 12 — עולם הבועות ו-PID Namespaces)** — איך מממשים בידוד מזהי תהליכים (`PID Namespace`) והיררכיית קונטיינרים ב-xv6 כך שתהליך בתוך קונטיינר רואה רק את התהליכים שבבועה שלו עם מזהי PID וירטואליים משלו (החל מ-`PID 1`), בעוד שהמרחב הגלובלי שומר על שקיפות היררכית.
* **תת-פרק 10.6: אקולוגיה של משאבים (ממ"ן 13 — Mount Namespace ומערכת קבצים מבודדת)** — מימוש `mount` ו-`umount`, הפרדת נקודות העגינה בין קונטיינרים באמצעות `Mount Namespace`, ושיתוף או שכפול טבלאות עגינה ב-`fork()`/`clone()`.
* **תת-פרק 10.7: מבוא ל-Docker במציאות** — ההבדל בין Image (שכבות Read-Only עם UnionFS / OverlayFS) לבין Container (שכבת Read-Write עליונה + תהליך מבודד ב-Namespaces ומוגבל משאבים ב-cgroups), בניית `Dockerfile` והרצת קונטיינרים.

### 3. משחק הסיום המלא של פרק 10 (`F10: xv6 Syscall Wire-Up & Container Builder`)
בנה משחק חשיבה וסימולציה מלא ב-3 שלבים (ללא שאלות אמריקאיות!):
* **שלב 1 במשחק (The xv6 6-File Syscall Wire-Up)**: השחקן מוסיף קריאת מערכת חדשה `cps()` לקרנל של xv6. עליו לחבר בסדר הנכון ובהתאמה מדויקת את השורות בקבצים `user.h`, `usys.S`, `syscall.h`, `syscall.c`, `sysproc.c` ו-`proc.c` (כולל שליפת ארגומנטים עם `argint` ונעילת `acquire(&ptable.lock)` לפני סריקת `ptable.proc`), ולהריץ אמולטור שבוחן האם פקודת `ps` בטרמינל מדפיסה את התהליכים או קורסת ב-Kernel Trap!
* **שלב 2 במשחק (PID & Mount Namespace Sandbox)**: השחקן בונה שני קונטיינרים מקוננים ב-xv6, מגדיר אילו תהליכים חשופים לכל קונטיינר ומהו ה-Virtual PID לעומת ה-Host PID של כל תהליך, ומבצע `mount` פרטי בתוך קונטיינר א' מבלי לדלוף לקונטיינר ב'.
* **שלב 3 במשחק (Docker OverlayFS & cgroups Architect)**: השחקן מרכיב שכבות של Docker Image (`Base Alpine` → `App Binaries` → `Writable Container Layer`), מגדיר תקרות `cgroups` לזיכרון ול-CPU, ובודק מה קורה כשתהליך בתוך הקונטיינר מנסה לשנות קובץ משכבת הבסיס (Copy-Up ב-OverlayFS).

### 4. פורמט הפלט המחייב
צור קובץ `ch10_full_mobile_unit.bundle.json` (ודמו `ch10_preview.html`) הכולל את כל 7 תתי-הפרקים במלואם, חישוב זמן קריאה מדויק, המיקרו-סימולציות על רקע `#ffffff`, וקוד משחק הסיום `F10`.
```

---

## פרומפט 11 — מנוע הקריאה והעיצוב לסמארטפון \+ מחשבון זמן קריאה דינמי (`MobileReaderEngine`)

העתק ושלח לסוכן 11:

```
אתה סוכן פיתוח Frontend & Mobile UX בכיר (Agent 11) בפרויקט OpenU Quest.
המשימה שלך היא לפתח את מודול הקריאה והלימוד הייעודי לסמארטפון (`mobile_reader_engine.module.js` + `mobile_reader_demo.html`) שיציג את כל 58 תתי-הפרקים של קורס מערכות הפעלה (`20594`) בצורה הכי קריאה, קלילה, מהירה ונוחה לאגודל על מסך סמארטפון.

### דרישות הליבה ההנדסיות והעיצוביות שעליך לממש
1. **כותרת תת-פרק חכמה ומחשבון זמן קריאה אמיתי (`ReadingTimeCalculator`)**:
   * בראש כל תת-פרק תוצג כותרת נקייה עם מספר תת-הפרק (למשל `1.6 קריאות מערכת (System Calls)`), ותחתיה תג זמן קריאה דינמי המחושב מתמטית מתוך הטקסט האמיתי של אותו תת-פרק:
     * ספירת מילים בעברית (קצב 180 מילים לדקה = 3 מילים לשנייה).
     * ספירת מונחים טכניים באנגלית (קצב 1.8 מונחים לשנייה).
     * ספירת שורות קוד/נוסחאות (8 שניות לשורה) וצעדי המיקרו-סימולציה (12 שניות לצעד).
   * הצגת פס התקדמות קריאה דביק (Sticky Reading Progress Bar) בראש המסך שמתמלא בזמן גלילת תת-הפרק ומעדכן בזמן אמת כמה דקות נותרו עד סוף היחידה.
2. **שורת 3 מצבי לימוד קומפקטית בשורה אחת (Single-Row Mode Switcher)**:
   * בראש תת-הפרק יופיעו 3 כפתורים קומפקטיים בשורה אחת בלבד (כדי לחסוך נדל"ן מסך יקר בסמארטפון) עם אייקון ותיאור קצר:
     * `🌱 בגובה העיניים` (הסבר קליל, רציף, אינטואיטיבי וללא ז'רגון כבד — ברירת המחדל).
     * `📐 פורמלי ומדויק` (הגדרות, נוסחאות, מבני נתונים ופסאודו-קוד).
     * `⚡ תמצית למבחן` (חוקי ברזל ומוקשים נפוצים).
3. **עיצוב תוכן Mobile-First מוקפד**:
   * פסקאות מאווררות (גופן `Heebo`/`Rubik` בגודל `16.5px`, `line-height: 1.72`), תמיכה מושלמת בדו-כיווניות עברית-אנגלית (`dir="rtl"` עם `unicode-bidi: isolate` למונחים באנגלית, סוגריים וביטויים מתמטיים כך שלעולם לא יתהפכו סוגריים!).
   * המרת כל טבלה רחבה למצב כרטיסי השוואה אנכיים (Responsive Comparison Cards) במובייל ללא גלילה אופקית מיותרת.
   * כפתור תחתון בודד וברור למעבר לתת-הפרק הבא (`המשך לתת-פרק הבא ←`) שפותח את תת-הפרק הבא ומעניק XP.
4. **תוצר נדרש**: הקובץ `mobile_reader_engine.module.js` וקובץ הדגמה אינטראקטיבי `mobile_reader_demo.html`.
```

---

## פרומפט 12 — ספריית המיקרו-סימולציות לתתי-הפרקים על רקע לבן (`#ffffff`) (`SubchapterSimEngine`)

העתק ושלח לסוכן 12:

```
אתה סוכן פיתוח סימולציות וגרפיקה אינטראקטיבית בכיר (Agent 12) בפרויקט OpenU Quest.
המשימה שלך היא לפתח את ספריית המיקרו-סימולציות המשובצות בתוך תתי-הפרקים (`subchapter_white_sims.module.js` + `subchapter_sims_gallery.html`) עבור קורס מערכות הפעלה (`20594`).

### כללי ברזל הנדסיים לכל המיקרו-סימולציות
1. **רקע לבן נקי (`#ffffff`) חובה**: כל משטח הסימולציה וה-SVG חייב להיות על רקע לבן טהור (`#ffffff`) עם ניגודיות גבוהה וצבעים סמנטיים ברורים (כחול לקרנל, ירוק לתהליך רץ, כתום להמתנה, אדום לחסימה/Trap).
2. **כפתורי ניווט צעדים עגולים ואפס באג של צעד 1 ריק**:
   * כל סימולציה נטענת מיד כשהצעד הראשון (`Step 1`) מצויר במלואו על המסך ברגע הטעינה (אסור שצעד 1 יופיע ריק עד שלוחצים על צעד 2 וחוזרים!).
   * הניווט בין הצעדים מתבצע באמצעות כפתורים עגולים נוחים למגע (`1`, `2`, `3`, `4` + כפתורי הקודם/הבא/הפעל).
3. **20 המיקרו-סימולציות הייחודיות שעליך לממש (מותאמות לתתי-הפרקים)**:
   * `sim_1_1_multiplexing`: Time vs Space Multiplexing.
   * `sim_1_3_interrupt_cycle`: מחזור הפסיקה ושמירת `PC`/`PSW` על המחסנית.
   * `sim_1_6_syscall_11_steps`: 11 השלבים של קריאת מערכת `read(fd, buf, n)`.
   * `sim_1_7_monolithic_vs_microkernel`: קריסת דרייבר במונוליטי מול מיקרו-קרנל.
   * `sim_2_1_process_5_states`: אוטומט מצבי התהליך ו-Context Switch של ה-`PCB`.
   * `sim_2_2_ult_vs_klt`: חסימת תהליכון בקריאת מערכת ב-ULT לעומת KLT.
   * `sim_2_3_peterson_and_tsl`: פתרון פטרסון והוראת `TSL` על תאי הזיכרון.
   * `sim_2_4_bounded_buffer`: יצרן-צרכן עם סמפורים `mutex`, `empty`, `full`.
   * `sim_2_5_gantt_fcfs_rr_srtf`: השוואת FCFS, SRTF ו-Round Robin.
   * `sim_3_1_swapping_allocation`: First Fit מול Best Fit ושברור חיצוני.
   * `sim_3_2_paging_and_cow`: תרגום כתובת ב-MMU ומנגנון Copy-On-Write ב-`fork()`.
   * `sim_3_3_multilevel_pt_and_tlb`: טבלת דפים דו-רמתית ו-TLB Hit/Miss.
   * `sim_3_4_wsclock_and_aging`: אלגוריתם ה-Aging (הזזת סיביות) וגלגל ה-WSClock.
   * `sim_4_2_inode_pointers`: עץ מצביעי ה-Inode (Direct, Single/Double/Triple Indirect).
   * `sim_4_3_hard_vs_soft_links`: השוואת Hard Link מול Symbolic Link ופענוח `/usr/ast/mbox`.
   * `sim_4_5_fsck_and_journaling`: בדיקת עקביות בלוקים ב-`fsck`.
   * `sim_5_1_dma_transfer`: העברת DMA מול Interrupt-Driven I/O.
   * `sim_5_4_disk_arm_and_raid5`: תנועת זרוע הדיסק (SSF מול Elevator) ו-RAID 5 XOR.
   * `sim_6_5_bankers_algorithm`: הרצת אלגוריתם הבנקאי ומציאת רצף בטוח.
   * `sim_7_6_ept_and_ballooning`: דפדוף דו-ממדי ב-EPT וניפוח דרייבר הבלון, + `sim_8_1_mesi_cache` ו-`sim_9_2_acl_vs_clist`.
4. **תוצר נדרש**: הקובץ `subchapter_white_sims.module.js` וגלריית הבדיקה `subchapter_sims_gallery.html`.
```

---

## פרומפט 13 — הפיכת 36 מועדי הבחינות (2020–2026) ושאלות התרגול לאימונים אינטראקטיביים מדורגים (`InteractiveExamWorkouts`)

העתק ושלח לסוכן 13:

```
אתה סוכן פיתוח פדגוגי ומערכות מבחנים בכיר (Agent 13) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא להמיר את כל מועדי הבחינות הפתוחות ושאלות התרגול מתוך קובצי המקור ב-Google Drive למאגר אימונים אינטראקטיביים מדורגים לסמארטפון (`interactive_exams_workouts.bundle.json`).

### 1. קובצי המקור שעליך לקרוא ב-Google Drive (תיקיית "סיכום" `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`)
1. `exams_archive.html` (File ID: `1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) — ארכיון 36 מועדי בחינות אמת משנים 2020 עד 2026.
2. `exams_practice.html` (File ID: `12aXHC0I4UrsUJNnQhNW0BHu-XLWPdVbx`) — מאגר תרגול המבחנים האינטראקטיבי.

### 2. כללי התכנון של האימון האינטראקטיבי במובייל
במקום להציג לסטודנט "קיר טקסט" של שאלה פתוחה ופתרון ארוך, כל שאלת מבחן מומרת ל-**Interactive Guided Workout** בן 3–5 צעדים אינטראקטיביים:
1. **פתיחה נקייה ללא תיבת "חצי פתרון" מבלבלת**: השאלה מוצגת במלואה עם הנתונים שלה ודיאגרמה/טבלה מותאמת למובייל.
2. **פירוק לצעדי חשיבה פעילים**: בכל צעד הסטודנט מבצע פעולה קצרה (מזין ערך מספרי מחושב, בוחר את השלב הבא באלגוריתם, או מסמן את השורה בטבלה).
3. **מנגנון רמז חכם**: לחיצה על כפתור "💡 רמז" קופצת ישירות לשלב החשיבה השני (הנותן את כיוון הפתרון המעשי בלי לחשוף את התשובה הסופית).
4. **הסבר בהיר של 4–10 שורות לכל שלב**: כל שלב בפתרון מוסבר ב-4 עד 10 שורות פשוטות, בהירות וללא ז'רגון סתום, המציינות בדיוק על איזה משפט/מנגנון בתת-הפרק הרלוונטי (`1.1`–`10.7`) הוא מתבסס (ללא אזכורים של "ספר הקורס / יחידה X").
5. **שיוך מדויק לתתי-הפרקים**: כל שאלה מתויגת בשדה `subchapterIds` (למשל `["3.3", "3.4"]`) כדי שהאפליקציה תוכל להציג אותה מיד בסיום אותו פרק.
```

---

## פרומפט 14 — שדרוג 116 השאלות האמריקאיות ו-321 כרטיסיות ה-FSRS וקישורן המדויק לתתי-הפרקים (`AdaptivePracticeAndFsrsLinker`)

העתק ושלח לסוכן 14:

```
אתה סוכן בקרת איכות ותוכן אקדמי בכיר (Agent 14) בפרויקט OpenU Quest לקורס "מערכות הפעלה (20594)".
המשימה שלך היא לבצע בקרת איכות של 100%, שדרוג פדגוגי ומיפוי דו-כיווני מלא על כל **116 השאלות האמריקאיות** ו-**321 כרטיסיות ה-FSRS**, ולייצר את הקובץ המאוחד `linked_mcq_and_fsrs_v3.bundle.json`.

### 1. קובצי המקור שעליך לקרוא ב-Google Drive
1. `american_question.html` (File ID: `1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF` בתיקיית `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`).
2. `Stage_02_OS_20594_Complete_Content_And_10_Engines_Bundle.zip` (File ID: `1PlCHQErYyUvbKvZcDjr5SejHl-6XziGc` בתיקיית שלב 2 `1F6tMrqmZ64-swHdwQnLo9rxMZcDKsRzn`) — המכיל את `exams_mcq.bank.json` (116 שאלות) ואת `flashcards.deck.json` (321 כרטיסיות).

### 2. מה עליך לבצע ולוודא ב-100%
1. **שיוך מדויק לתת-פרק (`subchapterId`)**:
   * כרגע השאלות והכרטיסיות משויכות רק לפרק כללי (`chapter: 1..9`). עליך לשייך כל אחת מ-116 השאלות וכל אחת מ-321 הכרטיסיות לתת-הפרק המדויק שלה (`"1.1"`, `"1.6"`, `"2.2"`, `"3.4"`, `"6.5"`, `"7.6"`, `"8.1.3"`, `"9.2.3"`, `"10.4"` וכו'), כך שבתוך האפליקציה, ברגע שהסטודנט מסיים לקרוא את תת-פרק `2.2`, הוא יוכל לתרגל מיידית את הכרטיסיות והשאלות של `2.2` בלבד!
2. **הסבר מפורט לתשובה הנכונה + הסבר מדוע כל מסיח שגוי הוא שגוי (`distractorExplanations`)**:
   * עבור כל אחת מ-116 השאלות האמריקאיות, ודא שיש הסבר בהיר ומדויק (ב-4–8 שורות) מדוע התשובה הנכונה היא נכונה, והוסף מערך `distractorExplanations` שמסביר במשפט קולע לכל מסיח שגוי איזו טעות הבנה הוא מייצג.
3. **ניקוי פלייסהולדרים ובדיקת עברית-אנגלית ומונחים**:
   * ודא שאין שום ביטוי שבור (כגון `X = ...`), שכל המונחים משתמשים ב-**תהליכונים**, ושסדר השאלות בתפריט התרגול תומך ברנדומיזציה חכמה (כדי שהסטודנט לא יקבל תמיד את אותן שאלות ראשונות בכל כניסה).
```

---

## פרומפט 15 — אינטגרטור העל, נעילה הדרגתית של שלבים ואריזת ה-Master App (`MasterAppAssembler`)

העתק ושלח לסוכן 15:

```
אתה ארכיטקט המערכת הראשי ואינטגרטור העל (Agent 15) של פרויקט OpenU Quest.
המשימה שלך היא לבנות את מעטפת האינטגרציה והאריזה הסופית (`master_integrator_and_qa.py` + שלד ה-Master App המשודרג) שמחברת את כל תוצרי סוכנים 01 עד 14 לאפליקציית מובייל אחת מושלמת (`OpenU_Quest_20594_Unified_Master_Mobile_App.html` + מבנה התיקיות המודולרי של שלבים 1–3).

### 1. קובצי המקור ב-Google Drive (תיקיית הפרויקט `19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`)
* תיקיית שלב 1 (`1NG_nyTG0E0fzdyH0nAfpy39s47fJrNtu`) — `Stage_01_Unified_Architecture_And_DB_Bundle.zip` (`1saydWYMVJhEnopfcDODjMSiQV0SX7f0q`).
* תיקיית שלב 2 (`1F6tMrqmZ64-swHdwQnLo9rxMZcDKsRzn`) — `Stage_02_OS_20594_Complete_Content_And_10_Engines_Bundle.zip` (`1PlCHQErYyUvbKvZcDjr5SejHl-6XziGc`).
* תיקיית שלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`) — `OpenU_Quest_Unified_3_Stages_Master_Release.zip` (`1XEhUmU9KjMBihZsRDJGxB1lWPRSalG36`).

### 2. מה עליך לממש במעטפת האינטגרציה
1. **זרימת לימוד שלמה בכל פרק (End-to-End Chapter Learning Flow)**:
   * כשסטודנט נכנס לפרק (למשל פרק 3: ניהול זיכרון), הוא רואה מפת מסלול אנכית של כל תתי-הפרקים (`3.1` → `3.2` → `3.3` → `3.4` → `3.5` → `3.6`) ובסופה את **משחק הסיום המלא של הפרק (`F03: MMU Translator & Clock Hand Defender`)**.
   * **נעילה הדרגתית (Progressive Unlocking)**: כל השלבים מתחילים נעולים למעט תת-הפרק הראשון (`1.1`), ונפתחים הדרגתית עם השלמת הקריאה והמיקרו-סימולציה של תת-הפרק הקודם (בתוספת מתג "🔓 מצב חזרה חופשית / מרצה" בסרגל העליון שמאפשר לפתוח הכל בלחיצה אחת בעת הצורך).
2. **שילוב כל שכבות התוכן בתוך כל תת-פרק**:
   * בראש תת-הפרק: תג `⏱️ זמן קריאה משוער` המבוסס על החישוב האמיתי + שורת 3 מצבי הלימוד (`בגובה העיניים` / `פורמלי` / `תמצית למבחן`).
   * בגוף תת-הפרק: התוכן המלא (100% מהמקור) + המיקרו-סימולציה הייעודית על רקע לבן (`#ffffff`) + כפתור לתרגול מיידי של כרטיסיות ה-FSRS והשאלות המשויכות לאותו תת-פרק ספציפי.
   * בסיום כל תתי-הפרקים של הפרק: נفتح **משחק הסיום הייעודי (`F01`–`F10`)** — משחק אינטראקטיבי מלא ושונה מפרק לפרק (ללא שאלות אמריקאיות).
3. **סקריפט מיזוג ובדיקת QA אוטומטית (`master_integrator_and_qa.py`)**:
   * קולט את קובצי `ch01_full_mobile_unit.bundle.json` עד `ch10_full_mobile_unit.bundle.json` (מסוכנים 01–10), את `mobile_reader_engine.module.js` (מסוכן 11), את `subchapter_white_sims.module.js` (מסוכן 12), את `interactive_exams_workouts.bundle.json` (מסוכן 13) ואת `linked_mcq_and_fsrs_v3.bundle.json` (מסוכן 14).
   * מבצע ולידציה אוטומטית שאף תת-פרק מבין 58 תתי-הפרקים לא חסר, שזמן הקריאה מחושב בכולם, שכל 10 משחקי הסיום (`F01`–`F10`) תקינים, ושקובץ האפליקציה המאוחד מוכן להרצה מיידית בדפדפן וב-Capacitor לאנדרואיד.
```

