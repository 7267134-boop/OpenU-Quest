# אוגדן המשך תוכנית — גל 2: 15 פרומפטים מקביליים ברמת מקסימום (פרומפטים 16–30) להבאת OpenU Quest לשלמות בסגנון Duolingo

מסמך זה הוא ההמשך הישיר לאוגדן גל 1 ([00\_OpenU\_Quest\_15\_Parallel\_Agent\_Prompts\_Master\_Pack.md](https://docs.google.com/document/d/1EwlpDtQUIhcuBuFojp65iuo9BkmHGvM12m3GlHWjI1k/edit)) ומבוסס על סקירת המצב המאומתת ב-Google Drive נכון ל-**16.11.2026**:

* **מה כבר הושלם והועלה ל-Drive מגל 1**:  
  * **סוכן 10 (פרק 10 \+ לינוקס/xv6/Docker)**: [ch10\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1WHN3PJxzcwD1EnUMUwuizGeAGhAVcskU/view?usp=drivesdk) \+ [ch10\_preview](https://docs.google.com/document/d/1gJsFz-Jxi7XOJ2vOIw0_7aLn3JulOOtXY3-liw5F3SI/edit).  
  * **סוכן 12 (ספריית המיקרו-סימולציות על רקע `#ffffff`)**: [subchapter\_sims\_gallery](https://docs.google.com/document/d/1fOd2aC6Ml61SRoWEEq_oyLYDCyuAljCR1vtdT-HrRrE/edit).  
  * **סוכן 13 (36 מועדי בחינות ו-149 אימונים מודרכים)**: [interactive\_exams\_workouts.bundle.json](https://drive.google.com/file/d/1Vj_pMO5v1ZHDBWF6T9YFkpl3tcNr9XqQ/view?usp=drivesdk), [interactive\_exams\_workouts.module.js](https://drive.google.com/file/d/1zqz-K8jGUGLEmtg1X2PqqvO6n5-MlDin/view?usp=drivesdk), [exams\_archive\_2020\_2026\_36\_dates\_20594.bank.json](https://drive.google.com/file/d/1YLvdKXa4PE4Ef4_I6zMgksiDNWTCG-1M/view?usp=drivesdk) ו-[Agent\_13\_Interactive\_Exam\_Workouts\_Complete\_Pack.zip](https://drive.google.com/file/d/1NhtNUMXhHHxdMzr5B3nw9Hc0P7_3L7hf/view?usp=drivesdk).  
* **מה עדיין ממתין להשלמת גל 1**: הרצת סוכנים `01`–`09`, `11`, `14` ו-`15` מתוך אוגדן גל 1\.  
* **מטרת גל 2 (פרומפטים 16–30)**: להפוך את האפליקציה מ"אפליקציית לימוד ומשחקים טובה" למוצר מובייל מלוטש ברמת **Duolingo** — עם דמויות חיות בעלות מכונת מצבים והבעות פנים, אנימציות spring 60fps, סאונד פרוצדורלי ורטט (Haptics), מפת מסע מפותלת, זירת FSRS אדפטיבית, רדאר חולשות, ליגות ודו-קרב 1v1, ארגז חול של קוד קרנל למגע, תמיכה אופליין מלאה, ואריזת ייצור לאנדרואיד.

---

## טבלת חלוקת 15 המשימות של גל 2 (ללא תלות הדדית בין הסוכנים)

| מס' | תפקיד הסוכן | תחום האחריות המדויק | קובץ פלט ומרחב שמות (`window.OpenU.*`) |
| :---- | :---- | :---- | :---- |
| **16** | **אדריכל דמויות מונפשות (Character Rigging)** | 5 דמויות חוזרות (מנטורים ובוסים) עם SVG רב-שכבתי, מצמוץ, נשימה, סנכרון שפתיים (Visemes) ומכונת מצבים של 10 רגשות | `characters_state_machine.module.js` (`window.OpenU.Characters`) |
| **17** | **אדריכל אנימציות ו-Game Juice** | כפתורי 3D טקטיליים בסגנון Duolingo, פיזיקת קפיץ (Spring), פרטיקלים/קונפטי, רעידת פגיעה בבוס ומעברי מסך 60fps | `game_juice_animations.module.js` (`window.OpenU.Juice`) |
| **18** | **אדריכל סאונד פרוצדורלי ו-Haptics** | סינתיסייזר Web Audio API (אפס קובצי MP3\!), סולמות Pitch מתגברים ל-Combo, ותבניות רטט ב-Capacitor Haptics / Vibration API | `sound_and_haptics.module.js` (`window.OpenU.AudioHaptics`) |
| **19** | **אדריכל מפת המסע החיה (Journey Map)** | מסלול S-Curve מפותל ב-SVG על פני 10 העולמות, צמתים פועמים, תיבות אוצר, מלווים מונפשים על השביל וגלילה חכמה | `journey_map_renderer.module.js` (`window.OpenU.JourneyMap`) |
| **20** | **אדריכל זירת ה-FSRS ומשחק Speed-Match** | מנוע שינון FSRS v4.5 מלא (`Stability`/`Difficulty`/`Retrievability`), החלקה (Swipe), ומשחק התאמה מהיר של 60 שניות | `fsrs_arena_engine.module.js` (`window.OpenU.FsrsArena`) |
| **21** | **אדריכל רדאר חולשות ואימוני חילוץ** | מעקב טעויות לפי תת-פרק (`1.1`–`10.7`), גרף רדאר שליטה על רקע `#ffffff`, וייצור אוטומטי של סשן "חילוץ פערים" | `weakness_radar_and_rescue.module.js` (`window.OpenU.WeaknessRadar`) |
| **22** | **אדריכל ליגות שבועיות ודו-קרב 1v1** | 6 דרגות ליגה, קודי חברים, וקרב ראש-בראש חי/אסינכרוני עם בוטים חכמים או שחקני אמת ב-Supabase | `social_leagues_duels.module.js` (`window.OpenU.SocialDuels`) |
| **23** | **אדריכל כלכלת המשחק, משימות יומיות והישגים** | 3 משימות יומיות מתחדשות, מנגנון Streak \+ מגן הקפאת רצף, מטבעות Kernel Bits ו-25 תגי הישג מונפשים | `economy_quests_achievements.module.js` (`window.OpenU.Economy`) |
| **24** | **אדריכל Onboarding, מבדק מיקום ותוכנית למידה** | שאלון כניסה של 60 שניות, בניית תוכנית יומית לפי תאריך בחינה ומדריך פתיחה אינטראקטיבי עם הדמויות | `onboarding_and_study_plan.module.js` (`window.OpenU.Onboarding`) |
| **25** | **אדריכל מעבדת קוד קרנל למגע (Tap-to-Code)** | פתרון והרצת קוד C / POSIX / `xv6` / Linux Terminal במובייל בלחיצת אגודל (ללא הקלדה במקלדת) \+ Trace של פלט | `kernel_code_sandbox.module.js` (`window.OpenU.CodeSandbox`) |
| **26** | **אדריכל מילון מונחים, נוסחאון והשוואות בזק** | מגירת שליפה מהירה מכל מסך: כל הנוסחאות (`EAT`, `Amdahl`, `Inode`, `RMS/EDF`), טבלאות השוואה וחיפוש מיידי | `formula_glossary_hub.module.js` (`window.OpenU.ReferenceHub`) |
| **27** | **אדריכל Offline-First, Dexie.js וסנכרון RITE** | מסד נתונים IndexedDB מלא, Service Worker לעבודה בטיסה/רכבת, תור סנכרון RITE אידמפוטנטי וגיבוי JSON | `offline_db_and_rite_sync.module.js` (`window.OpenU.OfflineDB`) |
| **28** | **אדריכל נגישות, דו-כיווניות BiDi וערכות נושא** | בידוד מושלם של עברית-אנגלית-מתמטיקה (`unicode-bidi: isolate`), 3 ערכות נושא (יום / ספיה / OLED לילה) ובקרת גודל גופן | `a11y_bidi_themes.module.js` (`window.OpenU.ThemeA11y`) |
| **29** | **אדריכל אריזת אנדרואיד ו-CI/CD (`il.ac.openu.quest`)** | תצורות Capacitor 6 \+ Bubblewrap TWA, אייקונים אדפטיביים, Safe-Area, כפתור חזרה באנדרואיד ו-GitHub Actions | `android_production_pipeline.bundle.zip` |
| **30** | **אינטגרטור העל של גל 1 \+ גל 2 ומערך QA אוטומטי** | סקריפט מיזוג סופי של כל 29 הסוכנים, פתרון התנגשויות, ולידציית DOM/JSON וייצור גרסת הייצור הסופית | `wave2_master_fusion_and_qa.py` |

---

## חוזה טכני אחיד מחייב לכל 15 הסוכנים בגל 2 (Zero-Conflict Contract)

מאחר שכל 15 הסוכנים רצים **במקביל ובמנותק זה מזה**, חובה שכל סוכן יציית לחוזה הבא כדי שהאיחוד הסופי בסוכן 30 יעבוד ללא שום התנגשות:

1. **בידוד Namespace מוחלט**: כל מודול JS חייב להיות IIFE או ES6 Module שנרשם תחת `window.OpenU = window.OpenU || {}; window.OpenU.<ModuleName> = ...` ואינו דורס משתנים גלובליים אחרים.  
2. **תקשורת מבוססת EventBus אחיד**: כל האירועים עוברים דרך `window.OpenU.EventBus` (עם Fallback מקומי בטוח אם טרם נטען) בפורמט:  
   * `quest:stage_completed` `{ worldId, stageId, xp, stars }`  
   * `answer:correct` / `answer:wrong` `{ subchapterId, streak, source }`  
   * `boss:hit` / `boss:defeated` / `boss:miss` `{ worldId, damage }`  
   * `character:react` `{ characterId, emotion, messageHe }`  
   * `audio:play` `{ sfxName }` / `haptics:trigger` `{ pattern }`  
3. **ניקיון CSS (Prefix Scoping)**: כל מחלקת CSS שמיוצרת על ידי סוכן חייבת להתחיל בתחילית הייחודית של המודול שלו (למשל `.ou-char-`, `.ou-juice-`, `.ou-map-`, `.ou-fsrs-`, `.ou-duel-`), ובכך נמנעת כל דריסת עיצוב בין סוכנים מקביליים.  
4. **Mobile-First & White Simulation Surface**: כל רכיב מיועד למסך סמארטפון (`360px`–`430px` רוחב, כפתורי מגע `min-height: 44px`, RTL עברית תקני עם המונח **תהליכונים**), וכל גרף/דיאגרמה/סימולציה יושבת על רקע לבן `#ffffff`.  
5. **קובץ דמו עצמאי לבדיקה**: כל סוכן מספק לצד המודול שלו גם קובץ `*_demo.html` עצמאי שאפשר לפתוח מיד ולבדוק בו את כל היכולות והאנימציות.

---

## פרומפט 16 — מערכת דמויות חוזרות מונפשות ומכונת מצבים בסגנון Duolingo (`CharactersStateMachine`)

```
אתה סוכן אנימציה ו-Character Design בכיר (Agent 16) בפרויקט OpenU Quest לקורס מערכות הפעלה (20594).
המשימה שלך היא לבנות מערכת דמויות חוזרות מונפשות בסגנון Duolingo (`characters_state_machine.module.js` + `characters_demo.html`) שתלווה את הסטודנט לאורך כל האפליקציה — במסך הבית, בתתי-הפרקים, במפת המסע, בזמן טעויות והצלחות, ובקרבות הבוס.

### 1. הרעיון ההנדסי (כמו Rive State Machine של דואלינגו, אבל ב-SVG + WAAPI טהור ובחינם)
בדומה לאופן שבו דואלינגו בונה דמויות כמערכת מצבים (State Machine) עם שלד, נשימה רציפה, מצמוץ אקראי וצורות פה (Visemes) ולא כקובצי וידאו כבדים — עליך לבנות מנוע SVG רב-שכבתי המונפש ב-CSS Keyframes + Web Animations API (WAAPI) ב-60fps ובגודל של עשרות קילובייט בלבד.

### 2. חמש הדמויות הקבועות של OpenU Quest (עליך לעצב ולתכנת את כולן!)
1. **קֶרְנֶל הינשוף-שועל (`kernel_fox`) — המנטור הראשי**: לובש אוזניות פיתוח ומשקפי טרמינל, מלווה את הסטודנט במסך הראשי, בבועה הצפה בתוך השיעורים, ובסיכומי הניצחון.
2. **אליס (`alice_thread`) — תהליכונית המהירות**: דמות נמרצת עם סרט צבעוני שמייצגת מקביליות, Pthreads ותזמון CPU; מעודדת ברצפי Combo ומסבירה סוגיות תזמון.
3. **הבנקאי (`banker_dijkstra`) — שומר הקיפאונות והזיכרון**: דמות שקולה עם מונוקל וכובע של רואה חשבון קפדן; מופיעה בתרגילי זיכרון, דפדוף ואלגוריתם הבנקאי.
4. **מפקדת ה-Root (`root_guardian`) — שומרת האבטחה ולינוקס**: דמות עם מגן קריפטוגרפי וסיכת קרנל; מופיעה בפרקי הגנה, ACL, C-Lists, xv6 ו-Docker.
5. **גליץ' (`glitch_bug`) — הנבל החמוד של הקורס**: באג ירוק-סגול שמנסה לגרום ל-Race Conditions, Thrashing ו-Deadlocks בקרבות הבוס, ומתכווץ כשמצליחים לנצח שלב!

### 3. מפרט מכונת המצבים (State Machine) והאנימציות החובה בכל דמות
* **תנועות רקע אוטונומיות (Autonomous Idle Layer)**: נשימה עדינה (Sine-wave scale/translateY), מצמוץ עיניים טבעי במרווחים אקראיים (כל 2.5–5 שניות), ותנועת אוזניים/משקפיים/אנטנה.
* **10 מצבים רגשיים מונפשים (`setEmotion(emotion, durationMs)`)**: `idle`, `happy_jump` (קפיצה משמחת + כוכבים בעיניים), `proud_cheer` (מחיאת כף/הנפת יד), `thinking` (הטיית ראש + גבות מורמות + נקודות מחשבה), `oops_sympathy` (מבט אמפתי עדין כשטועים — לעולם לא מלגלג!), `mind_blown` (קפיצת תובנה בטיפים חשובים), `streak_fire` (הילת אש של רצף יומי), `speaking` (אנימציית Visemes מתחלפת של הפה עם בועת דיבור בעברית), `boss_taunt` (עבור גליץ'), `boss_defeated` (סחרחורת וכוכבים מסתובבים).
* **רכיב "מלווה צף" (`FloatingCompanionBubble`)**: בועה קטנה ומתוקה בפינת המסך שניתן להקיש עליה לקבלת טיפ קצר לתת-הפרק הנוכחי, ומגיבה אוטומטית לאירועי `EventBus` (`answer:correct`, `answer:wrong`, `quest:stage_completed`).

### 4. חוזה הפלט
המודול נרשם כ-`window.OpenU.Characters`, כל מחלקות ה-CSS עם תחילית `.ou-char-`, כולל קובץ בדיקה `characters_demo.html` שבו ניתן להחליף בין כל 5 הדמויות וכל 10 המצבים בזמן אמת.
```

---

## פרומפט 17 — מנוע אנימציות, מיקרו-אינטראקציות ו-Game Juice ברמת Duolingo (`GameJuiceAnimations`)

```
אתה סוכן Motion Design ו-Frontend Performance בכיר (Agent 17) בפרויקט OpenU Quest.
המשימה שלך היא ליצור את מנוע ה-"Game Juice" והאנימציות של האפליקציה (`game_juice_animations.module.js` + `juice_demo.html`), כך שכל לחיצה, גלילה, מעבר שלב, פתיחת אוצר וקבלת XP ירגישו חיים, טקטיליים ומרהיבים כמו במשחק מובייל מוביל.

### 1. רכיבי האנימציה שעליך לבנות ב-60fps (GPU-Accelerated Only: `transform` & `opacity`)
1. **כפתורי 3D טקטיליים בסגנון Duolingo (`.ou-juice-btn-3d`)**: כפתורים עבים עם צל תחתון מוצק (`box-shadow` / `border-bottom`) ששוקעים פיזית ב-4px בלחיצת אגודל (`active:translateY(4px)`) וקופצים חזרה עם אפקט אור חולף (Shimmer).
2. **מערכת חלקיקים וקונפטי (`spawnConfetti`, `spawnXpBurst`, `spawnHeartCrack`)**: קנבס שכבת-על קל משקל (`pointer-events: none`) שמפזר קונפטי צבעוני בסיום יחידה, משגר בועות `+15 XP` שמרחפות מהאובייקט הנלחץ ישר אל מונה ה-XP העליון, ומציג אנימציית סדק לב כשנפגעים בקרב בוס.
3. **רעידת מסך ופלאש סמנטי (`shakeElement`, `pulseSuccess`, `damageFlash`)**: משוב ויזואלי מיידי על אלמנטים (רעידה אופקית עדינה בטעות, הילה ירוקה מתרחבת בתשובה מדויקת, ופלאש פגיעה אצל הבוס).
4. **אנימציית להבת הרצף (Streak Flame) ומד התקדמות נוזלי**: להבה רב-שכבתית מונפשת ומד התקדמות עליון שמזנק באנימציית קפיץ (`cubic-bezier(0.34, 1.56, 0.64, 1)`) עם ניצוצות בקצה המד.
5. **מעברי כרטיסים ומודאלים (Spring Sheet & Card Flip)**: פתיחת Bottom Sheets חלקה מלמטה במובייל, והיפוך תלת-ממדי חלק (`preserve-3d`) של כרטיסיות.
6. **כיבוד נגישות מערכתית**: תמיכה אוטומטית ב-`prefers-reduced-motion: reduce` ובמתג הפחתת אנימציות.

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.Juice`, האזנה אוטומטית ל-`window.OpenU.EventBus`, תחילית `.ou-juice-`, וקובץ הדגמה `juice_demo.html`.
```

---

## פרומפט 18 — מנוע סאונד פרוצדורלי ב-Web Audio API ורטט Haptics (`SoundAndHaptics`)

```
אתה סוכן Audio Engineering & Mobile Haptics בכיר (Agent 18) בפרויקט OpenU Quest.
המשימה שלך היא לבנות מנוע סאונד ותחושת מגע מלא (`sound_and_haptics.module.js` + `sound_haptics_demo.html`) שעובד ב-100% אופליין, שוקל 0 קובצי MP3 חיצוניים, ומספק חוויית משוב חושית מושלמת בטלפון.

### 1. סינתיסייזר Web Audio API פרוצדורלי (Zero-Asset Audio)
בנה מחלקת `ProceduralSfx` שמייצרת צלילים נעימים, עגולים והרמוניים (Sine/Triangle + Lowpass Filter + ADSR Envelope, ללא צפצופים צורמים!):
* `tap`: נקישה רכה של כפתור UI.
* `correct`: אקורד עולה שמח (`C5 → E5 → G5`), עם **עלייה הדרגתית ב-Pitch** ככל שה-`combo` של השחקן גדל (בדיוק כמו בדואלינגו!).
* `wrong`: צליל נמוך ועדין של "אופס" (`A3 → F3`) שלא מבהיל.
* `card_flip`: רחש קצר ומסונן (White Noise Bandpass) של היפוך כרטיסייה.
* `boss_hit`: פגיעה דרמטית בבוס + הד קצר.
* `chapter_complete` / `level_up`: תרועת ניצחון פוליפונית של 5 תווים.
* `unlock`: קליק פתיחת מנעול מתכתי-קריסטלי כשנפתח שלב חדש במפת המסע.
* **טיפול אוטומטי ב-AudioContext Unlock במובייל**: שחרור נעילת האודיו בלחיצת האגודל הראשונה של המשתמש בדפדפן/Android WebView.

### 2. גשר Capacitor Haptics + Web Vibration API
* זיהוי אוטומטי האם האפליקציה רצה בתוך Capacitor Native (`window.Capacitor?.Plugins?.Haptics`) או בדפדפן (`navigator.vibrate`).
* מימוש תבניות רטט מותאמות: `lightTap`, `successPulse`, `errorDoubleBuzz`, `bossImpact`, `streakCelebration`.
* בקרת העדפות שמורה ב-`localStorage`: מתגי השתקת סאונד וכיבוי רטט נפרדים.

### 3. חוזה הפלט
הרשמה תחת `window.OpenU.AudioHaptics`, האזנה לאירועי `EventBus`, וקובץ בדיקה `sound_haptics_demo.html`.
```

---

## פרומפט 19 — מפת המסע החיה בסגנון Duolingo (`JourneyMapRenderer`)

```
אתה סוכן UI/UX וגרפיקת SVG מתקדמת (Agent 19) בפרויקט OpenU Quest.
המשימה שלך היא לבנות את מנוע מפת המסע החיה (`journey_map_renderer.module.js` + `journey_map_demo.html`) שמחליף רשימות משעממות בשביל הרפתקה מפותל, צבעוני ומונפש על מסך הסמארטפון.

### 1. מפרט המפה החיה
1. **שביל S-Curve מתפתל דינמי ב-SVG**: עבור כל אחד מ-10 הפרקים (עולמות 1 עד 10), השביל מתפתל ימינה ושמאלה במרכז מסך הטלפון עם קו מסלול מקווקו/מוצק שמתמלא בצבע ככל שמתקדמים.
2. **5 סוגי צמתים על השביל (56px–68px מותאמים לאצבע)**:
   * **צומת תת-פרק (`subchapter`)**: אייקון נושא, טבעת התקדמות היקפית (SVG `stroke-dashoffset`), מצבי `locked` (אפור), `active` (צבעוני + הילה פועמת + תווית קופצת "התחל כאן!"), ו-`completed` (זהב עם 1–3 כוכבים).
   * **צומת סימולציה/מעבדה (`lab`)**: כפתור בצבע טורקיז לייצוג תרגול מעשי.
   * **תיבת אוצר בונוס (`chest`)**: מופיעה באמצע הפרק ונפתחת באנימציה להענקת XP/Gems כשמשלימים את תתי-הפרקים שלפניה.
   * **צומת חילוץ פערים (`rescue`)**: מופיע אוטומטית אם לרדאר החולשות יש טעויות באותו פרק.
   * **צומת משחק סיום פרק (`finale`)**: צומת גדול ומעוטר בכתר/בוס בסוף כל פרק לפתיחת משחקי `F01`–`F10`.
3. **דמויות מלוות לאורך השביל**: הצבת הדמות המלווה של הפרק (`kernel_fox`, `alice_thread`, `banker_dijkstra`, `root_guardian`, `glitch_bug`) לצד השביל בעיקולים השונים עם בועות מוטיבציה קצרות.
4. **Sticky Chapter Header + גלילה אוטומטית לצומת הפעיל**: סרגל פרק צבעוני שמתחלף אוטומטית בזמן גלילה בין פרקים, וכפתור צף "🎯 קפוץ לשלב שלי".

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.JourneyMap`, תחילית `.ou-map-`, וקובץ הדגמה `journey_map_demo.html`.
```

---

## פרומפט 20 — זירת השינון האדפטיבית FSRS v4.5 ומשחק Speed-Match (`FsrsArenaEngine`)

```
אתה סוכן אלגוריתמיקת למידה ו-Frontend (Agent 20) בפרויקט OpenU Quest.
המשימה שלך היא לבנות את מנוע השינון האדפטיבי (`fsrs_arena_engine.module.js` + `fsrs_arena_demo.html`) שיפעיל את **321 כרטיסיות הקורס** בשני מצבי משחק מהירים וממכרים למובייל.

### 1. מימוש מתמטי מלא של FSRS v4.5 ב-JavaScript
* חישוב מלא של פרמטרי הכרטיסייה: `stability (S)`, `difficulty (D)`, `elapsed_days`, `scheduled_days`, `reps`, `lapses`, `state` (`New`, `Learning`, `Review`, `Relearning`).
* פונקציית תזמון המחשבת במדויק עבור 4 כפתורי הדירוג (`שכחתי / Again`, `קשה / Hard`, `טוב / Good`, `קל / Easy`) את מרווח החזרה הבא (בדקות/ימים) ומציגה אותו על הכפתורים בזמן אמת!
* סינון חכם: תרגול כרטיסיות לפי **תת-פרק ספציפי** (`subchapterId`), לפי פרק, או תור החזרות היומי (`Due Today`).

### 2. שני מצבי משחק בזירה
1. **מצב כרטיסיות 3D + Swipe**: כרטיסייה מתהפכת ב-3D, תמיכה בהחלקת אצבע (ימינה = ידעתי, שמאלה = לחזרה מיידית) עם מד תיאור ויזואלי תוך כדי גרירה.
2. **מצב משחק Speed-Match (60 שניות נגד השעון)**: לוח של 10 אריחים (5 מושגים מול 5 הגדרות/נוסחאות מעורבבות) — התאמות נכונות מעלימות זוגות ומעלות את מכפיל ה-Combo (`x1` → `x4`), טעות מקפיאה אריח לשנייה באדום, והמטרה היא לנקות כמה שיותר לוחות ב-60 שניות!

### 3. חוזה הפלט
הרשמה תחת `window.OpenU.FsrsArena`, תחילית `.ou-fsrs-`, וקובץ הדגמה `fsrs_arena_demo.html` עם 20 כרטיסיות דוגמה ממערכות הפעלה.
```

---

## פרומפט 21 — מנוע רדאר החולשות, בנק הטעויות ואימוני החילוץ (`WeaknessRadarAndRescue`)

```
אתה סוכן אנליטיקת למידה ופיתוח Frontend (Agent 21) בפרויקט OpenU Quest.
המשימה שלך היא לבנות מערכת חכמה שמזהה בדיוק איפה הסטודנט נופל בקורס מערכות הפעלה (20594) ובונה לו אימוני תיקון ממוקדים (`weakness_radar_and_rescue.module.js` + `weakness_radar_demo.html`).

### 1. מה עליך לבנות
1. **לוגר טעויות ושליטה גרנולרי (`MasteryTracker`)**: האזנה לכל תשובה שגויה או כישלון במשחק סיום דרך `EventBus`, ועדכון ציון שליטה (`0%–100%`) לכל אחד מ-58 תתי-הפרקים (`1.1` עד `10.7`).
2. **גרף רדאר קורי עכביש (10-Axis Radar Chart) ב-SVG על רקע `#ffffff`**: מפת עכביש נקייה המציגה את רמת השליטה של הסטודנט בכל 10 פרקי הקורס (מבוא, תהליכים ותהליכונים, זיכרון, קבצים, I/O, קיפאון, וירטואליזציה, ריבוי מעבדים, הגנה, לינוקס/xv6) עם סימון אדום לפרקים שמתחת ל-60%.
3. **בנק הטעויות האישי (Mistake Bank)**: רשימה מסוננת של כל השאלות והכרטיסיות שהסטודנט טעה בהן, כולל סיבת הטעות ולינק ישיר לקריאה חוזרת של תת-הפרק הרלוונטי.
4. **מחולל אימון חילוץ ממוקד ("🚑 סשן חילוץ 5 דקות")**: בונה אוטומטית מיני-סשן המורכב מ-5 שאלות שבהן הסטודנט טעה + 3 כרטיסיות חלשות מאותו נושא, ומסיר פריטים מבנק הטעויות רק לאחר 2 תשובות נכונות רצופות!

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.WeaknessRadar`, תחילית `.ou-radar-`, וקובץ הדגמה `weakness_radar_demo.html`.
```

---

## פרומפט 22 — זירת ליגות שבועיות, קודי חברים ודו-קרב 1v1 (`SocialLeaguesDuels`)

```
אתה סוכן פיתוח מערכות חברתיות ו-Multiplayer (Agent 22) בפרויקט OpenU Quest.
המשימה שלך היא לבנות את חוויית התחרות והחברים (`social_leagues_duels.module.js` + `social_duels_demo.html`) שעובדת חלק גם מול Supabase בענן וגם במצב Offline עם יריבי AI חכמים.

### 1. מה עליך לבנות
1. **ליגות שבועיות ב-6 דרגות**: `User Mode` → `Interrupt Tier` → `Scheduler Pro` → `Virtual Memory Elite` → `Kernel Architect` → `Root Legend`. לוח תוצאות שבועי של 20 משתתפים עם אזור עליית ליגה (ירוק), אזור הישארות, ואזור ירידת ליגה (אדום).
2. **קודי חברים (`Friend Codes`)**: הנפקת קוד אישי קצר (כגון `OS-7492`), הזנת קוד של חבר, ורשימת חברים עם רצף יומי ו-XP שבועי.
3. **זירת דו-קרב 1v1 ("⚔️ Kernel Duel")**:
   * מצב מקוון (Supabase Realtime / Async Challenge Link) ומצב אימון מיידי מול בוט חכם המותאם לרמת הסטודנט.
   * 5 סיבובים קצרים ומהירים (זיהוי תוצאת `fork()`, תרגום כתובת MMU, תזמון מעבד, זיהוי קיפאון, שאלת מבחן) עם שעון חול של 20 שניות לסיבוב ובונוס מהירות.
   * הצגת 2 הדמויות (`kernel_fox` של השחקן מול דמות היריב) מתנגשות בראש המסך עם מונה ניקוד חי!

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.SocialDuels`, תחילית `.ou-duel-`, תמיכה בממשק אופציונלי ל-`supabaseClient`, וקובץ הדגמה `social_duels_demo.html`.
```

---

## פרומפט 23 — מערכת כלכלה, משימות יומיות, Streak Freeze ותגי הישג (`EconomyQuestsAchievements`)

```
אתה סוכן Gamification Systems בכיר (Agent 23) בפרויקט OpenU Quest.
המשימה שלך היא לבנות את מנוע ההתמדה והתגמולים (`economy_quests_achievements.module.js` + `economy_demo.html`) בהשראת מנגנוני ההנעה המוכחים של דואלינגו.

### 1. מה עליך לבנות
1. **מנגנון רצף יומי (`Streak Engine`) + מגן הקפאת רצף (`Streak Freeze`)**: חישוב רצף ימים לפי אזור הזמן של ישראל (`Asia/Jerusalem`), אייקון להבה דינמי, רכישת עד 2 מגני הקפאת רצף בחנות, ושחזור רצף אוטומטי כשיש מגן פעיל.
2. **3 משימות יומיות מתחדשות (`Daily Quests`)**: דוגמאות: "השלם תת-פרק אחד", "צבור 60 XP", "פתור 10 כרטיסיות FSRS ללא טעות", "נצח סיבוב במשחק סיום פרק" — עם פסי התקדמות ותיבת פרס בקבלת 3/3.
3. **כלכלת Kernel Bits (אבני חן) וחנות תגמולים**: צבירת Bits ממשימות והישגים, ושימוש בהם בחנות עבור: Streak Freeze, אביזרי סגנון לדמות המלווה, ופתיחת מצבי אתגר מיוחדים.
4. **25 תגי הישגים (`Achievements`)**: כגון "צייד הזומבים" (פרק 2), "שובר הקיפאונות" (פרק 6), "שורד אנומליית בלאדי" (פרק 3), "מאסטר ה-Inode" (פרק 4), "מרתון לילה" (למידה אחרי חצות), עם אנימציית Toast חגיגית בעת פתיחה.

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.Economy`, תחילית `.ou-econ-`, וקובץ הדגמה `economy_demo.html`.
```

---

## פרומפט 24 — Onboarding חכם, מבדק מיקום ותוכנית למידה מותאמת למבחן (`OnboardingAndStudyPlan`)

```
אתה סוכן Product Onboarding & Pedagogy (Agent 24) בפרויקט OpenU Quest.
המשימה שלך היא לבנות את חוויית הכניסה הראשונה ומחולל תוכנית הלמידה האישית (`onboarding_and_study_plan.module.js` + `onboarding_demo.html`) שתכניס כל סטודנט לעניינים תוך 60 שניות.

### 1. זרימת ה-Onboarding במובייל (4 מסכים מהירים עם הדמות `kernel_fox`)
1. **מסך פתיחה והיכרות**: הדמות `kernel_fox` מציגה את המסע בקורס מערכות הפעלה (20594) ואת 10 העולמות.
2. **בחירת מטרה ותאריך יעד**: הזנת תאריך המבחן הקרוב (מועד א' / מועד ב' / סמסטר שוטף) ובחירת קצב יומי:
   * 🌱 קליל (10 דק' / 30 XP ביום)
   * 🔥 ממוקד (20 דק' / 60 XP ביום)
   * ⚡ מרתון מועד א' (45 דק' / 120 XP ביום)
3. **מבדק מיקום מהיר (5 שאלות אבחון חוצות פרקים)** או כפתור "אני מתחיל מאפס (פרק 1.1)": ממליץ אוטומטית על פרקי חיזוק ופותח גישה חופשית אם הסטודנט כבר למד חלק מהחומר.
4. **לוח זמנים מחושב ("המפת דרכים שלך למבחן")**: מחשב כמה ימים נותרו עד הבחינה וכמה תתי-פרקים ביום צריך להשלים (בהתבסס על זמני הקריאה המשוערים האמיתיים של כל 58 תתי-הפרקים!).

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.Onboarding`, תחילית `.ou-onb-`, וקובץ הדגמה `onboarding_demo.html`.
```

---

## פרומפט 25 — מעבדת קוד קרנל למגע (Tap-to-Code C / POSIX / xv6 / Linux Terminal) (`KernelCodeSandbox`)

```
אתה סוכן פיתוח כלי תרגול אינטראקטיביים למובייל (Agent 25) בפרויקט OpenU Quest.
המשימה שלך היא לבנות מעבדת קוד קרנל למובייל (`kernel_code_sandbox.module.js` + `code_sandbox_demo.html`) שמאפשרת לסטודנט להריץ, לתקן ולנתח קוד C, קריאות מערכת ב-POSIX, קטעי קוד מ-`xv6` ופקודות Linux Terminal — **באמצעות הקשות אגודל בלבד (ללא צורך במקלדת סמארטפון!)**.

### 1. יכולות המעבדה
1. **עורך Tap-to-Fill & Line-Swap**: קטעי קוד של הקורס מוצגים עם חריצים אינטראקטיביים (Chips) — הסטודנט מקיש על אסימוני קוד (`down(&empty)`, `acquire(&ptable.lock)`, `waitpid(-1, &status, 0)`, `execve(...)`, `dup2(fd, 1)`) כדי להשלים או לתקן באגים בקוד.
2. **מנוע הרצה ומעקב ויזואלי (Step-by-Step Execution Tracer)**: לחיצה על "▶ הרץ צעד" מריצה את הקוד שורה-אחר-שורה, מציגה את פלט הטרמינל, את עץ התהליכים שנוצרו ב-`fork()`, ואת מצב המנעולים והזיכרון.
3. **12 אתגרי קוד מוכנים מתוך הקורס**:
   * עץ `fork()` + `wait()` + פלט `printf` (3 תרחישים).
   * מניעת Deadlock ב-Bounded Buffer ופתרון פטרסון.
   * הפניית קלט/פלט ב-UNIX (`pipe()` + `fork()` + `dup2()`).
   * חיבור קריאת מערכת ב-`xv6` (`usys.S`, `syscall.c`, `proc.c`).
   * פקודות Linux Terminal והרשאות (`chmod`, `ln`, `ln -s`, `ps`, `docker run --cpus`).

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.CodeSandbox`, תחילית `.ou-code-`, משטח הדמיה על `#ffffff`, וקובץ הדגמה `code_sandbox_demo.html`.
```

---

## פרומפט 26 — מגירת שליפה מהירה: נוסחאון, מילון מונחים והשוואות בזק (`FormulaGlossaryHub`)

```
אתה סוכן ארכיטקטורת מידע ותוכן אקדמי (Agent 26) בפרויקט OpenU Quest.
המשימה שלך היא לבנות מגירת עזר מהירה (`formula_glossary_hub.module.js` + `reference_hub_demo.html`) שהסטודנט יכול לפתוח בכל רגע מתוך שיעור או תרגול כדי לשלוף נוסחה, השוואה או מושג תוך 2 שניות.

### 1. שלוש לשוניות במגירת העזר
1. **לשונית "📐 נוסחאות וחישובים"**: כרטיסי נוסחאות ברורים עם מחשבון אינטראקטיבי זעיר בכל כרטיס:
   * ניצולת מעבד $1 - p^n$, חוק אמדאהל, חיזוי CPU Burst $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$.
   * תנאי סף תזמון RMS ו-EDF.
   * חישוב EAT עם TLB Hit/Miss ועם Page Fault Rate.
   * חישוב גודל טבלת דפים, כתובות דו-רמתיות, וגודל דף אופטימלי $\sqrt{2se}$.
   * חישוב גודל קובץ מקסימלי ב-Inode (Direct + Single/Double/Triple Indirect).
2. **לשונית "⚖️ טבלאות השוואה למבחן"**: כרטיסי השוואה מותאמים למובייל:
   * ULT מול KLT | תהליך מול תהליכון | Monolithic מול Microkernel | Contiguous מול Linked מול FAT מול Inode | Hard Link מול Soft Link | Polling מול Interrupt מול DMA | Paging מול Segmentation | Shadow Page Tables מול EPT | UMA מול NUMA | ACL מול Capability Lists.
3. **לשונית "🔍 מילון מונחים (חיפוש חי)"**: חיפוש מיידי בעברית ובאנגלית בכל 100+ מונחי הקורס (עם קישור ישיר לתת-הפרק שמסביר כל מונח).

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.ReferenceHub`, תחילית `.ou-ref-`, וקובץ הדגמה `reference_hub_demo.html`.
```

---

## פרומפט 27 — שכבת Offline-First ב-Dexie.js, Service Worker וסנכרון RITE (`OfflineDbAndRiteSync`)

```
אתה סוכן Distributed Systems & Storage Engineering בכיר (Agent 27) בפרויקט OpenU Quest.
המשימה שלך היא לבנות את שכבת הנתונים החסינה (`offline_db_and_rite_sync.module.js` + `sw.js` + `offline_sync_demo.html`) שתבטיח שהאפליקציה תעבוד ב-100% מהירות גם בלי אינטרנט ברכבת או בטיסה, ותסנכרן את ההתקדמות לענן בלי שום איבוד מידע.

### 1. מה עליך לממש
1. **מסד נתונים מקומי ב-IndexedDB (תאימות Dexie.js + Fallback טהור ל-IndexedDB)**:
   * טבלאות: `userProfile`, `subchapterProgress`, `fsrsCards`, `mistakeBank`, `dailyQuests`, `riteOutbox`.
2. **פרוטוקול RITE Idempotent Sync (`riteOutbox`)**:
   * כל פעולה של הסטודנט (סיום תת-פרק, קבלת XP, פתרון כרטיסייה) נכתבת מיד מקומית ומקבלת `idempotencyKey` (UUID v4) בתור ה-Outbox.
   * כשהחיבור חוזר (או בלחיצת "סנכרן עכשיו"), התור משוגר ב-Batch ל-Supabase RPC (`submit_rite_sync_batch`) ללא כפילויות (Idempotent).
3. **Service Worker (`sw.js`)**: אסטרטגיית `Cache-First` לנכסי האפליקציה והתוכן ו-`Network-First` לשיחות ליגה ודו-קרב, עם דף מצב אופליין נקי.
4. **גיבוי ושחזור קובץ JSON מקומי**: כפתורי "📤 ייצא גיבוי התקדמות" ו-"📥 טען גיבוי" כדי שהסטודנט לעולם לא יאבד התקדמות גם אם החליף מכשיר בלי ליצור חשבון.

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.OfflineDB`, קובץ `sw.js`, וקובץ הדגמה `offline_sync_demo.html`.
```

---

## פרומפט 28 — נגישות מובייל, שלמות BiDi (עברית-אנגלית-מתמטיקה) וערכות נושא (`A11yBidiThemes`)

```
אתה סוכן Typography, BiDi & Accessibility בכיר (Agent 28) בפרויקט OpenU Quest.
המשימה שלך היא לבנות את שכבת הטיפוגרפיה, הדו-כיווניות והנגישות (`a11y_bidi_themes.module.js` + `themes_bidi_demo.html`) כדי שכל תת-פרק, נוסחה וסוגריים ייראו מושלמים בכל מסך סמארטפון.

### 1. מה עליך לממש
1. **מנרמל BiDi אוטומטי (`normalizeBidiInDOM`)**:
   * סריקת טקסט עברי משולב אנגלית/קוד/מתמטיקה ועטיפה אוטומטית של מונחים באנגלית וביטויים כמו `fork()`, `read(fd, buf, n)`, `2^n`, `O(n log n)` בתגי `<span dir="ltr" style="unicode-bidi: isolate">` כדי שסימני פיסוק וסוגריים **לעולם** לא יתהפכו או יקפצו לצד הלא נכון!
2. **3 ערכות נושא לקריאה נוחה במובייל (`ThemeManager`)**:
   * **מצב יום בהיר (`light`)**: רקע `#f8fafc`, כרטיסים `#ffffff`, טקסט `#0f172a`.
   * **מצב ספיה רך לעיניים (`sepia`)**: רקע `#fbf7ef` לקריאה ממושכת לפני השינה.
   * **מצב OLED לילה (`dark`)**: רקע `#0b1120` חוסך סוללה, **תוך שמירה קפדנית שכל משטחי הסימולציות, הגרפים וה-SVG נשארים על רקע `#ffffff` נקי וברור!**
3. **סרגל בקרת קריאה צף**: גודל גופן (`S / M / L / XL`), מרווח שורות, ומתג "פוקוס קריאה" שמסתיר הסחות דעת בזמן לימוד תת-פרק.

### 2. חוזה הפלט
הרשמה תחת `window.OpenU.ThemeA11y`, תחילית `.ou-a11y-`, וקובץ הדגמה `themes_bidi_demo.html`.
```

---

## פרומפט 29 — חבילת הייצור לאנדרואיד (`il.ac.openu.quest`): Capacitor 6, TWA ו-CI/CD

```
אתה סוכן Mobile DevOps & Android Release Engineer בכיר (Agent 29) בפרויקט OpenU Quest.
המשימה שלך היא להכין את חבילת הייצור המלאה לאנדרואיד (`android_production_pipeline.bundle.zip`) עבור המזהה הקנוני המאוחד **`il.ac.openu.quest`**, כך שאפשר יהיה לקמפל ממנה APK ו-AAB ל-Google Play בלחיצת כפתור.

### 1. מה חייב להיכלל בחבילה
1. **`capacitor.config.json` + `package.json` מלאים**: הגדרות `appId: "il.ac.openu.quest"`, `appName: "OpenU Quest"`, פלאגינים `@capacitor/haptics`, `@capacitor/status-bar`, `@capacitor/splash-screen`, `@capacitor/app` (לטיפול תקני בכפתור Back הפיזי באנדרואיד בתוך ה-Router של האפליקציה!).
2. **`native_bridge.module.js`**: גשר JS שמתאים את גובה ה-Status Bar וה-Safe Area (`env(safe-area-inset-top/bottom)`), מנהל את כפתור החזור של אנדרואיד (חזרה מהמשחק/שיעור למפה במקום יציאה מהאפליקציה), ומונע גלילת Bounce לא רצויה.
3. **נכסי גרפיקה ו-PWA Manifest**: `manifest.webmanifest` מלא, אייקון וקטורי אדפטיבי (`icon_512.svg`) עם סקריפט המרה ל-PNG בכל הגדלים הנדרשים לאנדרואיד (`mdpi` עד `xxxhdpi`).
4. **תצורת Bubblewrap TWA (`twa-manifest.json`) + צינור `.github/workflows/build-android.yml`**: סקריפט CI/CD אוטומטי ב-GitHub Actions שמקמפל Debug APK + Release AAB חתום בחינם ומעלה אותם כ-Artifacts להורדה ישירה לטלפון.

### 2. חוזה הפלט
ארכיון `android_production_pipeline.bundle.zip` + מדריך הפעלה שלב-אחר-שלב בעברית (`ANDROID_BUILD_RUNBOOK.md`).
```

---

## פרומפט 30 — אינטגרטור העל של גל 1 \+ גל 2 ומערך בקרת האיכות האוטומטי (`Wave2MasterFusionAndQA`)

```
אתה ארכיטקט המערכת הראשי ומהנדס ה-QA הבכיר (Agent 30) של פרויקט OpenU Quest.
המשימה שלך היא לכתוב את סקריפט האיחוד והולידציה המלא (`wave2_master_fusion_and_qa.py`) שמאחד את **כל 15 התוצרים של גל 1** ואת **כל 14 התוצרים של גל 2** לכדי אפליקציית ייצור אחת מושלמת: `OpenU_Quest_20594_Production_Master_App.html` + תיקיית `www/` מוכנה ל-Capacitor ול-Cloudflare Pages.

### 1. שלבי הצינור שעל הסקריפט לבצע
1. **איסוף ואימות סכמות (Ingestion & Schema Normalization)**:
   * טעינת `ch01_full_mobile_unit.bundle.json` עד `ch10_full_mobile_unit.bundle.json` (פרקים 1–10), `mobile_reader_engine.module.js`, `subchapter_white_sims.module.js`, `interactive_exams_workouts.bundle.json`, ו-`linked_mcq_and_fsrs_v3.bundle.json`.
   * טעינת כל 14 המודולים של גל 2 (`characters_state_machine`, `game_juice_animations`, `sound_and_haptics`, `journey_map_renderer`, `fsrs_arena_engine`, `weakness_radar_and_rescue`, `social_leagues_duels`, `economy_quests_achievements`, `onboarding_and_study_plan`, `kernel_code_sandbox`, `formula_glossary_hub`, `offline_db_and_rite_sync`, `a11y_bidi_themes`, `native_bridge`).
2. **בדיקות QA אוטומטיות (Zero-Defect Gate)**:
   * וידוא שכל 58 תתי-הפרקים (`1.1` עד `10.7`) קיימים, כוללים את 3 המצבים (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`), ונושאים `estimatedReadMinutes` מחושב (`> 0`).
   * וידוא שאין מופעים של מונחים שגויים (חובה: **תהליכונים**).
   * וידוא שכל 10 משחקי הסיום (`F01`–`F10`) רשומים ואינם מכילים שאלות MCQ רגילות.
   * וידוא שאין התנגשות שמות ב-`window.OpenU.*` או בתחילית CSS, ושכל סימולציית SVG מוגדרת על רקע `#ffffff`.
   * וידוא שכל 116 השאלות האמריקאיות, 321 כרטיסיות ה-FSRS ו-36 מועדי הבחינות (2020–2026) מקושרים ל-`subchapterId` תקף.
3. **בנייה ואריזה (Production Bundle)**:
   * הזרקת כל המודולים והמאגרים לפי סדר טעינה מובטח (`EventBus` → `OfflineDB` → `AudioHaptics` → `Juice` → `Characters` → `Engines` → `AppShell`).
   * הפקת קובץ `OpenU_Quest_20594_Production_Master_App.html` עצמאי (ל-Canvas ולדפדפן) + תיקיית `www/` מפוצלת ל-Capacitor 6 (`il.ac.openu.quest`) + דוח QA מפורט `QA_FUSION_REPORT.json`.
```

