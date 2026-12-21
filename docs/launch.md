# Launch

The store builds and works with stand-in values. Each value below lives in one place, so filling it in is a change to that place and nothing else.

## Checkout

`CHECKOUT_URL` in `source/checkout-link.ts` holds a stand-in Kiwify address. Create the product on Kiwify for R$ 19,90, paste its checkout link there, and every buy button follows.

Add the Kit Turma EBD & Catequese as the order bump of that product for R$ 12,90. The store only shows it, as the order bump preview of the offer, and the price there comes from `source/prices.ts`.

The files to upload come from the private repository `rafaelss95/biblia-colorida-store`, in its `delivered` folder:

- `biblia-colorida.pdf` and `pinte-por-numero.pdf` for the book
- `kit-turma-ebd-catequese.pdf` for the order bump

## Pixel and conversions API

The Meta pixel stays off until the Cloudflare build sets `META_PIXEL_ENABLED` to `on` and `META_PIXEL_ID` to the pixel id, as [Deploy](deploy.md#ad-pixel) explains.

Use the same pixel in the Kiwify product and turn on its conversions API there with a token from the Events Manager of Meta. The checkout then reports `Purchase` from the server as well as from the browser, so Meta keeps the sale when a browser blocks the pixel.

The store sends `InitiateCheckout` on each buy button. When the Kiwify pixel also sends `InitiateCheckout` as its checkout opens, Meta counts both, so leave that event of Kiwify off or read the store event alone in the reports.

When the pixel sends a copy of its events through a server of Meta, such as the Conversions API Gateway, its hosts go in `metaPixelServerHosts` in `source/meta-pixel.ts`, which the content security policy allows.

## Domain

`source/site-address.ts` names the production host. Until the domain exists, it is the `workers.dev` address of the Worker, and `wrangler.jsonc` keeps that address on with `workers_dev`.

Once the domain is bought:

1. Put it in `productionHost` in `source/site-address.ts`, since the PDFs print the address of the site and its QR codes
2. Turn `workers_dev` off in `wrangler.jsonc`
3. Follow the steps of [Deploy](deploy.md#domain) in Cloudflare
4. Verify the domain in the Business Manager of Meta and in Kiwify. Meta gives a meta tag, whose content goes in `metaDomainVerification` in `source/meta-domain-verification.ts`, which every page then carries
5. Set `liveSite` in `toolkit.config.json` and copy `live-site.yml` from the templates of the toolkit, as [Testing](testing.md#page-checks) explains
6. Replace `supportEmail` in `source/ebook.ts` with an address of the new domain

The update of the branch makes the PDFs again when `source/site-address.ts` changes, and delivers them to the private repository.

## Visits and recordings

`webAnalyticsToken` in `source/web-analytics.ts` and `projectKey` in `source/session-replay.ts` stay `null` until the site has a Cloudflare Web Analytics site and a PostHog project. [Conversion](conversion.md) says where each value comes from. While a value is `null`, nothing loads for it, and the privacy page leaves out the recording topic. The browser tests of the PostHog checkout click skip until `projectKey` has a value.

## Support address

`supportEmail` in `source/ebook.ts` is the address the book, the FAQ, and the privacy page show. It starts as the address of the Christmas store, which works today, and changes once the new domain has a mailbox.

## Repository secrets

The workflows need these secrets in the repository settings of GitHub, and the Cloudflare build needs the first one too:

- `GIT_CRYPT_KEY`, the base64 of the git-crypt key of this repository
- `TOOLKIT_TOKEN`, a fine-grained token of the owner that writes the contents of this repository and of `biblia-colorida-store`

## Proof

The store shows no testimonial, rating, or sales number. Add a section for them only with real messages from buyers, with their permission.
