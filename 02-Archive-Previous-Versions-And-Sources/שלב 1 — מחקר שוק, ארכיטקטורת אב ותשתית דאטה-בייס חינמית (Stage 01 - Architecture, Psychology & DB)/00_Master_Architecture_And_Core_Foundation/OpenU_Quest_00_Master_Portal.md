

OQ

# 

OpenU Quest

תיקייה 00 — מנוע הליבה המאוחד  
קורס פעיל:

1,450 XP Lv. 6  
14 ימים  
5/5 חילוץ 60s  
FSRS: 6 `OU-YAIR26`

1\. מפת המסע (9 העולמות — 20594\) 2\. זירת 10 מנועי המשחק (G01–G10) 3\. שינון מרווח FSRS v4.5 וכרטיסיות 4\. ליגות ודו-קרב חברים 1v1 (Ghost Duel) 5\. אוגדן ארכיטקטורת-העל (תיקיות 00–06) 6\. קוד המקור וסכימות תיקייה 00

ארכיטקטורת \$0.00 מוחלטת • Local-First IndexedDB \+ Supabase Sync \+ 10 Micro-Game Engines

## **מערכות הפעלה (20594) — מסע 9 העולמות ו-33 תתי-הפרקים**

כל עולם מחובר ישירות לקובצי הסיכום של יאיר קורצמן ב-Google Drive (`chapter_1.html` עד `chapter_10.html` ו-`american_question.html`). לחץ על כל תת-פרק כדי לפתוח כרטיסיית לימוד ב-3 מצבים (בגובה העיניים, הגדרה פורמלית, וטיפ למבחן) או לשגר מיד את מיני-המשחק הייעודי שלו\!  
[תיקיית הסיכום בדרייב](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH)  איפוס/שחזור הדגמה

כוכבים שנצברו: **0 / 99** בוסים שהובסו: **0 / 9**

## **Modular Game Cartridges • src/games/\*.game.js**

זירת 10 מנועי המשחק המודולריים (G01–G10)

כל מנוע מממש את החוזה האחיד `BaseQuestGame(containerEl, stageConfig, callbacks)`. בחר כל אחד מ-10 המנועים כדי לשחק בו כעת על חומר הקורס במערכות הפעלה (20594):  
10/10 מנועים פעילים

G01

### **Scheduler Timeline — מתזמן הציר**

תזמון תהליכים ב-CPU ותזמון זרוע דיסק (פרקים 2 ו-5)  
רמז מהסיכום אתחל שלב

## **Free Spaced Repetition Scheduler (FSRS v4.5)**

תיבת החזרה היומית החכמה (Daily Boss Review)

הרץ זמן (+3 ימים)

פרק 6: קיפאון (Deadlock)  
יציבות S: **2.4d** קושי D: **5.2** שליפה R(t): **89%**

מושג / שאלת שליפה פעילה

### 

הפוך כרטיסייה ובדוק תשובה  
1\. שכחתי (Again)  
S × 0.35 2\. קשה (Hard)  
S × 1.3 3\. טוב (Good)  
S × 2.1 4\. קל מאוד (Easy)  
S × 3.0  
**נוסחת עקומת השכחה של FSRS:** `R(t) = (1 + (19/81) * (t / S))^(-0.5)` יעד שימור: **90% סבירות שליפה במבחן**

### 

טבלת זיכרון מקומית (fsrsCards ב-IndexedDB)

כל טעות במשחק או דירוג בכרטיסייה מעדכן בזמן אמת את יציבות הזיכרון (S) ואת מועד החזרה הבא:

| מושג (20594) | S (ימים) | D | R(t)   |
| ----: | ----: | ----: | ----- |

### **Supabase Free Tier • 0ms B-Tree Index**

ליגת Kernel Master (סמסטר 2027א)

סנכרון: Debounced Batch UPSERT סנכרן תור Outbox

### **Ghost Replay Duel • 2 SQL Rows Total Cost**

זירת דו-קרב 1v1 מול חבר לקורס (5 שאלות מבחן ב-60 שניות)

התחרה מול הקלטת הזמן האמיתית של חבר לקורס מתוך `public.duel_matches`.  
יריב: דניאל כהן (OU-DANI88) • שיא: 4/5 ב-36 שניות יריבה: נועה לוי (OU-NOA42) • שיא: 5/5 ב-44 שניות התחל דו-קרב חי\!

יאיר קורצמן (אתה) 0 / 5

Ghost: דניאל כהן 0 / 5

מוכן לדו-קרב מערכות הפעלה (20594)?  
לחץ על **"התחל דו-קרב חי\!"** למעלה כדי להתמודד מול ה-Ghost Replay של חבר לקורס על 5 שאלות אמריקאיות ממוקדות מ-`american_question.html`.

## **Master Architecture Blueprint • Folders 00 to 06**

אינדקס תיקיית-העל של הארכיטקטורה ב-Google Drive

כל קישור מוביל ישירות לתיקייה או למסמך המאסטר המקורי בתוך [תיקיית-העל של OpenU Quest בדרייב](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0):  
[פתח את תיקייה 00 בדרייב](https://drive.google.com/drive/folders/1XBHgFdvmeq7xY5lF9t9bvfu1h6R0wjf5)

| חטיבה | תיקייה ב-Google Drive | מסמך המאסטר בתיקייה | תכולה הנדסית ואינטגרציה בתיקייה 00   |
| ----: | ----: | ----: | ----- |
| 00 | [`00_Master_Architecture_And_Core_Foundation`](https://drive.google.com/drive/folders/1XBHgFdvmeq7xY5lF9t9bvfu1h6R0wjf5) | [00\_Master\_Architecture\_Blueprint](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit) \+ [אוגדן הביצוע 00](https://docs.google.com/document/d/1PVi3FpW1wQykv3SblTJsQXYP5TkJQM4NgtS7iw4ABi0/edit) | אינטגרציית-על של כל התיקיות, קטלוג הקורסים הרב-קורסי, מניפסט 20594 המלא, מנוע הליבה המאוחד ואפליקציית המאסטר. |
| 01 | [`01_Market_Research_28_Apps_And_Gamification_Psychology`](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t) | [01\_ניתוח\_עומק\_28\_פלטפורמות\_לימוד](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit) | ניתוח 28 פלטפורמות (Duolingo, Brilliant, Deadlock Empire, NandGame), מנגנון Smart Hearts ואלגוריתם FSRS v4.5. |
| 02 | [`02_Tech_Stack_Zero_Cost_Database_And_Social_Multiplayer`](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr) | [02\_ארכיטקטורת\_דאטהבייס\_חינמי\_Offline\_First](https://docs.google.com/document/d/1c2LUT_R3ygX9srro__xRWIvl_UrD7YAkVbeoAYFK9zs/edit) | ארכיטקטורת 3 השכבות בעלות \$0.00 (Cloudflare CDN \+ Dexie.js IndexedDB \+ Supabase PostgreSQL & Ghost Duels). |
| 03 | [`03_Modular_File_System_And_Multi_Course_Architecture`](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv) | [03\_מבנה\_קבצים\_מודולרי\_וסיומות](https://docs.google.com/document/d/1YNCJ2QOhUm9dU1GwCvTePJXxMkTDRrLQucJRgbJPAuU/edit) | עץ התיקיות המלא, מוסכמת הסיומות (`*.manifest.json, *.quest.json, *.deck.json, *.bank.json, *.game.js`) והחוזה `BaseQuestGame`. |
| 04 | [`04_Game_Engines_And_20594_OS_9_Chapters_Quest_Design`](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC) | [04\_קטלוג\_מנועי\_המשחק\_ומסע\_9\_הפרקים](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit) | אפיון 10 מנועי המשחק הקלילים (G01–G10) ומיפוי מלא של 9 העולמות בקורס מערכות הפעלה 20594\. |
| 05 | [`05_Android_Build_Pipeline_And_Google_Play_Publishing`](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE) | [05\_מדריך\_מעשי\_מאפס\_לבניית\_אנדרואיד](https://docs.google.com/document/d/17nSJPFy0YW4AmEQ20td8wQqriuNKZISqvIpaWkV8uOI/edit) | צינור הפצה לאנדרואיד בעלות \$0: PWA \+ Direct APK, עטיפת Bubblewrap TWA ו-Capacitor Native Bundle. |
| 06 | [`06_Starter_Code_Schemas_And_HTML_To_Quest_Parser`](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL) | [06\_סכימות\_SQL\_ו\_JSON\_וסקריפט\_המרה](https://docs.google.com/document/d/17NZ2u_X1WlZ605Kp5wSldXEvKoznlWEMp-54zxP6MZE/edit) | סכימות ה-SQL וה-JSON המלאות וסקריפט הפייתון `html_to_quest_packager.py` לשאיבת אתרי הסיכום הקיימים. |

## **Folder 00 Source Files & Schemas**

סייר קובצי הליבה של תיקייה 00

כל הקבצים להלן נוצרו ונשמרו בתיקייה 00 ב-Google Drive ובחבילת ה-ZIP המצורפת:  
catalog.courses.json (אינדקס 9 קורסי האו"פ) 20594\_os\_course.manifest.json (מניפסט 9 העולמות) openu\_quest\_core\_engine.js (FSRS \+ BaseQuestGame SDK) supabase\_master\_schema.sql (PostgreSQL \+ RLS \+ CRDT RPC) manifest.webmanifest (PWA & Bubblewrap TWA) service-worker.js (100% Offline Cache) העתק קובץ

### **תת-פרק 1.1**

✕  
💡 בגובה העיניים 📐 הגדרה פורמלית 🎯 טיפ ומלכודת למבחן  
[פתח את קובץ הפרק המלא באתר הסיכום בדרייב](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH)  
סמן כנלמד (+25 XP) שחק במיני-משחק של תת-הפרק\!

### 

חילוץ לבבות מהיר (60 שניות)

✕  
ב-OpenU Quest לעולם לא נחסמים מלמידה\! ענה נכון על שאלת החילוץ המהירה כדי למלא את כל 5 הלבבות שלך ולקבל \+25 XP: