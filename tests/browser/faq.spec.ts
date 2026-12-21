import { expect, test } from '@playwright/test';
import { copy } from '#source/copy';
import { ebook } from '#source/ebook';

test.use({ reducedMotion: 'reduce' });

test('one question opens at a time', async ({ page }) => {
  await page.goto('/');
  const church = page.getByRole('button', { name: copy.text.faqChurchQuestion });
  const print = page.getByRole('button', { name: copy.text.faqPrintQuestion });
  await church.click();
  await expect(church).toHaveAttribute('aria-expanded', 'true');
  await print.click();
  await expect(print).toHaveAttribute('aria-expanded', 'true');
  await expect(church).toHaveAttribute('aria-expanded', 'false');
});

test('the church answer speaks to every Christian family', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: copy.text.faqChurchQuestion }).click();
  const answer = page.getByRole('region', { name: copy.text.faqChurchQuestion });
  await expect(answer).toHaveText(copy.text.faqChurchAnswer);
});

test('the e-mail address breaks only after the at sign on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ height: 640, width: 320 });
  await page.goto('/');
  await page.getByRole('button', { name: copy.text.faqGuaranteeQuestion }).click();
  const answer = page.getByRole('region', { name: copy.text.faqGuaranteeQuestion });
  const address = answer.getByRole('link', { name: ebook.supportEmail });
  await expect(address).toBeVisible();
  const heightsInPixels = await address.evaluate((link) =>
    [...link.childNodes].flatMap((node) => {
      if (node.nodeType !== Node.TEXT_NODE) {
        return [];
      }
      const range = document.createRange();
      range.selectNodeContents(node);
      return [range.getBoundingClientRect().height];
    }),
  );
  const [mailboxHeight, domainHeight] = heightsInPixels;
  expect(domainHeight).toBeDefined();
  expect(domainHeight).toBe(mailboxHeight);
});
