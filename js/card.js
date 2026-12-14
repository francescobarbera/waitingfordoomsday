// Card da condividere, disegnata su <canvas>. Colori e font arrivano dalle variabili CSS (css/theme.css).

import { t } from "./i18n.js";

export const FORMATS = {
  post: { w: 1080, h: 1350, ring: { cy: 470, r: 240 }, kicker: 110, headline: 850, stats: 1120, footer: 1290 },
  story: { w: 1080, h: 1920, ring: { cy: 830, r: 300 }, kicker: 330, headline: 1300, stats: 1560, footer: 1730 },
};

function readTheme() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  return {
    bg1: v("--card-bg-1", "#0e0f13"),
    bg2: v("--card-bg-2", "#1b1d26"),
    accent: v("--card-accent", "#f2b441"),
    text: v("--card-text", "#f4f5f8"),
    muted: v("--card-muted", "#b4b9c6"),
    track: v("--card-track", "rgba(255,255,255,0.14)"),
    fontDisplay: v("--font-display", "system-ui, sans-serif"),
    fontBody: v("--font-body", "system-ui, sans-serif"),
  };
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else { line = test; }
  }
  if (line) lines.push(line);
  return lines;
}

/** data: { percent, seen, total, recaps, verdict } */
export function drawCard(canvas, formatKey, data) {
  const f = FORMATS[formatKey];
  const th = readTheme();
  canvas.width = f.w;
  canvas.height = f.h;
  const ctx = canvas.getContext("2d");
  const cx = f.w / 2;

  const grad = ctx.createLinearGradient(0, 0, 0, f.h);
  grad.addColorStop(0, th.bg1);
  grad.addColorStop(1, th.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, f.w, f.h);

  // Motivo decorativo nostro: cerchi concentrici dietro l'indicatore.
  ctx.save();
  ctx.strokeStyle = th.accent;
  ctx.globalAlpha = 0.08;
  ctx.lineWidth = 3;
  for (let i = 1; i <= 6; i++) {
    ctx.beginPath();
    ctx.arc(cx, f.ring.cy, f.ring.r + i * 90, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Kicker
  ctx.fillStyle = th.accent;
  ctx.font = "700 34px " + th.fontBody;
  ctx.fillText(t("card.kicker"), cx, f.kicker);

  // Indicatore ad anello
  const { cy, r } = f.ring;
  ctx.lineCap = "round";
  ctx.lineWidth = 48;
  ctx.strokeStyle = th.track;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  if (data.percent > 0) {
    ctx.strokeStyle = th.accent;
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * data.percent) / 100);
    ctx.stroke();
  }
  ctx.fillStyle = th.text;
  const big = data.percent >= 100 ? Math.round(r * 0.62) : Math.round(r * 0.95);
  ctx.font = "800 " + big + "px " + th.fontDisplay;
  ctx.fillText(data.percent + "%", cx, cy + Math.round(big * 0.36));

  // Frase principale
  ctx.fillStyle = th.text;
  ctx.font = "800 70px " + th.fontDisplay;
  const lines = wrap(ctx, t("card.headline", { n: data.percent }), f.w - 160);
  lines.forEach((l, i) => ctx.fillText(l, cx, f.headline + i * 84));

  // Giudizio e numeri
  const afterHead = f.headline + (lines.length - 1) * 84;
  ctx.fillStyle = th.accent;
  ctx.font = "600 40px " + th.fontBody;
  const vlines = wrap(ctx, data.verdict, f.w - 200);
  vlines.forEach((l, i) => ctx.fillText(l, cx, afterHead + 80 + i * 52));

  ctx.fillStyle = th.muted;
  ctx.font = "500 38px " + th.fontBody;
  const base = Math.max(f.stats, afterHead + 80 + vlines.length * 52 + 40);
  ctx.fillText(t("card.statSeen", { seen: data.seen, total: data.total }), cx, base);
  const recapLine = data.recaps === 1 ? t("card.statRecapOne") : t("card.statRecaps", { n: data.recaps });
  ctx.fillText(recapLine, cx, base + 56);

  // Piede
  ctx.fillStyle = th.muted;
  ctx.font = "500 28px " + th.fontBody;
  ctx.fillText(t("card.footer"), cx, f.footer);
}

export function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob"))), "image/png");
  });
}
