import sharp from 'sharp';
import type { RasterImage } from '#build/raster-image';

export async function grayPage(path: string): Promise<RasterImage> {
  const image = sharp(path).flatten({ background: 'white' }).grayscale();
  const { height, width } = await image.metadata();
  const data = await image.raw().toBuffer();
  return {
    channelCount: 1,
    height,
    pixels: new Uint8Array(data.buffer, data.byteOffset, data.length),
    width,
  };
}
