# OSAI Defense brand guide

Logos, colours, type and copy for anyone who makes something for or about OSAI Defense: designers, partners, press and the site team.

**To get a logo:** open [`logo/svg/`](logo/svg/) for print and anything that scales, or [`logo/png/`](logo/png/) for slides, documents and social posts. Each file name gives the colour and the width in pixels.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/svg/osai-defense-logo-white.svg">
  <img alt="OSAI Defense logo" src="logo/svg/osai-defense-logo-navy.svg" width="520">
</picture>

Every value here comes from the website's code ([OSAIDefense/www](https://github.com/OSAIDefense/www)). When the guide and the site disagree, the site is right; open an issue so this guide gets fixed.

## Quick reference

| | |
| --- | --- |
| Name | OSAI Defense |
| Logo | [`osai-defense-logo-navy.svg`](logo/svg/osai-defense-logo-navy.svg), [`osai-defense-logo-white.svg`](logo/svg/osai-defense-logo-white.svg) |
| Core colours | Midnight navy `#0A1730`, Ivory `#FBF8F1`, Electric blue `#1F5FFF`, Alert red `#C4362B` |
| Typefaces | Source Serif 4 (headings, long reading), Public Sans (interface, labels) |
| One line | OSAI Defense works to keep AI open, affordable, competitive and accessible to everyone. |
| Web | [osaidefense.org](https://osaidefense.org) |

## Contents

1. [Name](#name)
2. [Logo](#logo)
3. [Colour](#colour)
4. [Typography](#typography)
5. [Interface elements](#interface-elements)
6. [Voice and messages](#voice-and-messages)
7. [Share cards](#share-cards)
8. [Files in this repository](#files-in-this-repository)
9. [Using the brand](#using-the-brand)
10. [Open decisions](#open-decisions)

## Name

- Write "OSAI Defense": two words, "OSAI" in capitals.
- After the first mention, "OSAI Defense" is preferred over abbreviations.
- The web address is written `OSAIDefense.org` in the boilerplate and `osaidefense.org` on share cards. Both resolve.
- Write *open-weight* models and *open-source AI* as two different things. The site's explainer [Open weights are not open source](https://osaidefense.org/research/open-weights-are-not-open-source/) gives the reason.

## Logo

The logo is a mark and a wordmark set side by side.

- **The mark** is an open ring that never closes, with a solid dot at the centre. A large blue node caps one end of the ring, and a small blue node sits in the gap.
- **The wordmark** sets "OSAI" in Public Sans at weight 850, and "Defense" in Source Serif 4 italic at weight 600, on one baseline.

| File | Use on |
| --- | --- |
| `osai-defense-logo-navy` | white, ivory and other light backgrounds |
| `osai-defense-logo-white` | navy, photos and other dark backgrounds |
| `osai-defense-mark-navy` | light backgrounds, where the name already appears nearby or space is square (avatars) |
| `osai-defense-mark-white` | dark backgrounds, same cases as above |

In every version the two small nodes stay Electric blue `#1F5FFF`. Only the ring, the centre dot and the wordmark change between navy and white.

The wordmark in these files is drawn as outlines, so it looks the same with or without the fonts installed.

### Rules

- Use the files in `logo/`. Do not retype the wordmark or redraw the mark.
- Do not stretch, rotate, recolour or add effects (shadows, outlines, gradients) to the logo.
- Do not change the size or position of the mark relative to the wordmark.
- Put the navy logo on light backgrounds and the white logo on dark ones, as the table shows.

### Sizes in use

The site header shows the mark at 34 px with the wordmark beside it. The press kit shows it at 40 px. No smaller size appears on the site. A formal minimum size and clear-space rule are not set yet; see [Open decisions](#open-decisions).

### Other versions on the site

The site uses two more versions of the mark. They are listed here so they are not mistaken for errors.

| Version | Where | How it differs |
| --- | --- | --- |
| App icon ([`favicon/favicon.svg`](favicon/favicon.svg)) | browser tab | White ring on a navy rounded square. Thinner ring (stroke 3 against 3.2), a slightly smaller ring, no small node, and lighter blue node `#5B8CFF`. |
| Share-card logo | [share cards](#share-cards) | White mark with `#5B8CFF` nodes. "OSAI" in Public Sans 700 and "Defense" in Source Serif 4 at 700, upright, not italic. |

## Colour

The palette is warm paper (ivory) under deep navy, with one bright blue for action. Red, amber and green carry status only.

### Core colours

| Name | Token | HEX | RGB | Role |
| --- | --- | --- | --- | --- |
| Midnight navy | `--navy-900` | `#0A1730` | 10 23 48 | Headings, logo, dark sections |
| Ivory | `--ivory` | `#FBF8F1` | 251 248 241 | Page background |
| Electric blue | `--blue` | `#1F5FFF` | 31 95 255 | Buttons, logo nodes, accents |
| Alert red | `--red` | `#C4362B` | 196 54 43 | Alerts and warnings |

### Full palette

| Family | Tokens |
| --- | --- |
| Navy | `--navy-950` `#050D1C`, `--navy-900` `#0A1730`, `--navy-800` `#11223F`, `--navy-700` `#1B3157`, `--navy-600` `#2A4470` |
| Paper | `--paper` `#FFFFFF`, `--ivory` `#FBF8F1`, `--ivory-2` `#F4EFE3` |
| Rules | `--rule` `#E3DCCB`, `--rule-strong` `#CFC6B1` |
| Ink (text) | `--ink` `#1C1F24`, `--ink-2` `#3C4048`, `--ink-3` `#636874` |
| Blue | `--blue` `#1F5FFF`, `--blue-600` `#1749CC`, `--blue-300` `#8FB0FF`, `--blue-100` `#E6EDFF` |
| Status | `--red` `#C4362B` / `--red-100` `#FBE9E6`, `--amber` `#8A5600` / `--amber-100` `#FBF0D9`, `--green` `#1D7A4E` / `--green-100` `#E2F3EA` |

On navy backgrounds the site also uses `#DFE6F3` for body text, `#C4CFE3` for lede text and `#5B8CFF` for accents. These are not tokens yet.

For code, use [`tokens/tokens.css`](tokens/tokens.css), a copy of the site's CSS variables.

### Contrast

Ratios are WCAG 2 contrast ratios. AA needs 4.5:1 for normal text and 3:1 for large text and graphics.

| Foreground on background | Ratio | Passes |
| --- | --- | --- |
| Navy `#0A1730` on ivory | 16.8 | AAA |
| Ink `#1C1F24` on ivory | 15.6 | AAA |
| Ink-3 `#636874` on ivory (muted text) | 5.3 | AA |
| Blue-600 `#1749CC` on ivory (links) | 6.9 | AA |
| Blue `#1F5FFF` on ivory | 4.8 | AA |
| White on blue (button) | 5.1 | AA |
| White on navy | 17.8 | AAA |
| Blue-300 `#8FB0FF` on navy (eyebrows) | 8.3 | AAA |
| Blue `#1F5FFF` on navy (logo nodes) | 3.5 | AA large text and graphics only |
| Red on red-100, green on green-100, amber on amber-100 (badges) | 4.6, 4.6, 5.4 | AA |

Do not set body text in Electric blue on navy. Use blue-300 instead.

## Typography

| Typeface | Role | Source |
| --- | --- | --- |
| [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) | Headings, ledes, long reading, "Defense" in the logo | `@fontsource-variable/source-serif-4` 5.3.2 |
| [Public Sans](https://fonts.google.com/specimen/Public+Sans) | Body interface text, buttons, labels, "OSAI" in the logo | `@fontsource-variable/public-sans` 5.3.1 |

Both are free under the SIL Open Font License 1.1. Install them from Google Fonts for design tools.

Fallbacks: `Georgia, 'Times New Roman', serif` and `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`.

| Style | Typeface | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Page title (h1) | Source Serif 4 | 800 | 1.08 | -0.025em |
| Headings (h2 to h4) | Source Serif 4 | 700 | 1.08 to 1.25 | -0.015em |
| Lede | Source Serif 4 | 400 | 1.5 | normal |
| Long-form text | Source Serif 4 | 400 | 1.7 | normal |
| Body and interface | Public Sans | 400 | 1.6 | normal |
| Buttons, link arrows | Public Sans | 650 | 1.1 | normal |
| Eyebrow (section label) | Public Sans | 700, capitals | normal | 0.12em |

The site's type scale is fluid: it grows with the window width, up to 0.9 rem for small text and 5.4 rem for page titles. See `--step--1` to `--step-5` in `tokens/tokens.css`. Long-form text is at most 42 rem wide (`--max-text`).

## Interface elements

These are the building blocks the site repeats.

- **Buttons:** pill shape (fully rounded), at least 48 px high, Electric blue with white text. On hover they turn blue-600. The ghost button is transparent with a navy label and a `--rule-strong` border.
- **Cards:** white (`--paper`) on ivory, 1 px `--rule` border, 14 px corner radius, soft navy shadow.
- **Eyebrow:** a short blue line, then a small capitalised label, above a heading.
- **Badges:** small capitalised pills in a status colour on its light tint (red on red-100, and so on).
- **Claim labels:** research articles must label their claims by type: Fact (green), Research (purple `#5A3FB0`), Argument (blue), Prediction (amber), Hypothetical (dashed outline) and Position (navy).

## Voice and messages

The site explains AI policy in plain English for the public. Every bill record cites an official source, and research articles carry citations and claim labels (see above).

### Boilerplate

> **OSAI Defense** is an advocacy and education organization that defends open-weight artificial intelligence, open-source software, fair competition, and the ability of Americans to access, build, modify, deploy and benefit from AI. OSAI Defense advocates for policies that keep the AI ecosystem open, competitive and accessible, and publishes a policy tracker, plain-English explainers and tools that help the public reach their lawmakers. Learn more at OSAIDefense.org.

**Short version:** OSAI Defense works to keep AI open, affordable, competitive and accessible to everyone.

### Key messages

- AI is too important to be controlled by too few.
- Open-weight models keep AI affordable and competitive for small businesses, developers, schools and hospitals.
- Rules should target harmful conduct and high-risk uses, not the act of publishing a model.
- We support sensible, evidence-based AI safety policy that small developers can comply with.
- Incumbent companies should not write the rules for their future competitors.

The site's [press kit](https://osaidefense.org/resources/press/) holds the live copy of this text, and the policy principles are on [osaidefense.org/principles](https://osaidefense.org/principles/).

## Share cards

Every page has a 1200 × 630 px share card. [`share-cards/home.png`](share-cards/home.png) is the front page's card.

![Front page share card](share-cards/home.png)

| Part | Setting |
| --- | --- |
| Background | 135° gradient: `#0A1730`, `#11223F` at 55%, `#1B3157` |
| Margins | 64 px top and bottom, 72 px left and right |
| Logo | top left, 44 px mark, white with `#5B8CFF` nodes |
| Kicker | Public Sans 700, 24 px, capitals, `#8FB0FF`, after a 36 × 4 px `#5B8CFF` rule |
| Title | Source Serif 4 800, white, 76 px, stepping down to 66, 58 and 50 px as the title gets longer |
| Footer | Public Sans 600, 24 px, `#C4CFE3` on the left; `osaidefense.org` in white 700 on the right |
| Texture | scattered blue and white dots on the right third |

The site draws these cards with `src/lib/og.ts`; each page's text is in `src/lib/og-cards.ts`. For a new card, add the page to `og-cards.ts` instead of making one by hand.

## Files in this repository

```
logo/svg/   vector logos: print, signage, anything that scales
logo/png/   transparent PNGs; the number in the name is the width in px
favicon/    the site's browser-tab icon
share-cards/  an example share card
tokens/     the site's CSS variables
scripts/    the build script that draws logo/
```

To rebuild the logos after a change:

```sh
npm install
npm run build
```

## Using the brand

For press and partnership questions, use the [contact form](https://osaidefense.org/contact/) and choose "Press and media." Usage terms for the logo and name are not set; see the last item below.

## Open decisions

The guides this one is modelled on also set the items below. The site does not state them, so this guide does not either. An OSAI Defense owner needs to decide:

- **Clear space and minimum size** for the logo and the mark.
- **Print colours:** CMYK and Pantone matches for the core colours. Machine conversions from RGB shift too much to publish without a proof.
- **Which mark is canonical:** the header mark, the app icon or the share-card version. The press kit's "Download mark (SVG)" link serves the app icon.
- **Usage terms:** who may use the logo, what needs written permission, and the licence for this repository. The website code is under the BSD 2-Clause licence; the logo and name are not covered by a stated licence or trademark notice.
- **Owner and review cycle** for this guide.
