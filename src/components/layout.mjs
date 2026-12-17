import {navigation} from "./navigation.mjs";
import {social} from "./social.mjs";
import {cta} from "./ui.mjs";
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
import {logo} from "./brand.mjs";
const links = Object.entries(nav).map(
  ([k, v]) => `<a href="${url(["applications","documents"].includes(k)?"technology/#"+k:k + "/")}">${v}</a>`,
);
export default function layout(path, { title, description, body }) {
  const canonical = site + url(path);
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} — ЭКОНИТ</title><meta name="description" content="${description}"><meta name="robots" content="${production ? "index,follow" : "noindex,nofollow"}"><link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><meta property="og:image" content="${site + url("images/plant.webp")}"><link rel="icon" href="${url("mark.svg")}"><link rel="stylesheet" href="${url("style.css?v=14")}"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: company, url: site + url(), telephone: phone, email: mail })}</script><script type="module" src="${url("app.js?v=10")}"></script></head>
<body id="top"><header>${logo}<nav aria-label="Основное">${navigation(path,"desktop")}</nav>
<div class="reach"><a class="phone" href="${tel}">${phone}</a>${social}</div>
<details class="menu"><summary aria-label="Меню"><span></span></summary><nav aria-label="Все разделы">${navigation(path,"mobile")}${social}</nav></details></header>
<main>${body}</main>
<footer><div class="signature">${logo}<p>Разрабатываем технологии переработки строительных отходов и грунтов</p></div>
<nav aria-label="Решения"><b>Решения</b>${links[0]}${links[4]}${links[2]}${links[1]}</nav>
<nav aria-label="Об Эконит"><b>ЭКОНИТ</b><a href="${url()}">Главная</a>${links[5]}${links[3]}</nav>
<div class="direct"><b>Связаться с нами</b>${contacts}${social}${cta()}</div>
<div class="fine"><span>© ${new Date().getFullYear()} ${company}</span>${links[6]}<a href="#top">Наверх <i class="arrow" style="transform:rotate(-90deg)" aria-hidden="true"></i></a></div>
</footer>${dialog}<div id="notice" role="status"></div></body></html>`;
}
