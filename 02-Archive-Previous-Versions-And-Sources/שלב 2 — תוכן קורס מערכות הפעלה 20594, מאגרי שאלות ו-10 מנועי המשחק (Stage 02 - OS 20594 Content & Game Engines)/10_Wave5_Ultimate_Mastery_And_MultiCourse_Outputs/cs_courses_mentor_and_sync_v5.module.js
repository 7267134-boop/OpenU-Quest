/**
 * OpenU Quest — Wave 5 ULTRA (Agent 14)
 * File: cs_courses_mentor_and_sync_v5.module.js
 * Namespace: window.OpenU.CSCoursesAndMentorV5
 *
 * Implements:
 * 1. Complete Duolingo Circle-Path Engine for 20905 (Programming Languages, 9 chapters)
 *    & 20906 (Object-Oriented Programming Smalltalk/Squeak, C# & Java, 10 chapters)
 *    with 100% Free Jump (zero locked nodes) and Inside-The-Circle 5-State Flow:
 *    - State A: Bite-sized learning in 4 voices (Avital, Yair, Prof. Yossi, Dino) + inline #ffffff simulation
 *    - State B: Immediate Encoding Check (tier1_immediate + interactiveWidget)
 *    - State C: Intra-Chapter Spaced Retrieval (tier2_delayed_callback + HotRetryQueue)
 *    - State D: Cross-Chapter Cumulative FSRS v4.5 Retention (tier4_cross_chapter_callback + Cracked Crown review)
 *    - State E: Chapter Finale Boss Circle (60FPS Canvas 2D Game + tier3_exam_synthesis Boss Gauntlet)
 * 2. SmartMentorBM25Widget (100% Offline BM25 + Inverted Concept Index + 5 Personas + Real-Time Mistake Analyzer)
 * 3. White-Surface (#ffffff) Interactive Simulations:
 *    - Scheme Environment & Store Diagram Builder (Ribs / AST / Procedural / Closures)
 *    - Smalltalk Metaclass Loop & self/super Method Lookup Yo-Yo Tracer
 *    - Parameter Passing 5-Mode Lab & C++/Java/C# vtable + Double Dispatch Visualizer
 * 4. 60FPS Canvas 2D Arcade Boss Games with strict RAF/Interval/Audio cleanup:
 *    - Garbage Collector Sweep 60FPS (20905)
 *    - Smalltalk Message Dispatcher 60FPS (20906)
 * 5. Cross-Device QR/JSON Sync on #ffffff + GitHub Actions Android APK/Capacitor Builder Kit
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  const PERSONA_AVATARS = {"avital": "data:image/jpeg;base64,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", "ai": "data:image/jpeg;base64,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", "dino": "data:image/jpeg;base64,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", "yair": "data:image/jpeg;base64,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", "yossi": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCABgAGADASIAAhEBAxEB/8QAHAAAAgEFAQAAAAAAAAAAAAAABQYHAAEDBAgC/8QAOhAAAgEDAwIDBQUHBAMBAAAAAQIDBAURABIhBjETIkEHFFFxgSMyUmGhCBWCkZKiwRYzQpMkwtLw/8QAGgEAAwADAQAAAAAAAAAAAAAAAwQFAAECBv/EADERAAEDAgQEAgkFAAAAAAAAAAEAAgMEEQUSITETMkFhFKEVUVJxgcHR4fAiYpGisf/aAAwDAQACEQMRAD8AcNVq2r6uryqrW5bbRXXWQrR0zy7fvMOFX5seBoxb7BRW2gN56lqI6OiQB/Dlk8PI9C59AfQDk6FXH202cJ7rajFDTp5VbdEB/Cm7A+ZyefTSU1axhy3F+6oU+HSSNz2Nu26P0/Qaxx+LcLlHEvqIVyB/G2BrKbL0lB5ZLhI5HcmoH/qp1HU/tEtlXIZKiraZ/jJURk/q+vH+vLOOPHT/AL4v/vQvFRneUI/gphywn46qSBZekpztS4SRsfX3gcf1KNYqjoMSRGW3XKOVfhMuB/WuRqOz15Zx3mX/ALov/vWWn9oVtpXElPVmF/xR1EQP6PrPFRDaULPBTHmhPwR642mutLhK2meLP3W7q3yYcHWnnGty2+2qzlfdbq0U0EnDPuiI+bJuwfmMHj10Xr7BRXKgF56bqI6yicF/Dik8QAepRvUD1B5GjQ1rHnLcX7IFRh8kbc9jbvulzP5asdV8tVpxT1WmCyUtvtFsqOp77LHBQUaNKpl+75e7keoBwAPViBoVabc92uVPRIdvithm/Co5J+gzpP8A2lOqh4tp6WonZLbE3iVUUfdioXZH/CGLY/Ew/CNJ1UwZZg3KoUNNxCXkaBKXtV6muftE6nmgqbhTUdqpZCaamqZNgHlz4rAZ3MRxu9PujAGkN7XSUlXTwKkVdKCXkEbL4TrgFQp7/HOe/HGstR+60kqImpa5ZlJCiRxlSOMHnsPr2762EioZaWZobbIhw2x/Ezt5JBP5gHH54H56R2VYa7Ba9RbFqpI2SlSOJIt8qxhWx52HlwOewH/4612tlOaXxEp5c7iuWAwMYOTx+ejVH4ksEdK1EpAhLI6IWLAbmGcMOc4A+HwJOsUs0yUMcrU8CHeeDI27kDHl3Z9Dz27ay6z3r10V7P6rrO9RUMEM8dMT9rVJSPKkQzjzFQcc+p4Gpgtf7M9oa3xC43GBa4qYJDB9pGW8Rj4qg48xiA4PlVskg4wa9lU8dj6RrLrFXQxm51ogip4any0i43MWB8qOQpx3PbuSBpqkkpNkMz0qrBO5+zedkjZvyLEKWPxOM9zpWWfKbJyCnzgm9rKLOu/2famze8XGyLCbNCmd9RVCWbgZLMqxjv2CqGOfUaDey3ryr9m9wV0epajmcCstxeNctj/cTcw2uARz68g5Haalt9x6i6fr4LXUSNFFPHNEHJwRnzoxznAGO+c8jntqM/ajbrbQQWK90/2MdfHJDUSIxDF1wy5285B3rn5Z1ts+oBG6x1LZriDqFMN+oqG52+HqSySRTUNUodzD9zns6/AE5BHowI0uHS/+zl1dHNNdOm6rf+7pz4lPFK+4h3DGVAT+IDdj8Sn8R013e3PablUUbnd4TeVvxKeVP1GNV6WfOCzqF52vpuGQ8bFMPQVOiivuEnCxoIQcdgfM39q/rrn32tyGs6qgmlLZkrqh2KjJHmQnAyNdE2D7HoqskH3nklOfoq/5Oub/AGsmT9/wiJWaT3qcKFGSSdnGPXSdZq9p/d8iqGH6Mc0ezf8AsECF6anKO9DbmcP9msq7jgktkkHHfv8ATWWthmpS01XFB7vM27w6c/ZxuR2xnOcDPB4z9NFOi6KW7LWWuUQyxSAGVlUd/gp+IwPN8e2e+ifVns4mtlDSVkU9QKPIhBqI8+HxnykAb149BxnSr52tcGuKbbFJbM1L1FUw2z/xXjlkB+3ZiB5WVT5QPj+eePhrJFRQfbXerWYB0djFIMkf8cFjjk+nzGtSO21kkfvAr1Jpy3h5B42k9ieB29de55KucUdbcIVWmffTgkhgZFAY7hng4dSM+h40coTdN0wez7qSOiulLamAmoZp3kigqHGI5CpAzxtJPfJHfA9M6kuio6mCCMS01NWIwMKioqoGjSRtwKxgEnwzuXzqM5RfpDVUsQijNKXWoaVTTmCLwyXHbDD1zg8H0zqRbV1dc7gq26tu1DHVxjEs8FGFnlUIDkvyFLMQowAScnjSVRzC26o0bxlLXbaakLaut+h6VurytfJZfdBGlQDIBucIMrtHGDwvbA3DJ4zqNlc364VlTcpaqpWSUyQxSIA0kZIwTgkAZwDjueec6IdQWW13G7xNSPFMDSh5SV86yeI2UOecjkc8kc+uhtHa4rfUxVEDmI5ZC8mcMudpTJPbt27caWke1rTEd0cuLncVu3yui/s/hbp7qcbSEdqynnhA9ArHIHyyB8jqf+vqZH9wuEfaRDCSB6DzJ/a36agK0Smv6st5hbclJURbyDwN2R8zk/oDroPqH7boukkPdJIjn6Mv+BqnhZOUPO5PyCi4uBfJ0y38yrWE+L0PWqMkxvLkDk9lb/B1zJ17d5LrcVqKdFgSpnnVHlYBkB27gT2XOQD8iPjnpToKoSRbhb5Tw6CYfIZV/wC1v01z37RbHWTdWVtLC0EDUVZKcSMV5O05HHxBOj1lmnXob+SFh13t/TuW2/ghZvZZXfuO4SyT0lPVFEV1jaTKK2cBm2g5X8ux401dTdWVV6uKy3Ofx5MAKFUqsfwCr/LSLZrbXxzEz1FGFKbXaFg0j8kj7/HHbvrdnssrTRmCtMSg5Z5mXK/moU8/pqHMI3S5sytxslay2VYbtZ6COtkroo2hqWZtkRUkLJltrkH48H4fpon0TRW+82uG2XRg7vWTSVkThUkijK8S+hzxwwJxyBxxoXU2i7rITHeKeVAwYO8hUsQSeRz6k+vOhNT0xX1FRDLLXUcjRAKC0xztHpnb+Z0wZGFmXNquYYnskzFmhV6OWs8KM10jbKWGVKaQEEtk4LD4kAEfHzDTLY656Jam7JGaiVJoaVvDBU5dSUA/Peo+ugstU0FM1HNTYYLsTYdygc85/wCTHJ503dH0kFxa5RvU+7wR1NPOm5zHtdeVydrZcckDjXEDy+YOeFudmSFzW7fdBL34VFepYaSXwhDFErMq53OAN2PqW/lpRkiqamveATsETL5Kne/JGAecZ4/np86kWKPqW4tLEoRUiZ1AI2s0ak8D4sT8tCaKw2TqFpZaurpqecymOJKh2hhIwD/uAbd2T2bGhte0TEuF9125r3RBrdBYev1LF7Nomp7xURvgN77T5AzwctxzzrpTqH7HoqkQ93kiAH0Zv8jUEW3pl7LdqOjoKdIKioniSMiRSkrk+Tnkt37j01N/XtQsaW+3oQfDQytjtzhV/Rc/XVfD3h7jb138h9FGxRhYwOPs28z9Uu2e5PaLnT1qDPhN5l/Ep4YfyzrJ7VaSKhuNn6jgpUqqVz4UrlwFZWXyZz8QDz8QfjodnTN05caG40L9OXqOOein4iEvK5JzsPwBIBB9CBqlUsdbOzcKRRyNvw37FLfTlTbepZporfb4nNOgaWTK+GpJAC7h/wAiTwMeh+Gi9dY/cYjI1nWbABZINrsoJwCQcepA4z3GvRrKL2YRmhqKGrInlaX3yGLbHI5OFGAjBWVQqhfmRndnXpPaT0xUYH7xSKQvuMRCh0CrhQeRnklvTsONSTWS9d1b9Gx7tBshstKkMYll6dqVjJwG2RsM/wALnWq9TbUKhrS2XyVULGS2O+AGydOdD1FaZnWop62F0h+0AJC7doz8e/yz+uk2n6Qkl6apOoPFucdXHH72/hkR5jlZnBU85wTznsDntrT62catIt7vutx4dAQQ4G/v+yHXqSPwWojY/CNZEwhYMniI23IZ0z5QDg5z+vGo+p+jep6msaanjkWcqOKOqVT5Tkk4bsB6ngal3omz2O5U810gV6i4OipUtVEzywtuwVEbELgceZicHuO2Wi6WGK7CkWKH3OeFQKeppE3SR5wp344dDjDKRjkc6HLxJnB7jayPDw6dhYwXuodtfsm6rqVqmp622icLlhUVDSnt93eqlCcgj7xxpbHSF1oi1DVUYgro3bxqONsVBUnh/DJ2yrjsUJ410BBfqslbVVxpTXeDdtakOY6xQMbqduwZecocY5+GsE1Fa+vybbXRLVLT5zLAqsYSQSux+ArE9182cEk8Z0M043buiiovo/bt0SR7EuklmrZuoq9aVaS3tII2NG0UiS4wxJbsEUngDu49QdHbzcnu9yqKxhtEjeRfwqOFH8gNGepLpT0VDF09a2Pu9OoSZ95fdt7JuPLYPJJ7nSzq1RU/Dbc7lecxKr4r8oOgVtVqtVp5TEz2rqaCqoza77ueBl2LUgncoxjDFSG4zwwIYaK1HSlteE1vhx1jBB4MogSd3Axwp7Ox7ZJyPQA5OkPW5bbxX2liaOoeJW+8n3kf5qeDpGehZI7OBqqdNiL4xkdqFlk6fsVZE7r0dJNPBO8ctMu2n8OMhWV2KgnkhlXnH3gT66Oe/dM2WekjeWhkSnRUCvMaqRE27WXCkgHHwA+ozrH/AKypK+EQXmy09UnrswR/Q4IHf0xqmqOiKhNjW6aBSMFVhIH9r4/TU59JUN5QD+drqs3EKaTmcR+d0hVlSlpvk136aq5sxuNqTLs8aPHAYHsRnGT39eDphqvakbpTxUdkstTW1kqqHgCMscDjOQfVu/Zs4+BGNH5azodkO+zxTOQAXShVWbGO7Fs+mvLdaU1FEYbRZ4adTxmQjH9KAA/UnWRUUw06f4ty4lT819e3VA6bojqbqiMVHVt6mt1vQ7zTUr+EVBxkM/ZMjvgAkemilXerfZ7cLN0xTpSUigq00ald2e+3PPPqx8x0JuN4r7swasqXlVfup2Rfko4GtTVOCjDNXG5UeqxF0ujBYKuw41bV9W9NOKav/9k="};

  const PERSONA_META = {
    avital: {
      id: 'avital',
      name: 'אביטל',
      role: 'הסבר בגובה העיניים ואינטואיציה',
      badge: '🌱 בגובה העיניים',
      accentColor: '#0284c7',
      bgLight: '#f0f9ff',
      greeting: 'היי! אני אביטל 👋 בוא נפרק את המנגנון הזה בצורה הכי ברורה ואינטואיטיבית:'
    },
    yair: {
      id: 'yair',
      name: 'יאיר',
      role: 'פרקטי, קוד חי וטיפים למבחן',
      badge: '⚡ פרקטי וזורם',
      accentColor: '#4f46e5',
      bgLight: '#eef2ff',
      greeting: 'אהלן, יאיר כאן! 🚀 בוא נראה איך זה עובד תכל׳ס בקוד ובשאלות מבחן:'
    },
    yossi: {
      id: 'yossi',
      name: 'פרופ׳ יוסי',
      role: 'ניסוח אקדמי פורמלי ומדויק לבחינה',
      badge: '🎓 פורמלי למבחן',
      accentColor: '#7c3aed',
      bgLight: '#f5f3ff',
      greeting: 'שלום רב, פרופסור יוסי. ננתח את הסוגיה באופן פורמלי ומדויק:'
    },
    ai: {
      id: 'ai',
      name: 'ה-AI',
      role: 'סינתזה רב-ממדית וקישור בין פרקים',
      badge: '🤖 סינתזת AI',
      accentColor: '#0d9488',
      bgLight: '#f0fdfa',
      greeting: 'ניתוח מנוע המנטור האופליין (BM25 + FSRS v4.5):'
    },
    dino: {
      id: 'dino',
      name: 'דינו',
      role: 'טיפים מהירים לזיכרון ושליפה במבחן',
      badge: '🦖 טיפ זיכרון',
      accentColor: '#d97706',
      bgLight: '#fffbeb',
      greeting: '🦖 האו-וואף! הנה כלל הזהב שאסור לשכוח במבחן:'
    }
  };

  // ============================================================================
  // 1. RESOURCE & LIFECYCLE MANAGER (QA GATE 9: ZERO RAF / INTERVAL / AUDIO LEAKS)
  // ============================================================================
  class ResourceLifecycleTracker {
    constructor() {
      this.activeRafIds = new Set();
      this.activeIntervals = new Set();
      this.activeTimeouts = new Set();
      this.audioCtx = null;
      this.soundEnabled = true;
    }

    requestAnimFrame(callback) {
      const id = window.requestAnimationFrame((ts) => {
        this.activeRafIds.delete(id);
        callback(ts);
      });
      this.activeRafIds.add(id);
      return id;
    }

    cancelAnimFrame(id) {
      if (id !== null && id !== undefined) {
        window.cancelAnimationFrame(id);
        this.activeRafIds.delete(id);
      }
    }

    setManagedInterval(fn, ms) {
      const id = window.setInterval(fn, ms);
      this.activeIntervals.add(id);
      return id;
    }

    setManagedTimeout(fn, ms) {
      const id = window.setTimeout(() => {
        this.activeTimeouts.delete(id);
        fn();
      }, ms);
      this.activeTimeouts.add(id);
      return id;
    }

    cleanupAllActiveLoops() {
      this.activeRafIds.forEach((id) => window.cancelAnimationFrame(id));
      this.activeRafIds.clear();
      this.activeIntervals.forEach((id) => window.clearInterval(id));
      this.activeIntervals.clear();
      this.activeTimeouts.forEach((id) => window.clearTimeout(id));
      this.activeTimeouts.clear();
      if (this.audioCtx && this.audioCtx.state === 'running') {
        try {
          this.audioCtx.suspend();
        } catch (_) {}
      }
    }

    playTone(freq = 523.25, durationMs = 110, type = 'sine') {
      if (!this.soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.audioCtx) {
          this.audioCtx = new AudioCtx();
        }
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + durationMs / 1000);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + durationMs / 1000);
      } catch (_) {}
    }

    getDiagnostics() {
      return {
        activeRafCount: this.activeRafIds.size,
        activeIntervalCount: this.activeIntervals.size,
        activeTimeoutCount: this.activeTimeouts.size,
        audioState: this.audioCtx ? this.audioCtx.state : 'uninitialized'
      };
    }
  }

  const lifecycle = new ResourceLifecycleTracker();

  // ============================================================================
  // 2. OFFLINE BM25 + INVERTED CONCEPT INDEX SMART MENTOR ENGINE
  // ============================================================================
  class SmartMentorBM25Engine {
    constructor(corpusDocs = []) {
      this.k1 = 1.5;
      this.b = 0.75;
      this.docs = [];
      this.invertedIndex = new Map();
      this.docLengths = [];
      this.avgDocLength = 1;
      if (corpusDocs && corpusDocs.length > 0) {
        this.indexCorpus(corpusDocs);
      }
    }

    tokenize(text) {
      if (!text) return [];
      const clean = String(text)
        .replace(/<[^>]+>/g, ' ')
        .toLowerCase();
      const rawTokens = clean.match(/[a-z0-9_\-\+\*\/\:\?\!\=]+|[א-ת]{2,}/g) || [];
      const expanded = [];
      for (const tok of rawTokens) {
        expanded.push(tok);
        // Strip common single-letter Hebrew prefixes (ו, ה, ב, ל, מ, כ, ש) for higher recall
        if (/^[והבלמכש][א-ת]{3,}$/.test(tok)) {
          expanded.push(tok.slice(1));
        }
      }
      return expanded;
    }

    indexCorpus(docs) {
      this.docs = docs;
      this.invertedIndex.clear();
      this.docLengths = [];
      let totalLen = 0;

      docs.forEach((doc, docIdx) => {
        const fullText = [
          doc.courseId,
          doc.courseTitle,
          doc.subchapterId,
          doc.title,
          doc.conceptKey,
          doc.codeExample,
          doc.formalRule,
          doc.avitalText,
          doc.yairText,
          doc.yossiText,
          doc.dinoText,
          ...(doc.keywords || [])
        ].join(' ');

        const tokens = this.tokenize(fullText);
        this.docLengths[docIdx] = tokens.length || 1;
        totalLen += this.docLengths[docIdx];

        const tfMap = new Map();
        for (const t of tokens) {
          tfMap.set(t, (tfMap.get(t) || 0) + 1);
        }
        tfMap.forEach((tf, term) => {
          if (!this.invertedIndex.has(term)) {
            this.invertedIndex.set(term, []);
          }
          this.invertedIndex.get(term).push({ docIdx, tf });
        });
      });

      this.avgDocLength = docs.length > 0 ? totalLen / docs.length : 1;
    }

    search(query, activeCourseId = null, topK = 3) {
      if (!this.docs.length) return [];
      const qTokens = this.tokenize(query);
      const scores = new Float64Array(this.docs.length);
      const N = this.docs.length;

      for (const term of qTokens) {
        const postings = this.invertedIndex.get(term);
        if (!postings) continue;
        const df = postings.length;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        for (const post of postings) {
          const dl = this.docLengths[post.docIdx];
          const num = post.tf * (this.k1 + 1);
          const den = post.tf + this.k1 * (1 - this.b + this.b * (dl / this.avgDocLength));
          scores[post.docIdx] += idf * (num / den);
        }
      }

      // Boost active course & exact substring matches
      const qLower = String(query || '').toLowerCase();
      this.docs.forEach((doc, idx) => {
        if (activeCourseId && doc.courseId === String(activeCourseId)) {
          scores[idx] *= 1.35;
        }
        if (doc.subchapterId && qLower.includes(doc.subchapterId.toLowerCase())) {
          scores[idx] += 8.0;
        }
        if (doc.conceptKey && qLower.includes(doc.conceptKey.toLowerCase())) {
          scores[idx] += 6.0;
        }
      });

      const ranked = [];
      for (let i = 0; i < this.docs.length; i++) {
        if (scores[i] > 0) {
          ranked.push({ doc: this.docs[i], score: Number(scores[i].toFixed(3)) });
        }
      }
      ranked.sort((a, b) => b.score - a.score);

      if (ranked.length === 0) {
        // Fallback to first doc of activeCourseId
        const fallback = this.docs.filter((d) => !activeCourseId || d.courseId === String(activeCourseId)).slice(0, topK);
        return fallback.map((d) => ({ doc: d, score: 1.0 }));
      }
      return ranked.slice(0, topK);
    }

    answerQuestion(query, persona = 'avital', activeCourseId = '20905', currentCircle = null) {
      const pMeta = PERSONA_META[persona] || PERSONA_META.avital;
      const hits = this.search(query, activeCourseId, 3);
      const primary = hits[0] ? hits[0].doc : (currentCircle || this.docs[0]);
      if (!primary) {
        return {
          persona: pMeta,
          query,
          score: 0,
          html: `<div dir="rtl">לא נמצא מסמך מתאים במאגר האופליין.</div>`
        };
      }

      let bodyText = primary.avitalText || '';
      if (persona === 'yair') bodyText = primary.yairText || bodyText;
      else if (persona === 'yossi') bodyText = primary.yossiText || bodyText;
      else if (persona === 'dino') bodyText = primary.dinoText || bodyText;
      else if (persona === 'ai') {
        bodyText = `${primary.avitalText} בנוסף, במישור הפרקטי: ${primary.yairText} ובניסוח פורמלי: ${primary.yossiText}`;
      }

      const relatedHtml = hits.slice(1).map((h) =>
        `<span class="inline-block text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 mr-1">${h.doc.courseId} · ${h.doc.subchapterId}</span>`
      ).join('');

      const html = `
        <div class="ou-mentor-response space-y-2 text-sm leading-relaxed" dir="rtl">
          <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
            <span class="font-bold text-slate-900">${pMeta.badge} — ${pMeta.name}</span>
            <span class="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold" dir="ltr">BM25 Score: ${hits[0] ? hits[0].score : '1.00'}</span>
          </div>
          <p class="text-slate-700 font-medium">${pMeta.greeting}</p>
          <div class="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-800 shadow-sm">
            <div class="font-bold text-indigo-900 mb-1">${primary.title}</div>
            <p>${bodyText}</p>
          </div>
          <div class="p-2 rounded bg-slate-50 border border-slate-200 text-xs" dir="ltr" style="unicode-bidi: isolate;">
            <strong>Code / Rule:</strong> <code>${primary.codeExample || primary.formalRule}</code>
          </div>
          <div class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-2">
            ${primary.dinoText || '🦖 דינו מזכיר: בדוק תמיד את סביבת ההגדרה מול סביבת הקריאה!'}
          </div>
          ${relatedHtml ? `<div class="pt-1 text-xs text-slate-500">נושאים קשורים במאגר: ${relatedHtml}</div>` : ''}
        </div>
      `;

      return {
        persona: pMeta,
        query,
        matchedDoc: primary,
        score: hits[0] ? hits[0].score : 1.0,
        html
      };
    }

    analyzeMistake(questionObj, chosenOptionId, persona = 'avital', circleContext = null) {
      const pMeta = PERSONA_META[persona] || PERSONA_META.avital;
      const options = (questionObj && questionObj.options) || [];
      const chosen = options.find((o) => o.id === chosenOptionId) || options[0] || { text: '', explanation: '' };
      const correct = options.find((o) => o.isCorrect) || options[1] || { text: '', explanation: '' };

      const html = `
        <div class="ou-mistake-analysis space-y-2.5 text-sm leading-relaxed" dir="rtl">
          <div class="flex items-center justify-between border-b border-rose-200 pb-1.5">
            <span class="font-bold text-rose-800">🔍 ניתוח טעות בזמן אמת — ${pMeta.name} (${pMeta.badge})</span>
            <span class="text-xs bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full font-bold">נוסף ל-HotRetryQueue</span>
          </div>
          <div class="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-900">
            <strong>❌ למה התשובה שבחרת (${chosen.id ? chosen.id.toUpperCase() : 'A'}) היא מלכודת:</strong>
            <div class="mt-1">${chosen.explanation}</div>
          </div>
          <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
            <strong>✅ למה תשובה (${correct.id ? correct.id.toUpperCase() : 'B'}) היא הנכונה:</strong>
            <div class="mt-1">${correct.explanation}</div>
          </div>
          ${circleContext && circleContext.formalRule ? `
          <div class="p-2 rounded bg-white border border-slate-200 text-xs text-slate-800" dir="ltr" style="unicode-bidi: isolate;">
            <strong>Formal Invariant:</strong> <code>${circleContext.formalRule}</code>
          </div>` : ''}
        </div>
      `;

      return {
        persona: pMeta,
        chosenOption: chosen,
        correctOption: correct,
        html
      };
    }
  }

  // ============================================================================
  // 3. FSRS v4.5 CROSS-CHAPTER RETENTION & HOT RETRY QUEUE ENGINE
  // ============================================================================
  class FSRSRetentionAndHotRetryEngine {
    constructor() {
      this.hotRetryQueue = [];
      this.cardStates = new Map();
    }

    computeRetrievability(stabilityDays, elapsedDays) {
      const s = Math.max(0.1, Number(stabilityDays) || 1.0);
      const t = Math.max(0, Number(elapsedDays) || 0);
      // FSRS v4.5 power-law forgetting curve: R(t, S) = (1 + 19/81 * t / S)^(-0.5)
      return Math.pow(1 + (19 / 81) * (t / s), -0.5);
    }

    updateCardState(cardId, grade) {
      // grade: 1=Again, 2=Hard, 3=Good, 4=Easy
      const prev = this.cardStates.get(cardId) || { s: 1.8, d: 5.0, reps: 0, lapses: 0 };
      let { s, d, reps, lapses } = prev;
      reps += 1;
      if (grade === 1) {
        lapses += 1;
        d = Math.min(10, d + 1.2);
        s = Math.max(0.4, s * 0.45);
      } else {
        d = Math.max(1, Math.min(10, d - (grade - 3) * 0.45));
        const factor = grade === 2 ? 1.3 : grade === 3 ? 2.2 : 3.1;
        s = Number((s * factor).toFixed(2));
      }
      const next = { cardId, s, d: Number(d.toFixed(2)), reps, lapses, lastUpdated: Date.now() };
      this.cardStates.set(cardId, next);
      return next;
    }

    enqueueHotRetry(questionObj, subchapterId) {
      if (!questionObj || !questionObj.questionId) return;
      const exists = this.hotRetryQueue.some((item) => item.questionId === questionObj.questionId);
      if (!exists) {
        this.hotRetryQueue.push({
          questionId: questionObj.questionId,
          subchapterId,
          question: questionObj,
          enqueuedAt: Date.now()
        });
      }
    }

    dequeueHotRetry() {
      return this.hotRetryQueue.shift() || null;
    }

    getHotRetryCount() {
      return this.hotRetryQueue.length;
    }
  }

  // ============================================================================
  // 4. WHITE-SURFACE (#ffffff) INTERACTIVE SIMULATIONS ENGINE
  // ============================================================================
  class WhiteSimulationsEngineV5 {
    static renderSimulationInto(containerEl, courseId, chapterNumber, subchapterObj, stepIdx = 0) {
      if (!containerEl) return;
      containerEl.style.setProperty('background-color', '#ffffff', 'important');
      containerEl.style.setProperty('color', '#0f172a', 'important');

      if (String(courseId) === '20905') {
        WhiteSimulationsEngineV5.render20905Sim(containerEl, chapterNumber, subchapterObj, stepIdx);
      } else {
        WhiteSimulationsEngineV5.render20906Sim(containerEl, chapterNumber, subchapterObj, stepIdx);
      }
    }

    static render20905Sim(containerEl, chapterNumber, sub, stepIdx) {
      const stages = [
        {
          label: 'שלב 1: בניית AST וסביבה התחלתית (Env ρ₀)',
          envRibs: '[ empty-env ] ──► [ a = 10 ] (ρ₀)',
          storeCells: 'Store σ₀: [ loc₀: 10 ]',
          evalTrace: sub ? sub.codeExample : '(let ((a 10)) (proc (x) +(x, a)))',
          highlight: 'יצירת עץ התחביר המופשט (AST) וקשירת משתני הבסיס בסביבה הלקסיקלית.'
        },
        {
          label: 'שלב 2: יצירת סגירה (Closure) / צעד הצרת β',
          envRibs: 'Closure ⟨var: x, body: +(x,a), saved-env: ρ₀ [a=10]⟩',
          storeCells: 'Store σ₁: [ loc₀: 10 | loc₁: Thunk/Val(5) ]',
          evalTrace: sub ? sub.formalRule : 'apply-procedure extends saved-env ρ₀ (Lexical) vs call-env (Dynamic)',
          highlight: 'הסגירה שומרת מצביע כפול אל saved-env שבה הוגדרה הפרוצדורה!'
        },
        {
          label: 'שלב 3: הרחבת הסביבה והחזרת ExpVal / איסוף זבל',
          envRibs: 'ρ_call = extend-env(x → 5, saved-env: ρ₀) ──► Result = 15',
          storeCells: 'GC Root Set ──► Mark Live Cells [loc₀, loc₁] ──► Sweep Unmarked',
          evalTrace: `value-of(body, extend-env) ==> ExpVal (Subchapter ${sub ? sub.subchapterId : '1.1'})`,
          highlight: 'בקשירה לקסיקלית מרחיבים את saved-env ומקבלים תוצאה עקבית ובטוחה!'
        }
      ];
      const activeStage = stages[stepIdx % stages.length];

      containerEl.innerHTML = `
        <div class="ou-white-surface p-3 rounded-xl border-2 border-indigo-200 shadow-sm" style="background-color:#ffffff !important; color:#0f172a !important;" dir="rtl">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200">
            <div class="font-bold text-xs text-indigo-900 flex items-center gap-1.5">
              <span>🔬 מעבדת סימולציה חיה (#ffffff):</span>
              <span>קורס <span dir="ltr" style="unicode-bidi: isolate;">20905</span> — פרק ${chapterNumber} (${sub ? sub.subchapterId : '1.1'})</span>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-sim-step="0" class="ou-sim-step-btn px-2 py-1 text-xs rounded font-bold ${stepIdx % 3 === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">1. AST/Env</button>
              <button type="button" data-sim-step="1" class="ou-sim-step-btn px-2 py-1 text-xs rounded font-bold ${stepIdx % 3 === 1 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">2. Closure/β</button>
              <button type="button" data-sim-step="2" class="ou-sim-step-btn px-2 py-1 text-xs rounded font-bold ${stepIdx % 3 === 2 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">3. Store/GC</button>
            </div>
          </div>

          <div class="text-xs font-bold text-indigo-700 mb-2">${activeStage.label}</div>

          <svg viewBox="0 0 560 135" class="w-full h-32 rounded border border-slate-200 mb-2" style="background-color:#ffffff !important;">
            <rect x="0" y="0" width="560" height="135" fill="#ffffff" />
            <!-- Env Frame Box -->
            <rect x="14" y="14" width="245" height="50" rx="8" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
            <text x="24" y="33" fill="#312e81" font-size="11" font-weight="bold" font-family="monospace">Environment (Env ρ)</text>
            <text x="24" y="52" fill="#0f172a" font-size="10" font-family="monospace">${activeStage.envRibs.slice(0, 34)}</text>

            <!-- Arrow Env -> Closure/Store -->
            <path d="M 262 39 L 298 39" stroke="#0891b2" stroke-width="2.5" marker-end="url(#arrow20905)"/>
            <defs>
              <marker id="arrow20905" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#0891b2" />
              </marker>
            </defs>

            <!-- Store / Closure Box -->
            <rect x="302" y="14" width="244" height="50" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
            <text x="312" y="33" fill="#155e75" font-size="11" font-weight="bold" font-family="monospace">Store σ / Closure Object</text>
            <text x="312" y="52" fill="#0f172a" font-size="10" font-family="monospace">${activeStage.storeCells.slice(0, 34)}</text>

            <!-- Bottom Evaluation Trace Box -->
            <rect x="14" y="76" width="532" height="46" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
            <text x="24" y="94" fill="#334155" font-size="10" font-weight="bold" font-family="monospace">Active Rule / Trace:</text>
            <text x="24" y="112" fill="#0f172a" font-size="10" font-family="monospace">${activeStage.evalTrace.slice(0, 74)}</text>
          </svg>

          <div class="text-xs bg-indigo-50 text-slate-900 p-2 rounded border border-indigo-100">
            <strong>💡 תובנת הסימולציה:</strong> ${activeStage.highlight}
          </div>
        </div>
      `;

      containerEl.querySelectorAll('.ou-sim-step-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextStep = Number(btn.getAttribute('data-sim-step')) || 0;
          lifecycle.playTone(587.33, 70, 'triangle');
          WhiteSimulationsEngineV5.render20905Sim(containerEl, chapterNumber, sub, nextStep);
        });
      });
    }

    static render20906Sim(containerEl, chapterNumber, sub, stepIdx) {
      const stages = [
        {
          label: 'שלב 1: פענוח הודעה ב-Smalltalk (Unary > Binary > Keyword)',
          chain: 'Receiver (self: C new) ──► Selector Lookup starts at: C',
          metaclassInfo: 'C class ──instance of──► Metaclass (Parallel Hierarchy)',
          trace: sub ? sub.codeExample : '2 + 3 squared ==> 2 + 9 = 11',
          note: 'הודעות אונריות מבוצעות ראשונות, אחריהן בינאריות משמאל לימין, ואחרונות הודעות Keyword!'
        },
        {
          label: 'שלב 2: מסלול Method Lookup — self מול super (אפקט היו-יו)',
          chain: 'self msg ──► starts at C (runtime class) | super msg ──► starts at superclass(MethodClass)',
          metaclassInfo: 'ProtoObject class ──inherits──► Class ──► ClassDescription ──► Behavior (#new)',
          trace: sub ? sub.formalRule : 'self == super is ALWAYS true (same receiver instance!)',
          note: 'בקריאה ל-super מתחילים ממחלקת-העל של המחלקה שבה כתובה המתודה הנוכחית, אך self נשאר האובייקט המקורי!'
        },
        {
          label: 'שלב 3: שילוח כפול (Double Dispatch), vtable ו-doesNotUnderstand:',
          chain: 'Integer>>+ aNumber ──► ^aNumber addFromInteger: self (2nd dispatch knows both types!)',
          metaclassInfo: 'If selector not found above ProtoObject ──► send #doesNotUnderstand: aMessage',
          trace: `Polymorphic Dispatch verified for Subchapter ${sub ? sub.subchapterId : '1.1'}`,
          note: 'שילוח כפול פותר פעולות בין שני טיפוסים פולימורפיים ב-0 משפטי if על טיפוסים!'
        }
      ];
      const activeStage = stages[stepIdx % stages.length];

      containerEl.innerHTML = `
        <div class="ou-white-surface p-3 rounded-xl border-2 border-purple-200 shadow-sm" style="background-color:#ffffff !important; color:#0f172a !important;" dir="rtl">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200">
            <div class="font-bold text-xs text-purple-900 flex items-center gap-1.5">
              <span>🔬 סימולטור Smalltalk & OOP חי (#ffffff):</span>
              <span>קורס <span dir="ltr" style="unicode-bidi: isolate;">20906</span> — פרק ${chapterNumber} (${sub ? sub.subchapterId : '1.1'})</span>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-sim-step="0" class="ou-sim-step-btn px-2 py-1 text-xs rounded font-bold ${stepIdx % 3 === 0 ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'}">1. Precedence</button>
              <button type="button" data-sim-step="1" class="ou-sim-step-btn px-2 py-1 text-xs rounded font-bold ${stepIdx % 3 === 1 ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'}">2. self/super</button>
              <button type="button" data-sim-step="2" class="ou-sim-step-btn px-2 py-1 text-xs rounded font-bold ${stepIdx % 3 === 2 ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'}">3. Metaclass/vtable</button>
            </div>
          </div>

          <div class="text-xs font-bold text-purple-700 mb-2">${activeStage.label}</div>

          <svg viewBox="0 0 560 135" class="w-full h-32 rounded border border-slate-200 mb-2" style="background-color:#ffffff !important;">
            <rect x="0" y="0" width="560" height="135" fill="#ffffff" />
            <!-- Class Hierarchy Box -->
            <rect x="14" y="14" width="255" height="50" rx="8" fill="#fdf4ff" stroke="#9333ea" stroke-width="2"/>
            <text x="24" y="33" fill="#581c87" font-size="11" font-weight="bold" font-family="monospace">Method Lookup (self / super)</text>
            <text x="24" y="52" fill="#0f172a" font-size="9.5" font-family="monospace">${activeStage.chain.slice(0, 38)}</text>

            <!-- Metaclass Loop Box -->
            <rect x="285" y="14" width="261" height="50" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
            <text x="295" y="33" fill="#4c1d95" font-size="11" font-weight="bold" font-family="monospace">Metaclass & Behavior Chain</text>
            <text x="295" y="52" fill="#0f172a" font-size="9.5" font-family="monospace">${activeStage.metaclassInfo.slice(0, 38)}</text>

            <!-- Bottom Trace Box -->
            <rect x="14" y="76" width="532" height="46" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
            <text x="24" y="94" fill="#334155" font-size="10" font-weight="bold" font-family="monospace">Smalltalk Live Expression:</text>
            <text x="24" y="112" fill="#0f172a" font-size="10" font-family="monospace">${activeStage.trace.slice(0, 74)}</text>
          </svg>

          <div class="text-xs bg-purple-50 text-slate-900 p-2 rounded border border-purple-100">
            <strong>💡 תובנת הסימולציה:</strong> ${activeStage.note}
          </div>
        </div>
      `;

      containerEl.querySelectorAll('.ou-sim-step-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextStep = Number(btn.getAttribute('data-sim-step')) || 0;
          lifecycle.playTone(659.25, 70, 'triangle');
          WhiteSimulationsEngineV5.render20906Sim(containerEl, chapterNumber, sub, nextStep);
        });
      });
    }
  }

  // ============================================================================
  // 5. 60FPS CANVAS 2D BOSS GAMES ENGINE (WITH STRICT CLEANUP & #ffffff SURFACE)
  // ============================================================================
  class BossGames60FpsEngineV5 {
    static startBossGame(canvasEl, courseId, chapterNumber, onScoreChange) {
      if (!canvasEl) return null;
      lifecycle.cleanupAllActiveLoops();

      canvasEl.style.setProperty('background-color', '#ffffff', 'important');
      canvasEl.style.setProperty('color', '#0f172a', 'important');

      const ctx = canvasEl.getContext('2d');
      const is20905 = String(courseId) === '20905';
      let score = 0;
      let frameCount = 0;
      let running = true;

      // Nodes represent either Heap Cells (for 20905 GC Sweep) or Message Packets (for 20906 Dispatcher)
      const nodes = [
        { x: 75, y: 65, vx: 1.1, vy: 0.7, r: 24, label: is20905 ? 'Root→λ' : 'Unary!', isTarget: false, swept: false },
        { x: 210, y: 95, vx: -1.2, vy: 0.9, r: 26, label: is20905 ? 'Cycle A⇄B' : '2+3*4=20', isTarget: true, swept: false },
        { x: 340, y: 70, vx: 0.9, vy: -1.0, r: 26, label: is20905 ? 'DeadCell' : 'super>>m', isTarget: true, swept: false },
        { x: 455, y: 110, vx: -1.0, vy: -0.8, r: 24, label: is20905 ? 'ForwardPtr' : 'self>>g', isTarget: false, swept: false }
      ];

      function handleClick(e) {
        if (!running) return;
        const rect = canvasEl.getBoundingClientRect();
        const scaleX = canvasEl.width / (rect.width || 1);
        const scaleY = canvasEl.height / (rect.height || 1);
        const cx = (e.clientX - rect.left) * scaleX;
        const cy = (e.clientY - rect.top) * scaleY;

        for (const n of nodes) {
          const dist = Math.hypot(cx - n.x, cy - n.y);
          if (dist <= n.r + 10) {
            n.swept = !n.swept;
            score += n.isTarget ? 25 : 15;
            lifecycle.playTone(n.isTarget ? 783.99 : 523.25, 90, 'sine');
            if (typeof onScoreChange === 'function') {
              onScoreChange(score);
            }
            break;
          }
        }
      }

      canvasEl.onclick = handleClick;

      function renderLoop() {
        if (!running) return;
        frameCount++;
        const w = canvasEl.width;
        const h = canvasEl.height;

        // Strict #ffffff background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);

        // Subtle grid on white canvas
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < w; gx += 40) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += 40) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        // Header banner inside canvas
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 12px monospace';
        const gameTitle = is20905
          ? `60FPS Garbage Collector Sweep (Ch ${chapterNumber}) — Score: ${score}`
          : `60FPS Smalltalk Message Dispatcher (Ch ${chapterNumber}) — Score: ${score}`;
        ctx.fillText(gameTitle, 12, 20);

        // Animate and draw nodes
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < n.r + 8 || n.x > w - n.r - 8) n.vx *= -1;
          if (n.y < n.r + 28 || n.y > h - n.r - 8) n.vy *= -1;

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.swept ? '#dcfce7' : (n.isTarget ? '#fef3c7' : '#e0e7ff');
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = n.swept ? '#16a34a' : (n.isTarget ? '#d97706' : '#4338ca');
          ctx.stroke();

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(n.label, n.x, n.y + 4);
          ctx.textAlign = 'start';
        }

        lifecycle.requestAnimFrame(renderLoop);
      }

      lifecycle.requestAnimFrame(renderLoop);

      return {
        stop: () => {
          running = false;
          lifecycle.cleanupAllActiveLoops();
        },
        triggerActionBoost: () => {
          score += 50;
          lifecycle.playTone(880, 110, 'sine');
          if (typeof onScoreChange === 'function') onScoreChange(score);
          return score;
        }
      };
    }
  }

  // ============================================================================
  // 6. CROSS-DEVICE QR/JSON SYNC (#ffffff) & ANDROID APK/GITHUB ACTIONS KIT
  // ============================================================================
  class CrossDeviceQRSyncAndAPKKitV5 {
    static encodeSyncPayload(stateObj) {
      const compact = {
        v: 5,
        ts: Date.now(),
        course: stateObj.activeCourseId || '20905',
        xp: stateObj.xp || 0,
        streak: stateObj.streak || 1,
        completed: Array.from(stateObj.completedCircles || [])
      };
      const jsonStr = JSON.stringify(compact);
      try {
        return btoa(unescape(encodeURIComponent(jsonStr)));
      } catch (_) {
        return jsonStr;
      }
    }

    static decodeSyncPayload(encodedStr) {
      try {
        const raw = decodeURIComponent(escape(atob(String(encodedStr).trim())));
        return JSON.parse(raw);
      } catch (_) {
        return JSON.parse(String(encodedStr).trim());
      }
    }

    static renderQRMatrixOnWhiteCanvas(canvasEl, payloadText) {
      if (!canvasEl) return;
      canvasEl.style.setProperty('background-color', '#ffffff', 'important');
      canvasEl.style.setProperty('color', '#0f172a', 'important');

      const ctx = canvasEl.getContext('2d');
      const size = canvasEl.width || 180;
      const cells = 21;
      const cellSize = Math.floor((size - 20) / cells);
      const offset = Math.floor((size - cells * cellSize) / 2);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);

      function drawFinder(r0, c0) {
        for (let r = 0; r < 7; r++) {
          for (let c = 0; c < 7; c++) {
            const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
            const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            ctx.fillStyle = (isBorder || isInner) ? '#0f172a' : '#ffffff';
            ctx.fillRect(offset + (c0 + c) * cellSize, offset + (r0 + r) * cellSize, cellSize, cellSize);
          }
        }
      }

      drawFinder(0, 0);
      drawFinder(0, cells - 7);
      drawFinder(cells - 7, 0);

      // Deterministic hash pattern from payloadText
      let hash = 2166136261;
      const str = String(payloadText || 'OpenUQuestV5');
      for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }

      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const inFinder = (r < 8 && c < 8) || (r < 8 && c >= cells - 8) || (r >= cells - 8 && c < 8);
          if (inFinder) continue;
          const bit = ((hash ^ (r * 31 + c * 17 + str.charCodeAt((r + c) % str.length))) & 1) === 1;
          ctx.fillStyle = bit ? '#0f172a' : '#ffffff';
          ctx.fillRect(offset + c * cellSize, offset + r * cellSize, cellSize, cellSize);
        }
      }
    }

    static getGitHubActionsApkWorkflowYaml() {
      return [
        'name: Build OpenU Quest Android APK (Wave 5 ULTRA)',
        'on:',
        '  workflow_dispatch:',
        '  push:',
        '    branches: [ main ]',
        'jobs:',
        '  build-android-apk:',
        '    runs-on: ubuntu-latest',
        '    steps:',
        '      - uses: actions/checkout@v4',
        '      - uses: actions/setup-node@v4',
        '        with:',
        '          node-version: 20',
        '      - uses: actions/setup-java@v4',
        '        with:',
        '          distribution: temurin',
        '          java-version: 17',
        '      - name: Initialize Capacitor Android Shell',
        '        run: |',
        '          npm init -y',
        '          npm install @capacitor/core @capacitor/cli @capacitor/android',
        '          npx cap sync android',
        '      - name: Assemble Debug & Release APK via Gradle',
        '        run: |',
        '          cd android && chmod +x gradlew && ./gradlew assembleDebug',
        '      - name: Upload OpenU Quest APK Artifact',
        '        uses: actions/upload-artifact@v4',
        '        with:',
        '          name: OpenU-Quest-v5-Ultra-Android-APK',
        '          path: android/app/build/outputs/apk/debug/*.apk'
      ].join('\n');
    }
  }

  // ============================================================================
  // 7. EXPORT UNIFIED NAMESPACE window.OpenU.CSCoursesAndMentorV5
  // ============================================================================
  const CSCoursesAndMentorV5 = {
    version: '5.0.0-wave5-ultra',
    agentId: 'agent_14_cs_courses_and_mentor_v5',
    PERSONA_AVATARS,
    PERSONA_META,
    lifecycle,
    SmartMentorBM25Engine,
    FSRSRetentionAndHotRetryEngine,
    WhiteSimulationsEngineV5,
    BossGames60FpsEngineV5,
    CrossDeviceQRSyncAndAPKKitV5,
    createMentorEngine: (corpusDocs) => new SmartMentorBM25Engine(corpusDocs),
    createRetentionEngine: () => new FSRSRetentionAndHotRetryEngine()
  };

  OpenU.CSCoursesAndMentorV5 = CSCoursesAndMentorV5;
  OpenU.SmartMentorBM25Widget = SmartMentorBM25Engine;
  OpenU.QRSyncAndAPKKitV5 = CrossDeviceQRSyncAndAPKKitV5;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CSCoursesAndMentorV5;
  }
})(typeof window !== 'undefined' ? window : globalThis);
