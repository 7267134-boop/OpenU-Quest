/**
 * OpenU Quest — Wave 9 Agent 02: Academic Accuracy Auditor, Patch Applier, 40 OpenU Exam Traps & Concept Graph
 * File: w9_02_academic_accuracy_auditor.module.js
 * Namespace: window.OpenU.Wave9.AcademicAccuracyAuditor
 * Contract: Wave9Contract (version "9.0.0", agentId "w9_02", init, mount, cleanup, getHealthStatus)
 * Security: 100% Vanilla JS, zero dynamic code evaluation, zero external CDN dependencies.
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const Wave9 = (OpenU.Wave9 = OpenU.Wave9 || {});

  if (!OpenU.EventBus) {
    const listeners = {};
    OpenU.EventBus = {
      on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); return () => this.off(evt, fn); },
      off(evt, fn) { if (listeners[evt]) listeners[evt] = listeners[evt].filter((f) => f !== fn); },
      emit(evt, payload) { (listeners[evt] || []).forEach((fn) => { try { fn(payload); } catch (_) {} }); }
    };
  }

  let patchesBundle = null;
  let initialized = false;
  let mountedContainers = [];

  const STYLE_ID = 'ou-w9-02-academic-styles';
  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      .w9a-wrap { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; direction: rtl; color: #0f172a; background: #ffffff; border: 2px solid #e2e8f0; border-radius: 20px; padding: 16px; box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08); }
      .w9a-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 12px; }
      .w9a-title { margin: 0; font-size: 17px; font-weight: 900; color: #0f172a; }
      .w9a-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
      .w9a-tab { border: 2px solid #cbd5e1; background: #f8fafc; color: #334155; border-radius: 999px; padding: 5px 11px; font-size: 12px; font-weight: 800; cursor: pointer; }
      .w9a-tab.active { background: #0284c7; color: #ffffff; border-color: #0369a1; }
      .w9a-grid { display: grid; gap: 10px; }
      .w9a-trap { background: #fffbeb; border: 1.5px solid #fcd34d; border-radius: 14px; padding: 11px 14px; }
      .w9a-trap-h { font-size: 13.5px; font-weight: 900; color: #92400e; margin-bottom: 4px; }
      .w9a-trap-b { font-size: 13px; line-height: 1.55; color: #0f172a; font-weight: 600; }
      .w9a-edge { background: #f0f9ff; border: 1.5px solid #bae6fd; border-radius: 12px; padding: 9px 12px; font-size: 13px; font-weight: 700; color: #0f172a; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .w9a-badge { background: #0284c7; color: #ffffff; border-radius: 8px; padding: 2px 8px; font-size: 11.5px; font-weight: 800; direction: ltr; unicode-bidi: isolate; }
    `;
    document.head.appendChild(st);
  }

  function applyPatchesToQuestions(questionsBank) {
    if (!patchesBundle || !Array.isArray(questionsBank)) return { patched: 0, added: 0 };
    const fixMap = {};
    (patchesBundle.chapterSubchapterTaxonomyFixes || []).forEach((f) => { fixMap[f.questionId] = f; });
    let patched = 0;
    questionsBank.forEach((q) => {
      const fx = fixMap[q.questionId];
      if (fx) {
        q.chapterId = fx.newChapterId;
        q.subchapterId = fx.newSubchapterId;
        patched += 1;
      }
    });
    const existingIds = new Set(questionsBank.map((q) => q.questionId));
    let added = 0;
    (patchesBundle.missingSubchapterMcqAdditions || []).forEach((nq) => {
      if (!existingIds.has(nq.questionId)) {
        questionsBank.push(nq);
        existingIds.add(nq.questionId);
        added += 1;
      }
    });
    return { patched, added };
  }

  function applyPatchesToDialogues(dialoguesBundle) {
    if (!patchesBundle || !dialoguesBundle || !Array.isArray(dialoguesBundle.subchapters)) return { titlesFixed: 0, enrichmentsAdded: 0 };
    const titleMap = {};
    (patchesBundle.w808BidiTitlePatches || []).forEach((p) => { titleMap[p.subchapterId] = p.newTitle; });
    const enrichMap = {};
    (patchesBundle.academicEnrichmentPatches || []).forEach((p) => {
      (enrichMap[p.subchapterId] = enrichMap[p.subchapterId] || []).push(p);
    });
    let titlesFixed = 0;
    let enrichmentsAdded = 0;
    dialoguesBundle.subchapters.forEach((sc) => {
      if (titleMap[sc.subchapterId]) {
        sc.title = titleMap[sc.subchapterId];
        titlesFixed += 1;
      }
      const adds = enrichMap[sc.subchapterId];
      if (adds && adds.length) {
        sc.w9AcademicNotes = adds.map((a) => a.exactAcademicAdditionHe);
        enrichmentsAdded += adds.length;
      }
    });
    return { titlesFixed, enrichmentsAdded };
  }

  function init(appContext = {}) {
    injectStyles();
    if (appContext && appContext.academicPatchesBundle) {
      patchesBundle = appContext.academicPatchesBundle;
    }
    initialized = true;
    return true;
  }

  function mount(containerEl, params = {}) {
    injectStyles();
    if (!containerEl) return null;
    const bundle = params.bundle || patchesBundle;
    if (!bundle) {
      containerEl.textContent = 'טען חבילת ביקורת אקדמית להצגת מלכודות הבוחן.';
      return null;
    }
    let activeChapter = Number(params.chapter) || 1;
    let activeView = params.view === 'graph' ? 'graph' : 'traps';

    function render() {
      const cards = bundle.examTrapCards10Chapters || [];
      const card = cards.find((c) => c.chapter === activeChapter) || cards[0];
      const edges = bundle.crossChapterConceptGraph || [];

      const chBtns = cards.map((c) =>
        `<button type="button" class="w9a-tab ${activeView === 'traps' && c.chapter === activeChapter ? 'active' : ''}" data-ch="${c.chapter}">פרק ${c.chapter}</button>`
      ).join('');

      const bodyHtml = activeView === 'graph'
        ? `<div class="w9a-grid">${edges.map((e) => `<div class="w9a-edge"><span class="w9a-badge">${e.from} → ${e.to}</span><span>${e.relationHe}</span></div>`).join('')}</div>`
        : `<div class="w9a-grid">${(card ? card.traps : []).map((t) => `<div class="w9a-trap"><div class="w9a-trap-h">${t.trapHe}</div><div class="w9a-trap-b">${t.howToSpotHe}</div></div>`).join('')}</div>`;

      containerEl.innerHTML = `
        <div class="w9a-wrap">
          <div class="w9a-head">
            <h3 class="w9a-title">${activeView === 'graph' ? 'מפת קישורים צולבים בין פרקים (20594)' : (card ? card.titleHe : 'מלכודות בוחן')}</h3>
            <button type="button" class="w9a-tab ${activeView === 'graph' ? 'active' : ''}" data-view="graph">מפת קישורים צולבים (${edges.length})</button>
          </div>
          <div class="w9a-tabs">${chBtns}</div>
          ${bodyHtml}
        </div>
      `;

      containerEl.querySelectorAll('[data-ch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeView = 'traps';
          activeChapter = Number(btn.dataset.ch);
          render();
        });
      });
      const gBtn = containerEl.querySelector('[data-view="graph"]');
      if (gBtn) {
        gBtn.addEventListener('click', () => {
          activeView = activeView === 'graph' ? 'traps' : 'graph';
          render();
        });
      }
    }

    render();
    mountedContainers.push(containerEl);
    return { unmount: () => { containerEl.innerHTML = ''; } };
  }

  function cleanup() {
    mountedContainers.forEach((el) => { try { el.innerHTML = ''; } catch (_) {} });
    mountedContainers = [];
  }

  function getHealthStatus() {
    return {
      ok: true,
      agentId: 'w9_02',
      version: '9.0.0',
      initialized,
      patchesLoaded: Boolean(patchesBundle),
      examTrapChapters: patchesBundle ? (patchesBundle.examTrapCards10Chapters || []).length : 0,
      crossChapterEdges: patchesBundle ? (patchesBundle.crossChapterConceptGraph || []).length : 0
    };
  }

  Wave9.AcademicAccuracyAuditor = {
    version: '9.0.0',
    agentId: 'w9_02',
    init,
    mount,
    cleanup,
    getHealthStatus,
    setBundle(b) { patchesBundle = b; },
    applyPatchesToQuestions,
    applyPatchesToDialogues,
    getExamTraps(chapter) {
      if (!patchesBundle) return [];
      const found = (patchesBundle.examTrapCards10Chapters || []).find((c) => c.chapter === Number(chapter));
      return found ? found.traps : [];
    },
    getConceptGraph() {
      return patchesBundle ? (patchesBundle.crossChapterConceptGraph || []) : [];
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
