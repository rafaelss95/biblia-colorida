import { expect, test } from '@playwright/test';
import { copy } from '#source/copy';
import { GAME_PATH } from '#source/game-drawings';

const routes = [
  { name: 'the store', path: '/' },
  { name: 'the privacy page', path: '/privacidade/' },
  { name: 'the game', path: GAME_PATH },
  { name: 'a drawing', path: `${GAME_PATH}#lost-sheep` },
] as const;

for (const { name, path } of routes) {
  for (const [choice, label] of [
    ['accept', copy.text.cookieAcceptLabel],
    ['refuse', copy.text.cookieRefuseLabel],
  ] as const) {
    test(`${choice} on ${name} dismisses the banner across all routes`, async ({ page }) => {
      await page.goto(path);
      const banner = page.getByRole('region', { name: copy.text.cookieBannerTitle });
      await expect(banner).toBeInViewport();
      await banner.getByRole('button', { name: label }).click();
      await expect(banner).toBeHidden();
      for (const destination of routes) {
        await page.goto(destination.path);
        await expect(page.locator('[data-part="cookie-banner"]')).toBeHidden();
      }
    });
  }
}

test('a choice in the game dismisses the banner in an open store tab', async ({
  context,
  page,
}) => {
  await page.goto('/');
  const banner = page.getByRole('region', { name: copy.text.cookieBannerTitle });
  await expect(banner).toBeVisible();
  const game = await context.newPage();
  await game.goto(GAME_PATH);
  await game.getByRole('button', { name: copy.text.cookieRefuseLabel }).click();
  await expect(banner).toBeHidden();
});
