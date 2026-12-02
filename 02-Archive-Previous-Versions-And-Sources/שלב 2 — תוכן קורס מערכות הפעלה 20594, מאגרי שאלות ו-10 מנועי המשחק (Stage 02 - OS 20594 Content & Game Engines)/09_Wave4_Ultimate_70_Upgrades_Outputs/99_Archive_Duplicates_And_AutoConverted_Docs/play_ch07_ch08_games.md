

09  
OpenU Quest • מערכות הפעלה (20594) • Agent 09

# **זירת משחקי ה-Canvas ב-60FPS — פרק 7 (וירטואליזציה) ופרק 8 (מרובי מעבדים)**

☁️ Game 07: Hypervisor & Balloon ⚡ Game 08: MESI & Gang Scheduler 🔊  
📐 עקרונות הקורס המודגמים בזמן אמת ב-60FPS (ללא שאלות אמריקאיות\!)

פרק 7: וירטואליזציה וענן (Game 07\)  
• **Popek & Goldberg:** ב-x86 הקלאסית פקודות רגישות שאינן חסויות (כגון POPF, SGDT) דורשות **Binary Translation**, בעוד שב-**Intel VT-x** הן מבצעות VM Exit אוטומטי דרך ה-VMCS.  
• **Balloon Driver & KSM:** ניפוח הבלון מאלץ את ה-Guest OS לפנות דפים קרים בעצמה ולהחזיר מסגרות HPA; **KSM** מאחד דפים זהים ב-Copy-On-Write.  
• **Pre-Copy Live Migration:** העתקת זיכרון איטרטיבית ברקע עד שה-Dirty Bitmap קטן מספיק לביצוע Stop-and-Copy תוך פחות מ-50ms.

פרק 8: מערכות מרובות מעבדים (Game 08\)  
• **MESI & False Sharing:** שני **תהליכונים** על ליבות שונות הכותבים למשתנים שונים באותה שורת מטמון (64B) יוצרים Cache Ping-Pong; הפתרון הוא **64-Byte Padding**.  
• **TSL מול TTAS ו-MCS:** הוראת TSL כותבת בכל סיבוב ומציפה את האפיק ב-Invalidations; TTAS מסתובב מקומית ב-Shared ו-MCS מסתובב על תור פרטי.  
• **Gang Scheduling:** שיבוץ קבוצת **תהליכונים** מתקשרים באותו חריץ זמן על ליבות מקביליות תוך שמירה על **Cache Affinity**.