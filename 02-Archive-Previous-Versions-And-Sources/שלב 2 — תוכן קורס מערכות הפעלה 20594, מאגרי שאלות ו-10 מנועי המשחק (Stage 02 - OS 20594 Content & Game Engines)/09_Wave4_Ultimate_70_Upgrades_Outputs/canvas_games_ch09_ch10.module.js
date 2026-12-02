/**
 * OpenU Quest (20594 Operating Systems) — 60FPS HTML5 Canvas 2D Games (Chapters 9 & 10)
 * Agent 10 — 60FPS Canvas Game Engineer (Improvements #48–#52)
 * Registered at: window.OpenU.CanvasGames910
 * Games:
 *   - Game 09: Cyber Protection Matrix, SETUID Gate & Capability Lab (2 Stages)
 *   - Game 10: xv6 Kernel Circuit Board & Docker OverlayFS Shipyard (2 Stages)
 * Zero MCQs | Pure 60FPS requestAnimationFrame Canvas 2D + Touch/Pointer + Tactile HUD Controls
 */
(function (global) {
  'use strict';

  const STYLE_ID = 'ou-cg910-styles';

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .ou-cg910-wrap {
        font-family: 'Heebo', system-ui, -apple-system, sans-serif;
        direction: rtl;
        background: #ffffff;
        color: #0f172a;
        border: 2px solid #e2e8f0;
        border-radius: 18px;
        padding: 14px;
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
        max-width: 880px;
        margin: 0 auto;
        box-sizing: border-box;
      }
      .ou-cg910-wrap * { box-sizing: border-box; }
      .ou-cg910-topbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        padding-bottom: 10px;
        margin-bottom: 10px;
        border-bottom: 1px solid #e2e8f0;
      }
      .ou-cg910-badge {
        font-size: 11px;
        font-weight: 900;
        padding: 4px 10px;
        border-radius: 999px;
        background: #eef2ff;
        color: #3730a3;
        border: 1px solid #c7d2fe;
      }
      .ou-cg910-metrics {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        font-weight: 800;
      }
      .ou-cg910-canvas-box {
        position: relative;
        width: 100%;
        background: #ffffff;
        border: 2px solid #cbd5e1;
        border-radius: 14px;
        overflow: hidden;
      }
      .ou-cg910-canvas {
        display: block;
        width: 100%;
        height: 360px;
        background: #ffffff;
        touch-action: manipulation;
        cursor: pointer;
      }
      .ou-cg910-controls {
        margin-top: 12px;
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        border-radius: 14px;
        padding: 12px;
      }
      .ou-cg910-btn-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }
      .ou-cg910-btn {
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 800;
        padding: 8px 13px;
        border-radius: 10px;
        border: 2px solid #cbd5e1;
        background: #ffffff;
        color: #0f172a;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .ou-cg910-btn:hover:not(:disabled) {
        border-color: #4f46e5;
        background: #eef2ff;
      }
      .ou-cg910-btn.active {
        background: #4f46e5;
        color: #ffffff;
        border-color: #4f46e5;
      }
      .ou-cg910-btn.ok {
        background: #ecfdf5;
        border-color: #10b981;
        color: #065f46;
      }
      .ou-cg910-btn.warn {
        background: #fff1f2;
        border-color: #f43f5e;
        color: #9f1239;
      }
      .ou-cg910-btn-primary {
        background: #059669;
        color: #ffffff;
        border-color: #059669;
      }
      .ou-cg910-btn-primary:hover:not(:disabled) {
        background: #047857;
      }
      .ou-cg910-log {
        margin-top: 10px;
        padding: 10px 12px;
        border-radius: 10px;
        background: #0f172a;
        color: #38bdf8;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 11.5px;
        line-height: 1.5;
        direction: ltr !important;
        text-align: left !important;
        min-height: 46px;
      }
    `;
    document.head.appendChild(style);
  }

  function emitTelemetry(eventName, detail) {
    try {
      if (global.OpenU && global.OpenU.EventBus && typeof global.OpenU.EventBus.emit === 'function') {
        global.OpenU.EventBus.emit(eventName, detail);
      }
    } catch (_) {}
    try {
      global.dispatchEvent(new CustomEvent('openu:' + eventName, { detail }));
    } catch (_) {}
  }

  // ============================================================================
  // GAME 09: Cyber Protection Matrix, SETUID Gate & Capability Lab
  // ============================================================================
  class Game09ProtectionEngine {
    constructor(containerEl, onComplete) {
      this.container = containerEl;
      this.onComplete = onComplete;
      this.rafId = null;
      this.tick = 0;
      this.fps = 60;
      this.lastFrameTime = performance.now();
      this.particles = [];
      this.packets = [];

      this.state = {
        stage: 1, // 1 = Protection Domain & SETUID Gate | 2 = Cryptographic Capability Scanner | 3 = Victory
        xp: 0,
        stars: 3,
        mistakes: 0,
        // Stage 1 state
        setuidBit: false,
        enterRightD1ToD2: false,
        polaCapEnabled: false,
        test1Passed: false,
        test2Passed: false,
        // Stage 2 state
        serverSecret: '0xA7F3',
        tokenIdx: 0,
        tokensHandled: 0,
        revocationDone: false,
        tokens: [
          {
            id: 'TOK-01',
            client: 'Client_Alice (Honest)',
            obj: '/data/report.pdf',
            rights: 'R',
            claimedWrite: false,
            signedRights: 'R',
            hashHex: '0x9C21',
            expectedHex: '0x9C21',
            isForged: false
          },
          {
            id: 'TOK-02',
            client: 'Client_Mallory (Attacker!)',
            obj: '/etc/shadow',
            rights: 'R, W (Bit Flipped!)',
            claimedWrite: true,
            signedRights: 'R',
            hashHex: '0x4E88',
            expectedHex: '0xF109 (Mismatch!)',
            isForged: true
          },
          {
            id: 'TOK-03',
            client: 'Compromised_Contractor',
            obj: '/db/production.sql',
            rights: 'R, W',
            claimedWrite: true,
            signedRights: 'R, W',
            hashHex: '0x77B2',
            expectedHex: '0x77B2 (Leaked Token — Needs Revocation!)',
            isForged: false,
            needsRevoke: true
          }
        ],
        logMsg: '[Kernel Security] Stage 1 Ready: Configure SETUID gate on Domain 2 (passwd) & POLA capability filter.'
      };

      this.mountDOM();
      this.startLoop();
    }

    destroy() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      if (this._resizeHandler) window.removeEventListener('resize', this._resizeHandler);
    }

    spawnParticles(x, y, color, count) {
      for (let i = 0; i < (count || 18); i++) {
        const angle = (Math.PI * 2 * i) / (count || 18);
        const speed = 1.5 + Math.random() * 2.5;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
          color
        });
      }
    }

    mountDOM() {
      this.container.innerHTML = `
        <div class="ou-cg910-wrap">
          <div class="ou-cg910-topbar">
            <div>
              <span class="ou-cg910-badge" id="g09-stage-badge">Game 09 • שלב 1 מתוך 2</span>
              <strong style="margin-right:8px;font-size:15px;">Cyber Protection Matrix, SETUID Gate &amp; Capability Lab</strong>
            </div>
            <div class="ou-cg910-metrics">
              <span id="g09-fps" style="color:#64748b;font-family:monospace;">60 FPS</span>
              <span id="g09-xp" style="color:#059669;">⭐ 0 XP</span>
              <button type="button" class="ou-cg910-btn" id="g09-switch-stage" style="padding:4px 10px;font-size:11.5px;">החלף שלב 1/2</button>
            </div>
          </div>

          <div class="ou-cg910-canvas-box">
            <canvas class="ou-cg910-canvas" id="g09-canvas"></canvas>
          </div>

          <div class="ou-cg910-controls" id="g09-controls"></div>
          <div class="ou-cg910-log" id="g09-log"></div>
        </div>
      `;

      this.canvas = this.container.querySelector('#g09-canvas');
      this.ctx = this.canvas.getContext('2d');
      this.resizeCanvas();
      this._resizeHandler = () => this.resizeCanvas();
      window.addEventListener('resize', this._resizeHandler);

      this.canvas.addEventListener('pointerdown', (ev) => {
        const rect = this.canvas.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        this.handleCanvasTap(x, y);
      });

      this.container.querySelector('#g09-switch-stage').addEventListener('click', () => {
        this.state.stage = this.state.stage === 1 ? 2 : 1;
        this.renderControls();
      });

      this.renderControls();
    }

    resizeCanvas() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(320, rect.width || 720);
      const h = 360;
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.logicalW = w;
      this.logicalH = h;
    }

    handleCanvasTap(x, y) {
      this.spawnParticles(x, y, '#4f46e5', 10);
      if (this.state.stage === 1) {
        // Tapping middle gate toggles SETUID + enter right
        const w = this.logicalW || 720;
        if (x > w * 0.33 && x < w * 0.66) {
          this.state.setuidBit = !this.state.setuidBit;
          this.state.enterRightD1ToD2 = this.state.setuidBit;
          this.state.logMsg = `[Matrix Update] /usr/bin/passwd SETUID=${this.state.setuidBit ? 1 : 0}, Domain 1 -> Domain 2 [enter]=${this.state.enterRightD1ToD2}`;
          this.renderControls();
        }
      }
    }

    renderControls() {
      const s = this.state;
      const ctrl = this.container.querySelector('#g09-controls');
      const badge = this.container.querySelector('#g09-stage-badge');
      const xpEl = this.container.querySelector('#g09-xp');
      const logEl = this.container.querySelector('#g09-log');

      if (xpEl) xpEl.textContent = `⭐ ${s.xp} XP`;
      if (logEl) logEl.textContent = s.logMsg;

      if (s.stage === 1) {
        badge.textContent = 'Game 09 • שלב 1: Protection Domains, SETUID & Confused Deputy';
        ctrl.innerHTML = `
          <div style="font-size:13px;font-weight:800;color:#1e293b;">
            🎯 <strong>מטרת שלב 1:</strong> הגדר את שער ה-<code>SETUID</code> וזכות ה-<code>enter</code> ל-<code>Domain 2 (passwd)</code>, הפעל הגנת <code>POLA Capability</code> נגד <strong>Confused Deputy</strong>, והרץ את 2 סימולציות הבדיקה:
          </div>
          <div class="ou-cg910-btn-row">
            <button type="button" class="ou-cg910-btn ${s.setuidBit ? 'active' : ''}" id="g09-btn-setuid">
              🔑 1. הגדר ביט SETUID + זכות [enter] לשער passwd (${s.setuidBit ? 'פעיל ✓' : 'כבוי'})
            </button>
            <button type="button" class="ou-cg910-btn ${s.polaCapEnabled ? 'active' : ''}" id="g09-btn-pola">
              🛡️ 2. הפעל Capability מינימלית (POLA) נגד Confused Deputy (${s.polaCapEnabled ? 'פעיל ✓' : 'כבוי'})
            </button>
          </div>
          <div class="ou-cg910-btn-row">
            <button type="button" class="ou-cg910-btn ${s.test1Passed ? 'ok' : ''}" id="g09-btn-test-user">
              ▶️ הרץ תהליך משתמש: עדכון סיסמה דרך שער passwd
            </button>
            <button type="button" class="ou-cg910-btn ${s.test2Passed ? 'ok' : 'warn'}" id="g09-btn-test-attack">
              🚨 הרץ מתקפת Confused Deputy + קפיצה ישירה ל-Domain 3
            </button>
            ${s.test1Passed && s.test2Passed ? `
              <button type="button" class="ou-cg910-btn ou-cg910-btn-primary" id="g09-btn-next-stage">
                המשך לשלב 2: סורק יכולות קריפטוגרפי ←
              </button>
            ` : ''}
          </div>
        `;

        ctrl.querySelector('#g09-btn-setuid').addEventListener('click', () => {
          s.setuidBit = !s.setuidBit;
          s.enterRightD1ToD2 = s.setuidBit;
          s.logMsg = `[SETUID Gate] Domain 1 granted [enter] to Domain 2 (passwd SETUID=${s.setuidBit ? 1 : 0}). Domain 2 holds [/etc/shadow: R,W].`;
          this.spawnParticles((this.logicalW || 700) * 0.5, 160, '#4f46e5', 16);
          this.renderControls();
        });

        ctrl.querySelector('#g09-btn-pola').addEventListener('click', () => {
          s.polaCapEnabled = !s.polaCapEnabled;
          s.logMsg = `[POLA Defense] Minimal Capability delegation is now ${s.polaCapEnabled ? 'ENABLED (blocks Confused Deputy!)' : 'DISABLED'}.`;
          this.spawnParticles((this.logicalW || 700) * 0.78, 220, '#10b981', 16);
          this.renderControls();
        });

        ctrl.querySelector('#g09-btn-test-user').addEventListener('click', () => {
          if (!s.setuidBit) {
            s.mistakes++;
            s.logMsg = `[DENIED] User in Domain 1 cannot update /etc/shadow because SETUID + [enter] on Domain 2 (passwd) is OFF!`;
            emitTelemetry('boss:miss', { gameId: 'G09', stage: 1, reason: 'SETUID off' });
            this.renderControls();
            return;
          }
          this.packets.push({ x: 90, y: 120, tx: (this.logicalW || 700) * 0.82, ty: 120, color: '#10b981', label: 'passwd(SETUID) -> /etc/shadow' });
          if (!s.test1Passed) {
            s.test1Passed = true;
            s.xp += 120;
          }
          s.logMsg = `[SUCCESS +120 XP] Domain Switch D1 -> D2 via SETUID gate succeeded! /etc/shadow safely updated via controlled entry point.`;
          emitTelemetry('boss:hit', { gameId: 'G09', stage: 1, xp: 120 });
          this.renderControls();
        });

        ctrl.querySelector('#g09-btn-test-attack').addEventListener('click', () => {
          if (!s.polaCapEnabled) {
            s.mistakes++;
            s.logMsg = `[BREACH!] Confused Deputy Attack succeeded! Compiler used ambient root authority to overwrite /etc/shadow! Enable POLA Capability first!`;
            emitTelemetry('boss:miss', { gameId: 'G09', stage: 1, reason: 'POLA disabled' });
            this.renderControls();
            return;
          }
          this.packets.push({ x: 90, y: 240, tx: (this.logicalW || 700) * 0.5, ty: 240, color: '#f43f5e', label: 'BLOCKED Confused Deputy!' });
          if (!s.test2Passed) {
            s.test2Passed = true;
            s.xp += 130;
          }
          s.logMsg = `[ATTACK BLOCKED +130 XP] Direct jump D1->D3 blocked (no enter right) & Confused Deputy foiled by POLA minimal capability!`;
          emitTelemetry('boss:hit', { gameId: 'G09', stage: 1, xp: 130 });
          this.renderControls();
        });

        const nextBtn = ctrl.querySelector('#g09-btn-next-stage');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            s.stage = 2;
            s.logMsg = `[Stage 2] Cryptographic Capability Scanner active. Server Secret = ${s.serverSecret}.`;
            this.renderControls();
          });
        }
      } else if (s.stage === 2) {
        badge.textContent = 'Game 09 • שלב 2: Cryptographic Capability Forgery Scanner';
        const tok = s.tokens[s.tokenIdx];
        ctrl.innerHTML = `
          <div style="font-size:13px;font-weight:800;color:#1e293b;">
            🔐 <strong>אסימון נוכחי (${s.tokenIdx + 1}/${s.tokens.length}):</strong>
            <code>${tok.id}</code> מאת <strong>${tok.client}</strong> עבור <code>${tok.obj}</code> | הרשאות מוצהרות: <code>[${tok.rights}]</code>
          </div>
          <div class="ou-cg910-btn-row">
            <button type="button" class="ou-cg910-btn ok" id="g09-btn-approve">
              ✅ אשר אסימון (חתימת Hash תקינה והרשאה לגיטימית)
            </button>
            <button type="button" class="ou-cg910-btn warn" id="g09-btn-reject-forge">
              🚨 חסום זיוף! (ביט Write הודלק ללא חתימת Hash(Rights ⊕ Secret) תואמת)
            </button>
            <button type="button" class="ou-cg910-btn active" id="g09-btn-revoke">
              🔄 בצע ביטול הרשאות (Revocation): החלף מפתח סודי בשרת (${s.serverSecret} → 0xE91C)
            </button>
          </div>
        `;

        ctrl.querySelector('#g09-btn-approve').addEventListener('click', () => {
          if (!tok.isForged && !tok.needsRevoke) {
            s.xp += 70;
            s.tokensHandled++;
            s.logMsg = `[VERIFIED +70 XP] Token ${tok.id} Hash(Rights ⊕ ${s.serverSecret}) == ${tok.hashHex}. Access granted!`;
            this.spawnParticles((this.logicalW || 700) * 0.5, 180, '#10b981', 20);
            emitTelemetry('boss:hit', { gameId: 'G09', stage: 2, xp: 70 });
            this.advanceToken();
          } else {
            s.mistakes++;
            s.logMsg = `[SECURITY ERROR] Do not approve ${tok.id}! ${tok.isForged ? 'The Write bit was forged (Hash mismatch)!' : 'This leaked token requires Key Rotation Revocation!'}`;
            emitTelemetry('boss:miss', { gameId: 'G09', stage: 2 });
            this.renderControls();
          }
        });

        ctrl.querySelector('#g09-btn-reject-forge').addEventListener('click', () => {
          if (tok.isForged) {
            s.xp += 80;
            s.tokensHandled++;
            s.logMsg = `[FORGERY CAUGHT +80 XP] Client flipped Write=1 on ${tok.obj}, so Hash(R,W ⊕ Secret)=0xF109 != Check(0x4E88)! Blocked!`;
            this.spawnParticles((this.logicalW || 700) * 0.5, 180, '#f43f5e', 22);
            emitTelemetry('boss:hit', { gameId: 'G09', stage: 2, xp: 80 });
            this.advanceToken();
          } else {
            s.mistakes++;
            s.logMsg = `[FALSE ALARM] Token ${tok.id} has a valid cryptographic signature. Check if it needs approval or key rotation revocation.`;
            this.renderControls();
          }
        });

        ctrl.querySelector('#g09-btn-revoke').addEventListener('click', () => {
          if (tok.needsRevoke) {
            s.serverSecret = '0xE91C';
            s.revocationDone = true;
            s.xp += 100;
            s.tokensHandled++;
            s.logMsg = `[REVOCATION COMPLETE +100 XP] Server Secret rotated to 0xE91C! All old capabilities for ${tok.obj} are instantly invalidated!`;
            this.spawnParticles((this.logicalW || 700) * 0.5, 180, '#4f46e5', 26);
            emitTelemetry('boss:hit', { gameId: 'G09', stage: 2, xp: 100 });
            this.advanceToken();
          } else {
            s.logMsg = `[INFO] Key rotation revocation is reserved for leaked valid tokens (wait for TOK-03).`;
            this.renderControls();
          }
        });
      } else {
        badge.textContent = 'Game 09 • הושלם בהצלחה! 🏆';
        ctrl.innerHTML = `
          <div style="text-align:center;padding:8px;">
            <div style="font-size:22px;font-weight:900;color:#059669;">🏆 ניצחון ב-Game 09! סך הכל: ${s.xp} XP (⭐⭐⭐)</div>
            <p style="font-size:12.5px;color:#334155;margin:6px 0 10px;">
              שלטת במעברי תחומים (Domain Switching) עם SETUID, מניעת Confused Deputy בעזרת POLA, ואימות/ביטול יכולות קריפטוגרפיות!
            </p>
            <button type="button" class="ou-cg910-btn ou-cg910-btn-primary" id="g09-btn-restart">🔄 שחק שוב מההתחלה</button>
          </div>
        `;
        ctrl.querySelector('#g09-btn-restart').addEventListener('click', () => {
          this.state.stage = 1;
          this.state.test1Passed = false;
          this.state.test2Passed = false;
          this.state.tokenIdx = 0;
          this.renderControls();
        });
      }
    }

    advanceToken() {
      const s = this.state;
      if (s.tokenIdx < s.tokens.length - 1) {
        s.tokenIdx++;
        this.renderControls();
      } else {
        s.stage = 3;
        if (typeof this.onComplete === 'function') {
          this.onComplete({ gameId: 'G09', xp: s.xp, stars: 3 });
        }
        this.renderControls();
      }
    }

    startLoop() {
      const step = (now) => {
        const dt = now - this.lastFrameTime;
        if (dt > 0) this.fps = Math.min(60, Math.round(1000 / dt));
        this.lastFrameTime = now;
        this.tick++;
        if (this.tick % 20 === 0) {
          const fpsEl = this.container.querySelector('#g09-fps');
          if (fpsEl) fpsEl.textContent = `${this.fps} FPS`;
        }
        this.draw();
        this.rafId = requestAnimationFrame(step);
      };
      this.rafId = requestAnimationFrame(step);
    }

    draw() {
      const ctx = this.ctx;
      const w = this.logicalW || 720;
      const h = this.logicalH || 360;
      const s = this.state;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural grid on #ffffff
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 32) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      if (s.stage === 1) {
        this.drawStage1Fortress(ctx, w, h);
      } else {
        this.drawStage2Scanner(ctx, w, h);
      }

      // Animated packets
      for (let i = this.packets.length - 1; i >= 0; i--) {
        const p = this.packets[i];
        p.x += (p.tx - p.x) * 0.08;
        p.y += (p.ty - p.y) * 0.08;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 11px monospace';
        ctx.fillText(p.label, p.x - 40, p.y - 12);
        if (Math.hypot(p.tx - p.x, p.ty - p.y) < 6) {
          this.spawnParticles(p.tx, p.ty, p.color, 14);
          this.packets.splice(i, 1);
        }
      }

      // Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 0.03;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = pt.life;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }
    }

    drawStage1Fortress(ctx, w, h) {
      const s = this.state;
      const colW = (w - 60) / 3;

      const domains = [
        {
          x: 20,
          title: 'Domain 1: User (UID=1000)',
          border: '#3b82f6',
          bg: '#eff6ff',
          items: ['Project_File: [R, W]', 'Printer: [W]', `Domain 2: [${s.setuidBit ? 'enter ✓' : 'NO enter'}]`]
        },
        {
          x: 30 + colW,
          title: 'Domain 2: /usr/bin/passwd',
          border: s.setuidBit ? '#10b981' : '#f59e0b',
          bg: s.setuidBit ? '#ecfdf5' : '#fffbeb',
          items: [`SETUID Bit: ${s.setuidBit ? 'ON (1)' : 'OFF (0)'}`, '/etc/shadow: [R, W]', `POLA Filter: ${s.polaCapEnabled ? 'ACTIVE ✓' : 'OFF'}`]
        },
        {
          x: 40 + colW * 2,
          title: 'Domain 3: Kernel / Admin',
          border: '#6366f1',
          bg: '#eef2ff',
          items: ['Object: /etc/shadow', 'Object: Printer', 'Direct D1->D3: BLOCKED']
        }
      ];

      domains.forEach((d) => {
        ctx.fillStyle = d.bg;
        ctx.strokeStyle = d.border;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(d.x, 30, colW - 10, h - 60, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(d.title, d.x + (colW - 10) / 2, 58);

        d.items.forEach((txt, idx) => {
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(d.x + 12, 82 + idx * 68, colW - 34, 48, 8);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#1e293b';
          ctx.font = 'bold 11.5px JetBrains Mono, monospace';
          ctx.fillText(txt, d.x + (colW - 10) / 2, 110 + idx * 68);
        });
      });

      // Animated pulse on SETUID Gate bridge
      const pulse = (Math.sin(this.tick * 0.1) + 1) * 0.5;
      ctx.strokeStyle = s.setuidBit ? `rgba(16, 185, 129, ${0.4 + pulse * 0.6})` : '#ef4444';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(20 + colW - 10, 150);
      ctx.lineTo(30 + colW, 150);
      ctx.stroke();
    }

    drawStage2Scanner(ctx, w, h) {
      const s = this.state;
      const tok = s.tokens[s.tokenIdx];

      // Draw Cryptographic Token Card on Canvas
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = tok.isForged ? '#f43f5e' : '#4f46e5';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(w * 0.08, 35, w * 0.84, 150, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 15px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Cryptographic Capability Token: ${tok.id} (${tok.client})`, w * 0.5, 65);

      const fields = [
        { k: 'Object', v: tok.obj },
        { k: 'Claimed Rights', v: tok.rights },
        { k: 'Token Check', v: tok.hashHex },
        { k: `Hash(Rights ⊕ ${s.serverSecret})`, v: tok.expectedHex }
      ];

      const boxW = (w * 0.78) / 4;
      fields.forEach((f, i) => {
        const bx = w * 0.11 + i * boxW;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bx, 85, boxW - 10, 76, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#64748b';
        ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText(f.k, bx + (boxW - 10) / 2, 110);

        ctx.fillStyle = (i === 3 && tok.isForged) ? '#e11d48' : '#0f172a';
        ctx.font = 'bold 11.5px JetBrains Mono, monospace';
        ctx.fillText(f.v, bx + (boxW - 10) / 2, 138);
      });

      // Laser scanner beam animation
      const scanX = w * 0.1 + ((Math.sin(this.tick * 0.05) + 1) * 0.5) * (w * 0.8);
      ctx.strokeStyle = tok.isForged ? 'rgba(244, 63, 94, 0.55)' : 'rgba(79, 70, 229, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(scanX, 35);
      ctx.lineTo(scanX, 185);
      ctx.stroke();

      // Server Secret Vault Box
      ctx.fillStyle = '#eef2ff';
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(w * 0.2, 220, w * 0.6, 95, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#312e81';
      ctx.font = 'bold 14px Heebo, sans-serif';
      ctx.fillText(`Kernel Capability Server • Active Secret Key: ${s.serverSecret}`, w * 0.5, 255);
      ctx.font = '12px Heebo, sans-serif';
      ctx.fillStyle = '#4338ca';
      ctx.fillText('Formula: Check = Hash(Object || Rights ⊕ SecretKey) — Zero-Storage Verification', w * 0.5, 285);
    }
  }

  // ============================================================================
  // GAME 10: xv6 Kernel Circuit Board & Docker OverlayFS Shipyard
  // ============================================================================
  class Game10Xv6DockerEngine {
    constructor(containerEl, onComplete) {
      this.container = containerEl;
      this.onComplete = onComplete;
      this.rafId = null;
      this.tick = 0;
      this.fps = 60;
      this.lastFrameTime = performance.now();
      this.particles = [];

      this.state = {
        stage: 1, // 1 = 6-File xv6 Syscall Circuit Board | 2 = Namespaces + Docker OverlayFS Shipyard | 3 = Victory
        xp: 0,
        mistakes: 0,
        // Stage 1: 6 xv6 files wired in order 0..5
        wiredCount: 0,
        psExecuted: false,
        xv6Files: [
          { id: 'user.h', ring: 'Ring 3 (User)', snippet: 'int ps(void);', desc: 'הצהרת פונקציית המעטפת במרחב המשתמש' },
          { id: 'usys.S', ring: 'Ring 3 → Trap', snippet: 'movl $SYS_ps, %eax; int $64', desc: 'טעינת מספר הקריאה ל-%eax וירי פסיקת תוכנה 64' },
          { id: 'syscall.h', ring: 'Shared Header', snippet: '#define SYS_ps 22', desc: 'הגדרת מזהה מספרי קבוע לקריאת המערכת' },
          { id: 'syscall.c', ring: 'Ring 0 (Kernel)', snippet: '[SYS_ps] sys_ps, argint()', desc: 'ניתוב במערך המצביעים syscalls[] ושליפת ארגומנטים' },
          { id: 'sysproc.c', ring: 'Ring 0 (Kernel)', snippet: 'int sys_ps(void){ return cps(); }', desc: 'פונקציית מעטפת בגרעין הקוראת ללוגיקת הטבלה' },
          { id: 'proc.c', ring: 'Ring 0 (ptable)', snippet: 'acquire(&ptable.lock); ... release()', desc: 'נעילת ptable.lock, דילוג על UNUSED והדפסת תהליכים' }
        ],
        // Stage 2: Namespaces & Docker OverlayFS
        nsPidMapped: false,
        nsLockFixed: false,
        overlayCopyUpDone: false,
        cgroupCpuQuota: 100, // Target: 10%
        logMsg: '[xv6 Circuit Board] Wire all 6 xv6 kernel files in execution order from user.h to proc.c!'
      };

      this.mountDOM();
      this.startLoop();
    }

    destroy() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      if (this._resizeHandler) window.removeEventListener('resize', this._resizeHandler);
    }

    spawnParticles(x, y, color) {
      for (let i = 0; i < 16; i++) {
        const a = (Math.PI * 2 * i) / 16;
        const sp = 1.5 + Math.random() * 2.2;
        this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1.0, color });
      }
    }

    mountDOM() {
      this.container.innerHTML = `
        <div class="ou-cg910-wrap">
          <div class="ou-cg910-topbar">
            <div>
              <span class="ou-cg910-badge" id="g10-stage-badge">Game 10 • שלב 1 מתוך 2</span>
              <strong style="margin-right:8px;font-size:15px;">xv6 Kernel Circuit Board &amp; Docker OverlayFS Shipyard</strong>
            </div>
            <div class="ou-cg910-metrics">
              <span id="g10-fps" style="color:#64748b;font-family:monospace;">60 FPS</span>
              <span id="g10-xp" style="color:#059669;">⭐ 0 XP</span>
              <button type="button" class="ou-cg910-btn" id="g10-switch-stage" style="padding:4px 10px;font-size:11.5px;">החלף שלב 1/2</button>
            </div>
          </div>

          <div class="ou-cg910-canvas-box">
            <canvas class="ou-cg910-canvas" id="g10-canvas"></canvas>
          </div>

          <div class="ou-cg910-controls" id="g10-controls"></div>
          <div class="ou-cg910-log" id="g10-log"></div>
        </div>
      `;

      this.canvas = this.container.querySelector('#g10-canvas');
      this.ctx = this.canvas.getContext('2d');
      this.resizeCanvas();
      this._resizeHandler = () => this.resizeCanvas();
      window.addEventListener('resize', this._resizeHandler);

      this.canvas.addEventListener('pointerdown', (ev) => {
        const rect = this.canvas.getBoundingClientRect();
        this.spawnParticles(ev.clientX - rect.left, ev.clientY - rect.top, '#059669');
      });

      this.container.querySelector('#g10-switch-stage').addEventListener('click', () => {
        this.state.stage = this.state.stage === 1 ? 2 : 1;
        this.renderControls();
      });

      this.renderControls();
    }

    resizeCanvas() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(320, rect.width || 720);
      const h = 360;
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.logicalW = w;
      this.logicalH = h;
    }

    renderControls() {
      const s = this.state;
      const ctrl = this.container.querySelector('#g10-controls');
      const badge = this.container.querySelector('#g10-stage-badge');
      const xpEl = this.container.querySelector('#g10-xp');
      const logEl = this.container.querySelector('#g10-log');

      if (xpEl) xpEl.textContent = `⭐ ${s.xp} XP`;
      if (logEl) logEl.textContent = s.logMsg;

      if (s.stage === 1) {
        badge.textContent = `Game 10 • שלב 1: The 6-File xv6 Syscall Circuit Board (${s.wiredCount}/6)`;
        const shuffledOrder = [2, 0, 4, 1, 5, 3];
        ctrl.innerHTML = `
          <div style="font-size:13px;font-weight:800;color:#1e293b;">
            🔌 <strong>חווט את 6 קובצי הקרנל של <code>xv6</code> לפי סדר הזרימה המדויק (שלב ${Math.min(6, s.wiredCount + 1)} מתוך 6):</strong>
          </div>
          <div class="ou-cg910-btn-row">
            ${shuffledOrder.map(idx => {
              const f = s.xv6Files[idx];
              const done = idx < s.wiredCount;
              return `
                <button type="button" class="ou-cg910-btn ${done ? 'ok' : ''}" data-g10-wire="${idx}" ${done ? 'disabled' : ''}>
                  ${done ? '⚡ ' : '🔲 '} <code>${f.id}</code> (${f.snippet})
                </button>
              `;
            }).join('')}
          </div>
          <div class="ou-cg910-btn-row">
            <button type="button" class="ou-cg910-btn ${s.psExecuted ? 'ok' : 'ou-cg910-btn-primary'}" id="g10-run-ps" ${s.wiredCount < 6 ? 'disabled' : ''}>
              🖥️ הרץ פקודת <code>ps</code> בטרמינל ה-xv6 החי!
            </button>
            ${s.psExecuted ? `
              <button type="button" class="ou-cg910-btn active" id="g10-to-stage2">
                המשך לשלב 2: בועות Namespaces ומספנת Docker OverlayFS ←
              </button>
            ` : ''}
          </div>
        `;

        ctrl.querySelectorAll('[data-g10-wire]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-g10-wire'), 10);
            if (idx === s.wiredCount) {
              const f = s.xv6Files[idx];
              s.wiredCount++;
              s.xp += 35;
              s.logMsg = `[WIRED +35 XP] Connected ${f.id} (${f.ring}): ${f.snippet} — ${f.desc}`;
              this.spawnParticles((this.logicalW || 700) * ((idx + 1) / 7), 140, '#10b981');
              emitTelemetry('boss:hit', { gameId: 'G10', stage: 1, file: f.id, xp: 35 });
              this.renderControls();
            } else {
              s.mistakes++;
              const expected = s.xv6Files[s.wiredCount];
              s.logMsg = `[SHORT CIRCUIT!] Wrong order! Expected step ${s.wiredCount + 1}: ${expected.id} (${expected.desc}).`;
              emitTelemetry('boss:miss', { gameId: 'G10', stage: 1 });
              this.renderControls();
            }
          });
        });

        const runBtn = ctrl.querySelector('#g10-run-ps');
        if (runBtn) {
          runBtn.addEventListener('click', () => {
            if (!s.psExecuted) {
              s.psExecuted = true;
              s.xp += 60;
              s.logMsg = `$ ps\nPID  PPID  STATE     SIZE   NAME\n1    0     SLEEPING  12288  init\n2    1     SLEEPING  16384  sh\n3    2     RUNNING   12288  ps   [ptable.lock acquired & released cleanly!]`;
              emitTelemetry('boss:hit', { gameId: 'G10', stage: 1, xp: 60 });
              this.renderControls();
            }
          });
        }

        const nextBtn = ctrl.querySelector('#g10-to-stage2');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            s.stage = 2;
            s.logMsg = `[Docker & Namespaces Shipyard] Map PID Namespace, fix mount_nsleave() lock order, trigger OverlayFS Copy-Up & set cgroups CPU=10%!`;
            this.renderControls();
          });
        }
      } else if (s.stage === 2) {
        badge.textContent = 'Game 10 • שלב 2: PID/Mount Namespaces & Docker OverlayFS Shipyard';
        const allDone = s.nsPidMapped && s.nsLockFixed && s.overlayCopyUpDone && s.cgroupCpuQuota === 10;
        ctrl.innerHTML = `
          <div style="font-size:13px;font-weight:800;color:#1e293b;">
            🐳 <strong>השלם את 4 משימות ההנדסה של הקונטיינר בלוח ה-Canvas:</strong>
          </div>
          <div class="ou-cg910-btn-row">
            <button type="button" class="ou-cg910-btn ${s.nsPidMapped ? 'ok' : ''}" id="g10-btn-pid">
              🫧 1. מפה PID Namespace: <code>extpid=104 ➔ Virtual PID=1 (Container init)</code>
            </button>
            <button type="button" class="ou-cg910-btn ${s.nsLockFixed ? 'ok' : ''}" id="g10-btn-mntlock">
              🔓 2. תקן <code>mount_nsleave()</code>: שחרר מנעול לפני <code>umountlist()</code> למניעת Deadlock
            </button>
            <button type="button" class="ou-cg910-btn ${s.overlayCopyUpDone ? 'ok' : ''}" id="g10-btn-copyup">
              📑 3. הפעל אנימציית <code>OverlayFS Copy-Up</code> מ-<code>lowerdir (RO)</code> ל-<code>upperdir (RW)</code>
            </button>
            <button type="button" class="ou-cg910-btn ${s.cgroupCpuQuota === 10 ? 'ok' : ''}" id="g10-btn-cgroup">
              🎛️ 4. כוון שסתום <code>cgroups CPU Quota</code> ל-<strong>10%</strong> (נוכחי: ${s.cgroupCpuQuota}%)
            </button>
          </div>
          ${allDone ? `
            <div class="ou-cg910-btn-row">
              <button type="button" class="ou-cg910-btn ou-cg910-btn-primary" id="g10-btn-finish" style="width:100%;">
                🏆 השלם את בניית הקונטיינר וסיים את Game 10!
              </button>
            </div>
          ` : ''}
        `;

        ctrl.querySelector('#g10-btn-pid').addEventListener('click', () => {
          if (!s.nsPidMapped) { s.nsPidMapped = true; s.xp += 60; }
          s.logMsg = `[PID Namespace +60 XP] Mapped Host extpid=104 -> Container Virtual PID=1! True system init verified via extpid == 1.`;
          this.spawnParticles(140, 120, '#3b82f6');
          emitTelemetry('boss:hit', { gameId: 'G10', stage: 2, xp: 60 });
          this.renderControls();
        });

        ctrl.querySelector('#g10-btn-mntlock').addEventListener('click', () => {
          if (!s.nsLockFixed) { s.nsLockFixed = true; s.xp += 60; }
          s.logMsg = `[Mount Namespace +60 XP] Fixed mount_nsleave(): ref-- reached 0 -> release(&mount_ns.lock) BEFORE calling umountlist()! Zero Deadlock!`;
          this.spawnParticles(140, 250, '#10b981');
          emitTelemetry('boss:hit', { gameId: 'G10', stage: 2, xp: 60 });
          this.renderControls();
        });

        ctrl.querySelector('#g10-btn-copyup').addEventListener('click', () => {
          if (!s.overlayCopyUpDone) { s.overlayCopyUpDone = true; s.xp += 60; }
          s.logMsg = `[OverlayFS Copy-Up +60 XP] Container wrote to /app/config.json: copied block from lowerdir (Read-Only) up to upperdir (Read-Write)!`;
          this.spawnParticles((this.logicalW || 700) * 0.72, 140, '#f59e0b');
          emitTelemetry('boss:hit', { gameId: 'G10', stage: 2, xp: 60 });
          this.renderControls();
        });

        ctrl.querySelector('#g10-btn-cgroup').addEventListener('click', () => {
          if (s.cgroupCpuQuota !== 10) {
            s.cgroupCpuQuota = 10;
            s.xp += 60;
          }
          s.logMsg = `[cgroups Throttling +60 XP] Set cpu.cfs_quota_us = 10000 / 100000 (10% CPU limit). Container isolated safely!`;
          this.spawnParticles((this.logicalW || 700) * 0.72, 260, '#6366f1');
          emitTelemetry('boss:hit', { gameId: 'G10', stage: 2, xp: 60 });
          this.renderControls();
        });

        const finBtn = ctrl.querySelector('#g10-btn-finish');
        if (finBtn) {
          finBtn.addEventListener('click', () => {
            s.stage = 3;
            if (typeof this.onComplete === 'function') {
              this.onComplete({ gameId: 'G10', xp: s.xp, stars: 3 });
            }
            this.renderControls();
          });
        }
      } else {
        badge.textContent = 'Game 10 • הושלם בהצלחה! 🏆';
        ctrl.innerHTML = `
          <div style="text-align:center;padding:8px;">
            <div style="font-size:22px;font-weight:900;color:#059669;">🏆 ניצחון ב-Game 10! סך הכל: ${s.xp} XP (⭐⭐⭐)</div>
            <p style="font-size:12.5px;color:#334155;margin:6px 0 10px;">
              חיווטת את כל 6 קובצי הקרנל של <code>xv6</code> והרצת <code>ps</code>, בנית בועות PID/Mount Namespaces ללא Deadlock, והקמת מכולת Docker עם <code>OverlayFS Copy-Up</code> ו-<code>cgroups 10%</code>!
            </p>
            <button type="button" class="ou-cg910-btn ou-cg910-btn-primary" id="g10-btn-restart">🔄 שחק שוב מההתחלה</button>
          </div>
        `;
        ctrl.querySelector('#g10-btn-restart').addEventListener('click', () => {
          s.stage = 1;
          s.wiredCount = 0;
          s.psExecuted = false;
          s.nsPidMapped = false;
          s.nsLockFixed = false;
          s.overlayCopyUpDone = false;
          s.cgroupCpuQuota = 100;
          this.renderControls();
        });
      }
    }

    startLoop() {
      const step = (now) => {
        const dt = now - this.lastFrameTime;
        if (dt > 0) this.fps = Math.min(60, Math.round(1000 / dt));
        this.lastFrameTime = now;
        this.tick++;
        if (this.tick % 20 === 0) {
          const fpsEl = this.container.querySelector('#g10-fps');
          if (fpsEl) fpsEl.textContent = `${this.fps} FPS`;
        }
        this.draw();
        this.rafId = requestAnimationFrame(step);
      };
      this.rafId = requestAnimationFrame(step);
    }

    draw() {
      const ctx = this.ctx;
      const w = this.logicalW || 720;
      const h = this.logicalH || 360;
      const s = this.state;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Subtle PCB grid
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      if (s.stage === 1) {
        this.drawStage1CircuitBoard(ctx, w, h);
      } else {
        this.drawStage2DockerShipyard(ctx, w, h);
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 0.03;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = pt.life;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }
    }

    drawStage1CircuitBoard(ctx, w, h) {
      const s = this.state;
      const cols = 3;
      const cardW = (w - 60) / cols;
      const cardH = 115;

      s.xv6Files.forEach((f, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = 20 + c * (cardW + 10);
        const y = 30 + r * (cardH + 45);
        const wired = idx < s.wiredCount;

        // Draw trace wire to next chip
        if (idx < 5) {
          const nextR = Math.floor((idx + 1) / cols);
          const nextC = (idx + 1) % cols;
          const nx = 20 + nextC * (cardW + 10) + cardW / 2;
          const ny = 30 + nextR * (cardH + 45) + cardH / 2;
          ctx.strokeStyle = wired ? '#10b981' : '#e2e8f0';
          ctx.lineWidth = wired ? 3.5 : 2;
          ctx.beginPath();
          ctx.moveTo(x + cardW / 2, y + cardH / 2);
          ctx.lineTo(nx, ny);
          ctx.stroke();

          if (wired) {
            const t = ((this.tick * 0.03) % 1);
            const ex = (x + cardW / 2) + (nx - (x + cardW / 2)) * t;
            const ey = (y + cardH / 2) + (ny - (y + cardH / 2)) * t;
            ctx.fillStyle = '#059669';
            ctx.beginPath();
            ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.fillStyle = wired ? '#ecfdf5' : '#f8fafc';
        ctx.strokeStyle = wired ? '#10b981' : '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = wired ? '#065f46' : '#334155';
        ctx.font = 'bold 13px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${idx + 1}. ${f.id}`, x + cardW / 2, y + 26);

        ctx.fillStyle = '#4f46e5';
        ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText(f.ring, x + cardW / 2, y + 48);

        ctx.fillStyle = '#0f172a';
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.fillText(f.snippet, x + cardW / 2, y + 76);
      });
    }

    drawStage2DockerShipyard(ctx, w, h) {
      const s = this.state;
      const half = w / 2;

      // Left Zone: PID & Mount Namespaces Bubble
      ctx.fillStyle = '#eff6ff';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(16, 24, half - 26, h - 48, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1e3a8a';
      ctx.font = 'bold 14px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PID & Mount Namespaces Bubble', 16 + (half - 26) / 2, 52);

      // Animated Bubble Circle
      const pulseR = 46 + Math.sin(this.tick * 0.08) * 3;
      ctx.fillStyle = s.nsPidMapped ? '#dcfce7' : '#ffffff';
      ctx.strokeStyle = s.nsPidMapped ? '#10b981' : '#60a5fa';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(16 + (half - 26) / 2, 125, pulseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11.5px JetBrains Mono, monospace';
      ctx.fillText('Host extpid = 104', 16 + (half - 26) / 2, 118);
      ctx.fillStyle = s.nsPidMapped ? '#059669' : '#e11d48';
      ctx.fillText(s.nsPidMapped ? 'Container PID = 1 ✓' : 'Container PID = ???', 16 + (half - 26) / 2, 138);

      // Mount NS Lock status box
      ctx.fillStyle = s.nsLockFixed ? '#ecfdf5' : '#fff1f2';
      ctx.strokeStyle = s.nsLockFixed ? '#10b981' : '#f43f5e';
      ctx.beginPath();
      ctx.roundRect(32, 210, half - 58, 96, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.fillText('mnt_ns.c: mount_nsleave()', 16 + (half - 26) / 2, 238);
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillStyle = s.nsLockFixed ? '#065f46' : '#9f1239';
      ctx.fillText(
        s.nsLockFixed ? 'release(lock) -> umountlist() [SAFE]' : 'Holding lock in umountlist() [DEADLOCK!]',
        16 + (half - 26) / 2,
        268
      );

      // Right Zone: Docker OverlayFS + cgroups Valve
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(half + 10, 24, half - 26, h - 48, 16);
      ctx.fill();
      ctx.stroke();

      const rx = half + 10 + (half - 26) / 2;
      ctx.fillStyle = '#312e81';
      ctx.font = 'bold 14px Heebo, sans-serif';
      ctx.fillText('Docker OverlayFS & cgroups Shipyard', rx, 52);

      // upperdir (RW)
      ctx.fillStyle = s.overlayCopyUpDone ? '#fef3c7' : '#ffffff';
      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(half + 28, 72, half - 62, 54, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400e';
      ctx.font = 'bold 11.5px JetBrains Mono, monospace';
      ctx.fillText(
        s.overlayCopyUpDone ? 'upperdir (RW): /app/config.json [Copied-Up!]' : 'upperdir (Read-Write): [Empty]',
        rx,
        104
      );

      // lowerdir (RO)
      ctx.fillStyle = '#e0e7ff';
      ctx.strokeStyle = '#6366f1';
      ctx.beginPath();
      ctx.roundRect(half + 28, 142, half - 62, 54, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e1b4b';
      ctx.fillText('lowerdir (Read-Only Image): /app/config.json', rx, 174);

      // cgroups CPU Quota Valve
      ctx.fillStyle = s.cgroupCpuQuota === 10 ? '#ecfdf5' : '#fff1f2';
      ctx.strokeStyle = s.cgroupCpuQuota === 10 ? '#10b981' : '#f43f5e';
      ctx.beginPath();
      ctx.roundRect(half + 28, 214, half - 62, 92, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.fillText(`cgroups CPU Quota Valve: ${s.cgroupCpuQuota}%`, rx, 246);
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillStyle = s.cgroupCpuQuota === 10 ? '#065f46' : '#be123c';
      ctx.fillText(
        s.cgroupCpuQuota === 10 ? 'Throttled to 10% CPU (10ms / 100ms) ✓' : 'Unthrottled 100% CPU Risk!',
        rx,
        276
      );
    }
  }

  const CanvasGames910 = {
    version: '2.0.0',
    supportedGames: ['G09', 'G10', 'GAME09', 'GAME10', 'CH09', 'CH10'],
    activeInstance: null,
    mount(containerEl, gameId, onComplete) {
      if (!containerEl) throw new Error('CanvasGames910.mount: containerEl is required');
      injectStyles();
      if (this.activeInstance && typeof this.activeInstance.destroy === 'function') {
        this.activeInstance.destroy();
      }
      const norm = String(gameId || 'G09').toUpperCase();
      if (norm.includes('10')) {
        this.activeInstance = new Game10Xv6DockerEngine(containerEl, onComplete);
      } else {
        this.activeInstance = new Game09ProtectionEngine(containerEl, onComplete);
      }
      return this.activeInstance;
    },
    mountGame09(containerEl, onComplete) {
      return this.mount(containerEl, 'G09', onComplete);
    },
    mountGame10(containerEl, onComplete) {
      return this.mount(containerEl, 'G10', onComplete);
    }
  };

  global.OpenU = global.OpenU || {};
  global.OpenU.CanvasGames910 = CanvasGames910;
})(typeof window !== 'undefined' ? window : globalThis);
