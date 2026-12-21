import { expect, test } from 'vitest';
import { storyCopy } from '#source/copy';
import { stories, storyReference, testamentStoryCount } from '#source/stories';
import { Testament } from '#source/story';

test('the book tells as many stories from each testament', () => {
  expect(testamentStoryCount(Testament.OLD)).toBe(testamentStoryCount(Testament.NEW));
  expect(testamentStoryCount(Testament.OLD) + testamentStoryCount(Testament.NEW)).toBe(
    stories.length,
  );
});

test('the Old Testament comes first and every story has its own scene', () => {
  const firstNewIndex = stories.findIndex(({ testament }) => testament === Testament.NEW);
  expect(stories.slice(firstNewIndex).every(({ testament }) => testament === Testament.NEW)).toBe(
    true,
  );
  expect(new Set(stories.map(({ id }) => id)).size).toBe(stories.length);
});

test('a reference names the book, the chapter, and the verse when the story has one', () => {
  const references = Object.fromEntries(stories.map((story) => [story.id, storyReference(story)]));
  expect(references).toMatchObject({
    creation: `${storyCopy.text.bookGenesis} 1:1`,
    'daniel-lions': `${storyCopy.text.bookDaniel} 6`,
    'samuel-listens': `1 ${storyCopy.text.bookSamuel} 3:10`,
  });
});
