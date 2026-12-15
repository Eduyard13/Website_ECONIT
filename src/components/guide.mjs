import {url} from "../data/site.mjs";
const topics=[
 ["technology","Изучить технологию","Рассказываем, как учитываем состав отходов при подборе оборудования и дозировки сорбента."],
 ["applications","Оценить площадку","Показываем, какие данные нам нужны для оценки производства или карьера."],
 ["documents","Проверить документы","Объясняем, как получить у нас заключение экспертизы и регламент."]
];
export const guide = `<section class="block guide" id="process"><img src="${url("images/guide.webp")}" alt="Бой кирпича, грунт и щебень" loading="lazy"><div><h2>С чего начать?</h2>
${topics.map(([key,title,question],i)=>`<a href="${url("technology/#"+(key==="technology"?"overview":key))}"><small>0${i+1}</small><div><h3>${title}</h3><span>${question}</span></div><i class="arrow" aria-hidden="true"></i></a>`).join("")}</div></section>`;
