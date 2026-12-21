import { ageRangesInYears } from '#source/age-ranges';
import { copy, metaDescription } from '#source/copy';
import { ebook } from '#source/ebook';
import { prices } from '#source/prices';

const CENTS_PER_REAL_COUNT = 100;
const PRICE_DECIMAL_PLACES_COUNT = 2;

export function productStructuredData({ imageUrl, pageUrl }: ProductPage): string {
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    brand: { '@type': 'Brand', name: copy.text.ebookTitle },
    description: metaDescription(ageRangesInYears.book.minimum, ageRangesInYears.book.maximum),
    image: imageUrl,
    name: copy.text.ebookTitle,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'BR',
        merchantReturnDays: ebook.guaranteeInDays,
        returnFees: 'https://schema.org/FreeReturn',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      },
      price: (prices.bookInCents / CENTS_PER_REAL_COUNT).toFixed(PRICE_DECIMAL_PLACES_COUNT),
      priceCurrency: 'BRL',
      url: pageUrl,
    },
  };
  return JSON.stringify(product).replaceAll('<', String.raw`<`);
}

type ProductPage = { imageUrl: string; pageUrl: string };
