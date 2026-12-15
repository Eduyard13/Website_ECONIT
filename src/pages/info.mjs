import { readFileSync } from "node:fs";
import { mail, phone, company, inn, ogrn, messengers } from "../data/site.mjs";
import { contacts, link, cta } from "../components/ui.mjs";
import {
  processBlock,
  projects,
  setup,
  landBlock,
  docs,
  trust,
  consultation,
} from "../components/sections.mjs";
const page = (title, description, content) => ({
  title,
  description,
  body:
    `<section class="block lead"><h1>${title}</h1><p>${description}</p></section>` +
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
    processBlock() + setup + projects(true) + docs(true),
  ),
  applications: page(
    "От производственной площадки до рекультивации карьера",
    "Масштаб проекта определяет, какие сведения понадобятся для оценки площадки.",
    projects() + landBlock + consultation,
  ),
  documents: page(
    "Документы и условия применения",
    "Проверьте область действия заключения, территорию и перечень отходов для вашего проекта.",
    docs() + landBlock + consultation,
  ),
  company: page(
    "Компания ЭКОНИТ",
    "Команда ЭКОНИТ использовала опыт работы на небольших производствах и в проектах рекультивации отработанных карьеров при разработке технологии переработки строительных отходов и грунтов.",
    projects(true) + trust + consultation,
  ),
  contacts: page(
    "Контакты",
    "Бесплатная консультация по технологии ЭКОНИТ и условиям внедрения.",
    `<section class="block split contact"><div>${contacts}<button data-copy="${phone}">Скопировать телефон</button><button data-copy="${mail}">Скопировать почту</button>${Object.entries(
      messengers,
    )
      .map(
        ([k, v]) =>
          `<a href="${v}">${k} <i class="arrow" aria-hidden="true"></i></a>`,
      )
      .join(
        "",
      )}</div><div><h2>${company}</h2><p>ИНН ${inn}<br>ОГРН ${ogrn}</p>${cta()}</div></section>`,
  ),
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
