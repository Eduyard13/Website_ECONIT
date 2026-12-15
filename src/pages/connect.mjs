import {url} from "../data/site.mjs";
export const bank = () => ` <div class="bank" id="details"><h2>Реквизиты</h2><strong>${company}</strong><span>ИНН ${inn}</span><span>ОГРН ${ogrn}</span><button data-copy="${company} · ИНН ${inn} · ОГРН ${ogrn}">Скопировать реквизиты</button></div>`;
import {mail,phone,tel,company,inn,ogrn} from "../data/site.mjs";
import {social} from "../components/social.mjs";
import {cta} from "../components/ui.mjs";
const channel=(type,value,href,action)=>`<div class="channel"><small>${type}</small><a href="${href}">${value} <i class="arrow" aria-hidden="true"></i></a><button data-copy="${value}">${action}</button></div>`;
export default {
 title:"Контакты",
 description:"Телефон, почта и мессенджеры ООО «Эконит». Бесплатная консультация по вашему объекту.",
 body:`<section class="block connect">
 <div class="conversation">
 <div><small>Контакты ЭКОНИТ</small><h1>Обсудим ваш проект</h1>
 <p>Расскажите нам о задаче, укажите регион и коды ФККО, если они у вас есть. Мы бесплатно проконсультируем вас по проекту.</p>
 ${cta("Подготовить обращение")}</div><div class="picture call" aria-hidden="true"></div></div>
 <div class="channels">
 ${channel("Телефон",phone,tel,"Скопировать номер")}
 ${channel("Электронная почта",mail,"mailto:"+mail,"Скопировать адрес")}
 <div class="channel mess"><small>Мессенджеры</small>${social}</div></div>
 <a class="more" id="details" href="${url('company/#details')}">Реквизиты компании <i class="arrow"></i></a>
 </section>`
};
