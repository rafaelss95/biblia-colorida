import type { ImageMetadata } from 'astro';
import creationColor from '#assets/pages/creation-color.webp';
import jesusChildrenPage from '#assets/pages/jesus-children-page.webp';
import lostSheepColor from '#assets/pages/lost-sheep-color.webp';
import lostSheepPage from '#assets/pages/lost-sheep-page.webp';
import noahsArkColor from '#assets/pages/noahs-ark-color.webp';
import wolfAndLambLine from '#assets/pages/wolf-and-lamb.webp';
import certificateSample from '#assets/samples/certificate.webp';
import colorIdeasSample from '#assets/samples/color-ideas.webp';
import coverSample from '#assets/samples/cover.webp';
import davidGoliathColorSample from '#assets/samples/david-goliath-color.webp';
import davidGoliathLineSample from '#assets/samples/david-goliath.webp';
import drawingSample from '#assets/samples/drawing.webp';
import jesusBirthColorSample from '#assets/samples/jesus-birth-color.webp';
import jesusBirthLineSample from '#assets/samples/jesus-birth.webp';
import noahsArkColorSample from '#assets/samples/noahs-ark-color.webp';
import noahsArkLineSample from '#assets/samples/noahs-ark.webp';
import numberedSample from '#assets/samples/numbered.webp';
import { BookPage, PageImage, SamplePage, StoryPicture } from '#source/ebook';

export const bookPageImages: Readonly<Record<BookPage, ImageMetadata>> = {
  [BookPage.CERTIFICATE]: certificateSample,
  [BookPage.COLOR_IDEAS]: colorIdeasSample,
  [BookPage.COVER]: coverSample,
  [BookPage.DRAWING]: drawingSample,
  [BookPage.NUMBERED]: numberedSample,
};
export const pageImages: Readonly<Record<PageImage, ImageMetadata>> = {
  [PageImage.CREATION_COLOR]: creationColor,
  [PageImage.LOST_SHEEP_COLOR]: lostSheepColor,
  [PageImage.NOAHS_ARK_COLOR]: noahsArkColor,
  [PageImage.WOLF_AND_LAMB]: wolfAndLambLine,
};
export const sampleImages: Readonly<Record<SamplePage, PageImageSet>> = {
  [SamplePage.DAVID_GOLIATH]: { color: davidGoliathColorSample, line: davidGoliathLineSample },
  [SamplePage.JESUS_BIRTH]: { color: jesusBirthColorSample, line: jesusBirthLineSample },
  [SamplePage.NOAHS_ARK]: { color: noahsArkColorSample, line: noahsArkLineSample },
};
export const storyPictures: Readonly<Record<StoryPicture, ImageMetadata>> = {
  [StoryPicture.JESUS_CHILDREN]: jesusChildrenPage,
  [StoryPicture.LOST_SHEEP]: lostSheepPage,
};

export type PageImageSet = { color: ImageMetadata; line: ImageMetadata };
