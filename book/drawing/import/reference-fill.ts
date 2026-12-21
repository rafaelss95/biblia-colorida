import { existsSync } from 'node:fs';
import sharp from 'sharp';
import type { GridSize } from '#build/connected-components';
import type { RasterImage } from '#build/raster-image';
import type { RgbColor } from '#build/rgb-color';
import type { ArtPlacement } from '#drawing/import/art-placement';
import type { DrawingBox } from '#drawing/import/drawing-box';
import type { FillRegions } from '#drawing/import/fill-regions';
import { neighborPixels } from '#build/connected-components';
import { erodeSquare } from '#build/morphology';
import { fillScale, isInsideFrame, paintPixel } from '#drawing/import/fill-regions';

const ALPHA_CHANNEL_INDEX = 3;
const BIN_BITS = 4;
const BLUE_CHANNEL_INDEX = 2;
const COLOR_MATCH_TOLERANCE = 48;
const HALF = 0.5;
const INK_LEVEL = 100;
const LINE_CLEARANCE_IN_PIXELS = 3;
const RGBA_CHANNEL_COUNT = 4;
const RGB_CHANNEL_COUNT = 3;
const SIGNIFICANT_SHARE = 0.1;

export function referenceFill(
  regions: FillRegions,
  reference: RasterImage,
  layout: PageLayout,
): Uint8Array {
  const { grid, labels } = regions;
  const sampled = sampledColors(grid, reference, layout);
  const palettes = regionPalettes(regions, sampled);
  const fill = new Uint8Array(grid.width * grid.height * RGBA_CHANNEL_COUNT);
  const painted: number[] = [];
  for (const [pixel, label] of labels.entries()) {
    const palette = palettes.get(label);
    const color = palette == null ? null : paintColor(palette, pixelColor(sampled, pixel));
    if (color == null) {
      continue;
    }
    paintPixel(fill, pixel, color);
    painted.push(pixel);
  }
  spreadPaint(regions, fill, painted);
  for (const [pixel, label] of labels.entries()) {
    const [color] = palettes.get(label) ?? [];
    if (color == null || isPainted(fill, pixel)) {
      continue;
    }
    paintPixel(fill, pixel, color);
  }
  return fill;
}

export async function referencePicture(path: string): Promise<RasterImage | null> {
  if (!existsSync(path)) {
    return null;
  }
  const image = sharp(path).flatten({ background: 'white' }).toColourspace('srgb').removeAlpha();
  const { height, width } = await image.metadata();
  const data = await image.raw().toBuffer();
  return {
    channelCount: RGB_CHANNEL_COUNT,
    height,
    pixels: new Uint8Array(data.buffer, data.byteOffset, data.length),
    width,
  };
}

function addSample(tally: Map<number, ColorSum>, color: RgbColor): void {
  const key =
    ((color.red >> BIN_BITS) << (BIN_BITS * (RGB_CHANNEL_COUNT - 1))) |
    ((color.green >> BIN_BITS) << BIN_BITS) |
    (color.blue >> BIN_BITS);
  const sum = tally.get(key) ?? { blue: 0, count: 0, green: 0, red: 0 };
  tally.set(key, addColor(sum, { ...color, count: 1 }));
}

function addColor(one: ColorSum, other: ColorSum): ColorSum {
  return {
    blue: one.blue + other.blue,
    count: one.count + other.count,
    green: one.green + other.green,
    red: one.red + other.red,
  };
}

function averageColor({ blue, count, green, red }: ColorSum): RgbColor {
  return {
    blue: Math.round(blue / count),
    green: Math.round(green / count),
    red: Math.round(red / count),
  };
}

function colorDistance(one: RgbColor, other: RgbColor): number {
  return Math.hypot(one.red - other.red, one.green - other.green, one.blue - other.blue);
}

function colorGroups(tally: ReadonlyMap<number, ColorSum>): ReadonlyArray<ColorSum> {
  const bins = [...tally.values()].toSorted((one, other) => other.count - one.count);
  const groups: ColorSum[] = [];
  for (const bin of bins) {
    const index = groups.findIndex(
      (group) => colorDistance(averageColor(group), averageColor(bin)) <= COLOR_MATCH_TOLERANCE,
    );
    const group = groups[index];
    if (group == null) {
      groups.push(bin);
      continue;
    }
    groups[index] = addColor(group, bin);
  }
  return groups;
}

function nearestColor(palette: ReadonlyArray<RgbColor>, color: RgbColor): RgbColor {
  const [first] = palette;
  let nearest = first ?? color;
  for (const candidate of palette) {
    if (colorDistance(candidate, color) >= colorDistance(nearest, color)) {
      continue;
    }
    nearest = candidate;
  }
  return nearest;
}

function isPainted(fill: Uint8Array, pixel: number): boolean {
  return fill[pixel * RGBA_CHANNEL_COUNT + ALPHA_CHANNEL_INDEX] !== 0;
}

function paintColor(palette: ReadonlyArray<RgbColor>, color: RgbColor): RgbColor | null {
  const nearest = nearestColor(palette, color);
  if (colorDistance(nearest, color) <= COLOR_MATCH_TOLERANCE) {
    return nearest;
  }
  return Math.max(color.red, color.green, color.blue) < INK_LEVEL ? null : color;
}

function pixelColor(sampled: Uint8Array, pixel: number): RgbColor {
  const offset = pixel * RGB_CHANNEL_COUNT;
  return {
    blue: sampled[offset + BLUE_CHANNEL_INDEX] ?? 0,
    green: sampled[offset + 1] ?? 0,
    red: sampled[offset] ?? 0,
  };
}

function regionPalette(tally: ReadonlyMap<number, ColorSum>): ReadonlyArray<RgbColor> {
  const groups = colorGroups(tally);
  const total = groups.reduce((accumulator, group) => accumulator + group.count, 0);
  const palette: RgbColor[] = [];
  for (const group of groups) {
    if (group.count < total * SIGNIFICANT_SHARE) {
      continue;
    }
    palette.push(averageColor(group));
  }
  return palette;
}

function regionPalettes(
  regions: FillRegions,
  sampled: Uint8Array,
): ReadonlyMap<number, ReadonlyArray<RgbColor>> {
  const paintable = new Set<number>();
  for (const component of regions.components) {
    if (!isInsideFrame(component, regions.frame)) {
      continue;
    }
    paintable.add(component.label);
  }
  const clear = erodeSquare(regions.open, regions.grid, LINE_CLEARANCE_IN_PIXELS);
  const tallies = tallyColors(regions.labels, sampled, paintable, clear);
  const thinLabels = new Set([...paintable].filter((label) => !tallies.has(label)));
  for (const [label, tally] of tallyColors(regions.labels, sampled, thinLabels, null)) {
    tallies.set(label, tally);
  }
  const palettes = new Map<number, ReadonlyArray<RgbColor>>();
  for (const [label, tally] of tallies) {
    palettes.set(label, regionPalette(tally));
  }
  return palettes;
}

function sampledColors(grid: GridSize, reference: RasterImage, layout: PageLayout): Uint8Array {
  const columns = referenceColumns(grid, reference, layout);
  const rows = referenceRows(grid, reference, layout);
  const sampled = new Uint8Array(grid.width * grid.height * RGB_CHANNEL_COUNT);
  for (let row = 0; row < grid.height; row += 1) {
    for (let column = 0; column < grid.width; column += 1) {
      const source =
        ((rows[row] ?? 0) * reference.width + (columns[column] ?? 0)) * reference.channelCount;
      sampled.set(
        reference.pixels.subarray(source, source + RGB_CHANNEL_COUNT),
        (row * grid.width + column) * RGB_CHANNEL_COUNT,
      );
    }
  }
  return sampled;
}

function referenceColumns(grid: GridSize, reference: RasterImage, layout: PageLayout): Int32Array {
  const { box, page, placement } = layout;
  return Int32Array.from({ length: grid.width }, (_value, column) => {
    const artColumn = (column + HALF) / fillScale();
    const pageColumn = box.left + (artColumn - placement.left) / placement.scale;
    return clamp(Math.floor((pageColumn * reference.width) / page.width), reference.width);
  });
}

function referenceRows(grid: GridSize, reference: RasterImage, layout: PageLayout): Int32Array {
  const { box, page, placement } = layout;
  return Int32Array.from({ length: grid.height }, (_value, row) => {
    const artRow = (row + HALF) / fillScale();
    const pageRow = box.top + (artRow - placement.top) / placement.scale;
    return clamp(Math.floor((pageRow * reference.height) / page.height), reference.height);
  });
}

function clamp(value: number, size: number): number {
  return Math.min(Math.max(value, 0), size - 1);
}

function spreadPaint(regions: FillRegions, fill: Uint8Array, painted: number[]): void {
  const { grid, labels } = regions;
  for (const pixel of painted) {
    const row = Math.trunc(pixel / grid.width);
    const column = pixel - row * grid.width;
    const offset = pixel * RGBA_CHANNEL_COUNT;
    const color = {
      blue: fill[offset + BLUE_CHANNEL_INDEX] ?? 0,
      green: fill[offset + 1] ?? 0,
      red: fill[offset] ?? 0,
    };
    for (const neighbor of neighborPixels(pixel, column, row, grid)) {
      if (labels[neighbor] !== labels[pixel] || isPainted(fill, neighbor)) {
        continue;
      }
      paintPixel(fill, neighbor, color);
      painted.push(neighbor);
    }
  }
}

function tallyColors(
  labels: Int32Array,
  sampled: Uint8Array,
  wanted: ReadonlySet<number>,
  clear: Uint8Array | null,
): Map<number, Map<number, ColorSum>> {
  const tallies = new Map<number, Map<number, ColorSum>>();
  for (const [pixel, label] of labels.entries()) {
    if (!wanted.has(label) || clear?.[pixel] === 0) {
      continue;
    }
    const tally = tallies.get(label) ?? new Map<number, ColorSum>();
    tallies.set(label, tally);
    addSample(tally, pixelColor(sampled, pixel));
  }
  return tallies;
}

type ColorSum = { blue: number; count: number; green: number; red: number };

export type PageLayout = { box: DrawingBox; page: GridSize; placement: ArtPlacement };
