import sharp from 'sharp';
import type { ComponentStatistics } from '#build/connected-components';
import type { RgbColor } from '#build/rgb-color';
import type { ArtPlacement } from '#drawing/import/art-placement';
import { labelComponents } from '#build/connected-components';
import { parseHexColor } from '#build/rgb-color';
import { artSize } from '#drawing/import/art-placement';

const ALPHA_CHANNEL_INDEX = 3;
const BLUE_CHANNEL_INDEX = 2;
const BACKGROUND_SHARE = 0.04;
const CHANNEL_MAXIMUM = 255;
const COLOR_STRIDE = 7;
const EDGE_TOLERANCE_IN_PIXELS = 12;
const FILL_SCALE = 2;
const HALF = 0.5;
const INK_THRESHOLD = 170;
const RGBA_CHANNEL_COUNT = 4;
const SIDE_COUNT = 2;
const SMALL_SHARE = 0.0004;
const SVG_DENSITY = 144;
const groundColor = parseHexColor('#5cc05a');
const skyColor = parseHexColor('#a9d3ee');
const shapeColors = [
  '#f7c42a',
  '#3d8fd6',
  '#f6cfaa',
  '#e3262d',
  '#8e5cc9',
  '#b67a43',
  '#f6891f',
  '#2bb3a3',
  '#f59aaa',
  '#36a13c',
  '#e8c497',
  '#d4b3ff',
].map((hex) => parseHexColor(hex));

export async function provisionalFill(lineArt: string, placement: ArtPlacement): Promise<Buffer> {
  const width = artSize().width * FILL_SCALE;
  const height = artSize().height * FILL_SCALE;
  const { data } = await sharp(Buffer.from(lineArt), { density: SVG_DENSITY })
    .resize(width, height, { fit: 'fill' })
    .flatten({ background: 'white' })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const open = Uint8Array.from(data, (level) => (level < INK_THRESHOLD ? 0 : 1));
  const { components, labels } = labelComponents(open, width, height);
  const frame = fillFrame(placement);
  const colors = new Map<number, RgbColor>();
  for (const [index, component] of components.entries()) {
    const color = regionColor(component, frame, index);
    if (color == null) {
      continue;
    }
    colors.set(component.label, color);
  }
  const fill = Buffer.alloc(width * height * RGBA_CHANNEL_COUNT);
  for (const [pixel, label] of labels.entries()) {
    const color = colors.get(label);
    if (color == null) {
      continue;
    }
    const offset = pixel * RGBA_CHANNEL_COUNT;
    fill[offset] = color.red;
    fill[offset + 1] = color.green;
    fill[offset + BLUE_CHANNEL_INDEX] = color.blue;
    fill[offset + ALPHA_CHANNEL_INDEX] = CHANNEL_MAXIMUM;
  }
  return sharp(fill, { raw: { channels: RGBA_CHANNEL_COUNT, height, width } })
    .png()
    .toBuffer();
}

function fillFrame({ height, left, top, width }: ArtPlacement): FillFrame {
  return {
    bottom: (top + height) * FILL_SCALE,
    left: left * FILL_SCALE,
    right: (left + width) * FILL_SCALE,
    top: top * FILL_SCALE,
  };
}

function regionColor(
  component: ComponentStatistics,
  frame: FillFrame,
  index: number,
): RgbColor | null {
  const frameArea = (frame.right - frame.left) * (frame.bottom - frame.top);
  const isOutside = component.leftColumn < frame.left || component.rightColumn > frame.right;
  if (isOutside || component.area < frameArea * SMALL_SHARE) {
    return null;
  }
  return (
    backgroundColor(component, frame, frameArea) ??
    shapeColors[(index * COLOR_STRIDE) % shapeColors.length] ??
    null
  );
}

function backgroundColor(
  component: ComponentStatistics,
  frame: FillFrame,
  frameArea: number,
): RgbColor | null {
  const middle = (component.topRow + component.bottomRow) / SIDE_COUNT;
  const isUpper = (middle - frame.top) / (frame.bottom - frame.top) < HALF;
  if (component.topRow <= frame.top + EDGE_TOLERANCE_IN_PIXELS && isUpper) {
    return skyColor;
  }
  if (component.bottomRow >= frame.bottom - EDGE_TOLERANCE_IN_PIXELS && !isUpper) {
    return groundColor;
  }
  if (component.area > frameArea * BACKGROUND_SHARE) {
    return isUpper ? skyColor : groundColor;
  }
  return null;
}

type FillFrame = { bottom: number; left: number; right: number; top: number };
