(function () {
  'use strict';

  const API_STORAGE_KEY = 'courseman_api_base';
  const TOKEN_STORAGE_KEY = 'courseman_jwt_token';
  const USER_STORAGE_KEY = 'courseman_user_json';
  const DEFAULT_API_BASE = 'https://courseman-api.7267134.workers.dev';

  const FALLBACK_CATALOG = [
    {
      course_id: '20594',
      title_he: 'מערכות הפעלה (20594)',
      subtitle_he: '10 פרקים • 71 יחידות • 961 קולות סטודיו (5.4 שעות) • 10 מעבדות • מתכנן לימוד חכם • 36 מבחנים',
      icon_emoji: '🖥️',
      accent_color: '#2563EB',
      latest_version: '19.2.0',
      core_size_bytes: 2368431,
      audio_size_bytes: 36599325,
      status: 'available',
    },
    {
      course_id: '20940',
      title_he: 'מבוא לאבטחת המרחב המקוון (20940)',
      subtitle_he: '8 פרקים • 57 יחידות • 799 קולות סטודיו (4.6 שעות, 5 דמויות) • 8 מעבדות • 49 סימולציות • 30 מבחנים',
      icon_emoji: '🛡️',
      accent_color: '#0D9488',
      latest_version: '3.2.0',
      core_size_bytes: 2097539,
      audio_size_bytes: 31253711,
      status: 'available',
    },
    {
      course_id: '20109',
      title_he: 'אלגברה לינארית 1 (20109)',
      subtitle_he: 'מרחבים וקטוריים, מטריצות, דטרמיננטות וערכים עצמיים',
      icon_emoji: '📐',
      accent_color: '#7C3AED',
      latest_version: '0.0.0',
      core_size_bytes: 0,
      audio_size_bytes: 0,
      status: 'coming_soon',
    },
    {
      course_id: '20407',
      title_he: 'מבני נתונים ומבוא לאלגוריתמים (20407)',
      subtitle_he: 'עצים, גרפים, תכנות דינמי וניתוח סיבוכיות',
      icon_emoji: '🌳',
      accent_color: '#059669',
      latest_version: '0.0.0',
      core_size_bytes: 0,
      audio_size_bytes: 0,
      status: 'coming_soon',
    },
    {
      course_id: '20471',
      title_he: 'ארגון המחשב (20471)',
      subtitle_he: 'שפת סף, ארכיטקטורת מעבד, צנרת וזיכרון מטמון',
      icon_emoji: '⚡',
      accent_color: '#D97706',
      latest_version: '0.0.0',
      core_size_bytes: 0,
      audio_size_bytes: 0,
      status: 'coming_soon',
    },
  ];

  const DEMO_LEADERBOARD = [
    { rank: 1, display_name: 'יאיר ק.', score: 4820, streak_days: 19, accuracy_pct: 94.5 },
    { rank: 2, display_name: 'נועה מ.', score: 4310, streak_days: 14, accuracy_pct: 91.2 },
    { rank: 3, display_name: 'איתי ר.', score: 3890, streak_days: 11, accuracy_pct: 88.7 },
    { rank: 4, display_name: 'דניאל ש.', score: 3420, streak_days: 8, accuracy_pct: 86.0 },
    { rank: 5, display_name: 'מיכל ל.', score: 2950, streak_days: 7, accuracy_pct: 89.4 },
  ];

  const state = {
    apiBase: (localStorage.getItem(API_STORAGE_KEY) || DEFAULT_API_BASE).replace(/\/+$/, ''),
    catalog: FALLBACK_CATALOG,
    installedMap: Object.create(null),
    courseContentIndex: Object.create(null),
    lbCourse: '20594',
    lbPeriod: 'weekly',
    lbMetric: 'xp',
    isDownloading: false,
  };

  function readLocalCourseProgress(courseId) {
    try {
      const raw = localStorage.getItem(`courseman_${courseId}_progress_v3`);
      if (!raw) return null;
      const p = JSON.parse(raw);
      const doneCount = p && p.completedNodes ? Object.keys(p.completedNodes).filter((k) => p.completedNodes[k]).length : 0;
      const totalApprox = courseId === '20940' ? 57 : (courseId === '20594' ? 71 : 50);
      const pct = Math.min(100, Math.round((doneCount / Math.max(1, totalApprox)) * 100));
      return {
        xp: Number(p.xp || 0),
        streak: Number(p.streak || 1),
        doneCount,
        totalApprox,
        pct,
        lastStudyDate: p.lastStudyDate || '',
      };
    } catch (_) {
      return null;
    }
  }

  function syncNativeApiBase() {
    if (window.CoursemanNative && typeof window.CoursemanNative.setApiBase === 'function') {
      try { window.CoursemanNative.setApiBase(state.apiBase); } catch (_) {}
    }
  }

  function haptic(style) {
    if (window.CoursemanNative && typeof window.CoursemanNative.haptic === 'function') {
      try { window.CoursemanNative.haptic(style || 'light'); } catch (_) {}
    }
  }

  function fmtMb(bytes) {
    if (!bytes) return '0 MB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  function getUser() {
    try { return JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || 'null'); } catch (_) { return null; }
  }

  function renderUserPill() {
    const u = getUser();
    const el = document.getElementById('cm-user-name');
    if (el) el.textContent = u ? u.displayName : 'התחבר / אורח';
    const logoutBtn = document.getElementById('cm-auth-logout-btn');
    if (logoutBtn) logoutBtn.hidden = !u;
    const delBtn = document.getElementById('cm-auth-delete-btn');
    if (delBtn) delBtn.hidden = !u;
  }

  async function refreshInstalled() {
    const list = await window.CoursePackManager.listInstalledCourses();
    state.installedMap = Object.create(null);
    list.forEach((m) => { state.installedMap[m.courseId] = m; });
    renderResumeBanner();
    renderCourses();
    renderInstalledTab(list);
  }

  function renderResumeBanner() {
    const box = document.getElementById('cm-resume-banner');
    if (!box) return;
    const installedCourses = state.catalog.filter((c) => state.installedMap[c.course_id]);
    if (!installedCourses.length) {
      box.hidden = true;
      return;
    }
    // Pick the course with highest recent activity / XP
    let best = installedCourses[0];
    const defaultTotal = best.course_id === '20940' ? 57 : 71;
    let bestProg = readLocalCourseProgress(best.course_id) || { xp: 0, streak: 1, doneCount: 0, totalApprox: defaultTotal, pct: 0, lastStudyDate: '' };
    installedCourses.forEach((c) => {
      const p = readLocalCourseProgress(c.course_id);
      if (p && (p.lastStudyDate > bestProg.lastStudyDate || (p.lastStudyDate === bestProg.lastStudyDate && p.xp > bestProg.xp))) {
        best = c;
        bestProg = p;
      }
    });
    box.hidden = false;
    box.innerHTML = `
      <div class="cm-resume-info">
        <div class="cm-resume-kicker">▶ המשך מאיפה שעצרת</div>
        <div class="cm-resume-title">${best.icon_emoji || '📘'} ${best.title_he}</div>
        <div class="cm-resume-stats">
          <span class="cm-stat-chip">📈 ${bestProg.pct}% (${bestProg.doneCount}/${bestProg.totalApprox})</span>
          <span class="cm-stat-chip">⚡ ${bestProg.xp} XP</span>
          <span class="cm-stat-chip">🔥 רצף ${bestProg.streak} ימים</span>
        </div>
      </div>
      <div class="cm-btn-row" style="margin-top:0;">
        <button type="button" class="cm-btn success" id="cm-resume-next-btn">▶ המשך לשיעור הבא</button>
        <button type="button" class="cm-btn primary" id="cm-resume-pod-btn">🎧 פודקאסט</button>
      </div>
    `;
    document.getElementById('cm-resume-next-btn').onclick = () => openInstalledCourse(best.course_id, { node: 'next' });
    document.getElementById('cm-resume-pod-btn').onclick = () => openInstalledCourse(best.course_id, { podcast: true });
  }

  async function checkCloudHealth() {
    const hEl = document.getElementById('cm-api-health');
    if (!state.apiBase) {
      if (hEl) hEl.textContent = 'מצב לא מקוון (לא הוגדרה כתובת שרת).';
      return false;
    }
    try {
      const r = await fetch(`${state.apiBase}/api/health`);
      if (r.ok) {
        if (hEl) hEl.textContent = '✅ מחובר לענן קורסמן — עדכוני קורסים וסנכרון פעילים';
        return true;
      }
      if (hEl) hEl.textContent = '⚠️ השרת החזיר שגיאה: ' + r.status;
    } catch (_) {
      if (hEl) hEl.textContent = '📡 אין חיבור אינטרנט כרגע (קורסים שהורדת ממשיכים לעבוד באופליין)';
    }
    return false;
  }

  async function fetchCatalog() {
    if (!state.apiBase) { renderResumeBanner(); renderCourses(); return; }
    try {
      const r = await fetch(`${state.apiBase}/api/catalog`);
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data.courses) && data.courses.length) state.catalog = data.courses;
      }
    } catch (_) {}
    renderResumeBanner();
    renderCourses();
  }

  function renderCourses() {
    const grid = document.getElementById('cm-course-grid');
    if (!grid) return;
    grid.innerHTML = '';

    state.catalog.forEach((c) => {
      const inst = state.installedMap[c.course_id];
      const isAvail = c.status === 'available';
      const hasUpdate = inst && c.latest_version && inst.version !== c.latest_version;
      const totalBytes = (c.core_size_bytes || 0) + (c.audio_size_bytes || 0);
      const prog = inst ? readLocalCourseProgress(c.course_id) : null;

      const card = document.createElement('article');
      card.className = 'cm-course-card';
      card.innerHTML = `
        <div class="cm-course-top">
          <div class="cm-course-icon" style="background:${c.accent_color}18;">${c.icon_emoji || '📘'}</div>
          <span class="cm-badge ${inst ? 'installed' : (isAvail ? 'ready' : 'soon')}">
            ${inst ? (hasUpdate ? `עדכון זמין (${c.latest_version})` : `מותקן • v${inst.version}`) : (isAvail ? 'זמין להורדה' : 'בקרוב')}
          </span>
        </div>
        <h3 class="cm-course-title">${c.title_he}</h3>
        <p class="cm-course-sub">${c.subtitle_he}</p>
        ${prog ? `
          <div class="cm-course-prog">
            <div class="cm-course-prog-row">
              <span>📈 ${prog.pct}% (${prog.doneCount}/${prog.totalApprox})</span>
              <span>⚡ ${prog.xp} XP • 🔥 ${prog.streak}</span>
            </div>
            <div class="cm-course-prog-bar"><div class="cm-course-prog-fill" style="width:${prog.pct}%;"></div></div>
          </div>
        ` : ''}
        ${isAvail ? `<div class="cm-course-meta">חבילת קורס מלאה (תוכן + קולות אולפן באופליין): ${fmtMb(totalBytes)}</div>` : ''}
        <div class="cm-btn-row"></div>
      `;

      const row = card.querySelector('.cm-btn-row');
      if (!isAvail) {
        const b = document.createElement('button');
        b.className = 'cm-btn';
        b.disabled = true;
        b.textContent = 'יתווסף בקרוב';
        row.appendChild(b);
      } else if (!inst) {
        const dlFull = document.createElement('button');
        dlFull.className = 'cm-btn primary';
        dlFull.textContent = `⬇️ הורד קורס מלא (${fmtMb(totalBytes)})`;
        dlFull.onclick = () => triggerDownload(c, true, false);
        row.appendChild(dlFull);
      } else {
        const openBtn = document.createElement('button');
        openBtn.className = 'cm-btn success';
        openBtn.textContent = prog && prog.doneCount > 0 ? '▶ המשך קורס' : '▶ פתח קורס';
        openBtn.onclick = () => openInstalledCourse(c.course_id);
        row.appendChild(openBtn);

        const podBtn = document.createElement('button');
        podBtn.className = 'cm-btn';
        podBtn.textContent = '🎧 פודקאסט';
        podBtn.onclick = () => openInstalledCourse(c.course_id, { podcast: true });
        row.appendChild(podBtn);

        if (hasUpdate || !inst.includeAudio) {
          const upBtn = document.createElement('button');
          upBtn.className = 'cm-btn primary';
          upBtn.textContent = hasUpdate ? '🔄 עדכן גרסה' : '🔄 השלם קבצי קורס';
          upBtn.onclick = () => triggerDownload(c, true, false);
          row.appendChild(upBtn);
        }
      }
      grid.appendChild(card);
    });
  }

  async function openInstalledCourse(courseId, opts) {
    haptic('light');
    if (window.CoursePackManager && typeof window.CoursePackManager.clearCaches === 'function') {
      await window.CoursePackManager.clearCaches();
    }
    const inst = state.installedMap[courseId];
    const ver = encodeURIComponent((inst && inst.version) || Date.now());
    let qs = `?v=${ver}`;
    if (opts && opts.podcast) qs += '&podcast=1';
    if (opts && opts.node) qs += `&node=${encodeURIComponent(opts.node)}`;
    window.location.href = `./courses/${encodeURIComponent(courseId)}/index.html${qs}`;
  }

  async function loadInstalledCourseIndex(courseId) {
    if (state.courseContentIndex[courseId]) return state.courseContentIndex[courseId];
    try {
      const resp = await fetch(`./courses/${encodeURIComponent(courseId)}/bundles/courseContent.json.gz`);
      if (!resp.ok) return null;
      const ds = new DecompressionStream('gzip');
      const txt = await new Response(resp.body.pipeThrough(ds)).text();
      const parsed = JSON.parse(txt);
      state.courseContentIndex[courseId] = parsed;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  async function runGlobalSearch(rawQuery) {
    const box = document.getElementById('cm-global-search-results');
    const clearBtn = document.getElementById('cm-global-search-clear');
    if (!box) return;
    const q = String(rawQuery || '').trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = !q;
    if (q.length < 2) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }

    const hits = [];
    // 1. Catalog matches
    state.catalog.forEach((c) => {
      if ((c.title_he + ' ' + c.subtitle_he + ' ' + c.course_id).toLowerCase().includes(q)) {
        hits.push({
          kind: 'course',
          courseId: c.course_id,
          badge: `${c.icon_emoji || '📘'} קורס ${c.course_id}`,
          title: c.title_he,
          sub: state.installedMap[c.course_id] ? 'מותקן במכשיר — לחץ לפתיחה' : (c.status === 'available' ? 'זמין להורדה מלאה' : 'בקרוב'),
          installed: !!state.installedMap[c.course_id],
          courseObj: c,
        });
      }
    });

    // 2. Deep search across ALL installed courses' content
    const installedIds = Object.keys(state.installedMap);
    const loaded = await Promise.all(installedIds.map(async (cid) => ({ cid, data: await loadInstalledCourseIndex(cid) })));
    for (const { cid, data } of loaded) {
      if (!data || !Array.isArray(data.chapters)) continue;
      const cMeta = state.catalog.find((x) => x.course_id === cid);
      const cLabel = cMeta ? `${cMeta.icon_emoji || '📘'} ${cMeta.title_he}` : `קורס ${cid}`;
      for (const ch of data.chapters) {
        for (const sub of (ch.subchapters || [])) {
          const titleHit = (sub.title || '').toLowerCase().includes(q) || (sub.nodeId || '').toLowerCase().includes(q);
          let snippet = '';
          let topicTitle = '';
          for (const t of (sub.topics || [])) {
            if ((t.title || '').toLowerCase().includes(q)) { topicTitle = t.title; break; }
            for (const tr of (t.dialogue || [])) {
              if ((tr.text || '').toLowerCase().includes(q)) {
                const idx = tr.text.toLowerCase().indexOf(q);
                const start = Math.max(0, idx - 22);
                snippet = (start > 0 ? '...' : '') + tr.text.slice(start, start + 90) + '...';
                topicTitle = t.title || '';
                break;
              }
            }
            if (snippet) break;
          }
          if (titleHit || topicTitle || snippet) {
            hits.push({
              kind: 'lesson',
              courseId: cid,
              nodeId: sub.nodeId,
              badge: cLabel,
              title: `${sub.nodeId} • ${sub.title}`,
              sub: snippet || topicTitle || `פרק ${ch.chapterNumber}`,
              installed: true,
            });
          }
          if (hits.length >= 25) break;
        }
        if (hits.length >= 25) break;
      }
    }

    box.hidden = false;
    if (!hits.length) {
      box.innerHTML = `<div class="cm-muted" style="text-align:center;padding:10px;">לא נמצאו תוצאות עבור "${rawQuery}". ${installedIds.length ? '' : 'הורד קורס כדי לחפש גם בתוך השיעורים והמושגים.'}</div>`;
      return;
    }

    box.innerHTML = '';
    hits.forEach((h) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cm-srch-hit';
      btn.innerHTML = `
        <div class="cm-srch-hit-top"><span>${h.badge}</span><span>${h.kind === 'lesson' ? '📘 קפוץ לשיעור ←' : (h.installed ? '▶ פתח קורס' : '⬇️ הורד קורס')}</span></div>
        <div class="cm-srch-hit-title">${h.title}</div>
        <div class="cm-srch-hit-sub">${h.sub}</div>
      `;
      btn.onclick = () => {
        if (h.kind === 'lesson') {
          openInstalledCourse(h.courseId, { node: h.nodeId });
        } else if (h.installed) {
          openInstalledCourse(h.courseId);
        } else if (h.courseObj && h.courseObj.status === 'available') {
          triggerDownload(h.courseObj, true, false);
        }
      };
      box.appendChild(btn);
    });
  }

  async function triggerDownload(course, includeAudio, isAudioUpgrade) {
    if (state.isDownloading) return;
    const modal = document.getElementById('cm-dl-modal');
    const title = document.getElementById('cm-dl-title');
    const sub = document.getElementById('cm-dl-sub');
    const fill = document.getElementById('cm-dl-fill');
    const stats = document.getElementById('cm-dl-stats');

    title.textContent = `${isAudioUpgrade ? 'מוריד חבילת שמע' : 'מוריד את הקורס'}: ${course.title_he}`;
    fill.style.width = '5%';
    stats.textContent = '5%';
    modal.hidden = false;

    if (!state.apiBase) {
      sub.textContent = 'לא הוגדרה כתובת שרת בלשונית "חבילות ואחסון".';
      fill.style.width = '0%';
      stats.textContent = 'ממתין לחיבור';
      return;
    }

    state.isDownloading = true;
    try {
      await window.CoursePackManager.installOrUpdateCourse(state.apiBase, course.course_id, {
        includeAudio,
        onProgress: (p) => {
          sub.textContent = p.text;
          fill.style.width = `${p.pct}%`;
          stats.textContent = `${p.pct}%`;
        },
      });
      haptic('success');
      await refreshInstalled();
      setTimeout(() => { modal.hidden = true; }, 750);
    } catch (err) {
      haptic('error');
      sub.textContent = `שגיאה: ${err.message}`;
    } finally {
      state.isDownloading = false;
    }
  }

  function renderInstalledTab(list) {
    const el = document.getElementById('cm-installed-packs');
    if (!el) return;
    if (!list.length) {
      el.innerHTML = '<p class="cm-muted">עדיין לא הורדת קורסים למכשיר. בחר קורס בלשונית "הקורסים שלי" להורדה לפי בחירה.</p>';
      return;
    }
    el.innerHTML = '';
    list.forEach((m) => {
      const row = document.createElement('div');
      row.className = 'cm-lb-row';
      row.innerHTML = `
        <div>
          <strong>קורס ${m.courseId}</strong> • גרסה <code>${m.version}</code>
          <div class="cm-muted">${(m.files || []).length} קבצים • חבילת קורס מלאה באופליין כולל שמע</div>
        </div>
        <button type="button" class="cm-btn">🗑️ הסר מהמכשיר</button>
      `;
      row.querySelector('button').onclick = async () => {
        await window.CoursePackManager.removeCourse(m.courseId);
        await refreshInstalled();
      };
      el.appendChild(row);
    });
  }

  async function renderLeaderboard() {
    const statusEl = document.getElementById('cm-lb-status');
    const listEl = document.getElementById('cm-lb-list');
    if (!listEl) return;

    let entries = null;
    if (state.apiBase) {
      try {
        const u = `${state.apiBase}/api/leaderboard?courseId=${encodeURIComponent(state.lbCourse)}&period=${encodeURIComponent(state.lbPeriod)}&metric=${encodeURIComponent(state.lbMetric)}&limit=50`;
        const r = await fetch(u);
        if (r.ok) {
          const data = await r.json();
          entries = data.entries || [];
          statusEl.textContent = entries.length
            ? `דירוג חי מהענן • ${entries.length} מדורגים`
            : 'מחובר לענן — היה הראשון לצבור XP ולהוביל את הטבלה!';
        }
      } catch (_) {}
    }

    if (!entries) {
      statusEl.textContent = 'מצב לא מקוון — מוצגת תצוגת דוגמה עד לחזרת החיבור';
      entries = DEMO_LEADERBOARD.map((x) => ({
        ...x,
        score: state.lbMetric === 'streak' ? x.streak_days : (state.lbMetric === 'mastery' ? x.accuracy_pct : x.score),
      })).sort((a, b) => b.score - a.score).map((x, i) => ({ ...x, rank: i + 1 }));
    }

    const unit = state.lbMetric === 'streak' ? 'ימים 🔥' : (state.lbMetric === 'mastery' ? '% דיוק 🎯' : 'XP ⚡');
    listEl.innerHTML = entries.map((e) => `
      <div class="cm-lb-row">
        <div class="cm-lb-left">
          <div class="cm-rank ${e.rank <= 3 ? 'top' + e.rank : ''}">${e.rank}</div>
          <div>
            <strong>${e.display_name}</strong>
            <div class="cm-muted">רצף: ${e.streak_days || 0} ימים • דיוק: ${e.accuracy_pct || 0}%</div>
          </div>
        </div>
        <div class="cm-score">${e.score} ${unit}</div>
      </div>
    `).join('');
  }

  // Wire Tabs & Filters
  document.querySelectorAll('.cm-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cm-tab').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      document.querySelectorAll('.cm-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById('tab-' + btn.dataset.tab);
      if (panel) panel.classList.add('active');
      if (btn.dataset.tab === 'leaderboard') renderLeaderboard();
      if (btn.dataset.tab === 'storage') checkCloudHealth();
    });
  });

  document.querySelectorAll('[data-lb-course]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-lb-course]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      state.lbCourse = b.dataset.lbCourse;
      renderLeaderboard();
    });
  });
  document.querySelectorAll('[data-lb-period]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-lb-period]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      state.lbPeriod = b.dataset.lbPeriod;
      renderLeaderboard();
    });
  });
  document.querySelectorAll('[data-lb-metric]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-lb-metric]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      state.lbMetric = b.dataset.lbMetric;
      renderLeaderboard();
    });
  });

  document.getElementById('cm-dl-cancel').addEventListener('click', () => {
    if (state.isDownloading && window.CoursePackManager.cancelDownload) {
      window.CoursePackManager.cancelDownload();
    }
    document.getElementById('cm-dl-modal').hidden = true;
  });

  const apiInput = document.getElementById('cm-api-url-input');
  if (apiInput) apiInput.value = state.apiBase;
  document.getElementById('cm-save-api-btn').addEventListener('click', async () => {
    const val = (apiInput.value || '').trim().replace(/\/+$/, '');
    state.apiBase = val || DEFAULT_API_BASE;
    localStorage.setItem(API_STORAGE_KEY, state.apiBase);
    syncNativeApiBase();
    const ok = await checkCloudHealth();
    if (ok) {
      await fetchCatalog();
      await renderLeaderboard();
    }
  });

  // Auth Modal
  const authModal = document.getElementById('cm-auth-modal');
  const authMsg = document.getElementById('cm-auth-msg');
  document.getElementById('cm-profile-btn').addEventListener('click', () => {
    authMsg.textContent = '';
    authModal.hidden = false;
  });
  document.getElementById('cm-auth-close-btn').addEventListener('click', () => { authModal.hidden = true; });
  document.getElementById('cm-auth-logout-btn').addEventListener('click', () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    renderUserPill();
    authMsg.textContent = 'התנתקת מהחשבון.';
  });

  let deleteArmed = false;
  const delBtnEl = document.getElementById('cm-auth-delete-btn');
  if (delBtnEl) {
    delBtnEl.addEventListener('click', async () => {
      if (!deleteArmed) {
        deleteArmed = true;
        authMsg.textContent = '⚠️ לחץ שוב על "מחק חשבון" לאישור מחיקה לצמיתות מהענן.';
        setTimeout(() => { deleteArmed = false; }, 5000);
        return;
      }
      deleteArmed = false;
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (token && state.apiBase) {
        try {
          const r = await fetch(`${state.apiBase}/api/auth/me`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!r.ok) {
            authMsg.textContent = '⚠️ שגיאה במחיקת החשבון מהענן.';
            return;
          }
        } catch (e) {
          authMsg.textContent = '❌ שגיאת רשת: ' + e.message;
          return;
        }
      }
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      renderUserPill();
      authMsg.textContent = '✅ החשבון וכל נתוני הענן נמחקו לצמיתות.';
      setTimeout(() => { authModal.hidden = true; }, 900);
    });
  }

  async function doAuth(endpoint, payload) {
    if (!state.apiBase) {
      const localUser = { id: 'local_' + Date.now(), displayName: payload.displayName || payload.username || 'אורח מקומי', isGuest: true };
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(localUser));
      renderUserPill();
      authMsg.textContent = 'נשמר מקומית.';
      setTimeout(() => { authModal.hidden = true; }, 600);
      return;
    }
    try {
      const r = await fetch(`${state.apiBase}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json();
      if (!r.ok) { authMsg.textContent = '⚠️ ' + (data.error || 'שגיאת התחברות'); return; }
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
      haptic('success');
      renderUserPill();
      authMsg.textContent = '✅ מחובר בהצלחה!';
      setTimeout(() => { authModal.hidden = true; }, 550);
    } catch (e) {
      authMsg.textContent = '❌ שגיאת רשת: ' + e.message;
    }
  }

  document.getElementById('cm-auth-guest-btn').addEventListener('click', () => {
    doAuth('/api/auth/guest', { displayName: document.getElementById('cm-auth-display').value.trim() || undefined });
  });
  document.getElementById('cm-auth-reg-btn').addEventListener('click', () => {
    doAuth('/api/auth/register', {
      displayName: (document.getElementById('cm-auth-display').value.trim() || document.getElementById('cm-auth-user').value.trim()),
      username: (document.getElementById('cm-auth-user').value.trim() || document.getElementById('cm-auth-display').value.trim()),
      password: document.getElementById('cm-auth-pass').value,
    });
  });
  document.getElementById('cm-auth-login-btn').addEventListener('click', () => {
    doAuth('/api/auth/login', {
      username: document.getElementById('cm-auth-user').value.trim(),
      password: document.getElementById('cm-auth-pass').value,
    });
  });

  // Global Search across catalog & all installed courses
  const gSearchInput = document.getElementById('cm-global-search-input');
  const gSearchClear = document.getElementById('cm-global-search-clear');
  let gSearchTimer = null;
  if (gSearchInput) {
    gSearchInput.addEventListener('input', (e) => {
      clearTimeout(gSearchTimer);
      const val = e.target.value;
      gSearchTimer = setTimeout(() => { runGlobalSearch(val); }, 120);
    });
  }
  if (gSearchClear && gSearchInput) {
    gSearchClear.addEventListener('click', () => {
      gSearchInput.value = '';
      runGlobalSearch('');
      gSearchInput.focus();
    });
  }

  syncNativeApiBase();
  renderUserPill();
  refreshInstalled();
  fetchCatalog();
  checkCloudHealth();
})();
