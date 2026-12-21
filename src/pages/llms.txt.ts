import type { APIRoute } from 'astro';
import { ageRangesInYears } from '#source/age-ranges';
import { copy, metaDescription } from '#source/copy';
import { llmsText } from '#source/search-files';
import { siteAddress } from '#source/site-address';
import { productionUrl } from '#source/site-url';

export const GET: APIRoute = () =>
  new Response(
    llmsText(productionUrl(siteAddress), {
      details: copy.text.footerText,
      pages: [
        {
          description: metaDescription(
            ageRangesInYears.book.minimum,
            ageRangesInYears.book.maximum,
          ),
          path: '/',
          title: copy.text.llmsHomeLink,
        },
        {
          description: copy.text.privacyDescription,
          path: '/privacidade/',
          title: copy.text.privacyLink,
        },
      ],
      pagesTitle: copy.text.llmsPagesTitle,
      summary: copy.text.shareTitle,
      title: copy.text.ebookTitle,
    }),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
