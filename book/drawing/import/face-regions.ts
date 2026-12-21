import type { ComponentStatistics, GridSize } from '#build/connected-components';
import { labelComponents } from '#build/connected-components';

const EYE_LARGEST_SHARE = 0.08;
const EYE_SMALLEST_SHARE = 0.004;
const PAIR_MINIMUM_GAP_SHARE = 0.12;
const PAIR_MAXIMUM_TILT_SHARE = 0.15;
const SIDE_COUNT = 2;

export function isFaceRegion(
  labels: Int32Array,
  size: GridSize,
  component: ComponentStatistics,
): boolean {
  const crop = {
    height: component.bottomRow - component.topRow + 1,
    width: component.rightColumn - component.leftColumn + 1,
  };
  const outside = new Uint8Array(crop.width * crop.height);
  for (let row = 0; row < crop.height; row += 1) {
    for (let column = 0; column < crop.width; column += 1) {
      const pixel = (component.topRow + row) * size.width + component.leftColumn + column;
      outside[row * crop.width + column] = labels[pixel] === component.label ? 0 : 1;
    }
  }
  const holes = enclosedPixels(outside, crop);
  const eyes = labelComponents(holes, crop.width, crop.height).components.filter(
    ({ area }) =>
      area > component.area * EYE_SMALLEST_SHARE && area < component.area * EYE_LARGEST_SHARE,
  );
  return eyes.some((one, index) =>
    eyes.slice(index + 1).some((other) => isSidePair(one, other, crop)),
  );
}

function enclosedPixels(outside: Uint8Array, crop: GridSize): Uint8Array {
  const reached = new Uint8Array(outside.length);
  const pending: number[] = [];
  for (let pixel = 0; pixel < outside.length; pixel += 1) {
    if (outside[pixel] === 1 && isOnBorder(pixel, crop)) {
      reached[pixel] = 1;
      pending.push(pixel);
    }
  }
  for (let pixel = pending.pop(); pixel != null; pixel = pending.pop()) {
    for (const neighbor of neighborPixels(pixel, crop)) {
      if (outside[neighbor] === 1 && reached[neighbor] === 0) {
        reached[neighbor] = 1;
        pending.push(neighbor);
      }
    }
  }
  return outside.map((value, pixel) => (value === 1 && reached[pixel] === 0 ? 1 : 0));
}

function isOnBorder(pixel: number, { height, width }: GridSize): boolean {
  const row = Math.floor(pixel / width);
  const column = pixel % width;
  return row === 0 || column === 0 || row === height - 1 || column === width - 1;
}

function isSidePair(one: ComponentStatistics, other: ComponentStatistics, crop: GridSize): boolean {
  const tilt = Math.abs(one.topRow + one.bottomRow - other.topRow - other.bottomRow) / SIDE_COUNT;
  const gap =
    Math.abs(one.leftColumn + one.rightColumn - other.leftColumn - other.rightColumn) / SIDE_COUNT;
  return tilt < crop.height * PAIR_MAXIMUM_TILT_SHARE && gap > crop.width * PAIR_MINIMUM_GAP_SHARE;
}

function neighborPixels(pixel: number, { height, width }: GridSize): ReadonlyArray<number> {
  const row = Math.floor(pixel / width);
  const column = pixel % width;
  const neighbors: number[] = [];
  if (row > 0) {
    neighbors.push(pixel - width);
  }
  if (column > 0) {
    neighbors.push(pixel - 1);
  }
  if (column < width - 1) {
    neighbors.push(pixel + 1);
  }
  if (row < height - 1) {
    neighbors.push(pixel + width);
  }
  return neighbors;
}
