/**
 * OpenU Quest — Wave 10 Agent 04: Unified FSRS-6 Spaced Repetition & Birdbrain Adaptive Difficulty Engine
 * File: core/fsrs6.engine.js
 * Namespace: window.OpenU.Wave10.FSRS6Engine (and window.OpenU.FSRS6)
 * Contract: Wave10 Lean Production (version "10.0.0", agentId "w10_04", zero CDN, zero dynamic code evaluation)
 *
 * Implements:
 * 1. Authentic 21-Parameter FSRS-6 (w0..w20) with trainable power-law forgetting curve decay (w20),
 *    same-day review stability with w19 damping, mean reversion toward D0(4), post-lapse stability,
 *    and optional anti-avalanche interval fuzzing.
 * 2. Automatic Lossless State Migrator from Wave 8 (w8_09 FSRS-5), Wave 9 (openu_quest_w9_09_coach_state_v1),
 *    and legacy FSRS v4/v4.5 card objects.
 * 3. Birdbrain-Style 2PL IRT / ZPD Adaptive Difficulty Controller for Dino (warm-up) & Prof. Yossi (exam mastery).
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
    Wave10.FSRS6Engine = api;
    OpenU.FSRS6 = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function (global) {
  'use strict';

  const MS_PER_DAY = 86400000;
  const STORAGE_KEY_V10 = 'openu_quest_v10_fsrs6_state';
  const LEGACY_KEYS = [
    'openu_quest_w9_09_coach_state_v1',
    'openu_quest_w8_09_pedagogy_state',
    'openu_quest_fsrs_state_v5',
    'openu_quest_fsrs_state_v4'
  ];

  // Official FSRS-6 21 default parameters (w0..w20)
  const FSRS6_DEFAULT_WEIGHTS = Object.freeze([
    0.212,   // w0:  initial stability Again
    1.2931,  // w1:  initial stability Hard
    2.3065,  // w2:  initial stability Good
    8.2956,  // w3:  initial stability Easy
    6.4133,  // w4:  initial difficulty base
    0.8334,  // w5:  initial difficulty slope
    3.0194,  // w6:  difficulty update delta
    0.001,   // w7:  difficulty mean reversion weight
    1.8722,  // w8:  recall stability exp factor
    0.1666,  // w9:  recall stability power decay
    0.796,   // w10: recall stability retrievability gain
    1.4835,  // w11: forget stability base
    0.0614,  // w12: forget stability difficulty power
    0.2629,  // w13: forget stability stability power
    1.6483,  // w14: forget stability retrievability gain
    0.6014,  // w15: hard penalty multiplier
    1.8729,  // w16: easy bonus multiplier
    0.5425,  // w17: short-term (same-day) stability gain
    0.0912,  // w18: short-term (same-day) rating offset
    0.0658,  // w19: short-term (same-day) stability damping
    0.1542   // w20: power-law forgetting curve decay parameter
  ]);

  const RATING = Object.freeze({
    AGAIN: 1,
    HARD: 2,
    GOOD: 3,
    EASY: 4
  });

  const CARD_STATE = Object.freeze({
    NEW: 0,
    LEARNING: 1,
    REVIEW: 2,
    RELEARNING: 3
  });

  const DEFAULT_CONFIG = Object.freeze({
    desiredRetention: 0.90,
    maximumIntervalDays: 365,
    enableFuzz: true,
    sameDayThresholdHours: 24,
    weights: FSRS6_DEFAULT_WEIGHTS
  });

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function roundTo(val, decimals = 4) {
    const f = Math.pow(10, decimals);
    return Math.round(val * f) / f;
  }

  function getDecayAndFactor(w) {
    const w20 = clamp(Number(w[20]) || FSRS6_DEFAULT_WEIGHTS[20], 0.05, 0.8);
    const decay = -w20;
    const factor = Math.pow(0.9, -1 / w20) - 1;
    return { decay, factor, w20 };
  }

  // Exact FSRS-6 Power-Law Forgetting Curve: R(t, S) = (1 + factor * t / S)^(-w20)
  function computeRetrievability(elapsedDays, stability, weights = FSRS6_DEFAULT_WEIGHTS) {
    const s = Number(stability);
    if (!Number.isFinite(s) || s <= 0) return 0;
    const t = Math.max(0, Number(elapsedDays) || 0);
    if (t === 0) return 1;
    const { decay, factor } = getDecayAndFactor(weights);
    return clamp(Math.pow(1 + (factor * t) / s, decay), 0, 1);
  }

  // Exact inverse of R(t, S) = r: I(r, S) = (S / factor) * (r^(-1/w20) - 1)
  function nextIntervalDays(stability, desiredRetention = 0.9, config = DEFAULT_CONFIG) {
    const w = (config && config.weights) || FSRS6_DEFAULT_WEIGHTS;
    const r = clamp(Number(desiredRetention) || 0.9, 0.70, 0.97);
    const s = Math.max(0.01, Number(stability) || 0.1);
    const maxIvl = Math.max(1, Number(config && config.maximumIntervalDays) || 365);
    const { factor, w20 } = getDecayAndFactor(w);
    const raw = (s / factor) * (Math.pow(r, -1 / w20) - 1);
    let days = Math.max(1, Math.round(raw));
    if (config && config.enableFuzz && days >= 4) {
      const fuzzSpan = Math.max(1, Math.round(days * 0.05));
      const offset = Math.floor((Math.random() * 2 - 1) * fuzzSpan);
      days = Math.max(1, days + offset);
    }
    return Math.min(maxIvl, days);
  }

  function initStability(grade, w) {
    const g = clamp(Math.round(grade), 1, 4);
    return Math.max(0.01, w[g - 1]);
  }

  function initDifficulty(grade, w) {
    const g = clamp(Math.round(grade), 1, 4);
    const d0 = w[4] - Math.exp(w[5] * (g - 1)) + 1;
    return clamp(d0, 1, 10);
  }

  function nextDifficulty(prevD, grade, w) {
    const g = clamp(Math.round(grade), 1, 4);
    const deltaD = -w[6] * (g - 3);
    // Linear damping keeps D inside [1, 10] smoothly
    const dampedD = prevD + deltaD * ((10 - prevD) / 9);
    // Mean reversion toward D0(Easy=4)
    const d0Easy = initDifficulty(RATING.EASY, w);
    const reverted = w[7] * d0Easy + (1 - w[7]) * dampedD;
    return clamp(reverted, 1, 10);
  }

  // FSRS-6 Same-Day Review Stability: S'(S, G) = S * exp(w17 * (G - 3 + w18)) * S^(-w19)
  function shortTermStability(prevS, grade, w) {
    const g = clamp(Math.round(grade), 1, 4);
    const s = Math.max(0.01, prevS);
    const mult = Math.exp(w[17] * (g - 3 + w[18])) * Math.pow(s, -w[19]);
    let nextS = s * mult;
    if (g >= RATING.GOOD) {
      nextS = Math.max(s, nextS);
    }
    return Math.max(0.01, nextS);
  }

  function nextRecallStability(d, s, r, grade, w) {
    const hardPenalty = grade === RATING.HARD ? w[15] : 1;
    const easyBonus = grade === RATING.EASY ? w[16] : 1;
    const sInc =
      1 +
      Math.exp(w[8]) *
        (11 - d) *
        Math.pow(s, -w[9]) *
        (Math.exp(w[10] * (1 - r)) - 1) *
        hardPenalty *
        easyBonus;
    return Math.max(0.01, s * sInc);
  }

  function nextForgetStability(d, s, r, w) {
    const postLapse =
      w[11] *
      Math.pow(d, -w[12]) *
      (Math.pow(s + 1, w[13]) - 1) *
      Math.exp(w[14] * (1 - r));
    return Math.max(0.01, Math.min(s, postLapse));
  }

  function createEmptyCard(cardId, meta = {}) {
    return {
      cardId: String(cardId),
      courseId: meta.courseId || '20594',
      chapterId: Number(meta.chapterId) || 1,
      subchapterId: meta.subchapterId ? String(meta.subchapterId) : '',
      state: CARD_STATE.NEW,
      stability: 0,
      difficulty: 5.0,
      elapsedDays: 0,
      scheduledDays: 0,
      reps: 0,
      lapses: 0,
      lastReviewMs: 0,
      dueAtMs: 0,
      version: 'fsrs-6'
    };
  }

  function scheduleCard(card, grade, nowMs = Date.now(), userConfig = {}) {
    const cfg = Object.assign({}, DEFAULT_CONFIG, userConfig);
    const w = Array.isArray(cfg.weights) && cfg.weights.length === 21 ? cfg.weights : FSRS6_DEFAULT_WEIGHTS;
    const g = clamp(Math.round(grade), 1, 4);
    const prev = card ? Object.assign({}, card) : createEmptyCard('anon');
    const isNew = !prev.reps || prev.reps === 0 || !prev.stability || prev.stability <= 0;

    let nextS;
    let nextD;
    let nextState;
    let lapses = prev.lapses || 0;
    const elapsedDays = prev.lastReviewMs > 0 ? Math.max(0, (nowMs - prev.lastReviewMs) / MS_PER_DAY) : 0;

    if (isNew) {
      nextS = initStability(g, w);
      nextD = initDifficulty(g, w);
      if (g === RATING.AGAIN) {
        lapses += 1;
        nextState = CARD_STATE.LEARNING;
      } else if (g === RATING.HARD) {
        nextState = CARD_STATE.LEARNING;
      } else {
        nextState = CARD_STATE.REVIEW;
      }
    } else {
      const sameDayCutoffDays = (cfg.sameDayThresholdHours || 24) / 24;
      const isSameDay = elapsedDays < sameDayCutoffDays;
      const r = computeRetrievability(elapsedDays, prev.stability, w);
      nextD = nextDifficulty(prev.difficulty || 5.0, g, w);

      if (isSameDay) {
        nextS = shortTermStability(prev.stability, g, w);
        if (g === RATING.AGAIN) {
          lapses += 1;
          nextState = CARD_STATE.RELEARNING;
        } else {
          nextState = CARD_STATE.REVIEW;
        }
      } else if (g === RATING.AGAIN) {
        lapses += 1;
        nextS = nextForgetStability(nextD, prev.stability, r, w);
        nextState = CARD_STATE.RELEARNING;
      } else {
        nextS = nextRecallStability(nextD, prev.stability, r, g, w);
        nextState = CARD_STATE.REVIEW;
      }
    }

    let scheduledDays;
    let dueAtMs;
    if (g === RATING.AGAIN) {
      scheduledDays = 0;
      dueAtMs = nowMs + 10 * 60 * 1000; // 10-minute relearning step
    } else if (isNew && g === RATING.HARD) {
      scheduledDays = 0;
      dueAtMs = nowMs + 12 * 60 * 60 * 1000; // 12-hour learning step
    } else {
      scheduledDays = nextIntervalDays(nextS, cfg.desiredRetention, cfg);
      dueAtMs = nowMs + scheduledDays * MS_PER_DAY;
    }

    return Object.assign({}, prev, {
      state: nextState,
      stability: roundTo(nextS, 4),
      difficulty: roundTo(nextD, 4),
      elapsedDays: roundTo(elapsedDays, 4),
      scheduledDays,
      reps: (prev.reps || 0) + 1,
      lapses,
      lastReviewMs: nowMs,
      dueAtMs,
      retrievability: 1.0,
      version: 'fsrs-6'
    });
  }

  function previewAllRatings(card, nowMs = Date.now(), userConfig = {}) {
    const cfg = Object.assign({}, DEFAULT_CONFIG, userConfig, { enableFuzz: false });
    return {
      again: scheduleCard(card, RATING.AGAIN, nowMs, cfg),
      hard: scheduleCard(card, RATING.HARD, nowMs, cfg),
      good: scheduleCard(card, RATING.GOOD, nowMs, cfg),
      easy: scheduleCard(card, RATING.EASY, nowMs, cfg)
    };
  }

  // =========================================================================
  // LOSSLESS LEGACY MIGRATOR (Wave 8 FSRS-5, Wave 9 Coach, FSRS v4/v4.5)
  // =========================================================================
  function migrateSingleCard(rawCard, fallbackId = 'card') {
    if (!rawCard || typeof rawCard !== 'object') return null;
    if (rawCard.version === 'fsrs-6' && Number.isFinite(rawCard.stability) && Number.isFinite(rawCard.difficulty)) {
      return Object.assign({}, rawCard);
    }
    const stability = Number(rawCard.stability ?? rawCard.S ?? rawCard.s ?? 0);
    const difficulty = clamp(Number(rawCard.difficulty ?? rawCard.D ?? rawCard.d ?? 5.0), 1, 10);
    const reps = Math.max(0, Number(rawCard.reps ?? rawCard.reviewCount ?? 0));
    const lapses = Math.max(0, Number(rawCard.lapses ?? rawCard.wrongCount ?? 0));
    const lastReviewMs = Number(
      rawCard.lastReviewMs ?? rawCard.lastReviewTs ?? rawCard.last_review ?? 0
    );
    let dueAtMs = Number(rawCard.dueAtMs ?? rawCard.nextDueTs ?? rawCard.due ?? 0);
    if (!dueAtMs && stability > 0 && lastReviewMs > 0) {
      const ivl = nextIntervalDays(stability, 0.9, { enableFuzz: false });
      dueAtMs = lastReviewMs + ivl * MS_PER_DAY;
    }
    return {
      cardId: String(rawCard.cardId || rawCard.questionId || rawCard.id || fallbackId),
      courseId: rawCard.courseId || '20594',
      chapterId: Number(rawCard.chapterId || rawCard.chapter || 1),
      subchapterId: rawCard.subchapterId ? String(rawCard.subchapterId) : '',
      state: reps > 0 ? CARD_STATE.REVIEW : CARD_STATE.NEW,
      stability: roundTo(Math.max(0, stability), 4),
      difficulty: roundTo(difficulty, 4),
      elapsedDays: Number(rawCard.elapsedDays || rawCard.elapsed_days || 0),
      scheduledDays: Number(rawCard.scheduledDays || rawCard.scheduled_days || 0),
      reps,
      lapses,
      lastReviewMs,
      dueAtMs,
      migratedFrom: rawCard.version || (rawCard.nextDueTs !== undefined ? 'wave8_fsrs5' : 'wave9_or_legacy'),
      version: 'fsrs-6'
    };
  }

  function migrateLegacyState(legacyPayload) {
    const out = {
      schemaVersion: '10.0.0-fsrs6',
      migratedAtMs: Date.now(),
      cards: {},
      ability: createDefaultAbilityState(),
      activeDiscoveryCompleted: {},
      stats: { migratedCards: 0, migratedChapters: 0 }
    };
    if (!legacyPayload || typeof legacyPayload !== 'object') return out;

    const rawCards = legacyPayload.cards || legacyPayload.fsrsCards || legacyPayload.memoryCards || {};
    if (Array.isArray(rawCards)) {
      rawCards.forEach((c, idx) => {
        const m = migrateSingleCard(c, `card_${idx}`);
        if (m) {
          out.cards[m.cardId] = m;
          out.stats.migratedCards += 1;
        }
      });
    } else if (typeof rawCards === 'object') {
      Object.keys(rawCards).forEach((k) => {
        const m = migrateSingleCard(rawCards[k], k);
        if (m) {
          out.cards[m.cardId] = m;
          out.stats.migratedCards += 1;
        }
      });
    }

    // Migrate Wave 9 chapterMastery scores into Birdbrain initial theta per chapter
    const chMastery = legacyPayload.chapterMastery || {};
    Object.keys(chMastery).forEach((chKey) => {
      const m = chMastery[chKey];
      if (m && Number.isFinite(Number(m.scorePct))) {
        const pct = clamp(Number(m.scorePct), 5, 95) / 100;
        // Convert mastery probability to logit ability theta in [-2.5, +2.5]
        const theta = clamp(Math.log(pct / (1 - pct)), -2.5, 2.5);
        out.ability.byChapter[String(chKey)] = {
          theta: roundTo(theta, 4),
          sigma: Math.max(0.35, 1.0 - Math.min(0.65, (Number(m.attempts) || 0) * 0.04)),
          attempts: Number(m.attempts) || 0,
          correct: Number(m.correct) || 0
        };
        out.stats.migratedChapters += 1;
      }
    });

    return out;
  }

  // =========================================================================
  // BIRDBRAIN-STYLE ADAPTIVE DIFFICULTY ENGINE (2PL IRT + ZPD CONTROLLER)
  // =========================================================================
  const DIFFICULTY_PRIORS = Object.freeze({
    easy: -1.1,
    medium: 0.0,
    hard: 1.15
  });

  function createDefaultAbilityState() {
    return {
      globalTheta: 0.0,
      globalSigma: 1.0,
      streak: 0,
      recentWindow: [], // last 10 { correct, responseMs }
      byChapter: {}
    };
  }

  // 2PL IRT probability of success: P(correct | theta, b, a) = 1 / (1 + exp(-a * (theta - b)))
  function predictSuccessProbability(theta, itemDifficultyB, discriminationA = 1.25) {
    const z = clamp(discriminationA * (theta - itemDifficultyB), -12, 12);
    return 1 / (1 + Math.exp(-z));
  }

  function getItemDifficultyB(question) {
    if (!question) return 0.0;
    if (Number.isFinite(Number(question.irtDifficultyB))) {
      return clamp(Number(question.irtDifficultyB), -2.5, 2.5);
    }
    const base = DIFFICULTY_PRIORS[String(question.difficulty || 'medium').toLowerCase()] ?? 0.0;
    const isExam = question.sourceType === 'exam_date_mcq' || question.sourceType === 'w8_exam_synthesis';
    return clamp(base + (isExam ? 0.25 : 0), -2.5, 2.5);
  }

  function updateAdaptiveAbility(abilityState, question, isCorrect, responseTimeMs = 12000) {
    const st = abilityState || createDefaultAbilityState();
    const chKey = String((question && question.chapterId) || 1);
    if (!st.byChapter[chKey]) {
      st.byChapter[chKey] = { theta: st.globalTheta, sigma: 1.0, attempts: 0, correct: 0 };
    }
    const ch = st.byChapter[chKey];
    const b = getItemDifficultyB(question);
    const a = 1.25;
    const p = predictSuccessProbability(ch.theta, b, a);
    const obs = isCorrect ? 1 : 0;

    // Speed bonus / hesitation dampening
    const fastConfident = isCorrect && responseTimeMs > 1200 && responseTimeMs < 9000 ? 1.12 : 1.0;
    const lr = clamp(0.42 * ch.sigma, 0.14, 0.45) * fastConfident;

    ch.theta = roundTo(clamp(ch.theta + lr * a * (obs - p), -3.0, 3.0), 4);
    ch.sigma = roundTo(Math.max(0.28, ch.sigma * 0.94), 4);
    ch.attempts += 1;
    if (isCorrect) ch.correct += 1;

    // Update global theta smoothly
    const pGlobal = predictSuccessProbability(st.globalTheta, b, a);
    const gLr = clamp(0.28 * st.globalSigma, 0.10, 0.30);
    st.globalTheta = roundTo(clamp(st.globalTheta + gLr * a * (obs - pGlobal), -3.0, 3.0), 4);
    st.globalSigma = roundTo(Math.max(0.25, st.globalSigma * 0.96), 4);

    st.streak = isCorrect ? st.streak + 1 : 0;
    st.recentWindow = (st.recentWindow || []).concat([{ correct: Boolean(isCorrect), responseMs: responseTimeMs }]).slice(-10);

    // Map performance into automatic FSRS-6 rating (1..4)
    let inferredRating = RATING.GOOD;
    if (!isCorrect) {
      inferredRating = RATING.AGAIN;
    } else if (responseTimeMs < 6500 && p < 0.72) {
      inferredRating = RATING.EASY;
    } else if (responseTimeMs > 24000) {
      inferredRating = RATING.HARD;
    }

    return {
      abilityState: st,
      chapterTheta: ch.theta,
      predictedProbBefore: roundTo(p, 4),
      inferredFsrsRating: inferredRating
    };
  }

  // Birdbrain ZPD Selector: chooses the single optimal next question for Dino or Prof. Yossi
  function selectNextAdaptiveQuestion(candidates, state, options = {}) {
    if (!Array.isArray(candidates) || candidates.length === 0) return null;
    const nowMs = options.nowMs || Date.now();
    const persona = options.persona === 'dino' ? 'dino' : 'yossi';
    const recentIds = new Set(options.excludeIds || []);
    const ability = (state && state.ability) || createDefaultAbilityState();
    const cards = (state && state.cards) || {};

    // Target success probability: Dino warms up (~85%), Prof. Yossi pushes exam mastery (~78%)
    const streakBoost = Math.min(0.06, (ability.streak || 0) * 0.015);
    const targetP = persona === 'dino' ? 0.85 : clamp(0.80 - streakBoost, 0.72, 0.82);

    let best = null;
    let bestScore = -Infinity;

    candidates.forEach((q) => {
      if (!q || recentIds.has(q.questionId)) return;
      const chKey = String(q.chapterId || 1);
      const theta = ability.byChapter[chKey] ? ability.byChapter[chKey].theta : ability.globalTheta;
      const b = getItemDifficultyB(q);
      const p = predictSuccessProbability(theta, b);

      // 1. ZPD closeness score (max 1.0 when p == targetP)
      const zpdScore = 1.0 - Math.min(1.0, Math.abs(p - targetP) * 2.2);

      // 2. FSRS-6 due urgency score
      const card = cards[q.questionId];
      let dueScore = 0.35; // unseen items get mild priority
      if (card && card.reps > 0) {
        const elapsedDays = Math.max(0, (nowMs - card.lastReviewMs) / MS_PER_DAY);
        const r = computeRetrievability(elapsedDays, card.stability);
        if (card.dueAtMs <= nowMs) {
          dueScore = 1.0 + (1 - r); // overdue items get highest priority
        } else {
          dueScore = Math.max(0, 0.25 * (1 - r)); // already fresh
        }
      }

      // 3. Chapter focus boost if requested
      const chBoost = options.chapterId && Number(q.chapterId) === Number(options.chapterId) ? 0.45 : 0;

      const totalScore = dueScore * 0.55 + zpdScore * 0.45 + chBoost;
      if (totalScore > bestScore) {
        bestScore = totalScore;
        best = {
          question: q,
          score: roundTo(totalScore, 4),
          predictedSuccessProb: roundTo(p, 4),
          targetSuccessProb: roundTo(targetP, 4),
          persona
        };
      }
    });

    return best || { question: candidates[0], score: 0, predictedSuccessProb: 0.8, targetSuccessProb: targetP, persona };
  }

  function getDueCards(state, nowMs = Date.now(), chapterId = null) {
    const cards = (state && state.cards) || {};
    return Object.values(cards)
      .filter((c) => {
        if (chapterId !== null && Number(c.chapterId) !== Number(chapterId)) return false;
        return c.dueAtMs > 0 && c.dueAtMs <= nowMs;
      })
      .sort((a, b) => a.dueAtMs - b.dueAtMs);
  }

  function getChapterRetentionStats(state, nowMs = Date.now()) {
    const cards = (state && state.cards) || {};
    const stats = {};
    for (let ch = 1; ch <= 10; ch++) {
      stats[ch] = { chapter: ch, totalTracked: 0, dueNow: 0, avgRetrievability: 1.0, readinessPct: 50 };
    }
    const sums = {};
    Object.values(cards).forEach((c) => {
      const ch = clamp(Number(c.chapterId) || 1, 1, 10);
      stats[ch].totalTracked += 1;
      if (c.dueAtMs > 0 && c.dueAtMs <= nowMs) stats[ch].dueNow += 1;
      const elapsed = c.lastReviewMs > 0 ? Math.max(0, (nowMs - c.lastReviewMs) / MS_PER_DAY) : 0;
      const r = c.stability > 0 ? computeRetrievability(elapsed, c.stability) : 0.5;
      sums[ch] = (sums[ch] || 0) + r;
    });
    for (let ch = 1; ch <= 10; ch++) {
      if (stats[ch].totalTracked > 0) {
        stats[ch].avgRetrievability = roundTo(sums[ch] / stats[ch].totalTracked, 3);
        stats[ch].readinessPct = Math.round(stats[ch].avgRetrievability * 100);
      } else if (state && state.ability && state.ability.byChapter[String(ch)]) {
        const p = predictSuccessProbability(state.ability.byChapter[String(ch)].theta, 0);
        stats[ch].readinessPct = Math.round(p * 100);
      }
    }
    return stats;
  }

  // Safe localStorage persistence with automatic legacy migration on first load
  let memFallback = null;
  function loadOrMigrateState() {
    try {
      if (global && global.localStorage) {
        const raw = global.localStorage.getItem(STORAGE_KEY_V10);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.schemaVersion === '10.0.0-fsrs6') return parsed;
        }
        // Check legacy Wave 8/9 keys automatically
        for (let i = 0; i < LEGACY_KEYS.length; i++) {
          const leg = global.localStorage.getItem(LEGACY_KEYS[i]);
          if (leg) {
            const migrated = migrateLegacyState(JSON.parse(leg));
            saveState(migrated);
            return migrated;
          }
        }
      }
    } catch (_) {}
    if (!memFallback) memFallback = migrateLegacyState({});
    return memFallback;
  }

  function saveState(state) {
    memFallback = state;
    try {
      if (global && global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY_V10, JSON.stringify(state));
      }
    } catch (_) {}
    return true;
  }


  // Round 2 Upgrade: 14-Day Review Workload Forecast + Chapter 1 Retention Spiral
  function forecastReviewWorkload(state, days = 14, nowMs = Date.now()) {
    const cards = (state && state.cards) || {};
    const buckets = [];
    for (let d = 0; d < days; d++) {
      buckets.push({ dayOffset: d, dueCount: 0 });
    }
    Object.values(cards).forEach((c) => {
      if (!c || !c.dueAtMs) return;
      const diffDays = Math.floor((c.dueAtMs - nowMs) / MS_PER_DAY);
      if (diffDays <= 0) buckets[0].dueCount += 1;
      else if (diffDays < days) buckets[diffDays].dueCount += 1;
    });
    return buckets;
  }

  function needsChapter1SpiralRefresh(state, nowMs = Date.now(), minRetention = 0.85) {
    const stats = getChapterRetentionStats(state, nowMs);
    const ch1 = stats[1];
    return Boolean(ch1 && ch1.totalTracked > 0 && ch1.avgRetrievability < minRetention);
  }

  return {
    version: '10.0.0',
    agentId: 'w10_04',
    algorithm: 'FSRS-6',
    RATING,
    CARD_STATE,
    FSRS6_DEFAULT_WEIGHTS,
    DEFAULT_CONFIG,
    STORAGE_KEY_V10,
    createEmptyCard,
    computeRetrievability,
    nextIntervalDays,
    scheduleCard,
    previewAllRatings,
    migrateSingleCard,
    migrateLegacyState,
    createDefaultAbilityState,
    predictSuccessProbability,
    getItemDifficultyB,
    updateAdaptiveAbility,
    selectNextAdaptiveQuestion,
    getDueCards,
    getChapterRetentionStats,
    loadOrMigrateState,
    saveState,
    forecastReviewWorkload,
    needsChapter1SpiralRefresh,
    getHealthStatus() {
      return {
        ok: true,
        version: '10.0.0',
        agentId: 'w10_04',
        algorithm: 'FSRS-6',
        weightsCount: FSRS6_DEFAULT_WEIGHTS.length,
        adaptiveEngine: 'Birdbrain-2PL-IRT-ZPD'
      };
    }
  };
});
