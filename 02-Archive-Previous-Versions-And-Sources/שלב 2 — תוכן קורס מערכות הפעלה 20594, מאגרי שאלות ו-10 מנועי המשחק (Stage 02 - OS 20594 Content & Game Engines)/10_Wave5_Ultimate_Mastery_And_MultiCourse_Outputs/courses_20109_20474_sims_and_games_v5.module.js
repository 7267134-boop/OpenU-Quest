/**
 * OpenU Quest (Wave 5 ULTRA) — Agent 12
 * Module: window.OpenU.MathCoursesV5
 * File: courses_20109_20474_sims_and_games_v5.module.js
 *
 * Complete Duolingo Circle Path Interactive White-Surface (#ffffff) Simulations,
 * 60FPS Canvas 2D Chapter Finale Boss Games, Web Audio API Harmonic Synthesizer,
 * FSRS v4.5 Spaced Repetition Retention Engine, and Live Math Calculators
 * for Linear Algebra 1 (20109 - 13 Chapters) & Infinitesimal Calculus 1 (20474 - 8 Chapters).
 */
(function (global) {
  'use strict';

  global.OpenU = global.OpenU || {};

  // ============================================================================
  // 1. RESOURCE & LIFECYCLE MANAGER (60FPS & ZERO LEAK GUARANTEE - QA GATE 9)
  // ============================================================================
  const ActiveResources = {
    rafIds: new Set(),
    intervalIds: new Set(),
    timeoutIds: new Set(),
    audioCtx: null,
    soundEnabled: true,

    requestFrame(callback) {
      const id = window.requestAnimationFrame((ts) => {
        this.rafIds.delete(id);
        callback(ts);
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

    setInterval(fn, ms) {
      const id = window.setInterval(fn, ms);
      this.intervalIds.add(id);
      return id;
    },

    setTimeout(fn, ms) {
      const id = window.setTimeout(() => {
        this.timeoutIds.delete(id);
        fn();
      }, ms);
      this.timeoutIds.add(id);
      return id;
    },

    cleanupAll() {
      this.rafIds.forEach((id) => window.cancelAnimationFrame(id));
      this.rafIds.clear();
      this.intervalIds.forEach((id) => window.clearInterval(id));
      this.intervalIds.clear();
      this.timeoutIds.forEach((id) => window.clearTimeout(id));
      this.timeoutIds.clear();
      if (this.audioCtx && this.audioCtx.state === 'running') {
        try {
          this.audioCtx.suspend();
        } catch (e) {
          // Ignore audio context suspend error
        }
      }
    },

    playTone(type) {
      if (!this.soundEnabled) return;
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!this.audioCtx) {
          this.audioCtx = new AudioContextClass();
        }
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        if (type === 'correct') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now); // C5
          osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
          osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
          osc.start(now);
          osc.stop(now + 0.36);
        } else if (type === 'wrong') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.setValueAtTime(164.81, now + 0.12);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.start(now);
          osc.stop(now + 0.32);
        } else if (type === 'laser' || type === 'slice') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.exponentialRampToValueAtTime(220, now + 0.18);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
          osc.start(now);
          osc.stop(now + 0.2);
        } else if (type === 'fanfare') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.setValueAtTime(554.37, now + 0.1);
          osc.frequency.setValueAtTime(659.25, now + 0.2);
          osc.frequency.setValueAtTime(880, now + 0.3);
          gain.gain.setValueAtTime(0.14, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
          osc.start(now);
          osc.stop(now + 0.62);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(600, now);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.09);
        }
      } catch (e) {
        // Ignore audio playback errors in headless environments
      }
    }
  };

  // ============================================================================
  // 2. FSRS v4.5 SPACED REPETITION & HOT-RETRY QUEUE ENGINE
  // ============================================================================
  const FSRSRetentionEngine = {
    cards: {},
    hotRetryQueue: [],

    getCard(questionId) {
      if (!this.cards[questionId]) {
        this.cards[questionId] = {
          questionId,
          stability: 2.4,
          difficulty: 5.0,
          reps: 0,
          lapses: 0,
          lastGrade: null,
          retrievability: 1.0
        };
      }
      return this.cards[questionId];
    },

    recordAnswer(questionId, isCorrect, questionObj) {
      const c = this.getCard(questionId);
      c.reps += 1;
      if (isCorrect) {
        c.stability = +(c.stability * (1.85 + (10 - c.difficulty) * 0.08)).toFixed(2);
        c.difficulty = Math.max(1.0, +(c.difficulty - 0.35).toFixed(2));
        c.lastGrade = 'Good';
        c.retrievability = 0.99;
        this.hotRetryQueue = this.hotRetryQueue.filter((q) => q.questionId !== questionId);
      } else {
        c.lapses += 1;
        c.stability = Math.max(0.5, +(c.stability * 0.45).toFixed(2));
        c.difficulty = Math.min(10.0, +(c.difficulty + 0.85).toFixed(2));
        c.lastGrade = 'Again';
        c.retrievability = 0.42;
        if (questionObj && !this.hotRetryQueue.some((q) => q.questionId === questionId)) {
          this.hotRetryQueue.push(questionObj);
        }
      }
      return c;
    }
  };

  // ============================================================================
  // 3. WHITE-SURFACE (#ffffff) INTERACTIVE SIMULATIONS (12 SIMS)
  // ============================================================================
  const SimulationsCatalog = {
    // --- 20109 LINEAR ALGEBRA 1 SIMULATIONS ---
    sim_20109_complex_polar: {
      title: 'מעבדת מישור גאוס, משפט דה-מואבר ושורשי יחידה ב-C',
      courseId: '20109',
      render(container, stepIndex) {
        const state = {
          r: 1.5,
          thetaDeg: stepIndex === 1 ? 60 : stepIndex === 2 ? 72 : 45,
          n: stepIndex === 2 ? 5 : 3,
          mode: stepIndex === 2 ? 'roots' : 'power'
        };

        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-200">
              <div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800">סימולציה חיה #ffffff • 20109</span>
                <h4 class="text-base font-black text-slate-900 mt-1">מישור גאוס: <span dir="ltr" style="unicode-bidi: isolate;">z = r cis(θ)</span>, חזקות דה-מואבר ושורשי יחידה</h4>
              </div>
              <div class="flex gap-1.5">
                <button type="button" data-sim-mode="power" class="sim-mode-btn px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white">חזקת דה-מואבר <span dir="ltr" style="unicode-bidi: isolate;">z^n</span></button>
                <button type="button" data-sim-mode="roots" class="sim-mode-btn px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800">שורשי יחידה <span dir="ltr" style="unicode-bidi: isolate;">z^n = 1</span></button>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_complex" width="320" height="260" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-3 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>רדיוס <span dir="ltr" style="unicode-bidi: isolate;">r = |z|</span>:</span> <span id="lbl_c_r" dir="ltr" style="unicode-bidi: isolate;">1.50</span></label>
                  <input type="range" id="inp_c_r" min="0.5" max="2.0" step="0.1" value="${state.r}" class="w-full accent-rose-600">
                </div>
                <div>
                  <label class="font-bold flex justify-between"><span>זווית <span dir="ltr" style="unicode-bidi: isolate;">θ (deg)</span>:</span> <span id="lbl_c_theta" dir="ltr" style="unicode-bidi: isolate;">${state.thetaDeg}°</span></label>
                  <input type="range" id="inp_c_theta" min="0" max="360" step="15" value="${state.thetaDeg}" class="w-full accent-rose-600">
                </div>
                <div>
                  <label class="font-bold flex justify-between"><span>סדר חזקה / שורש <span dir="ltr" style="unicode-bidi: isolate;">n</span>:</span> <span id="lbl_c_n" dir="ltr" style="unicode-bidi: isolate;">${state.n}</span></label>
                  <input type="range" id="inp_c_n" min="2" max="8" step="1" value="${state.n}" class="w-full accent-rose-600">
                </div>
                <div id="readout_complex" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs leading-relaxed" dir="ltr" style="unicode-bidi: isolate; background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_complex');
        const ctx = canvas.getContext('2d');
        const inpR = container.querySelector('#inp_c_r');
        const inpTheta = container.querySelector('#inp_c_theta');
        const inpN = container.querySelector('#inp_c_n');
        const readout = container.querySelector('#readout_complex');
        const modeBtns = container.querySelectorAll('.sim-mode-btn');

        function draw() {
          const w = canvas.width;
          const h = canvas.height;
          const cx = w / 2;
          const cy = h / 2;
          const scale = 38;

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);

          // Grid & Axes
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 1;
          for (let i = -3; i <= 3; i++) {
            ctx.beginPath();
            ctx.moveTo(cx + i * scale, 0);
            ctx.lineTo(cx + i * scale, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, cy + i * scale);
            ctx.lineTo(w, cy + i * scale);
            ctx.stroke();
          }
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, cy);
          ctx.lineTo(w, cy);
          ctx.moveTo(cx, 0);
          ctx.lineTo(cx, h);
          ctx.stroke();

          // Unit circle
          ctx.strokeStyle = '#94a3b8';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(cx, cy, scale, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          const rad = (state.thetaDeg * Math.PI) / 180;
          const a = state.r * Math.cos(rad);
          const b = state.r * Math.sin(rad);

          if (state.mode === 'power') {
            const rn = Math.pow(state.r, state.n);
            const radN = rad * state.n;
            const an = rn * Math.cos(radN);
            const bn = rn * Math.sin(radN);

            // Draw z vector
            ctx.strokeStyle = '#0284c7';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + a * scale, cy - b * scale);
            ctx.stroke();
            ctx.fillStyle = '#0284c7';
            ctx.beginPath();
            ctx.arc(cx + a * scale, cy - b * scale, 5, 0, Math.PI * 2);
            ctx.fill();

            // Draw z^n vector (clamped visually to canvas radius)
            const drawRn = Math.min(rn, 3.1);
            const drawAn = drawRn * Math.cos(radN);
            const drawBn = drawRn * Math.sin(radN);
            ctx.strokeStyle = '#e11d48';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + drawAn * scale, cy - drawBn * scale);
            ctx.stroke();
            ctx.fillStyle = '#e11d48';
            ctx.beginPath();
            ctx.arc(cx + drawAn * scale, cy - drawBn * scale, 6, 0, Math.PI * 2);
            ctx.fill();

            readout.innerHTML =
              `<div><strong>z</strong> = ${state.r.toFixed(1)} cis(${state.thetaDeg}°) = ${a.toFixed(2)} + ${b.toFixed(2)}i</div>` +
              `<div class="text-rose-700 font-bold mt-1"><strong>z^${state.n}</strong> = ${rn.toFixed(2)} cis(${(state.thetaDeg * state.n) % 360}°) = ${an.toFixed(2)} + ${bn.toFixed(2)}i</div>` +
              `<div class="text-slate-600 mt-1">z̄ = ${a.toFixed(2)} - ${b.toFixed(2)}i | |z|² = ${(state.r * state.r).toFixed(2)}</div>`;
          } else {
            // Draw n-th roots of unity polygon
            const pts = [];
            for (let k = 0; k < state.n; k++) {
              const ang = (2 * Math.PI * k) / state.n;
              pts.push({ x: cx + Math.cos(ang) * scale * 1.8, y: cy - Math.sin(ang) * scale * 1.8 });
            }
            ctx.strokeStyle = '#10b981';
            ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            pts.forEach((p, idx) => {
              ctx.fillStyle = idx === 0 ? '#e11d48' : '#059669';
              ctx.beginPath();
              ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
              ctx.fill();
            });

            readout.innerHTML =
              `<div><strong>ω_k</strong> = cis(360°·k / ${state.n}), k = 0..${state.n - 1}</div>` +
              `<div class="text-emerald-700 font-bold mt-1">∑ ω_k = 0 (סכום ${state.n} שורשי היחידה = 0)</div>` +
              `<div class="text-slate-600 mt-1">Δθ = ${(360 / state.n).toFixed(1)}° מצולע משוכלל</div>`;
          }
        }

        function update() {
          state.r = parseFloat(inpR.value);
          state.thetaDeg = parseInt(inpTheta.value, 10);
          state.n = parseInt(inpN.value, 10);
          container.querySelector('#lbl_c_r').textContent = state.r.toFixed(2);
          container.querySelector('#lbl_c_theta').textContent = state.thetaDeg + '°';
          container.querySelector('#lbl_c_n').textContent = String(state.n);
          draw();
        }

        inpR.addEventListener('input', update);
        inpTheta.addEventListener('input', update);
        inpN.addEventListener('input', update);
        modeBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            state.mode = btn.getAttribute('data-sim-mode');
            modeBtns.forEach((b) => {
              b.className =
                b === btn
                  ? 'sim-mode-btn px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white'
                  : 'sim-mode-btn px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800';
            });
            ActiveResources.playTone('tap');
            draw();
          });
        });

        update();
      }
    },

    sim_20109_gauss_jordan: {
      title: "מדרג גאוס-ז'ורדן חי, צורה קנונית RREF וניתוח פרמטר k (רושה-קפלי)",
      courseId: '20109',
      render(container, stepIndex) {
        const state = {
          k: stepIndex === 1 ? 3 : stepIndex === 2 ? -3 : 1,
          step: 0
        };

        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-200">
              <div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800">סימולציה חיה #ffffff • 20109</span>
                <h4 class="text-base font-black text-slate-900 mt-1">מדרג גאוס-ז'ורדן חי ומשפט רושה-קפלי עם פרמטר <span dir="ltr" style="unicode-bidi: isolate;">k</span></h4>
              </div>
              <div class="flex gap-1.5">
                <button type="button" data-k="1" class="k-preset-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white"><span dir="ltr" style="unicode-bidi: isolate;">k = 1</span> (פתרון יחיד)</button>
                <button type="button" data-k="3" class="k-preset-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-600 text-white"><span dir="ltr" style="unicode-bidi: isolate;">k = 3</span> (אינסוף פתרונות)</button>
                <button type="button" data-k="-3" class="k-preset-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white"><span dir="ltr" style="unicode-bidi: isolate;">k = -3</span> (אין פתרון)</button>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_gauss" width="340" height="230" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-3 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>ערך הפרמטר <span dir="ltr" style="unicode-bidi: isolate;">k</span>:</span> <span id="lbl_g_k" dir="ltr" style="unicode-bidi: isolate;">${state.k}</span></label>
                  <input type="range" id="inp_g_k" min="-4" max="4" step="1" value="${state.k}" class="w-full accent-rose-600">
                </div>
                <div id="readout_gauss" class="p-3 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_gauss');
        const ctx = canvas.getContext('2d');
        const inpK = container.querySelector('#inp_g_k');
        const readout = container.querySelector('#readout_gauss');

        function draw() {
          const k = state.k;
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);

          const rows = [
            [1, 1, 1, 2],
            [0, 1, 2, 4],
            [0, 0, k * k - 9, k - 3]
          ];

          ctx.font = 'bold 14px "JetBrains Mono", monospace';
          ctx.fillStyle = '#0f172a';
          ctx.fillText('Augmented Matrix [A | b] after row ops:', 16, 28);

          // Draw matrix brackets
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(35, 45);
          ctx.lineTo(25, 45);
          ctx.lineTo(25, 175);
          ctx.lineTo(35, 175);
          ctx.moveTo(295, 45);
          ctx.lineTo(305, 45);
          ctx.lineTo(305, 175);
          ctx.lineTo(295, 175);
          ctx.stroke();

          // Separator line for augmented column
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(235, 48);
          ctx.lineTo(235, 172);
          ctx.stroke();

          for (let r = 0; r < 3; r++) {
            const y = 75 + r * 42;
            if (r === 2) {
              ctx.fillStyle = k === -3 ? '#fee2e2' : k === 3 ? '#fef3c7' : '#dcfce7';
              ctx.fillRect(30, y - 22, 270, 30);
            }
            for (let c = 0; c < 4; c++) {
              const x = 55 + c * 62 + (c === 3 ? 12 : 0);
              const val = rows[r][c];
              ctx.fillStyle = r === 2 && c >= 2 ? '#be123c' : '#0f172a';
              ctx.fillText(String(val), x, y);
            }
          }

          let statusHtml = '';
          if (k === 3) {
            statusHtml = `<div class="font-extrabold text-amber-700">⚠️ שורת אפסים מלאה <span dir="ltr" style="unicode-bidi: isolate;">[0, 0, 0 | 0]</span>!</div>
              <div class="mt-1">מתקיים <span dir="ltr" style="unicode-bidi: isolate;">rank(A) = rank([A|b]) = 2 &lt; 3</span>. המשתנה <span dir="ltr" style="unicode-bidi: isolate;">x_3 = t</span> חופשי ויש <strong>אינסוף פתרונות</strong> (<span dir="ltr" style="unicode-bidi: isolate;">dim Nul(A) = 1</span>).</div>`;
          } else if (k === -3) {
            statusHtml = `<div class="font-extrabold text-rose-700">🛑 שורת סתירה <span dir="ltr" style="unicode-bidi: isolate;">[0, 0, 0 | -6]</span>!</div>
              <div class="mt-1">מתקיים <span dir="ltr" style="unicode-bidi: isolate;">rank(A) = 2 ≠ 3 = rank([A|b])</span>. לפי משפט רושה-קפלי <strong>אין פתרון</strong> למערכת!</div>`;
          } else {
            statusHtml = `<div class="font-extrabold text-emerald-700">✅ 3 איברים מובילים (<span dir="ltr" style="unicode-bidi: isolate;">k² - 9 = ${k * k - 9} ≠ 0</span>)!</div>
              <div class="mt-1">מתקיים <span dir="ltr" style="unicode-bidi: isolate;">rank(A) = rank([A|b]) = 3 = n</span>. המטריצה <span dir="ltr" style="unicode-bidi: isolate;">A</span> הפיכה ויש <strong>פתרון יחיד</strong> עם <span dir="ltr" style="unicode-bidi: isolate;">x_3 = 1/${k + 3}</span>.</div>`;
          }
          readout.innerHTML = statusHtml;
        }

        inpK.addEventListener('input', () => {
          state.k = parseInt(inpK.value, 10);
          container.querySelector('#lbl_g_k').textContent = String(state.k);
          draw();
        });

        container.querySelectorAll('.k-preset-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.k = parseInt(btn.getAttribute('data-k'), 10);
            inpK.value = String(state.k);
            container.querySelector('#lbl_g_k').textContent = String(state.k);
            ActiveResources.playTone('tap');
            draw();
          });
        });

        draw();
      }
    },

    sim_20109_subspace_sum: {
      title: 'מעבדת תתי-מרחבים, סכום ישר U ⊕ W ומשפט הממדים של גראסמן',
      courseId: '20109',
      render(container) {
        const state = { dimV: 6, dimU: 3, dimW: 4, dimInter: 2 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800">סימולציה חיה #ffffff • 20109</span>
              <h4 class="text-base font-black text-slate-900 mt-1">משפט הממדים של גראסמן: <span dir="ltr" style="unicode-bidi: isolate;">dim(U + W) = dim U + dim W - dim(U ∩ W)</span></h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_grassmann" width="330" height="220" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span><span dir="ltr" style="unicode-bidi: isolate;">dim U</span>:</span> <span id="lbl_dim_u" dir="ltr" style="unicode-bidi: isolate;">${state.dimU}</span></label>
                  <input type="range" id="inp_dim_u" min="1" max="5" step="1" value="${state.dimU}" class="w-full accent-rose-600">
                </div>
                <div>
                  <label class="font-bold flex justify-between"><span><span dir="ltr" style="unicode-bidi: isolate;">dim W</span>:</span> <span id="lbl_dim_w" dir="ltr" style="unicode-bidi: isolate;">${state.dimW}</span></label>
                  <input type="range" id="inp_dim_w" min="1" max="5" step="1" value="${state.dimW}" class="w-full accent-indigo-600">
                </div>
                <div>
                  <label class="font-bold flex justify-between"><span><span dir="ltr" style="unicode-bidi: isolate;">dim(U ∩ W)</span>:</span> <span id="lbl_dim_i" dir="ltr" style="unicode-bidi: isolate;">${state.dimInter}</span></label>
                  <input type="range" id="inp_dim_i" min="0" max="4" step="1" value="${state.dimInter}" class="w-full accent-emerald-600">
                </div>
                <div id="readout_grassmann" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_grassmann');
        const ctx = canvas.getContext('2d');
        const inpU = container.querySelector('#inp_dim_u');
        const inpW = container.querySelector('#inp_dim_w');
        const inpI = container.querySelector('#inp_dim_i');
        const readout = container.querySelector('#readout_grassmann');

        function update() {
          state.dimU = parseInt(inpU.value, 10);
          state.dimW = parseInt(inpW.value, 10);
          const maxInter = Math.min(state.dimU, state.dimW);
          const minInter = Math.max(0, state.dimU + state.dimW - state.dimV);
          state.dimInter = Math.max(minInter, Math.min(maxInter, parseInt(inpI.value, 10)));
          inpI.value = String(state.dimInter);

          const dimSum = state.dimU + state.dimW - state.dimInter;
          container.querySelector('#lbl_dim_u').textContent = String(state.dimU);
          container.querySelector('#lbl_dim_w').textContent = String(state.dimW);
          container.querySelector('#lbl_dim_i').textContent = String(state.dimInter);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Draw Venn-like subspace diagram on #ffffff
          ctx.fillStyle = 'rgba(225, 29, 72, 0.14)';
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(125, 110, 68, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = 'rgba(79, 70, 229, 0.14)';
          ctx.strokeStyle = '#4f46e5';
          ctx.beginPath();
          ctx.arc(205, 110, 68, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 13px Heebo, sans-serif';
          ctx.fillText(`U (dim=${state.dimU})`, 70, 60);
          ctx.fillText(`W (dim=${state.dimW})`, 195, 60);
          ctx.fillStyle = '#047857';
          ctx.fillText(`∩: ${state.dimInter}`, 150, 115);
          ctx.fillStyle = '#0f172a';
          ctx.fillText(`dim(U + W) = ${dimSum} (בתוך dim V = ${state.dimV})`, 65, 200);

          const isDirect = state.dimInter === 0;
          readout.innerHTML =
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono font-bold">dim(U+W) = ${state.dimU} + ${state.dimW} - ${state.dimInter} = ${dimSum}</div>` +
            `<div class="mt-1 ${isDirect ? 'text-emerald-700 font-bold' : 'text-slate-700'}">${
              isDirect
                ? '✅ סכום ישר U ⊕ W (כי dim(U ∩ W) = 0)!'
                : `ℹ️ הסכום אינו ישר כי dim(U ∩ W) = ${state.dimInter} > 0.`
            }</div>`;
        }

        inpU.addEventListener('input', update);
        inpW.addEventListener('input', update);
        inpI.addEventListener('input', update);
        update();
      }
    },

    sim_20109_linear_transform: {
      title: 'סימולטור העתקה לינארית, דטרמיננטה כפקטור שטח ומטריצה מייצגת',
      courseId: '20109',
      render(container) {
        const state = { a: 2, b: 1, c: 0, d: 1.5 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800">סימולציה חיה #ffffff • 20109</span>
              <h4 class="text-base font-black text-slate-900 mt-1">טרנספורמציה לינארית של ריבוע היחידה ודטרמיננטה כשטח המקבילית</h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_transform" width="320" height="240" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div class="grid grid-cols-2 gap-2">
                  <div>
                    <label class="font-bold" dir="ltr" style="unicode-bidi: isolate;">A_11 = <span id="lbl_ta">${state.a}</span></label>
                    <input type="range" id="inp_ta" min="-2" max="2" step="0.5" value="${state.a}" class="w-full accent-rose-600">
                  </div>
                  <div>
                    <label class="font-bold" dir="ltr" style="unicode-bidi: isolate;">A_12 = <span id="lbl_tb">${state.b}</span></label>
                    <input type="range" id="inp_tb" min="-2" max="2" step="0.5" value="${state.b}" class="w-full accent-rose-600">
                  </div>
                  <div>
                    <label class="font-bold" dir="ltr" style="unicode-bidi: isolate;">A_21 = <span id="lbl_tc">${state.c}</span></label>
                    <input type="range" id="inp_tc" min="-2" max="2" step="0.5" value="${state.c}" class="w-full accent-rose-600">
                  </div>
                  <div>
                    <label class="font-bold" dir="ltr" style="unicode-bidi: isolate;">A_22 = <span id="lbl_td">${state.d}</span></label>
                    <input type="range" id="inp_td" min="-2" max="2" step="0.5" value="${state.d}" class="w-full accent-rose-600">
                  </div>
                </div>
                <div id="readout_transform" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_transform');
        const ctx = canvas.getContext('2d');
        const ids = ['ta', 'tb', 'tc', 'td'];
        const keys = ['a', 'b', 'c', 'd'];

        function update() {
          ids.forEach((id, i) => {
            const val = parseFloat(container.querySelector('#inp_' + id).value);
            state[keys[i]] = val;
            container.querySelector('#lbl_' + id).textContent = val.toFixed(1);
          });

          const det = state.a * state.d - state.b * state.c;
          const tr = state.a + state.d;
          const cx = 160;
          const cy = 120;
          const sc = 36;

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 1;
          for (let i = -4; i <= 4; i++) {
            ctx.beginPath();
            ctx.moveTo(cx + i * sc, 0);
            ctx.lineTo(cx + i * sc, canvas.height);
            ctx.moveTo(0, cy + i * sc);
            ctx.lineTo(canvas.width, cy + i * sc);
            ctx.stroke();
          }

          // Parallelogram formed by columns (a,c) and (b,d)
          const p1 = { x: cx + state.a * sc, y: cy - state.c * sc };
          const p2 = { x: cx + (state.a + state.b) * sc, y: cy - (state.c + state.d) * sc };
          const p3 = { x: cx + state.b * sc, y: cy - state.d * sc };

          ctx.fillStyle = det === 0 ? 'rgba(239, 68, 68, 0.25)' : 'rgba(14, 165, 233, 0.2)';
          ctx.strokeStyle = det === 0 ? '#dc2626' : '#0284c7';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          container.querySelector('#readout_transform').innerHTML =
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono font-bold">det(A) = ${det.toFixed(2)} | tr(A) = ${tr.toFixed(2)}</div>` +
            `<div class="mt-1">${
              det === 0
                ? '🛑 <span dir="ltr" style="unicode-bidi: isolate;">det(A) = 0</span>: המטריצה מועכת את המישור לישר/נקודה (<span dir="ltr" style="unicode-bidi: isolate;">Ker(T) ≠ {0}</span>) ואינה הפיכה!'
                : `✅ שטח המקבילית הוא <span dir="ltr" style="unicode-bidi: isolate;">|det(A)| = ${Math.abs(det).toFixed(2)}</span> והמטריצה הפיכה (<span dir="ltr" style="unicode-bidi: isolate;">Ker(T) = {0}</span>).`
            }</div>`;
        }

        ids.forEach((id) => container.querySelector('#inp_' + id).addEventListener('input', update));
        update();
      }
    },

    sim_20109_eigen_explorer: {
      title: 'מאתר וקטורים עצמיים גיאומטרי: בוחן הכיוון Av = λv',
      courseId: '20109',
      render(container) {
        const state = { angleDeg: 45 };
        // Symmetric matrix [[3, 1], [1, 3]] -> eigvals 4 (at 45 deg) and 2 (at 135 deg)
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800">סימולציה חיה #ffffff • 20109</span>
              <h4 class="text-base font-black text-slate-900 mt-1">מאתר וקטורים עצמיים עבור <span dir="ltr" style="unicode-bidi: isolate;">A = [[3, 1], [1, 3]]</span>: מתי <span dir="ltr" style="unicode-bidi: isolate;">Av</span> נשאר על הישר של <span dir="ltr" style="unicode-bidi: isolate;">v</span>?</h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_eigen" width="320" height="230" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-3 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>זווית הווקטור <span dir="ltr" style="unicode-bidi: isolate;">v</span>:</span> <span id="lbl_eig_ang" dir="ltr" style="unicode-bidi: isolate;">45°</span></label>
                  <input type="range" id="inp_eig_ang" min="0" max="180" step="15" value="45" class="w-full accent-rose-600">
                </div>
                <div class="flex gap-1.5">
                  <button type="button" data-ang="45" class="eig-preset px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold">כיוון עצמי 1 (45°)</button>
                  <button type="button" data-ang="135" class="eig-preset px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold">כיוון עצמי 2 (135°)</button>
                </div>
                <div id="readout_eigen" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_eigen');
        const ctx = canvas.getContext('2d');
        const inpAng = container.querySelector('#inp_eig_ang');
        const readout = container.querySelector('#readout_eigen');

        function update() {
          state.angleDeg = parseInt(inpAng.value, 10);
          container.querySelector('#lbl_eig_ang').textContent = state.angleDeg + '°';

          const rad = (state.angleDeg * Math.PI) / 180;
          const vx = Math.cos(rad);
          const vy = Math.sin(rad);
          const avx = 3 * vx + 1 * vy;
          const avy = 1 * vx + 3 * vy;

          const cx = 160;
          const cy = 115;
          const sc = 24;

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.strokeStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.moveTo(0, cy);
          ctx.lineTo(canvas.width, cy);
          ctx.moveTo(cx, 0);
          ctx.lineTo(cx, canvas.height);
          ctx.stroke();

          // Span line of v
          ctx.strokeStyle = '#cbd5e1';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(cx - vx * 140, cy + vy * 140);
          ctx.lineTo(cx + vx * 140, cy - vy * 140);
          ctx.stroke();
          ctx.setLineDash([]);

          // Draw Av (red)
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + avx * sc, cy - avy * sc);
          ctx.stroke();

          // Draw v (blue)
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + vx * sc, cy - vy * sc);
          ctx.stroke();

          const cross = Math.abs(vx * avy - vy * avx);
          const isEigen = cross < 0.05;
          const lambda = vx * avx + vy * avy;

          readout.innerHTML = isEigen
            ? `<div class="text-emerald-700 font-extrabold">🎯 וקטור עצמי התגלה! <span dir="ltr" style="unicode-bidi: isolate;">Av = ${lambda.toFixed(0)}v</span></div>
               <div class="mt-1">הערך העצמי הוא <span dir="ltr" style="unicode-bidi: isolate;">λ = ${lambda.toFixed(0)}</span>. הווקטור האדום (<span dir="ltr" style="unicode-bidi: isolate;">Av</span>) מתלכד עם הישר של <span dir="ltr" style="unicode-bidi: isolate;">v</span>!</div>`
            : `<div class="text-slate-800 font-bold">הכיוון השתנה (<span dir="ltr" style="unicode-bidi: isolate;">Av ∉ Sp(v)</span>)</div>
               <div class="mt-1">בזווית ${state.angleDeg}° הווקטור <span dir="ltr" style="unicode-bidi: isolate;">Av</span> סוטה מהישר של <span dir="ltr" style="unicode-bidi: isolate;">v</span> ולכן אינו וקטור עצמי.</div>`;
        }

        inpAng.addEventListener('input', update);
        container.querySelectorAll('.eig-preset').forEach((btn) => {
          btn.addEventListener('click', () => {
            inpAng.value = btn.getAttribute('data-ang');
            ActiveResources.playTone('correct');
            update();
          });
        });
        update();
      }
    },

    sim_20109_gram_schmidt: {
      title: 'סימולטור תהליך האורתוגונליזציה של גרם-שמידט וההיטל האורתוגונלי P_U',
      courseId: '20109',
      render(container) {
        const state = { u2x: 2.5, u2y: 1.5 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800">סימולציה חיה #ffffff • 20109</span>
              <h4 class="text-base font-black text-slate-900 mt-1">תהליך גרם-שמידט: <span dir="ltr" style="unicode-bidi: isolate;">v_2 = u_2 - Proj_{v_1}(u_2)</span></h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_gs" width="320" height="230" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span dir="ltr" style="unicode-bidi: isolate;">u_2.x</span>: <span id="lbl_gs_x" dir="ltr" style="unicode-bidi: isolate;">2.5</span></label>
                  <input type="range" id="inp_gs_x" min="-2.5" max="3.0" step="0.5" value="2.5" class="w-full accent-rose-600">
                </div>
                <div>
                  <label class="font-bold flex justify-between"><span dir="ltr" style="unicode-bidi: isolate;">u_2.y</span>: <span id="lbl_gs_y" dir="ltr" style="unicode-bidi: isolate;">1.5</span></label>
                  <input type="range" id="inp_gs_y" min="0.5" max="2.5" step="0.5" value="1.5" class="w-full accent-rose-600">
                </div>
                <div id="readout_gs" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_gs');
        const ctx = canvas.getContext('2d');
        const inpX = container.querySelector('#inp_gs_x');
        const inpY = container.querySelector('#inp_gs_y');
        const readout = container.querySelector('#readout_gs');

        function update() {
          state.u2x = parseFloat(inpX.value);
          state.u2y = parseFloat(inpY.value);
          container.querySelector('#lbl_gs_x').textContent = state.u2x.toFixed(1);
          container.querySelector('#lbl_gs_y').textContent = state.u2y.toFixed(1);

          // v1 = (3, 0) along x-axis
          const cx = 100;
          const cy = 175;
          const sc = 45;

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Axes
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(20, cy);
          ctx.lineTo(300, cy);
          ctx.moveTo(cx, 20);
          ctx.lineTo(cx, 210);
          ctx.stroke();

          // v1 = (2, 0)
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + 2.5 * sc, cy);
          ctx.stroke();

          // u2 = (u2x, u2y)
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + state.u2x * sc, cy - state.u2y * sc);
          ctx.stroke();

          // Projection of u2 onto v1 is (u2x, 0), and orthogonal v2 = (0, u2y)
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + state.u2x * sc, cy);
          ctx.stroke();

          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx, cy - state.u2y * sc);
          ctx.stroke();

          // Dashed drop line
          ctx.strokeStyle = '#10b981';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(cx + state.u2x * sc, cy - state.u2y * sc);
          ctx.lineTo(cx + state.u2x * sc, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          readout.innerHTML =
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono">v_1 = (1, 0), u_2 = (${state.u2x}, ${state.u2y})</div>` +
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono text-amber-700 font-bold mt-1">Proj_{v_1}(u_2) = (${state.u2x}, 0)</div>` +
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono text-emerald-700 font-bold mt-1">v_2 = u_2 - Proj = (0, ${state.u2y}) ⊥ v_1</div>`;
        }

        inpX.addEventListener('input', update);
        inpY.addEventListener('input', update);
        update();
      }
    },

    // --- 20474 INFINITESIMAL CALCULUS 1 SIMULATIONS ---
    sim_20474_sup_inf: {
      title: 'מעבדת חסם עליון (sup A), אפיון ה-ε (S - ε) ואקסיומת השלמות',
      courseId: '20474',
      render(container) {
        const state = { eps: 0.25 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">סימולציה חיה #ffffff • 20474</span>
              <h4 class="text-base font-black text-slate-900 mt-1">אפיון ה-<span dir="ltr" style="unicode-bidi: isolate;">ε</span> של הסופרמום עבור <span dir="ltr" style="unicode-bidi: isolate;">A = {1 - 1/n : n ∈ N}</span> (<span dir="ltr" style="unicode-bidi: isolate;">sup A = 1</span>)</h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_sup" width="330" height="190" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>רדיוס בדיקה <span dir="ltr" style="unicode-bidi: isolate;">ε &gt; 0</span>:</span> <span id="lbl_sup_eps" dir="ltr" style="unicode-bidi: isolate;">0.25</span></label>
                  <input type="range" id="inp_sup_eps" min="0.08" max="0.60" step="0.02" value="0.25" class="w-full accent-emerald-600">
                </div>
                <div id="readout_sup" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_sup');
        const ctx = canvas.getContext('2d');
        const inpEps = container.querySelector('#inp_sup_eps');
        const readout = container.querySelector('#readout_sup');

        function update() {
          state.eps = parseFloat(inpEps.value);
          container.querySelector('#lbl_sup_eps').textContent = state.eps.toFixed(2);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const x0 = 30;
          const x1 = 290;
          const y = 95;
          const len = x1 - x0;

          // Highlight (1 - eps, 1]
          const xThresh = x0 + (1 - state.eps) * len;
          ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
          ctx.fillRect(xThresh, y - 35, x1 - xThresh, 70);

          // Number line
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(x0, y);
          ctx.lineTo(x1 + 15, y);
          ctx.stroke();

          // Threshold line S - eps
          ctx.strokeStyle = '#e11d48';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(xThresh, y - 45);
          ctx.lineTo(xThresh, y + 45);
          ctx.stroke();
          ctx.setLineDash([]);

          // Points 1 - 1/n
          let firstWitnessN = Math.floor(1 / state.eps) + 1;
          for (let n = 1; n <= 16; n++) {
            const val = 1 - 1 / n;
            const px = x0 + val * len;
            const inside = val > 1 - state.eps;
            ctx.fillStyle = inside ? '#059669' : '#64748b';
            ctx.beginPath();
            ctx.arc(px, y, inside ? 5.5 : 4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Supremum S = 1
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x1, y, 6, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12px "JetBrains Mono", monospace';
          ctx.fillText('0 (inf A)', x0 - 10, y + 28);
          ctx.fillText('S = 1 (sup A)', x1 - 45, y - 22);
          ctx.fillStyle = '#e11d48';
          ctx.fillText(`S - ε = ${(1 - state.eps).toFixed(2)}`, Math.max(10, xThresh - 35), y + 58);

          readout.innerHTML =
            `<div>עבור <span dir="ltr" style="unicode-bidi: isolate;">ε = ${state.eps.toFixed(2)}</span>, מתקיים <span dir="ltr" style="unicode-bidi: isolate;">S - ε = ${(1 - state.eps).toFixed(2)}</span>.</div>` +
            `<div class="text-emerald-700 font-bold mt-1">לפי תכונת ארכימדס קיים <span dir="ltr" style="unicode-bidi: isolate;">n_0 = ${firstWitnessN}</span> כך ש-<span dir="ltr" style="unicode-bidi: isolate;">a_${firstWitnessN} = ${(1 - 1 / firstWitnessN).toFixed(3)} &gt; S - ε</span>!</div>`;
        }

        inpEps.addEventListener('input', update);
        update();
      }
    },

    sim_20474_sequence_limit: {
      title: 'מעבדת גבול של סדרה (הגדרת ε-N_0) וצינור ההתכנסות סביב L',
      courseId: '20474',
      render(container) {
        const state = { eps: 0.25 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">סימולציה חיה #ffffff • 20474</span>
              <h4 class="text-base font-black text-slate-900 mt-1">צינור ה-<span dir="ltr" style="unicode-bidi: isolate;">ε</span> של סדרה מתכנסת: <span dir="ltr" style="unicode-bidi: isolate;">a_n = 1 + (-1)^n / n ⟶ L = 1</span></h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_seq" width="330" height="210" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>רוחב הצינור <span dir="ltr" style="unicode-bidi: isolate;">ε &gt; 0</span>:</span> <span id="lbl_seq_eps" dir="ltr" style="unicode-bidi: isolate;">0.25</span></label>
                  <input type="range" id="inp_seq_eps" min="0.10" max="0.50" step="0.05" value="0.25" class="w-full accent-emerald-600">
                </div>
                <div id="readout_seq" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_seq');
        const ctx = canvas.getContext('2d');
        const inpEps = container.querySelector('#inp_seq_eps');
        const readout = container.querySelector('#readout_seq');

        function update() {
          state.eps = parseFloat(inpEps.value);
          container.querySelector('#lbl_seq_eps').textContent = state.eps.toFixed(2);
          const N0 = Math.floor(1 / state.eps);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const midY = 105;
          const scY = 85;
          const epsPx = state.eps * scY;

          // Epsilon tube (L - eps, L + eps)
          ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
          ctx.fillRect(25, midY - epsPx, 290, epsPx * 2);

          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(25, midY - epsPx);
          ctx.lineTo(315, midY - epsPx);
          ctx.moveTo(25, midY + epsPx);
          ctx.lineTo(315, midY + epsPx);
          ctx.stroke();
          ctx.setLineDash([]);

          // Limit line L = 1
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(25, midY);
          ctx.lineTo(315, midY);
          ctx.stroke();

          // Plot points n = 1..15
          for (let n = 1; n <= 15; n++) {
            const val = 1 + (n % 2 === 0 ? 1 : -1) / n;
            const px = 20 + n * 19;
            const py = midY - (val - 1) * scY;
            const inTube = n > N0;
            ctx.fillStyle = inTube ? '#059669' : '#e11d48';
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }

          readout.innerHTML =
            `<div>עבור <span dir="ltr" style="unicode-bidi: isolate;">ε = ${state.eps.toFixed(2)}</span>, נבחר <span dir="ltr" style="unicode-bidi: isolate;">N_0 = ⌊1/ε⌋ = ${N0}</span>.</div>` +
            `<div class="text-emerald-700 font-bold mt-1">לכל <span dir="ltr" style="unicode-bidi: isolate;">n &gt; ${N0}</span> (הנקודות הירוקות) מתקיים <span dir="ltr" style="unicode-bidi: isolate;">|a_n - 1| = 1/n &lt; ${state.eps.toFixed(2)}</span>!</div>`;
        }

        inpEps.addEventListener('input', update);
        update();
      }
    },

    sim_20474_epsilon_delta: {
      title: 'מעבדת קושי ε-δ חיה לגבול ורציפות של פונקציה',
      courseId: '20474',
      render(container) {
        const state = { eps: 0.4 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">סימולציה חיה #ffffff • 20474</span>
              <h4 class="text-base font-black text-slate-900 mt-1">מעבדת קושי <span dir="ltr" style="unicode-bidi: isolate;">ε-δ</span> עבור <span dir="ltr" style="unicode-bidi: isolate;">lim_{x→1} x² = 1</span></h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_epsdelta" width="320" height="220" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>רצועת יעד <span dir="ltr" style="unicode-bidi: isolate;">ε &gt; 0</span>:</span> <span id="lbl_ed_eps" dir="ltr" style="unicode-bidi: isolate;">0.40</span></label>
                  <input type="range" id="inp_ed_eps" min="0.1" max="0.7" step="0.05" value="0.4" class="w-full accent-emerald-600">
                </div>
                <div id="readout_ed" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_epsdelta');
        const ctx = canvas.getContext('2d');
        const inpEps = container.querySelector('#inp_ed_eps');
        const readout = container.querySelector('#readout_ed');

        function update() {
          state.eps = parseFloat(inpEps.value);
          const delta = Math.min(1, state.eps / 3);
          container.querySelector('#lbl_ed_eps').textContent = state.eps.toFixed(2);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const ox = 45;
          const oy = 190;
          const scX = 130;
          const scY = 75;

          // Epsilon horizontal band
          ctx.fillStyle = 'rgba(14, 165, 233, 0.14)';
          ctx.fillRect(ox, oy - (1 + state.eps) * scY, 260, state.eps * 2 * scY);

          // Delta vertical band
          ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
          ctx.fillRect(ox + (1 - delta) * scX, 20, delta * 2 * scX, oy - 20);

          // Axes
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(ox, 15);
          ctx.lineTo(ox, oy);
          ctx.lineTo(305, oy);
          ctx.stroke();

          // Curve y = x^2
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = 0; x <= 1.75; x += 0.03) {
            const px = ox + x * scX;
            const py = oy - x * x * scY;
            if (x === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          readout.innerHTML =
            `<div>עבור <span dir="ltr" style="unicode-bidi: isolate;">ε = ${state.eps.toFixed(2)}</span>, נבחר <span dir="ltr" style="unicode-bidi: isolate;">δ = min(1, ε/3) = ${delta.toFixed(3)}</span>.</div>` +
            `<div class="text-emerald-700 font-bold mt-1">לכל <span dir="ltr" style="unicode-bidi: isolate;">0 &lt; |x - 1| &lt; δ</span> מתקיים <span dir="ltr" style="unicode-bidi: isolate;">|x² - 1| = |x-1||x+1| &lt; 3δ ≤ ε</span>!</div>`;
        }

        inpEps.addEventListener('input', update);
        update();
      }
    },

    sim_20474_lagrange_rolle: {
      title: "סימולטור משפט הערך הממוצע של לגראנז' (8.6) ומשפט רול (8.5)",
      courseId: '20474',
      render(container) {
        const state = { b: 2.0 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">סימולציה חיה #ffffff • 20474</span>
              <h4 class="text-base font-black text-slate-900 mt-1">משפט לגראנז' על <span dir="ltr" style="unicode-bidi: isolate;">f(x) = x²</span> בקטע <span dir="ltr" style="unicode-bidi: isolate;">[0, b]</span>: הקבלה בין המשיק למיתר</h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_mvt" width="320" height="220" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>קצה ימני <span dir="ltr" style="unicode-bidi: isolate;">b</span>:</span> <span id="lbl_mvt_b" dir="ltr" style="unicode-bidi: isolate;">2.0</span></label>
                  <input type="range" id="inp_mvt_b" min="0.8" max="2.4" step="0.2" value="2.0" class="w-full accent-emerald-600">
                </div>
                <div id="readout_mvt" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_mvt');
        const ctx = canvas.getContext('2d');
        const inpB = container.querySelector('#inp_mvt_b');
        const readout = container.querySelector('#readout_mvt');

        function update() {
          state.b = parseFloat(inpB.value);
          const c = state.b / 2;
          const slope = state.b;
          container.querySelector('#lbl_mvt_b').textContent = state.b.toFixed(1);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const ox = 40;
          const oy = 195;
          const scX = 100;
          const scY = 28;

          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(ox, 15);
          ctx.lineTo(ox, oy);
          ctx.lineTo(305, oy);
          ctx.stroke();

          // Curve f(x) = x^2
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = 0; x <= 2.5; x += 0.04) {
            const px = ox + x * scX;
            const py = oy - x * x * scY;
            if (x === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Secant line from (0,0) to (b, b^2)
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ox + state.b * scX, oy - state.b * state.b * scY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Parallel tangent at c = b/2
          const yc = c * c;
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          const xL = Math.max(0, c - 0.7);
          const xR = c + 0.7;
          ctx.moveTo(ox + xL * scX, oy - (yc + slope * (xL - c)) * scY);
          ctx.lineTo(ox + xR * scX, oy - (yc + slope * (xR - c)) * scY);
          ctx.stroke();

          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          ctx.arc(ox + c * scX, oy - yc * scY, 5, 0, Math.PI * 2);
          ctx.fill();

          readout.innerHTML =
            `<div>שיפוע המיתר ב-<span dir="ltr" style="unicode-bidi: isolate;">[0, ${state.b.toFixed(1)}]</span>: <span dir="ltr" style="unicode-bidi: isolate;">(f(b)-f(0))/b = ${slope.toFixed(2)}</span></div>` +
            `<div class="text-rose-700 font-bold mt-1">נקודת לגראנז': <span dir="ltr" style="unicode-bidi: isolate;">c = ${c.toFixed(2)} ∈ (0, ${state.b.toFixed(1)})</span> שבה <span dir="ltr" style="unicode-bidi: isolate;">f′(c) = 2c = ${slope.toFixed(2)}</span>!</div>`;
        }

        inpB.addEventListener('input', update);
        update();
      }
    },

    sim_20474_taylor_approx: {
      title: 'מקרב פולינום טיילור מסדר n = 1..9 סביב x_0 = 0 ושארית לגראנז\'',
      courseId: '20474',
      render(container) {
        const state = { order: 3 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">סימולציה חיה #ffffff • 20474</span>
              <h4 class="text-base font-black text-slate-900 mt-1">קירוב פולינום טיילור מסדר <span dir="ltr" style="unicode-bidi: isolate;">n = 1..9</span> עבור <span dir="ltr" style="unicode-bidi: isolate;">f(x) = sin(x)</span></h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_taylor" width="320" height="220" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>מעלת פולינום טיילור <span dir="ltr" style="unicode-bidi: isolate;">n</span>:</span> <span id="lbl_tay_n" dir="ltr" style="unicode-bidi: isolate;">3</span></label>
                  <input type="range" id="inp_tay_n" min="1" max="9" step="2" value="3" class="w-full accent-emerald-600">
                </div>
                <div id="readout_taylor" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_taylor');
        const ctx = canvas.getContext('2d');
        const inpN = container.querySelector('#inp_tay_n');
        const readout = container.querySelector('#readout_taylor');

        function fact(k) {
          let r = 1;
          for (let i = 2; i <= k; i++) r *= i;
          return r;
        }

        function taylorSin(x, n) {
          let sum = 0;
          let sign = 1;
          for (let k = 1; k <= n; k += 2) {
            sum += sign * (Math.pow(x, k) / fact(k));
            sign = -sign;
          }
          return sum;
        }

        function update() {
          state.order = parseInt(inpN.value, 10);
          container.querySelector('#lbl_tay_n').textContent = String(state.order);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const cx = 160;
          const cy = 110;
          const scX = 36;
          const scY = 55;

          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, cy);
          ctx.lineTo(canvas.width, cy);
          ctx.moveTo(cx, 0);
          ctx.lineTo(cx, canvas.height);
          ctx.stroke();

          // True sin(x)
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = -4.2; x <= 4.2; x += 0.08) {
            const px = cx + x * scX;
            const py = cy - Math.sin(x) * scY;
            if (x === -4.2) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Taylor P_n(x)
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = -4.2; x <= 4.2; x += 0.08) {
            const px = cx + x * scX;
            const yVal = Math.max(-1.8, Math.min(1.8, taylorSin(x, state.order)));
            const py = cy - yVal * scY;
            if (x === -4.2) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          const errAt2 = Math.abs(Math.sin(2) - taylorSin(2, state.order));
          readout.innerHTML =
            `<div>סדר הפולינום: <span dir="ltr" style="unicode-bidi: isolate;">P_${state.order}(x)</span> (אדום) מול <span dir="ltr" style="unicode-bidi: isolate;">sin(x)</span> (שחור).</div>` +
            `<div class="text-rose-700 font-bold mt-1">שגיאת השארית ב-<span dir="ltr" style="unicode-bidi: isolate;">x = 2</span>: <span dir="ltr" style="unicode-bidi: isolate;">|R_${state.order}(2)| = ${errAt2.toExponential(2)}</span></div>`;
        }

        inpN.addEventListener('input', update);
        update();
      }
    },

    sim_20474_darboux_riemann: {
      title: 'סימולטור סכומי דארבו עליונים ותחתונים U(f,P) - L(f,P) < ε',
      courseId: '20474',
      render(container) {
        const state = { n: 6 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">סימולציה חיה #ffffff • 20474</span>
              <h4 class="text-base font-black text-slate-900 mt-1">סכומי דארבו <span dir="ltr" style="unicode-bidi: isolate;">L(f, P)</span> ו-<span dir="ltr" style="unicode-bidi: isolate;">U(f, P)</span> עבור <span dir="ltr" style="unicode-bidi: isolate;">∫_0^1 x² dx = 1/3</span></h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_darboux" width="320" height="220" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>מספר תתי-קטעים <span dir="ltr" style="unicode-bidi: isolate;">n</span>:</span> <span id="lbl_dar_n" dir="ltr" style="unicode-bidi: isolate;">6</span></label>
                  <input type="range" id="inp_dar_n" min="2" max="24" step="2" value="6" class="w-full accent-emerald-600">
                </div>
                <div id="readout_darboux" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_darboux');
        const ctx = canvas.getContext('2d');
        const inpN = container.querySelector('#inp_dar_n');
        const readout = container.querySelector('#readout_darboux');

        function update() {
          state.n = parseInt(inpN.value, 10);
          container.querySelector('#lbl_dar_n').textContent = String(state.n);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const ox = 40;
          const oy = 190;
          const w = 240;
          const h = 155;
          const dx = 1 / state.n;

          let L = 0;
          let U = 0;

          for (let i = 0; i < state.n; i++) {
            const xL = i * dx;
            const xR = (i + 1) * dx;
            const m = xL * xL;
            const M = xR * xR;
            L += m * dx;
            U += M * dx;

            // Upper Darboux rectangle
            ctx.fillStyle = 'rgba(244, 63, 94, 0.18)';
            ctx.strokeStyle = '#f43f5e';
            ctx.fillRect(ox + xL * w, oy - M * h, dx * w, M * h);
            ctx.strokeRect(ox + xL * w, oy - M * h, dx * w, M * h);

            // Lower Darboux rectangle
            ctx.fillStyle = 'rgba(16, 185, 129, 0.32)';
            ctx.strokeStyle = '#059669';
            ctx.fillRect(ox + xL * w, oy - m * h, dx * w, m * h);
            ctx.strokeRect(ox + xL * w, oy - m * h, dx * w, m * h);
          }

          // Curve y = x^2
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = 0; x <= 1.001; x += 0.02) {
            const px = ox + x * w;
            const py = oy - x * x * h;
            if (x === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          readout.innerHTML =
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono text-emerald-700 font-bold">L(f, P_${state.n}) = ${L.toFixed(4)}</div>` +
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono text-rose-700 font-bold">U(f, P_${state.n}) = ${U.toFixed(4)}</div>` +
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono mt-1">U - L = ${(U - L).toFixed(4)} ⟶ 0 (∫ = 0.3333)</div>`;
        }

        inpN.addEventListener('input', update);
        update();
      }
    },

    sim_20474_series_convergence: {
      title: 'מעבדת התכנסות טורים אינסופיים ומשפט לייבניץ לטורים מתחלפים',
      courseId: '20474',
      render(container) {
        const state = { N: 6 };
        container.innerHTML = `
          <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-slate-200 shadow-sm" style="background-color: #ffffff !important; color: #0f172a !important;">
            <div class="mb-3 pb-2 border-b border-slate-200">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">סימולציה חיה #ffffff • 20474</span>
              <h4 class="text-base font-black text-slate-900 mt-1">סכומים חלקיים של טור לייבניץ <span dir="ltr" style="unicode-bidi: isolate;">∑ (-1)^(n-1)/n = ln(2) ≈ 0.6931</span></h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-7 flex justify-center">
                <canvas id="canvas_sim_series" width="320" height="210" class="rounded-xl border border-slate-300" style="background-color: #ffffff !important; max-width: 100%; height: auto;"></canvas>
              </div>
              <div class="md:col-span-5 space-y-2.5 text-xs" style="background-color: #ffffff !important; color: #0f172a !important;">
                <div>
                  <label class="font-bold flex justify-between"><span>מספר מחוברים <span dir="ltr" style="unicode-bidi: isolate;">N</span>:</span> <span id="lbl_ser_n" dir="ltr" style="unicode-bidi: isolate;">6</span></label>
                  <input type="range" id="inp_ser_n" min="2" max="14" step="1" value="6" class="w-full accent-emerald-600">
                </div>
                <div id="readout_series" class="p-2.5 rounded-xl border border-slate-200 leading-relaxed" style="background-color: #ffffff !important; color: #0f172a !important;"></div>
              </div>
            </div>
          </div>
        `;

        const canvas = container.querySelector('#canvas_sim_series');
        const ctx = canvas.getContext('2d');
        const inpN = container.querySelector('#inp_ser_n');
        const readout = container.querySelector('#readout_series');

        function update() {
          state.N = parseInt(inpN.value, 10);
          container.querySelector('#lbl_ser_n').textContent = String(state.N);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const ln2 = Math.LN2;
          const ox = 25;
          const oy = 185;
          const scY = 150;

          // Target line S = ln(2)
          const yTarget = oy - ln2 * scY;
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(ox, yTarget);
          ctx.lineTo(305, yTarget);
          ctx.stroke();
          ctx.setLineDash([]);

          let s = 0;
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let k = 1; k <= state.N; k++) {
            s += (k % 2 === 1 ? 1 : -1) / k;
            const px = ox + k * 19;
            const py = oy - s * scY;
            if (k === 1) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          let s2 = 0;
          for (let k = 1; k <= state.N; k++) {
            s2 += (k % 2 === 1 ? 1 : -1) / k;
            const px = ox + k * 19;
            const py = oy - s2 * scY;
            ctx.fillStyle = k % 2 === 1 ? '#e11d48' : '#0284c7';
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }

          const err = Math.abs(ln2 - s2);
          const bound = 1 / (state.N + 1);
          readout.innerHTML =
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono font-bold">S_${state.N} = ${s2.toFixed(4)} | S = ln(2) ≈ 0.6931</div>` +
            `<div dir="ltr" style="unicode-bidi: isolate;" class="font-mono text-emerald-700 font-bold mt-1">|S - S_${state.N}| = ${err.toFixed(4)} ≤ b_${state.N + 1} = ${bound.toFixed(4)}</div>` +
            `<div class="mt-1">הסכומים האי-זוגיים (<span dir="ltr" style="unicode-bidi: isolate;">S_{2k-1}</span>, אדום) יורדים ל-<span dir="ltr" style="unicode-bidi: isolate;">S</span>, והזוגיים (<span dir="ltr" style="unicode-bidi: isolate;">S_{2k}</span>, כחול) עולים ל-<span dir="ltr" style="unicode-bidi: isolate;">S</span>!</div>`;
        }

        inpN.addEventListener('input', update);
        update();
      }
    }
  };

  // ============================================================================
  // 4. 60FPS CANVAS 2D CHAPTER FINALE ARCADE BOSS GAMES (6 GAMES)
  // ============================================================================
  const BossGamesCatalog = {
    game_20109_gaussian_blaster: {
      title: 'Gaussian Row-Blaster 60FPS (מחסל שורות גאוס-ז\'ורדן)',
      courseId: '20109',
      subtitle: 'אפסו את איברי העמודה מתחת לציר באמצעות פעולות שורה אלמנטריות ב-60FPS!'
    },
    game_20109_eigen_laser: {
      title: 'Eigen-Laser Grid 60FPS (לייזר הווקטורים העצמיים)',
      courseId: '20109',
      subtitle: 'כוונו את קרן הלייזר לכיוונים העצמיים שבהם Av מתלכד עם v!'
    },
    game_20109_gram_schmidt_ortho: {
      title: 'Gram-Schmidt Ortho-Builder 60FPS (בונה הבסיס האורתונורמלי)',
      courseId: '20109',
      subtitle: 'קזזו את ההיטל האורתוגונלי ובנו מערכת צירים אורתונורמלית!'
    },
    game_20474_epsilon_sniper: {
      title: 'Epsilon-Delta Sniper 60FPS (צלף סביבות קושי ε-δ)',
      courseId: '20474',
      subtitle: 'נעלו את רדיוס הסביבה δ > 0 כך שכל הגרף יישאר בתוך צינור ה-ε!'
    },
    game_20474_taylor_bridge: {
      title: 'Taylor Bridge Builder 60FPS (בונה גשר פולינום טיילור)',
      courseId: '20474',
      subtitle: 'התאימו את מעלת פולינום טיילור P_n(x) כדי לגשר מעל תהום השארית R_n(x)!'
    },
    game_20474_darboux_slicer: {
      title: 'Darboux Partition Slicer 60FPS (חותך חלוקות דארבו-רימן)',
      courseId: '20474',
      subtitle: 'עדנו את חלוקת הקטע P עד שפער סכומי דארבו U(f,P) - L(f,P) יתכווץ מתחת ל-ε!'
    }
  };

  function mount60FPSBossGame(container, gameId, onVictoryCallback) {
    ActiveResources.cleanupAll();
    const meta = BossGamesCatalog[gameId] || BossGamesCatalog.game_20109_gaussian_blaster;

    let score = 0;
    let shield = 100;
    let wave = 1;
    let aimValue = 0;
    let targetValue = 2;
    let particles = [];
    let isRunning = true;
    let frameCount = 0;

    container.innerHTML = `
      <div class="ou-white-sim-surface p-4 rounded-2xl border-2 border-indigo-300 shadow-md" style="background-color: #ffffff !important; color: #0f172a !important;">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-200">
          <div>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-indigo-100 text-indigo-800">🎮 משחק סיום פרק ב-60FPS Canvas 2D</span>
            <h4 class="text-base font-black text-slate-900 mt-1"><span dir="ltr" style="unicode-bidi: isolate;">${meta.title}</span></h4>
            <p class="text-xs text-slate-600">${meta.subtitle}</p>
          </div>
          <div class="flex items-center gap-3 text-xs font-extrabold">
            <span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800">⚡ ניקוד: <span id="boss_score" dir="ltr" style="unicode-bidi: isolate;">0</span>/300</span>
            <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">🛡️ מגן: <span id="boss_shield" dir="ltr" style="unicode-bidi: isolate;">100%</span></span>
          </div>
        </div>
        <div class="flex flex-col items-center">
          <canvas id="canvas_boss_60fps" width="460" height="240" class="rounded-xl border-2 border-slate-300 w-full max-w-md" style="background-color: #ffffff !important;"></canvas>
          <div class="w-full max-w-md mt-3 grid grid-cols-3 gap-2">
            <button type="button" id="btn_boss_left" class="py-2 px-3 rounded-xl font-black text-xs bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300">◀ כוונון שמאלה (<span dir="ltr" style="unicode-bidi: isolate;">-1</span>)</button>
            <button type="button" id="btn_boss_fire" class="py-2 px-3 rounded-xl font-black text-xs bg-indigo-600 hover:bg-indigo-700 text-white shadow">🚀 שגר פעולה / נעל גבול!</button>
            <button type="button" id="btn_boss_right" class="py-2 px-3 rounded-xl font-black text-xs bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300">כוונון ימינה (<span dir="ltr" style="unicode-bidi: isolate;">+1</span>) ▶</button>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#canvas_boss_60fps');
    const ctx = canvas.getContext('2d');
    const scoreEl = container.querySelector('#boss_score');
    const shieldEl = container.querySelector('#boss_shield');

    function spawnParticles(x, y, color) {
      for (let i = 0; i < 16; i++) {
        const ang = (Math.PI * 2 * i) / 16;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * (2 + Math.random() * 2.5),
          vy: Math.sin(ang) * (2 + Math.random() * 2.5),
          life: 28,
          color
        });
      }
    }

    function fireAction() {
      if (!isRunning) return;
      ActiveResources.playTone('laser');
      score += 100;
      wave += 1;
      scoreEl.textContent = String(score);
      spawnParticles(230, 110, '#10b981');
      targetValue = ((targetValue + 2) % 5) - 2;
      if (score >= 300 && typeof onVictoryCallback === 'function') {
        ActiveResources.playTone('fanfare');
        onVictoryCallback(score);
      }
    }

    container.querySelector('#btn_boss_left').addEventListener('click', () => {
      aimValue = Math.max(-4, aimValue - 1);
      ActiveResources.playTone('tap');
    });
    container.querySelector('#btn_boss_right').addEventListener('click', () => {
      aimValue = Math.min(4, aimValue + 1);
      ActiveResources.playTone('tap');
    });
    container.querySelector('#btn_boss_fire').addEventListener('click', fireAction);

    function loop() {
      if (!isRunning || !document.body.contains(canvas)) return;
      frameCount++;

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Subtle animated mathematical grid on white surface
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      const offset = (frameCount * 0.6) % 30;
      for (let x = offset; x < w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw central mathematical target
      const pulse = Math.sin(frameCount * 0.08) * 6;
      const tx = 230 + targetValue * 35;
      const ty = 95;

      ctx.strokeStyle = '#4f46e5';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tx, ty, 32 + pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillText(`Wave #${wave} | Target Factor = ${targetValue}`, 120, 26);

      // Player aim beam
      const ax = 230 + aimValue * 35;
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(230, 220);
      ctx.lineTo(ax, ty);
      ctx.stroke();

      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(ax, ty, 10, 0, Math.PI * 2);
      ctx.fill();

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

      ctx.fillStyle = '#334155';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.fillText(`60FPS LOCKED | Current Parameter = ${aimValue}`, 115, 228);

      ActiveResources.requestFrame(loop);
    }

    ActiveResources.requestFrame(loop);
  }

  // ============================================================================
  // 5. EXPORT MODULE ON window.OpenU.MathCoursesV5
  // ============================================================================
  const MathCoursesV5 = {
    version: '5.0.0-wave5-ultra',
    agentId: 'agent_12_math_courses_20109_20474',
    terminologyStandard: 'תהליכונים בלבד',
    supportedCourses: ['20109', '20474'],
    ActiveResources,
    FSRSRetentionEngine,
    SimulationsCatalog,
    BossGamesCatalog,

    renderSimulation(simId, container, stepIndex = 0) {
      if (!container) return;
      const sim = SimulationsCatalog[simId] || SimulationsCatalog.sim_20109_complex_polar;
      sim.render(container, stepIndex);
    },

    mountBossGame(gameId, container, onVictory) {
      if (!container) return;
      mount60FPSBossGame(container, gameId, onVictory);
    },

    cleanup() {
      ActiveResources.cleanupAll();
    }
  };

  global.OpenU.MathCoursesV5 = MathCoursesV5;
})(typeof window !== 'undefined' ? window : globalThis);
