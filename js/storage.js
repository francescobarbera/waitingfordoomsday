// Stato salvato in localStorage (solo su questo dispositivo, nessun server).

const KEY = "adventures:v1";
export const DEFAULT_HOURS = 10;

export function load() {
  const state = { seen: new Set(), recap: new Set(), hours: DEFAULT_HOURS };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return state;
    const data = JSON.parse(raw);
    if (Array.isArray(data.seen)) state.seen = new Set(data.seen.filter((x) => typeof x === "string"));
    if (Array.isArray(data.recap)) state.recap = new Set(data.recap.filter((x) => typeof x === "string"));
    if (typeof data.hours === "number" && isFinite(data.hours) && data.hours >= 0) state.hours = data.hours;
  } catch (e) {
    // localStorage non disponibile o dati rovinati: si riparte da zero.
  }
  return state;
}

export function save(state) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ seen: [...state.seen], recap: [...state.recap], hours: state.hours }));
  } catch (e) {
    // modalita privata o quota piena: l'app funziona comunque, senza salvataggio.
  }
}

export function clear() {
  try { window.localStorage.removeItem(KEY); } catch (e) { /* niente da fare */ }
}

const LANG_KEY = "adventures:lang";
/** Salva la lingua scelta dall'utente (letta da js/boot.js al caricamento successivo). */
export function saveLang(code) {
  try { window.localStorage.setItem(LANG_KEY, code); } catch (e) { /* modalita privata */ }
}
