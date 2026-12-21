import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  attendanceSheet,
  classKitCoverSheet,
  guideSheet,
  licenseSheet,
  verseCardSheets,
} from '#build/class-kit-sheets';
import { htmlDocument, styleSheet } from '#build/html-document';
import { printDocuments } from '#build/pdf-printer';
import { certificateSheet } from '#build/shared-sheets';
import { bookCopy } from '#source/copy';
import { DeliveredProduct, saveDeliveredDigests } from '#source/delivered-files';

const bookFolder = join(import.meta.dirname, '..');
const outputFolder = join(bookFolder, 'out');

async function buildClassKit(): Promise<void> {
  const workFolder = mkdtempSync(join(tmpdir(), 'biblia-colorida-class-kit-'));
  const assets = {
    artFolder: join(bookFolder, 'art'),
    solvedFolder: join(workFolder, 'solved'),
    thumbnailFolder: join(workFolder, 'thumbnails'),
  };
  mkdirSync(outputFolder, { recursive: true });
  try {
    const html = htmlDocument({
      body: [
        classKitCoverSheet(assets),
        licenseSheet(assets),
        guideSheet(assets),
        verseCardSheets(assets),
        attendanceSheet(assets),
        certificateSheet(assets),
      ].join(''),
      styles: [styleSheet('book.css'), styleSheet('class-kit.css')],
      title: bookCopy.text.classKitName,
    });
    await printDocuments(
      [{ html, name: 'kit-turma', pdfPath: join(outputFolder, 'kit-turma-ebd-catequese.pdf') }],
      workFolder,
    );
    saveDeliveredDigests(join(bookFolder, '..'), DeliveredProduct.CLASS_KIT);
  } finally {
    rmSync(workFolder, { force: true, recursive: true });
  }
}

await buildClassKit();
