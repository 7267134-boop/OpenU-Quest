/**
 * OpenU Quest — Wave 6 Duolingo Visual Overhaul
 * Agent 06: Dynamic Chapter World Backgrounds & 60FPS Parallax Scenery Engine
 * Exports: window.OpenU.ChapterWorldBackgrounds
 */
(function(global) {
  "use strict";

  global.OpenU = global.OpenU || {};

  const DEFAULT_CATALOG = {"worlds": [{"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "worldCode": "World 01: Silicon Citadel & Dual-Mode Gate", "hebrewTitle": "עולם 01: מצודת הסיליקון ושער מצב המשתמש והגרעין", "chapterHebrewTitle": "פרק 1: מבוא למערכות הפעלה וחומרה", "themeColors": {"primary": "#06b6d4", "secondary": "#f59e0b", "accent": "#38bdf8", "skyTop": "#0f172a", "skyBottom": "#1e3a8a", "pathLine": "#22d3ee"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "silicon_pulses_and_trap_sparks", "count": 36, "colors": ["#22d3ee", "#fbbf24", "#67e8f9", "#fde047"], "speedRange": [0.4, 1.3], "description": "פולסי אור של מעגלים מודפסים וניצוצות מעבר TRAP על גשר קריאות המערכת"}, "svgParallaxSpec": {"foregroundMotif": "dual_mode_gates_and_pcb_traces", "midgroundMotif": "system_call_crystal_bridge", "backgroundMotif": "silicon_citadel_spires", "animatedElements": ["PSW Mode Bit Beacon (0/1)", "System Call Bridge Pulse", "Clock Crystal Orbit"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.55\">\n    <path d=\"M 40 390 L 240 390 L 290 340 L 520 340 L 570 390 L 760 390\" fill=\"none\" stroke=\"#06b6d4\" stroke-width=\"3\" stroke-dasharray=\"10 6\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-64\" dur=\"3s\" repeatCount=\"indefinite\"/>\n    </path>\n    <circle cx=\"290\" cy=\"340\" r=\"8\" fill=\"#f59e0b\">\n      <animate attributeName=\"r\" values=\"6;11;6\" dur=\"2s\" repeatCount=\"indefinite\"/>\n    </circle>\n    <circle cx=\"520\" cy=\"340\" r=\"8\" fill=\"#38bdf8\">\n      <animate attributeName=\"r\" values=\"10;6;10\" dur=\"2s\" repeatCount=\"indefinite\"/>\n    </circle>\n  </g>\n</svg>", "subchapters": [{"id": "1.1", "title": "מהי מערכת הפעלה? מכונה מורחבת ומנהל משאבים", "biomeZone": "מגדל המכונה המורחבת", "mentor": "avital", "popDir": "right"}, {"id": "1.2", "title": "היסטוריה של מערכות הפעלה (4 הדורות)", "biomeZone": "שדרת ארבעת הדורות", "mentor": "yossi", "popDir": "left"}, {"id": "1.3", "title": "חומרת המחשב: מעבד, אוגרים, מצב משתמש מול מצב מערכת ופסיקות", "biomeZone": "שער מצב הגרעין וה-PSW", "mentor": "yair", "popDir": "bottom"}, {"id": "1.4", "title": "גן החיות של מערכות ההפעלה", "biomeZone": "כיכר מערכות הזמן-אמת", "mentor": "dino", "popDir": "right"}, {"id": "1.5", "title": "מושגי יסוד: תהליכים, מרחב כתובות, קבצים ומעטפת", "biomeZone": "מזרקת עץ התהליכים", "mentor": "avital", "popDir": "left"}, {"id": "1.6", "title": "קריאות מערכת ו-11 שלבי הביצוע של קריאת read", "biomeZone": "גשר הקריסטל של פקודת TRAP", "mentor": "yair", "popDir": "bottom"}, {"id": "1.7", "title": "מבנה מערכות הפעלה: מונוליטי, שכבות, מיקרו-קרנל ווירטואליזציה", "biomeZone": "היכל ארכיטקטורות הגרעין", "mentor": "yossi", "popDir": "right"}], "bossGame": {"gameId": "F01_TrapGateDefender", "title": "בוס פרק 1: שומר שער ה-TRAP ומפענח 11 שלבי קריאת המערכת", "mechanic": "גרירת פקודות באצבע אל שער User/Kernel וסידור 11 שלבי קריאת read"}}, {"chapterNumber": 2, "worldId": "world_02_multithread_skyway", "worldCode": "World 02: Multi-Thread Skyway & Semaphore Towers", "hebrewTitle": "עולם 02: נתיבי התהליכונים ומגדלי הסמפורים", "chapterHebrewTitle": "פרק 2: מעבד, תהליכים, תהליכונים, סנכרון ותזמון", "themeColors": {"primary": "#10b981", "secondary": "#ec4899", "accent": "#6366f1", "skyTop": "#1e1b4b", "skyBottom": "#312e81", "pathLine": "#34d399"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "thread_light_packets_and_semaphore_orbs", "count": 40, "colors": ["#34d399", "#f472b6", "#60a5fa", "#fde047"], "speedRange": [0.6, 1.8], "description": "אלומות אור של תהליכונים הזורמים בנתיבים מקבילים ורמזורי סמפורים ירוקים ואדומים"}, "svgParallaxSpec": {"foregroundMotif": "emerald_ruby_semaphore_towers", "midgroundMotif": "multi_thread_rainbow_skyways", "backgroundMotif": "cpu_core_citadels", "animatedElements": ["Semaphore Crystal Beacon (Green/Red)", "Thread Packet Stream", "Context Switch Bridge"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.6\">\n    <path d=\"M 0 300 Q 200 220 400 300 T 800 280\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"4\" stroke-dasharray=\"14 8\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-88\" dur=\"2.2s\" repeatCount=\"indefinite\"/>\n    </path>\n    <path d=\"M 0 340 Q 200 260 400 340 T 800 320\" fill=\"none\" stroke=\"#ec4899\" stroke-width=\"4\" stroke-dasharray=\"14 8\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"-88\" to=\"0\" dur=\"2.5s\" repeatCount=\"indefinite\"/>\n    </path>\n    <circle cx=\"255\" cy=\"95\" r=\"14\" fill=\"#10b981\" opacity=\"0.75\">\n      <animate attributeName=\"opacity\" values=\"0.3;0.95;0.3\" dur=\"1.8s\" repeatCount=\"indefinite\"/>\n    </circle>\n    <circle cx=\"655\" cy=\"95\" r=\"14\" fill=\"#ef4444\" opacity=\"0.75\">\n      <animate attributeName=\"opacity\" values=\"0.95;0.3;0.95\" dur=\"1.8s\" repeatCount=\"indefinite\"/>\n    </circle>\n  </g>\n</svg>", "subchapters": [{"id": "2.1", "title": "מודל התהליכים, מעברי מצבים ומבנה ה-PCB", "biomeZone": "צומת מצבי התהליך (Running/Ready/Blocked)", "mentor": "avital", "popDir": "right"}, {"id": "2.2", "title": "תהליכונים (Threads): מודל התהליכונים, ULT מול KLT", "biomeZone": "אוטוסטראדת התהליכונים המשותפת", "mentor": "yair", "popDir": "left"}, {"id": "2.3", "title": "תקשורת בין תהליכים (IPC), מניעה הדדית, TSL וסמפורים", "biomeZone": "מגדלי הסמפורים והקטע הקריטי", "mentor": "yossi", "popDir": "bottom"}, {"id": "2.4", "title": "בעיות סנכרון קלאסיות: הפילוסופים הסועדים והקוראים-כותבים", "biomeZone": "היכל הפילוסופים הסועדים", "mentor": "dino", "popDir": "right"}, {"id": "2.5", "title": "תזמון מעבד: FCFS, SJF, SRTN, Round Robin ותזמון הוגן", "biomeZone": "מגדל הפיקוח של מתזמן המעבד", "mentor": "yossi", "popDir": "left"}], "bossGame": {"gameId": "F02_SemaphoreSkywayController", "title": "בוס פרק 2: בקר נתיבי התהליכונים ומניעת התנגשויות בקטע הקריטי", "mechanic": "שליטה במגע ברמזורי סמפורים ותזמון תהליכונים לפי Round Robin ו-SJF"}}, {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "worldCode": "World 03: Crystal Memory Palace & WSClock Observatory", "hebrewTitle": "עולם 03: היכל גבישי הזיכרון ומצפה שעון ה-WSClock", "chapterHebrewTitle": "פרק 3: ניהול זיכרון ודפדוף", "themeColors": {"primary": "#6366f1", "secondary": "#fbbf24", "accent": "#a855f7", "skyTop": "#090d16", "skyBottom": "#1e1b4b", "pathLine": "#818cf8"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "crystal_page_frames_and_clock_stardust", "count": 38, "colors": ["#fbbf24", "#818cf8", "#c084fc", "#38bdf8"], "speedRange": [0.3, 1.1], "description": "גבישי דפים מרחפים, ניצוצות פגיעה ב-TLB וגלגל השעון המוזהב של WSClock"}, "svgParallaxSpec": {"foregroundMotif": "tlb_portal_rings", "midgroundMotif": "rotating_golden_wsclock_wheel", "backgroundMotif": "floating_ram_crystal_islands", "animatedElements": ["Rotating Golden WSClock Hand", "TLB Portal Glow", "Floating Page Crystals"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.6\" transform=\"translate(400, 235)\">\n    <circle cx=\"0\" cy=\"0\" r=\"115\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-dasharray=\"12 8\">\n      <animateTransform attributeName=\"transform\" type=\"rotate\" from=\"0\" to=\"360\" dur=\"18s\" repeatCount=\"indefinite\"/>\n    </circle>\n    <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-95\" stroke=\"#fbbf24\" stroke-width=\"4\" stroke-linecap=\"round\">\n      <animateTransform attributeName=\"transform\" type=\"rotate\" from=\"0\" to=\"360\" dur=\"9s\" repeatCount=\"indefinite\"/>\n    </line>\n  </g>\n</svg>", "subchapters": [{"id": "3.1", "title": "ניהול זיכרון בסיסי, רלוקציה והחלפה (Swapping)", "biomeZone": "איי הגבישים ומיזוג החורים", "mentor": "avital", "popDir": "right"}, {"id": "3.2", "title": "זיכרון וירטואלי, דפדוף (Paging), MMU ו-Copy-On-Write", "biomeZone": "שערי התרגום של ה-MMU", "mentor": "yair", "popDir": "left"}, {"id": "3.3", "title": "מבני טבלאות דפים: TLB, רב-רמתיות וטבלה הפוכה", "biomeZone": "טבעות ההאצה של ה-TLB", "mentor": "yossi", "popDir": "bottom"}, {"id": "3.4", "title": "אלגוריתמים להחלפת דפים: OPT, NRU, FIFO, Clock, LRU, Aging ו-WSClock", "biomeZone": "מצפה השעון המוזהב של WSClock", "mentor": "dino", "popDir": "right"}, {"id": "3.5", "title": "סוגיות עיצוב ומימוש בדפדוף, Thrashing ומדיניות הקצאה", "biomeZone": "מגדל האיזון נגד Thrashing", "mentor": "yossi", "popDir": "left"}, {"id": "3.6", "title": "סגמנטציה ושילוב סגמנטציה עם דפדוף", "biomeZone": "גשרי הסגמנטים הרב-ממדיים", "mentor": "avital", "popDir": "bottom"}], "bossGame": {"gameId": "F03_WSClockObservatoryMaster", "title": "בוס פרק 3: נווט מצפה ה-WSClock ומגן ה-TLB", "mechanic": "סיבוב מחוג השעון במגע לפינוי דפים והתאמת כתובות וירטואליות למסגרות פיזיות"}}, {"chapterNumber": 4, "worldId": "world_04_inode_botanical_garden", "worldCode": "World 04: The Inode Botanical Garden & Data Vaults", "hebrewTitle": "עולם 04: הגן הבוטני של עצי ה-Inode וכספות הנתונים", "chapterHebrewTitle": "פרק 4: מערכות קבצים וצמתי מידע (Inodes)", "themeColors": {"primary": "#10b981", "secondary": "#06b6d4", "accent": "#f59e0b", "skyTop": "#062c22", "skyBottom": "#0f172a", "pathLine": "#10b981"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "bioluminescent_inode_leaves_and_data_cubes", "count": 42, "colors": ["#34d399", "#fbbf24", "#22d3ee", "#a7f3d0"], "speedRange": [0.35, 1.2], "description": "קוביות נתונים זוהרות ועלי עצי Inode המתפצלים למצביעים ישירים ועקיפים"}, "svgParallaxSpec": {"foregroundMotif": "glowing_crystal_data_vaults", "midgroundMotif": "branching_inode_trees", "backgroundMotif": "bioluminescent_canopy", "animatedElements": ["Inode Indirect Branch Glow", "Data Block Cube Float", "Vault Door Shimmer"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.6\">\n    <path d=\"M 200 360 L 200 220 L 130 140 M 200 220 L 270 140\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"3\" stroke-dasharray=\"8 6\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"56\" to=\"0\" dur=\"2.6s\" repeatCount=\"indefinite\"/>\n    </path>\n    <rect x=\"118\" y=\"122\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#06b6d4\">\n      <animate attributeName=\"y\" values=\"122;114;122\" dur=\"2.4s\" repeatCount=\"indefinite\"/>\n    </rect>\n    <rect x=\"258\" y=\"122\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#f59e0b\">\n      <animate attributeName=\"y\" values=\"114;122;114\" dur=\"2.4s\" repeatCount=\"indefinite\"/>\n    </rect>\n  </g>\n</svg>", "subchapters": [{"id": "4.1", "title": "קבצים וספריות, מספר הקסם וטבלאות FDT -> SFT -> Inode", "biomeZone": "שער שלוש טבלאות הקבצים", "mentor": "avital", "popDir": "right"}, {"id": "4.2", "title": "מימוש קבצים: הקצאה רציפה, FAT וצמתי מידע (Inodes)", "biomeZone": "שדרת עצי ה-Inode העתיקים", "mentor": "yossi", "popDir": "left"}, {"id": "4.3", "title": "מימוש ספריות, קישורים קשיחים (Hard Links) וקישורים סמליים", "biomeZone": "גשרי הקישורים ופענוח הנתיבים", "mentor": "yair", "popDir": "bottom"}, {"id": "4.4", "title": "ניהול שטח הדיסק: גודל בלוק, מפת סיביות, מכסות וגיבויים", "biomeZone": "מגדל מפת הסיביות והמכסות", "mentor": "dino", "popDir": "right"}, {"id": "4.5", "title": "אמינות וביצועים: fsck, Journaling, LFS ומטמון הבלוקים", "biomeZone": "כספת היומן החסין מקריסות", "mentor": "yossi", "popDir": "left"}], "bossGame": {"gameId": "F04_InodeTreeBotanist", "title": "בוס פרק 4: בלש עצי ה-Inode ומנתח העקביות fsck", "mechanic": "ניווט במגע בענפי המצביעים של ה-Inode ותיקון בלוקים אבודים ב-fsck"}}, {"chapterNumber": 5, "worldId": "world_05_magnetic_platter_canyon", "worldCode": "World 05: Magnetic Platter Canyon & RAID Laser Array", "hebrewTitle": "עולם 05: קניון הדיסקים המגנטיים ומערך לייזר ה-RAID", "chapterHebrewTitle": "פרק 5: קלט/פלט, DMA, דיסקים, RAID, SSD ושעונים", "themeColors": {"primary": "#f43f5e", "secondary": "#06b6d4", "accent": "#fbbf24", "skyTop": "#2e1065", "skyBottom": "#831843", "pathLine": "#fb7185"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "raid_xor_laser_beams_and_dma_bursts", "count": 38, "colors": ["#38bdf8", "#fbbf24", "#f43f5e", "#4ade80"], "speedRange": [0.7, 2.0], "description": "קרני לייזר של זוגיות XOR ב-RAID 5, טבעות פלטות מסתובבות ומעליות אלגוריתם SCAN"}, "svgParallaxSpec": {"foregroundMotif": "scan_elevator_towers", "midgroundMotif": "rotating_magnetic_platter_rings", "backgroundMotif": "raid5_xor_laser_sky_grid", "animatedElements": ["Rotating Platter Rings", "SCAN Glass Elevator", "RAID-5 XOR Laser Beams"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.65\">\n    <line x1=\"190\" y1=\"55\" x2=\"570\" y2=\"195\" stroke=\"#f43f5e\" stroke-width=\"3\" stroke-dasharray=\"12 6\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-72\" dur=\"1.6s\" repeatCount=\"indefinite\"/>\n    </line>\n    <line x1=\"570\" y1=\"55\" x2=\"290\" y2=\"195\" stroke=\"#38bdf8\" stroke-width=\"3\" stroke-dasharray=\"12 6\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-72\" dur=\"1.6s\" repeatCount=\"indefinite\"/>\n    </line>\n    <line x1=\"675\" y1=\"55\" x2=\"330\" y2=\"195\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-dasharray=\"12 6\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-72\" dur=\"1.6s\" repeatCount=\"indefinite\"/>\n    </line>\n  </g>\n</svg>", "subchapters": [{"id": "5.1", "title": "עקרונות חומרת קלט/פלט: בקרים, MMIO וגישה ישירה לזיכרון (DMA)", "biomeZone": "שער ה-MMIO ומסילת ה-DMA", "mentor": "yair", "popDir": "right"}, {"id": "5.2", "title": "עקרונות תוכנת קלט/פלט: חציצה, קיבוע דפים (Pinning), פסיקות ו-NAPI", "biomeZone": "סכר החציצה הכפולה ובולם הפסיקות", "mentor": "avital", "popDir": "left"}, {"id": "5.3", "title": "מודל 4 השכבות של תוכנת קלט/פלט: מ-ISR ועד Spooling", "biomeZone": "מגדל 4 השכבות של ה-I/O", "mentor": "yossi", "popDir": "bottom"}, {"id": "5.4", "title": "דיסקים מגנטיים, אלגוריתמי זרוע (SCAN/LOOK), מערכי RAID וכונני SSD", "biomeZone": "קניון הפלטות ומעליות ה-SCAN", "mentor": "dino", "popDir": "right"}, {"id": "5.5", "title": "שעונים וקוצבי זמן: גביש קוורץ, באג 2038, Delta List ו-Watchdog", "biomeZone": "מצפה גביש הקוורץ ורשימת ההפרשים", "mentor": "yossi", "popDir": "left"}], "bossGame": {"gameId": "F05_DiskElevatorAndRaidCommander", "title": "בוס פרק 5: קפטן מעלית הזרוע (SCAN) ומשחזר ה-XOR ב-RAID 5", "mechanic": "הזזת זרוע הדיסק במגע לאיסוף גלילים בסדר אופטימלי ושחזור כונן שקרס ב-XOR"}}, {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "worldCode": "World 06: Dijkstra's Diamond Bank & Safe-State Fortress", "hebrewTitle": "עולם 06: בנק היהלומים של דייקסטרה ומבצר המצב הבטוח", "chapterHebrewTitle": "פרק 6: קיפאון (Deadlocks), גרף RAG, גילוי, הבנקאי ומניעה", "themeColors": {"primary": "#8b5cf6", "secondary": "#f59e0b", "accent": "#10b981", "skyTop": "#1e1b4b", "skyBottom": "#4c1d95", "pathLine": "#c084fc"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "diamond_resource_gems_and_golden_scale_sparks", "count": 36, "colors": ["#fbbf24", "#34d399", "#38bdf8", "#e879f9"], "speedRange": [0.3, 1.0], "description": "יהלומי משאבים מרחפים, גשרי המצב הבטוח ומאזני הזהב של אלגוריתם הבנקאי"}, "svgParallaxSpec": {"foregroundMotif": "safe_state_crystal_bridges", "midgroundMotif": "dijkstra_diamond_fortress_and_scales", "backgroundMotif": "emerald_amber_resource_vaults", "animatedElements": ["Golden Balance Scales Tilt", "Diamond Vault Pulse", "Safe Trajectory Path Glow"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.6\">\n    <polygon points=\"510,120 532,148 510,176 488,148\" fill=\"#10b981\">\n      <animate attributeName=\"opacity\" values=\"0.45;1;0.45\" dur=\"2.1s\" repeatCount=\"indefinite\"/>\n    </polygon>\n    <path d=\"M 280 350 L 450 220 L 630 290\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-dasharray=\"10 6\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-64\" dur=\"2.4s\" repeatCount=\"indefinite\"/>\n    </path>\n  </g>\n</svg>", "subchapters": [{"id": "6.1", "title": "משאבים ניתנים להפקעה מול בלתי-ניתנים להפקעה ורכישה בסמפורים", "biomeZone": "שער סיווג המשאבים", "mentor": "avital", "popDir": "right"}, {"id": "6.2", "title": "הגדרת קיפאון, 4 תנאי קופמן וגרף הקצאת משאבים (RAG)", "biomeZone": "מצפה גרף הקצאת המשאבים", "mentor": "yossi", "popDir": "left"}, {"id": "6.3", "title": "ארבע אסטרטגיות התמודדות ואלגוריתם בת היענה", "biomeZone": "נווה המדבר של בת היענה", "mentor": "dino", "popDir": "bottom"}, {"id": "6.4", "title": "גילוי קיפאון (במופע יחיד ובמטריצות E, A, C, R) והתאוששות", "biomeZone": "מעבדת סריקת המטריצות וה-Rollback", "mentor": "yair", "popDir": "right"}, {"id": "6.5", "title": "התחמקות מקיפאון: מצב בטוח (Safe State) ואלגוריתם הבנקאי", "biomeZone": "כספת היהלומים של הבנקאי", "mentor": "yossi", "popDir": "left"}, {"id": "6.6", "title": "מניעת קיפאון: שבירת 4 תנאי קופמן ומספור משאבים עולה", "biomeZone": "מדרגות המספור הגלובלי העולה", "mentor": "yair", "popDir": "bottom"}, {"id": "6.7", "title": "נעילה דו-שלבית (2PL), קיפאון תקשורת, Livelock והרעבה (Aging)", "biomeZone": "גשר ההוגנות וה-Aging", "mentor": "avital", "popDir": "right"}], "bossGame": {"gameId": "F06_BankerDiamondVault", "title": "בוס פרק 6: שומר כספת הבנקאי ושובר מעגלי ה-RAG", "mechanic": "אישור או דחיית בקשות משאבים במגע כדי לשמור על מצב בטוח (Safe State)"}}, {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "worldCode": "World 07: Cloud Hypervisor Floating Islands & Sky Balloons", "hebrewTitle": "עולם 07: האיים המרחפים של ה-Hypervisor וכדורי ה-Balloon Driver", "chapterHebrewTitle": "פרק 7: וירטואליזציה וענן (Virtualization & Cloud)", "themeColors": {"primary": "#0ea5e9", "secondary": "#f43f5e", "accent": "#f59e0b", "skyTop": "#38bdf8", "skyBottom": "#bae6fd", "pathLine": "#0284c7"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "floating_sky_balloons_and_hypervisor_beams", "count": 32, "colors": ["#0284c7", "#f43f5e", "#f59e0b", "#10b981"], "speedRange": [0.25, 0.85], "description": "כדורים פורחים צבעוניים של Balloon Driver וקרני אור המקשרות את איי ה-VM אל ה-Host"}, "svgParallaxSpec": {"foregroundMotif": "drifting_memory_balloons", "midgroundMotif": "floating_vm_guest_islands", "backgroundMotif": "bare_metal_host_citadel", "animatedElements": ["Floating Memory Balloons (Inflate/Deflate)", "VM Light Beams", "Cloud Drift"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.7\">\n    <g>\n      <animateTransform attributeName=\"transform\" type=\"translate\" values=\"0,0; 0,-16; 0,0\" dur=\"4s\" repeatCount=\"indefinite\"/>\n      <circle cx=\"435\" cy=\"78\" r=\"22\" fill=\"#f43f5e\" opacity=\"0.55\"/>\n      <circle cx=\"165\" cy=\"168\" r=\"18\" fill=\"#0ea5e9\" opacity=\"0.55\"/>\n      <circle cx=\"695\" cy=\"295\" r=\"24\" fill=\"#f59e0b\" opacity=\"0.55\"/>\n    </g>\n  </g>\n</svg>", "subchapters": [{"id": "7.1", "title": "מוטיבציה, שימושים ומיקום שכבת הווירטואליזציה (VMM)", "biomeZone": "נמל האיים המרחפים", "mentor": "avital", "popDir": "right"}, {"id": "7.2", "title": "דרישות חומרה, Trap-and-Emulate ומשפט Popek-Goldberg", "biomeZone": "גשר Popek-Goldberg והוראות רגישות", "mentor": "yossi", "popDir": "left"}, {"id": "7.3", "title": "טיפוסי Hypervisor: Type 1 (Bare-Metal) מול Type 2 (Hosted) ו-KVM", "biomeZone": "מגדל ה-Hypervisor המרכזי", "mentor": "yair", "popDir": "bottom"}, {"id": "7.4", "title": "וירטואליזציה מלאה, תרגום בינארי ופרה-וירטואליזציה (Hypercalls)", "biomeZone": "שער ה-Hypercalls המהיר", "mentor": "dino", "popDir": "right"}, {"id": "7.5", "title": "וירטואליזציה של זיכרון: Shadow Page Tables, EPT ו-Balloon Driver", "biomeZone": "צי הכדורים הפורחים של ה-Balloon Driver", "mentor": "yossi", "popDir": "left"}, {"id": "7.6", "title": "וירטואליזציה של קלט/פלט, SR-IOV, הגירה חיה (Live Migration) וקונטיינרים", "biomeZone": "מסלול ההגירה החיה בין איים", "mentor": "yair", "popDir": "bottom"}], "bossGame": {"gameId": "F07_BalloonDriverSkyCaptain", "title": "בוס פרק 7: קפטן כדורי ה-Balloon Driver ואדריכל ה-EPT", "mechanic": "ניפוח ושחרור כדורי זיכרון במגע בין מכונות וירטואליות לאיזון לחץ ה-RAM ב-Host"}}, {"chapterNumber": 8, "worldId": "world_08_quadcore_mesi_plaza", "worldCode": "World 08: Quad-Core MESI Fusion Core & Symmetric Plaza", "hebrewTitle": "עולם 08: כיכר 4 הליבות הסימטרית וטבעות אנרגיית ה-MESI", "chapterHebrewTitle": "פרק 8: מערכות מרובות מעבדים וליבות (Multiprocessors)", "themeColors": {"primary": "#ec4899", "secondary": "#10b981", "accent": "#3b82f6", "skyTop": "#171038", "skyBottom": "#311042", "pathLine": "#f472b6"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "mesi_coherence_rings_and_snoop_packets", "count": 40, "colors": ["#f43f5e", "#10b981", "#38bdf8", "#fbbf24"], "speedRange": [0.6, 1.7], "description": "חבילות Snooping בארבעת צבעי פרוטוקול MESI הזורמות בטבעות סימטריות בין 4 כיפות הליבה"}, "svgParallaxSpec": {"foregroundMotif": "quad_core_mesi_domes", "midgroundMotif": "interconnect_coherence_rings", "backgroundMotif": "numa_memory_constellations", "animatedElements": ["4 Core Domes (M/E/S/I Colors)", "Interconnect Ring Pulse", "Cache Line Snoop Wave"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.65\" transform=\"translate(400, 225)\">\n    <ellipse cx=\"0\" cy=\"0\" rx=\"190\" ry=\"85\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\" stroke-dasharray=\"16 10\" transform=\"rotate(28)\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-104\" dur=\"2.2s\" repeatCount=\"indefinite\"/>\n    </ellipse>\n    <ellipse cx=\"0\" cy=\"0\" rx=\"190\" ry=\"85\" fill=\"none\" stroke=\"#f472b6\" stroke-width=\"3\" stroke-dasharray=\"16 10\" transform=\"rotate(-28)\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"104\" dur=\"2.2s\" repeatCount=\"indefinite\"/>\n    </ellipse>\n  </g>\n</svg>", "subchapters": [{"id": "8.1", "title": "חומרת מערכות מרובות מעבדים: UMA מול NUMA ופרוטוקול קוהרנטיות MESI", "biomeZone": "כיכר 4 כיפות ה-MESI", "mentor": "yossi", "popDir": "right"}, {"id": "8.2", "title": "ארגון מערכת ההפעלה: Master-Slave מול SMP (ריבוי עיבוד סימטרי)", "biomeZone": "היכל ה-SMP הסימטרי", "mentor": "avital", "popDir": "left"}, {"id": "8.3", "title": "סנכרון במרובי ליבות: שיתוף כוזב (False Sharing), TSL/CAS ומנעולי תור MCS", "biomeZone": "טבעת מנעולי ה-MCS", "mentor": "yair", "popDir": "bottom"}, {"id": "8.4", "title": "תזמון במערכות מרובות מעבדים: זיקת מטמון (Cache Affinity) וגניבת עבודה", "biomeZone": "גשרי גניבת העבודה וזיקת המטמון", "mentor": "dino", "popDir": "right"}], "bossGame": {"gameId": "F08_MesiCacheCoherenceDirector", "title": "בוס פרק 8: מנצח קוהרנטיות ה-MESI ומפרק ה-False Sharing", "mechanic": "ניהול מעברי המצבים M/E/S/I בין 4 ליבות במגע וריפוד שורות מטמון"}}, {"chapterNumber": 9, "worldId": "world_09_cyber_protection_dome", "worldCode": "World 09: Cyber Dome & Capability Sanctum", "hebrewTitle": "עולם 09: כיפת הסייבר ומקדש טבעות ההגנה והיכולות", "chapterHebrewTitle": "פרק 9: מנגנוני הגנה ואבטחה במערכות הפעלה", "themeColors": {"primary": "#06b6d4", "secondary": "#a855f7", "accent": "#fbbf24", "skyTop": "#090d16", "skyBottom": "#1e1b4b", "pathLine": "#38bdf8"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "protection_ring_shields_and_crypto_keys", "count": 36, "colors": ["#38bdf8", "#fbbf24", "#c084fc", "#34d399"], "speedRange": [0.3, 1.1], "description": "טבעות הגנה קונצנטריות מוזהבות, חותמות קריפטוגרפיות ומגני כיפת הסייבר"}, "svgParallaxSpec": {"foregroundMotif": "capability_crypto_locks", "midgroundMotif": "concentric_protection_rings", "backgroundMotif": "hexagonal_cyber_dome_shield", "animatedElements": ["Concentric Protection Rings Orbit", "Cyber Dome Hex Shimmer", "Capability Key Glow"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.6\" transform=\"translate(400, 220)\">\n    <ellipse cx=\"0\" cy=\"30\" rx=\"250\" ry=\"70\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-dasharray=\"14 8\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"-88\" dur=\"3s\" repeatCount=\"indefinite\"/>\n    </ellipse>\n    <ellipse cx=\"0\" cy=\"60\" rx=\"180\" ry=\"50\" fill=\"none\" stroke=\"#06b6d4\" stroke-width=\"3\" stroke-dasharray=\"10 6\">\n      <animate attributeName=\"stroke-dashoffset\" from=\"0\" to=\"64\" dur=\"2.4s\" repeatCount=\"indefinite\"/>\n    </ellipse>\n  </g>\n</svg>", "subchapters": [{"id": "9.1", "title": "עקרונות יסוד של אבטחה והגנה (עקרון ההרשאה המינימלית)", "biomeZone": "שער ההרשאה המינימלית", "mentor": "avital", "popDir": "right"}, {"id": "9.2", "title": "תחומי הגנה (Protection Domains) ומטריצת בקרת הגישה", "biomeZone": "היכל מטריצת הגישה הדלילה", "mentor": "yossi", "popDir": "left"}, {"id": "9.3", "title": "רשימות בקרת גישה (ACL) מול רשימות יכולות (Capabilities)", "biomeZone": "מקדש ה-ACL וכרטיסי ה-Capabilities", "mentor": "yair", "popDir": "bottom"}, {"id": "9.4", "title": "הגלישה ממחסנית (Buffer Overflow), ASLR, קנריות וסיבית NX", "biomeZone": "מבצר ה-ASLR והקנריות במחסנית", "mentor": "dino", "popDir": "right"}], "bossGame": {"gameId": "F09_CapabilitySanctumGuardian", "title": "בוס פרק 9: מגן כיפת הסייבר, מפרק ה-ACL ובולם ה-Buffer Overflow", "mechanic": "בדיקת הרשאות ACL מול Capabilities במגע וסיכול דריסת כתובת החזרה במחסנית"}}, {"chapterNumber": 10, "worldId": "world_10_penguin_docker_harbor", "worldCode": "World 10: Penguin Kernel Harbor & Docker Container Bay", "hebrewTitle": "עולם 10: נמל הפינגווין של לינוקס, מפרץ מכולות Docker ומגדלור xv6", "chapterHebrewTitle": "פרק 10: לינוקס, מערכת xv6 וקונטיינרים (Docker / Namespaces)", "themeColors": {"primary": "#0284c7", "secondary": "#f97316", "accent": "#eab308", "skyTop": "#0ea5e9", "skyBottom": "#e0f2fe", "pathLine": "#0369a1"}, "lightingModes": {"path_mode": {"modeId": "path_mode", "hebrewName": "מצב שביל העיגולים (רגיל ובוהק)", "cssFilter": "brightness(1.02) saturate(1.12) contrast(1.04)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.42) 100%)", "particleSpeedMultiplier": 1.0, "parallaxIntensity": 1.0}, "focus_mode": {"modeId": "focus_mode", "hebrewName": "מצב ריכוז בתוך עיגול (רקע מרוכך להבלטת כרטיסים לבנים)", "cssFilter": "brightness(0.72) saturate(0.88) blur(3px)", "overlayGradient": "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.74) 100%)", "particleSpeedMultiplier": 0.45, "parallaxIntensity": 0.35}, "boss_mode": {"modeId": "boss_mode", "hebrewName": "מצב זירת בוס סיום הפרק (דרמטי ועתיר אנרגיה ב-60FPS)", "cssFilter": "brightness(0.95) saturate(1.38) contrast(1.18)", "overlayGradient": "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22) 0%, rgba(15,23,42,0.72) 100%)", "particleSpeedMultiplier": 2.2, "parallaxIntensity": 1.45}}, "particleSpec": {"type": "harbor_sea_sparkles_and_lighthouse_beams", "count": 38, "colors": ["#ffffff", "#fde047", "#38bdf8", "#fb923c"], "speedRange": [0.35, 1.15], "description": "נצנוצי גלי הטורקיז בנמל, אלומת האור של מגדלור הקרנל xv6 ומכולות OverlayFS"}, "svgParallaxSpec": {"foregroundMotif": "docker_container_cargo_ships", "midgroundMotif": "xv6_kernel_lighthouse_beam", "backgroundMotif": "sunny_linux_penguin_harbor", "animatedElements": ["Rotating xv6 Lighthouse Beam", "Bobbing Docker Container Ships", "Harbor Sea Waves"]}, "svgOverlayMarkup": "<svg class=\"ou-world-svg-layer\" viewBox=\"0 0 800 450\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g opacity=\"0.65\">\n    <polygon points=\"685,68 420,10 420,130\" fill=\"#fde047\" opacity=\"0.35\">\n      <animate attributeName=\"opacity\" values=\"0.18;0.52;0.18\" dur=\"2.8s\" repeatCount=\"indefinite\"/>\n    </polygon>\n    <path d=\"M 40 380 Q 120 365 200 380 T 360 380 T 520 380\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3\" opacity=\"0.6\">\n      <animate attributeName=\"d\" values=\"M 40 380 Q 120 365 200 380 T 360 380 T 520 380; M 40 380 Q 120 395 200 380 T 360 380 T 520 380; M 40 380 Q 120 365 200 380 T 360 380 T 520 380\" dur=\"3.2s\" repeatCount=\"indefinite\"/>\n    </path>\n  </g>\n</svg>", "subchapters": [{"id": "10.1", "title": "עקרונות מערכת לינוקס, ארכיטקטורת הקרנל ומודולים נטענים", "biomeZone": "רציף הקרנל של לינוקס", "mentor": "avital", "popDir": "right"}, {"id": "10.2", "title": "תהליכים ותהליכונים בלינוקס: קריאת המערכת clone() ומבנה task_struct", "biomeZone": "מספנת ה-clone וה-task_struct", "mentor": "yair", "popDir": "left"}, {"id": "10.3", "title": "מתזמן ה-CFS (Completely Fair Scheduler) ועצי אדום-שחור (vruntime)", "biomeZone": "מאזני ה-vruntime של מתזמן ה-CFS", "mentor": "yossi", "popDir": "bottom"}, {"id": "10.4", "title": "קונטיינרים (Docker): בידוד עם Namespaces, הגבלת משאבים ב-cgroups ו-OverlayFS", "biomeZone": "מפרץ אוניות המכולות ו-OverlayFS", "mentor": "yair", "popDir": "right"}, {"id": "10.5", "title": "מערכת ההפעלה הלימודית xv6: אתחול, טבלאות דפים, מלכודות ומערכת הקבצים", "biomeZone": "מגדלור הקרנל של xv6", "mentor": "dino", "popDir": "left"}], "bossGame": {"gameId": "F10_DockerHarborAndXv6Lighthouse", "title": "בוס פרק 10: רב-חובל מכולות ה-Docker ומדליק מגדלור ה-xv6", "mechanic": "הרכבת שכבות OverlayFS, הגדרת דגלי clone() לבידוד Namespaces ואיזון עץ CFS"}}], "subchapterWorldLookup": {"1.1": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "biomeZone": "מגדל המכונה המורחבת", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "1.2": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "biomeZone": "שדרת ארבעת הדורות", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "1.3": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "biomeZone": "שער מצב הגרעין וה-PSW", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "1.4": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "biomeZone": "כיכר מערכות הזמן-אמת", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "1.5": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "biomeZone": "מזרקת עץ התהליכים", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "1.6": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "biomeZone": "גשר הקריסטל של פקודת TRAP", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "1.7": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "biomeZone": "היכל ארכיטקטורות הגרעין", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "2.1": {"chapterNumber": 2, "worldId": "world_02_multithread_skyway", "biomeZone": "צומת מצבי התהליך (Running/Ready/Blocked)", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "2.2": {"chapterNumber": 2, "worldId": "world_02_multithread_skyway", "biomeZone": "אוטוסטראדת התהליכונים המשותפת", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "2.3": {"chapterNumber": 2, "worldId": "world_02_multithread_skyway", "biomeZone": "מגדלי הסמפורים והקטע הקריטי", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "2.4": {"chapterNumber": 2, "worldId": "world_02_multithread_skyway", "biomeZone": "היכל הפילוסופים הסועדים", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "2.5": {"chapterNumber": 2, "worldId": "world_02_multithread_skyway", "biomeZone": "מגדל הפיקוח של מתזמן המעבד", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "3.1": {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "biomeZone": "איי הגבישים ומיזוג החורים", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "3.2": {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "biomeZone": "שערי התרגום של ה-MMU", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "3.3": {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "biomeZone": "טבעות ההאצה של ה-TLB", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "3.4": {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "biomeZone": "מצפה השעון המוזהב של WSClock", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "3.5": {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "biomeZone": "מגדל האיזון נגד Thrashing", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "3.6": {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "biomeZone": "גשרי הסגמנטים הרב-ממדיים", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "4.1": {"chapterNumber": 4, "worldId": "world_04_inode_botanical_garden", "biomeZone": "שער שלוש טבלאות הקבצים", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "4.2": {"chapterNumber": 4, "worldId": "world_04_inode_botanical_garden", "biomeZone": "שדרת עצי ה-Inode העתיקים", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "4.3": {"chapterNumber": 4, "worldId": "world_04_inode_botanical_garden", "biomeZone": "גשרי הקישורים ופענוח הנתיבים", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "4.4": {"chapterNumber": 4, "worldId": "world_04_inode_botanical_garden", "biomeZone": "מגדל מפת הסיביות והמכסות", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "4.5": {"chapterNumber": 4, "worldId": "world_04_inode_botanical_garden", "biomeZone": "כספת היומן החסין מקריסות", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "5.1": {"chapterNumber": 5, "worldId": "world_05_magnetic_platter_canyon", "biomeZone": "שער ה-MMIO ומסילת ה-DMA", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "5.2": {"chapterNumber": 5, "worldId": "world_05_magnetic_platter_canyon", "biomeZone": "סכר החציצה הכפולה ובולם הפסיקות", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "5.3": {"chapterNumber": 5, "worldId": "world_05_magnetic_platter_canyon", "biomeZone": "מגדל 4 השכבות של ה-I/O", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "5.4": {"chapterNumber": 5, "worldId": "world_05_magnetic_platter_canyon", "biomeZone": "קניון הפלטות ומעליות ה-SCAN", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "5.5": {"chapterNumber": 5, "worldId": "world_05_magnetic_platter_canyon", "biomeZone": "מצפה גביש הקוורץ ורשימת ההפרשים", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "6.1": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "biomeZone": "שער סיווג המשאבים", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "6.2": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "biomeZone": "מצפה גרף הקצאת המשאבים", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "6.3": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "biomeZone": "נווה המדבר של בת היענה", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "6.4": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "biomeZone": "מעבדת סריקת המטריצות וה-Rollback", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "6.5": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "biomeZone": "כספת היהלומים של הבנקאי", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "6.6": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "biomeZone": "מדרגות המספור הגלובלי העולה", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "6.7": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "biomeZone": "גשר ההוגנות וה-Aging", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "7.1": {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "biomeZone": "נמל האיים המרחפים", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "7.2": {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "biomeZone": "גשר Popek-Goldberg והוראות רגישות", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "7.3": {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "biomeZone": "מגדל ה-Hypervisor המרכזי", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "7.4": {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "biomeZone": "שער ה-Hypercalls המהיר", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "7.5": {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "biomeZone": "צי הכדורים הפורחים של ה-Balloon Driver", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "7.6": {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "biomeZone": "מסלול ההגירה החיה בין איים", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "8.1": {"chapterNumber": 8, "worldId": "world_08_quadcore_mesi_plaza", "biomeZone": "כיכר 4 כיפות ה-MESI", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "8.2": {"chapterNumber": 8, "worldId": "world_08_quadcore_mesi_plaza", "biomeZone": "היכל ה-SMP הסימטרי", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "8.3": {"chapterNumber": 8, "worldId": "world_08_quadcore_mesi_plaza", "biomeZone": "טבעת מנעולי ה-MCS", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "8.4": {"chapterNumber": 8, "worldId": "world_08_quadcore_mesi_plaza", "biomeZone": "גשרי גניבת העבודה וזיקת המטמון", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "9.1": {"chapterNumber": 9, "worldId": "world_09_cyber_protection_dome", "biomeZone": "שער ההרשאה המינימלית", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "9.2": {"chapterNumber": 9, "worldId": "world_09_cyber_protection_dome", "biomeZone": "היכל מטריצת הגישה הדלילה", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "9.3": {"chapterNumber": 9, "worldId": "world_09_cyber_protection_dome", "biomeZone": "מקדש ה-ACL וכרטיסי ה-Capabilities", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "9.4": {"chapterNumber": 9, "worldId": "world_09_cyber_protection_dome", "biomeZone": "מבצר ה-ASLR והקנריות במחסנית", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "10.1": {"chapterNumber": 10, "worldId": "world_10_penguin_docker_harbor", "biomeZone": "רציף הקרנל של לינוקס", "defaultLightingMode": "focus_mode", "mentor": "avital", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "10.2": {"chapterNumber": 10, "worldId": "world_10_penguin_docker_harbor", "biomeZone": "מספנת ה-clone וה-task_struct", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}, "10.3": {"chapterNumber": 10, "worldId": "world_10_penguin_docker_harbor", "biomeZone": "מאזני ה-vruntime של מתזמן ה-CFS", "defaultLightingMode": "focus_mode", "mentor": "yossi", "popDir": "bottom", "simulationSurfaceBackground": "#ffffff"}, "10.4": {"chapterNumber": 10, "worldId": "world_10_penguin_docker_harbor", "biomeZone": "מפרץ אוניות המכולות ו-OverlayFS", "defaultLightingMode": "focus_mode", "mentor": "yair", "popDir": "right", "simulationSurfaceBackground": "#ffffff"}, "10.5": {"chapterNumber": 10, "worldId": "world_10_penguin_docker_harbor", "biomeZone": "מגדלור הקרנל של xv6", "defaultLightingMode": "focus_mode", "mentor": "dino", "popDir": "left", "simulationSurfaceBackground": "#ffffff"}}, "bossGameWorldLookup": {"F01_TrapGateDefender": {"chapterNumber": 1, "worldId": "world_01_silicon_citadel", "title": "בוס פרק 1: שומר שער ה-TRAP ומפענח 11 שלבי קריאת המערכת", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F02_SemaphoreSkywayController": {"chapterNumber": 2, "worldId": "world_02_multithread_skyway", "title": "בוס פרק 2: בקר נתיבי התהליכונים ומניעת התנגשויות בקטע הקריטי", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F03_WSClockObservatoryMaster": {"chapterNumber": 3, "worldId": "world_03_crystal_memory_palace", "title": "בוס פרק 3: נווט מצפה ה-WSClock ומגן ה-TLB", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F04_InodeTreeBotanist": {"chapterNumber": 4, "worldId": "world_04_inode_botanical_garden", "title": "בוס פרק 4: בלש עצי ה-Inode ומנתח העקביות fsck", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F05_DiskElevatorAndRaidCommander": {"chapterNumber": 5, "worldId": "world_05_magnetic_platter_canyon", "title": "בוס פרק 5: קפטן מעלית הזרוע (SCAN) ומשחזר ה-XOR ב-RAID 5", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F06_BankerDiamondVault": {"chapterNumber": 6, "worldId": "world_06_dijkstra_diamond_bank", "title": "בוס פרק 6: שומר כספת הבנקאי ושובר מעגלי ה-RAG", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F07_BalloonDriverSkyCaptain": {"chapterNumber": 7, "worldId": "world_07_cloud_hypervisor_islands", "title": "בוס פרק 7: קפטן כדורי ה-Balloon Driver ואדריכל ה-EPT", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F08_MesiCacheCoherenceDirector": {"chapterNumber": 8, "worldId": "world_08_quadcore_mesi_plaza", "title": "בוס פרק 8: מנצח קוהרנטיות ה-MESI ומפרק ה-False Sharing", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F09_CapabilitySanctumGuardian": {"chapterNumber": 9, "worldId": "world_09_cyber_protection_dome", "title": "בוס פרק 9: מגן כיפת הסייבר, מפרק ה-ACL ובולם ה-Buffer Overflow", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}, "F10_DockerHarborAndXv6Lighthouse": {"chapterNumber": 10, "worldId": "world_10_penguin_docker_harbor", "title": "בוס פרק 10: רב-חובל מכולות ה-Docker ומדליק מגדלור ה-xv6", "defaultLightingMode": "boss_mode", "simulationSurfaceBackground": "#ffffff"}}};

  const state = {
    catalog: DEFAULT_CATALOG,
    webpMap: {},
    containerEl: null,
    bgLayerEl: null,
    svgLayerEl: null,
    overlayTintEl: null,
    particleCanvasEl: null,
    activeChapter: 1,
    activeLightingMode: "path_mode", // "path_mode" | "focus_mode" | "boss_mode"
    scrollProgress: 0,
    rafId: null,
    particles: [],
    resizeHandler: null
  };

  function getWorldByChapter(chapterNum) {
    const ch = parseInt(chapterNum, 10) || 1;
    const found = state.catalog.worlds.find(function(w) { return w.chapterNumber === ch; });
    return found || state.catalog.worlds[0];
  }

  function initParticlesForWorld(world, width, height) {
    const spec = world.particleSpec || { count: 32, colors: ["#38bdf8", "#fbbf24"], speedRange: [0.4, 1.2] };
    const count = spec.count || 32;
    const colors = spec.colors || ["#38bdf8", "#fbbf24"];
    const minSpd = (spec.speedRange && spec.speedRange[0]) || 0.35;
    const maxSpd = (spec.speedRange && spec.speedRange[1]) || 1.25;
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * (width || 800),
        y: Math.random() * (height || 450),
        r: 2.2 + Math.random() * 4.2,
        vx: (Math.random() - 0.5) * (minSpd + Math.random() * (maxSpd - minSpd)),
        vy: -(minSpd + Math.random() * (maxSpd - minSpd)) * 0.65,
        color: colors[i % colors.length],
        alpha: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        shape: (world.chapterNumber === 4 || world.chapterNumber === 10) ? "cube" : ((world.chapterNumber === 6) ? "diamond" : "orb")
      });
    }
    state.particles = arr;
  }

  function startParticleLoop() {
    stopParticleLoop();
    if (!state.particleCanvasEl) return;
    const canvas = state.particleCanvasEl;
    const ctx = canvas.getContext("2d");

    function stepFrame() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const world = getWorldByChapter(state.activeChapter);
      const lMode = (world.lightingModes && world.lightingModes[state.activeLightingMode]) || { particleSpeedMultiplier: 1.0 };
      const mult = lMode.particleSpeedMultiplier || 1.0;

      for (let i = 0; i < state.particles.length; i++) {
        const p = state.particles[i];
        p.phase += 0.04 * mult;
        p.x += p.vx * mult + Math.sin(p.phase) * 0.3;
        p.y += p.vy * mult;

        if (p.y < -12) p.y = h + 10;
        if (p.y > h + 12) p.y = -10;
        if (p.x < -12) p.x = w + 10;
        if (p.x > w + 12) p.x = -10;

        ctx.save();
        ctx.globalAlpha = p.alpha * (0.75 + 0.25 * Math.sin(p.phase));
        ctx.fillStyle = p.color;

        if (p.shape === "cube") {
          ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        } else if (p.shape === "diamond") {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - p.r * 1.4);
          ctx.lineTo(p.x + p.r * 1.2, p.y);
          ctx.lineTo(p.x, p.y + p.r * 1.4);
          ctx.lineTo(p.x - p.r * 1.2, p.y);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      state.rafId = requestAnimationFrame(stepFrame);
    }

    state.rafId = requestAnimationFrame(stepFrame);
  }

  function stopParticleLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function applyCurrentWorldVisuals() {
    if (!state.containerEl) return;
    const world = getWorldByChapter(state.activeChapter);
    const lMode = (world.lightingModes && world.lightingModes[state.activeLightingMode]) || world.lightingModes.path_mode;
    const dataUri = state.webpMap[world.chapterNumber] || world.webpDataUri || "";

    if (state.bgLayerEl) {
      if (dataUri) {
        state.bgLayerEl.style.backgroundImage = "url('" + dataUri + "')";
      } else {
        state.bgLayerEl.style.backgroundImage = "linear-gradient(135deg, " + world.themeColors.skyTop + ", " + world.themeColors.skyBottom + ")";
      }
      state.bgLayerEl.style.filter = lMode.cssFilter;
    }

    if (state.overlayTintEl) {
      state.overlayTintEl.style.background = lMode.overlayGradient;
    }

    if (state.svgLayerEl) {
      state.svgLayerEl.innerHTML = world.svgOverlayMarkup || "";
    }

    if (state.particleCanvasEl) {
      initParticlesForWorld(world, state.particleCanvasEl.width, state.particleCanvasEl.height);
    }
  }

  /**
   * Mobile Thumb-Offset Touch Dragging helper (lifts dragged item 36px above finger)
   */
  function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
    if (!canvasEl) return;
    let activeItem = null;
    const THUMB_OFFSET_Y = -36;
    canvasEl.style.touchAction = "none";

    canvasEl.addEventListener("pointerdown", function(e) {
      const rect = canvasEl.getBoundingClientRect();
      const scaleX = canvasEl.width / (rect.width || 1);
      const scaleY = canvasEl.height / (rect.height || 1);
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;
      activeItem = getHitItem(x, y);
      if (activeItem) {
        if (canvasEl.setPointerCapture && e.pointerId !== undefined) {
          try { canvasEl.setPointerCapture(e.pointerId); } catch (err) {}
        }
        if (e.isTrusted && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) {
          try { navigator.vibrate(12); } catch (err) {}
        }
      }
    });

    canvasEl.addEventListener("pointermove", function(e) {
      if (!activeItem) return;
      const rect = canvasEl.getBoundingClientRect();
      const scaleX = canvasEl.width / (rect.width || 1);
      const scaleY = canvasEl.height / (rect.height || 1);
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
      onMoveItem(activeItem, x, y);
    });

    function finishDrag() {
      if (!activeItem) return;
      onDropItem(activeItem);
      activeItem = null;
    }

    canvasEl.addEventListener("pointerup", finishDrag);
    canvasEl.addEventListener("pointercancel", finishDrag);
  }

  const ChapterWorldBackgrounds = {
    version: "6.0.0",

    loadAssetsBundle: function(bundleObj) {
      if (!bundleObj || !bundleObj.worlds) return;
      state.catalog = bundleObj;
      bundleObj.worlds.forEach(function(w) {
        if (w.webpDataUri) {
          state.webpMap[w.chapterNumber] = w.webpDataUri;
        }
      });
      applyCurrentWorldVisuals();
    },

    mount: function(containerElement, initialChapter, initialLightingMode) {
      this.destroy();
      if (!containerElement) return;
      state.containerEl = containerElement;
      state.activeChapter = initialChapter || 1;
      state.activeLightingMode = initialLightingMode || "path_mode";

      containerElement.innerHTML = "";
      containerElement.style.position = containerElement.style.position || "relative";
      containerElement.style.overflow = "hidden";

      const bgEl = document.createElement("div");
      bgEl.className = "ou-world-bg-image-layer";
      bgEl.style.cssText = "position:absolute;inset:0;background-size:cover;background-position:center;transition:background-image 0.45s ease, filter 0.35s ease, transform 0.2s ease;z-index:1;";

      const svgEl = document.createElement("div");
      svgEl.className = "ou-world-svg-container";
      svgEl.style.cssText = "position:absolute;inset:0;pointer-events:none;z-index:2;";

      const canvasEl = document.createElement("canvas");
      canvasEl.className = "ou-world-particle-canvas";
      canvasEl.width = containerElement.clientWidth || 800;
      canvasEl.height = containerElement.clientHeight || 450;
      canvasEl.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;";

      const tintEl = document.createElement("div");
      tintEl.className = "ou-world-lighting-tint";
      tintEl.style.cssText = "position:absolute;inset:0;pointer-events:none;transition:background 0.35s ease;z-index:4;";

      containerElement.appendChild(bgEl);
      containerElement.appendChild(svgEl);
      containerElement.appendChild(canvasEl);
      containerElement.appendChild(tintEl);

      state.bgLayerEl = bgEl;
      state.svgLayerEl = svgEl;
      state.particleCanvasEl = canvasEl;
      state.overlayTintEl = tintEl;

      state.resizeHandler = function() {
        if (!state.particleCanvasEl || !state.containerEl) return;
        state.particleCanvasEl.width = state.containerEl.clientWidth || 800;
        state.particleCanvasEl.height = state.containerEl.clientHeight || 450;
      };
      window.addEventListener("resize", state.resizeHandler);

      applyCurrentWorldVisuals();
      startParticleLoop();
    },

    setChapterWorld: function(chapterNumber, lightingMode) {
      state.activeChapter = parseInt(chapterNumber, 10) || 1;
      if (lightingMode) {
        state.activeLightingMode = lightingMode;
      }
      applyCurrentWorldVisuals();
      return getWorldByChapter(state.activeChapter);
    },

    setSubchapterContext: function(subchapterId) {
      const lookup = state.catalog.subchapterWorldLookup && state.catalog.subchapterWorldLookup[subchapterId];
      if (lookup) {
        return this.setChapterWorld(lookup.chapterNumber, lookup.defaultLightingMode || "focus_mode");
      }
      const ch = parseInt(String(subchapterId).split(".")[0], 10) || 1;
      return this.setChapterWorld(ch, "focus_mode");
    },

    setBossContext: function(chapterNumber) {
      return this.setChapterWorld(chapterNumber, "boss_mode");
    },

    setLightingMode: function(modeId) {
      if (["path_mode", "focus_mode", "boss_mode"].indexOf(modeId) === -1) return;
      state.activeLightingMode = modeId;
      applyCurrentWorldVisuals();
    },

    updateParallaxByScroll: function(scrollTopPx) {
      state.scrollProgress = scrollTopPx || 0;
      const world = getWorldByChapter(state.activeChapter);
      const lMode = (world.lightingModes && world.lightingModes[state.activeLightingMode]) || { parallaxIntensity: 1.0 };
      const factor = lMode.parallaxIntensity || 1.0;
      const offsetBg = Math.max(-14, Math.min(14, (scrollTopPx * 0.04) * factor));
      const offsetSvg = Math.max(-22, Math.min(22, -(scrollTopPx * 0.07) * factor));

      if (state.bgLayerEl) {
        state.bgLayerEl.style.transform = "translate3d(0, " + offsetBg.toFixed(1) + "px, 0) scale(1)";
      }
      if (state.svgLayerEl) {
        state.svgLayerEl.style.transform = "translate3d(0, " + offsetSvg.toFixed(1) + "px, 0)";
      }
    },

    getWorldSpec: function(chapterNumber) {
      return getWorldByChapter(chapterNumber || state.activeChapter);
    },

    getAllWorlds: function() {
      return state.catalog.worlds;
    },

    getActiveState: function() {
      return {
        activeChapter: state.activeChapter,
        activeLightingMode: state.activeLightingMode,
        rafActive: state.rafId !== null,
        particleCount: state.particles.length
      };
    },

    attachMobileThumbDrag: attachMobileThumbDrag,

    destroy: function() {
      stopParticleLoop();
      if (state.resizeHandler) {
        window.removeEventListener("resize", state.resizeHandler);
        state.resizeHandler = null;
      }
      state.particles = [];
    }
  };

  global.OpenU.ChapterWorldBackgrounds = ChapterWorldBackgrounds;
})(typeof window !== "undefined" ? window : globalThis);
