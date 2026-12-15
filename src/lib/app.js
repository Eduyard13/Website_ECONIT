import { find, normalize, draft } from "./search.js";
const $ = (s) => /** @type {any} */ (document.querySelector(s)),
  dialog = $("dialog"),
  form = $("#request"),
  wastes = $("#wastes"),
  notice = $("#notice");
const address = $('a[href^="mailto:"]').href;
let timer;
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    notice.textContent = "Скопировано";
    clearTimeout(timer);
    timer = setTimeout(() => (notice.textContent = ""), 2300);
  } catch {
    prompt("Скопируйте текст вручную", value);
  }
}
let selected = new Map();
try {
  selected = new Map(JSON.parse(sessionStorage.getItem("econit") || "[]"));
} catch {}
const list = () =>
  Array.from(selected, ([code, name]) => code + " — " + name).join("\n");
let previous = "";
Array.from(
  document.querySelectorAll("a[data-contact]"),
  (a) => /** @type {HTMLAnchorElement} */ (a),
).forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      if (previous && wastes.value.startsWith(previous))
        wastes.value = wastes.value.slice(previous.length).trimStart();
      previous = list();
      wastes.value = [previous, wastes.value].filter(Boolean).join("\n");
      form.querySelector("output").value = "";
      dialog.showModal();
    }),
);
$(".close").onclick = () => dialog.close();
$("#copyRequest").onclick = () => copy(draft(form));
$("#file").onchange = async (e) => {
  const file = e.target.files[0];
  if (file) wastes.value += "\n" + (await file.text());
};
form.onsubmit = (e) => {
  e.preventDefault();
  const uri =
    address +
    "?subject=" +
    encodeURIComponent("Консультация по технологии ЭКОНИТ") +
    "&body=" +
    encodeURIComponent(draft(form));
  if (uri.length > 1900) {
    form.querySelector("output").value =
      "Письмо слишком длинное для автоматического открытия. Скопируйте обращение в почтовую программу.";
    return;
  }
  location.href = uri;
};
document.addEventListener("click", (e) => {
  const button = /** @type {Element} */ (e.target).closest("[data-copy]");
  if (button) copy(button.getAttribute("data-copy"));
  if (!(/** @type {Element} */ (e.target).closest(".menu")))
    $(".menu").open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !document.querySelector(".drop[open]") && $(".menu").open) {
    $(".menu").open = false;
    $(".menu summary").focus();
  }
});
const search = $("#search");
if (search)
  catalog().catch(
    () =>
      ($("#count").textContent =
        "Не удалось открыть каталог. Обновите страницу."),
  );
async function catalog() {
  $("#count").textContent = "Загружаем перечень…";
  /** @type {string[][] | undefined} */
  let entries;
  const { q, prefix } = search.elements,
    results = $("#results"),
    pages = $("#pages");
  function selection() {
    $(".selection").hidden = !selected.size;
    $("#amount").textContent = "Выбрано: " + selected.size;
    try {
      sessionStorage.setItem("econit", JSON.stringify([...selected]));
    } catch {}
  }
  $("#clear").onclick = () => {
    selected.clear();
    render();
  };
  $("#save").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(["\ufeff", list()], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "econit-fkko.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  function update(page = 1, replace = false) {
    const params = new URLSearchParams();
    if (q.value) params.set("q", q.value);
    if (prefix.value) params.set("prefix", prefix.value);
    if (page > 1) params.set("page", String(page));
    history[replace ? "replaceState" : "pushState"](
      {},
      "",
      location.pathname + (params.size ? "?" + params : ""),
    );
    render();
  }
  let typing = false;
  document.querySelectorAll(".examples button").forEach(button => button.addEventListener("click", () => { q.value = button.textContent; prefix.value = ""; typing = false; update(); q.focus({preventScroll:true}); }));
  search.oninput = () => {
    update(1, typing);
    typing = true;
  };
  search.onsubmit = (e) => {
    e.preventDefault();
    update(1, typing);
    typing = false;
  };
  search.onreset = (e) => {
    e.preventDefault();
    q.value = prefix.value = "";
    typing = false;
    update();
    q.focus();
  };
  window.onpopstate = () => {
    typing = false;
    render();
  };
  function render() {
    selection();
    const params = new URLSearchParams(location.search);
    q.value = params.get("q") || "";
    prefix.value = params.get("prefix") || "";
    if (!entries) return;
    const matches = find(entries, q.value, prefix.value),
      last = Math.ceil(matches.length / 20),
      page = Math.max(1, Math.min(last, parseInt(params.get("page")) || 1));
    $("#count").textContent =
      (matches.length === 1 ? "Код найден в перечне · " : "") +
      "Найдено: " +
      matches.length;
    $("#empty").hidden = !!matches.length;
    results.replaceChildren();
    pages.replaceChildren();
    const words = [
      ...normalize(q.value).split(/\s+/),
      normalize(prefix.value),
    ].filter(Boolean);
    function highlight(el, str) {
      const s = normalize(str);
      for (let i = 0; i < str.length;) {
        const hit = words.find((w) => s.startsWith(w, i));
        if (hit) {
          const m = document.createElement("mark");
          m.textContent = str.slice(i, i + hit.length);
          el.append(m);
          i += hit.length;
        } else el.append(str[i++]);
      }
    }
    for (const [code, ...names] of matches.slice((page - 1) * 20, page * 20)) {
      const row = document.createElement("div"),
        label = document.createElement("label"),
        box = document.createElement("input"),
        number = document.createElement("code"),
        text = document.createElement("span"),
        btn = document.createElement("button");
      box.type = "checkbox";
      box.checked = selected.has(code);
      box.onchange = () => {
        if (box.checked) selected.set(code, names[0]);
        else selected.delete(code);
        selection();
      };
      highlight(number, code);
      highlight(text, names.join(" / "));
      label.append(box, number, text);
      btn.textContent = "Копировать";
      btn.dataset.copy = code;
      btn.ariaLabel = "Копировать " + code;
      row.append(label, btn);
      results.append(row);
    }
    for (let n = 1; n <= last; n++) {
      if (n !== 1 && n !== last && Math.abs(page - n) > 1) continue;
      const btn = document.createElement("button");
      btn.textContent = String(n);
      btn.disabled = n === page;
      btn.onclick = () => {
        typing = false;
        update(n);
        search.scrollIntoView();
        q.focus({ preventScroll: true });
      };
      pages.append(btn);
    }
  }
  render();
  entries = await (
    await fetch(new URL("fkko.json", import.meta.url))
  ).json();
  render();
}
if ($(".model")) import(new URL("relief.js?v=10",import.meta.url).href).then(m=>m.start($(".model"))).catch(()=>{});
const header=$("header");
function shrink(){ header.classList.toggle("compact",scrollY>45) }
shrink();
addEventListener("scroll",shrink,{passive:true});
document.querySelectorAll("details.drop").forEach((el)=>{
  const drop=/** @type {HTMLDetailsElement} */(el);
  let hover=false,delay;
  const pair=drop.parentElement;pair.onpointerenter=e=>{
    if(e.pointerType!=="mouse"||innerWidth<=1024)return;
    clearTimeout(delay);
    if(!drop.open){hover=true;drop.open=true}
  };
  pair.onpointerleave=()=>{delay=setTimeout(()=>{
    if(innerWidth>1024&&!drop.matches(":focus-within"))drop.open=false;
    hover=false
  },180)};
  drop.querySelector("summary").onclick=e=>{
    if(hover&&drop.open&&e.detail){e.preventDefault();hover=false}
  };
  drop.addEventListener("focusout",()=>setTimeout(()=>{if(!drop.matches(":focus-within"))drop.open=false},0));
  document.addEventListener("click",e=>{
    const target=/** @type {Element} */(e.target);
    if(!drop.contains(target)||target.closest("a"))drop.open=false;
    if(target.closest(".menu a"))$(".menu").open=false;
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&drop.open){drop.open=false;drop.querySelector("summary").focus()}
  });
});
const options=document.querySelectorAll(".land-options button");
options.forEach((option,i)=>option.addEventListener("click",()=>{
  options.forEach((button,j)=>{
    button.setAttribute("aria-expanded",String(i===j));
    document.getElementById("land-"+j).hidden=i!==j;
    $(".z"+j).dataset.on=String(i===j);
  });
}));
const chapterBar=$(".chapters");
if(chapterBar){
  const blocks=Array.from(document.querySelectorAll("[data-chapter]"));
  let previousId="";
  const locate=()=>{
    const line=chapterBar.getBoundingClientRect().bottom+45;
    let active=blocks[0];
    for(const block of blocks)if(block.getBoundingClientRect().top<=line)active=block;
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=blocks[blocks.length-1];
    if(previousId===active.id)return;
    previousId=active.id;
    for(const a of chapterBar.querySelectorAll("a")){
      if(a.hash==="#"+active.id){
        a.setAttribute("aria-current","location");
        chapterBar.scrollLeft=a.offsetLeft-(chapterBar.clientWidth-a.offsetWidth)/2;
      }else a.removeAttribute("aria-current");
    }
    document.querySelectorAll(".fly a").forEach(a=>a.toggleAttribute("data-active",a.getAttribute("href").endsWith("#"+active.id)));
  };
  addEventListener("scroll",locate,{passive:true});
  addEventListener("resize",locate);
  addEventListener("load",locate);
  new ResizeObserver(locate).observe($("main"));
  locate();
}
const cardObserver=new IntersectionObserver(items=>items.forEach(item=>item.target.classList.toggle("lit",item.isIntersecting)),{rootMargin:"-17% 0px -17% 0px"});
document.querySelectorAll(".projects article").forEach(card=>cardObserver.observe(card));
