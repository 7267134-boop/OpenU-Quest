/**
 * OpenU Quest — Wave 10 Agent 04: Active Discovery 15-Second Micro-Prediction & Adaptive Coach Widget
 * File: w10_04_active_discovery_widget.module.js
 * Namespace: window.OpenU.Wave10.ActiveDiscoveryWidget
 * Security: 100% Vanilla JS, zero CDN, zero dynamic code evaluation, strict cleanup().
 */
(function (root, factory) {
  'use strict';
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    const OpenU = (root.OpenU = root.OpenU || {});
    const Wave10 = (OpenU.Wave10 = OpenU.Wave10 || {});
    Wave10.ActiveDiscoveryWidget = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function (global) {
  'use strict';

  const OpenU = (global && (global.OpenU = global.OpenU || {})) || {};
  if (!OpenU.EventBus) {
    const listeners = {};
    OpenU.EventBus = {
      on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); return () => this.off(evt, fn); },
      off(evt, fn) { if (listeners[evt]) listeners[evt] = listeners[evt].filter((f) => f !== fn); },
      emit(evt, payload) { (listeners[evt] || []).forEach((fn) => { try { fn(payload); } catch (_) {} }); }
    };
  }

  let promptsBundle = null;
  let activeContainers = [];
  const STYLE_ID = 'ou-w10-04-discovery-styles';

  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      .w10ad-card { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; direction: rtl; background: #ffffff; border: 2px solid #bae6fd; border-radius: 20px; padding: 16px; box-shadow: 0 10px 26px rgba(2, 132, 199, 0.10); color: #0f172a; }
      .w10ad-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
      .w10ad-pill { background: #e0f2fe; color: #0369a1; border-radius: 999px; padding: 4px 11px; font-size: 12px; font-weight: 800; }
      .w10ad-timer { background: #fef3c7; color: #92400e; border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 800; }
      .w10ad-q { font-size: 15px; font-weight: 900; line-height: 1.5; margin: 0 0 12px; color: #0f172a; }
      .w10ad-opts { display: grid; gap: 8px; }
      .w10ad-opt { text-align: right; min-height: 46px; padding: 10px 14px; border-radius: 14px; border: 2px solid #cbd5e1; background: #f8fafc; color: #0f172a; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: border-color 0.14s ease, background 0.14s ease, transform 0.08s ease; }
      .w10ad-opt:hover { border-color: #0ea5e9; background: #f0f9ff; }
      .w10ad-opt:active { transform: translateY(1px); }
      .w10ad-opt.ok { background: #dcfce7; border-color: #16a34a; color: #14532d; }
      .w10ad-opt.err { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
      .w10ad-reveal { margin-top: 12px; padding: 12px 14px; border-radius: 14px; background: #f0f9ff; border: 1.5px solid #7dd3fc; display: none; }
      .w10ad-reveal.show { display: block; }
      .w10ad-rev-title { font-size: 13px; font-weight: 900; color: #0369a1; margin-bottom: 4px; }
      .w10ad-rev-body { font-size: 13.5px; line-height: 1.55; color: #0f172a; font-weight: 600; margin-bottom: 8px; }
      .w10ad-hook { font-size: 12.5px; font-weight: 800; color: #065f46; background: #dcfce7; padding: 7px 10px; border-radius: 10px; display: inline-block; }
    `;
    document.head.appendChild(st);
  }

  function getPromptForSubchapter(subchapterId) {
    if (!promptsBundle || !Array.isArray(promptsBundle.prompts)) return null;
    return promptsBundle.prompts.find((p) => String(p.subchapterId) === String(subchapterId)) || null;
  }

  function listPrompts(filter = {}) {
    const list = (promptsBundle && promptsBundle.prompts) || [];
    return list.filter((p) => {
      if (filter.chapterNumber && Number(p.chapterNumber) !== Number(filter.chapterNumber)) return false;
      if (filter.subchapterId && String(p.subchapterId) !== String(filter.subchapterId)) return false;
      return true;
    });
  }

  function mount(containerEl, params = {}) {
    injectStyles();
    if (!containerEl) return null;
    const prompt = params.prompt || getPromptForSubchapter(params.subchapterId) || ((promptsBundle && promptsBundle.prompts) || [])[0];
    if (!prompt) {
      containerEl.textContent = 'לא נמצאה שאלת חיזוי ליחידה זו.';
      return null;
    }

    const startedMs = Date.now();
    let answered = false;

    containerEl.innerHTML = `
      <div class="w10ad-card" data-prompt-id="${prompt.promptId}">
        <div class="w10ad-top">
          <span class="w10ad-pill">גילוי אקטיבי עם מעיין • תת-פרק ${prompt.subchapterId}</span>
          <span class="w10ad-timer">אתגר חיזוי • ${prompt.estimatedSec} שניות</span>
        </div>
        <h4 class="w10ad-q">${prompt.questionHe}</h4>
        <div class="w10ad-opts">
          ${prompt.options.map((o, idx) => `<button type="button" class="w10ad-opt" data-idx="${idx}">${o.textHe}</button>`).join('')}
        </div>
        <div class="w10ad-reveal" data-role="reveal">
          <div class="w10ad-rev-title" data-role="revTitle"></div>
          <div class="w10ad-rev-body" data-role="revBody"></div>
          <div class="w10ad-hook">בואו לבדוק בסימולציה: ${prompt.simulationHookHe}</div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll('.w10ad-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.idx);
        const isCorrect = chosen === prompt.correctIndex;
        const elapsedMs = Date.now() - startedMs;

        containerEl.querySelectorAll('.w10ad-opt').forEach((b) => {
          const i = Number(b.dataset.idx);
          if (i === prompt.correctIndex) b.classList.add('ok');
          else if (i === chosen && !isCorrect) b.classList.add('err');
        });

        const revEl = containerEl.querySelector('[data-role="reveal"]');
        const titleEl = containerEl.querySelector('[data-role="revTitle"]');
        const bodyEl = containerEl.querySelector('[data-role="revBody"]');
        if (revEl && titleEl && bodyEl) {
          titleEl.textContent = isCorrect ? 'חיזוי מדויק! בואו לראות את זה קורה:' : 'הפתעה מעניינת — הנה מה שקורה בפועל:';
          bodyEl.textContent = (isCorrect ? '' : prompt.counterIntuitiveTrapHe + ' ') + prompt.revealAfterSimHe;
          revEl.classList.add('show');
        }

        // Feed result directly into unified FSRS-6 & Birdbrain engine if loaded
        if (OpenU.FSRS6 && typeof OpenU.FSRS6.loadOrMigrateState === 'function') {
          try {
            const st = OpenU.FSRS6.loadOrMigrateState();
            const qProxy = { questionId: prompt.promptId, chapterId: prompt.chapterNumber, difficulty: 'medium' };
            const upd = OpenU.FSRS6.updateAdaptiveAbility(st.ability, qProxy, isCorrect, elapsedMs);
            st.ability = upd.abilityState;
            const prevCard = st.cards[prompt.promptId] || OpenU.FSRS6.createEmptyCard(prompt.promptId, { chapterId: prompt.chapterNumber, subchapterId: prompt.subchapterId });
            st.cards[prompt.promptId] = OpenU.FSRS6.scheduleCard(prevCard, upd.inferredFsrsRating, Date.now());
            st.activeDiscoveryCompleted[prompt.promptId] = { isCorrect, ts: Date.now() };
            OpenU.FSRS6.saveState(st);
          } catch (_) {}
        }

        OpenU.EventBus.emit('discovery:predicted', {
          promptId: prompt.promptId,
          subchapterId: prompt.subchapterId,
          chapterNumber: prompt.chapterNumber,
          isCorrect,
          elapsedMs
        });
        if (typeof params.onPredicted === 'function') {
          params.onPredicted({ prompt, isCorrect, elapsedMs });
        }
      });
    });

    activeContainers.push(containerEl);
    return { unmount: () => { containerEl.innerHTML = ''; } };
  }

  function cleanup() {
    activeContainers.forEach((el) => { try { el.innerHTML = ''; } catch (_) {} });
    activeContainers = [];
  }

  function init(appContext = {}) {
    injectStyles();
    if (appContext && appContext.activeDiscoveryBundle) {
      promptsBundle = appContext.activeDiscoveryBundle;
    }
    return true;
  }

  return {
    version: '10.0.0',
    agentId: 'w10_04',
    init,
    mount,
    cleanup,
    setBundle(b) { promptsBundle = b; },
    getPromptForSubchapter,
    listPrompts,
    getHealthStatus() {
      return {
        ok: true,
        version: '10.0.0',
        agentId: 'w10_04',
        promptsLoaded: promptsBundle ? (promptsBundle.prompts || []).length : 0
      };
    }
  };
});
