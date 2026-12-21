import type { ComponentStatistics } from '#build/connected-components';
import type { RgbColor } from '#build/rgb-color';
import type { FillFrame, FillRegions } from '#drawing/import/fill-regions';
import { parseHexColor } from '#build/rgb-color';
import { isFaceRegion } from '#drawing/import/face-regions';
import { isInsideFrame } from '#drawing/import/fill-regions';

const BACKGROUND_SHARE = 0.04;
const COLOR_STRIDE = 7;
const EDGE_TOLERANCE_IN_PIXELS = 12;
const FACE_LARGEST_SHARE = 0.06;
const FACE_SMALLEST_SHARE = 0.002;
const HALF = 0.5;
const SIDE_COUNT = 2;
const SMALL_SHARE = 0.0004;
const faceColor = parseHexColor('#f6cfaa');
const groundColor = parseHexColor('#5cc05a');
const skyColor = parseHexColor('#a9d3ee');
const shapeColors = [
  '#3d8fd6',
  '#e8c497',
  '#d4b3ff',
  '#fde27a',
  '#b67a43',
  '#f59aaa',
  '#2bb3a3',
  '#f6e2c2',
  '#e3262d',
  '#7be0b8',
  '#8e5cc9',
].map((hex) => parseHexColor(hex));

export function provisionalColors(regions: FillRegions): ReadonlyMap<number, RgbColor> {
  const colors = new Map<number, RgbColor>();
  for (const [index, component] of regions.components.entries()) {
    const color = regionColor({ component, index, regions });
    if (color == null) {
      continue;
    }
    colors.set(component.label, color);
  }
  return colors;
}

function regionColor({ component, index, regions }: RegionContext): RgbColor | null {
  const { frame, grid, labels } = regions;
  const frameArea = (frame.right - frame.left) * (frame.bottom - frame.top);
  if (!isInsideFrame(component, frame) || component.area < frameArea * SMALL_SHARE) {
    return null;
  }
  const isFaceSized =
    component.area > frameArea * FACE_SMALLEST_SHARE &&
    component.area < frameArea * FACE_LARGEST_SHARE;
  if (isFaceSized && !touchesFrame(component, frame) && isFaceRegion(labels, grid, component)) {
    return faceColor;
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

function touchesFrame(component: ComponentStatistics, frame: FillFrame): boolean {
  return (
    component.topRow <= frame.top + EDGE_TOLERANCE_IN_PIXELS ||
    component.bottomRow >= frame.bottom - EDGE_TOLERANCE_IN_PIXELS ||
    component.leftColumn <= frame.left + EDGE_TOLERANCE_IN_PIXELS ||
    component.rightColumn >= frame.right - EDGE_TOLERANCE_IN_PIXELS
  );
}

type RegionContext = { component: ComponentStatistics; index: number; regions: FillRegions };
