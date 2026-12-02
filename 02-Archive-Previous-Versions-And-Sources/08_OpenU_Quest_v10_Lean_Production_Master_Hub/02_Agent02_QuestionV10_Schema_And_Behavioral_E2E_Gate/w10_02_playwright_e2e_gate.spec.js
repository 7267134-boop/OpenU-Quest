/**
 * OpenU Quest Wave 10 — Agent 02: Behavioral Playwright E2E Gate (CI/CD Production Spec)
 * Tests 5 viewports (360x800, 390x844, 412x915, 768x1024, 1280x800) + Night Mode across ALL 10 OS chapters.
 * Enforces:
 *  - >= 4 real clickable options per MCQ (zero silent stubs like "אפשרות א'")
 *  - Tap target height >= 44px on every option button
 *  - Programmatic WCAG 2.1 contrast ratio >= 4.5:1 (Day + Night)
 *  - Behavioral click on wrong option -> pedagogical explanation renders
 *  - Behavioral click on correct option -> explanation renders + XP increments
 *  - Settings Hub opens & toggles Night Mode
 *  - Short Micro-Video plays cleanly
 *  - Simulation Canvas remains crisp white (#ffffff / rgb(255, 255, 255)) even in Night Mode
 *  - Zero horizontal overflow (scrollWidth <= clientWidth), zero console errors, zero page errors
 *  - Zero forbidden UI meta-labels or 'חוטי ליבה'
 */
'use strict';

const { test, expect } = require('@playwright/test');

const TARGET_URL = process.env.OPENU_QUEST_URL || 'file://' + process.cwd() + '/w10_02_question_v10_verifier_harness.html';

const VIEWPORTS = [
  { name: 'android_compact_360x800', width: 360, height: 800 },
  { name: 'iphone_14_390x844', width: 390, height: 844 },
  { name: 'pixel_7_412x915', width: 412, height: 915 },
  { name: 'ipad_portrait_768x1024', width: 768, height: 1024 },
  { name: 'desktop_hd_1280x800', width: 1280, height: 800 }
];

const FORBIDDEN_VISIBLE_STRINGS = [
  'בגובה העיניים',
  '#ffffff',
  '-36px',
  'היסט אגודל',
  'Hot-Retry',
  '60FPS',
  'זורם זורם',
  'חוטי ליבה',
  'חוט ליבה'
];

/**
 * Computes WCAG 2.1 relative luminance & contrast ratio inside browser context.
 */
async function measureElementContrast(locator) {
  return locator.evaluate((el) => {
    function parseRgb(str) {
      const m = String(str || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) return null;
      return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
    }
    function relLum(c) {
      const s = [c.r, c.g, c.b].map((v) => {
        const n = v / 255;
        return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
    }
    const cs = getComputedStyle(el);
    const fg = parseRgb(cs.color) || { r: 15, g: 23, b: 42, a: 1 };
    let bg = parseRgb(cs.backgroundColor);
    let node = el.parentElement;
    while ((!bg || bg.a === 0) && node) {
      bg = parseRgb(getComputedStyle(node).backgroundColor);
      node = node.parentElement;
    }
    if (!bg || bg.a === 0) bg = { r: 255, g: 255, b: 255, a: 1 };
    const l1 = Math.max(relLum(fg), relLum(bg));
    const l2 = Math.min(relLum(fg), relLum(bg));
    return Number(((l1 + 0.05) / (l2 + 0.05)).toFixed(2));
  });
}

for (const vp of VIEWPORTS) {
  test.describe(`OpenU Quest V10 Behavioral E2E Gate [${vp.name}]`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('Verifies all 10 chapters MCQs, tap height >=44px, WCAG >=4.5:1, XP, Settings, Micro-Video & White Canvas', async ({ page }) => {
      const consoleErrors = [];
      const pageErrors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(String(err)));

      await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('[data-testid="app-shell"]')).toBeVisible();

      // 1. Verify zero forbidden meta-labels in visible body text
      const bodyText = await page.locator('body').innerText();
      for (const forbidden of FORBIDDEN_VISIBLE_STRINGS) {
        expect(bodyText, `Forbidden UI label leaked: ${forbidden}`).not.toContain(forbidden);
      }

      // 2. Verify zero horizontal overflow
      const overflowPx = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflowPx, `Horizontal overflow detected at ${vp.name}`).toBeLessThanOrEqual(1);

      // 3. Verify all 10 chapters behaviorally
      for (let ch = 1; ch <= 10; ch++) {
        await page.locator(`[data-testid="chapter-tab-${ch}"]`).click();
        const promptEl = page.locator('[data-testid="question-prompt"]');
        await expect(promptEl).toBeVisible();
        const promptText = await promptEl.innerText();
        expect(promptText.length).toBeGreaterThanOrEqual(8);
        expect(promptText).not.toContain('הפתרון המלא:');

        const optionBtns = page.locator('[data-testid^="option-btn-"]');
        const optCount = await optionBtns.count();
        expect(optCount, `Chapter ${ch} must render >=4 options`).toBeGreaterThanOrEqual(4);

        let wrongIdx = -1;
        let correctIdx = -1;
        for (let i = 0; i < optCount; i++) {
          const btn = optionBtns.nth(i);
          const txt = (await btn.innerText()).trim();
          expect(txt).not.toMatch(/^אפשרות [אבגד]'?$/);

          const box = await btn.boundingBox();
          expect(box && box.height, `Chapter ${ch} option ${i} height >= 44px`).toBeGreaterThanOrEqual(44);

          const contrast = await measureElementContrast(btn);
          expect(contrast, `Chapter ${ch} option ${i} WCAG contrast >= 4.5`).toBeGreaterThanOrEqual(4.5);

          const isCorr = (await btn.getAttribute('data-is-correct')) === 'true';
          if (isCorr) correctIdx = i;
          else if (wrongIdx === -1) wrongIdx = i;
        }
        expect(wrongIdx).toBeGreaterThanOrEqual(0);
        expect(correctIdx).toBeGreaterThanOrEqual(0);

        // Behavioral click: wrong option first -> feedback + explanation appears
        const xpBefore = Number(await page.locator('[data-testid="xp-counter"]').innerText());
        await optionBtns.nth(wrongIdx).click();
        const explBox = page.locator('[data-testid="option-explanation"]');
        await expect(explBox).toBeVisible();
        expect((await explBox.innerText()).trim().length).toBeGreaterThanOrEqual(12);

        // Behavioral click: correct option -> explanation updates + XP increments
        await optionBtns.nth(correctIdx).click();
        await expect(explBox).toBeVisible();
        const xpAfter = Number(await page.locator('[data-testid="xp-counter"]').innerText());
        expect(xpAfter, `XP must increment on correct answer in Ch ${ch}`).toBeGreaterThan(xpBefore);
      }

      // 4. Settings Hub + Night Mode + WCAG contrast check in Night Mode
      await page.locator('[data-testid="open-settings-btn"]').click();
      await expect(page.locator('[data-testid="settings-modal"]')).toBeVisible();
      await page.locator('[data-testid="toggle-night-mode"]').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await page.locator('[data-testid="close-settings-btn"]').click();

      const nightContrast = await measureElementContrast(page.locator('[data-testid^="option-btn-"]').first());
      expect(nightContrast, 'Night mode option contrast >= 4.5').toBeGreaterThanOrEqual(4.5);

      // 5. Simulation Canvas remains crisp white (#ffffff) even in Night Mode
      await page.locator('[data-testid="nav-sim-tab"]').click();
      const simCanvas = page.locator('[data-testid="sim-canvas"]');
      await expect(simCanvas).toBeVisible();
      const simBg = await simCanvas.evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(simBg).toBe('rgb(255, 255, 255)');

      // 6. Micro-Video plays cleanly on crisp white surface
      await page.locator('[data-testid="nav-video-tab"]').click();
      const videoCanvas = page.locator('[data-testid="micro-video-canvas"]');
      await expect(videoCanvas).toBeVisible();
      await page.locator('[data-testid="micro-video-play"]').click();
      await expect(page.locator('[data-testid="micro-video-status"]')).toContainText('מתנגן');
      const vidBg = await videoCanvas.evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(vidBg).toBe('rgb(255, 255, 255)');

      // 7. Zero console & page errors
      expect(consoleErrors, `Console errors: ${consoleErrors.join('; ')}`).toEqual([]);
      expect(pageErrors, `Page errors: ${pageErrors.join('; ')}`).toEqual([]);
    });
  });
}
