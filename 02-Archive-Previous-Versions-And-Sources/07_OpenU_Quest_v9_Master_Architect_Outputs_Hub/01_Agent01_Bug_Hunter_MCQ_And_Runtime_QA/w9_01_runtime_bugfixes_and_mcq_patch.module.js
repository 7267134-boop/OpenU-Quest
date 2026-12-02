/**
 * ============================================================================
 * OpenU Quest — Wave 9 Master Architect Specification
 * Agent 01: Bug Hunter, American MCQ Fixer & Runtime QA Stabilizer
 * File: w9_01_runtime_bugfixes_and_mcq_patch.module.js
 * Namespace: window.OpenU.Wave9.RuntimeBugfixAndMCQPatch
 * Version: 9.0.0
 * ============================================================================
 * Additive-only runtime patcher, studio-grade MCQ & 36-Exams Hub renderer,
 * Back/Escape navigation manager, gesture-gated vibrate guard, and
 * Self-Healing Error Boundary for OpenU Quest v8.2 -> v9.0.
 * Zero external CDN dependencies. Zero dynamic code execution. 100% offline.
 */
(function initWave9Agent01BugfixAndMCQPatch(globalObj) {
  'use strict';

  const OpenU = (globalObj.OpenU = globalObj.OpenU || {});
  const Wave8 = (OpenU.Wave8 = OpenU.Wave8 || {});
  const Wave9 = (OpenU.Wave9 = OpenU.Wave9 || {});

  // Ensure EventBus exists with safe fallback
  if (!OpenU.EventBus) {
    const listeners = {};
    OpenU.EventBus = {
      on(ev, fn) {
        if (!listeners[ev]) listeners[ev] = [];
        listeners[ev].push(fn);
        return () => this.off(ev, fn);
      },
      off(ev, fn) {
        if (!listeners[ev]) return;
        listeners[ev] = listeners[ev].filter((f) => f !== fn);
      },
      emit(ev, payload) {
        (listeners[ev] || []).slice().forEach((fn) => {
          try { fn(payload); } catch (_e) { /* isolated */ }
        });
      }
    };
  }

  const Bus = OpenU.EventBus;

  // =========================================================================
  // 1. LIFECYCLE & RESOURCE TRACKING (Zero-Leak Guarantee)
  // =========================================================================
  const trackedRafs = new Set();
  const trackedIntervals = new Set();
  const trackedTimeouts = new Set();
  const trackedListeners = [];
  const patchFlags = {
    vibrate: false,
    pedagogy: false,
    nodeRouting: false,
    windowGuards: false
  };
  let hydrationPollerId = null;
  let userHasInteracted = false;

  const healthMetrics = {
    version: '9.0.0',
    agentId: 'w9_01',
    patchesInstalled: [],
    mcqsRendered: 0,
    mcqsValidated: 0,
    examsLaunched: 0,
    healedErrorsCount: 0,
    lastHealedError: null,
    blockedEarlyVibrations: 0
  };

  function safeRaf(fn) {
    const id = globalObj.requestAnimationFrame((ts) => {
      trackedRafs.delete(id);
      fn(ts);
    });
    trackedRafs.add(id);
    return id;
  }

  function safeInterval(fn, ms) {
    const id = globalObj.setInterval(fn, ms);
    trackedIntervals.add(id);
    return id;
  }

  function safeTimeout(fn, ms) {
    const id = globalObj.setTimeout(() => {
      trackedTimeouts.delete(id);
      fn();
    }, ms);
    trackedTimeouts.add(id);
    return id;
  }

  function safeListen(el, ev, fn, opts) {
    if (!el || typeof el.addEventListener !== 'function') return;
    el.addEventListener(ev, fn, opts);
    trackedListeners.push({ el, ev, fn, opts });
  }

  function cleanupLocalMount() {
    trackedRafs.forEach((id) => {
      try { globalObj.cancelAnimationFrame(id); } catch (_e) {}
    });
    trackedRafs.clear();
    trackedIntervals.forEach((id) => {
      try { globalObj.clearInterval(id); } catch (_e) {}
    });
    trackedIntervals.clear();
    trackedTimeouts.forEach((id) => {
      try { globalObj.clearTimeout(id); } catch (_e) {}
    });
    trackedTimeouts.clear();
    while (trackedListeners.length > 0) {
      const item = trackedListeners.pop();
      try { item.el.removeEventListener(item.ev, item.fn, item.opts); } catch (_e) {}
    }
  }

  // =========================================================================
  // 2. HTML ESCAPE & BIDI HELPERS
  // =========================================================================
  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripLeadingHebrewOptionLetter(htmlStr) {
    return String(htmlStr || '')
      .replace(/^\s*(?:<[^>]+>\s*)*[אבגדה]\s*[.)\-:]\s*/u, '')
      .trim();
  }

  const HEBREW_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'];

  // =========================================================================
  // 3. STUDIO-GRADE RESPONSIVE CSS FOR MCQ HUB + w8_09 COMPATIBILITY
  // =========================================================================
  function injectPatchStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('w9-01-mcq-and-bugfix-styles')) return;

    const style = document.createElement('style');
    style.id = 'w9-01-mcq-and-bugfix-styles';
    style.textContent = `
      /* ===== Wave 9 Agent 01: Complete MCQ & w8_09 Arena Stylesheet ===== */
      .w9-mcq-hub, .w8-arena-card {
        direction: rtl;
        font-family: 'Heebo', 'Rubik', 'Assistant', system-ui, -apple-system, sans-serif;
        background: #FFFFFF;
        color: #0F172A;
        border: 2px solid #E2E8F0;
        border-radius: 20px;
        padding: 16px;
        margin: 0 auto 16px auto;
        max-width: 780px;
        width: 100%;
        box-sizing: border-box;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
      }
      body.night-mode .w9-mcq-hub,
      body.night-mode .w8-arena-card,
      html[data-theme="night"] .w9-mcq-hub,
      html[data-theme="night"] .w8-arena-card {
        background: #1E293B;
        color: #F8FAFC;
        border-color: #334155;
      }

      /* White-surface invariant for all X-Ray diagrams & simulation canvases */
      .w9-mcq-hub canvas,
      .w8-arena-card canvas,
      .w8-xray-canvas {
        background-color: #ffffff !important;
        color: #0f172a !important;
        border: 2px solid #CBD5E1;
        border-radius: 14px;
        max-width: 100%;
        display: block;
        margin: 10px auto;
      }

      /* Hub Top Tabs */
      .w9-hub-tabs {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        margin-bottom: 14px;
      }
      @media (min-width: 600px) {
        .w9-hub-tabs {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
      .w9-hub-tab {
        appearance: none;
        border: 2px solid #CBD5E1;
        border-bottom: 4px solid #CBD5E1;
        background: #F8FAFC;
        color: #0F172A;
        border-radius: 14px;
        padding: 10px 8px;
        font-family: inherit;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
        text-align: center;
        transition: transform 0.08s ease, background 0.15s ease;
      }
      .w9-hub-tab:active { transform: translateY(2px); }
      .w9-hub-tab.active {
        background: #DDF4FF;
        color: #0369A1;
        border-color: #1CB0F6;
        border-bottom-color: #0284C7;
      }
      body.night-mode .w9-hub-tab, html[data-theme="night"] .w9-hub-tab {
        background: #0F172A;
        color: #E2E8F0;
        border-color: #475569;
        border-bottom-color: #334155;
      }
      body.night-mode .w9-hub-tab.active, html[data-theme="night"] .w9-hub-tab.active {
        background: #0369A1;
        color: #FFFFFF;
        border-color: #38BDF8;
        border-bottom-color: #0284C7;
      }

      /* Filter Row & Chapter Chips */
      .w9-filter-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        margin-bottom: 12px;
      }
      .w9-search-input {
        flex: 1 1 180px;
        min-width: 0;
        padding: 9px 12px;
        border: 2px solid #CBD5E1;
        border-radius: 12px;
        font-family: inherit;
        font-size: 13.5px;
        background: #FFFFFF;
        color: #0F172A;
      }
      body.night-mode .w9-search-input, html[data-theme="night"] .w9-search-input {
        background: #0F172A;
        color: #F8FAFC;
        border-color: #475569;
      }
      .w9-ch-chip {
        padding: 6px 11px;
        border-radius: 999px;
        border: 1.5px solid #CBD5E1;
        background: #F1F5F9;
        color: #1E293B;
        font-family: inherit;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }
      .w9-ch-chip.active {
        background: #58CC02;
        color: #FFFFFF;
        border-color: #46A302;
      }
      body.night-mode .w9-ch-chip, html[data-theme="night"] .w9-ch-chip {
        background: #334155;
        color: #F1F5F9;
        border-color: #475569;
      }
      body.night-mode .w9-ch-chip.active, html[data-theme="night"] .w9-ch-chip.active {
        background: #58CC02;
        color: #FFFFFF;
        border-color: #46A302;
      }

      /* Top Arena Bar & Progress */
      .w8-arena-top, .w9-q-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 12px;
        flex-wrap: wrap;
      }
      .w8-progress-track, .w9-progress-track {
        flex: 1 1 120px;
        height: 12px;
        background: #E2E8F0;
        border-radius: 999px;
        overflow: hidden;
      }
      .w8-progress-fill, .w9-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #58CC02, #22C55E);
        border-radius: 999px;
        transition: width 0.28s ease;
      }
      .w8-step-label, .w9-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        background: #F1F5F9;
        color: #0F172A;
      }
      body.night-mode .w8-step-label, body.night-mode .w9-pill,
      html[data-theme="night"] .w8-step-label, html[data-theme="night"] .w9-pill {
        background: #334155;
        color: #F8FAFC;
      }
      .w8-combo-pill { background: #FEF3C7; color: #92400E; padding: 4px 10px; border-radius: 999px; font-weight: 900; font-size: 12px; }
      .w8-timer-pill { background: #FEE2E2; color: #991B1B; padding: 4px 10px; border-radius: 999px; font-weight: 900; font-size: 12px; }

      /* Character + Prompt Bubble */
      .w8-char-row, .w9-prompt-box {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 14px;
      }
      .w8-char-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .w8-char-avatar {
        width: 56px;
        height: 56px;
        border-radius: 16px;
        background: #F0FDF4;
        border: 2px solid #BBF7D0;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .w8-char-name { font-size: 12px; font-weight: 900; color: #0369A1; }
      body.night-mode .w8-char-name, html[data-theme="night"] .w8-char-name { color: #7DD3FC; }

      .w8-prompt-bubble, .w9-question-card {
        flex: 1 1 auto;
        background: #F8FAFC;
        border: 2px solid #E2E8F0;
        border-radius: 16px;
        padding: 14px;
        font-size: 15px;
        line-height: 1.65;
        color: #0F172A;
        word-break: break-word;
      }
      body.night-mode .w8-prompt-bubble, body.night-mode .w9-question-card,
      html[data-theme="night"] .w8-prompt-bubble, html[data-theme="night"] .w9-question-card {
        background: #0F172A;
        border-color: #334155;
        color: #F8FAFC;
      }
      .w9-q-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 8px;
        font-size: 11.5px;
        font-weight: 800;
      }
      .w9-q-tag {
        padding: 3px 9px;
        border-radius: 999px;
        background: #E0F2FE;
        color: #0369A1;
      }
      body.night-mode .w9-q-tag, html[data-theme="night"] .w9-q-tag {
        background: #0C4A6E;
        color: #BAE6FD;
      }

      /* MCQ Options Column & Tactile 3D Option Buttons */
      .w8-options-col, .w9-options-col {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 14px 0;
      }
      .w8-opt-btn, .w9-opt-btn {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        width: 100%;
        text-align: right;
        padding: 12px 14px;
        border-radius: 15px;
        border: 2px solid #CBD5E1;
        border-bottom: 4px solid #CBD5E1;
        background: #FFFFFF;
        color: #0F172A;
        font-family: inherit;
        font-size: 14.5px;
        font-weight: 700;
        line-height: 1.5;
        cursor: pointer;
        transition: transform 0.08s ease, border-color 0.15s ease, background 0.15s ease;
        box-sizing: border-box;
      }
      .w8-opt-btn:hover:not(:disabled), .w9-opt-btn:hover:not(:disabled) {
        background: #F0F9FF;
        border-color: #38BDF8;
        border-bottom-color: #0284C7;
      }
      .w8-opt-btn:active:not(:disabled), .w9-opt-btn:active:not(:disabled) {
        transform: translateY(2px);
      }
      body.night-mode .w8-opt-btn, body.night-mode .w9-opt-btn,
      html[data-theme="night"] .w8-opt-btn, html[data-theme="night"] .w9-opt-btn {
        background: #1E293B;
        color: #F8FAFC;
        border-color: #475569;
        border-bottom-color: #334155;
      }
      body.night-mode .w8-opt-btn:hover:not(:disabled), body.night-mode .w9-opt-btn:hover:not(:disabled),
      html[data-theme="night"] .w8-opt-btn:hover:not(:disabled), html[data-theme="night"] .w9-opt-btn:hover:not(:disabled) {
        background: #0F172A;
        border-color: #38BDF8;
      }

      .w9-opt-letter {
        flex-shrink: 0;
        width: 28px;
        height: 28px;
        border-radius: 9px;
        background: #E2E8F0;
        color: #0F172A;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 900;
        font-size: 14px;
      }
      body.night-mode .w9-opt-letter, html[data-theme="night"] .w9-opt-letter {
        background: #334155;
        color: #F8FAFC;
      }

      .w8-opt-btn.is-correct, .w9-opt-btn.is-correct {
        background: #DCFCE7 !important;
        border-color: #22C55E !important;
        border-bottom-color: #16A34A !important;
        color: #14532D !important;
      }
      .w9-opt-btn.is-correct .w9-opt-letter {
        background: #22C55E;
        color: #FFFFFF;
      }
      .w8-opt-btn.is-wrong, .w9-opt-btn.is-wrong {
        background: #FEE2E2 !important;
        border-color: #EF4444 !important;
        border-bottom-color: #DC2626 !important;
        color: #7F1D1D !important;
      }
      .w9-opt-btn.is-wrong .w9-opt-letter {
        background: #EF4444;
        color: #FFFFFF;
      }

      /* Feedback & Distractor Explanations Panel */
      .w8-feedback-box, .w9-feedback-panel {
        margin-top: 12px;
        padding: 14px;
        border-radius: 15px;
        border: 2px solid #CBD5E1;
        background: #F8FAFC;
        color: #0F172A;
        font-size: 14px;
        line-height: 1.6;
      }
      .w9-feedback-panel.ok, .w8-feedback-box.ok {
        background: #F0FDF4;
        border-color: #4ADE80;
        color: #14532D;
      }
      .w9-feedback-panel.err, .w8-feedback-box.err {
        background: #FEF2F2;
        border-color: #F87171;
        color: #7F1D1D;
      }
      .w9-distractors-box {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px dashed rgba(15, 23, 42, 0.2);
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-size: 13px;
      }
      .w9-distractor-item {
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.85);
        color: #0F172A;
      }

      /* Action & Navigation Buttons */
      .w9-action-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: space-between;
        align-items: center;
        margin-top: 14px;
      }
      .w9-btn, .w8-next-btn, .w8-hint-btn, .w8-bucket-btn {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 10px 16px;
        border-radius: 13px;
        border: 2px solid #0284C7;
        border-bottom: 4px solid #0369A1;
        background: #1CB0F6;
        color: #FFFFFF;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 800;
        cursor: pointer;
      }
      .w9-btn:active, .w8-next-btn:active { transform: translateY(2px); }
      .w9-btn-green { background: #58CC02; border-color: #46A302; border-bottom-color: #3D8B02; }
      .w9-btn-gold { background: #F59E0B; border-color: #D97706; border-bottom-color: #B45309; color: #FFFFFF; }
      .w9-btn-ghost {
        background: #F1F5F9;
        color: #0F172A;
        border-color: #CBD5E1;
        border-bottom-color: #94A3B8;
      }
      body.night-mode .w9-btn-ghost, html[data-theme="night"] .w9-btn-ghost {
        background: #334155;
        color: #F8FAFC;
        border-color: #475569;
        border-bottom-color: #1E293B;
      }

      /* 36 Exams Grid */
      .w9-exams-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }
      @media (min-width: 600px) {
        .w9-exams-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .w9-exam-card {
        background: #F8FAFC;
        border: 2px solid #E2E8F0;
        border-radius: 16px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      body.night-mode .w9-exam-card, html[data-theme="night"] .w9-exam-card {
        background: #0F172A;
        border-color: #334155;
        color: #F8FAFC;
      }

      /* Self-Healing Error Boundary Card */
      .w9-error-boundary {
        direction: rtl;
        background: #FFFBEB;
        border: 2px solid #F59E0B;
        border-radius: 18px;
        padding: 20px;
        text-align: center;
        color: #78350F;
        max-width: 560px;
        margin: 16px auto;
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================================
  // 4. DATA NORMALIZATION (Handles options/choices/answers & prompt/question)
  // =========================================================================
  function getMasterBundle() {
    if (Wave8.PedagogyAndQuestions && typeof Wave8.PedagogyAndQuestions.getBundle === 'function') {
      const b = Wave8.PedagogyAndQuestions.getBundle();
      if (b) return b;
    }
    return Wave8.MasterQuestionsBundle || null;
  }


  function repairEmbeddedExamMcq(raw) {
    if (!raw || typeof raw !== 'object') return raw;
    const promptStr = String(raw.prompt || raw.question || raw.stem || raw.text || '').trim();
    const rawOpts = Array.isArray(raw.options) ? raw.options : [];
    const hasPlaceholderOpts = rawOpts.length >= 4 && rawOpts.every((o) => {
      const t = typeof o === 'string' ? o : String((o && (o.text || o.label)) || '');
      return /^אפשרות\s+[אבגד]['׳"]?$/.test(t.trim());
    });
    const hasEmbeddedSpoiler = /(?:הפתרון המלא|פתרון מלא|הסבר מלא)\s*:/.test(promptStr);
    if (!hasPlaceholderOpts && !hasEmbeddedSpoiler) return raw;

    let body = promptStr;
    let solutionText = String(raw.explanation || '').trim();
    const solMatch = promptStr.match(/(?:הפתרון המלא|פתרון מלא|הסבר מלא)\s*:\s*([\s\S]+)$/);
    if (solMatch) {
      body = promptStr.slice(0, solMatch.index).trim();
      solutionText = solMatch[1].trim();
    }

    const letterToIdx = { 'א': 0, 'ב': 1, 'ג': 2, 'ד': 3 };
    const idxToId = ['a', 'b', 'c', 'd'];
    let ansMatch = solutionText.match(/התשובה הנכונה היא\s*(?:תשובה\s*)?(?:סעיף\s*)?(?:אפשרות\s*)?([אבגד])['׳"\.\s,]/);
    if (!ansMatch) ansMatch = solutionText.match(/תשובה\s*:\s*([אבגד])['׳"\.\s,]?/);
    if (!ansMatch) ansMatch = solutionText.match(/נכונה\s*:\s*([אבגד])/);
    let correctIdx = ansMatch && letterToIdx[ansMatch[1]] !== undefined ? letterToIdx[ansMatch[1]] : -1;

    const optMatch = body.match(/^([\s\S]*?)\s+א[\.'\)\s]\s*([\s\S]+?)\s+ב[\.'\)\s]\s*([\s\S]+?)\s+ג[\.'\)\s]\s*([\s\S]+?)\s+ד[\.'\)\s]\s*([\s\S]+)$/);
    if (!optMatch) {
      return Object.assign({}, raw, { prompt: body, explanation: solutionText });
    }

    const cleanStem = optMatch[1].trim();
    const extractedTexts = [optMatch[2].trim(), optMatch[3].trim(), optMatch[4].trim(), optMatch[5].trim()];
    if (correctIdx < 0) {
      correctIdx = rawOpts.findIndex((o) => o && o.isCorrect);
      if (correctIdx < 0) correctIdx = 0;
    }

    const repairedOptions = extractedTexts.map((txt, idx) => ({
      id: idxToId[idx],
      text: txt,
      isCorrect: idx === correctIdx,
      explanation: idx === correctIdx ? solutionText : ('מסיח שגוי. ' + solutionText.slice(0, 280))
    }));

    return Object.assign({}, raw, {
      prompt: cleanStem,
      options: repairedOptions,
      correctIndex: correctIdx,
      explanation: solutionText,
      _w9PlaceholderRepaired: true
    });
  }

  function normalizeMcqQuestion(raw) {
    if (!raw || typeof raw !== 'object') return null;
    raw = repairEmbeddedExamMcq(raw);
    const rawOpts = Array.isArray(raw.options) && raw.options.length > 0
      ? raw.options
      : (Array.isArray(raw.choices) && raw.choices.length > 0
        ? raw.choices
        : (Array.isArray(raw.answers) ? raw.answers : []));

    if (rawOpts.length < 2) return null;

    const declaredCorrectIdx = typeof raw.correctIndex === 'number'
      ? raw.correctIndex
      : (typeof raw.correct === 'number' ? raw.correct : -1);

    const options = rawOpts.map((opt, idx) => {
      if (typeof opt === 'string') {
        return {
          id: HEBREW_LETTERS[idx] || String(idx),
          text: opt,
          isCorrect: idx === declaredCorrectIdx,
          explanation: ''
        };
      }
      return {
        id: opt.id || HEBREW_LETTERS[idx] || String(idx),
        text: opt.text || opt.label || opt.content || '',
        isCorrect: Boolean(opt.isCorrect) || (declaredCorrectIdx === idx),
        explanation: opt.explanation || opt.feedback || ''
      };
    });

    // Guarantee at least one correct option
    let correctIdx = options.findIndex((o) => o.isCorrect);
    if (correctIdx === -1) {
      correctIdx = declaredCorrectIdx >= 0 && declaredCorrectIdx < options.length ? declaredCorrectIdx : 0;
      options[correctIdx].isCorrect = true;
    }

    return {
      questionId: raw.questionId || raw.qId || raw.id || ('mcq_' + Math.random().toString(36).slice(2, 8)),
      courseNumber: String(raw.courseNumber || raw.courseId || '20594'),
      chapterId: Number(raw.chapterId || parseChapterFromSub(raw.subchapterId) || 1),
      subchapterId: String(raw.subchapterId || ''),
      topic: raw.topic || raw.title || 'שאלה אמריקאית',
      moedTitle: raw.moedTitle || '',
      semester: raw.semester || '',
      character: raw.character === 'dino' ? 'dino' : 'yossi',
      xpReward: Number(raw.xpReward || 25),
      hintHe: raw.hintHe || raw.hint || '',
      prompt: raw.prompt || raw.question || raw.stem || '',
      generalExplanation: raw.generalExplanation || raw.explanation || '',
      diagramType: raw.diagramType || '',
      type: raw.type || 'mcq_animated',
      options,
      correctIndex: correctIdx
    };
  }

  function parseChapterFromSub(subId) {
    if (!subId) return 1;
    const m = String(subId).match(/^(\d+)/);
    return m ? parseInt(m[1], 10) : 1;
  }

  function collectAllMcqs(courseFilter, chapterFilter, searchQuery) {
    const bundle = getMasterBundle();
    if (!bundle) return [];
    const pool = [];
    const courseStr = String(courseFilter || '20594');
    const sourceList = courseStr === '20594'
      ? (bundle.osQuestionsBank || [])
      : (bundle.otherCoursesQuestions || []).filter((q) => String(q.courseNumber) === courseStr);

    sourceList.forEach((raw) => {
      const q = normalizeMcqQuestion(raw);
      if (!q || !q.prompt) return;
      if (chapterFilter && chapterFilter !== 'all' && Number(q.chapterId) !== Number(chapterFilter)) return;
      if (searchQuery) {
        const hay = (q.prompt + ' ' + q.topic + ' ' + q.moedTitle + ' ' + q.options.map((o) => o.text).join(' ')).toLowerCase();
        if (!hay.includes(searchQuery.toLowerCase())) return;
      }
      pool.push(q);
    });
    return pool;
  }

  // =========================================================================
  // 5. BULLETPROOF AMERICAN MCQ PLAYER (With א/ב/ג/ד + Full Distractor Explanations)
  // =========================================================================
  function renderMcqPlayer(hostEl, questions, options) {
    const opts = options || {};
    const list = (questions || []).map(normalizeMcqQuestion).filter(Boolean);
    if (!hostEl) return;

    if (list.length === 0) {
      hostEl.innerHTML = `
        <div class="w9-question-card" style="text-align:center;">
          <strong>לא נמצאו שאלות אמריקאיות התואמות לסינון הנוכחי.</strong>
          <div style="margin-top:10px;">
            <button type="button" class="w9-btn w9-btn-ghost" data-w9-reset-filter="1">הצג את כל השאלות</button>
          </div>
        </div>
      `;
      const rb = hostEl.querySelector('[data-w9-reset-filter]');
      if (rb && typeof opts.onResetFilter === 'function') {
        safeListen(rb, 'click', opts.onResetFilter);
      }
      return;
    }

    let idx = Math.max(0, Math.min(Number(opts.startIndex || 0), list.length - 1));
    let score = 0;
    let answeredCount = 0;
    let combo = 0;
    let secondsLeft = opts.timedMinutes ? opts.timedMinutes * 60 : 0;
    let timerId = null;

    if (opts.timedMinutes) {
      timerId = safeInterval(() => {
        secondsLeft = Math.max(0, secondsLeft - 1);
        const clk = hostEl.querySelector('#w9-exam-timer');
        if (clk) {
          const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
          const s = String(secondsLeft % 60).padStart(2, '0');
          clk.textContent = '⏱️ ' + m + ':' + s;
        }
        if (secondsLeft === 0) {
          if (timerId) { globalObj.clearInterval(timerId); trackedIntervals.delete(timerId); }
          renderFinishSummary();
        }
      }, 1000);
    }

    function renderFinishSummary() {
      const pct = list.length > 0 ? Math.round((score / list.length) * 100) : 0;
      hostEl.innerHTML = `
        <div class="w9-question-card" style="text-align:center;">
          <div style="font-size:32px;margin-bottom:6px;">${pct >= 80 ? '🏆' : '💪'}</div>
          <h3 style="margin:0 0 8px 0;">סיכום סשן השאלות האמריקאיות</h3>
          <p style="margin:0 0 12px 0;font-weight:800;">ענית נכון על <span dir="ltr" style="unicode-bidi: isolate;">${score} / ${list.length}</span> שאלות (<span dir="ltr" style="unicode-bidi: isolate;">${pct}%</span>).</p>
          <div class="w9-action-row" style="justify-content:center;">
            <button type="button" class="w9-btn w9-btn-green" id="w9-mcq-restart">🔄 תרגל שוב</button>
            ${typeof opts.onBackToList === 'function' ? '<button type="button" class="w9-btn w9-btn-ghost" id="w9-mcq-back-list">📚 חזרה לבחירת פרק / בחינה</button>' : ''}
          </div>
        </div>
      `;
      safeListen(hostEl.querySelector('#w9-mcq-restart'), 'click', () => {
        idx = 0; score = 0; answeredCount = 0; combo = 0;
        renderQuestion();
      });
      if (typeof opts.onBackToList === 'function') {
        safeListen(hostEl.querySelector('#w9-mcq-back-list'), 'click', opts.onBackToList);
      }
      if (typeof opts.onComplete === 'function') {
        try { opts.onComplete({ score, total: list.length, pct }); } catch (_e) {}
      }
    }

    function renderQuestion() {
      if (idx >= list.length) {
        renderFinishSummary();
        return;
      }
      const q = list[idx];
      let answered = false;
      const pct = Math.round(((idx + 1) / list.length) * 100);
      const speakerName = q.character === 'dino' ? 'דינו' : 'פרופ׳ יוסי';

      healthMetrics.mcqsRendered += 1;
      Bus.emit('mcq:rendered', { questionId: q.questionId, chapterId: q.chapterId, index: idx, total: list.length });
      Bus.emit('character:speak', { character: q.character, questionId: q.questionId });

      hostEl.innerHTML = `
        <div class="w9-mcq-stage" data-qid="${escHtml(q.questionId)}">
          <div class="w9-q-topbar">
            <div class="w9-progress-track"><div class="w9-progress-fill" style="width:${pct}%"></div></div>
            <span class="w9-pill">שאלה <span dir="ltr" style="unicode-bidi: isolate;">${idx + 1} / ${list.length}</span></span>
            <span class="w9-pill">נכונות: <span dir="ltr" style="unicode-bidi: isolate;">${score}</span></span>
            ${combo >= 2 ? `<span class="w8-combo-pill">🔥 רצף ×${combo}</span>` : ''}
            ${opts.timedMinutes ? '<span class="w8-timer-pill" id="w9-exam-timer">⏱️ פעיל</span>' : ''}
          </div>

          <div class="w9-question-card">
            <div class="w9-q-meta">
              <span class="w9-q-tag">${escHtml(speakerName)}</span>
              <span class="w9-q-tag">פרק <span dir="ltr" style="unicode-bidi: isolate;">${q.chapterId}</span>${q.subchapterId ? ' · <span dir="ltr" style="unicode-bidi: isolate;">' + escHtml(q.subchapterId) + '</span>' : ''}</span>
              ${q.moedTitle ? `<span class="w9-q-tag">${escHtml(q.moedTitle)}</span>` : ''}
              <span class="w9-q-tag">${escHtml(q.topic)}</span>
            </div>

            <div class="w9-q-prompt" style="font-weight:800;font-size:15.5px;">${q.prompt}</div>

            ${q.hintHe ? `
              <div style="margin-top:10px;">
                <button type="button" class="w9-btn w9-btn-ghost" id="w9-hint-toggle" style="padding:6px 12px;font-size:12.5px;">💡 הצג רמז ממוקד</button>
                <div id="w9-hint-box" style="display:none;margin-top:8px;padding:10px;border-radius:12px;background:#FEF9C3;color:#713F12;font-size:13px;font-weight:700;">${q.hintHe}</div>
              </div>
            ` : ''}

            <div class="w9-options-col" id="w9-options-list">
              ${q.options.map((o, oi) => `
                <button type="button" class="w9-opt-btn" data-opt-idx="${oi}">
                  <span class="w9-opt-letter">${HEBREW_LETTERS[oi] || (oi + 1)}</span>
                  <span class="w9-opt-text">${stripLeadingHebrewOptionLetter(o.text)}</span>
                </button>
              `).join('')}
            </div>

            <div id="w9-feedback-slot" style="display:none;"></div>

            <div class="w9-action-row">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="w9-btn w9-btn-ghost" id="w9-prev-q" ${idx === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>→ הקודמת</button>
                ${typeof opts.onBackToList === 'function' ? '<button type="button" class="w9-btn w9-btn-ghost" id="w9-back-to-list">📋 רשימת מועדים</button>' : ''}
              </div>
              <button type="button" class="w9-btn w9-btn-green" id="w9-next-q">${idx + 1 < list.length ? 'השאלה הבאה ←' : 'סיים והצג ציון 🏆'}</button>
            </div>
          </div>
        </div>
      `;

      const hintBtn = hostEl.querySelector('#w9-hint-toggle');
      if (hintBtn) {
        safeListen(hintBtn, 'click', () => {
          const box = hostEl.querySelector('#w9-hint-box');
          if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
        });
      }

      const optBtns = Array.from(hostEl.querySelectorAll('.w9-opt-btn'));
      optBtns.forEach((btn) => {
        safeListen(btn, 'click', () => {
          if (answered) return;
          answered = true;
          answeredCount += 1;
          const pickedIdx = Number(btn.getAttribute('data-opt-idx'));
          const chosen = q.options[pickedIdx];
          const isCorrect = Boolean(chosen && chosen.isCorrect);

          optBtns.forEach((b, bi) => {
            b.disabled = true;
            if (q.options[bi] && q.options[bi].isCorrect) b.classList.add('is-correct');
          });
          if (!isCorrect) btn.classList.add('is-wrong');

          if (isCorrect) {
            score += 1;
            combo += 1;
            Bus.emit('xp:gained', { amount: q.xpReward, source: 'w9_01_mcq' });
          } else {
            combo = 0;
          }

          healthMetrics.mcqsValidated += 1;
          Bus.emit('mcq:validated', { questionId: q.questionId, correct: isCorrect, pickedIndex: pickedIdx, correctIndex: q.correctIndex });
          Bus.emit('question:answered', { qId: q.questionId, correct: isCorrect, character: q.character });
          if (Wave8.PedagogyAndQuestions && typeof Wave8.PedagogyAndQuestions.recordOutcome === 'function') {
            try { Wave8.PedagogyAndQuestions.recordOutcome(q, isCorrect); } catch (_e) {}
          }

          const fbSlot = hostEl.querySelector('#w9-feedback-slot');
          if (fbSlot) {
            const correctOpt = q.options[q.correctIndex] || {};
            const distractorItems = q.options.map((o, oi) => {
              const mark = o.isCorrect ? '✅' : (oi === pickedIdx ? '❌' : '•');
              const expl = o.explanation || (o.isCorrect ? (q.generalExplanation || 'זו התשובה הנכונה.') : 'מסיח שגוי.');
              return `<div class="w9-distractor-item"><strong>${mark} ${HEBREW_LETTERS[oi] || (oi + 1)}.</strong> ${expl}</div>`;
            }).join('');

            fbSlot.style.display = 'block';
            fbSlot.innerHTML = `
              <div class="w9-feedback-panel ${isCorrect ? 'ok' : 'err'}">
                <div style="font-weight:900;font-size:15px;margin-bottom:6px;">
                  ${isCorrect ? '✅ תשובה מדויקת! (+' + q.xpReward + ' XP)' : '❌ לא הפעם — התשובה הנכונה היא ' + (HEBREW_LETTERS[q.correctIndex] || (q.correctIndex + 1))}
                </div>
                ${chosen && chosen.explanation ? `<div style="margin-bottom:6px;">${chosen.explanation}</div>` : ''}
                ${q.generalExplanation ? `<div style="font-weight:700;margin-bottom:6px;">📘 הסבר עקרוני: ${q.generalExplanation}</div>` : ''}
                <div class="w9-distractors-box">
                  <div style="font-weight:900;">פירוט כל האפשרויות:</div>
                  ${distractorItems}
                </div>
              </div>
            `;
          }
        });
      });

      const prevBtn = hostEl.querySelector('#w9-prev-q');
      if (prevBtn && idx > 0) {
        safeListen(prevBtn, 'click', () => { idx -= 1; renderQuestion(); });
      }
      const nextBtn = hostEl.querySelector('#w9-next-q');
      if (nextBtn) {
        safeListen(nextBtn, 'click', () => { idx += 1; renderQuestion(); });
      }
      const backListBtn = hostEl.querySelector('#w9-back-to-list');
      if (backListBtn && typeof opts.onBackToList === 'function') {
        safeListen(backListBtn, 'click', opts.onBackToList);
      }
    }

    renderQuestion();
  }

  // =========================================================================
  // 6. FULL AMERICAN MCQ & 36-EXAMS HUB (Mountable Directly in Stage Overlay)
  // =========================================================================
  function mount(containerEl, params) {
    if (!containerEl) return { cleanup: cleanupLocalMount };
    cleanupLocalMount();
    injectPatchStyles();

    const opts = params || {};
    const bundle = getMasterBundle();
    const initialCourse = String(opts.courseId || opts.courseNumber || '20594');
    const initialChapter = opts.chapterId
      ? Number(opts.chapterId)
      : (opts.subchapterId && /^\d+/.test(String(opts.subchapterId)) ? parseChapterFromSub(opts.subchapterId) : 'all');

    let activeTab = opts.initialTab || 'mcqs'; // 'mcqs' | 'exams36' | 'arena' | 'rescue'
    let selectedChapter = opts.chapterId ? Number(opts.chapterId) : (opts.forceAllChapters ? 'all' : (opts.subchapterId ? initialChapter : 'all'));
    let searchQuery = '';

    // Direct questions queue mode (e.g. from w8_02 DialogueFeedPlayer.mountQuestions)
    if (Array.isArray(opts.questions) && opts.questions.length > 0) {
      containerEl.innerHTML = '<div class="w9-mcq-hub"><div id="w9-direct-slot"></div></div>';
      renderMcqPlayer(containerEl.querySelector('#w9-direct-slot'), opts.questions, {
        onComplete: opts.onComplete
      });
      return { cleanup: cleanupLocalMount };
    }

    if (!bundle) {
      renderErrorRecovery(containerEl, 'מאגר השאלות והבחינות טרם נטען.', () => mount(containerEl, params));
      return { cleanup: cleanupLocalMount };
    }

    const totalMcqs = collectAllMcqs(initialCourse, 'all', '').length;
    const totalExams = (bundle.examSessions36 || []).length;

    containerEl.innerHTML = `
      <div class="w9-mcq-hub" id="w9-mcq-hub-root">
        <div class="w9-hub-tabs" role="tablist">
          <button type="button" class="w9-hub-tab ${activeTab === 'mcqs' ? 'active' : ''}" data-w9-tab="mcqs">🎯 שאלות אמריקאיות (<span dir="ltr" style="unicode-bidi: isolate;">${totalMcqs}</span>)</button>
          <button type="button" class="w9-hub-tab ${activeTab === 'exams36' ? 'active' : ''}" data-w9-tab="exams36">📝 מועדי בחינות (<span dir="ltr" style="unicode-bidi: isolate;">${totalExams}</span>)</button>
          <button type="button" class="w9-hub-tab ${activeTab === 'arena' ? 'active' : ''}" data-w9-tab="arena">⚡ זירת אימון משולבת</button>
          <button type="button" class="w9-hub-tab ${activeTab === 'rescue' ? 'active' : ''}" data-w9-tab="rescue">🩹 חיזוק חולשות</button>
        </div>
        <div id="w9-hub-body"></div>
      </div>
    `;

    const hubBody = containerEl.querySelector('#w9-hub-body');

    function renderActiveTab() {
      containerEl.querySelectorAll('.w9-hub-tab').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-w9-tab') === activeTab);
      });

      if (activeTab === 'mcqs') {
        renderMcqsTab();
      } else if (activeTab === 'exams36') {
        renderExams36Tab();
      } else if (activeTab === 'arena') {
        renderClassicArenaTab();
      } else if (activeTab === 'rescue') {
        renderRescueTab();
      }
    }

    function renderMcqsTab() {
      const filtered = collectAllMcqs(initialCourse, selectedChapter, searchQuery);
      const chButtons = ['all', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((ch) => `
        <button type="button" class="w9-ch-chip ${String(selectedChapter) === String(ch) ? 'active' : ''}" data-w9-ch="${ch}">
          ${ch === 'all' ? 'כל הפרקים' : 'פרק ' + ch}
        </button>
      `).join('');

      hubBody.innerHTML = `
        <div class="w9-filter-bar">
          <input type="search" id="w9-mcq-search" class="w9-search-input" placeholder="חפש מילת מפתח (למשל: דפדוף, קיפאון, TLB, Inode, MESI)..." value="${escHtml(searchQuery)}" />
          <span class="w9-pill">נמצאו <span dir="ltr" style="unicode-bidi: isolate;">${filtered.length}</span> שאלות</span>
        </div>
        ${initialCourse === '20594' ? `<div class="w9-filter-bar">${chButtons}</div>` : ''}
        <div id="w9-mcq-player-host"></div>
      `;

      const searchEl = hubBody.querySelector('#w9-mcq-search');
      if (searchEl) {
        safeListen(searchEl, 'input', () => {
          searchQuery = searchEl.value.trim();
          const newFiltered = collectAllMcqs(initialCourse, selectedChapter, searchQuery);
          renderMcqPlayer(hubBody.querySelector('#w9-mcq-player-host'), newFiltered, {
            onResetFilter: () => { selectedChapter = 'all'; searchQuery = ''; renderMcqsTab(); }
          });
        });
      }

      hubBody.querySelectorAll('[data-w9-ch]').forEach((btn) => {
        safeListen(btn, 'click', () => {
          const val = btn.getAttribute('data-w9-ch');
          selectedChapter = val === 'all' ? 'all' : Number(val);
          renderMcqsTab();
        });
      });

      renderMcqPlayer(hubBody.querySelector('#w9-mcq-player-host'), filtered, {
        onResetFilter: () => { selectedChapter = 'all'; searchQuery = ''; renderMcqsTab(); }
      });
    }

    function renderExams36Tab() {
      const exams = bundle.examSessions36 || [];
      const bankById = new Map((bundle.osQuestionsBank || []).map((q) => [q.questionId, q]));

      hubBody.innerHTML = `
        <div style="margin-bottom:10px;font-weight:800;font-size:14px;">
          בחר מועד בחינה מתוך <span dir="ltr" style="unicode-bidi: isolate;">${exams.length}</span> מועדים רשמיים (מצב תרגול מיידי או מצב בחינה עם טיימר):
        </div>
        <div class="w9-exams-grid" id="w9-exams-list">
          ${exams.map((ex, i) => {
            const count = (ex.mcqIds || []).filter((id) => bankById.has(id)).length;
            const workoutsCount = (ex.workouts || []).length;
            return `
              <div class="w9-exam-card">
                <div style="font-weight:900;font-size:14.5px;">📄 ${escHtml(ex.displayTitle || ex.moedTitle || ('מועד #' + (i + 1)))}</div>
                <div style="font-size:12px;color:#475569;">
                  <span dir="ltr" style="unicode-bidi: isolate;">${count}</span> שאלות אמריקאיות · <span dir="ltr" style="unicode-bidi: isolate;">${workoutsCount}</span> שאלות פתוחות
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
                  <button type="button" class="w9-btn w9-btn-green" data-launch-exam="${escHtml(ex.examId)}" data-timed="0" style="padding:7px 12px;font-size:12.5px;">🎯 תרגול מיידי</button>
                  <button type="button" class="w9-btn w9-btn-gold" data-launch-exam="${escHtml(ex.examId)}" data-timed="1" style="padding:7px 12px;font-size:12.5px;">⏱️ סימולציית מבחן</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      hubBody.querySelectorAll('[data-launch-exam]').forEach((btn) => {
        safeListen(btn, 'click', () => {
          const eid = btn.getAttribute('data-launch-exam');
          const isTimed = btn.getAttribute('data-timed') === '1';
          const ex = exams.find((e) => e.examId === eid);
          if (!ex) return;
          const qs = (ex.mcqIds || []).map((id) => bankById.get(id)).filter(Boolean);
          healthMetrics.examsLaunched += 1;
          renderMcqPlayer(hubBody, qs, {
            timedMinutes: isTimed ? Math.max(10, qs.length * 3) : 0,
            onBackToList: () => renderExams36Tab()
          });
        });
      });
    }

    function renderClassicArenaTab() {
      const ch = selectedChapter === 'all' ? 1 : Number(selectedChapter);
      if (Wave8.PedagogyAndQuestions && typeof Wave8.PedagogyAndQuestions.mount === 'function') {
        const origMount = Wave8.PedagogyAndQuestions.__w9OrigMount || Wave8.PedagogyAndQuestions.mount;
        origMount(hubBody, {
          mode: 'practice',
          chapterId: ch,
          courseNumber: initialCourse,
          includeParametric: true
        });
      } else {
        renderMcqsTab();
      }
    }

    function renderRescueTab() {
      if (Wave8.PedagogyAndQuestions && typeof Wave8.PedagogyAndQuestions.buildWeaknessRescueSession === 'function') {
        const rescueQs = Wave8.PedagogyAndQuestions.buildWeaknessRescueSession();
        const normalized = rescueQs.map(normalizeMcqQuestion).filter(Boolean);
        renderMcqPlayer(hubBody, normalized.length ? normalized : collectAllMcqs(initialCourse, 'all', '').slice(0, 6), {
          onBackToList: () => { activeTab = 'mcqs'; renderActiveTab(); }
        });
      } else {
        renderMcqPlayer(hubBody, collectAllMcqs(initialCourse, 'all', '').slice(0, 6), {});
      }
    }

    containerEl.querySelectorAll('.w9-hub-tab').forEach((btn) => {
      safeListen(btn, 'click', () => {
        activeTab = btn.getAttribute('data-w9-tab');
        renderActiveTab();
      });
    });

    renderActiveTab();
    return { cleanup: cleanupLocalMount };
  }

  // =========================================================================
  // 7. GO-BEYOND: ERROR BOUNDARY & SELF-HEALING GUARD
  // =========================================================================
  function renderErrorRecovery(containerEl, message, onRetry) {
    healthMetrics.healedErrorsCount += 1;
    healthMetrics.lastHealedError = String(message || 'שגיאה לא צפויה');
    if (!containerEl) return;
    containerEl.innerHTML = `
      <div class="w9-error-boundary" role="alert">
        <div style="font-size:30px;margin-bottom:6px;">🛡️</div>
        <h3 style="margin:0 0 8px 0;">המסך שוחזר אוטומטית</h3>
        <p style="margin:0 0 14px 0;font-size:13.5px;">זוהתה תקלה זמנית בטעינת הרכיב (${escHtml(message || 'שגיאת ריצה')}). ההתקדמות שלך שמורה במלואה.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${typeof onRetry === 'function' ? '<button type="button" class="w9-btn w9-btn-green" id="w9-heal-retry">🔄 נסה שוב</button>' : ''}
          <button type="button" class="w9-btn w9-btn-ghost" id="w9-heal-home">🗺️ חזרה למפה</button>
        </div>
      </div>
    `;
    if (typeof onRetry === 'function') {
      safeListen(containerEl.querySelector('#w9-heal-retry'), 'click', onRetry);
    }
    safeListen(containerEl.querySelector('#w9-heal-home'), 'click', () => {
      if (Wave8.MasterFlagshipAssembler && typeof Wave8.MasterFlagshipAssembler.closeStage === 'function') {
        Wave8.MasterFlagshipAssembler.closeStage();
      } else {
        const ov = document.getElementById('w8-stage-overlay');
        if (ov) ov.classList.remove('open');
      }
    });
  }

  function runWithErrorBoundary(containerEl, fn, retryFn) {
    try {
      return fn();
    } catch (err) {
      renderErrorRecovery(containerEl, err && err.message ? err.message : String(err), retryFn);
      return { cleanup: cleanupLocalMount };
    }
  }

  // =========================================================================
  // 8. GLOBAL RUNTIME PATCHES (Zero-Collision Additive Layer over v8.2)
  // =========================================================================
  function attachPedagogyPatches() {
    if (patchFlags.pedagogy || !Wave8.PedagogyAndQuestions) return false;
    const ped = Wave8.PedagogyAndQuestions;

    if (!ped.__w9OrigBuildTopic && typeof ped.buildTopicArenaSession === 'function') {
      ped.__w9OrigBuildTopic = ped.buildTopicArenaSession.bind(ped);
      ped.buildTopicArenaSession = function patchedBuildTopicArenaSession(params) {
        const p = Object.assign({}, params || {});
        if (!p.courseNumber && p.courseId) p.courseNumber = String(p.courseId);
        if (!p.chapterId && p.subchapterId) p.chapterId = parseChapterFromSub(p.subchapterId);
        return ped.__w9OrigBuildTopic(p);
      };
    }

    if (!ped.__w9OrigMount && typeof ped.mount === 'function') {
      ped.__w9OrigMount = ped.mount.bind(ped);
      ped.mount = function patchedPedagogyMount(containerEl, params) {
        return runWithErrorBoundary(containerEl, () => {
          const p = Object.assign({}, params || {});
          if (p.mode === 'hub' || p.mode === 'practice' || p.mode === 'exam_node' || !p.mode) {
            return mount(containerEl, p);
          }
          return ped.__w9OrigMount(containerEl, p);
        }, () => mount(containerEl, params));
      };
    }

    if (typeof ped.mountQuestions !== 'function') {
      ped.mountQuestions = function mountQuestionsAdapter(containerEl, qOpts) {
        return runWithErrorBoundary(containerEl, () => {
          return mount(containerEl, Object.assign({}, qOpts || {}));
        }, () => mount(containerEl, qOpts));
      };
    }

    patchFlags.pedagogy = true;
    if (!healthMetrics.patchesInstalled.includes('w8_09_mcq_hub_and_param_bridge')) {
      healthMetrics.patchesInstalled.push('w8_09_mcq_hub_and_param_bridge');
    }
    return true;
  }

  function installGlobalPatches() {
    injectPatchStyles();

    // Patch A: Gesture-gated navigator.vibrate() to eliminate Chrome SEVERE interventions
    if (!patchFlags.vibrate && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      patchFlags.vibrate = true;
      const origVibrate = navigator.vibrate.bind(navigator);
      const markActive = () => { userHasInteracted = true; };
      if (typeof window !== 'undefined') {
        window.addEventListener('pointerdown', markActive, { once: true, capture: true, passive: true });
        window.addEventListener('keydown', markActive, { once: true, capture: true, passive: true });
      }
      try {
        navigator.vibrate = function safeVibrate(pattern) {
          const active = userHasInteracted || (navigator.userActivation && navigator.userActivation.hasBeenActive);
          if (!active) {
            healthMetrics.blockedEarlyVibrations += 1;
            return false;
          }
          try { return origVibrate(pattern); } catch (_e) { return false; }
        };
        healthMetrics.patchesInstalled.push('safe_vibrate_guard');
      } catch (_e) {}
    }

    // Patch B: Bridge w8_09 (PedagogyAndQuestions) — supports async Gzip/Blob module hydration
    if (!attachPedagogyPatches() && !hydrationPollerId && typeof globalObj.setInterval === 'function') {
      let attempts = 0;
      hydrationPollerId = globalObj.setInterval(() => {
        attempts += 1;
        if (attachPedagogyPatches() || attempts >= 50) {
          globalObj.clearInterval(hydrationPollerId);
          hydrationPollerId = null;
        }
      }, 120);
    }

    // Patch C: Route *.E (Chapter Exam) and *.M (Mid-Chapter Review) map nodes to Chapter MCQs!
    if (!patchFlags.nodeRouting) {
      patchFlags.nodeRouting = true;
      Bus.on('node:open', (payload) => {
      const nid = String((payload && (payload.nodeId || payload.subchapterId || payload.id)) || (typeof payload === 'string' ? payload : '')).trim();
      const examNodeMatch = nid.match(/^(\d+)\.[EM]$/i);
      if (!examNodeMatch) return;

      const chNum = parseInt(examNodeMatch[1], 10);
      const isMid = /\.M$/i.test(nid);
      // Defer 1 microtask so we override v8.2's fallback-to-1.1 cleanly
      safeTimeout(() => {
        const ov = document.getElementById('w8-stage-overlay');
        const body = document.getElementById('w8-stage-body');
        const title = document.getElementById('w8-stage-title');
        if (!ov || !body) return;
        if (Wave8.DialogueFeedPlayer && typeof Wave8.DialogueFeedPlayer.cleanup === 'function') {
          try { Wave8.DialogueFeedPlayer.cleanup(); } catch (_e) {}
        }
        ov.classList.add('open');
        if (title) {
          title.textContent = isMid
            ? 'חיזוק אמצע פרק ' + chNum + ' — שאלות אמריקאיות'
            : 'מבחן מסכם פרק ' + chNum + ' — שאלות אמריקאיות';
        }
        mount(body, { mode: 'exam_node', chapterId: chNum, initialTab: 'mcqs', courseId: '20594' });
      }, 0);
    });
      healthMetrics.patchesInstalled.push('exam_and_mid_node_routing');
    }

    // Patch D: Escape key + Mobile Back button cleanly closes stage overlay & cleans up resources
    if (!patchFlags.windowGuards && typeof window !== 'undefined') {
      patchFlags.windowGuards = true;
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const ov = document.getElementById('w8-stage-overlay');
          if (ov && ov.classList.contains('open')) {
            cleanupLocalMount();
            if (Wave8.MasterFlagshipAssembler && typeof Wave8.MasterFlagshipAssembler.closeStage === 'function') {
              Wave8.MasterFlagshipAssembler.closeStage();
            } else {
              ov.classList.remove('open');
            }
          }
        }
      });

      // Global Self-Healing Error listener (never crashes the app silently)
      window.addEventListener('error', (ev) => {
        healthMetrics.healedErrorsCount += 1;
        healthMetrics.lastHealedError = ev && ev.message ? ev.message : 'runtime_error';
      });
      healthMetrics.patchesInstalled.push('escape_back_and_error_boundary');
    }
  }

  // =========================================================================
  // 9. WAVE 9 CONTRACT EXPORT
  // =========================================================================
  const RuntimeBugfixAndMCQPatch = {
    version: '9.0.0',
    agentId: 'w9_01',
    namespace: 'window.OpenU.Wave9.RuntimeBugfixAndMCQPatch',
    init(appContext) {
      installGlobalPatches();
      return {
        status: 'initialized',
        version: '9.0.0',
        patchesInstalled: healthMetrics.patchesInstalled.slice()
      };
    },
    mount,
    mountMcqPlayer: renderMcqPlayer,
    cleanup() {
      cleanupLocalMount();
      if (Wave8.PedagogyAndQuestions && typeof Wave8.PedagogyAndQuestions.cleanup === 'function') {
        try { Wave8.PedagogyAndQuestions.cleanup(); } catch (_e) {}
      }
    },
    getHealthStatus() {
      const bundle = getMasterBundle();
      return Object.assign({}, healthMetrics, {
        activeRafs: trackedRafs.size,
        activeIntervals: trackedIntervals.size,
        activeTimeouts: trackedTimeouts.size,
        activeListeners: trackedListeners.length,
        bundleLoaded: Boolean(bundle),
        totalOsMcqsAvailable: collectAllMcqs('20594', 'all', '').length,
        totalExamsAvailable: bundle && Array.isArray(bundle.examSessions36) ? bundle.examSessions36.length : 0
      });
    },
    installGlobalPatches,
    normalizeMcqQuestion,
    repairEmbeddedExamMcq,
    collectAllMcqs,
    runWithErrorBoundary
  };

  Wave9.RuntimeBugfixAndMCQPatch = RuntimeBugfixAndMCQPatch;

  // Auto-install safely if DOM is already interactive
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installGlobalPatches);
    } else {
      installGlobalPatches();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = RuntimeBugfixAndMCQPatch;
  }
})(typeof window !== 'undefined' ? window : globalThis);
