import { expect, test } from 'vitest';
import {
  ageNote,
  bookClosingHelp,
  bookCopy,
  bookGameHelp,
  bookHelp,
  bookHowToIntro,
  bookHowToLevelDetailed,
  bookHowToLevelSimple,
  bookHowToPrintPaper,
  bumpPrice,
  classKitCardsCount,
  classKitContents,
  copy,
  coverLead,
  faqAgeAnswer,
  faqGuaranteeAnswer,
  faqPrintAnswer,
  footerSignature,
  gameColorCount,
  gameColorNameLabel,
  gameDoneSummary,
  gamePreviewText,
  gameProgressText,
  gameToastWrongColor,
  guaranteeNote,
  heroBookLabel,
  includedPages,
  includedTestaments,
  metaDescription,
  minimumAgeNote,
  numberedBookLead,
  numberedBookStepOrder,
  paymentSummary,
  pricePerPage,
  previewsText,
  privacyUpdated,
  sampleNote,
  samplesMoreCount,
  shareMessage,
  storyCopy,
  storyNumber,
  verseReference,
  viewSlide,
  zoomPageLabel,
} from '#source/copy';

const DRAWING_COUNT = 48;
const MANY_COUNT = 2;
const SAMPLE_COUNT = 3;
const SAMPLE_NUMBER = 37;
const SAMPLE_TEXT = 'sample text';
const SINGLE_COUNT = 1;
const UPDATE_DAY = new Date('2026-12-20T12:00:00-03:00');
const countTexts = [
  (count: number) => ageNote(count, count),
  bookHowToIntro,
  (count: number) => bookHowToLevelDetailed(count, count),
  (count: number) => bookHowToLevelSimple(count, count),
  classKitCardsCount,
  classKitContents,
  coverLead,
  (count: number) => faqAgeAnswer(count, count),
  faqGuaranteeAnswer,
  gameColorCount,
  gameDoneSummary,
  gamePreviewText,
  guaranteeNote,
  heroBookLabel,
  includedPages,
  (count: number) => metaDescription(count, count),
  minimumAgeNote,
  numberedBookLead,
  paymentSummary,
  (count: number) => previewsText(count, count),
  (count: number) => sampleNote(SINGLE_COUNT, count),
] as const;
const numberTexts = [
  bookHowToPrintPaper,
  faqPrintAnswer,
  footerSignature,
  (number: number) => gameColorNameLabel(number, SAMPLE_TEXT),
  gameProgressText,
  gameToastWrongColor,
  (number: number) => includedTestaments(number, number),
  numberedBookStepOrder,
  samplesMoreCount,
  (number: number) => storyNumber(SAMPLE_TEXT, number),
] as const;
const valueTexts = [
  bookClosingHelp,
  bookGameHelp,
  bookHelp,
  bumpPrice,
  pricePerPage,
  shareMessage,
  viewSlide,
  zoomPageLabel,
] as const;

test('copy text has no placeholders left for values', () => {
  const texts = [
    Object.values(copy.text),
    Object.values(bookCopy.text),
    Object.values(storyCopy.text),
  ].flat();
  expect(texts.every((text) => text.trim().length > 0)).toBe(true);
  expect(texts.filter((text) => /\{\w+\}/u.test(text))).toEqual([]);
});

test('copy functions put their values into the text', () => {
  expect(coverLead(DRAWING_COUNT)).toContain(String(DRAWING_COUNT));
  expect(sampleNote(SAMPLE_COUNT, DRAWING_COUNT)).toMatch(/\b3\b.*\b48\b/u);
});

test('copy functions change their words for a single count', () => {
  for (const countText of countTexts) {
    const manyText = countText(MANY_COUNT).replaceAll(String(MANY_COUNT), String(SINGLE_COUNT));
    expect(countText(SINGLE_COUNT)).toContain(String(SINGLE_COUNT));
    expect(countText(SINGLE_COUNT)).not.toBe(manyText);
  }
});

test('copy functions write every number and text they take', () => {
  for (const numberText of numberTexts) {
    expect(numberText(SAMPLE_NUMBER)).toContain(String(SAMPLE_NUMBER));
  }
  for (const valueText of valueTexts) {
    expect(valueText(SAMPLE_TEXT)).toContain(SAMPLE_TEXT);
  }
  expect(privacyUpdated(UPDATE_DAY)).toContain(String(UPDATE_DAY.getFullYear()));
});

test('a verse reference names the book, the chapter, and the verse when it has one', () => {
  expect(
    verseReference({ bookName: SAMPLE_TEXT, bookOrdinal: null, chapterNumber: 7, verseNumber: 9 }),
  ).toBe(`${SAMPLE_TEXT} 7:9`);
  expect(
    verseReference({ bookName: SAMPLE_TEXT, bookOrdinal: 1, chapterNumber: 17, verseNumber: null }),
  ).toBe(`1 ${SAMPLE_TEXT} 17`);
});
