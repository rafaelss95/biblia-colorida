# Biblia Colorida

A one-page store for a printable Bible coloring book for children, with a painting game for the phone. It is built with Astro, served by Cloudflare Workers, and sells through Kiwify. The checkout link lives in `source/checkout-link.ts`, so changing platforms means changing that link and this sentence.

## Start

Node comes from `.node-version`. `pnpm install` installs the pinned tools and writes the Git hooks of the [toolkit](https://github.com/rafaelss95/toolkit), which run the checks before each commit and drop the lines that credit a coding tool.

The files that make the book are encrypted with git-crypt. After a clone, `git-crypt unlock` with the key file opens them. Until then, `pnpm run build` stops and says so, and the checks fail on those files. [Deploy](docs/deploy.md#secret-files) says which files these are and where the key lives.

- `pnpm run dev` serves the site while you work
- `pnpm run check` runs every static check and the unit tests
- `pnpm run build` and then `pnpm run test:browser` test the built site
- `pnpm exec toolkit pages` checks how the built pages look and move
- `pnpm run book` draws the scenes and builds the PDFs, the class kit, the game files, and the site images, as [Artwork](docs/artwork.md) explains

## Before the first sale

[Launch](docs/launch.md) lists what has to be filled in by hand before the store sells: the checkout link, the pixel, the domain, the support address, and the secrets of the repository.

## Docs

<!-- sort:docs -->

- [Architecture](docs/architecture.md) says what each folder, layout, shared component, script, and global style sheet does
- [Artwork](docs/artwork.md) explains the stories, Lili, the drawing routine, the book routine, and which copies the site uses
- [Coding standards](docs/coding-standards.md) hold the rules every change follows, so read them before changing anything
- [Conversion](docs/conversion.md) explains how visits and sales are linked
- [Deploy](docs/deploy.md) covers Workers Builds, Previews, the share preview, and the encrypted files
- [Launch](docs/launch.md) lists what the owner fills in before the store sells
- [Lint exceptions](docs/lint-exceptions.md) list each lint rule the store turns off on top of the toolkit and why
- [Product requirements](docs/product.md) say what the site sells, to whom, and how success is measured
- [Testing](docs/testing.md) explains the checks, the browser tests, the page checks, and the workflows

<!-- /sort:docs -->
