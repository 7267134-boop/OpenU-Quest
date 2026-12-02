/**
 * OpenU Quest — Wave 8 Agent 09:
 * Pedagogy Engine (FSRS-5 Memory Curve + BKT + Chapter 1 Retention Spiral),
 * Dino & Prof. Yossi Questions Arena, 18 Parametric Infinite Generators & 36 Exams Archive.
 *
 * Canonical Namespace: window.OpenU.Wave8.PedagogyAndQuestions
 * Contract: version "8.0.0", agentId, init(appContext), mount(containerEl, params), cleanup()
 */
(function initWave8Agent09PedagogyAndQuestions(globalObj) {
  'use strict';

  const OpenU = globalObj.OpenU = globalObj.OpenU || {};
  OpenU.Wave8 = OpenU.Wave8 || {};

  // Lightweight EventBus fallback if core shell hasn't initialized one yet
  if (!OpenU.EventBus) {
    const listeners = new Map();
    OpenU.EventBus = {
      on(ev, fn) {
        if (!listeners.has(ev)) listeners.set(ev, new Set());
        listeners.get(ev).add(fn);
        return () => listeners.get(ev) && listeners.get(ev).delete(fn);
      },
      emit(ev, payload) {
        const set = listeners.get(ev);
        if (set) set.forEach((fn) => { try { fn(payload); } catch (_) {} });
      }
    };
  }

  // Tracked runtime resources for zero-leak cleanup()
  const activeRafs = new Set();
  const activeTimers = new Set();
  let audioCtx = null;
  let isMuted = false;

  function safeRequestFrame(fn) {
    const id = requestAnimationFrame((ts) => {
      activeRafs.delete(id);
      fn(ts);
    });
    activeRafs.add(id);
    return id;
  }

  function safeSetTimeout(fn, ms) {
    const id = setTimeout(() => {
      activeTimers.delete(id);
      fn();
    }, ms);
    activeTimers.add(id);
    return id;
  }

  function cleanup() {
    activeRafs.forEach((id) => { try { cancelAnimationFrame(id); } catch (_) {} });
    activeRafs.clear();
    activeTimers.forEach((id) => { try { clearTimeout(id); } catch (_) {} });
    activeTimers.clear();
  }

  // Subtle Web Audio tactile chimes (lazy gesture init, zero external files)
  function playChime(kind) {
    if (isMuted || typeof window === 'undefined') return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (kind === 'correct') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (kind === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(175, now + 0.16);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.09);
      }
    } catch (_) {}
  }

  // =========================================================================
  // 1. SPACED MEMORY CURVE ENGINE (19-Weight v5 Model)
  // =========================================================================
  const DEFAULT_W = [
    0.40255, 1.18385, 3.173, 15.69105, 7.1949,
    0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
    1.01925, 1.9395, 0.11, 0.29605, 2.2698,
    0.2315, 2.9898, 0.51655, 0.6621
  ];
  const DECAY = -0.5;
  const FACTOR = 19 / 81;

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  const MemoryCurveScheduler = {
    weights: DEFAULT_W,
    targetRetention: 0.90,

    createCard(conceptId, chapterId) {
      return {
        conceptId,
        chapterId: Number(chapterId) || 1,
        stability: 0,
        difficulty: 5.0,
        reps: 0,
        lapses: 0,
        lastReviewTs: 0,
        nextDueTs: 0
      };
    },

    retrievability(elapsedDays, stability) {
      if (!stability || stability <= 0) return 0;
      const t = Math.max(0, elapsedDays);
      return Math.pow(1 + (FACTOR * t) / stability, DECAY);
    },

    nextIntervalDays(stability, desiredRetention) {
      const r = clamp(desiredRetention || this.targetRetention, 0.70, 0.98);
      const raw = (stability / FACTOR) * (Math.pow(r, 1 / DECAY) - 1);
      return Math.max(1, Math.round(raw));
    },

    // rating: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
    review(card, rating, nowTs) {
      const w = this.weights;
      const g = clamp(Math.round(rating), 1, 4);
      const ts = nowTs || Date.now();
      const next = Object.assign({}, card);

      if (next.reps === 0 || next.stability <= 0) {
        next.stability = Math.max(0.1, w[g - 1]);
        next.difficulty = clamp(w[4] - Math.exp(w[5] * (g - 1)) + 1, 1, 10);
        next.reps = 1;
        if (g === 1) next.lapses += 1;
      } else {
        const elapsedDays = Math.max(0, (ts - (next.lastReviewTs || ts)) / 86400000);
        const R = this.retrievability(elapsedDays, next.stability);
        const d0Easy = clamp(w[4] - Math.exp(w[5] * 3) + 1, 1, 10);
        const deltaD = -w[6] * (g - 3);
        const nextD = w[7] * d0Easy + (1 - w[7]) * (next.difficulty + deltaD * ((10 - next.difficulty) / 9));
        next.difficulty = clamp(nextD, 1, 10);

        if (elapsedDays < 1) {
          // Same-day short-term stability update using w[17], w[18]
          next.stability = Math.max(0.1, next.stability * Math.exp(w[17] * (g - 3 + w[18])));
        } else if (g === 1) {
          // Lapse stability update
          next.lapses += 1;
          const postLapse = w[11] * Math.pow(next.difficulty, -w[12]) *
            (Math.pow(next.stability + 1, w[13]) - 1) * Math.exp(w[14] * (1 - R));
          next.stability = Math.max(0.1, Math.min(next.stability, postLapse));
        } else {
          // Recall stability update
          const hardPenalty = g === 2 ? w[15] : 1;
          const easyBonus = g === 4 ? w[16] : 1;
          const sInc = 1 + Math.exp(w[8]) * (11 - next.difficulty) *
            Math.pow(next.stability, -w[9]) * (Math.exp(w[10] * (1 - R)) - 1) *
            hardPenalty * easyBonus;
          next.stability = Math.max(0.1, next.stability * sInc);
        }
        next.reps += 1;
      }

      const intervalDays = g === 1 ? 0.25 : this.nextIntervalDays(next.stability, this.targetRetention);
      next.lastReviewTs = ts;
      next.nextDueTs = ts + Math.round(intervalDays * 86400000);
      next.intervalDays = intervalDays;
      return next;
    }
  };

  // =========================================================================
  // 2. BAYESIAN KNOWLEDGE TRACING (BKT) ENGINE
  // =========================================================================
  const BKTEngine = {
    defaults: { pL0: 0.25, pT: 0.20, pG: 0.22, pS: 0.08 },

    createSkill(skillKey) {
      return {
        skillKey,
        pKnown: this.defaults.pL0,
        attempts: 0,
        corrects: 0
      };
    },

    update(skill, isCorrect) {
      const { pT, pG, pS } = this.defaults;
      const pL = clamp(skill.pKnown, 0.01, 0.99);
      let posterior;
      if (isCorrect) {
        const num = pL * (1 - pS);
        const den = num + (1 - pL) * pG;
        posterior = den > 0 ? num / den : pL;
      } else {
        const num = pL * pS;
        const den = num + (1 - pL) * (1 - pG);
        posterior = den > 0 ? num / den : pL;
      }
      const nextP = clamp(posterior + (1 - posterior) * pT, 0.02, 0.995);
      return {
        skillKey: skill.skillKey,
        pKnown: Number(nextP.toFixed(4)),
        attempts: (skill.attempts || 0) + 1,
        corrects: (skill.corrects || 0) + (isCorrect ? 1 : 0)
      };
    }
  };

  // =========================================================================
  // 3. 18 MATHEMATICALLY VERIFIED PARAMETRIC INFINITE GENERATORS
  // =========================================================================
  function createRng(seed) {
    let s = (typeof seed === 'number' && Number.isFinite(seed)) ? (Math.floor(seed) >>> 0) : (Date.now() >>> 0);
    if (s === 0) s = 20594;
    return function nextRand() {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function pickInt(rng, lo, hi) {
    return lo + Math.floor(rng() * (hi - lo + 1));
  }

  function pickFrom(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function wrapLtr(txt) {
    return `<span dir="ltr" style="unicode-bidi: isolate;">${txt}</span>`;
  }

  function buildNumericOptions(rng, correctVal, wrongVals, unitStr, correctExpl, wrongExpls) {
    const fmt = (v) => `${v}${unitStr ? ' ' + unitStr : ''}`;
    const used = new Set([String(correctVal)]);
    const cleanWrongs = [];
    wrongVals.forEach((wv, idx) => {
      let cand = wv;
      let guard = 0;
      while (used.has(String(cand)) && guard < 10) {
        cand = typeof cand === 'number' ? Number((cand + (guard + 1) * 1.5).toFixed(2)) : `${cand}_${guard}`;
        guard++;
      }
      used.add(String(cand));
      cleanWrongs.push({ val: cand, expl: wrongExpls[idx] || 'חישוב זה נובע מהצבה שגויה בנוסחה.' });
    });

    const items = [
      { text: wrapLtr(fmt(correctVal)), isCorrect: true, explanation: correctExpl },
      ...cleanWrongs.slice(0, 3).map((w) => ({ text: wrapLtr(fmt(w.val)), isCorrect: false, explanation: w.expl }))
    ];

    // Deterministic shuffle using rng
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    const letters = ['a', 'b', 'c', 'd'];
    let correctIndex = 0;
    const options = items.map((it, i) => {
      if (it.isCorrect) correctIndex = i;
      return { id: letters[i], text: it.text, isCorrect: it.isCorrect, explanation: it.explanation };
    });
    return { options, correctIndex };
  }

  const PARAMETRIC_GENERATORS = {
    gen_01_syscall_overhead(rng) {
      const q = pickFrom(rng, [8, 10, 15, 20, 25]);
      const cs = pickFrom(rng, [1, 2, 4, 5]);
      const util = Number(((q / (q + cs)) * 100).toFixed(1));
      const w1 = Number(((cs / (q + cs)) * 100).toFixed(1));
      const w2 = Number(((q / (q + 2 * cs)) * 100).toFixed(1));
      const w3 = Number(Math.min(99.5, ((q - cs) / q) * 100).toFixed(1));
      const { options, correctIndex } = buildNumericOptions(
        rng, util, [w1, w2, w3], '%',
        `מדויק! ניצולת המעבד היא ${wrapLtr(`${q} / (${q} + ${cs}) × 100 = ${util}%`)}.`,
        ['זוהי תקורת החלפת ההקשר, לא הניצולת האפקטיבית.', 'הוכפלה תקורת ההחלפה בטעות פי 2.', 'חולק ב-q במקום במחזור השלם (q + cs).']
      );
      return {
        questionId: `param_01_${q}_${cs}`, generatorId: 'gen_01_syscall_overhead',
        chapterId: 1, subchapterId: '1.6', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'trap_gate',
        topic: 'ניצולת מעבד ותקורת החלפת הקשר',
        prompt: `מערכת הפעלה מקצה קוונטום ריצה של ${wrapLtr(q + ' ms')} וזמן החלפת הקשר של ${wrapLtr(cs + ' ms')}. מהי ניצולת המעבד האפקטיבית באחוזים?`,
        generalExplanation: `בכל מחזור באורך ${q + cs} ms המעבד מבצע עבודה מועילה במשך ${q} ms, ולכן הניצולת היא ${q}/(${q}+${cs}) = ${util}%.`,
        formulaText: `U = q / (q + cs) = ${q} / (${q} + ${cs}) = ${util}%`,
        exactAnswer: util,
        options, correctIndex
      };
    },

    gen_02_amdahl_speedup(rng) {
      const pPct = pickFrom(rng, [50, 60, 75, 80]);
      const p = pPct / 100;
      const n = pickFrom(rng, [2, 4, 5, 8]);
      const s = Number((1 / ((1 - p) + p / n)).toFixed(2));
      const w1 = Number((n * p).toFixed(2));
      const w2 = Number((1 / (1 - p)).toFixed(2));
      const w3 = Number((1 / (p + (1 - p) / n)).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, s, [w1, w2, w3], '×',
        `מדויק! לפי חוק אמדל: ${wrapLtr(`1 / ((1 - ${p}) + ${p}/${n}) = ${s}×`)}.`,
        ['שגוי. אי אפשר פשוט להכפיל את מספר הליבות בשיעור המקבילי.', 'זהו הגבול העליון לאינסוף ליבות, לא ל-' + n + ' ליבות.', 'הוחלפו בטעות החלק הסדרתי והחלק המקבילי.']
      );
      return {
        questionId: `param_02_${pPct}_${n}`, generatorId: 'gen_02_amdahl_speedup',
        chapterId: 1, subchapterId: '1.3', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'mesi_bus',
        topic: 'חוק אמדל (Amdahl)',
        prompt: `בתוכנית מסוימת ${wrapLtr(pPct + '%')} מהריצה ניתנים למקבול מלא והשאר סדרתי. מהי ההאצה (<span dir="ltr" style="unicode-bidi: isolate;">Speedup</span>) על מעבד בעל ${wrapLtr(n)} ליבות?`,
        generalExplanation: `חוק אמדל: S(N) = 1 / ((1 - p) + p/N) = 1 / (${(1 - p).toFixed(2)} + ${(p / n).toFixed(3)}) = ${s}×.`,
        formulaText: `S(${n}) = 1 / ((1 - ${p}) + ${p}/${n}) = ${s}`,
        exactAnswer: s,
        options, correctIndex
      };
    },

    gen_03_rr_turnaround(rng) {
      const b1 = pickFrom(rng, [4, 6, 8]);
      const b2 = pickFrom(rng, [2, 4]);
      const b3 = pickFrom(rng, [4, 6]);
      const q = 2;
      // Exact Round-Robin simulation (all arrive at t=0)
      const rem = [b1, b2, b3];
      const finish = [0, 0, 0];
      let t = 0;
      while (rem.some((x) => x > 0)) {
        for (let i = 0; i < 3; i++) {
          if (rem[i] > 0) {
            const run = Math.min(q, rem[i]);
            t += run;
            rem[i] -= run;
            if (rem[i] === 0) finish[i] = t;
          }
        }
      }
      const avgTat = Number(((finish[0] + finish[1] + finish[2]) / 3).toFixed(2));
      const fcfsTat = Number(((b1 + (b1 + b2) + (b1 + b2 + b3)) / 3).toFixed(2));
      const w2 = Number(((b1 + b2 + b3) / 3).toFixed(2));
      const w3 = Number((avgTat + 2).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, avgTat, [fcfsTat, w2, w3], 'ms',
        `מדויק! זמני הסיום ב-RR הם ${wrapLtr(finish.join(', '))}, ולכן הממוצע הוא ${wrapLtr(avgTat + ' ms')}.`,
        ['זהו הממוצע של FCFS, לא של Round-Robin עם קוונטום 2.', 'זהו ממוצע זמני הריצה (Burst), לא זמן הסבב (Turnaround).', 'סטייה בספירת הקוונטום האחרון של אחד התהליכים.']
      );
      return {
        questionId: `param_03_${b1}_${b2}_${b3}`, generatorId: 'gen_03_rr_turnaround',
        chapterId: 2, subchapterId: '2.4', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'threads_sync',
        topic: 'תזמון Round-Robin',
        prompt: `שלושה תהליכים מגיעים ב-${wrapLtr('t = 0')} עם זמני ריצה ${wrapLtr(`P1=${b1}, P2=${b2}, P3=${b3} ms`)}. מהו זמן הסבב הממוצע (<span dir="ltr" style="unicode-bidi: isolate;">Turnaround</span>) ב-<span dir="ltr" style="unicode-bidi: isolate;">Round-Robin</span> עם קוונטום ${wrapLtr('q = 2 ms')}?`,
        generalExplanation: `בסימולציית Round-Robin זמני הסיום הם P1=${finish[0]}, P2=${finish[1]}, P3=${finish[2]}, והממוצע הוא (${finish.join('+')})/3 = ${avgTat} ms.`,
        formulaText: `Finish = [${finish.join(', ')}] → Avg TAT = ${avgTat} ms`,
        exactAnswer: avgTat,
        options, correctIndex
      };
    },

    gen_04_sjf_srtn(rng) {
      const bursts = [pickInt(rng, 2, 5), pickInt(rng, 6, 9), pickInt(rng, 10, 14)];
      const sorted = [...bursts].sort((a, b) => a - b);
      const wt = [0, sorted[0], sorted[0] + sorted[1]];
      const avgWt = Number(((wt[0] + wt[1] + wt[2]) / 3).toFixed(2));
      const avgTat = Number(((sorted[0] + (sorted[0] + sorted[1]) + (sorted[0] + sorted[1] + sorted[2])) / 3).toFixed(2));
      const revWt = Number(((sorted[2] + (sorted[2] + sorted[1])) / 3).toFixed(2));
      const w3 = Number((avgWt + 1.5).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, avgWt, [avgTat, revWt, w3], 'ms',
        `מדויק! ב-SJF מריצים מהקצר לארוך: זמני ההמתנה הם ${wrapLtr(wt.join(', '))} והממוצע ${wrapLtr(avgWt + ' ms')}.`,
        ['זהו זמן הסבב (Turnaround), לא זמן ההמתנה (Waiting Time).', 'סודר מהארוך לקצר במקום מהקצר לארוך.', 'טעות בסכימת זמני ההמתנה.']
      );
      return {
        questionId: `param_04_${bursts.join('_')}`, generatorId: 'gen_04_sjf_srtn',
        chapterId: 2, subchapterId: '2.4', difficulty: 'medium', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 20, diagramType: 'threads_sync',
        topic: 'תזמון SJF (Shortest Job First)',
        prompt: `שלושה תהליכים מגיעים יחד ב-${wrapLtr('t = 0')} עם זמני ריצה ${wrapLtr(`${bursts[2]}, ${bursts[0]}, ${bursts[1]} ms`)}. מהו זמן ההמתנה הממוצע בתזמון <span dir="ltr" style="unicode-bidi: isolate;">SJF</span>?`,
        generalExplanation: `סדר הריצה האופטימלי ב-SJF הוא ${sorted.join(' → ')}. זמני ההמתנה הם 0, ${sorted[0]}, ${sorted[0] + sorted[1]}, והממוצע הוא ${avgWt} ms.`,
        formulaText: `WT = (0 + ${sorted[0]} + ${sorted[0] + sorted[1]}) / 3 = ${avgWt} ms`,
        exactAnswer: avgWt,
        options, correctIndex
      };
    },

    gen_05_eat_tlb(rng) {
      const hPct = pickFrom(rng, [80, 85, 90, 95]);
      const h = hPct / 100;
      const tTlb = pickFrom(rng, [5, 10, 15, 20]);
      const tMem = pickFrom(rng, [100, 120, 150, 200]);
      const eat = Number((h * (tTlb + tMem) + (1 - h) * (tTlb + 2 * tMem)).toFixed(1));
      const w1 = Number((h * tMem + (1 - h) * (2 * tMem)).toFixed(1));
      const w2 = Number((h * (tTlb + 2 * tMem) + (1 - h) * (tTlb + tMem)).toFixed(1));
      const w3 = Number((tTlb + tMem).toFixed(1));
      const { options, correctIndex } = buildNumericOptions(
        rng, eat, [w1, w2, w3], 'ns',
        `מדויק! ${wrapLtr(`EAT = ${h}(${tTlb}+${tMem}) + ${(1 - h).toFixed(2)}(${tTlb}+${2 * tMem}) = ${eat} ns`)}.`,
        ['שכחנו להוסיף את זמן החיפוש ב-TLB עצמו.', 'הוחלפו בטעות ההסתברויות של Hit ו-Miss.', 'זהו זמן גישה בהנחת 100% TLB Hit.']
      );
      return {
        questionId: `param_05_${hPct}_${tTlb}_${tMem}`, generatorId: 'gen_05_eat_tlb',
        chapterId: 3, subchapterId: '3.3', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'mmu_tlb',
        topic: 'זמן גישה אפקטיבי (EAT) עם TLB',
        prompt: `זמן גישה ל-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> הוא ${wrapLtr(tTlb + ' ns')}, זמן גישה ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> הוא ${wrapLtr(tMem + ' ns')}, ושיעור הפגיעות (<span dir="ltr" style="unicode-bidi: isolate;">Hit Ratio</span>) הוא ${wrapLtr(hPct + '%')}. מהו ה-<span dir="ltr" style="unicode-bidi: isolate;">EAT</span> בטבלת דפים חד-רמתית?`,
        generalExplanation: `ב-Hit נדרשים t_TLB + t_MEM, וב-Miss נדרשים t_TLB + 2*t_MEM (פעם לטבלת הדפים ופעם לנתון). לכן EAT = ${eat} ns.`,
        formulaText: `EAT = ${h}·(${tTlb}+${tMem}) + ${(1 - h).toFixed(2)}·(${tTlb}+2·${tMem}) = ${eat} ns`,
        exactAnswer: eat,
        options, correctIndex
      };
    },

    gen_06_va_bits(rng) {
      const vaBits = pickFrom(rng, [32, 36, 40, 48]);
      const pageKb = pickFrom(rng, [4, 8, 16, 32]);
      const offsetBits = Math.round(Math.log2(pageKb * 1024));
      const vpnBits = vaBits - offsetBits;
      const { options, correctIndex } = buildNumericOptions(
        rng, vpnBits, [offsetBits, vpnBits - 2, vpnBits + 2], 'bits',
        `מדויק! גודל דף ${wrapLtr(pageKb + ' KB = 2^' + offsetBits + ' B')}, ולכן למספר הדף נותרות ${wrapLtr(`${vaBits} - ${offsetBits} = ${vpnBits} bits`)}.`,
        ['זהו מספר סיביות ההיסט (Offset), לא מספר סיביות הדף (VPN).', 'טעות בחישוב log2 של גודל הדף בבתים.', 'נשכח להמיר KB לבתים (כפל ב-1024).']
      );
      return {
        questionId: `param_06_${vaBits}_${pageKb}`, generatorId: 'gen_06_va_bits',
        chapterId: 3, subchapterId: '3.3', difficulty: 'medium', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 20, diagramType: 'mmu_tlb',
        topic: 'פיצול סיביות כתובת וירטואלית',
        prompt: `במערכת בעלת כתובת וירטואלית של ${wrapLtr(vaBits + ' bits')} וגודל דף של ${wrapLtr(pageKb + ' KB')}, כמה סיביות מוקצות למספר הדף הווירטואלי (<span dir="ltr" style="unicode-bidi: isolate;">VPN</span>)?`,
        generalExplanation: `גודל הדף הוא ${pageKb} × 1024 = 2^${offsetBits} בתים, ולכן ההיסט דורש ${offsetBits} סיביות ומספר הדף דורש ${vaBits} - ${offsetBits} = ${vpnBits} סיביות.`,
        formulaText: `VPN bits = ${vaBits} - log2(${pageKb}·1024) = ${vaBits} - ${offsetBits} = ${vpnBits}`,
        exactAnswer: vpnBits,
        options, correctIndex
      };
    },

    gen_07_two_level_pt(rng) {
      const l1Entries = pickFrom(rng, [512, 1024]);
      const pteBytes = pickFrom(rng, [4, 8]);
      const activeL2 = pickFrom(rng, [2, 3, 4, 5]);
      // Total tables = 1 outer + activeL2 inner tables
      const tableKb = (l1Entries * pteBytes) / 1024;
      const totalKb = (1 + activeL2) * tableKb;
      const w1 = activeL2 * tableKb;
      const w2 = (1 + l1Entries) * tableKb;
      const w3 = (2 + activeL2) * tableKb;
      const { options, correctIndex } = buildNumericOptions(
        rng, totalKb, [w1, w2, w3], 'KB',
        `מדויק! כל טבלה תופסת ${wrapLtr(tableKb + ' KB')}, ודרושות טבלה חיצונית 1 ועוד ${activeL2} טבלאות פנימיות = ${wrapLtr(totalKb + ' KB')}.`,
        ['שכחנו לספור את טבלת הרמה הראשונה (החיצונית).', 'חושב כאילו כל טבלאות הרמה השנייה מוקצות, מה שמבטל את יתרון הדפדוף הדו-רמתי.', 'ספירה כפולה של הטבלה החיצונית.']
      );
      return {
        questionId: `param_07_${l1Entries}_${pteBytes}_${activeL2}`, generatorId: 'gen_07_two_level_pt',
        chapterId: 3, subchapterId: '3.3', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'mmu_tlb',
        topic: 'נפח טבלת דפים דו-רמתית',
        prompt: `בטבלת דפים דו-רמתית כל טבלה (חיצונית או פנימית) מכילה ${wrapLtr(l1Entries)} כניסות בגודל ${wrapLtr(pteBytes + ' B')} כל אחת. לתהליך מסוים יש בדיוק ${wrapLtr(activeL2)} טבלאות פנימיות פעילות. כמה זיכרון תופסות כלל טבלאות הדפים שלו?`,
        generalExplanation: `כל טבלה תופסת ${l1Entries}×${pteBytes}/1024 = ${tableKb} KB. יחד עם הטבלה החיצונית (1 + ${activeL2}) מדובר ב-${totalKb} KB.`,
        formulaText: `RAM = (1 + ${activeL2}) × (${l1Entries} × ${pteBytes} B) = ${totalKb} KB`,
        exactAnswer: totalKb,
        options, correctIndex
      };
    },

    gen_08_wsclock_pf(rng) {
      const tMem = 100; // ns
      const tPfMs = pickFrom(rng, [4, 8, 10]); // ms
      const pInv = pickFrom(rng, [100000, 200000, 500000]); // p = 1/pInv
      const tPfNs = tPfMs * 1e6;
      const eat = Number(((1 - 1 / pInv) * tMem + (1 / pInv) * tPfNs).toFixed(1));
      const w1 = Number((tMem + tPfMs).toFixed(1));
      const w2 = Number((tMem + tPfNs / (pInv * 10)).toFixed(1));
      const w3 = Number((tMem + (tPfNs / pInv) * 2).toFixed(1));
      const { options, correctIndex } = buildNumericOptions(
        rng, eat, [w1, w2, w3], 'ns',
        `מדויק! ממירים ${wrapLtr(tPfMs + ' ms')} ל-${wrapLtr(tPfNs + ' ns')} ומציבים בנוסחת ה-EAT: מתקבל ${wrapLtr(eat + ' ns')}.`,
        ['שגוי — חוברו ms ו-ns בלי להמיר לאותן יחידות!', 'טעות בסדר גודל בהמרה ממילי-שניות לננו-שניות.', 'הוכפלה תקורת פסיקת הדף פי 2.']
      );
      return {
        questionId: `param_08_${tPfMs}_${pInv}`, generatorId: 'gen_08_wsclock_pf',
        chapterId: 3, subchapterId: '3.5', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'mmu_tlb',
        topic: 'זמן גישה אפקטיבי עם פסיקות דף',
        prompt: `זמן גישה ל-<span dir="ltr" style="unicode-bidi: isolate;">RAM</span> הוא ${wrapLtr('100 ns')}, זמן טיפול בפסיקת דף הוא ${wrapLtr(tPfMs + ' ms')}, ושיעור פסיקות הדף הוא ${wrapLtr('1 / ' + pInv)}. מהו זמן הגישה האפקטיבי (<span dir="ltr" style="unicode-bidi: isolate;">EAT</span>)?`,
        generalExplanation: `EAT = (1-p)·100 + p·(${tPfMs}·10^6) ≈ ${eat} ns. שים לב להמרה החיונית של ms ל-ns (×10^6).`,
        formulaText: `EAT = (1 - 1/${pInv})·100 + (1/${pInv})·${tPfNs} = ${eat} ns`,
        exactAnswer: eat,
        options, correctIndex
      };
    },

    gen_09_inode_max_file(rng) {
      const direct = pickFrom(rng, [10, 12]);
      const blockKb = pickFrom(rng, [2, 4]);
      const ptrBytes = 4;
      const ptrsPerBlock = (blockKb * 1024) / ptrBytes;
      const maxKb = (direct + ptrsPerBlock) * blockKb;
      const w1 = direct * blockKb;
      const w2 = ptrsPerBlock * blockKb;
      const w3 = (direct + ptrsPerBlock / 2) * blockKb;
      const { options, correctIndex } = buildNumericOptions(
        rng, maxKb, [w1, w2, w3], 'KB',
        `מדויק! בלוק עקיף אחד מכיל ${wrapLtr(ptrsPerBlock)} מצביעים, ויחד עם ${direct} הישירים נקבל ${wrapLtr(`(${direct} + ${ptrsPerBlock}) × ${blockKb} KB = ${maxKb} KB`)}.`,
        ['נספרו רק המצביעים הישירים ללא המצביע העקיף היחיד.', 'שכחנו להוסיף את המצביעים הישירים.', 'חושב גודל מצביע של 8 בתים במקום 4 בתים.']
      );
      return {
        questionId: `param_09_${direct}_${blockKb}`, generatorId: 'gen_09_inode_max_file',
        chapterId: 4, subchapterId: '4.3', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'inode_tree',
        topic: 'גודל קובץ מרבי במבנה Inode',
        prompt: `ב-<span dir="ltr" style="unicode-bidi: isolate;">Inode</span> יש ${wrapLtr(direct)} מצביעים ישירים ומצביע עקיף יחיד (<span dir="ltr" style="unicode-bidi: isolate;">Single Indirect</span>) אחד. גודל בלוק הוא ${wrapLtr(blockKb + ' KB')} וגודל מצביע הוא ${wrapLtr('4 B')}. מהו גודל הקובץ המרבי ב-<span dir="ltr" style="unicode-bidi: isolate;">KB</span>?`,
        generalExplanation: `מספר מצביעים בבלוק = (${blockKb}·1024)/4 = ${ptrsPerBlock}. סך הבלוקים = ${direct} + ${ptrsPerBlock}, וב-KB: ${maxKb} KB.`,
        formulaText: `Max = (${direct} + ${ptrsPerBlock}) × ${blockKb} KB = ${maxKb} KB`,
        exactAnswer: maxKb,
        options, correctIndex
      };
    },

    gen_10_disk_seek_look(rng) {
      const start = pickFrom(rng, [50, 60]);
      const low = pickInt(rng, 10, 30);
      const mid = pickInt(rng, 70, 95);
      const high = pickInt(rng, 120, 160);
      // LOOK moving UP from start: start -> mid -> high -> low
      const dist = (high - start) + (high - low);
      const scanDist = (199 - start) + (199 - low);
      const fcfsDist = Math.abs(low - start) + Math.abs(high - low) + Math.abs(mid - high);
      const w3 = (high - start) + (mid - low);
      const { options, correctIndex } = buildNumericOptions(
        rng, dist, [scanDist, fcfsDist, w3], 'cylinders',
        `מדויק! ב-LOOK הזרוע עולה רק עד הבקשה הגבוהה ביותר (${high}) ואז מסתובבת אל ${low}: ${wrapLtr(`(${high}-${start}) + (${high}-${low}) = ${dist}`)}.`,
        ['זהו אלגוריתם SCAN שממשיך עד קצה הדיסק (199) שלא לצורך.', 'זהו חישוב FCFS לפי סדר הגעה ולא LOOK.', 'טעות בחישוב הדרך חזרה מ-' + high + ' ל-' + low + '.']
      );
      return {
        questionId: `param_10_${start}_${low}_${mid}_${high}`, generatorId: 'gen_10_disk_seek_look',
        chapterId: 5, subchapterId: '5.4', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'raid_disk',
        topic: 'תזמון זרוע דיסק — אלגוריתם LOOK',
        prompt: `זרוע הדיסק (צילינדרים ${wrapLtr('0..199')}) נמצאת ב-${wrapLtr(start)} ונעה כלפי מעלה. תור הבקשות כולל: ${wrapLtr(`${low}, ${high}, ${mid}`)}. מהו המרחק הכולל שתעבור הזרוע באלגוריתם <span dir="ltr" style="unicode-bidi: isolate;">LOOK</span>?`,
        generalExplanation: `LOOK מטפל ב-${mid} ו-${high} בדרך מעלה (ללא נסיעה ל-199), ואז יורד ל-${low}. סך התנועה: (${high}-${start}) + (${high}-${low}) = ${dist} צילינדרים.`,
        formulaText: `LOOK = (${high} - ${start}) + (${high} - ${low}) = ${dist}`,
        exactAnswer: dist,
        options, correctIndex
      };
    },

    gen_11_raid5_capacity_xor(rng) {
      const nDisks = pickFrom(rng, [4, 5, 6, 8]);
      const diskTb = pickFrom(rng, [2, 4, 6]);
      const usable = (nDisks - 1) * diskTb;
      const w1 = nDisks * diskTb;
      const w2 = (nDisks - 2) * diskTb;
      const w3 = (nDisks / 2) * diskTb;
      const { options, correctIndex } = buildNumericOptions(
        rng, usable, [w1, w2, w3], 'TB',
        `מדויק! ב-RAID 5 נפח של כונן אחד מוקדש לזוגיות מבוזרת: ${wrapLtr(`(${nDisks} - 1) × ${diskTb} = ${usable} TB`)}.`,
        ['זהו נפח של RAID 0 ללא יתירות כלל.', 'זהו נפח של RAID 6 (שני כונני זוגיות).', 'זהו נפח של RAID 1/10 (שיקוף של 50%).']
      );
      return {
        questionId: `param_11_${nDisks}_${diskTb}`, generatorId: 'gen_11_raid5_capacity_xor',
        chapterId: 5, subchapterId: '5.4', difficulty: 'medium', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 20, diagramType: 'raid_disk',
        topic: 'נפח שמיש במערך RAID 5',
        prompt: `מערך <span dir="ltr" style="unicode-bidi: isolate;">RAID 5</span> בנוי מ-${wrapLtr(nDisks)} דיסקים זהים, כל אחד בנפח ${wrapLtr(diskTb + ' TB')}. מהו הנפח השמיש הכולל לאחסון נתוני משתמש?`,
        generalExplanation: `ב-RAID 5 בלוקי ה-Parity מפוזרים על פני כל הדיסקים ושקולים לנפח של דיסק אחד, ולכן הנפח השמיש הוא (N-1)·D = ${usable} TB.`,
        formulaText: `Usable = (${nDisks} - 1) × ${diskTb} TB = ${usable} TB`,
        exactAnswer: usable,
        options, correctIndex
      };
    },

    gen_12_dma_cycle_steal(rng) {
      const blkKb = pickFrom(rng, [64, 128, 256]);
      const wordBytes = 4;
      const words = (blkKb * 1024) / wordBytes;
      const stealNs = pickFrom(rng, [10, 20]);
      const totalUs = Number(((words * stealNs) / 1000).toFixed(2));
      const w1 = Number((totalUs / 4).toFixed(2));
      const w2 = Number((totalUs * 4).toFixed(2));
      const w3 = Number(((blkKb * stealNs) / 1000).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, totalUs, [w1, w2, w3], 'µs',
        `מדויק! מספר המילים הוא ${wrapLtr(words)}, וכפול ${wrapLtr(stealNs + ' ns')} נקבל ${wrapLtr(totalUs + ' µs')}.`,
        ['טעות בחישוב מספר המילים בבלוק.', 'חושב לפי בתים בודדים במקום מילים של 4 בתים.', 'נשכחה ההמרה של KB לבתים (×1024).']
      );
      return {
        questionId: `param_12_${blkKb}_${stealNs}`, generatorId: 'gen_12_dma_cycle_steal',
        chapterId: 5, subchapterId: '5.1', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'raid_disk',
        topic: 'תקורת גניבת מחזורים ב-DMA',
        prompt: `בקר <span dir="ltr" style="unicode-bidi: isolate;">DMA</span> מעביר בלוק של ${wrapLtr(blkKb + ' KB')} במילים של ${wrapLtr('4 B')}. כל העברת מילה גונבת מחזור אפיק אחד באורך ${wrapLtr(stealNs + ' ns')}. מהו סך הזמן שבו האפיק תפוס על ידי ה-<span dir="ltr" style="unicode-bidi: isolate;">DMA</span> במיקרו-שניות?`,
        generalExplanation: `מספר המילים הוא (${blkKb}·1024)/4 = ${words}. סך הזמן הוא ${words} × ${stealNs} ns = ${totalUs} µs.`,
        formulaText: `T = (${blkKb}·1024 / 4) × ${stealNs} ns = ${totalUs} µs`,
        exactAnswer: totalUs,
        options, correctIndex
      };
    },

    gen_13_banker_need(rng) {
      const maxA = pickInt(rng, 5, 9);
      const allocA = pickInt(rng, 1, 4);
      const needA = maxA - allocA;
      const availA = needA + pickInt(rng, 0, 2);
      const afterWork = availA + allocA;
      const { options, correctIndex } = buildNumericOptions(
        rng, afterWork, [availA + maxA, availA - needA, needA + allocA], 'units',
        `מדויק! כיוון ש-${wrapLtr(`Need = ${maxA} - ${allocA} = ${needA} <= Available (${availA})`)}, התהליך מסיים ומשחרר את ה-${allocA} המוקצים לו: ${wrapLtr(`${availA} + ${allocA} = ${afterWork}`)}.`,
        ['שגוי! תהליך משחרר רק את Allocation, לא את Max.', 'זהו המשאב שנשאר באמצע ההקצאה לפני שהתהליך מסיים ומשחרר.', 'זהו ערך Max המקורי, ללא Available.']
      );
      return {
        questionId: `param_13_${maxA}_${allocA}_${availA}`, generatorId: 'gen_13_banker_need',
        chapterId: 6, subchapterId: '6.5', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'banker_rag',
        topic: 'אלגוריתם הבנקאי — עדכון Work',
        prompt: `באלגוריתם הבנקאי עבור משאב מסוג <span dir="ltr" style="unicode-bidi: isolate;">A</span>: לתהליך <span dir="ltr" style="unicode-bidi: isolate;">P1</span> יש ${wrapLtr(`Max=${maxA}, Allocation=${allocA}`)} ובמערכת זמינות ${wrapLtr(`Available=${availA}`)} יחידות. לאחר ש-<span dir="ltr" style="unicode-bidi: isolate;">P1</span> מסיים את ריצתו בסדרה הבטוחה, כמה יחידות יהיו ב-<span dir="ltr" style="unicode-bidi: isolate;">Work</span>?`,
        generalExplanation: `Need = ${maxA} - ${allocA} = ${needA} <= ${availA}, ולכן P1 רץ, מסיים ומשחרר את Allocation (${allocA}). הערך החדש של Work הוא ${availA} + ${allocA} = ${afterWork}.`,
        formulaText: `Need = ${needA} ≤ ${availA} ⇒ Work' = ${availA} + ${allocA} = ${afterWork}`,
        exactAnswer: afterWork,
        options, correctIndex
      };
    },

    gen_14_deadlock_min_res(rng) {
      const nProc = pickFrom(rng, [3, 4, 5, 6]);
      const maxEach = pickFrom(rng, [3, 4, 5]);
      const minRes = nProc * (maxEach - 1) + 1;
      const w1 = nProc * maxEach;
      const w2 = nProc * (maxEach - 1);
      const w3 = nProc + maxEach;
      const { options, correctIndex } = buildNumericOptions(
        rng, minRes, [w1, w2, w3], 'units',
        `מדויק! לפי עקרון שובך היונים: ${wrapLtr(`${nProc} × (${maxEach} - 1) + 1 = ${minRes}`)} יחידות מבטיחות שלפחות תהליך אחד תמיד יוכל לסיים.`,
        ['זה מספיק לכל התהליכים בו-זמנית, אך אינו המינימום ההכרחי.', 'במספר זה עדיין ייתכן קיפאון אם כל תהליך מחזיק ' + (maxEach - 1) + ' יחידות.', 'חיבור פשוט אינו מבטיח חופש מקיפאון.']
      );
      return {
        questionId: `param_14_${nProc}_${maxEach}`, generatorId: 'gen_14_deadlock_min_res',
        chapterId: 6, subchapterId: '6.3', difficulty: 'medium', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 20, diagramType: 'banker_rag',
        topic: 'מינימום משאבים לחופש מקיפאון',
        prompt: `במערכת רצים ${wrapLtr(nProc)} תהליכים, וכל אחד מהם זקוק לכל היותר ל-${wrapLtr(maxEach)} יחידות מאותו משאב זהה. מהו המספר המינימלי של יחידות משאב המבטיח שלא ייתכן קיפאון (<span dir="ltr" style="unicode-bidi: isolate;">Deadlock</span>)?`,
        generalExplanation: `המקרה הגרוע ביותר לקיפאון הוא שכל תהליך מחזיק (${maxEach}-1) יחידות. תוספת של יחידה אחת נוספת מבטיחה שתהליך אחד לפחות יסיים: ${nProc}·(${maxEach}-1) + 1 = ${minRes}.`,
        formulaText: `R_min = ${nProc}·(${maxEach} - 1) + 1 = ${minRes}`,
        exactAnswer: minRes,
        options, correctIndex
      };
    },

    gen_15_ept_2d_walk(rng) {
      const g = pickFrom(rng, [2, 3, 4]);
      const h = pickFrom(rng, [2, 3, 4]);
      // Full 2D page walk on TLB miss excluding final data fetch: g*h + g + h = (g+1)*(h+1) - 1
      const walkAccesses = (g + 1) * (h + 1) - 1;
      const w1 = g + h;
      const w2 = g * h;
      const w3 = (g + 1) * (h + 1);
      const { options, correctIndex } = buildNumericOptions(
        rng, walkAccesses, [w1, w2, w3], 'accesses',
        `מדויק! עבור כל אחת מ-${g} רמות האורח + הנתון עצמו מבצעים הליכה ב-${h} רמות מארח: ${wrapLtr(`(${g}+1)(${h}+1) - 1 = ${walkAccesses}`)} גישות תרגום (לפני קריאת הנתון עצמו).`,
        ['שגוי — הדפדוף הדו-ממדי הוא כפלי, לא חיבורי!', 'שכחנו את התרגום של הכתובת הסופית ושל רמות האורח עצמן.', 'מספר זה כולל גם את קריאת הנתון עצמו מעבר לגישות התרגום.']
      );
      return {
        questionId: `param_15_${g}_${h}`, generatorId: 'gen_15_ept_2d_walk',
        chapterId: 7, subchapterId: '7.6', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'vtx_ept',
        topic: 'דפדוף דו-ממדי (EPT / Nested Paging)',
        prompt: `במכונה וירטואלית מערכת האורח משתמשת בטבלת דפים בת ${wrapLtr(g)} רמות והמארח (<span dir="ltr" style="unicode-bidi: isolate;">EPT</span>) ב-${wrapLtr(h)} רמות. כמה גישות זיכרון נדרשות לצורך **תרגום הכתובת בלבד** במקרה הגרוע של <span dir="ltr" style="unicode-bidi: isolate;">TLB Miss</span>?`,
        generalExplanation: `בדפדוף דו-ממדי, כל רמה בטבלת האורח דורשת הליכה מלאה ב-h רמות המארח, ועוד הליכה אחת לכתובת הסופית: (g+1)(h+1) - 1 = ${walkAccesses} גישות תרגום.`,
        formulaText: `Walk = (${g}+1)·(${h}+1) - 1 = ${walkAccesses}`,
        exactAnswer: walkAccesses,
        options, correctIndex
      };
    },

    gen_16_mesi_bus_tx(rng) {
      const kCores = pickFrom(rng, [2, 3, 4]);
      const writes = pickFrom(rng, [3, 4, 5]);
      // Each alternating write across cores invalidates the line once on the bus
      const invCount = writes;
      const w1 = writes * kCores;
      const w2 = 1;
      const w3 = writes * 2;
      const { options, correctIndex } = buildNumericOptions(
        rng, invCount, [w1, w2, w3], 'broadcasts',
        `מדויק! כל כתיבה של ליבה אחרת לשורה משותפת משדרת אות ${wrapLtr('Invalidate / RFO')} אחד באפיק, ובסך הכל ${wrapLtr(invCount)} שידורים.`,
        ['האפיק הוא Broadcast — שידור אחד מעדכן את כל הליבות במקביל, לא בנפרד לכל ליבה.', 'שידור אחד מספיק רק אם אותה ליבה ממשיכה לכתוב ברצף.', 'אין צורך בשני שידורי Invalidate עבור כתיבה אחת.']
      );
      return {
        questionId: `param_16_${kCores}_${writes}`, generatorId: 'gen_16_mesi_bus_tx',
        chapterId: 8, subchapterId: '8.1.2', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'mesi_bus',
        topic: 'תעבורת אפיק בפרוטוקול MESI',
        prompt: `במערכת בת ${wrapLtr(kCores)} ליבות עם <span dir="ltr" style="unicode-bidi: isolate;">Snooping Bus</span>, הליבות כותבות לסירוגין ${wrapLtr(writes)} פעמים (כל כתיבה מבוצעת על ידי ליבה שונה מקודמתה) לאותה שורת מטמון. כמה שידורי <span dir="ltr" style="unicode-bidi: isolate;">Invalidate / RFO</span> יתרחשו על האפיק?`,
        generalExplanation: `באפיק משותף (Snooping), כל מעבר בעלות לכתיבה של ליבה חדשה דורש שידור Broadcast יחיד על האפיק, ולכן עבור ${writes} כתיבות מתחלפות יתרחשו בדיוק ${invCount} שידורים.`,
        formulaText: `Broadcasts = ${writes} (1 per ownership transfer)`,
        exactAnswer: invCount,
        options, correctIndex
      };
    },

    gen_17_cfs_vruntime(rng) {
      const deltaExec = pickFrom(rng, [4, 8, 12, 16]);
      const weight = pickFrom(rng, [512, 1024, 2048]);
      const dv = Number((deltaExec * (1024 / weight)).toFixed(2));
      const w1 = Number((deltaExec * (weight / 1024)).toFixed(2));
      const w2 = deltaExec;
      const w3 = Number((dv * 2).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, dv, [w1, w2, w3], 'ms',
        `מדויק! לפי נוסחת CFS: ${wrapLtr(`Δvruntime = ${deltaExec} × (1024 / ${weight}) = ${dv} ms`)}.`,
        ['היחס הפוך! משקל גדול יותר (עדיפות גבוהה) מאט את קצב העלייה של vruntime.', 'זה נכון רק כאשר המשקל הוא 1024 (nice = 0).', 'טעות בחלוקת המשקל היחסי.']
      );
      return {
        questionId: `param_17_${deltaExec}_${weight}`, generatorId: 'gen_17_cfs_vruntime',
        chapterId: 10, subchapterId: '10.3', difficulty: 'hard', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 25, diagramType: 'cfs_tree',
        topic: 'חישוב vruntime במתזמן CFS',
        prompt: `תהליך בלינוקס בעל משקל ${wrapLtr(`weight = ${weight}`)} (לעומת משקל בסיס ${wrapLtr('1024')}) רץ בפועל על המעבד במשך ${wrapLtr(deltaExec + ' ms')}. בכמה יגדל ה-<span dir="ltr" style="unicode-bidi: isolate;">vruntime</span> שלו?`,
        generalExplanation: `Δvruntime = delta_exec × (NICE_0_LOAD / weight) = ${deltaExec} × (1024 / ${weight}) = ${dv} ms.`,
        formulaText: `Δvruntime = ${deltaExec} × (1024 / ${weight}) = ${dv} ms`,
        exactAnswer: dv,
        options, correctIndex
      };
    },

    gen_18_fork_process_count(rng) {
      const n = pickFrom(rng, [2, 3, 4, 5]);
      const total = Math.pow(2, n);
      const children = total - 1;
      const w1 = n + 1;
      const w2 = 2 * n;
      const { options, correctIndex } = buildNumericOptions(
        rng, total, [children, w1, w2], 'processes',
        `מדויק! כל קריאת ${wrapLtr('fork()')} מכפילה את מספר התהליכים הפעילים, ולכן לאחר ${n} קריאות יש בסך הכל ${wrapLtr(`2^${n} = ${total}`)} תהליכים (כולל האב המקורי).`,
        ['זהו מספר תהליכי הבן החדשים שנוצרו (ללא האב המקורי).', 'שכחנו שגם תהליכי הבן ממשיכים ומבצעים את קריאות ה-fork() הבאות!', 'הגידול הוא מעריכי (2^n), לא לינארי (2n).']
      );
      return {
        questionId: `param_18_${n}`, generatorId: 'gen_18_fork_process_count',
        chapterId: 10, subchapterId: '10.1', difficulty: 'medium', type: 'parametric_calc',
        character: 'yossi', sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
        xpReward: 20, diagramType: 'cfs_tree',
        topic: 'עץ תהליכים וקריאת מערכת fork()',
        prompt: `תהליך יחיד מריץ לולאה המבצעת ${wrapLtr(n)} קריאות עוקבות ל-<span dir="ltr" style="unicode-bidi: isolate;">fork()</span> (ללא <span dir="ltr" style="unicode-bidi: isolate;">exit</span> או תנאים). כמה תהליכים קיימים במערכת בסיום הלולאה (כולל התהליך המקורי)?`,
        generalExplanation: `כל fork() מכפיל את כמות התהליכים פי 2, ולכן לאחר ${n} קריאות יש 2^${n} = ${total} תהליכים בסך הכל.`,
        formulaText: `Total Processes = 2^${n} = ${total}`,
        exactAnswer: total,
        options, correctIndex
      };
    }
  };

  function generateParametricQuestion(genId, seed) {
    const keys = Object.keys(PARAMETRIC_GENERATORS);
    const fn = PARAMETRIC_GENERATORS[genId] || PARAMETRIC_GENERATORS[keys[0]];
    const rng = createRng(seed);
    return fn(rng);
  }

  // =========================================================================
  // 4. ANIMATED X-RAY VISUAL FEEDBACK CANVAS (Pure White Surface)
  // =========================================================================
  function mountXRayDiagram(canvasEl, diagramType, formulaText) {
    if (!canvasEl) return () => {};
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return () => {};
    const w = canvasEl.width;
    const h = canvasEl.height;
    let t = 0;
    let stopped = false;

    const specs = {
      trap_gate: { nodes: ['User Mode', 'TRAP / PSW=0', 'Kernel Ring 0'], color: '#0284C7' },
      threads_sync: { nodes: ['Ready Queue', 'Mutex / CPU', 'Running Thread'], color: '#4F46E5' },
      mmu_tlb: { nodes: ['Virtual Addr', 'TLB / MMU', 'Physical RAM'], color: '#0891B2' },
      inode_tree: { nodes: ['Directory', 'Inode Table', 'Data Blocks'], color: '#15803D' },
      raid_disk: { nodes: ['I/O Queue', 'Disk / DMA', 'RAID 5 XOR'], color: '#D97706' },
      banker_rag: { nodes: ['Need ≤ Work', 'Safe Sequence', 'Release Alloc'], color: '#DC2626' },
      vtx_ept: { nodes: ['Guest OS', 'VT-x / EPT', 'Host RAM'], color: '#7C3AED' },
      mesi_bus: { nodes: ['Core 0 (M)', 'Snooping Bus', 'Core 1 (I)'], color: '#0D9488' },
      acl_matrix: { nodes: ['Domain / UID', 'ACL / POLA', 'Protected File'], color: '#BE123C' },
      cfs_tree: { nodes: ['RB-Tree Min', 'vruntime', 'CPU / Docker'], color: '#2563EB' },
      generic_math: { nodes: ['Input Data', 'Core Theorem', 'Verified Result'], color: '#4338CA' }
    };
    const spec = specs[diagramType] || specs.generic_math;

    function draw() {
      if (stopped) return;
      t += 0.04;
      ctx.fillStyle = 'rgb(255, 255, 255)';
      ctx.fillRect(0, 0, w, h);

      // Subtle blueprint grid
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
      ctx.lineWidth = 1;
      for (let gx = 24; gx < w; gx += 32) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 20; gy < h; gy += 28) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      const boxW = 112;
      const boxH = 44;
      const boxY = 44;
      const xs = [20, Math.round((w - boxW) / 2), w - boxW - 20];

      // Connecting signal bus
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(xs[0] + boxW, boxY + boxH / 2);
      ctx.lineTo(xs[2], boxY + boxH / 2);
      ctx.stroke();

      // Animated pulse packet
      const prog = (t * 0.42) % 1;
      const px = (xs[0] + boxW) + prog * (xs[2] - (xs[0] + boxW));
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(px, boxY + boxH / 2, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Nodes
      xs.forEach((bx, idx) => {
        ctx.fillStyle = 'rgb(248, 250, 252)';
        ctx.strokeStyle = spec.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx, boxY, boxW, boxH, 10);
        else ctx.rect(bx, boxY, boxW, boxH);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 11.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(spec.nodes[idx], bx + boxW / 2, boxY + 26);
      });

      // Formula / X-Ray caption
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 11.5px monospace';
      ctx.textAlign = 'center';
      const cap = formulaText || 'X-Ray Kernel Flow Verification';
      ctx.fillText(cap.slice(0, 62), w / 2, h - 16);

      safeRequestFrame(draw);
    }

    draw();
    return () => { stopped = true; };
  }

  // =========================================================================
  // 5. CHARACTER AVATARS (Dino & Prof. Yossi — Clean Vector, Name Only)
  // =========================================================================
  const AVATARS = {
    dino: '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#DCFCE7"/><path d="M20 48 C18 30 22 16 34 16 C44 16 48 24 46 34 L50 38 L44 48 Z" fill="#58CC02"/><circle cx="37" cy="25" r="3" fill="rgb(255,255,255)"/><circle cx="38" cy="25" r="1.5" fill="#0F172A"/><path d="M35 33 Q40 36 44 32" fill="none" stroke="#14532D" stroke-width="2.2" stroke-linecap="round"/><polygon points="22,22 16,18 20,27" fill="#46A302"/><polygon points="20,31 14,29 19,36" fill="#46A302"/></svg>',
    yossi: '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#EDE9FE"/><circle cx="32" cy="28" r="15" fill="#FDE68A"/><path d="M17 25 C17 15 47 15 47 25 C43 20 21 20 17 25 Z" fill="#94A3B8"/><circle cx="26" cy="27" r="2.2" fill="#0F172A"/><circle cx="38" cy="27" r="2.2" fill="#0F172A"/><path d="M25 36 Q32 40 39 36" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><rect x="18" y="45" width="28" height="16" rx="8" fill="#6D28D9"/></svg>'
  };

  // =========================================================================
  // 6. MAIN PEDAGOGY & QUESTIONS ENGINE STATE + SESSION BUILDERS
  // =========================================================================
  let masterBundle = null;
  const memoryCards = new Map();
  const bktSkills = new Map();

  function getOrCreateSkill(chId) {
    const key = `ch_${chId}`;
    if (!bktSkills.has(key)) bktSkills.set(key, BKTEngine.createSkill(key));
    return bktSkills.get(key);
  }

  function recordOutcome(question, isCorrect, ratingOverride) {
    const qId = question.questionId || 'q_unknown';
    const chId = Number(question.chapterId) || 1;
    const prevCard = memoryCards.get(qId) || MemoryCurveScheduler.createCard(qId, chId);
    const rating = ratingOverride || (isCorrect ? 3 : 1);
    const nextCard = MemoryCurveScheduler.review(prevCard, rating);
    memoryCards.set(qId, nextCard);

    const prevSkill = getOrCreateSkill(chId);
    const nextSkill = BKTEngine.update(prevSkill, isCorrect);
    bktSkills.set(`ch_${chId}`, nextSkill);

    const xpEarned = isCorrect ? (question.xpReward || 20) : 0;
    OpenU.EventBus.emit('question:answered', {
      questionId: qId,
      chapterId: chId,
      isCorrect,
      xpEarned,
      masteryProb: nextSkill.pKnown,
      nextDueTs: nextCard.nextDueTs
    });
    if (xpEarned > 0) {
      OpenU.EventBus.emit('xp:gained', { amount: xpEarned, source: 'questions_arena', chapterId: chId });
    }
    OpenU.EventBus.emit('db:sync', {
      domain: 'pedagogy_state',
      chapterMastery: getChapterReadinessMap()
    });
    return { nextCard, nextSkill, xpEarned };
  }

  function getChapterReadinessMap() {
    const out = {};
    for (let ch = 1; ch <= 10; ch++) {
      const sk = getOrCreateSkill(ch);
      out[ch] = Math.round(sk.pKnown * 100);
    }
    return out;
  }

  function buildTopicArenaSession(params) {
    const courseNumber = String((params && params.courseNumber) || '20594');
    const chapterId = Number((params && params.chapterId) || 1);
    const includeParametric = !(params && params.includeParametric === false);

    if (!masterBundle) return [];

    if (courseNumber !== '20594') {
      const other = (masterBundle.otherCoursesQuestions || []).filter((q) => String(q.courseNumber) === courseNumber);
      return other.length > 0 ? other : (masterBundle.otherCoursesQuestions || []).slice(0, 3);
    }

    const bank = masterBundle.osQuestionsBank || [];
    const chQuestions = bank.filter((q) => Number(q.chapterId) === chapterId);

    // 1. Dino opens with 1-2 quick / interactive confidence questions
    const dinoPool = chQuestions.filter((q) => q.character === 'dino');
    const dinoPick = dinoPool.slice(0, 2);

    // 2. Prof. Yossi continues with 2 deep exam questions from this chapter
    const yossiPool = chQuestions.filter((q) => q.character === 'yossi');
    const yossiPick = yossiPool.slice(0, 2);

    // 3. Add a live parametric calculation question for this chapter if available
    const genKeys = Object.keys(PARAMETRIC_GENERATORS);
    const matchingGen = (masterBundle.parametricGeneratorsMeta || []).find((g) => Number(g.chapterId) === chapterId);
    const paramQ = includeParametric ? [generateParametricQuestion(matchingGen ? matchingGen.id : genKeys[0])] : [];

    // 4. Chapter 1 Retention Spiral: when studying chapters 2..10, weave in 1 Chapter 1 anchor question!
    let ch1Retention = [];
    if (chapterId > 1) {
      const ch1Pool = bank.filter((q) => Number(q.chapterId) === 1 && q.character === 'yossi');
      if (ch1Pool.length > 0) {
        const picked = Object.assign({}, ch1Pool[chapterId % ch1Pool.length], { isChapter1Retention: true });
        ch1Retention = [picked];
      }
    }

    return [...dinoPick, ...yossiPick, ...paramQ, ...ch1Retention];
  }

  function buildWeaknessRescueSession() {
    if (!masterBundle) return [];
    const readiness = getChapterReadinessMap();
    const sortedChapters = Object.keys(readiness)
      .map((c) => ({ ch: Number(c), score: readiness[c] }))
      .sort((a, b) => a.score - b.score);

    const targetChs = sortedChapters.slice(0, 3).map((x) => x.ch);
    if (!targetChs.includes(1)) targetChs.push(1);

    const bank = masterBundle.osQuestionsBank || [];
    const picked = [];
    targetChs.forEach((ch) => {
      const qs = bank.filter((q) => Number(q.chapterId) === ch);
      if (qs.length > 0) picked.push(qs[0]);
      if (qs.length > 1 && picked.length < 5) picked.push(qs[qs.length - 1]);
    });
    // Finish sprint with a fresh parametric calculation
    picked.push(generateParametricQuestion('gen_05_eat_tlb'));
    return picked.slice(0, 6);
  }

  function buildExamSession(examId) {
    if (!masterBundle) return { exam: null, questions: [], workouts: [] };
    const exams = masterBundle.examSessions36 || [];
    const exam = exams.find((e) => e.examId === examId) || exams[0];
    if (!exam) return { exam: null, questions: [], workouts: [] };
    const bankById = new Map((masterBundle.osQuestionsBank || []).map((q) => [q.questionId, q]));
    const questions = (exam.mcqIds || []).map((id) => bankById.get(id)).filter(Boolean);
    return { exam, questions, workouts: exam.workouts || [] };
  }

  // =========================================================================
  // 7. INTERACTIVE QUESTIONS ARENA RENDERER (mount / cleanup)
  // =========================================================================
  function mount(containerEl, params) {
    if (!containerEl) return { cleanup };
    cleanup();

    const opts = params || {};
    let queue = Array.isArray(opts.questions) && opts.questions.length > 0
      ? [...opts.questions]
      : buildTopicArenaSession(opts);

    if (queue.length === 0) {
      containerEl.innerHTML = '<div style="padding:18px;text-align:center;font-weight:700;">לא נמצאו שאלות להצגה.</div>';
      return { cleanup };
    }

    let idx = 0;
    let totalCorrect = 0;
    let totalXp = 0;
    let answeredCurrent = false;
    let stopXRay = null;
    const retryScheduled = new Set();

    function renderCurrent() {
      if (stopXRay) { stopXRay(); stopXRay = null; }
      if (idx >= queue.length) {
        renderSummary();
        return;
      }

      answeredCurrent = false;
      const q = queue[idx];
      const charKey = q.character === 'dino' ? 'dino' : 'yossi';
      const charName = charKey === 'dino' ? 'דינו' : 'פרופ׳ יוסי';
      const pct = Math.round(((idx + 1) / queue.length) * 100);

      OpenU.EventBus.emit('character:speak', { character: charKey, questionId: q.questionId });

      containerEl.innerHTML = `
        <div class="w8-arena-card">
          <div class="w8-arena-top">
            <div class="w8-progress-track"><div class="w8-progress-fill" style="width:${pct}%"></div></div>
            <span class="w8-step-label">${idx + 1} / ${queue.length}</span>
          </div>

          <div class="w8-char-row ${charKey === 'yossi' ? 'is-left' : 'is-right'}">
            <div class="w8-char-col">
              <div class="w8-char-avatar">${AVATARS[charKey]}</div>
              <span class="w8-char-name">${charName}</span>
            </div>
            <div class="w8-prompt-bubble">
              ${q.isChapter1Retention ? '<div class="w8-retention-pill">🔁 חיזוק שימור מפרק 1</div>' : ''}
              <div class="w8-topic-line">${q.topic || ''}</div>
              <div class="w8-prompt-text">${q.prompt}</div>
            </div>
          </div>

          <div class="w8-interactive-zone" id="w8-interactive-zone"></div>

          <div class="w8-feedback-drawer" id="w8-feedback-drawer" style="display:none;">
            <div class="w8-feedback-text" id="w8-feedback-text"></div>
            <div class="w8-xray-box">
              <canvas class="w8-xray-canvas" id="w8-xray-canvas" width="460" height="126"></canvas>
            </div>
          </div>

          <div class="w8-arena-footer">
            <button type="button" class="w8-next-btn" id="w8-next-btn" disabled>המשך לשאלה הבאה</button>
          </div>
        </div>
      `;

      const zone = containerEl.querySelector('#w8-interactive-zone');
      const fbDrawer = containerEl.querySelector('#w8-feedback-drawer');
      const fbText = containerEl.querySelector('#w8-feedback-text');
      const xrayCanvas = containerEl.querySelector('#w8-xray-canvas');
      const nextBtn = containerEl.querySelector('#w8-next-btn');

      function showOutcome(isCorrect, detailHtml) {
        if (answeredCurrent) return;
        answeredCurrent = true;
        playChime(isCorrect ? 'correct' : 'wrong');
        const res = recordOutcome(q, isCorrect);
        if (isCorrect) {
          totalCorrect += 1;
          totalXp += res.xpEarned;
        } else if (!retryScheduled.has(q.questionId)) {
          // Natural retry loop: re-queue missed item 2 steps later until mastered
          retryScheduled.add(q.questionId);
          const insertAt = Math.min(queue.length, idx + 3);
          queue.splice(insertAt, 0, Object.assign({}, q, { isRetryPass: true }));
        }

        fbDrawer.style.display = 'flex';
        fbDrawer.className = `w8-feedback-drawer ${isCorrect ? 'is-correct' : 'is-wrong'}`;
        fbText.innerHTML = `
          <div class="w8-fb-headline">${isCorrect ? '✓ מצוין! תשובה נכונה' : '✗ לא מדויק — נחזור לזה שוב בקרוב'}</div>
          <div>${detailHtml || ''}</div>
          ${q.generalExplanation ? `<div class="w8-fb-general">${q.generalExplanation}</div>` : ''}
        `;
        stopXRay = mountXRayDiagram(xrayCanvas, q.diagramType, q.formulaText);
        nextBtn.disabled = false;
        nextBtn.textContent = idx === queue.length - 1 ? 'סיום אימון וצפייה בסיכום 🎉' : 'המשך ←';
      }

      if (q.type === 'pair_match' && Array.isArray(q.pairs)) {
        renderPairMatch(zone, q, showOutcome);
      } else if (q.type === 'bucket_sort' && Array.isArray(q.buckets)) {
        renderBucketSort(zone, q, showOutcome);
      } else if (q.type === 'fill_tap' && Array.isArray(q.choices)) {
        renderFillTap(zone, q, showOutcome);
      } else {
        renderMcqAnimated(zone, q, showOutcome);
      }

      nextBtn.addEventListener('click', () => {
        playChime('tap');
        idx += 1;
        renderCurrent();
      });
    }

    function renderMcqAnimated(zone, q, onDone) {
      const wrap = document.createElement('div');
      wrap.className = 'w8-options-col';
      (q.options || []).forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w8-opt-btn';
        btn.style.animationDelay = `${i * 55}ms`;
        btn.innerHTML = opt.text;
        btn.addEventListener('click', () => {
          if (answeredCurrent) return;
          wrap.querySelectorAll('.w8-opt-btn').forEach((b, bi) => {
            b.disabled = true;
            if (q.options[bi] && q.options[bi].isCorrect) b.classList.add('is-correct');
          });
          if (!opt.isCorrect) btn.classList.add('is-wrong');
          onDone(Boolean(opt.isCorrect), opt.explanation || '');
        });
        wrap.appendChild(btn);
      });
      zone.appendChild(wrap);
    }

    function renderFillTap(zone, q, onDone) {
      const wrap = document.createElement('div');
      wrap.className = 'w8-fill-grid';
      (q.choices || []).forEach((ch, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w8-opt-btn';
        btn.style.animationDelay = `${i * 55}ms`;
        btn.innerHTML = ch.text;
        btn.addEventListener('click', () => {
          if (answeredCurrent) return;
          wrap.querySelectorAll('.w8-opt-btn').forEach((b, bi) => {
            b.disabled = true;
            if (q.choices[bi] && q.choices[bi].isCorrect) b.classList.add('is-correct');
          });
          if (!ch.isCorrect) btn.classList.add('is-wrong');
          onDone(Boolean(ch.isCorrect), ch.explanation || '');
        });
        wrap.appendChild(btn);
      });
      zone.appendChild(wrap);
    }

    function renderPairMatch(zone, q, onDone) {
      let selectedLeft = null;
      let matched = 0;
      let mistakes = 0;
      const leftCol = document.createElement('div');
      const rightCol = document.createElement('div');
      leftCol.className = 'w8-match-col';
      rightCol.className = 'w8-match-col';

      const grid = document.createElement('div');
      grid.className = 'w8-match-grid';
      grid.appendChild(leftCol);
      grid.appendChild(rightCol);
      zone.appendChild(grid);

      const rightOrder = [...q.pairs].reverse();

      q.pairs.forEach((p) => {
        const lb = document.createElement('button');
        lb.type = 'button';
        lb.className = 'w8-match-chip';
        lb.setAttribute('data-pair-id', p.id);
        lb.innerHTML = p.left;
        lb.addEventListener('click', () => {
          if (lb.classList.contains('is-matched')) return;
          playChime('tap');
          leftCol.querySelectorAll('.w8-match-chip').forEach((x) => x.classList.remove('is-selected'));
          lb.classList.add('is-selected');
          selectedLeft = { id: p.id, btn: lb };
        });
        leftCol.appendChild(lb);
      });

      rightOrder.forEach((p) => {
        const rb = document.createElement('button');
        rb.type = 'button';
        rb.className = 'w8-match-chip';
        rb.setAttribute('data-pair-id', p.id);
        rb.innerHTML = p.right;
        rb.addEventListener('click', () => {
          if (!selectedLeft || rb.classList.contains('is-matched')) return;
          if (selectedLeft.id === p.id) {
            selectedLeft.btn.classList.remove('is-selected');
            selectedLeft.btn.classList.add('is-matched');
            rb.classList.add('is-matched');
            selectedLeft = null;
            matched += 1;
            playChime('correct');
            if (matched === q.pairs.length) {
              onDone(mistakes === 0, mistakes === 0 ? 'כל הזוגות הותאמו במדויק!' : `השלמת את כל הזוגות (${mistakes} תיקונים בדרך).`);
            }
          } else {
            mistakes += 1;
            playChime('wrong');
            rb.classList.add('is-wrong');
            safeSetTimeout(() => rb.classList.remove('is-wrong'), 450);
          }
        });
        rightCol.appendChild(rb);
      });
    }

    function renderBucketSort(zone, q, onDone) {
      let itemIdx = 0;
      let mistakes = 0;
      const items = q.items || [];

      const cardBox = document.createElement('div');
      cardBox.className = 'w8-sort-active-item';
      const bucketsRow = document.createElement('div');
      bucketsRow.className = 'w8-buckets-row';

      zone.appendChild(cardBox);
      zone.appendChild(bucketsRow);

      function renderItem() {
        if (itemIdx >= items.length) {
          cardBox.textContent = '✓ כל הפריטים מוינו!';
          onDone(mistakes === 0, mistakes === 0 ? 'מיון מושלם ללא טעויות!' : `סיימת למיין (${mistakes} תיקונים).`);
          return;
        }
        cardBox.innerHTML = `<span class="w8-sort-counter">${itemIdx + 1}/${items.length}</span> ${items[itemIdx].text}`;
      }

      (q.buckets || []).forEach((bk) => {
        const bBtn = document.createElement('button');
        bBtn.type = 'button';
        bBtn.className = 'w8-bucket-btn';
        bBtn.textContent = bk.label;
        bBtn.addEventListener('click', () => {
          if (itemIdx >= items.length) return;
          if (items[itemIdx].target === bk.id) {
            playChime('correct');
            itemIdx += 1;
            renderItem();
          } else {
            mistakes += 1;
            playChime('wrong');
            bBtn.classList.add('is-wrong');
            safeSetTimeout(() => bBtn.classList.remove('is-wrong'), 400);
          }
        });
        bucketsRow.appendChild(bBtn);
      });

      renderItem();
    }

    function renderSummary() {
      const readiness = getChapterReadinessMap();
      const avgReady = Math.round(Object.values(readiness).reduce((a, b) => a + b, 0) / 10);
      containerEl.innerHTML = `
        <div class="w8-arena-card w8-summary-card">
          <div class="w8-summary-badge">🏆 אימון השאלות הושלם!</div>
          <h3 class="w8-summary-title">צברת +${totalXp} נקודות XP</h3>
          <p class="w8-summary-sub">דיוק באימון: ${totalCorrect} מתוך ${queue.length} • מוכנות ממוצעת לקורס: ${avgReady}%</p>
          <button type="button" class="w8-next-btn" id="w8-finish-btn">המשך לשלב הבא</button>
        </div>
      `;
      const finishBtn = containerEl.querySelector('#w8-finish-btn');
      if (finishBtn) {
        finishBtn.addEventListener('click', () => {
          if (typeof opts.onComplete === 'function') {
            opts.onComplete({ totalCorrect, totalQuestions: queue.length, totalXp, readiness });
          }
        });
      }
    }

    renderCurrent();
    return { cleanup };
  }

  // =========================================================================
  // 8. PUBLIC API EXPORT (window.OpenU.Wave8.PedagogyAndQuestions)
  // =========================================================================
  const PedagogyAndQuestions = {
    version: '8.0.0',
    agentId: 'Agent_09_PedagogyAndQuestions',
    init(appContext) {
      if (appContext && appContext.bundle) {
        masterBundle = appContext.bundle;
      } else if (OpenU.Wave8.MasterQuestionsBundle) {
        masterBundle = OpenU.Wave8.MasterQuestionsBundle;
      }
      if (masterBundle && masterBundle.pedagogyModel && Array.isArray(masterBundle.pedagogyModel.memoryCurveWeights)) {
        MemoryCurveScheduler.weights = masterBundle.pedagogyModel.memoryCurveWeights;
      }
      return this;
    },
    setBundle(bundle) {
      masterBundle = bundle;
      return this;
    },
    getBundle() {
      return masterBundle;
    },
    mount,
    cleanup,
    setMuted(m) { isMuted = Boolean(m); },
    MemoryCurveScheduler,
    BKTEngine,
    PARAMETRIC_GENERATORS,
    generateParametricQuestion,
    buildTopicArenaSession,
    buildWeaknessRescueSession,
    buildExamSession,
    recordOutcome,
    getChapterReadinessMap,
    mountXRayDiagram
  };

  OpenU.Wave8.PedagogyAndQuestions = PedagogyAndQuestions;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PedagogyAndQuestions;
  }
})(typeof window !== 'undefined' ? window : globalThis);
