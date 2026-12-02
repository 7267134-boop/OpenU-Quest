/**
 * OpenU Quest 20594 — Chapter 1 Finale Game Module (F01: Kernel Gatekeeper & Syscall Router)
 * Pure ES6 Module + window.OpenU.F01 registration (Zero MCQs, 3-Wave State Machine, #ffffff Canvas)
 */
export class KernelGatekeeperGame {
  constructor(containerEl, gameConfig, callbacks = {}) {
    this.container = containerEl;
    this.config = gameConfig;
    this.callbacks = callbacks;
    this.state = {
      machineState: 'WAVE_1_FIREWALL',
      xpEarned: 0,
      mistakes: 0,
      combo: 0,
      stars: 0,
      w1Idx: 0,
      w1Feedback: null,
      w2NextExpectedOrder: 1,
      w2CompletedIds: [],
      w2Feedback: null,
      w3Idx: 0,
      w3Feedback: null
    };
    this.render();
  }

  computeStars() {
    const xp = this.state.xpEarned;
    if (xp >= 450) return 3;
    if (xp >= 300) return 2;
    if (xp >= 150) return 1;
    return 1;
  }

  emitTelemetry(type, payload) {
    if (typeof this.callbacks.onEvent === 'function') {
      this.callbacks.onEvent({ type, ...payload });
    }
  }

  render() {
    if (!this.container || !this.config) return;
    const f = this.state;
    const fg = this.config;
    const stars = this.computeStars();
    f.stars = stars;

    let bodyHtml = '';
    if (f.machineState === 'WAVE_1_FIREWALL') {
      const w1 = fg.waves[0];
      const ev = w1.eventsQueue[f.w1Idx];
      bodyHtml = `
        <div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:16px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:8px;margin-bottom:10px;">
            <strong style="font-size:13px;color:#0c4a6e;">${w1.title}</strong>
            <span style="font-size:11px;font-weight:700;background:#f1f5f9;padding:2px 8px;border-radius:8px;">אירוע ${f.w1Idx + 1} / ${w1.eventsQueue.length}</span>
          </div>
          <p style="font-size:12px;color:#475569;margin-bottom:10px;">${w1.instruction}</p>
          <div style="border:2px solid #1e293b;border-radius:12px;padding:10px;background:#fff;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:6px;">
              <span style="color:#64748b;font-weight:700;">PSW Mode Bit:</span>
              <span dir="ltr" style="font-family:monospace;font-weight:800;">${ev.pswModeBit}</span>
            </div>
            <div dir="ltr" style="background:#0f172a;color:#38bdf8;font-family:monospace;font-size:13px;font-weight:700;padding:8px 10px;border-radius:8px;margin-bottom:6px;">
              CPU_IR &gt; ${ev.asm}
            </div>
            <div style="font-size:12px;color:#334155;">${ev.desc}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${w1.targetActions.map(act => `
              <button type="button" data-w1-act="${act.id}" style="width:100%;text-align:right;padding:10px 12px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:800;font-size:12px;cursor:pointer;">
                ${act.label}
              </button>
            `).join('')}
          </div>
          ${f.w1Feedback ? `
            <div style="margin-top:10px;padding:10px;border-radius:12px;font-size:12px;background:${f.w1Feedback.ok ? '#ecfdf5' : '#fff1f2'};border:1px solid ${f.w1Feedback.ok ? '#6ee7b7' : '#fda4af'};">
              <strong>${f.w1Feedback.ok ? '✅ החלטה נכונה!' : '⚠️ כשל הגנה!'}</strong>
              <p style="margin:4px 0 0;">${f.w1Feedback.text}</p>
              ${f.w1Feedback.ok ? `<button type="button" id="f01-mod-w1-next" style="margin-top:8px;padding:6px 14px;border-radius:8px;background:#059669;color:#fff;font-weight:800;border:none;cursor:pointer;">המשך &larr;</button>` : ''}
            </div>
          ` : ''}
        </div>
      `;
    } else if (f.machineState === 'WAVE_2_SYSCALL_ASSEMBLER') {
      const w2 = fg.waves[1];
      const displayOrder = [3, 1, 5, 2, 7, 4, 6].map(ord => w2.orderedPipeline.find(x => x.stepOrder === ord));
      bodyHtml = `
        <div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:16px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:8px;margin-bottom:10px;">
            <strong style="font-size:13px;color:#312e81;">${w2.title}</strong>
            <span style="font-size:11px;font-weight:700;background:#eef2ff;padding:2px 8px;border-radius:8px;">${f.w2CompletedIds.length} / 7</span>
          </div>
          <p style="font-size:12px;color:#475569;margin-bottom:10px;">${w2.instruction}</p>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${displayOrder.map(item => {
              const done = f.w2CompletedIds.includes(item.stepId);
              return `
                <button type="button" data-w2-order="${item.stepOrder}" data-w2-id="${item.stepId}" ${done ? 'disabled' : ''} style="width:100%;text-align:right;padding:9px 11px;border-radius:10px;border:1px solid ${done ? '#34d399' : '#cbd5e1'};background:${done ? '#ecfdf5' : '#fff'};font-weight:700;font-size:12px;cursor:pointer;">
                  ${done ? `✅ [שלב ${item.stepOrder}] ` : '🧩 '} ${item.label}
                </button>
              `;
            }).join('')}
          </div>
          ${f.w2CompletedIds.length === 7 ? `
            <button type="button" id="f01-mod-w2-next" style="margin-top:10px;width:100%;padding:10px;border-radius:10px;background:#059669;color:#fff;font-weight:800;border:none;cursor:pointer;">🎉 המשך ל-Wave 3 &larr;</button>
          ` : ''}
        </div>
      `;
    } else if (f.machineState === 'WAVE_3_ARCH_CRISIS') {
      const w3 = fg.waves[2];
      const scen = w3.scenarios[f.w3Idx];
      bodyHtml = `
        <div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:16px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:8px;margin-bottom:10px;">
            <strong style="font-size:13px;color:#065f46;">${w3.title}</strong>
            <span style="font-size:11px;font-weight:700;background:#ecfdf5;padding:2px 8px;border-radius:8px;">משבר ${f.w3Idx + 1} / ${w3.scenarios.length}</span>
          </div>
          <div style="background:#fffbeb;border-right:4px solid #f59e0b;padding:10px;border-radius:10px;margin-bottom:10px;font-size:12px;">
            <strong>${scen.title}</strong>
            <p style="margin:4px 0 0;">${scen.crisisDesc}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${scen.options.map((opt, idx) => `
              <button type="button" data-w3-opt="${idx}" style="width:100%;text-align:right;padding:10px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-size:12px;font-weight:700;cursor:pointer;">
                <div>${opt.label}</div>
                <div dir="ltr" style="font-family:monospace;font-size:10px;color:#64748b;margin-top:4px;">Perf: ${opt.perfScore}% | Isolation: ${opt.isolationScore}%</div>
              </button>
            `).join('')}
          </div>
          ${f.w3Feedback ? `
            <div style="margin-top:10px;padding:10px;border-radius:12px;font-size:12px;background:${f.w3Feedback.ok ? '#ecfdf5' : '#fff1f2'};border:1px solid ${f.w3Feedback.ok ? '#6ee7b7' : '#fda4af'};">
              <strong>${f.w3Feedback.ok ? '✅ פתרון ארכיטקטוני מדויק!' : '⚠️ בחירה שגויה!'}</strong>
              <p style="margin:4px 0 0;">${f.w3Feedback.text}</p>
              ${f.w3Feedback.ok ? `<button type="button" id="f01-mod-w3-next" style="margin-top:8px;padding:6px 14px;border-radius:8px;background:#059669;color:#fff;font-weight:800;border:none;cursor:pointer;">המשך &larr;</button>` : ''}
            </div>
          ` : ''}
        </div>
      `;
    } else {
      bodyHtml = `
        <div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:16px;padding:20px;text-align:center;">
          <div style="font-size:28px;">${'⭐'.repeat(stars)}</div>
          <h3 style="margin:8px 0;font-size:16px;">ניצחון מלא במשחק הסיום F01!</h3>
          <p style="font-size:12px;color:#475569;">XP: ${f.xpEarned} | שגיאות: ${f.mistakes} | כוכבים: ${stars}/3</p>
        </div>
      `;
    }

    this.container.innerHTML = bodyHtml;
    this.bindEvents();
  }

  bindEvents() {
    const f = this.state;
    const fg = this.config;
    this.container.querySelectorAll('[data-w1-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-w1-act');
        const ev = fg.waves[0].eventsQueue[f.w1Idx];
        if (chosen === ev.correctAction) {
          f.xpEarned += 40;
          f.combo++;
          f.w1Feedback = { ok: true, text: ev.feedbackSuccess };
          this.emitTelemetry('correct', { wave: 1, xp: 40 });
        } else {
          f.mistakes++;
          f.combo = 0;
          f.xpEarned = Math.max(0, f.xpEarned - 15);
          f.w1Feedback = { ok: false, text: ev.feedbackFail };
          this.emitTelemetry('mistake', { wave: 1 });
        }
        this.render();
      });
    });
    const w1Next = this.container.querySelector('#f01-mod-w1-next');
    if (w1Next) {
      w1Next.addEventListener('click', () => {
        f.w1Feedback = null;
        if (f.w1Idx < fg.waves[0].eventsQueue.length - 1) f.w1Idx++;
        else { f.xpEarned += 80; f.machineState = 'WAVE_2_SYSCALL_ASSEMBLER'; }
        this.render();
      });
    }
    this.container.querySelectorAll('[data-w2-order]').forEach(btn => {
      btn.addEventListener('click', () => {
        const order = parseInt(btn.getAttribute('data-w2-order'), 10);
        const id = btn.getAttribute('data-w2-id');
        if (order === f.w2NextExpectedOrder) {
          f.w2CompletedIds.push(id);
          f.w2NextExpectedOrder++;
          f.xpEarned += 35;
          this.emitTelemetry('correct', { wave: 2, step: order });
        } else {
          f.mistakes++;
          f.xpEarned = Math.max(0, f.xpEarned - 15);
          this.emitTelemetry('mistake', { wave: 2, step: order });
        }
        this.render();
      });
    });
    const w2Next = this.container.querySelector('#f01-mod-w2-next');
    if (w2Next) {
      w2Next.addEventListener('click', () => {
        f.xpEarned += 80;
        f.machineState = 'WAVE_3_ARCH_CRISIS';
        this.render();
      });
    }
    this.container.querySelectorAll('[data-w3-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-w3-opt'), 10);
        const opt = fg.waves[2].scenarios[f.w3Idx].options[idx];
        if (opt.isCorrect) {
          f.xpEarned += 60;
          f.w3Feedback = { ok: true, text: opt.feedback };
          this.emitTelemetry('correct', { wave: 3 });
        } else {
          f.mistakes++;
          f.xpEarned = Math.max(0, f.xpEarned - 15);
          f.w3Feedback = { ok: false, text: opt.feedback };
          this.emitTelemetry('mistake', { wave: 3 });
        }
        this.render();
      });
    });
    const w3Next = this.container.querySelector('#f01-mod-w3-next');
    if (w3Next) {
      w3Next.addEventListener('click', () => {
        f.w3Feedback = null;
        if (f.w3Idx < fg.waves[2].scenarios.length - 1) f.w3Idx++;
        else {
          f.xpEarned += 100;
          f.machineState = 'VICTORY_SUMMARY';
          if (typeof this.callbacks.onComplete === 'function') {
            this.callbacks.onComplete({ xp: f.xpEarned, stars: this.computeStars(), mistakes: f.mistakes });
          }
        }
        this.render();
      });
    }
  }
}

if (typeof window !== 'undefined') {
  window.OpenU = window.OpenU || {};
  window.OpenU.F01 = KernelGatekeeperGame;
}
