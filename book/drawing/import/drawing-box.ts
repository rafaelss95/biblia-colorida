import type { RasterImage } from '#build/raster-image';
import { EmptyPageError } from '#source/errors/empty-page-error';

const INK_LEVEL = 128;
const TEXT_GAP_IN_PIXELS = 40;

export function drawingBox(page: RasterImage, name: string): DrawingBox {
  const inkRows = Array.from({ length: page.height }, (_value, row) => rowHasInk(page, row));
  const tallest = inkRuns(inkRows).reduce<InkRun | null>(
    (accumulator, run) =>
      accumulator == null || run.end - run.start > accumulator.end - accumulator.start
        ? run
        : accumulator,
    null,
  );
  if (tallest == null) {
    throw new EmptyPageError(name);
  }
  let left = page.width;
  let right = 0;
  for (let row = tallest.start; row <= tallest.end; row += 1) {
    for (let column = 0; column < page.width; column += 1) {
      if (!isInk(page, row, column)) {
        continue;
      }
      left = Math.min(left, column);
      right = Math.max(right, column);
    }
  }
  return {
    height: tallest.end - tallest.start + 1,
    left,
    top: tallest.start,
    width: right - left + 1,
  };
}

export function isInk(page: RasterImage, row: number, column: number): boolean {
  return (page.pixels[row * page.width + column] ?? 0) < INK_LEVEL;
}

function inkRuns(flags: ReadonlyArray<boolean>): ReadonlyArray<InkRun> {
  const runs: InkRun[] = [];
  for (const [index, hasInk] of flags.entries()) {
    if (!hasInk) {
      continue;
    }
    const last = runs.at(-1);
    if (last != null && index - last.end <= TEXT_GAP_IN_PIXELS) {
      last.end = index;
      continue;
    }
    runs.push({ end: index, start: index });
  }
  return runs;
}

function rowHasInk(page: RasterImage, row: number): boolean {
  for (let column = 0; column < page.width; column += 1) {
    if (isInk(page, row, column)) {
      return true;
    }
  }
  return false;
}

export type DrawingBox = { height: number; left: number; top: number; width: number };

type InkRun = { end: number; start: number };
