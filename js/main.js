import { TITLES, META, titleName } from "./data.js";
import { t, LANG, LANGS, setLang, langTag } from "./i18n.js";
import { buildPlan, percent } from "./plan.js";
import { load, save, clear, saveLang, DEFAULT_HOURS } from "./storage.js";

const $ = (id) => document.getElementById(id);
const MAX_HOURS = 48;
const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => reducedMq.matches;

// la card (canvas) si carica solo quando serve
let cardModPromise = null;
const loadCard = () => (cardModPromise ||= import("./card.js"));
const FORMATS = { post: { w: 1080, h: 1350 }, story: { w: 1080, h: 1920 }, badge: { w: 1080, h: 1080 } };

const essentials = TITLES.filter((x) => x.tier === "essential");
const clampHours = (v) => Math.max(0, Math.min(MAX_HOURS, Math.round(v * 2) / 2));
let state = load();
state.hours = clampHours(state.hours);
let format = "post";
let sheetOpen = false;
let recapId = null;
let wasComplete = false;
let posters = new Map();

/* ---------- helpers ---------- */
const SVG_NS = "http://www.w3.org/2000/svg";
function svgIcon(d, w) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ic");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", w || "3.4");
  path.setAttribute("stroke-linecap", "square");
  svg.append(path);
  return svg;
}
const checkIcon = (w) => svgIcon("M5 12.5l4.6 4.6L19 7.5", w);
function diamond() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ic");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("aria-hidden", "true");
  const p = document.createElementNS(SVG_NS, "path");
  p.setAttribute("d", "M8 3l5 5-5 5-5-5z");
  p.setAttribute("fill", "currentColor");
  svg.append(p);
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
const fmtHours = (v) => v.toLocaleString(langTag(), { maximumFractionDigits: 1 });
const name = (title) => titleName(title, LANG);
const recapText = (title) => (title.text[LANG] || title.text.it).recap;
const BG_SELECTOR = ".hud, .site-head, .hero, #main, .site-footer, .finale, .dock";
const setBackgroundInert = (on) => { for (const el of document.querySelectorAll(BG_SELECTOR)) el.toggleAttribute("inert", on); };

/* ---------- testo statico e lingua ---------- */
function applyI18n() {
  document.documentElement.lang = langTag();
  document.documentElement.classList.remove("lang-pending");
  document.title = t("meta.title");
  document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
  $("hero-visual").setAttribute("aria-label", t("ready.meterName"));
  $("sources").textContent = t("footer.sources", { date: new Date(META.lastVerified + "T12:00:00").toLocaleDateString(langTag(), { day: "numeric", month: "long", year: "numeric" }) });
  for (const b of document.querySelectorAll(".langbar__btn")) b.setAttribute("aria-pressed", String(b.dataset.lang === LANG));
  updateDownloadLabel();
}
function switchLang(code) {
  if (code === LANG) return;
  setLang(code);
  saveLang(code);
  applyI18n();
  buildGrid();
  sync({ user: false });
}

/* ---------- locandine ---------- */
function buildPoster(title, index) {
  const id = title.id;
  const must = title.tier === "essential";
  const img = h("img", { class: "poster__img", src: "assets/posters/" + title.poster, alt: "", width: "342", height: "513", loading: index < 6 ? "eager" : "lazy", decoding: "async", draggable: "false" });
  const hit = h("button", { type: "button", class: "poster__hit", "aria-pressed": "false", "aria-label": name(title) + ", " + title.year, "aria-describedby": "pd-" + id },
    img, h("span", { class: "poster__fallback", "aria-hidden": "true", text: name(title) }));
  const stamp = h("span", { class: "poster__stamp", "aria-hidden": "true" }, h("span", {}, checkIcon("4"), t("poster.seenStamp")));
  const badgeMust = h("span", { class: "pbadge pbadge--must" + (must ? "" : " is-useful"), "aria-hidden": "true" }, diamond());
  const half = h("span", { class: "pbadge pbadge--half", "aria-hidden": "true", title: t("poster.readBadge"), hidden: true, text: "½" });
  const num = h("span", { class: "pbadge pbadge--n", "aria-hidden": "true" });
  const info = h("button", { type: "button", class: "poster__info", "aria-haspopup": "dialog", "aria-label": t("poster.info", { title: name(title) }) }, h("span", { "aria-hidden": "true", text: "i" }));
  const front = h("div", { class: "poster__front" }, hit, badgeMust, half, num, stamp, info);
  const desc = h("span", { id: "pd-" + id, class: "sr-only" });
  const cap = h("p", { class: "poster__cap", "aria-hidden": "true", text: name(title) });
  const li = h("li", { class: "poster", "data-id": id, "data-state": "unseen", "data-plan": "out" }, h("div", { class: "poster__stage" }, front), cap, desc);
  img.addEventListener("error", () => li.classList.add("is-broken"));
  posters.set(id, { title, li, hit, info, half, num, desc });

  /* tocco = visto; pressione lunga = riassunto */
  let timer = 0, longDone = false, sx = 0, sy = 0;
  const stop = () => { clearTimeout(timer); timer = 0; };
  hit.addEventListener("pointerdown", (e) => {
    longDone = false; sx = e.clientX; sy = e.clientY; stop();
    timer = setTimeout(() => { longDone = true; openRecap(id, hit); }, 520);
  });
  hit.addEventListener("pointermove", (e) => { if (timer && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) stop(); });
  for (const ev of ["pointerup", "pointerleave", "pointercancel"]) hit.addEventListener(ev, stop);
  hit.addEventListener("contextmenu", (e) => e.preventDefault());
  hit.addEventListener("click", (e) => {
    if (longDone) { longDone = false; e.preventDefault(); return; }
    toggleSeen(id);
  });
  info.addEventListener("click", () => openRecap(id, info));
  return li;
}
function buildGrid() {
  posters = new Map();
  $("grid").replaceChildren(...TITLES.slice().sort((a, b) => a.order - b.order).map((title, i) => buildPoster(title, i)));
}

function toggleSeen(id) {
  const p = posters.get(id);
  const nowSeen = !state.seen.has(id);
  if (nowSeen) state.seen.add(id); else state.seen.delete(id);
  persist();
  p.li.classList.remove("just-seen", "just-unseen");
  void p.li.offsetWidth;
  p.li.classList.add(nowSeen ? "just-seen" : "just-unseen");
  setTimeout(() => p.li.classList.remove("just-seen", "just-unseen"), 800);
  if (nowSeen && navigator.vibrate) navigator.vibrate(14);
  sync({ user: true });
}

function descFor(slot, seen) {
  if (seen) return t("poster.descSeen");
  if (slot[0] === "watch") return t("poster.descWatch", { n: slot[1] });
  if (slot[0] === "extra") return t("poster.descExtra");
  return t("poster.descOut");
}

let lastPlan = null;
function paintPosters() {
  const plan = buildPlan(TITLES, state, state.hours);
  lastPlan = plan;
  const slots = new Map();
  plan.watch.forEach((x, i) => slots.set(x.id, ["watch", i + 1]));
  plan.extras.forEach((x) => slots.set(x.id, ["extra", 0]));
  for (const title of TITLES) {
    const p = posters.get(title.id);
    const seen = state.seen.has(title.id);
    const slot = seen ? ["none", 0] : slots.get(title.id) || ["out", 0];
    p.li.dataset.state = seen ? "seen" : "unseen";
    p.li.dataset.plan = slot[0];
    p.hit.setAttribute("aria-pressed", String(seen));
    p.num.textContent = slot[0] === "watch" ? String(slot[1]) : slot[0] === "extra" ? "+" : "";
    p.num.style.setProperty("--n", String(Math.min(slot[1], 10)));
    const isRead = state.recap.has(title.id) && !seen;
    p.half.hidden = !isRead;
    p.desc.textContent = descFor(slot, seen) + (isRead ? ". " + t("poster.readBadge") : "");
  }
  paintDock(plan);
}

/* ---------- riassunto: la locandina si gira in una carta grande ---------- */
function openRecap(id, opener) {
  if (sheetOpen) return;
  const p = posters.get(id);
  recapId = id;
  const title = p.title;
  $("rcard-img").src = "assets/posters/" + title.poster;
  $("rcard-title").textContent = name(title);
  $("rcard-meta").textContent = String(title.year);
  $("rcard-text").textContent = recapText(title);
  paintRecapRead();
  const root = $("recap");
  root.hidden = false;
  root.classList.remove("is-flipped");
  setBackgroundInert(true);
  root._opener = opener;
  void root.offsetWidth;
  root.classList.add("is-open");
  const flipDelay = reduced() ? 0 : 260;
  setTimeout(() => {
    if (recapId !== id) return;
    root.classList.add("is-flipped");
    setTimeout(() => { if (recapId === id) (state.seen.has(id) ? $("rcard-close") : $("rcard-read")).focus({ preventScroll: true }); }, reduced() ? 0 : 420);
  }, flipDelay);
}
function paintRecapRead() {
  if (!recapId) return;
  const seen = state.seen.has(recapId);
  const btn = $("rcard-read");
  btn.hidden = seen;
  btn.setAttribute("aria-pressed", String(state.recap.has(recapId)));
}
function closeRecap() {
  if (!recapId) return;
  const root = $("recap");
  const opener = root._opener;
  recapId = null;
  root.classList.remove("is-open", "is-flipped");
  setBackgroundInert(false);
  const done = () => { if (!recapId) root.hidden = true; };
  if (reduced()) done(); else setTimeout(done, 300);
  if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
}

/* ---------- dock delle ore ---------- */
function paintDock(plan) {
  const n = plan.watch.length + plan.extras.length;
  const pct = plan.projectedPercent;
  $("hours-val").textContent = fmtHours(state.hours);
  $("plan-info").textContent = n === 0 ? t("dock.summaryNone", { p: pct }) : n === 1 ? t("dock.summaryOne", { p: pct }) : t("dock.summary", { n, p: pct });
  const range = $("hours");
  if (parseFloat(range.value) !== state.hours) range.value = String(state.hours);
  range.style.setProperty("--p", (state.hours / MAX_HOURS) * 100 + "%");
  range.setAttribute("aria-valuetext", t("dock.valueText", { h: fmtHours(state.hours), n, p: pct }));
}
let planRaf = 0;
function setHours(v, persistNow) {
  state.hours = clampHours(v);
  if (persistNow !== false) persist();
  if (!planRaf) planRaf = requestAnimationFrame(() => { planRaf = 0; paintPosters(); if (sheetOpen) renderCard(); });
}

/* ---------- prontezza ---------- */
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
  const seenEss = essentials.filter((x) => state.seen.has(x.id)).length;
  const prev = Number($("hero-pct").dataset.v || 0);
  tween($("hero-pct"), p);
  tween($("hud-pct"), p);
  paintSegments($("hero-mini"), p);
  paintSegments($("hud-bar"), p);
  const hv = $("hero-visual");
  hv.setAttribute("aria-valuenow", String(p));
  hv.setAttribute("aria-valuetext", t("ready.meterValue", { n: p }));
  if (opts && opts.user && p !== prev && !reduced()) { hv.classList.remove("bump"); void hv.offsetWidth; hv.classList.add("bump"); }
  const count = $("count");
  count.textContent = t("grid.count", { seen: seenEss, total: essentials.length });
  count.setAttribute("aria-label", t("grid.countLabel", { seen: seenEss, total: essentials.length }));
  clearTimeout(liveTimer);
  liveTimer = setTimeout(() => { $("live").textContent = t("ready.scoreText", { n: p }); }, 700);

  const complete = p === 100 || seenEss === essentials.length;
  hv.classList.toggle("is-complete", complete);
  $("finale").hidden = !complete || sheetOpen;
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
  paintPosters();
  paintScore(opts);
  paintRecapRead();
  if (sheetOpen) renderCard();
}

/* ---------- card / badge / sheet ---------- */
function cardData() {
  const p = percent(TITLES, state);
  const plan = lastPlan || buildPlan(TITLES, state, state.hours);
  const missing = essentials.filter((x) => !state.seen.has(x.id)).length;
  return {
    percent: p, seen: essentials.length - missing, total: essentials.length, missing,
    missingMinutes: plan.remainingEssentialMinutes,
    next: plan.watch.map(name),
    recaps: [...state.recap].filter((id) => !state.seen.has(id)).length,
  };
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
  closeRecap();
  sheetOpen = true;
  const root = $("sheet");
  root.hidden = false;
  setBackgroundInert(true);
  void root.offsetWidth;
  root.classList.add("is-open");
  $("finale").hidden = true;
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
  paintScore({ user: false });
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
  buildGrid();

  const range = $("hours");
  range.max = String(MAX_HOURS);
  range.value = String(state.hours);
  range.addEventListener("input", () => setHours(parseFloat(range.value), false));
  range.addEventListener("change", persist);
  $("hours-minus").addEventListener("click", () => setHours(state.hours - 0.5));
  $("hours-plus").addEventListener("click", () => setHours(state.hours + 0.5));

  for (const b of document.querySelectorAll(".langbar__btn")) b.addEventListener("click", () => switchLang(b.dataset.lang));

  $("reset").addEventListener("click", () => {
    if (!window.confirm(t("grid.resetConfirm"))) return;
    clear();
    state = { seen: new Set(), recap: new Set(), hours: DEFAULT_HOURS };
    wasComplete = false;
    sync({ user: false });
  });

  $("open-share").addEventListener("click", openSheet);
  $("finale-cta").addEventListener("click", openSheet);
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

  document.getElementById("recap").querySelector(".recap__backdrop").addEventListener("click", closeRecap);
  $("rcard-close").addEventListener("click", closeRecap);
  $("rcard-read").addEventListener("click", () => {
    if (!recapId) return;
    if (state.recap.has(recapId)) state.recap.delete(recapId); else state.recap.add(recapId);
    persist();
    sync({ user: true });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (sheetOpen) closeSheet(); else if (recapId) closeRecap();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => $("hud").classList.toggle("is-on", !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0)).observe($("hero-visual"));
  }
  wasComplete = percent(TITLES, state) === 100 || essentials.every((x) => state.seen.has(x.id));
  sync({ user: false });
}
init();
