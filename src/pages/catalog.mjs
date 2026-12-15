import { date } from "../data/site.mjs";
import { cta } from "../components/ui.mjs";
import data from "../data/fkko.json" with { type: "json" };
export default {
  title: "Каталог ФККО",
  description: "Поиск по коду и названию отходов в перечне ЭКОНИТ.",
  body: `<section class="block catalog"><small>Технология ЭКОНИТ · Перечень отходов</small><h1>Каталог ФККО</h1>
<p>Федеральный классификационный каталог отходов. В нашем перечне на ${date} — ${data.unique} уникальных кодов. Выберите позиции и отправьте нам список. Мы проверим условия переработки для вашего объекта.</p>
<form id="search"><label>Код ФККО или название<input name="q" type="search" placeholder="Например, корчевания пней"></label><label>Начало кода<input name="prefix" inputmode="numeric" placeholder="811" maxlength="20"></label><button class="btn">Найти</button><button type="reset">Очистить</button></form><div class="examples"><span>Например</span><button type="button">Грунт</button><button type="button">Бетон</button><button type="button">Кирпич</button><button type="button">Древесина</button></div>
<div class="selection"><span id="amount"></span>${cta("Отправить список")}<button type="button" id="save">Скачать TXT</button><button id="clear">Снять выбор</button></div>
<p role="status" id="count">Для поиска нужен JavaScript.</p><div id="results"></div><nav id="pages" aria-label="Страницы каталога"></nav>
<div id="empty" hidden><p>Попробуйте часть названия или уберите фильтр по началу кода.</p>${cta("Задать нам вопрос")}</div></section>`,
};
