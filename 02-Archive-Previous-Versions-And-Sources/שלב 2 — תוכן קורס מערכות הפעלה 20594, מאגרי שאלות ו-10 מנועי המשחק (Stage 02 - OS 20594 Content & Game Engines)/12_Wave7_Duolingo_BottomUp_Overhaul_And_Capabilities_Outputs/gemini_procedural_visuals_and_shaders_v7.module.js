/**
 * OpenU Quest — Wave 7 Agent 11: Extreme Procedural Visuals, WebGL2 Shaders,
 * Manim-Style Math Interpolation, Isometric 2.5D & Spring Physics Engine
 *
 * File: gemini_procedural_visuals_and_shaders_v7.module.js
 * Namespace: window.OpenU.GeminiExtremeVisualsHarvesterV7 (alias: window.OpenU.ProceduralVisualsV7)
 * Security: 100% Vanilla JS, Zero dynamic code evaluation, Zero external CDN dependencies.
 * Resource Safety: Every mounted engine returns a deterministic destroy() handle cancelling rAF & listeners.
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  // =========================================================================
  // 1. WEBGL 2.0 / GLSL FRAGMENT SHADER STUDIO (WITH CANVAS 2D FALLBACK)
  // =========================================================================
  const VERTEX_SHADER_SRC = `#version 300 es
    in vec2 a_pos;
    out vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADERS = {
    sdf_cpu_raymarch: `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 outColor;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_pointer;
      uniform float u_intensity;

      mat2 rot(float a) {
        float s = sin(a), c = cos(a);
        return mat2(c, -s, s, c);
      }
      float sdRoundBox(vec3 p, vec3 b, float r) {
        vec3 q = abs(p) - b;
        return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
      }
      float sdTorus(vec3 p, vec2 t) {
        vec2 q = vec2(length(p.xz) - t.x, p.y);
        return length(q) - t.y;
      }
      float smin(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }
      float map(vec3 p) {
        vec3 q = p;
        q.xz *= rot(u_time * 0.55 + (u_pointer.x - 0.5) * 2.2);
        q.yz *= rot(0.45 + (u_pointer.y - 0.5) * 1.4);
        float core = sdRoundBox(q, vec3(0.55, 0.16, 0.55), 0.09);
        vec3 r1 = p;
        r1.xy *= rot(u_time * 0.7);
        r1.yz *= rot(0.8);
        float ring1 = sdTorus(r1, vec2(1.05, 0.045));
        vec3 r2 = p;
        r2.xz *= rot(-u_time * 0.5);
        r2.xy *= rot(1.25);
        float ring2 = sdTorus(r2, vec2(1.28, 0.032));
        return smin(core, min(ring1, ring2), 0.12 * u_intensity);
      }
      vec3 calcNormal(vec3 p) {
        vec2 e = vec2(0.002, 0.0);
        return normalize(vec3(
          map(p + e.xyy) - map(p - e.xyy),
          map(p + e.yxy) - map(p - e.yxy),
          map(p + e.yyx) - map(p - e.yyx)
        ));
      }
      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
        vec3 ro = vec3(0.0, 0.0, 3.3);
        vec3 rd = normalize(vec3(uv, -1.55));
        float t = 0.0;
        float glow = 0.0;
        bool hit = false;
        for (int i = 0; i < 64; i++) {
          vec3 p = ro + rd * t;
          float d = map(p);
          glow += 0.012 / (0.04 + abs(d));
          if (d < 0.002) { hit = true; break; }
          if (t > 8.0) break;
          t += d;
        }
        vec3 bg = mix(vec3(0.96, 0.98, 1.0), vec3(0.90, 0.95, 1.0), uv.y + 0.5);
        vec3 col = bg;
        if (hit) {
          vec3 p = ro + rd * t;
          vec3 n = calcNormal(p);
          vec3 l = normalize(vec3(1.5, 2.2, 2.0));
          float diff = max(dot(n, l), 0.0);
          float spec = pow(max(dot(reflect(-l, n), -rd), 0.0), 32.0);
          float fres = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
          vec3 base = mix(vec3(0.06, 0.58, 0.92), vec3(0.39, 0.40, 0.95), 0.5 + 0.5 * n.y);
          col = base * (0.35 + 0.75 * diff) + vec3(0.95, 0.98, 1.0) * spec * 0.75 + vec3(0.10, 0.85, 0.72) * fres * 0.55;
        } else {
          col = mix(bg, vec3(0.05, 0.65, 0.91), clamp(glow * 0.045, 0.0, 0.45));
        }
        outColor = vec4(col, 1.0);
      }
    `,

    silicon_wafer: `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 outColor;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_pointer;
      uniform float u_intensity;

      vec3 palette(float t) {
        vec3 a = vec3(0.55, 0.68, 0.88);
        vec3 b = vec3(0.35, 0.25, 0.22);
        vec3 c = vec3(1.0, 1.0, 1.0);
        vec3 d = vec3(0.02, 0.22, 0.48);
        return a + b * cos(6.28318 * (c * t + d));
      }
      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
        vec2 grid = fract(uv * (6.0 + 4.0 * u_intensity)) - 0.5;
        vec2 id = floor(uv * (6.0 + 4.0 * u_intensity));
        float distEdge = max(abs(grid.x), abs(grid.y));
        float trace = smoothstep(0.46, 0.49, distEdge);
        float pulse = 0.5 + 0.5 * sin(u_time * 3.2 - length(id) * 0.75 + (u_pointer.x * 6.0));
        float radial = length(uv - (u_pointer - 0.5));
        vec3 irid = palette(radial * 0.9 + u_time * 0.14);
        vec3 bg = mix(vec3(0.97, 0.99, 1.0), irid * 0.92, 0.35);
        vec3 lineCol = mix(vec3(0.06, 0.58, 0.92), vec3(0.39, 0.40, 0.95), pulse);
        vec3 col = mix(bg, lineCol, trace * (0.45 + 0.55 * pulse));
        float node = smoothstep(0.14, 0.08, length(grid));
        col = mix(col, vec3(0.06, 0.73, 0.51), node * pulse * 0.85);
        outColor = vec4(col, 1.0);
      }
    `,

    memory_metaballs: `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 outColor;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_pointer;
      uniform float u_intensity;

      float smin(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }
      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
        float d = 10.0;
        for (int i = 0; i < 6; i++) {
          float fi = float(i);
          float ang = u_time * (0.65 + fi * 0.14) + fi * 1.05;
          vec2 c = vec2(cos(ang) * 0.34, sin(ang * 1.25) * 0.28);
          float r = 0.11 + 0.025 * sin(u_time * 1.8 + fi);
          d = smin(d, length(uv - c) - r, 0.18 * u_intensity);
        }
        vec2 ptr = (u_pointer - 0.5) * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y));
        d = smin(d, length(uv - ptr) - 0.13, 0.22);

        vec3 bg = vec3(1.0, 1.0, 1.0);
        float fill = smoothstep(0.01, -0.01, d);
        float rim = smoothstep(0.035, 0.0, abs(d));
        vec3 blobCol = mix(vec3(0.05, 0.65, 0.91), vec3(0.39, 0.40, 0.95), 0.5 + 0.5 * sin(uv.x * 4.0 + u_time));
        vec3 col = mix(bg, blobCol, fill * 0.88);
        col = mix(col, vec3(0.06, 0.73, 0.51), rim * 0.75);
        outColor = vec4(col, 1.0);
      }
    `,

    thermal_multicore: `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 outColor;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_pointer;
      uniform float u_intensity;

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
        vec2 cores[4];
        cores[0] = vec2(-0.32,  0.24);
        cores[1] = vec2( 0.32,  0.24);
        cores[2] = vec2(-0.32, -0.24);
        cores[3] = vec2( 0.32, -0.24);
        float heat = 0.0;
        for (int i = 0; i < 4; i++) {
          float fi = float(i);
          float load = 0.55 + 0.45 * sin(u_time * (1.2 + fi * 0.45) + fi * 1.7);
          float dist = length(uv - cores[i]);
          heat += (0.095 * load * u_intensity) / (dist * dist + 0.035);
        }
        float wave = 0.5 + 0.5 * sin(heat * 5.0 - u_time * 2.5);
        vec3 cool = vec3(0.95, 0.98, 1.0);
        vec3 mid = vec3(0.06, 0.65, 0.91);
        vec3 hot = vec3(0.96, 0.62, 0.05);
        vec3 peak = vec3(0.93, 0.27, 0.27);
        vec3 col = mix(cool, mid, smoothstep(0.15, 0.85, heat));
        col = mix(col, hot, smoothstep(0.85, 1.6, heat));
        col = mix(col, peak, smoothstep(1.6, 2.5, heat));
        col += vec3(0.04) * wave;
        outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }
    `
  };

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error('Shader compile error: ' + log);
    }
    return sh;
  }

  function mountShaderStudio(canvasEl, options = {}) {
    let activeShader = options.shader || 'sdf_cpu_raymarch';
    let intensity = typeof options.intensity === 'number' ? options.intensity : 1.0;
    let pointer = { x: 0.5, y: 0.5 };
    let rafId = null;
    let startTs = performance.now();
    let destroyed = false;

    const gl = canvasEl.getContext('webgl2', { antialias: true, preserveDrawingBuffer: false });
    let programs = {};
    let vao = null;
    let ctx2d = null;

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
      const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

      Object.keys(FRAGMENT_SHADERS).forEach((name) => {
        try {
          const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADERS[name]);
          const prog = gl.createProgram();
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            const loc = gl.getAttribLocation(prog, 'a_pos');
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            programs[name] = {
              prog,
              uTime: gl.getUniformLocation(prog, 'u_time'),
              uRes: gl.getUniformLocation(prog, 'u_res'),
              uPointer: gl.getUniformLocation(prog, 'u_pointer'),
              uIntensity: gl.getUniformLocation(prog, 'u_intensity')
            };
          }
        } catch (e) {
          console.warn('[WebGL2ShaderStudio] Fallback for', name, e.message);
        }
      });
    } else {
      ctx2d = canvasEl.getContext('2d');
    }

    function onPointerMove(e) {
      const rect = canvasEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointer.y = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
    }
    canvasEl.addEventListener('pointermove', onPointerMove);

    function renderFallback2D(t) {
      if (!ctx2d) return;
      const w = canvasEl.width;
      const h = canvasEl.height;
      ctx2d.fillStyle = '#ffffff';
      ctx2d.fillRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (let i = 0; i < 6; i++) {
        const ang = t * (0.7 + i * 0.15) + i * 1.05;
        const px = cx + Math.cos(ang) * w * 0.22;
        const py = cy + Math.sin(ang * 1.2) * h * 0.2;
        const grad = ctx2d.createRadialGradient(px, py, 4, px, py, 58 * intensity);
        grad.addColorStop(0, i % 2 === 0 ? 'rgba(14,165,233,0.75)' : 'rgba(99,102,241,0.72)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(px, py, 58 * intensity, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#0ea5e9';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(cx - 46, cy - 46, 92, 92);
    }

    function tick(now) {
      if (destroyed) return;
      const t = (now - startTs) * 0.001;
      const p = programs[activeShader];
      if (gl && p) {
        gl.viewport(0, 0, canvasEl.width, canvasEl.height);
        gl.useProgram(p.prog);
        gl.bindVertexArray(vao);
        gl.uniform1f(p.uTime, t);
        gl.uniform2f(p.uRes, canvasEl.width, canvasEl.height);
        gl.uniform2f(p.uPointer, pointer.x, pointer.y);
        gl.uniform1f(p.uIntensity, intensity);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        renderFallback2D(t);
      }
      rafId = global.requestAnimationFrame(tick);
    }
    rafId = global.requestAnimationFrame(tick);

    return {
      isWebGL2: Boolean(gl && Object.keys(programs).length > 0),
      setShader(name) {
        if (FRAGMENT_SHADERS[name]) activeShader = name;
      },
      setIntensity(val) {
        intensity = Math.max(0.2, Math.min(2.0, Number(val) || 1.0));
      },
      destroy() {
        destroyed = true;
        if (rafId !== null) global.cancelAnimationFrame(rafId);
        canvasEl.removeEventListener('pointermove', onPointerMove);
      }
    };
  }

  // =========================================================================
  // 2. MANIM-IN-BROWSER MATHEMATICAL INTERPOLATION & MORPHING ENGINE
  // =========================================================================
  function smoothstep(t) {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  }

  function generateShapeVertices(kind, count = 64, radius = 92) {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const u = (i / count) * Math.PI * 2;
      if (kind === 'process_ring') {
        pts.push({ x: Math.cos(u) * radius, y: Math.sin(u) * radius });
      } else if (kind === 'threads_star') {
        const r = radius * (0.64 + 0.36 * Math.cos(5 * u));
        pts.push({ x: Math.cos(u) * r, y: Math.sin(u) * r });
      } else if (kind === 'page_frame') {
        const cosU = Math.cos(u);
        const sinU = Math.sin(u);
        const rx = Math.sign(cosU) * Math.pow(Math.abs(cosU), 0.45) * radius;
        const ry = Math.sign(sinU) * Math.pow(Math.abs(sinU), 0.45) * radius;
        pts.push({ x: rx, y: ry });
      } else {
        // B-Tree / Graph Diamond
        const cosU = Math.cos(u);
        const sinU = Math.sin(u);
        const denom = Math.abs(cosU) + Math.abs(sinU) || 1;
        pts.push({ x: (cosU / denom) * radius * 1.15, y: (sinU / denom) * radius * 1.15 });
      }
    }
    return pts;
  }

  function mountManimMathStudio(canvasEl, options = {}) {
    const ctx = canvasEl.getContext('2d');
    const shapeOrder = ['process_ring', 'threads_star', 'page_frame', 'btree_diamond'];
    let mode = options.mode || 'morph'; // 'morph' | 'vector_field' | 'fourier'
    let shapeIdx = 0;
    let morphProgress = 0;
    let speed = 1.0;
    let rafId = null;
    let destroyed = false;
    let lastTs = performance.now();

    // Streamline particles for vector field
    const particles = Array.from({ length: 70 }, (_, i) => ({
      x: ((i * 37) % canvasEl.width),
      y: ((i * 53) % canvasEl.height),
      life: Math.random() * 120
    }));

    const fourierTrail = [];
    let fourierAngle = 0;

    function tick(now) {
      if (destroyed) return;
      const dt = Math.min(0.05, (now - lastTs) * 0.001) * speed;
      lastTs = now;
      const w = canvasEl.width;
      const h = canvasEl.height;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Subtle Manim coordinate axes
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < w; gx += 40) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 40; gy < h; gy += 40) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      if (mode === 'morph') {
        morphProgress += dt * 0.55;
        if (morphProgress >= 1) {
          morphProgress = 0;
          shapeIdx = (shapeIdx + 1) % shapeOrder.length;
        }
        const eased = smoothstep(morphProgress);
        const a = generateShapeVertices(shapeOrder[shapeIdx], 72, Math.min(w, h) * 0.34);
        const b = generateShapeVertices(shapeOrder[(shapeIdx + 1) % shapeOrder.length], 72, Math.min(w, h) * 0.34);

        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.beginPath();
        for (let i = 0; i < a.length; i++) {
          const px = a[i].x + (b[i].x - a[i].x) * eased;
          const py = a[i].y + (b[i].y - a[i].y) * eased;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(14, 165, 233, 0.14)';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#0284c7';
        ctx.stroke();

        // Draw control anchor nodes
        for (let i = 0; i < a.length; i += 9) {
          const px = a[i].x + (b[i].x - a[i].x) * eased;
          const py = a[i].y + (b[i].y - a[i].y) * eased;
          ctx.fillStyle = '#6366f1';
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (mode === 'vector_field') {
        const cx = w * 0.5;
        const cy = h * 0.5;
        // Draw vector arrows
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        for (let x = 28; x < w; x += 36) {
          for (let y = 28; y < h; y += 36) {
            const dx = (x - cx) / 90;
            const dy = (y - cy) / 90;
            const vx = -dy + Math.sin(dx * 1.5) * 0.5;
            const vy = dx + Math.cos(dy * 1.5) * 0.5;
            const len = Math.hypot(vx, vy) || 1;
            const nx = (vx / len) * 12;
            const ny = (vy / len) * 12;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + nx, y + ny);
            ctx.stroke();
          }
        }
        // Integrate particles via RK2
        particles.forEach((p) => {
          const dx = (p.x - cx) / 90;
          const dy = (p.y - cy) / 90;
          const vx = (-dy + Math.sin(dx * 1.5) * 0.5) * 48 * dt;
          const vy = (dx + Math.cos(dy * 1.5) * 0.5) * 48 * dt;
          const ox = p.x, oy = p.y;
          p.x += vx;
          p.y += vy;
          p.life -= 1;
          if (p.life <= 0 || p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
            p.x = Math.random() * w;
            p.y = Math.random() * h;
            p.life = 90 + Math.random() * 90;
            return;
          }
          ctx.strokeStyle = '#0ea5e9';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        });
      } else {
        // Fourier Epicycles
        fourierAngle += dt * 1.65;
        let x = w * 0.5;
        let y = h * 0.5;
        const terms = [
          { freq: 1, amp: Math.min(w, h) * 0.24 },
          { freq: -3, amp: Math.min(w, h) * 0.085 },
          { freq: 5, amp: Math.min(w, h) * 0.042 },
          { freq: -7, amp: Math.min(w, h) * 0.022 }
        ];
        terms.forEach((term) => {
          const px = x, py = y;
          x += Math.cos(term.freq * fourierAngle) * term.amp;
          y += Math.sin(term.freq * fourierAngle) * term.amp;
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(px, py, term.amp, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#6366f1';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.stroke();
        });
        fourierTrail.push({ x, y });
        if (fourierTrail.length > 220) fourierTrail.shift();
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        fourierTrail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = global.requestAnimationFrame(tick);
    }
    rafId = global.requestAnimationFrame(tick);

    return {
      setMode(newMode) {
        mode = newMode;
        fourierTrail.length = 0;
      },
      setSpeed(val) {
        speed = Math.max(0.2, Math.min(2.5, Number(val) || 1.0));
      },
      destroy() {
        destroyed = true;
        if (rafId !== null) global.cancelAnimationFrame(rafId);
      }
    };
  }

  // =========================================================================
  // 3. ISOMETRIC 2.5D & PSEUDO-3D PROJECTION ENGINE (Zdog / Monument Valley)
  // =========================================================================
  function mountIso25DStudio(canvasEl) {
    const ctx = canvasEl.getContext('2d');
    let yaw = 0.72;
    let elevation = 0.56;
    let rafId = null;
    let destroyed = false;
    let startTs = performance.now();

    function project(x, y, z, cx, cy, scale) {
      const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      const sx = cx + rx * scale;
      const sy = cy + (rz * elevation - y) * scale;
      return { sx, sy, depth: rz };
    }

    function drawIsoBox(cx, cy, scale, bx, by, bz, sx, sy, sz, colors) {
      const hw = sx * 0.5, hh = sy * 0.5, hd = sz * 0.5;
      const corners = [
        project(bx - hw, by + hh, bz - hd, cx, cy, scale), // 0 top-back-left
        project(bx + hw, by + hh, bz - hd, cx, cy, scale), // 1 top-back-right
        project(bx + hw, by + hh, bz + hd, cx, cy, scale), // 2 top-front-right
        project(bx - hw, by + hh, bz + hd, cx, cy, scale), // 3 top-front-left
        project(bx - hw, by - hh, bz + hd, cx, cy, scale), // 4 bot-front-left
        project(bx + hw, by - hh, bz + hd, cx, cy, scale), // 5 bot-front-right
        project(bx + hw, by - hh, bz - hd, cx, cy, scale)  // 6 bot-back-right
      ];

      function poly(indices, fill) {
        ctx.beginPath();
        indices.forEach((idx, i) => {
          if (i === 0) ctx.moveTo(corners[idx].sx, corners[idx].sy);
          else ctx.lineTo(corners[idx].sx, corners[idx].sy);
        });
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      poly([3, 2, 5, 4], colors.left);
      poly([2, 1, 6, 5], colors.right);
      poly([0, 1, 2, 3], colors.top);
    }

    function tick(now) {
      if (destroyed) return;
      const t = (now - startTs) * 0.001;
      const w = canvasEl.width;
      const h = canvasEl.height;
      const cx = w * 0.5;
      const cy = h * 0.54;
      const scale = Math.min(w, h) * 0.14;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Build scene items and sort by Painter's depth
      const boxes = [
        // Base PCB slab
        { x: 0, y: -1.1, z: 0, sx: 4.2, sy: 0.35, sz: 4.2, colors: { top: '#e2e8f0', left: '#cbd5e1', right: '#94a3b8' } },
        // 4 CPU / Memory Tower Blocks floating gently
        { x: -1.0, y: -0.25 + Math.sin(t * 2.0) * 0.18, z: -0.9, sx: 1.15, sy: 0.9, sz: 1.15, colors: { top: '#38bdf8', left: '#0284c7', right: '#0369a1' } },
        { x:  1.0, y:  0.05 + Math.sin(t * 2.0 + 1.1) * 0.18, z: -0.9, sx: 1.15, sy: 1.25, sz: 1.15, colors: { top: '#818cf8', left: '#4f46e5', right: '#3730a3' } },
        { x: -1.0, y:  0.20 + Math.sin(t * 2.0 + 2.2) * 0.18, z:  0.9, sx: 1.15, sy: 1.45, sz: 1.15, colors: { top: '#34d399', left: '#10b981', right: '#059669' } },
        { x:  1.0, y: -0.05 + Math.sin(t * 2.0 + 3.3) * 0.18, z:  0.9, sx: 1.15, sy: 1.10, sz: 1.15, colors: { top: '#fbbf24', left: '#f59e0b', right: '#d97706' } },
        // Orbiting data packet cube
        { x: Math.cos(t * 1.8) * 1.9, y: 1.35 + Math.sin(t * 3.6) * 0.15, z: Math.sin(t * 1.8) * 1.9, sx: 0.38, sy: 0.38, sz: 0.38, colors: { top: '#f43f5e', left: '#e11d48', right: '#be123c' } }
      ];

      boxes.forEach((b) => {
        b._depth = project(b.x, b.y, b.z, cx, cy, scale).depth + b.y * 0.15;
      });
      boxes.sort((a, b) => a._depth - b._depth);

      boxes.forEach((b) => drawIsoBox(cx, cy, scale, b.x, b.y, b.z, b.sx, b.sy, b.sz, b.colors));

      rafId = global.requestAnimationFrame(tick);
    }
    rafId = global.requestAnimationFrame(tick);

    return {
      setYaw(rad) { yaw = Number(rad) || 0.72; },
      setElevation(val) { elevation = Math.max(0.25, Math.min(0.95, Number(val) || 0.56)); },
      destroy() {
        destroyed = true;
        if (rafId !== null) global.cancelAnimationFrame(rafId);
      }
    };
  }

  // =========================================================================
  // 4. ANALYTICAL DAMPED HARMONIC OSCILLATOR & RK4 SPRING + PARTICLE JUICE
  // =========================================================================
  function solveSpringKeyframes({ stiffness = 240, damping = 16, mass = 1, frames = 60 } = {}) {
    const omega0 = Math.sqrt(stiffness / mass);
    const zeta = damping / (2 * Math.sqrt(stiffness * mass));
    const out = [];
    for (let i = 0; i <= frames; i++) {
      const t = (i / frames) * 0.7;
      let pos;
      if (zeta < 1) {
        const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
        pos = 1 - Math.exp(-zeta * omega0 * t) * (Math.cos(omegaD * t) + ((zeta * omega0) / omegaD) * Math.sin(omegaD * t));
      } else {
        pos = 1 - (1 + omega0 * t) * Math.exp(-omega0 * t);
      }
      out.push(Number(pos.toFixed(4)));
    }
    out[out.length - 1] = 1;
    return out;
  }

  function animateSpringPop(el, { fromX = 64, fromScale = 0.86, stiffness = 260, damping = 16, duration = 560 } = {}) {
    if (!el || !el.animate) return null;
    const curve = solveSpringKeyframes({ stiffness, damping, frames: 30 });
    const keyframes = curve.map((p) => ({
      transform: `translateX(${((1 - p) * fromX).toFixed(2)}px) scale(${(fromScale + (1 - fromScale) * p).toFixed(4)})`,
      opacity: Math.min(1, p * 1.4)
    }));
    return el.animate(keyframes, { duration, easing: 'linear', fill: 'forwards' });
  }

  function triggerParticleBurst(canvasEl, originX, originY, palette = ['#0ea5e9', '#6366f1', '#10b981', '#f59e0b']) {
    const ctx = canvasEl.getContext('2d');
    const pool = Array.from({ length: 36 }, (_, i) => {
      const ang = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.25;
      const spd = 2.4 + Math.random() * 4.5;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.2,
        size: 4 + Math.random() * 5,
        color: palette[i % palette.length],
        alpha: 1.0
      };
    });

    let rafId = null;
    function step() {
      ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
      let alive = 0;
      pool.forEach((p) => {
        if (p.alpha <= 0.02) return;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.985;
        p.alpha -= 0.024;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size, 2);
        ctx.fill();
        ctx.restore();
      });
      if (alive > 0) rafId = global.requestAnimationFrame(step);
    }
    rafId = global.requestAnimationFrame(step);
    return () => { if (rafId !== null) global.cancelAnimationFrame(rafId); };
  }

  // =========================================================================
  // 5. PROCEDURAL CS VECTOR ICON FACTORY (CRISP ANIMATED SVG)
  // =========================================================================
  function createCSIconSVG(kind = 'cpu', size = 64) {
    const icons = {
      cpu: `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="16" width="32" height="32" rx="8" fill="#0EA5E9" stroke="#0F172A" stroke-width="2.5"/>
        <rect x="23" y="23" width="18" height="18" rx="4" fill="#0F172A"/>
        <path d="M24 8V16M32 8V16M40 8V16M24 48V56M32 48V56M40 48V56M8 24H16M8 32H16M8 40H16M48 24H56M48 32H56M48 40H56" stroke="#6366F1" stroke-width="3" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="4" fill="#38BDF8"/>
      </svg>`,
      threads: `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 18C26 18 28 32 42 32H52" stroke="#0EA5E9" stroke-width="4" stroke-linecap="round"/>
        <path d="M12 32H52" stroke="#6366F1" stroke-width="4" stroke-linecap="round"/>
        <path d="M12 46C26 46 28 32 42 32" stroke="#10B981" stroke-width="4" stroke-linecap="round"/>
        <circle cx="12" cy="18" r="4.5" fill="#0EA5E9"/><circle cx="12" cy="32" r="4.5" fill="#6366F1"/><circle cx="12" cy="46" r="4.5" fill="#10B981"/><circle cx="52" cy="32" r="5" fill="#F59E0B"/>
      </svg>`,
      mmu: `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="14" width="18" height="36" rx="4" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
        <rect x="38" y="14" width="18" height="36" rx="4" fill="#DCFCE7" stroke="#059669" stroke-width="2.5"/>
        <path d="M26 24H38M26 32L38 40M26 40L38 24" stroke="#6366F1" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
      docker: `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="34" width="40" height="16" rx="6" fill="#0EA5E9" stroke="#0F172A" stroke-width="2.5"/>
        <rect x="16" y="20" width="10" height="10" rx="2" fill="#6366F1" stroke="#0F172A" stroke-width="2"/>
        <rect x="28" y="20" width="10" height="10" rx="2" fill="#10B981" stroke="#0F172A" stroke-width="2"/>
        <rect x="40" y="20" width="10" height="10" rx="2" fill="#F59E0B" stroke="#0F172A" stroke-width="2"/>
      </svg>`
    };
    return icons[kind] || icons.cpu;
  }

  const API = {
    version: '7.0.0-agent11',
    SHADER_NAMES: Object.keys(FRAGMENT_SHADERS),
    mountShaderStudio,
    mountManimMathStudio,
    mountIso25DStudio,
    solveSpringKeyframes,
    animateSpringPop,
    triggerParticleBurst,
    createCSIconSVG
  };

  OpenU.GeminiExtremeVisualsHarvesterV7 = API;
  OpenU.ProceduralVisualsV7 = API;
})(typeof window !== 'undefined' ? window : globalThis);
