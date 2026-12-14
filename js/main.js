import { TITLES, META } from "./data.js";
import { t, LANG } from "./i18n.js";
import { buildPlan, percent, splitMinutes, daysUntil } from "./plan.js";
import { load, save, clear, DEFAULT_HOURS } from "./storage.js";
import { drawCard, canvasToBlob, FORMATS } from "./card.js";

const $ = (id) => document.getElementById(id);
const essentials = TITLES.filter((x) => x.tier === "essential");
let state = load();
let format = "post";
const openDetails = new Set();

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

/* ---------- static text ---------- */
function applyI18n() {
  document.documentElement.lang = LANG;
  document.title = t("meta.title");
  document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  $("sources").textContent = t("footer.sources", { date: new Date(META.lastVerified + "T12:00:00").toLocaleDateString(LANG, { day: "numeric", month: "long", year: "numeric" }) });
  const d = daysUntil(META.releaseDate, new Date());
  $("countdown").textContent = d > 1 ? t("hero.countdownMany", { n: d }) : d === 1 ? t("hero.countdownOne") : d === 0 ? t("hero.countdownToday") : t("hero.countdownPast");
}

/* ---------- checklist (built once) ---------- */
function buildChecklist() {
  for (const title of TITLES) {
    const id = "seen-" + title.id;
    const input = h("input", { type: "checkbox", id, "data-id": title.id });
    input.checked = state.seen.has(title.id);
    input.addEventListener("change", () => {
      if (input.checked) state.seen.add(title.id); else state.seen.delete(title.id);
      persist();
      renderAll();
    });
    const label = h("label", { for: id },
      h("span", { class: "name", text: title.title }),
      " ",
      h("span", { class: "seen-flag", text: "✓ " + t("seen.seenLabel") }),
      h("span", { class: "meta", text: metaLine(title) }));
    const details = h("details", {}, h("summary", { text: t("seen.why") }), h("p", { text: txt(title).why }));
    const li = h("li", { class: "title-item" }, h("div", { class: "row" }, input, label), details);
    $(title.tier === "essential" ? "list-essential" : "list-useful").append(li);
  }
}
function syncChecklist() {
  for (const input of document.querySelectorAll("input[data-id]")) input.checked = state.seen.has(input.dataset.id);
}

/* ---------- plan ---------- */
function titleLine(title) {
  return [h("strong", { text: title.title }), " ", h("span", { class: "meta", text: metaLine(title) })];
}
function recapItem(title) {
  const rid = "recap-" + title.id;
  const read = state.recap.has(title.id);
  const input = h("input", { type: "checkbox", id: rid, "data-recap": title.id });
  input.checked = read;
  input.addEventListener("change", () => {
    if (input.checked) state.recap.add(title.id); else state.recap.delete(title.id);
    persist();
    renderAll();
  });
  const det = h("details", { id: "rd-" + title.id },
    h("summary", {}, h("span", {}, h("strong", { text: title.title }), read ? h("span", { class: "badge", text: "✓ " + t("plan.recapReadDone") }) : null)),
    h("p", { class: "why", text: txt(title).why }),
    h("p", { text: txt(title).recap }),
    h("p", { class: "help", text: t("plan.readMinutes") }),
    h("div", { class: "row" }, input, h("label", { for: rid, text: t("plan.recapRead") })));
  if (openDetails.has(det.id)) det.open = true;
  det.addEventListener("toggle", () => { if (det.open) openDetails.add(det.id); else openDetails.delete(det.id); });
  return h("li", {}, det);
}

function renderPlan() {
  const plan = buildPlan(TITLES, state, state.hours);
  const seenEss = essentials.filter((x) => state.seen.has(x.id)).length;

  const summary = $("plan-summary");
  summary.replaceChildren(
    h("p", { text: t("plan.progressText", { seen: seenEss, total: essentials.length }) }),
    h("progress", { max: String(essentials.length), value: String(seenEss), "aria-label": t("plan.progressTitle") }),
    h("p", { text: seenEss === essentials.length ? t("plan.allDone") : t("plan.remainingText", { time: fmtTime(plan.remainingEssentialMinutes) }) }),
    plan.watch.length || plan.extras.length ? h("p", { text: t("plan.watchTotal", { time: fmtTime(plan.planMinutes), budget: fmtTime(plan.budget) }) }) : null,
    h("p", { text: t("plan.projected", { n: plan.projectedPercent }) }));

  const out = $("plan-out");
  const nodes = [];
  if (plan.watch.length) {
    nodes.push(h("h3", { text: t("plan.watchTitle") }));
    nodes.push(h("ol", { class: "plan-list", id: "plan-watch" }, plan.watch.map((x) => h("li", {}, titleLine(x)))));
  } else if (plan.recaps.length) {
    nodes.push(h("p", { text: t("plan.watchEmpty") }));
  }
  if (plan.extras.length) {
    nodes.push(h("h3", { text: t("plan.extrasTitle") }));
    nodes.push(h("p", { class: "help", text: t("plan.extrasLead") }));
    nodes.push(h("ul", { class: "plan-list", id: "plan-extras" }, plan.extras.map((x) => h("li", {}, titleLine(x)))));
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
}

/* ---------- readiness + card ---------- */
function verdictFor(p) {
  return p >= 100 ? t("ready.verdict4") : p >= 75 ? t("ready.verdict3") : p >= 40 ? t("ready.verdict2") : p >= 10 ? t("ready.verdict1") : t("ready.verdict0");
}
function cardData() {
  const p = percent(TITLES, state);
  return { percent: p, seen: essentials.filter((x) => state.seen.has(x.id)).length, total: essentials.length, recaps: [...state.recap].filter((id) => !state.seen.has(id)).length, verdict: verdictFor(p) };
}
let cardQueued = false;
function renderCard() {
  if (cardQueued) return;
  cardQueued = true;
  requestAnimationFrame(async () => {
    cardQueued = false;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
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
  $("score-text").textContent = t("ready.scoreText", { n: d.percent });
  $("score-bar").value = d.percent;
  $("score-bar").setAttribute("aria-valuetext", d.percent + "%");
  $("verdict").textContent = d.verdict;
}
function renderAll() {
  renderPlan();
  renderScore();
  renderCard();
}

/* ---------- download / share ---------- */
function fileName() {
  const f = FORMATS[format];
  return t("card.fileName", { w: f.w, h: f.h });
}
function setStatus(msg) { $("card-status").textContent = msg; }
async function currentBlob() {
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
  });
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
