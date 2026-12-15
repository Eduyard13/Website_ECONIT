import { readdirSync, readFileSync, existsSync } from "node:fs";
import { base } from "../src/data/site.mjs";
import assert from "node:assert/strict";
let n = 0;
for (const file of readdirSync("dist", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
)) {
  const html = readFileSync("dist/" + file, "utf8");
  assert.equal(html.match(/<h1>/g)?.length, 1);
  for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:)/.test(value)) continue;
    const [path, id] = value.split("?")[0].split("#");
    assert(!path || path.startsWith(base), value);
    const target =
      "dist/" +
      (path
        ? path.slice(base.length) + (path.endsWith("/") ? "index.html" : "")
        : file);
    assert(existsSync(target), target);
    if (id)
      assert(readFileSync(target, "utf8").includes('id="' + id + '"'), value);
    n++;
  }
}
console.log(n, "links checked");
