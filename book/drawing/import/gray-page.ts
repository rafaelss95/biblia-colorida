import sharp from 'sharp';
import type { RasterImage } from '#build/raster-image';

export async function grayPage(path: string): Promise<RasterImage> {
  const { data, info } = await sharp(path)
    .flatten({ background: 'white' })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return {
    channelCount: 1,
    height: info.height,
    pixels: new Uint8Array(data.buffer, data.byteOffset, data.length),
    width: info.width,
  };
}
