# Cumulative Services — website rebuild

A lightweight, responsive one-page recreation built with plain HTML, CSS and JavaScript. No framework, build step or component library is required.

## Run locally

Open `index.html` directly, or run a local static server from this folder:

```bash
python -m http.server 4173
```

Then visit http://localhost:4173.

## Manual redesign guide

- `index.html` — page structure and section order.
- `src/styles.css` — all visual design: colors, typography, spacing, grid, breakpoints.
- `src/main.js` — mobile navigation and RU / EN / UZ language switching (choice is remembered).
- `src/i18n.js` — EN and UZ translations. Russian is the text already in `index.html`. To add or edit a translation, change the matching `data-i18n` key here.
- `public/images/` — replaceable image assets. Keep the filenames below or update the corresponding `src` attributes in `index.html`:
  - `hero.jpg`
  - `tessa.jpg`
  - `creatio.jpg`
  - `lockerpost.jpg`

The image slots are intentionally isolated from layout styles so you can swap photos without changing the design. Original site imagery could not be downloaded into this workspace because the source host was unreachable from the file-building environment; place the original site's images in `public/images/` to use them locally. The copy in the page is taken from the original Russian-language website; no new marketing copy or contact form has been added.

## Notes

- The site is a single page with anchor navigation to About, Tessa, Creatio and LockerPost.
- Phone number is in the header; other contact details are in the footer.
- Languages: Russian (original), English and Uzbek (Latin script). The EN and UZ texts are translations of the Russian copy and should be reviewed by a native speaker before publishing.
- Product links point to the corresponding original pages on cumulative.uz.
