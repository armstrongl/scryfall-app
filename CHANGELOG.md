# Changelog

The notable changes to Deckseed, newest first. The app on [GitHub Pages](https://armstrongl.github.io/scryfall-app/) updates each time a change reaches `main`, so entries go by date, not by version number. Each entry links to its pull request, or to its commit for the early changes that went straight to `main`.

Sections:

- **Added**, **Changed**, **Fixed**, and **Removed** cover what someone using the app sees.
- **Project** covers changes for people and agents who work on the code: tests, scripts, and agent instructions.

## 13 December 2026

### Added

- **Deck stats** has **Check wildcard cost**, which counts the mythic, rare, uncommon, and common wildcards needed to build the deck on MTG Arena. Each card costs the wildcard of the lowest rarity it has had on Arena, so a rare reprinted as an uncommon costs an uncommon. ([#97](https://github.com/armstrongl/scryfall-app/pull/97))

### Project

- Unit tests in `tests/wildcards.test.js`, a test for `searchAll()` in `tests/scryfall.test.js`, and browser checks for the wildcard cost in `scripts/check-ui.mjs`. ([#97](https://github.com/armstrongl/scryfall-app/pull/97))

## 10 December 2026

### Changed

- **Export for Arena** writes the list name in an **About** block at the start of the text, so the deck keeps its name in MTG Arena. A collection exports too, with every card except **Maybe** in the main deck. ([#95](https://github.com/armstrongl/scryfall-app/pull/95))

### Fixed

- A screen reader now hears one message each time Browse loads cards, such as "Loaded 175 more cards, 350 of 600 shown." It no longer hears the same news twice, or "Loading page 2…" first. ([#96](https://github.com/armstrongl/scryfall-app/pull/96))

### Project

- Unit tests for the Browse load message in `tests/browse.test.js`, and browser checks for **Load more** in `scripts/check-ui.mjs`. ([#96](https://github.com/armstrongl/scryfall-app/pull/96))

- CodeQL code scanning of the JavaScript on every pull request, on each push to `main`, and once a week, in `.github/workflows/codeql.yml`. It isn't one of the required checks. ([#93](https://github.com/armstrongl/scryfall-app/pull/93))
- The voice word lists in `scripts/voice.mjs` no longer flag "developer tools", "owner and name", "I-beam", "@me", the card "Mine, Mine, Mine!", or "US" in capitals. The `pr-text` check, the voice tests, and the hooks all use these lists. ([#92](https://github.com/armstrongl/scryfall-app/pull/92))

## 2 December 2026

### Changed

- The app is now called Deckseed, with a new icon: a card in front of a deck, with a sprout on the front card. Saved lists, backups, and GitHub sync keep working, and the address of the app doesn't change. An app on the Home Screen keeps its old icon until it is added again. ([#91](https://github.com/armstrongl/scryfall-app/pull/91))

### Project

- Tests for the app name in `index.html` and `manifest.webmanifest`, and for the old name in the app and its docs. `scripts/make-icons.js` draws the new icon. ([#91](https://github.com/armstrongl/scryfall-app/pull/91))

## 25 November 2026

### Added

- More built-in presets in **Discover**: **Commander**, **Commander: under $2 a card**, **Commander: staples**, **Commander: commanders**, **Commander: non-basic lands**, and **Commander: colorless cards**, plus **non-basic lands** presets for **Arena Standard** and **Arena Brawl**. The Commander presets read colors as color identity. ([#68](https://github.com/armstrongl/scryfall-app/pull/68))
- **Clear all filters** in **Discover**, after the filter chips. It removes every filter, including **Scryfall search**, so any card matches. **Undo clear all** then takes its place and puts the filters back, until you change a filter. **Show cards** in Browse with no filters now asks for a filter instead of sending an empty search. ([#66](https://github.com/armstrongl/scryfall-app/pull/66))
- A built-in **Newest Standard set** preset in **Discover**. It finds the cards in the newest set that is legal in Standard on MTG Arena, and its name shows the set, for example **Newest Standard set: Star Trek**. The app gets the set from Scryfall when it opens. ([#60](https://github.com/armstrongl/scryfall-app/pull/60))
- **Duplicate** in the **More** menu of every list. It makes a new list with the same cards, kind, and format, named after the list with (copy) at the end, and opens it. Changes to the copy don't change the first list, and GitHub sync adds the copy as a new list. ([#58](https://github.com/armstrongl/scryfall-app/pull/58))
- **Sample hand** on every deck. It shuffles the main deck and draws 7 cards. **Draw a card** draws for the next turns, and **Mulligan** follows the London mulligan: draw 7 new cards, then select **Put on bottom** under one card for each mulligan. In Brawl, the first mulligan is free. The panel also shows the odds of 2 to 4 lands in the opening hand, of a land to play each turn up to turn 4, and of a card with mana value 2 by turn 2, on the play and on the draw. ([#63](https://github.com/armstrongl/scryfall-app/pull/63))
- **Import deck** in **Lists**. Paste the text from the **Export** button in MTG Arena, or a deck list from a site such as MTGGoldfish or Untapped.gg, and choose a new list or an existing one, and the format. The app finds the cards on Scryfall, keeps the printing when a line has a set code and collector number, and shows each line that didn't match, to fix or skip before you save. Text from **Export for Arena** imports back to the same cards. ([#64](https://github.com/armstrongl/scryfall-app/pull/64))
- Deck mode in **Discover**. Choose a deck in the **Deck** menu, or select **Edit in Discover** on a deck in **Lists**. Each card then shows how many copies are in the deck, with **−** and **+** under the type line, and **Undo** after removing the last copy. A bar above the cards shows the deck's count, such as "58 of 60", and the problems that the deck checks find. It also has **Adds to** for the section, **Hide cards in the deck**, **Open deck**, and **Stop**. Deck mode starts from the deck's format and colors, and **+** stops at the copy limit. The chosen deck stays on this device only. ([#56](https://github.com/armstrongl/scryfall-app/pull/56))

### Fixed

- Choosing a preset now applies it at once, and the **Apply** button is gone. Before, a preset did nothing until **Apply** was also selected. The **Preset** list now names the preset that matches the filters, also after a reload, or says **Custom filters**. Before, it kept the name of the last preset chosen. ([#68](https://github.com/armstrongl/scryfall-app/pull/68))

### Project

- The new pure module `src/presets.js` with unit tests, browser checks in `presets()` for every built-in preset, saving, deleting, **Custom filters**, and a reload, and a live check of each preset in `scripts/check-api.mjs`. ([#68](https://github.com/armstrongl/scryfall-app/pull/68))
- Five new rules files for agents, each loaded with the files it covers: decks and formats, card data, UI behavior, browser tests, and agent tooling. The shipping rule has a new section on work beside other agents, with the one statement of when to use `scripts/scryfall-lock.sh`. A test checks that each rule is listed in `AGENTS.md` with the right paths. ([#67](https://github.com/armstrongl/scryfall-app/pull/67))
- The pure `isEmptyCriteria()` in `src/query.js` with unit tests, and browser checks in `clearFilters()` for clearing, Undo, focus, the color mode after Undo, and Browse with no filters. ([#66](https://github.com/armstrongl/scryfall-app/pull/66))
- The **issue-sweep** skill in `.agents/skills/`: how to work through the open issues with one agent per issue, each in its own worktree, and how to keep the agents in step and check each result on GitHub. `scripts/scryfall-lock.sh` lets only one process at a time on a computer send Scryfall requests, so that parallel browser tests don't double the request rate. It has its own tests. ([#65](https://github.com/armstrongl/scryfall-app/pull/65))
- The new pure module `src/deck-import.js`, with unit tests that use a real Arena export and three new real `/cards/collection` fixtures, the client methods `cards()` and `setsBody()`, and browser checks that import a deck, fix and skip lines, and import into an existing list. ([#64](https://github.com/armstrongl/scryfall-app/pull/64))
- Claude Code hooks in `.claude/hooks/`. Before a tool call, a hook blocks a commit message, pull request, issue, or comment that breaks the voice rules, asks before a force push in any form, and blocks an edit that brings Scryfall API calls into a module other than `src/scryfall.js`. When Claude stops with changed files, a hook reminds once to run `npm test`. `.githooks/commit-msg` removes session links from commit messages in any clone, and `tests/api-boundary.test.js` keeps Scryfall API calls in `src/scryfall.js`. ([#62](https://github.com/armstrongl/scryfall-app/pull/62))
- The new pure module `src/hand.js`, with unit tests that check the odds against values computed outside the app, and browser checks for drawing, mulligans, focus, and whole card images in the hand. ([#63](https://github.com/armstrongl/scryfall-app/pull/63))
- Unit tests for choosing the newest Standard set, with the real set list and a new real fixture, browser checks for the preset, and a live check of the rule in `scripts/check-api.mjs`. ([#60](https://github.com/armstrongl/scryfall-app/pull/60))
- Unit tests for `duplicateList()`, a sync test for a copied list, and browser checks that duplicate a list, change the copy, and press **Duplicate** twice quickly. ([#58](https://github.com/armstrongl/scryfall-app/pull/58))
- The agent instructions name Paradev, the new name for Superset, and give the `paradev ws update` command to name a workspace. A test fails when an agent instruction uses the old name. ([#53](https://github.com/armstrongl/scryfall-app/pull/53))
- A new GitHub check, `pr-text`, reads the title, the description, and each commit message of a pull request. It fails on first-person words, third-person words for the person the app is built for, Claude session links, and attribution lines. The word lists are in `scripts/voice.mjs`, shared with the voice tests, and the checks run again when a title or description is edited. ([#55](https://github.com/armstrongl/scryfall-app/pull/55))
- A pure `src/deck-mode.js` module with unit tests, a storage test that keeps deck mode out of backups and sync, and browser checks for deck mode. ([#56](https://github.com/armstrongl/scryfall-app/pull/56))

## 24 November 2026

### Fixed

- A search for lands in Commander now finds lands. Choosing Commander, Brawl, Oathbreaker, or another format built by color identity ticks **Use color identity**, because lands have no color. Before, a search for green lands found only double-faced cards with a green spell on the front. ([#52](https://github.com/armstrongl/scryfall-app/pull/52))
- Ticking a color with the color mode on **Any** now filters by that color. The mode changes to **At most** with color identity, so green finds every card a green deck can play, or to **At least** without it. Before, the color was left out of the search. ([#52](https://github.com/armstrongl/scryfall-app/pull/52))

### Added

- **Buy** on every card in **Discover** that exists in paper. It opens the card on TCGplayer in a new tab, and shows the price in nerd mode. ([#51](https://github.com/armstrongl/scryfall-app/pull/51))
- **Buy cards** on a list. Choose the sections and whether to add basic lands, see an estimated total and the cards left out, and open the list in TCGplayer Mass Entry or the Card Kingdom Deck Builder with every card filled in, or copy it for any other store. ([#51](https://github.com/armstrongl/scryfall-app/pull/51))

### Project

- Unit tests for the color mode rules and browser checks for Commander colors and for checkbox labels. ([#52](https://github.com/armstrongl/scryfall-app/pull/52))
- Tests for the new `src/buy.js`, two real fixtures for a paper card's Arena-only printing and a card made only for Arena, and browser checks for the **Buy** link and the **Buy cards** panel. ([#51](https://github.com/armstrongl/scryfall-app/pull/51))

## 20 November 2026

### Added

- More filters in **Filters**, in four groups that open and close and show how many of their filters are on. **Card**: what the card does (such as creature removal, ramp, or card draw), number of abilities, and **Can be your commander**. **Creature**: creature abilities such as flying and trample, power, and toughness. **Printing**: the years a card was first printed, one or more sets, and the highest paper price. **Popularity**: **Staples**, **Popular**, or **Spicy** (rarely played), by EDHREC rank. Each one shows as a chip in plain words. ([#38](https://github.com/armstrongl/scryfall-app/pull/38))

### Changed

- **Keyword ability** and **Rules text** moved into the **Card** group of **Filters**. ([#38](https://github.com/armstrongl/scryfall-app/pull/38))

### Project

- Browser checks for the new filters, live API checks for each new search term, and a real Scryfall set list as a test fixture. The changelog check tests no longer stop when commit signing is on. ([#38](https://github.com/armstrongl/scryfall-app/pull/38))

## 12 November 2026

### Added

- **Export to GitHub** and **Choose a backup on GitHub**, in **Data**, while sync is connected. A full backup, with history and every setting, goes to a new dated file in the `backups` folder of the sync repository, and any backup there can be imported with **Merge** or **Replace**. ([#36](https://github.com/armstrongl/scryfall-app/pull/36))

- **Sync with GitHub**, in **Data**. Lists, custom presets, and three settings (nerd mode, Draw or Browse, and the Browse sort) sync between devices through one file in a private GitHub repository. Connect with the repository name and a fine-grained token. The app syncs when it opens, when it comes back into view after a minute, a few seconds after a change, and from **Sync now**. **Disconnect** deletes the token from the browser. History and the last search stay on each device. A new **Sync with GitHub** help page explains the setup. ([#32](https://github.com/armstrongl/scryfall-app/pull/32))

### Changed

- Deleting a list or a custom preset now leaves a deletion marker, so that the delete reaches other devices. ([#32](https://github.com/armstrongl/scryfall-app/pull/32))
- While sync is connected, **Replace all data** also replaces the data on GitHub, and so on every connected device. ([#32](https://github.com/armstrongl/scryfall-app/pull/32))
- Backups are schema 3, and schema 1 and 2 backups still import. ([#32](https://github.com/armstrongl/scryfall-app/pull/32))

### Project

- GitHub checks on every pull request: `npm test`, and a changelog entry linked to the pull request. A `no-changelog` label skips the changelog check. ([#34](https://github.com/armstrongl/scryfall-app/pull/34))
- This changelog, with tests that fail when an entry has no link or a merged pull request has no entry. ([#33](https://github.com/armstrongl/scryfall-app/pull/33))

## 7 November 2026

### Added

- **Combos**: an Explore tab, a details link, and **Find combos** for a list, all linking to [Commander Spellbook](https://commanderspellbook.com). A new **Combos** help page explains the bracket tags and combo terms. ([#6](https://github.com/armstrongl/scryfall-app/pull/6))
- **Glossary**, a help page with 35 linked terms. ([#12](https://github.com/armstrongl/scryfall-app/pull/12))
- Tooltips on buttons, **?** buttons on fields, and **Learn more** links from the app to its help pages. ([#12](https://github.com/armstrongl/scryfall-app/pull/12))
- Links in the help pages to Wizards of the Coast, Scryfall, Commander Spellbook, and the MTG Wiki, between the help pages, and on card names. ([#12](https://github.com/armstrongl/scryfall-app/pull/12))
- A **Help** view with seven pages. ([#3](https://github.com/armstrongl/scryfall-app/pull/3))

### Changed

- The app is now called Cascade, with a new icon. ([#3](https://github.com/armstrongl/scryfall-app/pull/3))
- A cleaner look, in the style of GitHub's Primer and Vercel's Geist: neutral grays, the system font, and a blue accent. ([#3](https://github.com/armstrongl/scryfall-app/pull/3))
- Draw takes up to 30 cards, up from 10. Redraws prefer cards that weren't drawn recently for the same search. ([#3](https://github.com/armstrongl/scryfall-app/pull/3))
- Filter chips name an Explore search in plain words, such as "Works with Lotus Cobra". A typed search shows as "Custom search". ([#3](https://github.com/armstrongl/scryfall-app/pull/3))
- The nerd mode tooltip shows on keyboard focus too, and Escape hides it. ([#3](https://github.com/armstrongl/scryfall-app/pull/3))
- The import button "Replace my data" is now **Replace all data**. ([#13](https://github.com/armstrongl/scryfall-app/pull/13))

### Fixed

- The help pages and README match the app again, including **Get started**, the details links, and the filter list. ([#7](https://github.com/armstrongl/scryfall-app/pull/7))

### Removed

- The query display under the results. **Open on Scryfall** stays. ([#3](https://github.com/armstrongl/scryfall-app/pull/3))

### Project

- Agent instructions for every agent, in `AGENTS.md`, `.claude/rules/`, and the shared skills. ([#2](https://github.com/armstrongl/scryfall-app/pull/2), [#13](https://github.com/armstrongl/scryfall-app/pull/13))
- A rule for where raw Scryfall query syntax may appear. ([#8](https://github.com/armstrongl/scryfall-app/pull/8))
- The docs were rewritten in the first person, then made impersonal, with tests that keep them that way. ([#4](https://github.com/armstrongl/scryfall-app/pull/4), [#12](https://github.com/armstrongl/scryfall-app/pull/12), [#13](https://github.com/armstrongl/scryfall-app/pull/13))
- `docs/ui-copy.md`, an index of all interface copy, and `scripts/check-links.mjs`, which checks every help link. ([#12](https://github.com/armstrongl/scryfall-app/pull/12))
- The profile doc is gone. ([#7](https://github.com/armstrongl/scryfall-app/pull/7))

## 5 November 2026

### Added

- **Browse all**: every match for a search, in 11 sort orders, 175 cards at a time. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))
- **Details** for every card, with a keyword glossary, rulings, legality, prices, and buy links, plus a hover inspector on wide screens. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))
- **Explore**: synergies, similar cards, and counters, built on [Scryfall Tagger](https://tagger.scryfall.com) tags. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))
- **Find synergies**: suggested searches for cards that work together. ([ccc393e](https://github.com/armstrongl/scryfall-app/commit/ccc393e))
- **Saved in** markers on cards, **Nerd mode**, filter chips, and an **Arena Brawl** preset. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))
- Standard Brawl and Brawl deck formats, with Brawl checks, a Commander export block, deck stats, and undo after **Remove**. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))
- **Open on Scryfall** for a list. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))

### Changed

- The app was renamed Brewmancer, with a new design. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))
- **Export for Arena** is the main list button. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))
- Backups are schema 2, and schema 1 backups still import. ([#1](https://github.com/armstrongl/scryfall-app/pull/1))

### Project

- Browser tests in `scripts/check-ui.mjs`, and test-driven development as the rule. ([eb1ea17](https://github.com/armstrongl/scryfall-app/commit/eb1ea17))

## 4 November 2026

### Added

- The first version, called Card discovery. It draws random cards that match chosen criteria, from the [Scryfall API](https://scryfall.com/docs/api). ([540be00](https://github.com/armstrongl/scryfall-app/commit/540be00), [d625ac7](https://github.com/armstrongl/scryfall-app/commit/d625ac7), [568fe4b](https://github.com/armstrongl/scryfall-app/commit/568fe4b))
- A criteria builder, pool size, draw history, and presets. ([2e12ee3](https://github.com/armstrongl/scryfall-app/commit/2e12ee3), [0ae23f5](https://github.com/armstrongl/scryfall-app/commit/0ae23f5))
- Lists, and the **Add to list** panel. ([5fb1636](https://github.com/armstrongl/scryfall-app/commit/5fb1636))
- Standard deck checks. ([6b2c674](https://github.com/armstrongl/scryfall-app/commit/6b2c674))
- **Export for Arena**, JSON backup and import, and **Refresh card data**. ([c9bf7d6](https://github.com/armstrongl/scryfall-app/commit/c9bf7d6))

### Project

- The README, `scripts/check-api.mjs`, the build report, and the first agent instructions. ([af6125e](https://github.com/armstrongl/scryfall-app/commit/af6125e), [1886910](https://github.com/armstrongl/scryfall-app/commit/1886910), [04fdb67](https://github.com/armstrongl/scryfall-app/commit/04fdb67))
