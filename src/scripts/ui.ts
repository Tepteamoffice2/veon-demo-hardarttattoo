// Шапка, меню, покажчик, порівняння, нижня панель. Без скрипта все працює через details і звичайні посилання.
const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const head = $<HTMLElement>(".head");
const onScroll = () => head?.classList.toggle("is-stuck", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menu = $<HTMLDetailsElement>(".menu");
const outside = [$("#main"), $(".foot")];
const bar = $<HTMLElement>("[data-bar]");
let menuOpen = false;
if (menu) {
  menu.addEventListener("toggle", () => {
    menuOpen = menu.open;
    document.documentElement.style.overflowY = menuOpen ? "hidden" : "";
    outside.forEach((el) => el?.toggleAttribute("inert", menuOpen));
    updateBar();
  });
  const close = () => {
    menu.open = false;
    document.documentElement.style.overflowY = "";
    outside.forEach((el) => el?.removeAttribute("inert"));
  };
  menu.querySelectorAll(".menu__panel a").forEach((a) => a.addEventListener("click", close));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { close(); $<HTMLElement>("summary", menu)?.focus(); } });
  matchMedia("(min-width: 1180px)").addEventListener("change", (e) => { if (e.matches) close(); });
}

// Покажчик: завжди один відкритий; браузер без details[name] теж закриває сусідів.
const items = [...document.querySelectorAll<HTMLDetailsElement>("[data-styles] > details")];
items.forEach((item) => {
  $("summary", item)?.addEventListener("click", (e) => {
    e.preventDefault();
    if (item.open) return;
    const summary = e.currentTarget as HTMLElement;
    items.forEach((o) => { if (o !== item) o.open = false; });
    item.open = true;
    // Відкритий вище рядок закрився: повертаємо вибраний рядок у поле зору.
    const top = summary.getBoundingClientRect().top;
    const panel = $(".panel", item)?.getBoundingClientRect().top ?? top;
    if (head && matchMedia("(min-width: 960px)").matches) {
      // Панель стоїть праворуч угорі: показуємо її цілком, коли верх сховано під шапкою.
      if (panel < head.offsetHeight - 80) scrollBy({ top: panel - head.offsetHeight - 24, behavior: calm ? "instant" : "smooth" });
    } else if (head && top < head.offsetHeight) scrollBy({ top: top - head.offsetHeight - 8, behavior: "instant" });
  });
});

document.querySelectorAll<HTMLElement>("[data-compare]").forEach((c) => {
  const input = $<HTMLInputElement>("input", c), stage = $<HTMLElement>(".cmp__stage", c);
  if (!input || !stage) return;
  const set = () => { stage.style.setProperty("--p", input.value); input.setAttribute("aria-valuetext", `до: ${input.value} %, після: ${100 - Number(input.value)} %`); };
  input.addEventListener("input", set);
  set();
});

let heroGone = false, atEnd = false;
function updateBar() {
  const on = heroGone && !atEnd && !menuOpen;
  bar?.classList.toggle("is-on", on);
  bar?.toggleAttribute("inert", !on);
}
const heroActions = $("[data-hero-actions]"), contacts = $("#contacts");
if (heroActions && contacts) {
  new IntersectionObserver(([e]) => { if (e) { heroGone = !e.isIntersecting && e.boundingClientRect.top < innerHeight / 2; updateBar(); } }).observe(heroActions);
  new IntersectionObserver(([e]) => { if (e) { atEnd = e.isIntersecting || e.boundingClientRect.top < 0; updateBar(); } }).observe(contacts);
}

// Перенесення грає один раз: після завершення знімаємо анімацію, щоб зміна розміру вікна її не повторювала.
const heroColor = $<HTMLElement>(".hero__photo .tr__color");
heroColor?.addEventListener("animationend", () => { heroColor.style.animation = "none"; }, { once: true });
export {};
