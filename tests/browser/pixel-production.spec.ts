import type { Locator, Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import type { PixelRecording } from '#tests/browser/pixel-steps';
import { CheckoutLocation } from '#source/checkout-location';
import { COOKIE_CHOICE_STORAGE_KEY, CookieChoice } from '#source/cookie-consent';
import { pixelPreviewAddress } from '#tests/browser/pixel-preview';
import { callsNamed, eventDetails, recordPixel, savedChoice } from '#tests/browser/pixel-steps';

const LOAD_COUNT = 2;
const BOOK_VALUE = 19.9;
const PHONE_WIDTH_LIMIT_IN_PIXELS = 600;
const productDetails = {
  content_ids: ['biblia-colorida'],
  content_type: 'product',
  currency: 'BRL',
};
const purchaseEvents = ['Purchase'] as const;
const visitTags = {
  fbclid: 'test-click',
  utm_campaign: 'biblia-2027',
  utm_content: 'teste',
  utm_medium: 'stories',
  utm_source: 'instagram',
} as const;

test.use({ baseURL: pixelPreviewAddress });

test('the production page loads the pixel in the head, before the store it reports on', async ({
  request,
}) => {
  const response = await request.get('/');
  const html = await response.text();
  const head = html.slice(0, html.indexOf('</head>'));
  expect(head.match(/fbevents\.js/gu)).toHaveLength(1);
  expect(html.indexOf('fbevents.js')).toBeLessThan(html.indexOf('data-part="store"'));
});

test('a first visit reports the store while the cookie notice is still open', async ({ page }) => {
  const pixel = await recordPixel(page);
  await page.goto('/');
  await expect(page.locator('[data-part="cookie-banner"]')).toBeVisible();
  await expect
    .poll(() => eventDetails(pixel, 'ViewContent'))
    .toEqual({ ...productDetails, content_name: expect.any(String), value: BOOK_VALUE });
  expect(pixel.libraryLoadCount).toBe(1);
  expect(callsNamed(pixel, 'PageView')).toHaveLength(1);
  await expectStoreVisit(page, pixel);
  await page.locator('[data-part="cookie-accept"]').click();
  await expect(page.locator('[data-part="cookie-banner"]')).toBeHidden();
  expect(callsNamed(pixel, 'PageView')).toHaveLength(1);
  expect(callsNamed(pixel, 'ViewContent')).toHaveLength(1);
  expect(pixel.libraryLoadCount).toBe(1);
});

test('refusing cookies stops later events and blocks the pixel on the next load', async ({
  page,
}) => {
  const pixel = await recordPixel(page);
  await page.goto('/');
  await expect.poll(() => callsNamed(pixel, 'ViewContent')).toHaveLength(1);
  await page.locator('[data-part="cookie-refuse"]').click();
  await expect(page.locator('[data-part="cookie-banner"]')).toBeHidden();
  const counts = eventCounts(pixel);
  await page.locator('[data-part="previews"] [data-part="page-zoom"]').first().click();
  await page.keyboard.press('Escape');
  await page.locator('[data-part="offer"]').scrollIntoViewIfNeeded();
  await page.locator('[data-part="offer"] [data-part="buy-button"]').first().click();
  expect(eventCounts(pixel)).toEqual(counts);
  await page.reload();
  await expect(page.locator('[data-part="cookie-banner"]')).toBeHidden();
  expect(pixel.libraryLoadCount).toBe(1);
  expect(eventCounts(pixel)).toEqual(counts);
  expect(pixel.blockedHosts.filter((host) => host.includes('facebook'))).toEqual([]);
});

test('a refusal saved in another tab while the page loads stops the pixel too', async ({
  page,
}) => {
  const pixel = await recordPixel(page);
  await page.addInitScript(
    ({ choice, key }) => {
      document.addEventListener('readystatechange', () => {
        if (document.readyState === 'interactive') {
          localStorage.setItem(key, choice);
        }
      });
    },
    { choice: CookieChoice.REFUSED, key: COOKIE_CHOICE_STORAGE_KEY },
  );
  await page.goto('/');
  await expect(page.locator('[data-part="cookie-banner"]')).toBeHidden();
  const counts = eventCounts(pixel);
  await page.locator('[data-part="offer"]').scrollIntoViewIfNeeded();
  await page.locator('[data-part="offer"] [data-part="buy-button"]').first().click();
  expect(eventCounts(pixel)).toEqual(counts);
});

test('a returning visitor with saved consent is reported on every load, once per page', async ({
  page,
}) => {
  const pixel = await recordPixel(page, savedChoice(CookieChoice.ACCEPTED));
  await page.goto('/');
  await expect.poll(() => callsNamed(pixel, 'ViewContent')).toHaveLength(1);
  await expectStoreVisit(page, pixel);
  await page.reload();
  await expect.poll(() => callsNamed(pixel, 'ViewContent')).toHaveLength(LOAD_COUNT);
  expect(callsNamed(pixel, 'PageView')).toHaveLength(LOAD_COUNT);
  expect(pixel.libraryLoadCount).toBe(LOAD_COUNT);
  const clickCount = callsNamed(pixel, 'InitiateCheckout').length;
  await page.locator('[data-part="hero"] [data-part="buy-button"]').click();
  await expect.poll(() => callsNamed(pixel, 'InitiateCheckout')).toHaveLength(clickCount + 1);
});

test('every buy button reports where it sits and keeps the visit tags', async ({ page }) => {
  const pixel = await recordPixel(page, savedChoice(CookieChoice.ACCEPTED));
  await page.goto(`/?${new URLSearchParams(visitTags).toString()}`);
  await expect.poll(() => callsNamed(pixel, 'ViewContent')).toHaveLength(1);
  for (const location of buyLocations(page)) {
    const button = await shownBuyButton(page, location);
    const address = new URL((await button.getAttribute('href')) ?? '');
    for (const [name, value] of Object.entries(visitTags)) {
      expect(address.searchParams.get(name)).toBe(value);
    }
    const clickCount = callsNamed(pixel, 'InitiateCheckout').length;
    await button.click();
    await expect.poll(() => callsNamed(pixel, 'InitiateCheckout')).toHaveLength(clickCount + 1);
    expect(eventDetails(pixel, 'InitiateCheckout')).toMatchObject({
      ...productDetails,
      location,
      value: BOOK_VALUE,
    });
  }
  expect(pixel.calls.filter(({ name }) => purchaseEvents.some((event) => event === name))).toEqual(
    [],
  );
});

function buyLocations(page: Page): ReadonlyArray<CheckoutLocation> {
  return [
    isPhone(page) ? CheckoutLocation.MOBILE_BAR : CheckoutLocation.HEADER,
    CheckoutLocation.HERO,
    CheckoutLocation.PREVIEWS,
    CheckoutLocation.GIFT,
    CheckoutLocation.OFFER,
    CheckoutLocation.FINAL,
  ];
}

function eventCounts(pixel: PixelRecording): Record<string, number> {
  return {
    InitiateCheckout: callsNamed(pixel, 'InitiateCheckout').length,
    OpenSample: callsNamed(pixel, 'OpenSample').length,
    PageView: callsNamed(pixel, 'PageView').length,
    ViewContent: callsNamed(pixel, 'ViewContent').length,
    ViewOffer: callsNamed(pixel, 'ViewOffer').length,
    ViewSamples: callsNamed(pixel, 'ViewSamples').length,
  };
}

async function expectStoreVisit(page: Page, pixel: PixelRecording): Promise<void> {
  await page.locator('[data-part="previews"]').scrollIntoViewIfNeeded();
  await expect.poll(() => callsNamed(pixel, 'ViewSamples')).toHaveLength(1);
  await page.locator('[data-part="previews"] [data-part="page-zoom"]').first().click();
  await expect
    .poll(() => eventDetails(pixel, 'OpenSample'))
    .toMatchObject({ ...productDetails, location: CheckoutLocation.PREVIEWS, value: BOOK_VALUE });
  await page.keyboard.press('Escape');
  await page.locator('[data-part="offer"]').scrollIntoViewIfNeeded();
  await expect.poll(() => callsNamed(pixel, 'ViewOffer')).toHaveLength(1);
  await page.locator('[data-part="previews"]').scrollIntoViewIfNeeded();
  await page.locator('[data-part="offer"]').scrollIntoViewIfNeeded();
  expect(callsNamed(pixel, 'ViewSamples')).toHaveLength(1);
  expect(callsNamed(pixel, 'ViewOffer')).toHaveLength(1);
  expect(callsNamed(pixel, 'OpenSample')).toHaveLength(1);
}

function isPhone(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < PHONE_WIDTH_LIMIT_IN_PIXELS;
}

async function shownBuyButton(page: Page, location: CheckoutLocation): Promise<Locator> {
  const area = `[data-checkout-location="${location}"]`;
  const button = page.locator(
    `${area}[data-part="buy-button"], ${area} [data-part="buy-button"]:not([data-checkout-location])`,
  );
  switch (location) {
    case CheckoutLocation.FINAL:
    case CheckoutLocation.GIFT:
    case CheckoutLocation.HEADER:
    case CheckoutLocation.HERO:
      await button.scrollIntoViewIfNeeded();
      break;
    case CheckoutLocation.MOBILE_BAR:
      await page.locator('[data-part="previews"]').scrollIntoViewIfNeeded();
      break;
    case CheckoutLocation.OFFER:
    case CheckoutLocation.PREVIEWS:
      await button.scrollIntoViewIfNeeded();
      break;
  }
  await expect(button).toBeVisible();
  return button;
}
