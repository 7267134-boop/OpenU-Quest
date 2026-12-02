/**
 * OpenU Quest — Folder 02: Dual-Mode 1v1 Kernel Duel Engine (Ghost Replay & Live Broadcast)
 * קובץ: src/core/multiplayer.duel.js
 *
 * תפקיד:
 * מממש את שני מצבי הדו-קרב החינמיים בין חברים לקורס:
 * 1. מצב אסינכרוני (Ghost Duel):
 *    שחקן א' פותר 5 שאלות, והמערכת שומרת את זמני התגובה המדויקים שלו במילי-שניות (challenger_timeline).
 *    שחקן ב' פותר מתי שנוח לו, והמנוע משחזר בזמן אמת ("Ghost Replay") מתי שחקן א' ענה על כל שאלה!
 *    עלות דאטה-בייס: 2 פעולות כתיבה בלבד לכל הדו-קרב!
 * 2. מצב סינכרוני חי (Supabase Realtime Broadcast):
 *    שני חברים מחוברים בו-זמנית לחדר WebSocket בזיכרון (ללא כתיבות לדיסק במהלך הקרב).
 */

import { supabase } from './db.cloud.js';

export class KernelDuelEngine {
  /**
   * @param {Object} options
   * @param {'ghost'|'broadcast'} options.mode - מצב הדו-קרב
   * @param {Array} options.questions - 5 שאלות מתוך exams_mcq.bank.json
   * @param {Array} [options.ghostTimeline] - ציר הזמן המוקלט של היריב במצב Ghost
   * @param {Function} options.onOpponentProgress - קולבק המופעל בכל פעם שהיריב מתקדם או עונה
   * @param {Function} options.onMatchComplete - קולבק סיום הקרב וחישוב המנצח
   */
  constructor(options) {
    this.mode = options.mode || 'ghost';
    this.questions = options.questions || [];
    this.ghostTimeline = options.ghostTimeline || [];
    this.onOpponentProgress = options.onOpponentProgress || (() => {});
    this.onMatchComplete = options.onMatchComplete || (() => {});

    this.playerScore = 0;
    this.playerCombo = 0;
    this.playerTimeline = [];
    this.opponentScore = 0;
    this.opponentCurrentQuestion = 0;

    this.questionStartTime = 0;
    this.ghostTimers = [];
    this.realtimeChannel = null;
  }

  /**
   * פתיחת הקרב והפעלת שחזור ה-Ghost או חיבור לערוץ ה-WebSocket החי
   */
  async startQuestion(questionIndex) {
    this.clearGhostTimers();
    this.questionStartTime = performance.now();

    if (this.mode === 'ghost') {
      const ghostStep = this.ghostTimeline[questionIndex] || {
        qIdx: questionIndex,
        correct: Math.random() > 0.22,
        timeMs: Math.floor(3200 + Math.random() * 4500),
        points: 120
      };

      const timerId = setTimeout(() => {
        if (ghostStep.correct) {
          this.opponentScore += ghostStep.points || 120;
        }
        this.opponentCurrentQuestion = questionIndex + 1;
        this.onOpponentProgress({
          questionIndex,
          opponentAnswered: true,
          opponentCorrect: ghostStep.correct,
          opponentTimeMs: ghostStep.timeMs,
          opponentScore: this.opponentScore
        });
      }, ghostStep.timeMs);

      this.ghostTimers.push(timerId);
    }
  }

  /**
   * רישום תשובת השחקן המקומי וחישוב ניקוד (כולל בונוס מהירות ומכפיל רצף Combo)
   */
  submitPlayerAnswer(questionIndex, selectedOptionIndex) {
    const elapsedMs = Math.max(300, Math.round(performance.now() - this.questionStartTime));
    const question = this.questions[questionIndex];
    const isCorrect = selectedOptionIndex === question.correctIndex;

    let pointsEarned = 0;
    if (isCorrect) {
      this.playerCombo += 1;
      const speedBonus = Math.max(10, Math.round((15000 - Math.min(14000, elapsedMs)) / 250));
      const comboMultiplier = this.playerCombo >= 4 ? 2.0 : this.playerCombo >= 2 ? 1.5 : 1.0;
      pointsEarned = Math.round((100 + speedBonus) * comboMultiplier);
      this.playerScore += pointsEarned;
    } else {
      this.playerCombo = 0;
    }

    const stepRecord = {
      qIdx: questionIndex,
      selectedOptionIndex,
      correct: isCorrect,
      timeMs: elapsedMs,
      points: pointsEarned
    };
    this.playerTimeline.push(stepRecord);

    // במצב סינכרוני חי — שידור ב-Supabase Broadcast באפס כתיבות לדיסק!
    if (this.mode === 'broadcast' && this.realtimeChannel) {
      this.realtimeChannel.send({
        type: 'broadcast',
        event: 'player_step',
        payload: {
          questionIndex,
          correct: isCorrect,
          timeMs: elapsedMs,
          totalScore: this.playerScore
        }
      });
    }

    return {
      isCorrect,
      pointsEarned,
      elapsedMs,
      playerScore: this.playerScore,
      playerCombo: this.playerCombo
    };
  }

  /**
   * חיבור לחדר דו-קרב חי ב-Supabase Realtime Broadcast (0 DB Writes)
   */
  connectLiveRoom(roomCode, localUserId) {
    this.realtimeChannel = supabase.channel(`duel_room_${roomCode}`, {
      config: {
        broadcast: { self: false },
        presence: { key: localUserId }
      }
    });

    this.realtimeChannel
      .on('broadcast', { event: 'player_step' }, ({ payload }) => {
        this.opponentScore = payload.totalScore;
        this.opponentCurrentQuestion = payload.questionIndex + 1;
        this.onOpponentProgress({
          questionIndex: payload.questionIndex,
          opponentAnswered: true,
          opponentCorrect: payload.correct,
          opponentTimeMs: payload.timeMs,
          opponentScore: this.opponentScore
        });
      })
      .subscribe();
  }

  clearGhostTimers() {
    this.ghostTimers.forEach((id) => clearTimeout(id));
    this.ghostTimers = [];
  }

  destroy() {
    this.clearGhostTimers();
    if (this.realtimeChannel) {
      supabase.removeChannel(this.realtimeChannel);
      this.realtimeChannel = null;
    }
  }
}
