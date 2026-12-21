import { join } from 'node:path';

const bookFolder = join(import.meta.dirname, '..');
export const bookPaths = {
  art: join(bookFolder, 'art'),
  book: bookFolder,
  coloredOriginals: join(bookFolder, 'originals', 'colored-pages'),
  originals: join(bookFolder, 'originals', 'pages'),
} as const;
