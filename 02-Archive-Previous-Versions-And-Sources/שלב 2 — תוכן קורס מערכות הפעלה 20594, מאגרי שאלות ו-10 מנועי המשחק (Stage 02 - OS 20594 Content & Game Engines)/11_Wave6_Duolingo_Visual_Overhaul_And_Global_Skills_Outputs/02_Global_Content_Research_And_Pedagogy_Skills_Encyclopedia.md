# 📚 אנציקלופדיית העל לחקר תוכן אקדמי, הנדסה פדגוגית ואלגוריתמי שינון מרווח (`02_Global_Content_Research_And_Pedagogy_Skills_Encyclopedia.md`)

**פרויקט:** OpenU Quest — גל 6 (Wave 6 Global Skills & Duolingo Visual Overhaul)  
**סוכן אחראי:** סוכן 02 (Global Academic Content Research, Pedagogical Structuring & Cognitive Memory Skill Researcher)  
**תוצרים נלווים בתיקיית גל 6 ובתיקיית ידע כללי:**
- סקיל מערכת שמור: `academic-content-extractor-and-fsrs-pedagogy`
- ערכת כלים ל-VM בפייתון: `vm_content_pedagogy_extractor_toolkit.py`
- מודול JS להטמעה חיה: `global_pedagogy_and_fsrs_skill_pack.module.js` (`window.OpenU.GlobalPedagogyAndFSRS`)
- אפליקציית דמו ואימות אינטראקטיבית: `pedagogy_and_fsrs_toolkit_showcase.html`

---

## 1. מתודולוגיית חילוץ ומיפוי 100% מחומר קורס אקדמי (`Academic PDF/HTML/Exam Parsing Pipeline`)

כדי להפוך קורס אוניברסיטאי עמוס (ספרי קורס, מדריכי למידה, ממ"נים ו-25+ מועדי בחינות) למסלול עיגולי [Duolingo](https://www.duolingo.com/courses) ו-[Brilliant](https://brilliant.org/) שאינו משמיט אף הגדרה, משפט או מקרה קצה, אנו מפעילים ב-VM צינור עיבוד דטרמיניסטי בן 4 שכבות:

| שכבה | כלי ליבה ב-VM (Python 3) | תפקיד הנדסי ופדגוגי | שער אימות (Verification Gate) |
| :--- | :--- | :--- | :--- |
| **שכבה 1: חילוץ טקסט וטבלאות** | `<span dir="ltr" style="unicode-bidi: isolate;">pdfplumber</span>`, `<span dir="ltr" style="unicode-bidi: isolate;">pypdf</span>`, `<span dir="ltr" style="unicode-bidi: isolate;">pypdfium2</span>` | חילוץ טקסט וטבלאות מקובצי PDF תוך שמירה על סדר עמודות, נוסחאות ומספרי משפטים, ורינדור דפים סרוקים לבדיקה ויזואלית. | אימות 0 היפוכי עברית ו-100% חילוץ של כל מספרי היחידות והמשפטים. |
| **שכבה 2: ניתוח עצי DOM של סיכומים** | `<span dir="ltr" style="unicode-bidi: isolate;">BeautifulSoup4</span>`, `<span dir="ltr" style="unicode-bidi: isolate;">lxml</span>` | פירוק אתרי סיכום ופורטלי מבחנים קיימים (`exams.html`, `american.html`, `profs.html`) ליחידות אטומיות: הגדרות, למות, משפטים, הוכחות ושאלות. | אימות התאמה דו-כיוונית מול סילבוס הקורס הפעיל. |
| **שכבה 3: אינדוקס לקסיקלי <span dir="ltr" style="unicode-bidi: isolate;">BM25</span> וגרף תלויות (<span dir="ltr" style="unicode-bidi: isolate;">DAG</span>)** | `<span dir="ltr" style="unicode-bidi: isolate;">AcademicBM25AndConceptGraph</span>` | בניית אינדקס <span dir="ltr" style="unicode-bidi: isolate;">BM25</span> מקומי ($\text{k}_1=1.5, b=0.75$) וגרף תלויות מושגים (<span dir="ltr" style="unicode-bidi: isolate;">Concept Dependency DAG</span>) המוודא שאף מושג לא מופיע לפני שהוגדרו כל מושגי הקדם שלו. | בדיקת מיון טופולוגי (`validTopologicalOrder == True`) על סדר העיגולים. |
| **שכבה 4: חישוב זמני קריאה ומיקרו-ביסים** | `<span dir="ltr" style="unicode-bidi: isolate;">PedagogicalReadingTimeEstimator</span>` | חלוקת כל תת-פרק לביסים של 60–90 שניות (לפי קצב 150 מילים/דקה בעברית, 90 מונחים טכניים/דקה באנגלית, 12 שניות לנוסחה ו-15 שניות לצעד סימולציה). | כל ביס נושא תגית זמן קריאה מדויקת ומחובר לצעד סימולציה חי על משטח `#ffffff`. |

---

## 2. מתודולוגיית 4 הקולות הפדגוגיים וסימולציית המשטח הלבן (`#ffffff`)

כל ביס בתוך עיגול תת-פרק מציג את אותו מושג אקדמי דרך 4 זוויות משלימות שמפעילות קידוד כפול (<span dir="ltr" style="unicode-bidi: isolate;">Dual Coding</span>) ומונעות עומס קוגניטיבי:

1. **🌸 אביטל (הסבר בגובה העיניים ומודל מנטלי חי)**: פותחת בשאלה "למה בכלל המציאו את המנגנון הזה ואיזו בעיה אמיתית הוא פותר?", בשפה בהירה, טבעית ומדויקת ללא סלנג מלאכותי.
2. **⚡ יאיר (אלגוריתם פרקטי ומתכון פתרון למבחן)**: מציג תרשים זרימה מעשי שלב-אחר-שלב לפתרון שאלות בחינה וממ"ן, כולל זיהוי מוקדם של מלכודות ניקוד נפוצות (למשל הבחנה בין החלפת הקשר של **תהליכונים** לבין תהליכים).
3. **🎓 פרופ' יוסי (ניסוח פורמלי, משפטים ודגשי בודקים)**: מנסח את ההגדרה המתמטית/הנדסית המדויקת, תנאי הפתיחה של המשפט וצעדי ההוכחה כפי שנדרש בבחינות האוניברסיטה הפתוחה.
4. **🦖 דינו (עוגן זיכרון ויזואלי ואינווריאנט)**: משפט מפתח חד או אנלוגיה ויזואלית שקופצת בזמן המבחן.
5. **🔬 סימולציה אינטראקטיבית על משטח לבן (`#ffffff`)**: כל ביס מסונכרן עם מעבדה חיה על רקע לבן בוהק (`background-color: #ffffff !important; color: #0f172a !important`) גם במצב יום וגם במצב לילה, שבה הסטודנט משנה פרמטרים ורואה את המשפט פועל מול עיניו.

---

## 3. המתמטיקה המלאה של אלגוריתם השינון המרווח `FSRS v4.5 / v5` (`open-spaced-repetition`)

בהתבסס על מחקרי ה-Benchmark של [Open Spaced Repetition (`awesome-fsrs` Wiki)](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm), [`ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) ו-[`py-fsrs`](https://github.com/open-spaced-repetition/py-fsrs), מודל הזיכרון שלנו מבוסס על ארכיטקטורת <span dir="ltr" style="unicode-bidi: isolate;">DSR (Difficulty, Stability, Retrievability)</span> עם 19 המשקולות האופטימליות של <span dir="ltr" style="unicode-bidi: isolate;">FSRS-5</span>:

```json
[0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621]
```

### 3.1 משוואות הליבה הממומשות בערכת הכלים שלנו

1. **עקומת השכחה מסוג Power-Law (<span dir="ltr" style="unicode-bidi: isolate;">Retrievability</span>)**:
   הסבירות $R(t, S)$ לשלוף מושג מהזיכרון בחלוף $t$ ימים מהחזרה האחרונה, כאשר היציבות היא $S$ (המרווח בימים שבו $R = 90\%$):
   $$R(t, S) = \left(1 + \frac{19}{81} \cdot \frac{t}{S}\right)^{-0.5}$$
2. **חישוב המרווח האופטימלי הבא (<span dir="ltr" style="unicode-bidi: isolate;">Next Interval</span>)** עבור סף שימור מבוקש $r$ (לרוב $r = 0.90$):
   $$I(r, S) = \frac{81}{19} \cdot S \cdot \left(r^{-2} - 1\right)$$
3. **קושי התחלתי ויציבות התחלתית (<span dir="ltr" style="unicode-bidi: isolate;">Initial State</span>)** לאחר הדירוג הראשון $G \in \{1\text{ (Again)}, 2\text{ (Hard)}, 3\text{ (Good)}, 4\text{ (Easy)}\}$:
   $$S_0(G) = w_{G-1}, \qquad D_0(G) = \text{clamp}\left(w_4 - e^{w_5 \cdot (G - 1)} + 1,\; 1,\; 10\right)$$
4. **עדכון קושי עם ריסון לינארי ונסיגה לממוצע (<span dir="ltr" style="unicode-bidi: isolate;">Mean Reversion to</span> $D_0(4)$)**:
   $$\Delta D(G) = -w_6 \cdot (G - 3), \qquad D' = D + \Delta D \cdot \frac{10 - D}{9}, \qquad D'' = w_7 \cdot D_0(4) + (1 - w_7) \cdot D'$$
5. **עדכון יציבות בחזרה באותו יום (<span dir="ltr" style="unicode-bidi: isolate;">FSRS-5 Same-Day Review</span>)**:
   $$S'(S, G) = S \cdot e^{w_{17} \cdot (G - 3 + w_{18})}$$
6. **עדכון יציבות לאחר שליפה מוצלחת ($G \in \{2, 3, 4\}$) ולאחר שכחה ($G = 1$)**:
   $$S'_r(D, S, R, G) = S \cdot \left(1 + e^{w_8} \cdot (11 - D) \cdot S^{-w_9} \cdot \left(e^{w_{10}(1 - R)} - 1\right) \cdot H(G) \cdot E(G)\right)$$
   $$S'_f(D, S, R) = \min\left(S,\; w_{11} \cdot D^{-w_{12}} \cdot \left((S + 1)^{w_{13}} - 1\right) \cdot e^{w_{14}(1 - R)}\right)$$

---

## 4. הנדסת שאלות ציר אבחנתיות (`Diagnostic Hinge Questions`) ומסיחים מבוססי תפיסות שגויות

בהשראת מחקרי ההערכה המעצבת ([Hinge Question Designer](https://mcpmarket.com/tools/skills/hinge-question-designer-1) ו-[The Diagnostic Probe](https://edukatepunggol.com/2026/09/10/how-tuition-works-diagnostic-probe/)), שאלה אמריקאית איכותית אינה "מבחן ניחושים", אלא מכשיר רנטגן קוגניטיבי:

- **איסור מוחלט על הגעה לתשובה הנכונה מתוך היגיון שגוי**: הנתונים המספריים בשאלה נבחרים כך שטעות נפוצה (למשל שכחת הכפלה בנגזרת פנימית או בלבול בין תהליכונים לתהליכים) תוביל ישירות לאחד המסיחים הספציפיים ולא לתשובה הנכונה במקרה.
- **מיפוי מפורש של כל מסיח לתפיסה שגויה (`misconceptionTag`)**: כל אחד מ-3 המסיחים השגויים מייצג שגיאת חשיבה אמיתית המתועדת במבחני האוניברסיטה הפתוחה.
- **משוב דו-שכבתי מיידי + תור תיקון חי (`HotRetryQueue`)**: בחירה במסיח שגוי פותחת מיד מגירת תיקון המסבירה (א) איזו הנחה שגויה הובילה לבחירה זו, ו-(ב) כיצד נראית שרשרת ההסקה הנכונה, ומכניסה את השאלה ל-`HotRetryQueue` לסבב וידוא חוזר לפני סיום העיגול.

---

## 5. אבטחת מידע, סניטציה ובידוד כיווניות (`Security & BiDi Isolation`)

1. **מניעת XSS ו-DOM Injection**: הפונקציה `sanitize_html_text_nodes` ב-`vm_content_pedagogy_extractor_toolkit.py` מקודדת כל תו `<` או `>` חשוף בתוך צומתי טקסט ל-`&lt;` ו-`&gt;`, ואוכפת 0 שימוש ב-`eval()` או `new Function()`.
2. **מניעת ReDoS**: כל הביטויים הרגולריים בערכת הכלים תחומים באורכם (`{1,500}`, `{2,40}`) ללא כימות מקונן.
3. **בידוד דו-כיווני (`BiDi Isolation`)**: כל נוסחה מתמטית, שם אוגר, פקודת מערכת או מונח באנגלית עטוף ב-`<span dir="ltr" style="unicode-bidi: isolate;">...</span>`.
4. **אכיפת מינוח עברי תקני**: בדיקה אוטומטית מוודאת שימוש של 100% במונח **`תהליכונים`** עבור Threads (ו-0 מופעים של תרגומים שגויים או סלנג).
