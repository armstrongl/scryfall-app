// Tests for the MTG Arena wildcard cost of a deck (issue #16). Real fixtures only.
// MTG Arena charges the wildcard of the lowest rarity a card has ever had on
// Arena, for every printing of it:
// https://magic.wizards.com/en/news/mtg-arena/upcoming-improvements-to-reprints
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeSnapshot } from "../src/cards.js";
import { addCard, createList } from "../src/lists.js";
import {
  FREE_BASICS, PRINTINGS_BATCH_SIZE, WILDCARD_RARITIES,
  arenaPrintingsQueries, costKey, lowestArenaRarities, wildcardCost, wildcardSections, wildcardSummary,
} from "../src/wildcards.js";
import { fakeClock, fixture, snap } from "./helpers.js";

// Which sections count -------------------------------------------------------------
test("Standard counts the main deck and sideboard, Brawl the commander and main deck, and Maybe never", () => {
  assert.deepEqual(wildcardSections("standard"), ["main", "sideboard"]);
  assert.deepEqual(wildcardSections("brawl"), ["commander", "main"]);
  assert.deepEqual(wildcardSections("standardbrawl"), ["commander", "main"]);
  assert.deepEqual(WILDCARD_RARITIES, ["mythic", "rare", "uncommon", "common"]);
});

// The lowest rarity on Arena ---------------------------------------------------------
test("each card gets the lowest rarity of its printings", () => {
  const lowest = lowestArenaRarities([fixture("card-legendary"), fixture("card-normal")]);
  assert.equal(lowest.get(fixture("card-legendary").oracle_id), "rare");
  assert.equal(lowest.get(fixture("card-normal").oracle_id), "common");
});

test("a card printed at two rarities on Arena costs the lower one", () => {
  // Goreclaw, Terror of Qal Sisma: a rare that MTG Arena reprinted as an
  // uncommon, the example in the Wizards announcement above.
  const prints = fixture("search-arena-printings").data;
  const goreclaw = fixture("card-multi-rarity");
  const rarities = new Set(prints.filter((c) => c.oracle_id === goreclaw.oracle_id).map((c) => c.rarity));
  assert.ok(rarities.has("rare") && rarities.has("uncommon"), `rarities: ${[...rarities]}`);
  assert.ok(prints.every((c) => c.games.includes("arena")));
  const lowest = lowestArenaRarities(prints);
  assert.equal(lowest.get(goreclaw.oracle_id), "uncommon");
  assert.equal(lowest.get(fixture("card-normal").oracle_id), "common");
});

test("a rarity that no wildcard crafts, such as special, is left out", () => {
  const page = fixture("search-page").data;
  const snowman = page.find((c) => c.rarity === "special");
  assert.equal(snowman.name, "Goblin Snowman");
  const lowest = lowestArenaRarities(page);
  assert.equal(lowest.has(snowman.oracle_id), false);
  assert.equal(lowest.size, page.length - 1);
});

// The lookup queries -------------------------------------------------------------------
function standardDeck() {
  const clock = fakeClock();
  let list = createList("Goblins", "deck", clock, "standard");
  list = addCard(list, snap("card-legendary"), { quantity: 2 }, clock); // rare
  list = addCard(list, snap("card-planeswalker"), {}, clock); // mythic
  list = addCard(list, snap("card-normal"), { quantity: 3 }, clock); // common
  list = addCard(list, snap("card-normal"), { section: "sideboard" }, clock); // same card, counts together
  list = addCard(list, snap("card-flyer"), { quantity: 3, section: "sideboard" }, clock); // uncommon
  list = addCard(list, snap("card-basic-land"), { quantity: 20 }, clock); // free
  list = addCard(list, snap("card-snow-basic"), { quantity: 2 }, clock); // common: only the five regular basics are free
  list = addCard(list, snap("card-landfall"), {}, clock); // not on Arena
  list = addCard(list, snap("card-split"), { section: "maybe" }, clock); // never counts
  return list;
}

test("the lookup asks for every counted card except the free basic lands, once each, on Arena", () => {
  const queries = arenaPrintingsQueries(standardDeck());
  assert.equal(queries.length, 1);
  const ids = ["card-legendary", "card-planeswalker", "card-normal", "card-flyer", "card-snow-basic", "card-landfall"]
    .map((n) => fixture(n).oracle_id);
  assert.equal(queries[0], `game:arena (${ids.map((id) => `oracleid:${id}`).join(" or ")})`);
});

test("a big deck's lookup is split into batches", () => {
  const clock = fakeClock();
  let list = createList("Big", "deck", clock, "brawl");
  for (const card of fixture("search-page").data) list = addCard(list, makeSnapshot(card, "2026-01-01T00:00:00.000Z"), {}, clock);
  const queries = arenaPrintingsQueries(list);
  const keys = new Set(list.entries.filter((e) => !FREE_BASICS.has(e.card.name)).map((e) => e.card.oracleId));
  assert.equal(queries.length, Math.ceil(keys.size / PRINTINGS_BATCH_SIZE));
  const asked = queries.flatMap((q) => [...q.matchAll(/oracleid:([0-9a-f-]+)/g)].map((m) => m[1]));
  assert.equal(asked.length, keys.size);
  assert.deepEqual(new Set(asked), keys);
  for (const q of queries) assert.ok(q.startsWith("game:arena ("));
});

test("a deck with only basic lands needs no lookup", () => {
  const clock = fakeClock();
  let list = createList("Lands", "deck", clock, "standard");
  list = addCard(list, snap("card-basic-land"), { quantity: 60 }, clock);
  assert.deepEqual(arenaPrintingsQueries(list), []);
});

// The cost -------------------------------------------------------------------------------
test("the cost counts copies by rarity, with the five basic lands free and Maybe left out", () => {
  const list = standardDeck();
  const lowest = lowestArenaRarities(["card-legendary", "card-planeswalker", "card-normal", "card-flyer", "card-snow-basic"].map(fixture));
  const cost = wildcardCost(list, lowest);
  assert.deepEqual(cost.counts, { mythic: 1, rare: 2, uncommon: 3, common: 6 });
  assert.deepEqual(cost.cards.map((c) => [c.name, c.rarity, c.copies]), [
    ["Teferi, Hero of Dominaria", "mythic", 1],
    ["Krenko, Mob Boss", "rare", 2],
    ["Serra Angel", "uncommon", 3],
    ["Llanowar Elves", "common", 4],
    ["Snow-Covered Forest", "common", 2],
  ]);
  assert.deepEqual(cost.notOnArena.map((c) => [c.name, c.copies]), [["Lotus Cobra", 1]]);
});

test("the cost uses the looked-up rarity, not the rarity of the saved printing", () => {
  const goreclaw = fixture("card-multi-rarity");
  const clock = fakeClock();
  let list = createList("Dinos", "deck", clock, "standard");
  list = addCard(list, snap("card-multi-rarity", { rarity: "rare" }), { quantity: 4 }, clock);
  const cost = wildcardCost(list, lowestArenaRarities(fixture("search-arena-printings").data));
  assert.equal(cost.cards[0].name, goreclaw.name);
  assert.equal(cost.cards[0].rarity, "uncommon");
  assert.deepEqual(cost.counts, { mythic: 0, rare: 0, uncommon: 4, common: 0 });
});

test("Brawl counts the commander and the main deck only", () => {
  const clock = fakeClock();
  let list = createList("Krenko", "deck", clock, "brawl");
  list = addCard(list, snap("card-legendary"), { section: "commander" }, clock);
  list = addCard(list, snap("card-normal"), {}, clock);
  list = addCard(list, snap("card-flyer"), { section: "maybe" }, clock);
  const lowest = lowestArenaRarities(["card-legendary", "card-normal", "card-flyer"].map(fixture));
  assert.deepEqual(wildcardCost(list, lowest).counts, { mythic: 0, rare: 1, uncommon: 0, common: 1 });
});

test("a card with no Oracle ID is not asked for, and is listed apart", () => {
  const clock = fakeClock();
  let list = createList("Odd", "deck", clock, "standard");
  list = addCard(list, snap("card-normal", { oracleId: null }), { quantity: 2 }, clock);
  assert.deepEqual(arenaPrintingsQueries(list), []);
  const cost = wildcardCost(list, new Map());
  assert.deepEqual(cost.counts, { mythic: 0, rare: 0, uncommon: 0, common: 0 });
  assert.deepEqual(cost.notOnArena.map((c) => [c.name, c.copies]), [["Llanowar Elves", 2]]);
});

test("an empty deck costs nothing", () => {
  const list = createList("Empty", "deck", fakeClock(), "standard");
  const cost = wildcardCost(list, new Map());
  assert.deepEqual(cost.counts, { mythic: 0, rare: 0, uncommon: 0, common: 0 });
  assert.deepEqual(cost.cards, []);
  assert.deepEqual(cost.notOnArena, []);
});

test("the summary names every rarity, most valuable first, as MTG Arena shows wildcards", () => {
  assert.equal(wildcardSummary({ mythic: 4, rare: 7, uncommon: 2, common: 0 }), "4 mythic, 7 rare, 2 uncommon, and 0 common wildcards");
  assert.equal(wildcardSummary({ mythic: 0, rare: 1, uncommon: 0, common: 0 }), "0 mythic, 1 rare, 0 uncommon, and 0 common wildcards");
});

// Stale results ------------------------------------------------------------------------
test("the cost key changes when a counted card or quantity changes, not for Maybe or notes", () => {
  const list = standardDeck();
  const key = costKey(list);
  const llanowar = list.entries.find((e) => e.card.name === "Llanowar Elves" && e.section === "main");
  const more = { ...list, entries: list.entries.map((e) => (e === llanowar ? { ...e, quantity: 4 } : e)) };
  assert.notEqual(costKey(more), key);
  const moved = { ...list, entries: list.entries.map((e) => (e === llanowar ? { ...e, section: "maybe" } : e)) };
  assert.notEqual(costKey(moved), key);
  const noted = { ...list, entries: list.entries.map((e) => (e === llanowar ? { ...e, note: "x" } : e)) };
  assert.equal(costKey(noted), key);
  const maybe = list.entries.find((e) => e.section === "maybe");
  const maybeMore = { ...list, entries: list.entries.map((e) => (e === maybe ? { ...e, quantity: 3 } : e)) };
  assert.equal(costKey(maybeMore), key);
  assert.notEqual(costKey({ ...list, format: "brawl" }), key);
});
