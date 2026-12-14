// node --test tests/
// Chiavi di localStorage (waitingfordoomsday:*) e migrazione una tantum dalle vecchie chiavi adventures:* (js/boot.js).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const BOOT = readFileSync(new URL("../js/boot.js", import.meta.url), "utf8");

/** localStorage finto. failSet: setItem lancia (quota piena); broken: ogni accesso lancia (storage disabilitato). */
function fakeStorage(init = {}, { failSet = false, broken = false } = {}) {
  const m = new Map(Object.entries(init));
  const guard = () => { if (broken) throw new Error("SecurityError"); };
  return {
    map: m,
    getItem: (k) => (guard(), m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { guard(); if (failSet) throw new Error("QuotaExceededError"); m.set(k, String(v)); },
    removeItem: (k) => { guard(); m.delete(k); },
  };
}
function boot(storage, languages = ["it"]) {
  const html = { lang: "it", className: "", getAttribute: () => null };
  vm.runInNewContext(BOOT, { window: { localStorage: storage }, navigator: { languages }, document: { documentElement: html } });
  return html;
}
const seen = (ids) => JSON.stringify({ seen: ids });

test("migrazione: copia le chiavi vecchie nelle nuove e cancella le vecchie", () => {
  const s = fakeStorage({ "adventures:v1": seen(["xmen", "x2"]), "adventures:lang": "de" });
  const html = boot(s, ["en"]);
  assert.equal(s.map.get("waitingfordoomsday:v1"), seen(["xmen", "x2"]));
  assert.equal(s.map.get("waitingfordoomsday:lang"), "de");
  assert.ok(!s.map.has("adventures:v1") && !s.map.has("adventures:lang"));
  assert.equal(html.lang, "de", "la lingua migrata vale gia al primo caricamento");
});

test("migrazione: non sovrascrive mai i dati delle chiavi nuove", () => {
  const s = fakeStorage({ "adventures:v1": seen(["xmen"]), "waitingfordoomsday:v1": seen(["endgame"]), "adventures:lang": "fr", "waitingfordoomsday:lang": "es" });
  assert.equal(boot(s).lang, "es");
  assert.equal(s.map.get("waitingfordoomsday:v1"), seen(["endgame"]));
  assert.equal(s.map.get("waitingfordoomsday:lang"), "es");
  assert.ok(!s.map.has("adventures:v1") && !s.map.has("adventures:lang"), "le vecchie si puliscono comunque");
});

test("migrazione: idempotente, al secondo caricamento non cambia niente", () => {
  const s = fakeStorage({ "adventures:v1": seen(["xmen"]) });
  boot(s);
  const after = new Map(s.map);
  boot(s);
  assert.deepEqual(s.map, after);
});

test("migrazione: dati vecchi rovinati o lingua sconosciuta vengono scartati, senza errori", () => {
  const s = fakeStorage({ "adventures:v1": "{rotto", "adventures:lang": "xx" });
  assert.equal(boot(s, ["pt-BR"]).lang, "pt-BR");
  assert.equal(s.map.size, 0);
  const n = fakeStorage({ "adventures:v1": "null" });
  boot(n);
  assert.equal(n.map.size, 0);
});

test("migrazione: con setItem che fallisce (quota) le chiavi vecchie restano per riprovare", () => {
  const s = fakeStorage({ "adventures:v1": seen(["xmen"]) }, { failSet: true });
  assert.equal(boot(s, ["en"]).lang, "en");
  assert.equal(s.map.get("adventures:v1"), seen(["xmen"]));
  assert.ok(!s.map.has("waitingfordoomsday:v1"));
});

test("migrazione: localStorage non disponibile, la pagina parte lo stesso", () => {
  assert.equal(boot(fakeStorage({}, { broken: true }), ["fr"]).lang, "fr");
  const html = { lang: "it", className: "", getAttribute: () => null };
  vm.runInNewContext(BOOT, { window: {}, navigator: { languages: ["de"] }, document: { documentElement: html } });
  assert.equal(html.lang, "de");
});

test("storage.js: legge e scrive solo le chiavi waitingfordoomsday:*", async () => {
  const s = fakeStorage({ "adventures:v1": seen(["xmen"]) });
  globalThis.window = { localStorage: s };
  try {
    const { load, save, clear, saveLang } = await import("../js/storage.js");
    assert.equal(load().seen.size, 0, "la chiave vecchia non viene letta da storage.js (la migra boot.js)");
    save({ seen: new Set(["x2"]) });
    assert.equal(s.map.get("waitingfordoomsday:v1"), seen(["x2"]));
    assert.deepEqual([...load().seen], ["x2"]);
    saveLang("fr");
    assert.equal(s.map.get("waitingfordoomsday:lang"), "fr");
    clear();
    assert.ok(!s.map.has("waitingfordoomsday:v1"));
    s.map.set("waitingfordoomsday:v1", "{rotto");
    assert.equal(load().seen.size, 0);
  } finally {
    delete globalThis.window;
  }
});
