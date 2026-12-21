import type { DrawingBox } from '#drawing/import/drawing-box';

const ART_HEIGHT_IN_PIXELS = 900;
const ART_MARGIN_IN_PIXELS = 18;
const ART_WIDTH_IN_PIXELS = 720;
const SIDE_COUNT = 2;

export function artPlacement(box: DrawingBox): ArtPlacement {
  const scale = Math.min(
    (ART_WIDTH_IN_PIXELS - SIDE_COUNT * ART_MARGIN_IN_PIXELS) / box.width,
    (ART_HEIGHT_IN_PIXELS - SIDE_COUNT * ART_MARGIN_IN_PIXELS) / box.height,
  );
  const width = box.width * scale;
  const height = box.height * scale;
  return {
    height,
    left: (ART_WIDTH_IN_PIXELS - width) / SIDE_COUNT,
    scale,
    sourceHeight: box.height,
    top: (ART_HEIGHT_IN_PIXELS - height) / SIDE_COUNT,
    width,
  };
}

export function artSize(): ArtSize {
  return { height: ART_HEIGHT_IN_PIXELS, width: ART_WIDTH_IN_PIXELS };
}

export type ArtPlacement = {
  height: number;
  left: number;
  scale: number;
  sourceHeight: number;
  top: number;
  width: number;
};

export type ArtSize = { height: number; width: number };
