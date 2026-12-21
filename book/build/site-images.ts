import type { Sharp } from 'sharp';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import type { RasterImage } from '#build/raster-image';
import type { BookPage } from '#source/ebook';
import { rasterSharp } from '#build/image-files';
import { captureImages } from '#build/pdf-printer';
import { renderSvgAtWidth } from '#build/svg-raster';
import { watermarkSvg } from '#build/watermark';
import { PageImage } from '#source/ebook';

const CENTER_DIVISOR = 2;
const GALLERY_MARGIN_IN_PIXELS = 51;
const PICTURE_PIXEL_RATIO = 2;
const PICTURE_WIDTH_IN_PIXELS = 960;
const RGB_CHANNEL_COUNT = 3;
const CHARACTER_DENSITY = 300;
const CHARACTER_HEIGHT_IN_PIXELS = 320;
const SITE_WEBP_QUALITY = 70;
const TRIM_THRESHOLD = 12;
const a4Viewport = { height: 1123, width: 794 } as const;
const BACKGROUND_PATTERN = /<rect width="\d+" height="\d+" fill="#[0-9a-f]+"\/>/u;
const PREVIEW_SIZE_PATTERN = /width="\d+" height="\d+" viewBox="0 0 (?<width>\d+) (?<height>\d+)"/u;
const galleryFrame = { height: 1024, width: 768 } as const;
const pageFrame = { height: 500, width: 400 } as const;
const sampleFrame = { height: 905, width: 640 } as const;
const WHITE_BACKGROUND = 'white';

export enum PageFit {
  BLEED = 'bleed',
  FRAMED = 'framed',
}

export async function writeSiteImages(artFolder: string, pagesFolder: string): Promise<void> {
  for (const variant of Object.values(PageImage)) {
    const image = await renderCover(join(artFolder, `${variant}.svg`), pageFrame);
    await rasterSharp(image)
      .webp({ quality: SITE_WEBP_QUALITY })
      .toFile(join(pagesFolder, `${variant}.webp`));
  }
}

export async function writeCharacterImage(svgPath: string, outputPath: string): Promise<void> {
  const svg = readFileSync(svgPath, 'utf8')
    .replace(BACKGROUND_PATTERN, '')
    .replace(
      PREVIEW_SIZE_PATTERN,
      'width="$<width>" height="$<height>" viewBox="0 0 $<width> $<height>"',
    );
  const trimmed = await sharp(Buffer.from(svg), { density: CHARACTER_DENSITY }).trim().toBuffer();
  await sharp(trimmed)
    .resize({ height: CHARACTER_HEIGHT_IN_PIXELS })
    .webp({ quality: SITE_WEBP_QUALITY })
    .toFile(outputPath);
}

export async function writeSamplePageImages(
  pages: ReadonlyArray<SamplePageDocument>,
  samplesFolder: string,
  workFolder: string,
): Promise<void> {
  await captureImages(
    pages.map(({ html, name }) => ({
      html,
      name: `sample-${name}`,
      pixelRatio: 1,
      pngPath: join(workFolder, `sample-${name}.png`),
      viewport: a4Viewport,
    })),
    workFolder,
  );
  const watermark = Buffer.from(watermarkSvg(sampleFrame));
  for (const { name } of pages) {
    await sharp(join(workFolder, `sample-${name}.png`))
      .resize(sampleFrame.width, sampleFrame.height, { fit: 'fill' })
      .composite([{ input: watermark }])
      .webp({ quality: SITE_WEBP_QUALITY })
      .toFile(join(samplesFolder, `${name}.webp`));
  }
}

export async function writeStoryPictures(
  pages: ReadonlyArray<SamplePageDocument>,
  pagesFolder: string,
  workFolder: string,
): Promise<void> {
  await captureImages(
    pages.map(({ html, name }) => ({
      html,
      name: `picture-${name}`,
      pixelRatio: PICTURE_PIXEL_RATIO,
      pngPath: join(workFolder, `picture-${name}.png`),
      viewport: a4Viewport,
    })),
    workFolder,
  );
  for (const { name } of pages) {
    await sharp(join(workFolder, `picture-${name}.png`))
      .resize({ width: PICTURE_WIDTH_IN_PIXELS })
      .webp({ quality: SITE_WEBP_QUALITY })
      .toFile(join(pagesFolder, `${name}-page.webp`));
  }
}

export async function writeBookPageImages(
  pages: ReadonlyArray<BookPageDocument>,
  samplesFolder: string,
  workFolder: string,
): Promise<void> {
  await captureImages(
    pages.map(({ html, page }) => ({
      html,
      name: `page-${page}`,
      pixelRatio: 1,
      pngPath: join(workFolder, `${page}.png`),
      viewport: a4Viewport,
    })),
    workFolder,
  );
  const watermark = Buffer.from(watermarkSvg(galleryFrame));
  for (const { fit, page } of pages) {
    const sample = await samplePage(join(workFolder, `${page}.png`), fit, watermark);
    await sample.webp({ quality: SITE_WEBP_QUALITY }).toFile(join(samplesFolder, `${page}.webp`));
  }
}

async function samplePage(path: string, fit: PageFit, watermark: Buffer): Promise<Sharp> {
  switch (fit) {
    case PageFit.BLEED:
      return sharp(path).resize(galleryFrame.width, galleryFrame.height, { fit: 'cover' });
    case PageFit.FRAMED: {
      const framed = await framedPage(path);
      return framed.composite([{ input: watermark }]);
    }
  }
}

async function framedPage(input: Buffer | string): Promise<Sharp> {
  const trimmed = await sharp(input)
    .flatten({ background: WHITE_BACKGROUND })
    .trim({ background: WHITE_BACKGROUND, threshold: TRIM_THRESHOLD })
    .toBuffer();
  const fitted = await sharp(trimmed)
    .resize(
      galleryFrame.width - GALLERY_MARGIN_IN_PIXELS * CENTER_DIVISOR,
      galleryFrame.height - GALLERY_MARGIN_IN_PIXELS * CENTER_DIVISOR,
      { fit: 'inside' },
    )
    .toBuffer();
  const { height, width } = await sharp(fitted).metadata();
  const horizontal = galleryFrame.width - width;
  const vertical = galleryFrame.height - height;
  const left = Math.floor(horizontal / CENTER_DIVISOR);
  const top = Math.floor(vertical / CENTER_DIVISOR);
  return sharp(fitted).extend({
    background: WHITE_BACKGROUND,
    bottom: vertical - top,
    left,
    right: horizontal - left,
    top,
  });
}

async function renderCover(svgPath: string, frame: CoverFrame): Promise<RasterImage> {
  const first = await renderSvgAtWidth(svgPath, frame.width);
  const rendered =
    first.height < frame.height
      ? await renderSvgAtWidth(svgPath, Math.ceil((frame.width * frame.height) / first.height))
      : first;
  const left = Math.floor((rendered.width - frame.width) / CENTER_DIVISOR);
  const top = Math.floor((rendered.height - frame.height) / CENTER_DIVISOR);
  const cropped = new Uint8Array(frame.width * frame.height * RGB_CHANNEL_COUNT);
  const rowLength = frame.width * RGB_CHANNEL_COUNT;
  for (let row = 0; row < frame.height; row += 1) {
    const start = ((top + row) * rendered.width + left) * RGB_CHANNEL_COUNT;
    cropped.set(rendered.pixels.subarray(start, start + rowLength), row * rowLength);
  }
  return {
    channelCount: RGB_CHANNEL_COUNT,
    height: frame.height,
    pixels: cropped,
    width: frame.width,
  };
}

export type BookPageDocument = { fit: PageFit; html: string; page: BookPage };

type CoverFrame = { height: number; width: number };

export type SamplePageDocument = { html: string; name: string };
