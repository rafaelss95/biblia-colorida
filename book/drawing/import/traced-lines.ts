import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { RasterImage } from '#build/raster-image';
import type { DrawingBox } from '#drawing/import/drawing-box';
import { isInk } from '#drawing/import/drawing-box';
import { TraceError } from '#source/errors/trace-error';

const BITS_PER_BYTE = 8;
const HIGHEST_BIT = 7;
const PATH_DATA_PATTERN = / d="([^"]+)"/gu;
const potraceOptions = ['--svg', '--flat', '-t', '20', '-a', '1', '-O', '0.4'] as const;

export function tracedLines(page: RasterImage, box: DrawingBox, name: string): string {
  const folder = mkdtempSync(join(tmpdir(), 'trace-'));
  try {
    const bitmapPath = join(folder, 'page.pbm');
    const vectorPath = join(folder, 'page.svg');
    writeFileSync(bitmapPath, portableBitmap(page, box));
    const result = spawnSync('potrace', [...potraceOptions, '-o', vectorPath, bitmapPath], {
      encoding: 'utf8',
    });
    if (result.error != null) {
      throw new TraceError(name, result.error.message);
    }
    if (result.status !== 0) {
      throw new TraceError(name, result.stderr.trim());
    }
    const vector = readFileSync(vectorPath, 'utf8');
    return Array.from(vector.matchAll(PATH_DATA_PATTERN), ([, data = '']) => data).join(' ');
  } finally {
    rmSync(folder, { force: true, recursive: true });
  }
}

function portableBitmap(page: RasterImage, box: DrawingBox): Buffer {
  const rowByteCount = Math.ceil(box.width / BITS_PER_BYTE);
  const bits = Buffer.alloc(rowByteCount * box.height);
  for (let row = 0; row < box.height; row += 1) {
    for (let column = 0; column < box.width; column += 1) {
      if (!isInk(page, box.top + row, box.left + column)) {
        continue;
      }
      const byteIndex = row * rowByteCount + Math.floor(column / BITS_PER_BYTE);
      bits[byteIndex] = (bits[byteIndex] ?? 0) | (1 << (HIGHEST_BIT - (column % BITS_PER_BYTE)));
    }
  }
  return Buffer.concat([Buffer.from(`P4\n${String(box.width)} ${String(box.height)}\n`), bits]);
}
