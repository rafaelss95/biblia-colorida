import { expect, test } from 'vitest';
import { copy } from '#source/copy';
import { jsonValue, valueAt } from '#source/json-values';
import { productStructuredData } from '#source/structured-data';

const page = {
  imageUrl: 'https://biblia-colorida.espacocriativo.workers.dev/share-image.jpg',
  pageUrl: 'https://biblia-colorida.espacocriativo.workers.dev/',
};

test('the product carries its one price, the currency, and the return window', () => {
  expect(jsonValue(productStructuredData(page))).toMatchObject({
    name: copy.text.ebookTitle,
    offers: {
      hasMerchantReturnPolicy: { merchantReturnDays: 7 },
      price: '19.90',
      priceCurrency: 'BRL',
      url: page.pageUrl,
    },
  });
  const offers = valueAt(jsonValue(productStructuredData(page)), ['offers']);
  expect(offers).not.toHaveProperty('priceValidUntil');
});

test('the data can sit inside a script tag', () => {
  expect(productStructuredData(page)).not.toContain('<');
});
