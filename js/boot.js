// Script classico, caricato per primo: sceglie la lingua prima del primo paint.
// Ordine: scelta salvata dall'utente > prima lingua supportata di navigator.languages > inglese.
// (Italiano solo se l'utente lo ha scelto o se e la prima lingua supportata.) Scrive il risultato in <html lang>;
// js/main.js lo legge da li. La classe lang-pending nasconde i testi statici italiani finche main.js non li traduce.
// Prima di tutto migra una volta sola le vecchie chiavi di localStorage (adventures:*) alle nuove (waitingfordoomsday:*).
(function () {
  var SUPPORTED = ["it", "en", "es", "fr", "de", "pt"], KEY = "waitingfordoomsday:lang", lang = null;
  var LEGACY = [["adventures:v1", "waitingfordoomsday:v1"], ["adventures:lang", "waitingfordoomsday:lang"]];
  // Valido = si puo copiare: titoli visti in JSON con un array "seen", oppure un codice lingua supportato.
  function valid(newKey, raw) {
    if (newKey === KEY) return SUPPORTED.indexOf(raw) >= 0;
    try { var data = JSON.parse(raw); return !!data && Array.isArray(data.seen); } catch (e) { return false; }
  }
  try {
    var ls = window.localStorage;
    for (var k = 0; k < LEGACY.length; k++) {
      var oldKey = LEGACY[k][0], newKey = LEGACY[k][1], old = ls.getItem(oldKey);
      if (old === null) continue;
      // Non sovrascrive mai la chiave nuova; i dati vecchi rovinati si scartano.
      if (ls.getItem(newKey) === null && valid(newKey, old)) ls.setItem(newKey, old);
      ls.removeItem(oldKey);
    }
  } catch (e) { /* storage non disponibile o pieno: le chiavi vecchie restano e si riprova al prossimo caricamento */ }
  // Pagine per lingua (/en/, /de/, ...): la lingua e fissata dall'URL (data-lang su <html>), il testo statico e gia tradotto.
  var fixed = document.documentElement.getAttribute && document.documentElement.getAttribute("data-lang");
  if (SUPPORTED.indexOf(fixed) >= 0) lang = fixed;
  if (!lang) {
    try { var saved = window.localStorage.getItem(KEY); if (SUPPORTED.indexOf(saved) >= 0) lang = saved; } catch (e) { /* storage non disponibile */ }
  }
  if (!lang) {
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < prefs.length && !lang; i++) {
      var primary = String(prefs[i]).toLowerCase().split("-")[0];
      if (SUPPORTED.indexOf(primary) >= 0) lang = primary;
    }
  }
  lang = lang || "en";
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  if (lang !== "it" && !fixed) document.documentElement.className += " lang-pending";
  // Finche main.js non ha costruito la lista, cio che sta sotto resta invisibile: niente salto di layout (CLS).
  document.documentElement.className += " list-pending";
})();
