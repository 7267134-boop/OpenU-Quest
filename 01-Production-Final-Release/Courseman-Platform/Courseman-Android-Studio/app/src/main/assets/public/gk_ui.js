/* Courseman v4.0.0 — Dual-Mode Academic + General Knowledge & Progressive Tracks Engine */
(function () {
  'use strict';

  const MODE_KEY = 'courseman_home_mode_v4';
  const GK_PROGRESS_KEY = 'courseman_gk_progress_v4'; // { courseId: { completed: bool, subchaptersDone: 0..10, updatedAt } }

  const GK = window.COURSEMAN_GK_CATALOG || { tracks: [], courses: [], badges: {}, stats: {} };
  const COURSE_MAP = new Map((GK.courses || []).map((c) => [c.course_id, c]));
  const TRACK_MAP = new Map((GK.tracks || []).map((t) => [t.track_id, t]));

  // Map course_id -> list of tracks containing it (many-to-many)
  const COURSE_TO_TRACKS = new Map();
  (GK.tracks || []).forEach((t) => {
    (t.topic_ids || t.nodes || []).forEach((n) => {
      const cid = typeof n === 'string' ? n : n.course_id;
      if (!COURSE_TO_TRACKS.has(cid)) COURSE_TO_TRACKS.set(cid, []);
      COURSE_TO_TRACKS.get(cid).push(t);
    });
  });

  const TIER_META = {
    1: { label: 'יסודות', color: '#10B981', bg: '#ECFDF5' },
    2: { label: 'ליבה', color: '#2563EB', bg: '#EFF6FF' },
    3: { label: 'מתקדם', color: '#7C3AED', bg: '#F5F3FF' },
    4: { label: 'מומחה', color: '#EA580C', bg: '#FFF7ED' },
  };

  // Flagship local pack paths (work both when served locally for QA and via Cloudflare R2 OTA)
  const FLAGSHIP_LOCAL_URLS = {
    gk_git: './gk_packs/gk_git/index.html',
    gk_linux: './gk_packs/gk_linux/index.html',
  };

  const uiState = {
    mode: localStorage.getItem(MODE_KEY) || 'academic', // 'academic' | 'gk'
    gkView: 'tracks', // 'tracks' | 'squares'
    scopeFilter: 'all', // 'all' | 'mega' | 'sub'
    categoryFilter: 'all',
    searchQuery: '',
    activeTrackId: null,
    activeTopicId: null,
  };

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(GK_PROGRESS_KEY) || '{}') || {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(GK_PROGRESS_KEY, JSON.stringify(prog));
    } catch (_) {}
  }

  function getTopicState(courseId) {
    const prog = getProgress();
    const entry = prog[courseId] || { completed: false, subchaptersDone: 0 };
    let courseNodesDone = 0;
    let capstoneDone = false;
    try {
      const rawCourse = localStorage.getItem(`courseman_${courseId}_progress_v3`);
      if (rawCourse) {
        const cp = JSON.parse(rawCourse);
        const cn = (cp && cp.completedNodes) || {};
        const keys = Object.keys(cn).filter((k) => cn[k]);
        capstoneDone = !!cn['1.F'];
        courseNodesDone = keys.filter((k) => k !== '1.F').length;
      }
    } catch (_) {}
    const subDone = Math.min(10, Math.max(Number(entry.subchaptersDone || 0), courseNodesDone));
    const completed = !!entry.completed || capstoneDone || subDone >= 10;
    return {
      completed,
      subchaptersDone: completed ? 10 : subDone,
    };
  }

  function toggleTopicCompleted(courseId) {
    const prog = getProgress();
    const cur = getTopicState(courseId);
    if (cur.completed) {
      prog[courseId] = { completed: false, subchaptersDone: 0, updatedAt: Date.now() };
    } else {
      prog[courseId] = { completed: true, subchaptersDone: 10, updatedAt: Date.now() };
    }
    saveProgress(prog);
    refreshAllGK();
    if (uiState.activeTrackId) renderTrackPath(uiState.activeTrackId);
    if (uiState.activeTopicId === courseId) openTopicModal(courseId, uiState.activeTrackId);
  }

  const ALL_BADGE_KEYS = Object.keys(GK.badges || {});
  function getBadgeUri(course) {
    if (!course) return '';
    if (course.badge_data_uri) return course.badge_data_uri;
    const key = course.badge_key || `badge_${String((course.badge_idx || 0)).padStart(2, '0')}`;
    if (GK.badges && GK.badges[key]) return GK.badges[key];
    if (ALL_BADGE_KEYS.length) {
      let h = 0;
      const cid = String(course.course_id || '');
      for (let i = 0; i < cid.length; i++) h = (h * 31 + cid.charCodeAt(i)) >>> 0;
      return GK.badges[ALL_BADGE_KEYS[h % ALL_BADGE_KEYS.length]];
    }
    return '';
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTrackNodes(track) {
    return (track.topic_ids || track.nodes || []).map((n, idx) => {
      if (typeof n === 'string') {
        const c = COURSE_MAP.get(n);
        return {
          course_id: n,
          order_index: idx + 1,
          tier: (c && c.level === 'יסודות') ? 1 : (c && c.level === 'ליבה') ? 2 : (c && c.level === 'מתקדם') ? 3 : (c && c.level === 'מומחה') ? 4 : (idx < 3 ? 1 : idx < 7 ? 2 : idx < 11 ? 3 : 4),
          course: c,
        };
      }
      return {
        course_id: n.course_id,
        order_index: n.order_index || idx + 1,
        tier: n.tier || (idx < 3 ? 1 : idx < 7 ? 2 : idx < 11 ? 3 : 4),
        course: COURSE_MAP.get(n.course_id),
      };
    }).filter((x) => !!x.course);
  }

  function getTrackProgress(track) {
    const nodes = getTrackNodes(track);
    let done = 0;
    nodes.forEach((n) => {
      if (getTopicState(n.course_id).completed) done++;
    });
    return { done, total: nodes.length, pct: nodes.length ? Math.round((done / nodes.length) * 100) : 0 };
  }

  function buildRingSvg(doneCount, totalSegs, locked) {
    const size = 96;
    const cx = 48;
    const cy = 48;
    const r = 43;
    const segs = totalSegs || 10;
    const circ = 2 * Math.PI * r;
    const gap = 3.2;
    const segLen = Math.max(2, circ / segs - gap);
    const ratio = doneCount / segs;
    const activeColor = locked
      ? '#CBD5E1'
      : ratio >= 1
      ? '#16A34A'
      : ratio >= 0.6
      ? '#22C55E'
      : ratio >= 0.3
      ? '#F59E0B'
      : '#EF4444';

    let paths = '';
    for (let i = 0; i < segs; i++) {
      const rot = -90 + (360 / segs) * i;
      const stroke = i < doneCount ? activeColor : locked ? '#E2E8F0' : '#E2E8F0';
      paths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${segLen.toFixed(2)} ${(circ - segLen).toFixed(2)}" transform="rotate(${rot.toFixed(2)} ${cx} ${cy})" />`;
    }
    return `<svg class="gk-ring-svg" viewBox="0 0 ${size} ${size}" aria-hidden="true">${paths}</svg>`;
  }

  function switchHomeMode(mode) {
    uiState.mode = mode === 'gk' ? 'gk' : 'academic';
    try { localStorage.setItem(MODE_KEY, uiState.mode); } catch (_) {}

    const acEl = document.getElementById('cm-mode-academic');
    const gkEl = document.getElementById('cm-mode-gk');
    if (acEl) acEl.hidden = uiState.mode !== 'academic';
    if (gkEl) gkEl.hidden = uiState.mode !== 'gk';

    document.querySelectorAll('.cm-mode-btn').forEach((btn) => {
      const isAct = btn.dataset.mode === uiState.mode;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });

    if (uiState.mode === 'gk') {
      refreshAllGK();
    }
  }

  function renderGKStats() {
    const courses = GK.courses || [];
    const tracks = GK.tracks || [];
    let completedTopics = 0;
    courses.forEach((c) => {
      if (getTopicState(c.course_id).completed) completedTopics++;
    });
    const elTopics = document.getElementById('gk-stat-topics');
    const elTracks = document.getElementById('gk-stat-tracks');
    const elDone = document.getElementById('gk-stat-done');
    if (elTopics) elTopics.textContent = String(courses.length);
    if (elTracks) elTracks.textContent = String(tracks.length);
    if (elDone) elDone.textContent = `${completedTopics}/${courses.length}`;
  }

  function renderCategoryChips() {
    const wrap = document.getElementById('gk-cat-chips');
    if (!wrap) return;
    const cats = ['all'];
    const seen = new Set();
    (GK.courses || []).forEach((c) => {
      const cat = c.category_he || 'כללי';
      if (!seen.has(cat)) {
        seen.add(cat);
        cats.push(cat);
      }
    });
    wrap.innerHTML = cats
      .map((cat) => {
        const label = cat === 'all' ? 'הכל' : cat;
        const active = uiState.categoryFilter === cat ? ' active' : '';
        return `<button type="button" class="gk-chip${active}" data-gk-cat="${escHtml(cat)}">${escHtml(label)}</button>`;
      })
      .join('');
    wrap.querySelectorAll('[data-gk-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.categoryFilter = btn.dataset.gkCat || 'all';
        renderCategoryChips();
        renderGKMainView();
      });
    });
  }

  function matchesQuery(text, q) {
    if (!q) return true;
    return String(text || '').toLowerCase().includes(q);
  }

  function renderTracksGrid() {
    const grid = document.getElementById('gk-tracks-grid');
    if (!grid) return;
    const q = uiState.searchQuery.trim().toLowerCase();
    const tracks = (GK.tracks || []).filter((t) => {
      if (uiState.scopeFilter !== 'all' && t.scope !== uiState.scopeFilter) return false;
      const nodes = getTrackNodes(t);
      if (uiState.categoryFilter !== 'all') {
        const hasCat = nodes.some((n) => n.course && n.course.category_he === uiState.categoryFilter);
        if (!hasCat) return false;
      }
      if (q) {
        const hay = [
          t.title_he,
          t.subtitle_he,
          t.category_he,
          ...(t.keywords || []),
          ...nodes.map((n) => `${n.course.title_he} ${n.course.subtitle_he} ${(n.course.tags || []).join(' ')}`),
        ].join(' ');
        if (!matchesQuery(hay, q)) return false;
      }
      return true;
    });

    const countEl = document.getElementById('gk-result-count');
    if (countEl) countEl.textContent = `${tracks.length} מסלולי התמחות`;

    if (!tracks.length) {
      grid.innerHTML = `<div class="gk-empty">לא נמצאו מסלולים התואמים לסינון. נסו לנקות את החיפוש או לבחור קטגוריה אחרת.</div>`;
      return;
    }

    grid.innerHTML = tracks
      .map((t) => {
        const nodes = getTrackNodes(t);
        const prog = getTrackProgress(t);
        const isMega = t.scope === 'mega';
        const scopeLabel = isMega ? '🏛️ מסלול-על' : '🎯 תת-מסלול ממוקד';
        const previewBadges = nodes
          .slice(0, 5)
          .map((n) => {
            const uri = getBadgeUri(n.course);
            return uri
              ? `<img src="${uri}" alt="" class="gk-mini-badge" loading="lazy" />`
              : `<span class="gk-mini-emoji">${escHtml(n.course.icon_emoji || '📘')}</span>`;
          })
          .join('');
        const extraCount = Math.max(0, nodes.length - 5);
        return `
          <article class="gk-track-card" data-track-id="${escHtml(t.track_id)}" style="--track-accent:${escHtml(t.accent_color || '#2563EB')};" tabindex="0" role="button">
            <div class="gk-track-top">
              ${(GK.badges && t.badge_key && GK.badges[t.badge_key]) ? `<img src="${GK.badges[t.badge_key]}" alt="" class="gk-track-badge-img" />` : `<span class="gk-track-icon">${escHtml(t.icon_emoji || '🧭')}</span>`}
              <span class="gk-scope-pill ${isMega ? 'mega' : 'sub'}">${scopeLabel}</span>
            </div>
            <h3 class="gk-track-title">${escHtml(t.title_he)}</h3>
            <p class="gk-track-sub">${escHtml(t.subtitle_he)}</p>
            <div class="gk-track-meta">
              <span>⭕ ${nodes.length} נושאים מדורגים</span>
              <span>📖 ${nodes.length * 10} תתי-פרקים</span>
            </div>
            <div class="gk-track-badges-row">
              ${previewBadges}
              ${extraCount > 0 ? `<span class="gk-mini-more">+${extraCount}</span>` : ''}
            </div>
            <div class="gk-track-prog-wrap">
              <div class="gk-track-prog-bar"><div class="gk-track-prog-fill" style="width:${prog.pct}%"></div></div>
              <span class="gk-track-prog-txt">${prog.done}/${prog.total} הושלמו</span>
            </div>
            <div class="gk-track-cta">פתח מסלול עיגולים מדורג ←</div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.gk-track-card').forEach((card) => {
      const open = () => openTrackPath(card.dataset.trackId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderSquaresGrid() {
    const grid = document.getElementById('gk-squares-grid');
    if (!grid) return;
    const q = uiState.searchQuery.trim().toLowerCase();
    const courses = (GK.courses || []).filter((c) => {
      if (uiState.categoryFilter !== 'all' && c.category_he !== uiState.categoryFilter) return false;
      if (q) {
        const tracksFor = (COURSE_TO_TRACKS.get(c.course_id) || []).map((t) => t.title_he).join(' ');
        const hay = `${c.title_he} ${(c.subtitle_he || (c.category_he + ' • רמה: ' + (c.level || 'ליבה')))} ${c.category_he} ${(c.keywords || []).join(' ')} ${tracksFor}`;
        if (!matchesQuery(hay, q)) return false;
      }
      return true;
    });

    const countEl = document.getElementById('gk-result-count');
    if (countEl) countEl.textContent = `${courses.length} נושאי ידע כללי`;

    if (!courses.length) {
      grid.innerHTML = `<div class="gk-empty">לא נמצאו נושאים התואמים לחיפוש.</div>`;
      return;
    }

    grid.innerHTML = courses
      .map((c) => {
        const st = getTopicState(c.course_id);
        const badgeUri = getBadgeUri(c);
        const trCount = (COURSE_TO_TRACKS.get(c.course_id) || []).length;
        const isLive = c.status === 'available';
        return `
          <button type="button" class="gk-square-tile${st.completed ? ' is-done' : ''}${isLive ? ' is-live' : ''}" data-topic-id="${escHtml(c.course_id)}" style="--tile-accent:${escHtml(c.accent_color || '#2563EB')};">
            ${isLive ? '<span class="gk-live-dot" title="חבילה מלאה זמינה עכשיו">★ מלא</span>' : ''}
            ${st.completed ? '<span class="gk-done-check" title="הושלם">✓</span>' : ''}
            <div class="gk-square-badge-wrap">
              ${badgeUri ? `<img src="${badgeUri}" alt="${escHtml(c.title_he)}" class="gk-square-badge" loading="lazy" />` : `<span class="gk-square-emoji">${escHtml(c.icon_emoji || '📘')}</span>`}
            </div>
            <div class="gk-square-title">${escHtml(c.title_he)}</div>
            <div class="gk-square-pills">
              <span class="gk-sq-pill">10 פרקים</span>
              ${trCount > 0 ? `<span class="gk-sq-pill tracks">ב-${trCount} מסלולים</span>` : ''}
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.gk-square-tile').forEach((tile) => {
      tile.addEventListener('click', () => openTopicModal(tile.dataset.topicId, null));
    });
  }

  function renderGKMainView() {
    const tracksGrid = document.getElementById('gk-tracks-grid');
    const squaresGrid = document.getElementById('gk-squares-grid');
    const scopeRow = document.getElementById('gk-scope-row');

    document.querySelectorAll('[data-gk-view]').forEach((btn) => {
      const act = btn.dataset.gkView === uiState.gkView;
      btn.classList.toggle('active', act);
    });

    if (uiState.gkView === 'tracks') {
      if (tracksGrid) tracksGrid.hidden = false;
      if (squaresGrid) squaresGrid.hidden = true;
      if (scopeRow) scopeRow.hidden = false;
      renderTracksGrid();
    } else {
      if (tracksGrid) tracksGrid.hidden = true;
      if (squaresGrid) squaresGrid.hidden = false;
      if (scopeRow) scopeRow.hidden = true;
      renderSquaresGrid();
    }
  }

  function openTrackPath(trackId) {
    const track = TRACK_MAP.get(trackId);
    if (!track) return;
    uiState.activeTrackId = trackId;
    const panel = document.getElementById('gk-track-path-view');
    if (panel) {
      panel.hidden = false;
      document.body.classList.add('gk-overlay-open');
    }
    renderTrackPath(trackId);
  }

  function closeTrackPath() {
    uiState.activeTrackId = null;
    const panel = document.getElementById('gk-track-path-view');
    if (panel) panel.hidden = true;
    document.body.classList.remove('gk-overlay-open');
    refreshAllGK();
  }

  function renderTrackPath(trackId) {
    const track = TRACK_MAP.get(trackId);
    if (!track) return;
    const nodes = getTrackNodes(track);
    const prog = getTrackProgress(track);

    const titleEl = document.getElementById('gk-path-title');
    const subEl = document.getElementById('gk-path-sub');
    const progTxt = document.getElementById('gk-path-prog-txt');
    const progFill = document.getElementById('gk-path-prog-fill');
    const container = document.getElementById('gk-winding-path');

    if (titleEl) titleEl.textContent = `${track.icon_emoji || '🧭'} ${track.title_he}`;
    if (subEl) subEl.textContent = `${track.subtitle_he} • התקדמות מדורגת (כל עיגול פותח את הבא בתור)`;
    if (progTxt) progTxt.textContent = `${prog.done} מתוך ${prog.total} נושאים הושלמו (${prog.pct}%)`;
    if (progFill) progFill.style.width = `${prog.pct}%`;
    if (!container) return;

    // Winding horizontal offsets (Duolingo S-curve)
    const offsets = [0, 44, 62, 34, -18, -56, -42, 0];
    let lastTier = 0;
    let html = '';

    nodes.forEach((node, idx) => {
      const c = node.course;
      const st = getTopicState(c.course_id);
      const prevCompleted = idx === 0 ? true : getTopicState(nodes[idx - 1].course_id).completed;
      const unlocked = idx === 0 || prevCompleted || st.completed;
      const isCurrent = unlocked && !st.completed;
      const tier = TIER_META[node.tier] || TIER_META[1];
      const offsetX = offsets[idx % offsets.length];
      const badgeUri = getBadgeUri(c);
      const sharedCount = (COURSE_TO_TRACKS.get(c.course_id) || []).length;
      const isLive = c.status === 'available';

      if (node.tier !== lastTier) {
        lastTier = node.tier;
        html += `
          <div class="gk-tier-divider" style="--tier-col:${tier.color};--tier-bg:${tier.bg};">
            <span class="gk-tier-pill">שלב ${node.tier}: ${tier.label}</span>
          </div>
        `;
      }

      html += `
        <div class="gk-path-row" style="--node-x:${offsetX}px;">
          <button type="button"
            class="gk-circle-node ${unlocked ? 'is-unlocked' : 'is-locked'}${isCurrent ? ' is-current' : ''}${st.completed ? ' is-done' : ''}"
            data-node-course="${escHtml(c.course_id)}"
            data-node-unlocked="${unlocked ? '1' : '0'}"
            aria-label="${escHtml(c.title_he)}">
            ${buildRingSvg(st.subchaptersDone, 10, !unlocked)}
            <div class="gk-circle-core">
              ${badgeUri ? `<img src="${badgeUri}" alt="" class="gk-circle-img" />` : `<span class="gk-circle-emoji">${escHtml(c.icon_emoji || '📘')}</span>`}
              ${!unlocked ? '<div class="gk-lock-veil">🔒</div>' : ''}
              ${st.completed ? '<div class="gk-node-check">✓</div>' : ''}
            </div>
            ${isCurrent ? '<span class="gk-start-callout">התחל!</span>' : ''}
            ${isLive && unlocked ? '<span class="gk-node-live-tag">★ אולפן מלא</span>' : ''}
          </button>
          <div class="gk-node-caption">
            <div class="gk-node-num">${idx + 1}. ${escHtml(c.title_he)}</div>
            <div class="gk-node-meta">
              <span>${st.subchaptersDone}/10 תתי-פרקים</span>
              ${sharedCount > 1 ? `<span>• משותף ל-${sharedCount} מסלולים</span>` : ''}
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('.gk-circle-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.nodeCourse;
        const unlocked = btn.dataset.nodeUnlocked === '1';
        if (!unlocked) {
          btn.classList.remove('gk-shake');
          void btn.offsetWidth;
          btn.classList.add('gk-shake');
          showGKToast('🔒 השלימו את העיגול הקודם במסלול כדי לפתוח את השלב הזה!');
          return;
        }
        openTopicModal(cid, trackId);
      });
    });
  }

  function showGKToast(msg) {
    let el = document.getElementById('gk-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'gk-toast';
      el.className = 'gk-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function openTopicModal(courseId, fromTrackId) {
    const c = COURSE_MAP.get(courseId);
    if (!c) return;
    uiState.activeTopicId = courseId;
    const st = getTopicState(courseId);
    const modal = document.getElementById('gk-topic-modal');
    const body = document.getElementById('gk-topic-modal-body');
    if (!modal || !body) return;

    const badgeUri = getBadgeUri(c);
    const tracksFor = COURSE_TO_TRACKS.get(courseId) || [];
    const hub = window.CoursemanHub;
    const isInstalled = !!(hub && hub.isInstalled && hub.isInstalled(courseId));
    const catEntry = hub && hub.getCatalogEntry ? hub.getCatalogEntry(courseId) : null;
    const isLive = c.status === 'available' || (catEntry && catEntry.status === 'available');

    const tracksHtml = tracksFor
      .map(
        (t) =>
          `<button type="button" class="gk-modal-track-chip" data-jump-track="${escHtml(t.track_id)}">${escHtml(t.icon_emoji || '🧭')} ${escHtml(t.title_he)}</button>`
      )
      .join('');

    body.innerHTML = `
      <div class="gk-modal-hero">
        <div class="gk-modal-badge-box">
          ${badgeUri ? `<img src="${badgeUri}" alt="" class="gk-modal-badge" />` : `<span style="font-size:44px;">${escHtml(c.icon_emoji || '📘')}</span>`}
        </div>
        <div>
          <div class="gk-modal-cat">${escHtml(c.category_he || 'ידע כללי')} • 10 תתי-פרקים + מעבדת סיכום</div>
          <h3 class="gk-modal-title">${escHtml(c.title_he)}</h3>
          <p class="gk-modal-sub">${escHtml((c.subtitle_he || (c.category_he + ' • רמה: ' + (c.level || 'ליבה'))))}</p>
        </div>
      </div>

      <div class="gk-modal-status-box ${isLive ? 'live' : 'queued'}">
        ${
          isLive
            ? '🎙️ <strong>חבילת אולפן מלאה זמינה להרצה מיידית!</strong> כוללת 10 תתי-פרקים מעמיקים, 50 קולות אולפן בעברית (5 דמויות), סימולציות אינטראקטיביות על רקע לבן ומעבדת סיכום.'
            : '📦 <strong>נושא ממופה ומאומת בקטלוג ידע כללי</strong> (10 תתי-פרקים, מחובר למסלולי ההתמחות ומסונכרן חוצה-מסלולים). מוכן להורדה עם פרסום אצוות התוכן הבאה.'
        }
      </div>

      ${
        tracksFor.length
          ? `<div class="gk-modal-tracks-sec">
               <div class="gk-modal-sec-lbl">🔗 מופיע ב-${tracksFor.length} מסלולי התמחות (התקדמות משותפת):</div>
               <div class="gk-modal-tracks-list">${tracksHtml}</div>
             </div>`
          : ''
      }

      <div class="gk-modal-actions">
        ${
          isLive
            ? `<button type="button" id="gk-launch-course-btn" class="cm-btn primary">${isInstalled ? '🚀 פתח קורס מלא עכשיו' : '⬇️ הורד ופתח קורס מלא'}</button>`
            : ''
        }
        <button type="button" id="gk-toggle-done-btn" class="cm-btn ${st.completed ? '' : 'success'}">
          ${st.completed ? '↩️ בטל סימון השלמה' : '✅ סמן נושא כהושלם (פתח את השלב הבא)'}
        </button>
        <button type="button" id="gk-topic-close-btn" class="cm-btn">סגור</button>
      </div>
    `;

    modal.hidden = false;

    const launchBtn = document.getElementById('gk-launch-course-btn');
    if (launchBtn) {
      launchBtn.addEventListener('click', () => {
        if (hub && typeof hub.openOrDownloadCourse === 'function') {
          modal.hidden = true;
          uiState.activeTopicId = null;
          hub.openOrDownloadCourse(courseId, {
            course_id: courseId,
            title_he: c.title_he || courseId,
            status: 'available',
          });
        }
      });
    }

    const toggleBtn = document.getElementById('gk-toggle-done-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        toggleTopicCompleted(courseId);
        showGKToast(getTopicState(courseId).completed ? '🎉 הנושא הושלם! השלב הבא נפתח בכל המסלולים המשותפים.' : 'הסימון בוטל.');
      });
    }

    const closeBtn = document.getElementById('gk-topic-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => { modal.hidden = true; uiState.activeTopicId = null; });

    body.querySelectorAll('[data-jump-track]').forEach((b) => {
      b.addEventListener('click', () => {
        modal.hidden = true;
        openTrackPath(b.dataset.jumpTrack);
      });
    });
  }

  function refreshAllGK() {
    renderGKStats();
    renderCategoryChips();
    renderGKMainView();
  }

  function initGKUI() {
    // Mode switcher buttons
    document.querySelectorAll('.cm-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchHomeMode(btn.dataset.mode));
    });

    // View toggle (Tracks vs Squares)
    document.querySelectorAll('[data-gk-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.gkView = btn.dataset.gkView || 'tracks';
        renderGKMainView();
      });
    });

    // Scope filter chips
    document.querySelectorAll('[data-gk-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.scopeFilter = btn.dataset.gkScope || 'all';
        document.querySelectorAll('[data-gk-scope]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTracksGrid();
      });
    });

    // Search input
    const searchInput = document.getElementById('gk-search-input');
    const searchClear = document.getElementById('gk-search-clear');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        uiState.searchQuery = searchInput.value || '';
        if (searchClear) searchClear.hidden = !uiState.searchQuery;
        renderGKMainView();
      });
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        uiState.searchQuery = '';
        searchClear.hidden = true;
        renderGKMainView();
      });
    }

    // Track path back button
    const backBtn = document.getElementById('gk-path-back-btn');
    if (backBtn) backBtn.addEventListener('click', closeTrackPath);

    // Close topic modal on backdrop click
    const topicModal = document.getElementById('gk-topic-modal');
    if (topicModal) {
      topicModal.addEventListener('click', (e) => {
        if (e.target === topicModal) {
          topicModal.hidden = true;
          uiState.activeTopicId = null;
        }
      });
    }

    // Apply initial mode
    switchHomeMode(uiState.mode);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGKUI);
  } else {
    initGKUI();
  }

  function handleBack() {
    const modal = document.getElementById('gk-topic-modal');
    if (modal && !modal.hidden) {
      modal.hidden = true;
      uiState.activeTopicId = null;
      return true;
    }
    const pathView = document.getElementById('gk-track-path-view');
    if (pathView && !pathView.hidden) {
      closeTrackPath();
      return true;
    }
    return false;
  }

  // Expose helper for QA / debugging
  window.CoursemanGKUI = {
    switchHomeMode,
    openTrackPath,
    closeTrackPath,
    openTopicModal,
    toggleTopicCompleted,
    getTrackProgress,
    refresh: refreshAllGK,
    handleBack,
  };
})();
