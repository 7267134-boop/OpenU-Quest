# **02B — מפרט הנדסי מלא: ליגות סמסטר, קודי חברים (Study Buddies) ודו-קרב 1v1 (Ghost Replay & Live Broadcast)**

מסמך זה מפרט את שכבת השיתוף החברתי, הליגות השבועיות ומנוע המולטיפלייר החינמי ב-[תיקייה 02 (02\_Tech\_Stack\_Zero\_Cost\_Database\_And\_Social\_Multiplayer)](https://drive.google.com/drive/folders/1t7VqdnSP0uI40LIuLU1EE2jKQ5Wrqhwr), בהתבסס על [ניתוח 28 הפלטפורמות בתיקייה 01](https://docs.google.com/document/d/1JuEZis_QewsaRq6vSzGY5n_BNjyvX73F4cAzfGWN_QM/edit) ועל [מיפוי 9 פרקי קורס מערכות הפעלה 20594 בתיקייה 04](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit).

## **1\. כניסה ללא חיכוך (Anonymous-First) ושדרוג חלק ל-Google OAuth**

> * **שלב א' (אופליין מיידי)**: בפתיחה הראשונה של האפליקציה, db.local.js מייצר פרופיל מקומי ב-[Dexie.js](https://github.com/dexie/Dexie.js/blob/master/README.md) עם קוד חבר ייחודי (למשל YAIR-20594). הסטודנט מתחיל לשחק מיד ב-0 שניות וללא מסך הרשמה חוסם.  
> * **שלב ב' (חיבור לענן החברתי)**: בלחיצה על "התחבר עם Google לליגת הקורס", [Supabase Auth](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide) מחבר את החשבון ומריץ מיד את sync\_player\_batch שמעלה את כל הכוכבים וה-XP שנצברו באופליין לתוך public.profiles ו-public.course\_mastery.

## **2\. ליגות קורס וסמסטר (5 דרגות שליטה בקרנל)**

הסטודנטים בקורס [מערכות הפעלה (20594)](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) משובצים אוטומטית לחדרי ליגה שבועיים (Cohorts של עד 30 סטודנטים באותו סמסטר):

> 1. **Bronze League (User Mode — Ring 3\)**: ליגת הכניסה לכל סטודנט חדש.  
> 2. **Silver League (System Call Interface)**: 5 הראשונים מליגת Bronze עולים לכאן במוצ"ש.  
> 3. **Gold League (CPU Scheduler)**: ליגת הביניים לתרגול אלגוריתמי תזמון ודפדוף.  
> 4. **Diamond League (Hypervisor & KVM)**: ליגת המצטיינים הפותרים שאלות מבחנים.  
> 5. **Kernel Master (Ring 0\)**: ליגת העל של שולטי כל 9 הפרקים וקרבות הבוס.

## **3\. דו-קרב 1v1 דו-מצבי (Ghost Replay מול Live Broadcast)**

| מצב דו-קרב | איך זה עובד טכנית? | כתיבות לדאטה-בייס | חוויית המשתמש   |
| ----: | ----: | ----: | ----- |
| **מצב א': Ghost Duel אסינכרוני** | המאתגר פותר 5 שאלות מתוך [מאגר השאלות האמריקאיות (american\_question.html)](https://drive.google.com/file/d/1AfGZnNwlvftorcolqwOq5XtE6JcWb-tF/view?usp=drivesdk). זמני התגובה שלו במילי-שניות נשמרים במערך challenger\_timeline JSONB. כשהיריב פותח את ההזמנה (גם אחרי שעות), המנוע משחזר בזמן אמת את קצב המענה של המאתגר\! | **2 כתיבות SQL בלבד** לכל הקרב (1 בפתיחה \+ 1 בסיום) | מרגיש כמו תחרות חיה בזמן אמת גם כששני החברים לומדים בשעות שונות לגמרי\! |
| **מצב ב': Live Broadcast סינכרוני** | שני חברים שמחוברים בו-זמנית פותחים ערוץ supabase.channel('duel\_room\_X') המבוסס על WebSockets בזיכרון (Supabase Realtime Broadcast). כל תשובה משודרת באירוע player\_step. | **0 כתיבות לדיסק** במהלך הקרב (שמירת תוצאה סופית אחת בסיום) | תחרות ראש-בראש חיה עם מכפיל רצף (Combo x1.5, x2.0) והסבר אקדמי מיידי לכל מסיח. |

