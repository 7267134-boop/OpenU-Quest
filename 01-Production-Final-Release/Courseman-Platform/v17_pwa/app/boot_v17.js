(function () {
  'use strict';
  window.OpenU = window.OpenU || {};
  var W8 = window.OpenU.Wave8 = window.OpenU.Wave8 || {};
  var W9 = window.OpenU.Wave9 = window.OpenU.Wave9 || {};
  var W10 = window.OpenU.Wave10 = window.OpenU.Wave10 || {};
  var W11 = window.OpenU.Wave11 = window.OpenU.Wave11 || {};
  var Bus = window.OpenU.EventBus;

  /* === v12.0 TURBO Shared Singletons & Error Telemetry === */
  window.OpenU.__bootErrors = window.OpenU.__bootErrors || [];
  window.OpenU.__bgControllers = window.OpenU.__bgControllers || [];
  window.OpenU.__logError = function (scope, err) {
    var msg = (err && err.message) ? err.message : String(err || 'unknown error');
    window.OpenU.__bootErrors.push({ scope: String(scope || 'app'), message: msg, ts: Date.now() });
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[OpenU v12 ' + scope + ']', msg);
    }
  };
  window.OpenU.getAudioContext = function () {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!window.OpenU.__sharedAudioCtx || window.OpenU.__sharedAudioCtx.state === 'closed') {
        window.OpenU.__sharedAudioCtx = new Ctx();
      }
      if (window.OpenU.__sharedAudioCtx.state === 'suspended' && typeof window.OpenU.__sharedAudioCtx.resume === 'function') {
        window.OpenU.__sharedAudioCtx.resume().catch(function () {});
      }
      return window.OpenU.__sharedAudioCtx;
    } catch (e) {
      window.OpenU.__logError('audioContext', e);
      return null;
    }
  };
  window.OpenU.pauseBackground = function () {
    var list = window.OpenU.__bgControllers || [];
    for (var i = 0; i < list.length; i++) {
      try { if (list[i] && typeof list[i].pause === 'function') list[i].pause(); } catch (e) { window.OpenU.__logError('bg.pause', e); }
    }
  };
  window.OpenU.resumeBackground = function () {
    if (document.hidden) return;
    var ov = document.getElementById('w8-stage-overlay');
    if (ov && ov.classList.contains('open')) return;
    var list = window.OpenU.__bgControllers || [];
    for (var i = 0; i < list.length; i++) {
      try { if (list[i] && typeof list[i].resume === 'function') list[i].resume(); } catch (e) { window.OpenU.__logError('bg.resume', e); }
    }
  };
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) window.OpenU.pauseBackground();
    else window.OpenU.resumeBackground();
  });

  var splash = document.getElementById('w8-boot-splash');
  var bootStatus = document.getElementById('w8-boot-status');
  var bootFill = document.getElementById('w8-boot-fill');
  var backdropRoot = document.getElementById('w8-world-backdrop');
  var mapRoot = document.getElementById('w8-map-root');
  var settingsSlot = document.getElementById('w9-topbar-settings-slot');
  var overlay = document.getElementById('w8-stage-overlay');
  var stageTitle = document.getElementById('w8-stage-title');
  var stageBody = document.getElementById('w8-stage-body');
  var stageXp = document.getElementById('w8-stage-xp');
  var closeBtn = document.getElementById('w8-stage-close');
  var moreSheet = document.getElementById('w12-more-sheet');

  var activeCleanup = null;
  var subchaptersIndex = Object.create(null);
  var subchaptersOrder = [];
  var decoded = Object.create(null);
  var inflight = Object.create(null);
  var initedFeatures = Object.create(null);
  var currentActiveNode = '1.1';

  var TIER0_KEYS = ['w9_06_settings', 'w9_05_audio', 'w9_03_dialogues', 'w9_02_patches', 'w9_04_cast91', 'nodeBadgesV15', 'bgSeamlessV17', 'topicDiagramsV17'];

  var CHAPTER_META = [
    { num: 1, title: 'מבוא למערכות הפעלה, מכונה מורחבת וקריאות מערכת', firstNode: '1.1' },
    { num: 2, title: 'תהליכים (Processes), תהליכונים, סנכרון ותזמון', firstNode: '2.1' },
    { num: 3, title: 'ניהול זיכרון, דפדוף (Paging), TLB וזיכרון וירטואלי', firstNode: '3.1' },
    { num: 4, title: 'מערכות קבצים, i-nodes, ספריות ויומנים', firstNode: '4.1' },
    { num: 5, title: 'קלט/פלט (I/O), בקרי DMA, דיסקים ו-RAID', firstNode: '5.1' },
    { num: 6, title: 'קיפאון (Deadlocks), תנאי קופמן ואלגוריתם הבנקאי', firstNode: '6.1' },
    { num: 7, title: 'וירטואליזציה, היפרבייזור (VMM) וענן מודרני', firstNode: '7.1' },
    { num: 8, title: 'מערכות מרובות מעבדים (UMA/NUMA, MESI וריבוי ליבות)', firstNode: '8.1.1' },
    { num: 9, title: 'הגנה ואבטחת מערכות הפעלה (ACL, Capabilities)', firstNode: '9.2' },
    { num: 10, title: 'לינוקס, ליבת xv6, קונטיינרים (Docker) וסיכום', firstNode: '10.1' }
  ];

  function haptic(style) {
    try {
      if (window.OpenUNative && typeof window.OpenUNative.haptic === 'function') {
        window.OpenUNative.haptic(style || 'light');
      }
    } catch (_e) {}
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function setBootProgress(pct, msg) {
    if (bootFill) bootFill.style.width = pct + '%';
    if (bootStatus && msg) bootStatus.textContent = msg;
  }

  function b64ToBytes(b64) {
    if (typeof Uint8Array.fromBase64 === 'function') {
      return Uint8Array.fromBase64(b64);
    }
    var bin = atob(b64);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function gunzipBytesToJson(uint8) {
    var ds = new DecompressionStream('gzip');
    var txt = await new Response(new Blob([uint8]).stream().pipeThrough(ds)).text();
    return JSON.parse(txt);
  }

  /* === Safe IndexedDB Cache for Modular PWA / WebViewAssetLoader === */
  var idbPromise = null;
  function openBundleIdb() {
    if (!window.__OPENU_MODULAR__ || typeof indexedDB === 'undefined') return Promise.resolve(null);
    if (idbPromise) return idbPromise;
    idbPromise = new Promise(function (resolve) {
      var settled = false;
      var timer = setTimeout(function () { if (!settled) { settled = true; resolve(null); } }, 800);
      try {
        var req = indexedDB.open('OpenUQuestV12Cache', 1);
        req.onupgradeneeded = function () {
          try { req.result.createObjectStore('bundles'); } catch (_e) {}
        };
        req.onsuccess = function () {
          if (!settled) { settled = true; clearTimeout(timer); resolve(req.result); }
        };
        req.onerror = function () {
          if (!settled) { settled = true; clearTimeout(timer); resolve(null); }
        };
      } catch (_e) {
        if (!settled) { settled = true; clearTimeout(timer); resolve(null); }
      }
    });
    return idbPromise;
  }

  async function idbGet(key) {
    var db = await openBundleIdb();
    if (!db) return null;
    return new Promise(function (resolve) {
      try {
        var tx = db.transaction('bundles', 'readonly');
        var req = tx.objectStore('bundles').get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      } catch (_e) { resolve(null); }
    });
  }

  async function idbSet(key, val) {
    var db = await openBundleIdb();
    if (!db) return;
    try {
      var tx = db.transaction('bundles', 'readwrite');
      tx.objectStore('bundles').put(val, key);
    } catch (_e) {}
  }

  /* === Tiered Lazy Bundle Loader === */
  window.OpenU.getBundleSync = function (key) {
    return decoded[key] || null;
  };

  window.OpenU.loadBundle = function (key) {
    if (decoded[key]) return Promise.resolve(decoded[key]);
    if (inflight[key]) return inflight[key];

    inflight[key] = (async function () {
      var data = null;
      if (window.__OPENU_MODULAR__) {
        data = await idbGet('v12:' + key);
        if (!data) {
          var resp = await fetch('./bundles/' + key + '.json.gz');
          if (!resp.ok) throw new Error('HTTP ' + resp.status + ' loading bundle ' + key);
          var buf = new Uint8Array(await resp.arrayBuffer());
          data = await gunzipBytesToJson(buf);
          idbSet('v12:' + key, data);
        }
      } else {
        var el = document.getElementById('b_' + key);
        if (!el) return null;
        var b64 = (el.textContent || '').trim();
        if (!b64) return null;
        var bytes = b64ToBytes(b64);
        /* Immediately free multi-MB DOM text node to reclaim RAM */
        el.textContent = '';
        if (el.parentNode) el.parentNode.removeChild(el);
        data = await gunzipBytesToJson(bytes);
      }

      /* Reconstruct w9_04_cast91.unitButtonsById in <1ms if stripped */
      if (key === 'w9_04_cast91' && data && Array.isArray(data.unitButtons) && !data.unitButtonsById) {
        var byId = Object.create(null);
        for (var i = 0; i < data.unitButtons.length; i++) {
          var u = data.unitButtons[i];
          if (u && (u.id || u.nodeId)) byId[String(u.id || u.nodeId)] = u;
        }
        data.unitButtonsById = byId;
      }

      decoded[key] = data;
      delete inflight[key];
      return data;
    })().catch(function (err) {
      delete inflight[key];
      window.OpenU.__logError('loadBundle:' + key, err);
      return null;
    });

    return inflight[key];
  };

  /* === Unified W8 <-> W10 Progress & FSRS-6 Bridge === */
  var UNIFIED_STORE_KEY = 'openu_quest_v12_unified_progress';
  var unifiedProgress = { xp: 0, streak: 1, completedTopics: {}, fsrsCards: {}, completedLabs: {} };

  function loadUnifiedProgress() {
    try {
      var raw = localStorage.getItem(UNIFIED_STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          unifiedProgress.xp = Number(parsed.xp) || 0;
          unifiedProgress.streak = Math.max(1, Number(parsed.streak) || 1);
          unifiedProgress.completedTopics = (parsed.completedTopics && typeof parsed.completedTopics === 'object') ? parsed.completedTopics : {};
          unifiedProgress.fsrsCards = (parsed.fsrsCards && typeof parsed.fsrsCards === 'object') ? parsed.fsrsCards : {};
          unifiedProgress.completedLabs = (parsed.completedLabs && typeof parsed.completedLabs === 'object') ? parsed.completedLabs : {};
        }
      }
    } catch (_e) { /* safe fallback when localStorage is restricted on about:blank/file */ }
  }

  function saveUnifiedProgress() {
    try {
      localStorage.setItem(UNIFIED_STORE_KEY, JSON.stringify(unifiedProgress));
    } catch (_e) { /* safe fallback when localStorage is restricted on about:blank/file */ }
  }

  function getUnifiedStats() {
    var w8St = (W8.Databases && typeof W8.Databases.getState === 'function') ? W8.Databases.getState() : null;
    var w10St = (W10.DatabasesAndGhostDuels && typeof W10.DatabasesAndGhostDuels.getState === 'function') ? W10.DatabasesAndGhostDuels.getState() : null;

    var w8Xp = Number((w8St && w8St.economy && w8St.economy.xp) || 0);
    var w10Xp = Number((w10St && ((w10St.profile && w10St.profile.totalXp) || (w10St.economy && w10St.economy.xp))) || 0);
    var xp = Math.max(unifiedProgress.xp, w8Xp, w10Xp);
    unifiedProgress.xp = xp;

    var streak = Math.max(
      unifiedProgress.streak,
      Number((w8St && w8St.economy && (w8St.economy.streakDays || w8St.economy.streak)) || 1),
      Number((w10St && ((w10St.profile && w10St.profile.streakDays) || (w10St.economy && w10St.economy.streak))) || 1)
    );
    unifiedProgress.streak = streak;

    /* Merge completed topics from W8, W10, and unifiedProgress */
    var mergedTopics = Object.assign({}, unifiedProgress.completedTopics);
    var w8Topics = w8St && w8St.progress && (w8St.progress.completedTopics || w8St.progress.topics || w8St.progress.completedSubchapters);
    if (Array.isArray(w8Topics)) {
      w8Topics.forEach(function (t) { if (t) mergedTopics[String(t)] = true; });
    } else if (w8Topics && typeof w8Topics === 'object') {
      Object.keys(w8Topics).forEach(function (k) { if (w8Topics[k]) mergedTopics[k] = true; });
    }
    var w10CourseTopics = w10St && w10St.progress && w10St.progress.courses && w10St.progress.courses['20594_os'] && w10St.progress.courses['20594_os'].topics;
    if (w10CourseTopics && typeof w10CourseTopics === 'object') {
      Object.keys(w10CourseTopics).forEach(function (k) { if (w10CourseTopics[k]) mergedTopics[k] = true; });
    }
    unifiedProgress.completedTopics = mergedTopics;

    /* Merge FSRS-6 due cards from W10 DB + OpenU.FSRS6 + unifiedProgress */
    var dueMap = Object.create(null);
    var now = Date.now();
    Object.keys(unifiedProgress.fsrsCards).forEach(function (k) {
      var c = unifiedProgress.fsrsCards[k];
      if (c && (!c.due || c.due <= now + 86400000)) dueMap[k] = c;
    });
    try {
      if (W10.DatabasesAndGhostDuels && typeof W10.DatabasesAndGhostDuels.getDueFsrs6Cards === 'function') {
        var d1 = W10.DatabasesAndGhostDuels.getDueFsrs6Cards() || [];
        d1.forEach(function (c, i) { dueMap[(c && (c.id || c.cardId)) || ('w10_' + i)] = c; });
      }
    } catch (_e) {}
    try {
      if (window.OpenU.FSRS6 && typeof window.OpenU.FSRS6.getDueCards === 'function') {
        var d2 = window.OpenU.FSRS6.getDueCards() || [];
        d2.forEach(function (c, i) { dueMap[(c && (c.id || c.cardId)) || ('fsrs_' + i)] = c; });
      }
    } catch (_e) {}

    return {
      xp: xp,
      streak: streak,
      completedTopics: mergedTopics,
      completedCount: Object.keys(mergedTopics).length,
      dueCards: Object.keys(dueMap).map(function (k) { return dueMap[k]; })
    };
  }

  function recordUnifiedActivity(opts) {
    opts = opts || {};
    var addXp = Number(opts.xp) || 0;
    if (addXp > 0) unifiedProgress.xp += addXp;
    if (opts.topicId) {
      unifiedProgress.completedTopics[String(opts.topicId)] = { completedAt: Date.now(), chapter: opts.chapter || parseInt(String(opts.topicId), 10) || 1 };
    }
    if (opts.labId) {
      unifiedProgress.completedLabs[String(opts.labId)] = true;
    }
    if (opts.fsrsCardId) {
      var rating = opts.correct === false ? 1 : 3;
      var cardObj = { id: String(opts.fsrsCardId), chapter: opts.chapter || 1, rating: rating, due: Date.now() + (rating === 1 ? 60000 : 3600000), updatedAt: Date.now() };
      unifiedProgress.fsrsCards[cardObj.id] = cardObj;
      try {
        if (W10.DatabasesAndGhostDuels && typeof W10.DatabasesAndGhostDuels.saveFsrs6Card === 'function') {
          W10.DatabasesAndGhostDuels.saveFsrs6Card(cardObj.id, cardObj);
        }
      } catch (e) { window.OpenU.__logError('sync.fsrs6Card', e); }
    }
    try {
      if (W10.DatabasesAndGhostDuels) {
        if (addXp > 0 && typeof W10.DatabasesAndGhostDuels.addXp === 'function') {
          W10.DatabasesAndGhostDuels.addXp(addXp);
        } else if (typeof W10.DatabasesAndGhostDuels.getState === 'function') {
          var s10 = W10.DatabasesAndGhostDuels.getState();
          if (s10 && s10.profile) s10.profile.totalXp = Math.max(Number(s10.profile.totalXp) || 0, unifiedProgress.xp);
        }
      }
    } catch (e) { window.OpenU.__logError('sync.w10Db', e); }
    saveUnifiedProgress();
    refreshXpBadge();
  }

  function installProgressBridge() {
    loadUnifiedProgress();
    if (W8.Databases && typeof W8.Databases.recordTopicCompleted === 'function' && !W8.Databases.__v12Bridged) {
      var origRec = W8.Databases.recordTopicCompleted.bind(W8.Databases);
      W8.Databases.recordTopicCompleted = function (nodeId, topicId, courseId) {
        var res = origRec(nodeId, topicId, courseId);
        var ch = parseInt(String(nodeId || '1'), 10) || 1;
        recordUnifiedActivity({ topicId: String(nodeId || topicId || '1.1'), xp: 25, chapter: ch, fsrsCardId: 'topic_' + String(nodeId || '1.1'), correct: true });
        return res;
      };
      W8.Databases.__v12Bridged = true;
    }
    if (Bus && typeof Bus.on === 'function') {
      Bus.on('topic:completed', function (p) {
        var tid = (p && (p.nodeId || p.subchapterId || p.topicId)) || currentActiveNode;
        recordUnifiedActivity({ topicId: tid, xp: (p && p.xp) || 25, chapter: parseInt(String(tid), 10) || 1, fsrsCardId: 'topic_' + tid, correct: true });
      });
      Bus.on('mcq:validated', function (p) {
        var ok = !!(p && p.correct);
        haptic(ok ? 'success' : 'error');
        var qid = (p && (p.id || p.questionId)) || ('q_' + Date.now());
        var ch = (p && Number(p.chapter)) || parseInt(String(currentActiveNode), 10) || 1;
        recordUnifiedActivity({ xp: ok ? 15 : 5, chapter: ch, fsrsCardId: 'mcq_' + qid, correct: ok });
      });
      Bus.on('lab:completed', function (p) {
        haptic('success');
        var lid = (p && p.id) || 'lab';
        recordUnifiedActivity({ labId: lid, xp: (p && p.xp) || 35, chapter: (p && p.chapter) || 2, fsrsCardId: 'lab_' + lid, correct: true });
      });
      Bus.on('xp:gained', function (p) {
        var amt = Number((p && (p.xp || p.amount)) || p || 0);
        if (amt > 0) recordUnifiedActivity({ xp: amt });
      });
      Bus.on('game:score', function (p) {
        haptic('medium');
        var amt = Number((p && p.xp) || 20);
        recordUnifiedActivity({ xp: amt, fsrsCardId: 'game_' + currentActiveNode, correct: true });
      });
    }
  }

  function stripInlineSpanTags(s) {
    if (typeof s !== 'string' || s.indexOf('<span') === -1) return s;
    return s.replace(/<span\b[^>]*>([\s\S]*?)<\/span>/gi, '$1');
  }

  function sanitizeSubchapterTitles(sub) {
    if (!sub || typeof sub !== 'object') return sub;
    if (Array.isArray(sub.topics)) {
      sub.topics.forEach(function (t) {
        if (t && typeof t.title === 'string') t.title = stripInlineSpanTags(t.title);
      });
    }
    return sub;
  }

  function indexDialogues(bundle) {
    if (!bundle) return;
    var subs = bundle.subchapters || (Array.isArray(bundle) ? bundle : []);
    if (Array.isArray(subs)) {
      subs.forEach(function (s) {
        if (s && s.subchapterId) {
          sanitizeSubchapterTitles(s);
          var k = String(s.subchapterId);
          if (!subchaptersIndex[k]) subchaptersOrder.push(k);
          subchaptersIndex[k] = s;
        }
      });
    } else if (subs && typeof subs === 'object') {
      Object.keys(subs).forEach(function (k) {
        sanitizeSubchapterTitles(subs[k]);
        if (!subchaptersIndex[k]) subchaptersOrder.push(k);
        subchaptersIndex[k] = subs[k];
      });
    }
  }

  /* === Lazy Feature Hydrators (Tier 1 On-Demand) === */
  async function ensureDialoguesForChapter(chNum) {
    var key = chNum <= 5 ? 'dialoguesCh1to5' : 'dialoguesCh6to10';
    var tasks = [
      window.OpenU.loadBundle(key),
      window.OpenU.loadBundle('simGuides'),
      window.OpenU.loadBundle('w10_04_activeDiscovery65')
    ];
    if (!decoded.castAtlas) tasks.push(window.OpenU.loadBundle('castAtlas'));
    var res = await Promise.all(tasks);
    if (res[0] && !initedFeatures[key]) {
      indexDialogues(res[0]);
      initedFeatures[key] = true;
    }
    if (res[1] && !initedFeatures.simGuides && W8.InteractiveSimsMaster) {
      try { W8.InteractiveSimsMaster.init({ maayanGuides: res[1] }); initedFeatures.simGuides = true; } catch (e) { window.OpenU.__logError('init.simGuides', e); }
    }
    if (res[2] && !initedFeatures.activeDiscovery && W10.ActiveDiscoveryWidget) {
      W10.ActiveDiscovery65 = res[2];
      try { W10.ActiveDiscoveryWidget.init({ activeDiscoveryBundle: res[2] }); initedFeatures.activeDiscovery = true; } catch (e) { window.OpenU.__logError('init.activeDiscovery', e); }
    }
    if (res[3] && !initedFeatures.castAtlas && W8.NanoBananaCastStudio) {
      window.__W8_03_ATLAS__ = res[3];
      try { await W8.NanoBananaCastStudio.init({ atlas: res[3] }); initedFeatures.castAtlas = true; } catch (e) { window.OpenU.__logError('init.castAtlas', e); }
    }
    if (!initedFeatures.clipsLib && W8.AnimatedVideoClipsStudio) {
      window.OpenU.loadBundle('clipsLib').then(function (cl) {
        if (cl && !initedFeatures.clipsLib) {
          try { W8.AnimatedVideoClipsStudio.init({ clipsLibrary: cl }); initedFeatures.clipsLib = true; } catch (e) { window.OpenU.__logError('init.clipsLib', e); }
        }
      });
    }
  }

  async function ensureQuestionsLoaded() {
    var res = await Promise.all([
      window.OpenU.loadBundle('questions36'),
      window.OpenU.loadBundle('w9_09_coach')
    ]);
    var q36 = res[0];
    var coach = res[1];
    if (q36 && !initedFeatures.questions36) {
      W8.MasterQuestionsBundle = q36;
      try { if (W8.PedagogyAndQuestions) W8.PedagogyAndQuestions.init({ bundle: q36, eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.pedagogy', e); }
      try { if (W9.RuntimeBugfixAndMCQPatch) W9.RuntimeBugfixAndMCQPatch.init({ eventBus: Bus, questionsBundle: q36 }); } catch (e) { window.OpenU.__logError('init.w9_01', e); }
      initedFeatures.questions36 = true;
    }
    if (coach && !initedFeatures.coach && W9.SmartCurriculumAndExamCoach) {
      try {
        W9.SmartCurriculumAndExamCoach.init({ eventBus: Bus, bundle: coach, questionsBank: (q36 && q36.osQuestionsBank) || [] });
        initedFeatures.coach = true;
      } catch (e) { window.OpenU.__logError('init.coach', e); }
    }
  }

  async function ensureCodeLabsLoaded() {
    var labs = await window.OpenU.loadBundle('w10_05_codingLabs24');
    if (labs && !initedFeatures.codeLabs && W10.TapToCodePosixXv6) {
      W10.CodingLabs24 = labs;
      try { W10.TapToCodePosixXv6.init({ eventBus: Bus, bundle: labs }); initedFeatures.codeLabs = true; } catch (e) { window.OpenU.__logError('init.codeLabs', e); }
    }
  }

  async function ensureVideosLoaded() {
    var mv = await window.OpenU.loadBundle('w9_07_microvideos');
    if (mv && !initedFeatures.microvideos && W9.MicroVideosFactoryV9) {
      try {
        if (W9.MicroVideosFactoryV9.loadBundle) W9.MicroVideosFactoryV9.loadBundle(mv);
        W9.MicroVideosFactoryV9.init({ eventBus: Bus, bundle: mv });
        initedFeatures.microvideos = true;
      } catch (e) { window.OpenU.__logError('init.microvideos', e); }
    }
  }

  async function ensureAudioVoicesLoaded() {
    var res = await Promise.all([
      window.OpenU.loadBundle('w10_5_naturalVoices40'),
      window.OpenU.loadBundle('w10_03_audioV10')
    ]);
    if (res[0] && !initedFeatures.naturalVoices && W10.StudioHumanVoicesV102) {
      W10.NaturalVoices40Bank = res[0];
      try { W10.StudioHumanVoicesV102.init({ humanVoicesBank: res[0] }); initedFeatures.naturalVoices = true; } catch (e) { window.OpenU.__logError('init.naturalVoices', e); }
    }
    if (res[1] && !initedFeatures.opusAudio && W10.OpusAudioPlayer) {
      try { W10.OpusAudioPlayer.init({ eventBus: Bus, catalog: res[1] }); initedFeatures.opusAudio = true; } catch (e) { window.OpenU.__logError('init.opusAudio', e); }
    }
  }

  function refreshXpBadge() {
    if (!stageXp) return;
    var st = getUnifiedStats();
    stageXp.textContent = '⚡ ' + st.xp + ' XP';
  }

  function stopAllSpeech() {
    try { if (W10.StudioHumanVoicesV102 && W10.StudioHumanVoicesV102.stop) W10.StudioHumanVoicesV102.stop(); } catch (_e) {}
    try { if (W9.StudioAudioAndVoices10x && W9.StudioAudioAndVoices10x.stopSpeaking) W9.StudioAudioAndVoices10x.stopSpeaking(); } catch (_e2) {}
    try { if (window.OpenU && window.OpenU.V16StudioVoice) window.OpenU.V16StudioVoice.stop(); if (window.speechSynthesis && window.speechSynthesis.cancel) window.speechSynthesis.cancel(); } catch (_e3) {}
  }

  function closeMoreSheet() {
    if (moreSheet) moreSheet.classList.remove('open');
    var mb = document.querySelector('#w8-quick-dock [data-dock="more"]');
    if (mb) mb.classList.remove('more-active');
  }

  function closeStage() {
    closeMoreSheet();
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch (e) { window.OpenU.__logError('closeStage.cleanup', e); }
      activeCleanup = null;
    }
    stageBody.querySelectorAll('video').forEach(function (v) {
      try { v.pause(); v.removeAttribute('src'); v.load(); } catch (_e) {}
    });
    stageBody.innerHTML = '';
    overlay.classList.remove('open');
    stopAllSpeech();
    window.OpenU.resumeBackground();
  }

  function formatSafeTitleHtml(raw) {
    var s = String(raw || 'OpenU Quest 20594');
    var placeholders = [];
    s = s.replace(/<span\s+dir="ltr"[^>]*>([\s\S]*?)<\/span>/gi, function (_m, inner) {
      var idx = placeholders.length;
      placeholders.push(inner.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
      return '___LTR_' + idx + '___';
    });
    s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    for (var i = 0; i < placeholders.length; i++) {
      s = s.replace('___LTR_' + i + '___', '<span dir="ltr" style="unicode-bidi:isolate;">' + placeholders[i] + '</span>');
    }
    return s;
  }

  var stageRenderSeq = 0;
  function openStage(title, mountFn, cleanupFn) {
    closeStage();
    stageRenderSeq++;
    var mySeq = stageRenderSeq;
    stageTitle.innerHTML = formatSafeTitleHtml(title);
    refreshXpBadge();
    overlay.classList.add('open');
    window.OpenU.pauseBackground();
    stageBody.scrollTop = 0;
    stageBody.innerHTML = '<div class="v12-loading-box"><div style="font-size:28px;">⚡</div><div style="font-weight:800;margin-top:6px;">טוען תוכן במהירות...</div></div>';
    activeCleanup = cleanupFn || null;

    /* Yield 1 animation frame so tap-to-paint latency stays <16ms */
    requestAnimationFrame(function () {
      if (mySeq !== stageRenderSeq) return;
      try {
        var ret = mountFn(stageBody, function () { return mySeq === stageRenderSeq; });
        if (ret && typeof ret.then === 'function') {
          ret.catch(function (err) {
            window.OpenU.__logError('openStage.async', err);
            if (mySeq === stageRenderSeq) {
              stageBody.innerHTML = '<div class="v12-loading-box"><h3>שחזור מסך אוטומטי</h3><p>ניתן לחזור למפה ולבחור שלב אחר.</p></div>';
            }
          });
        }
      } catch (e) {
        window.OpenU.__logError('openStage.sync', e);
        stageBody.innerHTML = '<div class="v12-loading-box"><h3>שחזור מסך אוטומטי</h3><p>ניתן לחזור למפה ולבחור שלב אחר.</p></div>';
      }
    });
  }

  function openCodeLabs(initialChapter) {
    openStage('מעבדות קוד C / POSIX / xv6 (24 אתגרים)', async function (el, isCurrent) {
      await ensureCodeLabsLoaded();
      if (!isCurrent()) return;
      el.innerHTML = '';
      if (W10.TapToCodePosixXv6 && typeof W10.TapToCodePosixXv6.mount === 'function') {
        W10.TapToCodePosixXv6.mount(el, {
          bundle: decoded.w10_05_codingLabs24,
          chapterId: initialChapter || undefined,
          onComplete: function (ev) {
            recordUnifiedActivity({ labId: (ev && ev.id) || 'lab', xp: 35, chapter: (ev && ev.chapter) || initialChapter || 2, fsrsCardId: 'lab_' + ((ev && ev.id) || '1'), correct: true });
          }
        });
      }
    }, function () {
      if (W10.TapToCodePosixXv6 && typeof W10.TapToCodePosixXv6.cleanup === 'function') W10.TapToCodePosixXv6.cleanup();
    });
  }

  function openExamsHub(opts) {
    opts = opts || {};
    var title = opts.title || 'שאלות אמריקאיות (258) ו-36 מועדי בחינות';
    openStage(title, async function (el, isCurrent) {
      await ensureQuestionsLoaded();
      if (!isCurrent()) return;
      el.innerHTML = '';
      if (W9.RuntimeBugfixAndMCQPatch && typeof W9.RuntimeBugfixAndMCQPatch.mount === 'function') {
        W9.RuntimeBugfixAndMCQPatch.mount(el, {
          mode: opts.mode || 'practice',
          chapterId: opts.chapterId,
          subchapterId: opts.subchapterId || currentActiveNode,
          courseId: '20594',
          initialTab: opts.initialTab || 'mcqs'
        });
      }
    }, function () {
      if (W9.RuntimeBugfixAndMCQPatch && typeof W9.RuntimeBugfixAndMCQPatch.cleanup === 'function') {
        W9.RuntimeBugfixAndMCQPatch.cleanup();
      }
    });
  }

  function openVideosHub() {
    var innerCleanup = null;
    openStage('מיקרו-אנימציות אינטראקטיביות — 304 הדמיות Canvas 2D', function (el, isCurrent) {
      el.innerHTML = '<div id="v11-videos-slot"><div class="v12-loading-box">טוען 304 מיקרו-אנימציות Canvas 2D...</div></div>';
      var slot = el.querySelector('#v11-videos-slot');
      (async function () {
        await ensureVideosLoaded();
        if (!isCurrent()) return;
        slot.innerHTML = '';
        if (W9.MicroVideosFactoryV9 && typeof W9.MicroVideosFactoryV9.mount === 'function') {
          W9.MicroVideosFactoryV9.mount(slot, { mode: 'reels', subchapterId: currentActiveNode });
          innerCleanup = function () { if (W9.MicroVideosFactoryV9.cleanup) W9.MicroVideosFactoryV9.cleanup(); };
        }
      })();
    }, function () {
      if (typeof innerCleanup === 'function') { try { innerCleanup(); } catch (_e) {} innerCleanup = null; }
    });
  }

  function openAudioHub() {
    var innerCleanup = null;
    openStage('אולפן 40 הקולות הטבעיים (1.0x) ומיקסר השמע', function (el, isCurrent) {
      var nativeBadge = (window.OpenUNative && typeof window.OpenUNative.isTtsReady === 'function' && window.OpenUNative.isTtsReady())
        ? '🟢 מנוע דיבור עברי מובנה באנדרואיד (Android Native TTS) פעיל בנוסף ל-40 הקולות האנושיים!'
        : '🎙️ 40 קולות טבעיים מוטמעים (1.0x אופליין) + תמיכה ב-Gemini Flash TTS אופציונלי';

      el.innerHTML =
        '<div style="max-width:720px;margin:0 auto 10px;padding:9px 14px;border-radius:12px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-size:12.5px;font-weight:700;text-align:center;">' + nativeBadge + '</div>' +
        '<div class="v11-tabs" role="tablist">' +
          '<button type="button" class="v11-tab-btn active" data-atab="v105">🎙️ אולפן 40 הקולות הטבעיים (v10.5)</button>' +
          '<button type="button" class="v11-tab-btn" data-atab="mixer">🎛️ מיקסר, מנגינות ומילון הגייה</button>' +
        '</div>' +
        '<div id="v11-audio-slot"></div>';

      var slot = el.querySelector('#v11-audio-slot');
      async function showTab(tab) {
        if (typeof innerCleanup === 'function') { try { innerCleanup(); } catch (_e) {} innerCleanup = null; }
        slot.innerHTML = '';
        el.querySelectorAll('[data-atab]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-atab') === tab); });
        if (tab === 'v105') {
          slot.innerHTML = '<div class="v12-loading-box">טוען אולפן 40 קולות טבעיים...</div>';
          await ensureAudioVoicesLoaded();
          if (!isCurrent()) return;
          slot.innerHTML = '';
          if (W10.StudioHumanVoicesV102 && typeof W10.StudioHumanVoicesV102.mount === 'function') {
            W10.StudioHumanVoicesV102.mount(slot);
            innerCleanup = function () { if (W10.StudioHumanVoicesV102.cleanup) W10.StudioHumanVoicesV102.cleanup(); };
          }
        } else if (W9.StudioAudioAndVoices10x && typeof W9.StudioAudioAndVoices10x.mount === 'function') {
          W9.StudioAudioAndVoices10x.mount(slot, {});
          innerCleanup = function () {
            if (W9.StudioAudioAndVoices10x.cleanup) W9.StudioAudioAndVoices10x.cleanup();
            if (W9.StudioAudioAndVoices10x.stopSpeaking) W9.StudioAudioAndVoices10x.stopSpeaking();
          };
        }
      }
      el.querySelectorAll('[data-atab]').forEach(function (b) {
        b.addEventListener('click', function () { showTab(b.getAttribute('data-atab')); });
      });
      showTab('v105');
    }, function () {
      if (typeof innerCleanup === 'function') { try { innerCleanup(); } catch (_e) {} innerCleanup = null; }
    });
  }

  function openCoachHub() {
    var innerCleanup = null;
    openStage('מאמן בחינות FSRS-6 ובוחן שאלות פתוחות — 20594', function (el, isCurrent) {
      el.innerHTML =
        '<div class="v11-tabs" role="tablist">' +
          '<button type="button" class="v11-tab-btn active" data-ctab="coach">🎯 מאמן בחינות ותוכנית לימודים</button>' +
          '<button type="button" class="v11-tab-btn" data-ctab="oral">🤖 בוחן פתוח / בעל-פה (אופליין + AI אופציונלי)</button>' +
        '</div>' +
        '<div id="v11-coach-slot"></div>';

      var slot = el.querySelector('#v11-coach-slot');
      async function showTab(tab) {
        if (typeof innerCleanup === 'function') { try { innerCleanup(); } catch (_e) {} innerCleanup = null; }
        slot.innerHTML = '';
        el.querySelectorAll('[data-ctab]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-ctab') === tab); });
        if (tab === 'coach') {
          slot.innerHTML = '<div class="v12-loading-box">טוען מאמן בחינות ותוכנית לימודים...</div>';
          await ensureQuestionsLoaded();
          if (!isCurrent()) return;
          slot.innerHTML = '';
          if (W9.SmartCurriculumAndExamCoach && typeof W9.SmartCurriculumAndExamCoach.mount === 'function') {
            W9.SmartCurriculumAndExamCoach.mount(slot, { courseId: '20594' });
            innerCleanup = function () { if (W9.SmartCurriculumAndExamCoach.cleanup) W9.SmartCurriculumAndExamCoach.cleanup(); };
          }
        } else if (tab === 'oral' && W10.OptInCloudAI && typeof W10.OptInCloudAI.mount === 'function') {
          W10.OptInCloudAI.mount(slot, { courseId: '20594', subchapterId: currentActiveNode });
          innerCleanup = function () { if (W10.OptInCloudAI.cleanup) W10.OptInCloudAI.cleanup(); };
        }
      }
      el.querySelectorAll('[data-ctab]').forEach(function (b) {
        b.addEventListener('click', function () { showTab(b.getAttribute('data-ctab')); });
      });
      showTab('coach');
    }, function () {
      if (typeof innerCleanup === 'function') { try { innerCleanup(); } catch (_e) {} innerCleanup = null; }
    });
  }

  function openLeagueDashboard() {
    openStage('🏆 ליגה שבועית, מפת שליטה FSRS-6 ודו-קרב Ghost', function (el) {
      var uStats = getUnifiedStats();
      var db = W10.DatabasesAndGhostDuels || W8.Databases;
      var xp = uStats.xp;
      var streak = uStats.streak;
      var completedCount = uStats.completedCount;
      var dueCards = uStats.dueCards;
      var heatmap = (db && typeof db.getMasteryHeatmap === 'function') ? db.getMasteryHeatmap() : [];
      var leaderboard = (db && typeof db.getLeaderboard === 'function') ? db.getLeaderboard() : [];
      var ghosts = (db && typeof db.getGhostOpponents === 'function') ? db.getGhostOpponents() : [];

      var heatByCh = Object.create(null);
      if (Array.isArray(heatmap)) {
        heatmap.forEach(function (h) { if (h && h.chapter) heatByCh[Number(h.chapter)] = Number(h.masteryPct || h.mastery || 0); });
      } else if (heatmap && typeof heatmap === 'object') {
        Object.keys(heatmap).forEach(function (k) {
          var n = parseInt(k.replace(/\D/g, ''), 10);
          if (n) heatByCh[n] = Number(heatmap[k].masteryPct || heatmap[k].mastery || heatmap[k] || 0);
        });
      }
      /* Enrich chapter mastery heatmap from unified completed topics */
      Object.keys(uStats.completedTopics).forEach(function (tid) {
        var ch = parseInt(String(tid), 10);
        if (ch >= 1 && ch <= 10) heatByCh[ch] = Math.min(100, (heatByCh[ch] || 0) + 18);
      });

      var lbRows = (Array.isArray(leaderboard) && leaderboard.length ? leaderboard : [
        { rank: 1, nameHe: 'נועה מ. (או"פ ת"א)', xp: Math.max(xp + 420, 1280), tier: 'יהלום' },
        { rank: 2, nameHe: 'עומר ר. (מדמ"ח)', xp: Math.max(xp + 180, 940), tier: 'אמרלד' },
        { rank: 3, nameHe: 'אתה (סטודנט 20594)', xp: xp, isMe: true, tier: 'ליגת קרנל' },
        { rank: 4, nameHe: 'דניאל כ.', xp: Math.max(0, xp - 90), tier: 'זהב' }
      ]).map(function (r) {
        if (r && (r.isMe || r.isCurrentUser)) return Object.assign({}, r, { xp: xp });
        return r;
      }).slice(0, 8);

      el.innerHTML =
        '<div style="max-width:820px;margin:0 auto;">' +
          '<div class="v11-kpi-grid">' +
            '<div class="v11-kpi-card"><div class="v11-kpi-val" id="v12-kpi-xp" style="color:#2563eb;">⚡ ' + xp + '</div><div class="v11-kpi-lbl">סה"כ נקודות XP</div></div>' +
            '<div class="v11-kpi-card"><div class="v11-kpi-val" style="color:#ea580c;">🔥 ' + streak + '</div><div class="v11-kpi-lbl">ימי רצף למידה</div></div>' +
            '<div class="v11-kpi-card"><div class="v11-kpi-val" id="v12-kpi-completed" style="color:#059669;">' + completedCount + '/61</div><div class="v11-kpi-lbl">יחידות שהושלמו</div></div>' +
            '<div class="v11-kpi-card"><div class="v11-kpi-val" id="v12-kpi-due" style="color:#7c3aed;">🧠 ' + dueCards.length + '</div><div class="v11-kpi-lbl">כרטיסיות FSRS-6 לחזרה</div></div>' +
          '</div>' +

          '<div class="v11-drawer-panel">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
              '<h3 style="margin:0;font-size:16px;font-weight:900;">🗺️ מפת שליטה ב-10 פרקי הקורס (FSRS-6)</h3>' +
              '<button type="button" id="v11-start-fsrs-btn" class="v11-pill-btn active">🧠 התחל תרגול חכם</button>' +
            '</div>' +
            '<div class="v11-heat-grid">' +
              CHAPTER_META.map(function (c) {
                var pct = Math.max(0, Math.min(100, Math.round(heatByCh[c.num] || 0)));
                return '<button type="button" class="v11-heat-cell" data-jump-node="' + c.firstNode + '">' +
                  '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;">' +
                    '<span style="color:#2563eb;">פרק ' + c.num + '</span><span>' + pct + '%</span>' +
                  '</div>' +
                  '<div style="font-size:12px;color:#334155;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(c.title) + '</div>' +
                  '<div class="v11-bar-bg"><div class="v11-bar-fill" style="width:' + Math.max(4, pct) + '%;"></div></div>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="v11-drawer-panel">' +
            '<h3 style="margin:0 0 10px;font-size:16px;font-weight:900;">🏆 טבלת הליגה השבועית (100% אופליין + סנכרון אופציונלי)</h3>' +
            lbRows.map(function (r, idx) {
              var isMe = !!(r.isMe || r.isCurrentUser);
              var name = r.nameHe || r.displayName || r.name || ('סטודנט #' + (idx + 1));
              return '<div class="v11-lb-row' + (isMe ? ' me' : '') + '">' +
                '<span>' + (idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '#' + (idx + 1)) + ' ' + escHtml(name) + '</span>' +
                '<span style="color:#1d4ed8;font-weight:900;">' + (r.xp || 0) + ' XP</span>' +
              '</div>';
            }).join('') +
          '</div>' +

          '<div class="v11-drawer-panel">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
              '<div>' +
                '<h3 style="margin:0;font-size:16px;font-weight:900;">👻 דו-קרב Ghost Replay (' + (Array.isArray(ghosts) ? ghosts.length : 0) + ' יריבים מוכנים)</h3>' +
                '<div style="font-size:12.5px;color:#475569;margin-top:2px;">התחרה מול שיאי ריצה מוקלטים במבחני 20594 ללא צורך בחיבור רשת.</div>' +
              '</div>' +
              '<button type="button" id="v11-ghost-duel-btn" class="v11-pill-btn active">⚔️ צא לדו-קרב שאלות</button>' +
            '</div>' +
          '</div>' +

          '<div class="v11-drawer-panel" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">' +
            '<div style="font-size:13px;font-weight:700;color:#334155;">💾 גיבוי ושיתוף התקדמות (JSON מאומת):</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" id="v11-export-btn" class="v11-pill-btn">📤 שתף / ייצא גיבוי</button>' +
              '<span id="v11-export-msg" style="font-size:12px;color:#059669;font-weight:700;align-self:center;"></span>' +
            '</div>' +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-jump-node]').forEach(function (btn) {
        btn.addEventListener('click', function () { openNode(btn.getAttribute('data-jump-node')); });
      });
      var fsrsBtn = el.querySelector('#v11-start-fsrs-btn');
      if (fsrsBtn) fsrsBtn.addEventListener('click', function () { openCoachHub(); });
      var ghostBtn = el.querySelector('#v11-ghost-duel-btn');
      if (ghostBtn) ghostBtn.addEventListener('click', function () {
        openExamsHub({ title: '⚔️ דו-קרב שאלות Ghost — מערכות הפעלה 20594', mode: 'practice', initialTab: 'mcqs' });
      });
      var expBtn = el.querySelector('#v11-export-btn');
      if (expBtn) expBtn.addEventListener('click', function () {
        var snapStr = JSON.stringify({ version: '15.0.0-FINAL-VERIFIED', unifiedProgress: unifiedProgress }, null, 2);
        var msgEl = el.querySelector('#v11-export-msg');
        if (window.OpenUNative && typeof window.OpenUNative.shareText === 'function') {
          window.OpenUNative.shareText('גיבוי התקדמות OpenU Quest 20594', snapStr);
          if (msgEl) msgEl.textContent = '✓ נפתח תפריט השיתוף של אנדרואיד!';
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snapStr).then(function () {
            if (msgEl) msgEl.textContent = '✓ הגיבוי הועתק ללוח!';
          }).catch(function () {});
        } else {
          if (msgEl) msgEl.textContent = '✓ גיבוי מוכן (' + snapStr.length + ' תווים)';
        }
      });
    });
  }

  var isOpeningNode = false;
  function openNode(nodeId) {
    if (isOpeningNode) return;
    isOpeningNode = true;
    try {
      var id = String(nodeId || '1.1').trim();
      currentActiveNode = id;
      haptic('light');
      var chMatch = id.match(/^(\d+)/);
      var chNum = chMatch ? Math.max(1, Math.min(10, parseInt(chMatch[1], 10))) : 1;
      if (W8.DynamicWorldBackdrop && typeof W8.DynamicWorldBackdrop.setChapter === 'function') {
        try { W8.DynamicWorldBackdrop.setChapter(chNum); } catch (e) { window.OpenU.__logError('backdrop.setChapter', e); }
      }
      if (/^(\d+)\.[EM]$/i.test(id)) {
        openExamsHub({ title: 'זירת שאלות ובחינות — פרק ' + chNum, mode: 'exam_node', chapterId: chNum, subchapterId: id, initialTab: 'mcqs' });
        return;
      }
      if (/^(\d+)\.F$/i.test(id) || /^G(\d+)$/i.test(id)) {
        var gid = 'G' + String(chNum).padStart(2, '0');
        var eng = chNum <= 5 ? W8.FlagshipGamesCh1to5 : W8.FlagshipGamesCh6to10;
        openStage('משחק סיום פרק ' + chNum, function (el) {
          el.innerHTML = '';
          if (eng && typeof eng.mount === 'function') eng.mount(el, { gameId: gid, chapterNumber: chNum });
        }, function () {
          if (eng && typeof eng.cleanup === 'function') eng.cleanup();
        });
        return;
      }

      openStage('תת-פרק ' + id, async function (el, isCurrent) {
        await ensureDialoguesForChapter(chNum);
        if (!isCurrent()) return;
        var sub = subchaptersIndex[id] || subchaptersIndex['1.1'];
        if (sub && sub.title) stageTitle.innerHTML = formatSafeTitleHtml(sub.title);
        el.innerHTML = '';

        var adPrompt = (W10.ActiveDiscoveryWidget && typeof W10.ActiveDiscoveryWidget.getPromptForSubchapter === 'function')
          ? W10.ActiveDiscoveryWidget.getPromptForSubchapter(id) : null;
        var hasCodeLab = (chNum === 2 || chNum === 4 || chNum === 10);
        var chMeta = CHAPTER_META[chNum - 1];

        var stripWrap = document.createElement('div');
        stripWrap.innerHTML =
          '<div class="v11-action-strip">' +
            (adPrompt ? '<button type="button" class="v11-pill-btn" data-strip="ad">🔮 גילוי אקטיבי (15 שניות)</button>' : '') +
            '<button type="button" class="v11-pill-btn" data-strip="voice">🎙️ תקציר קולי 1.0x</button>' +
            (hasCodeLab ? '<button type="button" class="v11-pill-btn code-pill" data-strip="codelab">💻 מעבדת קוד פרק ' + chNum + '</button>' : '') +
          '</div>' +
          '<div id="v11-lesson-drawer" class="v11-drawer-panel" style="display:none;"></div>';
        el.appendChild(stripWrap);

        var drawer = stripWrap.querySelector('#v11-lesson-drawer');
        var openStripMode = null;

        stripWrap.querySelectorAll('[data-strip]').forEach(function (btn) {
          btn.addEventListener('click', async function () {
            var mode = btn.getAttribute('data-strip');
            if (mode === 'codelab') { openCodeLabs(chNum); return; }
            if (mode === 'voice') {
              await ensureAudioVoicesLoaded();
              if (W10.StudioHumanVoicesV102) W10.StudioHumanVoicesV102.playChapterIntro(chNum);
              haptic('light');
              return;
            }
            if (openStripMode === mode) {
              openStripMode = null;
              drawer.querySelectorAll('video').forEach(function (v) { try { v.pause(); } catch (_e) {} });
              drawer.style.display = 'none';
              drawer.innerHTML = '';
              btn.classList.remove('active');
              return;
            }
            openStripMode = mode;
            stripWrap.querySelectorAll('[data-strip]').forEach(function (b) { b.classList.toggle('active', b === btn); });
            drawer.style.display = 'block';
            drawer.innerHTML = '';
            if (mode === 'ad' && W10.ActiveDiscoveryWidget) {
              W10.ActiveDiscoveryWidget.mount(drawer, {
                subchapterId: id,
                prompt: adPrompt,
                onAnswer: function (ok) {
                  recordUnifiedActivity({ xp: ok ? 15 : 5, chapter: chNum, fsrsCardId: 'ad_' + id, correct: !!ok });
                }
              });
            }
          });
        });

        var feedHost = document.createElement('div');
        el.appendChild(feedHost);
        if (W8.DialogueFeedPlayer && typeof W8.DialogueFeedPlayer.mount === 'function') {
          var inst = W8.DialogueFeedPlayer.mount(feedHost, {
            subchapter: sub,
            subchapterId: id,
            onTopicComplete: function (ev) {
              if (W8.Databases && typeof W8.Databases.recordTopicCompleted === 'function') {
                W8.Databases.recordTopicCompleted(id, (ev && ev.topicId) || ('sub_' + id), '20594');
              } else {
                recordUnifiedActivity({ topicId: id, xp: 25, chapter: chNum, fsrsCardId: 'topic_' + id, correct: true });
              }
              haptic('success');
              refreshXpBadge();
            },
            onExit: function () { closeStage(); }
          });
          activeCleanup = function () {
            if (W10.ActiveDiscoveryWidget && W10.ActiveDiscoveryWidget.cleanup) try { W10.ActiveDiscoveryWidget.cleanup(); } catch (_e) {}
            if (inst && typeof inst.cleanup === 'function') inst.cleanup();
          };
        }
      });
    } finally {
      isOpeningNode = false;
    }
  }

  /* Android System Back Button / Predictive Back Handler */
  window.OpenU.handleNativeBack = function () {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
        return true;
      }
    } catch (_e) {}
    if (moreSheet && moreSheet.classList.contains('open')) {
      closeMoreSheet();
      return true;
    }
    try {
      var openDrawerEl = document.querySelector('.ou-w9-settings-drawer.open, #ou-w9-settings-drawer.open');
      if (openDrawerEl && W9.SettingsAndModesHub && typeof W9.SettingsAndModesHub.closeDrawer === 'function') {
        W9.SettingsAndModesHub.closeDrawer();
        return true;
      }
    } catch (_e2) {}
    if (overlay && overlay.classList.contains('open')) {
      closeStage();
      return true;
    }
    return false;
  };

  window.OpenU.openNode = openNode;
  window.OpenU.closeStage = closeStage;

  async function loadCompressedModulesIfNeeded() {
    if (window.__OPENU_MODULAR__) return; /* Already loaded via <script defer src="./app/all_modules_v12.js"> */
    var el = document.getElementById('w10-compressed-modules');
    if (!el) return;
    var b64 = (el.textContent || '').trim();
    if (!b64) return;
    var bytes = b64ToBytes(b64);
    el.textContent = '';
    if (el.parentNode) el.parentNode.removeChild(el);
    var ds = new DecompressionStream('gzip');
    var jsText = await new Response(new Blob([bytes]).stream().pipeThrough(ds)).text();
    var s = document.createElement('script');
    s.type = 'text/javascript';
    s.textContent = jsText;
    document.head.appendChild(s);
  }

  function handleDockAction(act) {
    haptic('light');
    if (act === 'more') {
      if (moreSheet) {
        var open = moreSheet.classList.toggle('open');
        var mb = document.querySelector('#w8-quick-dock [data-dock="more"]');
        if (mb) mb.classList.toggle('more-active', open);
      }
      return;
    }
    closeMoreSheet();
    if (act === 'continue') openNode(currentActiveNode || '1.1');
    else if (act === 'codelabs') openCodeLabs();
    else if (act === 'coach') openCoachHub();
    else if (act === 'exams') openExamsHub();
    else if (act === 'videos') openVideosHub();
    else if (act === 'audio') openAudioHub();
    else if (act === 'settings') {
      if (W9.SettingsAndModesHub && W9.SettingsAndModesHub.openDrawer) W9.SettingsAndModesHub.openDrawer();
      else openStage('הגדרות', function (el) { el.innerHTML = ''; if (W9.SettingsAndModesHub) W9.SettingsAndModesHub.mount(el, { inline: true }); });
    }
    else if (act === 'league') openLeagueDashboard();
  }

  async function bootstrap() {
    try {
      setBootProgress(15, 'טוען מנוע ליבה v12.0 TURBO...');
      await loadCompressedModulesIfNeeded();

      setBootProgress(40, 'טוען מאגרי אתחול מהירים (Tier 0)...');
      await Promise.all(TIER0_KEYS.map(function (k) { return window.OpenU.loadBundle(k); }));

      window.OpenU_W9_04_ATLAS = decoded.w9_04_cast91;
      W9.PolishedDialoguesBundle = decoded.w9_03_dialogues;

      setBootProgress(68, 'מאתחל ממשק ומפת 91 השלבים...');
      if (W9.SettingsAndModesHub && typeof W9.SettingsAndModesHub.init === 'function') {
        try { W9.SettingsAndModesHub.init({ eventBus: Bus, schema: decoded.w9_06_settings }); } catch (e) { window.OpenU.__logError('init.settings', e); }
      }
      if (W8.Databases) {
        try { W8.Databases.init({ eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.w8db', e); }
      }
      if (W10.DatabasesAndGhostDuels && typeof W10.DatabasesAndGhostDuels.init === 'function') {
        try { W10.DatabasesAndGhostDuels.init({ eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.w10db', e); }
      }
      if (W10.FSRS6Engine && typeof W10.FSRS6Engine.loadOrMigrateState === 'function') {
        try { W10.FSRS6Engine.loadOrMigrateState(); } catch (e) { window.OpenU.__logError('init.fsrs6', e); }
      }
      installProgressBridge();

      if (W8.AudioVoiceAndMusic) {
        try { W8.AudioVoiceAndMusic.init({ eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.w8audio', e); }
      }
      if (W8.DynamicWorldBackdrop) {
        try {
          W8.DynamicWorldBackdrop.init({ atlas: { entries: {}, chapters: {} } });
          if (typeof W8.DynamicWorldBackdrop.mount === 'function' && backdropRoot) {
            W8.DynamicWorldBackdrop.mount(backdropRoot, { chapterNumber: 1, mode: 'day' });
          }
        } catch (e) { window.OpenU.__logError('init.backdrop', e); }
      }
      if (W8.FlagshipGamesCh1to5) { try { W8.FlagshipGamesCh1to5.init({ eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.games1to5', e); } }
      if (W8.FlagshipGamesCh6to10) { try { W8.FlagshipGamesCh6to10.init({ eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.games6to10', e); } }
      if (W8.DialogueFeedPlayer) { try { W8.DialogueFeedPlayer.init({ eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.dialogueFeed', e); } }

      if (W9.AcademicAccuracyAuditor && typeof W9.AcademicAccuracyAuditor.init === 'function') {
        try { W9.AcademicAccuracyAuditor.init({ eventBus: Bus, bundle: decoded.w9_02_patches }); } catch (e) { window.OpenU.__logError('init.w9_02', e); }
      }
      if (W9.DialogueFlowAndPronunciation && typeof W9.DialogueFlowAndPronunciation.init === 'function') {
        try { W9.DialogueFlowAndPronunciation.init({ eventBus: Bus, bundle: decoded.w9_03_dialogues }); } catch (e) { window.OpenU.__logError('init.w9_03', e); }
      }
      if (W9.CastBubblesAndUnitButtons && typeof W9.CastBubblesAndUnitButtons.init === 'function') {
        try { W9.CastBubblesAndUnitButtons.init({ w9Atlas: decoded.w9_04_cast91, EventBus: Bus, eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.w9_04', e); }
      }
      if (W9.StudioAudioAndVoices10x && typeof W9.StudioAudioAndVoices10x.init === 'function') {
        try { W9.StudioAudioAndVoices10x.init({ eventBus: Bus, bundle: decoded.w9_05_audio }); } catch (e) { window.OpenU.__logError('init.w9_05', e); }
      }
      if (W10.OptInCloudAI && typeof W10.OptInCloudAI.init === 'function') {
        try { W10.OptInCloudAI.init({ eventBus: Bus }); } catch (e) { window.OpenU.__logError('init.cloudAI', e); }
      }

      if (W8.CoreShellAndMap) {
        try {
          W8.CoreShellAndMap.init({ courseId: '20594', activeNodeId: '1.1', stats: {} });
          W8.CoreShellAndMap.mount(mapRoot, {});
        } catch (e) { window.OpenU.__logError('mount.coreShell', e); }
      }
      if (W9.PathWorldsAndSimPolish && typeof W9.PathWorldsAndSimPolish.mount === 'function') {
        try { W9.PathWorldsAndSimPolish.mount(document.body, {}); } catch (e) { window.OpenU.__logError('mount.pathWorlds', e); }
      }
      if (W9.SettingsAndModesHub && typeof W9.SettingsAndModesHub.mount === 'function' && settingsSlot) {
        try { W9.SettingsAndModesHub.mount(settingsSlot, { showQuickDock: false }); } catch (e) { window.OpenU.__logError('mount.settings', e); }
      }
      if (W10.UltraPolishAnimationsAndGames && typeof W10.UltraPolishAnimationsAndGames.init === 'function') {
        try {
          W10.UltraPolishAnimationsAndGames.init({ eventBus: Bus });
          if (typeof W10.UltraPolishAnimationsAndGames.mount === 'function') {
            W10.UltraPolishAnimationsAndGames.mount(document.body, {});
          }
        } catch (e) { window.OpenU.__logError('mount.ultraPolish', e); }
      }

      Bus.on('node:open', function (p) {
        openNode((p && (p.nodeId || p.subchapterId || p.id)) || (typeof p === 'string' ? p : '1.1'));
      });

      if (mapRoot) {
        mapRoot.addEventListener('click', function (ev) {
          closeMoreSheet();
          if (ev.target && ev.target.closest && ev.target.closest('.w8-node-btn, .w8-preview-link, .w8-node-preview-btn, a')) return;
          var anchor = ev.target && ev.target.closest ? ev.target.closest('.w8-node-anchor[data-node-id]') : null;
          if (anchor) {
            var nid = anchor.getAttribute('data-node-id');
            if (nid) openNode(nid);
          }
        });
      }
      closeBtn.addEventListener('click', closeStage);

      var dockEl = document.getElementById('w8-quick-dock');
      if (dockEl) {
        dockEl.addEventListener('click', function (e) {
          var btn = e.target && e.target.closest ? e.target.closest('button[data-dock]') : null;
          if (btn) handleDockAction(btn.getAttribute('data-dock'));
        });
      }
      if (moreSheet) {
        moreSheet.addEventListener('click', function (e) {
          var btn = e.target && e.target.closest ? e.target.closest('button[data-dock]') : null;
          if (btn) handleDockAction(btn.getAttribute('data-dock'));
        });
      }

      W10.FinalRelease20594 = {
        version: '15.0.0-FINAL-VERIFIED',
        zeroLocalModels: true,
        lazyTiering: true,
        tier0Bundles: TIER0_KEYS.length,
        totalActiveBundles: 18,
        modulesCount: 28,
        kineticVideosCount: 10,
        naturalVoicesCount: 40,
        nativeAndroid: !!(window.OpenUNative)
      };
      W11.UnifiedApp = W10.FinalRelease20594;

      if (window.__OPENU_MODULAR__ && 'serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      }

      setBootProgress(100, 'מוכן ללמידה במהירות 60FPS!');
      console.log('[OpenU Boot] READY v12.0 TURBO tier0=' + TIER0_KEYS.length + ' nodes=' + document.querySelectorAll('.w8-node-anchor').length + ' bootErrors=' + window.OpenU.__bootErrors.length);
      splash.classList.add('hidden');
    } catch (err) {
      window.OpenU.__logError('bootstrap.fatal', err);
      setBootProgress(100, 'שגיאת טעינה: ' + (err && err.message ? err.message : String(err)));
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrap);
  else bootstrap();
})();


/* === v17.0 FINAL VERIFIED: Stage Footer API + Async Visual/Voice Asset Hydration === */
(function () {
  'use strict';
  window.OpenU = window.OpenU || {};
  window.OpenU.VERSION = '15.0.0-FINAL-VERIFIED';
  var W8 = window.OpenU.Wave8 = window.OpenU.Wave8 || {};

  function getFooter() {
    var f = document.getElementById('w8-stage-footer');
    if (!f) {
      var ov = document.getElementById('w8-stage-overlay');
      if (ov) {
        f = document.createElement('footer');
        f.id = 'w8-stage-footer';
        f.hidden = true;
        ov.appendChild(f);
      }
    }
    return f;
  }

  window.OpenU.setStageFooter = function (nodeOrHtml) {
    var f = getFooter();
    if (!f) return null;
    f.innerHTML = '';
    if (typeof nodeOrHtml === 'string') {
      f.innerHTML = nodeOrHtml;
    } else if (nodeOrHtml && nodeOrHtml.nodeType) {
      f.appendChild(nodeOrHtml);
    }
    f.hidden = !f.childNodes.length;
    return f;
  };

  window.OpenU.clearStageFooter = function () {
    var f = getFooter();
    if (!f) return;
    f.innerHTML = '';
    f.hidden = true;
  };

  // Keep body.w8-stage-open synced when #w8-stage-overlay opens/closes
  function syncStageOpenClass() {
    var ov = document.getElementById('w8-stage-overlay');
    if (!ov) return;
    var isOpen = ov.classList.contains('open') || (ov.style.display && ov.style.display !== 'none');
    document.body.classList.toggle('w8-stage-open', !!isOpen);
    if (!isOpen) window.OpenU.clearStageFooter();
  }
  var ovEl = document.getElementById('w8-stage-overlay');
  if (ovEl && typeof MutationObserver !== 'undefined') {
    new MutationObserver(syncStageOpenClass).observe(ovEl, { attributes: true, attributeFilter: ['class', 'style'] });
  }

  // Async post-Tier-0 hydration of bgAtlas, castAtlas, and Gemini 3.8 naturalVoices40
  // Preserves <1s Tier 0 boot while restoring all 10 Monument Valley worlds, 72 map characters, and 40 studio voices!
  setTimeout(function () {
    if (typeof window.OpenU.loadBundle !== 'function') return;
    Promise.all([
      window.OpenU.loadBundle('bgAtlas'),
      window.OpenU.loadBundle('castAtlas'),
      window.OpenU.loadBundle('w10_5_naturalVoices40')
    ]).then(function (res) {
      window.OpenU.Assets = window.OpenU.Assets || {};
      window.OpenU.Bundles = window.OpenU.Bundles || {};
      if (res[0]) { window.OpenU.Assets.bgAtlas = res[0]; window.OpenU.Bundles.bgAtlas = res[0]; }
      if (res[1]) { window.OpenU.Assets.castAtlas = res[1]; window.OpenU.Bundles.castAtlas = res[1]; }
      if (res[2]) { window.OpenU.Assets.w10_5_naturalVoices40 = res[2]; window.OpenU.Bundles.w10_5_naturalVoices40 = res[2]; }
      if (window.OpenU.Bundles.w9_04_cast91) {
        window.OpenU.Assets.w9_04_cast91 = window.OpenU.Bundles.w9_04_cast91;
          window.__W11_VISUAL_ASSETS__ = { bgAtlas: window.OpenU.Bundles.bgAtlas || {}, castAtlas: window.OpenU.Bundles.castAtlas || {}, w9_04_cast91: window.OpenU.Bundles.w9_04_cast91 || {} };
      }
      window.__W11_VISUAL_ASSETS__ = {
        bgAtlas: window.OpenU.Bundles.bgAtlas || {},
        castAtlas: window.OpenU.Bundles.castAtlas || {},
        w9_04_cast91: window.OpenU.Bundles.w9_04_cast91 || {}
      };
      if (window.OpenU.EventBus && window.OpenU.EventBus.emit) {
        window.OpenU.EventBus.emit('v13:visualAssetsReady');
      }
    }).catch(function (e) { console.warn('[v13 async hydrate]', e); });
  }, 80);
})();


/* === v17.0 FINAL VERIFIED: Lazy-Aware Visual Polish (Branch C1) === */
(function () {
  var _v13C1Ran = false;
  function _runC1() {
    if (_v13C1Ran) return;
    _v13C1Ran = true;
    try {

(function () {
  'use strict';

  var OpenU = (window.OpenU = window.OpenU || {});
  OpenU.Wave11 = OpenU.Wave11 || {};

  var CHAPTER_THEMES = {
    1:  { accent: '#58CC02', lip: '#46A302', host: 'avital',     helper: 'kernel_robot',    cheer: 'בוא נכבוש את ליבת המערכת!' },
    2:  { accent: '#1CB0F6', lip: '#1689C6', host: 'yair',       helper: 'cpu_controller',  cheer: 'מתזמנים תהליכונים כמו אלופים!' },
    3:  { accent: '#9333EA', lip: '#6B21A8', host: 'maayan',     helper: 'memory_guardian', cheer: 'עיר הזיכרון מחכה לך!' },
    4:  { accent: '#F59E0B', lip: '#B45309', host: 'dino',       helper: 'shield_knight',   cheer: 'דינו איתך! קדימה לסנכרון!' },
    5:  { accent: '#0D9488', lip: '#0F766E', host: 'yossi',      helper: 'disk_hamster',    cheer: 'עוקבים אחרי הדיסק וה-I/O!' },
    6:  { accent: '#EC4899', lip: '#BE185D', host: 'avital',     helper: 'inode_fox',       cheer: 'מערכות קבצים בכיס הקטן!' },
    7:  { accent: '#2563EB', lip: '#1D4ED8', host: 'yair',       helper: 'cloud_whale',     cheer: 'אבטחה והרשאות בלי פשרות!' },
    8:  { accent: '#10B981', lip: '#047857', host: 'maayan',     helper: 'kernel_robot',    cheer: 'וירטואליזציה וענן בשליטה!' },
    9:  { accent: '#F97316', lip: '#C2410C', host: 'dino',       helper: 'cpu_controller',  cheer: 'מערכות מבוזרות — עוד רגע בפסגה!' },
    10: { accent: '#E11D48', lip: '#9F1239', host: 'yossi',      helper: 'glitch_bug',      cheer: 'מוכנים למרתון הבחינות 20594?' }
  };

  var CHAR_NAMES_HE = {
    avital: 'אביטל',
    yair: 'יאיר',
    maayan: 'מעיין',
    dino: 'דינו',
    yossi: "פרופ' יוסי",
    kernel_bot: 'בוט הקרנל',
    glitch_boss: 'בוס הגליץ׳',
    kernel_robot: 'רובוט הקרנל',
    memory_guardian: 'שומר הזיכרון',
    cpu_controller: 'בקר המעבד',
    glitch_bug: 'באג הגליץ׳',
    shield_knight: 'אביר המגן',
    disk_hamster: 'אוגר הדיסק',
    cloud_whale: 'לווייתן הענן',
    inode_fox: 'שועל הקבצים'
  };

  var FLOATING_CHARS = {
    kernel_bot: true,
    glitch_boss: true,
    kernel_robot: true,
    glitch_bug: true,
    cloud_whale: true
  };

  var CHEER_LINES = [
    'כל הכבוד! ממשיכים לטפס למעלה!',
    'שלב אחד בכל פעם — זה הסוד ל-100 במבחן!',
    'דינו מאמין בך! לחץ על העיגול ונתחיל!',
    'זכור: כל תרגול מחזק את ה-FSRS שלך!',
    'מצוין! הקרנל גאה בך!'
  ];

  var toastTimer = null;

  function showCharToast(nameHe, msg) {
    var toast = document.getElementById('v11-char-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'v11-char-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = nameHe + ': ' + msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2800);
  }

  function buildAssetLookups() {
    var assets = window.__W11_VISUAL_ASSETS__ || {};
    var castAtlas = assets.castAtlas || {};
    var bgAtlas = assets.bgAtlas || {};
    var w9_04 = assets.w9_04_cast91 || {};

    // Index poses by characterId -> emotion -> src
    var posesByChar = {};
    var poses = Array.isArray(castAtlas.poses) ? castAtlas.poses : [];
    for (var i = 0; i < poses.length; i++) {
      var p = poses[i];
      if (!p || !p.characterId || !p.src) continue;
      if (!posesByChar[p.characterId]) posesByChar[p.characterId] = {};
      if (p.emotion && !posesByChar[p.characterId][p.emotion]) {
        posesByChar[p.characterId][p.emotion] = p.src;
      }
      if (!posesByChar[p.characterId]._default) {
        posesByChar[p.characterId]._default = p.src;
      }
    }

    // Index 8 helper mascots from w9_04
    var helpersById = {};
    var helpers = w9_04.helperMascots || {};
    Object.keys(helpers).forEach(function (k) {
      if (helpers[k] && helpers[k].src) {
        helpersById[k] = helpers[k].src;
      }
    });

    // Index backgrounds by chapterNumber -> day / night / transition
    var bgDay = {};
    var bgNight = {};
    var bgBanner = {};
    var bgs = Array.isArray(bgAtlas.backgrounds) ? bgAtlas.backgrounds : [];
    for (var j = 0; j < bgs.length; j++) {
      var b = bgs[j];
      if (!b || !b.dataUri) continue;
      var ch = Number(b.chapterNumber);
      if (!ch) continue;
      if (b.category === 'world_map_day' && !bgDay[ch]) bgDay[ch] = b.dataUri;
      else if (b.category === 'world_map_night' && !bgNight[ch]) bgNight[ch] = b.dataUri;
      else if (b.category === 'chapter_transition' && !bgBanner[ch]) bgBanner[ch] = b.dataUri;
    }

    function getCharSrc(id, preferredEmotions) {
      if (helpersById[id]) return helpersById[id];
      var map = posesByChar[id];
      if (!map) return posesByChar.dino ? posesByChar.dino._default : '';
      var prefs = preferredEmotions || ['welcome', 'excited', 'celebrate', 'encourage', 'explain'];
      for (var k = 0; k < prefs.length; k++) {
        if (map[prefs[k]]) return map[prefs[k]];
      }
      return map._default || '';
    }

    return {
      getCharSrc: getCharSrc,
      bgDay: bgDay,
      bgNight: bgNight,
      bgBanner: bgBanner,
      helpersById: helpersById
    };
  }

  function isNightMode() {
    var shell = document.querySelector('.w8-shell');
    if (shell && shell.classList.contains('w8-night')) return true;
    if (document.documentElement.getAttribute('data-theme') === 'night') return true;
    return document.body.classList.contains('ou-theme-dark');
  }

  function applyChapterBackdropsAndBanners(lookup) {
    var night = isNightMode();
    var bands = document.querySelectorAll('.w8-chapter-band[data-chapter]');
    bands.forEach(function (band) {
      var ch = Number(band.getAttribute('data-chapter')) || 1;
      var theme = CHAPTER_THEMES[ch] || CHAPTER_THEMES[1];
      var artUri = (night ? lookup.bgNight[ch] : lookup.bgDay[ch]) || lookup.bgDay[ch] || '';

      band.style.setProperty('--v11-ch-accent', theme.accent);
      band.style.setProperty('--v11-ch-lip', theme.lip);

      // Inject dedicated artwork + atmospheric scrim layers inside band
      var artLayer = band.querySelector('.v11-band-art');
      if (!artLayer) {
        artLayer = document.createElement('div');
        artLayer.className = 'v11-band-art';
        artLayer.setAttribute('aria-hidden', 'true');
        band.insertBefore(artLayer, band.firstChild);
      }
      if (artUri) {
        artLayer.style.backgroundImage = 'url("' + artUri + '")';
      }
      if (!band.querySelector('.v11-band-scrim')) {
        var scrim = document.createElement('div');
        scrim.className = 'v11-band-scrim';
        scrim.setAttribute('aria-hidden', 'true');
        band.insertBefore(scrim, artLayer.nextSibling);
      }

      // Upgrade chapter header to Hero Chapter Banner with Directional RTL Scrim + Mascot
      var hdr = band.querySelector('.w8-chapter-header');
      if (hdr) {
        hdr.classList.add('v11-hero-banner');
        hdr.style.setProperty('--v11-ch-accent', theme.accent);
        hdr.style.setProperty('--v11-ch-lip', theme.lip);
        var bannerUri = lookup.bgBanner[ch] || artUri;
        if (bannerUri) {
          hdr.style.backgroundImage = 'url("' + bannerUri + '")';
        }
        if (!hdr.querySelector('.v11-banner-mascot')) {
          var mSrc = lookup.getCharSrc(theme.helper, ['welcome', 'excited']);
          if (mSrc) {
            var mImg = document.createElement('img');
            mImg.className = 'v11-banner-mascot';
            mImg.src = mSrc;
            mImg.alt = CHAR_NAMES_HE[theme.helper] || 'דמות פרק';
            mImg.decoding = 'async';
            mImg.decoding = 'async';
            mImg.addEventListener('click', function (ev) {
              ev.stopPropagation();
              showCharToast(CHAR_NAMES_HE[theme.helper] || 'מלווה', theme.cheer);
            });
            hdr.appendChild(mImg);
          }
        }
      }
    });
  }

  function polishNodeButtonsAndPeekPills() {
    var btns = document.querySelectorAll('.w8-node-btn');
    btns.forEach(function (btn) {
      // Remove empty w9-unit-char-slot that shifted SVGs off-center!
      var emptySlot = btn.querySelector('.w9-unit-char-slot');
      if (emptySlot && emptySlot.children.length === 0) {
        emptySlot.remove();
      }
      // Compute matching lip color from chapter
      var ch = Number(btn.getAttribute('data-chapter')) || 1;
      var theme = CHAPTER_THEMES[ch] || CHAPTER_THEMES[1];
      if (btn.classList.contains('w8-boss')) {
        btn.style.setProperty('--v11-node-lip', '#B45309');
      } else {
        btn.style.setProperty('--v11-node-lip', theme.lip);
      }
    });

    // Upgrade peek buttons to crisp 3D pills with icon
    var peeks = document.querySelectorAll('.w8-peek-btn');
    peeks.forEach(function (p) {
      if (p.dataset.v11Polished === '1') return;
      p.dataset.v11Polished = '1';
      p.remove();
    });
  }

  function populateCutePathCharacters(lookup) {
    var bands = document.querySelectorAll('.w8-chapter-band[data-chapter]');
    var castRotation = ['dino', 'avital', 'yair', 'maayan', 'yossi', 'kernel_bot'];

    bands.forEach(function (band) {
      var ch = Number(band.getAttribute('data-chapter')) || 1;
      var theme = CHAPTER_THEMES[ch] || CHAPTER_THEMES[1];
      var rows = Array.from(band.querySelectorAll('.w8-node-row'));

      rows.forEach(function (row, idx) {
        if (row.querySelector('.v11-path-character')) return;

        var anchor = row.querySelector('.w8-node-anchor');
        if (!anchor) return;
        var nodeId = anchor.getAttribute('data-node-id') || '';
        var isActive = !!row.querySelector('.w8-here-badge, .w8-node-btn.current, [data-active-node="1"]') || nodeId === '1.1';
        var isBoss = !!row.querySelector('.w8-node-btn.w8-boss') || /\.F$/i.test(nodeId);

        // Show cute character on active node, boss node, or every 2nd node for lively Duolingo feel
        if (!isActive && !isBoss && idx % 2 !== 0) return;

        // Determine true geometric opposite pocket so zero characters ever clip!
        var br = band.getBoundingClientRect();
        var rr = row.getBoundingClientRect();
        var ar = anchor.getBoundingClientRect();
        var sideClass = 'pos-right';
        if (br.width > 0 && ar.width > 0) {
          var centerRatio = ((ar.left + ar.width / 2) - br.left) / br.width;
          sideClass = centerRatio > 0.50 ? 'pos-left' : 'pos-right';
        } else {
          var offsetStyle = anchor.style.transform || '';
          var m = offsetStyle.match(/translateX\((-?\d+)/);
          var tx = m ? parseInt(m[1], 10) : 0;
          sideClass = tx > 12 ? 'pos-left' : 'pos-right';
        }

        var charId, emotions, bubbleText;
        if (isActive) {
          charId = ch === 1 ? 'dino' : theme.host;
          emotions = ['excited', 'welcome', 'celebrate', 'encourage'];
          bubbleText = theme.cheer;
        } else if (isBoss) {
          charId = 'glitch_boss';
          emotions = ['boss_attack', 'celebrate'];
          bubbleText = 'מוכנים לבוס פרק ' + ch + '?';
        } else {
          charId = idx % 4 === 0 ? theme.helper : castRotation[(ch + idx) % castRotation.length];
          emotions = ['welcome', 'encourage', 'playful', 'explain'];
          bubbleText = null;
        }

        var src = lookup.getCharSrc(charId, emotions);
        if (!src) return;

        var wrap = document.createElement('div');
        wrap.className = 'v11-path-character ' + sideClass +
          (FLOATING_CHARS[charId] ? ' anim-float' : ' anim-breathe') +
          (isActive ? ' is-active-companion' : '');
        wrap.style.setProperty('--v11-stagger', ((idx * -0.55) % 3.2).toFixed(2) + 's');
        wrap.setAttribute('role', 'button');
        wrap.setAttribute('tabindex', '0');
        wrap.setAttribute('aria-label', (CHAR_NAMES_HE[charId] || 'דמות') + ' מעודדת אותך');

        var img = document.createElement('img');
        img.src = src;
        img.alt = CHAR_NAMES_HE[charId] || charId;
        img.decoding = 'async';
        img.decoding = 'async';
        wrap.appendChild(img);

        var nameTag = document.createElement('span');
        nameTag.className = 'v11-char-name-tag';
        nameTag.textContent = CHAR_NAMES_HE[charId] || charId;
        wrap.appendChild(nameTag);

        if (bubbleText) {
          var bubble = document.createElement('div');
          bubble.className = 'v11-char-bubble';
          bubble.textContent = bubbleText;
          wrap.appendChild(bubble);
        }

        wrap.addEventListener('click', function (ev) {
          ev.stopPropagation();
          wrap.classList.remove('v11-boing');
          void wrap.offsetWidth;
          wrap.classList.add('v11-boing');
          var line = bubbleText || CHEER_LINES[(ch + idx) % CHEER_LINES.length];
          showCharToast(CHAR_NAMES_HE[charId] || 'מלווה', line);
        });

        row.appendChild(wrap);
      });
    });

    // Flank Start Tower Hero Card with Avital + Dino!
    var heroCard = document.querySelector('.w8-hero-card');
    if (heroCard && !heroCard.querySelector('.v11-hero-duo-mascots')) {
      var avitalSrc = lookup.getCharSrc('avital', ['welcome', 'excited']);
      var dinoSrc = lookup.getCharSrc('dino', ['welcome', 'playful']);
      if (avitalSrc || dinoSrc) {
        var duo = document.createElement('div');
        duo.className = 'v11-hero-duo-mascots';
        if (avitalSrc) {
          var imgA = document.createElement('img');
          imgA.src = avitalSrc;
          imgA.alt = 'אביטל';
          duo.appendChild(imgA);
        }
        if (dinoSrc) {
          var imgD = document.createElement('img');
          imgD.src = dinoSrc;
          imgD.alt = 'דינו';
          duo.appendChild(imgD);
        }
        heroCard.insertBefore(duo, heroCard.firstChild);
      }
    }
  }

  function mountVisualChapterPicker(lookup) {
    var topSlot = document.getElementById('w9-topbar-settings-slot');
    if (topSlot && !topSlot.querySelector('.v11-chapters-open-btn')) {
      var openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'v11-chapters-open-btn';
      openBtn.textContent = '🗺️ בחירת פרקים';
      openBtn.addEventListener('click', function () {
        var bd = document.getElementById('v11-chapter-picker-backdrop');
        if (bd) bd.classList.add('open');
      });
      topSlot.appendChild(openBtn);
    }

    if (document.getElementById('v11-chapter-picker-backdrop')) return;

    var bd = document.createElement('div');
    bd.id = 'v11-chapter-picker-backdrop';
    bd.setAttribute('role', 'dialog');
    bd.setAttribute('aria-modal', 'true');
    bd.setAttribute('aria-label', 'בחירת פרקים עם רקעי עולמות');

    var sheet = document.createElement('div');
    sheet.className = 'v11-picker-sheet';

    var head = document.createElement('div');
    head.className = 'v11-picker-head';
    var h3 = document.createElement('h3');
    h3.className = 'v11-picker-title';
    h3.textContent = '🗺️ בחר עולם ופרק (10 עולמות 20594)';
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'v11-picker-close';
    closeBtn.textContent = '✕ סגור';
    closeBtn.addEventListener('click', function () { bd.classList.remove('open'); });
    head.appendChild(h3);
    head.appendChild(closeBtn);
    sheet.appendChild(head);

    var grid = document.createElement('div');
    grid.className = 'v11-picker-grid';

    // Collect chapters 1..10 in ascending order
    var bands = Array.from(document.querySelectorAll('.w8-chapter-band[data-chapter]'));
    bands.sort(function (a, b) {
      return Number(a.getAttribute('data-chapter')) - Number(b.getAttribute('data-chapter'));
    });

    bands.forEach(function (band) {
      var ch = Number(band.getAttribute('data-chapter')) || 1;
      var theme = CHAPTER_THEMES[ch] || CHAPTER_THEMES[1];
      var titleEl = band.querySelector('.w8-chapter-title');
      var subEl = band.querySelector('.w8-chapter-world');
      var artUri = lookup.bgDay[ch] || lookup.bgBanner[ch] || '';
      var mascotSrc = lookup.getCharSrc(theme.helper, ['welcome', 'excited']);

      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'v11-picker-card';
      card.style.setProperty('--v11-ch-accent', theme.accent);
      card.style.setProperty('--v11-ch-lip', theme.lip);
      if (artUri) card.style.backgroundImage = 'url("' + artUri + '")';

      var badge = document.createElement('span');
      badge.className = 'v11-picker-card-badge';
      badge.textContent = 'פרק ' + ch;
      card.appendChild(badge);

      var title = document.createElement('div');
      title.className = 'v11-picker-card-title';
      title.textContent = titleEl ? titleEl.textContent : ('פרק ' + ch);
      card.appendChild(title);

      var sub = document.createElement('div');
      sub.className = 'v11-picker-card-sub';
      sub.textContent = subEl ? subEl.textContent : '';
      card.appendChild(sub);

      if (mascotSrc) {
        var mImg = document.createElement('img');
        mImg.className = 'v11-picker-card-mascot';
        mImg.src = mascotSrc;
        mImg.alt = CHAR_NAMES_HE[theme.helper] || '';
        mImg.decoding = 'async';
        card.appendChild(mImg);
      }

      card.addEventListener('click', function () {
        bd.classList.remove('open');
        band.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showCharToast(CHAR_NAMES_HE[theme.helper] || ('פרק ' + ch), theme.cheer);
      });

      grid.appendChild(card);
    });

    sheet.appendChild(grid);
    bd.appendChild(sheet);
    bd.addEventListener('click', function (ev) {
      if (ev.target === bd) bd.classList.remove('open');
    });
    document.body.appendChild(bd);
  }

  function mount() {
    var lookup = buildAssetLookups();
    polishNodeButtonsAndPeekPills();
    applyChapterBackdropsAndBanners(lookup);
    populateCutePathCharacters(lookup);
    mountVisualChapterPicker(lookup);

    // Watch for Day/Night theme toggles to swap bgAtlas day <-> night smoothly
    var shell = document.querySelector('.w8-shell');
    if (shell && !shell.dataset.v11ThemeObs) {
      shell.dataset.v11ThemeObs = '1';
      var obs = new MutationObserver(function () {
        applyChapterBackdropsAndBanners(lookup);
      });
      obs.observe(shell, { attributes: true, attributeFilter: ['class'] });
    }
  }

  OpenU.Wave11.VisualPolishStudio = {
    version: '11.1.0',
    mount: mount
  };
})();

      if (window.OpenU && window.OpenU.Wave11 && window.OpenU.Wave11.VisualPolishStudio && typeof window.OpenU.Wave11.VisualPolishStudio.mount === 'function') {
        window.OpenU.Wave11.VisualPolishStudio.mount();
      }
    } catch (e) { console.error('[v13 C1 Visual Polish]', e); }
  }
  function _waitMapAndRunC1(tries) {
    var bands = document.querySelectorAll('.w8-chapter-band, .w8-unit-band, [data-chapter-id], [data-chapter]');
    var nodes = document.querySelectorAll('.w8-node-btn, [data-node-id]');
    if ((bands.length >= 5 || nodes.length >= 10) || tries <= 0) {
      _runC1();
      return;
    }
    setTimeout(function () { _waitMapAndRunC1(tries - 1); }, 120);
  }
  function _bootC1() {
    if (_v13C1Ran) return;
    if (window.OpenU && typeof window.OpenU.loadBundle === 'function') {
      Promise.all([
        window.OpenU.loadBundle('bgAtlas'),
        window.OpenU.loadBundle('castAtlas')
      ]).then(function (res) {
        window.OpenU.Assets = window.OpenU.Assets || {};
        window.OpenU.Bundles = window.OpenU.Bundles || {};
        if (res[0]) { window.OpenU.Assets.bgAtlas = res[0]; window.OpenU.Bundles.bgAtlas = res[0]; }
        if (res[1]) { window.OpenU.Assets.castAtlas = res[1]; window.OpenU.Bundles.castAtlas = res[1]; }
        window.__W11_VISUAL_ASSETS__ = {
          bgAtlas: window.OpenU.Bundles.bgAtlas || res[0] || {},
          castAtlas: window.OpenU.Bundles.castAtlas || res[1] || {},
          w9_04_cast91: window.OpenU.Bundles.w9_04_cast91 || {}
        };
        _waitMapAndRunC1(40);
      }).catch(function () { _waitMapAndRunC1(40); });
    } else {
      _waitMapAndRunC1(40);
    }
  }
  if (window.OpenU && window.OpenU.EventBus && window.OpenU.EventBus.on) {
    window.OpenU.EventBus.on('v13:visualAssetsReady', _bootC1);
  }
  setTimeout(_bootC1, 250);
})();


/* === v17.0 FINAL VERIFIED: Lazy-Aware Inner Screens Ultra Polish (Branch C2) === */
(function () {
  var _v13C2Ran = false;
  function _runC2() {
    if (_v13C2Ran) return;
    _v13C2Ran = true;
    try {

(function () {
  'use strict';

  var CHAR_MAP_HE = [
    { key: 'avital', match: 'אביטל', ring: '#EC4899', bg: '#FCE7F3' },
    { key: 'maayan', match: 'מעיין', ring: '#8B5CF6', bg: '#EDE9FE' },
    { key: 'yair',   match: 'יאיר',  ring: '#0284C7', bg: '#E0F2FE' },
    { key: 'dino',   match: 'דינו',  ring: '#F59E0B', bg: '#FEF3C7' },
    { key: 'yossi',  match: 'יוסי',  ring: '#0D9488', bg: '#CCFBF1' }
  ];

  var CHAPTER_COLORS = {
    1:  ['#58CC02', '#46A302'], 2:  ['#1CB0F6', '#1689C6'], 3:  ['#9333EA', '#6B21A8'],
    4:  ['#F59E0B', '#B45309'], 5:  ['#0D9488', '#0F766E'], 6:  ['#EC4899', '#BE185D'],
    7:  ['#2563EB', '#1D4ED8'], 8:  ['#10B981', '#047857'], 9:  ['#F97316', '#C2410C'],
    10: ['#E11D48', '#9F1239']
  };

  function getAssets() {
    var a = window.__W11_VISUAL_ASSETS__ || {};
    var cast = (a.castAtlas && Array.isArray(a.castAtlas.poses)) ? a.castAtlas.poses : [];
    var bgs = (a.bgAtlas && Array.isArray(a.bgAtlas.backgrounds)) ? a.bgAtlas.backgrounds : [];
    var posesByChar = {};
    for (var i = 0; i < cast.length; i++) {
      var p = cast[i];
      if (!p || !p.characterId || !p.src) continue;
      if (!posesByChar[p.characterId]) posesByChar[p.characterId] = {};
      if (p.emotion && !posesByChar[p.characterId][p.emotion]) posesByChar[p.characterId][p.emotion] = p.src;
      if (!posesByChar[p.characterId]._default) posesByChar[p.characterId]._default = p.src;
    }
    var subBgs = {};
    var chBgs = {};
    for (var j = 0; j < bgs.length; j++) {
      var b = bgs[j];
      if (!b || !b.dataUri) continue;
      if (b.category === 'subchapter_dialogue' && b.subchapterId && !subBgs[b.subchapterId]) {
        subBgs[b.subchapterId] = b.dataUri;
      }
      if (b.category === 'world_map_day' && b.chapterNumber && !chBgs[b.chapterNumber]) {
        chBgs[b.chapterNumber] = b.dataUri;
      }
    }
    function charSrc(id, pref) {
      var m = posesByChar[id];
      if (!m) return '';
      var arr = pref || ['welcome', 'explain', 'excited'];
      for (var k = 0; k < arr.length; k++) if (m[arr[k]]) return m[arr[k]];
      return m._default || '';
    }
    return { charSrc: charSrc, subBgs: subBgs, chBgs: chBgs };
  }

  var cache = null;
  function assets() {
    if (!cache || !cache.charSrc('avital')) cache = getAssets();
    return cache;
  }

  function prependMicroHeader(stageBody, charId, nameHe, line, ringColor) {
    if (stageBody.querySelector('.v112-micro-header')) return;
    var src = assets().charSrc(charId, ['explain', 'welcome', 'excited']);
    if (!src) return;
    var bar = document.createElement('div');
    bar.className = 'v112-micro-header';
    var img = document.createElement('img');
    img.className = 'v112-micro-avatar';
    img.src = src;
    img.alt = nameHe;
    if (ringColor) img.style.borderColor = ringColor;
    var txt = document.createElement('div');
    txt.className = 'v112-micro-text';
    var strong = document.createElement('strong');
    strong.textContent = nameHe + ': ';
    txt.appendChild(strong);
    txt.appendChild(document.createTextNode(line));
    bar.appendChild(img);
    bar.appendChild(txt);
    stageBody.insertBefore(bar, stageBody.firstChild);
  }

  function enhanceStageBody() {
    var stageBody = document.getElementById('w8-stage-body');
    var stageTitle = document.getElementById('w8-stage-title');
    if (!stageBody || !stageBody.firstElementChild) return;

    var titleText = stageTitle ? (stageTitle.textContent || '') : '';
    var A = assets();

    // 1. Subchapter stage (title starts with e.g. "1.1 " or "2.3 ") -> 68px bgAtlas banner!
    var mSub = titleText.trim().match(/^(\d+\.(?:\d+|E|F))\b/);
    if (mSub && !stageBody.querySelector('.v112-sub-banner') && !stageBody.querySelector('.w10-lab-card')) {
      var subId = mSub[1];
      var chNum = parseInt(subId.split('.')[0], 10) || 1;
      var bgUri = A.chBgs[chNum] || A.subBgs[subId] || '';
      if (bgUri) {
        var colors = CHAPTER_COLORS[chNum] || CHAPTER_COLORS[1];
        var ban = document.createElement('div');
        ban.className = 'v112-sub-banner';
        ban.style.backgroundImage = 'url("' + bgUri + '")';
        ban.style.setProperty('--v112-accent', colors[0]);
        ban.style.setProperty('--v112-lip', colors[1]);
        var tag = document.createElement('div');
        tag.className = 'v112-sub-banner-tag';
        tag.textContent = 'פרק ' + chNum + ' • שלב ' + subId;
        var h = document.createElement('div');
        h.className = 'v112-sub-banner-title';
        h.textContent = titleText;
        ban.appendChild(tag);
        ban.appendChild(h);
        stageBody.insertBefore(ban, stageBody.firstChild);
      }
    }

    // 2. Code Labs -> Yair Micro-Header + responsive canvas/SVG fix
    if (stageBody.querySelector('.w10-lab-card')) {
      prependMicroHeader(stageBody, 'yair', 'יאיר', 'השלימו את הקוד במגע והריצו ישירות בסימולטור הקרנל!', '#0284C7');
    }

    // 3. MCQs / Exams Hub -> Prof. Yossi Micro-Header
    if (stageBody.querySelector('.w9-mcq-hub')) {
      prependMicroHeader(stageBody, 'yossi', "פרופ' יוסי", '258 שאלות מאומתות ו-36 מועדי בחינה — שימו לב למלכודות הבוחן!', '#0D9488');
    }

    // 4. Videos 720p Hub -> Maayan Micro-Header
    if (stageBody.querySelector('.v11-video-box')) {
      prependMicroHeader(stageBody, 'maayan', 'מעיין', '10 סרטוני אנימציה קינטית 720p + 304 מיקרו-סרטונים לכל פרק!', '#8B5CF6');
    }

    // 5. Audio Studio -> Replace generic emojis with real circular castAtlas portraits!
    if (stageBody.querySelector('.w105-rate-btn')) {
      var allBtns = stageBody.querySelectorAll('button');
      allBtns.forEach(function (playBtn) {
        if ((playBtn.textContent || '').indexOf('שמע קול') === -1) return;
        var card = playBtn.parentElement;
        if (!card || card.dataset.v112Portrait === '1') return;
        var text = card.textContent || '';
        for (var c = 0; c < CHAR_MAP_HE.length; c++) {
          var cm = CHAR_MAP_HE[c];
          if (text.indexOf(cm.match) !== -1) {
            var pSrc = A.charSrc(cm.key, ['welcome', 'excited', 'explain']);
            if (pSrc) {
              card.dataset.v112Portrait = '1';
              var img = document.createElement('img');
              img.className = 'v112-voice-portrait';
              img.src = pSrc;
              img.alt = cm.match;
              img.style.borderColor = cm.ring;
              img.style.backgroundColor = cm.bg;
              card.insertBefore(img, card.firstChild);
              playBtn.style.borderBottom = '4px solid #1689C6';
              playBtn.style.background = 'linear-gradient(180deg, #35D4FF 0%, #1CB0F6 100%)';
              playBtn.style.borderRadius = '13px';
              playBtn.style.fontWeight = '900';
            }
            break;
          }
        }
      });
    }
  }

  function bootObserver() {
    var stageBody = document.getElementById('w8-stage-body');
    if (!stageBody) return;
    var rafPending = false;
    var obs = new MutationObserver(function () {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(function () {
        rafPending = false;
        try { enhanceStageBody(); } catch (_e) {}
      });
    });
    obs.observe(stageBody, { childList: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootObserver);
  else bootObserver();
})();

    } catch (e) { console.error('[v13 C2 Ultra Polish]', e); }
  }
  function _bootC2() {
    if (window.OpenU && typeof window.OpenU.loadBundle === 'function') {
      Promise.all([
        window.OpenU.loadBundle('bgAtlas'),
        window.OpenU.loadBundle('castAtlas')
      ]).then(function () {
        window.OpenU.Assets = window.OpenU.Assets || {};
        if (window.OpenU.Bundles) {
          window.OpenU.Assets.bgAtlas = window.OpenU.Bundles.bgAtlas;
          window.OpenU.Assets.castAtlas = window.OpenU.Bundles.castAtlas;
        }
        _runC2();
      }).catch(function () { _runC2(); });
    } else {
      _runC2();
    }
  }
  if (window.OpenU && window.OpenU.EventBus && window.OpenU.EventBus.on) {
    window.OpenU.EventBus.on('v13:visualAssetsReady', _bootC2);
  }
  setTimeout(_bootC2, 320);
})();


/* =========================================================================
 * v17.0 FINAL VERIFIED — Performance, Elevator Deduplication, Animation
 * Gating, Idle Pre-Warming & Keyboard Accessibility Layer
 * ========================================================================= */
(function () {
  'use strict';
  window.OpenU = window.OpenU || {};
  window.OpenU.VERSION = '15.0.0-FINAL-VERIFIED';

  // 1. Deduplicate chapter elevator DOM nodes (remove hidden legacy .w8-elevator when #w9-chapter-elevator exists)
  function deduplicateElevators() {
    try {
      var w9e = document.getElementById('w9-chapter-elevator');
      var allE = document.querySelectorAll('.w8-elevator');
      if (w9e && allE.length > 0) {
        allE.forEach(function (el) {
          if (el !== w9e && el.parentNode) el.parentNode.removeChild(el);
        });
      }
    } catch (_) {}
  }

  // 2. Viewport-aware IntersectionObserver for map character animations (keeps idle animations <= 10!)
  var animObserver = null;
  function wireAnimationGating() {
    try {
      var chars = document.querySelectorAll('.v11-path-character');
      if (!chars.length) return;
      if ('IntersectionObserver' in window) {
        if (!animObserver) {
          animObserver = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
              var en = entries[i];
              if (en.isIntersecting) en.target.classList.add('v14-in-view');
              else en.target.classList.remove('v14-in-view');
            }
          }, { rootMargin: '60px 0px 60px 0px', threshold: 0.01 });
        }
        chars.forEach(function (el) { animObserver.observe(el); });
      } else {
        chars.forEach(function (el) { el.classList.add('v14-in-view'); });
      }
    } catch (_) {}
  }

  // 3. Observe #w8-stage-overlay open/close to toggle body.v14-stage-open (pauses map animations during lessons)
  function wireStageObserver() {
    var ov = document.getElementById('w8-stage-overlay');
    if (!ov || ov.dataset.v14Observed) return;
    ov.dataset.v14Observed = '1';
    var mo = new MutationObserver(function () {
      var isOpen = ov.classList.contains('open');
      document.body.classList.toggle('v14-stage-open', isOpen);
    });
    mo.observe(ov, { attributes: true, attributeFilter: ['class'] });
  }

  // 4. Global Escape key handler for closing Stage Overlay, More Sheet, Visual Chapter Picker & Settings Drawer
  if (!window.__v14EscWired) {
    window.__v14EscWired = true;
    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      var pickerClose = document.querySelector('.v11-picker-backdrop.open .v11-picker-close, .v11-picker-backdrop.show .v11-picker-close');
      if (pickerClose) { pickerClose.click(); return; }
      var more = document.getElementById('w12-more-sheet');
      if (more && (more.classList.contains('open') || more.classList.contains('show'))) {
        more.classList.remove('open', 'show');
        return;
      }
      var ov = document.getElementById('w8-stage-overlay');
      if (ov && ov.classList.contains('open')) {
        var closeBtn = document.getElementById('w8-stage-close');
        if (closeBtn) closeBtn.click();
      }
    });
  }

  // 5. Instant synchronous wiring + post-splash staggered idle pre-warming (zero boot contention!)
  wireStageObserver();
  deduplicateElevators();

  // Lightweight direct-child observer (subtree:false = zero DOM mutation overhead!)
  try {
    var bodyMo = new MutationObserver(function () {
      deduplicateElevators();
    });
    bodyMo.observe(document.body, { childList: true, subtree: false });
    setTimeout(function () { try { bodyMo.disconnect(); } catch (_) {} }, 8000);
  } catch (_) {}

  function runPostSplashPrewarm() {
    deduplicateElevators();
    wireAnimationGating();
    wireStageObserver();
    // Stagger Tier-1 decompression AFTER splash is gone so boot stays fast AND first click is instant
    setTimeout(function () { try { if (typeof ensureDialoguesForChapter === 'function') ensureDialoguesForChapter(10); } catch (_) {} }, 250);
    setTimeout(function () { try { if (typeof ensureDialoguesForChapter === 'function') ensureDialoguesForChapter(1); } catch (_) {} }, 650);
    setTimeout(function () { try { if (typeof ensureQuestionsLoaded === 'function') ensureQuestionsLoaded(); } catch (_) {} }, 1100);
  }

  var splashEl = document.getElementById('w8-boot-splash');
  if (splashEl && !splashEl.classList.contains('hidden')) {
    var sm = new MutationObserver(function () {
      if (splashEl.classList.contains('hidden')) {
        sm.disconnect();
        runPostSplashPrewarm();
      }
    });
    sm.observe(splashEl, { attributes: true, attributeFilter: ['class'] });
  } else {
    setTimeout(runPostSplashPrewarm, 200);
  }
})();


/* =========================================================================
 * v17.0 COMPLETE EXPERIENCE LAYER
 * - Applies 90 bespoke Nano Banana circular badges inside .w8-node-btn
 * - Removes unrelated standing .v11-path-character elements
 * - Scroll-synced + Auto-Hide Chapter Elevator (#w9-chapter-elevator)
 * - Smooth continuous chapter world backdrop switching on scroll
 * - Crystal-clear Hebrew instructions banner on all 10 Bonus/Finale games
 * ========================================================================= */
(function () {
  'use strict';
  window.OpenU = window.OpenU || {};
  window.OpenU.VERSION = '15.0.0-FINAL-VERIFIED';

  // 1. Hydrate Nano Banana circular badges directly into every map node circle & remove unrelated side chars
  async function applyNanoBananaNodeBadges() {
    try {
      document.querySelectorAll('.v11-path-character').forEach(function (el) {
        if (el.parentNode) el.parentNode.removeChild(el);
      });
      var atlas = (window.OpenU && window.OpenU.getBundleSync && window.OpenU.getBundleSync('nodeBadgesV15')) || null;
      if (!atlas && window.OpenU && typeof window.OpenU.loadBundle === 'function') {
        atlas = await window.OpenU.loadBundle('nodeBadgesV15');
      }
      if (!atlas || !atlas.byNodeId) return;
      var byId = atlas.byNodeId;
      document.querySelectorAll('.w8-node-btn[data-node-btn]').forEach(function (btn) {
        if (btn.dataset.v15Badged === '1') return;
        var nid = btn.getAttribute('data-node-btn');
        var src = byId[nid];
        if (!src) {
          // Fallback to chapter .E badge if a custom milestone ID appears
          var chM = String(nid).match(/^(\d+)/);
          if (chM) src = byId[chM[1] + '.E'];
        }
        if (src) {
          btn.dataset.v15Badged = '1';
          btn.classList.add('v15-has-badge');
          var img = document.createElement('img');
          img.className = 'v15-node-art';
          img.src = src;
          img.alt = btn.getAttribute('aria-label') || nid;
          img.decoding = 'async';
          btn.insertBefore(img, btn.firstChild);
        }
      });
    } catch (_) {}
  }

  // 2. Scroll-synced + Auto-Hide Chapter Elevator & Continuous Chapter Backdrop
  var elevHideTimer = null;
  var lastSyncedCh = -1;
  var CH_GRADIENTS = [
    'linear-gradient(180deg, #eff6ff 0%, #dbeafe 100%)',
    'linear-gradient(180deg, #ecfdf5 0%, #d1fae5 100%)',
    'linear-gradient(180deg, #f5f3ff 0%, #ede9fe 100%)',
    'linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%)',
    'linear-gradient(180deg, #f0fdfa 0%, #ccfbf1 100%)',
    'linear-gradient(180deg, #fef2f2 0%, #fee2e2 100%)',
    'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)',
    'linear-gradient(180deg, #f0fdfa 0%, #99f6e4 100%)',
    'linear-gradient(180deg, #fdf2f8 0%, #fce7f3 100%)',
    'linear-gradient(180deg, #fffbeb 0%, #fde68a 100%)'
  ];

  function detectVisibleChapter() {
    var bands = document.querySelectorAll('section.w8-chapter-band[data-chapter]');
    var midY = window.innerHeight * 0.45;
    var bestCh = null;
    var bestDist = Infinity;
    bands.forEach(function (el) {
      var chAttr = el.getAttribute('data-chapter-band') || el.getAttribute('data-chapter');
      if (!chAttr) {
        var m = (el.id || '').match(/(\d+)/);
        if (m) chAttr = m[1];
      }
      var ch = parseInt(chAttr, 10);
      if (!(ch >= 1 && ch <= 10)) return;
      var r = el.getBoundingClientRect();
      if (r.height < 40) return;
      if (r.top <= midY && r.bottom >= midY) {
        bestCh = ch;
        bestDist = 0;
      } else {
        var d = Math.min(Math.abs(r.top - midY), Math.abs(r.bottom - midY));
        if (d < bestDist) { bestDist = d; bestCh = ch; }
      }
    });
    return bestCh;
  }

  function syncChapterOnScroll(showElevator) {
    var ov = document.getElementById('w8-stage-overlay');
    if (ov && ov.classList.contains('open')) return;

    var ch = detectVisibleChapter();
    var elev = document.getElementById('w9-chapter-elevator');
    if (ch && ch !== lastSyncedCh) {
      lastSyncedCh = ch;
      if (elev) {
        elev.querySelectorAll('[data-elev-floor]').forEach(function (b) {
          b.classList.toggle('active', Number(b.getAttribute('data-elev-floor')) === ch);
        });
      }
      var bd = document.getElementById('w8-world-backdrop');
      if (bd) {
        var isNight = document.documentElement.getAttribute('data-theme') === 'night' || document.body.classList.contains('ou-theme-dark');
        if (!isNight) {
          bd.style.background = CH_GRADIENTS[ch - 1] || CH_GRADIENTS[0];
        }
      }
    }

    if (showElevator && elev) {
      elev.classList.add('v15-elev-visible');
      if (elevHideTimer) clearTimeout(elevHideTimer);
      elevHideTimer = setTimeout(function () {
        if (elev) elev.classList.remove('v15-elev-visible');
      }, 1400);
    }
  }

  if (!window.__v15ScrollWired) {
    window.__v15ScrollWired = true;
    var v15BootTime = Date.now();
    var scrollRaf = null;
    window.addEventListener('scroll', function () {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(function () {
        scrollRaf = null;
        var isUserScroll = (Date.now() - v15BootTime) > 1200;
        syncChapterOnScroll(isUserScroll);
      });
    }, { passive: true });
  }

  // 3. Crystal-clear Hebrew "איך משחקים?" guide card for all 10 Bonus / Chapter Finale games (1.F..10.F)
  var GAME_GUIDES = {
    1: ['המטרה: למיין פעולות בין מצב משתמש (User Mode) למצב גרעין (Kernel Mode) ולשמור על שער ה-TRAP.', 'איך משחקים: קראו את הפקודה המופיעה על המסוע ולחצו על השער הנכון לפני שהטיימר נגמר.', 'ניצחון: כל מיון נכון מוסיף נקודות ו-XP; סיימו את הגלים כדי לכבוש את פרק 1!'],
    2: ['המטרה: לתזמן תהליכים ותהליכונים ולמנוע מצבי מרוץ (Race Conditions).', 'איך משחקים: בחרו את התהליך/מנעול הנכון לכל תרחיש תזמון או סנכרון ולחצו לאישור.', 'ניצחון: שמרו על הלבבות וצברו רצף תשובות מדויקות להשלמת פרק 2!'],
    3: ['המטרה: לתרגם כתובות וירטואליות דרך ה-MMU/TLB ולהחליף דפים לפי WSClock.', 'איך משחקים: עקבו אחרי הכתובת והדף הפגום, ובחרו את המסגרת או ההחלטה הנכונה.', 'ניצחון: מינימום Page Faults ומקסימום דיוק מזכים במדליית פרק 3!'],
    4: ['המטרה: לנהל בלוקים ב-i-node ולתקן תקלות מערכת קבצים עם fsck.', 'איך משחקים: התאימו לכל קובץ את מסלול המצביעים (ישיר/עקיף) או תקנו אי-התאמה ב-Bitmap.', 'ניצחון: שיקום מלא של הדיסק ללא איבוד קבצים מזכה ב-XP של פרק 4!'],
    5: ['המטרה: לייעל את תנועת זרוע הדיסק ולשחזר מידע במערך RAID-5.', 'איך משחקים: בחרו את הבקשה הבאה לפי LOOK/C-SCAN או חשבו ביט זוגיות XOR לשחזור.', 'ניצחון: צמצום זמן ה-Seek ושחזור תקין משלימים את פרק 5!'],
    6: ['המטרה: לשמור על המערכת במצב בטוח (Safe State) ולמנוע קיפאון (Deadlock).', 'איך משחקים: בכל אחד מ-12 התרחישים, בדקו את מטריצת Need מול Available ובחרו אם לאשר או להשהות בקשה.', 'ניצחון: עברו 3 גלים + 6 שאלות בוס (אפשר לפתוח "תקציר נוסחאות" בכל רגע!).'],
    7: ['המטרה: לנהל מכונות וירטואליות והיפרביזורים בענן ללא התנגשויות.', 'איך משחקים: קבלו החלטות על Type-1/2, Shadow Page Tables ו-Live Migration בכל תרחיש.', 'ניצחון: סיימו 3 גלים + 6 שאלות בוס כדי לכבוש את פרק 7!'],
    8: ['המטרה: לשמור על קוהרנטיות מטמון (MESI) ואיזון עומסים בריבוי ליבות.', 'איך משחקים: בחרו את מצב ה-MESI הנכון או את אסטרטגיית התזמון (NUMA/Gang) בכל תרחיש.', 'ניצחון: פתרו 12 תרחישים + 6 שאלות בוס להשלמת פרק 8!'],
    9: ['המטרה: להגן על המערכת בעזרת ACL, Capabilities וזיהוי תקיפות אבטחה.', 'איך משחקים: אפשרו או חסמו גישה בכל תרחיש לפי עקרון ההרשאה המינימלית.', 'ניצחון: חסימת כל הפרצות ב-3 גלים + 6 שאלות בוס משלימה את פרק 9!'],
    10: ['המטרה: להשלים את גמר הקורס — חיווט קריאות מערכת ב-xv6, תזמון Linux CFS ומכולות Docker.', 'איך משחקים: ענו על 12 תרחישים מעשיים מהקרנל ומ-Docker ופתרו את קרב הבוס הסופי.', 'ניצחון: סיום 3 הגלים + 6 שאלות הבוס מזכה בגביע גמר קורס 20594!']
  };

  function injectGameGuideIfNeeded() {
    var titleEl = document.getElementById('w8-stage-title');
    var bodyEl = document.getElementById('w8-stage-body');
    if (!titleEl || !bodyEl) return;
    var m = (titleEl.textContent || '').match(/משחק סיום פרק\s*(\d+)/);
    if (!m) return;
    var ch = parseInt(m[1], 10);
    if (!GAME_GUIDES[ch] || bodyEl.querySelector('.v15-game-guide')) return;
    var steps = GAME_GUIDES[ch];
    var box = document.createElement('div');
    box.className = 'v15-game-guide';
    box.innerHTML =
      '<div class="v15-game-guide-title">🎮 איך משחקים במשחק הבונוס של פרק ' + ch + '?</div>' +
      '<ol><li>' + steps[0] + '</li><li>' + steps[1] + '</li><li>' + steps[2] + '</li></ol>';
    bodyEl.insertBefore(box, bodyEl.firstChild);
  }

  // Hook into stage-body & map-root mutations cleanly
  setTimeout(function () {
    applyNanoBananaNodeBadges();
    syncChapterOnScroll(false);
  }, 500);
  setTimeout(function () {
    applyNanoBananaNodeBadges();
    syncChapterOnScroll(false);
  }, 1500);

  var stageBody = document.getElementById('w8-stage-body');
  if (stageBody) {
    var gmo = new MutationObserver(function () { injectGameGuideIfNeeded(); });
    gmo.observe(stageBody, { childList: true });
  }
})();


/* === v17.0 COURSEMAN: SEAMLESS 9:16 VERTICAL CHAPTER BACKGROUNDS + REMOVE PEEK BUTTONS === */
(function () {
  'use strict';
  async function applyV17SeamlessBackgroundsAndCleanMap() {
    try {
      // Remove all peek buttons completely
      document.querySelectorAll('.w8-peek-btn').forEach(function (el) { el.remove(); });
      if (!window.OpenU || typeof window.OpenU.loadBundle !== 'function') return;
      var bgData = (window.OpenU.getBundleSync && window.OpenU.getBundleSync('bgSeamlessV17')) ||
                   await window.OpenU.loadBundle('bgSeamlessV17');
      if (!bgData || !bgData.chapters) return;

      document.querySelectorAll('.w8-chapter-band[data-chapter]').forEach(function (band) {
        var ch = String(band.getAttribute('data-chapter') || '1');
        var url = bgData.chapters[ch];
        if (!url) return;
        var bgDiv = band.querySelector('.v11-band-art') || band.querySelector('.v11-band-bg');
        if (!bgDiv) {
          bgDiv = document.createElement('div');
          bgDiv.className = 'v11-band-art';
          band.insertBefore(bgDiv, band.firstChild);
        }
        bgDiv.style.backgroundImage = 'url("' + url + '")';
        bgDiv.style.backgroundSize = 'cover';
        bgDiv.style.backgroundPosition = 'center center';
        bgDiv.style.backgroundRepeat = 'no-repeat';
      });

      // Also sync fixed world backdrop to Chapter 1 seamless art initially & on chapter change
      var wb = document.getElementById('w8-world-backdrop');
      if (wb && bgData.chapters['1']) {
        wb.style.backgroundImage = 'url("' + bgData.chapters['1'] + '")';
        wb.style.backgroundSize = 'cover';
        wb.style.backgroundPosition = 'center center';
        wb.style.backgroundRepeat = 'no-repeat';
        wb.style.opacity = '0.45';
      }
      if (window.OpenU.EventBus && window.OpenU.EventBus.on) {
        window.OpenU.EventBus.on('map:chapterVisible', function (ev) {
          var ch = ev && ev.chapter ? String(ev.chapter) : '1';
          if (wb && bgData.chapters[ch]) {
            wb.style.backgroundImage = 'url("' + bgData.chapters[ch] + '")';
          }
        });
      }
    } catch (_) {}
  }

  setTimeout(applyV17SeamlessBackgroundsAndCleanMap, 600);
  setTimeout(applyV17SeamlessBackgroundsAndCleanMap, 1500);
  setTimeout(applyV17SeamlessBackgroundsAndCleanMap, 3000);
  if (window.OpenU && window.OpenU.EventBus && window.OpenU.EventBus.on) {
    window.OpenU.EventBus.on('v13:visualAssetsReady', applyV17SeamlessBackgroundsAndCleanMap);
  }
})();
