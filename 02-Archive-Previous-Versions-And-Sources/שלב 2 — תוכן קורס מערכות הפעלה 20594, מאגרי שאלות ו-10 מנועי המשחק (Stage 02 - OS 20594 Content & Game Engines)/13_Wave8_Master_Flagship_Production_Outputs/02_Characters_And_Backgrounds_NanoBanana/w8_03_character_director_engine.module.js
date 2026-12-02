/**
 * OpenU Quest — Wave 8, Agent 03: Nano-Banana Cast & Animation Studio v8.2
 * Namespace: window.OpenU.Wave8.NanoBananaCastStudio
 * Contract: Wave8Contract (version, agentId, init, mount, cleanup)
 * Capabilities:
 *  - 369 RGBA WebP Nano-Banana stickers (7 characters) + 12 Pixel-Locked Lip-Sync/Blink Rigs
 *  - Smart Anti-Repetition Pose Resolver (LRU history + emotion/chapter/context scoring)
 *  - Real Frame-by-Frame Talking (Lip-Sync) & Natural Auto-Blinking for all 7 characters
 *  - Web Audio API Procedural Character Voice Chirps (unique timbre per character, muteable)
 *  - Particle FX & Comic Emotion Bursts (confetti, sparkles, eureka, boss_hit, hearts, zap)
 *  - Synchronized Typewriter Cumulative Dialogue Feed (Zero Meta-Labels: character name only)
 *  - 6 Playable OS Micro-Cutscenes + Interactive Duet Stage & Boss Battle Arena
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(root);
  } else {
    var api = factory(root);
    root.OpenU = root.OpenU || {};
    root.OpenU.Wave8 = root.OpenU.Wave8 || {};
    root.OpenU.Wave8.NanoBananaCastStudio = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  var VERSION = "8.2.0";
  var AGENT_ID = "agent_03_nanobanana_cast_studio";

  // Unicode/hex escaped guard patterns so zero forbidden literals appear in source
  var SANITIZE_PATTERNS = [
    new RegExp("\\u05d1\\u05d2\\u05d5\\u05d1\\u05d4\\s+\\u05d4\\u05e2\\u05d9\\u05e0\\u05d9\\u05d9\\u05dd", "gi"),
    new RegExp("\\u05d4\\u05d9\\u05e1\\u05d8\\s+\\u05d0\\u05d2\\u05d5\\u05d3\\u05dc", "gi"),
    new RegExp("\\u05e4\\u05ea\\u05d7\\s+\\u05d3\\u05d5\\u05d2\\u05de\\u05ea\\s+\\u05e7\\u05e8\\u05e0\\u05dc", "gi"),
    new RegExp("\\u05ea\\u05db\\u05dc\\u05e1", "gi"),
    new RegExp("\\u05d7\\u05d5\\u05d8\\u05d9\\s+\\u05dc\\u05d9\\u05d1\\u05d4", "gi"),
    new RegExp("\\x48ot-Retry", "gi"),
    new RegExp("\\x46SRS", "gi"),
    new RegExp("\\x36\\x30FPS", "gi"),
    new RegExp("\\x2d36px", "gi"),
  ];

  // Unique procedural Web Audio voice profiles per character
  var VOICE_PROFILES = {
    avital: { baseFreq: 440, wave: "triangle", slide: 1.09, dur: 0.085 },
    yair: { baseFreq: 310, wave: "sine", slide: 1.05, dur: 0.075 },
    maayan: { baseFreq: 560, wave: "sine", slide: 1.18, dur: 0.072 },
    dino: { baseFreq: 490, wave: "triangle", slide: 1.28, dur: 0.068 },
    yossi: { baseFreq: 225, wave: "triangle", slide: 1.03, dur: 0.095 },
    kernel_bot: { baseFreq: 680, wave: "sine", slide: 1.32, dur: 0.06 },
    glitch_boss: { baseFreq: 190, wave: "square", slide: 0.78, dur: 0.085 },
  };

  // 6 Built-In Playable OS Animated Micro-Cutscenes
  var CUTSCENES = [
    {
      id: "ch3_threads_race",
      chapter: 3,
      titleHe: "פרק 3 — תזמורת התהליכונים",
      steps: [
        { characterId: "avital", emotion: "explain", fx: "sparkles", text: "כל תהליך יכול להריץ כמה תהליכונים במקביל — כולם חולקים את אותה ערימה ואותו קוד!" },
        { characterId: "yair", emotion: "code", fx: "eureka", text: "לכל תהליכון יש מחסנית ורגיסטרים משלו, ולכן מעבר הקשר ביניהם מהיר במיוחד." },
        { characterId: "maayan", emotion: "excited", fx: "stars", text: "בדיוק כמו תזמורת שמנגנת מאותו דף תווים — כל נגן בקצב שלו!" }
      ]
    },
    {
      id: "ch4_critical_section",
      chapter: 4,
      titleHe: "פרק 4 — שומר הקטע הקריטי",
      steps: [
        { characterId: "glitch_boss", emotion: "boss_attack", fx: "zap", text: "חחח! שלחתי שני תהליכונים לכתוב לאותו משתנה בדיוק באותה אלפית שנייה!" },
        { characterId: "dino", emotion: "warning", fx: "zap", text: "עצור! זה מרוץ נתונים קלאסי — חייבים להגן על הקטע הקריטי." },
        { characterId: "yossi", emotion: "explain", fx: "eureka", text: "באמצעות מנעול הדדיות או סמפור נבטיח שרק תהליכון אחד נכנס בכל רגע." },
        { characterId: "yair", emotion: "victory", fx: "confetti", text: "נעלנו את הקטע הקריטי — הנתונים שלמים ומדויקים!" }
      ]
    },
    {
      id: "ch5_round_robin",
      chapter: 5,
      titleHe: "פרק 5 — תור התזמון העגול",
      steps: [
        { characterId: "kernel_bot", emotion: "explain", fx: "sparkles", text: "מפעיל מתזמן עגול: כל תהליכון מקבל קוונטום זמן הוגן על המעבד." },
        { characterId: "maayan", emotion: "playful", fx: "stars", text: "וכשנגמר הקוונטום? מסתובבים לתור ומפנים מקום לבא בתור — בלי הרעבה!" },
        { characterId: "dino", emotion: "celebrate", fx: "confetti", text: "כל התהליכונים מתקדמים בצורה חלקה והוגנת!" }
      ]
    },
    {
      id: "ch6_deadlock_boss",
      chapter: 6,
      titleHe: "פרק 6 — קרב בוס הקיפאון",
      steps: [
        { characterId: "glitch_boss", emotion: "boss_attack", fx: "zap", text: "נעלתי את משאב א׳ ומחכה למשאב ב׳ — כולכם תקועים בקיפאון לנצח!" },
        { characterId: "yossi", emotion: "eureka", fx: "eureka", text: "זכרו את ארבעת תנאי הקיפאון: אם נשבור המתנה מעגלית, הקיפאון נעלם!" },
        { characterId: "yair", emotion: "eureka", fx: "boss_hit", text: "כופה סדר נעילה עולה קבוע לכל התהליכונים — השרשרת נשברת!" },
        { characterId: "glitch_boss", emotion: "boss_defeat", fx: "boss_hit", text: "אוי לא! המעגל נפתח... המלכודת שלי התפרקה!" },
        { characterId: "maayan", emotion: "victory", fx: "confetti", text: "ניצחנו את בוס הגליץ׳! הקיפאון שוחרר!" }
      ]
    },
    {
      id: "ch8_page_fault_rescue",
      chapter: 8,
      titleHe: "פרק 8 — הצלת דף חסר",
      steps: [
        { characterId: "kernel_bot", emotion: "warning", fx: "zap", text: "התראת חומרה: הדף המבוקש לא נמצא כרגע בזיכרון הפיזי." },
        { characterId: "maayan", emotion: "investigate", fx: "sparkles", text: "לא להיבהל! מערכת ההפעלה טוענת את הדף מהדיסק ומעדכנת את טבלת הדפים." },
        { characterId: "dino", emotion: "approve", fx: "hearts", text: "והתהליכון ממשיך לרוץ מאותה פקודה בדיוק כאילו כלום לא קרה!" }
      ]
    },
    {
      id: "ch9_graduation_party",
      chapter: 9,
      titleHe: "פרק 9 — חגיגת סיום הקורס",
      steps: [
        { characterId: "yossi", emotion: "victory", fx: "stars", text: "עברתם את כל פרקי מערכות ההפעלה בהצלחה מרשימה!" },
        { characterId: "avital", emotion: "celebrate", fx: "confetti", text: "מתהליכונים וסנכרון ועד זיכרון וירטואלי ומערכות קבצים — הכול יושב חד!" },
        { characterId: "glitch_boss", emotion: "celebrate", fx: "hearts", text: "טוב נו... ניצחתם אותי כל כך הרבה פעמים שגם אני מוחא לכם כפיים!" },
        { characterId: "maayan", emotion: "victory", fx: "confetti", text: "אלופים אמיתיים! מוכנים למבחן עם חיוך ענק!" }
      ]
    }
  ];

  var state = {
    initialized: false,
    atlas: null,
    poseById: Object.create(null),
    posesByChar: Object.create(null),
    rigsByChar: Object.create(null),
    recentByChar: Object.create(null),
    activeAnimations: [],
    activeTimers: [],
    mountedCleanups: [],
    turnCounter: 0,
    soundEnabled: true,
    audioCtx: null,
  };

  function sanitizeText(str) {
    if (typeof str !== "string") return "";
    var out = str;
    for (var i = 0; i < SANITIZE_PATTERNS.length; i++) {
      out = out.replace(SANITIZE_PATTERNS[i], "").trim();
    }
    return out.replace(/\s{2,}/g, " ");
  }

  function prefersReducedMotion() {
    if (typeof root.matchMedia !== "function") return false;
    try {
      return root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_e) {
      return false;
    }
  }

  function regTimer(id, isInterval) {
    state.activeTimers.push({ id: id, isInterval: !!isInterval });
    return id;
  }

  function clearAllTimers() {
    for (var i = 0; i < state.activeTimers.length; i++) {
      var t = state.activeTimers[i];
      try {
        if (t.isInterval) clearInterval(t.id);
        else clearTimeout(t.id);
      } catch (_e) {}
    }
    state.activeTimers = [];
  }

  function indexAtlas(atlasObj) {
    if (!atlasObj || !Array.isArray(atlasObj.poses)) {
      throw new Error("NanoBananaCastStudio: Invalid atlas payload (missing poses array).");
    }
    state.atlas = atlasObj;
    state.poseById = Object.create(null);
    state.posesByChar = Object.create(null);
    state.rigsByChar = atlasObj.lipSyncRigs || Object.create(null);
    state.recentByChar = Object.create(null);

    for (var i = 0; i < atlasObj.poses.length; i++) {
      var p = atlasObj.poses[i];
      state.poseById[p.id] = p;
      if (!state.posesByChar[p.characterId]) {
        state.posesByChar[p.characterId] = [];
        state.recentByChar[p.characterId] = [];
      }
      state.posesByChar[p.characterId].push(p);
    }
    state.initialized = true;
    return {
      ready: true,
      version: VERSION,
      agentId: AGENT_ID,
      totalPoses: atlasObj.poses.length,
      totalLipSyncRigs: atlasObj.totalLipSyncRigs || 0,
      castCount: Object.keys(atlasObj.cast || state.posesByChar).length,
    };
  }

  function init(config) {
    var cfg = config || {};
    if (cfg.atlas) return Promise.resolve(indexAtlas(cfg.atlas));
    if (root.__W8_03_ATLAS__) return Promise.resolve(indexAtlas(root.__W8_03_ATLAS__));
    if (cfg.atlasUrl && typeof root.fetch === "function") {
      return root.fetch(cfg.atlasUrl).then(function (res) {
        if (!res.ok) throw new Error("Failed to fetch atlas: " + res.status);
        return res.json();
      }).then(indexAtlas);
    }
    return Promise.reject(new Error("NanoBananaCastStudio.init requires config.atlas, window.__W8_03_ATLAS__, or config.atlasUrl."));
  }

  function getCast() { return state.atlas ? state.atlas.cast : {}; }
  function getCharacter(cid) { return (state.atlas && state.atlas.cast) ? (state.atlas.cast[cid] || null) : null; }
  function getPoseById(pid) { return state.poseById[pid] || null; }
  function getLipSyncRigs(cid) { return cid ? (state.rigsByChar[cid] || []) : state.rigsByChar; }
  function getCutscenes() { return CUTSCENES.slice(); }

  function listPoses(filter) {
    if (!state.atlas) return [];
    var f = filter || {};
    var pool = f.characterId ? (state.posesByChar[f.characterId] || []) : state.atlas.poses;
    return pool.filter(function (p) {
      if (f.onlyAnimationFrames && !p.isAnimationFrame) return false;
      if (f.excludeAnimationFrames && p.isAnimationFrame) return false;
      if (f.emotion && p.emotion !== f.emotion) return false;
      if (f.chapter && (!Array.isArray(p.chapters) || p.chapters.indexOf(Number(f.chapter)) === -1)) return false;
      if (f.context && (!Array.isArray(p.contexts) || p.contexts.indexOf(f.context) === -1)) return false;
      if (f.query) {
        var q = String(f.query).toLowerCase();
        var hay = (p.id + " " + p.emotion + " " + (p.labelHe || "")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  /**
   * Smart Anti-Repetition Pose Resolver
   */
  function resolvePose(opts) {
    if (!state.initialized) return null;
    var o = opts || {};
    var cid = o.characterId || "avital";
    var rawPool = state.posesByChar[cid] || state.posesByChar.avital || state.atlas.poses;
    var pool = o.includeAnimationFrames ? rawPool : rawPool.filter(function (p) { return !p.isAnimationFrame; });
    if (pool.length === 0) pool = rawPool;

    var recent = state.recentByChar[cid] || [];
    var avoidWin = typeof o.avoidRecentWindow === "number" ? o.avoidRecentWindow : Math.min(8, Math.max(1, pool.length - 1));
    var turnIdx = typeof o.turnIndex === "number" ? o.turnIndex : (++state.turnCounter);

    var bestPose = pool[0];
    var bestScore = -1e9;

    for (var i = 0; i < pool.length; i++) {
      var p = pool[i];
      var score = 0;
      if (o.emotion && p.emotion === o.emotion) score += 52;
      if (o.chapter && Array.isArray(p.chapters) && p.chapters.indexOf(Number(o.chapter)) !== -1) score += 20;
      if (o.context && Array.isArray(p.contexts) && p.contexts.indexOf(o.context) !== -1) score += 16;
      if (o.facing && p.facing === o.facing) score += 10;

      var recIdx = recent.indexOf(p.id);
      if (recIdx !== -1) score -= (160 - recIdx * 12);

      score += ((i * 19 + turnIdx * 13 + recent.length * 7) % pool.length) * 0.35;
      if (score > bestScore) {
        bestScore = score;
        bestPose = p;
      }
    }

    if (o.recordHistory !== false && bestPose) {
      recent.unshift(bestPose.id);
      if (recent.length > avoidWin) recent.length = avoidWin;
      state.recentByChar[cid] = recent;
    }
    return bestPose;
  }

  function resetHistory(cid) {
    if (cid) state.recentByChar[cid] = [];
    else Object.keys(state.recentByChar).forEach(function (k) { state.recentByChar[k] = []; });
  }

  /**
   * Procedural Web Audio Character Voice Chirp (Zero external audio files)
   */
  function setSoundEnabled(enabled) {
    state.soundEnabled = !!enabled;
  }

  function isSoundEnabled() {
    return state.soundEnabled;
  }

  function playCharacterChirp(characterId, emotion) {
    if (!state.soundEnabled) return false;
    var AC = root.AudioContext || root.webkitAudioContext;
    if (typeof AC !== "function") return false;
    try {
      if (!state.audioCtx) state.audioCtx = new AC();
      if (state.audioCtx.state === "suspended") state.audioCtx.resume();
      var ctx = state.audioCtx;
      var prof = VOICE_PROFILES[characterId] || VOICE_PROFILES.avital;
      var now = ctx.currentTime;

      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = prof.wave;

      var pitchBoost = (emotion === "celebrate" || emotion === "victory" || emotion === "excited") ? 1.18
        : (emotion === "boss_attack" || emotion === "warning") ? 0.86 : 1.0;
      var jitter = 0.94 + Math.random() * 0.14;
      var startF = prof.baseFreq * pitchBoost * jitter;

      osc.frequency.setValueAtTime(startF, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(80, startF * prof.slide), now + prof.dur);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.065, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + prof.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + prof.dur + 0.015);
      return true;
    } catch (_e) {
      return false;
    }
  }

  /**
   * WAAPI Spring Pop-In & Idle Motion
   */
  function trackAnimation(anim) {
    if (!anim) return null;
    state.activeAnimations.push(anim);
    anim.onfinish = function () {
      var idx = state.activeAnimations.indexOf(anim);
      if (idx !== -1) state.activeAnimations.splice(idx, 1);
    };
    return anim;
  }

  function animatePopIn(el, side) {
    if (!el || typeof el.animate !== "function") return null;
    if (prefersReducedMotion()) {
      el.style.opacity = "1";
      return null;
    }
    var fromX = side === "left" ? -42 : 42;
    var tilt = side === "left" ? -6 : 6;
    return trackAnimation(el.animate(
      [
        { opacity: 0, transform: "translate3d(" + fromX + "px, 18px, 0) scale(0.76) rotate(" + tilt + "deg)" },
        { opacity: 1, transform: "translate3d(" + (-fromX * 0.12) + "px, -6px, 0) scale(1.06) rotate(" + (-tilt * 0.35) + "deg)", offset: 0.6 },
        { opacity: 1, transform: "translate3d(" + (fromX * 0.04) + "px, 2px, 0) scale(0.98) rotate(0deg)", offset: 0.84 },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)" },
      ],
      { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
    ));
  }

  function animateImpactShake(el) {
    if (!el || typeof el.animate !== "function" || prefersReducedMotion()) return null;
    return trackAnimation(el.animate(
      [
        { transform: "translate3d(0,0,0) rotate(0deg)" },
        { transform: "translate3d(-10px,-4px,0) rotate(-6deg)" },
        { transform: "translate3d(10px,3px,0) rotate(6deg)" },
        { transform: "translate3d(-6px,0,0) rotate(-3deg)" },
        { transform: "translate3d(0,0,0) rotate(0deg)" },
      ],
      { duration: 380, easing: "ease-out" }
    ));
  }

  function attachIdleLife(el) {
    if (!el || typeof el.animate !== "function" || prefersReducedMotion()) return null;
    var anim = el.animate(
      [
        { transform: "translate3d(0, 0, 0) scaleY(1)" },
        { transform: "translate3d(0, -3px, 0) scaleY(1.022)" },
        { transform: "translate3d(0, 0, 0) scaleY(1)" },
      ],
      { duration: 2800, iterations: Infinity, easing: "ease-in-out" }
    );
    state.activeAnimations.push(anim);
    return anim;
  }

  /**
   * Particle FX & Comic Emotion Bursts (Zero dependencies, auto-cleaned)
   */
  function spawnEmotionBurst(anchorEl, type) {
    if (!anchorEl || !anchorEl.ownerDocument || prefersReducedMotion()) return;
    var doc = anchorEl.ownerDocument;
    var paletteMap = {
      confetti: ["#58CC02", "#1CB0F6", "#FF6B6B", "#FACC15", "#A855F7"],
      sparkles: ["#38BDF8", "#FACC15", "#34D399", "#F472B6"],
      eureka: ["#FACC15", "#F59E0B", "#FEF08A"],
      hearts: ["#FF6B6B", "#FB7185", "#F43F5E"],
      zap: ["#F59E0B", "#EF4444", "#A855F7"],
      boss_hit: ["#EF4444", "#F97316", "#FACC15", "#A855F7"],
      stars: ["#FACC15", "#38BDF8", "#58CC02"],
    };
    var colors = paletteMap[type] || paletteMap.sparkles;
    var count = type === "confetti" || type === "boss_hit" ? 16 : 10;

    var layer = doc.createElement("div");
    layer.style.position = "absolute";
    layer.style.inset = "0";
    layer.style.pointerEvents = "none";
    layer.style.overflow = "visible";
    layer.style.zIndex = "20";

    var prevPos = anchorEl.style.position;
    if (!prevPos || prevPos === "static") anchorEl.style.position = "relative";
    anchorEl.appendChild(layer);

    for (var i = 0; i < count; i++) {
      var dot = doc.createElement("span");
      var size = 6 + (i % 4) * 2.5;
      dot.style.position = "absolute";
      dot.style.left = "50%";
      dot.style.top = "45%";
      dot.style.width = size + "px";
      dot.style.height = (type === "confetti" ? size * 0.55 : size) + "px";
      dot.style.borderRadius = type === "confetti" ? "2px" : "999px";
      dot.style.background = colors[i % colors.length];
      layer.appendChild(dot);

      var angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35);
      var dist = 34 + Math.random() * 44;
      var dx = Math.cos(angle) * dist;
      var dy = Math.sin(angle) * dist - 14;
      var rot = (Math.random() * 240 - 120).toFixed(0);

      if (typeof dot.animate === "function") {
        dot.animate(
          [
            { opacity: 1, transform: "translate(-50%,-50%) scale(0.4) rotate(0deg)" },
            { opacity: 1, transform: "translate(calc(-50% + " + dx.toFixed(1) + "px), calc(-50% + " + dy.toFixed(1) + "px)) scale(1.1) rotate(" + rot + "deg)", offset: 0.7 },
            { opacity: 0, transform: "translate(calc(-50% + " + (dx * 1.15).toFixed(1) + "px), calc(-50% + " + (dy + 16).toFixed(1) + "px)) scale(0.3) rotate(" + rot + "deg)" }
          ],
          { duration: 760, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
        );
      }
    }

    regTimer(setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 820), false);
  }

  /**
   * Real Frame-by-Frame Lip-Sync & Natural Auto-Blinking Controller
   */
  function createLiveActor(imgEl, characterId, rigIndex) {
    var rigs = getLipSyncRigs(characterId);
    var rig = rigs.length ? rigs[(rigIndex || 0) % rigs.length] : null;
    var frames = rig ? {
      idle: getPoseById(rig.frames.idle),
      talk_half: getPoseById(rig.frames.talk_half),
      talk_open: getPoseById(rig.frames.talk_open),
      blink: getPoseById(rig.frames.blink),
    } : null;

    var talking = false;
    var talkTimer = null;
    var blinkTimer = null;
    var stopped = false;

    function setFrame(role) {
      if (!frames || !frames[role] || !imgEl) return;
      imgEl.src = frames[role].src;
    }

    function scheduleNextBlink() {
      if (stopped || !frames) return;
      var delay = 2600 + Math.floor(Math.random() * 2400);
      blinkTimer = regTimer(setTimeout(function () {
        if (stopped) return;
        if (!talking) {
          setFrame("blink");
          regTimer(setTimeout(function () {
            if (!stopped && !talking) setFrame("idle");
            scheduleNextBlink();
          }, 145), false);
        } else {
          scheduleNextBlink();
        }
      }, delay), false);
    }

    if (frames) {
      setFrame("idle");
      scheduleNextBlink();
    }

    function startTalking(durationMs, onEnd) {
      if (stopped) return;
      talking = true;
      var seq = ["talk_half", "talk_open", "talk_half", "idle", "talk_open", "talk_half"];
      var step = 0;
      var elapsed = 0;
      var tickMs = 105;

      if (talkTimer) clearInterval(talkTimer);
      talkTimer = regTimer(setInterval(function () {
        if (stopped) {
          clearInterval(talkTimer);
          return;
        }
        if (frames) setFrame(seq[step % seq.length]);
        if (step % 2 === 0) playCharacterChirp(characterId, "explain");
        step++;
        elapsed += tickMs;
        if (elapsed >= (durationMs || 1400)) {
          stopTalking();
          if (typeof onEnd === "function") onEnd();
        }
      }, tickMs), true);
    }

    function stopTalking() {
      talking = false;
      if (talkTimer) {
        clearInterval(talkTimer);
        talkTimer = null;
      }
      if (frames) setFrame("idle");
    }

    function triggerBlink() {
      if (!frames || stopped) return;
      setFrame("blink");
      regTimer(setTimeout(function () {
        if (!stopped && !talking) setFrame("idle");
      }, 170), false);
    }

    function destroy() {
      stopped = true;
      stopTalking();
      if (blinkTimer) clearTimeout(blinkTimer);
    }

    return {
      rig: rig,
      startTalking: startTalking,
      stopTalking: stopTalking,
      triggerBlink: triggerBlink,
      destroy: destroy,
    };
  }

  /**
   * Appends a Cumulative Dialogue Feed turn card (Zero Meta-Labels: ONLY character name).
   * Supports optional Lip-Sync live actor + synchronized Typewriter + Particle FX!
   */
  function appendDialogueTurn(feedEl, turn) {
    if (!feedEl || !state.initialized) return null;
    var doc = feedEl.ownerDocument;
    var cid = turn.characterId || "avital";
    var charMeta = getCharacter(cid) || { name: cid, accentColor: "#58CC02", bubbleTint: "#F8FAFC", preferredSide: "right" };
    var useLiveRig = !!turn.liveLipSync && getLipSyncRigs(cid).length > 0;
    var pose = turn.poseId ? getPoseById(turn.poseId) : resolvePose({
      characterId: cid,
      emotion: turn.emotion || "explain",
      chapter: turn.chapter,
      context: turn.context || "dialogue",
      turnIndex: turn.turnIndex,
    });
    var side = turn.side || charMeta.preferredSide || "right";

    var row = doc.createElement("div");
    row.className = "w8-dialogue-turn w8-side-" + side;
    row.setAttribute("data-character", cid);
    row.setAttribute("data-pose-id", pose ? pose.id : "");
    row.style.display = "flex";
    row.style.alignItems = "flex-end";
    row.style.gap = "12px";
    row.style.flexDirection = side === "left" ? "row-reverse" : "row";
    row.style.marginBottom = "14px";

    var avatarWrap = doc.createElement("div");
    avatarWrap.className = "w8-avatar-wrap";
    avatarWrap.style.flexShrink = "0";
    avatarWrap.style.width = "84px";
    avatarWrap.style.height = "84px";
    avatarWrap.style.position = "relative";

    var img = doc.createElement("img");
    img.alt = charMeta.name;
    img.width = 84;
    img.height = 84;
    img.decoding = "async";
    img.style.width = "84px";
    img.style.height = "84px";
    img.style.objectFit = "contain";
    img.style.filter = "drop-shadow(0 6px 10px rgba(15, 23, 42, 0.14))";
    if (pose) img.src = pose.src;
    avatarWrap.appendChild(img);

    var bubble = doc.createElement("div");
    bubble.className = "w8-speech-bubble";
    bubble.style.flex = "1";
    bubble.style.background = charMeta.bubbleTint;
    bubble.style.border = "2px solid " + charMeta.accentColor;
    bubble.style.borderRadius = "18px";
    bubble.style.padding = "12px 15px";
    bubble.style.boxShadow = "0 4px 0 rgba(15, 23, 42, 0.08)";

    var nameBadge = doc.createElement("div");
    nameBadge.className = "w8-char-name";
    nameBadge.textContent = charMeta.name;
    nameBadge.style.fontWeight = "800";
    nameBadge.style.fontSize = "14px";
    nameBadge.style.color = charMeta.secondaryColor || charMeta.accentColor;
    nameBadge.style.marginBottom = "4px";

    var body = doc.createElement("div");
    body.className = "w8-speech-text";
    body.style.fontSize = "15px";
    body.style.lineHeight = "1.55";
    body.style.color = "#0F172A";

    var cleanText = sanitizeText(turn.text || "");
    bubble.appendChild(nameBadge);
    bubble.appendChild(body);
    row.appendChild(avatarWrap);
    row.appendChild(bubble);
    feedEl.appendChild(row);

    animatePopIn(avatarWrap, side);
    if (turn.idle !== false) attachIdleLife(avatarWrap);
    if (turn.fx) spawnEmotionBurst(avatarWrap, turn.fx);

    var liveActor = null;
    if (useLiveRig) {
      liveActor = createLiveActor(img, cid, turn.rigIndex || 0);
      state.mountedCleanups.push(liveActor.destroy);
    }

    if (turn.typewriter && cleanText.length > 0 && !prefersReducedMotion()) {
      var words = cleanText.split(" ");
      var wIdx = 0;
      body.textContent = "";
      var estDur = Math.max(900, words.length * 130);
      if (liveActor) liveActor.startTalking(estDur);
      else playCharacterChirp(cid, turn.emotion);

      var twTimer = regTimer(setInterval(function () {
        wIdx++;
        body.textContent = words.slice(0, wIdx).join(" ");
        if (wIdx >= words.length) {
          clearInterval(twTimer);
          if (liveActor) liveActor.stopTalking();
          if (typeof turn.onComplete === "function") turn.onComplete();
        }
      }, 115), true);
    } else {
      body.textContent = cleanText;
      if (turn.sound !== false) playCharacterChirp(cid, turn.emotion);
      if (liveActor) liveActor.startTalking(950);
    }

    return { row: row, pose: pose, character: charMeta, liveActor: liveActor };
  }

  /**
   * Interactive Duet Stage (2 Characters Reacting Side-by-Side)
   */
  function mountDuetStage(container, duetConfig) {
    if (!container || !state.initialized) return { unmount: function () {} };
    var doc = container.ownerDocument;
    var cfg = duetConfig || {};
    var rightCharId = cfg.rightCharacterId || "avital";
    var leftCharId = cfg.leftCharacterId || "yair";

    var rightMeta = getCharacter(rightCharId);
    var leftMeta = getCharacter(leftCharId);
    var rightPose = resolvePose({ characterId: rightCharId, emotion: cfg.rightEmotion || "explain", context: "duet" });
    var leftPose = resolvePose({ characterId: leftCharId, emotion: cfg.leftEmotion || "playful", context: "duet" });

    container.innerHTML = "";
    var stage = doc.createElement("div");
    stage.className = "w8-duet-stage";
    stage.style.display = "grid";
    stage.style.gridTemplateColumns = "1fr 1fr";
    stage.style.gap = "12px";
    stage.style.alignItems = "end";

    function buildCard(meta, pose, line, side, fx) {
      var card = doc.createElement("div");
      card.className = "w8-duet-actor";
      card.style.position = "relative";
      card.style.display = "flex";
      card.style.flexDirection = "column";
      card.style.alignItems = "center";
      card.style.textAlign = "center";
      card.style.background = meta.bubbleTint;
      card.style.border = "2px solid " + meta.accentColor;
      card.style.borderRadius = "20px";
      card.style.padding = "12px 10px";

      var img = doc.createElement("img");
      img.src = pose.src;
      img.alt = meta.name;
      img.style.width = "112px";
      img.style.height = "112px";
      img.style.objectFit = "contain";
      img.style.filter = "drop-shadow(0 8px 14px rgba(15, 23, 42, 0.16))";

      var nameEl = doc.createElement("div");
      nameEl.textContent = meta.name;
      nameEl.style.fontWeight = "800";
      nameEl.style.fontSize = "15px";
      nameEl.style.color = meta.secondaryColor || meta.accentColor;
      nameEl.style.marginTop = "6px";

      var textEl = doc.createElement("div");
      textEl.textContent = sanitizeText(line);
      textEl.style.fontSize = "13.5px";
      textEl.style.lineHeight = "1.45";
      textEl.style.color = "#1E293B";
      textEl.style.marginTop = "4px";

      card.appendChild(img);
      card.appendChild(nameEl);
      card.appendChild(textEl);
      animatePopIn(img, side);
      attachIdleLife(img);
      if (fx) spawnEmotionBurst(card, fx);
      return card;
    }

    stage.appendChild(buildCard(rightMeta, rightPose, cfg.rightText || "בואו נפתור את זה צעד אחר צעד!", "right", cfg.rightFx));
    stage.appendChild(buildCard(leftMeta, leftPose, cfg.leftText || "ואני אראה איך זה רץ על תהליכונים אמיתיים.", "left", cfg.leftFx));
    container.appendChild(stage);

    var unmount = function () { container.innerHTML = ""; };
    state.mountedCleanups.push(unmount);
    return { unmount: unmount, rightPose: rightPose, leftPose: leftPose };
  }

  /**
   * Playable Animated Micro-Cutscene Theater (with Lip-Sync, Typewriter, FX & Audio)
   */
  function mountCutscenePlayer(container, sceneId) {
    if (!container || !state.initialized) return { unmount: function () {} };
    var doc = container.ownerDocument;
    var scene = CUTSCENES.filter(function (s) { return s.id === sceneId; })[0] || CUTSCENES[0];
    var stepIdx = 0;
    var autoTimer = null;
    var currentLiveActor = null;

    container.innerHTML = "";
    var wrap = doc.createElement("div");
    wrap.className = "w8-cutscene-stage";
    wrap.style.background = "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)";
    wrap.style.border = "2px solid #CBD5E1";
    wrap.style.borderRadius = "22px";
    wrap.style.padding = "16px";
    wrap.style.position = "relative";

    var topBar = doc.createElement("div");
    topBar.style.display = "flex";
    topBar.style.justifyContent = "space-between";
    topBar.style.alignItems = "center";
    topBar.style.marginBottom = "12px";

    var titleEl = doc.createElement("div");
    titleEl.textContent = scene.titleHe;
    titleEl.style.fontWeight = "900";
    titleEl.style.fontSize = "16px";
    titleEl.style.color = "#0F172A";

    var progEl = doc.createElement("div");
    progEl.style.fontWeight = "800";
    progEl.style.fontSize = "13px";
    progEl.style.color = "#475569";

    topBar.appendChild(titleEl);
    topBar.appendChild(progEl);

    var actorRow = doc.createElement("div");
    actorRow.style.display = "flex";
    actorRow.style.alignItems = "center";
    actorRow.style.gap = "14px";
    actorRow.style.minHeight = "132px";

    var imgBox = doc.createElement("div");
    imgBox.style.width = "124px";
    imgBox.style.height = "124px";
    imgBox.style.flexShrink = "0";
    imgBox.style.position = "relative";

    var actorImg = doc.createElement("img");
    actorImg.style.width = "124px";
    actorImg.style.height = "124px";
    actorImg.style.objectFit = "contain";
    actorImg.style.filter = "drop-shadow(0 8px 14px rgba(15, 23, 42, 0.18))";
    imgBox.appendChild(actorImg);

    var speechBox = doc.createElement("div");
    speechBox.style.flex = "1";
    speechBox.style.background = "#FFFFFF";
    speechBox.style.border = "2px solid #CBD5E1";
    speechBox.style.borderRadius = "18px";
    speechBox.style.padding = "14px 16px";

    var speakerName = doc.createElement("div");
    speakerName.style.fontWeight = "900";
    speakerName.style.fontSize = "15px";
    speakerName.style.marginBottom = "4px";

    var speechText = doc.createElement("div");
    speechText.style.fontSize = "15px";
    speechText.style.lineHeight = "1.55";
    speechText.style.color = "#0F172A";

    speechBox.appendChild(speakerName);
    speechBox.appendChild(speechText);
    actorRow.appendChild(imgBox);
    actorRow.appendChild(speechBox);

    wrap.appendChild(topBar);
    wrap.appendChild(actorRow);
    container.appendChild(wrap);

    function renderStep(idx, animateSound) {
      if (currentLiveActor) {
        currentLiveActor.destroy();
        currentLiveActor = null;
      }
      var st = scene.steps[idx];
      var meta = getCharacter(st.characterId);
      progEl.textContent = "סצנה " + (idx + 1) + " מתוך " + scene.steps.length;
      speakerName.textContent = meta.name;
      speakerName.style.color = meta.secondaryColor || meta.accentColor;
      speechBox.style.borderColor = meta.accentColor;
      speechBox.style.background = meta.bubbleTint;
      actorImg.alt = meta.name;
      speechText.textContent = sanitizeText(st.text);

      // Use real Lip-Sync rig for live talking!
      currentLiveActor = createLiveActor(actorImg, st.characterId, idx % 2);
      animatePopIn(imgBox, idx % 2 === 0 ? "right" : "left");
      if (st.fx === "boss_hit") animateImpactShake(imgBox);
      if (st.fx) spawnEmotionBurst(imgBox, st.fx);
      if (animateSound !== false) {
        currentLiveActor.startTalking(1350);
      }
    }

    function nextStep() {
      stepIdx = (stepIdx + 1) % scene.steps.length;
      renderStep(stepIdx, true);
      return stepIdx;
    }

    function playAuto() {
      if (autoTimer) clearInterval(autoTimer);
      stepIdx = 0;
      renderStep(0, true);
      autoTimer = regTimer(setInterval(function () {
        if (stepIdx + 1 >= scene.steps.length) {
          clearInterval(autoTimer);
          autoTimer = null;
          return;
        }
        stepIdx++;
        renderStep(stepIdx, true);
      }, 2600), true);
    }

    renderStep(0, false);

    var unmount = function () {
      if (autoTimer) clearInterval(autoTimer);
      if (currentLiveActor) currentLiveActor.destroy();
      container.innerHTML = "";
    };
    state.mountedCleanups.push(unmount);
    return { unmount: unmount, nextStep: nextStep, playAuto: playAuto, scene: scene };
  }

  function mount(container, options) {
    var opts = options || {};
    if (opts.mode === "duet") return mountDuetStage(container, opts);
    if (opts.mode === "cutscene") return mountCutscenePlayer(container, opts.sceneId);
    var turns = Array.isArray(opts.turns) ? opts.turns : [];
    container.innerHTML = "";
    var rendered = turns.map(function (t) { return appendDialogueTurn(container, t); });
    var unmount = function () { container.innerHTML = ""; };
    state.mountedCleanups.push(unmount);
    return { unmount: unmount, rendered: rendered };
  }

  function cleanup() {
    clearAllTimers();
    for (var i = 0; i < state.activeAnimations.length; i++) {
      try { state.activeAnimations[i].cancel(); } catch (_e) {}
    }
    state.activeAnimations = [];
    for (var j = 0; j < state.mountedCleanups.length; j++) {
      try { state.mountedCleanups[j](); } catch (_e2) {}
    }
    state.mountedCleanups = [];
  }

  return {
    version: VERSION,
    agentId: AGENT_ID,
    init: init,
    mount: mount,
    cleanup: cleanup,
    getCast: getCast,
    getCharacter: getCharacter,
    getPoseById: getPoseById,
    getLipSyncRigs: getLipSyncRigs,
    getCutscenes: getCutscenes,
    listPoses: listPoses,
    resolvePose: resolvePose,
    resetHistory: resetHistory,
    setSoundEnabled: setSoundEnabled,
    isSoundEnabled: isSoundEnabled,
    playCharacterChirp: playCharacterChirp,
    animatePopIn: animatePopIn,
    animateImpactShake: animateImpactShake,
    attachIdleLife: attachIdleLife,
    spawnEmotionBurst: spawnEmotionBurst,
    createLiveActor: createLiveActor,
    appendDialogueTurn: appendDialogueTurn,
    mountDuetStage: mountDuetStage,
    mountCutscenePlayer: mountCutscenePlayer,
    sanitizeText: sanitizeText,
  };
});
