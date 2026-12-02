/**
 * w9_07_microvideos_engine_v9.module.js
 * =====================================
 * OpenU Quest v9 (Wave 9) — Agent 07:
 * Hundreds of Smooth Unit Micro-Videos Factory, Adaptive Speech-Calibrated Player
 * & Academic Reels / TikTok Vertical Review Theater.
 *
 * Namespace: window.OpenU.Wave9.MicroVideosFactoryV9
 * Backward Compatibility: Bridges window.OpenU.Wave8.AnimatedVideoClipsStudio
 * Security: OWASP-clean (0 eval, 0 new Function, 0 external CDN dependencies)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.OpenU = window.OpenU || {};
    window.OpenU.Wave9 = window.OpenU.Wave9 || {};
    window.OpenU.Wave9.MicroVideosFactoryV9 = api;
    window.OpenU.Wave8 = window.OpenU.Wave8 || {};
    if (!window.OpenU.Wave8.AnimatedVideoClipsStudio) {
      window.OpenU.Wave8.AnimatedVideoClipsStudio = api;
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const VERSION = '9.0.0';
  const AGENT_ID = 'w9_07';

  const CHAR_META = {
    avital: { nameHe: 'אביטל', color: '#0284c7', bg: '#e0f2fe' },
    yair: { nameHe: 'יאיר', color: '#ca8a04', bg: '#fef9c3' },
    maayan: { nameHe: 'מעיין', color: '#16a34a', bg: '#dcfce7' },
    dino: { nameHe: 'דינו', color: '#9333ea', bg: '#f3e8ff' },
    yossi: { nameHe: 'פרופ׳ יוסי', color: '#be123c', bg: '#ffe4e6' }
  };

  const CATEGORY_LABELS = {
    all: 'הכל',
    intuition: 'פתיחה ואינטואיציה',
    mechanism: 'מנגנון חי',
    exam_trap: 'מלכודת מבחן',
    flash_recap: 'סיכום בזק',
    transition: 'מעבר פרק'
  };

  function ensureEventBus() {
    if (typeof window !== 'undefined') {
      window.OpenU = window.OpenU || {};
      if (window.OpenU.EventBus) return window.OpenU.EventBus;
    }
    const map = Object.create(null);
    const bus = {
      on: function (ev, fn) {
        if (!map[ev]) map[ev] = new Set();
        map[ev].add(fn);
        return function () { if (map[ev]) map[ev].delete(fn); };
      },
      emit: function (ev, payload) {
        if (map[ev]) map[ev].forEach(function (fn) { try { fn(payload); } catch (_e) {} });
      }
    };
    if (typeof window !== 'undefined') window.OpenU.EventBus = bus;
    return bus;
  }

  function computeAdaptiveBeatMs(beat, rate) {
    const r = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
    const words = (beat && Number(beat.wordCount)) || (beat && beat.captionHe ? beat.captionHe.trim().split(/\s+/).length : 8);
    const baseMs = Math.max(2400, words * 420);
    return Math.round(baseMs / r);
  }

  function makeFallbackAvatarSvg(charId) {
    const m = CHAR_META[charId] || CHAR_META.maayan;
    return '<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="22" fill="' + m.bg + '" stroke="' + m.color + '" stroke-width="2.5"/>' +
      '<circle cx="17" cy="20" r="2.6" fill="#0f172a"/><circle cx="31" cy="20" r="2.6" fill="#0f172a"/>' +
      '<path d="M16 30 Q24 36 32 30" stroke="' + m.color + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '</svg>';
  }

  const STYLE_ID = 'openu-w9-07-microvideos-styles';
  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.w9mv-root { font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif; direction:rtl; color:#0f172a; max-width:780px; margin:0 auto; }',
      '.w9mv-root * { box-sizing:border-box; }',
      '.w9mv-player-card { background:#ffffff; border:2px solid #e2e8f0; border-radius:22px; padding:14px; box-shadow:0 10px 28px rgba(15,23,42,0.08); }',
      '.w9mv-header { display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap; }',
      '.w9mv-title { font-weight:900; font-size:1rem; margin:0; color:#0f172a; }',
      '.w9mv-badge { font-size:0.75rem; font-weight:800; padding:4px 10px; border-radius:999px; color:#ffffff; }',
      '.w9mv-canvas-wrap { position:relative; border-radius:16px; overflow:hidden; border:2px solid #cbd5e1; background-color:#ffffff !important; color:#0f172a !important; }',
      '.w9mv-canvas { width:100%; height:220px; display:block; background-color:#ffffff !important; color:#0f172a !important; }',
      '.w9mv-timeline { width:100%; height:8px; background:#e2e8f0; border-radius:999px; overflow:hidden; margin:10px 0; cursor:pointer; }',
      '.w9mv-timeline-fill { height:100%; width:0%; background:linear-gradient(90deg, #1cb0f6, #58cc02); transition:width 0.15s linear; }',
      '.w9mv-caption-box { display:flex; align-items:flex-start; gap:10px; background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:16px; padding:10px 12px; margin-bottom:10px; min-height:74px; }',
      '.w9mv-avatar { width:46px; height:46px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; overflow:hidden; background:#ffffff; border:2px solid #cbd5e1; }',
      '.w9mv-avatar img { width:100%; height:100%; object-fit:cover; }',
      '.w9mv-char-name { font-weight:900; font-size:0.82rem; margin-bottom:2px; }',
      '.w9mv-caption-text { font-size:0.9rem; line-height:1.45; color:#0f172a; }',
      '.w9mv-controls { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px; }',
      '.w9mv-btn-group { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }',
      '.w9mv-btn { border:2px solid #cbd5e1; background:#ffffff; color:#0f172a; border-radius:12px; padding:6px 11px; font-weight:800; font-size:0.8rem; cursor:pointer; box-shadow:0 3px 0 #cbd5e1; transition:transform 0.08s ease; font-family:inherit; }',
      '.w9mv-btn:active { transform:translateY(2px); box-shadow:0 1px 0 #cbd5e1; }',
      '.w9mv-btn-primary { background:#1cb0f6; color:#ffffff; border-color:#1899d6; box-shadow:0 3px 0 #1284ba; }',
      '.w9mv-btn-green { background:#58cc02; color:#ffffff; border-color:#46a302; box-shadow:0 3px 0 #3f9e00; }',
      '.w9mv-btn-gold { background:#ffc800; color:#0f172a; border-color:#d9a300; box-shadow:0 3px 0 #b48500; }',
      '.w9mv-btn.active-rate { background:#0f172a; color:#ffffff; border-color:#0f172a; }',
      /* Academic Reels Theater */
      '.w9mv-reels-bar { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px; align-items:center; }',
      '.w9mv-select { font-family:inherit; font-weight:800; font-size:0.84rem; padding:7px 10px; border-radius:12px; border:2px solid #cbd5e1; background:#ffffff; color:#0f172a; }',
      '.w9mv-reels-feed { display:flex; flex-direction:column; gap:14px; }',
      '.w9mv-reel-actions { display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:10px; padding-top:10px; border-top:1.5px solid #e2e8f0; flex-wrap:wrap; }',
      '.w9mv-status-msg { font-size:0.78rem; font-weight:800; color:#0284c7; }'
    ].join('\n');
    document.head.appendChild(s);
  }

  // =========================================================================
  // CANVAS KEYFRAME SCENE RENDERER (PURE WHITE #ffffff SURFACE, 12 CS SCENES)
  // =========================================================================

  function renderSceneFrame(ctx, w, h, clip, beatIdx, beatProgress, globalTime) {
    // Pure white canvas surface enforced silently in JS/CSS
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp engineering grid
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let x = 24; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 24; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const accent = (clip && clip.accentColor) || '#0284c7';
    const scene = (clip && clip.sceneType) || 'layers_architecture';
    const ease = 1 - Math.pow(1 - Math.min(1, beatProgress * 2.2), 3);
    const pulse = Math.sin(globalTime * 0.08) * 0.5 + 0.5;

    ctx.save();
    // Subtle smooth camera zoom
    const zoom = 1 + 0.03 * Math.sin(globalTime * 0.025);
    ctx.translate(w / 2, h / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-w / 2, -h / 2);

    if (scene === 'disk_raid') {
      // Rotating Disk Platter + Moving SCAN Arm
      const cx = w * 0.5, cy = h * 0.52, rMax = Math.min(w, h) * 0.36;
      for (let r = rMax; r >= 22; r -= 18) {
        ctx.strokeStyle = r === rMax ? accent : '#cbd5e1';
        ctx.lineWidth = r === rMax ? 3 : 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      }
      const armAng = -0.6 + Math.sin(globalTime * 0.04 + beatIdx) * 0.55;
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx + rMax + 24, cy + 28);
      ctx.lineTo(cx + Math.cos(armAng) * (rMax * 0.6), cy + Math.sin(armAng) * (rMax * 0.6)); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(cx + Math.cos(armAng) * (rMax * 0.6), cy + Math.sin(armAng) * (rMax * 0.6), 7, 0, Math.PI * 2); ctx.fill();
    } else if (scene === 'mesi_multicore' || scene === 'rag_banker') {
      // 4-Core MESI Cache Grid or RAG Graph
      const labels = scene === 'mesi_multicore' ? ['Core 0 (M)', 'Core 1 (E)', 'Core 2 (S)', 'Core 3 (I)'] : ['P1', 'R1', 'P2', 'R2'];
      const coords = [[w * 0.25, h * 0.3], [w * 0.75, h * 0.3], [w * 0.25, h * 0.72], [w * 0.75, h * 0.72]];
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(coords[0][0], coords[0][1]); ctx.lineTo(coords[1][0], coords[1][1]);
      ctx.lineTo(coords[3][0], coords[3][1]); ctx.lineTo(coords[2][0], coords[2][1]); ctx.closePath(); ctx.stroke();

      // Animated data packet on bus
      const seg = Math.floor(globalTime * 0.04) % 4;
      const frac = (globalTime * 0.04) % 1;
      const pA = coords[seg], pB = coords[(seg + 1) % 4];
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.arc(pA[0] + (pB[0] - pA[0]) * frac, pA[1] + (pB[1] - pA[1]) * frac, 6, 0, Math.PI * 2); ctx.fill();

      coords.forEach(function (pt, idx) {
        const active = (idx === (beatIdx % 4));
        ctx.fillStyle = active ? accent : '#e0f2fe';
        ctx.strokeStyle = accent; ctx.lineWidth = active ? 3.5 : 2;
        ctx.beginPath(); ctx.roundRect(pt[0] - 44, pt[1] - 20, 88, 40, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = active ? '#ffffff' : '#0f172a';
        ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(labels[idx], pt[0], pt[1] + 5);
      });
    } else if (scene === 'protection_rings') {
      const cx = w / 2, cy = h / 2;
      ['Ring 3', 'Ring 2', 'Ring 1', 'Ring 0'].forEach(function (lbl, i) {
        const r = 82 - i * 19;
        ctx.fillStyle = i === (beatIdx % 4) ? accent + '33' : '#f8fafc';
        ctx.strokeStyle = accent; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Ring 0 (Kernel)', cx, cy + 4);
    } else {
      // Universal 3-Stage Animated Architecture Pipeline (Layers / Threads / MMU / Inode / xv6 / Docker)
      const stagesMap = {
        layers_architecture: ['Applications', 'OS Kernel', 'Hardware'],
        threads_scheduler: ['Ready Queue', 'CPU Cores', 'Mutex Lock'],
        mmu_tlb_wsclock: ['Virtual Addr', 'TLB / MMU', 'Physical RAM'],
        inode_fs: ['Directory', 'Inode Table', 'Data Blocks'],
        vtx_ept_cloud: ['Guest VM', 'Hypervisor', 'Host Silicon'],
        xv6_docker: ['Container', 'Namespaces', 'Linux Kernel']
      };
      const stages = stagesMap[scene] || ['Input', 'Kernel Engine', 'Output'];
      const bw = Math.min(120, w * 0.26), bh = 62;
      const xs = [w * 0.18, w * 0.5, w * 0.82];
      const cy = h * 0.52;

      // Flowing connection arrows
      ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = -globalTime * 1.4;
      ctx.beginPath(); ctx.moveTo(xs[0] + bw / 2, cy); ctx.lineTo(xs[1] - bw / 2, cy);
      ctx.moveTo(xs[1] + bw / 2, cy); ctx.lineTo(xs[2] - bw / 2, cy); ctx.stroke();
      ctx.setLineDash([]);

      // Moving energy packet
      const pktX = xs[0] + ((globalTime * 2.2) % (xs[2] - xs[0]));
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.arc(pktX, cy, 6.5, 0, Math.PI * 2); ctx.fill();

      stages.forEach(function (lbl, i) {
        const isActive = (i === (beatIdx % 3));
        const lift = isActive ? -6 * ease : 0;
        ctx.fillStyle = isActive ? accent : '#f0f9ff';
        ctx.strokeStyle = accent; ctx.lineWidth = isActive ? 3.5 : 2;
        ctx.beginPath(); ctx.roundRect(xs[i] - bw / 2, cy - bh / 2 + lift, bw, bh, 14); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isActive ? '#ffffff' : '#0f172a';
        ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(lbl, xs[i], cy + 4 + lift);
      });
    }

    // Step indicator pill in top-left corner of canvas
    ctx.restore();
    const totalBeats = (clip && clip.beats && clip.beats.length) || 1;
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText((clip ? clip.subchapterId : '') + '  •  ' + (beatIdx + 1) + '/' + totalBeats, 12, 20);
  }

  // =========================================================================
  // MICRO-VIDEOS FACTORY & PLAYER ENGINE CLASS
  // =========================================================================

  class MicroVideosFactoryV9Engine {
    constructor() {
      this.bus = ensureEventBus();
      this.bundle = null;
      this.clipsById = Object.create(null);
      this.playbackRate = 1.0;
      this.narrationEnabled = true;
      this.understoodIds = new Set();
      this.savedIds = new Set();
      this._rafs = new Set();
      this._timers = new Set();
      this._unsubs = [];
      this._voiceSpeaking = false;
      this._pendingVoiceResolve = null;
    }

    init(appContext) {
      if (appContext && appContext.bundle) {
        this.loadBundle(appContext.bundle);
      }
      if (appContext && typeof appContext.playbackRate === 'number') {
        this.playbackRate = appContext.playbackRate;
      }
      this._bindBus();
      return this;
    }

    loadBundle(bundle) {
      this.bundle = bundle;
      this.clipsById = Object.create(null);
      if (bundle && Array.isArray(bundle.clips)) {
        const self = this;
        bundle.clips.forEach(function (c) { self.clipsById[c.clipId] = c; });
      }
      return this;
    }

    _bindBus() {
      this._unsubs.forEach(function (u) { try { u(); } catch (_e) {} });
      this._unsubs = [];
      const self = this;
      this._unsubs.push(this.bus.on('settings:changed', function (cfg) {
        if (!cfg) return;
        const s = cfg.settings && typeof cfg.settings === 'object' ? cfg.settings : cfg;
        if (typeof s.speechRate === 'number') self.playbackRate = s.speechRate;
        if (typeof cfg.narrationEnabled === 'boolean') self.narrationEnabled = cfg.narrationEnabled;
        else if (typeof s.microVideoNarration === 'boolean') self.narrationEnabled = s.microVideoNarration;
      }));
      this._unsubs.push(this.bus.on('voice:rateChanged', function (p) {
        if (p && typeof p.rate === 'number') self.playbackRate = p.rate;
      }));
      this._unsubs.push(this.bus.on('voice:speakStart', function () { self._voiceSpeaking = true; }));
      this._unsubs.push(this.bus.on('voice:speakEnd', function () {
        self._voiceSpeaking = false;
        if (self._pendingVoiceResolve) {
          const fn = self._pendingVoiceResolve;
          self._pendingVoiceResolve = null;
          fn();
        }
      }));
    }

    getClip(clipId) {
      return this.clipsById[clipId] || (this.bundle && this.bundle.clips && this.bundle.clips[0]) || null;
    }

    getClipsForSubchapter(subchapterId) {
      if (!this.bundle || !this.bundle.bySubchapter) return [];
      const ids = this.bundle.bySubchapter[String(subchapterId)] || [];
      const self = this;
      return ids.map(function (id) { return self.clipsById[id]; }).filter(Boolean);
    }

    getClipsForChapter(chapterNum) {
      if (!this.bundle || !this.bundle.clips) return [];
      if (!chapterNum || chapterNum === 'all') return this.bundle.clips;
      return this.bundle.clips.filter(function (c) { return String(c.chapter) === String(chapterNum); });
    }

    _speakBeat(beat) {
      if (!this.narrationEnabled || !beat || !beat.ttsText) return;
      let spokenText = beat.ttsText;
      // Enrich pronunciation via Agent 03 DialogueFlowAndPronunciation when loaded
      if (typeof window !== 'undefined' && window.OpenU && window.OpenU.Wave9 && window.OpenU.Wave9.DialogueFlowAndPronunciation) {
        try {
          const fmt = window.OpenU.Wave9.DialogueFlowAndPronunciation;
          if (typeof fmt.formatSpeechBubble === 'function') {
            const res = fmt.formatSpeechBubble(spokenText, beat.character || 'maayan');
            if (res && res.ttsText) spokenText = res.ttsText;
          }
        } catch (_e0) {}
      }
      // Prefer Agent 05 StudioAudioAndVoices10x when present
      if (typeof window !== 'undefined' && window.OpenU && window.OpenU.Wave9 && window.OpenU.Wave9.StudioAudioAndVoices10x) {
        try {
          if (typeof window.OpenU.Wave9.StudioAudioAndVoices10x.speak === 'function') {
            window.OpenU.Wave9.StudioAudioAndVoices10x.speak(beat.character, spokenText, { rate: this.playbackRate, rateMultiplier: this.playbackRate });
            return;
          }
        } catch (_e) {}
      }
      this.bus.emit('character:speak', { character: beat.character, text: spokenText, rate: this.playbackRate, rateMultiplier: this.playbackRate });
    }

    mount(containerEl, params) {
      if (!containerEl) return this;
      injectStyles();
      const opts = params || {};
      if (opts.mode === 'reels') {
        return this.mountReelsTheater(containerEl, opts);
      }
      const clip = opts.clipId ? this.getClip(opts.clipId) : (opts.subchapterId ? (this.getClipsForSubchapter(opts.subchapterId)[0] || this.getClip()) : this.getClip());
      if (!clip) return this;
      return this._renderSinglePlayer(containerEl, clip, opts);
    }

    _renderSinglePlayer(containerEl, clip, opts) {
      const self = this;
      const root = document.createElement('div');
      root.className = 'w9mv-root';

      const card = document.createElement('div');
      card.className = 'w9mv-player-card';
      card.setAttribute('data-clip-id', clip.clipId);

      const hdr = document.createElement('div');
      hdr.className = 'w9mv-header';
      hdr.innerHTML =
        '<h3 class="w9mv-title">' + clip.titleHe + '</h3>' +
        '<span class="w9mv-badge" style="background:' + clip.accentColor + ';">פרק ' + clip.chapter + ' • ' + (CATEGORY_LABELS[clip.category] || 'סרטון קצר') + '</span>';
      card.appendChild(hdr);

      const canvasWrap = document.createElement('div');
      canvasWrap.className = 'w9mv-canvas-wrap';
      const canvas = document.createElement('canvas');
      canvas.className = 'w9mv-canvas';
      canvas.width = 640;
      canvas.height = 220;
      canvasWrap.appendChild(canvas);
      card.appendChild(canvasWrap);

      const timeline = document.createElement('div');
      timeline.className = 'w9mv-timeline';
      const fill = document.createElement('div');
      fill.className = 'w9mv-timeline-fill';
      timeline.appendChild(fill);
      card.appendChild(timeline);

      const capBox = document.createElement('div');
      capBox.className = 'w9mv-caption-box';
      const avatarEl = document.createElement('div');
      avatarEl.className = 'w9mv-avatar';
      const capContent = document.createElement('div');
      const charNameEl = document.createElement('div');
      charNameEl.className = 'w9mv-char-name';
      const capTextEl = document.createElement('div');
      capTextEl.className = 'w9mv-caption-text';
      capContent.appendChild(charNameEl);
      capContent.appendChild(capTextEl);
      capBox.appendChild(avatarEl);
      capBox.appendChild(capContent);
      card.appendChild(capBox);

      const controls = document.createElement('div');
      controls.className = 'w9mv-controls';
      const leftGrp = document.createElement('div');
      leftGrp.className = 'w9mv-btn-group';
      const rightGrp = document.createElement('div');
      rightGrp.className = 'w9mv-btn-group';

      const btnPlay = document.createElement('button');
      btnPlay.type = 'button'; btnPlay.className = 'w9mv-btn w9mv-btn-primary';
      btnPlay.setAttribute('data-action', 'play-pause');
      btnPlay.textContent = '▶ נגן';

      const btnPrev = document.createElement('button');
      btnPrev.type = 'button'; btnPrev.className = 'w9mv-btn';
      btnPrev.setAttribute('data-action', 'prev-step');
      btnPrev.textContent = '⏮ קודם';

      const btnNext = document.createElement('button');
      btnNext.type = 'button'; btnNext.className = 'w9mv-btn';
      btnNext.setAttribute('data-action', 'next-step');
      btnNext.textContent = 'הבא ⏭';

      const btnReplay = document.createElement('button');
      btnReplay.type = 'button'; btnReplay.className = 'w9mv-btn';
      btnReplay.setAttribute('data-action', 'replay');
      btnReplay.textContent = '↻ מהתחלה';

      leftGrp.appendChild(btnPlay);
      leftGrp.appendChild(btnPrev);
      leftGrp.appendChild(btnNext);
      leftGrp.appendChild(btnReplay);

      [0.75, 1.0, 1.25].forEach(function (rt) {
        const rb = document.createElement('button');
        rb.type = 'button';
        rb.className = 'w9mv-btn' + (Math.abs(self.playbackRate - rt) < 0.05 ? ' active-rate' : '');
        rb.setAttribute('data-rate', String(rt));
        rb.textContent = rt + 'x';
        rb.addEventListener('click', function () {
          self.playbackRate = rt;
          rightGrp.querySelectorAll('[data-rate]').forEach(function (x) {
            x.classList.toggle('active-rate', x === rb);
          });
          self.bus.emit('voice:rateChanged', { rate: rt });
        });
        rightGrp.appendChild(rb);
      });

      controls.appendChild(leftGrp);
      controls.appendChild(rightGrp);
      card.appendChild(controls);

      // Optional Reels action bar ("הבנתי ✓" + "שמור לחזרה ★")
      if (opts && opts.showReelActions) {
        const rBar = document.createElement('div');
        rBar.className = 'w9mv-reel-actions';
        const statusMsg = document.createElement('span');
        statusMsg.className = 'w9mv-status-msg';
        statusMsg.textContent = 'משך מכויל: כ-' + clip.durationSec + ' שנ׳';

        const rBtns = document.createElement('div');
        rBtns.className = 'w9mv-btn-group';
        const btnGotIt = document.createElement('button');
        btnGotIt.type = 'button'; btnGotIt.className = 'w9mv-btn w9mv-btn-green';
        btnGotIt.setAttribute('data-action', 'understood');
        btnGotIt.textContent = self.understoodIds.has(clip.clipId) ? 'הבנתי ✓' : 'הבנתי ✓ (+10 XP)';
        btnGotIt.addEventListener('click', function () {
          self.understoodIds.add(clip.clipId);
          btnGotIt.textContent = 'הבנתי ✓';
          statusMsg.textContent = 'נשמר כהובן! +10 XP';
          self.bus.emit('xp:gained', { amount: 10, source: clip.clipId });
          self.bus.emit('db:sync', { microvideoUnderstood: clip.clipId });
        });

        const btnSave = document.createElement('button');
        btnSave.type = 'button'; btnSave.className = 'w9mv-btn w9mv-btn-gold';
        btnSave.setAttribute('data-action', 'save-review');
        btnSave.textContent = self.savedIds.has(clip.clipId) ? 'נשמר לחזרה ★' : 'שמור לחזרה ★';
        btnSave.addEventListener('click', function () {
          if (self.savedIds.has(clip.clipId)) {
            self.savedIds.delete(clip.clipId);
            btnSave.textContent = 'שמור לחזרה ★';
          } else {
            self.savedIds.add(clip.clipId);
            btnSave.textContent = 'נשמר לחזרה ★';
            statusMsg.textContent = 'נוסף לרשימת החזרה לפני מבחן';
            self.bus.emit('db:sync', { microvideoSaved: clip.clipId });
          }
        });

        rBtns.appendChild(btnGotIt);
        rBtns.appendChild(btnSave);
        rBar.appendChild(statusMsg);
        rBar.appendChild(rBtns);
        card.appendChild(rBar);
      }

      root.appendChild(card);
      containerEl.innerHTML = '';
      containerEl.appendChild(root);

      // Playback state machine with calibrated non-rushed beat pacing
      const ctx2d = canvas.getContext('2d');
      let playing = Boolean(opts && opts.autoplay);
      let beatIdx = 0;
      let beatElapsedMs = 0;
      let lastTs = 0;
      let globalT = 0;
      const beats = clip.beats || [];

      function showBeat(idx, speakNow) {
        beatIdx = Math.max(0, Math.min(beats.length - 1, idx));
        beatElapsedMs = 0;
        const b = beats[beatIdx];
        if (!b) return;
        const cm = CHAR_META[b.character] || CHAR_META.maayan;
        charNameEl.textContent = cm.nameHe;
        charNameEl.style.color = cm.color;
        capTextEl.innerHTML = b.captionHtml || b.captionHe;

        if (b.character === 'maayan' && self.bundle && self.bundle.maayanStickerWebp) {
          avatarEl.innerHTML = '<img src="' + self.bundle.maayanStickerWebp + '" alt="מעיין" />';
        } else {
          avatarEl.innerHTML = makeFallbackAvatarSvg(b.character);
        }
        fill.style.width = (((beatIdx + 1) / Math.max(1, beats.length)) * 100).toFixed(1) + '%';
        self.bus.emit('microvideo:step', { clipId: clip.clipId, stepIndex: beatIdx, totalSteps: beats.length });
        if (speakNow) self._speakBeat(b);
      }

      btnPlay.addEventListener('click', function () {
        playing = !playing;
        btnPlay.textContent = playing ? '⏸ השהה' : '▶ נגן';
        if (playing) {
          lastTs = 0;
          self._speakBeat(beats[beatIdx]);
        }
      });
      btnPrev.addEventListener('click', function () { showBeat(beatIdx - 1, playing); });
      btnNext.addEventListener('click', function () { showBeat(beatIdx + 1, playing); });
      btnReplay.addEventListener('click', function () {
        playing = true;
        btnPlay.textContent = '⏸ השהה';
        showBeat(0, true);
      });
      timeline.addEventListener('click', function (e) {
        const r = timeline.getBoundingClientRect();
        const frac = Math.max(0, Math.min(0.999, (r.right - e.clientX) / Math.max(1, r.width)));
        showBeat(Math.floor(frac * beats.length), playing);
      });

      showBeat(0, false);
      this.bus.emit('microvideo:ready', { clipId: clip.clipId, totalSteps: beats.length });

      function tick(ts) {
        if (!document.body.contains(canvas)) return;
        const dt = lastTs ? Math.min(80, ts - lastTs) : 16;
        lastTs = ts;
        globalT += 1;

        const curBeat = beats[beatIdx];
        const targetMs = computeAdaptiveBeatMs(curBeat, self.playbackRate);
        if (playing) {
          beatElapsedMs += dt;
          if (beatElapsedMs >= targetMs && !self._voiceSpeaking) {
            if (beatIdx < beats.length - 1) {
              showBeat(beatIdx + 1, true);
            } else {
              playing = false;
              btnPlay.textContent = '▶ נגן שוב';
            }
          }
        }
        const prog = Math.min(1, beatElapsedMs / Math.max(1, targetMs));
        renderSceneFrame(ctx2d, canvas.width, canvas.height, clip, beatIdx, prog, globalT);
        const rid = window.requestAnimationFrame(tick);
        self._rafs.add(rid);
      }
      const rid = window.requestAnimationFrame(tick);
      this._rafs.add(rid);
      return this;
    }

    // Go-Beyond Feature: Academic Reels / TikTok Vertical Review Theater
    mountReelsTheater(containerEl, opts) {
      if (!containerEl) return this;
      injectStyles();
      const self = this;
      const root = document.createElement('div');
      root.className = 'w9mv-root';

      let filterChapter = (opts && opts.chapter) || 'all';
      let filterCat = (opts && opts.category) || 'all';

      const bar = document.createElement('div');
      bar.className = 'w9mv-reels-bar';

      const chSel = document.createElement('select');
      chSel.className = 'w9mv-select';
      chSel.setAttribute('aria-label', 'סינון לפי פרק');
      chSel.innerHTML = '<option value="all">כל 10 הפרקים (' + (this.bundle ? this.bundle.clips.length : 0) + ' סרטונים)</option>';
      for (let i = 1; i <= 10; i++) {
        chSel.innerHTML += '<option value="' + i + '">פרק ' + i + '</option>';
      }
      chSel.value = String(filterChapter);

      const catSel = document.createElement('select');
      catSel.className = 'w9mv-select';
      catSel.setAttribute('aria-label', 'סינון לפי סוג סרטון');
      Object.keys(CATEGORY_LABELS).forEach(function (k) {
        catSel.innerHTML += '<option value="' + k + '">' + CATEGORY_LABELS[k] + '</option>';
      });
      catSel.value = filterCat;

      const countPill = document.createElement('span');
      countPill.className = 'w9mv-status-msg';

      bar.appendChild(chSel);
      bar.appendChild(catSel);
      bar.appendChild(countPill);
      root.appendChild(bar);

      const feed = document.createElement('div');
      feed.className = 'w9mv-reels-feed';
      root.appendChild(feed);

      function renderFeed() {
        feed.innerHTML = '';
        let list = self.getClipsForChapter(filterChapter);
        if (filterCat !== 'all') {
          list = list.filter(function (c) { return c.category === filterCat; });
        }
        countPill.textContent = 'מציג ' + Math.min(8, list.length) + ' מתוך ' + list.length + ' סרטונים';
        list.slice(0, 8).forEach(function (clip) {
          const slot = document.createElement('div');
          feed.appendChild(slot);
          self._renderSinglePlayer(slot, clip, { showReelActions: true, autoplay: false });
        });
      }

      chSel.addEventListener('change', function () { filterChapter = chSel.value; renderFeed(); });
      catSel.addEventListener('change', function () { filterCat = catSel.value; renderFeed(); });

      containerEl.innerHTML = '';
      containerEl.appendChild(root);
      renderFeed();
      return this;
    }

    getHealthStatus() {
      return {
        version: VERSION,
        agentId: AGENT_ID,
        loadedClips: this.bundle && this.bundle.clips ? this.bundle.clips.length : 0,
        playbackRate: this.playbackRate,
        understoodCount: this.understoodIds.size,
        savedCount: this.savedIds.size,
        healthy: Boolean(this.bundle && this.bundle.clips && this.bundle.clips.length >= 200)
      };
    }

    cleanup() {
      this._rafs.forEach(function (id) { if (typeof window !== 'undefined') window.cancelAnimationFrame(id); });
      this._rafs.clear();
      this._timers.forEach(function (id) { clearTimeout(id); clearInterval(id); });
      this._timers.clear();
      this._unsubs.forEach(function (u) { try { u(); } catch (_e) {} });
      this._unsubs = [];
    }
  }

  const singleton = new MicroVideosFactoryV9Engine();

  return {
    version: VERSION,
    agentId: AGENT_ID,
    namespace: 'window.OpenU.Wave9.MicroVideosFactoryV9',
    computeAdaptiveBeatMs: computeAdaptiveBeatMs,
    MicroVideosFactoryV9Engine: MicroVideosFactoryV9Engine,
    init: function (appContext) { return singleton.init(appContext); },
    loadBundle: function (bundle) { return singleton.loadBundle(bundle); },
    mount: function (containerEl, params) { return singleton.mount(containerEl, params); },
    mountReelsTheater: function (containerEl, opts) { return singleton.mountReelsTheater(containerEl, opts); },
    getClip: function (clipId) { return singleton.getClip(clipId); },
    getClipsForSubchapter: function (sid) { return singleton.getClipsForSubchapter(sid); },
    getClipsForChapter: function (ch) { return singleton.getClipsForChapter(ch); },
    getHealthStatus: function () { return singleton.getHealthStatus(); },
    cleanup: function () { return singleton.cleanup(); }
  };
});
