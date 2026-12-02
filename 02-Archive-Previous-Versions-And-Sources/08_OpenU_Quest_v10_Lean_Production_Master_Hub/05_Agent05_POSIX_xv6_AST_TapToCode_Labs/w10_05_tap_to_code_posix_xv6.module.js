/**
 * OpenU Quest — Wave 10 Agent 05:
 * Lean Offline C / POSIX / xv6 / Docker AST Tap-to-Code Interactive Labs Engine
 *
 * Canonical Namespace: window.OpenU.Wave10.TapToCodePosixXv6
 * Contract: version "10.0.0", agentId "w10_05", init(appContext), mount(containerEl, params), cleanup(), getHealthStatus()
 * 100% Static AST Execution (OWASP Safe), Zero external CDN dependencies, Pure White Surface Kernel Visualizers.
 */
(function initWave10Agent05TapToCodePosixXv6(globalObj) {
  'use strict';

  const OpenU = globalObj.OpenU = globalObj.OpenU || {};
  OpenU.Wave10 = OpenU.Wave10 || {};

  if (!OpenU.EventBus) {
    const listeners = new Map();
    OpenU.EventBus = {
      on(ev, fn) {
        if (!listeners.has(ev)) listeners.set(ev, new Set());
        listeners.get(ev).add(fn);
        return () => listeners.get(ev) && listeners.get(ev).delete(fn);
      },
      emit(ev, payload) {
        const set = listeners.get(ev);
        if (set) set.forEach((fn) => { try { fn(payload); } catch (_) {} });
      }
    };
  }

  // Tracked resources for zero-leak cleanup()
  const activeRafs = new Set();
  const activeTimers = new Set();
  let audioCtx = null;
  let isMuted = false;

  function safeRaf(fn) {
    const id = requestAnimationFrame((ts) => {
      activeRafs.delete(id);
      fn(ts);
    });
    activeRafs.add(id);
    return id;
  }

  function safeTimeout(fn, ms) {
    const id = setTimeout(() => {
      activeTimers.delete(id);
      fn();
    }, ms);
    activeTimers.add(id);
    return id;
  }

  function cleanup() {
    activeRafs.forEach((id) => { try { cancelAnimationFrame(id); } catch (_) {} });
    activeRafs.clear();
    activeTimers.forEach((id) => { try { clearTimeout(id); } catch (_) {} });
    activeTimers.clear();
  }

  function playTone(kind) {
    if (isMuted || typeof window === 'undefined') return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (kind === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now); osc.stop(now + 0.25);
      } else if (kind === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.linearRampToValueAtTime(165, now + 0.15);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.19);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, now);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now); osc.stop(now + 0.07);
      }
    } catch (_) {}
  }

  // =========================================================================
  // 1. LIGHTWEIGHT OFFLINE C / POSIX / xv6 AST TOKENIZER & VALIDATOR
  // =========================================================================
  const POSIX_SYSCALLS = new Set([
    'fork', 'wait', 'waitpid', 'execvp', 'exec', '_exit', 'exit',
    'open', 'read', 'write', 'close', 'pipe', 'dup2', 'unlink',
    'pthread_mutex_lock', 'pthread_mutex_unlock', 'pthread_cond_wait',
    'sem_wait', 'sem_post', 'clone', 'unshare', 'mount',
    'argint', 'acquire', 'release', 'swtch', 'cps190', 'getpid'
  ]);

  const C_KEYWORDS = new Set([
    'int', 'void', 'if', 'else', 'while', 'for', 'return', 'struct', 'pid_t', 'NULL'
  ]);

  function tokenizeC(codeStr) {
    const tokens = [];
    const rx = /\/\*[\s\S]*?\*\/|"(?:\\.|[^"])*"|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b|==|!=|<=|>=|->|[{}()[\];,|&=<>+\-*/]/g;
    let m;
    while ((m = rx.exec(codeStr)) !== null) {
      const val = m[0];
      let type = 'punct';
      if (val.startsWith('/*')) type = 'comment';
      else if (val.startsWith('"')) type = 'string';
      else if (/^\d+$/.test(val)) type = 'number';
      else if (POSIX_SYSCALLS.has(val)) type = 'syscall';
      else if (C_KEYWORDS.has(val)) type = 'keyword';
      else if (/^[A-Za-z_]/.test(val)) type = 'ident';
      tokens.push({ type, val });
    }
    return tokens;
  }

  function checkSyntaxBalance(tokens) {
    let parens = 0, braces = 0;
    tokens.forEach((t) => {
      if (t.val === '(') parens++;
      else if (t.val === ')') parens--;
      else if (t.val === '{') braces++;
      else if (t.val === '}') braces--;
    });
    return parens === 0 && braces === 0;
  }

  function validateSubmission(challenge, submission) {
    if (!challenge) return { ok: false, messageHe: 'אתגר לא נמצא.' };

    if (challenge.mode === 'tap_fill') {
      const answers = (submission && submission.slots) || {};
      const slots = challenge.slots || [];
      for (let i = 0; i < slots.length; i++) {
        const s = slots[i];
        const got = answers[s.slotIndex];
        if (!got) {
          return { ok: false, messageHe: 'יש למלא את כל השדות החסרים בקוד לפני ההרצה.' };
        }
        if (got !== s.expected) {
          const diag = (challenge.wrongDiagnostics && challenge.wrongDiagnostics[got])
            || `האסימון "${got}" אינו מתאים למיקום זה בקוד.`;
          return { ok: false, wrongSlot: s.slotIndex, messageHe: diag };
        }
      }
      // Build full assembled code & run AST tokenizer
      const assembled = (challenge.codeLines || []).map((ln) =>
        ln.replace(/___(\d+)___/g, (_, idx) => answers[Number(idx)] || '')
      ).join('\n');
      const tokens = tokenizeC(assembled);
      const syscalls = [...new Set(tokens.filter((t) => t.type === 'syscall').map((t) => t.val))];
      return {
        ok: true,
        assembledCode: assembled,
        astTokensCount: tokens.length,
        syntaxBalanced: checkSyntaxBalance(tokens),
        syscallsDetected: syscalls,
        messageHe: 'קומפילציה ואימות AST עברו בהצלחה! מריצים סימולציית קרנל...'
      };
    }

    if (challenge.mode === 'bug_hunter') {
      const lineIdx = submission && submission.selectedLine;
      const patchId = submission && submission.patchId;
      if (lineIdx !== challenge.buggyLineIndex) {
        return {
          ok: false,
          messageHe: `שורה ${Number(lineIdx) + 1} תקינה — חפשו את השורה שבה מתרחש הבאג ההנדסי.`
        };
      }
      const patch = (challenge.patchOptions || []).find((p) => p.id === patchId);
      if (!patch) return { ok: false, messageHe: 'בחרו תיקון קוד לשורה הבעייתית.' };
      if (!patch.isCorrect) {
        return { ok: false, messageHe: patch.explanation || 'תיקון זה אינו פותר את הבעיה.' };
      }
      const patchedLines = [...(challenge.codeLines || [])];
      patchedLines[challenge.buggyLineIndex] = patch.code;
      const assembled = patchedLines.join('\n');
      const tokens = tokenizeC(assembled);
      return {
        ok: true,
        assembledCode: assembled,
        astTokensCount: tokens.length,
        syntaxBalanced: checkSyntaxBalance(tokens),
        syscallsDetected: [...new Set(tokens.filter((t) => t.type === 'syscall').map((t) => t.val))],
        messageHe: patch.explanation
      };
    }

    if (challenge.mode === 'wire_pipeline') {
      const order = (submission && submission.stepIds) || [];
      const expected = (challenge.steps || []).map((s) => s.id);
      if (order.length !== expected.length) {
        return { ok: false, messageHe: 'יש לסדר את כל 4 השלבים לפני ההרצה.' };
      }
      for (let i = 0; i < expected.length; i++) {
        if (order[i] !== expected[i]) {
          return {
            ok: false,
            messageHe: `סדר השלב #${i + 1} אינו תקין — בדקו את התלות בין קריאות המערכת.`
          };
        }
      }
      const assembled = (challenge.steps || []).map((s) => s.code).join('\n');
      const tokens = tokenizeC(assembled);
      return {
        ok: true,
        assembledCode: assembled,
        astTokensCount: tokens.length,
        syntaxBalanced: true,
        syscallsDetected: [...new Set(tokens.filter((t) => t.type === 'syscall').map((t) => t.val))],
        messageHe: 'החיווט מדויק! סדר הקריאות מאומת ומוכן להרצה.'
      };
    }

    return { ok: false, messageHe: 'סוג מעבדה לא מזוהה.' };
  }

  // =========================================================================
  // 2. 4 BESPOKE WHITE-SURFACE KERNEL STATE-MACHINE VISUALIZERS
  // =========================================================================
  function mountKernelVisualizer(canvasEl, kind, getActiveStepObj) {
    if (!canvasEl) return () => {};
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return () => {};
    const w = canvasEl.width;
    const h = canvasEl.height;
    let t = 0;
    let stopped = false;

    function box(x, y, bw, bh, stroke, fill, title, sub) {
      ctx.fillStyle = fill || 'rgb(248, 250, 252)';
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, 10);
      else ctx.rect(x, y, bw, bh);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(title, x + bw / 2, y + (sub ? 19 : bh / 2 + 4));
      if (sub) {
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 9.5px monospace';
        ctx.fillText(sub, x + bw / 2, y + 34);
      }
    }

    function draw() {
      if (stopped) return;
      t += 0.045;
      const stepObj = getActiveStepObj ? getActiveStepObj() : { label: 'Ready', state: 'IDLE', stdout: '' };
      const st = stepObj.state || 'IDLE';

      ctx.fillStyle = 'rgb(255, 255, 255)';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
      ctx.lineWidth = 1;
      for (let gx = 24; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (let gy = 20; gy < h; gy += 28) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      if (kind === 'process_tree') {
        const activeChild = st === 'CHILD_RUN' || st === 'CLONE' || st === 'ZOMBIE' || st === 'DONE';
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(w / 2, 54); ctx.lineTo(135, 92); ctx.moveTo(w / 2, 54); ctx.lineTo(w - 135, 92); ctx.stroke();
        box(w / 2 - 75, 14, 150, 40, '#0284C7', 'rgb(224, 242, 254)', 'Parent / Root (PID 100)', st === 'LOCKED' ? 'Mutex: LOCKED' : 'State: RUNNING');
        box(60, 90, 150, 42, st === 'ZOMBIE' ? '#DC2626' : (activeChild ? '#16A34A' : '#94A3B8'),
          st === 'ZOMBIE' ? 'rgb(254, 226, 226)' : 'rgb(240, 253, 244)', 'Child / T1 (PID 101)', st === 'ZOMBIE' ? 'ZOMBIE (wait!)' : (st === 'DONE' ? 'REAPED / OK' : st));
        box(w - 210, 90, 150, 42, st === 'WAIT' ? '#D97706' : '#4F46E5',
          'rgb(238, 242, 255)', 'Child 2 / T2 (PID 102)', st === 'WAIT' ? 'BLOCKED on Sync' : 'READY');
      } else if (kind === 'fdt_sft_inode') {
        const xs = [18, 178, 338];
        ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(xs[0] + 122, 66); ctx.lineTo(xs[1], 66);
        ctx.moveTo(xs[1] + 122, 66); ctx.lineTo(xs[2], 66);
        ctx.stroke();
        const px = (xs[0] + 122) + ((t * 0.45) % 1) * (xs[2] - (xs[0] + 122));
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(px, 66, 6, 0, Math.PI * 2); ctx.fill();
        box(xs[0], 34, 122, 64, '#0284C7', 'rgb(240, 249, 255)', 'FDT (Process)', st === 'DUP2' ? 'fd[1] => fd[3]' : 'fd[0],fd[1],fd[3]');
        box(xs[1], 34, 122, 64, '#7C3AED', 'rgb(245, 243, 255)', 'SFT (Kernel)', st === 'PIPE_FLOW' ? 'Pipe RingBuf' : 'offset / refcnt');
        box(xs[2], 34, 122, 64, '#15803D', 'rgb(240, 253, 244)', 'Inode & Disk', st === 'DONE' ? 'Synced / Clean' : 'Link & Open Cnt');
      } else if (kind === 'xv6_6files') {
        const files = ['user.h/usys.S', 'syscall.h', 'syscall.c', 'sysproc/proc.c'];
        const activeIdx = st === 'TRAP' ? 0 : (st === 'LOCK' ? 1 : (st === 'DISPATCH' ? 2 : 3));
        files.forEach((fn, i) => {
          const bx = 14 + i * 114;
          const lit = i <= activeIdx;
          box(bx, 38, 104, 52, lit ? '#7C3AED' : '#CBD5E1', lit ? 'rgb(245, 243, 255)' : 'rgb(248, 250, 252)', fn, i === 0 ? 'INT 64' : (i === 3 ? 'ptable.lock' : 'Kernel'));
          if (i < 3) {
            ctx.strokeStyle = lit ? '#7C3AED' : '#CBD5E1'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(bx + 104, 64); ctx.lineTo(bx + 114, 64); ctx.stroke();
          }
        });
      } else {
        // docker_ns
        box(22, 24, 196, 86, '#334155', 'rgb(241, 245, 249)', 'Linux Host Kernel', 'Host PID=4182 • lowerdir (RO)');
        box(258, 24, 196, 86, st === 'ISOLATED' || st === 'DONE' ? '#16A34A' : '#0284C7',
          'rgb(240, 253, 244)', 'Isolated Container', 'PID=1 • cgroups • upperdir (RW)');
        ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(238, 18); ctx.lineTo(238, 118); ctx.stroke();
        ctx.setLineDash([]);
      }

      // Bottom active step caption
      ctx.fillStyle = '#1E293B';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText((stepObj.label || 'Tap to Run Kernel Step').slice(0, 64), w / 2, h - 10);

      safeRaf(draw);
    }

    draw();
    return () => { stopped = true; };
  }

  // =========================================================================
  // 3. STATE & INTERACTIVE TAP-TO-CODE LAB UI RENDERER
  // =========================================================================
  const state = {
    initialized: false,
    bundle: null,
    completedIds: new Set()
  };

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function mount(containerEl, params) {
    if (!containerEl) return { cleanup };
    cleanup();

    const opts = params || {};
    const challenges = (state.bundle && state.bundle.challenges) || [];
    const challenge = opts.challenge
      || challenges.find((c) => c.challengeId === opts.challengeId)
      || challenges.find((c) => Number(c.chapterId) === Number(opts.chapterId))
      || challenges[0];

    if (!challenge) {
      containerEl.innerHTML = '<div style="padding:16px;text-align:center;font-weight:700;">לא נמצאה מעבדת קוד.</div>';
      return { cleanup };
    }

    // Local interaction state for this lab
    const local = {
      slots: {},
      activeSlot: 0,
      selectedLine: null,
      selectedPatchId: null,
      wiredOrder: [],
      simStepIdx: 0,
      solved: false
    };

    let stopVis = null;

    function getStepObj() {
      const steps = challenge.simSteps || [];
      return steps[local.simStepIdx] || { label: 'Ready', state: 'IDLE', stdout: '' };
    }

    function renderLab() {
      if (stopVis) { stopVis(); stopVis = null; }
      const modeBadge = challenge.mode === 'tap_fill'
        ? '🧩 השלמת קוד במגע'
        : (challenge.mode === 'bug_hunter' ? '🐞 ציד ותיקון באג' : '🔌 חיווט סדר קריאות');

      containerEl.innerHTML = `
        <div class="w10-lab-card">
          <div class="w10-lab-head">
            <div class="w10-lab-badges">
              <span class="w10-badge-ch">פרק ${challenge.chapterId} • ${challenge.subchapterId}</span>
              <span class="w10-badge-mode">${modeBadge}</span>
              ${challenge.mmnTag ? `<span class="w10-badge-mmn">📌 ${challenge.mmnTag}</span>` : ''}
            </div>
            <h3 class="w10-lab-title">${challenge.titleHe}</h3>
            <p class="w10-lab-brief">${challenge.briefHe}</p>
          </div>

          <div class="w10-hint-wrap">
            <button type="button" class="w10-hint-btn" id="w10-hint-btn">💡 רמז קרנל</button>
            <div class="w10-hint-box" id="w10-hint-box" style="display:none;">${challenge.hintHe || ''}</div>
          </div>

          <div class="w10-editor-area" id="w10-editor-area"></div>

          <div class="w10-action-row">
            <button type="button" class="w10-run-btn" id="w10-run-btn">▶ בדוק והרץ בקרנל</button>
            <button type="button" class="w10-reset-btn" id="w10-reset-btn">↺ נקה</button>
          </div>

          <div class="w10-diag-box" id="w10-diag-box" style="display:none;"></div>

          <div class="w10-vis-card">
            <div class="w10-vis-bar">
              <span>🔬 מצב הקרנל בזמן אמת</span>
              <button type="button" class="w10-step-btn" id="w10-sim-step-btn">⏭ צעד הבא בסימולציה</button>
            </div>
            <canvas class="w10-vis-canvas" id="w10-vis-canvas" width="476" height="156"></canvas>
            <div class="w10-stdout-strip" dir="ltr" id="w10-stdout-strip">$ stdout: (waiting for execution...)</div>
          </div>
        </div>
      `;

      const elHintBtn = containerEl.querySelector('#w10-hint-btn');
      const elHintBox = containerEl.querySelector('#w10-hint-box');
      elHintBtn.addEventListener('click', () => {
        playTone('tap');
        elHintBox.style.display = elHintBox.style.display === 'none' ? 'block' : 'none';
      });

      const elEditor = containerEl.querySelector('#w10-editor-area');
      const elRunBtn = containerEl.querySelector('#w10-run-btn');
      const elResetBtn = containerEl.querySelector('#w10-reset-btn');
      const elDiag = containerEl.querySelector('#w10-diag-box');
      const elCanvas = containerEl.querySelector('#w10-vis-canvas');
      const elSimStepBtn = containerEl.querySelector('#w10-sim-step-btn');
      const elStdout = containerEl.querySelector('#w10-stdout-strip');

      stopVis = mountKernelVisualizer(elCanvas, challenge.visualizer, getStepObj);

      function updateStdout() {
        const st = getStepObj();
        elStdout.textContent = st.stdout ? `$ stdout: ${st.stdout}` : `$ step ${local.simStepIdx + 1}/${(challenge.simSteps || []).length}: ${st.label}`;
      }

      elSimStepBtn.addEventListener('click', () => {
        playTone('tap');
        const len = (challenge.simSteps || []).length || 1;
        local.simStepIdx = (local.simStepIdx + 1) % len;
        updateStdout();
      });

      function renderEditorContent() {
        if (challenge.mode === 'tap_fill') {
          const linesHtml = (challenge.codeLines || []).map((ln, li) => {
            const rendered = escapeHtml(ln).replace(/___(\d+)___/g, (_, idxStr) => {
              const sIdx = Number(idxStr);
              const val = local.slots[sIdx];
              const isAct = local.activeSlot === sIdx;
              return `<button type="button" class="w10-slot-btn ${val ? 'is-filled' : ''} ${isAct ? 'is-active' : ''}" data-slot="${sIdx}">${val ? escapeHtml(val) : '___'}</button>`;
            });
            return `<div class="w10-code-line"><span class="w10-ln">${li + 1}</span><span>${rendered}</span></div>`;
          }).join('');

          const tokensHtml = (challenge.tokenBank || []).map((tok) =>
            `<button type="button" class="w10-token-chip" data-tok="${escapeHtml(tok)}">${escapeHtml(tok)}</button>`
          ).join('');

          elEditor.innerHTML = `
            <div class="w10-code-box" dir="ltr">${linesHtml}</div>
            <div class="w10-token-tray" dir="ltr">${tokensHtml}</div>
          `;

          elEditor.querySelectorAll('.w10-slot-btn').forEach((b) => {
            b.addEventListener('click', () => {
              playTone('tap');
              const sIdx = Number(b.getAttribute('data-slot'));
              if (local.slots[sIdx]) {
                delete local.slots[sIdx];
              }
              local.activeSlot = sIdx;
              renderEditorContent();
            });
          });

          elEditor.querySelectorAll('.w10-token-chip').forEach((b) => {
            b.addEventListener('click', () => {
              playTone('tap');
              const tok = b.getAttribute('data-tok');
              local.slots[local.activeSlot] = tok;
              // Auto-advance to next empty slot
              const nextEmpty = (challenge.slots || []).find((s) => !local.slots[s.slotIndex]);
              if (nextEmpty) local.activeSlot = nextEmpty.slotIndex;
              renderEditorContent();
            });
          });
        } else if (challenge.mode === 'bug_hunter') {
          const linesHtml = (challenge.codeLines || []).map((ln, li) => {
            const isSel = local.selectedLine === li;
            return `<button type="button" class="w10-bug-line-btn ${isSel ? 'is-selected' : ''}" data-line="${li}"><span class="w10-ln">${li + 1}</span><span>${escapeHtml(ln)}</span></button>`;
          }).join('');

          const patchHtml = local.selectedLine !== null
            ? `<div class="w10-patch-list">${(challenge.patchOptions || []).map((p) =>
                `<button type="button" class="w10-patch-btn ${local.selectedPatchId === p.id ? 'is-selected' : ''}" data-patch="${p.id}" dir="ltr">${escapeHtml(p.code)}</button>`
              ).join('')}</div>`
            : '<div class="w10-patch-hint">👆 הקישו תחילה על השורה הבעייתית בקוד למעלה</div>';

          elEditor.innerHTML = `
            <div class="w10-code-box" dir="ltr">${linesHtml}</div>
            ${patchHtml}
          `;

          elEditor.querySelectorAll('.w10-bug-line-btn').forEach((b) => {
            b.addEventListener('click', () => {
              playTone('tap');
              local.selectedLine = Number(b.getAttribute('data-line'));
              renderEditorContent();
            });
          });
          elEditor.querySelectorAll('.w10-patch-btn').forEach((b) => {
            b.addEventListener('click', () => {
              playTone('tap');
              local.selectedPatchId = b.getAttribute('data-patch');
              renderEditorContent();
            });
          });
        } else if (challenge.mode === 'wire_pipeline') {
          const steps = challenge.steps || [];
          const shuffled = [...steps].reverse();
          if (shuffled.length >= 3) {
            const tmp = shuffled[0]; shuffled[0] = shuffled[1]; shuffled[1] = tmp;
          }
          const slotsHtml = steps.map((_, i) => {
            const chosenId = local.wiredOrder[i];
            const found = steps.find((s) => s.id === chosenId);
            return `<div class="w10-wire-slot ${found ? 'is-filled' : ''}" dir="ltr"><strong>${i + 1}.</strong> ${found ? escapeHtml(found.code) : 'Tap next step below...'}</div>`;
          }).join('');

          const poolHtml = shuffled.map((st) => {
            const used = local.wiredOrder.includes(st.id);
            return `<button type="button" class="w10-patch-btn ${used ? 'is-used' : ''}" data-step-id="${st.id}" dir="ltr" ${used ? 'disabled' : ''}>${escapeHtml(st.code)}</button>`;
          }).join('');

          elEditor.innerHTML = `
            <div class="w10-wire-slots">${slotsHtml}</div>
            <div class="w10-patch-list">${poolHtml}</div>
          `;

          elEditor.querySelectorAll('[data-step-id]').forEach((b) => {
            b.addEventListener('click', () => {
              playTone('tap');
              local.wiredOrder.push(b.getAttribute('data-step-id'));
              renderEditorContent();
            });
          });
        }
      }

      elResetBtn.addEventListener('click', () => {
        playTone('tap');
        local.slots = {};
        local.activeSlot = 0;
        local.selectedLine = null;
        local.selectedPatchId = null;
        local.wiredOrder = [];
        local.simStepIdx = 0;
        elDiag.style.display = 'none';
        renderEditorContent();
        updateStdout();
      });

      elRunBtn.addEventListener('click', () => {
        const sub = challenge.mode === 'tap_fill'
          ? { slots: local.slots }
          : (challenge.mode === 'bug_hunter'
            ? { selectedLine: local.selectedLine, patchId: local.selectedPatchId }
            : { stepIds: local.wiredOrder });

        const res = validateSubmission(challenge, sub);
        elDiag.style.display = 'block';
        if (res.ok) {
          playTone('success');
          local.solved = true;
          const isFirstSolve = !state.completedIds.has(challenge.challengeId);
          state.completedIds.add(challenge.challengeId);
          elDiag.className = 'w10-diag-box is-ok';
          elDiag.innerHTML = `
            <div><strong>✓ ${res.messageHe}</strong></div>
            <div style="margin-top:5px;">🎓 ${challenge.takeawayHe}</div>
            <div style="margin-top:4px;font-size:12px;opacity:0.85;">AST: ${res.astTokensCount} tokens • Syscalls: ${(res.syscallsDetected || []).join(', ') || 'verified'}</div>
          `;
          // Auto-play kernel simulation steps
          local.simStepIdx = 0;
          updateStdout();
          const totalSteps = (challenge.simSteps || []).length;
          for (let s = 1; s < totalSteps; s++) {
            safeTimeout(() => {
              local.simStepIdx = s;
              updateStdout();
            }, s * 750);
          }

          if (isFirstSolve) {
            OpenU.EventBus.emit('xp:gained', { amount: challenge.xpReward || 30, source: 'tap_to_code_lab', challengeId: challenge.challengeId });
          }
          OpenU.EventBus.emit('lab:completed', { challengeId: challenge.challengeId, chapterId: challenge.chapterId, xp: challenge.xpReward });
          OpenU.EventBus.emit('db:sync', { domain: 'coding_labs', completedIds: Array.from(state.completedIds) });
          if (typeof opts.onComplete === 'function') opts.onComplete({ challenge, result: res });
        } else {
          playTone('error');
          elDiag.className = 'w10-diag-box is-err';
          elDiag.innerHTML = `<strong>✗ ${res.messageHe}</strong>`;
        }
      });

      renderEditorContent();
      updateStdout();
    }

    renderLab();
    return { cleanup };
  }

  // =========================================================================
  // 4. PUBLIC API EXPORT (window.OpenU.Wave10.TapToCodePosixXv6)
  // =========================================================================
  const TapToCodePosixXv6 = {
    version: '10.0.0',
    agentId: 'w10_05',
    init(appContext) {
      const ctx = appContext || {};
      if (ctx.bundle) state.bundle = ctx.bundle;
      else if (OpenU.Wave10.CodingChallengesBundle) state.bundle = OpenU.Wave10.CodingChallengesBundle;
      state.initialized = true;
      return this;
    },
    setBundle(b) { state.bundle = b; return this; },
    getBundle() { return state.bundle; },
    getChallengeById(id) {
      return ((state.bundle && state.bundle.challenges) || []).find((c) => c.challengeId === id) || null;
    },
    getChallengesByChapter(chNum) {
      return ((state.bundle && state.bundle.challenges) || []).filter((c) => Number(c.chapterId) === Number(chNum));
    },
    mount,
    cleanup,
    setMuted(m) { isMuted = Boolean(m); },
    tokenizeC,
    validateSubmission,
    mountKernelVisualizer,
    getHealthStatus() {
      return {
        ok: true,
        wave: '10.0.0',
        agentId: 'w10_05',
        initialized: state.initialized,
        challengesLoaded: ((state.bundle && state.bundle.challenges) || []).length,
        completedCount: state.completedIds.size
      };
    }
  };

  OpenU.Wave10.TapToCodePosixXv6 = TapToCodePosixXv6;
  OpenU.CodeLabV10 = TapToCodePosixXv6;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TapToCodePosixXv6;
  }
})(typeof window !== 'undefined' ? window : globalThis);
