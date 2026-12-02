---
paths:
  - "styles.css"
  - "index.html"
  - "src/ui/**"
  - "icons/**"
---

# Design

Deckseed's look is a blend of GitHub's [Primer](https://primer.style) and Vercel's [Geist](https://vercel.com/geist/introduction): clean and neutral, with color from the cards. The playful Brewmancer look was turned down on 7 November 2026, and this blend replaced it.

## Tokens

- Use the variables at the top of `styles.css` for every color, radius, gap, and control size. Add a token before you add a new value.
- Every color token has a dark-mode value. Light and dark must look equally finished.

## Shape and color

- Corners: 6px on controls (`--radius`), 8px on panels (`--radius-lg`), and 12px on dialogs and sheets (`--radius-xl`). Borders: 1px.
- No gradients, glows, or decorative color. Shadows are quiet, and only on raised layers such as menus and tooltips.
- Blue is for links, focus, and selection only. Status colors (success, warning, error) are for status only.

## Type

- The system font stack (`--font`). The mono stack (`--mono`) only for data.
- Sentence case everywhere. In help text, UI labels are in bold.

## App icon

The app icon is a white card in front of a gray card, with a blue sprout on the front card: a deck and a seed, for the name Deckseed. It replaced the three cascading cards on 2 December 2026, when the app was renamed from Cascade. `icons/icon.svg` is the source. `scripts/make-icons.js` draws the same shapes into the PNG files, so change both together and run `node scripts/make-icons.js`.

## Buttons and icons

- One primary button per view: black in light mode, white in dark mode. The rest are secondary.
- Most buttons have an icon and a text label. Never use an icon without a label, and never let the label become a tooltip only.
- Draw icons as inline SVG in the style of [Primer Octicons](https://primer.style/octicons/): a 16px grid, a single stroke weight, and `currentColor`. Hide the icon from screen readers (`aria-hidden="true"`), because the label names the button.

## Motion

- Subtle: short fades for panels, menus, and messages, about 150 ms.
- No motion when `prefers-reduced-motion: reduce` is set.
- Never animate a card image.

## Density

- Balanced, with big cards by default.
- Nerd mode adds detail and makes the cards smaller. Extra data such as prices, salt scores, and bracket tags waits for nerd mode or **Details**.
- In combos: compact in the results, big on the combo itself.

## Filters

- The basic filters are always shown. The rest are in groups that open and close (Card, Creature, Printing, and Popularity), chosen on 20 November 2026. A group starts closed, says how many of its filters are on, and opens when a preset turns one on.
- Commander-type formats tick **Use color identity**, and a color ticked with the mode on **Any** picks **At most** with identity or **At least** without it, chosen on 24 November 2026. Lands have no color, so without identity a search for green lands finds almost no lands, mostly double-faced cards.
- **Clear all filters** sits after the filter chips and removes every filter, down to "No filters: any card", added on 25 November 2026. **Undo clear all** takes its place and gets focus until the filters change again.
- Choosing a preset applies it at once, with no **Apply** button. The **Preset** list names the preset that matches the filters, or says **Custom filters**. Chosen on 25 November 2026, after presets seemed not to work.
- Spicy means rarely played, by EDHREC rank. Ticking several creature abilities finds cards with all of them.
- A real meta filter waits for a data source: [issue #37](https://github.com/armstrongl/scryfall-app/issues/37).

## Buying cards

Chosen on 24 November 2026:

- A card in **Discover** gets a **Buy** link to Scryfall's TCGplayer link, which carries Scryfall's affiliate code. Its price shows only in nerd mode, like other prices.
- Discover buys one card at a time. To buy many, add them to a list and use **Buy cards**.
- **Buy cards** on a list opens TCGplayer Mass Entry and the Card Kingdom Deck Builder, and has **Copy** for any other store. Basic lands start left out, with a checkbox to add them.

## Card images

Never crop, clip, cover, stretch, filter, or transform a card image, and never put an element over one. Every marker, such as **Saved in**, goes in the caption below the image. Nothing is fixed or sticky over the page, because it would cover cards while the page scrolls: the deck mode bar sits above the results on every screen (issue #39), and the only sticky element is the inspector in its own column.

## Layout and access

- Phone first. Then tablet and desktop: the app is used on an iPhone, an iPad, and a Mac.
- Tap targets are at least 44px (`--tap`). Nothing scrolls sideways at 390px.
- Every control has a label. Every status message goes through `announce()`. Focus is always visible.

## Copy

- Plain words. No Scryfall query syntax in the main interface: filter chips, Explore, results, and history. Name searches in plain words, as filter chips do, and offer **Open on Scryfall**. Syntax is fine in the **Scryfall search** field, its hint, and Scryfall's warnings about a typed query.
- A control says what it does: **Export for Arena**, not **Export**.
- A tooltip says what a control does, or what a field means, in one or two short sentences. Give a button or link one with `withTip()`, and a field or setting a ? button with `infoTip()`, both in `src/ui/dom.js`. The text goes in `TIPS` in `src/docs.js`.
- Buttons show their tooltips on hover and keyboard focus. A ? button also shows its tooltip on click or tap, so it works on touch screens. Escape hides tooltips, and in a dialog the first Escape closes only the tooltip.
- A tooltip never holds the only copy of something: the help pages say it too. Never put one on a card tile: `placeTip()` keeps tooltips off card images, but a tile has no room for one.
- Link from the app to its help page with `helpLink()`. The text starts with "Learn more about". In a dialog, call `closeOnHelpLink()` so the dialog closes first.
- `docs/ui-copy.md` indexes every text the app shows. Rebuild it with `node scripts/ui-copy.mjs` after a copy change, and read its diff.

Issue #11 applies the icon and motion rules to the app.
