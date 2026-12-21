import { readdirSync } from 'node:fs';
import { bookPaths } from '#drawing/book-paths';
import { importPage } from '#drawing/import/import-page';
import { scriptArguments } from '#drawing/kit/command-line';

const PICTURE_EXTENSION = '.png';

const requestedNames = scriptArguments();
const names =
  requestedNames.length > 0
    ? requestedNames
    : readdirSync(bookPaths.originals)
        .filter((file) => file.endsWith(PICTURE_EXTENSION))
        .map((file) => file.slice(0, -PICTURE_EXTENSION.length));
for (const name of names) {
  await importPage(name);
  process.stdout.write(`${name}\n`);
}
