

60

# **OpenU Quest 20594 — משחקי ארקייד ב-HTML5 Canvas 2D (60FPS)**

Game 01: Kernel Border Control • Game 02: Overcooked CPU Kitchen (תהליכונים, גאנט וסמפורים)  
🔊 שמע  ⭐ כוכבים: ☆☆☆   ✨ 0 XP   ❤️ 5

🛡️ Game 01: Kernel Border Control (פרק 1\) 👨‍🍳 Game 02: Overcooked CPU Kitchen (פרק 2\)  
שלב 1 שלב 2 שלב 3 ❓ הוראות 🔄 איפוס שלב  
טוען מנוע ארקייד 60FPS...

🛡️ מדריך מהיר — Game 01: Kernel Border Control  
**שלב 1 (Dual-Mode Gatekeeper):** הקש על חבילות TRAP / IRQ כדי להפוך PSW.Mode (0→1) ונתב לשער ה-Trap Vector; השאר פקודות ADD/SUB ב-PSW=0 ל-ALU; וירה בתותח SIGSEGV על פקודות מיוחסות (CLI, IN, MOV CR3) שמגיעות ב-Mode=0\!  
**שלב 2 (11-Step Syscall Factory):** חבר לפי הסדר את 11 שלבי read(fd, buf, n) והפעל את הזרם.  
**שלב 3 (Microkernel Crash Defense):** בנה חומות בידוד IPC סביב הדרייברים ולחץ Restart Driver Server כשבאג פוגע בהם.

👨‍🍳 מדריך מהיר — Game 02: Overcooked CPU Kitchen  
**שלב 1 (Interactive Live Gantt Chef):** הקש על **תהליכונים** ב-Ready Queue כדי להכניסם ל-CPU\! במצב SRTF בחר תמיד את התהליכון עם הזמן הנותר הקצר ביותר וצפה בגרף ה-Gantt נבנה חי\!  
**שלב 2 (Bounded Buffer N=4):** הקפד על סדר הסמפורים — תמיד down(\&empty) או down(\&full) **לפני** down(\&mutex) למניעת Deadlock\!  
**שלב 3 (5 הפילוסופים הסועדים):** הקש על פילוסוף HUNGRY כדי להעבירו ל-EATING כאשר שני שכניו אינם אוכלים.