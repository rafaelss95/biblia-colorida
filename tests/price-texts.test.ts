import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { pricePerPage } from '#source/copy';
import {
  bookPriceText,
  classKitPriceText,
  formattedPrice,
  perStoryText,
} from '#source/price-texts';
import { prices } from '#source/prices';
import { repositoryRoot } from '#tests/repository-root';

const BOOK_PRICE_TEXT_PATTERN = /\bbookPriceText\b/u;
const PRICE_FILE = 'src/components/Price.astro';
const STYLED_FILE_PATTERN = /\.(?:astro|css)$/u;

test('every shown price comes from the price in cents', () => {
  expect(bookPriceText).toBe(formattedPrice(prices.bookInCents));
  expect(classKitPriceText).toBe(formattedPrice(prices.classKitInCents));
  expect(bookPriceText).toMatch(/^R\$ \d+,\d{2}$/u);
});

test('the price per story writes the cents of one story', () => {
  expect(perStoryText).toBe(pricePerPage(formattedPrice(prices.perStoryInCents)));
});

function styledFiles(): ReadonlyArray<string> {
  return execFileSync('git', ['ls-files', 'src'], { cwd: repositoryRoot(), encoding: 'utf8' })
    .split('\n')
    .filter((path) => STYLED_FILE_PATTERN.test(path));
}

test('only the Price component shows the price of the book', () => {
  const owners = styledFiles().filter((path) =>
    BOOK_PRICE_TEXT_PATTERN.test(readFileSync(`${repositoryRoot()}/${path}`, 'utf8')),
  );
  expect(owners.filter((path) => path !== PRICE_FILE)).toEqual([]);
});
