# Product requirements

## Summary

`Bíblia Colorida` sells a printable Bible coloring book for children as a PDF, with a painting game for the phone as a bonus. The site is one page in Brazilian Portuguese. It shows a real page, answers the usual questions, and sends the visitor to the checkout platform.

## Goal

Sell the book to Christian families. Success is the share of site visits that end in a sale, measured as described in [Conversion](conversion.md).

## Audience

Parents, grandparents, godparents, and teachers of children from 2 to 8, Catholic and evangelical alike, who want the child to spend less time on the screen and more time with the Bible stories. Most visits are expected to come from ads and from links shared on WhatsApp and Instagram, and to open on a phone, so the phone layout comes first.

## Product

- Bible stories in one PDF sized for A4 paper, half from the Old Testament and half from the New Testament, each on its own page
- Every page has the title, the drawing in thick black lines with closed shapes, a short verse with its reference, and a box at the foot, Para conversar pintando, with an open question for the parents and a small Lili
- Lili, a little sheep, walks through every story, so the child looks for her on each page
- The stories are the ones both traditions tell the same way, with no doctrine of one church. A verse is a short paraphrase with its reference, so the family can read it in its own Bible
- Bonus: the same pages numbered for color by number, as a PDF to print and as a game in the browser, both at a hidden address printed in the book
- The book also brings a page with the name of its owner, a page that introduces Lili, an artist certificate, and every page already colored as ideas
- R$ 19,90, one price
- The Kit Turma EBD & Catequese, sold next to the book at the checkout as the order bump for R$ 12,90. It brings a license to print the pages for a class, a lesson guide, verse cards to cut, an attendance sheet, and the certificate
- The checkout platform sends an email that leads the buyer to the book
- 7 day money back guarantee
- Pix or credit card, as the checkout offers

## Page

The sections run in this order.

1. Hero that opens with the pain, `Menos tela, mais Bíblia em família`, with the cover, the game on a phone, the price, the price per story, the buy button, and the trust line
2. Pages, a grid of real A4 pages with the verse and the question, a switch between line art and colored pages that the zoom repeats, and a card with the remaining story count and a buy button. Visitors can download the page of Noah's ark for free, to test it on their printer. The sheet carries the address of the site and a QR code, so whoever sees it can find the store
3. Who it is for
4. Bonus, the color by number game
5. Offer with the details, the price, the preview of the order bump, the buy button, and the guarantee and delivery notes
6. Questions about delivery, printing, Catholics and evangelicals, age, the game without an app, and the guarantee
7. Final call with the steps from the order to the drawing, the buy button, and the links to share the site

The header links to the sections a visitor looks for: the pages, the bonus, the book, and the questions.

## Proof

The store invents no testimonial, rating, or sales number. A section with proof comes only once real buyers send their words or pictures and allow them on the site, so until then the page has none.

## Words

The site counts the book in stories, since each page is one story. What the child does uses the verb pintar, as in pinte and pintado.

The verb colorir appears only in the product category, livro de colorir, which is the term people search for. The word colorido is the brand name and also names the colored version of the samples.

The product has one name for each job, and the copy does not call it produto digital or e-book.

- `Livro` alone names it once the context already says it is digital, and in the category `livro bíblico de colorir`
- Livro digital names it where the page sells it, in the buy buttons, the offer, and the price. It says what it is and that nothing comes by mail
- PDF names it where the copy talks about the file, as in getting it by e-mail, downloading, printing, or opening it in an app

The copy has one word for the child, the plain one, singular when one child paints and plural for an age. It does not say filho, since the buyer may be a grandparent, a godparent, or a teacher.

The case against the screen is against the endless video, never against the phone or the tablet, since the bonus game runs on both. A story has a start and an end, on paper and on the screen.

## Requirements

### Buying

- The price, the buy button, and the trust line show before any scrolling on a phone of 390 by 844, without larger letters to force the order of the page
- Every buy button leads to the same checkout over https
- Phones keep a compact buy bar with the price at the bottom of the screen once the buy button of the hero leaves it, and the bar goes only when the page is back at the top
- The bar slides over the page, and an open cookie notice rises with it. The height of the page never changes, so nothing jumps
- Every checkout link carries the campaign of the visit, and `src=site` when the visit has no `src` of its own

### Trust

- The guarantee and the delivery by email are stated next to the buy button
- No page names the payment platform, and the privacy page calls it a partner platform

### Quality

- Light and dark themes, following the device on the first visit and remembering the choice after
- Motion stops when the device asks for reduced motion
- Zero axe violations in both themes
- Lighthouse scores 100 for accessibility, best practices, and SEO, and performance stays at 90 or more in CI
- The first load stays inside the budget of each page in `toolkit.config.json`, all from the site itself

## Game

The game page lives at the address in `GAME_PATH` in `source/game-drawings.ts`. In production nothing on the site links to it, and only the PDFs print it. Builds outside production, such as the previews, add a Jogo link to the store footer so the game is easy to reach while testing.

The code in the address is random and stays fixed, since buyers keep the PDF.

The game is for whoever has the book. So no page offers to share it, and the game page does not offer the numbered PDF, which comes with the book.

- It uses the site header, with the logo leading back to the story list and the theme toggle
- The list shows every story with its level and color count, filters by level, and fills the last row with a card for the other level
- Started drawings come first with a continue badge, and finished drawings go last with a done badge
- A drawing opens in color by number mode, where tapping a striped part paints it, or in free mode, with every paint and an eraser
- Peek shows the finished drawing until the visitor goes back to painting or taps the drawing
- The end of a drawing says how many minutes it took
- Progress stays on the device, in local storage

## Out of scope

- Selling anything other than the book and its order bump
- Accounts, carts, or payments on the site itself, since the checkout platform handles them
