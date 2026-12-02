/**
 * OpenU Quest — Operating Systems (20594)
 * Agent 11: MobileReaderEngine & ReadingTimeCalculator (v2.0 Ultimate Edition)
 * File: mobile_reader_engine.module.js
 *
 * Core Engineering & UX Capabilities:
 * 1. ReadingTimeCalculator: Exact mathematical reading time estimation:
 *    ReadSeconds = ceil(HebrewWords / 3.0 + TechnicalEnglishTerms / 1.8 + CodeLinesOrFormulas * 8 + InteractiveSimSteps * 12)
 *    Computes both full-unit and per-mode reading times.
 * 2. TerminologyAndBidiGuard: Enforces standard Hebrew terminology ("תהליכונים" instead of forbidden terms),
 *    removes external textbook references, protects LaTeX/KaTeX math blocks ($$...$$, $...$),
 *    and isolates English technical terms, parenthetical expressions, and C/POSIX symbols with unicode-bidi: isolate (<bdi dir="ltr">).
 * 3. ResponsiveTableConverter: Automatically converts wide HTML tables into mobile-first vertical comparison cards
 *    with zero horizontal scroll.
 * 4. Single-Row 3-Mode Switcher:
 *    - 🌱 בגובה העיניים (eyeLevelHtml — default)
 *    - 📐 פורמלי ומדויק (formalHtml)
 *    - ⚡ תמצית למבחן (summaryCheatSheetHtml)
 * 5. Sticky Reading Progress Bar with live scroll tracking & dynamic remaining reading time countdown.
 * 6. White-Background (#ffffff) Interactive Micro-Simulation Engine (SVG pipeline + circular step buttons 1..N,
 *    zero blank Step 1 bug) + Chapter SVG Architecture Diagrams.
 * 7. Integrated Per-Subchapter Practice (FSRS Flashcards + Linked Real Exam MCQs) + Bookmarks + Personal Notes + Progressive Unlock Toggle.
 * 8. 3-Wave Touch State-Machine Chapter Finale Games (F01..F10 — Zero MCQs).
 */

export class ReadingTimeCalculator {
  /**
   * Strips HTML tags while preserving whitespace boundaries for accurate token counting.
   * @param {string} html
   * @returns {string}
   */
  static stripHtml(html) {
    if (!html || typeof html !== 'string') return '';
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
      .replace(/<code class="code-block"[\s\S]*?<\/code>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&(?:lt|gt|amp|quot|#39|#x27|rarr|larr|iff|le|ge|ne|times);/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Counts code lines and mathematical formulas in the HTML payload.
   * @param {string} html
   * @returns {number}
   */
  static countCodeLinesAndFormulas(html) {
    if (!html || typeof html !== 'string') return 0;
    let count = 0;

    const preMatches = html.match(/<pre[\s\S]*?<\/pre>/gi) || [];
    for (const block of preMatches) {
      const cleanBlock = block.replace(/<[^>]+>/g, '').trim();
      if (cleanBlock.length > 0) {
        const lines = cleanBlock.split(/\r?\n/).filter(line => line.trim().length > 0);
        count += lines.length;
      }
    }

    const formulaBoxMatches =
      html.match(/class=["'][^"']*(?:formula-box|math-formula|katex-display)[^"']*["']/gi) || [];
    count += formulaBoxMatches.length;

    const displayLatexMatches = html.match(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]/g) || [];
    count += displayLatexMatches.length;

    return count;
  }

  /**
   * Computes exact reading time metrics for a sub-chapter according to the formula:
   * ReadSeconds = ceil(HebrewWords / 3.0 + TechnicalEnglishTerms / 1.8 + CodeLinesOrFormulas * 8 + InteractiveSimSteps * 12)
   *
   * @param {Object} subChapter
   * @param {string} [activeMode='all'] - 'eyeLevelHtml' | 'formalHtml' | 'summaryCheatSheetHtml' | 'all'
   * @returns {Object} Detailed mathematical reading time breakdown
   */
  static calculate(subChapter, activeMode = 'all') {
    if (!subChapter) {
      return {
        hebrewWords: 0,
        technicalEnglishTerms: 0,
        totalWords: 0,
        codeLinesOrFormulas: 0,
        interactiveSimSteps: 0,
        hebrewSeconds: 0,
        englishSeconds: 0,
        codeFormulaSeconds: 0,
        simSeconds: 0,
        readSeconds: 60,
        estimatedReadMinutes: 1,
        readingTimeBadge: "⏱️ זמן קריאה משוער: 1 דק'"
      };
    }

    const htmlSegments = [];
    if (activeMode === 'all') {
      if (subChapter.eyeLevelHtml) htmlSegments.push(subChapter.eyeLevelHtml);
      if (subChapter.formalHtml) htmlSegments.push(subChapter.formalHtml);
      if (subChapter.summaryCheatSheetHtml) htmlSegments.push(subChapter.summaryCheatSheetHtml);
    } else {
      htmlSegments.push(subChapter[activeMode] || subChapter.eyeLevelHtml || '');
    }

    const combinedHtml = htmlSegments.join('\n');
    const plainText = ReadingTimeCalculator.stripHtml(combinedHtml);

    const tokens = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
    let hebrewWords = 0;
    let technicalEnglishTerms = 0;

    const hebrewRegex = /[\u0590-\u05FF]/;
    const englishRegex = /[A-Za-z]/;

    for (const token of tokens) {
      if (englishRegex.test(token)) {
        technicalEnglishTerms += 1;
      } else if (hebrewRegex.test(token)) {
        hebrewWords += 1;
      } else if (/\d/.test(token)) {
        hebrewWords += 1;
      }
    }

    const codeLinesOrFormulas =
      typeof subChapter.explicitCodeLinesOrFormulas === 'number'
        ? subChapter.explicitCodeLinesOrFormulas
        : ReadingTimeCalculator.countCodeLinesAndFormulas(combinedHtml);

    const interactiveSimSteps = Array.isArray(subChapter.microSim?.steps)
      ? subChapter.microSim.steps.length
      : typeof subChapter.interactiveSimSteps === 'number'
      ? subChapter.interactiveSimSteps
      : 0;

    const hebrewSeconds = hebrewWords / 3.0;
    const englishSeconds = technicalEnglishTerms / 1.8;
    const codeFormulaSeconds = codeLinesOrFormulas * 8;
    const simSeconds = interactiveSimSteps * 12;

    const readSeconds = Math.ceil(
      hebrewSeconds + englishSeconds + codeFormulaSeconds + simSeconds
    );

    const totalWords = hebrewWords + technicalEnglishTerms;
    const estimatedReadMinutes = Math.max(1, Math.round(readSeconds / 60));

    const hasInteractive =
      interactiveSimSteps > 0 || Boolean(subChapter.finaleGame);
    const simSuffix = hasInteractive ? ' + סימולציה אינטראקטיבית' : '';
    const readingTimeBadge = `⏱️ זמן קריאה משוער: ${estimatedReadMinutes} דק' (${totalWords.toLocaleString('he-IL')} מילים${simSuffix})`;

    return {
      hebrewWords,
      technicalEnglishTerms,
      totalWords,
      codeLinesOrFormulas,
      interactiveSimSteps,
      hebrewSeconds: Number(hebrewSeconds.toFixed(1)),
      englishSeconds: Number(englishSeconds.toFixed(1)),
      codeFormulaSeconds,
      simSeconds,
      readSeconds,
      estimatedReadMinutes,
      readingTimeBadge
    };
  }
}

export class TerminologyAndBidiGuard {
  /**
   * Enforces OpenU 20594 Hebrew terminology rules (always "תהליכונים" for Threads)
   * and eliminates forbidden external textbook references.
   * @param {string} html
   * @returns {string}
   */
  static enforceTerminology(html) {
    if (!html || typeof html !== 'string') return '';
    return html
      .replace(/חוטי ליבה/g, 'תהליכונים ברמת הקרנל')
      .replace(/חוט ליבה/g, 'תהליכון ברמת הקרנל')
      .replace(/נימים/g, 'תהליכונים')
      .replace(/נים של תהליך/g, 'תהליכון של תהליך')
      .replace(/כפי שכתוב בספר הקורס בעמוד\s*\d+/g, '')
      .replace(/ראו יחידה\s*\d+/g, '')
      .replace(/\[\d+\.\d+(?:\.\d+)?\s+בספר הקורס\]/g, '');
  }

  /**
   * Applies unicode-bidi: isolate to inline technical English terms, C functions, and expressions
   * outside HTML tags, <pre>/<code>/<svg> blocks, and LaTeX math delimiters ($$...$$, $...$).
   * @param {string} html
   * @returns {string}
   */
  static isolateBidi(html) {
    if (!html || typeof html !== 'string') return '';
    const sanitized = TerminologyAndBidiGuard.enforceTerminology(html);

    const protectedBlocks = [];
    const placeholderHtml = sanitized.replace(
      /(<(?:pre|code|bdi|script|style|svg)[\s\S]*?<\/(?:pre|code|bdi|script|style|svg)>|\$\$[\s\S]+?\$\$|\$[^$\n]+\$|<[^>]+>)/gi,
      match => {
        const index = protectedBlocks.length;
        // Wrap display/inline math in LTR bdi span if it's $$...$$ or $...$
        if (match.startsWith('$$') || match.startsWith('$')) {
          protectedBlocks.push(`<span class="math-ltr-isolate" dir="ltr">${match}</span>`);
        } else {
          protectedBlocks.push(match);
        }
        return `\u0000BIDI_${index}\u0000`;
      }
    );

    const isolatedText = placeholderHtml.replace(
      /([A-Za-z_][A-Za-z0-9_.\-+/*:()&,\s]*[A-Za-z0-9_()+*])/g,
      match => `<bdi class="bidi-tech" dir="ltr">${match}</bdi>`
    );

    return isolatedText.replace(/\u0000BIDI_(\d+)\u0000/g, (_, idx) => protectedBlocks[Number(idx)]);
  }
}

export class ResponsiveTableConverter {
  /**
   * Converts standard HTML <table> elements within a container into Mobile-First Vertical Comparison Cards
   * so the user never experiences horizontal scrolling on a smartphone screen.
   * @param {HTMLElement} rootElement
   */
  static convertTablesInContainer(rootElement) {
    if (!rootElement) return;
    const tables = rootElement.querySelectorAll('table:not([data-mobile-converted="true"])');

    tables.forEach((table, tableIdx) => {
      table.setAttribute('data-mobile-converted', 'true');

      const headers = Array.from(table.querySelectorAll('thead th, tr:first-child th')).map(th =>
        th.innerHTML.trim()
      );
      const bodyRows = Array.from(table.querySelectorAll('tbody tr')).length
        ? Array.from(table.querySelectorAll('tbody tr'))
        : Array.from(table.querySelectorAll('tr')).slice(headers.length ? 1 : 0);

      if (!bodyRows.length) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'mobile-comparison-cards-wrapper my-4';
      wrapper.setAttribute('role', 'region');
      wrapper.setAttribute('aria-label', `כרטיסי השוואה מותאמים למובייל ${tableIdx + 1}`);

      const headerBanner = document.createElement('div');
      headerBanner.className = 'flex items-center justify-between mb-2 px-1';
      headerBanner.innerHTML = `
        <span class="text-xs font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
          📱 כרטיסי השוואה אנכיים (מותאם לסמארטפון ללא גלילה אופקית)
        </span>
        <span class="text-[11px] font-semibold text-slate-500">${bodyRows.length} רשומות</span>
      `;
      wrapper.appendChild(headerBanner);

      const cardsGrid = document.createElement('div');
      cardsGrid.className = 'mobile-comparison-cards-list space-y-3';

      bodyRows.forEach((row, rowIdx) => {
        const cells = Array.from(row.querySelectorAll('td, th'));
        if (!cells.length) return;

        const card = document.createElement('div');
        card.className = 'mobile-comparison-card';

        const primaryTitle = cells[0]?.innerHTML || `פריט ${rowIdx + 1}`;
        const primaryHeaderLabel = headers[0] || 'קריטריון';

        let fieldsHtml = '';
        for (let i = 1; i < cells.length; i++) {
          const label = headers[i] || `מאפיין ${i}`;
          const value = cells[i].innerHTML;
          fieldsHtml += `
            <div class="mobile-card-field">
              <span class="mobile-card-field-label">${label}</span>
              <div class="mobile-card-field-value">${value}</div>
            </div>
          `;
        }

        card.innerHTML = `
          <div class="mobile-card-header">
            <span class="mobile-card-badge">${primaryHeaderLabel}</span>
            <h4 class="mobile-card-title">${primaryTitle}</h4>
          </div>
          <div class="mobile-card-body">
            ${fieldsHtml}
          </div>
        `;
        cardsGrid.appendChild(card);
      });

      wrapper.appendChild(cardsGrid);
      table.parentNode.replaceChild(wrapper, table);
    });
  }
}

export class MobileReaderEngine {
  /**
   * @param {Object} config
   * @param {HTMLElement|string} config.container - Target DOM node or selector
   * @param {Array<Object>} config.subChapters - Array of all sub-chapter objects (61 units)
   * @param {Object<number, Object>} [config.chapterFinaleGames] - Map of chapterNumber (1..10) -> Finale Game config
   * @param {Array<Object>} [config.flashcards] - Optional FSRS flashcards array
   * @param {Array<Object>} [config.mcqQuestions] - Optional real exam MCQs array
   * @param {Object<number, string>} [config.chapterDiagrams] - Map of chapterNumber -> white-bg SVG markup
   * @param {Function} [config.onProgressUpdate] - Callback fired when XP, mode, or scroll changes
   */
  constructor(config = {}) {
    this.container =
      typeof config.container === 'string'
        ? document.querySelector(config.container)
        : config.container;

    this.subChapters = Array.isArray(config.subChapters) ? config.subChapters : [];
    this.chapterFinaleGames = config.chapterFinaleGames || {};
    this.flashcards = Array.isArray(config.flashcards) ? config.flashcards : [];
    this.mcqQuestions = Array.isArray(config.mcqQuestions) ? config.mcqQuestions : [];
    this.chapterDiagrams = config.chapterDiagrams || {};
    this.onProgressUpdate = typeof config.onProgressUpdate === 'function' ? config.onProgressUpdate : null;

    this.state = {
      currentSubChapterId: this.subChapters[0]?.id || '1.1',
      activeMode: 'eyeLevelHtml', // 'eyeLevelHtml' | 'formalHtml' | 'summaryCheatSheetHtml'
      scrollProgress: 0,
      fontSizePx: 16.5,
      xp: 250,
      freeRoamMode: true, // When false, enforces progressive unlocking
      completedSubChapters: new Set(['1.1']),
      unlockedSubChapters: new Set(['1.1']),
      bookmarks: new Set(),
      notesBySubChapter: {},
      simStepIndex: 0,
      viewingFinaleChapter: null,
      showMathBreakdownModal: false,
      showSyllabusDrawer: false,
      showNoteEditor: false,
      practiceTab: 'flashcards', // 'flashcards' | 'mcq'
      flashcardIndex: 0,
      flashcardFlipped: false,
      mcqIndex: 0,
      mcqSelectedOptionId: null,
      searchQuery: '',
      selectedChapterFilter: 'all',
      finaleState: {
        currentWave: 1,
        scoreXp: 0,
        stars: 0,
        kernelHealth: 100,
        stepIndex: 0,
        waveCompleted: [false, false, false],
        feedbackLog: []
      }
    };

    this.handleScrollBound = this.handleScroll.bind(this);
  }

  init() {
    if (!this.container) {
      throw new Error('MobileReaderEngine: target container not found.');
    }
    this.loadSavedState();
    this.render();
    this.attachScrollListener();
  }

  loadSavedState() {
    try {
      const raw = localStorage.getItem('openu_os_20594_reader_state_v3');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.xp === 'number') this.state.xp = parsed.xp;
        if (Array.isArray(parsed.completed)) {
          this.state.completedSubChapters = new Set(parsed.completed);
        }
        if (Array.isArray(parsed.unlocked)) {
          this.state.unlockedSubChapters = new Set(parsed.unlocked);
        }
        if (Array.isArray(parsed.bookmarks)) {
          this.state.bookmarks = new Set(parsed.bookmarks);
        }
        if (parsed.notesBySubChapter && typeof parsed.notesBySubChapter === 'object') {
          this.state.notesBySubChapter = parsed.notesBySubChapter;
        }
        if (typeof parsed.freeRoamMode === 'boolean') {
          this.state.freeRoamMode = parsed.freeRoamMode;
        }
        if (parsed.activeMode && ['eyeLevelHtml', 'formalHtml', 'summaryCheatSheetHtml'].includes(parsed.activeMode)) {
          this.state.activeMode = parsed.activeMode;
        }
        if (typeof parsed.fontSizePx === 'number') {
          this.state.fontSizePx = Math.min(21, Math.max(14.5, parsed.fontSizePx));
        }
      }
    } catch (_) {
      // Safe fallback in sandboxed environment
    }
  }

  saveState() {
    try {
      localStorage.setItem(
        'openu_os_20594_reader_state_v3',
        JSON.stringify({
          xp: this.state.xp,
          completed: Array.from(this.state.completedSubChapters),
          unlocked: Array.from(this.state.unlockedSubChapters),
          bookmarks: Array.from(this.state.bookmarks),
          notesBySubChapter: this.state.notesBySubChapter,
          freeRoamMode: this.state.freeRoamMode,
          activeMode: this.state.activeMode,
          fontSizePx: this.state.fontSizePx
        })
      );
    } catch (_) {
      // Safe fallback in sandboxed environment
    }
  }

  getCurrentSubChapter() {
    return (
      this.subChapters.find(sc => sc.id === this.state.currentSubChapterId) ||
      this.subChapters[0]
    );
  }

  getCurrentChapterFinaleGame() {
    const current = this.getCurrentSubChapter();
    const chNum = this.state.viewingFinaleChapter || current?.chapterNumber || 1;
    return (
      this.chapterFinaleGames[chNum] ||
      current?.finaleGame ||
      Object.values(this.chapterFinaleGames)[0] ||
      null
    );
  }

  getCurrentReadingMetrics() {
    const current = this.getCurrentSubChapter();
    const fullMetrics = ReadingTimeCalculator.calculate(current, 'all');
    const modeMetrics = ReadingTimeCalculator.calculate(current, this.state.activeMode);
    return { fullMetrics, modeMetrics };
  }

  getSubChapterFlashcards(subChapter) {
    if (!subChapter || !this.flashcards.length) return [];
    const exact = this.flashcards.filter(c => String(c.subchapterId) === String(subChapter.id));
    if (exact.length >= 2) return exact;
    return this.flashcards.filter(c => Number(c.chapterId) === Number(subChapter.chapterNumber)).slice(0, 8);
  }

  getSubChapterMcqs(subChapter) {
    if (!subChapter || !this.mcqQuestions.length) return [];
    const exact = this.mcqQuestions.filter(q => String(q.subchapterId) === String(subChapter.id));
    if (exact.length >= 1) return exact;
    return this.mcqQuestions.filter(q => Number(q.chapterId) === Number(subChapter.chapterNumber)).slice(0, 6);
  }

  setMode(modeKey) {
    if (!['eyeLevelHtml', 'formalHtml', 'summaryCheatSheetHtml'].includes(modeKey)) return;
    this.state.activeMode = modeKey;
    this.state.viewingFinaleChapter = null;
    this.saveState();
    this.render();
  }

  adjustFontSize(delta) {
    this.state.fontSizePx = Number(
      Math.min(20.5, Math.max(14.5, this.state.fontSizePx + delta)).toFixed(1)
    );
    this.saveState();
    const article = this.container.querySelector('.reader-article-body');
    if (article) {
      article.style.fontSize = `${this.state.fontSizePx}px`;
    }
  }

  toggleBookmark(subChapterId) {
    if (this.state.bookmarks.has(subChapterId)) {
      this.state.bookmarks.delete(subChapterId);
      this.showToast('הסימנייה הוסרה.');
    } else {
      this.state.bookmarks.add(subChapterId);
      this.showToast('🔖 תת-הפרק נשמר בסימניות שלך!');
    }
    this.saveState();
    this.render();
  }

  selectSubChapter(subChapterId) {
    const target = this.subChapters.find(s => s.id === subChapterId);
    if (!target) return;
    if (!this.state.freeRoamMode && !this.state.unlockedSubChapters.has(subChapterId) && !this.state.completedSubChapters.has(subChapterId)) {
      this.showToast('🔒 במצב מסלול מודרך יש להשלים קודם את תת-הפרק הקודם (או לעבור לגישה חופשית 🔓).');
      return;
    }
    this.state.currentSubChapterId = subChapterId;
    this.state.simStepIndex = 0;
    this.state.scrollProgress = 0;
    this.state.viewingFinaleChapter = null;
    this.state.showSyllabusDrawer = false;
    this.state.flashcardIndex = 0;
    this.state.flashcardFlipped = false;
    this.state.mcqIndex = 0;
    this.state.mcqSelectedOptionId = null;
    this.render();
    this.scrollToTop();
  }

  openFinaleGame(chapterNumber) {
    const current = this.getCurrentSubChapter();
    const targetCh = chapterNumber || current?.chapterNumber || 1;
    this.state.viewingFinaleChapter = targetCh;
    this.state.finaleState = {
      currentWave: 1,
      scoreXp: 0,
      stars: 0,
      kernelHealth: 100,
      stepIndex: 0,
      waveCompleted: [false, false, false],
      feedbackLog: []
    };
    this.state.scrollProgress = 100;
    this.state.showSyllabusDrawer = false;
    this.render();
    this.scrollToTop();
  }

  scrollToTop() {
    const scrollHost = this.getScrollContainer();
    if (scrollHost === window) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (scrollHost) {
      scrollHost.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  advanceToNextSubChapter() {
    const currentIndex = this.subChapters.findIndex(
      s => s.id === this.state.currentSubChapterId
    );
    const current = this.subChapters[currentIndex];
    if (!current) return;

    if (!this.state.completedSubChapters.has(current.id)) {
      this.state.completedSubChapters.add(current.id);
      this.state.xp += current.xpReward || 50;
    } else {
      this.state.xp += 15;
    }

    const nextSub =
      currentIndex >= 0 && currentIndex < this.subChapters.length - 1
        ? this.subChapters[currentIndex + 1]
        : null;

    if (nextSub) {
      this.state.unlockedSubChapters.add(nextSub.id);
    }
    this.saveState();

    const isEndOfChapter = !nextSub || nextSub.chapterNumber !== current.chapterNumber;
    if (isEndOfChapter && this.chapterFinaleGames[current.chapterNumber]) {
      this.openFinaleGame(current.chapterNumber);
      this.showToast(
        `🎮 סיימת את כל תתי-הפרקים של פרק ${current.chapterNumber}! נפתח משחק סיום הפרק (3 גלים בקרנל)!`
      );
      return;
    }

    if (nextSub) {
      this.selectSubChapter(nextSub.id);
      this.showToast(
        `🎉 תת-פרק ${current.id} הושלם! +${current.xpReward || 50} XP • עברת לתת-פרק ${nextSub.id}`
      );
    }
  }

  getScrollContainer() {
    return this.container.querySelector('[data-reader-scroll-viewport]') || window;
  }

  attachScrollListener() {
    window.removeEventListener('scroll', this.handleScrollBound);
    window.addEventListener('scroll', this.handleScrollBound, { passive: true });
    const innerViewport = this.container.querySelector('[data-reader-scroll-viewport]');
    if (innerViewport) {
      innerViewport.removeEventListener('scroll', this.handleScrollBound);
      innerViewport.addEventListener('scroll', this.handleScrollBound, { passive: true });
    }
  }

  handleScroll() {
    const innerViewport = this.container.querySelector('[data-reader-scroll-viewport]');
    let scrollTop = 0;
    let scrollHeight = 1;
    let clientHeight = 1;

    if (innerViewport && innerViewport.scrollHeight > innerViewport.clientHeight + 20) {
      scrollTop = innerViewport.scrollTop;
      scrollHeight = innerViewport.scrollHeight;
      clientHeight = innerViewport.clientHeight;
    } else {
      scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      scrollHeight = document.documentElement.scrollHeight || 1;
      clientHeight = window.innerHeight || 1;
    }

    const maxScroll = Math.max(1, scrollHeight - clientHeight);
    const pct = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
    this.state.scrollProgress = pct;
    this.updateStickyProgressUI();
  }

  updateStickyProgressUI() {
    const barFill = this.container.querySelector('[data-sticky-progress-fill]');
    const pctLabel = this.container.querySelector('[data-sticky-progress-pct]');
    const remainingLabel = this.container.querySelector('[data-sticky-remaining-time]');

    const { fullMetrics } = this.getCurrentReadingMetrics();
    const totalSecs = fullMetrics.readSeconds;
    const remainingSecs = Math.max(0, Math.ceil(totalSecs * (1 - this.state.scrollProgress / 100)));

    if (barFill) {
      barFill.style.width = `${this.state.scrollProgress}%`;
    }
    if (pctLabel) {
      pctLabel.textContent = `${this.state.scrollProgress}%`;
    }
    if (remainingLabel) {
      if (this.state.scrollProgress >= 95) {
        remainingLabel.textContent = '✅ סיימת לקרוא יחידה זו!';
      } else if (remainingSecs < 60) {
        remainingLabel.textContent = `נותרו ~${remainingSecs} שנ' לסיום היחידה`;
      } else {
        const minsLeft = Math.ceil(remainingSecs / 60);
        remainingLabel.textContent = `נותרו ~${minsLeft} דק' לסיום היחידה`;
      }
    }

    if (this.onProgressUpdate) {
      this.onProgressUpdate({
        scrollProgress: this.state.scrollProgress,
        remainingSecs,
        xp: this.state.xp,
        activeMode: this.state.activeMode,
        subChapterId: this.state.currentSubChapterId
      });
    }
  }

  updateModeButtonsUI() {
    const buttons = this.container.querySelectorAll('[data-mode-btn]');
    buttons.forEach(btn => {
      const btnMode = btn.getAttribute('data-mode-btn');
      const isActive = btnMode === this.state.activeMode && !this.state.viewingFinaleChapter;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        btn.classList.add('mode-btn-active');
      } else {
        btn.classList.remove('mode-btn-active');
      }
    });
  }

  showToast(message) {
    const toastEl = this.container.querySelector('[data-reader-toast]');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-3');
    toastEl.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toastEl.classList.add('opacity-0', 'pointer-events-none', 'translate-y-3');
      toastEl.classList.remove('opacity-100', 'translate-y-0');
    }, 3400);
  }

  renderStepWhiteSvg(sim, stepIdx) {
    const steps = sim.steps || [];
    const total = steps.length;
    const nodeW = 78;
    const gap = 14;
    const totalW = Math.max(320, total * nodeW + (total - 1) * gap + 24);
    let nodesSvg = '';

    steps.forEach((st, i) => {
      const x = 12 + i * (nodeW + gap);
      const y = 14;
      const isCurrent = i === stepIdx;
      const isDone = i < stepIdx;
      const fill = isCurrent ? '#eef2ff' : isDone ? '#ecfdf5' : '#f8fafc';
      const stroke = isCurrent ? '#4f46e5' : isDone ? '#059669' : '#cbd5e1';
      const textCol = isCurrent ? '#312e81' : isDone ? '#065f46' : '#64748b';
      const reg0 = st.registers?.[0]?.name || `Step ${i + 1}`;

      nodesSvg += `
        <rect x="${x}" y="${y}" width="${nodeW}" height="44" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${isCurrent ? '2.5' : '1.5'}" />
        <text x="${x + nodeW / 2}" y="${y + 18}" text-anchor="middle" font-family="Heebo, sans-serif" font-size="10.5" font-weight="800" fill="${textCol}">צעד ${i + 1}</text>
        <text x="${x + nodeW / 2}" y="${y + 34}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="${stroke}">${reg0.slice(0, 11)}</text>
      `;

      if (i < total - 1) {
        const ax1 = x + nodeW + 2;
        const ax2 = x + nodeW + gap - 2;
        nodesSvg += `<line x1="${ax1}" y1="${y + 22}" x2="${ax2}" y2="${y + 22}" stroke="${isDone ? '#059669' : '#cbd5e1'}" stroke-width="2" />`;
      }
    });

    return `
      <svg viewBox="0 0 ${totalW} 72" class="w-full h-auto" style="background:#ffffff; border-radius:10px;" role="img" aria-label="תרשים זרימת מצבי סימולציה על רקע לבן">
        ${nodesSvg}
      </svg>
    `;
  }

  renderMicroSimHtml(subChapter) {
    const sim = subChapter?.microSim;
    if (!sim || !Array.isArray(sim.steps) || !sim.steps.length) return '';

    const stepIdx = Math.min(this.state.simStepIndex, sim.steps.length - 1);
    const step = sim.steps[stepIdx];

    const stateBadgesHtml = (step.registers || [])
      .map(
        reg => `
        <div class="sim-white-reg-card ${reg.highlight ? 'sim-white-reg-highlight' : ''}">
          <span class="sim-white-reg-name"><bdi dir="ltr">${reg.name}</bdi></span>
          <span class="sim-white-reg-val"><bdi dir="ltr">${reg.value}</bdi></span>
        </div>
      `
      )
      .join('');

    const svgDiagramHtml = step.svgDiagram || this.renderStepWhiteSvg(sim, stepIdx);

    return `
      <section class="micro-sim-white-card my-6" aria-label="מיקרו-סימולציה אינטראקטיבית על רקע לבן">
        <div class="micro-sim-white-header">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200">
              🔬 מיקרו-סימולציה אינטראקטיבית (${sim.steps.length} צעדים • רקע לבן #ffffff)
            </span>
            <span class="text-xs font-bold text-slate-500">צעד ${stepIdx + 1} מתוך ${sim.steps.length}</span>
          </div>
          <h3 class="text-base font-black text-slate-900 mt-1.5">${TerminologyAndBidiGuard.isolateBidi(sim.title)}</h3>
        </div>

        <div class="micro-sim-white-body">
          <div class="flex items-center justify-center gap-2.5 mb-4" role="tablist" aria-label="צעדי הסימולציה">
            ${sim.steps
              .map(
                (_, idx) => `
              <button type="button" data-sim-goto="${idx}" class="sim-circle-step-btn ${
                  idx === stepIdx
                    ? 'sim-circle-step-active'
                    : idx < stepIdx
                    ? 'sim-circle-step-done'
                    : ''
                }" aria-label="צעד ${idx + 1}">
                ${idx + 1}
              </button>
            `
              )
              .join('')}
          </div>

          <div class="bg-white border-2 border-slate-200 rounded-2xl p-3.5 mb-3 shadow-sm">
            <div class="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-100">
              <span class="text-xs font-extrabold text-indigo-700">${TerminologyAndBidiGuard.isolateBidi(step.phaseLabel)}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                String(step.cpuMode || '').includes('Kernel') || String(step.cpuMode || '').includes('0')
                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }"><bdi dir="ltr">${step.cpuMode || 'User Mode'}</bdi></span>
            </div>

            <div class="my-2 bg-white rounded-xl p-1.5 border border-slate-100" dir="ltr">
              ${svgDiagramHtml}
            </div>

            <div class="sim-white-reg-grid mt-2">
              ${stateBadgesHtml}
            </div>
          </div>

          <div class="bg-sky-50/90 border border-sky-200 rounded-xl p-3 mb-3 text-sm text-slate-800 leading-relaxed">
            ${TerminologyAndBidiGuard.isolateBidi(step.explanation)}
          </div>

          <div class="flex items-center justify-between gap-2 pt-1">
            <button type="button" data-sim-prev class="sim-white-nav-btn ${
              stepIdx === 0 ? 'opacity-40 cursor-not-allowed' : ''
            }" ${stepIdx === 0 ? 'disabled' : ''}>
              → צעד קודם
            </button>
            <button type="button" data-sim-reset class="text-xs font-bold text-slate-500 hover:text-indigo-700 px-2 py-1">
              איפוס לצעד 1 ↺
            </button>
            <button type="button" data-sim-next class="sim-white-nav-btn sim-white-nav-btn-primary">
              ${stepIdx === sim.steps.length - 1 ? 'סבב נוסף מצעד 1 ↺' : 'צעד הבא ←'}
            </button>
          </div>
        </div>
      </section>
    `;
  }

  renderChapterSvgDiagramHtml(subChapter) {
    const svgMarkup = subChapter?.diagramSvg || this.chapterDiagrams[subChapter?.chapterNumber];
    if (!svgMarkup) return '';
    return `
      <section class="my-5 bg-white border-2 border-slate-200 rounded-2xl p-3.5 shadow-sm" aria-label="תרשים ארכיטקטורה של הפרק">
        <div class="flex items-center justify-between mb-2">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-sky-50 text-sky-800 border border-sky-200">
            🖼️ תרשים מערכת — פרק ${subChapter.chapterNumber} (רקע לבן #ffffff)
          </span>
        </div>
        <div class="bg-white rounded-xl overflow-hidden flex justify-center" dir="ltr">
          ${svgMarkup}
        </div>
      </section>
    `;
  }

  renderPracticeHubHtml(subChapter) {
    const cards = this.getSubChapterFlashcards(subChapter);
    const mcqs = this.getSubChapterMcqs(subChapter);
    if (!cards.length && !mcqs.length) return '';

    const tab = this.state.practiceTab;
    const activeCard = cards[this.state.flashcardIndex % Math.max(1, cards.length)];
    const activeMcq = mcqs[this.state.mcqIndex % Math.max(1, mcqs.length)];

    return `
      <section class="my-6 bg-white border-2 border-emerald-200 rounded-2xl overflow-hidden shadow-sm" aria-label="תרגול מהיר לתת-פרק">
        <div class="bg-emerald-50/80 border-b border-emerald-200 px-4 py-3 flex items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-black text-emerald-950">🎯 תרגול בזק מתוך מאגר 20594 לתת-פרק ${subChapter.id}</h3>
            <p class="text-[11px] text-emerald-800">${cards.length} כרטיסיות FSRS • ${mcqs.length} שאלות מבחן אמיתיות</p>
          </div>
          <div class="flex items-center gap-1 bg-white p-1 rounded-xl border border-emerald-200">
            <button type="button" data-practice-tab="flashcards" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${
              tab === 'flashcards' ? 'bg-emerald-600 text-white' : 'text-slate-600'
            }">כרטיסיות (${cards.length})</button>
            <button type="button" data-practice-tab="mcq" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${
              tab === 'mcq' ? 'bg-indigo-600 text-white' : 'text-slate-600'
            }">שאלות (${mcqs.length})</button>
          </div>
        </div>

        <div class="p-4">
          ${
            tab === 'flashcards' && activeCard
              ? `
            <div class="space-y-3">
              <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span>כרטיסייה ${(this.state.flashcardIndex % cards.length) + 1} מתוך ${cards.length}</span>
                <span>${TerminologyAndBidiGuard.isolateBidi(activeCard.category || 'FSRS v4.5')}</span>
              </div>
              <div class="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 min-h-[110px] flex flex-col justify-center">
                <div class="text-xs font-extrabold text-indigo-700 mb-1">${this.state.flashcardFlipped ? 'תשובה והגדרה:' : 'מושג / שאלה:'}</div>
                <div class="text-sm font-bold text-slate-900 leading-relaxed">
                  ${TerminologyAndBidiGuard.isolateBidi(
                    this.state.flashcardFlipped
                      ? activeCard.back || activeCard.definition
                      : activeCard.front || activeCard.term
                  )}
                </div>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" data-flip-card class="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">
                  ${this.state.flashcardFlipped ? 'הצג שאלה 🔄' : 'הצג תשובה 🔄'}
                </button>
                ${
                  this.state.flashcardFlipped
                    ? `
                  <button type="button" data-grade-card="good" class="px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">
                    זכרתי! (+15 XP) ✓
                  </button>
                `
                    : ''
                }
                <button type="button" data-next-card class="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-300">
                  הבאה ←
                </button>
              </div>
            </div>
          `
              : tab === 'mcq' && activeMcq
              ? `
            <div class="space-y-3">
              <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span>שאלת מבחן ${(this.state.mcqIndex % mcqs.length) + 1} מתוך ${mcqs.length}</span>
                <span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">+25 XP</span>
              </div>
              <p class="text-sm font-extrabold text-slate-900 leading-relaxed">
                ${TerminologyAndBidiGuard.isolateBidi(activeMcq.stem || activeMcq.prompt || activeMcq.text)}
              </p>
              <div class="space-y-2">
                ${(activeMcq.options || [])
                  .map(opt => {
                    const isPicked = this.state.mcqSelectedOptionId === opt.id;
                    const isCorrect = opt.id === activeMcq.correctOptionId;
                    const showResult = this.state.mcqSelectedOptionId !== null;
                    let cls = 'bg-white border-slate-200 text-slate-800 hover:border-indigo-300';
                    if (showResult && isCorrect) {
                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                    } else if (showResult && isPicked && !isCorrect) {
                      cls = 'bg-rose-50 border-rose-500 text-rose-950';
                    }
                    return `
                      <button type="button" data-pick-mcq="${opt.id}" class="w-full text-right p-2.5 rounded-xl border-2 text-xs font-semibold transition-all ${cls}">
                        <span class="font-extrabold ml-1.5">${opt.id}.</span>
                        ${TerminologyAndBidiGuard.isolateBidi(opt.text)}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              ${
                this.state.mcqSelectedOptionId !== null
                  ? `
                <div class="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-800 leading-relaxed">
                  <div class="font-extrabold text-sky-900 mb-1">💡 הסבר מלא:</div>
                  ${TerminologyAndBidiGuard.isolateBidi(activeMcq.generalExplanation || '')}
                </div>
              `
                  : ''
              }
              <div class="flex justify-end">
                <button type="button" data-next-mcq class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">
                  שאלה הבאה ←
                </button>
              </div>
            </div>
          `
              : `<p class="text-xs text-slate-500">אין פריטים נוספים בקטגוריה זו.</p>`
          }
        </div>
      </section>
    `;
  }

  renderPersonalNotesHtml(subChapter) {
    const savedNote = this.state.notesBySubChapter[subChapter.id] || '';
    if (!this.state.showNoteEditor && !savedNote) return '';
    return `
      <section class="my-4 bg-amber-50/70 border border-amber-300 rounded-2xl p-3.5" aria-label="הערה אישית">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs font-extrabold text-amber-900">📝 ההערה האישית שלי לתת-פרק ${subChapter.id}</span>
          <button type="button" data-save-note class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold">שמור הערה 💾</button>
        </div>
        <textarea data-note-textarea rows="2" placeholder="כתוב לעצמך טיפ זיכרון או דגש למבחן..." class="w-full p-2.5 rounded-xl border border-amber-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-amber-500">${savedNote}</textarea>
      </section>
    `;
  }

  renderFinaleGameHtml() {
    const finaleGame = this.getCurrentChapterFinaleGame();
    if (!finaleGame) return '';
    const fState = this.state.finaleState;
    const waveObj =
      finaleGame.waves.find(w => w.waveNumber === fState.currentWave) ||
      finaleGame.waves[0];
    const currentChallenge = waveObj.challenges[fState.stepIndex] || waveObj.challenges[0];
    const starsCount = fState.waveCompleted.filter(Boolean).length;

    return `
      <div class="finale-game-container space-y-4">
        <div class="bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow-md">
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200">
              🎮 משחק סיום פרק ${finaleGame.chapterNumber || ''} (ללא שאלות אמריקאיות!)
            </span>
            <div class="flex items-center gap-1 text-amber-500 text-sm font-black" aria-label="כוכבים שנצברו">
              <span>${starsCount >= 1 ? '⭐' : '☆'}</span>
              <span>${starsCount >= 2 ? '⭐' : '☆'}</span>
              <span>${starsCount >= 3 ? '⭐' : '☆'}</span>
              <span class="mr-1 text-xs text-indigo-700">(${fState.scoreXp} XP)</span>
            </div>
          </div>

          <h2 class="text-lg font-black text-slate-900">${TerminologyAndBidiGuard.isolateBidi(finaleGame.title)}</h2>
          <p class="text-xs text-slate-600 mt-1 leading-relaxed">${TerminologyAndBidiGuard.isolateBidi(finaleGame.subtitle)}</p>

          <div class="grid grid-cols-3 gap-2 mt-3">
            ${finaleGame.waves
              .map(w => {
                const isCurr = w.waveNumber === fState.currentWave;
                const isDone = fState.waveCompleted[w.waveNumber - 1];
                return `
                  <button type="button" data-finale-wave="${w.waveNumber}" class="px-2 py-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center gap-0.5 ${
                  isCurr
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }">
                    <span>גל ${w.waveNumber} (${w.difficultyLabel})</span>
                    <span class="text-[10px] opacity-90">${isDone ? '✅ הושלם' : w.shortTag}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="bg-white border-2 border-slate-200 rounded-2xl p-4 space-y-3 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold text-slate-700">מכונת מצבים חיה בקרנל (State Machine):</span>
            <span class="text-xs font-extrabold ${
              fState.kernelHealth >= 70
                ? 'text-emerald-700'
                : fState.kernelHealth >= 40
                ? 'text-amber-700'
                : 'text-rose-700'
            }">יציבות קרנל: ${fState.kernelHealth}%</span>
          </div>

          <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div class="h-full transition-all duration-300 ${
              fState.kernelHealth >= 70
                ? 'bg-emerald-500'
                : fState.kernelHealth >= 40
                ? 'bg-amber-500'
                : 'bg-rose-500'
            }" style="width: ${fState.kernelHealth}%"></div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            ${(currentChallenge.kernelStateRegisters || [])
              .map(
                st => `
              <div class="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                <div class="text-[11px] font-semibold text-slate-500">${TerminologyAndBidiGuard.isolateBidi(st.label)}</div>
                <div class="text-xs font-mono font-bold text-indigo-700 mt-0.5"><bdi dir="ltr">${st.value}</bdi></div>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="bg-indigo-50/80 border border-indigo-200 rounded-xl p-3">
            <div class="text-xs font-extrabold text-indigo-800 mb-1">
              תרחיש זמן-אמת (שלב ${fState.stepIndex + 1} מתוך ${waveObj.challenges.length} בגל ${fState.currentWave}):
            </div>
            <p class="text-sm text-slate-900 font-medium leading-relaxed">
              ${TerminologyAndBidiGuard.isolateBidi(currentChallenge.scenarioText)}
            </p>
          </div>

          <div class="text-xs font-extrabold text-slate-700">
            בחר פעולת קרנל / שינוי מצב במכונת המצבים:
          </div>

          <div class="space-y-2.5">
            ${currentChallenge.actions
              .map(
                act => `
              <button type="button" data-finale-action="${act.id}" class="w-full text-right p-3 rounded-xl border-2 transition-all bg-white hover:bg-indigo-50/50 border-slate-200 hover:border-indigo-300 active:scale-[0.99] flex items-start justify-between gap-3">
                <div>
                  <div class="text-sm font-extrabold text-slate-900">${TerminologyAndBidiGuard.isolateBidi(act.label)}</div>
                  <div class="text-xs font-mono text-indigo-700 mt-0.5"><bdi dir="ltr">${act.kernelOp}</bdi></div>
                </div>
                <span class="text-xs px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold shrink-0">הפעל ⚡</span>
              </button>
            `
              )
              .join('')}
          </div>

          ${
            fState.feedbackLog.length > 0
              ? `
            <div class="mt-3 space-y-2">
              ${fState.feedbackLog
                .slice(0, 2)
                .map(
                  item => `
                <div class="p-3 rounded-xl border text-xs leading-relaxed ${
                    item.success
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                  }">
                  <div class="font-extrabold mb-0.5">${item.success ? '✅ פעולת קרנל תקינה!' : '⚠️ כשל קרנל / הפרת הגנה!'}</div>
                  <div>${TerminologyAndBidiGuard.isolateBidi(item.message)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          `
              : ''
          }
        </div>

        <div class="flex items-center gap-2">
          <button type="button" data-return-to-reader class="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm border border-slate-300">
            ← חזרה לקריאת תתי-הפרקים
          </button>
          ${
            finaleGame.chapterNumber && finaleGame.chapterNumber < 10
              ? `
            <button type="button" data-goto-next-chapter="${finaleGame.chapterNumber + 1}" class="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow">
              המשך לפרק ${finaleGame.chapterNumber + 1} ←
            </button>
          `
              : ''
          }
        </div>
      </div>
    `;
  }

  handleFinaleAction(actionId) {
    const finaleGame = this.getCurrentChapterFinaleGame();
    if (!finaleGame) return;
    const fState = this.state.finaleState;
    const waveObj =
      finaleGame.waves.find(w => w.waveNumber === fState.currentWave) ||
      finaleGame.waves[0];
    const currentChallenge = waveObj.challenges[fState.stepIndex];
    if (!currentChallenge) return;

    const chosen = currentChallenge.actions.find(a => a.id === actionId);
    if (!chosen) return;

    if (chosen.isCorrect) {
      fState.scoreXp += chosen.xp || 40;
      this.state.xp += chosen.xp || 40;
      fState.feedbackLog.unshift({
        success: true,
        message: chosen.feedback
      });

      if (fState.stepIndex < waveObj.challenges.length - 1) {
        fState.stepIndex += 1;
      } else {
        fState.waveCompleted[fState.currentWave - 1] = true;
        fState.stars = fState.waveCompleted.filter(Boolean).length;
        if (fState.currentWave < 3) {
          this.showToast(`🌟 גל ${fState.currentWave} הושלם בהצלחה! עוברים לגל ${fState.currentWave + 1}!`);
          fState.currentWave += 1;
          fState.stepIndex = 0;
        } else {
          this.showToast('🏆 ניצחון מוחלט! השלמת את כל 3 הגלים במשחק סיום הפרק וזכית ב-3 כוכבים!');
        }
      }
    } else {
      fState.kernelHealth = Math.max(10, fState.kernelHealth - 20);
      fState.feedbackLog.unshift({
        success: false,
        message: chosen.feedback
      });
    }

    this.saveState();
    this.render();
  }

  renderSyllabusDrawerHtml() {
    if (!this.state.showSyllabusDrawer) return '';
    const q = this.state.searchQuery.trim().toLowerCase();
    const chFilter = this.state.selectedChapterFilter;

    const filtered = this.subChapters.filter(sc => {
      if (chFilter === 'bookmarks' && !this.state.bookmarks.has(sc.id)) {
        return false;
      } else if (chFilter !== 'all' && chFilter !== 'bookmarks' && String(sc.chapterNumber) !== String(chFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        sc.id.toLowerCase().includes(q) ||
        sc.title.toLowerCase().includes(q) ||
        (sc.chapterTitle || '').toLowerCase().includes(q)
      );
    });

    return `
      <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-center items-end sm:items-center p-0 sm:p-4" data-drawer-backdrop>
        <div class="bg-white w-full max-w-[440px] max-h-[86vh] rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden" dir="rtl">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <div>
              <h2 class="text-base font-black text-slate-900">📚 אינדקס תתי-הפרקים המלא (20594)</h2>
              <p class="text-xs text-slate-500">${this.subChapters.length} תתי-פרקים • ${this.state.completedSubChapters.size} הושלמו</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-toggle-freeroam class="px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${
                this.state.freeRoamMode
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-amber-50 text-amber-800 border-amber-300'
              }" title="החלף בין גישה חופשית לנעילה הדרגתית">
                ${this.state.freeRoamMode ? '🔓 גישה חופשית' : '🔒 מסלול מודרך'}
              </button>
              <button type="button" data-close-drawer class="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm flex items-center justify-center">✕</button>
            </div>
          </div>

          <div class="p-3 border-b border-slate-100 space-y-2 bg-white">
            <input type="search" data-drawer-search value="${this.state.searchQuery}" placeholder="חיפוש תת-פרק או נושא (למשל: 1.6, תהליכונים, TLB, xv6)..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-500" />
            <div class="flex items-center gap-1 overflow-x-auto pb-1">
              <button type="button" data-ch-filter="all" class="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                chFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
              }">הכל (${this.subChapters.length})</button>
              <button type="button" data-ch-filter="bookmarks" class="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                chFilter === 'bookmarks' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-800'
              }">🔖 סימניות (${this.state.bookmarks.size})</button>
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                .map(
                  n => `
                <button type="button" data-ch-filter="${n}" class="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                    String(chFilter) === String(n) ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                  }">פרק ${n}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="flex-1 overflow-y-auto p-3 space-y-2">
            ${filtered
              .map(sc => {
                const isCurr = sc.id === this.state.currentSubChapterId && !this.state.viewingFinaleChapter;
                const isDone = this.state.completedSubChapters.has(sc.id);
                const isUnlocked = this.state.freeRoamMode || this.state.unlockedSubChapters.has(sc.id) || isDone;
                const metrics = ReadingTimeCalculator.calculate(sc, 'all');
                return `
                  <button type="button" data-select-subchapter="${sc.id}" class="w-full text-right p-3 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                  isCurr
                    ? 'bg-indigo-50 border-indigo-500 shadow-sm'
                    : !isUnlocked
                    ? 'bg-slate-50 border-slate-200 opacity-65'
                    : 'bg-white hover:bg-slate-50 border-slate-200'
                }">
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-mono text-[11px] font-bold"><bdi dir="ltr">${sc.id}</bdi></span>
                        <span class="text-xs font-extrabold text-slate-900 truncate">${TerminologyAndBidiGuard.isolateBidi(sc.title)}</span>
                      </div>
                      <div class="text-[11px] text-slate-500 mt-1">
                        ⏱️ ${metrics.estimatedReadMinutes} דק' (${metrics.totalWords} מילים) • פרק ${sc.chapterNumber}
                      </div>
                    </div>
                    <span class="shrink-0 text-xs font-bold ${
                      isDone ? 'text-emerald-600' : !isUnlocked ? 'text-slate-400' : 'text-indigo-600'
                    }">${isDone ? '✅ הושלם' : !isUnlocked ? '🔒 נעול' : 'קרא ←'}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  renderContentBody() {
    const contentHost = this.container.querySelector('[data-reader-content-host]');
    if (!contentHost) return;

    if (this.state.viewingFinaleChapter) {
      contentHost.innerHTML = this.renderFinaleGameHtml();
      this.bindContentEvents();
      this.renderMathIfAvailable(contentHost);
      return;
    }

    const current = this.getCurrentSubChapter();
    if (!current) return;

    const rawModeHtml =
      current[this.state.activeMode] || current.eyeLevelHtml || '';
    const bidiSafeHtml = TerminologyAndBidiGuard.isolateBidi(rawModeHtml);

    const microSimHtml = this.renderMicroSimHtml(current);
    const chapterSvgHtml =
      this.state.activeMode === 'formalHtml' || this.state.activeMode === 'eyeLevelHtml'
        ? this.renderChapterSvgDiagramHtml(current)
        : '';
    const practiceHubHtml = this.renderPracticeHubHtml(current);
    const notesHtml = this.renderPersonalNotesHtml(current);

    const currentIndex = this.subChapters.findIndex(s => s.id === current.id);
    const nextSub =
      currentIndex >= 0 && currentIndex < this.subChapters.length - 1
        ? this.subChapters[currentIndex + 1]
        : null;

    const isEndOfChapter = !nextSub || nextSub.chapterNumber !== current.chapterNumber;
    const nextBtnLabel = isEndOfChapter
      ? `סיום פרק ${current.chapterNumber} — מעבר למשחק סיום הפרק (3 גלים) 🎮 ←`
      : `המשך לתת-פרק הבא (${nextSub.id}: ${nextSub.shortTitle || nextSub.title}) ←`;

    contentHost.innerHTML = `
      <article class="reader-article-body" dir="rtl" style="font-size: ${this.state.fontSizePx}px; line-height: 1.72;">
        ${bidiSafeHtml}
      </article>
      ${chapterSvgHtml}
      ${microSimHtml}
      ${notesHtml}
      ${practiceHubHtml}
      <div class="mt-6 pt-4 border-t border-slate-200" data-nav-bar>
        <button type="button" data-next-subchapter-btn class="next-subchapter-cta-btn">
          <span>${TerminologyAndBidiGuard.isolateBidi(nextBtnLabel)}</span>
          <span class="px-2.5 py-0.5 rounded-full text-xs bg-white/25 text-white font-black shrink-0">+${current.xpReward || 50} XP</span>
        </button>
      </div>
    `;

    ResponsiveTableConverter.convertTablesInContainer(contentHost);
    this.renderMathIfAvailable(contentHost);
    this.bindContentEvents();
  }

  renderMathIfAvailable(rootEl) {
    if (typeof window !== 'undefined' && typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(rootEl, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (_) {
        // Ignore KaTeX edge errors
      }
    }
  }

  bindContentEvents() {
    const contentHost = this.container.querySelector('[data-reader-content-host]');
    if (!contentHost) return;

    const nextBtn = contentHost.querySelector('[data-next-subchapter-btn]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.advanceToNextSubChapter());
    }

    const prevSimBtn = contentHost.querySelector('[data-sim-prev]');
    if (prevSimBtn) {
      prevSimBtn.addEventListener('click', () => {
        if (this.state.simStepIndex > 0) {
          this.state.simStepIndex -= 1;
          this.renderContentBody();
        }
      });
    }

    const nextSimBtn = contentHost.querySelector('[data-sim-next]');
    if (nextSimBtn) {
      nextSimBtn.addEventListener('click', () => {
        const current = this.getCurrentSubChapter();
        const total = current?.microSim?.steps?.length || 1;
        this.state.simStepIndex = (this.state.simStepIndex + 1) % total;
        this.renderContentBody();
      });
    }

    const resetSimBtn = contentHost.querySelector('[data-sim-reset]');
    if (resetSimBtn) {
      resetSimBtn.addEventListener('click', () => {
        this.state.simStepIndex = 0;
        this.renderContentBody();
      });
    }

    contentHost.querySelectorAll('[data-sim-goto]').forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-sim-goto'));
        if (!Number.isNaN(idx)) {
          this.state.simStepIndex = idx;
          this.renderContentBody();
        }
      });
    });

    // Practice Hub events
    contentHost.querySelectorAll('[data-practice-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.practiceTab = btn.getAttribute('data-practice-tab');
        this.renderContentBody();
      });
    });

    const flipBtn = contentHost.querySelector('[data-flip-card]');
    if (flipBtn) {
      flipBtn.addEventListener('click', () => {
        this.state.flashcardFlipped = !this.state.flashcardFlipped;
        this.renderContentBody();
      });
    }

    const nextCardBtn = contentHost.querySelector('[data-next-card]');
    if (nextCardBtn) {
      nextCardBtn.addEventListener('click', () => {
        this.state.flashcardIndex += 1;
        this.state.flashcardFlipped = false;
        this.renderContentBody();
      });
    }

    const gradeCardBtn = contentHost.querySelector('[data-grade-card]');
    if (gradeCardBtn) {
      gradeCardBtn.addEventListener('click', () => {
        this.state.xp += 15;
        this.state.flashcardIndex += 1;
        this.state.flashcardFlipped = false;
        this.saveState();
        this.showToast('✨ כל הכבוד! +15 XP • הכרטיסייה תוזמנה ב-FSRS');
        this.render();
      });
    }

    contentHost.querySelectorAll('[data-pick-mcq]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.state.mcqSelectedOptionId !== null) return;
        const picked = btn.getAttribute('data-pick-mcq');
        const current = this.getCurrentSubChapter();
        const mcqs = this.getSubChapterMcqs(current);
        const activeMcq = mcqs[this.state.mcqIndex % Math.max(1, mcqs.length)];
        this.state.mcqSelectedOptionId = picked;
        if (activeMcq && picked === activeMcq.correctOptionId) {
          this.state.xp += 25;
          this.saveState();
          this.showToast('✅ תשובה מדויקת! +25 XP');
        }
        this.renderContentBody();
      });
    });

    const nextMcqBtn = contentHost.querySelector('[data-next-mcq]');
    if (nextMcqBtn) {
      nextMcqBtn.addEventListener('click', () => {
        this.state.mcqIndex += 1;
        this.state.mcqSelectedOptionId = null;
        this.renderContentBody();
      });
    }

    const saveNoteBtn = contentHost.querySelector('[data-save-note]');
    if (saveNoteBtn) {
      saveNoteBtn.addEventListener('click', () => {
        const ta = contentHost.querySelector('[data-note-textarea]');
        const current = this.getCurrentSubChapter();
        if (ta && current) {
          this.state.notesBySubChapter[current.id] = ta.value.trim();
          this.saveState();
          this.showToast('💾 ההערה האישית נשמרה בהצלחה!');
        }
      });
    }

    // Finale game events
    contentHost.querySelectorAll('[data-finale-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const actId = btn.getAttribute('data-finale-action');
        this.handleFinaleAction(actId);
      });
    });

    contentHost.querySelectorAll('[data-finale-wave]').forEach(btn => {
      btn.addEventListener('click', () => {
        const wNum = Number(btn.getAttribute('data-finale-wave'));
        if (!Number.isNaN(wNum)) {
          this.state.finaleState.currentWave = wNum;
          this.state.finaleState.stepIndex = 0;
          this.renderContentBody();
        }
      });
    });

    const returnBtn = contentHost.querySelector('[data-return-to-reader]');
    if (returnBtn) {
      returnBtn.addEventListener('click', () => {
        this.state.viewingFinaleChapter = null;
        this.render();
      });
    }

    const nextChBtn = contentHost.querySelector('[data-goto-next-chapter]');
    if (nextChBtn) {
      nextChBtn.addEventListener('click', () => {
        const nextCh = Number(nextChBtn.getAttribute('data-goto-next-chapter'));
        const firstInNext = this.subChapters.find(s => s.chapterNumber === nextCh);
        if (firstInNext) {
          this.selectSubChapter(firstInNext.id);
        }
      });
    }
  }

  render() {
    const current = this.getCurrentSubChapter();
    const { fullMetrics, modeMetrics } = this.getCurrentReadingMetrics();
    const isBookmarked = this.state.bookmarks.has(current.id);

    this.container.innerHTML = `
      <div class="openu-mobile-reader-shell" dir="rtl">
        <!-- 1. Sticky Reading Progress Bar & Live Remaining Time Header -->
        <header class="sticky-reader-top-bar">
          <div class="flex items-center justify-between px-3.5 py-2 text-xs">
            <div class="flex items-center gap-1.5">
              <button type="button" data-open-drawer class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold flex items-center gap-1 shadow-sm" title="בחר מתוך כל תתי-הפרקים">
                <span>☰</span>
                <span>תת-פרק <bdi dir="ltr">${current.id}</bdi></span>
              </button>
              <span data-sticky-remaining-time class="text-slate-700 font-bold text-[11px] truncate">
                נותרו ~${fullMetrics.estimatedReadMinutes} דק' לסיום היחידה
              </span>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-open-finale-btn class="px-2 py-0.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-extrabold text-[11px]" title="משחק סיום פרק (3 גלים)">
                🎮 משחק פרק ${current.chapterNumber || 1}
              </button>
              <span class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-extrabold text-[11px]">
                ✨ ${this.state.xp} XP
              </span>
              <span data-sticky-progress-pct class="font-mono font-bold text-indigo-700 text-[11px]">${this.state.scrollProgress}%</span>
            </div>
          </div>
          <div class="w-full h-1.5 bg-slate-200 overflow-hidden">
            <div data-sticky-progress-fill class="h-full bg-gradient-to-l from-indigo-600 via-sky-500 to-emerald-500 transition-all duration-150" style="width: ${this.state.scrollProgress}%"></div>
          </div>
        </header>

        <!-- 2. Sub-Chapter Smart Header & Mathematical ReadingTimeCalculator Badge -->
        <div class="px-4 pt-4 pb-2 bg-white border-b border-slate-100">
          <div class="flex items-center justify-between text-[11px] font-bold text-indigo-600 mb-1">
            <span class="truncate">${TerminologyAndBidiGuard.isolateBidi(current.chapterTitle || `פרק ${current.chapterNumber}: מערכות הפעלה (20594)`)}</span>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" data-toggle-bookmark class="px-1.5 py-0.5 rounded ${
                isBookmarked ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-slate-100 text-slate-600'
              } font-bold" title="שמור סימנייה">${isBookmarked ? '🔖' : '📑'}</button>
              <button type="button" data-toggle-note-editor class="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold" title="הערה אישית">📝</button>
              <button type="button" data-font-dec class="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold" title="הקטן גופן">A-</button>
              <button type="button" data-font-inc class="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold" title="הגדל גופן">A+</button>
              <button type="button" data-toggle-math-modal class="px-2 py-0.5 rounded bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 font-bold" title="הצג פירוט נוסחת זמן קריאה">
                🧮 נוסחת זמן
              </button>
            </div>
          </div>

          <h1 class="text-xl font-black text-slate-900 leading-snug tracking-tight">
            ${TerminologyAndBidiGuard.isolateBidi(`${current.id} ${current.title}`)}
          </h1>

          <div class="mt-2.5 flex flex-wrap items-center gap-2">
            <div class="reading-time-badge">
              ${TerminologyAndBidiGuard.isolateBidi(fullMetrics.readingTimeBadge)}
            </div>
          </div>

          ${
            this.state.showMathBreakdownModal
              ? `
            <div class="mt-3 p-3 rounded-xl bg-slate-50 border-2 border-cyan-300 text-xs text-slate-800 space-y-1.5 shadow-sm">
              <div class="flex items-center justify-between font-extrabold text-cyan-900">
                <span>פירוט חישוב מתמטי (ReadingTimeCalculator):</span>
                <button type="button" data-close-math-modal class="text-slate-500 hover:text-slate-900 font-bold">✕</button>
              </div>
              <div class="grid grid-cols-2 gap-1.5 pt-1 text-[11px]">
                <div class="bg-white p-2 rounded-lg border border-slate-200">
                  מילים בעברית: <strong>${fullMetrics.hebrewWords}</strong> ÷ 3.0 = <bdi dir="ltr">${fullMetrics.hebrewSeconds}s</bdi>
                </div>
                <div class="bg-white p-2 rounded-lg border border-slate-200">
                  מונחים באנגלית: <strong>${fullMetrics.technicalEnglishTerms}</strong> ÷ 1.8 = <bdi dir="ltr">${fullMetrics.englishSeconds}s</bdi>
                </div>
                <div class="bg-white p-2 rounded-lg border border-slate-200">
                  שורות קוד/נוסחאות: <strong>${fullMetrics.codeLinesOrFormulas}</strong> × 8 = <bdi dir="ltr">${fullMetrics.codeFormulaSeconds}s</bdi>
                </div>
                <div class="bg-white p-2 rounded-lg border border-slate-200">
                  צעדי סימולציה: <strong>${fullMetrics.interactiveSimSteps}</strong> × 12 = <bdi dir="ltr">${fullMetrics.simSeconds}s</bdi>
                </div>
              </div>
              <div class="pt-1 font-mono text-[11px] font-bold text-indigo-800">
                <bdi dir="ltr">Full Unit: ${fullMetrics.readSeconds}s (~${fullMetrics.estimatedReadMinutes} min) | Current Mode: ${modeMetrics.readSeconds}s (~${modeMetrics.estimatedReadMinutes} min)</bdi>
              </div>
            </div>
          `
              : ''
          }
        </div>

        <!-- 3. Single-Row 3-Mode Switcher (Compact Thumb-Friendly Bar) -->
        <nav class="px-3.5 py-2 sticky top-[42px] z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs" aria-label="מצבי תצוגת לימוד">
          <div class="single-row-mode-switcher">
            <button type="button" data-mode-btn="eyeLevelHtml" class="mode-switch-btn ${
              this.state.activeMode === 'eyeLevelHtml' && !this.state.viewingFinaleChapter
                ? 'mode-btn-active'
                : ''
            }">
              <span class="mode-btn-icon">🌱</span>
              <span class="mode-btn-title">בגובה העיניים</span>
              <span class="mode-btn-sub">אינטואיטיבי וקליל</span>
            </button>
            <button type="button" data-mode-btn="formalHtml" class="mode-switch-btn ${
              this.state.activeMode === 'formalHtml' && !this.state.viewingFinaleChapter
                ? 'mode-btn-active'
                : ''
            }">
              <span class="mode-btn-icon">📐</span>
              <span class="mode-btn-title">פורמלי ומדויק</span>
              <span class="mode-btn-sub">נוסחאות וקוד C</span>
            </button>
            <button type="button" data-mode-btn="summaryCheatSheetHtml" class="mode-switch-btn ${
              this.state.activeMode === 'summaryCheatSheetHtml' && !this.state.viewingFinaleChapter
                ? 'mode-btn-active'
                : ''
            }">
              <span class="mode-btn-icon">⚡</span>
              <span class="mode-btn-title">תמצית למבחן</span>
              <span class="mode-btn-sub">חוקי ברזל ומוקשים</span>
            </button>
          </div>
        </nav>

        <!-- 4. Sub-Chapter Content Body -->
        <main data-reader-content-host class="px-4 py-4 bg-white"></main>

        <!-- 5. Syllabus Drawer Modal -->
        ${this.renderSyllabusDrawerHtml()}

        <!-- Toast Notification -->
        <div data-reader-toast class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-indigo-700 text-white text-xs font-extrabold shadow-2xl border border-indigo-400 transition-all duration-300 opacity-0 pointer-events-none translate-y-3"></div>
      </div>
    `;

    this.renderContentBody();
    this.bindHeaderEvents();
    this.updateStickyProgressUI();
  }

  bindHeaderEvents() {
    this.container.querySelectorAll('[data-mode-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode-btn');
        this.setMode(mode);
      });
    });

    const toggleMathBtn = this.container.querySelector('[data-toggle-math-modal]');
    if (toggleMathBtn) {
      toggleMathBtn.addEventListener('click', () => {
        this.state.showMathBreakdownModal = !this.state.showMathBreakdownModal;
        this.render();
      });
    }

    const closeMathBtn = this.container.querySelector('[data-close-math-modal]');
    if (closeMathBtn) {
      closeMathBtn.addEventListener('click', () => {
        this.state.showMathBreakdownModal = false;
        this.render();
      });
    }

    const bookmarkBtn = this.container.querySelector('[data-toggle-bookmark]');
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', () => {
        const current = this.getCurrentSubChapter();
        if (current) this.toggleBookmark(current.id);
      });
    }

    const noteToggleBtn = this.container.querySelector('[data-toggle-note-editor]');
    if (noteToggleBtn) {
      noteToggleBtn.addEventListener('click', () => {
        this.state.showNoteEditor = !this.state.showNoteEditor;
        this.renderContentBody();
      });
    }

    const fontDecBtn = this.container.querySelector('[data-font-dec]');
    if (fontDecBtn) {
      fontDecBtn.addEventListener('click', () => this.adjustFontSize(-1));
    }

    const fontIncBtn = this.container.querySelector('[data-font-inc]');
    if (fontIncBtn) {
      fontIncBtn.addEventListener('click', () => this.adjustFontSize(1));
    }

    const openDrawerBtn = this.container.querySelector('[data-open-drawer]');
    if (openDrawerBtn) {
      openDrawerBtn.addEventListener('click', () => {
        this.state.showSyllabusDrawer = true;
        this.render();
      });
    }

    const closeDrawerBtn = this.container.querySelector('[data-close-drawer]');
    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', () => {
        this.state.showSyllabusDrawer = false;
        this.render();
      });
    }

    const toggleFreeRoamBtn = this.container.querySelector('[data-toggle-freeroam]');
    if (toggleFreeRoamBtn) {
      toggleFreeRoamBtn.addEventListener('click', () => {
        this.state.freeRoamMode = !this.state.freeRoamMode;
        this.saveState();
        this.render();
      });
    }

    const drawerBackdrop = this.container.querySelector('[data-drawer-backdrop]');
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', e => {
        if (e.target === drawerBackdrop) {
          this.state.showSyllabusDrawer = false;
          this.render();
        }
      });
    }

    const searchInput = this.container.querySelector('[data-drawer-search]');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        this.state.searchQuery = e.target.value;
        this.render();
        const newInput = this.container.querySelector('[data-drawer-search]');
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(newInput.value.length, newInput.value.length);
        }
      });
    }

    this.container.querySelectorAll('[data-ch-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.selectedChapterFilter = btn.getAttribute('data-ch-filter');
        this.render();
      });
    });

    this.container.querySelectorAll('[data-select-subchapter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const scId = btn.getAttribute('data-select-subchapter');
        this.selectSubChapter(scId);
      });
    });

    const openFinaleBtn = this.container.querySelector('[data-open-finale-btn]');
    if (openFinaleBtn) {
      openFinaleBtn.addEventListener('click', () => {
        const current = this.getCurrentSubChapter();
        this.openFinaleGame(current?.chapterNumber || 1);
      });
    }
  }
}

if (typeof window !== 'undefined') {
  window.OpenUMobileReader = {
    ReadingTimeCalculator,
    TerminologyAndBidiGuard,
    ResponsiveTableConverter,
    MobileReaderEngine
  };
}
