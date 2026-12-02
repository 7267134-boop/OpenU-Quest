/**
 * OpenU Quest v10 — 100 Cinema Masterclass Explainer Videos Engine
 * File: w10_cinema_explainers_100_engine.module.js
 * Namespace: window.OpenU.Wave10.CinemaExplainers100
 * Bridges: window.OpenU.Wave9.MicroVideosFactoryV9 & window.OpenU.EventBus
 *
 * Features:
 * - 60FPS HiDPI #ffffff Canvas 2D Motion Graphics Engine (7 choreographed acts per video)
 * - Specialized kinetic visualizers for all 10 chapters of Course 20594 (Operating Systems)
 * - 5-Character Hebrew Web Speech TTS with CS Pronunciation Lexicon + Karaoke Subtitles
 * - Procedural Web Audio API Cinema Soundscape with 20% Auto-Ducking & Transition SFX
 * - Interactive 7-Scene Timeline Scrubber, Speed (0.75x..1.5x), Auto-Play & End-of-Video Quiz
 * - 100% Offline, 0 external CDNs, zero dynamic code execution, deterministic cleanup
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.OpenU = window.OpenU || {};
    window.OpenU.Wave10 = window.OpenU.Wave10 || {};
    window.OpenU.Wave10.CinemaExplainers100 = api;
    window.OpenU.Wave9 = window.OpenU.Wave9 || {};
    if (!window.OpenU.Wave9.CinemaExplainers100) {
      window.OpenU.Wave9.CinemaExplainers100 = api;
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var VERSION = '10.1.0-cinema-100';

  var CHAR_PROFILES = {
    avital: { nameHe: 'אביטל', roleHe: 'פתיחה ואינטואיציה', color: '#0284c7', bg: '#e0f2fe', rate: 1.00, pitch: 1.12 },
    yair:   { nameHe: 'יאיר', roleHe: 'ארכיטקטורה ודוגמה פתורה', color: '#0d9488', bg: '#ccfbf1', rate: 1.02, pitch: 0.94 },
    maayan: { nameHe: 'מעיין', roleHe: 'אנימציית מנגנון חי', color: '#16a34a', bg: '#dcfce7', rate: 1.06, pitch: 1.24 },
    yossi:  { nameHe: 'פרופ׳ יוסי', roleHe: 'מלכודת מבחן באו״פ', color: '#be123c', bg: '#ffe4e6', rate: 0.94, pitch: 0.84 },
    dino:   { nameHe: 'דינו', roleHe: 'עוגן זיכרון ובדיקת הבנה', color: '#7c3aed', bg: '#f3e8ff', rate: 1.05, pitch: 1.18 }
  };

  var PRONUNCIATION_MAP = [
    [/\bMMU\b/g, 'אם אם יו'],
    [/\bTLB\b/g, 'טי אל בי'],
    [/\bPCB\b/g, 'פי סי בי'],
    [/\bCPU\b/g, 'סי פי יו'],
    [/\bRAM\b/g, 'ראם'],
    [/\bDRAM\b/g, 'די ראם'],
    [/\bSSD\b/g, 'אס אס די'],
    [/\bHDD\b/g, 'דיסק קשיח'],
    [/\bDMA\b/g, 'די אם איי'],
    [/\bIRQ\b/g, 'איי אר קיו'],
    [/\bISR\b/g, 'איי אס אר'],
    [/\bPSW\b/g, 'פי אס דאבליו'],
    [/\bVPN\b/g, 'וי פי אן'],
    [/\bPFN\b/g, 'פי אף אן'],
    [/\bPTE\b/g, 'פי טי אי'],
    [/\bEAT\b/g, 'אי איי טי'],
    [/\bULT\b/g, 'יו אל טי'],
    [/\bKLT\b/g, 'קיי אל טי'],
    [/\bTSL\b/g, 'טי אס אל'],
    [/\bFIFO\b/g, 'פיפו'],
    [/\bLRU\b/g, 'אל אר יו'],
    [/\bNRU\b/g, 'אן אר יו'],
    [/\bVFS\b/g, 'וי אף אס'],
    [/\bLFS\b/g, 'אל אף אס'],
    [/\bMBR\b/g, 'אם בי אר'],
    [/\bFAT32\b/g, 'פאט 32'],
    [/\bFAT\b/g, 'פאט'],
    [/\bRAID\b/g, 'רייד'],
    [/\bXOR\b/g, 'קסור'],
    [/\bRAG\b/g, 'אר איי ג׳י'],
    [/\bVT-x\b/g, 'וי טי אקס'],
    [/\bEPT\b/g, 'אי פי טי'],
    [/\bKSM\b/g, 'קיי אס אם'],
    [/\bIOMMU\b/g, 'איי או אם אם יו'],
    [/\bNUMA\b/g, 'נומה'],
    [/\bUMA\b/g, 'יומה'],
    [/\bMESI\b/g, 'מסי'],
    [/\bRCU\b/g, 'אר סי יו'],
    [/\bTTAS\b/g, 'טי טי איי אס'],
    [/\bRPC\b/g, 'אר פי סי'],
    [/\bACL\b/g, 'איי סי אל'],
    [/\bASLR\b/g, 'איי אס אל אר'],
    [/\bROP\b/g, 'אר או פי'],
    [/\bKPTI\b/g, 'קיי פי טי איי'],
    [/\bCFS\b/g, 'סי אף אס'],
    [/\bxv6\b/g, 'אקס וי 6'],
    [/\bInode\b/gi, 'איי נוד'],
    [/\bMutex\b/gi, 'מיוטקס'],
    [/\bPOSIX\b/g, 'פוזיקס'],
    [/\bDVFS\b/g, 'די וי אף אס']
  ];

  function prepareHebrewTTS(text) {
    var out = String(text || '');
    for (var i = 0; i < PRONUNCIATION_MAP.length; i++) {
      out = out.replace(PRONUNCIATION_MAP[i][0], PRONUNCIATION_MAP[i][1]);
    }
    return out;
  }

  function ensureEventBus() {
    if (typeof window !== 'undefined') {
      window.OpenU = window.OpenU || {};
      if (window.OpenU.EventBus) return window.OpenU.EventBus;
    }
    var listeners = Object.create(null);
    var bus = {
      on: function (ev, fn) {
        if (!listeners[ev]) listeners[ev] = new Set();
        listeners[ev].add(fn);
        return function () { if (listeners[ev]) listeners[ev].delete(fn); };
      },
      emit: function (ev, payload) {
        if (listeners[ev]) {
          listeners[ev].forEach(function (fn) {
            try { fn(payload); } catch (_e) {}
          });
        }
      }
    };
    if (typeof window !== 'undefined') window.OpenU.EventBus = bus;
    return bus;
  }

  // ===== Easing & Math Helpers =====
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutCubic(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutBack(t) {
    t = clamp(t, 0, 1);
    var c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  // ===== Procedural Web Audio Cinema Soundscape & SFX =====
  function createAudioStudio() {
    var ctx = null;
    var masterGain = null;
    var padGain = null;
    var padOscs = [];
    var sfxEnabled = true;
    var isDucked = false;

    function init() {
      if (ctx) {
        if (ctx.state === 'suspended') {
          try { ctx.resume(); } catch (_e) {}
        }
        return true;
      }
      var AC = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return false;
      try {
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.value = 0.25;
        masterGain.connect(ctx.destination);
        padGain = ctx.createGain();
        padGain.gain.value = 0.0;
        padGain.connect(masterGain);
        return true;
      } catch (_e) {
        return false;
      }
    }

    function startAmbient() {
      if (!sfxEnabled || !init()) return;
      if (padOscs.length > 0) return;
      var freqs = [174.61, 220.0, 261.63, 329.63]; // Fmaj7 warm ambient
      var now = ctx.currentTime;
      for (var i = 0; i < freqs.length; i++) {
        try {
          var osc = ctx.createOscillator();
          var g = ctx.createGain();
          osc.type = i % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.value = freqs[i];
          g.gain.value = i === 0 ? 0.14 : 0.06;
          osc.connect(g);
          g.connect(padGain);
          osc.start(now);
          padOscs.push(osc);
        } catch (_e) {}
      }
      try {
        padGain.gain.cancelScheduledValues(now);
        padGain.gain.setTargetAtTime(isDucked ? 0.06 : 0.28, now, 0.25);
      } catch (_e) {}
    }

    function stopAmbient() {
      if (!ctx) return;
      var now = ctx.currentTime;
      try {
        padGain.gain.cancelScheduledValues(now);
        padGain.gain.setTargetAtTime(0.0, now, 0.15);
      } catch (_e) {}
      setTimeout(function () {
        for (var i = 0; i < padOscs.length; i++) {
          try { padOscs[i].stop(); padOscs[i].disconnect(); } catch (_e) {}
        }
        padOscs = [];
      }, 300);
    }

    function setDucking(duck) {
      isDucked = !!duck;
      if (!ctx || !padGain || !sfxEnabled) return;
      try {
        padGain.gain.setTargetAtTime(isDucked ? 0.06 : 0.28, ctx.currentTime, 0.18);
      } catch (_e) {}
    }

    function playSfx(kind) {
      if (!sfxEnabled || !init()) return;
      var now = ctx.currentTime;
      var notesMap = {
        whoosh_in: [392.0, 523.25],
        build_chime: [440.0, 554.37, 659.25],
        pulse_flow: [523.25, 659.25],
        state_shift: [587.33, 739.99],
        calc_ding: [659.25, 783.99, 1046.5],
        trap_alert: [349.23, 311.13],
        fanfare_win: [523.25, 659.25, 783.99, 1046.5],
        correct: [587.33, 880.0],
        wrong: [261.63, 233.08]
      };
      var notes = notesMap[kind] || [523.25];
      for (var i = 0; i < notes.length; i++) {
        try {
          var osc = ctx.createOscillator();
          var g = ctx.createGain();
          osc.type = kind === 'trap_alert' ? 'sawtooth' : 'sine';
          osc.frequency.value = notes[i];
          var t0 = now + i * 0.075;
          g.gain.setValueAtTime(0.001, t0);
          g.gain.exponentialRampToValueAtTime(kind === 'trap_alert' ? 0.12 : 0.22, t0 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
          osc.connect(g);
          g.connect(masterGain);
          osc.start(t0);
          osc.stop(t0 + 0.30);
        } catch (_e) {}
      }
    }

    return {
      setEnabled: function (v) {
        sfxEnabled = !!v;
        if (!sfxEnabled) stopAmbient();
      },
      isEnabled: function () { return sfxEnabled; },
      startAmbient: startAmbient,
      stopAmbient: stopAmbient,
      setDucking: setDucking,
      playSfx: playSfx,
      destroy: function () {
        stopAmbient();
        if (ctx) { try { ctx.close(); } catch (_e) {} ctx = null; }
      }
    };
  }

  // ===== Hebrew Web Speech TTS Controller =====
  function createSpeechController(audioStudio, bus) {
    var enabled = true;
    var rateMult = 1.0;
    var heVoice = null;

    function pickHebrewVoice() {
      if (typeof window === 'undefined' || !window.speechSynthesis) return null;
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        var lang = String(voices[i].lang || '').toLowerCase();
        if (lang.indexOf('he') === 0 || lang.indexOf('iw') === 0) return voices[i];
      }
      return null;
    }

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      heVoice = pickHebrewVoice();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = function () { heVoice = pickHebrewVoice(); };
      }
    }

    function stop() {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (_e) {}
      }
      audioStudio.setDucking(false);
    }

    function speak(charId, text, onEnd) {
      stop();
      if (!enabled || typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
        return false;
      }
      try {
        var prof = CHAR_PROFILES[charId] || CHAR_PROFILES.avital;
        var utter = new SpeechSynthesisUtterance(prepareHebrewTTS(text));
        utter.lang = 'he-IL';
        if (!heVoice) heVoice = pickHebrewVoice();
        if (heVoice) utter.voice = heVoice;
        utter.rate = clamp(prof.rate * rateMult, 0.65, 1.75);
        utter.pitch = prof.pitch;
        utter.onstart = function () {
          audioStudio.setDucking(true);
          bus.emit('voice:speakStart', { character: charId });
        };
        utter.onend = function () {
          audioStudio.setDucking(false);
          bus.emit('voice:speakEnd', { character: charId });
          if (typeof onEnd === 'function') onEnd();
        };
        utter.onerror = function () {
          audioStudio.setDucking(false);
        };
        window.speechSynthesis.speak(utter);
        return true;
      } catch (_e) {
        return false;
      }
    }

    return {
      setEnabled: function (v) { enabled = !!v; if (!enabled) stop(); },
      isEnabled: function () { return enabled; },
      setRate: function (r) { rateMult = clamp(Number(r) || 1.0, 0.75, 1.5); },
      speak: speak,
      stop: stop
    };
  }

  // ===== Canvas Drawing Primitives (Crisp #ffffff HD Cinema Stage) =====
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCard(ctx, x, y, w, h, r, fill, stroke, lw, shadow) {
    ctx.save();
    if (shadow) {
      ctx.shadowColor = 'rgba(15, 23, 42, 0.09)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
    }
    roundRect(ctx, x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    ctx.shadowColor = 'transparent';
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw, dashed, animPhase) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 3;
    ctx.lineCap = 'round';
    if (dashed) {
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -(animPhase || 0) * 28;
    }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var hl = 11;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.42), y2 - hl * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.42), y2 - hl * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPacket(ctx, x1, y1, x2, y2, p, color, label) {
    var t = clamp(p, 0, 1);
    var px = lerp(x1, x2, t);
    var py = lerp(y1, y2, t);
    ctx.save();
    // Comet trail
    for (var k = 4; k >= 1; k--) {
      var tp = clamp(t - k * 0.035, 0, 1);
      ctx.beginPath();
      ctx.arc(lerp(x1, x2, tp), lerp(y1, y2, tp), 9 - k * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.14 * (5 - k) / 4;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    if (label) {
      ctx.font = '800 11px system-ui, sans-serif';
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(label, px, py - 15);
    }
    ctx.restore();
  }

  function drawWrappedText(ctx, text, x, y, maxW, lineH, align) {
    ctx.save();
    ctx.textAlign = align || 'right';
    var words = String(text || '').split(' ');
    var line = '';
    var cy = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, cy);
        line = words[i];
        cy += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, cy);
    ctx.restore();
    return cy + lineH;
  }

  // ===== 10 Rich Chapter Kinetic Visualizers (Used in Acts 2, 3 & 4) =====
  function drawChapterMechanism(ctx, W, H, video, sceneIdx, prog, gTime) {
    var ch = video.chapter || 1;
    var acc = video.accentColor || '#0284c7';
    var sd = video.stageData || {};
    var pulse = 0.5 + 0.5 * Math.sin(gTime * 4.5);
    var stageY = 86;
    var stageH = H - 140;

    if (ch === 1) {
      // Chapter 1: Dual-Mode / Pipeline / Syscall / CPU Utilization Curve
      if (video.visualizer === 'cpu_util_curve') {
        drawCard(ctx, 52, stageY, W - 104, stageH, 20, '#f8fafc', '#cbd5e1', 2, true);
        var ox = 130, oy = stageY + stageH - 58, gw = W - 260, gh = stageH - 115;
        drawArrow(ctx, ox, oy, ox + gw, oy, '#334155', 2.5);
        drawArrow(ctx, ox, oy, ox, oy - gh, '#334155', 2.5);
        ctx.font = '800 14px system-ui, sans-serif';
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.fillText('מספר תהליכים בזיכרון (n)', ox + gw / 2, oy + 36);
        ctx.fillText('ניצולת מעבד (1 - p^n)', ox + 65, oy - gh - 12);
        var pVal = sd.pVal || 0.8;
        ctx.beginPath();
        var maxDrawN = Math.max(1, Math.min(10, Math.floor(1 + prog * 10)));
        for (var n = 0; n <= 10; n++) {
          var u = 1 - Math.pow(pVal, n);
          var cx = ox + (n / 10) * (gw - 25);
          var cy = oy - u * (gh - 20);
          if (n === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
        }
        ctx.strokeStyle = acc;
        ctx.lineWidth = 4.5;
        ctx.stroke();
        // Animated traveling point
        var curN = 1 + (gTime * 1.4) % 9;
        var curU = 1 - Math.pow(pVal, curN);
        var px = ox + (curN / 10) * (gw - 25);
        var py = oy - curU * (gh - 20);
        ctx.beginPath();
        ctx.arc(px, py, 10 + pulse * 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();
        drawCard(ctx, px - 72, py - 54, 144, 36, 10, '#0f172a', acc, 2, true);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 13px system-ui, sans-serif';
        ctx.fillText('n=' + curN.toFixed(1) + '  |  U=' + Math.round(curU * 100) + '%', px, py - 31);
      } else {
        // User Mode <-> TRAP Gate <-> Kernel Mode + Pipeline
        drawCard(ctx, 48, stageY + 12, 310, stageH - 24, 22, '#f0f9ff', '#0284c7', 3, true);
        drawCard(ctx, W - 358, stageY + 12, 310, stageH - 24, 22, '#eef2ff', '#4f46e5', 3, true);
        ctx.font = '900 18px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0369a1';
        ctx.fillText('מצב משתמש (User Mode = 1)', 203, stageY + 46);
        ctx.fillStyle = '#3730a3';
        ctx.fillText('מצב גרעין (Kernel Mode = 0)', W - 203, stageY + 46);

        var leftItems = (sd.layers && sd.layers.slice(0, 3)) || ['תוכנית C / תהליך', 'ספריית libc', 'מחסנית משתמש (SP)'];
        var rightItems = (sd.steps && sd.steps.slice(0, 3)) || ['טבלת שיגור (IVT/Syscall)', 'שגרת גרעין (ISR/Handler)', 'בקר חומרה / ALU'];
        for (var i = 0; i < 3; i++) {
          var by = stageY + 74 + i * 84;
          var sc = easeOutBack(clamp(prog * 3 - i * 0.25, 0, 1));
          ctx.save();
          ctx.translate(203, by + 30);
          ctx.scale(sc, sc);
          drawCard(ctx, -125, -30, 250, 60, 14, '#ffffff', i === (Math.floor(gTime) % 3) ? '#0284c7' : '#bae6fd', 2.5, true);
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 13px system-ui, sans-serif';
          ctx.fillText(String(leftItems[i] || ''), 0, 5);
          ctx.restore();

          ctx.save();
          ctx.translate(W - 203, by + 30);
          ctx.scale(sc, sc);
          drawCard(ctx, -125, -30, 250, 60, 14, '#ffffff', i === (Math.floor(gTime + 1) % 3) ? '#4f46e5' : '#c7d2fe', 2.5, true);
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 13px system-ui, sans-serif';
          ctx.fillText(String(rightItems[i] || ''), 0, 5);
          ctx.restore();
        }
        // Center TRAP / SYSCALL Gate
        var gx = W / 2, gy = stageY + stageH / 2;
        drawCard(ctx, gx - 68, gy - 54, 136, 108, 20, '#fef3c7', '#d97706', 3.5, true);
        ctx.fillStyle = '#92400e';
        ctx.font = '900 17px system-ui, sans-serif';
        ctx.fillText('שער חומרה', gx, gy - 14);
        ctx.font = '900 20px monospace';
        ctx.fillStyle = '#b45309';
        ctx.fillText('TRAP / IRQ', gx, gy + 16);
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillStyle = '#78350f';
        ctx.fillText('PSW: 1 ⇄ 0', gx, gy + 38);

        drawArrow(ctx, 358, gy - 26, gx - 70, gy - 26, '#0284c7', 3.5, true, gTime);
        drawArrow(ctx, gx + 70, gy - 26, W - 358, gy - 26, '#4f46e5', 3.5, true, gTime);
        drawArrow(ctx, W - 358, gy + 26, gx + 70, gy + 26, '#16a34a', 3.5, true, gTime);
        drawArrow(ctx, gx - 70, gy + 26, 358, gy + 26, '#16a34a', 3.5, true, gTime);
        drawPacket(ctx, 358, gy - 26, W - 358, gy - 26, (gTime * 0.45) % 1, '#e11d48', 'SYSCALL');
        drawPacket(ctx, W - 358, gy + 26, 358, gy + 26, ((gTime * 0.45) + 0.5) % 1, '#16a34a', 'IRET');
      }
    } else if (ch === 2) {
      // Chapter 2: Process State Machine / Gantt / Semaphores / Philosophers
      if (video.visualizer === 'cpu_scheduler_gantt') {
        drawCard(ctx, 48, stageY + 10, W - 96, stageH - 20, 20, '#f8fafc', '#cbd5e1', 2, true);
        ctx.font = '900 17px system-ui, sans-serif';
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.fillText('תרשים גאנט חי — השוואת תזמון מעבד בזמן אמת', W / 2, stageY + 42);
        var bars1 = [
          { lbl: 'P1 (0-8)', w: 0.57, col: '#0284c7' },
          { lbl: 'P2 (8-12)', w: 0.285, col: '#16a34a' },
          { lbl: 'P3 (12-14)', w: 0.145, col: '#f59e0b' }
        ];
        var bars2 = [
          { lbl: 'P1', w: 0.07, col: '#0284c7' },
          { lbl: 'P2', w: 0.07, col: '#16a34a' },
          { lbl: 'P3 (2-4)', w: 0.145, col: '#f59e0b' },
          { lbl: 'P2 (4-7)', w: 0.215, col: '#16a34a' },
          { lbl: 'P1 (7-14)', w: 0.50, col: '#0284c7' }
        ];
        var totalW = W - 180;
        var drawRow = function (title, bars, ry, reveal) {
          ctx.fillStyle = '#334155';
          ctx.font = '800 14px system-ui, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(title, W - 90, ry - 12);
          var cx = 90;
          var clipW = totalW * easeOutCubic(reveal);
          ctx.save();
          ctx.beginPath();
          ctx.rect(90, ry, clipW, 64);
          ctx.clip();
          for (var b = 0; b < bars.length; b++) {
            var bw = bars[b].w * totalW;
            drawCard(ctx, cx + 2, ry, bw - 4, 62, 10, bars[b].col, '#ffffff', 2);
            ctx.fillStyle = '#ffffff';
            ctx.font = '800 13px system-ui, sans-serif';
            ctx.textAlign = 'center';
            if (bw > 44) ctx.fillText(bars[b].lbl, cx + bw / 2, ry + 36);
            cx += bw;
          }
          ctx.restore();
          // Moving playhead cursor
          var headX = 90 + ((gTime * 95) % totalW);
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(headX, ry - 6);
          ctx.lineTo(headX, ry + 70);
          ctx.stroke();
        };
        drawRow('FCFS (ממוצע סבב = 10.33)', bars1, stageY + 86, clamp(prog * 1.8, 0, 1));
        drawRow('SRTN מופקע (ממוצע סבב = 7.33 — מהיר ב-30%!)', bars2, stageY + 214, clamp((prog - 0.15) * 1.8, 0, 1));
      } else {
        // Animated 3-State Process / Semaphore Ring
        var nodes = [
          { x: W / 2, y: stageY + 76, lbl: 'Running (רץ)', sub: 'על המעבד כרגע', col: '#16a34a', bg: '#dcfce7' },
          { x: W - 210, y: stageY + stageH - 72, lbl: 'Ready (מוכן)', sub: 'ממתין למתזמן', col: '#0284c7', bg: '#e0f2fe' },
          { x: 210, y: stageY + stageH - 72, lbl: 'Blocked (חסום)', sub: 'ממתין ל-I/O / סמפור', col: '#dc2626', bg: '#fee2e2' }
        ];
        // Arrows
        drawArrow(ctx, nodes[0].x - 78, nodes[0].y + 38, nodes[2].x + 56, nodes[2].y - 44, '#dc2626', 3.5, true, gTime);
        drawArrow(ctx, nodes[2].x + 115, nodes[2].y, nodes[1].x - 115, nodes[1].y, '#0284c7', 3.5, true, gTime);
        drawArrow(ctx, nodes[1].x - 45, nodes[1].y - 46, nodes[0].x + 70, nodes[0].y + 38, '#16a34a', 3.5, true, gTime);
        drawArrow(ctx, nodes[0].x + 92, nodes[0].y + 20, nodes[1].x - 18, nodes[1].y - 52, '#f59e0b', 3, true, gTime);

        var activeN = Math.floor(gTime * 0.9) % 3;
        for (var k = 0; k < 3; k++) {
          var nd = nodes[k];
          var sc2 = k === activeN ? 1.05 + pulse * 0.04 : 1.0;
          ctx.save();
          ctx.translate(nd.x, nd.y);
          ctx.scale(sc2, sc2);
          drawCard(ctx, -112, -44, 224, 88, 22, nd.bg, nd.col, k === activeN ? 4 : 2.5, true);
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 17px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(nd.lbl, 0, -6);
          ctx.fillStyle = '#334155';
          ctx.font = '700 13px system-ui, sans-serif';
          ctx.fillText(nd.sub, 0, 20);
          ctx.restore();
        }
        // Orbiting process token
        var seg = Math.floor(gTime * 0.9) % 3;
        var st = (gTime * 0.9) % 1;
        var fromN = nodes[seg], toN = nodes[(seg + 2) % 3]; // Running -> Blocked -> Ready -> Running
        if (seg === 0) { fromN = nodes[0]; toN = nodes[2]; }
        else if (seg === 1) { fromN = nodes[2]; toN = nodes[1]; }
        else { fromN = nodes[1]; toN = nodes[0]; }
        drawPacket(ctx, fromN.x, fromN.y, toN.x, toN.y, st, '#7c3aed', 'PCB');
      }
    } else if (ch === 3) {
      // Chapter 3: MMU + TLB / Clock Wheel
      if (video.visualizer === 'clock_aging_wheel' || video.visualizer === 'wsclock_thrashing') {
        var cx3 = W / 2, cy3 = stageY + stageH / 2 + 4, R = 134;
        ctx.beginPath();
        ctx.arc(cx3, cy3, R, 0, Math.PI * 2);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 4;
        ctx.stroke();
        var pages = sd.clockPages || [
          { p: 'P0', r: 1, m: 0 }, { p: 'P1', r: 1, m: 1 }, { p: 'P2', r: 0, m: 0 },
          { p: 'P3', r: 1, m: 0 }, { p: 'P4', r: 0, m: 1 }, { p: 'P5', r: 1, m: 0 }
        ];
        var handIdx = Math.floor(gTime * 1.1) % pages.length;
        var handAng = (handIdx / pages.length) * Math.PI * 2 - Math.PI / 2;
        drawArrow(ctx, cx3, cy3, cx3 + Math.cos(handAng) * (R - 44), cy3 + Math.sin(handAng) * (R - 44), '#e11d48', 4.5);
        ctx.beginPath();
        ctx.arc(cx3, cy3, 14, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        for (var j = 0; j < pages.length; j++) {
          var a = (j / pages.length) * Math.PI * 2 - Math.PI / 2;
          var px3 = cx3 + Math.cos(a) * R;
          var py3 = cy3 + Math.sin(a) * R;
          var isCur = j === handIdx;
          var isVictim = isCur && pages[j].r === 0;
          drawCard(ctx, px3 - 48, py3 - 28, 96, 56, 14, isVictim ? '#fee2e2' : (isCur ? '#fef3c7' : '#ffffff'), isVictim ? '#dc2626' : (isCur ? '#d97706' : '#0284c7'), isCur ? 3.5 : 2, true);
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 14px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(pages[j].p, px3, py3 - 4);
          ctx.font = '800 12px monospace';
          ctx.fillStyle = pages[j].r ? '#16a34a' : '#dc2626';
          ctx.fillText('R=' + pages[j].r + ' M=' + pages[j].m, px3, py3 + 16);
        }
      } else {
        // MMU + TLB + Page Table + RAM
        drawCard(ctx, 44, stageY + 54, 210, 120, 18, '#e0f2fe', '#0284c7', 3, true);
        ctx.fillStyle = '#0369a1';
        ctx.font = '900 16px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('כתובת וירטואלית', 149, stageY + 86);
        ctx.font = '900 15px monospace';
        ctx.fillStyle = '#0f172a';
        ctx.fillText('VPN: 0x02 | Off: 04', 149, stageY + 124);

        var isHit = Math.floor(gTime * 0.6) % 2 === 0;
        drawCard(ctx, 326, stageY + 26, 260, 130, 18, isHit ? '#dcfce7' : '#fef3c7', isHit ? '#16a34a' : '#d97706', 3.5, true);
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 17px system-ui, sans-serif';
        ctx.fillText('מטמון TLB (אסוציאטיבי)', 456, stageY + 60);
        ctx.font = '900 15px system-ui, sans-serif';
        ctx.fillStyle = isHit ? '#15803d' : '#b45309';
        ctx.fillText(isHit ? 'TLB HIT! (10ns)' : 'TLB MISS -> טבלת דפים!', 456, stageY + 98);
        ctx.font = '700 12px monospace';
        ctx.fillStyle = '#334155';
        ctx.fillText('VPN 0x02 -> PFN 0x06', 456, stageY + 130);

        drawCard(ctx, 326, stageY + 194, 260, 118, 18, '#f8fafc', '#64748b', 2.5, true);
        ctx.fillStyle = '#334155';
        ctx.font = '900 15px system-ui, sans-serif';
        ctx.fillText('טבלת דפים ב-RAM (PTE)', 456, stageY + 226);
        ctx.font = '800 13px monospace';
        ctx.fillText('[Present=1 | R=1 | M=0 | PFN=6]', 456, stageY + 264);

        drawCard(ctx, W - 260, stageY + 86, 216, 148, 18, '#eef2ff', '#4f46e5', 3, true);
        ctx.fillStyle = '#3730a3';
        ctx.font = '900 16px system-ui, sans-serif';
        ctx.fillText('זיכרון פיזי (RAM)', W - 152, stageY + 122);
        ctx.font = '900 16px monospace';
        ctx.fillStyle = '#0f172a';
        ctx.fillText('PFN: 0x06 | Off: 04', W - 152, stageY + 166);
        ctx.font = '800 12px system-ui, sans-serif';
        ctx.fillStyle = '#4f46e5';
        ctx.fillText('ההיסט מועתק ללא שינוי!', W - 152, stageY + 202);

        drawArrow(ctx, 254, stageY + 100, 324, stageY + 88, '#0284c7', 3.5, true, gTime);
        drawArrow(ctx, 586, stageY + 95, W - 262, stageY + 145, isHit ? '#16a34a' : '#94a3b8', 3.5, true, gTime);
        drawArrow(ctx, 456, stageY + 156, 456, stageY + 192, isHit ? '#94a3b8' : '#d97706', 3, true, gTime);
        drawArrow(ctx, 586, stageY + 250, W - 262, stageY + 190, isHit ? '#94a3b8' : '#4f46e5', 3, true, gTime);
        drawPacket(ctx, 254, stageY + 100, W - 262, stageY + 145, (gTime * 0.55) % 1, isHit ? '#16a34a' : '#d97706', 'ADDR');
      }
    } else if (ch === 4) {
      // Chapter 4: Inode Pointer Tree / Disk Layout / FD Tables
      drawCard(ctx, 46, stageY + 16, 226, stageH - 32, 18, '#ecfdf5', '#059669', 3, true);
      ctx.fillStyle = '#065f46';
      ctx.font = '900 17px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('מבנה Inode / VFS', 159, stageY + 50);
      var rows4 = ['Meta: UID, rwx, Links', 'Direct [0..11] -> 48KB', 'Single Indirect -> 4MB', 'Double Indirect -> 4GB', 'Triple Indirect -> 4TB'];
      for (var r4 = 0; r4 < rows4.length; r4++) {
        var ry4 = stageY + 72 + r4 * 52;
        var act4 = (Math.floor(gTime * 0.9) % rows4.length) === r4;
        drawCard(ctx, 64, ry4, 190, 42, 10, act4 ? '#059669' : '#ffffff', '#10b981', 2);
        ctx.fillStyle = act4 ? '#ffffff' : '#0f172a';
        ctx.font = '800 12px monospace';
        ctx.fillText(rows4[r4], 159, ry4 + 25);
      }
      // Pointer fan-out to indirect blocks & data blocks
      for (var b4 = 0; b4 < 4; b4++) {
        var bx4 = 380, by4 = stageY + 34 + b4 * 78;
        drawCard(ctx, bx4, by4, 180, 56, 12, '#fef3c7', '#d97706', 2.5, true);
        ctx.fillStyle = '#92400e';
        ctx.font = '800 13px system-ui, sans-serif';
        ctx.fillText(b4 === 0 ? 'מצביעים ישירים' : 'בלוק מצביעים רמה ' + b4, bx4 + 90, by4 + 32);
        drawArrow(ctx, 272, stageY + 95 + b4 * 52, bx4 - 2, by4 + 28, '#059669', 3, true, gTime);

        var dx4 = W - 280;
        drawCard(ctx, dx4, by4, 224, 56, 12, '#e0f2fe', '#0284c7', 2.5, true);
        ctx.fillStyle = '#0369a1';
        ctx.font = '800 13px monospace';
        ctx.fillText('Data Block #' + (1024 + b4 * 17) + ' (4KB)', dx4 + 112, by4 + 32);
        drawArrow(ctx, bx4 + 180, by4 + 28, dx4 - 2, by4 + 28, '#d97706', 3, true, gTime);
        if (b4 === (Math.floor(gTime) % 4)) {
          drawPacket(ctx, 272, stageY + 95 + b4 * 52, dx4, by4 + 28, (gTime * 0.8) % 1, '#059669', '4KB');
        }
      }
    } else if (ch === 5) {
      // Chapter 5: Spinning HDD Platter / RAID 5 XOR / DMA
      if (video.visualizer === 'raid5_xor_engine' || video.visualizer === 'raid_0_1_10') {
        var dw = 172, gap = 28, startX = (W - (4 * dw + 3 * gap)) / 2;
        var failedDisk = 1;
        for (var d = 0; d < 4; d++) {
          var dx = startX + d * (dw + gap);
          var isFail = (video.visualizer === 'raid5_xor_engine') && (d === failedDisk) && (sceneIdx >= 2);
          drawCard(ctx, dx, stageY + 14, dw, stageH - 28, 18, isFail ? '#fee2e2' : '#f8fafc', isFail ? '#dc2626' : '#4f46e5', 3, true);
          ctx.fillStyle = isFail ? '#991b1b' : '#1e1b4b';
          ctx.font = '900 16px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('דיסק ' + d + (isFail ? ' ❌' : ' ✓'), dx + dw / 2, stageY + 46);
          for (var s = 0; s < 4; s++) {
            var sy = stageY + 66 + s * 62;
            var isP = (s % 4) === (3 - d);
            drawCard(ctx, dx + 14, sy, dw - 28, 48, 10, isP ? '#fef3c7' : (isFail ? '#fecaca' : '#e0f2fe'), isP ? '#d97706' : '#0284c7', 2);
            ctx.fillStyle = '#0f172a';
            ctx.font = '900 13px monospace';
            ctx.fillText(isP ? 'P' + s + ' (XOR)' : 'D' + s + '.' + d, dx + dw / 2, sy + 29);
          }
        }
        if (video.visualizer === 'raid5_xor_engine') {
          drawPacket(ctx, startX + dw / 2, stageY + 150, startX + 1 * (dw + gap) + dw / 2, stageY + 150, (gTime * 0.7) % 1, '#16a34a', 'XOR שחזור');
        }
      } else {
        // Spinning HDD Platter + Actuator Arm + DMA Bus
        var pcx = 270, pcy = stageY + stageH / 2;
        for (var ring = 128; ring >= 36; ring -= 24) {
          ctx.beginPath();
          ctx.arc(pcx, pcy, ring, 0, Math.PI * 2);
          ctx.fillStyle = ring === 128 ? '#f1f5f9' : '#ffffff';
          ctx.fill();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        // Rotating sector wedge
        var sAng = gTime * 2.2;
        ctx.beginPath();
        ctx.moveTo(pcx, pcy);
        ctx.arc(pcx, pcy, 124, sAng, sAng + 0.55);
        ctx.closePath();
        ctx.fillStyle = 'rgba(2, 132, 199, 0.28)';
        ctx.fill();
        // Moving Seek Arm
        var armY = pcy + Math.sin(gTime * 1.9) * 58;
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pcx + 155, pcy + 95);
        ctx.lineTo(pcx + 48, armY);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(pcx + 48, armY, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        // DMA & RAM on the right
        drawCard(ctx, 490, stageY + 26, 180, 110, 16, '#fef3c7', '#d97706', 3, true);
        ctx.fillStyle = '#92400e';
        ctx.font = '900 16px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('בקר DMA / I/O', 580, stageY + 68);
        ctx.font = '700 13px monospace';
        ctx.fillText('4096B -> 1 IRQ', 580, stageY + 102);

        drawCard(ctx, W - 230, stageY + 26, 180, stageH - 52, 16, '#eef2ff', '#4f46e5', 3, true);
        ctx.fillStyle = '#3730a3';
        ctx.font = '900 17px system-ui, sans-serif';
        ctx.fillText('זיכרון RAM', W - 140, stageY + 72);
        ctx.font = '800 13px monospace';
        ctx.fillText('Buffer Cache', W - 140, stageY + 112);

        drawArrow(ctx, 420, stageY + 80, 488, stageY + 80, '#0284c7', 3.5, true, gTime);
        drawArrow(ctx, 672, stageY + 80, W - 232, stageY + 80, '#16a34a', 3.5, true, gTime);
        drawPacket(ctx, 420, stageY + 80, W - 232, stageY + 80, (gTime * 0.65) % 1, '#16a34a', 'DMA');
      }
    } else if (ch === 6) {
      // Chapter 6: RAG Cycle / Banker's Algorithm Matrix / 4 Coffman Locks
      var rcx = W / 2, rcy = stageY + stageH / 2;
      var p1 = { x: rcx - 210, y: rcy }, p2 = { x: rcx + 210, y: rcy };
      var r1 = { x: rcx, y: rcy - 105 }, r2 = { x: rcx, y: rcy + 105 };
      var isSafe = sceneIdx >= 3;
      var edgeCol = isSafe ? '#16a34a' : '#dc2626';

      drawArrow(ctx, p1.x + 52, p1.y - 26, r1.x - 54, r1.y + 18, edgeCol, 4, true, gTime);
      drawArrow(ctx, r1.x + 54, r1.y + 18, p2.x - 52, p2.y - 26, edgeCol, 4, true, gTime);
      drawArrow(ctx, p2.x - 52, p2.y + 26, r2.x + 54, r2.y - 18, edgeCol, 4, true, gTime);
      if (!isSafe) {
        drawArrow(ctx, r2.x - 54, r2.y - 18, p1.x + 52, p1.y + 26, '#dc2626', 4, true, gTime);
      }

      // Processes (Circles)
      [ { n: p1, t: 'P1', s: 'Need ≤ Work?' }, { n: p2, t: 'P2', s: isSafe ? 'Safe Sequence ✓' : 'Blocked ❌' } ].forEach(function (it) {
        ctx.beginPath();
        ctx.arc(it.n.x, it.n.y, 54, 0, Math.PI * 2);
        ctx.fillStyle = isSafe ? '#dcfce7' : '#fee2e2';
        ctx.fill();
        ctx.strokeStyle = edgeCol;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 20px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(it.t, it.n.x, it.n.y - 2);
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText(it.s, it.n.x, it.n.y + 20);
      });
      // Resources (Rectangles)
      [ { n: r1, t: 'משאב R1' }, { n: r2, t: 'משאב R2' } ].forEach(function (it) {
        drawCard(ctx, it.n.x - 66, it.n.y - 34, 132, 68, 12, '#fef3c7', '#d97706', 3, true);
        ctx.fillStyle = '#92400e';
        ctx.font = '900 15px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(it.t, it.n.x, it.n.y + 5);
      });
      // Center status badge
      drawCard(ctx, rcx - 95, rcy - 26, 190, 52, 26, isSafe ? '#16a34a' : '#dc2626', '#ffffff', 3, true);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isSafe ? 'SAFE STATE ✓' : 'DEADLOCK CYCLE!', rcx, rcy + 6);
    } else if (ch === 7) {
      // Chapter 7: VMX Root / Non-Root + EPT / Cloud Migration
      drawCard(ctx, 48, stageY + 12, W - 96, stageH - 24, 24, '#f0f9ff', '#0284c7', 3, true);
      ctx.fillStyle = '#0369a1';
      ctx.font = '900 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('שכבת ההיפרוויזר — VMX Root / EPT / Cloud Host', W / 2, stageY + 42);

      // Two Guest VMs
      var vms = [
        { x: 96, title: 'VM #1 (Linux Guest)', sub: 'GVA -> GPA -> HPA', col: '#16a34a', bg: '#dcfce7' },
        { x: W - 406, title: 'VM #2 (Windows / Cloud)', sub: 'VMX Non-Root + VirtIO', col: '#7c3aed', bg: '#f3e8ff' }
      ];
      for (var v = 0; v < 2; v++) {
        drawCard(ctx, vms[v].x, stageY + 66, 310, 170, 18, vms[v].bg, vms[v].col, 3, true);
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 16px system-ui, sans-serif';
        ctx.fillText(vms[v].title, vms[v].x + 155, stageY + 104);
        ctx.font = '800 13px monospace';
        ctx.fillStyle = vms[v].col;
        ctx.fillText(vms[v].sub, vms[v].x + 155, stageY + 136);
        drawCard(ctx, vms[v].x + 30, stageY + 156, 250, 56, 12, '#ffffff', vms[v].col, 2);
        ctx.fillStyle = '#334155';
        ctx.font = '800 13px system-ui, sans-serif';
        ctx.fillText(v === 0 ? 'Guest Ring 0 / Ring 3' : 'Balloon / Live Migration', vms[v].x + 155, stageY + 189);
      }
      // Bottom Hardware Bar
      drawCard(ctx, 96, stageY + stageH - 86, W - 192, 54, 14, '#0f172a', '#38bdf8', 2.5, true);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '900 15px monospace';
      ctx.fillText('Physical Silicon: Intel VT-x / AMD-V | EPT MMU | SR-IOV + IOMMU', W / 2, stageY + stageH - 54);

      drawArrow(ctx, 251, stageY + 236, 251, stageY + stageH - 88, '#e11d48', 3.5, true, gTime);
      drawArrow(ctx, W - 251, stageY + stageH - 88, W - 251, stageY + 236, '#16a34a', 3.5, true, gTime);
      drawPacket(ctx, 251, stageY + 236, W - 251, stageY + 236, (gTime * 0.5) % 1, '#0284c7', 'VM-Exit / Sync');
    } else if (ch === 8) {
      // Chapter 8: 4-Core MESI Bus Snooping / NUMA / Amdahl
      var cw = 186, cgap = 24, csx = (W - (4 * cw + 3 * cgap)) / 2;
      var mesiStates = [
        { s: 'M', col: '#dc2626', bg: '#fee2e2', lbl: 'Modified' },
        { s: 'E', col: '#0284c7', bg: '#e0f2fe', lbl: 'Exclusive' },
        { s: 'S', col: '#16a34a', bg: '#dcfce7', lbl: 'Shared' },
        { s: 'I', col: '#64748b', bg: '#f1f5f9', lbl: 'Invalid' }
      ];
      var activeCore = Math.floor(gTime * 0.8) % 4;
      for (var c = 0; c < 4; c++) {
        var cx8 = csx + c * (cw + cgap);
        var ms = (c === activeCore) ? mesiStates[0] : mesiStates[3];
        if (Math.floor(gTime * 0.4) % 2 === 0) ms = mesiStates[2];
        drawCard(ctx, cx8, stageY + 14, cw, 168, 18, ms.bg, ms.col, 3, true);
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 16px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ליבה ' + c + ' (Core ' + c + ')', cx8 + cw / 2, stageY + 46);
        drawCard(ctx, cx8 + 24, stageY + 66, cw - 48, 56, 12, '#ffffff', ms.col, 2.5);
        ctx.fillStyle = ms.col;
        ctx.font = '900 22px monospace';
        ctx.fillText(ms.s + ' — ' + ms.lbl, cx8 + cw / 2, stageY + 101);
        ctx.fillStyle = '#334155';
        ctx.font = '700 12px monospace';
        ctx.fillText('L1 Line: 64B', cx8 + cw / 2, stageY + 150);
        drawArrow(ctx, cx8 + cw / 2, stageY + 182, cx8 + cw / 2, stageY + 234, ms.col, 3, true, gTime);
      }
      // Shared Coherence Bus
      drawCard(ctx, csx, stageY + 236, 4 * cw + 3 * cgap, 68, 16, '#0f172a', '#38bdf8', 3, true);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '900 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('אפיק קוהרנטיות משותף (Bus Snooping / Interconnect / RPC)', W / 2, stageY + 276);
      drawPacket(ctx, csx + 20, stageY + 270, csx + 4 * cw + 3 * cgap - 20, stageY + 270, (gTime * 0.7) % 1, '#f59e0b', 'INVALIDATE');
    } else if (ch === 9) {
      // Chapter 9: Stack Buffer Overflow / 3 Defense Walls / Bell-LaPadula
      drawCard(ctx, 52, stageY + 14, 380, stageH - 28, 20, '#fff1f2', '#be123c', 3, true);
      ctx.fillStyle = '#9f1239';
      ctx.font = '900 17px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('מבנה מחסנית / מתחם הגנה', 242, stageY + 46);
      var frames9 = [
        { t: 'Return Address (יעד תקיפה!)', bg: '#fecdd3', c: '#be123c' },
        { t: 'Stack Canary (מגן שלמות 🛡️)', bg: '#fef3c7', c: '#b45309' },
        { t: 'Saved EBP / Frame Ptr', bg: '#e2e8f0', c: '#334155' },
        { t: 'char buf[16] — קלט משתמש', bg: '#e0f2fe', c: '#0369a1' }
      ];
      for (var f9 = 0; f9 < frames9.length; f9++) {
        var fy9 = stageY + 68 + f9 * 64;
        drawCard(ctx, 78, fy9, 328, 52, 12, frames9[f9].bg, frames9[f9].c, 2.5);
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 14px system-ui, sans-serif';
        ctx.fillText(frames9[f9].t, 242, fy9 + 31);
      }
      // Right: 3 Defense Shields
      var shields = [
        { t: '🛡️ Stack Canary / MAC', d: 'תופס דריסה לפני RET', c: '#d97706', bg: '#fef3c7' },
        { t: '🔒 NX / DEP (W^X)', d: 'חוסם הרצת קוד מהמחסנית', c: '#0284c7', bg: '#e0f2fe' },
        { t: '🎲 ASLR / KPTI / Salt', d: 'מערבב כתובות ומונע דליפה', c: '#16a34a', bg: '#dcfce7' }
      ];
      for (var sh = 0; sh < 3; sh++) {
        var sy9 = stageY + 28 + sh * 100;
        drawCard(ctx, W - 440, sy9, 386, 82, 16, shields[sh].bg, shields[sh].c, 3, true);
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 16px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(shields[sh].t, W - 247, sy9 + 34);
        ctx.fillStyle = '#334155';
        ctx.font = '700 13px system-ui, sans-serif';
        ctx.fillText(shields[sh].d, W - 247, sy9 + 60);
      }
      drawArrow(ctx, 434, stageY + 180, W - 444, stageY + 180, '#16a34a', 4, true, gTime);
      drawPacket(ctx, 434, stageY + 180, W - 444, stageY + 180, (gTime * 0.65) % 1, '#be123c', 'CHECK');
    } else {
      // Chapter 10: Linux CFS / OverlayFS / Containers / xv6 / Grand Finale
      if (video.visualizer === 'grand_finale_10ch_journey') {
        var fcx = W / 2, fcy = stageY + stageH / 2;
        ctx.beginPath();
        ctx.arc(fcx, fcy, 138, 0, Math.PI * 2);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 3;
        ctx.stroke();
        drawCard(ctx, fcx - 94, fcy - 44, 188, 88, 22, '#0f172a', '#f59e0b', 4, true);
        ctx.fillStyle = '#fbbf24';
        ctx.font = '900 18px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('cat file.txt', fcx, fcy - 4);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 13px system-ui, sans-serif';
        ctx.fillText('כל 10 הפרקים יחד!', fcx, fcy + 22);
        for (var chI = 0; chI < 10; chI++) {
          var ang = (chI / 10) * Math.PI * 2 - Math.PI / 2 + gTime * 0.25;
          var nx = fcx + Math.cos(ang) * 145;
          var ny = fcy + Math.sin(ang) * 136;
          var isHi = (Math.floor(gTime * 1.4) % 10) === chI;
          ctx.beginPath();
          ctx.arc(nx, ny, isHi ? 28 : 23, 0, Math.PI * 2);
          ctx.fillStyle = isHi ? '#f59e0b' : '#e0f2fe';
          ctx.fill();
          ctx.strokeStyle = isHi ? '#b45309' : '#0284c7';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.fillStyle = isHi ? '#ffffff' : '#0f172a';
          ctx.font = '900 13px system-ui, sans-serif';
          ctx.fillText('פ׳' + (chI + 1), nx, ny + 5);
        }
      } else {
        // Linux / Container / OverlayFS / CFS Layered Engine
        var layers10 = (sd.layers && sd.layers.slice(0, 4)) || (sd.nsList && sd.nsList.slice(0, 4)) || [
          'Merged / Container Space (Namespaces + cgroups)',
          'CFS Red-Black Tree (vruntime השמאלי ביותר)',
          'OverlayFS Copy-up / ext4 Extents / Slab',
          'Linux Kernel (clone / epoll / io_uring)'
        ];
        var cols10 = ['#0284c7', '#16a34a', '#7c3aed', '#0f172a'];
        var bgs10 = ['#e0f2fe', '#dcfce7', '#f3e8ff', '#f1f5f9'];
        for (var l = 0; l < layers10.length; l++) {
          var ly = stageY + 18 + l * 76;
          var isAct10 = (Math.floor(gTime * 1.1) % layers10.length) === l;
          var sc10 = easeOutBack(clamp(prog * 2.5 - l * 0.18, 0, 1));
          ctx.save();
          ctx.translate(W / 2, ly + 30);
          ctx.scale(sc10, sc10);
          drawCard(ctx, -(W - 140) / 2, -30, W - 140, 60, 16, bgs10[l % 4], cols10[l % 4], isAct10 ? 4 : 2.5, true);
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 15px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(String(layers10[l]), 0, 6);
          ctx.restore();
        }
        drawPacket(ctx, 130, stageY + 48, 130, stageY + 280, (gTime * 0.5) % 1, acc, 'FLOW');
      }
    }
  }

  // ===== Master 7-Act Frame Renderer =====
  function renderCinemaFrame(ctx, W, H, video, sceneIdx, sceneProg, gTime) {
    var acc = video.accentColor || '#0284c7';
    var sc = video.scenes[sceneIdx] || video.scenes[0];
    var sd = video.stageData || {};
    var pulse = 0.5 + 0.5 * Math.sin(gTime * 4.0);

    // 1. Strict Pure White #ffffff Surface
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Subtle crisp engineering dot grid
    ctx.fillStyle = '#e2e8f0';
    for (var gx = 28; gx < W; gx += 36) {
      for (var gy = 74; gy < H - 40; gy += 36) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }

    // 2. Top Cinema Header Ribbon
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, 64);
    ctx.fillStyle = acc;
    ctx.fillRect(0, 61, W, 3);

    // Topic Number & Chapter Pill (Right side in RTL)
    drawCard(ctx, W - 186, 13, 166, 38, 19, acc, '#ffffff', 1.5);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('סרטון #' + video.number + ' • פרק ' + video.chapter, W - 103, 37);

    // Video Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 17px system-ui, sans-serif';
    ctx.textAlign = 'right';
    var shortTitle = video.titleHe.length > 52 ? video.titleHe.slice(0, 50) + '…' : video.titleHe;
    ctx.fillText(shortTitle, W - 202, 38);

    // Act Indicator Pill (Left side)
    drawCard(ctx, 20, 13, 195, 38, 19, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.28)', 1.5);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '800 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('מערכה ' + (sceneIdx + 1) + '/7: ' + sc.sceneLabelHe, 117, 37);

    // 3. Act-Specific Cinematic Choreography
    if (sceneIdx === 0) {
      // ACT 1: Dramatic Hook & Concept Constellation
      var ent = easeOutBack(clamp(sceneProg * 2.2, 0, 1));
      ctx.save();
      ctx.translate(W / 2, H / 2 - 12);
      // Orbiting rings
      for (var r = 0; r < 3; r++) {
        ctx.beginPath();
        ctx.arc(0, 0, 120 + r * 52 + pulse * 6, 0, Math.PI * 2);
        ctx.strokeStyle = acc;
        ctx.globalAlpha = 0.14 - r * 0.035;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.scale(ent, ent);
      drawCard(ctx, -350, -108, 700, 216, 28, '#f8fafc', acc, 3.5, true);
      ctx.fillStyle = acc;
      ctx.font = '900 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(video.chapterTitleHe + '  •  תת-פרק ' + video.subchapterId, 0, -64);
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 24px system-ui, sans-serif';
      drawWrappedText(ctx, video.titleHe, 0, -20, 640, 32, 'center');
      ctx.fillStyle = '#475569';
      ctx.font = '700 15.5px system-ui, sans-serif';
      drawWrappedText(ctx, video.subtitleHe.replace(/<[^>]+>/g, ''), 0, 48, 620, 22, 'center');
      ctx.restore();
      // Floating concept tags
      var tags = video.tags || [];
      for (var t = 0; t < Math.min(4, tags.length); t++) {
        var tx = 140 + t * 225;
        var ty = H - 86 + Math.sin(gTime * 2.5 + t) * 5;
        drawCard(ctx, tx - 86, ty - 20, 172, 40, 20, '#ffffff', acc, 2, true);
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 13px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('# ' + tags[t], tx, ty + 5);
      }
    } else if (sceneIdx === 1 || sceneIdx === 2 || sceneIdx === 3) {
      // ACTS 2, 3, 4: Live Kinetic Chapter Mechanism Visualizer
      drawChapterMechanism(ctx, W, H, video, sceneIdx, sceneProg, gTime);
    } else if (sceneIdx === 4) {
      // ACT 5: Step-by-Step Worked Numeric / Code Example Whiteboard
      drawCard(ctx, 56, 86, W - 112, H - 140, 22, '#f8fafc', '#0284c7', 3, true);
      ctx.fillStyle = '#0369a1';
      ctx.font = '900 20px system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('🧮 מעקב חישובי / קוד פתור צעד-אחר-צעד', W - 88, 126);

      var lines = sd.exampleLines || ['דוגמה מספרית מלאה למבחן'];
      for (var li = 0; li < lines.length; li++) {
        var stepT = clamp(sceneProg * (lines.length + 0.6) - li * 0.85, 0, 1);
        if (stepT <= 0.01) continue;
        var ly5 = 152 + li * 74;
        var isActive5 = li === Math.min(lines.length - 1, Math.floor(sceneProg * lines.length));
        ctx.save();
        ctx.globalAlpha = easeOutCubic(stepT);
        drawCard(ctx, 84 + (1 - easeOutCubic(stepT)) * 28, ly5, W - 168, 58, 14, isActive5 ? '#e0f2fe' : '#ffffff', isActive5 ? '#0284c7' : '#cbd5e1', isActive5 ? 3 : 2, true);
        // Step badge
        drawCard(ctx, W - 138, ly5 + 11, 36, 36, 18, '#0284c7', '#ffffff', 2);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 15px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(li + 1), W - 120, ly5 + 34);
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 15px system-ui, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(String(lines[li]), W - 154, ly5 + 34);
        ctx.restore();
      }
    } else if (sceneIdx === 5) {
      // ACT 6: Dramatic Split-Screen OpenU Exam Trap (❌ vs ✅)
      var splitIn = easeOutBack(clamp(sceneProg * 2.0, 0, 1));
      ctx.save();
      ctx.translate(W * 0.74, H / 2 - 4);
      ctx.scale(splitIn, splitIn);
      drawCard(ctx, -206, -165, 412, 330, 24, '#fff1f2', '#dc2626', 3.5, true);
      ctx.fillStyle = '#dc2626';
      ctx.font = '900 22px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('❌ טעות נפוצה במבחן', 0, -110);
      ctx.fillStyle = '#7f1d1d';
      ctx.font = '800 17px system-ui, sans-serif';
      drawWrappedText(ctx, sd.trapWrong || 'הנחה שגויה נפוצה במבחנים', 0, -40, 350, 28, 'center');
      ctx.restore();

      var rightIn = easeOutBack(clamp((sceneProg - 0.18) * 2.0, 0, 1));
      ctx.save();
      ctx.translate(W * 0.26, H / 2 - 4);
      ctx.scale(rightIn, rightIn);
      drawCard(ctx, -206, -165, 412, 330, 24, '#ecfdf5', '#16a34a', 3.5, true);
      ctx.fillStyle = '#15803d';
      ctx.font = '900 22px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✅ האמת המדויקת בקרנל', 0, -110);
      ctx.fillStyle = '#14532d';
      ctx.font = '800 17px system-ui, sans-serif';
      drawWrappedText(ctx, sd.trapRight || 'התנהגות המערכת המדויקת', 0, -40, 350, 28, 'center');
      ctx.restore();
    } else {
      // ACT 7: Golden Memory Anchor & Celebration
      var winIn = easeOutBack(clamp(sceneProg * 2.2, 0, 1));
      ctx.save();
      ctx.translate(W / 2, H / 2 - 10);
      // Celebration orbiting stars
      for (var stI = 0; stI < 8; stI++) {
        var sa = (stI / 8) * Math.PI * 2 + gTime * 0.9;
        var sx = Math.cos(sa) * 355;
        var sy = Math.sin(sa) * 145;
        ctx.fillStyle = stI % 2 === 0 ? '#f59e0b' : '#16a34a';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★', sx, sy);
      }
      ctx.scale(winIn, winIn);
      drawCard(ctx, -340, -126, 680, 252, 28, '#fffbeb', '#f59e0b', 4, true);
      ctx.fillStyle = '#b45309';
      ctx.font = '900 20px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏆 כלל הזהב לזכירה במבחן', 0, -76);
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 20px system-ui, sans-serif';
      drawWrappedText(ctx, sd.anchorRule || video.titleHe, 0, -16, 610, 32, 'center');
      drawCard(ctx, -115, 62, 230, 42, 21, '#16a34a', '#ffffff', 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 15px system-ui, sans-serif';
      ctx.fillText('⚡ מוכנים לבדיקת הבנה (+25 XP)', 0, 88);
      ctx.restore();
    }

    // 4. Bottom Thin Scene Progress Bar inside Stage
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, H - 8, W, 8);
    var totalProg = (sceneIdx + clamp(sceneProg, 0, 1)) / Math.max(1, video.scenes.length);
    ctx.fillStyle = acc;
    ctx.fillRect(W * (1 - totalProg), H - 8, W * totalProg, 8);
  }

  // ===== Character Avatar HTML (Maayan WebP + Crisp SVG Portraits) =====
  function getAvatarHtml(charId, maayanWebp) {
    if (charId === 'maayan' && maayanWebp) {
      return '<img class="c100-avatar-img" src="' + maayanWebp + '" alt="מעיין" />';
    }
    var p = CHAR_PROFILES[charId] || CHAR_PROFILES.avital;
    var emoji = charId === 'avital' ? '👩‍🏫' : (charId === 'yair' ? '👨‍💻' : (charId === 'yossi' ? '🎓' : '🦖'));
    return '<div class="c100-avatar-svg" style="background:' + p.bg + ';border-color:' + p.color + ';color:' + p.color + ';">' + emoji + '</div>';
  }

  // ===== Interactive Player Controller =====
  var loadedBundle = null;

  function loadBundle(bundle) {
    loadedBundle = bundle;
    ensureEventBus().emit('cinema100:bundleLoaded', { count: bundle && bundle.videos ? bundle.videos.length : 0 });
    return loadedBundle;
  }

  function mountPlayer(container, opts) {
    opts = opts || {};
    var bundle = opts.bundle || loadedBundle;
    if (!bundle || !bundle.videos || !bundle.videos.length) {
      container.innerHTML = '<div style="padding:20px;text-align:center;">לא נטענו סרטונים.</div>';
      return { cleanup: function () {} };
    }

    var bus = ensureEventBus();
    var audio = createAudioStudio();
    var speech = createSpeechController(audio, bus);
    var videos = bundle.videos;
    var maayanWebp = bundle.maayanStickerWebp || '';

    var state = {
      videoIndex: Math.max(0, Math.min(videos.length - 1, Number(opts.initialIndex) || 0)),
      sceneIndex: 0,
      playing: false,
      sceneElapsedMs: 0,
      rate: 1.0,
      globalTime: 0,
      rafId: 0,
      lastTs: 0,
      quizAnswered: false,
      autoAdvance: true
    };

    container.innerHTML =
      '<div class="c100-player-shell">' +
        '<div class="c100-stage-wrap" style="background-color:#ffffff!important;color:#0f172a!important;">' +
          '<canvas class="c100-canvas" width="960" height="540" style="background-color:#ffffff!important;"></canvas>' +
          '<div class="c100-overlay-play" data-act="toggle-play" role="button" tabindex="0" aria-label="הפעל סרטון">▶ הפעל סרטון הסבר</div>' +
        '</div>' +
        '<div class="c100-timeline" data-el="timeline"></div>' +
        '<div class="c100-controls">' +
          '<button type="button" class="c100-btn c100-btn-primary" data-act="toggle-play">▶ נגן</button>' +
          '<button type="button" class="c100-btn" data-act="prev-scene">⏮ מערכה קודמת</button>' +
          '<button type="button" class="c100-btn" data-act="next-scene">מערכה הבאה ⏭</button>' +
          '<button type="button" class="c100-btn" data-act="toggle-speech">🗣️ דיבור: פעיל</button>' +
          '<button type="button" class="c100-btn" data-act="toggle-sfx">🎵 שמע: פעיל</button>' +
          '<select class="c100-select" data-act="rate" aria-label="מהירות ניגון">' +
            '<option value="0.75">0.75x</option>' +
            '<option value="1" selected>1.0x</option>' +
            '<option value="1.25">1.25x</option>' +
            '<option value="1.5">1.5x</option>' +
          '</select>' +
          '<span class="c100-time-badge" data-el="time">0:00 / 0:00</span>' +
        '</div>' +
        '<div class="c100-speaker-card" data-el="speaker"></div>' +
        '<div class="c100-quiz-card" data-el="quiz" style="display:none;"></div>' +
      '</div>';

    var canvas = container.querySelector('.c100-canvas');
    var ctx = canvas.getContext('2d');
    var playOverlay = container.querySelector('.c100-overlay-play');
    var timelineEl = container.querySelector('[data-el="timeline"]');
    var speakerEl = container.querySelector('[data-el="speaker"]');
    var quizEl = container.querySelector('[data-el="quiz"]');
    var timeEl = container.querySelector('[data-el="time"]');
    var playBtn = container.querySelector('[data-act="toggle-play"].c100-btn-primary');
    var speechBtn = container.querySelector('[data-act="toggle-speech"]');
    var sfxBtn = container.querySelector('[data-act="toggle-sfx"]');
    var rateSel = container.querySelector('[data-act="rate"]');

    function curVideo() { return videos[state.videoIndex]; }
    function curScene() { return curVideo().scenes[state.sceneIndex]; }

    function fmtSec(ms) {
      var s = Math.max(0, Math.floor(ms / 1000));
      var m = Math.floor(s / 60);
      var r = s % 60;
      return m + ':' + (r < 10 ? '0' : '') + r;
    }

    function renderTimeline() {
      var v = curVideo();
      var html = '';
      for (var i = 0; i < v.scenes.length; i++) {
        var sc = v.scenes[i];
        var cls = 'c100-tl-step' + (i === state.sceneIndex ? ' active' : (i < state.sceneIndex ? ' done' : ''));
        html += '<button type="button" class="' + cls + '" data-jump="' + i + '">' +
          '<span class="c100-tl-num">' + (i + 1) + '</span>' +
          '<span class="c100-tl-lbl">' + sc.sceneLabelHe + '</span>' +
        '</button>';
      }
      timelineEl.innerHTML = html;
    }

    function renderSpeaker(prog) {
      var sc = curScene();
      var prof = CHAR_PROFILES[sc.character] || CHAR_PROFILES.avital;
      var words = sc.captionHe.split(' ');
      var activeWordIdx = Math.min(words.length - 1, Math.floor(clamp(prog, 0, 0.999) * words.length));
      var eqClass = state.playing ? 'c100-eq speaking' : 'c100-eq';
      speakerEl.innerHTML =
        '<div class="c100-speaker-head">' +
          getAvatarHtml(sc.character, maayanWebp) +
          '<div class="c100-speaker-meta">' +
            '<div class="c100-speaker-name" style="color:' + prof.color + ';">' + prof.nameHe + ' <span class="c100-speaker-role">• ' + prof.roleHe + '</span></div>' +
            '<div class="c100-scene-pill">מערכה ' + (state.sceneIndex + 1) + ' מתוך 7 — ' + sc.sceneLabelHe + '</div>' +
          '</div>' +
          '<div class="' + eqClass + '" aria-hidden="true"><span></span><span></span><span></span><span></span></div>' +
        '</div>' +
        '<div class="c100-subtitles">' + sc.captionHtml + '</div>' +
        '<div class="c100-karaoke-bar"><div class="c100-karaoke-fill" style="width:' + Math.round(clamp(prog, 0, 1) * 100) + '%;background:' + prof.color + ';"></div></div>';
      // Update time display
      var v = curVideo();
      var elapsedTotal = sc.startMs + state.sceneElapsedMs;
      timeEl.textContent = fmtSec(elapsedTotal) + ' / ' + fmtSec(v.totalDurationMs);
    }

    function renderQuiz() {
      var v = curVideo();
      var q = v.checkpoint;
      if (!q) { quizEl.style.display = 'none'; return; }
      quizEl.style.display = 'block';
      var html = '<div class="c100-quiz-title">🎯 בדיקת הבנה מהירה (+25 XP)</div>' +
        '<div class="c100-quiz-q">' + q.questionHtml + '</div>' +
        '<div class="c100-quiz-opts">';
      for (var i = 0; i < q.options.length; i++) {
        html += '<button type="button" class="c100-quiz-opt" data-opt="' + i + '">' + q.options[i].textHtml + '</button>';
      }
      html += '</div><div class="c100-quiz-fb" data-el="qfb"></div>';
      quizEl.innerHTML = html;
    }

    function enterScene(idx, speakNow) {
      var v = curVideo();
      state.sceneIndex = clamp(idx, 0, v.scenes.length - 1);
      state.sceneElapsedMs = 0;
      renderTimeline();
      renderSpeaker(0);
      var sc = curScene();
      if (speakNow && state.playing) {
        audio.playSfx(sc.sfx);
        speech.speak(sc.character, sc.ttsText);
      }
      if (state.sceneIndex === v.scenes.length - 1) {
        renderQuiz();
      } else {
        quizEl.style.display = 'none';
      }
      bus.emit('microvideo:step', { clipId: v.clipId, sceneIndex: state.sceneIndex });
    }

    function loadVideoByIndex(idx, autoPlay) {
      speech.stop();
      state.videoIndex = clamp(idx, 0, videos.length - 1);
      state.sceneIndex = 0;
      state.sceneElapsedMs = 0;
      state.quizAnswered = false;
      state.playing = !!autoPlay;
      playOverlay.style.display = state.playing ? 'none' : 'flex';
      playBtn.textContent = state.playing ? '⏸ השהה' : '▶ נגן';
      if (state.playing) audio.startAmbient(); else audio.stopAmbient();
      enterScene(0, state.playing);
      if (typeof opts.onVideoChange === 'function') opts.onVideoChange(curVideo(), state.videoIndex);
    }

    function togglePlay() {
      state.playing = !state.playing;
      playOverlay.style.display = state.playing ? 'none' : 'flex';
      playBtn.textContent = state.playing ? '⏸ השהה' : '▶ נגן';
      if (state.playing) {
        audio.startAmbient();
        var sc = curScene();
        audio.playSfx(sc.sfx);
        speech.speak(sc.character, sc.ttsText);
      } else {
        speech.stop();
        audio.stopAmbient();
      }
    }

    // Event Delegation
    container.addEventListener('click', function (e) {
      var t = e.target.closest('[data-act], [data-jump], [data-opt]');
      if (!t) return;
      if (t.hasAttribute('data-jump')) {
        var j = Number(t.getAttribute('data-jump'));
        enterScene(j, state.playing);
        return;
      }
      if (t.hasAttribute('data-opt')) {
        var oi = Number(t.getAttribute('data-opt'));
        var q = curVideo().checkpoint;
        if (!q || !q.options[oi]) return;
        var opt = q.options[oi];
        var fb = quizEl.querySelector('[data-el="qfb"]');
        var btns = quizEl.querySelectorAll('.c100-quiz-opt');
        for (var b = 0; b < btns.length; b++) {
          btns[b].classList.remove('is-correct', 'is-wrong');
          if (q.options[b].isCorrect) btns[b].classList.add('is-correct');
        }
        if (!opt.isCorrect) t.classList.add('is-wrong');
        audio.playSfx(opt.isCorrect ? 'correct' : 'wrong');
        if (fb) {
          fb.innerHTML = (opt.isCorrect ? '✅ מדויק! +25 XP — ' : '💡 שים לב: ') + opt.explanationHtml;
          fb.className = 'c100-quiz-fb ' + (opt.isCorrect ? 'ok' : 'err');
        }
        if (opt.isCorrect && !state.quizAnswered) {
          state.quizAnswered = true;
          if (typeof opts.onQuizWin === 'function') opts.onQuizWin(curVideo());
        }
        return;
      }
      var act = t.getAttribute('data-act');
      if (act === 'toggle-play') togglePlay();
      else if (act === 'prev-scene') enterScene(state.sceneIndex - 1, state.playing);
      else if (act === 'next-scene') enterScene(state.sceneIndex + 1, state.playing);
      else if (act === 'toggle-speech') {
        var nv = !speech.isEnabled();
        speech.setEnabled(nv);
        speechBtn.textContent = nv ? '🗣️ דיבור: פעיל' : '🔇 דיבור: מושתק';
      } else if (act === 'toggle-sfx') {
        var ns = !audio.isEnabled();
        audio.setEnabled(ns);
        sfxBtn.textContent = ns ? '🎵 שמע: פעיל' : '🔕 שמע: כבוי';
        if (ns && state.playing) audio.startAmbient();
      }
    });

    rateSel.addEventListener('change', function () {
      state.rate = Number(rateSel.value) || 1.0;
      speech.setRate(state.rate);
    });

    // Main 60FPS Animation Loop
    function tick(ts) {
      if (!state.lastTs) state.lastTs = ts;
      var dtMs = Math.min(80, Math.max(0, ts - state.lastTs));
      state.lastTs = ts;

      if (state.playing) {
        state.globalTime += (dtMs / 1000) * state.rate;
        state.sceneElapsedMs += dtMs * state.rate;
        var sc = curScene();
        var dur = Math.max(3000, sc.durationMs);
        var prog = state.sceneElapsedMs / dur;
        // Update karaoke bar smoothly
        var fill = speakerEl.querySelector('.c100-karaoke-fill');
        if (fill) fill.style.width = Math.round(clamp(prog, 0, 1) * 100) + '%';
        var v = curVideo();
        timeEl.textContent = fmtSec(sc.startMs + Math.min(state.sceneElapsedMs, dur)) + ' / ' + fmtSec(v.totalDurationMs);

        if (state.sceneElapsedMs >= dur) {
          if (state.sceneIndex < v.scenes.length - 1) {
            enterScene(state.sceneIndex + 1, true);
          } else {
            state.playing = false;
            playBtn.textContent = '↺ נגן שוב';
            playOverlay.style.display = 'none';
            audio.stopAmbient();
            if (typeof opts.onVideoComplete === 'function') opts.onVideoComplete(v);
          }
        }
      } else {
        // Gentle idle animation on canvas even while paused
        state.globalTime += (dtMs / 1000) * 0.45;
      }

      var curSc = curScene();
      var sProg = clamp(state.sceneElapsedMs / Math.max(1, curSc.durationMs), 0, 1);
      renderCinemaFrame(ctx, canvas.width, canvas.height, curVideo(), state.sceneIndex, state.playing ? sProg : 0.72, state.globalTime);
      state.rafId = requestAnimationFrame(tick);
    }

    loadVideoByIndex(state.videoIndex, false);
    state.rafId = requestAnimationFrame(tick);

    return {
      loadVideoByIndex: loadVideoByIndex,
      togglePlay: togglePlay,
      getState: function () { return { videoIndex: state.videoIndex, sceneIndex: state.sceneIndex, playing: state.playing }; },
      cleanup: function () {
        if (state.rafId) cancelAnimationFrame(state.rafId);
        speech.stop();
        audio.destroy();
      }
    };
  }

  return {
    version: VERSION,
    CHAR_PROFILES: CHAR_PROFILES,
    loadBundle: loadBundle,
    mountPlayer: mountPlayer,
    renderCinemaFrame: renderCinemaFrame
  };
});
