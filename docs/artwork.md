# Artwork

The repository holds the whole book: the hand-made pages of the stories, the routine that imports them, the code that draws the bonus pages, and the routine that builds the PDFs, the class kit, the game files, and the site images.

## Sources

- `book/art` holds every page as line art and as a colored version, in SVG, as the import step and the drawing step write them
- `book/build` reads `book/art` and writes everything else to `book/out`, which Git ignores
- `book/drawing/import` traces a hand-made page into the line art and the colored version
- `book/drawing/kit` holds the drawing primitives: the paths, the shapes, the colors, and the writer that renders a drawing twice, as line art and as a colored version
- `book/drawing/pages.ts` lists the pages the drawing step writes: the bonus pages and the portrait of Lili
- `book/drawing/parts` holds the parts those pages share, such as Lili, the dove, and the stars
- `book/drawing/scenes` holds one file for each of those pages
- `book/originals/colored-pages` holds the colored page of each story, the hand-made page painted with flat colors and every line where it was, named after the story
- `book/originals/pages` holds the hand-made page of each story, as the A4 PNG it came in, named after the story

`book/art`, `book/delivered`, `book/drawing/parts`, `book/drawing/scenes`, and `book/originals` are encrypted, like the game drawings in `src/assets/game`, so they open only after `git-crypt unlock`. [Deploy](deploy.md#secret-files) explains the key.

## Stories

`source/stories.ts` lists the stories in the order of the book, the Old Testament first. Each one names its scene, its level, its testament, its book of the Bible with the chapter and the verse, and the copy keys of its title, verse, and question for the parents. `source/bible-books.ts` names each book of the Bible.

The texts live in `storyCopy` in `source/copy.ts`. A verse is a short paraphrase in plain words for children, faithful to the passage, so no translation under copyright is printed. The reference names the book, the chapter, and the verse.

Where the numbering of a passage differs between Catholic and evangelical Bibles, as in Daniel 6 and Jonah 2, the reference names the chapter alone, so the family finds it in any Bible.

The questions are open, so they start a conversation instead of a quiz.

## Lili

Lili is a little sheep with a pink bow, drawn by `book/drawing/parts/lili.ts` with thick closed outlines, so a child of 2 can paint her. The foot of every story page shows her beside the question, and she opens the book and signs the certificate.

## Scenes

Each story comes from a hand-made A4 page in `book/originals/pages`. `pnpm run book:import` finds the drawing between the title and the verse of the page, traces its lines with potrace, and fits it in a drawing of 720 by 900 inside a frame. The frame closes the lines that reach the edge, so the sky and the ground become regions of their own.

The import writes a colored version too, and the colored page of the story in `book/originals/colored-pages` sets its colors. The import scales the colored page to the hand-made page, so its size may differ. Each region takes the main color that the colored page gives it away from the lines.

A region that the colored page paints with more than one color keeps each of them, such as a sky over the ground with no line between them. A thin feature that the colored page paints inside a region, such as the rays of a light, keeps its color too.

A story without a colored page gets provisional colors: the sky and the ground take their colors, a region with two eyes side by side takes the color of skin, and the other regions take colors in turn.

The game numbers each color, with one color for each name of the legend, and a white region stays out of the numbers.

`pnpm run book:compare <folder>` compares the art in `book/art` with another folder pixel by pixel, so a change to the import shows every page it moves.

## Commands

- `pnpm run book` runs the import step, the drawing step, the free sheet, the build step, and the class kit step in order
- `pnpm run book:draw` writes the bonus pages and the portrait of Lili into `book/art` in a few seconds
- `pnpm run book:import` imports the hand-made pages into `book/art` in under a minute, and needs `potrace`
- `pnpm run book:build` writes the PDFs, the game files, and the site images to `book/out` in about a minute
- `pnpm run book:free-sample` prints the free sheet of Noah's ark, as [Free sheet](#free-sheet) explains
- `pnpm run book:kit` prints the class kit, as [Class kit](#class-kit) explains
- `pnpm run make:share-image` takes the image that a shared link shows, as [Deploy](deploy.md) explains
- `pnpm run make:video` films the game for the site, as [Game video](#game-video) explains

The drawing step needs `rsvg-convert` for its previews, the import step needs `potrace`, and the build step needs Playwright's Chromium and the DejaVu Sans font for the sample mark.

## Book

`book/build/book-document.ts` joins the pages of the book in this order.

1. The cover
2. The page with the name of the owner
3. How to use the book
4. The page that introduces Lili
5. The bonus game, with the QR codes of the game and of the numbered book
6. The index of the stories
7. One page for each story
8. The artist certificate
9. The ideas of colors
10. The closing page

A story page holds the testament and the number of the story, the title, the drawing, the verse with its reference, and the box Para conversar pintando with Lili and the question. `book/build/book.css` lays it out on A4.

The numbered book has the same stories with a number in each region and a legend of colors at the foot of the page.

### Free sheet

`pnpm run book:free-sample` prints `public/noahs-ark.pdf`, the A4 page of Noah's ark that the store gives away, so a visitor can test it on the printer. It is the page of the book with an invite at its foot: the address of the site and a QR code. Both open the store, the address with a click in the PDF and the code from the paper.

The sheet has no AMOSTRA over it, since it is a gift to paint. That mark belongs to the previews of the site. `public/_headers` sends the file as a download, so the button that offers it is a plain link.

The last page of the book has the same invite, and the foot of each story page has the address alone, so a painted page still says where it came from. `book/build/site-invite.ts` writes both.

`source/printed-link.ts` holds the link. It carries `utm_source=folha-gratis` on the sheet and `utm_source=livro` in the books, so the visits and the sales that come from each can be told apart.

### Class kit

`pnpm run book:kit` prints `book/out/kit-turma-ebd-catequese.pdf`, the Kit Turma EBD & Catequese that the checkout sells next to the book. Its pages come in this order.

1. The cover
2. The license to print the pages for the classes of the buyer
3. The guide of a short lesson for each story
4. The verse cards to cut, one for each story
5. The attendance sheet
6. The artist certificate

`book/build/class-kit-sheets.ts` writes the pages, and `book/build/class-kit.css` adds the styles of the kit to those of the book.

### Game video

`pnpm run make:video` serves `dist` and films the lost sheep in fullscreen at 600 by 800 pixels. It paints every numbered part on a stepped clock and scales the frames to 720 by 960. It writes these files.

- `public/videos/game-preview.mp4`, the video
- `src/assets/videos/game-preview-painted.jpg`, the finished drawing that the hero shows inside the phone beside the cover
- `src/assets/videos/game-preview-poster.jpg`, the poster of the video

Run `pnpm run build` first, and `pnpm run book:build` after it, since the book takes the poster.

## What the site ships

The site ships smaller copies from `book/out`.

- `src/assets/characters` holds Lili cut out along her outline, for the section headings, the questions, and the free sheet
- `src/assets/pages` holds some colored pages at 400 pixels wide for the cover drawn on the hero, and the colored story pages that the site shows as printed sheets
- `src/assets/samples` holds the sample pages with an AMOSTRA mark across them, for the pages grid, its zoom, and the offer gallery
- `book/delivered/pinte-por-numero.pdf` holds the numbered bonus book, which `src/pages/jogo/[key]/pinte-por-numero.pdf.ts` publishes under the game address
- `src/assets/game` holds a folder for each game drawing, with `data.ts` for its palette, regions, and labels, `ink.webp` for the line art, `map.png` for the region map as an exact color PNG, and `thumb.webp` for a thumbnail

The region map paints each region with its own color so a tap can find the region under it. The game never shows it.

Each drawing module exports `drawingData`, checked against the `DrawingData` type in `source/drawing-data.ts`. A palette color keeps the hex value of that drawing and names the color with the `ColorName` enum from `source/color-name.ts`.

The PDFs and the class kit in `book/out` go to the checkout platform and stay out of Git, so `book/delivered-files.json` keeps their digests.

## Keeping generated files current

Generated files are never edited by hand. `generatedFiles` in `toolkit.config.json` lists the command, the inputs, and the files of each output, and `toolkit generated` makes again every output that reads a file changed since `origin/main`. [The toolkit](https://github.com/rafaelss95/toolkit#generated-files) explains the order and the checks.

The Update generated files workflow runs on the pull request and commits the files, so nobody starts it by hand. It also sends the PDFs to the `delivered` folder of the private repository `biblia-colorida-store` when the digests in `book/delivered-files.json` change.

`.gitattributes` marks every tracked generated file and the screenshots of the browser tests with `linguist-generated`, so GitHub folds them in a diff, and with `-merge`, so Git never mixes two versions of one. A conflict on them is solved by running the command again.

The checkout link lives alone in `source/checkout-link.ts` and is never an input, so a new checkout link does not ask for a new video or a new book.
