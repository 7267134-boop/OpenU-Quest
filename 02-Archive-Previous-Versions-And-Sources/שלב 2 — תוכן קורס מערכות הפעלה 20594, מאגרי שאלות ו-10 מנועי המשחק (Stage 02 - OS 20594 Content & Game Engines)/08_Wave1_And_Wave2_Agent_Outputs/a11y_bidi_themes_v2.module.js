/**
 * OpenU Quest — Agent 14: BiDi Normalizer, 3-Theme Engine & Accessibility (v2)
 * File: a11y_bidi_themes_v2.module.js
 * Namespace: window.OpenU.ThemeA11y
 *
 * Implements:
 * 1. Automatic BiDi Normalizer (`normalizeBiDi`):
 *    Wraps mixed English technical terms, C/POSIX calls, hex addresses, and math expressions
 *    inside Hebrew RTL prose with `<span class="ou-a11y-ltr-iso" dir="ltr" style="unicode-bidi: isolate">`.
 * 2. Three Themes (`light`, `sepia`, `dark` OLED):
 *    - Strictly preserves pure white `#ffffff` background & `#0f172a` text on ALL simulations
 *      (`svg`, `.sim-canvas`, `.white-sim-box`, `.ou-sim-surface`, `[data-sim-white="true"]`).
 * 3. Font Scale Control (13px to 22px) + `localStorage` persistence + ARIA live announcer.
 */
(function (global) {
  'use strict';

  const OpenU = (global.OpenU = global.OpenU || {});
  const STYLE_ID = 'ou-a11y-bidi-v2-styles';
  const THEMES = ['light', 'sepia', 'dark'];

  // Matches mixed Latin/code/math tokens in Hebrew text without touching standalone punctuation
  const BIDI_TOKEN_REGEX = /((?:0x[0-9A-Fa-f]+)|(?:[A-Za-z_][A-Za-z0-9_]*(?:\(\)|::[A-Za-z0-9_]+|->[A-Za-z0-9_]+|\.[A-Za-z0-9_]+)*(?:\s+[A-Za-z0-9_./+\-*=<>]+)*)|(?:\$[^$]+\$)|(?:[A-Za-z0-9]+\s*[=<>≤≥+\-*/^]+\s*[A-Za-z0-9]+))/g;

  let currentState = {
    theme: 'light',
    fontPx: 16,
    reducedMotion: false
  };

  function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .ou-a11y-ltr-iso {
        direction: ltr !important;
        unicode-bidi: isolate !important;
        display: inline-block;
        font-family: 'Fira Code', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.92em;
        padding: 0 0.2em;
      }

      /* Theme 1: Light (Default Day) */
      body.ou-theme-light {
        background-color: #f8fafc !important;
        color: #0f172a !important;
      }

      /* Theme 2: Sepia (Warm Academic Paper) */
      body.ou-theme-sepia {
        background-color: #fbf7ef !important;
        color: #292524 !important;
      }
      body.ou-theme-sepia .ou-theme-card {
        background-color: #fffdf7 !important;
        border-color: #e7dcc8 !important;
        color: #292524 !important;
      }

      /* Theme 3: Dark OLED (#000000 / #090d16 high contrast) */
      body.ou-theme-dark {
        background-color: #000000 !important;
        color: #f1f5f9 !important;
      }
      body.ou-theme-dark .ou-theme-card {
        background-color: #090d16 !important;
        border-color: #1e293b !important;
        color: #f1f5f9 !important;
      }
      body.ou-theme-dark .ou-theme-muted {
        color: #94a3b8 !important;
      }

      /* MANDATORY INVARIANT: ALL simulations stay pure #ffffff even in Dark OLED mode! */
      body.ou-theme-dark svg.ou-sim-svg,
      body.ou-theme-dark .sim-canvas,
      body.ou-theme-dark .white-sim-box,
      body.ou-theme-dark .ou-sim-surface,
      body.ou-theme-dark [data-sim-white="true"] {
        background-color: #ffffff !important;
        color: #0f172a !important;
        border: 1.5px solid #cbd5e1 !important;
        border-radius: 14px;
      }

      body.ou-reduced-motion *,
      body.ou-reduced-motion *::before,
      body.ou-reduced-motion *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    `;
    document.head.appendChild(style);
  }

  function announce(msg) {
    if (typeof document === 'undefined') return;
    let region = document.getElementById('ou-a11y-live-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'ou-a11y-live-region';
      region.setAttribute('aria-live', 'polite');
      region.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;';
      document.body.appendChild(region);
    }
    region.textContent = msg;
  }

  function setTheme(theme) {
    const next = THEMES.includes(theme) ? theme : 'light';
    currentState.theme = next;
    if (typeof document !== 'undefined') {
      injectStyles();
      document.body.classList.remove('ou-theme-light', 'ou-theme-sepia', 'ou-theme-dark');
      document.body.classList.add(`ou-theme-${next}`);
      document.documentElement.setAttribute('data-ou-theme', next);
    }
    try { localStorage.setItem('ou_theme', next); } catch (_) {}
    announce(`ערכת נושא שונתה ל-${next}`);
    if (OpenU.EventBus && typeof OpenU.EventBus.emit === 'function') {
      try { OpenU.EventBus.emit('theme:changed', { theme: next }); } catch (_) {}
    }
    return next;
  }

  function setFontScale(px) {
    const clamped = Math.max(13, Math.min(22, Number(px) || 16));
    currentState.fontPx = clamped;
    if (typeof document !== 'undefined') {
      document.documentElement.style.fontSize = `${clamped}px`;
    }
    try { localStorage.setItem('ou_font_px', String(clamped)); } catch (_) {}
    announce(`גודל גופן עודכן ל-${clamped} פיקסלים`);
    return clamped;
  }

  function stepFontScale(delta) {
    return setFontScale(currentState.fontPx + Number(delta || 0));
  }

  function setReducedMotion(enabled) {
    currentState.reducedMotion = Boolean(enabled);
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('ou-reduced-motion', currentState.reducedMotion);
    }
    try { localStorage.setItem('ou_reduced_motion', String(currentState.reducedMotion)); } catch (_) {}
    return currentState.reducedMotion;
  }

  /**
   * Pure string helper for testing & programmatic BiDi isolation
   */
  function isolateMixedTextHtml(text) {
    if (!text || typeof text !== 'string') return '';
    return text.replace(BIDI_TOKEN_REGEX, (match) => {
      const trimmed = match.trim();
      if (!trimmed) return match;
      return `<span class="ou-a11y-ltr-iso" dir="ltr" style="unicode-bidi: isolate">${match}</span>`;
    });
  }

  /**
   * DOM BiDi Normalizer: walks text nodes under `rootEl`, skipping code/pre/svg/already-isolated nodes
   */
  function normalizeBiDi(rootEl) {
    if (typeof document === 'undefined' || !rootEl) return 0;
    injectStyles();

    const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'SVG']);
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
    const toProcess = [];

    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      if (SKIP_TAGS.has(parent.tagName)) continue;
      if (parent.closest('.ou-a11y-ltr-iso, .katex, .MathJax, svg, pre, code')) continue;
      const val = node.nodeValue;
      if (!val || !/[A-Za-z]/.test(val)) continue;
      if (!/[\u0590-\u05FF]/.test(val) && !/^[A-Za-z0-9_().\s+\-*/=<>]+$/.test(val)) continue;
      toProcess.push(node);
    }

    let wrappedCount = 0;
    for (const textNode of toProcess) {
      const text = textNode.nodeValue;
      BIDI_TOKEN_REGEX.lastIndex = 0;
      if (!BIDI_TOKEN_REGEX.test(text)) continue;
      BIDI_TOKEN_REGEX.lastIndex = 0;

      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = BIDI_TOKEN_REGEX.exec(text)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const span = document.createElement('span');
        span.className = 'ou-a11y-ltr-iso';
        span.setAttribute('dir', 'ltr');
        span.style.unicodeBidi = 'isolate';
        span.textContent = match[0];
        frag.appendChild(span);
        wrappedCount += 1;
        lastIdx = match.index + match[0].length;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }
    return wrappedCount;
  }

  function observeBiDi(rootEl) {
    if (typeof MutationObserver === 'undefined' || !rootEl) return null;
    normalizeBiDi(rootEl);
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const added of m.addedNodes) {
          if (added.nodeType === Node.ELEMENT_NODE) {
            normalizeBiDi(added);
          }
        }
      }
    });
    observer.observe(rootEl, { childList: true, subtree: true });
    return observer;
  }

  function init() {
    if (typeof document !== 'undefined') {
      injectStyles();
      try {
        const savedTheme = localStorage.getItem('ou_theme');
        if (savedTheme) setTheme(savedTheme);
        else setTheme('light');

        const savedFont = localStorage.getItem('ou_font_px');
        if (savedFont) setFontScale(Number(savedFont));

        const savedMotion = localStorage.getItem('ou_reduced_motion');
        if (savedMotion === 'true') setReducedMotion(true);
      } catch (_) {}
    }
    return { ...currentState };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  OpenU.ThemeA11y = {
    setTheme,
    setFontScale,
    stepFontScale,
    setReducedMotion,
    normalizeBiDi,
    observeBiDi,
    isolateMixedTextHtml,
    getState: () => ({ ...currentState }),
    init
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = OpenU.ThemeA11y;
  }
})(typeof window !== 'undefined' ? window : globalThis);
