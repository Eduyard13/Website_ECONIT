import {
  site,
  production,
  url,
  nav,
  phone,
  tel,
  mail,
  company,
  inn,
  ogrn,
} from "../data/site.mjs";
import { contacts } from "./ui.mjs";
import dialog from "./contact.mjs";
const logo = `<a class="logo" href="${url()}"><img width="64" height="48" src="${url("mark.svg")}" alt="">ЭКОНИТ</a>`;
const links = Object.entries(nav).map(
  ([k, v]) => `<a href="${url(k + "/")}">${v}</a>`,
);
export default function layout(path, { title, description, body }) {
  const canonical = site + url(path);
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} — ЭКОНИТ</title><meta name="description" content="${description}"><meta name="robots" content="${production ? "index,follow" : "noindex,nofollow"}"><link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><meta property="og:image" content="${site + url("images/plant.webp")}"><link rel="icon" href="${url("mark.svg")}"><link rel="stylesheet" href="${url("style.css")}"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: company, url: site + url(), telephone: phone, email: mail })}</script><script type="module" src="${url("app.js")}"></script></head>
<body><header>${logo}<nav>${links.slice(0, 4).join("")}</nav><a class="phone" href="${tel}">${phone}</a><details class="menu"><summary aria-label="Меню">☰</summary><nav>${links.join("")}</nav></details></header>
<main>${body}</main>
<footer><div>${logo}<p>© ${new Date().getFullYear()} ${company}<br>ИНН ${inn}<br>ОГРН ${ogrn}</p></div><nav>${links.join("")}</nav><div>${contacts}</div></footer>${dialog}<div id="notice" role="status"></div></body></html>`;
}
