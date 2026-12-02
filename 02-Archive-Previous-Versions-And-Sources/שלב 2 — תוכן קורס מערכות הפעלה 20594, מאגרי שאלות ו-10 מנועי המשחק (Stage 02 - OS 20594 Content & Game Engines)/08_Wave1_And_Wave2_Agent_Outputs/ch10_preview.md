  
☰

פרק 10 מערכות הפעלה 20594 • OpenU Quest

# **10.1 לינוקס — עקרונות ומשפחות**

⭐ 0 XP  
🔊 📥 JSON

OpenU Quest • קורס 20594  
יחידה 10 והרחבות מעשיות  
✕

✔️ 100% נאמנות ל-chapter\_10.html ו-full\_summary.html  
✔️ מינוח תקני: **תהליכונים** (Threads)  
✔️ סימולציות אינטראקטיביות על רקע \#ffffff

⏱️ זמן קריאה משוער: 9 דק'  
🔢 פירוט נוסחת החישוב המתמטית

חישוב זמן קריאה מדויק לתת-פרק זה:  
לפי נוסחת הקורס: \$\\text{ReadSeconds} \= \\lceil \\text{HebrewWords}/3.0 \+ \\text{TechnicalEnglishTerms}/1.8 \+ \\text{CodeLinesOrFormulas}\\times 8 \+ \\text{InteractiveSimSteps}\\times 12 \\rceil\$

## 

👁️ בגובה העיניים 📐 פורמלי למבחן ⚡ סיכום בזק

### **מעבדה אינטראקטיבית (\#ffffff)**

🔄 איפוס

### 

💡 שאלות מנחות וניתוחי עומק מהקורס

### 

🎯 בדיקת הבנה מהירה לתת-הפרק

📚 מקורות תת-הפרק ב-Google Drive:  
המשך לתת-הפרק הבא ⬅️

🏆 משחק סיום פרק F10 (ללא שאלות אמריקאיות\!)

☆☆☆ `0 / 450 XP`

## **F10: xv6 Syscall Wire-Up & Container Builder**

סימולטור מצבים (State Machine) ב-3 גלים מתפתחים: חברו את קריאת המערכת cps190 ב-6 קובצי הקרנל של xv6 והריצו אמולטור חי, בנו בועות PID & Mount Namespace ללא זליגות ב-mnt\_ns.c, והנדסו שכבות Docker OverlayFS ותקרות cgroups\!  
גל 1: 6-File Syscall גל 2: PID & Mount NS גל 3: Docker OverlayFS

### **Wave 1 • 150 XP**

חיווט קריאת המערכת cps190(int max) ב-6 קובצי xv6

ממתין לחיווט  
בחרו עבור כל אחד מ-6 הקבצים את שורת הקוד המדויקת מתוך האפשרויות ההנדסיות, ולאחר מכן לחצו על **"🚀 קמפל והרץ אמולטור xv6 (\$ ps)"** כדי לבדוק אם הפקודה מדפיסה את טבלת התהליכים או מתרסקת ב-Kernel Trap\!  
🚀 קמפל והרץ אמולטור xv6 (\$ ps) 💡 רמז ארכיטקטוני

`// QEMU xv6 Emulator Console — waiting for build & run...`

### **Wave 2 • 150 XP**

ארגז החול של PID & Mount Namespace ותיקון mnt\_ns.c

שלב א' \+ ב'

#### 

חלק א': הגדרת טבלת הזהות הכפולה (PID, EXTPID, PPID) אחרי \$ pouch start c1

תהליך pouch במארח קיבל EXTPID \= 7 (והאב שלו הוא המעטפת הראשית עם PID \= 2). הוא יצר את קונטיינר c1 שבו רץ תהליך sh (EXTPID \= 8), שהריץ בתוכו את ps (EXTPID \= 9). השלימו את הערכים המדויקים שידפיס הקרנל:

#### 

חלק ב': בידוד נקודת עגינה ב-c1 ותיקון דליפת mount\_nsleave ב-mnt\_ns.c

1\. היכן תיראה העגינה הפרטית mount("/dev/sdb1", "/mnt/c1\_secret") שבוצעה בתוך c1?  
\-- בחרו מדיניות חשיפה \-- חשופה גם במארח (Host) וגם בקונטיינר c2 חשופה אך ורק לתהליכים בתוך ה-Mount Namespace של קונטיינר c1 חשופה במארח וב-c1 אך מוסתרת מ-c2

2\. מהו סדר הפעולות החוקי ב-mount\_nsleave() כשמונה הייחוסים מתאפס ל-0?  
\-- בחרו את מימוש mnt\_ns.c \-- קריאה ל-umountlist() בזמן ש-mountnstable.lock נעול, ואז שחרור המנעול ref--, שחרור המנעול, וקריאה ל-umountlist() בלי לאפס את list\_mounts \= 0 ref--, שמירת list\_mounts, שחרור mountnstable.lock, קריאה ל-umountlist(mounts) ואיפוס list\_mounts \= 0  
🧪 הרץ בדיקת הקונטיינרים ו-mounttest כפול\!  
`// Waiting for PID Namespace & mounttest verification...`

### **Wave 3 • 150 XP**

אדריכל Docker OverlayFS, Layer Caching ותקרות cgroups

מוכן להרכבה

#### 

1\. סדרו את שכבות ה-Dockerfile והקונטיינר מהתחתונה (1) לעליונה (4) לניצול Layer Cache:

#### 

2\. הגדרת תקרות cgroups והתנהגות OverlayFS (Copy-Up & Whiteout):

מה יקרה ב-OverlayFS כשתהליך בקונטיינר עורך את הקובץ /xv6/proc.c שנמצא בשכבת ה-Image?  
\-- בחרו מנגנון OverlayFS \-- הקובץ נערך ישירות ב-lowerdir ומשתנה עבור כל הקונטיינרים Copy-on-Write (Copy-Up): הקובץ מועתק מ-lowerdir אל שכבת ה-upperdir העליונה ונערך רק שם הכתיבה נחסמת בשגיאת Read-Only Filesystem

מהי השפעת הדגל docker run \--cpus="0.1" \-it בניסוי הקורס?  
\-- בחרו השפעת cgroups \-- מנגנון ה-cgroups בגרעין מגביל את הקונטיינר ל-10% מזמן ליבה בודדת, ולכן הקומפילציה של xv6 מתארכת דרמטית אך המארח מוגן הקונטיינר מחוסל מיד ע"י ה-OOM Killer הדגל משפיע רק על פקודת docker build ואינו מגביל את הקונטיינר בזמן ריצה  
🐳 בדוק ארכיטקטורת Docker, OverlayFS ו-cgroups\!  
`// Waiting for Docker OverlayFS & cgroups audit...`  
🔙 חזרה לתתי-הפרקים (10.1–10.7)