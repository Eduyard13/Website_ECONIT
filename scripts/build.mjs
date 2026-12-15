import {
  mkdirSync,
  cpSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { url, site, production } from "../src/data/site.mjs";
import layout from "../src/components/layout.mjs";
import home from "../src/pages/home.mjs";
import info from "../src/pages/info.mjs";
import fkko, {preview} from "../src/pages/catalog.mjs";
import data from "../src/data/fkko.json" with { type: "json" };
rmSync("dist", { recursive: true, force: true });
cpSync("public", "dist", { recursive: true });
cpSync("src/lib", "dist", { recursive: true });
const routes = { "": home, ...info, fkko, "fkko/list": preview };
for (const [key, value] of Object.entries(routes)) {
  const path = key && key !== "404.html" ? key + "/" : key;
  const target = path === "404.html" ? path : path + "index.html";
  mkdirSync("dist/" + target.slice(0, target.lastIndexOf("/") + 1), {
    recursive: true,
  });
  writeFileSync("dist/" + target, layout(path, value));
}
writeFileSync(
  "dist/fkko.json",
  JSON.stringify(
    data.entries.map(({ code, variants }) => [
      code,
      ...variants.map((v) => v.name),
    ]),
  ),
);
writeFileSync(
  "dist/style.css",
  ["fonts", "base", "home", "catalog", "mobile", "finish", "editorial", "navigation", "chapters", "opening"]
    .map((n) => readFileSync("src/styles/" + n + ".css", "utf8"))
    .join("\n"),
);
if (production)
  writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      Object.keys(routes)
        .filter((k) => k !== "404.html")
        .map(
          (k) => "<url><loc>" + site + url(k ? k + "/" : "") + "</loc></url>",
        )
        .join("") +
      "</urlset>",
  );
