import { storyCopy } from '#source/copy';

export enum BibleBook {
  ACTS = 'acts',
  DANIEL = 'daniel',
  DEUTERONOMY = 'deuteronomy',
  ESTHER = 'esther',
  EXODUS = 'exodus',
  FIRST_KINGS = 'first-kings',
  FIRST_SAMUEL = 'first-samuel',
  GENESIS = 'genesis',
  ISAIAH = 'isaiah',
  JOHN = 'john',
  JONAH = 'jonah',
  JOSHUA = 'joshua',
  LUKE = 'luke',
  MARK = 'mark',
  MATTHEW = 'matthew',
  PSALMS = 'psalms',
  RUTH = 'ruth',
}

const FIRST_BOOK_NUMBER = 1;

export const bibleBooks = {
  [BibleBook.ACTS]: { name: storyCopy.text.bookActs, ordinal: null },
  [BibleBook.DANIEL]: { name: storyCopy.text.bookDaniel, ordinal: null },
  [BibleBook.DEUTERONOMY]: { name: storyCopy.text.bookDeuteronomy, ordinal: null },
  [BibleBook.ESTHER]: { name: storyCopy.text.bookEsther, ordinal: null },
  [BibleBook.EXODUS]: { name: storyCopy.text.bookExodus, ordinal: null },
  [BibleBook.FIRST_KINGS]: { name: storyCopy.text.bookKings, ordinal: FIRST_BOOK_NUMBER },
  [BibleBook.FIRST_SAMUEL]: { name: storyCopy.text.bookSamuel, ordinal: FIRST_BOOK_NUMBER },
  [BibleBook.GENESIS]: { name: storyCopy.text.bookGenesis, ordinal: null },
  [BibleBook.ISAIAH]: { name: storyCopy.text.bookIsaiah, ordinal: null },
  [BibleBook.JOHN]: { name: storyCopy.text.bookJohn, ordinal: null },
  [BibleBook.JONAH]: { name: storyCopy.text.bookJonah, ordinal: null },
  [BibleBook.JOSHUA]: { name: storyCopy.text.bookJoshua, ordinal: null },
  [BibleBook.LUKE]: { name: storyCopy.text.bookLuke, ordinal: null },
  [BibleBook.MARK]: { name: storyCopy.text.bookMark, ordinal: null },
  [BibleBook.MATTHEW]: { name: storyCopy.text.bookMatthew, ordinal: null },
  [BibleBook.PSALMS]: { name: storyCopy.text.bookPsalms, ordinal: null },
  [BibleBook.RUTH]: { name: storyCopy.text.bookRuth, ordinal: null },
} as const satisfies Record<BibleBook, BookName>;

export type BookName = { name: string; ordinal: number | null };
