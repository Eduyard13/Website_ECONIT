import {guide} from "../components/guide.mjs";import {stats,consultation} from "../components/sections.mjs";
import { url } from "../data/site.mjs";
import { cta, img } from "../components/ui.mjs";
const hero = `<section class="hero"><div class="intro"><b>Технология ЭКОНИТ</b><h1>Переработка<br>строительных<br>отходов и грунтов</h1><p>Помогаем организовать переработку на небольших площадках и в проектах рекультивации карьеров.</p><div class="actions">${cta()}<a href="${url("technology/")}">Как это работает <i class="arrow" aria-hidden="true"></i></a></div></div>
<div class="model" role="img" aria-label="Слои строительных отходов, грунта и каменной фракции">${[0, 1, 2].map((i) => img("layer" + i, "", true)).join("")}</div></section>`;
const search = `<form class="strip" action="${url("fkko/")}"><label for="quick">Отходы, перерабатываемые по технологии ЭКОНИТ</label><div><input type="search" id="quick" name="q" placeholder="Введите код ФККО или название"><button aria-label="Искать">→</button></div></form>`;
export default {
  title: "Переработка строительных отходов и грунтов",
  description:
    "Технология ЭКОНИТ для производственных площадок и рекультивации карьеров. Поиск по перечню ФККО и бесплатная консультация.",
 body: '<div class="stage">' + hero + "</div>" + search + guide + stats + consultation,
};
