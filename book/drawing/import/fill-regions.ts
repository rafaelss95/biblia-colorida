import sharp from 'sharp';
import type { ComponentStatistics, GridSize } from '#build/connected-components';
import type { RgbColor } from '#build/rgb-color';
import type { ArtPlacement } from '#drawing/import/art-placement';
import { labelComponents } from '#build/connected-components';
import { artSize } from '#drawing/import/art-placement';

const CHANNEL_MAXIMUM = 255;
const FILL_SCALE = 2;
const INK_THRESHOLD = 170;
const RGBA_CHANNEL_COUNT = 4;
const SVG_DENSITY = 144;

export async function fillRegions(lineArt: string, placement: ArtPlacement): Promise<FillRegions> {
  const grid = { height: artSize().height * FILL_SCALE, width: artSize().width * FILL_SCALE };
  const { data } = await sharp(Buffer.from(lineArt), { density: SVG_DENSITY })
    .resize(grid.width, grid.height, { fit: 'fill' })
    .flatten({ background: 'white' })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const open = Uint8Array.from(data, (level) => (level < INK_THRESHOLD ? 0 : 1));
  const { components, labels } = labelComponents(open, grid.width, grid.height);
  return { components, frame: fillFrame(placement), grid, labels, open };
}

export function fillScale(): number {
  return FILL_SCALE;
}

export function isInsideFrame(component: ComponentStatistics, frame: FillFrame): boolean {
  return component.leftColumn >= frame.left && component.rightColumn <= frame.right;
}

export function encodeFill({ height, width }: GridSize, fill: Uint8Array): Promise<Buffer> {
  return sharp(fill, { raw: { channels: RGBA_CHANNEL_COUNT, height, width } })
    .png()
    .toBuffer();
}

export function paintRegions(
  { grid, labels }: FillRegions,
  colors: ReadonlyMap<number, RgbColor>,
): Uint8Array {
  const fill = new Uint8Array(grid.width * grid.height * RGBA_CHANNEL_COUNT);
  for (const [pixel, label] of labels.entries()) {
    const color = colors.get(label);
    if (color == null) {
      continue;
    }
    paintPixel(fill, pixel, color);
  }
  return fill;
}

export function paintPixel(fill: Uint8Array, pixel: number, { blue, green, red }: RgbColor): void {
  fill.set([red, green, blue, CHANNEL_MAXIMUM], pixel * RGBA_CHANNEL_COUNT);
}

function fillFrame({ height, left, top, width }: ArtPlacement): FillFrame {
  return {
    bottom: (top + height) * FILL_SCALE,
    left: left * FILL_SCALE,
    right: (left + width) * FILL_SCALE,
    top: top * FILL_SCALE,
  };
}

export type FillFrame = { bottom: number; left: number; right: number; top: number };

export type FillRegions = {
  components: ReadonlyArray<ComponentStatistics>;
  frame: FillFrame;
  grid: GridSize;
  labels: Int32Array;
  open: Uint8Array;
};
