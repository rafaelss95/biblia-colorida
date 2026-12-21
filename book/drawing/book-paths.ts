import { join } from 'node:path';

const bookFolder = join(import.meta.dirname, '..');
export const bookPaths = { art: join(bookFolder, 'art'), book: bookFolder } as const;
