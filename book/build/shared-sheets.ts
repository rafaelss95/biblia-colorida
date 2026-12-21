import type { BookAssets } from '#build/book-assets';
import { artUrl, colorVariant, thumbnailUrl } from '#build/book-assets';
import { copyHtml, escapeHtml, strongHtml } from '#build/html-text';
import { levelStarsHtml } from '#build/level-stars';
import { logoHtml } from '#build/logo';
import { siteInviteHtml } from '#build/site-invite';
import { bookClosingHelp, bookCopy } from '#source/copy';
import { ebook } from '#source/ebook';
import { gameDrawings } from '#source/game-drawings';
import { PrintedSource } from '#source/printed-link';
import { starPath } from '#source/star-path';

const COVER_STAR_INNER_RATIO = 0.42;
const INDEX_PAGE_DRAWING_COUNT = 24;
const BONUS_VIEW_BOX = '0 0 720 1018';
export const DRAWING_VIEW_BOX = '0 0 720 900';
export const bookCoverStars = [
  { column: 180, radius: 2.4, row: 22 },
  { column: 160, radius: 3.2, row: 90 },
  { column: 30, radius: 2.2, row: 120 },
  { column: 190, radius: 2.6, row: 150 },
  { column: 14, radius: 3, row: 200 },
  { column: 100, radius: 2, row: 12 },
  { column: 120, radius: 1.8, row: 140 },
] as const;
const certificateTexts = [
  {
    className: 'overlay-certificate',
    column: 360,
    isCentered: true,
    row: 420,
    text: bookCopy.text.bookCertificateTitleFirstLine,
  },
  {
    className: 'overlay-certificate',
    column: 360,
    isCentered: true,
    row: 474,
    text: bookCopy.text.bookCertificateTitleSecondLine,
  },
  {
    className: 'overlay-subtitle',
    column: 360,
    isCentered: true,
    row: 540,
    text: bookCopy.text.bookCertificateDedication,
  },
  {
    className: 'overlay-subtitle',
    column: 360,
    isCentered: true,
    row: 652,
    text: bookCopy.text.bookCertificateReasonFirstLine,
  },
  {
    className: 'overlay-subtitle',
    column: 360,
    isCentered: true,
    row: 686,
    text: bookCopy.text.bookCertificateReasonSecondLine,
  },
  {
    className: 'overlay-label',
    column: 215,
    isCentered: true,
    row: 872,
    text: bookCopy.text.bookCertificateDate,
  },
  {
    className: 'overlay-label',
    column: 505,
    isCentered: true,
    row: 872,
    text: bookCopy.text.bookCertificateSignature,
  },
] as const;
const ownerTexts = [
  {
    className: 'overlay-banner',
    column: 360,
    isCentered: true,
    row: 342,
    text: bookCopy.text.bookOwnerBanner,
  },
  {
    className: 'overlay-label',
    column: 230,
    isCentered: false,
    row: 640,
    text: bookCopy.text.bookOwnerAge,
  },
] as const;

export function certificateSheet(assets: BookAssets): string {
  return bonusSheet(
    artUrl(assets, 'bonus-certificate'),
    certificateTexts.map((text) => overlayText(text)),
  );
}

export function liliSheet(assets: BookAssets): string {
  const bookLiliTitleHtml = escapeHtml(bookCopy.text.bookLiliTitle);
  const bookLiliTextHtml = escapeHtml(bookCopy.text.bookLiliText);
  return `<section class="sheet text-sheet lili-sheet"><h2 class="page-heading center">${bookLiliTitleHtml}</h2><img alt="" class="lili-art" src="${artUrl(assets, 'lili')}"><p class="intro center">${bookLiliTextHtml}</p></section>`;
}

export function closingSheet(assets: BookAssets): string {
  const bookClosingTitleHtml = escapeHtml(bookCopy.text.bookClosingTitle);
  const bookClosingTextHtml = escapeHtml(bookCopy.text.bookClosingText);
  const bookClosingHelpHtml = copyHtml(bookClosingHelp, strongHtml(ebook.supportEmail));
  const bookNameHtml = logoHtml(bookCopy.text.bookName);
  const invite = siteInviteHtml({
    lead: bookCopy.text.bookClosingInviteLead,
    source: PrintedSource.BOOK,
    text: bookCopy.text.bookClosingInviteText,
  });
  return `<section class="sheet text-sheet closing"><img alt="" class="closing-art" src="${artUrl(assets, colorVariant('jesus-children'))}"><h2 class="page-heading center">${bookClosingTitleHtml}</h2><p class="intro center">${bookClosingTextHtml}</p><p class="help center">${bookClosingHelpHtml}</p>${invite}<p class="closing-brand">${bookNameHtml}</p></section>`;
}

export function coverStarsSvg(stars: ReadonlyArray<CoverStar>): string {
  return `<svg class="cover-stars" viewBox="0 0 210 297" xmlns="http://www.w3.org/2000/svg">${starShapesSvg(stars, 'cover-star')}<ellipse class="cover-hill" cx="105" cy="330" rx="190" ry="90"/></svg>`;
}

export function indexSheets(assets: BookAssets): string {
  const sheets: string[] = [];
  for (let start = 0; start < gameDrawings.length; start += INDEX_PAGE_DRAWING_COUNT) {
    const cells = gameDrawings
      .slice(start, start + INDEX_PAGE_DRAWING_COUNT)
      .map(
        ({ id, level, title }, offset) =>
          `<div class="thumb"><img alt="" src="${thumbnailUrl(assets, id)}"><p><span class="drawing-number">${String(start + offset + 1)}</span>${escapeHtml(title)} ${levelStarsHtml(level, 'level-stars')}</p></div>`,
      );
    const heading =
      start === 0 ? bookCopy.text.bookIndexTitle : bookCopy.text.bookIndexContinuedTitle;
    sheets.push(
      `<section class="sheet text-sheet"><h2 class="page-heading">${escapeHtml(heading)}</h2><div class="thumb-grid">${cells.join('')}</div></section>`,
    );
  }
  return sheets.join('');
}

export function ownerSheet(assets: BookAssets): string {
  return bonusSheet(
    artUrl(assets, 'bonus-owner'),
    ownerTexts.map((text) => overlayText(text)),
  );
}

export function starShapesSvg(stars: ReadonlyArray<CoverStar>, className: string): string {
  return stars
    .map(
      ({ column, radius, row }) =>
        `<path class="${className}" d="${starPath(column, row, radius, radius * COVER_STAR_INNER_RATIO)}"/>`,
    )
    .join('');
}

function bonusSheet(artSource: string, texts: ReadonlyArray<string>): string {
  return `<section class="sheet"><img alt="" class="full-art" src="${artSource}"><svg class="overlay" viewBox="${BONUS_VIEW_BOX}" xmlns="http://www.w3.org/2000/svg">${texts.join('')}</svg></section>`;
}

function overlayText({ className, column, isCentered, row, text }: OverlayText): string {
  const anchor = isCentered ? ' text-anchor="middle"' : '';
  return `<text class="${className}"${anchor} x="${String(column)}" y="${String(row)}">${escapeHtml(text)}</text>`;
}

type CoverStar = { column: number; radius: number; row: number };

type OverlayText = {
  className: string;
  column: number | string;
  isCentered: boolean;
  row: number | string;
  text: string;
};
