import { expect, test } from '@playwright/test';
import { copy, guaranteeNote } from '#source/copy';
import { ebook } from '#source/ebook';
import { requiredBox } from '#tests/browser/boxes';

const PIXEL_TOLERANCE_IN_PIXELS = 1;

test.use({ reducedMotion: 'reduce' });

test('the class kit preview, trust notes and gift link sit in order above the buy button, which closes the price card', async ({
  page,
}) => {
  await page.goto('/');
  const offer = page.locator('[data-part="offer"]');
  const card = offer.locator('[data-part="price-card"]');
  const button = card.getByRole('link', { name: copy.text.buyFullTitle });
  const details = [
    offer.getByText(copy.text.bumpTitle),
    offer.getByText(guaranteeNote(ebook.guaranteeInDays)),
    offer.getByText(copy.text.paymentNote),
    offer.getByRole('link', { name: copy.text.giftLinkLabel }),
  ] as const;
  await button.scrollIntoViewIfNeeded();
  const cardBox = await requiredBox(card, 'price card');
  const buttonBox = await requiredBox(button, 'buy button');
  const cardRight = cardBox.x + cardBox.width;
  let previousBottom = 0;
  for (const detail of details) {
    await expect(detail).toBeVisible();
    const box = await requiredBox(detail, 'trust note');
    expect(box.y).toBeGreaterThanOrEqual(previousBottom);
    expect(box.y + box.height).toBeLessThanOrEqual(buttonBox.y);
    expect(box.x).toBeGreaterThanOrEqual(cardBox.x);
    expect(box.x + box.width).toBeLessThanOrEqual(cardRight);
    previousBottom = box.y + box.height;
  }
  const cardBottom = cardBox.y + cardBox.height;
  const buttonBottom = buttonBox.y + buttonBox.height;
  expect(Math.abs(cardBottom - buttonBottom)).toBeLessThan(PIXEL_TOLERANCE_IN_PIXELS);
  expect(Math.abs(cardBox.x - buttonBox.x)).toBeLessThan(PIXEL_TOLERANCE_IN_PIXELS);
  expect(Math.abs(buttonBox.width - cardBox.width)).toBeLessThan(PIXEL_TOLERANCE_IN_PIXELS);
});
