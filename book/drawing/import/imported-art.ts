import type { ArtPlacement } from '#drawing/import/art-placement';
import { artSize } from '#drawing/import/art-placement';

const DECIMAL_PLACE_COUNT = 3;
const DISPLAY_DIVISOR = 3;
const FRAME_STROKE_WIDTH_IN_PIXELS = 5;
const INK_COLOR = '#1d1a17';
const POTRACE_UNIT = 0.1;

export function importedColorArt(lines: string, placement: ArtPlacement, fill: Buffer): string {
  const { height, width } = artSize();
  const image = `<image href="data:image/png;base64,${fill.toString('base64')}" width="${String(width)}" height="${String(height)}"/>`;
  return svgDocument([image, linesGroup(lines, placement), frame(placement)].join(''));
}

export function importedLineArt(lines: string, placement: ArtPlacement): string {
  return svgDocument([linesGroup(lines, placement), frame(placement)].join(''));
}

function frame({ height, left, top, width }: ArtPlacement): string {
  return `<rect x="${number(left)}" y="${number(top)}" width="${number(width)}" height="${number(height)}" fill="none" stroke="${INK_COLOR}" stroke-width="${String(FRAME_STROKE_WIDTH_IN_PIXELS)}"/>`;
}

function linesGroup(lines: string, { left, scale, sourceHeight, top }: ArtPlacement): string {
  const transform = `translate(${number(left)} ${number(top)}) scale(${number(scale)}) translate(0 ${String(sourceHeight)}) scale(${String(POTRACE_UNIT)} ${String(-POTRACE_UNIT)})`;
  return `<g transform="${transform}"><path d="${lines}" fill="${INK_COLOR}"/></g>`;
}

function number(value: number): string {
  return value.toFixed(DECIMAL_PLACE_COUNT);
}

function svgDocument(content: string): string {
  const { height, width } = artSize();
  const size = `${String(width)} ${String(height)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width / DISPLAY_DIVISOR)}" height="${String(height / DISPLAY_DIVISOR)}" viewBox="0 0 ${size}"><rect width="${String(width)}" height="${String(height)}" fill="#ffffff"/>${content}</svg>\n`;
}
