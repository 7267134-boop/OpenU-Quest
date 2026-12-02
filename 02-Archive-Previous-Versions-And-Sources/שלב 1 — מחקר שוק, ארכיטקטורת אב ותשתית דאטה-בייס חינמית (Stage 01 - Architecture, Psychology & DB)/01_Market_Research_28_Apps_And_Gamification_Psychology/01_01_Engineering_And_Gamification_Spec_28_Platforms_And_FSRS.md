# **OpenU Quest — מפרט הנדסי ופסיכולוגי מלא לתיקייה 01: ניתוח 28 פלטפורמות, מודל ה-Hook ואלגוריתם FSRS (קורס מערכות הפעלה 20594\)**

**תיקיית יעד בדרייב:** [01\_Market\_Research\_28\_Apps\_And\_Gamification\_Psychology](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t) \| **תוכנית-על:** [00\_Master\_Architecture\_Blueprint\_OpenU\_Quest](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit) \| **מסמך ליבה:** [01\_ניתוח\_עומק\_28\_פלטפורמות\_לימוד\_ופסיכולוגיית\_גיימיפיקציה](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit)

## **1\. סקירה ארכיטקטונית וסנכרון בין תיקייה 01 לשאר תיקיות המערכת (00–06)**

תיקייה 01 מהווה את המוח הפדגוגי, ההתנהגותי והאלגוריתמי של **OpenU Quest**. היא מתרגמת את המחקר של 28 פלטפורמות הלמידה והמשחקים המובילות בארץ ובעולם למנועי קוד מודולריים שמתחברים ישירות ל-[אתר הסיכום של קורס מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) ב-[תיקיית mega באחסון שלי](https://drive.google.com/drive/folders/11TaA1L90p5Costdq1iybDxpL-5IsVbYa):

| תיקייה במערכת | מסמך הארכיטקטורה המקושר | מודול הקוד מתיקייה 01 | תפקיד וסנכרון הנדסי |
| ----: | ----: | ----: | ----: |
| תיקייה 01 (נוכחית) | [01\_ניתוח\_עומק\_28\_פלטפורמות](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit) | 01\_02\_platforms\_28\_benchmark.json | מיפוי 28 הפלטפורמות ל-10 מנועי המשחק (G01–G10) ול-9 עולמות קורס 20594\. |
| תיקייה 02 (DB & Cloud) | [02\_ארכיטקטורת\_דאטהבייס\_חינמי](https://docs.google.com/document/d/1c2LUT_R3ygX9srro__xRWIvl_UrD7YAkVbeoAYFK9zs/edit) | 01\_03\_fsrs.scheduler.js | מחשב את יציבות הזיכרון (S), הקושי (D) וסבירות השליפה (R) ושומר בטבלת fsrsCards ב-[Dexie.js](https://github.com/dexie/Dexie.js/blob/master/README.md). |
| תיקייה 03 (File System) | [03\_מבנה\_קבצים\_מודולרי](https://docs.google.com/document/d/1YNCJ2QOhUm9dU1GwCvTePJXxMkTDRrLQucJRgbJPAuU/edit) | 01\_04\_gamification.engine.js | מנהל XP, 10 דרגות Kernel, מכפילי Combo, רצף יומי (Streak) ומיני-משחק חילוץ מגן ב-60 שניות. |
| תיקייה 04 (10 Games & 20594\) | [04\_קטלוג\_מנועי\_המשחק\_ומסע\_9\_הפרקים](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit) | 01\_06\_StudyModal.view.js | מציג כרטיסיות מיקרו-לימוד של 4–8 שורות ב-3 מצבים (בגובה העיניים / פורמלי / דגש למבחן) לפני כל משחק. |
| תיקייה 05 (Android APK/AAB) | [05\_מדריך\_מעשי\_מאפס\_לבניית\_אנדרואיד](https://docs.google.com/document/d/17nSJPFy0YW4AmEQ20td8wQqriuNKZISqvIpaWkV8uOI/edit) | 01\_05\_audio.haptics.js | סינתיסייזר קולי פרוצדורלי ב-Web Audio API ורטט באנדרואיד (@capacitor/haptics) תוך פחות מ-100ms. |
| תיקייה 06 (Schemas & ETL) | [06\_סכימות\_SQL\_ו\_JSON\_וסקריפט\_המרה](https://docs.google.com/document/d/17NZ2u_X1WlZ605Kp5wSldXEvKoznlWEMp-54zxP6MZE/edit) | 01\_07\_DailyReview.view.js | שולף כרטיסיות ושאלות שירדו לסבירות שליפה R \<= 90% מתוך flashcards.deck.json ו-exams\_mcq.bank.json. |

## **2\. ארבעת עמודי התווך של הפסיכולוגיה המשחקית ומודל ה-Hook**

> 1. **פירוק אטומי (Micro-Chunking & 3-Mode Study Cards):** כל אחד מ-34 תתי-הפרקים בקורס 20594 נפתח בכרטיסיית 4–8 שורות בשלושה מצבים: *בגובה העיניים* (אנלוגיה הנדסית), *הגדרה פורמלית* (לפי ספרי האו"פ עם מונחים תקניים כגון "תהליכונים"), ו-*מלכודת במבחן*.  
> 2. **לולאת משוב מיידית (\<100ms Multi-Sensory Feedback):** כל פעולה במשחק מפעילה אקורד הרמוני בסינתיסייזר Web Audio API, רטט Haptics באנדרואיד ומכפיל ניקוד (Combo x1.5, x2, x3).  
> 3. **מערכת לבבות חכמה ללא חסימת למידה (Smart Hearts & 60s Shield Recovery):** ירידה ל-0 לבבות לעולם אינה חוסמת את הסטודנט ואינה דורשת תשלום — היא פותחת אוטומטית מיני-משחק חילוץ מגן של 60 שניות על 3 מושגי יסוד שמחזיר מיד את כל 5 הלבבות ומעניק בונוס חוסן (+25 XP).  
> 4. **אלגוריתם שינון מרווח FSRS v4.5/v5 ([Free Spaced Repetition Scheduler](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler)):** ממדל יציבות זיכרון (S), קושי (D) וסבירות שליפה R(t,S) \= (1 \+ (19/81)\*(t/S))^(-0.5). ברגע ש-R יורד ל-90%, הכרטיסייה נכנסת לתיבת ה-Daily Boss Review.

## **3\. אינדקס הקבצים שנוצרו בתיקייה 01**

> * 01\_01\_Engineering\_And\_Gamification\_Spec\_28\_Platforms\_And\_FSRS — מסמך המפרט ההנדסי והפסיכולוגי המלא.  
> * 01\_02\_platforms\_28\_benchmark.json — מסד נתונים JSON של כל 28 הפלטפורמות ומיפוין ל-G01–G10 ול-9 העולמות.  
> * 01\_03\_fsrs.scheduler.js — מנוע אלגוריתם FSRS המלא ב-JavaScript.  
> * 01\_04\_gamification.engine.js — מנוע XP, דרגות Kernel, רצף יומי, לבבות חכמים וחילוץ מגן.  
> * 01\_05\_audio.haptics.js — סינתיסייזר קולי פרוצדורלי ב-Web Audio API וגשר רטט ל-Capacitor.  
> * 01\_06\_StudyModal.view.js — רכיב כרטיסיות המיקרו-לימוד ב-3 מצבים עם קישור RemNote לאתר הסיכום.  
> * 01\_07\_DailyReview.view.js — רכיב תיבת החזרה היומית (Daily Boss Review) של FSRS.  
> * 01\_08\_OpenU\_Quest\_Folder\_01\_Interactive\_Lab.html — אפליקציית המעבדה והסימולטור האינטראקטיבי של תיקייה 01\.  
> * 01\_09\_OpenU\_Quest\_Folder\_01\_Complete\_Pack.zip — ארכיון ה-ZIP המלא של כלל קובצי תיקייה 01\.