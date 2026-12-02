/**
 * OpenU Quest — Course 20594 (Operating Systems / מערכות הפעלה)
 * Upgrades #62–#65 (out of 70):
 *   #62: Live C/POSIX/xv6 AST Parser & Real VirtualKernelState Step-by-Step Process Emulator
 *   #63: Interactive Scheduler Selector (Parent-First vs Child-First vs Manual PCB Click) & Race Condition Explorer
 *   #64: Live 3-Panel #ffffff Graphical Inspector (Panel 1: Process Tree & PCB; Panel 2: FDT -> SFT -> Inode/Pipe SVG; Panel 3: Terminal stdout & Kernel Trace Log)
 *   #65: Mobile Tap-to-Code Zero-Keyboard Token Builder + 20 Built-in 20594 Exam/Maman Scenarios + 1v1 Kernel Duels & 6-Tier Weekly Leagues
 *
 * Registered globally at:
 *   window.OpenU.CodeEmulatorAndDuels
 *   window.OpenU.SocialDuelsAndCodeLab (backward-compatible alias)
 *
 * Terminology policy: Uses "תהליכונים" exclusively for Threads.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (typeof root !== "undefined") {
    root.OpenU = root.OpenU || {};
    root.OpenU.CodeEmulatorAndDuels = api;
    root.OpenU.SocialDuelsAndCodeLab = api;
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const STORAGE_KEY = "openu_quest_20594_ast_emulator_duels_v2";

  // ============================================================================
  // 1. PROCEDURAL WEB AUDIO ENGINE (Chapter 3 of Book 03 — Zero external MP3s)
  // ============================================================================
  class ProceduralKernelSound {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    init() {
      if (!this.ctx && typeof window !== "undefined") {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    playStepTone(normVal, durationSec, waveType) {
      if (!this.enabled) return;
      try {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const freq = 240 * Math.pow(2, Math.max(0, Math.min(2, Number(normVal) || 0.5)));
        osc.type = waveType || "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.09, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (durationSec || 0.075));
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + (durationSec || 0.075));
      } catch (_e) {}
    }

    playSyscall(syscallName) {
      const map = {
        fork: [0.85, 0.11, "triangle"],
        wait: [0.4, 0.09, "sine"],
        waitpid: [0.45, 0.09, "sine"],
        exit: [0.15, 0.12, "sawtooth"],
        execve: [1.25, 0.14, "triangle"],
        pipe: [0.95, 0.1, "sine"],
        dup2: [1.1, 0.09, "sine"],
        close: [0.3, 0.06, "sine"],
        open: [0.75, 0.09, "sine"],
        read: [0.65, 0.08, "sine"],
        write: [0.9, 0.08, "triangle"],
        printf: [1.05, 0.08, "sine"],
        sem_wait: [0.5, 0.09, "square"],
        sem_post: [1.15, 0.09, "triangle"]
      };
      const cfg = map[syscallName] || [0.6, 0.07, "sine"];
      this.playStepTone(cfg[0], cfg[1], cfg[2]);
    }
  }

  // ============================================================================
  // 2. WEEKLY LEAGUES & 1v1 KERNEL DUELS DATA (20 Questions + 6 League Tiers)
  // ============================================================================
  const LEAGUE_TIERS = [
    { tier: 1, id: "bronze_ring3", name: "Bronze — User Mode (Ring 3)", badge: "🥉", minXp: 0, color: "#b45309" },
    { tier: 2, id: "silver_syscall", name: "Silver — Syscall Interface", badge: "🥈", minXp: 500, color: "#64748b" },
    { tier: 3, id: "gold_scheduler", name: "Gold — CPU Scheduler", badge: "🥇", minXp: 1200, color: "#eab308" },
    { tier: 4, id: "platinum_mmu", name: "Platinum — Virtual Memory MMU", badge: "💠", minXp: 2200, color: "#0284c7" },
    { tier: 5, id: "diamond_hypervisor", name: "Diamond — Hypervisor & KVM", badge: "💎", minXp: 3500, color: "#7c3aed" },
    { tier: 6, id: "kernel_master_ring0", name: "Kernel Master — Ring 0", badge: "👑", minXp: 5000, color: "#dc2626" }
  ];

  const SMART_BOT_PROFILES = [
    { id: "bot_01", name: "דניאל כהן", avatar: "🧑‍💻", friendCode: "OU-DAN88", baseXp: 1620, speedMs: 4200, accuracy: 0.88 },
    { id: "bot_02", name: "נועה לוי", avatar: "👩‍🔬", friendCode: "OU-NOA42", baseXp: 1580, speedMs: 3800, accuracy: 0.90 },
    { id: "bot_03", name: "עמית ברק", avatar: "🦊", friendCode: "OU-AMI77", baseXp: 1490, speedMs: 5100, accuracy: 0.84 },
    { id: "bot_04", name: "מאיה שפירא", avatar: "🦉", friendCode: "OU-MAY19", baseXp: 1440, speedMs: 4600, accuracy: 0.82 },
    { id: "bot_05", name: "איתי מזרחי", avatar: "🐧", friendCode: "OU-ITA55", baseXp: 1390, speedMs: 5500, accuracy: 0.80 },
    { id: "bot_06", name: "שירה אברהם", avatar: "🚀", friendCode: "OU-SHI31", baseXp: 1280, speedMs: 4900, accuracy: 0.78 },
    { id: "bot_07", name: "רועי גולן", avatar: "🛡️", friendCode: "OU-ROY64", baseXp: 1210, speedMs: 6200, accuracy: 0.75 },
    { id: "bot_08", name: "תמר פרידמן", avatar: "⚡", friendCode: "OU-TAM12", baseXp: 1160, speedMs: 5800, accuracy: 0.74 },
    { id: "bot_09", name: "עומר הראל", avatar: "🧠", friendCode: "OU-OME90", baseXp: 1105, speedMs: 6500, accuracy: 0.72 },
    { id: "bot_10", name: "יעל כץ", avatar: "🐱", friendCode: "OU-YAE23", baseXp: 1040, speedMs: 6900, accuracy: 0.70 },
    { id: "bot_11", name: "אלון דוד", avatar: "🐺", friendCode: "OU-ALO48", baseXp: 980, speedMs: 7100, accuracy: 0.68 },
    { id: "bot_12", name: "הילה רוזן", avatar: "🌟", friendCode: "OU-HIL81", baseXp: 920, speedMs: 7400, accuracy: 0.66 },
    { id: "bot_13", name: "יובל שמש", avatar: "🔧", friendCode: "OU-YUV37", baseXp: 870, speedMs: 8000, accuracy: 0.65 },
    { id: "bot_14", name: "מיכל ביטון", avatar: "📘", friendCode: "OU-MIC09", baseXp: 815, speedMs: 8300, accuracy: 0.62 },
    { id: "bot_15", name: "גיא פרץ", avatar: "⚙️", friendCode: "OU-GUY66", baseXp: 760, speedMs: 8800, accuracy: 0.60 },
    { id: "bot_16", name: "ליאור סגל", avatar: "🎯", friendCode: "OU-LIO52", baseXp: 640, speedMs: 9200, accuracy: 0.58 },
    { id: "bot_17", name: "עדן מור", avatar: "🐢", friendCode: "OU-EDE14", baseXp: 590, speedMs: 9800, accuracy: 0.55 },
    { id: "bot_18", name: "אורי נחום", avatar: "🔋", friendCode: "OU-ORI73", baseXp: 520, speedMs: 10500, accuracy: 0.52 },
    { id: "bot_19", name: "ניצן שלם", avatar: "📡", friendCode: "OU-NIT28", baseXp: 460, speedMs: 11200, accuracy: 0.50 }
  ];

  const DUEL_QUESTIONS = [
    {
      id: "dq_01", chapter: 1, subchapter: "1.6",
      prompt: "מה מתרחש ברגע שתוכנית במרחב המשתמש קוראת לפונקציה read()?",
      options: [
        "הפונקציה מבצעת TRAP/SYSCALL למעבר ל-Ring 0, הקרנל מאמת הרשאות ומבצע קריאה",
        "התוכנית פונה ישירות לבקר הדיסק ב-Ring 3 כדי לחסוך זמן",
        "המעבד מוחק את טבלת הדפים של התהליך לפני הכניסה לקרנל",
        "מתבצעת קריאת פונקציה רגילה ללא שינוי מצב הרשאה"
      ],
      correctIndex: 0,
      explanation: "קריאות מערכת מחייבות פסיקת TRAP למעבר מבוקר מ-User Mode (Ring 3) ל-Kernel Mode (Ring 0)."
    },
    {
      id: "dq_02", chapter: 2, subchapter: "2.1",
      prompt: "במערכת POSIX, מה מחזירה הפקודה fork() לתהליך האב ומה לתהליך הבן?",
      options: [
        "לאב את ה-PID של הבן, ולבן את הערך 0",
        "לשניהם את ה-PID החדש של הבן",
        "לאב 0 ולבן את ה-PID של האב",
        "לאב 1 ולבן -1 בהצלחה"
      ],
      correctIndex: 0,
      explanation: "fork() מחזירה לאב PID > 0 (מזהה הבן החדש) ולבן 0 כדי שיוכלו להסתעף בקוד."
    },
    {
      id: "dq_03", chapter: 2, subchapter: "2.2",
      prompt: "מהו החיסרון המרכזי של תהליכונים ברמת המשתמש (ULT) לעומת תהליכוני קרנל (KLT)?",
      options: [
        "קריאת מערכת חוסמת של תהליכון אחד תוקעת את כל התהליכונים בתהליך",
        "החלפת הקשר בין ULT מחייבת פסיקת חומרה יקרה לקרנל",
        "תהליכוני ULT אינם יכולים לחלוק משתנים גלובליים או Heap",
        "לכל ULT מוקצית טבלת דפים נפרדת בזיכרון הפיזי"
      ],
      correctIndex: 0,
      explanation: "מכיוון שהקרנל אינו מודע לתהליכוני ULT, חסימה של אחד מהם חוסמת את התהליך כולו."
    },
    {
      id: "dq_04", chapter: 2, subchapter: "2.3",
      prompt: "מנעול Spinlock המבוסס על while(cas(&lock, 0, 1) != 0) מבטיח:",
      options: [
        "מניעה הדדית והתקדמות, אך אינו מבטיח המתנה מוגבלת (ייתכנו הרעבה)",
        "מניעה הדדית, התקדמות וגם הוגנות FIFO מלאה",
        "כניסה סימולטנית של שני תהליכונים לקטע הקריטי",
        "הרדמת התהליכון בתור הקרנל ללא בזבוז מחזורי מעבד"
      ],
      correctIndex: 0,
      explanation: "CAS Spinlock בסיסי אינו מנהל תור המתנה, ולכן תהליכון מהיר עלול לתפוס את המנעול שוב ושוב."
    },
    {
      id: "dq_05", chapter: 2, subchapter: "2.4",
      prompt: "בבעיית יצרן-צרכן עם סמפורים, מדוע חובה לבצע sem_wait(&empty) לפני sem_wait(&mutex)?",
      options: [
        "כדי למנוע קיפאון אם היצרן יתפוס את mutex כשהחוצץ מלא וייחסם",
        "כדי לאפשר לשני יצרנים לכתוב לאותו תא בו-זמנית",
        "מכיוון ש-mutex הוא סמפור סופר שיכול להגיע לערך שלילי",
        "כדי שסדר ההתעוררות יהיה LIFO במקום FIFO"
      ],
      correctIndex: 0,
      explanation: "נעילת mutex לפני בדיקת מקום פנוי חוסמת את הצרכן מלפנות מקום ויוצרת קיפאון הדדי."
    },
    {
      id: "dq_06", chapter: 2, subchapter: "2.5",
      prompt: "באיזה אלגוריתם תזמון מעבד מתקבל זמן ההמתנה הממוצע המינימלי (בכפוף לידיעת זמני הריצה)?",
      options: [
        "SRTF / SJF (קצר ביותר קודם)",
        "Round Robin עם קוונטום גדול מאוד",
        "FCFS (ראשון נכנס ראשון יוצא)",
        "Lottery Scheduling עם כרטיס אחד לכל תהליך"
      ],
      correctIndex: 0,
      explanation: "SJF (והגרסה המפקיעה SRTF) ממזערים מתמטית את זמן השהייה וההמתנה הממוצע."
    },
    {
      id: "dq_07", chapter: 3, subchapter: "3.2",
      prompt: "במנגנון Copy-On-Write (COW) אחרי fork(), מתי מוקצה דף פיזי חדש ומועתק?",
      options: [
        "רק ברגע שאחד התהליכים מנסה לכתוב לדף משותף (Write Protection Trap)",
        "מיד בתוך קריאת המערכת fork() לכל דפי התהליך",
        "רק כשהתהליך מסיים לרוץ וקורא ל-exit()",
        "בכל פגיעת TLB Hit לקריאת הוראה"
      ],
      correctIndex: 0,
      explanation: "האב והבן חולקים דפים לקריאה בלבד; ניסיון כתיבה מפעיל פסיקת הגנה והעתקה עצלה של הדף."
    },
    {
      id: "dq_08", chapter: 3, subchapter: "3.3",
      prompt: "בטבלת דפים תלת-רמתית ללא פגיעה ב-TLB, כמה גישות זיכרון נדרשות לקריאת מילה אחת?",
      options: [
        "4 גישות (3 לרמות טבלת הדפים + 1 לנתון עצמו)",
        "3 גישות בסך הכל",
        "2 גישות (טבלה + נתון)",
        "6 גישות כולל כתיבה לדיסק"
      ],
      correctIndex: 0,
      explanation: "ה-MMU הולך k=3 רמות בזיכרון כדי למצוא את ה-PFN, ואז ניגש פעם רביעית לכתובת הפיזית."
    },
    {
      id: "dq_09", chapter: 3, subchapter: "3.4",
      prompt: "איזה אלגוריתם החלפת דפים עלול לסבול מאנומליית בלאדי (הגדלת מסגרות מגדילה פסיקות)?",
      options: [
        "FIFO",
        "LRU",
        "OPT (האלגוריתם האופטימלי)",
        "Aging עם מונה 64 סיביות"
      ],
      correctIndex: 0,
      explanation: "FIFO אינו אלגוריתם מחסנית (אינו מקיים תכונת הכלה) ולכן חשוף לאנומליית בלאדי."
    },
    {
      id: "dq_10", chapter: 4, subchapter: "4.2",
      prompt: "במערכת קבצים UNIX/ext עם גודל בלוק 4KB ומצביע 4B, כמה בלוקי נתונים ממפה מצביע עקיף כפול (Double Indirect)?",
      options: [
        "1024 * 1024 = 1,048,576 בלוקים",
        "1024 בלוקים בלבד",
        "4096 * 4096 בלוקים",
        "12 + 1024 בלוקים"
      ],
      correctIndex: 0,
      explanation: "בלוק בודד מכיל K = 4096/4 = 1024 מצביעים, ובמצביע כפול יש K^2 = 1,048,576 בלוקים."
    },
    {
      id: "dq_11", chapter: 4, subchapter: "4.3",
      prompt: "קובץ A מקושר לקובץ B דרך Hard Link. מחקנו את A באמצעות rm A. מה קורה ל-B?",
      options: [
        "B נשאר תקין לחלוטין עם כל המידע, כי מונה הקישורים (nlink) ירד מ-2 ל-1",
        "B הופך לקישור שבור (Dangling) ולא ניתן לקרוא אותו",
        "שני הקבצים נמחקים מיד מהדיסק",
        "B הופך אוטומטית ל-Symbolic Link"
      ],
      correctIndex: 0,
      explanation: "ב-Hard Link שני השמות מצביעים לאותו I-Node; הבלוקים משתחררים רק כש-nlink מגיע ל-0."
    },
    {
      id: "dq_12", chapter: 5, subchapter: "5.1",
      prompt: "מהו היתרון המרכזי של בקר DMA (Direct Memory Access) בהעברת בלוק מהדיסק ל-RAM?",
      options: [
        "המעבד פנוי להריץ תהליכים אחרים ומקבל פסיקה אחת בלבד בסיום העברת כל הבלוק",
        "ה-DMA מבטל את הצורך ב-RAM ושומר את הבלוק באוגרי המעבד",
        "המעבד מבצע Polling על כל בייט כדי לוודא אפס שגיאות",
        "הדיסק כותב ישירות למטמון L1 של המעבד ללא אפיק מערכת"
      ],
      correctIndex: 0,
      explanation: "בקר ה-DMA מעביר את הנתונים ישירות לזיכרון ומשחרר את המעבד מעבודת העתקה בייט-אחר-בייט."
    },
    {
      id: "dq_13", chapter: 5, subchapter: "5.4",
      prompt: "במערך RAID-5 עם 5 דיסקים של 2TB כל אחד, מהו הנפח השמיש וכמה כשלים שורד המערך?",
      options: [
        "8TB נטו, שורד כשל של דיסק אחד באמצעות זוגיות XOR מבוזרת",
        "10TB נטו, שורד כשל של 2 דיסקים",
        "4TB נטו, שורד כשל של דיסק אחד",
        "8TB נטו, שורד כשל של 2 דיסקים"
      ],
      correctIndex: 0,
      explanation: "ב-RAID-5 נפח הנטו הוא (N-1)*Disk = 4*2TB = 8TB והמערך שורד נפילה של דיסק בודד."
    },
    {
      id: "dq_14", chapter: 6, subchapter: "6.5",
      prompt: "באלגוריתם הבנקאי, מערכת נמצאת במצב בטוח (Safe State) אם ורק אם:",
      options: [
        "קיימת סדרה בטוחה שבה כל תהליך יכול לקבל את צרכיו (Need <= Work) ולסיים",
        "לכל התהליכים יש Need שווה לאפס בכל רגע נתון",
        "וקטור Available קטן מוקטור Allocation של כל התהליכים",
        "אין אף תהליך שמחזיק משאב כלשהו"
      ],
      correctIndex: 0,
      explanation: "מצב בטוח מבטיח שלקרנל יש לפחות תזמון אחד שמאפשר לכל התהליכים להסתיים ללא קיפאון."
    },
    {
      id: "dq_15", chapter: 7, subchapter: "7.2",
      prompt: "לפי משפט Popek-Goldberg, מתי ארכיטקטורת מעבד ניתנת לוירטואליזציה מלאה בשיטת Trap-and-Emulate?",
      options: [
        "כשקבוצת הפקודות הרגישות היא תת-קבוצה של הפקודות המיוחסות (Privileged)",
        "כשאין במעבד הפרדה בין User Mode ל-Kernel Mode",
        "כשפקודות רגישות נכשלות בשקט (Silent Fail) במצב לא מיוחס",
        "רק כשמשתמשים בקונטיינרים של Docker ללא Hypervisor"
      ],
      correctIndex: 0,
      explanation: "אם כל פקודה רגישה היא גם מיוחסת, הרצתה ב-Guest OS תגרום תמיד ל-Trap ל-Hypervisor."
    },
    {
      id: "dq_16", chapter: 7, subchapter: "7.6",
      prompt: "מדוע בהחלפת Shadow Page Tables ב-EPT (Nested Paging) עולה עלות TLB Miss?",
      options: [
        "כי נדרשת הליכת טבלת דפים דו-ממדית (GVA->GPA->HPA) עד 24 גישות זיכרון",
        "כי EPT מוחק את כל זיכרון המארח בכל החלפת תהליך",
        "כי Shadow Page Tables אינם דורשים שום גישה לזיכרון",
        "כי EPT מיושם בתוכנה בלבד ללא תמיכת חומרה"
      ],
      correctIndex: 0,
      explanation: "בתרגום דו-ממדי עם 4 רמות באורח ובמארח, כל שלב באורח עובר דרך 4 רמות במארח."
    },
    {
      id: "dq_17", chapter: 8, subchapter: "8.1.3",
      prompt: "מדוע TSL Spinlock גורם לפגיעה קשה בביצועים במערכות מרובות ליבות (Cache Ping-Pong)?",
      options: [
        "כי TSL כותב לזיכרון בכל איטרציה ומרוקן (Invalidate) את שורת המטמון בליבות האחרות",
        "כי TSL מכבה את כל המטמונים L1 ו-L2 בקרנל",
        "כי TSL מרדים את התהליכון במקום להריץ לולאה",
        "כי TSL עובד רק על מעבד חד-ליבתי"
      ],
      correctIndex: 0,
      explanation: "כתיבה חוזרת ב-TSL מייצרת תעבורת קוהרנטיות MESI בלתי פוסקת; TTS בודק בקריאה מקומית לפני TSL."
    },
    {
      id: "dq_18", chapter: 9, subchapter: "9.2.2",
      prompt: "מהו ההבדל העקרוני בין ACL (רשימת בקרת גישה) לבין Capability List (רשימת יכולות)?",
      options: [
        "ACL צמודה לאובייקט (עמודה במטריצה), בעוד C-List צמודה לדומיין/תהליך (שורה)",
        "ACL נשמרת במטמון המעבד ו-C-List נשמרת בדיסק",
        "ב-ACL אין צורך לזהות את המשתמש המבקש גישה",
        "Capability List מאפשרת רק הרשאת קריאה ללא כתיבה"
      ],
      correctIndex: 0,
      explanation: "ACL מפרטת מי מורשה לגשת לאובייקט נתון; C-List מחזיקה את הכרטיסים שברשות התהליך."
    },
    {
      id: "dq_19", chapter: 10, subchapter: "10.3",
      prompt: "במערכת xv6, איזה מנעול חובה לתפוס לפני סריקת מערך התהליכים ptable.proc ב-proc.c?",
      options: [
        "acquire(&ptable.lock)",
        "acquire(&tickslock)",
        "down(&console_sem)",
        "unshare(PID_NS)"
      ],
      correctIndex: 0,
      explanation: "ptable.lock מגן על טבלת התהליכים מפני תנאי מרוץ בין מעבדים ותהליכונים בקרנל."
    },
    {
      id: "dq_20", chapter: 10, subchapter: "10.7",
      prompt: "ב-Docker עם OverlayFS, מה קורה כשתהליך בקונטיינר משנה קובץ שהגיע משכבת Image?",
      options: [
        "מתבצע Copy-Up: הקובץ מועתק מ-lowerdir ל-upperdir ונערך רק עבור אותו קונטיינר",
        "הקובץ נערך ישירות ב-lowerdir ומשתנה בכל הקונטיינרים",
        "הקרנל הורג את הקונטיינר עם שגיאת OOM",
        "הקובץ מועתק מחדש לכל שאר הקונטיינרים הרצים"
      ],
      correctIndex: 0,
      explanation: "OverlayFS שומר על שכבות ה-Image לקריאה בלבד ומבצע Copy-on-Write (Copy-Up) בעת שינוי."
    }
  ];

  // ============================================================================
  // 3. 20 BUILT-IN C/POSIX & xv6 SCENARIOS FROM 20594 EXAMS & MAMANS
  // ============================================================================
  const SCENARIOS_20594 = [
    {
      id: "sc_01",
      number: 1,
      category: "Processes & fork()",
      subchapter: "2.1",
      sourceExam: "מבחן 2024א + ממ\"ן 11 — הבדל סדר תזמון אב מול בן",
      title: "1. fork() בסיסי ומירוץ פלט (Parent vs Child Scheduling)",
      goal: "השלימו את הקוד והריצו אותו פעם ב-Parent-First ופעם ב-Child-First כדי לראות כיצד סדר התזמון הופך את הפלט בטרמינל!",
      schedulingSensitivity: "ב-Parent-First יודפס P:child=101 לפני C:pid=0; ב-Child-First הסדר מתהפך.",
      templateSlots: [
        { slotId: "s1", label: "יצירת תהליך בן", options: ["fork()", "wait(&status)", "exit(0)"] },
        { slotId: "s2", label: "ערך חזרה בבן", options: ["0", "100", "-1"] }
      ],
      correctTokens: { s1: "fork()", s2: "0" },
      programLines: [
        "int pid = {{s1}};",
        "if (pid == {{s2}}) {",
        "  printf(\"C:pid=%d\\n\", pid);",
        "  exit(0);",
        "}",
        "printf(\"P:child=%d\\n\", pid);",
        "wait(&status);"
      ]
    },
    {
      id: "sc_02",
      number: 2,
      category: "Processes & fork()",
      subchapter: "2.1",
      sourceExam: "מבחן 2023ב — סנכרון מלא באמצעות wait(&status)",
      title: "2. הבטחת סדר דטרמיניסטי עם wait(&status) ואיסוף Zombie",
      goal: "גרמו לאב להמתין לסיום הבן לפני שהוא מדפיס, כך שהפלט יישאר זהה תחת כל סדר תזמון!",
      schedulingSensitivity: "בזכות wait(&status), גם אם המתזמן בוחר באב ראשון, האב נחסם (BLOCKED) עד שהבן קורא ל-exit(7).",
      templateSlots: [
        { slotId: "s1", label: "קריאת המתנה באב", options: ["wait(&status)", "close(0)", "fork()"] },
        { slotId: "s2", label: "קוד יציאה של הבן", options: ["exit(7)", "wait(&status)", "dup2(1, 2)"] }
      ],
      correctTokens: { s1: "wait(&status)", s2: "exit(7)" },
      programLines: [
        "int pid = fork();",
        "if (pid == 0) {",
        "  printf(\"Child:working\\n\");",
        "  {{s2}};",
        "}",
        "{{s1}};",
        "printf(\"Parent:reaped=%d\\n\", status);",
        "exit(0);"
      ]
    },
    {
      id: "sc_03",
      number: 3,
      category: "Processes & fork()",
      subchapter: "2.1",
      sourceExam: "מבחן 2025א שאלה 2 — עץ תהליכים כפול",
      title: "3. שני fork() רצופים — יצירת 4 תהליכים בעץ",
      goal: "השלימו שני שלבי fork() כדי ליצור עץ של 4 תהליכים (אב, שני בנים ונכד) ולעקוב אחר ה-PCB של כל אחד.",
      schedulingSensitivity: "שני fork() רצופים מכפילים את מספר התהליכים: 2^2 = 4 תהליכים פעילים בעץ.",
      templateSlots: [
        { slotId: "s1", label: "שכפול ראשון", options: ["fork()", "exit(0)", "wait(&status)"] },
        { slotId: "s2", label: "שכפול שני", options: ["fork()", "close(1)", "wait(&status)"] }
      ],
      correctTokens: { s1: "fork()", s2: "fork()" },
      programLines: [
        "int a = {{s1}};",
        "int b = {{s2}};",
        "printf(\"Node:a=%d,b=%d\\n\", a, b);",
        "exit(0);"
      ]
    },
    {
      id: "sc_04",
      number: 4,
      category: "Processes & fork()",
      subchapter: "2.1",
      sourceExam: "מבחן 2022ב — שרשרת תהליכים (Process Chain vs Fan)",
      title: "4. יצירת תת-תהליך רק בבן (3 תהליכים בשרשרת)",
      goal: "גרמו רק לתהליך הבן הראשון ליצור נכד, כך שייווצרו בדיוק 3 תהליכים בשרשרת.",
      schedulingSensitivity: "רק תהליך שבו p1 == 0 מבצע את ה-fork() השני ולכן נוצרים 3 תהליכים ולא 4.",
      templateSlots: [
        { slotId: "s1", label: "בדיקה שאנחנו בבן", options: ["0", "101", "1"] },
        { slotId: "s2", label: "יצירת הנכד", options: ["fork()", "exit(1)", "close(0)"] }
      ],
      correctTokens: { s1: "0", s2: "fork()" },
      programLines: [
        "int p1 = fork();",
        "if (p1 == {{s1}}) {",
        "  int p2 = {{s2}};",
        "  printf(\"Branch:p2=%d\\n\", p2);",
        "  exit(0);",
        "}",
        "wait(&status);",
        "printf(\"RootDone\\n\");"
      ]
    },
    {
      id: "sc_05",
      number: 5,
      category: "Memory & COW",
      subchapter: "3.2",
      sourceExam: "מבחן 2024ב — בידוד מרחב כתובות ו-Copy-On-Write",
      title: "5. בידוד משתנים בין אב לבן אחרי fork() (Copy-On-Write)",
      goal: "בדקו מה מודפס באב כאשר הבן משנה את המשתנה x ל-150 בעוד האב מחסר ממנו 10.",
      schedulingSensitivity: "לכל תהליך עותק משלו של x בטבלת המשתנים ב-PCB; שינוי בבן אינו דורס את x של האב.",
      templateSlots: [
        { slotId: "s1", label: "עדכון x בבן", options: ["x = x + 100", "close(0)", "wait(&status)"] },
        { slotId: "s2", label: "המתנה לבן באב", options: ["wait(&status)", "exit(0)", "fork()"] }
      ],
      correctTokens: { s1: "x = x + 100", s2: "wait(&status)" },
      programLines: [
        "int x = 50;",
        "int pid = fork();",
        "if (pid == 0) {",
        "  {{s1}};",
        "  printf(\"Child:x=%d\\n\", x);",
        "  exit(0);",
        "}",
        "{{s2}};",
        "x = x - 10;",
        "printf(\"Parent:x=%d\\n\", x);"
      ]
    },
    {
      id: "sc_06",
      number: 6,
      category: "Processes & fork()",
      subchapter: "2.1",
      sourceExam: "ממ\"ן 12 — המתנה ממוקדת עם waitpid()",
      title: "6. המתנה לבן ספציפי עם waitpid(pid, &status, 0)",
      goal: "השתמשו ב-waitpid כדי להמתין במפורש לבן לפי ה-PID שלו ולקבל את קוד היציאה שלו.",
      schedulingSensitivity: "waitpid חוסמת את האב ספציפית עד שהתהליך בעל המזהה pid הופך ל-ZOMBIE.",
      templateSlots: [
        { slotId: "s1", label: "קריאת waitpid ממוקדת", options: ["waitpid(pid, &status, 0)", "close(2)", "fork()"] },
        { slotId: "s2", label: "קוד יציאה של הבן", options: ["exit(42)", "wait(&status)", "open(\"a.txt\", O_CREAT)"] }
      ],
      correctTokens: { s1: "waitpid(pid, &status, 0)", s2: "exit(42)" },
      programLines: [
        "int pid = fork();",
        "if (pid == 0) {",
        "  printf(\"Worker:PID_0\\n\");",
        "  {{s2}};",
        "}",
        "{{s1}};",
        "printf(\"Reaped:code=%d\\n\", status);"
      ]
    },
    {
      id: "sc_07",
      number: 7,
      category: "Processes & execve()",
      subchapter: "2.1",
      sourceExam: "מבחן 2023א — דריסת תמונת הזיכרון ב-execve()",
      title: "7. החלפת תוכנית עם execve() ושמירת FDT פתוחים",
      goal: "הריצו execve(\"/bin/wc\") בתהליך הבן וראו כיצד הקוד מוחלף בעוד טבלת הקבצים (FDT) נשמרת!",
      schedulingSensitivity: "אחרי execve מוצלח, השורות שאחריו בתוכנית המקורית של הבן לעולם אינן מתבצעות.",
      templateSlots: [
        { slotId: "s1", label: "החלפת תמונת התהליך", options: ["execve(\"/bin/wc\")", "fork()", "wait(&status)"] },
        { slotId: "s2", label: "איסוף הבן באב", options: ["wait(&status)", "exit(1)", "close(1)"] }
      ],
      correctTokens: { s1: "execve(\"/bin/wc\")", s2: "wait(&status)" },
      programLines: [
        "int pid = fork();",
        "if (pid == 0) {",
        "  {{s1}};",
        "  printf(\"Unreachable!\\n\");",
        "}",
        "{{s2}};",
        "printf(\"ParentAfterExec\\n\");"
      ]
    },
    {
      id: "sc_08",
      number: 8,
      category: "IPC & Pipes",
      subchapter: "2.3",
      sourceExam: "מבחן 2025א — תקשורת Pipe חד-כיוונית בין בן לאב",
      title: "8. צינור IPC חי: pipe(fd) + write() בבן + read() באב",
      goal: "פתחו צינור, סגרו קצוות לא בשימוש, העבירו הודעה מהבן לאב וצפו במצביעי FDT -> SFT -> Pipe Buffer!",
      schedulingSensitivity: "אם האב מתוזמן לפני שהבן כתב ל-pipe, קריאת read() חוסמת את האב (BLOCKED) עד שהבן יכתוב!",
      templateSlots: [
        { slotId: "s1", label: "יצירת צינור בקרנל", options: ["pipe(fd)", "open(\"p\", O_RDONLY)", "fork()"] },
        { slotId: "s2", label: "כתיבה לקצה הכתיבה בבן", options: ["write(fd[1], \"OS94\", 4)", "read(fd[0], buf, 4)", "close(fd[0])"] },
        { slotId: "s3", label: "קריאה מקצה הקריאה באב", options: ["read(fd[0], buf, 4)", "write(fd[1], \"OS94\", 4)", "exit(0)"] }
      ],
      correctTokens: { s1: "pipe(fd)", s2: "write(fd[1], \"OS94\", 4)", s3: "read(fd[0], buf, 4)" },
      programLines: [
        "{{s1}};",
        "int pid = fork();",
        "if (pid == 0) {",
        "  close(fd[0]);",
        "  {{s2}};",
        "  close(fd[1]);",
        "  exit(0);",
        "}",
        "close(fd[1]);",
        "{{s3}};",
        "printf(\"Got:%s\\n\", buf);",
        "wait(&status);"
      ]
    },
    {
      id: "sc_09",
      number: 9,
      category: "IPC & Pipes",
      subchapter: "2.3",
      sourceExam: "מבחן 2024א שאלה 4 — מוקש חסימת EOF ב-Pipe!",
      title: "9. מוקש מבחן קלאסי: קריאה מ-Pipe ללא סגירת קצה הכתיבה",
      goal: "ראו מדוע סגירת fd[1] קריטית כדי שקריאת read() שנייה תחזיר 0 (EOF) ולא תחסום את הקורא לנצח!",
      schedulingSensitivity: "כל עוד refCountWrite > 0 ברשומת ה-SFT של הכתיבה, הקרנל מאמין שייכתבו עוד נתונים.",
      templateSlots: [
        { slotId: "s1", label: "סגירת קצה הכתיבה באב", options: ["close(fd[1])", "close(fd[0])", "wait(&status)"] },
        { slotId: "s2", label: "סגירת קצה הכתיבה בבן אחרי כתיבה", options: ["close(fd[1])", "fork()", "dup2(fd[0], 0)"] }
      ],
      correctTokens: { s1: "close(fd[1])", s2: "close(fd[1])" },
      programLines: [
        "pipe(fd);",
        "int pid = fork();",
        "if (pid == 0) {",
        "  close(fd[0]);",
        "  write(fd[1], \"HI\", 2);",
        "  {{s2}};",
        "  exit(0);",
        "}",
        "{{s1}};",
        "int n1 = read(fd[0], buf, 2);",
        "int n2 = read(fd[0], buf, 2);",
        "printf(\"n1=%d,EOF_n2=%d\\n\", n1, n2);"
      ]
    },
    {
      id: "sc_10",
      number: 10,
      category: "Files & Redirection",
      subchapter: "4.1",
      sourceExam: "מבחן 2023ב — הפניית הפלט הסטנדרטי (stdout) עם dup2()",
      title: "10. הפניית stdout לקובץ עם open() + dup2(f, 1) + close(f)",
      goal: "הפנו את מצביע fd[1] לקובץ log.txt כך שפקודת printf תכתוב ישירות ל-Inode של הקובץ במקום למסך!",
      schedulingSensitivity: "שימו לב בפאנל 2 כיצד הקו של fd[1] עוזב את הטרמינל ומתחבר לרשומת ה-SFT של log.txt.",
      templateSlots: [
        { slotId: "s1", label: "פתיחת קובץ לכתיבה", options: ["open(\"log.txt\", O_WRONLY|O_CREAT)", "pipe(fd)", "close(1)"] },
        { slotId: "s2", label: "שכפול המצביע ל-stdout (1)", options: ["dup2(f, 1)", "dup2(1, f)", "close(f)"] }
      ],
      correctTokens: { s1: "open(\"log.txt\", O_WRONLY|O_CREAT)", s2: "dup2(f, 1)" },
      programLines: [
        "int f = {{s1}};",
        "{{s2}};",
        "close(f);",
        "printf(\"SavedToInode!\\n\");",
        "exit(0);"
      ]
    },
    {
      id: "sc_11",
      number: 11,
      category: "IPC & Pipes",
      subchapter: "2.3",
      sourceExam: "ממ\"ן 13 / מעטפת xv6 — מימוש הצינור ls | wc",
      title: "11. חיווט מלא של צינור Shell: חיבור stdout לבן א' ו-stdin לבן ב'",
      goal: "חווטו את fd[1] אל stdout (1) בתהליך הכותב ואת fd[0] אל stdin (0) בתהליך הקורא לפני execve.",
      schedulingSensitivity: "מדגים בדיוק כיצד המעטפת ב-UNIX וב-xv6 מחברת שני תהליכים דרך Pipe.",
      templateSlots: [
        { slotId: "s1", label: "חיבור stdout לצינור בבן הכותב", options: ["dup2(fd[1], 1)", "dup2(fd[0], 0)", "close(1)"] },
        { slotId: "s2", label: "חיבור stdin לצינור בבן הקורא", options: ["dup2(fd[0], 0)", "dup2(fd[1], 1)", "close(0)"] }
      ],
      correctTokens: { s1: "dup2(fd[1], 1)", s2: "dup2(fd[0], 0)" },
      programLines: [
        "pipe(fd);",
        "int pid = fork();",
        "if (pid == 0) {",
        "  close(fd[0]);",
        "  {{s1}};",
        "  close(fd[1]);",
        "  printf(\"hello_xv6\");",
        "  exit(0);",
        "}",
        "close(fd[1]);",
        "{{s2}};",
        "close(fd[0]);",
        "execve(\"/bin/wc\");"
      ]
    },
    {
      id: "sc_12",
      number: 12,
      category: "Files & SFT Offset",
      subchapter: "4.1",
      sourceExam: "מבחן 2024ב שאלה 5 — שיתוף היסט (Offset) ב-SFT אחרי fork()",
      title: "12. שיתוף File Offset ברשומת SFT בין אב לבן אחרי open() + fork()",
      goal: "פתחו קובץ לפני fork() וראו בפאנל 2 כיצד האב והבן חולקים את אותה רשומת SFT ולכן ההיסט מצטבר!",
      schedulingSensitivity: "ב-Parent-First הקובץ מכיל AB; ב-Child-First הקובץ מכיל BA — אך לעולם לא נדרס תו כי ה-offset משותף ב-SFT!",
      templateSlots: [
        { slotId: "s1", label: "פתיחת הקובץ לפני ה-fork", options: ["open(\"shared.txt\", O_WRONLY|O_CREAT)", "pipe(fd)", "close(0)"] },
        { slotId: "s2", label: "כתיבה בבן", options: ["write(f, \"B\", 1)", "read(f, buf, 1)", "close(f)"] }
      ],
      correctTokens: { s1: "open(\"shared.txt\", O_WRONLY|O_CREAT)", s2: "write(f, \"B\", 1)" },
      programLines: [
        "int f = {{s1}};",
        "int pid = fork();",
        "if (pid == 0) {",
        "  {{s2}};",
        "  exit(0);",
        "}",
        "write(f, \"A\", 1);",
        "wait(&status);",
        "close(f);"
      ]
    },
    {
      id: "sc_13",
      number: 13,
      category: "Files & SFT Offset",
      subchapter: "4.1",
      sourceExam: "מבחן 2023א — שני open() נפרדים אחרי fork() (דריסת נתונים!)",
      title: "13. פתיחת קובץ בנפרד אחרי fork() — שתי רשומות SFT נפרדות (Offset=0 כפול)",
      goal: "השוו לתרחיש 12: כשכל תהליך קורא ל-open() אחרי fork(), נוצרות 2 רשומות SFT נפרדות עם offset=0!",
      schedulingSensitivity: "מכיוון שכל תהליך מתחיל מ-offset=0, התהליך שכותב אחרון דורס את הבייט הראשון ב-Inode!",
      templateSlots: [
        { slotId: "s1", label: "יצירת הבן לפני open", options: ["fork()", "open(\"sep.txt\", O_WRONLY|O_CREAT)", "wait(&status)"] },
        { slotId: "s2", label: "פתיחה עצמאית של אותו קובץ", options: ["open(\"sep.txt\", O_WRONLY|O_CREAT)", "dup2(1, 2)", "pipe(fd)"] }
      ],
      correctTokens: { s1: "fork()", s2: "open(\"sep.txt\", O_WRONLY|O_CREAT)" },
      programLines: [
        "int pid = {{s1}};",
        "int f = {{s2}};",
        "if (pid == 0) {",
        "  write(f, \"C\", 1);",
        "  exit(0);",
        "}",
        "write(f, \"P\", 1);",
        "wait(&status);"
      ]
    },
    {
      id: "sc_14",
      number: 14,
      category: "Synchronization & Semaphores",
      subchapter: "2.3",
      sourceExam: "מבחן 2025א — סנכרון סדר קשיח (Strict Alternation) עם סמפור",
      title: "14. סמפור POSIX: הבטחה שהבן ידפיס ראשון גם ב-Parent-First",
      goal: "השתמשו ב-sem_wait(&s) באב וב-sem_post(&s) בבן (כשערך ההתחלה של s הוא 0) כדי לכפות סדר קבוע!",
      schedulingSensitivity: "גם ב-Parent-First, האב נחסם מיד ב-sem_wait(&s) כי s=0, ומתעורר רק אחרי שהבן קורא ל-sem_post(&s)!",
      templateSlots: [
        { slotId: "s1", label: "שחרור הסמפור בבן", options: ["sem_post(&s)", "sem_wait(&s)", "wait(&status)"] },
        { slotId: "s2", label: "המתנה על הסמפור באב", options: ["sem_wait(&s)", "sem_post(&s)", "exit(0)"] }
      ],
      correctTokens: { s1: "sem_post(&s)", s2: "sem_wait(&s)" },
      programLines: [
        "sem_init(&s, 0);",
        "int pid = fork();",
        "if (pid == 0) {",
        "  printf(\"1:ChildFirst\\n\");",
        "  {{s1}};",
        "  exit(0);",
        "}",
        "{{s2}};",
        "printf(\"2:ParentSecond\\n\");",
        "wait(&status);"
      ]
    },
    {
      id: "sc_15",
      number: 15,
      category: "Synchronization & Semaphores",
      subchapter: "2.4",
      sourceExam: "מבחן 2024א — מניעה הדדית בקטע קריטי (Mutex Semaphore)",
      title: "15. קטע קריטי מוגן עם סמפור בינארי (sem_init(&mutex, 1))",
      goal: "הגנו על הכתיבה המשותפת באמצעות sem_wait(&mutex) ו-sem_post(&mutex) למניעת Race Condition.",
      schedulingSensitivity: "התהליך השני שמנסה להיכנס לקטע הקריטי עובר למצב BLOCKED עד ליציאת הראשון.",
      templateSlots: [
        { slotId: "s1", label: "נעילת הקטע הקריטי", options: ["sem_wait(&mutex)", "sem_post(&mutex)", "fork()"] },
        { slotId: "s2", label: "שחרור הקטע הקריטי", options: ["sem_post(&mutex)", "sem_wait(&mutex)", "exit(0)"] }
      ],
      correctTokens: { s1: "sem_wait(&mutex)", s2: "sem_post(&mutex)" },
      programLines: [
        "sem_init(&mutex, 1);",
        "int pid = fork();",
        "{{s1}};",
        "printf(\"CS:pid_branch=%d\\n\", pid);",
        "{{s2}};",
        "if (pid == 0) {",
        "  exit(0);",
        "}",
        "wait(&status);"
      ]
    },
    {
      id: "sc_16",
      number: 16,
      category: "Synchronization & Semaphores",
      subchapter: "2.4",
      sourceExam: "מבחן 2023ב — יצרן-צרכן עם סמפור סופר וצינור",
      title: "16. סנכרון יצרן-צרכן בין תהליכים עם Pipe ו-Semaphore",
      goal: "השלימו את פרוטוקול היצרן (בן) והצרכן (אב) שמתאמים העברת פריט דרך ה-Pipe.",
      schedulingSensitivity: "מדגים תיאום מלא בין באפר ה-Pipe בקרנל לבין סמפור האיתות items.",
      templateSlots: [
        { slotId: "s1", label: "איתות היצרן שיש פריט מוכן", options: ["sem_post(&items)", "sem_wait(&items)", "close(fd[0])"] },
        { slotId: "s2", label: "המתנת הצרכן לפריט", options: ["sem_wait(&items)", "sem_post(&items)", "exit(0)"] }
      ],
      correctTokens: { s1: "sem_post(&items)", s2: "sem_wait(&items)" },
      programLines: [
        "sem_init(&items, 0);",
        "pipe(fd);",
        "int pid = fork();",
        "if (pid == 0) {",
        "  write(fd[1], \"ITEM1\", 5);",
        "  {{s1}};",
        "  exit(0);",
        "}",
        "{{s2}};",
        "read(fd[0], buf, 5);",
        "printf(\"Consumed:%s\\n\", buf);",
        "wait(&status);"
      ]
    },
    {
      id: "sc_17",
      number: 17,
      category: "Processes & Zombies",
      subchapter: "2.1",
      sourceExam: "מבחן 2022א — תהליך Zombie מול תהליך יתום (Orphan -> init)",
      title: "17. מחזור חיי Zombie ושחרור PCB בקריאת wait(&status)",
      goal: "עקבו בפאנל 1 אחר מצב הבן שהופך ל-ZOMBIE ברגע קריאת exit(9) ונשאר בטבלת הקרנל עד שהאב קורא ל-wait.",
      schedulingSensitivity: "ב-Child-First הבן מסיים מוקדם וממתין במצב ZOMBIE (אדום/כתום) עד שהאב מגיע לשורת ה-wait.",
      templateSlots: [
        { slotId: "s1", label: "סיום הבן והפיכה ל-ZOMBIE", options: ["exit(9)", "wait(&status)", "fork()"] },
        { slotId: "s2", label: "קצירת ה-ZOMBIE באב", options: ["wait(&status)", "close(0)", "exit(0)"] }
      ],
      correctTokens: { s1: "exit(9)", s2: "wait(&status)" },
      programLines: [
        "int pid = fork();",
        "if (pid == 0) {",
        "  printf(\"ChildExiting\\n\");",
        "  {{s1}};",
        "}",
        "printf(\"ParentBeforeWait\\n\");",
        "{{s2}};",
        "printf(\"ZombieCleared:status=%d\\n\", status);"
      ]
    },
    {
      id: "sc_18",
      number: 18,
      category: "xv6 & Containers",
      subchapter: "10.3",
      sourceExam: "ממ\"ן 11/12 ב-xv6 — קריאת מערכת cps190 וטבלת ptable",
      title: "18. הדמיית xv6: יצירת תהליך ובדיקת טבלת תהליכים (cps190)",
      goal: "צרו תהליך בן ובדקו את הפלט של אמולציית קריאת המערכת לסריקת התהליכים הפעילים.",
      schedulingSensitivity: "מציג את מצבי התהליכים ב-xv6 (RUNNING / READY / SLEEPING / ZOMBIE).",
      templateSlots: [
        { slotId: "s1", label: "שכפול תהליך ב-xv6", options: ["fork()", "close(0)", "exit(0)"] },
        { slotId: "s2", label: "המתנה לסיום ב-xv6", options: ["wait(&status)", "pipe(fd)", "dup2(1, 2)"] }
      ],
      correctTokens: { s1: "fork()", s2: "wait(&status)" },
      programLines: [
        "int pid = {{s1}};",
        "if (pid == 0) {",
        "  printf(\"xv6_cps:child_running\\n\");",
        "  exit(0);",
        "}",
        "{{s2}};",
        "printf(\"xv6_cps:parent_done\\n\");"
      ]
    },
    {
      id: "sc_19",
      number: 19,
      category: "xv6 & Containers",
      subchapter: "10.6",
      sourceExam: "פרויקט xv6 Pouch Containers — בידוד PID Namespace",
      title: "19. אמולציית PID Namespace ב-xv6 (EXTPID במארח מול PID בקונטיינר)",
      goal: "עקבו אחר תהליך שנוצר ומדפיס את המזהה שלו מול המזהה החיצוני בטבלת הקרנל.",
      schedulingSensitivity: "מדגים כיצד תהליך האב רואה את ה-PID המלא בעוד הבן רואה pid=0 מה-fork.",
      templateSlots: [
        { slotId: "s1", label: "יצירת תהליך הקונטיינר", options: ["fork()", "exit(0)", "wait(&status)"] },
        { slotId: "s2", label: "סיום תהליך הקונטיינר", options: ["exit(0)", "fork()", "close(1)"] }
      ],
      correctTokens: { s1: "fork()", s2: "exit(0)" },
      programLines: [
        "int cpid = {{s1}};",
        "if (cpid == 0) {",
        "  printf(\"ContainerNS:vpid=1\\n\");",
        "  {{s2}};",
        "}",
        "waitpid(cpid, &status, 0);",
        "printf(\"HostNS:extpid=%d\\n\", cpid);"
      ]
    },
    {
      id: "sc_20",
      number: 20,
      category: "IPC & Redirection",
      subchapter: "4.2",
      sourceExam: "מבחן 2025ב שאלה מסכמת — שילוב pipe + dup2 + fork + wait",
      title: "20. תרחיש מבחן משולב: לכידת פלט printf של הבן לתוך משתנה באב!",
      goal: "חברו את stdout של הבן אל קצה הכתיבה של ה-Pipe עם dup2(fd[1], 1), כך שהאב יקרא ב-read() את מה שהבן הדפיס ב-printf!",
      schedulingSensitivity: "אחת משאלות הקוד הנפוצות ביותר במבחני 20594: printf בבן כותב ל-fd[1] שנשאב ע\"י read(fd[0]) באב.",
      templateSlots: [
        { slotId: "s1", label: "הפניית stdout של הבן לצינור", options: ["dup2(fd[1], 1)", "dup2(fd[0], 0)", "close(1)"] },
        { slotId: "s2", label: "קריאת הפלט באב מתוך הצינור", options: ["read(fd[0], buf, 6)", "write(fd[1], buf, 6)", "close(fd[0])"] }
      ],
      correctTokens: { s1: "dup2(fd[1], 1)", s2: "read(fd[0], buf, 6)" },
      programLines: [
        "pipe(fd);",
        "int pid = fork();",
        "if (pid == 0) {",
        "  close(fd[0]);",
        "  {{s1}};",
        "  close(fd[1]);",
        "  printf(\"EXAM99\");",
        "  exit(0);",
        "}",
        "close(fd[1]);",
        "{{s2}};",
        "wait(&status);",
        "printf(\"Captured:%s\\n\", buf);"
      ]
    }
  ];

  // Universal Tap-to-Code Token Palette (for custom sandbox composition without keyboard)
  const TAP_TO_CODE_PALETTE = [
    { label: "int pid = fork();", line: "int pid = fork();" },
    { label: "if (pid == 0) {", line: "if (pid == 0) {" },
    { label: "}", line: "}" },
    { label: "wait(&status);", line: "wait(&status);" },
    { label: "waitpid(pid, &status, 0);", line: "waitpid(pid, &status, 0);" },
    { label: "exit(0);", line: "exit(0);" },
    { label: "pipe(fd);", line: "pipe(fd);" },
    { label: "dup2(fd[1], 1);", line: "dup2(fd[1], 1);" },
    { label: "dup2(fd[0], 0);", line: "dup2(fd[0], 0);" },
    { label: "close(fd[0]);", line: "close(fd[0]);" },
    { label: "close(fd[1]);", line: "close(fd[1]);" },
    { label: "int f = open(\"out.txt\", O_WRONLY|O_CREAT);", line: "int f = open(\"out.txt\", O_WRONLY|O_CREAT);" },
    { label: "dup2(f, 1);", line: "dup2(f, 1);" },
    { label: "write(fd[1], \"OS\", 2);", line: "write(fd[1], \"OS\", 2);" },
    { label: "read(fd[0], buf, 2);", line: "read(fd[0], buf, 2);" },
    { label: "printf(\"pid=%d,buf=%s\\n\", pid, buf);", line: "printf(\"pid=%d,buf=%s\\n\", pid, buf);" },
    { label: "sem_init(&s, 0);", line: "sem_init(&s, 0);" },
    { label: "sem_wait(&s);", line: "sem_wait(&s);" },
    { label: "sem_post(&s);", line: "sem_post(&s);" },
    { label: "execve(\"/bin/wc\");", line: "execve(\"/bin/wc\");" }
  ];

  // ============================================================================
  // 4. REAL C/POSIX/xv6 AST COMPILER & FLATTENER (Live AST Interpreter)
  // ============================================================================
  class PosixAstCompiler {
    /**
     * Parses line-oriented C/POSIX/xv6 source into both a hierarchical AST tree
     * and a flattened instruction array with jump targets (`jumpIfFalse`, `jumpTo`)
     * so each Process Control Block (PCB) can execute step-by-step using its own `pc`!
     */
    static compile(linesInput) {
      const rawLines = Array.isArray(linesInput)
        ? linesInput.slice()
        : String(linesInput || "").split(/\r?\n/);

      const instructions = [];
      const astRoot = { type: "Program", body: [] };
      const blockStack = [];

      for (let i = 0; i < rawLines.length; i++) {
        const raw = rawLines[i];
        const trimmed = String(raw || "").trim();
        if (!trimmed || trimmed.startsWith("//")) continue;

        if (trimmed.includes("{{")) {
          return {
            ok: false,
            error: `שורה ${i + 1} מכילה חריץ אסימון שטרם הושלם (${trimmed}). לחצו על אסימון מתאים כדי להשלים!`,
            instructions: [],
            ast: astRoot
          };
        }

        // Handle closing brace `}` or `} else {`
        if (trimmed === "}" || trimmed === "};") {
          const openBlock = blockStack.pop();
          if (openBlock && openBlock.type === "if") {
            instructions[openBlock.instrIndex].jumpIfFalse = instructions.length;
          } else if (openBlock && openBlock.type === "else") {
            instructions[openBlock.instrIndex].jumpTarget = instructions.length;
          }
          continue;
        }

        if (/^\}\s*else\s*\{$/.test(trimmed) || /^else\s*\{$/.test(trimmed)) {
          const prevIf = blockStack.pop();
          const elseJumpIdx = instructions.length;
          instructions.push({
            pc: elseJumpIdx,
            lineNo: i + 1,
            source: trimmed,
            ast: { type: "ElseJump", jumpTarget: null }
          });
          if (prevIf && prevIf.type === "if") {
            instructions[prevIf.instrIndex].jumpIfFalse = instructions.length;
          }
          blockStack.push({ type: "else", instrIndex: elseJumpIdx });
          continue;
        }

        const parsedNode = PosixAstCompiler.parseStatement(trimmed, i + 1);
        const instrIndex = instructions.length;
        const instr = {
          pc: instrIndex,
          lineNo: i + 1,
          source: trimmed,
          ast: parsedNode,
          jumpIfFalse: null,
          jumpTarget: null
        };
        instructions.push(instr);
        astRoot.body.push(parsedNode);

        if (parsedNode.type === "IfStatement") {
          blockStack.push({ type: "if", instrIndex });
        }
      }

      // Close any unclosed blocks gracefully at EOF
      while (blockStack.length > 0) {
        const blk = blockStack.pop();
        if (blk.type === "if") {
          instructions[blk.instrIndex].jumpIfFalse = instructions.length;
        } else if (blk.type === "else") {
          instructions[blk.instrIndex].jumpTarget = instructions.length;
        }
      }

      return {
        ok: true,
        instructions,
        ast: astRoot
      };
    }

    static parseStatement(stmtStr, lineNo) {
      const clean = stmtStr.replace(/;$/, "").trim();

      // 1. If condition: `if (pid == 0) {` or `if (a > 0) {`
      const ifMatch = clean.match(/^if\s*\((.+)\)\s*\{?$/);
      if (ifMatch) {
        return {
          type: "IfStatement",
          lineNo,
          condition: PosixAstCompiler.parseCondition(ifMatch[1].trim())
        };
      }

      // 2. Assignment with syscall or arithmetic: `[int] var = expr`
      const assignMatch = clean.match(/^(?:int\s+)?([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (assignMatch) {
        const targetVar = assignMatch[1];
        const rhs = assignMatch[2].trim();
        const callNode = PosixAstCompiler.tryParseCall(rhs, lineNo);
        if (callNode) {
          callNode.assignTo = targetVar;
          return callNode;
        }
        return {
          type: "Assignment",
          lineNo,
          targetVar,
          expr: PosixAstCompiler.parseArithmeticExpr(rhs)
        };
      }

      // 3. Direct syscall / function call
      const directCall = PosixAstCompiler.tryParseCall(clean, lineNo);
      if (directCall) return directCall;

      // 4. Variable declaration e.g. `int fd[2]`
      return {
        type: "NoOpDeclaration",
        lineNo,
        raw: clean
      };
    }

    static parseCondition(condStr) {
      const ops = ["==", "!=", "<=", ">=", "<", ">"];
      for (const op of ops) {
        const idx = condStr.indexOf(op);
        if (idx !== -1) {
          return {
            op,
            left: condStr.slice(0, idx).trim(),
            right: condStr.slice(idx + op.length).trim()
          };
        }
      }
      return { op: "!=", left: condStr, right: "0" };
    }

    static parseArithmeticExpr(exprStr) {
      const plusIdx = exprStr.indexOf("+");
      if (plusIdx !== -1) {
        return {
          op: "+",
          left: exprStr.slice(0, plusIdx).trim(),
          right: exprStr.slice(plusIdx + 1).trim()
        };
      }
      const minusIdx = exprStr.indexOf("-");
      if (minusIdx > 0) {
        return {
          op: "-",
          left: exprStr.slice(0, minusIdx).trim(),
          right: exprStr.slice(minusIdx + 1).trim()
        };
      }
      return { op: "literal", value: exprStr.trim() };
    }

    static splitArgs(argText) {
      const args = [];
      let cur = "";
      let inQuotes = false;
      for (let i = 0; i < argText.length; i++) {
        const ch = argText[i];
        if (ch === '"' && argText[i - 1] !== "\\") {
          inQuotes = !inQuotes;
          cur += ch;
        } else if (ch === "," && !inQuotes) {
          args.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      if (cur.trim()) args.push(cur.trim());
      return args;
    }

    static stripQuotes(s) {
      const t = String(s || "").trim();
      if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
        return t.slice(1, -1).replace(/\\n/g, "\n");
      }
      return t;
    }

    static tryParseCall(expr, lineNo) {
      const m = expr.match(/^([a-zA-Z_]\w*)\s*\((.*)\)$/);
      if (!m) return null;
      const fn = m[1];
      const args = PosixAstCompiler.splitArgs(m[2]);

      switch (fn) {
        case "fork":
          return { type: "Syscall", syscall: "fork", lineNo, args: [], assignTo: null };
        case "wait":
          return { type: "Syscall", syscall: "wait", lineNo, args, assignTo: null };
        case "waitpid":
          return { type: "Syscall", syscall: "waitpid", lineNo, args, assignTo: null };
        case "exit":
          return { type: "Syscall", syscall: "exit", lineNo, args, assignTo: null };
        case "execve":
          return { type: "Syscall", syscall: "execve", lineNo, args, assignTo: null };
        case "pipe":
          return { type: "Syscall", syscall: "pipe", lineNo, args, assignTo: null };
        case "dup2":
          return { type: "Syscall", syscall: "dup2", lineNo, args, assignTo: null };
        case "close":
          return { type: "Syscall", syscall: "close", lineNo, args, assignTo: null };
        case "open":
          return { type: "Syscall", syscall: "open", lineNo, args, assignTo: null };
        case "read":
          return { type: "Syscall", syscall: "read", lineNo, args, assignTo: null };
        case "write":
          return { type: "Syscall", syscall: "write", lineNo, args, assignTo: null };
        case "printf":
          return { type: "Syscall", syscall: "printf", lineNo, args, assignTo: null };
        case "sem_init":
          return { type: "Syscall", syscall: "sem_init", lineNo, args, assignTo: null };
        case "sem_wait":
        case "down":
          return { type: "Syscall", syscall: "sem_wait", lineNo, args, assignTo: null };
        case "sem_post":
        case "up":
          return { type: "Syscall", syscall: "sem_post", lineNo, args, assignTo: null };
        default:
          return { type: "Syscall", syscall: fn, lineNo, args, assignTo: null };
      }
    }
  }

  // ============================================================================
  // 5. VIRTUAL KERNEL STATE ENGINE (Real PCB Cloning, FDT->SFT->Inode/Pipe, Semaphores)
  // ============================================================================
  class VirtualKernelState {
    constructor(options) {
      this.options = options || {};
      this.schedulerPolicy = this.options.schedulerPolicy || "parent_first"; // "parent_first" | "child_first" | "round_robin"
      this.sound = this.options.sound || new ProceduralKernelSound();
      this.reset([]);
    }

    reset(programLines) {
      this.stepCount = 0;
      this.nextPid = 100;
      this.nextSftId = 1;
      this.nextInodeId = 50;
      this.nextPipeId = 1;
      this.selectedPid = 100;

      const compiled = PosixAstCompiler.compile(programLines || []);
      this.compileResult = compiled;
      this.instructions = compiled.instructions || [];
      this.ast = compiled.ast;

      // Global Kernel Inode / Device / Pipe Tables
      this.inodes = [
        { inodeId: 1, type: "TTY_IN", name: "/dev/tty_in (Keyboard)", data: "", size: 0, refCount: 1 },
        { inodeId: 2, type: "TTY_OUT", name: "/dev/tty_out (Screen)", data: "", size: 0, refCount: 2 },
        { inodeId: 10, type: "FILE", name: "notes.txt", data: "OpenU_20594", size: 11, refCount: 1 }
      ];

      this.pipes = [];

      // System-Wide Open File Table (SFT)
      this.sft = [
        { sftId: 1, mode: "R", offset: 0, refCount: 1, targetType: "INODE", targetId: 1, label: "TTY_IN" },
        { sftId: 2, mode: "W", offset: 0, refCount: 2, targetType: "INODE", targetId: 2, label: "TTY_OUT" }
      ];
      this.nextSftId = 3;

      // Kernel Semaphores
      this.semaphores = {
        s: { name: "s", value: 0, waitQueue: [] },
        mutex: { name: "mutex", value: 1, waitQueue: [] },
        items: { name: "items", value: 0, waitQueue: [] }
      };

      // Initial Root Process (PID 100)
      const rootProc = {
        pid: 100,
        ppid: 1,
        name: "main",
        state: "RUNNING", // RUNNING | READY | BLOCKED | ZOMBIE
        blockedOn: null,
        waitTargetPid: null,
        waitStatusVar: "status",
        exitCode: null,
        pc: 0,
        vars: {
          pid: 0,
          status: 0,
          x: 0,
          buf: '""',
          fd0: -1,
          fd1: -1
        },
        fdt: {
          0: 1, // stdin -> SFT #1
          1: 2, // stdout -> SFT #2
          2: 2, // stderr -> SFT #2
          3: null,
          4: null
        },
        execImage: null
      };

      this.processes = [rootProc];
      this.stdoutLines = [];
      this.stdoutRaw = "";
      this.traceLog = [
        {
          step: 0,
          pid: 100,
          syscall: "BOOT",
          detail: "תהליך האב הראשי (PID=100) אותחל במצב RUNNING עם FDT[0,1,2] מחוברים לטרמינל."
        }
      ];

      this.recomputeRunningProcess();
      return this.getSnapshot();
    }

    setSchedulerPolicy(policy, preferredPid) {
      if (policy) this.schedulerPolicy = policy;
      if (preferredPid !== undefined && preferredPid !== null) {
        this.selectedPid = Number(preferredPid);
      }
      this.recomputeRunningProcess();
      return this.getSnapshot();
    }

    selectProcessToRun(pid) {
      const proc = this.getProcess(Number(pid));
      if (!proc || (proc.state !== "READY" && proc.state !== "RUNNING")) {
        return this.getSnapshot();
      }
      this.selectedPid = proc.pid;
      for (const p of this.processes) {
        if (p.state === "RUNNING") p.state = "READY";
      }
      proc.state = "RUNNING";
      this.logEvent(proc.pid, "SCHED", `המתזמן בחר ידנית להריץ את תהליך PID=${proc.pid} בצעד הבא.`);
      return this.getSnapshot();
    }

    getProcess(pid) {
      return this.processes.find((p) => p.pid === pid) || null;
    }

    getSftEntry(sftId) {
      if (sftId === null || sftId === undefined) return null;
      return this.sft.find((e) => e.sftId === sftId) || null;
    }

    getInode(inodeId) {
      return this.inodes.find((ino) => ino.inodeId === inodeId) || null;
    }

    getPipe(pipeId) {
      return this.pipes.find((p) => p.pipeId === pipeId) || null;
    }

    recomputeRunningProcess() {
      const runnable = this.processes.filter((p) => p.state === "RUNNING" || p.state === "READY");
      if (runnable.length === 0) return null;

      for (const p of runnable) {
        p.state = "READY";
      }

      let chosen = null;
      // If user explicitly clicked a runnable PCB card, honor it if runnable
      if (this.selectedPid) {
        chosen = runnable.find((p) => p.pid === this.selectedPid) || null;
      }

      if (!chosen) {
        if (this.schedulerPolicy === "child_first") {
          chosen = runnable.slice().sort((a, b) => b.pid - a.pid)[0];
        } else {
          // parent_first default: lowest PID runs first
          chosen = runnable.slice().sort((a, b) => a.pid - b.pid)[0];
        }
      }

      if (chosen) {
        chosen.state = "RUNNING";
        this.selectedPid = chosen.pid;
      }
      return chosen;
    }

    resolveValue(proc, token) {
      const t = String(token || "").trim();
      if (t === "fd[0]") return proc.vars["fd[0]"] !== undefined ? proc.vars["fd[0]"] : proc.vars.fd0;
      if (t === "fd[1]") return proc.vars["fd[1]"] !== undefined ? proc.vars["fd[1]"] : proc.vars.fd1;
      if (t === "STDIN_FILENO") return 0;
      if (t === "STDOUT_FILENO") return 1;
      if (t === "STDERR_FILENO") return 2;
      if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
        return PosixAstCompiler.stripQuotes(t);
      }
      const num = Number(t);
      if (!Number.isNaN(num)) return num;
      if (t in proc.vars) {
        const val = proc.vars[t];
        if (typeof val === "string" && val.startsWith('"') && val.endsWith('"')) {
          return val.slice(1, -1);
        }
        return val;
      }
      return t;
    }

    evaluateCondition(proc, cond) {
      const l = this.resolveValue(proc, cond.left);
      const r = this.resolveValue(proc, cond.right);
      switch (cond.op) {
        case "==": return l == r;
        case "!=": return l != r;
        case "<=": return Number(l) <= Number(r);
        case ">=": return Number(l) >= Number(r);
        case "<":  return Number(l) < Number(r);
        case ">":  return Number(l) > Number(r);
        default:   return Boolean(l);
      }
    }

    allocateLowestFd(proc) {
      for (let fd = 0; fd <= 5; fd++) {
        if (proc.fdt[fd] === null || proc.fdt[fd] === undefined) {
          return fd;
        }
      }
      return 3;
    }

    decrementSftRef(sftId) {
      const entry = this.getSftEntry(sftId);
      if (!entry) return;
      entry.refCount = Math.max(0, entry.refCount - 1);
      if (entry.targetType === "PIPE") {
        const pipe = this.getPipe(entry.targetId);
        if (pipe) {
          this.recomputePipeRefCounts(pipe);
          // If write end closed (writers == 0), wake up any blocked readers with EOF (0)!
          if (pipe.writers === 0) {
            this.wakePipeReadersOnEof(pipe);
          }
        }
      }
    }

    recomputePipeRefCounts(pipe) {
      let readers = 0;
      let writers = 0;
      for (const proc of this.processes) {
        if (proc.state === "ZOMBIE") continue;
        for (const fdKey of Object.keys(proc.fdt)) {
          const sftId = proc.fdt[fdKey];
          const entry = this.getSftEntry(sftId);
          if (entry && entry.targetType === "PIPE" && entry.targetId === pipe.pipeId) {
            if (entry.mode === "R") readers++;
            if (entry.mode === "W") writers++;
          }
        }
      }
      pipe.readers = readers;
      pipe.writers = writers;
      for (const entry of this.sft) {
        if (entry.targetType === "PIPE" && entry.targetId === pipe.pipeId) {
          entry.refCount = entry.mode === "R" ? readers : writers;
        }
      }
    }

    wakePipeReadersOnEof(pipe) {
      for (const proc of this.processes) {
        if (proc.state === "BLOCKED" && proc.blockedOn === `pipe_exec:${pipe.pipeId}`) {
          proc.state = "READY";
          proc.blockedOn = null;
        }
        if (proc.state === "BLOCKED" && proc.blockedOn === `pipe_read:${pipe.pipeId}`) {
          proc.state = "READY";
          proc.blockedOn = null;
          if (proc.pendingReadAssignVar) {
            proc.vars[proc.pendingReadAssignVar] = 0;
            proc.pendingReadAssignVar = null;
          }
          proc.pc += 1;
          this.logEvent(proc.pid, "EOF_WAKE", `כל קצוות הכתיבה ל-Pipe #${pipe.pipeId} נסגרו (writers=0) -> תהליך PID=${proc.pid} התעורר וקיבל 0 (EOF).`);
        }
      }
    }

    wakePipeReadersOnData(pipe) {
      for (const proc of this.processes) {
        if (proc.state === "BLOCKED" && proc.blockedOn === `pipe_exec:${pipe.pipeId}` && pipe.buffer.length > 0) {
          proc.state = "READY";
          proc.blockedOn = null;
        }
        if (proc.state === "BLOCKED" && proc.blockedOn === `pipe_read:${pipe.pipeId}` && pipe.buffer.length > 0) {
          const n = proc.pendingReadCount || 4;
          const chunk = pipe.buffer.slice(0, n);
          pipe.buffer = pipe.buffer.slice(chunk.length);
          if (proc.pendingReadBufVar) {
            proc.vars[proc.pendingReadBufVar] = `"${chunk}"`;
          }
          if (proc.pendingReadAssignVar) {
            proc.vars[proc.pendingReadAssignVar] = chunk.length;
          }
          proc.state = "READY";
          proc.blockedOn = null;
          proc.pc += 1;
          this.logEvent(proc.pid, "PIPE_WAKE", `נתונים נכתבו ל-Pipe #${pipe.pipeId} -> תהליך PID=${proc.pid} התעורר וקרא "${chunk}" (${chunk.length}B).`);
        }
      }
    }

    closeAllFds(proc) {
      for (const fdKey of Object.keys(proc.fdt)) {
        const sftId = proc.fdt[fdKey];
        if (sftId !== null && sftId !== undefined) {
          this.decrementSftRef(sftId);
          proc.fdt[fdKey] = null;
        }
      }
    }

    writeToFd(proc, fdNum, textData) {
      const sftId = proc.fdt[fdNum];
      const entry = this.getSftEntry(sftId);
      if (!entry) {
        this.logEvent(proc.pid, "EBADF", `שגיאת EBADF: ניסיון כתיבה ל-fd[${fdNum}] סגור!`);
        return -1;
      }
      const str = String(textData ?? "");
      entry.offset += str.length;

      if (entry.targetType === "INODE") {
        const ino = this.getInode(entry.targetId);
        if (ino) {
          if (ino.type === "TTY_OUT") {
            this.stdoutRaw += str;
            this.stdoutLines = this.stdoutRaw.split("\n").filter((x, idx, arr) => idx < arr.length - 1 || x.length > 0);
          } else {
            // Write at offset in file
            const startOff = Math.max(0, entry.offset - str.length);
            const prefix = ino.data.slice(0, startOff);
            const suffix = ino.data.slice(startOff + str.length);
            ino.data = prefix + str + suffix;
            ino.size = ino.data.length;
          }
        }
        return str.length;
      }

      if (entry.targetType === "PIPE") {
        const pipe = this.getPipe(entry.targetId);
        if (pipe) {
          pipe.buffer += str;
          this.wakePipeReadersOnData(pipe);
          return str.length;
        }
      }
      return str.length;
    }

    formatPrintf(proc, fmtRaw, extraArgs) {
      let fmt = PosixAstCompiler.stripQuotes(fmtRaw);
      let argIdx = 0;
      return fmt.replace(/%[ds]/g, (spec) => {
        const rawArg = extraArgs[argIdx++];
        if (rawArg === undefined) return "";
        const val = this.resolveValue(proc, rawArg);
        return String(val);
      });
    }

    logEvent(pid, syscall, detail) {
      this.traceLog.push({
        step: this.stepCount,
        pid,
        syscall,
        detail
      });
    }

    isFinished() {
      return !this.processes.some((p) => p.state === "RUNNING" || p.state === "READY");
    }

    step() {
      if (!this.compileResult || !this.compileResult.ok) {
        return this.getSnapshot();
      }

      const proc = this.recomputeRunningProcess();
      if (!proc) {
        return this.getSnapshot();
      }

      this.stepCount += 1;

      // Check if process reached end of program (implicit exit(0))
      if (proc.pc >= this.instructions.length) {
        this.executeExit(proc, 0, true);
        this.recomputeRunningProcess();
        return this.getSnapshot();
      }

      const instr = this.instructions[proc.pc];
      const node = instr.ast;

      if (node.type === "ElseJump") {
        proc.pc = instr.jumpTarget !== null ? instr.jumpTarget : proc.pc + 1;
        this.logEvent(proc.pid, "BRANCH", `דילוג על בלוק else לשורהPC=${proc.pc}.`);
        this.recomputeRunningProcess();
        return this.getSnapshot();
      }

      if (node.type === "IfStatement") {
        const taken = this.evaluateCondition(proc, node.condition);
        this.sound.playStepTone(taken ? 0.8 : 0.35, 0.06, "sine");
        if (taken) {
          proc.pc += 1;
          this.logEvent(proc.pid, "IF_TRUE", `שורה ${instr.lineNo}: התנאי (${node.condition.left} ${node.condition.op} ${node.condition.right}) התקיים (True) -> כניסה לבלוק.`);
        } else {
          proc.pc = instr.jumpIfFalse !== null ? instr.jumpIfFalse : proc.pc + 1;
          this.logEvent(proc.pid, "IF_FALSE", `שורה ${instr.lineNo}: התנאי (${node.condition.left} ${node.condition.op} ${node.condition.right}) לא התקיים (False) -> דילוג ל-PC=${proc.pc}.`);
        }
        this.recomputeRunningProcess();
        return this.getSnapshot();
      }

      if (node.type === "Assignment") {
        const expr = node.expr;
        let resultVal = 0;
        if (expr.op === "+") {
          resultVal = Number(this.resolveValue(proc, expr.left)) + Number(this.resolveValue(proc, expr.right));
        } else if (expr.op === "-") {
          resultVal = Number(this.resolveValue(proc, expr.left)) - Number(this.resolveValue(proc, expr.right));
        } else {
          resultVal = this.resolveValue(proc, expr.value);
        }
        proc.vars[node.targetVar] = resultVal;
        proc.pc += 1;
        this.sound.playStepTone(0.7, 0.06, "sine");
        this.logEvent(proc.pid, "ASSIGN", `שורה ${instr.lineNo}: המשתנה המקומי ${node.targetVar} עודכן לערך ${resultVal} ב-PCB של PID=${proc.pid}.`);
        this.recomputeRunningProcess();
        return this.getSnapshot();
      }

      if (node.type === "NoOpDeclaration") {
        proc.pc += 1;
        this.logEvent(proc.pid, "DECL", `שורה ${instr.lineNo}: הצהרת משתנים (${node.raw}).`);
        this.recomputeRunningProcess();
        return this.getSnapshot();
      }

      if (node.type === "Syscall") {
        this.sound.playSyscall(node.syscall);
        this.executeSyscall(proc, instr, node);
        if (this.schedulerPolicy === "round_robin") {
          // Rotate selection in round-robin mode
          const readyOthers = this.processes.filter((p) => (p.state === "READY" || p.state === "RUNNING") && p.pid !== proc.pid);
          if (readyOthers.length > 0) {
            this.selectedPid = readyOthers[0].pid;
          }
        } else {
          this.selectedPid = null;
        }
        this.recomputeRunningProcess();
        return this.getSnapshot();
      }

      proc.pc += 1;
      this.recomputeRunningProcess();
      return this.getSnapshot();
    }

    executeSyscall(proc, instr, node) {
      const sys = node.syscall;
      const args = node.args || [];

      if (sys === "fork") {
        this.nextPid += 1;
        const childPid = this.nextPid;

        // Deep-clone PCB variables and FDT pointers
        const clonedVars = Object.assign({}, proc.vars);
        const clonedFdt = Object.assign({}, proc.fdt);

        // Increment SFT refCounts for all open descriptors inherited by child
        for (const fdKey of Object.keys(clonedFdt)) {
          const sftId = clonedFdt[fdKey];
          const sftEntry = this.getSftEntry(sftId);
          if (sftEntry) {
            sftEntry.refCount += 1;
            if (sftEntry.targetType === "PIPE") {
              const pipe = this.getPipe(sftEntry.targetId);
              if (pipe) this.recomputePipeRefCounts(pipe);
            }
          }
        }

        const targetVar = node.assignTo || "pid";
        proc.vars[targetVar] = childPid;
        clonedVars[targetVar] = 0;

        proc.pc += 1;

        const childProc = {
          pid: childPid,
          ppid: proc.pid,
          name: `${proc.name}_child`,
          state: "READY",
          blockedOn: null,
          waitTargetPid: null,
          waitStatusVar: "status",
          exitCode: null,
          pc: proc.pc, // Exact same PC right after fork()!
          vars: clonedVars,
          fdt: clonedFdt,
          execImage: null
        };

        this.processes.push(childProc);
        // Recompute pipe refCounts after pushing childProc
        for (const p of this.pipes) this.recomputePipeRefCounts(p);

        this.logEvent(
          proc.pid,
          "fork()",
          `שורה ${instr.lineNo}: הקרנל שכפל את תהליך PID=${proc.pid} לתהליך בן חדש PID=${childPid} (באב ${targetVar}=${childPid}, בבן ${targetVar}=0; טבלת ה-FDT שוכפלה ב-COW).`
        );
        return;
      }

      if (sys === "wait" || sys === "waitpid") {
        const targetPid = sys === "waitpid" ? Number(this.resolveValue(proc, args[0])) : null;
        const statusArg = sys === "waitpid" ? (args[1] || "&status") : (args[0] || "&status");
        const statusVar = String(statusArg).replace(/^&/, "").trim() || "status";

        const children = this.processes.filter(
          (c) => c.ppid === proc.pid && (targetPid === null || Number.isNaN(targetPid) || targetPid <= 0 || c.pid === targetPid)
        );

        const zombieChild = children.find((c) => c.state === "ZOMBIE");
        if (zombieChild) {
          proc.vars[statusVar] = zombieChild.exitCode ?? 0;
          if (node.assignTo) proc.vars[node.assignTo] = zombieChild.pid;
          zombieChild.reaped = true;
          this.processes = this.processes.filter((p) => p.pid !== zombieChild.pid);
          proc.pc += 1;
          this.logEvent(
            proc.pid,
            `${sys}()`,
            `שורה ${instr.lineNo}: תהליך PID=${proc.pid} אסף מיד את הבן ה-ZOMBIE (PID=${zombieChild.pid}, exit=${zombieChild.exitCode}) ושחרר את ה-PCB שלו.`
          );
          return;
        }

        if (children.length === 0) {
          if (node.assignTo) proc.vars[node.assignTo] = -1;
          proc.pc += 1;
          this.logEvent(proc.pid, `${sys}()`, `שורה ${instr.lineNo}: אין תתי-תהליכים להמתנה (ECHILD = -1).`);
          return;
        }

        // Block parent until child exits!
        proc.state = "BLOCKED";
        proc.blockedOn = targetPid ? `waitpid(${targetPid})` : "wait(any_child)";
        proc.waitTargetPid = targetPid;
        proc.waitStatusVar = statusVar;
        proc.waitAssignVar = node.assignTo || null;
        this.logEvent(
          proc.pid,
          `${sys}()`,
          `שורה ${instr.lineNo}: תהליך PID=${proc.pid} עבר למצב BLOCKED בהמתנה לסיום תהליך הבן.`
        );
        return;
      }

      if (sys === "exit") {
        const code = args.length > 0 ? Number(this.resolveValue(proc, args[0])) || 0 : 0;
        this.executeExit(proc, code, false, instr.lineNo);
        return;
      }

      if (sys === "execve") {
        const progPath = PosixAstCompiler.stripQuotes(args[0] || "/bin/wc");
        proc.execImage = progPath;
        proc.name = progPath.split("/").pop() || "exec";

        // Simulate reading from fd[0] if connected to a Pipe or File and writing summary to fd[1]
        const sftIn = this.getSftEntry(proc.fdt[0]);
        let inputData = "";
        if (sftIn && sftIn.targetType === "PIPE") {
          const pipe = this.getPipe(sftIn.targetId);
          if (pipe) {
            if (pipe.buffer.length === 0 && pipe.writers > 0) {
              proc.state = "BLOCKED";
              proc.blockedOn = `pipe_exec:${pipe.pipeId}`;
              this.logEvent(proc.pid, "execve()", `שורה ${instr.lineNo}: התוכנית "${progPath}" ממתינה לקלט מ-Pipe #${pipe.pipeId} (writers=${pipe.writers}) -> BLOCKED.`);
              return;
            }
            inputData = pipe.buffer;
            pipe.buffer = "";
          }
        }
        const outMsg = inputData
          ? `[exec ${progPath}: read "${inputData}" (${inputData.length}B)]\n`
          : `[exec ${progPath}: PID=${proc.pid} FDT preserved]\n`;
        this.writeToFd(proc, 1, outMsg);
        this.logEvent(
          proc.pid,
          "execve()",
          `שורה ${instr.lineNo}: תמונת הזיכרון של PID=${proc.pid} הוחלפה ב-"${progPath}" תוך שמירה על טבלת ה-FDT הפתוחה! התוכנית החדשה רצה והסתיימה.`
        );
        this.executeExit(proc, 0, true, instr.lineNo);
        return;
      }

      if (sys === "pipe") {
        const pipeId = this.nextPipeId++;
        const readSftId = this.nextSftId++;
        const writeSftId = this.nextSftId++;

        const newPipe = {
          pipeId,
          buffer: "",
          capacity: 4096,
          readers: 1,
          writers: 1
        };
        this.pipes.push(newPipe);

        this.sft.push({
          sftId: readSftId,
          mode: "R",
          offset: 0,
          refCount: 1,
          targetType: "PIPE",
          targetId: pipeId,
          label: `Pipe#${pipeId}[R]`
        });
        this.sft.push({
          sftId: writeSftId,
          mode: "W",
          offset: 0,
          refCount: 1,
          targetType: "PIPE",
          targetId: pipeId,
          label: `Pipe#${pipeId}[W]`
        });

        const rFd = this.allocateLowestFd(proc);
        proc.fdt[rFd] = readSftId;
        const wFd = this.allocateLowestFd(proc);
        proc.fdt[wFd] = writeSftId;

        proc.vars.fd0 = rFd;
        proc.vars.fd1 = wFd;
        proc.vars["fd[0]"] = rFd;
        proc.vars["fd[1]"] = wFd;
        proc.pc += 1;

        this.logEvent(
          proc.pid,
          "pipe()",
          `שורה ${instr.lineNo}: הוקצה Pipe #${pipeId} בקרנל. fd[${rFd}] חובר לקצה הקריאה (SFT #${readSftId}) ו-fd[${wFd}] חובר לקצה הכתיבה (SFT #${writeSftId}).`
        );
        return;
      }

      if (sys === "open") {
        const fileName = PosixAstCompiler.stripQuotes(args[0] || "out.txt");
        const flagsStr = String(args[1] || "O_RDWR");
        const mode = flagsStr.includes("O_WRONLY") ? "W" : (flagsStr.includes("O_RDONLY") ? "R" : "RW");

        let inode = this.inodes.find((x) => x.name === fileName);
        if (!inode) {
          inode = {
            inodeId: this.nextInodeId++,
            type: "FILE",
            name: fileName,
            data: "",
            size: 0,
            refCount: 1
          };
          this.inodes.push(inode);
        } else {
          inode.refCount += 1;
        }

        const sftId = this.nextSftId++;
        this.sft.push({
          sftId,
          mode,
          offset: 0,
          refCount: 1,
          targetType: "INODE",
          targetId: inode.inodeId,
          label: fileName
        });

        const fd = this.allocateLowestFd(proc);
        proc.fdt[fd] = sftId;
        if (node.assignTo) {
          proc.vars[node.assignTo] = fd;
        }
        proc.pc += 1;

        this.logEvent(
          proc.pid,
          "open()",
          `שורה ${instr.lineNo}: הקובץ "${fileName}" (Inode #${inode.inodeId}) נפתח ברשומת SFT #${sftId} (offset=0) ושויך ל-fd[${fd}].`
        );
        return;
      }

      if (sys === "dup2") {
        const oldFd = Number(this.resolveValue(proc, args[0]));
        const newFd = Number(this.resolveValue(proc, args[1]));
        const sourceSftId = proc.fdt[oldFd];

        if (sourceSftId === null || sourceSftId === undefined) {
          proc.pc += 1;
          this.logEvent(proc.pid, "dup2()", `שורה ${instr.lineNo}: שגיאת EBADF — fd[${oldFd}] אינו פתוח.`);
          return;
        }

        if (oldFd !== newFd) {
          if (proc.fdt[newFd] !== null && proc.fdt[newFd] !== undefined) {
            this.decrementSftRef(proc.fdt[newFd]);
          }
          proc.fdt[newFd] = sourceSftId;
          const sftEntry = this.getSftEntry(sourceSftId);
          if (sftEntry) {
            sftEntry.refCount += 1;
            if (sftEntry.targetType === "PIPE") {
              const pipe = this.getPipe(sftEntry.targetId);
              if (pipe) this.recomputePipeRefCounts(pipe);
            }
          }
        }
        if (node.assignTo) proc.vars[node.assignTo] = newFd;
        proc.pc += 1;
        this.logEvent(
          proc.pid,
          "dup2()",
          `שורה ${instr.lineNo}: המצביע fd[${newFd}] הופנה אל רשומת SFT #${sourceSftId} (משותף עם fd[${oldFd}]).`
        );
        return;
      }

      if (sys === "close") {
        const fd = Number(this.resolveValue(proc, args[0]));
        const sftId = proc.fdt[fd];
        if (sftId !== null && sftId !== undefined) {
          proc.fdt[fd] = null;
          this.decrementSftRef(sftId);
          this.logEvent(proc.pid, "close()", `שורה ${instr.lineNo}: תהליך PID=${proc.pid} סגר את fd[${fd}] (SFT #${sftId}).`);
        } else {
          this.logEvent(proc.pid, "close()", `שורה ${instr.lineNo}: fd[${fd}] כבר היה סגור.`);
        }
        proc.pc += 1;
        return;
      }

      if (sys === "write") {
        const fd = Number(this.resolveValue(proc, args[0]));
        const dataVal = String(this.resolveValue(proc, args[1]));
        const maxLen = args[2] !== undefined ? Number(this.resolveValue(proc, args[2])) : dataVal.length;
        const payload = dataVal.slice(0, Math.max(0, maxLen));
        const written = this.writeToFd(proc, fd, payload);
        if (node.assignTo) proc.vars[node.assignTo] = written;
        proc.pc += 1;
        this.logEvent(
          proc.pid,
          "write()",
          `שורה ${instr.lineNo}: תהליך PID=${proc.pid} כתב "${payload}" (${written} בייטים) דרך fd[${fd}].`
        );
        return;
      }

      if (sys === "read") {
        const fd = Number(this.resolveValue(proc, args[0]));
        const bufVar = String(args[1] || "buf").trim();
        const count = args[2] !== undefined ? Number(this.resolveValue(proc, args[2])) : 4;
        const sftId = proc.fdt[fd];
        const entry = this.getSftEntry(sftId);

        if (!entry) {
          if (node.assignTo) proc.vars[node.assignTo] = -1;
          proc.pc += 1;
          this.logEvent(proc.pid, "read()", `שורה ${instr.lineNo}: שגיאת EBADF בקריאה מ-fd[${fd}].`);
          return;
        }

        if (entry.targetType === "PIPE") {
          const pipe = this.getPipe(entry.targetId);
          if (pipe) {
            if (pipe.buffer.length > 0) {
              const chunk = pipe.buffer.slice(0, count);
              pipe.buffer = pipe.buffer.slice(chunk.length);
              entry.offset += chunk.length;
              proc.vars[bufVar] = `"${chunk}"`;
              if (node.assignTo) proc.vars[node.assignTo] = chunk.length;
              proc.pc += 1;
              this.logEvent(
                proc.pid,
                "read()",
                `שורה ${instr.lineNo}: תהליך PID=${proc.pid} קרא "${chunk}" (${chunk.length}B) מתוך Pipe #${pipe.pipeId} אל המשתנה ${bufVar}.`
              );
              return;
            }
            if (pipe.writers === 0) {
              // EOF!
              if (node.assignTo) proc.vars[node.assignTo] = 0;
              proc.pc += 1;
              this.logEvent(
                proc.pid,
                "read()",
                `שורה ${instr.lineNo}: Pipe #${pipe.pipeId} ריק ואין כותבים פתוחים (writers=0) -> read() החזירה 0 (EOF).`
              );
              return;
            }
            // Block waiting for writer or EOF!
            proc.state = "BLOCKED";
            proc.blockedOn = `pipe_read:${pipe.pipeId}`;
            proc.pendingReadBufVar = bufVar;
            proc.pendingReadCount = count;
            proc.pendingReadAssignVar = node.assignTo || null;
            this.logEvent(
              proc.pid,
              "read()",
              `שורה ${instr.lineNo}: Pipe #${pipe.pipeId} ריק אך קצה כתיבה עדיין פתוח (writers=${pipe.writers}) -> תהליך PID=${proc.pid} נחסם (BLOCKED)!`
            );
            return;
          }
        }

        if (entry.targetType === "INODE") {
          const ino = this.getInode(entry.targetId);
          const slice = ino ? ino.data.slice(entry.offset, entry.offset + count) : "";
          entry.offset += slice.length;
          proc.vars[bufVar] = `"${slice}"`;
          if (node.assignTo) proc.vars[node.assignTo] = slice.length;
          proc.pc += 1;
          this.logEvent(
            proc.pid,
            "read()",
            `שורה ${instr.lineNo}: נקראו ${slice.length} בייטים ("${slice}") מ-Inode #${entry.targetId}.`
          );
          return;
        }
      }

      if (sys === "printf") {
        const formatted = this.formatPrintf(proc, args[0] || '""', args.slice(1));
        this.writeToFd(proc, 1, formatted);
        proc.pc += 1;
        this.logEvent(
          proc.pid,
          "printf()",
          `שורה ${instr.lineNo}: תהליך PID=${proc.pid} שלח "${formatted.replace(/\n/g, "\\n")}" דרך fd[1] (stdout).`
        );
        return;
      }

      if (sys === "sem_init") {
        const semName = String(args[0] || "&s").replace(/^&/, "").trim();
        const initVal = Number(this.resolveValue(proc, args[1] || 0));
        this.semaphores[semName] = { name: semName, value: initVal, waitQueue: [] };
        proc.pc += 1;
        this.logEvent(proc.pid, "sem_init()", `שורה ${instr.lineNo}: הסמפור &${semName} אותחל לערך ${initVal}.`);
        return;
      }

      if (sys === "sem_wait") {
        const semName = String(args[0] || "&s").replace(/^&/, "").trim();
        if (!this.semaphores[semName]) {
          this.semaphores[semName] = { name: semName, value: 0, waitQueue: [] };
        }
        const sem = this.semaphores[semName];
        if (sem.value > 0) {
          sem.value -= 1;
          proc.pc += 1;
          this.logEvent(proc.pid, "sem_wait()", `שורה ${instr.lineNo}: הסמפור &${semName} ירד ל-${sem.value} ותהליך PID=${proc.pid} ממשיך.`);
        } else {
          proc.state = "BLOCKED";
          proc.blockedOn = `sem:${semName}`;
          sem.waitQueue.push(proc.pid);
          this.logEvent(proc.pid, "sem_wait()", `שורה ${instr.lineNo}: הסמפור &${semName} שווה 0 -> תהליך PID=${proc.pid} עבר למצב BLOCKED בתור ההמתנה.`);
        }
        return;
      }

      if (sys === "sem_post") {
        const semName = String(args[0] || "&s").replace(/^&/, "").trim();
        if (!this.semaphores[semName]) {
          this.semaphores[semName] = { name: semName, value: 0, waitQueue: [] };
        }
        const sem = this.semaphores[semName];
        if (sem.waitQueue.length > 0) {
          const wokenPid = sem.waitQueue.shift();
          const wokenProc = this.getProcess(wokenPid);
          if (wokenProc) {
            wokenProc.state = "READY";
            wokenProc.blockedOn = null;
            wokenProc.pc += 1;
            this.logEvent(
              proc.pid,
              "sem_post()",
              `שורה ${instr.lineNo}: תהליך PID=${proc.pid} קרא ל-sem_post(&${semName}) והעיר את תהליך PID=${wokenPid} ממצב BLOCKED ל-READY!`
            );
          }
        } else {
          sem.value += 1;
          this.logEvent(proc.pid, "sem_post()", `שורה ${instr.lineNo}: הסמפור &${semName} עלה ל-${sem.value}.`);
        }
        proc.pc += 1;
        return;
      }

      proc.pc += 1;
    }

    executeExit(proc, exitCode, isImplicit, lineNo) {
      proc.exitCode = exitCode;
      proc.state = "ZOMBIE";
      proc.blockedOn = null;
      this.closeAllFds(proc);

      const parent = this.getProcess(proc.ppid);
      if (
        parent &&
        parent.state === "BLOCKED" &&
        parent.blockedOn &&
        parent.blockedOn.startsWith("wait") &&
        (!parent.waitTargetPid || parent.waitTargetPid === proc.pid)
      ) {
        parent.state = "READY";
        parent.blockedOn = null;
        if (parent.waitStatusVar) {
          parent.vars[parent.waitStatusVar] = exitCode;
        }
        if (parent.waitAssignVar) {
          parent.vars[parent.waitAssignVar] = proc.pid;
        }
        parent.pc += 1;
        this.processes = this.processes.filter((p) => p.pid !== proc.pid);
        this.logEvent(
          proc.pid,
          "exit()",
          `${lineNo ? `שורה ${lineNo}: ` : ""}תהליך PID=${proc.pid} סיים ב-exit(${exitCode}). האב הממתין (PID=${parent.pid}) התעורר מ-wait(), קצר את ה-ZOMBIE וקיבל status=${exitCode}.`
        );
      } else {
        this.logEvent(
          proc.pid,
          "exit()",
          `${lineNo ? `שורה ${lineNo}: ` : ""}תהליך PID=${proc.pid} סגר את כל ה-FDs שלו ועבר למצב ZOMBIE (exitCode=${exitCode}) עד שהאב יקרא ל-wait().`
        );
      }
    }

    runToCompletion(maxSteps) {
      const limit = maxSteps || 80;
      let guard = 0;
      while (!this.isFinished() && guard < limit) {
        this.step();
        guard++;
      }
      return this.getSnapshot();
    }

    getSnapshot() {
      return {
        stepCount: this.stepCount,
        schedulerPolicy: this.schedulerPolicy,
        selectedPid: this.selectedPid,
        isFinished: this.isFinished(),
        compileOk: this.compileResult ? this.compileResult.ok : false,
        compileError: this.compileResult ? this.compileResult.error : null,
        instructions: this.instructions,
        ast: this.ast,
        processes: this.processes.map((p) => ({
          pid: p.pid,
          ppid: p.ppid,
          name: p.name,
          state: p.state,
          blockedOn: p.blockedOn,
          exitCode: p.exitCode,
          pc: p.pc,
          currentSource: this.instructions[p.pc] ? this.instructions[p.pc].source : "/* EOF -> exit(0) */",
          currentLineNo: this.instructions[p.pc] ? this.instructions[p.pc].lineNo : null,
          vars: Object.assign({}, p.vars),
          fdt: Object.assign({}, p.fdt),
          execImage: p.execImage
        })),
        sft: this.sft.map((e) => Object.assign({}, e)),
        inodes: this.inodes.map((i) => Object.assign({}, i)),
        pipes: this.pipes.map((p) => Object.assign({}, p)),
        semaphores: Object.keys(this.semaphores).map((k) => ({
          name: this.semaphores[k].name,
          value: this.semaphores[k].value,
          waitQueue: this.semaphores[k].waitQueue.slice()
        })),
        stdoutRaw: this.stdoutRaw,
        stdoutLines: this.stdoutLines.slice(),
        traceLog: this.traceLog.slice()
      };
    }
  }

  // ============================================================================
  // 6. PURE #FFFFFF SVG RENDERERS FOR PANEL 1 (PROCESS TREE) & PANEL 2 (FDT->SFT->INODE/PIPE)
  // ============================================================================
  class KernelDiagramRenderer {
    static escapeXml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    static renderProcessTreeSvg(snapshot) {
      const procs = snapshot.processes || [];
      const semaphores = snapshot.semaphores || [];
      const width = 620;
      const rowH = 108;
      const height = Math.max(175, 58 + Math.ceil(procs.length / 2) * rowH + (semaphores.length ? 42 : 0));

      const stateColors = {
        RUNNING: { bg: "#ecfdf5", stroke: "#10b981", badgeBg: "#10b981", text: "#065f46" },
        READY:   { bg: "#eff6ff", stroke: "#0ea5e9", badgeBg: "#0ea5e9", text: "#1e40af" },
        BLOCKED: { bg: "#fffbeb", stroke: "#f59e0b", badgeBg: "#f59e0b", text: "#92400e" },
        ZOMBIE:  { bg: "#fef2f2", stroke: "#ef4444", badgeBg: "#ef4444", text: "#991b1b" }
      };

      const posMap = {};
      const cardsSvg = [];
      const edgesSvg = [];

      procs.forEach((p, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 22 : 322;
        const y = 44 + row * rowH;
        const w = 276;
        const h = 88;
        posMap[p.pid] = { cx: x + w / 2, topY: y, bottomY: y + h, x, y };

        const st = stateColors[p.state] || stateColors.READY;
        const varsSummary = Object.entries(p.vars || {})
          .filter(([k]) => ["pid", "status", "x", "buf", "p1", "p2", "a", "b", "f", "n1", "n2"].includes(k) && p.vars[k] !== undefined)
          .slice(0, 4)
          .map(([k, v]) => `${k}=${v}`)
          .join(" | ");

        const nextLine = p.state === "ZOMBIE"
          ? `ZOMBIE (exit=${p.exitCode ?? 0})`
          : (p.blockedOn ? `חסום על: ${p.blockedOn}` : `PC=${p.pc}: ${p.currentSource}`);

        cardsSvg.push(
          `<g class="ou-pcb-node" data-pid="${p.pid}" style="cursor:pointer;">` +
            `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${st.bg}" stroke="${st.stroke}" stroke-width="2.2"/>` +
            `<rect x="${x + 10}" y="${y + 8}" width="78" height="20" rx="6" fill="${st.badgeBg}"/>` +
            `<text x="${x + 49}" y="${y + 22}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="bold" fill="#ffffff">${p.state}</text>` +
            `<text x="${x + w - 12}" y="${y + 22}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="12" font-weight="bold" fill="#0f172a">PID=${p.pid} (PPID=${p.ppid})</text>` +
            `<text x="${x + w - 12}" y="${y + 44}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10.5" fill="${st.text}">${KernelDiagramRenderer.escapeXml(varsSummary)}</text>` +
            `<text x="${x + w - 12}" y="${y + 66}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="#334155">${KernelDiagramRenderer.escapeXml(nextLine.slice(0, 38))}</text>` +
          `</g>`
        );
      });

      procs.forEach((p) => {
        if (posMap[p.ppid] && posMap[p.pid]) {
          const parentPos = posMap[p.ppid];
          const childPos = posMap[p.pid];
          edgesSvg.push(
            `<path d="M ${parentPos.cx} ${parentPos.bottomY} C ${parentPos.cx} ${(parentPos.bottomY + childPos.topY) / 2}, ${childPos.cx} ${(parentPos.bottomY + childPos.topY) / 2}, ${childPos.cx} ${childPos.topY}" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="4 3"/>`
          );
        }
      });

      const semBarY = height - 34;
      const semText = semaphores
        .map((s) => `&${s.name}=${s.value}${s.waitQueue.length ? ` [wait:${s.waitQueue.join(",")}]` : ""}`)
        .join("   •   ");

      return (
        `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff !important; border:1.5px solid #cbd5e1; border-radius:12px; width:100%; height:auto; display:block;">` +
          `<rect width="${width}" height="${height}" fill="#ffffff"/>` +
          `<text x="${width - 14}" y="24" text-anchor="end" font-family="Heebo, sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">פאנל 1: עץ תהליכים חי ובוחן PCB (לחצו על תהליך READY כדי לתזמן אותו!)</text>` +
          edgesSvg.join("") +
          cardsSvg.join("") +
          (semaphores.length
            ? `<rect x="18" y="${semBarY - 16}" width="${width - 36}" height="24" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>` +
              `<text x="${width / 2}" y="${semBarY}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="bold" fill="#475569">Semaphores: ${KernelDiagramRenderer.escapeXml(semText)}</text>`
            : "") +
        `</svg>`
      );
    }

    static renderFdtSftInodeSvg(snapshot) {
      const procs = (snapshot.processes || []).filter((p) => p.state !== "ZOMBIE");
      const sft = (snapshot.sft || []).filter((e) => e.refCount > 0);
      const inodes = snapshot.inodes || [];
      const pipes = snapshot.pipes || [];

      const targets = [
        ...pipes.map((p) => ({
          key: `PIPE:${p.pipeId}`,
          title: `Pipe #${p.pipeId} Buffer`,
          sub: `buf="${p.buffer}" (${p.buffer.length}B) | R=${p.readers}, W=${p.writers}`,
          bg: "#fffbeb",
          stroke: "#d97706"
        })),
        ...inodes.map((i) => ({
          key: `INODE:${i.inodeId}`,
          title: `Inode #${i.inodeId}: ${i.name}`,
          sub: i.type === "FILE" ? `data="${i.data}" (${i.size}B)` : i.type,
          bg: "#f0fdf4",
          stroke: "#16a34a"
        }))
      ];

      const width = 640;
      const fdtRowCount = Math.max(1, procs.length * 4);
      const height = Math.max(230, 56 + Math.max(fdtRowCount * 22 + procs.length * 16, sft.length * 44, targets.length * 46));

      const fdtCoords = [];
      const sftCoords = {};
      const targetCoords = {};

      const col1X = 16;
      const col1W = 175;
      const col2X = 232;
      const col2W = 175;
      const col3X = 446;
      const col3W = 178;

      const svgParts = [
        `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff !important; border:1.5px solid #cbd5e1; border-radius:12px; width:100%; height:auto; display:block;">`,
        `<rect width="${width}" height="${height}" fill="#ffffff"/>`,
        `<text x="${col1X + col1W / 2}" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="bold" fill="#1e40af">1. Per-Process FDT</text>`,
        `<text x="${col2X + col2W / 2}" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="bold" fill="#6d28d9">2. System SFT (Offset/Ref)</text>`,
        `<text x="${col3X + col3W / 2}" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="bold" fill="#15803d">3. Inode / Pipe Buffer</text>`
      ];

      // Column 1: Per-Process FDT [0..3]
      let curY = 40;
      procs.forEach((p) => {
        const boxH = 22 + 4 * 19;
        svgParts.push(
          `<rect x="${col1X}" y="${curY}" width="${col1W}" height="${boxH}" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>`,
          `<text x="${col1X + 8}" y="${curY + 15}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="bold" fill="#1e3a8a">PID ${p.pid} FDT</text>`
        );
        for (let fd = 0; fd <= 3; fd++) {
          const fy = curY + 20 + fd * 18;
          const sftId = p.fdt[fd];
          const isOpen = sftId !== null && sftId !== undefined;
          svgParts.push(
            `<rect x="${col1X + 8}" y="${fy}" width="${col1W - 16}" height="15" rx="4" fill="${isOpen ? "#ffffff" : "#f1f5f9"}" stroke="#cbd5e1"/>`,
            `<text x="${col1X + 14}" y="${fy + 11}" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${isOpen ? "#0f172a" : "#94a3b8"}">fd[${fd}] -> ${isOpen ? `SFT#${sftId}` : "CLOSED"}</text>`
          );
          if (isOpen) {
            fdtCoords.push({ x: col1X + col1W - 8, y: fy + 7.5, sftId, pid: p.pid });
          }
        }
        curY += boxH + 10;
      });

      // Column 2: System-Wide Open File Table (SFT)
      sft.forEach((entry, idx) => {
        const sy = 42 + idx * 44;
        sftCoords[entry.sftId] = {
          inX: col2X,
          inY: sy + 18,
          outX: col2X + col2W,
          outY: sy + 18,
          targetKey: `${entry.targetType}:${entry.targetId}`
        };
        svgParts.push(
          `<rect x="${col2X}" y="${sy}" width="${col2W}" height="36" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>`,
          `<text x="${col2X + 8}" y="${sy + 15}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="bold" fill="#4c1d95">SFT #${entry.sftId} [${entry.mode}] (${KernelDiagramRenderer.escapeXml(entry.label)})</text>`,
          `<text x="${col2X + 8}" y="${sy + 29}" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#5b21b6">offset=${entry.offset} | ref=${entry.refCount}</text>`
        );
      });

      // Column 3: Inode & Pipe Buffer Table
      targets.forEach((t, idx) => {
        const ty = 42 + idx * 46;
        targetCoords[t.key] = { inX: col3X, inY: ty + 19 };
        svgParts.push(
          `<rect x="${col3X}" y="${ty}" width="${col3W}" height="38" rx="8" fill="${t.bg}" stroke="${t.stroke}" stroke-width="1.6"/>`,
          `<text x="${col3X + 8}" y="${ty + 15}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="bold" fill="#0f172a">${KernelDiagramRenderer.escapeXml(t.title)}</text>`,
          `<text x="${col3X + 8}" y="${ty + 29}" font-family="JetBrains Mono, monospace" font-size="9" fill="#334155">${KernelDiagramRenderer.escapeXml(t.sub.slice(0, 30))}</text>`
        );
      });

      // Live Pointer Connectors: FDT -> SFT and SFT -> Inode/Pipe
      const colors = ["#2563eb", "#059669", "#d97706", "#dc2626"];
      fdtCoords.forEach((fc, idx) => {
        const sc = sftCoords[fc.sftId];
        if (sc) {
          const stroke = colors[fc.pid % colors.length];
          svgParts.push(
            `<path d="M ${fc.x} ${fc.y} C ${(fc.x + sc.inX) / 2} ${fc.y}, ${(fc.x + sc.inX) / 2} ${sc.inY}, ${sc.inX} ${sc.inY}" fill="none" stroke="${stroke}" stroke-width="1.8"/>`
          );
        }
      });

      Object.keys(sftCoords).forEach((sftId) => {
        const sc = sftCoords[sftId];
        const tc = targetCoords[sc.targetKey];
        if (tc) {
          svgParts.push(
            `<path d="M ${sc.outX} ${sc.outY} C ${(sc.outX + tc.inX) / 2} ${sc.outY}, ${(sc.outX + tc.inX) / 2} ${tc.inY}, ${tc.inX} ${tc.inY}" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2"/>`
          );
        }
      });

      svgParts.push(`</svg>`);
      return svgParts.join("");
    }
  }

  // ============================================================================
  // 7. WEEKLY LEAGUES & 1v1 DUELS ENGINES (Preserved & Integrated)
  // ============================================================================
  class SocialLeaguesEngine {
    constructor(state, supabaseConfig) {
      this.state = state;
      this.supabase = supabaseConfig || null;
    }

    configureSupabase(url, anonKey) {
      this.supabase = url && anonKey ? { url: url.replace(/\/$/, ""), anonKey } : null;
      return !!this.supabase;
    }

    getCurrentTier(xp) {
      let current = LEAGUE_TIERS[0];
      for (const t of LEAGUE_TIERS) {
        if (xp >= t.minXp) current = t;
      }
      return current;
    }

    getWeeklyCohortBoard() {
      const playerXp = this.state.xp || 0;
      const entries = SMART_BOT_PROFILES.map((b, idx) => ({
        id: b.id,
        name: b.name,
        avatar: b.avatar,
        friendCode: b.friendCode,
        weeklyXp: b.baseXp + ((idx * 37) % 120),
        isMe: false,
        isFriend: (this.state.friends || []).includes(b.friendCode)
      }));
      entries.push({
        id: "me",
        name: this.state.playerName || "יאיר קורצמן (אתה)",
        avatar: "🦁",
        friendCode: this.state.friendCode,
        weeklyXp: playerXp,
        isMe: true,
        isFriend: false
      });
      entries.sort((a, b) => b.weeklyXp - a.weeklyXp);
      return entries.slice(0, 20).map((row, idx) => {
        const rank = idx + 1;
        let zone = "safe";
        if (rank <= 5) zone = "promote";
        else if (rank >= 16) zone = "demote";
        return Object.assign({}, row, { rank, zone });
      });
    }

    addFriendByCode(code) {
      const clean = String(code || "").trim().toUpperCase();
      if (!/^OU-[A-Z0-9]{4,8}$/.test(clean)) {
        return { ok: false, message: "פורמט קוד חבר לא תקין (דוגמה: OU-DAN88)" };
      }
      if (clean === this.state.friendCode) {
        return { ok: false, message: "לא ניתן להוסיף את קוד החבר של עצמך." };
      }
      this.state.friends = this.state.friends || [];
      if (!this.state.friends.includes(clean)) {
        this.state.friends.push(clean);
      }
      const bot = SMART_BOT_PROFILES.find((b) => b.friendCode === clean);
      return {
        ok: true,
        friendCode: clean,
        friendName: bot ? bot.name : `סטודנט (${clean})`,
        message: bot ? `${bot.name} נוסף לרשימת החברים!` : `קוד ${clean} נוסף (יסונכרן מול Supabase).`
      };
    }

    getFriendsList() {
      const codes = this.state.friends || [];
      return codes.map((c) => {
        const bot = SMART_BOT_PROFILES.find((b) => b.friendCode === c);
        return bot || { id: c, name: `חבר (${c})`, avatar: "🎓", friendCode: c, baseXp: 900, speedMs: 6000, accuracy: 0.75 };
      });
    }
  }

  class KernelDuelEngine {
    constructor(state) {
      this.state = state;
      this.activeDuel = null;
    }

    startDuel(opponent, mode) {
      const opp = opponent || SMART_BOT_PROFILES[0];
      const pool = DUEL_QUESTIONS.slice().sort(() => 0.5 - Math.random()).slice(0, 5);
      this.activeDuel = {
        mode: mode || "ghost",
        opponent: opp,
        questions: pool,
        roundIndex: 0,
        playerScore: 0,
        opponentScore: 0,
        combo: 1.0,
        clashState: "ready",
        playerPos: 15,
        opponentPos: 85,
        roundTimeLimitMs: 20000,
        roundStartMs: Date.now(),
        history: []
      };
      return this.activeDuel;
    }

    submitRound(selectedIndex, elapsedMs) {
      if (!this.activeDuel) throw new Error("No active duel");
      const d = this.activeDuel;
      const q = d.questions[d.roundIndex];
      const clampedMs = Math.min(d.roundTimeLimitMs, Math.max(0, Number(elapsedMs) || 0));
      const isTimeout = selectedIndex === null || selectedIndex === undefined;
      const isPlayerCorrect = !isTimeout && Number(selectedIndex) === q.correctIndex;

      let speedBonus = 0;
      let playerPoints = 0;
      if (isPlayerCorrect) {
        speedBonus = Math.round(((d.roundTimeLimitMs - clampedMs) / d.roundTimeLimitMs) * 50);
        playerPoints = Math.round((100 + speedBonus) * d.combo);
        d.playerScore += playerPoints;
        d.combo = Math.min(2.0, Number((d.combo + 0.25).toFixed(2)));
      } else {
        d.combo = 1.0;
      }

      const oppAcc = d.opponent.accuracy || 0.75;
      const isOppCorrect = Math.random() < oppAcc;
      const oppSpeed = (d.opponent.speedMs || 5000) + Math.floor(Math.random() * 2000 - 1000);
      let oppPoints = 0;
      if (isOppCorrect) {
        const oppBonus = Math.round(((d.roundTimeLimitMs - Math.min(d.roundTimeLimitMs, Math.max(1000, oppSpeed))) / d.roundTimeLimitMs) * 50);
        oppPoints = 100 + oppBonus;
        d.opponentScore += oppPoints;
      }

      if (playerPoints > oppPoints) {
        d.clashState = "clash_win";
        d.playerPos = Math.min(46, d.playerPos + 6);
        d.opponentPos = Math.min(92, d.opponentPos + 2);
      } else if (oppPoints > playerPoints) {
        d.clashState = "clash_lose";
        d.opponentPos = Math.max(54, d.opponentPos - 6);
        d.playerPos = Math.max(8, d.playerPos - 2);
      } else {
        d.clashState = "clash_tie";
      }

      const roundResult = {
        round: d.roundIndex + 1,
        isPlayerCorrect,
        isOppCorrect,
        playerPoints,
        oppPoints,
        speedBonus,
        combo: d.combo,
        explanation: q.explanation,
        correctIndex: q.correctIndex
      };
      d.history.push(roundResult);

      const isFinished = d.roundIndex >= d.questions.length - 1;
      if (!isFinished) {
        d.roundIndex += 1;
        d.roundStartMs = Date.now();
      } else {
        const won = d.playerScore >= d.opponentScore;
        this.state.xp = (this.state.xp || 0) + (won ? 120 : 45);
        this.state.duelsPlayed = (this.state.duelsPlayed || 0) + 1;
        if (won) this.state.duelsWon = (this.state.duelsWon || 0) + 1;
      }

      return {
        roundResult,
        isFinished,
        playerScore: d.playerScore,
        opponentScore: d.opponentScore,
        clashState: d.clashState,
        playerPos: d.playerPos,
        opponentPos: d.opponentPos,
        totalXp: this.state.xp
      };
    }
  }

  // ============================================================================
  // 8. LIVE TAP-TO-CODE & AST KERNEL EMULATOR ENGINE (20 Scenarios + Custom Builder)
  // ============================================================================
  class LivePosixXv6AstLabEngine {
    constructor(state, sound) {
      this.state = state;
      this.sound = sound || new ProceduralKernelSound();
      this.scenarios = SCENARIOS_20594;
      this.activeScenario = this.scenarios[0];
      this.placedTokens = {};
      this.customLines = [];
      this.isCustomMode = false;
      this.kernel = new VirtualKernelState({ sound: this.sound, schedulerPolicy: "parent_first" });
      this.loadScenario(this.scenarios[0].id, true);
    }

    listScenarios(category) {
      if (!category || category === "all") return this.scenarios;
      return this.scenarios.filter((s) => s.category === category);
    }

    loadScenario(scenarioId, autoFillCorrect) {
      const sc = this.scenarios.find((s) => s.id === scenarioId) || this.scenarios[0];
      this.activeScenario = sc;
      this.isCustomMode = false;
      this.placedTokens = autoFillCorrect ? Object.assign({}, sc.correctTokens) : {};
      return this.rebuildKernelFromCurrentCode();
    }

    placeToken(slotId, tokenValue) {
      this.placedTokens[slotId] = tokenValue;
      this.sound.playStepTone(0.75, 0.05, "sine");
      return this.rebuildKernelFromCurrentCode();
    }

    fillCorrectTokens() {
      if (!this.activeScenario) return null;
      this.placedTokens = Object.assign({}, this.activeScenario.correctTokens);
      return this.rebuildKernelFromCurrentCode();
    }

    clearSlots() {
      this.placedTokens = {};
      return this.rebuildKernelFromCurrentCode();
    }

    enableCustomBuilder(initialLines) {
      this.isCustomMode = true;
      this.customLines = Array.isArray(initialLines) && initialLines.length
        ? initialLines.slice()
        : [
            "pipe(fd);",
            "int pid = fork();",
            "if (pid == 0) {",
            "  close(fd[0]);",
            "  write(fd[1], \"OS\", 2);",
            "  close(fd[1]);",
            "  exit(0);",
            "}",
            "close(fd[1]);",
            "read(fd[0], buf, 2);",
            "printf(\"pid=%d,buf=%s\\n\", pid, buf);",
            "wait(&status);"
          ];
      return this.rebuildKernelFromCurrentCode();
    }

    appendCustomTapLine(lineStr) {
      this.isCustomMode = true;
      this.customLines.push(lineStr);
      this.sound.playStepTone(0.85, 0.05, "triangle");
      return this.rebuildKernelFromCurrentCode();
    }

    popCustomTapLine() {
      this.isCustomMode = true;
      this.customLines.pop();
      return this.rebuildKernelFromCurrentCode();
    }

    clearCustomLines() {
      this.isCustomMode = true;
      this.customLines = [];
      return this.rebuildKernelFromCurrentCode();
    }

    getEffectiveProgramLines() {
      if (this.isCustomMode) {
        return this.customLines.slice();
      }
      const sc = this.activeScenario;
      return sc.programLines.map((line) =>
        line.replace(/\{\{(\w+)\}\}/g, (_m, slotId) => {
          return this.placedTokens[slotId] ? this.placedTokens[slotId] : `{{${slotId}}}`;
        })
      );
    }

    rebuildKernelFromCurrentCode() {
      const lines = this.getEffectiveProgramLines();
      const snap = this.kernel.reset(lines);
      return this.decorateSnapshot(snap, lines);
    }

    stepKernel() {
      const lines = this.getEffectiveProgramLines();
      const snap = this.kernel.step();
      if (snap.isFinished && !this.isCustomMode && this.activeScenario) {
        this.state.solvedCodeIds = this.state.solvedCodeIds || {};
        if (!this.state.solvedCodeIds[this.activeScenario.id]) {
          this.state.solvedCodeIds[this.activeScenario.id] = true;
          this.state.xp = (this.state.xp || 0) + 65;
        }
      }
      return this.decorateSnapshot(snap, lines);
    }

    runAllSteps() {
      const lines = this.getEffectiveProgramLines();
      const snap = this.kernel.runToCompletion(80);
      if (snap.isFinished && !this.isCustomMode && this.activeScenario) {
        this.state.solvedCodeIds = this.state.solvedCodeIds || {};
        if (!this.state.solvedCodeIds[this.activeScenario.id]) {
          this.state.solvedCodeIds[this.activeScenario.id] = true;
          this.state.xp = (this.state.xp || 0) + 65;
        }
      }
      return this.decorateSnapshot(snap, lines);
    }

    setSchedulerPolicy(policy) {
      const lines = this.getEffectiveProgramLines();
      const snap = this.kernel.setSchedulerPolicy(policy);
      return this.decorateSnapshot(snap, lines);
    }

    selectProcess(pid) {
      const lines = this.getEffectiveProgramLines();
      const snap = this.kernel.selectProcessToRun(pid);
      return this.decorateSnapshot(snap, lines);
    }

    decorateSnapshot(snap, programLines) {
      return Object.assign({}, snap, {
        programLines,
        scenario: this.activeScenario,
        isCustomMode: this.isCustomMode,
        placedTokens: Object.assign({}, this.placedTokens),
        panel1ProcessTreeSvg: KernelDiagramRenderer.renderProcessTreeSvg(snap),
        panel2FdtSftSvg: KernelDiagramRenderer.renderFdtSftInodeSvg(snap)
      });
    }
  }

  // ============================================================================
  // 9. UNIFIED CONTROLLER & UI MOUNT API (`window.OpenU.CodeEmulatorAndDuels`)
  // ============================================================================
  class CodeEmulatorAndDuels {
    constructor(options) {
      this.options = options || {};
      this.state = this.loadState();
      this.sound = new ProceduralKernelSound();
      this.sound.enabled = this.state.soundEnabled !== false;
      this.leagues = new SocialLeaguesEngine(this.state, this.options.supabase);
      this.duels = new KernelDuelEngine(this.state);
      this.emulatorLab = new LivePosixXv6AstLabEngine(this.state, this.sound);
      // Backward-compatible reference
      this.codeLab = this.emulatorLab;
    }

    loadState() {
      const defaults = {
        playerName: "יאיר קורצמן (אתה)",
        friendCode: "OU-YAIR94",
        xp: 1650,
        friends: ["OU-DAN88", "OU-NOA42"],
        duelsPlayed: 2,
        duelsWon: 2,
        solvedCodeIds: {},
        theme: "day",
        soundEnabled: true
      };
      try {
        if (typeof localStorage === "undefined") return defaults;
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? Object.assign(defaults, JSON.parse(raw)) : defaults;
      } catch (_e) {
        return defaults;
      }
    }

    saveState() {
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        }
      } catch (_e) {}
    }
  }

  CodeEmulatorAndDuels.PosixAstCompiler = PosixAstCompiler;
  CodeEmulatorAndDuels.VirtualKernelState = VirtualKernelState;
  CodeEmulatorAndDuels.KernelDiagramRenderer = KernelDiagramRenderer;
  CodeEmulatorAndDuels.ProceduralKernelSound = ProceduralKernelSound;
  CodeEmulatorAndDuels.SCENARIOS_20594 = SCENARIOS_20594;
  CodeEmulatorAndDuels.TAP_TO_CODE_PALETTE = TAP_TO_CODE_PALETTE;
  CodeEmulatorAndDuels.LEAGUE_TIERS = LEAGUE_TIERS;
  CodeEmulatorAndDuels.DUEL_QUESTIONS = DUEL_QUESTIONS;
  CodeEmulatorAndDuels.SMART_BOT_PROFILES = SMART_BOT_PROFILES;

  return CodeEmulatorAndDuels;
});
