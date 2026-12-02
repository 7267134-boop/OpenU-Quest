# אוגדן העל — 15 פרומפטים מקביליים אולטרה-מפורטים (גל 3: ליטוש ייצור מלא, דמויות עקביות, מוזיקה, אנימציות, משחקים שלמים ו-QA)

מסמך זה נבנה לאחר **סקירת מצב מאומתת ב-Google Drive נכון ל-16.11.2026 (20:00)**:

* **מה כבר קיים ומאומת בדרייב מגל 1 \+ גל 2**:  
  * **10 פרקי התוכן (`ch01`–`ch10`)**: [ch01\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1PGw6gh5oGiYtcB84Xk_bykUfPDmJW0wS/view?usp=drivesdk), [ch02\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1o_B9jpBEzdDiI4upgnO0WMfeQ5A-0vJt/view?usp=drivesdk), [ch03\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1g2tfbf3Hzd7mMUMpR2dmDdAEjv_i7sm5/view?usp=drivesdk), [ch04\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1a-XTqJNIERN2vTlu5_ZnTlGG5t7zYxaR/view?usp=drivesdk), [ch05\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1L2Y-W-Z8YGD-xSZ--X_nLXXLpv7B3Dvi/view?usp=drivesdk), [ch06\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1AFZETNWssGQUOgXaZn41x4h12cfhnRQH/view?usp=drivesdk), [ch07\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1x0U1lpkPzBNMNEuA_HDYfE2Q9WxlIDZH/view?usp=drivesdk), [ch08\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1Ld9LduMrDsM38Jy9XSaPCIJZYLNgg8bg/view?usp=drivesdk), [ch09\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1lPw2XKgsubP2Dxo8PrCJVorj2Wz84HWG/view?usp=drivesdk), [ch10\_full\_mobile\_unit.bundle.json](https://drive.google.com/file/d/1WHN3PJxzcwD1EnUMUwuizGeAGhAVcskU/view?usp=drivesdk).  
  * **מנוע הקריאה (Agent 11\)**: תיקיית [Agent\_11\_Mobile\_Reader\_Engine\_20594](https://drive.google.com/drive/folders/1s_-nAbHYavlrBXjFyRSfdUdfDFu6hKCP) (`mobile_reader_engine.module.js`, `mobile_reader_content_20594.bundle.json`).  
  * **61 מיקרו-סימולציות על רקע `#ffffff` (Agent 12\)**: [subchapter\_white\_sims.module.js](https://drive.google.com/file/d/1zr_ZmV3tm6qPBE7yZvGSvNlE9e4Pqwbt/view?usp=drivesdk), [subchapter\_white\_sims\_61\_units.bundle.json](https://drive.google.com/file/d/1g4E6-DxJpwlv7pDyQn0cNQzZWmtP3Vwr/view?usp=drivesdk).  
  * **36 מועדי בחינות ו-149 אימונים מודרכים (Agent 13\)**: [interactive\_exams\_workouts.bundle.json](https://drive.google.com/file/d/1Vj_pMO5v1ZHDBWF6T9YFkpl3tcNr9XqQ/view?usp=drivesdk), [interactive\_exams\_workouts.module.js](https://drive.google.com/file/d/1zqz-K8jGUGLEmtg1X2PqqvO6n5-MlDin/view?usp=drivesdk).  
  * **מנועי הליבה הראשוניים של גל 2**: [OpenU\_Quest\_Wave2\_Core\_Engines\_Pack.zip](https://drive.google.com/file/d/1wuwIljqDmfQDDy5WYVdwlwHnKbsFO29b/view?usp=drivesdk) \+ [OpenU\_Quest\_20594\_Unified\_Master\_Mobile\_App.zip](https://drive.google.com/file/d/1zl6lK7IuOFfFdG68MS1XOahmqfnfJMXa/view?usp=drivesdk).  
* **מה עדיין חסר ודורש השלמה/שדרוג למקסימום**:  
  * **סוכן 14 ו-15 מגל 1** טרם הועלו (`linked_mcq_and_fsrs_v3.bundle.json` ואיחוד הייצור).  
  * קובצי הפרקים (`ch01`–`ch10`) מפוזרים בין תיקייה `03` לשלב `2`, וחלק מתוצרי ההדגמה הומרו ל-Google Docs.  
  * יש לאחד ולהביא לרמת שלמות **עקביות מלאה של דמויות, מוזיקת רקע וסאונד, אנימציות, מסך פתיחה מרהיב, משחקים שלמים וברורים ב-100%, מערכות ניקוד וכלכלה, מסדי נתונים וצינור פרסום לאנדרואיד**.

>   
> **הערה חשובה להרצה בצ'אטים קיימים**: כל אחד מ-15 הפרומפטים להלן מתחיל בבלוק **`🛑 אתחול מצב מחדש (CONTEXT RESET)`** המורה לסוכן להתעלם ממשימות קודמות באותו צ'אט, לקרוא אך ורק את הקבצים הקנוניים ב-Drive, ולבצע שרשרת עבודה מלאה ומקיפה ללא קיצורים.

---

## טבלת חלוקת 15 המשימות המקביליות (גל 3 — Master Production)

| מס' | משימה ומיקוד | מרחב שמות (`window.OpenU.*`) | קבצי פלט מחייבים לתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`) |
| :---- | :---- | :---- | :---- |
| **01** | **מסך פתיחה מרהיב, Onboarding ו-Design System אחיד** | `window.OpenU.SplashShell` | `splash_and_design_system.module.js` \+ `splash_demo.html` |
| **02** | **5 דמויות עקביות, State Machine ומלווה חי** | `window.OpenU.Characters` | `characters_state_machine_v2.module.js` \+ `characters_v2_demo.html` |
| **03** | **מוזיקת רקע אדפטיבית עקבית, SFX ו-Haptics** | `window.OpenU.AudioHaptics` | `adaptive_music_and_sfx.module.js` \+ `audio_studio_demo.html` |
| **04** | **אנימציות 60fps, Game Juice ומפת מסע S-Curve** | `window.OpenU.Juice` & `JourneyMap` | `motion_and_journey_map.module.js` \+ `motion_map_demo.html` |
| **05** | **ביקורת ושדרוג תוכן עומק — פרקים 1 עד 5** | Content Audit `ch01`–`ch05` | `ch01_to_ch05_verified_master.bundle.json` \+ `CONTENT_AUDIT_1_5.md` |
| **06** | **ביקורת ושדרוג תוכן עומק — פרקים 6 עד 10** | Content Audit `ch06`–`ch10` | `ch06_to_ch10_verified_master.bundle.json` \+ `CONTENT_AUDIT_6_10.md` |
| **07** | **5 משחקי סיום שלמים ומקיפים — פרקים 1 עד 5 (`F01`–`F05`)** | `window.OpenU.FinaleGamesA` | `finale_games_f01_f05.module.js` \+ `finale_f01_f05_arcade.html` |
| **08** | **5 משחקי סיום שלמים ומקיפים — פרקים 6 עד 10 (`F06`–`F10`)** | `window.OpenU.FinaleGamesB` | `finale_games_f06_f10.module.js` \+ `finale_f06_f10_arcade.html` |
| **09** | **116 שאלות MCQ \+ 321 כרטיסיות FSRS v4.5 \+ Speed-Match** | `window.OpenU.PracticeArena` | `linked_mcq_and_fsrs_v3.bundle.json` \+ `fsrs_practice_arena.module.js` |
| **10** | **זירת 36 מועדי בחינות, רדאר חולשות ואימוני חילוץ** | `window.OpenU.ExamsAndRadar` | `exams_and_weakness_radar.module.js` \+ `exams_radar_demo.html` |
| **11** | **מנוע ניקוד, כלכלת XP, משימות יומיות, Streak ו-30 הישגים** | `window.OpenU.Economy` | `scoring_economy_achievements.module.js` \+ `economy_v2_demo.html` |
| **12** | **ליגות שבועיות, דו-קרב 1v1 ומעבדת קוד קרנל למגע** | `window.OpenU.SocialAndCode` | `social_duels_and_code_lab.module.js` \+ `social_code_demo.html` |
| **13** | **ארכיטקטורת 3 שכבות DB: Dexie.js, Supabase SQL ו-RITE Sync** | `window.OpenU.OfflineDB` | `offline_db_rite_sync.module.js` \+ `00_unified_supabase_master_schema.sql` \+ `sw.js` |
| **14** | **אריזת אנדרואיד מלאה (`il.ac.openu.quest`), Google Play וריבוי קורסים** | `window.OpenU.NativeBridge` | `android_play_release_kit.bundle.zip` \+ `PLAY_STORE_PUBLISHING_GUIDE.md` |
| **15** | **אינטגרטור העל, איחוד כלל התוצרים ו-QA אוטומטי סופי** | `MasterFusionPipeline` | `master_fusion_production_builder.py` \+ `OpenU_Quest_20594_Production_Master_App.html` |

---

## פרומפט 01 — מסך פתיחה מרהיב, Onboarding ו-Design System אחיד (`SplashShell`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת, טיוטה או פורמט שעבדת עליו בשיחה זו לפני הודעה זו. זוהי משימה חדשה, עצמאית ומקיפה לחלוטין בפרויקט OpenU Quest (קורס מערכות הפעלה 20594). אינך מסונכרן עם אף סוכן אחר — פעל לפי החוזה הטכני המפורט כאן במלואו, ללא קיצורים וללא הגבלת אורך.

### 1. התפקיד המדויק שלך (Agent 01 — Lead UI/UX & Splash Architect)
עליך לעצב ולתכנת מאפס את **מסך הפתיחה המרהיב (Splash Screen), חוויית ה-Onboarding החכמה (60 שניות), ומערכת העיצוב האחידה (Unified Mobile Design System)** של האפליקציה.

### 2. מה קיים ב-Google Drive שעליך לבדוק לפני תחילת העבודה
* תיקיית האב: `19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`
* אפליקציית הבסיס הקיימת בשלב 3: `OpenU_Quest_20594_Unified_Master_Mobile_App.zip` (`1zl6lK7IuOFfFdG68MS1XOahmqfnfJMXa`)
* מנוע הקריאה הקיים (Agent 11): `1s_-nAbHYavlrBXjFyRSfdUdfDFu6hKCP`

### 3. שרשרת שלבי העבודה הנדרשת (חובה לבצע את כל השלבים לעומק)
* **שלב א' — הגדרת Design Tokens אחידים (`--ou-*`)**: הגדר בקובץ ה-CSS המוזרק את פלטת הצבעים הרשמית של OpenU Quest (`#0ea5e9` Sky Primary, `#6366f1` Kernel Indigo, `#10b981` Success Emerald, `#f59e0b` XP Amber, `#ef4444` Trap Crimson, רקע משטחי סימולציה `#ffffff` קבוע), גופני `Heebo` + `JetBrains Mono`, רדיוסים (`16px`–`24px`), וגדלי מגע מינימליים (`48x48px`).
* **שלב ב' — מסך פתיחה אייקוני מונפש (Animated Splash Screen)**:
  * אנימציית כניסה של 1.8 שניות (עם כפתור "דלג" עדין) הכוללת לוגו וקטורי מונפש של OpenU Quest, הופעת הדמות הראשית `kernel_fox`, שורת סטטוס טעינה של מודולי הקרנל (`Booting Scheduler... Mounting File System...`), ומעבר חלק למסך הבית או ל-Onboarding.
* **שלב ג' — זרימת Onboarding אינטראקטיבית בת 4 מסכים**:
  1. היכרות עם 5 הדמויות המלוות של הקורס.
  2. בחירת יעד למידה (מועד א' / מועד ב' / סמסטר שוטף) + יעד יומי (`קליל 10 דק'`, `ממוקד 20 דק'`, `מרתון 45 דק'`).
  3. מבדק מיקום מהיר בן 5 שאלות אבחון חוצות-פרקים (או "התחל מפרק 1.1").
  4. הצגת מפת הדרכים האישית המחושבת לפי ימים עד המבחן.
* **שלב ד' — מעטפת ניווט תחתונה אחידה לסמארטפון (Bottom Tab Bar)**: 5 לשוניות קבועות לאגודל (`🗺️ מסע`, `🏋️ אימון FSRS`, `📝 מבחנים`, `⚔️ ליגה ודו-קרב`, `👤 פרופיל ורדאר`) + סרגל עליון דביק עם מונה רצף, XP, חיים/מגן, ומתג סאונד/מוזיקה.

### 4. חוזה טכני ופלט מחייב
* רשום את המודול תחת `window.OpenU.SplashShell` עם תחילית CSS `.ou-splash-`, תקשורת ב-`window.OpenU.EventBus`, ומינוח עברי תקני (**תהליכונים**).
* הפק ושמור בתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`) כקבצים גולמיים (ללא המרה ל-Google Docs!):
  1. `splash_and_design_system.module.js`
  2. `splash_demo.html` (דמו חי מלא לבדיקה בסמארטפון).
```

---

## פרומפט 02 — 5 דמויות עקביות, State Machine ומלווה חי בסגנון Duolingo (`CharactersStateMachine v2`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 02 — Principal Character Animator & SVG Rigger)
עליך לבנות את גרסת העל המלאה והעקבית של **5 הדמויות הקבועות של האפליקציה (`characters_state_machine_v2.module.js`)** בדומה למערכת ה-State Machine של Duolingo, כך שכל דמות תיראה זהה, חיה, ומלאת אישיות בכל מקום באפליקציה (מסך פתיחה, שיעורים, מפת מסע, דו-קרב, וקרבות בוס).

### 2. מה קיים ב-Drive שעליך לשדרג
* חבילת הבסיס `OpenU_Quest_Wave2_Core_Engines_Pack.zip` (`1wuwIljqDmfQDDy5WYVdwlwHnKbsFO29b`) מכילה גרסה ראשונית בסיסית (`characters_state_machine.module.js`). עליך להרחיב אותה פי 5 בעושר הגרפי, ב-Rigging ובאנימציות!

### 3. שרשרת שלבי העבודה הנדרשת
* **שלב א' — עיצוב SVG רב-שכבתי עשיר ל-5 הדמויות הקבועות**:
  1. `kernel_fox` (**קֶרְנֶל** — ינשוף-שועל כתום-תכלת עם משקפי טרמינל, אוזניות ומעיל קרנל).
  2. `alice_thread` (**אליס** — דמות מהירות סגולה-ורודה עם סרט מקביליות ואוזניית בקרה — מייצגת **תהליכונים**).
  3. `banker_dijkstra` (**הבנקאי** — שומר הזיכרון והבנקאי, ירוק-זהב עם מונוקל, כובע צילנדר וספר פנקס).
  4. `root_guardian` (**מפקדת Root** — כחול-ציאן עם מגן הצפנה, קסדת סייבר וסיכת ACL).
  5. `glitch_bug` (**גליץ'** — נבל הקורס הירוק-סגול עם אנטנות פיקסל ומבט שובב).
* **שלב ב' — מנוע State Machine מלא (12 מצבים רגשיים + שכבות עצמאיות)**:
  * שכבות עצמאיות שמונפשות במקביל ב-CSS/WAAPI: נשימה רציפה, מצמוץ עיניים טבעי במרווחים אקראיים, תנועת גבות, תנועת ידיים/אביזרים, ו-**8 צורות פה (Visemes)** מסונכרנות בזמן דיבור.
  * 12 מצבים רגשיים: `idle`, `happy_jump`, `proud_cheer`, `thinking`, `oops_sympathy`, `mind_blown`, `streak_fire`, `speaking`, `boss_taunt`, `boss_hit`, `boss_defeated`, `sleepy_reminder`.
* **שלב ג' — מערכת דיאלוגים וטיפים הקשריים לפי פרק (`getCharacterForChapter(1..10)`)**:
  * מיפוי הדמות המלווה לכל פרק + 60+ משפטי עידוד, תגובה לטעות, תגובה ל-Combo ותובנות מבחן בעברית קלילה.
* **שלב ד' — רכיבי תצוגה מוכנים**: `mountCompanion()`, `renderDuelPair()`, `renderBossStage()`, `renderSplashHero()`.

### 4. חוזה טכני ופלט מחייב
* שמירה תחת `window.OpenU.Characters`, תחילית `.ou-char-`, האזנה ל-`window.OpenU.EventBus`.
* הפק והעלה לתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`:
  1. `characters_state_machine_v2.module.js`
  2. `characters_v2_demo.html` (אולפן בדיקה של כל 5 הדמויות × 12 המצבים).
```

---

## פרומפט 03 — מוזיקת רקע אדפטיבית עקבית, סינתיסייזר SFX ו-Haptics (`AudioHaptics v2`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 03 — Lead Audio Designer & Web Audio Synthesizer)
עליך לבנות את **מנוע המוזיקה העקבית, אפקטי הקול (SFX) והרטט (Haptics)** ב-100% Web Audio API טהור (ללא שום תלות בקובצי MP3 חיצוניים, עובד ב-100% אופליין!).

### 2. מה קיים ב-Drive שעליך לשדרג
* בגל 2 נוצר `sound_and_haptics.module.js` בתוך `1wuwIljqDmfQDDy5WYVdwlwHnKbsFO29b` עם אפקטי קול בסיסיים בלבד וללא מוזיקת רקע אדפטיבית.

### 3. שרשרת שלבי העבודה הנדרשת
* **שלב א' — מנוע מוזיקת רקע פרוצדורלית רב-מצבית (`AdaptiveMusicEngine`)**:
  * בנה סיקוונסר מוזיקלי קל משקל ב-Web Audio API (עם Lowpass Filter, Reverb/Delay רך ו-Gain Envelope חלק כדי שהמוזיקה תהיה נעימה, חמה ולא צורמת!) הכולל **4 פסי קול עקביים עם מעבר Crossfade חלק**:
    1. `study_lofi`: מנגינת אווירה רגועה וממקדת לקריאת תתי-הפרקים (BPM ~78).
    2. `quiz_focus`: קצב ממוקד וסקרני לתרגול שאלות ו-FSRS (BPM ~102).
    3. `boss_battle`: מוזיקת אקשן הרמונית דינמית למשחקי הסיום `F01`–`F10` ודו-קרב 1v1 (BPM ~124).
    4. `victory_loop`: נעימת סיום מרוממת במסכי הניצחון.
* **שלב ב' — ספריית 14 אפקטי SFX הרמוניים**: `tap`, `toggle`, `card_flip`, `correct` (עם עליית Pitch מדורגת עד 10 רמות Combo!), `wrong`, `hint`, `unlock`, `chest_open`, `xp_tick`, `boss_hit`, `boss_miss`, `level_up`, `chapter_complete`, `streak_save`.
* **שלב ג' — מיקסר בקרה ושילוב Capacitor Haptics**:
  * ערוצי ווליום נפרדים (`musicVolume`, `sfxVolume`, `muteMusic`, `muteSfx`, `hapticsEnabled`) שנשמרים ב-`localStorage`, שחרור אוטומטי של `AudioContext` בנגיעה ראשונה במובייל, והשהיה אוטומטית כשהאפליקציה עוברת לרקע (`visibilitychange`).

### 4. חוזה טכני ופלט מחייב
* שמירה תחת `window.OpenU.AudioHaptics`, האזנה אוטומטית ל-`EventBus` (`music:set_mode`, `answer:correct`, `boss:hit` וכו').
* הפק והעלה לתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`:
  1. `adaptive_music_and_sfx.module.js`
  2. `audio_studio_demo.html` (לוח בדיקה חי לכל 4 פסי המוזיקה ו-14 האפקטים).
```

---

## פרומפט 04 — מנוע אנימציות 60fps, Game Juice ומפת מסע S-Curve חיה (`MotionAndJourneyMap`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 04 — Senior Motion Engineer & World Map Architect)
עליך לאחד ולבנות ברמה מקסימלית את **מערכת האנימציות וה-Game Juice ב-60fps** ואת **מפת המסע החיה בסגנון Duolingo (`S-Curve`)** של כל 10 פרקי הקורס.

### 2. שרשרת שלבי העבודה הנדרשת
* **שלב א' — מערכת אנימציות עקבית (`window.OpenU.Juice`)**:
  * כפתורי 3D טקטיליים (`.ou-juice-btn-3d`) עם צל תחתון, אפקט לחיצה ואור חולף.
  * מערכת פרטיקלים ב-Canvas (`spawnConfetti`, `spawnXpBurst`, `spawnStarShower`, `spawnSparkles`).
  * אנימציות מעבר מסך חלקות (`slideInRTL`, `springModal`, `cardFlip3D`), רעידת טעות ופגיעה בבוס, ולהבת רצף מונפשת.
* **שלב ב' — מפת המסע המפותלת (`window.OpenU.JourneyMap`)**:
  * רינדור שביל S-Curve מתפתל ב-SVG על פני כל 10 היחידות (`1` עד `10`), עם כותרות פרק צבעוניות דביקות (Sticky Unit Banners) שמתעדכנות בגלילה.
  * 5 סוגי צמתים על השביל: תת-פרק (`subchapter` עם טבעת התקדמות היקפית ו-1–3 כוכבים), סימולציה (`lab`), תיבת אוצר (`chest` נפתחת באנימציה), אימון חילוץ (`rescue`), ומשחק סיום הפרק (`finale` עם כתר ודמות הבוס `glitch_bug`).
  * מיקום הדמויות המלוות (`window.OpenU.Characters.renderSVG`) לצד עיקולי השביל + כפתור צף "🎯 קפוץ למיקום שלי".
  * לוגיקת **פתיחה הדרגתית (Progressive Unlocking)** + מתג "🔓 מצב חזרה חופשית".

### 3. חוזה טכני ופלט מחייב
* שמירה תחת `window.OpenU.Juice` ו-`window.OpenU.JourneyMap`, תחיליות `.ou-juice-` ו-`.ou-map-`.
* הפק והעלה לתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`:
  1. `motion_and_journey_map.module.js`
  2. `motion_map_demo.html` (הדגמה חיה של כל 10 הפרקים על מפת ה-S-Curve).
```

---

## פרומפט 05 — ביקורת, אימות והעמקת תוכן מלאה: פרקים 1 עד 5 (`ContentAudit 1–5`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 05 — Senior Academic Content Auditor & Pedagogical Editor, Ch 1–5)
עליך לבצע **ביקורת איכות מלאה (100% Fidelity Audit)**, תיקון והשלמה של כל תתי-הפרקים בפרקים **1 עד 5** מתוך קובצי סוכני גל 1 שהועלו לדרייב, מול קובצי המקור של הקורס!

### 2. קובצי המקור ב-Drive שעליך להצליב אחד-מול-אחד
* קובצי היעד לבדיקה: `ch01_full_mobile_unit.bundle.json` (`1PGw6gh5oGiYtcB84Xk_bykUfPDmJW0wS`), `ch02_full_mobile_unit.bundle.json` (`1o_B9jpBEzdDiI4upgnO0WMfeQ5A-0vJt`), `ch03_full_mobile_unit.bundle.json` (`1g2tfbf3Hzd7mMUMpR2dmDdAEjv_i7sm5`), `ch04_full_mobile_unit.bundle.json` (`1a-XTqJNIERN2vTlu5_ZnTlGG5t7zYxaR`), `ch05_full_mobile_unit.bundle.json` (`1L2Y-W-Z8YGD-xSZ--X_nLXXLpv7B3Dvi`).
* קובצי המקור האמיתיים להצלבה: `chapter_1.html` (`1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL`), `chapter_2.html` (`1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H`), `chapter_3.html` (`1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej`), `chapter_4.html` (`1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D`), `chapter_5.html` (`1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq`), ו-`full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`).

### 3. שרשרת שלבי הבדיקה והשדרוג המחייבת
1. **השוואת כיסוי 100%**: ודא שכל תת-פרק (`1.1`–`1.7`, `2.1`–`2.5`, `3.1`–`3.6`, `4.1`–`4.5`, `5.1`–`5.5`) קיים ואינו מקצר או משמיט שום מושג, נוסחה, דוגמה או מקרה קצה מהמקור.
2. **הפרדה חדה בין 3 מצבי הקריאה**: `eyeLevelHtml` (קליל, בגובה העיניים, פסקאות קצרות למובייל, ללא טבלאות רחבות שנחתכות), `formalHtml` (מדויק ואקדמי למבחן), `summaryCheatSheetHtml` (תמצית בזק).
3. **חישוב מתמטי מאומת של `estimatedReadMinutes` ו-`readingTimeBadge`** לכל תת-פרק לפי כמות המילים והסימולציות בפועל.
4. **ניקיון לשוני ו-BiDi**: אכיפת המונח **תהליכונים** (0 מופעים של "חוטי ליבה"), בידוד `dir="ltr"` על מונחי אנגלית/C/נוסחאות, והסרת כל אזכור של "ספר הקורס / יחידה X".

### 4. פלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
1. `ch01_to_ch05_verified_master.bundle.json`
2. `CONTENT_AUDIT_1_5.md` (דוח ביקורת מפורט המוכיח מה תוקן והושלם בכל תת-פרק).
```

---

## פרומפט 06 — ביקורת, אימות והעמקת תוכן מלאה: פרקים 6 עד 10 (`ContentAudit 6–10`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 06 — Senior Academic Content Auditor & Pedagogical Editor, Ch 6–10)
עליך לבצע **ביקורת איכות מלאה (100% Fidelity Audit)**, תיקון והשלמה של כל תתי-הפרקים בפרקים **6 עד 10** מול קובצי המקור ב-Google Drive!

### 2. קובצי המקור ב-Drive שעליך להצליב אחד-מול-אחד
* קובצי היעד לבדיקה: `ch06_full_mobile_unit.bundle.json` (`1AFZETNWssGQUOgXaZn41x4h12cfhnRQH`), `ch07_full_mobile_unit.bundle.json` (`1x0U1lpkPzBNMNEuA_HDYfE2Q9WxlIDZH`), `ch08_full_mobile_unit.bundle.json` (`1Ld9LduMrDsM38Jy9XSaPCIJZYLNgg8bg`), `ch09_full_mobile_unit.bundle.json` (`1lPw2XKgsubP2Dxo8PrCJVorj2Wz84HWG`), `ch10_full_mobile_unit.bundle.json` (`1WHN3PJxzcwD1EnUMUwuizGeAGhAVcskU`).
* קובצי המקור האמיתיים להצלבה: `chapter_6.html` (`1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-`), `chapter_7.html` (`1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt`), `chapter_8.html` (`1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O`), `chapter_9.html` (`10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm`), `chapter_10.html` (`1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8`), ו-`full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`).

### 3. שרשרת שלבי הבדיקה והשדרוג המחייבת
1. **השוואת כיסוי 100%**: ודא שכל תת-פרק (`6.1`–`6.7`, `7.1`–`7.10`, `8.1.1`–`8.1.5`, `9.2`–`9.2.3`, `10.1`–`10.7`) מלא לחלוטין (כולל אלגוריתם הבנקאי, Popek-Goldberg, Shadow PT מול EPT, MESI/False Sharing/MCS, מטריצת גישה/ACL/C-List, וממ"נים 11–13 ב-xv6 ו-Docker).
2. **נורמליזציית סכמה אחידה**: ודא שכל 5 הקבצים משתמשים באותו מבנה JSON בדיוק כמו פרקים 1–5 (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`, `estimatedReadMinutes`, `readingTimeBadge`, `simId`).
3. **ניקיון לשוני ו-BiDi**: אכיפת **תהליכונים**, בידוד `dir="ltr"` למונחי אנגלית וקוד `xv6`, ועיצוב מותאם לסמארטפון.

### 4. פלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
1. `ch06_to_ch10_verified_master.bundle.json`
2. `CONTENT_AUDIT_6_10.md` (דוח ביקורת מפורט).
```

---

## פרומפט 07 — 5 משחקי סיום פרק שלמים, עמוקים ומקיפים: פרקים 1–5 (`F01`–`F05`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 07 — Lead Gameplay Engineer, Finale Games F01–F05)
עליך לבנות את **5 משחקי הסיום המלאים של פרקים 1 עד 5 (`finale_games_f01_f05.module.js`)** כמשחקי חשיבה וסימולציה שלמים, מקיפים, ברורים וממכרים למסך מגע — **אפס שאלות אמריקאיות (NO MCQs)!**

### 2. דרישות איכות מחייבות לכל אחד מ-5 המשחקים
* **כרטיס "איך משחקים?" בן 10 שניות בפתיחת המשחק**: הסבר חזותי ברור לפני תחילת הגל הראשון כדי שהשחקן יבין בדיוק מה עליו לעשות.
* **3 גלים מתפתחים (Wave 1, Wave 2, Wave 3)** בכל משחק, עם מד חיים (HP של השחקן ושל הבוס `glitch_bug`), טיימר אופציונלי/בונוס מהירות, אנימציות ומשוב דרך `window.OpenU.EventBus` (`boss:hit`, `boss:miss`, `answer:correct`, `quest:stage_completed`), ומשטח משחק נקי על `#ffffff`.
* **מפרט 5 המשחקים המלאים שעליך לבנות**:
  1. **`F01` (פרק 1 — Kernel Gatekeeper & 11-Step Syscall Router)**: ניתוב הוראות מעבד מיוחסות מול רגילות ב-Dual Mode, הרכבת 11 השלבים של קריאת המערכת `read()`, ותכנון ארכיטקטורת מיקרו-קרנל מול מונוליטי מול כשל דרייבר.
  2. **`F02` (פרק 2 — CPU Dispatcher & Concurrency Commander)**: בניית ציר זמן Gantt במגע עבור FCFS/SRTF/RR, תיקון סמפורי יצרן-צרכן ופילוסופים סועדים במבחן Stress מקבילי של **תהליכונים**, ותזמון משימות זמן אמת (RMS/EDF).
  3. **`F03` (פרק 3 — MMU Translator & WSClock Wheel Master)**: פירוק כתובת 32-ביט דו-רמתית (`PT1 | PT2 | Offset`) + TLB, הרצת אוגרי Aging 8-ביט לאורך תקתוקי שעון, ותפעול גלגל WSClock חי ב-Page Fault.
  4. **`F04` (פרק 4 — Inode Pointer & `fsck` Surgeon)**: פענוח נתיב `/usr/ast/mbox` מבלוק לבלוק, חיבור טבלאות `FDT → SFT → Inode` אחרי `fork()`/`dup2()`, ותיקון בלוקים יתומים ומשוכפלים כמו `fsck`.
  5. **`F05` (פרק 5 — Disk Arm Navigator & RAID-5 XOR Lab)**: הזזת ראש דיסק על ציר הצילינדרים (SSF מול Elevator/SCAN), שחזור בלוק דיסק אבוד באמצעות חישוב `XOR` חי ב-RAID 5, וקונפיגורציית העברת DMA.

### 3. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* רישום תחת `window.OpenU.FinaleGamesA` עם מתודת `mount(containerEl, gameId, onComplete)`.
* הפק: `finale_games_f01_f05.module.js` + `finale_f01_f05_arcade.html` (ארקייד בדיקה חי לכל 5 המשחקים).
```

---

## פרומפט 08 — 5 משחקי סיום פרק שלמים, עמוקים ומקיפים: פרקים 6–10 (`F06`–`F10`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 08 — Lead Gameplay Engineer, Finale Games F06–F10)
עליך לבנות את **5 משחקי הסיום המלאים של פרקים 6 עד 10 (`finale_games_f06_f10.module.js`)** כמשחקי חשיבה שלמים, מאתגרים, אינטראקטיביים וברורים למגע — **אפס שאלות אמריקאיות (NO MCQs)!**

### 2. מפרט 5 המשחקים המלאים שעליך לבנות (כל אחד ב-3 גלים + מסך "איך משחקים?" + חיבור ל-`EventBus`)
1. **`F06` (פרק 6 — Banker's Safe-State Vault & RAG Breaker)**: זיהוי מעגלים והבחנה בין מופע יחיד לריבוי מופעים בגרף RAG אינטראקטיבי, ניהול דלפק הבנקאי (הקצאה מדומה + מציאת רצף בטוח של 5 תהליכים מול וקטור `Available`), ואכיפת מספור משאבים עולה למניעת Deadlock.
2. **`F07` (פרק 7 — Hypervisor Trap-and-Emulate & EPT Architect)**: זיהוי פקודות רגישות שלא זורקות Trap ב-x86 (מבחן Popek-Goldberg), תרגום כתובת דו-ממדי `GVA → GPA → HPA` + ניפוח דרייבר בלון (Ballooning), וניהול Pre-Copy Live Migration של שרת חם במינימום השבתה.
3. **`F08` (פרק 8 — Multicore MESI Cache & Gang Scheduler)**: זיהוי ותיקון **False Sharing** על שורות מטמון של 64 בתים + מעבר מ-`TSL` ל-`TTS`/`MCS Lock`, שיבוץ **תהליכונים** מקושרים במטריצת Gang Scheduling על 4 ליבות, ואיזון עומסים ב-CC-NUMA.
4. **`F09` (פרק 9 — Protection Matrix & Capability Guardian)**: ניווט תהליך חוקי דרך מעברי תחומים (`enter` + `SETUID`) וחסימת הסלמת הרשאות, גילוי ניסיון זיוף של `Capability` קריפטוגרפי, ופתרון פרצת Confused Deputy.
5. **`F10` (פרק 10 — `xv6` Syscall Wire-Up & Docker OverlayFS)**: חיווט מדויק של קריאת המערכת `cps()` על פני 6 קובצי הקרנל של `xv6` והרצת אמולטור חי, הגדרת בועות `PID` & `Mount Namespace` ללא דליפות, והרכבת שכבות Docker + `OverlayFS Copy-Up` + `cgroups`.

### 3. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* רישום תחת `window.OpenU.FinaleGamesB` עם מתודת `mount(containerEl, gameId, onComplete)`.
* הפק: `finale_games_f06_f10.module.js` + `finale_f06_f10_arcade.html` (ארקייד בדיקה חי לכל 5 המשחקים).
```

---

## פרומפט 09 — השלמת סוכן 14: 116 שאלות MCQ \+ 321 כרטיסיות FSRS v4.5 \+ Speed-Match (`PracticeArena`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 09 — Adaptive Practice & FSRS v4.5 Architect)
עליך להשלים את החלק החסר מגל 1 (סוכן 14) ולמזג אותו עם זירת התרגול והמשחק המהיר של גל 2:
1. קרא מתיקייה `07` בדרייב (`1ZnqL2Kwb0YDa1pB3QLmPTHfcwVnQ5jG9`) ומ-`Stage_02_OS_20594_Complete_Content_And_10_Engines_Bundle.zip` (`1PlCHQErYyUvbKvZcDjr5SejHl-6XziGc`) ומ-`american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`) את כל **116 השאלות האמריקאיות** ו-**321 כרטיסיות ה-FSRS**.
2. שייך כל שאלה וכל כרטיסייה ל-`subchapterId` המדויק שלה (`"1.1"` עד `"10.7"`), ודא שאין פלייסהולדרים שבורים, הוסף הסבר מדוע כל מסיח שגוי הוא שגוי (`distractorExplanations`), ואכוף את המונח **תהליכונים**.
3. בנה את מנוע **FSRS v4.5** המלא (חישוב `Stability`, `Difficulty`, תזמון 4 כפתורי הדירוג), מצב Swipe תלת-ממדי, ומשחק **Speed-Match (60 שניות)** של 10 אריחים עם מכפיל Combo.

### 2. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* רישום תחת `window.OpenU.PracticeArena`, תחילית `.ou-prac-`, שידור אירועי `answer:correct` / `answer:wrong` ל-`EventBus`.
* הפק: `linked_mcq_and_fsrs_v3.bundle.json` + `fsrs_practice_arena.module.js` + `practice_arena_demo.html`.
```

---

## פרומפט 10 — זירת 36 מועדי בחינות, רדאר חולשות 10-צירי ואימוני חילוץ (`ExamsAndRadar`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 10 — Exam Simulator & Weakness Analytics Lead)
עליך לחבר את מאגר **36 מועדי הבחינות ו-149 האימונים המודרכים** שכבר נבנה בדרייב (`interactive_exams_workouts.bundle.json` — `1Vj_pMO5v1ZHDBWF6T9YFkpl3tcNr9XqQ` ו-`interactive_exams_workouts.module.js` — `1zqz-K8jGUGLEmtg1X2PqqvO6n5-MlDin`) אל **מנוע רדאר החולשות ואימוני החילוץ**:
1. מאזין דרך `EventBus` לכל תשובה שגויה וכשלון במשחק סיום ומעדכן ציון שליטה (`0%–100%`) לכל אחד מ-58 תתי-הפרקים.
2. מצייר **גרף רדאר 10-צירי ב-SVG על רקע `#ffffff`** (צבעי שליטה מ-0% עד 100% לכל 10 הפרקים).
3. מנהל **בנק טעויות אישי (Mistake Bank)** ומייצר בלחיצה **"🚑 סשן חילוץ ממוקד (5 דק')"** שמוחק טעות רק אחרי 2 הצלחות רצופות.
4. משפר את תצוגת המבחנים במובייל (רמז קופץ לשלב 2, הסבר של 4–10 שורות לכל שלב, סינון לפי פרק או מועד בחינה 2020–2026).

### 2. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* רישום תחת `window.OpenU.ExamsAndRadar`, תחילית `.ou-radar-`.
* הפק: `exams_and_weakness_radar.module.js` + `exams_radar_demo.html`.
```

---

## פרומפט 11 — מנוע ניקוד, כלכלת XP, משימות יומיות, Streak ו-30 תגי הישג (`Economy`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 11 — Gamification, Scoring & Progression Architect)
עליך לתכנן ולתכנת את **מנוע הניקוד האחיד, הכלכלה, המשימות היומיות והישגי הקורס** של OpenU Quest:
1. **נוסחת ניקוד עקבית (`ScoringEngine`)**: חישוב XP לתת-פרק, בונוס Combo (`x1.2` עד `x2.5`), דירוג 1–3 כוכבים במשחקי הסיום `F01`–`F10`, ובונוס מהירות בדו-קרב, תוך מניעת צבירת XP אינסופית מרענון דף.
2. **רצף יומי (`Streak Engine`) + מגן הקפאה (`Streak Freeze`)**: חישוב לפי שעון ישראל (`Asia/Jerusalem`), עד 2 מגני הקפאה שניתן לרכוש ב-Kernel Bits.
3. **3 משימות יומיות מתחדשות (`Daily Quests`)** + תיבת אוצר יומית.
4. **חנות Kernel Bits + 30 תגי הישג (`Achievements`)** עם שמות שנונים מעולם מערכות ההפעלה ("צייד הזומבים", "שובר הקיפאונות", "חבר של דייקסטרה", "מאסטר ה-Inode", "שליט ה-xv6") ואנימציית Toast חגיגית בעת זכייה.

### 2. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* רישום תחת `window.OpenU.Economy`, תחילית `.ou-econ-`, האזנה לכל אירועי `EventBus`.
* הפק: `scoring_economy_achievements.module.js` + `economy_v2_demo.html`.
```

---

## פרומפט 12 — ליגות שבועיות, דו-קרב 1v1 ומעבדת קוד קרנל למגע (`SocialAndCode`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 12 — Multiplayer Duels & Mobile Code Lab Architect)
עליך לבנות שני מודולים אינטראקטיביים מרכזיים ארוזים יחד:
1. **מערכת ליגות שבועיות (6 דרגות), קודי חברים ודו-קרב 1v1 (`Kernel Duel`)**:
   * תצוגת ליגה של 20 משתתפים (אזור עלייה ירוק / הישארות / ירידה אדום), חיבור ל-Supabase + יריבי AI חכמים במצב Offline.
   * קרב ראש-בראש בן 5 סיבובים מוגבלים בזמן עם התנגשות 2 הדמויות בראש המסך.
2. **מעבדת קוד קרנל למגע (`Tap-to-Code Sandbox`) — ללא הקלדה במקלדת!**:
   * עורך Tap-to-Fill & Line-Swap ל-12 אתגרי C / POSIX / `xv6` / Linux Terminal (`fork()`/`wait()`, סמפורים, `pipe()`+`dup2()`, `sysproc.c`/`proc.c` ב-xv6, `chmod`/`ln -s`/`docker`) עם סימולציית הרצה שורה-אחר-שורה המציגה את הפלט ואת עץ התהליכים על רקע `#ffffff`.

### 2. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* רישום תחת `window.OpenU.SocialAndCode`, תחיליות `.ou-duel-` ו-`.ou-code-`.
* הפק: `social_duels_and_code_lab.module.js` + `social_code_demo.html`.
```

---

## פרומפט 13 — תשתית 3 שכבות DB: Dexie.js, Supabase SQL, Service Worker וסנכרון RITE (`OfflineDB`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 13 — Distributed Storage & Zero-Cost DB Architect)
עליך לבנות ולבדוק מקצה לקצה את **תשתית הדאטה-בייס החינמית בת 3 השכבות** שתבטיח עבודה ב-100% אופליין וסנכרון ענן ללא איבוד מידע וללא כפילויות:
1. קרא את מסמכי שלב 1 ב-Drive: `02_ארכיטקטורת_דאטהבייס_חינמי_Offline_First_ו_Multiplayer_ב_Supabase` (`1c2LUT_R3ygX9srro__xRWIvl_UrD7YAkVbeoAYFK9zs`) ו-`Stage_01_Unified_Architecture_And_DB_Bundle.zip` (`1saydWYMVJhEnopfcDODjMSiQV0SX7f0q`).
2. בנה מודול IndexedDB/Dexie.js חסין עם 6 טבלאות (`userProfile`, `subchapterProgress`, `fsrsCards`, `mistakeBank`, `dailyQuests`, `riteOutbox`) + מנגנון סנכרון RITE אידמפוטנטי (`idempotencyKey` UUID v4) המשוגר ל-Supabase + ייצוא/ייבוא גיבוי JSON מקומי בלחיצה.
3. ספק את קובץ ה-SQL המאוחד המוכן להרצה ב-Supabase (`00_unified_supabase_master_schema.sql`) ואת `sw.js` (Service Worker מלא לעבודה אופליין).

### 2. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* רישום תחת `window.OpenU.OfflineDB`.
* הפק: `offline_db_rite_sync.module.js` + `00_unified_supabase_master_schema.sql` + `sw.js` + `offline_db_demo.html`.
```

---

## פרומפט 14 — צינור פרסום לאנדרואיד (`il.ac.openu.quest`), Google Play וריבוי קורסים (`NativeBridge & Publishing`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 14 — Android Release, Play Store & Multi-Course Architect)
עליך לבנות את **חבילת ההשקה המלאה לאנדרואיד ול-Google Play** עבור המזהה הקנוני **`il.ac.openu.quest`**, כולל תמיכה מלאה בהרחבה לקורסים נוספים (`20109`, `20474`, `20441`, `20582`, `20940`).

### 2. מה קיים ב-Drive שעליך לאחד ולשדרג
* תיקייה `05_Android_Build_Pipeline_And_Google_Play_Publishing` (`18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE`) ו-`05_13_OpenU_Quest_Android_Complete_Starter_Kit_v2.zip` (`1xb4m7fp5niJnWiVsL3AnWKc3Nr3pOsZR`).

### 3. שרשרת שלבי העבודה הנדרשת
1. **`native_bridge.module.js`**: טיפול ב-Safe Area של נוץ'/מצלמה (`env(safe-area-inset-*)`), כפתור Back הפיזי באנדרואיד (חזרה מסך אחורה ב-Router במקום סגירת האפליקציה), Status Bar ו-Splash Screen של Capacitor 6.
2. **תצורות בנייה מלאות**: `capacitor.config.json`, `package.json`, `manifest.webmanifest`, `twa-manifest.json` (Bubblewrap), ו-`.github/workflows/build-android.yml` (ייצור אוטומטי של Debug APK + Signed AAB ב-GitHub Actions בחינם).
3. **חבילת נכסי Google Play Store**: אייקון וקטורי אדפטיבי (`icon_512.svg`), טקסטי שיווק בעברית ואנגלית לחנות, מדיניות פרטיות מלאה (Offline-First / Zero PII), ומדריך שלב-אחר-שלב להגשת האפליקציה לחנות.
4. **תבנית קליטת קורס חדש (`courses.catalog.json` + מדריך ETL)**: איך מכניסים קורס חדש (כגון אלגברה לינארית 1 או אינפי 1) תוך שעה.

### 4. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* הפק: `android_play_release_kit.bundle.zip` + `PLAY_STORE_PUBLISHING_GUIDE.md`.
```

---

## פרומפט 15 — אינטגרטור העל: איחוד כלל 14 התוצרים, QA אוטומטי ובניית ה-Master App (`MasterFusionBuilder`)

```
🛑 עצירה ואתחול מצב מחדש (CONTEXT RESET — משימה חדשה ובלתי תלויה):
התעלם לחלוטין מכל משימה קודמת בשיחה זו. זוהי משימה חדשה, עצמאית ומקיפה בפרויקט OpenU Quest.

### 1. התפקיד המדויק שלך (Agent 15 — Chief System Integrator & Automated QA Director)
עליך לכתוב את **מנוע האיחוד וה-QA האוטומטי הסופי (`master_fusion_production_builder.py`)** שמאחד את כל 14 התוצרים של סוכנים `01`–`14` (יחד עם `subchapter_white_sims.module.js` — `1zr_ZmV3tm6qPBE7yZvGSvNlE9e4Pqwbt` ו-`interactive_exams_workouts.bundle.json` — `1Vj_pMO5v1ZHDBWF6T9YFkpl3tcNr9XqQ`) לאפליקציית מובייל אחת מלוטשת, בדוקה ומוכנה לייצור: **`OpenU_Quest_20594_Production_Master_App.html`** + תיקיית **`www/`** ל-Capacitor ול-Cloudflare Pages.

### 2. שרשרת שלבי הבנייה והולידציה שהסקריפט שלך חייב לבצע
1. **איסוף, פריסה ונורמליזציה**: קריאת כל קובצי ה-JSON וה-JS מתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`), זיהוי ופתרון חפיפות שמות או סכמות, ואבטחת סדר הטעינה הקשיח של המודולים (`EventBus` → `OfflineDB` → `AudioHaptics` → `Juice` → `Characters` → `SplashShell` → `JourneyMap` → `MobileReader` → `Sims` → `FinaleGamesA/B` → `PracticeArena` → `ExamsAndRadar` → `Economy` → `SocialAndCode` → `NativeBridge`).
2. **שער בקרת איכות קשיח (`Zero-Defect QA Gate`)**:
   * בדיקת שלמות כל 58 תתי-הפרקים (`1.1`–`10.7`), 3 מצבי הקריאה, וזמן קריאה מחושב (`> 0`).
   * בדיקת אפס מופעים של מונחים אסורים (חובה: **תהליכונים**).
   * בדיקת תקינות כל 10 משחקי הסיום (`F01`–`F10`) ללא MCQ.
   * בדיקת קישור של כל 116 השאלות האמריקאיות, 321 כרטיסיות ה-FSRS ו-36 מועדי הבחינות ל-`subchapterId` תקף.
   * בדיקת תקינות תחביר JS, אי-התנגשות שמות ב-`window.OpenU.*`, ורקע `#ffffff` לכל סימולציות ה-SVG.
3. **פלט הבנייה הסופי**: הפקת `OpenU_Quest_20594_Production_Master_App.html` + תיקיית `www/` מפוצלת + דוח QA מפורט `QA_PRODUCTION_REPORT.json`.

### 3. חוזה טכני ופלט מחייב (להעלות ל-`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)
* הפק: `master_fusion_production_builder.py` + `PRODUCTION_FUSION_RUNBOOK.md`.
```

