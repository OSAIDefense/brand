# OSAI Defense brand

Logo files, colour tokens and the brand guide (`README.md`) for OSAI Defense. Designers, partners, press and the site team read it.

## Build

```sh
npm install
npm run build   # regenerates everything in logo/
```

Built with Node 26.7. There are no tests; check a change by opening the SVGs and PNGs it writes.

## Rules

- The website, `OSAIDefense/www`, is the source of truth. Take every colour, size and font setting from its code (`src/styles/global.css`, `src/components/Logo.astro`, `src/lib/og.ts`), never from screenshots. Do not change a brand value here first.
- Never edit files in `logo/` by hand. `scripts/build-logos.mjs` writes them all.
- `tokens/tokens.css` is a verbatim copy of `:root` in the site's `global.css`. Copy it again when the site changes, and update the commit hash on its first line.
- The wordmark is outlined from the variable fonts at the header's exact axis values. If you change `BASELINE` or a word position, check the result: overlay the SVG on the live header text in Chrome at 8x zoom.
- `favicon/favicon.svg` and `share-cards/home.png` are copies of the site's files. They are a different mark variant from `logo/` on purpose; the guide documents the difference.
