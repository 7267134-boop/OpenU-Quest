# 🎮 אנציקלופדיית העל להנדסת קוד מובייל, מנועי משחקי טאץ' 60FPS וסימולציות אינטראקטיביות (`03_Global_Code_And_Touch_Game_Engines_Encyclopedia.md`)

**פרויקט:** OpenU Quest — גל 6 (Wave 6 Global Skills & Duolingo Visual Overhaul)  
**סוכן אחראי:** סוכן 03 (Global Mobile Code Architecture, Touch Game Engines & Interactive Simulations Skill Researcher)  
**תוצרים נלווים בתיקיית גל 6 ובתיקיית ידע כללי:**

- סקיל מערכת שמור: `mobile-touch-game-and-simulation-engine`  
- ערכת כלים ל-VM בפייתון: `vm_clean_code_and_touch_engine_toolkit.py`  
- מודול JS להטמעה חיה: `global_touch_code_engine_skill_pack.module.js` (`window.OpenU.TouchEngineKit`)  
- אפליקציית דמו ואימות אינטראקטיבית: `touch_engine_toolkit_showcase.html`

---

## 1\. ארכיטקטורת מובייל וטאץ' ברמת אולפן (`Mobile-First Touch & Gesture Engineering`)

בהתבסס על מחקר מעמיק של מנועי הגרפיקה והפיזיקה המובילים ב-GitHub ([PixiJS](https://github.com/pixijs/pixijs), [Matter.js](https://github.com/liabru/matter-js), [OS-Algorithm-Visualizer](https://github.com/amulyavarshney/OS-Algorithm-Visualizer/blob/main/Process%20Scheduling/README.md) ו-[ZzFX](https://github.com/KilledByAPixel/ZzFX)), בנינו ארכיטקטורת טאץ' אחידה שפועלת ב-60FPS על סמארטפונים וטאבלטים ללא שום תלות במקלדת פיזית:

| רכיב ליבה ב-`window.OpenU.TouchEngineKit` | בעיה הנדסית במובייל | הפתרון האלגוריתמי המוטמע | שער אימות (Verification Gate) |
| :---- | :---- | :---- | :---- |
| **גרירה עם היסט אגודל (`Thumb-Offset Touch Dragging`)** | בעת גרירת תהליכון או וקטור על מסך מגע, האגודל של הסטודנט מסתיר את האובייקט הנגרר. | החלת היסט אנכי קבוע `<span dir="ltr" style="unicode-bidi: isolate;">THUMB_OFFSET_Y = -36</span>` המרים את האובייקט 36 פיקסלים מעל נקודת המגע בזמן `<span dir="ltr" style="unicode-bidi: isolate;">pointermove</span>`. | בדיקת קואורדינטות ב-`TouchPhysicsAndMagneticSnapOracle` ואימות ויזואלי ב-Chromium. |
| **אירועי מצביע מאוחדים (`Unified Pointer Events`)** | פיצול מסורבל בין אירועי עכבר (`mousedown`) לאירועי מגע (`touchstart`) ואיבוד מעקב ביציאה מגבולות הקנבס. | שימוש ב-`<span dir="ltr" style="unicode-bidi: isolate;">pointerdown</span>`, `<span dir="ltr" style="unicode-bidi: isolate;">pointermove</span>`, `<span dir="ltr" style="unicode-bidi: isolate;">pointerup</span>` עם `<span dir="ltr" style="unicode-bidi: isolate;">setPointerCapture(e.pointerId)</span>` ו-`<span dir="ltr" style="unicode-bidi: isolate;">touch-action: none</span>`. | סימולציית `PointerEvent` אוטומטית ב-Selenium Headless Chromium עם 0 שגיאות קונסול. |
| **פיזיקת קפיצים ואזורי מיגנוט (`Magnetic Snap & Spring-Damper`)** | תחושת UI נוקשה ורובוטית בעת שחרור אובייקט בתיבת יעד. | חישוב כוח קפיץ מרוסן `<span dir="ltr" style="unicode-bidi: isolate;">F = -k(x - x_target) - c·v</span>` (\$k=190, c=19\$) עם לכידה מגנטית ברדיוס 68px ופיצוץ חלקיקים ב-60FPS. | התכנסות חלקה למרכז תיבת היעד או חזרה קפיצית לעמדת המוצא (`homeX, homeY`). |
| **משטח סימולציה לבן קשיח (`#ffffff White Surface`)** | איבוד ניגודיות של גרפים, חיצים וטבלאות תזמון תהליכונים במצב לילה (`night`). | אכיפת `<span dir="ltr" style="unicode-bidi: isolate;">background-color: #ffffff !important; color: #0f172a !important</span>` על כל קנבס, SVG וסימולציה בכל מצבי התצוגה. | בדיקת `getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)'` במצב יום ולילה. |

---

## 2\. כפתורי תלת-ממד בוהקים בסגנון Duolingo ואנימציות כניסה קפיציות (`3D Tactile UI & Spring Pop-In`)

כל כפתור פעולה וכל מסיח בשאלה אמריקאית מעוצבים עם שפה תחתונה תלת-ממדית (`box-shadow: 0 5px 0 ...`) ששוקעת בלחיצה (`transform: translateY(4px)`), בליווי אנימציות כניסה קפיציות (`duoPopFromRight`, `duoPopFromLeft`, `duoPopFromBottom`) לדמויות המנטורים ולמשובים:

- **`.duo-btn-3d-green`**: כפתור אישור והתקדמות ראשי (`#58CC02` עם שפה `#46A302`).  
- **`.duo-btn-3d-blue`**: כפתור סימולציה ופעולה משנית (`#1CB0F6` עם שפה `#1899D6`).  
- **`.duo-btn-3d-gold`**: כפתור עיגול סיום פרק ובוס (`#FFC800` עם שפה `#D9A300`).  
- **`.duo-btn-3d-purple`**: כפתור חיזוק זיכרון FSRS (`#CE82FF` עם שפה `#A568CC`).  
- **`.duo-btn-3d-option`**: כרטיס מסיח אינטראקטיבי עם מצבי `.selected`, `.correct` ו-`.wrong`.

---

## 3\. סינתזת סאונד פרוצדורלית (`Web Audio API / ZzFX`) וניקוי משאבים הרמטי (`Zero-Leak Lifecycle`)

בהשראת מנוע הקול הזעיר [ZzFX של Frank Force (`KilledByAPixel`)](https://github.com/KilledByAPixel/ZzFX), המודול `ProceduralAudioSynth` מפיק אפקטים קוליים עשירים (`pickup`, `snap`, `correct`, `wrong`, `bounce`) בזמן אמת באמצעות מתנדי `AudioContext` ומעטפות הגבר אקספוננציאליות — באפס קובצי MP3/WAV חיצוניים:

1. **אתחול עצל בטוח למובייל (`Lazy Gesture Init`)**: הקשר האודיו נוצר ומתחדש (`resume()`) אך ורק בתוך מחווה ישירה של המשתמש (`pointerdown` / `click`).  
2. **רישום וניקוי דטרמיניסטי (`LifecycleRegistry`)**: כל קריאה ל-`requestAnimationFrame`, כל טיימר וכל מאזין אירועים (`AbortController`) נרשמים במבנה מרכזי ומתנקים אוטומטית ב-100% בעת יציאה מעיגול או החלפת מסך (`cleanupAll()`).