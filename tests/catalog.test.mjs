import test from "node:test";
import assert from "node:assert/strict";
import { find } from "../src/lib/search.js";
import data from "../src/data/fkko.json" with { type: "json" };
const entries = data.entries.map(({ code, variants }) => [
  code,
  ...variants.map((v) => v.name),
]);
test("source integrity", () => {
  assert.equal(new Set(entries.map((e) => e[0])).size, 1488);
  assert.equal(data.conflicts.length, 15);
  const rows = new Map();
  for (const e of data.entries)
    for (const v of e.variants)
      for (const n of v.sourceRows) rows.set(n, e.code);
  assert.equal(rows.size, 1661);
  assert.deepEqual(
    [1, 831, 1160, 1161, 1661].map((n) => rows.get(n)),
    ["15211001215", "82621001514", "72111111204", "72111111204", "43414101205"],
  );
});
for (const [query, count, code, prefix] of [
  ["", 1488],
  ["81110001495", 1],
  ["811 100 01 495", 1],
  ["ЗЕМЛЕРОЙНЫХ", 1, "81110001495"],
  ["72111111204", 1],
  ["корчевания пней", 1, "15211002215"],
  ["99999999999", 0],
  ["пней", 0, null, "811"],
]) {
  test("search " + query, () => {
    const found = find(entries, query, prefix);
    assert.equal(found.length, count);
    if (code) assert.equal(found[0][0], code);
  });
}
test("ё and aliases", () =>
  assert.equal(find([["123", "Ёлка", "сосна"]], "елка СОСНА").length, 1));
