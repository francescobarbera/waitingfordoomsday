// Card da condividere, disegnata su <canvas> 2D con le coordinate del designer (design-direction.md §7).
// Colori e font arrivano dalle variabili CSS (css/theme.css -> tokens.css).

import { t } from "./i18n.js";

// Dominio del sito: non esiste ancora. Se un giorno c'e, scriverlo qui (es. "prontoperdoomsday.it"):
// comparira nella riga di invito della card post. Vuoto = riga nascosta.
export const SITE_DOMAIN = "";

export const FORMATS = {
  post: { w: 1080, h: 1350, arch: { top: 166, bot: 904 } },
  story: { w: 1080, h: 1920, arch: { top: 110, bot: 1196 } },
  badge: { w: 1080, h: 1080, transparent: true },
};

/** Livello in base alla prontezza: 0 Recluta, 1 Agente, 2 Veterano, 3 Avenger (nomi in i18n: card.tier0..3). */
export function tierIndex(percent) {
  return percent >= 100 ? 3 : percent >= 70 ? 2 : percent >= 30 ? 1 : 0;
}

// Arco gotico a sesto acuto (design-direction.md §5.5)
function archPath(x0, x1, yTop, yBot, d = 0) {
  const span = x1 - x0, r = span * 0.62, dx = span / 2 - r;
  const ys = yTop + Math.sqrt(r * r - dx * dx);
  const rr = r - d, apex = ys - Math.sqrt(rr * rr - dx * dx), xm = (x0 + x1) / 2;
  return "M" + (x0 + d) + " " + (yBot - d) + "V" + ys + "A" + rr + " " + rr + " 0 0 1 " + xm + " " + apex + "A" + rr + " " + rr + " 0 0 1 " + (x1 - d) + " " + ys + "V" + (yBot - d) + "Z";
}

function readTheme() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  return {
    bg: v("--card-bg", "#060907"),
    accent: v("--card-accent", "#44F08C"),
    accentMid: v("--card-accent-mid", "#22B96A"),
    onAccent: v("--card-on-accent", "#04140A"),
    text: v("--card-text", "#EDF3EC"),
    muted: v("--card-muted", "#AEBDB3"),
    brass: v("--card-brass", "#C9A44C"),
    brassLight: v("--card-brass-light", "#F0D27E"),
    brassDark: v("--card-brass-dark", "#7A6126"),
    deep: v("--card-deep", "#0F5C38"),
    display: v("--font-display", "serif"),
    body: v("--font-body", "sans-serif"),
    numeric: v("--font-numeric", "sans-serif"),
  };
}

function setSpacing(ctx, px) { try { ctx.letterSpacing = px + "px"; } catch (e) { /* non supportato */ } }

function rgba(hex, a) {
  const m = hex.replace("#", "");
  const n = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
  return "rgba(" + r + "," + g + "," + b + "," + a + ")";
}

function sigil(ctx, cx, cy, size, th) {
  // sigillo originale del designer (rombo + 4 lobi), disegnato in coordinate 48x48
  ctx.save();
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(size / 48, size / 48);
  ctx.strokeStyle = th.brassLight;
  ctx.fillStyle = th.brassLight;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(24, 24, 21, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(24, 7); ctx.lineTo(41, 24); ctx.lineTo(24, 41); ctx.lineTo(7, 24); ctx.closePath(); ctx.stroke();
  for (const [x, y] of [[24, 15], [33, 24], [24, 33], [15, 24]]) { ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = "#0A0E0C";
  ctx.beginPath(); ctx.arc(24, 24, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function rivet(ctx, x, y, r, th) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, th.brassLight);
  g.addColorStop(0.45, th.brass);
  g.addColorStop(1, th.brassDark);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,.5)"; ctx.lineWidth = 1; ctx.stroke();
}

// Rivetti sull'anello: posizioni ricavate dal mock del designer (post / storia)
const RIVETS = {
  post: [[104.4, 580.6], [975.6, 580.6], [212.5, 373.8], [867.5, 373.8], [394.5, 227.8], [685.5, 227.8], [83.0, 757.3], [997.0, 757.3], [83.0, 816.0], [997.0, 816.0], [83.0, 867.3], [997.0, 867.3], [259.2, 893.0], [540.0, 893.0], [820.8, 893.0]],
  story: [[104.4, 524.6], [975.6, 524.6], [212.5, 317.8], [867.5, 317.8], [394.5, 171.8], [685.5, 171.8], [83.0, 753.5], [997.0, 753.5], [83.0, 951.4], [997.0, 951.4], [83.0, 1124.5], [997.0, 1124.5], [259.2, 1185.0], [540.0, 1185.0], [820.8, 1185.0]],
};

function drawArch(ctx, key, th) {
  const a = FORMATS[key].arch;
  const ring = new Path2D(archPath(72, 1008, a.top, a.bot, 0));
  const win = new Path2D(archPath(72, 1008, a.top, a.bot, 22));
  const inner = new Path2D(archPath(72, 1008, a.top, a.bot, 32));

  const rg = ctx.createLinearGradient(0, a.top, 0, a.bot);
  rg.addColorStop(0, "#34433d"); rg.addColorStop(0.5, "#1c2622"); rg.addColorStop(1, "#101714");
  ctx.fillStyle = rg;
  ctx.fill(ring);
  ctx.strokeStyle = th.brass; ctx.lineWidth = 3; ctx.stroke(ring);

  const wg = ctx.createLinearGradient(0, a.top, 0, a.bot);
  wg.addColorStop(0, th.accent); wg.addColorStop(1, th.accentMid);
  ctx.fillStyle = wg;
  ctx.fill(win);
  ctx.strokeStyle = th.brassDark; ctx.lineWidth = 3; ctx.stroke(win);
  ctx.strokeStyle = rgba(th.onAccent, 0.35); ctx.lineWidth = 2; ctx.stroke(inner);

  for (const [x, y] of RIVETS[key]) rivet(ctx, x, y, 6.3, th);
}

function drawBackground(ctx, w, h, th) {
  ctx.fillStyle = th.bg;
  ctx.fillRect(0, 0, w, h);
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, "#0b100e"); base.addColorStop(1, th.bg);
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2, h * 0.38);
  ctx.scale(1, 0.38 / 0.7 * 1.0);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.7);
  glow.addColorStop(0, "rgba(68,240,140,.30)");
  glow.addColorStop(1, "rgba(68,240,140,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(-w, -h * 3, w * 2, h * 6);
  ctx.restore();

  ctx.save();
  ctx.translate(w / 2, h * 1.1);
  ctx.scale(1, 0.42);
  const vg = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 1.2);
  vg.addColorStop(0, rgba(th.deep, 0.55));
  vg.addColorStop(1, rgba(th.deep, 0));
  ctx.fillStyle = vg;
  ctx.fillRect(-w, -h * 3, w * 2, h * 6);
  ctx.restore();

  // grana leggera (deterministica), al posto della texture SVG del mock
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = "rgba(255,255,255,.05)";
  for (let i = 0; i < 2600; i++) ctx.fillRect(Math.floor(rnd() * w), Math.floor(rnd() * h), 2, 2);
  ctx.restore();
}

function segments(ctx, x, y, w, hgt, percent, th) {
  const gap = 6, n = 20;
  const sw = (w - gap * (n - 1)) / n;
  const on = Math.round((percent / 100) * n);
  for (let i = 0; i < n; i++) {
    const sx = x + i * (sw + gap);
    if (i < on) { ctx.fillStyle = th.onAccent; ctx.fillRect(sx, y, sw, hgt); }
    else { ctx.strokeStyle = th.onAccent; ctx.lineWidth = 4; ctx.strokeRect(sx + 2, y + 2, sw - 4, hgt - 4); }
  }
}

/** Numero gigante + "%" piccolo, centrato in un box. */
function giantNumber(ctx, percent, cx, boxTop, boxH, size, th) {
  const num = String(percent);
  ctx.fillStyle = th.onAccent;
  ctx.textBaseline = "alphabetic";
  ctx.font = "900 " + size + "px " + th.numeric;
  const wn = ctx.measureText(num).width;
  const small = Math.round(size * 0.38);
  ctx.font = "800 " + small + "px " + th.numeric;
  const wp = ctx.measureText("%").width;
  const gap = size * 0.02;
  const total = wn + gap + wp;
  const x0 = cx - total / 2;
  // baseline: il numero e centrato otticamente nel box
  const baseline = boxTop + boxH * 0.5 + size * 0.36;
  ctx.textAlign = "left";
  ctx.font = "900 " + size + "px " + th.numeric;
  ctx.fillText(num, x0, baseline);
  ctx.font = "800 " + small + "px " + th.numeric;
  ctx.fillText("%", x0 + wn + gap, baseline - size * 0.56);
  ctx.textAlign = "center";
}

// maxW: se il testo e piu largo (lingue con parole lunghe) il carattere si riduce, altrimenti resta come da design.
function centered(ctx, text, cx, top, font, color, spacing, maxW) {
  let sp = spacing || 0;
  ctx.font = font;
  setSpacing(ctx, 0);
  const w = ctx.measureText(text).width + sp * text.length;
  const limit = maxW || 940;
  if (w > limit) {
    const k = limit / w;
    font = font.replace(/(\d+(?:\.\d+)?)px/, (m, n) => Math.floor(n * k * 10) / 10 + "px");
    sp *= k;
  }
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  setSpacing(ctx, sp);
  ctx.fillText(text, cx, top);
  setSpacing(ctx, 0);
  ctx.textBaseline = "alphabetic";
}

function fitFont(ctx, text, maxWidth, weight, size, family) {
  let s = size;
  ctx.font = weight + " " + s + "px " + family;
  while (ctx.measureText(text).width > maxWidth && s > 16) { s -= 2; ctx.font = weight + " " + s + "px " + family; }
  return s;
}

function statLines(d) {
  // Riga principale + riga secondaria, coerenti con la nostra formula di prontezza.
  let main, parts;
  if (d.missing === 0) main = { text: t("card.statAll"), bolds: [] };
  else {
    const label = d.missing === 1 ? t("card.statMissingOne") : t("card.statMissingMany", { n: d.missing });
    const time = fmt(d.missingMinutes);
    main = { label, time };
  }
  return main;
}
function fmt(min) {
  const hh = Math.floor(min / 60), mm = Math.round(min % 60);
  if (hh && mm) return hh + " h " + String(mm).padStart(2, "0") + " min";
  if (hh) return hh + " h";
  return mm + " min";
}

/** Testo con parti in evidenza: [{text, bold}] centrato. */
function richCenter(ctx, parts, cx, top, size, th, color, maxW) {
  ctx.textBaseline = "top";
  const total0 = parts.reduce((a, p) => { ctx.font = (p.bold ? "800 " : "700 ") + size + "px " + th.body; return a + ctx.measureText(p.text).width; }, 0);
  if (maxW && total0 > maxW) size = Math.floor((size * maxW) / total0);
  ctx.font = "700 " + size + "px " + th.body;
  const widths = parts.map((p) => { ctx.font = (p.bold ? "800 " : "700 ") + size + "px " + th.body; return ctx.measureText(p.text).width; });
  let x = cx - widths.reduce((a, b) => a + b, 0) / 2;
  ctx.textAlign = "left";
  parts.forEach((p, i) => {
    ctx.font = (p.bold ? "800 " : "700 ") + size + "px " + th.body;
    ctx.fillStyle = p.bold ? th.accent : color;
    ctx.fillText(p.text, x, top);
    x += widths[i];
  });
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
}

function mainStatParts(d) {
  if (d.missing === 0) return [{ text: t("card.statAll") }];
  const label = d.missing === 1 ? t("card.statMissingOne") : t("card.statMissingMany", { n: d.missing });
  const m = label.match(/^(.*?)(\d+)(.*)$/);
  const parts = m ? [{ text: m[1] }, { text: m[2], bold: true }, { text: m[3] }] : [{ text: label }];
  parts.push({ text: " · " }, { text: fmt(d.missingMinutes), bold: true });
  return parts;
}

const KICKER_MAX = { post: 640, story: 700 };

function drawPost(ctx, d, th) {
  const cx = 540;
  // barra alta
  sigil(ctx, 72 + 28, 96, 56, th);
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.font = "700 28px " + th.display; ctx.fillStyle = th.brassLight;
  setSpacing(ctx, 0);
  const brandW = ctx.measureText(t("card.brand")).width + 28 * 0.2 * t("card.brand").length;
  const bk = Math.min(1, 560 / brandW);
  ctx.font = "700 " + Math.floor(28 * bk * 10) / 10 + "px " + th.display;
  setSpacing(ctx, 28 * 0.2 * bk);
  ctx.fillText(t("card.brand"), 72 + 56 + 20, 97);
  ctx.textAlign = "right";
  setSpacing(ctx, 28 * 0.14);
  ctx.fillText(t("card.dateShort"), 1008, 97);
  setSpacing(ctx, 0);

  drawArch(ctx, "post", th);

  centered(ctx, t("card.kicker"), cx, 330, "800 48px " + th.display, th.onAccent, 48 * 0.14, KICKER_MAX.post);
  giantNumber(ctx, d.percent, cx, 430, 340, 440, th);
  segments(ctx, 160, 824, 760, 48, d.percent, th);

  centered(ctx, t("card.pre"), cx, 948, "700 40px " + th.display, th.text, 40 * 0.3);
  ctx.save();
  ctx.shadowColor = "rgba(68,240,140,.55)"; ctx.shadowBlur = 46;
  centered(ctx, t("card.doom"), cx, 998, "900 118px " + th.display, th.accent, 118 * 0.02);
  ctx.restore();

  richCenter(ctx, mainStatParts(d), cx, 1132, 46, th, th.text, 900);

  const rg = ctx.createLinearGradient(240, 0, 840, 0);
  rg.addColorStop(0, rgba(th.brass, 0)); rg.addColorStop(0.5, th.brass); rg.addColorStop(1, rgba(th.brass, 0));
  ctx.fillStyle = rg; ctx.fillRect(240, 1206, 600, 3);

  if (SITE_DOMAIN) {
    ctx.textBaseline = "top"; ctx.textAlign = "left";
    const a = t("card.cta") + " · ", b = SITE_DOMAIN;
    ctx.font = "400 32px " + th.body; const wa = ctx.measureText(a).width;
    ctx.font = "700 32px " + th.body; const wb = ctx.measureText(b).width;
    let x = cx - (wa + wb) / 2;
    ctx.font = "400 32px " + th.body; ctx.fillStyle = th.text; ctx.fillText(a, x, 1226);
    ctx.font = "700 32px " + th.body; ctx.fillStyle = th.accent; ctx.fillText(b, x + wa, 1226);
    centered(ctx, t("card.legal"), cx, 1274, "400 28px " + th.body, th.muted);
  } else {
    // senza dominio: solo la nota legale, centrata nello spazio rimasto
    centered(ctx, t("card.legal"), cx, 1250, "400 28px " + th.body, th.muted);
  }
}

function drawStory(ctx, d, th) {
  const cx = 540;
  drawArch(ctx, "story", th);

  // sigillo + label, centrati (top 266, dentro la safe zone: y >= 250)
  ctx.font = "700 28px " + th.display;
  setSpacing(ctx, 28 * 0.2);
  const lw = ctx.measureText(t("card.brand")).width;
  setSpacing(ctx, 0);
  const total = 56 + 18 + lw;
  const x0 = cx - total / 2;
  sigil(ctx, x0 + 28, 266 + 28, 56, th);
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.font = "700 28px " + th.display; ctx.fillStyle = th.brassLight;
  setSpacing(ctx, 28 * 0.2);
  ctx.fillText(t("card.brand"), x0 + 74, 266 + 29);
  setSpacing(ctx, 0);

  centered(ctx, t("card.kicker"), cx, 376, "800 56px " + th.display, th.onAccent, 56 * 0.14, KICKER_MAX.story);
  giantNumber(ctx, d.percent, cx, 500, 440, 600, th);
  segments(ctx, 150, 990, 780, 56, d.percent, th);

  // stat nella finestra
  ctx.save();
  const parts = mainStatParts(d);
  // nella finestra il testo e tutto "on-accent"
  ctx.textBaseline = "top";
  let size = 42;
  const txtAll = parts.map((p) => p.text).join("");
  size = fitFont(ctx, txtAll, 840, "700", 42, th.body);
  ctx.textBaseline = "alphabetic";
  ctx.font = "700 " + size + "px " + th.body;
  const widths = parts.map((p) => { ctx.font = (p.bold ? "800 " : "700 ") + size + "px " + th.body; return ctx.measureText(p.text).width; });
  let x = cx - widths.reduce((a, b) => a + b, 0) / 2;
  ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillStyle = th.onAccent;
  parts.forEach((p, i) => { ctx.font = (p.bold ? "800 " : "700 ") + size + "px " + th.body; ctx.fillText(p.text, x, 1090); x += widths[i]; });
  ctx.restore();

  centered(ctx, t("card.pre"), cx, 1240, "700 46px " + th.display, th.text, 46 * 0.3);
  ctx.save();
  ctx.shadowColor = "rgba(68,240,140,.55)"; ctx.shadowBlur = 46;
  centered(ctx, t("card.doom"), cx, 1240 + 46 + 14, "900 136px " + th.display, th.accent, 136 * 0.02);
  ctx.restore();

  centered(ctx, t("card.dateLong"), cx, 1456, "700 30px " + th.display, th.brassLight, 30 * 0.2);

  // lista "da guardare per primi": primi 2 titoli del piano (o messaggio sui riassunti)
  const rows = [];
  if (d.next.length) {
    d.next.slice(0, 2).forEach((title, i) => rows.push({ n: String(i + 1), title }));
  }
  let y = 1506;
  if (!rows.length && d.missing > 0) {
    centered(ctx, t("card.listRecapsOnly"), cx, y + 10, "600 34px " + th.body, th.text);
  }
  // se 3 righe, il blocco sale di 0 (il designer consente di salire di 60px): usiamo al massimo 2 titoli + riga "+N"
  for (const r of rows) {
    const tile = 52;
    ctx.fillStyle = r.n === "+" ? "transparent" : th.accent;
    ctx.save();
    ctx.translate(96, y + 4);
    const c = 10;
    ctx.beginPath();
    ctx.moveTo(c, 0); ctx.lineTo(tile - c, 0); ctx.lineTo(tile, c); ctx.lineTo(tile, tile - c); ctx.lineTo(tile - c, tile); ctx.lineTo(c, tile); ctx.lineTo(0, tile - c); ctx.lineTo(0, c); ctx.closePath();
    if (r.n === "+") { ctx.strokeStyle = th.brass; ctx.lineWidth = 3; ctx.stroke(); } else { ctx.fill(); }
    ctx.fillStyle = r.n === "+" ? th.brassLight : th.onAccent;
    ctx.font = "900 44px " + th.numeric; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(r.n, tile / 2, tile / 2 + 2);
    ctx.restore();
    ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = th.text;
    const label = r.n === "+" ? t("card.listMore", { n: r.more }) : r.title;
    const s = fitFont(ctx, label, 888 - 52 - 24, "600", 34, th.body);
    ctx.font = "600 " + s + "px " + th.body;
    ctx.fillText(label, 96 + 52 + 24, y + 30);
    y += 60;
  }

  centered(ctx, t("card.legal"), cx, 1634, "400 28px " + th.body, th.muted);
}

/** Badge 1080x1080 su fondo trasparente: medaglia ad arco gotico con la prontezza e il livello. */
function drawBadge(ctx, d, th) {
  const cx = 540, x0 = 120, x1 = 960, top = 40, bot = 1040;
  const ring = new Path2D(archPath(x0, x1, top, bot, 0));
  const win = new Path2D(archPath(x0, x1, top, bot, 22));
  const inner = new Path2D(archPath(x0, x1, top, bot, 32));
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 28; ctx.shadowOffsetY = 12;
  const rg = ctx.createLinearGradient(0, top, 0, bot);
  rg.addColorStop(0, "#34433d"); rg.addColorStop(0.5, "#1c2622"); rg.addColorStop(1, "#101714");
  ctx.fillStyle = rg; ctx.fill(ring);
  ctx.restore();
  ctx.strokeStyle = th.brass; ctx.lineWidth = 4; ctx.stroke(ring);
  const wg = ctx.createLinearGradient(0, top, 0, bot);
  wg.addColorStop(0, th.accent); wg.addColorStop(1, th.accentMid);
  ctx.fillStyle = wg; ctx.fill(win);
  ctx.strokeStyle = th.brassDark; ctx.lineWidth = 3; ctx.stroke(win);
  ctx.strokeStyle = rgba(th.onAccent, 0.35); ctx.lineWidth = 2; ctx.stroke(inner);

  // rivetti sull'anello: lungo i due archi e sui fianchi
  const span = x1 - x0, r = span * 0.62, dx = span / 2 - r, ys = top + Math.sqrt(r * r - dx * dx);
  const rm = r - 11, a1 = Math.atan2(-Math.sqrt(rm * rm - dx * dx), dx);
  for (const t0 of [0.3, 0.62, 0.9]) {
    const ang = -Math.PI + t0 * (a1 + Math.PI);
    rivet(ctx, x0 + r + rm * Math.cos(ang), ys + rm * Math.sin(ang), 8, th);
    rivet(ctx, x1 - r - rm * Math.cos(ang), ys + rm * Math.sin(ang), 8, th);
  }
  for (const y of [ys + 70, ys + 200, ys + 330, ys + 460, ys + 580]) { rivet(ctx, x0 + 11, y, 8, th); rivet(ctx, x1 - 11, y, 8, th); }

  centered(ctx, t("card.kicker"), cx, 212, "800 44px " + th.display, th.onAccent, 44 * 0.14, 430);
  giantNumber(ctx, d.percent, cx, 312, 340, 410, th);
  segments(ctx, 270, 690, 540, 36, d.percent, th);

  // targhetta del livello
  const pw = 500, ph = 96, px = cx - pw / 2, py = 770, c = 18;
  ctx.beginPath();
  ctx.moveTo(px + c, py); ctx.lineTo(px + pw - c, py); ctx.lineTo(px + pw, py + c); ctx.lineTo(px + pw, py + ph - c);
  ctx.lineTo(px + pw - c, py + ph); ctx.lineTo(px + c, py + ph); ctx.lineTo(px, py + ph - c); ctx.lineTo(px, py + c); ctx.closePath();
  ctx.fillStyle = th.bg; ctx.fill();
  ctx.strokeStyle = th.brass; ctx.lineWidth = 5; ctx.stroke();
  centered(ctx, t("card.tier" + tierIndex(d.percent)).toUpperCase(), cx, py + 22, "900 52px " + th.display, th.brassLight, 52 * 0.1, pw - 70);

  centered(ctx, t("card.brand"), cx, 900, "800 34px " + th.display, th.onAccent, 34 * 0.16, 640);
  centered(ctx, t("card.legal"), cx, 958, "600 22px " + th.body, rgba(th.onAccent, 0.8), 0, 620);
}

/** data: { percent, missing, missingMinutes, next[], ... } */
export function drawCard(canvas, formatKey, data) {
  const f = FORMATS[formatKey];
  const th = readTheme();
  canvas.width = f.w;
  canvas.height = f.h;
  const ctx = canvas.getContext("2d");
  if (f.transparent) {
    ctx.clearRect(0, 0, f.w, f.h);
    drawBadge(ctx, data, th);
    return;
  }
  drawBackground(ctx, f.w, f.h, th);
  if (formatKey === "story") drawStory(ctx, data, th); else drawPost(ctx, data, th);
}

export function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob"))), "image/png");
  });
}
