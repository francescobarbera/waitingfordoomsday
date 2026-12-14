import { TITLES, META, titleName } from "./data.js?v=7537ecdb02";
import { t, LANG, LANGS, setLang, langTag } from "./i18n.js?v=7537ecdb02";
import { percent, remainingMinutes, missed, splitMinutes } from "./plan.js?v=7537ecdb02";
import { load, save, clear, saveLang } from "./storage.js?v=7537ecdb02";

const $ = (id) => document.getElementById(id);
const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => reducedMq.matches;

// la card (canvas) si carica solo quando serve
let cardModPromise = null;
const loadCard = () => (cardModPromise ||= import("./card.js?v=7537ecdb02"));
const FORMATS = { post: { w: 1080, h: 1350 }, story: { w: 1080, h: 1920 }, badge: { w: 1080, h: 1080 } };

// Percorsi relativi a questo modulo: valgono sia per / sia per le pagine per lingua (/en/, /de/, ...).
const POSTERS = new URL("../assets/posters/", import.meta.url).href;
// Locandina: la versione piccola (216 px, assets/posters/sm/) basta per 72 px CSS fino a 3x; la grande solo oltre.
const posterAttrs = (title) => ({ src: POSTERS + "sm/" + title.poster, srcset: POSTERS + "sm/" + title.poster + " 216w, " + POSTERS + title.poster + " 342w", sizes: "4.5rem", width: "216", height: "324" });
// Pagina con la lingua nell'URL (data-lang su <html>): cambiare lingua vuol dire aprire la pagina di quella lingua.
const FIXED_LANG = document.documentElement.dataset.lang || "";

const ORDERED = TITLES.slice().sort((a, b) => a.order - b.order);
let state = load();
let format = "post";
let sheetOpen = false;
let wasComplete = false;
let rows = new Map();

/* ---------- helpers ---------- */
const SVG_NS = "http://www.w3.org/2000/svg";
function checkIcon() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ic");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", "M5 12.5l4.6 4.6L19 7.5");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "4");
  path.setAttribute("stroke-linecap", "square");
  svg.append(path);
  return svg;
}
function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) if (c != null) el.append(c);
  return el;
}
const persist = () => save(state);
const name = (title) => titleName(title, LANG);
const recapText = (title) => (title.text[LANG] || title.text.it).recap;
const BG_SELECTOR = ".site-head, #main, .site-footer";
const setBackgroundInert = (on) => { for (const el of document.querySelectorAll(BG_SELECTOR)) el.toggleAttribute("inert", on); };

/** "1 h 44 min" (le serie: "Serie · 4 h 51 min") */
function runtimeText(title) {
  const { h: hh, m } = splitMinutes(title.runtime);
  const series = title.type === "serie";
  if (hh && m) return t(series ? "runtime.series" : "runtime.film", { h: hh, m: String(m).padStart(2, "0") });
  if (hh) return t(series ? "runtime.seriesHours" : "runtime.filmHours", { h: hh });
  return t("runtime.filmMin", { m });
}

/** Frase della barra: { lead: "Ti mancano", time: "23 ore e 40 min" } oppure { done: "..." } */
function leftParts() {
  const min = remainingMinutes(TITLES, state);
  if (min === 0) return { done: t("dock.allSeen") };
  const { h: hh, m } = splitMinutes(min);
  const hours = hh === 1 ? t("dock.hoursOne") : t("dock.hoursMany", { h: hh });
  const mins = t("dock.minutes", { m });
  let time, one;
  if (hh && m) { time = hours + " " + t("dock.and") + " " + mins; one = hh === 1; }
  else if (hh) { time = hours; one = hh === 1; }
  else { time = mins; one = m === 1; }
  return { lead: t(one ? "dock.leftOne" : "dock.leftMany"), time };
}
function leftSentence() {
  const p = leftParts();
  return p.done || p.lead + " " + p.time;
}

/* ---------- testo statico e lingua ---------- */
function applyI18n() {
  document.documentElement.lang = langTag();
  document.documentElement.classList.remove("lang-pending");
  document.title = t("meta.title");
  document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
  $("sources").textContent = t("footer.sources", { date: new Date(META.lastVerified + "T12:00:00").toLocaleDateString(langTag(), { day: "numeric", month: "long", year: "numeric" }) });
  for (const b of document.querySelectorAll(".langbar__btn")) b.setAttribute("aria-pressed", String(b.dataset.lang === LANG));
  updateDownloadLabel();
}
function switchLang(code) {
  if (code === LANG) return;
  if (FIXED_LANG) {
    saveLang(code);
    window.location.assign(new URL("../" + code + "/", import.meta.url).href);
    return;
  }
  setLang(code);
  saveLang(code);
  applyI18n();
  buildList();
  sync({ user: false });
}

/* ---------- lista ---------- */
function buildRow(title, index) {
  const id = title.id;
  const img = h("img", { class: "row__img", ...posterAttrs(title), alt: "", loading: index < 6 ? "eager" : "lazy", decoding: "async", draggable: "false" });
  const poster = h("span", { class: "row__poster", "aria-hidden": "true" }, img, h("span", { class: "row__fallback", text: name(title) }),
    h("span", { class: "row__stamp" }, checkIcon()));
  const body = h("span", { class: "row__body" },
    h("span", { class: "row__title", text: name(title) }),
    h("span", { class: "row__meta" }, h("span", { text: String(title.year) }), h("span", { class: "row__dot", "aria-hidden": "true", text: "·" }), h("span", { text: runtimeText(title) })));
  const status = h("span", { class: "row__status", "aria-hidden": "true" },
    h("span", { class: "row__check" }, checkIcon()),
    h("span", { class: "row__status-text" }));
  const btn = h("button", { type: "button", class: "row__btn", "aria-pressed": "false" },
    h("span", { class: "row__num", "aria-hidden": "true", text: String(index + 1) }), poster, body, status);
  const li = h("li", { class: "row", "data-id": id, "data-state": "unseen" }, btn);
  img.addEventListener("error", () => li.classList.add("is-broken"));
  btn.addEventListener("click", () => toggleSeen(id));
  rows.set(id, { title, li, btn, status });
  return li;
}
function buildList() {
  rows = new Map();
  $("list").replaceChildren(...ORDERED.map((title, i) => buildRow(title, i)));
}

function toggleSeen(id) {
  const r = rows.get(id);
  const nowSeen = !state.seen.has(id);
  if (nowSeen) state.seen.add(id); else state.seen.delete(id);
  persist();
  r.li.classList.remove("just-seen", "just-unseen");
  void r.li.offsetWidth;
  r.li.classList.add(nowSeen ? "just-seen" : "just-unseen");
  setTimeout(() => r.li.classList.remove("just-seen", "just-unseen"), 800);
  if (nowSeen && navigator.vibrate) navigator.vibrate(14);
  sync({ user: true });
}

function paintRows() {
  for (const title of ORDERED) {
    const r = rows.get(title.id);
    const seen = state.seen.has(title.id);
    r.li.dataset.state = seen ? "seen" : "unseen";
    r.btn.setAttribute("aria-pressed", String(seen));
    r.status.querySelector(".row__status-text").textContent = seen ? t("row.seen") : t("row.toSee");
  }
}

/* ---------- barra in basso: ore che mancano ---------- */
function paintDock() {
  const p = leftParts();
  const el = $("dock-left");
  if (p.done) el.replaceChildren(h("span", { class: "headbar__done", text: p.done }));
  else el.replaceChildren(h("span", { class: "headbar__lead", text: p.lead }), " ", h("b", { class: "headbar__time", text: p.time }));
}

/* ---------- "Cosa ti sei perso" ---------- */
function paintMissed() {
  const list = missed(TITLES, state);
  $("missed-list").replaceChildren(...list.map((title) => h("li", { class: "miss", "data-id": title.id },
    h("img", { class: "miss__img", ...posterAttrs(title), alt: "", loading: "lazy", decoding: "async" }),
    h("div", { class: "miss__body" },
      h("h3", { class: "miss__title", text: name(title) }),
      h("p", { class: "miss__meta", text: title.year + " · " + runtimeText(title) }),
      h("p", { class: "miss__text", text: recapText(title) })))));
  const all = list.length === 0;
  $("missed-ready").hidden = !all;
  $("missed-intro").hidden = all;
  $("missed-spoiler").hidden = all;
}

/* ---------- progresso ---------- */
const tweens = new WeakMap();
function tween(el, to) {
  const from = Number(el.dataset.v || 0);
  el.dataset.v = String(to);
  cancelAnimationFrame(tweens.get(el) || 0);
  if (reduced() || from === to) { el.textContent = String(to); return; }
  const t0 = performance.now(), dur = 520;
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = String(Math.round(from + (to - from) * e));
    if (k < 1) tweens.set(el, requestAnimationFrame(step));
  };
  tweens.set(el, requestAnimationFrame(step));
}
function paintSegments(container, p) {
  const on = Math.round((p / 100) * 20);
  [...container.children].forEach((el, i) => {
    const was = el.classList.contains("on");
    const is = i < on;
    el.classList.toggle("on", is);
    if (is && !was && !reduced()) {
      el.classList.remove("pop");
      void el.offsetWidth;
      el.style.setProperty("animation-delay", Math.min(i, 20) * 12 + "ms");
      el.classList.add("pop");
      el.addEventListener("animationend", () => el.classList.remove("pop"), { once: true });
    }
  });
}
let liveTimer = 0;
function paintScore(opts) {
  const p = percent(TITLES, state);
  const seen = TITLES.filter((x) => state.seen.has(x.id)).length;
  const prev = Number($("hero-pct").dataset.v || 0);
  tween($("hero-pct"), p);
  paintSegments($("hero-mini"), p);
  const hv = $("hero-visual");
  hv.setAttribute("aria-valuenow", String(p));
  hv.setAttribute("aria-valuetext", t("ready.meterValue", { n: p }));
  if (opts && opts.user && p !== prev && !reduced()) { hv.classList.remove("bump"); void hv.offsetWidth; hv.classList.add("bump"); }
  $("count").textContent = t("list.count", { seen, total: TITLES.length });
  clearTimeout(liveTimer);
  liveTimer = setTimeout(() => { $("live").textContent = t("ready.scoreText", { n: p }) + ". " + leftSentence(); }, 700);

  const complete = seen === TITLES.length;
  hv.classList.toggle("is-complete", complete);
  if (complete && !wasComplete && opts && opts.user) celebrate();
  wasComplete = complete;
  $("card").setAttribute("aria-label", t("ready.cardAlt", { n: p }));
}
function celebrate() {
  if (reduced()) return;
  const box = $("confetti");
  box.replaceChildren();
  for (let i = 0; i < 36; i++) {
    const c = document.createElement("i");
    c.style.setProperty("--x", Math.round(Math.random() * 100) + "vw");
    c.style.setProperty("--dx", Math.round((Math.random() - 0.5) * 240) + "px");
    c.style.setProperty("--r", Math.round((Math.random() - 0.5) * 900) + "deg");
    c.style.setProperty("--t", (1500 + Math.round(Math.random() * 1100)) + "ms");
    c.style.setProperty("--w", Math.round(Math.random() * 350) + "ms");
    box.append(c);
  }
  setTimeout(() => box.replaceChildren(), 3200);
  if (navigator.vibrate) navigator.vibrate([20, 40, 20, 40, 60]);
}
function sync(opts) {
  paintRows();
  paintDock();
  paintMissed();
  paintScore(opts);
  if (sheetOpen) renderCard();
}

/* ---------- card / badge / sheet ---------- */
function cardData() {
  const missing = TITLES.filter((x) => !state.seen.has(x.id)).length;
  return { percent: percent(TITLES, state), missing, missingMinutes: remainingMinutes(TITLES, state) };
}
let cardQueued = false;
let drawSeq = 0;
const idle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));
function renderCard() {
  if (!sheetOpen || cardQueued) return;
  cardQueued = true;
  idle(async () => {
    cardQueued = false;
    const seq = ++drawSeq;
    const { drawCard } = await loadCard();
    if (document.fonts) {
      try {
        await Promise.all([
          document.fonts.load('700 28px "Cinzel"'), document.fonts.load('900 118px "Cinzel"'),
          document.fonts.load('900 440px "Big Shoulders Display"'), document.fonts.load('700 46px "Source Sans 3"'),
        ]);
      } catch (e) { /* font di sistema come ripiego */ }
      await document.fonts.ready;
    }
    if (seq !== drawSeq || !sheetOpen) return;
    const d = cardData();
    const canvas = $("card");
    drawCard(canvas, format, d);
    canvas.setAttribute("aria-label", t("ready.cardAlt", { n: d.percent }));
    canvas.dataset.percent = String(d.percent);
    canvas.dataset.format = format;
  });
}
function openSheet() {
  sheetOpen = true;
  const root = $("sheet");
  root.hidden = false;
  setBackgroundInert(true);
  void root.offsetWidth;
  root.classList.add("is-open");
  const canShare = typeof navigator.share === "function";
  $("share").hidden = !canShare;
  setStatus("");
  renderCard();
  setTimeout(() => (document.querySelector('input[name="format"]:checked') || $("sheet-close")).focus({ preventScroll: true }), reduced() ? 0 : 200);
}
function closeSheet() {
  if (!sheetOpen) return;
  sheetOpen = false;
  const root = $("sheet");
  root.classList.remove("is-open");
  setBackgroundInert(false);
  const done = () => { if (!sheetOpen) root.hidden = true; };
  if (reduced()) done(); else setTimeout(done, 300);
  $("open-share").focus({ preventScroll: true });
}
const fileName = () => t("card.fileName", { w: FORMATS[format].w, h: FORMATS[format].h });
const setStatus = (msg) => { $("card-status").textContent = msg; };
async function currentBlob() {
  const { drawCard, canvasToBlob } = await loadCard();
  drawCard($("card"), format, cardData());
  return canvasToBlob($("card"));
}
async function download() {
  const blob = await currentBlob();
  const url = URL.createObjectURL(blob);
  const a = h("a", { href: url, download: fileName() });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
async function share() {
  const text = t("card.shareText", { n: cardData().percent });
  try {
    const blob = await currentBlob();
    const file = new File([blob], fileName(), { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text, title: t("card.shareTitle") });
    } else {
      await navigator.share({ text, title: t("card.shareTitle") });
      setStatus(t("ready.shareUnavailable"));
    }
  } catch (e) {
    if (e && e.name === "AbortError") return;
    setStatus(t("ready.shareFailed"));
  }
}
function updateDownloadLabel() {
  const f = FORMATS[format];
  $("download").textContent = t("ready.downloadSize", { w: f.w, h: f.h });
}

/* ---------- init ---------- */
function init() {
  const fromHtml = document.documentElement.lang.split("-")[0];
  setLang(LANGS.some((l) => l.code === fromHtml) ? fromHtml : "it");
  applyI18n();
  buildList();

  for (const b of document.querySelectorAll(".langbar__btn")) b.addEventListener("click", () => switchLang(b.dataset.lang));

  $("reset").addEventListener("click", () => {
    if (!window.confirm(t("list.resetConfirm"))) return;
    clear();
    state = { seen: new Set() };
    wasComplete = false;
    sync({ user: false });
  });

  $("open-share").addEventListener("click", openSheet);
  $("sheet-close").addEventListener("click", closeSheet);
  $("sheet-backdrop").addEventListener("click", closeSheet);
  for (const r of document.querySelectorAll('input[name="format"]')) {
    r.addEventListener("change", () => {
      if (!r.checked) return;
      format = r.value;
      $("preview").dataset.format = format;
      updateDownloadLabel();
      setStatus("");
      renderCard();
    });
  }
  $("download").addEventListener("click", download);
  $("share").addEventListener("click", share);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheetOpen) closeSheet();
  });
  wasComplete = TITLES.every((x) => state.seen.has(x.id));
  sync({ user: false });
  document.documentElement.classList.remove("list-pending");
}
init();
