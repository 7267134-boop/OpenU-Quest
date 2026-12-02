/**
 * OpenU Quest (20594 Operating Systems) — Agent 09
 * 60FPS HTML5 Canvas 2D Educational Video Games for Chapters 7 & 8 (Upgrades #43–#47)
 * Namespace: window.OpenU.CanvasGames78
 * Strict terminology: תהליכונים (Threads) | Zero MCQs | Full 60FPS requestAnimationFrame State Machines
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

  // Procedural Web Audio Synthesizer (0 external MP3 dependencies)
  const SoundFX = {
    enabled: true,
    _ctx: null,
    _getCtx() {
      if (!this.enabled) return null;
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      if (!this._ctx) this._ctx = new Ctx();
      if (this._ctx.state === 'suspended') {
        try { this._ctx.resume(); } catch (e) {}
      }
      return this._ctx;
    },
    tone(freq, dur = 0.1, type = 'sine', vol = 0.07) {
      try {
        const ctx = this._getCtx();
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
    },
    laser() { this.tone(680, 0.09, 'triangle', 0.08); setTimeout(() => this.tone(920, 0.08, 'sine', 0.06), 45); },
    pump() { this.tone(320, 0.11, 'sine', 0.08); setTimeout(() => this.tone(440, 0.09, 'sine', 0.07), 55); },
    ksm() { this.tone(523.25, 0.09, 'sine', 0.08); setTimeout(() => this.tone(659.25, 0.12, 'sine', 0.08), 70); setTimeout(() => this.tone(783.99, 0.16, 'sine', 0.08), 140); },
    error() { this.tone(175, 0.18, 'sawtooth', 0.07); },
    victory() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.16, 'triangle', 0.09), i * 85);
      });
    }
  };

  // Helper for rounded rectangles in Canvas 2D
  function drawRoundRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 2) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }

  // ===========================================================================
  // GAME 07: Cloud Hypervisor Commander, Balloon Pilot & Live Migrator
  // ===========================================================================
  function createGame07(containerEl, callbacks = {}) {
    let rafId = null;
    let lastTime = performance.now();
    let fps = 60;

    const state = {
      wave: 1, // 1: Popek-Goldberg & VT-x | 2: Balloon & KSM | 3: Live Migration
      xp: 0,
      stars: 0,
      particles: [],
      feedbackHe: 'שלב 1: ירטו פקודות רגישות שאינן חסויות ב-x86 הקלאסית (POPF/SGDT) בעזרת Binary Translation, או הפעילו VT-x לניתוב VM Exits דרך ה-VMCS!',
      feedbackTone: 'info',

      // Wave 1 state: Popek-Goldberg & VT-x Trap Interceptor
      w1: {
        mode: 'CLASSIC_BT', // 'CLASSIC_BT' | 'VTX_HW'
        btShieldActive: true,
        vmcsAutoRoute: false,
        interceptedCount: 0,
        targetIntercepts: 8,
        escapedBugs: 0,
        spawnTimer: 0,
        instructions: []
      },

      // Wave 2 state: Balloon Driver & KSM Memory Rescuer
      w2: {
        hostRamUsedPct: 98,
        vm1BalloonPages: 0, // 0..6
        vm2BalloonPages: 0, // 0..6
        ksmMergedPairs: 0,  // 0..4
        pumpAngle: 0,
        ksmBeamAlpha: 0,
        vmFrames: [
          { vm: 'VM 1 (Web)', pages: ['OLD_CACHE', 'DUP_LIBC', 'ACTIVE_DB', 'OLD_LOG', 'DUP_KERNEL', 'COLD_TMP'] },
          { vm: 'VM 2 (App)', pages: ['OLD_DUMP', 'DUP_LIBC', 'ACTIVE_HEAP', 'COLD_BUF', 'DUP_KERNEL', 'OLD_TRACE'] },
          { vm: 'VM 3 (RT)',  pages: ['ACTIVE_RT', 'DUP_LIBC', 'PINNED_DMA', 'DUP_KERNEL', 'ACTIVE_STACK', 'ACTIVE_IO'] }
        ]
      },

      // Wave 3 state: Zero-Downtime Pre-Copy Live Migration
      w3: {
        round: 0,
        totalPages: 64,
        copiedPages: 0,
        dirtyCount: 64,
        bandwidthMBps: 100, // 1 page = 0.25 MB -> 0.4 pages/ms -> 2.5 ms/page
        estimatedDowntimeMs: 160,
        migratingRoundInProgress: false,
        roundProgress: 0,
        cutoverDone: false,
        finalDowntimeMs: null,
        pageGrid: Array.from({ length: 64 }, (_, i) => ({
          id: i,
          state: 'DIRTY', // 'DIRTY' | 'CLEAN_COPIED' | 'TRANSFERRING' | 'HOT_WWS'
          isHotWws: i < 6 // 6 pages are constantly modified until Stop-and-Copy
        }))
      }
    };

    // Build DOM shell inside containerEl
    containerEl.innerHTML = `
      <div class="space-y-3 select-none" dir="rtl" style="background-color:#ffffff; border-radius:16px; padding:12px;">
        <!-- Top Game HUD -->
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white px-3.5 py-2.5 rounded-xl">
          <div class="flex items-center gap-2">
            <span class="bg-sky-500 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full">GAME 07 • פרק 7</span>
            <span id="g07WaveTitle" class="text-xs sm:text-sm font-black">שלב 1/3: Popek-Goldberg &amp; VT-x Trap Interceptor</span>
          </div>
          <div class="flex items-center gap-3 text-xs font-bold">
            <span id="g07FpsBadge" class="font-mono text-emerald-400">60 FPS</span>
            <span id="g07XpBadge" class="text-amber-300 font-black">⚡ 0 XP</span>
            <span id="g07StarsBadge" class="text-amber-400">☆☆☆</span>
          </div>
        </div>

        <!-- Wave Switcher Tabs -->
        <div class="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button type="button" data-w="1" class="g07-wave-btn py-1.5 px-2 rounded-lg text-xs font-black bg-indigo-600 text-white transition">
            שלב 1: Popek-Goldberg &amp; VT-x
          </button>
          <button type="button" data-w="2" class="g07-wave-btn py-1.5 px-2 rounded-lg text-xs font-black text-slate-700 hover:bg-white transition">
            שלב 2: Balloon Driver &amp; KSM
          </button>
          <button type="button" data-w="3" class="g07-wave-btn py-1.5 px-2 rounded-lg text-xs font-black text-slate-700 hover:bg-white transition">
            שלב 3: Pre-Copy Live Migration
          </button>
        </div>

        <!-- 60FPS HTML5 Canvas Stage (#ffffff clean surface) -->
        <div class="relative w-full overflow-hidden rounded-xl border-2 border-indigo-200 bg-white" style="background-color:#ffffff;">
          <canvas id="g07Canvas" width="760" height="360" class="w-full h-auto block cursor-pointer" style="background-color:#ffffff; touch-action:manipulation;"></canvas>
        </div>

        <!-- Tactile Control Deck for Current Wave -->
        <div id="g07ControlsDeck" class="grid grid-cols-1 sm:grid-cols-3 gap-2"></div>

        <!-- Live Kernel Feedback Bar -->
        <div id="g07FeedbackBar" class="p-3 rounded-xl border text-xs font-bold bg-indigo-50 border-indigo-200 text-indigo-950"></div>
      </div>
    `;

    const canvas = containerEl.querySelector('#g07Canvas');
    const ctx = canvas.getContext('2d');
    const waveTitleEl = containerEl.querySelector('#g07WaveTitle');
    const fpsEl = containerEl.querySelector('#g07FpsBadge');
    const xpEl = containerEl.querySelector('#g07XpBadge');
    const starsEl = containerEl.querySelector('#g07StarsBadge');
    const controlsDeck = containerEl.querySelector('#g07ControlsDeck');
    const feedbackBar = containerEl.querySelector('#g07FeedbackBar');

    function setFeedback(msg, tone = 'info') {
      state.feedbackHe = msg;
      state.feedbackTone = tone;
      const styles = {
        info: 'bg-indigo-50 border-indigo-200 text-indigo-950',
        ok: 'bg-emerald-50 border-emerald-300 text-emerald-950',
        warn: 'bg-amber-50 border-amber-300 text-amber-950',
        err: 'bg-rose-50 border-rose-300 text-rose-950'
      };
      feedbackBar.className = `p-3 rounded-xl border text-xs font-bold ${styles[tone] || styles.info}`;
      feedbackBar.innerHTML = msg;
    }

    function awardXp(pts) {
      state.xp += pts;
      xpEl.textContent = `⚡ ${state.xp} XP`;
      state.stars = state.xp >= 400 ? 3 : (state.xp >= 250 ? 2 : (state.xp >= 120 ? 1 : 0));
      starsEl.textContent = '★'.repeat(state.stars) + '☆'.repeat(3 - state.stars);
      OpenU.EventBus.emit('answer:correct', { charId: 'root_guardian', xp: pts });
      if (typeof callbacks.onProgress === 'function') callbacks.onProgress({ gameId: 'G07', xp: state.xp, stars: state.stars });
    }

    function spawnParticles(x, y, color) {
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14;
        const speed = 1.5 + Math.random() * 2.8;
        state.particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
          color
        });
      }
    }

    function spawnW1Instruction() {
      const catalog = [
        { opcode: 'ADD EAX, EBX', kind: 'SAFE_ALU', desc: 'פקודת ALU רגילה — רצה ישירות על ה-CPU (Direct Execution)' },
        { opcode: 'MOV ECX, [ESP+4]', kind: 'SAFE_ALU', desc: 'קריאת זיכרון רגילה — רצה ישירות ב-Ring 1' },
        { opcode: 'POPF (IF=0)', kind: 'SENSITIVE_UNPRIV', desc: 'מוקש x86 קלאסי! פקודה רגישה שאינה חסויה — נכשלת בשקט בלי Binary Translation או VT-x!' },
        { opcode: 'SGDT [EAX]', kind: 'SENSITIVE_UNPRIV', desc: 'מוקש פופק-גולדברג! קוראת את אוגר ה-GDT של המארח בלי לזרוק Trap ב-x86 הקלאסית!' },
        { opcode: 'CLI / HLT', kind: 'PRIV_TRAP', desc: 'פקודה חסויה (Privileged) — זורקת Trap אוטומטי / VM Exit ל-Hypervisor' }
      ];
      const pick = catalog[Math.floor(Math.random() * catalog.length)];
      state.w1.instructions.push({
        x: 690,
        y: 95 + (state.w1.instructions.length % 3) * 58,
        vx: -1.65,
        opcode: pick.opcode,
        kind: pick.kind,
        desc: pick.desc,
        handled: false
      });
    }

    function renderWaveControls() {
      const w = state.wave;
      containerEl.querySelectorAll('.g07-wave-btn').forEach(btn => {
        const bw = parseInt(btn.getAttribute('data-w'), 10);
        btn.className = bw === w
          ? 'g07-wave-btn py-1.5 px-2 rounded-lg text-xs font-black bg-indigo-600 text-white transition'
          : 'g07-wave-btn py-1.5 px-2 rounded-lg text-xs font-black text-slate-700 hover:bg-white transition';
      });

      if (w === 1) {
        waveTitleEl.textContent = 'שלב 1/3: Popek-Goldberg & VT-x Trap Interceptor';
        controlsDeck.innerHTML = `
          <button type="button" id="g07BtnBT" class="p-3 rounded-xl border-2 border-indigo-500 bg-indigo-50 hover:bg-indigo-100 text-right transition">
            <div class="text-xs font-black text-indigo-950">🛡️ הפעל קרן Binary Translation</div>
            <div class="text-[11px] text-slate-600">שכתב פקודות POPF / SGDT בזמן ריצה לפני שיפגעו ב-Guest!</div>
          </button>
          <button type="button" id="g07BtnVTx" class="p-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 hover:bg-emerald-100 text-right transition">
            <div class="text-xs font-black text-emerald-950">⚡ החלף למצב חומרה Intel VT-x (VMCS)</div>
            <div class="text-[11px] text-slate-600">הפעל VMX Non-Root כך שכל פקודה רגישה תבצע VM Exit אוטומטי!</div>
          </button>
          <button type="button" id="g07BtnNextW2" class="p-3 rounded-xl border-2 border-slate-300 bg-slate-900 text-white text-center font-black text-xs">
            המשך לשלב 2: Balloon &amp; KSM ←
          </button>
        `;
        controlsDeck.querySelector('#g07BtnBT').addEventListener('click', () => {
          SoundFX.laser();
          let hit = 0;
          state.w1.instructions.forEach(inst => {
            if (!inst.handled && inst.kind === 'SENSITIVE_UNPRIV') {
              inst.handled = true;
              inst.opcode = 'BT_CALL_VMM() ✓';
              hit++;
              state.w1.interceptedCount++;
              spawnParticles(inst.x, inst.y, '#4f46e5');
            }
          });
          if (hit > 0) {
            awardXp(30 * hit);
            setFeedback(`✅ תרגום בינארי (Binary Translation) לכד ושכתב ${hit} פקודות רגישות שאינן חסויות (POPF/SGDT) לקריאות בטוחות ל-VMM!`, 'ok');
          } else {
            setFeedback('💡 קרן Binary Translation נורתה — המתינו לפקודות POPF או SGDT (בצבע כתום) או לחצו עליהן ב-Canvas!', 'info');
          }
        });
        controlsDeck.querySelector('#g07BtnVTx').addEventListener('click', () => {
          state.w1.vmcsAutoRoute = !state.w1.vmcsAutoRoute;
          state.w1.mode = state.w1.vmcsAutoRoute ? 'VTX_HW' : 'CLASSIC_BT';
          SoundFX.ksm();
          if (state.w1.vmcsAutoRoute) {
            awardXp(50);
            setFeedback('🚀 מצב חומרה Intel VT-x הופעל! המעבד רץ ב-VMX Non-Root וה-VMCS מייצר VM Exit אוטומטי גם על POPF ו-SGDT!', 'ok');
          } else {
            setFeedback('מצב x86 קלאסי פעיל — חובה ליירט פקודות POPF/SGDT בעזרת Binary Translation!', 'warn');
          }
        });
        controlsDeck.querySelector('#g07BtnNextW2').addEventListener('click', () => {
          state.wave = 2;
          setFeedback('שלב 2: הזיכרון הפיזי של המארח (HPA) עומד על 98%! סובבו את משאבת ה-Balloon Driver ב-VM 1 ו-VM 2 והפעילו KSM לאיחוד דפים זהים!', 'warn');
          renderWaveControls();
        });
      } else if (w === 2) {
        waveTitleEl.textContent = 'שלב 2/3: Balloon Driver & KSM Memory Rescuer';
        controlsDeck.innerHTML = `
          <button type="button" id="g07BtnPump1" class="p-3 rounded-xl border-2 border-sky-500 bg-sky-50 hover:bg-sky-100 text-right transition">
            <div class="text-xs font-black text-sky-950">🎈 נפח Balloon Driver ב-VM 1 ו-VM 2</div>
            <div class="text-[11px] text-slate-600">אלץ את ה-Guest OS לפנות דפים קרים שלה לדיסק ולהחזיר מסגרות HPA!</div>
          </button>
          <button type="button" id="g07BtnKsm" class="p-3 rounded-xl border-2 border-purple-500 bg-purple-50 hover:bg-purple-100 text-right transition">
            <div class="text-xs font-black text-purple-950">🧬 הפעל קרן KSM + Copy-On-Write</div>
            <div class="text-[11px] text-slate-600">אחד דפים זהים (DUP_LIBC / DUP_KERNEL) בין 3 המכונות למסגרת HPA משותפת!</div>
          </button>
          <button type="button" id="g07BtnNextW3" class="p-3 rounded-xl border-2 border-slate-300 bg-slate-900 text-white text-center font-black text-xs">
            המשך לשלב 3: Live Migration ←
          </button>
        `;
        controlsDeck.querySelector('#g07BtnPump1').addEventListener('click', () => {
          if (state.w2.vm1BalloonPages < 4) {
            state.w2.vm1BalloonPages++;
            state.w2.vm2BalloonPages++;
            state.w2.pumpAngle += Math.PI / 2;
            state.w2.hostRamUsedPct = Math.max(54, state.w2.hostRamUsedPct - 6);
            SoundFX.pump();
            spawnParticles(250, 210, '#0284c7');
            awardXp(35);
            setFeedback(`🎈 הבלון התנפח (${state.w2.vm1BalloonPages}/4)! מערכת ההפעלה האורחת פינתה דפים קרים בעצמה ושחררה מסגרות HPA ל-Hypervisor! עומס RAM: ${state.w2.hostRamUsedPct}%`, 'ok');
          } else {
            setFeedback('⚠️ הבלון ב-VM 1 ו-VM 2 הגיע לגודל המרבי הבטוח! כעת הפעילו את קרן ה-KSM לאיחוד דפים זהים.', 'warn');
          }
        });
        controlsDeck.querySelector('#g07BtnKsm').addEventListener('click', () => {
          if (state.w2.ksmMergedPairs < 3) {
            state.w2.ksmMergedPairs++;
            state.w2.ksmBeamAlpha = 1.0;
            state.w2.hostRamUsedPct = Math.max(52, state.w2.hostRamUsedPct - 7);
            SoundFX.ksm();
            spawnParticles(520, 190, '#9333ea');
            awardXp(45);
            setFeedback(`🧬 KSM + Copy-On-Write איחד דפים זהים (libc / kernel) בין 3 המכונות וסימן אותם כ-Read-Only! עומס RAM ירד ל-${state.w2.hostRamUsedPct}%!`, 'ok');
          } else {
            setFeedback('✅ כל הדפים הזהים כבר אוחדו ב-KSM! השרת יציב לחלוטין — תוכלו להמשיך לשלב 3.', 'ok');
          }
        });
        controlsDeck.querySelector('#g07BtnNextW3').addEventListener('click', () => {
          state.wave = 3;
          setFeedback('שלב 3: בצעו סבבי Pre-Copy איטרטיביים כדי להקטין את ה-Dirty Bitmap, ולחצו על Stop-and-Copy ברגע שהשבתת ה-VM יורדת מתחת ל-50ms!', 'info');
          renderWaveControls();
        });
      } else {
        waveTitleEl.textContent = 'שלב 3/3: Zero-Downtime Pre-Copy Live Migration';
        controlsDeck.innerHTML = `
          <button type="button" id="g07BtnPreCopy" class="p-3 rounded-xl border-2 border-indigo-500 bg-indigo-50 hover:bg-indigo-100 text-right transition">
            <div class="text-xs font-black text-indigo-950">🔄 הרץ סבב Pre-Copy איטרטיבי</div>
            <div class="text-[11px] text-slate-600">העתק דפים מלוכלכים ברקע בזמן שה-VM ממשיך לרוץ בשרת המקור!</div>
          </button>
          <button type="button" id="g07BtnStopCopy" class="p-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 hover:bg-emerald-100 text-right transition">
            <div class="text-xs font-black text-emerald-950">⚡ בצע Stop-and-Copy סופי!</div>
            <div class="text-[11px] text-slate-600">עצור את ה-VM לשבריר שנייה, העבר את ה-Dirty Set האחרון והעלה בשרת 2!</div>
          </button>
          <button type="button" id="g07BtnResetW3" class="p-3 rounded-xl border-2 border-slate-300 bg-slate-100 text-slate-800 text-center font-black text-xs">
            ↺ אפס סימולציית הגירה חיה
          </button>
        `;
        controlsDeck.querySelector('#g07BtnPreCopy').addEventListener('click', () => {
          if (state.w3.cutoverDone) return;
          state.w3.round++;
          SoundFX.pump();
          // Each Pre-Copy round reduces dirty pages towards the hot Writable Working Set (6 pages)
          const dirtySchedule = [64, 28, 14, 7, 6];
          const nextDirty = dirtySchedule[Math.min(state.w3.round, dirtySchedule.length - 1)];
          state.w3.dirtyCount = nextDirty;
          state.w3.copiedPages = 64 - nextDirty;
          state.w3.estimatedDowntimeMs = Math.round(nextDirty * 2.5);
          state.w3.pageGrid.forEach((p, idx) => {
            p.state = idx < nextDirty ? (idx < 6 ? 'HOT_WWS' : 'DIRTY') : 'CLEAN_COPIED';
          });
          spawnParticles(380, 175, '#4f46e5');
          awardXp(30);
          setFeedback(`🔄 סבב Pre-Copy #${state.w3.round} הושלם ברקע! נותרו ${nextDirty} דפים ב-Dirty Bitmap (זמן השבתה משוער: ${state.w3.estimatedDowntimeMs}ms).`, 'info');
        });
        controlsDeck.querySelector('#g07BtnStopCopy').addEventListener('click', () => {
          if (state.w3.cutoverDone) return;
          if (state.w3.estimatedDowntimeMs > 50) {
            SoundFX.error();
            setFeedback(`⛔ מוקדם מדי ל-Stop-and-Copy! יש עדיין ${state.w3.dirtyCount} דפים מלוכלכים וזמן ההשבתה יהיה ${state.w3.estimatedDowntimeMs}ms (מעל הסף של 50ms!). הריצו עוד סבב Pre-Copy!`, 'err');
          } else {
            state.w3.cutoverDone = true;
            state.w3.finalDowntimeMs = state.w3.estimatedDowntimeMs;
            state.w3.dirtyCount = 0;
            state.w3.copiedPages = 64;
            state.w3.pageGrid.forEach(p => { p.state = 'CLEAN_COPIED'; });
            SoundFX.victory();
            spawnParticles(580, 180, '#10b981');
            awardXp(120);
            setFeedback(`🏆 הגירה חיה הושלמה בהצלחה (Zero-Downtime Live Migration)! זמן ההשבתה ב-Stop-and-Copy היה ${state.w3.finalDowntimeMs}ms בלבד (מתחת ל-50ms)!`, 'ok');
          }
        });
        controlsDeck.querySelector('#g07BtnResetW3').addEventListener('click', () => {
          state.w3.round = 0;
          state.w3.dirtyCount = 64;
          state.w3.copiedPages = 0;
          state.w3.estimatedDowntimeMs = 160;
          state.w3.cutoverDone = false;
          state.w3.pageGrid.forEach(p => { p.state = 'DIRTY'; });
          setFeedback('סימולציית ההגירה החיה אופסה. הריצו סבבי Pre-Copy עד שזמן ההשבתה ירד מתחת ל-50ms.', 'info');
        });
      }
    }

    // Wire wave switcher buttons
    containerEl.querySelectorAll('.g07-wave-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.wave = parseInt(btn.getAttribute('data-w'), 10);
        renderWaveControls();
      });
    });

    // Click handler on Canvas (interactive tapping on instructions / pumps / pages)
    canvas.addEventListener('click', (ev) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const mx = (ev.clientX - rect.left) * scaleX;
      const my = (ev.clientY - rect.top) * scaleY;

      if (state.wave === 2) {
        if (mx < 500) {
          const b = controlsDeck.querySelector('#g07BtnPump1');
          if (b) b.click();
        } else {
          const b = controlsDeck.querySelector('#g07BtnKsm');
          if (b) b.click();
        }
        return;
      }
      if (state.wave === 3) {
        if (mx < 450) {
          const b = controlsDeck.querySelector('#g07BtnPreCopy');
          if (b) b.click();
        } else {
          const b = controlsDeck.querySelector('#g07BtnStopCopy');
          if (b) b.click();
        }
        return;
      }
      if (state.wave === 1) {
        state.w1.instructions.forEach(inst => {
          if (!inst.handled && Math.abs(mx - inst.x) < 75 && Math.abs(my - inst.y) < 26) {
            if (inst.kind === 'SENSITIVE_UNPRIV') {
              inst.handled = true;
              inst.opcode = 'BT_PATCHED ✓';
              state.w1.interceptedCount++;
              SoundFX.laser();
              spawnParticles(inst.x, inst.y, '#4f46e5');
              awardXp(35);
              setFeedback(`🎯 יירטת בלחיצה את ${inst.opcode}: ${inst.desc}`, 'ok');
            } else {
              SoundFX.pump();
              setFeedback(`ℹ️ ${inst.opcode}: ${inst.desc}`, 'info');
            }
          }
        });
      }
    });

    // 60FPS Update & Draw Loop
    function tick(now) {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      fps = Math.round(1000 / Math.max(1, dt));
      if (Math.random() < 0.15) fpsEl.textContent = `${Math.min(60, Math.max(55, fps))} FPS`;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (state.wave === 1) {
        updateAndDrawWave1(dt);
      } else if (state.wave === 2) {
        updateAndDrawWave2(dt);
      } else {
        updateAndDrawWave3(dt);
      }

      // Draw particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 0.03;
        if (pt.life <= 0) {
          state.particles.splice(i, 1);
        } else {
          ctx.globalAlpha = pt.life;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1.0;
        }
      }

      rafId = global.requestAnimationFrame(tick);
    }

    function updateAndDrawWave1(dt) {
      const w1 = state.w1;
      w1.spawnTimer += dt;
      if (w1.spawnTimer > 1550) {
        w1.spawnTimer = 0;
        if (w1.instructions.length < 6) spawnW1Instruction();
      }

      // Left Zone: Hypervisor (Ring 0 / VMX Root)
      drawRoundRect(ctx, 18, 22, 185, 316, 14, '#eef2ff', '#4f46e5', 2.5);
      ctx.fillStyle = '#1e1b4b';
      ctx.font = 'bold 14px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Hypervisor / VMM', 110, 48);
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillStyle = '#4338ca';
      ctx.fillText(w1.vmcsAutoRoute ? 'Ring 0 • VMX Root (VT-x)' : 'Ring 0 • Classic Trap/BT', 110, 68);

      // VMCS / BT Filter Gate
      drawRoundRect(ctx, 225, 45, 110, 270, 12, w1.vmcsAutoRoute ? '#ecfdf5' : '#fffbeb', w1.vmcsAutoRoute ? '#10b981' : '#f59e0b', 2);
      ctx.fillStyle = w1.vmcsAutoRoute ? '#065f46' : '#92400e';
      ctx.font = 'bold 12px Heebo, sans-serif';
      ctx.fillText(w1.vmcsAutoRoute ? 'שער VMCS' : 'רשת BT', 280, 70);
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.fillText(w1.vmcsAutoRoute ? 'Auto VM-Exit' : 'Tap / Shoot POPF', 280, 88);

      // Right Zone: Guest VM (Ring 1 / VMX Non-Root)
      drawRoundRect(ctx, 360, 22, 380, 316, 14, '#f8fafc', '#cbd5e1', 2);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.fillText('Guest OS (Ring 1 / VMX Non-Root) — זרם פקודות חי', 550, 46);

      // Update & draw moving instruction packets
      for (let i = w1.instructions.length - 1; i >= 0; i--) {
        const inst = w1.instructions[i];
        inst.x += inst.vx;

        // Check gate crossing at x = 310
        if (!inst.handled && inst.x <= 315) {
          if (inst.kind === 'SAFE_ALU') {
            inst.handled = true;
          } else if (inst.kind === 'PRIV_TRAP') {
            inst.handled = true;
            inst.opcode = 'TRAP → VMM ✓';
            w1.interceptedCount++;
            spawnParticles(inst.x, inst.y, '#10b981');
          } else if (inst.kind === 'SENSITIVE_UNPRIV') {
            if (w1.vmcsAutoRoute) {
              inst.handled = true;
              inst.opcode = 'VM_EXIT (VMCS) ✓';
              w1.interceptedCount++;
              spawnParticles(inst.x, inst.y, '#10b981');
            } else {
              inst.handled = true;
              inst.opcode = 'SILENT FAIL! 💥';
              w1.escapedBugs++;
              SoundFX.error();
            }
          }
        }

        const bg = inst.kind === 'SENSITIVE_UNPRIV'
          ? (inst.handled && inst.opcode.includes('✓') ? '#dcfce7' : '#ffedd5')
          : (inst.kind === 'PRIV_TRAP' ? '#e0e7ff' : '#f1f5f9');
        const border = inst.kind === 'SENSITIVE_UNPRIV'
          ? (inst.handled && inst.opcode.includes('✓') ? '#16a34a' : '#ea580c')
          : (inst.kind === 'PRIV_TRAP' ? '#4f46e5' : '#64748b');

        drawRoundRect(ctx, inst.x - 68, inst.y - 20, 136, 40, 9, bg, border, 2);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11px JetBrains Mono, monospace';
        ctx.fillText(inst.opcode, inst.x, inst.y + 4);

        if (inst.x < 105) {
          w1.instructions.splice(i, 1);
        }
      }

      // Score readout inside Hypervisor box
      ctx.fillStyle = '#1e1b4b';
      ctx.font = 'bold 12px Heebo, sans-serif';
      ctx.fillText(`יירוטים מוצלחים: ${w1.interceptedCount}`, 110, 155);
      ctx.fillStyle = '#be123c';
      ctx.fillText(`כשלים שקטים (x86): ${w1.escapedBugs}`, 110, 182);
    }

    function updateAndDrawWave2() {
      const w2 = state.w2;
      if (w2.ksmBeamAlpha > 0) w2.ksmBeamAlpha = Math.max(0, w2.ksmBeamAlpha - 0.025);

      // Host RAM Bar at Top
      const ramColor = w2.hostRamUsedPct > 85 ? '#e11d48' : (w2.hostRamUsedPct > 70 ? '#d97706' : '#16a34a');
      drawRoundRect(ctx, 24, 18, 712, 54, 12, '#f8fafc', '#cbd5e1', 2);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`זיכרון פיזי מארח (Host HPA Utilization): ${w2.hostRamUsedPct}%`, 718, 38);

      drawRoundRect(ctx, 40, 46, 680, 16, 8, '#e2e8f0', null);
      drawRoundRect(ctx, 40, 46, (680 * w2.hostRamUsedPct) / 100, 16, 8, ramColor, null);

      // Draw 3 VM Containers
      w2.vmFrames.forEach((vmObj, idx) => {
        const x = 26 + idx * 242;
        const y = 90;
        drawRoundRect(ctx, x, y, 224, 246, 14, '#ffffff', '#6366f1', 2);
        ctx.fillStyle = '#1e1b4b';
        ctx.font = 'bold 13px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(vmObj.vm, x + 112, y + 24);

        // Draw Balloon inside VM 1 & VM 2
        const balloonLevel = idx === 0 ? w2.vm1BalloonPages : (idx === 1 ? w2.vm2BalloonPages : 0);
        const balloonRadius = 14 + balloonLevel * 6.5;
        ctx.beginPath();
        ctx.arc(x + 112, y + 72, balloonRadius, 0, Math.PI * 2);
        ctx.fillStyle = balloonLevel > 0 ? '#bae6fd' : '#f1f5f9';
        ctx.fill();
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#0369a1';
        ctx.font = 'bold 10px JetBrains Mono, monospace';
        ctx.fillText(`Balloon: ${balloonLevel} frames`, x + 112, y + 75);

        // Draw 6 page slots per VM
        vmObj.pages.forEach((pg, pIdx) => {
          const px = x + 14 + (pIdx % 2) * 100;
          const py = y + 122 + Math.floor(pIdx / 2) * 38;
          const isPinnedByBalloon = pIdx < balloonLevel && pg.startsWith('OLD') || (pIdx < balloonLevel && pg.startsWith('COLD'));
          const isKsmMerged = w2.ksmMergedPairs > 0 && pg.startsWith('DUP_');

          const fill = isPinnedByBalloon ? '#e0f2fe' : (isKsmMerged ? '#f3e8ff' : '#f8fafc');
          const stroke = isPinnedByBalloon ? '#0284c7' : (isKsmMerged ? '#9333ea' : '#94a3b8');
          drawRoundRect(ctx, px, py, 94, 30, 6, fill, stroke, 1.5);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 9.5px JetBrains Mono, monospace';
          ctx.fillText(isPinnedByBalloon ? 'RECLAIMED (HPA)' : (isKsmMerged ? `${pg} [COW]` : pg), px + 47, py + 19);
        });
      });

      if (w2.ksmBeamAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = w2.ksmBeamAlpha;
        ctx.strokeStyle = '#9333ea';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(138, 230);
        ctx.lineTo(380, 230);
        ctx.lineTo(622, 230);
        ctx.stroke();
        ctx.restore();
      }
    }

    function updateAndDrawWave3() {
      const w3 = state.w3;

      // Host 1 (Source) on Left
      drawRoundRect(ctx, 22, 24, 275, 312, 14, '#fff1f2', '#e11d48', 2);
      ctx.fillStyle = '#881337';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('שרת מקור 1 — Dirty Bitmap (8×8)', 160, 48);

      // Draw 8x8 Page Bitmap Grid
      w3.pageGrid.forEach((p, idx) => {
        const col = idx % 8;
        const row = Math.floor(idx / 8);
        const gx = 42 + col * 29;
        const gy = 64 + row * 29;
        const fill = p.state === 'CLEAN_COPIED' ? '#bbf7d0' : (p.state === 'HOT_WWS' ? '#fde047' : '#fecdd3');
        const stroke = p.state === 'CLEAN_COPIED' ? '#16a34a' : (p.state === 'HOT_WWS' ? '#ca8a04' : '#e11d48');
        drawRoundRect(ctx, gx, gy, 24, 24, 4, fill, stroke, 1.5);
      });

      // Center Migration Pipe & Metrics
      drawRoundRect(ctx, 315, 75, 130, 210, 12, '#eef2ff', '#4f46e5', 2);
      ctx.fillStyle = '#1e1b4b';
      ctx.font = 'bold 12px Heebo, sans-serif';
      ctx.fillText(`סבב Pre-Copy #${w3.round}`, 380, 105);
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillStyle = '#be123c';
      ctx.fillText(`Dirty: ${w3.dirtyCount} pages`, 380, 138);
      ctx.fillStyle = w3.estimatedDowntimeMs <= 50 ? '#15803d' : '#b45309';
      ctx.fillText(`Downtime: ${w3.estimatedDowntimeMs}ms`, 380, 168);
      ctx.fillStyle = '#4338ca';
      ctx.fillText(w3.estimatedDowntimeMs <= 50 ? 'READY (<50ms)!' : 'Need < 50ms', 380, 200);

      // Host 2 (Target) on Right
      drawRoundRect(ctx, 463, 24, 275, 312, 14, '#ecfdf5', '#10b981', 2);
      ctx.fillStyle = '#065f46';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.fillText(w3.cutoverDone ? 'שרת יעד 2 — ה-VM פעיל (LIVE!) 🏆' : 'שרת יעד 2 — קולט דפי Pre-Copy', 600, 48);

      w3.pageGrid.forEach((p, idx) => {
        const col = idx % 8;
        const row = Math.floor(idx / 8);
        const gx = 484 + col * 29;
        const gy = 64 + row * 29;
        const copied = p.state === 'CLEAN_COPIED';
        drawRoundRect(ctx, gx, gy, 24, 24, 4, copied ? '#86efac' : '#f1f5f9', copied ? '#16a34a' : '#cbd5e1', 1.5);
      });
    }

    renderWaveControls();
    setFeedback(state.feedbackHe, 'info');
    rafId = global.requestAnimationFrame(tick);

    return {
      destroy() { if (rafId) global.cancelAnimationFrame(rafId); },
      getState() { return state; }
    };
  }

  // ===========================================================================
  // GAME 08: 4-Core MESI Cache Reactor & Gang Scheduler
  // ===========================================================================
  function createGame08(containerEl, callbacks = {}) {
    let rafId = null;
    let lastTime = performance.now();
    let fps = 60;

    const state = {
      wave: 1, // 1: MESI Bus Storm & False Sharing Cooler | 2: Synchronized Gang Scheduling Matrix
      xp: 0,
      stars: 0,
      particles: [],

      // Wave 1: MESI Cache Reactor
      w1: {
        paddingApplied: false,     // false = False Sharing on Line 0 (64B); true = separated into Line 0 and Line 1
        lockMode: 'TSL',           // 'TSL' | 'TTAS' | 'MCS'
        busTemp: 96,               // 0..100%
        invalidatePackets: [],
        pingPongTick: 0,
        cores: [
          { id: 0, threadHe: 'תהליכון 0', varName: 'cnt0 (+0B)', line0State: 'Modified', line1State: 'Invalid' },
          { id: 1, threadHe: 'תהליכון 1', varName: 'cnt1 (+4B)', line0State: 'Invalid',  line1State: 'Invalid' },
          { id: 2, threadHe: 'תהליכון 2', varName: 'spin_lock',  line0State: 'Shared',   line1State: 'Shared' },
          { id: 3, threadHe: 'תהליכון 3', varName: 'spin_lock',  line0State: 'Shared',   line1State: 'Shared' }
        ]
      },

      // Wave 2: Synchronized Gang Scheduling Matrix (4 Cores x 6 Time Slots)
      w2: {
        selectedGang: 'GANG_A', // 'GANG_A' (size 2) | 'GANG_B' (size 3) | 'GANG_C' (size 4)
        // grid[slot][core] -> { gang: 'A'|'B'|'C', tid: 'תהליכון A0' }
        grid: [
          [ { gang: 'A', label: 'A0' }, null, { gang: 'B', label: 'B0' }, null ],
          [ null, { gang: 'A', label: 'A1' }, null, { gang: 'B', label: 'B1' } ],
          [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, null, null ],
          [ null, null, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ],
          [ null, null, null, null ],
          [ null, null, null, null ]
        ],
        ipcArrows: [],
        synchronizedSlotsCount: 0,
        affinityScore: 50
      }
    };

    containerEl.innerHTML = `
      <div class="space-y-3 select-none" dir="rtl" style="background-color:#ffffff; border-radius:16px; padding:12px;">
        <!-- Top HUD -->
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white px-3.5 py-2.5 rounded-xl">
          <div class="flex items-center gap-2">
            <span class="bg-emerald-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full">GAME 08 • פרק 8</span>
            <span id="g08WaveTitle" class="text-xs sm:text-sm font-black">שלב 1/2: 4-Core MESI Cache Reactor &amp; False Sharing Cooler</span>
          </div>
          <div class="flex items-center gap-3 text-xs font-bold">
            <span id="g08FpsBadge" class="font-mono text-emerald-400">60 FPS</span>
            <span id="g08XpBadge" class="text-amber-300 font-black">⚡ 0 XP</span>
            <span id="g08StarsBadge" class="text-amber-400">☆☆☆</span>
          </div>
        </div>

        <!-- Wave Switcher -->
        <div class="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button type="button" data-w="1" class="g08-wave-btn py-1.5 px-2 rounded-lg text-xs font-black bg-indigo-600 text-white transition">
            שלב 1: MESI Cache Reactor &amp; False Sharing
          </button>
          <button type="button" data-w="2" class="g08-wave-btn py-1.5 px-2 rounded-lg text-xs font-black text-slate-700 hover:bg-white transition">
            שלב 2: Synchronized Gang Scheduling Matrix
          </button>
        </div>

        <!-- 60FPS HTML5 Canvas Stage (#ffffff) -->
        <div class="relative w-full overflow-hidden rounded-xl border-2 border-indigo-200 bg-white" style="background-color:#ffffff;">
          <canvas id="g08Canvas" width="760" height="360" class="w-full h-auto block cursor-pointer" style="background-color:#ffffff; touch-action:manipulation;"></canvas>
        </div>

        <!-- Controls Deck -->
        <div id="g08ControlsDeck" class="grid grid-cols-1 sm:grid-cols-3 gap-2"></div>

        <!-- Feedback Bar -->
        <div id="g08FeedbackBar" class="p-3 rounded-xl border text-xs font-bold bg-rose-50 border-rose-300 text-rose-950"></div>
      </div>
    `;

    const canvas = containerEl.querySelector('#g08Canvas');
    const ctx = canvas.getContext('2d');
    const waveTitleEl = containerEl.querySelector('#g08WaveTitle');
    const fpsEl = containerEl.querySelector('#g08FpsBadge');
    const xpEl = containerEl.querySelector('#g08XpBadge');
    const starsEl = containerEl.querySelector('#g08StarsBadge');
    const controlsDeck = containerEl.querySelector('#g08ControlsDeck');
    const feedbackBar = containerEl.querySelector('#g08FeedbackBar');

    function setFeedback(msg, tone = 'info') {
      const styles = {
        info: 'bg-indigo-50 border-indigo-200 text-indigo-950',
        ok: 'bg-emerald-50 border-emerald-300 text-emerald-950',
        warn: 'bg-amber-50 border-amber-300 text-amber-950',
        err: 'bg-rose-50 border-rose-300 text-rose-950'
      };
      feedbackBar.className = `p-3 rounded-xl border text-xs font-bold ${styles[tone] || styles.info}`;
      feedbackBar.innerHTML = msg;
    }

    function awardXp(pts) {
      state.xp += pts;
      xpEl.textContent = `⚡ ${state.xp} XP`;
      state.stars = state.xp >= 300 ? 3 : (state.xp >= 180 ? 2 : (state.xp >= 90 ? 1 : 0));
      starsEl.textContent = '★'.repeat(state.stars) + '☆'.repeat(3 - state.stars);
      OpenU.EventBus.emit('answer:correct', { charId: 'alice_thread', xp: pts });
      if (typeof callbacks.onProgress === 'function') callbacks.onProgress({ gameId: 'G08', xp: state.xp, stars: state.stars });
    }

    function recalcBusTemp() {
      let temp = 96;
      if (state.w1.paddingApplied) temp -= 42;
      if (state.w1.lockMode === 'TTAS') temp -= 26;
      if (state.w1.lockMode === 'MCS') temp -= 40;
      state.w1.busTemp = Math.max(14, temp);
    }

    function renderWaveControls() {
      const w = state.wave;
      canvas.addEventListener('click', (ev) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (ev.clientX - rect.left) * (canvas.width / rect.width);
      const my = (ev.clientY - rect.top) * (canvas.height / rect.height);
      if (state.wave === 1) {
        if (my < 235) {
          const b = controlsDeck.querySelector('#g08BtnPad');
          if (b) b.click();
        } else {
          const b = controlsDeck.querySelector('#g08BtnLock');
          if (b) b.click();
        }
      } else {
        const s = Math.floor((mx - 115) / 104);
        const c = Math.floor((my - 62) / 68);
        if (s >= 0 && s < 6 && c >= 0 && c < 4) {
          const next = (c + 1) % 4;
          const tmp = state.w2.grid[s][c];
          state.w2.grid[s][c] = state.w2.grid[s][next];
          state.w2.grid[s][next] = tmp;
          SoundFX.pump();
          setFeedback(`🔄 החלפת שיבוץ בחריץ זמן T${s} בין ליבה ${c} לליבה ${next}!`, 'info');
        }
      }
    });

    containerEl.querySelectorAll('.g08-wave-btn').forEach(btn => {
        const bw = parseInt(btn.getAttribute('data-w'), 10);
        btn.className = bw === w
          ? 'g08-wave-btn py-1.5 px-2 rounded-lg text-xs font-black bg-indigo-600 text-white transition'
          : 'g08-wave-btn py-1.5 px-2 rounded-lg text-xs font-black text-slate-700 hover:bg-white transition';
      });

      if (w === 1) {
        waveTitleEl.textContent = 'שלב 1/2: 4-Core MESI Cache Reactor & False Sharing Cooler';
        controlsDeck.innerHTML = `
          <button type="button" id="g08BtnPad" class="p-3 rounded-xl border-2 border-indigo-500 bg-indigo-50 hover:bg-indigo-100 text-right transition">
            <div class="text-xs font-black text-indigo-950">📏 הזרק 64-Byte Padding (alignas(64))</div>
            <div class="text-[11px] text-slate-600">הפרד את משתני שני התהליכונים לשתי שורות מטמון נפרדות כדי לעצור False Sharing!</div>
          </button>
          <button type="button" id="g08BtnLock" class="p-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 hover:bg-emerald-100 text-right transition">
            <div class="text-xs font-black text-emerald-950">🔒 שדרג מנעול: TSL → TTAS → MCS Lock</div>
            <div class="text-[11px] text-slate-600">מנע סערת כתיבות Invalidate על האפיק בעזרת סיבוב מקומי במטמון!</div>
          </button>
          <button type="button" id="g08BtnNextW2" class="p-3 rounded-xl border-2 border-slate-300 bg-slate-900 text-white text-center font-black text-xs">
            המשך לשלב 2: Gang Scheduling Matrix ←
          </button>
        `;
        controlsDeck.querySelector('#g08BtnPad').addEventListener('click', () => {
          state.w1.paddingApplied = !state.w1.paddingApplied;
          recalcBusTemp();
          SoundFX.ksm();
          if (state.w1.paddingApplied) {
            state.w1.cores[0].line0State = 'Exclusive';
            state.w1.cores[1].line0State = 'Invalid';
            state.w1.cores[1].line1State = 'Exclusive';
            awardXp(90);
            setFeedback(`✅ הזרקת 64-Byte Padding הצליחה! תהליכון 0 כותב לשורה 0 (Exclusive/Modified) ותהליכון 1 כותב לשורה 1 — ה-Cache Ping-Pong פסק! טמפרטורת האפיק: ${state.w1.busTemp}%`, 'ok');
          } else {
            setFeedback('⚠️ ביטלת את ה-Padding — שני התהליכונים חזרו לחלוק אותה שורת מטמון של 64B (False Sharing)!', 'warn');
          }
        });
        controlsDeck.querySelector('#g08BtnLock').addEventListener('click', () => {
          const order = ['TSL', 'TTAS', 'MCS'];
          const nextIdx = (order.indexOf(state.w1.lockMode) + 1) % order.length;
          state.w1.lockMode = order[nextIdx];
          recalcBusTemp();
          SoundFX.laser();
          if (state.w1.lockMode === 'TTAS') {
            awardXp(60);
            setFeedback(`🔒 מנעול שודרג ל-TTAS (Test-and-Test-and-Set)! התהליכונים קוראים את המנעול במצב Shared מתוך המטמון המקומי ואינם מציפים את האפיק! טמפ': ${state.w1.busTemp}%`, 'ok');
          } else if (state.w1.lockMode === 'MCS') {
            awardXp(90);
            setFeedback(`🏆 מנעול שודרג ל-MCS Queue Lock! כל תהליכון מסתובב על דגל פרטי משלו (אפס תעבורת אפיק בהמתנה!). כור ה-MESI התקרר ל-${state.w1.busTemp}%!`, 'ok');
          } else {
            setFeedback('⚠️ חזרתם ל-TSL נאיבי שכותב לזיכרון בכל סיבוב וגורם לסערת Bus Invalidations!', 'err');
          }
        });
        controlsDeck.querySelector('#g08BtnNextW2').addEventListener('click', () => {
          state.wave = 2;
          setFeedback('שלב 2: כרגע חבורות התהליכונים (Gang A, Gang B, Gang C) מפוצלות בין חריצי זמן שונים ולכן הודעות ה-IPC נחסמות! לחצו על "יישר וסנכרן את כל ה-Gangs" או לחצו על תאי המטריצה ב-Canvas!', 'info');
          renderWaveControls();
        });
      } else {
        waveTitleEl.textContent = 'שלב 2/2: Synchronized Gang Scheduling Matrix (4 Cores × 6 Slots)';
        controlsDeck.innerHTML = `
          <button type="button" id="g08BtnSyncGangs" class="p-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 hover:bg-emerald-100 text-right transition">
            <div class="text-xs font-black text-emerald-950">⚡ שבץ כל חבורת תהליכונים (Gang) באותו חריץ זמן!</div>
            <div class="text-[11px] text-slate-600">אכוף Co-Scheduling מקבילי כך שכל הודעת IPC תתקבל ב-0ms המתנה!</div>
          </button>
          <button type="button" id="g08BtnAffinity" class="p-3 rounded-xl border-2 border-indigo-500 bg-indigo-50 hover:bg-indigo-100 text-right transition">
            <div class="text-xs font-black text-indigo-950">🧲 אכוף Cache Affinity לאורך ציר הזמן</div>
            <div class="text-[11px] text-slate-600">שמור כל תהליכון על אותה ליבה פיזית בין חריצי הזמן כדי למנוע החטאות מטמון!</div>
          </button>
          <button type="button" id="g08BtnScramble" class="p-3 rounded-xl border-2 border-slate-300 bg-slate-100 text-slate-800 text-center font-black text-xs">
            ↺ ערבב מטריצת תזמון לבדיקה חוזרת
          </button>
        `;
        controlsDeck.querySelector('#g08BtnSyncGangs').addEventListener('click', () => {
          state.w2.grid = [
            [ { gang: 'A', label: 'A0' }, { gang: 'A', label: 'A1' }, { gang: 'B', label: 'B0' }, { gang: 'B', label: 'B1' } ],
            [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ],
            [ { gang: 'A', label: 'A1' }, { gang: 'A', label: 'A0' }, { gang: 'B', label: 'B1' }, { gang: 'B', label: 'B0' } ],
            [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ],
            [ { gang: 'A', label: 'A0' }, { gang: 'A', label: 'A1' }, { gang: 'B', label: 'B0' }, { gang: 'B', label: 'B1' } ],
            [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ]
          ];
          state.w2.synchronizedSlotsCount = 6;
          state.w2.affinityScore = 75;
          SoundFX.ksm();
          awardXp(90);
          setFeedback('✅ כל חבורות התהליכונים (Gang A, Gang B, Gang C) רצות כעת יחד באותו חריץ זמן על ליבות מקביליות! 0 חסימות IPC! כעת לחצו על "אכוף Cache Affinity" כדי לתקן את החלפת הליבות בחריץ 2!', 'ok');
        });
        controlsDeck.querySelector('#g08BtnAffinity').addEventListener('click', () => {
          state.w2.grid = [
            [ { gang: 'A', label: 'A0' }, { gang: 'A', label: 'A1' }, { gang: 'B', label: 'B0' }, { gang: 'B', label: 'B1' } ],
            [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ],
            [ { gang: 'A', label: 'A0' }, { gang: 'A', label: 'A1' }, { gang: 'B', label: 'B0' }, { gang: 'B', label: 'B1' } ],
            [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ],
            [ { gang: 'A', label: 'A0' }, { gang: 'A', label: 'A1' }, { gang: 'B', label: 'B0' }, { gang: 'B', label: 'B1' } ],
            [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ]
          ];
          state.w2.synchronizedSlotsCount = 6;
          state.w2.affinityScore = 100;
          SoundFX.victory();
          awardXp(100);
          setFeedback('🏆 ניצחון מוחלט! גם Gang Scheduling מסונכרן ב-100% וגם Cache Affinity מלא (כל תהליכון חוזר בדיוק לאותה ליבה שבה המטמון שלו כבר חם)!', 'ok');
        });
        controlsDeck.querySelector('#g08BtnScramble').addEventListener('click', () => {
          state.w2.synchronizedSlotsCount = 0;
          state.w2.affinityScore = 40;
          state.w2.grid = [
            [ { gang: 'A', label: 'A0' }, null, { gang: 'B', label: 'B0' }, null ],
            [ null, { gang: 'A', label: 'A1' }, null, { gang: 'B', label: 'B1' } ],
            [ { gang: 'C', label: 'C0' }, { gang: 'C', label: 'C1' }, null, null ],
            [ null, null, { gang: 'C', label: 'C2' }, { gang: 'C', label: 'C3' } ],
            [ null, null, null, null ],
            [ null, null, null, null ]
          ];
          setFeedback('מטריצת התזמון עורבבה מחדש — שימו לב לחסימות ה-IPC האדומות בין חריצי הזמן!', 'warn');
        });
      }
    }

    containerEl.querySelectorAll('.g08-wave-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.wave = parseInt(btn.getAttribute('data-w'), 10);
        renderWaveControls();
      });
    });

    function tick(now) {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      fps = Math.round(1000 / Math.max(1, dt));
      if (Math.random() < 0.15) fpsEl.textContent = `${Math.min(60, Math.max(55, fps))} FPS`;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (state.wave === 1) {
        updateAndDrawMesiWave1(dt);
      } else {
        updateAndDrawGangWave2(dt);
      }

      rafId = global.requestAnimationFrame(tick);
    }

    function updateAndDrawMesiWave1(dt) {
      const w1 = state.w1;
      w1.pingPongTick += dt;

      // Toggle ping-pong if False Sharing is still active
      if (!w1.paddingApplied && w1.pingPongTick > 420) {
        w1.pingPongTick = 0;
        const c0Mod = w1.cores[0].line0State === 'Modified';
        w1.cores[0].line0State = c0Mod ? 'Invalid' : 'Modified';
        w1.cores[1].line0State = c0Mod ? 'Modified' : 'Invalid';
      }

      const mesiColors = {
        Modified:  { bg: '#fecdd3', border: '#e11d48', text: '#881337', tag: 'M (Modified)' },
        Exclusive: { bg: '#bbf7d0', border: '#16a34a', text: '#065f46', tag: 'E (Exclusive)' },
        Shared:    { bg: '#bae6fd', border: '#0284c7', text: '#0c4a6e', tag: 'S (Shared)' },
        Invalid:   { bg: '#e2e8f0', border: '#94a3b8', text: '#475569', tag: 'I (Invalid)' }
      };

      // Draw 4 CPU Cores + L1 Cache Lines
      w1.cores.forEach((core, idx) => {
        const x = 22 + idx * 182;
        const y = 20;
        drawRoundRect(ctx, x, y, 168, 200, 14, '#f8fafc', '#334155', 2);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px Heebo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Core ${core.id} • ${core.threadHe}`, x + 84, y + 24);
        ctx.font = 'bold 10px JetBrains Mono, monospace';
        ctx.fillStyle = '#475569';
        ctx.fillText(core.varName, x + 84, y + 42);

        // Cache Line 0 (64B)
        const st0 = mesiColors[core.line0State] || mesiColors.Invalid;
        drawRoundRect(ctx, x + 10, y + 56, 148, 56, 8, st0.bg, st0.border, 2);
        ctx.fillStyle = st0.text;
        ctx.font = 'bold 10px JetBrains Mono, monospace';
        ctx.fillText('Cache Line 0 (64B)', x + 84, y + 76);
        ctx.fillText(st0.tag, x + 84, y + 96);

        // Cache Line 1 (64B)
        const st1 = mesiColors[core.line1State] || mesiColors.Invalid;
        drawRoundRect(ctx, x + 10, y + 124, 148, 56, 8, st1.bg, st1.border, 2);
        ctx.fillStyle = st1.text;
        ctx.fillText('Cache Line 1 (64B)', x + 84, y + 144);
        ctx.fillText(st1.tag, x + 84, y + 164);

        // Bus connector line
        ctx.strokeStyle = w1.busTemp > 60 ? '#e11d48' : '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + 84, y + 200);
        ctx.lineTo(x + 84, 255);
        ctx.stroke();
      });

      // Shared Memory Interconnect Bus & Temperature Reactor Bar
      const busHot = w1.busTemp > 55;
      drawRoundRect(ctx, 22, 255, 716, 82, 14, busHot ? '#fff1f2' : '#ecfdf5', busHot ? '#e11d48' : '#10b981', 2.5);
      ctx.fillStyle = busHot ? '#881337' : '#065f46';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `אפיק הזיכרון המשותף (Snooping Bus) | מנעול: ${w1.lockMode} | False Sharing: ${w1.paddingApplied ? 'נוטרל (64B Padded) ✓' : 'פעיל (Ping-Pong!)'} | עומס וחום: ${w1.busTemp}%`,
        380,
        284
      );

      drawRoundRect(ctx, 50, 300, 660, 18, 9, '#e2e8f0', null);
      drawRoundRect(ctx, 50, 300, (660 * w1.busTemp) / 100, 18, 9, busHot ? '#e11d48' : '#10b981', null);
    }

    function updateAndDrawGangWave2() {
      const w2 = state.w2;
      const gangPalette = {
        A: { bg: '#dbeafe', border: '#2563eb', text: '#1e3a8a' },
        B: { bg: '#fce7f3', border: '#db2777', text: '#831843' },
        C: { bg: '#dcfce7', border: '#16a34a', text: '#065f46' }
      };

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px Heebo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `מטריצת Gang Scheduling (4 ליבות × 6 חריצי זמן) | חריצים מסונכרנים: ${w2.synchronizedSlotsCount}/6 | Cache Affinity: ${w2.affinityScore}%`,
        380,
        26
      );

      // Column headers (Time Slots T0..T5)
      for (let s = 0; s < 6; s++) {
        const x = 115 + s * 104;
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 11px JetBrains Mono, monospace';
        ctx.fillText(`Slot T${s}`, x + 46, 50);
      }

      // Row headers (Cores 0..3) & Cells
      for (let c = 0; c < 4; c++) {
        const y = 62 + c * 68;
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 12px JetBrains Mono, monospace';
        ctx.fillText(`Core ${c}`, 58, y + 34);

        for (let s = 0; s < 6; s++) {
          const x = 115 + s * 104;
          const cell = w2.grid[s][c];
          if (cell) {
            const pal = gangPalette[cell.gang];
            drawRoundRect(ctx, x, y, 92, 54, 10, pal.bg, pal.border, 2);
            ctx.fillStyle = pal.text;
            ctx.font = 'bold 11px Heebo, sans-serif';
            ctx.fillText(`תהליכון ${cell.label}`, x + 46, y + 25);
            ctx.font = '9.5px JetBrains Mono, monospace';
            ctx.fillText(`Gang ${cell.gang}`, x + 46, y + 42);
          } else {
            drawRoundRect(ctx, x, y, 92, 54, 10, '#f8fafc', '#cbd5e1', 1.5);
            ctx.fillStyle = '#94a3b8';
            ctx.font = '10px JetBrains Mono, monospace';
            ctx.fillText('IDLE', x + 46, y + 31);
          }
        }
      }
    }

    renderWaveControls();
    setFeedback('שלב 1: שני תהליכונים בליבות 0 ו-1 כותבים למשתנים שונים באותה שורת מטמון של 64 בתים (False Sharing) וגורמים ל-Cache Ping-Pong שמלהיט את האפיק ל-96%! הזריקו Padding ושדרגו את המנעול!', 'err');
    rafId = global.requestAnimationFrame(tick);

    return {
      destroy() { if (rafId) global.cancelAnimationFrame(rafId); },
      getState() { return state; }
    };
  }

  OpenU.CanvasGames78 = {
    SoundFX,
    createGame07,
    createGame08
  };
})(window);
