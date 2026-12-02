/**
 * OpenU Quest (Wave 6) — Agent 03 Global Skill Pack
 * Module: window.OpenU.TouchEngineKit
 * File: global_touch_code_engine_skill_pack.module.js
 *
 * Implements:
 * 1. Unified Mobile Pointer Gesture Engine with Thumb-Offset Touch Dragging (THUMB_OFFSET_Y = -36)
 * 2. Magnetic Drop Zones & 2D Spring-Damper Physics Engine (Fixed-Timestep 60FPS Delta Loop)
 * 3. 60FPS Particle Burst Emitter & White-Surface (#ffffff) Simulation Renderer
 * 4. Procedural ZzFX-Style & Web Audio API Harmonic Sound Synthesizer (Zero external files)
 * 5. Deterministic Lifecycle & Resource Cleanup Registry (Zero rAF / AudioContext / Listener leaks)
 */
(function (global) {
  'use strict';

  global.OpenU = global.OpenU || {};

  // ============================================================================
  // 1. DETERMINISTIC LIFECYCLE & MEMORY-SAFETY REGISTRY
  // ============================================================================
  const LifecycleRegistry = {
    rafIds: new Set(),
    intervalIds: new Set(),
    timeoutIds: new Set(),
    abortControllers: new Set(),
    audioCtx: null,
    soundEnabled: true,

    requestFrame(fn) {
      const id = window.requestAnimationFrame((ts) => {
        this.rafIds.delete(id);
        fn(ts);
      });
      this.rafIds.add(id);
      return id;
    },

    cancelFrame(id) {
      if (id !== null && id !== undefined) {
        window.cancelAnimationFrame(id);
        this.rafIds.delete(id);
      }
    },

    createAbortController() {
      const ac = new AbortController();
      this.abortControllers.add(ac);
      return ac;
    },

    cleanupAll() {
      this.rafIds.forEach((id) => window.cancelAnimationFrame(id));
      this.rafIds.clear();
      this.intervalIds.forEach((id) => window.clearInterval(id));
      this.intervalIds.clear();
      this.timeoutIds.forEach((id) => window.clearTimeout(id));
      this.timeoutIds.clear();
      this.abortControllers.forEach((ac) => {
        try {
          ac.abort();
        } catch (e) {
          // Ignore abort error
        }
      });
      this.abortControllers.clear();
      if (this.audioCtx && this.audioCtx.state === 'running') {
        try {
          this.audioCtx.suspend();
        } catch (e) {
          // Ignore suspend error
        }
      }
    }
  };

  // ============================================================================
  // 2. PROCEDURAL ZzFX-STYLE & WEB AUDIO API SOUND SYNTHESIZER (< 1KB, OFFLINE)
  // ============================================================================
  const ProceduralAudioSynth = {
    ensureContext() {
      if (!LifecycleRegistry.soundEnabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!LifecycleRegistry.audioCtx) {
        LifecycleRegistry.audioCtx = new AudioCtx();
      }
      if (LifecycleRegistry.audioCtx.state === 'suspended') {
        LifecycleRegistry.audioCtx.resume().catch(() => {});
      }
      return LifecycleRegistry.audioCtx;
    },

    playPreset(presetName) {
      try {
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (presetName === 'pickup') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(420, now);
          osc.frequency.exponentialRampToValueAtTime(680, now + 0.07);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.09);
        } else if (presetName === 'snap' || presetName === 'correct') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.06);
          osc.frequency.setValueAtTime(783.99, now + 0.12);
          gain.gain.setValueAtTime(0.14, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.start(now);
          osc.stop(now + 0.3);
        } else if (presetName === 'bounce' || presetName === 'wrong') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(210, now);
          osc.frequency.exponentialRampToValueAtTime(130, now + 0.18);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          osc.start(now);
          osc.stop(now + 0.24);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(580, now);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          osc.start(now);
          osc.stop(now + 0.07);
        }
      } catch (e) {
        // Ignore headless browser audio restriction
      }
    }
  };

  // ============================================================================
  // 3. THUMB-OFFSET TOUCH DRAGGING ENGINE (MANDATORY ENGINEERING APPENDIX #3)
  // ============================================================================
  function attachMobileThumbDrag(canvasEl, getHitItem, onMoveItem, onDropItem) {
    let activeItem = null;
    const THUMB_OFFSET_Y = -36; // Lifts item 36px above finger so thumb never hides it!
    canvasEl.style.touchAction = 'none';
    const ac = LifecycleRegistry.createAbortController();

    canvasEl.addEventListener(
      'pointerdown',
      (e) => {
        const rect = canvasEl.getBoundingClientRect();
        const scaleX = canvasEl.width / (rect.width || 1);
        const scaleY = canvasEl.height / (rect.height || 1);
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        activeItem = getHitItem(x, y);
        if (activeItem) {
          if (typeof canvasEl.setPointerCapture === 'function') {
            try {
              canvasEl.setPointerCapture(e.pointerId);
            } catch (err) {
              // Ignore synthetic pointerId capture error in automated tests
            }
          }
          if (navigator.vibrate) navigator.vibrate(12);
          ProceduralAudioSynth.playPreset('pickup');
        }
      },
      { signal: ac.signal }
    );

    canvasEl.addEventListener(
      'pointermove',
      (e) => {
        if (!activeItem) return;
        const rect = canvasEl.getBoundingClientRect();
        const scaleX = canvasEl.width / (rect.width || 1);
        const scaleY = canvasEl.height / (rect.height || 1);
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY + THUMB_OFFSET_Y;
        onMoveItem(activeItem, x, y);
      },
      { signal: ac.signal }
    );

    const endDrag = () => {
      if (!activeItem) return;
      onDropItem(activeItem);
      activeItem = null;
    };

    canvasEl.addEventListener('pointerup', endDrag, { signal: ac.signal });
    canvasEl.addEventListener('pointercancel', endDrag, { signal: ac.signal });
  }

  // ============================================================================
  // 4. 60FPS TOUCH ARENA: OS THREAD SCHEDULER & MAGNETIC SNAP PHYSICS LAB
  // ============================================================================
  function mountTouchSchedulerArena(canvasEl, onStateChange) {
    if (!canvasEl) return;
    LifecycleRegistry.cleanupAll();
    const ctx = canvasEl.getContext('2d');

    const dropZones = [
      { id: 'slot_0', label: 'CPU Core 0 (Time 0..3)', x: 95, y: 82, w: 120, h: 52, occupiedBy: null },
      { id: 'slot_1', label: 'CPU Core 0 (Time 3..6)', x: 240, y: 82, w: 120, h: 52, occupiedBy: null },
      { id: 'slot_2', label: 'CPU Core 0 (Time 6..9)', x: 385, y: 82, w: 120, h: 52, occupiedBy: null }
    ];

    const tokens = [
      { id: 'T1', label: 'תהליכון T1 (Burst=2)', x: 95, y: 195, homeX: 95, homeY: 195, vx: 0, vy: 0, color: '#1CB0F6', snappedZone: null },
      { id: 'T2', label: 'תהליכון T2 (Burst=3)', x: 240, y: 195, homeX: 240, homeY: 195, vx: 0, vy: 0, color: '#58CC02', snappedZone: null },
      { id: 'T3', label: 'תהליכון T3 (Burst=4)', x: 385, y: 195, homeX: 385, homeY: 195, vx: 0, vy: 0, color: '#CE82FF', snappedZone: null }
    ];

    const particles = [];
    let draggedToken = null;
    let lastTs = performance.now();

    function spawnBurst(x, y, color) {
      for (let i = 0; i < 18; i++) {
        const ang = (Math.PI * 2 * i) / 18;
        const spd = 1.8 + Math.random() * 2.6;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 26,
          color
        });
      }
    }

    attachMobileThumbDrag(
      canvasEl,
      (x, y) => {
        for (let i = tokens.length - 1; i >= 0; i--) {
          const t = tokens[i];
          if (Math.abs(x - t.x) <= 58 && Math.abs(y - t.y) <= 26) {
            if (t.snappedZone) {
              t.snappedZone.occupiedBy = null;
              t.snappedZone = null;
            }
            draggedToken = t;
            return t;
          }
        }
        return null;
      },
      (item, x, y) => {
        item.x = Math.max(55, Math.min(canvasEl.width - 55, x));
        item.y = Math.max(30, Math.min(canvasEl.height - 25, y));
      },
      (item) => {
        draggedToken = null;
        let bestZone = null;
        let bestDist = 999;
        dropZones.forEach((z) => {
          if (!z.occupiedBy) {
            const d = Math.hypot(item.x - z.x, item.y - z.y);
            if (d < 68 && d < bestDist) {
              bestDist = d;
              bestZone = z;
            }
          }
        });

        if (bestZone) {
          bestZone.occupiedBy = item.id;
          item.snappedZone = bestZone;
          ProceduralAudioSynth.playPreset('snap');
          spawnBurst(bestZone.x, bestZone.y, item.color);
        } else {
          ProceduralAudioSynth.playPreset('bounce');
        }

        if (typeof onStateChange === 'function') {
          onStateChange({
            snappedCount: tokens.filter((t) => !!t.snappedZone).length,
            scheduleOrder: dropZones.map((z) => z.occupiedBy || 'ריק')
          });
        }
      }
    );

    function stepPhysicsAndDraw(ts) {
      if (!document.body.contains(canvasEl)) return;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      const w = canvasEl.width;
      const h = canvasEl.height;

      // White Surface Iron Rule (#ffffff)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 28) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Draw Magnetic Drop Zones
      dropZones.forEach((z) => {
        ctx.fillStyle = z.occupiedBy ? '#ecfdf5' : '#f8fafc';
        ctx.strokeStyle = z.occupiedBy ? '#10b981' : '#94a3b8';
        ctx.lineWidth = 2;
        ctx.setLineDash(z.occupiedBy ? [] : [5, 4]);
        ctx.beginPath();
        ctx.roundRect(z.x - z.w / 2, z.y - z.h / 2, z.w, z.h, 12);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#475569';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(z.label, z.x, z.y - z.h / 2 - 7);
      });

      // Spring-damper physics toward target (snappedZone or home)
      tokens.forEach((t) => {
        if (t !== draggedToken) {
          const targetX = t.snappedZone ? t.snappedZone.x : t.homeX;
          const targetY = t.snappedZone ? t.snappedZone.y : t.homeY;
          const fx = -190 * (t.x - targetX) - 19 * t.vx;
          const fy = -190 * (t.y - targetY) - 19 * t.vy;
          t.vx += fx * dt;
          t.vy += fy * dt;
          t.x += t.vx * dt;
          t.y += t.vy * dt;
        }

        // Draw 3D Tactile Token
        const tw = 112;
        const th = 42;
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(t.x - tw / 2, t.y - th / 2 + 4, tw, th, 11);
        ctx.fill();

        ctx.fillStyle = t.color;
        ctx.beginPath();
        ctx.roundRect(t.x - tw / 2, t.y - th / 2, tw, th, 11);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(t.label, t.x, t.y + 4);
      });

      // Update & draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
        if (p.life <= 0) particles.splice(i, 1);
      }

      LifecycleRegistry.requestFrame(stepPhysicsAndDraw);
    }

    LifecycleRegistry.requestFrame(stepPhysicsAndDraw);

    return {
      autoSnapAll() {
        tokens.forEach((t, idx) => {
          const z = dropZones[idx];
          z.occupiedBy = t.id;
          t.snappedZone = z;
          spawnBurst(z.x, z.y, t.color);
        });
        ProceduralAudioSynth.playPreset('correct');
        if (typeof onStateChange === 'function') {
          onStateChange({
            snappedCount: 3,
            scheduleOrder: dropZones.map((z) => z.occupiedBy)
          });
        }
      },
      resetAll() {
        dropZones.forEach((z) => {
          z.occupiedBy = null;
        });
        tokens.forEach((t) => {
          t.snappedZone = null;
        });
        ProceduralAudioSynth.playPreset('bounce');
        if (typeof onStateChange === 'function') {
          onStateChange({ snappedCount: 0, scheduleOrder: ['ריק', 'ריק', 'ריק'] });
        }
      }
    };
  }

  global.OpenU.TouchEngineKit = {
    version: '6.0.0-wave6',
    agentId: 'agent_03_mobile_code_and_touch_engine_researcher',
    terminologyStandard: 'תהליכונים בלבד',
    LifecycleRegistry,
    ProceduralAudioSynth,
    attachMobileThumbDrag,
    mountTouchSchedulerArena
  };
})(typeof window !== 'undefined' ? window : globalThis);
