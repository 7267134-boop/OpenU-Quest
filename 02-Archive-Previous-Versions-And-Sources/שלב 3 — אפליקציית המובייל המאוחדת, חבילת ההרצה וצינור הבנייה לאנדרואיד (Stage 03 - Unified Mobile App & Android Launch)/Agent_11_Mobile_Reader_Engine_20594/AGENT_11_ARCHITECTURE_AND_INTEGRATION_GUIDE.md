# OpenU Quest — Agent 11: MobileReaderEngine & ReadingTimeCalculator (v2.0)

מסמך אינטגרציה וארכיטקטורה עבור תוצרי סוכן 11 בקורס **מערכות הפעלה (20594)**, מאוחסן תחת שלב 3 ב-Google Drive.

## 1\. קובצי התוצר בתיקייה זו

1. **`mobile_reader_engine.module.js`** — מודול ES6 עצמאי לשימוש באפליקציית האנדרואיד (`Capacitor` / `Vite`) ובמעטפת המאוחדת של סוכן 15 (`MasterAppAssembler`).  
2. **`mobile_reader_demo.html`** — אפליקציית הדגמה אינטראקטיבית עצמאית (`Standalone HTML5`), הכוללת את כל 61 תתי-הפרקים (`1.1` עד `10.7`), 321 כרטיסיות FSRS, 116 שאלות מבחן, 10 דיאגרמות SVG לבנות (`#ffffff`) ו-10 משחקי סיום פרק (`F01`–`F10`).  
3. **`mobile_reader_content_20594.bundle.json`** — חבילת התוכן המופרדת (Data-Driven JSON) הכוללת את כל 61 תתי-הפרקים ב-3 מצבי לימוד (`eyeLevelHtml`, `formalHtml`, `summaryCheatSheetHtml`) \+ 61 מיקרו-סימולציות \+ 10 משחקי סיום פרק.

## 2\. רכיבי הליבה במודול (`mobile_reader_engine.module.js`)

- **`ReadingTimeCalculator`**: מחשב זמן קריאה מתמטי אמיתי לכל תת-פרק (וגם למצב התצוגה הפעיל) לפי הנוסחה: \$\$\\text{ReadSeconds} \= \\left\\lceil \\frac{\\text{HebrewWords}}{3.0} \+ \\frac{\\text{TechnicalEnglishTerms}}{1.8} \+ (\\text{CodeLinesOrFormulas} \\times 8\) \+ (\\text{InteractiveSimSteps} \\times 12\) \\right\\rceil\$\$  
- **`TerminologyAndBidiGuard`**: אוכף את המינוח העברי התקני (**תהליכונים** עבור Threads), מסיר הפניות חיצוניות לספר הקורס, מגן על נוסחאות KaTeX (`$$...$$`, `$...$`), ומבודד מונחים טכניים באנגלית ב-`<bdi dir="ltr">` (`unicode-bidi: isolate`) למניעת היפוך סוגריים.  
- **`ResponsiveTableConverter`**: ממיר אוטומטית כל טבלת HTML רחבה לכרטיסי השוואה אנכיים (`mobile-comparison-card`) ללא גלילה אופקית בסמארטפון.  
- **`MobileReaderEngine`**:  
  - פס התקדמות קריאה דביק בראש המסך עם חישוב זמן נותר בזמן אמת.  
  - שורת 3 מצבי לימוד קומפקטית בשורה אחת (`🌱 בגובה העיניים` / `📐 פורמלי ומדויק` / `⚡ תמצית למבחן`).  
  - מיקרו-סימולציות על רקע לבן טהור (`#ffffff`) עם כפתורי צעדים עגולים (`1..N`) וללא באג צעד 1 ריק.  
  - תרגול בזק מובנה לכל תת-פרק (כרטיסיות FSRS \+ שאלות מבחן אמיתיות).  
  - סימניות, הערות אישיות ומתג גישה חופשית מול מסלול מודרך (`freeRoamMode`).  
  - משחקי סיום פרק (`F01`–`F10`) במתכונת State Machine בת 3 גלים ללא שאלות אמריקאיות.