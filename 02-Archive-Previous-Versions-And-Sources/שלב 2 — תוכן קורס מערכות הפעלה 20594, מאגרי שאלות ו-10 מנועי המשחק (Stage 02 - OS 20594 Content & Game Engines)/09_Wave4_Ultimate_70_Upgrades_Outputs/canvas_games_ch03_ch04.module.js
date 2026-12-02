/**
 * OpenU Quest (20594) — Agent 07: 60FPS HTML5 Canvas 2D Game Engine (Chapters 3 & 4)
 * Improvements #33 to #37 — Zero Multiple-Choice Questions!
 * Module: canvas_games_ch03_ch04.module.js
 * Exposes: window.OpenU.CanvasGames34
 *
 * Game 03 (Chapter 3 Finale): MMU Address Factory & WSClock Tower Defense
 *   - Wave 1: The MMU & TLB Conveyor Factory (VPN p | Offset d, TLB Hit/Miss, PT1->PT2, Copy-On-Write)
 *   - Wave 2: The 8-Bit Aging Shift Machine (Counter >>= 1 | (R << 7), Evict min binary value)
 *   - Wave 3: WSClock Wheel Defense (8 frames wheel, virtual clock T, tau = 400, R/M bits & Schedule Disk Write)
 *
 * Game 04 (Chapter 4 Finale): Inode Dungeon & File-System Plumber
 *   - Wave 1: The /usr/ast/mbox Block Explorer (i-node #1 -> #6 -> #26 -> #60 + Direct/Single/Double Indirect)
 *   - Wave 2: FDT -> SFT -> Inode Pipe Welder (open, fork/dup2 shared SFT offset, Hard vs Symbolic Link)
 *   - Wave 3: fsck Disaster Recovery Bot (Orphan block, Duplicate block, Inode Link Count repair)
 */

(function (globalScope) {
  "use strict";

  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    play(kind) {
      if (this.muted) return;
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
        }
        if (this.ctx.state === "suspended") this.ctx.resume();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        if (kind === "hit") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(587.33, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          osc.start(now);
          osc.stop(now + 0.14);
        } else if (kind === "shift") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(330, now);
          osc.frequency.exponentialRampToValueAtTime(660, now + 0.09);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
          osc.start(now);
          osc.stop(now + 0.11);
        } else if (kind === "err") {
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(210, now);
          osc.frequency.linearRampToValueAtTime(130, now + 0.18);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.2);
        } else if (kind === "win") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.08);
          osc.frequency.setValueAtTime(783.99, now + 0.16);
          osc.frequency.setValueAtTime(1046.5, now + 0.24);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
          osc.start(now);
          osc.stop(now + 0.42);
        }
      } catch (e) {}
    }
  }

  class CanvasGames34Engine {
    constructor(opts = {}) {
      this.canvas = opts.canvas || null;
      this.ctx = this.canvas ? this.canvas.getContext("2d") : null;
      this.onStateChange = opts.onStateChange || function () {};
      this.sfx = new SoundFX();

      this.activeGame = "GAME_03"; // "GAME_03" or "GAME_04"
      this.activeWave = 1; // 1, 2, 3
      this.xp = 0;
      this.stars = { GAME_03: 0, GAME_04: 0 };
      this.waveDone = {
        GAME_03: { 1: false, 2: false, 3: false },
        GAME_04: { 1: false, 2: false, 3: false }
      };
      this.kernelLog = [
        "🚀 מנוע 60FPS Canvas 2D אותחל! בחרו פעולה בלוח הבקרה או הקישו ישירות על רכיבי ה-Canvas."
      ];

      this.particles = [];
      this.hitboxes = [];
      this.animFrameId = null;
      this.tickCount = 0;

      this.initGameStates();
      if (this.canvas) {
        this.bindCanvasEvents();
        this.startLoop();
      }
    }

    initGameStates() {
      // GAME 03 STATE
      this.g3 = {
        // Wave 1: MMU & TLB Conveyor
        w1Capsules: [
          {
            id: "CAP_1",
            vaHex: "0x00402A1C",
            op: "READ",
            pt1: "0x001",
            pt2: "0x002",
            vpn: "0x00402",
            offset: "0xA1C",
            inTlb: true,
            pfn: "Frame #14",
            isCow: false,
            stage: "CONVEYOR", // CONVEYOR -> SPLIT -> ROUTED
            x: 80
          },
          {
            id: "CAP_2",
            vaHex: "0x00807F04",
            op: "READ",
            pt1: "0x002",
            pt2: "0x007",
            vpn: "0x00807",
            offset: "0xF04",
            inTlb: false,
            pfn: "Frame #29",
            isCow: false,
            stage: "CONVEYOR",
            x: 80
          },
          {
            id: "CAP_3",
            vaHex: "0x00C03310",
            op: "WRITE (Shared R/O)",
            pt1: "0x003",
            pt2: "0x003",
            vpn: "0x00C03",
            offset: "0x310",
            inTlb: true,
            pfn: "Frame #41 -> COW #88",
            isCow: true,
            stage: "CONVEYOR",
            x: 80
          }
        ],
        w1Idx: 0,

        // Wave 2: 8-Bit Aging Shift Machine
        w2Tick: 1,
        w2ShiftedThisRound: false,
        w2EvictedCount: 0,
        w2Frames: [
          { frameId: 0, page: "Page #10", rBit: 1, reg: 0b10010000 }, // after shift -> 11001000 (200)
          { frameId: 1, page: "Page #24", rBit: 0, reg: 0b00100100 }, // after shift -> 00010010 (18) -> MIN!
          { frameId: 2, page: "Page #31", rBit: 1, reg: 0b01100000 }, // after shift -> 10110000 (176)
          { frameId: 3, page: "Page #45", rBit: 0, reg: 0b10100000 }  // after shift -> 01010000 (80)
        ],

        // Wave 3: WSClock Wheel Defense
        w3ClockT: 2200,
        w3Tau: 400,
        w3Hand: 0,
        w3HandAngle: 0,
        w3ReplacedCount: 0,
        w3IncomingPages: ["Page #91", "Page #92"],
        w3Slots: [
          { slot: 0, page: "P10", r: 1, m: 0, lastUsed: 2150, writeScheduled: false },
          { slot: 1, page: "P11", r: 0, m: 1, lastUsed: 1620, writeScheduled: false }, // age 580 > 400, M=1 -> Schedule write!
          { slot: 2, page: "P12", r: 0, m: 0, lastUsed: 1650, writeScheduled: false }, // age 550 > 400, M=0 -> Evict #1!
          { slot: 3, page: "P13", r: 1, m: 1, lastUsed: 2180, writeScheduled: false },
          { slot: 4, page: "P14", r: 0, m: 0, lastUsed: 1590, writeScheduled: false }, // age 610 > 400, M=0 -> Evict #2!
          { slot: 5, page: "P15", r: 0, m: 0, lastUsed: 2090, writeScheduled: false },
          { slot: 6, page: "P16", r: 1, m: 0, lastUsed: 2190, writeScheduled: false },
          { slot: 7, page: "P17", r: 0, m: 0, lastUsed: 2050, writeScheduled: false }
        ]
      };

      // GAME 04 STATE
      this.g4 = {
        // Wave 1: /usr/ast/mbox Block Explorer
        w1Step: 0, // 0..4
        w1HeadX: 70,
        w1HeadY: 95,
        w1TargetX: 70,
        w1TargetY: 95,
        w1StepsInfo: [
          "שלב 1/4: קראו את i-node #1 של ספריית השורש (/) כדי לאתר את בלוק הנתונים #19 שלה.",
          "שלב 2/4: בתוך בלוק #19 של (/), אתרו את הרשומה 'usr' וקפצו ל-i-node #6 -> בלוק #132.",
          "שלב 3/4: בתוך בלוק #132 של (/usr), אתרו את 'ast' וקפצו ל-i-node #26 -> בלוק #406.",
          "שלב 4/4: בתוך בלוק #406 של (/usr/ast), אתרו את 'mbox' (i-node #60) וחברו מצביעי Direct + Single/Double Indirect!"
        ],

        // Wave 2: FDT -> SFT -> Inode Pipe Welder
        w2Step: 0, // 0..4
        w2SharedOffset: 0,
        w2Inode42Links: 1,
        w2SymlinkCreated: false,

        // Wave 3: fsck Disaster Recovery Bot
        w3DroneX: 110,
        w3DroneY: 85,
        w3Fixes: {
          orphanBlock4: false,
          dupBlock6: false,
          inode12Links: false
        }
      };
    }

    log(msg) {
      this.kernelLog.unshift(msg);
      if (this.kernelLog.length > 30) this.kernelLog.pop();
      this.notifyUI();
    }

    addXp(pts) {
      this.xp += pts;
      this.stars.GAME_03 = Object.values(this.waveDone.GAME_03).filter(Boolean).length;
      this.stars.GAME_04 = Object.values(this.waveDone.GAME_04).filter(Boolean).length;
      this.notifyUI();
    }

    notifyUI() {
      if (typeof this.onStateChange === "function") {
        this.onStateChange(this.getSnapshot());
      }
      if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
        window.dispatchEvent(new CustomEvent("openu:canvas34_update", { detail: this.getSnapshot() }));
      }
    }

    getSnapshot() {
      return {
        activeGame: this.activeGame,
        activeWave: this.activeWave,
        xp: this.xp,
        stars: this.stars,
        waveDone: this.waveDone,
        kernelLog: this.kernelLog,
        g3: this.g3,
        g4: this.g4
      };
    }

    selectGameAndWave(gameId, waveNum) {
      this.activeGame = gameId;
      this.activeWave = waveNum;
      this.notifyUI();
    }

    spawnParticles(x, y, color) {
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16;
        const speed = 1.5 + Math.random() * 2.5;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 28,
          color
        });
      }
    }

    // =========================================================================
    // GAME 03 ACTIONS (Chapters 3: MMU, Aging, WSClock)
    // =========================================================================
    triggerG3Wave1Action(actionType) {
      const w1 = this.g3;
      const cap = w1.w1Capsules[w1.w1Idx];
      if (!cap) return;

      if (actionType === "SPLIT") {
        if (cap.stage !== "CONVEYOR") {
          this.log("ℹ️ הקפסולה כבר פוצלה ל-VPN ול-Offset! בחרו את מסלול הניתוב המתאים.");
          return;
        }
        cap.stage = "SPLIT";
        this.sfx.play("shift");
        this.spawnParticles(220, 110, "#0284c7");
        this.log(`🔪 [MMU Bit Splitter]: הכתובת ${cap.vaHex} פוצלה ל-VPN=${cap.vpn} (PT1=${cap.pt1}, PT2=${cap.pt2}) והיסט Offset=${cap.offset} שנשאר ללא שינוי!`);
        this.notifyUI();
        return;
      }

      if (cap.stage === "CONVEYOR") {
        this.sfx.play("err");
        this.log("⚠️ חובה לפצל תחילה את הכתובת הווירטואלית (Split VPN p | Offset d) בכניסה ל-MMU!");
        return;
      }

      if (actionType === "TLB_HIT") {
        if (cap.inTlb && !cap.isCow) {
          this.sfx.play("hit");
          this.spawnParticles(420, 85, "#059669");
          this.log(`⚡ [TLB Hit O(1)]: הדף ${cap.vpn} נמצא במטמון ה-TLB! מופה ישירות ל-${cap.pfn} + Offset ${cap.offset} באפס גישות לטבלת הדפים ב-RAM.`);
          this.advanceG3Wave1Capsule();
        } else if (cap.isCow) {
          this.sfx.play("err");
          this.log("⚠️ [Protection Trap]: הדף נמצא ב-TLB אך מסומן כ-Read-Only עבור שיתוף Copy-On-Write (COW)! ניסיון כתיבה מחייב טיפול ב-COW Page Fault.");
        } else {
          this.sfx.play("err");
          this.log(`❌ [TLB Miss!]: הדף ${cap.vpn} אינו נמצא ב-TLB! יש לנתב את הקפסולה דרך טבלת הדפים הדו-רמתית (PT1 → PT2).`);
        }
      } else if (actionType === "PT_WALK") {
        if (!cap.inTlb && !cap.isCow) {
          this.sfx.play("hit");
          this.spawnParticles(420, 165, "#4f46e5");
          this.log(`🧭 [2-Level Page Walk]: בגלל TLB Miss, ה-MMU ניגש ל-PT1[${cap.pt1}] ➔ PT2[${cap.pt2}], שלף את ${cap.pfn} ועדכן את ה-TLB!`);
          this.advanceG3Wave1Capsule();
        } else {
          this.sfx.play("err");
          this.log("⚠️ קפסולה זו נמצאת ב-TLB (או דורשת טיפול ב-COW) — אין צורך ב-Page Walk איטי בזיכרון!");
        }
      } else if (actionType === "COW_FAULT") {
        if (cap.isCow) {
          this.sfx.play("win");
          this.spawnParticles(460, 225, "#7c3aed");
          this.log(`🧬 [Copy-On-Write Resolved]: הקרנל תפס את ה-Page Fault על הכתיבה, הקצה מסגרת חדשה (#88), העתיק את התוכן ועדכן את ה-PTE להרשאת R/W!`);
          this.advanceG3Wave1Capsule();
        } else {
          this.sfx.play("err");
          this.log("⚠️ פעולה זו היא קריאה (READ) רגילה ואינה מעוררת חריגת Copy-On-Write!");
        }
      }
      this.notifyUI();
    }

    advanceG3Wave1Capsule() {
      this.g3.w1Idx += 1;
      if (this.g3.w1Idx >= this.g3.w1Capsules.length) {
        this.g3.w1Idx = 0;
        this.g3.w1Capsules.forEach((c) => {
          c.stage = "CONVEYOR";
        });
        if (!this.waveDone.GAME_03[1]) {
          this.waveDone.GAME_03[1] = true;
          this.addXp(100);
          this.sfx.play("win");
          this.log("🏆 [Game 03 • Wave 1 הושלם! +100 XP]: כל 3 קפסולות הכתובות תורגמו בהצלחה ב-MMU! עוברים לשלב 2 (8-Bit Aging).");
        }
      }
    }

    triggerG3Wave2Action(actionType, frameIdx) {
      const g3 = this.g3;
      if (actionType === "SHIFT_RIGHT") {
        if (g3.w2ShiftedThisRound) {
          this.log("ℹ️ כבר ביצעתם Shift Right במחזור השעון הנוכחי! כעת הקישו על המסגרת בעלת הערך הבינארי הקטן ביותר כדי לפנותה.");
          return;
        }
        g3.w2Frames.forEach((f) => {
          f.reg = ((f.reg >> 1) | (f.rBit << 7)) & 0xff;
          f.rBit = 0;
        });
        g3.w2ShiftedThisRound = true;
        this.sfx.play("shift");
        this.spawnParticles(320, 120, "#4f46e5");
        this.log("🕹️ [Aging Shift >> 1]: כל אוגרי ה-8-ביט הוזזו ימינה בסיבית אחת, וביט ה-R הנוכחי הוזרק ל-MSB השמאלי (Bit 7)! בחרו את המסגרת המינימלית לפינוי.");
        this.notifyUI();
        return;
      }

      if (actionType === "EVICT_FRAME") {
        if (!g3.w2ShiftedThisRound) {
          this.sfx.play("err");
          this.log("⚠️ משכו קודם במנוף ה-Shift Right (>> 1) כדי לעדכן את אוגרי ה-Aging עם ביטי ה-R של תקתוק השעון הנוכחי!");
          return;
        }
        const minVal = Math.min(...g3.w2Frames.map((f) => f.reg));
        const chosen = g3.w2Frames[frameIdx];
        if (!chosen) return;

        if (chosen.reg === minVal) {
          this.sfx.play("hit");
          this.spawnParticles(320, 75 + frameIdx * 48, "#059669");
          const oldBin = chosen.reg.toString(2).padStart(8, "0");
          g3.w2EvictedCount += 1;
          chosen.page = `Page #${50 + g3.w2EvictedCount}`;
          chosen.reg = 0b10000000;
          g3.w2Frames[0].rBit = 1;
          g3.w2Frames[1].rBit = 1;
          g3.w2Frames[2].rBit = 0;
          g3.w2Frames[3].rBit = 0;
          g3.w2ShiftedThisRound = false;
          g3.w2Tick += 1;
          this.log(`✔️ [Aging Eviction]: פיניתם בצדק את מסגרת #${frameIdx} עם הערך המינימלי ${oldBin} (${minVal})!`);

          if (g3.w2EvictedCount >= 2 && !this.waveDone.GAME_03[2]) {
            this.waveDone.GAME_03[2] = true;
            this.addXp(100);
            this.sfx.play("win");
            this.log("🏆 [Game 03 • Wave 2 הושלם! +100 XP]: שלטתם במכונת ה-Aging בת 8 הסיביות! עוברים לשלב 3 (WSClock Wheel).");
          }
        } else {
          this.sfx.play("err");
          this.log(`❌ שגיאת אלגוריתם Aging: למסגרת #${frameIdx} יש ערך ${chosen.reg}, אך קיימת מסגרת עם ערך קטן יותר (${minVal})!`);
        }
        this.notifyUI();
      }
    }

    triggerG3Wave3Action(actionType) {
      const g3 = this.g3;
      const slot = g3.w3Slots[g3.w3Hand];
      const age = g3.w3ClockT - slot.lastUsed;

      if (actionType === "CLEAR_R_ADVANCE") {
        if (slot.r === 1) {
          slot.r = 0;
          slot.lastUsed = g3.w3ClockT;
          this.sfx.play("shift");
          this.spawnParticles(320, 150, "#0284c7");
          this.log(`🔄 [WSClock Slot #${slot.slot}]: מכיוון ש-R=1, הדף שייך ל-Working Set! איפסנו R←0, עדכנו lastUsed=${g3.w3ClockT} וקידמנו את המחוג.`);
          g3.w3Hand = (g3.w3Hand + 1) % 8;
        } else {
          this.sfx.play("err");
          this.log(`⚠️ במסגרת #${slot.slot} ביט ה-R כבר שווה ל-0 (גיל הדף הוא ${age} > τ=${g3.w3Tau})!`);
        }
      } else if (actionType === "SCHEDULE_WRITE_ADVANCE") {
        if (slot.r === 0 && age > g3.w3Tau && slot.m === 1) {
          slot.writeScheduled = true;
          slot.m = 0;
          this.sfx.play("hit");
          this.spawnParticles(320, 150, "#f59e0b");
          this.log(`💾 [WSClock Slot #${slot.slot}]: R=0 והגיל (${age}) > τ (${g3.w3Tau}), אך הדף מלוכלך (M=1)! תזמנו כתיבה אסינכרונית לדיסק והמשכנו מיד למסגרת הבאה ללא חסימת תהליך!`);
          g3.w3Hand = (g3.w3Hand + 1) % 8;
        } else {
          this.sfx.play("err");
          this.log(`⚠️ תזמון כתיבה לדיסק מתבצע רק כאשר R=0, גיל > τ (${g3.w3Tau}) ו-M=1!`);
        }
      } else if (actionType === "EVICT_AND_REPLACE") {
        if (slot.r === 0 && age > g3.w3Tau && slot.m === 0) {
          const newPage = g3.w3IncomingPages[g3.w3ReplacedCount] || "Page #99";
          const oldPage = slot.page;
          slot.page = newPage;
          slot.r = 1;
          slot.m = 0;
          slot.lastUsed = g3.w3ClockT;
          g3.w3ReplacedCount += 1;
          this.sfx.play("hit");
          this.spawnParticles(320, 150, "#059669");
          this.log(`🚀 [WSClock Replacement]: מסגרת #${slot.slot} (${oldPage}, R=0, גיל=${age} > τ, M=0 נקייה) פונתה מיידית והוחלפה ב-${newPage}!`);
          g3.w3Hand = (g3.w3Hand + 1) % 8;

          if (g3.w3ReplacedCount >= 2 && !this.waveDone.GAME_03[3]) {
            this.waveDone.GAME_03[3] = true;
            this.addXp(100);
            this.sfx.play("win");
            this.log("🏆 [Game 03 הושלם במלואו! 3/3 כוכבים ⭐]: בלמתם Thrashing בגלגל ה-WSClock!");
          }
        } else {
          this.sfx.play("err");
          this.log(`❌ אסור לפנות את מסגרת #${slot.slot} כעת! בדקו: R=${slot.r}, גיל=${age} מול τ=${g3.w3Tau}, וביט M=${slot.m}.`);
        }
      }
      this.notifyUI();
    }

    // =========================================================================
    // GAME 04 ACTIONS (Chapter 4: Inode Explorer, FDT->SFT->Inode, fsck Bot)
    // =========================================================================
    triggerG4Wave1Step(stepIndex) {
      const g4 = this.g4;
      if (stepIndex !== g4.w1Step + 1) {
        this.sfx.play("err");
        this.log(`⚠️ בפענוח נתיב ב-UNIX חייבים להתקדם לפי הסדר ההיררכי! בצעו כעת את שלב ${g4.w1Step + 1}.`);
        return;
      }
      g4.w1Step = stepIndex;
      this.sfx.play("hit");

      if (stepIndex === 1) {
        g4.w1TargetX = 160;
        g4.w1TargetY = 120;
        this.spawnParticles(160, 120, "#0284c7");
        this.log("📍 [Step 1]: הקרנל קרא את i-node #1 (קבוע כ-Root /) וניגש לבלוק הנתונים #19 המכיל את טבלת השמות של (/).");
      } else if (stepIndex === 2) {
        g4.w1TargetX = 290;
        g4.w1TargetY = 120;
        this.spawnParticles(290, 120, "#4f46e5");
        this.log("📂 [Step 2]: בבלוק #19 נמצא הזוג ('usr', i-node #6). ראש הקריאה קפץ ל-i-node #6 ופתח את בלוק הספרייה #132 של /usr!");
      } else if (stepIndex === 3) {
        g4.w1TargetX = 420;
        g4.w1TargetY = 120;
        this.spawnParticles(420, 120, "#7c3aed");
        this.log("📂 [Step 3]: בבלוק #132 נמצא הזוג ('ast', i-node #26). ראש הקריאה קפץ ל-i-node #26 ופתח את בלוק #406 של /usr/ast!");
      } else if (stepIndex === 4) {
        g4.w1TargetX = 540;
        g4.w1TargetY = 160;
        this.spawnParticles(540, 160, "#059669");
        this.log("📬 [Step 4]: בבלוק #406 אותר 'mbox' -> i-node #60! עץ המצביעים (12 Direct -> Single Indirect -> Double Indirect) חובר לקריאת קובץ ענק!");
        if (!this.waveDone.GAME_04[1]) {
          this.waveDone.GAME_04[1] = true;
          this.addXp(100);
          this.sfx.play("win");
          this.log("🏆 [Game 04 • Wave 1 הושלם! +100 XP]: השלמתם את מסלול החיפוש של /usr/ast/mbox!");
        }
      }
      this.notifyUI();
    }

    triggerG4Wave2Action(act) {
      const g4 = this.g4;
      if (act === "WELD_OPEN") {
        g4.w2Step = Math.max(g4.w2Step, 1);
        this.sfx.play("hit");
        this.spawnParticles(210, 110, "#0284c7");
        this.log("🔧 [open('log.txt')]: נוצרה רשומה חדשה ב-SFT[0] (עם Offset=0) המצביעה ל-Inode #42, ו-P1.FDT[3] חובר אליה!");
      } else if (act === "WELD_FORK_DUP2") {
        if (g4.w2Step < 1) {
          this.sfx.play("err");
          this.log("⚠️ בצעו קודם open() בתהליך האב P1!");
          return;
        }
        g4.w2Step = Math.max(g4.w2Step, 2);
        this.sfx.play("hit");
        this.spawnParticles(320, 145, "#4f46e5");
        this.log("🔀 [fork() + dup2(3,4)]: תהליך הבן P2 ירש מצביע לאותה כניסה בדיוק SFT[0] בקרנל! מונה הייחוסים ב-SFT[0] עלה ל-2.");
      } else if (act === "SIM_SHARED_READ") {
        if (g4.w2Step < 2) {
          this.sfx.play("err");
          this.log("⚠️ חברו קודם את צינורות ה-fork/dup2 בין P1 ו-P2 ל-SFT[0]!");
          return;
        }
        g4.w2Step = Math.max(g4.w2Step, 3);
        g4.w2SharedOffset += 1024;
        this.sfx.play("shift");
        this.spawnParticles(320, 115, "#f59e0b");
        this.log(`📖 [Shared Offset Proof]: קריאת read(3, 1024) ב-P1 קידמה את ה-Offset בתוך SFT[0] ל-${g4.w2SharedOffset} — ולכן הקריאה הבאה של הבן P2 תתחיל אוטומטית מהיסט ${g4.w2SharedOffset}!`);
      } else if (act === "WELD_LINKS") {
        if (g4.w2Step < 3) {
          this.sfx.play("err");
          this.log("⚠️ השלימו תחילה את שלבי FDT -> SFT -> Inode והדגמת ה-Offset המשותף!");
          return;
        }
        g4.w2Step = 4;
        g4.w2Inode42Links = 2;
        g4.w2SymlinkCreated = true;
        this.spawnParticles(500, 160, "#059669");
        this.log("🔗 [Hard vs Symbolic Link]: הקישור הקשיח (Hard Link) חובר ישירות ל-Inode #42 והעלה את LinkCount=2; הקישור הסימבולי קיבל Inode נפרד (#99) השומר מחרוזת נתיב!");
        if (!this.waveDone.GAME_04[2]) {
          this.waveDone.GAME_04[2] = true;
          this.addXp(100);
          this.sfx.play("win");
          this.log("🏆 [Game 04 • Wave 2 הושלם! +100 XP]: כל צינורות ה-FDT/SFT/Inode רותכו בהצלחה!");
        }
      }
      this.notifyUI();
    }

    triggerG4Wave3Fix(fixId) {
      const f = this.g4.w3Fixes;
      if (fixId === "FIX_ORPHAN_4") {
        f.orphanBlock4 = true;
        this.g4.w3DroneX = 240;
        this.sfx.play("hit");
        this.spawnParticles(240, 120, "#0284c7");
        this.log("🛠️ [fsck Block #4]: תוקן בלוק יתום (Orphan Block)! בלוק #4 היה מסומן כ-0 בשימוש וגם 0 בפנויים — הוחזר למפת הסיביות הפנויים (Free=1) למניעת דליפת שטח דיסק.");
      } else if (fixId === "FIX_DUP_6") {
        f.dupBlock6 = true;
        this.g4.w3DroneX = 370;
        this.sfx.play("hit");
        this.spawnParticles(370, 120, "#4f46e5");
        this.log("🧬 [fsck Block #6]: תוקן בלוק משוכפל (Duplicate Block)! בלוק #6 הופיע ב-2 Inodes שונים (InUse=2) — הוקצה בלוק פנוי חדש (#7) והתוכן הועתק אליו.");
      } else if (fixId === "FIX_LINK_12") {
        f.inode12Links = true;
        this.g4.w3DroneX = 500;
        this.sfx.play("hit");
        this.spawnParticles(500, 180, "#059669");
        this.log("🔢 [fsck Inode #12]: מונה הקישורים ב-Inode היה 1 למרות ש-3 רשומות ספרייה מצביעות אליו! עודכן ל-LinkCount = 3 כדי למנוע מחיקת קובץ חי בעת unlink בודד.");
      }

      if (f.orphanBlock4 && f.dupBlock6 && f.inode12Links && !this.waveDone.GAME_04[3]) {
        this.waveDone.GAME_04[3] = true;
        this.addXp(100);
        this.sfx.play("win");
        this.log("🏆 [Game 04 הושלם במלואו! 3/3 כוכבים ⭐]: רחפן ה-fsck שיקם את מערכת הקבצים ב-100%!");
      }
      this.notifyUI();
    }

    // =========================================================================
    // 60FPS CANVAS RENDERING & HITBOX LOOP
    // =========================================================================
    bindCanvasEvents() {
      const handlePointer = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const x = (clientX - rect.left) * scaleX;
        const y = (clientY - rect.top) * scaleY;

        for (const hb of this.hitboxes) {
          if (x >= hb.x && x <= hb.x + hb.w && y >= hb.y && y <= hb.y + hb.h) {
            if (typeof hb.onClick === "function") hb.onClick();
            break;
          }
        }
      };
      this.canvas.addEventListener("click", handlePointer);
    }

    startLoop() {
      const step = () => {
        this.tickCount += 1;
        this.renderFrame();
        this.animFrameId = requestAnimationFrame(step);
      };
      this.animFrameId = requestAnimationFrame(step);
    }

    renderFrame() {
      if (!this.ctx || !this.canvas) return;
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;
      this.hitboxes = [];

      // Strictly #ffffff White Simulation Background
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, W, H);

      // Subtle grid lines
      ctx.strokeStyle = "#f1f5f9";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 0; gy < H; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      if (this.activeGame === "GAME_03") {
        if (this.activeWave === 1) this.drawG3W1(ctx, W, H);
        else if (this.activeWave === 2) this.drawG3W2(ctx, W, H);
        else this.drawG3W3(ctx, W, H);
      } else {
        if (this.activeWave === 1) this.drawG4W1(ctx, W, H);
        else if (this.activeWave === 2) this.drawG4W2(ctx, W, H);
        else this.drawG4W3(ctx, W, H);
      }

      // Update & draw particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.5, p.life / 6), 0, Math.PI * 2);
        ctx.fill();
        if (p.life <= 0) this.particles.splice(i, 1);
      }
    }

    drawRoundBox(ctx, x, y, w, h, r, fill, stroke, lineW = 1.5) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineW;
        ctx.stroke();
      }
    }

    drawG3W1(ctx, W, H) {
      const cap = this.g3.w1Capsules[this.g3.w1Idx];
      // Title banner
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 14px Heebo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(`שלב 1: מפעל ה-MMU וה-TLB (קפסולה ${this.g3.w1Idx + 1}/3) — הקישו על תחנות ה-MMU`, W - 16, 26);

      // Animated Conveyor Belt
      this.drawRoundBox(ctx, 20, 75, 175, 70, 12, "#f0f9ff", "#0284c7", 2);
      ctx.fillStyle = "#0369a1";
      ctx.font = "700 11px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText(cap.vaHex, 107, 100);
      ctx.fillStyle = cap.isCow ? "#be123c" : "#0f172a";
      ctx.fillText(`OP: ${cap.op}`, 107, 118);
      ctx.fillStyle = "#0284c7";
      ctx.font = "700 10px Heebo, sans-serif";
      ctx.fillText("1. הקש לפיצול ביטים (Split)", 107, 136);
      this.hitboxes.push({ x: 20, y: 75, w: 175, h: 70, onClick: () => this.triggerG3Wave1Action("SPLIT") });

      // Splitter Box
      const isSplit = cap.stage === "SPLIT";
      this.drawRoundBox(ctx, 215, 65, 145, 90, 12, isSplit ? "#eef2ff" : "#f8fafc", "#4f46e5", 2);
      ctx.fillStyle = "#3730a3";
      ctx.font = "800 11px JetBrains Mono, monospace";
      ctx.fillText("MMU Bit Splitter", 287, 86);
      ctx.font = "600 10px JetBrains Mono, monospace";
      ctx.fillStyle = "#1e293b";
      ctx.fillText(isSplit ? `VPN: ${cap.vpn}` : "VPN p: [ ? ]", 287, 106);
      ctx.fillText(isSplit ? `PT1:${cap.pt1} PT2:${cap.pt2}` : "PT1 | PT2: [ ? ]", 287, 122);
      ctx.fillText(isSplit ? `Offset: ${cap.offset}` : "Offset d: [ ? ]", 287, 138);

      // 3 Target Lanes on Right: TLB Hit, PT1->PT2 Walk, COW Handler
      // Lane A: TLB
      this.drawRoundBox(ctx, 385, 42, 235, 56, 10, "#ecfdf5", "#059669", 2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 12px Heebo, sans-serif";
      ctx.fillText("⚡ 2A. מטמון TLB מהיר (Hit)", 502, 64);
      ctx.font = "600 10px JetBrains Mono, monospace";
      ctx.fillText("VPN in TLB: 0x00402, 0x00C03(R/O)", 502, 84);
      this.hitboxes.push({ x: 385, y: 42, w: 235, h: 56, onClick: () => this.triggerG3Wave1Action("TLB_HIT") });

      // Lane B: 2-Level Page Table
      this.drawRoundBox(ctx, 385, 110, 235, 56, 10, "#eff6ff", "#2563eb", 2);
      ctx.fillStyle = "#1e40af";
      ctx.font = "800 12px Heebo, sans-serif";
      ctx.fillText("🧭 2B. טבלת דפים PT1 → PT2 (Miss)", 502, 132);
      ctx.font = "600 10px JetBrains Mono, monospace";
      ctx.fillText(`Walk on Miss -> ${cap.pfn}`, 502, 152);
      this.hitboxes.push({ x: 385, y: 110, w: 235, h: 56, onClick: () => this.triggerG3Wave1Action("PT_WALK") });

      // Lane C: Copy-On-Write Trap
      this.drawRoundBox(ctx, 385, 178, 235, 56, 10, "#f5f3ff", "#7c3aed", 2);
      ctx.fillStyle = "#5b21b6";
      ctx.font = "800 12px Heebo, sans-serif";
      ctx.fillText("🧬 2C. מלכודת Copy-On-Write", 502, 200);
      ctx.font = "600 10px JetBrains Mono, monospace";
      ctx.fillText("Write to R/O Shared -> Clone Frame", 502, 220);
      this.hitboxes.push({ x: 385, y: 178, w: 235, h: 56, onClick: () => this.triggerG3Wave1Action("COW_FAULT") });
    }

    drawG3W2(ctx, W, H) {
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 14px Heebo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(`שלב 2: מכונת ההזדקנות (8-Bit Aging) — תקתוק שעון #${this.g3.w2Tick} (הזז >> 1 והקש על המינימלי)`, W - 16, 26);

      // Shift Right Lever Button on Canvas
      this.drawRoundBox(ctx, 20, 42, 150, 195, 14, this.g3.w2ShiftedThisRound ? "#ecfdf5" : "#eef2ff", "#4f46e5", 2);
      ctx.fillStyle = "#3730a3";
      ctx.font = "800 13px Heebo, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("🕹️ מנוף הזזה", 95, 85);
      ctx.font = "700 11px JetBrains Mono, monospace";
      ctx.fillText("Counter >>= 1", 95, 112);
      ctx.fillText("MSB |= (R << 7)", 95, 132);
      ctx.fillStyle = this.g3.w2ShiftedThisRound ? "#059669" : "#4f46e5";
      ctx.font = "800 11px Heebo, sans-serif";
      ctx.fillText(this.g3.w2ShiftedThisRound ? "✔️ הוזז! בחר מסגרת" : "הקש לביצוע Shift!", 95, 175);
      this.hitboxes.push({ x: 20, y: 42, w: 150, h: 195, onClick: () => this.triggerG3Wave2Action("SHIFT_RIGHT") });

      // 4 RAM Frames with 8-bit LED Registers
      this.g3.w2Frames.forEach((f, idx) => {
        const y = 42 + idx * 50;
        const binStr = f.reg.toString(2).padStart(8, "0");
        this.drawRoundBox(ctx, 185, y, 435, 42, 10, "#f8fafc", "#0284c7", 1.5);
        ctx.fillStyle = "#0f172a";
        ctx.font = "700 11px JetBrains Mono, monospace";
        ctx.textAlign = "left";
        ctx.fillText(`F${f.frameId} (${f.page}) | R=${f.rBit}`, 195, y + 25);

        // Draw 8 bit boxes
        for (let b = 0; b < 8; b++) {
          const bitChar = binStr[b];
          const bx = 345 + b * 22;
          this.drawRoundBox(ctx, bx, y + 8, 19, 26, 4, bitChar === "1" ? "#0284c7" : "#ffffff", "#94a3b8", 1);
          ctx.fillStyle = bitChar === "1" ? "#ffffff" : "#475569";
          ctx.font = "700 11px JetBrains Mono, monospace";
          ctx.textAlign = "center";
          ctx.fillText(bitChar, bx + 9.5, y + 25);
        }

        ctx.fillStyle = "#334155";
        ctx.font = "800 11px JetBrains Mono, monospace";
        ctx.textAlign = "right";
        ctx.fillText(`=${f.reg}`, 610, y + 25);

        this.hitboxes.push({
          x: 185,
          y,
          w: 435,
          h: 42,
          onClick: () => this.triggerG3Wave2Action("EVICT_FRAME", idx)
        });
      });
    }

    drawG3W3(ctx, W, H) {
      const g3 = this.g3;
      const currSlot = g3.w3Slots[g3.w3Hand];
      const age = g3.w3ClockT - currSlot.lastUsed;

      ctx.fillStyle = "#0f172a";
      ctx.font = "800 13px Heebo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(`שלב 3: גלגל WSClock — זמן T=${g3.w3ClockT}, סף τ=${g3.w3Tau} (הוחלפו: ${g3.w3ReplacedCount}/2)`, W - 16, 24);

      const cx = 175;
      const cy = 142;
      const rad = 82;

      // Center hub
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fillStyle = "#f1f5f9";
      ctx.fill();
      ctx.strokeStyle = "#4f46e5";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Rotating Clock Hand pointing to g3.w3Hand
      const targetAngle = (g3.w3Hand * Math.PI * 2) / 8 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(targetAngle) * (rad - 18), cy + Math.sin(targetAngle) * (rad - 18));
      ctx.strokeStyle = "#e11d48";
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // 8 Slots around the wheel
      g3.w3Slots.forEach((s, idx) => {
        const ang = (idx * Math.PI * 2) / 8 - Math.PI / 2;
        const sx = cx + Math.cos(ang) * rad;
        const sy = cy + Math.sin(ang) * rad;
        const isPointed = idx === g3.w3Hand;
        this.drawRoundBox(
          ctx,
          sx - 28,
          sy - 17,
          56,
          34,
          8,
          isPointed ? "#fef2f2" : s.r === 1 ? "#ecfdf5" : "#f0f9ff",
          isPointed ? "#e11d48" : s.r === 1 ? "#059669" : "#0284c7",
          isPointed ? 2.5 : 1.5
        );
        ctx.fillStyle = "#0f172a";
        ctx.font = "800 10px JetBrains Mono, monospace";
        ctx.textAlign = "center";
        ctx.fillText(`${s.page}`, sx, sy - 2);
        ctx.font = "600 9px JetBrains Mono, monospace";
        ctx.fillText(`R${s.r} M${s.m}`, sx, sy + 11);
      });

      // Inspector & Action Buttons on the Right
      this.drawRoundBox(ctx, 315, 38, 305, 64, 10, "#f8fafc", "#94a3b8", 1.5);
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 12px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText(`Pointed Slot #${currSlot.slot} (${currSlot.page})`, 467, 58);
      ctx.font = "700 11px JetBrains Mono, monospace";
      ctx.fillStyle = age > g3.w3Tau ? "#be123c" : "#059669";
      ctx.fillText(`R=${currSlot.r} | M=${currSlot.m} | Age=${age} (tau=${g3.w3Tau})`, 467, 78);
      ctx.fillStyle = "#475569";
      ctx.font = "600 10px Heebo, sans-serif";
      ctx.fillText(age > g3.w3Tau ? "הגיל גדול מ-τ (מחוץ ל-Working Set)" : "בתוך ה-Working Set", 467, 95);

      const btns = [
        { label: "🔄 R=1: אפס R←0 וקדם מחוג", act: "CLEAR_R_ADVANCE", y: 112, bg: "#f0f9ff", border: "#0284c7", fg: "#0369a1" },
        { label: "💾 R=0, גיל>τ, M=1: תזמן כתיבה לדיסק", act: "SCHEDULE_WRITE_ADVANCE", y: 156, bg: "#fffbeb", border: "#d97706", fg: "#92400e" },
        { label: "🚀 R=0, גיל>τ, M=0: החלף דף מיד!", act: "EVICT_AND_REPLACE", y: 200, bg: "#ecfdf5", border: "#059669", fg: "#065f46" }
      ];
      btns.forEach((b) => {
        this.drawRoundBox(ctx, 315, b.y, 305, 36, 9, b.bg, b.border, 1.8);
        ctx.fillStyle = b.fg;
        ctx.font = "800 11px Heebo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(b.label, 467, b.y + 22);
        this.hitboxes.push({ x: 315, y: b.y, w: 305, h: 36, onClick: () => this.triggerG3Wave3Action(b.act) });
      });
    }

    drawG4W1(ctx, W, H) {
      const g4 = this.g4;
      g4.w1HeadX += (g4.w1TargetX - g4.w1HeadX) * 0.15;
      g4.w1HeadY += (g4.w1TargetY - g4.w1HeadY) * 0.15;

      ctx.fillStyle = "#0f172a";
      ctx.font = "800 13px Heebo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("משחק 4 • שלב 1: סייר הבלוקים וה-Inodes עבור הנתיב /usr/ast/mbox", W - 16, 24);

      const nodes = [
        { step: 1, x: 20, y: 65, w: 130, h: 110, title: "1. Root (/)", sub1: "i-node #1", sub2: "Data Block #19", done: g4.w1Step >= 1 },
        { step: 2, x: 165, y: 65, w: 130, h: 110, title: "2. /usr", sub1: "i-node #6", sub2: "Data Block #132", done: g4.w1Step >= 2 },
        { step: 3, x: 310, y: 65, w: 130, h: 110, title: "3. /usr/ast", sub1: "i-node #26", sub2: "Data Block #406", done: g4.w1Step >= 3 },
        { step: 4, x: 455, y: 65, w: 165, h: 110, title: "4. mbox (i-node #60)", sub1: "Direct + 1x/2x Indirect", sub2: "Large Offset Ready!", done: g4.w1Step >= 4 }
      ];

      nodes.forEach((n) => {
        this.drawRoundBox(
          ctx,
          n.x,
          n.y,
          n.w,
          n.h,
          12,
          n.done ? "#ecfdf5" : "#f0f9ff",
          n.done ? "#059669" : "#0284c7",
          2
        );
        ctx.fillStyle = n.done ? "#065f46" : "#0369a1";
        ctx.font = "800 12px JetBrains Mono, monospace";
        ctx.textAlign = "center";
        ctx.fillText(n.title, n.x + n.w / 2, n.y + 30);
        ctx.fillStyle = "#1e293b";
        ctx.font = "700 11px JetBrains Mono, monospace";
        ctx.fillText(n.sub1, n.x + n.w / 2, n.y + 56);
        ctx.fillText(n.sub2, n.x + n.w / 2, n.y + 78);
        ctx.fillStyle = n.done ? "#059669" : "#0284c7";
        ctx.font = "800 10px Heebo, sans-serif";
        ctx.fillText(n.done ? "✔️ פוענח בדיסק" : "👆 הקש לקריאת Inode", n.x + n.w / 2, n.y + 98);
        this.hitboxes.push({ x: n.x, y: n.y, w: n.w, h: n.h, onClick: () => this.triggerG4Wave1Step(n.step) });
      });

      // Animated Read Head Drone
      ctx.beginPath();
      ctx.arc(g4.w1HeadX, 46, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#e11d48";
      ctx.fill();

      // Instruction footer on Canvas
      this.drawRoundBox(ctx, 20, 190, 600, 44, 10, "#f8fafc", "#cbd5e1", 1.5);
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 12px Heebo, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        g4.w1StepsInfo[Math.min(3, g4.w1Step)] || "✔️ כל 4 צעדי הפענוח של /usr/ast/mbox הושלמו!",
        320,
        217
      );
    }

    drawG4W2(ctx, W, H) {
      const g4 = this.g4;
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 13px Heebo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("משחק 4 • שלב 2: רתך הצינורות FDT → SFT (Offset משותף!) → Inode", W - 16, 24);

      // Left Column: Process FDTs
      this.drawRoundBox(ctx, 20, 42, 165, 68, 10, "#f0f9ff", "#0284c7", 2);
      ctx.fillStyle = "#0369a1";
      ctx.font = "800 11px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText("Parent P1 FDT[3]", 102, 68);
      ctx.font = "700 10px Heebo, sans-serif";
      ctx.fillText("1. הקש ל-open('log')", 102, 92);
      this.hitboxes.push({ x: 20, y: 42, w: 165, h: 68, onClick: () => this.triggerG4Wave2Action("WELD_OPEN") });

      this.drawRoundBox(ctx, 20, 125, 165, 68, 10, "#eef2ff", "#4f46e5", 2);
      ctx.fillStyle = "#3730a3";
      ctx.font = "800 11px JetBrains Mono, monospace";
      ctx.fillText("Child P2 FDT[3,4]", 102, 151);
      ctx.font = "700 10px Heebo, sans-serif";
      ctx.fillText("2. הקש ל-fork() + dup2", 102, 175);
      this.hitboxes.push({ x: 20, y: 125, w: 165, h: 68, onClick: () => this.triggerG4Wave2Action("WELD_FORK_DUP2") });

      // Middle Column: Kernel SFT
      this.drawRoundBox(ctx, 235, 68, 175, 100, 12, "#fffbeb", "#d97706", 2);
      ctx.fillStyle = "#92400e";
      ctx.font = "800 12px JetBrains Mono, monospace";
      ctx.fillText("Kernel SFT[0]", 322, 94);
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 12px JetBrains Mono, monospace";
      ctx.fillText(`Offset = ${g4.w2SharedOffset}`, 322, 118);
      ctx.fillStyle = "#b45309";
      ctx.font = "700 10px Heebo, sans-serif";
      ctx.fillText("3. הקש ל-read(1024)", 322, 146);
      this.hitboxes.push({ x: 235, y: 68, w: 175, h: 100, onClick: () => this.triggerG4Wave2Action("SIM_SHARED_READ") });

      // Right Column: Inode Table
      this.drawRoundBox(ctx, 455, 52, 165, 132, 12, "#ecfdf5", "#059669", 2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 12px JetBrains Mono, monospace";
      ctx.fillText("Inode #42 (log.txt)", 537, 78);
      ctx.fillStyle = "#0f172a";
      ctx.fillText(`LinkCount = ${g4.w2Inode42Links}`, 537, 102);
      ctx.font = "700 10px JetBrains Mono, monospace";
      ctx.fillText(g4.w2SymlinkCreated ? "+ SymLink Inode #99" : "No SymLink Yet", 537, 124);
      ctx.fillStyle = "#047857";
      ctx.font = "800 10px Heebo, sans-serif";
      ctx.fillText("4. הקש ל-Hard/Sym Link", 537, 158);
      this.hitboxes.push({ x: 455, y: 52, w: 165, h: 132, onClick: () => this.triggerG4Wave2Action("WELD_LINKS") });

      // Animated Welded Pipes
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 3;
      if (g4.w2Step >= 1) {
        ctx.beginPath();
        ctx.moveTo(185, 76);
        ctx.lineTo(235, 105);
        ctx.moveTo(410, 115);
        ctx.lineTo(455, 115);
        ctx.stroke();
      }
      if (g4.w2Step >= 2) {
        ctx.strokeStyle = "#4f46e5";
        ctx.beginPath();
        ctx.moveTo(185, 158);
        ctx.lineTo(235, 130);
        ctx.stroke();
      }
    }

    drawG4W3(ctx, W, H) {
      const f = this.g4.w3Fixes;
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 13px Heebo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("משחק 4 • שלב 3: רחפן ההתאוששות מאסון (fsck Disaster Recovery Bot)", W - 16, 24);

      const cards = [
        {
          id: "FIX_ORPHAN_4",
          x: 20,
          y: 52,
          w: 190,
          h: 165,
          title: "Block #4 (Orphan)",
          state: f.orphanBlock4 ? "InUse=0 | Free=1 ✓" : "InUse=0 | Free=0 ❌",
          desc: "בלוק חסר/יתום שאינו משויך לקובץ ואינו ברשימת הפנויים",
          done: f.orphanBlock4
        },
        {
          id: "FIX_DUP_6",
          x: 225,
          y: 52,
          w: 190,
          h: 165,
          title: "Block #6 (Duplicate)",
          state: f.dupBlock6 ? "InUse=1 | Cloned #7 ✓" : "InUse=2 | Free=0 ❌",
          desc: "בלוק נתונים משוכפל שמופיע בשני קבצים שונים במקביל",
          done: f.dupBlock6
        },
        {
          id: "FIX_LINK_12",
          x: 430,
          y: 52,
          w: 190,
          h: 165,
          title: "Inode #12 (LinkCount)",
          state: f.inode12Links ? "DirRefs=3 | Count=3 ✓" : "DirRefs=3 | Count=1 ❌",
          desc: "מונה קישורים ב-Inode נמוך ממספר רשומות הספרייה בפועל",
          done: f.inode12Links
        }
      ];

      cards.forEach((c) => {
        this.drawRoundBox(
          ctx,
          c.x,
          c.y,
          c.w,
          c.h,
          12,
          c.done ? "#ecfdf5" : "#fff1f2",
          c.done ? "#059669" : "#e11d48",
          2
        );
        ctx.fillStyle = c.done ? "#065f46" : "#9f1239";
        ctx.font = "800 12px JetBrains Mono, monospace";
        ctx.textAlign = "center";
        ctx.fillText(c.title, c.x + c.w / 2, c.y + 32);

        ctx.fillStyle = "#0f172a";
        ctx.font = "700 11px JetBrains Mono, monospace";
        ctx.fillText(c.state, c.x + c.w / 2, c.y + 64);

        ctx.fillStyle = "#475569";
        ctx.font = "600 10px Heebo, sans-serif";
        ctx.fillText(c.desc.slice(0, 28), c.x + c.w / 2, c.y + 95);
        ctx.fillText(c.desc.slice(28), c.x + c.w / 2, c.y + 112);

        ctx.fillStyle = c.done ? "#059669" : "#be123c";
        ctx.font = "800 11px Heebo, sans-serif";
        ctx.fillText(c.done ? "✔️ שוקם ע\"י fsck" : "🛠️ הקש לתיקון ב-fsck", c.x + c.w / 2, c.y + 145);

        this.hitboxes.push({ x: c.x, y: c.y, w: c.w, h: c.h, onClick: () => this.triggerG4Wave3Fix(c.id) });
      });
    }
  }

  const OpenUNS = (globalScope.OpenU = globalScope.OpenU || {});
  OpenUNS.CanvasGames34 = CanvasGames34Engine;
})(typeof window !== "undefined" ? window : globalThis);
