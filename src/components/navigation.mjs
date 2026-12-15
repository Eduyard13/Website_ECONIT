import {url} from "../data/site.mjs";
const tech=[
 ["technology/","О технологии","Материалы и условия внедрения","samples"],
 ["applications/","Применение","Площадки, карьеры и категории земель","terrain"],
 ["documents/","Документы","Экспертиза и регламент","folder"]
];
const about=[
 ["company/","Об ЭКОНИТ","Опыт и направления работы","terrain"],
 ["company/#partners","Партнёры","Компании, которые нам доверяют","plant"],
 ["contacts/#details","Реквизиты","Данные для договора","folder"]
];
export function navigation(path,variant){
 const link=(key,label)=>`<a href="${url(key)}" ${path===key?'aria-current="page"':''}>${label}</a>`;
 const group=(title,rows)=>`<details class="drop" name="${variant}"><summary class="${rows.some(r=>r[0]===path)?'active':''}">${title}</summary><div class="fly"><div>${rows.map(([key,label,desc,art])=>link(key,`<b>${label}</b><small>${desc}</small>`)).join("")}</div><div class="preview" aria-hidden="true">${rows.map(r=>`<div class="picture ${r[3]}"></div>`).join("")}</div></div></details>`;
 return link("","Главная")+group("Технология",tech)+link("fkko/",'<i class="lens" aria-hidden="true"></i>Каталог ФККО')+group("О компании",about)+link("contacts/","Контакты");
}
