/* OpenU Quest v9 — Agent 04: Characters, Speech Bubbles & 91 Unit-Specific Buttons Studio
 * Namespace: window.OpenU.Wave9.CastBubblesAndUnitButtons
 * Backward-Compatible Bridge: window.OpenU.Wave8.NanoBananaCastStudio
 * Version: 9.0.0 | Offline-First | Strict OWASP Safe | Zero Meta-Labels | Terminology: תהליכונים
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(root);
  } else {
    root.OpenU = root.OpenU || {};
    root.OpenU.Wave9 = root.OpenU.Wave9 || {};
    var api = factory(root);
    root.OpenU.Wave9.CastBubblesAndUnitButtons = api;
    root.OpenU.Wave8 = root.OpenU.Wave8 || {};
    // Additive non-destructive bridge for Wave 8.2 callers (e.g. w8_02)
    if (!root.OpenU.Wave8.NanoBananaCastStudio) {
      root.OpenU.Wave8.NanoBananaCastStudio = {
        version: "9.0.0-bridge",
        getPoseDataUrl: api.getPoseDataUrl,
        resolvePose: api.resolvePose,
        renderSpeechBubble: api.renderSpeechBubble,
        renderUnitButton: api.renderUnitButton,
      };
    } else {
      var w8 = root.OpenU.Wave8.NanoBananaCastStudio;
      if (typeof w8.getPoseDataUrl !== "function") {
        w8.getPoseDataUrl = api.getPoseDataUrl;
      }
      if (typeof w8.resolvePose !== "function") {
        w8.resolvePose = api.resolvePose;
      }
      w8.w9Studio = api;
    }
  }
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  var VERSION = "9.0.0";
  var AGENT_ID = "w9_04";
  var NAMESPACE = "window.OpenU.Wave9.CastBubblesAndUnitButtons";
  var STORAGE_KEY = "openu_quest_w9_04_unlocked_stickers_v1";

  var state = {
    initialized: false,
    atlas: null,
    appContext: null,
    styleInjected: false,
    theme: "light",
    reducedMotion: false,
    activeAnimations: [],
    timers: [],
    rafs: [],
    unsubscribers: [],
    mountedCleanups: [],
    unlockedStickers: {},
    speakingCharId: null,
  };

  /* ---------- Safety, Terminology & BiDi Helpers ---------- */
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeText(text) {
    if (text == null) return "";
    var s = String(text);
    s = s.replace(/חוטי ליבה/g, "תהליכונים").replace(/חוט ליבה/g, "תהליכון");
    return s;
  }

  function formatBiDiHtml(rawText) {
    var safe = escapeHtml(sanitizeText(rawText));
    // Wrap Latin/technical tokens cleanly without swallowing unbalanced trailing parentheses
    return safe.replace(
      /([A-Za-z][A-Za-z0-9_./:-]*(?:\([A-Za-z0-9_, .*-]*\))?(?:\s+[A-Za-z][A-Za-z0-9_./:-]*(?:\([A-Za-z0-9_, .*-]*\))?)*)/g,
      function (match) {
        return '<span dir="ltr" style="unicode-bidi: isolate;">' + match + "</span>";
      }
    );
  }

  function prefersReducedMotion() {
    if (state.reducedMotion) return true;
    try {
      return !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_e) {
      return false;
    }
  }

  /* ---------- Resource Tracking & Zero-Leak Cleanup ---------- */
  function trackTimer(id) {
    state.timers.push(id);
    return id;
  }

  function trackAnim(anim) {
    if (!anim) return null;
    state.activeAnimations.push(anim);
    var remove = function () {
      var idx = state.activeAnimations.indexOf(anim);
      if (idx !== -1) state.activeAnimations.splice(idx, 1);
    };
    try {
      if (anim.finished && typeof anim.finished.then === "function") {
        anim.finished.then(remove, remove);
      }
    } catch (_e) {}
    return anim;
  }

  function emitEvent(name, payload) {
    var bus = (state.appContext && state.appContext.EventBus) || (root.OpenU && root.OpenU.EventBus);
    if (bus && typeof bus.emit === "function") {
      try {
        bus.emit(name, payload);
      } catch (_e) {}
    }
  }

  function subscribeEvent(name, handler) {
    var bus = (state.appContext && state.appContext.EventBus) || (root.OpenU && root.OpenU.EventBus);
    if (bus && typeof bus.on === "function") {
      try {
        var unsub = bus.on(name, handler);
        if (typeof unsub === "function") {
          state.unsubscribers.push(unsub);
        } else if (typeof bus.off === "function") {
          state.unsubscribers.push(function () {
            bus.off(name, handler);
          });
        }
      } catch (_e) {}
    }
  }

  /* ---------- Analytical Damped Harmonic Oscillator (WAAPI Spring Physics) ---------- */
  function computeSpringCurve(steps, stiffness, damping) {
    var k = stiffness || 280;
    var c = damping || 16;
    var m = 1;
    var omega0 = Math.sqrt(k / m);
    var zeta = c / (2 * Math.sqrt(k * m));
    var vals = [];
    for (var i = 0; i <= steps; i++) {
      var t = (i / steps) * 0.85;
      var x;
      if (zeta < 1) {
        var omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
        x = 1 - Math.exp(-zeta * omega0 * t) * (Math.cos(omegaD * t) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(omegaD * t));
      } else {
        x = 1 - Math.exp(-omega0 * t) * (1 + omega0 * t);
      }
      vals.push(x);
    }
    vals[vals.length - 1] = 1;
    return vals;
  }

  function animateCharacter(el, motionType, opts) {
    if (!el || typeof el.animate !== "function" || prefersReducedMotion()) return null;
    var options = opts || {};
    var type = motionType || "jump";
    var keyframes = [];
    var duration = options.duration || 560;
    var steps = 16;

    if (type === "jump" || type === "spring_jump") {
      var curve = computeSpringCurve(steps, 320, 14);
      for (var i = 0; i <= steps; i++) {
        var p = i / steps;
        var arc = Math.sin(p * Math.PI);
        var lift = -18 * arc * (0.85 + 0.25 * curve[i]);
        var sy = 1 + 0.1 * arc - 0.08 * Math.sin(p * Math.PI * 2);
        var sx = 1 / Math.sqrt(Math.max(0.7, sy));
        keyframes.push({
          transform: "translate3d(0," + lift.toFixed(2) + "px,0) scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ")",
          offset: p,
        });
      }
    } else if (type === "bounce" || type === "elastic_bounce" || type === "spark_bounce") {
      var bCurve = computeSpringCurve(steps, 380, 12);
      for (var j = 0; j <= steps; j++) {
        var bp = j / steps;
        var s = 0.86 + 0.14 * bCurve[j];
        var ty = (1 - bCurve[j]) * -10;
        keyframes.push({
          transform: "translate3d(0," + ty.toFixed(2) + "px,0) scale(" + s.toFixed(3) + ")",
          offset: bp,
        });
      }
    } else if (type === "wave" || type === "friendly_wave" || type === "wiggle_wave") {
      duration = options.duration || 620;
      keyframes = [
        { transform: "rotate(0deg) translate3d(0,0,0)" },
        { transform: "rotate(-9deg) translate3d(-2px,-4px,0)" },
        { transform: "rotate(10deg) translate3d(2px,-6px,0)" },
        { transform: "rotate(-7deg) translate3d(-1px,-3px,0)" },
        { transform: "rotate(5deg) translate3d(1px,-1px,0)" },
        { transform: "rotate(0deg) translate3d(0,0,0)" },
      ];
    } else if (type === "think" || type === "curious_think") {
      duration = options.duration || 680;
      keyframes = [
        { transform: "rotate(0deg) scale(1)" },
        { transform: "rotate(-6deg) translate3d(0,-3px,0) scale(1.03)" },
        { transform: "rotate(-8deg) translate3d(0,-4px,0) scale(1.04)" },
        { transform: "rotate(2deg) translate3d(0,-1px,0) scale(1.01)" },
        { transform: "rotate(0deg) scale(1)" },
      ];
    } else if (type === "celebrate" || type === "victory_celebrate" || type === "celebrate_burst") {
      duration = options.duration || 760;
      keyframes = [
        { transform: "translate3d(0,0,0) scale(1) rotate(0deg)" },
        { transform: "translate3d(0,4px,0) scale(1.08,0.92) rotate(-4deg)" },
        { transform: "translate3d(0,-20px,0) scale(0.95,1.1) rotate(8deg)" },
        { transform: "translate3d(0,-14px,0) scale(1.06,1.02) rotate(-8deg)" },
        { transform: "translate3d(0,-4px,0) scale(1.02,0.98) rotate(4deg)" },
        { transform: "translate3d(0,0,0) scale(1) rotate(0deg)" },
      ];
    } else if (type === "impact_alert" || type === "boss_rumble" || type === "power_slam") {
      duration = options.duration || 440;
      keyframes = [
        { transform: "translate3d(0,0,0) scale(1)" },
        { transform: "translate3d(-5px,-2px,0) scale(1.05)" },
        { transform: "translate3d(5px,2px,0) scale(1.06)" },
        { transform: "translate3d(-3px,0,0) scale(1.02)" },
        { transform: "translate3d(0,0,0) scale(1)" },
      ];
    } else {
      // spring_pop default
      var pCurve = computeSpringCurve(steps, 300, 15);
      for (var q = 0; q <= steps; q++) {
        var pp = q / steps;
        var sc = 0.78 + 0.22 * pCurve[q];
        keyframes.push({
          opacity: Math.min(1, pp * 2.4),
          transform: "scale(" + sc.toFixed(3) + ") translate3d(0," + ((1 - pCurve[q]) * 12).toFixed(2) + "px,0)",
          offset: pp,
        });
      }
    }

    try {
      var anim = el.animate(keyframes, {
        duration: duration,
        easing: "linear",
        fill: "none",
      });
      return trackAnim(anim);
    } catch (_e) {
      return null;
    }
  }

  /* ---------- Go-Beyond: Button-to-Screen Parabolic Character Leap ---------- */
  function playButtonToScreenLeap(sourceEl, targetEl, characterId, poseStyleKey) {
    if (!sourceEl || !root.document || prefersReducedMotion()) return null;
    var srcUrl = getPoseDataUrl(characterId, poseStyleKey || "excited");
    if (!srcUrl) return null;

    var sRect = sourceEl.getBoundingClientRect();
    var tRect = targetEl
      ? targetEl.getBoundingClientRect()
      : {
          left: Math.max(24, (root.innerWidth || 400) * 0.5 - 48),
          top: Math.max(40, (root.innerHeight || 700) * 0.24),
          width: 96,
          height: 96,
        };

    var flyer = root.document.createElement("img");
    flyer.src = srcUrl;
    flyer.alt = "";
    flyer.className = "w9-leap-flyer";
    flyer.style.left = sRect.left + sRect.width * 0.5 - 38 + "px";
    flyer.style.top = sRect.top + sRect.height * 0.5 - 38 + "px";
    root.document.body.appendChild(flyer);

    var dx = tRect.left + tRect.width * 0.5 - (sRect.left + sRect.width * 0.5);
    var dy = tRect.top + tRect.height * 0.5 - (sRect.top + sRect.height * 0.5);

    var anim = flyer.animate(
      [
        { transform: "translate3d(0,0,0) scale(0.85) rotate(0deg)", opacity: 1 },
        { transform: "translate3d(" + (dx * 0.45).toFixed(1) + "px," + (Math.min(dy * 0.45, -70) - 48).toFixed(1) + "px,0) scale(1.28) rotate(-10deg)", opacity: 1 },
        { transform: "translate3d(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px,0) scale(1.04) rotate(4deg)", opacity: 0.96 },
        { transform: "translate3d(" + dx.toFixed(1) + "px," + (dy + 4).toFixed(1) + "px,0) scale(0.92) rotate(0deg)", opacity: 0 },
      ],
      { duration: 640, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );
    trackAnim(anim);
    var removeFlyer = function () {
      if (flyer && flyer.parentNode) flyer.parentNode.removeChild(flyer);
    };
    try {
      anim.finished.then(removeFlyer, removeFlyer);
    } catch (_e) {
      trackTimer(setTimeout(removeFlyer, 700));
    }
    return anim;
  }

  /* ---------- Pose & Character Resolution (Wave 9 + Wave 8.2 Compatible) ---------- */
  function getPoseDataUrl(charId, poseOrStyle) {
    if (!state.atlas) return "";
    var cid = charId || "avital";
    var style = poseOrStyle || "normal";

    // 1. Check new Wave 9 helper mascots
    if (state.atlas.helperMascots && state.atlas.helperMascots[cid]) {
      return state.atlas.helperMascots[cid].src || "";
    }

    // 2. Check embedded main cast poses
    if (state.atlas.embeddedMainCastPoses && state.atlas.embeddedMainCastPoses[cid]) {
      var charMap = state.atlas.embeddedMainCastPoses[cid];
      if (charMap[style]) return charMap[style].src || "";
      // Try matching by poseId
      for (var k in charMap) {
        if (Object.prototype.hasOwnProperty.call(charMap, k) && charMap[k].poseId === style) {
          return charMap[k].src || "";
        }
      }
      if (charMap.normal) return charMap.normal.src || "";
    }

    // 3. Fallback to Wave 8.2 studio if present
    var w8 = root.OpenU && root.OpenU.Wave8 && root.OpenU.Wave8.NanoBananaCastStudio;
    if (w8 && w8 !== root.OpenU.Wave9.CastBubblesAndUnitButtons && typeof w8.getPoseById === "function") {
      var p = w8.getPoseById(style);
      if (p && p.src) return p.src;
    }

    return "";
  }

  function resolvePose(query) {
    var q = query || {};
    var cid = q.characterId || q.charId || "avital";
    var style = q.emotion || q.style || q.poseId || "normal";
    var src = getPoseDataUrl(cid, style);
    var nameHe = cid;
    if (state.atlas) {
      if (state.atlas.helperMascots && state.atlas.helperMascots[cid]) {
        nameHe = state.atlas.helperMascots[cid].nameHe;
      } else if (state.atlas.speechBubbleSpecs && state.atlas.speechBubbleSpecs.characters[cid]) {
        nameHe = state.atlas.speechBubbleSpecs.characters[cid].nameHe;
      }
    }
    return {
      characterId: cid,
      poseId: q.poseId || (cid + "_" + style),
      emotion: style,
      nameHe: nameHe,
      src: src,
    };
  }

  function getUnitButtonSpec(nodeId) {
    if (!state.atlas || !state.atlas.unitButtonsById) return null;
    return state.atlas.unitButtonsById[String(nodeId)] || null;
  }

  function getAllUnitButtons() {
    if (!state.atlas || !state.atlas.unitButtons) return [];
    return state.atlas.unitButtons.slice();
  }

  /* ---------- Sticker Collection Persistence ---------- */
  function loadUnlockedStickers() {
    var base = {};
    if (state.atlas && state.atlas.helperMascots) {
      for (var id in state.atlas.helperMascots) {
        if (Object.prototype.hasOwnProperty.call(state.atlas.helperMascots, id)) {
          if (state.atlas.helperMascots[id].defaultUnlocked) base[id] = true;
        }
      }
    }
    try {
      var raw = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        for (var k in parsed) {
          if (Object.prototype.hasOwnProperty.call(parsed, k) && parsed[k]) base[k] = true;
        }
      }
    } catch (_e) {}
    state.unlockedStickers = base;
  }

  function unlockSticker(stickerId) {
    if (!stickerId) return false;
    var isNew = !state.unlockedStickers[stickerId];
    state.unlockedStickers[stickerId] = true;
    try {
      if (root.localStorage) {
        root.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.unlockedStickers));
      }
    } catch (_e) {}
    return isNew;
  }

  /* ---------- Scoped Styles Injection ---------- */
  function injectStyles() {
    if (state.styleInjected || !root.document) return;
    var styleEl = root.document.createElement("style");
    styleEl.id = "w9-04-cast-bubbles-buttons-styles";
    styleEl.textContent = [
      ":root { --w9-surface: #FFFFFF; --w9-ink: #0F172A; --w9-muted: #475569; --w9-card: #F8FAFC; --w9-border: #E2E8F0; }",
      "[data-theme='dark'], .theme-dark { --w9-surface: #0F172A; --w9-ink: #F8FAFC; --w9-muted: #CBD5E1; --w9-card: #1E293B; --w9-border: #334155; }",
      "@keyframes w9Float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }",
      "@keyframes w9Pulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.08);opacity:0.88} }",
      "@keyframes w9Spin { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }",
      "@keyframes w9Slide { 0%,100%{transform:translateX(0)} 50%{transform:translateX(3px)} }",
      "@keyframes w9SpeakBar { 0%,100%{height:4px} 50%{height:14px} }",
      ".w9-prop-float { animation: w9Float 2.6s ease-in-out infinite; }",
      ".w9-prop-pulse { animation: w9Pulse 2.2s ease-in-out infinite; }",
      ".w9-prop-spin { animation: w9Spin 9s linear infinite; }",
      ".w9-prop-slide { animation: w9Slide 2s ease-in-out infinite; }",
      "@media (prefers-reduced-motion: reduce) { .w9-prop-float,.w9-prop-pulse,.w9-prop-spin,.w9-prop-slide { animation: none !important; } }",
      /* Speech Bubble Styles */
      ".w9-bubble-row { display:flex; align-items:flex-end; gap:12px; direction:rtl; margin:10px 0; max-width:100%; }",
      ".w9-bubble-row.side-left { flex-direction:row-reverse; }",
      ".w9-bubble-avatar-wrap { position:relative; flex:0 0 68px; width:68px; height:68px; display:flex; align-items:center; justify-content:center; }",
      ".w9-bubble-avatar { width:68px; height:68px; object-fit:contain; filter:drop-shadow(0 4px 8px rgba(15,23,42,0.16)); cursor:pointer; }",
      ".w9-bubble-card { position:relative; flex:1 1 auto; min-width:0; padding:12px 16px; border:2px solid var(--w9-b-border); border-right:var(--w9-b-stripe-w, 6px) solid var(--w9-b-stripe); border-radius:var(--w9-b-radius, 18px); background:var(--w9-b-bg); color:var(--w9-b-text); box-shadow:0 var(--w9-b-lip, 4px) 0 var(--w9-b-lip-color), 0 8px 20px rgba(15,23,42,0.08); transition:transform 0.18s ease, box-shadow 0.18s ease; }",
      ".w9-bubble-card::after { content:''; position:absolute; bottom:14px; right:-11px; width:14px; height:14px; background:var(--w9-b-bg); border-top:2px solid var(--w9-b-border); border-right:2px solid var(--w9-b-border); transform:rotate(45deg); }",
      ".w9-bubble-row.side-left .w9-bubble-card::after { right:auto; left:-11px; border-right:none; border-top:none; border-bottom:2px solid var(--w9-b-border); border-left:2px solid var(--w9-b-border); }",
      ".w9-bubble-header { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px; }",
      ".w9-bubble-name { font-weight:800; font-size:0.95rem; color:var(--w9-b-name); }",
      ".w9-bubble-role { font-size:0.75rem; font-weight:700; color:var(--w9-muted); opacity:0.9; }",
      ".w9-bubble-style-pill { display:inline-flex; align-items:center; gap:5px; padding:3px 9px; border-radius:999px; font-size:0.75rem; font-weight:800; background:rgba(15,23,42,0.06); color:var(--w9-b-pill-color); }",
      "[data-theme='dark'] .w9-bubble-style-pill, .theme-dark .w9-bubble-style-pill { background:rgba(255,255,255,0.12); }",
      ".w9-bubble-text { display:block; font-size:0.94rem; line-height:1.58; font-weight:500; word-break:break-word; }",
      ".w9-speak-bars { display:inline-flex; align-items:flex-end; gap:2px; height:14px; margin-inline-start:6px; }",
      ".w9-speak-bars i { display:block; width:3px; background:var(--w9-b-stripe); border-radius:2px; animation:w9SpeakBar 0.7s ease-in-out infinite; }",
      ".w9-speak-bars i:nth-child(2) { animation-delay:0.15s; }",
      ".w9-speak-bars i:nth-child(3) { animation-delay:0.3s; }",
      /* 91 Unit-Specific Active 3D Button Styles */
      ".w9-unit-btn { position:relative; display:flex; flex-direction:column; align-items:center; gap:6px; width:100%; padding:12px 10px 14px; border:2px solid var(--w9-btn-lip); border-radius:22px; background:linear-gradient(180deg, var(--w9-btn-face) 0%, var(--w9-btn-lip) 100%); color:#FFFFFF; box-shadow:0 6px 0 var(--w9-btn-lip), 0 10px 22px var(--w9-btn-glow); cursor:pointer; text-align:center; direction:rtl; transition:transform 0.14s ease, box-shadow 0.14s ease; font-family:inherit; }",
      ".w9-unit-btn:hover { transform:translateY(-3px); box-shadow:0 9px 0 var(--w9-btn-lip), 0 14px 28px var(--w9-btn-glow); }",
      ".w9-unit-btn:active { transform:translateY(4px); box-shadow:0 2px 0 var(--w9-btn-lip), 0 4px 10px var(--w9-btn-glow); }",
      ".w9-unit-btn:focus-visible { outline:3px solid #FACC15; outline-offset:3px; }",
      ".w9-unit-btn-top { display:flex; align-items:center; justify-content:space-between; width:100%; gap:6px; }",
      ".w9-unit-id-pill { padding:2px 8px; border-radius:999px; background:rgba(15,23,42,0.28); font-size:0.74rem; font-weight:900; letter-spacing:0.02em; }",
      ".w9-unit-xp-pill { padding:2px 7px; border-radius:999px; background:rgba(255,255,255,0.22); font-size:0.72rem; font-weight:800; }",
      ".w9-unit-stage { position:relative; width:96px; height:84px; display:flex; align-items:center; justify-content:center; border-radius:50%; background:radial-gradient(circle at 35% 30%, rgba(255,255,255,0.34), rgba(255,255,255,0.06)); }",
      ".w9-unit-char-img { width:76px; height:76px; object-fit:contain; z-index:2; filter:drop-shadow(0 4px 6px rgba(15,23,42,0.28)); }",
      ".w9-unit-prop-wrap { position:absolute; left:-8px; bottom:-4px; z-index:3; width:38px; height:38px; display:flex; align-items:center; justify-content:center; background:#FFFFFF; border-radius:12px; border:2px solid #0F172A; box-shadow:0 3px 8px rgba(15,23,42,0.25); }",
      ".w9-unit-title { display:block; font-size:0.84rem; font-weight:800; line-height:1.35; text-shadow:0 1px 2px rgba(15,23,42,0.35); }",
      ".w9-unit-action { display:block; font-size:0.73rem; font-weight:600; opacity:0.94; line-height:1.3; background:rgba(15,23,42,0.22); padding:3px 8px; border-radius:10px; width:100%; box-sizing:border-box; }",
      /* Leap Flyer */
      ".w9-leap-flyer { position:fixed; width:76px; height:76px; object-fit:contain; pointer-events:none; z-index:99999; filter:drop-shadow(0 10px 18px rgba(15,23,42,0.35)); }",
      /* Sticker Collection Grid */
      ".w9-sticker-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(156px, 1fr)); gap:12px; direction:rtl; }",
      ".w9-sticker-card { position:relative; display:flex; flex-direction:column; align-items:center; gap:6px; padding:14px 10px; border-radius:20px; border:2px solid var(--w9-border); background:var(--w9-card); color:var(--w9-ink); text-align:center; transition:transform 0.16s ease, border-color 0.16s ease; cursor:pointer; }",
      ".w9-sticker-card:hover { transform:translateY(-3px); border-color:var(--w9-s-accent); }",
      ".w9-sticker-card.locked { opacity:0.72; }",
      ".w9-sticker-card.locked img { filter:grayscale(0.9) brightness(0.75); }",
      ".w9-sticker-img { width:88px; height:88px; object-fit:contain; }",
      ".w9-rarity-pill { padding:2px 8px; border-radius:999px; font-size:0.7rem; font-weight:800; color:#FFFFFF; }",
      ".w9-rarity-rare { background:#0284C7; }",
      ".w9-rarity-epic { background:#7C3AED; }",
      ".w9-rarity-legendary { background:#EA580C; }",
    ].join("\n");
    root.document.head.appendChild(styleEl);
    state.styleInjected = true;
  }

  /* ---------- Render Speech Bubble (5 Characters x 5 Styles) ---------- */
  function renderSpeechBubble(opts) {
    var o = opts || {};
    var cid = o.characterId || "avital";
    var styleKey = o.style || "normal";
    var side = o.side === "left" ? "left" : "right";
    var text = o.text || "";

    var specs = state.atlas && state.atlas.speechBubbleSpecs;
    var cSpec = (specs && specs.characters && specs.characters[cid]) || (specs && specs.characters.avital) || {
      nameHe: cid,
      roleBadgeHe: "",
      borderRadius: "18px",
      bgLight: "#F0F9FF",
      bgDark: "#0F2942",
      borderColor: "#38BDF8",
      sideStripeColor: "#0EA5E9",
      sideStripeWidthPx: 6,
      textColorLight: "#0F172A",
      textColorDark: "#F0F9FF",
      nameColor: "#0284C7",
      lipShadowPx: 4,
      lipColor: "#7DD3FC",
    };
    var sSpec = (specs && specs.styles && specs.styles[styleKey]) || (specs && specs.styles.normal) || {
      badgeHe: "הסבר",
      accentOverride: null,
      entranceMotion: "spring_pop",
      iconSvg: "",
    };

    var isDark = state.theme === "dark" || (root.document && root.document.documentElement.getAttribute("data-theme") === "dark");
    var borderCol = sSpec.accentOverride || cSpec.borderColor;
    var stripeCol = sSpec.accentOverride || cSpec.sideStripeColor;
    var bgCol = isDark ? cSpec.bgDark : cSpec.bgLight;
    var txtCol = isDark ? cSpec.textColorDark : cSpec.textColorLight;
    var pillCol = sSpec.accentOverride || cSpec.nameColor;
    var avatarSrc = getPoseDataUrl(cid, styleKey);

    var row = root.document.createElement("div");
    row.className = "w9-bubble-row side-" + side;
    row.setAttribute("data-character-id", cid);
    row.setAttribute("data-bubble-style", styleKey);

    var avatarWrap = root.document.createElement("div");
    avatarWrap.className = "w9-bubble-avatar-wrap";
    var img = root.document.createElement("img");
    img.className = "w9-bubble-avatar";
    img.src = avatarSrc;
    img.alt = cSpec.nameHe;
    img.addEventListener("click", function () {
      animateCharacter(img, styleKey === "excited" ? "celebrate" : "jump");
    });
    avatarWrap.appendChild(img);

    var card = root.document.createElement("div");
    card.className = "w9-bubble-card";
    card.style.setProperty("--w9-b-border", borderCol);
    card.style.setProperty("--w9-b-stripe", stripeCol);
    card.style.setProperty("--w9-b-stripe-w", (cSpec.sideStripeWidthPx || 6) + "px");
    card.style.setProperty("--w9-b-radius", cSpec.borderRadius || "18px");
    card.style.setProperty("--w9-b-bg", bgCol);
    card.style.setProperty("--w9-b-text", txtCol);
    card.style.setProperty("--w9-b-name", isDark ? "#F8FAFC" : cSpec.nameColor);
    card.style.setProperty("--w9-b-lip", (cSpec.lipShadowPx || 4) + "px");
    card.style.setProperty("--w9-b-lip-color", isDark ? "rgba(0,0,0,0.45)" : cSpec.lipColor);
    card.style.setProperty("--w9-b-pill-color", isDark ? "#F8FAFC" : pillCol);

    var speakingHtml = o.speaking
      ? '<span class="w9-speak-bars" aria-label="מדבר"><i></i><i></i><i></i></span>'
      : "";

    card.innerHTML =
      '<div class="w9-bubble-header">' +
        '<div><span class="w9-bubble-name">' + escapeHtml(cSpec.nameHe) + "</span> " +
        '<span class="w9-bubble-role">' + escapeHtml(cSpec.roleBadgeHe) + "</span>" + speakingHtml + "</div>" +
        '<span class="w9-bubble-style-pill">' + (sSpec.iconSvg || "") + "<span>" + escapeHtml(sSpec.badgeHe) + "</span></span>" +
      "</div>" +
      '<div class="w9-bubble-text">' + formatBiDiHtml(text) + "</div>";

    row.appendChild(avatarWrap);
    row.appendChild(card);

    if (o.animate !== false) {
      animateCharacter(card, styleKey === "exam_trap" ? "impact_alert" : "spring_pop");
      animateCharacter(img, styleKey === "exam_trap" ? "impact_alert" : "bounce");
    }
    return row;
  }

  /* ---------- Render Single Unit-Specific Active 3D Button ---------- */
  function renderUnitButton(nodeId, opts) {
    var spec = getUnitButtonSpec(nodeId);
    if (!spec) return null;
    var o = opts || {};

    var btn = root.document.createElement("button");
    btn.type = "button";
    btn.className = "w9-unit-btn w9-node-type-" + spec.nodeType;
    btn.setAttribute("data-node-id", spec.nodeId);
    btn.setAttribute("data-chapter", String(spec.chapter));
    btn.setAttribute("data-character-id", spec.characterId);
    btn.style.setProperty("--w9-btn-face", spec.buttonPalette.face);
    btn.style.setProperty("--w9-btn-lip", spec.buttonPalette.lip);
    btn.style.setProperty("--w9-btn-glow", spec.buttonPalette.glow);

    var charSrc = getPoseDataUrl(spec.characterId, spec.poseStyleKey);

    btn.innerHTML =
      '<div class="w9-unit-btn-top">' +
        '<span class="w9-unit-id-pill" dir="ltr" style="unicode-bidi:isolate;">' + escapeHtml(spec.nodeId) + "</span>" +
        '<span class="w9-unit-xp-pill" dir="ltr" style="unicode-bidi:isolate;">+' + escapeHtml(spec.xpReward) + " XP</span>" +
      "</div>" +
      '<div class="w9-unit-stage">' +
        '<img class="w9-unit-char-img" src="' + charSrc + '" alt="' + escapeHtml(spec.actionDescriptionHe) + '" loading="lazy"/>' +
        '<div class="w9-unit-prop-wrap" aria-hidden="true">' + spec.topicPropSvg + "</div>" +
      "</div>" +
      '<span class="w9-unit-title">' + formatBiDiHtml(spec.titleHe) + "</span>" +
      '<span class="w9-unit-action">' + formatBiDiHtml(spec.actionDescriptionHe) + "</span>";

    var charImg = btn.querySelector(".w9-unit-char-img");
    btn.addEventListener("mouseenter", function () {
      animateCharacter(charImg, spec.hoverMicroAnimation || "spring_jump");
      emitEvent("path:buttonHover", {
        nodeId: spec.nodeId,
        chapter: spec.chapter,
        characterId: spec.characterId,
        actionDescriptionHe: spec.actionDescriptionHe,
      });
    });

    btn.addEventListener("click", function () {
      animateCharacter(charImg, spec.tapMicroAnimation || "celebrate");
      if (o.leapTargetEl) {
        playButtonToScreenLeap(btn, o.leapTargetEl, spec.characterId, spec.poseStyleKey);
      }
      if (spec.stickerUnlockId) {
        unlockSticker(spec.stickerUnlockId);
      }
      emitEvent("node:open", {
        nodeId: spec.nodeId,
        chapter: spec.chapter,
        nodeType: spec.nodeType,
        characterId: spec.characterId,
      });
      if (typeof o.onSelect === "function") {
        o.onSelect(spec, btn);
      }
    });

    return btn;
  }

  /* ---------- Go-Beyond: Interactive Character & Sticker Collection Showcase ---------- */
  function mountStickerCollection(containerEl) {
    if (!containerEl || !state.atlas || !state.atlas.helperMascots) return;
    containerEl.innerHTML = "";
    var grid = root.document.createElement("div");
    grid.className = "w9-sticker-grid";

    var rarityHe = { rare: "נדיר", epic: "אפי", legendary: "אגדי" };
    var mascots = state.atlas.helperMascots;

    for (var mid in mascots) {
      if (!Object.prototype.hasOwnProperty.call(mascots, mid)) continue;
      (function (m) {
        var isUnlocked = !!state.unlockedStickers[m.id];
        var card = root.document.createElement("div");
        card.className = "w9-sticker-card" + (isUnlocked ? "" : " locked");
        card.style.setProperty("--w9-s-accent", m.accentColor);
        card.setAttribute("data-mascot-id", m.id);
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");

        card.innerHTML =
          '<span class="w9-rarity-pill w9-rarity-' + escapeHtml(m.rarity) + '">' + escapeHtml(rarityHe[m.rarity] || m.rarity) + "</span>" +
          '<img class="w9-sticker-img" src="' + m.src + '" alt="' + escapeHtml(m.nameHe) + '"/>' +
          '<strong style="font-size:0.92rem;">' + escapeHtml(m.nameHe) + "</strong>" +
          '<span style="font-size:0.76rem;color:var(--w9-muted);line-height:1.35;">' + formatBiDiHtml(m.roleHe) + "</span>" +
          '<span style="font-size:0.72rem;font-weight:700;color:' + (isUnlocked ? "#10B981" : "#F59E0B") + ';">' +
            (isUnlocked ? "נפתח באוסף ✓" : escapeHtml(m.unlockRuleHe)) +
          "</span>";

        var img = card.querySelector(".w9-sticker-img");
        var activate = function () {
          if (!state.unlockedStickers[m.id]) {
            unlockSticker(m.id);
            card.classList.remove("locked");
            var statusSpan = card.querySelector("span:last-child");
            if (statusSpan) {
              statusSpan.textContent = "נפתח באוסף ✓";
              statusSpan.style.color = "#10B981";
            }
          }
          animateCharacter(img, "celebrate");
          emitEvent("character:speak", { characterId: m.id, text: m.catchphraseHe, style: "excited" });
        };
        card.addEventListener("click", activate);
        card.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            activate();
          }
        });
        grid.appendChild(card);
      })(mascots[mid]);
    }

    containerEl.appendChild(grid);
  }

  /* ---------- Wave 9 Standard Lifecycle API ---------- */
  function init(appContext) {
    state.appContext = appContext || {};
    state.atlas =
      (appContext && appContext.w9Atlas) ||
      (appContext && appContext.atlas) ||
      root.OpenU_W9_04_ATLAS ||
      state.atlas;

    if (appContext && appContext.theme) {
      state.theme = appContext.theme;
    }

    injectStyles();
    loadUnlockedStickers();

    subscribeEvent("settings:changed", function (payload) {
      if (!payload) return;
      var s = payload.settings || payload;
      if (s.theme || s.themeMode) state.theme = s.theme || s.themeMode;
      if (typeof s.reducedMotion === "boolean") state.reducedMotion = s.reducedMotion;
      else if (s.motionLevel) state.reducedMotion = (s.motionLevel === "reduced");
    });
    subscribeEvent("topic:completed", function (payload) {
      if (payload && payload.nodeId) {
        var spec = getUnitButtonSpec(payload.nodeId);
        if (spec && spec.stickerUnlockId) unlockSticker(spec.stickerUnlockId);
      }
    });
    subscribeEvent("game:completed", function () {
      unlockSticker("glitch_bug");
    });
    subscribeEvent("voice:speakStart", function (payload) {
      state.speakingCharId = payload && payload.characterId ? payload.characterId : null;
    });
    subscribeEvent("voice:speakEnd", function () {
      state.speakingCharId = null;
    });

    state.initialized = true;
    return getHealthStatus();
  }

  function mount(containerEl, params) {
    if (!containerEl) return null;
    if (!state.initialized) init({});
    var p = params || {};
    var mode = p.mode || "sticker_collection";

    if (mode === "unit_button" && p.nodeId) {
      containerEl.innerHTML = "";
      var btn = renderUnitButton(p.nodeId, p);
      if (btn) containerEl.appendChild(btn);
      return btn;
    }
    if (mode === "speech_bubble") {
      containerEl.innerHTML = "";
      var bubble = renderSpeechBubble(p);
      containerEl.appendChild(bubble);
      return bubble;
    }
    mountStickerCollection(containerEl);
    return containerEl;
  }

  function cleanup() {
    for (var i = 0; i < state.timers.length; i++) {
      try { clearTimeout(state.timers[i]); clearInterval(state.timers[i]); } catch (_e) {}
    }
    state.timers = [];
    for (var r = 0; r < state.rafs.length; r++) {
      try { cancelAnimationFrame(state.rafs[r]); } catch (_e2) {}
    }
    state.rafs = [];
    for (var a = 0; a < state.activeAnimations.length; a++) {
      try { state.activeAnimations[a].cancel(); } catch (_e3) {}
    }
    state.activeAnimations = [];
    for (var u = 0; u < state.unsubscribers.length; u++) {
      try { state.unsubscribers[u](); } catch (_e4) {}
    }
    state.unsubscribers = [];
    for (var m = 0; m < state.mountedCleanups.length; m++) {
      try { state.mountedCleanups[m](); } catch (_e5) {}
    }
    state.mountedCleanups = [];
  }

  function getHealthStatus() {
    return {
      ok: !!state.atlas && state.initialized,
      version: VERSION,
      agentId: AGENT_ID,
      namespace: NAMESPACE,
      atlasLoaded: !!state.atlas,
      unitButtonsCount: state.atlas && state.atlas.unitButtons ? state.atlas.unitButtons.length : 0,
      helperMascotsCount: state.atlas && state.atlas.helperMascots ? Object.keys(state.atlas.helperMascots).length : 0,
      speechBubbleCombinations: 25,
      activeAnimationsCount: state.activeAnimations.length,
      activeTimersCount: state.timers.length,
      activeListenersCount: state.unsubscribers.length,
      unlockedStickersCount: Object.keys(state.unlockedStickers).length,
    };
  }


  function renderUnitButtonCharacter(slotEl, nodeId, opts) {
    if (!slotEl) return null;
    var spec = getUnitButtonSpec(nodeId);
    if (!spec) return null;
    var btn = renderUnitButton(nodeId, opts || {});
    if (!btn) return null;
    slotEl.innerHTML = "";
    slotEl.setAttribute("data-char-slot-bound", spec.nodeId);
    slotEl.appendChild(btn);
    return btn;
  }

  function bindAllUnitButtonSlots(rootEl) {
    var scope = rootEl || (root.document && root.document.body);
    if (!scope || !scope.querySelectorAll) return 0;
    var slots = scope.querySelectorAll("[data-char-slot]");
    var count = 0;
    for (var i = 0; i < slots.length; i++) {
      var nid = slots[i].getAttribute("data-char-slot");
      if (nid && renderUnitButtonCharacter(slots[i], nid)) count++;
    }
    return count;
  }

  return {
    version: VERSION,
    agentId: AGENT_ID,
    namespace: NAMESPACE,
    init: init,
    mount: mount,
    cleanup: cleanup,
    getHealthStatus: getHealthStatus,
    getPoseDataUrl: getPoseDataUrl,
    resolvePose: resolvePose,
    getUnitButtonSpec: getUnitButtonSpec,
    getAllUnitButtons: getAllUnitButtons,
    renderUnitButton: renderUnitButton,
    renderUnitButtonCharacter: renderUnitButtonCharacter,
    bindAllUnitButtonSlots: bindAllUnitButtonSlots,
    renderSpeechBubble: renderSpeechBubble,
    mountStickerCollection: mountStickerCollection,
    animateCharacter: animateCharacter,
    playButtonToScreenLeap: playButtonToScreenLeap,
    unlockSticker: unlockSticker,
    formatBiDiHtml: formatBiDiHtml,
    sanitizeText: sanitizeText,
  };
});
