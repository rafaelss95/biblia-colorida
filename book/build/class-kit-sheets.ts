import type { BookAssets } from '#build/book-assets';
import { artUrl, colorVariant } from '#build/book-assets';
import { bulletListHtml, howToCardHtml } from '#build/book-sheets';
import { escapeHtml } from '#build/html-text';
import { logoHtml } from '#build/logo';
import { bookCoverStars, coverStarsSvg } from '#build/shared-sheets';
import { ageRangesInYears } from '#source/age-ranges';
import { ageNote, bookCopy, classKitCardsCount, classKitContents, quotedVerse } from '#source/copy';
import { stories, storyReference } from '#source/stories';

const ATTENDANCE_DATE_COUNT = 10;
const ATTENDANCE_ROW_COUNT = 18;
const CARDS_PER_PAGE_COUNT = 8;
const coverStars = [{ column: 140, radius: 3, row: 44 }, ...bookCoverStars] as const;
const guideSteps = [
  bookCopy.text.classKitGuideRead,
  bookCopy.text.classKitGuideColor,
  bookCopy.text.classKitGuideShare,
  bookCopy.text.classKitGuideVerse,
  bookCopy.text.classKitGuideClosing,
] as const;

export function attendanceSheet(assets: BookAssets): string {
  const dateCells = '<td></td>'.repeat(ATTENDANCE_DATE_COUNT);
  const rows = `<tr><td class="attendance-name"></td>${dateCells}</tr>`.repeat(
    ATTENDANCE_ROW_COUNT,
  );
  const dateHeaders = '<th></th>'.repeat(ATTENDANCE_DATE_COUNT);
  const nameHtml = escapeHtml(bookCopy.text.classKitStudentName);
  const header = `<tr><th class="attendance-name">${nameHtml}</th>${dateHeaders}</tr>`;
  const titleHtml = escapeHtml(bookCopy.text.classKitAttendanceTitle);
  return `<section class="sheet text-sheet"><div class="kit-heading"><img alt="" class="kit-lili" src="${artUrl(assets, 'lili')}"><h2 class="page-heading">${titleHtml}</h2></div><table class="attendance">${header}${rows}</table></section>`;
}

export function classKitCoverSheet(assets: BookAssets): string {
  const bookNameHtml = logoHtml(bookCopy.text.bookName);
  const firstLineHtml = escapeHtml(bookCopy.text.classKitCoverTitleFirstLine);
  const secondLineHtml = escapeHtml(bookCopy.text.classKitCoverTitleSecondLine);
  const leadHtml = escapeHtml(bookCopy.text.classKitCoverLead);
  const badgeHtml = escapeHtml(
    ageNote(ageRangesInYears.book.minimum, ageRangesInYears.book.maximum),
  );
  return `<section class="sheet cover">${coverStarsSvg(coverStars)}<div class="cover-top"><p class="cover-logo">${bookNameHtml}</p><h1 class="cover-title">${firstLineHtml}<br>${secondLineHtml}</h1><p class="cover-lead">${leadHtml}</p></div><div class="cover-cards"><img alt="" class="cover-card cover-card-left" src="${artUrl(assets, colorVariant('jesus-children'))}"><img alt="" class="cover-card cover-card-center" src="${artUrl(assets, colorVariant('loaves-and-fish'))}"><img alt="" class="cover-card cover-card-right" src="${artUrl(assets, 'shepherd-david')}"></div><div class="cover-bottom"><p class="cover-badge">${badgeHtml}</p></div></section>`;
}

export function guideSheet(assets: BookAssets): string {
  const titleHtml = escapeHtml(bookCopy.text.classKitGuideTitle);
  const introHtml = escapeHtml(bookCopy.text.classKitGuideIntro);
  const steps = guideSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join('');
  const contents = howToCardHtml(
    bookCopy.text.classKitName,
    bulletListHtml([classKitContents(stories.length), classKitCardsCount(stories.length)]),
  );
  return `<section class="sheet text-sheet"><h2 class="page-heading">${titleHtml}</h2><p class="intro">${introHtml}</p><ol class="kit-steps">${steps}</ol>${contents}<img alt="" class="kit-guide-art" src="${artUrl(assets, colorVariant('jesus-children'))}"></section>`;
}

export function licenseSheet(assets: BookAssets): string {
  const titleHtml = escapeHtml(bookCopy.text.classKitLicenseTitle);
  const textHtml = escapeHtml(bookCopy.text.classKitLicenseText);
  const limitHtml = escapeHtml(bookCopy.text.classKitLicenseLimit);
  return `<section class="sheet text-sheet"><div class="kit-heading"><img alt="" class="kit-lili" src="${artUrl(assets, 'lili')}"><h2 class="page-heading">${titleHtml}</h2></div><p class="intro">${textHtml}</p><p class="intro kit-limit">${limitHtml}</p></section>`;
}

export function verseCardSheets(assets: BookAssets): string {
  const cardsTitle = escapeHtml(bookCopy.text.classKitCardsTitle);
  const cardsIntro = escapeHtml(bookCopy.text.classKitCardsIntro);
  const cardsHeading = `<h2 class="page-heading">${cardsTitle}</h2><p class="intro-small">${cardsIntro}</p>`;
  const sheets: string[] = [];
  for (let start = 0; start < stories.length; start += CARDS_PER_PAGE_COUNT) {
    const cards = stories
      .slice(start, start + CARDS_PER_PAGE_COUNT)
      .map(
        (story) =>
          `<div class="verse-card"><p class="verse-card-title">${escapeHtml(story.title)}</p><p class="verse-card-text">${escapeHtml(quotedVerse(story.verse))}</p><p class="verse-card-reference">${escapeHtml(storyReference(story))}</p><img alt="" class="verse-card-lili" src="${artUrl(assets, 'lili')}"></div>`,
      );
    const heading = start === 0 ? cardsHeading : '';
    sheets.push(
      `<section class="sheet text-sheet verse-sheet">${heading}<div class="verse-grid">${cards.join('')}</div></section>`,
    );
  }
  return sheets.join('');
}
