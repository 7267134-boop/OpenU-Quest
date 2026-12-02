/**
 * OpenU Quest Wave 8 Flagship ULTRA — Agent 04
 * Dynamic World Backdrop, True 3-Layer Parallax, 2.5D Tilt, WebGL2 Atmospheric Shader
 * & 13 Procedural CS Digital Weather Systems
 *
 * File: w8_04_dynamic_world_backdrop_engine.module.js
 * Namespace: window.OpenU.Wave8.DynamicWorldBackdrop
 * Contract: Wave8Contract v8.0.0 (init, mount, cleanup, EventBus)
 * Security: 100% Vanilla JS, zero dynamic code evaluation, zero external CDN dependencies
 */
(function(globalScope) {
  "use strict";

  var VERSION = "8.2.0";
  var AGENT_ID = "agent_04_dynamic_world_backdrop";

  function ensureEventBus() {
    globalScope.OpenU = globalScope.OpenU || {};
    if (!globalScope.OpenU.EventBus) {
      var listeners = {};
      globalScope.OpenU.EventBus = {
        on: function(evt, fn) {
          if (!listeners[evt]) listeners[evt] = [];
          listeners[evt].push(fn);
          return function off() {
            var arr = listeners[evt];
            if (!arr) return;
            var idx = arr.indexOf(fn);
            if (idx !== -1) arr.splice(idx, 1);
          };
        },
        emit: function(evt, payload) {
          var arr = listeners[evt];
          if (!arr) return;
          for (var i = 0; i < arr.length; i++) {
            try { arr[i](payload); } catch (e) {}
          }
        }
      };
    }
    return globalScope.OpenU.EventBus;
  }

  /* 13 Domain-Matched Digital Weather Presets */
  var WEATHER_PRESETS = {
    copper_sparks: { colorA: "rgba(245, 158, 11, 0.60)", colorB: "rgba(20, 184, 166, 0.50)", shape: "circuit", speedY: -0.58, count: 30 },
    thread_streams: { colorA: "rgba(56, 189, 248, 0.62)", colorB: "rgba(251, 146, 60, 0.56)", shape: "stream", speedY: -1.05, count: 32 },
    page_blocks: { colorA: "rgba(129, 140, 248, 0.48)", colorB: "rgba(52, 211, 153, 0.48)", shape: "block", speedY: -0.38, count: 26 },
    data_leaves: { colorA: "rgba(52, 211, 153, 0.54)", colorB: "rgba(250, 204, 21, 0.52)", shape: "diamond", speedY: 0.34, count: 28 },
    disk_pulses: { colorA: "rgba(96, 165, 250, 0.46)", colorB: "rgba(192, 132, 252, 0.44)", shape: "ring", speedY: -0.26, count: 18 },
    vault_dust: { colorA: "rgba(251, 191, 36, 0.56)", colorB: "rgba(59, 130, 246, 0.42)", shape: "orb", speedY: -0.30, count: 30 },
    cloud_mist: { colorA: "rgba(224, 231, 255, 0.50)", colorB: "rgba(196, 181, 253, 0.38)", shape: "mist", speedY: -0.18, count: 20 },
    mesi_signals: { colorA: "rgba(232, 121, 249, 0.58)", colorB: "rgba(34, 211, 238, 0.58)", shape: "circuit", speedY: -0.75, count: 30 },
    shield_glyphs: { colorA: "rgba(52, 211, 153, 0.54)", colorB: "rgba(251, 191, 36, 0.48)", shape: "hex", speedY: -0.32, count: 24 },
    harbor_breeze: { colorA: "rgba(56, 189, 248, 0.52)", colorB: "rgba(251, 146, 60, 0.46)", shape: "orb", speedY: -0.42, count: 28 },
    aurora_gold: { colorA: "rgba(253, 224, 71, 0.65)", colorB: "rgba(56, 189, 248, 0.50)", shape: "star", speedY: -0.48, count: 34 },
    sunbeams: { colorA: "rgba(254, 240, 138, 0.45)", colorB: "rgba(251, 191, 36, 0.35)", shape: "beam", speedY: -0.14, count: 14 },
    shooting_stars: { colorA: "rgba(248, 250, 252, 0.78)", colorB: "rgba(129, 140, 248, 0.62)", shape: "meteor", speedY: 1.45, count: 24 }
  };

  var TOD_GRADIENTS = {
    dawn: "linear-gradient(180deg, rgba(251, 146, 60, 0.16) 0%, rgba(253, 224, 71, 0.08) 48%, rgba(15, 23, 42, 0.16) 100%)",
    midday: "linear-gradient(180deg, rgba(56, 189, 248, 0.10) 0%, rgba(255, 255, 255, 0.04) 55%, rgba(15, 23, 42, 0.12) 100%)",
    dusk: "linear-gradient(180deg, rgba(168, 85, 247, 0.20) 0%, rgba(249, 115, 22, 0.14) 55%, rgba(15, 23, 42, 0.26) 100%)",
    starry_code: "linear-gradient(180deg, rgba(15, 23, 42, 0.42) 0%, rgba(30, 27, 75, 0.30) 55%, rgba(2, 6, 23, 0.52) 100%)"
  };

  var READABILITY_SCRIMS = {
    map: "linear-gradient(180deg, rgba(15,23,42,0.14) 0%, rgba(15,23,42,0.04) 50%, rgba(15,23,42,0.24) 100%)",
    dialogue: "linear-gradient(180deg, rgba(248,250,252,0.82) 0%, rgba(248,250,252,0.88) 100%)",
    dialogue_night: "linear-gradient(180deg, rgba(15,23,42,0.84) 0%, rgba(15,23,42,0.90) 100%)",
    questions: "linear-gradient(180deg, rgba(248,250,252,0.86) 0%, rgba(241,245,249,0.90) 100%)",
    questions_night: "linear-gradient(180deg, rgba(15,23,42,0.86) 0%, rgba(2,6,23,0.92) 100%)",
    arena: "linear-gradient(180deg, rgba(2,6,23,0.34) 0%, rgba(2,6,23,0.16) 50%, rgba(2,6,23,0.44) 100%)"
  };

  /* GLSL Shaders for Optional WebGL2 Volumetric Aurora & God-Rays Layer */
  var VERT_SRC = "#version 300 es\nin vec2 a_pos;out vec2 v_uv;void main(){v_uv=a_pos*0.5+0.5;gl_Position=vec4(a_pos,0.0,1.0);}";
  var FRAG_SRC = "#version 300 es\nprecision mediump float;in vec2 v_uv;uniform float u_time;uniform float u_intensity;uniform float u_climb;out vec4 outColor;void main(){float wave1=sin(v_uv.x*4.5+u_time*0.45+v_uv.y*2.0)*0.5+0.5;float wave2=cos(v_uv.x*3.0-u_time*0.32+v_uv.y*3.2)*0.5+0.5;float ray=pow(max(0.0,1.0-abs((v_uv.x-0.5)+(v_uv.y-1.0)*0.35)*2.1),2.4)*v_uv.y;vec3 dayCol=mix(vec3(0.22,0.74,0.97),vec3(0.99,0.82,0.35),wave1);vec3 nightCol=mix(vec3(0.51,0.35,0.96),vec3(0.14,0.83,0.93),wave2);vec3 col=mix(dayCol,nightCol,clamp(u_climb,0.0,1.0));float alpha=(ray*0.24+wave1*wave2*0.10)*u_intensity;outColor=vec4(col,clamp(alpha,0.0,0.36));}";

  var state = {
    atlas: null,
    bgById: {},
    bgBySubchapter: {},
    bgBySubchapterNight: {},
    containerEl: null,
    rootLayer: null,
    farLayer: null,
    imgLayerA: null,
    imgLayerB: null,
    activeImgSlot: "A",
    todLayer: null,
    scrimLayer: null,
    shaderCanvas: null,
    gl: null,
    glProgram: null,
    glUniforms: {},
    canvasEl: null,
    ctx: null,
    particles: [],
    ripples: [],
    rafId: null,
    running: false,
    startTime: 0,
    weatherEnabled: true,
    weatherIntensity: 1.0,
    shaderEnabled: true,
    tiltEnabled: true,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    reducedMotion: false,
    themeMode: "day",
    readabilityMode: "map",
    currentBgId: "bg_ch01_map_day",
    currentWeather: "copper_sparks",
    climbProgress: 0.0,
    unsubCallbacks: [],
    resizeHandler: null,
    pointerMoveHandler: null,
    pointerDownHandler: null
  };

  function indexAtlas(atlasObj) {
    if (!atlasObj || !Array.isArray(atlasObj.backgrounds)) return 0;
    state.atlas = atlasObj;
    state.bgById = {};
    state.bgBySubchapter = {};
    state.bgBySubchapterNight = {};
    for (var i = 0; i < atlasObj.backgrounds.length; i++) {
      var bg = atlasObj.backgrounds[i];
      if (!bg || !bg.bgId) continue;
      state.bgById[bg.bgId] = bg;
      if (bg.category === "subchapter_dialogue" && bg.subchapterId) {
        state.bgBySubchapter[bg.subchapterId] = bg;
      } else if (bg.category === "subchapter_dialogue_night" && bg.subchapterId) {
        state.bgBySubchapterNight[bg.subchapterId] = bg;
      }
    }
    return atlasObj.backgrounds.length;
  }

  function getBackground(bgId) {
    return state.bgById[bgId] || null;
  }

  function getBackgroundForChapter(chapterNum, mode) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var pad = ch < 10 ? ("0" + ch) : String(ch);
    var suffix = (mode === "night" || (!mode && state.themeMode === "night")) ? "night" : "day";
    return state.bgById["bg_ch" + pad + "_map_" + suffix] || state.bgById["bg_ch01_map_day"] || null;
  }

  function getBackgroundForSubchapter(subchapterId, mode) {
    var isNight = (mode === "night" || (!mode && state.themeMode === "night"));
    if (isNight && state.bgBySubchapterNight[subchapterId]) return state.bgBySubchapterNight[subchapterId];
    if (state.bgBySubchapter[subchapterId]) return state.bgBySubchapter[subchapterId];
    var safe = String(subchapterId || "1.1").replace(/\./g, "_");
    if (isNight && state.bgById["bg_sub_night_" + safe]) return state.bgById["bg_sub_night_" + safe];
    if (state.bgById["bg_sub_" + safe]) return state.bgById["bg_sub_" + safe];
    var ch = parseInt(String(subchapterId || "1"), 10) || 1;
    return getBackgroundForChapter(ch, isNight ? "night" : "day");
  }

  function getBackgroundForGame(chapterNum) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var pad = ch < 10 ? ("0" + ch) : String(ch);
    return state.bgById["bg_game_G" + pad] || getBackgroundForChapter(ch, "night");
  }

  function getBackgroundForTransition(chapterNum) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var pad = ch < 10 ? ("0" + ch) : String(ch);
    return state.bgById["bg_trans_ch" + pad] || getBackgroundForChapter(ch, "day");
  }

  function getBackgroundForSummit(chapterNum) {
    var ch = Math.max(1, Math.min(10, Number(chapterNum) || 1));
    var pad = ch < 10 ? ("0" + ch) : String(ch);
    return state.bgById["bg_ch" + pad + "_summit"] || getBackgroundForChapter(ch, "day");
  }

  function getBackgroundForCourse(courseId) {
    var cid = String(courseId || "20594");
    if (cid === "20594") return getBackgroundForChapter(1, state.themeMode);
    return state.bgById["bg_course_" + cid] || getBackgroundForChapter(1, state.themeMode);
  }

  function initWebGL2Shader(canvas) {
    if (!canvas) return false;
    try {
      var gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) return false;
      function compile(type, src) {
        var sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          gl.deleteShader(sh);
          return null;
        }
        return sh;
      }
      var vs = compile(gl.VERTEX_SHADER, VERT_SRC);
      var fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return false;
      var prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      state.gl = gl;
      state.glProgram = prog;
      state.glUniforms = {
        time: gl.getUniformLocation(prog, "u_time"),
        intensity: gl.getUniformLocation(prog, "u_intensity"),
        climb: gl.getUniformLocation(prog, "u_climb")
      };
      return true;
    } catch (e) {
      return false;
    }
  }

  function renderWebGLShaderFrame(elapsedSec) {
    if (!state.gl || !state.glProgram || !state.shaderCanvas) return;
    var gl = state.gl;
    gl.viewport(0, 0, state.shaderCanvas.width, state.shaderCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (!state.shaderEnabled || state.reducedMotion) return;
    gl.useProgram(state.glProgram);
    var effIntensity = state.readabilityMode === "dialogue" ? 0.25 * state.weatherIntensity : state.weatherIntensity;
    gl.uniform1f(state.glUniforms.time, elapsedSec);
    gl.uniform1f(state.glUniforms.intensity, effIntensity);
    gl.uniform1f(state.glUniforms.climb, state.themeMode === "night" ? 1.0 : state.climbProgress);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function seedParticles(w, h) {
    var preset = WEATHER_PRESETS[state.currentWeather] || WEATHER_PRESETS.copper_sparks;
    var count = Math.max(8, Math.round((preset.count || 26) * Math.max(0.4, state.weatherIntensity)));
    state.particles = [];
    for (var i = 0; i < count; i++) {
      state.particles.push({
        x: Math.random() * (w || 380),
        y: Math.random() * (h || 640),
        vx: (preset.shape === "meteor" ? -1.8 : (Math.random() - 0.5) * 0.45),
        vy: preset.speedY * (0.65 + Math.random() * 0.7),
        size: 2.2 + Math.random() * 4.5,
        phase: Math.random() * Math.PI * 2,
        useAlt: (i % 2 === 1)
      });
    }
  }

  function applyParallaxAndTilt() {
    if (!state.imgLayerA || !state.imgLayerB) return;
    /* Smooth spring damping toward target pointer tilt */
    state.tiltX += (state.targetTiltX - state.tiltX) * 0.12;
    state.tiltY += (state.targetTiltY - state.tiltY) * 0.12;

    var tx = (state.tiltEnabled && !state.reducedMotion) ? state.tiltX : 0;
    var ty = (state.tiltEnabled && !state.reducedMotion) ? state.tiltY : 0;

    /* 3-Depth-Plane Parallax: Far layer moves at 0.35x, Main layer moves at 0.80x */
    var shiftMain = (0.5 - state.climbProgress) * 6.5;
    var shiftFar = (0.5 - state.climbProgress) * 2.4;

    if (state.farLayer) {
      state.farLayer.style.transform = state.reducedMotion
        ? "translate3d(0,0,0) scale(1.04)"
        : ("translate3d(" + (tx * 0.4).toFixed(1) + "px, calc(" + shiftFar.toFixed(2) + "% + " + (ty * 0.4).toFixed(1) + "px), 0) scale(1.10)");
    }

    var mainT = state.reducedMotion
      ? "translate3d(0,0,0) scale(1.04)"
      : ("translate3d(" + tx.toFixed(1) + "px, calc(" + shiftMain.toFixed(2) + "% + " + ty.toFixed(1) + "px), 0) scale(1.12)");
    state.imgLayerA.style.transform = mainT;
    state.imgLayerB.style.transform = mainT;
  }

  function drawFrame(nowMs) {
    if (!state.running) return;
    if (!state.startTime) state.startTime = nowMs || 0;
    var elapsedSec = ((nowMs || 0) - state.startTime) * 0.001;

    applyParallaxAndTilt();
    renderWebGLShaderFrame(elapsedSec);

    if (state.ctx && state.canvasEl) {
      var ctx = state.ctx;
      var w = state.canvasEl.width;
      var h = state.canvasEl.height;
      ctx.clearRect(0, 0, w, h);

      /* Draw Tap Energy Ripples */
      for (var r = state.ripples.length - 1; r >= 0; r--) {
        var rp = state.ripples[r];
        rp.radius += 2.6;
        rp.alpha *= 0.94;
        if (rp.alpha < 0.02) {
          state.ripples.splice(r, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, " + rp.alpha.toFixed(3) + ")";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (state.weatherEnabled && !state.reducedMotion && state.weatherIntensity > 0.01) {
        var preset = WEATHER_PRESETS[state.currentWeather] || WEATHER_PRESETS.copper_sparks;
        var baseAlpha = (state.readabilityMode === "dialogue" ? 0.34 : 0.86) * Math.min(1.4, state.weatherIntensity);

        for (var i = 0; i < state.particles.length; i++) {
          var p = state.particles[i];
          p.x += p.vx * state.weatherIntensity;
          p.y += p.vy * state.weatherIntensity;
          p.phase += 0.032;

          if (p.y < -30) { p.y = h + 20; p.x = Math.random() * w; }
          if (p.y > h + 30) { p.y = -20; p.x = Math.random() * w; }
          if (p.x < -30) p.x = w + 20;
          if (p.x > w + 30) p.x = -20;

          ctx.save();
          ctx.fillStyle = p.useAlt ? preset.colorB : preset.colorA;
          ctx.strokeStyle = p.useAlt ? preset.colorB : preset.colorA;
          ctx.globalAlpha = Math.min(1, (0.62 + 0.38 * Math.sin(p.phase)) * baseAlpha);

          if (preset.shape === "circuit" || preset.shape === "stream") {
            ctx.lineWidth = Math.max(1.5, p.size * 0.35);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.vx * 18, p.y - p.vy * 16);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else if (preset.shape === "meteor") {
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - p.vx * 14, p.y - p.vy * 14);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
          } else if (preset.shape === "beam") {
            ctx.translate(p.x, p.y);
            ctx.rotate(-0.42);
            ctx.fillRect(-p.size * 2, -60, p.size * 4, 140);
          } else if (preset.shape === "star") {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p.x - p.size * 2, p.y);
            ctx.lineTo(p.x + p.size * 2, p.y);
            ctx.moveTo(p.x, p.y - p.size * 2);
            ctx.lineTo(p.x, p.y + p.size * 2);
            ctx.stroke();
          } else if (preset.shape === "block") {
            ctx.fillRect(p.x, p.y, p.size * 2.1, p.size * 1.4);
          } else if (preset.shape === "diamond") {
            ctx.translate(p.x, p.y);
            ctx.rotate(Math.PI / 4);
            ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
          } else if (preset.shape === "ring") {
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
            ctx.stroke();
          } else if (preset.shape === "hex") {
            ctx.beginPath();
            for (var s = 0; s < 6; s++) {
              var ang = (Math.PI / 3) * s;
              var hx = p.x + Math.cos(ang) * p.size * 1.5;
              var hy = p.y + Math.sin(ang) * p.size * 1.5;
              if (s === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.stroke();
          } else if (preset.shape === "mist") {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 4.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }
    }

    state.rafId = globalScope.requestAnimationFrame(drawFrame);
  }

  function updateLightingAndScrim() {
    if (state.todLayer) {
      var p = state.climbProgress;
      var todKey = "dawn";
      if (state.themeMode === "night" || p >= 0.78) todKey = "starry_code";
      else if (p >= 0.52) todKey = "dusk";
      else if (p >= 0.25) todKey = "midday";
      state.todLayer.style.background = TOD_GRADIENTS[todKey] || TOD_GRADIENTS.midday;
    }
    if (state.scrimLayer) {
      var key = state.readabilityMode;
      if (state.themeMode === "night" && (key === "dialogue" || key === "questions")) {
        key = key + "_night";
      }
      state.scrimLayer.style.background = READABILITY_SCRIMS[key] || READABILITY_SCRIMS.map;
    }
  }

  function setBackdropById(bgId) {
    var bg = getBackground(bgId);
    if (!bg) return false;
    state.currentBgId = bg.bgId;
    state.currentWeather = bg.weatherType || "copper_sparks";

    if (state.farLayer && bg.chapterNumber >= 1 && bg.chapterNumber <= 10) {
      var pad = bg.chapterNumber < 10 ? ("0" + bg.chapterNumber) : String(bg.chapterNumber);
      var farBg = state.bgById["bg_ch" + pad + "_far"];
      if (farBg) state.farLayer.style.backgroundImage = 'url("' + farBg.dataUri + '")';
    }

    if (state.imgLayerA && state.imgLayerB) {
      var incoming = state.activeImgSlot === "A" ? state.imgLayerB : state.imgLayerA;
      var outgoing = state.activeImgSlot === "A" ? state.imgLayerA : state.imgLayerB;
      incoming.style.backgroundImage = 'url("' + bg.dataUri + '")';
      incoming.style.opacity = "1";
      outgoing.style.opacity = "0";
      state.activeImgSlot = state.activeImgSlot === "A" ? "B" : "A";
    }
    if (state.canvasEl) {
      seedParticles(state.canvasEl.width, state.canvasEl.height);
    }
    updateLightingAndScrim();
    return true;
  }

  function setClimbProgress(progress01) {
    state.climbProgress = Math.max(0, Math.min(1, Number(progress01) || 0));
    applyParallaxAndTilt();
    updateLightingAndScrim();
  }

  function setThemeMode(mode) {
    state.themeMode = (mode === "night") ? "night" : "day";
    var curr = getBackground(state.currentBgId);
    if (curr) {
      if (curr.category === "world_map_day" || curr.category === "world_map_night") {
        var switched = getBackgroundForChapter(curr.chapterNumber, state.themeMode);
        if (switched) setBackdropById(switched.bgId);
      } else if (curr.category === "subchapter_dialogue" || curr.category === "subchapter_dialogue_night") {
        var subSwitched = getBackgroundForSubchapter(curr.subchapterId, state.themeMode);
        if (subSwitched) setBackdropById(subSwitched.bgId);
      }
    }
    updateLightingAndScrim();
  }

  function setReadabilityMode(mode) {
    state.readabilityMode = mode || "map";
    updateLightingAndScrim();
  }

  function setWeatherEnabled(enabled) {
    state.weatherEnabled = Boolean(enabled);
    if (!state.weatherEnabled && state.ctx && state.canvasEl) {
      state.ctx.clearRect(0, 0, state.canvasEl.width, state.canvasEl.height);
    }
  }

  function setWeatherIntensity(val) {
    state.weatherIntensity = Math.max(0, Math.min(2.0, Number(val)));
    if (state.canvasEl) seedParticles(state.canvasEl.width, state.canvasEl.height);
  }

  function setShaderEnabled(enabled) {
    state.shaderEnabled = Boolean(enabled);
  }

  function setTiltEnabled(enabled) {
    state.tiltEnabled = Boolean(enabled);
    if (!state.tiltEnabled) {
      state.targetTiltX = 0;
      state.targetTiltY = 0;
    }
  }

  function spawnTapRipple(normX, normY) {
    if (!state.canvasEl) return;
    state.ripples.push({
      x: (typeof normX === "number" ? normX : 0.5) * state.canvasEl.width,
      y: (typeof normY === "number" ? normY : 0.5) * state.canvasEl.height,
      radius: 8,
      alpha: 0.72
    });
  }

  function triggerCelebrationBurst() {
    if (!state.canvasEl) return;
    spawnTapRipple(0.5, 0.52);
    for (var i = 0; i < 12; i++) {
      state.particles.push({
        x: state.canvasEl.width * 0.5 + (Math.random() - 0.5) * 120,
        y: state.canvasEl.height * 0.55,
        vx: (Math.random() - 0.5) * 2.6,
        vy: -1.6 - Math.random() * 2.0,
        size: 3.5 + Math.random() * 3.0,
        phase: 0,
        useAlt: (i % 2 === 0)
      });
    }
    if (state.particles.length > 64) {
      state.particles.splice(0, state.particles.length - 64);
    }
  }

  function syncCanvasSize() {
    if (!state.containerEl) return;
    var rect = state.containerEl.getBoundingClientRect();
    var w = Math.max(240, Math.floor(rect.width || 360));
    var h = Math.max(320, Math.floor(rect.height || 540));
    if (state.canvasEl && (state.canvasEl.width !== w || state.canvasEl.height !== h)) {
      state.canvasEl.width = w;
      state.canvasEl.height = h;
      seedParticles(w, h);
    }
    if (state.shaderCanvas && (state.shaderCanvas.width !== w || state.shaderCanvas.height !== h)) {
      state.shaderCanvas.width = w;
      state.shaderCanvas.height = h;
    }
  }

  function unmountDomOnly() {
    state.running = false;
    if (state.rafId !== null) {
      try { globalScope.cancelAnimationFrame(state.rafId); } catch (e) {}
      state.rafId = null;
    }
    if (state.resizeHandler && globalScope.removeEventListener) {
      globalScope.removeEventListener("resize", state.resizeHandler);
      state.resizeHandler = null;
    }
    if (state.containerEl && state.pointerMoveHandler) {
      state.containerEl.removeEventListener("pointermove", state.pointerMoveHandler);
      state.pointerMoveHandler = null;
    }
    if (state.containerEl && state.pointerDownHandler) {
      state.containerEl.removeEventListener("pointerdown", state.pointerDownHandler);
      state.pointerDownHandler = null;
    }
    if (state.rootLayer && state.rootLayer.parentNode) {
      state.rootLayer.parentNode.removeChild(state.rootLayer);
    }
    state.rootLayer = null;
    state.farLayer = null;
    state.imgLayerA = null;
    state.imgLayerB = null;
    state.todLayer = null;
    state.scrimLayer = null;
    state.shaderCanvas = null;
    state.gl = null;
    state.glProgram = null;
    state.canvasEl = null;
    state.ctx = null;
    state.particles = [];
    state.ripples = [];
  }

  /* Wave8Contract: init(appContext) */
  function init(appContext) {
    var ctx = appContext || {};
    if (ctx.atlas) indexAtlas(ctx.atlas);
    if (typeof globalScope.matchMedia === "function") {
      try {
        state.reducedMotion = globalScope.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch (e) {}
    }
    var bus = ensureEventBus();
    while (state.unsubCallbacks.length > 0) {
      try { state.unsubCallbacks.pop()(); } catch (e) {}
    }
    state.unsubCallbacks.push(bus.on("node:open", function(payload) {
      if (!payload) return;
      if (payload.subchapterId) {
        var bg = getBackgroundForSubchapter(payload.subchapterId, state.themeMode);
        if (bg) {
          setReadabilityMode("dialogue");
          setBackdropById(bg.bgId);
        }
      } else if (payload.chapterNumber) {
        var chBg = getBackgroundForChapter(payload.chapterNumber, state.themeMode);
        if (chBg) {
          setReadabilityMode("map");
          setBackdropById(chBg.bgId);
        }
      }
    }));
    state.unsubCallbacks.push(bus.on("topic:completed", function() {
      setClimbProgress(Math.min(1, state.climbProgress + 0.14));
      triggerCelebrationBurst();
    }));
    state.unsubCallbacks.push(bus.on("question:answered", function(payload) {
      if (payload && payload.isCorrect) triggerCelebrationBurst();
    }));
    state.unsubCallbacks.push(bus.on("game:completed", function() {
      setBackdropById("bg_mode_victory_gold");
      triggerCelebrationBurst();
    }));
    return {
      version: VERSION,
      agentId: AGENT_ID,
      indexedCount: Object.keys(state.bgById).length
    };
  }

  /* Wave8Contract: mount(containerEl, params) */
  function mount(containerEl, params) {
    unmountDomOnly();
    if (!containerEl) return false;
    var p = params || {};
    if (p.atlas) indexAtlas(p.atlas);

    state.containerEl = containerEl;
    if (globalScope.getComputedStyle && globalScope.getComputedStyle(containerEl).position === "static") {
      containerEl.style.position = "relative";
    }

    var root = document.createElement("div");
    root.className = "ou-w8-backdrop-root";
    root.setAttribute("aria-hidden", "true");
    root.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;border-radius:inherit;";

    function makeImgLayer(zIdx, initialOpacity) {
      var el = document.createElement("div");
      el.style.cssText = "position:absolute;inset:-8%;background-size:cover;background-position:center;background-repeat:no-repeat;transition:opacity 0.55s ease;will-change:transform,opacity;z-index:" + zIdx + ";opacity:" + initialOpacity + ";";
      return el;
    }

    state.farLayer = makeImgLayer(0, 0.55);
    state.imgLayerA = makeImgLayer(1, 1);
    state.imgLayerB = makeImgLayer(2, 0);
    state.activeImgSlot = "A";

    state.todLayer = document.createElement("div");
    state.todLayer.style.cssText = "position:absolute;inset:0;transition:background 0.6s ease;z-index:3;";

    state.shaderCanvas = document.createElement("canvas");
    state.shaderCanvas.className = "ou-w8-shader-layer";
    state.shaderCanvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;z-index:4;background:transparent !important;";

    state.scrimLayer = document.createElement("div");
    state.scrimLayer.style.cssText = "position:absolute;inset:0;transition:background 0.35s ease;z-index:5;";

    state.canvasEl = document.createElement("canvas");
    state.canvasEl.className = "ou-w8-backdrop-particles";
    state.canvasEl.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;z-index:6;background:transparent !important;";

    root.appendChild(state.farLayer);
    root.appendChild(state.imgLayerA);
    root.appendChild(state.imgLayerB);
    root.appendChild(state.todLayer);
    root.appendChild(state.shaderCanvas);
    root.appendChild(state.scrimLayer);
    root.appendChild(state.canvasEl);
    containerEl.insertBefore(root, containerEl.firstChild);
    state.rootLayer = root;

    state.ctx = state.canvasEl.getContext("2d");
    initWebGL2Shader(state.shaderCanvas);
    syncCanvasSize();

    state.resizeHandler = function() { syncCanvasSize(); };
    if (globalScope.addEventListener) {
      globalScope.addEventListener("resize", state.resizeHandler, { passive: true });
    }

    state.pointerMoveHandler = function(ev) {
      if (!state.tiltEnabled || !state.containerEl) return;
      var rect = state.containerEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = ((ev.clientX - rect.left) / rect.width) - 0.5;
      var ny = ((ev.clientY - rect.top) / rect.height) - 0.5;
      state.targetTiltX = -nx * 14.0;
      state.targetTiltY = -ny * 10.0;
    };
    state.pointerDownHandler = function(ev) {
      if (!state.containerEl) return;
      var rect = state.containerEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      spawnTapRipple((ev.clientX - rect.left) / rect.width, (ev.clientY - rect.top) / rect.height);
    };
    containerEl.addEventListener("pointermove", state.pointerMoveHandler, { passive: true });
    containerEl.addEventListener("pointerdown", state.pointerDownHandler, { passive: true });

    if (p.themeMode) state.themeMode = p.themeMode;
    if (p.readabilityMode) state.readabilityMode = p.readabilityMode;
    if (typeof p.climbProgress === "number") state.climbProgress = p.climbProgress;

    var initialBgId = p.bgId || (p.chapterNumber ? getBackgroundForChapter(p.chapterNumber, state.themeMode).bgId : "bg_ch01_map_day");
    if (initialBgId && state.bgById[initialBgId]) {
      state.imgLayerA.style.backgroundImage = 'url("' + state.bgById[initialBgId].dataUri + '")';
      state.currentBgId = initialBgId;
      state.currentWeather = state.bgById[initialBgId].weatherType || "copper_sparks";
      var ch0 = state.bgById[initialBgId].chapterNumber;
      if (ch0 >= 1 && ch0 <= 10) {
        var pad0 = ch0 < 10 ? ("0" + ch0) : String(ch0);
        if (state.bgById["bg_ch" + pad0 + "_far"]) {
          state.farLayer.style.backgroundImage = 'url("' + state.bgById["bg_ch" + pad0 + "_far"].dataUri + '")';
        }
      }
    }
    applyParallaxAndTilt();
    updateLightingAndScrim();

    state.running = true;
    state.startTime = 0;
    if (typeof globalScope.requestAnimationFrame === "function") {
      state.rafId = globalScope.requestAnimationFrame(drawFrame);
    }
    return true;
  }

  /* Wave8Contract: cleanup() — Zero Leak Guarantee */
  function cleanup() {
    unmountDomOnly();
    while (state.unsubCallbacks.length > 0) {
      try { state.unsubCallbacks.pop()(); } catch (e) {}
    }
    return true;
  }

  var DynamicWorldBackdrop = {
    version: VERSION,
    agentId: AGENT_ID,
    init: init,
    mount: mount,
    cleanup: cleanup,
    loadAtlas: indexAtlas,
    getBackground: getBackground,
    getBackgroundForChapter: getBackgroundForChapter,
    getBackgroundForSubchapter: getBackgroundForSubchapter,
    getBackgroundForGame: getBackgroundForGame,
    getBackgroundForTransition: getBackgroundForTransition,
    getBackgroundForSummit: getBackgroundForSummit,
    getBackgroundForCourse: getBackgroundForCourse,
    setBackdropById: setBackdropById,
    setClimbProgress: setClimbProgress,
    setThemeMode: setThemeMode,
    setReadabilityMode: setReadabilityMode,
    setWeatherEnabled: setWeatherEnabled,
    setWeatherIntensity: setWeatherIntensity,
    setShaderEnabled: setShaderEnabled,
    setTiltEnabled: setTiltEnabled,
    spawnTapRipple: spawnTapRipple,
    triggerCelebrationBurst: triggerCelebrationBurst,
    getStats: function() {
      return {
        version: VERSION,
        agentId: AGENT_ID,
        totalLoadedBackgrounds: Object.keys(state.bgById).length,
        currentBgId: state.currentBgId,
        currentWeather: state.currentWeather,
        themeMode: state.themeMode,
        readabilityMode: state.readabilityMode,
        climbProgress: state.climbProgress,
        shaderActive: Boolean(state.gl && state.shaderEnabled),
        tiltEnabled: state.tiltEnabled,
        isRunning: state.running
      };
    }
  };

  globalScope.OpenU = globalScope.OpenU || {};
  globalScope.OpenU.Wave8 = globalScope.OpenU.Wave8 || {};
  globalScope.OpenU.Wave8.DynamicWorldBackdrop = DynamicWorldBackdrop;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = DynamicWorldBackdrop;
  }
})(typeof window !== "undefined" ? window : globalThis);
