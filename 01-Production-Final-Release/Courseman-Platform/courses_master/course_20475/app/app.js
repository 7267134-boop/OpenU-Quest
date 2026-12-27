
(function() {
  'use strict';

  const HEB_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'];

  const STATE = {
    view: 'map',
    activeLesson: null,
    activeLab: null,
    modal: null,
    course: null,
    topicSims: {},
    microSims: {},
    chapterLabs: {},
    visualSummaries: {},
    assets: null,
    examsData: null,
    voiceCache: {},
    currentAudio: null,
    playingKey: null,
    activeChapter: 1,
    hasScrolledInitial: false,
    savedMapScrollY: null,
    examsSubtab: 'bank',
    examsQuery: '',
    bankTypeFilter: 'ALL',
    expandedExamId: null,
    bankIdx: 0,
    bankRevealed: false,
    bankPicked: null,
    archivePicked: {},
    fsrsIdx: 0,
    searchQuery: '',
    fullscreenHtml: null,
    podcast: { idx: 0, playing: false, chFilter: 0 },
    podcastPlaylist: null,
    courseUpdateVer: null,
    appUpdateVer: null,
    settings: { audioEnabled: true, playbackRate: 1.0, fontScale: 1.0, nightMode: false, autoPlayNext: false, showAllUpfront: false, dailyXpGoal: 100, examDays: 21, dailyMinutes: 30, pace: 'balanced', reminderEnabled: false, reminderTime: '20:00', popupQuestions: true },
    progress: { xp: 0, streak: 1, lastStudyDate: '', dailyXp: 0, dailyXpDate: '', correctCount: 0, totalAttempts: 0, podcastIdx: 0, completedNodes: {}, completedTopics: {}, answeredQs: {} }
  };

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function yesterdayIso() {
    const d = new Date(Date.now() - 86400000);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function triggerHaptic(style) {
    try {
      if (window.CoursemanNative && typeof window.CoursemanNative.haptic === 'function') window.CoursemanNative.haptic(style || 'light');
      else if (window.OpenUNative && typeof window.OpenUNative.haptic === 'function') window.OpenUNative.haptic(style || 'light');
    } catch (_) {}
  }
  function ensureStreakFresh() {
    const today = todayIso();
    const yest = yesterdayIso();
    const last = STATE.progress.lastStudyDate || '';
    if (STATE.progress.dailyXpDate !== today) {
      STATE.progress.dailyXp = 0;
      STATE.progress.dailyXpDate = today;
    }
    if (last && last !== today && last !== yest) {
      STATE.progress.streak = 0;
    }
  }
  function getDailyXp() {
    return STATE.progress.dailyXpDate === todayIso() ? Number(STATE.progress.dailyXp || 0) : 0;
  }
  function getAccuracyPct() {
    const tot = Number(STATE.progress.totalAttempts || 0);
    if (!tot) return 0;
    return Math.round((Number(STATE.progress.correctCount || 0) / tot) * 1000) / 10;
  }
  function awardXp(delta) {
    const amt = Math.max(0, Number(delta) || 0);
    const today = todayIso();
    const yest = yesterdayIso();
    const prevGoalMet = getDailyXp() >= Number(STATE.settings.dailyXpGoal || 100);
    if (STATE.progress.lastStudyDate !== today) {
      if (STATE.progress.lastStudyDate === yest) {
        STATE.progress.streak = Number(STATE.progress.streak || 0) + 1;
      } else {
        STATE.progress.streak = Math.max(1, (!STATE.progress.lastStudyDate && STATE.progress.streak) ? Number(STATE.progress.streak) : 1);
      }
      STATE.progress.lastStudyDate = today;
    }
    if (STATE.progress.dailyXpDate !== today) {
      STATE.progress.dailyXp = 0;
      STATE.progress.dailyXpDate = today;
    }
    STATE.progress.xp = Number(STATE.progress.xp || 0) + amt;
    STATE.progress.dailyXp = Number(STATE.progress.dailyXp || 0) + amt;
    saveProgress();
    const nowGoalMet = STATE.progress.dailyXp >= Number(STATE.settings.dailyXpGoal || 100);
    if (!prevGoalMet && nowGoalMet) triggerHaptic('success');
  }
  function recordQuizAttempt(isCorrect, qId, xpAmount) {
    STATE.progress.totalAttempts = Number(STATE.progress.totalAttempts || 0) + 1;
    if (isCorrect) {
      STATE.progress.correctCount = Number(STATE.progress.correctCount || 0) + 1;
      if (qId) STATE.progress.answeredQs[qId] = true;
      awardXp(xpAmount || 10);
      triggerHaptic('success');
    } else {
      triggerHaptic('error');
      saveProgress();
    }
  }

  function storageKey(suffix) { return 'courseman_' + (STATE.course?.courseId || 'app') + '_' + suffix + '_v3'; }
  function loadStateFromStorage() {
    try {
      const s = localStorage.getItem(storageKey('settings'));
      if (s) STATE.settings = Object.assign(STATE.settings, JSON.parse(s));
      const p = localStorage.getItem(storageKey('progress'));
      if (p) STATE.progress = Object.assign(STATE.progress, JSON.parse(p));
      ensureStreakFresh();
      if (Number.isFinite(STATE.progress.podcastIdx)) STATE.podcast.idx = Math.max(0, Number(STATE.progress.podcastIdx));
    } catch (e) {}
  }
  function saveSettings() {
    try { localStorage.setItem(storageKey('settings'), JSON.stringify(STATE.settings)); } catch (e) {}
    applySettings();
  }
  function saveProgress() {
    try { localStorage.setItem(storageKey('progress'), JSON.stringify(STATE.progress)); } catch (e) {}
  }
  function applySettings() {
    document.documentElement.style.setProperty('--cm-font-scale', String(STATE.settings.fontScale || 1));
    document.body.classList.toggle('night-mode', !!STATE.settings.nightMode);
  }

  async function loadGzBundle(filename) {
    if (window.__OFFLINE_BUNDLES__ && window.__OFFLINE_BUNDLES__[filename]) {
      const b64 = window.__OFFLINE_BUNDLES__[filename];
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const ds = new DecompressionStream('gzip');
      const txt = await new Response(new Blob([bin]).stream().pipeThrough(ds)).text();
      return JSON.parse(txt);
    }
    const resp = await fetch('bundles/' + filename);
    if (!resp.ok) throw new Error('Failed loading ' + filename);
    const ds = new DecompressionStream('gzip');
    const txt = await new Response(resp.body.pipeThrough(ds)).text();
    return JSON.parse(txt);
  }

  async function ensureVoiceChapter(chNum) {
    const num = Number(chNum);
    if (STATE.voiceCache[num]) return STATE.voiceCache[num];
    const fn = 'voiceCh' + String(num).padStart(2, '0') + '.json.gz';
    try {
      const data = await loadGzBundle(fn);
      STATE.voiceCache[num] = data.clips || {};
    } catch (e) {
      STATE.voiceCache[num] = {};
    }
    return STATE.voiceCache[num];
  }

  function stopAudio() {
    if (STATE.currentAudio) {
      try { STATE.currentAudio.pause(); } catch (e) {}
      STATE.currentAudio = null;
    }
    try {
      const _natStop = window.CoursemanNative || window.OpenUNative;
      if (_natStop && typeof _natStop.stopSpeaking === 'function') {
        _natStop.stopSpeaking();
      }
    } catch (e) {}
    STATE.playingKey = null;
    STATE.podcast.playing = false;
    document.querySelectorAll('.playing').forEach(el => {
      el.classList.remove('playing');
      if (el.classList.contains('play-turn-btn')) el.textContent = '🔊 השמע';
    });
  }

  function playAudioKey(chNum, key, turnEl, onEnd) {
    const btnEl = turnEl ? (turnEl.querySelector('.play-btn') || turnEl.querySelector('.play-turn-btn')) : null;
    const avatarBtnEl = turnEl ? turnEl.querySelector('.avatar-btn') : null;
    return playTurnAudio(chNum, key, btnEl, avatarBtnEl, onEnd);
  }

  async function playTurnAudio(chNum, key, btnEl, avatarBtnEl, onEnd) {
    if (STATE.playingKey === key) { stopAudio(); return; }
    stopAudio();
    if (!STATE.settings.audioEnabled) return;
    if (btnEl) btnEl.textContent = '⏳...';
    const clips = await ensureVoiceChapter(chNum);
    const clip = clips[key];
    const clipUrl = typeof clip === 'string' ? clip : (clip && clip.dataUrl);
    if (!clipUrl) {
      const turnEl = btnEl ? btnEl.closest('.dialogue-turn') : null;
      const txt = turnEl && turnEl.querySelector('.bubble-text') ? turnEl.querySelector('.bubble-text').textContent.trim() : '';
      const _natTts = window.CoursemanNative || window.OpenUNative;
      if (txt && _natTts && typeof _natTts.isTtsReady === 'function' && _natTts.isTtsReady()) {
        const uid = 'cm_tts_' + Date.now();
        STATE.playingKey = key;
        if (btnEl) { btnEl.classList.add('playing'); btnEl.textContent = '⏹ עצור'; }
        if (avatarBtnEl) avatarBtnEl.classList.add('playing');
        window.__openuNativeTtsEvent = function (id, evt) {
          if (id === uid && (evt === 'end' || evt === 'error')) {
            stopAudio();
            if (evt === 'end' && onEnd) onEnd();
          }
        };
        _natTts.speak(uid, txt, STATE.settings.playbackRate || 1.0, 1.0);
        return;
      }
      if (btnEl) btnEl.textContent = '🔇';
      if (onEnd) onEnd();
      return;
    }
    const audio = new Audio(clipUrl);
    // Clips are already mastered at 1.115x studio pace; settings rate adjusts smoothly on top
    audio.playbackRate = STATE.settings.playbackRate || 1.0;
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    STATE.currentAudio = audio;
    STATE.playingKey = key;
    if (btnEl) { btnEl.classList.add('playing'); btnEl.textContent = '⏹ עצור'; }
    if (avatarBtnEl) avatarBtnEl.classList.add('playing');
    audio.onended = () => { stopAudio(); if (onEnd) onEnd(); };
    audio.onerror = () => { stopAudio(); if (onEnd) onEnd(); };
    audio.play().catch(() => stopAudio());
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderLatexExpr(expr) {
    let m = esc(String(expr || '').replace(/\\\\([A-Za-z]+)/g, '\\$1'));
    // Normalize environments and spacing
    m = m.replace(/\\begin\{cases\}/g, '{ ').replace(/\\end\{cases\}/g, ' }')
         .replace(/\\begin\{[a-zA-Z*]+\}/g, '').replace(/\\end\{[a-zA-Z*]+\}/g, '')
         .replace(/\\\\/g, ' ; ')
         .replace(/\\left\s*([(\[{|\.])/g, (_, d) => d === '.' ? '' : d)
         .replace(/\\right\s*([)\]}|\.])/g, (_, d) => d === '.' ? '' : d)
         .replace(/\\(?:left|right|big|Big|bigg|Bigg|displaystyle|limits|nolimits)(?![a-zA-Z])/g, '')
         .replace(/\\(?:quad|qquad|,|;|!| )(?![a-zA-Z])/g, ' ')
         .replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\mathrm\{([^}]*)\}/g, '$1')
         .replace(/\\operatorname\{([^}]*)\}/g, '$1')
         .replace(/\\mathbf\{([^}]*)\}/g, '<strong>$1</strong>')
         .replace(/\\mathbb\{R\}/g, 'ℝ').replace(/\\mathbb\{N\}/g, 'ℕ')
         .replace(/\\mathbb\{Z\}/g, 'ℤ').replace(/\\mathbb\{Q\}/g, 'ℚ')
         .replace(/\\mathbb\{C\}/g, 'ℂ').replace(/\\mathbb\{([^}]*)\}/g, '$1');
    // Convert ^{...} and _{...} first so \frac{1}{n^{1/3}} has no nested braces
    m = m.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
    // Iterative nested \frac and \sqrt expansion (handles nested braces cleanly)
    for (let iter = 0; iter < 5; iter++) {
      const prev = m;
      m = m.replace(/\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
           .replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)\}/g, '<sup>$1</sup>√($2)')
           .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
      if (m === prev) break;
    }
    // Longest-token-first with (?![a-zA-Z]) boundary so \le never corrupts \left and \in never corrupts \infty/\int
    const TOKENS = [
      ['\\Longleftrightarrow', '⟺'], ['\\Longrightarrow', '⟹'], ['\\leftrightarrow', '↔'],
      ['\\Leftrightarrow', '⇔'], ['\\longrightarrow', '⟶'], ['\\Rightarrow', '⇒'],
      ['\\rightarrow', '→'], ['\\implies', '⇒'], ['\\iff', '⇔'], ['\\mapsto', '↦'],
      ['\\varepsilon', 'ε'], ['\\subseteq', '⊆'], ['\\supseteq', '⊇'], ['\\emptyset', '∅'],
      ['\\varnothing', '∅'], ['\\partial', '∂'], ['\\epsilon', 'ε'], ['\\varphi', 'φ'],
      ['\\lambda', 'λ'], ['\\approx', '≈'], ['\\forall', '∀'], ['\\exists', '∃'],
      ['\\subset', '⊂'], ['\\supset', '⊃'], ['\\notin', '∉'], ['\\infty', '∞'],
      ['\\equiv', '≡'], ['\\times', '×'], ['\\oplus', '⊕'], ['\\nabla', '∇'],
      ['\\alpha', 'α'], ['\\gamma', 'γ'], ['\\delta', 'δ'], ['\\theta', 'θ'],
      ['\\omega', 'ω'], ['\\sigma', 'σ'], ['\\Delta', 'Δ'], ['\\Sigma', 'Σ'],
      ['\\Omega', 'Ω'], ['\\Gamma', 'Γ'], ['\\Theta', 'Θ'], ['\\cdots', '⋯'],
      ['\\ldots', '…'], ['\\vdots', '⋮'], ['\\ddots', '⋱'], ['\\cdot', '·'],
      ['\\beta', 'β'], ['\\prod', '∏'], ['\\iint', '∬'], ['\\iiint', '∭'],
      ['\\oint', '∮'], ['\\leq', '≤'], ['\\geq', '≥'], ['\\neq', '≠'],
      ['\\sum', '∑'], ['\\int', '∫'], ['\\cap', '∩'], ['\\cup', '∪'],
      ['\\cup', '∪'], ['\\mid', '|'], ['\\sim', '∼'], ['\\eta', 'η'],
      ['\\rho', 'ρ'], ['\\tau', 'τ'], ['\\phi', 'φ'], ['\\psi', 'ψ'],
      ['\\lim', 'lim'], ['\\sup', 'sup'], ['\\inf', 'inf'], ['\\max', 'max'],
      ['\\min', 'min'], ['\\sin', 'sin'], ['\\cos', 'cos'], ['\\tan', 'tan'],
      ['\\cot', 'cot'], ['\\sec', 'sec'], ['\\csc', 'csc'], ['\\arctan', 'arctan'],
      ['\\arcsin', 'arcsin'], ['\\arccos', 'arccos'], ['\\sinh', 'sinh'],
      ['\\cosh', 'cosh'], ['\\tanh', 'tanh'], ['\\log', 'log'], ['\\ln', 'ln'],
      ['\\exp', 'exp'], ['\\gcd', 'gcd'], ['\\det', 'det'], ['\\deg', 'deg'],
      ['\\bmod', ' mod '], ['\\pmod', ' mod '], ['\\to', '→'], ['\\le', '≤ '],
      ['\\ge', '≥ '], ['\\ne', '≠'], ['\\in', '∈'], ['\\pm', '±'],
      ['\\mp', '∓'], ['\\pi', 'π'], ['\\mu', 'μ'], ['\\nu', 'ν'], ['\\xi', 'ξ']
    ];
    for (const [pat, rep] of TOKENS) {
      m = m.replace(new RegExp('\\\\' + pat.replace(/^\\+/, '') + '(?![a-zA-Z])', 'g'), rep);
    }
    m = m.replace(/\\([a-zA-Z]+)/g, '$1')
         .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/\^([A-Za-z0-9∞±+-])/g, '<sup>$1</sup>')
         .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9∞])/g, '<sub>$1</sub>')
         .replace(/[{}]/g, '');
    return `<bdi class="math-ltr" dir="ltr" style="unicode-bidi:isolate;">${m}</bdi>`;
  }

  function formatRichText(s, isHtml) {
    const raw = String(s == null ? '' : s);
    if (isHtml) {
      return raw.replace(/\$\$([^$]+)\$\$/g, (_, e) => renderLatexExpr(e.trim()))
                .replace(/\$([^$\n]{1,220})\$/g, (_, e) => renderLatexExpr(e.trim()));
    }
    const parts = raw.split(/(\$\$[^$]+\$\$|\$[^$\n]{1,220}\$)/g);
    return parts.map(part => {
      if (part.startsWith('$$') && part.endsWith('$$')) return renderLatexExpr(part.slice(2, -2).trim());
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) return renderLatexExpr(part.slice(1, -1).trim());
      let h = esc(part);
      h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      h = h.replace(/`([^`]+)`/g, '<code class="ltr" style="background:var(--surface-2,#F1F5F9);color:var(--ink,#0F172A);padding:1px 5px;border-radius:5px;font-size:12px;">$1</code>');
      const MATH_CHARS = String.raw`A-Za-z0-9_\(\)\[\]\{\}\.,+\-−×·\/*^=<>≤≥≠≈∈∉⊆⊂∪∩→⇉⇒⇔|∥′'∗²³¹⁰⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸᵏᵐᵖᵢⱼₖₘₙₚₐₑₒₓₕₖₗₘₙₚₛₜ₀₁₂₃₄₅₆₇₈₉∞πδαβελγθωσ∂∇∫∑√ℝℕℤℚℂ `;
      const MATH_START = String.raw`A-Za-z0-9∇∫∑√∂λδαβεπ∞ℝℕℤℚℂ|∥\[\(\{`;
      const MATH_END = String.raw`A-Za-z0-9\)\]\}|∥∗*′'²³¹⁰⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸᵏᵐᵖᵢⱼₖₘₙₚₐₑₒₓₕₖₗₘₙₚₛₜ₀₁₂₃₄₅₆₇₈₉∞πℝℕℤℚℂ!`;
      const bidiRe = new RegExp(String.raw`(?<![A-Za-z0-9_\[\(])(\[[A-Za-z0-9,\.\s\-+−∞₀₁₂₃₄₅₆₇₈₉ₐ-ₜ]+\]|\b\d+\/\d+\b|(?:[${MATH_START}][${MATH_CHARS}]*[${MATH_END}]))`, 'g');
      h = h.replace(bidiRe, (m) => {
        const trimmed = m.trim();
        if (!/[=<>≤≥≠≈∈∉⊆⊂∪∩→⇉⇒⇔∫∑∇√∂∥∗*\[\]\(\)\{\}^_²³¹⁰⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸₐ-ₜ₀-₉]|\d+\/\d+/.test(trimmed)) return m;
        // Convert inline _{...} / ^{...} inside isolated math spans into clean <sub>/<sup>
        const formatted = trimmed
          .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
          .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
          .replace(/([A-Za-z∫∑])_([A-Za-z0-9])/g, '$1<sub>$2</sub>')
          .replace(/([A-Za-z0-9\)])\^([A-Za-z0-9∞])/g, '$1<sup>$2</sup>');
        return m.replace(trimmed, `<bdi dir="ltr" style="unicode-bidi:isolate;">${formatted}</bdi>`);
      });
      h = h.replace(/\n+/g, '<br>');
      return h;
    }).join('');
  }

  function pickPose(charObj, turnIdx, text) {
    if (!charObj) return '';
    const poses = charObj.poses || {};
    if (turnIdx === 0 && poses.welcome) return poses.welcome;
    if (/\?/.test(text) && poses.thinking) return poses.thinking;
    if (/!|בדיוק|מעולה|כל הכבוד/.test(text) && (poses.eureka || poses.celebrate)) return poses.eureka || poses.celebrate;
    if (/[A-Z]{2,}|code|SELECT|malloc|fork|0x/.test(text) && poses.code) return poses.code;
    if (poses.explain) return poses.explain;
    return charObj.portrait || Object.values(poses)[0] || '';
  }

  function cleanChTitle(t) { return String(t || '').replace(/^פרק\s+\d+\s*[:–—-]\s*/, ''); }

  function totalNodesCount() {
    return STATE.course.chapters.reduce((acc, c) => acc + c.subchapters.length + 1, 0);
  }

  function getOrderedAllNodes() {
    const list = [];
    for (const ch of (STATE.course?.chapters || [])) {
      for (const s of (ch.subchapters || [])) list.push({ type: 'lesson', id: s.nodeId, title: s.title, chapterNum: ch.chapterNumber, sub: s });
      const lid = ch.chapterNumber + '.F';
      list.push({ type: 'lab', id: lid, title: STATE.chapterLabs[lid]?.title || ('מעבדה ' + lid), labId: lid, lab: STATE.chapterLabs[lid] });
    }
    return list;
  }

  function getNextNodeAfter(currentId) {
    const all = getOrderedAllNodes();
    const idx = all.findIndex(x => x.id === currentId);
    return (idx >= 0 && idx + 1 < all.length) ? all[idx + 1] : null;
  }

  function getNextUncompletedNode() {
    for (const ch of STATE.course.chapters) {
      for (const s of ch.subchapters) {
        if (!STATE.progress.completedNodes[s.nodeId]) return { type: 'lesson', chapterNum: ch.chapterNumber, sub: s };
      }
      const labId = ch.chapterNumber + '.F';
      if (!STATE.progress.completedNodes[labId]) return { type: 'lab', labId, lab: STATE.chapterLabs[labId] };
    }
    return { type: 'lesson', chapterNum: 1, sub: STATE.course.chapters[0].subchapters[0] };
  }

  function saveMapScrollIfOnMap() {
    if (STATE.view === 'map' && !STATE.activeLesson && !STATE.activeLab) {
      STATE.savedMapScrollY = window.scrollY;
    }
  }
  function openNodeItem(item) {
    saveMapScrollIfOnMap();
    stopAudio();
    STATE.modal = null;
    if (item.type === 'lab') {
      STATE.activeLab = { labId: item.labId, lab: item.lab };
      STATE.activeLesson = null;
    } else {
      STATE.activeLesson = { chapterNum: item.chapterNum, sub: item.sub, mode: 'read', topicIdx: 0, stage: 'learn', revealCount: STATE.settings.showAllUpfront ? 999 : 3, quizState: {} };
      STATE.activeLab = null;
    }
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderTopBar() {
    const bar = document.getElementById('topbar');
    if (STATE.activeLesson || STATE.activeLab) { bar.style.display = 'none'; return; }
    bar.style.display = 'flex';
    const completed = Object.keys(STATE.progress.completedNodes).length;
    const pct = Math.round((completed / Math.max(1, totalNodesCount())) * 100);
    const onMap = STATE.view === 'map';
    const dXp = getDailyXp();
    const dGoal = Number(STATE.settings.dailyXpGoal || 100);
    const goalMet = dXp >= dGoal;
    bar.innerHTML = `
      <div class="brand-box">
        ${onMap ? `<button class="top-picker-btn" id="topHomeAllCoursesBtn" title="כל הקורסים" style="padding:4px 8px;font-size:14px;">🏠</button>` : `<button class="top-picker-btn" id="topBackToMapBtn" style="padding:5px 10px;">→ למפה</button>`}
        <div style="min-width:0;">
          <div class="brand-title">${esc(STATE.course.shortName)}</div>
        </div>
      </div>
      <div class="stats-pills">
        <button class="top-picker-btn" id="topSearchBtn" title="חיפוש בקורס" style="padding:4px 8px;font-size:13px;">🔍</button>
        
        <button class="stat-pill goal ${goalMet ? 'goal-met' : ''}" id="topDailyGoalBtn" title="יעד XP יומי" style="border:none;cursor:pointer;">🎯 ${dXp}/${dGoal}</button>
        <span class="stat-pill streak">🔥 ${STATE.progress.streak || 0}</span>
      </div>
    `;
    const homeBtn = document.getElementById('topHomeAllCoursesBtn');
    if (homeBtn) homeBtn.onclick = () => {
      stopAudio();
      if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'courseman:exitCourse' }, '*');
      else if (window.CoursemanNative && window.CoursemanNative.exitCourse) window.CoursemanNative.exitCourse();
      else if (window.CoursemanNative && window.CoursemanNative.goHome) window.CoursemanNative.goHome();
      else window.location.href = '../../index.html';
    };
    const backBtn = document.getElementById('topBackToMapBtn');
    if (backBtn) backBtn.onclick = () => { stopAudio(); STATE.view = 'map'; render(); };
    const srchBtn = document.getElementById('topSearchBtn');
    if (srchBtn) srchBtn.onclick = () => { STATE.modal = 'search'; renderModal(); };
    const podBtn = document.getElementById('topPodcastBtn');
    if (podBtn) podBtn.onclick = () => {
      saveMapScrollIfOnMap();
      stopAudio();
      STATE.view = STATE.view === 'podcast' ? 'map' : 'podcast';
      render();
      if (STATE.view === 'podcast') window.scrollTo({ top: 0 });
    };
    const goalBtn = document.getElementById('topDailyGoalBtn');
    if (goalBtn) goalBtn.onclick = () => { STATE.modal = 'settings'; renderModal(); };
  }

  function renderQuickDock() {
    const wrap = document.getElementById('quickDockWrap');
    if (STATE.activeLesson || STATE.activeLab) { wrap.style.display = 'none'; return; }
    wrap.style.display = 'block';
    wrap.innerHTML = `
      <div class="quick-dock">
        <button class="dock-btn primary" id="dockResumeBtn">▶ המשך</button>
        <button class="dock-btn ${STATE.view === 'exams' ? 'active-tab' : ''}" id="dockExamsBtn">📝 מבחנים</button>
        <button class="dock-btn" id="dockSettingsBtn">⚙️ הגדרות</button>
        <button class="dock-btn" id="dockMoreBtn">⋯ עוד${(STATE.courseUpdateVer || STATE.appUpdateVer) ? ' 🔴' : ''}</button>
      </div>
    `;
    document.getElementById('dockResumeBtn').onclick = () => openNodeItem(getNextUncompletedNode());
    document.getElementById('dockExamsBtn').onclick = () => { saveMapScrollIfOnMap(); stopAudio(); STATE.view = STATE.view === 'exams' ? 'map' : 'exams'; render(); if (STATE.view === 'exams') window.scrollTo({ top: 0 }); };
    document.getElementById('dockSettingsBtn').onclick = () => { STATE.modal = 'settings'; renderModal(); };
    document.getElementById('dockMoreBtn').onclick = () => { STATE.modal = 'more'; renderModal(); };
  }

  function renderElevator() {
    const el = document.getElementById('chapterElevator');
    if (STATE.view !== 'map' || STATE.activeLesson || STATE.activeLab) { el.style.display = 'none'; return; }
    el.style.display = 'flex';
    const nums = STATE.course.chapters.map(c => c.chapterNumber).sort((a, b) => b - a);
    const shortCourse = String((STATE.course && (STATE.course.shortTitle || STATE.course.title || STATE.course.courseId)) || '').replace(/\s*\(\d{4,6}\)\s*$/, '').trim();
    el.innerHTML = `<span class="elev-course-tag" title="${esc(shortCourse)}">${esc(shortCourse)}</span>` + nums.map(n => `
      <button class="elev-dot ${STATE.activeChapter === n ? 'active' : ''}" data-jump="${n}">${n}</button>
    `).join('') + `<span class="elev-lbl">פרק</span>`;
    el.querySelectorAll('.elev-dot').forEach(b => {
      b.onclick = () => {
        const chNum = Number(b.dataset.jump);
        STATE.activeChapter = chNum;
        renderElevator();
        const target = document.getElementById('chapter-band-' + chNum);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'end' });
      };
    });
  }

  function drawChapterTrails() {
    document.querySelectorAll('.trail-stage').forEach(stage => {
      const svg = stage.querySelector('.trail-svg');
      const btns = Array.from(stage.querySelectorAll('.node-btn'));
      if (!svg || btns.length < 2) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
      const pts = btns.map(b => {
        const r = b.getBoundingClientRect();
        return { x: r.left - rect.left + r.width / 2, y: r.top - rect.top + r.height / 2 };
      });
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1], p1 = pts[i], midY = (p0.y + p1.y) / 2;
        d += ` C ${p0.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      }
      svg.innerHTML = `
        <path d="${d}" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="10" stroke-linecap="round"/>
        <path d="${d}" fill="none" stroke="#10B981" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
      `;
    });
  }

  function buildSegmentedRingSvg(totalSegs, doneFlags, isAllDone) {
    const n = Math.max(1, Number(totalSegs) || 1);
    const r = 42, cx = 46, cy = 46;
    const circ = 2 * Math.PI * r;
    const gap = n > 1 ? 5.5 : 0;
    const segLen = Math.max(4, (circ / n) - gap);
    let paths = '';
    for (let i = 0; i < n; i++) {
      const done = isAllDone || !!(doneFlags && doneFlags[i]);
      const col = done ? '#22C55E' : '#EF4444';
      const rot = -90 + (i * 360 / n);
      paths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${segLen.toFixed(2)} ${(circ - segLen).toFixed(2)}" transform="rotate(${rot.toFixed(1)} ${cx} ${cy})" />`;
    }
    return `<svg class="node-ring-svg" viewBox="0 0 92 92" aria-hidden="true">${paths}</svg>`;
  }

  function renderMapView(root) {
    const bgs = STATE.assets.chapterBackgrounds || {};
    const badges = STATE.assets.nodeBadges || {};
    const cast = STATE.assets.castPortraits || {};
    const offsets = [0, 48, 62, 18, -42, -56, -16, 34, 0];
    const nextItem = getNextUncompletedNode();

    // BOTTOM-TO-TOP MAP: Highest chapter at top -> Chapter 1 at bottom!
    const chaptersTopDown = [...STATE.course.chapters].sort((a, b) => b.chapterNumber - a.chapterNumber);
    let html = '';

    for (const ch of chaptersTopDown) {
      const chNum = ch.chapterNumber;
      const bgUrl = bgs[String(chNum)] || '';
      const labId = chNum + '.F';
      const nodesAsc = ch.subchapters.map(s => ({ id: s.nodeId, title: s.title, isLab: false, sub: s }));
      nodesAsc.push({ id: labId, title: STATE.chapterLabs[labId]?.title || 'מעבדה פרקית', isLab: true });
      const doneInCh = nodesAsc.filter(n => STATE.progress.completedNodes[n.id]).length;
      // Inside each chapter band: climb UP (subchapter .1 at bottom -> .F lab at top!)
      const nodesTopDown = [...nodesAsc].reverse();

      html += `
        <section class="chapter-band" id="chapter-band-${chNum}" data-ch="${chNum}" style="background-image:url('${bgUrl}')">
          <div class="chapter-band-overlay">
            <div class="trail-stage">
              <svg class="trail-svg"></svg>
              <div class="winding-nodes">
                ${nodesTopDown.map((n, idx) => {
                  const dx = offsets[idx % offsets.length];
                  const isDone = !!STATE.progress.completedNodes[n.id];
                  const bImg = badges[n.id] || '';
                  const tCount = (!n.isLab && n.sub && Array.isArray(n.sub.topics) && n.sub.topics.length) ? n.sub.topics.length : 1;
                  const ct = STATE.progress.completedTopics || {};
                  const doneFlags = [];
                  for (let ti = 0; ti < tCount; ti++) doneFlags.push(!!ct[n.id + '__t' + ti]);
                  const doneSegs = isDone ? tCount : doneFlags.filter(Boolean).length;
                  const ringSvg = buildSegmentedRingSvg(tCount, doneFlags, isDone);
                  return `
                    <div class="path-node-wrap" style="transform:translateX(${dx}px)">
                      <div class="node-ring-shell ${isDone ? 'is-done' : (doneSegs > 0 ? 'is-partial' : 'is-unstarted')}">
                        ${ringSvg}
                        <button class="node-btn ${isDone ? 'done' : ''} ${n.isLab ? 'lab-node' : ''}" data-node="${esc(n.id)}" data-ch="${chNum}" data-lab="${n.isLab ? '1' : '0'}">
                          ${bImg ? `<img src="${bImg}" alt="${esc(n.id)}">` : `<span>${esc(n.id)}</span>`}
                          ${isDone ? `<span class="node-check">✓</span>` : (doneSegs > 0 && tCount > 1 ? `<span class="node-frac">${doneSegs}/${tCount}</span>` : '')}
                        </button>
                      </div>
                      <div class="node-label">
                        <span class="node-id-chip">${n.isLab ? '🧪 ' + esc(n.id) : esc(n.id)}</span>
                        ${esc(n.title)}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
            <div class="chapter-bottom-banner">
              <div style="min-width:0;">
                <span class="ch-pill">פרק ${chNum} מתוך ${STATE.course.chapterCount}</span>
                <div style="font-weight:800;font-size:15px;margin-top:4px;">${esc(cleanChTitle(ch.title))}</div>
                <div style="font-size:11.5px;color:#475569;">${ch.subchapters.length} תתי-פרקים • מעבדה פרקית • ${doneInCh}/${nodesAsc.length} הושלמו</div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    // Start Hero Card anchored at the bottom (right below Chapter 1!)
    html += `
      <div class="start-hero-card" id="mapStartAnchor">
        <div class="start-hero-avatars">
          ${cast.avital?.portrait ? `<img src="${cast.avital.portrait}" alt="אביטל">` : ''}
          ${cast.dino?.portrait ? `<img src="${cast.dino.portrait}" alt="דינו">` : ''}
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:800;font-size:14px;">מתחילים לטפס ב-${esc(STATE.course.courseId)}!</div>
          <div style="font-size:12px;color:var(--muted);">${STATE.course.chapterCount} פרקים • ${STATE.course.topicCount} סימולציות קלות • ${STATE.course.chapterCount} מעבדות • קולות אולפניים 1.115x</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
          <button class="btn-3d btn-green" id="heroStartBtn" style="padding:7px 12px;font-size:12.5px;min-height:38px;">התחל!</button>
          <button class="btn-3d btn-blue" id="heroCoachBtn" style="padding:6px 10px;font-size:11.5px;min-height:34px;">🤖 מתכנן AI</button>
        </div>
      </div>
    `;

    root.innerHTML = html;
    document.getElementById('heroStartBtn').onclick = () => openNodeItem(nextItem);
    document.getElementById('heroCoachBtn').onclick = () => { STATE.modal = 'coach'; renderModal(); };
    root.querySelectorAll('.node-btn').forEach(btn => {
      btn.onclick = () => {
        const chNum = Number(btn.dataset.ch);
        const nodeId = btn.dataset.node;
        if (btn.dataset.lab === '1') {
          openNodeItem({ type: 'lab', labId: nodeId, lab: STATE.chapterLabs[nodeId] });
        } else {
          const ch = STATE.course.chapters.find(c => c.chapterNumber === chNum);
          const sub = ch.subchapters.find(s => s.nodeId === nodeId);
          openNodeItem({ type: 'lesson', chapterNum: chNum, sub });
        }
      };
    });
    requestAnimationFrame(() => {
      drawChapterTrails();
      if (STATE.savedMapScrollY !== null) {
        window.scrollTo({ top: STATE.savedMapScrollY, behavior: 'instant' });
      } else if (!STATE.hasScrolledInitial) {
        STATE.hasScrolledInitial = true;
        const anchor = document.getElementById('mapStartAnchor');
        if (anchor) anchor.scrollIntoView({ behavior: 'instant', block: 'end' });
      }
    });
  }

  function mountInteractiveWidget(container, html, initJs, extraCss) {
    container.innerHTML = (extraCss ? `<style>${extraCss}</style>` : '') + (html || (initJs ? '' : '<div style="padding:12px;color:#64748B;">אין תוכן סימולציה.</div>'));
    if (initJs) {
      try {
        const trimmed = String(initJs).trim().replace(/;+\s*$/, '');
        if (/^\(?\s*(async\s*)?(\([^)]*\)\s*=>|function\s*\()/.test(trimmed)) {
          const factory = new Function('container', 'rootEl', 'root', 'el', 'return (' + trimmed + ')')(container, container, container, container);
          if (typeof factory === 'function') factory(container, container, container, container);
        } else {
          const fn = new Function('container', 'rootEl', 'root', 'el', trimmed);
          fn(container, container, container, container);
        }
      } catch (err) {
        container.innerHTML += `<div style="color:#B91C1C;font-size:12px;margin-top:8px;">שגיאת טעינת סימולציה: ${esc(err.message)}</div>`;
      }
    }
  }

  function buildLessonBlocks(sub) {
    const blocks = [];
    (sub.topics || []).forEach((t, ti) => {
      blocks.push({ kind: 'topicHead', ti, title: t.title, totalTopics: sub.topics.length });
      (t.dialogue || []).forEach((tr, di) => {
        blocks.push({ kind: 'turn', ti, di, tr, aKey: tr.audioKey });
      });
      const vsum = STATE.visualSummaries[t.topicKey];
      if (vsum) blocks.push({ kind: 'vsum', ti, topicKey: t.topicKey, vsum, fallbackTitle: t.title });
      const tsim = STATE.topicSims[t.topicKey];
      if (tsim) blocks.push({ kind: 'topicSim', ti, topicKey: t.topicKey, sim: tsim });
      const tq = (sub.questions || [])[ti];
      if (tq) blocks.push({ kind: 'topicQuiz', ti, q: tq });
    });
    const sim = STATE.microSims[sub.nodeId];
    if (sim) blocks.push({ kind: 'sim', sim });
    return blocks;
  }

  function renderLessonView(root) {
    const { chapterNum, sub, mode, revealCount } = STATE.activeLesson;
    const qs = sub.questions || [];
    const cast = STATE.assets.castPortraits || {};

    if (mode === 'quiz') {
      root.innerHTML = `
        <div class="stage-header">
          <button class="back-dark-btn" id="backToLessonBtn">→ חזרה לשיעור</button>
          <div class="stage-title">❓ שאלות • ${esc(sub.nodeId)}</div>
          <span class="stat-pill xp">⚡ ${STATE.progress.xp}</span>
        </div>
        <div class="view-pad">
          <div class="card">
            <span class="badge-pill">בדיקת שליטה • ${qs.length} שאלות</span>
            <h2 style="margin:6px 0 12px;font-size:17px;">${esc(sub.title)}</h2>
            ${qs.map((q, qi) => {
              const picked = STATE.activeLesson.quizState[qi];
              const answered = picked !== undefined;
              return `
                <div style="padding:12px 0;border-top:${qi ? '1px solid var(--border)' : 'none'};">
                  <div style="font-weight:800;font-size:14.5px;margin-bottom:9px;">${qi + 1}. ${formatRichText(q.question, !!q.isHtml)}</div>
                  ${q.options.map((opt, oi) => {
                    let cls = 'quiz-opt';
                    if (answered) {
                      if (oi === q.correctIndex) cls += ' correct';
                      else if (oi === picked) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}" ${answered ? 'disabled' : ''}>${HEB_LETTERS[oi] || (oi+1)}. ${formatRichText(opt, !!q.isHtml)}</button>`;
                  }).join('')}
                  ${answered ? `
                    <div style="margin-top:8px;">
                      <div style="font-weight:800;font-size:14px;color:${picked === q.correctIndex ? '#15803D' : '#B91C1C'};">
                        ${picked === q.correctIndex ? '✅ תשובה נכונה! (+15 XP)' : '❌ לא מדויק — הנה פירוק כל האפשרויות:'}
                      </div>
                      ${(q.optionExplanations || []).map((oe, oi) => `
                        <div class="distractor-card ${oi === q.correctIndex ? 'is-right' : 'is-wrong'}">
                          <strong>${HEB_LETTERS[oi] || (oi+1)}׳:</strong> ${formatRichText(oe, !!q.isHtml)}
                        </div>
                      `).join('')}
                      ${q.mentalModel ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(q.mentalModel, !!q.isHtml)}</div>` : ''}
                      ${q.generalExplanation ? `<div class="exp-box"><strong>📖 הסבר מלא:</strong> ${formatRichText(q.generalExplanation, !!q.isHtml)}</div>` : ''}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
            ${(() => {
              const nxt = getNextNodeAfter(sub.nodeId);
              return nxt
                ? `<button class="btn-3d btn-green" id="completeAndNextBtn" style="width:100%;margin-top:12px;">✓ סיום והמשך לשלב הבא: ${esc(nxt.id)} ←</button>
                   <button class="btn-3d btn-ghost" id="completeLessonBtn" style="width:100%;margin-top:8px;">סיום וחזרה למפה ✓</button>`
                : `<button class="btn-3d btn-green" id="completeLessonBtn" style="width:100%;margin-top:12px;">סיום שלב ${esc(sub.nodeId)} וחזרה למפה ✓</button>`;
            })()}
          </div>
        </div>
      `;
      document.getElementById('backToLessonBtn').onclick = () => { STATE.activeLesson.mode = 'read'; renderLessonView(root); window.scrollTo({ top: 0 }); };
      root.querySelectorAll('.quiz-opt').forEach(btn => {
        btn.onclick = () => {
          const qi = Number(btn.dataset.qi), oi = Number(btn.dataset.oi);
          STATE.activeLesson.quizState[qi] = oi;
          recordQuizAttempt(oi === qs[qi].correctIndex, qs[qi].id || (sub.nodeId + '_q' + qi), 15);
          renderLessonView(root);
        };
      });
      const finishLesson = (goNext) => {
        const firstDone = !STATE.progress.completedNodes[sub.nodeId];
        STATE.progress.completedNodes[sub.nodeId] = true;
        awardXp(firstDone ? 50 : 10);
        triggerHaptic('success');
        if (goNext) {
          const nxt = getNextNodeAfter(sub.nodeId);
          if (nxt) { openNodeItem(nxt); return; }
        }
        STATE.activeLesson = null;
        render();
      };
      const cnBtn = document.getElementById('completeAndNextBtn');
      if (cnBtn) cnBtn.onclick = () => finishLesson(true);
      document.getElementById('completeLessonBtn').onclick = () => finishLesson(false);
      return;
    }

    const topics = sub.topics || [];
    const totalTopics = Math.max(1, topics.length);
    const tIdx = Math.min(totalTopics - 1, Math.max(0, Number(STATE.activeLesson.topicIdx || 0)));
    const stage = STATE.activeLesson.stage || 'learn'; // 'learn' | 'topic_quiz' | 'sub_summary'
    const curTopic = topics[tIdx] || { title: sub.title, dialogue: [] };
    const ctMap = STATE.progress.completedTopics || {};
    const resolveTopicKey = (t, ti) => {
      const cands = [
        t && t.topicKey ? t.topicKey : '',
        t && t.topicId ? `${sub.nodeId}__${t.topicId}` : '',
        t && t.id ? `${sub.nodeId}__${t.id}` : '',
        `${sub.nodeId}_t${ti}`,
        `${sub.nodeId}__t${ti}`,
        (t && (t.topicId || t.id)) || ''
      ].filter(Boolean);
      for (const k of cands) { if (STATE.visualSummaries[k] || STATE.topicSims[k]) return k; }
      return cands[0] || `${sub.nodeId}_t${ti}`;
    };
    const tKey = resolveTopicKey(curTopic, tIdx);
    const vsum = STATE.visualSummaries[tKey] || STATE.visualSummaries[`${sub.nodeId}_t${tIdx}`] || null;
    const tsim = STATE.topicSims[tKey] || STATE.topicSims[`${sub.nodeId}_t${tIdx}`] || null;
    const tq = qs[tIdx] || null;
    const subSim = STATE.microSims[sub.nodeId] || null;

    // Top topic stepper pills
    const stepperHtml = `
      <div class="topic-stepper" role="tablist">
        ${topics.map((t, i) => {
          const isCur = stage !== 'sub_summary' && i === tIdx;
          const isTDone = !!STATE.progress.completedNodes[sub.nodeId] || !!ctMap[sub.nodeId + '__t' + i];
          return `<button class="topic-step-pill ${isCur ? 'active' : ''} ${isTDone ? 'done' : ''}" data-step-ti="${i}">${isTDone ? '✓ ' : ''}נושא ${i + 1}</button>`;
        }).join('')}
        <button class="topic-step-pill ${stage === 'sub_summary' ? 'active' : ''}" data-step-summary="1">🧪 סיכום</button>
      </div>
    `;

    let stageBodyHtml = '';
    if (stage === 'learn') {
      const turns = curTopic.dialogue || [];
      const shownTurns = STATE.settings.showAllUpfront ? turns.length : Math.min(turns.length, Math.max(3, revealCount));
      const allTurnsShown = shownTurns >= turns.length;
      stageBodyHtml = `
        <div class="topic-banner">
          <div>
            <span class="badge-pill">נושא ${tIdx + 1} מתוך ${totalTopics}</span>
            <div style="font-weight:800;font-size:15.5px;margin-top:3px;">${esc(curTopic.title || sub.title)}</div>
          </div>
          <button class="btn-3d btn-blue play-topic-btn" data-ti="${tIdx}" style="padding:7px 11px;font-size:12px;min-height:38px;">▶ השמע</button>
        </div>
        ${turns.slice(0, shownTurns).map((tr, di) => {
          const c = cast[tr.speaker] || cast.avital || {};
          const side = c.preferredSide === 'left' ? 'side-left' : 'side-right';
          const poseSrc = pickPose(c, di, tr.text);
          const aKey = tr.audioKey || `${sub.nodeId}__t${tIdx}__d${di}`;
          return `
            <div class="dialogue-turn ${side}" data-topic="${tIdx}">
              <button class="avatar-btn" data-akey="${esc(aKey)}" title="לחץ להשמעה/עצירה">
                ${poseSrc ? `<img class="avatar-img" src="${poseSrc}" alt="${esc(c.name || tr.speaker)}" style="border-color:${c.accentColor || '#1CB0F6'}">` : ''}
              </button>
              <div class="bubble" style="background:${c.bubbleTint || '#fff'};border-color:${c.accentColor || '#E2E8F0'}55;">
                <div class="bubble-head">
                  <span class="spk-name" style="color:${c.secondaryColor || '#1E293B'}">${esc(c.name || tr.speaker)}</span>
                  <button class="play-turn-btn" data-akey="${esc(aKey)}">🔊 השמע</button>
                </div>
                <div class="bubble-text">${formatRichText(tr.text, !!tr.isHtml)}</div>
              </div>
            </div>
          `;
        }).join('')}
        ${!allTurnsShown ? `
          <div class="reveal-bar">
            <button class="btn-3d btn-blue" id="revealMoreBtn" style="flex:1;">👇 המשך לבועה הבאה (${shownTurns}/${turns.length})</button>
            <button class="btn-3d btn-ghost" id="revealAllBtn">הצג הכל</button>
          </div>
        ` : `
          ${vsum ? `
            <div class="vsum-box">
              <div class="vsum-head-bar">
                <span style="font-size:12px;font-weight:800;color:#0369A1;">🎨 סיכום ויזואלי ונוסחה מהירה — ${esc(vsum.title || curTopic.title)}</span>
                <button class="fs-expand-btn" data-fskey="${esc(tKey)}">🔍 מסך מלא</button>
              </div>
              ${vsum.html}
            </div>
          ` : ''}
          ${tsim ? `
            <div class="topic-sim-card">
              <div class="topic-sim-head">⚡ התנסות מהירה — ${esc(tsim.title || curTopic.title)}</div>
              <div class="sim-surface topic-sim-mount" data-tkey="${esc(tKey)}"></div>
            </div>
          ` : ''}
          <button class="btn-3d btn-green" id="toTopicQuizBtn" style="width:100%;margin:14px 0 24px;font-size:15px;">
            ${tq ? `המשך לשאלת ההבנה (נושא ${tIdx + 1} מתוך ${totalTopics}) ←` : (tIdx + 1 < totalTopics ? `המשך לנושא הבא (${tIdx + 2} מתוך ${totalTopics}) ←` : 'המשך לסימולציה המסכמת ומבחן תת-הפרק ←')}
          </button>
        `}
      `;
    } else if (stage === 'topic_quiz' && tq) {
      const picked = STATE.activeLesson.quizState['t_' + tIdx];
      const ans = picked !== undefined;
      stageBodyHtml = `
        <div class="card" style="border-color:var(--border,#C7D2FE);background:var(--surface,#FFFFFF);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="badge-pill" style="background:#EEF2FF;color:#3730A3;">❓ שאלת הבנה — נושא ${tIdx + 1} מתוך ${totalTopics}</span>
            <button class="btn-3d btn-ghost" id="backToTopicLearnBtn" style="padding:5px 10px;font-size:12px;min-height:32px;">→ חזרה לנושא</button>
          </div>
          <div style="font-weight:800;font-size:15px;margin:8px 0 12px;color:#0F172A;line-height:1.5;">${formatRichText(tq.question, !!tq.isHtml)}</div>
          ${tq.options.map((opt, oi) => {
            let cls = 'quiz-opt topic-q-opt';
            if (ans) { if (oi === tq.correctIndex) cls += ' correct'; else if (oi === picked) cls += ' wrong'; }
            return `<button class="${cls}" data-tqi="${tIdx}" data-oi="${oi}" ${ans ? 'disabled' : ''}>${HEB_LETTERS[oi] || (oi+1)}. ${formatRichText(opt, !!tq.isHtml)}</button>`;
          }).join('')}
          ${ans ? `
            <div style="margin-top:12px;">
              <div style="font-weight:800;font-size:14px;color:${picked === tq.correctIndex ? '#15803D' : '#B91C1C'};margin-bottom:6px;">
                ${picked === tq.correctIndex ? '✅ תשובה מדויקת! (+10 XP)' : '❌ לא מדויק — הנה הפירוק המלא של כל האפשרויות:'}
              </div>
              ${(tq.optionExplanations || []).map((oe, oi) => `<div class="distractor-card ${oi === tq.correctIndex ? 'is-right' : 'is-wrong'}"><strong>${HEB_LETTERS[oi] || (oi+1)}׳:</strong> ${formatRichText(oe, !!tq.isHtml)}</div>`).join('')}
              ${tq.mentalModel ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(tq.mentalModel, !!tq.isHtml)}</div>` : ''}
              ${tq.generalExplanation ? `<div class="exp-box"><strong>📖 הסבר מלא:</strong> ${formatRichText(tq.generalExplanation, !!tq.isHtml)}</div>` : ''}
            </div>
          ` : ''}
          <button class="btn-3d ${ans ? 'btn-green' : 'btn-blue'}" id="advanceAfterTopicBtn" style="width:100%;margin-top:14px;font-size:15px;">
            ${tIdx + 1 < totalTopics ? `המשך לנושא הבא (${tIdx + 2} מתוך ${totalTopics}): ${esc((topics[tIdx + 1] && topics[tIdx + 1].title) || '')} ←` : 'המשך לסימולציה המסכמת ומבחן תת-הפרק ←'}
          </button>
        </div>
      `;
    } else {
      const nxt = getNextNodeAfter(sub.nodeId);
      stageBodyHtml = `
        <div class="card" style="background:linear-gradient(135deg,#F0FDF4,#EFF6FF);border-color:#BBF7D0;">
          <span class="badge-pill" style="background:#DCFCE7;color:#15803D;">🏁 סיכום תת-פרק ${esc(sub.nodeId)}</span>
          <div style="font-weight:800;font-size:16px;margin-top:5px;">סיימת את כל ${totalTopics} הנושאים של ${esc(sub.title)}!</div>
        </div>
        ${subSim ? `
          <div class="micro-sim-card">
            <div class="micro-sim-head">🧪 סימולציה מסכמת לתת-פרק ${esc(sub.nodeId)}: ${esc(subSim.title || subSim.titleHe || '')}</div>
            <div class="sim-surface" id="microSimMount"></div>
          </div>
        ` : ''}
        <button class="btn-3d btn-green" id="goToQuizBtn" style="width:100%;margin:14px 0 10px;font-size:15px;">עבור למבחן סוף תת-הפרק (${qs.length} שאלות) ←</button>
        ${nxt ? `<button class="btn-3d btn-blue" id="directNextSubBtn" style="width:100%;margin:0 0 24px;font-size:14.5px;">המשך לשלב הבא: ${esc(nxt.id)} — ${esc(nxt.title)} ←</button>` : ''}
      `;
    }

    root.innerHTML = `
      <div class="stage-header">
        <button class="back-dark-btn" id="backToMapBtn">→ חזרה למפה</button>
        <div class="stage-title">${esc(sub.nodeId)} • ${esc(sub.title)}</div>
        <span class="stat-pill xp">⚡ ${STATE.progress.xp}</span>
      </div>
      <div class="view-pad" id="linearLessonBody">
        ${stepperHtml}
        ${stageBodyHtml}
      </div>
    `;

    document.getElementById('backToMapBtn').onclick = () => { stopAudio(); STATE.activeLesson = null; render(); };

    // Topic stepper clicks
    root.querySelectorAll('[data-step-ti]').forEach(b => {
      b.onclick = () => {
        stopAudio();
        STATE.activeLesson.topicIdx = Number(b.dataset.stepTi);
        STATE.activeLesson.stage = 'learn';
        STATE.activeLesson.revealCount = STATE.settings.showAllUpfront ? 999 : 3;
        renderLessonView(root);
        window.scrollTo({ top: 0 });
      };
    });
    const sumTab = root.querySelector('[data-step-summary]');
    if (sumTab) sumTab.onclick = () => {
      stopAudio();
      STATE.activeLesson.stage = 'sub_summary';
      renderLessonView(root);
      window.scrollTo({ top: 0 });
    };

    const allTurnEls = Array.from(root.querySelectorAll('.dialogue-turn'));
    allTurnEls.forEach(turnEl => {
      const aBtn = turnEl.querySelector('.avatar-btn');
      const pBtn = turnEl.querySelector('.play-turn-btn');
      const aKey = aBtn ? aBtn.dataset.akey : (pBtn ? pBtn.dataset.akey : '');
      const togglePlay = () => {
        if (STATE.playingKey === aKey) { stopAudio(); return; }
        playAudioKey(chapterNum, aKey, turnEl, null);
      };
      if (aBtn) aBtn.onclick = togglePlay;
      if (pBtn) pBtn.onclick = togglePlay;
    });

    root.querySelectorAll('.play-topic-btn').forEach(btn => {
      btn.onclick = () => {
        const ti = Number(btn.dataset.ti);
        const topicTurns = allTurnEls.filter(el => Number(el.dataset.topic) === ti);
        if (!topicTurns.length) return;
        let idx = 0;
        const playNext = () => {
          if (idx >= topicTurns.length) { stopAudio(); return; }
          const el = topicTurns[idx++];
          const k = el.querySelector('.avatar-btn')?.dataset.akey || '';
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          playAudioKey(chapterNum, k, el, playNext);
        };
        playNext();
      };
    });

    root.querySelectorAll('.fs-expand-btn').forEach(btn => {
      btn.onclick = () => {
        const vsObj = STATE.visualSummaries[btn.dataset.fskey] || STATE.visualSummaries[`${sub.nodeId}_t${tIdx}`];
        if (vsObj) { STATE.fullscreenHtml = { title: vsObj.title || 'תרשים ויזואלי', html: vsObj.html }; renderModal(); }
      };
    });

    root.querySelectorAll('.topic-sim-mount').forEach(el => {
      const tsObj = STATE.topicSims[el.dataset.tkey] || STATE.topicSims[`${sub.nodeId}_t${tIdx}`];
      if (tsObj) mountInteractiveWidget(el, tsObj.html, tsObj.initJs || tsObj.code, tsObj.css);
    });

    const simMount = document.getElementById('microSimMount');
    if (simMount && subSim) mountInteractiveWidget(simMount, subSim.html, subSim.initJs || subSim.code, subSim.css);

    const markCurrentTopicDone = () => {
      if (!STATE.progress.completedTopics) STATE.progress.completedTopics = {};
      STATE.progress.completedTopics[sub.nodeId + '__t' + tIdx] = true;
      saveProgress();
    };

    root.querySelectorAll('.topic-q-opt').forEach(btn => {
      btn.onclick = () => {
        const ti = Number(btn.dataset.tqi), oi = Number(btn.dataset.oi);
        STATE.activeLesson.quizState['t_' + ti] = oi;
        const q = (sub.questions || [])[ti];
        if (q && oi === q.correctIndex) { STATE.progress.xp += 10; }
        markCurrentTopicDone();
        renderLessonView(root);
      };
    });

    const rMore = document.getElementById('revealMoreBtn');
    if (rMore) rMore.onclick = () => { STATE.activeLesson.revealCount += 3; renderLessonView(root); };
    const rAll = document.getElementById('revealAllBtn');
    if (rAll) rAll.onclick = () => { STATE.activeLesson.revealCount = 999; renderLessonView(root); };

    const toTq = document.getElementById('toTopicQuizBtn');
    if (toTq) toTq.onclick = () => {
      stopAudio();
      if (tq) {
        STATE.activeLesson.stage = 'topic_quiz';
      } else {
        markCurrentTopicDone();
        if (tIdx + 1 < totalTopics) { STATE.activeLesson.topicIdx = tIdx + 1; STATE.activeLesson.stage = 'learn'; STATE.activeLesson.revealCount = STATE.settings.showAllUpfront ? 999 : 3; }
        else { STATE.activeLesson.stage = 'sub_summary'; }
      }
      renderLessonView(root);
      window.scrollTo({ top: 0 });
    };

    const backLearn = document.getElementById('backToTopicLearnBtn');
    if (backLearn) backLearn.onclick = () => { STATE.activeLesson.stage = 'learn'; STATE.activeLesson.revealCount = 999; renderLessonView(root); window.scrollTo({ top: 0 }); };

    const advBtn = document.getElementById('advanceAfterTopicBtn');
    if (advBtn) advBtn.onclick = () => {
      stopAudio();
      markCurrentTopicDone();
      if (tIdx + 1 < totalTopics) {
        STATE.activeLesson.topicIdx = tIdx + 1;
        STATE.activeLesson.stage = 'learn';
        STATE.activeLesson.revealCount = STATE.settings.showAllUpfront ? 999 : 3;
      } else {
        STATE.activeLesson.stage = 'sub_summary';
      }
      renderLessonView(root);
      window.scrollTo({ top: 0 });
    };

    const qBtn = document.getElementById('goToQuizBtn');
    if (qBtn) qBtn.onclick = () => { stopAudio(); STATE.activeLesson.mode = 'quiz'; renderLessonView(root); window.scrollTo({ top: 0 }); };
    const dnBtn = document.getElementById('directNextSubBtn');
    if (dnBtn) dnBtn.onclick = () => { stopAudio(); const nxt = getNextNodeAfter(sub.nodeId); if (nxt) openNodeItem(nxt); };
  }

  let revealLock = false;
  function checkScrollReveal() {
    if (revealLock || !STATE.activeLesson || STATE.activeLesson.mode !== 'read' || (STATE.activeLesson.stage && STATE.activeLesson.stage !== 'learn')) return;
    const curT = (STATE.activeLesson.sub.topics || [])[STATE.activeLesson.topicIdx || 0];
    const maxLen = (curT && curT.dialogue ? curT.dialogue.length : 0);
    if (STATE.activeLesson.revealCount >= maxLen) return;
    if (document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) < 300) {
      revealLock = true;
      STATE.activeLesson.revealCount = Math.min(maxLen, STATE.activeLesson.revealCount + 2);
      renderLessonView(document.getElementById('mainView'));
      setTimeout(() => { revealLock = false; }, 160);
    }
  }
  ['scroll', 'touchmove', 'touchend', 'wheel'].forEach(ev => window.addEventListener(ev, checkScrollReveal, { passive: true }));

  window.addEventListener('scroll', () => {
    if (STATE.view !== 'map' || STATE.activeLesson || STATE.activeLab) return;
    const bands = document.querySelectorAll('.chapter-band');
    let best = STATE.activeChapter;
    for (const b of bands) {
      const r = b.getBoundingClientRect();
      if (r.top <= 220 && r.bottom >= 220) { best = Number(b.dataset.ch); break; }
    }
    if (best !== STATE.activeChapter) { STATE.activeChapter = best; renderElevator(); }
  }, { passive: true });

  function renderLabView(root) {
    const { labId, lab } = STATE.activeLab;
    root.innerHTML = `
      <div class="stage-header">
        <button class="back-dark-btn" id="backFromLabBtn">→ חזרה למפה</button>
        <div class="stage-title">🧪 מעבדה מקיפה — פרק ${esc(lab?.chapter || '')}</div>
        <span class="stat-pill xp">⚡ ${STATE.progress.xp}</span>
      </div>
      <div class="view-pad">
        <div class="card">
          <span class="badge-pill">🧪 מעבדת סימולציה מקיפה • ${esc(labId)}</span>
          <h2 style="margin:6px 0 4px;font-size:18px;">${esc(lab?.title || lab?.titleHe || labId)}</h2>
          <p style="margin:0 0 10px;font-size:13px;color:var(--muted);">${esc(lab?.subtitle || lab?.subtitleHe || '')}</p>
          <div class="sim-surface" id="chapterLabMount" style="border:1.5px solid var(--border);border-radius:16px;"></div>
          <button class="btn-3d btn-green" id="completeLabBtn" style="width:100%;margin-top:12px;">סיימתי את המעבדה (+100 XP) ✓</button>
        </div>
      </div>
    `;
    document.getElementById('backFromLabBtn').onclick = () => { STATE.activeLab = null; render(); };
    document.getElementById('completeLabBtn').onclick = () => {
      const firstDone = !STATE.progress.completedNodes[labId];
      STATE.progress.completedNodes[labId] = true;
      awardXp(firstDone ? 100 : 20);
      triggerHaptic('success');
      STATE.activeLab = null;
      render();
    };
    if (lab) mountInteractiveWidget(document.getElementById('chapterLabMount'), lab.html, lab.initJs || lab.code, lab.css);
  }

  function renderExamsView(root) {
    const ed = STATE.examsData;
    const t1Label = ed.tab1Label || `🎯 אמריקאיות (${(ed.bank || []).length})`;
    const t2Label = ed.tab2Label || `📚 מבחנים (${(ed.archive || []).length})`;
    const t3Label = ed.tab3Label || `📖 נוסף (${(ed.extra || []).length})`;

    let contentHtml = '';
    if (STATE.examsSubtab === 'bank') {
      const q = STATE.examsQuery.trim().toLowerCase();
      const filtered = (ed.bank || []).filter(item => {
        if (STATE.bankTypeFilter !== 'ALL' && item.qType && item.qType !== STATE.bankTypeFilter) return false;
        if (!q) return true;
        return ((item.title || '') + ' ' + (item.topic || '') + ' ' + (item.questionHtml || '')).toLowerCase().includes(q);
      });
      const cur = filtered.length ? filtered[STATE.bankIdx % filtered.length] : null;
      const hasTypes = (ed.bank || []).some(x => x.qType === 'tf');
      contentHtml = `
        <input class="search-input" id="bankSearch" placeholder="חפש שאלה לפי נושא, מושג או מילה..." value="${esc(STATE.examsQuery)}">
        ${hasTypes ? `
          <div class="filter-chips">
            <button class="chip-btn ${STATE.bankTypeFilter === 'ALL' ? 'active' : ''}" data-bt="ALL">הכל (${ed.bank.length})</button>
            <button class="chip-btn ${STATE.bankTypeFilter === 'mcq' ? 'active' : ''}" data-bt="mcq">רב-ברירה</button>
            <button class="chip-btn ${STATE.bankTypeFilter === 'tf' ? 'active' : ''}" data-bt="tf">נכון/לא נכון</button>
          </div>
        ` : ''}
        ${cur ? `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="badge-pill" style="white-space:nowrap;flex-shrink:0;">שאלה ${(STATE.bankIdx % filtered.length) + 1} מתוך ${filtered.length}</span>
              <span style="font-size:11.5px;color:var(--muted);text-align:left;">${esc(((cur.subtitle || cur.topic || '') === (cur.title || '')) ? (cur.chapter ? ('פרק ' + cur.chapter) : '') : (cur.subtitle || cur.topic || ''))}</span>
            </div>
            ${cur.title ? `<div style="font-weight:800;font-size:15.5px;margin-bottom:8px;">${esc(cur.title)}</div>` : ''}
            <div class="exam-q-html" style="background:var(--surface-2);padding:12px;border-radius:12px;border:1px solid var(--border);margin-bottom:11px;">
              ${formatRichText(cur.questionHtml || '', true)}
            </div>
            ${cur.options && cur.options.length ? `
              ${cur.options.map((opt, oi) => {
                let cls = 'quiz-opt';
                if (STATE.bankPicked !== null) {
                  if (oi === cur.correctIndex) cls += ' correct';
                  else if (oi === STATE.bankPicked) cls += ' wrong';
                }
                const txt = typeof opt === 'string' ? opt : (opt.text || opt.label || '');
                return `<button class="${cls} bank-opt-btn" data-oi="${oi}" ${STATE.bankPicked !== null ? 'disabled' : ''}>${/^[א-ו][\.׳')]/.test(txt.trim()) ? '' : ((HEB_LETTERS[oi] || (oi+1)) + '. ')}${formatRichText(txt, true)}</button>`;
              }).join('')}
              ${STATE.bankPicked !== null ? `
                <div style="margin-top:8px;">
                  ${cur.options.map((opt, oi) => {
                    const ex = typeof opt === 'object' ? (opt.explanation || '') : ((cur.optionExplanations || [])[oi] || '');
                    if (!ex) return '';
                    return `<div class="distractor-card ${oi === cur.correctIndex ? 'is-right' : 'is-wrong'}"><strong>${HEB_LETTERS[oi] || (oi+1)}׳:</strong> ${formatRichText(ex, true)}</div>`;
                  }).join('')}
                  ${cur.mindsetBefore ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(cur.mindsetBefore, true)}</div>` : ''}
                  ${(!cur.formalAnswerHtml && cur.explanationHtml && cur.explanationHtml.trim() !== ((cur.optionExplanations || [])[cur.correctIndex] || '').trim()) ? `<div class="exp-box" style="border-right-color:#22C55E;"><strong>💡 הסבר מסכם:</strong><div class="exam-q-html">${formatRichText(cur.explanationHtml, true)}</div></div>` : ''}
                  ${cur.formalAnswerHtml ? `<div class="exp-box" style="border-right-color:#22C55E;"><strong>✅ תשובה פורמלית:</strong><div class="exam-q-html">${formatRichText(cur.formalAnswerHtml, true)}</div></div>` : ''}
                  ${cur.deepSolutionHtml ? `<div class="exp-box"><strong>📖 הרחבה עמוקה:</strong><div class="exam-q-html">${formatRichText(cur.deepSolutionHtml, true)}</div></div>` : ''}
                </div>
              ` : ''}
            ` : `
              ${!STATE.bankRevealed ? `<button class="btn-3d btn-blue" id="revealBankBtn" style="width:100%;">הצג פתרון 3 שלבים 💡</button>` : `
                ${cur.mindsetBefore ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(cur.mindsetBefore, true)}</div>` : ''}
                ${cur.formalAnswerHtml ? `<div class="exp-box" style="border-right-color:#22C55E;"><strong>✅ תשובה פורמלית:</strong><div class="exam-q-html">${formatRichText(cur.formalAnswerHtml, true)}</div></div>` : ''}
                ${cur.deepSolutionHtml ? `<div class="exp-box" style="border-right-color:#1CB0F6;"><strong>📖 הרחבה עמוקה:</strong><div class="exam-q-html">${formatRichText(cur.deepSolutionHtml, true)}</div></div>` : ''}
              `}
            `}
            <div style="display:flex;justify-content:space-between;gap:8px;margin-top:12px;">
              <button class="btn-3d btn-ghost" id="prevBankBtn">→ הקודמת</button>
              <button class="btn-3d btn-green" id="nextBankBtn">השאלה הבאה ←</button>
            </div>
          </div>
        ` : `<div class="card">לא נמצאו שאלות מתאימות לחיפוש.</div>`}
      `;
    } else if (STATE.examsSubtab === 'archive') {
      const q = STATE.examsQuery.trim().toLowerCase();
      const filtered = (ed.archive || []).filter(ex => !q || ((ex.title || '') + ' ' + (ex.semester || '')).toLowerCase().includes(q));
      contentHtml = `
        <input class="search-input" id="examSearch" placeholder="חפש מבחן לפי סמסטר, שנה או נושא..." value="${esc(STATE.examsQuery)}">
        ${filtered.map(ex => {
          const open = STATE.expandedExamId === ex.id;
          const qList = ex.questions || [];
          return `
            <div class="card exam-archive-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;" data-exid="${esc(ex.id)}" class="exam-toggle">
                <div>
                  <span class="badge-pill">${esc(ex.semester || 'מבחן')}</span>
                  <div style="font-weight:800;font-size:15px;margin-top:4px;">${esc(ex.title)}</div>
                  <div style="font-size:12px;color:var(--muted);">${qList.length || ex.questionCount || 0} שאלות • מעוצב למובייל</div>
                </div>
                <span style="font-size:18px;font-weight:800;">${open ? '▲' : '▼'}</span>
              </div>
              ${open ? `
                <div class="exam-q-list">
                  ${qList.map((eq, idx) => {
                    const pts = String(eq.points || '').replace(/נק['׳]/g, '').trim();
                    const eqKey = `${ex.id}__q${idx}`;
                    const opts = Array.isArray(eq.options) ? eq.options : [];
                    const hasOpts = opts.length >= 2;
                    let corrIdx = typeof eq.correctIndex === 'number' ? eq.correctIndex : opts.findIndex(o => o && typeof o === 'object' && o.isCorrect);
                    const picked = STATE.archivePicked[eqKey];
                    const answered = picked !== undefined;
                    const solBody = eq.deepSolutionHtml || eq.solutionHtml || '';
                    return `
                      <details class="exam-q-card" ${idx === 0 ? 'open' : ''}>
                        <summary class="exam-q-summary">
                          <span>שאלה ${esc(eq.num || (idx + 1))}${pts ? ` (${esc(pts)} נק׳)` : ''}${(eq.title || eq.topic) ? ` — ${esc(String(eq.title || eq.topic).replace(/^(?:שאלה\s+\d+\s*(?:\([^)]*\))?\s*[:\-—–]?\s*)+/, '').trim())}` : ''}</span>
                          <span class="exam-q-chev">▾</span>
                        </summary>
                        <div class="exam-q-body">
                          <div class="exam-q-html exam-stem-box">
                            ${formatRichText(eq.questionHtml || '', true)}
                          </div>
                          ${hasOpts ? `
                            <div class="exam-mcq-opts">
                              ${opts.map((opt, oi) => {
                                const optTxt = typeof opt === 'string' ? opt : (opt.text || opt.label || '');
                                let cls = 'quiz-opt arch-opt-btn';
                                if (answered) {
                                  if (oi === corrIdx) cls += ' correct';
                                  else if (oi === picked) cls += ' wrong';
                                }
                                return `<button class="${cls}" data-eqk="${esc(eqKey)}" data-oi="${oi}" ${answered ? 'disabled' : ''}>${formatRichText(optTxt, true)}</button>`;
                              }).join('')}
                              ${answered ? `<div class="arch-mcq-fb ${picked === corrIdx ? 'ok' : 'bad'}">${picked === corrIdx ? '✅ תשובה נכונה!' : '❌ לא מדויק — פתחו את הפתרון למטה להסבר המלא.'}</div>` : ''}
                            </div>
                          ` : ''}
                          <div class="exam-acc-stack">
                            ${eq.hintHtml ? `<details class="exam-acc acc-hint"><summary>💡 הצג רמז</summary><div class="exam-acc-body exam-q-html">${formatRichText(eq.hintHtml, true)}</div></details>` : ''}
                            ${eq.mindsetBefore ? `<details class="exam-acc acc-mind"><summary>🧠 מודל מנטלי ודרך חשיבה</summary><div class="exam-acc-body exam-q-html">${formatRichText(eq.mindsetBefore, true)}</div></details>` : ''}
                            ${eq.formalAnswerHtml ? `<details class="exam-acc acc-formal"><summary>✅ תשובה פורמלית למבחן</summary><div class="exam-acc-body exam-q-html">${formatRichText(eq.formalAnswerHtml, true)}</div></details>` : ''}
                            ${solBody ? `<details class="exam-acc acc-deep"><summary>📐 פתרון מורחב ומלא</summary><div class="exam-acc-body exam-q-html">${formatRichText(solBody, true)}</div></details>` : ''}
                          </div>
                        </div>
                      </details>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      `;
    } else {
      const q = STATE.examsQuery.trim().toLowerCase();
      const items = (ed.extra || []).filter(g => !q || ((g.title || g.term || '') + ' ' + (g.body || g.def || '')).toLowerCase().includes(q));
      contentHtml = `
        <input class="search-input" id="extraSearch" placeholder="חפש..." value="${esc(STATE.examsQuery)}">
        ${items.map(g => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="font-size:15px;">${esc(g.title || g.term || '')}</strong>
              ${g.tag || g.cat ? `<span class="badge-pill">${esc(g.tag || g.cat)}</span>` : ''}
            </div>
            <div class="exam-q-html" style="margin-top:6px;">${formatRichText(g.body || g.def || '', true)}</div>
            ${g.example ? `<div style="font-size:12.5px;color:#0369A1;background:#F0F9FF;padding:7px 9px;border-radius:9px;margin-top:6px;"><strong>דוגמה:</strong> ${esc(g.example)}</div>` : ''}
          </div>
        `).join('')}
      `;
    }

    root.innerHTML = `
      <div class="view-pad">
        <div class="subtabs">
          <button class="subtab ${STATE.examsSubtab === 'bank' ? 'active' : ''}" data-st="bank">${esc(t1Label)}</button>
          <button class="subtab ${STATE.examsSubtab === 'archive' ? 'active' : ''}" data-st="archive">${esc(t2Label)}</button>
          <button class="subtab ${STATE.examsSubtab === 'extra' ? 'active' : ''}" data-st="extra">${esc(t3Label)}</button>
        </div>
        ${contentHtml}
      </div>
    `;
    root.querySelectorAll('.subtab').forEach(b => { b.onclick = () => { STATE.examsSubtab = b.dataset.st; STATE.examsQuery = ''; renderExamsView(root); }; });
    root.querySelectorAll('.chip-btn').forEach(b => { b.onclick = () => { STATE.bankTypeFilter = b.dataset.bt; STATE.bankIdx = 0; STATE.bankRevealed = false; STATE.bankPicked = null; renderExamsView(root); }; });
    const srch = document.getElementById('examSearch') || document.getElementById('extraSearch') || document.getElementById('bankSearch');
    if (srch) srch.oninput = (e) => { STATE.examsQuery = e.target.value; STATE.bankIdx = 0; STATE.bankPicked = null; renderExamsView(root); };
    root.querySelectorAll('.exam-toggle').forEach(el => { el.onclick = () => { STATE.expandedExamId = STATE.expandedExamId === el.dataset.exid ? null : el.dataset.exid; renderExamsView(root); }; });
    root.querySelectorAll('.arch-opt-btn').forEach(b => {
      b.onclick = () => {
        STATE.archivePicked[b.dataset.eqk] = Number(b.dataset.oi);
        renderExamsView(root);
      };
    });
    root.querySelectorAll('.bank-opt-btn').forEach(b => {
      b.onclick = () => {
        const oi = Number(b.dataset.oi);
        STATE.bankPicked = oi;
        const qList = (STATE.examsData && STATE.examsData.bank) || [];
        const qTerm = STATE.examsQuery.trim().toLowerCase();
        const flt = qList.filter(item => (STATE.bankTypeFilter === 'ALL' || !item.qType || item.qType === STATE.bankTypeFilter) && (!qTerm || ((item.questionHtml || '') + ' ' + (item.topic || '') + ' ' + (item.title || '')).toLowerCase().includes(qTerm)));
        const curItem = flt[STATE.bankIdx % Math.max(1, flt.length)];
        if (curItem && typeof curItem.correctIndex === 'number') {
          recordQuizAttempt(oi === curItem.correctIndex, curItem.id || ('bank_' + STATE.bankIdx), 15);
        }
        renderExamsView(root);
      };
    });
    const rb = document.getElementById('revealBankBtn');
    if (rb) rb.onclick = () => { STATE.bankRevealed = true; renderExamsView(root); };
    const pb = document.getElementById('prevBankBtn');
    if (pb) pb.onclick = () => { STATE.bankIdx = Math.max(0, STATE.bankIdx - 1); STATE.bankRevealed = false; STATE.bankPicked = null; renderExamsView(root); };
    const nb = document.getElementById('nextBankBtn');
    if (nb) nb.onclick = () => { STATE.bankIdx++; STATE.bankRevealed = false; STATE.bankPicked = null; renderExamsView(root); };
  }

  function renderLabsGallery(root) {
    const labEntries = Object.entries(STATE.chapterLabs || {});
    root.innerHTML = `
      <div class="view-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h2 style="margin:0;font-size:18px;">🧪 ${labEntries.length} מעבדות פרקיות מקיפות</h2>
          <button class="btn-3d btn-ghost" id="backMapFromLabs" style="padding:6px 12px;font-size:12px;min-height:36px;">→ למפה</button>
        </div>
        ${labEntries.map(([k, lab]) => {
          const lid = (lab && lab.nodeId) || k;
          return `
          <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <span class="badge-pill">מעבדה ${esc(lid)}</span>
              <div style="font-weight:800;font-size:15px;margin-top:4px;">${esc((lab && (lab.title || lab.titleHe)) || '')}</div>
              <div style="font-size:12px;color:var(--muted);">${esc((lab && (lab.subtitle || lab.subtitleHe)) || '')}</div>
            </div>
            <button class="btn-3d btn-blue open-lab-btn" data-lid="${esc(lid)}" style="flex-shrink:0;">הפעל</button>
          </div>
        `;
        }).join('')}
      </div>
    `;
    document.getElementById('backMapFromLabs').onclick = () => { STATE.view = 'map'; render(); };
    root.querySelectorAll('.open-lab-btn').forEach(b => { b.onclick = () => openNodeItem({ type: 'lab', labId: b.dataset.lid, lab: STATE.chapterLabs[b.dataset.lid] }); });
  }

  function renderFsrsView(root) {
    const allQs = [];
    for (const ch of STATE.course.chapters) {
      for (const s of ch.subchapters) {
        for (const q of (s.questions || [])) allQs.push({ ...q, nodeId: s.nodeId, subTitle: s.title });
      }
    }
    const q = allQs[STATE.fsrsIdx % allQs.length];
    root.innerHTML = `
      <div class="view-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h2 style="margin:0;font-size:18px;">🧠 חזרה מרווחת FSRS</h2>
          <button class="btn-3d btn-ghost" id="backMapFromFsrs" style="padding:6px 12px;font-size:12px;min-height:36px;">→ למפה</button>
        </div>
        <div class="card">
          <span class="badge-pill">שאלה ${(STATE.fsrsIdx % allQs.length) + 1} מתוך ${allQs.length} • שלב ${esc(q.nodeId)}</span>
          <div style="font-size:12px;color:var(--muted);margin:5px 0;">${esc(q.subTitle)}</div>
          <div style="font-weight:800;font-size:15px;margin-bottom:10px;">${formatRichText(q.question, !!q.isHtml)}</div>
          ${q.options.map((opt, oi) => `<button class="quiz-opt fsrs-opt" data-oi="${oi}">${HEB_LETTERS[oi] || (oi+1)}. ${formatRichText(opt, !!q.isHtml)}</button>`).join('')}
          <div id="fsrsFeedback"></div>
          <button class="btn-3d btn-green" id="nextFsrsBtn" style="width:100%;margin-top:10px;">שאלה הבאה בתור ←</button>
        </div>
      </div>
    `;
    document.getElementById('backMapFromFsrs').onclick = () => { STATE.view = 'map'; render(); };
    root.querySelectorAll('.fsrs-opt').forEach(btn => {
      btn.onclick = () => {
        const oi = Number(btn.dataset.oi);
        root.querySelectorAll('.fsrs-opt').forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.correctIndex) b.classList.add('correct');
          else if (idx === oi) b.classList.add('wrong');
        });
        recordQuizAttempt(oi === q.correctIndex, q.id || ('fsrs_' + STATE.fsrsIdx), 10);
        renderTopBar();
        document.getElementById('fsrsFeedback').innerHTML = `
          ${(q.optionExplanations || []).map((oe, idx) => `
            <div class="distractor-card ${idx === q.correctIndex ? 'is-right' : 'is-wrong'}">
              <strong>${HEB_LETTERS[idx] || (idx+1)}׳:</strong> ${formatRichText(oe, !!q.isHtml)}
            </div>
          `).join('')}
          ${q.mentalModel ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(q.mentalModel, !!q.isHtml)}</div>` : ''}
        `;
      };
    });
    document.getElementById('nextFsrsBtn').onclick = () => { STATE.fsrsIdx++; renderFsrsView(root); };
  }

  function buildPodcastPlaylist() {
    if (STATE.podcastPlaylist && STATE.podcastPlaylist.length) return STATE.podcastPlaylist;
    const list = [];
    for (const ch of (STATE.course?.chapters || [])) {
      const chTitle = cleanChTitle(ch.title);
      for (const sub of (ch.subchapters || [])) {
        for (const t of (sub.topics || [])) {
          const turns = t.dialogue || [];
          turns.forEach((tr, di) => {
            if (!tr || !tr.text) return;
            list.push({
              idx: list.length,
              chNum: ch.chapterNumber,
              chTitle,
              subId: sub.nodeId,
              subTitle: sub.title,
              topicTitle: t.title || '',
              speaker: tr.speaker || 'avital',
              text: tr.text,
              audioKey: tr.audioKey || ''
            });
          });
        }
      }
    }
    STATE.podcastPlaylist = list;
    return list;
  }

  async function playPodcastAt(idx, rootEl) {
    const pl = buildPodcastPlaylist();
    if (!pl.length) return;
    const safeIdx = Math.max(0, Math.min(pl.length - 1, Number(idx) || 0));
    const item = pl[safeIdx];
    const prevCh = STATE.podcast.chFilter;
    STATE.podcast.idx = safeIdx;
    STATE.podcast.chFilter = item.chNum;
    STATE.progress.podcastIdx = safeIdx;
    saveProgress();

    // Preload next chapter shard seamlessly when near chapter end
    const nextItem = pl[safeIdx + 1];
    if (nextItem && nextItem.chNum !== item.chNum) {
      ensureVoiceChapter(nextItem.chNum).catch(() => {});
    }

    stopAudio();
    STATE.podcast.playing = true;
    const targetRoot = rootEl || document.getElementById('mainView');
    if (prevCh !== item.chNum || !document.getElementById('podCard-' + safeIdx)) {
      renderPodcastView(targetRoot);
    } else {
      updatePodcastActiveDom(safeIdx);
    }

    const card = document.getElementById('podCard-' + safeIdx);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const btn = card ? card.querySelector('.pod-play-btn') : null;
    await playTurnAudio(item.chNum, item.audioKey, btn, null, () => {
      if (STATE.view !== 'podcast') return;
      if (safeIdx + 1 < pl.length) {
        awardXp(2);
        renderTopBar();
        playPodcastAt(safeIdx + 1, document.getElementById('mainView'));
      } else {
        STATE.podcast.playing = false;
        renderPodcastView(document.getElementById('mainView'));
      }
    });
    // Ensure playing state stays true during active audio
    if (STATE.playingKey === item.audioKey) {
      STATE.podcast.playing = true;
      updatePodcastActiveDom(safeIdx);
    }
  }

  function updatePodcastActiveDom(activeIdx) {
    const pl = buildPodcastPlaylist();
    const cur = pl[activeIdx] || pl[0];
    document.querySelectorAll('.pod-turn-card').forEach(el => {
      const i = Number(el.dataset.pidx);
      el.classList.toggle('pod-active', i === activeIdx);
    });
    const statusEl = document.getElementById('podNowPlaying');
    if (statusEl && cur) {
      statusEl.innerHTML = `<strong>פרק ${cur.chNum} • ${esc(cur.subId)}</strong> — ${esc(cur.topicTitle || cur.subTitle)} <span style="opacity:.75;">(${activeIdx + 1}/${pl.length})</span>`;
    }
    const playBtn = document.getElementById('podPlayPauseBtn');
    if (playBtn) playBtn.textContent = STATE.podcast.playing ? '⏸ השהה' : '▶ נגן ברצף';
  }

  function renderPodcastView(root) {
    const pl = buildPodcastPlaylist();
    if (!pl.length) {
      root.innerHTML = `<div class="view-pad"><div class="card">אין קטעי שמע זמינים בקורס זה.</div></div>`;
      return;
    }
    const curIdx = Math.max(0, Math.min(pl.length - 1, STATE.podcast.idx || 0));
    const cur = pl[curIdx];
    const activeCh = STATE.podcast.chFilter || cur.chNum;
    const chItems = pl.filter(x => x.chNum === activeCh);
    const cast = STATE.assets?.castPortraits || {};
    const speeds = [0.85, 1.0, 1.25, 1.5, 1.75, 2.0];

    let lastSubId = '';
    let lastTopic = '';
    const transcriptHtml = chItems.map(item => {
      let header = '';
      if (item.subId !== lastSubId) {
        lastSubId = item.subId;
        lastTopic = '';
        header += `<div class="pod-sub-divider">📘 ${esc(item.subId)} — ${esc(item.subTitle)}</div>`;
      }
      if (item.topicTitle && item.topicTitle !== lastTopic) {
        lastTopic = item.topicTitle;
        header += `<div class="pod-topic-lbl">${esc(item.topicTitle)}</div>`;
      }
      const c = cast[item.speaker] || cast.avital || {};
      const name = c.displayName || c.name || item.speaker;
      const portrait = c.portrait || (c.poses && (c.poses.explain || c.poses.welcome)) || '';
      const isAct = item.idx === curIdx;
      return `
        ${header}
        <div class="pod-turn-card ${isAct ? 'pod-active' : ''}" id="podCard-${item.idx}" data-pidx="${item.idx}">
          <div class="pod-turn-head">
            <div style="display:flex;align-items:center;gap:8px;">
              ${portrait ? `<img src="${portrait}" alt="${esc(name)}" class="pod-avatar" />` : `<span class="pod-avatar-fallback">🎙️</span>`}
              <strong>${esc(name)}</strong>
            </div>
            <button class="play-turn-btn pod-play-btn" data-pidx="${item.idx}">${isAct && STATE.podcast.playing ? '⏹ עצור' : '🔊 נגן מכאן'}</button>
          </div>
          <div class="bubble-text">${formatRichText(item.text, false)}</div>
        </div>
      `;
    }).join('');

    root.innerHTML = `
      <div class="view-pad">
        <div class="pod-sticky-player">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="badge-pill" style="background:#EEF2FF;color:#3730A3;">🎧 מצב פודקאסט — ניגון רציף (טקסט + שמע בלבד)</span>
            <span style="font-size:11.5px;font-weight:800;color:var(--muted);">${pl.length} קטעים</span>
          </div>
          <div id="podNowPlaying" style="font-size:13px;margin-bottom:8px;color:var(--text);">
            <strong>פרק ${cur.chNum} • ${esc(cur.subId)}</strong> — ${esc(cur.topicTitle || cur.subTitle)} <span style="opacity:.75;">(${curIdx + 1}/${pl.length})</span>
          </div>
          <div style="display:flex;gap:6px;margin-bottom:8px;">
            <button class="btn-3d btn-ghost" id="podPrevBtn" style="padding:7px 10px;">⏮ הקודם</button>
            <button class="btn-3d btn-green" id="podPlayPauseBtn" style="flex:1;">${STATE.podcast.playing ? '⏸ השהה' : '▶ נגן ברצף'}</button>
            <button class="btn-3d btn-ghost" id="podNextBtn" style="padding:7px 10px;">הבא ⏭</button>
          </div>
          <div class="filter-chips" style="margin-bottom:6px;">
            ${speeds.map(sp => `<button class="chip-btn pod-spd-btn ${STATE.settings.playbackRate === sp ? 'active' : ''}" data-spd="${sp}">${sp}x</button>`).join('')}
          </div>
          <div class="pod-ch-strip">
            ${STATE.course.chapters.map(ch => `<button class="chip-btn pod-ch-btn ${activeCh === ch.chapterNumber ? 'active' : ''}" data-pch="${ch.chapterNumber}">פרק ${ch.chapterNumber}</button>`).join('')}
          </div>
        </div>
        <div class="pod-transcript">${transcriptHtml}</div>
      </div>
    `;

    document.getElementById('podPlayPauseBtn').onclick = () => {
      if (STATE.podcast.playing) {
        stopAudio();
        updatePodcastActiveDom(STATE.podcast.idx);
      } else {
        STATE.settings.audioEnabled = true;
        playPodcastAt(STATE.podcast.idx, root);
      }
    };
    document.getElementById('podPrevBtn').onclick = () => playPodcastAt(Math.max(0, STATE.podcast.idx - 1), root);
    document.getElementById('podNextBtn').onclick = () => playPodcastAt(Math.min(pl.length - 1, STATE.podcast.idx + 1), root);
    root.querySelectorAll('.pod-spd-btn').forEach(b => {
      b.onclick = () => {
        STATE.settings.playbackRate = Number(b.dataset.spd);
        saveSettings();
        if (STATE.currentAudio) STATE.currentAudio.playbackRate = STATE.settings.playbackRate;
        root.querySelectorAll('.pod-spd-btn').forEach(x => x.classList.toggle('active', Number(x.dataset.spd) === STATE.settings.playbackRate));
      };
    });
    root.querySelectorAll('.pod-ch-btn').forEach(b => {
      b.onclick = () => {
        const chNum = Number(b.dataset.pch);
        const firstIdx = pl.findIndex(x => x.chNum === chNum);
        STATE.podcast.chFilter = chNum;
        if (firstIdx >= 0) {
          STATE.podcast.idx = firstIdx;
          STATE.progress.podcastIdx = firstIdx;
          saveProgress();
        }
        if (STATE.podcast.playing && firstIdx >= 0) playPodcastAt(firstIdx, root);
        else renderPodcastView(root);
      };
    });
    root.querySelectorAll('.pod-turn-card').forEach(card => {
      card.onclick = (e) => {
        const idx = Number(card.dataset.pidx);
        if (e.target && e.target.classList.contains('pod-play-btn') && STATE.podcast.playing && STATE.podcast.idx === idx) {
          stopAudio();
          updatePodcastActiveDom(idx);
          return;
        }
        STATE.settings.audioEnabled = true;
        playPodcastAt(idx, root);
      };
    });
  }

  function runCourseSearch(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q || q.length < 2) return [];
    const results = [];
    for (const ch of (STATE.course?.chapters || [])) {
      for (const sub of (ch.subchapters || [])) {
        const subHit = (sub.title || '').toLowerCase().includes(q) || (sub.nodeId || '').toLowerCase().includes(q);
        let snippet = '';
        let topicHit = '';
        for (const t of (sub.topics || [])) {
          if ((t.title || '').toLowerCase().includes(q)) {
            topicHit = t.title;
            break;
          }
          for (const tr of (t.dialogue || [])) {
            if ((tr.text || '').toLowerCase().includes(q)) {
              const i = tr.text.toLowerCase().indexOf(q);
              const s = Math.max(0, i - 24);
              snippet = (s > 0 ? '...' : '') + tr.text.slice(s, s + 95) + '...';
              topicHit = t.title || '';
              break;
            }
          }
          if (snippet) break;
        }
        if (subHit || topicHit || snippet) {
          results.push({
            kind: snippet ? 'dialogue' : 'lesson',
            badge: snippet ? '💬 דיאלוג' : '📘 שיעור',
            title: `${sub.nodeId} • ${sub.title}`,
            sub: snippet || topicHit || `פרק ${ch.chapterNumber}`,
            chapterNum: ch.chapterNumber,
            subObj: sub
          });
        }
      }
    }
    const bank = (STATE.examsData && STATE.examsData.bank) || [];
    for (let i = 0; i < bank.length && results.length < 30; i++) {
      const ex = bank[i];
      const txt = ((ex.title || '') + ' ' + (ex.topic || '') + ' ' + (ex.questionHtml || '').replace(/<[^>]+>/g, ' ')).toLowerCase();
      if (txt.includes(q)) {
        results.push({
          kind: 'exam',
          badge: '📝 שאלת מבחן',
          title: ex.title || ex.topic || `שאלת מבחן #${i + 1}`,
          sub: (ex.questionHtml || '').replace(/<[^>]+>/g, ' ').trim().slice(0, 95) + '...',
          query: q
        });
      }
    }
    return results.slice(0, 28);
  }

  function renderModal() {
    const host = document.getElementById('modalHost');
    if (STATE.fullscreenHtml) {
      host.innerHTML = `
        <div class="fs-svg-overlay" id="fsSvgOverlay">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:8px;border-bottom:1px solid #E2E8F0;">
            <strong style="font-size:14px;">🔍 ${esc(STATE.fullscreenHtml.title)}</strong>
            <button class="back-dark-btn" id="closeFsSvgBtn">✕ סגור מסך מלא</button>
          </div>
          <div class="fs-svg-body">${STATE.fullscreenHtml.html}</div>
        </div>
      `;
      document.getElementById('closeFsSvgBtn').onclick = () => { STATE.fullscreenHtml = null; renderModal(); };
      return;
    }
    if (!STATE.modal) { host.innerHTML = ''; return; }
    let inner = '';
    if (STATE.modal === 'settings') {
      const speeds = [0.85, 1.0, 1.25, 1.5, 1.75, 2.0];
      const fonts = [{ v: 0.92, l: 'קומפקטי' }, { v: 1.0, l: 'רגיל' }, { v: 1.12, l: 'גדול' }];
      inner = `
        <h3 style="margin:0 0 12px;font-size:17px;">⚙️ הגדרות קורסמן ${esc(STATE.course.courseId)}</h3>
        <div class="card">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">🔊 קולות אולפניים (${STATE.course.voiceClipCount} הקלטות @ 1.115x)</div>
          <button class="btn-3d ${STATE.settings.audioEnabled ? 'btn-green' : 'btn-ghost'}" id="setAudioToggle" style="width:100%;margin-bottom:10px;">
            ${STATE.settings.audioEnabled ? '🔊 קול אולפני פעיל' : '🔇 קול מושתק'}
          </button>
          <div style="font-weight:800;font-size:13px;margin-bottom:6px;">⚡ התאמת מהירות נוספת (שומרת גובה קול):</div>
          <div class="filter-chips">
            ${speeds.map(sp => `<button class="chip-btn ${STATE.settings.playbackRate === sp ? 'active' : ''}" data-spd="${sp}">${sp}x</button>`).join('')}
          </div>
        </div>
        <div class="card">
          <div style="font-weight:800;font-size:13px;margin-bottom:6px;">🔤 גודל גופן:</div>
          <div class="filter-chips">
            ${fonts.map(f => `<button class="chip-btn ${STATE.settings.fontScale === f.v ? 'active' : ''}" data-fnt="${f.v}">${f.l}</button>`).join('')}
          </div>
          <div style="font-weight:800;font-size:13px;margin:10px 0 6px;">🌙 תצוגה (סימולציות ודיאגרמות תמיד על #ffffff):</div>
          <button class="btn-3d btn-ghost" id="setNightToggle" style="width:100%;">
            ${STATE.settings.nightMode ? '☀️ עבור למצב יום בהיר' : '🌙 עבור למצב לילה'}
          </button>
        </div>
        <div class="card">
          <div style="font-weight:800;font-size:13px;margin-bottom:6px;">🎯 יעד XP יומי והעדפות למידה:</div>
          <div class="filter-chips" style="margin-bottom:8px;">
            ${[50, 100, 200].map(g => `<button class="chip-btn ${STATE.settings.dailyXpGoal === g ? 'active' : ''}" data-xpg="${g}">${g} XP</button>`).join('')}
          </div>
          <div style="display:grid;gap:7px;">
            <button class="btn-3d ${STATE.settings.autoPlayNext ? 'btn-green' : 'btn-ghost'}" id="setAutoPlayToggle">${STATE.settings.autoPlayNext ? '🎧 ניגון רציף אוטומטי בשיעורים: פעיל' : '🎧 ניגון רציף אוטומטי בשיעורים: כבוי'}</button>
            <button class="btn-3d ${STATE.settings.showAllUpfront ? 'btn-blue' : 'btn-ghost'}" id="setShowAllToggle">${STATE.settings.showAllUpfront ? '📜 הצגת שיעור מלא מראש: פעיל' : '📜 חשיפה הדרגתית בגלילה (ברירת מחדל)'}</button>
            <button class="btn-3d btn-ghost" id="setResetProgBtn" style="color:#B91C1C;">🗑️ איפוס התקדמות בקורס</button>
          </div>
        </div>
        <button class="btn-3d btn-blue" id="closeModalBtn" style="width:100%;">סגור</button>
      `;
    } else if (STATE.modal === 'more') {
      const otherCourses = getOtherInstalledCourses();
      const switcherHtml = otherCourses.length ? `
        <div class="card" style="padding:10px 12px;margin-bottom:4px;border-color:#BFDBFE;background:#F8FAFC;">
          <div style="font-weight:800;font-size:12.5px;color:#1E3A8A;margin-bottom:7px;">🔀 מעבר מהיר לקורסים שהתחלת:</div>
          <div style="display:grid;gap:6px;">
            ${otherCourses.map(oc => `
              <button class="btn-3d btn-ghost switch-course-btn" data-cid="${esc(oc.courseId)}" data-ver="${esc(oc.version)}" style="justify-content:space-between;display:flex;align-items:center;padding:8px 11px;">
                <span>${esc(oc.emoji)} ${esc(oc.title)}</span>
                <span style="font-size:11.5px;color:#1D4ED8;font-weight:800;">${oc.pct}% ←</span>
              </button>
            `).join('')}
          </div>
        </div>
      ` : '';
      const updateBannerHtml = (STATE.courseUpdateVer || STATE.appUpdateVer) ? `
        <button class="btn-3d btn-green" id="moreUpdateNowBtn" style="background:#0284C7;border-color:#0369A1;">
          ${STATE.courseUpdateVer ? `🔄 עדכון זמין לקורס (${esc(STATE.courseUpdateVer)}) — עבור לעדכון` : `🚀 גרסה חדשה לקורסמן (v${esc(STATE.appUpdateVer)}) זמינה`}
        </button>
      ` : '';
      inner = `
        <h3 style="margin:0 0 12px;font-size:17px;">⋯ עוד בקורסמן ${esc(STATE.course.courseId)}</h3>
        <div style="display:grid;gap:8px;">
          ${updateBannerHtml}
          ${switcherHtml}
          <button class="btn-3d btn-green" id="morePodcastBtn">🎧 מצב פודקאסט — האזנה רציפה לכל הפרקים</button>
          <button class="btn-3d btn-blue" id="moreSearchBtn">🔍 חיפוש מהיר בנושאים, מושגים ומבחנים</button>
          <button class="btn-3d btn-blue" id="moreCoachBtn">🤖 מתכנן לימוד חכם AI ותזכורות</button>
          <button class="btn-3d btn-ghost" id="morePopupQBtn">⚡ הקפץ שאלת בזק עכשיו</button>
          <button class="btn-3d btn-ghost" id="moreFsrsBtn">🧠 חזרה מרווחת FSRS</button>
          <button class="btn-3d btn-ghost" id="morePickerBtn">🧭 בחירת פרק מהירה</button>
          <button class="btn-3d btn-ghost" id="moreAllCoursesBtn">🏠 מסך הבית (כל הקורסים)</button>
          <button class="btn-3d btn-ghost" id="closeModalBtn">סגור</button>
        </div>
      `;
    } else if (STATE.modal === 'search') {
      const hits = runCourseSearch(STATE.searchQuery);
      inner = `
        <h3 style="margin:0 0 10px;font-size:17px;">🔍 חיפוש מהיר ב-${esc(STATE.course.shortName)}</h3>
        <input class="search-input" id="courseSearchInput" placeholder="הקלד מושג, נושא או פרק (למשל Deadlock, RSA, סמפור...)" value="${esc(STATE.searchQuery)}" autocomplete="off" />
        <div id="courseSearchResults" style="max-height:52vh;overflow-y:auto;display:grid;gap:8px;margin-bottom:10px;">
          ${STATE.searchQuery.trim().length < 2
            ? `<div style="font-size:13px;color:var(--muted);text-align:center;padding:16px 6px;">הקלד לפחות 2 תווים כדי לחפש בשיעורים, בדיאלוגים ובבנק המבחנים.</div>`
            : (hits.length ? hits.map((h, i) => `
                <button class="srch-hit-card" data-sidx="${i}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <span class="badge-pill">${h.badge}</span>
                  </div>
                  <div style="font-weight:800;font-size:13.5px;margin-top:4px;color:var(--text);">${esc(h.title)}</div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px;">${esc(h.sub)}</div>
                </button>
              `).join('') : `<div style="font-size:13px;color:var(--muted);text-align:center;padding:16px 6px;">לא נמצאו תוצאות עבור "${esc(STATE.searchQuery)}".</div>`)
          }
        </div>
        <button class="btn-3d btn-ghost" id="closeModalBtn" style="width:100%;">סגור</button>
      `;
    } else if (STATE.modal === 'coach') {
      const remNodes = [];
      for (const ch of STATE.course.chapters) {
        for (const s of ch.subchapters) { if (!STATE.progress.completedNodes[s.nodeId]) remNodes.push({ id: s.nodeId, title: s.title, ch: ch.chapterNumber, sub: s, type: 'lesson' }); }
        const lid = ch.chapterNumber + '.F';
        if (!STATE.progress.completedNodes[lid]) remNodes.push({ id: lid, title: STATE.chapterLabs[lid]?.title || 'מעבדה פרקית', ch: ch.chapterNumber, labId: lid, lab: STATE.chapterLabs[lid], type: 'lab' });
      }
      const days = Math.max(3, Number(STATE.settings.examDays || 21));
      const mins = Number(STATE.settings.dailyMinutes || 30);
      const paceMult = STATE.settings.pace === 'marathon' ? 1.4 : (STATE.settings.pace === 'calm' ? 0.75 : 1.0);
      const perDay = Math.max(1, Math.ceil((remNodes.length / days) * paceMult));
      const todayItems = remNodes.slice(0, perDay);
      const day2Items = remNodes.slice(perDay, perDay * 2);
      const day3Items = remNodes.slice(perDay * 2, perDay * 3);
      inner = `
        <h3 style="margin:0 0 10px;font-size:17px;">🤖 מתכנן לימוד חכם AI — ${esc(STATE.course.courseId)}</h3>
        <div class="ai-coach-card">
          <div style="font-weight:800;font-size:14px;margin-bottom:4px;">📅 תוכנית יומית מותאמת אישית</div>
          <div style="font-size:12.5px;color:#334155;">נותרו <strong>${remNodes.length}</strong> שלבים • יעד: <strong>${days} ימים</strong> • מומלץ <strong>${perDay} שלבים</strong> (~${mins} דק׳) ביום</div>
        </div>
        <div class="card">
          <div style="font-weight:800;font-size:13px;margin-bottom:6px;">🗓️ ימים עד המבחן:</div>
          <div class="filter-chips">${[7,14,21,30,45].map(d => `<button class="chip-btn ${days === d ? 'active' : ''}" data-cdays="${d}">${d} ימים</button>`).join('')}</div>
          <div style="font-weight:800;font-size:13px;margin:8px 0 6px;">⏱️ זמן למידה יומי:</div>
          <div class="filter-chips">${[15,30,45,60,90].map(m => `<button class="chip-btn ${mins === m ? 'active' : ''}" data-cmins="${m}">${m} דק׳</button>`).join('')}</div>
          <div style="font-weight:800;font-size:13px;margin:8px 0 6px;">🚀 קצב למידה:</div>
          <div class="filter-chips">
            <button class="chip-btn ${STATE.settings.pace === 'calm' ? 'active' : ''}" data-cpace="calm">רגוע</button>
            <button class="chip-btn ${STATE.settings.pace === 'balanced' ? 'active' : ''}" data-cpace="balanced">מאוזן</button>
            <button class="chip-btn ${STATE.settings.pace === 'marathon' ? 'active' : ''}" data-cpace="marathon">מרתון מבחן</button>
          </div>
        </div>
        <div class="card">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">📋 חלוקת החומר ל-3 הימים הקרובים:</div>
          <div class="plan-day-row"><strong>היום (יום 1 • ~${mins} דק׳):</strong> ${todayItems.map(x => esc(x.id)).join(', ') || 'הכל הושלם!'} + חזרה מרווחת</div>
          ${day2Items.length ? `<div class="plan-day-row"><strong>מחר (יום 2):</strong> ${day2Items.map(x => esc(x.id)).join(', ')}</div>` : ''}
          ${day3Items.length ? `<div class="plan-day-row"><strong>בעוד יומיים (יום 3):</strong> ${day3Items.map(x => esc(x.id)).join(', ')}</div>` : ''}
          ${todayItems.length ? `<button class="btn-3d btn-green" id="startTodayPlanBtn" style="width:100%;margin-top:6px;">▶ התחל משימת היום (${esc(todayItems[0].id)})</button>` : ''}
        </div>
        <div class="card">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">🔔 תזכורת יומית והקפצת שאלות:</div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <label style="font-size:13px;font-weight:700;">שעת תזכורת יומית:</label>
            <input type="time" id="coachRemTime" value="${esc(STATE.settings.reminderTime || '20:00')}" style="padding:6px 10px;border-radius:10px;border:1.5px solid var(--border);font-family:inherit;font-weight:700;">
          </div>
          <div style="display:grid;gap:7px;">
            <button class="btn-3d ${STATE.settings.reminderEnabled ? 'btn-green' : 'btn-ghost'}" id="toggleRemBtn">${STATE.settings.reminderEnabled ? '🔔 תזכורת יומית פעילה (' + esc(STATE.settings.reminderTime) + ')' : '🔕 הפעל תזכורת יומית'}</button>
            <button class="btn-3d btn-ghost" id="exportIcsBtn">📅 הורד תזכורת יומית ליומן הטלפון (.ics)</button>
            <button class="btn-3d ${STATE.settings.popupQuestions ? 'btn-blue' : 'btn-ghost'}" id="togglePopupQBtn">${STATE.settings.popupQuestions ? '⚡ הקפצת שאלות בזק פעילה' : 'הפעל הקפצת שאלות בזק'}</button>
          </div>
        </div>
        <button class="btn-3d btn-ghost" id="closeModalBtn" style="width:100%;">סגור</button>
      `;
    } else if (STATE.modal === 'popupQ') {
      const allQs = [];
      for (const ch of STATE.course.chapters) for (const s of ch.subchapters) for (const q of (s.questions || [])) allQs.push({ ...q, nodeId: s.nodeId, subTitle: s.title });
      const q = allQs[STATE.fsrsIdx % allQs.length];
      inner = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="badge-pill">⚡ שאלת בזק AI • שלב ${esc(q.nodeId)}</span>
          <span style="font-size:12px;color:var(--muted);">${esc(q.subTitle)}</span>
        </div>
        <div style="font-weight:800;font-size:15px;margin-bottom:10px;">${formatRichText(q.question, !!q.isHtml)}</div>
        ${q.options.map((opt, oi) => `<button class="quiz-opt pop-opt-btn" data-oi="${oi}">${HEB_LETTERS[oi] || (oi+1)}. ${formatRichText(opt, !!q.isHtml)}</button>`).join('')}
        <div id="popQFeedback"></div>
        <div style="display:flex;gap:8px;margin-top:10px;">
          <button class="btn-3d btn-green" id="nextPopQBtn" style="flex:1;">שאלת בזק הבאה ⚡</button>
          <button class="btn-3d btn-ghost" id="closeModalBtn">סגור</button>
        </div>
      `;
    } else if (STATE.modal === 'picker') {
      const bgs = STATE.assets.chapterBackgrounds || {};
      inner = `
        <h3 style="margin:0 0 12px;font-size:17px;">🗺️ בחירת פרק — ${esc(STATE.course.courseId)}</h3>
        <div class="picker-grid">
          ${STATE.course.chapters.map(ch => `
            <button class="picker-card" data-pch="${ch.chapterNumber}" style="background-image:url('${bgs[String(ch.chapterNumber)] || ''}')">
              <div class="picker-card-scrim">
                <span style="font-size:11px;font-weight:800;opacity:0.9;">פרק ${ch.chapterNumber}</span>
                <span style="font-size:12.5px;font-weight:800;line-height:1.25;">${esc(cleanChTitle(ch.title))}</span>
              </div>
            </button>
          `).join('')}
        </div>
        <button class="btn-3d btn-ghost" id="closeModalBtn" style="width:100%;margin-top:12px;">סגור</button>
      `;
    }

    host.innerHTML = `<div class="sheet-backdrop" id="sheetBackdrop"><div class="sheet-panel">${inner}</div></div>`;
    document.getElementById('sheetBackdrop').onclick = (e) => { if (e.target.id === 'sheetBackdrop') { STATE.modal = null; renderModal(); } };
    const cb = document.getElementById('closeModalBtn');
    if (cb) cb.onclick = () => { STATE.modal = null; renderModal(); };

    if (STATE.modal === 'settings') {
      document.getElementById('setAudioToggle').onclick = () => { STATE.settings.audioEnabled = !STATE.settings.audioEnabled; if (!STATE.settings.audioEnabled) stopAudio(); saveSettings(); renderModal(); };
      document.getElementById('setNightToggle').onclick = () => { STATE.settings.nightMode = !STATE.settings.nightMode; saveSettings(); renderModal(); };
      host.querySelectorAll('[data-spd]').forEach(b => { b.onclick = () => { STATE.settings.playbackRate = Number(b.dataset.spd); saveSettings(); renderModal(); }; });
      host.querySelectorAll('[data-fnt]').forEach(b => { b.onclick = () => { STATE.settings.fontScale = Number(b.dataset.fnt); saveSettings(); renderModal(); }; });
      host.querySelectorAll('[data-xpg]').forEach(b => { b.onclick = () => { STATE.settings.dailyXpGoal = Number(b.dataset.xpg); saveSettings(); renderTopBar(); renderModal(); }; });
      document.getElementById('setAutoPlayToggle').onclick = () => { STATE.settings.autoPlayNext = !STATE.settings.autoPlayNext; saveSettings(); renderModal(); };
      document.getElementById('setShowAllToggle').onclick = () => { STATE.settings.showAllUpfront = !STATE.settings.showAllUpfront; saveSettings(); renderModal(); };
      document.getElementById('setResetProgBtn').onclick = () => { if (confirm('לאפס את ההתקדמות בקורס זה?')) { STATE.progress = { xp: 0, streak: 1, lastStudyDate: '', dailyXp: 0, dailyXpDate: todayIso(), correctCount: 0, totalAttempts: 0, podcastIdx: 0, completedNodes: {}, completedTopics: {}, answeredQs: {} }; saveProgress(); STATE.modal = null; render(); } };
    } else if (STATE.modal === 'more') {
      const goHub = () => {
        stopAudio();
        if (window.parent && window.parent !== window) { window.parent.postMessage({ type: 'courseman:exitCourse' }, '*'); }
        else if (window.CoursemanNative && window.CoursemanNative.exitCourse) { window.CoursemanNative.exitCourse(); }
        else if (window.CoursemanNative && window.CoursemanNative.goHome) { window.CoursemanNative.goHome(); }
        else { window.location.href = '../../index.html'; }
      };
      const upBtn = document.getElementById('moreUpdateNowBtn');
      if (upBtn) upBtn.onclick = goHub;
      host.querySelectorAll('.switch-course-btn').forEach(btn => {
        btn.onclick = () => {
          stopAudio();
          const cid = btn.dataset.cid;
          const ver = btn.dataset.ver || Date.now();
          window.location.href = `../${encodeURIComponent(cid)}/index.html?v=${encodeURIComponent(ver)}`;
        };
      });
      document.getElementById('morePodcastBtn').onclick = () => { saveMapScrollIfOnMap(); stopAudio(); STATE.modal = null; STATE.view = 'podcast'; render(); window.scrollTo({ top: 0 }); };
      document.getElementById('moreSearchBtn').onclick = () => { STATE.modal = 'search'; renderModal(); };
      document.getElementById('moreCoachBtn').onclick = () => { STATE.modal = 'coach'; renderModal(); };
      document.getElementById('morePopupQBtn').onclick = () => { STATE.modal = 'popupQ'; renderModal(); };
      document.getElementById('moreFsrsBtn').onclick = () => { STATE.modal = null; STATE.view = 'fsrs'; render(); window.scrollTo({ top: 0 }); };
      document.getElementById('morePickerBtn').onclick = () => { STATE.modal = 'picker'; renderModal(); };
      document.getElementById('moreAllCoursesBtn').onclick = goHub;
    } else if (STATE.modal === 'search') {
      const inp = document.getElementById('courseSearchInput');
      const bindHits = () => {
        const hits = runCourseSearch(STATE.searchQuery);
        const box = document.getElementById('courseSearchResults');
        if (box) {
          box.querySelectorAll('.srch-hit-card').forEach(btn => {
            btn.onclick = () => {
              const h = hits[Number(btn.dataset.sidx)];
              if (!h) return;
              STATE.modal = null;
              if (h.kind === 'exam') {
                STATE.view = 'exams';
                STATE.examsSubtab = 'bank';
                STATE.examsQuery = h.query || STATE.searchQuery;
                STATE.bankIdx = 0;
                render();
                window.scrollTo({ top: 0 });
              } else if (h.subObj) {
                openNodeItem({ type: 'lesson', chapterNum: h.chapterNum, sub: h.subObj });
              }
            };
          });
        }
      };
      bindHits();
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
        inp.oninput = (e) => {
          STATE.searchQuery = e.target.value;
          const hits = runCourseSearch(STATE.searchQuery);
          const box = document.getElementById('courseSearchResults');
          if (box) {
            box.innerHTML = STATE.searchQuery.trim().length < 2
              ? `<div style="font-size:13px;color:var(--muted);text-align:center;padding:16px 6px;">הקלד לפחות 2 תווים כדי לחפש בשיעורים, בדיאלוגים ובבנק המבחנים.</div>`
              : (hits.length ? hits.map((h, i) => `
                  <button class="srch-hit-card" data-sidx="${i}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><span class="badge-pill">${h.badge}</span></div>
                    <div style="font-weight:800;font-size:13.5px;margin-top:4px;color:var(--text);">${esc(h.title)}</div>
                    <div style="font-size:12px;color:var(--muted);margin-top:2px;">${esc(h.sub)}</div>
                  </button>
                `).join('') : `<div style="font-size:13px;color:var(--muted);text-align:center;padding:16px 6px;">לא נמצאו תוצאות עבור "${esc(STATE.searchQuery)}".</div>`);
            bindHits();
          }
        };
      }
    } else if (STATE.modal === 'coach') {
      const syncNativeReminder = () => {
        try {
          if (window.CoursemanNative && typeof window.CoursemanNative.scheduleDailyReminder === 'function') {
            const [hh, mm] = (STATE.settings.reminderTime || '20:00').split(':').map(x => Number(x) || 0);
            window.CoursemanNative.scheduleDailyReminder(STATE.course.courseId, STATE.course.shortName || STATE.course.title, hh, mm, !!STATE.settings.reminderEnabled);
          }
        } catch (_) {}
      };
      host.querySelectorAll('[data-cdays]').forEach(b => { b.onclick = () => { STATE.settings.examDays = Number(b.dataset.cdays); saveSettings(); renderModal(); }; });
      host.querySelectorAll('[data-cmins]').forEach(b => { b.onclick = () => { STATE.settings.dailyMinutes = Number(b.dataset.cmins); saveSettings(); renderModal(); }; });
      host.querySelectorAll('[data-cpace]').forEach(b => { b.onclick = () => { STATE.settings.pace = b.dataset.cpace; saveSettings(); renderModal(); }; });
      const rt = document.getElementById('coachRemTime');
      if (rt) rt.onchange = (e) => { STATE.settings.reminderTime = e.target.value; saveSettings(); syncNativeReminder(); };
      document.getElementById('toggleRemBtn').onclick = () => {
        STATE.settings.reminderEnabled = !STATE.settings.reminderEnabled;
        if (STATE.settings.reminderEnabled && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
        saveSettings(); syncNativeReminder(); renderModal();
      };
      document.getElementById('togglePopupQBtn').onclick = () => { STATE.settings.popupQuestions = !STATE.settings.popupQuestions; saveSettings(); renderModal(); };
      document.getElementById('exportIcsBtn').onclick = () => {
        const [hhStr, mmStr] = (STATE.settings.reminderTime || '20:00').split(':');
        if (window.CoursemanNative && typeof window.CoursemanNative.openCalendarReminder === 'function') {
          window.CoursemanNative.openCalendarReminder(
            `קורסמן ${STATE.course.courseId} — זמן למידה יומי`,
            `המשך מסלול הלמידה בקורס ${STATE.course.title}`,
            Number(hhStr) || 20,
            Number(mmStr) || 0,
            Number(STATE.settings.dailyMinutes || 30),
            Number(STATE.settings.examDays || 21)
          );
          return;
        }
        const now = new Date();
        const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
        const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nSUMMARY:קורסמן ${STATE.course.courseId} — זמן למידה יומי\r\nDESCRIPTION:המשך מסלול הלמידה בקורס ${STATE.course.title}\r\nDTSTART:${ymd}T${hhStr}${mmStr}00\r\nDURATION:PT${STATE.settings.dailyMinutes || 30}M\r\nRRULE:FREQ=DAILY;COUNT=${STATE.settings.examDays || 21}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
        const a = document.createElement('a');
        a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
        a.download = `courseman_${STATE.course.courseId}_daily_plan.ics`;
        a.click();
      };
      const stBtn = document.getElementById('startTodayPlanBtn');
      if (stBtn) stBtn.onclick = () => openNodeItem(getNextUncompletedNode());
    } else if (STATE.modal === 'popupQ') {
      const allQs = [];
      for (const ch of STATE.course.chapters) for (const s of ch.subchapters) for (const q of (s.questions || [])) allQs.push({ ...q, nodeId: s.nodeId, subTitle: s.title });
      const q = allQs[STATE.fsrsIdx % allQs.length];
      host.querySelectorAll('.pop-opt-btn').forEach(btn => {
        btn.onclick = () => {
          const oi = Number(btn.dataset.oi);
          host.querySelectorAll('.pop-opt-btn').forEach((b, idx) => { b.disabled = true; if (idx === q.correctIndex) b.classList.add('correct'); else if (idx === oi) b.classList.add('wrong'); });
          recordQuizAttempt(oi === q.correctIndex, q.id || ('pop_' + STATE.fsrsIdx), 15);
          renderTopBar();
          document.getElementById('popQFeedback').innerHTML = (q.optionExplanations || []).map((oe, idx) => `<div class="distractor-card ${idx === q.correctIndex ? 'is-right' : 'is-wrong'}"><strong>${HEB_LETTERS[idx] || (idx+1)}׳:</strong> ${formatRichText(oe, !!q.isHtml)}</div>`).join('') + (q.mentalModel ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(q.mentalModel, !!q.isHtml)}</div>` : '');
        };
      });
      document.getElementById('nextPopQBtn').onclick = () => { STATE.fsrsIdx++; renderModal(); };
    } else if (STATE.modal === 'picker') {
      host.querySelectorAll('[data-pch]').forEach(b => {
        b.onclick = () => {
          const chNum = Number(b.dataset.pch);
          STATE.modal = null; STATE.view = 'map'; STATE.activeChapter = chNum;
          render();
          setTimeout(() => {
            const el = document.getElementById('chapter-band-' + chNum);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'end' });
          }, 80);
        };
      });
    }
  }

  function getOtherInstalledCourses() {
    const curId = String(STATE.course?.courseId || '');
    const DEFAULTS = {
      '20594': { title: 'מערכות הפעלה (20594)', emoji: '🖥️', tot: 71 },
      '20940': { title: 'מבוא לאבטחת המרחב המקוון (20940)', emoji: '🛡️', tot: 57 },
      '20906': { title: 'תכנות מונחה עצמים (20906)', emoji: '🧩', tot: 75 },
      '20551': { title: 'מבוא לבינה מלאכותית (20551)', emoji: '🧠', tot: 58 },
      '20948': { title: 'רשתות תקשורת מחשבים (20948)', emoji: '🌐', tot: 51 },
      '20604': { title: 'מודלים חישוביים (20604)', emoji: '⚙️', tot: 34 },
      '20109': { title: 'אלגברה לינארית 1 (20109)', emoji: '📐', tot: 60 },
      '20905': { title: 'שפות תכנות (20905)', emoji: 'λ', tot: 48 },
      '20229': { title: 'אלגברה לינארית 2 (20229)', emoji: '💎', tot: 55 },
      '20474': { title: 'חשבון אינפיניטסימלי 1 (20474)', emoji: '∑', tot: 47 },
      '20475': { title: 'חשבון אינפיניטסימלי 2 (20475)', emoji: '∫', tot: 35 },
      'gk_git': { title: 'ניהול גרסאות מתקדם ב-Git', emoji: '🌿', tot: 11 },
      'gk_linux': { title: 'שליטה מוחלטת בלינוקס וקרנל', emoji: '🐧', tot: 11 }
    };
    const map = {};
    try {
      const meta = JSON.parse(localStorage.getItem('courseman_installed_courses_meta') || '[]');
      if (Array.isArray(meta)) meta.forEach(m => { if (m && m.courseId) map[String(m.courseId)] = m; });
    } catch (_) {}
    try {
      if (window.CoursemanNative && typeof window.CoursemanNative.listInstalledCourses === 'function') {
        const nativeList = JSON.parse(window.CoursemanNative.listInstalledCourses() || '[]');
        if (Array.isArray(nativeList)) {
          nativeList.forEach(n => {
            const cid = String(n.courseId || '');
            if (!cid) return;
            const d = DEFAULTS[cid] || { title: `קורס ${cid}`, emoji: '📘', tot: 60 };
            if (!map[cid]) {
              map[cid] = { courseId: cid, title: d.title, emoji: d.emoji, totalNodes: d.tot, version: n.version || '' };
            } else if (n.version) {
              map[cid].version = n.version;
            }
          });
        }
      }
    } catch (_) {}
    return Object.values(map)
      .filter(c => c.courseId !== curId)
      .map(c => {
        let pct = 0;
        try {
          const p = JSON.parse(localStorage.getItem(`courseman_${c.courseId}_progress_v3`) || '{}');
          const done = p.completedNodes ? Object.keys(p.completedNodes).filter(k => p.completedNodes[k]).length : 0;
          const tot = Number(c.totalNodes) || (DEFAULTS[c.courseId]?.tot) || 60;
          pct = Math.min(100, Math.round((done / tot) * 100));
        } catch (_) {}
        return { ...c, pct };
      });
  }

  function checkCourseUpdateInBackground() {
    try {
      if (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') return;
      const nowMs = Date.now();
      const lastMs = Number(localStorage.getItem('courseman_last_upd_check_ms') || '0');
      if (nowMs - lastMs < 600000) return; // Max 1 check per 10 minutes (zero free-tier waste)
      localStorage.setItem('courseman_last_upd_check_ms', String(nowMs));
      const apiBase = (localStorage.getItem('courseman_api_base') || 'https://courseman-api.7267134.workers.dev').replace(/\/+$/, '');
      const curId = String(STATE.course?.courseId || '');
      const urlVer = new URLSearchParams(window.location.search).get('v') || '';
      fetch(`${apiBase}/api/catalog`)
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (!data) return;
          let changed = false;
          if (Array.isArray(data.courses)) {
            const match = data.courses.find(c => String(c.course_id) === curId);
            if (match && match.latest_version && urlVer && match.latest_version !== urlVer) {
              STATE.courseUpdateVer = match.latest_version;
              changed = true;
            }
          }
          if (data.appLatest && window.CoursemanNative && typeof window.CoursemanNative.getAppInfo === 'function') {
            const info = JSON.parse(window.CoursemanNative.getAppInfo() || '{}');
            if (Number(data.appLatest.versionCode || 0) > Number(info.versionCode || 0)) {
              STATE.appUpdateVer = data.appLatest.versionName;
              changed = true;
            }
          }
          if (changed) renderQuickDock();
        }).catch(() => {});
    } catch (_) {}
  }

  function render() {
    applySettings();
    renderTopBar();
    renderQuickDock();
    renderElevator();
    renderModal();
    const root = document.getElementById('mainView');
    if (STATE.activeLesson) return renderLessonView(root);
    if (STATE.activeLab) return renderLabView(root);
    if (STATE.view === 'map') return renderMapView(root);
    if (STATE.view === 'podcast') return renderPodcastView(root);
    if (STATE.view === 'exams') return renderExamsView(root);
    if (STATE.view === 'labs') return renderLabsGallery(root);
    if (STATE.view === 'fsrs') return renderFsrsView(root);
  }

  async function boot() {
    document.getElementById('mainView').innerHTML = '<div class="view-pad"><div class="card" style="text-align:center;padding:30px;"><strong>טוען את קורסמן...</strong></div></div>';
    const [course, tsims, msims, labs, vs, assets, exams] = await Promise.all([
      loadGzBundle('courseContent.json.gz'),
      loadGzBundle('topicMicroSims.json.gz'),
      loadGzBundle('microSims.json.gz'),
      loadGzBundle('chapterLabs.json.gz'),
      loadGzBundle('visualSummaries.json.gz'),
      loadGzBundle('visualAssets.json.gz'),
      loadGzBundle('examsHub.json.gz')
    ]);
    STATE.course = course;
    loadStateFromStorage();
    STATE.topicSims = tsims.sims || tsims;
    STATE.microSims = msims.sims || msims;
    STATE.chapterLabs = labs.labs || labs;
    STATE.visualSummaries = vs.summaries || vs;
    STATE.assets = assets;
    STATE.examsData = exams;
    window.__COURSEMAN__ = STATE;
    window.__coursemanHasNativeHubBtn = true;
    window.CoursemanCourseBack = () => {
      if (STATE.fullscreenHtml) { STATE.fullscreenHtml = null; renderModal(); return true; }
      if (STATE.modal) { STATE.modal = null; renderModal(); return true; }
      if (STATE.activeLesson || STATE.activeLab) {
        stopAudio(); STATE.activeLesson = null; STATE.activeLab = null; render(); return true;
      }
      if (STATE.view !== 'map') { stopAudio(); STATE.view = 'map'; render(); return true; }
      return false;
    };
    // Handle deep links from Hub Global Search / Resume (?node=... or ?podcast=1)
    try {
      const sp = new URLSearchParams(window.location.search);
      const targetNode = sp.get('node');
      if (sp.get('podcast') === '1') {
        STATE.view = 'podcast';
      } else if (targetNode) {
        if (targetNode === 'next') {
          openNodeItem(getNextUncompletedNode());
          return;
        }
        for (const ch of (STATE.course.chapters || [])) {
          const foundSub = (ch.subchapters || []).find(s => s.nodeId === targetNode);
          if (foundSub) {
            openNodeItem({ type: 'lesson', chapterNum: ch.chapterNumber, sub: foundSub });
            return;
          }
        }
        if (STATE.chapterLabs[targetNode]) {
          openNodeItem({ type: 'lab', labId: targetNode, lab: STATE.chapterLabs[targetNode] });
          return;
        }
      }
    } catch (_) {}
    render();
    setTimeout(checkCourseUpdateInBackground, 1500);
  }

  window.addEventListener('DOMContentLoaded', () => {
    boot().catch(err => {
      document.getElementById('mainView').innerHTML = `<div class="view-pad"><div class="card" style="color:#B91C1C;">שגיאת טעינה: ${esc(err.message)}</div></div>`;
    });
  });
})();
