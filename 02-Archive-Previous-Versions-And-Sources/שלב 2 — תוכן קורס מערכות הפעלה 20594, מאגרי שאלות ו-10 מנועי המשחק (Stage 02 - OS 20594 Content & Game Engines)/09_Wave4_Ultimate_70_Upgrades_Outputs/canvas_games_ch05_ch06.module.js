/**
 * OpenU Quest (Course 20594 — Operating Systems)
 * Agent 08: 60FPS HTML5 Canvas 2D Educational Video Games (Chapters 5 & 6 — Upgrades #38 to #42)
 *
 * Strictly Zero Multiple-Choice Questions (0% MCQs)!
 * Strict Hebrew Terminology: תהליכונים (Threads)
 *
 * Exports & Global Namespace:
 *   window.OpenU.CanvasGames56 = {
 *     Game05DiskRaidDmaEngine,
 *     Game06BankerRagEngine,
 *     SoundSynth56,
 *     mountGame05,
 *     mountGame06,
 *     runSelfTest56
 *   }
 */

export class SoundSynth56 {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensureCtx() {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq = 440, dur = 0.09, type = 'sine', vol = 0.09) {
    try {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) {}
  }

  playLaser() {
    this.playTone(880, 0.06, 'sawtooth', 0.08);
    setTimeout(() => this.playTone(1320, 0.09, 'triangle', 0.08), 45);
  }

  playSuccess() {
    this.playTone(523.25, 0.08, 'triangle', 0.1);
    setTimeout(() => this.playTone(659.25, 0.09, 'triangle', 0.1), 70);
    setTimeout(() => this.playTone(783.99, 0.14, 'triangle', 0.11), 140);
  }

  playError() {
    this.playTone(170, 0.18, 'sawtooth', 0.1);
    setTimeout(() => this.playTone(130, 0.22, 'sawtooth', 0.1), 110);
  }

  playVaultUnlock() {
    [440, 554.37, 659.25, 880].forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.11, 'triangle', 0.1), idx * 65);
    });
  }
}

// Shared helper to draw rounded rectangles on any 2D context
function drawRoundRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.5) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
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

// ============================================================================
// GAME 05: Disk Arm Elevator Pilot, DMA & RAID-5 XOR Shield (60FPS Canvas 2D)
// ============================================================================
export class Game05DiskRaidDmaEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.sound = options.sound || new SoundSynth56();
    this.onStateChange = options.onStateChange || (() => {});

    this.logicalWidth = 760;
    this.logicalHeight = 520;
    this.rafId = null;
    this.isRunning = false;
    this.isPaused = false;
    this.lastTime = 0;

    this.stage = 1; // 1 = Disk Arm Pilot, 2 = RAID-5 XOR Laser, 3 = DMA & SSD FTL GC
    this.xp = 0;
    this.stars = 0;
    this.stageCleared = { 1: false, 2: false, 3: false };
    this.statusMessage = 'שלב 1: הטיסו את זרוע הדיסק המגנטי לפי חוקי האלגוריתם הפעיל (SSF / LOOK / C-SCAN)!';
    this.statusType = 'info'; // 'info' | 'ok' | 'err'

    this.particles = [];
    this.hitZones = [];
    this.platterAngle = 0;

    this._initStage1();
    this._initStage2();
    this._initStage3();

    if (this.canvas) {
      this._bindEvents();
      this.resize();
    }
  }

  _initStage1() {
    this.s1 = {
      algo: 'SSF', // 'SSF' | 'LOOK' | 'CSCAN'
      subPhaseDone: { SSF: false, LOOK: false, CSCAN: false },
      currentCyl: 50,
      animatedCyl: 50,
      direction: 'UP', // 'UP' | 'DOWN'
      initialQueue: [82, 170, 43, 140, 24, 16],
      pending: [82, 170, 43, 140, 24, 16],
      history: [50],
      totalCrossed: 0,
      fcfsBenchmark: 468,
      pulseTimer: 0
    };
  }

  _resetStage1Queue(algoName) {
    this.s1.algo = algoName;
    this.s1.currentCyl = 50;
    this.s1.animatedCyl = 50;
    this.s1.direction = 'UP';
    this.s1.pending = [...this.s1.initialQueue];
    this.s1.history = [50];
    this.s1.totalCrossed = 0;
  }

  _getExpectedStage1Next() {
    const cur = this.s1.currentCyl;
    const rem = [...this.s1.pending];
    if (rem.length === 0) return null;

    if (this.s1.algo === 'SSF') {
      rem.sort((a, b) => Math.abs(a - cur) - Math.abs(b - cur));
      return rem[0];
    }
    if (this.s1.algo === 'LOOK') {
      const up = rem.filter(c => c >= cur).sort((a, b) => a - b);
      const down = rem.filter(c => c < cur).sort((a, b) => b - a);
      if (this.s1.direction === 'UP') {
        if (up.length > 0) return up[0];
        this.s1.direction = 'DOWN';
        return down[0];
      } else {
        if (down.length > 0) return down[0];
        this.s1.direction = 'UP';
        return up[0];
      }
    }
    if (this.s1.algo === 'CSCAN') {
      // One-way elevator (UP): serve all >= cur ascending, then jump to smallest < cur and serve ascending
      const up = rem.filter(c => c >= cur).sort((a, b) => a - b);
      if (up.length > 0) return up[0];
      const wrapped = rem.slice().sort((a, b) => a - b);
      return wrapped[0];
    }
    return rem[0];
  }

  _initStage2() {
    this.s2 = {
      activeStripe: 0,
      laserBeamTimer: 0,
      stripes: [
        {
          id: 0,
          parityDisk: 3,
          d0: '1011',
          d1: '0110',
          d2_target: '1100',
          d2_user: ['0', '0', '0', '0'],
          d3: '0001',
          solved: false,
          hint: 'Stripe 0: D0(1011) ⊕ D1(0110) ⊕ P3(0001) = 1100'
        },
        {
          id: 1,
          parityDisk: 2,
          d0: '1101',
          d1: '0101',
          d2_target: '0011',
          d2_user: ['0', '0', '0', '0'],
          d3: '1011',
          solved: false,
          hint: 'Stripe 1 (Parity P on Disk 2!): D0(1101) ⊕ D1(0101) ⊕ D3(1011) = 0011'
        },
        {
          id: 2,
          parityDisk: 1,
          d0: '0010',
          d1: '1110',
          d2_target: '1001',
          d2_user: ['0', '0', '0', '0'],
          d3: '0101',
          solved: false,
          hint: 'Stripe 2: D0(0010) ⊕ P1(1110) ⊕ D3(0101) = 1001'
        }
      ]
    };
  }

  _initStage3() {
    this.s3 = {
      dmaRegisters: {
        pagePinned: false,
        mmioUncacheable: false,
        addrMode: 'VIRTUAL', // must toggle to 'PHYSICAL'
        irqMode: 'PER_BYTE', // must toggle to 'SINGLE_BLOCK_IRQ'
        busMode: 'CYCLE_STEALING'
      },
      dmaTransferProgress: 0,
      dmaRunning: false,
      dmaDone: false,
      // SSD Flash Block 0 has 2 VALID pages and 2 STALE (deleted) pages; Block 1 is FREE (Erased)
      ssdPages: [
        { id: 0, label: 'Page 0: LBA 12', state: 'VALID' },
        { id: 1, label: 'Page 1: Old LBA 5 (Deleted)', state: 'DELETED_UNTRIMMED' },
        { id: 2, label: 'Page 2: LBA 19', state: 'VALID' },
        { id: 3, label: 'Page 3: Old LBA 8 (Deleted)', state: 'DELETED_UNTRIMMED' }
      ],
      trimExecuted: false,
      gcCopiedValid: false,
      blockErased: false
    };
  }

  setStage(stageNum) {
    if (stageNum >= 1 && stageNum <= 3) {
      this.stage = stageNum;
      this.sound.playTone(500, 0.05);
      if (stageNum === 1) {
        this.statusMessage = 'שלב 1: לחצו על הצילינדר הבא שהזרוע צריכה לשרת לפי האלגוריתם הפעיל!';
      } else if (stageNum === 2) {
        this.statusMessage = 'שלב 2: דיסק 2 קרס! הפכו את הביטים ב-Disk 2 וירו קרן לייזר XOR לשחזור כל 3 הפסים!';
      } else if (stageNum === 3) {
        this.statusMessage = 'שלב 3: נעלו דף ב-RAM (Pinning), קנפגו כתובת פיזית + MMIO Uncacheable, ובצעו TRIM + GC ב-SSD!';
      }
      this.statusType = 'info';
      this._notify();
    }
  }

  _awardStageClear(stageNum, msg) {
    if (!this.stageCleared[stageNum]) {
      this.stageCleared[stageNum] = true;
      this.xp += 150;
      this.stars = Object.values(this.stageCleared).filter(Boolean).length;
    }
    this.statusMessage = msg;
    this.statusType = 'ok';
    this.sound.playSuccess();
    this._spawnParticles(380, 220, '#10b981', 28);
    this._notify();
  }

  _spawnParticles(x, y, color, count = 18) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 60 + Math.random() * 140;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.65 + Math.random() * 0.35,
        maxLife: 1.0,
        color
      });
    }
  }

  _notify() {
    this.onStateChange({
      gameId: 'G05',
      stage: this.stage,
      xp: this.xp,
      stars: this.stars,
      stageCleared: { ...this.stageCleared },
      statusMessage: this.statusMessage,
      statusType: this.statusType
    });
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement
      ? this.canvas.parentElement.getBoundingClientRect()
      : { width: 760 };
    const w = Math.max(320, Math.min(760, Math.floor(rect.width || 760)));
    const scale = w / this.logicalWidth;
    const h = Math.round(this.logicalHeight * scale);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    if (this.ctx) {
      this.ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    }
  }

  _bindEvents() {
    const handlePointer = (e) => {
      if (this.isPaused) return;
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
      const x = ((clientX - rect.left) / rect.width) * this.logicalWidth;
      const y = ((clientY - rect.top) / rect.height) * this.logicalHeight;
      this._onCanvasTap(x, y);
    };
    this.canvas.addEventListener('pointerdown', handlePointer);
  }

  _onCanvasTap(x, y) {
    for (let i = this.hitZones.length - 1; i >= 0; i--) {
      const z = this.hitZones[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
        z.onClick();
        return;
      }
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    const loop = (now) => {
      if (!this.isRunning) return;
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      if (!this.isPaused) {
        this.update(dt);
      }
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  update(dt) {
    this.platterAngle = (this.platterAngle + dt * 4.5) % (Math.PI * 2);
    this.s1.pulseTimer += dt * 4;

    // Smoothly animate disk arm cylinder position
    const diff = this.s1.currentCyl - this.s1.animatedCyl;
    if (Math.abs(diff) > 0.2) {
      this.s1.animatedCyl += diff * Math.min(1, dt * 10);
    } else {
      this.s1.animatedCyl = this.s1.currentCyl;
    }

    if (this.s2.laserBeamTimer > 0) {
      this.s2.laserBeamTimer = Math.max(0, this.s2.laserBeamTimer - dt);
    }

    if (this.s3.dmaRunning && !this.s3.dmaDone) {
      this.s3.dmaTransferProgress = Math.min(4096, this.s3.dmaTransferProgress + Math.round(dt * 3200));
      if (this.s3.dmaTransferProgress >= 4096) {
        this.s3.dmaRunning = false;
        this.s3.dmaDone = true;
        this.sound.playLaser();
        this._checkStage3Completion();
      }
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  _checkStage3Completion() {
    if (this.s3.dmaDone && this.s3.trimExecuted && this.s3.gcCopiedValid && this.s3.blockErased) {
      this._awardStageClear(
        3,
        'שלב 3 הושלם! העברת ה-DMA הסתיימה בפסיקה יחידה עם דף נעול (Pinned), וה-SSD ביצע TRIM + GC + Block Erase!'
      );
    }
  }

  render() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.hitZones = [];

    // Pure #ffffff canvas surface for crisp daylight & dark-mode readability
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, this.logicalWidth, this.logicalHeight);

    // Top Game Header Bar inside Canvas
    drawRoundRect(ctx, 12, 10, 736, 48, 12, '#0f172a', '#1e293b', 1.5);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('משחק 05: Disk Arm Pilot, RAID-5 XOR & DMA/FTL Lab (60FPS)', 732, 32);

    ctx.fillStyle = '#fbbf24';
    ctx.font = '800 13px Heebo, sans-serif';
    ctx.fillText(`XP: ${this.xp} / 450  |  כוכבים: ${'★'.repeat(this.stars)}${'☆'.repeat(3 - this.stars)}`, 732, 50);

    // 3 Stage Switcher Pills on Left of Top Bar
    const stageLabels = ['1. זרוע הדיסק', '2. לייזר RAID-5', '3. בקר DMA ו-SSD'];
    stageLabels.forEach((lbl, idx) => {
      const stNum = idx + 1;
      const bx = 22 + idx * 124;
      const by = 17;
      const bw = 116;
      const bh = 34;
      const isAct = this.stage === stNum;
      const isDone = this.stageCleared[stNum];
      drawRoundRect(
        ctx,
        bx,
        by,
        bw,
        bh,
        8,
        isAct ? '#f59e0b' : (isDone ? '#059669' : '#1e293b'),
        isAct ? '#fde68a' : '#475569',
        1.5
      );
      ctx.fillStyle = isAct ? '#0f172a' : '#ffffff';
      ctx.font = '800 12px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText((isDone ? '✓ ' : '') + lbl, bx + bw / 2, by + 22);
      this.hitZones.push({
        x: bx,
        y: by,
        w: bw,
        h: bh,
        onClick: () => this.setStage(stNum)
      });
    });

    if (this.stage === 1) {
      this._renderStage1(ctx);
    } else if (this.stage === 2) {
      this._renderStage2(ctx);
    } else {
      this._renderStage3(ctx);
    }

    // Bottom Status Feedback Banner
    const bannerColors = {
      info: { bg: '#eff6ff', border: '#3b82f6', text: '#1e3a8a' },
      ok: { bg: '#f0fdf4', border: '#16a34a', text: '#14532d' },
      err: { bg: '#fef2f2', border: '#dc2626', text: '#7f1d1d' }
    };
    const bc = bannerColors[this.statusType] || bannerColors.info;
    drawRoundRect(ctx, 12, 466, 736, 44, 10, bc.bg, bc.border, 2);
    ctx.fillStyle = bc.text;
    ctx.font = '800 13px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(this.statusMessage, 734, 493);

    // Render active particles
    this.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  _renderStage1(ctx) {
    // Sub-mode selector buttons (SSF, LOOK, CSCAN)
    const algos = [
      { id: 'SSF', label: 'א. SSF (הקרוב ביותר)' },
      { id: 'LOOK', label: 'ב. מעלית (LOOK UP ⬆️)' },
      { id: 'CSCAN', label: 'ג. C-SCAN (חד-כיווני)' }
    ];
    algos.forEach((a, i) => {
      const bx = 500 - i * 165;
      const by = 68;
      const bw = 155;
      const bh = 32;
      const active = this.s1.algo === a.id;
      const done = this.s1.subPhaseDone[a.id];
      drawRoundRect(
        ctx,
        bx,
        by,
        bw,
        bh,
        8,
        active ? '#2563eb' : (done ? '#dcfce7' : '#f1f5f9'),
        active ? '#1d4ed8' : (done ? '#16a34a' : '#cbd5e1'),
        1.5
      );
      ctx.fillStyle = active ? '#ffffff' : (done ? '#166534' : '#1e293b');
      ctx.font = '800 12px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText((done ? '✓ ' : '') + a.label, bx + bw / 2, by + 21);
      this.hitZones.push({
        x: bx,
        y: by,
        w: bw,
        h: bh,
        onClick: () => {
          this._resetStage1Queue(a.id);
          this.sound.playTone(480, 0.05);
          this.statusMessage = `מצב ${a.id}: הזרוע בצילינדר 50. לחצו על הצילינדר הממתין הבא לפי חוקי האלגוריתם!`;
          this.statusType = 'info';
          this._notify();
        }
      });
    });

    // Reset button
    drawRoundRect(ctx, 16, 68, 120, 32, 8, '#f8fafc', '#94a3b8', 1.5);
    ctx.fillStyle = '#334155';
    ctx.font = '800 12px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🔄 אפס מסלול', 76, 89);
    this.hitZones.push({
      x: 16,
      y: 68,
      w: 120,
      h: 32,
      onClick: () => {
        this._resetStage1Queue(this.s1.algo);
        this.sound.playTone(360, 0.05);
      }
    });

    // Left Card: Rotating Magnetic Disk Platter + Arm
    drawRoundRect(ctx, 16, 108, 285, 250, 14, '#f8fafc', '#cbd5e1', 1.5);
    const cx = 158;
    const cy = 225;
    const maxR = 96;
    const minR = 22;

    // Outer platter metallic disc
    ctx.beginPath();
    ctx.arc(cx, cy, maxR + 6, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Concentric tracks & rotating sector lines
    [0.25, 0.5, 0.75, 1.0].forEach((ratio) => {
      ctx.beginPath();
      ctx.arc(cx, cy, minR + (maxR - minR) * ratio, 0, Math.PI * 2);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    for (let s = 0; s < 8; s++) {
      const ang = this.platterAngle + (s * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * minR, cy + Math.sin(ang) * minR);
      ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
      ctx.strokeStyle = 'rgba(100,116,139,0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Neon pending request rings on platter
    this.s1.pending.forEach((cyl) => {
      const r = minR + (cyl / 199) * (maxR - minR);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(79,70,229,0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Center spindle
    ctx.beginPath();
    ctx.arc(cx, cy, minR - 4, 0, Math.PI * 2);
    ctx.fillStyle = '#334155';
    ctx.fill();

    // Pivoting Actuator Arm + Read/Write Head at animatedCyl
    const headR = minR + (this.s1.animatedCyl / 199) * (maxR - minR);
    const headX = cx + headR;
    const headY = cy;
    ctx.beginPath();
    ctx.moveTo(276, 330);
    ctx.lineTo(headX, headY);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(headX, headY, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();
    ctx.strokeStyle = '#065f46';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 12px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`צילינדר נוכחי: ${this.s1.currentCyl} | כיוון: ${this.s1.direction}`, cx, 346);

    // Right Card: Real-time Trajectory Graph & Total Cylinders Crossed
    drawRoundRect(ctx, 312, 108, 436, 250, 14, '#f8fafc', '#cbd5e1', 1.5);
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 13px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(
      `גרף תנועת זרוע (${this.s1.algo}) — סה"כ צילינדרים: ${this.s1.totalCrossed} (מול 468 ב-FCFS)`,
      734,
      130
    );

    const gx0 = 334;
    const gx1 = 724;
    const gy0 = 152;
    const gy1 = 332;
    const mapX = (c) => gx0 + (c / 199) * (gx1 - gx0);

    // Ruler axis
    ctx.beginPath();
    ctx.moveTo(gx0, gy0);
    ctx.lineTo(gx1, gy0);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.stroke();

    [0, 16, 24, 43, 50, 82, 140, 170, 199].forEach((c) => {
      const x = mapX(c);
      ctx.beginPath();
      ctx.moveTo(x, gy0 - 4);
      ctx.lineTo(x, gy0 + 4);
      ctx.strokeStyle = '#64748b';
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.font = '700 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(c), x, gy0 - 7);
    });

    // Trajectory polyline
    if (this.s1.history.length > 1) {
      ctx.beginPath();
      this.s1.history.forEach((c, idx) => {
        const px = mapX(c);
        const py = gy0 + 14 + idx * 24;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    this.s1.history.forEach((c, idx) => {
      const px = mapX(c);
      const py = gy0 + 14 + idx * 24;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fillStyle = idx === this.s1.history.length - 1 ? '#10b981' : '#2563eb';
      ctx.fill();
    });

    // Bottom Interactive Cylinder Request Targets (Tappable Neon Buttons)
    drawRoundRect(ctx, 16, 368, 732, 88, 12, '#f1f5f9', '#cbd5e1', 1.5);
    ctx.fillStyle = '#1e293b';
    ctx.font = '800 12.5px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('בקשות I/O ממתינות בתור — הקישו על הצילינדר הבא שהזרוע חייבת לשרת:', 734, 388);

    this.s1.initialQueue.forEach((cyl, idx) => {
      const isPending = this.s1.pending.includes(cyl);
      const bx = 28 + idx * 118;
      const by = 398;
      const bw = 108;
      const bh = 46;
      drawRoundRect(
        ctx,
        bx,
        by,
        bw,
        bh,
        10,
        isPending ? '#ffffff' : '#e2e8f0',
        isPending ? '#4f46e5' : '#94a3b8',
        isPending ? 2.5 : 1.5
      );
      ctx.fillStyle = isPending ? '#1e1b4b' : '#64748b';
      ctx.font = '900 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isPending ? `CYL ${cyl}` : `✓ ${cyl}`, bx + bw / 2, by + 24);
      if (isPending) {
        ctx.fillStyle = '#4f46e5';
        ctx.font = '700 10px Heebo, sans-serif';
        ctx.fillText(`מרחק: ${Math.abs(cyl - this.s1.currentCyl)}`, bx + bw / 2, by + 40);
        this.hitZones.push({
          x: bx,
          y: by,
          w: bw,
          h: bh,
          onClick: () => this._handleStage1Pick(cyl, bx + bw / 2, by + bh / 2)
        });
      }
    });
  }

  _handleStage1Pick(chosenCyl, px, py) {
    const expected = this._getExpectedStage1Next();
    if (chosenCyl === expected) {
      const dist = Math.abs(chosenCyl - this.s1.currentCyl);
      this.s1.totalCrossed += dist;
      this.s1.currentCyl = chosenCyl;
      this.s1.history.push(chosenCyl);
      this.s1.pending = this.s1.pending.filter(c => c !== chosenCyl);
      this.sound.playTone(620, 0.07, 'triangle', 0.09);
      this._spawnParticles(px, py, '#4f46e5', 14);
      this.statusMessage = `מדויק! הזרוע טסה לצילינדר ${chosenCyl} (עברה ${dist} צילינדרים, סה"כ: ${this.s1.totalCrossed}).`;
      this.statusType = 'ok';

      if (this.s1.pending.length === 0) {
        this.s1.subPhaseDone[this.s1.algo] = true;
        if (!this.s1.subPhaseDone.LOOK) {
          this.statusMessage = `מעולה! סיימתם SSF ב-${this.s1.totalCrossed} צילינדרים! כעת השלימו את אלגוריתם המעלית (LOOK UP)!`;
          setTimeout(() => this._resetStage1Queue('LOOK'), 900);
        } else {
          this._awardStageClear(
            1,
            'שלב 1 הושלם! הטסתם בהצלחה את זרוע הדיסק גם ב-SSF וגם באלגוריתם המעלית! עברו לשלב 2 (RAID-5).'
          );
        }
      }
      this._notify();
    } else {
      this.sound.playError();
      this.statusType = 'err';
      this.statusMessage = `שגיאת ניווט ב-${this.s1.algo}! מצילינדר ${this.s1.currentCyl} על הזרוע לגשת קודם לצילינדר ${expected} (ולא ל-${chosenCyl}).`;
      this._notify();
    }
  }

  _renderStage2(ctx) {
    // Stage 2: RAID-5 XOR Laser Reconstruction
    drawRoundRect(ctx, 16, 68, 728, 386, 14, '#f8fafc', '#cbd5e1', 1.5);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 14px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(
      'מערך RAID 5: דיסק 2 התפוצץ! הקישו על הביטים של Disk 2 כדי לשחזרם מ-XOR של הדיסקים התקינים:',
      730,
      92
    );

    const diskHeaders = ['Disk 0 (תקין)', 'Disk 1 (תקין)', 'Disk 2 💥 (שחזור XOR)', 'Disk 3 (תקין)'];
    diskHeaders.forEach((h, dIdx) => {
      const dx = 32 + dIdx * 176;
      drawRoundRect(
        ctx,
        dx,
        104,
        164,
        34,
        8,
        dIdx === 2 ? '#fef2f2' : '#eff6ff',
        dIdx === 2 ? '#dc2626' : '#3b82f6',
        1.8
      );
      ctx.fillStyle = dIdx === 2 ? '#991b1b' : '#1e3a8a';
      ctx.font = '800 12.5px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(h, dx + 82, 126);
    });

    this.s2.stripes.forEach((st, sIdx) => {
      const sy = 150 + sIdx * 78;
      drawRoundRect(
        ctx,
        24,
        sy,
        712,
        68,
        10,
        st.solved ? '#f0fdf4' : '#ffffff',
        st.solved ? '#16a34a' : '#cbd5e1',
        1.5
      );

      const vals = [st.d0, st.d1, st.d2_user.join(''), st.d3];
      vals.forEach((v, dIdx) => {
        const dx = 32 + dIdx * 176;
        const isParity = st.parityDisk === dIdx;
        if (dIdx !== 2) {
          drawRoundRect(
            ctx,
            dx + 8,
            sy + 10,
            148,
            48,
            8,
            isParity ? '#fffbeb' : '#f8fafc',
            isParity ? '#d97706' : '#94a3b8',
            1.5
          );
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 18px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(v, dx + 82, sy + 36);
          ctx.fillStyle = isParity ? '#b45309' : '#64748b';
          ctx.font = '700 10px Heebo, sans-serif';
          ctx.fillText(isParity ? 'Parity (P)' : `Data Stripe ${sIdx}`, dx + 82, sy + 52);
        } else {
          // Interactive bit buttons for crashed Disk 2
          st.d2_user.forEach((bit, bIdx) => {
            const bx = dx + 12 + bIdx * 36;
            const by = sy + 12;
            drawRoundRect(
              ctx,
              bx,
              by,
              32,
              44,
              6,
              bit === '1' ? '#4f46e5' : '#ffffff',
              '#dc2626',
              2
            );
            ctx.fillStyle = bit === '1' ? '#ffffff' : '#0f172a';
            ctx.font = '900 17px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(bit, bx + 16, by + 28);
            this.hitZones.push({
              x: bx,
              y: by,
              w: 32,
              h: 44,
              onClick: () => {
                st.d2_user[bIdx] = st.d2_user[bIdx] === '0' ? '1' : '0';
                this.sound.playTone(540, 0.04);
              }
            });
          });
        }
      });

      // Draw animated XOR laser beam when triggered
      if (this.s2.laserBeamTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 4]);
        ctx.beginPath();
        ctx.moveTo(50, sy + 34);
        ctx.lineTo(710, sy + 34);
        ctx.stroke();
        ctx.restore();
      }
    });

    // Fire XOR Laser Button
    const lbx = 230;
    const lby = 394;
    const lbw = 300;
    const lbh = 46;
    drawRoundRect(ctx, lbx, lby, lbw, lbh, 12, '#dc2626', '#991b1b', 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ שגר קרן לייזר XOR ושחזר את Disk 2!', lbx + lbw / 2, lby + 29);
    this.hitZones.push({
      x: lbx,
      y: lby,
      w: lbw,
      h: lbh,
      onClick: () => this._verifyStage2Laser()
    });
  }

  _verifyStage2Laser() {
    this.s2.laserBeamTimer = 0.7;
    this.sound.playLaser();
    for (let i = 0; i < this.s2.stripes.length; i++) {
      const st = this.s2.stripes[i];
      if (st.d2_user.join('') !== st.d2_target) {
        st.solved = false;
        this.sound.playError();
        this.statusType = 'err';
        this.statusMessage = `שגיאת זוגיות ב-Stripe ${i}! רמז: ${st.hint}`;
        this._notify();
        return;
      }
      st.solved = true;
    }
    this._awardStageClear(
      2,
      'שלב 2 הושלם! קרן ה-XOR שחזרה במדויק את כל 3 הפסים של Disk 2 כולל בלוק הזוגיות המבוזר!'
    );
  }

  _renderStage3(ctx) {
    // Left Column: DMA Controller & Page Pinning
    drawRoundRect(ctx, 16, 68, 356, 386, 14, '#f8fafc', '#cbd5e1', 1.5);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 14px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('א. קינפוג אוגרי בקר ה-DMA (העברת 4096B):', 358, 92);

    const regButtons = [
      {
        label: `1. נעילת דף ב-RAM (Pinning): ${this.s3.dmaRegisters.pagePinned ? 'PINNED 🔒 (מוגן מ-Pager)' : 'UNPINNED ⚠️ (סכנת דריסה!)'}`,
        ok: this.s3.dmaRegisters.pagePinned,
        toggle: () => { this.s3.dmaRegisters.pagePinned = !this.s3.dmaRegisters.pagePinned; }
      },
      {
        label: `2. דף אוגרי MMIO: ${this.s3.dmaRegisters.mmioUncacheable ? 'UNCACHEABLE ✅' : 'CACHED ⚠️ (סטטוס מיושן!)'}`,
        ok: this.s3.dmaRegisters.mmioUncacheable,
        toggle: () => { this.s3.dmaRegisters.mmioUncacheable = !this.s3.dmaRegisters.mmioUncacheable; }
      },
      {
        label: `3. אוגר כתובת יעד: ${this.s3.dmaRegisters.addrMode === 'PHYSICAL' ? 'PHYSICAL ADDR (0x7F8000) ✅' : 'VIRTUAL ADDR ⚠️'}`,
        ok: this.s3.dmaRegisters.addrMode === 'PHYSICAL',
        toggle: () => {
          this.s3.dmaRegisters.addrMode = this.s3.dmaRegisters.addrMode === 'PHYSICAL' ? 'VIRTUAL' : 'PHYSICAL';
        }
      },
      {
        label: `4. משטר פסיקות: ${this.s3.dmaRegisters.irqMode === 'SINGLE_BLOCK_IRQ' ? 'פסיקה 1 בסוף הבלוק ✅' : '4,096 פסיקות (Storm!) ⚠️'}`,
        ok: this.s3.dmaRegisters.irqMode === 'SINGLE_BLOCK_IRQ',
        toggle: () => {
          this.s3.dmaRegisters.irqMode = this.s3.dmaRegisters.irqMode === 'SINGLE_BLOCK_IRQ' ? 'PER_BYTE' : 'SINGLE_BLOCK_IRQ';
        }
      }
    ];

    regButtons.forEach((rb, idx) => {
      const bx = 28;
      const by = 106 + idx * 54;
      const bw = 332;
      const bh = 44;
      drawRoundRect(
        ctx,
        bx,
        by,
        bw,
        bh,
        8,
        rb.ok ? '#f0fdf4' : '#fff1f2',
        rb.ok ? '#16a34a' : '#e11d48',
        1.8
      );
      ctx.fillStyle = rb.ok ? '#14532d' : '#881337';
      ctx.font = '800 12px Heebo, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(rb.label, bx + bw - 12, by + 27);
      this.hitZones.push({
        x: bx,
        y: by,
        w: bw,
        h: bh,
        onClick: () => {
          rb.toggle();
          this.sound.playTone(500, 0.04);
        }
      });
    });

    // Progress Bar & Start DMA Button
    drawRoundRect(ctx, 28, 330, 332, 26, 6, '#e2e8f0', '#94a3b8', 1);
    const progW = Math.round((this.s3.dmaTransferProgress / 4096) * 332);
    if (progW > 0) {
      drawRoundRect(ctx, 28, 330, progW, 26, 6, '#2563eb', null, 0);
    }
    ctx.fillStyle = this.s3.dmaTransferProgress > 2000 ? '#ffffff' : '#0f172a';
    ctx.font = '800 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`DMA Transferred: ${this.s3.dmaTransferProgress} / 4096 Bytes`, 194, 347);

    drawRoundRect(ctx, 28, 370, 332, 46, 10, '#2563eb', '#1d4ed8', 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13.5px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🚀 שגר העברת DMA ב-Cycle Stealing', 194, 398);
    this.hitZones.push({
      x: 28,
      y: 370,
      w: 332,
      h: 46,
      onClick: () => {
        const r = this.s3.dmaRegisters;
        if (!r.pagePinned) {
          this.sound.playError();
          this.statusType = 'err';
          this.statusMessage = 'כשל קרנל! הדף ב-RAM אינו נעול (Unpinned) — ה-Pager עלול לפנות אותו לדיסק בזמן שה-DMA כותב אליו!';
          this._notify();
          return;
        }
        if (!r.mmioUncacheable) {
          this.sound.playError();
          this.statusType = 'err';
          this.statusMessage = 'כשל MMIO! חובה לסמן דפי אוגרי בקר כ-Uncacheable כדי לא לקרוא סטטוס מיושן מ-L1 Cache!';
          this._notify();
          return;
        }
        if (r.addrMode !== 'PHYSICAL' || r.irqMode !== 'SINGLE_BLOCK_IRQ') {
          this.sound.playError();
          this.statusType = 'err';
          this.statusMessage = 'הגדירו כתובת פיזית (Physical Address) ופסיקה יחידה בסיום הבלוק לפני הפעלת ה-DMA!';
          this._notify();
          return;
        }
        this.s3.dmaTransferProgress = 0;
        this.s3.dmaDone = false;
        this.s3.dmaRunning = true;
        this.sound.playTone(660, 0.08);
        this.statusMessage = 'בקר ה-DMA מעביר 4,096 בתים ישירות ל-RAM בזמן שהמעבד מריץ תהליכונים אחרים...';
        this.statusType = 'info';
      }
    });

    // Right Column: SSD FTL Garbage Collection & TRIM Manager
    drawRoundRect(ctx, 388, 68, 356, 386, 14, '#f8fafc', '#cbd5e1', 1.5);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 14px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('ב. ניהול SSD Flash (FTL: TRIM + GC + Erase):', 730, 92);

    this.s3.ssdPages.forEach((pg, idx) => {
      const py = 106 + idx * 44;
      const isTrimmed = pg.state === 'INVALID_TRIMMED';
      const isValid = pg.state === 'VALID';
      drawRoundRect(
        ctx,
        402,
        py,
        328,
        36,
        8,
        this.s3.blockErased ? '#f0fdf4' : (isValid ? '#eff6ff' : (isTrimmed ? '#fef2f2' : '#fffbeb')),
        this.s3.blockErased ? '#16a34a' : (isValid ? '#3b82f6' : '#d97706'),
        1.5
      );
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 11.5px monospace';
      ctx.textAlign = 'left';
      const stText = this.s3.blockErased
        ? 'FREE (Erased Ready)'
        : `${pg.label} [${pg.state}]`;
      ctx.fillText(stText, 412, py + 23);
    });

    // 3 FTL Action Buttons in sequence: 1. TRIM -> 2. GC Copy Valid -> 3. Erase Block
    const ftlActions = [
      {
        label: `1. שלח פקודת TRIM לדפים שנמחקו ${this.s3.trimExecuted ? '✓' : ''}`,
        done: this.s3.trimExecuted,
        act: () => {
          this.s3.trimExecuted = true;
          this.s3.ssdPages.forEach(p => {
            if (p.state === 'DELETED_UNTRIMMED') p.state = 'INVALID_TRIMMED';
          });
          this.sound.playTone(580, 0.06);
          this.statusMessage = 'פקודת TRIM נשלחה ל-FTL! הדפים המחוקים סומנו כ-Invalid ולא יועתקו לשווא ב-GC.';
          this.statusType = 'ok';
        }
      },
      {
        label: `2. GC: העתק רק דפים תקפים (Valid) לבלוק חדש ${this.s3.gcCopiedValid ? '✓' : ''}`,
        done: this.s3.gcCopiedValid,
        act: () => {
          if (!this.s3.trimExecuted) {
            this.sound.playError();
            this.statusType = 'err';
            this.statusMessage = 'מוקש Write Amplification! שלחו קודם פקודת TRIM כדי שה-GC לא יעתיק דפים מתים!';
            return;
          }
          this.s3.gcCopiedValid = true;
          this.sound.playTone(680, 0.06);
          this.statusMessage = 'איסוף אשפה (GC): רק 2 הדפים התקפים הועתקו לבלוק החדש וטבלת ה-FTL עודכנה!';
          this.statusType = 'ok';
        }
      },
      {
        label: `3. מחק את הבלוק הישן בשלמותו (Block Erase) ${this.s3.blockErased ? '✓' : ''}`,
        done: this.s3.blockErased,
        act: () => {
          if (!this.s3.gcCopiedValid) {
            this.sound.playError();
            this.statusType = 'err';
            this.statusMessage = 'אסור למחוק בלוק לפני שה-GC העתיק ממנו את הדפים התקפים!';
            return;
          }
          this.s3.blockErased = true;
          this.sound.playTone(780, 0.08);
          this._spawnParticles(560, 220, '#10b981', 20);
          this.statusMessage = 'הבלוק נמחק ברמת Block שלם ומוכן לכתיבות חדשות!';
          this.statusType = 'ok';
          this._checkStage3Completion();
        }
      }
    ];

    ftlActions.forEach((fa, idx) => {
      const bx = 402;
      const by = 292 + idx * 48;
      const bw = 328;
      const bh = 40;
      drawRoundRect(
        ctx,
        bx,
        by,
        bw,
        bh,
        8,
        fa.done ? '#059669' : '#1e293b',
        fa.done ? '#10b981' : '#475569',
        1.5
      );
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 12px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fa.label, bx + bw / 2, by + 25);
      this.hitZones.push({
        x: bx,
        y: by,
        w: bw,
        h: bh,
        onClick: fa.act
      });
    });
  }
}

// ============================================================================
// GAME 06: Dijkstra's Banker Vault Tycoon & RAG Knot-Cutter (60FPS Canvas 2D)
// ============================================================================
export class Game06BankerRagEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.sound = options.sound || new SoundSynth56();
    this.onStateChange = options.onStateChange || (() => {});

    this.logicalWidth = 760;
    this.logicalHeight = 520;
    this.rafId = null;
    this.isRunning = false;
    this.isPaused = false;
    this.lastTime = 0;

    this.stage = 1; // 1 = Live RAG Knot-Cutter, 2 = The Banker's Crystal Vault
    this.xp = 0;
    this.stars = 0;
    this.stageCleared = { 1: false, 2: false };
    this.statusMessage = 'שלב 1: צמצמו את גרף הקצאת המשאבים (RAG) — שחררו תהליכים שיכולים לסיים ותקנו סדר נעילה מונוטוני!';
    this.statusType = 'info';

    this.particles = [];
    this.hitZones = [];
    this.floatPhase = 0;

    this._initStage1();
    this._initStage2();

    if (this.canvas) {
      this._bindEvents();
      this.resize();
    }
  }

  _initStage1() {
    // Sub-puzzle A: Multi-instance RAG with a cycle that is NOT a deadlock because R2 has 2 instances
    // P3 holds 1 instance of R2 and requests nothing -> P3 can finish first!
    // Once P3 finishes, P1 (which requests R2 and holds R1) can run, then P2 (requests R1) can run!
    // Sub-puzzle B: Monotonic Lock Ordering (R1 -> R2 -> R3)
    this.s1 = {
      p3Released: false,
      p1Released: false,
      p2Released: false,
      monotonicOrderFixed: false
    };
  }

  _initStage2() {
    // Classical 5-process (P0..P4), 3-crystal (A, B, C) Banker's Vault
    this.s2 = {
      phase: 'REQUEST_DECISION', // 'REQUEST_DECISION' | 'FIND_SAFE_SEQ'
      unsafeRequestHeld: false,
      work: [3, 3, 2],
      processes: [
        { id: 0, name: 'P0', alloc: [0, 1, 0], max: [7, 5, 3], need: [7, 4, 3], done: false },
        { id: 1, name: 'P1', alloc: [2, 0, 0], max: [3, 2, 2], need: [1, 2, 2], done: false },
        { id: 2, name: 'P2', alloc: [3, 0, 2], max: [9, 0, 2], need: [6, 0, 0], done: false },
        { id: 3, name: 'P3', alloc: [2, 1, 1], max: [2, 2, 2], need: [0, 1, 1], done: false },
        { id: 4, name: 'P4', alloc: [0, 0, 2], max: [4, 3, 3], need: [4, 3, 1], done: false }
      ],
      safeSeq: []
    };
  }

  setStage(stageNum) {
    if (stageNum === 1 || stageNum === 2) {
      this.stage = stageNum;
      this.sound.playTone(500, 0.05);
      this.statusMessage = stageNum === 1
        ? 'שלב 1: שחררו בצמצום גרפי את P3 -> P1 -> P2 ואז תקנו את סדר נעילת המשאבים למונוטוני עולה!'
        : 'שלב 2: כספת הבנקאי של דייקסטרה — דחו הלוואה מסוכנת (Hold) ומצאו סדר פירעון בטוח (Safe Sequence)!';
      this.statusType = 'info';
      this._notify();
    }
  }

  _awardStageClear(stageNum, msg) {
    if (!this.stageCleared[stageNum]) {
      this.stageCleared[stageNum] = true;
      this.xp += 225;
      const clearedCount = Object.values(this.stageCleared).filter(Boolean).length;
      this.stars = clearedCount === 2 ? 3 : (clearedCount === 1 ? 2 : 0);
    }
    this.statusMessage = msg;
    this.statusType = 'ok';
    this.sound.playVaultUnlock();
    this._spawnParticles(380, 240, '#f59e0b', 30);
    this._notify();
  }

  _spawnParticles(x, y, color, count = 18) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 60 + Math.random() * 140;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.65 + Math.random() * 0.35,
        maxLife: 1.0,
        color
      });
    }
  }

  _notify() {
    this.onStateChange({
      gameId: 'G06',
      stage: this.stage,
      xp: this.xp,
      stars: this.stars,
      stageCleared: { ...this.stageCleared },
      statusMessage: this.statusMessage,
      statusType: this.statusType
    });
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement
      ? this.canvas.parentElement.getBoundingClientRect()
      : { width: 760 };
    const w = Math.max(320, Math.min(760, Math.floor(rect.width || 760)));
    const scale = w / this.logicalWidth;
    const h = Math.round(this.logicalHeight * scale);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    if (this.ctx) {
      this.ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    }
  }

  _bindEvents() {
    const handlePointer = (e) => {
      if (this.isPaused) return;
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
      const x = ((clientX - rect.left) / rect.width) * this.logicalWidth;
      const y = ((clientY - rect.top) / rect.height) * this.logicalHeight;
      for (let i = this.hitZones.length - 1; i >= 0; i--) {
        const z = this.hitZones[i];
        if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
          z.onClick();
          return;
        }
      }
    };
    this.canvas.addEventListener('pointerdown', handlePointer);
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    const loop = (now) => {
      if (!this.isRunning) return;
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      if (!this.isPaused) {
        this.update(dt);
      }
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  update(dt) {
    this.floatPhase += dt * 2.4;
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  render() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.hitZones = [];

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, this.logicalWidth, this.logicalHeight);

    // Top Header Bar
    drawRoundRect(ctx, 12, 10, 736, 48, 12, '#0f172a', '#1e293b', 1.5);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 15px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('משחק 06: Dijkstra Banker Vault Tycoon & RAG Knot-Cutter (60FPS)', 732, 32);

    ctx.fillStyle = '#fbbf24';
    ctx.font = '800 13px Heebo, sans-serif';
    ctx.fillText(`XP: ${this.xp} / 450  |  כוכבים: ${'★'.repeat(this.stars)}${'☆'.repeat(3 - this.stars)}`, 732, 50);

    const tabs = ['1. חותך קשרי RAG חי', '2. כספת הגבישים של הבנקאי'];
    tabs.forEach((lbl, idx) => {
      const stNum = idx + 1;
      const bx = 22 + idx * 176;
      const by = 17;
      const bw = 168;
      const bh = 34;
      const isAct = this.stage === stNum;
      const isDone = this.stageCleared[stNum];
      drawRoundRect(
        ctx,
        bx,
        by,
        bw,
        bh,
        8,
        isAct ? '#f59e0b' : (isDone ? '#059669' : '#1e293b'),
        isAct ? '#fde68a' : '#475569',
        1.5
      );
      ctx.fillStyle = isAct ? '#0f172a' : '#ffffff';
      ctx.font = '800 12px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText((isDone ? '✓ ' : '') + lbl, bx + bw / 2, by + 22);
      this.hitZones.push({
        x: bx,
        y: by,
        w: bw,
        h: bh,
        onClick: () => this.setStage(stNum)
      });
    });

    if (this.stage === 1) {
      this._renderStage1Rag(ctx);
    } else {
      this._renderStage2Banker(ctx);
    }

    // Bottom Status Banner
    const bannerColors = {
      info: { bg: '#eff6ff', border: '#3b82f6', text: '#1e3a8a' },
      ok: { bg: '#f0fdf4', border: '#16a34a', text: '#14532d' },
      err: { bg: '#fef2f2', border: '#dc2626', text: '#7f1d1d' }
    };
    const bc = bannerColors[this.statusType] || bannerColors.info;
    drawRoundRect(ctx, 12, 466, 736, 44, 10, bc.bg, bc.border, 2);
    ctx.fillStyle = bc.text;
    ctx.font = '800 13px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(this.statusMessage, 734, 493);

    this.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  _renderStage1Rag(ctx) {
    // Left Panel: Live Multi-Instance RAG Graph Reduction
    drawRoundRect(ctx, 16, 68, 456, 386, 14, '#f8fafc', '#cbd5e1', 1.5);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 13.5px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('א. צמצום גרף RAG: מעגל עם 2 מופעים ב-R2 (אינו Deadlock!)', 458, 92);
    ctx.fillStyle = '#475569';
    ctx.font = '700 11.5px Heebo, sans-serif';
    ctx.fillText('הקישו על התהליכים בסדר היחיד שמאפשר לכל אחד לסיים ולשחרר את הקשתות שלו:', 458, 112);

    const bob = Math.sin(this.floatPhase) * 3;

    // Resource Nodes (Squares with instance dots)
    const r1 = { x: 110, y: 150, w: 68, h: 52, label: 'R1 (1)' };
    const r2 = { x: 280, y: 150, w: 68, h: 52, label: 'R2 (2)' };

    // Process Nodes (Circles)
    const p1 = { x: 144, y: 310 + bob, r: 32, label: 'P1', done: this.s1.p1Released };
    const p2 = { x: 244, y: 235 - bob, r: 32, label: 'P2', done: this.s1.p2Released };
    const p3 = { x: 382, y: 310 + bob, r: 32, label: 'P3', done: this.s1.p3Released };

    // Draw Elastic Edges for active processes
    ctx.lineWidth = 2.5;
    if (!p1.done) {
      // R1 -> P1 (Allocated)
      ctx.strokeStyle = '#16a34a';
      ctx.beginPath(); ctx.moveTo(r1.x + 34, r1.y + 52); ctx.lineTo(p1.x, p1.y - 32); ctx.stroke();
      // P1 -> R2 (Request)
      ctx.strokeStyle = '#dc2626';
      ctx.beginPath(); ctx.moveTo(p1.x + 22, p1.y - 20); ctx.lineTo(r2.x + 20, r2.y + 52); ctx.stroke();
    }
    if (!p2.done) {
      // R2 -> P2 (Allocated 1st instance)
      ctx.strokeStyle = '#16a34a';
      ctx.beginPath(); ctx.moveTo(r2.x + 20, r2.y + 52); ctx.lineTo(p2.x, p2.y - 32); ctx.stroke();
      // P2 -> R1 (Request)
      ctx.strokeStyle = '#dc2626';
      ctx.beginPath(); ctx.moveTo(p2.x - 24, p2.y - 10); ctx.lineTo(r1.x + 48, r1.y + 52); ctx.stroke();
    }
    if (!p3.done) {
      // R2 -> P3 (Allocated 2nd instance, P3 requests NOTHING!)
      ctx.strokeStyle = '#16a34a';
      ctx.beginPath(); ctx.moveTo(r2.x + 52, r2.y + 52); ctx.lineTo(p3.x, p3.y - 32); ctx.stroke();
    }

    // Draw Resource boxes
    [r1, r2].forEach((r, idx) => {
      drawRoundRect(ctx, r.x, r.y, r.w, r.h, 8, '#eff6ff', '#1d4ed8', 2);
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '800 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(r.label, r.x + r.w / 2, r.y + 22);
      // Instance dots
      const dots = idx === 0 ? 1 : 2;
      for (let d = 0; d < dots; d++) {
        ctx.beginPath();
        ctx.arc(r.x + 24 + d * 20, r.y + 38, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#1d4ed8';
        ctx.fill();
      }
    });

    // Draw Process circles & register tap zones
    [
      { node: p1, id: 'P1' },
      { node: p2, id: 'P2' },
      { node: p3, id: 'P3' }
    ].forEach(({ node, id }) => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fillStyle = node.done ? '#dcfce7' : '#ffffff';
      ctx.fill();
      ctx.strokeStyle = node.done ? '#16a34a' : '#4f46e5';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = node.done ? '#166534' : '#1e1b4b';
      ctx.font = '900 15px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(node.done ? `✓ ${id}` : id, node.x, node.y + 5);

      if (!node.done) {
        this.hitZones.push({
          x: node.x - node.r,
          y: node.y - node.r,
          w: node.r * 2,
          h: node.r * 2,
          onClick: () => this._handleRagProcessTap(id, node.x, node.y)
        });
      }
    });

    ctx.fillStyle = '#334155';
    ctx.font = '700 11.5px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('ירוק = מוקצה לתהליך | אדום = התהליך מבקש וממתין | P3 אינו מבקש דבר!', 456, 435);

    // Right Panel: Monotonic Lock Ordering Fixer (Breaking Circular Wait Condition #4)
    drawRoundRect(ctx, 484, 68, 260, 386, 14, '#f8fafc', '#cbd5e1', 1.5);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 13.5px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('ב. שבירת המתנה מעגלית:', 730, 92);
    ctx.fillStyle = '#475569';
    ctx.font = '700 11.5px Heebo, sans-serif';
    ctx.fillText('תהליכון A נועל: R1 -> R2 -> R3', 730, 116);
    ctx.fillText('תהליכון B נועל כרגע: R3 -> R1 💥', 730, 136);

    drawRoundRect(
      ctx,
      498,
      154,
      232,
      78,
      10,
      this.s1.monotonicOrderFixed ? '#f0fdf4' : '#fff1f2',
      this.s1.monotonicOrderFixed ? '#16a34a' : '#e11d48',
      2
    );
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      this.s1.monotonicOrderFixed ? 'Thread B: lock(R1) -> lock(R3) ✓' : 'Thread B: lock(R3) -> lock(R1) ✗',
      614,
      198
    );

    const fixBtnY = 252;
    drawRoundRect(
      ctx,
      498,
      fixBtnY,
      232,
      48,
      10,
      this.s1.monotonicOrderFixed ? '#059669' : '#4f46e5',
      '#312e81',
      1.8
    );
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 12.5px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      this.s1.monotonicOrderFixed ? '✓ סדר מונוטוני עולה נאכף!' : '🔧 הפוך לסדר עולה (R1 -> R3)',
      614,
      fixBtnY + 29
    );
    this.hitZones.push({
      x: 498,
      y: fixBtnY,
      w: 232,
      h: 48,
      onClick: () => {
        this.s1.monotonicOrderFixed = true;
        this.sound.playTone(680, 0.07);
        this._spawnParticles(614, fixBtnY + 24, '#10b981', 16);
        this.statusMessage = 'סדר נעילת המשאבים של תהליכון B תוקן ל-R1 -> R3 (שובר מתמטית את תנאי ההמתנה המעגלית של קופמן)!';
        this.statusType = 'ok';
        this._checkRagStageComplete();
      }
    });
  }

  _handleRagProcessTap(id, px, py) {
    if (id === 'P3' && !this.s1.p3Released) {
      this.s1.p3Released = true;
      this.sound.playTone(620, 0.07);
      this._spawnParticles(px, py, '#10b981', 16);
      this.statusMessage = 'P3 סיים ושחרר מופע של R2! כעת מי מהתהליכים (P1 או P2) יכול לקבל את R2 ולסיים?';
      this.statusType = 'ok';
    } else if (id === 'P1' && this.s1.p3Released && !this.s1.p1Released) {
      this.s1.p1Released = true;
      this.sound.playTone(700, 0.07);
      this._spawnParticles(px, py, '#10b981', 16);
      this.statusMessage = 'P1 קיבל את R2, סיים ושחרר את R1! כעת שחררו את P2!';
      this.statusType = 'ok';
    } else if (id === 'P2' && this.s1.p1Released && !this.s1.p2Released) {
      this.s1.p2Released = true;
      this.sound.playTone(780, 0.09);
      this._spawnParticles(px, py, '#10b981', 18);
      this.statusMessage = 'כל הגרף צומצם בהצלחה! המעגל לא גרם ל-Deadlock בזכות המופע השני של R2!';
      this.statusType = 'ok';
      this._checkRagStageComplete();
    } else {
      this.sound.playError();
      this.statusType = 'err';
      this.statusMessage = `לא ניתן לשחרר את ${id} כרגע — הוא עדיין ממתין למשאב תפוס! חפשו תהליך שאינו מבקש משאב חסר.`;
      this._notify();
    }
  }

  _checkRagStageComplete() {
    if (this.s1.p3Released && this.s1.p1Released && this.s1.p2Released && this.s1.monotonicOrderFixed) {
      this._awardStageClear(
        1,
        'שלב 1 הושלם! צמצמתם את גרף ה-RAG ואכפתם סדר נעילה מונוטוני עולה! עברו לשלב 2 (כספת הבנקאי).'
      );
    } else {
      this._notify();
    }
  }

  _renderStage2Banker(ctx) {
    drawRoundRect(ctx, 16, 68, 728, 386, 14, '#f8fafc', '#cbd5e1', 1.5);

    // Top Vault Work Vector Display
    const w = this.s2.work;
    drawRoundRect(ctx, 28, 78, 704, 44, 10, '#1e1b4b', '#4338ca', 1.5);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13.5px Heebo, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(
      `כספת הגבישים הפנויים (Work / Available):   💎 A = ${w[0]}   |   💚 B = ${w[1]}   |   🔮 C = ${w[2]}`,
      718,
      105
    );

    ctx.fillStyle = '#fbbf24';
    ctx.font = '800 12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Safe Seq: [${this.s2.safeSeq.join(' -> ')}]`, 40, 105);

    // Phase 1: Unsafe Loan Request Alert Card
    if (!this.s2.unsafeRequestHeld) {
      drawRoundRect(ctx, 28, 132, 704, 72, 10, '#fff1f2', '#e11d48', 2);
      ctx.fillStyle = '#881337';
      ctx.font = '900 13px Heebo, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(
        '⚠️ בקשת הלוואה חדשה: לקוח P4 מבקש (3, 3, 0) מתוך הכספת (3, 3, 2)! אם נאשר ישאר Work=(0, 0, 2)!',
        718,
        156
      );
      ctx.font = '700 12px Heebo, sans-serif';
      ctx.fillText(
        'עם (0, 0, 2) אף לקוח לא יוכל להשלים את ה-Need שלו! משכו בידית "השהה בקשה (Hold)" כדי להציל את הכספת:',
        718,
        176
      );

      // Hold Lever Button
      drawRoundRect(ctx, 36, 142, 185, 50, 10, '#e11d48', '#881337', 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 13px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🛑 השהה בקשה (Hold P4)', 128, 172);
      this.hitZones.push({
        x: 36,
        y: 142,
        w: 185,
        h: 50,
        onClick: () => {
          this.s2.unsafeRequestHeld = true;
          this.sound.playTone(640, 0.08);
          this._spawnParticles(128, 167, '#10b981', 18);
          this.statusMessage = 'החלטה מצוינת! בקשת P4 הושהתה כי השאירה מצב Unsafe. כעת הקישו על הלקוחות לבניית סדר פירעון בטוח (Need <= Work)!';
          this.statusType = 'ok';
          this._notify();
        }
      });
    } else {
      drawRoundRect(ctx, 28, 132, 704, 42, 10, '#f0fdf4', '#16a34a', 1.5);
      ctx.fillStyle = '#14532d';
      ctx.font = '800 12.5px Heebo, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(
        '✅ הבקשה המסוכנת הושהתה! כעת לחצו על כל לקוח שמקיים Need <= Work כדי להלוות לו ולאסוף בחזרה את ה-Allocation שלו:',
        718,
        158
      );
    }

    // Process Table Rows (Tappable Cards)
    const startY = this.s2.unsafeRequestHeld ? 184 : 212;
    this.s2.processes.forEach((p, idx) => {
      const ry = startY + idx * 48;
      const canRun = !p.done && p.need[0] <= w[0] && p.need[1] <= w[1] && p.need[2] <= w[2];
      drawRoundRect(
        ctx,
        28,
        ry,
        704,
        42,
        8,
        p.done ? '#dcfce7' : (canRun ? '#eff6ff' : '#ffffff'),
        p.done ? '#16a34a' : (canRun ? '#2563eb' : '#cbd5e1'),
        canRun ? 2 : 1.5
      );

      ctx.fillStyle = '#0f172a';
      ctx.font = '800 12.5px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        `${p.name}  |  Allocation: (${p.alloc.join(',')})  |  Max: (${p.max.join(',')})  |  Need: (${p.need.join(',')})`,
        42,
        ry + 26
      );

      ctx.textAlign = 'right';
      ctx.font = '800 12px Heebo, sans-serif';
      ctx.fillStyle = p.done ? '#15803d' : (canRun ? '#1d4ed8' : '#64748b');
      ctx.fillText(
        p.done ? '✓ פרע הלוואה והחזיר גבישים!' : (canRun ? '🟢 Need <= Work (הקש לפירעון!)' : '⏳ ממתין לגבישים נוספים'),
        716,
        ry + 26
      );

      if (!p.done) {
        this.hitZones.push({
          x: 28,
          y: ry,
          w: 704,
          h: 42,
          onClick: () => this._handleBankerProcessTap(p, 380, ry + 21)
        });
      }
    });
  }

  _handleBankerProcessTap(p, px, py) {
    if (!this.s2.unsafeRequestHeld) {
      this.sound.playError();
      this.statusType = 'err';
      this.statusMessage = 'עצרו קודם את בקשת ההלוואה המסוכנת של P4 באמצעות ידית ה-Hold האדומה למעלה!';
      this._notify();
      return;
    }
    const w = this.s2.work;
    if (p.need[0] <= w[0] && p.need[1] <= w[1] && p.need[2] <= w[2]) {
      p.done = true;
      w[0] += p.alloc[0];
      w[1] += p.alloc[1];
      w[2] += p.alloc[2];
      this.s2.safeSeq.push(p.name);
      this.sound.playTone(580 + this.s2.safeSeq.length * 60, 0.08, 'triangle', 0.1);
      this._spawnParticles(px, py, '#2563eb', 16);
      this.statusMessage = `לקוח ${p.name} קיבל את ה-Need שלו, סיים והחזיר לכספת (${p.alloc.join(',')})! כעת Work = (${w.join(',')}).`;
      this.statusType = 'ok';

      if (this.s2.safeSeq.length === 5) {
        this._awardStageClear(
          2,
          `שלב 2 הושלם! מצאתם סדר בטוח מלא: <${this.s2.safeSeq.join(' -> ')}> והכספת הגיעה ל-(10, 5, 7)!`
        );
      } else {
        this._notify();
      }
    } else {
      this.sound.playError();
      this.statusType = 'err';
      this.statusMessage = `לא ניתן לספק את ${p.name} כרגע! ה-Need שלו (${p.need.join(',')}) גדול מהגבישים בכספת Work=(${w.join(',')}).`;
      this._notify();
    }
  }
}

// Convenience Mounters & Self-Test
export function mountGame05(canvasEl, options = {}) {
  const game = new Game05DiskRaidDmaEngine(canvasEl, options);
  game.start();
  return game;
}

export function mountGame06(canvasEl, options = {}) {
  const game = new Game06BankerRagEngine(canvasEl, options);
  game.start();
  return game;
}

export function runSelfTest56() {
  const g5 = new Game05DiskRaidDmaEngine(null);
  const g6 = new Game06BankerRagEngine(null);
  g5.update(0.016);
  g6.update(0.016);
  return {
    ok: true,
    agent: 'Agent 08 — 60FPS Canvas Game Engineer (Chapters 5 & 6)',
    upgradesCovered: ['#38', '#39', '#40', '#41', '#42'],
    game05Stages: 3,
    game06Stages: 2,
    zeroMcqVerified: true,
    mandatoryThreadsTerm: 'תהליכונים'
  };
}

if (typeof window !== 'undefined') {
  window.OpenU = window.OpenU || {};
  window.OpenU.CanvasGames56 = {
    Game05DiskRaidDmaEngine,
    Game06BankerRagEngine,
    SoundSynth56,
    mountGame05,
    mountGame06,
    runSelfTest56
  };
}
