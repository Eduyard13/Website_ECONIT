import {url} from "../data/site.mjs";
import connect, {bank} from "./connect.mjs";
import { readFileSync } from "node:fs";
import { link } from "../components/ui.mjs";
import {
  processBlock,
  projects,
  setup,
  landBlock,
  docs,
  trust,
} from "../components/sections.mjs";
const page = (title, description, content, art = "") => ({
  title,
  description,
  body:
    `<section class="block lead ${art ? "visual" : ""}"><div><h1>${title}</h1><p>${description}</p></div>${art && `<div class="picture ${art}" aria-hidden="true"></div>`}</section>` +
    content,
});
const policy = readFileSync("src/content/privacy.txt", "utf8")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replace(/ (\d+\.\d*\.? )/g, "</p><p>$1");
const intro=(title,description,art)=>{
 const tech=art==="samples";
 return `<section class="opening ${art}-opening">
 <div><div class="trail">${link("", "Главная")}<span>/</span>${tech?"Технология":"О компании"}</div>
 <h1>${title}</h1><p>${description}</p>
 <a class="explore" href="${tech?url("fkko/"):"#partners"}">${tech?"Перечень перерабатываемых отходов по ФККО":"Наши партнёры"}<i class="arrow${tech?"":" down"}" aria-hidden="true"></i></a></div>
 <div class="picture ${art}" aria-hidden="true"></div></section>`
};
const chapter = (title,description,art,items) => ({
  title,description,
  body:`<nav class="chapters" aria-label="Разделы страницы">${items.map(([id,label])=>`<a href="#${id}">${label}</a>`).join("")}</nav>`+
  items.map(([id,label,html],i)=>`<div data-chapter id="${id}">${i?"":intro(title,description,art)}${html}</div>`).join("")
});
const moved=(id)=>({title:"Переход к разделу",description:"Технология ЭКОНИТ",body:`<section class="block"><h1>Технология ЭКОНИТ</h1>${link("technology/#"+id,"Перейти к разделу")}<script>location.replace("../technology/"+(location.hash||"#${id}"))</script></section>`});
export default {
  technology: chapter("Технология ЭКОНИТ",
   "Мы разработали технологию переработки отходов сноса, строительства и грунтов (ОССиГ). Она позволяет выделять полезные фракции для дальнейшего применения.","samples",[
    ["overview","О технологии",processBlock()+setup],
    ["applications","Применение",projects()],
    ["categories","Категории земель",landBlock],
    ["documents","Документы",`<section class="block visual"><div><h2>Документы и условия применения</h2><p>Поможем сверить регион, характеристики участка и перечень отходов с условиями применения нашей технологии.</p></div><div class="picture folder" aria-hidden="true"></div></section>`+docs()]
   ]),
  applications:moved("applications"), documents:moved("documents"),
  company: chapter("Компания ЭКОНИТ",
    "Мы объединили опыт работы на небольших производственных площадках и в проектах рекультивации карьеров вместимостью от 1 млн м³. Так появилась наша технология переработки отходов.","terrain",[
    ["about","Об ЭКОНИТ",""],["partners","Партнёры",trust],
    ["details","Реквизиты",`<section class="block legal-info">${bank().replace(' id="details"','')}${link("contacts/","Связаться с компанией")}</section>`]
  ]),
  contacts: connect,
  privacy: page(
    "Политика конфиденциальности",
    "Мы не используем системы аналитики на этой версии сайта. Форма готовит письмо на вашем устройстве и открывает почтовую программу по вашей команде.",
    `<section class="block legal"><h2>Политика оператора для ossig-econit.ru</h2><p>Здесь мы публикуем нашу политику для ossig-econit.ru. Упоминания счётчиков и файлов cookie относятся к указанному в нём домену. При посещении этой версии сайта технические данные может обрабатывать хостинг GitHub Pages.</p><p>${policy}</p></section>`,
  ),
  "404.html": page(
    "Страница не найдена",
    "Проверьте адрес или перейдите в каталог.",
    `<div class="block actions">${link("", "На главную")}${link("fkko/", "Поиск по ФККО")}</div>`,
  ),
};
