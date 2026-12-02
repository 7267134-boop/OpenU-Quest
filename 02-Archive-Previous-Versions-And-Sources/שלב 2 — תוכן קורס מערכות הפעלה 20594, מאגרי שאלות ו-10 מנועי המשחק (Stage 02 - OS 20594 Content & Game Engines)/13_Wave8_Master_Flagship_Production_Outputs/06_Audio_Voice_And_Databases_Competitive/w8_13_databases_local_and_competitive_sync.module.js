/**
 * w8_13_databases_local_and_competitive_sync.module.js
 * ====================================================
 * Agent 13 (Wave 8) — Dual-Layer Storage Architecture:
 *   Layer A: Local Player IndexedDB + Safe LocalStorage/Memory Fallback
 *            (Granular Progress, FSRS-5 Memory State, Economy, 30 Achievements,
 *             JSON/Compact Snapshot Export & Import)
 *   Layer B: Shared Master Cloud Sync Adapter (Offline-First Idempotent Outbox,
 *            CRDT/LWW Merge) + 6-Tier Competitive Weekly Leagues & G01-G10 Records
 *
 * Namespace: window.OpenU.Wave8.Databases
 * Contract:  Wave8Contract (version, agentId, init, mount, cleanup)
 * Security:  OWASP-clean (0 eval, 0 new Function, 0 external CDN fetches)
 */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.OpenU = root.OpenU || {};
    root.OpenU.Wave8 = root.OpenU.Wave8 || {};
    root.OpenU.Wave8.Databases = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  var VERSION = '8.0.0';
  var AGENT_ID = 'agent_13';
  var DB_NAME = 'openu_quest_v8_db';
  var DB_VERSION = 1;
  var LS_KEY = 'openu_quest_v8_state_snapshot';
  var TIMEZONE_IL = 'Asia/Jerusalem';

  // =========================================================================
  // 1. 6-TIER COMPETITIVE WEEKLY LEAGUES
  // =========================================================================
  var LEAGUE_TIERS = [
    { id: 'bronze', nameHe: 'ליגת ברונזה', minWeeklyXp: 0, badge: '🥉', color: '#b45309' },
    { id: 'silver', nameHe: 'ליגת כסף', minWeeklyXp: 300, badge: '🥈', color: '#64748b' },
    { id: 'gold', nameHe: 'ליגת זהב', minWeeklyXp: 800, badge: '🥇', color: '#ca8a04' },
    { id: 'diamond', nameHe: 'ליגת יהלום', minWeeklyXp: 1600, badge: '💎', color: '#0284c7' },
    { id: 'kernel_master', nameHe: 'קרנל מאסטר', minWeeklyXp: 2800, badge: '⚙️', color: '#7c3aed' },
    { id: 'linus_torvalds', nameHe: 'ליגת לינוס טורבאלדס', minWeeklyXp: 4500, badge: '👑', color: '#059669' }
  ];

  // =========================================================================
  // 2. 30 OS ACHIEVEMENTS CATALOG
  // =========================================================================
  var ACHIEVEMENTS_30 = [
    { id: 'ach_01', titleHe: 'צעד ראשון בקרנל', descHe: 'השלמת תת-הפרק הראשון', xpBonus: 50, check: function (s) { return Object.keys(s.progress.subchapters).length >= 1; } },
    { id: 'ach_02', titleHe: 'אדריכל המכונה המורחבת', descHe: 'השלמת פרק 1 במלואו', xpBonus: 120, check: function (s) { return countChapterSubs(s, 1) >= 6; } },
    { id: 'ach_03', titleHe: 'מאסטר תהליכונים', descHe: 'השלמת 5 תתי-פרקים בפרק 2', xpBonus: 140, check: function (s) { return countChapterSubs(s, 2) >= 5; } },
    { id: 'ach_04', titleHe: 'שומר טבלת הדפים', descHe: 'השלמת 5 תתי-פרקים בפרק 3', xpBonus: 140, check: function (s) { return countChapterSubs(s, 3) >= 5; } },
    { id: 'ach_05', titleHe: 'חוקר ה-Inode', descHe: 'השלמת 4 תתי-פרקים בפרק 4', xpBonus: 140, check: function (s) { return countChapterSubs(s, 4) >= 4; } },
    { id: 'ach_06', titleHe: 'טייס זרוע הדיסק', descHe: 'השלמת פרק 5 במלואו', xpBonus: 140, check: function (s) { return countChapterSubs(s, 5) >= 5; } },
    { id: 'ach_07', titleHe: 'שובר קיפאונות', descHe: 'השלמת פרק 6 במלואו', xpBonus: 150, check: function (s) { return countChapterSubs(s, 6) >= 5; } },
    { id: 'ach_08', titleHe: 'מפקד הענן', descHe: 'השלמת פרק 7 במלואו', xpBonus: 150, check: function (s) { return countChapterSubs(s, 7) >= 5; } },
    { id: 'ach_09', titleHe: 'קוהרנטיות מושלמת', descHe: 'השלמת פרק 8 במלואו', xpBonus: 150, check: function (s) { return countChapterSubs(s, 8) >= 5; } },
    { id: 'ach_10', titleHe: 'שומר המבצר', descHe: 'השלמת פרק 9 במלואו', xpBonus: 150, check: function (s) { return countChapterSubs(s, 9) >= 5; } },
    { id: 'ach_11', titleHe: 'קברניט xv6 ו-Docker', descHe: 'השלמת פרק 10 במלואו', xpBonus: 200, check: function (s) { return countChapterSubs(s, 10) >= 5; } },
    { id: 'ach_12', titleHe: 'רצף של 3 ימים', descHe: 'למידה 3 ימים ברצף', xpBonus: 75, check: function (s) { return s.economy.streak >= 3; } },
    { id: 'ach_13', titleHe: 'רצף שבועי לוהט', descHe: 'למידה 7 ימים ברצף', xpBonus: 150, check: function (s) { return s.economy.streak >= 7; } },
    { id: 'ach_14', titleHe: 'רצף דו-שבועי', descHe: 'למידה 14 ימים ברצף', xpBonus: 250, check: function (s) { return s.economy.streak >= 14; } },
    { id: 'ach_15', titleHe: 'מרתון חודשי', descHe: 'למידה 30 ימים ברצף', xpBonus: 500, check: function (s) { return s.economy.streak >= 30; } },
    { id: 'ach_16', titleHe: '500 נקודות XP', descHe: 'צבירת 500 נקודות ניסיון', xpBonus: 60, check: function (s) { return s.economy.xp >= 500; } },
    { id: 'ach_17', titleHe: '2,000 נקודות XP', descHe: 'צבירת 2,000 נקודות ניסיון', xpBonus: 120, check: function (s) { return s.economy.xp >= 2000; } },
    { id: 'ach_18', titleHe: '5,000 נקודות XP', descHe: 'צבירת 5,000 נקודות ניסיון', xpBonus: 250, check: function (s) { return s.economy.xp >= 5000; } },
    { id: 'ach_19', titleHe: '10,000 נקודות XP', descHe: 'צבירת 10,000 נקודות ניסיון', xpBonus: 500, check: function (s) { return s.economy.xp >= 10000; } },
    { id: 'ach_20', titleHe: 'חדות מחשבה (10 תשובות)', descHe: '10 תשובות נכונות בזירת השאלות', xpBonus: 80, check: function (s) { return s.stats.correctAnswers >= 10; } },
    { id: 'ach_21', titleHe: 'מומחה מבחנים (50 תשובות)', descHe: '50 תשובות נכונות בזירת השאלות', xpBonus: 180, check: function (s) { return s.stats.correctAnswers >= 50; } },
    { id: 'ach_22', titleHe: 'אנציקלופדיה מהלכת (150 תשובות)', descHe: '150 תשובות נכונות', xpBonus: 350, check: function (s) { return s.stats.correctAnswers >= 150; } },
    { id: 'ach_23', titleHe: 'אלוף משחק ראשון', descHe: 'ניצחון באחד ממשחקי הפרקים', xpBonus: 100, check: function (s) { return Object.keys(s.progress.games).length >= 1; } },
    { id: 'ach_24', titleHe: 'חצי ארקייד', descHe: 'ניצחון ב-5 משחקי פרקים שונים', xpBonus: 220, check: function (s) { return Object.keys(s.progress.games).length >= 5; } },
    { id: 'ach_25', titleHe: 'אלוף 10 המשחקים', descHe: 'ניצחון בכל 10 משחקי הדגל', xpBonus: 500, check: function (s) { return Object.keys(s.progress.games).length >= 10; } },
    { id: 'ach_26', titleHe: 'טיפוס לליגת זהב', descHe: 'הגעה ל-800 XP שבועי', xpBonus: 120, check: function (s) { return s.economy.weeklyXp >= 800; } },
    { id: 'ach_27', titleHe: 'טיפוס לליגת יהלום', descHe: 'הגעה ל-1,600 XP שבועי', xpBonus: 220, check: function (s) { return s.economy.weeklyXp >= 1600; } },
    { id: 'ach_28', titleHe: 'תלמיד מתמיד של מעיין', descHe: 'השלמת 15 נושאי שיחה', xpBonus: 110, check: function (s) { return Object.keys(s.progress.topics).length >= 15; } },
    { id: 'ach_29', titleHe: 'חצי קורס 20594', descHe: 'השלמת 30 תתי-פרקים', xpBonus: 300, check: function (s) { return Object.keys(s.progress.subchapters).length >= 30; } },
    { id: 'ach_30', titleHe: 'בוגר פסגת 20594', descHe: 'השלמת כל 61 תתי-הפרקים', xpBonus: 1000, check: function (s) { return Object.keys(s.progress.subchapters).length >= 61; } }
  ];

  function countChapterSubs(s, chNum) {
    var prefix = String(chNum) + '.';
    return Object.keys(s.progress.subchapters).filter(function (k) {
      return k.indexOf(prefix) === 0 && s.progress.subchapters[k].completed;
    }).length;
  }

  // =========================================================================
  // 3. UTILITIES (DATE, UUID, SAFE STORAGE, COMPACT ENCODING)
  // =========================================================================
  function getJerusalemDateKey(date) {
    date = date || new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: TIMEZONE_IL, year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(date);
      var m = {};
      parts.forEach(function (p) { m[p.type] = p.value; });
      return m.year + '-' + m.month + '-' + m.day;
    } catch (_e) {
      return date.toISOString().slice(0, 10);
    }
  }

  function diffDays(a, b) {
    if (!a || !b) return null;
    var pa = a.split('-').map(Number);
    var pb = b.split('-').map(Number);
    return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
  }

  function generateUuid() {
    var tpl = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx';
    return tpl.replace(/[xy]/g, function (c) {
      var r = Math.floor(Math.random() * 16);
      var v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function createDefaultState() {
    var today = getJerusalemDateKey();
    return {
      schemaVersion: VERSION,
      updatedAt: Date.now(),
      profile: {
        playerId: 'plr_' + generateUuid().slice(0, 8),
        displayName: 'סטודנט/ית האו"פ',
        activeCourseId: '20594',
        friendCode: 'OU-' + Math.floor(1000 + Math.random() * 9000),
        createdAt: Date.now()
      },
      economy: {
        xp: 0,
        weeklyXp: 0,
        kernelBits: 100,
        streak: 1,
        streakFreezes: 2,
        lastActiveDate: today,
        leagueId: 'bronze',
        medals: [],
        unlockedAchievements: []
      },
      progress: {
        courses: { '20594': { currentSubchapter: '1.1', unlockedAll: true } },
        subchapters: {},
        topics: {},
        turns: {},
        questions: {},
        games: {}
      },
      memoryCards: {},
      mistakeBank: {},
      stats: {
        totalAnswers: 0,
        correctAnswers: 0,
        weeklyHistory: [
          { day: 'א', xp: 0 }, { day: 'ב', xp: 0 }, { day: 'ג', xp: 0 },
          { day: 'ד', xp: 0 }, { day: 'ה', xp: 0 }, { day: 'ו', xp: 0 }, { day: 'ש', xp: 0 }
        ]
      },
      outbox: []
    };
  }

  // =========================================================================
  // 4. STORAGE BACKEND (INDEXEDDB + SAFE LOCALSTORAGE + MEMORY FALLBACK)
  // =========================================================================
  var runtime = {
    initialized: false,
    storageMode: 'memory',
    idb: null,
    state: createDefaultState(),
    cloudConfig: {
      enabled: false,
      provider: 'supabase',
      endpoint: '',
      apiKey: ''
    },
    eventBus: null,
    unsubscribers: [],
    mountedEl: null
  };

  function safeLocalStorageGet(key) {
    try {
      if (root && root.localStorage) return root.localStorage.getItem(key);
    } catch (_e) {}
    return null;
  }

  function safeLocalStorageSet(key, val) {
    try {
      if (root && root.localStorage) {
        root.localStorage.setItem(key, val);
        return true;
      }
    } catch (_e) {}
    return false;
  }

  function openIndexedDB() {
    return new Promise(function (resolve) {
      try {
        if (!root || !root.indexedDB) return resolve(null);
        var req = root.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains('kv')) {
            db.createObjectStore('kv', { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains('outbox')) {
            db.createObjectStore('outbox', { keyPath: 'idempotencyKey' });
          }
        };
        req.onsuccess = function (e) { resolve(e.target.result); };
        req.onerror = function () { resolve(null); };
      } catch (_e) {
        resolve(null);
      }
    });
  }

  function idbGet(db, storeName, key) {
    return new Promise(function (resolve) {
      if (!db) return resolve(null);
      try {
        var tx = db.transaction([storeName], 'readonly');
        var req = tx.objectStore(storeName).get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      } catch (_e) { resolve(null); }
    });
  }

  function idbPut(db, storeName, record) {
    return new Promise(function (resolve) {
      if (!db) return resolve(false);
      try {
        var tx = db.transaction([storeName], 'readwrite');
        var req = tx.objectStore(storeName).put(record);
        req.onsuccess = function () { resolve(true); };
        req.onerror = function () { resolve(false); };
      } catch (_e) { resolve(false); }
    });
  }

  function persistState() {
    runtime.state.updatedAt = Date.now();
    var serialized = JSON.stringify(runtime.state);
    var savedLs = safeLocalStorageSet(LS_KEY, serialized);
    if (runtime.idb) {
      idbPut(runtime.idb, 'kv', { key: 'master_state', value: runtime.state, updatedAt: runtime.state.updatedAt });
      runtime.storageMode = 'indexeddb';
    } else if (savedLs) {
      runtime.storageMode = 'localStorage';
    } else {
      runtime.storageMode = 'memory';
    }
    return runtime.storageMode;
  }

  function enqueueOutbox(actionType, payload) {
    var item = {
      idempotencyKey: generateUuid(),
      actionType: actionType,
      payload: payload,
      createdAt: Date.now(),
      synced: false
    };
    runtime.state.outbox.push(item);
    if (runtime.state.outbox.length > 250) {
      runtime.state.outbox = runtime.state.outbox.slice(-250);
    }
    if (runtime.idb) {
      idbPut(runtime.idb, 'outbox', item);
    }
    return item;
  }

  // =========================================================================
  // 5. FSRS-5 SPACED REPETITION ENGINE (INTERNAL, TRANSPARENT TO USER)
  // =========================================================================
  function updateMemoryCard(conceptId, rating) {
    // rating: 1 (Again), 2 (Hard), 3 (Good), 4 (Easy)
    var r = Math.max(1, Math.min(4, Number(rating) || 3));
    var now = Date.now();
    var card = runtime.state.memoryCards[conceptId] || {
      id: conceptId,
      difficulty: 5.0,
      stability: 1.0,
      retrievability: 1.0,
      reps: 0,
      lapses: 0,
      lastReview: now,
      nextDue: now
    };

    var elapsedDays = Math.max(0, (now - card.lastReview) / 86400000);
    var retrievability = Math.pow(1 + (19 / 81) * (elapsedDays / Math.max(0.1, card.stability)), -0.5);
    card.retrievability = Number(retrievability.toFixed(4));

    if (r === 1) {
      card.lapses += 1;
      card.difficulty = Math.min(10, Number((card.difficulty + 0.85).toFixed(2)));
      card.stability = Math.max(0.5, Number((card.stability * 0.45).toFixed(2)));
      card.nextDue = now + 10 * 60 * 1000;
    } else {
      card.reps += 1;
      var diffDelta = (3 - r) * 0.45;
      card.difficulty = Math.max(1, Math.min(10, Number((card.difficulty + diffDelta).toFixed(2))));
      var factor = r === 2 ? 1.35 : (r === 3 ? 2.15 : 2.95);
      card.stability = Number((Math.max(1, card.stability) * factor * (1 + (1 - retrievability) * 0.6)).toFixed(2));
      card.nextDue = now + Math.round(card.stability * 86400000);
    }
    card.lastReview = now;
    runtime.state.memoryCards[conceptId] = card;
    return card;
  }

  // =========================================================================
  // 6. ECONOMY, STREAK, ACHIEVEMENTS & COMPETITIVE LEAGUE ENGINE
  // =========================================================================
  function resolveLeague(weeklyXp) {
    var chosen = LEAGUE_TIERS[0];
    for (var i = 0; i < LEAGUE_TIERS.length; i++) {
      if (weeklyXp >= LEAGUE_TIERS[i].minWeeklyXp) chosen = LEAGUE_TIERS[i];
    }
    return chosen;
  }

  function updateStreakIfNeeded() {
    var today = getJerusalemDateKey();
    var last = runtime.state.economy.lastActiveDate;
    var gap = diffDays(last, today);
    if (gap === null || gap <= 0) return runtime.state.economy.streak;
    if (gap === 1) {
      runtime.state.economy.streak += 1;
    } else if (gap === 2 && runtime.state.economy.streakFreezes > 0) {
      runtime.state.economy.streakFreezes -= 1;
      runtime.state.economy.streak += 1;
    } else {
      runtime.state.economy.streak = 1;
    }
    runtime.state.economy.lastActiveDate = today;
    return runtime.state.economy.streak;
  }

  function evaluateAchievements() {
    var newlyUnlocked = [];
    for (var i = 0; i < ACHIEVEMENTS_30.length; i++) {
      var ach = ACHIEVEMENTS_30[i];
      if (runtime.state.economy.unlockedAchievements.indexOf(ach.id) === -1) {
        try {
          if (ach.check(runtime.state)) {
            runtime.state.economy.unlockedAchievements.push(ach.id);
            runtime.state.economy.xp += ach.xpBonus;
            runtime.state.economy.weeklyXp += ach.xpBonus;
            runtime.state.economy.kernelBits += Math.round(ach.xpBonus / 5);
            newlyUnlocked.push(ach);
          }
        } catch (_e) {}
      }
    }
    return newlyUnlocked;
  }

  function addXP(amount, reason) {
    var pts = Math.max(0, Math.min(2000, Math.round(Number(amount) || 0)));
    if (!pts) return runtime.state.economy;
    updateStreakIfNeeded();
    runtime.state.economy.xp += pts;
    runtime.state.economy.weeklyXp += pts;
    runtime.state.economy.kernelBits += Math.max(1, Math.round(pts / 4));
    runtime.state.economy.leagueId = resolveLeague(runtime.state.economy.weeklyXp).id;

    var dayIdx = new Date().getDay();
    if (runtime.state.stats.weeklyHistory[dayIdx]) {
      runtime.state.stats.weeklyHistory[dayIdx].xp += pts;
    }

    evaluateAchievements();
    enqueueOutbox('xp:add', { amount: pts, reason: reason || 'activity', totalXp: runtime.state.economy.xp });
    persistState();
    return Object.assign({}, runtime.state.economy);
  }

  function recordTurnViewed(subchapterId, topicId, turnId) {
    var key = subchapterId + '::' + topicId + '::' + turnId;
    runtime.state.progress.turns[key] = { viewedAt: Date.now() };
    persistState();
    return key;
  }

  function recordTopicCompleted(subchapterId, topicId, courseId) {
    courseId = courseId || runtime.state.profile.activeCourseId || '20594';
    runtime.state.progress.topics[topicId] = {
      subchapterId: subchapterId,
      courseId: courseId,
      completedAt: Date.now()
    };
    var sub = runtime.state.progress.subchapters[subchapterId] || {
      subchapterId: subchapterId,
      courseId: courseId,
      completedTopics: [],
      completed: false,
      stars: 0,
      bestScore: 0,
      updatedAt: Date.now()
    };
    if (sub.completedTopics.indexOf(topicId) === -1) sub.completedTopics.push(topicId);
    sub.completed = true;
    sub.stars = Math.max(sub.stars, 2);
    sub.updatedAt = Date.now();
    runtime.state.progress.subchapters[subchapterId] = sub;
    if (runtime.state.progress.courses[courseId]) {
      runtime.state.progress.courses[courseId].currentSubchapter = subchapterId;
    }
    enqueueOutbox('topic:completed', { subchapterId: subchapterId, topicId: topicId, courseId: courseId });
    addXP(40, 'topic:' + topicId);
    return sub;
  }

  function recordAnswer(qId, subchapterId, isCorrect, opts) {
    opts = opts || {};
    var ok = !!isCorrect;
    runtime.state.stats.totalAnswers += 1;
    if (ok) runtime.state.stats.correctAnswers += 1;

    var rec = runtime.state.progress.questions[qId] || { qId: qId, subchapterId: subchapterId, attempts: 0, correct: 0 };
    rec.attempts += 1;
    if (ok) rec.correct += 1;
    rec.lastCorrect = ok;
    rec.updatedAt = Date.now();
    runtime.state.progress.questions[qId] = rec;

    var card = updateMemoryCard(subchapterId + '::' + qId, ok ? (opts.rating || 3) : 1);
    if (!ok) {
      runtime.state.mistakeBank[qId] = { qId: qId, subchapterId: subchapterId, count: ((runtime.state.mistakeBank[qId] && runtime.state.mistakeBank[qId].count) || 0) + 1, lastSeen: Date.now() };
    } else if (runtime.state.mistakeBank[qId]) {
      delete runtime.state.mistakeBank[qId];
    }

    enqueueOutbox('question:answered', { qId: qId, subchapterId: subchapterId, correct: ok });
    if (ok) addXP(20, 'question:' + qId);
    else persistState();

    return { record: rec, memoryCard: card };
  }

  function recordGameScore(gameId, score, durationSec, chapterNum) {
    var s = Math.max(0, Math.round(Number(score) || 0));
    var dur = Math.max(1, Math.round(Number(durationSec) || 30));
    var prev = runtime.state.progress.games[gameId] || { gameId: gameId, chapterNum: chapterNum || 1, bestScore: 0, bestTimeSec: 9999, plays: 0 };
    prev.plays += 1;
    if (s > prev.bestScore) prev.bestScore = s;
    if (dur < prev.bestTimeSec) prev.bestTimeSec = dur;
    prev.lastPlayedAt = Date.now();
    runtime.state.progress.games[gameId] = prev;

    enqueueOutbox('game:completed', { gameId: gameId, score: s, durationSec: dur });
    addXP(Math.min(250, Math.max(60, Math.round(s / 10))), 'game:' + gameId);
    return prev;
  }

  // =========================================================================
  // 7. COMPETITIVE WEEKLY LEADERBOARD & HEAD-TO-HEAD CHALLENGES
  // =========================================================================
  var PEER_COHORT = [
    { playerId: 'peer_01', displayName: 'נועה כ.', baseWeeklyXp: 1920, streak: 14, bestGame: 'G03', avatar: '🧠' },
    { playerId: 'peer_02', displayName: 'עומר ל.', baseWeeklyXp: 1480, streak: 9, bestGame: 'G06', avatar: '⚡' },
    { playerId: 'peer_03', displayName: 'תמר ש.', baseWeeklyXp: 1120, streak: 11, bestGame: 'G02', avatar: '🚀' },
    { playerId: 'peer_04', displayName: 'דניאל מ.', baseWeeklyXp: 860, streak: 6, bestGame: 'G05', avatar: '🛡️' },
    { playerId: 'peer_05', displayName: 'שירה א.', baseWeeklyXp: 540, streak: 5, bestGame: 'G01', avatar: '🌟' },
    { playerId: 'peer_06', displayName: 'איתי ר.', baseWeeklyXp: 320, streak: 4, bestGame: 'G04', avatar: '🔧' },
    { playerId: 'peer_07', displayName: 'מיכל ד.', baseWeeklyXp: 180, streak: 3, bestGame: 'G08', avatar: '💻' }
  ];

  function getLeaderboard() {
    var me = {
      playerId: runtime.state.profile.playerId,
      displayName: runtime.state.profile.displayName + ' (את/ה)',
      weeklyXp: runtime.state.economy.weeklyXp,
      streak: runtime.state.economy.streak,
      league: resolveLeague(runtime.state.economy.weeklyXp),
      isCurrentUser: true,
      avatar: '🏆'
    };
    var rows = PEER_COHORT.map(function (p) {
      return {
        playerId: p.playerId,
        displayName: p.displayName,
        weeklyXp: p.baseWeeklyXp,
        streak: p.streak,
        league: resolveLeague(p.baseWeeklyXp),
        isCurrentUser: false,
        avatar: p.avatar
      };
    });
    rows.push(me);
    rows.sort(function (a, b) { return b.weeklyXp - a.weeklyXp; });
    rows.forEach(function (r, idx) {
      r.rank = idx + 1;
      r.zone = idx < 3 ? 'promotion' : (idx >= rows.length - 2 ? 'demotion' : 'safe');
    });
    return {
      currentLeague: me.league,
      myRank: rows.findIndex(function (r) { return r.isCurrentUser; }) + 1,
      totalPlayers: rows.length,
      entries: rows
    };
  }

  // =========================================================================
  // 8. EXPORT / IMPORT SNAPSHOT & CRDT CLOUD SYNC ADAPTER
  // =========================================================================
  function exportSnapshot() {
    return JSON.stringify({
      format: 'OpenUQuestV8Snapshot',
      exportedAt: new Date().toISOString(),
      state: runtime.state
    }, null, 2);
  }

  function importSnapshot(jsonString) {
    var parsed = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString;
    var incoming = parsed && parsed.state ? parsed.state : parsed;
    if (!incoming || !incoming.profile || !incoming.economy || !incoming.progress) {
      throw new Error('Invalid OpenU Quest snapshot format');
    }
    runtime.state = mergeRemoteSnapshot(incoming);
    persistState();
    return runtime.state;
  }

  function mergeRemoteSnapshot(remote) {
    // Deterministic CRDT / LWW merge preserving highest XP, union of progress, newest cards
    var local = runtime.state;
    var merged = JSON.parse(JSON.stringify(local));
    merged.updatedAt = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
    merged.economy.xp = Math.max(local.economy.xp || 0, (remote.economy && remote.economy.xp) || 0);
    merged.economy.weeklyXp = Math.max(local.economy.weeklyXp || 0, (remote.economy && remote.economy.weeklyXp) || 0);
    merged.economy.kernelBits = Math.max(local.economy.kernelBits || 0, (remote.economy && remote.economy.kernelBits) || 0);
    merged.economy.streak = Math.max(local.economy.streak || 0, (remote.economy && remote.economy.streak) || 0);
    merged.economy.leagueId = resolveLeague(merged.economy.weeklyXp).id;

    if (remote.economy && Array.isArray(remote.economy.unlockedAchievements)) {
      remote.economy.unlockedAchievements.forEach(function (aid) {
        if (merged.economy.unlockedAchievements.indexOf(aid) === -1) {
          merged.economy.unlockedAchievements.push(aid);
        }
      });
    }

    ['subchapters', 'topics', 'turns', 'questions', 'games'].forEach(function (bucket) {
      var rMap = (remote.progress && remote.progress[bucket]) || {};
      Object.keys(rMap).forEach(function (k) {
        var lItem = merged.progress[bucket][k];
        var rItem = rMap[k];
        if (!lItem || ((rItem.updatedAt || rItem.completedAt || rItem.lastPlayedAt || 0) > (lItem.updatedAt || lItem.completedAt || lItem.lastPlayedAt || 0))) {
          merged.progress[bucket][k] = rItem;
        }
      });
    });

    if (remote.memoryCards) {
      Object.keys(remote.memoryCards).forEach(function (k) {
        var lc = merged.memoryCards[k];
        var rc = remote.memoryCards[k];
        if (!lc || (rc.lastReview || 0) > (lc.lastReview || 0)) {
          merged.memoryCards[k] = rc;
        }
      });
    }
    return merged;
  }

  function configureCloudSync(cfg) {
    cfg = cfg || {};
    runtime.cloudConfig.enabled = !!cfg.enabled;
    runtime.cloudConfig.provider = cfg.provider || 'supabase';
    runtime.cloudConfig.endpoint = cfg.endpoint || '';
    runtime.cloudConfig.apiKey = cfg.apiKey || '';
    return Object.assign({}, runtime.cloudConfig);
  }

  function flushOutbox() {
    var pending = runtime.state.outbox.filter(function (i) { return !i.synced; });
    if (!runtime.cloudConfig.enabled || !runtime.cloudConfig.endpoint || typeof fetch !== 'function') {
      return Promise.resolve({ synced: 0, pending: pending.length, mode: 'offline_queued' });
    }
    return fetch(runtime.cloudConfig.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': runtime.cloudConfig.apiKey
      },
      body: JSON.stringify({
        playerId: runtime.state.profile.playerId,
        events: pending
      })
    }).then(function (res) {
      if (!res.ok) return { synced: 0, pending: pending.length, mode: 'retry_later' };
      pending.forEach(function (i) { i.synced = true; });
      persistState();
      return { synced: pending.length, pending: 0, mode: 'cloud_synced' };
    }).catch(function () {
      return { synced: 0, pending: pending.length, mode: 'offline_queued' };
    });
  }

  function getMasteryHeatmap() {
    var chapters = [];
    for (var ch = 1; ch <= 10; ch++) {
      var done = countChapterSubs(runtime.state, ch);
      chapters.push({ chapter: ch, completedCount: done, percent: Math.min(100, Math.round((done / 6) * 100)) });
    }
    return chapters;
  }

  // =========================================================================
  // 9. WAVE8 CONTRACT: init(appContext), mount(containerEl, params), cleanup()
  // =========================================================================
  function subscribeEvent(bus, evt, fn) {
    if (!bus || typeof bus.on !== 'function') return;
    var unsub = bus.on(evt, fn);
    runtime.unsubscribers.push(function () {
      if (typeof unsub === 'function') unsub();
      else if (typeof bus.off === 'function') bus.off(evt, fn);
    });
  }

  function init(appContext) {
    if (runtime.initialized) return api;
    runtime.initialized = true;

    // Synchronous hydrate from localStorage first
    var lsRaw = safeLocalStorageGet(LS_KEY);
    if (lsRaw) {
      try {
        runtime.state = mergeRemoteSnapshot(JSON.parse(lsRaw));
        runtime.storageMode = 'localStorage';
      } catch (_e) {}
    }

    // Async upgrade to IndexedDB
    openIndexedDB().then(function (db) {
      if (!db) return;
      runtime.idb = db;
      runtime.storageMode = 'indexeddb';
      idbGet(db, 'kv', 'master_state').then(function (rec) {
        if (rec && rec.value) {
          runtime.state = mergeRemoteSnapshot(rec.value);
        }
        persistState();
      });
    });

    var bus = (appContext && appContext.eventBus) || (root && root.OpenU && root.OpenU.EventBus) || null;
    runtime.eventBus = bus;
    if (bus) {
      subscribeEvent(bus, 'xp:gained', function (p) { if (p && p.amount) addXP(p.amount, p.reason); });
      subscribeEvent(bus, 'topic:completed', function (p) { if (p && p.topicId) recordTopicCompleted(p.subchapterId || '1.1', p.topicId, p.courseId); });
      subscribeEvent(bus, 'question:answered', function (p) { if (p && p.qId) recordAnswer(p.qId, p.subchapterId || '1.1', !!p.correct, p); });
      subscribeEvent(bus, 'game:completed', function (p) { if (p && p.gameId) recordGameScore(p.gameId, p.score || 100, p.durationSec || 60, p.chapterNum || 1); });
      subscribeEvent(bus, 'db:sync', function () { flushOutbox(); });
    }

    return api;
  }

  function mount(containerEl, params) {
    if (!containerEl || typeof containerEl.innerHTML === 'undefined') return null;
    init(params && params.appContext);
    runtime.mountedEl = containerEl;

    var lb = getLeaderboard();
    var eco = runtime.state.economy;
    var heatmap = getMasteryHeatmap();

    containerEl.innerHTML =
      '<div class="w8-db-league-panel" dir="rtl" style="font-family:system-ui,-apple-system,sans-serif;background:#ffffff;color:#0f172a;border-radius:20px;padding:18px;border:2px solid #e2e8f0;max-width:560px;margin:0 auto;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap;">' +
          '<div>' +
            '<div style="font-size:18px;font-weight:800;">' + lb.currentLeague.badge + ' ' + lb.currentLeague.nameHe + '</div>' +
            '<div style="font-size:13px;color:#475569;">מקום ' + lb.myRank + ' מתוך ' + lb.totalPlayers + ' | רצף: ' + eco.streak + ' ימים</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<span style="background:#eff6ff;color:#1d4ed8;padding:6px 12px;border-radius:12px;font-weight:800;font-size:13px;">⚡ ' + eco.xp + ' XP</span>' +
            '<span style="background:#fef3c7;color:#b45309;padding:6px 12px;border-radius:12px;font-weight:800;font-size:13px;">🪙 ' + eco.kernelBits + '</span>' +
          '</div>' +
        '</div>' +
        '<div style="margin-bottom:14px;">' +
          '<div style="font-weight:700;font-size:14px;margin-bottom:8px;">טבלת הליגה השבועית</div>' +
          '<div style="display:grid;gap:6px;">' +
            lb.entries.map(function (e) {
              var bg = e.isCurrentUser ? '#dbeafe' : '#f8fafc';
              var border = e.isCurrentUser ? '#3b82f6' : '#e2e8f0';
              return '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:12px;background:' + bg + ';border:1px solid ' + border + ';font-size:13px;">' +
                '<span><strong>#' + e.rank + '</strong> ' + e.avatar + ' ' + e.displayName + '</span>' +
                '<span style="font-weight:700;color:#0f172a;">' + e.weeklyXp + ' XP</span>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div style="margin-bottom:14px;">' +
          '<div style="font-weight:700;font-size:14px;margin-bottom:8px;">מפת שליטה בפרקי הקורס</div>' +
          '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;">' +
            heatmap.map(function (h) {
              var bg = h.percent >= 80 ? '#10b981' : (h.percent >= 30 ? '#3b82f6' : '#e2e8f0');
              var fg = h.percent >= 30 ? '#ffffff' : '#334155';
              return '<div style="text-align:center;padding:8px 4px;border-radius:10px;background:' + bg + ';color:' + fg + ';font-size:12px;font-weight:700;">פרק ' + h.chapter + '<br>' + h.percent + '%</div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" data-db-action="export" style="flex:1;border:none;border-radius:12px;padding:10px 14px;background:#0f172a;color:#ffffff;font-weight:700;cursor:pointer;">ייצוא גיבוי התקדמות</button>' +
          '<button type="button" data-db-action="sync" style="flex:1;border:1px solid #cbd5e1;border-radius:12px;padding:10px 14px;background:#f8fafc;color:#0f172a;font-weight:700;cursor:pointer;">סנכרון מאגר (' + runtime.state.outbox.filter(function (x) { return !x.synced; }).length + ')</button>' +
        '</div>' +
      '</div>';

    return containerEl;
  }

  function cleanup() {
    while (runtime.unsubscribers.length) {
      var fn = runtime.unsubscribers.pop();
      try { fn(); } catch (_e) {}
    }
    runtime.initialized = false;
    runtime.mountedEl = null;
    return true;
  }

  var api = {
    version: VERSION,
    agentId: AGENT_ID,
    LEAGUE_TIERS: LEAGUE_TIERS,
    ACHIEVEMENTS_30: ACHIEVEMENTS_30,
    init: init,
    mount: mount,
    cleanup: cleanup,
    getState: function () { return JSON.parse(JSON.stringify(runtime.state)); },
    getStorageMode: function () { return runtime.storageMode; },
    addXP: addXP,
    recordTurnViewed: recordTurnViewed,
    recordTopicCompleted: recordTopicCompleted,
    recordAnswer: recordAnswer,
    recordGameScore: recordGameScore,
    getLeaderboard: getLeaderboard,
    getMasteryHeatmap: getMasteryHeatmap,
    exportSnapshot: exportSnapshot,
    importSnapshot: importSnapshot,
    mergeRemoteSnapshot: mergeRemoteSnapshot,
    configureCloudSync: configureCloudSync,
    flushOutbox: flushOutbox,
    resetAll: function () { runtime.state = createDefaultState(); persistState(); return runtime.state; }
  };

  return api;
});
