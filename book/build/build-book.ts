import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { BookAssets } from '#build/book-assets';
import type { DrawingAnalysis } from '#build/drawing-analysis';
import type { BookPageDocument, SamplePageDocument } from '#build/site-images';
import { colorVariant } from '#build/book-assets';
import {
  bookDocument,
  bookPageDocument,
  numberedBookDocument,
  numberedPageDocument,
} from '#build/book-document';
import { coverSheet, ideasSheets, offerDrawingSheet, storyPageHtml } from '#build/book-sheets';
import { analyzeDrawing } from '#build/drawing-analysis';
import { writeGameFiles } from '#build/game-files';
import { printDocuments } from '#build/pdf-printer';
import { writeSolvedImage, writeThumbnails } from '#build/print-images';
import { certificateSheet } from '#build/shared-sheets';
import {
  PageFit,
  writeBookPageImages,
  writeCharacterImage,
  writeSamplePageImages,
  writeSiteImages,
  writeStoryPictures,
} from '#build/site-images';
import { creamBackground, grayscale, renderPage, whiteBackground } from '#build/svg-raster';
import { DeliveredProduct, saveDeliveredDigests } from '#source/delivered-files';
import { BookPage, samplePages, StoryPicture } from '#source/ebook';
import { MissingDrawingError } from '#source/errors/missing-drawing-error';
import { NUMBERED_BOOK_FILE, gameDrawings } from '#source/game-drawings';
import { stories } from '#source/stories';

const MILLISECONDS_IN_SECOND = 1000;
const bookFolder = join(import.meta.dirname, '..');
const repositoryFolder = join(bookFolder, '..');
const artFolder = join(bookFolder, 'art');
const outputFolder = join(bookFolder, 'out');
const charactersFolder = join(outputFolder, 'site', 'characters');
const gameFolder = join(outputFolder, 'game');
const pagesFolder = join(outputFolder, 'site', 'pages');
const samplesFolder = join(outputFolder, 'site', 'samples');
const siteFolders = [charactersFolder, gameFolder, pagesFolder, samplesFolder] as const;
const segmentationFrame = { height: 900, width: 720 } as const;

async function analyzeDrawings(assets: BookAssets): Promise<ReadonlyMap<string, DrawingAnalysis>> {
  const analyses = new Map<string, DrawingAnalysis>();
  for (const { id } of gameDrawings) {
    await writeThumbnails(artFolder, id, assets.thumbnailFolder);
    const line = grayscale(
      await renderPage(join(artFolder, `${id}.svg`), segmentationFrame, whiteBackground),
    );
    const color = await renderPage(
      join(artFolder, `${id}-color.svg`),
      segmentationFrame,
      creamBackground,
    );
    const analysis = analyzeDrawing(line, color);
    analyses.set(id, analysis);
    await writeGameFiles({ analysis, artFolder, drawingId: id, gameFolder });
    await writeSolvedImage(analysis, line, join(assets.solvedFolder, `${id}.jpg`));
  }
  return analyses;
}

async function buildBook(): Promise<void> {
  const startedAt = performance.now();
  const workFolder = mkdtempSync(join(tmpdir(), 'biblia-colorida-book-'));
  const assets = {
    artFolder,
    solvedFolder: join(workFolder, 'solved'),
    thumbnailFolder: join(workFolder, 'thumbnails'),
  };
  for (const folder of siteFolders) {
    rmSync(folder, { force: true, recursive: true });
  }
  for (const folder of [siteFolders, [assets.solvedFolder, assets.thumbnailFolder]].flat()) {
    mkdirSync(folder, { recursive: true });
  }
  try {
    const analyses = await analyzeDrawings(assets);
    logStep('game files', startedAt);
    await printBooks(assets, [...analyses.values()], workFolder);
    logStep('books', startedAt);
    await writeSiteImages(artFolder, pagesFolder);
    await writeCharacterImage(
      join(artFolder, 'lili-color.svg'),
      join(charactersFolder, 'lili.webp'),
    );
    await writeSamplePageImages(samplePageDocuments(), samplesFolder, workFolder);
    await writeStoryPictures(storyPictureDocuments(), pagesFolder, workFolder);
    await writeBookPageImages(bookPages(assets, [...analyses.values()]), samplesFolder, workFolder);
    logStep('site images', startedAt);
    installSiteFiles();
    saveDeliveredDigests(repositoryFolder, DeliveredProduct.BOOK);
  } finally {
    rmSync(workFolder, { force: true, recursive: true });
  }
}

function bookPages(
  assets: BookAssets,
  analyses: ReadonlyArray<DrawingAnalysis>,
): ReadonlyArray<BookPageDocument> {
  return [
    {
      fit: PageFit.FRAMED,
      html: bookPageDocument(certificateSheet(assets)),
      page: BookPage.CERTIFICATE,
    },
    {
      fit: PageFit.FRAMED,
      html: bookPageDocument(ideasSheets(assets)),
      page: BookPage.COLOR_IDEAS,
    },
    { fit: PageFit.BLEED, html: bookPageDocument(coverSheet(assets)), page: BookPage.COVER },
    {
      fit: PageFit.FRAMED,
      html: bookPageDocument(offerDrawingSheet(assets)),
      page: BookPage.DRAWING,
    },
    { fit: PageFit.FRAMED, html: numberedPageDocument(assets, analyses), page: BookPage.NUMBERED },
  ];
}

function installSiteFiles(): void {
  const assetsFolder = join(repositoryFolder, 'src', 'assets');
  for (const [folder, name] of [
    [charactersFolder, 'characters'],
    [gameFolder, 'game'],
    [pagesFolder, 'pages'],
    [samplesFolder, 'samples'],
  ] as const) {
    const target = join(assetsFolder, name);
    rmSync(target, { force: true, recursive: true });
    cpSync(folder, target, { recursive: true });
  }
  cpSync(join(outputFolder, 'pinte-por-numero.pdf'), join(repositoryFolder, NUMBERED_BOOK_FILE));
}

function logStep(step: string, startedAt: number): void {
  const seconds = ((performance.now() - startedAt) / MILLISECONDS_IN_SECOND).toFixed(1);
  process.stdout.write(`${step} done after ${seconds} s\n`);
}

async function printBooks(
  assets: BookAssets,
  analyses: ReadonlyArray<DrawingAnalysis>,
  workFolder: string,
): Promise<void> {
  await printDocuments(
    [
      {
        html: bookDocument(assets),
        name: 'biblia-colorida',
        pdfPath: join(outputFolder, 'biblia-colorida.pdf'),
      },
      {
        html: numberedBookDocument(assets, analyses),
        name: 'pinte-por-numero',
        pdfPath: join(outputFolder, 'pinte-por-numero.pdf'),
      },
    ],
    workFolder,
  );
}

function samplePageDocuments(): ReadonlyArray<SamplePageDocument> {
  return samplePages.flatMap(({ image }) =>
    [image, colorVariant(image)].map((variant) => ({
      html: storyPageDocument(image, variant),
      name: variant,
    })),
  );
}

function storyPageDocument(storyId: string, variant: string): string {
  const index = stories.findIndex(({ id }) => id === storyId);
  const story = stories[index];
  if (story == null) {
    throw new MissingDrawingError(storyId);
  }
  const page = storyPageHtml({ artFolder }, { number: index + 1, story, variant });
  return bookPageDocument(`<section class="sheet story-page">${page}</section>`);
}

function storyPictureDocuments(): ReadonlyArray<SamplePageDocument> {
  return Object.values(StoryPicture).map((storyId) => ({
    html: storyPageDocument(storyId, colorVariant(storyId)),
    name: storyId,
  }));
}

await buildBook();
