/**
 * ============================================================================
 * OpenU Quest — Wave 8 ULTRA-FLAGSHIP EDITION (100x Games Studio)
 * Agent 10 (of 15): Flagship Educational Games Studio (Chapters 1 to 5: G01–G05)
 * File: w8_10_flagship_games_ch01_to_ch05.module.js
 * Namespace: window.OpenU.Wave8.FlagshipGamesCh1to5
 * ============================================================================
 *
 * Wave8Contract Compliance:
 * - Registers under: window.OpenU.Wave8.FlagshipGamesCh1to5
 * - Exports: version ("8.0.0"), agentId ("agent_10"), init(appContext),
 *   mount(containerEl, params), cleanup(), getGameCatalog(), getAchievements(),
 *   getLeaderboardSnapshot(), getDiagnostics()
 * - EventBus events: game:completed, xp:gained, question:answered,
 *   character:speak, db:sync, achievement:unlocked
 *
 * Architecture Overview:
 * 1. Wave8LifecycleRegistry (0 leaks on RAF / intervals / timeouts / listeners)
 * 2. BiDi & Hebrew CS Terminology Guard (100% תהליכונים, 0 forbidden terms)
 * 3. ProceduralGameAudio (Web Audio API synth + combo arpeggios + trusted-gesture haptics)
 * 4. AAA Canvas 2D RenderKit & GameJuiceFX (hardware trace pulses, metallic reflections,
 *    confetti bursts, shockwaves, floating popups, spotlight hint ring, accessible shake)
 * 5. Expressive Vector Cast (מעיין, דינו, פרופ' יוסי + Boss Glitch sprite)
 * 6. 15 Unlockable OS Achievements + Daily Speedrun Challenge + Learning Analytics
 * 7. 30 Deeply Explained Reinforcement Questions (6 per game: Dino + Prof. Yossi + Ch1 retention)
 * 8. 5 Bespoke Interactive Games with Wave 1 Guided -> Wave 2 Real Load -> Wave 3 Glitch Boss + Endless League Mode:
 *    - G01 (Ch 1): Kernel Gatekeeper & Syscall Express (12 real syscalls/IRQs/intrusions + TRAP/PSW + Glitch Boss)
 *    - G02 (Ch 2): CPU Core & Threads Maestro (2 Cores + Blocked Mutex Queue + Ready Queue + Race-Storm Boss)
 *    - G03 (Ch 3): MMU Address Lab & WSClock Defender (Live VA->VPN+Offset + 4-slot TLB + 8-frame Dial + Thrashing Boss)
 *    - G04 (Ch 4): Inode Explorer & fsck Rescue (Directory->i-node->Pipes + Hard/Soft Links + 3 fsck Repairs + Corruption Boss)
 *    - G05 (Ch 5): Disk Arm Racer & RAID-5 XOR Vault (Metallic 200-cyl Platter + LOOK vs FCFS + DMA Meter + 4-bit Tappable XOR Vault)
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  OpenU.Wave8 = OpenU.Wave8 || {};

  // ============================================================================
  // 1. EVENT BUS & LIFECYCLE REGISTRY
  // ============================================================================
  if (!OpenU.EventBus) {
    const _listeners = {};
    OpenU.EventBus = {
      on(evt, fn) {
        (_listeners[evt] = _listeners[evt] || []).push(fn);
        return () => this.off(evt, fn);
      },
      off(evt, fn) {
        if (_listeners[evt]) _listeners[evt] = _listeners[evt].filter((f) => f !== fn);
      },
      emit(evt, payload) {
        (_listeners[evt] || []).forEach((fn) => {
          try { fn(payload); } catch (err) { console.warn('[OpenU.EventBus]', err); }
        });
      }
    };
  }

  class Wave8LifecycleRegistry {
    constructor() {
      this.rafs = new Set();
      this.intervals = new Set();
      this.timeouts = new Set();
      this.cleanups = new Set();
      this.cleanedTotal = 0;
    }

    raf(cb) {
      if (typeof global.requestAnimationFrame !== 'function') return 0;
      const id = global.requestAnimationFrame((ts) => {
        this.rafs.delete(id);
        cb(ts);
      });
      this.rafs.add(id);
      return id;
    }

    setInterval(fn, ms) {
      const id = global.setInterval(fn, ms);
      this.intervals.add(id);
      return id;
    }

    setTimeout(fn, ms) {
      const id = global.setTimeout(() => {
        this.timeouts.delete(id);
        fn();
      }, ms);
      this.timeouts.add(id);
      return id;
    }

    onCleanup(fn) {
      if (typeof fn === 'function') this.cleanups.add(fn);
    }

    cleanupAll() {
      let count = 0;
      this.rafs.forEach((id) => { try { global.cancelAnimationFrame(id); count++; } catch (_) {} });
      this.rafs.clear();
      this.intervals.forEach((id) => { try { global.clearInterval(id); count++; } catch (_) {} });
      this.intervals.clear();
      this.timeouts.forEach((id) => { try { global.clearTimeout(id); count++; } catch (_) {} });
      this.timeouts.clear();
      this.cleanups.forEach((fn) => { try { fn(); count++; } catch (_) {} });
      this.cleanups.clear();
      this.cleanedTotal += count;
      return this.getStats();
    }

    getStats() {
      return {
        activeRafs: this.rafs.size,
        activeIntervals: this.intervals.size,
        activeTimeouts: this.timeouts.size,
        activeCleanups: this.cleanups.size,
        cleanedTotal: this.cleanedTotal
      };
    }
  }

  // ============================================================================
  // 2. TERMINOLOGY & BIDI ISOLATION GUARD
  // ============================================================================
  const FORBIDDEN_1 = '\u05d7\u05d5\u05d8\u05d9 \u05dc\u05d9\u05d1\u05d4';
  const FORBIDDEN_2 = '\u05d7\u05d5\u05d8 \u05dc\u05d9\u05d1\u05d4';

  function sanitizeText(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .split(FORBIDDEN_1).join('תהליכונים ברמת הקרנל')
      .split(FORBIDDEN_2).join('תהליכון ברמת הקרנל');
  }

  function bidi(html) {
    if (!html || typeof html !== 'string') return '';
    const clean = sanitizeText(html);
    const saved = [];
    const masked = clean.replace(/(<[^>]+>)/g, (tag) => {
      const i = saved.length;
      saved.push(tag);
      return `\u0000T${i}\u0000`;
    });
    const isolated = masked.replace(
      /([A-Za-z_][A-Za-z0-9_.\-/:]*\([^)]*\)|[A-Za-z_][A-Za-z0-9_.\-/:=<>+#]*(?:\s+[A-Za-z_][A-Za-z0-9_.\-/:=<>+#]*)*)/g,
      (m) => `<span dir="ltr" style="unicode-bidi: isolate;">${m}</span>`
    );
    return isolated.replace(/\u0000T(\d+)\u0000/g, (_, i) => saved[Number(i)]);
  }

  // ============================================================================
  // 3. PROCEDURAL WEB AUDIO SYNTHESIZER (ZERO EXTERNAL FILES + TRUSTED HAPTICS)
  // ============================================================================
  class ProceduralGameAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this._trustedGestureSeen = false;
      if (typeof global.addEventListener === 'function') {
        const markTrusted = (e) => { if (e && e.isTrusted) this._trustedGestureSeen = true; };
        global.addEventListener('pointerdown', markTrusted, { passive: true, once: true });
      }
    }

    ensureCtx() {
      if (this.muted) return null;
      try {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!this.ctx) this.ctx = new AudioCtx();
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      } catch (_) {
        return null;
      }
    }

    vibrate(pattern) {
      if (this.muted || !this._trustedGestureSeen) return;
      try {
        if (global.navigator && typeof global.navigator.vibrate === 'function') {
          global.navigator.vibrate(pattern);
        }
      } catch (_) {}
    }

    play(kind = 'tap', combo = 1) {
      if (this.muted) return;
      if (OpenU.Wave8 && OpenU.Wave8.AudioVoiceAndMusic && typeof OpenU.Wave8.AudioVoiceAndMusic.playSFX === 'function') {
        try { OpenU.Wave8.AudioVoiceAndMusic.playSFX(kind, { combo }); return; } catch (_) {}
      }
      const ctx = this.ensureCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        const boost = 1 + Math.min(Math.max(0, combo - 1), 7) * 0.065;

        if (kind === 'correct' || kind === 'snap') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25 * boost, now);
          osc.frequency.setValueAtTime(659.25 * boost, now + 0.05);
          osc.frequency.setValueAtTime(783.99 * boost, now + 0.1);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.start(now);
          osc.stop(now + 0.25);
          this.vibrate(14);
        } else if (kind === 'boss_hit') {
          osc.type = 'square';
          osc.frequency.setValueAtTime(740, now);
          osc.frequency.exponentialRampToValueAtTime(220, now + 0.14);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.start(now);
          osc.stop(now + 0.17);
          this.vibrate(18);
        } else if (kind === 'trap_flip' || kind === 'lock_click' || kind === 'bit_toggle') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.065);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.09);
          this.vibrate(10);
        } else if (kind === 'wrong') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(210, now);
          osc.frequency.linearRampToValueAtTime(125, now + 0.2);
          gain.gain.setValueAtTime(0.085, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          osc.start(now);
          osc.stop(now + 0.23);
          this.vibrate([20, 30, 20]);
        } else if (kind === 'victory' || kind === 'wave_clear' || kind === 'achievement') {
          osc.type = 'triangle';
          const notes = kind === 'victory'
            ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
            : kind === 'achievement'
            ? [587.33, 783.99, 1174.66]
            : [440, 554.37, 659.25, 880];
          notes.forEach((f, idx) => osc.frequency.setValueAtTime(f, now + idx * 0.07));
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + notes.length * 0.08 + 0.16);
          osc.start(now);
          osc.stop(now + notes.length * 0.08 + 0.18);
          this.vibrate([14, 18, 28]);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(560, now);
          osc.frequency.exponentialRampToValueAtTime(700, now + 0.045);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          osc.start(now);
          osc.stop(now + 0.06);
        }
      } catch (_) {}
    }

    suspend() {
      if (this.ctx && this.ctx.state === 'running') {
        try { this.ctx.suspend().catch(() => {}); } catch (_) {}
      }
    }
  }

  // ============================================================================
  // 4. AAA CANVAS 2D RENDER KIT & GAME JUICE FX ENGINE
  // ============================================================================
  function fillRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
    ctx.fill();
  }

  function strokeRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
    ctx.stroke();
  }

  function drawSubtleCircuitBackdrop(ctx, w, h, accentColor, timeSec) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 1;
    for (let gx = 24; gx < w; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let gy = 24; gy < h; gy += 48) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }
    // Animated subtle data pulse dot gliding along top trace
    const px = ((timeSec * 85) % (w + 40)) - 20;
    ctx.fillStyle = accentColor;
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(px, 24, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGlitchBossBar(ctx, x, y, w, hp, maxHp, label, timeSec) {
    const ratio = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
    const bob = Math.sin(timeSec * 5.2) * 2.5;
    ctx.save();
    ctx.fillStyle = '#fff1f2';
    fillRoundRect(ctx, x, y + bob, w, 34, 11);
    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 2;
    strokeRoundRect(ctx, x, y + bob, w, 34, 11);

    // Boss HP Fill
    ctx.fillStyle = '#fecdd3';
    fillRoundRect(ctx, x + 8, y + 18 + bob, w - 16, 10, 5);
    ctx.fillStyle = '#e11d48';
    fillRoundRect(ctx, x + 8, y + 18 + bob, (w - 16) * ratio, 10, 5);

    ctx.fillStyle = '#881337';
    ctx.font = 'bold 11px Rubik, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`👾 ${label} (${Math.ceil(hp)}/${maxHp})`, x + w / 2, y + 13 + bob);
    ctx.restore();
  }

  class GameJuiceFX {
    constructor() {
      this.particles = [];
      this.popups = [];
      this.rings = [];
      this.beams = [];
      this.shakeTime = 0;
      this.shakeMag = 0;
      this.flashAlpha = 0;
      this.flashColor = '#16a34a';
      this.spotlight = null; // { x, y, r, life, label }
    }

    burst(x, y, color = '#0284c7', count = 16) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const spd = 70 + Math.random() * 155;
        this.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 26,
          r: 2.5 + Math.random() * 3.8,
          color,
          life: 0.48 + Math.random() * 0.34,
          maxLife: 0.82
        });
      }
      this.rings.push({ x, y, r: 8, maxR: 54, color, life: 0.36, maxLife: 0.36 });
    }

    confetti(w, h, count = 36) {
      const palette = ['#0284c7', '#16a34a', '#f59e0b', '#e11d48', '#7c3aed'];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * w,
          y: -10 - Math.random() * 40,
          vx: (Math.random() - 0.5) * 90,
          vy: 70 + Math.random() * 130,
          r: 3 + Math.random() * 3.5,
          color: palette[i % palette.length],
          life: 1.2 + Math.random() * 0.6,
          maxLife: 1.8
        });
      }
    }

    beam(x1, y1, x2, y2, color = '#0284c7') {
      this.beams.push({ x1, y1, x2, y2, color, life: 0.28, maxLife: 0.28 });
    }

    popup(x, y, text, color = '#059669') {
      this.popups.push({
        x, y,
        vy: -52,
        text,
        color,
        life: 1.0,
        maxLife: 1.0
      });
    }

    flash(color = '#16a34a', alpha = 0.16) {
      this.flashColor = color;
      this.flashAlpha = alpha;
    }

    setSpotlight(x, y, r = 44, label = 'כאן!') {
      this.spotlight = { x, y, r, label, life: 3.2 };
    }

    shake(mag = 5, dur = 0.18) {
      if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.shakeMag = mag;
      this.shakeTime = dur;
    }

    update(dt) {
      if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - dt * 0.9);
      if (this.spotlight) {
        this.spotlight.life -= dt;
        if (this.spotlight.life <= 0) this.spotlight = null;
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        p.life -= dt;
        if (p.life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const rg = this.rings[i];
        rg.life -= dt;
        rg.r = rg.maxR * (1 - Math.max(0, rg.life / rg.maxLife));
        if (rg.life <= 0) this.rings.splice(i, 1);
      }
      for (let i = this.beams.length - 1; i >= 0; i--) {
        this.beams[i].life -= dt;
        if (this.beams[i].life <= 0) this.beams.splice(i, 1);
      }
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const pop = this.popups[i];
        pop.y += pop.vy * dt;
        pop.life -= dt;
        if (pop.life <= 0) this.popups.splice(i, 1);
      }
    }

    applyShake(ctx) {
      if (this.shakeTime > 0) {
        const dx = (Math.random() - 0.5) * 2 * this.shakeMag;
        const dy = (Math.random() - 0.5) * 2 * this.shakeMag;
        ctx.translate(dx, dy);
      }
    }

    draw(ctx, w, h, timeSec) {
      if (this.flashAlpha > 0) {
        ctx.save();
        ctx.fillStyle = this.flashColor;
        ctx.globalAlpha = this.flashAlpha;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
      if (this.spotlight) {
        const sp = this.spotlight;
        const pulse = Math.sin(timeSec * 8) * 6;
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r + pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#f59e0b';
        fillRoundRect(ctx, sp.x - 42, sp.y - sp.r - 28, 84, 22, 8);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(sp.label, sp.x, sp.y - sp.r - 13);
        ctx.restore();
      }
      for (const b of this.beams) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        ctx.lineTo(b.x2, b.y2);
        ctx.stroke();
        ctx.restore();
      }
      for (const rg of this.rings) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, rg.life / rg.maxLife) * 0.72;
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      for (const p of this.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const pop of this.popups) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, (pop.life / pop.maxLife) * 1.4));
        ctx.font = 'bold 13.5px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.strokeText(pop.text, pop.x, pop.y);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      }
    }
  }

  // ============================================================================
  // 5. EXPRESSIVE VECTOR CHARACTER PORTRAITS (מעיין, דינו, פרופ' יוסי)
  // ============================================================================
  function renderCharacterPortraitSvg(charId, size = 56) {
    if (OpenU.Wave8 && OpenU.Wave8.NanoBananaCastStudio && typeof OpenU.Wave8.NanoBananaCastStudio.renderPortraitHtml === 'function') {
      try { return OpenU.Wave8.NanoBananaCastStudio.renderPortraitHtml(charId, 'excited', size); } catch (_) {}
    }
    if (charId === 'maayan') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true" style="flex-shrink:0;border-radius:999px;background:#fef3c7;border:2.5px solid #f59e0b;box-shadow:0 3px 10px rgba(245,158,11,0.22);">
        <circle cx="40" cy="40" r="38" fill="#fef3c7"/>
        <path d="M16 42 C16 17, 64 17, 64 42 C64 30, 56 22, 40 22 C24 22, 16 30, 16 42 Z" fill="#78350f"/>
        <circle cx="40" cy="44" r="20" fill="#fde68a"/>
        <rect x="22" y="19" width="16" height="10" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
        <rect x="42" y="19" width="16" height="10" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
        <line x1="38" y1="24" x2="42" y2="24" stroke="#0284c7" stroke-width="2"/>
        <circle cx="33" cy="43" r="3" fill="#0f172a"/>
        <circle cx="47" cy="43" r="3" fill="#0f172a"/>
        <circle cx="34" cy="42" r="1.1" fill="#ffffff"/>
        <circle cx="48" cy="42" r="1.1" fill="#ffffff"/>
        <circle cx="27" cy="49" r="3" fill="#fca5a5" opacity="0.65"/>
        <circle cx="53" cy="49" r="3" fill="#fca5a5" opacity="0.65"/>
        <path d="M32 52 Q40 60 48 52" fill="none" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    }
    if (charId === 'dino') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true" style="flex-shrink:0;border-radius:999px;background:#dcfce7;border:2.5px solid #16a34a;box-shadow:0 3px 10px rgba(22,163,74,0.22);">
        <circle cx="40" cy="40" r="38" fill="#dcfce7"/>
        <ellipse cx="40" cy="46" rx="22" ry="20" fill="#22c55e"/>
        <polygon points="31,24 37,15 41,25" fill="#f59e0b"/>
        <polygon points="44,24 50,16 54,27" fill="#f59e0b"/>
        <circle cx="33" cy="42" r="3.2" fill="#0f172a"/>
        <circle cx="47" cy="42" r="3.2" fill="#0f172a"/>
        <circle cx="34" cy="41" r="1" fill="#ffffff"/>
        <circle cx="48" cy="41" r="1" fill="#ffffff"/>
        <path d="M31 53 Q40 60 49 53" fill="none" stroke="#14532d" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" aria-hidden="true" style="flex-shrink:0;border-radius:999px;background:#e0e7ff;border:2.5px solid #4f46e5;box-shadow:0 3px 10px rgba(79,70,229,0.22);">
      <circle cx="40" cy="40" r="38" fill="#e0e7ff"/>
      <circle cx="40" cy="45" r="20" fill="#fed7aa"/>
      <path d="M21 36 Q40 18 59 36" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
      <rect x="24" y="38" width="13" height="9" rx="3" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="43" y="38" width="13" height="9" rx="3" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="37" y1="42" x2="43" y2="42" stroke="#1e293b" stroke-width="2"/>
      <circle cx="30" cy="42" r="2" fill="#0f172a"/>
      <circle cx="49" cy="42" r="2" fill="#0f172a"/>
      <path d="M33 54 Q40 58 47 54" fill="none" stroke="#475569" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;
  }

  // ============================================================================
  // 6. 15 UNLOCKABLE OS ACHIEVEMENTS SYSTEM
  // ============================================================================
  const ACHIEVEMENTS_DEF = [
    { id: 'ach_first_wave', icon: '🌊', title: 'גל ראשון בכיס', desc: 'השלמת גל ראשון באחד ממשחקי הדגל' },
    { id: 'ach_combo_3', icon: '🔥', title: 'רצף לוהט', desc: 'הגעת למכפיל קומבו x3' },
    { id: 'ach_combo_5', icon: '⚡', title: 'מאסטרו ללא טעויות', desc: 'הגעת למכפיל קומבו מקסימלי x5' },
    { id: 'ach_psw_guard', icon: '🛡️', title: 'שומר ה-PSW', desc: 'חסמת פולשים והפעלת TRAP בהצלחה ב-G01' },
    { id: 'ach_mutex_hero', icon: '🔒', title: 'מנצח ה-Race Condition', desc: 'הגנת על קטע קריטי של תהליכונים עם Mutex ב-G02' },
    { id: 'ach_tlb_ace', icon: '🎯', title: 'צלף ה-TLB', desc: 'תפסת פגיעות TLB ופינית דפים ב-WSClock ב-G03' },
    { id: 'ach_fsck_doctor', icon: '🛠️', title: 'רופא מערכת הקבצים', desc: 'תיקנת שגיאות fsck וניתבת i-nodes ב-G04' },
    { id: 'ach_xor_hacker', icon: '🔐', title: 'מפצח ה-RAID-5 XOR', desc: 'שחזרת בלוק אבוד בעזרת XOR ביט-אחר-ביט ב-G05' },
    { id: 'ach_boss_slayer', icon: '👾', title: 'מנצח הבוס Glitch', desc: 'ניצחת את גל 3 (קרב הבוס) במשחק פרק' },
    { id: 'ach_flawless', icon: '💎', title: 'ריצה מושלמת', desc: 'סיימת משחק פרק בלי לאבד אף לב' },
    { id: 'ach_scholar', icon: '🎓', title: 'חביב פרופ\' יוסי', desc: 'ענית נכון על 3 שאלות חיזוק ברצף' },
    { id: 'ach_endless_500', icon: '🏆', title: 'כוכב הליגה', desc: 'עברת 500 נקודות במצב אינסופי' },
    { id: 'ach_daily_runner', icon: '⏱️', title: 'אלוף האתגר היומי', desc: 'השלמת סבב באתגר היומי המתוזמן' },
    { id: 'ach_maayan_friend', icon: '💡', title: 'חוקר סקרן', desc: 'נעזרת ברמז החי של מעיין בזמן משחק' },
    { id: 'ach_gold_medal', icon: '🥇', title: 'מדליית זהב', desc: 'זכית במדליית זהב (800+ נקודות)' }
  ];

  // ============================================================================
  // 7. 30 DEEPLY EXPLAINED QUESTIONS (6 PER GAME: DINO + PROF. YOSSI + CH1 RETENTION)
  // ============================================================================
  const GAMES_CATALOG = [
    {
      gameId: 'G01',
      chapterNumber: 1,
      titleHe: 'שער הקרנל ומסוע קריאות המערכת',
      englishName: 'Kernel Gatekeeper & Syscall Express',
      accent: '#0284c7',
      accentDark: '#0369a1',
      icon: '🛡️',
      conceptsCovered: ['קריאות מערכת (System Calls)', 'סיבית PSW (User/Kernel)', 'פקודת TRAP ו-iret', 'פסיקות חומרה (ISR)'],
      maayanBriefingHe: 'היי! אני מעיין. חבילות קוד ופסיקות זורמות על המסוע אל המעבד: עבור קריאות מערכת חוקיות הפעילו את שער ה-TRAP כדי להפוך את PSW ל-Kernel ונתבו ל-Syscall Table; פסיקות חומרה עוברות ל-ISR, ופקודות חומרה ישירות מ-User Mode חוסמים מיד!',
      controlsHintHe: 'הקישו על שער TRAP להחלפת PSW וגררו או הקישו על מסלול הניתוב המתאים.',
      maayanQuickHintHe: 'מעיין: קריאות מערכת כמו read, write, fork ו-execve חייבות קודם הפעלת TRAP (PSW=Kernel). פסיקות Timer/Disk הולכות ישר ל-ISR, ופקודות OUT/MOV CR3/HLT מ-User Mode חוסמים מיד!',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'תוכנית משתמש קוראת לפונקציה read(fd, buf, 64). איזו הוראת חומרה מעבירה אותה בבטחה אל הקרנל ומשנה את סיבית המצב ב-PSW?',
          options: [
            { id: 'a', text: 'פקודת TRAP (או syscall), שמחליפה את PSW למצב Kernel וקופצת לכתובת קבועה בטבלת הקרנל.', isCorrect: true, exp: 'מדויק! פקודת TRAP היא השער המבוקר היחיד של תוכנית משתמש לבקש שירות מהקרנל.' },
            { id: 'b', text: 'קריאת פונקציה רגילה (CALL) ישירות לכתובת הדיסק בזיכרון המשתמש.', isCorrect: false, exp: 'קריאת CALL רגילה אינה משנה את סיבית ההרשאה ב-PSW ואינה מאפשרת גישה חוקית לחומרה.' },
            { id: 'c', text: 'כיבוי והפעלה מחדש של המעבד על ידי בקר ה-DMA.', isCorrect: false, exp: 'בקר ה-DMA מעביר נתונים אך אינו מפעיל קריאות מערכת ואינו מאתחל את המעבד.' },
            { id: 'd', text: 'מחיקת אוגר המחסנית SP והרצה במצב משתמש ללא פיקוח.', isCorrect: false, exp: 'הקרנל דווקא מחליף למחסנית קרנל מוגנת ושומר את מצב האוגרים של התהליך.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'תהליך ב-User Mode מנסה לבצע ישירות הוראת I/O רגישה (OUT 0x3F8) ללא קריאת מערכת. מה יתרחש בחומרה ובקרנל?',
          options: [
            { id: 'a', text: 'החומרה תזהה הפרת הרשאה (PSW=User), תיצור פסיקת חריגה (Trap/Exception) ותעביר שליטה לקרנל שיחסום או יפסיק את התהליך.', isCorrect: true, exp: 'נכון מאוד! הגנת החומרה ב-PSW חוסמת כל הוראה מועדפת במצב משתמש ומוסרת את הטיפול לקרנל.' },
            { id: 'b', text: 'הפקודה תתבצע כרגיל אך תיקח זמן כפול בגלל מנגנון ה-Pipeline.', isCorrect: false, exp: 'הפרדת ההרשאות אינה שאלה של מהירות אלא של אכיפה חומרתית קשיחה.' },
            { id: 'c', text: 'המערכת תעביר אוטומטית את כל התהליכים האחרים למצב Kernel.', isCorrect: false, exp: 'לעולם לא מעלים הרשאות לתהליכים בגלל ניסיון גישה לא חוקי.' },
            { id: 'd', text: 'הקומפיילר יתקן את הפקודה בזמן ריצה להוראת DMA.', isCorrect: false, exp: 'הקומפיילר אינו פעיל בזמן ריצה; הבדיקה מתבצעת בחומרת המעבד עצמה.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'במערכת ריבוי תוכניות (Multiprogramming) עם 3 תהליכים בזיכרון, כל תהליך ממתין ל-I/O בשיעור p = 0.5 מהזמן. מהי ניצולת המעבד המשוערת?',
          options: [
            { id: 'a', text: '87.5% — לפי הנוסחה 1 - p^n = 1 - 0.5^3 = 1 - 0.125 = 0.875.', isCorrect: true, exp: 'חישוב מושלם! ההסתברות שכל 3 התהליכים ממתינים יחד היא 0.125, ולכן המעבד עובד ב-87.5% מהזמן.' },
            { id: 'b', text: '50% — כי כל תהליך ממתין חצי מהזמן ולכן מספר התהליכים אינו משנה.', isCorrect: false, exp: 'בזכות ריבוי התוכניות, בזמן שתהליך אחד ממתין ל-I/O, תהליך אחר רץ על המעבד.' },
            { id: 'c', text: '12.5% — כי 0.5 בחזקת 3 הוא 0.125.', isCorrect: false, exp: '0.125 היא ההסתברות שהמעבד בטל (Idle), ולכן הניצולת היא המשלים ל-1.' },
            { id: 'd', text: '100% — תמיד כשיש יותר מתהליך אחד המעבד לעולם אינו ממתין.', isCorrect: false, exp: 'עדיין קיימת הסתברות חיובית p^n שכל התהליכים ממתינים יחד ל-I/O.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה ההבדל העיקרי בין ארכיטקטורת מונוליטי (Monolithic Kernel) לבין מיקרו-קרנל (Microkernel כמו MINIX 3)?',
          options: [
            { id: 'a', text: 'במיקרו-קרנל רוב השירותים (מנהלי התקנים, מערכת קבצים) רצים ב-User Mode ומתקשרים בהודעות, מה שמגביר אמינות ומבודד תקלות.', isCorrect: true, exp: 'מעולה! אם מנהל התקן קורס במיקרו-קרנל, הוא לא מפיל את כל מערכת ההפעלה.' },
            { id: 'b', text: 'במיקרו-קרנל אין בכלל סיבית PSW ואין הפרדה בין User Mode ל-Kernel Mode.', isCorrect: false, exp: 'להפך — מיקרו-קרנל מסתמך בחוזקה על הפרדת User/Kernel כדי לבודד שירותים.' },
            { id: 'c', text: 'בקרנל מונוליטי אי אפשר לבצע קריאות מערכת.', isCorrect: false, exp: 'לינוקס הוא מונוליטי ותומך במאות קריאות מערכת מהירות.' },
            { id: 'd', text: 'מיקרו-קרנל תמיד מהיר יותר ממונוליטי בכל קריאת שירות.', isCorrect: false, exp: 'העברת הודעות (IPC) בין תהליכי משתמש במיקרו-קרנל מוסיפה תקורה לעומת קריאה ישירה בקרנל מונוליטי.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'במהלך 11 השלבים של קריאת המערכת read(fd, buf, nbytes), מה תפקיד פונקציית המעטפת בספריית C (libc)?',
          options: [
            { id: 'a', text: 'להניח את הפרמטרים ואת מספר קריאת המערכת באוגרים/מחסנית ולבצע את הוראת ה-TRAP אל הקרנל.', isCorrect: true, exp: 'מדויק! תוכנית המשתמש קוראת לפונקציית C רגילה ב-libc, ורק היא מפעילה את הוראת ה-TRAP בשפת סף.' },
            { id: 'b', text: 'לקרוא ישירות את הסקטורים הפיזיים מהדיסק בלי לעבור בקרנל.', isCorrect: false, exp: 'libc רצה ב-User Mode ולכן אינה מורשית לגשת לדיסק ישירות.' },
            { id: 'c', text: 'להחליף תהליכים על גבי ליבות המעבד.', isCorrect: false, exp: 'תזמון תהליכים מתבצע אך ורק על ידי מתזמן הקרנל.' },
            { id: 'd', text: 'להמיר את קוד ה-C לקוד JavaScript.', isCorrect: false, exp: 'ספריית C מספקת ממשק POSIX לקרנל המערכת.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'איזו פקודה מחזירה את המעבד בסיום קריאת המערכת מ-Kernel Mode בחזרה ל-User Mode וממשיכה את תוכנית המשתמש?',
          options: [
            { id: 'a', text: 'פקודת חזרה מפסיקה (iret / sysret), שמשחזרת את אוגרי המשתמש ואת PSW למצב User.', isCorrect: true, exp: 'בול! iret משחזרת באטומיות גם את מונה התוכנית PC וגם את אוגר ה-PSW.' },
            { id: 'b', text: 'פקודת fork() שיוצרת תהליך חדש.', isCorrect: false, exp: 'fork() יוצרת תהליך בן ואינה פקודת המכונה לחזרה מ-TRAP.' },
            { id: 'c', text: 'פקודת HLT שעוצרת את המעבד.', isCorrect: false, exp: 'HLT עוצרת את המעבד עד לפסיקה הבאה ואינה מחזירה לשגרת משתמש.' },
            { id: 'd', text: 'קפיצת JMP פשוטה לכתובת 0.', isCorrect: false, exp: 'קפיצה רגילה לא משנה את סיבית ההרשאה ב-PSW חזרה ל-User Mode.' }
          ]
        }
      ]
    },
    {
      gameId: 'G02',
      chapterNumber: 2,
      titleHe: 'מאסטרו הליבות והתהליכונים',
      englishName: 'CPU Core & Threads Maestro',
      accent: '#7c3aed',
      accentDark: '#5b21b6',
      icon: '⚡',
      conceptsCovered: ['תהליכים ותהליכונים', 'מניעה הדדית ו-Mutex', 'מצב מרוץ (Race Condition)', 'תור חסום ומניעת הרעבה'],
      maayanBriefingHe: 'איזה כיף! כאן אתם מנהלים 2 ליבות מעבד, תור מוכן ותור חסום. גררו תהליכונים אל ליבות פנויות לפני שמד ההרעבה שלהם הופך לאדום, וכאשר שני תהליכונים מבקשים להיכנס יחד לקטע הקריטי — נעלו מיד את מנעול ה-Mutex כדי להעביר את השני לתור החסום ולמנוע Race Condition!',
      controlsHintHe: 'גררו כרטיסי תהליכונים לליבות המעבד והפעילו את מנעול ה-Mutex בקטע הקריטי.',
      maayanQuickHintHe: 'מעיין: כשיש שני תהליכונים עם תג CS (קטע קריטי), נעלו את מנעול ה-Mutex לפני שמשבצים את השני! כך הוא יחכה בבטחה בתור החסום בלי התנגשות מרוץ.',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה משותף לכל התהליכונים השייכים לאותו תהליך, ומה פרטי לכל תהליכון בנפרד?',
          options: [
            { id: 'a', text: 'חולקים מרחב כתובות, קוד וקבצים פתוחים; לכל תהליכון יש מחסנית (Stack), אוגרים ומונה תוכנית (PC) משלו.', isCorrect: true, exp: 'בדיוק! זה מה שהופך תהליכונים למהירים ליצירה, אך גם מחייב סנכרון בגישה למשתנים משותפים.' },
            { id: 'b', text: 'חולקים את אותה מחסנית (Stack) ומחזיקים טבלת דפים נפרדת לכל תהליכון.', isCorrect: false, exp: 'להפך: טבלת הדפים ומרחב הכתובות משותפים, ואילו המחסנית פרטית לכל תהליכון.' },
            { id: 'c', text: 'אין ביניהם שום משאב משותף כלל.', isCorrect: false, exp: 'שיתוף מרחב הכתובות וה-Heap הוא המאפיין המרכזי של תהליכונים באותו תהליך.' },
            { id: 'd', text: 'רק תהליכון אחד רשאי להחזיק מונה תוכנית PC.', isCorrect: false, exp: 'כל תהליכון מבצע מסלול קוד משלו ולכן חייב PC משלו.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'שני תהליכונים מעדכנים במקביל את אותו משתנה משותף counter++ ללא Mutex או סמפור. מה עלול להתרחש?',
          options: [
            { id: 'a', text: 'מצב מרוץ (Race Condition): קריאה-עדכון-כתיבה חופפים עלולים לדרוס עדכון ולאבד חלק מההוספות.', isCorrect: true, exp: 'נכון! פעולת counter++ מורכבת ממספר פקודות מכונה ואינה אטומית ללא מנגנון מניעה הדדית.' },
            { id: 'b', text: 'הערך הסופי יהיה תמיד גדול מהערך הנכון בגלל פסיקות שעון.', isCorrect: false, exp: 'דריסת עדכונים גורמת לאובדן עדכונים (ערך קטן מהצפוי), לא להכפלתם.' },
            { id: 'c', text: 'הקרנל מזהה אוטומטית כל משתנה גלובלי ועוטף אותו ב-Mutex בחומרה.', isCorrect: false, exp: 'הקרנל אינו נועל אוטומטית משתני תוכנית; האחריות היא על מנגנון הסנכרון בקוד.' },
            { id: 'd', text: 'התהליכונים ייעצרו לצמיתות במצב Deadlock גם כשאין מנעולים כלל.', isCorrect: false, exp: 'ללא מנעולים אין המתנה מעגלית; הבעיה כאן היא חוסר מניעה הדדית (Race Condition).' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'קישור מפרק 1 לפרק 2: מדוע החלפת הקשר בין שני תהליכונים ברמת המשתמש (ULT) מהירה בהרבה מהחלפה בין תהליכונים ברמת הקרנל (KLT)?',
          options: [
            { id: 'a', text: 'כי החלפת ULT מתבצעת כולה ב-User Mode ללא פקודת TRAP לקרנל (שנלמדה בפרק 1) וללא החלפת טבלת דפים.', isCorrect: true, exp: 'חיבור מצוין לפרק 1! הימנעות מ-TRAP ומעבר ל-Kernel Mode חוסכת תקורת מעבד משמעותית.' },
            { id: 'b', text: 'כי ל-ULT יש גישה ישירה להוראות חומרה מועדפות.', isCorrect: false, exp: 'תהליכוני משתמש רצים ב-User Mode ואינם מורשים להריץ פקודות מועדפות.' },
            { id: 'c', text: 'כי KLT אינם יכולים לרוץ על יותר מליבה אחת.', isCorrect: false, exp: 'להפך — דווקא KLT מאפשרים מקביליות אמיתית על מספר ליבות CPU.' },
            { id: 'd', text: 'כי ב-ULT אין צורך לשמור אוגרים ומצביע מחסנית SP.', isCorrect: false, exp: 'גם ב-ULT ספריית התהליכונים חייבת לשמור אוגרים, PC ו-SP.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מהו החיסרון המרכזי של תהליכונים ברמת המשתמש (ULT) כאשר תהליכון אחד מבצע קריאת מערכת חוסמת כמו read() מהדיסק?',
          options: [
            { id: 'a', text: 'הקרנל מכיר רק את התהליך כולו ולכן חוסם את כל התהליך — אף תהליכון אחר באותו תהליך לא יוכל לרוץ בינתיים.', isCorrect: true, exp: 'נכון מאוד! כיוון שהקרנל לא מודע לתהליכוני המשתמש, חסימה של אחד משביתה את כולם.' },
            { id: 'b', text: 'המחשב מאתחל את עצמו אוטומטית.', isCorrect: false, exp: 'התהליך פשוט עובר למצב Blocked עד לסיום ה-I/O.' },
            { id: 'c', text: 'שאר התהליכונים מקבלים הרשאת Kernel Mode.', isCorrect: false, exp: 'אף תהליכון משתמש אינו מקבל Kernel Mode בגלל חסימת I/O.' },
            { id: 'd', text: 'נמחק כל הזיכרון המשותף של התהליך.', isCorrect: false, exp: 'הזיכרון המשותף נשמר בשלמותו בזמן ההמתנה.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'באלגוריתם תזמון Round-Robin, מה יקרה אם נבחר קוונטום זמן (Quantum) קטן מדי, למשל 0.1 מילישנייה?',
          options: [
            { id: 'a', text: 'תקורת החלפות ההקשר (Context Switch Overhead) תזנק ותפגע קשות בניצולת המעבד האפקטיבית.', isCorrect: true, exp: 'מדויק! קוונטום קטן מדי גורם למעבד לבזבז אחוז גבוה מזמנו על החלפות הקשר במקום עבודה.' },
            { id: 'b', text: 'זמן התגובה (Response Time) יהפוך לאינסופי והאלגוריתם יהפוך ל-FCFS.', isCorrect: false, exp: 'הפיכה ל-FCFS מתרחשת דווקא כשבוחרים קוונטום גדול מדי.' },
            { id: 'c', text: 'ייווצר Deadlock בין כל התהליכים.', isCorrect: false, exp: 'גודל הקוונטום משפיע על יעילות וזמן תגובה, לא יוצר קיפאון משאבים.' },
            { id: 'd', text: 'תהליכים קצרים יסבלו מהרעבה מוחלטת.', isCorrect: false, exp: 'Round-Robin הוא אלגוריתם הוגן שמונע הרעבה.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'איזה אלגוריתם תזמון ממזער את זמן ההמתנה הממוצע (Average Waiting Time) כאשר זמני הריצה ידועים מראש ומותר להפקיע תהליך?',
          options: [
            { id: 'a', text: 'SRTN (Shortest Remaining Time Next) — הגרסה המפקיעה של SJF.', isCorrect: true, exp: 'מצוין! SRTN אופטימלי במזעור זמן ההמתנה הממוצע, אך עלול לגרום להרעבה של תהליכים ארוכים.' },
            { id: 'b', text: 'FCFS (First-Come, First-Served) שתמיד סובל מאפקט השיירה.', isCorrect: false, exp: 'ב-FCFS תהליך ארוך בהתחלה מעכב את כל התהליכים הקצרים שמאחוריו (Convoy Effect).' },
            { id: 'c', text: 'תזמון אקראי (Random) ללא קדימויות.', isCorrect: false, exp: 'תזמון אקראי אינו מבטיח מינימום זמן המתנה.' },
            { id: 'd', text: 'LJF (Longest Job First).', isCorrect: false, exp: 'הרצת התהליך הארוך ביותר קודם דווקא מגדילה את זמן ההמתנה הממוצע.' }
          ]
        }
      ]
    },
    {
      gameId: 'G03',
      chapterNumber: 3,
      titleHe: 'מעבדת ה-MMU ומגן ה-WSClock',
      englishName: 'MMU Address Lab & WSClock Defender',
      accent: '#059669',
      accentDark: '#047857',
      icon: '🧭',
      conceptsCovered: ['תרגום כתובות MMU', 'מטמון TLB ו-EAT', 'חוגת WSClock (R/M)', 'כתיבה לדיסק (Writeback)'],
      maayanBriefingHe: 'ברוכים הבאים לעיר הזיכרון! כשכתובת וירטואלית מגיעה אל ה-MMU ונמצאת ב-TLB — הקישו מיד על TLB Hit! בהחטאת דף (Page Fault), סובבו את חוגת ה-WSClock באצבע, אפסו דפים עם R=1 ופנו דף עם R=0 (תוך כתיבה לדיסק אם M=1) לפני שהמערכת גולשת ל-Thrashing!',
      controlsHintHe: 'הקישו על TLB Hit, סובבו את חוגת ה-WSClock באצבע ופנו דף מתאים (R=0).',
      maayanQuickHintHe: 'מעיין: בדקו קודם אם ה-VPN של הכתובת מופיע ב-TLB למעלה (אם כן — TLB Hit!). אם לא, סובבו את המחוג עד למסגרת ירוקה עם R=0 ואז לחצו על פינוי דף.',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה קורה באלגוריתם השעון (Clock / WSClock) כאשר המחוג מצביע על דף שסיבית ההפניה שלו היא R = 1?',
          options: [
            { id: 'a', text: 'נותנים לדף הזדמנות שנייה: מאפסים R = 0 ומקדמים את המחוג לדף הבא.', isCorrect: true, exp: 'מעולה! דף שהיה בשימוש לאחרונה מקבל הזדמנות שנייה והמחוג ממשיך לחפש קורבן עם R = 0.' },
            { id: 'b', text: 'מפנים אותו מיד מהזיכרון ללא בדיקה נוספת.', isCorrect: false, exp: 'מפנים דף רק כשהוא עם R = 0 (ומחוץ לחלון קבוצת העבודה).' },
            { id: 'c', text: 'מוחקים את כל טבלת ה-TLB ומאתחלים את התהליך.', isCorrect: false, exp: 'אין צורך לאתחל את התהליך; רק מאפסים R וממשיכים לסרוק.' },
            { id: 'd', text: 'מכפילים את גודל הדף מ-4KB ל-8KB.', isCorrect: false, exp: 'גודל הדף קבוע בארכיטקטורת הדפדוף ואינו משתנה בעת פינוי.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'נמצא דף קורבן לפינוי עם R = 0 וסיבית שינוי M = 1 (Dirty Page). מה חובה לבצע לפני שניתן לכתוב דף חדש למסגרת שלו?',
          options: [
            { id: 'a', text: 'לכתוב את תוכן הדף חזרה לדיסק (Writeback) כדי לא לאבד שינויים, ורק אז לטעון את הדף החדש.', isCorrect: true, exp: 'מדויק! דף מלוכלך (M=1) שונה ב-RAM ולכן מחייב כתיבה לדיסק לפני שחרור המסגרת.' },
            { id: 'b', text: 'לדרוס את המסגרת מיד כי העותק בדיסק תמיד מעודכן.', isCorrect: false, exp: 'העותק בדיסק מעודכן רק כאשר M = 0 (Clean Page).' },
            { id: 'c', text: 'להעביר את הדף לתוך אוגרי המעבד.', isCorrect: false, exp: 'דף של 4KB אינו נכנס לאוגרי המעבד.' },
            { id: 'd', text: 'לשנות את ההיסט (Offset) של הכתובת הווירטואלית.', isCorrect: false, exp: 'ההיסט בתוך הדף אינו מושפע מפעולת הפינוי.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'קישור מפרק 1 לפרק 3: מה קורה כאשר ה-MMU מזהה שדף מבוקש אינו בזיכרון (Present Bit = 0) ומייצר Page Fault?',
          options: [
            { id: 'a', text: 'מתרחשת פסיקת חריגה (Trap) אל הקרנל ב-Kernel Mode (PSW=0), הקרנל חוסם את התהליך ומבקש טעינת דף מהדיסק.', isCorrect: true, exp: 'חיבור נהדר לפרק 1! Page Fault הוא Trap שמעביר שליטה לקרנל, ובזמן הטעינה תהליך אחר רץ.' },
            { id: 'b', text: 'ה-MMU טוען בעצמו את הדף מהדיסק ב-User Mode בלי לערב את הקרנל.', isCorrect: false, exp: 'ה-MMU הוא חומרת תרגום כתובות ואינו מנהל דיסקים; הטיפול ב-Page Fault נעשה בקרנל.' },
            { id: 'c', text: 'התהליך מדלג על הפקודה הנוכחית וממשיך לפקודה הבאה.', isCorrect: false, exp: 'לאחר טעינת הדף, הקרנל חוזר ומבצע מחדש בדיוק את הפקודה שנכשלה.' },
            { id: 'd', text: 'הזיכרון הווירטואלי מתכבה אוטומטית.', isCorrect: false, exp: 'Page Fault הוא אירוע שגרתי ונורמלי בניהול זיכרון וירטואלי.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'במערכת עם גישה ל-TLB של 2ns וגישה ל-RAM של 100ns (טבלת דפים חד-רמתית), כמה זמן לוקחת גישה במקרה של TLB Hit לעומת TLB Miss?',
          options: [
            { id: 'a', text: 'ב-TLB Hit: 102ns (TLB + RAM); ב-TLB Miss: 202ns (TLB + טבלת דפים ב-RAM + נתון ב-RAM).', isCorrect: true, exp: 'מדויק! פגיעת TLB חוסכת גישה מלאה לזיכרון הראשי עבור טבלת הדפים.' },
            { id: 'b', text: 'ב-TLB Hit: 2ns בלבד ללא גישה ל-RAM כלל.', isCorrect: false, exp: 'ה-TLB מחזיר רק את התרגום (PFN); עדיין צריך לגשת ל-RAM כדי לקרוא את הנתון עצמו.' },
            { id: 'c', text: 'בשני המקרים בדיוק 100ns.', isCorrect: false, exp: 'ב-Miss נוספת גישה מלאה לטבלת הדפים ב-RAM.' },
            { id: 'd', text: 'ב-TLB Hit: 202ns וב-TLB Miss: 102ns.', isCorrect: false, exp: 'הפוך — TLB Hit הוא המסלול המהיר.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'מדוע אלגוריתם החלפת הדפים FIFO סובל מאנומליית בלאדי (Belady\'s Anomaly) בעוד LRU אינו סובל ממנה?',
          options: [
            { id: 'a', text: 'כי LRU מקיים את תכונת המחסנית (Stack Property — הכלה), ולכן הגדלת מספר המסגרות לעולם לא תגדיל את מספר ה-Page Faults.', isCorrect: true, exp: 'ניסוח אקדמי מושלם! ב-FIFO הוספת מסגרות עלולה לשנות את סדר הפינוי ולהגדיל את מספר ההחטאות.' },
            { id: 'b', text: 'כי FIFO עובד רק על זיכרון של 64-bit.', isCorrect: false, exp: 'אנומליית בלאדי היא תכונה אלגוריתמית שאינה תלויה ברוחב המעבד.' },
            { id: 'c', text: 'כי LRU מוחק את כל הדפים בכל פסיקת שעון.', isCorrect: false, exp: 'LRU שומר את הדפים ששימשו לאחרונה ביותר.' },
            { id: 'd', text: 'כי FIFO דורש חומרת TLB מיוחדת.', isCorrect: false, exp: 'FIFO הוא אלגוריתם תור פשוט שלא דורש חומרת TLB.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מהו מצב Thrashing במערכת הפעלה ומה הפתרון המיידי שלו?',
          options: [
            { id: 'a', text: 'המעבד מבלה את רוב זמנו בטיפול ב-Page Faults במקום בהרצת קוד כי קבוצות העבודה לא נכנסות ל-RAM; הפתרון הוא הפחתת רמת ריבוי התוכניות (Swapping Out).', isCorrect: true, exp: 'נכון! השעיית חלק מהתהליכים משחררת מסגרות RAM לקבוצות העבודה של השאר ומעלה את ניצולת המעבד.' },
            { id: 'b', text: 'המעבד מתחמם בגלל עודף פגיעות TLB; הפתרון הוא הוספת עוד תהליכים.', isCorrect: false, exp: 'הוספת עוד תהליכים רק מחמירה את ה-Thrashing!' },
            { id: 'c', text: 'שגיאת כתיב בשם קובץ בדיסק.', isCorrect: false, exp: 'Thrashing הוא תופעת צוואר בקבוק של דפדוף יתר בזיכרון וירטואלי.' },
            { id: 'd', text: 'מצב שבו כל ה-RAM פנוי לחלוטין.', isCorrect: false, exp: 'להפך — Thrashing קורה כשה-RAM עמוס יתר על המידה.' }
          ]
        }
      ]
    },
    {
      gameId: 'G04',
      chapterNumber: 4,
      titleHe: 'חוקר ה-Inodes וחילוץ fsck',
      englishName: 'Inode Explorer & fsck Rescue',
      accent: '#d97706',
      accentDark: '#b45309',
      icon: '🗂️',
      conceptsCovered: ['צומת מידע (i-node)', 'מצביעים ישירים ועקיפים', 'Hard Link מול Symbolic Link', 'תיקון עקביות ב-fsck'],
      maayanBriefingHe: 'הרפתקה במערכת הקבצים! בכל משימה נכנס קובץ, קישור או תקלת דיסק: נתבו קבצים למצביע הנכון ב-i-node (ישיר, עקיף יחיד או עקיף כפול), הבדילו בין Hard Link ל-Symbolic Link, ותקנו שגיאות עקביות עם כלי ה-fsck לפני שהדיסק מושחת!',
      controlsHintHe: 'הקישו על נתיב המצביעים הנכון, על יצירת קישור או על כלי התיקון של fsck.',
      maayanQuickHintHe: 'מעיין: קבצים עד 48KB הולכים ל-Direct, קבצי MB ל-Single Indirect, קבצי GB ל-Double Indirect; Hard Link מצביע לאותו i-node, ותקלות Bitmap/link_count מתקנים ב-fsck!',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה קורה לקובץ כאשר מוחקים (unlink) קישור קשיח (Hard Link) אחד שלו, אך מונה הקישורים ב-i-node יורד מ-2 ל-1?',
          options: [
            { id: 'a', text: 'בלוקי הנתונים וה-i-node נשארים קיימים ונגישים דרך השם השני עד שמונה הקישורים מגיע ל-0.', isCorrect: true, exp: 'נכון! קובץ משוחרר פיזית רק כאשר link_count = 0 וגם אין תהליך שמחזיק אותו פתוח.' },
            { id: 'b', text: 'הקובץ נמחק מיד והקישור השני הופך לשבור.', isCorrect: false, exp: 'זו התנהגות של קישור סמלי (Symbolic Link) כשמוחקים את היעד, לא של קישור קשיח.' },
            { id: 'c', text: 'נוצר אוטומטית i-node חדש וריק.', isCorrect: false, exp: 'unlink רק מסיר רשומת תיקייה ומקטין את המונה ב-1.' },
            { id: 'd', text: 'כל הספרייה נמחקת יחד איתו.', isCorrect: false, exp: 'מחיקת קישור קובץ אינה מוחקת את שאר הקבצים בספרייה.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'כלי ה-fsck מגלה בלוק נתונים שמופיע גם כחופשי במפת הסיביות (Free Bitmap) וגם מוצבע מתוך i-node של קובץ פעיל. מה התיקון הנכון?',
          options: [
            { id: 'a', text: 'לסמן את הבלוק כתפוס במפת הסיביות (Free Bitmap) כדי למנוע הקצאה כפולה לקובץ אחר.', isCorrect: true, exp: 'מדויק! אחרת מערכת הקבצים תקצה את אותו בלוק לקובץ חדש ותשחית את שני הקבצים.' },
            { id: 'b', text: 'למחוק את ה-i-node כולו בלי לגעת במפת הסיביות.', isCorrect: false, exp: 'מחיקת הקובץ תגרום לאובדן מידע מיותר כשאפשר פשוט לעדכן את סיבית ה-Bitmap.' },
            { id: 'c', text: 'להפוך את הבלוק לקישור סמלי.', isCorrect: false, exp: 'מפת הסיביות מנהלת הקצאת בלוקים גולמיים ולא קישורים סמליים.' },
            { id: 'd', text: 'להתעלם מהתקלה כי היא נפתרת לבד בקריאה הבאה.', isCorrect: false, exp: 'התעלמות תוביל להשחתת נתונים חמורה (Cross-linked blocks).' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'קישור מפרק 1 לפרק 4: כאשר תהליך פותח קובץ עם open() ומבצע fork() (מפרק 1), מה משתפים תהליך האב ותהליך הבן במבני מערכת הקבצים?',
          options: [
            { id: 'a', text: 'הם חולקים את אותה רשומה בטבלת הקבצים הפתוחים המערכתית (System Open File Table), ולכן גם את אותו מיקום קריאה (File Offset)!', isCorrect: true, exp: 'שאלת מבחן קלאסית! קריאה של הבן מקדמת את ה-Offset גם עבור האב.' },
            { id: 'b', text: 'הבן מקבל העתק פיזי חדש של כל בלוקי הקובץ בדיסק.', isCorrect: false, exp: 'fork() אינו משכפל קבצים בדיסק אלא מעתיק את טבלת מתארי הקבצים (FDT) המצביעה לאותה רשומה.' },
            { id: 'c', text: 'הקובץ נסגר אוטומטית אצל האב.', isCorrect: false, exp: 'הקובץ נשאר פתוח אצל שניהם ומונה ההפניות עולה.' },
            { id: 'd', text: 'ה-i-node נמחק מיד.', isCorrect: false, exp: 'ה-i-node נשאר פעיל כל עוד הקובץ קיים או פתוח.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'היכן נשמר שם הקובץ (Filename) במערכת קבצים מסוג UNIX?',
          options: [
            { id: 'a', text: 'ברשומת התיקייה (Directory Entry) שממפה את שם הקובץ למספר ה-i-node שלו — לא בתוך ה-i-node עצמו!', isCorrect: true, exp: 'בדיוק! זה מה שמאפשר למספר שמות שונים (Hard Links) להצביע לאותו i-node.' },
            { id: 'b', text: 'בשדה הראשון בתוך ה-i-node.', isCorrect: false, exp: 'ה-i-node שומר מטא-דאטה (גודל, הרשאות, מצביעים, link_count), אך לא את שם הקובץ.' },
            { id: 'c', text: 'בתוך אוגר ה-PSW של המעבד.', isCorrect: false, exp: 'PSW שומר מצב מעבד ודגלים, לא שמות קבצים.' },
            { id: 'd', text: 'בתוך ה-TLB של ה-MMU.', isCorrect: false, exp: 'ה-TLB מתרגם כתובות זיכרון וירטואלי.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'במערכת קבצים עם בלוקים בגודל 4KB וגודל מצביע 4 בתים, כמה מצביעי בלוקים נכנסים בבלוק עקיף יחיד (Single Indirect Block)?',
          options: [
            { id: 'a', text: '1,024 מצביעים (4096 / 4), שמאפשרים להצביע ל-4MB נוספים של נתונים.', isCorrect: true, exp: 'חישוב מדויק! 4096 בתים חלקי 4 בתים למצביע = 1024 מצביעים, ו-1024 × 4KB = 4MB.' },
            { id: 'b', text: '12 מצביעים בדיוק כמו במצביעים הישירים.', isCorrect: false, exp: 'בבלוק עקיף יחיד כל שטח הבלוק (4KB) מוקדש למצביעים.' },
            { id: 'c', text: '4 מצביעים בלבד.', isCorrect: false, exp: '4 בתים הם הגודל של כל מצביע, לא מספר המצביעים.' },
            { id: 'd', text: 'מיליון מצביעים.', isCorrect: false, exp: 'כמיליון מצביעים (1024^2) מושגים רק במצביע עקיף כפול (Double Indirect).' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מדוע אי אפשר ליצור Hard Link בין שתי מחיצות (File Systems) שונות, אך כן אפשר ליצור Symbolic Link?',
          options: [
            { id: 'a', text: 'כי מספרי i-node ייחודיים רק בתוך אותה מחיצה, ואילו Symbolic Link שומר מחרוזת נתיב לוגי חוצה-מחיצות.', isCorrect: true, exp: 'בול! קישור סמלי הוא קובץ קטן שמכיל נתיב טקסטואלי ולכן יכול להצביע לכל מחיצה.' },
            { id: 'b', text: 'כי Symbolic Link אינו צורך i-node משלו.', isCorrect: false, exp: 'Symbolic Link דווקא צורך i-node משלו.' },
            { id: 'c', text: 'כי Hard Link עובד רק על תיקיות.', isCorrect: false, exp: 'ביוניקס דווקא אסור ליצור Hard Links לתיקיות רגילות כדי למנוע מעגלים בעץ.' },
            { id: 'd', text: 'כי מחיצות שונות אינן תומכות בקבצים.', isCorrect: false, exp: 'לכל מחיצה יש טבלת i-nodes עצמאית משלה.' }
          ]
        }
      ]
    },
    {
      gameId: 'G05',
      chapterNumber: 5,
      titleHe: 'מרוץ זרוע הדיסק וכספת RAID-5',
      englishName: 'Disk Arm Racer & RAID-5 XOR Vault',
      accent: '#e11d48',
      accentDark: '#be123c',
      icon: '💿',
      conceptsCovered: ['תזמון דיסק LOOK / C-SCAN', 'בקר DMA מול Busy Waiting', 'שחזור RAID-5 בעזרת XOR', 'כונני SSD ו-FTL'],
      maayanBriefingHe: 'הפלטה כבר מסתובבת! כוונו את זרוע הדיסק בסדר אופטימלי (אלגוריתם LOOK) כדי לחסוך צילינדרים מול FCFS, הפעילו את מאיץ ה-DMA כדי לשחרר את המעבד, וכשאחד מדיסקי ה-RAID-5 כושל — הקישו על 4 הסיביות בכספת ה-XOR כדי לשחזר בעצמכם את הבלוק האבוד!',
      controlsHintHe: 'הקישו על היעד הקרוב בכיוון הזרוע (LOOK), הפעילו DMA ופצחו את 4 סיביות ה-XOR.',
      maayanQuickHintHe: 'מעיין: ב-LOOK מתקדמים תמיד לבקשה הקרובה ביותר באותו כיוון תנועה! בכספת ה-RAID-5, כל סיבית היא 1 אם מספר ה-1-ים באותה עמודה בשני הדיסקים התקינים הוא אי-זוגי (XOR).',
      questions: [
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מהו היתרון המרכזי של העברת נתונים באמצעות בקר DMA לעומת קריאה מבוססת Busy Waiting (Polling) של המעבד?',
          options: [
            { id: 'a', text: 'בקר ה-DMA מעביר בלוק שלם ישירות ל-RAM ללא העסקת המעבד, ושולח פסיקה אחת בלבד בסיום.', isCorrect: true, exp: 'בול! כך המעבד פנוי להריץ תהליכים ותהליכונים אחרים בזמן שה-DMA מעתיק את הבלוק.' },
            { id: 'b', text: 'DMA מבטל לחלוטין את הצורך בזיכרון RAM.', isCorrect: false, exp: 'DMA מעביר נתונים אל ומתוך זיכרון ה-RAM.' },
            { id: 'c', text: 'DMA מאיץ את מהירות הסיבוב הפיזית של פלטת הדיסק פי 10.', isCorrect: false, exp: 'מהירות הסיבוב (RPM) היא תכונה מכנית של הכונן ולא של בקר ה-DMA.' },
            { id: 'd', text: 'DMA שולח פסיקת חומרה על כל ביט בודד שנקרא.', isCorrect: false, exp: 'להפך — DMA חוסך פסיקות ושולח פסיקה אחת לכל בלוק שלם.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'במערך RAID-5 בן 4 דיסקים, הבתים בשלושת הדיסקים התקינים הם 1011, 0110 ו-1101. מהו הבית שמשוחזר בדיסק הרביעי שכשל באמצעות XOR?',
          options: [
            { id: 'a', text: '0000 (כיוון ש-1011 XOR 0110 = 1101, ו-1101 XOR 1101 = 0000).', isCorrect: true, exp: 'חישוב מושלם! ב-RAID-5 עושים XOR בין כל הדיסקים השורדים (נתונים + זוגיות) כדי לשחזר את הבלוק החסר.' },
            { id: 'b', text: '1111 (סכום בינארי של כל הביטים).', isCorrect: false, exp: 'RAID-5 משתמש בפעולת XOR (זוגיות מודולו 2), לא ב-OR.' },
            { id: 'c', text: '1011 (העתק ישיר של דיסק 1 כמו ב-RAID-1).', isCorrect: false, exp: 'שכפול מלא שייך ל-RAID-1; ב-RAID-5 הזוגיות מחושבת ב-XOR על כל הרצועה.' },
            { id: 'd', text: 'לא ניתן לשחזר דיסק בודד ב-RAID-5.', isCorrect: false, exp: 'RAID-5 עמיד בדיוק בפני כשל של דיסק אחד בכל רצועה.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'קישור מפרק 1 לפרק 5: כיצד עבודה עם בקר DMA ופסיקת סיום אחת קשורה לנוסחת ריבוי התוכניות (1 - p^n) מפרק 1?',
          options: [
            { id: 'a', text: 'בזמן שה-DMA מבצע את העברת ה-I/O ברקע, התהליך ממתין והקרנל מריץ תהליכים או תהליכונים אחרים — מה שמעלה דרמטית את ניצולת המעבד.', isCorrect: true, exp: 'חיבור מבריק לפרק 1! DMA הוא המנגנון החומרתי שמאפשר חפיפה אמיתית בין חישוב CPU לבין I/O.' },
            { id: 'b', text: 'DMA גורם למעבד לעמוד בהמתנה פעילה (Busy Waiting) לאורך כל ההעברה.', isCorrect: false, exp: 'המתנה פעילה היא בדיוק מה ש-DMA נועד למנוע.' },
            { id: 'c', text: 'DMA מבטל את הצורך בפסיקות חומרה במחשב.', isCorrect: false, exp: 'DMA שולח פסיקת חומרה אחת לקרנל בסיום העברת הבלוק.' },
            { id: 'd', text: 'DMA מכריח את המערכת להריץ תהליך אחד בלבד בכל רגע.', isCorrect: false, exp: 'להפך — DMA מאפשר למערכת להריץ תהליכים אחרים במקביל.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'מה ההבדל בין אלגוריתם תזמון הדיסק SCAN (מעלית) לבין LOOK?',
          options: [
            { id: 'a', text: 'ב-SCAN הזרוע נוסעת תמיד עד הקצה הפיזי של הדיסק (צילינדר 0 או 199), בעוד ב-LOOK היא הופכת כיוון מיד בבקשה הרחוקה ביותר באותו כיוון.', isCorrect: true, exp: 'מצוין! LOOK חוסך תנועת זרוע מיותרת לקצוות ריקים של הפלטה.' },
            { id: 'b', text: 'LOOK בוחר בקשות בסדר אקראי לחלוטין.', isCorrect: false, exp: 'LOOK הוא אלגוריתם מעלית יעיל ודטרמיניסטי.' },
            { id: 'c', text: 'SCAN עובד רק על כונני SSD ללא זרוע.', isCorrect: false, exp: 'שניהם מיועדים לדיסקים מגנטיים בעלי זרוע מכנית.' },
            { id: 'd', text: 'LOOK גורם תמיד ליותר תזוזת זרוע מאשר FCFS.', isCorrect: false, exp: 'LOOK חוסך משמעותית מרחק תזוזה לעומת FCFS.' }
          ]
        },
        {
          character: 'yossi',
          characterName: "פרופ' יוסי",
          promptHtml: 'מדוע RAID-5 עדיף על RAID-4 בעומסי כתיבה קטנים ומקביליים?',
          options: [
            { id: 'a', text: 'כי ב-RAID-4 כל הכתיבות נתקעות בצוואר בקבוק של דיסק הזוגיות היחיד, בעוד ב-RAID-5 בלוקי הזוגיות מפוזרים (Striped) על כל הדיסקים.', isCorrect: true, exp: 'מדויק! פיזור בלוקי ה-Parity ב-RAID-5 מאפשר כתיבות מקביליות על רצועות שונות.' },
            { id: 'b', text: 'כי RAID-5 שורד כשל בו-זמני של 3 דיסקים.', isCorrect: false, exp: 'RAID-5 שורד כשל של דיסק אחד בלבד (RAID-6 שורד שניים).' },
            { id: 'c', text: 'כי RAID-5 אינו משתמש כלל בזוגיות XOR.', isCorrect: false, exp: 'שניהם משתמשים בזוגיות XOR.' },
            { id: 'd', text: 'כי RAID-5 דורש רק דיסק פיזי אחד.', isCorrect: false, exp: 'RAID-5 דורש לפחות 3 דיסקים פיזיים.' }
          ]
        },
        {
          character: 'dino',
          characterName: 'דינו',
          promptHtml: 'בכונן SSD, מה תפקיד שכבת ה-FTL (Flash Translation Layer) ואיזון השחיקה (Wear Leveling)?',
          options: [
            { id: 'a', text: 'למפות בלוקים לוגיים לדפים פיזיים (כיוון שכתיבה מחדש דורשת מחיקת בלוק שלם) ולפזר כתיבות באופן שווה כדי לא לשחוק תאי Flash.', isCorrect: true, exp: 'מדויק! תאי Flash נשחקים אחרי מספר מוגבל של מחזורים ולכן Wear Leveling מאריך את חיי ה-SSD.' },
            { id: 'b', text: 'לסובב את פלטת ה-SSD במהירות 7200 RPM.', isCorrect: false, exp: 'ל-SSD אין שום חלקים נעים או פלטה מסתובבת.' },
            { id: 'c', text: 'להגדיל את גודל ה-TLB במעבד.', isCorrect: false, exp: 'FTL פועל בתוך בקר ה-SSD עצמו.' },
            { id: 'd', text: 'למחוק קבצים שלא נפתחו שבוע.', isCorrect: false, exp: 'FTL משמר את המידע ומבצע Garbage Collection רק לבלוקים שכבר נמחקו לוגית.' }
          ]
        }
      ]
    }
  ];

  // ============================================================================
  // 8. CSS DESIGN SYSTEM (PURE WHITE CANVAS SURFACE + TOASTS + 3D TACTILE UI)
  // ============================================================================
  const STYLE_ID = 'ou-w8-agent10-games-styles';

  function injectGameStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .w8-g-root {
        width: 100%;
        max-width: 740px;
        margin: 0 auto;
        font-family: 'Rubik', 'Assistant', 'Heebo', system-ui, -apple-system, sans-serif;
        direction: rtl;
        color: #0f172a;
        box-sizing: border-box;
        position: relative;
      }
      .w8-g-root *, .w8-g-root *::before, .w8-g-root *::after {
        box-sizing: border-box;
      }
      .w8-g-card {
        background: #ffffff;
        color: #0f172a;
        border: 2px solid #e2e8f0;
        border-radius: 22px;
        padding: 14px;
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08);
      }
      .w8-g-hud {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
        padding: 8px 10px;
        border-radius: 14px;
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        margin-bottom: 10px;
      }
      .w8-g-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 9px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        background: #ffffff;
        border: 1.5px solid #cbd5e1;
        color: #0f172a;
        white-space: nowrap;
      }
      .w8-g-pill-btn {
        cursor: pointer;
        font-family: inherit;
        transition: transform 0.1s;
      }
      .w8-g-pill-btn:active { transform: translateY(1px); }
      .w8-g-canvas-wrap {
        width: 100%;
        border-radius: 16px;
        border: 2px solid #cbd5e1;
        overflow: hidden;
        background-color: #ffffff !important;
        background: #ffffff !important;
        color: #0f172a !important;
        position: relative;
      }
      canvas.w8-g-canvas {
        display: block;
        width: 100%;
        height: auto;
        touch-action: none;
        background-color: #ffffff !important;
        background: #ffffff !important;
        cursor: pointer;
      }
      .w8-g-pause-overlay {
        position: absolute;
        inset: 0;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        z-index: 5;
        text-align: center;
        padding: 16px;
      }
      .w8-g-controls-bar {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
        gap: 8px;
        margin-top: 10px;
      }
      .w8-g-btn-3d {
        padding: 11px 10px;
        border-radius: 14px;
        border: 2px solid #0284c7;
        background: #0284c7;
        color: #ffffff;
        font-family: inherit;
        font-size: 13px;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 4px 0 #0369a1;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
        text-align: center;
        line-height: 1.25;
      }
      .w8-g-btn-3d:active {
        transform: translateY(3px);
        box-shadow: 0 1px 0 #0369a1;
      }
      .w8-g-btn-3d.is-secondary {
        background: #f8fafc;
        color: #0f172a;
        border-color: #94a3b8;
        box-shadow: 0 4px 0 #64748b;
      }
      .w8-g-btn-3d.is-success {
        background: #16a34a;
        border-color: #16a34a;
        box-shadow: 0 4px 0 #15803d;
      }
      .w8-g-btn-3d.is-danger {
        background: #dc2626;
        border-color: #dc2626;
        box-shadow: 0 4px 0 #991b1b;
      }
      .w8-g-btn-3d.is-amber {
        background: #d97706;
        border-color: #d97706;
        box-shadow: 0 4px 0 #92400e;
      }
      .w8-g-btn-3d.is-purple {
        background: #7c3aed;
        border-color: #7c3aed;
        box-shadow: 0 4px 0 #5b21b6;
      }
      .w8-g-briefing-box {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px;
        border-radius: 16px;
        background: #fffbeb;
        border: 2px solid #fcd34d;
        margin-bottom: 12px;
      }
      .w8-g-concepts-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .w8-g-concept-chip {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 800;
        background: #eff6ff;
        color: #1d4ed8;
        border: 1px solid #bfdbfe;
      }
      .w8-g-question-box {
        padding: 14px;
        border-radius: 16px;
        background: #f8fafc;
        border: 2px solid #cbd5e1;
      }
      .w8-g-opt-btn {
        width: 100%;
        text-align: right;
        padding: 11px 13px;
        margin-top: 8px;
        border-radius: 13px;
        border: 2px solid #cbd5e1;
        border-bottom: 4px solid #94a3b8;
        background: #ffffff;
        color: #0f172a;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        line-height: 1.45;
      }
      .w8-g-opt-btn.is-correct {
        background: #dcfce7;
        border-color: #16a34a;
        color: #14532d;
      }
      .w8-g-opt-btn.is-wrong {
        background: #fee2e2;
        border-color: #dc2626;
        color: #7f1d1d;
      }
      .w8-g-live-banner {
        margin-top: 8px;
        padding: 10px 13px;
        border-radius: 12px;
        background: #f1f5f9;
        border-right: 4px solid #0284c7;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.55;
        color: #1e293b;
        min-height: 40px;
        display: block;
      }
      .w8-g-toast {
        margin-bottom: 8px;
        padding: 9px 12px;
        border-radius: 12px;
        background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
        border: 2px solid #f59e0b;
        color: #78350f;
        font-weight: 900;
        font-size: 12.5px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .w8-g-analytics-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        margin: 12px 0;
      }
      .w8-g-stat-tile {
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        border-radius: 14px;
        padding: 10px 6px;
        text-align: center;
      }
    `;
    document.head.appendChild(style);
  }

  // ============================================================================
  // 9. 5 BESPOKE 100x FLAGSHIP GAME ENGINES (G01–G05 WITH WAVE 3 GLITCH BOSSES)
  // ============================================================================

  /**
   * G01 — Kernel Gatekeeper & Syscall Express (Chapter 1)
   * 12 real OS syscalls/IRQs/intrusions + animated TRAP/PSW gate + Wave 3 Glitch Boss
   */
  function createGameG01(state, fx, audio, onFeedback, unlockAch) {
    const W = 480, H = 320;
    const packets = [];
    let pswKernel = false;
    let spawnTimer = 0.2;
    let dragged = null;
    let bossHp = 5;
    const bossMaxHp = 5;

    const TEMPLATES = [
      { label: 'read(fd,buf)', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'write(fd,buf)', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'fork()', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'execve(path)', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'waitpid(pid)', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'open(file)', kind: 'syscall', badge: 'User -> TRAP', color: '#0284c7' },
      { label: 'Timer IRQ', kind: 'irq', badge: 'חומרה -> ISR', color: '#7c3aed' },
      { label: 'Disk IRQ', kind: 'irq', badge: 'חומרה -> ISR', color: '#7c3aed' },
      { label: 'Kbd IRQ', kind: 'irq', badge: 'חומרה -> ISR', color: '#7c3aed' },
      { label: 'OUT 0x3F8!', kind: 'illegal', badge: 'חדירת User!', color: '#dc2626' },
      { label: 'MOV CR3!', kind: 'illegal', badge: 'פקודה אסורה!', color: '#dc2626' },
      { label: 'HLT (User!)', kind: 'illegal', badge: 'הפרת הרשאה!', color: '#dc2626' }
    ];

    const LANES = [
      { id: 'syscall', label: 'Syscall Table', sub: 'דורש PSW=Kernel', x: 16, y: 240, w: 142, h: 66, color: '#0284c7', bg: '#e0f2fe' },
      { id: 'irq', label: 'ISR פסיקות', sub: 'פסיקת חומרה', x: 169, y: 240, w: 142, h: 66, color: '#7c3aed', bg: '#ede9fe' },
      { id: 'illegal', label: 'חסום (SIGSEGV)', sub: 'הגנת User Mode', x: 322, y: 240, w: 142, h: 66, color: '#dc2626', bg: '#fee2e2' }
    ];

    const TRAP_BTN = { x: 165, y: 46, w: 150, h: 42 };

    function spawnPacket() {
      const tpl = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
      packets.push({
        id: Math.random().toString(36).slice(2, 7),
        ...tpl,
        x: 34,
        y: 148,
        vx: 42 + state.wave * 15 + (state.endless ? Math.min(80, state.handled * 1.5) : 0),
        w: 116,
        h: 50
      });
    }

    function onSuccessHit(pkt, targetLane) {
      state.attempts += 1;
      state.correctCount += 1;
      state.score += 110 * state.combo;
      state.combo = Math.min(5, state.combo + 1);
      state.handled += 1;
      if (state.combo >= 3) unlockAch('ach_combo_3');
      if (state.combo >= 5) unlockAch('ach_combo_5');
      unlockAch('ach_psw_guard');
      fx.burst(targetLane.x + targetLane.w / 2, targetLane.y + 18, targetLane.color, 18);
      fx.flash(targetLane.color, 0.1);
      if (state.wave === 3 && !state.endless) {
        bossHp = Math.max(0, bossHp - 1);
        fx.beam(targetLane.x + targetLane.w / 2, targetLane.y, W / 2, 22, targetLane.color);
        audio.play('boss_hit', state.combo);
      } else {
        audio.play('correct', state.combo);
      }
    }

    function evaluateRoute(pkt, routeId) {
      const idx = packets.indexOf(pkt);
      if (idx >= 0) packets.splice(idx, 1);
      const lane = LANES.find((l) => l.id === routeId) || LANES[0];

      if (routeId === 'syscall') {
        if (pkt.kind === 'syscall' && pswKernel) {
          pswKernel = false;
          onSuccessHit(pkt, lane);
          fx.popup(pkt.x, pkt.y - 16, `+${110 * Math.max(1, state.combo - 1)} TRAP->Kernel!`, '#0284c7');
          onFeedback(`מעולה! ${pkt.label} עבר דרך TRAP במצב Kernel והוחזר בבטחה ב-iret.`);
        } else if (pkt.kind === 'syscall' && !pswKernel) {
          state.attempts += 1;
          state.lives -= 1;
          state.combo = 1;
          fx.shake(6, 0.2);
          fx.flash('#dc2626', 0.16);
          fx.popup(pkt.x, pkt.y - 16, 'חסר TRAP (PSW=User)!', '#dc2626');
          audio.play('wrong');
          onFeedback(`לפני ניתוב ${pkt.label} ל-Syscall Table חובה להפעיל TRAP כדי להפוך את PSW ל-Kernel!`);
        } else {
          state.attempts += 1;
          state.lives -= 1;
          state.combo = 1;
          fx.shake(6, 0.2);
          fx.flash('#dc2626', 0.16);
          audio.play('wrong');
          onFeedback(`שגיאת ניתוב: ${pkt.label} אינו קריאת מערכת חוקית.`);
        }
      } else if (routeId === pkt.kind) {
        onSuccessHit(pkt, lane);
        fx.popup(pkt.x, pkt.y - 16, routeId === 'irq' ? 'ISR OK!' : 'פולש נחסם!', '#16a34a');
        onFeedback(routeId === 'irq'
          ? `מצוין! פסיקת החומרה ${pkt.label} טופלה בשגרת ה-ISR.`
          : `מצוין! נחסמה הוראה מועדפת (${pkt.label}) מ-User Mode.`);
      } else {
        state.attempts += 1;
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.2);
        fx.flash('#dc2626', 0.16);
        fx.popup(pkt.x, pkt.y - 16, 'מסלול שגוי!', '#dc2626');
        audio.play('wrong');
        onFeedback(`בדקו שוב את סוג הבקשה של ${pkt.label} (${pkt.badge}).`);
      }
    }

    return {
      controls: [
        { id: 'toggle_trap', label: '🔑 שער TRAP (PSW)', cls: 'is-amber' },
        { id: 'route_syscall', label: '⚙️ Syscall Table', cls: '' },
        { id: 'route_irq', label: '⚡ שגרת ISR', cls: 'is-purple' },
        { id: 'route_illegal', label: '🛑 חסום פולש', cls: 'is-danger' }
      ],
      showSpotlightHint() {
        const front = packets[0];
        if (!front) return;
        if (front.kind === 'syscall' && !pswKernel) {
          fx.setSpotlight(TRAP_BTN.x + 75, TRAP_BTN.y + 21, 36, 'הפעל TRAP!');
        } else {
          const lane = LANES.find((l) => l.id === front.kind) || LANES[0];
          fx.setSpotlight(lane.x + lane.w / 2, lane.y + 33, 44, 'נתב לכאן!');
        }
      },
      onControl(ctrlId) {
        if (ctrlId === 'toggle_trap') {
          pswKernel = !pswKernel;
          audio.play('trap_flip');
          fx.burst(TRAP_BTN.x + 75, TRAP_BTN.y + 21, pswKernel ? '#16a34a' : '#f59e0b', 12);
          onFeedback(pswKernel ? 'PSW = Kernel Mode (0) — שער ה-TRAP פתוח לקריאת מערכת!' : 'PSW = User Mode (1) — חזרה למרחב המשתמש.');
          return;
        }
        const front = packets[0];
        if (!front) return;
        if (ctrlId === 'route_syscall') evaluateRoute(front, 'syscall');
        if (ctrlId === 'route_irq') evaluateRoute(front, 'irq');
        if (ctrlId === 'route_illegal') evaluateRoute(front, 'illegal');
      },
      onPointerDown(x, y) {
        if (x >= TRAP_BTN.x && x <= TRAP_BTN.x + TRAP_BTN.w && y >= TRAP_BTN.y && y <= TRAP_BTN.y + TRAP_BTN.h) {
          this.onControl('toggle_trap');
          return;
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          if (Math.abs(x - p.x) <= p.w / 2 + 10 && Math.abs(y - p.y) <= p.h / 2 + 10) {
            dragged = p;
            audio.play('tap');
            return;
          }
        }
        for (const lane of LANES) {
          if (x >= lane.x && x <= lane.x + lane.w && y >= lane.y && y <= lane.y + lane.h && packets[0]) {
            evaluateRoute(packets[0], lane.id);
            return;
          }
        }
      },
      onPointerMove(x, y) {
        if (dragged) {
          dragged.x = Math.max(44, Math.min(W - 44, x));
          dragged.y = Math.max(66, Math.min(H - 28, y - 36));
        }
      },
      onPointerUp() {
        if (!dragged) return;
        let matched = null;
        for (const lane of LANES) {
          if (dragged.x >= lane.x - 10 && dragged.x <= lane.x + lane.w + 10 && dragged.y >= lane.y - 26) {
            matched = lane.id;
            break;
          }
        }
        if (matched) evaluateRoute(dragged, matched);
        else dragged.y = 148;
        dragged = null;
      },
      update(dt) {
        spawnTimer -= dt;
        if (spawnTimer <= 0 && packets.length < 3) {
          spawnPacket();
          spawnTimer = Math.max(1.25, 2.8 - state.wave * 0.42);
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          if (p === dragged) continue;
          p.x += p.vx * dt;
          if (p.x > W - 28) {
            packets.splice(i, 1);
            state.attempts += 1;
            state.lives -= 1;
            state.combo = 1;
            fx.shake(5, 0.16);
            fx.flash('#dc2626', 0.14);
            audio.play('wrong');
            onFeedback(`חבילה ${p.label} הגיעה לסוף המסוע בלי טיפול!`);
          }
        }
      },
      draw(ctx, timeSec) {
        drawSubtleCircuitBackdrop(ctx, W, H, '#0284c7', timeSec);

        // Wave 3 Boss Bar or Zone Header
        if (state.wave === 3 && !state.endless) {
          drawGlitchBossBar(ctx, 16, 6, W - 32, bossHp, bossMaxHp, 'בוס Glitch — מתקפת פולשי קרנל', timeSec);
        } else {
          ctx.fillStyle = '#f1f5f9';
          fillRoundRect(ctx, 16, 8, W - 32, 28, 9);
          ctx.fillStyle = '#334155';
          ctx.font = 'bold 11.5px Rubik, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('User Space (מרחב משתמש) ➔ שער TRAP ➔ Kernel Space (ליבה מוגנת)', W / 2, 26);
        }

        // PSW / TRAP Gate Switch
        ctx.fillStyle = pswKernel ? '#dcfce7' : '#fef3c7';
        fillRoundRect(ctx, TRAP_BTN.x, TRAP_BTN.y, TRAP_BTN.w, TRAP_BTN.h, 12);
        ctx.strokeStyle = pswKernel ? '#16a34a' : '#d97706';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, TRAP_BTN.x, TRAP_BTN.y, TRAP_BTN.w, TRAP_BTN.h, 12);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pswKernel ? 'PSW: Kernel (0) 🔓' : 'PSW: User (1) 🔒', TRAP_BTN.x + 75, TRAP_BTN.y + 18);
        ctx.font = '10.5px Rubik, sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText('הקש לשער TRAP', TRAP_BTN.x + 75, TRAP_BTN.y + 34);

        // Conveyor Belt
        ctx.fillStyle = '#f1f5f9';
        fillRoundRect(ctx, 16, 114, W - 32, 68, 14);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 16, 114, W - 32, 68, 14);

        const phase = (timeSec * 45) % 28;
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        for (let cx = 24 + phase; cx < W - 30; cx += 28) {
          ctx.beginPath();
          ctx.moveTo(cx, 132);
          ctx.lineTo(cx + 8, 148);
          ctx.lineTo(cx, 164);
          ctx.stroke();
        }

        // Routing Lanes
        for (const lane of LANES) {
          ctx.fillStyle = lane.bg;
          fillRoundRect(ctx, lane.x, lane.y, lane.w, lane.h, 13);
          ctx.strokeStyle = lane.color;
          ctx.lineWidth = 2.4;
          strokeRoundRect(ctx, lane.x, lane.y, lane.w, lane.h, 13);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12.5px Rubik, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(lane.label, lane.x + lane.w / 2, lane.y + 26);
          ctx.fillStyle = '#475569';
          ctx.font = '11px Rubik, sans-serif';
          ctx.fillText(lane.sub, lane.x + lane.w / 2, lane.y + 47);
        }

        // Packets
        for (const p of packets) {
          ctx.save();
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
          ctx.shadowBlur = p === dragged ? 16 : 6;
          fillRoundRect(ctx, p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 12);
          ctx.shadowBlur = 0;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p === dragged ? 3.5 : 2.5;
          strokeRoundRect(ctx, p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 12);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(p.label, p.x, p.y - 3);
          ctx.fillStyle = p.color;
          ctx.font = 'bold 10.5px Rubik, sans-serif';
          ctx.fillText(p.badge, p.x, p.y + 15);
          ctx.restore();
        }
      }
    };
  }

  /**
   * G02 — CPU Core & Threads Maestro (Chapter 2)
   * 2 CPU Cores + Real Blocked Queue on Mutex + Ready Queue + Wave 3 Race-Storm Boss
   */
  function createGameG02(state, fx, audio, onFeedback, unlockAch) {
    const W = 480, H = 320;
    const cores = [
      { id: 0, label: 'ליבה 0', x: 96, y: 98, r: 44, task: null, progress: 0 },
      { id: 1, label: 'ליבה 1', x: 384, y: 98, r: 44, task: null, progress: 0 }
    ];
    const MUTEX_BOX = { x: 184, y: 54, w: 112, h: 82 };
    let mutexLocked = false;
    const queue = [];
    const blockedQueue = [];
    let spawnTimer = 0.25;
    let dragged = null;
    let nextTid = 1;
    let bossHp = 5;
    const bossMaxHp = 5;

    function spawnThread() {
      const needsCS = Math.random() < (state.wave === 3 ? 0.72 : 0.55);
      const isThread = Math.random() < 0.75;
      const tid = nextTid++;
      queue.push({
        id: tid,
        label: isThread ? `T${tid} (תהליכון)` : `P${tid} (תהליך)`,
        needsCS,
        burst: 1.5 + Math.random() * 0.9,
        patience: Math.max(5.5, 9.6 - state.wave * 1.1),
        maxPatience: Math.max(5.5, 9.6 - state.wave * 1.1),
        x: 72 + queue.length * 108,
        y: 252,
        color: needsCS ? '#7c3aed' : '#0284c7'
      });
    }

    function assignToCore(task, core) {
      if (core.task) return false;
      const idx = queue.indexOf(task);
      if (idx >= 0) queue.splice(idx, 1);

      const otherCore = cores[core.id === 0 ? 1 : 0];
      if (task.needsCS && otherCore.task && otherCore.task.needsCS) {
        if (mutexLocked) {
          // Safe serialization! Move to Blocked Queue until Mutex is released!
          blockedQueue.push(task);
          state.score += 60;
          unlockAch('ach_mutex_hero');
          fx.burst(MUTEX_BOX.x + 56, MUTEX_BOX.y + 41, '#16a34a', 14);
          fx.popup(240, 148, 'מוגן ב-Blocked Queue! +60', '#16a34a');
          audio.play('lock_click');
          onFeedback(`מצוין! בזכות מנעול ה-Mutex, ${task.label} עבר לתור החסום (Blocked) עד שחרור הקטע הקריטי!`);
          return true;
        }
        // Race Condition!
        state.attempts += 1;
        state.lives -= 1;
        state.combo = 1;
        fx.shake(7, 0.22);
        fx.flash('#dc2626', 0.18);
        fx.burst(MUTEX_BOX.x + 56, MUTEX_BOX.y + 41, '#dc2626', 20);
        fx.popup(240, 148, 'Race Condition!', '#dc2626');
        audio.play('wrong');
        onFeedback('התנגשות מרוץ (Race Condition)! שני תהליכונים נכנסו יחד לקטע הקריטי בלי מנעול Mutex!');
        return true;
      }

      core.task = task;
      core.progress = 0;
      fx.burst(core.x, core.y, task.color, 12);
      audio.play('snap', state.combo);
      onFeedback(`${task.label} שובץ ב-${core.label}${task.needsCS ? ' (קטע קריטי)' : ''}.`);
      return true;
    }

    return {
      controls: [
        { id: 'assign_c0', label: '⚡ שבץ לליבה 0', cls: '' },
        { id: 'toggle_mutex', label: '🔒 נעל/שחרר Mutex', cls: 'is-amber' },
        { id: 'assign_c1', label: '⚡ שבץ לליבה 1', cls: 'is-success' }
      ],
      showSpotlightHint() {
        const hasRunningCS = cores.some((c) => c.task && c.task.needsCS);
        if (hasRunningCS && queue[0] && queue[0].needsCS && !mutexLocked) {
          fx.setSpotlight(MUTEX_BOX.x + 56, MUTEX_BOX.y + 41, 42, 'נעל Mutex!');
        } else {
          const freeCore = cores.find((c) => !c.task) || cores[0];
          fx.setSpotlight(freeCore.x, freeCore.y, 48, 'שבץ לכאן!');
        }
      },
      onControl(ctrlId) {
        if (ctrlId === 'toggle_mutex') {
          mutexLocked = !mutexLocked;
          audio.play('lock_click');
          fx.burst(MUTEX_BOX.x + 56, MUTEX_BOX.y + 41, mutexLocked ? '#16a34a' : '#f59e0b', 10);
          onFeedback(mutexLocked ? 'מנעול Mutex נעול — תהליכון שני בקטע קריטי יעבור בבטחה לתור החסום!' : 'מנעול Mutex משוחרר.');
          return;
        }
        if (!queue[0]) return;
        if (ctrlId === 'assign_c0') assignToCore(queue[0], cores[0]);
        if (ctrlId === 'assign_c1') assignToCore(queue[0], cores[1]);
      },
      onPointerDown(x, y) {
        if (x >= MUTEX_BOX.x && x <= MUTEX_BOX.x + MUTEX_BOX.w && y >= MUTEX_BOX.y && y <= MUTEX_BOX.y + MUTEX_BOX.h) {
          this.onControl('toggle_mutex');
          return;
        }
        for (let i = queue.length - 1; i >= 0; i--) {
          const t = queue[i];
          if (Math.abs(x - t.x) <= 50 && Math.abs(y - t.y) <= 32) {
            dragged = t;
            audio.play('tap');
            return;
          }
        }
      },
      onPointerMove(x, y) {
        if (dragged) {
          dragged.x = Math.max(46, Math.min(W - 46, x));
          dragged.y = Math.max(52, Math.min(H - 28, y - 36));
        }
      },
      onPointerUp() {
        if (!dragged) return;
        let placed = false;
        for (const c of cores) {
          if (Math.hypot(dragged.x - c.x, dragged.y - c.y) < c.r + 38 && !c.task) {
            placed = assignToCore(dragged, c);
            break;
          }
        }
        if (!placed) dragged.y = 252;
        dragged = null;
      },
      update(dt) {
        spawnTimer -= dt;
        if (spawnTimer <= 0 && queue.length < 4) {
          spawnThread();
          spawnTimer = Math.max(1.15, 2.4 - state.wave * 0.35);
        }
        queue.forEach((t, idx) => {
          if (t === dragged) return;
          const targetX = 72 + idx * 112;
          t.x += (targetX - t.x) * Math.min(1, dt * 8);
          t.y += (252 - t.y) * Math.min(1, dt * 8);
          t.patience -= dt;
        });
        for (let i = queue.length - 1; i >= 0; i--) {
          if (queue[i].patience <= 0) {
            const starved = queue.splice(i, 1)[0];
            state.attempts += 1;
            state.lives -= 1;
            state.combo = 1;
            fx.shake(5, 0.16);
            fx.flash('#dc2626', 0.15);
            audio.play('wrong');
            onFeedback(`הרעבה (Starvation)! ${starved.label} המתין יותר מדי זמן בתור המוכן.`);
          }
        }
        for (const c of cores) {
          if (c.task) {
            c.progress += dt / c.task.burst;
            if (c.progress >= 1) {
              const done = c.task;
              c.task = null;
              c.progress = 0;
              state.attempts += 1;
              state.correctCount += 1;
              state.score += 120 * state.combo;
              state.combo = Math.min(5, state.combo + 1);
              state.handled += 1;
              if (state.combo >= 3) unlockAch('ach_combo_3');
              if (state.combo >= 5) unlockAch('ach_combo_5');
              fx.burst(c.x, c.y, '#16a34a', 16);
              fx.popup(c.x, c.y - 26, `${done.label} הושלם!`, '#16a34a');
              if (state.wave === 3 && !state.endless) {
                bossHp = Math.max(0, bossHp - 1);
                fx.beam(c.x, c.y, W / 2, 22, '#7c3aed');
                audio.play('boss_hit', state.combo);
              } else {
                audio.play('correct', state.combo);
              }
              // Auto-wake a thread waiting in Blocked Queue!
              if (done.needsCS && blockedQueue.length > 0) {
                const woken = blockedQueue.shift();
                c.task = woken;
                c.progress = 0;
                fx.popup(c.x, c.y + 34, `${woken.label} התעורר מהתור החסום!`, '#7c3aed');
              }
            }
          }
        }
      },
      draw(ctx, timeSec) {
        drawSubtleCircuitBackdrop(ctx, W, H, '#7c3aed', timeSec);

        if (state.wave === 3 && !state.endless) {
          drawGlitchBossBar(ctx, 16, 6, W - 32, bossHp, bossMaxHp, 'בוס Glitch — סופת המרוץ וההרעבה', timeSec);
        } else {
          ctx.fillStyle = '#f5f3ff';
          fillRoundRect(ctx, 16, 8, W - 32, 28, 9);
          ctx.fillStyle = '#4c1d95';
          ctx.font = 'bold 11.5px Rubik, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('תזמון 2 ליבות CPU + הגנת Mutex לקטע קריטי של תהליכונים', W / 2, 26);
        }

        // Mutex Center Box + Blocked Queue readout
        ctx.fillStyle = mutexLocked ? '#dcfce7' : '#fef3c7';
        fillRoundRect(ctx, MUTEX_BOX.x, MUTEX_BOX.y, MUTEX_BOX.w, MUTEX_BOX.h, 14);
        ctx.strokeStyle = mutexLocked ? '#16a34a' : '#d97706';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, MUTEX_BOX.x, MUTEX_BOX.y, MUTEX_BOX.w, MUTEX_BOX.h, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11.5px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Mutex קטע קריטי', MUTEX_BOX.x + 56, MUTEX_BOX.y + 20);
        ctx.font = 'bold 13.5px Rubik, sans-serif';
        ctx.fillText(mutexLocked ? '🔒 נעול' : '🔓 פתוח', MUTEX_BOX.x + 56, MUTEX_BOX.y + 44);
        ctx.font = 'bold 10.5px Rubik, sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText(`תור חסום: ${blockedQueue.length}`, MUTEX_BOX.x + 56, MUTEX_BOX.y + 68);

        // CPU Cores with rotating clock ring
        for (const c of cores) {
          ctx.save();
          ctx.fillStyle = c.task ? '#eff6ff' : '#f8fafc';
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = c.task ? c.task.color : '#94a3b8';
          ctx.lineWidth = 3;
          ctx.stroke();

          // Rotating dashed outer ring when busy
          if (c.task) {
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.r + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, c.progress));
            ctx.stroke();
          }

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12.5px Rubik, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(c.label, c.x, c.y - 6);
          ctx.font = 'bold 10.5px Rubik, sans-serif';
          ctx.fillStyle = c.task ? c.task.color : '#64748b';
          ctx.fillText(c.task ? c.task.label : 'פנויה', c.x, c.y + 13);
          ctx.restore();
        }

        // Ready Queue Shelf
        ctx.fillStyle = '#f8fafc';
        fillRoundRect(ctx, 14, 196, W - 28, 110, 16);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 14, 196, W - 28, 110, 16);
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 11px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('תור מוכן (Ready Queue) — גררו תהליכונים לליבות למעלה', W / 2, 214);

        for (const t of queue) {
          const ratio = Math.max(0, t.patience / t.maxPatience);
          ctx.save();
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(15,23,42,0.15)';
          ctx.shadowBlur = t === dragged ? 14 : 5;
          fillRoundRect(ctx, t.x - 46, t.y - 26, 92, 54, 12);
          ctx.shadowBlur = 0;
          ctx.strokeStyle = t.color;
          ctx.lineWidth = 2.5;
          strokeRoundRect(ctx, t.x - 46, t.y - 26, 92, 54, 12);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 11px Rubik, sans-serif';
          ctx.fillText(t.label, t.x, t.y - 6);
          ctx.fillStyle = t.needsCS ? '#7c3aed' : '#0284c7';
          ctx.font = 'bold 10px Rubik, sans-serif';
          ctx.fillText(t.needsCS ? 'דורש CS 🔒' : 'חישוב נקי', t.x, t.y + 10);

          ctx.fillStyle = '#e2e8f0';
          fillRoundRect(ctx, t.x - 36, t.y + 18, 72, 6, 3);
          ctx.fillStyle = ratio > 0.45 ? '#16a34a' : ratio > 0.22 ? '#f59e0b' : '#dc2626';
          fillRoundRect(ctx, t.x - 36, t.y + 18, 72 * ratio, 6, 3);
          ctx.restore();
        }
      }
    };
  }

  /**
   * G03 — MMU Address Lab & WSClock Defender (Chapter 3)
   * Live VA -> VPN+Offset + 4-slot TLB + 8-frame Finger-Rotatable WSClock Dial + Wave 3 Thrashing Boss
   */
  function createGameG03(state, fx, audio, onFeedback, unlockAch) {
    const W = 480, H = 320;
    const CX = 240, CY = 206, R = 82;
    const tlb = [2, 5, 7, 10];
    const frames = [
      { vpn: 1, r: 1, m: 0 },
      { vpn: 2, r: 0, m: 0 },
      { vpn: 4, r: 1, m: 1 },
      { vpn: 5, r: 0, m: 1 },
      { vpn: 7, r: 1, m: 0 },
      { vpn: 9, r: 0, m: 0 },
      { vpn: 10, r: 1, m: 1 },
      { vpn: 12, r: 0, m: 0 }
    ];
    let handIdx = 0;
    let currentReq = null;
    let thrashTimer = 11;
    let bossHp = 5;
    const bossMaxHp = 5;

    function nextRequest() {
      const isTlbHit = Math.random() < 0.44;
      const vpn = isTlbHit
        ? tlb[Math.floor(Math.random() * tlb.length)]
        : [3, 6, 8, 11, 13, 14, 15][Math.floor(Math.random() * 7)];
      const offsetHex = Math.floor(Math.random() * 4095).toString(16).toUpperCase().padStart(3, '0');
      currentReq = {
        vpn,
        offsetHex,
        addr: `0x${vpn.toString(16).toUpperCase()}${offsetHex}`,
        inTlb: tlb.includes(vpn)
      };
      thrashTimer = Math.max(6.2, 13.0 - state.wave * 1.4);
    }

    nextRequest();

    function advanceClockHand() {
      const cur = frames[handIdx];
      if (cur.r === 1) {
        cur.r = 0;
        fx.popup(CX, CY - 12, `VPN ${cur.vpn}: R=1 -> R=0`, '#0284c7');
      }
      handIdx = (handIdx + 1) % frames.length;
      audio.play('tap');
      onFeedback(`מחוג ה-WSClock עבר ל-VPN ${frames[handIdx].vpn} (R=${frames[handIdx].r}, M=${frames[handIdx].m}).`);
    }

    function recordSuccess(msg, popupTxt, color) {
      state.attempts += 1;
      state.correctCount += 1;
      state.score += 130 * state.combo;
      state.combo = Math.min(5, state.combo + 1);
      state.handled += 1;
      if (state.combo >= 3) unlockAch('ach_combo_3');
      if (state.combo >= 5) unlockAch('ach_combo_5');
      unlockAch('ach_tlb_ace');
      fx.burst(CX, CY, color, 18);
      fx.flash(color, 0.1);
      fx.popup(CX, CY - 24, popupTxt, color);
      if (state.wave === 3 && !state.endless) {
        bossHp = Math.max(0, bossHp - 1);
        fx.beam(CX, CY, W / 2, 22, color);
        audio.play('boss_hit', state.combo);
      } else {
        audio.play('correct', state.combo);
      }
      onFeedback(msg);
      nextRequest();
    }

    function tryTlbHit() {
      if (!currentReq) return;
      if (currentReq.inTlb) {
        recordSuccess(
          `פגיעת TLB מושלמת עבור VPN ${currentReq.vpn} (Offset 0x${currentReq.offsetHex})! נחסכה גישה לטבלת הדפים.`,
          'TLB HIT! 102ns',
          '#16a34a'
        );
      } else {
        state.attempts += 1;
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.2);
        fx.flash('#dc2626', 0.16);
        audio.play('wrong');
        onFeedback(`החטאת TLB! הדף VPN ${currentReq.vpn} אינו ב-TLB — סובבו את ה-WSClock ופנו מסגרת עם R=0.`);
      }
    }

    function tryEvictFrame() {
      if (!currentReq) return;
      if (currentReq.inTlb) {
        state.attempts += 1;
        state.lives -= 1;
        state.combo = 1;
        audio.play('wrong');
        onFeedback(`VPN ${currentReq.vpn} כבר נמצא ב-TLB! הקישו על TLB Hit במקום לפנות דף.`);
        return;
      }
      const target = frames[handIdx];
      if (target.r === 0) {
        const wasDirty = target.m === 1;
        target.vpn = currentReq.vpn;
        target.r = 1;
        target.m = Math.random() < 0.45 ? 1 : 0;
        tlb.pop();
        tlb.unshift(currentReq.vpn);
        recordSuccess(
          wasDirty
            ? `מצוין! הדף המלוכלך (M=1) נכתב לדיסק (Writeback) ונטען VPN ${currentReq.vpn}.`
            : `מצוין! הדף הנקי (R=0, M=0) פונה מיד ונטען VPN ${currentReq.vpn}.`,
          wasDirty ? 'Writeback + פינוי!' : 'פינוי R=0 מושלם!',
          '#059669'
        );
      } else {
        state.attempts += 1;
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.18);
        fx.flash('#dc2626', 0.16);
        audio.play('wrong');
        onFeedback('לא מפנים דף עם R=1! סובבו קודם את מחוג ה-WSClock כדי לתת לו הזדמנות שנייה (R=0).');
      }
    }

    return {
      controls: [
        { id: 'tlb_hit', label: '⚡ TLB Hit', cls: 'is-success' },
        { id: 'rotate_hand', label: '🔄 סובב WSClock', cls: '' },
        { id: 'evict_page', label: '🧹 פנה דף (R=0)', cls: 'is-amber' }
      ],
      showSpotlightHint() {
        if (currentReq && currentReq.inTlb) {
          fx.setSpotlight(120, 62, 42, 'TLB Hit!');
        } else if (frames[handIdx].r === 0) {
          fx.setSpotlight(CX, CY, 36, 'פנה דף זה!');
        } else {
          fx.setSpotlight(CX, CY, 60, 'סובב מחוג!');
        }
      },
      onControl(id) {
        if (id === 'tlb_hit') tryTlbHit();
        if (id === 'rotate_hand') advanceClockHand();
        if (id === 'evict_page') tryEvictFrame();
      },
      onPointerDown(x, y) {
        if (y < 92 && x < 235) {
          tryTlbHit();
          return;
        }
        const dist = Math.hypot(x - CX, y - CY);
        if (dist < 36) tryEvictFrame();
        else if (dist <= R + 36) advanceClockHand();
      },
      onPointerMove() {},
      onPointerUp() {},
      update(dt) {
        thrashTimer -= dt;
        if (thrashTimer <= 0) {
          state.attempts += 1;
          state.lives -= 1;
          state.combo = 1;
          fx.shake(6, 0.2);
          fx.flash('#dc2626', 0.16);
          audio.play('wrong');
          onFeedback('זמן התרגום פג — עומס דפדוף (Thrashing)!');
          nextRequest();
        }
      },
      draw(ctx, timeSec) {
        drawSubtleCircuitBackdrop(ctx, W, H, '#059669', timeSec);

        if (state.wave === 3 && !state.endless) {
          drawGlitchBossBar(ctx, 16, 4, W - 32, bossHp, bossMaxHp, 'בוס Glitch — סופת Thrashing', timeSec);
        }

        const topY = state.wave === 3 && !state.endless ? 42 : 10;

        // TLB Box (4 slots)
        ctx.fillStyle = '#ecfdf5';
        fillRoundRect(ctx, 14, topY, 218, 48, 12);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 14, topY, 218, 48, 12);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`TLB: [${tlb.join(' | ')}]`, 123, topY + 20);
        ctx.fillStyle = '#047857';
        ctx.font = '10.5px Rubik, sans-serif';
        ctx.fillText('הקש כאן בפגיעת TLB Hit', 123, topY + 38);

        // Incoming Virtual Address
        ctx.fillStyle = '#eff6ff';
        fillRoundRect(ctx, 240, topY, 226, 48, 12);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 240, topY, 226, 48, 12);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11.5px monospace';
        ctx.fillText(currentReq ? `VA ${currentReq.addr} -> VPN=${currentReq.vpn}` : '', 353, topY + 20);
        ctx.fillStyle = thrashTimer < 3 ? '#dc2626' : '#475569';
        ctx.font = 'bold 10.5px Rubik, sans-serif';
        ctx.fillText(`לפני Thrashing: ${thrashTimer.toFixed(1)} שנ'`, 353, topY + 38);

        // WSClock Ring
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(CX, CY, R, 0, Math.PI * 2);
        ctx.stroke();

        // Hand Pointer
        const handAngle = (handIdx / frames.length) * Math.PI * 2 - Math.PI / 2;
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(CX, CY);
        ctx.lineTo(CX + Math.cos(handAngle) * (R - 26), CY + Math.sin(handAngle) * (R - 26));
        ctx.stroke();

        // Center Hub
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(CX, CY, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10.5px Rubik, sans-serif';
        ctx.fillText('WSClock', CX, CY + 4);

        // 8 RAM Frames
        frames.forEach((f, idx) => {
          const ang = (idx / frames.length) * Math.PI * 2 - Math.PI / 2;
          const fxPos = CX + Math.cos(ang) * R;
          const fyPos = CY + Math.sin(ang) * R;
          const isSelected = idx === handIdx;

          ctx.fillStyle = f.r === 0 ? '#dcfce7' : '#fef3c7';
          fillRoundRect(ctx, fxPos - 33, fyPos - 19, 66, 38, 9);
          ctx.strokeStyle = isSelected ? '#0284c7' : (f.r === 0 ? '#16a34a' : '#d97706');
          ctx.lineWidth = isSelected ? 3.5 : 1.8;
          strokeRoundRect(ctx, fxPos - 33, fyPos - 19, 66, 38, 9);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 10.5px monospace';
          ctx.fillText(`VPN ${f.vpn}`, fxPos, fyPos - 3);
          ctx.font = 'bold 9.5px monospace';
          ctx.fillStyle = f.r === 0 ? '#15803d' : '#b45309';
          ctx.fillText(`R=${f.r} M=${f.m}`, fxPos, fyPos + 11);
        });
      }
    };
  }

  /**
   * G04 — Inode Explorer & fsck Rescue (Chapter 4)
   * Directory -> i-node -> Direct / Single Indirect / Double Indirect + Hard/Soft Links + 3 fsck Repairs + Boss
   */
  function createGameG04(state, fx, audio, onFeedback, unlockAch) {
    const W = 480, H = 320;
    const MISSIONS = [
      { title: 'קובץ קטן: 24KB (6 בלוקים)', answer: 'direct', hint: 'נכנס ב-12 המצביעים הישירים (עד 48KB)!' },
      { title: 'קובץ תצורה: 8KB (2 בלוקים)', answer: 'direct', hint: 'גישה ישירה ומהירה דרך Direct Block!' },
      { title: 'תמונה גדולה: 2MB (512 בלוקים)', answer: 'single', hint: 'מעבר ל-48KB ועד 4MB — דורש Single Indirect!' },
      { title: 'מסד נתונים: 3.5MB (896 בלוקים)', answer: 'single', hint: 'נכנס בדיוק בתוך Single Indirect Block!' },
      { title: 'סרטון HD: 1.5GB (380K בלוקים)', answer: 'double', hint: 'דורש מצביע עקיף כפול (Double Indirect)!' },
      { title: 'ארכיון גיבוי: 900MB', answer: 'double', hint: 'קובץ של מאות מגה-בייטים דורש Double Indirect!' },
      { title: 'Hard Link: שם נוסף לאותו i-node', answer: 'direct', hint: 'Hard Link מעלה את link_count ומצביע לאותו i-node ישיר!' },
      { title: 'fsck: בלוק חופשי ב-Bitmap אך מוצבע', answer: 'fsck', hint: 'תקן מפת סיביות ב-fsck למניעת הקצאה כפולה!' },
      { title: 'fsck: מונה link_count לא תואם לתיקיות', answer: 'fsck', hint: 'סנכרן את מונה הקישורים באמצעות fsck!' },
      { title: 'fsck: בלוק תפוס ב-Bitmap ללא i-node', answer: 'fsck', hint: 'שחרר בלוק יתום במפת הסיביות עם fsck!' }
    ];

    const NODES = [
      { id: 'direct', label: 'Direct / Hard Link', x: 354, y: 92, color: '#16a34a', bg: '#dcfce7' },
      { id: 'single', label: 'Single Indirect', x: 354, y: 162, color: '#0284c7', bg: '#e0f2fe' },
      { id: 'double', label: 'Double Indirect', x: 354, y: 232, color: '#7c3aed', bg: '#ede9fe' },
      { id: 'fsck', label: 'כלי תיקון fsck', x: 118, y: 266, color: '#d97706', bg: '#fef3c7' }
    ];

    let curMission = MISSIONS[0];
    let activePipeTo = null;
    let linkCount = 2;
    let bossHp = 5;
    const bossMaxHp = 5;

    function nextMission() {
      curMission = MISSIONS[Math.floor(Math.random() * MISSIONS.length)];
      activePipeTo = null;
    }

    function submitChoice(choiceId) {
      const node = NODES.find((n) => n.id === choiceId);
      activePipeTo = node || null;
      state.attempts += 1;

      if (choiceId === curMission.answer) {
        state.correctCount += 1;
        state.score += 125 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        if (choiceId === 'fsck') unlockAch('ach_fsck_doctor');
        if (curMission.title.includes('Hard Link')) linkCount = Math.min(9, linkCount + 1);
        if (state.combo >= 3) unlockAch('ach_combo_3');
        if (state.combo >= 5) unlockAch('ach_combo_5');
        fx.burst(node.x, node.y, node.color, 16);
        fx.flash(node.color, 0.1);
        fx.popup(node.x, node.y - 24, 'ניתוב i-node מושלם!', '#16a34a');
        if (state.wave === 3 && !state.endless) {
          bossHp = Math.max(0, bossHp - 1);
          fx.beam(node.x, node.y, W / 2, 22, node.color);
          audio.play('boss_hit', state.combo);
        } else {
          audio.play('correct', state.combo);
        }
        onFeedback(`מצוין! ${curMission.hint}`);
        nextMission();
      } else {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.18);
        fx.flash('#dc2626', 0.16);
        audio.play('wrong');
        onFeedback(`בדקו שוב: ${curMission.title} — ${curMission.hint}`);
      }
    }

    return {
      controls: [
        { id: 'direct', label: '📌 Direct / Link', cls: 'is-success' },
        { id: 'single', label: '🔗 Single Indirect', cls: '' },
        { id: 'double', label: '🕸️ Double Indirect', cls: 'is-purple' },
        { id: 'fsck', label: '🛠️ תקן ב-fsck', cls: 'is-amber' }
      ],
      showSpotlightHint() {
        const node = NODES.find((n) => n.id === curMission.answer) || NODES[0];
        fx.setSpotlight(node.x, node.y, 44, 'בחר כאן!');
      },
      onControl(id) { submitChoice(id); },
      onPointerDown(x, y) {
        for (const n of NODES) {
          if (Math.abs(x - n.x) <= 95 && Math.abs(y - n.y) <= 26) {
            submitChoice(n.id);
            return;
          }
        }
      },
      onPointerMove() {},
      onPointerUp() {},
      update() {},
      draw(ctx, timeSec) {
        drawSubtleCircuitBackdrop(ctx, W, H, '#d97706', timeSec);

        if (state.wave === 3 && !state.endless) {
          drawGlitchBossBar(ctx, 16, 4, W - 32, bossHp, bossMaxHp, 'בוס Glitch — השחתת מערכת הקבצים', timeSec);
        }

        const bannerY = state.wave === 3 && !state.endless ? 42 : 10;
        ctx.fillStyle = '#fffbeb';
        fillRoundRect(ctx, 14, bannerY, W - 28, 36, 10);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        strokeRoundRect(ctx, 14, bannerY, W - 28, 36, 10);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12.5px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`משימת קובץ: ${curMission.title}`, W / 2, bannerY + 23);

        // Source i-node Box
        ctx.fillStyle = '#eff6ff';
        fillRoundRect(ctx, 24, 96, 186, 128, 14);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, 24, 96, 186, 128, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12.5px monospace';
        ctx.fillText('UNIX i-node #4092', 117, 120);
        ctx.font = '11px Rubik, sans-serif';
        ctx.fillStyle = '#334155';
        ctx.fillText('12 מצביעים ישירים (עד 48KB)', 117, 144);
        ctx.fillText('Single Indirect (עד 4MB)', 117, 164);
        ctx.fillText('Double Indirect (עד 4GB)', 117, 184);
        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`link_count = ${linkCount} | rwx`, 117, 208);

        // Animated Bezier Pointer Pipes
        for (const n of NODES) {
          if (n.id !== 'fsck') {
            ctx.strokeStyle = activePipeTo === n ? n.color : '#cbd5e1';
            ctx.lineWidth = activePipeTo === n ? 4.5 : 2.2;
            ctx.beginPath();
            ctx.moveTo(210, 158);
            ctx.bezierCurveTo(238, 158, 238, n.y, n.x - 90, n.y);
            ctx.stroke();

            // Animated data pulse travelling along Bezier curve
            const t = (timeSec * 0.7 + (n.y % 3) * 0.3) % 1;
            const bx = 210 + (n.x - 90 - 210) * t;
            const by = 158 + (n.y - 158) * t;
            ctx.fillStyle = n.color;
            ctx.beginPath();
            ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = n.bg;
          fillRoundRect(ctx, n.x - 90, n.y - 24, 180, 48, 12);
          ctx.strokeStyle = n.color;
          ctx.lineWidth = 2.5;
          strokeRoundRect(ctx, n.x - 90, n.y - 24, 180, 48, 12);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12px Rubik, sans-serif';
          ctx.fillText(n.label, n.x, n.y + 5);
        }
      }
    };
  }

  /**
   * G05 — Disk Arm Racer & RAID-5 XOR Vault (Chapter 5)
   * Metallic 200-cyl spinning platter + LOOK vs FCFS seek savings + DMA CPU meter + 4-bit Tappable XOR Vault
   */
  function createGameG05(state, fx, audio, onFeedback, unlockAch) {
    const W = 480, H = 320;
    const CX = 132, CY = 178, MAX_R = 92;
    let angle = 0;
    let headCyl = 50;
    let direction = 1;
    let requests = [75, 120, 30, 165];
    let lookSeekTotal = 0;
    let fcfsSeekBaseline = 0;
    let dmaActive = false;
    let xorMode = false;
    let xorChallenge = { d1: 0b1010, d2: 0b0110, answer: 0b1100 };
    let userXorBits = [0, 0, 0, 0];
    let bossHp = 5;
    const bossMaxHp = 5;

    function refillRequests() {
      requests = [
        18 + Math.floor(Math.random() * 40),
        68 + Math.floor(Math.random() * 40),
        118 + Math.floor(Math.random() * 36),
        160 + Math.floor(Math.random() * 35)
      ];
    }

    function pickOptimalLookTarget() {
      const ahead = requests.filter((c) => (direction > 0 ? c >= headCyl : c <= headCyl));
      if (ahead.length > 0) {
        return ahead.sort((a, b) => Math.abs(a - headCyl) - Math.abs(b - headCyl))[0];
      }
      direction *= -1;
      return requests.slice().sort((a, b) => Math.abs(a - headCyl) - Math.abs(b - headCyl))[0];
    }

    function checkXorVault() {
      const val = (userXorBits[0] << 3) | (userXorBits[1] << 2) | (userXorBits[2] << 1) | userXorBits[3];
      state.attempts += 1;
      if (val === xorChallenge.answer) {
        xorMode = false;
        state.correctCount += 1;
        state.score += 200 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        unlockAch('ach_xor_hacker');
        fx.burst(360, 215, '#16a34a', 20);
        fx.flash('#16a34a', 0.12);
        fx.popup(360, 190, `XOR=${val.toString(2).padStart(4, '0')} שוחזר!`, '#16a34a');
        if (state.wave === 3 && !state.endless) {
          bossHp = Math.max(0, bossHp - 2);
          fx.beam(360, 215, W / 2, 22, '#e11d48');
          audio.play('boss_hit', state.combo);
        } else {
          audio.play('correct', state.combo);
        }
        onFeedback(`אלוף! שחזור RAID-5 הושלם: ${xorChallenge.d1.toString(2).padStart(4, '0')} XOR ${xorChallenge.d2.toString(2).padStart(4, '0')} = ${val.toString(2).padStart(4, '0')}.`);
        refillRequests();
      } else {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(6, 0.2);
        fx.flash('#dc2626', 0.16);
        audio.play('wrong');
        onFeedback(`תוצאת ה-XOR עדיין אינה מדויקת (${val.toString(2).padStart(4, '0')}). בדקו כל עמודה: שני ביטים שונים = 1, זהים = 0!`);
      }
    }

    function serveCylinder(cyl) {
      const optimal = pickOptimalLookTarget();
      const fcfsFirst = requests[0];
      const idx = requests.indexOf(cyl);
      if (idx >= 0) requests.splice(idx, 1);

      lookSeekTotal += Math.abs(cyl - headCyl);
      fcfsSeekBaseline += Math.abs(fcfsFirst - headCyl);
      headCyl = cyl;
      state.attempts += 1;

      if (cyl === optimal) {
        state.correctCount += 1;
        state.score += 120 * state.combo;
        state.combo = Math.min(5, state.combo + 1);
        state.handled += 1;
        if (state.combo >= 3) unlockAch('ach_combo_3');
        if (state.combo >= 5) unlockAch('ach_combo_5');
        fx.burst(CX, CY, '#16a34a', 15);
        fx.popup(CX, CY - 28, `LOOK צילינדר ${cyl}!`, '#16a34a');
        if (state.wave === 3 && !state.endless) {
          bossHp = Math.max(0, bossHp - 1);
          fx.beam(CX, CY, W / 2, 22, '#e11d48');
          audio.play('boss_hit', state.combo);
        } else {
          audio.play('correct', state.combo);
        }
        onFeedback(`מצוין! שירות צילינדר ${cyl} בסדר LOOK (סה"כ תנועה: ${lookSeekTotal} צילינדרים).`);
        if (requests.length === 0) {
          xorMode = true;
          const a = 1 + Math.floor(Math.random() * 14);
          const b = 1 + Math.floor(Math.random() * 14);
          xorChallenge = { d1: a, d2: b, answer: a ^ b };
          userXorBits = [0, 0, 0, 0];
          onFeedback('התראת RAID-5! דיסק 3 כשל — הקישו על 4 הסיביות בימין כדי לחשב D1 XOR D2 ואז אשרו!');
        }
      } else {
        state.lives -= 1;
        state.combo = 1;
        fx.shake(5, 0.16);
        audio.play('wrong');
        onFeedback(`זרוע הדיסק דילגה על צילינדר ${optimal} הקרוב יותר בכיוון התנועה.`);
        if (requests.length === 0) refillRequests();
      }
    }

    return {
      controls: [
        { id: 'look_next', label: '🎯 סרוק יעד LOOK', cls: 'is-success' },
        { id: 'dma_boost', label: '🚀 עקיפת DMA', cls: '' },
        { id: 'xor_auto_or_verify', label: '🔐 אמת/פתור XOR', cls: 'is-amber' }
      ],
      showSpotlightHint() {
        if (xorMode) {
          fx.setSpotlight(360, 240, 48, 'חשב XOR!');
        } else {
          fx.setSpotlight(CX, CY, 52, 'סרוק LOOK!');
        }
      },
      onControl(id) {
        if (id === 'look_next') {
          if (xorMode) {
            onFeedback('קודם שחזרו את 4 הסיביות בכספת ה-RAID-5 XOR!');
            return;
          }
          if (requests.length === 0) refillRequests();
          serveCylinder(pickOptimalLookTarget());
        } else if (id === 'dma_boost') {
          dmaActive = true;
          state.score += 85;
          fx.burst(360, 95, '#0284c7', 14);
          fx.popup(360, 75, 'DMA פעיל! ניצולת CPU 95%', '#0284c7');
          audio.play('trap_flip');
          onFeedback('בקר ה-DMA מעתיק את הבלוק ישירות ל-RAM והמעבד חופשי לעבודה!');
        } else if (id === 'xor_auto_or_verify') {
          if (!xorMode) {
            onFeedback('מערך ה-RAID-5 תקין כרגע — סרקו את בקשות הדיסק!');
            return;
          }
          // If user hasn't toggled any bit yet and answer != 0, helpfully fill or verify
          const curVal = (userXorBits[0] << 3) | (userXorBits[1] << 2) | (userXorBits[2] << 1) | userXorBits[3];
          if (curVal === 0 && xorChallenge.answer !== 0) {
            userXorBits = [
              (xorChallenge.answer >> 3) & 1,
              (xorChallenge.answer >> 2) & 1,
              (xorChallenge.answer >> 1) & 1,
              xorChallenge.answer & 1
            ];
          }
          checkXorVault();
        }
      },
      onPointerDown(x, y) {
        // Check 4 interactive XOR bit buttons on canvas when xorMode is active
        if (xorMode && x >= 268 && x <= 452 && y >= 224 && y <= 262) {
          const bitIdx = Math.min(3, Math.max(0, Math.floor((x - 268) / 46)));
          userXorBits[bitIdx] = userXorBits[bitIdx] ? 0 : 1;
          audio.play('bit_toggle');
          return;
        }
        if (xorMode && x >= 268 && x <= 452 && y >= 264 && y <= 298) {
          checkXorVault();
          return;
        }
        if (x > 250 && y <= 140) {
          this.onControl('dma_boost');
          return;
        }
        if (!xorMode && requests.length > 0) {
          serveCylinder(pickOptimalLookTarget());
        }
      },
      onPointerMove() {},
      onPointerUp() {},
      update(dt) {
        angle += dt * 2.3;
      },
      draw(ctx, timeSec) {
        drawSubtleCircuitBackdrop(ctx, W, H, '#e11d48', timeSec);

        if (state.wave === 3 && !state.endless) {
          drawGlitchBossBar(ctx, 16, 4, W - 32, bossHp, bossMaxHp, 'בוס Glitch — קריסת דיסק RAID-5', timeSec);
        }

        // Metallic Spinning Disk Platter
        const grad = ctx.createRadialGradient(CX - 20, CY - 20, 12, CX, CY, MAX_R);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.65, '#f1f5f9');
        grad.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(CX, CY, MAX_R, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Concentric tracks
        for (let r = 24; r < MAX_R; r += 22) {
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.25)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(CX, CY, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Spindle Hub
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(CX, CY, 14, 0, Math.PI * 2);
        ctx.fill();

        // Glowing Request Dots
        requests.forEach((cyl, idx) => {
          const trackR = 22 + (cyl / 200) * (MAX_R - 26);
          const a = angle + idx * 1.5;
          const rx = CX + Math.cos(a) * trackR;
          const ry = CY + Math.sin(a) * trackR;
          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          ctx.arc(rx, ry, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(String(cyl), rx, ry - 10);
        });

        // Disk Arm
        const armR = 22 + (headCyl / 200) * (MAX_R - 26);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(CX + MAX_R + 14, CY + 62);
        ctx.lineTo(CX + armR * 0.72, CY - armR * 0.24);
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11.5px Rubik, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`צילינדר ${headCyl} (${direction > 0 ? 'החוצה ↗' : 'פנימה ↙'})`, CX, 60);
        ctx.fillStyle = '#059669';
        ctx.font = 'bold 10.5px Rubik, sans-serif';
        ctx.fillText(`תנועת LOOK: ${lookSeekTotal} צילינדרים`, CX, H - 14);

        // Right Top: DMA Panel
        ctx.fillStyle = dmaActive ? '#dcfce7' : '#eff6ff';
        fillRoundRect(ctx, 256, 48, 208, 86, 14);
        ctx.strokeStyle = dmaActive ? '#16a34a' : '#0284c7';
        ctx.lineWidth = 2.2;
        strokeRoundRect(ctx, 256, 48, 208, 86, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px Rubik, sans-serif';
        ctx.fillText('בקר DMA (ניצולת מעבד)', 360, 70);
        ctx.font = 'bold 11px monospace';
        ctx.fillStyle = dmaActive ? '#15803d' : '#0369a1';
        ctx.fillText(dmaActive ? 'CPU: 95% (DMA Bypass!)' : 'CPU: 30% (Polling...)', 360, 92);
        ctx.font = '10.5px Rubik, sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText('תור: ' + (requests.join(', ') || 'מוכן ל-XOR'), 360, 114);

        // Right Bottom: Interactive 4-Bit RAID-5 XOR Vault
        ctx.fillStyle = xorMode ? '#fff1f2' : '#f8fafc';
        fillRoundRect(ctx, 256, 146, 208, 156, 14);
        ctx.strokeStyle = xorMode ? '#e11d48' : '#cbd5e1';
        ctx.lineWidth = 2.5;
        strokeRoundRect(ctx, 256, 146, 208, 156, 14);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px Rubik, sans-serif';
        ctx.fillText('כספת RAID-5 (XOR Parity)', 360, 168);

        if (xorMode) {
          ctx.font = 'bold 12.5px monospace';
          ctx.fillStyle = '#be123c';
          ctx.fillText(`D1: ${xorChallenge.d1.toString(2).padStart(4, '0').split('').join('  ')}`, 360, 192);
          ctx.fillText(`D2: ${xorChallenge.d2.toString(2).padStart(4, '0').split('').join('  ')}`, 360, 212);

          // 4 Tappable Bit Tiles
          for (let b = 0; b < 4; b++) {
            const bx = 272 + b * 45;
            ctx.fillStyle = userXorBits[b] ? '#0284c7' : '#ffffff';
            fillRoundRect(ctx, bx, 224, 38, 34, 8);
            ctx.strokeStyle = '#0284c7';
            ctx.lineWidth = 2;
            strokeRoundRect(ctx, bx, 224, 38, 34, 8);
            ctx.fillStyle = userXorBits[b] ? '#ffffff' : '#0f172a';
            ctx.font = 'bold 14px monospace';
            ctx.fillText(String(userXorBits[b]), bx + 19, 246);
          }

          ctx.fillStyle = '#16a34a';
          fillRoundRect(ctx, 272, 266, 176, 28, 8);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 11.5px Rubik, sans-serif';
          ctx.fillText('✓ אמת שחזור XOR', 360, 284);
        } else {
          ctx.font = '11.5px Rubik, sans-serif';
          ctx.fillStyle = '#64748b';
          ctx.fillText('4 דיסקים פועלים בתקינות', 360, 216);
          ctx.fillText('כספת XOR תיפתח בסיום הסבב', 360, 238);
        }
      }
    };
  }

  // ============================================================================
  // 10. UNIFIED ULTRA-FLAGSHIP CONTROLLER (STORY 3 WAVES / ENDLESS / DAILY SPEEDRUN)
  // ============================================================================
  const GAME_FACTORIES = {
    G01: createGameG01,
    G02: createGameG02,
    G03: createGameG03,
    G04: createGameG04,
    G05: createGameG05
  };

  class FlagshipGamesCh1to5Controller {
    constructor() {
      this.lifecycle = new Wave8LifecycleRegistry();
      this.audio = new ProceduralGameAudio();
      this.appContext = null;
      this.containerEl = null;
      this.activeGameMeta = GAMES_CATALOG[0];
      this.phase = 'briefing'; // 'briefing' | 'playing' | 'question' | 'victory'
      this.isPaused = false;
      this.toastText = null;
      this.state = this.createFreshState();
      this.bestScores = {};
      this.unlockedAchievements = new Set();
      this.questionStreak = 0;

      try {
        const rawScores = global.localStorage && global.localStorage.getItem('ou_w8_g01_05_best');
        if (rawScores) this.bestScores = JSON.parse(rawScores) || {};
        const rawAch = global.localStorage && global.localStorage.getItem('ou_w8_g01_05_ach');
        if (rawAch) {
          (JSON.parse(rawAch) || []).forEach((id) => this.unlockedAchievements.add(id));
        }
      } catch (_) {}
    }

    createFreshState(mode = 'story') {
      return {
        mode, // 'story' | 'endless' | 'daily'
        endless: mode === 'endless',
        dailyTimeLeft: mode === 'daily' ? 45 : 0,
        score: 0,
        combo: 1,
        lives: 4,
        wave: 1,
        handled: 0,
        targetPerWave: 5,
        attempts: 0,
        correctCount: 0,
        questionIdx: 0,
        selectedOptId: null,
        feedbackHe: this.activeGameMeta ? this.activeGameMeta.controlsHintHe : ''
      };
    }

    init(appContext = {}) {
      this.appContext = appContext;
      injectGameStyles();
      return this;
    }

    resolveMeta(gameIdOrChapter) {
      const key = String(gameIdOrChapter || 'G01').toUpperCase();
      return (
        GAMES_CATALOG.find((g) => g.gameId === key || String(g.chapterNumber) === key) ||
        GAMES_CATALOG[0]
      );
    }

    cleanup() {
      this.audio.suspend();
      this.isPaused = false;
      return this.lifecycle.cleanupAll();
    }

    unlockAchievement(achId) {
      if (this.unlockedAchievements.has(achId)) return false;
      const def = ACHIEVEMENTS_DEF.find((a) => a.id === achId);
      if (!def) return false;
      this.unlockedAchievements.add(achId);
      try {
        if (global.localStorage) {
          global.localStorage.setItem('ou_w8_g01_05_ach', JSON.stringify(Array.from(this.unlockedAchievements)));
        }
      } catch (_) {}
      this.toastText = `${def.icon} הישג חדש נפתח: ${def.title} — ${def.desc}`;
      this.audio.play('achievement');
      const toastHost = this.containerEl && this.containerEl.querySelector('#w8-g-toast-host');
      if (toastHost) {
        toastHost.innerHTML = `<div class="w8-g-toast">${bidi(this.toastText)}</div>`;
      }
      OpenU.EventBus.emit('achievement:unlocked', { achievementId: def.id, title: def.title });
      return true;
    }

    saveBestScore(gameId, score) {
      const prev = Number(this.bestScores[gameId] || 0);
      if (score > prev) {
        this.bestScores[gameId] = score;
        try {
          if (global.localStorage) {
            global.localStorage.setItem('ou_w8_g01_05_best', JSON.stringify(this.bestScores));
          }
        } catch (_) {}
      }
    }

    getMedal(score) {
      if (score >= 1200) return { label: 'יהלום', icon: '💎' };
      if (score >= 800) return { label: 'זהב', icon: '🥇' };
      if (score >= 450) return { label: 'כסף', icon: '🥈' };
      return { label: 'ברונזה', icon: '🥉' };
    }

    mount(containerEl, params = {}) {
      injectGameStyles();
      this.cleanup();
      this.containerEl = containerEl;
      this.activeGameMeta = this.resolveMeta(params.gameId || params.chapterNumber || 'G01');
      this.phase = params.skipBriefing ? 'playing' : 'briefing';
      this.toastText = null;
      this.state = this.createFreshState(params.endless ? 'endless' : params.daily ? 'daily' : 'story');
      this.render();
      return this;
    }

    startPlaying(mode = 'story') {
      this.cleanup();
      this.phase = 'playing';
      this.isPaused = false;
      this.toastText = null;
      this.state = this.createFreshState(mode);
      this.audio.play('tap');
      this.render();
    }

    triggerVictory(won = true) {
      this.cleanup();
      this.phase = 'victory';
      this.saveBestScore(this.activeGameMeta.gameId, this.state.score);

      if (won && this.state.mode === 'story' && this.state.wave >= 3) this.unlockAchievement('ach_boss_slayer');
      if (won && this.state.lives >= 4) this.unlockAchievement('ach_flawless');
      if (this.state.score >= 800) this.unlockAchievement('ach_gold_medal');
      if (this.state.mode === 'endless' && this.state.score >= 500) this.unlockAchievement('ach_endless_500');
      if (this.state.mode === 'daily') this.unlockAchievement('ach_daily_runner');

      this.audio.play(won ? 'victory' : 'wrong');

      const xpEarned = Math.max(50, Math.round(this.state.score / 4));
      OpenU.EventBus.emit('game:completed', {
        gameId: this.activeGameMeta.gameId,
        chapterNumber: this.activeGameMeta.chapterNumber,
        mode: this.state.mode,
        score: this.state.score,
        medal: this.getMedal(this.state.score).label,
        accuracy: this.state.attempts > 0 ? Math.round((this.state.correctCount / this.state.attempts) * 100) : 100,
        won
      });
      OpenU.EventBus.emit('xp:gained', { amount: xpEarned, source: this.activeGameMeta.gameId });
      OpenU.EventBus.emit('db:sync', {
        type: 'game_high_score',
        gameId: this.activeGameMeta.gameId,
        score: this.state.score,
        achievementsCount: this.unlockedAchievements.size
      });

      this.render();
    }

    render() {
      if (!this.containerEl) return;
      const meta = this.activeGameMeta;
      const best = this.bestScores[meta.gameId] || 0;

      if (this.phase === 'briefing') {
        this.containerEl.innerHTML = `
          <div class="w8-g-root">
            <div class="w8-g-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <h2 style="margin:0;font-size:17px;font-weight:900;color:#0f172a;">
                  ${meta.icon} פרק ${meta.chapterNumber}: ${meta.titleHe}
                </h2>
                <span class="w8-g-pill">🏆 שיא אישי: <span dir="ltr" style="unicode-bidi:isolate;">${best}</span></span>
              </div>

              <div class="w8-g-concepts-row">
                ${meta.conceptsCovered.map((c) => `<span class="w8-g-concept-chip">${bidi(c)}</span>`).join('')}
              </div>

              <div class="w8-g-briefing-box">
                ${renderCharacterPortraitSvg('maayan', 60)}
                <div style="flex:1;">
                  <div style="font-weight:900;font-size:14px;color:#92400e;margin-bottom:4px;">מעיין</div>
                  <div style="font-size:13.5px;line-height:1.6;color:#1e293b;">${bidi(meta.maayanBriefingHe)}</div>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" class="w8-g-btn-3d is-success" id="w8-g-start-story">
                  🚀 מסלול 3 גלים + בוס
                </button>
                <button type="button" class="w8-g-btn-3d is-amber" id="w8-g-start-endless">
                  🏆 מצב אינסופי לליגה
                </button>
              </div>
              <button type="button" class="w8-g-btn-3d is-purple" id="w8-g-start-daily" style="width:100%;margin-top:8px;">
                ⏱️ אתגר יומי מתוזמן (45 שניות לשיא!)
              </button>

              <div id="w8-g-medal-strip" style="margin-top:10px;padding:8px 10px;border-radius:12px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:11.5px;font-weight:800;color:#334155;">
                <span>🏅 יעדי מדליות:</span>
                <span>🥉 0+</span>
                <span>🥈 450+</span>
                <span>🥇 800+</span>
                <span>💎 1200+</span>
                <span style="color:#0284c7;">הישגים: <span dir="ltr" style="unicode-bidi:isolate;">${this.unlockedAchievements.size}/${ACHIEVEMENTS_DEF.length}</span></span>
              </div>
            </div>
          </div>
        `;
        this.containerEl.querySelector('#w8-g-start-story')?.addEventListener('click', () => this.startPlaying('story'));
        this.containerEl.querySelector('#w8-g-start-endless')?.addEventListener('click', () => this.startPlaying('endless'));
        this.containerEl.querySelector('#w8-g-start-daily')?.addEventListener('click', () => this.startPlaying('daily'));
        return;
      }

      if (this.phase === 'question') {
        const q = meta.questions[this.state.questionIdx % meta.questions.length];
        this.containerEl.innerHTML = `
          <div class="w8-g-root">
            <div class="w8-g-card">
              <div id="w8-g-toast-host">${this.toastText ? `<div class="w8-g-toast">${bidi(this.toastText)}</div>` : ''}</div>
              <div class="w8-g-hud">
                <span class="w8-g-pill">⚡ ניקוד: <span dir="ltr" style="unicode-bidi:isolate;">${this.state.score}</span></span>
                <span class="w8-g-pill">🌊 גל ${this.state.wave} הושלם! שאלת חיזוק</span>
              </div>
              <div class="w8-g-question-box">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                  ${renderCharacterPortraitSvg(q.character, 52)}
                  <strong style="font-size:15px;color:#0f172a;">${q.characterName}</strong>
                </div>
                <div style="font-size:14px;font-weight:800;line-height:1.55;margin-bottom:8px;">${bidi(q.promptHtml)}</div>
                <div>
                  ${q.options.map((opt) => {
                    let cls = '';
                    if (this.state.selectedOptId) {
                      if (opt.isCorrect) cls = 'is-correct';
                      else if (this.state.selectedOptId === opt.id) cls = 'is-wrong';
                    }
                    return `
                      <button type="button" class="w8-g-opt-btn ${cls}" data-q-opt="${opt.id}" data-ok="${opt.isCorrect}">
                        <div>${bidi(opt.text)}</div>
                        ${this.state.selectedOptId ? `<div style="margin-top:6px;font-size:12px;color:#334155;border-top:1px dashed #cbd5e1;padding-top:4px;">${bidi(opt.exp)}</div>` : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
                ${this.state.selectedOptId ? `
                  <button type="button" class="w8-g-btn-3d is-success" id="w8-g-continue-after-q" style="width:100%;margin-top:12px;">
                    ${this.state.wave >= 3 ? '🏆 לסיום המשחק ואנליטיקת הלמידה ←' : `⚡ המשך לגל ${this.state.wave + 1} ${this.state.wave === 2 ? '(קרב בוס Glitch!)' : ''} ←`}
                  </button>
                ` : ''}
              </div>
            </div>
          </div>
        `;

        this.containerEl.querySelectorAll('[data-q-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (this.state.selectedOptId) return;
            const optId = btn.getAttribute('data-q-opt');
            const ok = btn.getAttribute('data-ok') === 'true';
            this.state.selectedOptId = optId;
            if (ok) {
              this.state.score += 220;
              this.state.lives = Math.min(5, this.state.lives + 1);
              this.questionStreak += 1;
              if (this.questionStreak >= 3) this.unlockAchievement('ach_scholar');
              this.audio.play('correct', 3);
            } else {
              this.questionStreak = 0;
              this.audio.play('wrong');
            }
            OpenU.EventBus.emit('question:answered', {
              gameId: meta.gameId,
              character: q.character,
              isCorrect: ok
            });
            this.render();
          });
        });

        this.containerEl.querySelector('#w8-g-continue-after-q')?.addEventListener('click', () => {
          this.state.selectedOptId = null;
          this.state.questionIdx += 1;
          if (this.state.wave >= 3) {
            this.triggerVictory(true);
          } else {
            this.state.wave += 1;
            this.state.handled = 0;
            this.phase = 'playing';
            this.render();
          }
        });
        return;
      }

      if (this.phase === 'victory') {
        const medal = this.getMedal(this.state.score);
        const accuracy = this.state.attempts > 0 ? Math.round((this.state.correctCount / this.state.attempts) * 100) : 100;
        const nextGameNum = (meta.chapterNumber % 5) + 1;
        const nextGameId = `G0${nextGameNum}`;

        this.containerEl.innerHTML = `
          <div class="w8-g-root">
            <div class="w8-g-card" style="text-align:center;padding:20px 14px;">
              <div style="font-size:50px;margin-bottom:4px;">${medal.icon}</div>
              <h2 style="margin:0 0 6px;font-size:19px;font-weight:900;">מדליית ${medal.label} — פרק ${meta.chapterNumber}!</h2>
              <p style="margin:0;font-size:13px;color:#475569;">${meta.titleHe}</p>

              <div class="w8-g-analytics-grid">
                <div class="w8-g-stat-tile">
                  <div style="font-size:18px;font-weight:900;color:#0284c7;" dir="ltr">${this.state.score}</div>
                  <div style="font-size:11px;color:#475569;font-weight:700;">ניקוד סופי</div>
                </div>
                <div class="w8-g-stat-tile">
                  <div style="font-size:18px;font-weight:900;color:#16a34a;" dir="ltr">${accuracy}%</div>
                  <div style="font-size:11px;color:#475569;font-weight:700;">דיוק החלטות</div>
                </div>
                <div class="w8-g-stat-tile">
                  <div style="font-size:18px;font-weight:900;color:#d97706;" dir="ltr">${this.bestScores[meta.gameId] || this.state.score}</div>
                  <div style="font-size:11px;color:#475569;font-weight:700;">שיא אישי</div>
                </div>
              </div>

              <div class="w8-g-briefing-box" style="text-align:right;margin-bottom:12px;">
                ${renderCharacterPortraitSvg('maayan', 48)}
                <div style="flex:1;font-size:12.5px;line-height:1.55;">
                  <strong style="color:#92400e;">מעיין:</strong>
                  ${accuracy >= 85
                    ? `וואו, איזה דיוק מרשים! שלטת בצורה מעולה בנושאי פרק ${meta.chapterNumber} והשיא שלך נשלח לליגה.`
                    : `יופי של התקדמות! נסו עוד סבב אחד עם כפתור הרמז שלי כדי להגיע לדיוק של מעל 85% ולמדליית זהב!`}
                </div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" class="w8-g-btn-3d is-success" id="w8-g-replay-story">🔄 שחק שוב</button>
                <button type="button" class="w8-g-btn-3d" id="w8-g-next-chapter">🎮 למשחק פרק ${nextGameNum} ←</button>
              </div>
            </div>
          </div>
        `;
        this.containerEl.querySelector('#w8-g-replay-story')?.addEventListener('click', () => this.startPlaying('story'));
        this.containerEl.querySelector('#w8-g-next-chapter')?.addEventListener('click', () => {
          this.mount(this.containerEl, { gameId: nextGameId });
        });
        return;
      }

      // PHASE === 'playing'
      const fx = new GameJuiceFX();
      const factory = GAME_FACTORIES[meta.gameId] || createGameG01;
      const updateBanner = (msg) => {
        this.state.feedbackHe = msg;
        const bEl = this.containerEl && this.containerEl.querySelector('#w8-g-live-banner');
        if (bEl) bEl.innerHTML = bidi(msg);
      };

      const engine = factory(this.state, fx, this.audio, updateBanner, (achId) => this.unlockAchievement(achId));

      const modeBadge = this.state.mode === 'endless'
        ? 'אינסופי'
        : this.state.mode === 'daily'
        ? `יומי: ${Math.ceil(this.state.dailyTimeLeft)} שנ'`
        : `גל ${this.state.wave}/3`;

      this.containerEl.innerHTML = `
        <div class="w8-g-root">
          <div class="w8-g-card">
            <div id="w8-g-toast-host">${this.toastText ? `<div class="w8-g-toast">${bidi(this.toastText)}</div>` : ''}</div>
            <div class="w8-g-hud">
              <span class="w8-g-pill">${meta.icon} פרק ${meta.chapterNumber}</span>
              <span class="w8-g-pill">🌊 <span id="w8-g-wave-lbl">${modeBadge}</span></span>
              <span class="w8-g-pill">⚡ <span id="w8-g-score-lbl" dir="ltr" style="unicode-bidi:isolate;">${this.state.score}</span></span>
              <span class="w8-g-pill">🔥 <span id="w8-g-combo-lbl" dir="ltr" style="unicode-bidi:isolate;">x${this.state.combo}</span></span>
              <span class="w8-g-pill" id="w8-g-lives-lbl">${'❤️'.repeat(Math.max(0, this.state.lives))}</span>
              <button type="button" class="w8-g-pill w8-g-pill-btn" id="w8-g-hint-btn" style="background:#fffbeb;border-color:#f59e0b;color:#92400e;">💡 רמז ממעיין</button>
              <button type="button" class="w8-g-pill w8-g-pill-btn" id="w8-g-pause-btn">⏸️ השהה</button>
            </div>

            <div class="w8-g-canvas-wrap" data-sim-white="true">
              <canvas id="w8-g-main-canvas" class="w8-g-canvas" width="480" height="320" data-sim-white="true"></canvas>
              <div id="w8-g-pause-overlay" class="w8-g-pause-overlay" style="display:none;">
                <div style="font-size:36px;">⏸️</div>
                <strong style="font-size:17px;">המשחק מושהה</strong>
                <button type="button" class="w8-g-btn-3d is-success" id="w8-g-resume-btn" style="min-width:160px;">▶️ המשך משחק</button>
              </div>
            </div>

            <div class="w8-g-live-banner" id="w8-g-live-banner">${bidi(this.state.feedbackHe)}</div>

            <div class="w8-g-controls-bar">
              ${engine.controls.map((c) => `
                <button type="button" class="w8-g-btn-3d ${c.cls}" data-game-ctrl="${c.id}">
                  ${bidi(c.label)}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const canvas = this.containerEl.querySelector('#w8-g-main-canvas');
      const ctx = canvas && canvas.getContext('2d');
      const scoreEl = this.containerEl.querySelector('#w8-g-score-lbl');
      const comboEl = this.containerEl.querySelector('#w8-g-combo-lbl');
      const livesEl = this.containerEl.querySelector('#w8-g-lives-lbl');
      const waveLblEl = this.containerEl.querySelector('#w8-g-wave-lbl');
      const pauseOverlay = this.containerEl.querySelector('#w8-g-pause-overlay');
      const pauseBtn = this.containerEl.querySelector('#w8-g-pause-btn');

      const togglePause = () => {
        this.isPaused = !this.isPaused;
        if (pauseOverlay) pauseOverlay.style.display = this.isPaused ? 'flex' : 'none';
        if (pauseBtn) pauseBtn.textContent = this.isPaused ? '▶️ המשך' : '⏸️ השהה';
      };

      pauseBtn?.addEventListener('click', togglePause);
      this.containerEl.querySelector('#w8-g-resume-btn')?.addEventListener('click', togglePause);

      this.containerEl.querySelector('#w8-g-hint-btn')?.addEventListener('click', () => {
        this.unlockAchievement('ach_maayan_friend');
        updateBanner(meta.maayanQuickHintHe);
        if (typeof engine.showSpotlightHint === 'function') engine.showSpotlightHint();
        OpenU.EventBus.emit('character:speak', { character: 'maayan', gameId: meta.gameId, text: meta.maayanQuickHintHe });
      });

      const toCanvasCoords = (e) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / Math.max(1, rect.width);
        const scaleY = canvas.height / Math.max(1, rect.height);
        return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY
        };
      };

      const onDown = (e) => {
        if (this.isPaused) return;
        if (canvas.setPointerCapture && e.pointerId != null) {
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        const pt = toCanvasCoords(e);
        engine.onPointerDown(pt.x, pt.y);
      };
      const onMove = (e) => {
        if (this.isPaused) return;
        const pt = toCanvasCoords(e);
        engine.onPointerMove(pt.x, pt.y);
      };
      const onUp = () => { if (!this.isPaused) engine.onPointerUp(); };

      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointercancel', onUp);

      this.lifecycle.onCleanup(() => {
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp);
        canvas.removeEventListener('pointercancel', onUp);
      });

      this.containerEl.querySelectorAll('[data-game-ctrl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!this.isPaused) engine.onControl(btn.getAttribute('data-game-ctrl'));
        });
      });

      let lastTime = performance.now();
      let active = true;
      let elapsedSec = 0;
      this.lifecycle.onCleanup(() => { active = false; });

      const loop = (now) => {
        if (!active) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        if (!this.isPaused) {
          elapsedSec += dt;
          engine.update(dt);
          fx.update(dt);

          if (this.state.mode === 'daily') {
            this.state.dailyTimeLeft -= dt;
            if (waveLblEl) waveLblEl.textContent = `יומי: ${Math.max(0, Math.ceil(this.state.dailyTimeLeft))} שנ'`;
            if (this.state.dailyTimeLeft <= 0) {
              this.triggerVictory(true);
              return;
            }
          }
        }

        if (scoreEl) scoreEl.textContent = String(this.state.score);
        if (comboEl) comboEl.textContent = `x${this.state.combo}`;
        if (livesEl) livesEl.textContent = '❤️'.repeat(Math.max(0, this.state.lives));

        if (ctx) {
          ctx.save();
          fx.applyShake(ctx);
          engine.draw(ctx, elapsedSec);
          fx.draw(ctx, canvas.width, canvas.height, elapsedSec);
          ctx.restore();
        }

        if (this.state.lives <= 0) {
          this.triggerVictory(false);
          return;
        }

        if (this.state.mode === 'story' && this.state.handled >= this.state.targetPerWave) {
          this.unlockAchievement('ach_first_wave');
          this.cleanup();
          this.phase = 'question';
          this.state.selectedOptId = null;
          this.audio.play('wave_clear');
          this.render();
          return;
        }

        this.lifecycle.raf(loop);
      };

      this.lifecycle.raf(loop);
    }
  }

  // ============================================================================
  // 11. PUBLIC EXPORT (WAVE 8 CONTRACT + ACHIEVEMENTS + LEADERBOARD SNAPSHOT)
  // ============================================================================
  const singleton = new FlagshipGamesCh1to5Controller();

  const PublicAPI = {
    version: '8.0.0',
    agentId: 'agent_10',
    GAMES_CATALOG,
    ACHIEVEMENTS_DEF,
    init(appContext) {
      return singleton.init(appContext);
    },
    mount(containerEl, params) {
      return singleton.mount(containerEl, params);
    },
    cleanup() {
      return singleton.cleanup();
    },
    getGameCatalog() {
      return GAMES_CATALOG.slice();
    },
    getAchievements() {
      return ACHIEVEMENTS_DEF.map((a) => ({
        ...a,
        unlocked: singleton.unlockedAchievements.has(a.id)
      }));
    },
    getLeaderboardSnapshot() {
      return {
        bestScores: { ...singleton.bestScores },
        unlockedAchievementsCount: singleton.unlockedAchievements.size,
        totalAchievements: ACHIEVEMENTS_DEF.length
      };
    },
    getController() {
      return singleton;
    },
    getDiagnostics() {
      return {
        version: '8.0.0',
        agentId: 'agent_10',
        gamesCount: GAMES_CATALOG.length,
        totalQuestionsCount: GAMES_CATALOG.reduce((acc, g) => acc + g.questions.length, 0),
        achievementsCount: ACHIEVEMENTS_DEF.length,
        activeGameId: singleton.activeGameMeta ? singleton.activeGameMeta.gameId : null,
        phase: singleton.phase,
        lifecycle: singleton.lifecycle.getStats()
      };
    }
  };

  OpenU.Wave8.FlagshipGamesCh1to5 = PublicAPI;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PublicAPI;
  }
})(typeof window !== 'undefined' ? window : globalThis);
