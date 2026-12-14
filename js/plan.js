// Logica pura (nessun DOM): progresso semplice e ore che mancano. Testata in tests/plan.test.mjs.

const isSeen = (title, state) => state.seen.has(title.id);

/** Percentuale semplice: titoli visti / tutti i titoli, arrotondata per difetto (100 solo se hai visto tutto). */
export function percent(titles, state) {
  if (!titles.length) return 0;
  const seen = titles.filter((t) => isSeen(t, state)).length;
  return Math.floor((seen / titles.length) * 100 + 1e-9);
}

/** Minuti che mancano: somma delle durate di tutti i titoli non visti (le serie contano per intero). */
export function remainingMinutes(titles, state) {
  return titles.filter((t) => !isSeen(t, state)).reduce((s, t) => s + t.runtime, 0);
}

/** Titoli non visti, nell'ordine di visione. */
export function missed(titles, state) {
  return titles.filter((t) => !isSeen(t, state)).sort((a, b) => a.order - b.order);
}

/** Minuti -> { h, m } */
export function splitMinutes(min) {
  return { h: Math.floor(min / 60), m: Math.round(min % 60) };
}
