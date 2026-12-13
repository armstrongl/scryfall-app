// The MTG Arena wildcard cost of a deck (issue #16). Pure module.
//
// MTG Arena charges the wildcard of the lowest rarity a card has ever had on
// Arena, for every printing of it:
// https://magic.wizards.com/en/news/mtg-arena/upcoming-improvements-to-reprints
// A saved card keeps one printing, so the cost needs the card's other Arena
// printings: arenaPrintingsQueries() builds the searches, and
// lowestArenaRarities() reads their results.

import { cardKey } from "./cards.js";
import { isBrawlFormat } from "./lists.js";

/** The rarities a wildcard can craft, from the most to the least valuable. */
export const WILDCARD_RARITIES = ["mythic", "rare", "uncommon", "common"];

/**
 * The basic lands that MTG Arena gives without limit. Snow-covered basics and
 * Wastes are basic lands too, but Arena treats them as cards to collect, so
 * they go through the lookup like any other card.
 */
export const FREE_BASICS = new Set(["Plains", "Island", "Swamp", "Mountain", "Forest"]);

/** Oracle IDs per search, which keeps each query short. */
export const PRINTINGS_BATCH_SIZE = 20;

/**
 * The sections a deck needs on MTG Arena: the main deck and sideboard in
 * Standard, and the commander and main deck in Brawl. Maybe never counts.
 * @param {string} format
 * @returns {import("./config.js").Section[]}
 */
export function wildcardSections(format) {
  return isBrawlFormat(format) ? ["commander", "main"] : ["main", "sideboard"];
}

/** The entries that cost wildcards: counted sections, without the free basic lands. */
function costEntries(list) {
  const sections = wildcardSections(list.format);
  return list.entries.filter((e) => sections.includes(e.section) && !(e.card.isBasicLand && FREE_BASICS.has(e.card.name)));
}

/**
 * Searches that find every MTG Arena printing of the deck's cards, with
 * PRINTINGS_BATCH_SIZE cards per search. Send each with unique=prints.
 * @param {{format: string, entries: import("./lists.js").Entry[]}} list
 * @returns {string[]}
 */
export function arenaPrintingsQueries(list) {
  const ids = [...new Set(costEntries(list).map((e) => e.card.oracleId).filter(Boolean))];
  const out = [];
  for (let i = 0; i < ids.length; i += PRINTINGS_BATCH_SIZE) {
    const terms = ids.slice(i, i + PRINTINGS_BATCH_SIZE).map((id) => `oracleid:${id}`);
    out.push(`game:arena (${terms.join(" or ")})`);
  }
  return out;
}

/**
 * The lowest wildcard rarity of each card, by Oracle ID, from Card objects
 * of its MTG Arena printings. A rarity that no wildcard crafts, such as
 * special or bonus, is left out.
 * @param {any[]} cards
 * @returns {Map<string, string>}
 */
export function lowestArenaRarities(cards) {
  const out = new Map();
  for (const card of cards) {
    const id = card.oracle_id ?? card.card_faces?.[0]?.oracle_id;
    const rank = WILDCARD_RARITIES.indexOf(card.rarity);
    if (!id || rank < 0) continue;
    const old = out.get(id);
    if (old === undefined || rank > WILDCARD_RARITIES.indexOf(old)) out.set(id, card.rarity);
  }
  return out;
}

/**
 * The wildcards needed to build the deck on MTG Arena, counting every copy.
 * Copies of one card count together across sections and printings.
 * @param {{format: string, entries: import("./lists.js").Entry[]}} list
 * @param {Map<string, string>} lowest From lowestArenaRarities().
 * @returns {{
 *   counts: Record<string, number>,
 *   cards: {name: string, rarity: string, copies: number}[],
 *   notOnArena: {name: string, copies: number}[],
 * }} `cards` is in rarity order, then by name. `notOnArena` lists the cards
 *   with no Arena printing at a wildcard rarity.
 */
export function wildcardCost(list, lowest) {
  /** @type {Map<string, {name: string, oracleId: string|null, copies: number}>} */
  const byKey = new Map();
  for (const e of costEntries(list)) {
    const key = cardKey(e.card);
    const item = byKey.get(key) ?? { name: e.card.name, oracleId: e.card.oracleId, copies: 0 };
    item.copies += e.quantity;
    byKey.set(key, item);
  }
  const counts = Object.fromEntries(WILDCARD_RARITIES.map((r) => [r, 0]));
  const cards = [];
  const notOnArena = [];
  for (const item of byKey.values()) {
    const rarity = item.oracleId ? lowest.get(item.oracleId) : undefined;
    if (!rarity) {
      notOnArena.push({ name: item.name, copies: item.copies });
      continue;
    }
    counts[rarity] += item.copies;
    cards.push({ name: item.name, rarity, copies: item.copies });
  }
  const byName = (a, b) => a.name.localeCompare(b.name);
  cards.sort((a, b) => WILDCARD_RARITIES.indexOf(a.rarity) - WILDCARD_RARITIES.indexOf(b.rarity) || byName(a, b));
  notOnArena.sort(byName);
  return { counts, cards, notOnArena };
}

/**
 * A key for the part of a deck that the cost reads: its format and the
 * counted cards and quantities. A checked cost belongs to this key, so a
 * change to the deck makes it stale.
 * @param {{format: string, entries: import("./lists.js").Entry[]}} list
 */
export function costKey(list) {
  const parts = costEntries(list).map((e) => `${cardKey(e.card)}:${e.quantity}`).sort();
  return `${list.format}|${parts.join(",")}`;
}

/**
 * The counts in words, most valuable first: "4 mythic, 7 rare, 2 uncommon,
 * and 0 common wildcards".
 * @param {Record<string, number>} counts
 */
export function wildcardSummary(counts) {
  const parts = WILDCARD_RARITIES.map((r) => `${counts[r] ?? 0} ${r}`);
  return `${parts.slice(0, -1).join(", ")}, and ${parts.at(-1)} wildcards`;
}
