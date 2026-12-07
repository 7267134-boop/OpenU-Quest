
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
    examsSubtab: 'bank',
    examsQuery: '',
    bankTypeFilter: 'ALL',
    expandedExamId: null,
    bankIdx: 0,
    bankRevealed: false,
    bankPicked: null,
    fsrsIdx: 0,
    settings: { audioEnabled: true, playbackRate: 1.0, fontScale: 1.0, nightMode: false, examDays: 21, dailyMinutes: 30, pace: 'balanced', reminderEnabled: false, reminderTime: '20:00', popupQuestions: true },
    progress: { xp: 0, streak: 1, completedNodes: {}, answeredQs: {} }
  };

  function storageKey(suffix) { return 'courseman_' + (STATE.course?.courseId || 'app') + '_' + suffix + '_v3'; }
  function loadStateFromStorage() {
    try {
      const s = localStorage.getItem(storageKey('settings'));
      if (s) STATE.settings = Object.assign(STATE.settings, JSON.parse(s));
      const p = localStorage.getItem(storageKey('progress'));
      if (p) STATE.progress = Object.assign(STATE.progress, JSON.parse(p));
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
      if (window.OpenUNative && typeof window.OpenUNative.stopSpeaking === 'function') {
        window.OpenUNative.stopSpeaking();
      }
    } catch (e) {}
    STATE.playingKey = null;
    document.querySelectorAll('.playing').forEach(el => {
      el.classList.remove('playing');
      if (el.classList.contains('play-turn-btn')) el.textContent = '🔊 השמע';
    });
  }

  async function playTurnAudio(chNum, key, btnEl, avatarBtnEl, onEnd) {
    if (STATE.playingKey === key) { stopAudio(); return; }
    stopAudio();
    if (!STATE.settings.audioEnabled) return;
    if (btnEl) btnEl.textContent = '⏳...';
    const clips = await ensureVoiceChapter(chNum);
    const clip = clips[key];
    if (!clip || !clip.dataUrl) {
      const turnEl = btnEl ? btnEl.closest('.dialogue-turn') : null;
      const txt = turnEl && turnEl.querySelector('.bubble-text') ? turnEl.querySelector('.bubble-text').textContent.trim() : '';
      if (txt && window.OpenUNative && typeof window.OpenUNative.isTtsReady === 'function' && window.OpenUNative.isTtsReady()) {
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
        window.OpenUNative.speak(uid, txt, STATE.settings.playbackRate || 1.0, 1.0);
        return;
      }
      if (btnEl) btnEl.textContent = '🔇';
      if (onEnd) onEnd();
      return;
    }
    const audio = new Audio(clip.dataUrl);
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
    let m = esc(expr);
    m = m.replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\mathrm\{([^}]*)\}/g, '$1')
         .replace(/\\mathbf\{([^}]*)\}/g, '<strong>$1</strong>')
         .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
         .replace(/\\bmod|\\pmod/g, ' mod ')
         .replace(/\\oplus/g, '⊕').replace(/\\cdot|\\times/g, '·')
         .replace(/\\le|\\leq/g, '≤').replace(/\\ge|\\geq/g, '≥').replace(/\\neq|\\ne/g, '≠')
         .replace(/\\equiv/g, '≡').replace(/\\approx/g, '≈').replace(/\\in/g, '∈')
         .replace(/\\Rightarrow/g, '⇒').replace(/\\rightarrow|\\to/g, '→')
         .replace(/\\alpha/g, 'α').replace(/\\beta/g, 'β').replace(/\\phi|\\varphi/g, 'φ')
         .replace(/\\lambda/g, 'λ').replace(/\\sigma/g, 'σ').replace(/\\pi/g, 'π')
         .replace(/\\infty/g, '∞').replace(/\\sum/g, '∑').replace(/\\log/g, 'log')
         .replace(/\\gcd/g, 'gcd').replace(/\\([a-zA-Z]+)/g, '$1')
         .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/\^([A-Za-z0-9]+)/g, '<sup>$1</sup>')
         .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>')
         .replace(/[{}]/g, '');
    return `<span class="math-ltr" dir="ltr">${m}</span>`;
  }

  function formatRichText(s, isHtml) {
    const raw = String(s == null ? '' : s);
    if (isHtml) {
      return raw.replace(/\$\$([^$]+)\$\$/g, (_, e) => renderLatexExpr(e.trim()))
                .replace(/\$([^$\n]{1,120})\$/g, (_, e) => renderLatexExpr(e.trim()));
    }
    const parts = raw.split(/(\$\$[^$]+\$\$|\$[^$\n]{1,120}\$)/g);
    return parts.map(part => {
      if (part.startsWith('$$') && part.endsWith('$$')) return renderLatexExpr(part.slice(2, -2).trim());
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) return renderLatexExpr(part.slice(1, -1).trim());
      let h = esc(part);
      h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      h = h.replace(/`([^`]+)`/g, '<code class="ltr" style="background:#F1F5F9;color:#0F172A;padding:1px 5px;border-radius:5px;font-size:12px;">$1</code>');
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

  function openNodeItem(item) {
    stopAudio();
    STATE.modal = null;
    if (item.type === 'lab') {
      STATE.activeLab = { labId: item.labId, lab: item.lab };
      STATE.activeLesson = null;
    } else {
      STATE.activeLesson = { chapterNum: item.chapterNum, sub: item.sub, mode: 'read', revealCount: 3, quizState: {} };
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
    bar.innerHTML = `
      <div class="brand-box">
        <button class="top-picker-btn" id="cmHubHomeBtn" title="חזרה לכל הקורסים" style="padding:5px 8px;">🏠</button>
        <div class="brand-badge">ק</div>
        <div style="min-width:0;">
          <div class="brand-title">קורסמן • ${esc(STATE.course.courseId)}</div>
          <div class="brand-sub">${esc(STATE.course.shortName)} (${pct}%)</div>
        </div>
      </div>
      <div class="stats-pills">
        <span class="stat-pill xp">⚡ ${STATE.progress.xp}</span>
        <span class="stat-pill streak">🔥 ${STATE.progress.streak}</span>
        <button class="top-picker-btn" id="openPickerTopBtn">🗺️ פרקים</button>
      </div>
    `;
    document.getElementById('cmHubHomeBtn').onclick = () => {
      stopAudio();
      if (window.CoursemanNative && window.CoursemanNative.goHome) window.CoursemanNative.goHome();
      else window.location.href = '../../index.html';
    };
    document.getElementById('openPickerTopBtn').onclick = () => { STATE.modal = 'picker'; renderModal(); };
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
        <button class="dock-btn" id="dockMoreBtn">⋯ עוד</button>
      </div>
    `;
    document.getElementById('dockResumeBtn').onclick = () => openNodeItem(getNextUncompletedNode());
    document.getElementById('dockExamsBtn').onclick = () => { stopAudio(); STATE.view = STATE.view === 'exams' ? 'map' : 'exams'; render(); window.scrollTo({ top: 0 }); };
    document.getElementById('dockSettingsBtn').onclick = () => { STATE.modal = 'settings'; renderModal(); };
    document.getElementById('dockMoreBtn').onclick = () => { STATE.modal = 'more'; renderModal(); };
  }

  function renderElevator() {
    const el = document.getElementById('chapterElevator');
    if (STATE.view !== 'map' || STATE.activeLesson || STATE.activeLab) { el.style.display = 'none'; return; }
    el.style.display = 'flex';
    const nums = STATE.course.chapters.map(c => c.chapterNumber).sort((a, b) => b - a);
    el.innerHTML = nums.map(n => `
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
                  return `
                    <div class="path-node-wrap" style="transform:translateX(${dx}px)">
                      <button class="node-btn ${isDone ? 'done' : ''} ${n.isLab ? 'lab-node' : ''}" data-node="${esc(n.id)}" data-ch="${chNum}" data-lab="${n.isLab ? '1' : '0'}">
                        ${bImg ? `<img src="${bImg}" alt="${esc(n.id)}">` : `<span>${esc(n.id)}</span>`}
                        ${isDone ? `<span class="node-check">✓</span>` : ''}
                      </button>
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
      if (!STATE.hasScrolledInitial) {
        STATE.hasScrolledInitial = true;
        const anchor = document.getElementById('mapStartAnchor');
        if (anchor) anchor.scrollIntoView({ behavior: 'instant', block: 'end' });
      }
    });
  }

  function mountInteractiveWidget(container, html, initJs, extraCss) {
    container.innerHTML = (extraCss ? `<style>${extraCss}</style>` : '') + (html || '<div style="padding:12px;color:#64748B;">אין תוכן סימולציה.</div>');
    if (initJs) {
      try {
        const fn = new Function('container', 'rootEl', 'root', initJs);
        fn(container, container, container);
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
      if (vsum) blocks.push({ kind: 'vsum', ti, vsum, fallbackTitle: t.title });
      const tsim = STATE.topicSims[t.topicKey];
      if (tsim) blocks.push({ kind: 'topicSim', ti, topicKey: t.topicKey, sim: tsim });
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
            <button class="btn-3d btn-green" id="completeLessonBtn" style="width:100%;margin-top:12px;">סיום שלב ${esc(sub.nodeId)} וחזרה למפה ✓</button>
          </div>
        </div>
      `;
      document.getElementById('backToLessonBtn').onclick = () => { STATE.activeLesson.mode = 'read'; renderLessonView(root); window.scrollTo({ top: 0 }); };
      root.querySelectorAll('.quiz-opt').forEach(btn => {
        btn.onclick = () => {
          const qi = Number(btn.dataset.qi), oi = Number(btn.dataset.oi);
          STATE.activeLesson.quizState[qi] = oi;
          if (oi === qs[qi].correctIndex) { STATE.progress.xp += 15; STATE.progress.answeredQs[qs[qi].id] = true; }
          saveProgress();
          renderLessonView(root);
        };
      });
      document.getElementById('completeLessonBtn').onclick = () => {
        STATE.progress.completedNodes[sub.nodeId] = true;
        STATE.progress.xp += 50;
        saveProgress();
        STATE.activeLesson = null;
        render();
      };
      return;
    }

    const blocks = buildLessonBlocks(sub);
    const shown = Math.min(blocks.length, Math.max(3, revealCount));
    const visibleBlocks = blocks.slice(0, shown);
    const allShown = shown >= blocks.length;

    root.innerHTML = `
      <div class="stage-header">
        <button class="back-dark-btn" id="backToMapBtn">→ חזרה למפה</button>
        <div class="stage-title">${esc(sub.nodeId)} • ${esc(sub.title)}</div>
        <span class="stat-pill xp">⚡ ${STATE.progress.xp}</span>
      </div>
      <div class="view-pad" id="linearLessonBody">
        ${visibleBlocks.map((b, bi) => {
          if (b.kind === 'topicHead') {
            return `
              <div class="topic-banner">
                <div>
                  <span class="badge-pill">נושא ${b.ti + 1} מתוך ${b.totalTopics}</span>
                  <div style="font-weight:800;font-size:15.5px;margin-top:3px;">${esc(b.title)}</div>
                </div>
                <button class="btn-3d btn-blue play-topic-btn" data-ti="${b.ti}" style="padding:7px 11px;font-size:12px;min-height:38px;">▶ השמע</button>
              </div>
            `;
          }
          if (b.kind === 'turn') {
            const c = cast[b.tr.speaker] || cast.avital || {};
            const side = c.preferredSide === 'left' ? 'side-left' : 'side-right';
            const poseSrc = pickPose(c, b.di, b.tr.text);
            return `
              <div class="dialogue-turn ${side}" data-topic="${b.ti}">
                <button class="avatar-btn" data-akey="${esc(b.aKey)}" title="לחץ להשמעה/עצירה">
                  ${poseSrc ? `<img class="avatar-img" src="${poseSrc}" alt="${esc(c.name || b.tr.speaker)}" style="border-color:${c.accentColor || '#1CB0F6'}">` : ''}
                </button>
                <div class="bubble" style="background:${c.bubbleTint || '#fff'};border-color:${c.accentColor || '#E2E8F0'}55;">
                  <div class="bubble-head">
                    <span class="spk-name" style="color:${c.secondaryColor || '#1E293B'}">${esc(c.name || b.tr.speaker)}</span>
                    <button class="play-turn-btn" data-akey="${esc(b.aKey)}">🔊 השמע</button>
                  </div>
                  <div class="bubble-text">${formatRichText(b.tr.text, !!b.tr.isHtml)}</div>
                </div>
              </div>
            `;
          }
          if (b.kind === 'vsum') {
            return `
              <div class="vsum-box">
                <div style="font-size:12px;font-weight:800;color:#0369A1;margin-bottom:6px;">🎨 סיכום ויזואלי — ${esc(b.vsum.title || b.fallbackTitle)}</div>
                ${b.vsum.html}
              </div>
            `;
          }
          if (b.kind === 'topicSim') {
            return `
              <div class="topic-sim-card">
                <div class="topic-sim-head">⚡ התנסות מהירה — ${esc(b.sim.title || '')}</div>
                <div class="sim-surface topic-sim-mount" data-tkey="${esc(b.topicKey)}"></div>
              </div>
            `;
          }
          if (b.kind === 'sim') {
            return `
              <div class="micro-sim-card">
                <div class="micro-sim-head">🧪 סימולציה מסכמת לתת-פרק ${esc(sub.nodeId)}: ${esc(b.sim.title || b.sim.titleHe || '')}</div>
                <div class="sim-surface" id="microSimMount"></div>
              </div>
            `;
          }
          return '';
        }).join('')}

        ${!allShown ? `
          <div class="reveal-bar">
            <button class="btn-3d btn-blue" id="revealMoreBtn" style="flex:1;">👇 המשך לבועה הבאה (${shown}/${blocks.length})</button>
            <button class="btn-3d btn-ghost" id="revealAllBtn">הצג הכל</button>
          </div>
        ` : `
          <button class="btn-3d btn-green" id="goToQuizBtn" style="width:100%;margin:14px 0 24px;font-size:15px;">עבור לשאלות על הנושא (${qs.length} שאלות) ←</button>
        `}
      </div>
    `;

    document.getElementById('backToMapBtn').onclick = () => { stopAudio(); STATE.activeLesson = null; render(); };

    root.querySelectorAll('.dialogue-turn').forEach(turnEl => {
      const aBtn = turnEl.querySelector('.avatar-btn');
      const pBtn = turnEl.querySelector('.play-turn-btn');
      const key = pBtn?.dataset.akey;
      const handler = () => playTurnAudio(chapterNum, key, pBtn, aBtn);
      if (aBtn) aBtn.onclick = handler;
      if (pBtn) pBtn.onclick = handler;
    });

    root.querySelectorAll('.play-topic-btn').forEach(btn => {
      btn.onclick = () => {
        const ti = btn.dataset.ti;
        const turns = Array.from(root.querySelectorAll(`.dialogue-turn[data-topic="${ti}"]`));
        let idx = 0;
        function nextClip() {
          if (idx >= turns.length) return;
          const tEl = turns[idx++];
          playTurnAudio(chapterNum, tEl.querySelector('.play-turn-btn').dataset.akey, tEl.querySelector('.play-turn-btn'), tEl.querySelector('.avatar-btn'), nextClip);
        }
        nextClip();
      };
    });

    root.querySelectorAll('.topic-sim-mount').forEach(el => {
      const tsim = STATE.topicSims[el.dataset.tkey];
      if (tsim) mountInteractiveWidget(el, tsim.html, tsim.initJs, tsim.css);
    });
    const simMount = document.getElementById('microSimMount');
    if (simMount && STATE.microSims[sub.nodeId]) {
      const ms = STATE.microSims[sub.nodeId];
      mountInteractiveWidget(simMount, ms.html, ms.initJs, ms.css);
    }

    const rMore = document.getElementById('revealMoreBtn');
    if (rMore) rMore.onclick = () => { STATE.activeLesson.revealCount += 3; renderLessonView(root); };
    const rAll = document.getElementById('revealAllBtn');
    if (rAll) rAll.onclick = () => { STATE.activeLesson.revealCount = blocks.length; renderLessonView(root); };
    const qBtn = document.getElementById('goToQuizBtn');
    if (qBtn) qBtn.onclick = () => { stopAudio(); STATE.activeLesson.mode = 'quiz'; renderLessonView(root); window.scrollTo({ top: 0 }); };
  }

  let revealLock = false;
  function checkScrollReveal() {
    if (revealLock || !STATE.activeLesson || STATE.activeLesson.mode !== 'read') return;
    const blocks = buildLessonBlocks(STATE.activeLesson.sub);
    if (STATE.activeLesson.revealCount >= blocks.length) return;
    if (document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) < 300) {
      revealLock = true;
      STATE.activeLesson.revealCount = Math.min(blocks.length, STATE.activeLesson.revealCount + 2);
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
      STATE.progress.completedNodes[labId] = true;
      STATE.progress.xp += 100;
      saveProgress();
      STATE.activeLab = null;
      render();
    };
    if (lab) mountInteractiveWidget(document.getElementById('chapterLabMount'), lab.html, lab.initJs, lab.css);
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
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="badge-pill">שאלה ${(STATE.bankIdx % filtered.length) + 1} מתוך ${filtered.length}</span>
              <span style="font-size:11.5px;color:var(--muted);">${esc(cur.subtitle || cur.topic || '')}</span>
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
                  ${cur.deepSolutionHtml ? `<div class="exp-box"><strong>📖 הסבר מלא:</strong><div class="exam-q-html">${formatRichText(cur.deepSolutionHtml, true)}</div></div>` : ''}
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
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;" data-exid="${esc(ex.id)}" class="exam-toggle">
                <div>
                  <span class="badge-pill">${esc(ex.semester || 'מבחן')}</span>
                  <div style="font-weight:800;font-size:15px;margin-top:4px;">${esc(ex.title)}</div>
                  <div style="font-size:12px;color:var(--muted);">${ex.questionCount || (ex.questions || []).length} שאלות מקוריות 1-לאחד</div>
                </div>
                <span style="font-size:18px;font-weight:800;">${open ? '▲' : '▼'}</span>
              </div>
              ${open ? `
                <div style="margin-top:12px;border-top:1px solid var(--border);padding-top:10px;">
                  ${ex.htmlBody ? `<div class="exam-q-html">${ex.htmlBody}</div>` : (ex.questions || []).map((eq, idx) => {
                    const pts = String(eq.points || '').replace(/נק['׳]/g, '').trim();
                    return `
                      <details style="margin-bottom:10px;border:1px solid var(--border);border-radius:12px;padding:11px;background:var(--surface-2);">
                        <summary style="cursor:pointer;font-weight:800;font-size:13.5px;">
                          שאלה ${esc(eq.num || (idx + 1))}${pts ? ` (${esc(pts)} נק׳)` : ''} — ${esc(eq.title || eq.topic || '')}
                        </summary>
                        <div class="exam-q-html" style="margin-top:9px;background:var(--surface);padding:11px;border-radius:10px;border:1px solid var(--border);">
                          ${formatRichText(eq.questionHtml || '', true)}
                        </div>
                        ${eq.mindsetBefore ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(eq.mindsetBefore, true)}</div>` : ''}
                        ${eq.formalAnswerHtml ? `<div class="exp-box" style="border-right-color:#22C55E;"><strong>✅ תשובה פורמלית:</strong><div class="exam-q-html">${formatRichText(eq.formalAnswerHtml, true)}</div></div>` : ''}
                        ${eq.deepSolutionHtml ? `<div class="exp-box" style="border-right-color:#1CB0F6;"><strong>📖 הרחבה עמוקה:</strong><div class="exam-q-html">${formatRichText(eq.deepSolutionHtml, true)}</div></div>` : ''}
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
    root.querySelectorAll('.bank-opt-btn').forEach(b => { b.onclick = () => { STATE.bankPicked = Number(b.dataset.oi); renderExamsView(root); }; });
    const rb = document.getElementById('revealBankBtn');
    if (rb) rb.onclick = () => { STATE.bankRevealed = true; renderExamsView(root); };
    const pb = document.getElementById('prevBankBtn');
    if (pb) pb.onclick = () => { STATE.bankIdx = Math.max(0, STATE.bankIdx - 1); STATE.bankRevealed = false; STATE.bankPicked = null; renderExamsView(root); };
    const nb = document.getElementById('nextBankBtn');
    if (nb) nb.onclick = () => { STATE.bankIdx++; STATE.bankRevealed = false; STATE.bankPicked = null; renderExamsView(root); };
  }

  function renderLabsGallery(root) {
    const labs = Object.values(STATE.chapterLabs);
    root.innerHTML = `
      <div class="view-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h2 style="margin:0;font-size:18px;">🧪 ${labs.length} מעבדות פרקיות מקיפות</h2>
          <button class="btn-3d btn-ghost" id="backMapFromLabs" style="padding:6px 12px;font-size:12px;min-height:36px;">→ למפה</button>
        </div>
        ${labs.map(lab => `
          <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <span class="badge-pill">מעבדה ${esc(lab.nodeId)}</span>
              <div style="font-weight:800;font-size:15px;margin-top:4px;">${esc(lab.title || lab.titleHe || '')}</div>
              <div style="font-size:12px;color:var(--muted);">${esc(lab.subtitle || lab.subtitleHe || '')}</div>
            </div>
            <button class="btn-3d btn-blue open-lab-btn" data-lid="${esc(lab.nodeId)}" style="flex-shrink:0;">הפעל</button>
          </div>
        `).join('')}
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
        if (oi === q.correctIndex) { STATE.progress.xp += 10; saveProgress(); renderTopBar(); }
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

  function renderModal() {
    const host = document.getElementById('modalHost');
    if (!STATE.modal) { host.innerHTML = ''; return; }
    let inner = '';
    if (STATE.modal === 'settings') {
      const speeds = [0.85, 1.0, 1.15, 1.3, 1.5];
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
        <button class="btn-3d btn-blue" id="closeModalBtn" style="width:100%;">סגור</button>
      `;
    } else if (STATE.modal === 'more') {
      inner = `
        <h3 style="margin:0 0 12px;font-size:17px;">⋯ עוד בקורסמן ${esc(STATE.course.courseId)}</h3>
        <div style="display:grid;gap:8px;">
          <button class="btn-3d btn-blue" id="moreCoachBtn">🤖 מתכנן לימוד חכם AI ותזכורות</button>
          <button class="btn-3d btn-green" id="morePopupQBtn">⚡ הקפץ שאלת בזק עכשיו</button>
          <button class="btn-3d btn-ghost" id="moreLabsBtn">🧪 ${STATE.course.chapterCount} מעבדות פרקיות מקיפות</button>
          <button class="btn-3d btn-ghost" id="moreFsrsBtn">🧠 חזרה מרווחת FSRS</button>
          <button class="btn-3d btn-ghost" id="morePickerBtn">🧭 בחירת פרק מהירה</button>
          <button class="btn-3d btn-ghost" id="moreAllCoursesBtn">📚 חזרה לכל הקורסים</button>
          <button class="btn-3d btn-ghost" id="closeModalBtn">סגור</button>
        </div>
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
    } else if (STATE.modal === 'more') {
      document.getElementById('moreCoachBtn').onclick = () => { STATE.modal = 'coach'; renderModal(); };
      document.getElementById('morePopupQBtn').onclick = () => { STATE.modal = 'popupQ'; renderModal(); };
      document.getElementById('moreLabsBtn').onclick = () => { STATE.modal = null; STATE.view = 'labs'; render(); window.scrollTo({ top: 0 }); };
      document.getElementById('moreFsrsBtn').onclick = () => { STATE.modal = null; STATE.view = 'fsrs'; render(); window.scrollTo({ top: 0 }); };
      document.getElementById('morePickerBtn').onclick = () => { STATE.modal = 'picker'; renderModal(); };
      document.getElementById('moreAllCoursesBtn').onclick = () => {
        if (window.parent && window.parent !== window) { window.parent.postMessage({ type: 'courseman:exitCourse' }, '*'); }
        else if (window.CoursemanNative && window.CoursemanNative.exitCourse) { window.CoursemanNative.exitCourse(); }
        else { STATE.modal = null; STATE.view = 'map'; render(); }
      };
    } else if (STATE.modal === 'coach') {
      host.querySelectorAll('[data-cdays]').forEach(b => { b.onclick = () => { STATE.settings.examDays = Number(b.dataset.cdays); saveSettings(); renderModal(); }; });
      host.querySelectorAll('[data-cmins]').forEach(b => { b.onclick = () => { STATE.settings.dailyMinutes = Number(b.dataset.cmins); saveSettings(); renderModal(); }; });
      host.querySelectorAll('[data-cpace]').forEach(b => { b.onclick = () => { STATE.settings.pace = b.dataset.cpace; saveSettings(); renderModal(); }; });
      const rt = document.getElementById('coachRemTime');
      if (rt) rt.onchange = (e) => { STATE.settings.reminderTime = e.target.value; saveSettings(); };
      document.getElementById('toggleRemBtn').onclick = () => {
        STATE.settings.reminderEnabled = !STATE.settings.reminderEnabled;
        if (STATE.settings.reminderEnabled && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
        saveSettings(); renderModal();
      };
      document.getElementById('togglePopupQBtn').onclick = () => { STATE.settings.popupQuestions = !STATE.settings.popupQuestions; saveSettings(); renderModal(); };
      document.getElementById('exportIcsBtn').onclick = () => {
        const [hh, mm] = (STATE.settings.reminderTime || '20:00').split(':');
        const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nSUMMARY:קורסמן ${STATE.course.courseId} — זמן למידה יומי\r\nDESCRIPTION:המשך מסלול הלמידה בקורס ${STATE.course.title}\r\nDTSTART:20261207T${hh}${mm}00\r\nDURATION:PT${STATE.settings.dailyMinutes || 30}M\r\nRRULE:FREQ=DAILY;COUNT=${STATE.settings.examDays || 21}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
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
          if (oi === q.correctIndex) { STATE.progress.xp += 15; saveProgress(); renderTopBar(); }
          document.getElementById('popQFeedback').innerHTML = (q.optionExplanations || []).map((oe, idx) => `<div class="distractor-card ${idx === q.correctIndex ? 'is-right' : 'is-wrong'}"><strong>${HEB_LETTERS[idx] || (idx+1)}׳:</strong> ${formatRichText(oe, !!q.isHtml)}</div>`).join('') + (q.mentalModel ? `<div class="exp-box" style="border-right-color:#8B5CF6;"><strong>🧠 מודל מנטלי:</strong> ${formatRichText(q.mentalModel, !!q.isHtml)}</div>` : '');
        };
      });
      document.getElementById('nextPopQBtn').onclick = () => { STATE.fsrsIdx++; renderModal(); };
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
    window.CoursemanCourseBack = function () {
      if (STATE.modal) { STATE.modal = null; renderModal(); return true; }
      if (STATE.activeLesson || STATE.activeLab) { stopAudio(); STATE.activeLesson = null; STATE.activeLab = null; render(); return true; }
      if (STATE.view !== 'map') { stopAudio(); STATE.view = 'map'; render(); return true; }
      return false;
    };
    render();
  }

  window.addEventListener('DOMContentLoaded', () => {
    boot().catch(err => {
      document.getElementById('mainView').innerHTML = `<div class="view-pad"><div class="card" style="color:#B91C1C;">שגיאת טעינה: ${esc(err.message)}</div></div>`;
    });
  });
})();
