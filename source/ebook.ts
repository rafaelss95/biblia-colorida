import { copy, storyCopy } from '#source/copy';

export enum SamplePage {
  DAVID_GOLIATH = 'david-goliath',
  JESUS_BIRTH = 'jesus-birth',
  NOAHS_ARK = 'noahs-ark',
}

export enum BookPage {
  CERTIFICATE = 'certificate',
  COLOR_IDEAS = 'color-ideas',
  COVER = 'cover',
  DRAWING = 'drawing',
  NUMBERED = 'numbered',
}

export enum PageImage {
  CREATION_COLOR = 'creation-color',
  LOST_SHEEP_COLOR = 'lost-sheep-color',
  NOAHS_ARK_COLOR = 'noahs-ark-color',
  WOLF_AND_LAMB = 'wolf-and-lamb',
}

export enum StoryPicture {
  JESUS_CHILDREN = 'jesus-children',
  LOST_SHEEP = 'lost-sheep',
}

export const OFFER_DRAWING = 'lost-sheep';
export const coverPages = {
  center: PageImage.NOAHS_ARK_COLOR,
  left: PageImage.CREATION_COLOR,
  right: PageImage.WOLF_AND_LAMB,
} as const satisfies CoverPages;
export const samplePages = [
  { image: SamplePage.NOAHS_ARK, title: storyCopy.text.noahsArkTitle },
  { image: SamplePage.JESUS_BIRTH, title: storyCopy.text.jesusBirthTitle },
  { image: SamplePage.DAVID_GOLIATH, title: storyCopy.text.davidGoliathTitle },
] as const satisfies ReadonlyArray<SamplePageEntry>;

export const ebook: Ebook = {
  guaranteeInDays: 7,
  paymentMethods: copy.text.paymentMethods,
  supportEmail: 'contato@natalcolorido.com.br',
};

export type CoverPages = { center: PageImage; left: PageImage; right: PageImage };

export type Ebook = { guaranteeInDays: number; paymentMethods: string; supportEmail: string };

export type SamplePageEntry = { image: SamplePage; title: string };
