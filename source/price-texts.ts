import { pricePerPage } from '#source/copy';
import { prices } from '#source/prices';

const CENTS_PER_REAL_COUNT = 100;
const priceFormat = new Intl.NumberFormat('pt-BR', { currency: 'BRL', style: 'currency' });
export const bookPriceText = formattedPrice(prices.bookInCents);
export const classKitPriceText = formattedPrice(prices.classKitInCents);
export const perStoryText = pricePerPage(formattedPrice(prices.perStoryInCents));

export function formattedPrice(priceInCents: number): string {
  return priceFormat.format(priceInCents / CENTS_PER_REAL_COUNT).replaceAll(' ', ' ');
}
