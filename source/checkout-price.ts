import { CHECKOUT_URL } from '#source/checkout-link';
import { formattedPrice } from '#source/price-texts';
import { prices } from '#source/prices';

const CODE_PATTERN = /\/(?<code>\w+)$/u;
const SUCCESS_STATUS_NUMBER = 200;

export function checkoutPriceInCents(html: string): number | null {
  const code = CODE_PATTERN.exec(CHECKOUT_URL)?.groups?.code ?? '';
  const [, cents] = new RegExp(`"${code}","[^"]*",(\\d+),`, 'u').exec(html) ?? [];
  return cents == null ? null : Number(cents);
}

export function checkoutProblems(answer: CheckoutAnswer): ReadonlyArray<string> {
  if (answer.status !== SUCCESS_STATUS_NUMBER) {
    return [`The checkout page answers ${String(answer.status)}`];
  }
  const checkoutPrice = checkoutPriceInCents(answer.text);
  if (checkoutPrice == null) {
    return ['The price of the checkout page could not be read'];
  }
  return checkoutPrice === prices.bookInCents
    ? []
    : [
        `The site shows ${formattedPrice(prices.bookInCents)} and the checkout charges ${formattedPrice(checkoutPrice)}. Change the price on the checkout platform`,
      ];
}

export type CheckoutAnswer = { status: number; text: string };
