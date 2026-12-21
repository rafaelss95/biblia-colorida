import { expect, test } from 'vitest';
import { prices } from '#source/prices';
import { stories } from '#source/stories';

const BOOK_PRICE_IN_CENTS = 1990;
const CLASS_KIT_PRICE_IN_CENTS = 1290;
const PER_STORY_IN_CENTS = 41;

test('the book and the class kit keep the prices of the checkout', () => {
  expect(prices.bookInCents).toBe(BOOK_PRICE_IN_CENTS);
  expect(prices.classKitInCents).toBe(CLASS_KIT_PRICE_IN_CENTS);
});

test('the price per story divides the book by its stories', () => {
  expect(prices.perStoryInCents).toBe(Math.round(BOOK_PRICE_IN_CENTS / stories.length));
  expect(prices.perStoryInCents).toBe(PER_STORY_IN_CENTS);
});
