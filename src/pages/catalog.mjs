import { date, url } from "../data/site.mjs";
import { cta } from "../components/ui.mjs";
import data from "../data/fkko.json" with { type: "json" };
const download = `<a class="xls-download" href="${url("ECONIT_FKKO.xlsx?v=12")}" download="ECONIT_FKKO.xlsx"><svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Скачать Excel</a>`;
const count=data.unique.toLocaleString("ru-RU");
const escapeText=t=>t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
export const preview={
 title:"Полный перечень кодов ФККО",
 description:"Все коды и наименования отходов из каталога ЭКОНИТ.",
 body:`<section class="block catalog full-list"><div class="xls-head"><h1>Отходы, перерабатываемые по технологии ЭКОНИТ</h1>${download}</div>
 <p>${count} кодов ФККО на ${date}</p>
 <table><thead><tr><th>№</th><th>Код ФККО</th><th>Наименование отхода</th></tr></thead><tbody>${data.entries.map(({code,variants},i)=>`<tr><td>${i+1}</td><td>${code}</td><td>${escapeText(variants[0].name)}${variants.slice(1).map(v=>`<span>Вариант названия — ${escapeText(v.name)}</span>`).join("")}</td></tr>`).join("")}</tbody></table></section>`
};
export default {
  title: "Перечень перерабатываемых отходов по кодам ФККО",
  description: "Поиск по коду и названию отходов в перечне ЭКОНИТ.",
  body: `<section class="block catalog"><small>Каталог ФККО</small><div class="xls-head"><h1>Отходы, перерабатываемые по технологии ЭКОНИТ</h1>
<div class="xls-tools"><span>Все ${count} кодов ФККО в одном файле</span>
<div><a class="xls-view" target="_blank" rel="noopener" href="${url("fkko/list/")}" aria-label="Открыть полный перечень в новой вкладке">Открыть <i class="arrow" aria-hidden="true"></i></a>${download}</div></div></div>
<p>Найдите отходы по названию или коду ФККО. Выберите позиции и отправьте нам список. Мы проверим условия переработки для вашего объекта.</p>
<form id="search"><label>Код ФККО или название<input name="q" type="search" placeholder="Например, корчевания пней"></label><label>Начало кода<input name="prefix" inputmode="numeric" placeholder="811" maxlength="20"></label><button class="btn">Найти</button><button type="reset">Очистить</button></form><div class="examples"><span>Например</span><button type="button">Грунт</button><button type="button">Бетон</button><button type="button">Кирпич</button><button type="button">Древесина</button></div>
<div class="selection"><span id="amount"></span>${cta("Отправить список")}<button type="button" id="save">Скачать TXT</button><button id="clear">Снять выбор</button></div>
<p role="status" id="count">Для поиска нужен JavaScript.</p><div id="results"></div><nav id="pages" aria-label="Страницы каталога"></nav>
<div id="empty" hidden><p>Попробуйте часть названия или уберите фильтр по началу кода.</p>${cta("Задать нам вопрос")}</div></section>`,
};
