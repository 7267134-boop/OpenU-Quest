/**
 * OpenU Quest — Folder 00 Master Core Engine SDK (openu_quest_core_engine.js)
 * Unifies:
 *  1. Local Offline-First Storage (IndexedDB / localStorage wrapper + Outbox Queue)
 *  2. FSRS v4.5 Spaced Repetition Scheduler (Stability S, Difficulty D, Retrievability R)
 *  3. Gamification Engine (XP, Levels, Streaks, Smart Hearts & 60s Shield Recovery)
 *  4. Web Audio Synthesizer & Capacitor Haptics Bridge
 *  5. BaseQuestGame Contract & Modular Game Registry (G01 - G10)
 */

export class FSRSScheduler {
    constructor(targetRetention = 0.9) {
        this.targetRetention = targetRetention;
    }

    /**
     * Retrievability after t days: R(t) = (1 + (19/81) * (t / S)) ^ (-0.5)
     */
    computeRetrievability(elapsedDays, stability) {
        const s = Math.max(0.1, Number(stability) || 1.0);
        const t = Math.max(0, Number(elapsedDays) || 0);
        return Math.pow(1 + (19 / 81) * (t / s), -0.5);
    }

    /**
     * Schedule card given rating: 1 (Again), 2 (Hard), 3 (Good), 4 (Easy)
     */
    reviewCard(card, rating, nowMs = Date.now()) {
        const prevS = Math.max(0.3, Number(card.s) || 1.2);
        const prevD = Math.min(10, Math.max(1, Number(card.d) || 5.0));
        const reps = (card.reps || 0) + 1;
        let lapses = card.lapses || 0;

        // Update Difficulty D in [1.0, 10.0]
        const deltaD = (3 - rating) * 0.65;
        const nextD = Math.min(10.0, Math.max(1.0, Number((prevD + deltaD).toFixed(2))));

        // Update Stability S (days)
        let nextS = prevS;
        if (rating === 1) {
            lapses += 1;
            nextS = Math.max(0.5, Number((prevS * 0.35).toFixed(2)));
        } else if (rating === 2) {
            nextS = Number((prevS * (1.2 + (10 - nextD) * 0.04)).toFixed(2));
        } else if (rating === 3) {
            nextS = Number((prevS * (1.85 + (10 - nextD) * 0.12)).toFixed(2));
        } else {
            nextS = Number((prevS * (2.65 + (10 - nextD) * 0.18)).toFixed(2));
        }

        const intervalDays = Math.max(1, Math.round(nextS));
        return {
            ...card,
            s: nextS,
            d: nextD,
            reps,
            lapses,
            lastReview: nowMs,
            nextDue: nowMs + intervalDays * 86400000,
            intervalDays
        };
    }
}

export class BaseQuestGame {
    constructor(containerEl, stageConfig, callbacks = {}) {
        this.container = containerEl;
        this.config = stageConfig || {};
        this.onCorrectStep = callbacks.onCorrectStep || (() => {});
        this.onMistake = callbacks.onMistake || (() => {});
        this.onHintRequest = callbacks.onHintRequest || (() => {});
        this.onComplete = callbacks.onComplete || (() => {});
    }
}
