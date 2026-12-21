import { expect, test } from 'vitest';
import type { RasterImage } from '#build/raster-image';
import type { RgbColor } from '#build/rgb-color';
import type { FillRegions } from '#drawing/import/fill-regions';
import { labelComponents } from '#build/connected-components';
import { fillScale } from '#drawing/import/fill-regions';
import { referenceFill } from '#drawing/import/reference-fill';

const BLUE_CHANNEL_INDEX = 2;
const GRID_HEIGHT_IN_PIXELS = 16;
const GRID_WIDTH_IN_PIXELS = 40;
const LINE_PAGE_COLUMN = 9;
const LINE_WIDTH_IN_PIXELS = 2;
const RGBA_CHANNEL_COUNT = 4;
const RGB_CHANNEL_COUNT = 3;
const SKY_PAGE_ROW_COUNT = 2;
const blue = { blue: 220, green: 40, red: 30 };
const green = { blue: 40, green: 200, red: 60 };
const ink = { blue: 20, green: 20, red: 20 };
const red = { blue: 30, green: 30, red: 230 };
const yellow = { blue: 40, green: 210, red: 250 };
const pageSize = {
  height: GRID_HEIGHT_IN_PIXELS / fillScale(),
  width: GRID_WIDTH_IN_PIXELS / fillScale(),
};
const layout = {
  box: { ...pageSize, left: 0, top: 0 },
  page: pageSize,
  placement: { ...pageSize, left: 0, scale: 1, sourceHeight: pageSize.height, top: 0 },
};
const middleLine = { leftColumn: LINE_PAGE_COLUMN * fillScale() + 1 };
const thinStripe = { leftColumn: 16, rightColumn: 22 };

test('paints each region with the main color of the colored page, away from the lines', () => {
  const regions = regionsBetween([middleLine.leftColumn]);
  const fill = referenceFill(regions, referencePage(splitByLine), layout);
  expect(paintedColor(fill, { column: 0, row: 0 })).toStrictEqual(red);
  expect(paintedColor(fill, { column: middleLine.leftColumn - 1, row: 0 })).toStrictEqual(red);
  expect(paintedColor(fill, { column: GRID_WIDTH_IN_PIXELS - 1, row: 0 })).toStrictEqual(blue);
});

test('paints a thin region from all its pixels when none is clear of the lines', () => {
  const regions = regionsBetween([thinStripe.leftColumn, thinStripe.rightColumn]);
  const fill = referenceFill(regions, referencePage(yellowStripe), layout);
  expect(
    paintedColor(fill, { column: thinStripe.leftColumn + LINE_WIDTH_IN_PIXELS, row: 0 }),
  ).toStrictEqual(yellow);
});

test('keeps each color that the colored page gives a large part of one region', () => {
  const fill = referenceFill(regionsBetween([]), referencePage(skyOverGrass), layout);
  expect(paintedColor(fill, { column: 0, row: 0 })).toStrictEqual(blue);
  expect(paintedColor(fill, { column: 0, row: GRID_HEIGHT_IN_PIXELS - 1 })).toStrictEqual(green);
});

function paintedColor(fill: Uint8Array, { column, row }: GridPoint): RgbColor {
  const offset = (row * GRID_WIDTH_IN_PIXELS + column) * RGBA_CHANNEL_COUNT;
  return {
    blue: fill[offset + BLUE_CHANNEL_INDEX] ?? 0,
    green: fill[offset + 1] ?? 0,
    red: fill[offset] ?? 0,
  };
}

function referencePage(colorAt: (point: GridPoint) => RgbColor): RasterImage {
  const { height, width } = pageSize;
  const pixels = new Uint8Array(width * height * RGB_CHANNEL_COUNT);
  for (let pixel = 0; pixel < width * height; pixel += 1) {
    const {
      blue: blueLevel,
      green: greenLevel,
      red: redLevel,
    } = colorAt({ column: pixel % width, row: Math.trunc(pixel / width) });
    pixels.set([redLevel, greenLevel, blueLevel], pixel * RGB_CHANNEL_COUNT);
  }
  return { channelCount: RGB_CHANNEL_COUNT, height, pixels, width };
}

function regionsBetween(lineColumns: ReadonlyArray<number>): FillRegions {
  const open = new Uint8Array(GRID_WIDTH_IN_PIXELS * GRID_HEIGHT_IN_PIXELS).fill(1);
  for (let row = 0; row < GRID_HEIGHT_IN_PIXELS; row += 1) {
    for (const column of lineColumns) {
      open.fill(
        0,
        row * GRID_WIDTH_IN_PIXELS + column,
        row * GRID_WIDTH_IN_PIXELS + column + LINE_WIDTH_IN_PIXELS,
      );
    }
  }
  const { components, labels } = labelComponents(open, GRID_WIDTH_IN_PIXELS, GRID_HEIGHT_IN_PIXELS);
  return {
    components,
    frame: { bottom: GRID_HEIGHT_IN_PIXELS, left: 0, right: GRID_WIDTH_IN_PIXELS, top: 0 },
    grid: { height: GRID_HEIGHT_IN_PIXELS, width: GRID_WIDTH_IN_PIXELS },
    labels,
    open,
  };
}

function skyOverGrass({ row }: GridPoint): RgbColor {
  return row < SKY_PAGE_ROW_COUNT ? blue : green;
}

function splitByLine({ column }: GridPoint): RgbColor {
  if (column < LINE_PAGE_COLUMN) {
    return red;
  }
  return column <= LINE_PAGE_COLUMN + 1 ? ink : blue;
}

function yellowStripe({ column }: GridPoint): RgbColor {
  return column === LINE_PAGE_COLUMN || column === LINE_PAGE_COLUMN + 1 ? yellow : red;
}

type GridPoint = { column: number; row: number };
