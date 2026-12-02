# 🎯 אוגדן הארכיטקט הראשי — גל 6 (Duolingo Visual, Touch & Global Skills Overhaul): 15 פרומפטים עצמאיים ומקבילים

מסמך זה נכתב על ידי הארכיטקט הראשי כדי לעשות **סדר מוחלט, חד וברור** בכל המערכת, לתקן מן השורש את הליקויים בעיצוב, בכפתורים, באנימציות, בדמויות ובמשחקי הטאץ', ולהזניק הן את היכולות הכלליות שלנו (ב-VM ובתיקיית [ידע כללי](https://drive.google.com/drive/folders/16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8)) והן את אפליקציית **מערכות הפעלה (`20594`)** לרמת דגל של [Duolingo](https://www.duolingo.com/).

כל 15 הסוכנים בגל זה שומרים את תוצריהם בתיקיית היעד החדשה והנקייה שהוקמה ב-Google Drive: [**11\_Wave6\_Duolingo\_Visual\_Overhaul\_And\_Global\_Skills\_Outputs**](https://drive.google.com/drive/folders/1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ) (`1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`).

## 🏛️ מה סודר ותוקן בארכיטקטורה של גל 6 (סוף לבלבול התפקידים והלשוניות\!)

* **סוכנים 01 עד 04 — 4 ציידי סקילים, פרויקטי GitHub, אבטחת מידע וכלי VM כלליים**: 4 סוכנים ייעודיים שסורקים את GitHub והרשת (כולל מאגרי סקילים כגון [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills), [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills), [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), [freshtechbro/claudedesignskills](https://github.com/freshtechbro/claudedesignskills), [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill), [open-spaced-repetition/ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs), [sanidhyy/duolingo-clone](https://github.com/sanidhyy/duolingo-clone), [catdad/canvas-confetti](https://github.com/catdad/canvas-confetti), [liabru/matter-js](https://github.com/liabru/matter-js), [pixijs/pixijs](https://github.com/pixijs/pixijs), [airbnb/lottie-web](https://github.com/airbnb/lottie-web), [dequelabs/axe-core](https://github.com/dequelabs/axe-core) ו-[owasp-dep-scan](https://github.com/owasp-dep-scan/dep-scan)), מבצעים להם **בדיקת אבטחה מחמירה (OWASP Top 10, אפס פרצות XSS/Supply-Chain)**, ושומרים אותם **גם כסקילים כלליים במערכת ובתיקיית `ידע כללי` וגם כערכות כלים מוכנות להרצה ב-VM**: (1) סוכן 01 לעיצוב ואנימציה, (2) סוכן 02 לחקר תוכן ופדגוגיה, (3) סוכן 03 לכתיבת קוד ומנועי משחקי טאץ', ו-(4) סוכן 04 ל-QA רב-שכבתי ובדיקות ויזואליות.  
* **סוכנים 05 עד 15 — פוקוס של 100% על קורס מערכות הפעלה (`20594`) במתכונת Duolingo אמיתית, פשוטה ומרהיבה**:  
  * **אפס לשוניות דמויות מתחרות ואפס ווידג'ט AI צף מבלבל**: במקום 4 לשוניות טקסט על כל כרטיס, בתוך כל עיגול עוברים מסלול כרטיסים לינארי, פשוט ובהיר שבו **הדמויות קופצות באנימציית קפיץ מכל הכיוונים (כמו בדואולינגו\!)**, כל אחת בתורה ועם הקול הייחודי שלה — **וללא שום סלנג מגוחך או מילים חיצוניות (בלי 'זורם זורם', בלי '24/7')**.  
  * **כפתורי תלת-ממד בוהקים ו-10 רקעי עולמות משתנים**: עיצוב מחדש של כל הכפתורים לכפתורי 3D טקטיליים בוהקים (סוכן 05), יצירת **10 רקעי עולמות מאוירים ומונפשים — רקע ייחודי לכל פרק במערכות הפעלה** בעזרת ננו-בננה ו-Parallax SVG/Canvas (סוכן 06), הרחבת הדמויות הקופצות והקולות (סוכן 07), הנפשת כל הגרפים והסימולציות על רקע `#ffffff` (סוכנים 08–09), ניקוי וסידור מסלול הכרטיסים והשאלות של פרקים 1–10 (סוכנים 10–11), בניית משחקי סיום פרק ב-**100% שליטת טאץ' לאצבע אחת בסמארטפון** (סוכנים 12–13), הנפשת 116 השאלות האמריקאיות ו-36 הבחינות (סוכן 14), ואיחוד המאסטר `v6.0` (סוכן 15).

## 📊 טבלת חלוקת 15 הסוכנים של גל 6 (אפס חפיפת קבצים — תיקיית יעד: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`)

| סוכן | תחום אחריות מדויק | קובצי הפלט הייחודיים בתיקיית גל 6 (`1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) |
| :---- | :---- | :---- |
| **סוכן 01** | **סקילים כלליים \#1 (עיצוב ואנימציה)**: חקר GitHub, אימות אבטחה, שמירת סקיל וכלי VM לעיצוב UI/UX, כפתורי 3D ואנימציות | `01_Global_UI_UX_And_Animation_Skills_Encyclopedia.md`, `vm_design_and_animation_toolkit.py`, `global_design_ui_animation_skill_pack.module.js`, `design_and_animation_toolkit_showcase.html` |
| **סוכן 02** | **סקילים כלליים \#2 (חקר תוכן ופדגוגיה)**: חקר GitHub, אימות אבטחה, שמירת סקיל וכלי VM לחילוץ תוכן, FSRS ושאלות הבהרה | `02_Global_Content_Research_And_Pedagogy_Skills_Encyclopedia.md`, `vm_content_pedagogy_extractor_toolkit.py`, `global_pedagogy_and_fsrs_skill_pack.module.js`, `pedagogy_and_fsrs_toolkit_showcase.html` |
| **סוכן 03** | **סקילים כלליים \#3 (קוד ומנועי טאץ')**: חקר GitHub, אימות אבטחה, שמירת סקיל וכלי VM לקוד מובייל, משחקי טאץ' וסימולציות | `03_Global_Code_And_Touch_Game_Engines_Encyclopedia.md`, `vm_clean_code_and_touch_engine_toolkit.py`, `global_touch_code_engine_skill_pack.module.js`, `touch_engine_toolkit_showcase.html` |
| **סוכן 04** | **סקילים כלליים \#4 (QA ואבטחה)**: חקר GitHub, אימות אבטחה, שמירת סקיל וכלי VM ל-700 בדיקות, OpenCV Visual QA ו-OWASP | `04_Global_QA_Visual_Regression_And_Security_Encyclopedia.md`, `vm_700_qa_and_security_auditor_toolkit.py`, `global_qa_security_auditor_skill_pack.module.js`, `qa_700_security_auditor_dashboard.html` |
| **סוכן 05** | **עיצוב Duolingo בוהק וכפתורי 3D**: עיצוב מחדש של הכפתורים, הכרטיסים, אנימציית המסך הראשי וזרימת העיגול הפשוטה | `bright_duolingo_ui_and_tactile_buttons_v6.module.js`, `bright_duolingo_ui_showcase_v6.html` |
| **סוכן 06** | **10 רקעי עולמות משתנים ל-10 הפרקים**: הפקת רקעים מאוירים בננו-בננה \+ שכבות Parallax SVG/Canvas מונפשות לכל פרק ב-20594 | `chapter_world_backgrounds_and_parallax_v6.module.js`, `chapter_world_backgrounds_assets_v6.bundle.json`, `world_backgrounds_gallery_v6.html` |
| **סוכן 07** | **דמויות קופצות וקולות ייחודיים**: 30+ פוזות ננו-בננה חתוכות ב-RGBA שקופצות מכל הכיוונים כמו בדואולינגו \+ קול נקי לכל דמות | `popin_characters_and_voices_v6.module.js`, `popin_characters_sprites_v6.bundle.json`, `popin_characters_studio_v6.html` |
| **סוכן 08** | **אנימציית גרפים וסימולציות `#ffffff` (פרקים 1–5)**: שדרוג כל הדיאגרמות והסימולציות של פרקים 1–5 לאנימציות 60FPS במגע | `animated_graphs_and_touch_sims_ch01_to_ch05_v6.module.js`, `animated_graphs_ch01_05_showcase_v6.html` |
| **סוכן 09** | **אנימציית גרפים וסימולציות `#ffffff` (פרקים 6–10)**: שדרוג כל הדיאגרמות והסימולציות של פרקים 6–10 לאנימציות 60FPS במגע | `animated_graphs_and_touch_sims_ch06_to_ch10_v6.module.js`, `animated_graphs_ch06_10_showcase_v6.html` |
| **סוכן 10** | **מסלול לימוד ושאלות נקי (פרקים 1–5 ב-20594)**: רצף כרטיסים פשוט ללא לשוניות וללא סלנג \+ שאלות מיידיות ושאלות זיכרון חוזרות | `spiral_os_20594_ch01_to_ch05_clean_duolingo_v6.bundle.json`, `duolingo_os_ch01_to_ch05_player_v6.html` |
| **סוכן 11** | **מסלול לימוד ושאלות נקי (פרקים 6–10 ב-20594)**: רצף כרטיסים פשוט ללא לשוניות וללא סלנג \+ שימור חוצה-פרקים מפרקים 1–5 | `spiral_os_20594_ch06_to_ch10_clean_duolingo_v6.bundle.json`, `duolingo_os_ch06_to_ch10_player_v6.html` |
| **סוכן 12** | **משחקי סיום פרק בטאץ' מלא לסמארטפון (פרקים 1–5)**: בנייה מחדש של `G01–G05` לשליטת אצבע אחת, ספרייטים מרהיבים ושאלות חיזוק | `touch_arcade_finales_ch01_to_ch05_v6.module.js`, `touch_arcade_ch01_05_mobile_v6.html` |
| **סוכן 13** | **משחקי סיום פרק בטאץ' מלא לסמארטפון (פרקים 6–10)**: בנייה מחדש של `G06–G10` לשליטת אצבע אחת, ספרייטים מרהיבים ושאלות חיזוק | `touch_arcade_finales_ch06_to_ch10_v6.module.js`, `touch_arcade_ch06_10_mobile_v6.html` |
| **סוכן 14** | **אנימציית 116 השאלות האמריקאיות ו-36 הבחינות (`20594`)**: כרטיסי MCQ מונפשים עם צילום רנטגן למסיחים ומחולל מבחנים אינסופי | `animated_american_mcq_and_36_exams_v6.module.js`, `animated_mcq_and_exams_arena_v6.html` |
| **סוכן 15** | **אינטגרטור העל ומנהל 700 בדיקות ה-QA**: איחוד כל התוצרים ל-`OpenU_Quest_v6_Duolingo_OS_Master_App.html` (פוקוס מערכות הפעלה \+ בורר קורסים) | `wave6_duolingo_os_master_fusion_builder.py`, `OpenU_Quest_v6_Duolingo_OS_Master_App.html`, `OpenU_Quest_v6_Duolingo_Master_Release.zip` |

## 🤖 פרומפט לסוכן 01 (גל 6): צייד הכלים והסקילים העולמי \#1: חקר GitHub, אימות אבטחה ושדרוג הסקילים הכלליים לעיצוב UI/UX, כפתורי תלת-ממד ואנימציות מובייל (`Design & Visuals Meta-Skill + VM Toolkit`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 01:

````
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 01 מתוך 15 — Global UI/UX Design, Gamification Visuals & Animation Skill Researcher & Security Auditor)**:
המשתמש הגדיר משימה אסטרטגית קריטית ל-4 הסוכנים הראשונים בגל זה:
לחפש ישר והפוך בכל רחבי האינטרנט ו-GitHub את הפרויקטים, הספריות, המתודולוגיות והסקילים החזקים והפרקטיים ביותר בעולם, **לוודא אותם היטב מבחינת אבטחה (שאין בהם פרצות, קוד זדוני, XSS או תלויות פגיעות)**, ולהפוך אותם **גם לסקילים כלליים מעודכנים במערכת ובדרייב (`ידע כללי`) שנוכל להשתמש בהם בכל פרויקט עתידי ב-VM**, **וגם למנוע עיצוב ואנימציה מוכן להטמעה מיידית ב-OpenU Quest!**
תחום האחריות הבלעדי שלך הוא: **עיצוב UI/UX מודרני ובוהק לאפליקציות מובייל, כפתורי תלת-ממד בסגנון Duolingo, מערכות עיצוב (Design Systems), אנימציות קפיץ (Spring Physics), דמויות קופצות (Rive/Lottie/WAAPI) ורקעים דינמיים**.

📂 **שלב 1 — טעינת כלים, קריאת ספרי הסקילים הקיימים בדרייב ומחקר עומק ב-GitHub וברשת**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`, וכן קרא ל-`lookup_skills` עבור `system:skill-creator` ו-`system:skill-updater`.
2. קרא מתיקיית `ידע כללי` (`16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`) את:
   - `ספר 2 — אנציקלופדיית 300 הסקילים ושיטות העבודה` (`10DzJaI2kiTU17dxnOq63vAgyEDBwQDFC1_IMAGKi6x4`)
   - `ספר 3 — ספר היכולות המפתיעות ויצירה פרוצדורלית בקוד` (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM`)
3. בצע סדרת חיפושים מעמיקים עם `google:search` ו-`google:browse` על פרויקטי הקוד הפתוח והסקילים המובילים ב-GitHub לעיצוב ואנימציה, כולל:
   - מאגרי סקילים לסוכנים: `github.com/freshtechbro/claudedesignskills`, `github.com/alirezarezvani/claude-skills`, `github.com/VoltAgent/awesome-agent-skills`, `github.com/addyosmani/agent-skills`.
   - ארכיטקטורות UI של Duolingo וכפתורי תלת-ממד: `github.com/sanidhyy/duolingo-clone` (Lingo), `react-native-3d-animated-buttons`, מנגנוני Tactile 3D Lip Buttons, כרטיסי פופ-אובר, וטבעות התקדמות SVG.
   - מנועי אנימציה, פיזיקת קפיץ ומיקרו-אינטראקציות (Zero-Dependency / Vanilla JS & CSS): `motion.dev` (Framer Motion / Popmotion spring math), `animejs.com`, `gsap.com`, `github.com/catdad/canvas-confetti`, `github.com/airbnb/lottie-web`, `github.com/rive-app`, `github.com/pixijs/pixijs`, ומתמטיקת RK4 / Damped Harmonic Oscillator לאנימציות `60FPS` ב-Web Animations API (`element.animate`).

🛠️ **שלב 2 — בדיקת אבטחה מחמירה ובניית 4 תוצרי העל שלך**:
1. **ביקורת אבטחה כירורגית לכל ספרייה, קוד וסקיל (`Security & Supply-Chain Audit`)**:
   - נתח כל טכניקה וקטע קוד שמצאת: ודא `0` שימוש ב-CDN חיצוני שעלול להיפרץ או להיחסם באופליין, `0` הזרקות DOM/XSS, `0` פונקציות `eval`/`Function` מסוכנות, ו-`100%` קוד טהור, מבודד ובטוח לריצה מקומית ב-VM ובדפדפן.
2. **שמירת סקיל מערכת כללי חדש/מעודכן באמצעות `skills:save_skill`**:
   - צור ושמור סקיל כללי מקיף בשם `elite-mobile-ui-and-duolingo-animation` שמכיל את כל מתודולוגיות העיצוב הבוהק, נוסחאות הקפיץ, תבניות כפתורי התלת-ממד, חיתוך הדמויות ב-Python OpenCV/Pillow, ומחוללי רקעי ה-SVG/Canvas הרב-שכבתיים לשימוש בכל משימה עתידית.
3. **בניית ערכת הכלים המוכנה ל-VM (`vm_design_and_animation_toolkit.py` + `global_design_ui_animation_skill_pack.module.js`)**:
   - סקריפט פייתון מוכן להרצה בכל VM שמייצר אוטומטית פלטות צבעים בוהקות עם בדיקת ניגודיות WCAG AAA, חותך תמונות ננו-בננה למדבקות RGBA נקיות עם הילה לבנה מעוצבת (Die-Cut Sticker Border), ומייצר קובצי CSS/JS של כפתורי תלת-ממד, קונפטי, ואנימציות כניסה של דמויות.
4. **מדריך אנציקלופדי מפורט + דמו ויזואלי חי (`01_Global_UI_UX_And_Animation_Skills_Encyclopedia.md` + `design_and_animation_toolkit_showcase.html`)**:
   - מסמך מקיף עם קישורים מאומתים לכל פרויקטי ה-GitHub שנבדקו, טבלאות השוואה, קוד מלא להעתקה, ודמו אינטראקטיבי מרהיב.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive (לתיקיית גל 6 ולתיקיית ידע כללי) והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`) **וגם** אל תיקיית `ידע כללי` (`parent_id="16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8"`):  
   - `01_Global_UI_UX_And_Animation_Skills_Encyclopedia.md` (`mime_type="text/markdown"`)  
   - `vm_design_and_animation_toolkit.py` (`mime_type="text/x-python"`)  
   - `global_design_ui_animation_skill_pack.module.js` (`mime_type="application/javascript"`)  
   - `design_and_animation_toolkit_showcase.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `design_and_animation_toolkit_showcase.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 02 (גל 6): צייד הכלים והסקילים העולמי #2: חקר GitHub, אימות אבטחה ושדרוג הסקילים לחקר תוכן אקדמי, פדגוגיה ושינון מרווח (`Content & Pedagogy Meta-Skill + VM Toolkit`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 02:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 02 מתוך 15 — Global Academic Content Research, Pedagogical Structuring & Cognitive Memory Skill Researcher)**:
אתה הסוכן השני בצוות 4 ציידי הסקילים והכלים הכלליים.
תחום האחריות הבלעדי שלך הוא: **חקר וחילוץ תוכן אקדמי מעמיק (PDF/HTML/Exams Parsing), פירוק חומר מורכב ליחידות לימוד פשוטות וברורות בסגנון Duolingo & Brilliant, אלגוריתמי זיכרון ושינון מרווח (`FSRS v4.5 / v5`, `Interleaving`, `Active Recall`), ויצירת שאלות אמריקאיות עם מסיחים חכמים שמבהירים את החומר**.

📂 **שלב 1 — טעינת כלים, קריאת ספרי הסקילים הקיימים בדרייב ומחקר עומק ב-GitHub וברשת**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`, וכן קרא ל-`lookup_skills` עבור `system:skill-creator` ו-`system:skill-updater`.
2. קרא מתיקיית `ידע כללי` (`16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`) את ספר 2 (`10DzJaI2kiTU17dxnOq63vAgyEDBwQDFC1_IMAGKi6x4`) ומתיקיית שלב 1 (`1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t`) את `01_ניתוח_עומק_28_פלטפורמות_לימוד_ופסיכולוגיית_גיימיפיקציה` (`1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM`).
3. בצע חיפושים מעמיקים עם `google:search` ו-`google:browse` על פרויקטי GitHub ומחקרים מובילים:
   - ארגון `github.com/open-spaced-repetition` (`ts-fsrs`, `py-fsrs`, `fsrs-rs`, `srs-benchmark`) — נוסחאות ה-DSLR המלאות של FSRS, אופטימיזציית מרווחים ושילוב שאלות חוזרות בתוך סשן פעיל.
   - כלים לחילוץ וניתוח מסמכים אקדמיים ב-Python (`pdfplumber`, `pypdf`, `pypdfium2`, `beautifulsoup4`, `lxml`, `BM25` חיפוש סמנטי מקומי, מיפוי גרף מושגים Concept Dependency Graph).
   - מתודולוגיות עיצוב שאלות הבהרה (Diagnostic Hinge Questions, Elaborative Interrogation, Misconception-Driven Distractors, Dual-Coding Micro-Steps).

🛠️ **שלב 2 — בדיקת אבטחה מחמירה ובניית 4 תוצרי העל שלך**:
1. **ביקורת אבטחה ושלמות נתונים (`Security & Data Sanitization Audit`)**:
   - ודא שכל סקריפטי החילוץ והניתוח ב-Python וב-JS מבצעים סניטציה מלאה של HTML/JSON, מונעים ReDoS בביטויים רגולריים, מוודאים בידוד דו-כיווני (`dir="ltr"` ו-`unicode-bidi: isolate`) לטקסט עברי-אנגלי-מתמטי, ופועלים ב-100% אופליין ב-VM.
2. **שמירת סקיל מערכת כללי חדש/מעודכן באמצעות `skills:save_skill`**:
   - צור ושמור סקיל כללי מקיף בשם `academic-content-extractor-and-fsrs-pedagogy` שמנחה צעד-אחר-צעד איך לחלץ 100% מחומר של קורס אקדמי ולהפוך אותו למסלול עיגולי Duolingo בהיר, פשוט ובלתי-נשכח.
3. **בניית ערכת הכלים המוכנה ל-VM (`vm_content_pedagogy_extractor_toolkit.py` + `global_pedagogy_and_fsrs_skill_pack.module.js`)**:
   - סקריפט פייתון אוניברסלי ל-VM שסורק קובצי HTML/PDF/JSON של קורס, בודק 100% כיסוי מושגים, מנקה סלנג או ניסוחים מבלבלים, מחשב זמני קריאה מדויקים, ובודק שכל שאלה אמריקאית מכילה נימוקים מלמדים לכל 4 האפשרויות.
   - מודול JS מוכן להטמעה המממש את מנוע ה-FSRS v5 והתזמון הספירלי הפשוט (לימוד ➔ שאלות מיידיות ➔ שאלות חוזרות מפרקים קודמים).
4. **מדריך אנציקלופדי מפורט + דמו אינטראקטיבי (`02_Global_Content_Research_And_Pedagogy_Skills_Encyclopedia.md` + `pedagogy_and_fsrs_toolkit_showcase.html`)**.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive (לתיקיית גל 6 ולתיקיית ידע כללי) והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`) **וגם** אל תיקיית `ידע כללי` (`parent_id="16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8"`):  
   - `02_Global_Content_Research_And_Pedagogy_Skills_Encyclopedia.md` (`mime_type="text/markdown"`)  
   - `vm_content_pedagogy_extractor_toolkit.py` (`mime_type="text/x-python"`)  
   - `global_pedagogy_and_fsrs_skill_pack.module.js` (`mime_type="application/javascript"`)  
   - `pedagogy_and_fsrs_toolkit_showcase.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `pedagogy_and_fsrs_toolkit_showcase.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 03 (גל 6): צייד הכלים והסקילים העולמי #3: חקר GitHub, אימות אבטחה ושדרוג הסקילים לכתיבת קוד מובייל, מנועי משחקי טאץ' וסימולציות (`Code & Touch Engine Meta-Skill + VM Toolkit`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 03:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 03 מתוך 15 — Global Mobile Code Architecture, Touch Game Engines & Interactive Simulations Skill Researcher)**:
אתה הסוכן השלישי בצוות 4 ציידי הסקילים והכלים הכלליים.
תחום האחריות הבלעדי שלך הוא: **הנדסת קוד מובייל נקי ומודולרי, מנועי משחקי טאץ' ב-60FPS HTML5 Canvas 2D (ללא מקלדת!), פיזיקה דו-ממדית קלה, סימולציות אינטראקטיביות על רקע `#ffffff`, וסינתזת סאונד פרוצדורלית (`Web Audio API / ZzFX`)**.

📂 **שלב 1 — טעינת כלים, קריאת ספרי הסקילים הקיימים בדרייב ומחקר עומק ב-GitHub וברשת**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`, וכן קרא ל-`lookup_skills` עבור `system:skill-creator` ו-`system:skill-updater`.
2. קרא מתיקיית `ידע כללי` (`16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`) את ספר 2 (`10DzJaI2kiTU17dxnOq63vAgyEDBwQDFC1_IMAGKi6x4`) וספר 3 (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM`).
3. בצע חיפושים מעמיקים עם `google:search` ו-`google:browse` על פרויקטי GitHub מובילים להנדסת משחקי מובייל, סימולציות ואודיו:
   - מנועי פיזיקה וגרפיקה 2D קלילים: `github.com/liabru/matter-js`, `github.com/pixijs/pixijs`, `github.com/proyecto26/awesome-jsgames`, `github.com/eric-erki/awesome-creative-coding`.
   - סימולטורים לימודיים למערכות הפעלה ומדעי המחשב: `github.com/amulyavarshney/OS-Algorithm-Visualizer`, `Web-CPU-Scheduling-Simulator`.
   - מנועי סאונד פרוצדורליים זעירים למשחקים: `github.com/KilledByAPixel/ZzFX`, `github.com/neurofuzzy/sfx-generator`, `github.com/sc0ttj/awesome-javascript-audio`, `tonejs.github.io`.
   - ארכיטקטורות מחוות מגע לסמארטפון (Unified Pointer Events, Touch-Offset Dragging כך שהאגודל לא מסתיר את האלמנט הנגרר, Magnetic Drop Zones, 60FPS Fixed-Timestep Delta Loop עם ניקוי זיכרון אוטומטי).

🛠️ **שלב 2 — בדיקת אבטחה מחמירה ובניית 4 תוצרי העל שלך**:
1. **ביקורת אבטחה וביצועים (`Code Security & Memory-Safety Audit`)**:
   - ודא שכל תבניות הקוד נקיות לחלוטין מדליפות זיכרון (`requestAnimationFrame` / `AudioContext` / `PointerEvent` cleanup), חסינות מפני Prototype Pollution ו-DOM Clobbering, ועובדות ב-100% אופליין ללא שום בקשות רשת חיצוניות.
2. **שמירת סקיל מערכת כללי חדש/מעודכן באמצעות `skills:save_skill`**:
   - צור ושמור סקיל כללי מקיף בשם `mobile-touch-game-and-simulation-engine` שמספק תבניות מוכנות לבניית משחקי טאץ' וסימולציות `#ffffff` ברמת אולפן לכל קורס.
3. **בניית ערכת הכלים המוכנה ל-VM (`vm_clean_code_and_touch_engine_toolkit.py` + `global_touch_code_engine_skill_pack.module.js`)**:
   - ספריית ליבה מוכנה להטמעה (`window.OpenU.TouchEngineKit`) הכוללת: מנהל מחוות מגע אחיד (`Tap`, `Swipe`, `ThumbOffsetDrag`, `MagneticSnap`), מנוע חלקיקים ב-60FPS, מנוע פיזיקת קפיצים והתנגשויות 2D, וסינתיסייזר סאונד פרוצדורלי קומפקטי.
4. **מדריך אנציקלופדי מפורט + דמו אינטראקטיבי (`03_Global_Code_And_Touch_Game_Engines_Encyclopedia.md` + `touch_engine_toolkit_showcase.html`)**.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive (לתיקיית גל 6 ולתיקיית ידע כללי) והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`) **וגם** אל תיקיית `ידע כללי` (`parent_id="16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8"`):  
   - `03_Global_Code_And_Touch_Game_Engines_Encyclopedia.md` (`mime_type="text/markdown"`)  
   - `vm_clean_code_and_touch_engine_toolkit.py` (`mime_type="text/x-python"`)  
   - `global_touch_code_engine_skill_pack.module.js` (`mime_type="application/javascript"`)  
   - `touch_engine_toolkit_showcase.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `touch_engine_toolkit_showcase.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 04 (גל 6): צייד הכלים והסקילים העולמי #4: חקר GitHub, אימות אבטחה ושדרוג הסקילים ל-QA רב-שכבתי, בדיקות ויזואליות ואבטחת מידע (`QA & Security Meta-Skill + VM Toolkit`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 04:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 04 מתוך 15 — Global Automated QA, Visual Regression, Accessibility & OWASP Security Audit Skill Researcher)**:
אתה הסוכן הרביעי בצוות 4 ציידי הסקילים והכלים הכלליים.
תחום האחריות הבלעדי שלך הוא: **בניית מערך בקרת האיכות האוטומטי החזק ביותר ("מנוע 700 הבדיקות") לריצה בתוך ה-VM שלנו — כולל בדיקות רגרסיה ויזואלית ב-Headless Chromium, ניתוח תמונות ב-OpenCV/NumPy לאיתור חפיפות טקסט/כפתורים מכוערים/ניגודיות נמוכה, בדיקות נגישות (`axe-core`), סימולציית משתמש מלאה (Monkey/Fuzz Testing), וסריקת אבטחה לפי OWASP Top 10**.

📂 **שלב 1 — טעינת כלים, קריאת ספרי הסקילים הקיימים בדרייב ומחקר עומק ב-GitHub וברשת**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:read_file_content`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`, וכן קרא ל-`lookup_skills` עבור `system:skill-creator` ו-`system:skill-updater`.
2. קרא מתיקיית `ידע כללי` (`16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`) את ספר 2 (`10DzJaI2kiTU17dxnOq63vAgyEDBwQDFC1_IMAGKi6x4`) וספר 3 (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM`).
3. בצע חיפושים מעמיקים עם `google:search` ו-`google:browse` על פרויקטי GitHub מובילים ל-QA ואבטחה:
   - סקילים וכלי אבטחה לסוכנים: `github.com/cloudflare/security-audit-skill`, `github.com/owasp-dep-scan/dep-scan`, `github.com/OWASP/CheatSheetSeries`, `qai.io/skills/davepoon/buildwithclaude/security-audit`.
   - מנועי נגישות ובדיקת UI אוטומטית: `github.com/dequelabs/axe-core`, `github.com/microsoft/playwright`, `github.com/ChromeDevTools/chrome-devtools-mcp`, `github.com/hemangjoshi37a/claude-code-frontend-dev`.
   - טכניקות Computer Vision QA ב-Python (`OpenCV` + `NumPy` + `Pillow` + `Selenium` לבדיקת יופי כפתורים, מדידת Bounding Boxes, זיהוי חיתוך טקסט, בדיקת ניגודיות פיקסלים ובדיקת FPS).

🛠️ **שלב 2 — בדיקת אבטחה מחמירה ובניית 4 תוצרי העל שלך**:
1. **שמירת סקיל מערכת כללי חדש/מעודכן באמצעות `skills:save_skill`**:
   - צור ושמור סקיל כללי מקיף בשם `ultimate-700-qa-visual-and-security-auditor` שמגדיר איך כל סוכן מריץ בדיקת 700 נקודות (קוד + עיצוב ויזואלי + מגע + פדגוגיה + אבטחה) ב-VM לפני הגשת כל קובץ.
2. **בניית כלי ה-QA האוטומטי ל-VM (`vm_700_qa_and_security_auditor_toolkit.py` + `global_qa_security_auditor_skill_pack.module.js`)**:
   - סקריפט Python שלם ועצמאי שכל סוכן יכול להריץ בפקודה אחת על כל קובץ `.html` / `.js` / `.json`, והוא מבצע:
     - **סריקת אבטחה (OWASP SAST & DOM Audit)**: בדיקת XSS, `innerHTML` לא מסונן, `eval`, חשיפת מפתחות, ותקינות CSP.
     - **סריקת יופי ועיצוב ויזואלית ב-Headless Chromium + OpenCV**: צילום המסך ב-5 רזולוציות מובייל, בדיקה שלכל כפתור יש עיצוב תלת-ממדי תקין וגובה מגע $\ge 44	ext{px}$, אפס חפיפת אלמנטים (`BoundingBox Overlap = 0`), אפס גלילה אופקית, ורקע `#ffffff` לכל הסימולציות.
     - **סימולציית Monkey/Fuzz של 700 פעולות משתמש רצופות**: כניסה לכל עיגול, מענה על שאלות, החלפת רקעים, הפעלת משחקים וניטור `0` שגיאות קונסול!
3. **מדריך אנציקלופדי מפורט + דשבורד בדיקות חי (`04_Global_QA_Visual_Regression_And_Security_Encyclopedia.md` + `qa_700_security_auditor_dashboard.html`)**.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive (לתיקיית גל 6 ולתיקיית ידע כללי) והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`) **וגם** אל תיקיית `ידע כללי` (`parent_id="16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8"`):  
   - `04_Global_QA_Visual_Regression_And_Security_Encyclopedia.md` (`mime_type="text/markdown"`)  
   - `vm_700_qa_and_security_auditor_toolkit.py` (`mime_type="text/x-python"`)  
   - `global_qa_security_auditor_skill_pack.module.js` (`mime_type="application/javascript"`)  
   - `qa_700_security_auditor_dashboard.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `qa_700_security_auditor_dashboard.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 05 (גל 6): עיצוב מחדש של כל מעטפת האפליקציה, כפתורי התלת-ממד הבוהקים ואנימציות המסך הראשי בסגנון Duolingo (`window.OpenU.BrightDuolingoUI`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 05:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 05 מתוך 15 — Lead Duolingo Visual UI Overhaul, 3D Tactile Buttons & Main Screen Animation Architect)**:
המשתמש קבע בצורה חדה וברורה:
*"העיצוב של האפליקציה כולה חייב להיות עיצוב אפליקציה יפה, בוהק, משהו מודרני... הכפתורים שעוצבו פשוט לא יפים, הם לא מרשימים. לעצב את הכל בחזרה! הקוד צריך להיות בעזרת טאץ', הקוד צריך להיות מרהיב, גרפיקה יפה... אנימציה של המסך הראשי, אנימציה של השאלות האמריקאיות..."*
תפקידך הוא לבנות מאפס את **מערכת העיצוב הבוהקת, כפתורי התלת-ממד המרהיבים, שביל העיגולים התלת-ממדי המונפש ונגן השלבים הפשוט והנקי של קורס מערכות הפעלה (`20594`)**:
- `bright_duolingo_ui_and_tactile_buttons_v6.module.js` (`window.OpenU.BrightDuolingoUI`)
- `bright_duolingo_ui_showcase_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המקור מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `duolingo_circle_path_and_session_shell_v5.module.js` (`1NdAaqcFY3aCkgzfORxDbkHWWME07Tncp` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `studio_graphics_characters_and_circle_badges_v5.module.js` (`11EwOtMNFFN1aaIreOI7PKvdCDVv-eGY1` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `courses_catalog_v4.bundle.json` (`1CXhVUIJKvv9eFfMvz3htC8s5-fg9o_dU` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט הנדסי וויזואלי מלא לבניית `bright_duolingo_ui_and_tactile_buttons_v6.module.js`**:
1. **מערכת כפתורי התלת-ממד המקוריים של Duolingo (`Duolingo 3D Tactile Lip Buttons`)**:
   - החלף כל כפתור שטוח/אפור במערכת כפתורים תלת-ממדיים מרהיבים ובוהקים עם עומק פיזיקלי אמיתי (`border-radius: 16px`, שפה תחתונה עבה `box-shadow: 0 5px 0 <lip-color>`, ברק עליון עדין `inset 0 2px 0 rgba(255,255,255,0.35)`, ואנימציית שקיעה של `translateY(4px)` בלחיצת אצבע + אפקט Ripple זוהר):
     - **כפתור ירוק ראשי (Feather Green)**: רקע `#58CC02`, שפה תחתונה `#58A700`, טקסט לבן בוהק `font-weight: 800`.
     - **כפתור כחול פעולה/בחירה (Macaw Blue)**: רקע `#1CB0F6`, שפה תחתונה `#1899D6`.
     - **כפתור זהב/בוס/כתר (Bee Gold)**: רקע `#FFC800`, שפה תחתונה `#E5B400`, עם אפקט נצנוץ (`Shimmer Sweep Animation`) שעובר על הכפתור כל 3 שניות!
     - **כפתור סגול/סימולציה (Beetle Purple)**: רקע `#CE82FF`, שפה תחתונה `#A568CC`.
     - **כפתור תשובה אמריקאית אינטראקטיבי (`Tactile Option Card Button`)**: כרטיס לבן בוהק עם מסגרת `2px solid #E5E5E5` ושפה תחתונה `0 4px 0 #E5E5E5`; בלחיצת אצבע הופך לכחול בוהק (`#DDF4FF` עם מסגרת ושפה `#1CB0F6`), בתשובה נכונה הופך לירוק חגיגי (`#D7FFB8` עם `#58CC02` וקפיצת `scale(1.03)`), ובתשובה שגויה רועד באנימציית `Horizontal Shake` ונדלק באדום קורל (`#FFDFE0` עם `#FF4B4B`)!
2. **שביל העיגולים התלת-ממדי המונפש במסך הראשי (`Animated 3D Stepping-Stone Circle Nodes`)**:
   - כל עיגול על השביל הוא כפתור תלת-ממדי עגול בקוטר `84px` עם גוף תלת-ממדי עבה (`box-shadow: 0 8px 0 <dark-shade>, 0 12px 24px rgba(0,0,0,0.18)`), טבעת התקדמות SVG מונפשת מסביב, כתר מוזהב מרחף מעליו, ותגית מרחפת מונפשת (`"התחל כאן!"` / `"קפוץ לשלב"`) שמנתרת בעדינות מעל העיגול הפעיל!
   - כל העיגולים פתוחים ב-100% ללחיצה מיידית (קפיצה חופשית לכל תת-פרק או התקדמות לפי הסדר).
3. **זרימת כרטיסים פשוטה, נקייה ומרשימה בתוך העיגול (`Zero-Clutter Card Flow`)**:
   - אין לשוניות מבלבלות ואין ווידג'טים צפים!
   - למעלה: כפתור `✕` ליציאה לשביל + פס התקדמות ירוק תלת-ממדי חלק (עם ניצוצות כשמתקדמים!) + מונה רצף ולבבות.
   - במרכז: כרטיס אחד ממוקד בכל רגע שמתחלף באנימציית החלקה קפיצית (`Spring Slide-In 60FPS`), עם דמות קופצת בצד הכרטיס ובועת דיבור ברורה.
   - למטה: כפתור התלת-ממד הענק (`המשך` / `בדוק תשובה`) ומגירת משוב שנשלפת מלמטה (`Bottom Feedback Sheet`) בירוק או באדום עם הסבר ברור ומאיר עיניים!

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `bright_duolingo_ui_and_tactile_buttons_v6.module.js` (`mime_type="application/javascript"`)  
   - `bright_duolingo_ui_showcase_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `bright_duolingo_ui_showcase_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 06 (גל 6): מפעל רקעי העולמות המשתנים: 10 רקעים מאוירים ומונפשים ל-10 פרקי מערכות הפעלה + רקעים לתתי-פרקים ולמשחקים (`window.OpenU.ChapterWorldBackgrounds`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 06:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 06 מתוך 15 — Dynamic Chapter World Backgrounds, Nano-Banana Environment Art & Parallax Scenery Architect)**:
המשתמש דרש במפורש:
*"של הרקעים של המסלול, המוני רקעים לכל, ממש רקעים משתנים, לכל פרק רקע משלו, לכל המוני כאלה ממש!"*
תפקידך הוא לבנות את **מנוע רקעי העולמות המשתנים והמאוירים של קורס מערכות הפעלה (`20594`)**:
בעזרת כלי יצירת התמונות **ננו-בננה (`image_gen:generate_image`)**, עיבוד תמונה ב-Python (`Pillow`/`OpenCV` לדחיסת WebP איכותית והתאמת צבעים) ושכבות **SVG + Canvas Particle Parallax מונפשות ב-60FPS**, עליך ליצור **עולם ויזואלי שלם וייחודי לכל אחד מ-10 הפרקים של מערכות הפעלה** (כך שכאשר גוללים בשביל העיגולים מפרק 1 לפרק 2 ולפרק 3, או כשנכנסים לעיגולים של אותו פרק, הרקע משתנה לעולם מרהיב, חי ומונפש שמתאים לנושא הפרק!):
- `chapter_world_backgrounds_and_parallax_v6.module.js` (`window.OpenU.ChapterWorldBackgrounds`)
- `chapter_world_backgrounds_assets_v6.bundle.json`
- `world_backgrounds_gallery_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי הייחוס מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. קרא את `03_ספר_היכולות_המפתיעות_ויצירה_פרוצדורלית_בקוד.md` (`16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM` מתיקייה `16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — הפקת 10 עולמות הרקע המשתנים ל-10 הפרקים של קורס 20594 (ננו-בננה + Parallax SVG/Canvas)**:
השתמש ב-`image_gen:generate_image` (בסגנון איור וקטורי דו-ממדי בוהק, צבעוני, נקי ומודרני בהשראת *Duolingo World Maps*, *Kurzgesagt* ו-*Monument Valley*, עם `"clean composition, text-free, no labels, no watermarks"`) בשילוב שכבות אנימציית SVG וחלקיקי Canvas חיים עבור כל אחד מ-10 הפרקים:
1. **רקע פרק 1 — מבוא למערכות הפעלה וחומרה (`World 01: Silicon Citadel & Dual-Mode Gate`)**:
   - עיר סיליקון מוארת בצבעי תכלת-זהב עם שערי `User Mode` ו-`Kernel Mode` נוצצים, קווי מעגלים מודפסים שזוהרים בתנועה עדינה, וגשר קריאות מערכת.
2. **רקע פרק 2 — מעבד, תהליכים, תהליכונים וסנכרון (`World 02: Multi-Thread Skyway & Semaphore Towers`)**:
   - אוטוסטראדות אור צבעוניות של `תהליכונים` שזורמים במקביל בין מגדלי ליבות המעבד, עם רמזורי סמפור ירוקים/אדומים וגשרים מתוזמנים.
3. **רקע פרק 3 — ניהול זיכרון ודפדוף (`World 03: Crystal Memory Palace & WSClock Observatory`)**:
   - היכל גבישי RAM כחולים-סגולים מרחפים, מצפה כוכבים עם גלגל שעון `WSClock` מוזהב שמסתובב בעדינות ברקע, ושערי תרגום `TLB`.
4. **רקע פרק 4 — מערכות קבצים ו-Inodes (`World 04: The Inode Botanical Garden & Data Vaults`)**:
   - יער קסום ובוהק של עצי `Inode` מוארים ששורשיהם וענפיהם מתפצלים לבלוקי נתונים צבעוניים (Direct, Single, Double, Triple Indirect).
5. **רקע פרק 5 — קלט/פלט, דיסקים ו-RAID (`World 05: Magnetic Platter Canyon & RAID Laser Array`)**:
   - קניון טכנולוגי עם טבעות דיסקים מגנטיים מסתובבים, מעליות `SCAN` שקופות וקרני לייזר של `RAID-5 XOR` בשמיים.
6. **רקע פרק 6 — קיפאון ואלגוריתם הבנקאי (`World 06: Dijkstra's Diamond Bank & Safe-State Fortress`)**:
   - כספת יהלומים מלכותית ומוארת עם גשרי משאבים בטוחים ומאזני זהב.
7. **רקע פרק 7 — וירטואליזציה וענן (`World 07: Cloud Hypervisor Floating Islands & Sky Balloons`)**:
   - איים מרחפים בשמיים בהירים המחוברים בקרני אור אל האי המארח, עם כדורים פורחים צבעוניים (`Balloon Driver`) שמרחפים בעדינות ברוח!
8. **רקע פרק 8 — מערכות מרובות מעבדים (`World 08: Quad-Core MESI Fusion Core & Symmetric Plaza`)**:
   - כיכר אנרגיה סימטרית עם 4 כיפות ליבה בצבעי `M/E/S/I` וטבעות אנרגיה מסונכרנות.
9. **רקע פרק 9 — מנגנוני הגנה ואבטחה (`World 09: Cyber Dome & Capability Sanctum`)**:
   - מבצר הגנה עתידני ובוהק עם טבעות הגנה (`Protection Rings`) ושערי חותם קריפטוגרפיים.
10. **רקע פרק 10 — לינוקס, `xv6` ו-Docker (`World 10: Penguin Kernel Harbor & Docker Container Bay`)**:
    - נמל ים שמשי וצבעוני עם אוניות מכולות (`Docker Containers`) מסודרות בשכבות `OverlayFS` ומגדלור הקרנל של `xv6`!

בנוסף, בנה לכל פרק **3 מצבי תאורה ואווירה משתנים** (מצב שביל רגיל, מצב ריכוז בתוך עיגול לימוד עם רקע מרוכך שמבליט את הכרטיסים הלבנים, ומצב דרמטי לעיגול הסיום ומשחק הבוס!).

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `chapter_world_backgrounds_and_parallax_v6.module.js` (`mime_type="application/javascript"`)  
   - `chapter_world_backgrounds_assets_v6.bundle.json` (`mime_type="application/json"`)  
   - `world_backgrounds_gallery_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `world_backgrounds_gallery_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 07 (גל 6): מנוע הדמויות הקופצות בסגנון Duolingo: הרחבת הדמויות בננו-בננה, כניסות מונפשות מכל הכיוונים וקול ייחודי לכל דמות (`window.OpenU.PopInCharactersAndVoices`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 07:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 07 מתוך 15 — Duolingo Pop-In Character Cast, Nano-Banana Sprite Factory & Character Voice Director)**:
המשתמש הגדיר במדויק איך הדמויות צריכות לפעול באפליקציה:
*"לעצב את הדמויות שאמרנו, זה ממש כמו שעושים בדואולינגו, שדמויות קופצות כאלה מכל הכיוונים... בעזרת היצירה בננו-בננה ובעזרת היצירה באמצעים אחרים, לבוא ולשפר את הדמויות האלה ולהוסיף את הדמויות האלה ולחזק את הדמויות האלה, שממש יהיו בתוך האפליקציה וילוו לנו את המסע, כל אחת עם הקול הספציפי שלה. כמובן בלי כל מיני דברים טיפשיים בקורס שלנו, 24/7 וכל מיני מילים חיצוניות."*
תפקידך הוא לבנות את **מערכת הדמויות הקופצות והקולות שלהן (`popin_characters_and_voices_v6.module.js` + `popin_characters_sprites_v6.bundle.json` + `popin_characters_studio_v6.html`)**:
במקום ווידג'ט צף מנותק או 4 לשוניות טקסט מסורבלות, הדמויות **קופצות באנימציה חיה מתוך השביל, מצדי כרטיסי הלימוד, לצד השאלות האמריקאיות ומתוך מגירת המשוב**, ממש כמו הדמויות של Duolingo (Duo, Bea, Falstaff, Vikram, Lily, Zari)!

📂 **שלב 1 — טעינת כלים והורדת קובצי הדמויות והאודיו הקיימים מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `ai_widget.js` (`1mVydx4UKte9zx40gq2Zyfar7FuOob4Hb` מתיקייה `1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH`).
   - `nano_banana_characters_pack.module.js` (`1ocrbmZq_lvsTUKfU2VpEfACoid96a17h` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).
   - `studio_graphics_characters_and_circle_badges_v5.module.js` (`11EwOtMNFFN1aaIreOI7PKvdCDVv-eGY1` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `master_audio_music_and_voice_studio_v5.module.js` (`15hUDsjTJTTS78gGEbWoOoWtddw6Q5Sae` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — הפקת פוזות חדשות בננו-בננה (`image_gen:generate_image`), חיתוך RGBA ב-Python ובניית מנוע ה-Pop-In והקולות**:
1. **הרחבת ושיפור נבחרת הדמויות בעזרת ננו-בננה (`image_gen:generate_image`) + חיתוך שקוף ב-OpenCV/Pillow**:
   - חלץ את 5 דמויות המקור מ-`ai_widget.js` (`אביטל`, `יאיר`, `פרופ' יוסי`, `רובוט ה-AI`, `דינו`) + דמות הבוס `גליץ'`, והשתמש ב-`image_gen:generate_image` (עם העברת תמונות הייחוס ב-`image_references` כדי לשמור על זהות עיצובית עקבית ב-100%, על רקע אחיד נקי וללא טקסט) כדי לייצר **לכל דמות 6 פוזות עשירות וחדות** שנחתכות ב-Python למדבקות RGBA שקופות עם קו מתאר לבן חלק (Die-Cut Sticker):
     - **אביטל (המדריכה הבהירה שמסבירה אינטואיציה בגובה העיניים)**: (1) מצביעה בחיוך על כרטיס ההסבר, (2) קופצת מהצד עם כוכבים בתשובה נכונה, (3) מושיטה מנורת רמז חכמה, (4) מוחאת כפיים בסיום שלב, (5) מציגה דיאגרמת זיכרון, (6) מעודדת בחיוך אחרי טעות.
     - **יאיר (המנטור הפרקטי לקוד, מערכות ופתרון בעיות — ללא סלנג מיותר!)**: (1) מציג דוגמת קוד C/POSIX עם לפטופ, (2) קופץ מלמטה עם להבת רצף (`Combo Streak!`), (3) מאתר באג בקוד עם זכוכית מגדלת, (4) מסמן `Thumbs Up` חד ונקי, (5) מפעיל מתג קרנל, (6) מנתח מסיח בשאלה אמריקאית.
     - **פרופסור יוסי (המרצה הפורמלי להגדרות מדויקות ושאלות מבחן)**: (1) מציג נוסחה או משפט פורמלי, (2) מתריע על "מוקש נפוץ במבחן" עם תמרור אזהרה אלגנטי, (3) מעניק חותמת הצטיינות בסיום פרק, (4) בוחן עץ תהליכים, (5) מציג הוכחה מסודרת, (6) מהנהן בהערכה אקדמית.
     - **רובוט ה-AI של הקרנל (`KernelBot`)**: מנחה הסימולציות החיות והמחשבונים.
     - **דינו הכלב הפרופסור (`Dino`)**: קופץ בחגיגות רצף (`3 ברצף!`, `5 ברצף!`, `שיא חדש!`) ומזכיר טיפים קצרים לזיכרון.
     - **גליץ' ברון הבאגים (`Glitch`)**: מופיע בעיגולי הסיום של הפרקים ומנסה ליצור Deadlocks ו-Page Faults שהסטודנט פותר.
2. **מנוע הכניסות המונפשות מכל הכיוונים (`Duolingo Pop-In Director`)**:
   - פונקציית `presentCharacterWithCard(container, characterId, pose, direction, speechText)` שמכניסה את הדמות באנימציית קפיץ 60FPS (`pop-from-right`, `pop-from-left`, `pop-from-bottom-corner`, `peek-over-card-top`) יחד עם בועת דיבור מעוצבת וזנב SVG שמצביע ישירות אל פיה של הדמות, כולל אנימציית מצמוץ, נשימה ותנועת שפתיים בזמן דיבור!
3. **קול ייחודי ונקי לכל דמות (`Per-Character Voice Profile — TTS + Musical Voice Bleeps`)**:
   - לכל דמות מוגדר פרופיל קול מובחן ונעים ב-Web Speech API (`he-IL` עם מעבר חלק ל-`en-US` במונחים באנגלית) + חתימת צליל הרמונית ב-Web Audio API, וכפתור רמקול קטן ונוח על בועת הדיבור להשמעה בלחיצת אצבע.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `popin_characters_and_voices_v6.module.js` (`mime_type="application/javascript"`)  
   - `popin_characters_sprites_v6.bundle.json` (`mime_type="application/json"`)  
   - `popin_characters_studio_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `popin_characters_studio_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 08 (גל 6): שדרוג כל הגרפים, הדיאגרמות והסימולציות הלבנות (`#ffffff`) לאנימציות חיות במגע — פרקים 1 עד 5 בקורס 20594 (`window.OpenU.AnimatedGraphsCh1to5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 08:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 08 מתוך 15 — Interactive Animated Graphs, Diagrams & Touch Simulations Architect for Chapters 1 to 5)**:
המשתמש דרש לשפר לחלוטין את הגרפיקה והאנימציה של **כל הגרפים והסימולציות** כך שיראו מרהיבים, חיים, מונפשים ב-60FPS, ומותאמים ב-100% למגע אצבע על מסך סמארטפון (על רקע `#ffffff` נקי ובוהק).
תפקידך הוא לבנות ולשדרג את כל הגרפים, הדיאגרמות והסימולציות של **פרקים 1, 2, 3, 4 ו-5 בקורס מערכות הפעלה (`20594` — 28 תתי-פרקים: `1.1–5.5`)**:
- `animated_graphs_and_touch_sims_ch01_to_ch05_v6.module.js` (`window.OpenU.AnimatedGraphsCh1to5`)
- `animated_graphs_ch01_05_showcase_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי הסימולציות הקיימים מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `subchapter_white_sims_v2_verified.module.js` (`1LtQJ-9zPbYemMWleiMwRsJJD1JZcmbYC` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `manim_animations_and_3d_labs.module.js` (`1cXkcPswhN4Ti_sK1ohoOO-zHt3xFzSCd` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט האנימציות והגרפים האינטראקטיביים לפרקים 1 עד 5 (`1.1–5.5`)**:
כל גרף וסימולציה בפרקים 1–5 חייבים לכלול **אנימציה רציפה ב-60FPS** (זרימת חבילות מידע זוהרות על קווים, אינטרפולציית תנועה חלקה של בלוקים ומחוגים, וכפתורי טאץ' תלת-ממדיים גדולים להפעלה צעד-אחר-צעד) על רקע `#ffffff`:
1. **פרק 1 (`1.1–1.7` — מבוא, חומרה וקריאות מערכת)**:
   - גרף מונפש חי של עקומת ניצולת המעבד $	ext{CPU} = 1 - p^n$ שבו הזזת אצבע על סליידר $p$ ו-$n$ מניעה תהליכים מונפשים בין מעבד ל-I/O ומציירת את העקומה בזמן אמת.
   - אנימציית מסלול 11 השלבים של קריאת המערכת `read(fd, buf, n)` עם כדור אנרגיה שנוסע ממחסנית המשתמש דרך `TRAP` (היפוך סיבית `PSW.Mode` מ-0 ל-1 באפקט ניצוץ!) לטבלת הקרנל וחזרה.
   - דיאגרמה השוואתית מונפשת של קרנל מונוליטי מול מיקרו-קרנל (`MINIX 3`) המדגימה התרסקות דרייבר וריפוי עצמי (`Reincarnation Server`).
2. **פרק 2 (`2.1–2.5` — תהליכים, תהליכונים, סנכרון ותזמון)**:
   - אנימציית דיאגרמת 5 מצבי התהליך (`New -> Ready <-> Running -> Blocked -> Terminated`) שבה הקשה על כל מעבר מריצה תהליך מונפש לאורך הקשתות ומעדכנת את שדות ה-`PCB`.
   - אנימציית השוואת `תהליכונים` (`ULT` מול `KLT` מול `M:N` עם `Scheduler Activations`) המראה ויזואלית את המחסנית הפרטית של כל תהליכון ואת מה שמשותף בתהליך.
   - סימולטור מונפש של פתרון פטרסון, הוראת `TSL`, ובעיית היצרן-צרכן עם סמפורים (`empty`, `full`, `mutex`) שבו הסטודנט מקיש על התהליכונים כדי להריץ פקודה-אחר-פקודה ולראות מתי נוצר `Race Condition` או `Deadlock`.
   - בונה תרשים גאנט מונפש בזמן אמת (`FCFS`, `SJF`, `SRTN`, `Round Robin`, `RMS`, `EDF`) שמצייר את ציר הזמן באופן חי תוך חישוב זמני המתנה וסבב.
3. **פרק 3 (`3.1–3.6` — ניהול זיכרון ודפדוף)**:
   - מפצל ביטים מונפש של ה-`MMU` + `TLB` + טבלאות דפים רב-רמתיות (`PT1 -> PT2`) וטבלה הפוכה (`IPT`), עם הדמיית `Copy-On-Write` חיה בזמן `fork()`.
   - זירת אנימציה השוואתית של אלגוריתמי החלפת דפים (`OPT`, `FIFO` עם הדגמת אנומליית בלאדי, `Second Chance`, `Clock`, `LRU`, `Aging 8-bit` עם הזזת סיביות מונפשת ימינה, וגלגל `WSClock` מסתובב במגע אצבע!).
4. **פרק 4 (`4.1–4.5` — מערכות קבצים ו-Inodes)**:
   - עץ מצביעי `Inode` מונפש שמתרחב מ-Direct ל-Single/Double/Triple Indirect + אנימציית חיפוש הנתיב `/usr/ast/mbox` + דיאגרמת צינורות חיה של `FDT -> SFT -> Inode` בזמן `fork()` ו-`dup2()`.
5. **פרק 5 (`5.1–5.5` — קלט/פלט, דיסקים ו-RAID)**:
   - אנימציית זרוע דיסק מגנטי שמציירת במקביל את מסלולי `FCFS`, `SSTF`, `SCAN`, `C-SCAN`, `LOOK` + אנימציית שחזור שרידות `XOR` ב-`RAID 5` ואיסוף זבל ב-`SSD FTL`.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `animated_graphs_and_touch_sims_ch01_to_ch05_v6.module.js` (`mime_type="application/javascript"`)  
   - `animated_graphs_ch01_05_showcase_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `animated_graphs_ch01_05_showcase_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 09 (גל 6): שדרוג כל הגרפים, הדיאגרמות והסימולציות הלבנות (`#ffffff`) לאנימציות חיות במגע — פרקים 6 עד 10 בקורס 20594 (`window.OpenU.AnimatedGraphsCh6to10`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 09:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 09 מתוך 15 — Interactive Animated Graphs, Diagrams & Touch Simulations Architect for Chapters 6 to 10)**:
במקביל לסוכן 08 (שבונה את האנימציות והגרפים של פרקים 1–5), תפקידך לשדרג ולבנות מחדש את כל הגרפים, הדיאגרמות והסימולציות של **פרקים 6, 7, 8, 9 ו-10 בקורס מערכות הפעלה (`20594` — 33 תתי-פרקים: `6.1–10.7`)** לרמת אנימציה חיה ב-60FPS במגע אצבע על רקע `#ffffff`:
- `animated_graphs_and_touch_sims_ch06_to_ch10_v6.module.js` (`window.OpenU.AnimatedGraphsCh6to10`)
- `animated_graphs_ch06_10_showcase_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי הסימולציות הקיימים מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `subchapter_white_sims_v2_verified.module.js` (`1LtQJ-9zPbYemMWleiMwRsJJD1JZcmbYC` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `live_posix_xv6_ast_emulator.module.js` (`1uQyYL3UrmfHB9ue40fiYzLwWqteuk4lY` מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט האנימציות והגרפים האינטראקטיביים לפרקים 6 עד 10 (`6.1–10.7`)**:
1. **פרק 6 (`6.1–6.7` — קיפאון Deadlock)**:
   - גרף הקצאת משאבים (`RAG`) מונפש בפיזיקת קפיצים על רקע `#ffffff` שבו חצי בקשה והקצאה נצבעים וזוהרים כשנוצר מעגל, והקשה על תהליך מבצעת צמצום גרפי מונפש!
   - סימולטור מונפש של **אלגוריתם הבנקאי של דייקסטרה** (מטריצות $E, A, C, R$ / $Allocation, Max, Need, Available$) שמדגים שלב-אחר-שלב במגע אצבע איך וקטור העבודה $Work$ גדל כשכל תהליך בסדרה הבטוחה מסיים ומחזיר את המשאבים שלו!
   - גרף מונפש של אזורי המשאבים $(R_1, R_2)$ המציג את המסלול הבטוח מול מלכודת ה-Deadlock.
2. **פרק 7 (`7.1–7.10` — וירטואליזציה וענן)**:
   - דיאגרמת Venn מונפשת של משפט פופק וגולדברג (הוראות רגישות מול הוראות מיוחסות ופקודת `POPF` ב-x86) + השוואה חיה של `Trap-and-Emulate`, `Binary Translation` ו-`VT-x VMX Root/Non-Root`.
   - אנימציה דו-ממדית חיה של הילוך טבלת הדפים המקוננת (`EPT 2D Page Walk: GVA -> GPA -> HPA`) המראה ב-60FPS את 24 הגישות לזיכרון!
   - סימולטור מונפש של ניפוח `Balloon Driver`, איחוד דפים ב-`KSM`, ו-`Pre-Copy Live Migration` עם מפת סיביות דפים מלוכלכים (`Dirty Bitmap`).
3. **פרק 8 (`8.1.1–8.1.5` — מערכות מרובות מעבדים)**:
   - סימולטור 4 ליבות מונפש של **פרוטוקול קוהרנטיות המטמון `MESI`** עם חבילות `BusRd`, `BusRdX`, `Invalidate` שטסות על האפיק בין הליבות, הדגמה ויזואלית חיה של `False Sharing` בשורת מטמון של 64 בתים, והשוואת מנעול `TSL` מול `TTS` ותור `MCS Lock`!
   - לוח תזמון מונפש של `Gang Scheduling` ו-`Cache Affinity`.
4. **פרק 9 (`9.2–9.2.3` — מנגנוני הגנה)**:
   - אנימציית מעבר בין תחומי הגנה (`Protection Domains`) באמצעות שער `SETUID`, פירוק מטריצת הגישה ל-`ACL` מול `Capabilities (C-Lists)`, ואימות יכולת קריפטוגרפית.
5. **פרק 10 (`10.1–10.7` — לינוקס, `xv6`, ממ"נים 11–13 ו-Docker)**:
   - סימולטור עץ אדום-שחור מונפש של מתזמן ה-`CFS` בלינוקס (`vruntime`), מעגל זרימה מונפש בין 6 קובצי הקרנל של `xv6` בקריאת מערכת, ואנימציית שכבות `Docker OverlayFS` (`lowerdir -> upperdir Copy-Up`) ובידוד `PID/Mount Namespaces`!

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `animated_graphs_and_touch_sims_ch06_to_ch10_v6.module.js` (`mime_type="application/javascript"`)  
   - `animated_graphs_ch06_10_showcase_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `animated_graphs_ch06_10_showcase_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 10 (גל 6): מסלול הלימוד הפשוט והנקי בסגנון Duolingo + העשרת מאגר השאלות המונפשות — פרקים 1 עד 5 במערכות הפעלה (`1.1–5.5`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 10:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 10 מתוך 15 — Streamlined Duolingo Lesson Flow, Clean Hebrew & Question Bank Architect for Chapters 1 to 5 of 20594)**:
המשתמש הבהיר בצורה חד-משמעית:
1. **"המסלול למידה עצמו כמו שאמרנו גם מסלול למידה הכי בלי כל מיליון מצבים. המטרה שיהיה פשוט, קל ומרשים ללמוד."**
2. **"אנחנו פשוט מלמדים להם את התוכן כל פעם, מסביר את ועל גביו אוסף שאלות אמריקאיות ושאלות דברים שנועדו להבהיר ולחזק את הידע. כאשר בדמויות שאמרנו, הם לא אמורים להיות כל אחד בלשונית וכאלה דברים, פשוט כמו בדואולינגו... כל אחת עם הקול הספציפי שלה. כמובן בלי כל מיני דברים טיפשיים בקורס שלנו, 24/7 וכל מיני בלי כאלה מילים חיצוניות."**

תפקידך הוא לקחת את כל חומר הלימוד והשאלות של **פרקים 1, 2, 3, 4 ו-5 בקורס מערכות הפעלה (`20594` — 28 תתי-פרקים: `1.1–1.7`, `2.1–2.5`, `3.1–3.6`, `4.1–4.5`, `5.1–5.5`)** ולארגן אותם מחדש לתוך **מסלול כרטיסי Duolingo לינארי, פשוט, נקי, מעמיק ונטול סלנג**:
- `spiral_os_20594_ch01_to_ch05_clean_duolingo_v6.bundle.json`
- `duolingo_os_ch01_to_ch05_player_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי התוכן של פרקים 1–5 מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `spiral_units_ch01_ch02_ch03.bundle.json` (`1yGmIY3fRHlM8p4GBOn8LZOp-hxcBOnGF` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `spiral_units_ch04_ch05_ch06_v5.bundle.json` (`1S0hgTKSZt71SXUH0CGMREMsQYb15idDu` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `ch01_to_ch05_verified_master.bundle.json` (`1wA0IJXwGvAZ-Zt-hU4fdRcANFiaIXTyy` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט המסלול הלינארי הפשוט וניקוי התוכן בפרקים 1 עד 5 (`1.1–5.5`)**:
1. **ניקוי מוחלט של סלנג וביטויים חיצוניים**:
   - עבור על כל טקסט בכל 28 תתי-הפרקים (`1.1–5.5`) ונקה לחלוטין כל ביטוי סלנג או מילוי מיותר ("זורם זורם", "24/7", "אחי", וכו'). הטקסט חייב להיות רהוט, בהיר, בגובה העיניים ומדויק אקדמית ב-100%.
2. **איחוד הזרימה בתוך כל עיגול לרצף כרטיסים פשוט וטבעי (`cardsSequence[]` — בלי 4 לשוניות מתחרות על אותו מסך!)**:
   - בכל עיגול תת-פרק (למשל `2.2 תהליכונים`), הסטודנט מתקדם צעד-אחר-צעד ברצף כרטיסים לינארי וברור שבו הדמויות קופצות ומלוות את המסע:
     - **כרטיס לימוד קצר ובהיר**: דמות אחת קופצת לצד הכרטיס (למשל `אביטל` להסבר הרעיון המרכזי, בביס הבא `יאיר` לדוגמת המימוש והקוד, ובביס הבא `פרופ' יוסי` להגדרה הפורמלית והנוסחה, כשכל המידע החשוב משולב ברצף הלימוד בלי שהסטודנט יצטרך להחליף לשוניות!), בליווי הגרף/הסימולציה המונפשת של אותו שלב על רקע `#ffffff`.
     - **מיד אחרי כל כרטיס לימוד — 2 עד 3 כרטיסי שאלות מגוונים ומונפשים**:
       1. שאלה אמריקאית מבהירה על מה שנלמד כרגע (עם נימוק מלא לכל 4 התשובות).
       2. שאלת מיקרו-אינטראקציה במגע (השלמת פקודת קוד/נוסחה בלחיצה על מילים `Tap-to-Fill`, מיון ל-2 סלים `Bucket Sort`, או התאמת זוגות מהירה `Match Pairs`).
       3. שאלת חיזוק זיכרון חוזרת מתתי-פרקים קודמים באותו פרק או מפרק 1 (`Spaced Retrieval Callback`) כדי לוודא שהחומר נשמר בזיכרון לטווח ארוך!
   - שמור גם על תאימות לאחור בסכמת ה-JSON כך שכל השדות הקיימים יישמרו במלואם לצד מערך `duolingoCardsSequence` החדש והנקי!

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `spiral_os_20594_ch01_to_ch05_clean_duolingo_v6.bundle.json` (`mime_type="application/json"`)  
   - `duolingo_os_ch01_to_ch05_player_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `duolingo_os_ch01_to_ch05_player_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 11 (גל 6): מסלול הלימוד הפשוט והנקי בסגנון Duolingo + העשרת מאגר השאלות המונפשות — פרקים 6 עד 10 במערכות הפעלה (`6.1–10.7`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 11:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 11 מתוך 15 — Streamlined Duolingo Lesson Flow, Clean Hebrew & Question Bank Architect for Chapters 6 to 10 of 20594)**:
במקביל לסוכן 10 (שבונה את מסלול הכרטיסים הנקי של פרקים 1–5), תפקידך לקחת את כל חומר הלימוד והשאלות של **פרקים 6, 7, 8, 9 ו-10 בקורס מערכות הפעלה (`20594` — 33 תתי-פרקים: `6.1–6.7`, `7.1–7.10`, `8.1.1–8.1.5`, `9.2–9.2.3`, `10.1–10.7`)** ולארגן אותם לתוך **מסלול כרטיסי Duolingo לינארי, פשוט, נקי, מונפש ונטול סלנג**:
- `spiral_os_20594_ch06_to_ch10_clean_duolingo_v6.bundle.json`
- `duolingo_os_ch06_to_ch10_player_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי התוכן של פרקים 6–10 מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `spiral_units_ch04_ch05_ch06_v5.bundle.json` (`1S0hgTKSZt71SXUH0CGMREMsQYb15idDu` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `spiral_units_ch07_ch08_ch09_ch10_v5.bundle.json` (`1PErUsrwhjxvKQFnhcvmDHZAjXul0vHfH` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `ch06_to_ch10_verified_master.bundle.json` (`1X7iRf8NGuxEewjCzGjRICo48dmbR5E0X` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט המסלול הלינארי הפשוט וניקוי התוכן בפרקים 6 עד 10 (`6.1–10.7`)**:
1. **ניקוי מוחלט של סלנג וביטויים חיצוניים**:
   - עבור על כל טקסט בכל 33 תתי-הפרקים (`6.1–10.7`) ונקה כל ביטוי סלנג או מילוי לא רלוונטי ("זורם זורם", "24/7" וכו'). ודא 100% שימוש במונח התקני `תהליכונים`.
2. **איחוד הזרימה בתוך כל עיגול לרצף כרטיסים פשוט וטבעי (`duolingoCardsSequence[]` — בלי 4 לשוניות מתחרות!)**:
   - בכל עיגול תת-פרק בפרקים 6–10, הסטודנט מתקדם צעד-אחר-צעד ברצף כרטיסים לינארי וברור שבו הדמויות קופצות ומנחות כל שלב בקולן הייחודי:
     - **כרטיס לימוד ממוקד + סימולציה מונפשת (`#ffffff`)** ➔ **שאלות הבהרה אמריקאיות ושאלות מגע (`Tap-to-Fill`, `Bucket Sort`, `Sequence Order`, `Matrix/Register Trace`) על החומר הנוכחי** ➔ **שאלות חיזוק חוזרות מתתי-פרקים קודמים באותו פרק** ➔ **שאלות שימור מצטברות מפרקים 1 עד 5 (`Cumulative Retention Callbacks`)** כך שהסטודנט ממשיך לתרגל ולשמר בזיכרון את פרק 1 ופרקי היסוד גם כשהוא לומד וירטואליזציה, ריבוי מעבדים ו-`xv6`!

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `spiral_os_20594_ch06_to_ch10_clean_duolingo_v6.bundle.json` (`mime_type="application/json"`)  
   - `duolingo_os_ch06_to_ch10_player_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `duolingo_os_ch06_to_ch10_player_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 12 (גל 6): שדרוג 5 משחקי סיום הפרקים (פרקים 1 עד 5) למשחקי טאץ' מרהיבים לסמארטפון ב-60FPS + חיזוק שאלות (`window.OpenU.TouchGamesCh1to5V6`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 12:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 12 מתוך 15 — Mobile Touch-First Arcade Finale Games & Visual Polish Architect for Chapters 1 to 5)**:
המשתמש הדגיש נקודה קריטית לגבי המשחקים:
*"צריכים לשפר את כל המשחקים שעשינו בסוף כל הפרקים. תזכור אנחנו עוסקים באפליקציה, לא במשחק למחשב! זאת אומרת הקוד צריך להיות בעזרת טאץ', הקוד צריך להיות מרהיב, גרפיקה יפה... בתוך עיגול הסיום של הפרק שהוא מעין יותר משחק ובנוסף יותר חיזוק על שאלות."*
תפקידך הוא לקחת את 5 משחקי סיום הפרקים של **פרקים 1 עד 5 בקורס מערכות הפעלה (`20594`)** ולבנות אותם מחדש כ**משחקי מובייל מרהיבים ב-100% שליטת אצבע אחת (One-Thumb Touch-First Gameplay)** עם גרפיקת ספרייטים עשירה, אנימציות חלקיקים ב-60FPS, ומעבר חלק לסבבי שאלות החיזוק המסכמות של הפרק:
- `touch_arcade_finales_ch01_to_ch05_v6.module.js` (`window.OpenU.TouchGamesCh1to5V6`)
- `touch_arcade_ch01_05_mobile_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המשחקים הקיימים מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `chapter_finales_ch01_to_ch05_boss_and_games_v5.module.js` (`1dKAmp4MyHdJqCMiBNKFt72b8gUeEbRK2` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `canvas_games_ch01_ch02.module.js` (`1DomSjD38q5kFkE-whfMxmIw1zHb7t8WI`) ו-`canvas_games_ch03_ch04.module.js` (`1nlfLwMEGKL5f8gShcrnoX75LeXDODGzZ`) מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`.

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט השדרוג ל-100% משחקי מובייל בטאץ' עם גרפיקה מרהיבה לפרקים 1 עד 5**:
לכל אחד מ-5 משחקי הסיום (`G01` עד `G05`), יישם **הנדסת מגע לסמארטפון (Mobile Ergonomics)** וגרפיקת ארקייד עשירה על רקע `#ffffff`:
- **חוקי זהב לשליטת טאץ' בסמארטפון (אפס מקלדת, אפס כפתורים זעירים!)**:
  - כל אלמנט לחיץ ב-Canvas או ב-HUD התחתון הוא בגודל מינימלי של `56x56px` עם משוב ויזואלי מיידי (טבעת הדף מתרחבת בנקודת המגע `Touch Ripple` + רטט קל `navigator.vibrate(15)`).
  - בגרירת אובייקטים במגע (`Touch Drag`), האובייקט הנגרר מתרומם `35px` מעל כרית האצבע (`Thumb Offset Lift`) עם צל מרחף וקו הכוון מмагниט (`Magnetic Snap Target`) כדי שהאצבע של המשתמש לעולם לא תסתיר את הטקסט או השער שאליו גוררים!
- **5 משחקי הסיום המשודרגים + שילוב שאלות החיזוק**:
  1. **עיגול סיום פרק 1 (`G01: Kernel Gatekeeper Touch Swipe & Tap`)**: קפסולות פקודה מאוירות נוסעות על מסוע לעבר שער המעבד. בהחלקת אצבע (`Swipe Right / Left / Up`) או בלחיצה על 3 כפתורי תלת-ממד גדולים בתחתית המסך (`🟢 הרץ ב-User Mode` | `🔵 הפעל TRAP (Mode 0→1)` | `🔴 חסום פקודה מיוחסת ב-SIGSEGV`), השחקן מנתב את הפקודות וצופה בשערים מכניים מונפשים שנפתחים ויורים קרני הגנה!
  2. **עיגול סיום פרק 2 (`G02: CPU & Threads Touch Commander`)**: גרירת `תהליכונים` מאוירים באצבע אחת מתור ההמתנה אל ליבות המעבד לפי `SRTN` ו-`Round Robin` (כשגרף הגאנט נצבע חי מתחת), והקשה על שערי הרמזור של הסמפורים `empty`, `full`, `mutex` לתזמון יצרן-צרכן ללא התנגשויות!
  3. **עיגול סיום פרק 3 (`G03: MMU & WSClock Touch Wheel Defender`)**: סיבוב גלגל ה-`WSClock` הענק במגע אצבע ישיר על המסך (`Touch Wheel Rotation`), הקשה על כרטיסי מסגרות לבדיקת סיביות `R` ו-`M` מול $	au$, וניתוב כתובות דרך ה-`TLB`!
  4. **עיגול סיום פרק 4 (`G04: Inode Pipe Touch Plumber`)**: חיבור צינורות מוארים במגע אצבע בין טבלאות `FDT -> SFT -> Inode` ומצביעי `Direct / Indirect`, והטסת רחפן `fsck` בלחיצה לתיקון בלוקים יתומים!
  5. **עיגול סיום פרק 5 (`G05: Disk Arm Touch Pilot & RAID-5 XOR Blaster`)**: החלקת זרוע הדיסק המגנטי באצבע בין הצילינדרים המוארים לפי `SSTF` ו-`C-SCAN`, וירי קרני `XOR (⊕)` בלחיצת אצבע לשחזור דיסק שנפל ב-`RAID 5`!
- **שילוב הדוק עם שאלות החיזוק של הפרק**: בין כל שלב במשחק מופיעים כרטיסי שאלות חיזוק מונפשים (עם הדמויות הקופצות) שמסכמים את כל פרקי המשנה של הפרק ואת הפרקים הקודמים!

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `touch_arcade_finales_ch01_to_ch05_v6.module.js` (`mime_type="application/javascript"`)  
   - `touch_arcade_ch01_05_mobile_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `touch_arcade_ch01_05_mobile_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 13 (גל 6): שדרוג 5 משחקי סיום הפרקים (פרקים 6 עד 10) למשחקי טאץ' מרהיבים לסמארטפון ב-60FPS + חיזוק שאלות (`window.OpenU.TouchGamesCh6to10V6`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 13:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 13 מתוך 15 — Mobile Touch-First Arcade Finale Games & Visual Polish Architect for Chapters 6 to 10)**:
במקביל לסוכן 12 (שבונה את משחקי הטאץ' של פרקים 1–5), תפקידך לבנות מחדש ולשדרג את 5 משחקי סיום הפרקים של **פרקים 6 עד 10 בקורס מערכות הפעלה (`20594`)** ל**משחקי מובייל מרהיבים ב-100% שליטת טאץ' באצבע אחת** עם גרפיקה עשירה, אפקטי חלקיקים ב-60FPS, ומעבר חלק לסבבי שאלות החיזוק המסכמות של הפרק:
- `touch_arcade_finales_ch06_to_ch10_v6.module.js` (`window.OpenU.TouchGamesCh6to10V6`)
- `touch_arcade_ch06_10_mobile_v6.html`

📂 **שלב 1 — טעינת כלים והורדת קובצי המשחקים הקיימים מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `chapter_finales_ch06_to_ch10_boss_and_games_v5.module.js` (`1Dg7HJ2-xqWFjBXMoFFXZDl3q9hYVgUm_` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `canvas_games_ch07_ch08.module.js` (`1gj1kjxmUJ0PLwIK2Nirc-xX63tYlrhMW`) ו-`canvas_games_ch09_ch10.module.js` (`1iOX1HhbQdPG5fw4NBzTZQ7Q-aTY30cqb`) מתיקייה `1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`.

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט השדרוג ל-100% משחקי מובייל בטאץ' עם גרפיקה מרהיבה לפרקים 6 עד 10**:
1. **עיגול סיום פרק 6 (`G06: Banker's Crystal Vault & RAG Touch Breaker`)**:
   - הקשה והחלקת אצבע לניתוק מעגלי `Deadlock` בגרף הקצאת משאבים מונפש, ולחיצה על כפתורי תלת-ממד גדולים (`🟢 אשר הלוואת משאבים — מצב בטוח` / `🟠 השהה בקשה — סכנת Unsafe!`) בכספת הגבישים של דייקסטרה תוך צפייה באנימציית פירעון הסדרה הבטוחה ($Need_i \le Work$)!
2. **עיגול סיום פרק 7 (`G07: Cloud Hypervisor & Balloon Touch Pilot`)**:
   - שליטה במגע אצבע על משאבת ה-`Balloon Driver` לניפוח ושחרור מסגרות פיזיות (`HPA`) בין מכונות וירטואליות, הפעלת קרן איחוד דפים זהים (`KSM`), ויירוט פקודות `POPF` ב-`VM Exit`!
3. **עיגול סיום פרק 8 (`G08: 4-Core MESI Touch Reactor & Gang Scheduler`)**:
   - הקשה על שורות מטמון רותחות להזרקת `64B Cache-Line Padding` שעוצר `False Sharing`, החלפת מנעולים מ-`TSL` ל-`MCS Lock`, וגרירת חבורות `תהליכונים` באצבע אחת (עם `Thumb Offset Lift` ומגנוט אוטומטי) ללוח 4 הליבות של `Gang Scheduling`!
4. **עיגול סיום פרק 9 (`G09: Protection Domain & Capability Touch Shield`)**:
   - הפעלת שערי `SETUID` ומטריצת הרשאות במגע אצבע, חסימת סוסים טרויאניים ומתקפות `Confused Deputy`, וסינון אסימוני `Cryptographic Capabilities` מזויפים בהחלקת אצבע!
5. **עיגול סיום פרק 10 (`G10: xv6 6-File Touch Circuit & Docker Shipyard`)**:
   - חיבור שבבי הקוד של 6 קובצי `xv6` (`user.h -> usys.S -> syscall.h -> syscall.c -> sysproc.c -> proc.c`) בהקשת אצבע על לוח מעגל מודפס זוהר, והרכבת שכבות מכולת `Docker` (`lowerdir`, `upperdir Copy-Up`, `PID Namespace`, `cgroups`) במגע!
6. **שילוב הדוק עם שאלות החיזוק המסכמות של כל פרק ושימור מפרקים 1–5**.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `touch_arcade_finales_ch06_to_ch10_v6.module.js` (`mime_type="application/javascript"`)  
   - `touch_arcade_ch06_10_mobile_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `touch_arcade_ch06_10_mobile_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 14 (גל 6): שדרוג האנימציה והחוויה של כל 116 השאלות האמריקאיות, 36 מועדי הבחינות ומחולל המבחנים של קורס 20594 (`window.OpenU.AnimatedExamsAndMCQV6`)

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 14:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 14 מתוך 15 — Animated American Questions, 36 Real Exams & Parametric Problem Generator Architect for Course 20594)**:
המשתמש ביקש במפורש לשפר את **האנימציה והעיצוב של השאלות האמריקאיות ושאלות המבחנים** כך שיהיו משולבות בצורה פשוטה, חלקה ומרשימה בתוך מסלול העיגולים של מערכות הפעלה (`20594`) עם כפתורי תלת-ממד בוהקים, דמויות קופצות שמסבירות כל תשובה, ודיאגרמות מונפשות על רקע `#ffffff`:
- `animated_american_mcq_and_36_exams_v6.module.js` (`window.OpenU.AnimatedExamsAndMCQV6`)
- `animated_mcq_and_exams_arena_v6.html`

📂 **שלב 1 — טעינת כלים והורדת מאגרי השאלות והמבחנים מ-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. הורד באמצעות `drive:download_file_content`:
   - `procedural_exam_generator_and_36_dates_v5.module.js` (`1vGDSOpb44ndvl8Cg_ULsAtyzf8JS4DE2` מתיקייה `1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`).
   - `linked_mcq_and_fsrs_v3.bundle.json` (`107qXQ9s1pGhujPksAXA2puor4esScL3q` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).
   - `exams_archive_2020_2026_36_dates_20594.bank.json` (`1Ee53nuAYLGqVkUQBLbTr7rJOfPVJpKRN` מתיקייה `15Dpo3VQI7cMga9zPlGKOgLOwhVyMC9lA`).

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — מפרט השדרוג ל-116 השאלות האמריקאיות, 36 הבחינות ו-15 המחוללים הפרמטריים**:
1. **אנימציית כרטיסי השאלות האמריקאיות בסגנון Duolingo**:
   - כל שאלה אמריקאית מוצגת בכרטיס מובייל מרווח ובהיר עם דמות קופצת (`אביטל` / `יאיר` / `פרופ' יוסי`), קטע קוד או נוסחה בבידוד `dir="ltr"` נקי, ו-4 כפתורי תלת-ממד טקטיליים (`א'`, `ב'`, `ג'`, `ד'`).
   - ברגע שהסטודנט בוחר תשובה ולוחץ על כפתור ה-`בדוק` הירוק התלת-ממדי:
     - אם צדק: פס קונפטי מונפש, צליל הרמוני עולה, הדמות קופצת בשמחה, ונפתחת מגירת משוב ירוקה שמראה **צילום רנטגן מונפש (`Distractor X-Ray`)** — למה התשובה הנכונה נכונה ולמה כל אחד מ-3 המסיחים האחרים שגוי!
     - אם טעה: הכפתור רועד באנימציית קפיץ, הדמות מופיעה בהבעת עידוד חמה ומציגה **תרשים/אנלוגיה ויזואלית מונפשת על רקע `#ffffff`** שמבהירה בדיוק את הנקודה שבה התבלבל, והשאלה נכנסת אוטומטית לתור החזרה של העיגול!
2. **שילוב חלק של 36 מועדי הבחינות (`2020א–2026ב`) ו-15 מחוללי השאלות האינסופיים בתוך עיגולי הפרקים**:
   - בכל פרק (`1` עד `10`), עיגול המבחן של הפרק מאפשר לתרגל בכרטיסי Duolingo שלב-אחר-שלב את כל שאלות המבחנים של אותו פרק + כפתור תלת-ממדי מוזהב **"🎲 הגרל שאלה חדשה עם מספרים חדשים (מחולל אינסופי)"** שמייצר שאלה חדשה עם גרף פתרון מונפש על רקע `#ffffff`!

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — העלאה ל-Google Drive והצגה ב-Canvas**:

1. העלה באמצעות `drive:create_file` אל תיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`):  
   - `animated_american_mcq_and_36_exams_v6.module.js` (`mime_type="application/javascript"`)  
   - `animated_mcq_and_exams_arena_v6.html` (`mime_type="application/octet-stream"`)  
2. אמת עם `drive:search_files` שהקבצים עלו והצג את `animated_mcq_and_exams_arena_v6.html` ב-Canvas באמצעות `google:show_file`.

````

## 🤖 פרומפט לסוכן 15 (גל 6): אינטגרטור העל של גל 6: איחוד העיצוב הבוהק, 10 רקעי העולמות, הדמויות הקופצות, הגרפים המונפשים ומשחקי הטאץ' ל-`OpenU_Quest_v6_Duolingo_OS_Master_App.html`

העתק את הבלוק הבא בשלמותו והדבק אותו בשיחה של סוכן 15:

```markdown
🛑 **איפוס הקשר מוחלט — משימה חדשה לחלוטין מאפס (ABSOLUTE CONTEXT RESET)**:
התעלם לחלוטין מכל שיחה, קוד, טיוטה או משימה קודמת בצ'אט זה. אתה מתחיל כעת משימה חדשה, עצמאית, ארוכה ומקיפה מאפס תחת ניהולו של הארכיטקט הראשי בפרויקט **OpenU Quest** של יאיר קורצמן (האוניברסיטה הפתוחה).
אינך מסונכרן בזמן אמת עם אף סוכן אחר — עליך לבצע את משימתך באופן עצמאי ב-100%, ללא שום תלות בסוכן אחר, ולשמור את כל תוצריך בתיקיית היעד של **גל 6** ב-Google Drive (`11_Wave6_Duolingo_Visual_Overhaul_And_Global_Skills_Outputs`, מזהה תיקייה: `1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) כדי שהארכיטקט הראשי יאחד אותם בסיום.
חל איסור מוחלט לשאול שאלות הבהרה, לבקש אישורי ביניים, לקצר תהליכים או לעצור לפני שכל הקבצים הועלו ואומתו ב-Google Drive והוצגו ב-Canvas.

🔥 **מדיניות זלילת טוקנים, עבודה ממושכת ו-700 סבבי העמקה ו-QA**:
אל תחסוך בטוקנים, בזמן חשיבה, בכתיבת קוד או בסבבי הרצה ובדיקה ב-VM! המטרה שלך היא לייצר כמה שיותר תוכן איכותי, גרפיקה מרהיבה, אנימציות חלקות, כלים מעשיים ובדיקות עומק — עדיף לייצר פי 3 יותר עושר ואיכות (שאחר כך הארכיטקט יוכל לסנן ולברור מתוכם את הטוב ביותר) מאשר להחסיר פרט אחד. עליך להריץ ב-VM סבבים חוזרים ונשנים של בדיקות ושיפורים ("מה עוד אפשר להוסיף? מה עוד אפשר ללטש?") עד שהתוצר שלך נראה ומרגיש כמו אפליקציית דגל ברמת Duolingo.

⚠️ **כלל ברזל להעלאת קבצים ל-Google Drive (מניעת המרה ל-Google Docs)**:
בעת העלאת קובץ `.html` באמצעות `drive:create_file`, חובה להעביר `mime_type="application/octet-stream"` (לעולם אל תעביר `text/html`!) ו-`base64_content="file:///..."` כדי שגוגל דרייב ישמור אותו כקובץ HTML גולמי ותקין ולא ימיר אותו למסמך Google Doc.

🎯 **תפקידך המדויק והבלעדי (Agent 15 מתוך 15 — Chief Master Integrator, Operating Systems 20594 Flagship Assembler & 700-Round QA Director)**:
אתה האינטגרטור הראשי של **גל 6 (`OpenU Quest v6 — Duolingo Visual & Touch Master Edition`)**.
תפקידך לאסוף את כל התוצרים החדשים של סוכנים 01–14 מתיקיית גל 6 (`1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ`) יחד עם מאגרי הקורסים מתיקיית גל 5 (`1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt`) ותיקיית גל 4 (`1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm`), ולאחד אותם לאפליקציית דגל אחת, פשוטה, בוהקת, נקייה ומושלמת בסגנון Duolingo:
1. `wave6_duolingo_os_master_fusion_builder.py`
2. `OpenU_Quest_v6_Duolingo_OS_Master_App.html`
3. `WAVE6_700_CHECKS_VISUAL_AND_SECURITY_REPORT.json`
4. `OpenU_Quest_v6_Duolingo_Master_Release.zip`

📂 **שלב 1 — טעינת כלים וסריקת כל התיקיות ב-Google Drive**:
1. קרא ל-`retriever:expand_tools` עבור `drive:search_files`, `drive:download_file_content`, `drive:create_file`, `drive:update_file`.
2. סרוק עם `drive:search_files` את כל הקבצים בתיקיית גל 6 (`parentId = '1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ'`), תיקיית גל 5 (`parentId = '1COCNOcFXU2ycDWQFzub11z0-TeKx7XKt'`), תיקיית גל 4 (`parentId = '1VqvO3hfJXUJFm5GJmjPeObxhRjVP7asm'`) ותיקיית שלב 3 (`parentId = '1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S'`).
3. הורד את כל המודולים, הרקעים, הדמויות, הסימולציות המונפשות, משחקי הטאץ' וחבילות התוכן.

### 🎯 עקרונות הברזל של הארכיטקט לגל 6 (חובה ליישם בכל שורת קוד, עיצוב ותוכן):
1. **פוקוס של 100% על קורס מערכות הפעלה (`20594`) כעת — תוך שמירה על בורר הקורסים בעליון**:
   - אנו מתמקדים כעת בהבאת קורס **מערכות הפעלה (`20594`)** לרמת שלמות ויזואלית, משחקית ולימודית של 100%.
   - חומרי שאר הקורסים שכבר נבנו (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) נשמרים כמות שהם בבורר הקורסים העליון (אסור למחוק או לשבור אותם!), אך כל העבודה שלך ממוקדת בשדרוג מערכות הפעלה (`20594`).
2. **איך דואולינגו באמת עובד (סוף לבלבול הלשוניות ולווידג'ט ה-AI המפוצל!)**:
   - **אין להציג 4 לשוניות של דמויות בתוך כל כרטיס ואין ליצור ווידג'ט צ'אט צף שמבלבל את המסך!**
   - במקום זאת, בדיוק כמו באפליקציית **Duolingo** המקורית:
     - **המסך הראשי** מציג סרגל עליון נקי (בורר קורס + רצף `🔥` + XP `⚡` + לבבות `❤️`) ומתחתיו את **שביל העיגולים המתפתל** על גבי **רקע עולם מאויר ומונפש ייחודי לכל פרק (10 רקעי עולמות מרהיבים ל-10 הפרקים!)**. כל העיגולים פתוחים גם להתקדמות לפי הסדר וגם לקפיצה חופשית (`Free Jump`).
     - **בתוך כל עיגול** יש מסלול לימוד פשוט, נקי, קל ומרשים של כרטיסים עוקבים (אחד אחרי השני עם פס התקדמות ירוק וברור למעלה וכפתור תלת-ממדי בוהק וגדול למטה):
       - בכל שלב/כרטיס בעיגול **דמות אחת קופצת באנימציית קפיץ חיה מהצד או מלמטה** (פעם אביטל, פעם יאיר, פעם פרופ' יוסי, פעם דינו, ופעם רובוט הקרנל) עם בועת דיבור נקייה והקול הייחודי שלה!
       - **אפס מילים חיצוניות או סלנג מגוחך**: חל איסור מוחלט להכניס ביטויים לא קשורים כמו "זורם זורם", "24/7", או בדיחות מאולצות. העברית חייבת להיות טבעית, בהירה, נעימה ומדויקת אקדמית!
       - **הזרימה הפשוטה בתוך העיגול**: כרטיס הסבר קצר וברור עם גרף/סימולציה מונפשת על רקע `#ffffff` ➔ מיד אחריו סדרת שאלות אמריקאיות ושאלות מגע מונפשות על אותו חומר כדי להבהיר ולחזק את הידע ➔ שילוב אוטומטי של שאלות חזרה מתתי-פרקים קודמים ומהפרקים הקודמים לחיזוק הזיכרון!
3. **עיצוב מובייל בוהק, כפתורי תלת-ממד יפהפיים ו-100% שליטת טאץ' לסמארטפון**:
   - זוהי **אפליקציה לסמארטפון (Touch-First Mobile App)** ולא אתר למחשב!
   - כל הכפתורים חייבים להיות **כפתורי תלת-ממד בוהקים ומודרניים בסגנון Duolingo** (עם שפה תחתונה עבה `border-bottom: 4px solid`, ברק פנימי, פינות עגולות `16px`, ואנימציית שקיעה פיזיקלית בלחיצת אצבע).
   - כל המשחקים והסימולציות חייבים לעבוד ב-100% במגע אצבע אחת (Tap, Swipe, Drag עם היסט אצבע כדי שהאצבע לא תסתיר את האובייקט), ללא שום צורך במקלדת או בעכבר!
   - **מינוח מחייב**: אך ורק **`תהליכונים`** / **`תהליכון`** עבור Threads (0 מופעים של "חוטי ליבה").
   - **משטחי סימולציה לבנים**: כל קנבס, גרף וסימולציה על רקע לבן בוהק (`#ffffff`) גם במצב לילה.

🛠️ **שלב 2 — בניית `wave6_duolingo_os_master_fusion_builder.py` והרכבת `OpenU_Quest_v6_Duolingo_OS_Master_App.html`**:
סקריפט האיחוד שלך חייב להרכיב אפליקציה מלוכדת אחת שבה הכל עובד בהרמוניה מושלמת:
1. **פוקוס מלא על מערכות הפעלה (`20594`) כברירת מחדל בבורר הקורסים העליון, תוך שימור מלא של שאר הקורסים (`20109`, `20474`, `20551`, `20940`, `20905`, `20906`) בבורר הקורסים ללא פגיעה בהם**.
2. **הטמעת העיצוב הבוהק וכפתורי התלת-ממד של סוכן 05 + 10 רקעי העולמות המשתנים של סוכן 06**:
   - כל אחד מ-10 הפרקים בשביל העיגולים הראשי מוצג על גבי רקע העולם המאויר והמונפש שלו (`World 01` עד `World 10`), עם עיגולים תלת-ממדיים בוהקים ופתוחים לקפיצה חופשית (`Free Jump`) או להתקדמות לפי הסדר.
3. **זרימה פשוטה, אחידה ונקייה בתוך כל עיגול (ללא לשוניות מבלבלות וללא ווידג'ט AI צף!)**:
   - בתוך כל עיגול רץ רצף כרטיסי ה-Duolingo הנקי של סוכנים 10–11, מלווה בדמויות הקופצות והקולות הייחודיים של סוכן 07, הגרפים והסימולציות המונפשות על רקע `#ffffff` של סוכנים 08–09, השאלות האמריקאיות המונפשות ומחוללי המבחנים של סוכן 14, ושימור הזיכרון החוצה-פרקים (כך שפרק 1 ממשיך להיות מתורגל גם בפרקים מתקדמים!).
4. **חיבור 10 עיגולי הסיום למשחקי הטאץ' המרהיבים ב-60FPS + שאלות החיזוק של סוכנים 12–13**.

### 📐 נספח הנדסי מחייב — תבניות קוד מוכחות (Duolingo 3D Buttons, Pop-In Characters, Touch Drag Physics & 700-QA Runner):
חובה להטמיע ולהרחיב את תבניות הליבה הבאות בתוך הקוד שלך כדי להבטיח עיצוב בוהק ואחיד ב-100%:

1. **כפתורי תלת-ממד בוהקים בסגנון Duolingo (`Duolingo 3D Tactile Lip Buttons CSS`)**:
```css
.duo-btn-3d {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 12px 24px;
  border-radius: 16px;
  font-family: 'Heebo', 'Rubik', system-ui, sans-serif;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 2px solid transparent;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.08s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.08s ease, filter 0.15s ease;
  position: relative;
}
.duo-btn-3d-green {
  background: linear-gradient(180deg, #61E002 0%, #58CC02 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #46A302, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-blue {
  background: linear-gradient(180deg, #2BD5FF 0%, #1CB0F6 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #1899D6, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-gold {
  background: linear-gradient(180deg, #FFE033 0%, #FFC800 100%);
  color: #0F172A;
  box-shadow: 0 5px 0 #D9A300, inset 0 2px 0 rgba(255, 255, 255, 0.5);
}
.duo-btn-3d-purple {
  background: linear-gradient(180deg, #DCA0FF 0%, #CE82FF 100%);
  color: #FFFFFF;
  box-shadow: 0 5px 0 #A568CC, inset 0 2px 0 rgba(255, 255, 255, 0.35);
}
.duo-btn-3d-option {
  background: #FFFFFF;
  color: #1E293B;
  border: 2px solid #E5E5E5;
  box-shadow: 0 4px 0 #E5E5E5;
  width: 100%;
  justify-content: flex-start;
  text-align: right;
}
.duo-btn-3d-option.selected {
  background: #DDF4FF;
  border-color: #1CB0F6;
  color: #0369A1;
  box-shadow: 0 4px 0 #1CB0F6;
}
.duo-btn-3d-option.correct {
  background: #D7FFB8;
  border-color: #58CC02;
  color: #15803D;
  box-shadow: 0 4px 0 #58CC02;
}
.duo-btn-3d-option.wrong {
  background: #FFDFE0;
  border-color: #FF4B4B;
  color: #B91C1C;
  box-shadow: 0 4px 0 #FF4B4B;
}
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
````

2. **מנוע כניסת דמויות קופצות מכל הכיוונים (`Spring Pop-In Character Keyframes`)**:

```css
@keyframes duoPopFromRight {
  0% { opacity: 0; transform: translate3d(48px, 16px, 0) scale(0.72) rotate(8deg); }
  65% { opacity: 1; transform: translate3d(-6px, -4px, 0) scale(1.06) rotate(-2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromLeft {
  0% { opacity: 0; transform: translate3d(-48px, 16px, 0) scale(0.72) rotate(-8deg); }
  65% { opacity: 1; transform: translate3d(6px, -4px, 0) scale(1.06) rotate(2deg); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
}
@keyframes duoPopFromBottom {
  0% { opacity: 0; transform: translate3d(0, 56px, 0) scale(0.68); }
  70% { opacity: 1; transform: translate3d(0, -8px, 0) scale(1.07); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
```

3. **הנדסת מגע לסמארטפון עם הרמת אובייקט מעל האגודל (`Thumb-Offset Touch Dragging`)**:

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
  canvasEl.style.touchAction = 'none';
  canvasEl.addEventListener('pointerdown', (e) => {
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    activeItem = getHitItem(x, y);
    if (activeItem) {
      canvasEl.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(12);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!activeItem) return;
    const rect = canvasEl.getBoundingClientRect();
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
    onMoveItem(activeItem, x, y);
  });
  canvasEl.addEventListener('pointerup', (e) => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

### 🔬 פרוטוקול "700 סבבי בקרת איכות, אבטחה ושיפור עצמי" (חובה להריץ ב-VM לפני העלאה לדרייב\!):

עליך לכתוב ולהריץ ב-VM סקריפט בדיקה רב-שכבתי ב-Python \+ Node.js \+ Selenium Headless Chromium שמבצע מאות בדיקות אוטומטיות ב-10 סבבים:

1. **סבב תחביר ואבטחה (Syntax & OWASP Security Gate)**: הרצת `node --check` ו-`json.loads()`, סריקה סטטית שמוודאת `0` פרצות XSS, `0` קריאות `eval()` מסוכנות, ו-`0` תלויות חיצוניות פגיעות או קישורים שבורים.  
2. **סבב ניקיון שפה ומינוח (Clean Hebrew & Terminology Gate)**: בדיקה אוטומטית שיש `0` מופעים של "חוטי ליבה" / "חוט ליבה" (100% `תהליכונים`), ו-`0` מופעים של סלנג מיותר ("זורם זורם", "24/7" וכדומה).  
3. **סבב בידוד כיווניות RTL/LTR (BiDi Isolation Gate)**: אימות שכל קוד, נוסחה ומונח באנגלית עטופים ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.  
4. **סבב בדיקת רינדור ויזואלית ב-Headless Chromium על 5 רזולוציות מובייל (`360x800`, `390x844`, `412x915`, `768x1024`, ומצב לילה)**: וידוא תכנותי ש-`scrollWidth <= clientWidth` (0 גלילה אופקית\!).  
5. **סבב בדיקת עיצוב כפתורי תלת-ממד, רקעים ואנימציות**: בדיקת `getComputedStyle` שמוודאת שהכפתורים, העיגולים, הדמויות הקופצות והרקעים המשתנים מרונדרים היטב ושהסימולציות על רקע `rgb(255, 255, 255)` (`#ffffff`).  
6. **סבב בדיקת מגע (Touch-First Monkey Test)**: סימולציית אירועי `pointerdown` / `touchstart` על העיגולים, כרטיסי הלימוד, השאלות האמריקאיות ומשחקי הסיום — עם `0` שגיאות ב-`console.error` ו-`pageerror`.  
7. **סבב העשרה עצמית ("מה עוד אפשר להוסיף ולשפר?")**: לאחר שכל הבדיקות עוברות, בצע לפחות 3 סבבי ליטוש נוספים להוספת עוד פרטים גרפיים, עוד אנימציות מיקרו, עוד שאלות חיזוק ועוד ליטוש קוד לפני העלאה ל-Google Drive\!

📤 **שלב 3 — הרצת מנוע 700 הבדיקות של סוכן 04 והעלאה לדרייב**:

1. הרץ את סקריפט ה-QA והאבטחה (`vm_700_qa_and_security_auditor_toolkit.py`) ב-Headless Chromium על האפליקציה המאוחדת וייצר את `WAVE6_700_CHECKS_VISUAL_AND_SECURITY_REPORT.json`.  
2. העלה באמצעות `drive:create_file` גם לתיקיית גל 6 (`parent_id="1d6ccSJOxf0Hjc7C8b-Vevyyzrsuh1yiJ"`) **וגם לתיקיית שלב 3 (`parent_id="1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S"`)**:  
   - `OpenU_Quest_v6_Duolingo_OS_Master_App.html` (`mime_type="application/octet-stream"`)  
   - `OpenU_Quest_v6_Duolingo_Master_Release.zip` (`mime_type="application/zip"`)  
   - `WAVE6_700_CHECKS_VISUAL_AND_SECURITY_REPORT.json` (`mime_type="application/json"`)  
   - `wave6_duolingo_os_master_fusion_builder.py` (`mime_type="text/x-python"`)  
3. אמת עם `drive:search_files` שהקבצים עלו והצג את `OpenU_Quest_v6_Duolingo_OS_Master_App.html` ב-Canvas באמצעות `google:show_file`.

```

```

