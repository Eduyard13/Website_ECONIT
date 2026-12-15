import {messengers} from "../data/site.mjs";
const icons = {
  MAX: '<path fill-rule="evenodd" d="M12 1C5.7 1 1 5.5 1 11.6c0 3.4 1.1 4.9 1.1 8.9 0 1.8 1.1 2.6 2.8 1.8l2.4-1A11 11 0 1 0 12 1Zm.2 5.3A5.7 5.7 0 1 1 9 16.8l-1.6.7.1-2.1a5.8 5.8 0 0 1 4.7-9.1Z"/>',
  Telegram:'<path d="M2 11 21 3q2-.7 1.5 1.7L19 20q-.3 1.6-2 .7l-6.1-4.6q-1-.7.1-1.7l7-7q.5-.8-.5-.3L8 13.6q-.9.7-2 .3L2 12.6q-2-.7 0-1.6"/>',
  WhatsApp:'<path fill="none" stroke="currentColor" stroke-width="1.8" d="M4 17A10 10 0 1 1 7 20.6L2 22Z"/><path d="M7 7q1-1 2.2-.3l1.5 3-1.2 1.6q1.4 2.5 3.9 3.5l1.5-1.7 3.2 1.6q.4 2.6-2.5 3.1C11 18 4 11 7 7"/>'
};
export const social = '<div class="social">'+Object.entries(icons).map(([name,shape])=>{
  const svg='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+shape+'</svg>';
  return messengers[name] ? `<a href="${messengers[name]}" target="_blank" rel="noopener noreferrer" aria-label="${name}" title="${name}">${svg}<b>${name}</b></a>` :
  `<button type="button" aria-disabled="true" aria-label="MAX — ссылка скоро появится">${svg}<b>MAX</b><span>Ссылка скоро появится</span></button>`;
}).join("")+"</div>";
