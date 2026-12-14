// Facoltativo: riscrive il testo statico di index.html a partire da js/i18n.js,
// cosi la pagina ha gia il testo al primo paint (niente salti di layout) anche prima che parta il JS.
// Uso: node tools/sync-i18n.mjs        (scrive index.html)
//      node tools/sync-i18n.mjs --check (esce con 1 se index.html non e allineato)
import { readFileSync, writeFileSync } from "node:fs";
import { t } from "../js/i18n.js";

const file = new URL("../index.html", import.meta.url);
const html = readFileSync(file, "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const re = /(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g;
const out = html.replace(re, (m, open, tag, key, _old, close) => open + esc(t(key)) + close);
if (process.argv.includes("--check")) {
  if (out !== html) { console.error("index.html non e allineato a js/i18n.js: esegui node tools/sync-i18n.mjs"); process.exit(1); }
  console.log("index.html allineato");
} else {
  writeFileSync(file, out);
  console.log(out === html ? "gia allineato" : "index.html aggiornato");
}
