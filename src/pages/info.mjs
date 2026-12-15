import connect from "./connect.mjs";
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
export default {
  technology: page(
    "Как работает технология ЭКОНИТ",
    "Отходы сноса, строительства и грунты (ОССиГ) перерабатывают для получения полезных фракций. Сначала определите происхождение отходов и проверьте коды по перечню.",
    processBlock() + setup, "samples",
  ),
  applications: page(
    "От производственной площадки до рекультивации карьера",
    "Масштаб проекта определяет, какие сведения понадобятся для оценки площадки.",
    projects() + landBlock,
  ),
  documents: page(
    "Документы и условия применения",
    "Проверьте область действия заключения, территорию и перечень отходов для вашего проекта.",
    docs(), "folder",
  ),
  company: page(
    "Компания ЭКОНИТ",
    "При разработке технологии команда ЭКОНИТ опиралась на опыт небольших производств и проектов рекультивации. Вместимость отдельных карьеров в этих проектах составляла от 1 млн м³.",
    trust, "terrain",
  ),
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
