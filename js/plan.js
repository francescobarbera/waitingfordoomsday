// Logica pura (nessun DOM): prontezza e piano. Testata in tests/plan.test.mjs.

export const RECAP_CREDIT = 0.5;

/** state: { seen: Set<string>, recap: Set<string> } */
export function credit(title, state) {
  if (state.seen.has(title.id)) return 1;
  if (state.recap.has(title.id)) return RECAP_CREDIT;
  return 0;
}

/** Prontezza in [0,1], pesata. */
export function readiness(titles, state) {
  let num = 0;
  let den = 0;
  for (const t of titles) {
    den += t.weight;
    num += t.weight * credit(t, state);
  }
  return den ? num / den : 0;
}

/** Percentuale intera, arrotondata per difetto: 100 solo se hai davvero visto tutto. */
export function percent(titles, state) {
  return Math.floor(readiness(titles, state) * 100 + 1e-9);
}

const byOrder = (a, b) => a.order - b.order;

/** Guadagno di prontezza (in punti peso) se guardi il titolo adesso. */
function gain(title, state) {
  return title.weight * (1 - credit(title, state));
}

/**
 * Piano piu corto per il tempo disponibile.
 * 1. Tra gli essenziali non visti sceglie il sottoinsieme che entra nei minuti e massimizza il guadagno
 *    di prontezza (a parita, meno minuti). Con 16 titoli e una ricerca esaustiva: 65k combinazioni.
 * 2. Col tempo che avanza aggiunge titoli "utili" non visti, per guadagno/minuto.
 * Restituisce anche i titoli per cui non c'e tempo (riassunti).
 */
export function buildPlan(titles, state, hours) {
  const budget = Math.max(0, Math.round((Number(hours) || 0) * 60));
  const essentials = titles.filter((t) => t.tier === "essential" && !state.seen.has(t.id)).sort(byOrder);
  const useful = titles.filter((t) => t.tier !== "essential" && !state.seen.has(t.id)).sort(byOrder);

  let watch = [];
  if (essentials.length <= 20) {
    const n = essentials.length;
    let bestGain = -1;
    let bestMinutes = Infinity;
    let bestMask = 0;
    for (let mask = 0; mask < (1 << n); mask++) {
      let minutes = 0;
      let g = 0;
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) {
          minutes += essentials[i].runtime;
          g += gain(essentials[i], state);
        }
      }
      if (minutes > budget) continue;
      if (g > bestGain + 1e-9 || (Math.abs(g - bestGain) <= 1e-9 && minutes < bestMinutes)) {
        bestGain = g;
        bestMinutes = minutes;
        bestMask = mask;
      }
    }
    watch = essentials.filter((_, i) => bestMask & (1 << i));
  } else {
    let left = budget;
    const ranked = [...essentials].sort((a, b) => gain(b, state) / b.runtime - gain(a, state) / a.runtime);
    for (const t of ranked) if (t.runtime <= left) { watch.push(t); left -= t.runtime; }
    watch.sort(byOrder);
  }

  let left = budget - watch.reduce((s, t) => s + t.runtime, 0);
  const extras = [];
  const rankedUseful = [...useful].sort((a, b) => gain(b, state) / b.runtime - gain(a, state) / a.runtime);
  for (const t of rankedUseful) if (t.runtime <= left) { extras.push(t); left -= t.runtime; }
  extras.sort(byOrder);

  const inPlan = new Set([...watch, ...extras].map((t) => t.id));
  const recaps = essentials.filter((t) => !inPlan.has(t.id));
  const recapsOptional = useful.filter((t) => !inPlan.has(t.id));

  const planMinutes = [...watch, ...extras].reduce((s, t) => s + t.runtime, 0);
  const remainingEssentialMinutes = essentials.reduce((s, t) => s + t.runtime, 0);

  // Prontezza se si segue il piano e si leggono tutti i riassunti.
  const projected = {
    seen: new Set([...state.seen, ...watch.map((t) => t.id), ...extras.map((t) => t.id)]),
    recap: new Set([...state.recap, ...recaps.map((t) => t.id), ...recapsOptional.map((t) => t.id)]),
  };

  return { budget, watch, extras, recaps, recapsOptional, planMinutes, remainingEssentialMinutes, projectedPercent: percent(titles, projected) };
}

/** Minuti -> { h, m } */
export function splitMinutes(min) {
  return { h: Math.floor(min / 60), m: Math.round(min % 60) };
}

/** Giorni interi da "now" al giorno di uscita (data locale). */
export function daysUntil(isoDate, now) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / 86400000);
}
