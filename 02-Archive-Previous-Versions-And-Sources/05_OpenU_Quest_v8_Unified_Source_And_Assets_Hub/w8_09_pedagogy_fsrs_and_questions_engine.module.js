/**
 * OpenU Quest — Wave 8 Agent 09 ULTRA:
 * Pedagogy Engine (FSRS-5 19-Weight Memory Curve + BKT + Chapter 1 Retention Spiral),
 * Dino & Prof. Yossi Multi-Pose Questions Arena (MCQ, Pair Match, Bucket Sort, Fill Tap, Sequence Order, C/POSIX Code Trace),
 * 12 Bespoke Animated White-Surface X-Ray Hardware/Kernel Canvas Diagrams,
 * 30 Mathematically Verified Parametric Infinite Calculation Generators,
 * Full Timed Exam Simulator Mode & 36 OpenU Exams Archive (2020א–2026ב).
 *
 * Canonical Namespace: window.OpenU.Wave8.PedagogyAndQuestions
 * Contract: version "8.0.0", agentId, init(appContext), mount(containerEl, params), cleanup()
 */
(function initWave8Agent09PedagogyAndQuestionsUltra(globalObj) {
  'use strict';

  const OpenU = globalObj.OpenU = globalObj.OpenU || {};
  OpenU.Wave8 = OpenU.Wave8 || {};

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
  const activeIntervals = new Set();
  let activeKeyHandler = null;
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

  function safeSetInterval(fn, ms) {
    const id = setInterval(fn, ms);
    activeIntervals.add(id);
    return id;
  }

  function cleanup() {
    activeRafs.forEach((id) => { try { cancelAnimationFrame(id); } catch (_) {} });
    activeRafs.clear();
    activeTimers.forEach((id) => { try { clearTimeout(id); } catch (_) {} });
    activeTimers.clear();
    activeIntervals.forEach((id) => { try { clearInterval(id); } catch (_) {} });
    activeIntervals.clear();
    if (activeKeyHandler && typeof window !== 'undefined') {
      window.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  // Harmonic Ascending Pentatonic Web Audio Chimes (C5 -> D5 -> E5 -> G5 -> A5 -> C6)
  const PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

  function playChime(kind, comboLevel) {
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
        const idx = Math.min(PENTATONIC_HZ.length - 1, Math.max(0, (comboLevel || 1) - 1));
        const base = PENTATONIC_HZ[idx];
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.25, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
      } else if (kind === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(215, now);
        osc.frequency.linearRampToValueAtTime(168, now + 0.17);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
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
          next.stability = Math.max(0.1, next.stability * Math.exp(w[17] * (g - 3 + w[18])));
        } else if (g === 1) {
          next.lapses += 1;
          const postLapse = w[11] * Math.pow(next.difficulty, -w[12]) *
            (Math.pow(next.stability + 1, w[13]) - 1) * Math.exp(w[14] * (1 - R));
          next.stability = Math.max(0.1, Math.min(next.stability, postLapse));
        } else {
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
      return { skillKey, pKnown: this.defaults.pL0, attempts: 0, corrects: 0 };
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
  // 3. 30 MATHEMATICALLY VERIFIED PARAMETRIC INFINITE GENERATORS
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
      while (used.has(String(cand)) && guard < 12) {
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

  // Exact simulators for Page Replacement (FIFO, LRU, OPT)
  function simFifo(ref, frames) {
    const q = [];
    let faults = 0;
    ref.forEach((p) => {
      if (!q.includes(p)) {
        faults++;
        if (q.length === frames) q.shift();
        q.push(p);
      }
    });
    return faults;
  }

  function simLru(ref, frames) {
    const cache = [];
    let faults = 0;
    ref.forEach((p) => {
      const idx = cache.indexOf(p);
      if (idx === -1) {
        faults++;
        if (cache.length === frames) cache.shift();
        cache.push(p);
      } else {
        cache.splice(idx, 1);
        cache.push(p);
      }
    });
    return faults;
  }

  function simOpt(ref, frames) {
    const mem = [];
    let faults = 0;
    for (let i = 0; i < ref.length; i++) {
      const p = ref[i];
      if (!mem.includes(p)) {
        faults++;
        if (mem.length < frames) {
          mem.push(p);
        } else {
          let victimIdx = 0;
          let farthest = -1;
          for (let m = 0; m < mem.length; m++) {
            const nextUse = ref.indexOf(mem[m], i + 1);
            if (nextUse === -1) { victimIdx = m; break; }
            if (nextUse > farthest) { farthest = nextUse; victimIdx = m; }
          }
          mem[victimIdx] = p;
        }
      }
    }
    return faults;
  }

  function makeParamObj(base) {
    return Object.assign({
      difficulty: 'hard',
      type: 'parametric_calc',
      character: 'yossi',
      sideCharacter: { characterId: 'yossi', nameHe: 'פרופ׳ יוסי', popDirection: 'popFromLeft' },
      xpReward: 25,
      hintHe: 'רשמו את הנוסחה, בדקו יחידות מידה והציבו בזהירות.'
    }, base);
  }

  const PARAMETRIC_GENERATORS = {
    gen_01_syscall_overhead(rng) {
      const q = pickFrom(rng, [8, 10, 15, 20, 25]);
      const cs = pickFrom(rng, [1, 2, 4, 5]);
      const util = Number(((q / (q + cs)) * 100).toFixed(1));
      const { options, correctIndex } = buildNumericOptions(
        rng, util,
        [Number(((cs / (q + cs)) * 100).toFixed(1)), Number(((q / (q + 2 * cs)) * 100).toFixed(1)), Number(Math.min(99.5, ((q - cs) / q) * 100).toFixed(1))],
        '%', `מדויק! ${wrapLtr(`${q} / (${q} + ${cs}) × 100 = ${util}%`)}.`,
        ['זוהי תקורת ההחלפה, לא הניצולת.', 'הוכפלה תקורת ההחלפה פי 2.', 'חולק ב-q במקום במחזור השלם.']
      );
      return makeParamObj({
        questionId: `param_01_${q}_${cs}`, generatorId: 'gen_01_syscall_overhead',
        chapterId: 1, subchapterId: '1.6', diagramType: 'trap_gate', topic: 'ניצולת מעבד ותקורת החלפת הקשר',
        prompt: `מערכת הפעלה מקצה קוונטום ריצה של ${wrapLtr(q + ' ms')} וזמן החלפת הקשר של ${wrapLtr(cs + ' ms')}. מהי ניצולת המעבד האפקטיבית באחוזים?`,
        generalExplanation: `U = q / (q + cs) = ${q} / (${q} + ${cs}) = ${util}%.`,
        formulaText: `U = ${q} / (${q} + ${cs}) = ${util}%`, exactAnswer: util, options, correctIndex
      });
    },

    gen_02_amdahl_speedup(rng) {
      const pPct = pickFrom(rng, [50, 60, 75, 80]);
      const p = pPct / 100;
      const n = pickFrom(rng, [2, 4, 5, 8]);
      const s = Number((1 / ((1 - p) + p / n)).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, s, [Number((n * p).toFixed(2)), Number((1 / (1 - p)).toFixed(2)), Number((1 / (p + (1 - p) / n)).toFixed(2))],
        '×', `מדויק! חוק אמדל: ${wrapLtr(`1 / ((1 - ${p}) + ${p}/${n}) = ${s}×`)}.`,
        ['אי אפשר פשוט להכפיל ליבות בשיעור המקבילי.', 'זהו הגבול לאינסוף ליבות.', 'הוחלפו החלק הסדרתי והמקבילי.']
      );
      return makeParamObj({
        questionId: `param_02_${pPct}_${n}`, generatorId: 'gen_02_amdahl_speedup',
        chapterId: 1, subchapterId: '1.3', diagramType: 'mesi_bus', topic: 'חוק אמדל (Amdahl)',
        prompt: `בתוכנית ${wrapLtr(pPct + '%')} ניתנים למקבול מלא והשאר סדרתי. מהי ההאצה על מעבד בעל ${wrapLtr(n)} ליבות?`,
        generalExplanation: `S(${n}) = 1 / ((1 - ${p}) + ${p}/${n}) = ${s}×.`,
        formulaText: `S(${n}) = 1 / (${(1 - p).toFixed(2)} + ${p}/${n}) = ${s}x`, exactAnswer: s, options, correctIndex
      });
    },

    gen_03_rr_turnaround(rng) {
      const b1 = pickFrom(rng, [4, 6, 8]);
      const b2 = pickFrom(rng, [2, 4]);
      const b3 = pickFrom(rng, [4, 6]);
      const q = 2;
      const rem = [b1, b2, b3];
      const finish = [0, 0, 0];
      let t = 0;
      while (rem.some((x) => x > 0)) {
        for (let i = 0; i < 3; i++) {
          if (rem[i] > 0) {
            const run = Math.min(q, rem[i]);
            t += run; rem[i] -= run;
            if (rem[i] === 0) finish[i] = t;
          }
        }
      }
      const avgTat = Number(((finish[0] + finish[1] + finish[2]) / 3).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, avgTat, [Number(((b1 + (b1 + b2) + (b1 + b2 + b3)) / 3).toFixed(2)), Number(((b1 + b2 + b3) / 3).toFixed(2)), Number((avgTat + 2).toFixed(2))],
        'ms', `מדויק! זמני הסיום ב-RR הם ${wrapLtr(finish.join(', '))} והממוצע ${wrapLtr(avgTat + ' ms')}.`,
        ['זהו ממוצע FCFS, לא RR.', 'זהו ממוצע Burst, לא Turnaround.', 'סטייה בספירת הקוונטום האחרון.']
      );
      return makeParamObj({
        questionId: `param_03_${b1}_${b2}_${b3}`, generatorId: 'gen_03_rr_turnaround',
        chapterId: 2, subchapterId: '2.4', diagramType: 'threads_sync', topic: 'תזמון Round-Robin',
        prompt: `שלושה תהליכים מגיעים ב-${wrapLtr('t = 0')} עם זמני ריצה ${wrapLtr(`P1=${b1}, P2=${b2}, P3=${b3} ms`)}. מהו זמן הסבב הממוצע ב-${wrapLtr('Round-Robin')} עם ${wrapLtr('q = 2 ms')}?`,
        generalExplanation: `זמני הסיום הם ${finish.join(', ')}, והממוצע הוא ${avgTat} ms.`,
        formulaText: `Finish=[${finish.join(',')}] => Avg TAT=${avgTat} ms`, exactAnswer: avgTat, options, correctIndex
      });
    },

    gen_04_sjf_srtn(rng) {
      const bursts = [pickInt(rng, 2, 5), pickInt(rng, 6, 9), pickInt(rng, 10, 14)];
      const sorted = [...bursts].sort((a, b) => a - b);
      const wt = [0, sorted[0], sorted[0] + sorted[1]];
      const avgWt = Number(((wt[0] + wt[1] + wt[2]) / 3).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, avgWt,
        [Number(((sorted[0] + (sorted[0] + sorted[1]) + (sorted[0] + sorted[1] + sorted[2])) / 3).toFixed(2)), Number(((sorted[2] + (sorted[2] + sorted[1])) / 3).toFixed(2)), Number((avgWt + 1.5).toFixed(2))],
        'ms', `מדויק! ב-SJF מריצים מהקצר לארוך: זמני ההמתנה ${wrapLtr(wt.join(', '))} והממוצע ${wrapLtr(avgWt + ' ms')}.`,
        ['זהו זמן הסבב, לא ההמתנה.', 'סודר מהארוך לקצר.', 'טעות בסכימת ההמתנה.']
      );
      return makeParamObj({
        questionId: `param_04_${bursts.join('_')}`, generatorId: 'gen_04_sjf_srtn',
        chapterId: 2, subchapterId: '2.4', difficulty: 'medium', xpReward: 20, diagramType: 'threads_sync', topic: 'תזמון SJF',
        prompt: `שלושה תהליכים מגיעים ב-${wrapLtr('t = 0')} עם זמני ריצה ${wrapLtr(`${bursts[2]}, ${bursts[0]}, ${bursts[1]} ms`)}. מהו זמן ההמתנה הממוצע בתזמון ${wrapLtr('SJF')}?`,
        generalExplanation: `סדר הריצה: ${sorted.join(' → ')}. ממוצע המתנה: ${avgWt} ms.`,
        formulaText: `WT=(0+${sorted[0]}+${sorted[0] + sorted[1]})/3=${avgWt} ms`, exactAnswer: avgWt, options, correctIndex
      });
    },

    gen_05_eat_tlb(rng) {
      const hPct = pickFrom(rng, [80, 85, 90, 95]);
      const h = hPct / 100;
      const tTlb = pickFrom(rng, [5, 10, 15, 20]);
      const tMem = pickFrom(rng, [100, 120, 150, 200]);
      const eat = Number((h * (tTlb + tMem) + (1 - h) * (tTlb + 2 * tMem)).toFixed(1));
      const { options, correctIndex } = buildNumericOptions(
        rng, eat, [Number((h * tMem + (1 - h) * (2 * tMem)).toFixed(1)), Number((h * (tTlb + 2 * tMem) + (1 - h) * (tTlb + tMem)).toFixed(1)), Number((tTlb + tMem).toFixed(1))],
        'ns', `מדויק! ${wrapLtr(`EAT = ${eat} ns`)}.`,
        ['שכחנו את זמן החיפוש ב-TLB.', 'הוחלפו הסתברויות Hit ו-Miss.', 'זהו זמן בהנחת 100% Hit.']
      );
      return makeParamObj({
        questionId: `param_05_${hPct}_${tTlb}_${tMem}`, generatorId: 'gen_05_eat_tlb',
        chapterId: 3, subchapterId: '3.3', diagramType: 'mmu_tlb', topic: 'זמן גישה אפקטיבי (EAT) עם TLB',
        prompt: `זמן גישה ל-${wrapLtr('TLB')} הוא ${wrapLtr(tTlb + ' ns')}, ל-${wrapLtr('RAM')} הוא ${wrapLtr(tMem + ' ns')}, ושיעור הפגיעות ${wrapLtr(hPct + '%')}. מהו ה-${wrapLtr('EAT')}?`,
        generalExplanation: `EAT = ${h}·(${tTlb}+${tMem}) + ${(1 - h).toFixed(2)}·(${tTlb}+2·${tMem}) = ${eat} ns.`,
        formulaText: `EAT = ${h}(${tTlb}+${tMem}) + ${(1 - h).toFixed(2)}(${tTlb}+${2 * tMem}) = ${eat} ns`, exactAnswer: eat, options, correctIndex
      });
    },

    gen_06_va_bits(rng) {
      const vaBits = pickFrom(rng, [32, 36, 40, 48]);
      const pageKb = pickFrom(rng, [4, 8, 16, 32]);
      const offsetBits = Math.round(Math.log2(pageKb * 1024));
      const vpnBits = vaBits - offsetBits;
      const { options, correctIndex } = buildNumericOptions(
        rng, vpnBits, [offsetBits, vpnBits - 2, vpnBits + 2], 'bits',
        `מדויק! ${wrapLtr(`${vaBits} - ${offsetBits} = ${vpnBits} bits`)}.`,
        ['זהו מספר סיביות ההיסט (Offset).', 'טעות ב-log2 של גודל הדף.', 'נשכחה ההמרה מ-KB לבתים.']
      );
      return makeParamObj({
        questionId: `param_06_${vaBits}_${pageKb}`, generatorId: 'gen_06_va_bits',
        chapterId: 3, subchapterId: '3.3', difficulty: 'medium', xpReward: 20, diagramType: 'mmu_tlb', topic: 'פיצול סיביות כתובת וירטואלית',
        prompt: `במערכת עם כתובת וירטואלית של ${wrapLtr(vaBits + ' bits')} וגודל דף ${wrapLtr(pageKb + ' KB')}, כמה סיביות מוקצות ל-${wrapLtr('VPN')}?`,
        generalExplanation: `Offset = log2(${pageKb}·1024) = ${offsetBits}, ולכן VPN = ${vaBits} - ${offsetBits} = ${vpnBits} bits.`,
        formulaText: `VPN = ${vaBits} - ${offsetBits} = ${vpnBits} bits`, exactAnswer: vpnBits, options, correctIndex
      });
    },

    gen_07_two_level_pt(rng) {
      const l1Entries = pickFrom(rng, [512, 1024]);
      const pteBytes = pickFrom(rng, [4, 8]);
      const activeL2 = pickFrom(rng, [2, 3, 4, 5]);
      const tableKb = (l1Entries * pteBytes) / 1024;
      const totalKb = (1 + activeL2) * tableKb;
      const { options, correctIndex } = buildNumericOptions(
        rng, totalKb, [activeL2 * tableKb, (1 + l1Entries) * tableKb, (2 + activeL2) * tableKb], 'KB',
        `מדויק! טבלה חיצונית 1 + ${activeL2} פנימיות = ${wrapLtr(totalKb + ' KB')}.`,
        ['שכחנו את הטבלה החיצונית.', 'הוקצו כל הטבלאות הפנימיות לשווא.', 'ספירה כפולה של החיצונית.']
      );
      return makeParamObj({
        questionId: `param_07_${l1Entries}_${pteBytes}_${activeL2}`, generatorId: 'gen_07_two_level_pt',
        chapterId: 3, subchapterId: '3.3', diagramType: 'mmu_tlb', topic: 'נפח טבלת דפים דו-רמתית',
        prompt: `בטבלת דפים דו-רמתית כל טבלה מכילה ${wrapLtr(l1Entries)} כניסות בגודל ${wrapLtr(pteBytes + ' B')}. לתהליך ${wrapLtr(activeL2)} טבלאות פנימיות פעילות. כמה זיכרון תופסות כלל הטבלאות?`,
        generalExplanation: `(1 + ${activeL2}) × ${tableKb} KB = ${totalKb} KB.`,
        formulaText: `RAM = (1+${activeL2})×${tableKb}KB = ${totalKb} KB`, exactAnswer: totalKb, options, correctIndex
      });
    },

    gen_08_wsclock_pf(rng) {
      const tMem = 100;
      const tPfMs = pickFrom(rng, [4, 8, 10]);
      const pInv = pickFrom(rng, [100000, 200000, 500000]);
      const tPfNs = tPfMs * 1e6;
      const eat = Number(((1 - 1 / pInv) * tMem + (1 / pInv) * tPfNs).toFixed(1));
      const { options, correctIndex } = buildNumericOptions(
        rng, eat, [Number((tMem + tPfMs).toFixed(1)), Number((tMem + tPfNs / (pInv * 10)).toFixed(1)), Number((tMem + (tPfNs / pInv) * 2).toFixed(1))],
        'ns', `מדויק! ממירים ${wrapLtr(tPfMs + ' ms')} ל-${wrapLtr(tPfNs + ' ns')} ומקבלים ${wrapLtr(eat + ' ns')}.`,
        ['חוברו ms ו-ns בלי המרת יחידות.', 'טעות בסדר גודל בהמרה.', 'הוכפלה תקורת פסיקת הדף פי 2.']
      );
      return makeParamObj({
        questionId: `param_08_${tPfMs}_${pInv}`, generatorId: 'gen_08_wsclock_pf',
        chapterId: 3, subchapterId: '3.5', diagramType: 'wsclock', topic: 'EAT עם שיעור פסיקות דף',
        prompt: `זמן גישה ל-${wrapLtr('RAM')} הוא ${wrapLtr('100 ns')}, טיפול בפסיקת דף ${wrapLtr(tPfMs + ' ms')}, ושיעור פסיקות הדף ${wrapLtr('1 / ' + pInv)}. מהו ה-${wrapLtr('EAT')}?`,
        generalExplanation: `EAT = (1-p)·100 + p·${tPfNs} = ${eat} ns.`,
        formulaText: `EAT = ${eat} ns (ms -> 10^6 ns)`, exactAnswer: eat, options, correctIndex
      });
    },

    gen_09_inode_max_file(rng) {
      const direct = pickFrom(rng, [10, 12]);
      const blockKb = pickFrom(rng, [2, 4]);
      const ptrsPerBlock = (blockKb * 1024) / 4;
      const maxKb = (direct + ptrsPerBlock) * blockKb;
      const { options, correctIndex } = buildNumericOptions(
        rng, maxKb, [direct * blockKb, ptrsPerBlock * blockKb, (direct + ptrsPerBlock / 2) * blockKb], 'KB',
        `מדויק! ${wrapLtr(`(${direct} + ${ptrsPerBlock}) × ${blockKb} KB = ${maxKb} KB`)}.`,
        ['נספרו רק הישירים.', 'נשכחו הישירים.', 'חושב מצביע 8B במקום 4B.']
      );
      return makeParamObj({
        questionId: `param_09_${direct}_${blockKb}`, generatorId: 'gen_09_inode_max_file',
        chapterId: 4, subchapterId: '4.3', diagramType: 'inode_tree', topic: 'גודל קובץ מרבי ב-Inode',
        prompt: `ב-${wrapLtr('Inode')} יש ${wrapLtr(direct)} מצביעים ישירים ומצביע עקיף יחיד אחד. גודל בלוק ${wrapLtr(blockKb + ' KB')} ומצביע ${wrapLtr('4 B')}. מהו גודל הקובץ המרבי ב-${wrapLtr('KB')}?`,
        generalExplanation: `(${direct} + ${ptrsPerBlock}) × ${blockKb} = ${maxKb} KB.`,
        formulaText: `Max = (${direct}+${ptrsPerBlock})×${blockKb}KB = ${maxKb} KB`, exactAnswer: maxKb, options, correctIndex
      });
    },

    gen_10_disk_seek_look(rng) {
      const start = pickFrom(rng, [50, 60]);
      const low = pickInt(rng, 10, 30);
      const mid = pickInt(rng, 70, 95);
      const high = pickInt(rng, 120, 160);
      const dist = (high - start) + (high - low);
      const { options, correctIndex } = buildNumericOptions(
        rng, dist, [(199 - start) + (199 - low), Math.abs(low - start) + Math.abs(high - low) + Math.abs(mid - high), (high - start) + (mid - low)],
        'cylinders', `מדויק! ב-LOOK: ${wrapLtr(`(${high}-${start}) + (${high}-${low}) = ${dist}`)}.`,
        ['זהו SCAN שממשיך לקצה 199.', 'זהו FCFS.', 'טעות בדרך חזרה.']
      );
      return makeParamObj({
        questionId: `param_10_${start}_${low}_${mid}_${high}`, generatorId: 'gen_10_disk_seek_look',
        chapterId: 5, subchapterId: '5.4', diagramType: 'raid_disk', topic: 'תזמון זרוע דיסק — LOOK',
        prompt: `זרוע דיסק (${wrapLtr('0..199')}) נמצאת ב-${wrapLtr(start)} ונעה מעלה. הבקשות: ${wrapLtr(`${low}, ${high}, ${mid}`)}. מהו המרחק הכולל ב-${wrapLtr('LOOK')}?`,
        generalExplanation: `(${high}-${start}) + (${high}-${low}) = ${dist} צילינדרים.`,
        formulaText: `LOOK = (${high}-${start})+(${high}-${low}) = ${dist}`, exactAnswer: dist, options, correctIndex
      });
    },

    gen_11_raid5_capacity_xor(rng) {
      const nDisks = pickFrom(rng, [4, 5, 6, 8]);
      const diskTb = pickFrom(rng, [2, 4, 6]);
      const usable = (nDisks - 1) * diskTb;
      const { options, correctIndex } = buildNumericOptions(
        rng, usable, [nDisks * diskTb, (nDisks - 2) * diskTb, (nDisks / 2) * diskTb], 'TB',
        `מדויק! ${wrapLtr(`(${nDisks} - 1) × ${diskTb} = ${usable} TB`)}.`,
        ['זהו RAID 0.', 'זהו RAID 6.', 'זהו RAID 10.']
      );
      return makeParamObj({
        questionId: `param_11_${nDisks}_${diskTb}`, generatorId: 'gen_11_raid5_capacity_xor',
        chapterId: 5, subchapterId: '5.4', difficulty: 'medium', xpReward: 20, diagramType: 'raid_disk', topic: 'נפח שמיש ב-RAID 5',
        prompt: `מערך ${wrapLtr('RAID 5')} בנוי מ-${wrapLtr(nDisks)} דיסקים בנפח ${wrapLtr(diskTb + ' TB')} כל אחד. מהו הנפח השמיש הכולל?`,
        generalExplanation: `(N-1)·D = (${nDisks}-1)·${diskTb} = ${usable} TB.`,
        formulaText: `Usable = (${nDisks}-1)×${diskTb} = ${usable} TB`, exactAnswer: usable, options, correctIndex
      });
    },

    gen_12_dma_cycle_steal(rng) {
      const blkKb = pickFrom(rng, [64, 128, 256]);
      const words = (blkKb * 1024) / 4;
      const stealNs = pickFrom(rng, [10, 20]);
      const totalUs = Number(((words * stealNs) / 1000).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, totalUs, [Number((totalUs / 4).toFixed(2)), Number((totalUs * 4).toFixed(2)), Number(((blkKb * stealNs) / 1000).toFixed(2))],
        'µs', `מדויק! ${wrapLtr(`${words} × ${stealNs} ns = ${totalUs} µs`)}.`,
        ['טעות במספר המילים.', 'חושב לפי בתים במקום מילים של 4B.', 'נשכחה ההמרה מ-KB לבתים.']
      );
      return makeParamObj({
        questionId: `param_12_${blkKb}_${stealNs}`, generatorId: 'gen_12_dma_cycle_steal',
        chapterId: 5, subchapterId: '5.1', diagramType: 'raid_disk', topic: 'תקורת גניבת מחזורים ב-DMA',
        prompt: `בקר ${wrapLtr('DMA')} מעביר ${wrapLtr(blkKb + ' KB')} במילים של ${wrapLtr('4 B')}. כל מילה גונבת ${wrapLtr(stealNs + ' ns')}. כמה מיקרו-שניות תפוס האפיק?`,
        generalExplanation: `(${blkKb}·1024/4) × ${stealNs} ns = ${totalUs} µs.`,
        formulaText: `T = ${words} × ${stealNs}ns = ${totalUs} us`, exactAnswer: totalUs, options, correctIndex
      });
    },

    gen_13_banker_need(rng) {
      const maxA = pickInt(rng, 5, 9);
      const allocA = pickInt(rng, 1, 4);
      const needA = maxA - allocA;
      const availA = needA + pickInt(rng, 0, 2);
      const afterWork = availA + allocA;
      const { options, correctIndex } = buildNumericOptions(
        rng, afterWork, [availA + maxA, availA - needA, needA + allocA], 'units',
        `מדויק! ${wrapLtr(`Work' = ${availA} + ${allocA} = ${afterWork}`)}.`,
        ['תהליך משחרר Allocation, לא Max.', 'זהו המשאב באמצע ההקצאה.', 'זהו Max ללא Available.']
      );
      return makeParamObj({
        questionId: `param_13_${maxA}_${allocA}_${availA}`, generatorId: 'gen_13_banker_need',
        chapterId: 6, subchapterId: '6.5', diagramType: 'banker_rag', topic: 'אלגוריתם הבנקאי — עדכון Work',
        prompt: `בבנקאי עבור משאב ${wrapLtr('A')}: ל-${wrapLtr('P1')} יש ${wrapLtr(`Max=${maxA}, Alloc=${allocA}`)} ו-${wrapLtr(`Available=${availA}`)}. כמה יחידות יהיו ב-${wrapLtr('Work')} אחרי ש-${wrapLtr('P1')} מסיים?`,
        generalExplanation: `Need=${needA} ≤ ${availA} ⇒ Work' = ${availA} + ${allocA} = ${afterWork}.`,
        formulaText: `Need=${needA}<=${availA} => Work'=${afterWork}`, exactAnswer: afterWork, options, correctIndex
      });
    },

    gen_14_deadlock_min_res(rng) {
      const nProc = pickFrom(rng, [3, 4, 5, 6]);
      const maxEach = pickFrom(rng, [3, 4, 5]);
      const minRes = nProc * (maxEach - 1) + 1;
      const { options, correctIndex } = buildNumericOptions(
        rng, minRes, [nProc * maxEach, nProc * (maxEach - 1), nProc + maxEach], 'units',
        `מדויק! ${wrapLtr(`${nProc}·(${maxEach}-1) + 1 = ${minRes}`)}.`,
        ['מספיק אך לא המינימום.', 'עדיין ייתכן קיפאון.', 'חיבור פשוט לא מספיק.']
      );
      return makeParamObj({
        questionId: `param_14_${nProc}_${maxEach}`, generatorId: 'gen_14_deadlock_min_res',
        chapterId: 6, subchapterId: '6.3', difficulty: 'medium', xpReward: 20, diagramType: 'banker_rag', topic: 'מינימום משאבים לחופש מקיפאון',
        prompt: `במערכת ${wrapLtr(nProc)} תהליכים, וכל אחד זקוק עד ${wrapLtr(maxEach)} יחידות ממשאב זהה. מהו המינימום המבטיח חופש מקיפאון?`,
        generalExplanation: `R_min = ${nProc}·(${maxEach}-1) + 1 = ${minRes}.`,
        formulaText: `R_min = ${nProc}*(${maxEach}-1)+1 = ${minRes}`, exactAnswer: minRes, options, correctIndex
      });
    },

    gen_15_ept_2d_walk(rng) {
      const g = pickFrom(rng, [2, 3, 4]);
      const h = pickFrom(rng, [2, 3, 4]);
      const walk = (g + 1) * (h + 1) - 1;
      const { options, correctIndex } = buildNumericOptions(
        rng, walk, [g + h, g * h, (g + 1) * (h + 1)], 'accesses',
        `מדויק! ${wrapLtr(`(${g}+1)(${h}+1) - 1 = ${walk}`)} גישות תרגום.`,
        ['הדפדוף הדו-ממדי כפלי, לא חיבורי.', 'נשכחו רמות התרגום הנוספות.', 'מספר זה כולל גם קריאת הנתון עצמו.']
      );
      return makeParamObj({
        questionId: `param_15_${g}_${h}`, generatorId: 'gen_15_ept_2d_walk',
        chapterId: 7, subchapterId: '7.6', diagramType: 'vtx_ept', topic: 'דפדוף דו-ממדי (EPT)',
        prompt: `לאורח טבלת דפים בת ${wrapLtr(g)} רמות ולמארח (${wrapLtr('EPT')}) ${wrapLtr(h)} רמות. כמה גישות זיכרון נדרשות לתרגום הכתובת בלבד ב-${wrapLtr('TLB Miss')}?`,
        generalExplanation: `Walk = (${g}+1)(${h}+1) - 1 = ${walk}.`,
        formulaText: `EPT Walk = (${g}+1)*(${h}+1)-1 = ${walk}`, exactAnswer: walk, options, correctIndex
      });
    },

    gen_16_mesi_bus_tx(rng) {
      const kCores = pickFrom(rng, [2, 3, 4]);
      const writes = pickFrom(rng, [3, 4, 5]);
      const { options, correctIndex } = buildNumericOptions(
        rng, writes, [writes * kCores, 1, writes * 2], 'broadcasts',
        `מדויק! כל מעבר בעלות לכתיבה דורש שידור ${wrapLtr('Invalidate')} אחד = ${wrapLtr(writes)}.`,
        ['האפיק הוא Broadcast לכל הליבות יחד.', 'שידור אחד מספיק רק לאותה ליבה.', 'אין צורך ב-2 שידורים לכתיבה.']
      );
      return makeParamObj({
        questionId: `param_16_${kCores}_${writes}`, generatorId: 'gen_16_mesi_bus_tx',
        chapterId: 8, subchapterId: '8.1.2', diagramType: 'mesi_bus', topic: 'שידורי Invalidate ב-MESI',
        prompt: `במערכת בת ${wrapLtr(kCores)} ליבות, הליבות כותבות לסירוגין ${wrapLtr(writes)} פעמים (ליבה אחרת בכל כתיבה) לאותה שורת מטמון. כמה שידורי ${wrapLtr('Invalidate')} יתבצעו?`,
        generalExplanation: `1 Broadcast לכל מעבר בעלות = ${writes}.`,
        formulaText: `Broadcasts = ${writes}`, exactAnswer: writes, options, correctIndex
      });
    },

    gen_17_cfs_vruntime(rng) {
      const deltaExec = pickFrom(rng, [4, 8, 12, 16]);
      const weight = pickFrom(rng, [512, 1024, 2048]);
      const dv = Number((deltaExec * (1024 / weight)).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, dv, [Number((deltaExec * (weight / 1024)).toFixed(2)), deltaExec, Number((dv * 2).toFixed(2))],
        'ms', `מדויק! ${wrapLtr(`${deltaExec} × (1024 / ${weight}) = ${dv} ms`)}.`,
        ['היחס הפוך! משקל גדול מאט את vruntime.', 'נכון רק כשמשקל = 1024.', 'טעות בחלוקת המשקל.']
      );
      return makeParamObj({
        questionId: `param_17_${deltaExec}_${weight}`, generatorId: 'gen_17_cfs_vruntime',
        chapterId: 10, subchapterId: '10.3', diagramType: 'cfs_tree', topic: 'חישוב vruntime ב-CFS',
        prompt: `תהליך בלינוקס בעל משקל ${wrapLtr(weight)} רץ בפועל ${wrapLtr(deltaExec + ' ms')}. בכמה יגדל ה-${wrapLtr('vruntime')} שלו?`,
        generalExplanation: `Δvruntime = ${deltaExec} × (1024 / ${weight}) = ${dv} ms.`,
        formulaText: `dv = ${deltaExec}*(1024/${weight}) = ${dv} ms`, exactAnswer: dv, options, correctIndex
      });
    },

    gen_18_fork_process_count(rng) {
      const n = pickFrom(rng, [2, 3, 4, 5]);
      const total = Math.pow(2, n);
      const { options, correctIndex } = buildNumericOptions(
        rng, total, [total - 1, n + 1, 2 * n], 'processes',
        `מדויק! לאחר ${n} קריאות ${wrapLtr('fork()')} יש ${wrapLtr(`2^${n} = ${total}`)} תהליכים.`,
        ['זהו מספר הבנים ללא האב.', 'גם הבנים מבצעים fork()!', 'הגידול מעריכי (2^n), לא 2n.']
      );
      return makeParamObj({
        questionId: `param_18_${n}`, generatorId: 'gen_18_fork_process_count',
        chapterId: 10, subchapterId: '10.1', difficulty: 'medium', xpReward: 20, diagramType: 'cfs_tree', topic: 'ספירת תהליכים ב-fork()',
        prompt: `תהליך מריץ ${wrapLtr(n)} קריאות עוקבות ל-${wrapLtr('fork()')}. כמה תהליכים קיימים בסיום (כולל האב)?`,
        generalExplanation: `2^${n} = ${total} תהליכים.`,
        formulaText: `Total = 2^${n} = ${total}`, exactAnswer: total, options, correctIndex
      });
    },

    // === 12 NEW ULTRA GENERATORS (19..30) ===
    gen_19_belady_fifo_faults(rng) {
      const refs = [
        [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
        [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3],
        [2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2]
      ];
      const ref = pickFrom(rng, refs);
      const frames = pickFrom(rng, [3, 4]);
      const faults = simFifo(ref, frames);
      const { options, correctIndex } = buildNumericOptions(
        rng, faults, [faults - 1, faults + 1, Math.max(3, faults - 2)], 'faults',
        `מדויק! בסימולציית FIFO עם ${frames} מסגרות מתרחשות בדיוק ${wrapLtr(faults)} פסיקות דף.`,
        ['החמצת פסיקת דף אחת במעקב התור.', 'נספרה פגיעה (Hit) בטעות כפסיקת דף.', 'מספר נמוך מדי — בדוק את סדר הפינוי של FIFO.']
      );
      return makeParamObj({
        questionId: `param_19_${frames}_${ref[0]}`, generatorId: 'gen_19_belady_fifo_faults',
        chapterId: 3, subchapterId: '3.4', diagramType: 'wsclock', topic: 'פסיקות דף באלגוריתם FIFO',
        prompt: `עבור מחרוזת הגישות ${wrapLtr(ref.join(', '))} ועם ${wrapLtr(frames)} מסגרות ריקות בתחילה, כמה פסיקות דף מתרחשות ב-${wrapLtr('FIFO')}?`,
        generalExplanation: `מעקב תור FIFO עבור ${frames} מסגרות מניב בדיוק ${faults} פסיקות דף.`,
        formulaText: `FIFO(${frames} frames) => ${faults} Page Faults`, exactAnswer: faults, options, correctIndex
      });
    },

    gen_20_lru_faults(rng) {
      const refs = [
        [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3],
        [1, 2, 3, 2, 1, 4, 5, 2, 1, 2, 3, 4],
        [4, 7, 0, 7, 1, 0, 1, 2, 1, 2, 7, 1]
      ];
      const ref = pickFrom(rng, refs);
      const frames = pickFrom(rng, [3, 4]);
      const faults = simLru(ref, frames);
      const { options, correctIndex } = buildNumericOptions(
        rng, faults, [faults + 1, faults - 1, faults + 2], 'faults',
        `מדויק! ב-LRU מפנים תמיד את הדף שלא היה בשימוש הכי הרבה זמן: מתקבלות ${wrapLtr(faults)} פסיקות דף.`,
        ['נספרה פסיקה עודפת — זכרו לעדכן את זמן השימוש גם ב-Hit!', 'הוחמצה פסיקת דף אחת.', 'סטייה בסדר ה-Recency של הדפים.']
      );
      return makeParamObj({
        questionId: `param_20_${frames}_${ref[0]}`, generatorId: 'gen_20_lru_faults',
        chapterId: 3, subchapterId: '3.4', diagramType: 'wsclock', topic: 'פסיקות דף באלגוריתם LRU',
        prompt: `עבור מחרוזת הגישות ${wrapLtr(ref.join(', '))} ועם ${wrapLtr(frames)} מסגרות ריקות, כמה פסיקות דף מתרחשות באלגוריתם ${wrapLtr('LRU')}?`,
        generalExplanation: `מעקב LRU מדויק עבור ${frames} מסגרות נותן ${faults} פסיקות דף.`,
        formulaText: `LRU(${frames} frames) => ${faults} Page Faults`, exactAnswer: faults, options, correctIndex
      });
    },

    gen_21_opt_faults(rng) {
      const refs = [
        [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3],
        [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
        [2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2]
      ];
      const ref = pickFrom(rng, refs);
      const frames = pickFrom(rng, [3, 4]);
      const faults = simOpt(ref, frames);
      const { options, correctIndex } = buildNumericOptions(
        rng, faults, [faults + 1, faults + 2, Math.max(3, faults - 1)], 'faults',
        `מדויק! האלגוריתם האופטימלי (Belady MIN) מפנה את הדף שיידרש הכי רחוק בעתיד: ${wrapLtr(faults)} פסיקות דף.`,
        ['ניתן לבחור קורבן טוב יותר שלא נדרש בקרוב.', 'מספר גבוה מדי עבור OPT.', 'אפילו לאלגוריתם אופטימלי יש חסם תחתון של הדפים הייחודיים.']
      );
      return makeParamObj({
        questionId: `param_21_${frames}_${ref[0]}`, generatorId: 'gen_21_opt_faults',
        chapterId: 3, subchapterId: '3.4', diagramType: 'wsclock', topic: 'פסיקות דף באלגוריתם אופטימלי (OPT)',
        prompt: `עבור מחרוזת הגישות ${wrapLtr(ref.join(', '))} ועם ${wrapLtr(frames)} מסגרות, מהו המינימום האפשרי של פסיקות דף (אלגוריתם ${wrapLtr('OPT')})?`,
        generalExplanation: `אלגוריתם Belady OPT מניב בדיוק ${faults} פסיקות דף.`,
        formulaText: `OPT(${frames} frames) => ${faults} Page Faults`, exactAnswer: faults, options, correctIndex
      });
    },

    gen_22_mlfq_response(rng) {
      const bHigh = pickInt(rng, 2, 5);
      const bMed = pickInt(rng, 4, 7);
      const bLow = pickInt(rng, 3, 6);
      const avgTat = Number(((bHigh + (bHigh + bMed) + (bHigh + bMed + bLow)) / 3).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, avgTat,
        [Number(((0 + bHigh + (bHigh + bMed)) / 3).toFixed(2)), Number(((bLow + (bLow + bMed) + (bLow + bMed + bHigh)) / 3).toFixed(2)), Number((avgTat + 1.5).toFixed(2))],
        'ms', `מדויק! לפי סדר עדיפות (גבוהה→בינונית→נמוכה), ממוצע זמן הסבב הוא ${wrapLtr(avgTat + ' ms')}.`,
        ['זהו ממוצע זמן ההמתנה, לא הסבב.', 'סודר מעדיפות נמוכה לגבוהה.', 'טעות בסכימת זמני הסיום.']
      );
      return makeParamObj({
        questionId: `param_22_${bHigh}_${bMed}_${bLow}`, generatorId: 'gen_22_mlfq_response',
        chapterId: 2, subchapterId: '2.4', diagramType: 'threads_sync', topic: 'תזמון עדיפויות — זמן סבב ממוצע',
        prompt: `שלושה תהליכים מגיעים ב-${wrapLtr('t=0')}: עדיפות גבוהה (${wrapLtr(bHigh + ' ms')}), בינונית (${wrapLtr(bMed + ' ms')}) ונמוכה (${wrapLtr(bLow + ' ms')}). מהו זמן הסבב הממוצע?`,
        generalExplanation: `זמני הסיום: ${bHigh}, ${bHigh + bMed}, ${bHigh + bMed + bLow} ⇒ ממוצע ${avgTat} ms.`,
        formulaText: `Avg TAT = (${bHigh}+${bHigh + bMed}+${bHigh + bMed + bLow})/3 = ${avgTat} ms`, exactAnswer: avgTat, options, correctIndex
      });
    },

    gen_23_semaphore_value(rng) {
      const initS = pickFrom(rng, [3, 4, 5]);
      const pOps = pickFrom(rng, [8, 10, 12]);
      const vOps = pickFrom(rng, [2, 3, 4]);
      const finalS = initS - pOps + vOps;
      const blocked = Math.max(0, -finalS);
      const { options, correctIndex } = buildNumericOptions(
        rng, blocked, [Math.abs(finalS) + 2, initS, pOps - vOps], 'threads',
        `מדויק! ערך הסמפור הסופי הוא ${wrapLtr(`${initS} - ${pOps} + ${vOps} = ${finalS}`)}, ולכן חסומים בדיוק ${wrapLtr(blocked)} תהליכונים.`,
        ['טעות בסכימת פעולות P ו-V.', 'זהו הערך ההתחלתי של הסמפור.', 'נשכח לחבר את הערך ההתחלתי ' + initS + '.']
      );
      return makeParamObj({
        questionId: `param_23_${initS}_${pOps}_${vOps}`, generatorId: 'gen_23_semaphore_value',
        chapterId: 2, subchapterId: '2.3', diagramType: 'threads_sync', topic: 'סמפור מונה ותהליכונים חסומים',
        prompt: `סמפור מונה מאותחל ל-${wrapLtr(initS)}. בוצעו עליו ${wrapLtr(pOps)} פעולות ${wrapLtr('P (down)')} ו-${wrapLtr(vOps)} פעולות ${wrapLtr('V (up)')}. כמה תהליכונים חסומים כעת בתור הסמפור?`,
        generalExplanation: `S = ${initS} - ${pOps} + ${vOps} = ${finalS}. ערך שלילי מציין בדיוק |S| = ${blocked} תהליכונים חסומים.`,
        formulaText: `S = ${initS} - ${pOps} + ${vOps} = ${finalS} => ${blocked} blocked`, exactAnswer: blocked, options, correctIndex
      });
    },

    gen_24_inode_double_indirect(rng) {
      const blockKb = pickFrom(rng, [1, 2]);
      const ptrBytes = 4;
      const n = (blockKb * 1024) / ptrBytes;
      const totalBlocks = n * n;
      const mb = Number(((totalBlocks * blockKb) / 1024).toFixed(1));
      const { options, correctIndex } = buildNumericOptions(
        rng, mb, [Number(((n * blockKb) / 1024).toFixed(1)), Number((mb * 2).toFixed(1)), Number((mb / 2).toFixed(1))],
        'MB', `מדויק! ${wrapLtr(`N = ${n}`)} מצביעים בבלוק, ולכן עקיף כפול מפנה ל-${wrapLtr(`N^2 × ${blockKb} KB = ${mb} MB`)}.`,
        ['זהו נפח של מצביע עקיף יחיד בלבד.', 'הוכפל הנפח פי 2 בטעות.', 'חושב מצביע בגודל שגוי.']
      );
      return makeParamObj({
        questionId: `param_24_${blockKb}`, generatorId: 'gen_24_inode_double_indirect',
        chapterId: 4, subchapterId: '4.3', diagramType: 'inode_tree', topic: 'נפח מצביע עקיף כפול ב-Inode',
        prompt: `גודל בלוק הוא ${wrapLtr(blockKb + ' KB')} וגודל מצביע הוא ${wrapLtr('4 B')}. כמה ${wrapLtr('MB')} של נתונים יכול למען מצביע **עקיף כפול** (${wrapLtr('Double Indirect')}) יחיד?`,
        generalExplanation: `N = (${blockKb}·1024)/4 = ${n}. נפח עקיף כפול = N² × ${blockKb} KB / 1024 = ${mb} MB.`,
        formulaText: `Double = (${n}^2 × ${blockKb}KB)/1024 = ${mb} MB`, exactAnswer: mb, options, correctIndex
      });
    },

    gen_25_disk_cscan_seek(rng) {
      const start = 50;
      const maxCyl = 199;
      const low = pickInt(rng, 15, 35);
      const high = pickInt(rng, 120, 170);
      // C-SCAN moving UP: start -> high -> 199 -> 0 -> low
      const dist = (maxCyl - start) + maxCyl + low;
      const { options, correctIndex } = buildNumericOptions(
        rng, dist, [(high - start) + (high - low), (maxCyl - start) + (maxCyl - low), (high - start) + (high - 0) + low],
        'cylinders', `מדויק! ב-C-SCAN הזרוע עולה ל-199, חוזרת ל-0 וממשיכה ל-${low}: ${wrapLtr(`(199-50) + 199 + ${low} = ${dist}`)}.`,
        ['זהו אלגוריתם LOOK, לא C-SCAN.', 'זהו SCAN רגיל.', 'שכחנו להגיע עד קצה הדיסק 199.']
      );
      return makeParamObj({
        questionId: `param_25_${low}_${high}`, generatorId: 'gen_25_disk_cscan_seek',
        chapterId: 5, subchapterId: '5.4', diagramType: 'raid_disk', topic: 'תזמון זרוע דיסק — C-SCAN',
        prompt: `דיסק (${wrapLtr('0..199')}), זרוע ב-${wrapLtr('50')} נעה מעלה, בקשות ב-${wrapLtr(`${low}, ${high}`)}. מה המרחק הכולל ב-${wrapLtr('C-SCAN')} (כולל תנועת החזרה ל-0)?`,
        generalExplanation: `(199 - 50) + 199 + ${low} = ${dist} צילינדרים.`,
        formulaText: `C-SCAN = (199-50)+199+${low} = ${dist}`, exactAnswer: dist, options, correctIndex
      });
    },

    gen_26_raid10_usable_iops(rng) {
      const nDisks = pickFrom(rng, [4, 6, 8, 10]);
      const diskTb = pickFrom(rng, [2, 4, 8]);
      const usable = (nDisks / 2) * diskTb;
      const { options, correctIndex } = buildNumericOptions(
        rng, usable, [(nDisks - 1) * diskTb, nDisks * diskTb, (nDisks - 2) * diskTb], 'TB',
        `מדויק! ב-RAID 10 בדיוק מחצית מהנפח משמש לשיקוף: ${wrapLtr(`(${nDisks}/2) × ${diskTb} = ${usable} TB`)}.`,
        ['זהו נפח RAID 5.', 'זהו נפח RAID 0.', 'זהו נפח RAID 6.']
      );
      return makeParamObj({
        questionId: `param_26_${nDisks}_${diskTb}`, generatorId: 'gen_26_raid10_usable_iops',
        chapterId: 5, subchapterId: '5.4', difficulty: 'medium', xpReward: 20, diagramType: 'raid_disk', topic: 'נפח שמיש ב-RAID 10',
        prompt: `מערך ${wrapLtr('RAID 10')} כולל ${wrapLtr(nDisks)} דיסקים בנפח ${wrapLtr(diskTb + ' TB')} כל אחד. מהו הנפח השמיש?`,
        generalExplanation: `(N/2)·D = (${nDisks}/2)·${diskTb} = ${usable} TB.`,
        formulaText: `RAID 10 = (${nDisks}/2)*${diskTb} = ${usable} TB`, exactAnswer: usable, options, correctIndex
      });
    },

    gen_27_virtual_ram_frames(rng) {
      const ramMb = pickFrom(rng, [64, 128, 256, 512]);
      const pageKb = pickFrom(rng, [4, 8, 16]);
      const frames = (ramMb * 1024) / pageKb;
      const { options, correctIndex } = buildNumericOptions(
        rng, frames, [frames / 2, frames * 2, ramMb / pageKb], 'frames',
        `מדויק! ${wrapLtr(`(${ramMb} × 1024 KB) / ${pageKb} KB = ${frames}`)} מסגרות פיזיות.`,
        ['טעות בחלוקה ב-2.', 'טעות בהכפלה ב-2.', 'שכחנו להמיר MB ל-KB (×1024).']
      );
      return makeParamObj({
        questionId: `param_27_${ramMb}_${pageKb}`, generatorId: 'gen_27_virtual_ram_frames',
        chapterId: 3, subchapterId: '3.3', difficulty: 'medium', xpReward: 20, diagramType: 'mmu_tlb', topic: 'מספר מסגרות פיזיות ב-RAM',
        prompt: `זיכרון פיזי בנפח ${wrapLtr(ramMb + ' MB')} מחולק לדפים בגודל ${wrapLtr(pageKb + ' KB')}. כמה מסגרות פיזיות (${wrapLtr('Frames')}) יש במערכת?`,
        generalExplanation: `(${ramMb}·1024) / ${pageKb} = ${frames} מסגרות.`,
        formulaText: `Frames = (${ramMb}*1024)/${pageKb} = ${frames}`, exactAnswer: frames, options, correctIndex
      });
    },

    gen_28_spinlock_vs_sleep(rng) {
      const tCs = pickFrom(rng, [15, 25, 40, 50]);
      const breakEven = 2 * tCs;
      const { options, correctIndex } = buildNumericOptions(
        rng, breakEven, [tCs, 4 * tCs, Math.round(tCs / 2)], 'µs',
        `מדויק! שינה דורשת 2 החלפות הקשר (הירדמות + התעוררות) = ${wrapLtr(`2 × ${tCs} = ${breakEven} µs`)}.`,
        ['שכחנו שצריך גם להתעורר — נדרשות 2 החלפות הקשר.', 'הוכפל פי 4 במקום פי 2.', 'חולק ב-2 במקום להכפיל.']
      );
      return makeParamObj({
        questionId: `param_28_${tCs}`, generatorId: 'gen_28_spinlock_vs_sleep',
        chapterId: 8, subchapterId: '8.1.4', difficulty: 'medium', xpReward: 20, diagramType: 'mesi_bus', topic: 'Spinlock מול שינה (Break-Even)',
        prompt: `זמן החלפת הקשר במערכת מרובת-ליבות הוא ${wrapLtr(tCs + ' µs')}. עד איזה זמן המתנה למנעול משתלם יותר להשתמש ב-${wrapLtr('Spinlock')} מאשר להרדים את התהליכון?`,
        generalExplanation: `הרדמה והערה עולות 2 החלפות הקשר = 2 × ${tCs} = ${breakEven} µs.`,
        formulaText: `Break-Even = 2 × ${tCs} = ${breakEven} us`, exactAnswer: breakEven, options, correctIndex
      });
    },

    gen_29_shadow_pt_vmexit(rng) {
      const exits = pickFrom(rng, [200, 400, 500, 800]);
      const costUs = pickFrom(rng, [3, 5, 8]);
      const totalMs = Number(((exits * costUs) / 1000).toFixed(2));
      const { options, correctIndex } = buildNumericOptions(
        rng, totalMs, [Number((totalMs * 10).toFixed(2)), Number((totalMs / 10).toFixed(2)), exits * costUs],
        'ms', `מדויק! ${wrapLtr(`(${exits} × ${costUs} µs) / 1000 = ${totalMs} ms`)}.`,
        ['טעות בהמרת מיקרו-שניות למילי-שניות.', 'חולק ב-10,000 במקום ב-1,000.', 'זהו הערך במיקרו-שניות, לא במילי-שניות.']
      );
      return makeParamObj({
        questionId: `param_29_${exits}_${costUs}`, generatorId: 'gen_29_shadow_pt_vmexit',
        chapterId: 7, subchapterId: '7.5', diagramType: 'vtx_ept', topic: 'תקורת VM Exit ב-Shadow Page Table',
        prompt: `מכונה וירטואלית מבצעת ${wrapLtr(exits)} אירועי ${wrapLtr('VM Exit')} בשנייה בעלות ${wrapLtr(costUs + ' µs')} לכל אירוע. מהי סך התקורה במילי-שניות לשנייה?`,
        generalExplanation: `(${exits} × ${costUs}) / 1000 = ${totalMs} ms.`,
        formulaText: `Overhead = (${exits}*${costUs}us)/1000 = ${totalMs} ms`, exactAnswer: totalMs, options, correctIndex
      });
    },

    gen_30_unix_chmod_octal(rng) {
      const owner = pickFrom(rng, [7, 6]);
      const group = pickFrom(rng, [5, 4]);
      const other = pickFrom(rng, [0, 4, 5]);
      const octal = owner * 100 + group * 10 + other;
      const toStr = (d) => `${(d & 4) ? 'r' : '-'}${(d & 2) ? 'w' : '-'}${(d & 1) ? 'x' : '-'}`;
      const sym = `${toStr(owner)}${toStr(group)}${toStr(other)}`;
      // Ask for the octal value corresponding to sym!
      const { options, correctIndex } = buildNumericOptions(
        rng, octal, [owner * 100 + other * 10 + group, (owner - 1) * 100 + group * 10 + other, 777],
        '', `מדויק! ${wrapLtr(`r=4, w=2, x=1 ⇒ ${sym} = ${octal}`)}.`,
        ['הוחלפו הספרות של Group ו-Other.', 'טעות בסכימת סיביות r=4, w=2, x=1 של הבעלים.', '777 מעניק rwxrwxrwx לכולם.']
      );
      return makeParamObj({
        questionId: `param_30_${octal}`, generatorId: 'gen_30_unix_chmod_octal',
        chapterId: 9, subchapterId: '9.2.2', difficulty: 'medium', xpReward: 20, diagramType: 'acl_matrix', topic: 'פענוח הרשאות UNIX (chmod)',
        prompt: `מהו הייצוג האוקטלי בפקודת ${wrapLtr('chmod')} עבור מחרוזת ההרשאות ${wrapLtr(sym)}?`,
        generalExplanation: `r=4, w=2, x=1: Owner=${owner}, Group=${group}, Other=${other} ⇒ ${octal}.`,
        formulaText: `${sym} => ${owner}${group}${other}`, exactAnswer: octal, options, correctIndex
      });
    }
  };

  function generateParametricQuestion(genId, seed) {
    const keys = Object.keys(PARAMETRIC_GENERATORS);
    const fn = PARAMETRIC_GENERATORS[genId] || PARAMETRIC_GENERATORS[keys[0]];
    return fn(createRng(seed));
  }

  // =========================================================================
  // 4. 12 BESPOKE ANIMATED WHITE-SURFACE X-RAY HARDWARE/KERNEL CANVASES
  // =========================================================================
  function mountXRayDiagram(canvasEl, diagramType, formulaText) {
    if (!canvasEl) return () => {};
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return () => {};
    const w = canvasEl.width;
    const h = canvasEl.height;
    let t = 0;
    let stopped = false;

    function drawBox(x, y, bw, bh, stroke, fill, title, sub) {
      ctx.fillStyle = fill || 'rgb(248, 250, 252)';
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, 9);
      else ctx.rect(x, y, bw, bh);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(title, x + bw / 2, y + (sub ? 19 : bh / 2 + 4));
      if (sub) {
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 9.5px monospace';
        ctx.fillText(sub, x + bw / 2, y + 34);
      }
    }

    function draw() {
      if (stopped) return;
      t += 0.04;
      ctx.fillStyle = 'rgb(255, 255, 255)';
      ctx.fillRect(0, 0, w, h);

      // Subtle blueprint grid
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
      ctx.lineWidth = 1;
      for (let gx = 24; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (let gy = 20; gy < h; gy += 28) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      if (diagramType === 'wsclock') {
        // Rotating circular WSClock dial with 8 page frames & R/M bits
        const cx = 110, cy = 62, rad = 42;
        ctx.strokeStyle = '#0891B2';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
        const handAngle = (t * 0.7) % (Math.PI * 2);
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(handAngle) * (rad - 8), cy + Math.sin(handAngle) * (rad - 8)); ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
          const active = Math.abs(((a - handAngle + Math.PI * 3) % (Math.PI * 2)) - Math.PI) > 2.75;
          ctx.fillStyle = active ? '#F59E0B' : (i % 2 === 0 ? '#10B981' : '#6366F1');
          ctx.beginPath(); ctx.arc(px, py, 6.5, 0, Math.PI * 2); ctx.fill();
        }
        drawBox(200, 22, 236, 68, '#0891B2', 'rgb(240, 249, 255)', 'WSClock Policy (R / M / τ)', 'R=0 & Age>τ & M=0 => Evict');
      } else if (diagramType === 'raid_disk') {
        // Spinning HDD platter + sweeping LOOK arm + RAID 5 XOR blocks
        const cx = 90, cy = 62;
        [44, 32, 20].forEach((r) => {
          ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        });
        const spin = t * 1.6;
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.arc(cx + Math.cos(spin) * 32, cy + Math.sin(spin) * 32, 4.5, 0, Math.PI * 2); ctx.fill();
        const armR = 20 + ((Math.sin(t) + 1) / 2) * 24;
        ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + 50, cy + 36); ctx.lineTo(cx + armR, cy - 4); ctx.stroke();
        drawBox(182, 22, 74, 48, '#D97706', 'rgb(255, 251, 235)', 'Disk 0', 'D1');
        drawBox(266, 22, 74, 48, '#D97706', 'rgb(255, 251, 235)', 'Disk 1', 'D2');
        drawBox(350, 22, 86, 48, '#DC2626', 'rgb(254, 242, 242)', 'Parity', 'D1⊕D2');
      } else if (diagramType === 'mesi_bus') {
        // 4-Core SMP array + glowing Snooping Bus
        const states = ['M', 'I', 'S', 'E'];
        const cols = ['#DC2626', '#94A3B8', '#0284C7', '#16A34A'];
        const phase = Math.floor(t * 0.6) % 4;
        for (let i = 0; i < 4; i++) {
          const stIdx = (i + phase) % 4;
          drawBox(18 + i * 108, 16, 94, 44, cols[stIdx], 'rgb(248, 250, 252)', `Core ${i}`, `MESI: ${states[stIdx]}`);
          ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(65 + i * 108, 60); ctx.lineTo(65 + i * 108, 84); ctx.stroke();
        }
        ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(20, 84); ctx.lineTo(w - 20, 84); ctx.stroke();
        const bx = 25 + ((t * 110) % (w - 50));
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(bx, 84, 6, 0, Math.PI * 2); ctx.fill();
      } else if (diagramType === 'cfs_tree') {
        // Red-Black Tree for CFS with glowing leftmost minimum vruntime node
        const nodes = [
          { x: 230, y: 24, c: '#0F172A', v: 'v=42' },
          { x: 145, y: 58, c: '#DC2626', v: 'v=28' },
          { x: 315, y: 58, c: '#0F172A', v: 'v=64' },
          { x: 95, y: 92, c: '#16A34A', v: 'MIN:12' },
          { x: 190, y: 92, c: '#0F172A', v: 'v=35' }
        ];
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
        [[0, 1], [0, 2], [1, 3], [1, 4]].forEach(([a, b]) => {
          ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
        });
        nodes.forEach((nd, i) => {
          const pulse = i === 3 ? 2 * Math.sin(t * 3) : 0;
          ctx.fillStyle = nd.c;
          ctx.beginPath(); ctx.arc(nd.x, nd.y, 15 + pulse, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgb(255,255,255)';
          ctx.font = 'bold 8.5px monospace'; ctx.textAlign = 'center';
          ctx.fillText(nd.v, nd.x, nd.y + 3);
        });
      } else if (diagramType === 'vtx_ept') {
        // 2D Nested Page Walk Grid (Guest x Host)
        const step = Math.floor(t * 2) % 9;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const idx = r * 3 + c;
            const lit = idx === step;
            ctx.fillStyle = lit ? '#7C3AED' : 'rgb(245, 243, 255)';
            ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 1.6;
            ctx.fillRect(42 + c * 46, 16 + r * 26, 40, 20);
            ctx.strokeRect(42 + c * 46, 16 + r * 26, 40, 20);
          }
        }
        drawBox(210, 22, 224, 62, '#7C3AED', 'rgb(245, 243, 255)', 'Intel VT-x & 2D EPT Walk', 'gVA -> gPA -> hPA (2D Matrix)');
      } else if (diagramType === 'acl_matrix') {
        // Protection Matrix highlighting Column (ACL) vs Row (Capabilities)
        const hlCol = Math.floor(t * 0.7) % 2 === 0;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const lit = (hlCol && c === 1) || (!hlCol && r === 1);
            ctx.fillStyle = lit ? 'rgb(254, 226, 226)' : 'rgb(248, 250, 252)';
            ctx.strokeStyle = lit ? '#BE123C' : '#CBD5E1'; ctx.lineWidth = 1.6;
            ctx.fillRect(36 + c * 52, 16 + r * 25, 46, 20);
            ctx.strokeRect(36 + c * 52, 16 + r * 25, 46, 20);
            ctx.fillStyle = '#0F172A'; ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center';
            ctx.fillText(r === 0 ? `F${c + 1}` : (c === 1 ? 'rwx' : 'r--'), 59 + c * 52, 30 + r * 25);
          }
        }
        drawBox(218, 22, 218, 62, '#BE123C', 'rgb(255, 241, 242)', hlCol ? 'Column = ACL (per Object)' : 'Row = Capabilities (Domain)', 'POLA & Ring Protection');
      } else {
        // Rich 3-stage hardware/kernel signal pipeline for trap_gate, threads_sync, mmu_tlb, inode_tree, banker_rag, generic_math
        const specs = {
          trap_gate: { nodes: ['User Mode', 'TRAP / PSW=0', 'Kernel Ring 0'], color: '#0284C7' },
          threads_sync: { nodes: ['Ready Queue', 'Mutex / CPU', 'Running Thread'], color: '#4F46E5' },
          mmu_tlb: { nodes: ['VPN | Offset', 'TLB / MMU', 'Physical Frame'], color: '#0891B2' },
          inode_tree: { nodes: ['Directory', 'Inode / SFT', 'Data Blocks'], color: '#15803D' },
          banker_rag: { nodes: ['Need ≤ Work', 'Safe Sequence', 'Release Alloc'], color: '#DC2626' },
          generic_math: { nodes: ['Input Data', 'Core Theorem', 'Verified Result'], color: '#4338CA' }
        };
        const spec = specs[diagramType] || specs.generic_math;
        const boxW = 114, boxH = 44, boxY = 34;
        const xs = [20, Math.round((w - boxW) / 2), w - boxW - 20];
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(xs[0] + boxW, boxY + boxH / 2); ctx.lineTo(xs[2], boxY + boxH / 2); ctx.stroke();
        const px = (xs[0] + boxW) + ((t * 0.45) % 1) * (xs[2] - (xs[0] + boxW));
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(px, boxY + boxH / 2, 6.5, 0, Math.PI * 2); ctx.fill();
        xs.forEach((bx, idx) => drawBox(bx, boxY, boxW, boxH, spec.color, 'rgb(248, 250, 252)', spec.nodes[idx]));
      }

      // Bottom formula / caption strip
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText((formulaText || 'X-Ray Kernel Flow Verification').slice(0, 62), w / 2, h - 10);

      safeRequestFrame(draw);
    }

    draw();
    return () => { stopped = true; };
  }

  // =========================================================================
  // 5. MULTI-POSE EXPRESSIVE CHARACTER AVATARS (Dino & Prof. Yossi)
  // =========================================================================
  function getCharacterSvg(charKey, mood) {
    if (charKey === 'dino') {
      const bg = mood === 'happy' ? '#BBF7D0' : (mood === 'oops' ? '#FEE2E2' : '#DCFCE7');
      const mouth = mood === 'happy'
        ? 'M33 32 Q39 39 45 31'
        : (mood === 'oops' ? 'M35 36 Q40 32 44 36' : 'M35 33 Q40 36 44 32');
      const badge = mood === 'happy' ? '<text x="12" y="18" font-size="12">✨</text>' : (mood === 'oops' ? '<text x="10" y="18" font-size="11">💡</text>' : '');
      return `<svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true"><rect width="64" height="64" rx="16" fill="${bg}"/>${badge}<path d="M20 48 C18 30 22 16 34 16 C44 16 48 24 46 34 L50 38 L44 48 Z" fill="#58CC02"/><circle cx="37" cy="25" r="3.2" fill="rgb(255,255,255)"/><circle cx="38" cy="25" r="1.6" fill="#0F172A"/><path d="${mouth}" fill="none" stroke="#14532D" stroke-width="2.4" stroke-linecap="round"/><polygon points="22,22 16,18 20,27" fill="#46A302"/><polygon points="20,31 14,29 19,36" fill="#46A302"/></svg>`;
    }
    const bg = mood === 'happy' ? '#DDD6FE' : (mood === 'oops' ? '#FEF3C7' : '#EDE9FE');
    const mouth = mood === 'happy'
      ? 'M24 35 Q32 42 40 35'
      : (mood === 'oops' ? 'M26 38 Q32 35 38 38' : 'M25 36 Q32 39 39 36');
    const badge = mood === 'happy' ? '<text x="48" y="16" font-size="11">🏆</text>' : '';
    return `<svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true"><rect width="64" height="64" rx="16" fill="${bg}"/>${badge}<circle cx="32" cy="28" r="15" fill="#FDE68A"/><path d="M17 25 C17 15 47 15 47 25 C43 20 21 20 17 25 Z" fill="#94A3B8"/><circle cx="26" cy="27" r="2.2" fill="#0F172A"/><circle cx="38" cy="27" r="2.2" fill="#0F172A"/><path d="${mouth}" fill="none" stroke="#64748B" stroke-width="2.8" stroke-linecap="round"/><rect x="18" y="45" width="28" height="16" rx="8" fill="#6D28D9"/></svg>`;
  }

  // =========================================================================
  // 6. MAIN PEDAGOGY STATE & SESSION BUILDERS
  // =========================================================================
  let masterBundle = null;
  const memoryCards = new Map();
  const bktSkills = new Map();

  function getOrCreateSkill(chId) {
    const key = `ch_${chId}`;
    if (!bktSkills.has(key)) bktSkills.set(key, BKTEngine.createSkill(key));
    return bktSkills.get(key);
  }

  function getChapterReadinessMap() {
    const out = {};
    for (let ch = 1; ch <= 10; ch++) {
      out[ch] = Math.round(getOrCreateSkill(ch).pKnown * 100);
    }
    return out;
  }

  function recordOutcome(question, isCorrect, ratingOverride) {
    const qId = question.questionId || 'q_unknown';
    const chId = Number(question.chapterId) || 1;
    const prevCard = memoryCards.get(qId) || MemoryCurveScheduler.createCard(qId, chId);
    const nextCard = MemoryCurveScheduler.review(prevCard, ratingOverride || (isCorrect ? 3 : 1));
    memoryCards.set(qId, nextCard);

    const prevSkill = getOrCreateSkill(chId);
    const nextSkill = BKTEngine.update(prevSkill, isCorrect);
    bktSkills.set(`ch_${chId}`, nextSkill);

    const xpEarned = isCorrect ? (question.xpReward || 20) : 0;
    OpenU.EventBus.emit('question:answered', {
      questionId: qId, chapterId: chId, isCorrect, xpEarned,
      masteryProb: nextSkill.pKnown, nextDueTs: nextCard.nextDueTs
    });
    if (xpEarned > 0) {
      OpenU.EventBus.emit('xp:gained', { amount: xpEarned, source: 'questions_arena', chapterId: chId });
    }
    OpenU.EventBus.emit('db:sync', { domain: 'pedagogy_state', chapterMastery: getChapterReadinessMap() });
    return { nextCard, nextSkill, xpEarned };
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

    // 1. Dino opens with 2 interactive/easy questions (preferring pair_match/bucket_sort/fill_tap/sequence_order)
    const dinoInteractive = chQuestions.filter((q) => q.character === 'dino' && q.type !== 'mcq_animated');
    const dinoMcqs = chQuestions.filter((q) => q.character === 'dino' && q.type === 'mcq_animated');
    const dinoPick = [...dinoInteractive, ...dinoMcqs].slice(0, 2);

    // 2. Prof. Yossi continues with 2 deep exam/code_trace questions
    const yossiCode = chQuestions.filter((q) => q.character === 'yossi' && q.type === 'code_trace');
    const yossiMcq = chQuestions.filter((q) => q.character === 'yossi' && q.type !== 'code_trace');
    const yossiPick = [...yossiCode, ...yossiMcq].slice(0, 2);

    // 3. Parametric infinite calculation for this chapter
    const genKeys = Object.keys(PARAMETRIC_GENERATORS);
    const matchingGen = (masterBundle.parametricGeneratorsMeta || []).find((g) => Number(g.chapterId) === chapterId);
    const paramQ = includeParametric ? [generateParametricQuestion(matchingGen ? matchingGen.id : genKeys[0])] : [];

    // 4. Chapter 1 Retention Spiral on chapters 2..10
    let ch1Retention = [];
    if (chapterId > 1) {
      const ch1Pool = bank.filter((q) => Number(q.chapterId) === 1 && q.character === 'yossi');
      if (ch1Pool.length > 0) {
        ch1Retention = [Object.assign({}, ch1Pool[chapterId % ch1Pool.length], { isChapter1Retention: true })];
      }
    }

    return [...dinoPick, ...yossiPick, ...paramQ, ...ch1Retention];
  }

  function buildWeaknessRescueSession() {
    if (!masterBundle) return [];
    const readiness = getChapterReadinessMap();
    const targetChs = Object.keys(readiness)
      .map((c) => ({ ch: Number(c), score: readiness[c] }))
      .sort((a, b) => a.score - b.score)
      .slice(0, 3)
      .map((x) => x.ch);
    if (!targetChs.includes(1)) targetChs.push(1);

    const bank = masterBundle.osQuestionsBank || [];
    const picked = [];
    targetChs.forEach((ch) => {
      const qs = bank.filter((q) => Number(q.chapterId) === ch);
      if (qs.length > 0) picked.push(qs[0]);
      if (qs.length > 1 && picked.length < 5) picked.push(qs[qs.length - 1]);
    });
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
  // 7. INTERACTIVE QUESTIONS ARENA RENDERER (Practice + Timed Exam Modes)
  // =========================================================================
  function mount(containerEl, params) {
    if (!containerEl) return { cleanup };
    cleanup();

    const opts = params || {};
    const isTimedExam = opts.mode === 'timed_exam';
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
    let combo = 0;
    let answeredCurrent = false;
    let stopXRay = null;
    const retryScheduled = new Set();
    const missedQuestions = [];
    let secondsLeft = (opts.durationMinutes || 20) * 60;

    function fmtClock(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    if (isTimedExam) {
      safeSetInterval(() => {
        secondsLeft = Math.max(0, secondsLeft - 1);
        const clk = containerEl.querySelector('#w8-exam-clock');
        if (clk) clk.textContent = `⏱️ ${fmtClock(secondsLeft)}`;
        if (secondsLeft === 0) renderSummary();
      }, 1000);
    }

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
            ${combo >= 2 ? `<span class="w8-combo-pill">🔥 רצף ×${combo}</span>` : ''}
            ${isTimedExam ? `<span class="w8-timer-pill" id="w8-exam-clock">⏱️ ${fmtClock(secondsLeft)}</span>` : ''}
            <span class="w8-step-label">${idx + 1} / ${queue.length}</span>
          </div>

          <div class="w8-char-row ${charKey === 'yossi' ? 'is-left' : 'is-right'}">
            <div class="w8-char-col">
              <div class="w8-char-avatar" id="w8-char-avatar">${getCharacterSvg(charKey, 'curious')}</div>
              <span class="w8-char-name">${charName}</span>
            </div>
            <div class="w8-prompt-bubble">
              ${q.isChapter1Retention ? '<div class="w8-retention-pill">🔁 חיזוק שימור מפרק 1</div>' : ''}
              ${q.isRetryPass ? '<div class="w8-retention-pill">🔄 סבב חיזוק נוסף</div>' : ''}
              <div class="w8-topic-line">${q.topic || ''}</div>
              <div class="w8-prompt-text">${q.prompt}</div>
              ${q.codeSnippet ? `<pre class="w8-code-block" dir="ltr"><code>${q.codeSnippet.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>` : ''}
            </div>
          </div>

          ${q.hintHe ? `
            <div class="w8-hint-row">
              <button type="button" class="w8-hint-btn" id="w8-hint-btn">💡 רמז ממוקד</button>
              <div class="w8-hint-box" id="w8-hint-box" style="display:none;">${q.hintHe}</div>
            </div>
          ` : ''}

          <div class="w8-interactive-zone" id="w8-interactive-zone"></div>

          <div class="w8-feedback-drawer" id="w8-feedback-drawer" style="display:none;">
            <div class="w8-feedback-text" id="w8-feedback-text"></div>
            <div class="w8-xray-box">
              <canvas class="w8-xray-canvas" id="w8-xray-canvas" width="460" height="132"></canvas>
            </div>
          </div>

          <div class="w8-arena-footer">
            <button type="button" class="w8-next-btn" id="w8-next-btn" disabled>המשך לשאלה הבאה</button>
          </div>
        </div>
      `;

      const avatarEl = containerEl.querySelector('#w8-char-avatar');
      const hintBtn = containerEl.querySelector('#w8-hint-btn');
      const hintBox = containerEl.querySelector('#w8-hint-box');
      if (hintBtn && hintBox) {
        hintBtn.addEventListener('click', () => {
          playChime('tap');
          hintBox.style.display = hintBox.style.display === 'none' ? 'block' : 'none';
        });
      }

      const zone = containerEl.querySelector('#w8-interactive-zone');
      const fbDrawer = containerEl.querySelector('#w8-feedback-drawer');
      const fbText = containerEl.querySelector('#w8-feedback-text');
      const xrayCanvas = containerEl.querySelector('#w8-xray-canvas');
      const nextBtn = containerEl.querySelector('#w8-next-btn');

      function showOutcome(isCorrect, detailHtml) {
        if (answeredCurrent) return;
        answeredCurrent = true;
        if (isCorrect) {
          combo += 1;
          totalCorrect += 1;
          playChime('correct', combo);
          if (avatarEl) avatarEl.innerHTML = getCharacterSvg(charKey, 'happy');
        } else {
          combo = 0;
          missedQuestions.push(q);
          playChime('wrong');
          if (avatarEl) avatarEl.innerHTML = getCharacterSvg(charKey, 'oops');
          if (!isTimedExam && !retryScheduled.has(q.questionId)) {
            retryScheduled.add(q.questionId);
            queue.splice(Math.min(queue.length, idx + 3), 0, Object.assign({}, q, { isRetryPass: true }));
          }
        }

        const res = recordOutcome(q, isCorrect);
        if (isCorrect) totalXp += res.xpEarned + (combo >= 3 ? 5 : 0);

        fbDrawer.style.display = 'flex';
        fbDrawer.className = `w8-feedback-drawer ${isCorrect ? 'is-correct' : 'is-wrong'}`;
        fbText.innerHTML = `
          <div class="w8-fb-headline">${isCorrect ? `✓ מצוין! תשובה נכונה${combo >= 3 ? ` (+5 בונוס רצף ×${combo})` : ''}` : '✗ לא מדויק — בואו נראה את ההסבר'}</div>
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
      } else if (q.type === 'sequence_order' && Array.isArray(q.steps)) {
        renderSequenceOrder(zone, q, showOutcome);
      } else {
        renderMcqAnimated(zone, q, showOutcome);
      }

      nextBtn.addEventListener('click', () => {
        playChime('tap');
        idx += 1;
        renderCurrent();
      });

      // Keyboard shortcuts (1-4 options, Enter next, H hint)
      if (activeKeyHandler && typeof window !== 'undefined') {
        window.removeEventListener('keydown', activeKeyHandler);
      }
      activeKeyHandler = (ev) => {
        if (ev.key >= '1' && ev.key <= '4' && !answeredCurrent) {
          const btns = zone.querySelectorAll('.w8-opt-btn');
          const b = btns[Number(ev.key) - 1];
          if (b && !b.disabled) b.click();
        } else if (ev.key === 'Enter' && answeredCurrent && !nextBtn.disabled) {
          nextBtn.click();
        } else if ((ev.key === 'h' || ev.key === 'H') && hintBtn) {
          hintBtn.click();
        }
      };
      if (typeof window !== 'undefined') window.addEventListener('keydown', activeKeyHandler);
    }

    function renderMcqAnimated(zone, q, onDone) {
      const wrap = document.createElement('div');
      wrap.className = 'w8-options-col';
      (q.options || []).forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w8-opt-btn';
        btn.style.animationDelay = `${i * 50}ms`;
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
        btn.style.animationDelay = `${i * 50}ms`;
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

    function renderSequenceOrder(zone, q, onDone) {
      const steps = q.steps || [];
      const shuffled = [...steps].reverse();
      if (shuffled.length >= 3) {
        const tmp = shuffled[0]; shuffled[0] = shuffled[1]; shuffled[1] = tmp;
      }
      let nextPos = 0;
      let mistakes = 0;

      const slotsBox = document.createElement('div');
      slotsBox.className = 'w8-seq-slots';
      const poolBox = document.createElement('div');
      poolBox.className = 'w8-options-col';

      zone.appendChild(slotsBox);
      zone.appendChild(poolBox);

      function renderSlots() {
        slotsBox.innerHTML = steps.map((st, i) =>
          `<div class="w8-seq-slot ${i < nextPos ? 'is-filled' : ''}"><strong>${i + 1}.</strong> ${i < nextPos ? st.text : 'הקישו על השלב המתאים למטה...'}</div>`
        ).join('');
      }

      shuffled.forEach((st) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w8-opt-btn';
        btn.innerHTML = st.text;
        btn.addEventListener('click', () => {
          if (btn.disabled || nextPos >= steps.length) return;
          if (steps[nextPos].id === st.id) {
            btn.disabled = true;
            btn.classList.add('is-correct');
            nextPos += 1;
            playChime('correct', nextPos);
            renderSlots();
            if (nextPos === steps.length) {
              onDone(mistakes === 0, mistakes === 0 ? 'סדר השלבים מדויק לחלוטין!' : `השלמת את סדר השלבים (${mistakes} תיקונים).`);
            }
          } else {
            mistakes += 1;
            playChime('wrong');
            btn.classList.add('is-wrong');
            safeSetTimeout(() => btn.classList.remove('is-wrong'), 420);
          }
        });
        poolBox.appendChild(btn);
      });

      renderSlots();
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

      q.pairs.forEach((p) => {
        const lb = document.createElement('button');
        lb.type = 'button'; lb.className = 'w8-match-chip'; lb.innerHTML = p.left;
        lb.addEventListener('click', () => {
          if (lb.classList.contains('is-matched')) return;
          playChime('tap');
          leftCol.querySelectorAll('.w8-match-chip').forEach((x) => x.classList.remove('is-selected'));
          lb.classList.add('is-selected');
          selectedLeft = { id: p.id, btn: lb };
        });
        leftCol.appendChild(lb);
      });

      [...q.pairs].reverse().forEach((p) => {
        const rb = document.createElement('button');
        rb.type = 'button'; rb.className = 'w8-match-chip'; rb.innerHTML = p.right;
        rb.addEventListener('click', () => {
          if (!selectedLeft || rb.classList.contains('is-matched')) return;
          if (selectedLeft.id === p.id) {
            selectedLeft.btn.classList.remove('is-selected');
            selectedLeft.btn.classList.add('is-matched');
            rb.classList.add('is-matched');
            selectedLeft = null;
            matched += 1;
            playChime('correct', matched);
            if (matched === q.pairs.length) {
              onDone(mistakes === 0, mistakes === 0 ? 'כל הזוגות הותאמו במדויק!' : `השלמת את כל הזוגות (${mistakes} תיקונים).`);
            }
          } else {
            mistakes += 1;
            playChime('wrong');
            rb.classList.add('is-wrong');
            safeSetTimeout(() => rb.classList.remove('is-wrong'), 420);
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
        bBtn.type = 'button'; bBtn.className = 'w8-bucket-btn'; bBtn.textContent = bk.label;
        bBtn.addEventListener('click', () => {
          if (itemIdx >= items.length) return;
          if (items[itemIdx].target === bk.id) {
            playChime('correct', itemIdx + 1);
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
      cleanup();
      const grade = Math.round((totalCorrect / Math.max(1, queue.length)) * 100);
      const readiness = getChapterReadinessMap();
      const avgReady = Math.round(Object.values(readiness).reduce((a, b) => a + b, 0) / 10);
      containerEl.innerHTML = `
        <div class="w8-arena-card w8-summary-card">
          <div class="w8-summary-badge">${isTimedExam ? `📋 סיכום סימולציית בחינה — ציון ${grade}` : '🏆 אימון השאלות הושלם!'}</div>
          <h3 class="w8-summary-title">צברת +${totalXp} נקודות XP</h3>
          <p class="w8-summary-sub">דיוק: ${totalCorrect} מתוך ${queue.length} (${grade}%) • מוכנות ממוצעת לקורס: ${avgReady}%</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            ${missedQuestions.length > 0 ? '<button type="button" class="w8-hint-btn" id="w8-retry-missed-btn">🔁 חילוץ טעויות מהסבב</button>' : ''}
            <button type="button" class="w8-next-btn" id="w8-finish-btn">המשך לשלב הבא</button>
          </div>
        </div>
      `;
      const retryBtn = containerEl.querySelector('#w8-retry-missed-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          mount(containerEl, { questions: [...missedQuestions], onComplete: opts.onComplete });
        });
      }
      const finishBtn = containerEl.querySelector('#w8-finish-btn');
      if (finishBtn) {
        finishBtn.addEventListener('click', () => {
          if (typeof opts.onComplete === 'function') {
            opts.onComplete({ totalCorrect, totalQuestions: queue.length, grade, totalXp, readiness });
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
      if (appContext && appContext.bundle) masterBundle = appContext.bundle;
      else if (OpenU.Wave8.MasterQuestionsBundle) masterBundle = OpenU.Wave8.MasterQuestionsBundle;
      if (masterBundle && masterBundle.pedagogyModel && Array.isArray(masterBundle.pedagogyModel.memoryCurveWeights)) {
        MemoryCurveScheduler.weights = masterBundle.pedagogyModel.memoryCurveWeights;
      }
      return this;
    },
    setBundle(bundle) { masterBundle = bundle; return this; },
    getBundle() { return masterBundle; },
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
