import type { Locator, Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { copy, paymentSummary } from '#source/copy';
import { ebook } from '#source/ebook';

const TABLET_WIDTH_IN_PIXELS = 640;

test.skip(
  ({ viewport }) => (viewport?.width ?? TABLET_WIDTH_IN_PIXELS) >= TABLET_WIDTH_IN_PIXELS,
  'the test sets the phone size itself',
);

test('after the cookie choice, a large phone in Safari shows the book, the game, the price, and the buy button on the first screen', async ({
  page,
}) => {
  await page.setViewportSize({ height: 771, width: 440 });
  const hero = await showHeroImages(page);
  await expectHeroOffer(page, hero);
});

test('after the cookie choice, a regular phone in Safari shows the book, the game, the price, and the buy button on the first screen', async ({
  page,
}) => {
  await page.setViewportSize({ height: 693, width: 393 });
  const hero = await showHeroImages(page);
  await expectHeroOffer(page, hero);
});

test('after the cookie choice, a tall phone shows the title, the buy button, and the payment line on the first screen', async ({
  page,
}) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto('/');
  await page.getByRole('button', { name: copy.text.cookieRefuseLabel }).click();
  const hero = page.locator('[data-part="hero"]');
  await expect(hero.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 });
  await expect(hero.locator('[data-part="buy-button"]')).toBeInViewport({ ratio: 1 });
  await expect(hero.getByText(paymentSummary(ebook.guaranteeInDays))).toBeInViewport({ ratio: 1 });
});

async function expectHeroOffer(page: Page, hero: Locator): Promise<void> {
  await expect(hero.locator('[data-part="hero-price"]')).toBeInViewport({ ratio: 1 });
  await expect(hero.locator('[data-part="buy-button"]')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-part="mobile-bar"]')).toBeHidden();
}

async function showHeroImages(page: Page): Promise<Locator> {
  await page.goto('/');
  await page.getByRole('button', { name: copy.text.cookieRefuseLabel }).click();
  const hero = page.locator('[data-part="hero"]');
  for (const name of [copy.text.heroBookImageLabel, copy.text.heroGameImageLabel]) {
    await expect(hero.getByRole('img', { name })).toBeInViewport({ ratio: 1 });
  }
  return hero;
}
