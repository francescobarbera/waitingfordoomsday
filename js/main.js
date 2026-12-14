import { TITLES, META } from "./data.js";
import { t, LANG } from "./i18n.js";
import { buildPlan, percent, splitMinutes, daysUntil } from "./plan.js";
import { load, save, clear, DEFAULT_HOURS } from "./storage.js";

const $ = (id) => document.getElementById(id);
// la card (canvas) si carica solo quando serve, dopo il primo rendering
let cardMod = null;
let cardModPromise = null;
function loadCard() {
  if (!cardModPromise) cardModPromise = import("./card.js").then((m) => { cardMod = m; return m; });
  return cardModPromise;
}
const FORMATS = { post: { w: 1080, h: 1350 }, story: { w: 1080, h: 1920 } };
const essentials = TITLES.filter((x) => x.tier === "essential");
let state = load();
let format = "post";
const openDetails = new Set();

/* Icone SVG (stesso disegno del designer) */
const SVG_NS = "http://www.w3.org/2000/svg";
function svgIcon(paths, cls) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ic" + (cls ? " " + cls : ""));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  for (const p of paths) {
    const path = document.createElementNS(SVG_NS, "path");
    for (const [k, v] of Object.entries(p)) path.setAttribute(k, v);
    svg.append(path);
  }
  return svg;
}
const tickIcon = () => svgIcon([{ class: "tick", d: "M5 12.5l4.6 4.6L19 7.5", fill: "none", stroke: "currentColor", "stroke-width": "3.4", "stroke-linecap": "square", "stroke-linejoin": "miter", pathLength: "1" }]);
const chevronIcon = () => svgIcon([{ d: "M6 9l6 6 6-6", fill: "none", stroke: "currentColor", "stroke-width": "2.6", "stroke-linecap": "square" }], "chev");
const clockIcon = () => svgIcon([
  { d: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18", fill: "none", stroke: "currentColor", "stroke-width": "2" },
  { d: "M12 7v5l3.5 2", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "square" },
]);
function diamondIcon(kind) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ic ic--sm");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const outline = document.createElementNS(SVG_NS, "path");
  outline.setAttribute("d", "M8 1l7 7-7 7-7-7z");
  outline.setAttribute("fill", kind === "must" ? "currentColor" : "none");
  outline.setAttribute("stroke", "currentColor");
  outline.setAttribute("stroke-width", "1.6");
  svg.append(outline);
  return svg;
}

/* ---------- helpers ---------- */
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
const txt = (title) => title.text[LANG];
function fmtTime(min) {
  const { h: hh, m } = splitMinutes(min);
  if (hh && m) return t("plan.timeHM", { h: hh, m });
  if (hh) return t("plan.timeH", { h: hh });
  return t("plan.timeM", { m });
}
function metaLine(title) {
  const kind = title.type === "serie" ? t("seen.typeSerie") : t("seen.typeFilm");
  const approx = title.type === "serie" ? "≈ " : "";
  return title.year + " · " + kind + " · " + approx + fmtTime(title.runtime);
}
function persist() { save(state); }

/** Checkbox disegnato: input nativo + riquadro con spunta. */
function checkbox(attrs) {
  const input = h("input", Object.assign({ type: "checkbox", class: "cb__input" }, attrs));
  return { input, wrap: h("span", { class: "cb" }, input, h("span", { class: "cb__box", "aria-hidden": "true" }, tickIcon())) };
}

/* ---------- static text ---------- */
function applyI18n() {
  document.documentElement.lang = LANG;
  document.title = t("meta.title");
  document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
  $("sources").textContent = t("footer.sources", { date: new Date(META.lastVerified + "T12:00:00").toLocaleDateString(LANG, { day: "numeric", month: "long", year: "numeric" }) });
  const d = daysUntil(META.releaseDate, new Date());
  const cd = $("countdown");
  if (d > 1) cd.replaceChildren(h("b", { text: String(d) }), h("span", { text: t("hero.countdownManyPre") }), h("span", { class: "sr-only", text: t("hero.countdownMany", { n: d }) }));
  else if (d === 1) cd.replaceChildren(h("b", { text: "1" }), h("span", { text: t("hero.countdownOnePre") }), h("span", { class: "sr-only", text: t("hero.countdownOne") }));
  else cd.replaceChildren(h("span", { text: d === 0 ? t("hero.countdownToday") : t("hero.countdownPast") }));
  $("count-essential").textContent = t("seen.countTitles", { n: essentials.length });
  $("count-useful").textContent = t("seen.countTitles", { n: TITLES.length - essentials.length });
}

/* ---------- checklist (built once) ---------- */
function buildChecklist() {
  for (const title of TITLES) {
    const id = "seen-" + title.id;
    const cb = checkbox({ id, "data-id": title.id });
    cb.input.checked = state.seen.has(title.id);
    cb.input.addEventListener("change", () => {
      if (cb.input.checked) state.seen.add(title.id); else state.seen.delete(title.id);
      persist();
      renderAll();
    });
    const must = title.tier === "essential";
    const tag = h("span", { class: "tag " + (must ? "tag--must" : "tag--opt") }, diamondIcon(must ? "must" : "opt"), must ? t("seen.tierEssential") : t("seen.tierUseful"));
    const label = h("label", { class: "film__body", for: id },
      h("span", { class: "film__title name", text: title.title }),
      h("span", { class: "film__meta" }, tag, h("span", { class: "nw", text: metaLine(title) })));
    const st = h("span", { class: "film__state" },
      h("span", { class: "on", text: "✓ " + t("seen.seenLabel") }),
      h("span", { class: "off", text: t("seen.notSeen") }));
    const film = h("div", { class: "film" }, cb.wrap, label, st);
    // clic sull'area della card (fuori da input e label) alterna la spunta
    film.addEventListener("click", (e) => {
      if (e.target.closest("input, label")) return;
      cb.input.click();
    });
    const details = h("details", { class: "why" }, h("summary", { text: t("seen.why") }), h("p", { text: txt(title).why }));
    $(title.tier === "essential" ? "list-essential" : "list-useful").append(h("li", { class: "title-item" }, film, details));
  }
}
function syncChecklist() {
  for (const input of document.querySelectorAll("input[data-id]")) input.checked = state.seen.has(input.dataset.id);
}

/* ---------- plan ---------- */
function titleLine(title) {
  return [h("strong", { text: title.title }), h("span", { class: "meta", text: metaLine(title) })];
}
function recapItem(title) {
  const rid = "recap-" + title.id;
  const read = state.recap.has(title.id);
  const cb = checkbox({ id: rid, "data-recap": title.id });
  cb.input.checked = read;
  cb.input.addEventListener("change", () => {
    if (cb.input.checked) state.recap.add(title.id); else state.recap.delete(title.id);
    persist();
    renderAll();
  });
  const det = h("details", { id: "rd-" + title.id },
    h("summary", {},
      h("span", {}, h("strong", { text: title.title }), read ? h("span", { class: "badge", text: "✓ " + t("plan.recapReadDone") }) : null),
      h("span", { class: "time" }, clockIcon(), t("plan.recapBadge")),
      chevronIcon()),
    h("div", { class: "recap-body" },
      h("p", { class: "why-line", text: txt(title).why }),
      h("p", { text: txt(title).recap }),
      h("p", { class: "help", text: t("plan.readMinutes") }),
      h("div", { class: "recap-read" }, cb.wrap, h("label", { for: rid, text: t("plan.recapRead") }))));
  if (openDetails.has(det.id)) det.open = true;
  det.addEventListener("toggle", () => { if (det.open) openDetails.add(det.id); else openDetails.delete(det.id); });
  return h("li", {}, det);
}

function renderPlan() {
  const plan = buildPlan(TITLES, state, state.hours);
  const seenEss = essentials.filter((x) => state.seen.has(x.id)).length;

  $("plan-summary").replaceChildren(
    h("p", { class: "lead-line", text: t("plan.progressText", { seen: seenEss, total: essentials.length }) }),
    h("progress", { max: String(essentials.length), value: String(seenEss), "aria-label": t("plan.progressTitle") }),
    h("p", { text: seenEss === essentials.length ? t("plan.allDone") : t("plan.remainingText", { time: fmtTime(plan.remainingEssentialMinutes) }) }),
    plan.watch.length || plan.extras.length ? h("p", { text: t("plan.watchTotal", { time: fmtTime(plan.planMinutes), budget: fmtTime(plan.budget) }) }) : null,
    h("p", { text: t("plan.projected", { n: plan.projectedPercent }) }));

  const out = $("plan-out");
  const nodes = [];
  if (plan.watch.length) {
    nodes.push(h("h3", { text: t("plan.watchTitle") }));
    nodes.push(h("ol", { class: "plan-list", id: "plan-watch" }, plan.watch.map((x) => h("li", {}, h("div", {}, titleLine(x))))));
  } else if (plan.recaps.length) {
    nodes.push(h("p", { text: t("plan.watchEmpty") }));
  }
  if (plan.extras.length) {
    nodes.push(h("h3", { text: t("plan.extrasTitle") }));
    nodes.push(h("p", { class: "help", text: t("plan.extrasLead") }));
    nodes.push(h("ul", { class: "plan-list", id: "plan-extras" }, plan.extras.map((x) => h("li", {}, h("div", {}, titleLine(x))))));
  }
  if (plan.recaps.length) {
    nodes.push(h("h3", { text: t("plan.recapsTitle") }));
    nodes.push(h("p", { class: "help", text: t("plan.recapsLead") }));
    nodes.push(h("ul", { class: "recap-list", id: "recaps" }, plan.recaps.map(recapItem)));
  }
  if (plan.recapsOptional.length) {
    nodes.push(h("h3", { text: t("plan.recapsOptionalTitle") }));
    nodes.push(h("ul", { class: "recap-list", id: "recaps-optional" }, plan.recapsOptional.map(recapItem)));
  }
  const focusId = document.activeElement && out.contains(document.activeElement) ? document.activeElement.id : "";
  out.replaceChildren(...nodes);
  if (focusId) { const el = document.getElementById(focusId); if (el) el.focus(); }
  syncChips();
}

/* ---------- readiness + card ---------- */
function verdictFor(p) {
  return p >= 100 ? t("ready.verdict4") : p >= 75 ? t("ready.verdict3") : p >= 40 ? t("ready.verdict2") : p >= 10 ? t("ready.verdict1") : t("ready.verdict0");
}
function cardData() {
  const p = percent(TITLES, state);
  const plan = buildPlan(TITLES, state, state.hours);
  const missing = essentials.filter((x) => !state.seen.has(x.id)).length;
  return {
    percent: p,
    seen: essentials.length - missing,
    total: essentials.length,
    missing,
    missingMinutes: plan.remainingEssentialMinutes,
    next: plan.watch.map((x) => x.title),
    recaps: [...state.recap].filter((id) => !state.seen.has(id)).length,
    verdict: verdictFor(p),
  };
}
function paintSegments(container, p) {
  const on = Math.round((p / 100) * 20);
  [...container.children].forEach((el, i) => el.classList.toggle("on", i < on));
}
let cardQueued = false;
let cardVisible = false;
let cardPending = false;
const cardObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
  if (entries.some((e) => e.isIntersecting)) {
    cardVisible = true;
    cardObserver.disconnect();
    if (cardPending) { cardPending = false; renderCard(); }
  }
}, { rootMargin: "200px" }) : null;
if (cardObserver) cardObserver.observe($("card")); else cardVisible = true;
const idle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));
function renderCard() {
  if (!cardVisible) { cardPending = true; return; }
  if (cardQueued) return;
  cardQueued = true;
  // disegna la card quando il browser e libero, cosi il primo rendering della pagina non viene rallentato
  idle(async () => {
    cardQueued = false;
    const { drawCard } = await loadCard();
    if (document.fonts) {
      try {
        await Promise.all([
          document.fonts.load('700 28px "Cinzel"'),
          document.fonts.load('900 118px "Cinzel"'),
          document.fonts.load('900 440px "Big Shoulders Display"'),
          document.fonts.load('700 46px "Source Sans 3"'),
        ]);
      } catch (e) { /* font di sistema come ripiego */ }
      await document.fonts.ready;
    }
    const d = cardData();
    const canvas = $("card");
    drawCard(canvas, format, d);
    canvas.setAttribute("aria-label", t("ready.cardAlt", { n: d.percent }));
    canvas.dataset.percent = String(d.percent);
    canvas.dataset.format = format;
  });
}
function renderScore() {
  const d = cardData();
  const score = $("score-text");
  score.replaceChildren(h("span", { class: "sr-only", text: t("ready.scoreText", { n: d.percent }) }), h("span", { "aria-hidden": "true", text: String(d.percent) }), h("small", { class: "pct", "aria-hidden": "true", text: "%" }));
  score.setAttribute("aria-valuenow", String(d.percent));
  score.setAttribute("aria-valuetext", t("ready.meterValue", { n: d.percent }));
  paintSegments($("meter"), d.percent);
  $("verdict").textContent = d.verdict;
  $("card").setAttribute("aria-label", t("ready.cardAlt", { n: d.percent }));
  $("hero-pct").textContent = String(d.percent);
  paintSegments($("hero-mini"), d.percent);
  $("hero-visual").setAttribute("aria-label", t("ready.heroAlt", { n: d.percent }));
}
function renderAll() {
  renderPlan();
  renderScore();
  renderCard();
}

/* ---------- hours ---------- */
function setHours(v) {
  const hours = $("hours");
  const val = Math.max(0, Math.min(200, Math.round(v * 2) / 2));
  state.hours = val;
  hours.value = String(val);
  persist();
  renderPlan();
  renderScore();
  renderCard();
}
function syncChips() {
  for (const r of document.querySelectorAll('.chip input')) r.checked = parseFloat(r.value) === state.hours;
}

/* ---------- download / share ---------- */
function fileName() {
  const f = FORMATS[format];
  return t("card.fileName", { w: f.w, h: f.h });
}
function setStatus(msg) { $("card-status").textContent = msg; }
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
  const d = cardData();
  const text = t("card.shareText", { n: d.percent });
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
  applyI18n();
  buildChecklist();
  const hours = $("hours");
  hours.value = String(state.hours);
  hours.addEventListener("input", () => {
    const v = parseFloat(hours.value.replace(",", "."));
    state.hours = isFinite(v) && v > 0 ? Math.min(v, 200) : 0;
    persist();
    renderPlan();
    renderScore();
    renderCard();
  });
  $("hours-minus").addEventListener("click", () => setHours((state.hours || 0) - 0.5));
  $("hours-plus").addEventListener("click", () => setHours((state.hours || 0) + 0.5));
  for (const r of document.querySelectorAll(".chip input")) r.addEventListener("change", () => { if (r.checked) setHours(parseFloat(r.value)); });
  $("reset").addEventListener("click", () => {
    if (!window.confirm(t("seen.resetConfirm"))) return;
    clear();
    state = { seen: new Set(), recap: new Set(), hours: DEFAULT_HOURS };
    hours.value = String(DEFAULT_HOURS);
    openDetails.clear();
    syncChecklist();
    renderAll();
  });
  for (const r of document.querySelectorAll('input[name="format"]')) {
    r.addEventListener("change", () => { if (r.checked) { format = r.value; updateDownloadLabel(); setStatus(""); renderCard(); } });
  }
  $("download").addEventListener("click", download);
  if (typeof navigator.share === "function") { $("share").hidden = false; $("share").addEventListener("click", share); }
  updateDownloadLabel();
  renderAll();
}
init();
