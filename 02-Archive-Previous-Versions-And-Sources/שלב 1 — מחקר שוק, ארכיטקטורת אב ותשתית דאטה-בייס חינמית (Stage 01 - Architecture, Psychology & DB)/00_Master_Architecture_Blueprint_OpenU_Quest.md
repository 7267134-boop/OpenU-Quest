# **OpenU Quest — תוכנית האב הארכיטקטונית לאפליקציית לימוד ומשחקים לאוניברסיטה הפתוחה**

# **1\. חזון המערכת והמטרה ההנדסית**

המטרה היא להקים מערכת לימוד משחקית (Gamified Learning Platform & Android App) חינמית לחלוטין (עלות הקמה ותפעול של \$0), הבנויה במתכונת של מסע שלבים כמו ב-[Duolingo](https://www.duolingo.com/courses) וב-[Brilliant](https://brilliant.org/), ומחוברת ישירות לתשתית אתרי הסיכום הקיימים של יאיר קורצמן ב-[תיקיית mega באחסון שלי](https://drive.google.com/drive/folders/11TaA1L90p5Costdq1iybDxpL-5IsVbYa) ובפרט ל-[אתר הסיכום של קורס מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH).

## **עקרונות הליבה של הארכיטקטורה**

* **מודולריות מלאה (Multi-Course & Multi-Game Plug-and-Play)**: הפרדה מוחלטת בין מנוע האפליקציה (`App Shell & Game Engine`) לבין קובצי התוכן של הקורסים (`Course Content Packs` בפורמט JSON). הוספת קורס חדש (כמו [אלגברה לינארית 1 \- 20109](https://drive.google.com/drive/folders/1_hyh-kPP-MavudNDidLCqfJ4lTv7orKq), [אינפי 1 \- 20474](https://drive.google.com/drive/folders/1gmm2npZRs19uykXd3mvaF-QXvSOAohWl), [מבוא לאבטחת המרחב המקוון \- 20940](https://drive.google.com/drive/folders/1XyFYFaxhWDWgrBkew1VAMTnHcOWci4Y1) או [רשתות תקשורת \- 20582](https://drive.google.com/drive/folders/1n89f-gQjd4eTf3eeYoALy3WA9_hSpcNM)) מתבצעת על ידי הוספת תיקיית JSON אחת בלבד, ללא שינוי שורת קוד אחת במנוע.  
* **עלות \$0 מקצה לקצה (Zero-Cost Architecture)**:  
  * **תוכן סטטי וכבד (HTML, JSON, SVG, KaTeX)**: מתארח בחינם על גבי Cloudflare Pages (כמו האתרים הקיימים של יאיר) ונשמר מקומית במכשיר באמצעות Service Worker ו-[Dexie.js / IndexedDB](https://github.com/dexie/Dexie.js/blob/master/README.md).  
  * **דאטה-בייס שחקנים, חברים, ליגות וצבירת נקודות**: מתארח בחינם ב-[Supabase Free Tier](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide) המספק מסד נתונים PostgreSQL של 500MB, עד 50,000 משתמשים פעילים בחודש (MAU), ו-Realtime WebSockets לחדרי קרב ולידרבורד חי בעלות \$0 וללא הפתעות חיוב לפי קריאה כמו ב-Firebase ([Activepieces Comparison](https://www.activepieces.com/blog/supabase-vs-firebase-pricing-and-overages-in-2026)).  
* **משחקיות קלילה וצמודה לחומר (Micro-Games Engine)**: במקום לפתח משחק תלת-ממד כבד לכל פרק, אנו בונים **10 תבניות מנועי מיני-משחקים אוניברסליות** (מבוססות HTML5 Canvas / [Phaser](https://docs.phaser.io/) / DOM Drag-and-Drop) שמקבלות קובץ קונפיגורציה קטן ב-JSON והופכות כל תת-פרק במערכות הפעלה למשחק חי וכיפי תוך שניות.

# **2\. אינדקס תיקיות ומסמכי הארכיטקטורה בתיקייה זו**

כל המערכת חולקה ל-6 תיקיות ליבה ייעודיות בתוך [תיקיית הארכיטקטורה הראשית של OpenU Quest](https://drive.google.com/drive/folders/19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0):

| מספר תיקייה | שם התיקייה בדרייב | מסמך הליבה בתיקייה | תכולה מרכזית |
| ----: | ----- | ----: | ----: |
| **01** | [01\_Market\_Research\_28\_Apps\_And\_Gamification\_Psychology](https://drive.google.com/drive/folders/1i7z37V9fWIrec2Y6s0iLOHZspYT-S18t) | [01\_ניתוח\_עומק\_28\_פלטפורמות\_לימוד\_ופסיכולוגיית\_גיימיפיקציה](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit) | ניתוח 28 פלטפורמות בארץ ובעולם, מודל ה-Hook, אלגוריתם [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler) לשינון מרווח ושימור משתמשים. |
| **02** | [02\_Tech\_Stack\_Zero\_Cost\_Database\_And\_Social\_Multiplayer](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr) | [02\_ארכיטקטורת\_דאטהבייס\_חינמי\_Offline\_First\_ו\_Multiplayer\_ב\_Supabase](https://docs.google.com/document/d/1c2LUT_R3ygX9srro__xRWIvl_UrD7YAkVbeoAYFK9zs/edit) | ארכיטקטורת Local-First עם [Dexie.js](https://github.com/dexie/Dexie.js/blob/master/README.md) ו-[Supabase](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide), טבלאות SQL, חברים, ליגות וקרבות 1v1 בזמן אמת בחינם. |
| **03** | [03\_Modular\_File\_System\_And\_Multi\_Course\_Architecture](https://drive.google.com/drive/folders/1KwsUCzRG86KAOu3690o8CCSb4SclgIjv) | [03\_מבנה\_קבצים\_מודולרי\_וסיומות\_לריבוי\_קורסים\_ומשחקים](https://docs.google.com/document/d/1YNCJ2QOhUm9dU1GwCvTePJXxMkTDRrLQucJRgbJPAuU/edit) | עץ התיקיות המלא, סיומות קבצים (`.quest.json`, `.game.ts`, `.deck.json`), ופרוטוקול תקשורת בין מנוע המשחק לתוכן. |
| **04** | [04\_Game\_Engines\_And\_20594\_OS\_9\_Chapters\_Quest\_Design](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC) | [04\_קטלוג\_מנועי\_המשחק\_ומסע\_9\_הפרקים\_במערכות\_הפעלה\_20594](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit) | 10 תבניות המשחקים הקלילים ומיפוי מלא של 9 פרקי הרלוונטיים בקורס [מערכות הפעלה 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) לתתי-פרקים ומשחקים. |
| **05** | [05\_Android\_Build\_Pipeline\_And\_Google\_Play\_Publishing](https://drive.google.com/drive/folders/18n3bcnTWqH0dTeGgI7WvOCcZkyjlN4BE) | [05\_מדריך\_מעשי\_מאפס\_לבניית\_אנדרואיד\_APK\_AAB\_והפצה\_חינמית](https://docs.google.com/document/d/17nSJPFy0YW4AmEQ20td8wQqriuNKZISqvIpaWkV8uOI/edit) | מדריך צעד-אחר-צעד ליצירת אפליקציית אנדרואיד עם [Capacitor](https://capacitorjs.com/) ו-[Bubblewrap TWA](https://github.com/chromeos/pwa-play-billing/blob/main/README.md), חתימת APK/AAB והפצה ל-Google Play. |
| **06** | [06\_Starter\_Code\_Schemas\_And\_HTML\_To\_Quest\_Parser](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL) | [06\_סכימות\_SQL\_ו\_JSON\_וסקריפט\_המרת\_אתרי\_הסיכום\_לקווסטים](https://docs.google.com/document/d/17NZ2u_X1WlZ605Kp5wSldXEvKoznlWEMp-54zxP6MZE/edit) | קוד SQL מלא ל-Supabase, סכימת JSON לקורס ולמשחק, וסקריפט Python לחילוץ אוטומטי של קובצי `chapter_1.html`–`chapter_10.html` ו-`american_question.html` לקווסטים. |

# **3\. תקציר שלבי המסע בקורס מערכות הפעלה (20594) — 9 העולמות (Quests)**

בהתאם למבנה הקורס באוניברסיטה הפתוחה ול-[אתר הסיכום הקיים בדרייב](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) (שבו 10 פרקים מתוכם 9 רלוונטיים למיקוד ולמסע הלמידה המרכזי):

1. **עולם 1 ([פרק 1: מבוא למערכות הפעלה](https://drive.google.com/file/d/1RqIGdrAACVUlX5ZWtKe7rNN2ZBC9yLTL/view?usp=drivesdk))**: מסע מכונה מדומה מול מנהל משאבים, אוגרים, קריאות מערכת (`Trap` ומעבר מ-User Mode ל-Kernel Mode) וארכיטקטורות מונוליתיות מול מיקרו-קרנל.  
2. **עולם 2 ([פרק 2: מעבד, תהליכים ותהליכונים](https://drive.google.com/file/d/1FXKwh4ibIu3CttTJSF_x_5lf46yTJM2H/view?usp=drivesdk))**: מחזור חיי תהליך (5 המצבים), PCB, תהליכונים (Threads \- משתמש מול גרעין), מרוצי תהליכים (Race Conditions), מנעולים, סמפורים, פיוטקסים ואלגוריתמי תזמון (RR, SJF, FCFS).  
3. **עולם 3 ([פרק 3: ניהול זיכרון](https://drive.google.com/file/d/1tE0qpMhcgJFh7T_0ncKKK6kfY1YlZ1ej/view?usp=drivesdk))**: זיכרון וירטואלי, דפדוף (Paging), תרגום כתובות ב-MMU וב-TLB, טבלאות דפים רב-שכבתיות ואלגוריתמי החלפת דפים (LRU, Clock, FIFO).  
4. **עולם 4 ([פרק 4: מערכות קבצים](https://drive.google.com/file/d/1V5cNrdyd4kQgQe6Ko0WqdfRAhwjbaa9D/view?usp=drivesdk))**: הקצאה רציפה, FAT וצמתי מידע (I-Nodes \- חישוב גודל קובץ מקסימלי ומצביעים עקיפים), ניהול שטחים פנויים ו-Journaling.  
5. **עולם 5 ([פרק 5: קלט/פלט \- I/O](https://drive.google.com/file/d/1nDmb9gfC7XF3aLSEW6mJdpmZri5NLtPq/view?usp=drivesdk))**: קלט/פלט מונחה פסיקות מול DMA, שכבות תוכנת ה-I/O, תזמון זרוע דיסק (FCFS, SSTF, SCAN/Elevator) ומערכי RAID.  
6. **עולם 6 ([פרק 6: קיפאון \- Deadlock](https://drive.google.com/file/d/1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-/view?usp=drivesdk))**: 4 תנאי קופמן, גרפי הקצאת משאבים (RAG), אלגוריתם הבנקאי של דייקסטרה (Safe/Unsafe State), מניעה והרעבה (Starvation).  
7. **עולם 7 ([פרק 7: וירטואליזציה וענן](https://drive.google.com/file/d/1THLFCxV_NoVgs4xkCeoi3M6OQ7ngkwbt/view?usp=drivesdk))**: Hypervisor Type 1 מול Type 2, Trap-and-Emulate, וירטואליזציה מלאה מול פארא-וירטואליזציה, KVM וטבלאות דפים צלליות (Shadow Page Tables / EPT).  
8. **עולם 8 ([פרק 8: מערכות מרובות מעבדים](https://drive.google.com/file/d/1E-J8PhEv90IP0RV_4XI7rruM7iRGkQ9O/view?usp=drivesdk))**: UMA מול NUMA, ארכיטקטורת SMP, קוהרנטיות מטמון (Cache Coherence), Spinlocks, תזמון קבוצתי (Gang Scheduling) ו-TLB Shootdown.  
9. **עולם 9 ([פרק 9: מנגנוני הגנה](https://drive.google.com/file/d/10WUwMeHDSBlpgVopI0Osf9zbIPL5QRwm/view?usp=drivesdk) \+ [פרק 10: לינוקס, xv6 וקונטיינרים](https://drive.google.com/file/d/1x1CmX2SS7qjTbuptMH2yAEV2YLEBcjD8/view?usp=drivesdk))**: עקרון ההרשאה המזערית, מטריצת גישה, ACL מול C-Lists, קריאות מערכת ב-xv6 ובידוד קונטיינרים (Docker, Namespaces, Cgroups).

# **4\. יישום תיקייה 00 — תשתית הליבה והקבצים שנוצרו (00\_Master\_Architecture\_And\_Core\_Foundation)**

תיקייה **00** הוקמה ויושמה במלואה תחת [00\_Master\_Architecture\_And\_Core\_Foundation](https://drive.google.com/drive/folders/1XBHgFdvmeq7xY5lF9t9bvfu1h6R0wjf5) ומכילה את אוגדן הביצוע המשולב ואת קובצי הליבה של המערכת:

* [00\_אוגדן\_הארכיטקטורה\_המשולב\_ותוכנית\_הביצוע\_המלאה\_OpenU\_Quest](https://docs.google.com/document/d/1PVi3FpW1wQykv3SblTJsQXYP5TkJQM4NgtS7iw4ABi0/edit) — מפרט-העל ההנדסי המאחד את תיקיות 00 עד 06, נוסחאות FSRS v4.5, מנגנון Smart Hearts ומיפוי 9 העולמות של קורס 20594\.  
* [catalog.courses.json](https://drive.google.com/file/d/1Ah1jcTnvAIj3CZEfwrH45KsYDzR30WJZ/view?usp=drivesdk) — קטלוג הקורסים הרב-קורסי של האוניברסיטה הפתוחה (20594, 20109, 20474, 20475, 20229, 20940, 20582, 20906, 20551).  
* [20594\_os\_course.manifest.json](https://drive.google.com/file/d/119pLgiJtdTE6i1fgoZ6rYUZ8rN_fjBIa/view?usp=drivesdk) — מניפסט קורס מערכות הפעלה (20594) הכולל את כל 9 העולמות, תתי-הפרקים וכרטיסיות הלימוד ב-3 מצבים.  
* [openu\_quest\_core\_engine.js](https://drive.google.com/file/d/1Z4akDXR5yR0sP1ec95mtzrb1pUuabM7A/view?usp=drivesdk) — מנוע ה-SDK המאוחד (FSRS v4.5 Scheduler \+ חוזה `BaseQuestGame`).  
* [supabase\_master\_schema.sql](https://docs.google.com/document/d/1_Wbf1aEmWNGEvZsans19zZs6XFE7umpVFM2XKbuwgIM/edit) — סכימת PostgreSQL, מדיניות אבטחה RLS ופונקציית ה-RPC לאיחוד אצווה `sync_player_batch`.

# **5\. תיקייה 07: מאגר התוכן הערוך והמלא של קורס מערכות הפעלה (20594) לפי עולמות, משחקים ושאלות**

לצורך בניית שלבי הקורס בפועל, הוקמה [תיקייה 07 — 07\_OS\_20594\_Complete\_Course\_Content\_Quests\_Games\_And\_QA\_Bank](https://drive.google.com/drive/folders/1ZnqL2Kwb0YDa1pB3QLmPTHfcwVnQ5jG9) המכילה את מטא-מסמך התוכן ו-5 כרכים ערוכים המכסים את כל 10 פרקי הקורס (9 עולמות המשחק), 68 תתי-הפרקים, שלבי המשחקים, הבעיות הפתורות ו-116 השאלות האמריקאיות:

10. [**00\_META\_DOCUMENT\_מערכות\_הפעלה\_20594\_מיפוי\_מלא\_של\_כל\_התוכן\_המשחקים\_והשאלות**](https://docs.google.com/document/d/19aJ_HdiPnT2VtaAHlKCd7OpYisQuM9iTb4st8Hqq824/edit) — אינדקס-העל הפדגוגי וטבלת המיפוי המלאה של 68 תתי-הפרקים אל מנועי המשחק `G01`–`G10`.  
11. [**01\_כרך\_א\_עולמות\_1\_ו\_2\_מבוא\_תהליכים\_תהליכונים\_סנכרון\_ותזמון\_CPU**](https://docs.google.com/document/d/16rc8xnalE1XfdkfFrwij3iZ8A71Bl1asu8s85QFXkXI/edit) — סיכום מלא, כרטיסיות, משחקים ובעיות פתורות לפרקים 1 ו-2.  
12. [**02\_כרך\_ב\_עולמות\_3\_ו\_4\_ניהול\_זיכרון\_דפדוף\_TLB\_מערכות\_קבצים\_ו\_Inodes**](https://docs.google.com/document/d/1q9vYvsaaCXtqO1hCxiXuIlYGeLVYeqvYAekfz1R2STA/edit) — סיכום מלא, נוסחאות, משחקים ובעיות חישוב פתורות לפרקים 3 ו-4.  
13. [**03\_כרך\_ג\_עולמות\_5\_ו\_6\_קלט\_פלט\_DMA\_דיסקים\_קיפאון\_Deadlock\_והבנקאי**](https://docs.google.com/document/d/11d3FFlAtlwUOhmCOOvUl6OVdiEqqwDWF15ZUTT8Lkso/edit) — סיכום מלא, משחקי מעלית הדיסק ואלגוריתם הבנקאי ובעיות פתורות לפרקים 5 ו-6.  
14. [**04\_כרך\_ד\_עולמות\_7\_8\_ו\_9\_וירטואליזציה\_מרובי\_מעבדים\_הגנה\_xv6\_ודוקר**](https://docs.google.com/document/d/1hqps3FTi1_VJukZ_W8lfvyIa0dMPcihF8q8Tnu3flfg/edit) — סיכום מלא, משחקים ושאלות לפרקים 7, 8, 9 ו-10 (כולל ממ"נים 11, 12, 13 ב-xv6 ובקונטיינרים).  
15. [**05\_כרך\_ה\_מאגר\_116\_השאלות\_האמריקאיות\_ובעיות\_החישוב\_לפי\_עולמות\_ומשחקים**](https://docs.google.com/document/d/1jQg4XA6AzG0qEF0851YEyWLktqIi0tqi4nRYdq7cSY4/edit) — מאגר השאלות האמריקאיות, מוקשי המבחנים ונוסחאות החישוב המהירות לפי 9 עולמות המשחק.

# **5\. קובצי הרצה, קוד מקור ומאגרי JSON שהועלו ישירות ל-Google Drive (מוכנים להרצה ולהפצה)**

*  (בתוך [שלב 3](https://drive.google.com/drive/folders/1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S)): אפליקציית ה-Web והמובייל המלאה של קורס 20594 עם כל 9 העולמות, 68 תתי-הפרקים, 116 השאלות האמריקאיות האמיתיות ו-7 מנועי משחק פעילים.  
*  (בתוך [שלב 3](https://drive.google.com/drive/folders/1pGVNjoYr2X6wWUfr7Wqo1cRy83A0t76S)): חבילת הארכיטקטורה המלאה הכוללת את כל 7 התיקיות, המסמכים, האפליקציה, ה-SQL, ה-Python וקובצי ה-JSON.  
*  ו- (בתוך [תיקייה 06](https://drive.google.com/drive/folders/1RC6VPt2VKZJ7Shwriikq6p122OHbUqjL)).  
*  (בתוך [תיקייה 07](https://drive.google.com/drive/folders/1ZnqL2Kwb0YDa1pB3QLmPTHfcwVnQ5jG9)).