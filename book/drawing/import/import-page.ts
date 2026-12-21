import { join } from 'node:path';
import { bookPaths } from '#drawing/book-paths';
import { artPlacement } from '#drawing/import/art-placement';
import { drawingBox } from '#drawing/import/drawing-box';
import { grayPage } from '#drawing/import/gray-page';
import { importedColorArt, importedLineArt } from '#drawing/import/imported-art';
import { provisionalFill } from '#drawing/import/provisional-fill';
import { tracedLines } from '#drawing/import/traced-lines';
import { savePage } from '#drawing/kit/save-drawing';

export async function importPage(name: string): Promise<void> {
  const page = await grayPage(join(bookPaths.originals, `${name}.png`));
  const box = drawingBox(page, name);
  const lines = tracedLines(page, box, name);
  const placement = artPlacement(box);
  const line = importedLineArt(lines, placement);
  const fill = await provisionalFill(line, placement);
  savePage(bookPaths.art, name, { color: importedColorArt(lines, placement, fill), line });
}
