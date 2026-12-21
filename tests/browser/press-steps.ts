import type { Locator, Page } from '@playwright/test';

export async function pressCountWhileHeld(page: Page, target: Locator): Promise<number> {
  await target.hover();
  await page.mouse.down();
  const count = await target.evaluate(
    (element) =>
      element
        .getAnimations()
        .filter(
          (animation) =>
            !(animation instanceof CSSTransition) && !(animation instanceof CSSAnimation),
        ).length,
  );
  await page.mouse.up();
  return count;
}
