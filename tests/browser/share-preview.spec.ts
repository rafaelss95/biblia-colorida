import { expect, test } from '@playwright/test';
import { ageRangesInYears } from '#source/age-ranges';
import { copy, metaDescription } from '#source/copy';

test('a shared link shows a title, a description, and an image', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    copy.text.shareTitle,
  );
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    metaDescription(ageRangesInYears.book.minimum, ageRangesInYears.book.maximum),
  );
  const image = page.locator('meta[property="og:image"]');
  await expect(image).toHaveAttribute('content', /^https:\/\/.+\/share-image\.jpg$/u);
  const response = await page.request.get('/share-image.jpg');
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toBe('image/jpeg');
});
