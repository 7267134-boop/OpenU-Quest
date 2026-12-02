הפעולה בוצעה בהצלחה

### 

מיני-משחק חילוץ מגן (Smart Shield Recovery)

ב-OpenU Quest לעולם לא חוסמים לומד\! השב נכון על שאלת החילוץ המהירה למילוי 5/5 לבבות:

איזה רכיב חומרה מתרגם כתובת וירטואלית לכתובת פיזית בזמן ריצה?  
מקור: תיקייה 01 — מנגנון Smart Hearts ללא Paywall מלא 5/5 לבבות מיד

OQ

# 

OpenU Quest — תיקייה 00: מעטפת העל ומרכז הפיקוד המאוחד

Folder 00 Master Shell v1.0 \$0 Zero-Cost Architecture  
אינטגרציה מלאה של תיקיות 00–06 • קורס מערכות הפעלה (20594) ושאר קורסי האו"פ בתיקיית [mega בדרייב](https://drive.google.com/drive/folders/11TaA1L90p5Costdq1iybDxpL-5IsVbYa)

14 ימים  
`1,450 XP`  
`5/5` Outbox: 0 (Synced)  
1\. מסע 9 העולמות ובורר הקורסים (MapScreen) 2\. זירת 10 מנועי המשחק (G01–G10 Arena) 3\. מעבדת שינון FSRS v4.5 וכרטיסיות 4\. ליגות סמסטר ודו-קרב 1v1 (Ghost Duel) 5\. ארכיטקטורת העל (תיקיות 00–06 ו-28 פלטפורמות) 6\. קוד המקור של תיקייה 00 (10 קובצי שורש)

Multi-Course Plug & Play Engine (catalog.courses.json)

## **מסע 9 העולמות בקורס מערכות הפעלה (20594) — 35 תתי-פרקים ו-9 קרבות בוס**

כל עולם מחובר ישירות לקובצי הסיכום המקוריים של יאיר קורצמן ב-[תיקיית סיכום 20594 בדרייב](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) ולקובצי \*.quest.json ב-[תיקייה 03](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv).  
החלף קורס פעיל: 20594 — מערכות הפעלה (9 עולמות • 35 תתי-פרקים • פעיל 100%) 20109 — אלגברה לינארית 1 (12 עולמות • 86 מבחנים • Plug & Play) 20474 — חשבון אינפיניטסימלי 1 (8 עולמות • 359 אמריקאיות • Plug & Play) 20940 — מבוא לאבטחת המרחב המקוון (12 עולמות • Plug & Play) 20582 — מבוא לרשתות תקשורת מחשבים (8 עולמות • Plug & Play)  
קישורים ישירים למאגרי המקור בדרייב: [index.html (שער הקורס)](https://drive.google.com/file/d/1H_yjsXGrbaMMxymPLGjfcDnvs7f5vohh/view?usp=drivesdk) [full\_summary.html (מחברת הסיכום)](https://drive.google.com/file/d/1GBHme9F9tbIDanUpaGMrK_VSjgDYPM2H/view?usp=drivesdk) [american\_question.html (116 אמריקאיות)](https://drive.google.com/file/d/1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF/view?usp=drivesdk) [exams\_archive.html (ארכיון מבחנים 2020–2026)](https://drive.google.com/file/d/1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma/view?usp=drivesdk) [תיקייה 00 ב-Google Drive](https://drive.google.com/drive/folders/1KQJSd8vyiZSa_l8deiMvQP_kkpp1N7zK)

### 

מפת העולמות ותתי-הפרקים (לחץ על כל תת-פרק ללימוד או למשחק)

35 תתי-פרקים • 9 קרבות בוס

### **עולם 1 • תת-פרק 1.1**

שני כובעי מערכת ההפעלה (מכונה מדומה מול מנהל משאבים)

[פתח פרק בדרייב](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk)  
1\. בגובה העיניים 2\. הגדרה פורמלית 3\. דגש למבחן

בגובה העיניים: שני הכובעים של מערכת ההפעלה

דיאגרמה הנדסית אינטראקטיבית (רקע לבן נקי \#ffffff) `world_01_diagram.svg`  
שחק בשלב המשחק של תת-פרק זה (G06) סמן 3 כוכבים (+50 XP)

## **BaseQuestGame Unified Contract • src/games/registry.games.js**

זירת 10 מנועי המשחק המודולריים (G01 עד G10)

כל אחד מ-10 המנועים מבוסס על משחק מוכח ([The Deadlock Empire](https://deadlockempire.github.io/), [NandGame](https://nandgame.com/), [VisuAlgo](https://visualgo.net/), [Elevator Saga](https://play.elevatorsaga.com/), [Mimo](https://mimo.org/), [Kahoot\!](https://kahoot.com/)) ומקבל קונפיגורציית JSON טהורה.  
מנוע פעיל: `G01_SchedulerTimeline`

### **עולם 2 (פרק 2: תהליכים ותזמון) • עולם 5 (פרק 5: תזמון זרוע דיסק)**

G01 — מתזמן הציר (Scheduler Timeline & Disk Elevator)

אתחל שלב

#### 

קונפיגורציית ה-JSON של השלב

העתק JSON  
כל שלב ב-\*.quest.json מזין את המנוע הגנרי ללא קוד קשיח:

## **FSRS v4.5 Scheduler • flashcards.deck.json**

אימון שינון מרווח (FSRS) וכרטיסיות מתהפכות

כל 9 העולמות (200 כרטיסיות ב-Deck) עולם 1: מבוא, אוגרים ו-Trap עולם 2: תהליכים, תהליכונים וסנכרון עולם 3: ניהול זיכרון, MMU ו-TLB עולם 4: מערכות קבצים ו-I-Nodes עולם 5: קלט/פלט, DMA ו-RAID עולם 6: קיפאון ואלגוריתם הבנקאי עולם 7: וירטואליזציה, KVM ו-EPT עולם 8: מרובי מעבדים, SMP ו-TTAS עולם 9: הגנה, ACL/C-List, xv6 ו-Docker

עולם 1 • כרטיסייה 1 מתוך 12 לחץ להיפוך הכרטיסייה

### 

מכונה מדומה (Extended / Virtual Machine) מול מנהל משאבים

`Stability S = 3.1d | Difficulty D = 5.0 Target R = 90%`

הגדרה מלאה (מתוך אתר הסיכום 20594\) דרג שליפה למטה

בחר למטה את רמת השליפה כדי לעדכן את עקומת הזיכרון:

1\. שוב (Again)  
`S' = 0.4d`  
2\. קשה (Hard)  
`S' = S × 1.2`  
3\. טוב (Good)  
`S' = S × 2.2`  
4\. קל (Easy)  
`S' = S × 3.4`

### 

עקומת השכחה והשליפה של אלגוריתם [**FSRS v4.5**](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler)

נוסחת סבירות השליפה בזמן אמת: $R(t)={\left({1+\frac{19}{81}\cdot \frac{t}{S}}\right)}^{-0.5}$ (חזרה מתוזמנת בדיוק כש-\$R(t)=90\\%\$)  
`Next Review: 3.1 days`

| מושג בקורס 20594 | יציבות ($S$) | קושי ($D$) | חזרות | מועד חזרה הבא   |
| ----: | ----: | ----: | ----: | ----: |

## **סמסטר 2027א • Gold League (CPU Scheduler)**

טבלת המובילים השבועית וחברים לקורס

קוד חבר: YAIR-20594  
הוסף חבר לימודים

| \# | סטודנט וקוד חבר | רצף | XP שבועי | פעולה   |
| ----: | ----: | ----: | ----: | ----: |

### **Ghost Replay 1v1 • 2 SQL Writes Total (\$0 Cost)**

זירת דו-קרב 1v1 מול חבר לקורס (5 שאלות אמריקאיות)

התחל דו-קרב חדש

יאיר קורצמן (אתה)  
מוכן לקרב  
`0 pts`

דניאל כהן (Ghost Replay)  
ממתין לשאלה 1...  
`0 pts`

## **Google Drive Master Architecture Index**

אינדקס תיקיית-העל של OpenU Quest וכל 7 חטיבות הארכיטקטורה (00 עד 06\)

כל הכרטיסים מקושרים ישירות לתיקיות ולמסמכי ההנדסה המאומתים בתוך [תיקיית-העל של OpenU Quest ב-Google Drive](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0):  
[פתח את תיקיית-העל בדרייב](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0)

### 

מחשבון קיבולת 500MB ועלות \$0.00 ב-[**Supabase Free Tier**](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide)

בדוק בזמן אמת כמה מקום תופסים הסטודנטים של האו"פ בזכות דחיסת chapters\_json JSONB (שורה אחת לקורס שלם\!) לעומת מסד נתונים נאיבי הגובה לפי קריאות ([Activepieces Benchmark](https://www.activepieces.com/blog/supabase-vs-firebase-pricing-and-overages-in-2026)):  
עלות חודשית ל-OpenU Quest: \$0.00

סטודנטים פעילים בחודש (MAU — חינם עד 50,000):  
`8,000 MAU`  
קורסים פעילים לסטודנט בממוצע:  
`3 Courses / student`  
סשנים של תרגול לסטודנט בחודש:  
`20 Sessions / mo`

נפח SQL ב-Supabase  
`10.8 MB / 500 MB`  
2.16% מהמכסה החינמית

קריאות ענן שנחסכו בחודש  
`7,200,000`  
100% מוגש מ-CDN \+ IndexedDB

עלות ב-DB לפי קריאות  
`$46.80 / mo`  
נחסך במלואו בארכיטקטורה שלנו

עלות ב-OpenU Quest  
`$0.00 / mo`  
חינם לחלוטין לשחקן ולמפתח

### 

טבלת 28 הפלטפורמות, המשחקים ומערכות האו"פ (סינתזת תיקייה 01\)

סנן או חפש בין 28 הפלטפורמות שעליהן מבוססת הארכיטקטורה של OpenU Quest:  
כל 28 הפלטפורמות א. גיימיפיקציה ושינון מרווח (14) ב. משחקי מדמ"ח ומערכות הפעלה (10) ג. פלטפורמות בישראל ובאו"פ (4)

| \# | פלטפורמה וקישור רשמי | תחום | סוד הקסם המשחקי והפדגוגי | מה הטמענו ב-OpenU Quest?   |
| ----: | ----: | ----: | ----: | ----: |

## **Folder 00 Root Codebase • 10 Core Files Ready**

סייר קובצי הליבה של תיקייה 00 (Root App Shell & Manifests)

כל 10 קובצי השורש של תיקייה 00 נוצרו במלואם, הועלו ל-[תיקייה 00 ב-Google Drive](https://drive.google.com/drive/folders/1KQJSd8vyiZSa_l8deiMvQP_kkpp1N7zK) וזמינים כאן לצפייה והעתקה בלחיצה אחת:  
העתק תוכן קובץ פעיל ייצא גיבוי JSON של השחקן

`00_index.html UTF-8 • Verified 100%`  
