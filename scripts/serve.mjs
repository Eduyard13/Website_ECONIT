import { base } from "../src/data/site.mjs";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".html": "text/html; charset=utf-8",
  ".webp": "image/webp",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};
createServer(async (req, res) => {
  let p = new URL(req.url, "http://localhost").pathname;
  if (p === "/" && base !== "/") {
    res.writeHead(302, { Location: base });
    return res.end();
  }
  if (!p.endsWith("/") && !extname(p)) {
    res.writeHead(301, { Location: p + "/" });
    return res.end();
  }
  try {
    if (!p.startsWith(base)) throw Error();
    const file =
      "dist/" + p.slice(base.length) + (p.endsWith("/") ? "index.html" : "");
    const data = await readFile(file);
    res.setHeader(
      "Content-Type",
      types[extname(file)] || "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": types[".html"] });
    res.end(await readFile("dist/404.html"));
  }
}).listen(4321, "127.0.0.1", () => console.log("http://127.0.0.1:4321" + base));
