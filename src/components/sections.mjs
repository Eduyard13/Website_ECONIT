import { materials, lands, scenarios } from "../content/materials.mjs";
import { url, mail, partners, documents, date } from "../data/site.mjs";
import { cta, img, link, section } from "./ui.mjs";
import data from "../data/fkko.json" with { type: "json" };
export const stats = section(
  "ЭКОНИТ в цифрах",
  `<div class="split"><div><strong>${data.unique}</strong>уникальных кодов ФККО на ${date}<br>${link("fkko/", "Проверить перечень")}</div><div><strong>${partners.length}</strong>партнёров в строительстве и переработке<br>${link("company/", "О нашей компании")}</div></div>`,
  "dark",
);
export const processBlock = (home = false) =>
  section(
    "С какими материалами мы работаем",
    `<div class="split materials"><div>${materials.map(([title, text, q], i) => `<details name="rock" ${i ? "" : "open"}><summary>${title}</summary><p>${text}</p>${link("fkko/?q=" + encodeURIComponent(q), "Найти в каталоге")}</details>`).join("")}${home ? link("technology/", "Подробнее о технологии") : ""}</div><div class="sample">${materials.map(([title], i) => img("layer" + i, title)).join("")}</div></div>`,
    "",
    "process",
  );
export const projects = (home = false) =>
  section(
    home
      ? "От производственной площадки до рекультивации карьера"
      : "Два сценария применения",
    scenarios
      .map(
        ([id, title, text, caption]) =>
          `<article id="${id}"><figure>${img(id, caption)}</figure><div><h3>${title}</h3><p>${text}</p>${home ? link("applications/#" + id, "Условия применения") : cta("Обсудить объект")}</div></article>`,
      )
      .join(""),
    "projects",
  );
export const setup = section(
  "Что потребуется для внедрения?",
  `<div class="split"><p>Мы разработали технологию с простыми требованиями к оснащению площадки и небольшим расходом сорбента ЭКОНИТ. Дозировку подбираем с учётом состава отходов.</p><div><p>Пришлите нам перечень отходов, объёмы и план площадки. Обсудим оборудование, численность персонала и поставки сорбента, чтобы оценить затраты и сроки.</p>${cta("Обсудить условия внедрения")}</div></div>`,
  "dark",
);
export const landBlock = section(
  "Где применяется технология?",
  `<p>Выберите категорию земель вашего участка. Мы проверим условия применения технологии с учётом проекта и ограничений территории.</p>
  <div class="land-panel"><div class="land-options">${lands.map(([name,text],i)=>`<div><button aria-controls="land-${i}" aria-expanded="${!i}">${name}</button><p id="land-${i}" ${i?"hidden":""}>${text}</p></div>`).join("")}</div>
  <div class="land-art" aria-hidden="true">${lands.map((_,i)=>`<div class="zone z${i}" data-on="${!i}"></div>`).join("")}</div></div>`,
  "land","lands"
);
export const docs = (home = false) =>
  section(
    "Документы и экспертиза",
    `<div class="split"><p>Наша технология прошла государственную экологическую экспертизу (ГЭЭ). По запросу мы предоставим заключение и технологический регламент.</p><div>${home ? link("documents/", "Условия применения") : `<p>До начала работ мы уточним, какие условия действуют в вашем регионе, и разъясним сроки действия документов по вашему проекту.</p>${documents.map((d) => (d.file ? link(d.file, d.name) : "<p>" + d.name + " — по запросу</p>")).join("")}<a class="btn" href="mailto:${mail}?subject=${encodeURIComponent("Запрос документов ЭКОНИТ")}">Запросить документы <i class="arrow" aria-hidden="true"></i></a>`}</div></div>`,
    "concrete",
  );
export const trust = section(
  "Нам доверяют",
  `<p>Мы сотрудничаем со строительными компаниями и предприятиями по переработке отходов.</p><div class="partners">${partners.map((name, i) => `<img loading="lazy" tabindex="0" alt="${name}" title="${name}" src="${url("images/partners/" + (i + 2) + ".webp")}">`).join("")}</div>`,
);
export const consultation = section(
  "Обсудим вашу площадку",
  `<p>Расскажите о площадке, видах отходов и планируемых объёмах переработки. На бесплатной консультации обсудим, как применить нашу технологию на вашем объекте.</p>${cta()}`,
  "blue",
);
