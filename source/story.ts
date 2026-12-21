import type { BibleBook } from '#source/bible-books';
import type { DrawingLevel } from '#source/drawing-level';

export enum Testament {
  NEW = 'new',
  OLD = 'old',
}

export type Story = {
  book: BibleBook;
  chapterNumber: number;
  id: string;
  level: DrawingLevel;
  question: string;
  testament: Testament;
  title: string;
  verse: string;
  verseNumber: number | null;
};
