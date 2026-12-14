// node --test tests/
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { TITLES } from "../js/data.js";
import { percent, remainingMinutes, missed, splitMinutes } from "../js/plan.js";

const st = (...ids) => ({ seen: new Set(ids) });
const TOTAL = TITLES.reduce((s, t) => s + t.runtime, 0);

test("dati: 19 titoli, id unici, durate positive, ordine di visione 1..19", () => {
  assert.equal(TITLES.length, 19);
  assert.equal(new Set(TITLES.map((t) => t.id)).size, TITLES.length);
  for (const t of TITLES) assert.ok(t.runtime > 0, t.id);
  assert.deepEqual(TITLES.map((t) => t.order).sort((a, b) => a - b), Array.from({ length: 19 }, (_, i) => i + 1));
});

test("durate: valori verificati su Wikipedia (EN), Loki = somma degli episodi", () => {
  const rt = Object.fromEntries(TITLES.map((t) => [t.id, t.runtime]));
  assert.deepEqual(rt, {
    xmen: 104, x2: 133, firstavenger: 124, avengers: 143, civilwar: 147, infinitywar: 149, endgame: 181,
    loki1: 291, shangchi: 132, nwh: 148, dsmm: 126, wakandaforever: 161, loki2: 307, dw: 128, bnw: 118,
    thunderbolts: 127, ff: 114, bnd: 145, visionquest: 451,
  });
  assert.equal(TOTAL, 3229);
});

test("locandine: un file per titolo, registrato nel manifest con la fonte", () => {
  const dir = new URL("../assets/posters/", import.meta.url);
  const manifest = JSON.parse(readFileSync(new URL("manifest.json", dir), "utf8"));
  for (const t of TITLES) {
    assert.ok(t.poster, t.id + " senza poster");
    assert.ok(existsSync(new URL(t.poster, dir)), t.id + " file mancante");
    assert.ok(existsSync(new URL("sm/" + t.poster, dir)), t.id + " versione piccola mancante (python3 tools/posters-sm.py)");
    assert.equal(manifest[t.id].file, t.poster, t.id);
    assert.match(manifest[t.id].source, /^https:\/\/www\.themoviedb\.org\//, t.id);
  }
  assert.equal(new Set(TITLES.map((t) => t.poster)).size, TITLES.length, "poster duplicati");
});

test("progresso semplice: visti / 19, arrotondato per difetto, 100 solo con tutto visto", () => {
  assert.equal(percent(TITLES, st()), 0);
  assert.equal(percent(TITLES, st(...TITLES.map((t) => t.id))), 100);
  assert.equal(percent(TITLES, st("xmen")), 5);            // 5,26 -> 5
  assert.equal(percent(TITLES, st("xmen", "x2", "avengers", "endgame", "loki1", "nwh", "dw")), 36); // 7/19 = 36,8
  const allButOne = TITLES.slice(1).map((t) => t.id);
  assert.equal(percent(TITLES, st(...allButOne)), 94);      // 18/19 = 94,7 -> 94, non 100
});

test("ore che mancano: somma delle durate di tutti i titoli non visti, niente saltato", () => {
  assert.equal(remainingMinutes(TITLES, st()), 3229);
  assert.equal(remainingMinutes(TITLES, st(...TITLES.map((t) => t.id))), 0);
  assert.equal(remainingMinutes(TITLES, st("xmen")), 3229 - 104);
  assert.equal(remainingMinutes(TITLES, st("loki1")), 3229 - 291);
  // anche i titoli prima considerati "utili" (Civil War, Brand New Day) contano
  assert.equal(remainingMinutes(TITLES, st("civilwar", "bnd")), 3229 - 147 - 145);
  assert.deepEqual(splitMinutes(1650), { h: 27, m: 30 });
  assert.deepEqual(splitMinutes(45), { h: 0, m: 45 });
});

test("cosa ti sei perso: i titoli non visti, nell'ordine di visione", () => {
  assert.equal(missed(TITLES, st()).length, 19);
  const m = missed(TITLES, st("x2", "endgame"));
  assert.equal(m.length, 17);
  assert.ok(!m.some((t) => t.id === "x2" || t.id === "endgame"));
  for (let i = 1; i < m.length; i++) assert.ok(m[i - 1].order < m[i].order);
  assert.equal(missed(TITLES, st(...TITLES.map((t) => t.id))).length, 0);
});
