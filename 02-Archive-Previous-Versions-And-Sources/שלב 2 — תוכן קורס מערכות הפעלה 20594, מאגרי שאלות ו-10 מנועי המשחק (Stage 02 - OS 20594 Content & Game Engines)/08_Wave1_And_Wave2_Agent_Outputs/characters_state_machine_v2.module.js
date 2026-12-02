/**
 * OpenU Quest — Characters State Machine v2 (Multi-Layer SVG Rigger, 12 States, 8 Visemes & WAAPI Cutscenes)
 * Registered under window.OpenU.Characters | CSS Prefix: .ou-char- | Connected to window.OpenU.EventBus
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  if (!OpenU.EventBus) {
    const listeners = {};
    OpenU.EventBus = {
      on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); return () => this.off(evt, fn); },
      off(evt, fn) { if (listeners[evt]) listeners[evt] = listeners[evt].filter(f => f !== fn); },
      emit(evt, payload) { (listeners[evt] || []).forEach(fn => { try { fn(payload); } catch (e) {} }); }
    };
  }

  const CHARACTERS = {"kernel_fox": {"id": "kernel_fox", "nameHe": "קֶרְנֶל", "titleHe": "המנטור הראשי של האפליקציה", "palette": {"primary": "#f97316", "secondary": "#312e81", "accent": "#0ea5e9", "furLight": "#fff7ed"}, "signatureGear": ["אוזניות קרנל", "משקפי טרמינל עגולים", "זנב מתנופף"], "assignedChapters": [1, 4, 5], "portraitAsset": "user_uploaded_files/ttl=63d/tool_generated/watermarked_img_13468641257216705673.jpg"}, "alice_thread": {"id": "alice_thread", "nameHe": "אליס", "titleHe": "מומחית המהירות, המקביליות ותהליכונים", "palette": {"primary": "#0d9488", "secondary": "#22d3ee", "accent": "#4f46e5", "furLight": "#fed7aa"}, "signatureGear": ["סיכת ברק טורקיז", "קפוצ׳ון מקביליות", "שעון קוונטום"], "assignedChapters": [2, 8], "portraitAsset": "user_uploaded_files/ttl=63d/tool_generated/watermarked_img_216728664387630254.jpg"}, "banker_dijkstra": {"id": "banker_dijkstra", "nameHe": "הבנקאי", "titleHe": "שומר הזיכרון, ה-MMU ואלגוריתם הבנקאי", "palette": {"primary": "#b45309", "secondary": "#10b981", "accent": "#fbbf24", "furLight": "#fef3c7"}, "signatureGear": ["מונוקל מוזהב", "פנקס משאבים ירוק", "כובע פרופסור ופפיון"], "assignedChapters": [3, 6], "portraitAsset": "user_uploaded_files/ttl=63d/tool_generated/watermarked_img_7634249337149642229.jpg"}, "root_guardian": {"id": "root_guardian", "nameHe": "מפקדת Root", "titleHe": "שומרת ההגנה, ACL/C-Lists, xv6 ו-Docker", "palette": {"primary": "#334155", "secondary": "#10b981", "accent": "#38bdf8", "furLight": "#e2e8f0"}, "signatureGear": ["מגן קריפטוגרפי זוהר", "קסדת Kernel", "נוצת סייבר ירוקה"], "assignedChapters": [7, 9, 10], "portraitAsset": "user_uploaded_files/ttl=63d/tool_generated/watermarked_img_5919766286101492120.jpg"}, "glitch_bug": {"id": "glitch_bug", "nameHe": "גליץ׳", "titleHe": "נבל הבאגים, Race Conditions ו-Deadlocks", "palette": {"primary": "#be123c", "secondary": "#7e22ce", "accent": "#fde047", "furLight": "#fbcfe8"}, "signatureGear": ["אנטנות חשמליות", "כנפי חיפושית סגולות", "חיוך שובב"], "assignedChapters": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "portraitAsset": "user_uploaded_files/ttl=63d/tool_generated/watermarked_img_13298290661332288677.jpg"}};
  const STATES = ["idle", "happy_jump", "proud_cheer", "thinking", "oops_sympathy", "mind_blown", "streak_fire", "speaking", "boss_taunt", "boss_hit", "boss_defeated", "celebrate_trophy"];
  const VISEMES = [{"id": "V0_rest", "label": "מנוחה / סגור", "path": "M42,66 Q50,70 58,66", "fill": "none"}, {"id": "V1_open_ah", "label": "אה (A)", "path": "M42,64 Q50,62 58,64 Q58,76 50,76 Q42,76 42,64 Z", "fill": "#ef4444"}, {"id": "V2_wide_ee", "label": "אי (E/I)", "path": "M39,65 Q50,63 61,65 Q60,71 50,71 Q40,71 39,65 Z", "fill": "#ffffff"}, {"id": "V3_round_oh", "label": "או (O)", "path": "M45,63 A5,6 0 1,1 44.9,63 Z", "fill": "#991b1b"}, {"id": "V4_tight_oo", "label": "אוּ (U)", "path": "M47,64 A3,3.5 0 1,1 46.9,64 Z", "fill": "#7f1d1d"}, {"id": "V5_fv", "label": "פ/ו (F/V)", "path": "M41,65 Q50,66 59,65 L57,68 L43,68 Z", "fill": "#ffffff"}, {"id": "V6_mbp", "label": "מ/ב/פ (M/B/P)", "path": "M41,66 L59,66", "fill": "none"}, {"id": "V7_smile_ch", "label": "צ/ש (CH/SH)", "path": "M40,64 Q50,73 60,64 Z", "fill": "#ffffff"}];
  const DIALOGUES = {"kernel_fox": {"answer:correct": ["בול בפוני! הקרנל מאשר את הפעולה ב-0ms ⚡", "מדויק להפליא! ביט ה-Mode עבר חלק בלי שום Trap מיותר.", "עבודה נקייה! הלוואי שכל קריאות המערכת היו כל כך מדויקות.", "הזיכרון והדיסק מודים לך — תשובה של אלופים!"], "answer:wrong": ["אופס, פספוס קטן! בוא נבדוק את עקרון הקרנל וננסה שוב 💡", "לא נורא בכלל — גם מפתחי לינוקס נופלים ב-Page Fault מדי פעם.", "כמעט! שים לב להבדל הדק בין User Mode ל-Kernel Mode."], "combo_5": ["חמישה ברצף! הקצב שלך מהיר יותר מ-TLB Hit 🔥", "קומבו x5! המעבד רותח מרוב הצלחות!"], "boss:hit": ["פגיעה ישירה! גליץ׳ איבד אחיזה בבקר ה-I/O!", "המשך כך! עוד פקודת kernel אחת ואנחנו שוברים את הבאג!"], "return_after_absence": ["התגעגעתי! כל הדפים שמרנו לך ב-Swap — בוא נחזיר אותם ל-RAM!", "ברוך השב למסע הקרנל! הרצף שלך מחכה להמריא מחדש."], "tip_for_chapter_1": "טיפ פרק 1: קריאת מערכת היא הדרך הבטוחה היחידה של תוכנית משתמש לבקש שירות מהקרנל דרך TRAP.", "tip_for_chapter_2": "טיפ פרק 2: זכור את ההבדל — תהליכונים חולקים Heap ו-Code, אבל לכל תהליכון יש Stack ו-PC פרטיים!", "tip_for_chapter_3": "טיפ פרק 3: בדפדוף טהור אין שברור חיצוני — יש רק שברור פנימי בדף האחרון.", "tip_for_chapter_4": "טיפ פרק 4: שם הקובץ יושב בספרייה, לא ב-I-Node! קובץ נמחק באמת רק כשמונה הקישורים מתאפס.", "tip_for_chapter_5": "טיפ פרק 5: ב-MMIO חובה לבטל Caching על דפי הבקר, אחרת המעבד יקרא סטטוס ישן מה-L1!", "tip_for_chapter_6": "טיפ פרק 6: במערכת עם מופעים מרובים, מעגל בגרף RAG הוא תנאי הכרחי אך לא מספיק לקיפאון.", "tip_for_chapter_7": "טיפ פרק 7: לפי פופק וגולדברג, וירטואליזציית Trap-and-Emulate עובדת רק כשכל פקודה רגישה היא גם חסויה.", "tip_for_chapter_8": "טיפ פרק 8: מנעול TTAS קורא קודם מהמטמון המקומי ומונע סערת Invalidations על האפיק.", "tip_for_chapter_9": "טיפ פרק 9: File Descriptor ב-UNIX הוא בעצם Capability (C-List) שנבדק רק בזמן open().", "tip_for_chapter_10": "טיפ פרק 10: ב-xv6, לפני סריקת טבלת התהליכים חובה לנעול את ptable.lock כדי למנוע Race Condition."}, "alice_thread": {"answer:correct": ["ספרינט מושלם! שתי ליבות במקביל לא היו עושות את זה מהר יותר 🏃‍♀️⚡", "בול! תזמון מדויק שחוסך החלפות הקשר מיותרות.", "מעולה! כל התהליכונים נכנסו לקטע הקריטי בסדר מופתי."], "answer:wrong": ["רגע, קרתה פה תאונת סנכרון! בואי נבדוק את הסמפור מחדש.", "אופס — תהליכון א' עקף את תהליכון ב'! ננסה לתזמן שוב."], "combo_5": ["קומבו 5! המהירות שלך שוברת את חוק אמדאהל! ⚡", "מקביליות של 100%! אפילו מתזמן ה-SRTF מתרשם."], "boss:hit": ["פגענו בגליץ׳! Race Condition נוטרל בזמן אמת!", "בום! הגנה אטומית עם CAS שברה את המלכודת של גליץ׳!"], "return_after_absence": ["התעוררנו ממצב Blocked ישר לתור ה-Ready! בוא נרוץ!", "אליס כאן ומוכנה לקוונטום הבא — קדימה!"], "tip_for_chapter_1": "טיפ של אליס (פרק 1): החלפת הקשר שומרת אוגרים ב-PCB — זה הלב של ריבוי המשימות.", "tip_for_chapter_2": "טיפ של אליס (פרק 2): ב-ULT חסימה של תהליכון אחד עוצרת את כל התהליך, בניגוד ל-KLT!", "tip_for_chapter_3": "טיפ של אליס (פרק 3): מנגנון Copy-on-Write (COW) מאפשר ל-fork() להשתכפל במהירות הבזק.", "tip_for_chapter_4": "טיפ של אליס (פרק 4): קישור סימבולי יכול לחצות מחיצות, קישור קשיח מוגבל לאותה מערכת קבצים.", "tip_for_chapter_5": "טיפ של אליס (פרק 5): בקר DMA מעביר בלוק שלם של 4KB ל-RAM ומרים פסיקה אחת בלבד בסוף!", "tip_for_chapter_6": "טיפ של אליס (פרק 6): Livelock צורך 100% CPU בסימטריה — Random Backoff שובר אותו מיד!", "tip_for_chapter_7": "טיפ של אליס (פרק 7): ב-vCPU עלולים לסבול מ-Lock Holder Preemption כשמתזמן המארח משהה מחזיק Spinlock.", "tip_for_chapter_8": "טיפ של אליס (פרק 8): Gang Scheduling מתזמן את כל תהליכוני התהליך יחד על ליבות שונות!", "tip_for_chapter_9": "טיפ של אליס (פרק 9): ביט SETUID משנה את ה-Effective UID בזמן exec() לצורך גישה מבוקרת.", "tip_for_chapter_10": "טיפ של אליס (פרק 10): ב-Docker, תהליכים בקונטיינרים שונים מבודדים דרך PID Namespaces."}, "banker_dijkstra": {"answer:correct": ["חישוב בנקאי מופתי! המאזן נשאר במצב בטוח (Safe State) 🦉", "מדויק! וקטור ה-Work עודכן והסדרה הבטוחה הושלמה.", "יופי של דיוק מתמטי! אף דף לא פונה בטעות מה-RAM."], "answer:wrong": ["זהירות! האישור הזה היה מכניס אותנו למצב Unsafe. נחשב שוב!", "הלוואה מסוכנת — בדוק שוב שמתקיים Need_i ≤ Available."], "combo_5": ["חמש עסקאות בטוחות ברצף! הכספת נעולה ומאובטחת 🏆", "קומבו x5! דייקסטרה בעצמו היה חותם על המטריצה שלך."], "boss:hit": ["שברנו את מעגל ההמתנה! גליץ׳ נחסם על סף הכספת!", "פגיעה מדויקת! רדוקציית הגרף חשפה את המלכודת של גליץ׳."], "return_after_absence": ["פנקס המשאבים פתוח ומעודכן — בוא נמשיך מהמקום שבו עצרנו.", "שמח שחזרת! ה-TLB כבר חם ומוכן לתרגום הכתובות."], "tip_for_chapter_1": "טיפ הבנקאי (פרק 1): ה-MMU מתרגם כתובות וירטואליות לפיזיות בכל גישה לזיכרון.", "tip_for_chapter_2": "טיפ הבנקאי (פרק 2): אלגוריתם SJF ממזער זמן המתנה ממוצע אך עלול להרעיב עבודות ארוכות.", "tip_for_chapter_3": "טיפ הבנקאי (פרק 3): נוסחת ה-EMAT משקללת פגיעה ב-TLB (גישה אחת לנתון) מול החטאה.", "tip_for_chapter_4": "טיפ הבנקאי (פרק 4): ב-I-Node עם בלוק 4KB ומצביע 4B, נכנסים בדיוק 1,024 מצביעים בכל בלוק עקיף.", "tip_for_chapter_5": "טיפ הבנקאי (פרק 5): RAID 5 מפזר פאריטי על פני כל הדיסקים ומספק יתירות לכשל של דיסק בודד.", "tip_for_chapter_6": "טיפ הבנקאי (פרק 6): מצב לא-בטוח (Unsafe) אינו קיפאון בהווה — הוא רק אובדן הערובה לעתיד!", "tip_for_chapter_7": "טיפ הבנקאי (פרק 7): Extended Page Tables (EPT) מבצעים תרגום דו-ממדי בחומרה (GVA → GPA → HPA).", "tip_for_chapter_8": "טיפ הבנקאי (פרק 8): כדי למנוע False Sharing, מיישרים משתנים של ליבות שונות ל-Cache Lines נפרדים (64B).", "tip_for_chapter_9": "טיפ הבנקאי (פרק 9): במטריצת הגישה, ACL שומר עמודות אצל האובייקט ו-C-List שומר שורות אצל התהליך.", "tip_for_chapter_10": "טיפ הבנקאי (פרק 10): cgroups מגבילים משאבים כמו CPU וזיכרון לקונטיינרים בלי ליצור VM נפרד."}, "root_guardian": {"answer:correct": ["הרשאה אושרה! המגן הקריפטוגרפי מאשר גישה חוקית 🛡️", "בידוד מושלם! אף תהליך לא חצה את גבולות תחום ההגנה שלו.", "פקודת קרנל מדויקת! הקונטיינר וה-Namespace נעולים הרמטית."], "answer:wrong": ["גישה נדחתה (Permission Denied)! בדוק את ה-Effective UID ואת חוקי ה-ACL.", "זהירות מפני זליגת הרשאות — בואי נבחן שוב את מנגנון ההגנה."], "combo_5": ["חומת ההגנה עומדת איתנה עם 5 הצלחות רצופות! 🛡️⚡", "קומבו x5! הרשאה מזערית (POLP) מבוצעת בשלמות."], "boss:hit": ["המגן הדף את המתקפה של גליץ׳! הקרנל מאובטח!", "פגיעה ישירה בבאג! גליץ׳ גורש ממרחב ה-Kernel!"], "return_after_absence": ["מפקדת Root בעמדה. בוא נמשיך לבצר את הקרנל!", "שלום חייל! טבלת ההרשאות מוכנה למשימה הבאה."], "tip_for_chapter_1": "טיפ מפקדת Root (פרק 1): המיקרו-קרנל מצמצם קוד במצב מיוחס ומשפר בידוד תקלות.", "tip_for_chapter_2": "טיפ מפקדת Root (פרק 2): תהליך זומבי מחזיק עדיין רשומה ב-PCB עד שהורהו קורא ל-wait().", "tip_for_chapter_3": "טיפ מפקדת Root (פרק 3): ביטי Protection ב-PTE אוכפים R/W/X בחומרה בכל גישה לדף.", "tip_for_chapter_4": "טיפ מפקדת Root (פרק 4): Journaling מגן על מערכת הקבצים מפני קריסות פתאומיות בעזרת יומן כתיבות.", "tip_for_chapter_5": "טיפ מפקדת Root (פרק 5): דרייבר ההתקן הוא השכבה היחידה שמכירה את אוגרי החומרה הספציפיים.", "tip_for_chapter_6": "טיפ מפקדת Root (פרק 6): נעילה בסדר מספרי עולה (min לפני max) מבטיחה שאין מעגל המתנה.", "tip_for_chapter_7": "טיפ מפקדת Root (פרק 7): ב-Intel VT-x פקודות רגישות של האורח גורמות ל-VM Exit מבוקר אל ה-Hypervisor.", "tip_for_chapter_8": "טיפ מפקדת Root (פרק 8): ב-SMP הקרנל רץ במקביל על כל הליבות ומוגן ע\"י Spinlocks עדינים.", "tip_for_chapter_9": "טיפ מפקדת Root (פרק 9): קל לבטל הרשאה ב-ACL, אך קל יותר להאציל הרשאה ב-C-List!", "tip_for_chapter_10": "טיפ מפקדת Root (פרק 10): ב-OverlayFS של Docker, עריכת קובץ משכבת הבסיס מפעילה Copy-Up ל-upperdir."}, "glitch_bug": {"answer:correct": ["אוף!! איך ידעת לעקוף את מלכודת הקרנל שלי?! 🪲", "לא פייר! תיקנת את הסדר של המנעולים לפני שסגרתי מעגל!"], "answer:wrong": ["חחח! נתקעתם אצלי בקיפאון! חכו לי כאן עד האתחול הבא 😈", "יש! עוד Page Fault ואני מטביע את הזיכרון ב-Thrashing!"], "combo_5": ["הצילו!! חמש תשובות רצופות בלי אף באג?! אני מתכווץ!!", "די כבר עם הדיוק הזה, אני מאבד את כל ה-Race Conditions שלי!"], "boss:hit": ["אאוץ׳!! זה פגע ישירות באנטנות שלי!! 💥", "איי!! מי נתן לך גישה ל-Kernel Mode?!"], "return_after_absence": ["חזרתם?! כבר תכננתי למלא לכם את טבלת התהליכים ב-fork()...", "אוי לא, הלומד החרוץ חזר. גליץ׳ בכוננות ספיגה!"], "tip_for_chapter_1": "סוד של גליץ׳ (פרק 1): אני מת על תוכניות שמנסות להריץ פקודות חסויות ב-User Mode — ישר TRAP!", "tip_for_chapter_2": "סוד של גליץ׳ (פרק 2): תנו לי שתי החלפות הקשר בלי Mutex ותראו איזה Race Condition יפה!", "tip_for_chapter_3": "סוד של גליץ׳ (פרק 3): אין כמו להפוך את כל ביטי ה-Present ל-0 כדי לחגוג Page Fault!", "tip_for_chapter_4": "סוד של גליץ׳ (פרק 4): מחקתם את הקובץ המקורי והשארתם Soft Link? קיבלתם Dangling Link!", "tip_for_chapter_5": "סוד של גליץ׳ (פרק 5): תשכחו לבטל Cache על MMIO ואני אגרום למעבד לקרוא נתונים מהעבר!", "tip_for_chapter_6": "סוד של גליץ׳ (פרק 6): תנעלו A לפני B בתהליכון אחד ו-B לפני A בשני — קיפאון מובטח!", "tip_for_chapter_7": "סוד של גליץ׳ (פרק 7): ב-x86 ישן פקודת POPF שקטה היא החלום הרטוב של כל באג.", "tip_for_chapter_8": "סוד של גליץ׳ (פרק 8): שימו שני מונים של ליבות שונות באותו בלוק 64B ותיהנו מ-False Sharing!", "tip_for_chapter_9": "סוד של גליץ׳ (פרק 9): Confused Deputy קורה כשמשרת מורשה מבצע פעולה אסורה בשם לקוח!", "tip_for_chapter_10": "סוד של גליץ׳ (פרק 10): אם שוכחים לשחרר מנעול ב-mount_nsleave, כל ה-mounttest קורס!"}};
  const CUTSCENES = {"cutscene_welcome": {"id": "cutscene_welcome", "titleHe": "ברוכים הבאים למסע הקרנל!", "durationMs": 4200, "skippable": true, "cast": ["kernel_fox"], "beats": [{"tMs": 0, "charId": "kernel_fox", "state": "happy_jump", "textHe": "היי! אני קֶרְנֶל, והיום אנחנו הופכים את מערכות ההפעלה למשחק חי!"}, {"tMs": 1400, "charId": "kernel_fox", "state": "speaking", "textHe": "כל תת-פרק מוסבר בגובה העיניים, ואז מתרגלים ישר מול הקרנל והתהליכונים."}, {"tMs": 2800, "charId": "kernel_fox", "state": "proud_cheer", "textHe": "מוכן לשבור את המלכודות של גליץ׳? בוא נצא לדרך! 🚀"}]}, "cutscene_boss_intro": {"id": "cutscene_boss_intro", "titleHe": "התראה! גליץ׳ פורץ למערכת!", "durationMs": 4400, "skippable": true, "cast": ["glitch_bug", "mentor"], "beats": [{"tMs": 0, "charId": "glitch_bug", "state": "boss_taunt", "textHe": "חחח! אני גליץ׳! נעלתי את כל המשאבים של עולם {worldId} במעגל המתנה!"}, {"tMs": 1500, "charId": "mentor", "state": "streak_fire", "textHe": "לא כל כך מהר, גליץ׳! המנטור והסטודנט כבר בדרך לשבור את המנעולים שלך!"}, {"tMs": 3000, "charId": "glitch_bug", "state": "boss_taunt", "textHe": "בואו נראה אתכם עוברים את קרב הבוס של פרק {worldId}! ⚔️"}]}, "cutscene_chapter_victory": {"id": "cutscene_chapter_victory", "titleHe": "ניצחון! עולם {worldId} שוחרר!", "durationMs": 4200, "skippable": true, "cast": ["mentor", "glitch_bug"], "beats": [{"tMs": 0, "charId": "glitch_bug", "state": "boss_defeated", "textHe": "לאאא!! כל התהליכונים השתחררו והזיכרון נקי! אני נעלם..."}, {"tMs": 1400, "charId": "mentor", "state": "celebrate_trophy", "textHe": "אלוף! שחררת את עולם {worldId} בצורה מבריקה! 🏆"}, {"tMs": 2800, "charId": "mentor", "state": "proud_cheer", "textHe": "הגביע וה-XP שלך נרשמו בפרופיל. מוכן לאתגר הבא? ⭐"}]}};
  const WORLD_MENTORS = {"1": "kernel_fox", "2": "alice_thread", "3": "banker_dijkstra", "4": "kernel_fox", "5": "kernel_fox", "6": "banker_dijkstra", "7": "root_guardian", "8": "alice_thread", "9": "root_guardian", "10": "root_guardian"};

  const STYLE_ID = 'ou-char-v2-styles';
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .ou-char-stage { position: relative; display: inline-flex; align-items: center; justify-content: center; user-select: none; }
      .ou-char-svg { overflow: visible; display: block; }
      /* Autonomous Idle Breathing & Ear Twitch */
      @keyframes ouCharBreathe { 0%, 100% { transform: translateY(0px) scaleY(1); } 50% { transform: translateY(-2.2px) scaleY(1.018); } }
      @keyframes ouCharJump { 0%, 100% { transform: translateY(0) scale(1); } 40% { transform: translateY(-14px) scale(1.06, 0.96); } 70% { transform: translateY(2px) scale(0.96, 1.04); } }
      @keyframes ouCharCheer { 0%, 100% { transform: rotate(0deg) translateY(0); } 25% { transform: rotate(-6deg) translateY(-6px); } 75% { transform: rotate(6deg) translateY(-6px); } }
      @keyframes ouCharShake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-7px) rotate(-4deg); } 40% { transform: translateX(7px) rotate(4deg); } 60% { transform: translateX(-5px); } 80% { transform: translateX(5px); } }
      @keyframes ouCharOops { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(4px) scaleY(0.95); } }
      @keyframes ouCharEarTwitch { 0%, 88%, 100% { transform: rotate(0deg); } 92% { transform: rotate(6deg); } 96% { transform: rotate(-4deg); } }
      @keyframes ouCharTailWag { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(8deg); } }
      @keyframes ouCharFireGlow { 0%, 100% { filter: drop-shadow(0 0 6px rgba(249,115,22,0.75)); } 50% { filter: drop-shadow(0 0 14px rgba(234,88,12,0.95)); } }

      .ou-char-idle .ou-char-rig { animation: ouCharBreathe 3.2s ease-in-out infinite; transform-origin: 60px 95px; }
      .ou-char-happy_jump .ou-char-rig { animation: ouCharJump 0.65s cubic-bezier(0.34,1.56,0.64,1) infinite; transform-origin: 60px 100px; }
      .ou-char-proud_cheer .ou-char-rig,
      .ou-char-celebrate_trophy .ou-char-rig { animation: ouCharCheer 0.9s ease-in-out infinite; transform-origin: 60px 95px; }
      .ou-char-thinking .ou-char-head { transform: rotate(-6deg) translateY(-1px); transform-origin: 60px 65px; transition: transform 0.3s ease; }
      .ou-char-oops_sympathy .ou-char-rig { animation: ouCharOops 1.2s ease-in-out infinite; transform-origin: 60px 100px; }
      .ou-char-mind_blown .ou-char-rig { animation: ouCharShake 0.45s ease-in-out infinite; transform-origin: 60px 70px; }
      .ou-char-streak_fire .ou-char-rig { animation: ouCharBreathe 1.4s ease-in-out infinite, ouCharFireGlow 1.1s ease-in-out infinite; transform-origin: 60px 95px; }
      .ou-char-speaking .ou-char-rig { animation: ouCharBreathe 1.8s ease-in-out infinite; transform-origin: 60px 95px; }
      .ou-char-boss_taunt .ou-char-rig { animation: ouCharCheer 1.1s ease-in-out infinite; transform-origin: 60px 85px; }
      .ou-char-boss_hit .ou-char-rig { animation: ouCharShake 0.35s ease-in-out infinite; filter: drop-shadow(0 0 10px rgba(239,68,68,0.85)); }
      .ou-char-boss_defeated .ou-char-rig { transform: scale(0.86) rotate(14deg); opacity: 0.68; transition: all 0.4s ease; transform-origin: 60px 70px; }

      .ou-char-accessory-ears { animation: ouCharEarTwitch 4.5s ease-in-out infinite; transform-origin: 60px 45px; }
      .ou-char-tail { animation: ouCharTailWag 2.4s ease-in-out infinite; transform-origin: 35px 88px; }
      .ou-char-blink { transform: scaleY(0.08) !important; transform-origin: center; transition: transform 0.08s ease; }

      /* Floating Companion Widget */
      .ou-char-companion { position: fixed; bottom: 16px; left: 16px; z-index: 9000; display: flex; align-items: flex-end; gap: 10px; pointer-events: none; }
      .ou-char-companion-avatar { width: 66px; height: 66px; border-radius: 50%; background: #ffffff; border: 3px solid #4f46e5; box-shadow: 0 8px 24px rgba(15,23,42,0.18); display: flex; align-items: center; justify-content: center; pointer-events: auto; cursor: pointer; transition: transform 0.2s; }
      .ou-char-companion-avatar:hover { transform: scale(1.07); }
      .ou-char-bubble { max-width: 240px; background: #ffffff; color: #0f172a; border: 2px solid #e2e8f0; border-radius: 16px; padding: 9px 13px; font-size: 12.5px; font-weight: 700; line-height: 1.4; box-shadow: 0 10px 26px rgba(15,23,42,0.14); opacity: 0; transform: translateY(8px); transition: all 0.25s ease; pointer-events: auto; }
      .ou-char-bubble.ou-char-visible { opacity: 1; transform: translateY(0); }

      /* Cutscene Overlay */
      .ou-char-cutscene-backdrop { position: fixed; inset: 0; z-index: 9500; background: rgba(15, 23, 42, 0.84); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 16px; }
      .ou-char-cutscene-card { width: 100%; max-width: 480px; background: #ffffff; border-radius: 24px; border: 3px solid #4f46e5; padding: 20px; box-shadow: 0 24px 60px rgba(0,0,0,0.45); text-align: center; direction: rtl; }
    `;
    document.head.appendChild(style);
  }

  function getMouthAndEyebrows(state, visemeId) {
    let mouthPath = 'M48,68 Q58,74 68,68';
    let mouthFill = 'none';
    let browLeft = 'M41,42 Q47,39 53,42';
    let browRight = 'M67,42 Q73,39 79,42';

    if (state === 'speaking' && visemeId) {
      const v = VISEMES.find(x => x.id === visemeId) || VISEMES[0];
      // Map 100-coord viseme path into 120-coord head space (+8 x, +2 y)
      mouthPath = v.path.replace(/(\d+),(\d+)/g, (_, x, y) => `${+x + 8},${+y + 2}`);
      mouthFill = v.fill;
    } else if (state === 'happy_jump' || state === 'proud_cheer' || state === 'celebrate_trophy') {
      mouthPath = 'M46,66 Q58,79 70,66 Z';
      mouthFill = '#ef4444';
      browLeft = 'M41,40 Q47,35 53,40';
      browRight = 'M67,40 Q73,35 79,40';
    } else if (state === 'thinking') {
      mouthPath = 'M50,69 L65,68';
      browLeft = 'M41,38 Q47,34 53,39';
      browRight = 'M67,43 L79,43';
    } else if (state === 'oops_sympathy') {
      mouthPath = 'M49,71 Q58,64 67,71';
      browLeft = 'M41,44 L53,40';
      browRight = 'M67,40 L79,44';
    } else if (state === 'mind_blown') {
      mouthPath = 'M53,65 A5,7 0 1,1 52.9,65 Z';
      mouthFill = '#991b1b';
      browLeft = 'M40,36 Q47,32 54,36';
      browRight = 'M66,36 Q73,32 80,36';
    } else if (state === 'boss_taunt' || state === 'streak_fire') {
      mouthPath = 'M47,66 Q58,76 70,64';
      browLeft = 'M41,39 L53,45';
      browRight = 'M67,45 L79,39';
    } else if (state === 'boss_hit' || state === 'boss_defeated') {
      mouthPath = 'M48,72 Q58,63 68,72';
      browLeft = 'M41,45 L53,39';
      browRight = 'M67,39 L79,45';
    }
    return { mouthPath, mouthFill, browLeft, browRight };
  }

  /**
   * Renders canonical multi-layered SVG with explicit layers:
   * shadow, body, head, eyes_left, eyes_right, eyebrows, mouth, hands, accessory
   */
  function renderSVG(charId = 'kernel_fox', opts = {}) {
    injectStyles();
    const c = CHARACTERS[charId] || CHARACTERS.kernel_fox;
    const size = opts.size || 120;
    const state = STATES.includes(opts.state || opts.emotion) ? (opts.state || opts.emotion) : 'idle';
    const visemeId = opts.viseme || 'V0_rest';
    const { mouthPath, mouthFill, browLeft, browRight } = getMouthAndEyebrows(state, visemeId);

    const p = c.palette;
    const isHit = state === 'boss_hit' || state === 'boss_defeated';
    const handsUp = ['happy_jump', 'proud_cheer', 'celebrate_trophy', 'boss_taunt'].includes(state);

    let headShape = `<circle cx="60" cy="56" r="28" fill="${p.primary}" stroke="#0f172a" stroke-width="2.5"/>`;
    let faceMask = `<ellipse cx="60" cy="64" rx="20" ry="15" fill="${p.furLight}"/>`;
    let accessoryLayer = '';

    if (charId === 'kernel_fox') {
      accessoryLayer = `
        <g class="ou-char-accessory ou-char-accessory-ears">
          <polygon points="34,42 40,18 52,35" fill="${p.primary}" stroke="#0f172a" stroke-width="2"/>
          <polygon points="86,42 80,18 68,35" fill="${p.primary}" stroke="#0f172a" stroke-width="2"/>
          <path d="M30,52 A30,30 0 0,1 90,52" fill="none" stroke="${p.secondary}" stroke-width="5" stroke-linecap="round"/>
          <rect x="25" y="46" width="9" height="16" rx="4" fill="${p.secondary}" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="86" y="46" width="9" height="16" rx="4" fill="${p.secondary}" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="48" cy="52" r="9.5" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="72" cy="52" r="9.5" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="57.5" y1="52" x2="62.5" y2="52" stroke="#0f172a" stroke-width="2.2"/>
        </g>
        <path class="ou-char-tail" d="M34,92 Q14,82 18,62 Q28,68 38,84 Z" fill="${p.primary}" stroke="#0f172a" stroke-width="2"/>
      `;
    } else if (charId === 'alice_thread') {
      headShape = `<circle cx="60" cy="56" r="27" fill="#fed7aa" stroke="#0f172a" stroke-width="2.5"/>`;
      faceMask = `<path d="M32,54 Q32,24 60,24 Q88,24 88,54 Q84,36 60,36 Q36,36 32,54 Z" fill="#451a03"/>`;
      accessoryLayer = `
        <g class="ou-char-accessory">
          <polygon points="75,26 83,26 78,34 84,34 73,45 76,36 70,36" fill="#22d3ee" stroke="#0f172a" stroke-width="1.5"/>
        </g>
      `;
    } else if (charId === 'banker_dijkstra') {
      accessoryLayer = `
        <g class="ou-char-accessory">
          <polygon points="34,26 60,16 86,26 60,34" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <circle cx="48" cy="52" r="10.5" fill="none" stroke="#fbbf24" stroke-width="2.6"/>
          <line x1="38" y1="54" x2="38" y2="70" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="2,2"/>
          <polygon points="52,82 60,86 68,82 68,90 60,86 52,90" fill="#dc2626" stroke="#0f172a" stroke-width="1.3"/>
        </g>
      `;
    } else if (charId === 'root_guardian') {
      headShape = `<circle cx="60" cy="56" r="27" fill="#fed7aa" stroke="#0f172a" stroke-width="2.5"/>`;
      faceMask = `<path d="M31,52 A29,29 0 0,1 89,52 L85,38 L60,32 L35,38 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>`;
      accessoryLayer = `
        <g class="ou-char-accessory">
          <path d="M56,24 Q64,10 74,16 Q66,22 60,26 Z" fill="#10b981" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M16,66 L32,60 L32,80 Q24,90 16,80 Z" fill="#10b981" stroke="#064e3b" stroke-width="2"/>
        </g>
      `;
    } else if (charId === 'glitch_bug') {
      accessoryLayer = `
        <g class="ou-char-accessory ou-char-accessory-ears">
          <path d="M46,30 Q40,14 34,16" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
          <path d="M74,30 Q80,14 86,16" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
          <circle cx="34" cy="16" r="3.5" fill="#fde047"/>
          <circle cx="86" cy="16" r="3.5" fill="#fde047"/>
          <ellipse cx="28" cy="64" rx="8" ry="16" transform="rotate(24 28 64)" fill="#7e22ce" opacity="0.85"/>
          <ellipse cx="92" cy="64" rx="8" ry="16" transform="rotate(-24 92 64)" fill="#7e22ce" opacity="0.85"/>
        </g>
      `;
    }

    const eyesMarkup = isHit
      ? `<g class="ou-char-eyes_left"><path d="M43,48 L51,56 M51,48 L43,56" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/></g>
         <g class="ou-char-eyes_right"><path d="M69,48 L77,56 M77,48 L69,56" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/></g>`
      : `<g class="ou-char-eyes_left"><circle cx="47" cy="52" r="4.8" fill="#0f172a"/><circle cx="48.5" cy="50.5" r="1.8" fill="#ffffff"/></g>
         <g class="ou-char-eyes_right"><circle cx="73" cy="52" r="4.8" fill="#0f172a"/><circle cx="74.5" cy="50.5" r="1.8" fill="#ffffff"/></g>`;

    const trophyMarkup = state === 'celebrate_trophy'
      ? `<g class="ou-char-trophy"><path d="M90,46 L104,46 L101,58 L93,58 Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/><rect x="95" y="58" width="4" height="7" fill="#b45309"/><rect x="91" y="65" width="12" height="3" rx="1" fill="#b45309"/></g>`
      : '';

    return `<div class="ou-char-stage ou-char-${state}" style="width:${size}px;height:${size}px;" data-char="${charId}" data-state="${state}">
      <svg class="ou-char-svg" width="${size}" height="${size}" viewBox="0 0 120 120" aria-label="${c.nameHe} (${state})">
        <ellipse class="ou-char-shadow" cx="60" cy="110" rx="28" ry="5.5" fill="rgba(15,23,42,0.14)"/>
        <g class="ou-char-rig">
          <g class="ou-char-body">
            <rect x="40" y="78" width="40" height="28" rx="14" fill="${p.primary}" stroke="#0f172a" stroke-width="2.4"/>
          </g>
          <g class="ou-char-hands">
            <circle cx="33" cy="${handsUp ? 64 : 88}" r="6.5" fill="${p.furLight}" stroke="#0f172a" stroke-width="2"/>
            <circle cx="87" cy="${handsUp ? 64 : 88}" r="6.5" fill="${p.furLight}" stroke="#0f172a" stroke-width="2"/>
          </g>
          <g class="ou-char-head">
            ${headShape}
            ${faceMask}
            ${eyesMarkup}
            <g class="ou-char-eyebrows">
              <path d="${browLeft}" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
              <path d="${browRight}" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
            </g>
            <path class="ou-char-mouth" d="${mouthPath}" fill="${mouthFill}" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            ${accessoryLayer}
          </g>
          ${trophyMarkup}
        </g>
      </svg>
    </div>`;
  }

  // Autonomous Blink Controller (2.5 - 5.5s natural random intervals)
  let _blinkTimer = null;
  function startAutonomousBlinkLoop() {
    if (_blinkTimer) return;
    function scheduleNext() {
      const delay = 2500 + Math.random() * 3000;
      _blinkTimer = setTimeout(() => {
        document.querySelectorAll('.ou-char-eyes_left, .ou-char-eyes_right').forEach(el => {
          el.classList.add('ou-char-blink');
          setTimeout(() => el.classList.remove('ou-char-blink'), 130);
        });
        scheduleNext();
      }, delay);
    }
    scheduleNext();
  }

  // Speaking Lip-Sync Engine cycling across 8 Visemes
  function startLipSync(containerEl, charId, text, durationMs = 2800) {
    const sequence = ['V1_open_ah', 'V6_mbp', 'V2_wide_ee', 'V3_round_oh', 'V5_fv', 'V7_smile_ch', 'V4_tight_oo', 'V0_rest'];
    let step = 0;
    const interval = setInterval(() => {
      const vId = sequence[step % sequence.length];
      if (containerEl) containerEl.innerHTML = renderSVG(charId, { size: containerEl.clientWidth || 72, state: 'speaking', viseme: vId });
      step++;
    }, 140);
    setTimeout(() => {
      clearInterval(interval);
      if (containerEl) containerEl.innerHTML = renderSVG(charId, { size: containerEl.clientWidth || 72, state: 'idle' });
    }, durationMs);
    return interval;
  }

  // Cutscene Director (WAAPI/SVG Interactive Clips)
  function playCutscene(cutsceneId, opts = {}) {
    injectStyles();
    const cs = CUTSCENES[cutsceneId];
    if (!cs) return null;
    const worldId = opts.worldId || 6;
    const mentorId = WORLD_MENTORS[worldId] || 'kernel_fox';
    const targetParent = opts.container || document.body;

    const overlay = document.createElement('div');
    overlay.className = 'ou-char-cutscene-backdrop';
    overlay.innerHTML = `
      <div class="ou-char-cutscene-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-size:12px;font-weight:900;color:#4f46e5;">🎬 ${cs.titleHe.replace('{worldId}', worldId)}</span>
          <button type="button" class="ou-char-cs-skip" style="font-size:11px;font-weight:800;padding:4px 10px;border-radius:8px;background:#f1f5f9;border:1px solid #cbd5e1;cursor:pointer;">דלג ✕</button>
        </div>
        <div class="ou-char-cs-stage" style="min-height:150px;display:flex;align-items:center;justify-content:center;gap:16px;"></div>
        <div class="ou-char-cs-caption" style="margin-top:12px;padding:10px 14px;border-radius:14px;background:#f8fafc;border:1px solid #e2e8f0;font-size:13px;font-weight:700;color:#0f172a;"></div>
        <div style="margin-top:10px;height:5px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div class="ou-char-cs-bar" style="height:100%;width:0%;background:#4f46e5;"></div>
        </div>
      </div>
    `;
    targetParent.appendChild(overlay);

    const stage = overlay.querySelector('.ou-char-cs-stage');
    const caption = overlay.querySelector('.ou-char-cs-caption');
    const bar = overlay.querySelector('.ou-char-cs-bar');
    if (bar && bar.animate) {
      bar.animate([{ width: '0%' }, { width: '100%' }], { duration: cs.durationMs, easing: 'linear', fill: 'forwards' });
    }

    const timers = [];
    cs.beats.forEach(b => {
      timers.push(setTimeout(() => {
        const cid = b.charId === 'mentor' ? mentorId : b.charId;
        stage.innerHTML = renderSVG(cid, { size: 128, state: b.state });
        caption.textContent = b.textHe.replace(/\{worldId\}/g, String(worldId));
      }, b.tMs));
    });

    function close() {
      timers.forEach(clearTimeout);
      overlay.remove();
      if (typeof opts.onComplete === 'function') opts.onComplete();
    }
    overlay.querySelector('.ou-char-cs-skip').addEventListener('click', close);
    timers.push(setTimeout(close, cs.durationMs + 400));
    return { close };
  }

  // Companion Mount & React
  let companionEl = null;
  let currentCharId = 'kernel_fox';
  let bubbleTimer = null;

  function mountCompanion(charId = 'kernel_fox') {
    injectStyles();
    startAutonomousBlinkLoop();
    currentCharId = charId;
    if (companionEl) companionEl.remove();
    companionEl = document.createElement('div');
    companionEl.className = 'ou-char-companion';
    companionEl.innerHTML = `
      <div class="ou-char-companion-avatar" title="לחץ לטיפ מהמלווה">${renderSVG(charId, { size: 54, state: 'idle' })}</div>
      <div class="ou-char-bubble"></div>
    `;
    document.body.appendChild(companionEl);
    companionEl.querySelector('.ou-char-companion-avatar').addEventListener('click', () => {
      const ch = DIALOGUES[currentCharId] || DIALOGUES.kernel_fox;
      const tips = Object.keys(ch).filter(k => k.startsWith('tip_for_chapter_'));
      const randKey = tips[Math.floor(Math.random() * tips.length)];
      react(currentCharId, 'speaking', ch[randKey], 4200);
    });
  }

  function pickDialogue(charId, eventKey) {
    const bank = DIALOGUES[charId] || DIALOGUES.kernel_fox;
    const entry = bank[eventKey];
    if (Array.isArray(entry)) return entry[Math.floor(Math.random() * entry.length)];
    return entry || '';
  }

  function react(charId, stateOrEmotion, messageHe, durationMs = 3200) {
    if (!companionEl) mountCompanion(charId || currentCharId);
    currentCharId = charId || currentCharId;
    const avatar = companionEl.querySelector('.ou-char-companion-avatar');
    const bubble = companionEl.querySelector('.ou-char-bubble');
    if (stateOrEmotion === 'speaking') {
      startLipSync(avatar, currentCharId, messageHe, durationMs);
    } else if (avatar) {
      avatar.innerHTML = renderSVG(currentCharId, { size: 54, state: stateOrEmotion });
    }
    if (bubble && messageHe) {
      bubble.textContent = messageHe;
      bubble.classList.add('ou-char-visible');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubble.classList.remove('ou-char-visible');
        if (avatar) avatar.innerHTML = renderSVG(currentCharId, { size: 54, state: 'idle' });
      }, durationMs);
    }
  }

  // Subscribe to OpenU.EventBus
  OpenU.EventBus.on('answer:correct', (d) => {
    const cid = d?.charId || 'kernel_fox';
    react(cid, 'happy_jump', pickDialogue(cid, 'answer:correct'), 2600);
  });
  OpenU.EventBus.on('answer:wrong', (d) => {
    const cid = d?.charId || 'kernel_fox';
    react(cid, 'oops_sympathy', pickDialogue(cid, 'answer:wrong'), 3000);
  });
  OpenU.EventBus.on('combo_5', (d) => {
    const cid = d?.charId || 'alice_thread';
    react(cid, 'streak_fire', pickDialogue(cid, 'combo_5'), 3000);
  });
  OpenU.EventBus.on('boss:hit', () => {
    react('glitch_bug', 'boss_hit', pickDialogue('glitch_bug', 'boss:hit'), 2200);
  });
  OpenU.EventBus.on('quest:stage_completed', (d) => {
    const cid = WORLD_MENTORS[d?.worldId] || 'alice_thread';
    react(cid, 'celebrate_trophy', 'כל הכבוד! השלב הושלם בהצלחה 🏆', 3400);
  });

  OpenU.Characters = {
    CHARACTERS,
    STATES,
    VISEMES,
    DIALOGUES,
    CUTSCENES,
    WORLD_MENTORS,
    renderSVG,
    mountCompanion,
    react,
    startLipSync,
    playCutscene,
    pickDialogue,
    startAutonomousBlinkLoop
  };
})(window);
