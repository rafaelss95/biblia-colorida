import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import type { PaintedLabel } from '#tests/browser/game-steps';
import { copy, gameDoneSummary, gameProgressText } from '#source/copy';
import { DrawingLevel } from '#source/drawing-level';
import { GAME_PATH, gameDrawings } from '#source/game-drawings';
import { slug } from '#source/slug';
import { screenAccessibilityViolations } from '#tests/browser/accessibility-steps';
import { ColorScheme } from '#tests/browser/color-scheme';
import {
  drawingTitle,
  labelCenters,
  paintNextPart,
  paintWholeDrawing,
} from '#tests/browser/game-steps';
import { MissingPartError } from '#tests/browser/missing-part-error';
import { securityViolations } from '#tests/browser/security-steps';

const arkPath = GAME_PATH + slug(drawingTitle('noahs-ark'));
const THUMBNAIL_SHAPE_RATIO = 1.25;
const simpleDrawingCount = gameDrawings.filter(({ level }) => level === DrawingLevel.SIMPLE).length;

test.use({ reducedMotion: 'reduce' });

test('the game page stays out of search results', async ({ page }) => {
  await page.goto(GAME_PATH);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
});

test('the drawings lists every drawing and filters by level', async ({ page }) => {
  await page.goto(GAME_PATH);
  await expect(page.getByRole('heading', { level: 1, name: copy.text.gameTitle })).toBeVisible();
  const drawings = page.locator('[data-part="game-item"]');
  await expect(drawings).toHaveCount(gameDrawings.length);
  const simpleFilter = page.getByRole('button', { name: copy.text.gameFilterSimple });
  await simpleFilter.click();
  await expect(simpleFilter).toHaveAttribute('aria-pressed', 'true');
  await expect(drawings.locator('visible=true')).toHaveCount(simpleDrawingCount);
});

test('a drawing opens below the site header and goes back to the drawings', async ({ page }) => {
  await page.goto(GAME_PATH);
  await page.getByRole('button', { name: drawingTitle('lost-sheep') }).click();
  await expect(page).toHaveURL(GAME_PATH + slug(drawingTitle('lost-sheep')));
  await expect(page.getByRole('heading', { name: drawingTitle('lost-sheep') })).toBeVisible();
  await expect(page.getByRole('button', { name: copy.text.themeDarkLabel })).toBeVisible();
  await page.getByRole('button', { name: copy.text.gameBackLabel }).click();
  await expect(page.getByRole('heading', { level: 1, name: copy.text.gameTitle })).toBeVisible();
});

test('drawing paths support back and forward without a document request', async ({ page }) => {
  await page.goto(GAME_PATH);
  const navigations: string[] = [];
  page.on('request', (request) => {
    if (request.isNavigationRequest()) {
      navigations.push(request.url());
    }
  });
  await page.getByRole('button', { name: drawingTitle('noahs-ark') }).click();
  await expect(page).toHaveURL(arkPath);
  await expect(page.getByRole('heading', { name: drawingTitle('noahs-ark') })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(GAME_PATH);
  await expect(page.getByRole('heading', { name: copy.text.gameTitle })).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL(arkPath);
  await expect(page.getByRole('heading', { name: drawingTitle('noahs-ark') })).toBeVisible();
  expect(navigations).toEqual([]);
});

test('a shared drawing path opens directly and survives a reload', async ({ page }) => {
  const response = await page.goto(arkPath);
  expect(response?.ok()).toBe(true);
  const heading = page.getByRole('heading', { name: drawingTitle('noahs-ark') });
  await expect(heading).toBeVisible();
  await expect(page).toHaveURL(arkPath);
  const reload = await page.reload();
  expect(reload?.ok()).toBe(true);
  await expect(heading).toBeVisible();
  await expect(page).toHaveURL(arkPath);
  await expect(page.getByText(copy.text.gameLoading)).toBeHidden();
});

test('a legacy drawing hash becomes a title path and preserves the query', async ({ page }) => {
  await page.goto(`${GAME_PATH}?from=book#noahs-ark`);
  await expect(page).toHaveURL(`${arkPath}?from=book`);
  await expect(page.getByRole('heading', { name: drawingTitle('noahs-ark') })).toBeVisible();
});

test('painting every part ends with a summary and marks the drawing done', async ({ page }) => {
  await page.goto(`${GAME_PATH}#david-goliath`);
  await expect(page.getByRole('heading', { name: drawingTitle('david-goliath') })).toBeVisible();
  await paintWholeDrawing(page);
  const doneDialog = page.getByRole('dialog', { name: copy.text.gameDoneTitle });
  await expect(doneDialog).toBeVisible();
  await expect(doneDialog.locator('[data-part="game-done-summary"]')).toHaveText(
    gameDoneSummary(1),
  );
  await doneDialog.getByRole('button', { name: copy.text.gameDoneNext }).click();
  const goliath = page.locator('[data-part="game-item"][data-id="david-goliath"]');
  await expect(goliath).toHaveAttribute('data-state', 'done');
  await expect(goliath.getByText(copy.text.gameBadgeDone)).toBeVisible();
});

test('a started drawing is saved and moves to the front', async ({ page }) => {
  await page.goto(`${GAME_PATH}#jesus-birth`);
  await expect(page.getByRole('heading', { name: drawingTitle('jesus-birth') })).toBeVisible();
  await expect.poll(() => paintNextPart(page)).toBe(true);
  await page.goto(GAME_PATH);
  await page.reload();
  const birth = page.locator('[data-part="game-item"][data-id="jesus-birth"]');
  await expect(birth).toHaveAttribute('data-state', 'going');
  await expect(birth.getByText(copy.text.gameBadgeContinue)).toBeVisible();
  await expect(birth).toHaveCSS('order', '0');
  await expect(birth.locator('img')).toHaveAttribute('src', /^data:image\/jpeg/u);
});

test('a drawing painted in free mode reopens in free mode and its card shows that progress', async ({
  page,
}) => {
  await page.goto(`${GAME_PATH}#jesus-birth`);
  await expect(page.getByRole('heading', { name: drawingTitle('jesus-birth') })).toBeVisible();
  const freeMode = page.locator('[data-part="game-mode"][data-mode="free"]');
  await freeMode.click();
  await expect(page.getByRole('button', { name: copy.text.gameEraserLabel })).toBeVisible();
  const [center] = await labelCenters(page);
  await page.mouse.click(center?.left ?? 0, center?.top ?? 0);
  await page.goto(GAME_PATH);
  await page.reload();
  const birth = page.locator('[data-part="game-item"][data-id="jesus-birth"]');
  const meter = birth.getByRole('progressbar', { name: copy.text.gameProgressLabel });
  await expect(birth).toHaveAttribute('data-state', 'going');
  await expect
    .poll(async () => Number(await meter.getAttribute('aria-valuenow')))
    .toBeGreaterThan(0);
  const percent = Number(await meter.getAttribute('aria-valuenow'));
  await expect(meter).toHaveAttribute('aria-valuetext', gameProgressText(percent));
  await birth.getByRole('button').click();
  await expect(freeMode).toHaveAttribute('aria-pressed', 'true');
});

test('covering every numbered part in free mode also finishes the drawing', async ({ page }) => {
  await page.goto(`${GAME_PATH}#david-goliath`);
  await expect(page.getByRole('heading', { name: drawingTitle('david-goliath') })).toBeVisible();
  await page.locator('[data-part="game-mode"][data-mode="free"]').click();
  await expect(page.getByRole('button', { name: copy.text.gameEraserLabel })).toBeVisible();
  const centers = await labelCenters(page);
  for (const { left, top } of centers) {
    await page.mouse.click(left, top);
  }
  const doneDialog = page.getByRole('dialog', { name: copy.text.gameDoneTitle });
  await expect(doneDialog).toBeVisible();
  await doneDialog.getByRole('button', { name: copy.text.gameDoneNext }).click();
  await expect(page.locator('[data-part="game-item"][data-id="david-goliath"]')).toHaveAttribute(
    'data-state',
    'done',
  );
});

test('peeking stays on until the visitor goes back to painting', async ({ page }) => {
  await page.goto(`${GAME_PATH}#lost-sheep`);
  const peekButton = page.getByRole('button', { name: copy.text.gamePeek });
  await peekButton.click();
  const sheet = page.locator('[data-part="game-sheet"]');
  await expect(sheet).toHaveAttribute('data-peeking');
  await expect(page.getByRole('button', { name: copy.text.gamePeekBack })).toBeVisible();
  await sheet.click();
  await expect(sheet).not.toHaveAttribute('data-peeking');
});

test('restarting asks first with a title that names the action', async ({ page }) => {
  await page.goto(`${GAME_PATH}#lost-sheep`);
  await page.getByRole('button', { exact: true, name: copy.text.gameRestart }).click();
  const dialog = page.getByRole('dialog', { name: copy.text.gameRestartTitle });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(copy.text.gameRestartText)).toBeVisible();
  await dialog.getByRole('button', { name: copy.text.gameRestartCancel }).click();
  await expect(dialog).toBeHidden();
});

test('the free mode offers every paint and an eraser', async ({ page }) => {
  await page.goto(`${GAME_PATH}#lost-sheep`);
  await page.getByRole('button', { name: copy.text.gameModeFree }).click();
  await expect(page.getByRole('button', { name: copy.text.gameEraserLabel })).toBeVisible();
  await expect(page.getByRole('button', { name: copy.text.gamePeek })).toBeHidden();
});

test('icon buttons on the stage carry tooltips that explain a disabled button', async ({
  page,
}) => {
  await page.goto(`${GAME_PATH}#lost-sheep`);
  await expect(page.getByRole('button', { name: copy.text.gameZoomIn })).toHaveAttribute(
    'data-tooltip',
    copy.text.gameZoomIn,
  );
  await expect(page.getByRole('button', { name: copy.text.gameZoomOut })).toHaveAttribute(
    'data-tooltip',
    copy.text.gameZoomFitHint,
  );
  await page.getByRole('button', { name: copy.text.gameZoomIn }).click();
  await expect(page.getByRole('button', { name: copy.text.gameZoomOut })).toHaveAttribute(
    'data-tooltip',
    copy.text.gameZoomOut,
  );
  await expect(
    page.getByRole('button', { exact: true, name: copy.text.gameRestart }),
  ).toHaveAttribute('data-tooltip', copy.text.gameRestart);
  const peek = page.locator('[data-part="game-peek-button"]');
  await expect(peek).toHaveAttribute('data-tooltip', copy.text.gamePeek);
  await peek.click();
  await expect(peek).toHaveAttribute('data-tooltip', copy.text.gamePeekBack);
});

test('the drawings and a drawing pass the accessibility checks in the light theme', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: ColorScheme.LIGHT });
  await expectAccessibleGame(page);
});

test('the drawings and a drawing pass the accessibility checks in the dark theme', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: ColorScheme.DARK });
  await expectAccessibleGame(page);
});

test('the game runs within its content security policy', async ({ page }) => {
  const violations = securityViolations(page);
  await page.goto(GAME_PATH);
  await page.getByRole('button', { name: drawingTitle('lost-sheep') }).click();
  await expect(page.getByRole('heading', { name: drawingTitle('lost-sheep') })).toBeVisible();
  await expect.poll(() => paintNextPart(page)).toBe(true);
  expect(violations).toEqual([]);
});

async function expectAccessibleGame(page: Page): Promise<void> {
  await page.goto(GAME_PATH);
  expect(await screenAccessibilityViolations(page)).toEqual([]);
  await page.getByRole('button', { name: drawingTitle('lost-sheep') }).click();
  await expect(page.getByRole('heading', { name: drawingTitle('lost-sheep') })).toBeVisible();
  expect(await screenAccessibilityViolations(page)).toEqual([]);
}

test('a dialog opens with focus on itself, not on a button', async ({ page }) => {
  await page.goto(`${GAME_PATH}#lost-sheep`);
  await page.getByRole('button', { exact: true, name: copy.text.gameRestart }).click();
  const dialog = page.getByRole('dialog', { name: copy.text.gameRestartTitle });
  await expect(dialog).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: copy.text.gameRestartCancel })).toBeFocused();
});

test('the drawing thumbnails keep their shape', async ({ page }) => {
  await page.goto(GAME_PATH);
  const thumbnail = page.locator('[data-part="game-item"] img').first();
  await expect
    .poll(() => thumbnail.evaluate((image) => image.clientHeight / image.clientWidth))
    .toBeCloseTo(THUMBNAIL_SHAPE_RATIO, 1);
});

test('pressing Espiar twice leaves the tools in place', async ({ page }) => {
  await page.goto(arkPath);
  await expect(page.getByRole('button', { name: copy.text.gamePeek })).toBeVisible();
  const peek = page.getByRole('button', { name: copy.text.gamePeek });
  const pressedPeek = page.getByRole('button', { name: copy.text.gamePeekBack });
  const firstBox = await peek.boundingBox();
  const firstEdges = [firstBox?.x, firstBox?.width];
  await peek.click();
  const pressedBox = await pressedPeek.boundingBox();
  expect([pressedBox?.x, pressedBox?.width]).toEqual(firstEdges);
  await pressedPeek.click();
  const releasedBox = await peek.boundingBox();
  expect([releasedBox?.x, releasedBox?.width]).toEqual(firstEdges);
});

test('a reloaded drawing shows only steady controls until the card is measured', async ({
  page,
}) => {
  const { promise: scriptsReleased, resolve: releaseScripts } = Promise.withResolvers<void>();
  await page.route(/\/_astro\/.+\.js$/u, async (route) => {
    await scriptsReleased;
    await route.continue();
  });
  await page.goto(arkPath, { waitUntil: 'commit' });
  const back = page.getByRole('button', { name: copy.text.gameBackLabel });
  await expect(page.getByText(copy.text.gameLoading)).toBeVisible();
  await expect(page.getByRole('button', { name: copy.text.gameZoomIn })).toBeHidden();
  await expect(page.getByRole('heading', { name: drawingTitle('noahs-ark') })).toBeHidden();
  const backBox = await back.boundingBox();
  releaseScripts();
  await expect(page.getByRole('button', { name: copy.text.gameZoomIn })).toBeVisible();
  await expect(page.getByText(copy.text.gameLoading)).toBeHidden();
  expect(await back.boundingBox()).toEqual(backBox);
});

test('the finished picture shows the last painted part in its color', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(`${GAME_PATH}#house-on-rock`);
  await expect(page.getByRole('heading', { name: drawingTitle('house-on-rock') })).toBeVisible();
  const last = await paintWholeDrawing(page);
  const doneDialog = page.getByRole('dialog', { name: copy.text.gameDoneTitle });
  await expect(doneDialog).toBeVisible();
  if (last == null) {
    throw new MissingPartError('painted part');
  }
  const { actual, expected } = await readFinishedColors(page, last);
  expect(actual).toEqual(expected);
});

test('a finished drawing reopens with the last color selected', async ({ page }) => {
  await page.goto(`${GAME_PATH}#house-on-rock`);
  await expect(page.getByRole('heading', { name: drawingTitle('house-on-rock') })).toBeVisible();
  await paintWholeDrawing(page);
  await expect(page.getByRole('dialog', { name: copy.text.gameDoneTitle })).toBeVisible();
  await page.reload();
  const swatches = page.locator('[data-part="game-number-swatches"] [data-part="game-swatch"]');
  await expect(swatches.last()).toHaveAttribute('aria-pressed', 'true');
  await expect(swatches.first()).toHaveAttribute('aria-pressed', 'false');
});

async function readFinishedColors(page: Page, part: PaintedLabel): Promise<FinishedColors> {
  const reading = await page.evaluate((pagePart) => {
    const CENTER_DIVISOR = 2;
    const done = document.querySelector<HTMLCanvasElement>('[data-part="game-done-image"]');
    const paint = document.querySelector<HTMLCanvasElement>('[data-part="game-paint"]');
    const dot = [
      ...document.querySelectorAll<HTMLElement>(
        '[data-part="game-number-swatches"] [data-part="game-swatch"]',
      ),
    ]
      .find(
        (candidate) =>
          candidate.querySelector('[data-part="swatch-number"]')?.textContent ===
          pagePart.shownNumber,
      )
      ?.querySelector<HTMLElement>('.swatch-button-dot');
    const context = done?.getContext('2d');
    if (paint == null || dot == null || context == null) {
      return null;
    }
    const { height, width } = context.canvas;
    const scale = Math.min(width / paint.width, height / paint.height);
    const left = (width - paint.width * scale) / CENTER_DIVISOR;
    const top = (height - paint.height * scale) / CENTER_DIVISOR;
    const pixelX = Math.round(left + pagePart.column * scale);
    const pixelY = Math.round(top + pagePart.row * scale);
    return {
      dotColor: getComputedStyle(dot).backgroundColor,
      pixel: [...context.getImageData(pixelX, pixelY, 1, 1).data],
    };
  }, part);
  if (reading == null) {
    throw new MissingPartError('finished picture with its palette');
  }
  return {
    actual: colorChannels(reading.pixel),
    expected: colorChannels(reading.dotColor.match(/\d+/gu)?.map(Number) ?? []),
  };
}

function colorChannels([red = 0, green = 0, blue = 0]: ReadonlyArray<number>): ColorChannels {
  return { blue, green, red };
}

type ColorChannels = { blue: number; green: number; red: number };

type FinishedColors = { actual: ColorChannels; expected: ColorChannels };
