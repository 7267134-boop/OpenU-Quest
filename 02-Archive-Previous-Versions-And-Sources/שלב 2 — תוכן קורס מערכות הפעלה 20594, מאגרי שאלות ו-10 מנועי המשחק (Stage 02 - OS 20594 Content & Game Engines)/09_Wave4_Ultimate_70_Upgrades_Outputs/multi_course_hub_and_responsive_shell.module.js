/**
 * OpenU Quest — Upgrades #66–#68: MultiCourseHub & Responsive Device-Adaptation Engine
 * File: multi_course_hub_and_responsive_shell.module.js
 * Registered under: window.OpenU.MultiCourseHub
 *
 * Capabilities:
 * 1. Universal Multi-Course Hub supporting 7 Open University courses:
 *    - 20594_os (Operating Systems — Sky & Indigo — 10 Chapters, 61 Sub-chapters, 10 Canvas Games)
 *    - 20109 (Linear Algebra 1 — Rose & Matrix — 13 Units + Active Spiral Pilot)
 *    - 20474 (Infinitesimal Calculus 1 — Emerald & Teal — 8 Units + Active Spiral Pilot)
 *    - 20551 (Intro to AI — Violet & Amber — 12 Units + Active Spiral Pilot)
 *    - 20906 (OOP Smalltalk/Squeak — Squeak Purple & Fuchsia — 10 Units + Active Spiral Pilot)
 *    - 20905 (Programming Languages — Indigo & Cyan — 9 Units + Active Spiral Pilot)
 *    - 20940 (Intro to Cybersecurity — Cyber Neon Cyan — 9 Units + Active Spiral Pilot)
 * 2. Responsive Mobile Viewport & Device-Adaptation Engine:
 *    - Automatic & simulated adaptation for Compact Phones (320-375px), Standard Phones (390-430px),
 *      Foldables (600-840px), and Tablets (841px+ iPad / Galaxy Tab).
 *    - Virtual Keyboard Anti-Overlap via window.visualViewport API (--ou-kb-offset).
 *    - Safe-Area Insets (env(safe-area-inset-*)) and >=48px ergonomic thumb targets.
 */

(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});

  if (!OpenU.EventBus) {
    const _listeners = {};
    OpenU.EventBus = {
      on(evt, fn) {
        (_listeners[evt] = _listeners[evt] || []).push(fn);
        return () => this.off(evt, fn);
      },
      off(evt, fn) {
        if (!_listeners[evt]) return;
        _listeners[evt] = _listeners[evt].filter(f => f !== fn);
      },
      emit(evt, payload) {
        (_listeners[evt] || []).forEach(fn => {
          try { fn(payload); } catch (_) {}
        });
      }
    };
  }

  // =========================================================================
  // 1. DEVICE-ADAPTATION & RESPONSIVE VIEWPORT ENGINE (Upgrade #68)
  // =========================================================================
  const DEVICE_PROFILES = {
    auto: { id: 'auto', label: 'זיהוי אוטומטי (Auto)', widthPx: null, icon: '📐' },
    compact_phone: { id: 'compact_phone', label: 'iPhone SE / Mini (360px)', widthPx: 360, icon: '📱' },
    standard_phone: { id: 'standard_phone', label: 'Galaxy S24 / iPhone 15 Pro (412px)', widthPx: 412, icon: '📲' },
    foldable_unfolded: { id: 'foldable_unfolded', label: 'Galaxy Z Fold / Pixel Fold (768px)', widthPx: 768, icon: '📖' },
    tablet_landscape: { id: 'tablet_landscape', label: 'iPad / Galaxy Tab (1024px)', widthPx: 1024, icon: '🖥️' }
  };

  class DeviceAdaptationEngine {
    constructor() {
      this.simulatedProfileId = 'auto';
      this.keyboardOpen = false;
      this.keyboardOffsetPx = 0;
      this.currentProfile = 'standard_phone';
      this.listeners = [];
    }

    init() {
      if (typeof global === 'undefined' || !global.document) return;
      this.updateViewportMetrics();

      global.addEventListener('resize', () => this.updateViewportMetrics(), { passive: true });

      // Virtual Keyboard anti-overlap via visualViewport API
      if (global.visualViewport) {
        global.visualViewport.addEventListener('resize', () => {
          const layoutH = global.innerHeight || document.documentElement.clientHeight;
          const visualH = global.visualViewport.height;
          const diff = Math.max(0, Math.round(layoutH - visualH));
          this.keyboardOpen = diff > 110;
          this.keyboardOffsetPx = this.keyboardOpen ? diff : 0;
          document.documentElement.style.setProperty('--ou-kb-offset', `${this.keyboardOffsetPx}px`);
          document.body.classList.toggle('ou-keyboard-open', this.keyboardOpen);
          this.notify();
        });
      }

      // Fallback focus detection for inputs/textareas on mobile
      document.addEventListener('focusin', e => {
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') {
          document.body.classList.add('ou-input-focused');
          setTimeout(() => {
            try { e.target.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (_) {}
          }, 180);
        }
      });
      document.addEventListener('focusout', () => {
        document.body.classList.remove('ou-input-focused');
      });
    }

    classifyWidth(w) {
      if (w <= 375) return 'compact_phone';
      if (w <= 480) return 'standard_phone';
      if (w <= 840) return 'foldable_unfolded';
      return 'tablet_landscape';
    }

    setSimulatedProfile(profileId) {
      if (!DEVICE_PROFILES[profileId]) return;
      this.simulatedProfileId = profileId;
      this.updateViewportMetrics();
    }

    getEffectiveWidth() {
      const sim = DEVICE_PROFILES[this.simulatedProfileId];
      if (sim && sim.widthPx) return sim.widthPx;
      return (typeof global !== 'undefined' && global.innerWidth) ? global.innerWidth : 412;
    }

    updateViewportMetrics() {
      const w = this.getEffectiveWidth();
      this.currentProfile = this.classifyWidth(w);
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-ou-device', this.currentProfile);
        document.documentElement.style.setProperty('--ou-viewport-w', `${w}px`);
      }
      this.notify();
    }

    onChange(fn) {
      this.listeners.push(fn);
    }

    notify() {
      const state = {
        profile: this.currentProfile,
        simulatedProfileId: this.simulatedProfileId,
        effectiveWidth: this.getEffectiveWidth(),
        keyboardOpen: this.keyboardOpen,
        keyboardOffsetPx: this.keyboardOffsetPx,
        isMultiColumn: this.currentProfile === 'foldable_unfolded' || this.currentProfile === 'tablet_landscape'
      };
      this.listeners.forEach(fn => {
        try { fn(state); } catch (_) {}
      });
      OpenU.EventBus.emit('viewport:changed', state);
    }
  }

  // =========================================================================
  // 2. UNIVERSAL MULTI-COURSE HUB & SPIRAL PILOT PLAYER (Upgrades #66–#67)
  // =========================================================================
  function isolateBidiText(str) {
    if (!str || typeof str !== 'string') return '';
    const protectedBlocks = [];
    const placeholder = str.replace(
      /(<(?:pre|code|bdi|script|style|svg)[\s\S]*?<\/(?:pre|code|bdi|script|style|svg)>|\$\$[\s\S]+?\$\$|\$[^$\n]+\$|<[^>]+>)/gi,
      m => {
        const idx = protectedBlocks.length;
        if (m.startsWith('$$') || m.startsWith('$')) {
          protectedBlocks.push(`<span class="ou-math-ltr" dir="ltr">${m}</span>`);
        } else {
          protectedBlocks.push(m);
        }
        return `\u0000BIDI_${idx}\u0000`;
      }
    );
    const wrapped = placeholder.replace(
      /([A-Za-z_][A-Za-z0-9_.\-+/*:()&,\s]*[A-Za-z0-9_()+*])/g,
      m => `<bdi class="ou-bidi-chip" dir="ltr">${m}</bdi>`
    );
    return wrapped.replace(/\u0000BIDI_(\d+)\u0000/g, (_, i) => protectedBlocks[Number(i)]);
  }

  class MultiCourseHub {
    constructor(config = {}) {
      this.container =
        typeof config.container === 'string'
          ? document.querySelector(config.container)
          : config.container;
      this.catalog = config.catalog || { courses: [] };
      this.courses = Array.isArray(this.catalog.courses) ? this.catalog.courses : [];
      this.deviceEngine = new DeviceAdaptationEngine();

      this.state = {
        activeCourseId: this.catalog.primaryCourseId || this.courses[0]?.courseId || '20594_os',
        activeTab: 'hub', // 'hub' | 'chapters' | 'spiral_pilot' | 'etl_inspector'
        activeMode: 'eyeLevelHtml', // 'eyeLevelHtml' | 'formalHtml' | 'summaryCheatSheetHtml'
        activeBiteIndex: 0,
        simStepIndex: 0,
        selectedAnswers: {},
        xp: 340,
        completedUnits: new Set(['20594_os:1.6']),
        searchQuery: ''
      };
    }

    init() {
      if (!this.container) {
        throw new Error('MultiCourseHub: target container not found.');
      }
      this.loadSavedState();
      this.deviceEngine.init();
      this.deviceEngine.onChange(() => this.syncViewportFrame());
      this.applyCoursePalette(this.getActiveCourse());
      this.render();
    }

    loadSavedState() {
      try {
        const raw = localStorage.getItem('openu_multi_course_hub_v4');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.activeCourseId && this.courses.some(c => c.courseId === parsed.activeCourseId)) {
            this.state.activeCourseId = parsed.activeCourseId;
          }
          if (typeof parsed.xp === 'number') this.state.xp = parsed.xp;
          if (Array.isArray(parsed.completedUnits)) {
            this.state.completedUnits = new Set(parsed.completedUnits);
          }
        }
      } catch (_) {}
    }

    saveState() {
      try {
        localStorage.setItem(
          'openu_multi_course_hub_v4',
          JSON.stringify({
            activeCourseId: this.state.activeCourseId,
            xp: this.state.xp,
            completedUnits: Array.from(this.state.completedUnits)
          })
        );
      } catch (_) {}
    }

    getActiveCourse() {
      return (
        this.courses.find(c => c.courseId === this.state.activeCourseId) ||
        this.courses[0]
      );
    }

    applyCoursePalette(course) {
      if (!course || !course.palette || typeof document === 'undefined') return;
      const p = course.palette;
      const root = document.documentElement;
      root.style.setProperty('--ou-primary', p.primary);
      root.style.setProperty('--ou-secondary', p.secondary);
      root.style.setProperty('--ou-accent', p.accent);
      root.style.setProperty('--ou-surface', p.surface);
      root.style.setProperty('--ou-border', p.border);
      root.style.setProperty('--ou-gradient', p.gradient);
    }

    selectCourse(courseId, openTab = 'spiral_pilot') {
      const target = this.courses.find(c => c.courseId === courseId);
      if (!target) return;
      this.state.activeCourseId = courseId;
      this.state.activeTab = openTab;
      this.state.activeBiteIndex = 0;
      this.state.simStepIndex = 0;
      this.applyCoursePalette(target);
      this.saveState();
      this.render();
      OpenU.EventBus.emit('course:changed', { courseId, course: target });
    }

    syncViewportFrame() {
      const frame = this.container.querySelector('[data-ou-viewport-frame]');
      const badge = this.container.querySelector('[data-ou-device-badge]');
      if (!frame) return;
      const simId = this.deviceEngine.simulatedProfileId;
      const effW = this.deviceEngine.getEffectiveWidth();
      const prof = this.deviceEngine.currentProfile;

      if (simId === 'auto') {
        frame.style.maxWidth = '100%';
      } else {
        frame.style.maxWidth = `${effW}px`;
      }
      frame.setAttribute('data-profile', prof);
      if (badge) {
        badge.textContent = `${DEVICE_PROFILES[prof]?.label || prof} • ${effW}px`;
      }
    }

    renderMathIfAvailable() {
      if (typeof global.renderMathInElement === 'function') {
        try {
          global.renderMathInElement(this.container, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false
          });
        } catch (_) {}
      }
    }

    renderCourseHubGrid(activeCourse) {
      const q = this.state.searchQuery.trim().toLowerCase();
      const filtered = this.courses.filter(c => {
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          c.courseNumber.includes(q) ||
          (c.englishTitle || '').toLowerCase().includes(q)
        );
      });

      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h2 class="text-base font-black text-slate-900">🎓 בורר הקורסים האוניברסלי (7 קורסים פעילים)</h2>
              <p class="text-xs text-slate-500">לחץ על כל קורס כדי לטעון את פלטת הצבעים הרשמית שלו, מפת הפרקים ויחידת הפיילוט הספירלית</p>
            </div>
            <input type="search" data-hub-search value="${this.state.searchQuery}" placeholder="חיפוש לפי שם קורס או מספר (20594, 20109, 20940)..." class="w-full sm:w-64 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none" />
          </div>

          <div class="ou-responsive-courses-grid">
            ${filtered
              .map(c => {
                const isSelected = c.courseId === activeCourse.courseId;
                const p = c.palette;
                return `
                  <article class="bg-white rounded-2xl border-2 transition-all overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md" style="border-color: ${
                  isSelected ? p.primary : '#e2e8f0'
                }">
                    <div>
                      <div class="p-3.5 text-white flex items-center justify-between" style="background: ${p.gradient}">
                        <div class="flex items-center gap-2">
                          <span class="text-2xl">${c.icon}</span>
                          <div>
                            <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-black/25"><bdi dir="ltr">#${c.courseNumber}</bdi></span>
                            <h3 class="text-base font-black leading-tight mt-0.5">${c.title}</h3>
                          </div>
                        </div>
                        <span class="text-[10px] font-extrabold px-2 py-1 rounded-full bg-white/20 backdrop-blur-xs">
                          <bdi dir="ltr">${p.name}</bdi>
                        </span>
                      </div>

                      <div class="p-3.5 space-y-2.5">
                        <div class="text-xs font-extrabold" style="color: ${p.primary}">
                          ${isolateBidiText(c.statusBadge)}
                        </div>
                        <div class="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                          <div class="bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                            <div class="font-black text-slate-900">${c.stats.chaptersCount}</div>
                            <div class="text-slate-500">פרקים</div>
                          </div>
                          <div class="bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                            <div class="font-black text-slate-900">${c.stats.subchaptersCount}</div>
                            <div class="text-slate-500">תתי-פרקים</div>
                          </div>
                          <div class="bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                            <div class="font-black text-slate-900">${c.stats.mcqBankCount}</div>
                            <div class="text-slate-500">שאלות מבחן</div>
                          </div>
                        </div>

                        <div class="text-xs bg-slate-50 rounded-xl p-2.5 border border-slate-200">
                          <div class="font-extrabold text-slate-700 mb-0.5">🌀 יחידת פיילוט ספירלית פעילה:</div>
                          <div class="text-slate-800 font-semibold">${isolateBidiText(`${c.pilotSpiralUnit.unitId}: ${c.pilotSpiralUnit.title}`)}</div>
                          <div class="text-[11px] text-emerald-700 font-bold mt-1">${isolateBidiText(c.pilotSpiralUnit.readingTimeBadge)}</div>
                        </div>
                      </div>
                    </div>

                    <div class="p-3 bg-slate-50 border-t border-slate-200 flex items-center gap-2">
                      <button type="button" data-select-course="${c.courseId}" data-target-tab="spiral_pilot" class="ou-thumb-btn flex-1 rounded-xl text-white text-xs font-black shadow-xs" style="background: ${p.gradient}">
                        🚀 פתח יחידה ספירלית
                      </button>
                      <button type="button" data-select-course="${c.courseId}" data-target-tab="chapters" class="ou-thumb-btn px-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold">
                        📚 ${c.chapters.length} פרקים
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    }

    renderChaptersView(course) {
      const p = course.palette;
      return `
        <div class="space-y-4">
          <div class="p-4 rounded-2xl text-white shadow-sm flex flex-wrap items-center justify-between gap-3" style="background: ${p.gradient}">
            <div>
              <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-black/25">קורס ${course.courseNumber} • פלטת <bdi dir="ltr">${p.name}</bdi></span>
              <h2 class="text-lg font-black mt-1">${course.icon} ${course.title} — סילבוס הפרקים המלא</h2>
              <p class="text-xs opacity-90">${course.chapters.length} פרקים מלאים • ${course.stats.subchaptersCount} תתי-פרקים • מקושר ל-Google Drive</p>
            </div>
            <div class="flex items-center gap-2">
              <a href="${course.driveFolderUrl}" target="_blank" rel="noopener noreferrer" class="ou-thumb-btn px-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-extrabold flex items-center">
                📂 תיקיית הדרייב ↗
              </a>
              <button type="button" data-switch-tab="spiral_pilot" class="ou-thumb-btn px-3.5 rounded-xl bg-white text-slate-900 text-xs font-black shadow">
                🌀 ליחידת הפיילוט הפעילה ←
              </button>
            </div>
          </div>

          <div class="space-y-2.5">
            ${course.chapters
              .map(
                (ch, idx) => `
              <div class="bg-white rounded-2xl border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-2 shadow-xs">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center text-white shrink-0" style="background: ${p.primary}">
                    ${ch.chapterNumber}
                  </span>
                  <div class="min-w-0">
                    <h3 class="text-sm font-extrabold text-slate-900">${isolateBidiText(ch.title)}</h3>
                    <div class="text-[11px] text-slate-500 mt-0.5">
                      ${ch.canvasGame ? `🎮 משחק סיום: <bdi dir="ltr">${ch.canvasGame}</bdi>` : `📄 קובץ מקור: <bdi dir="ltr">${ch.sourceFile || `chapter_${idx + 1}.html`}</bdi>`}
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  ${
                    ch.driveUrl
                      ? `<a href="${ch.driveUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">מקור בדרייב ↗</a>`
                      : ''
                  }
                  <button type="button" data-switch-tab="spiral_pilot" class="px-3 py-1.5 rounded-xl text-white text-xs font-extrabold" style="background: ${p.primary}">
                    תרגל ספירלית ←
                  </button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    }

    renderSpiralPilotView(course) {
      const unit = course.pilotSpiralUnit;
      const p = course.palette;
      const biteCards = unit.spiralBiteCards || [];
      const activeBite = biteCards[this.state.activeBiteIndex] || biteCards[0];
      const simSteps = unit.microSim?.steps || [];
      const activeSimStep = simSteps[this.state.simStepIndex] || simSteps[0];

      return `
        <div class="space-y-4">
          <!-- Unit Header with ReadingTimeCalculator Badge -->
          <div class="bg-white rounded-2xl border-2 p-4 shadow-xs" style="border-color: ${p.border}">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold text-white" style="background: ${p.primary}">
                ${course.icon} קורס ${course.courseNumber} • יחידה ספירלית ${unit.unitId}
              </span>
              <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                ${isolateBidiText(unit.readingTimeBadge)}
              </span>
            </div>
            <h2 class="text-lg font-black text-slate-900">${isolateBidiText(`${unit.unitId} ${unit.title}`)}</h2>
            <p class="text-xs text-slate-600 mt-1">${isolateBidiText(unit.subtitle)}</p>
          </div>

          <!-- Responsive 2-Column Layout on Foldables/Tablets, Stacked on Phones -->
          <div class="ou-spiral-split-layout">
            <!-- Right Column: 4 Spiral Bite Cards + 3-Mode Study Switcher -->
            <div class="space-y-4">
              <section class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                <div class="flex items-center justify-between mb-2.5">
                  <span class="text-xs font-black text-slate-800">🌀 כרטיסי ביס ספירליים (Spiral Micro-Cards):</span>
                  <span class="text-xs font-bold text-slate-500">כרטיס ${this.state.activeBiteIndex + 1} מתוך ${biteCards.length}</span>
                </div>
                <div class="grid grid-cols-4 gap-1.5 mb-3">
                  ${biteCards
                    .map(
                      (bc, idx) => `
                    <button type="button" data-bite-idx="${idx}" class="ou-thumb-btn rounded-xl text-xs font-extrabold border transition-all ${
                        idx === this.state.activeBiteIndex
                          ? 'text-white shadow-xs'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }" style="${idx === this.state.activeBiteIndex ? `background:${p.primary};border-color:${p.primary}` : ''}">
                      ביס ${idx + 1}
                    </button>
                  `
                    )
                    .join('')}
                </div>
                ${
                  activeBite
                    ? `
                  <div class="p-3.5 rounded-2xl border" style="background: ${p.surface}; border-color: ${p.border}">
                    <h3 class="text-sm font-black text-slate-900 mb-1.5">${isolateBidiText(activeBite.title)}</h3>
                    <p class="text-sm text-slate-800 leading-relaxed">${isolateBidiText(activeBite.text)}</p>
                  </div>
                `
                    : ''
                }
              </section>

              <!-- Single-Row 3-Mode Switcher -->
              <section class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                <div class="grid grid-cols-3 gap-1.5">
                  ${[
                    { key: 'eyeLevelHtml', icon: '🌱', lbl: 'בגובה העיניים' },
                    { key: 'formalHtml', icon: '📐', lbl: 'פורמלי ומדויק' },
                    { key: 'summaryCheatSheetHtml', icon: '⚡', lbl: 'תמצית למבחן' }
                  ]
                    .map(m => {
                      const active = this.state.activeMode === m.key;
                      return `
                        <button type="button" data-mode-key="${m.key}" class="ou-thumb-btn rounded-xl text-xs font-extrabold border flex flex-col items-center justify-center py-2 ${
                        active ? 'text-white shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200'
                      }" style="${active ? `background:${p.primary};border-color:${p.primary}` : ''}">
                          <span>${m.icon}</span>
                          <span>${m.lbl}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
                <div class="text-sm text-slate-800 leading-relaxed pt-1">
                  ${isolateBidiText(unit[this.state.activeMode] || unit.eyeLevelHtml)}
                </div>
              </section>
            </div>

            <!-- Left Column: White-Background (#ffffff) Micro-Simulation + Graded Questions -->
            <div class="space-y-4">
              <section class="bg-white rounded-2xl border-2 border-indigo-200 p-4 shadow-xs" style="background:#ffffff !important">
                <div class="flex items-center justify-between mb-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-50 text-indigo-800 border border-indigo-200">
                    🔬 סימולציה על רקע לבן (#ffffff) • צעד ${this.state.simStepIndex + 1}/${simSteps.length}
                  </span>
                </div>
                <h3 class="text-sm font-black text-slate-900 mb-3">${isolateBidiText(unit.microSim.title)}</h3>

                <!-- Circular Step Buttons (Step 1 immediately active on load) -->
                <div class="flex items-center justify-center gap-2.5 mb-3">
                  ${simSteps
                    .map(
                      (st, i) => `
                    <button type="button" data-sim-step="${i}" class="w-10 h-10 rounded-full font-black text-sm border-2 transition-all ${
                        i === this.state.simStepIndex
                          ? 'text-white shadow'
                          : 'bg-white text-slate-700 border-slate-300'
                      }" style="${i === this.state.simStepIndex ? `background:${p.primary};border-color:${p.primary}` : ''}">
                      ${i + 1}
                    </button>
                  `
                    )
                    .join('')}
                </div>

                <div class="bg-white border-2 border-slate-200 rounded-xl p-3 mb-2">
                  <div class="flex items-center justify-between mb-1.5">
                    <span class="text-xs font-extrabold text-slate-900">${isolateBidiText(activeSimStep.phaseLabel)}</span>
                    <span class="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-sky-50 text-sky-800 border border-sky-200">
                      <bdi dir="ltr">${activeSimStep.stateBadge}</bdi>
                    </span>
                  </div>
                  <p class="text-xs text-slate-700 leading-relaxed">${isolateBidiText(activeSimStep.explanation)}</p>
                </div>
              </section>

              <!-- Graded Spiral Question -->
              <section class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                <div class="text-xs font-black text-slate-900">🎯 שאלה מדורגת לאימות הבנה (+50 XP):</div>
                ${(unit.gradedQuestions || [])
                  .map(q => {
                    const picked = this.state.selectedAnswers[q.questionId];
                    return `
                      <div class="space-y-2">
                        <p class="text-xs font-bold text-slate-800">${isolateBidiText(q.prompt)}</p>
                        <div class="space-y-1.5">
                          ${q.options
                            .map(opt => {
                              const isPicked = picked === opt.id;
                              const isCorrect = opt.id === q.correctOptionId;
                              let cls = 'bg-slate-50 border-slate-200 text-slate-800';
                              if (picked && isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                              else if (picked && isPicked && !isCorrect) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                              return `
                                <button type="button" data-q-id="${q.questionId}" data-opt-id="${opt.id}" class="ou-thumb-btn w-full text-right px-3 py-2 rounded-xl border-2 text-xs transition ${cls}">
                                  <span class="font-black ml-1">${opt.id}.</span> ${isolateBidiText(opt.text)}
                                </button>
                              `;
                            })
                            .join('')}
                        </div>
                        ${
                          picked
                            ? `<div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-800">💡 ${isolateBidiText(q.explanation)}</div>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('')}
              </section>
            </div>
          </div>
        </div>
      `;
    }

    renderEtlInspectorView(course) {
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-base font-black text-slate-900">⚙️ מעבדת ההמרה האוניברסלית (<bdi dir="ltr">universal_course_to_spiral_etl.py</bdi>)</h2>
              <p class="text-xs text-slate-500">המרת כל קובץ <bdi dir="ltr">chapter_X.html</bdi> מכל קורס באו"פ לכרטיסי ביס ספירליים, נוסחת זמן קריאה ושאלות מדורגות</p>
            </div>
          </div>
          <pre class="code-block-ltr" dir="ltr"><code># הפעלה משורת הפקודה על כל קורס באוניברסיטה הפתוחה:
python3 universal_course_to_spiral_etl.py \\
  --input downloads/index_${course.courseNumber}.html \\
  --course-id ${course.courseId} \\
  --chapter 1 \\
  --output ${course.courseId}_ch01_spiral.json</code></pre>
          <div class="text-xs font-bold text-slate-700">תצוגה חיה של מבנה ה-JSON הספירלי של יחידת הפיילוט הפעילה (<bdi dir="ltr">${course.courseId}</bdi>):</div>
          <pre class="code-block-ltr max-h-72 overflow-y-auto" dir="ltr"><code>${JSON.stringify(course.pilotSpiralUnit, null, 2)}</code></pre>
        </div>
      `;
    }

    render() {
      const activeCourse = this.getActiveCourse();
      const p = activeCourse.palette;
      const effW = this.deviceEngine.getEffectiveWidth();
      const prof = this.deviceEngine.currentProfile;

      let mainViewHtml = '';
      if (this.state.activeTab === 'hub') mainViewHtml = this.renderCourseHubGrid(activeCourse);
      else if (this.state.activeTab === 'chapters') mainViewHtml = this.renderChaptersView(activeCourse);
      else if (this.state.activeTab === 'spiral_pilot') mainViewHtml = this.renderSpiralPilotView(activeCourse);
      else mainViewHtml = this.renderEtlInspectorView(activeCourse);

      this.container.innerHTML = `
        <div class="ou-shell-outer" dir="rtl">
          <!-- Device Viewport Adaptation Toolbar (Upgrade #68) -->
          <div class="bg-slate-900 text-white px-3 py-2 text-xs border-b border-slate-800 sticky top-0 z-40">
            <div class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded font-black text-white" style="background:${p.primary}">OpenU Multi-Course Hub</span>
                <span data-ou-device-badge class="font-mono text-[11px] text-sky-300">
                  ${DEVICE_PROFILES[prof]?.label || prof} • ${effW}px
                </span>
              </div>
              <div class="flex flex-wrap items-center gap-1">
                ${Object.values(DEVICE_PROFILES)
                  .map(
                    dp => `
                  <button type="button" data-sim-device="${dp.id}" class="px-2 py-1 rounded text-[11px] font-bold transition ${
                      this.deviceEngine.simulatedProfileId === dp.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }">
                    ${dp.icon} ${dp.id === 'auto' ? 'אוטומטי' : `${dp.widthPx}px`}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <!-- Adaptive Device Viewport Frame -->
          <div data-ou-viewport-frame data-profile="${prof}" class="ou-viewport-frame mx-auto transition-all">
            <!-- Top Course Switcher Ribbon -->
            <header class="bg-white border-b border-slate-200 px-3.5 py-2.5 sticky top-[37px] z-30">
              <div class="flex items-center justify-between gap-2 mb-2">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-xl">${activeCourse.icon}</span>
                  <div class="min-w-0">
                    <div class="text-[11px] font-extrabold" style="color:${p.primary}">קורס פעיל: #${activeCourse.courseNumber}</div>
                    <div class="text-sm font-black text-slate-900 truncate">${activeCourse.title}</div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="px-2.5 py-1 rounded-full text-xs font-black bg-amber-50 text-amber-800 border border-amber-200">
                    ✨ ${this.state.xp} XP
                  </span>
                </div>
              </div>

              <!-- Quick Course Pills Bar -->
              <div class="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                ${this.courses
                  .map(c => {
                    const active = c.courseId === activeCourse.courseId;
                    return `
                      <button type="button" data-quick-course="${c.courseId}" class="px-2.5 py-1 rounded-full text-xs font-extrabold shrink-0 border transition-all ${
                      active ? 'text-white shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }" style="${active ? `background:${c.palette.primary};border-color:${c.palette.primary}` : ''}">
                        ${c.icon} ${c.courseNumber} • ${c.title}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </header>

            <!-- Main Content Area -->
            <main class="p-3.5 sm:p-5">
              ${mainViewHtml}
            </main>

            <!-- Ergonomic Thumb-Zone Bottom Navigation Bar (Respects Safe-Area & Keyboard Offset) -->
            <nav class="ou-bottom-thumb-nav" aria-label="ניווט ראשי">
              ${[
                { id: 'hub', icon: '🎓', lbl: '7 קורסים' },
                { id: 'chapters', icon: '📚', lbl: 'פרקי הקורס' },
                { id: 'spiral_pilot', icon: '🌀', lbl: 'יחידה ספירלית' },
                { id: 'etl_inspector', icon: '⚙️', lbl: 'מנוע ETL' }
              ]
                .map(t => {
                  const active = this.state.activeTab === t.id;
                  return `
                    <button type="button" data-switch-tab="${t.id}" class="ou-thumb-nav-item ${active ? 'ou-thumb-nav-active' : ''}" style="${
                    active ? `color:${p.primary}` : ''
                  }">
                      <span class="text-base">${t.icon}</span>
                      <span class="text-[11px] font-extrabold">${t.lbl}</span>
                    </button>
                  `;
                })
                .join('')}
            </nav>
          </div>
        </div>
      `;

      this.syncViewportFrame();
      this.renderMathIfAvailable();
      this.bindEvents();
    }

    bindEvents() {
      this.container.querySelectorAll('[data-sim-device]').forEach(btn => {
        btn.addEventListener('click', () => {
          const profId = btn.getAttribute('data-sim-device');
          this.deviceEngine.setSimulatedProfile(profId);
          this.render();
        });
      });

      this.container.querySelectorAll('[data-quick-course]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-quick-course');
          const nextTab = this.state.activeTab === 'hub' ? 'spiral_pilot' : this.state.activeTab;
          this.selectCourse(cid, nextTab);
        });
      });

      this.container.querySelectorAll('[data-select-course]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-select-course');
          const tab = btn.getAttribute('data-target-tab') || 'spiral_pilot';
          this.selectCourse(cid, tab);
        });
      });

      this.container.querySelectorAll('[data-switch-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.state.activeTab = btn.getAttribute('data-switch-tab');
          this.render();
        });
      });

      const searchInput = this.container.querySelector('[data-hub-search]');
      if (searchInput) {
        searchInput.addEventListener('input', e => {
          this.state.searchQuery = e.target.value;
          this.render();
          const el = this.container.querySelector('[data-hub-search]');
          if (el) {
            el.focus();
            el.setSelectionRange(el.value.length, el.value.length);
          }
        });
      }

      this.container.querySelectorAll('[data-bite-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.state.activeBiteIndex = Number(btn.getAttribute('data-bite-idx'));
          this.render();
        });
      });

      this.container.querySelectorAll('[data-mode-key]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.state.activeMode = btn.getAttribute('data-mode-key');
          this.render();
        });
      });

      this.container.querySelectorAll('[data-sim-step]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.state.simStepIndex = Number(btn.getAttribute('data-sim-step'));
          this.render();
        });
      });

      this.container.querySelectorAll('[data-q-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-q-id');
          const oid = btn.getAttribute('data-opt-id');
          if (!this.state.selectedAnswers[qid]) {
            this.state.xp += 50;
            this.saveState();
          }
          this.state.selectedAnswers[qid] = oid;
          this.render();
        });
      });
    }
  }

  OpenU.MultiCourseHub = MultiCourseHub;
  OpenU.DeviceAdaptationEngine = DeviceAdaptationEngine;
  OpenU.DEVICE_PROFILES = DEVICE_PROFILES;
})(typeof window !== 'undefined' ? window : globalThis);
