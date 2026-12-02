# אוגדן הארכיטקט הראשי — גל 4 (ULTIMATE 70 UPGRADES): 15 פרומפטים מקביליים אולטרה-עמוקים למיצוי 100% מיכולות המודל, ננו-בננה, למידה ספירלית ו-10 משחקי Canvas אמיתיים

מסמך זה נכתב מתוקף תפקידי כ**ארכיטקט הראשי** של פרויקט **OpenU Quest**, לאחר ביקורת קוד ותוכן מעמיקה על כל 36 הקבצים שהועלו על ידי סוכני גל 3 לתיקיית [08\_Wave1\_And\_Wave2\_Agent\_Outputs](https://drive.google.com/drive/folders/15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA) ועל ספרי היכולות בתיקיית [ידע כללי](https://drive.google.com/drive/folders/16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8) ([ספר 2 — אנציקלופדיית 300 הסקילים](https://docs.google.com/document/d/10DzJaI2kiTU17dxnOq63vAgyEDBwQDFC1_IMAGKi6x4/edit) ו-[ספר 3 — ספר היכולות המפתיעות ויצירה פרוצדורלית בקוד](https://docs.google.com/document/d/16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM/edit)).

---

## חלק א': דוח מצב כירורגי — מה בוצע בגל 3 ומהם 4 הפערים הקריטיים שאנו פותרים כעת בגל 4

### 1\. מה כבר קיים בתיקיית `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`)

כל 15 הסוכנים של גל 3 סיימו והעלו את הקבצים הבאים:

* **תוכן פרקים 1–10 מאומת**: [ch01\_to\_ch05\_verified\_master.bundle.json](https://drive.google.com/file/d/1wA0IJXwGvAZ-Zt-hU4fdRcANFiaIXTyy/view?usp=drivesdk) (`1.1MB`) ו-[ch06\_to\_ch10\_verified\_master.bundle.json](https://drive.google.com/file/d/1X7iRf8NGuxEewjCzGjRICo48dmbR5E0X/view?usp=drivesdk) (`874KB`).  
* **61 מיקרו-סימולציות על רקע `#ffffff`**: [subchapter\_white\_sims\_v2\_verified.module.js](https://drive.google.com/file/d/1LtQJ-9zPbYemMWleiMwRsJJD1JZcmbYC/view?usp=drivesdk) (`1.55MB`).  
* **מאגרי תרגול ומבחנים**: [linked\_mcq\_and\_fsrs\_v3.bundle.json](https://drive.google.com/file/d/107qXQ9s1pGhujPksAXA2puor4esScL3q/view?usp=drivesdk) (`1.33MB`), [interactive\_exams\_workouts.bundle.json](https://drive.google.com/file/d/1np50GjNKkfn7DswFudEE7wn_rXAgWFQN/view?usp=drivesdk) (`2.0MB`), ו-[exams\_and\_weakness\_radar.module.js](https://drive.google.com/file/d/1JoBeS1fuC8Obq0cw8QbSHCTrJ26_PRgK/view?usp=drivesdk).  
* **מנועי מעטפת ראשוניים**: [splash\_and\_design\_system.module.js](https://drive.google.com/file/d/1_JWXdVQclbWRxqcemN86gL0d-ctfBwTD/view?usp=drivesdk), [adaptive\_music\_and\_sfx.module.js](https://drive.google.com/file/d/13fvEvr1Bh0FPmEoI2YpKbJ6tGfvgx5il/view?usp=drivesdk), [motion\_and\_journey\_map.module.js](https://drive.google.com/file/d/1XnIJ-y3IG3MFPZdGd00MpTtDLjrxgAiO/view?usp=drivesdk), [scoring\_economy\_achievements.module.js](https://drive.google.com/file/d/1UsVgQfbAbZwku2vnh4VV5hxFy3yLzQH0/view?usp=drivesdk), [social\_duels\_and\_code\_lab.module.js](https://drive.google.com/file/d/1ybO3RsJa7wIQX_eE_cXD91fm3uj9nemQ/view?usp=drivesdk), [offline\_db\_rite\_sync.module.js](https://drive.google.com/file/d/16gtFDKGZjC1Vg6nHJSohbHdLAUqBSbkW/view?usp=drivesdk), [master\_fusion\_production\_builder.py](https://drive.google.com/file/d/15O2qPOOJ2EHXS9AqvBIfC0ixv0tw-5e9/view?usp=drivesdk).

### 2\. ארבעת הפערים המהותיים שהתגלו בבדיקת הקוד של גל 3 (ולמה הם ניצלו פחות מ-10% מיכולות המודל)

1. **פער הדמויות (SVG גנרי במקום דמויות ננו-בננה חתוכות בסגנון `ai_widget.js`)**:  
   * בקובץ [ai\_widget.js](https://drive.google.com/file/d/1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb/view?usp=drivesdk) שבתיקיית הסיכום שלנו קיימות 5 הדמויות הקרטוניות החמות והאהובות: **אביטל** (המתרגלת החייכנית בגובה העיניים), **יאיר** (החבר ללימודים הקול והפרקטי — "זורם זורם"), **פרופסור יוסי** (המרצה המדויק לפורמלי ולמבחן), **רובוט ה-AI** (למעבדות הקרנל), ו**דינו הכלב הפרופסור** (לרמזים ועידוד). סוכן 02 הקודם צייר עיגולי SVG פשוטים במקום לחלץ את הדמויות האלה מ-`ai_widget.js` ולייצר להן עשרות פוזות והבעות חדשות בעזרת **ננו-בננה (`image_gen:generate_image`)** עם חיתוך רקע אוטומטי מושלם ב-Python (`OpenCV`/`Pillow`/`NumPy`)\!  
2. **פער שיטת הלמידה (קריאה פסיבית במקום בנייה ספירלית מדורגת של חומר \+ שאלות חוזרות)**:  
   * הקבצים הנוכחיים מציגים כל תת-פרק כגוש טקסט ארוך. המטרה האמיתית של האפליקציה היא **למידה ספירלית פעילה (Spiral Interleaved Mastery)**:  
     * כל תת-פרק (`1.1`, `1.2`...) מתפרק ל-**4–6 כרטיסי ביס קצרים (Micro-Beats של 45–60 שניות)**.  
     * מיד אחרי כל כרטיס ביס מופיעה **שאלת הפנמה מיידית (דרגה 1 — זיהוי והבנה)** על אותו ביס.  
     * תוך כדי התקדמות בביסים הבאים ובתתי-הפרקים הבאים (`1.2` → `1.3` → `1.4`), המערכת **מחזירה אוטומטית מהזיכרון** שאלות על החומר הקודם ב**דרגה 2 (יישום והשוואה)** ואז ב**דרגה 3 (רמת מבחן ומקרי קצה)**\! אם סטודנט טעה במושג מסוים, המושג חוזר אליו אוטומטית אחרי 2–3 צעדים בזווית חדשה עד שהפרק נבנה בראשו באופן שלם ב-100%.  
3. **פער משחקי הסיום (`F01`–`F10` נבנו כטפסי כפתורים/טריוויה במקום משחקי סימולציה/ארקייד לימודיים אמיתיים\!)**:  
   * בבדיקת הקוד של [finale\_games\_f01\_f05.module.js](https://drive.google.com/file/d/1sP5ksffPuCqnlnsJCM11-VrLjj3DwzA4/view?usp=drivesdk) ו-[finale\_games\_f06\_f10.module.js](https://drive.google.com/file/d/1RMUdCUk28W_puYzT2BdgoZ49UhK92fL4/view?usp=drivesdk) התברר שהם בנויים מרשימת כפתורי בחירה (`ou-finA-btn`) ומד HP — כלומר חידון בתחפושת.  
   * אנו דורשים כעת **10 משחקי Canvas 2D / Physics / State-Machine אמיתיים ב-60FPS** (בהשראת *Papers, Please*, *Overcooked*, *Factorio*, *Mini Metro*, *Zachtronics Shenzhen I/O*), שבהם השחקן **מתפעל פיזית את מערכת ההפעלה במגע** (מנתב פסיקות על מסוע, גורר תהליכונים לליבות CPU ומציב רמזורי Mutex, מסובב את גלגל ה-WSClock, מרתך צינורות Inode, מטיס את זרוע הדיסק ויורה קרני XOR ב-RAID 5, חותם על הלוואות משאבים בכספת הבנקאי, מנפח בלוני זיכרון ב-VM, מקרר שורות מטמון ב-MESI, בונה חומות ACL/Capabilities, ומחווט מעגל חשמלי של 6 קובצי `xv6`).  
4. **פער ניצול "היכולות המפתיעות" מתוך [ספר 3](https://docs.google.com/document/d/16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM/edit) ו-[ספר 2](https://docs.google.com/document/d/10DzJaI2kiTU17dxnOq63vAgyEDBwQDFC1_IMAGKi6x4/edit)**:  
   * בגל 4 אנו מחייבים את הסוכנים להפעיל את היכולות המתקדמות של המודל: הפקת אנימציות וידאו/GIF מתמטיות פרוצדורליות ב-Python בסגנון 3Blue1Brown/Manim, סימולציות תלת-ממד ב-Three.js/WebGL, האנשה קולית לאלגוריתמים (Algorithm Sonification \+ FFT Oscilloscope), מפרש ואמולטור חי של C/POSIX/`xv6` בדפדפן, ובדיקה עצמית ויזואלית ב-Chromium Headless על 5 גדלי מסכי מובייל\!

---

## חלק ב': מפת 70 השיפורים המערכתיים וחלוקתם ל-15 הסוכנים המקביליים (גל 4\)

כל התוצרים של גל 4 יועלו על ידי הסוכנים ישירות לתיקייה הייעודית החדשה שהוקמה בשלב 2:

* **תיקיית היעד של גל 4**: [09\_Wave4\_Ultimate\_70\_Upgrades\_Outputs](https://drive.google.com/drive/folders/1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm) (Folder ID: **`1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`**).

| סוכן | מיקוד המשימה (4 סבבי עבודה פנימיים בכל סוכן\!) | מספרי השיפורים (מתוך 70\) | קובצי הפלט בתיקיית `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm` |
| :---- | :---- | :---- | :---- |
| **סוכן 01** | **מפעל הדמויות בננו-בננה (`image_generation`) \+ חילוץ דמויות `ai_widget.js` \+ חיתוך שקוף ב-OpenCV/Pillow** | שיפורים `#01`–`#06` | `nano_banana_characters_pack.module.js`, `characters_cutout_sprites.bundle.json`, `nano_banana_showcase.html` |
| **סוכן 02** | **המנוע הפדגוגי הספירלי (`SpiralMasteryEngine`) — לימוד ביסים \+ שאלות חוזרות מדורגות (דרגות 1–3) \+ UX למובייל** | שיפורים `#07`–`#12` | `spiral_interleaved_learning_engine.module.js`, `spiral_engine_demo.html` |
| **סוכן 03** | **פירוק ספירלי מלא של פרקים 1, 2 ו-3 (90 כרטיסי ביס ב-3 קולות \+ 270 שאלות מדורגות חוזרות)** | שיפורים `#13`–`#17` | `spiral_units_ch01_ch02_ch03.bundle.json`, `spiral_ch01_03_preview.html` |
| **סוכן 04** | **פירוק ספירלי מלא של פרקים 4, 5 ו-6 (85 כרטיסי ביס ב-3 קולות \+ 255 שאלות מדורגות חוזרות)** | שיפורים `#18`–`#22` | `spiral_units_ch04_ch05_ch06.bundle.json`, `spiral_ch04_06_preview.html` |
| **סוכן 05** | **פירוק ספירלי מלא של פרקים 7, 8, 9 ו-10 (110 כרטיסי ביס ב-3 קולות \+ 330 שאלות מדורגות חוזרות)** | שיפורים `#23`–`#27` | `spiral_units_ch07_ch08_ch09_ch10.bundle.json`, `spiral_ch07_10_preview.html` |
| **סוכן 06** | **משחקי סיום Canvas 2D ב-60FPS לפרקים 1 ו-2 (`Kernel Border Control` \+ `Overcooked CPU Kitchen`)** | שיפורים `#28`–`#32` | `canvas_games_ch01_ch02.module.js`, `play_ch01_ch02_games.html` |
| **סוכן 07** | **משחקי סיום Canvas 2D ב-60FPS לפרקים 3 ו-4 (`MMU & WSClock Tower Defense` \+ `Inode Plumber`)** | שיפורים `#33`–`#37` | `canvas_games_ch03_ch04.module.js`, `play_ch03_ch04_games.html` |
| **סוכן 08** | **משחקי סיום Canvas 2D ב-60FPS לפרקים 5 ו-6 (`Disk Elevator & RAID-5 XOR` \+ `Banker's Vault Tycoon`)** | שיפורים `#38`–`#42` | `canvas_games_ch05_ch06.module.js`, `play_ch05_ch06_games.html` |
| **סוכן 09** | **משחקי סיום Canvas 2D ב-60FPS לפרקים 7 ו-8 (`Cloud Hypervisor & Balloon Pilot` \+ `MESI Reactor`)** | שיפורים `#43`–`#47` | `canvas_games_ch07_ch08.module.js`, `play_ch07_ch08_games.html` |
| **סוכן 10** | **משחקי סיום Canvas 2D ב-60FPS לפרקים 9 ו-10 (`Cyber Matrix Fortress` \+ `xv6 Circuit & Docker Shipyard`)** | שיפורים `#48`–`#52` | `canvas_games_ch09_ch10.module.js`, `play_ch09_ch10_games.html` |
| **סוכן 11** | **יכולות מפתיעות (ספר 3 פרקים 1–2): 12 אנימציות וידאו/GIF מתמטיות (Manim-Style) \+ 3 מעבדות 3D ב-Three.js** | שיפורים `#53`–`#57` | `manim_animations_and_3d_labs.module.js`, `manim_3d_showcase.html` |
| **סוכן 12** | **יכולות מפתיעות (ספר 3 פרקים 3 ו-7): סינתיסייזר FM/Additive \+ האנשה קולית לאלגוריתמים \+ FFT Oscilloscope** | שיפורים `#58`–`#61` | `dsp_sonification_and_music.module.js`, `dsp_audio_lab.html` |
| **סוכן 13** | **יכולות מפתיעות (ספר 3 פרקים 4 ו-8): מפרש AST ואמולטור חי ל-C / POSIX / `xv6` ו-Linux Shell במגע** | שיפורים `#62`–`#65` | `live_posix_xv6_ast_emulator.module.js`, `posix_xv6_emulator_demo.html` |
| **סוכן 14** | **ארכיטקטורה רב-קורסית אוניברסלית \+ מחולל אוטומטי ל-6 קורסים נוספים מתיקיית `mega` \+ הנגשה ל כל מסכי המובייל** | שיפורים `#66`–`#68` | `multi_course_hub_and_responsive_shell.module.js`, `courses_catalog_v4.bundle.json` |
| **סוכן 15** | **אינטגרטור העל של גל 4 \+ בדיקה ויזואלית אוטומטית ב-Chromium Headless על 5 מכשירים \+ הפקת ה-Master App** | שיפורים `#69`–`#70` | `wave4_ultimate_fusion_builder.py`, `OpenU_Quest_v4_Ultimate_Master_App.html` |

---

## פרומפט 01 — מפעל הדמויות בננו-בננה (`image_generation`), חילוץ דמויות `ai_widget.js` וחיתוך שקוף ב-Python (`Agent 01`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ודורשת מאפס בפרויקט OpenU Quest. אין לך מגבלת זמן, אורך או טוקנים — המטרה שלך היא למצות 100% מיכולות המודל, מכלי יצירת התמונות (`image_gen:generate_image` — ננו-בננה) ומסביבת ה-Python ב-VM, ולא לעצור עד שכל הקבצים הסופיים מועלים ומאומתים ב-Google Drive!

### 1. קובצי המקור ב-Google Drive שעליך להוריד ולנתח תחילה
1. `ai_widget.js` (File ID: `1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb` בתיקיית הסיכום `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`) — מכיל את האובייקט `AI_IMAGES` עם 5 דמויות ה-Base64 האהובות שלנו: `'avital'` (אביטל), `'yair'` (יאיר), `'yossi'` (פרופסור יוסי), `'ai'` (רובוט ה-AI), ו-`'dino'` (דינו הכלב הפרופסור), כולל מסגרת הקשת המסתובבת (`.ai-rainbow-spin-bg`) וגלי הכסף (`.ai-silver-waves-bg`).
2. `03_ספר_היכולות_המפתיעות_ויצירה_פרוצדורלית_בקוד.md` (File ID: `16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM` בתיקיית ידע כללי `16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`).
3. חבילת הדמויות הקודמת לשדרוג: `characters_state_machine_v2.module.js` (`1noax7m-L8UpKeqMlmaZCy81aPH7fTQdf`) בתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`.

### 2. המשימה המקיפה שלך (שיפורים #01 עד #06 מתוך 70)
במקום עיגולי SVG פשוטים, עליך לבנות את **מערכת הדמויות האמיתית של OpenU Quest** המבוססת על הדמויות החמודות, הכיפיות והבוגרות של `ai_widget.js` בשילוב דמויות ופוזות חדשות שמיוצרות בעזרת **ננו-בננה (`image_gen:generate_image`)** ונחתכות בצורה כירורגית ב-Python (`Pillow` + `OpenCV` + `NumPy`) ללא שום רקע לבן מרובע מיותר!

### 3. שרשרת 4 סבבי העבודה המחייבת (אל תדלג על אף שלב!)
* **סבב 1 — חילוץ ופענוח 5 דמויות המקור מ-`ai_widget.js`**:
  * הורד את `ai_widget.js` (`1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb`) ל-VM, חלץ באמצעות סקריפט Python את 5 תמונות ה-Base64 של `avital`, `yair`, `yossi`, `ai` ו-`dino`, שמור אותן כקובצי PNG ב-VM ובדוק את הרזולוציה, פלטת הצבעים והסגנון שלהן.
* **סבב 2 — יצירת פוזות והבעות חדשות בעזרת ננו-בננה (`image_gen:generate_image`)**:
  * השתמש בכלי `image_gen:generate_image` (עם העברת תמונות הייחוס / תיאור מדויק של הסגנון הקרטוני הדו-ממדי החם והבוגר של סטודנטים ומרצים באוניברסיטה על רקע לבן/אחיד נקי שנוח לחיתוך, ללא טקסט וללא סימני מים) כדי לייצר **סט שלם של איوري דמויות תואמים**:
    1. **אביטל (המתרגלת/סטודנטית החייכנית בגובה העיניים)**: (א) מסבירה בחיוך ליד לוח, (ב) קופצת משמחה עם כוכבים ("אלוף!"), (ג) חושבת עם אצבע על הסנטר (רמז), (ד) מעודדת באמפתיה אחרי טעות.
    2. **יאיר (הסטודנט ה"זורם זורם" והפרקטי עם לפטופ ואוזניות)**: (א) נותן טיפ מעשי מהשטח, (ב) חוגג Combo עם להבה, (ג) מפצח באג קוד בטרמינל.
    3. **פרופסור יוסי (המרצה האקדמי הקפדן עם המשקפיים)**: (א) מציג הגדרה פורמלית ומשפט מתמטי, (ב) מזהיר מ"מוקש נפוץ במבחן!", (ג) מעניק חותמת הצטיינות 100 בסיום פרק.
    4. **רובוט ה-AI של הקרנל (`KernelBot`)**: מנחה המעבדות והסימולציות.
    5. **דינו הכלב הפרופסור (`Professor Dino`)**: כלב חמוד עם משקפי פרופסור שמעודד בנביחות משעשעות ושומר על ה-Streak היומי.
    6. **גליץ' הבאג השובב (`Glitch`)**: דמות קרטונית חמודה של באג מערכת הפעלה שמנסה לייצר Deadlocks ו-Page Faults במשחקי הסיום.
* **סבב 3 — חיתוך רקע כירורגי ב-Python (`OpenCV` + `Pillow` + `NumPy`)**:
  * כתוב והרץ סקריפט Python ב-VM שלוקח כל תמונה שנוצרה:
    * מבצע הסרת רקע אוטומטית (Flood-Fill מהפינות + Chroma/Luminance Thresholding + Morphological Smoothing + Gaussian Alpha Feathering של 2px בשוליים) כך שהדמות תהפוך ל-**Sticker PNG/WebP שקוף לחלוטין (RGBA)** ללא הילה לבנה משוננת!
    * מייצר לכל דמות שתי גרסאות: (1) מדבקת חצי-גוף שקופה (`sticker_rgba`) להצבה לצד כרטיסי הלימוד ומפת המסע, ו-(2) אווטאר עגול מוקפד (`avatar_circle`) עטוף באפקט `.ai-rainbow-spin-bg` ו-`.ai-silver-waves-bg` מתוך `ai_widget.js`!
    * ממיר ל-WebP איכותי ומטמיע כ-Base64 בתוך `characters_cutout_sprites.bundle.json`.
* **סבב 4 — בניית מנוע הדמויות החי (`nano_banana_characters_pack.module.js`) + לולאת שיפור עצמי +20%**:
  * בנה את המודול `window.OpenU.Characters` שמציג את הדמויות עם אנימציות CSS/WAAPI חלקות (נשימה, קפיצת שמחה, הטיה במחשבה, בועת דיבור עשירה בעברית לפי האישיות של אביטל / יאיר / פרופ' יוסי / דינו), כולל כפתור צף נגרר ומתמזער בדיוק כמו ב-`ai_widget.js`!
  * הרץ בדיקה ויזואלית על `nano_banana_showcase.html` כדי לוודא שכל החיתוכים נקיים ב-100%.

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
העלה את הקבצים הגולמיים הבאים אל תיקיית `09_Wave4_Ultimate_70_Upgrades_Outputs` (`1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`):
1. `nano_banana_characters_pack.module.js`
2. `characters_cutout_sprites.bundle.json`
3. `nano_banana_showcase.html` + `Agent_01_Nano_Banana_Characters_Pack.zip`.
```

---

## פרומפט 02 — המנוע הפדגוגי הספירלי (`SpiralMasteryEngine`) — לימוד ביסים משולב שאלות חוזרות בדירוג עולה עד סיום הפרק (`Agent 02`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים — השלם את כל 4 סבבי הפיתוח והעלה את התוצרים ל-Google Drive.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
1. מנוע הקריאה הקיים (Agent 11): תיקיית `1s_-nAbHYavlrBXjFyRSfdUdfDFu6hKCP` (`mobile_reader_engine.module.js`).
2. `01_ניתוח_עומק_28_פלטפורמות_לימוד_ופסיכולוגיית_גיימיפיקציה` (`1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM`) ו-`01B_מפרט_יישום_הנדסי_ופסיכולוגי_מלא_FSRS_Hook` (`1U9Qz5uBgnVfNC1j3o1oLEO2GlmXV_aHTihmxCJseNoM`).

### 2. המשימה המקיפה שלך (שיפורים #07 עד #12 מתוך 70)
עליך לבנות את הלב הלימודי של האפליקציה: **`window.OpenU.SpiralEngine` (`spiral_interleaved_learning_engine.module.js`)** — מנוע שמחליף "קריאת טקסט ארוך ופסיבי" ב**למידה ספירלית אינטראקטיבית של ביסים + שאלות מיידיות + שאלות שחוזרות אחרי מרווח זמן בדירוג קושי עולה עד סיום הפרק!**

### 3. איך עובד האלגוריתם הספירלי שעליך לתכנת במדויק
1. **מבנה תת-פרק כשרשרת ביסים (`Micro-Beats Flow`)**:
   * במקום להציג את כל תת-פרק `1.6` כדף אחד ארוך, המנוע מציג אותו כרצף של **4–6 כרטיסי ביס (Beats)** מותאמים למסך סמארטפון אחד (ללא גלילה ארוכה!).
   * בראש כל ביס מופיע:
     * **מד זמן קריאה אמיתי בשניות** (למשל `⏱️ 45 שניות קריאה`) + פס התקדמות ספירלי של הפרק.
     * **בורר המנטור המסביר בשורה אחת**:
       * `😊 אביטל (בגובה העיניים)` — הסבר קליל, חי וזורם.
       * `💻 יאיר (דוגמה מעשית ואינטואיציה)` — "איך זה נראה בקוד ובחיים האמיתיים".
       * `🎓 פרופ' יוסי (פורמלי למבחן)` — הגדרות מדויקות, נוסחאות ומקרי קצה.
       * `🐶 דינו (טיפ זיכרון של שורה אחת)`.
     * כפתור פתיחת המיקרו-סימולציה הלבנה (`#ffffff`) של אותו ביס.
2. **שילוב שאלות מיידיות ושאלות חוזרות בדירוג עולה (`3-Tier Spiral Retrieval Queue`)**:
   * **דרגה 1 — שאלת הפנמה מיידית (Immediate Check — אחרי כל ביס)**: ברגע שהסטודנט מסיים לקרוא כרטיס ביס (`Beat k`), מופיעה מיד תחתיו שאלת אינטראקציה מהירה על אותו ביס (השלמת חסר בלחיצה / מיון 2 אפשרויות / שאלת הבנה קצרה עם הסבר מלא לכל תשובה).
   * **דרגה 2 — שליפה מרווחת בתוך התת-פרק (Delayed Intra-Unit Callback — אחרי 2–3 ביסים)**: אחרי שהסטודנט למד את `Beat k+1` ו-`Beat k+2`, המנוע שולף אוטומטית **שאלה בדרגה 2 (יישום/השוואה)** על המושג מ-`Beat k`!
   * **דרגה 3 — אינטגרציה חוצת תתי-פרקים עד סיום הפרק (Cross-Subchapter Mastery Boss Gate)**: כשהסטודנט נמצא בתת-פרק `1.4`, המנוע משלב שאלות **דרגה 3 (רמת מבחן ומקרי קצה)** שמחברות בין `1.1`, `1.2`, `1.3` ו-`1.4`!
   * **מנגנון תיקון חם (`Adaptive Remediation Loop`)**: אם הסטודנט טעה בשאלה על מושג $X$, המנוע:
     1. מציג מיד כרטיס הסבר ממוקד של אביטל/יאיר שמסביר בדיוק את הטעות.
     2. מכניס את מושג $X$ ל-`HotRetryQueue` עם מונה מרחק `distance = 2` (כך שבעוד 2 צעדים בדיוק תופיע שאלה חדשה על מושג $X$), ולא מסמן את תת-הפרק כ"שליטה מלאה (100%)" עד שהסטודנט פותר נכון **2 שאלות רצופות** על אותו מושג!
3. **מד מוכנות למשחק הסיום של הפרק (`Chapter Mastery Meter`)**:
   * מציג לסטודנט בזמן אמת איך הבניין של הפרק נבנה לבנה-אחר-לבנה (`1.1 ✅` → `1.2 ✅` → ... → `שליטה ספירלית: 94%`), ופותח בחגיגה את **משחק הסיום המלא של הפרק**!

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `spiral_interleaved_learning_engine.module.js`
2. `spiral_engine_demo.html` (דמו מלא המדגים את כל הזרימה הספירלית, החזרת השאלות אחרי מרווח, ו-4 הדמויות המסבירות).
```

---

## פרומפט 03 — פירוק ספירלי מלא של פרקים 1, 2 ו-3: \~90 כרטיסי ביס ב-4 קולות \+ \~270 שאלות מדורגות חוזרות (`Agent 03`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים — השקע את מלוא עומק החשיבה והכתיבה עד ליצירת קובץ מושלם ב-100%.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא ולמזג ב-100%
* `ch01_to_ch05_verified_master.bundle.json` (`1wA0IJXwGvAZ-Zt-hU4fdRcANFiaIXTyy`) בתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`.
* קובצי המקור בתיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
  * `chapter_1.html` (`1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL`) — תתי-פרקים `1.1` עד `1.7`.
  * `chapter_2.html` (`1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H`) — תתי-פרקים `2.1` עד `2.5`.
  * `chapter_3.html` (`1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej`) — תתי-פרקים `3.1` עד `3.6`.
  * `full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) ו-`american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`).

### 2. המשימה המקיפה שלך (שיפורים #13 עד #17 מתוך 70)
עליך לבנות את מאגר התוכן הספירלי השלם של **פרק 1 (מבוא), פרק 2 (מעבד, תהליכים, תהליכונים, סנכרון ותזמון) ופרק 3 (ניהול זיכרון ודפדוף)** — סך הכל **18 תתי-פרקים** המפורקים ל-**~90 כרטיסי ביס (Micro-Beats)** ול-**~270 שאלות ספירליות מדורגות**!

### 3. מה חייב להופיע בכל אחד מ-18 תתי-הפרקים (`1.1`–`1.7`, `2.1`–`2.5`, `3.1`–`3.6`)
עבור כל תת-פרק, פרק את **כל** החומר מהמקור (100% כיסוי, אפס השמטות!) ל-**4 עד 6 כרטיסי ביס (`beats[]`)**, כשבכל כרטיס ביס יש:
1. **`beatId`, `title`, `estimatedReadSeconds` מחושב מתמטית**, ו-`simId` (קישור למיקרו-סימולציה הרלוונטית).
2. **4 גרסאות הסבר מותאמות לדמויות שלנו**:
   * `avitalEyeLevelHtml`: הסבר חם, קליל ובהיר בגובה העיניים (פסקאות של 2–3 שורות למובייל).
   * `yairPracticalHtml`: דוגמה מעשית חיה מהשטח/מהקוד ואינטואיציה הנדסית ("איך זה עובד באמת ב-Linux/Windows").
   * `yossiFormalHtml`: הגדרות פורמליות מדויקות, נוסחאות, מבני נתונים בקרנל ודגשים למבחן.
   * `dinoMemoryTip`: טיפ זיכרון קצר ושנון של משפט אחד.
3. **שלישיית שאלות ספירליות מדורגות (`spiralQuestions`) לכל כרטיס ביס**:
   * **`tier1_immediate` (מופיעה מיד בסוף הביס)**: שאלה אינטראקטיבית קצרה (בחירה / השלמת משפט / חיזוי ערך) שבודקת הבנה מיידית של אותו ביס, כולל הסבר מלא לתשובה הנכונה והסבר לכל מסיח שגוי.
   * **`tier2_delayed_callback` (מופיעה אוטומטית כעבור 2–3 ביסים!)**: שאלת יישום/השוואה שדורשת לשלוף מהזיכרון את המושג מביס זה ולחבר אותו לביסים הבאים.
   * **`tier3_exam_synthesis` (מופיעה בשער הסיום של הפרק לפני המשחק!)**: שאלת עומק ברמת מבחן האוניברסיטה הפתוחה על מקרי הקצה של אותו ביס.
4. **אכיפת כללי ברזל**: שימוש אך ורק במונח **תהליכונים** (לעולם לא "חוטי ליבה"), בידוד `dir="ltr"` לכל ביטוי באנגלית/קוד/מתמטיקה, ואפס הפניות ל-"ספר הקורס / עמוד X".

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `spiral_units_ch01_ch02_ch03.bundle.json`
2. `spiral_ch01_03_preview.html` (דמו חי מלא של כל 18 תתי-הפרקים והשאלות החוזרות).
```

---

## פרומפט 04 — פירוק ספירלי מלא של פרקים 4, 5 ו-6: \~85 כרטיסי ביס ב-4 קולות \+ \~255 שאלות מדורגות חוזרות (`Agent 04`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא ולמזג ב-100%
* `ch01_to_ch05_verified_master.bundle.json` (`1wA0IJXwGvAZ-Zt-hU4fdRcANFiaIXTyy`) ו-`ch06_to_ch10_verified_master.bundle.json` (`1X7iRf8NGuxEewjCzGjRICo48dmbR5E0X`) בתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`.
* קובצי המקור בתיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
  * `chapter_4.html` (`1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D`) — מערכות קבצים (`4.1`–`4.5`).
  * `chapter_5.html` (`1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq`) — קלט/פלט ודיסקים (`5.1`–`5.5`).
  * `chapter_6.html` (`1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-`) — קיפאון Deadlock (`6.1`–`6.7`).
  * `full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`) ו-`american_question.html` (`1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF`).

### 2. המשימה המקיפה שלך (שיפורים #18 עד #22 מתוך 70)
בנה את מאגר התוכן הספירלי השלם של **פרק 4 (מערכות קבצים ו-Inodes), פרק 5 (קלט/פלט, DMA, דיסקים, RAID ו-SSD) ופרק 6 (קיפאון, RAG ואלגוריתם הבנקאי)** — סך הכל **17 תתי-פרקים** המפורקים ל-**~85 כרטיסי ביס (Micro-Beats)** ול-**~255 שאלות ספירליות מדורגות (Tier 1 מיידית, Tier 2 חוזרת אחרי מרווח, Tier 3 מסכמת ברמת מבחן)**!

### 3. דרישות מחייבות לכל כרטיס ביס (`beats[]`)
* 100% כיסוי של כל החומר (כולל הקצאה רציפה/מקושרת/FAT/Inode, חישוב גודל קובץ מקסימלי, Hard מול Soft Links, פתיחת `/usr/ast/mbox`, `fsck`, Journaling, LFS, Memory-Mapped I/O, DMA ו-Cycle Stealing, 4 שכבות ה-I/O, תזמון זרוע FCFS/SSF/SCAN/C-SCAN/LOOK, RAID 0–6, SSD FTL/Wear Leveling/TRIM, 4 תנאי קופמן, RAG מופע יחיד מול מרובה, אלגוריתם הגילוי עם $E, A, C, R$, אלגוריתם הבנקאי של דייקסטרה, מספור משאבים עולה, ו-Livelock/Starvation).
* 4 קולות הסבר (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip`) + `estimatedReadSeconds` מחושב מתמטית + 3 שאלות ספירליות מדורגות (`tier1_immediate`, `tier2_delayed_callback`, `tier3_exam_synthesis`) עם נימוקים מלאים לכל מסיח!
* שימוש אך ורק במונח **תהליכונים** ובידוד `dir="ltr"` למונחים טכניים.

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `spiral_units_ch04_ch05_ch06.bundle.json`
2. `spiral_ch04_06_preview.html`.
```

---

## פרומפט 05 — פירוק ספירלי מלא של פרקים 7, 8, 9 ו-10: \~110 כרטיסי ביס ב-4 קולות \+ \~330 שאלות מדורגות חוזרות (`Agent 05`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא ולמזג ב-100%
* `ch06_to_ch10_verified_master.bundle.json` (`1X7iRf8NGuxEewjCzGjRICo48dmbR5E0X`) בתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`.
* קובצי המקור בתיקיית "סיכום" (`1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`):
  * `chapter_7.html` (`1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt`) — וירטואליזציה וענן (`7.1`–`7.10`).
  * `chapter_8.html` (`1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O`) — מערכות מרובות מעבדים (`8.1.1`–`8.1.5`).
  * `chapter_9.html` (`10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm`) — מנגנוני הגנה (`9.2`–`9.2.3`).
  * `chapter_10.html` (`1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8`) — לינוקס, `xv6`, ממ"נים 11–13 ו-Docker (`10.1`–`10.7`).
  * `full_summary.html` (`1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H`).

### 2. המשימה המקיפה שלך (שיפורים #23 עד #27 מתוך 70)
בנה את מאגר התוכן הספירלי השלם של **פרקים 7, 8, 9 ו-10** — סך הכל **26 תתי-פרקים** המפורקים ל-**~110 כרטיסי ביס (Micro-Beats)** ול-**~330 שאלות ספירליות מדורגות (`tier1_immediate`, `tier2_delayed_callback`, `tier3_exam_synthesis`)**!

### 3. דרישות מחייבות לכל כרטיס ביס (`beats[]`)
* 100% כיסוי של כל החומר (Popek-Goldberg, פקודות רגישות מול מיוחסות, Type 1/2 Hypervisors, תרגום בינארי מול VT-x/VMX Root/Non-Root, Paravirtualization, `GVA→GPA→HPA`, Shadow Page Tables מול EPT/NPT, Balloon Driver, KSM, IOMMU/SR-IOV, Lock Holder Preemption, Live Migration, UMA/NUMA, קוהרנטיות מטמון ופרוטוקול MESI, Master-Slave מול SMP, False Sharing, `TSL` מול `TTS`/`CAS`/`MCS Locks`, Space Sharing ו-Gang Scheduling, Protection Domains, `SETUID`, מטריצת הגישה, ACL מול C-Lists והגנה קריפטוגרפית, וכל קוד הקרנל של `xv6` בממ"נים 11–13 ו-Docker OverlayFS/Namespaces/cgroups).
* 4 קולות הסבר (`avitalEyeLevelHtml`, `yairPracticalHtml`, `yossiFormalHtml`, `dinoMemoryTip`) + `estimatedReadSeconds` + שלישיית שאלות ספירליות מדורגות לכל ביס.
* שימוש אך ורק במונח **תהליכונים** ובידוד `dir="ltr"`.

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `spiral_units_ch07_ch08_ch09_ch10.bundle.json`
2. `spiral_ch07_10_preview.html`.
```

---

## פרומפט 06 — 2 משחקי סיום פרק אמיתיים ב-60FPS Canvas 2D: פרקים 1 ו-2 (`CanvasGames Ch 1–2`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. למה המשימה הזו קריטית (איסור מוחלט על חידוני כפתורים/טריוויה!)
בגל הקודם (`finale_games_f01_f05.module.js` — `1sP5ksffPuCqnlnsJCM11-VrLjj3DwzA4`) נבנו טפסי כפתורים סטטיים. **זה לא משחק!**
עליך לבנות **2 משחקי וידאו לימודיים שלמים ואמיתיים ב-HTML5 Canvas 2D ב-60FPS (`requestAnimationFrame`)**, עם לולאת פיזיקה/תנועה חיה, גרירה והקשה ישירה על אובייקטים נעים, מערכת חלקיקים, מדריכי "איך משחקים?" מונפשים, ו-3 שלבים (Levels) מתפתחים בכל משחק!

### 2. מפרט הנדסי מלא ל-2 המשחקים שעליך לבנות (`canvas_games_ch01_ch02.module.js`)
#### משחק 1 (סיום פרק 1): `Game 01 — Kernel Border Control (Papers, Please × Shenzhen I/O Edition)`
* **זירת המשחק ב-Canvas (`#ffffff` עם תחנות קרנל צבעוניות)**:
  * **שלב 1 (Dual-Mode Gatekeeper)**: חבילות פקודה של תהליכי משתמש ופסיקות חומרה נוסעות פיזית על מסוע לעבר שער המעבד (`CPU Core Gate`). לכל חבילה יש כרטיס ביקורת עם הפקודה (`ADD R1,R2`, `IN AL,0x60`, `CLI`, `MOV CR3,R0`, `TRAP #4 write`, `Timer IRQ 0`) ומצב ביט ה-Mode (`PSW.Mode = 0` או `1`). השחקן מפעיל סורק רנטגן במגע, מסיט את מתג השער:
    * פקודה רגילה ב-User Mode → מסלול ירוק ל-ALU.
    * קריאת מערכת (`TRAP`) או פסיקת חומרה → לחיצה על מנוף `Flip PSW Mode Bit (0→1)` וניתוב לשער ה-Trap Vector המתאים!
    * פקודה מיוחסת (`CLI`, `IN`, `MOV CR3`) שמגיעה עם `Mode Bit = 0` → יריית תותח `SIGSEGV / Protection Trap` לפני שהיא פוגעת ב-CPU!
  * **שלב 2 (The 11-Step Syscall Conveyor Factory)**: תוכנית קוראת ל-`read(fd, buf, n)`. על ה-Canvas מוצגים מרחב המשתמש (מחסנית, ספרייה), אוגרי המעבד, ומרחב הקרנל (טבלת מזהי Syscalls, דרייבר דיסק). השחקן גורר ומחבר בצינורות חיים את הזרימה המדויקת של 11 השלבים ומפעיל את הזרם לראות את הנתונים עוברים מהדיסק לבאפר!
  * **שלב 3 (Monolithic vs Microkernel Crash Defense)**: דרייברים מותקפים בבאגים בזמן אמת; השחקן בונה חומות הפרדה ב-User Space (ארכיטקטורת מיקרו-קרנל עם צינורות IPC) כדי לבודד דרייבר קורס ולהפעילו מחדש (`Restart Driver Server`) בלי שהמערכת תגיע ל-Kernel Panic!

#### משחק 2 (סיום פרק 2): `Game 02 — Overcooked CPU Kitchen (Threads, Gantt & Semaphore Commander)`
* **זירת המשחק ב-Canvas (`#ffffff`)**:
  * **שלב 1 (Interactive Live Gantt Chef)**: תהליכים ו**תהליכונים** נכנסים למטבח ה-`Ready Queue` עם אורך `Burst` ומד סבלנות מתרוקן. השחקן גורר אותם בזמן אמת לתוך ליבת המעבד: במודם `SRTF` הוא חייב להפקיע (Preempt) תהליכון ארוך ברגע שנכנס תהליכון קצר יותר; במודם `Round Robin` הוא חייב להחליף תהליכון ברגע ששעון הקוונטום מצלצל — תוך צפייה בגרף ה-Gantt נבנה חי מתחתיו!
  * **שלב 2 (Bounded Buffer Traffic Controller)**: שני תהליכונים (Producer ו-Consumer) נוסעים על מסילות לעבר חוצץ משותף בן $N=4$ תאים. השחקן מפעיל במגע את שערי הסמפורים (`empty`, `full`, `mutex`) בסדר הנכון (`down(&empty)` לפני `down(&mutex)`!). אם השחקן פותח את `mutex` לשניהם יחד — מתרחשת התנגשות ניצוצות (`Race Condition`!); אם הוא נועל `mutex` כשהחוצץ מלא לפני `empty` — שני התהליכונים נתקעים ב-Deadlock!
  * **שלב 3 (Dining Philosophers & ULT/KLT Rescue)**: 5 פילוסופים יושבים סביב שולחן עגול ב-Canvas ומושיטים ידיים למזלגות; השחקן מנהל את מערך המצבים (`THINKING`, `HUNGRY`, `EATING`) כך שאף פילוסוף לא יגווע מרעב (`Starvation`) ואף מעגל נעילה לא ייווצר!

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `canvas_games_ch01_ch02.module.js` (`window.OpenU.CanvasGames12`)
2. `play_ch01_ch02_games.html` (דמו ארקייד מלא ב-60FPS).
```

---

## פרומפט 07 — 2 משחקי סיום פרק אמיתיים ב-60FPS Canvas 2D: פרקים 3 ו-4 (`CanvasGames Ch 3–4`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. המשימה שלך (Agent 07 — 60FPS Canvas Game Engineer, Chapters 3 & 4 — שיפורים #33 עד #37)
עליך לבנות **2 משחקי וידאו לימודיים שלמים ב-HTML5 Canvas 2D ב-60FPS (`requestAnimationFrame`)** עבור פרק 3 (ניהול זיכרון) ופרק 4 (מערכות קבצים) — **ללא שום שאלות אמריקאיות!**

### 2. מפרט הנדסי מלא ל-2 המשחקים (`canvas_games_ch03_ch04.module.js`)
#### משחק 3 (סיום פרק 3): `Game 03 — MMU Address Factory & WSClock Tower Defense`
* **שלב 1 (The MMU & TLB Conveyor Factory)**: כתובות וירטואליות זורמות כקפסולות על מסוע אל ה-MMU. השחקן מפעיל מפצל ביטים (`Page Number p | Offset d`), בודק אם הדף נמצא במטמון ה-`TLB` המהיר (ירוק), ואם יש `TLB Miss` מנתב את הקפסולה דרך טבלת הדפים הדו-רמתית (`PT1 → PT2`) אל מסגרת ה-RAM הפיזית או מטפל ב-`Copy-On-Write` כשמגיע ניסיון כתיבה לדף משותף!
* **שלב 2 (The 8-Bit Aging Shift Machine)**: 4 מסגרות RAM צוברות גישות בכל תקתוק שעון. השחקן לוחץ על מנוף ה-`Shift Right (>> 1)` ומזריק את ביט ה-`R` הנוכחי אל ה-MSB השמאלי של כל אוגר 8-ביט, ומפנה את הדף בעל הערך הבינארי הקטן ביותר!
* **שלב 3 (WSClock Wheel Defense)**: במרכז ה-Canvas מסתובב גלגל ה-**WSClock** עם 8 מסגרות RAM, שעון וירטואלי רץ $T$, וסף $\tau = 400$. גלי בקשות דפים חדשים מגיעים ומאיימים לגרום ל-**Thrashing**! השחקן מסובב את מחוג השעון במגע: אם $R=1$ הוא מאפס אותו ל-$0$ וממשיך; אם $R=0$ והגיל $> \tau$ אבל $M=1$ (דף מלוכלך) הוא לוחץ "Schedule Disk Write" וממשיך; ואם $R=0$, גיל $> \tau$ ו-$M=0$ הוא משגר את הדף החוצה ומכניס את הדף החדש!

#### משחק 4 (סיום פרק 4): `Game 04 — Inode Dungeon & File-System Plumber`
* **שלב 1 (The `/usr/ast/mbox` Block Explorer)**: מפת דיסק חיה ב-Canvas המחולקת ל-Superblock, מפת סיביות, מערך Inodes ובלוקי נתונים. השחקן מוביל את ראש הקריאה מ-`i-node #1 (/)` → לבלוק הספרייה שלה → ל-`i-node #6 (usr)` → לבלוק `/usr` → ל-`i-node #26 (ast)` → ל-`i-node #60 (mbox)` ומחבר את עץ המצביעים (`Direct`, `Single Indirect`, `Double Indirect`) כדי לקרוא בתים בהיסטים גדולים!
* **שלב 2 (FDT → SFT → Inode Pipe Welder)**: תהליכים מבצעים `open()`, `fork()`, `dup2(fd1, fd2)` ויצירת `Hard Link` מול `Symbolic Link`. השחקן מרתך במגע את הצינורות בין טבלת התהליך (`FDT`), טבלת הקבצים הפתוחים של הקרנל (`SFT` עם ה-`File Offset` המשותף!) וטבלת ה-`Inode`, ורואה בזמן אמת איך קריאה בתהליך האב מזיזה את ה-Offset של הבן!
* **שלב 3 (`fsck` Disaster Recovery Bot)**: הפסקת חשמל פגעה בדיסק! השחקן מטיס רחפן `fsck` שמשווה בין מונה הבלוקים שבשימוש לבין רשימת הבלוקים הפנויים ומתקן בלוקים חסרים (Orphan Blocks), בלוקים משוכפלים בשני קבצים, ומוני `Link Count` שגויים ב-Inodes!

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `canvas_games_ch03_ch04.module.js` (`window.OpenU.CanvasGames34`)
2. `play_ch03_ch04_games.html`.
```

---

## פרומפט 08 — 2 משחקי סיום פרק אמיתיים ב-60FPS Canvas 2D: פרקים 5 ו-6 (`CanvasGames Ch 5–6`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. המשימה שלך (Agent 08 — 60FPS Canvas Game Engineer, Chapters 5 & 6 — שיפורים #38 עד #42)
בנה **2 משחקי וידאו לימודיים שלמים ב-HTML5 Canvas 2D ב-60FPS (`requestAnimationFrame`)** עבור פרק 5 (קלט/פלט ודיסקים) ופרק 6 (קיפאון Deadlock) — **ללא שום שאלות אמריקאיות!**

### 2. מפרט הנדסי מלא ל-2 המשחקים (`canvas_games_ch05_ch06.module.js`)
#### משחק 5 (סיום פרק 5): `Game 05 — Disk Arm Elevator Pilot, DMA & RAID-5 XOR Shield`
* **שלב 1 (Magnetic Disk Arm Pilot)**: פלטת דיסק מגנטי מסתובבת ב-Canvas עם צילינדרים `0..199` ובקשות I/O שנדלקות כאורות ניאון עם טיימרים. השחקן מטיס את זרוע הדיסק במגע לפי חוקי `SSF (Shortest Seek First)` ולפי חוקי המעלית (`SCAN / LOOK / C-SCAN` עם ביט כיוון `UP/DOWN`), ורואה בזמן אמת את גרף תנועת הראש המצטברת (`Total Cylinders Crossed`).
* **שלב 2 (RAID-5 XOR Laser Reconstruction)**: מערך של 4 דיסקים ב-RAID 5 עובד תחת עומס ופתאום דיסק 2 מתפוצץ! השחקן מפעיל קרן לייזר לוגית של `XOR (⊕)` בין פסי הביטים בכוננים 0, 1 ו-3 (כולל בלוקי ה-Parity המבוזרים) כדי לשחזר בזמן אמת את הבתים החסרים בלי לאבד אף בקשת לקוח!
* **שלב 3 (DMA Controller & SSD FTL GC Manager)**: השחקן מקנפג את אוגרי בקר ה-DMA (כתובת פיזית, מונה בתים, נעילת דף `Pinning` ב-RAM כדי שה-Pager לא יפנה אותו באמצע העברה!), ומנהל איסוף אשפה (`Garbage Collection` + `TRIM`) בבלוקים של SSD Flash!

#### משחק 6 (סיום פרק 6): `Game 06 — Dijkstra's Banker Vault Tycoon & RAG Knot-Cutter`
* **שלב 1 (Live RAG Knot-Cutter)**: על ה-Canvas מרחפים צמתי תהליכים (עיגולים) ומשאבים (ריבועים עם 1–3 נקודות מופעים) המחוברים בחבלי הקצאה ובקשה אלסטיים. השחקן מפעיל את אלגוריתם הצמצום הגרפי — משחרר תהליכים שיכולים לסיים, מזהה מתי מעגל גורם ל-Deadlock אמיתי ומתי לא (בזכות מופע שני של משאב!), ומתקן סדר נעילת משאבים כך שיהיה עולה מונוטונית ($R_1 \to R_2 \to R_3$).
* **שלב 2 (The Banker's Crystal Vault)**: השחקן הוא הבנקאי בכספת הקרנל מול 5 לקוחות ($P_0 \dots P_4$) ו-3 סוגי גבישים ($A, B, C$). לקוח מבקש הלוואת גבישים חדשה: השחקן גורר את הגבישים ללוח הסימולציה, ובודק במגע האם ניתן למצוא סדר פירעון מלא (`Safe Sequence`) שבו לכל לקוח מתקיים $Need_i \le Work$ והוא מחזיר את ה-$Allocation_i$ שלו לכספת! אם הבקשה משאירה את הכספת במצב `Unsafe` — השחקן מושך בידית "השהה בקשה (Hold)" ומציל את הבנק מקיפאון!

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `canvas_games_ch05_ch06.module.js` (`window.OpenU.CanvasGames56`)
2. `play_ch05_ch06_games.html`.
```

---

## פרומפט 09 — 2 משחקי סיום פרק אמיתיים ב-60FPS Canvas 2D: פרקים 7 ו-8 (`CanvasGames Ch 7–8`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. המשימה שלך (Agent 09 — 60FPS Canvas Game Engineer, Chapters 7 & 8 — שיפורים #43 עד #47)
בנה **2 משחקי וידאו לימודיים שלמים ב-HTML5 Canvas 2D ב-60FPS (`requestAnimationFrame`)** עבור פרק 7 (וירטואליזציה וענן) ופרק 8 (מערכות מרובות מעבדים) — **ללא שום שאלות אמריקאיות!**

### 2. מפרט הנדסי מלא ל-2 המשחקים (`canvas_games_ch07_ch08.module.js`)
#### משחק 7 (סיום פרק 7): `Game 07 — Cloud Hypervisor Commander, Balloon Pilot & Live Migrator`
* **שלב 1 (Popek-Goldberg & VT-x Trap Interceptor)**: מכונה וירטואלית אורחת רצה ב-Ring 1 / `VMX Non-Root` ומשגרת זרם הוראות ב-Canvas. השחקן מפעיל רשת **Binary Translation** כדי ללכוד פקודות רגישות שאינן מיוחסות ב-x86 הקלאסית (`POPF`), ומנתב `VM Exits` ב-VT-x דרך ה-`VMCS`!
* **שלב 2 (Balloon Driver & KSM Memory Rescuer)**: שרת פיזי מארח 3 מכונות וירטואליות וה-RAM שלו מתמלא ל-98%! השחקן מסובב משאבה פיזית ב-Canvas שמנפחת את ה-**Balloon Driver** בתוך VM 1 ו-VM 2 (כך שמערכת ההפעלה האורחת עצמה מפנה דפים ישנים שלה לדיסק ומשחררת מסגרות `HPA` ל-Hypervisor!), ומפעיל קרן איחוד דפים זהים (**KSM + Copy-On-Write**)!
* **שלב 3 (Zero-Downtime Pre-Copy Live Migration)**: שרת 1 עומד לעבור תחזוקה; השחקן מעביר VM חי לשרת 2 בסבבי `Pre-Copy` איטרטיביים על גבי ה-Canvas תוך מעקב אחרי הדפים שמתלכלכים מחדש (`Dirty Bitmap`), ובוחר את רגע ה-`Stop-and-Copy` המדויק כשה-Dirty Set קטן מספיק כדי שהשבתת ה-VM תהיה מתחת ל-50ms!

#### משחק 8 (סיום פרק 8): `Game 08 — 4-Core MESI Cache Reactor & Gang Scheduler`
* **שלב 1 (MESI Bus Storm & False Sharing Cooler)**: על ה-Canvas מוצגות 4 ליבות CPU עם שורות מטמון של 64 בתים (הצבועות לפי מצבי **MESI**: `Modified`, `Exclusive`, `Shared`, `Invalid`) המחוברות לאפיק זיכרון. כששני **תהליכונים** בליבות 0 ו-1 כותבים למשתנים שונים באותה שורת מטמון (`False Sharing`) או מריצים לולאת `TSL` רציפה, שורת המטמון קופצת ביניהן (`Cache Ping-Pong`) והאפיק מתלהט ל-100%! השחקן מזריק `64-Byte Padding` להפרדת המשתנים ומחליף את המנעול ל-`Test-and-Test-and-Set` או לתור פרטי של **MCS Lock** — והטמפרטורה צונחת לירוק!
* **שלב 2 (Synchronized Gang Scheduling Matrix)**: לוח תזמון של 4 ליבות × 6 חריצי זמן ב-Canvas. קבוצות של **תהליכונים** מתקשרים (Gangs) שולחות חבילות הודעות זו לזו; אם תהליכון A רץ כשחברו לחבורה B אינו רץ על ליבה מקבילה — חבילת ההודעה נחסמת והליבה מתבזבזת! השחקן גורר ומשבץ כל חבורה יחד באותו חריץ זמן על ליבות מקבילות תוך שמירה על **Cache Affinity**!

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `canvas_games_ch07_ch08.module.js` (`window.OpenU.CanvasGames78`)
2. `play_ch07_ch08_games.html`.
```

---

## פרומפט 10 — 2 משחקי סיום פרק אמיתיים ב-60FPS Canvas 2D: פרקים 9 ו-10 (`CanvasGames Ch 9–10`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. המשימה שלך (Agent 10 — 60FPS Canvas Game Engineer, Chapters 9 & 10 — שיפורים #48 עד #52)
בנה **2 משחקי וידאו לימודיים שלמים ב-HTML5 Canvas 2D ב-60FPS (`requestAnimationFrame`)** עבור פרק 9 (מנגנוני הגנה) ופרק 10 (לינוקס, `xv6` ו-Docker) — **ללא שום שאלות אמריקאיות!**

### 2. מפרט הנדסי מלא ל-2 המשחקים (`canvas_games_ch09_ch10.module.js`)
#### משחק 9 (סיום פרק 9): `Game 09 — Cyber Protection Matrix, SETUID Gate & Capability Lab`
* **שלב 1 (Protection Domain Switcher & SETUID Gate)**: מפת מבצר ב-Canvas עם 3 תחומי הגנה (`Domain 1: User`, `Domain 2: passwd utility`, `Domain 3: Kernel/Admin`) ואובייקטים מוגנים (`/etc/shadow`, `Printer`, `Project_File`). השחקן מגדיר את מטריצת ההגנה וזכויות ה-`enter` + ביט ה-`SETUID`, כך שתהליך משתמש יוכל לעדכן את סיסמתו דרך שער `passwd` המבוקר, אך ניסיון של תהליך תוקף לעבור ישירות ל-`Domain 3` או לנצל **Confused Deputy** ייחסם על ידי העברת `Capability` מינימלית (`POLA`)!
* **שלב 2 (Cryptographic Capability Forgery Scanner)**: לקוחות במערכת מבוזרת מציגים אסימוני יכולת (`Server | Object | Rights | Check = Hash(Rights ⊕ Secret)`). השחקן מפעיל מכונת אימות קריפטוגרפית ב-Canvas, תופס אסימונים שבהם הלקוח הדליק בזדון את ביט ה-`Write` בלי לשנות את ה-`Check` החתום, ומבצע ביטול הרשאות (`Revocation`) מיידי על ידי החלפת המפתח הסודי בשרת!

#### משחק 10 (סיום פרק 10): `Game 10 — xv6 Kernel Circuit Board & Docker OverlayFS Shipyard`
* **שלב 1 (The 6-File `xv6` Syscall Circuit Board)**: לוח מעגל אלקטרוני אינטראקטיבי ב-Canvas המציג את 6 קובצי הקרנל של `xv6` (`user.h`, `usys.S`, `syscall.h`, `syscall.c`, `sysproc.c`, `proc.c`). השחקן גורר שבבי קוד ומחבר חוטים מוארים בין ההצהרה ב-User Space, מקרו ה-`SYSCALL` שטוען ל-`%eax` ויורה `int $64`, טבלת המצביעים `syscalls[]`, שליפת ארגומנטים ב-`argint()`, ונעילת `acquire(&ptable.lock)` לפני סריקת `ptable.proc` — ואז לוחץ על כפתור ההפעלה של טרמינל ה-`xv6` ורואה את פקודת `ps` רצה בחי!
* **שלב 2 (PID & Mount Namespaces Bubble Builder + Docker Shipyard)**: השחקן בונה בועות קונטיינרים ב-Canvas, ממפה לכל תהליך את ה-`Host PID` מול ה-`Container Virtual PID` שלו, מתקן את שחרור המנעול ב-`mount_nsleave()` כדי למנוע Deadlock ב-`umountlist()`, ובונה מכולת Docker על ידי הרכבת שכבות `lowerdir` (Read-Only) + `upperdir` (Read-Write עם אנימציית `Copy-Up` בזמן עריכת קובץ!) + הגדרת שסתום `cgroups` ל-10% CPU!

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `canvas_games_ch09_ch10.module.js` (`window.OpenU.CanvasGames910`)
2. `play_ch09_ch10_games.html`.
```

---

## פרומפט 11 — יכולות מפתיעות (ספר 3 פרקים 1–2): הפקת 12 אנימציות וידאו/GIF מתמטיות (Manim-Style) ב-Python \+ 3 מעבדות תלת-ממד ב-Three.js (`Agent 11`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. קובץ המקור ב-Google Drive שעליך לקרוא וליישם במלואו
* `03_ספר_היכולות_המפתיעות_ויצירה_פרוצדורלית_בקוד.md` (File ID: `16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM` בתיקיית ידע כללי `16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`) — קרא לעומק את **פרק 1 (הפקת סרטוני וידאו ואנימציות מתמטיות באמצעות קוד ב-Python)** ואת **פרק 2 (עולמות תלת-ממד ב-Three.js ושיידרים בקובץ יחיד)**.

### 2. המשימה המקיפה שלך (שיפורים #53 עד #57 מתוך 70)
עליך להביא לאפליקציה את ה"קסם הפרוצדורלי" מספר 3 בשני מישורים מרהיבים:

#### חלק א': הפקת 10 אנימציות Frame-by-Frame אמיתיות ב-Python (`NumPy` + `Matplotlib` + `Pillow` + `OpenCV`)
כתוב והרץ סקריפט Python בסביבת ה-VM שמייצר פריים-אחר-פריים (עם פונקציות החלקה Smoothstep / Cubic Bezier, על רקע `#ffffff` נקי ובפלטת הצבעים של הקורס) **10 קליפים מונפשים (Animated GIF / WebP אופטימליים)** ומטמיע אותם כ-Base64:
1. `anim_convoy_effect`: אפקט השיירה ב-FCFS לעומת Round Robin.
2. `anim_amdahl_curve`: משטח ההאצה של חוק אמדאהל כפונקציה של אחוז המקביליות $P$ ומספר הליבות $N$.
3. `anim_belady_anomaly`: הדגמה חיה איך ב-FIFO מעבר מ-3 מסגרות ל-4 מסגרות מגדיל את ה-Page Faults מ-9 ל-10!
4. `anim_wsclock_rotation`: תנועת מחוג ה-WSClock סביב מעגל המסגרות.
5. `anim_inode_tree_growth`: איך קובץ גדל מ-Direct Blocks אל Single, Double ו-Triple Indirect.
6. `anim_disk_arm_trajectories`: השוואה סימולטנית של מסלול זרוע הדיסק ב-SSTF מול SCAN מול C-SCAN.
7. `anim_banker_safe_region`: מסלול שני תהליכים במישור המשאבים $(R_1, R_2)$ והתחמקות מאזור ה-Deadlock הבלתי-בטוח.
8. `anim_ept_2d_walk`: הטיול הדו-ממדי $m \times n$ בטבלת הדפים המקוננת (EPT) בווירטואליזציה.
9. `anim_mesi_bus_pingpong`: תופעת ה-False Sharing ב-Cache Line של 64 בתים בין שתי ליבות.
10. `anim_overlayfs_copy_up`: איך קונטיינר Docker מבצע Copy-Up משכבת `lowerdir` לשכבת `upperdir`.

#### חלק ב': 3 מעבדות תלת-ממד אינטראקטיביות ב-WebGL / Three.js (`os_3d_kernel_visualizer.module.js`)
בנה מודול תלת-ממדי אינטראקטיבי (עם סיבוב וזום במגע אצבע על רקע `#ffffff`) המציג:
1. **מגדל תרגום הכתובות התלת-ממדי (`3D Virtual Memory & EPT Cube`)**: קוביות תלת-ממדיות הממחישות בזמן אמת את המעבר ממרחב וירטואלי של אורח (`GVA`) למרחב פיזי של אורח (`GPA`) ולמסגרות המארח (`HPA`).
2. **צילינדרי הדיסק המגנטי ב-3D (`3D Platter & Seek Arm Cylinder`)**: מגדל פלטות דיסק מסתובבות ב-3D עם זרוע קוראת שזזה בין הצילינדרים והסקטורים.
3. **טופולוגיית CC-NUMA & Multicore Crossbar ב-3D**: צמתים, ליבות, מטמונים מקומיים וזיכרון מרוחק עם חבילות נתונים זוהרות שנעות ביניהם.

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `manim_animations_and_3d_labs.module.js` (`window.OpenU.Procedural3DAndAnims`)
2. `manim_10_animations_base64.bundle.json`
3. `manim_3d_showcase.html`.
```

---

## פרומפט 12 — יכולות מפתיעות (ספר 3 פרקים 3 ו-7): סינתיסייזר FM/Additive \+ האנשה קולית לאלגוריתמים (Sonification) \+ אוסצילוסקופ FFT חי (`Agent 12`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא וליישם
* `03_ספר_היכולות_המפתיעות_ויצירה_פרוצדורלית_בקוד.md` (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM`) — קרא לעומק את **פרק 3 (סינתזת קול פרוצדורלית והאנשה קולית לאלגוריתמים — Algorithm Sonification)** ואת **פרק 7 (מנוע אודיו וסינתזת אותות FM/Additive + אוסצילוסקופ FFT ב-60FPS)**.
* המודול הקודם לשדרוג: `adaptive_music_and_sfx.module.js` (`13fvEvr1Bh0FPmEoI2YpKbJ6tGfvgx5il`).

### 2. המשימה המקיפה שלך (שיפורים #58 עד #61 מתוך 70)
עליך לשדרג את מנוע הסאונד של האפליקציה ל**אולפן Web Audio API & DSP ברמה עילית**:
1. **סינתזת FM & Additive רב-שכבתית ל-5 פסי קול עקביים (`Study Lo-Fi`, `Spiral Flow`, `Canvas Game Action`, `Boss Climax`, `Victory Fanfare`)**: עם מסנני `BiquadFilterNode` דינמיים (`lowpass`/`bandpass`), מעטפת ADSR רכה ואפקט Stereo Delay עדין כך שהמוזיקה תהיה עשירה, חמה ונעימה לאוזן במשך שעות למידה.
2. **Algorithm Sonification — לשמוע את מערכת ההפעלה עובדת!**:
   * בנה מתודת `sonifyAlgorithmStep(algoType, value, meta)` שמאפשרת לסטודנט **לשמוע** בזמן אמת את האלגוריתמים בסימולציות ובמשחקים:
     * **תזמון זרוע דיסק (SSTF מול SCAN)**: תדר הצליל ($220\text{Hz} \dots 880\text{Hz}$) נקבע לפי מספר הצילינדר הנוכחי — ב-SCAN שומעים עלייה וירידה חלקה ומלודית כמו מעלית, בעוד ב-FCFS שומעים קפיצות תדר פראיות!
     * **החלפת דפים ו-Thrashing**: `TLB Hit` משמיע נקישת קריסטל גבוהה ומהירה, בעוד `Page Fault` משמיע תדר בס כבד של גישה לדיסק.
     * **תזמון CPU וקוהרנטיות מטמון MESI**: צליל ייחודי לכל ליבה ולמעברי מצב `M/E/S/I`.
3. **אוסצילוסקופ וספקטרום תדרים חי (`Live FFT Spectrum & Waveform Visualizer`)**: ווידג'ט קומפקטי על רקע `#ffffff` המצייר בזמן אמת ב-60FPS (`AnalyserNode.getByteFrequencyData` ו-`getByteTimeDomainData`) את גל הקול והתדרים של המוזיקה והאלגוריתמים!
4. **אינטגרציה מלאה עם Capacitor Haptics + Vibration API**.

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `dsp_sonification_and_music.module.js` (`window.OpenU.AudioHaptics`)
2. `dsp_audio_lab.html`.
```

---

## פרומפט 13 — יכולות מפתיעות (ספר 3 פרקים 4 ו-8): מפרש AST ואמולטור חי של C / POSIX / `xv6` ו-Linux Shell בדפדפן (`Agent 13`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא וליישם
* `03_ספר_היכולות_המפתיעות_ויצירה_פרוצדורלית_בקוד.md` (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM`) — קרא לעומק את **פרק 4 (מעבדות וירטואליות בדפדפן — מהדרים, מפרשים AST ומעבדת תהליכונים וזיכרון לקורס 20594)** ואת **פרק 8 (מפרש AST חי בדפדפן)**.
* המודול הקודם לשדרוג: `social_duels_and_code_lab.module.js` (`1ybO3RsJa7wIQX_eE_cXD91fm3uj9nemQ`).

### 2. המשימה המקיפה שלך (שיפורים #62 עד #65 מתוך 70)
במקום סימולציית טקסט קבועה מראש, עליך לבנות **מפרש AST ואמולטור קרנל אמיתי ב-JavaScript (`live_posix_xv6_ast_emulator.module.js`)** שמסוגל להריץ צעד-אחר-צעד (Step-by-Step) תוכניות C/POSIX ופקודות `xv6`/Linux במובייל (עם עורך **Tap-to-Code** של אסימוני קוד למגע אגודל, ללא צורך בהקלדה במקלדת!):
1. **מנוע הרצת תהליכים אמיתי (`VirtualKernelState`)**:
   * מתרגם ומריץ שורה-אחר-שורה פקודות: `pid = fork()`, `wait(&status)`, `waitpid(pid, &status, 0)`, `exit(code)`, `execve(prog)`, `pipe(fd)`, `dup2(oldfd, newfd)`, `close(fd)`, `open(path, flags)`, `read(fd, buf, n)`, `write(fd, buf, n)`, `printf(...)`, `sem_wait(&s)`, `sem_post(&s)`.
   * כשמתבצע `fork()`, האמולטור **באמת משכפל את אובייקט התהליך** (עם ה-`PC`, המשתנים המקומיים וטבלת ה-`FDT` שלו!), מקצה `PID` חדש, ומאפשר לסטודנט לבחור באיזה סדר המתזמן יריץ את האב מול הבן (כדי לראות בעיניים איך סדר תזמון שונה מייצר פלט שונה או Race Condition!).
2. **תצוגה גרפית חיה ב-3 פאנלים על רקע `#ffffff`**:
   * **פאנל 1 — עץ התהליכים החי (`Process Tree & PCB Inspector`)**: מציג כל תהליך (`RUNNING`, `READY`, `BLOCKED`, `ZOMBIE`) ואת ערכי המשתנים שלו.
   * **פאנל 2 — מפת המצביעים של הקבצים והצינורות (`FDT → SFT → Inode / Pipe Buffer`)**: מצייר קווים חיים ממצביעי `fd[0..3]` של כל תהליך אל רשומות ה-`SFT` ואל באפר ה-`Pipe` או ה-`Inode`!
   * **פאנל 3 — פלט הטרמינל ויומן אירועי הקרנל (`stdout` & `Kernel Trace Log`)**.
3. **20 תרחישי קוד מובנים מתוך מבחנים וממ"נים בקורס 20594** + זירת הדו-קרב 1v1 והליגות השבועיות!

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `live_posix_xv6_ast_emulator.module.js` (`window.OpenU.CodeEmulatorAndDuels`)
2. `posix_xv6_emulator_demo.html`.
```

---

## פרומפט 14 — ארכיטקטורת Multi-Course אוניברסלית (חיבור 6 קורסים נוספים מתיקיית `mega`) \+ התאמה מושלמת לכל מכשירי המובייל (`Agent 14`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא תחילה
* תיקיית `03_Modular_File_System_And_Multi_Course_Architecture` (`1KwsUCzRG86KAOu3690o8CCSb4SclgIjv`) ותיקיית `06_Starter_Code_Schemas_And_HTML_To_Quest_Parser` (`1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL`).
* אתרי הסיכום של הקורסים הנוספים בתיקיית `mega` (`11TaA1L90p5Costdq1iybDxpL-5IsVbYa`):
  * אלגברה לינארית 1 (`20109`): `index.html` (`1iXLI4wfQRc6Be6WcWgJVIa7OANgJ7MVP`).
  * מבוא לבינה מלאכותית (`20551`): `index.html` (`16ZCHwiQH0TwVlhc5YhiS6NIiGgkyDd16`).
  * תכנות מונחה עצמים (`20906`): `index.html` (`1MTaEJG818oaqVapZwqn7eiQ7DNslNqfE`).

### 2. המשימה המקיפה שלך (שיפורים #66 עד #68 מתוך 70)
מערכות הפעלה (`20594`) הוא אב-הטיפוס המלא הראשון, אך האפליקציה חייבת להיות **פלטפורמה רב-קורסית אוניברסלית** שמותאמת ב-100% לכל מכשירי המובייל והטאבלטים!
עליך לבנות:
1. **בורר קורסים אוניברסלי (`MultiCourseHub` + `courses_catalog_v4.bundle.json`)**:
   * קורס ראשי מלא (10 פרקים, 61 תתי-פרקים, 10 משחקי Canvas): **מערכות הפעלה (`20594_os`)** בפלטת Sky & Indigo.
   * 6 קורסים נוספים מוגדרים במלואם בקטלוג עם פלטת הצבעים הרשמית שלהם, רשימת הפרקים האמיתית שלהם ויחידת פיילוט ספירלית ראשונה פעילה לכל אחד מהם:
     1. **אלגברה לינארית 1 (`20109`)** — פלטת Rose & Matrix.
     2. **חשבון אינפיניטסימלי 1 (`20474`)** — פלטת Emerald & Teal.
     3. **מבוא לבינה מלאכותית (`20551`)** — פלטת Violet & Amber.
     4. **תכנות מונחה עצמים ב-Smalltalk/Squeak (`20906`)** — פלטת Squeak Purple & Fuchsia.
     5. **שפות תכנות (`20905`)** — פלטת Indigo & Cyan.
     6. **מבוא לאבטחת המרחב המקוון (`20940`)** — פלטת Cyber Neon Cyan.
2. **סקריפט המרה אוטומטי (`universal_course_to_spiral_etl.py`)**: סקריפט Python שלוקח כל קובץ `chapter_X.html` של כל קורס באוניברסיטה הפתוחה ומייצר ממנו אוטומטית את שלד כרטיסי הביס הספירליים, חישובי זמני הקריאה והשאלות המדורגות!
3. **מערכת Responsive Mobile Viewport & Device-Adaptation Engine**:
   * התאמה אוטומטית חכמה לכל יחסי המסך: מסכים צרים (`320px–375px` iPhone SE/Mini), מסכי סמארטפון רגילים (`390px–430px` Galaxy S24 / iPhone 15 Pro Max), מסכים מתקפלים (`Foldables`), וטאבלטים (`iPad / Galaxy Tab`), כולל מניעת חפיפת מקלדת, Safe-Area Insets, וגודל כפתורים ארגונומי לאגודל.

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`)**:
1. `multi_course_hub_and_responsive_shell.module.js` (`window.OpenU.MultiCourseHub`)
2. `courses_catalog_v4.bundle.json`
3. `universal_course_to_spiral_etl.py` + `multi_course_demo.html`.
```

---

## פרומפט 15 — אינטגרטור העל של גל 4, בדיקה ויזואלית אוטומטית ב-Chromium על 5 מכשירי מובייל, ובניית אפליקציית הייצור הסופית (`Agent 15`)

```
🛑 עצירה ואתחול מצב מחדש — משימה חדשה לחלוטין (CONTEXT RESET):
התעלם לחלוטין מכל משימה, קוד או הקשר קודם בשיחה זו. זוהי משימה חדשה, עצמאית, ארוכה ומקיפה מאפס בפרויקט OpenU Quest. אין הגבלת זמן או טוקנים.

### 1. קובצי המקור ב-Google Drive שעליך לקרוא ולמזג
* כל הקבצים בתיקיית גל 3: `08_Wave1_And_Wave2_Agent_Outputs` (`15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
* כל הקבצים בתיקיית גל 4: `09_Wave4_Ultimate_70_Upgrades_Outputs` (`1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
* סקריפט האיחוד הקודם לשדרוג: `master_fusion_production_builder.py` (`15O2qPOOJ2EHXS9AqvBIfC0ixv0tw-5e9`).

### 2. המשימה המקיפה שלך (שיפורים #69 ו-#70 מתוך 70 — Chief Integrator & Visual QA Director)
עליך לבנות את **צינור האיחוד, ההרכבה והבדיקה הוויזואלית האוטומטית של גל 4 (`wave4_ultimate_fusion_builder.py`)** ולהפיק את קובץ האפליקציה המאוחד והסופי: **`OpenU_Quest_v4_Ultimate_Master_App.html`** + חבילת **`OpenU_Quest_v4_Ultimate_Production_Release.zip`**.

### 3. שרשרת שלבי העבודה שהסקריפט שלך חייב לבצע
1. **מיזוג רב-שכבתי חכם (Smart Multi-Wave Fusion)**:
   * קולט את דמויות הננו-בננה וה-`ai_widget.js` החתוכות (סוכן 01), את המנוע הספירלי (סוכן 02), את כרטיסי הביס והשאלות הספירליות של פרקים 1–10 (סוכנים 03–05, עם Fallback אוטומטי ל-`ch01_to_ch05_verified_master.bundle.json` ו-`ch06_to_ch10_verified_master.bundle.json`), את 10 משחקי ה-Canvas ב-60FPS (סוכנים 06–10), את 10 אנימציות ה-Manim ומעבדות ה-3D ב-Three.js (סוכן 11), את מנוע ה-DSP ו-Algorithm Sonification (סוכן 12), את מפרש ה-POSIX/xv6 החי (סוכן 13), ואת הקטלוג הרב-קורסי ומנוע ה-Responsive (סוכן 14), לצד מאגרי 116 השאלות האמריקאיות, 321 כרטיסיות ה-FSRS, 36 מועדי הבחינות ו-61 הסימולציות הלבנות (`#ffffff`).
2. **שער בקרת איכות של 70 נקודות + בדיקה ויזואלית ב-Chromium Headless (`Visual Self-Audit`)**:
   * הרצת Chromium Headless (דרך Selenium ב-VM) שפותח את האפליקציה ב-**5 רזולוציות מובייל אמיתיות** (`360x800`, `390x844`, `412x915`, `768x1024`, ובמצב לילה/יום), מצלם Screenshots של מסך הפתיחה, מפת המסע, כרטיס הביס הספירלי, הסימולציה הלבנה, ומשחקי ה-Canvas, ובודק תכנותית:
     * `document.documentElement.scrollWidth <= document.documentElement.clientWidth` (אפס גלישה אופקית!).
     * אפס שגיאות `console.error` או `pageerror` בזמן ריצה.
     * אפס מופעים של "חוטי ליבה" (100% **תהליכונים**).
     * כל סימולציות ה-SVG/Canvas על רקע `#ffffff`.

📤 **חובת העלאה ואימות ב-Google Drive (תיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm` ושלב 3 `1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S`)**:
1. `wave4_ultimate_fusion_builder.py`
2. `OpenU_Quest_v4_Ultimate_Production_Release.zip` (המכיל את `OpenU_Quest_v4_Ultimate_Master_App.html` + `www/` + דוח 70 הבדיקות `WAVE4_70_UPGRADES_QA_REPORT.json`).
```

