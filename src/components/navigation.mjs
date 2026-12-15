import {url} from "../data/site.mjs";
const tech=[
 ["technology/#overview","О технологии","Материалы и условия внедрения","samples"],
 ["technology/#applications","Применение","Площадки, карьеры и категории земель","terrain"],
 ["technology/#documents","Документы","Экспертиза и регламент","folder"]
];
const about=[
 ["company/#about","Об ЭКОНИТ","Опыт и направления работы","terrain"],
 ["company/#partners","Партнёры","С кем мы работаем","plant"],
 ["company/#details","Реквизиты","Данные для договора","folder"]
];
export function navigation(path,variant){
 const link=(key,label)=>`<a href="${url(key)}" ${path===key?'aria-current="page"':''}>${label}</a>`;
 const group=(title,rows)=>`<div class="navpair">${link(rows===tech?"technology/":"company/",title)}<details class="drop" name="${variant}"><summary aria-label="Разделы «${title}»"></summary><div class="fly"><div>${rows.map(([key,label,desc,art])=>link(key,`<b>${label}</b><small>${desc}</small>`)).join("")}</div><div class="preview" aria-hidden="true">${rows.map((r,i)=>`<div class="picture thumb n${i+(rows===tech?0:3)}"></div>`).join("")}</div></div></details></div>`;
 return link("","Главная")+group("Технология",tech)+link("fkko/",'<i class="lens" aria-hidden="true"></i>Каталог ФККО')+group("О компании",about)+link("contacts/","Контакты");
}
