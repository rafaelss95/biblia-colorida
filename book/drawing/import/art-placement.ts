import type { DrawingBox } from '#drawing/import/drawing-box';

const ART_HEIGHT = 900;
const ART_MARGIN = 18;
const ART_WIDTH = 720;
const SIDE_COUNT = 2;

export function artPlacement(box: DrawingBox): ArtPlacement {
  const scale = Math.min(
    (ART_WIDTH - SIDE_COUNT * ART_MARGIN) / box.width,
    (ART_HEIGHT - SIDE_COUNT * ART_MARGIN) / box.height,
  );
  const width = box.width * scale;
  const height = box.height * scale;
  return {
    height,
    left: (ART_WIDTH - width) / SIDE_COUNT,
    scale,
    sourceHeight: box.height,
    top: (ART_HEIGHT - height) / SIDE_COUNT,
    width,
  };
}

export function artSize(): ArtSize {
  return { height: ART_HEIGHT, width: ART_WIDTH };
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
