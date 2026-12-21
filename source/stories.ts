import type { Story } from '#source/story';
import { bibleBooks } from '#source/bible-books';
import { storyCopy, verseReference } from '#source/copy';
import { newTestamentStories } from '#source/new-testament-stories';
import { oldTestamentStories } from '#source/old-testament-stories';
import { Testament } from '#source/story';

export const testamentNames = {
  [Testament.NEW]: storyCopy.text.newTestament,
  [Testament.OLD]: storyCopy.text.oldTestament,
} as const satisfies Record<Testament, string>;
export const stories = [oldTestamentStories, newTestamentStories].flat();

export function storyReference({ book, chapterNumber, verseNumber }: Story): string {
  const { name, ordinal } = bibleBooks[book];
  return verseReference({ bookName: name, bookOrdinal: ordinal, chapterNumber, verseNumber });
}

export function testamentStoryCount(testament: Testament): number {
  return stories.filter((story) => story.testament === testament).length;
}
