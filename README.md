# Deckseed

Deckseed helps you discover Magic: The Gathering cards, learn what they do, and see how they work together. You can draw random cards or browse every card that matches your filters. You can find synergies, similar cards, and counters for any card, find combos on [Commander Spellbook](https://commanderspellbook.com), save cards to lists, check Standard and Brawl decks, import and export decks for MTG Arena, and buy the cards in paper. The app runs in your browser and gets card data and images from the [Scryfall API](https://scryfall.com/docs/api). It has no server and no accounts.

Deckseed is a personal app first. It's tuned for Standard and [Brawl](https://magic.wizards.com/en/formats/brawl) on [MTG Arena](https://magic.wizards.com/en/mtgarena), and for discovering cards and how they interact.

## Run the app locally

The app is a static site with no build step. Browsers don't load ES modules from `file://` URLs, so you need a local static server.

1. Open a terminal in the repository folder.
2. Start a server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open <http://localhost:8000/> in your browser.

The app uses relative URLs, so it also works from a subpath, for example `http://localhost:8000/some/folder/`.

## Use the app

The app has four views: **Discover**, **Lists**, **Data**, and **Help**. On a phone, they're in the row of tabs under the app name. **Help** has short pages on every feature, built into the app, with links to the sites, formats, and terms they mention, and a **Glossary** of Magic terms. Point at a button, or move the keyboard focus to it, to see a tooltip that says what it does. To see what a filter or setting means, select **?** next to it. **Learn more** links open the help page for that part of the app.

Turn on **Nerd mode** at the top of the page to see more on every card: mana value, power and toughness, set and rarity, release date, price, EDHREC rank, and legality in Standard and Brawl. Cards get smaller, so more fit on the screen. To see what nerd mode does, point at the switch or move the keyboard focus to it.

### Find cards

1. Open **Discover**.
2. Choose a preset, or select **Filters** to choose format, game, colors, card types, type line text, mana value, rarity, or Scryfall search syntax (**Scryfall search**). More filters are in four groups that open and close:
   - **Card**: what the card does (such as creature removal, ramp, or card draw), the number of abilities, keywords, rules text, and **Can be your commander**.
   - **Creature**: creature abilities such as flying and trample (a card must have every one you tick), power, and toughness.
   - **Printing**: the years the card was first printed, one or more sets, and the highest paper price.
   - **Popularity**: **Staples**, **Popular**, or **Spicy** (rarely played), by [EDHREC](https://edhrec.com) rank in Commander decks.

   Each active filter shows as a chip in plain words. Scryfall search syntax that you type shows as **Custom search**, and a search from Explore says where it came from, for example "Works with Lotus Cobra". To remove a filter, select **×** on its chip. To remove them all, select **Clear all filters**. The app shows how many cards match. To see the same search on the Scryfall website, select **Open on Scryfall**.
3. Choose how to see cards:
   - **Draw random** draws 1 to 30 random cards. When you draw again with the same filters, the app prefers cards you haven't drawn recently for that search. If there aren't enough new cards, it fills the draw with recent ones and says how many. If 175 cards or fewer match, the app gets them all in one request and draws from them. Otherwise it asks Scryfall for one random card at a time, at most two a second.
   - **Browse all** lists every match, in the order you choose: name, mana value, release date, rarity, color, set, popularity (EDHREC rank), price, power, toughness, or artist. Select **Show cards**. The app loads 175 cards at a time. Select **Load more** for the next 175.

Choosing a preset replaces the filters at once. The **Preset** list names the preset that matches the filters, or says **Custom filters**. The built-in presets are **Arena Standard** (cards legal in Standard on MTG Arena), **Arena Brawl** (cards legal in Brawl on MTG Arena, with colors read as color identity), a **non-basic lands** preset for each, and **Newest Standard set** (the cards in the newest set that is legal in Standard on MTG Arena, named for the set, from Scryfall's [set list](https://scryfall.com/docs/api/sets)). For [Commander](https://magic.wizards.com/en/formats/commander), with colors read as color identity, they are **Commander**, **Commander: under $2 a card**, **Commander: staples** (the top 1,000 by [EDHREC](https://edhrec.com) rank), **Commander: commanders**, **Commander: non-basic lands**, and **Commander: colorless cards** (colorless identity, not lands). To keep your own filters, select **Save as preset**. Your recent draws are under **Recent draws**.

A card you already saved shows **Saved in** and the name of the list.

### See everything about a card

Select **Details** on a card. The details show:

- The rules text.
- Explanations of the card's keywords, with links to the MTG Wiki.
- The card's official rulings. Select **Show rulings** to load them.
- Legality in the Arena formats.
- The printing, prices, and links to buy the card.
- Links to Scryfall, EDHREC, Gatherer, and the card's combos on Commander Spellbook.

On a wide screen, point at a card or move the keyboard focus to it to see the same details in the panel beside the cards.

### Find synergies, similar cards, counters, and combos

1. Select **Explore** on any card, in Discover or in a list.
2. Choose a tab:
   - **Synergies**: cards that work with this one, such as "Green cards that leverage landfall" or "White cards that benefit from enchantments". They stay in the card's colors.
   - **Similar**: cards that do the same job for a similar cost, share its keywords, or share its type and cost.
   - **Counters**: cards that answer this one, such as creature removal or cards that punish fliers. They're in every color.
   - **Combos**: links to combos with this card on Commander Spellbook, legal in the format of your current search, or in Commander when the search has no format. A legendary creature or planeswalker also gets a link to combos in its colors.
3. Select **Search**. Discover opens with that search in Browse mode, most popular first. It keeps your format and game and leaves out the card itself. Its filter chip names the search, for example "Works with Lotus Cobra: Green cards that leverage landfall".

The searches use [Scryfall Tagger](https://tagger.scryfall.com/) tags, which the community maintains, together with keywords and rules text. Check the results before you build around them.

On the **Combos** tab, select **Open** instead of **Search**. Commander Spellbook opens in a new tab. Formats it doesn't track, such as Historic, show combos legal in Commander.

### Find combos in a list

[Commander Spellbook](https://commanderspellbook.com) is a separate combo database. Its API only accepts browser requests from its own site, so the app links to it and shows none of its data.

1. Open a list in **Lists**, then select **Find combos**.
2. Select **Copy**, then **Open Find My Combos**.
3. Paste the list into the decklist box on their site, then select **Find New Combos**.

Find My Combos shows the combos in the list and the combos it's one card away from. The copied text leaves out the **Maybe** section and puts a Brawl deck's commander after a `// Commanders` line. A Brawl deck with a commander also gets links to combos with the commander and to combos in its colors. The **Combos** help page explains bracket tags, such as Spicy, and combo terms.

### Save cards to a list

1. On a card, select **Add**.
2. Choose one or more lists, or make a new one. Set the quantity and the section: **Main deck**, **Sideboard**, **Maybe**, or **Commander**.
3. Select **Add**.

A list is a **Collection** or a **Deck**. A deck has a format: **Standard**, **Standard Brawl**, or **Brawl**. You can change the kind and the format at any time in the **Lists** view, and the cards stay.

If you remove a card from a list, select **Undo** in the message that appears to put it back.

To try a different build without losing the one that works, open the list, select **More**, then **Duplicate**. The copy has the same cards, kind, and format, and its name ends in (copy). Changes to the copy don't change the first list. It uses the card data saved with the list, so it sends no requests to Scryfall. With GitHub sync on, the copy syncs as a new list.

### Build and export a deck

1. Open **Lists**, then open a list with the kind **Deck**.
2. Choose its **Format**.
3. Read the deck checks:
   - **Standard:** a main deck under 60 cards, a sideboard over 15 cards, more than 4 copies of a card, and cards that aren't legal.
   - **Brawl (100 cards) and Standard Brawl (60 cards):** the commander, the deck size, one copy of each card except basic lands, the commander's color identity, and legality.

   Legality comes from the card data saved with the list. To get current data, select **More**, then **Refresh card data**.
4. Check **Deck stats** for the mana curve, the colored mana symbols, and the card types. To count the wildcards you need to build the deck on MTG Arena, select **Check wildcard cost**. Each card costs a wildcard of the lowest rarity it has had on Arena.
5. To see how the deck might start a game, select **Sample hand**. It shuffles the main deck and draws 7 cards. **Draw a card** draws for the next turns, and **Mulligan** follows the London mulligan: draw 7 new cards, then select **Put on bottom** under one card for each mulligan. In Brawl, the first mulligan is free. The panel also shows the odds of 2 to 4 lands in the opening hand, of a land to play each turn up to turn 4, and of a card with mana value 2 by turn 2. MTG Arena picks best-of-one opening hands in its own way, which Wizards of the Coast hasn't published, so the sample hand doesn't copy it.
6. Select **Export for Arena**, then select **Copy**. The text starts with an **About** block with the list name, so the deck keeps that name in MTG Arena. For a Brawl deck, the text has a Commander block and a Deck block. A collection exports too, with all its cards in the main deck.
7. In MTG Arena, open **Decks**, then select **Import**.

### Import a deck

1. Copy the deck text: from **Export** in MTG Arena, or from a deck site such as [MTGGoldfish](https://www.mtggoldfish.com) or [Untapped.gg](https://mtga.untapped.gg).
2. Open **Lists**, select **Import deck**, and paste the text into **Deck text**.
3. Under **Import into**, choose **A new list** or a list you already have, then choose the **Format**.
4. Select **Look up cards**. The app finds the cards with the Scryfall [collection endpoint](https://scryfall.com/docs/api/cards/collection), through its request queue. A line with a set code and collector number, such as `4 Llanowar Elves (FDN) 227`, keeps that printing. Arena set codes, such as `DAR` for Dominaria, are read from the `arena_code` of each Scryfall set.
5. Fix or skip each line that didn't match, then select **Save list**.

The import reads the **Commander**, **Deck**, **Sideboard**, and **Companion** headers (with or without a count, such as `Deck (60)`), a blank line before the sideboard when the text has no **Sideboard** header, `4x`, set codes in any case, foil marks such as `*F*`, and a **Name** line under **About**. Text from **Export for Arena** imports back to the same cards.

### Work on a deck in Discover

Deck mode keeps one deck in view while you look for cards.

1. In Discover, choose a deck in the **Deck** menu. Or open a deck in **Lists** and select **Edit in Discover**. The filters change to the deck's format and colors, one time.
2. Under each card's type line, select **+** to add a copy or **−** to remove one. **Adds to** in the deck bar sets the section: **Main deck**, **Sideboard**, or **Maybe** for Standard, and **Main deck**, **Commander**, or **Maybe** for Brawl.
3. The deck bar above the cards shows the card count, such as "58 of 60", and the number of problems that the deck checks find.
4. Select **Stop** to end deck mode.

**+** stops at the copy limit. If **−** removes the last copy, select **Undo** on the card. **Hide cards in the deck** leaves out cards already in the deck. The chosen deck is kept on this device only: it doesn't sync and isn't in backups.

To see a whole list on Scryfall, select **Open on Scryfall**. A long list opens in two or more parts, because Scryfall searches have a length limit.

### Buy cards

To buy one card in paper, select **Buy** on the card in **Discover**. The card opens on [TCGplayer](https://www.tcgplayer.com) in a new tab, through Scryfall's link. In nerd mode, **Buy** shows the price. When the card shows a printing that is only on MTG Arena, **Buy** searches TCGplayer for the card by name. A card made only for MTG Arena has no **Buy** link.

To buy many cards, add them to a list, then:

1. Open the list in **Lists**, then select **Buy cards**.
2. Tick the sections to buy. **Commander**, **Main deck**, and **Sideboard** start ticked. **Maybe** and **Basic lands** start unticked.
3. Select **Open on TCGplayer** or **Open on Card Kingdom**. [TCGplayer Mass Entry](https://www.tcgplayer.com/massentry) or the [Card Kingdom Deck Builder](https://www.cardkingdom.com/builder) opens with the list filled in.
4. On the store's page, choose the printing and condition, then add the cards to your cart.

The panel shows an estimated total from the Scryfall prices saved with the list, and names the cards it leaves out. A very long list opens in two or more parts. For any other store, select **Copy** and paste the list into its bulk entry.

## Where your data is stored

Your lists, presets, history, and settings are stored in your browser, on your device. The app has no server and no accounts. To use the same lists on more than one device, turn on sync with GitHub (see the next section).

If you clear your browser's site data for the app, your data is deleted from that browser. To keep a copy, open **Data** and select **Export backup**. To restore it, select a backup file under **Import backup**. You can also use a backup to move your data to another device.

The app sends Scryfall your card searches. It also sends Scryfall IDs: those of a list's cards when you refresh the list, and a card's ID when you select **Show rulings**. When you import a deck, it sends the card names, set codes, and collector numbers from the deck text. It doesn't send list names, notes, or anything else about you. If you turn on sync, it sends your lists, custom presets, and synced settings to your own private repository on [GitHub](https://github.com). When you select **Export to GitHub**, the app also sends a full backup there, with your history and every setting. The app sends GitHub nothing else. The app sends Commander Spellbook nothing: its links put a card name or colors in the address, and you paste a list there yourself. The app sends stores nothing either: the **Buy cards** links put the card names and quantities in the address, and the store gets them only when you open a link. Backups made by this version use backup schema 3, which adds deletion markers for sync. This version also imports schema 1 and 2 backups from earlier versions.

### Sync between devices with GitHub

Sync keeps your lists, custom presets, and some settings (nerd mode, **Draw** or **Browse**, and the **Browse** sort order) in one file in a private GitHub repository. Each device that you connect reads the file, merges it with its own data, and saves the result to the file. History stays on each device.

1. On GitHub, [create a repository](https://github.com/new). Make it **Private**.
2. In the app, open **Data**. Under **Sync with GitHub**, enter the repository as account/name.
3. Select **Create a token**. GitHub opens with the [fine-grained token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) settings filled in. Under **Repository access**, choose only your repository, then select **Generate token**.
4. Paste the token into **Token**, then select **Connect**.
5. Do the same on each other device.

The app syncs when it opens, when you come back to it after a minute, a few seconds after a change, and when you select **Sync now**. Each list syncs as a whole: when the same list changed on two devices between syncs, the copy that changed last wins, and the other device's changes to that list are lost. A delete reaches every device. The token stays in that browser only: it is never in a backup or in the sync file. **Disconnect** deletes it from the browser. The **Sync with GitHub** help page in the app has the details.

While sync is on, **Export to GitHub** under **Backup** saves a full backup (with history and every setting, never the token) as a new file in the repository's `backups` folder. To restore one, select **Choose a backup on GitHub** under **Import backup**. Sync doesn't read or change that folder.

## Project layout

| Path | Contents |
| --- | --- |
| `index.html`, `styles.css` | The page and its styles. |
| `src/main.js` | App startup and navigation between views. |
| `src/config.js` | The app name, API settings, and other constants. |
| `src/scryfall.js` | The Scryfall API client. All API requests go through its queue, which spaces requests at least 500 ms apart. |
| `src/github.js` | The GitHub API client for sync. It is the only code that sends requests to GitHub. |
| `src/query.js`, `src/cards.js`, `src/lists.js`, `src/deck-rules.js`, `src/deck-mode.js`, `src/export.js`, `src/draw.js`, `src/hand.js`, `src/synergy.js`, `src/explore.js`, `src/browse.js`, `src/saved.js`, `src/stats.js`, `src/links.js`, `src/buy.js`, `src/glossary.js`, `src/docs.js`, `src/combos.js`, `src/sync.js`, `src/deck-import.js` | App logic with no DOM code. The tests cover these modules. |
| `src/docs.js` | The help pages shown in the **Help** view, and the text of every tooltip (`TIPS`). |
| `src/storage/` | Data storage in IndexedDB, with a memory fallback, and the sync cycle (`sync.js`). |
| `src/ui/` | The views, including the Help view (`help-view.js`), and the DOM helpers. |
| `tests/` | Unit tests, and saved Scryfall and GitHub responses (`tests/fixtures/`). |
| `scripts/` | Development tools: fixture download, live API checks, browser tests, icon drawing, the interface copy index (`ui-copy.mjs`), the help link check (`check-links.mjs`), the pull request changelog check (`check-changelog.mjs`), the pull request text check (`check-pr-text.mjs`), with the voice word lists it shares with the tests (`voice.mjs`), and the lock that lets one agent at a time send Scryfall requests (`scryfall-lock.sh`). |
| `AGENTS.md`, `CLAUDE.md` | Instructions for coding agents. `AGENTS.md` is read by every agent. `CLAUDE.md` imports it and adds notes for Claude Code. |
| `.claude/rules/` | The detailed rules for agents: GitHub voice, shipping, design, the Scryfall API, storage, help docs, GitHub sync, decks and formats, card data, UI behavior, browser tests, and agent tooling. |
| `.claude/settings.json` | Shared Claude Code settings: no attribution in commits or pull requests, a prompt before any force push, and the hooks. |
| `.claude/hooks/` | Claude Code hooks. They block commit messages and GitHub text that break the voice rules, ask before a force push in any form, keep Scryfall API calls in `src/scryfall.js`, and remind the agent to run the tests. `CLAUDE.md` describes them. |
| `.githooks/commit-msg` | A git hook that removes Claude session links from commit messages. `AGENTS.md` has the command to install it. |
| `.agents/skills/` | Shared agent skills for Codex and Claude Code: **ship**, **plan-with-options**, and **issue-sweep**. `.claude/skills` links here. |
| `PLAN.md`, `REPORT.md` | The v1 plan, and the report on what was built, followed by the design overhaul, the feedback round, the combos work, the docs audit, the agent instructions, the help links and tooltips, GitHub sync, and each change after it, such as the rules files for each area. |
| `CHANGELOG.md` | The notable changes, newest first, with a link to each pull request. |
| `.github/workflows/codeql.yml` | [CodeQL](https://codeql.github.com) code scanning of the JavaScript on every pull request, on each push to `main`, and once a week. It is separate from the three checks and isn't required. Results are under **Security**, then **Code scanning**, on GitHub. [Issue #73](https://github.com/armstrongl/scryfall-app/issues/73) added it. |
| `.github/workflows/check.yml` | The checks GitHub runs on every pull request: `npm test`, a changelog entry linked to the pull request (`scripts/check-changelog.mjs`), and the voice of the title, the description, and each commit message (`scripts/check-pr-text.mjs`). A `no-changelog` label skips the changelog check. Agents merge only when all three pass. [Issue #35](https://github.com/armstrongl/scryfall-app/issues/35) makes them required on GitHub. |
| `docs/ui-copy.md` | The index of all interface copy, for audits. Generated by `scripts/ui-copy.mjs`. |

## Run the tests

The tests use the [Node.js built-in test runner](https://nodejs.org/api/test.html). You need Node.js 20 or later. There are no packages to install.

```sh
npm test
```

You can also run `node --test` directly.

The tests use real Scryfall responses saved in `tests/fixtures/`. To fetch them again, run `scripts/fetch-fixtures.sh`. To repeat the live API checks from section 9 of `PLAN.md`, and to check that every Scryfall Tagger tag that Explore uses still exists, run `node scripts/check-api.mjs`. Both scripts send the headers that Scryfall requires and wait at least 500 ms between requests. When several agents work at once, run them, and the browser tests, through `scripts/scryfall-lock.sh` (for example `scripts/scryfall-lock.sh node scripts/check-api.mjs`), so that only one sends Scryfall requests at a time.

To check that every link in the help pages still works, run `node scripts/check-links.mjs`. It sends one request at a time to each site, at least 500 ms apart.

`docs/ui-copy.md` lists every text the app shows or announces. `npm test` fails when it's out of date. To rebuild it, run `node scripts/ui-copy.mjs`.

### Browser tests

`node scripts/check-ui.mjs` runs the app in headless Chrome at phone width (390 px) and desktop width (1280 px), in light and dark mode. It checks controls, focus, layout, and the card image rules, and it fails if the page logs an error. To run one width only, set `ONLY` to the width, for example `ONLY=390 node scripts/check-ui.mjs`. Add `SCHEME=dark` for dark mode. It uses only Node.js built-ins and the Chrome installed on your computer. If Chrome is somewhere else, set `CHROME_PATH` to its executable. The app sends real Scryfall requests during the tests, through its own request queue. Requests to GitHub never leave the browser: the test script answers them from a fake private repository. Each run starts with an empty browser profile.

## Turn on GitHub Pages

GitHub Pages is turned on once, by hand. Agents don't change these settings. For details, see [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

1. On GitHub, open the repository, then select **Settings**.
2. In the sidebar, select **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and the folder to `/ (root)`, then select **Save**.
5. After a few minutes, the site is at `https://<user>.github.io/<repository>/`.

## Add the app to the Home Screen on iPhone

Safari deletes all of a site's stored data, including your lists, after 7 days of Safari use without a visit to that site. A web app on the Home Screen has its own counter, which resets each time you open the app. For details, see [WebKit's post on the 7-day cap](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/).

To keep your lists:

1. Open the app in Safari.
2. Select the **Share** button.
3. Select **Add to Home Screen**, then select **Add**.
4. Open the app from the Home Screen icon from now on.

Also export a backup from the **Data** view from time to time, or turn on sync with GitHub. The app reminds you after your lists or presets change, if you've never backed up or your last backup is more than 14 days old.

## Change the app name

The app name is in one constant: `APP_NAME` in `src/config.js`. The page title, header, Fan Content notice, and help pages use it at run time.

The name also appears in files that load before the JavaScript runs. Change it in these places too:

- `index.html`: the `<title>` element, the header text, and the footer notice.
- `index.html`: also the `apple-mobile-web-app-title` meta element and the Scryfall line in the footer.
- `manifest.webmanifest`: `name` and `short_name`.
- `scripts/check-ui.mjs` and `tests/docs.test.js`: the checks for the name.

The name must not contain "Scryfall". Don't change `APP_ID` in `src/config.js`, because backup files use it.

## Credits

Card data and images are from [Scryfall](https://scryfall.com). Deckseed is not made by or endorsed by Scryfall.

Combo searches link to [Commander Spellbook](https://commanderspellbook.com). Deckseed is not made by or endorsed by Commander Spellbook.

Deckseed is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.
