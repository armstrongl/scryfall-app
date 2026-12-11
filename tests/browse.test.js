import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadMessage } from "../src/browse.js";

const n = (x) => new Intl.NumberFormat().format(x);

test("loadMessage: the first page says how many cards show of the total", () => {
  assert.equal(loadMessage({ before: 0, shown: 175, total: 600 }), "Showing 175 of 600 cards.");
  assert.equal(loadMessage({ before: 0, shown: 1, total: 1 }), "Showing 1 of 1 card.");
});

test("loadMessage: a first page with no total says how many cards show", () => {
  assert.equal(loadMessage({ before: 0, shown: 40, total: null }), "Showing 40 cards.");
});

test("loadMessage: Load more says how many cards came and how many show", () => {
  assert.equal(loadMessage({ before: 175, shown: 350, total: 600 }), "Loaded 175 more cards, 350 of 600 shown.");
  assert.equal(loadMessage({ before: 350, shown: 351, total: 351 }), "Loaded 1 more card, 351 of 351 shown.");
  assert.equal(loadMessage({ before: 175, shown: 350, total: null }), "Loaded 175 more cards, 350 shown.");
});

test("loadMessage: numbers use the same format as the status line", () => {
  assert.equal(loadMessage({ before: 175, shown: 350, total: 12345 }), `Loaded 175 more cards, 350 of ${n(12345)} shown.`);
});

// The Browse status line shows the same news that announce() speaks. As a
// live region it made screen readers hear each load twice (issue #81).
test("the Browse status line is not a live region", () => {
  const src = readFileSync(new URL("../src/ui/discover.js", import.meta.url), "utf8");
  const line = src.split("\n").find((l) => /const browseStatus = h\(/.test(l));
  assert.ok(line, "browseStatus is built in src/ui/discover.js");
  assert.doesNotMatch(line, /aria-live/);
});

test("Browse marks the results busy while cards load", () => {
  const src = readFileSync(new URL("../src/ui/discover.js", import.meta.url), "utf8");
  assert.match(src, /results\.setAttribute\("aria-busy", "true"\)/);
  assert.match(src, /results\.removeAttribute\("aria-busy"\)/);
});
