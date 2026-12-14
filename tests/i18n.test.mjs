// node --test tests/
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { I18N, LANGS } from "../js/i18n.js";
import { TITLES, titleName } from "../js/data.js";

function flat(obj, prefix = "") {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === "object") Object.assign(out, flat(v, prefix + k + "."));
    else out[prefix + k] = v;
  }
  return out;
}
const slots = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
const base = flat(I18N.it);

test("lingue: it, en, es, fr, de, pt, in LANGS e in I18N", () => {
  assert.deepEqual(LANGS.map((l) => l.code), ["it", "en", "es", "fr", "de", "pt"]);
  assert.deepEqual(Object.keys(I18N).sort(), ["de", "en", "es", "fr", "it", "pt"]);
  assert.equal(LANGS.find((l) => l.code === "pt").tag, "pt-BR");
});

for (const code of ["en", "es", "fr", "de", "pt"]) {
  test("i18n " + code + ": stesse chiavi e stessi segnaposto di it, niente stringhe vuote", () => {
    const f = flat(I18N[code]);
    assert.deepEqual(Object.keys(f).sort(), Object.keys(base).sort());
    for (const [k, v] of Object.entries(f)) {
      assert.ok(typeof v === "string" && v.trim().length > 0, code + "." + k + " vuota");
      assert.equal(slots(v), slots(base[k]), code + "." + k + " segnaposto diversi");
    }
  });
}

test("titoli: riassunti in tutte le lingue, 2-3 frasi, al massimo 240 caratteri; nomi localizzati con ripiego inglese", () => {
  for (const t of TITLES) {
    for (const code of Object.keys(I18N)) {
      const recap = t.text[code] && t.text[code].recap;
      assert.ok(recap, t.id + " senza riassunto " + code);
      const sentences = recap.split(/(?<=[.!?])\s+/);
      assert.ok(recap.length <= 240, t.id + "/" + code + " troppo lungo: " + recap.length);
      assert.ok(sentences.length >= 2 && sentences.length <= 3, t.id + "/" + code + " frasi: " + sentences.length);
      assert.ok(titleName(t, code).length > 0);
    }
  }
  const loki = TITLES.find((t) => t.id === "loki1");
  assert.equal(titleName(loki, "it"), "Loki (stagione 1)");
  assert.equal(titleName(loki, "de"), "Loki (Staffel 1)");
  assert.equal(titleName(TITLES.find((t) => t.id === "thunderbolts"), "fr"), "Thunderbolts*");
  assert.equal(titleName(TITLES.find((t) => t.id === "endgame"), "pt"), "Vingadores: Ultimato");
});

/* js/boot.js: scelta della lingua prima del primo paint */
function boot({ languages, language, saved }) {
  const html = { lang: "it", className: "", getAttribute: () => null };
  const ctx = {
    window: { localStorage: { getItem: (k) => (k === "waitingfordoomsday:lang" ? saved ?? null : null), setItem() {}, removeItem() {} } },
    navigator: { languages, language },
    document: { documentElement: html },
  };
  vm.runInNewContext(readFileSync(new URL("../js/boot.js", import.meta.url), "utf8"), ctx);
  return html;
}
test("boot: lingua dal browser, inglese per le sconosciute, italiano solo se e la prima supportata", () => {
  assert.equal(boot({ languages: ["de-DE", "en"] }).lang, "de");
  assert.equal(boot({ languages: ["pt-PT"] }).lang, "pt-BR");
  assert.equal(boot({ languages: ["ja-JP", "fr-CA"] }).lang, "fr");
  assert.equal(boot({ languages: ["ja-JP"] }).lang, "en");
  assert.equal(boot({ languages: [], language: "zh-CN" }).lang, "en");
  assert.equal(boot({ languages: ["it-IT", "en-US"] }).lang, "it");
  assert.equal(boot({ languages: ["en-US", "it"] }).lang, "en");
  assert.equal(boot({ languages: ["es-MX"] }).lang, "es");
});
test("boot: la scelta salvata vince sul browser; lang-pending solo se non italiano", () => {
  assert.equal(boot({ languages: ["de"], saved: "fr" }).lang, "fr");
  assert.equal(boot({ languages: ["de"], saved: "xx" }).lang, "de");
  assert.match(boot({ languages: ["en"] }).className, /lang-pending/);
  assert.doesNotMatch(boot({ languages: ["it"] }).className, /lang-pending/);
});
