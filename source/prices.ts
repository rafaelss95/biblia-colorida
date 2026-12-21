import { stories } from '#source/stories';

const BOOK_PRICE_IN_CENTS = 1990;
export const prices = {
  bookInCents: BOOK_PRICE_IN_CENTS,
  classKitInCents: 1290,
  perStoryInCents: Math.round(BOOK_PRICE_IN_CENTS / stories.length),
} as const;
