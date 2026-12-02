/**
 * OpenU Quest — Android Native Bridge, Audio Synth & Haptics Engine (05_08_native_android_bridge.js)
 * ---------------------------------------------------------------------------------------------------
 * מחבר בין מנוע המשחקים (תיקיות 03-04) ומנוע ה-FSRS/Gamification (תיקיות 01-02)
 * לבין יכולות ה-Native של מכשיר האנדרואיד (Capacitor + Web APIs Fallback):
 * 1. Haptic Feedback: רטט מדויק בתשובה נכונה, Combo, שגיאה או ניצחון בוס.
 * 2. Web Audio Synthesizer: אפקטים קוליים פרוצדורליים ב-0KB (ללא טעינת קובצי MP3 חיצוניים!).
 * 3. Local Notifications: תזכורת יומית לשמירת ה-Streak והתראה כשכרטיסיות ה-FSRS מוכנות לחזרה.
 * 4. Hardware Back Button & PWA Install Prompt: ניהול כפתור החזרה הפיזי באנדרואיד והתקנת PWA.
 */

export class OpenUAndroidBridge {
  constructor() {
    this.audioCtx = null;
    this.isMuted = false;
    this.hapticsEnabled = true;
    this.deferredPwaPrompt = null;
    this._initPwaInstallListener();
  }

  /**
   * אתחול AudioContext בלחיצה הראשונה של המשתמש (נדרש ע"י מדיניות WebView/Chrome)
   */
  _ensureAudioContext() {
    if (this.isMuted) return null;
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  /**
   * רטט מותאם לאירוע משחק (משתמש ב-@capacitor/haptics אם קיים, או ב-navigator.vibrate בדפדפן)
   * @param {'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error'} type
   */
  async triggerHaptic(type = 'light') {
    if (!this.hapticsEnabled) return;
    try {
      const capHaptics = window.Capacitor?.Plugins?.Haptics;
      if (capHaptics) {
        if (type === 'success' || type === 'warning' || type === 'error') {
          await capHaptics.notification({ type: type.toUpperCase() });
        } else {
          await capHaptics.impact({ style: type.toUpperCase() });
        }
        return;
      }
      if ('vibrate' in navigator) {
        const patterns = {
          light: [12],
          medium: [25],
          heavy: [45],
          success: [15, 40, 25],
          warning: [30, 50, 30],
          error: [60, 40, 80]
        };
        navigator.vibrate(patterns[type] || [15]);
      }
    } catch (_) {
      // התעלם בשקט במכשירים ללא מנוע רטט
    }
  }

  /**
   * סינתיסייזר קולי פרוצדורלי (0KB נכסים חיצוניים) למשוב מיידי במשחקי מערכות הפעלה
   * @param {'correct' | 'combo' | 'mistake' | 'bossHit' | 'questComplete'} soundEvent
   */
  playSound(soundEvent = 'correct') {
    const ctx = this._ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const sequences = {
      correct: [
        { freq: 523.25, duration: 0.08, delay: 0, type: 'sine' },     // C5
        { freq: 659.25, duration: 0.14, delay: 0.07, type: 'triangle' } // E5
      ],
      combo: [
        { freq: 523.25, duration: 0.07, delay: 0, type: 'triangle' },
        { freq: 659.25, duration: 0.07, delay: 0.06, type: 'triangle' },
        { freq: 783.99, duration: 0.16, delay: 0.12, type: 'sine' }     // G5
      ],
      mistake: [
        { freq: 220.0, duration: 0.12, delay: 0, type: 'sawtooth' },
        { freq: 185.0, duration: 0.18, delay: 0.1, type: 'sawtooth' }
      ],
      bossHit: [
        { freq: 146.83, duration: 0.09, delay: 0, type: 'square' },
        { freq: 293.66, duration: 0.12, delay: 0.07, type: 'triangle' }
      ],
      questComplete: [
        { freq: 523.25, duration: 0.09, delay: 0, type: 'triangle' },
        { freq: 659.25, duration: 0.09, delay: 0.08, type: 'triangle' },
        { freq: 783.99, duration: 0.09, delay: 0.16, type: 'triangle' },
        { freq: 1046.5, duration: 0.28, delay: 0.24, type: 'sine' }     // C6
      ]
    };

    const notes = sequences[soundEvent] || sequences.correct;
    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = note.type;
      osc.frequency.setValueAtTime(note.freq, now + note.delay);

      gain.gain.setValueAtTime(0.14, now + note.delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.delay + note.duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.delay);
      osc.stop(now + note.delay + note.duration + 0.02);
    }
  }

  /**
   * תזמון התראה מקומית יומית באנדרואיד לשמירה על רצף הלמידה (Daily Streak & FSRS Due Cards)
   */
  async scheduleDailyStreakReminder({ hour = 19, minute = 30, dueCardsCount = 12, streakDays = 5 } = {}) {
    try {
      const localNotif = window.Capacitor?.Plugins?.LocalNotifications;
      if (localNotif) {
        const perm = await localNotif.requestPermissions();
        if (perm.display !== 'granted') return false;

        await localNotif.cancel({ notifications: [{ id: 2059401 }] });
        await localNotif.schedule({
          notifications: [
            {
              id: 2059401,
              title: `🔥 אל תאבד רצף של ${streakDays} ימים ב-OpenU Quest!`,
              body: `מחכות לך ${dueCardsCount} כרטיסיות FSRS מהירות בקורס מערכות הפעלה (20594) — 3 דקות לשמירת הרצף.`,
              schedule: { on: { hour, minute }, allowWhileIdle: true },
              extra: { url: '/?course=20594_os&view=daily-review' }
            }
          ]
        });
        return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  }

  /**
   * חיבור כפתור החזרה הפיזי של אנדרואיד (Hardware Back Button) לניווט בתוך ה-SPA
   */
  registerHardwareBackButton(onNavigateBack) {
    const capApp = window.Capacitor?.Plugins?.App;
    if (capApp) {
      capApp.addListener('backButton', ({ canGoBack }) => {
        const handled = onNavigateBack ? onNavigateBack() : false;
        if (!handled && !canGoBack) {
          capApp.minimizeApp();
        }
      });
    }
  }

  /**
   * ניהול התקנת PWA ישירה מהדפדפן באנדרואיד (מסלול א' — $0.00)
   */
  _initPwaInstallListener() {
    if (typeof window === 'undefined') return;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPwaPrompt = e;
      window.dispatchEvent(new CustomEvent('openu:pwa-install-ready'));
    });
  }

  async promptPwaInstall() {
    if (!this.deferredPwaPrompt) return { outcome: 'unavailable' };
    this.deferredPwaPrompt.prompt();
    const choiceResult = await this.deferredPwaPrompt.userChoice;
    this.deferredPwaPrompt = null;
    return choiceResult;
  }
}

export const androidBridge = new OpenUAndroidBridge();
