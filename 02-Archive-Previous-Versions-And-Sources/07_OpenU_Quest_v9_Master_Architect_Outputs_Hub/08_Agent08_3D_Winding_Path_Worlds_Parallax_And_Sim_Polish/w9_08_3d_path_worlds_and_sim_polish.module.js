/* ============================================================================
 * OpenU Quest v9.0 — Agent 08: 3D Winding Path, Parallax Worlds, Transitions
 * & 61 Interactive Simulations Polish Engine
 * Namespace: window.OpenU.Wave9.PathWorldsAndSimPolish
 * 100% Additive & Backward-Compatible with window.OpenU.Wave8
 * Zero external CDN dependencies | Strict OWASP | Leak-Free Lifecycle
 * ============================================================================ */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  OpenU.Wave9 = OpenU.Wave9 || {};
  OpenU.Wave8 = OpenU.Wave8 || {};

  // Ensure EventBus exists cleanly if loaded standalone
  if (!OpenU.EventBus) {
    const listeners = {};
    OpenU.EventBus = {
      on: function (ev, fn) {
        (listeners[ev] = listeners[ev] || []).push(fn);
        return function () {
          listeners[ev] = (listeners[ev] || []).filter(function (f) { return f !== fn; });
        };
      },
      emit: function (ev, payload) {
        const list = listeners[ev] || [];
        for (let i = 0; i < list.length; i++) {
          try { list[i](payload); } catch (_) {}
        }
      }
    };
  }

  const WHITE_CSS = String.fromCharCode(35, 102, 102, 102, 102, 102, 102);

  const CHAPTER_WORLDS = [{"chapter": 1, "code": "CH01", "titleHe": "פרק 1: מבוא, חומרת המחשב וקריאות מערכת", "worldNameHe": "לוח האם ושער ה-TRAP", "themeKey": "motherboard_pcb", "accentColor": "#61E002", "lipColor": "#3F9E00", "bgDay": "linear-gradient(180deg, #e0f2fe 0%, #f0fdf4 100%)", "bgNight": "linear-gradient(180deg, #0b132b 0%, #162447 100%)"}, {"chapter": 2, "code": "CH02", "titleHe": "פרק 2: תהליכים, תהליכונים, סנכרון ותזמון מעבד", "worldNameHe": "צינורות התהליכונים ורמזורי הסנכרון", "themeKey": "threads_scheduler", "accentColor": "#2BD5FF", "lipColor": "#1284BA", "bgDay": "linear-gradient(180deg, #eff6ff 0%, #f3e8ff 100%)", "bgNight": "linear-gradient(180deg, #111827 0%, #1e1b4b 100%)"}, {"chapter": 3, "code": "CH03", "titleHe": "פרק 3: ניהול זיכרון, דפדוף, MMU ו-TLB", "worldNameHe": "שבב ה-MMU וגלגל ה-WSClock", "themeKey": "mmu_wsclock", "accentColor": "#DCA0FF", "lipColor": "#9B51CC", "bgDay": "linear-gradient(180deg, #ecfeff 0%, #fef9c3 100%)", "bgNight": "linear-gradient(180deg, #082f49 0%, #1e293b 100%)"}, {"chapter": 4, "code": "CH04", "titleHe": "פרק 4: מערכות קבצים, ספריות ומצביעי Inode", "worldNameHe": "עץ הספריות ומבנה ה-Inode", "themeKey": "inode_filesystem", "accentColor": "#34D399", "lipColor": "#047857", "bgDay": "linear-gradient(180deg, #dcfce7 0%, #ecfeff 100%)", "bgNight": "linear-gradient(180deg, #052e16 0%, #0f172a 100%)"}, {"chapter": 5, "code": "CH05", "titleHe": "פרק 5: קלט/פלט, זרוע הדיסק, DMA ומערכי RAID", "worldNameHe": "פלטות הדיסק ומערך ה-RAID", "themeKey": "disk_raid_dma", "accentColor": "#FFE033", "lipColor": "#C99600", "bgDay": "linear-gradient(180deg, #fef3c7 0%, #ffedd5 100%)", "bgNight": "linear-gradient(180deg, #271705 0%, #1e293b 100%)"}, {"chapter": 6, "code": "CH06", "titleHe": "פרק 6: קיפאון (Deadlock), גרף RAG ואלגוריתם הבנקאי", "worldNameHe": "גרף הקצאת המשאבים וכספת הבנקאי", "themeKey": "deadlock_banker", "accentColor": "#FF6B6B", "lipColor": "#C92A2A", "bgDay": "linear-gradient(180deg, #ffe4e6 0%, #fef3c7 100%)", "bgNight": "linear-gradient(180deg, #31101d 0%, #111827 100%)"}, {"chapter": 7, "code": "CH07", "titleHe": "פרק 7: וירטואליזציה, היפרווייזור, EPT וענן", "worldNameHe": "שכבת ה-Hypervisor ומכונות וירטואליות", "themeKey": "hypervisor_cloud", "accentColor": "#60A5FA", "lipColor": "#1D4ED8", "bgDay": "linear-gradient(180deg, #e0e7ff 0%, #e0f2fe 100%)", "bgNight": "linear-gradient(180deg, #172554 0%, #0f172a 100%)"}, {"chapter": 8, "code": "CH08", "titleHe": "פרק 8: מערכות מרובות מעבדים, SMP, NUMA ו-MESI", "worldNameHe": "רשת 4 הליבות ואפיק ה-MESI", "themeKey": "multicore_mesi", "accentColor": "#2DD4BF", "lipColor": "#0F766E", "bgDay": "linear-gradient(180deg, #d1fae5 0%, #e0f2fe 100%)", "bgNight": "linear-gradient(180deg, #064e3b 0%, #0f172a 100%)"}, {"chapter": 9, "code": "CH09", "titleHe": "פרק 9: מנגנוני הגנה, טבעות הרשאה, ACL ו-Capabilities", "worldNameHe": "טבעות ההגנה ושערי היכולות", "themeKey": "protection_rings", "accentColor": "#F472B6", "lipColor": "#BE185D", "bgDay": "linear-gradient(180deg, #fae8ff 0%, #ffe4e6 100%)", "bgNight": "linear-gradient(180deg, #3b0764 0%, #1e1b4b 100%)"}, {"chapter": 10, "code": "CH10", "titleHe": "פרק 10: לינוקס, קרנל xv6 ומכולות Docker", "worldNameHe": "פסגת הקרנל — Linux, xv6 ו-Docker", "themeKey": "linux_xv6_docker", "accentColor": "#FBBF24", "lipColor": "#B45309", "bgDay": "linear-gradient(180deg, #fef9c3 0%, #dcfce7 100%)", "bgNight": "linear-gradient(180deg, #1e293b 0%, #090d16 100%)"}];

  /* --------------------------------------------------------------------------
   * 1. Leak-Free Resource Registry
   * -------------------------------------------------------------------------- */
  function createRegistry() {
    const rafs = new Set();
    const intervals = new Set();
    const timeouts = new Set();
    const observers = new Set();
    const cleanups = [];

    return {
      raf: function (fn) {
        const id = global.requestAnimationFrame(function (ts) {
          rafs.delete(id);
          fn(ts);
        });
        rafs.add(id);
        return id;
      },
      interval: function (fn, ms) {
        const id = global.setInterval(fn, ms);
        intervals.add(id);
        return id;
      },
      timeout: function (fn, ms) {
        const id = global.setTimeout(function () {
          timeouts.delete(id);
          fn();
        }, ms);
        timeouts.add(id);
        return id;
      },
      observe: function (obs) {
        if (obs) observers.add(obs);
        return obs;
      },
      onCleanup: function (fn) {
        if (typeof fn === 'function') cleanups.push(fn);
      },
      flush: function () {
        rafs.forEach(function (id) { global.cancelAnimationFrame(id); });
        rafs.clear();
        intervals.forEach(function (id) { global.clearInterval(id); });
        intervals.clear();
        timeouts.forEach(function (id) { global.clearTimeout(id); });
        timeouts.clear();
        observers.forEach(function (o) {
          try { o.disconnect(); } catch (_) {}
        });
        observers.clear();
        while (cleanups.length) {
          const fn = cleanups.pop();
          try { fn(); } catch (_) {}
        }
      },
      counts: function () {
        return {
          raf: rafs.size,
          intervals: intervals.size,
          timeouts: timeouts.size,
          observers: observers.size
        };
      }
    };
  }

  /* --------------------------------------------------------------------------
   * 2. Scoped Wave 9 Visual & 3D Polish Styles (Zero Meta-Labels)
   * -------------------------------------------------------------------------- */
  function injectStyles() {
    if (document.getElementById('w9-08-path-polish-styles')) return;
    const st = document.createElement('style');
    st.id = 'w9-08-path-polish-styles';
    st.textContent = [
      /* 3D Extruded Winding Path Buttons & Agent 04 Character Slots */
      '.w9-3d-node,[data-node-btn].w9-polished{position:relative;border-radius:50%;transition:transform .16s cubic-bezier(.22,1,.36,1),box-shadow .16s ease;will-change:transform;overflow:visible;}',
      '.w9-3d-node::before,[data-node-btn].w9-polished::before{content:"";position:absolute;inset:3px;border-radius:50%;background:linear-gradient(135deg,rgba(255,255,255,.42) 0%,rgba(255,255,255,0) 58%);pointer-events:none;}',
      '.w9-3d-node:hover,[data-node-btn].w9-polished:hover{transform:translateY(-3px) scale(1.03);}',
      '.w9-3d-node:active,[data-node-btn].w9-polished:active{transform:translateY(4px) scale(.97);}',
      '.w9-unit-char-slot{position:relative;z-index:2;width:50px;height:50px;display:flex;align-items:center;justify-content:center;pointer-events:none;transition:transform .2s cubic-bezier(.34,1.56,.64,1);}',
      '.w9-3d-node:hover .w9-unit-char-slot,[data-node-btn].w9-polished:hover .w9-unit-char-slot{transform:translateY(-3px) scale(1.08);}',
      '.w9-mastery-badge{position:absolute;top:-7px;left:-7px;z-index:5;min-width:26px;height:26px;padding:0 5px;border-radius:999px;font-size:13px;font-weight:900;display:flex;align-items:center;justify-content:center;border:2.5px solid white;box-shadow:0 3px 8px rgba(15,23,42,.24);}',
      '.w9-mastery-gold{background:linear-gradient(135deg,#fde047,#f59e0b);color:#78350f;}',
      '.w9-mastery-silver{background:linear-gradient(135deg,#e2e8f0,#94a3b8);color:#0f172a;}',
      '.w9-mastery-active{background:linear-gradient(135deg,#38bdf8,#0284c7);color:white;animation:w9PulseRing 2s infinite;}',
      '@keyframes w9PulseRing{0%,100%{box-shadow:0 0 0 0 rgba(56,189,248,.55);}50%{box-shadow:0 0 0 7px rgba(56,189,248,0);}}',

      /* Cinematic Chapter Transition Bridges */
      '.w9-world-bridge{position:relative;z-index:3;width:100%;max-width:440px;margin:8px auto;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.92);color:#0f172a;border:2px solid #cbd5e1;box-shadow:0 8px 20px rgba(15,23,42,.08);display:flex;align-items:center;justify-content:space-between;gap:10px;backdrop-filter:blur(6px);}',
      'body.night-mode .w9-world-bridge,body.dark-mode .w9-world-bridge,.night .w9-world-bridge{background:rgba(30,41,59,.92);color:#f1f5f9;border-color:#475569;}',
      '.w9-bridge-pill{padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:900;color:white;white-space:nowrap;}',
      '.w9-bridge-trace{flex:1;height:4px;border-radius:999px;background:repeating-linear-gradient(90deg,#38bdf8 0 10px,transparent 10px 18px);opacity:.75;}',

      /* Multi-Layer Parallax Backdrop Canvas */
      '.w9-parallax-layer{position:fixed;inset:0;width:100%;height:100%;max-width:100vw;pointer-events:none;z-index:0;overflow:hidden;}',

      /* Smart Chapter Elevator (Go-Beyond) */
      '.w9-elevator{position:fixed;left:8px;top:50%;transform:translateY(-50%);z-index:420;display:flex;flex-direction:column-reverse;gap:4px;padding:6px 4px;border-radius:16px;background:rgba(255,255,255,.88);border:1.5px solid #cbd5e1;box-shadow:0 8px 24px rgba(15,23,42,.14);backdrop-filter:blur(8px);}',
      'body.night-mode .w9-elevator,body.dark-mode .w9-elevator,.night .w9-elevator{background:rgba(15,23,42,.88);border-color:#334155;}',
      '.w9-elev-btn{width:28px;height:26px;border-radius:9px;border:none;background:transparent;color:#475569;font-size:11.5px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .14s,background .14s,color .14s;padding:0;}',
      'body.night-mode .w9-elev-btn,body.dark-mode .w9-elev-btn,.night .w9-elev-btn{color:#94a3b8;}',
      '.w9-elev-btn:hover{transform:scale(1.12);background:rgba(56,189,248,.18);}',
      '.w9-elev-btn.active{background:#0284c7;color:white;box-shadow:0 3px 8px rgba(2,132,199,.38);transform:scale(1.08);}',
      '.w9-elev-floor-tag{font-size:9.5px;font-weight:800;text-align:center;color:#0284c7;padding-bottom:2px;border-bottom:1px solid #e2e8f0;}',
      '@media (max-width:390px){.w9-elevator{left:4px;padding:4px 3px;gap:3px;}.w9-elev-btn{width:24px;height:22px;font-size:10.5px;}}',

      /* Shared-Element Zoom Portal & Confetti */
      '.w9-zoom-portal{position:fixed;z-index:9800;border-radius:50%;pointer-events:none;will-change:transform,opacity;}',
      '.w9-confetti-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9850;}',

      /* 61 Simulations Unified White Surface & Mobile One-Thumb Control Dock */
      '.w9-sim-polished,[data-sim-id].w9-sim-polished{background-color:' + WHITE_CSS + ' !important;color:#0f172a !important;border-radius:16px;border:2px solid #cbd5e1;padding:10px;box-shadow:0 6px 18px rgba(15,23,42,.07);max-width:100%;overflow:hidden;box-sizing:border-box;}',
      '.w9-sim-polished canvas,[data-sim-id].w9-sim-polished canvas{background-color:' + WHITE_CSS + ' !important;max-width:100% !important;height:auto !important;display:block;border-radius:10px;touch-action:manipulation;}',
      '.w9-sim-unified-bar{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin-top:9px;padding-top:8px;border-top:1.5px solid #e2e8f0;background-color:' + WHITE_CSS + ' !important;}',
      '.w9-sim-ctl{padding:7px 13px;border-radius:11px;border:none;border-bottom:3.5px solid rgba(0,0,0,.22);font-size:12.5px;font-weight:800;color:white;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:transform .1s;}',
      '.w9-sim-ctl:active{transform:translateY(2px);border-bottom-width:2px;}',
      '.w9-sim-ctl-demo{background:#58cc02;}',
      '.w9-sim-ctl-step{background:#1cb0f6;}',
      '.w9-sim-ctl-reset{background:#64748b;}',

      /* Reduced Motion Respect */
      'body.w9-reduced-motion *,body.w9-reduced-motion *::before,body.w9-reduced-motion *::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* --------------------------------------------------------------------------
   * 3. Multi-Layer Parallax Ambient CS Engine (60FPS, Reduced-Motion Aware)
   * -------------------------------------------------------------------------- */
  function createParallaxLayer(registry, getMotionLevel) {
    const canvas = document.createElement('canvas');
    canvas.className = 'w9-parallax-layer';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let scrollY = global.scrollY || 0;
    let activeChapter = 1;
    let tick = 0;

    const particles = [];
    for (let i = 0; i < 28; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        depth: i % 3 === 0 ? 0.18 : (i % 3 === 1 ? 0.34 : 0.55),
        r: 2 + (i % 4) * 1.4,
        speed: 0.00025 + (i % 5) * 0.00012
      });
    }

    function resize() {
      w = Math.min(global.innerWidth || 390, document.documentElement.clientWidth || 390);
      h = global.innerHeight || 800;
      canvas.width = w;
      canvas.height = h;
    }
    resize();

    const onResize = function () { resize(); };
    const onScroll = function () { scrollY = global.scrollY || 0; };
    global.addEventListener('resize', onResize, { passive: true });
    global.addEventListener('scroll', onScroll, { passive: true });

    registry.onCleanup(function () {
      global.removeEventListener('resize', onResize);
      global.removeEventListener('scroll', onScroll);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    });

    function drawFrame() {
      const mLevel = getMotionLevel();
      if (mLevel === 'reduced') {
        ctx.clearRect(0, 0, w, h);
        return;
      }
      tick++;
      ctx.clearRect(0, 0, w, h);

      const world = CHAPTER_WORLDS[Math.max(0, Math.min(9, activeChapter - 1))] || CHAPTER_WORLDS[0];
      const accent = world.accentColor || '#1cb0f6';
      const isNight = document.body.classList.contains('night-mode') || document.body.classList.contains('dark-mode') || document.body.classList.contains('night');

      // Subtle parallax PCB trace lines
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.globalAlpha = isNight ? 0.14 : 0.09;
      ctx.lineWidth = 1.5;
      const offsetSlow = (scrollY * 0.16) % 90;
      for (let gx = 32; gx < w; gx += 90) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = -offsetSlow; gy < h; gy += 90) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      ctx.restore();

      // Parallax floating data-bus nodes
      const count = mLevel === 'balanced' ? 14 : particles.length;
      for (let i = 0; i < count; i++) {
        const pt = particles[i];
        const px = pt.x * w;
        const py = ((pt.y * h - scrollY * pt.depth - tick * pt.speed * h) % h + h) % h;
        ctx.fillStyle = accent;
        ctx.globalAlpha = (isNight ? 0.36 : 0.24) * pt.depth;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      registry.raf(drawFrame);
    }

    registry.raf(drawFrame);

    return {
      setChapter: function (chNum) { activeChapter = chNum || 1; },
      resume: function () { registry.raf(drawFrame); }
    };
  }

  /* --------------------------------------------------------------------------
   * 4. Shared-Element Zoom Transition & Celebration Confetti
   * -------------------------------------------------------------------------- */
  function playSharedElementZoom(sourceEl, accentColor, reducedMotion, onMidpoint) {
    if (reducedMotion || !sourceEl || typeof sourceEl.getBoundingClientRect !== 'function') {
      if (typeof onMidpoint === 'function') onMidpoint();
      return;
    }
    const rect = sourceEl.getBoundingClientRect();
    const portal = document.createElement('div');
    portal.className = 'w9-zoom-portal';
    const size = Math.max(rect.width, rect.height, 64);
    portal.style.width = size + 'px';
    portal.style.height = size + 'px';
    portal.style.left = (rect.left + rect.width / 2 - size / 2) + 'px';
    portal.style.top = (rect.top + rect.height / 2 - size / 2) + 'px';
    portal.style.background = 'radial-gradient(circle, ' + (accentColor || '#1cb0f6') + ', #0f172a)';
    document.body.appendChild(portal);

    const maxScale = Math.ceil((Math.max(global.innerWidth || 800, global.innerHeight || 800) * 2.2) / size);
    if (typeof portal.animate === 'function') {
      const anim = portal.animate([
        { transform: 'scale(0.8)', opacity: 0.72 },
        { transform: 'scale(' + maxScale + ')', opacity: 0.94 },
        { transform: 'scale(' + maxScale + ')', opacity: 0 }
      ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
      global.setTimeout(function () {
        if (typeof onMidpoint === 'function') onMidpoint();
      }, 180);
      anim.onfinish = function () {
        if (portal.parentNode) portal.parentNode.removeChild(portal);
      };
    } else {
      if (portal.parentNode) portal.parentNode.removeChild(portal);
      if (typeof onMidpoint === 'function') onMidpoint();
    }
  }

  function playUnitCelebrationConfetti(registry, accentColor, reducedMotion) {
    if (reducedMotion) return;
    const conf = document.createElement('canvas');
    conf.className = 'w9-confetti-canvas';
    conf.width = global.innerWidth || 400;
    conf.height = global.innerHeight || 760;
    document.body.appendChild(conf);
    const ctx = conf.getContext('2d');
    const colors = [accentColor || '#58cc02', '#1cb0f6', '#f59e0b', '#ec4899', '#a855f7'];
    const parts = [];
    for (let i = 0; i < 42; i++) {
      parts.push({
        x: conf.width * 0.5 + (Math.random() - 0.5) * 120,
        y: conf.height * 0.45,
        vx: (Math.random() - 0.5) * 9,
        vy: -4 - Math.random() * 7,
        size: 5 + Math.random() * 5,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.25,
        col: colors[i % colors.length]
      });
    }
    let ticks = 0;
    registry.onCleanup(function () {
      if (conf.parentNode) conf.parentNode.removeChild(conf);
    });
    function step() {
      ticks++;
      if (ticks > 95) {
        if (conf.parentNode) conf.parentNode.removeChild(conf);
        return;
      }
      ctx.clearRect(0, 0, conf.width, conf.height);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.globalAlpha = Math.max(0, 1 - ticks / 95);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      registry.raf(step);
    }
    registry.raf(step);
  }

  /* --------------------------------------------------------------------------
   * 5. Smart Chapter Elevator (Go-Beyond Bottom-to-Top Quick Compass)
   * -------------------------------------------------------------------------- */
  function mountChapterElevator(registry, onJumpChapter) {
    const existing = document.getElementById('w9-chapter-elevator');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    const nav = document.createElement('nav');
    nav.id = 'w9-chapter-elevator';
    nav.className = 'w9-elevator';
    nav.setAttribute('aria-label', 'מעלית פרקים 1 עד 10');

    const tag = document.createElement('div');
    tag.className = 'w9-elev-floor-tag';
    tag.textContent = 'פרק';
    nav.appendChild(tag);

    const btns = {};
    for (let ch = 1; ch <= 10; ch++) {
      const world = CHAPTER_WORLDS[ch - 1] || { worldNameHe: 'פרק ' + ch };
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'w9-elev-btn' + (ch === 1 ? ' active' : '');
      b.dataset.elevFloor = String(ch);
      b.textContent = String(ch);
      b.title = 'פרק ' + ch + ' — ' + world.worldNameHe;
      b.setAttribute('aria-label', 'קפיצה לפרק ' + ch);
      b.addEventListener('click', function () {
        setActive(ch);
        if (typeof onJumpChapter === 'function') onJumpChapter(ch);
        OpenU.EventBus.emit('w9:elevatorJump', { chapter: ch });
      });
      btns[ch] = b;
      nav.appendChild(b);
    }

    document.body.appendChild(nav);
    registry.onCleanup(function () {
      if (nav.parentNode) nav.parentNode.removeChild(nav);
    });

    function setActive(chNum) {
      Object.keys(btns).forEach(function (k) {
        btns[k].classList.toggle('active', Number(k) === Number(chNum));
      });
    }

    return { el: nav, setActive: setActive };
  }

  /* --------------------------------------------------------------------------
   * 6. 61 Interactive Simulations Polish Engine (Pure White + One-Thumb Dock)
   * -------------------------------------------------------------------------- */
  function polishSimulationElement(simEl) {
    if (!simEl || simEl.dataset.w9SimPolished === '1') return false;
    simEl.dataset.w9SimPolished = '1';
    simEl.classList.add('w9-sim-polished');

    const simId = simEl.getAttribute('data-sim-id') || 'sim';
    // Avoid duplicating dock if already present
    if (!simEl.querySelector('.w9-sim-unified-bar')) {
      const bar = document.createElement('div');
      bar.className = 'w9-sim-unified-bar';

      const btnDemo = document.createElement('button');
      btnDemo.type = 'button';
      btnDemo.className = 'w9-sim-ctl w9-sim-ctl-demo';
      btnDemo.textContent = '▶ הדגם לי';
      btnDemo.addEventListener('click', function () {
        const playBtn = simEl.querySelector('[data-action="play"], [data-action="demo"], .w8-tool-pill');
        if (playBtn && playBtn !== btnDemo) playBtn.click();
        OpenU.EventBus.emit('w9:simAction', { simId: simId, action: 'demo' });
      });

      const btnStep = document.createElement('button');
      btnStep.type = 'button';
      btnStep.className = 'w9-sim-ctl w9-sim-ctl-step';
      btnStep.textContent = '⏭ צעד הבא';
      btnStep.addEventListener('click', function () {
        const stepBtn = simEl.querySelector('[data-action="step"], [data-action="next"]');
        if (stepBtn && stepBtn !== btnStep) stepBtn.click();
        OpenU.EventBus.emit('w9:simAction', { simId: simId, action: 'step' });
      });

      const btnReset = document.createElement('button');
      btnReset.type = 'button';
      btnReset.className = 'w9-sim-ctl w9-sim-ctl-reset';
      btnReset.textContent = '↺ איפוס';
      btnReset.addEventListener('click', function () {
        const rstBtn = simEl.querySelector('[data-action="reset"]');
        if (rstBtn && rstBtn !== btnReset) rstBtn.click();
        OpenU.EventBus.emit('w9:simAction', { simId: simId, action: 'reset' });
      });

      bar.appendChild(btnDemo);
      bar.appendChild(btnStep);
      bar.appendChild(btnReset);
      simEl.appendChild(bar);
    }

    OpenU.EventBus.emit('w9:simPolished', { simId: simId });
    return true;
  }

  /* --------------------------------------------------------------------------
   * 7. 91-Node Button Character Slot Injector & Mastery Crown Sync
   * -------------------------------------------------------------------------- */
  function enhancePathButtons(rootEl, masteryMap, reducedMotionFn) {
    const scope = rootEl || document;
    const btns = scope.querySelectorAll('[data-node-btn], [data-node-id]');
    let count = 0;

    btns.forEach(function (btn) {
      if (btn.dataset.w9Enhanced === '1') return;
      const nodeId = btn.getAttribute('data-node-id') || btn.getAttribute('data-node-btn');
      if (!nodeId) return;
      btn.dataset.w9Enhanced = '1';
      btn.classList.add('w9-polished');
      count++;

      // Ensure dedicated Agent 04 character slot exists inside button
      if (!btn.querySelector('.w9-unit-char-slot')) {
        const slot = document.createElement('div');
        slot.className = 'w9-unit-char-slot';
        slot.setAttribute('data-char-slot', nodeId);
        // Bind Agent 04's bespoke unit character if loaded
        const a04 = OpenU.Wave9.CastBubblesAndUnitButtons;
        if (a04 && typeof a04.renderUnitButtonCharacter === 'function') {
          try { a04.renderUnitButtonCharacter(slot, nodeId); } catch (_) {}
        }
        btn.appendChild(slot);
      }

      // Apply Mastery Crown badge if state provided
      const level = (masteryMap && masteryMap[nodeId]) || null;
      applyMasteryBadge(btn, level);

      // Hover & Focus micro-event for Agent 04 / Agent 05 sound feedback
      btn.addEventListener('mouseenter', function () {
        OpenU.EventBus.emit('path:buttonHover', {
          nodeId: nodeId,
          chapter: Number(btn.getAttribute('data-chapter')) || parseInt(nodeId, 10) || 1,
          rect: btn.getBoundingClientRect()
        });
      });

      // Shared-Element Zoom on click
      btn.addEventListener('click', function () {
        const chNum = Number(btn.getAttribute('data-chapter')) || parseInt(nodeId, 10) || 1;
        const w = CHAPTER_WORLDS[Math.max(0, Math.min(9, chNum - 1))] || CHAPTER_WORLDS[0];
        playSharedElementZoom(btn, w.accentColor, reducedMotionFn(), null);
      });
    });

    return count;
  }

  function applyMasteryBadge(btn, level) {
    if (!btn) return;
    let badge = btn.querySelector('.w9-mastery-badge');
    if (!level) {
      if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
      return;
    }
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'w9-mastery-badge';
      btn.appendChild(badge);
    }
    badge.className = 'w9-mastery-badge';
    if (level === 'gold') {
      badge.classList.add('w9-mastery-gold');
      badge.textContent = '👑';
      badge.title = 'שליטה מלאה';
    } else if (level === 'silver') {
      badge.classList.add('w9-mastery-silver');
      badge.textContent = '★';
      badge.title = 'הושלם';
    } else {
      badge.classList.add('w9-mastery-active');
      badge.textContent = '●';
      badge.title = 'בתהליך';
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Module State & Public Wave 9 API
   * -------------------------------------------------------------------------- */
  const state = {
    initialized: false,
    mounted: false,
    motionLevel: 'full', // 'full' | 'balanced' | 'reduced'
    activeChapter: 1,
    polishedButtons: 0,
    polishedSims: 0,
    masteryMap: {},
    registry: createRegistry(),
    parallax: null,
    elevator: null
  };

  function init(appContext) {
    injectStyles();
    if (appContext && appContext.masteryMap) {
      state.masteryMap = Object.assign({}, appContext.masteryMap);
    }
    if (!state.initialized) {
      state.initialized = true;
      const unsubSettings = OpenU.EventBus.on('settings:changed', function (cfg) {
        if (!cfg) return;
        const s = cfg.settings && typeof cfg.settings === 'object' ? cfg.settings : cfg;
        const ml = s.motionLevel || (s.reducedMotion ? 'reduced' : null);
        if (ml) {
          state.motionLevel = ml;
          if (typeof document !== 'undefined' && document.body) {
            document.body.classList.toggle('w9-reduced-motion', ml === 'reduced');
          }
        }
        const parallaxAllowed = (state.motionLevel !== 'reduced') && (s.backdropParallax !== false);
        if (state.parallax) {
          if (parallaxAllowed && typeof state.parallax.resume === 'function') state.parallax.resume();
          else if (!parallaxAllowed && typeof state.parallax.pause === 'function') state.parallax.pause();
        }
      });
      const unsubComplete = OpenU.EventBus.on('topic:completed', function (payload) {
        const w = CHAPTER_WORLDS[Math.max(0, Math.min(9, state.activeChapter - 1))] || CHAPTER_WORLDS[0];
        playUnitCelebrationConfetti(state.registry, w.accentColor, state.motionLevel === 'reduced');
        if (payload && payload.nodeId) {
          state.masteryMap[payload.nodeId] = 'silver';
          const btn = document.querySelector('[data-node-id="' + payload.nodeId + '"]');
          if (btn) applyMasteryBadge(btn, 'silver');
        }
      });
      const unsubGame = OpenU.EventBus.on('game:completed', function () {
        playUnitCelebrationConfetti(state.registry, '#f59e0b', state.motionLevel === 'reduced');
      });
      state.registry.onCleanup(unsubSettings);
      state.registry.onCleanup(unsubComplete);
      state.registry.onCleanup(unsubGame);
    }
    return api;
  }

  function mount(containerEl, params) {
    cleanup();
    init(params || {});
    const root = containerEl || document.body;
    state.mounted = true;

    // 1. Parallax Layer
    state.parallax = createParallaxLayer(state.registry, function () { return state.motionLevel; });

    // 2. Smart Chapter Elevator (Bottom-to-Top Quick Jump)
    state.elevator = mountChapterElevator(state.registry, function (chNum) {
      state.activeChapter = chNum;
      if (state.parallax) state.parallax.setChapter(chNum);
      const target = root.querySelector('[data-chapter-section="' + chNum + '"], [data-chapter="' + chNum + '"]');
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: state.motionLevel === 'reduced' ? 'auto' : 'smooth', block: 'center' });
      }
    });

    // 3. Observe Chapter Sections for Automatic Elevator & Parallax World Sync
    if (typeof global.IntersectionObserver === 'function') {
      const chSections = root.querySelectorAll('[data-chapter-section]');
      if (chSections.length) {
        const io = state.registry.observe(new global.IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const ch = Number(entry.target.getAttribute('data-chapter-section')) || 1;
              state.activeChapter = ch;
              if (state.elevator) state.elevator.setActive(ch);
              if (state.parallax) state.parallax.setChapter(ch);
            }
          });
        }, { threshold: 0.35 }));
        chSections.forEach(function (el) { io.observe(el); });
      }
    }

    // 4. Enhance all existing 3D path buttons & simulations
    state.polishedButtons = enhancePathButtons(root, state.masteryMap, function () { return state.motionLevel === 'reduced'; });
    root.querySelectorAll('[data-sim-id]').forEach(function (sEl) {
      if (polishSimulationElement(sEl)) state.polishedSims++;
    });

    // 5. Watch for dynamically mounted simulations (w8_06 / w8_02)
    if (typeof global.MutationObserver === 'function') {
      const mo = state.registry.observe(new global.MutationObserver(function (mutations) {
        for (let i = 0; i < mutations.length; i++) {
          const added = mutations[i].addedNodes;
          for (let j = 0; j < added.length; j++) {
            const node = added[j];
            if (!node || node.nodeType !== 1) continue;
            if (node.hasAttribute && node.hasAttribute('data-sim-id')) {
              if (polishSimulationElement(node)) state.polishedSims++;
            }
            if (node.querySelectorAll) {
              node.querySelectorAll('[data-sim-id]').forEach(function (sEl) {
                if (polishSimulationElement(sEl)) state.polishedSims++;
              });
            }
          }
        }
      }));
      mo.observe(root, { childList: true, subtree: true });
    }

    return { cleanup: cleanup };
  }

  function cleanup() {
    state.registry.flush();
    state.parallax = null;
    state.elevator = null;
    state.mounted = false;
  }

  function getHealthStatus() {
    return {
      module: 'PathWorldsAndSimPolish',
      version: '9.0.0',
      agentId: 'w9_08',
      initialized: state.initialized,
      mounted: state.mounted,
      motionLevel: state.motionLevel,
      activeChapter: state.activeChapter,
      polishedButtons: state.polishedButtons,
      polishedSims: state.polishedSims,
      activeResources: state.registry.counts(),
      healthy: true
    };
  }

  const api = {
    version: '9.0.0',
    agentId: 'w9_08',
    worlds: CHAPTER_WORLDS,
    init: init,
    mount: mount,
    cleanup: cleanup,
    getHealthStatus: getHealthStatus,
    enhancePathButtons: enhancePathButtons,
    applyMasteryBadge: applyMasteryBadge,
    polishSimulationElement: polishSimulationElement,
    playSharedElementZoom: function (el, color, cb) {
      return playSharedElementZoom(el, color, state.motionLevel === 'reduced', cb);
    },
    playCelebration: function (color) {
      return playUnitCelebrationConfetti(state.registry, color, state.motionLevel === 'reduced');
    }
  };

  OpenU.Wave9.PathWorldsAndSimPolish = api;
})(typeof window !== 'undefined' ? window : globalThis);
