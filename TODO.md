# To do

Open items for the brand guide. When you settle one, update `README.md` (and the site, if the change starts there) and delete the item here.

## Decisions for an OSAI Defense owner

Published brand guides set these, but the website does not state them, so the guide leaves them out.

- [ ] **Clear space and minimum size** for the logo and the mark. The smallest size in use is the 34 px mark in the site header.
- [ ] **Print colours:** CMYK and Pantone matches for Midnight navy, Ivory, Electric blue and Alert red. Get a printed proof; machine conversions from RGB shift too much to publish unchecked.
- [ ] **Canonical mark:** the header mark (`logo/`), the browser-tab icon (`favicon/favicon.svg`) or the share-card version. They differ in ring size, stroke, node colour and the small node.
- [ ] **Usage terms:** who may use the logo and name, what needs written permission, and a non-affiliation line for community use. Then add a `LICENSE`: the website code is BSD 2-Clause, but nothing covers the logo or name.
- [ ] **Owner and review cycle** for this guide.

## Fixes on the website (`OSAIDefense/www`)

- [ ] The press kit's "Download mark (SVG)" link (`src/pages/resources/press.astro`) serves `favicon.svg`. Point it at this repo's logo files instead.
- [ ] "Not law" status is grey in the policy tracker (`PolicyTracker.css`) but red on share cards (`src/lib/og.ts`). Pick one.
- [ ] Share cards set "Defense" upright at weight 700, but the header logo sets it in italic at weight 600. Decide whether the cards should match the header.
- [ ] The navy-section text colours `#DFE6F3`, `#C4CFE3` and `#5B8CFF` are hard-coded. Make them tokens in `global.css`, then copy `:root` into `tokens/tokens.css` again.
