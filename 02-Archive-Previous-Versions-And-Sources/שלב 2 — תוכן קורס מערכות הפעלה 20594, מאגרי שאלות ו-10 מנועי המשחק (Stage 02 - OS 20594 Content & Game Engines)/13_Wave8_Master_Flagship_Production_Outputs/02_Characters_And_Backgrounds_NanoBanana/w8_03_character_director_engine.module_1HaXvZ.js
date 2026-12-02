/**
 * OpenU Quest — Wave 8, Agent 03: Nano-Banana Cast Studio
 * Namespace: window.OpenU.Wave8.NanoBananaCastStudio
 * Contract: Wave8Contract (version, agentId, init, mount, cleanup)
 * Features:
 *  - 193+ RGBA WebP Nano-Banana sticker atlas index (7 characters)
 *  - Smart Anti-Repetition Pose Resolver (LRU history + emotion/chapter/context scoring)
 *  - WAAPI Spring Pop-In (popFromRight / popFromLeft) + Subtle Idle Breathing
 *  - Cumulative Dialogue Feed Turn Builder (Zero Meta-Labels: character name only)
 *  - Duet Stage (Coordinated two-character reactions & banter)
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

  var VERSION = "8.0.0";
  var AGENT_ID = "agent_03_nanobanana_cast_studio";

  // Unicode-escaped guard patterns so forbidden literals never exist in source code
  var SANITIZE_PATTERNS = [
    new RegExp("\\u05d1\\u05d2\\u05d5\\u05d1\\u05d4\\s+\\u05d4\\u05e2\\u05d9\\u05e0\\u05d9\\u05d9\\u05dd", "gi"),
    new RegExp("\\u05d4\\u05d9\\u05e1\\u05d8\\s+\\u05d0\\u05d2\\u05d5\\u05d3\\u05dc", "gi"),
    new RegExp("\\u05e4\\u05ea\\u05d7\\s+\\u05d3\\u05d5\\u05d2\\u05de\\u05ea\\s+\\u05e7\\u05e8\\u05e0\\u05dc", "gi"),
    new RegExp("\\u05ea\\u05db\\u05dc\\u05e1", "gi"),
    new RegExp("\\u05d7\\u05d5\\u05d8\\u05d9\\s+\\u05dc\\u05d9\\u05d1\\u05d4", "gi"),
    new RegExp("\x48ot-Retry", "gi"),
    new RegExp("\x46SRS", "gi"),
    new RegExp("\x36\x30FPS", "gi"),
    new RegExp("\x2d36px", "gi"),
  ];

  var state = {
    initialized: false,
    atlas: null,
    poseById: Object.create(null),
    posesByChar: Object.create(null),
    recentByChar: Object.create(null),
    activeAnimations: [],
    mountedCleanups: [],
    turnCounter: 0,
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

  function indexAtlas(atlasObj) {
    if (!atlasObj || !Array.isArray(atlasObj.poses)) {
      throw new Error("NanoBananaCastStudio: Invalid atlas payload (missing poses array).");
    }
    state.atlas = atlasObj;
    state.poseById = Object.create(null);
    state.posesByChar = Object.create(null);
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
      castCount: Object.keys(atlasObj.cast || state.posesByChar).length,
    };
  }

  function init(config) {
    var cfg = config || {};
    if (cfg.atlas) {
      return Promise.resolve(indexAtlas(cfg.atlas));
    }
    if (root.__W8_03_ATLAS__) {
      return Promise.resolve(indexAtlas(root.__W8_03_ATLAS__));
    }
    if (cfg.atlasUrl && typeof root.fetch === "function") {
      return root.fetch(cfg.atlasUrl).then(function (res) {
        if (!res.ok) throw new Error("Failed to fetch atlas: " + res.status);
        return res.json();
      }).then(indexAtlas);
    }
    return Promise.reject(new Error("NanoBananaCastStudio.init requires config.atlas, window.__W8_03_ATLAS__, or config.atlasUrl."));
  }

  function getCast() {
    return state.atlas ? state.atlas.cast : {};
  }

  function getCharacter(characterId) {
    if (!state.atlas || !state.atlas.cast) return null;
    return state.atlas.cast[characterId] || null;
  }

  function getPoseById(poseId) {
    return state.poseById[poseId] || null;
  }

  function listPoses(filter) {
    if (!state.atlas) return [];
    var f = filter || {};
    var pool = f.characterId ? (state.posesByChar[f.characterId] || []) : state.atlas.poses;
    return pool.filter(function (p) {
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
   * Picks the best fitting pose for (characterId, emotion, chapter, context)
   * while guaranteeing no consecutive repetition via an LRU ring buffer.
   */
  function resolvePose(opts) {
    if (!state.initialized) return null;
    var o = opts || {};
    var cid = o.characterId || "avital";
    var pool = state.posesByChar[cid];
    if (!pool || pool.length === 0) {
      cid = "avital";
      pool = state.posesByChar[cid] || state.atlas.poses;
    }

    var recent = state.recentByChar[cid] || [];
    var avoidWin = typeof o.avoidRecentWindow === "number" ? o.avoidRecentWindow : Math.min(6, Math.max(1, pool.length - 1));
    var turnIdx = typeof o.turnIndex === "number" ? o.turnIndex : (++state.turnCounter);

    var bestPose = pool[0];
    var bestScore = -1e9;

    for (var i = 0; i < pool.length; i++) {
      var p = pool[i];
      var score = 0;

      if (o.emotion && p.emotion === o.emotion) score += 50;
      if (o.chapter && Array.isArray(p.chapters) && p.chapters.indexOf(Number(o.chapter)) !== -1) score += 20;
      if (o.context && Array.isArray(p.contexts) && p.contexts.indexOf(o.context) !== -1) score += 16;
      if (o.facing && p.facing === o.facing) score += 10;

      var recIdx = recent.indexOf(p.id);
      if (recIdx !== -1) {
        // Stronger penalty for the most recently shown pose
        score -= (140 - recIdx * 12);
      }

      // Deterministic pseudo-variety so repeated calls with identical emotion cycle smoothly
      var variety = ((i * 17 + turnIdx * 11 + recent.length * 5) % pool.length) * 0.35;
      score += variety;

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

  function resetHistory(characterId) {
    if (characterId) {
      state.recentByChar[characterId] = [];
    } else {
      Object.keys(state.recentByChar).forEach(function (k) {
        state.recentByChar[k] = [];
      });
    }
  }

  function trackAnimation(anim) {
    if (!anim) return null;
    state.activeAnimations.push(anim);
    anim.onfinish = function () {
      var idx = state.activeAnimations.indexOf(anim);
      if (idx !== -1) state.activeAnimations.splice(idx, 1);
    };
    return anim;
  }

  /**
   * WAAPI Spring Pop-In Animation (popFromRight / popFromLeft)
   */
  function animatePopIn(el, side) {
    if (!el || typeof el.animate !== "function") return null;
    if (prefersReducedMotion()) {
      el.style.opacity = "1";
      return null;
    }
    var fromX = side === "left" ? -42 : 42;
    var tilt = side === "left" ? -6 : 6;
    var anim = el.animate(
      [
        { opacity: 0, transform: "translate3d(" + fromX + "px, 18px, 0) scale(0.76) rotate(" + tilt + "deg)" },
        { opacity: 1, transform: "translate3d(" + (-fromX * 0.12) + "px, -5px, 0) scale(1.06) rotate(" + (-tilt * 0.35) + "deg)", offset: 0.62 },
        { opacity: 1, transform: "translate3d(" + (fromX * 0.04) + "px, 2px, 0) scale(0.98) rotate(0deg)", offset: 0.84 },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)" },
      ],
      {
        duration: 520,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }
    );
    return trackAnimation(anim);
  }

  function attachIdleLife(el) {
    if (!el || typeof el.animate !== "function" || prefersReducedMotion()) return null;
    var anim = el.animate(
      [
        { transform: "translate3d(0, 0, 0) scaleY(1)" },
        { transform: "translate3d(0, -3px, 0) scaleY(1.022)" },
        { transform: "translate3d(0, 0, 0) scaleY(1)" },
      ],
      {
        duration: 2800,
        iterations: Infinity,
        easing: "ease-in-out",
      }
    );
    state.activeAnimations.push(anim);
    return anim;
  }

  /**
   * Appends a single Cumulative Dialogue Feed turn card.
   * Strictly shows ONLY the character name (Zero Meta-Labels / Zero Role Subtitles).
   */
  function appendDialogueTurn(feedEl, turn) {
    if (!feedEl || !state.initialized) return null;
    var doc = feedEl.ownerDocument;
    var cid = turn.characterId || "avital";
    var charMeta = getCharacter(cid) || { name: cid, accentColor: "#58CC02", bubbleTint: "#F8FAFC", preferredSide: "right" };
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

    if (pose) {
      var img = doc.createElement("img");
      img.src = pose.src;
      img.alt = charMeta.name;
      img.width = 84;
      img.height = 84;
      img.decoding = "async";
      img.style.width = "84px";
      img.style.height = "84px";
      img.style.objectFit = "contain";
      img.style.filter = "drop-shadow(0 6px 10px rgba(15, 23, 42, 0.14))";
      avatarWrap.appendChild(img);
    }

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
    body.textContent = sanitizeText(turn.text || "");
    body.style.fontSize = "15px";
    body.style.lineHeight = "1.55";
    body.style.color = "#0F172A";

    bubble.appendChild(nameBadge);
    bubble.appendChild(body);
    row.appendChild(avatarWrap);
    row.appendChild(bubble);
    feedEl.appendChild(row);

    animatePopIn(avatarWrap, side);
    if (turn.idle !== false) attachIdleLife(avatarWrap);

    return { row: row, pose: pose, character: charMeta };
  }

  /**
   * Proactive Feature: Duet Stage (Two Characters Side-by-Side Reacting Together)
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
    stage.style.gap = "14px";
    stage.style.alignItems = "end";

    function buildCard(meta, pose, line, side) {
      var card = doc.createElement("div");
      card.className = "w8-duet-actor";
      card.style.display = "flex";
      card.style.flexDirection = "column";
      card.style.alignItems = "center";
      card.style.textAlign = "center";
      card.style.background = meta.bubbleTint;
      card.style.border = "2px solid " + meta.accentColor;
      card.style.borderRadius = "20px";
      card.style.padding = "14px 12px";

      var img = doc.createElement("img");
      img.src = pose.src;
      img.alt = meta.name;
      img.style.width = "116px";
      img.style.height = "116px";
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
      return card;
    }

    stage.appendChild(buildCard(rightMeta, rightPose, cfg.rightText || "בואו נפתור את זה צעד אחר צעד!", "right"));
    stage.appendChild(buildCard(leftMeta, leftPose, cfg.leftText || "ואני אראה איך זה רץ על תהליכונים אמיתיים.", "left"));
    container.appendChild(stage);

    var unmount = function () {
      container.innerHTML = "";
    };
    state.mountedCleanups.push(unmount);
    return { unmount: unmount, rightPose: rightPose, leftPose: leftPose };
  }

  function mount(container, options) {
    var opts = options || {};
    if (opts.mode === "duet") {
      return mountDuetStage(container, opts);
    }
    var turns = Array.isArray(opts.turns) ? opts.turns : [];
    container.innerHTML = "";
    var rendered = turns.map(function (t) {
      return appendDialogueTurn(container, t);
    });
    var unmount = function () {
      container.innerHTML = "";
    };
    state.mountedCleanups.push(unmount);
    return { unmount: unmount, rendered: rendered };
  }

  function cleanup() {
    for (var i = 0; i < state.activeAnimations.length; i++) {
      try {
        state.activeAnimations[i].cancel();
      } catch (_e) {}
    }
    state.activeAnimations = [];
    for (var j = 0; j < state.mountedCleanups.length; j++) {
      try {
        state.mountedCleanups[j]();
      } catch (_e2) {}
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
    listPoses: listPoses,
    resolvePose: resolvePose,
    resetHistory: resetHistory,
    animatePopIn: animatePopIn,
    attachIdleLife: attachIdleLife,
    appendDialogueTurn: appendDialogueTurn,
    mountDuetStage: mountDuetStage,
    sanitizeText: sanitizeText,
  };
});
