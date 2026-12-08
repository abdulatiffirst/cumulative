import { translations } from "./i18n.js";

/* ---------- Mobile navigation ---------- */
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

const setMenu = (open) => {
  nav?.classList.toggle("open", open);
  menuButton?.setAttribute("aria-expanded", String(open));
};

menuButton?.addEventListener("click", () =>
  setMenu(!nav.classList.contains("open")),
);
nav
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

/* ---------- Language switching ---------- */
const STORAGE_KEY = "lang";
const select = document.getElementById("language");
const textEls = [...document.querySelectorAll("[data-i18n]")];
const ariaEls = [...document.querySelectorAll("[data-i18n-aria]")];

// Russian is the source text already in the HTML — remember it so we can switch back.
const ru = new Map(textEls.map((el) => [el, el.innerHTML]));
const ruAria = new Map(
  ariaEls.map((el) => [el, el.getAttribute("aria-label")]),
);

const setLanguage = (lang) => {
  const dict = translations[lang]; // undefined for "ru"
  textEls.forEach((el) => {
    const value = dict?.[el.dataset.i18n];
    el.innerHTML = value ?? ru.get(el);
  });
  ariaEls.forEach((el) => {
    const value = dict?.[el.dataset.i18nAria];
    el.setAttribute("aria-label", value ?? ruAria.get(el));
  });
  document.documentElement.lang = lang;
  if (select) select.value = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
};

let saved = "ru";
try {
  saved = localStorage.getItem(STORAGE_KEY) || "ru";
} catch {}
if (saved !== "ru" && translations[saved]) setLanguage(saved);
else if (select) select.value = "ru";

select?.addEventListener("change", () => setLanguage(select.value));
