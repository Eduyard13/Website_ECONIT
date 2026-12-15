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
const chapter = (title,description,art,items) => ({
  title,description,
  body:`<nav class="chapters" aria-label="Разделы страницы">${items.map(([id,label])=>`<a href="#${id}">${label}</a>`).join("")}</nav>`+
  items.map(([id,label,html],i)=>`<div data-chapter id="${id}">${i?"":page(title,description,"",art).body}${html}</div>`).join("")
});
const moved=(id)=>({title:"Переход к разделу",description:"Технология ЭКОНИТ",body:`<section class="block"><h1>Технология ЭКОНИТ</h1>${link("technology/#"+id,"Перейти к разделу")}<script>location.replace("../technology/"+(location.hash||"#${id}"))</script></section>`});
export default {
  technology: chapter("Как работает технология ЭКОНИТ",
   "Отходы сноса, строительства и грунты (ОССиГ) перерабатывают для получения полезных фракций. Сначала определите происхождение отходов и проверьте коды по перечню.","samples",[
    ["overview","О технологии",processBlock()+setup],
    ["applications","Применение",projects()],
    ["categories","Категории земель",landBlock],
    ["documents","Документы",`<section class="block visual"><div><h2>Документы и условия применения</h2><p>Проверьте область действия заключения, территорию и перечень отходов для вашего проекта.</p></div><div class="picture folder" aria-hidden="true"></div></section>`+docs()]
   ]),
  applications:moved("applications"), documents:moved("documents"),
  company: chapter("Компания ЭКОНИТ",
    "При разработке технологии команда ЭКОНИТ опиралась на опыт небольших производств и проектов рекультивации. Вместимость отдельных карьеров в этих проектах составляла от 1 млн м³.","terrain",[
    ["about","Об ЭКОНИТ",""],["partners","Партнёры",trust],
    ["details","Реквизиты",`<section class="block legal-info">${bank().replace(' id="details"','')}${link("contacts/","Связаться с компанией")}</section>`]
  ]),
  contacts: connect,
  privacy: page(
    "Политика конфиденциальности",
    "На этой версии сайта форма готовит письмо на вашем устройстве. Текст передаётся в почтовую программу по вашей команде. Аналитика не подключена.",
    `<section class="block legal"><h2>Политика оператора для ossig-econit.ru</h2><p>Ниже приведён исходный документ компании. Упоминания счётчиков и файлов cookie относятся к указанному в нём домену. При посещении этой версии сайта технические данные может обрабатывать хостинг GitHub Pages.</p><p>${policy}</p></section>`,
  ),
  "404.html": page(
    "Страница не найдена",
    "Проверьте адрес или перейдите в каталог.",
    `<div class="block actions">${link("", "На главную")}${link("fkko/", "Поиск по ФККО")}</div>`,
  ),
};
