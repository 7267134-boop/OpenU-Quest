# **OpenU Quest — אוגדן הארכיטקטורה המשולב ותוכנית הביצוע המלאה (תיקייה 00\)**

# **1\. חזון המערכת וסינתזת תיקיית-העל ב-Google Drive**

מסמך זה מהווה את אוגדן-העל של [תיקייה 00 (00\_Master\_Architecture\_And\_Core\_Foundation)](https://drive.google.com/drive/folders/1XBHgFdvmeq7xY5lF9t9bvfu1h6R0wjf5) תחת [תיקיית הארכיטקטורה הראשית של OpenU Quest](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0) ומאחד את [תוכנית האב (00\_Master\_Architecture\_Blueprint\_OpenU\_Quest)](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit) יחד עם כל חטיבות המשנה (01 עד 06\) ותשתית אתרי הסיכום של יאיר קורצמן ב-[תיקיית mega](https://drive.google.com/drive/folders/11TaA1L90p5Costdq1iybDxpL-5IsVbYa) ובפרט [קורס מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH).

## **עקרונות היסוד של הארכיטקטורה:**

1. **פדגוגיה משחקית פעילה (Active Micro-Learning)**: מסלול שלבים ליניארי בהשראת [Duolingo](https://www.duolingo.com/courses) וסימולציות אינטראקטיביות בהשראת [Brilliant](https://brilliant.org/) ו-[The Deadlock Empire](https://deadlockempire.github.io/). כל תת-פרק כולל כרטיסיות ב-3 מצבים (בגובה העיניים, הגדרה פורמלית, וטיפ למבחן) ומיני-משחק ייעודי.  
2. **ארכיטקטורת 3 שכבות בעלות \$0.00 מוחלטת**:  
   * **שכבה 1 (Static CDN)**: אירוח קובצי JSON/HTML/SVG ב-Cloudflare Pages ושמירה ב-Service Worker (0 קריאות ענן בטעינת שיעור).  
   * **שכבה 2 (Local Offline-First DB)**: שמירה מקומית ב-IndexedDB עם [Dexie.js](https://github.com/dexie/Dexie.js/blob/master/README.md) ותור סנכרון Outbox לעבודה ב-100% אופליין ב-0ms.  
   * **שכבה 3 (Cloud Multiplayer DB)**: סנכרון אצווה (Batch UPSERT עם מיזוג CRDT מונוטוני) ל-[Supabase Free Tier](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide) (500MB PostgreSQL, עד 50,000 MAU בחינם ללא חיוב לפי קריאה כמו ב-Firebase, ראו [Activepieces Comparison](https://www.activepieces.com/blog/supabase-vs-firebase-pricing-and-overages-in-2026)).  
3. **מודולריות מלאה (Core Engine \+ Content Packs \+ Game Cartridges)**: הפרדה בין המנוע הראשי (`openu_quest_core_engine.js`), 10 מנועי המשחק (`G01`–`G10`), ואינדקס הקורסים (`catalog.courses.json`).

# **2\. אינדקס תיקיות הארכיטקטורה (00 עד 06\)**

| חטיבה | תיקייה ב-Google Drive | מסמך הליבה | תכולה ואינטגרציה בתיקייה 00 |
| ----: | ----- | ----- | ----: |
| **00** | [00\_Master\_Architecture\_And\_Core\_Foundation](https://drive.google.com/drive/folders/1XBHgFdvmeq7xY5lF9t9bvfu1h6R0wjf5) | [00\_Master\_Architecture\_Blueprint](https://docs.google.com/document/d/1XM8ndYsKITcteYBit8Cu0nTM10Ise7Mc0RhcjpnuRKA/edit) \+ מסמך זה | ליבת המערכת, `catalog.courses.json`, מניפסט 20594 המלא, סכימת ה-SQL ואפליקציית המאסטר. |
| **01** | [01\_Market\_Research\_28\_Apps\_And\_Gamification\_Psychology](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t) | [01\_ניתוח\_עומק\_28\_פלטפורמות\_לימוד](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit) | ניתוח 28 פלטפורמות, מערכת Smart Hearts עם משחק חילוץ מהיר (60 שניות), ואלגוריתם [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler). |
| **02** | [02\_Tech\_Stack\_Zero\_Cost\_Database\_And\_Social\_Multiplayer](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr) | [02\_ארכיטקטורת\_דאטהבייס\_חינמי\_Offline\_First](https://docs.google.com/document/d/1c2LUT_R3ygX9srro__xRWIvl_UrD7YAkVbeoAYFK9zs/edit) | ארכיטקטורת 3 השכבות, ליגות סמסטר ודו-קרב חברים 1v1 (Ghost & Broadcast Duels). |
| **03** | [03\_Modular\_File\_System\_And\_Multi\_Course\_Architecture](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv) | [03\_מבנה\_קבצים\_מודולרי\_וסיומות](https://docs.google.com/document/d/1YNCJ2QOhUm9dU1GwCvTePJXxMkTDRrLQucJRgbJPAuU/edit) | תקן הסיומות (`*.manifest.json`, `*.quest.json`, `*.deck.json`, `*.bank.json`, `*.game.js`) והחוזה `BaseQuestGame`. |
| **04** | [04\_Game\_Engines\_And\_20594\_OS\_9\_Chapters\_Quest\_Design](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC) | [04\_קטלוג\_מנועי\_המשחק\_ומסע\_9\_הפרקים](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit) | 10 מנועי המשחק (G01–G10) ומיפוי 9 העולמות בקורס מערכות הפעלה 20594\. |
| **05** | [05\_Android\_Build\_Pipeline\_And\_Google\_Play\_Publishing](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE) | [05\_מדריך\_מעשי\_מאפס\_לבניית\_אנדרואיד](https://docs.google.com/document/d/17nSJPFy0YW4AmEQ20td8wQqriuNKZISqvIpaWkV8uOI/edit) | בניית אנדרואיד עם PWA, [Bubblewrap TWA](https://github.com/chromeos/pwa-play-billing/blob/main/README.md) ו-[Capacitor](https://capacitorjs.com/docs/getting-started). |
| **06** | [06\_Starter\_Code\_Schemas\_And\_HTML\_To\_Quest\_Parser](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL) | [06\_סכימות\_SQL\_ו\_JSON\_וסקריפט\_המרה](https://docs.google.com/document/d/17NZ2u_X1WlZ605Kp5wSldXEvKoznlWEMp-54zxP6MZE/edit) | סכימות ה-SQL וה-JSON וצינור ה-ETL האוטומטי בפייתון (`html_to_quest_packager.py`). |

# **3\. עשרת מנועי המשחק המודולריים (G01–G10) ומיפוי 9 העולמות (20594)**

* **G01 (`Scheduler Timeline`)**: תזמון תהליכים (FCFS, SJF, SRTF, RR) ב-[פרק 2](https://drive.google.com/file/d/1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H/view?usp=drivesdk) ותזמון זרוע דיסק (SSTF, SCAN) ב-[פרק 5](https://drive.google.com/file/d/1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq/view?usp=drivesdk).  
* **G02 (`Malicious Interleaver`)**: סימולטור מרוצי תהליכים וקיפאון בסגנון Deadlock Empire ל-[פרק 2](https://drive.google.com/file/d/1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H/view?usp=drivesdk) ו-[פרק 6](https://drive.google.com/file/d/1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-/view?usp=drivesdk).  
* **G03 (`Address & Inode Cracker`)**: תתרגום כתובות MMU/TLB ב-[פרק 3](https://drive.google.com/file/d/1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej/view?usp=drivesdk) ומצביעי I-Node ב-[פרק 4](https://drive.google.com/file/d/1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D/view?usp=drivesdk).  
* **G04 (`Deadlock & Banker Hunter`)**: גרף הקצאת משאבים (RAG) ואלגוריתם הבנקאי של דייקסטרה ב-[פרק 6](https://drive.google.com/file/d/1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-/view?usp=drivesdk).  
* **G05 (`Page Frame Tetris`)**: החלפת דפים (LRU, Clock, FIFO) ב-[פרק 3](https://drive.google.com/file/d/1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej/view?usp=drivesdk) וקוהרנטיות מטמון ב-[פרק 8](https://drive.google.com/file/d/1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O/view?usp=drivesdk).  
* **G06 (`Concept Match Matrix`)**: לוח התאמה מהיר של מושגים והגדרות בכל 9 העולמות.  
* **G07 (`Code & Syscall Builder`)**: בניית קוד C והוספת קריאת מערכת ב-xv6 ב-[פרק 1](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk) ו-[פרק 10](https://drive.google.com/file/d/1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8/view?usp=drivesdk).  
* **G08 (`Layer & State Sorter`)**: מיון מצבי מעבד, מצבי תהליך, וירטואליזציה ([פרק 7](https://drive.google.com/file/d/1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt/view?usp=drivesdk)) והגנה ([פרק 9](https://drive.google.com/file/d/10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm/view?usp=drivesdk)).  
* **G09 (`Speed Blitz Arena`)**: זירת בליץ אמריקאיות מתוך [american\_question.html](https://drive.google.com/file/d/1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF/view?usp=drivesdk).  
* **G10 (`Chapter Boss Raid`)**: קרב בוס מסכם בסוף כל אחד מ-9 העולמות בשילוב שאלות מ-[exams\_archive.html](https://drive.google.com/file/d/1jaG_swkJWoICtngXmemDzUt_xEYxJ_Ma/view?usp=drivesdk).

# **4\. קובצי הליבה שנוצרו בתיקייה 00 ב-Google Drive**

1. [catalog.courses.json](https://drive.google.com/file/d/1Ah1jcTnvAIj3CZEfwrH45KsYDzR30WJZ/view?usp=drivesdk) — אינדקס רב-קורסי ל-9 קורסי האו"פ (20594, 20109, 20474, 20475, 20229, 20940, 20582, 20906, 20551).  
2. [20594\_os\_course.manifest.json](https://drive.google.com/file/d/119pLgiJtdTE6i1fgoZ6rYUZ8rN_fjBIa/view?usp=drivesdk) — מניפסט 9 העולמות וכל תתי-הפרקים של קורס 20594 כולל כרטיסיות 3 מצבים.  
3. [openu\_quest\_core\_engine.js](https://drive.google.com/file/d/1Z4akDXR5yR0sP1ec95mtzrb1pUuabM7A/view?usp=drivesdk) — מנוע ה-SDK של אלגוריתם FSRS v4.5 והחוזה `BaseQuestGame`.  
4. [supabase\_master\_schema.sql](https://docs.google.com/document/d/1_Wbf1aEmWNGEvZsans19zZs6XFE7umpVFM2XKbuwgIM/edit) — סכימת PostgreSQL, מדיניות RLS ופונקציית ה-RPC לאיחוד אצווה `sync_player_batch`.  
5. `OpenU_Quest_00_Master_Portal.html` \+ `openu_quest_00_foundation_bundle.zip` — האפליקציה האינטראקטיבית המלאה וחבילת הקוד המאוחדת של תיקייה 00\.

