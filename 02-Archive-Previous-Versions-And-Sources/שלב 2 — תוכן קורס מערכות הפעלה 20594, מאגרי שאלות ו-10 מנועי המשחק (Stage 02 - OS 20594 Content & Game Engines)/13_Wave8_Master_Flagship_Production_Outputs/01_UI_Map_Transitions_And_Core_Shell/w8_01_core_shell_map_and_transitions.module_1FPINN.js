/**
 * w8_01_core_shell_map_and_transitions.module.js (v8.5.0 Ultra Flagship)
 * ======================================================================
 * OpenU Quest v8 — Agent 01:
 * Core Shell Header, Summit Altitude & Daily Goal HUD, Quick Topic Search (Ctrl+K),
 * Exam Marathon Filter Strip, 2.5D Isometric Perspective Mode, 10-World Living CS Diorama Canvas,
 * Architectural Chapter Gateways, Bottom-to-Top Climbing Tower (1.1 bottom -> 10.F summit),
 * Dynamic Cubic-Bezier Energy Spine SVG, 91 Custom Animated SVG 8px 3D Tactile Buttons,
 * Click Particle Bursts, Built-in Gesture-Safe Web Audio Micro-SFX, Smart Node Peek Popover,
 * Real Syllabi for all 7 OpenU Courses, Cinematic Portal Transitions, Mini-Altitude Elevator & EventBus.
 *
 * Namespace: window.OpenU.Wave8.CoreShellAndMap
 * Security: OWASP-clean (0 eval, 0 new Function, 0 external CDN dependencies)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.OpenU = window.OpenU || {};
    window.OpenU.Wave8 = window.OpenU.Wave8 || {};
    window.OpenU.Wave8.CoreShellAndMap = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const VERSION = '8.5.0';
  const AGENT_ID = 'agent_01';
  const MAP_DATA = {"courses":[{"courseId":"20594","titleHe":"20594 — מערכות הפעלה (האו״פ)","chaptersCount":10,"nodesCount":91},{"courseId":"20109","titleHe":"20109 — אלגברה לינארית 1","chaptersCount":6,"nodesCount":36},{"courseId":"20474","titleHe":"20474 — חשבון אינפיניטסימלי 1","chaptersCount":6,"nodesCount":36},{"courseId":"20551","titleHe":"20551 — מבוא לבינה מלאכותית","chaptersCount":8,"nodesCount":48},{"courseId":"20940","titleHe":"20940 — אבטחת המרחב המקוון","chaptersCount":8,"nodesCount":48},{"courseId":"20905","titleHe":"20905 — שפות תכנות","chaptersCount":6,"nodesCount":36},{"courseId":"20906","titleHe":"20906 — תכנות מונחה עצמים","chaptersCount":8,"nodesCount":48}],"chapters":[{"chapter":1,"code":"CH01","titleHe":"פרק 1: מבוא, חומרת המחשב וקריאות מערכת","worldNameHe":"לוח האם ושער ה-TRAP","themeKey":"motherboard_pcb","canvasSceneType":"motherboard_pcb_trap","palette":{"bgDay":"linear-gradient(180deg, #e0f2fe 0%, #f0fdf4 100%)","bgNight":"linear-gradient(180deg, #0b132b 0%, #162447 100%)","btnTop":"#61E002","btnBottom":"#58CC02","btnLip":"#3F9E00","accent":"#0284c7","trace":"#10b981","pulse":"#f59e0b"},"csElements":["PCB Copper Traces","IRQ Pulses","CPU PC/SP/PSW","TRAP Gate","DMA Controller"],"nodeCount":10,"nodesBottomToTop":["1.1","1.2","1.3","1.M","1.4","1.5","1.6","1.7","1.E","1.F"],"transitionClipId":"vid_transition_ch01","backdropId":"bg_world_ch01","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#0284c7","pulseColor":"#f59e0b"}},{"chapter":2,"code":"CH02","titleHe":"פרק 2: תהליכים, תהליכונים, סנכרון ותזמון מעבד","worldNameHe":"צינורות התהליכונים ורמזורי הסנכרון","themeKey":"threads_scheduler","canvasSceneType":"parallel_threads_mutex","palette":{"bgDay":"linear-gradient(180deg, #eff6ff 0%, #f3e8ff 100%)","bgNight":"linear-gradient(180deg, #111827 0%, #1e1b4b 100%)","btnTop":"#2BD5FF","btnBottom":"#1CB0F6","btnLip":"#1284BA","accent":"#4f46e5","trace":"#38bdf8","pulse":"#a855f7"},"csElements":["PCB Ready Queues","Parallel Threads","Mutex & Semaphore","Round-Robin Gantt"],"nodeCount":8,"nodesBottomToTop":["2.1","2.2","2.M","2.3","2.4","2.5","2.E","2.F"],"transitionClipId":"vid_transition_ch02","backdropId":"bg_world_ch02","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#4f46e5","pulseColor":"#a855f7"}},{"chapter":3,"code":"CH03","titleHe":"פרק 3: ניהול זיכרון, דפדוף, MMU ו-TLB","worldNameHe":"שבב ה-MMU וגלגל ה-WSClock","themeKey":"mmu_wsclock","canvasSceneType":"mmu_tlb_page_grid","palette":{"bgDay":"linear-gradient(180deg, #ecfeff 0%, #fef9c3 100%)","bgNight":"linear-gradient(180deg, #082f49 0%, #1e293b 100%)","btnTop":"#DCA0FF","btnBottom":"#CE82FF","btnLip":"#9B51CC","accent":"#0891b2","trace":"#06b6d4","pulse":"#eab308"},"csElements":["MMU Bit-Splitter","Associative TLB","2-Level Page Table","Rotating WSClock"],"nodeCount":9,"nodesBottomToTop":["3.1","3.2","3.3","3.M","3.4","3.5","3.6","3.E","3.F"],"transitionClipId":"vid_transition_ch03","backdropId":"bg_world_ch03","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#0891b2","pulseColor":"#eab308"}},{"chapter":4,"code":"CH04","titleHe":"פרק 4: מערכות קבצים, ספריות ומצביעי Inode","worldNameHe":"עץ הספריות ומבנה ה-Inode","themeKey":"inode_filesystem","canvasSceneType":"inode_directory_tree","palette":{"bgDay":"linear-gradient(180deg, #dcfce7 0%, #ecfeff 100%)","bgNight":"linear-gradient(180deg, #052e16 0%, #0f172a 100%)","btnTop":"#34D399","btnBottom":"#10B981","btnLip":"#047857","accent":"#15803d","trace":"#22c55e","pulse":"#0ea5e9"},"csElements":["Directory Tree","Direct & Indirect Inodes","FDT/SFT Pipes","Journaling Log"],"nodeCount":8,"nodesBottomToTop":["4.1","4.2","4.M","4.3","4.4","4.5","4.E","4.F"],"transitionClipId":"vid_transition_ch04","backdropId":"bg_world_ch04","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#15803d","pulseColor":"#0ea5e9"}},{"chapter":5,"code":"CH05","titleHe":"פרק 5: קלט/פלט, זרוע הדיסק, DMA ומערכי RAID","worldNameHe":"פלטות הדיסק ומערך ה-RAID","themeKey":"disk_raid_dma","canvasSceneType":"disk_platter_raid","palette":{"bgDay":"linear-gradient(180deg, #fef3c7 0%, #ffedd5 100%)","bgNight":"linear-gradient(180deg, #271705 0%, #1e293b 100%)","btnTop":"#FFE033","btnBottom":"#FFC800","btnLip":"#C99600","accent":"#d97706","trace":"#f59e0b","pulse":"#ef4444"},"csElements":["Spinning Disk Platters","LOOK/SCAN Arm","DMA Bus Stealing","RAID 5 XOR"],"nodeCount":8,"nodesBottomToTop":["5.1","5.2","5.M","5.3","5.4","5.5","5.E","5.F"],"transitionClipId":"vid_transition_ch05","backdropId":"bg_world_ch05","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#d97706","pulseColor":"#ef4444"}},{"chapter":6,"code":"CH06","titleHe":"פרק 6: קיפאון (Deadlock), גרף RAG ואלגוריתם הבנקאי","worldNameHe":"גרף הקצאת המשאבים וכספת הבנקאי","themeKey":"deadlock_banker","canvasSceneType":"rag_bipartite_graph","palette":{"bgDay":"linear-gradient(180deg, #ffe4e6 0%, #fef3c7 100%)","bgNight":"linear-gradient(180deg, #31101d 0%, #111827 100%)","btnTop":"#FF6B6B","btnBottom":"#FF4B4B","btnLip":"#C92A2A","accent":"#e11d48","trace":"#f43f5e","pulse":"#f59e0b"},"csElements":["Resource Allocation Graph","Cycle Detection","Banker Safety Vault","Coffman 4 Locks"],"nodeCount":10,"nodesBottomToTop":["6.1","6.2","6.3","6.M","6.4","6.5","6.6","6.7","6.E","6.F"],"transitionClipId":"vid_transition_ch06","backdropId":"bg_world_ch06","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#e11d48","pulseColor":"#f59e0b"}},{"chapter":7,"code":"CH07","titleHe":"פרק 7: וירטואליזציה, היפרווייזור, EPT וענן","worldNameHe":"שכבת ה-Hypervisor ומכונות וירטואליות","themeKey":"hypervisor_cloud","canvasSceneType":"hypervisor_vm_cubes","palette":{"bgDay":"linear-gradient(180deg, #e0e7ff 0%, #e0f2fe 100%)","bgNight":"linear-gradient(180deg, #172554 0%, #0f172a 100%)","btnTop":"#60A5FA","btnBottom":"#3B82F6","btnLip":"#1D4ED8","accent":"#2563eb","trace":"#38bdf8","pulse":"#818cf8"},"csElements":["Type-1 Hypervisor","VMX Root/Non-Root","2D EPT Paging","Live Migration"],"nodeCount":13,"nodesBottomToTop":["7.1","7.2","7.3","7.4","7.5","7.M","7.6","7.7","7.8","7.9","7.10","7.E","7.F"],"transitionClipId":"vid_transition_ch07","backdropId":"bg_world_ch07","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#2563eb","pulseColor":"#818cf8"}},{"chapter":8,"code":"CH08","titleHe":"פרק 8: מערכות מרובות מעבדים, SMP, NUMA ו-MESI","worldNameHe":"רשת 4 הליבות ואפיק ה-MESI","themeKey":"multicore_mesi","canvasSceneType":"quad_core_mesi_bus","palette":{"bgDay":"linear-gradient(180deg, #d1fae5 0%, #e0f2fe 100%)","bgNight":"linear-gradient(180deg, #064e3b 0%, #0f172a 100%)","btnTop":"#2DD4BF","btnBottom":"#14B8A6","btnLip":"#0F766E","accent":"#0d9488","trace":"#14b8a6","pulse":"#38bdf8"},"csElements":["4-Core SMP/NUMA","MESI Cache Bus","MCS Lock Queue","Gang Scheduling"],"nodeCount":8,"nodesBottomToTop":["8.1.1","8.1.2","8.M","8.1.3","8.1.4","8.1.5","8.E","8.F"],"transitionClipId":"vid_transition_ch08","backdropId":"bg_world_ch08","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#0d9488","pulseColor":"#38bdf8"}},{"chapter":9,"code":"CH09","titleHe":"פרק 9: מנגנוני הגנה, טבעות הרשאה, ACL ו-Capabilities","worldNameHe":"טבעות ההגנה ושערי היכולות","themeKey":"protection_rings","canvasSceneType":"protection_rings_keys","palette":{"bgDay":"linear-gradient(180deg, #fae8ff 0%, #ffe4e6 100%)","bgNight":"linear-gradient(180deg, #3b0764 0%, #1e1b4b 100%)","btnTop":"#F472B6","btnBottom":"#EC4899","btnLip":"#BE185D","accent":"#db2777","trace":"#e879f9","pulse":"#f43f5e"},"csElements":["Rings 0..3 Shield","Access Matrix ACL","HMAC Capabilities","SETUID Gate"],"nodeCount":7,"nodesBottomToTop":["9.2","9.2.1","9.M","9.2.2","9.2.3","9.E","9.F"],"transitionClipId":"vid_transition_ch09","backdropId":"bg_world_ch09","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#db2777","pulseColor":"#f43f5e"}},{"chapter":10,"code":"CH10","titleHe":"פרק 10: לינוקס, קרנל xv6 ומכולות Docker","worldNameHe":"פסגת הקרנל — Linux, xv6 ו-Docker","themeKey":"linux_xv6_docker","canvasSceneType":"docker_xv6_summit","palette":{"bgDay":"linear-gradient(180deg, #fef9c3 0%, #dcfce7 100%)","bgNight":"linear-gradient(180deg, #1e293b 0%, #090d16 100%)","btnTop":"#FBBF24","btnBottom":"#F59E0B","btnLip":"#B45309","accent":"#d97706","trace":"#eab308","pulse":"#22c55e"},"csElements":["CFS Red-Black Tree","xv6 Golden Kernel","Docker Containers","OverlayFS Layers"],"nodeCount":10,"nodesBottomToTop":["10.1","10.2","10.3","10.M","10.4","10.5","10.6","10.7","10.E","10.F"],"transitionClipId":"vid_transition_ch10","backdropId":"bg_world_ch10","chapterTransition":{"durationMs":850,"easing":"cubic-bezier(0.22, 1, 0.36, 1)","effect":"isometric_portal_zoom_and_bus_sweep","accentColor":"#d97706","pulseColor":"#22c55e"}}],"nodes":[{"nodeId":"1.1","chapter":1,"nodeType":"subchapter","orderInChapter":1,"globalOrder":1,"titleHe":"ריבוב בזמן מול ריבוב במרחב (Time vs Space Multiplexing)","titleHtml":"ריבוב בזמן מול ריבוב במרחב (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Time</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">vs</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Space</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Multiplexing)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"12\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"43\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"18.5\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">APPS</text>\n          <text x=\"32\" y=\"35\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">OS KERNEL</text>\n          <text x=\"32\" y=\"51.5\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">HARDWARE</text>\n        </svg>"},{"nodeId":"1.2","chapter":1,"nodeType":"subchapter","orderInChapter":2,"globalOrder":2,"titleHe":"ניצולת מעבד: אצווה סדרתית מול ריבוי תוכניות (Multiprogramming = 1 - p^n)","titleHtml":"ניצולת מעבד: אצווה סדרתית מול ריבוי תוכניות (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Multiprogramming</span> = 1 - <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">p^n)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <path d=\"M10 50 H54 M10 50 V12\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <path d=\"M12 48 Q22 20 52 16\" fill=\"none\" stroke=\"#FDE047\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"34\" cy=\"23\" r=\"4.5\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"><animate attributeName=\"r\" values=\"3.5;5.5;3.5\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"36\" y=\"44\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"900\" fill=\"rgb(255,255,255)\" direction=\"ltr\">1-p^n</text>\n        </svg>"},{"nodeId":"1.3","chapter":1,"nodeType":"subchapter","orderInChapter":3,"globalOrder":3,"titleHe":"מחזור הפסיקה ושמירת PC/PSW על המחסנית (Interrupt Cycle)","titleHtml":"מחזור הפסיקה ושמירת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">PC/PSW</span> על המחסנית (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Interrupt</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Cycle)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"16\" y=\"16\" width=\"32\" height=\"32\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M24 8 V16 M40 8 V16 M24 48 V56 M40 48 V56 M8 24 H16 M8 40 H16 M48 24 H56 M48 40 H56\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"30\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">PSW</text>\n          <text x=\"32\" y=\"41\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#DC2626\" direction=\"ltr\">IRQ</text>\n        </svg>"},{"nodeId":"1.M","chapter":1,"nodeType":"memory","orderInChapter":4,"globalOrder":4,"titleHe":"1.M תיבת חיזוק וזיכרון אמצע פרק 1","titleHtml":"1.M תיבת חיזוק וזיכרון אמצע פרק 1","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M1</text>\n        </svg>"},{"nodeId":"1.4","chapter":1,"nodeType":"subchapter","orderInChapter":5,"globalOrder":5,"titleHe":"1.4 גן החיות של מערכות ההפעלה","titleHtml":"1.4 גן החיות של מערכות ההפעלה","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"24\" width=\"40\" height=\"28\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M22 24 V17 A10 10 0 0 1 42 17 V24\" fill=\"none\" stroke=\"#FDE047\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">1.4</text>\n        </svg>"},{"nodeId":"1.5","chapter":1,"nodeType":"subchapter","orderInChapter":6,"globalOrder":6,"titleHe":"1.5 מושגי יסוד","titleHtml":"1.5 מושגי יסוד","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">1.5</text>\n        </svg>"},{"nodeId":"1.6","chapter":1,"nodeType":"subchapter","orderInChapter":7,"globalOrder":7,"titleHe":"11 השלבים של קריאת מערכת read(fd, buffer, nbytes)","titleHtml":"11 השלבים של קריאת מערכת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">read(fd</span>, <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">buffer</span>, <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">nbytes)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"8\" y1=\"32\" x2=\"56\" y2=\"32\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-dasharray=\"5,3\"/>\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"16\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"14\" y=\"38\" width=\"36\" height=\"16\" rx=\"4\" fill=\"#FDA4AF\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M32 24 V40\" stroke=\"#0F172A\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"21\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">TRAP</text>\n          <text x=\"32\" y=\"49\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">RING 0</text>\n        </svg>"},{"nodeId":"1.7","chapter":1,"nodeType":"subchapter","orderInChapter":8,"globalOrder":8,"titleHe":"קריסת דרייבר: קרנל מונוליטי מול מיקרו-קרנל (Monolithic vs Microkernel)","titleHtml":"קריסת דרייבר: קרנל מונוליטי מול מיקרו-קרנל (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Monolithic</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">vs</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Microkernel)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <circle cx=\"32\" cy=\"34\" r=\"14\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"16\" cy=\"18\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"48\" cy=\"18\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <line x1=\"22\" y1=\"24\" x2=\"27\" y2=\"29\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <line x1=\"42\" y1=\"24\" x2=\"37\" y2=\"29\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">uK</text>\n        </svg>"},{"nodeId":"1.E","chapter":1,"nodeType":"exam","orderInChapter":9,"globalOrder":9,"titleHe":"1.E אימון שאלות מבחן מסכם לפרק 1","titleHtml":"1.E אימון שאלות מבחן מסכם לפרק 1","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E1</text>\n        </svg>"},{"nodeId":"1.F","chapter":1,"nodeType":"boss","orderInChapter":10,"globalOrder":10,"titleHe":"1.F משחק סיום הפרק וקרב הבוס של פרק 1","titleHtml":"1.F משחק סיום הפרק וקרב הבוס של פרק 1","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F1</text>\n        </svg>"},{"nodeId":"2.1","chapter":2,"nodeType":"subchapter","orderInChapter":1,"globalOrder":11,"titleHe":"אוטומט 5 מצבי התהליך ו-Context Switch של ה-PCB","titleHtml":"אוטומט 5 מצבי התהליך ו-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Context</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Switch</span> של ה-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">PCB</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <circle cx=\"32\" cy=\"16\" r=\"10\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"16\" cy=\"46\" r=\"10\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"48\" cy=\"46\" r=\"10\" fill=\"#FDA4AF\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M24 23 L19 36 M40 23 L45 36 M26 46 H38\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.5\"/>\n          <text x=\"32\" y=\"19\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">RUN</text>\n          <text x=\"16\" y=\"49\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">RDY</text>\n          <text x=\"48\" y=\"49\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">BLK</text>\n        </svg>"},{"nodeId":"2.2","chapter":2,"nodeType":"subchapter","orderInChapter":2,"globalOrder":12,"titleHe":"תהליכונים ברמת המשתמש (ULT) מול רמת הקרנל (KLT)","titleHtml":"תהליכונים ברמת המשתמש (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">ULT)</span> מול רמת הקרנל (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">KLT)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"8\" y=\"10\" width=\"48\" height=\"44\" rx=\"8\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M18 18 Q24 26 18 34 Q12 42 18 48\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n          <path d=\"M32 18 Q38 26 32 34 Q26 42 32 48\" fill=\"none\" stroke=\"#16A34A\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n          <path d=\"M46 18 Q52 26 46 34 Q40 42 46 48\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n        </svg>"},{"nodeId":"2.M","chapter":2,"nodeType":"memory","orderInChapter":3,"globalOrder":13,"titleHe":"2.M תיבת חיזוק וזיכרון אמצע פרק 2","titleHtml":"2.M תיבת חיזוק וזיכרון אמצע פרק 2","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M2</text>\n        </svg>"},{"nodeId":"2.3","chapter":2,"nodeType":"subchapter","orderInChapter":4,"globalOrder":14,"titleHe":"מניעה הדדית: פתרון פטרסון והוראת החומרה TSL","titleHtml":"מניעה הדדית: פתרון פטרסון והוראת החומרה <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">TSL</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">2.3</text>\n        </svg>"},{"nodeId":"2.4","chapter":2,"nodeType":"subchapter","orderInChapter":5,"globalOrder":15,"titleHe":"בעיית היצרן-צרכן עם 3 סמפורים (Producer-Consumer Bounded Buffer)","titleHtml":"בעיית היצרן-צרכן עם 3 סמפורים (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Producer-Consumer</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Bounded</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Buffer)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">2.4</text>\n        </svg>"},{"nodeId":"2.5","chapter":2,"nodeType":"subchapter","orderInChapter":6,"globalOrder":16,"titleHe":"השוואת תרשימי גאנט: FCFS, SRTF ו-Round Robin","titleHtml":"השוואת תרשימי גאנט: <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">FCFS</span>, <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">SRTF</span> ו-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Round</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Robin</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"8\" y=\"14\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"26\" y=\"28\" width=\"20\" height=\"10\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"40\" y=\"42\" width=\"16\" height=\"10\" rx=\"3\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <line x1=\"30\" y1=\"10\" x2=\"30\" y2=\"54\" stroke=\"#EF4444\" stroke-width=\"2.5\"><animate attributeName=\"x1\" values=\"12;52;12\" dur=\"2.6s\" repeatCount=\"indefinite\"/><animate attributeName=\"x2\" values=\"12;52;12\" dur=\"2.6s\" repeatCount=\"indefinite\"/></line>\n        </svg>"},{"nodeId":"2.E","chapter":2,"nodeType":"exam","orderInChapter":7,"globalOrder":17,"titleHe":"2.E אימון שאלות מבחן מסכם לפרק 2","titleHtml":"2.E אימון שאלות מבחן מסכם לפרק 2","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E2</text>\n        </svg>"},{"nodeId":"2.F","chapter":2,"nodeType":"boss","orderInChapter":8,"globalOrder":18,"titleHe":"2.F משחק סיום הפרק וקרב הבוס של פרק 2","titleHtml":"2.F משחק סיום הפרק וקרב הבוס של פרק 2","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F2</text>\n        </svg>"},{"nodeId":"3.1","chapter":3,"nodeType":"subchapter","orderInChapter":1,"globalOrder":19,"titleHe":"הקצאת זיכרון רציפה: First Fit מול Best Fit ושברור חיצוני","titleHtml":"הקצאת זיכרון רציפה: <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">First</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Fit</span> מול <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Best</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Fit</span> ושברור חיצוני","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"34\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">3.1</text>\n        </svg>"},{"nodeId":"3.2","chapter":3,"nodeType":"subchapter","orderInChapter":2,"globalOrder":20,"titleHe":"תרגום כתובת ב-MMU ומנגנון Copy-On-Write (COW) ב-fork()","titleHtml":"תרגום כתובת ב-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">MMU</span> ומנגנון <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Copy-On-Write</span> (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">COW)</span> ב-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">fork()</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">3.2</text>\n        </svg>"},{"nodeId":"3.3","chapter":3,"nodeType":"subchapter","orderInChapter":3,"globalOrder":21,"titleHe":"טבלת דפים דו-רמתית (Multi-Level PT) ומטמון ה-TLB","titleHtml":"טבלת דפים דו-רמתית (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Multi-Level</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">PT)</span> ומטמון ה-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">TLB</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"8\" y=\"12\" width=\"22\" height=\"40\" rx=\"4\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"36\" y=\"12\" width=\"20\" height=\"40\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M30 24 H36 M30 36 H36\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <text x=\"19\" y=\"35\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">TLB</text>\n          <text x=\"46\" y=\"35\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">PT</text>\n        </svg>"},{"nodeId":"3.M","chapter":3,"nodeType":"memory","orderInChapter":4,"globalOrder":22,"titleHe":"3.M תיבת חיזוק וזיכרון אמצע פרק 3","titleHtml":"3.M תיבת חיזוק וזיכרון אמצע פרק 3","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M3</text>\n        </svg>"},{"nodeId":"3.4","chapter":3,"nodeType":"subchapter","orderInChapter":5,"globalOrder":23,"titleHe":"החלפת דפים: אלגוריתם ה-Aging וגלגל ה-WSClock","titleHtml":"החלפת דפים: אלגוריתם ה-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Aging</span> וגלגל ה-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">WSClock</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"4\" fill=\"#16A34A\"/>\n          <circle cx=\"48\" cy=\"40\" r=\"4\" fill=\"#D97706\"/>\n          <circle cx=\"16\" cy=\"40\" r=\"4\" fill=\"#DC2626\"/>\n          <line x1=\"32\" y1=\"32\" x2=\"32\" y2=\"17\" stroke=\"#DC2626\" stroke-width=\"3\" stroke-linecap=\"round\">\n            <animateTransform attributeName=\"transform\" type=\"rotate\" from=\"0 32 32\" to=\"360 32 32\" dur=\"4s\" repeatCount=\"indefinite\"/>\n          </line>\n          <circle cx=\"32\" cy=\"32\" r=\"3.5\" fill=\"#0F172A\"/>\n        </svg>"},{"nodeId":"3.5","chapter":3,"nodeType":"subchapter","orderInChapter":6,"globalOrder":24,"titleHe":"3.5 סוגיות עיצוב במערכות דפדוף","titleHtml":"3.5 סוגיות עיצוב במערכות דפדוף","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">3.5</text>\n        </svg>"},{"nodeId":"3.6","chapter":3,"nodeType":"subchapter","orderInChapter":7,"globalOrder":25,"titleHe":"3.6 סגמנטציה (Segmentation)","titleHtml":"3.6 סגמנטציה (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Segmentation)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"34\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">3.6</text>\n        </svg>"},{"nodeId":"3.E","chapter":3,"nodeType":"exam","orderInChapter":8,"globalOrder":26,"titleHe":"3.E אימון שאלות מבחן מסכם לפרק 3","titleHtml":"3.E אימון שאלות מבחן מסכם לפרק 3","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E3</text>\n        </svg>"},{"nodeId":"3.F","chapter":3,"nodeType":"boss","orderInChapter":9,"globalOrder":27,"titleHe":"3.F משחק סיום הפרק וקרב הבוס של פרק 3","titleHtml":"3.F משחק סיום הפרק וקרב הבוס של פרק 3","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F3</text>\n        </svg>"},{"nodeId":"4.1","chapter":4,"nodeType":"subchapter","orderInChapter":1,"globalOrder":28,"titleHe":"4.1 קבצים וספריות (Files and Directories)","titleHtml":"4.1 קבצים וספריות (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Files</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">and</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Directories)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">4.1</text>\n        </svg>"},{"nodeId":"4.2","chapter":4,"nodeType":"subchapter","orderInChapter":2,"globalOrder":29,"titleHe":"עץ מצביעי ה-Inode ב-UNIX/Ext (Direct, Single/Double/Triple Indirect)","titleHtml":"עץ מצביעי ה-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Inode</span> ב-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">UNIX/Ext</span> (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Direct</span>, <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Single/Double/Triple</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Indirect)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"14\" width=\"16\" height=\"36\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"38\" y=\"10\" width=\"16\" height=\"12\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"38\" y=\"26\" width=\"16\" height=\"12\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"38\" y=\"42\" width=\"16\" height=\"12\" rx=\"3\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M26 20 L38 16 M26 32 L38 32 M26 44 L38 48\" stroke=\"#0F172A\" stroke-width=\"2.2\"/>\n        </svg>"},{"nodeId":"4.M","chapter":4,"nodeType":"memory","orderInChapter":3,"globalOrder":30,"titleHe":"4.M תיבת חיזוק וזיכרון אמצע פרק 4","titleHtml":"4.M תיבת חיזוק וזיכרון אמצע פרק 4","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M4</text>\n        </svg>"},{"nodeId":"4.3","chapter":4,"nodeType":"subchapter","orderInChapter":4,"globalOrder":31,"titleHe":"פענוח מסלול /usr/ast/mbox והשוואת Hard Link מול Symbolic Link","titleHtml":"פענוח מסלול /usr/ast/mbox והשוואת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Hard</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Link</span> מול <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Symbolic</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Link</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"34\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">4.3</text>\n        </svg>"},{"nodeId":"4.4","chapter":4,"nodeType":"subchapter","orderInChapter":5,"globalOrder":32,"titleHe":"3 טבלאות הקבצים בקרנל: open() העצמאי מול שיתוף ההיסט ב-fork() ו-dup()","titleHtml":"3 טבלאות הקבצים בקרנל: <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">open()</span> העצמאי מול שיתוף ההיסט ב-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">fork()</span> ו-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">dup()</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">4.4</text>\n        </svg>"},{"nodeId":"4.5","chapter":4,"nodeType":"subchapter","orderInChapter":6,"globalOrder":33,"titleHe":"בדיקת עקביות בלוקים ב-fsck ומערכת קבצים מתעדת (Journaling)","titleHtml":"בדיקת עקביות בלוקים ב-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">fsck</span> ומערכת קבצים מתעדת (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Journaling)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">4.5</text>\n        </svg>"},{"nodeId":"4.E","chapter":4,"nodeType":"exam","orderInChapter":7,"globalOrder":34,"titleHe":"4.E אימון שאלות מבחן מסכם לפרק 4","titleHtml":"4.E אימון שאלות מבחן מסכם לפרק 4","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E4</text>\n        </svg>"},{"nodeId":"4.F","chapter":4,"nodeType":"boss","orderInChapter":8,"globalOrder":35,"titleHe":"4.F משחק סיום הפרק וקרב הבוס של פרק 4","titleHtml":"4.F משחק סיום הפרק וקרב הבוס של פרק 4","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F4</text>\n        </svg>"},{"nodeId":"5.1","chapter":5,"nodeType":"subchapter","orderInChapter":1,"globalOrder":36,"titleHe":"העברת DMA מול קלט/פלט מונחה פסיקות (DMA vs Interrupt-Driven I/O)","titleHtml":"העברת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">DMA</span> מול קלט/פלט מונחה פסיקות (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">DMA</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">vs</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Interrupt-Driven</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">I/O)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">5.1</text>\n        </svg>"},{"nodeId":"5.2","chapter":5,"nodeType":"subchapter","orderInChapter":2,"globalOrder":37,"titleHe":"5.2 עקרונות תוכנת קלט/פלט","titleHtml":"5.2 עקרונות תוכנת קלט/פלט","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"34\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">5.2</text>\n        </svg>"},{"nodeId":"5.M","chapter":5,"nodeType":"memory","orderInChapter":3,"globalOrder":38,"titleHe":"5.M תיבת חיזוק וזיכרון אמצע פרק 5","titleHtml":"5.M תיבת חיזוק וזיכרון אמצע פרק 5","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M5</text>\n        </svg>"},{"nodeId":"5.3","chapter":5,"nodeType":"subchapter","orderInChapter":4,"globalOrder":39,"titleHe":"5.3 מודל השכבות של תוכנת קלט/פלט","titleHtml":"5.3 מודל השכבות של תוכנת קלט/פלט","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">5.3</text>\n        </svg>"},{"nodeId":"5.4","chapter":5,"nodeType":"subchapter","orderInChapter":5,"globalOrder":40,"titleHe":"תזמון זרוע הדיסק (FCFS, SSF, Elevator) ו-RAID 5 XOR","titleHtml":"תזמון זרוע הדיסק (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">FCFS</span>, <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">SSF</span>, <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Elevator)</span> ו-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">RAID</span> 5 <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">XOR</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"13\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"5\" fill=\"#0F172A\"/>\n          <line x1=\"52\" y1=\"50\" x2=\"36\" y2=\"28\" stroke=\"#DC2626\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n        </svg>"},{"nodeId":"5.5","chapter":5,"nodeType":"subchapter","orderInChapter":6,"globalOrder":41,"titleHe":"5.5 שעונים וקוצבי זמן (Clocks & Timers)","titleHtml":"5.5 שעונים וקוצבי זמן (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Clocks</span> & <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Timers)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"24\" width=\"40\" height=\"28\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M22 24 V17 A10 10 0 0 1 42 17 V24\" fill=\"none\" stroke=\"#FDE047\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">5.5</text>\n        </svg>"},{"nodeId":"5.E","chapter":5,"nodeType":"exam","orderInChapter":7,"globalOrder":42,"titleHe":"5.E אימון שאלות מבחן מסכם לפרק 5","titleHtml":"5.E אימון שאלות מבחן מסכם לפרק 5","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E5</text>\n        </svg>"},{"nodeId":"5.F","chapter":5,"nodeType":"boss","orderInChapter":8,"globalOrder":43,"titleHe":"5.F משחק סיום הפרק וקרב הבוס של פרק 5","titleHtml":"5.F משחק סיום הפרק וקרב הבוס של פרק 5","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F5</text>\n        </svg>"},{"nodeId":"6.1","chapter":6,"nodeType":"subchapter","orderInChapter":1,"globalOrder":44,"titleHe":"6.1 משאבים (Resources)","titleHtml":"6.1 משאבים (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Resources)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">6.1</text>\n        </svg>"},{"nodeId":"6.2","chapter":6,"nodeType":"subchapter","orderInChapter":2,"globalOrder":45,"titleHe":"גרף הקצאת משאבים (RAG): עותק יחיד מול מספר עותקים","titleHtml":"גרף הקצאת משאבים (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">RAG):</span> עותק יחיד מול מספר עותקים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">6.2</text>\n        </svg>"},{"nodeId":"6.3","chapter":6,"nodeType":"subchapter","orderInChapter":3,"globalOrder":46,"titleHe":"6.3 אסטרטגיות התמודדות ואלגוריתם בת היענה","titleHtml":"6.3 אסטרטגיות התמודדות ואלגוריתם בת היענה","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">6.3</text>\n        </svg>"},{"nodeId":"6.M","chapter":6,"nodeType":"memory","orderInChapter":4,"globalOrder":47,"titleHe":"6.M תיבת חיזוק וזיכרון אמצע פרק 6","titleHtml":"6.M תיבת חיזוק וזיכרון אמצע פרק 6","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M6</text>\n        </svg>"},{"nodeId":"6.4","chapter":6,"nodeType":"subchapter","orderInChapter":5,"globalOrder":48,"titleHe":"6.4 גילוי והתאוששות (Detection and Recovery)","titleHtml":"6.4 גילוי והתאוששות (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Detection</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">and</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Recovery)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">6.4</text>\n        </svg>"},{"nodeId":"6.5","chapter":6,"nodeType":"subchapter","orderInChapter":6,"globalOrder":49,"titleHe":"אלגוריתם הבנקאי (Banker's Algorithm) ומציאת רצף בטוח","titleHtml":"אלגוריתם הבנקאי (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Banker</span>'s <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Algorithm)</span> ומציאת רצף בטוח","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"14\" width=\"44\" height=\"36\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"10\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M32 22 V42 M22 32 H42\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"12\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"rgb(255,255,255)\" direction=\"ltr\">SAFE</text>\n        </svg>"},{"nodeId":"6.6","chapter":6,"nodeType":"subchapter","orderInChapter":7,"globalOrder":50,"titleHe":"6.6 מניעת קיפאון (Prevention)","titleHtml":"6.6 מניעת קיפאון (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Prevention)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">6.6</text>\n        </svg>"},{"nodeId":"6.7","chapter":6,"nodeType":"subchapter","orderInChapter":8,"globalOrder":51,"titleHe":"6.7 נושאים נוספים","titleHtml":"6.7 נושאים נוספים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">6.7</text>\n        </svg>"},{"nodeId":"6.E","chapter":6,"nodeType":"exam","orderInChapter":9,"globalOrder":52,"titleHe":"6.E אימון שאלות מבחן מסכם לפרק 6","titleHtml":"6.E אימון שאלות מבחן מסכם לפרק 6","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E6</text>\n        </svg>"},{"nodeId":"6.F","chapter":6,"nodeType":"boss","orderInChapter":10,"globalOrder":53,"titleHe":"6.F משחק סיום הפרק וקרב הבוס של פרק 6","titleHtml":"6.F משחק סיום הפרק וקרב הבוס של פרק 6","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F6</text>\n        </svg>"},{"nodeId":"7.1","chapter":7,"nodeType":"subchapter","orderInChapter":1,"globalOrder":54,"titleHe":"7.1 מוטיבציה ושימושים","titleHtml":"7.1 מוטיבציה ושימושים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.1</text>\n        </svg>"},{"nodeId":"7.2","chapter":7,"nodeType":"subchapter","orderInChapter":2,"globalOrder":55,"titleHe":"משפט Popek-Goldberg, Trap-and-Emulate ו-Intel VT-x (VMX Root/Non-Root)","titleHtml":"משפט <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Popek-Goldberg</span>, <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Trap-and-Emulate</span> ו-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Intel</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">VT-x</span> (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">VMX</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Root/Non-Root)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"34\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.2</text>\n        </svg>"},{"nodeId":"7.3","chapter":7,"nodeType":"subchapter","orderInChapter":3,"globalOrder":56,"titleHe":"7.3 טיפוסי Hypervisor","titleHtml":"7.3 טיפוסי <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Hypervisor</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.3</text>\n        </svg>"},{"nodeId":"7.4","chapter":7,"nodeType":"subchapter","orderInChapter":4,"globalOrder":57,"titleHe":"7.4 וירטואליזציה יעילה ופתרון האתגרים","titleHtml":"7.4 וירטואליזציה יעילה ופתרון האתגרים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.4</text>\n        </svg>"},{"nodeId":"7.5","chapter":7,"nodeType":"subchapter","orderInChapter":5,"globalOrder":58,"titleHe":"7.5 פרא-וירטואליזציה (Paravirtualization)","titleHtml":"7.5 פרא-וירטואליזציה (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Paravirtualization)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.5</text>\n        </svg>"},{"nodeId":"7.M","chapter":7,"nodeType":"memory","orderInChapter":6,"globalOrder":59,"titleHe":"7.M תיבת חיזוק וזיכרון אמצע פרק 7","titleHtml":"7.M תיבת חיזוק וזיכרון אמצע פרק 7","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M7</text>\n        </svg>"},{"nodeId":"7.6","chapter":7,"nodeType":"subchapter","orderInChapter":7,"globalOrder":60,"titleHe":"דפדוף דו-ממדי ב-EPT/NPT וניפוח דרייבר הבלון (Ballooning)","titleHtml":"דפדוף דו-ממדי ב-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">EPT/NPT</span> וניפוח דרייבר הבלון (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Ballooning)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.6</text>\n        </svg>"},{"nodeId":"7.7","chapter":7,"nodeType":"subchapter","orderInChapter":8,"globalOrder":61,"titleHe":"7.7 וירטואליזציה של קלט/פלט (I/O)","titleHtml":"7.7 וירטואליזציה של קלט/פלט (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">I/O)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"8\" y=\"38\" width=\"48\" height=\"14\" rx=\"4\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"12\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"12\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"20\" y=\"25\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">VM1</text>\n          <text x=\"44\" y=\"25\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">VM2</text>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">VMM / VT-x</text>\n        </svg>"},{"nodeId":"7.8","chapter":7,"nodeType":"subchapter","orderInChapter":9,"globalOrder":62,"titleHe":"7.8 מכונות וירטואליות מרובות מעבדים","titleHtml":"7.8 מכונות וירטואליות מרובות מעבדים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.8</text>\n        </svg>"},{"nodeId":"7.9","chapter":7,"nodeType":"subchapter","orderInChapter":10,"globalOrder":63,"titleHe":"7.9 מחשוב ענן","titleHtml":"7.9 מחשוב ענן","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.9</text>\n        </svg>"},{"nodeId":"7.10","chapter":7,"nodeType":"subchapter","orderInChapter":11,"globalOrder":64,"titleHe":"7.10 קונטיינרים (Containers)","titleHtml":"7.10 קונטיינרים (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Containers)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">7.10</text>\n        </svg>"},{"nodeId":"7.E","chapter":7,"nodeType":"exam","orderInChapter":12,"globalOrder":65,"titleHe":"7.E אימון שאלות מבחן מסכם לפרק 7","titleHtml":"7.E אימון שאלות מבחן מסכם לפרק 7","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E7</text>\n        </svg>"},{"nodeId":"7.F","chapter":7,"nodeType":"boss","orderInChapter":13,"globalOrder":66,"titleHe":"7.F משחק סיום הפרק וקרב הבוס של פרק 7","titleHtml":"7.F משחק סיום הפרק וקרב הבוס של פרק 7","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F7</text>\n        </svg>"},{"nodeId":"8.1.1","chapter":8,"nodeType":"subchapter","orderInChapter":1,"globalOrder":67,"titleHe":"עקביות מטמון במרובי-מעבדים (MESI Cache Coherence & False Sharing)","titleHtml":"עקביות מטמון במרובי-מעבדים (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">MESI</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Cache</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Coherence</span> & <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">False</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Sharing)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"34\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">8.1.1</text>\n        </svg>"},{"nodeId":"8.1.2","chapter":8,"nodeType":"subchapter","orderInChapter":2,"globalOrder":68,"titleHe":"8.1.2 סוגי מערכות הפעלה למערכות מרובות מעבדים","titleHtml":"8.1.2 סוגי מערכות הפעלה למערכות מרובות מעבדים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"8\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#FDA4AF\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"36\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"8\" y=\"36\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"36\" y=\"36\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"18\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M</text>\n          <text x=\"46\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E</text>\n          <text x=\"18\" y=\"50\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">S</text>\n          <text x=\"46\" y=\"50\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">I</text>\n        </svg>"},{"nodeId":"8.M","chapter":8,"nodeType":"memory","orderInChapter":3,"globalOrder":69,"titleHe":"8.M תיבת חיזוק וזיכרון אמצע פרק 8","titleHtml":"8.M תיבת חיזוק וזיכרון אמצע פרק 8","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M8</text>\n        </svg>"},{"nodeId":"8.1.3","chapter":8,"nodeType":"subchapter","orderInChapter":4,"globalOrder":70,"titleHe":"8.1.3 אתגרי סנכרון ומנעולים","titleHtml":"8.1.3 אתגרי סנכרון ומנעולים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">8.1.3</text>\n        </svg>"},{"nodeId":"8.1.4","chapter":8,"nodeType":"subchapter","orderInChapter":5,"globalOrder":71,"titleHe":"8.1.4 תזמון מרובה מעבדים","titleHtml":"8.1.4 תזמון מרובה מעבדים","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"24\" width=\"40\" height=\"28\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M22 24 V17 A10 10 0 0 1 42 17 V24\" fill=\"none\" stroke=\"#FDE047\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">8.1.4</text>\n        </svg>"},{"nodeId":"8.1.5","chapter":8,"nodeType":"subchapter","orderInChapter":6,"globalOrder":72,"titleHe":"8.1.5 סוגיות קצה ברמת החומרה (משאלות החזרה והסיכום)","titleHtml":"8.1.5 סוגיות קצה ברמת החומרה (משאלות החזרה והסיכום)","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">8.1.5</text>\n        </svg>"},{"nodeId":"8.E","chapter":8,"nodeType":"exam","orderInChapter":7,"globalOrder":73,"titleHe":"8.E אימון שאלות מבחן מסכם לפרק 8","titleHtml":"8.E אימון שאלות מבחן מסכם לפרק 8","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E8</text>\n        </svg>"},{"nodeId":"8.F","chapter":8,"nodeType":"boss","orderInChapter":8,"globalOrder":74,"titleHe":"8.F משחק סיום הפרק וקרב הבוס של פרק 8","titleHtml":"8.F משחק סיום הפרק וקרב הבוס של פרק 8","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F8</text>\n        </svg>"},{"nodeId":"9.2","chapter":9,"nodeType":"subchapter","orderInChapter":1,"globalOrder":75,"titleHe":"מטריצת הגנה, פיצול לעמודות (ACL) מול שורות (Capabilities) וסיבית SETUID","titleHtml":"מטריצת הגנה, פיצול לעמודות (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">ACL)</span> מול שורות (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Capabilities)</span> וסיבית <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">SETUID</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"15\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"7\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"35\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">R0</text>\n        </svg>"},{"nodeId":"9.2.1","chapter":9,"nodeType":"subchapter","orderInChapter":2,"globalOrder":76,"titleHe":"9.2.1 הגנה על ידי קביעת תחומים (Protection Domains)","titleHtml":"9.2.1 הגנה על ידי קביעת תחומים (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Protection</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Domains)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">9.2.1</text>\n        </svg>"},{"nodeId":"9.M","chapter":9,"nodeType":"memory","orderInChapter":3,"globalOrder":77,"titleHe":"9.M תיבת חיזוק וזיכרון אמצע פרק 9","titleHtml":"9.M תיבת חיזוק וזיכרון אמצע פרק 9","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M9</text>\n        </svg>"},{"nodeId":"9.2.2","chapter":9,"nodeType":"subchapter","orderInChapter":4,"globalOrder":78,"titleHe":"9.2.2 רשימות בקרת גישה (Access Control Lists - ACL)","titleHtml":"9.2.2 רשימות בקרת גישה (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Access</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Control</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Lists</span> - <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">ACL)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">9.2.2</text>\n        </svg>"},{"nodeId":"9.2.3","chapter":9,"nodeType":"subchapter","orderInChapter":5,"globalOrder":79,"titleHe":"9.2.3 רשימות יכולות (Capability Lists - C-Lists)","titleHtml":"9.2.3 רשימות יכולות (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Capability</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Lists</span> - <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">C-Lists)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"34\" y=\"10\" width=\"20\" height=\"20\" rx=\"4\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"34\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">9.2.3</text>\n        </svg>"},{"nodeId":"9.E","chapter":9,"nodeType":"exam","orderInChapter":6,"globalOrder":80,"titleHe":"9.E אימון שאלות מבחן מסכם לפרק 9","titleHtml":"9.E אימון שאלות מבחן מסכם לפרק 9","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E9</text>\n        </svg>"},{"nodeId":"9.F","chapter":9,"nodeType":"boss","orderInChapter":7,"globalOrder":81,"titleHe":"9.F משחק סיום הפרק וקרב הבוס של פרק 9","titleHtml":"9.F משחק סיום הפרק וקרב הבוס של פרק 9","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F9</text>\n        </svg>"},{"nodeId":"10.1","chapter":10,"nodeType":"subchapter","orderInChapter":1,"globalOrder":82,"titleHe":"הוספת קריאת מערכת ב-xv6 ובידוד קונטיינרים (Namespaces & Cgroups)","titleHtml":"הוספת קריאת מערכת ב-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">xv6</span> ובידוד קונטיינרים (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Namespaces</span> & <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Cgroups)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">10.1</text>\n        </svg>"},{"nodeId":"10.2","chapter":10,"nodeType":"subchapter","orderInChapter":2,"globalOrder":83,"titleHe":"10.2 שורת הפקודה (The Terminal)","titleHtml":"10.2 שורת הפקודה (<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">The</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Terminal)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"24\" width=\"40\" height=\"28\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M22 24 V17 A10 10 0 0 1 42 17 V24\" fill=\"none\" stroke=\"#FDE047\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">10.2</text>\n        </svg>"},{"nodeId":"10.3","chapter":10,"nodeType":"subchapter","orderInChapter":3,"globalOrder":84,"titleHe":"10.3 מערכת ההפעלה xv6","titleHtml":"10.3 מערכת ההפעלה <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">xv6</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"12\" y=\"14\" width=\"40\" height=\"36\" rx=\"7\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.4\"/>\n          <path d=\"M4 24 H12 M4 40 H12 M52 32 H60\" stroke=\"#FDE047\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <circle cx=\"22\" cy=\"24\" r=\"3\" fill=\"#10B981\"/><circle cx=\"42\" cy=\"24\" r=\"3\" fill=\"#3B82F6\"/>\n          <text x=\"32\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">10.3</text>\n        </svg>"},{"nodeId":"10.M","chapter":10,"nodeType":"memory","orderInChapter":4,"globalOrder":85,"titleHe":"10.M תיבת חיזוק וזיכרון אמצע פרק 10","titleHtml":"10.M תיבת חיזוק וזיכרון אמצע פרק 10","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"22\" width=\"44\" height=\"30\" rx=\"6\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M10 32 H54\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"26\" y=\"26\" width=\"12\" height=\"12\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"32\" r=\"2.8\" fill=\"#D97706\"><animate attributeName=\"r\" values=\"2.4;3.6;2.4\" dur=\"1.8s\" repeatCount=\"indefinite\"/></circle>\n          <path d=\"M18 14 L32 8 L46 14\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">M10</text>\n        </svg>"},{"nodeId":"10.4","chapter":10,"nodeType":"subchapter","orderInChapter":5,"globalOrder":86,"titleHe":"10.4 מבנה הגרעין וקריאות מערכת (ממ\"ן 01 - פקודת ps)","titleHtml":"10.4 מבנה הגרעין וקריאות מערכת (ממ\"ן 01 - פקודת <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">ps)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"20\" x2=\"46\" y2=\"20\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"18\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <line x1=\"46\" y1=\"20\" x2=\"32\" y2=\"46\" stroke=\"rgb(255,255,255)\" stroke-width=\"3\"/>\n          <circle cx=\"18\" cy=\"20\" r=\"8\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"46\" cy=\"20\" r=\"8\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <circle cx=\"32\" cy=\"46\" r=\"11\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">10.4</text>\n        </svg>"},{"nodeId":"10.5","chapter":10,"nodeType":"subchapter","orderInChapter":6,"globalOrder":87,"titleHe":"10.5 קונטיינרים ווירטואליזציה (ממ\"ן 02 - עולם הבועות)","titleHtml":"10.5 קונטיינרים ווירטואליזציה (ממ\"ן 02 - עולם הבועות)","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"12\" width=\"44\" height=\"11\" rx=\"3\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"26\" width=\"44\" height=\"11\" rx=\"3\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"10\" y=\"40\" width=\"44\" height=\"13\" rx=\"3\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">10.5</text>\n        </svg>"},{"nodeId":"10.6","chapter":10,"nodeType":"subchapter","orderInChapter":7,"globalOrder":88,"titleHe":"10.6 אקולוגיה של משאבים (ממ\"ן 03 - Mount Namespace)","titleHtml":"10.6 אקולוגיה של משאבים (ממ\"ן 03 - <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Mount</span> <span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Namespace)</span>","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <polygon points=\"32,8 54,20 54,44 32,56 10,44 10,20\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"#EF4444\"><animate attributeName=\"r\" values=\"2.5;4;2.5\" dur=\"1.6s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"37\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">10.6</text>\n        </svg>"},{"nodeId":"10.7","chapter":10,"nodeType":"subchapter","orderInChapter":8,"globalOrder":89,"titleHe":"10.7 מבוא ל-Docker (דוקר) במציאות","titleHtml":"10.7 מבוא ל-<span dir=\"ltr\" style=\"unicode-bidi: isolate;\">Docker</span> (דוקר) במציאות","estimatedMinutes":4,"xpReward":25,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_lesson"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"10\" y=\"36\" width=\"44\" height=\"16\" rx=\"6\" fill=\"#7DD3FC\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <rect x=\"14\" y=\"22\" width=\"11\" height=\"11\" rx=\"2\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"27\" y=\"22\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"40\" y=\"22\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#86EFAC\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <rect x=\"27\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#FDA4AF\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <text x=\"32\" y=\"47\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">DOCKER</text>\n        </svg>"},{"nodeId":"10.E","chapter":10,"nodeType":"exam","orderInChapter":9,"globalOrder":90,"titleHe":"10.E אימון שאלות מבחן מסכם לפרק 10","titleHtml":"10.E אימון שאלות מבחן מסכם לפרק 10","estimatedMinutes":5,"xpReward":35,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":42,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_exam"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"46\" height=\"46\" aria-hidden=\"true\">\n          <rect x=\"14\" y=\"10\" width=\"36\" height=\"44\" rx=\"6\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"21\" stroke=\"#3B82F6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n          <line x1=\"21\" y1=\"30\" x2=\"38\" y2=\"30\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n          <circle cx=\"44\" cy=\"44\" r=\"11\" fill=\"#10B981\" stroke=\"#0F172A\" stroke-width=\"2\"/>\n          <path d=\"M39 44 L43 48 L50 40\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          <text x=\"27\" y=\"46\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">E10</text>\n        </svg>"},{"nodeId":"10.F","chapter":10,"nodeType":"boss","orderInChapter":10,"globalOrder":91,"titleHe":"10.F משחק סיום הפרק וקרב הבוס של פרק 10","titleHtml":"10.F משחק סיום הפרק וקרב הבוס של פרק 10","estimatedMinutes":6,"xpReward":50,"unlockedByDefault":true,"freeJumpEnabled":true,"buttonStyle":{"depthPx":8,"specularSweep":true,"progressRingRadius":47,"rippleColor":"rgba(255,255,255,0.6)","shape":"circle_3d_boss"},"svgIllustration":"<svg viewBox=\"0 0 64 64\" width=\"48\" height=\"48\" aria-hidden=\"true\">\n          <path d=\"M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z\" fill=\"#FDE047\" stroke=\"#0F172A\" stroke-width=\"2.5\"/>\n          <path d=\"M20 28 L26 20 L32 26 L38 20 L44 28 V34 H20 Z\" fill=\"rgb(255,255,255)\" stroke=\"#0F172A\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n          <circle cx=\"32\" cy=\"18\" r=\"2.8\" fill=\"#EF4444\"><animate attributeName=\"opacity\" values=\"1;0.4;1\" dur=\"1.4s\" repeatCount=\"indefinite\"/></circle>\n          <text x=\"32\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#0F172A\" direction=\"ltr\">F10</text>\n        </svg>"}],"companionSyllabi":{"20109":[["מערכות משוואות לינאריות ודירוג גאוס",["דירוג קנוני","מטריצות אלמנטריות","מרחב פתרונות","אימון מבחן","משחק דירוג"]],["אלגברת מטריצות והפיכות",["כפל מטריצות","מטריצה הפיכה","שחלוף וסימטריה","אימון מבחן","משחק מטריצות"]],["מרחבים וקטוריים ותת-מרחבים",["צירופים לינאריים","תלות ואי-תלות","בסיס וממד","אימון מבחן","משחק מרחבים"]],["העתקות לינאריות ומטריצות מייצגות",["גרעין ותמונה","משפט הממדים","מטריצה מייצגת","אימון מבחן","משחק העתקות"]],["דטרמיננטות וכלל קרמר",["תכונות דטרמיננטה","פיתוח לפי שורה","מטריצה מצורפת","אימון מבחן","משחק דטרמיננטות"]],["ערכים עצמיים ולכסון",["פולינום אופייני","מרחבים עצמיים","תנאי לכסון","אימון מבחן","אתגר הגמר"]]],"20474":[["חסמים, סופרמום ואינפימום",["אקסיומת השלמות","סופרמום ואינפימום","צפיפות הרציונליים","אימון מבחן","משחק חסמים"]],["גבולות של סדרות",["הגדרת אפסילון-N","משפט הסנדוויץ׳","סדרות מונוטוניות","אימון מבחן","משחק סדרות"]],["גבולות של פונקציות",["הגדרת קושי והיינה","גבולות חד-צדדיים","גבולות מיוחדים","אימון מבחן","משחק גבולות"]],["רציפות ורציפות במידה שווה",["משפט ערך הביניים","משפט ויירשטראס","משפט קנטור","אימון מבחן","משחק רציפות"]],["נגזרות ומשפטי הערך הממוצע",["כללי גזירה","רול ולגראנז׳","כלל לופיטל","אימון מבחן","משחק נגזרות"]],["פולינום טיילור וחקירת פונקציות",["שארית לגראנז׳","קמירות ונקודות פיתול","חקירה מלאה","אימון מבחן","אתגר הגמר"]]],"20551":[["סוכנים חכמים וחיפוש לא-מיודע",["סוכן רציונלי","חיפוש BFS ו-DFS","חיפוש UCS ו-IDS","אימון מבחן","משחק מבוך"]],["חיפוש היוריסטי ואלגוריתם A*",["היוריסטיקה קבילה","עקביות ואופטימליות","חיפוש מקומי","אימון מבחן","משחק A*"]],["חיפוש יריב וגיזום אלפא-ביתא",["עצי Minimax","גיזום Alpha-Beta","משחקים אקראיים","אימון מבחן","משחק אסטרטגיה"]],["בעיות סיפוק אילוצים (CSP)",["עקביות קשת AC-3","MRV ו-LCV","חיפוש חוזר חכם","אימון מבחן","משחק אילוצים"]],["לוגיקה פסוקית ולוגיקת יחסים",["רזולוציה והסקה","איחוד והחלפה","תכנון קלאסי","אימון מבחן","משחק לוגיקה"]],["אי-ודאות ורשתות בייסיאניות",["חוק בייס","אי-תלות מותנית","הסקה ברשת בייסיאנית","אימון מבחן","משחק בייס"]],["קבלת החלטות ו-MDP",["משוואת בלמן","Value Iteration","Policy Iteration","אימון מבחן","משחק MDP"]],["למידת מכונה ורשתות נוירונים",["עצי החלטה","Q-Learning","רשתות עמוקות","אימון מבחן","אתגר הגמר"]]],"20940":[["עקרונות אבטחת מידע (CIA)",["סודיות ושלמות","מודל איומים","משטח תקיפה","אימון מבחן","משחק הגנה"]],["קריפטוגרפיה סימטרית והאש",["צפני בלוקים AES","מצבי הפעלה CBC/GCM","פונקציות גיבוב SHA","אימון מבחן","משחק צפנים"]],["קריפטוגרפיה א-סימטרית ו-PKI",["RSA וחילוף מפתחות","חתימות דיגיטליות","תעודות ו-TLS","אימון מבחן","משחק מפתחות"]],["אבטחת תוכנה וזיכרון",["גלישת חוצץ","ASLR ו-DEP/NX","הזרקת פקודות","אימון מבחן","משחק זיכרון"]],["אבטחת אפליקציות Web",["XSS ו-CSRF","הזרקת SQL","ניהול Session","אימון מבחן","משחק Web"]],["אבטחת רשתות ופרוטוקולים",["התקפות MitM ו-ARP","DNS Spoofing","חומות אש ו-IDS","אימון מבחן","משחק רשת"]],["אימות, הזדהות ובקרת גישה",["אימות רב-שלבי","OAuth2 ו-JWT","מודל RBAC","אימון מבחן","משחק גישה"]],["תגובה לאירועים והגנת מערכות",["זיהוי חדירות","הקשחת לינוקס","Zero-Trust","אימון מבחן","אתגר הגמר"]]],"20905":[["תחביר, סמנטיקה ועצי AST",["דקדוקים חסרי הקשר","סמנטיקה אופרציונלית","מפרשים ומהדרים","אימון מבחן","משחק AST"]],["תכנות פונקציונלי ותחשיב למבדא",["פונקציות מסדר גבוה","Closures וסביבות","הערכת Lazy מול Eager","אימון מבחן","משחק למבדא"]],["מערכות טיפוסים והסקת טיפוסים",["טיפוס סטטי מול דינמי","פולימורפיזם פרמטרי","הסקת Hindley-Milner","אימון מבחן","משחק טיפוסים"]],["המשכיות ובקרת זרימה",["רקורסיית זנב","CPS ו-Continuations","חריגות ומונאדות","אימון מבחן","משחק זרימה"]],["ניהול זיכרון ואיסוף אשפה",["מחסנית מול ערימה","Mark & Sweep","ספירת הפניות","אימון מבחן","משחק GC"]],["מקביליות ומודל שחקנים",["תהליכונים ונעילות","ערוצי תקשורת","Actor Model","אימון מבחן","אתגר הגמר"]]],"20906":[["אנקפסולציה, מחלקות ואובייקטים",["כימוס וממשקים","בנאים ומצב פנימי","עקרון אחריות יחידה","אימון מבחן","משחק מחלקות"]],["הורשה ופולימורפיזם דינמי",["קישור מאוחר","מחלקות אבסטרקטיות","העדפת הרכבה על הורשה","אימון מבחן","משחק פולימורפיזם"]],["גנריות ומבני נתונים מונחי עצמים",["טיפוסים גנריים","קו-ואריאנטיות","איטרטורים וזרמים","אימון מבחן","משחק גנריות"]],["עקרונות SOLID ותכנון נקי",["Open-Closed","Liskov Substitution","Dependency Inversion","אימון מבחן","משחק SOLID"]],["דפוסי עיצוב יצירתיים ומבניים",["Factory ו-Builder","Adapter ו-Decorator","Proxy ו-Composite","אימון מבחן","משחק דפוסים"]],["דפוסי עיצוב התנהגותיים",["Observer ו-Strategy","Command ו-State","Visitor ו-Template","אימון מבחן","משחק התנהגות"]],["בדיקות יחידה ו-TDD",["Mocks ו-Stubs","איתור תלויות","רפקטורינג בטוח","אימון מבחן","משחק בדיקות"]],["ארכיטקטורה מונחית עצמים",["שכבות ו-MVC","אירועים ותהליכונים","תכנון מערכת שלמה","אימון מבחן","אתגר הגמר"]]]}};

  // =========================================================================
  // 1. CANONICAL WAVE 8 EVENT BUS (SINGLETON)
  // =========================================================================

  function ensureEventBus() {
    if (typeof window === 'undefined') return createEventBusInstance();
    window.OpenU = window.OpenU || {};
    if (!window.OpenU.EventBus) {
      window.OpenU.EventBus = createEventBusInstance();
    }
    return window.OpenU.EventBus;
  }

  function createEventBusInstance() {
    const listeners = Object.create(null);
    return {
      on: function (eventName, fn) {
        if (typeof fn !== 'function') return function () {};
        if (!listeners[eventName]) listeners[eventName] = new Set();
        listeners[eventName].add(fn);
        return function off() {
          if (listeners[eventName]) listeners[eventName].delete(fn);
        };
      },
      once: function (eventName, fn) {
        const self = this;
        const off = self.on(eventName, function wrapper(payload) {
          off();
          fn(payload);
        });
        return off;
      },
      off: function (eventName, fn) {
        if (listeners[eventName]) listeners[eventName].delete(fn);
      },
      emit: function (eventName, payload) {
        if (!listeners[eventName]) return;
        listeners[eventName].forEach(function (fn) {
          try { fn(payload); } catch (_e) {}
        });
      },
      clear: function () {
        Object.keys(listeners).forEach(function (k) { delete listeners[k]; });
      }
    };
  }

  // =========================================================================
  // 2. GESTURE-SAFE MICRO-SFX FALLBACK (RESPECTS MUTE & AGENT 12)
  // =========================================================================

  function createMicroSfx() {
    let ctx = null;
    function unlock() {
      if (typeof window === 'undefined') return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume().catch(function () {});
      return ctx;
    }
    return {
      play: function (kind, muted) {
        if (muted) return;
        if (typeof window !== 'undefined' && window.OpenU && window.OpenU.Wave8 && window.OpenU.Wave8.AudioVoiceAndMusic) {
          try {
            if (typeof window.OpenU.Wave8.AudioVoiceAndMusic.playSFX === 'function') {
              window.OpenU.Wave8.AudioVoiceAndMusic.playSFX(kind);
              return;
            }
          } catch (_e) {}
        }
        const c = unlock();
        if (!c) return;
        const t = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        if (kind === 'tap') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(520, t);
          osc.frequency.exponentialRampToValueAtTime(860, t + 0.06);
          gain.gain.setValueAtTime(0.14, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
        } else if (kind === 'portal') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(330, t);
          osc.frequency.exponentialRampToValueAtTime(660, t + 0.18);
          gain.gain.setValueAtTime(0.16, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(640, t);
          osc.frequency.exponentialRampToValueAtTime(420, t + 0.05);
          gain.gain.setValueAtTime(0.1, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
        }
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      },
      close: function () {
        if (ctx && typeof ctx.close === 'function') {
          try { ctx.close(); } catch (_e) {}
          ctx = null;
        }
      }
    };
  }

  // =========================================================================
  // 3. REAL SYLLABUS GENERATOR FOR THE 6 COMPANION OPENU COURSES
  // =========================================================================

  const COMPANION_THEMES = [
    { accent: '#0284c7', btnTop: '#2BD5FF', btnBottom: '#1CB0F6', btnLip: '#1284BA', bgDay: 'linear-gradient(180deg, #e0f2fe 0%, #f0fdf4 100%)', bgNight: 'linear-gradient(180deg, #0b132b 0%, #162447 100%)', trace: '#38bdf8', pulse: '#f59e0b' },
    { accent: '#16a34a', btnTop: '#61E002', btnBottom: '#58CC02', btnLip: '#3F9E00', bgDay: 'linear-gradient(180deg, #dcfce7 0%, #ecfeff 100%)', bgNight: 'linear-gradient(180deg, #052e16 0%, #0f172a 100%)', trace: '#22c55e', pulse: '#38bdf8' },
    { accent: '#9333ea', btnTop: '#DCA0FF', btnBottom: '#CE82FF', btnLip: '#9B51CC', bgDay: 'linear-gradient(180deg, #f3e8ff 0%, #e0f2fe 100%)', bgNight: 'linear-gradient(180deg, #1e1b4b 0%, #0f172a 100%)', trace: '#c084fc', pulse: '#eab308' },
    { accent: '#d97706', btnTop: '#FFE033', btnBottom: '#FFC800', btnLip: '#C99600', bgDay: 'linear-gradient(180deg, #fef3c7 0%, #ffedd5 100%)', bgNight: 'linear-gradient(180deg, #271705 0%, #1e293b 100%)', trace: '#f59e0b', pulse: '#ef4444' }
  ];

  function makeCompanionSvg(idx, isBoss, isExam) {
    if (isBoss) {
      return '<svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true"><path d="M32 6 L52 16 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V16 Z" fill="#FDE047" stroke="#0f172a" stroke-width="2.5"/><path d="M24 32 L30 38 L42 24" stroke="#0f172a" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    if (isExam) {
      return '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><rect x="14" y="10" width="36" height="44" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/><path d="M22 24 H42 M22 33 H38 M22 42 H34" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/></svg>';
    }
    const shapes = [
      '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><rect x="14" y="14" width="36" height="36" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/><circle cx="32" cy="32" r="9" fill="#1cb0f6"/></svg>',
      '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><path d="M12 46 L26 22 L38 36 L52 16" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="22" r="4" fill="#fde047"/><circle cx="52" cy="16" r="4" fill="#fde047"/></svg>',
      '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><circle cx="20" cy="20" r="7" fill="#ffffff"/><circle cx="44" cy="20" r="7" fill="#ffffff"/><circle cx="32" cy="44" r="7" fill="#fde047"/><path d="M20 20 L44 20 L32 44 Z" stroke="#ffffff" stroke-width="2.5" fill="none"/></svg>',
      '<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><polygon points="32,10 52,22 52,42 32,54 12,42 12,22" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/><circle cx="32" cy="32" r="7" fill="#58cc02"/></svg>'
    ];
    return shapes[idx % shapes.length];
  }

  function buildCourseModel(courseId) {
    if (courseId === '20594' || !courseId) {
      return {
        courseId: '20594',
        titleHe: MAP_DATA.courses[0].titleHe,
        chapters: MAP_DATA.chapters,
        nodes: MAP_DATA.nodes
      };
    }
    const meta = MAP_DATA.courses.find(function (c) { return c.courseId === courseId; }) || MAP_DATA.courses[0];
    const syllabus = (MAP_DATA.companionSyllabi && MAP_DATA.companionSyllabi[courseId]) || [];
    const chCount = syllabus.length || meta.chaptersCount || 6;
    const chapters = [];
    const nodes = [];
    let gOrder = 1;
    for (let ch = 1; ch <= chCount; ch++) {
      const pal = COMPANION_THEMES[(ch - 1) % COMPANION_THEMES.length];
      const entry = syllabus[ch - 1] || ['יחידה ' + ch, ['מושגי יסוד', 'עקרונות ליבה', 'יישום ותרגול', 'אימון מבחן', 'אתגר סיום']];
      const unitTitle = entry[0];
      const topics = entry[1];
      const chNodes = [];
      for (let k = 0; k < topics.length; k++) {
        const isBoss = k === topics.length - 1;
        const isExam = k === topics.length - 2;
        const nid = isBoss ? (ch + '.F') : (isExam ? (ch + '.E') : (ch + '.' + (k + 1)));
        chNodes.push(nid);
        nodes.push({
          nodeId: nid,
          chapter: ch,
          nodeType: isBoss ? 'boss' : (isExam ? 'exam' : 'subchapter'),
          orderInChapter: k + 1,
          globalOrder: gOrder++,
          titleHe: topics[k],
          titleHtml: topics[k],
          estimatedMinutes: isBoss ? 6 : (isExam ? 5 : 4),
          xpReward: isBoss ? 50 : (isExam ? 35 : 25),
          unlockedByDefault: true,
          freeJumpEnabled: true,
          svgIllustration: makeCompanionSvg(gOrder, isBoss, isExam)
        });
      }
      chapters.push({
        chapter: ch,
        code: 'CH' + (ch < 10 ? '0' + ch : ch),
        titleHe: 'יחידה ' + ch + ': ' + unitTitle,
        worldNameHe: meta.titleHe + ' • קומה ' + ch,
        canvasSceneType: ['motherboard_pcb_trap', 'parallel_threads_mutex', 'mmu_tlb_page_grid', 'inode_directory_tree', 'rag_bipartite_graph', 'protection_rings_keys'][(ch - 1) % 6],
        palette: pal,
        nodesBottomToTop: chNodes,
        transitionClipId: 'vid_transition_ch' + (ch < 10 ? '0' + ch : ch),
        backdropId: 'bg_world_ch' + (ch < 10 ? '0' + ch : ch)
      });
    }
    return { courseId: meta.courseId, titleHe: meta.titleHe, chapters: chapters, nodes: nodes };
  }

  // =========================================================================
  // 4. CSS INJECTION (2.5D PERSPECTIVE TILT, GATEWAYS, 8PX 3D BUTTONS)
  // =========================================================================

  const STYLE_ID = 'openu-w8-01-core-shell-styles-v85';

  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.w8-shell { --w8-bg:#f4f7fb; --w8-surface:#ffffff; --w8-text:#0f172a; --w8-muted:#475569; --w8-border:#e2e8f0; position:relative; min-height:100vh; width:100%; overflow-x:clip; font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif; background:var(--w8-bg); color:var(--w8-text); direction:rtl; }',
      '.w8-shell.w8-night { --w8-bg:#090f1d; --w8-surface:#152036; --w8-text:#f8fafc; --w8-muted:#cbd5e1; --w8-border:#2c3c5a; }',
      '.w8-shell * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }',
      /* Sticky Header */
      '.w8-header-wrap { position:sticky; top:0; z-index:45; background:rgba(255,255,255,0.94); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border-bottom:2px solid var(--w8-border); }',
      '.w8-shell.w8-night .w8-header-wrap { background:rgba(11,18,32,0.94); }',
      '.w8-topbar { padding:8px 12px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px; max-width:980px; margin:0 auto; }',
      '.w8-topbar-group { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }',
      '.w8-course-select { font-family:inherit; font-weight:800; font-size:0.82rem; padding:6px 9px; border-radius:12px; border:2px solid var(--w8-border); background:var(--w8-surface); color:var(--w8-text); max-width:195px; cursor:pointer; }',
      '.w8-pill { display:inline-flex; align-items:center; gap:4px; padding:4px 9px; border-radius:999px; font-weight:800; font-size:0.76rem; background:var(--w8-bg); border:1.5px solid var(--w8-border); white-space:nowrap; }',
      '.w8-pill-streak { color:#ea580c; }',
      '.w8-pill-xp { color:#0284c7; }',
      '.w8-pill-league { color:#a16207; }',
      '.w8-icon-btn { border:2px solid var(--w8-border); background:var(--w8-surface); color:var(--w8-text); border-radius:12px; padding:5px 9px; font-weight:800; font-size:0.8rem; cursor:pointer; box-shadow:0 3px 0 var(--w8-border); transition:transform 0.08s ease; font-family:inherit; }',
      '.w8-icon-btn.active-toggle { background:#1cb0f6; color:#ffffff; border-color:#1899d6; box-shadow:0 3px 0 #1284ba; }',
      '.w8-icon-btn:active { transform:translateY(2px); box-shadow:0 1px 0 var(--w8-border); }',
      '.w8-jump-current-btn { background:#58cc02; color:#ffffff; border:none; border-radius:12px; padding:6px 11px; font-weight:800; font-size:0.78rem; cursor:pointer; box-shadow:0 4px 0 #46a302; transition:transform 0.08s ease; font-family:inherit; }',
      '.w8-jump-current-btn:active { transform:translateY(3px); box-shadow:0 1px 0 #46a302; }',
      /* Summit Altitude & Filter Sub-bar */
      '.w8-subbar { max-width:980px; margin:0 auto; padding:5px 12px 7px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; border-top:1px solid var(--w8-border); font-size:0.75rem; }',
      '.w8-altitude-box { display:flex; align-items:center; gap:7px; font-weight:800; flex-wrap:wrap; }',
      '.w8-alt-track { width:86px; height:8px; border-radius:999px; background:var(--w8-border); overflow:hidden; }',
      '.w8-alt-fill { height:100%; border-radius:999px; background:linear-gradient(90deg, #58cc02, #1cb0f6); transition:width 0.35s ease; }',
      '.w8-filter-strip { display:flex; align-items:center; gap:5px; flex-wrap:wrap; }',
      '.w8-filter-chip { border:1.5px solid var(--w8-border); background:var(--w8-surface); color:var(--w8-text); border-radius:999px; padding:3px 9px; font-weight:800; font-size:0.73rem; cursor:pointer; font-family:inherit; transition:all 0.14s ease; }',
      '.w8-filter-chip.active { background:#1cb0f6; color:#ffffff; border-color:#1899d6; }',
      /* Map Stage + Optional 2.5D Isometric Perspective Mode */
      '.w8-map-stage { position:relative; max-width:680px; margin:0 auto; padding:22px 12px 116px; perspective:1200px; }',
      '.w8-bg-canvas { position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:0; opacity:0.42; }',
      '.w8-shell.w8-night .w8-bg-canvas { opacity:0.52; }',
      '.w8-tower-wrap { position:relative; z-index:2; display:flex; flex-direction:column; gap:24px; transition:transform 0.45s cubic-bezier(0.22,1,0.36,1); transform-style:preserve-3d; }',
      '.w8-shell.w8-iso-3d .w8-btn-ring-shell { transform:perspective(500px) rotateX(18deg); filter:drop-shadow(0 12px 10px rgba(15,23,42,0.28)); }',
      /* Architectural Chapter Gateway Bridge */
      '.w8-gateway-bridge { position:relative; z-index:3; display:flex; align-items:center; justify-content:space-between; gap:10px; background:var(--w8-surface); border:2px dashed var(--w8-border); border-radius:16px; padding:8px 14px; font-size:0.78rem; font-weight:800; box-shadow:0 4px 12px rgba(15,23,42,0.06); }',
      '.w8-gateway-preview-btn { border:none; border-radius:10px; padding:5px 10px; font-weight:800; font-size:0.74rem; color:#ffffff; cursor:pointer; font-family:inherit; }',
      /* Chapter Band */
      '.w8-chapter-band { position:relative; border-radius:26px; padding:18px 12px 28px; border:2px solid var(--w8-border); box-shadow:0 10px 28px rgba(15,23,42,0.08); overflow:hidden; transition:transform 0.4s ease, box-shadow 0.4s ease; }',
      '.w8-chapter-header { position:relative; z-index:3; background:rgba(255,255,255,0.92); color:#0f172a; border-radius:16px; padding:10px 14px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; gap:8px; border:1.5px solid rgba(15,23,42,0.08); }',
      '.w8-shell.w8-night .w8-chapter-header { background:rgba(15,23,42,0.88); color:#f8fafc; border-color:rgba(255,255,255,0.12); }',
      '.w8-chapter-title { font-weight:900; font-size:0.95rem; margin:0; }',
      '.w8-chapter-world { font-size:0.76rem; opacity:0.84; margin:2px 0 0; }',
      '.w8-chapter-badge { font-weight:900; font-size:0.75rem; padding:4px 10px; border-radius:999px; color:#ffffff; white-space:nowrap; }',
      /* Winding Nodes Column + Energy Spine SVG */
      '.w8-nodes-column { position:relative; z-index:3; display:flex; flex-direction:column; align-items:center; gap:44px; padding:18px 0 12px; } .w8-btn-ring-shell { position:relative; width:82px; height:82px; display:flex; align-items:center; justify-content:center; transition:transform 0.35s ease, filter 0.35s ease; } .w8-boss-wrap .w8-btn-ring-shell { width:92px; height:92px; }',
      '.w8-spine-svg { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:1; overflow:visible; }',
      '.w8-spine-pulse { stroke-dasharray:10 14; animation:w8EnergyFlow 1.5s linear infinite; }',
      '@keyframes w8EnergyFlow { from { stroke-dashoffset:0; } to { stroke-dashoffset:48; } }',
      '.w8-node-row { position:relative; z-index:3; display:flex; flex-direction:column; align-items:center; width:100%; transition:transform 0.25s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease; }',
      '.w8-node-row.w8-dimmed { opacity:0.24; transform:scale(0.92); }',
      '.w8-node-anchor { position:relative; display:flex; flex-direction:column; align-items:center; }',
      /* 8px 3D Tactile Circle Button */
      '.w8-node-btn { position:relative; width:82px; height:82px; border-radius:50%; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; padding:0; outline:none; overflow:hidden; transition:transform 0.09s ease, box-shadow 0.09s ease; user-select:none; touch-action:manipulation; }',
      '.w8-node-btn.w8-boss { width:92px; height:92px; }',
      '.w8-node-btn:active { transform:translateY(6px) scale(0.97); }',
      '.w8-node-btn:focus-visible { outline:3px solid #ffc800; outline-offset:4px; }',
      '.w8-node-btn::after { content:""; position:absolute; top:-40%; left:-75%; width:55%; height:180%; background:linear-gradient(110deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 100%); transform:rotate(22deg); animation:w8SpecularSweep 3.2s infinite ease-in-out; pointer-events:none; }',
      '@keyframes w8SpecularSweep { 0%,65%{ left:-75%; } 100%{ left:135%; } }',
      '.w8-progress-ring { position:absolute; top:-7px; left:-7px; width:96px; height:96px; pointer-events:none; transform:rotate(-90deg); }',
      '.w8-boss-wrap .w8-progress-ring { width:106px; height:106px; }',
      '.w8-node-btn-svg { position:relative; z-index:2; display:flex; align-items:center; justify-content:center; pointer-events:none; }',
      '.w8-ripple { position:absolute; border-radius:50%; transform:scale(0); animation:w8RippleAnim 0.45s ease-out forwards; pointer-events:none; z-index:4; }',
      '@keyframes w8RippleAnim { to { transform:scale(2.6); opacity:0; } }',
      /* Active Beacon */
      '.w8-active-beacon { position:absolute; top:-38px; background:#0f172a; color:#ffffff; font-weight:900; font-size:0.74rem; padding:4px 11px; border-radius:999px; white-space:nowrap; box-shadow:0 4px 14px rgba(15,23,42,0.28); animation:w8BounceBeacon 1.6s infinite ease-in-out; z-index:6; display:flex; align-items:center; gap:5px; }',
      '@keyframes w8BounceBeacon { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-5px); } }',
      '.w8-node-label { margin-top:10px; max-width:218px; text-align:center; font-weight:800; font-size:0.8rem; line-height:1.3; padding:5px 10px; border-radius:10px; background:rgba(255,255,255,0.94); color:#0f172a; border:1px solid rgba(15,23,42,0.08); box-shadow:0 2px 6px rgba(15,23,42,0.06); }',
      '.w8-shell.w8-night .w8-node-label { background:rgba(15,23,42,0.92); color:#f8fafc; border-color:rgba(255,255,255,0.12); }',
      '.w8-node-id-tag { display:inline-block; font-size:0.72rem; font-weight:900; padding:1px 6px; border-radius:6px; background:#e0f2fe; color:#0369a1; margin-left:4px; }',
      '.w8-peek-btn { margin-top:4px; border:none; background:transparent; color:var(--w8-muted); font-size:0.72rem; font-weight:800; cursor:pointer; text-decoration:underline; font-family:inherit; }',
      /* Mini-Altitude Elevator Sidebar */
      '.w8-elevator { position:fixed; left:8px; top:56%; transform:translateY(-50%); z-index:35; display:flex; flex-direction:column; gap:3px; background:rgba(255,255,255,0.9); backdrop-filter:blur(8px); padding:5px 4px; border-radius:16px; border:1.5px solid var(--w8-border); box-shadow:0 6px 18px rgba(15,23,42,0.12); }',
      '.w8-shell.w8-night .w8-elevator { background:rgba(15,23,42,0.88); }',
      '.w8-elev-btn { width:25px; height:25px; border-radius:50%; border:none; background:transparent; color:var(--w8-text); font-weight:800; font-size:0.71rem; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.14s ease; font-family:inherit; }',
      '.w8-elev-btn.active { background:#1cb0f6; color:#ffffff; transform:scale(1.15); box-shadow:0 2px 8px rgba(28,176,246,0.45); }',
      /* Modals & Transition Curtain */
      '.w8-modal-backdrop { position:fixed; inset:0; z-index:85; background:rgba(15,23,42,0.58); backdrop-filter:blur(6px); display:none; align-items:center; justify-content:center; padding:16px; }',
      '.w8-modal-backdrop.show { display:flex; }',
      '.w8-modal-card { width:100%; max-width:440px; max-height:80vh; overflow-y:auto; background:var(--w8-surface); color:var(--w8-text); border-radius:22px; border:2px solid var(--w8-border); padding:16px; box-shadow:0 20px 50px rgba(0,0,0,0.32); }',
      '.w8-search-input { width:100%; padding:10px 12px; border-radius:12px; border:2px solid var(--w8-border); background:var(--w8-bg); color:var(--w8-text); font-size:0.9rem; font-family:inherit; font-weight:700; margin-bottom:10px; }',
      '.w8-search-list { display:flex; flex-direction:column; gap:6px; max-height:310px; overflow-y:auto; }',
      '.w8-search-item { width:100%; text-align:right; border:1.5px solid var(--w8-border); background:var(--w8-bg); color:var(--w8-text); border-radius:12px; padding:8px 10px; cursor:pointer; font-family:inherit; font-weight:700; font-size:0.84rem; display:flex; justify-content:space-between; align-items:center; gap:8px; }',
      '.w8-search-item:hover { border-color:#1cb0f6; }',
      '.w8-transition-curtain { position:fixed; inset:0; z-index:90; display:none; align-items:center; justify-content:center; flex-direction:column; color:#ffffff; text-align:center; padding:24px; backdrop-filter:blur(10px); }',
      '.w8-transition-curtain.show { display:flex; animation:w8CurtainIn 0.36s cubic-bezier(0.22,1,0.36,1) forwards; }',
      '@keyframes w8CurtainIn { from { opacity:0; transform:scale(0.88); } to { opacity:1; transform:scale(1); } }',
      '.w8-curtain-card { max-width:360px; width:100%; border-radius:24px; padding:24px 20px; background:rgba(15,23,42,0.92); border:2px solid rgba(255,255,255,0.24); box-shadow:0 20px 50px rgba(0,0,0,0.45); }',
      '.w8-curtain-title { font-size:1.22rem; font-weight:900; margin:12px 0 4px; }',
      '.w8-curtain-sub { font-size:0.86rem; opacity:0.9; margin:0; }',
      '.w8-celebration-canvas { position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:95; display:none; }',
      '@media (max-width: 520px) { .w8-topbar { padding:6px 8px; gap:5px; } .w8-topbar-group { gap:4px; } .w8-course-select { max-width:132px; font-size:0.74rem; padding:4px 6px; } .w8-jump-current-btn { padding:5px 8px; font-size:0.72rem; } .w8-icon-btn { padding:4px 7px; font-size:0.74rem; } .w8-pill { padding:3px 7px; font-size:0.72rem; } .w8-subbar { padding:4px 8px 6px; gap:5px; font-size:0.71rem; } .w8-filter-chip { padding:2px 7px; font-size:0.7rem; } .w8-elevator { left:4px; padding:4px 2px; } .w8-elev-btn { width:21px; height:21px; font-size:0.66rem; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // =========================================================================
  // 5. CORE SHELL & BOTTOM-TO-TOP MAP ENGINE CLASS (v8.5.0)
  // =========================================================================

  class CoreShellAndMapEngine {
    constructor() {
      this.bus = ensureEventBus();
      this.sfx = createMicroSfx();
      this.container = null;
      this.shellEl = null;
      this.courseId = '20594';
      this.courseModel = buildCourseModel('20594');
      this.activeNodeId = '1.1';
      this.currentChapter = 1;
      this.lastOpenedChapter = 1;
      this.activeFilter = 'all';
      this.nightMode = false;
      this.iso3dMode = false;
      this.audioMuted = false;

      this.stats = {
        streak: 1,
        xp: 120,
        dailyCompleted: 1,
        dailyTarget: 5,
        leagueHe: 'ליגת זהב',
        completedNodes: Object.create(null),
        nodeProgress: Object.create(null)
      };

      this._rafs = new Set();
      this._timers = new Set();
      this._unsubs = [];
      this._observers = [];
      this._abort = null;
      this._bgCanvas = null;
      this._celebrationCanvas = null;
      this._curtainEl = null;
      this._searchModalEl = null;
      this._peekModalEl = null;
    }

    init(appContext) {
      if (appContext && typeof appContext === 'object') {
        if (appContext.courseId) this.courseId = String(appContext.courseId);
        if (appContext.activeNodeId) this.activeNodeId = String(appContext.activeNodeId);
        if (appContext.stats) Object.assign(this.stats, appContext.stats);
      }
      this.courseModel = buildCourseModel(this.courseId);
      this._bindExternalIntegrations();
      return this;
    }

    _bindExternalIntegrations() {
      this._unsubs.forEach(function (u) { try { u(); } catch (_e) {} });
      this._unsubs = [];
      const self = this;
      this._unsubs.push(this.bus.on('xp:gained', function (payload) {
        if (payload && typeof payload.amount === 'number') {
          self.stats.xp += payload.amount;
          self._refreshTopBarStats();
        }
      }));
      this._unsubs.push(this.bus.on('topic:completed', function (payload) {
        if (payload && payload.nodeId) {
          self.setNodeProgress(payload.nodeId, payload.progress || 100);
          self._incrementDailyGoal();
        }
      }));
      this._unsubs.push(this.bus.on('game:completed', function (payload) {
        if (payload && payload.nodeId) {
          self.setNodeProgress(payload.nodeId, 100);
          self._incrementDailyGoal();
          self.triggerChapterCelebration(payload.chapter || self.currentChapter);
        }
      }));
      this._unsubs.push(this.bus.on('db:sync', function (payload) {
        if (payload && payload.stats) {
          Object.assign(self.stats, payload.stats);
          self._refreshTopBarStats();
        }
      }));
    }

    _incrementDailyGoal() {
      this.stats.dailyCompleted += 1;
      this._refreshTopBarStats();
      if (this.stats.dailyCompleted === this.stats.dailyTarget) {
        this.bus.emit('dailyGoal:completed', { completed: this.stats.dailyCompleted });
        this.triggerChapterCelebration(this.currentChapter);
      }
    }

    mount(containerEl, params) {
      if (!containerEl) return this;
      this.cleanup();
      this.container = containerEl;
      if (params) {
        if (params.courseId) {
          this.courseId = String(params.courseId);
          this.courseModel = buildCourseModel(this.courseId);
        }
        if (params.activeNodeId) this.activeNodeId = String(params.activeNodeId);
      }

      injectStyles();
      this._abort = typeof AbortController !== 'undefined' ? new AbortController() : null;
      this._bindExternalIntegrations();
      this._renderShell();
      this._renderTower();
      this._start10WorldDioramaCanvas();
      this._setupElevatorObserver();
      this._setupSwipeAndKeyboard();

      const self = this;
      const tid = setTimeout(function () {
        self._drawAllEnergySpines();
        self.scrollToNode(self.activeNodeId, false);
      }, 70);
      this._timers.add(tid);

      if (typeof window !== 'undefined' && window.OpenU && window.OpenU.Wave8 && window.OpenU.Wave8.DynamicWorldBackdrop) {
        try {
          if (typeof window.OpenU.Wave8.DynamicWorldBackdrop.attach === 'function') {
            window.OpenU.Wave8.DynamicWorldBackdrop.attach(this.shellEl, { chapter: this.currentChapter });
          }
        } catch (_e) {}
      }
      return this;
    }

    _renderShell() {
      const self = this;
      const shell = document.createElement('div');
      shell.className = 'w8-shell' + (this.nightMode ? ' w8-night' : '') + (this.iso3dMode ? ' w8-iso-3d' : '');
      shell.setAttribute('data-wave8-agent', AGENT_ID);

      const bgCanvas = document.createElement('canvas');
      bgCanvas.className = 'w8-bg-canvas';
      bgCanvas.setAttribute('aria-hidden', 'true');
      shell.appendChild(bgCanvas);
      this._bgCanvas = bgCanvas;

      const hdrWrap = document.createElement('div');
      hdrWrap.className = 'w8-header-wrap';

      const topbar = document.createElement('header');
      topbar.className = 'w8-topbar';

      const rightGroup = document.createElement('div');
      rightGroup.className = 'w8-topbar-group';

      const sel = document.createElement('select');
      sel.className = 'w8-course-select';
      sel.setAttribute('aria-label', 'בחירת קורס');
      MAP_DATA.courses.forEach(function (c) {
        const opt = document.createElement('option');
        opt.value = c.courseId;
        opt.textContent = c.titleHe;
        sel.appendChild(opt);
      });
      sel.value = this.courseId;
      sel.addEventListener('change', function () { self.switchCourse(sel.value); });
      rightGroup.appendChild(sel);

      const btnCurrent = document.createElement('button');
      btnCurrent.type = 'button';
      btnCurrent.className = 'w8-jump-current-btn';
      btnCurrent.textContent = 'המשך מהנקודה שלי';
      btnCurrent.addEventListener('click', function () {
        self.sfx.play('tap', self.audioMuted);
        self.scrollToNode(self.activeNodeId, true);
      });
      rightGroup.appendChild(btnCurrent);

      const btnSearch = document.createElement('button');
      btnSearch.type = 'button';
      btnSearch.className = 'w8-icon-btn';
      btnSearch.setAttribute('data-action', 'open-search');
      btnSearch.textContent = '🔍 חיפוש';
      btnSearch.addEventListener('click', function () {
        self.sfx.play('click', self.audioMuted);
        self.openSearchModal();
      });
      rightGroup.appendChild(btnSearch);

      const leftGroup = document.createElement('div');
      leftGroup.className = 'w8-topbar-group';

      const pillStreak = document.createElement('span');
      pillStreak.className = 'w8-pill w8-pill-streak';
      pillStreak.setAttribute('data-stat', 'streak');
      pillStreak.textContent = '🔥 ' + this.stats.streak;

      const pillXp = document.createElement('span');
      pillXp.className = 'w8-pill w8-pill-xp';
      pillXp.setAttribute('data-stat', 'xp');
      pillXp.textContent = '⚡ ' + this.stats.xp;

      const pillLeague = document.createElement('span');
      pillLeague.className = 'w8-pill w8-pill-league';
      pillLeague.setAttribute('data-stat', 'league');
      pillLeague.textContent = '🏆 ' + this.stats.leagueHe;

      const btnIso = document.createElement('button');
      btnIso.type = 'button';
      btnIso.className = 'w8-icon-btn' + (this.iso3dMode ? ' active-toggle' : '');
      btnIso.setAttribute('data-action', 'toggle-3d');
      btnIso.setAttribute('aria-label', 'תצוגת עומק תלת-ממדית');
      btnIso.textContent = '🧊 3D';
      btnIso.addEventListener('click', function () {
        self.setIso3dMode(!self.iso3dMode);
        btnIso.classList.toggle('active-toggle', self.iso3dMode);
        self.sfx.play('click', self.audioMuted);
      });

      const btnAudio = document.createElement('button');
      btnAudio.type = 'button';
      btnAudio.className = 'w8-icon-btn';
      btnAudio.setAttribute('data-action', 'toggle-audio');
      btnAudio.setAttribute('aria-label', 'השתקת שמע');
      btnAudio.textContent = this.audioMuted ? '🔇' : '🔊';
      btnAudio.addEventListener('click', function () {
        self.audioMuted = !self.audioMuted;
        btnAudio.textContent = self.audioMuted ? '🔇' : '🔊';
        self.bus.emit('audio:toggled', { muted: self.audioMuted });
      });

      const btnTheme = document.createElement('button');
      btnTheme.type = 'button';
      btnTheme.className = 'w8-icon-btn';
      btnTheme.setAttribute('data-action', 'toggle-theme');
      btnTheme.setAttribute('aria-label', 'החלפת מצב תצוגה');
      btnTheme.textContent = this.nightMode ? '☀️' : '🌙';
      btnTheme.addEventListener('click', function () {
        self.setNightMode(!self.nightMode);
        btnTheme.textContent = self.nightMode ? '☀️' : '🌙';
      });

      leftGroup.appendChild(pillStreak);
      leftGroup.appendChild(pillXp);
      leftGroup.appendChild(pillLeague);
      leftGroup.appendChild(btnIso);
      leftGroup.appendChild(btnAudio);
      leftGroup.appendChild(btnTheme);
      topbar.appendChild(rightGroup);
      topbar.appendChild(leftGroup);
      hdrWrap.appendChild(topbar);

      // Subbar: Altitude HUD + Exam Marathon Filter Strip
      const subbar = document.createElement('div');
      subbar.className = 'w8-subbar';

      const altBox = document.createElement('div');
      altBox.className = 'w8-altitude-box';
      altBox.innerHTML =
        '<span data-stat="altitude">קומה 1 מתוך ' + this.courseModel.chapters.length + '</span>' +
        '<div class="w8-alt-track"><div class="w8-alt-fill" data-stat="alt-bar" style="width:10%"></div></div>' +
        '<span data-stat="daily">יעד יומי: ' + this.stats.dailyCompleted + '/' + this.stats.dailyTarget + '</span>';
      subbar.appendChild(altBox);

      const filterStrip = document.createElement('div');
      filterStrip.className = 'w8-filter-strip';
      [
        { id: 'all', label: 'הכל' },
        { id: 'subchapter', label: 'שיעורים' },
        { id: 'exam', label: 'שאלות מבחן' },
        { id: 'boss', label: 'משחקי סיום' }
      ].forEach(function (flt) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'w8-filter-chip' + (flt.id === self.activeFilter ? ' active' : '');
        chip.setAttribute('data-filter', flt.id);
        chip.textContent = flt.label;
        chip.addEventListener('click', function () {
          self.sfx.play('click', self.audioMuted);
          self.setFilter(flt.id);
        });
        filterStrip.appendChild(chip);
      });
      subbar.appendChild(filterStrip);
      hdrWrap.appendChild(subbar);
      shell.appendChild(hdrWrap);

      const stage = document.createElement('main');
      stage.className = 'w8-map-stage';
      const tower = document.createElement('div');
      tower.className = 'w8-tower-wrap';
      stage.appendChild(tower);
      shell.appendChild(stage);
      this._towerEl = tower;

      const elevator = document.createElement('aside');
      elevator.className = 'w8-elevator';
      elevator.setAttribute('aria-label', 'מעלית פרקים מהירה');
      shell.appendChild(elevator);
      this._elevatorEl = elevator;

      const searchModal = document.createElement('div');
      searchModal.className = 'w8-modal-backdrop';
      searchModal.setAttribute('data-modal', 'search');
      searchModal.innerHTML =
        '<div class="w8-modal-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
            '<strong>חיפוש מהיר בנושאי הקורס</strong>' +
            '<button type="button" class="w8-icon-btn" data-close-modal="search">✕</button>' +
          '</div>' +
          '<input type="search" class="w8-search-input" placeholder="הקלידו נושא או מושג (למשל: TLB, תהליכונים, בנקאי, MESI)..." />' +
          '<div class="w8-search-list"></div>' +
        '</div>';
      searchModal.addEventListener('click', function (e) {
        if (e.target === searchModal || e.target.getAttribute('data-close-modal') === 'search') {
          searchModal.classList.remove('show');
        }
      });
      shell.appendChild(searchModal);
      this._searchModalEl = searchModal;

      const peekModal = document.createElement('div');
      peekModal.className = 'w8-modal-backdrop';
      peekModal.setAttribute('data-modal', 'peek');
      peekModal.addEventListener('click', function (e) {
        if (e.target === peekModal || e.target.getAttribute('data-close-modal') === 'peek') {
          peekModal.classList.remove('show');
        }
      });
      shell.appendChild(peekModal);
      this._peekModalEl = peekModal;

      const curtain = document.createElement('div');
      curtain.className = 'w8-transition-curtain';
      curtain.setAttribute('aria-live', 'polite');
      shell.appendChild(curtain);
      this._curtainEl = curtain;

      const celCanvas = document.createElement('canvas');
      celCanvas.className = 'w8-celebration-canvas';
      celCanvas.setAttribute('aria-hidden', 'true');
      shell.appendChild(celCanvas);
      this._celebrationCanvas = celCanvas;

      this.container.innerHTML = '';
      this.container.appendChild(shell);
      this.shellEl = shell;
    }

    _renderTower() {
      const self = this;
      const tower = this._towerEl;
      const elevator = this._elevatorEl;
      tower.innerHTML = '';
      elevator.innerHTML = '';

      const nodeMap = Object.create(null);
      this.courseModel.nodes.forEach(function (n) { nodeMap[n.nodeId] = n; });

      const chaptersTopDown = this.courseModel.chapters.slice().reverse();

      chaptersTopDown.forEach(function (ch, chIdxTopDown) {
        const eBtn = document.createElement('button');
        eBtn.type = 'button';
        eBtn.className = 'w8-elev-btn' + (ch.chapter === self.currentChapter ? ' active' : '');
        eBtn.textContent = String(ch.chapter);
        eBtn.setAttribute('data-elev-chapter', String(ch.chapter));
        eBtn.setAttribute('title', ch.titleHe);
        eBtn.addEventListener('click', function () {
          self.sfx.play('click', self.audioMuted);
          self.jumpToChapter(ch.chapter, true);
        });
        elevator.appendChild(eBtn);

        const band = document.createElement('section');
        band.className = 'w8-chapter-band';
        band.setAttribute('data-chapter', String(ch.chapter));
        band.style.background = self.nightMode ? ch.palette.bgNight : ch.palette.bgDay;

        // Per-chapter completed count
        let doneInCh = 0;
        ch.nodesBottomToTop.forEach(function (nid) {
          if (self.stats.completedNodes[nid] || (self.stats.nodeProgress[nid] || 0) >= 100) doneInCh++;
        });

        const hdr = document.createElement('div');
        hdr.className = 'w8-chapter-header';
        const hdrText = document.createElement('div');
        const h2 = document.createElement('h2');
        h2.className = 'w8-chapter-title';
        h2.textContent = ch.titleHe;
        const sub = document.createElement('p');
        sub.className = 'w8-chapter-world';
        sub.textContent = ch.worldNameHe + ' • הושלמו ' + doneInCh + '/' + ch.nodesBottomToTop.length;
        hdrText.appendChild(h2);
        hdrText.appendChild(sub);

        const badge = document.createElement('span');
        badge.className = 'w8-chapter-badge';
        badge.style.background = ch.palette.accent;
        badge.textContent = 'פרק ' + ch.chapter;
        hdr.appendChild(hdrText);
        hdr.appendChild(badge);
        band.appendChild(hdr);

        const col = document.createElement('div');
        col.className = 'w8-nodes-column';
        col.setAttribute('data-spine-col', String(ch.chapter));

        const spineSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        spineSvg.setAttribute('class', 'w8-spine-svg');
        spineSvg.setAttribute('aria-hidden', 'true');
        col.appendChild(spineSvg);

        const nodesTopDown = ch.nodesBottomToTop.slice().reverse();
        const totalInCh = nodesTopDown.length;

        nodesTopDown.forEach(function (nid, idxTopDown) {
          const n = nodeMap[nid];
          if (!n) return;
          const orderFromBottom = totalInCh - 1 - idxTopDown;
          const offsetX = Math.round(Math.sin(orderFromBottom * 1.15) * 68);

          const row = document.createElement('div');
          row.className = 'w8-node-row';
          row.setAttribute('data-node-type', n.nodeType);
          if (self.activeFilter !== 'all' && n.nodeType !== self.activeFilter) {
            row.classList.add('w8-dimmed');
          }
          row.style.transform = 'translateX(' + offsetX + 'px)';

          const anchor = document.createElement('div');
          anchor.className = 'w8-node-anchor' + (n.nodeType === 'boss' ? ' w8-boss-wrap' : '');
          anchor.setAttribute('data-node-id', n.nodeId);

          if (n.nodeId === self.activeNodeId) {
            const beacon = document.createElement('div');
            beacon.className = 'w8-active-beacon';
            beacon.textContent = '🚀 הנקודה שלך';
            anchor.appendChild(beacon);
          }

          const isBoss = n.nodeType === 'boss';
          const ringSize = isBoss ? 106 : 96;
          const r = isBoss ? 47 : 42;
          const circ = 2 * Math.PI * r;
          const pct = Math.max(0, Math.min(100, self.stats.nodeProgress[n.nodeId] || (self.stats.completedNodes[n.nodeId] ? 100 : 0)));
          const dashOffset = circ * (1 - pct / 100);

          const ringSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          ringSvg.setAttribute('class', 'w8-progress-ring');
          ringSvg.setAttribute('viewBox', '0 0 ' + ringSize + ' ' + ringSize);
          ringSvg.setAttribute('aria-hidden', 'true');
          ringSvg.innerHTML =
            '<circle cx="' + (ringSize / 2) + '" cy="' + (ringSize / 2) + '" r="' + r + '" fill="none" stroke="rgba(15,23,42,0.12)" stroke-width="5" />' +
            '<circle cx="' + (ringSize / 2) + '" cy="' + (ringSize / 2) + '" r="' + r + '" fill="none" stroke="' + (pct >= 100 ? '#ffc800' : ch.palette.accent) + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + dashOffset.toFixed(1) + '" />';
          const btnShell = document.createElement('div');
          btnShell.className = 'w8-btn-ring-shell';
          btnShell.appendChild(ringSvg);

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'w8-node-btn' + (isBoss ? ' w8-boss' : '');
          btn.setAttribute('data-node-btn', n.nodeId);
          btn.setAttribute('aria-label', n.nodeId + ' ' + n.titleHe);
          btn.style.background = 'linear-gradient(180deg, ' + ch.palette.btnTop + ' 0%, ' + ch.palette.btnBottom + ' 100%)';
          btn.style.boxShadow = '0 8px 0 ' + ch.palette.btnLip + ', 0 12px 22px rgba(15,23,42,0.18)';

          const svgWrap = document.createElement('span');
          svgWrap.className = 'w8-node-btn-svg';
          svgWrap.innerHTML = n.svgIllustration;
          btn.appendChild(svgWrap);

          btn.addEventListener('click', function (ev) {
            self._spawnRipple(btn, ev);
            self.sfx.play('tap', self.audioMuted);
            self.openNode(n, ch, btn);
          });

          btnShell.appendChild(btn);
          anchor.appendChild(btnShell);

          const lbl = document.createElement('div');
          lbl.className = 'w8-node-label';
          lbl.innerHTML = '<span class="w8-node-id-tag" dir="ltr" style="unicode-bidi: isolate;">' + n.nodeId + '</span> ' + n.titleHtml;
          anchor.appendChild(lbl);

          const peekBtn = document.createElement('button');
          peekBtn.type = 'button';
          peekBtn.className = 'w8-peek-btn';
          peekBtn.setAttribute('data-peek-btn', n.nodeId);
          peekBtn.textContent = 'הצצה לשלב';
          peekBtn.addEventListener('click', function () {
            self.sfx.play('click', self.audioMuted);
            self.peekNode(n, ch);
          });
          anchor.appendChild(peekBtn);

          row.appendChild(anchor);
          col.appendChild(row);
        });

        band.appendChild(col);
        tower.appendChild(band);

        // Architectural Chapter Gateway Bridge between chapters (e.g., entering Ch N from Ch N-1)
        if (chIdxTopDown < chaptersTopDown.length - 1) {
          const gateway = document.createElement('div');
          gateway.className = 'w8-gateway-bridge';
          gateway.innerHTML = '<span>⬆️ שער מעבר אל פרק ' + ch.chapter + ': ' + ch.worldNameHe + '</span>';
          const prevBtn = document.createElement('button');
          prevBtn.type = 'button';
          prevBtn.className = 'w8-gateway-preview-btn';
          prevBtn.style.background = ch.palette.accent;
          prevBtn.textContent = '🎬 מעבר פרק';
          prevBtn.addEventListener('click', function () {
            const firstNode = nodeMap[ch.nodesBottomToTop[0]];
            if (firstNode) {
              self.sfx.play('portal', self.audioMuted);
              self._playCinematicTransition(firstNode, ch, true, prevBtn, function () {
                self.jumpToChapter(ch.chapter, true);
              });
            }
          });
          gateway.appendChild(prevBtn);
          tower.appendChild(gateway);
        }
      });

      this._refreshTopBarStats();
    }

    _drawAllEnergySpines() {
      if (!this.shellEl) return;
      const self = this;
      this.courseModel.chapters.forEach(function (ch) {
        const col = self.shellEl.querySelector('[data-spine-col="' + ch.chapter + '"]');
        if (!col) return;
        const svg = col.querySelector('.w8-spine-svg');
        if (!svg) return;
        const colRect = col.getBoundingClientRect();
        const btns = Array.prototype.slice.call(col.querySelectorAll('.w8-node-btn'));
        if (btns.length < 2) return;

        let d = '';
        for (let i = 0; i < btns.length - 1; i++) {
          const r1 = btns[i].getBoundingClientRect();
          const r2 = btns[i + 1].getBoundingClientRect();
          const x1 = r1.left - colRect.left + r1.width / 2;
          const y1 = r1.top - colRect.top + r1.height / 2;
          const x2 = r2.left - colRect.left + r2.width / 2;
          const y2 = r2.top - colRect.top + r2.height / 2;
          const midY = (y1 + y2) / 2;
          d += 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C ' + x1.toFixed(1) + ' ' + midY.toFixed(1) + ', ' + x2.toFixed(1) + ' ' + midY.toFixed(1) + ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' ';
        }
        svg.innerHTML =
          '<path d="' + d + '" fill="none" stroke="rgba(15,23,42,0.14)" stroke-width="11" stroke-linecap="round" />' +
          '<path d="' + d + '" fill="none" stroke="' + ch.palette.trace + '" stroke-width="4" stroke-linecap="round" class="w8-spine-pulse" />';
      });
    }

    peekNode(node, chapterObj) {
      const modal = this._peekModalEl;
      if (!modal) return;
      const self = this;
      const pct = this.stats.nodeProgress[node.nodeId] || (this.stats.completedNodes[node.nodeId] ? 100 : 0);
      modal.innerHTML =
        '<div class="w8-modal-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
            '<span class="w8-chapter-badge" style="background:' + chapterObj.palette.accent + ';">פרק ' + chapterObj.chapter + ' • ' + node.nodeId + '</span>' +
            '<button type="button" class="w8-icon-btn" data-close-modal="peek">✕</button>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">' +
            '<div style="width:62px;height:62px;border-radius:18px;display:flex;align-items:center;justify-content:center;background:' + chapterObj.palette.btnBottom + ';flex-shrink:0;">' + node.svgIllustration + '</div>' +
            '<div><h3 style="margin:0 0 4px;font-size:1rem;">' + node.titleHtml + '</h3><div style="font-size:0.8rem;opacity:0.82;">⏱️ כ-' + (node.estimatedMinutes || 4) + ' דק׳ • ⚡ +' + (node.xpReward || 25) + ' XP • שליטה: ' + pct + '%</div></div>' +
          '</div>' +
          '<div style="background:var(--w8-bg);border-radius:12px;padding:10px;font-size:0.82rem;margin-bottom:14px;">' +
            '💬 שיחה חיה של אביטל ויאיר + 🎬 סימולציה בליווי מעיין + 🎯 שאלות של דינו ופרופ׳ יוסי' +
          '</div>' +
          '<button type="button" class="w8-jump-current-btn" style="width:100%;padding:11px;font-size:0.94rem;" data-launch-node="' + node.nodeId + '">התחל שלב עכשיו (+' + (node.xpReward || 25) + ' XP)</button>' +
        '</div>';
      modal.querySelector('[data-launch-node]').addEventListener('click', function () {
        modal.classList.remove('show');
        self.openNode(node, chapterObj);
      });
      modal.classList.add('show');
      this.bus.emit('node:peek', { nodeId: node.nodeId, chapter: node.chapter });
    }

    openSearchModal() {
      const modal = this._searchModalEl;
      if (!modal) return;
      const self = this;
      const input = modal.querySelector('.w8-search-input');
      const listEl = modal.querySelector('.w8-search-list');

      function renderResults(q) {
        const term = (q || '').trim().toLowerCase();
        const matches = self.courseModel.nodes.filter(function (n) {
          if (!term) return true;
          return n.nodeId.toLowerCase().indexOf(term) !== -1 || n.titleHe.toLowerCase().indexOf(term) !== -1;
        }).slice(0, 22);

        listEl.innerHTML = '';
        if (matches.length === 0) {
          listEl.innerHTML = '<div style="padding:12px;text-align:center;opacity:0.7;">לא נמצאו נושאים תואמים</div>';
          return;
        }
        matches.forEach(function (n) {
          const item = document.createElement('button');
          item.type = 'button';
          item.className = 'w8-search-item';
          item.innerHTML = '<span><span class="w8-node-id-tag" dir="ltr" style="unicode-bidi: isolate;">' + n.nodeId + '</span> ' + n.titleHe + '</span><span>פרק ' + n.chapter + '</span>';
          item.addEventListener('click', function () {
            modal.classList.remove('show');
            self.activeNodeId = n.nodeId;
            self.scrollToNode(n.nodeId, true);
            const ch = self.courseModel.chapters.find(function (c) { return c.chapter === n.chapter; });
            if (ch) self.peekNode(n, ch);
          });
          listEl.appendChild(item);
        });
      }

      input.value = '';
      input.oninput = function () { renderResults(input.value); };
      renderResults('');
      modal.classList.add('show');
      setTimeout(function () { try { input.focus(); } catch (_e) {} }, 40);
    }

    setFilter(filterId) {
      this.activeFilter = filterId || 'all';
      if (this.shellEl) {
        const self = this;
        this.shellEl.querySelectorAll('.w8-filter-chip').forEach(function (c) {
          c.classList.toggle('active', c.getAttribute('data-filter') === self.activeFilter);
        });
        this.shellEl.querySelectorAll('.w8-node-row').forEach(function (row) {
          const nt = row.getAttribute('data-node-type');
          row.classList.toggle('w8-dimmed', self.activeFilter !== 'all' && nt !== self.activeFilter);
        });
      }
      this.bus.emit('filter:changed', { filter: this.activeFilter });
    }

    setIso3dMode(flag) {
      this.iso3dMode = Boolean(flag);
      if (this.shellEl) this.shellEl.classList.toggle('w8-iso-3d', this.iso3dMode);
      this.bus.emit('perspective:toggled', { iso3dMode: this.iso3dMode });
    }

    _spawnRipple(btn, ev) {
      const rect = btn.getBoundingClientRect();
      const rip = document.createElement('span');
      rip.className = 'w8-ripple';
      const size = Math.max(rect.width, rect.height);
      rip.style.width = size + 'px';
      rip.style.height = size + 'px';
      rip.style.background = 'rgba(255,255,255,0.6)';
      rip.style.left = ((ev && ev.clientX ? ev.clientX - rect.left : rect.width / 2) - size / 2) + 'px';
      rip.style.top = ((ev && ev.clientY ? ev.clientY - rect.top : rect.height / 2) - size / 2) + 'px';
      btn.appendChild(rip);
      const tid = setTimeout(function () { if (rip.parentNode) rip.parentNode.removeChild(rip); }, 480);
      this._timers.add(tid);
    }

    openNode(node, chapterObj, sourceBtn) {
      const self = this;
      const prevChapter = this.lastOpenedChapter;
      this.activeNodeId = node.nodeId;
      this.currentChapter = node.chapter;
      this.lastOpenedChapter = node.chapter;
      this._updateElevatorActive(node.chapter);
      this._refreshTopBarStats();

      if (this.shellEl) {
        const oldBeacon = this.shellEl.querySelector('.w8-active-beacon');
        if (oldBeacon && oldBeacon.parentNode) oldBeacon.parentNode.removeChild(oldBeacon);
        const anchor = this.shellEl.querySelector('[data-node-id="' + node.nodeId + '"]');
        if (anchor) {
          const beacon = document.createElement('div');
          beacon.className = 'w8-active-beacon';
          beacon.textContent = '🚀 הנקודה שלך';
          anchor.insertBefore(beacon, anchor.firstChild);
        }
      }

      const crossingChapter = prevChapter !== node.chapter;
      if (crossingChapter) this.sfx.play('portal', this.audioMuted);
      this._playCinematicTransition(node, chapterObj, crossingChapter, sourceBtn, function () {
        self.bus.emit('node:open', {
          courseId: self.courseId,
          nodeId: node.nodeId,
          chapter: node.chapter,
          nodeType: node.nodeType,
          titleHe: node.titleHe,
          crossingChapter: crossingChapter,
          transitionClipId: chapterObj.transitionClipId
        });
      });
    }

    _playCinematicTransition(node, chapterObj, crossingChapter, sourceBtn, onDone) {
      const curtain = this._curtainEl;
      if (!curtain) { if (onDone) onDone(); return; }
      if (sourceBtn) {
        const r = sourceBtn.getBoundingClientRect();
        curtain.style.transformOrigin = (r.left + r.width / 2) + 'px ' + (r.top + r.height / 2) + 'px';
      } else {
        curtain.style.transformOrigin = 'center center';
      }
      curtain.style.background = 'radial-gradient(circle at center, ' + chapterObj.palette.accent + 'e6 0%, rgba(15,23,42,0.94) 100%)';
      curtain.innerHTML =
        '<div class="w8-curtain-card">' +
          '<div style="display:flex;justify-content:center;">' + node.svgIllustration + '</div>' +
          '<div class="w8-curtain-title">' + (crossingChapter ? chapterObj.worldNameHe : node.titleHe) + '</div>' +
          '<p class="w8-curtain-sub">' + (crossingChapter ? ('נכנסים לפרק ' + chapterObj.chapter + ' — ' + node.nodeId) : ('טוען את שלב ' + node.nodeId + '...')) + '</p>' +
        '</div>';
      curtain.classList.add('show');

      if (crossingChapter) {
        this.bus.emit('video:play', { clipId: chapterObj.transitionClipId, chapter: chapterObj.chapter, autoClose: true });
      }

      const dur = crossingChapter ? 680 : 340;
      const tid = setTimeout(function () {
        curtain.classList.remove('show');
        if (onDone) onDone();
      }, dur);
      this._timers.add(tid);
    }

    scrollToNode(nodeId, smooth) {
      if (!this.shellEl) return false;
      const el = this.shellEl.querySelector('[data-node-id="' + nodeId + '"]');
      if (!el) return false;
      try { el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' }); }
      catch (_e) { el.scrollIntoView(); }
      return true;
    }

    jumpToChapter(chapterNum, smooth) {
      if (!this.shellEl) return false;
      const band = this.shellEl.querySelector('[data-chapter="' + chapterNum + '"]');
      if (!band) return false;
      this.currentChapter = chapterNum;
      this._updateElevatorActive(chapterNum);
      this._refreshTopBarStats();
      try { band.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'end' }); }
      catch (_e) { band.scrollIntoView(); }
      this.bus.emit('chapter:changed', { chapter: chapterNum, courseId: this.courseId });
      return true;
    }

    switchCourse(courseId) {
      this.courseId = String(courseId);
      this.courseModel = buildCourseModel(this.courseId);
      this.activeNodeId = '1.1';
      this.currentChapter = 1;
      this.lastOpenedChapter = 1;
      this.activeFilter = 'all';
      this._renderTower();
      this._setupElevatorObserver();
      const self = this;
      const tid = setTimeout(function () {
        self._drawAllEnergySpines();
        self.scrollToNode('1.1', false);
      }, 60);
      this._timers.add(tid);
      this.bus.emit('course:changed', { courseId: this.courseId });
    }

    setNightMode(isNight) {
      this.nightMode = Boolean(isNight);
      if (this.shellEl) {
        this.shellEl.classList.toggle('w8-night', this.nightMode);
        const self = this;
        this.courseModel.chapters.forEach(function (ch) {
          const band = self.shellEl.querySelector('[data-chapter="' + ch.chapter + '"]');
          if (band) band.style.background = self.nightMode ? ch.palette.bgNight : ch.palette.bgDay;
        });
      }
      this.bus.emit('theme:changed', { nightMode: this.nightMode });
    }

    setNodeProgress(nodeId, percent) {
      const p = Math.max(0, Math.min(100, Number(percent) || 0));
      this.stats.nodeProgress[nodeId] = p;
      if (p >= 100) this.stats.completedNodes[nodeId] = true;
      if (this.shellEl) {
        this._renderTower();
        this._drawAllEnergySpines();
      }
    }

    _refreshTopBarStats() {
      if (!this.shellEl) return;
      const st = this.shellEl.querySelector('[data-stat="streak"]');
      const xp = this.shellEl.querySelector('[data-stat="xp"]');
      const lg = this.shellEl.querySelector('[data-stat="league"]');
      const alt = this.shellEl.querySelector('[data-stat="altitude"]');
      const altBar = this.shellEl.querySelector('[data-stat="alt-bar"]');
      const daily = this.shellEl.querySelector('[data-stat="daily"]');
      if (st) st.textContent = '🔥 ' + this.stats.streak;
      if (xp) xp.textContent = '⚡ ' + this.stats.xp;
      if (lg) lg.textContent = '🏆 ' + this.stats.leagueHe;
      const totalCh = this.courseModel.chapters.length || 10;
      const pctAlt = Math.round((this.currentChapter / totalCh) * 100);
      if (alt) alt.textContent = 'קומה ' + this.currentChapter + ' מתוך ' + totalCh + ' (' + pctAlt + '%)';
      if (altBar) altBar.style.width = pctAlt + '%';
      if (daily) daily.textContent = 'יעד יומי: ' + this.stats.dailyCompleted + '/' + this.stats.dailyTarget;
    }

    _updateElevatorActive(chapterNum) {
      if (!this._elevatorEl) return;
      this._elevatorEl.querySelectorAll('.w8-elev-btn').forEach(function (b) {
        b.classList.toggle('active', Number(b.getAttribute('data-elev-chapter')) === chapterNum);
      });
    }

    _setupElevatorObserver() {
      this._observers.forEach(function (o) { try { o.disconnect(); } catch (_e) {} });
      this._observers = [];
      if (typeof IntersectionObserver === 'undefined' || !this.shellEl) return;
      const self = this;
      const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const ch = Number(entry.target.getAttribute('data-chapter'));
            if (ch && ch !== self.currentChapter) {
              self.currentChapter = ch;
              self._updateElevatorActive(ch);
              self._refreshTopBarStats();
            }
          }
        });
      }, { threshold: 0.35 });
      this.shellEl.querySelectorAll('.w8-chapter-band').forEach(function (band) { obs.observe(band); });
      this._observers.push(obs);
    }

    _setupSwipeAndKeyboard() {
      if (typeof window === 'undefined' || !this.shellEl) return;
      const self = this;
      const sig = this._abort ? { signal: this._abort.signal } : undefined;
      window.addEventListener('resize', function () { self._drawAllEnergySpines(); }, sig);
      window.addEventListener('keydown', function (e) {
        if (!self.shellEl || !document.body.contains(self.shellEl)) return;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          self.openSearchModal();
          return;
        }
        if (e.key === 'Escape') {
          if (self._searchModalEl) self._searchModalEl.classList.remove('show');
          if (self._peekModalEl) self._peekModalEl.classList.remove('show');
          return;
        }
        const idx = self.courseModel.nodes.findIndex(function (n) { return n.nodeId === self.activeNodeId; });
        if (e.key === 'ArrowUp' && idx >= 0 && idx < self.courseModel.nodes.length - 1) {
          e.preventDefault();
          const next = self.courseModel.nodes[idx + 1];
          self.activeNodeId = next.nodeId;
          self.scrollToNode(next.nodeId, true);
        } else if (e.key === 'ArrowDown' && idx > 0) {
          e.preventDefault();
          const prev = self.courseModel.nodes[idx - 1];
          self.activeNodeId = prev.nodeId;
          self.scrollToNode(prev.nodeId, true);
        }
      }, sig);
    }

    // 10-World Living CS Diorama Canvas (Distinct Computer Science Visual Architecture per Chapter!)
    _start10WorldDioramaCanvas() {
      const canvas = this._bgCanvas;
      if (!canvas || typeof window === 'undefined') return;
      const ctx = canvas.getContext('2d');
      const self = this;
      let t = 0;

      function frame() {
        if (!self._bgCanvas) return;
        const w = window.innerWidth || 390;
        const h = window.innerHeight || 844;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        ctx.clearRect(0, 0, w, h);
        const ch = self.currentChapter || 1;
        const chObj = self.courseModel.chapters[ch - 1] || self.courseModel.chapters[0];
        const colTrace = (chObj && chObj.palette && chObj.palette.trace) || '#1cb0f6';
        const colPulse = (chObj && chObj.palette && chObj.palette.pulse) || '#f59e0b';
        const scene = (chObj && chObj.canvasSceneType) || 'motherboard_pcb_trap';

        ctx.strokeStyle = colTrace;
        ctx.fillStyle = colTrace;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = self.nightMode ? 0.36 : 0.24;

        if (scene === 'disk_platter_raid' || scene === 'protection_rings_keys') {
          const cx = w / 2, cy = h / 2;
          for (let r = 60; r < Math.max(w, h) * 0.56; r += 52) {
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          }
          const ang = t * 0.018;
          ctx.strokeStyle = colPulse; ctx.globalAlpha = 0.52; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * 280, cy + Math.sin(ang) * 280); ctx.stroke();
        } else if (scene === 'mmu_tlb_page_grid' || scene === 'docker_xv6_summit') {
          const step = 56;
          const drift = (t * 0.4) % step;
          for (let gx = 16; gx < w; gx += step) {
            for (let gy = -step + drift; gy < h + step; gy += step) {
              ctx.strokeRect(gx, gy, 34, 24);
            }
          }
        } else if (scene === 'rag_bipartite_graph' || scene === 'quad_core_mesi_bus') {
          const pts = [
            { x: w * 0.16, y: h * 0.25 }, { x: w * 0.84, y: h * 0.25 },
            { x: w * 0.16, y: h * 0.72 }, { x: w * 0.84, y: h * 0.72 }
          ];
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[1].x, pts[1].y);
          ctx.lineTo(pts[3].x, pts[3].y); ctx.lineTo(pts[2].x, pts[2].y); ctx.closePath(); ctx.stroke();
          pts.forEach(function (p, i) {
            ctx.beginPath(); ctx.arc(p.x, p.y, 18 + Math.sin(t * 0.04 + i) * 3, 0, Math.PI * 2); ctx.stroke();
          });
        } else {
          // PCB 45-degree traces / Parallel Threads / Inodes / Hypervisor Buses
          const cols = 14;
          for (let i = 0; i < cols; i++) {
            const x = ((i + 0.5) / cols) * w;
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x, h * 0.55);
            ctx.lineTo(x + (i % 2 === 0 ? 18 : -18), h * 0.45);
            ctx.lineTo(x + (i % 2 === 0 ? 18 : -18), 0);
            ctx.stroke();

            const py = h - ((t * (1.2 + (i % 4) * 0.35) + i * 73) % h);
            ctx.globalAlpha = 0.65;
            ctx.fillStyle = i % 3 === 0 ? colPulse : colTrace;
            ctx.beginPath(); ctx.arc(py < h * 0.5 ? x + (i % 2 === 0 ? 18 : -18) : x, py, 3.2, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = self.nightMode ? 0.36 : 0.24;
          }
        }
        ctx.globalAlpha = 1;
        t += 1;
        const rid = window.requestAnimationFrame(frame);
        self._rafs.add(rid);
      }
      const rid = window.requestAnimationFrame(frame);
      this._rafs.add(rid);
    }

    triggerChapterCelebration(chapterNum) {
      const canvas = this._celebrationCanvas;
      if (!canvas || typeof window === 'undefined') return;
      const ctx = canvas.getContext('2d');
      canvas.style.display = 'block';
      const w = (canvas.width = window.innerWidth || 390);
      const h = (canvas.height = window.innerHeight || 844);
      const colors = ['#58cc02', '#1cb0f6', '#ffc800', '#ce82ff', '#ff4b4b'];
      const particles = [];
      for (let i = 0; i < 75; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 3 + Math.random() * 9;
        particles.push({
          x: w / 2, y: h * 0.45,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 4.5,
          size: 5 + Math.random() * 6, color: colors[i % colors.length], life: 1
        });
      }
      const self = this;
      let frames = 0;
      function step() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(function (p) {
          p.x += p.vx; p.y += p.vy; p.vy += 0.24; p.life -= 0.015;
          if (p.life > 0) {
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
          }
        });
        ctx.globalAlpha = 1;
        frames += 1;
        if (frames < 70) {
          const rid = window.requestAnimationFrame(step);
          self._rafs.add(rid);
        } else {
          canvas.style.display = 'none';
        }
      }
      const rid = window.requestAnimationFrame(step);
      this._rafs.add(rid);
    }

    cleanup() {
      this._rafs.forEach(function (id) { if (typeof window !== 'undefined') window.cancelAnimationFrame(id); });
      this._rafs.clear();
      this._timers.forEach(function (id) { clearTimeout(id); clearInterval(id); });
      this._timers.clear();
      this._observers.forEach(function (o) { try { o.disconnect(); } catch (_e) {} });
      this._observers = [];
      this._unsubs.forEach(function (u) { try { u(); } catch (_e) {} });
      this._unsubs = [];
      if (this._abort) { try { this._abort.abort(); } catch (_e) {} this._abort = null; }
      this._bgCanvas = null;
      this._celebrationCanvas = null;
    }
  }

  const singleton = new CoreShellAndMapEngine();

  return {
    version: VERSION,
    agentId: AGENT_ID,
    namespace: 'window.OpenU.Wave8.CoreShellAndMap',
    chapterOrder: 'bottom_to_top',
    freeJumpEnabled: true,
    courses: MAP_DATA.courses,
    chapters: MAP_DATA.chapters,
    nodes: MAP_DATA.nodes,
    CoreShellAndMapEngine: CoreShellAndMapEngine,
    getEventBus: ensureEventBus,
    init: function (appContext) { return singleton.init(appContext); },
    mount: function (containerEl, params) { return singleton.mount(containerEl, params); },
    cleanup: function () { return singleton.cleanup(); },
    openNodeById: function (nodeId) {
      const n = singleton.courseModel.nodes.find(function (x) { return x.nodeId === nodeId; });
      const ch = n && singleton.courseModel.chapters.find(function (c) { return c.chapter === n.chapter; });
      if (n && ch) singleton.openNode(n, ch);
    },
    peekNodeById: function (nodeId) {
      const n = singleton.courseModel.nodes.find(function (x) { return x.nodeId === nodeId; });
      const ch = n && singleton.courseModel.chapters.find(function (c) { return c.chapter === n.chapter; });
      if (n && ch) singleton.peekNode(n, ch);
    },
    openSearchModal: function () { singleton.openSearchModal(); },
    setFilter: function (flt) { singleton.setFilter(flt); },
    setIso3dMode: function (flag) { singleton.setIso3dMode(flag); },
    scrollToNode: function (nodeId, smooth) { return singleton.scrollToNode(nodeId, smooth); },
    jumpToChapter: function (chNum, smooth) { return singleton.jumpToChapter(chNum, smooth); },
    switchCourse: function (courseId) { return singleton.switchCourse(courseId); },
    setNightMode: function (flag) { return singleton.setNightMode(flag); },
    triggerChapterCelebration: function (chNum) { return singleton.triggerChapterCelebration(chNum); },
    createInstance: function () { return new CoreShellAndMapEngine(); }
  };
});
