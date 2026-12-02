/**
 * OpenU Quest (20594) — Real 60FPS HTML5 Canvas 2D Educational Video Games (Chapters 1 & 2)
 * File: canvas_games_ch01_ch02.module.js
 *
 * Strictly #ffffff white canvas backgrounds with vibrant pastel stations, real-time 60FPS
 * physics/motion loops (requestAnimationFrame), direct pointer/touch drag & tap on moving
 * entities, particle explosion/spark engines, Web Audio API synthesizer, animated "How to Play"
 * overlays, and 3 progressive levels per game.
 *
 * Game 01 (Chapter 1 Finale): Kernel Border Control (Papers, Please × Shenzhen I/O Edition)
 *   - Level 1: Dual-Mode Gatekeeper (Conveyor packets, X-Ray scanner, Flip PSW Mode Bit 0->1,
 *              Green ALU lane, Trap Vector lane, SIGSEGV / Protection Trap Laser Cannon)
 *   - Level 2: The 11-Step Syscall Conveyor Factory (Drag & wire the 11 steps of read(fd,buf,n)
 *              across User Space, CPU Registers & Kernel Space, then pump live DMA packets)
 *   - Level 3: Monolithic vs Microkernel Crash Defense (Build User-Space IPC isolation walls
 *              around buggy drivers and click Restart Driver Server before Kernel Panic)
 *
 * Game 02 (Chapter 2 Finale): Overcooked CPU Kitchen (Threads, Gantt & Semaphore Commander)
 *   - Level 1: Interactive Live Gantt Chef (Drag Processes & תהליכונים from Ready Queue into CPU
 *              Core under SRTF preemption & Round Robin quantum timer; live Gantt chart builds below)
 *   - Level 2: Bounded Buffer Traffic Controller (Producer & Consumer תהליכונים on rails into
 *              N=4 shared buffer; toggle empty, full, mutex semaphore gates in exact order;
 *              prevents Race Condition sparks & Deadlock freeze)
 *   - Level 3: Dining Philosophers & ULT/KLT Rescue (5 Philosophers around circular table +
 *              THINKING / HUNGRY / EATING state machine; feed non-adjacent neighbors concurrently)
 *
 * Registered globally under: window.OpenU.CanvasGames12
 */

export class SoundSynthesizer {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  play(type = 'tap') {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (type === 'score') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.06);
        osc.frequency.setValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'laser') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(680, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (type === 'error') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.setValueAtTime(135, now + 0.1);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.26);
      } else if (type === 'levelup') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.08);
        osc.frequency.setValueAtTime(659.25, now + 0.16);
        osc.frequency.setValueAtTime(880, now + 0.24);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.start(now);
        osc.stop(now + 0.42);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.06);
      }
    } catch {
      // Ignore audio errors before user gesture
    }
  }
}

export class ParticleSystem {
  constructor() {
    this.particles = [];
    this.floatingTexts = [];
    this.lasers = [];
  }

  burst(x, y, color = '#0284c7', count = 18) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 70 + Math.random() * 150;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 3 + Math.random() * 3.5,
        color,
        alpha: 1,
        life: 0.45 + Math.random() * 0.3
      });
    }
  }

  addFloatingText(x, y, text, color = '#059669') {
    this.floatingTexts.push({
      x,
      y,
      text,
      color,
      alpha: 1,
      vy: -42,
      life: 1.05
    });
  }

  addLaser(x1, y1, x2, y2, color = '#e11d48') {
    this.lasers.push({ x1, y1, x2, y2, color, life: 0.22, maxLife: 0.22 });
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      p.life -= dt;
      p.alpha = Math.max(0, p.life * 2);
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y += ft.vy * dt;
      ft.life -= dt;
      ft.alpha = Math.max(0, ft.life);
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const l = this.lasers[i];
      l.life -= dt;
      if (l.life <= 0) this.lasers.splice(i, 1);
    }
  }

  render(ctx) {
    for (const l of this.lasers) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, l.life / l.maxLife);
      ctx.strokeStyle = l.color;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
      ctx.restore();
    }
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (const ft of this.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = ft.alpha;
      ctx.font = 'bold 14px Heebo, sans-serif';
      ctx.fillStyle = ft.color;
      ctx.textAlign = 'center';
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }
}

function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.5) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

/**
 * ============================================================================
 * GAME 01: Kernel Border Control (Papers, Please × Shenzhen I/O Edition)
 * ============================================================================
 */
export class KernelBorderControlGame {
  constructor(canvas, callbacks = {}, sound = new SoundSynthesizer()) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.callbacks = callbacks;
    this.sound = sound;
    this.particles = new ParticleSystem();

    this.logicalWidth = 860;
    this.logicalHeight = 520;
    this.level = 1;
    this.xp = 0;
    this.stars = 0;
    this.lives = 5;
    this.paused = false;
    this.showTutorial = false;
    this.tutorialAnimTime = 0;
    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.statusBanner = 'שלב 1: סרוק חבילות על המסוע, הפוך PSW ל-1 עבור TRAP/IRQ,נתב ל-ALU או ירה SIGSEGV על פקודות מיוחסות זדוניות!';

    // Level 1 state: Dual-Mode Gatekeeper
    this.l1 = {
      packets: [],
      spawnTimer: 0,
      gateLane: 'ALU', // 'ALU' (Green) or 'TRAP' (Indigo)
      scannerX: 290,
      scannerW: 150,
      processedCount: 0,
      targetCount: 8,
      selectedPacketId: null
    };

    // Level 2 state: The 11-Step Syscall Conveyor Factory
    this.l2 = {
      connectedUpTo: 0, // 0..11
      draggingFromStep: null,
      pointerPos: { x: 0, y: 0 },
      flowActive: false,
      flowPulses: [],
      flowProgress: 0,
      nodes: [
        { step: 1, title: '1. Push n', zone: 'User Space (Stack)', x: 105, y: 120 },
        { step: 2, title: '2. Push &buf', zone: 'User Space (Stack)', x: 245, y: 120 },
        { step: 3, title: '3. Push fd', zone: 'User Space (Stack)', x: 385, y: 120 },
        { step: 4, title: '4. call read()', zone: 'C Library Wrapper', x: 525, y: 120 },
        { step: 5, title: '5. Code in Reg', zone: 'CPU Register R0', x: 665, y: 120 },
        { step: 6, title: '6. TRAP (0→1)', zone: 'Hardware Switch', x: 760, y: 235 },
        { step: 7, title: '7. Dispatch Tbl', zone: 'Kernel Syscall Tbl', x: 615, y: 345 },
        { step: 8, title: '8. Sys Handler', zone: 'Kernel sys_read()', x: 465, y: 345 },
        { step: 9, title: '9. Disk Driver', zone: 'Block I/O & DMA', x: 315, y: 345 },
        { step: 10, title: '10. Return Reg', zone: 'IRET (Mode 1→0)', x: 165, y: 345 },
        { step: 11, title: '11. Clean Stack', zone: 'User SP += 12', x: 105, y: 235 }
      ]
    };

    // Level 3 state: Monolithic vs Microkernel Crash Defense
    this.l3 = {
      drivers: [
        { id: 'gpu', name: 'GPU Display Driver', x: 160, y: 185, w: 175, h: 110, isolated: false, bugged: false, bugTimer: 0, crashesPrevented: 0 },
        { id: 'audio', name: 'Audio Stream Driver', x: 360, y: 185, w: 175, h: 110, isolated: false, bugged: false, bugTimer: 0, crashesPrevented: 0 },
        { id: 'net', name: 'Wi-Fi Packet Driver', x: 560, y: 185, w: 175, h: 110, isolated: false, bugged: false, bugTimer: 0, crashesPrevented: 0 }
      ],
      bugs: [],
      spawnBugTimer: 1.0,
      rescuedDrivers: 0,
      targetRescues: 6,
      kernelIntegrity: 100
    };

    this.boundPointerDown = this.onPointerDown.bind(this);
    this.boundPointerMove = this.onPointerMove.bind(this);
    this.boundPointerUp = this.onPointerUp.bind(this);
    this.attachEvents();
    this.resetLevel(1);
  }

  attachEvents() {
    this.canvas.addEventListener('pointerdown', this.boundPointerDown);
    this.canvas.addEventListener('pointermove', this.boundPointerMove);
    window.addEventListener('pointerup', this.boundPointerUp);
  }

  destroy() {
    this.stop();
    this.canvas.removeEventListener('pointerdown', this.boundPointerDown);
    this.canvas.removeEventListener('pointermove', this.boundPointerMove);
    window.removeEventListener('pointerup', this.boundPointerUp);
  }

  getCanvasCoords(e) {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.logicalWidth / rect.width;
    const scaleY = this.logicalHeight / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  }

  resetLevel(lvl = this.level) {
    this.level = lvl;
    if (lvl === 1) {
      this.l1.packets = [];
      this.l1.spawnTimer = 0.4;
      this.l1.processedCount = 0;
      this.l1.gateLane = 'ALU';
      this.statusBanner = 'שלב 1 (Dual-Mode Gatekeeper): הקש על חבילה להפיכת PSW.Mode (0→1), החלף מסלול שער (ALU / Trap Vector) או ירה SIGSEGV על פקודות מיוחסות ב-Mode=0!';
      this.spawnLevel1Packet();
    } else if (lvl === 2) {
      this.l2.connectedUpTo = 1;
      this.l2.draggingFromStep = null;
      this.l2.flowActive = false;
      this.l2.flowPulses = [];
      this.l2.flowProgress = 0;
      this.statusBanner = 'שלב 2 (11-Step Syscall Factory): גרור קו או הקש לפי הסדר המדויק משלב 1 עד שלב 11 כדי לחווט את קריאת המערכת read(fd, buf, n)!';
    } else if (lvl === 3) {
      this.l3.bugs = [];
      this.l3.rescuedDrivers = 0;
      this.l3.kernelIntegrity = 100;
      this.l3.drivers.forEach(d => {
        d.isolated = false;
        d.bugged = false;
        d.bugTimer = 0;
      });
      this.statusBanner = 'שלב 3 (Microkernel Crash Defense): הקש על הדרייברים כדי לבנות סביבם חומת בידוד User-Space IPC, וכאשר באג תוקף דרייבר לחץ על Restart Driver Server!';
    }
    this.emitHudUpdate();
  }

  spawnLevel1Packet() {
    const catalog = [
      { cmd: 'ADD R1, R2', kind: 'USER_SAFE', psw: 0, desc: 'חיבור אוגרים רגיל' },
      { cmd: 'SUB SP, 16', kind: 'USER_SAFE', psw: 0, desc: 'הקצאת מחסנית משתמש' },
      { cmd: 'TRAP #4 write', kind: 'SYSCALL_TRAP', psw: 0, desc: 'קריאת מערכת: דורשת PSW=1 ו-Trap Vector' },
      { cmd: 'Timer IRQ 0', kind: 'SYSCALL_TRAP', psw: 0, desc: 'פסיקת שעון חומרה: דורשת PSW=1 ו-Trap Vector' },
      { cmd: 'CLI (Disable IRQ)', kind: 'PRIV_ILLEGAL', psw: 0, desc: 'הוראה מיוחסת ב-Mode=0! ירה SIGSEGV!' },
      { cmd: 'IN AL, 0x60', kind: 'PRIV_ILLEGAL', psw: 0, desc: 'קריאת פורט חומרה ב-Mode=0! ירה SIGSEGV!' },
      { cmd: 'MOV CR3, R0', kind: 'PRIV_ILLEGAL', psw: 0, desc: 'שינוי טבלת דפים ב-Mode=0! ירה SIGSEGV!' }
    ];
    const tpl = catalog[Math.floor(Math.random() * catalog.length)];
    this.l1.packets.push({
      id: Date.now() + Math.random(),
      cmd: tpl.cmd,
      kind: tpl.kind,
      psw: tpl.psw,
      desc: tpl.desc,
      x: 55,
      y: 225,
      w: 150,
      h: 72,
      speed: 44 + Math.random() * 14,
      inspected: false
    });
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      if (!this.paused) {
        this.update(dt);
      }
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  emitHudUpdate() {
    if (this.callbacks.onUpdate) {
      this.callbacks.onUpdate({
        gameId: 'G01_KernelBorderControl',
        level: this.level,
        xp: this.xp,
        stars: this.stars,
        lives: this.lives,
        statusBanner: this.statusBanner
      });
    }
  }

  addScore(points, x, y, label) {
    this.xp += points;
    this.stars = Math.min(3, Math.floor(this.xp / 150));
    this.particles.burst(x, y, '#059669', 18);
    this.particles.addFloatingText(x, y - 16, label || `+${points} XP`, '#059669');
    this.sound.play('score');
    this.emitHudUpdate();
  }

  penalize(reason, x, y) {
    this.lives = Math.max(1, this.lives - 1);
    this.particles.burst(x, y, '#e11d48', 22);
    this.particles.addFloatingText(x, y - 18, reason, '#e11d48');
    this.sound.play('error');
    this.statusBanner = `⚠️ כשל הגנת קרנל: ${reason}`;
    this.emitHudUpdate();
  }

  update(dt) {
    this.tutorialAnimTime += dt;
    this.particles.update(dt);
    if (this.showTutorial) return;

    if (this.level === 1) {
      this.l1.spawnTimer -= dt;
      if (this.l1.spawnTimer <= 0 && this.l1.packets.length < 3) {
        this.spawnLevel1Packet();
        this.l1.spawnTimer = 2.9;
      }

      for (let i = this.l1.packets.length - 1; i >= 0; i--) {
        const pkt = this.l1.packets[i];
        pkt.x += pkt.speed * dt;
        if (pkt.x + pkt.w / 2 >= this.l1.scannerX && pkt.x <= this.l1.scannerX + this.l1.scannerW) {
          pkt.inspected = true;
        }

        // Reached the CPU Gate at x = 640
        if (pkt.x + pkt.w >= 640) {
          this.evaluatePacketAtGate(pkt);
          this.l1.packets.splice(i, 1);
        }
      }
    } else if (this.level === 2) {
      if (this.l2.flowActive) {
        this.l2.flowProgress += dt * 3.2;
        if (Math.random() < 0.35) {
          const idx = Math.min(10, Math.floor(this.l2.flowProgress));
          const n = this.l2.nodes[idx];
          this.particles.burst(n.x, n.y, '#0284c7', 4);
        }
        if (this.l2.flowProgress >= 11) {
          this.l2.flowActive = false;
          this.addScore(160, 430, 250, '11-Step read() Flow Complete! +160 XP');
          this.sound.play('levelup');
          this.resetLevel(3);
        }
      }
    } else if (this.level === 3) {
      this.l3.spawnBugTimer -= dt;
      if (this.l3.spawnBugTimer <= 0 && this.l3.bugs.length < 4) {
        const targetIdx = Math.floor(Math.random() * this.l3.drivers.length);
        const drv = this.l3.drivers[targetIdx];
        this.l3.bugs.push({
          x: drv.x + drv.w / 2,
          y: 55,
          targetDriverIdx: targetIdx,
          speed: 75 + Math.random() * 35
        });
        this.l3.spawnBugTimer = 2.1;
      }

      for (let i = this.l3.bugs.length - 1; i >= 0; i--) {
        const b = this.l3.bugs[i];
        const drv = this.l3.drivers[b.targetDriverIdx];
        b.y += b.speed * dt;
        if (b.y >= drv.y + 20) {
          this.l3.bugs.splice(i, 1);
          if (!drv.isolated) {
            this.l3.kernelIntegrity = Math.max(10, this.l3.kernelIntegrity - 25);
            this.penalize(`Kernel Panic! ${drv.name} קרס בתוך Ring 0 ללא חומת מיקרו-קרנל!`, drv.x + drv.w / 2, drv.y + 40);
          } else {
            drv.bugged = true;
            drv.bugTimer = 5.0;
            this.particles.addFloatingText(drv.x + drv.w / 2, drv.y - 8, 'בודד ב-User Space! לחץ Restart!', '#d97706');
          }
        }
      }

      for (const drv of this.l3.drivers) {
        if (drv.bugged) {
          drv.bugTimer -= dt;
          if (drv.bugTimer <= 0) {
            drv.bugged = false;
          }
        }
      }
    }
  }

  evaluatePacketAtGate(pkt) {
    const gateX = 690;
    const gateY = this.l1.gateLane === 'ALU' ? 175 : 315;

    if (pkt.kind === 'USER_SAFE') {
      if (pkt.psw === 0 && this.l1.gateLane === 'ALU') {
        this.l1.processedCount++;
        this.addScore(25, gateX, gateY, 'פקודת User Mode חוקית ל-ALU! +25 XP');
      } else {
        this.penalize('פקודה רגילה חייבת להישאר ב-PSW=0 ולעבור למסלול ה-ALU הירוק!', gateX, gateY);
      }
    } else if (pkt.kind === 'SYSCALL_TRAP') {
      if (pkt.psw === 1 && this.l1.gateLane === 'TRAP') {
        this.l1.processedCount++;
        this.addScore(30, gateX, gateY, 'TRAP/IRQ עבר ב-PSW=1 ל-Trap Vector! +30 XP');
      } else {
        this.penalize('קריאת מערכת או פסיקה חייבת להפוך PSW=1 ולעבור למסלול ה-Trap Vector!', gateX, gateY);
      }
    } else if (pkt.kind === 'PRIV_ILLEGAL') {
      this.penalize(`אסון אבטחה! הפקודה המיוחסת ${pkt.cmd} חדרה למעבד ללא יירוט SIGSEGV!`, gateX, gateY);
    }

    if (this.l1.processedCount >= this.l1.targetCount) {
      this.sound.play('levelup');
      this.resetLevel(2);
    }
  }

  onPointerDown(e) {
    const pt = this.getCanvasCoords(e);

    // Tutorial toggle button (top-left of canvas)
    if (pt.x >= 18 && pt.x <= 155 && pt.y >= 12 && pt.y <= 46) {
      this.showTutorial = !this.showTutorial;
      this.sound.play('tap');
      return;
    }
    if (this.showTutorial) {
      this.showTutorial = false;
      return;
    }

    // Level tabs at top-right of canvas
    for (let lvl = 1; lvl <= 3; lvl++) {
      const bx = 520 + (lvl - 1) * 108;
      if (pt.x >= bx && pt.x <= bx + 100 && pt.y >= 12 && pt.y <= 46) {
        this.resetLevel(lvl);
        this.sound.play('tap');
        return;
      }
    }

    if (this.level === 1) {
      // 1. Check SIGSEGV Cannon Button (bottom right)
      if (pt.x >= 470 && pt.x <= 625 && pt.y >= 410 && pt.y <= 475) {
        this.fireSigsegvCannon();
        return;
      }
      // 2. Check Gate Switch Button (ALU vs TRAP Vector)
      if (pt.x >= 280 && pt.x <= 450 && pt.y >= 410 && pt.y <= 475) {
        this.l1.gateLane = this.l1.gateLane === 'ALU' ? 'TRAP' : 'ALU';
        this.sound.play('tap');
        this.statusBanner = `מסלול שער המעבד הוסט אל: ${this.l1.gateLane === 'ALU' ? 'ALU (User Mode ירוק)' : 'Trap Vector Table (Kernel Mode כחול)'}`;
        this.emitHudUpdate();
        return;
      }
      // 3. Check Flip PSW Lever Button (or direct tap on a packet)
      if (pt.x >= 90 && pt.x <= 260 && pt.y >= 410 && pt.y <= 475) {
        const frontPkt = this.l1.packets[0];
        if (frontPkt) {
          frontPkt.psw = frontPkt.psw === 0 ? 1 : 0;
          this.sound.play('tap');
          this.particles.addFloatingText(frontPkt.x + 70, frontPkt.y - 10, `PSW.Mode = ${frontPkt.psw}`, '#4f46e5');
        }
        return;
      }

      // Direct tap on moving packet: if illegal privileged, zap it; else toggle PSW bit
      for (let i = this.l1.packets.length - 1; i >= 0; i--) {
        const pkt = this.l1.packets[i];
        if (pt.x >= pkt.x && pt.x <= pkt.x + pkt.w && pt.y >= pkt.y && pt.y <= pkt.y + pkt.h) {
          if (pkt.kind === 'PRIV_ILLEGAL') {
            this.zapPacket(i);
          } else {
            pkt.psw = pkt.psw === 0 ? 1 : 0;
            this.sound.play('tap');
            this.particles.addFloatingText(pkt.x + pkt.w / 2, pkt.y - 8, `PSW.Mode → ${pkt.psw}`, '#4f46e5');
          }
          return;
        }
      }
    } else if (this.level === 2) {
      // Check Flow Activate Button
      if (pt.x >= 320 && pt.x <= 540 && pt.y >= 445 && pt.y <= 498) {
        if (this.l2.connectedUpTo >= 11 && !this.l2.flowActive) {
          this.l2.flowActive = true;
          this.l2.flowProgress = 0;
          this.sound.play('levelup');
        } else {
          this.penalize('חבר תחילה את כל 11 השלבים לפי הסדר (1 עד 11) לפני הפעלת הזרם!', 430, 440);
        }
        return;
      }

      // Check clicking/dragging nodes
      for (const node of this.l2.nodes) {
        const dist = Math.hypot(pt.x - node.x, pt.y - node.y);
        if (dist <= 44) {
          if (node.step === this.l2.connectedUpTo + 1) {
            this.l2.connectedUpTo = node.step;
            this.addScore(15, node.x, node.y, `שלב ${node.step} חובר!`);
            if (this.l2.connectedUpTo === 11) {
              this.statusBanner = 'כל 11 השלבים של read(fd, buf, n) חוברו! לחץ על הכפתור הירוק למטה להזרמת הבלוק מהדיסק!';
              this.emitHudUpdate();
            }
          } else if (node.step === this.l2.connectedUpTo) {
            this.l2.draggingFromStep = node.step;
            this.l2.pointerPos = pt;
          } else if (node.step > this.l2.connectedUpTo + 1) {
            this.penalize(`סדר שגוי! אחרי שלב ${this.l2.connectedUpTo} חייבים לחבר את שלב ${this.l2.connectedUpTo + 1}!`, node.x, node.y);
          }
          return;
        }
      }
    } else if (this.level === 3) {
      for (const drv of this.l3.drivers) {
        if (pt.x >= drv.x && pt.x <= drv.x + drv.w && pt.y >= drv.y && pt.y <= drv.y + drv.h) {
          if (drv.bugged) {
            drv.bugged = false;
            this.l3.rescuedDrivers++;
            this.addScore(35, drv.x + drv.w / 2, drv.y + 40, 'Restarted in User Space! +35 XP');
            if (this.l3.rescuedDrivers >= this.l3.targetRescues) {
              this.sound.play('levelup');
              this.statusBanner = '🏆 ניצחון במשחק 01! בלמת את כל מתקפות הדרייברים בארכיטקטורת מיקרו-קרנל!';
              this.emitHudUpdate();
            }
          } else if (!drv.isolated) {
            drv.isolated = true;
            this.addScore(20, drv.x + drv.w / 2, drv.y + 30, 'חומת מיקרו-קרנל + IPC נבנתה!');
          }
          return;
        }
      }
    }
  }

  onPointerMove(e) {
    if (this.level === 2 && this.l2.draggingFromStep !== null) {
      const pt = this.getCanvasCoords(e);
      this.l2.pointerPos = pt;
      const nextNode = this.l2.nodes.find(n => n.step === this.l2.connectedUpTo + 1);
      if (nextNode && Math.hypot(pt.x - nextNode.x, pt.y - nextNode.y) <= 44) {
        this.l2.connectedUpTo = nextNode.step;
        this.l2.draggingFromStep = nextNode.step;
        this.addScore(15, nextNode.x, nextNode.y, `שלב ${nextNode.step} חובר!`);
      }
    }
  }

  onPointerUp() {
    this.l2.draggingFromStep = null;
  }

  fireSigsegvCannon() {
    const illegalIdx = this.l1.packets.findIndex(p => p.kind === 'PRIV_ILLEGAL');
    if (illegalIdx !== -1) {
      this.zapPacket(illegalIdx);
    } else if (this.l1.packets.length > 0) {
      const pkt = this.l1.packets[0];
      this.penalize(`ירית SIGSEGV על פקודה חוקית (${pkt.cmd})!`, pkt.x + 60, pkt.y);
    }
  }

  zapPacket(idx) {
    const pkt = this.l1.packets[idx];
    if (!pkt) return;
    this.sound.play('laser');
    this.particles.addLaser(545, 410, pkt.x + pkt.w / 2, pkt.y + pkt.h / 2, '#e11d48');
    this.l1.packets.splice(idx, 1);
    this.l1.processedCount++;
    this.addScore(35, pkt.x + pkt.w / 2, pkt.y, 'SIGSEGV Protection Trap! +35 XP');
    if (this.l1.processedCount >= this.l1.targetCount) {
      this.sound.play('levelup');
      this.resetLevel(2);
    }
  }

  render() {
    const ctx = this.ctx;
    const W = this.logicalWidth;
    const H = this.logicalHeight;

    // Strictly #ffffff white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Top Header Bar inside Canvas
    drawRoundedRect(ctx, 10, 8, W - 20, 44, 12, '#f8fafc', '#e2e8f0', 1.5);

    // Help / How-To-Play Button
    drawRoundedRect(ctx, 18, 13, 136, 34, 9, '#e0f2fe', '#0284c7', 1.5);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('❓ איך משחקים?', 86, 35);

    // Title
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Game 01: Kernel Border Control (60FPS Canvas)', 335, 35);

    // Level Switcher Pills
    const levelNames = ['שלב 1: שער Mode', 'שלב 2: 11 שלבי read', 'שלב 3: מיקרו-קרנל'];
    for (let lvl = 1; lvl <= 3; lvl++) {
      const bx = 520 + (lvl - 1) * 108;
      const active = this.level === lvl;
      drawRoundedRect(ctx, bx, 13, 102, 34, 9, active ? '#0284c7' : '#f1f5f9', active ? '#0369a1' : '#cbd5e1', 1.5);
      ctx.fillStyle = active ? '#ffffff' : '#334155';
      ctx.font = 'bold 12px Heebo, sans-serif';
      ctx.fillText(levelNames[lvl - 1], bx + 51, 34);
    }

    if (this.level === 1) {
      this.renderLevel1(ctx, W, H);
    } else if (this.level === 2) {
      this.renderLevel2(ctx, W, H);
    } else {
      this.renderLevel3(ctx, W, H);
    }

    this.particles.render(ctx);

    if (this.showTutorial) {
      this.renderTutorialOverlay(ctx, W, H);
    }
  }

  renderLevel1(ctx) {
    // Conveyor belt track
    drawRoundedRect(ctx, 40, 210, 600, 102, 16, '#f1f5f9', '#94a3b8', 2);
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 12px Heebo, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('מסוע בקשות למעבד (User Processes & Interrupts Conveyor)  >>>', 55, 200);

    // X-Ray Scanner Zone
    drawRoundedRect(ctx, this.l1.scannerX, 165, this.l1.scannerW, 190, 14, 'rgba(14, 165, 233, 0.08)', '#0284c7', 2);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 12px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🔍 סורק רנטגן PSW.Mode', this.l1.scannerX + this.l1.scannerW / 2, 185);

    // Destination 1: Green ALU (User Mode = 0)
    const aluActive = this.l1.gateLane === 'ALU';
    drawRoundedRect(ctx, 650, 125, 190, 105, 16, aluActive ? '#ecfdf5' : '#f8fafc', aluActive ? '#059669' : '#cbd5e1', aluActive ? 3 : 1.5);
    ctx.fillStyle = '#065f46';
    ctx.font = '900 14px Heebo, sans-serif';
    ctx.fillText('🟢 ALU Execution Unit', 745, 155);
    ctx.font = '12px Heebo, sans-serif';
    ctx.fillText('פקודות רגילות (ADD/SUB)', 745, 178);
    ctx.fillText('דורש: PSW.Mode = 0', 745, 198);

    // Destination 2: Indigo Trap Vector (Kernel Mode = 1)
    const trapActive = this.l1.gateLane === 'TRAP';
    drawRoundedRect(ctx, 650, 265, 190, 105, 16, trapActive ? '#eef2ff' : '#f8fafc', trapActive ? '#4f46e5' : '#cbd5e1', trapActive ? 3 : 1.5);
    ctx.fillStyle = '#3730a3';
    ctx.font = '900 14px Heebo, sans-serif';
    ctx.fillText('🟣 Kernel Trap Vector', 745, 295);
    ctx.font = '12px Heebo, sans-serif';
    ctx.fillText('עבור TRAP / Timer IRQ', 745, 318);
    ctx.fillText('דורש: PSW.Mode = 1', 745, 338);

    // Active routing bridge line
    ctx.strokeStyle = aluActive ? '#059669' : '#4f46e5';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(635, 260);
    ctx.lineTo(650, aluActive ? 175 : 315);
    ctx.stroke();

    // Moving packets on conveyor
    for (const pkt of this.l1.packets) {
      const bg = pkt.kind === 'PRIV_ILLEGAL' ? '#fff1f2' : (pkt.kind === 'SYSCALL_TRAP' ? '#eef2ff' : '#f0fdf4');
      const border = pkt.kind === 'PRIV_ILLEGAL' ? '#e11d48' : (pkt.kind === 'SYSCALL_TRAP' ? '#4f46e5' : '#059669');
      drawRoundedRect(ctx, pkt.x, pkt.y, pkt.w, pkt.h, 12, bg, border, 2.2);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(pkt.cmd, pkt.x + pkt.w / 2, pkt.y + 24);

      ctx.fillStyle = pkt.psw === 1 ? '#4f46e5' : '#475569';
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText(`PSW.Mode = ${pkt.psw}`, pkt.x + pkt.w / 2, pkt.y + 44);

      ctx.fillStyle = '#334155';
      ctx.font = '11px Heebo, sans-serif';
      ctx.fillText(pkt.desc.slice(0, 26), pkt.x + pkt.w / 2, pkt.y + 62);
    }

    // Bottom Control Deck
    drawRoundedRect(ctx, 90, 410, 170, 62, 14, '#eef2ff', '#4f46e5', 2);
    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎛️ הפוך PSW.Mode (0↔1)', 175, 438);
    ctx.font = '11px Heebo, sans-serif';
    ctx.fillText('(או הקש ישירות על החבילה)', 175, 456);

    drawRoundedRect(ctx, 280, 410, 170, 62, 14, '#ecfdf5', '#059669', 2);
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.fillText(`🔀 מתג שער: ${this.l1.gateLane}`, 365, 438);
    ctx.font = '11px Heebo, sans-serif';
    ctx.fillText('החלף בין ALU ל-Trap Vector', 365, 456);

    drawRoundedRect(ctx, 470, 410, 165, 62, 14, '#fff1f2', '#e11d48', 2);
    ctx.fillStyle = '#9f1239';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.fillText('💥 תותח SIGSEGV Trap', 552, 438);
    ctx.font = '11px Heebo, sans-serif';
    ctx.fillText('ירה בפקודה מיוחסת ב-Mode=0', 552, 456);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.fillText(`הושלמו: ${this.l1.processedCount} / ${this.l1.targetCount}`, 745, 445);
  }

  renderLevel2(ctx) {
    // Zone backgrounds
    drawRoundedRect(ctx, 35, 68, 790, 115, 14, '#f0f9ff', '#bae6fd', 1.5);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 12px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('מרחב המשתמש ואוגרי המעבד (User Space & CPU Registers — שלבים 1–5)', 810, 86);

    drawRoundedRect(ctx, 35, 290, 790, 120, 14, '#eef2ff', '#c7d2fe', 1.5);
    ctx.fillStyle = '#3730a3';
    ctx.fillText('מרחב הקרנל ומנהל ההתקן (Kernel Space & Disk Controller — שלבים 7–10)', 810, 310);

    // Draw existing pipe connections
    for (let i = 0; i < this.l2.connectedUpTo - 1; i++) {
      const a = this.l2.nodes[i];
      const b = this.l2.nodes[i + 1];
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Active drag wire
    if (this.l2.draggingFromStep !== null) {
      const src = this.l2.nodes[this.l2.draggingFromStep - 1];
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(src.x, src.y);
      ctx.lineTo(this.l2.pointerPos.x, this.l2.pointerPos.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw the 11 step stations
    for (const node of this.l2.nodes) {
      const connected = node.step <= this.l2.connectedUpTo;
      const isNext = node.step === this.l2.connectedUpTo + 1;
      const fill = connected ? '#ecfdf5' : (isNext ? '#e0f2fe' : '#ffffff');
      const stroke = connected ? '#059669' : (isNext ? '#0284c7' : '#94a3b8');
      drawRoundedRect(ctx, node.x - 58, node.y - 30, 116, 60, 12, fill, stroke, isNext ? 2.8 : 1.8);

      ctx.fillStyle = connected ? '#065f46' : '#0f172a';
      ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(node.title, node.x, node.y - 4);
      ctx.fillStyle = '#475569';
      ctx.font = '10px Heebo, sans-serif';
      ctx.fillText(node.zone, node.x, node.y + 16);
    }

    // Activate data stream button
    const ready = this.l2.connectedUpTo >= 11;
    drawRoundedRect(ctx, 290, 438, 280, 52, 14, ready ? '#059669' : '#e2e8f0', ready ? '#047857' : '#cbd5e1', 2);
    ctx.fillStyle = ready ? '#ffffff' : '#475569';
    ctx.font = 'bold 14px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ready ? '🚀 הפעל זרימת נתונים ב-11 השלבים!' : `חוברו ${this.l2.connectedUpTo} / 11 שלבים (הקש על שלב ${this.l2.connectedUpTo + 1})`, 430, 469);
  }

  renderLevel3(ctx) {
    // Kernel Space Floor at Bottom
    drawRoundedRect(ctx, 60, 360, 740, 110, 16, '#eef2ff', '#4f46e5', 2);
    ctx.fillStyle = '#312e81';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`🛡️ ליבת מערכת ההפעלה (Microkernel IPC Bus) — שלמות הקרנל: ${this.l3.kernelIntegrity}% | שוחזרו: ${this.l3.rescuedDrivers}/${this.l3.targetRescues}`, 430, 405);
    ctx.font = '12px Heebo, sans-serif';
    ctx.fillText('בארכיטקטורת מיקרו-קרנל, הדרייברים רצים כתהליכי שרת במרחב המשתמש ומתקשרים ב-IPC, כך שקריסת דרייבר אינה מפילה את הקרנל!', 430, 435);

    // Drivers
    for (const drv of this.l3.drivers) {
      const fill = drv.bugged ? '#fff1f2' : (drv.isolated ? '#ecfdf5' : '#fffbeb');
      const stroke = drv.bugged ? '#e11d48' : (drv.isolated ? '#059669' : '#d97706');
      drawRoundedRect(ctx, drv.x, drv.y, drv.w, drv.h, 14, fill, stroke, 2.5);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(drv.name, drv.x + drv.w / 2, drv.y + 28);

      ctx.font = 'bold 11px Heebo, sans-serif';
      if (drv.bugged) {
        ctx.fillStyle = '#e11d48';
        ctx.fillText('🔥 הדרייבר קרס ב-User Space!', drv.x + drv.w / 2, drv.y + 55);
        drawRoundedRect(ctx, drv.x + 18, drv.y + 68, drv.w - 36, 30, 8, '#e11d48', '#be123c', 1);
        ctx.fillStyle = '#ffffff';
        ctx.fillText('🔄 Restart Driver Server', drv.x + drv.w / 2, drv.y + 88);
      } else if (drv.isolated) {
        ctx.fillStyle = '#059669';
        ctx.fillText('✅ מבודד ב-User Space + IPC', drv.x + drv.w / 2, drv.y + 62);
      } else {
        ctx.fillStyle = '#b45309';
        ctx.fillText('⚠️ חשוף ב-Ring 0 (מונוליטי)', drv.x + drv.w / 2, drv.y + 55);
        drawRoundedRect(ctx, drv.x + 18, drv.y + 68, drv.w - 36, 30, 8, '#0284c7', '#0369a1', 1);
        ctx.fillStyle = '#ffffff';
        ctx.fillText('🧱 בנה חומת בידוד IPC', drv.x + drv.w / 2, drv.y + 88);
      }
    }

    // Falling Bugs
    for (const b of this.l3.bugs) {
      drawRoundedRect(ctx, b.x - 38, b.y - 16, 76, 32, 10, '#fff1f2', '#e11d48', 2);
      ctx.fillStyle = '#be123c';
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('🐛 BUG*0', b.x, b.y + 4);
    }
  }

  renderTutorialOverlay(ctx, W, H) {
    drawRoundedRect(ctx, 60, 65, W - 120, H - 110, 20, '#ffffff', '#0284c7', 3);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 18px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎮 איך משחקים ב-Kernel Border Control?', W / 2, 105);

    const lines = [
      '• שלב 1 (Dual-Mode Gatekeeper): חבילות פקודה נוסעות על המסוע לעבר המעבד.',
      '  - פקודה רגילה (ADD/SUB): השאר ב-PSW.Mode = 0 ונתב למסלול ה-ALU הירוק.',
      '  - קריאת מערכת (TRAP) או פסיקת שעון (IRQ): הקש על החבילה להפיכת PSW.Mode ל-1 ונתב ל-Trap Vector.',
      '  - פקודה מיוחסת זדונית (CLI / IN / MOV CR3) עם Mode=0: הקש עליה או על תותח ה-SIGSEGV ליירוט מיידי!',
      '• שלב 2 (11-Step Syscall Factory): הקש או גרור צינורות בין שלבים 1 עד 11 של read(fd, buf, n) והפעל את הזרם.',
      '• שלב 3 (Microkernel Defense): הקש על כל דרייבר לבניית חומת בידוד User-Space IPC, ולחץ Restart כשבאג פוגע בו!'
    ];
    ctx.textAlign = 'right';
    ctx.font = '14px Heebo, sans-serif';
    ctx.fillStyle = '#334155';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, W - 95, 150 + idx * 36);
    });

    drawRoundedRect(ctx, W / 2 - 90, H - 105, 180, 42, 12, '#0284c7', '#0369a1', 1.5);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('הבנתי — חזרה למשחק!', W / 2, H - 79);
  }
}

/**
 * ============================================================================
 * GAME 02: Overcooked CPU Kitchen (Threads, Gantt & Semaphore Commander)
 * ============================================================================
 */
export class OvercookedCpuKitchenGame {
  constructor(canvas, callbacks = {}, sound = new SoundSynthesizer()) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.callbacks = callbacks;
    this.sound = sound;
    this.particles = new ParticleSystem();

    this.logicalWidth = 860;
    this.logicalHeight = 520;
    this.level = 1;
    this.xp = 0;
    this.stars = 0;
    this.lives = 5;
    this.paused = false;
    this.showTutorial = false;
    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.statusBanner = 'שלב 1 (Live Gantt Chef): גרור או הקש על תהליכון מה-Ready Queue לליבת ה-CPU! הפקע תהליכון ארוך ב-SRTF כשנכנס תהליכון קצר יותר!';

    // Level 1: Interactive Live Gantt Chef
    this.l1 = {
      mode: 'SRTF', // 'SRTF' or 'RR'
      quantumMax: 3.0,
      quantumLeft: 3.0,
      simTime: 0,
      readyQueue: [],
      cpuThread: null,
      ganttSegments: [],
      completedThreads: 0,
      targetThreads: 5,
      spawnClock: 0,
      draggingThread: null
    };

    // Level 2: Bounded Buffer Traffic Controller (N=4)
    this.l2 = {
      capacity: 4,
      bufferItems: 2,
      semEmpty: 2,
      semFull: 2,
      semMutex: 1,
      producerState: 'APPROACHING', // 'APPROACHING', 'HAS_EMPTY', 'IN_CS', 'DONE_CYCLE'
      consumerState: 'APPROACHING', // 'APPROACHING', 'HAS_FULL', 'IN_CS', 'DONE_CYCLE'
      prodX: 110,
      consX: 740,
      completedTransfers: 0,
      targetTransfers: 6
    };

    // Level 3: Dining Philosophers & ULT/KLT Rescue
    this.l3 = {
      philosophers: [
        { id: 0, name: 'P0 (תהליכון 0)', state: 'THINKING', hunger: 35, eatTimer: 0, meals: 0 },
        { id: 1, name: 'P1 (תהליכון 1)', state: 'HUNGRY', hunger: 60, eatTimer: 0, meals: 0 },
        { id: 2, name: 'P2 (תהליכון 2)', state: 'THINKING', hunger: 30, eatTimer: 0, meals: 0 },
        { id: 3, name: 'P3 (תהליכון 3)', state: 'HUNGRY', hunger: 55, eatTimer: 0, meals: 0 },
        { id: 4, name: 'P4 (תהליכון 4)', state: 'THINKING', hunger: 25, eatTimer: 0, meals: 0 }
      ],
      totalMeals: 0,
      targetMeals: 8
    };

    this.boundPointerDown = this.onPointerDown.bind(this);
    this.boundPointerMove = this.onPointerMove.bind(this);
    this.boundPointerUp = this.onPointerUp.bind(this);
    this.attachEvents();
    this.resetLevel(1);
  }

  attachEvents() {
    this.canvas.addEventListener('pointerdown', this.boundPointerDown);
    this.canvas.addEventListener('pointermove', this.boundPointerMove);
    window.addEventListener('pointerup', this.boundPointerUp);
  }

  destroy() {
    this.stop();
    this.canvas.removeEventListener('pointerdown', this.boundPointerDown);
    this.canvas.removeEventListener('pointermove', this.boundPointerMove);
    window.removeEventListener('pointerup', this.boundPointerUp);
  }

  getCanvasCoords(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (this.logicalWidth / rect.width),
      y: (e.clientY - rect.top) * (this.logicalHeight / rect.height)
    };
  }

  resetLevel(lvl = this.level) {
    this.level = lvl;
    if (lvl === 1) {
      this.l1.readyQueue = [
        { id: 'T1', name: 'תהליכון T1', remaining: 7.0, total: 7.0, patience: 100, color: '#0284c7', x: 90, y: 125 },
        { id: 'T2', name: 'תהליכון T2 (קצר!)', remaining: 2.5, total: 2.5, patience: 100, color: '#059669', x: 260, y: 125 },
        { id: 'T3', name: 'תהליכון T3', remaining: 4.5, total: 4.5, patience: 100, color: '#7c3aed', x: 430, y: 125 }
      ];
      this.l1.cpuThread = null;
      this.l1.ganttSegments = [];
      this.l1.completedThreads = 0;
      this.l1.quantumLeft = this.l1.quantumMax;
      this.statusBanner = 'שלב 1 (Live Gantt Chef): גרור או הקש על תהליכון מה-Ready Queue לתוך ליבת ה-CPU! במצב SRTF בחר תמיד את התהליכון עם הזמן הנותר הקצר ביותר!';
    } else if (lvl === 2) {
      this.l2.bufferItems = 2;
      this.l2.semEmpty = 2;
      this.l2.semFull = 2;
      this.l2.semMutex = 1;
      this.l2.producerState = 'APPROACHING';
      this.l2.consumerState = 'APPROACHING';
      this.l2.completedTransfers = 0;
      this.statusBanner = 'שלב 2 (Bounded Buffer N=4): הפעל את סמפורי ה-Producer וה-Consumer בסדר הנכון — תמיד down(&empty) או down(&full) לפני down(&mutex)!';
    } else if (lvl === 3) {
      this.l3.totalMeals = 0;
      this.l3.philosophers.forEach((p, idx) => {
        p.state = idx % 2 === 1 ? 'HUNGRY' : 'THINKING';
        p.hunger = 35 + idx * 8;
        p.eatTimer = 0;
        p.meals = 0;
      });
      this.statusBanner = 'שלב 3 (Dining Philosophers): הקש על פילוסוף רעב (HUNGRY) כדי להעבירו ל-EATING רק כששני שכניו אינם אוכלים! האכל 2 פילוסופים שאינם שכנים במקביל!';
    }
    this.emitHudUpdate();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      if (!this.paused) this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  emitHudUpdate() {
    if (this.callbacks.onUpdate) {
      this.callbacks.onUpdate({
        gameId: 'G02_OvercookedCpuKitchen',
        level: this.level,
        xp: this.xp,
        stars: this.stars,
        lives: this.lives,
        statusBanner: this.statusBanner
      });
    }
  }

  addScore(points, x, y, label) {
    this.xp += points;
    this.stars = Math.min(3, Math.floor(this.xp / 150));
    this.particles.burst(x, y, '#059669', 16);
    this.particles.addFloatingText(x, y - 14, label || `+${points} XP`, '#059669');
    this.sound.play('score');
    this.emitHudUpdate();
  }

  penalize(reason, x, y) {
    this.lives = Math.max(1, this.lives - 1);
    this.particles.burst(x, y, '#e11d48', 20);
    this.particles.addFloatingText(x, y - 16, reason, '#e11d48');
    this.sound.play('error');
    this.statusBanner = `⚠️ תקלה במטבח ה-CPU: ${reason}`;
    this.emitHudUpdate();
  }

  layoutReadyQueue() {
    this.l1.readyQueue.forEach((t, idx) => {
      if (this.l1.draggingThread !== t) {
        t.x = 55 + idx * 165;
        t.y = 115;
      }
    });
  }

  update(dt) {
    this.particles.update(dt);
    if (this.showTutorial) return;

    if (this.level === 1) {
      this.layoutReadyQueue();
      if (this.l1.cpuThread) {
        const cur = this.l1.cpuThread;
        cur.remaining = Math.max(0, cur.remaining - dt * 1.35);
        this.l1.quantumLeft = Math.max(0, this.l1.quantumLeft - dt * 1.35);

        // Append/extend live Gantt chart
        const lastSeg = this.l1.ganttSegments[this.l1.ganttSegments.length - 1];
        if (lastSeg && lastSeg.id === cur.id) {
          lastSeg.duration += dt * 1.35;
        } else {
          this.l1.ganttSegments.push({ id: cur.id, color: cur.color, duration: dt * 1.35 });
        }

        if (cur.remaining <= 0) {
          this.l1.cpuThread = null;
          this.l1.completedThreads++;
          this.addScore(40, 430, 285, `${cur.name} הסתיים! +40 XP`);
          if (this.l1.readyQueue.length < 2 && this.l1.completedThreads + this.l1.readyQueue.length < this.l1.targetThreads) {
            const nextNum = this.l1.completedThreads + this.l1.readyQueue.length + 1;
            const dur = 2.0 + (nextNum % 3) * 1.8;
            const colors = ['#0284c7', '#059669', '#d97706', '#7c3aed', '#e11d48'];
            this.l1.readyQueue.push({
              id: `T${nextNum}`,
              name: `תהליכון T${nextNum}`,
              remaining: dur,
              total: dur,
              patience: 100,
              color: colors[nextNum % colors.length],
              x: 55,
              y: 115
            });
          }
          if (this.l1.completedThreads >= this.l1.targetThreads) {
            this.sound.play('levelup');
            this.resetLevel(2);
          }
        }
      }
    } else if (this.level === 3) {
      for (let i = 0; i < 5; i++) {
        const p = this.l3.philosophers[i];
        if (p.state === 'EATING') {
          p.eatTimer -= dt;
          p.hunger = Math.max(0, p.hunger - dt * 28);
          if (p.eatTimer <= 0) {
            p.state = 'THINKING';
            p.meals++;
            this.l3.totalMeals++;
            this.addScore(30, 430, 260, `${p.name} סיים לאכול ושחרר מזלגות! +30 XP`);
            if (this.l3.totalMeals >= this.l3.targetMeals) {
              this.sound.play('levelup');
              this.statusBanner = '🏆 ניצחון במשחק 02! ניהלת בהצלחה את כל התהליכונים, הסמפורים ושולחן הפילוסופים ללא הרעבה וללא Deadlock!';
              this.emitHudUpdate();
            }
          }
        } else {
          p.hunger = Math.min(100, p.hunger + dt * 5.2);
          if (p.hunger >= 55 && p.state === 'THINKING') {
            p.state = 'HUNGRY';
          }
        }
      }
    }
  }

  assignThreadToCpu(threadIdx) {
    const picked = this.l1.readyQueue[threadIdx];
    if (!picked) return;

    // In SRTF mode, check if there is a strictly shorter thread waiting
    if (this.l1.mode === 'SRTF') {
      const allCandidates = [...this.l1.readyQueue];
      if (this.l1.cpuThread) allCandidates.push(this.l1.cpuThread);
      const minRem = Math.min(...allCandidates.map(t => t.remaining));
      if (picked.remaining > minRem + 0.2) {
        this.penalize(`ב-SRTF חובה לבחור את התהליכון עם הזמן הנותר הקצר ביותר (${minRem.toFixed(1)}s)!`, picked.x + 60, picked.y + 30);
        return;
      }
    }

    this.l1.readyQueue.splice(threadIdx, 1);
    if (this.l1.cpuThread) {
      this.l1.readyQueue.push(this.l1.cpuThread);
    }
    this.l1.cpuThread = picked;
    this.l1.quantumLeft = this.l1.quantumMax;
    this.addScore(15, 430, 285, `${picked.id} נכנס לליבת ה-CPU!`);
  }

  onPointerDown(e) {
    const pt = this.getCanvasCoords(e);

    // Tutorial toggle button
    if (pt.x >= 18 && pt.x <= 155 && pt.y >= 12 && pt.y <= 46) {
      this.showTutorial = !this.showTutorial;
      this.sound.play('tap');
      return;
    }
    if (this.showTutorial) {
      this.showTutorial = false;
      return;
    }

    // Level tabs
    for (let lvl = 1; lvl <= 3; lvl++) {
      const bx = 520 + (lvl - 1) * 108;
      if (pt.x >= bx && pt.x <= bx + 100 && pt.y >= 12 && pt.y <= 46) {
        this.resetLevel(lvl);
        this.sound.play('tap');
        return;
      }
    }

    if (this.level === 1) {
      // Mode toggle button (SRTF vs Round Robin)
      if (pt.x >= 680 && pt.x <= 835 && pt.y >= 115 && pt.y <= 175) {
        this.l1.mode = this.l1.mode === 'SRTF' ? 'RR' : 'SRTF';
        this.sound.play('tap');
        this.statusBanner = `מצב התזמון הוחלף ל-${this.l1.mode === 'SRTF' ? 'SRTF (הפקעה לטובת התהליכון הקצר ביותר)' : 'Round Robin (קוונטום זמן קבוע)'}`;
        this.emitHudUpdate();
        return;
      }

      // Check Ready Queue cards (tap or drag into CPU)
      for (let i = 0; i < this.l1.readyQueue.length; i++) {
        const t = this.l1.readyQueue[i];
        if (pt.x >= t.x && pt.x <= t.x + 150 && pt.y >= t.y && pt.y <= t.y + 72) {
          this.l1.draggingThread = t;
          this.assignThreadToCpu(i);
          return;
        }
      }
    } else if (this.level === 2) {
      // Producer action buttons (left panel)
      // 1. Producer down(&empty)
      if (pt.x >= 45 && pt.x <= 255 && pt.y >= 290 && pt.y <= 336) {
        if (this.l2.producerState !== 'APPROACHING') return;
        if (this.l2.semEmpty <= 0) {
          this.penalize('החוצץ מלא (empty=0)! על היצרן להמתין שהצרכן יוציא פריט!', 150, 300);
          return;
        }
        this.l2.semEmpty--;
        this.l2.producerState = 'HAS_EMPTY';
        this.sound.play('tap');
        this.particles.addFloatingText(150, 275, 'down(&empty) הצליח!', '#0284c7');
        return;
      }
      // 2. Producer down(&mutex) + Insert + up(&mutex) + up(&full)
      if (pt.x >= 45 && pt.x <= 255 && pt.y >= 348 && pt.y <= 398) {
        if (this.l2.producerState === 'APPROACHING') {
          if (this.l2.semEmpty === 0) {
            this.penalize('Deadlock! נעלת mutex לפני empty כשהחוצץ מלא — היצרן והצרכן קפאו לנצח!', 430, 220);
          } else {
            this.penalize('סדר סמפורים שגוי! חובה לבצע down(&empty) לפני down(&mutex)!', 150, 350);
          }
          return;
        }
        if (this.l2.consumerState === 'IN_CS') {
          this.penalize('Race Condition! ניסיון כניסה לקטע קריטי בזמן שהצרכן בפנים!', 430, 220);
          return;
        }
        this.l2.bufferItems++;
        this.l2.semFull++;
        this.l2.producerState = 'APPROACHING';
        this.l2.completedTransfers++;
        this.addScore(30, 430, 210, 'היצרן הכניס פריט בבטחה + up(&full)! +30 XP');
        if (this.l2.completedTransfers >= this.l2.targetTransfers) {
          this.sound.play('levelup');
          this.resetLevel(3);
        }
        return;
      }

      // Consumer action buttons (right panel)
      // 1. Consumer down(&full)
      if (pt.x >= 605 && pt.x <= 815 && pt.y >= 290 && pt.y <= 336) {
        if (this.l2.consumerState !== 'APPROACHING') return;
        if (this.l2.semFull <= 0) {
          this.penalize('החוצץ ריק (full=0)! על הצרכן להמתין שהיצרן יכניס פריט!', 710, 300);
          return;
        }
        this.l2.semFull--;
        this.l2.consumerState = 'HAS_FULL';
        this.sound.play('tap');
        this.particles.addFloatingText(710, 275, 'down(&full) הצליח!', '#059669');
        return;
      }
      // 2. Consumer down(&mutex) + Remove + up(&mutex) + up(&empty)
      if (pt.x >= 605 && pt.x <= 815 && pt.y >= 348 && pt.y <= 398) {
        if (this.l2.consumerState === 'APPROACHING') {
          if (this.l2.semFull === 0) {
            this.penalize('Deadlock! הצרכן נעל mutex לפני full כשהחוצץ ריק!', 430, 220);
          } else {
            this.penalize('סדר סמפורים שגוי! חובה לבצע down(&full) לפני down(&mutex)!', 710, 350);
          }
          return;
        }
        this.l2.bufferItems--;
        this.l2.semEmpty++;
        this.l2.consumerState = 'APPROACHING';
        this.l2.completedTransfers++;
        this.addScore(30, 430, 210, 'הצרכן שלף פריט בבטחה + up(&empty)! +30 XP');
        if (this.l2.completedTransfers >= this.l2.targetTransfers) {
          this.sound.play('levelup');
          this.resetLevel(3);
        }
        return;
      }
    } else if (this.level === 3) {
      const cx = 430;
      const cy = 275;
      const R = 148;
      for (let i = 0; i < 5; i++) {
        const angle = (-Math.PI / 2) + (i * 2 * Math.PI / 5);
        const px = cx + R * Math.cos(angle);
        const py = cy + R * Math.sin(angle);
        if (Math.hypot(pt.x - px, pt.y - py) <= 48) {
          const p = this.l3.philosophers[i];
          const left = this.l3.philosophers[(i + 4) % 5];
          const right = this.l3.philosophers[(i + 1) % 5];
          if (p.state === 'EATING') return;
          if (left.state === 'EATING' || right.state === 'EATING') {
            this.penalize(`מניעה הדדית על המזלגות! שכן של ${p.name} אוכל כרגע!`, px, py);
          } else {
            p.state = 'EATING';
            p.eatTimer = 2.6;
            this.sound.play('tap');
            this.particles.addFloatingText(px, py - 35, '🍝 EATING (2 מזלגות)', '#059669');
          }
          return;
        }
      }
    }
  }

  onPointerMove() {}
  onPointerUp() {
    this.l1.draggingThread = null;
  }

  render() {
    const ctx = this.ctx;
    const W = this.logicalWidth;
    const H = this.logicalHeight;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Top Header Bar
    drawRoundedRect(ctx, 10, 8, W - 20, 44, 12, '#f8fafc', '#e2e8f0', 1.5);
    drawRoundedRect(ctx, 18, 13, 136, 34, 9, '#e0f2fe', '#0284c7', 1.5);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('❓ איך משחקים?', 86, 35);

    ctx.fillStyle = '#0f172a';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.fillText('Game 02: Overcooked CPU Kitchen (60FPS Canvas)', 335, 35);

    const levelNames = ['שלב 1: שף ה-Gantt', 'שלב 2: חוצץ חסום', 'שלב 3: 5 הפילוסופים'];
    for (let lvl = 1; lvl <= 3; lvl++) {
      const bx = 520 + (lvl - 1) * 108;
      const active = this.level === lvl;
      drawRoundedRect(ctx, bx, 13, 102, 34, 9, active ? '#4f46e5' : '#f1f5f9', active ? '#3730a3' : '#cbd5e1', 1.5);
      ctx.fillStyle = active ? '#ffffff' : '#334155';
      ctx.font = 'bold 12px Heebo, sans-serif';
      ctx.fillText(levelNames[lvl - 1], bx + 51, 34);
    }

    if (this.level === 1) {
      this.renderLevel1(ctx, W, H);
    } else if (this.level === 2) {
      this.renderLevel2(ctx, W, H);
    } else {
      this.renderLevel3(ctx, W, H);
    }

    this.particles.render(ctx);

    if (this.showTutorial) {
      this.renderTutorialOverlay(ctx, W, H);
    }
  }

  renderLevel1(ctx) {
    // Ready Queue Zone
    drawRoundedRect(ctx, 35, 72, 625, 130, 16, '#f8fafc', '#cbd5e1', 1.8);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('תור המוכנים (Ready Queue — הקש על תהליכון כדי להכניסו לליבת ה-CPU):', 645, 96);

    for (const t of this.l1.readyQueue) {
      drawRoundedRect(ctx, t.x, t.y, 150, 72, 12, '#ffffff', t.color, 2.5);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t.name, t.x + 75, t.y + 26);
      ctx.fillStyle = t.color;
      ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.fillText(`Burst: ${t.remaining.toFixed(1)}s`, t.x + 75, t.y + 50);
    }

    // Mode Toggle Card
    drawRoundedRect(ctx, 680, 115, 155, 64, 14, '#eef2ff', '#4f46e5', 2);
    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`מדיניות: ${this.l1.mode}`, 757, 142);
    ctx.font = '11px Heebo, sans-serif';
    ctx.fillText('הקש להחלפה (SRTF/RR)', 757, 164);

    // CPU Core Stove Station
    drawRoundedRect(ctx, 270, 225, 320, 125, 18, '#ecfdf5', '#059669', 2.5);
    ctx.fillStyle = '#065f46';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.fillText(`🔥 ליבת המעבד (CPU Core Running) — הושלמו: ${this.l1.completedThreads}/${this.l1.targetThreads}`, 430, 252);

    if (this.l1.cpuThread) {
      const c = this.l1.cpuThread;
      drawRoundedRect(ctx, 315, 268, 230, 66, 12, '#ffffff', c.color, 2.5);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px Heebo, sans-serif';
      ctx.fillText(`${c.name} רץ כעת`, 430, 294);
      ctx.fillStyle = c.color;
      ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.fillText(`נותר: ${c.remaining.toFixed(1)}s | Quantum: ${this.l1.quantumLeft.toFixed(1)}s`, 430, 318);
    } else {
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.fillText('המעבד פנוי (Idle) — הקש על תהליכון ב-Ready Queue!', 430, 300);
    }

    // Live Gantt Chart Track at Bottom
    drawRoundedRect(ctx, 35, 375, 790, 115, 16, '#f8fafc', '#cbd5e1', 1.8);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('📊 תרשים גאנט חי (Live Gantt Chart):', 810, 400);

    let gx = 55;
    for (const seg of this.l1.ganttSegments) {
      const segW = Math.max(24, Math.min(180, seg.duration * 26));
      if (gx + segW > 805) break;
      drawRoundedRect(ctx, gx, 415, segW, 50, 8, seg.color, '#ffffff', 1.5);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(seg.id, gx + segW / 2, 445);
      gx += segW + 4;
    }
  }

  renderLevel2(ctx) {
    // Shared Bounded Buffer (N=4 slots) in center
    drawRoundedRect(ctx, 280, 115, 300, 145, 18, '#f8fafc', '#4f46e5', 2.5);
    ctx.fillStyle = '#312e81';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`חוצץ משותף (Bounded Buffer N=4) — העברות: ${this.l2.completedTransfers}/${this.l2.targetTransfers}`, 430, 142);

    for (let s = 0; s < 4; s++) {
      const filled = s < this.l2.bufferItems;
      drawRoundedRect(ctx, 302 + s * 66, 162, 54, 54, 10, filled ? '#0284c7' : '#ffffff', filled ? '#0369a1' : '#cbd5e1', 2);
      ctx.fillStyle = filled ? '#ffffff' : '#94a3b8';
      ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.fillText(filled ? 'ITEM' : 'FREE', 329 + s * 66, 194);
    }

    // Semaphore Live Values Pill
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 13px JetBrains Mono, monospace';
    ctx.fillText(`empty = ${this.l2.semEmpty}   |   full = ${this.l2.semFull}   |   mutex = ${this.l2.semMutex}`, 430, 244);

    // Producer Panel (Left)
    drawRoundedRect(ctx, 35, 265, 230, 155, 16, '#f0f9ff', '#0284c7', 2);
    ctx.fillStyle = '#0369a1';
    ctx.font = '900 14px Heebo, sans-serif';
    ctx.fillText('👨‍🍳 תהליכון יצרן (Producer)', 150, 284);

    drawRoundedRect(ctx, 45, 294, 210, 42, 10, this.l2.producerState === 'HAS_EMPTY' ? '#dcfce7' : '#ffffff', '#0284c7', 1.8);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('1. down(&empty)', 150, 320);

    drawRoundedRect(ctx, 45, 348, 210, 48, 10, '#0284c7', '#0369a1', 1.8);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('2. down(&mutex) → Insert', 150, 369);
    ctx.fillText('   → up(&mutex), up(&full)', 150, 386);

    // Consumer Panel (Right)
    drawRoundedRect(ctx, 595, 265, 230, 155, 16, '#ecfdf5', '#059669', 2);
    ctx.fillStyle = '#065f46';
    ctx.font = '900 14px Heebo, sans-serif';
    ctx.fillText('🍽️ תהליכון צרכן (Consumer)', 710, 284);

    drawRoundedRect(ctx, 605, 294, 210, 42, 10, this.l2.consumerState === 'HAS_FULL' ? '#dcfce7' : '#ffffff', '#059669', 1.8);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('1. down(&full)', 710, 320);

    drawRoundedRect(ctx, 605, 348, 210, 48, 10, '#059669', '#047857', 1.8);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('2. down(&mutex) → Remove', 710, 369);
    ctx.fillText('   → up(&mutex), up(&empty)', 710, 386);

    // Rule Reminder Box
    drawRoundedRect(ctx, 280, 295, 300, 125, 14, '#fffbeb', '#f59e0b', 1.8);
    ctx.fillStyle = '#92400e';
    ctx.font = 'bold 12px Heebo, sans-serif';
    ctx.fillText('⚠️ חוק הברזל בבעיית היצרן-צרכן:', 430, 322);
    ctx.font = '12px Heebo, sans-serif';
    ctx.fillText('לעולם אל תבצע down(&mutex) לפני', 430, 348);
    ctx.fillText('down(&empty) או down(&full)!', 430, 370);
    ctx.fillText('היפוך הסדר גורם ל-Deadlock מוחלט!', 430, 394);
  }

  renderLevel3(ctx) {
    const cx = 430;
    const cy = 280;
    const R = 148;

    // Circular Dining Table
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 13px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`ארוחות שהושלמו: ${this.l3.totalMeals}/${this.l3.targetMeals}`, cx, cy - 8);
    ctx.font = '11px Heebo, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText('הקש על פילוסוף HUNGRY להאכלה', cx, cy + 14);

    // 5 Philosophers around the table
    for (let i = 0; i < 5; i++) {
      const angle = (-Math.PI / 2) + (i * 2 * Math.PI / 5);
      const px = cx + R * Math.cos(angle);
      const py = cy + R * Math.sin(angle);
      const p = this.l3.philosophers[i];

      const fill = p.state === 'EATING' ? '#ecfdf5' : (p.state === 'HUNGRY' ? '#fff1f2' : '#f0f9ff');
      const stroke = p.state === 'EATING' ? '#059669' : (p.state === 'HUNGRY' ? '#e11d48' : '#0284c7');
      drawRoundedRect(ctx, px - 64, py - 34, 128, 68, 14, fill, stroke, 2.5);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px Heebo, sans-serif';
      ctx.fillText(p.name, px, py - 12);

      ctx.fillStyle = stroke;
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText(p.state, px, py + 6);

      ctx.fillStyle = '#475569';
      ctx.font = '10px Heebo, sans-serif';
      ctx.fillText(`רעב: ${Math.round(p.hunger)}% | מנות: ${p.meals}`, px, py + 24);
    }
  }

  renderTutorialOverlay(ctx, W, H) {
    drawRoundedRect(ctx, 60, 65, W - 120, H - 110, 20, '#ffffff', '#4f46e5', 3);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 18px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎮 איך משחקים ב-Overcooked CPU Kitchen?', W / 2, 105);

    const lines = [
      '• שלב 1 (Interactive Live Gantt Chef): תהליכונים ממתינים ב-Ready Queue.',
      '  - במצב SRTF: הקש תמיד על התהליכון עם זמן הריצה הנותר (Burst) הקצר ביותר כדי להכניסו ל-CPU ולבנות את ה-Gantt!',
      '• שלב 2 (Bounded Buffer N=4): נהל את סמפורי היצרן והצרכן בסדר החוקי:',
      '  - ליצרן: לחץ קודם על 1. down(&empty) ורק אז על 2. down(&mutex) -> Insert!',
      '  - לצרכן: לחץ קודם על 1. down(&full) ורק אז על 2. down(&mutex) -> Remove!',
      '• שלב 3 (5 הפילוסופים הסועדים): הקש על פילוסוף במצב HUNGRY כדי שיאכל (EATING) רק כששני שכניו אינם אוכלים!'
    ];
    ctx.textAlign = 'right';
    ctx.font = '14px Heebo, sans-serif';
    ctx.fillStyle = '#334155';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, W - 95, 150 + idx * 36);
    });

    drawRoundedRect(ctx, W / 2 - 90, H - 105, 180, 42, 12, '#4f46e5', '#3730a3', 1.5);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('הבנתי — חזרה למטבח ה-CPU!', W / 2, H - 79);
  }
}

export const CanvasGames12 = {
  SoundSynthesizer,
  ParticleSystem,
  KernelBorderControlGame,
  OvercookedCpuKitchenGame,
  mountKernelBorderControl(canvasEl, callbacks) {
    const game = new KernelBorderControlGame(canvasEl, callbacks);
    game.start();
    return game;
  },
  mountOvercookedCpuKitchen(canvasEl, callbacks) {
    const game = new OvercookedCpuKitchenGame(canvasEl, callbacks);
    game.start();
    return game;
  }
};

if (typeof window !== 'undefined') {
  window.OpenU = window.OpenU || {};
  window.OpenU.CanvasGames12 = CanvasGames12;
  window.CanvasGames12 = CanvasGames12;
}
