import { bookPaths } from '#drawing/book-paths';
import { scriptArguments } from '#drawing/kit/command-line';
import { savePage } from '#drawing/kit/save-drawing';
import { bookPages } from '#drawing/pages';
import { UnknownPageError } from '#source/errors/unknown-page-error';

const requestedNames = new Set(scriptArguments());
const pages = bookPages.filter(({ name }) => requestedNames.size === 0 || requestedNames.has(name));
const unknownNames = [...requestedNames].filter(
  (name) => !bookPages.some((page) => page.name === name),
);
if (unknownNames.length > 0) {
  throw new UnknownPageError(unknownNames);
}
for (const page of pages) {
  savePage(bookPaths.art, page.name, page.render());
  process.stdout.write(`${page.name}\n`);
}
