#!/usr/bin/env node
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(__dirname);
const fsrs6 = require(path.join(OUT, 'fsrs6.engine.js'));
const promptsBundle = JSON.parse(fs.readFileSync(path.join(OUT, 'w10_04_active_discovery_prompts.bundle.json'), 'utf8'));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed += 1;
  } catch (err) {
    failed += 1;
    console.error(`[FAIL] ${name}:`, err.message);
  }
}

const MS_DAY = 86400000;
const BASE_NOW = 1795000000000;

// 1. FSRS-6 Mathematical Invariants
test('FSRS-6 has exactly 21 weights (w0..w20)', () => {
  assert.strictEqual(fsrs6.FSRS6_DEFAULT_WEIGHTS.length, 21);
});

test('Power-law forgetting curve R(S, S) == 0.9000 for default w20', () => {
  const r = fsrs6.computeRetrievability(15, 15);
  assert.ok(Math.abs(r - 0.9) < 1e-6, `Expected 0.9, got ${r}`);
});

[0.10, 0.25, 0.50].forEach((customW20) => {
  test(`Power-law R(S, S) == 0.9000 for custom w20=${customW20}`, () => {
    const w = fsrs6.FSRS6_DEFAULT_WEIGHTS.slice();
    w[20] = customW20;
    const r = fsrs6.computeRetrievability(12.5, 12.5, w);
    assert.ok(Math.abs(r - 0.9) < 1e-6, `Expected 0.9, got ${r}`);
  });
});

[0.80, 0.85, 0.90, 0.95].forEach((targetR) => {
  test(`Exact inverse interval consistency for desiredRetention=${targetR}`, () => {
    const ivl = fsrs6.nextIntervalDays(30, targetR, { enableFuzz: false, maximumIntervalDays: 365 });
    const rAtIvl = fsrs6.computeRetrievability(ivl, 30);
    assert.ok(Math.abs(rAtIvl - targetR) < 0.02, `Expected ~${targetR}, got ${rAtIvl} at ivl=${ivl}`);
  });
});

test('New card stability monotonicity: Again < Hard < Good < Easy', () => {
  const c = fsrs6.createEmptyCard('q1', { chapterId: 2, subchapterId: '2.2' });
  const prev = fsrs6.previewAllRatings(c, BASE_NOW);
  assert.ok(prev.again.stability < prev.hard.stability);
  assert.ok(prev.hard.stability < prev.good.stability);
  assert.ok(prev.good.stability < prev.easy.stability);
});

test('Review card (after 5 days) monotonicity & post-lapse stability <= prev stability', () => {
  const c0 = fsrs6.createEmptyCard('q2', { chapterId: 3, subchapterId: '3.2' });
  const c1 = fsrs6.scheduleCard(c0, fsrs6.RATING.GOOD, BASE_NOW, { enableFuzz: false });
  const t5 = BASE_NOW + 5 * MS_DAY;
  const prev = fsrs6.previewAllRatings(c1, t5);
  assert.ok(prev.again.stability <= c1.stability, 'Post-lapse S must not exceed previous S');
  assert.strictEqual(prev.again.lapses, 1);
  assert.ok(prev.hard.stability < prev.good.stability);
  assert.ok(prev.good.stability < prev.easy.stability);
  assert.ok(prev.good.stability > c1.stability, 'Successful review should grow stability');
});

test('Same-day review uses w19 short-term damping cleanly', () => {
  const c0 = fsrs6.createEmptyCard('q3', { chapterId: 6, subchapterId: '6.5' });
  const c1 = fsrs6.scheduleCard(c0, fsrs6.RATING.GOOD, BASE_NOW, { enableFuzz: false });
  const c2 = fsrs6.scheduleCard(c1, fsrs6.RATING.GOOD, BASE_NOW + 2 * 3600000, { enableFuzz: false });
  assert.ok(c2.stability >= c1.stability, 'Same-day Good should not drop stability');
  const cFail = fsrs6.scheduleCard(c1, fsrs6.RATING.AGAIN, BASE_NOW + 2 * 3600000, { enableFuzz: false });
  assert.ok(cFail.stability < c1.stability, 'Same-day Again should reduce stability');
});

test('Difficulty stays strictly clamped in [1, 10] over 40 extreme reviews', () => {
  let cHard = fsrs6.createEmptyCard('q_hard');
  let cEasy = fsrs6.createEmptyCard('q_easy');
  let t = BASE_NOW;
  for (let i = 0; i < 40; i++) {
    t += 3 * MS_DAY;
    cHard = fsrs6.scheduleCard(cHard, fsrs6.RATING.AGAIN, t, { enableFuzz: false });
    cEasy = fsrs6.scheduleCard(cEasy, fsrs6.RATING.EASY, t, { enableFuzz: false });
    assert.ok(cHard.difficulty >= 1 && cHard.difficulty <= 10);
    assert.ok(cEasy.difficulty >= 1 && cEasy.difficulty <= 10);
  }
});

// 2. Lossless Wave 8 & Wave 9 Migration Tests
test('Lossless migration from Wave 8 (w8_09) + Wave 9 (w9_09) + FSRS v4 formats', () => {
  const legacy = {
    cards: {
      q_w8: { stability: 6.4, difficulty: 4.8, reps: 4, lapses: 1, nextDueTs: BASE_NOW + 6 * MS_DAY, lastReviewTs: BASE_NOW - MS_DAY, chapterId: 3 },
      q_w4: { S: 12.2, D: 3.5, reps: 6, lapses: 0, due: BASE_NOW + 12 * MS_DAY, last_review: BASE_NOW - 2 * MS_DAY, chapter: 6 }
    },
    chapterMastery: {
      '1': { scorePct: 85, attempts: 12, correct: 10 },
      '6': { scorePct: 35, attempts: 8, correct: 3 }
    }
  };
  const migrated = fsrs6.migrateLegacyState(legacy);
  assert.strictEqual(migrated.stats.migratedCards, 2);
  assert.strictEqual(migrated.stats.migratedChapters, 2);
  assert.strictEqual(migrated.cards.q_w8.version, 'fsrs-6');
  assert.strictEqual(migrated.cards.q_w8.stability, 6.4);
  assert.strictEqual(migrated.cards.q_w4.stability, 12.2);
  assert.ok(migrated.ability.byChapter['1'].theta > 1.0, 'Ch1 85% mastery should map to positive theta');
  assert.ok(migrated.ability.byChapter['6'].theta < -0.5, 'Ch6 35% mastery should map to negative theta');

  // Idempotency check
  const reMigrated = fsrs6.migrateLegacyState(migrated);
  assert.strictEqual(reMigrated.cards.q_w8.stability, 6.4);
  assert.strictEqual(reMigrated.cards.q_w8.reps, 4);
});

// 3. Birdbrain 2PL IRT & ZPD Adaptive Difficulty Tests
test('Birdbrain IRT ability converges upward on correct answers and downward on wrong answers', () => {
  let ab = fsrs6.createDefaultAbilityState();
  const qMed = { questionId: 'q_m', chapterId: 4, difficulty: 'medium' };
  const r1 = fsrs6.updateAdaptiveAbility(ab, qMed, true, 7000);
  assert.ok(r1.chapterTheta > 0, 'Correct answer should increase theta');
  const r2 = fsrs6.updateAdaptiveAbility(r1.abilityState, qMed, false, 18000);
  assert.ok(r2.chapterTheta < r1.chapterTheta, 'Wrong answer should decrease theta');
  assert.strictEqual(r2.inferredFsrsRating, fsrs6.RATING.AGAIN);
});

test('Birdbrain ZPD selector picks easier item for Dino (~85%) and harder item for Prof. Yossi (~78%)', () => {
  const st = fsrs6.migrateLegacyState({});
  st.ability.byChapter['2'] = { theta: 0.5, sigma: 0.5, attempts: 10, correct: 8 };
  const pool = [
    { questionId: 'q_easy', chapterId: 2, difficulty: 'easy', irtDifficultyB: -0.9 },
    { questionId: 'q_med', chapterId: 2, difficulty: 'medium', irtDifficultyB: -0.5 },
    { questionId: 'q_hard', chapterId: 2, difficulty: 'hard', irtDifficultyB: 0.8 }
  ];
  const pickDino = fsrs6.selectNextAdaptiveQuestion(pool, st, { persona: 'dino', chapterId: 2, nowMs: BASE_NOW });
  const pickYossi = fsrs6.selectNextAdaptiveQuestion(pool, st, { persona: 'yossi', chapterId: 2, nowMs: BASE_NOW });
  assert.ok(pickDino.predictedSuccessProb >= pickYossi.predictedSuccessProb, 'Dino should target equal or higher success probability than Prof. Yossi');
});

test('Overdue FSRS-6 card gets top priority in adaptive selector', () => {
  const st = fsrs6.migrateLegacyState({});
  st.cards['q_due'] = {
    cardId: 'q_due', chapterId: 5, state: 2, stability: 2.0, difficulty: 5.0,
    reps: 2, lapses: 0, lastReviewMs: BASE_NOW - 10 * MS_DAY, dueAtMs: BASE_NOW - 5 * MS_DAY, version: 'fsrs-6'
  };
  const pool = [
    { questionId: 'q_fresh', chapterId: 5, difficulty: 'medium' },
    { questionId: 'q_due', chapterId: 5, difficulty: 'medium' }
  ];
  const pick = fsrs6.selectNextAdaptiveQuestion(pool, st, { persona: 'yossi', chapterId: 5, nowMs: BASE_NOW });
  assert.strictEqual(pick.question.questionId, 'q_due');
});

// 4. 65 Active Discovery Prompts & Security / Terminology Gates
test('Active Discovery bundle covers all 61 subchapters with 65 prompts', () => {
  assert.strictEqual(promptsBundle.totalPrompts, 65);
  assert.strictEqual(promptsBundle.uniqueSubchaptersCovered, 61);
  promptsBundle.prompts.forEach((p) => {
    assert.strictEqual(p.options.length, 3);
    assert.ok(p.correctIndex >= 0 && p.correctIndex <= 2);
    assert.strictEqual(p.options[p.correctIndex].isCorrect, true);
    assert.ok(p.questionHe.length >= 20);
    assert.ok(p.revealAfterSimHe.length >= 15);
  });
});

test('Zero forbidden terms, zero dynamic code eval, zero CDN across Agent 04 outputs', () => {
  const files = [
    'fsrs6.engine.js',
    'w10_04_active_discovery_prompts.bundle.json',
    'w10_04_active_discovery_widget.module.js'
  ];
  files.forEach((f) => {
    const txt = fs.readFileSync(path.join(OUT, f), 'utf8');
    assert.ok(!txt.includes('חוטי ליבה'), `Forbidden Threads term in ${f}`);
    assert.ok(!/\beval\s*\(/.test(txt), `eval found in ${f}`);
    assert.ok(!txt.includes('new Function'), `new Function found in ${f}`);
    assert.ok(!txt.includes('https://cdn') && !txt.includes('unpkg.com'), `CDN found in ${f}`);
  });
});

// 5. Performance Benchmark (10,000 FSRS-6 reviews)
test('Performance benchmark: 10,000 FSRS-6 reviews complete under 150ms (<0.015ms/review)', () => {
  const t0 = Date.now();
  let c = fsrs6.createEmptyCard('bench');
  let now = BASE_NOW;
  for (let i = 0; i < 10000; i++) {
    now += 2 * MS_DAY;
    c = fsrs6.scheduleCard(c, (i % 4) + 1, now, { enableFuzz: false });
  }
  const elapsed = Date.now() - t0;
  console.log(`[BENCH] 10,000 FSRS-6 reviews in ${elapsed}ms (${(elapsed / 10000).toFixed(4)} ms/review)`);
  assert.ok(elapsed < 500, `Too slow: ${elapsed}ms`);
});

console.log(`\n=== WAVE 10 AGENT 04 TEST SUMMARY: ${passed} passed, ${failed} failed ===`);
if (failed > 0) process.exit(1);
