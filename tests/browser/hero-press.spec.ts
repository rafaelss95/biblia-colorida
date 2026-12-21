import { expect, test } from '@playwright/test';
import { copy } from '#source/copy';
import { pressCountWhileHeld } from '#tests/browser/press-steps';

const TABLET_WIDTH_IN_PIXELS = 640;

test.use({ reducedMotion: 'no-preference' });

test.skip(
  ({ viewport }) => (viewport?.width ?? TABLET_WIDTH_IN_PIXELS) < TABLET_WIDTH_IN_PIXELS,
  'the hero shows its second button only from the tablet on',
);

test('a raised button keeps its own press', async ({ page }) => {
  await page.goto('/');
  const ghostLink = page.getByRole('link', { name: copy.text.heroSeeDrawings });
  expect(await pressCountWhileHeld(page, ghostLink)).toBe(0);
});
