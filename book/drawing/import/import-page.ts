import { join } from 'node:path';
import { bookPaths } from '#drawing/book-paths';
import { artPlacement } from '#drawing/import/art-placement';
import { drawingBox } from '#drawing/import/drawing-box';
import { encodeFill, fillRegions, paintRegions } from '#drawing/import/fill-regions';
import { grayPage } from '#drawing/import/gray-page';
import { importedColorArt, importedLineArt } from '#drawing/import/imported-art';
import { provisionalColors } from '#drawing/import/provisional-fill';
import { referenceFill, referencePicture } from '#drawing/import/reference-fill';
import { tracedLines } from '#drawing/import/traced-lines';
import { savePage } from '#drawing/kit/save-drawing';

const PICTURE_EXTENSION = '.png';

export async function importPage(name: string): Promise<void> {
  const page = await grayPage(join(bookPaths.originals, `${name}${PICTURE_EXTENSION}`));
  const box = drawingBox(page, name);
  const lines = tracedLines(page, box, name);
  const placement = artPlacement(box);
  const line = importedLineArt(lines, placement);
  const regions = await fillRegions(line, placement);
  const reference = await referencePicture(
    join(bookPaths.coloredOriginals, `${name}${PICTURE_EXTENSION}`),
  );
  const pixels =
    reference == null
      ? paintRegions(regions, provisionalColors(regions))
      : referenceFill(regions, reference, { box, page, placement });
  const fill = await encodeFill(regions.grid, pixels);
  savePage(bookPaths.art, name, { color: importedColorArt(lines, placement, fill), line });
}
