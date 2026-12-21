import { expect, test } from 'vitest';
import { CHECKOUT_URL } from '#source/checkout-link';
import { checkoutPriceInCents, checkoutProblems } from '#source/checkout-price';
import { prices } from '#source/prices';

const FOUND_STATUS_NUMBER = 200;
const OTHER_PRICE_IN_CENTS = 2490;

function checkoutPage(priceInCents: number): string {
  const code = CHECKOUT_URL.split('/').at(-1) ?? '';
  return `x("${code}","Bíblia Colorida: livro",${String(priceInCents)},"#247ef3")`;
}

test('the price of the checkout page is read in cents', () => {
  expect(checkoutPriceInCents(checkoutPage(prices.bookInCents))).toBe(prices.bookInCents);
  expect(checkoutPriceInCents('<p>1990</p>')).toBeNull();
});

test('the checkout has to charge what the site shows', () => {
  const rightAnswer = { status: FOUND_STATUS_NUMBER, text: checkoutPage(prices.bookInCents) };
  expect(checkoutProblems(rightAnswer)).toEqual([]);
  const wrongAnswer = { status: FOUND_STATUS_NUMBER, text: checkoutPage(OTHER_PRICE_IN_CENTS) };
  expect(checkoutProblems(wrongAnswer)).toEqual([
    'The site shows R$ 19,90 and the checkout charges R$ 24,90. Change the price on the checkout platform',
  ]);
});

test('a checkout page that does not answer or hides its price is a problem', () => {
  expect(checkoutProblems({ status: 404, text: '' })).toEqual(['The checkout page answers 404']);
  expect(checkoutProblems({ status: FOUND_STATUS_NUMBER, text: '' })).toEqual([
    'The price of the checkout page could not be read',
  ]);
});
