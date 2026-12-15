import { materials, lands, scenarios } from "../content/materials.mjs";
import { url, mail, partners, documents, date } from "../data/site.mjs";
import { cta, img, link, section } from "./ui.mjs";
import data from "../data/fkko.json" with { type: "json" };
export const stats = section(
  "Одна технология. Разные масштабы применения",
  `<div class="split"><div><strong>${data.unique}</strong>уникальных кодов ФККО на ${date}<br>${link("fkko/", "Проверить перечень")}</div><div><strong>${partners.length}</strong>партнёров в строительстве и переработке<br>${link("company/", "Опыт ЭКОНИТ")}</div></div>`,
  "dark",
);
export const processBlock = (home = false) =>
  section(
    "Как отходы становятся полезным материалом",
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
  `<div class="split"><p>По оценке ЭКОНИТ, технология требует сравнительно простого оснащения площадки и небольшого расхода сорбента ЭКОНИТ. Сорбент используют при переработке отходов. Его назначение для конкретного состава и дозировку уточнит технолог.</p><div><p>Чтобы оценить затраты и сроки, подготовьте перечень отходов, объёмы и сведения о площадке. Обсудим состав оборудования, потребность в персонале и поставки сорбента.</p>${cta("Обсудить условия внедрения")}</div></div>`,
  "dark",
);
export const landBlock = section(
  "Где применяется технология?",
  `<p>Выберите категорию земель. Возможность применения проверяют отдельно для каждого участка с учётом проекта и ограничений.</p>
  <div class="land-panel"><div class="land-options">${lands.map(([name,text],i)=>`<div><button aria-controls="land-${i}" aria-expanded="${!i}">${name}</button><p id="land-${i}" ${i?"hidden":""}>${text}</p></div>`).join("")}</div>
  <div class="land-art" aria-hidden="true">${lands.map((_,i)=>`<div class="zone z${i}" data-on="${!i}"></div>`).join("")}</div></div>`,
  "land","lands"
);
export const docs = (home = false) =>
  section(
    "Документы и экспертиза",
    `<div class="split"><p>По информации ЭКОНИТ, технология прошла государственную экологическую экспертизу (ГЭЭ). Для проверки условий по вашему объекту запросите заключение у компании.</p><div>${home ? link("documents/", "Условия применения") : `<p>Компания указывает бессрочность применения технологии и охват основных регионов России. В открытом описании нет реквизитов заключения, его срока и перечня регионов. До начала работ сверьте эти условия с оригиналами документов.</p>${documents.map((d) => (d.file ? link(d.file, d.name) : "<p>" + d.name + " — по запросу</p>")).join("")}<a class="btn" href="mailto:${mail}?subject=${encodeURIComponent("Запрос документов ЭКОНИТ")}">Запросить документы <i class="arrow" aria-hidden="true"></i></a>`}</div></div>`,
    "concrete",
  );
export const trust = section(
  "Нам доверяют",
  `<p>Партнёры ЭКОНИТ в строительстве и обращении с отходами</p><div class="partners">${partners.map((name, i) => `<img loading="lazy" tabindex="0" alt="${name}" title="${name}" src="${url("images/partners/" + (i + 2) + ".webp")}">`).join("")}</div>`,
);
export const consultation = section(
  "Подходит ли технология ЭКОНИТ для вашей площадки?",
  `<p>Расскажите о площадке, видах отходов и планируемых объёмах переработки. На бесплатной консультации обсудим, как применить технологию на вашем объекте.</p>${cta()}`,
  "blue",
);
