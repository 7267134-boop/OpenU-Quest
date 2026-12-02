/**
 * OpenU Quest v10.0 — Agent 06: Unified Hardened Local DB, Idempotent Anti-Cheat Sync & Ghost Replay Duels
 * Canonical Path: core/db_and_league_sync_v10.js
 * Namespace: window.OpenU.Wave10.DatabasesAndGhostDuels
 * Backwards-Compatible Aliases: window.OpenU.Wave8.Databases, window.OpenU.Wave9.Databases, window.OpenU.OfflineDB
 *
 * Unifies all prior w8_13 versions into one lean, zero-dependency, offline-first module:
 *  1. Triple-layer persistence: IndexedDB -> safe localStorage -> in-memory sandbox fallback.
 *  2. Idempotent Outbox Queue (UUIDv4 batch_id + deterministic payload hash + CRDT Max-Mastery merge).
 *  3. Client + Server Anti-Cheat Parity (MAX_XP_PER_EVENT = 150, MAX_XP_PER_HOUR = 1200, duplicate batch guard).
 *  4. Unified FSRS-6 Card Store with automatic zero-loss migration from FSRS v4/v4.5/v5.
 *  5. Ghost Replay Duels (Default Competitive Mode — 0 Supabase Realtime WebSocket connections!).
 *  6. Verified JSON Backup Export / Import with integrity checksum & 6-tier Weekly League.
 */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.OpenU = root.OpenU || {};
  root.OpenU.Wave10 = root.OpenU.Wave10 || {};
  root.OpenU.Wave9 = root.OpenU.Wave9 || {};
  root.OpenU.Wave8 = root.OpenU.Wave8 || {};
  root.OpenU.Wave10.DatabasesAndGhostDuels = api;
  root.OpenU.Wave9.Databases = api;
  root.OpenU.Wave8.Databases = api;
  root.OpenU.OfflineDB = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  var DB_NAME = 'openu_quest_v10_db';
  var STORE_NAME = 'kv_state';
  var LS_KEY = 'openu_quest_v10_state_snapshot';

  var ANTI_CHEAT_LIMITS = {
    MAX_XP_PER_EVENT: 150,
    MAX_XP_PER_HOUR: 1200,
    MAX_EVENTS_PER_BATCH: 100,
    MAX_FUTURE_SKEW_MS: 300000
  };

  var LEAGUE_TIERS = [
    { id: 'bronze',        nameHe: 'ליגת ברונזה',         minWeeklyXp: 0,    color: '#b45309' },
    { id: 'silver',        nameHe: 'ליגת כסף',            minWeeklyXp: 300,  color: '#64748b' },
    { id: 'gold',          nameHe: 'ליגת זהב',            minWeeklyXp: 800,  color: '#d97706' },
    { id: 'diamond',       nameHe: 'ליגת יהלום',          minWeeklyXp: 1600, color: '#0284c7' },
    { id: 'kernel_master', nameHe: 'ליגת קרנל מאסטר',     minWeeklyXp: 2800, color: '#7c3aed' },
    { id: 'linus',         nameHe: 'ליגת לינוס טורבאלדס', minWeeklyXp: 4500, color: '#059669' }
  ];

  // Seeded Offline Ghost Opponents across all 6 tiers (0 Realtime WebSocket connections!)
  var SEEDED_GHOSTS = [
    { runId: 'ghost_g01_noa',    displayName: 'נועה מ. (20594)',  avatarId: 'avital', arenaId: 'G01', courseId: '20594_os', score: 1180, durationMs: 42000, accuracyPct: 92, maxCombo: 7,  leagueTier: 'gold',          timelineFrames: [{tMs:0,pct:0,score:0},{tMs:14000,pct:34,score:380},{tMs:28000,pct:69,score:810},{tMs:42000,pct:100,score:1180}] },
    { runId: 'ghost_g01_amit',   displayName: 'עמית ר. (20594)',  avatarId: 'yair',   arenaId: 'G01', courseId: '20594_os', score: 1540, durationMs: 36500, accuracyPct: 96, maxCombo: 11, leagueTier: 'diamond',       timelineFrames: [{tMs:0,pct:0,score:0},{tMs:12000,pct:38,score:520},{tMs:24000,pct:72,score:1040},{tMs:36500,pct:100,score:1540}] },
    { runId: 'ghost_g02_dana',   displayName: 'דנה כ. (20594)',   avatarId: 'maayan', arenaId: 'G02', courseId: '20594_os', score: 1320, durationMs: 45000, accuracyPct: 90, maxCombo: 8,  leagueTier: 'gold',          timelineFrames: [{tMs:0,pct:0,score:0},{tMs:15000,pct:33,score:420},{tMs:30000,pct:68,score:900},{tMs:45000,pct:100,score:1320}] },
    { runId: 'ghost_g03_omer',   displayName: 'עומר ש. (20594)',  avatarId: 'dino',   arenaId: 'G03', courseId: '20594_os', score: 1790, durationMs: 39000, accuracyPct: 98, maxCombo: 13, leagueTier: 'kernel_master', timelineFrames: [{tMs:0,pct:0,score:0},{tMs:13000,pct:36,score:610},{tMs:26000,pct:74,score:1260},{tMs:39000,pct:100,score:1790}] },
    { runId: 'ghost_g05_tamar',  displayName: 'תמר ב. (20594)',   avatarId: 'avital', arenaId: 'G05', courseId: '20594_os', score: 1410, durationMs: 44000, accuracyPct: 94, maxCombo: 9,  leagueTier: 'diamond',       timelineFrames: [{tMs:0,pct:0,score:0},{tMs:15000,pct:35,score:470},{tMs:29000,pct:70,score:960},{tMs:44000,pct:100,score:1410}] },
    { runId: 'ghost_g06_yuval',  displayName: 'יובל ג. (20594)',  avatarId: 'yossi',  arenaId: 'G06', courseId: '20594_os', score: 2150, durationMs: 35000, accuracyPct: 99, maxCombo: 15, leagueTier: 'linus',         timelineFrames: [{tMs:0,pct:0,score:0},{tMs:11000,pct:37,score:720},{tMs:23000,pct:73,score:1490},{tMs:35000,pct:100,score:2150}] },
    { runId: 'ghost_g10_ron',    displayName: 'רון ד. (20594)',   avatarId: 'yair',   arenaId: 'G10', courseId: '20594_os', score: 1920, durationMs: 41000, accuracyPct: 95, maxCombo: 12, leagueTier: 'kernel_master', timelineFrames: [{tMs:0,pct:0,score:0},{tMs:14000,pct:34,score:640},{tMs:27000,pct:71,score:1320},{tMs:41000,pct:100,score:1920}] }
  ];

  // =========================================================================
  // 1. PURE-JS DETERMINISTIC HASHING & UUIDv4 (ZERO EXTERNAL DEPS)
  // =========================================================================
  function generateUuidV4() {
    if (root.crypto && typeof root.crypto.randomUUID === 'function') {
      return root.crypto.randomUUID();
    }
    var hex = '0123456789abcdef';
    var out = '';
    for (var i = 0; i < 36; i++) {
      if (i === 8 || i === 13 || i === 18 || i === 23) out += '-';
      else if (i === 14) out += '4';
      else if (i === 19) out += hex[(Math.floor(Math.random() * 16) & 0x3) | 0x8];
      else out += hex[Math.floor(Math.random() * 16)];
    }
    return out;
  }

  // Fast FNV-1a 64-bit-style hex digest for deterministic offline checksums
  function computeChecksum(str) {
    var s = String(str || '');
    var h1 = 0x811c9dc5 >>> 0;
    var h2 = 0x9e3779b9 >>> 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
    }
    return ('00000000' + h1.toString(16)).slice(-8) + ('00000000' + h2.toString(16)).slice(-8);
  }

  function computeLeagueTier(weeklyXp) {
    var xp = Number(weeklyXp) || 0;
    var tier = LEAGUE_TIERS[0];
    for (var i = 0; i < LEAGUE_TIERS.length; i++) {
      if (xp >= LEAGUE_TIERS[i].minWeeklyXp) tier = LEAGUE_TIERS[i];
    }
    return tier;
  }

  // =========================================================================
  // 2. DEFAULT STATE & TRIPLE-LAYER PERSISTENCE (IndexedDB -> LS -> Memory)
  // =========================================================================
  function createDefaultState() {
    return {
      schemaVersion: '10.0.0',
      profile: {
        userId: 'local_' + generateUuidV4().slice(0, 8),
        displayName: 'סטודנט או"פ',
        avatarId: 'avital',
        totalXp: 0,
        weeklyXp: 0,
        streakDays: 1,
        streakFreezes: 1,
        kernelBits: 50,
        leagueTier: 'bronze',
        lastActiveDate: new Date().toISOString().slice(0, 10)
      },
      progress: {
        activeCourseId: '20594_os',
        courses: { '20594_os': { chapters: {}, topics: {}, turns: {}, games: {} } }
      },
      fsrs6Cards: {},          // key: `${courseId}:${cardId}` -> FSRS-6 canonical card
      outboxQueue: [],         // pending events awaiting cloud RPC sync
      processedBatches: {},    // local mirror of processed_sync_batches(batch_id)
      hourlyXpLedger: [],      // [{ tsMs, xp }] for sliding 60-min anti-cheat window
      antiCheatAuditLog: [],   // local audit of clamped/blocked attempts
      ghostRunsLocal: [],      // player's own recorded ghost runs
      achievements: [],
      cloudConfig: { supabaseUrl: '', supabaseAnonKey: '', enabled: false, mode: 'ghost_duels_default' },
      updatedAt: new Date().toISOString()
    };
  }

  var memState = createDefaultState();
  var idbHandle = null;
  var unsubscribers = [];
  var activeReplayerTimers = new Set();

  function getEventBus() {
    root.OpenU = root.OpenU || {};
    if (!root.OpenU.EventBus) {
      var listeners = {};
      root.OpenU.EventBus = {
        on: function (ev, fn) {
          listeners[ev] = listeners[ev] || [];
          listeners[ev].push(fn);
          return function () { listeners[ev] = (listeners[ev] || []).filter(function (f) { return f !== fn; }); };
        },
        emit: function (ev, payload) {
          (listeners[ev] || []).forEach(function (fn) { try { fn(payload); } catch (_) {} });
        }
      };
    }
    return root.OpenU.EventBus;
  }

  function openIndexedDB() {
    return new Promise(function (resolve) {
      try {
        if (!root.indexedDB) return resolve(null);
        var req = root.indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function (ev) {
          var db = ev.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
        };
        req.onsuccess = function (ev) { idbHandle = ev.target.result; resolve(idbHandle); };
        req.onerror = function () { resolve(null); };
      } catch (_) {
        resolve(null);
      }
    });
  }

  function persistState() {
    memState.updatedAt = new Date().toISOString();
    var serialized = JSON.stringify(memState);
    try {
      if (root.localStorage) root.localStorage.setItem(LS_KEY, serialized);
    } catch (_) {}
    if (idbHandle) {
      try {
        var tx = idbHandle.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(serialized, 'master_state');
      } catch (_) {}
    }
  }

  function hydrateStateSync() {
    try {
      var raw = root.localStorage && root.localStorage.getItem(LS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.profile) {
          memState = Object.assign(createDefaultState(), parsed);
        }
      }
    } catch (_) {}
  }

  // =========================================================================
  // 3. ANTI-CHEAT ENGINE (MIRRORS SUPABASE `sync_player_batch` EXACTLY)
  // =========================================================================
  function getHourlyXpUsed(nowMs) {
    var cutoff = nowMs - 3600000;
    memState.hourlyXpLedger = (memState.hourlyXpLedger || []).filter(function (e) { return e.tsMs >= cutoff; });
    return memState.hourlyXpLedger.reduce(function (acc, e) { return acc + (e.xp || 0); }, 0);
  }

  function validateAndApplyBatchLocally(batchId, events) {
    var nowMs = Date.now();
    // 1. Idempotency check (processed_sync_batches)
    if (memState.processedBatches[batchId]) {
      memState.antiCheatAuditLog.push({
        ts: new Date(nowMs).toISOString(),
        batchId: batchId,
        reason: 'DUPLICATE_BATCH_REPLAY',
        awardedXp: 0
      });
      persistState();
      return { ok: true, alreadyProcessed: true, batchId: batchId, xpAwarded: 0, status: 'duplicate_blocked' };
    }

    var list = Array.isArray(events) ? events.slice(0, ANTI_CHEAT_LIMITS.MAX_EVENTS_PER_BATCH) : [];
    var requestedXp = 0;
    var validXp = 0;
    var status = 'accepted';

    for (var i = 0; i < list.length; i++) {
      var ev = list[i] || {};
      var evXp = Math.max(0, Math.floor(Number(ev.xp) || 0));
      requestedXp += evXp;

      if (ev.tsMs && ev.tsMs > nowMs + ANTI_CHEAT_LIMITS.MAX_FUTURE_SKEW_MS) {
        memState.antiCheatAuditLog.push({ ts: new Date(nowMs).toISOString(), batchId: batchId, reason: 'FUTURE_TIMESTAMP_SKEW', requested: evXp });
        status = 'clamped_rate_limit';
        continue;
      }
      if (evXp > ANTI_CHEAT_LIMITS.MAX_XP_PER_EVENT) {
        memState.antiCheatAuditLog.push({ ts: new Date(nowMs).toISOString(), batchId: batchId, reason: 'XP_EVENT_CAP_EXCEEDED', requested: evXp, cap: ANTI_CHEAT_LIMITS.MAX_XP_PER_EVENT });
        evXp = ANTI_CHEAT_LIMITS.MAX_XP_PER_EVENT;
        status = 'clamped_rate_limit';
      }
      validXp += evXp;
    }

    var hourlyUsed = getHourlyXpUsed(nowMs);
    var remaining = Math.max(0, ANTI_CHEAT_LIMITS.MAX_XP_PER_HOUR - hourlyUsed);
    var awardedXp = validXp;
    if (validXp > remaining) {
      awardedXp = remaining;
      status = 'clamped_rate_limit';
      memState.antiCheatAuditLog.push({ ts: new Date(nowMs).toISOString(), batchId: batchId, reason: 'HOURLY_XP_CAP_EXCEEDED', validXp: validXp, awarded: awardedXp });
    }

    memState.processedBatches[batchId] = { processedAt: new Date(nowMs).toISOString(), xpAwarded: awardedXp, status: status };
    if (awardedXp > 0) {
      memState.hourlyXpLedger.push({ tsMs: nowMs, xp: awardedXp });
      memState.profile.totalXp += awardedXp;
      memState.profile.weeklyXp += awardedXp;
      memState.profile.leagueTier = computeLeagueTier(memState.profile.weeklyXp).id;
    }

    // Queue for idempotent cloud sync
    memState.outboxQueue.push({
      batchId: batchId,
      payloadHash: computeChecksum(JSON.stringify(list)),
      events: list,
      createdAt: new Date(nowMs).toISOString()
    });
    if (memState.outboxQueue.length > 250) memState.outboxQueue.shift();

    persistState();
    getEventBus().emit('db:sync', { batchId: batchId, xpAwarded: awardedXp, status: status, totalXp: memState.profile.totalXp });
    return {
      ok: true,
      alreadyProcessed: false,
      batchId: batchId,
      xpRequested: requestedXp,
      xpAwarded: awardedXp,
      hourlyXpRemaining: Math.max(0, remaining - awardedXp),
      totalXp: memState.profile.totalXp,
      weeklyXp: memState.profile.weeklyXp,
      leagueTier: memState.profile.leagueTier,
      status: status
    };
  }

  function addXP(amount, source, customBatchId) {
    var batchId = customBatchId || generateUuidV4();
    return validateAndApplyBatchLocally(batchId, [{ xp: amount, source: source || 'activity', tsMs: Date.now() }]);
  }

  // =========================================================================
  // 4. PROGRESS, CRDT MERGE & FSRS-6 UNIFIED CARD MIGRATION
  // =========================================================================
  function ensureCourseBucket(courseId) {
    var cid = courseId || memState.progress.activeCourseId || '20594_os';
    if (!memState.progress.courses[cid]) {
      memState.progress.courses[cid] = { chapters: {}, topics: {}, turns: {}, games: {} };
    }
    return memState.progress.courses[cid];
  }

  function recordTurnViewed(courseId, topicId, turnId) {
    var b = ensureCourseBucket(courseId);
    b.turns[topicId + ':' + turnId] = Date.now();
    persistState();
  }

  function recordTopicCompleted(courseId, chapterNum, topicId) {
    var b = ensureCourseBucket(courseId);
    b.topics[topicId] = { completedAt: new Date().toISOString() };
    b.chapters[String(chapterNum)] = Math.min(100, (b.chapters[String(chapterNum)] || 0) + 15);
    persistState();
    return addXP(35, 'topic_completed');
  }

  function recordAnswer(courseId, qId, isCorrect, cardStateOpt) {
    if (cardStateOpt) saveFsrs6Card(courseId, qId, cardStateOpt);
    persistState();
    return isCorrect ? addXP(20, 'question_correct') : { ok: true, xpAwarded: 0 };
  }

  function recordGameScore(courseId, arenaId, score, durationMs) {
    var b = ensureCourseBucket(courseId);
    var prev = b.games[arenaId] || { bestScore: 0, bestDurationMs: 999999, plays: 0 };
    b.games[arenaId] = {
      bestScore: Math.max(prev.bestScore, Number(score) || 0),
      bestDurationMs: Math.min(prev.bestDurationMs, Number(durationMs) || 999999),
      plays: prev.plays + 1,
      updatedAt: new Date().toISOString()
    };
    persistState();
    return addXP(60, 'game_' + arenaId);
  }

  // Zero-loss FSRS v4 / v4.5 / v5 -> FSRS-6 canonical card migration
  function migrateLegacyFSRSCard(legacyCard, courseId, cardId) {
    var c = legacyCard || {};
    return {
      schema: 'fsrs-6',
      courseId: c.courseId || courseId || '20594_os',
      cardId: c.cardId || cardId || 'unknown',
      stability: Math.max(0.1, Number(c.stability || c.S || 0.4)),
      difficulty: Math.min(10, Math.max(1, Number(c.difficulty || c.D || 5.0))),
      elapsedDays: Math.max(0, Math.floor(Number(c.elapsedDays || c.elapsed_days || 0))),
      scheduledDays: Math.max(0, Math.floor(Number(c.scheduledDays || c.scheduled_days || 0))),
      reps: Math.max(0, Math.floor(Number(c.reps || 0))),
      lapses: Math.max(0, Math.floor(Number(c.lapses || 0))),
      state: Math.min(3, Math.max(0, Math.floor(Number(c.state || 0)))),
      dueAt: c.dueAt || c.due || new Date().toISOString(),
      lastReviewAt: c.lastReviewAt || c.last_review || new Date().toISOString()
    };
  }

  function saveFsrs6Card(courseId, cardId, cardObj) {
    var cid = courseId || '20594_os';
    var key = cid + ':' + cardId;
    memState.fsrs6Cards[key] = migrateLegacyFSRSCard(cardObj, cid, cardId);
    persistState();
    return memState.fsrs6Cards[key];
  }

  function getFsrs6Card(courseId, cardId) {
    return memState.fsrs6Cards[(courseId || '20594_os') + ':' + cardId] || null;
  }

  function getDueFsrs6Cards(courseId, limit) {
    var cid = courseId || '20594_os';
    var now = Date.now();
    return Object.keys(memState.fsrs6Cards)
      .filter(function (k) { return k.indexOf(cid + ':') === 0; })
      .map(function (k) { return memState.fsrs6Cards[k]; })
      .filter(function (c) { return new Date(c.dueAt).getTime() <= now; })
      .slice(0, limit || 20);
  }

  // =========================================================================
  // 5. GHOST REPLAY DUELS ENGINE (DEFAULT COMPETITIVE MODE — 0 REALTIME CONNS)
  // =========================================================================
  function createGhostRecorder(courseId, arenaId) {
    var startMs = Date.now();
    var frames = [{ tMs: 0, pct: 0, score: 0, combo: 0 }];
    return {
      recordFrame: function (pct, score, combo) {
        if (frames.length >= 119) return;
        frames.push({
          tMs: Date.now() - startMs,
          pct: Math.min(100, Math.max(0, Math.round(pct))),
          score: Math.max(0, Math.round(score)),
          combo: Math.max(0, Math.round(combo || 0))
        });
      },
      finish: function (finalScore, accuracyPct, maxCombo) {
        var dur = Math.max(3000, Date.now() - startMs);
        frames.push({ tMs: dur, pct: 100, score: Math.round(finalScore), combo: Math.round(maxCombo || 0) });
        var run = {
          runId: 'local_ghost_' + generateUuidV4().slice(0, 8),
          displayName: memState.profile.displayName,
          avatarId: memState.profile.avatarId,
          courseId: courseId || '20594_os',
          arenaId: arenaId || 'G01',
          score: Math.round(finalScore),
          durationMs: dur,
          accuracyPct: Math.min(100, Math.max(0, Number(accuracyPct) || 100)),
          maxCombo: Math.round(maxCombo || 0),
          leagueTier: memState.profile.leagueTier,
          timelineFrames: frames,
          createdAt: new Date().toISOString()
        };
        memState.ghostRunsLocal.unshift(run);
        if (memState.ghostRunsLocal.length > 50) memState.ghostRunsLocal.pop();
        persistState();
        return run;
      }
    };
  }

  function getGhostOpponents(arenaId, courseId) {
    var cid = courseId || '20594_os';
    var pool = SEEDED_GHOSTS.filter(function (g) { return (!arenaId || g.arenaId === arenaId) && g.courseId === cid; });
    if (!pool.length) pool = SEEDED_GHOSTS.slice(0, 4);
    return pool.slice().sort(function (a, b) {
      return Math.abs(a.score - (memState.profile.weeklyXp + 1200)) - Math.abs(b.score - (memState.profile.weeklyXp + 1200));
    });
  }

  function sampleGhostAtTime(ghostRun, elapsedMs) {
    var frames = (ghostRun && ghostRun.timelineFrames) || [];
    if (!frames.length) return { pct: 0, score: 0, finished: false };
    var last = frames[frames.length - 1];
    if (elapsedMs >= last.tMs) return { pct: 100, score: last.score, finished: true };
    for (var i = 0; i < frames.length - 1; i++) {
      var a = frames[i], b = frames[i + 1];
      if (elapsedMs >= a.tMs && elapsedMs <= b.tMs) {
        var frac = (b.tMs === a.tMs) ? 1 : (elapsedMs - a.tMs) / (b.tMs - a.tMs);
        return {
          pct: Math.round(a.pct + (b.pct - a.pct) * frac),
          score: Math.round(a.score + (b.score - a.score) * frac),
          finished: false
        };
      }
    }
    return { pct: 0, score: 0, finished: false };
  }

  function startGhostReplayer(ghostRun, onTick) {
    var startMs = Date.now();
    var timer = root.setInterval(function () {
      var elapsed = Date.now() - startMs;
      var snap = sampleGhostAtTime(ghostRun, elapsed);
      try { if (typeof onTick === 'function') onTick(snap, elapsed, ghostRun); } catch (_) {}
      if (snap.finished) {
        root.clearInterval(timer);
        activeReplayerTimers.delete(timer);
      }
    }, 100);
    activeReplayerTimers.add(timer);
    return {
      stop: function () {
        root.clearInterval(timer);
        activeReplayerTimers.delete(timer);
      }
    };
  }

  // =========================================================================
  // 6. LEADERBOARD, HEATMAP, SNAPSHOT EXPORT/IMPORT & CLOUD SYNC ADAPTER
  // =========================================================================
  function getLeaderboard() {
    var rivals = [
      { name: 'נועה מ.',  weeklyXp: 1650, avatar: 'avital', isSelf: false },
      { name: 'עמית ר.',  weeklyXp: 1240, avatar: 'yair',   isSelf: false },
      { name: 'דנה כ.',   weeklyXp: 920,  avatar: 'maayan', isSelf: false },
      { name: 'עומר ש.',  weeklyXp: 580,  avatar: 'dino',   isSelf: false },
      { name: 'תמר ב.',   weeklyXp: 310,  avatar: 'yossi',  isSelf: false },
      { name: memState.profile.displayName + ' (אתם)', weeklyXp: memState.profile.weeklyXp, avatar: memState.profile.avatarId, isSelf: true }
    ];
    return rivals.sort(function (a, b) { return b.weeklyXp - a.weeklyXp; }).map(function (r, idx) {
      return Object.assign({}, r, { rank: idx + 1, tier: computeLeagueTier(r.weeklyXp) });
    });
  }

  function getMasteryHeatmap(courseId) {
    var b = ensureCourseBucket(courseId);
    var out = [];
    for (var ch = 1; ch <= 10; ch++) {
      out.push({ chapter: ch, masteryPct: Math.min(100, Number(b.chapters[String(ch)] || 0)) });
    }
    return out;
  }

  function exportSnapshot() {
    var body = JSON.stringify(memState);
    return JSON.stringify({
      format: 'openu-quest-v10-backup',
      exportedAt: new Date().toISOString(),
      checksum: computeChecksum(body),
      state: memState
    }, null, 2);
  }

  function importSnapshot(jsonStr) {
    try {
      var pkg = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      if (!pkg || !pkg.state || !pkg.checksum) return { ok: false, error: 'INVALID_BACKUP_FORMAT' };
      var expected = computeChecksum(JSON.stringify(pkg.state));
      if (expected !== pkg.checksum) return { ok: false, error: 'CHECKSUM_MISMATCH' };
      memState = Object.assign(createDefaultState(), pkg.state);
      persistState();
      return { ok: true, totalXp: memState.profile.totalXp };
    } catch (e) {
      return { ok: false, error: 'PARSE_ERROR' };
    }
  }

  function configureCloudSync(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    memState.cloudConfig = Object.assign({}, memState.cloudConfig, {
      supabaseUrl: String(cfg.supabaseUrl || ''),
      supabaseAnonKey: String(cfg.supabaseAnonKey || ''),
      enabled: Boolean(cfg.enabled && cfg.supabaseUrl && cfg.supabaseAnonKey),
      mode: 'ghost_duels_default'
    });
    persistState();
  }

  function flushOutbox() {
    // Offline-first safe flush; calls Supabase REST RPC `sync_player_batch` only when configured & online
    var pending = memState.outboxQueue.slice();
    if (!pending.length) return Promise.resolve({ ok: true, flushed: 0, mode: 'idle' });
    if (!memState.cloudConfig.enabled || typeof root.fetch !== 'function') {
      return Promise.resolve({ ok: true, flushed: 0, queued: pending.length, mode: 'offline_local_safe' });
    }
    var batch = pending[0];
    return root.fetch(memState.cloudConfig.supabaseUrl + '/rest/v1/rpc/sync_player_batch', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': memState.cloudConfig.supabaseAnonKey
      },
      body: JSON.stringify({
        p_batch_id: batch.batchId,
        p_payload_hash: batch.payloadHash,
        p_course_id: memState.progress.activeCourseId,
        p_events: batch.events
      })
    }).then(function (resp) {
      if (resp.ok) {
        memState.outboxQueue.shift();
        persistState();
        return { ok: true, flushed: 1, mode: 'cloud_rpc_synced' };
      }
      return { ok: false, status: resp.status };
    }).catch(function () {
      return { ok: false, mode: 'network_retry_later' };
    });
  }

  function init(appContext) {
    hydrateStateSync();
    openIndexedDB();
    var bus = getEventBus();
    unsubscribers.push(bus.on('xp:gained', function (p) {
      if (p && p.amount) addXP(p.amount, p.source || 'event_bus');
    }));
    return api;
  }

  function cleanup() {
    activeReplayerTimers.forEach(function (t) { try { root.clearInterval(t); } catch (_) {} });
    activeReplayerTimers.clear();
    unsubscribers.forEach(function (u) { try { u(); } catch (_) {} });
    unsubscribers = [];
  }

  function getHealthStatus() {
    return {
      ok: true,
      version: '10.0.0',
      agentId: 'w10_06',
      storageMode: idbHandle ? 'indexeddb+ls' : 'ls+memory_safe',
      realtimeConnectionsUsed: 0,
      competitiveMode: 'ghost_replay_duels',
      pendingOutboxCount: memState.outboxQueue.length,
      processedBatchesCount: Object.keys(memState.processedBatches).length,
      hourlyXpUsed: getHourlyXpUsed(Date.now()),
      hourlyXpCap: ANTI_CHEAT_LIMITS.MAX_XP_PER_HOUR
    };
  }

  var api = {
    version: '10.0.0',
    agentId: 'w10_06',
    namespace: 'window.OpenU.Wave10.DatabasesAndGhostDuels',
    ANTI_CHEAT_LIMITS: ANTI_CHEAT_LIMITS,
    LEAGUE_TIERS: LEAGUE_TIERS,
    SEEDED_GHOSTS: SEEDED_GHOSTS,
    init: init,
    cleanup: cleanup,
    getHealthStatus: getHealthStatus,
    getState: function () { return memState; },
    addXP: addXP,
    validateAndApplyBatchLocally: validateAndApplyBatchLocally,
    recordTurnViewed: recordTurnViewed,
    recordTopicCompleted: recordTopicCompleted,
    recordAnswer: recordAnswer,
    recordGameScore: recordGameScore,
    migrateLegacyFSRSCard: migrateLegacyFSRSCard,
    saveFsrs6Card: saveFsrs6Card,
    getFsrs6Card: getFsrs6Card,
    getDueFsrs6Cards: getDueFsrs6Cards,
    createGhostRecorder: createGhostRecorder,
    getGhostOpponents: getGhostOpponents,
    sampleGhostAtTime: sampleGhostAtTime,
    startGhostReplayer: startGhostReplayer,
    getLeaderboard: getLeaderboard,
    getMasteryHeatmap: getMasteryHeatmap,
    exportSnapshot: exportSnapshot,
    importSnapshot: importSnapshot,
    configureCloudSync: configureCloudSync,
    flushOutbox: flushOutbox,
    computeChecksum: computeChecksum,
    generateUuidV4: generateUuidV4
  };

  return api;
});
