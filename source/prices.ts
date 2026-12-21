import { stories } from '#source/stories';

const BOOK_PRICE_IN_CENTS = 1990;
const CLASS_KIT_PRICE_IN_CENTS = 1290;

export const prices = {
  bookInCents: BOOK_PRICE_IN_CENTS,
  classKitInCents: CLASS_KIT_PRICE_IN_CENTS,
  perStoryInCents: Math.round(BOOK_PRICE_IN_CENTS / stories.length),
} as const;
