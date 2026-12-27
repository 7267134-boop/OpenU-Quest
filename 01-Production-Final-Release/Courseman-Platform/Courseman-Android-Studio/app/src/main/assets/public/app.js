(function () {
  'use strict';

  const API_STORAGE_KEY = 'courseman_api_base';
  const TOKEN_STORAGE_KEY = 'courseman_jwt_token';
  const USER_STORAGE_KEY = 'courseman_user_json';
    const FROZEN_STORAGE_KEY = 'courseman_frozen_courses_v1';
  function getFrozenMap() {
    try { return JSON.parse(localStorage.getItem(FROZEN_STORAGE_KEY) || '{}') || {}; } catch (_) { return {}; }
  }
  function isCourseFrozen(courseId) { return !!getFrozenMap()[String(courseId)]; }
  function toggleFreezeCourse(courseId) {
    const m = getFrozenMap();
    const k = String(courseId);
    if (m[k]) delete m[k]; else m[k] = Date.now();
    try { localStorage.setItem(FROZEN_STORAGE_KEY, JSON.stringify(m)); } catch (_) {}
    if (typeof renderAllCourseViews === 'function') renderAllCourseViews();
  }
  function cleanCourseTitle(title) {
    return String(title || '').replace(/\s*\(\d{4,6}\)\s*$/, '').trim();
  }

  const DEFAULT_API_BASE = 'https://courseman-api.7267134.workers.dev';

  const FALLBACK_CATALOG = [
    {
      course_id: '20594',
      title_he: 'מערכות הפעלה (20594)',
      subtitle_he: '10 פרקים • 71 יחידות • 961 קולות סטודיו • מצב פודקאסט • 10 מעבדות • 17 מבחנים',
      category_he: 'מערכות ותשתית',
      icon_emoji: '🖥️',
      accent_color: '#2563EB',
      latest_version: '22.2.0',
      core_size_bytes: 3105098,
      audio_size_bytes: 37195299,
      chapter_count: 10,
      total_nodes: 71,
      voice_clips: 961,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20940',
      title_he: 'מבוא לאבטחת המרחב המקוון (20940)',
      subtitle_he: '8 פרקים • 57 יחידות • 742 קולות סטודיו • מצב פודקאסט • 8 מעבדות • 30 מבחנים',
      category_he: 'אבטחת מידע וסייבר',
      icon_emoji: '🛡️',
      accent_color: '#0D9488',
      latest_version: '6.2.0',
      core_size_bytes: 2469054,
      audio_size_bytes: 34702356,
      chapter_count: 8,
      total_nodes: 57,
      voice_clips: 742,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20906',
      title_he: 'תכנות מונחה עצמים (20906)',
      subtitle_he: '9 פרקים • 75 יחידות • 660 קולות סטודיו • מצב פודקאסט • 9 מעבדות • 36 מבחנים',
      category_he: 'הנדסת תוכנה',
      icon_emoji: '🧩',
      accent_color: '#7C3AED',
      latest_version: '3.1.0',
      core_size_bytes: 2544689,
      audio_size_bytes: 30930172,
      chapter_count: 9,
      total_nodes: 75,
      voice_clips: 660,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20551',
      title_he: 'מבוא לבינה מלאכותית (20551)',
      subtitle_he: '11 פרקים • 58 יחידות • 846 קולות סטודיו • מצב פודקאסט • 11 מעבדות • 73 מבחנים',
      category_he: 'בינה מלאכותית',
      icon_emoji: '🧠',
      accent_color: '#EA580C',
      latest_version: '3.1.0',
      core_size_bytes: 2718085,
      audio_size_bytes: 25934925,
      chapter_count: 11,
      total_nodes: 58,
      voice_clips: 846,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20948',
      title_he: 'רשתות תקשורת מחשבים (20948)',
      subtitle_he: '7 פרקים • 51 יחידות • 660 קולות סטודיו • מצב פודקאסט • 7 מעבדות • 32 מבחנים',
      category_he: 'מערכות ותשתית',
      icon_emoji: '🌐',
      accent_color: '#0284C7',
      latest_version: '3.1.0',
      core_size_bytes: 1723015,
      audio_size_bytes: 26384454,
      chapter_count: 7,
      total_nodes: 51,
      voice_clips: 660,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20604',
      title_he: 'מודלים חישוביים (20604)',
      subtitle_he: '7 פרקים • 34 יחידות • 405 קולות סטודיו • מצב פודקאסט • 7 מעבדות • 39 מבחנים',
      category_he: 'תיאוריה וחישוביות',
      icon_emoji: '⚙️',
      accent_color: '#9333EA',
      latest_version: '2.0.2',
      core_size_bytes: 2817876,
      audio_size_bytes: 13691131,
      chapter_count: 7,
      total_nodes: 34,
      voice_clips: 405,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20109',
      title_he: 'אלגברה לינארית 1 (20109)',
      subtitle_he: '12 פרקים • 60 יחידות • 720 קולות סטודיו • מצב פודקאסט • 12 מעבדות • 24 מבחנים',
      category_he: 'מתמטיקה',
      icon_emoji: '📐',
      accent_color: '#D97706',
      latest_version: '2.0.0',
      core_size_bytes: 2914930,
      audio_size_bytes: 21245401,
      chapter_count: 12,
      total_nodes: 60,
      voice_clips: 720,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20905',
      title_he: 'שפות תכנות (20905)',
      subtitle_he: '8 פרקים • 48 יחידות • 400 קולות סטודיו • מצב פודקאסט • 8 מעבדות • 8 מבחנים',
      category_he: 'הנדסת תוכנה',
      icon_emoji: 'λ',
      accent_color: '#E11D48',
      latest_version: '2.2.0',
      core_size_bytes: 1771438,
      audio_size_bytes: 16096284,
      chapter_count: 8,
      total_nodes: 48,
      voice_clips: 400,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20229',
      title_he: 'אלגברה לינארית 2 (20229)',
      subtitle_he: '11 פרקים • 55 יחידות • 660 קולות סטודיו • 11 מעבדות • 176 שאלות אבחון',
      category_he: 'מתמטיקה',
      icon_emoji: '💎',
      accent_color: '#6366F1',
      latest_version: '2.1.0',
      core_size_bytes: 2745603,
      audio_size_bytes: 18071892,
      chapter_count: 11,
      total_nodes: 55,
      voice_clips: 660,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20474',
      title_he: 'חשבון אינפיניטסימלי 1 (20474)',
      subtitle_he: '8 פרקים • 47 יחידות • 585 קולות סטודיו • 8 מעבדות • 117 נושאים',
      category_he: 'מתמטיקה',
      icon_emoji: '∑',
      accent_color: '#0EA5E9',
      latest_version: '2.3.0',
      core_size_bytes: 2131949,
      audio_size_bytes: 12053681,
      chapter_count: 8,
      total_nodes: 47,
      voice_clips: 585,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: '20475',
      title_he: 'חשבון אינפיניטסימלי 2 (20475)',
      subtitle_he: '7 פרקים • 35 יחידות • 420 קולות סטודיו • 7 מעבדות • 24 מבחנים פתורים',
      category_he: 'מתמטיקה',
      icon_emoji: '∫',
      accent_color: '#10B981',
      latest_version: '2.2.0',
      core_size_bytes: 2317872,
      audio_size_bytes: 9386990,
      chapter_count: 7,
      total_nodes: 35,
      voice_clips: 420,
      mode: 'academic',
      status: 'available',
    },
    {
      course_id: 'gk_git',
      title_he: 'ניהול גרסאות מתקדם ב-Git',
      subtitle_he: '10 תתי-פרקים • מעבדת משבר • 50 קולות אולפן',
      category_he: 'פיתוח תוכנה',
      icon_emoji: '🌿',
      accent_color: '#F97316',
      latest_version: '1.0.0',
      core_size_bytes: 421862,
      audio_size_bytes: 956027,
      chapter_count: 1,
      total_nodes: 11,
      voice_clips: 50,
      mode: 'general',
      status: 'available',
    },
    {
      course_id: 'gk_linux',
      title_he: 'שליטה מוחלטת בלינוקס וקרנל',
      subtitle_he: '10 תתי-פרקים • מעבדת משבר • 50 קולות אולפן',
      category_he: 'רשתות ותשתיות',
      icon_emoji: '🐧',
      accent_color: '#0EA5E9',
      latest_version: '1.0.0',
      core_size_bytes: 428327,
      audio_size_bytes: 1042517,
      chapter_count: 1,
      total_nodes: 11,
      voice_clips: 50,
      mode: 'general',
      status: 'available',
    },
  ];

  function isAcademicCourse(c) {
    return (c && c.mode ? c.mode : 'academic') !== 'general';
  }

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
    appLatest: null,
    appInfo: { versionName: '5.0.0', versionCode: 11, shellVersion: '5.0.0', shellBuild: 11, hasOtaShell: false, supportsShellOta: false },
    installedMap: Object.create(null),
    courseContentIndex: Object.create(null),
    catFilter: 'all',
    lastCatalogFetchMs: 0,
    lbCourse: '20594',
    lbPeriod: 'weekly',
    lbMetric: 'xp',
    isDownloading: false,
  };

  function loadNativeAppInfo() {
    try {
      if (window.CoursemanNative && typeof window.CoursemanNative.getAppInfo === 'function') {
        const parsed = JSON.parse(window.CoursemanNative.getAppInfo() || '{}');
        if (parsed.versionName) state.appInfo.versionName = parsed.versionName;
        if (parsed.versionCode) state.appInfo.versionCode = Number(parsed.versionCode);
        state.appInfo.shellVersion = parsed.shellVersion || state.appInfo.versionName;
        state.appInfo.shellBuild = Number(parsed.shellBuild || state.appInfo.versionCode);
        state.appInfo.hasOtaShell = !!parsed.hasOtaShell;
        state.appInfo.supportsShellOta = !!parsed.supportsShellOta;
      }
    } catch (_) {}
    const pill = document.getElementById('cm-app-ver-pill');
    if (pill) pill.textContent = 'v' + (state.appInfo.shellVersion || state.appInfo.versionName);
  }

  function persistInstalledCoursesMeta() {
    try {
      const list = state.catalog
        .filter((c) => state.installedMap[c.course_id])
        .map((c) => ({
          courseId: c.course_id,
          title: c.title_he,
          emoji: c.icon_emoji || '📘',
          accent: c.accent_color || '#2563EB',
          totalNodes: Number(c.total_nodes || 60),
          version: state.installedMap[c.course_id].version || c.latest_version,
          latestVersion: c.latest_version || '',
        }));
      localStorage.setItem('courseman_installed_courses_meta', JSON.stringify(list));
    } catch (_) {}
  }

  function readLocalCourseProgress(courseId) {
    try {
      const raw = localStorage.getItem(`courseman_${courseId}_progress_v3`);
      if (!raw) return null;
      const p = JSON.parse(raw);
      const doneCount = p && p.completedNodes ? Object.keys(p.completedNodes).filter((k) => p.completedNodes[k]).length : 0;
      const cMeta = state.catalog.find((x) => x.course_id === courseId);
      const fallbackTotals = {
        '20594': 71, '20940': 57, '20906': 75, '20551': 58,
        '20948': 51, '20604': 34, '20109': 60, '20905': 48,
        '20229': 55, '20474': 47, '20475': 35,
        'gk_git': 11, 'gk_linux': 11,
      };
      const totalApprox = Number((cMeta && cMeta.total_nodes) || fallbackTotals[courseId] || 60);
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
    persistInstalledCoursesMeta();
    renderAllCourseViews();
    renderInstalledTab(list);
  }

  function renderAllCourseViews() {
    renderHeroStats();
    renderUpdateAlerts();
    renderResumeBanner();
    renderActiveShelf();
    renderCourses();
    renderDynamicLeaderboardFilters();
    if (window.CoursemanGKUI && typeof window.CoursemanGKUI.refresh === 'function') {
      window.CoursemanGKUI.refresh();
    }
  }

  function renderDynamicLeaderboardFilters() {
    const row = document.getElementById('cm-lb-course-filters');
    if (!row) return;
    const avail = state.catalog.filter((c) => isAcademicCourse(c) && c.status === 'available');
    row.innerHTML = '<span class="cm-filter-lbl">קורס:</span>';
    avail.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cm-chip' + (state.lbCourse === c.course_id ? ' active' : '');
      btn.dataset.lbCourse = c.course_id;
      btn.textContent = `${c.icon_emoji || '📘'} ${c.course_id}`;
      btn.onclick = () => {
        state.lbCourse = c.course_id;
        renderDynamicLeaderboardFilters();
        renderLeaderboard();
      };
      row.appendChild(btn);
    });
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'cm-chip' + (state.lbCourse === 'all' ? ' active' : '');
    allBtn.dataset.lbCourse = 'all';
    allBtn.textContent = '🌍 דירוג כללי';
    allBtn.onclick = () => {
      state.lbCourse = 'all';
      renderDynamicLeaderboardFilters();
      renderLeaderboard();
    };
    row.appendChild(allBtn);
  }

  function renderHeroStats() {
    const installedIds = Object.keys(state.installedMap);
    let totalXp = 0;
    let maxStreak = 0;
    installedIds.forEach((cid) => {
      const p = readLocalCourseProgress(cid);
      if (p) {
        totalXp += p.xp;
        if (p.streak > maxStreak) maxStreak = p.streak;
      }
    });
    const elInst = document.getElementById('cm-stat-installed');
    const elXp = document.getElementById('cm-stat-xp');
    const elStr = document.getElementById('cm-stat-streak');
    if (elInst) elInst.textContent = String(installedIds.length);
    if (elXp) elXp.textContent = String(totalXp);
    if (elStr) elStr.textContent = String(maxStreak || (installedIds.length ? 1 : 0));
  }

  function renderUpdateAlerts() {
    const box = document.getElementById('cm-update-alerts');
    const verSum = document.getElementById('cm-version-summary');
    if (!box) return;
    const cards = [];

    const GITHUB_RELEASES_FALLBACK = 'https://github.com/7267134-boop/OpenU-Quest/tree/main/01-Production-Final-Release';
    const appDownloadUrl = (state.appLatest && state.appLatest.downloadUrl) || GITHUB_RELEASES_FALLBACK;
    const remoteShellBuild = Number((state.appLatest && (state.appLatest.shellBuild || state.appLatest.versionCode)) || 0);
    const remoteShellVer = (state.appLatest && (state.appLatest.shellVersion || state.appLatest.versionName)) || '';
    const localShellBuild = Number(state.appInfo.shellBuild || state.appInfo.versionCode || 0);
    const localShellVer = state.appInfo.shellVersion || state.appInfo.versionName;
    const needsNativeApk = state.appLatest && Number(state.appLatest.minSupportedCode || 1) > Number(state.appInfo.versionCode || 1);
    const hasShellUp = !needsNativeApk && state.appLatest && (remoteShellBuild > localShellBuild || (remoteShellVer && remoteShellVer !== localShellVer));
    const canInAppOta = !!(state.appInfo.supportsShellOta || (window.CoursePackManager && window.CoursePackManager.supportsShellOta()));

    if (hasShellUp && canInAppOta) {
      cards.push(`
        <div class="cm-alert-card app-up">
          <div>
            <div class="cm-alert-title">✨ עדכון ממשק לקורסמן (v${remoteShellVer}) זמין!</div>
            <div class="cm-alert-sub">${state.appLatest.releaseNotesHe || 'עדכון פנימי מהיר ללא הורדת אפליקציה מחדש.'}</div>
          </div>
          <button type="button" id="cm-update-shell-btn" class="cm-btn white">🔄 עדכן ממשק עכשיו</button>
        </div>
      `);
    } else if (needsNativeApk || (hasShellUp && !canInAppOta)) {
      cards.push(`
        <div class="cm-alert-card app-up">
          <div>
            <div class="cm-alert-title">🚀 גרסה חדשה לקורסמן (v${state.appLatest.versionName}) זמינה!</div>
            <div class="cm-alert-sub">${state.appLatest.releaseNotesHe || 'שיפורי ביצועים ותכונות חדשות.'}</div>
          </div>
          <a href="${appDownloadUrl}" target="_blank" rel="noopener" class="cm-btn white" style="text-decoration:none;">⬇️ עדכן מ-GitHub</a>
        </div>
      `);
    }

    const outdatedCourses = state.catalog.filter((c) => { if (isCourseFrozen(c.course_id)) return false;
      const inst = state.installedMap[c.course_id];
      return inst && c.status === 'available' && ((c.latest_version && inst.version !== c.latest_version) || !inst.includeAudio);
    });
    if (outdatedCourses.length) {
      const names = outdatedCourses.map((c) => c.title_he).join(', ');
      cards.push(`
        <div class="cm-alert-card course-up">
          <div>
            <div class="cm-alert-title">🔄 קיים עדכון חדש (${outdatedCourses.length === 1 ? 'קורס אחד' : outdatedCourses.length + ' קורסים'})</div>
            <div class="cm-alert-sub">${names}</div>
          </div>
          <button type="button" class="cm-btn primary" id="cm-quick-update-course-btn">עדכן עכשיו</button>
        </div>
      `);
    }

    if (verSum) {
      const otaTag = state.appInfo.hasOtaShell ? ' (OTA פנימי)' : '';
      verSum.innerHTML = `גרסת ממשק פעילה: v${localShellVer}${otaTag} • מעטפת: build ${state.appInfo.versionCode}` +
        (remoteShellVer ? ` • עדכני בענן: v${remoteShellVer}` : '');
    }

    if (!cards.length) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    box.hidden = false;
    box.innerHTML = cards.join('');
    const shBtn = document.getElementById('cm-update-shell-btn');
    if (shBtn) {
      shBtn.onclick = () => triggerShellUpdate();
    }
    const qBtn = document.getElementById('cm-quick-update-course-btn');
    if (qBtn && outdatedCourses[0]) {
      qBtn.onclick = () => triggerDownload(outdatedCourses[0], true, false);
    }
  }

  async function triggerShellUpdate() {
    if (state.isDownloading) return;
    const modal = document.getElementById('cm-dl-modal');
    const title = document.getElementById('cm-dl-title');
    const sub = document.getElementById('cm-dl-sub');
    const fill = document.getElementById('cm-dl-fill');
    const stats = document.getElementById('cm-dl-stats');

    title.textContent = '✨ מעדכן ממשק פנימי של קורסמן (OTA)';
    sub.textContent = 'בודק קבצי ממשק חדשים בענן...';
    fill.style.width = '6%';
    stats.textContent = '6%';
    modal.hidden = false;

    if (!state.apiBase) {
      sub.textContent = 'לא הוגדרה כתובת שרת.';
      fill.style.width = '0%';
      stats.textContent = 'שגיאה';
      return;
    }

    state.isDownloading = true;
    try {
      const res = await window.CoursePackManager.installOrUpdateShell(state.apiBase, {
        onProgress: (p) => {
          sub.textContent = p.text || 'מעדכן קבצי ממשק...';
          fill.style.width = `${p.pct || 50}%`;
          stats.textContent = `${p.pct || 50}%`;
        },
      });
      haptic('success');
      fill.style.width = '100%';
      stats.textContent = '100%';
      sub.textContent = `הממשק עודכן לגרסה v${(res && res.version) || 'חדשה'}! מרענן את האפליקציה...`;
      setTimeout(() => {
        window.CoursePackManager.reloadApp();
      }, 750);
    } catch (err) {
      haptic('error');
      sub.textContent = `שגיאה: ${err.message}`;
    } finally {
      state.isDownloading = false;
    }
  }

  function renderActiveShelf() {
    const wrap = document.getElementById('cm-active-shelf-wrap');
    const shelf = document.getElementById('cm-active-shelf');
    const badge = document.getElementById('cm-active-count-badge');
    if (!wrap || !shelf) return;
    const active = state.catalog.filter((c) => isAcademicCourse(c) && state.installedMap[c.course_id] && !isCourseFrozen(c.course_id));
    if (active.length < 2) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    if (badge) badge.textContent = String(active.length);
    shelf.innerHTML = '';
    active.forEach((c) => {
      const prog = readLocalCourseProgress(c.course_id) || { xp: 0, streak: 1, doneCount: 0, totalApprox: c.course_id === '20940' ? 57 : 71, pct: 0 };
      const card = document.createElement('div');
      card.className = 'cm-shelf-card';
      card.innerHTML = `
        <div class="cm-shelf-stripe" style="background:${c.accent_color || '#2563EB'};"></div>
        <div class="cm-shelf-body">
          <div class="cm-shelf-top">
            <span style="font-size:20px;">${c.icon_emoji || '📘'}</span>
            <span class="cm-sec-pill">${prog.pct}%</span>
          </div>
          <div class="cm-shelf-title">${c.title_he}</div>
          <div class="cm-course-prog-bar"><div class="cm-course-prog-fill" style="width:${prog.pct}%;"></div></div>
          <div class="cm-shelf-actions">
            <button type="button" class="cm-btn success cm-sh-open">▶ המשך</button>
            
          </div>
        </div>
      `;
      card.querySelector('.cm-sh-open').onclick = () => openInstalledCourse(c.course_id);
      
      shelf.appendChild(card);
    });
  }

  function renderResumeBanner() {
    const box = document.getElementById('cm-resume-banner');
    if (!box) return;
    const installedCourses = state.catalog.filter((c) => isAcademicCourse(c) && state.installedMap[c.course_id] && !isCourseFrozen(c.course_id));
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
        
      </div>
    `;
    document.getElementById('cm-resume-next-btn').onclick = () => openInstalledCourse(best.course_id, { node: 'next' });
    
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

  async function fetchCatalog(force) {
    if (!state.apiBase) { renderAllCourseViews(); return; }
    const nowMs = Date.now();
    if (!force && state.lastCatalogFetchMs && (nowMs - state.lastCatalogFetchMs) < 120000) {
      return;
    }
    state.lastCatalogFetchMs = nowMs;
    try {
      const r = await fetch(`${state.apiBase}/api/catalog`);
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data.courses) && data.courses.length) state.catalog = data.courses;
        if (data.appLatest) state.appLatest = data.appLatest;
        const hEl = document.getElementById('cm-api-health');
        if (hEl) hEl.textContent = '✅ מחובר לענן קורסמן — בדיקת עדכונים וסנכרון פעילים ($0 Free Tier)';
      }
    } catch (_) {
      const hEl = document.getElementById('cm-api-health');
      if (hEl) hEl.textContent = '📡 אין חיבור אינטרנט כרגע (קורסים שהורדת ממשיכים לעבוד באופליין)';
    }
    persistInstalledCoursesMeta();
    renderAllCourseViews();
  }

  function renderCourses() {
    const grid = document.getElementById('cm-course-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = state.catalog.filter((c) => {
      if (!isAcademicCourse(c)) return false;
      const inst = !!state.installedMap[c.course_id];
      const frozen = isCourseFrozen(c.course_id);
      if (state.catFilter === 'installed') return inst && !frozen;
      if (state.catFilter === 'frozen') return inst && frozen;
      if (state.catFilter === 'available') return c.status === 'available' && !inst;
      if (state.catFilter === 'coming_soon') return c.status !== 'available';
      return true;
    });

    const cntEl = document.getElementById('cm-catalog-count');
    if (cntEl) cntEl.textContent = `${filtered.length} קורסים`;

    if (!filtered.length) {
      grid.innerHTML = '<div class="cm-card" style="grid-column:1/-1;text-align:center;"><p class="cm-muted">אין קורסים בקטגוריה זו כרגע.</p></div>';
      return;
    }

    filtered.forEach((c) => {
      const inst = state.installedMap[c.course_id];
      const frozen = inst && isCourseFrozen(c.course_id);
      const isAvail = c.status === 'available';
      const hasUpdate = inst && !frozen && c.latest_version && inst.version !== c.latest_version;
      const prog = inst ? readLocalCourseProgress(c.course_id) : null;
      const accent = c.accent_color || '#2563EB';
      const shortName = cleanCourseTitle(c.title_he);

      const card = document.createElement('article');
      card.className = 'cm-course-tile' + (isAvail ? '' : ' is-soon') + (frozen ? ' is-frozen' : '');
      card.innerHTML = `
        <div class="cm-tile-top" style="background:linear-gradient(135deg, ${accent}26 0%, ${accent}0d 100%);border-bottom:1px solid ${accent}26;">
          <div class="cm-tile-icon" style="border-color:${accent}44;">${c.icon_emoji || '📘'}</div>
          <span class="cm-tile-code">${c.course_id}</span>
          <span class="cm-tile-status ${frozen ? 'frozen' : (inst ? (hasUpdate ? 'update' : 'installed') : (isAvail ? 'ready' : 'soon'))}">
            ${frozen ? '❄️ מוקפא' : (inst ? (hasUpdate ? '🔄 עדכון' : '✓ מותקן') : (isAvail ? 'זמין' : 'בקרוב'))}
          </span>
        </div>
        <div class="cm-tile-body">
          <h3 class="cm-tile-title">${shortName}</h3>
          ${prog && !frozen ? `
            <div class="cm-tile-prog">
              <div class="cm-course-prog-bar"><div class="cm-course-prog-fill" style="width:${prog.pct}%;background:${accent};"></div></div>
              <span class="cm-tile-pct">${prog.pct}%</span>
            </div>
          ` : ''}
          <div class="cm-tile-actions"></div>
        </div>
      `;

      const row = card.querySelector('.cm-tile-actions');
      if (!isAvail) {
        const b = document.createElement('button');
        b.className = 'cm-btn cm-tile-btn';
        b.disabled = true;
        b.textContent = 'בקרוב';
        row.appendChild(b);
      } else if (!inst) {
        const dlFull = document.createElement('button');
        dlFull.className = 'cm-btn primary cm-tile-btn';
        dlFull.style.width = '100%';
        dlFull.textContent = '⬇️ הורד קורס';
        dlFull.onclick = () => triggerDownload(c, true, false);
        row.appendChild(dlFull);
      } else if (frozen) {
        const unfreezeBtn = document.createElement('button');
        unfreezeBtn.className = 'cm-btn cm-tile-btn';
        unfreezeBtn.style.width = '100%';
        unfreezeBtn.textContent = '☀️ הפשר קורס';
        unfreezeBtn.onclick = () => toggleFreezeCourse(c.course_id);
        row.appendChild(unfreezeBtn);
      } else {
        const openBtn = document.createElement('button');
        openBtn.className = 'cm-btn success cm-tile-btn';
        openBtn.style.flex = '1';
        openBtn.textContent = '▶ פתח קורס';
        openBtn.onclick = () => openInstalledCourse(c.course_id);
        row.appendChild(openBtn);

        const frzBtn = document.createElement('button');
        frzBtn.className = 'cm-btn cm-tile-btn cm-freeze-btn';
        frzBtn.title = 'הקפא קורס (עוצר התראות ומסתיר מרשימת הפעילים)';
        frzBtn.textContent = '❄️ הקפא';
        frzBtn.onclick = () => toggleFreezeCourse(c.course_id);
        row.appendChild(frzBtn);

        if (hasUpdate || !inst.includeAudio) {
          const upBtn = document.createElement('button');
          upBtn.className = 'cm-btn primary cm-tile-btn';
          upBtn.style.width = '100%';
          upBtn.textContent = hasUpdate ? `🔄 עדכן ל-v${c.latest_version}` : '🔄 השלם קבצים';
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
      const cMeta = state.catalog.find((x) => x.course_id === m.courseId);
      const label = cMeta ? `${cMeta.icon_emoji || '📘'} ${cMeta.title_he}` : `קורס ${m.courseId}`;
      const row = document.createElement('div');
      row.className = 'cm-lb-row';
      row.innerHTML = `
        <div>
          <strong>${label}</strong> • גרסה <code>${m.version}</code>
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

  // Catalog Filter Chips (scales cleanly to 20+ courses)
  document.querySelectorAll('#cm-cat-filters .cm-cat-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.catFilter = btn.dataset.catFilter || 'all';
      document.querySelectorAll('#cm-cat-filters .cm-cat-chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderCourses();
    });
  });

  // Manual "Check for Updates" button in Storage tab
  const checkUpBtn = document.getElementById('cm-check-updates-now');
  if (checkUpBtn) {
    checkUpBtn.addEventListener('click', async () => {
      checkUpBtn.textContent = '⏳ בודק...';
      await fetchCatalog(true);
      checkUpBtn.textContent = '✓ מעודכן';
      setTimeout(() => { checkUpBtn.textContent = '🔄 בדוק עדכונים'; }, 1500);
    });
  }

  // Manual In-App Shell/UI OTA Update button in Storage tab (zero APK re-download!)
  const manualShellOtaBtn = document.getElementById('cm-manual-shell-ota-btn');
  if (manualShellOtaBtn) {
    manualShellOtaBtn.addEventListener('click', () => {
      triggerShellUpdate();
    });
  }

  // Auto-check for App & Course updates when returning to app from background (>2 min throttle)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      fetchCatalog(false);
    }
  });

  window.CoursemanHub = {
    isInstalled: (cid) => !!state.installedMap[cid],
    getInstalled: (cid) => state.installedMap[cid] || null,
    getCatalogEntry: (cid) => state.catalog.find((c) => c.course_id === cid) || null,
    openInstalledCourse: (cid, opts) => openInstalledCourse(cid, opts),
    openOrDownloadCourse: (cid, fallbackMeta) => {
      if (state.installedMap[cid]) return openInstalledCourse(cid);
      const entry = state.catalog.find((c) => c.course_id === cid) || fallbackMeta || {
        course_id: cid,
        title_he: cid,
        status: 'available',
      };
      return triggerDownload(entry, true, false);
    },
  };

  syncNativeApiBase();
  loadNativeAppInfo();
  renderUserPill();
  refreshInstalled();
  fetchCatalog(true);
})();
