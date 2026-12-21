import { readdirSync } from 'node:fs';
import { bookPaths } from '#drawing/book-paths';
import { importPage } from '#drawing/import/import-page';
import { scriptArguments } from '#drawing/kit/command-line';

const PICTURE_EXTENSION = '.png';
const requestedNames = scriptArguments();
const names = requestedNames.length > 0 ? requestedNames : originalNames();
for (const name of names) {
  await importPage(name);
  process.stdout.write(`${name}\n`);
}

function originalNames(): ReadonlyArray<string> {
  const found: string[] = [];
  for (const file of readdirSync(bookPaths.originals)) {
    if (!file.endsWith(PICTURE_EXTENSION)) {
      continue;
    }
    found.push(file.slice(0, -PICTURE_EXTENSION.length));
  }
  return found;
}
