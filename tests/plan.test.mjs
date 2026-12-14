// node --test tests/
import test from "node:test";
import assert from "node:assert/strict";
import { TITLES } from "../js/data.js";
import { buildPlan, percent, readiness, daysUntil } from "../js/plan.js";

const empty = () => ({ seen: new Set(), recap: new Set() });
const ess = TITLES.filter((t) => t.tier === "essential");

test("dati: 16 essenziali + 2 utili, id unici, durate positive", () => {
  assert.equal(ess.length, 16);
  assert.equal(TITLES.length - ess.length, 2);
  assert.equal(new Set(TITLES.map((t) => t.id)).size, TITLES.length);
  for (const t of TITLES) {
    assert.ok(t.runtime > 0 && t.weight >= 1 && t.text.it.why && t.text.it.recap.length > 150, t.id);
  }
});

test("prontezza: 0% vuoto, 100% tutto visto, riassunti valgono meta", () => {
  assert.equal(percent(TITLES, empty()), 0);
  assert.equal(percent(TITLES, { seen: new Set(TITLES.map((t) => t.id)), recap: new Set() }), 100);
  const allRecaps = { seen: new Set(), recap: new Set(TITLES.map((t) => t.id)) };
  assert.equal(percent(TITLES, allRecaps), 50);
  const one = { seen: new Set(["endgame"]), recap: new Set() };
  const withRecap = { seen: new Set(), recap: new Set(["endgame"]) };
  assert.ok(Math.abs(readiness(TITLES, one) - 2 * readiness(TITLES, withRecap)) < 1e-9);
});

test("piano: 0 ore -> solo riassunti", () => {
  const p = buildPlan(TITLES, empty(), 0);
  assert.equal(p.watch.length, 0);
  assert.equal(p.recaps.length, 16);
});

test("piano: rispetta il budget, ordine di uscita, niente titoli visti", () => {
  const state = { seen: new Set(["endgame", "avengers"]), recap: new Set() };
  const p = buildPlan(TITLES, state, 8);
  assert.ok(p.planMinutes <= 8 * 60);
  assert.ok(p.watch.length > 0);
  for (let i = 1; i < p.watch.length; i++) assert.ok(p.watch[i - 1].order < p.watch[i].order);
  assert.ok(!p.watch.some((t) => state.seen.has(t.id)));
  const covered = new Set([...p.watch, ...p.extras, ...p.recaps, ...p.recapsOptional].map((t) => t.id));
  for (const t of TITLES) if (!state.seen.has(t.id)) assert.ok(covered.has(t.id), t.id);
});

test("piano: ore abbondanti -> tutti gli essenziali e poi gli utili", () => {
  const p = buildPlan(TITLES, empty(), 100);
  assert.equal(p.watch.length, 16);
  assert.equal(p.extras.length, 2);
  assert.equal(p.recaps.length, 0);
});

test("piano: piu ore non peggiora la prontezza prevista", () => {
  let prev = -1;
  for (let h = 0; h <= 60; h += 2) {
    const p = buildPlan(TITLES, empty(), h);
    assert.ok(p.projectedPercent >= prev);
    prev = p.projectedPercent;
  }
});

test("countdown", () => {
  assert.equal(daysUntil("2026-12-18", new Date(2026, 11, 14, 11, 20)), 4);
  assert.equal(daysUntil("2026-12-18", new Date(2026, 11, 18, 23, 59)), 0);
  assert.equal(daysUntil("2026-12-18", new Date(2026, 11, 19, 0, 1)), -1);
});
