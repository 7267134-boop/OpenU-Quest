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
      subtitle_he: '10 פרקים • 71 יחידות • 961 קולות סטודיו • 10 מעבדות • מתכנן לימוד חכם • 36 מבחנים',
      icon_emoji: '🖥️',
      accent_color: '#2563EB',
      latest_version: '19.1.0',
      core_size_bytes: 2367000,
      audio_size_bytes: 40756741,
      status: 'available',
    },
    {
      course_id: '20940',
      title_he: 'מבוא לאבטחת המרחב המקוון (20940)',
      subtitle_he: '8 פרקים • 49 יחידות • 8 מעבדות • 49 סימולציות • 147 תרשימים • 30 מבחנים',
      icon_emoji: '🛡️',
      accent_color: '#0D9488',
      latest_version: '3.1.0',
      core_size_bytes: 2110000,
      audio_size_bytes: 0,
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
    lbCourse: '20594',
    lbPeriod: 'weekly',
    lbMetric: 'xp',
    isDownloading: false,
  };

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
    renderCourses();
    renderInstalledTab(list);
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
    if (!state.apiBase) { renderCourses(); return; }
    try {
      const r = await fetch(`${state.apiBase}/api/catalog`);
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data.courses) && data.courses.length) state.catalog = data.courses;
      }
    } catch (_) {}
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
        ${isAvail ? `<div class="cm-course-meta">${c.audio_size_bytes > 0 ? `ליבה: ${fmtMb(c.core_size_bytes)} • כולל קולות סטודיו: ${fmtMb((c.core_size_bytes || 0) + (c.audio_size_bytes || 0))}` : `חבילת קורס מלאה: ${fmtMb(c.core_size_bytes)}`}</div>` : ''}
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
        if (c.audio_size_bytes > 0) {
          const dlFull = document.createElement('button');
          dlFull.className = 'cm-btn primary';
          dlFull.textContent = `⬇️ הורד קורס מלא + שמע (${fmtMb((c.core_size_bytes || 0) + (c.audio_size_bytes || 0))})`;
          dlFull.onclick = () => triggerDownload(c, true, false);
          row.appendChild(dlFull);

          const dlCore = document.createElement('button');
          dlCore.className = 'cm-btn';
          dlCore.textContent = `⚡ ליבה מהירה (${fmtMb(c.core_size_bytes)})`;
          dlCore.onclick = () => triggerDownload(c, false, false);
          row.appendChild(dlCore);
        } else {
          const dlCourse = document.createElement('button');
          dlCourse.className = 'cm-btn primary';
          dlCourse.textContent = `⬇️ הורד והתחל (${fmtMb(c.core_size_bytes)})`;
          dlCourse.onclick = () => triggerDownload(c, false, false);
          row.appendChild(dlCourse);
        }
      } else {
        const openBtn = document.createElement('button');
        openBtn.className = 'cm-btn success';
        openBtn.textContent = '▶ פתח קורס';
        openBtn.onclick = () => openInstalledCourse(c.course_id);
        row.appendChild(openBtn);

        if (!inst.includeAudio && c.audio_size_bytes > 0) {
          const dlAud = document.createElement('button');
          dlAud.className = 'cm-btn';
          dlAud.textContent = `🎙️ הוסף שמע לאופליין (${fmtMb(c.audio_size_bytes)})`;
          dlAud.onclick = () => triggerDownload(c, true, true);
          row.appendChild(dlAud);
        }
        if (hasUpdate) {
          const upBtn = document.createElement('button');
          upBtn.className = 'cm-btn primary';
          upBtn.textContent = '🔄 עדכן גרסה';
          upBtn.onclick = () => triggerDownload(c, !!inst.includeAudio, false);
          row.appendChild(upBtn);
        }
      }
      grid.appendChild(card);
    });
  }

  async function openInstalledCourse(courseId) {
    haptic('light');
    if (window.CoursePackManager && typeof window.CoursePackManager.clearCaches === 'function') {
      await window.CoursePackManager.clearCaches();
    }
    const inst = state.installedMap[courseId];
    const ver = encodeURIComponent((inst && inst.version) || Date.now());
    window.location.href = `./courses/${encodeURIComponent(courseId)}/index.html?v=${ver}`;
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
          <div class="cm-muted">${(m.files || []).length} קבצים • ${m.includeAudio ? 'כולל שמע מלא באופליין' : 'ליבה בלבד (שמע נטען לפי דרישה)'}</div>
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

  syncNativeApiBase();
  renderUserPill();
  refreshInstalled();
  fetchCatalog();
  checkCloudHealth();
})();
