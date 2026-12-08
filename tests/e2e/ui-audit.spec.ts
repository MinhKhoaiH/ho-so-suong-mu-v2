import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { expect, test } from '@playwright/test';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');
const snapshotDir = path.resolve(projectRoot, 'artifacts', 'ui-snapshots');
const portableHtmlPath = path.resolve(projectRoot, 'CHOI_HO_SO_SUONG_MU_v2.html');
const targetUrl = process.env.E2E_URL || pathToFileURL(portableHtmlPath).href;

fs.mkdirSync(snapshotDir, { recursive: true });

const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'wide', width: 1920, height: 1080 },
] as const;

const THEMES = ['dark', 'light'] as const;

for (const theme of THEMES) {
  for (const vp of VIEWPORTS) {
    test(`Hub ${theme} ${vp.name} (${vp.width}x${vp.height}) - zero errors & zero overflow`, async ({
      page,
    }) => {
      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(targetUrl, { waitUntil: 'load' });

      if (theme === 'light') {
        await page.locator('[data-action="toggle-theme"]').first().click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      }

      // Real oil-painting artwork must load cleanly
      const loadedImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return imgs.every((img) => img.complete && img.naturalWidth > 0);
      });
      expect(loadedImages).toBe(true);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);

      await page.screenshot({
        path: path.join(snapshotDir, `Hub_${theme}_${vp.name}_${vp.width}x${vp.height}.png`),
        fullPage: false,
      });
    });
  }
}

test('Full playable flow: Case 01 Investigation -> Deduction Board -> Timeline -> Interrogation -> Verdict Wax Seal (Dark & Light)', async ({
  page,
}) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(targetUrl, { waitUntil: 'load' });

  // Open Case 01
  await page.locator('[data-action="open-case"][data-case-id="case01"]').click();
  await expect(page.locator('#view-case')).toBeVisible();

  // Inspect desk -> unlocks 2 clues + 1 item
  await page.locator('[data-action="inspect-spot"][data-spot-id="c1_study_desk"]').click();
  await expect(page.locator('#story-log')).toContainText('22:15');

  await page.screenshot({
    path: path.join(snapshotDir, 'Case01_Investigation_dark_1280x800.png'),
    fullPage: false,
  });

  // Switch to Sub-Location: Xưởng & Cầu thang phụ -> verify bespoke location artwork renders
  await page.locator('[data-action="select-location"][data-id="workshop"]').click();
  await expect(page.locator('.scene-title')).toContainText('Xưởng');
  const workshopImgLoaded = await page.evaluate(() => {
    const img = document.querySelector<HTMLImageElement>('.scene-banner-img');
    return Boolean(img && img.complete && img.naturalWidth > 0);
  });
  expect(workshopImgLoaded).toBe(true);
  await page.screenshot({
    path: path.join(snapshotDir, 'Case01_Workshop_dark_1280x800.png'),
    fullPage: false,
  });

  // Switch Notebook to Timeline
  await page.locator('[data-action="set-notebook-tab"][data-tab="timeline"]').click();
  await expect(page.locator('.timeline-list')).toBeVisible();

  // Switch Notebook to Deduction Board & pair 2 contradictory clues (0 turns)
  await page.locator('[data-action="set-notebook-tab"][data-tab="deduction"]').click();
  await page.locator('[data-action="toggle-deduction-clue"][data-clue-id="c1_tea_poison"]').click();
  await page.locator('[data-action="toggle-deduction-clue"][data-clue-id="c1_watch_2245"]').click();
  await page.locator('[data-action="run-deduction"]').click();
  await expect(page.locator('.deduction-result-card')).toContainText('Khoảng trống 30 phút');

  // Interrogate Barnaby -> verify oil portrait renders & present watch via smart preview drawer
  await page.locator('[data-action="select-suspect"][data-id="barnaby"]').click();
  await expect(page.locator('.interrogation-portrait')).toBeVisible();
  const portraitLoaded = await page.evaluate(() => {
    const img = document.querySelector<HTMLImageElement>('.interrogation-portrait');
    return Boolean(img && img.complete && img.naturalWidth > 0);
  });
  expect(portraitLoaded).toBe(true);
  await page.locator('[data-action="set-interrogation-tab"][data-tab="present"]').click();
  await page.locator('[data-action="select-evidence"][data-evidence-id="c1_watch"]').click();
  await expect(page.locator('.evidence-preview')).toBeVisible();
  await page.locator('[data-action="confirm-present-evidence"]').click();

  await page.screenshot({
    path: path.join(snapshotDir, 'Case01_Interrogation_dark_1280x800.png'),
    fullPage: false,
  });

  // Toggle Light Mode inside Case Workspace & verify zero overflow
  await page.locator('[data-action="toggle-theme"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const overflowLight = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflowLight).toBeLessThanOrEqual(1);

  await page.screenshot({
    path: path.join(snapshotDir, 'Case01_Interrogation_light_1280x800.png'),
    fullPage: false,
  });

  // Submit correct 3/3 accusation -> Wax Seal Verdict Modal
  await page.selectOption('#acc-culprit', 'julian');
  await page.selectOption('#acc-mechanism', 'poison_echo');
  await page.selectOption('#acc-motive', 'relic_theft');
  await page.locator('[data-action="submit-accusation"]').click();

  await expect(page.locator('.wax-seal.grade-S')).toBeVisible();
  await page.screenshot({
    path: path.join(snapshotDir, 'Verdict_Modal_light_1280x800.png'),
    fullPage: false,
  });

  // Escape closes modal cleanly
  await page.keyboard.press('Escape');
  await expect(page.locator('#modal-root')).toHaveClass(/hidden/);
  expect(pageErrors).toEqual([]);
});
