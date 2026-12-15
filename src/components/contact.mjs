import { url, mail } from "../data/site.mjs";
export default `<dialog aria-labelledby="dialogTitle"><button class="close" aria-label="Закрыть">×</button><h2 id="dialogTitle">Обсудить проект</h2>
<form id="request" method="dialog">
<div class="fields">${["Имя", "Телефон или почта для ответа", "Компания", "Регион", "Объём переработки"].map((l, i) => `<label>${l}${i === 1 ? " *" : ""}<input name="${l}" ${i === 1 ? 'required pattern=".*\\S.*"' : ""}></label>`).join("")}
<label>Загрузить список TXT или CSV<input type="file" accept=".txt,.csv" id="file"></label></div>
<label>Виды отходов и выбранные коды<textarea name="Виды отходов" id="wastes" rows="4"></textarea></label>
<label>Комментарий<textarea name="Комментарий"></textarea></label>
<small>Проверьте текст списка. Файл читается на устройстве. При необходимости прикрепите его вручную. Письмо отправляете вы. Если почтовая программа не открылась, скопируйте обращение и отправьте на ${mail}. <a href="${url("privacy/")}">Политика конфиденциальности</a></small>
<div class="actions"><button class="btn">Открыть письмо ↗</button><button type="button" id="copyRequest">Скопировать обращение</button></div><output></output></form></dialog>`;
