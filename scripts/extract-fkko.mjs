// node tools/extract-fkko.mjs [local-table.tsv] > fkko.json
// Without TSV install playwright and Chromium first. Review changes in counts manually.
import { readFile } from "node:fs/promises";
let raw;
if (process.argv[2]) raw = await readFile(process.argv[2], "utf8");
else {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
  });
  try {
    const page = await browser.newPage();
    await page.goto("https://ossig-econit.ru/fkko", {
      waitUntil: "domcontentloaded",
    });
    await page.waitForSelector("tr td");
    await page.waitForLoadState("load");
    raw = await page.locator("body").innerText();
  } finally {
    await browser.close();
  }
}
const map = new Map();
let rows = 0;
for (const line of raw.split(/\r?\n/)) {
  if (!/^\s*\d+\t/.test(line)) continue;
  const [id, field, ...fields] = line.split("\t");
  const code = field.replace(/\s/g, "");
  const name = fields.join(" ").trim().replace(/\s+/g, " ");
  if (+id !== rows + 1 || !/^\d{11}$/.test(code) || !name)
    throw Error("Check row " + id);
  rows++;
  if (!map.has(code)) map.set(code, new Map());
  const variants = map.get(code);
  if (!variants.has(name)) variants.set(name, []);
  variants.get(name).push(+id);
}
if (!rows) throw Error("No rows");
const entries = Array.from(map, ([code, v]) => ({
  code,
  variants: Array.from(v, ([name, sourceRows]) => ({ name, sourceRows })),
}));
const conflicts = entries
  .filter((e) => e.variants.length > 1)
  .map((e) => e.code);
if (rows !== 1661 || entries.length !== 1488)
  console.error("Review counts against source", rows, entries.length);
console.log(
  JSON.stringify(
    {
      rows,
      unique: entries.length,
      repeated: rows - entries.length,
      conflicts,
      entries,
    },
    null,
    2,
  ),
);
