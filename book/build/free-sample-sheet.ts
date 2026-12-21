import { storyPageHtml } from '#build/book-sheets';
import { htmlDocument, styleSheet } from '#build/html-document';
import { siteInviteHtml } from '#build/site-invite';
import { bookCopy } from '#source/copy';
import { MissingDrawingError } from '#source/errors/missing-drawing-error';
import { freeSample } from '#source/free-sample';
import { PrintedSource } from '#source/printed-link';
import { stories } from '#source/stories';

export function freeSampleDocument(artFolder: string): string {
  return htmlDocument({
    body: freeSampleSheet(artFolder),
    styles: [styleSheet('book.css'), styleSheet('site-invite.css')],
    title: bookCopy.text.bookName,
  });
}

export function freeSampleSheet(artFolder: string): string {
  const index = stories.findIndex(({ id }) => id === freeSample.drawing);
  const story = stories[index];
  if (story == null) {
    throw new MissingDrawingError(freeSample.drawing);
  }
  const page = storyPageHtml({ artFolder }, { number: index + 1, story, variant: story.id });
  const invite = siteInviteHtml({
    lead: bookCopy.text.freeSampleInviteLead,
    source: PrintedSource.FREE_SAMPLE,
    text: bookCopy.text.freeSampleInviteText,
  });
  return `<section class="sheet story-page free-sample-page">${page}${invite}</section>`;
}
