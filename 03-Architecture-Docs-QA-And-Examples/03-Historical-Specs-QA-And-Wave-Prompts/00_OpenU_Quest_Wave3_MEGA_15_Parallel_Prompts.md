# אוגדן העל המורחב (MEGA PACK) — 15 פרומפטים מקביליים אולטרה-מפורטים להשלמת OpenU Quest ברמת ייצור מקסימלית

מסמך זה מכיל **15 משימות עצמאיות, עמוקות ומורחבות למקסימום**, המתוכננות להרצה במקביל על גבי 15 צ'אטים קיימים (ללא תלות וללא סנכרון ביניהם). כל פרומפט בנוי כך שהסוכן יבצע שרשרת עבודה רב-שלבית ומקיפה — כולל קוד ייצור מלא, נכסים גרפיים, אנימציות, מוזיקה/סאונד, ביקורות עומק, מערכות ניקוד, מסדי נתונים, ודמו חי — ויעלה את התוצרים הגולמיים ישירות לתיקיית האיסוף ב-Google Drive:

* **תיקיית היעד להעלאת כל התוצרים**: `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`) תחת `שלב 2` (`1F6tMrqmZ64-swHdwQnLo9rxMZcDKsRzn`) שבתיקיית האב (`19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`).

---

## פרומפט 01 — מסך פתיחה מרהיב, זהות מותג, יצירת נכסים גרפיים, Onboarding ומעטפת מובייל אחידה (`SplashShell`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד, טיוטה או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest (קורס מערכות הפעלה 20594 באוניברסיטה הפתוחה). אינך מסונכרן עם אף סוכן אחר — עליך להשלים את כל השלבים הבאים ברמה המקסימלית ולשמור את כל התוצרים ב-Google Drive בסיום.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא ולסקור תחילה
* תיקיית האב: `19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`
* שלב 1 (`1NG_nyTG0E0fzdyH0nAfpy39s47fJrNtu`): `00_Master_Architecture_Blueprint_OpenU_Quest` (`1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA`) ו-`01_ניתוח_עומק_28_פלטפורמות_לימוד_ופסיכולוגיית_גיימיפיקציה` (`1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM`).
* שלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`): `OpenU_Quest_20594_Unified_Master_Mobile_App.zip` (`1zl6lK7IuOFfFdG68MS1XOahmqfnfJMXa`).
* מנוע הקריאה הקיים (Agent 11): `1s_-nAbHYavlrBXjFyRSfdUdfDFu6hKCP`.

### 2. המשימה שלך (Agent 01 — Lead Brand, Splash Screen, Onboarding & Unified Mobile Shell Architect)
עליך לתכנן ולבנות את **מעטפת העיצוב האחידה, מסך הפתיחה המרהיב (Splash Screen), חוויית ה-Onboarding האינטראקטיבית, ומערך הגרפיקה הרשמי** של OpenU Quest, כך שהאפליקציה תיראה ותרגיש כמו אפליקציית דגל ב-Google Play ולא כמו אתר אינטרנט.

### 3. שרשרת שלבי העבודה המחייבת (בצע כל שלב במלואו!)
* **שלב א' — מערכת Design Tokens אחידה (`--ou-*`) וקונסיסטנטיות עיצובית**:
  * הגדר בקובץ CSS מודולרי את הפלטה הקנונית: Primary Sky `#0ea5e9`, Kernel Indigo `#6366f1`, Emerald `#10b981`, XP Amber `#f59e0b`, Boss Crimson `#ef4444`, משטחי תוכן `#ffffff` / `#f8fafc`, ומצב לילה `#0b1120` שבו **כל סימולציה ו-SVG נשארים על רקע `#ffffff` נקי**.
  * קבע חוקי טיפוגרפיה לסמארטפון (`Heebo` לטקסט עברי, `JetBrains Mono` לקוד ונוסחאות, גדלי מגע מינימליים `48x48px`, `env(safe-area-inset-top/bottom)`).
* **שלב ב' — יצירת נכסי גרפיקה ואייקונים (`image_generation` / SVG ברמת אולפן)**:
  * הפק לוגו וקטורי מונפש של OpenU Quest (גרעין מערכת הפעלה + כתר משימה) + רקע פתיחה הדרגתי ורך + 10 תגי סמל ייחודיים ל-10 העולמות (מבוא, מעבד/תהליכים, זיכרון, קבצים, I/O, קיפאון, וירטואליזציה, ריבוי מעבדים, הגנה, לינוקס/xv6).
* **שלב ג' — מסך פתיחה אייקוני מונפש (Animated Splash Sequence — 2.2 שניות + כפתור דלג)**:
  * אנימציית כניסה קולנועית במובייל: הלוגו מתרחב באנימציית Spring, מלווה בהופעת הדמות הראשית, שורות טעינת קרנל אמיתיות (`[OK] Mounting /dev/quest... [OK] Initializing FSRS Scheduler...`), פס טעינה נוזלי, וכניסה חלקה למסך הבית.
* **שלב ד' — Onboarding חכם בן 5 מסכים (60 שניות)**:
  1. מסך פתיחה אישי עם היכרות 5 הדמויות הקבועות של הקורס.
  2. בחירת מסלול ומועד בחינה (מועד א' / מועד ב' / למידה שוטפת בסמסטר) + בחירת קצב יומי (`10 דק' קליל`, `20 דק' ממוקד`, `45 דק' מרתון`).
  3. מבדק מיקום אבחוני בן 5 שאלות מהירות (או כפתור "אני מתחיל מפרק 1.1").
  4. מחולל מפת דרכים אישית: מחשב כמה תתי-פרקים ביום יש ללמוד עד תאריך המבחן לפי זמני הקריאה האמיתיים.
  5. מסך סיור אינטראקטיבי קצר של הממשק (Tooltips על מונה הרצף, הכרטיסיות ומשחקי הסיום).
* **שלב ה' — מעטפת ניווט מובייל קבועה (App Shell)**:
  * סרגל עליון דביק: בורר קורס (מערכות הפעלה 20594 כברירת מחדל + גישה לקטלוג קורסים נוספים), מונה רצף יומי, XP, אבני חן (Kernel Bits), וחיווי סנכרון אופליין/אונליין.
  * סרגל ניווט תחתון לאגודל (5 לשוניות): `🗺️ מסע`, `🏋️ אימון`, `📝 מבחנים`, `⚔️ ליגה ודו-קרב`, `👤 פרופיל`.

### 4. חוזה טכני ודרישות פלט
* רשום תחת `window.OpenU.SplashShell`, תחילית CSS `.ou-splash-`, תקשורת דרך `window.OpenU.EventBus`.
* מינוח מחייב: אך ורק **תהליכונים** עבור Threads.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
בסיום עבודתך, העלה את כל הקבצים הגולמיים (לא להמיר ל-Google Docs!) אל תיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`) ובדוק שהקבצים קיימים ותקינים:
1. `splash_and_design_system.module.js`
2. `splash_and_shell_assets.bundle.json` (כל תגי ה-SVG והנכסים הגרפיים)
3. `splash_demo.html` (דמו מלא לבדיקה בסמארטפון).
```

---

## פרומפט 02 — 5 דמויות עקביות, State Machine ב-12 מצבים, Lip-Sync וקליפים מונפשים (`CharactersStateMachine`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `OpenU_Quest_Wave2_Core_Engines_Pack.zip` (`1wuwIljqDmfQDDy5WYVdwlwHnKbsFO29b`) בתוך שלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`).
* דוח הארכיטקטורה הראשי: `00_דוח_מיפוי_איחוד_ובקרת_איכות_מלא_OpenU_Quest_3_Stages_Master_Report` (`1cJUw97AggxDsL1qfamGsir4jENPiwsH1sEoNzu7NGTY`).

### 2. המשימה שלך (Agent 02 — Lead Character Animator, SVG Rigger & Cutscene Director)
בנה מערכת דמויות עקבית, עשירה ומרהיבה בסגנון **Duolingo** שתהיה זהה בכל פינה באפליקציה — כולל מכונת מצבים (State Machine) בזמן אמת, אנימציות רב-שכבתיות, תסריטי הופעה וקליפים מונפשים קצרים (Cutscenes) לתחילת וסיום פרקים!

### 3. שרשרת שלבי העבודה המחייבת
* **שלב א' — אפיון ועיצוב SVG רב-שכבתי קנוני של 5 הדמויות הקבועות**:
  עצב כל דמות בשכבות נפרדות (`shadow`, `body`, `head`, `eyes_left`, `eyes_right`, `eyebrows`, `mouth`, `hands`, `accessory`) כדי שכל איבר יוכל לזוז עצמאית:
  1. `kernel_fox` (**קֶרְנֶל**) — המנטור הראשי של האפליקציה (אוזניות קרנל, משקפי טרמינל, זנב מתנופף).
  2. `alice_thread` (**אליס**) — דמות המהירות והמקביליות של **תהליכונים** ותזמון המעבד.
  3. `banker_dijkstra` (**הבנקאי**) — שומר הזיכרון, ה-MMU ואלגוריתם הבנקאי (מונוקל מוזהב ופנקס משאבים).
  4. `root_guardian` (**מפקדת Root**) — שומרת ההגנה, ACL/C-Lists, `xv6` ו-Docker (מגן קריפטוגרפי וקסדת Kernel).
  5. `glitch_bug` (**גליץ'**) — הנבל החמוד של הקורס שמייצג באגים, Race Conditions ו-Deadlocks בקרבות הבוס.
* **שלב ב' — מכונת מצבים (State Machine) בת 12 מצבים + שכבות תנועה אוטונומיות**:
  * שכבת רקע תמידית (Autonomous Idle): נשימת Sine-wave עדינה, מצמוץ עיניים טבעי במרווחים אקראיים (2.5–5.5 שניות), תזוזת אוזניים/אנטנות.
  * 12 מצבים מלאים: `idle`, `happy_jump`, `proud_cheer`, `thinking`, `oops_sympathy`, `mind_blown`, `streak_fire`, `speaking` (עם **8 צורות פה Visemes** מתחלפות לפי קצב הטקסט!), `boss_taunt`, `boss_hit`, `boss_defeated`, `celebrate_trophy`.
* **שלב ג' — קליפים וקטוריים מונפשים (Interactive Animated Cutscenes)**:
  * בנה 3 סצנות/קליפים מונפשים קצרים (3–5 שניות ב-WAAPI/SVG, ניתנים להרצה חוזרת ולדילוג):
    1. `cutscene_welcome`: קֶרְנֶל מזמין את הסטודנט למסע הקרנל.
    2. `cutscene_boss_intro(worldId)`: גליץ' פורץ למסך ומאיים לנעול את הפרק, והמנטור של הפרק מתייצב מולו.
    3. `cutscene_chapter_victory(worldId)`: חגיגת ניצחון משותפת של הדמות המלווה והסטודנט עם גביע וכוכבים.
* **שלב ד' — מאגר 80+ דיאלוגים ותגובות הקשריות בעברית**:
  * תגובות ייחודיות לכל אחת מ-5 הדמויות לפי אירועים (`answer:correct`, `answer:wrong`, `combo_5`, `boss:hit`, `return_after_absence`, `tip_for_chapter_1..10`).
* **שלב ה' — תמיכה בהפקת דמויות ויזואליות משלימות (Sprite/Poster Assets)**:
  * במידה שיש לך כלי יצירת תמונות (`generate_image`), הפק גם 5 פורטרטים נקיים (על רקע שקוף/לבן) לשימוש כמדבקות הישגים ומסכי פתיחה, בנוסף ל-SVG המונפש.

### 4. חוזה טכני ודרישות פלט
* רישום תחת `window.OpenU.Characters`, תחילית `.ou-char-`, חיבור ל-`window.OpenU.EventBus`.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את כל התוצרים הגולמיים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`) וודא העלאה תקינה:
1. `characters_state_machine_v2.module.js`
2. `characters_dialogues_and_cutscenes.bundle.json`
3. `characters_v2_demo.html` (אולפן אינטראקטיבי לבדיקת כל 5 הדמויות, 12 המצבים, 8 ה-Visemes ו-3 הקליפים).
```

---

## פרומפט 03 — מוזיקת רקע מקורית עקבית, שיר נושא, סינתיסייזר SFX ורטט Haptics (`AudioHaptics`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `OpenU_Quest_Wave2_Core_Engines_Pack.zip` (`1wuwIljqDmfQDDy5WYVdwlwHnKbsFO29b`) בתוך שלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`).

### 2. המשימה שלך (Agent 03 — Lead Sound Designer, Composer & Mobile Haptics Engineer)
עליך ליצור את **זהות הסאונד והמוזיקה העקבית של האפליקציה כולה** — כך שכל מסך, תת-פרק, משחק סיום, כרטיסיית FSRS וניצחון ילווו במוזיקה הרמונית עקבית, באפקטי קול חמים ומדויקים ובמשוב רטט טקטילי (Haptics), ב-**100% אופליין** וללא תלות בקובצי שמע חיצוניים כבדים!

### 3. שרשרת שלבי העבודה המחייבת
* **שלב א' — הלחנת פסי קול פרוצדורליים עקביים ב-Web Audio API (Multi-Track Sequencer)**:
  * בנה מנוע סינתזה רב-ערוצי (Pad חם + Bass רך + Pluck מלודי + Percussion מסונן + Delay/Reverb עדין כדי שהצליל יישמע אולפני ולא "ביפ" של מחשב ישן!) עם **5 תמות מוזיקליות קבועות** הבנויות על מוטיב מוזיקלי משותף (Leitmotif של OpenU Quest):
    1. `theme_splash_menu`: נעימת פתיחה ומפת המסע (מז'ורית, מזמינה ומעוררת השראה).
    2. `theme_study_calm`: מוזיקת Focus/Lo-Fi רכה ושקטה לקריאת תתי-הפרקים (שלא מפריעה לריכוז).
    3. `theme_practice_flow`: מקצב אנרגטי עדין לתרגול FSRS ושאלות אמריקאיות.
    4. `theme_boss_battle`: מוזיקת אקשן דינמית למשחקי הסיום `F01`–`F10` ולדו-קרב 1v1 (עם שכבת מתח שמתגברת כשהזמן או ה-HP יורדים!).
    5. `theme_victory_fanfare`: מנגינת ניצחון חגיגית בסיום פרק או פתיחת תג הישג.
  * הוסף מנגנון **Smooth Crossfade** (1.2 שניות) במעבר בין מסכים, והשהיה אוטומטית כשהאפליקציה עוברת לרקע.
* **שלב ב' — "המנון הקרנל" — שיר/ג'ינגל פתיחה קצר ותמליל אינטראקטיבי למוטיבציה**:
  * כתוב מילות ג'ינגל קליטות וקצרות בעברית על עולמות מערכות ההפעלה + ליווי מלודי ב-Sequencer שניתן להפעיל בלחיצה במסך האודות/פתיחה.
* **שלב ג' — ספריית 18 אפקטי SFX הרמוניים**:
  * `tap`, `nav_switch`, `toggle`, `card_flip`, `correct` (עלייה הרמונית לפי סולם פנטטוני עם `combo` 1–10!), `wrong` (צליל עגול ולא צורם), `hint`, `unlock`, `chest_open`, `xp_tick`, `coin_collect`, `timer_warning`, `boss_hit`, `boss_block`, `boss_defeated`, `level_up`, `chapter_complete`, `streak_freeze_save`.
* **שלב ד' — גשר Haptics מלא (Capacitor Haptics + Web Vibration API) ומיקסר הגדרות**:
  * תבניות רטט מותאמות לכל אירוע + פאנל בקרה צף (שליטה נפרדת בעוצמת מוזיקה, SFX, והפעלת רטט, נשמר ב-`localStorage`) + שחרור נעילת `AudioContext` במגע ראשון במובייל.

### 4. חוזה טכני ודרישות פלט
* רישום תחת `window.OpenU.AudioHaptics`, תחילית `.ou-audio-`, האזנה ל-`EventBus`.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את כל התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `adaptive_music_and_sfx.module.js`
2. `audio_studio_demo.html` (אולפן אינטראקטיבי לשמיעת כל 5 התמות המוזיקליות, הג'ינגל ו-18 האפקטים).
```

---

## פרומפט 04 — אנימציות 60fps, מנוע Game Juice ומפת מסע S-Curve חיה (`MotionAndJourneyMap`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `OpenU_Quest_Wave2_Core_Engines_Pack.zip` (`1wuwIljqDmfQDDy5WYVdwlwHnKbsFO29b`) ו-`OpenU_Quest_20594_Unified_Master_Mobile_App.zip` (`1zl6lK7IuOFfFdG68MS1XOahmqfnfJMXa`) בשלב 3 (`1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`).

### 2. המשימה שלך (Agent 04 — Principal Motion Designer & Journey Map Architect)
עליך לבנות את **מנוע האנימציות וה-Game Juice ב-60fps** ואת **מפת המסע המפותלת (S-Curve Winding Path)** של כל 10 פרקי הקורס — כך שהניווט באפליקציה ייראה חי, מרהיב וזורם בדיוק כמו Duolingo!

### 3. שרשרת שלבי העבודה המחייבת
* **שלב א' — ספריית Game Juice & Spring Physics (`window.OpenU.Juice`)**:
  * כפתורי 3D טקטיליים (`.ou-juice-btn-3d`) עם צל תחתון מוצק, שקיעה ב-4px בלחיצה ואור חולף.
  * מערכת חלקיקים ב-Canvas: `spawnConfetti` (סיום פרק), `spawnXpBurst` (בועות `+XP` שטסות למונה העליון), `spawnStarBurst`, `spawnHeartCrack` (באובדן חיים).
  * אפקטי מיקרו-אינטראקציה: `shakeElement`, `pulseSuccess`, `bossHitFlash`, `flamePulse` (להבת הרצף), ו-`flipCard3D`.
  * תמיכה מלאה ב-`prefers-reduced-motion: reduce`.
* **שלב ב' — מפת המסע המפותלת (`window.OpenU.JourneyMap`) לכל 10 היחידות**:
  * רינדור שביל SVG גלי (S-Curve) במרכז מסך המובייל עם כותרת יחידה דביקה צבעונית (Sticky Unit Banner) המתחלפת אוטומטית בגלילה בין פרק 1 לפרק 10.
  * 5 סוגי תחנות מונפשות על השביל:
    1. `subchapter`: תחנת לימוד תת-פרק עם טבעת התקדמות היקפית (`stroke-dashoffset`), אייקון ייעודי, 1–3 כוכבים, והילה פועמת בתחנה הפעילה עם בועית "התחל כאן!".
    2. `lab`: תחנת מיקרו-סימולציה בצבע טורקיז.
    3. `chest`: תיבת אוצר במרכז הפרק שנפתחת באנימציה להענקת Kernel Bits.
    4. `rescue`: תחנת חילוץ פערים שמופיעה כשיש טעויות פתוחות באותו פרק.
    5. `finale`: צומת הבוס הגדול בסוף כל פרק (למשחקי `F01`–`F10`) עם כתר ודמות `glitch_bug`.
  * **שילוב הדמויות המלוות על השביל**: בכל פרק מופיעה הדמות המתאימה לצד השביל בנקודות אסטרטגיות עם בועת דיבור קצרה.
  * **נעילה הדרגתית (Progressive Unlocking)** + מתג "🔓 מצב חזרה חופשית" בסרגל העליון + כפתור צף "🎯 קפוץ לשלב שלי".

### 4. חוזה טכני ודרישות פלט
* רישום תחת `window.OpenU.Juice` ו-`window.OpenU.JourneyMap`, תחיליות `.ou-juice-` ו-`.ou-map-`.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את כל התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `motion_and_journey_map.module.js`
2. `motion_map_demo.html` (דמו חי מלא של כל 10 העולמות עם כל האנימציות והצמתים).
```

---

## פרומפט 05 — ביקורת עומק, השלמה ושכתוב פדגוגי מלא: פרקים 1 עד 5 (`ContentAudit 1–5`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, יסודית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא ולהשוות אחד-מול-אחד
* **קובצי היעד לבדיקה**: `ch01_full_mobile_unit.bundle.json` (`1PGw6gh5oGiYtcB84Xk_bykUfPDmJW0wS`), `ch02_full_mobile_unit.bundle.json` (`1o_B9jpBEzdDiI4upgnO0WMfeQ5A-0vJt`), `ch03_full_mobile_unit.bundle.json` (`1g2tfbf3Hzd7mMUMpR2dmDdAEjv_i7sm5`), `ch04_full_mobile_unit.bundle.json` (`1a-XTqJNIERN2vTlu5_ZnTlGG5t7zYxaR`), `ch05_full_mobile_unit.bundle.json` (`1L2Y-W-Z8YGD-xSZ--X_nLXXLpv7B3Dvi`).
* **קובצי המקור האמיתיים להצלבה (תיקיית "סיכום" `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`)**: `chapter_1.html` (`1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL`), `chapter_2.html` (`1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H`), `chapter_3.html` (`1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej`), `chapter_4.html` (`1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D`), `chapter_5.html` (`1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq`), ו-`full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`).

### 2. המשימה שלך (Agent 05 — Chief Academic Content Auditor & Mobile Pedagogical Writer, Ch 1–5)
עליך לבצע **ביקורת כירורגית, השלמת חוסרים ושדרוג מלא** של כל תתי-הפרקים בפרקים **1 עד 5** (`1.1`–`1.7`, `2.1`–`2.5`, `3.1`–`3.6`, `4.1`–`4.5`, `5.1`–`5.5`) כדי שהתוכן יהיה תואם ב-100% למקור, כתוב בשפה קלילה ומזמינה, ומושלם לקריאה בסמארטפון!

### 3. שרשרת שלבי העבודה המחייבת
1. **הצלבת כיסוי 100% מול קובצי המקור**: עבור תת-פרק אחר תת-פרק ובדוק שלא הושמט שום מושג, נוסחה, דוגמת קוד, טבלת השוואה או מקרה קצה (למשל: 11 שלבי Syscall, נוסחת $1-p^n$, השוואת ULT מול KLT, פתרון פטרסון, Bounded Buffer סדר הסמפורים, כל 10 אלגוריתמי החלפת דפים כולל Aging ו-WSClock, חישובי Inode ישיר/עקיף, `fsck`, RAID 0–6, SSD FTL/TRIM).
2. **שדרוג 3 מצבי הקריאה בכל תת-פרק**:
   * `eyeLevelHtml`: הסבר קליל, רציף, בגובה העיניים כמו שיעור פרטי — פסקאות קצרות של 2–4 שורות, קופסאות "💡 אינטואיציה", קופסאות "⚠️ מוקש במבחן", וללא טבלאות רחבות שנחתכות במסך צר.
   * `formalHtml`: כל ההגדרות המדויקות, הנוסחאות וקטעי הקוד ב-C/POSIX.
   * `summaryCheatSheetHtml`: תמצית בזק מרוכזת לפני בחינה.
3. **חישוב זמן קריאה מתמטי מדויק**: חשב מחדש עבור כל תת-פרק את `estimatedReadMinutes` ו-`readingTimeBadge` לפי כמות המילים בעברית, מונחים באנגלית, שורות קוד/נוסחאות וצעדי סימולציה.
4. **ניקיון מוחלט**: אכיפת המונח **תהליכונים** (אפס מופעים של "חוטי ליבה"), עטיפת מונחי אנגלית/קוד/מתמטיקה בתגי `<span dir="ltr" style="unicode-bidi: isolate">`, והסרת כל הפניה ל-"ספר הקורס / יחידה X".
5. **סכמת JSON אחידה**: ודא שכל 5 הפרקים עומדים במבנה אחיד לחלוטין.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקייה `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `ch01_to_ch05_verified_master.bundle.json`
2. `CONTENT_AUDIT_1_5.md` (דוח ממצאים מפורט לפי תת-פרק).
```

---

## פרומפט 06 — ביקורת עומק, השלמה ושכתוב פדגוגי מלא: פרקים 6 עד 10 (`ContentAudit 6–10`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, יסודית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא ולהשוות אחד-מול-אחד
* **קובצי היעד לבדיקה**: `ch06_full_mobile_unit.bundle.json` (`1AFZETNWssGQUOgXaZn41x4h12cfhnRQH`), `ch07_full_mobile_unit.bundle.json` (`1x0U1lpkPzBNMNEuA_HDYfE2Q9WxlIDZH`), `ch08_full_mobile_unit.bundle.json` (`1Ld9LduMrDsM38Jy9XSaPCIJZYLNgg8bg`), `ch09_full_mobile_unit.bundle.json` (`1lPw2XKgsubP2Dxo8PrCJVorj2Wz84HWG`), `ch10_full_mobile_unit.bundle.json` (`1WHN3PJxzcwD1EnUMUwuizGeAGhAVcskU`).
* **קובצי המקור האמיתיים להצלבה (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`)**: `chapter_6.html` (`1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-`), `chapter_7.html` (`1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt`), `chapter_8.html` (`1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O`), `chapter_9.html` (`10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm`), `chapter_10.html` (`1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8`), ו-`full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`).

### 2. המשימה שלך (Agent 06 — Chief Academic Content Auditor & Mobile Pedagogical Writer, Ch 6–10)
עליך לבצע **ביקורת כירורגית, השלמה ושדרוג מלא** של כל תתי-הפרקים בפרקים **6 עד 10** (`6.1`–`6.7`, `7.1`–`7.10`, `8.1.1`–`8.1.5`, `9.2`–`9.2.3`, `10.1`–`10.7`) מול קובצי המקור!

### 3. שרשרת שלבי העבודה המחייבת
1. **הצלבת כיסוי 100% מול קובצי המקור**: ודא שכל נושא קיים במלואו (4 תנאי קופמן, RAG מופע יחיד מול מרובה, אלגוריתם הגילוי וההבנקאי, Popek-Goldberg ו-VT-x, Shadow PT מול EPT ו-Ballooning/KSM, Lock Holder Preemption, Live Migration, MESI, False Sharing, TSL מול TTS/CAS/MCS, Gang Scheduling, Protection Domains + `SETUID` + ACL מול C-Lists, וכל 6 הקבצים של ממ"נים 11–13 ב-`xv6` ו-Docker).
2. **שדרוג 3 מצבי הקריאה (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`)** מותאמים ב-100% למובייל (פסקאות קצרות, כרטיסי השוואה אנכיים במקום טבלאות רחבות).
3. **חישוב זמן קריאה מתמטי מדויק** (`estimatedReadMinutes` + `readingTimeBadge`).
4. **ניקיון מוחלט**: אכיפת **תהליכונים**, בידוד `dir="ltr"` למונחים באנגלית/קוד, ואחידות סכמת JSON זהה לפרקים 1–5.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `ch06_to_ch10_verified_master.bundle.json`
2. `CONTENT_AUDIT_6_10.md`.
```

---

## פרומפט 07 — 5 משחקי סיום פרק שלמים, עמוקים ומקיפים: פרקים 1–5 (`FinaleGamesA: F01–F05`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `ch01_finale_f01.module.js` (`1Aa2LaWkKA6D64gH5wSAr2tJO0YaSsxxQ`) + `ch01`–`ch05` bundles (`1PGw6gh5oGiYtcB84Xk_bykUfPDmJW0wS`, `1o_B9jpBEzdDiI4upgnO0WMfeQ5A-0vJt`, `1g2tfbf3Hzd7mMUMpR2dmDdAEjv_i7sm5`, `1a-XTqJNIERN2vTlu5_ZnTlGG5t7zYxaR`, `1L2Y-W-Z8YGD-xSZ--X_nLXXLpv7B3Dvi`).
* `exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`) ו-`american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) — להשראת תרחישי מבחן אמיתיים.

### 2. המשימה שלך (Agent 07 — Principal Game Designer & Gameplay Engineer, F01–F05)
עליך לשדרג ולבנות את **5 משחקי הסיום המלאים של פרקים 1 עד 5 (`F01`–`F05`)** כך שכל משחק יהיה **חוויית משחק שלמה, מרתקת, מובנת מיד ועמוקה באמת** — **אפס שאלות אמריקאיות (NO MCQs)!**

### 3. תקן האיכות המחייב לכל משחק (`F01`–`F05`)
* **מסך פתיחה ברור ("איך משחקים?")**: איור/תצוגה קצרה של הכללים, היעד והכפתורים תוך 10 שניות.
* **מערכת קרבות בוס מלאה ב-3 גלים מתפתחים (Wave 1 → Wave 2 → Wave 3)**:
  * מד HP לשחקן (3 לבבות/מגנים) ומד HP לבוס (`glitch_bug`) + מונה Combo + טיימר בונוס.
  * כל פעולה מוצלחת פוגעת בבוס ומשדרת `boss:hit` + `answer:correct` ל-`EventBus`; כל טעות מסבירה מיד *למה* הטעות קרתה בקרנל ומשדרת `boss:miss` + `answer:wrong`.
  * מסך ניצחון בסוף גל 3 עם דירוג 1–3 כוכבים, פירוט XP, ותובנת למידה מסכמת.
* **משחקיות ייעודית וייחודית לכל פרק (מותאמת לנגיעה במובייל על רקע `#ffffff`)**:
  1. **`F01` (פרק 1 — Kernel Gatekeeper & 11-Step Syscall Router)**: מיון בזמן אמת של פקודות מיוחסות מול רגילות ב-Dual Mode (`PSW Mode Bit`), הרכבת 11 שלבי `read()` על מחסנית וטבלת Syscalls, והרכבת ארכיטקטורת מיקרו-קרנל מול מונוליטי מול תקלות דרייבר.
  2. **`F02` (פרק 2 — CPU Dispatcher & Concurrency Commander)**: בניית ציר זמן Gantt אינטראקטיבי ב-FCFS/SRTF/RR, תיקון באגים של Race Condition ו-Deadlock בסמפורים של יצרן-צרכן והפילוסופים הסועדים במבחן Stress של **תהליכונים**, ותזמון זמן אמת (RMS/EDF).
  3. **`F03` (פרק 3 — MMU Translator & WSClock Wheel Master)**: פירוק כתובת 32-ביט דו-רמתית (`PT1 | PT2 | Offset`) דרך TLB, סימולציית אוגרי Aging 8-ביט לאורך 5 תקתוקים, וסיבוב מחוג גלגל WSClock חי מול ביטי $(R, M)$ וזמן וירטואלי.
  4. **`F04` (פרק 4 — Inode Pointer & `fsck` Surgeon)**: ניווט ידני מבלוק לבלוק עבור `/usr/ast/mbox`, חיבור חיצים חי בין `FDT → SFT → Inode` לאחר `fork()`/`dup2()`/`ln`, ותיקון טבלאות בלוקים פגומות ב-`fsck`.
  5. **`F05` (פרק 5 — Disk Arm Navigator & RAID-5 XOR Lab)**: ניווט זרוע דיסק (SSF מול Elevator/SCAN) לצמצום תנועות ראש, שחזור ביטים אבודים ב-RAID 5 באמצעות פעולת `XOR`, וקונפיגורציית העברת DMA עם נעילת דפים (Pinning).

### 4. חוזה טכני ופלט מחייב
* רישום תחת `window.OpenU.FinaleGamesA` (`mount(containerEl, gameId, onComplete)`), תחילית `.ou-finA-`.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקייה `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `finale_games_f01_f05.module.js`
2. `finale_f01_f05_arcade.html` (ארקייד חי שבו אפשר לשחק בכל 5 המשחקים מההתחלה עד הניצחון).
```

---

## פרומפט 08 — 5 משחקי סיום פרק שלמים, עמוקים ומקיפים: פרקים 6–10 (`FinaleGamesB: F06–F10`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* קובצי הפרקים `ch06`–`ch10` bundles (`1AFZETNWssGQUOgXaZn41x4h12cfhnRQH`, `1x0U1lpkPzBNMNEuA_HDYfE2Q9WxlIDZH`, `1Ld9LduMrDsM38Jy9XSaPCIJZYLNgg8bg`, `1lPw2XKgsubP2Dxo8PrCJVorj2Wz84HWG`, `1WHN3PJxzcwD1EnUMUwuizGeAGhAVcskU`).
* `exams_archive.html` (`1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma`).

### 2. המשימה שלך (Agent 08 — Principal Game Designer & Gameplay Engineer, F06–F10)
עליך לבנות את **5 משחקי הסיום המלאים של פרקים 6 עד 10 (`F06`–`F10`)** כמשחקים מלאים, מאתגרים, ברורים ומקיפים למסך מגע — **אפס שאלות אמריקאיות (NO MCQs)!**
כל משחק חייב לכלול מסך "איך משחקים?", 3 גלים מתפתחים (Wave 1–3), מד HP מול הבוס `glitch_bug`, משוב קרנל מיידי, שידור מלא ל-`EventBus`, ומשטח משחק על רקע `#ffffff`.

### 3. מפרט 5 המשחקים המלאים שעליך לבנות
1. **`F06` (פרק 6 — Banker's Safe-State Vault & RAG Breaker)**: זיהוי מעגלים והבחנה בין מופע יחיד לריבוי מופעים בגרף RAG אינטראקטיבי, ניהול דלפק הבנקאי (הקצאה מדומה ומציאת רצף בטוח של 5 תהליכים מול וקטור `Available`), ואכיפת מספור משאבים עולה לשבירת המתנה מעגלית.
2. **`F07` (פרק 7 — Hypervisor Trap-and-Emulate & EPT Architect)**: מבחן Popek-Goldberg (איתור פקודות רגישות שלא זורקות Trap ב-x86), תרגום כתובת דו-ממדי `GVA → GPA → HPA` + ניהול דרייבר בלון (Ballooning) ו-KSM, וניהול Pre-Copy Live Migration במינימום Downtime.
3. **`F08` (פרק 8 — Multicore MESI Cache & Gang Scheduler)**: זיהוי ותיקון **False Sharing** על שורות מטמון של 64 בתים + מעבר מ-`TSL` ל-`TTS`/`MCS Lock`, שיבוץ **תהליכונים** מתקשרים במטריצת Gang Scheduling על 4 ליבות, ואיזון עומסים ב-CC-NUMA.
4. **`F09` (פרק 9 — Protection Matrix & Capability Guardian)**: הובלת תהליך דרך מעברי תחומים חוקיים (`enter` + `SETUID`) וחסימת הסלמת הרשאות, זיהוי זיוף `Capability` קריפטוגרפי, ופתרון פרצת Confused Deputy.
5. **`F10` (פרק 10 — `xv6` Syscall Wire-Up & Docker OverlayFS)**: חיווט קריאת המערכת `cps()` ב-6 קובצי הקרנל של `xv6` והרצת אמולטור חי, הגדרת בועות `PID` & `Mount Namespace` ללא דליפות, והרכבת שכבות Docker + `OverlayFS Copy-Up` + `cgroups`.

### 4. חוזה טכני ופלט מחייב
* רישום תחת `window.OpenU.FinaleGamesB`, תחילית `.ou-finB-`.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `finale_games_f06_f10.module.js`
2. `finale_f06_f10_arcade.html` (ארקייד בדיקה חי לכל 5 המשחקים).
```

---

## פרומפט 09 — שדרוג 61 המיקרו-סימולציות על רקע לבן (`#ffffff`) ואימות צעד-1 (`SubchapterSims`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `subchapter_white_sims.module.js` (`1zr_ZmV3tm6qPBE7yZvGSvNlE9e4Pqwbt`) ו-`subchapter_white_sims_61_units.bundle.json` (`1g4E6-DxJpwlv7pDyQn0cNQzZWmtP3Vwr`) בתיקיית שלב 2 (`1F6tMrqmZ64-swHdwQnLo9rxMZcDKsRzn`).

### 2. המשימה שלך (Agent 09 — Simulation Visual QA & White-Surface Polish Director)
עליך לבדוק, לשדרג ולהקשיח את כל **61 המיקרו-סימולציות** שנוצרו לתתי-הפרקים כדי שכולן יעבדו חלק ב-100% על מסך סמארטפון צר (`360px`–`430px`), ללא שום באג ויזואלי או טקסטואלי!

### 3. שרשרת שלבי הבדיקה והשדרוג המחייבת
1. **אימות צעד 1 (`Step 1` Non-Blank Audit)**: בדוק תכנותית שכל אחת מ-61 הסימולציות מציירת את צעד 1 במלואו מיד עם הטעינה הראשונה (ללא צורך ללחוץ קדימה ואז אחורה!).
2. **רקע לבן נקי `#ffffff` וכפתורי צעדים עגולים**: ודא שמשטח ה-SVG/Canvas של כל 61 הסימולציות הוא `#ffffff` טהור עם ניגודיות חדה (גם כשמצב לילה של האפליקציה מופעל!) וכפתורי ניווט צעדים עגולים גדולים לאגודל.
3. **התאמת Responsive SVG ו-BiDi**: ודא שכל תיבת SVG משתמשת ב-`viewBox` רספונסיבי ללא חיתוך טקסט בצדדים, שכל המונחים משתמשים ב-**תהליכונים**, ושהוספת תיעוד קישור ישיר לכל `subchapterId` (`1.1`–`10.7`).
4. **מערכת בקרת תקינות עצמית (`runSimSelfTest()`)**: פונקציה שעוברת בלולאה על כל 61 המזהים ומאמתת רינדור תקין ללא שגיאות JS.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `subchapter_white_sims_v2_verified.module.js`
2. `subchapter_sims_qa_report.json` + `subchapter_sims_gallery_v2.html`.
```

---

## פרומפט 10 — השלמת סוכן 14: 116 שאלות MCQ \+ 321 כרטיסיות FSRS v4.5 \+ משחק Speed-Match (`PracticeArena`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `Stage_02_OS_20594_Complete_Content_And_10_Engines_Bundle.zip` (`1PlCHQErYyUvbKvZcDjr5SejHl-6XziGc`) — המכיל את `exams_mcq.bank.json` (116 שאלות) ו-`flashcards.deck.json` (321 כרטיסיות).
* `american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) בתיקיית `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`.

### 2. המשימה שלך (Agent 10 — Adaptive Practice, FSRS v4.5 & MCQ QA Lead)
עליך להשלים במלואו את מאגר התרגול החכם ולבנות את זירת השינון האדפטיבית של האפליקציה:
1. **אימות ומיפוי 116 השאלות האמריקאיות**:
   * ודא 100% תאימות ל-`american_question.html` (לרבות 5 מסיחים בשאלה 5, אפס פלייסהולדרים שבורים, בידוד BiDi).
   * שייך כל שאלה לשדה `subchapterId` המדויק (`"1.1"` עד `"10.7"`).
   * הוסף הסבר מלא לתשובה הנכונה + מערך `distractorExplanations` המנמק במשפט חד לכל מסיח שגוי למה הוא שגוי!
2. **אימות ומיפוי 321 כרטיסיות ה-FSRS**: שייך כל כרטיסייה ל-`subchapterId` המדויק, נרמל למונח **תהליכונים**, ותמוך בסכימה מאוחדת (`term`/`definition` + `front`/`back`/`match`).
3. **מנוע FSRS v4.5 מלא + 2 מצבי משחק למובייל (`window.OpenU.PracticeArena`)**:
   * חישוב מתמטי מלא של `Stability`, `Difficulty`, `Retrievability` ותצוגת זמני החזרה על 4 כפתורי הדירוג (`שכחתי / קשה / טוב / קל`).
   * מצב כרטיסיות 3D + Swipe באצבע + רנדומיזציה חכמה של סדר השאלות בתפריט התרגול.
   * **משחק Speed-Match (60 שניות)**: לוח 10 אריחים (מושגים מול הגדרות) עם מכפיל Combo (`x1`–`x4`) ושידור אירועים ל-`EventBus`.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `linked_mcq_and_fsrs_v3.bundle.json`
2. `fsrs_practice_arena.module.js`
3. `practice_arena_demo.html`.
```

---

## פרומפט 11 — זירת 36 מועדי בחינות (2020–2026), רדאר חולשות 10-צירי ואימוני חילוץ (`ExamsAndRadar`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `interactive_exams_workouts.bundle.json` (`1Vj_pMO5v1ZHDBWF6T9YFkpl3tcNr9XqQ`), `interactive_exams_workouts.module.js` (`1zqz-K8jGUGLEmtg1X2PqqvO6n5-MlDin`), ו-`exams_archive_2020_2026_36_dates_20594.bank.json` (`1YLvdKXa4PE4Ef4_I6zMgksiDNWTCG-1M`) בתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`.

### 2. המשימה שלך (Agent 11 — Exam Simulator & Weakness Analytics Lead)
עליך לשדרג ולחבר את זירת 36 מועדי הבחינות ו-149 האימונים המודרכים אל מערכת **רדאר חולשות ובנק טעויות אישי**:
1. **ליטוש זירת המבחנים**: פתרון מודרך שלב-אחר-שלב (ללא תיבת "חצי פתרון" מבלבלת; כפתור רמז קופץ לשלב 2; הסברים בהירים של 4–10 שורות לכל שלב; סינון לפי מועד, נושא, או רמת קושי).
2. **מאזין שליטה גרנולרי (`MasteryTracker`)**: עוקב אחרי הצלחות וכישלונות בכל 58 תתי-הפרקים ומחשב ציון מוכנות לבחינה (`0%–100%`).
3. **גרף רדאר קורי עכביש 10-צירי ב-SVG על רקע `#ffffff`**: מציג ויזואלית את החוזקות והחולשות בכל 10 פרקי הקורס.
4. **בנק טעויות + מחולל "🚑 סשן חילוץ 5 דקות"**: מרכז אוטומטית את כל הטעויות של הסטודנט ובונה אימון תיקון ממוקד (שמוחק טעות רק אחרי 2 הצלחות רצופות).

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `exams_and_weakness_radar.module.js`
2. `exams_radar_demo.html`.
```

---

## פרומפט 12 — מנוע ניקוד, כלכלת XP, משימות יומיות, Streak Freeze ו-30 תגי הישג (`Economy`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `01_ניתוח_עומק_28_פלטפורמות_לימוד_ופסיכולוגיית_גיימיפיקציה` (`1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM`) בתיקייה `1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t`.

### 2. המשימה שלך (Agent 12 — Gamification Economy, Scoring & Progression Architect)
עליך לתכנן ולתכנת את **מנוע הניקוד האחיד, כלכלת האפליקציה, המשימות היומיות, הרצף (Streak) ו-30 תגי ההישג**:
1. **מנוע ניקוד אנטי-צ'יט (`ScoringEngine`)**: נוסחאות מדויקות לצבירת XP (קריאת תת-פרק, השלמת סימולציה, מכפיל Combo `x1.2`–`x2.5`, דירוג 1–3 כוכבים במשחקי `F01`–`F10`, וניצחון בדו-קרב), עם מעקב Idempotent שמונע ניפוח XP מרענון חוזר של אותו שלב.
2. **רצף יומי (`Streak Engine`) + מגן הקפאת רצף (`Streak Freeze`)**: חישוב לפי אזור הזמן `Asia/Jerusalem`, רכישת עד 2 מגנים בחנות, ואנימציית הצלת רצף אוטומטית.
3. **מחולל 3 משימות יומיות (`Daily Quests`)** המתחלפות כל יום בחצות + תיבת אוצר יומית.
4. **חנות Kernel Bits + 30 תגי הישג (`Achievements`)**: תגים מדורגים עם שמות שנונים מקורס מערכות הפעלה, כולל אייקונים ו-Toast חגיגי.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `scoring_economy_achievements.module.js`
2. `economy_v2_demo.html`.
```

---

## פרומפט 13 — ליגות שבועיות, דו-קרב 1v1 ומעבדת קוד קרנל למגע (`SocialAndCode`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `02B_מפרט_הנדסי_מלא_Social_Leagues_Friend_Codes_ו_1v1_Kernel_Duels` (`1a768APTRbjqwjR9bkHMhrgvoTXaVxsYOZUS1JU4nCbU`) בתיקייה `1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr`.

### 2. המשימה שלך (Agent 13 — Multiplayer Duels & Mobile Tap-to-Code Architect)
עליך לבנות שני מנועים אינטראקטיביים מלאים:
1. **ליגות שבועיות ב-6 דרגות + קודי חברים + דו-קרב 1v1 (`Kernel Duel`)**:
   * לוח ליגה של 20 משתתפים (אזור עלייה ירוק / הישארות / ירידה אדום), חיבור ל-Supabase + בוטים חכמים במצב Offline.
   * קרב ראש-בראש בן 5 סיבובים מוגבלים בזמן (20 שניות לסיבוב) עם התנגשות 2 הדמויות בראש המסך ובונוס מהירות.
2. **מעבדת קוד קרנל למגע (`Tap-to-Code Sandbox`) — ללא הקלדה במקלדת!**:
   * עורך אסימוני קוד (Chips) למובייל עם 15 אתגרי קוד אמיתיים ב-C, POSIX, `xv6` ו-Linux CLI (`fork()`/`wait()`, סמפורים, `pipe()`+`dup2()`, `sysproc.c`/`proc.c` ב-xv6, `chmod`/`ln`/`docker`), ומנוע Trace שמדגים שורה-אחר-שורה את הפלט ועץ התהליכים על רקע `#ffffff`.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `social_duels_and_code_lab.module.js`
2. `social_code_demo.html`.
```

---

## פרומפט 14 — דאטה-בייס 3 שכבות (Dexie.js, Supabase SQL, RITE Sync, Service Worker) \+ מנוע BiDi ונגישות (`OfflineDB & ThemeA11y`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* `Stage_01_Unified_Architecture_And_DB_Bundle.zip` (`1saydWYMVJhEnopfcDODjMSiQV0SX7f0q`) ו-`02A_מפרט_הנדסי_מלא_3_Tier_Data_Architecture_Offline_First_ו_Dexie` (`1gV_zbELxDAcuALe8fP33hKOT244BgIumMJBznlmm804`).
* `OpenU_Quest_Wave2_Core_Engines_Pack.zip` (`1wuwIljqDmfQDDy5WYVdwlwHnKbsFO29b`).

### 2. המשימה שלך (Agent 14 — Distributed Offline-First Storage, SQL & BiDi/Theme Architect)
עליך לבנות ולאמת את **תשתית הנתונים החינמית בת 3 השכבות + שכבת ה-BiDi והנגישות**:
1. **`offline_db_rite_sync.module.js`**: מסד נתונים מקומי ב-IndexedDB/Dexie.js עם 6 טבלאות (`userProfile`, `subchapterProgress`, `fsrsCards`, `mistakeBank`, `dailyQuests`, `riteOutbox`), תור סנכרון RITE אידמפוטנטי (`idempotencyKey` UUID v4) ל-Supabase, וכפתורי ייצוא/ייבוא גיבוי JSON מקומי.
2. **`00_unified_supabase_master_schema.sql`**: סכימת PostgreSQL מלאה ומוכנה להרצה ב-Supabase עם RLS ופונקציות RPC (`submit_rite_sync_batch`, `claim_friend_code`).
3. **`sw.js`**: Service Worker מלא עם אסטרטגיית `Cache-First` לנכסים ו-`Network-First` לליגות.
4. **`a11y_bidi_themes_v2.module.js`**: מנרמל BiDi אוטומטי לעברית+אנגלית+מתמטיקה (`unicode-bidi: isolate`), 3 ערכות נושא (`light` / `sepia` / `dark` OLED — תוך שמירת `#ffffff` לכל הסימולציות!), ושליטה בגודל גופן.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `offline_db_rite_sync.module.js`
2. `00_unified_supabase_master_schema.sql`
3. `sw.js`
4. `a11y_bidi_themes_v2.module.js` + `db_and_themes_demo.html`.
```

---

## פרומפט 15 — צינור פרסום לאנדרואיד (`il.ac.openu.quest`), Google Play, הרחבה רב-קורסית ואיחוד סופי (`Android & MasterFusion`)

```
🛑 אתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה מאפס בפרויקט OpenU Quest.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* תיקייה `05_Android_Build_Pipeline_And_Google_Play_Publishing` (`18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE`) ו-`05_13_OpenU_Quest_Android_Complete_Starter_Kit_v2.zip` (`1xb4m7fp5niJnWiVsL3AnWKc3Nr3pOsZR`).
* תיקייה `03_Modular_File_System_And_Multi_Course_Architecture` (`1KwsUCzRG86KAOu3690o8CCSb4SclgIjv`) ותיקייה `06` (`1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL`).

### 2. המשימה שלך (Agent 15 — Android Release Engineer, Multi-Course Architect & Master Fusion Builder)
עליך לבנות את **חבילת ההשקה המלאה לאנדרואיד ו-Google Play** + **סקריפט האיחוד וה-QA הסופי** שייקח את כל תוצרי סוכנים `01`–`14` וייצר מהם את אפליקציית הייצור הסופית:
1. **גשר אנדרואיד מלא (`native_bridge.module.js`)**: טיפול ב-`Safe Area`, Status Bar, Splash Screen, וכפתור Back הפיזי באנדרואיד (`@capacitor/app`) שיחזור מסך אחורה בתוך האפליקציה במקום לצאת ממנה.
2. **צינור בנייה והפצה חינמי (`il.ac.openu.quest`)**: `capacitor.config.json`, `package.json`, `manifest.webmanifest`, `twa-manifest.json` (Bubblewrap), אייקונים אדפטיביים, טקסטי שיווק לחנות בעברית/אנגלית, מדיניות פרטיות, ו-`.github/workflows/build-android.yml` להפקת APK ו-AAB חתומים ב-GitHub Actions.
3. **תבנית הרחבה רב-קורסית (`courses.catalog.json` + מדריך ETL)**: הוספה מהירה של `20109` (לינארית 1), `20474` (אינפי 1), `20441` (Java) ו-`20582` (שפות תכנות).
4. **סקריפט האיחוד וה-QA האוטומטי (`master_fusion_production_builder.py`)**: סקריפט שקולט את כל קובצי `08_Wave1_And_Wave2_Agent_Outputs`, מאמת 58 תתי-פרקים, 10 משחקי סיום ללא MCQ, 61 סימולציות `#ffffff`, 116 שאלות MCQ, 321 כרטיסיות FSRS, 36 מועדי בחינות, מונח **תהליכונים** ותקינות JS/CSS, ומייצר את `OpenU_Quest_20594_Production_Master_App.html` + תיקיית `www/` לאנדרואיד.

📤 **חובת העלאה ואימות סופי ב-Google Drive**:
העלה את התוצרים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`):
1. `android_play_release_kit.bundle.zip`
2. `master_fusion_production_builder.py`
3. `PLAY_STORE_AND_FUSION_RUNBOOK.md`.
```

