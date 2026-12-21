import { expect, test } from '@playwright/test';
import { GAME_PATH } from '#source/game-drawings';
import { slug } from '#source/slug';
import { overlaps } from '#tests/browser/boxes';
import { drawingTitle } from '#tests/browser/game-steps';

const wiseMenPath = GAME_PATH + slug(drawingTitle('wise-men'));

test.use({ reducedMotion: 'reduce' });

test('the toolbar and the title never cover the drawing', async ({ page }) => {
  await page.goto(wiseMenPath);
  const title = page.getByRole('heading', { name: drawingTitle('wise-men') });
  await expect(title).toBeVisible();
  const sheet = await page.locator('[data-part="game-sheet"]').boundingBox();
  const toolbar = await page.locator('[data-part="game-toolbar"]').boundingBox();
  expect(overlaps(sheet, toolbar)).toBe(false);
  expect(overlaps(sheet, await title.boundingBox())).toBe(false);
});
