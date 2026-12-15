import { url, mail, phone, tel } from "../data/site.mjs";
export const link = (path, label) =>
  `<a class="more" href="${url(path)}">${label} <i class="arrow" aria-hidden="true"></i></a>`;
export const cta = (label = "Обсудить проект") =>
  `<a href="mailto:${mail}" class="btn" data-contact>${label} <i class="arrow" aria-hidden="true"></i></a>`;
export const contacts = `<a href="${tel}">${phone}</a><a href="mailto:${mail}">${mail}</a>`;
export const img = (name, alt, eager = false) =>
  `<img ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} src="${url("images/" + name + ".webp")}" srcset="${url("images/" + name + "-sm.webp")} 660w, ${url("images/" + name + ".webp")} ${name.startsWith("layer") ? 1024 : name === "plant" ? 1680 : 1774}w" sizes="(max-width:760px) 100vw, 55vw" alt="${alt}">`;
export const section = (title, body, cls = "", id = "") =>
  `<section class="block ${cls}" ${id ? 'id="' + id + '"' : ""}><h2>${title}</h2>${body}</section>`;
