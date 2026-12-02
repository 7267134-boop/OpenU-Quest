# 01 — אנציקלופדיית הסקילים העולמית לעיצוב UI/UX, כפתורי תלת-ממד ואנימציות מובייל (Wave 6 Global Design & Animation Meta-Skill)

מסמך זה מרכז את ממצאי מחקר העומק ב-GitHub, ביקורת האבטחה המחמירה (OWASP Front-End & Supply-Chain Audit), מתודולוגיות העיצוב של Duolingo, והמימוש המלא של מערכת העיצוב והאנימציה של **OpenU Quest** (סוכן 01 — גל 6). המסמך מרחיב את [ספר 2 — אנציקלופדיית 300 הסקילים ושיטות העבודה](https://docs.google.com/document/d/10DzJaI2kiTU17dxnOq63vAgyEDBwQDFC1_IMAGKi6x4/edit) ואת [ספר 3 — ספר היכולות המפתיעות ויצירה פרוצדורלית בקוד](https://docs.google.com/document/d/16lI7ztLQYTxtDKut7FrhiFLij000Sf_uvcUrp5ahQMM/edit) מתוך תיקיית [ידע כללי](https://drive.google.com/drive/folders/16jwyHcaVsP4vL1KWGuP5arCb2StAAsH8).

## 1\. סקירת מאגרי הסקילים ופרויקטי הקוד הפתוח שנחקרו ואומתו ב-GitHub

| מאגר / פרויקט | תחום התמחות | ממצאי ארכיטקטורה וטכניקות שחולצו | דירוג אבטחה ויישום ב-OpenU Quest |
| :---- | :---- | :---- | :---- |
| [freshtechbro/claudedesignskills](https://github.com/freshtechbro/claudedesignskills) | 22 סקילים ו-5 חבילות לעיצוב תלת-ממד, WebGL, GSAP ו-Motion | חלוקה מודולרית ל-core-3d-animation, animation-components ו-authoring-motion עם סקריפטי Python stdlib בלבד | אומת — תבניות הסקילים אומצו לסקיל המערכת elite-mobile-ui-and-duolingo-animation |
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ([README](https://github.com/VoltAgent/awesome-agent-skills/blob/main/README.md)) | אינדקס סקילים אוניברסלי לסוכני קוד | סטנדרט Progressive Disclosure: טעינת הוראות ממוקדות עם אימות דטרמיניסטי | אומת — שולב במבנה SKILL.md ובעצי הבדיקות ב-VM |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) ([Releases](https://github.com/addyosmani/agent-skills/releases)) | הנדסת תוכנה ברמת ייצור (Spec-First & TDD) | כתיבת מפרט מחייב לפני קוד ואימות אוטומטי רב-שלבי לפני מסירה | אומת — מיושם בסקריפט 7 סבבי ה-QA ב-Headless Chromium |
| [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) ([Releases](https://github.com/alirezarezvani/claude-skills/releases)) | 410 סקילים להנדסה, מוצר ובקרת איכות | תבניות ביקורת תאימות ואבטחת קוד (IEC 62304 / CRA) | אומת — שולב בסורק ה-OWASP הסטטי בפייתון |
| [sanidhyy/duolingo-clone](https://github.com/sanidhyy/duolingo-clone) (Lingo — [README](https://github.com/sanidhyy/duolingo-clone/blob/main/README.md)) | ארכיטקטורת ממשק Duolingo מלאה | שביל עיגולים מתפתל, סרגל עליון מאוחד (לבבות, רצף, XP) וכפתורי תלת-ממד | אומת — הומר למימוש 100% Vanilla CSS/JS ללא תלויות שרת |
| [Sandipan006/react-native-3d-animated-buttons](https://github.com/Sandipan006/react-native-3d-animated-buttons) ([מאמר](https://medium.com/@sandipanhiru/from-idea-to-npm-react-native-3d-animated-buttons-8f9287676bc1)) | כפתורי תלת-ממד עם שפה תחתונה (Tactile Lip) ומשוב מגע | הפרדת שכבת הפנים העליונה משכבת השפה התחתונה וירידה של 4px בעת לחיצה עם משוב רטט | אומת — הוטמע במחלקות .duo-btn-3d |
| [Motion.dev](https://motion.dev/docs/spring) & [Anime.js](https://animejs.com/documentation/easings/spring) & [Spanda](https://github.com/aarambh-darshan/spanda/blob/main/ARCHITECTURE.md) | מתמטיקת קפיץ (Damped Harmonic Oscillator) | פתרון משוואת אוסצילטור הרמוני מרוסן (stiffness, damping, mass) והמרתו ל-WAAPI / CSS linear() | אומת — מומש ישירות במנוע הפיזיקה בפייתון וב-JS עם 0 תלויות |
| [catdad/canvas-confetti](https://github.com/catdad/canvas-confetti) & [pixijs/pixijs](https://github.com/pixijs/pixijs) & [rive-app/awesome-rive](https://github.com/rive-app/awesome-rive) | מנועי חלקיקים וגרפיקה ב-60FPS | רסטריזציה מוקדמת של צורות וניהול מבוקר של לולאת requestAnimationFrame | אומת — מומש במנוע ConfettiBurstEngine עם ניקוי משאבים אוטומטי |
| [airbnb/lottie-web](https://github.com/airbnb/lottie-web) ([Issue \#2828](https://github.com/airbnb/lottie-web/issues/2828), [Issue \#3196](https://github.com/airbnb/lottie-web/issues/3196), [CertiK](https://www.certik.com/blog/lottie-file-incidents-case-studies-of-third-party-supply-chain-risks)) | נגן אנימציות JSON | **ממצא אבטחה חמור**: הרצת ביטויים דרך eval() ב-ExpressionManager.js ופרצת שרשרת אספקה ב-@lottiefiles/lottie-player | **נחסם לחלוטין\!** הוחלף במכונת מצבים טהורה ב-WAAPI \+ SVG/Canvas ללא eval() |

## 2\. ביקורת אבטחה כירורגית (Security & Supply-Chain Audit)

במסגרת בדיקת האבטחה (בהתאם למחקר [CertiK על מתקפות Lottie](https://www.certik.com/blog/lottie-file-incidents-case-studies-of-third-party-supply-chain-risks) ולדיווחי הפגיעויות ב-[airbnb/lottie-web \#2828](https://github.com/airbnb/lottie-web/issues/2828) ו-[\#3196](https://github.com/airbnb/lottie-web/issues/3196)), הוגדרו 4 כללי ברזל שאוכפים סקריפט הבדיקה `vm_design_and_animation_toolkit.py` וערכת ה-QA:

1. **אפס שימוש ב-eval() או ב-new Function()**: מנועי אנימציה חיצוניים המפענחים ביטויים מתוך קובצי JSON חושפים את האפליקציה ל-DOM XSS. כל האנימציות ב-OpenU Quest מבוססות על נוסחאות מתמטיות סגורות (DHO / RK4) ו-Web Animations API.  
2. **אפס תלויות CDN חיצוניות בזמן ריצה**: כל קובצי ה-CSS, ה-JS ומדבקות הדמויות בפורמט RGBA Base64 מוטמעים ישירות בקובץ היעד ופועלים ב-100% אופליין.  
3. **ניקוי משאבים דטרמיניסטי**: כל לולאת requestAnimationFrame או טיימר מנוהלים ומבוטלים מיד במעבר מסך, כדי למנוע דליפות זיכרון או חסימת תהליכונים במכשירים ניידים.  
4. **בידוד כיווניות (BiDi Isolation) ונגישות WCAG AAA**: כל ביטוי קוד ומונח באנגלית עטוף ב-\`dir="ltr" style="unicode-bidi: isolate;"\`, וכל משטחי הסימולציה והקנבס שומרים על רקע לבן בוהק (\`\#ffffff\`) גם במצב לילה.

## 3\. מתמטיקת קפיץ (Spring Physics: DHO vs RK4) והנדסת מגע לסמארטפון

משוואת האוסצילטור ההרמוני המרוסן עבור קפיץ בעל קשיחות \$k\$, ריסון \$c\$ ומסה \$m\$ היא:

\$\$m \\frac{d^2 x}{dt^2} \+ c \\frac{dx}{dt} \+ k (x \- 1\) \= 0, \\quad \\omega\_0 \= \\sqrt{\\frac{k}{m}}, \\quad \\zeta \= \\frac{c}{2\\sqrt{k m}}\$\$

עבור ריסון תת-קריטי (\$\\zeta \< 1\$, המעניק את תחושת ה-Overshoot החיה של Duolingo), הפתרון האנליטי המדויק הוא:

\$\$x(t) \= 1 \- e^{-\\zeta \\omega\_0 t} \\left( \\cos(\\omega\_d t) \+ \\frac{\\zeta \\omega\_0}{\\omega\_d} \\sin(\\omega\_d t) \\right), \\quad \\omega\_d \= \\omega\_0 \\sqrt{1 \- \\zeta^2}\$\$

הכלי `vm_design_and_animation_toolkit.py` מאמת פתרון זה באמצעות אינטגרטור Runge-Kutta מסדר רביעי (RK4) בדיוק של \$\\Delta \< 10^{-4}\$ ומייצר ממנו אוטומטית עקומות CSS \`linear(...)\` ומערכי Keyframes עבור \`element.animate()\`.

### תבנית כפתורי תלת-ממד (Duolingo 3D Tactile Lip Buttons)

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
.duo-btn-3d:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2) !important;
}
```

### תבנית גרירת מגע עם היסט אגודל (Thumb-Offset Touch Dragging: \-36px)

```js
function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
  let activeItem = null;
  const THUMB_OFFSET_Y = -36;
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
  canvasEl.addEventListener('pointerup', () => {
    if (!activeItem) return;
    onDropItem(activeItem);
    activeItem = null;
  });
}
```

