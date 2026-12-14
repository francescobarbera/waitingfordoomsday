// Script classico, caricato per primo: sceglie la lingua prima del primo paint.
// Ordine: scelta salvata dall'utente > prima lingua supportata di navigator.languages > inglese.
// (Italiano solo se l'utente lo ha scelto o se e la prima lingua supportata.) Scrive il risultato in <html lang>;
// js/main.js lo legge da li. La classe lang-pending nasconde i testi statici italiani finche main.js non li traduce.
(function () {
  var SUPPORTED = ["it", "en", "es", "fr", "de", "pt"], KEY = "adventures:lang", lang = null;
  try { var saved = window.localStorage.getItem(KEY); if (SUPPORTED.indexOf(saved) >= 0) lang = saved; } catch (e) { /* storage non disponibile */ }
  if (!lang) {
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < prefs.length && !lang; i++) {
      var primary = String(prefs[i]).toLowerCase().split("-")[0];
      if (SUPPORTED.indexOf(primary) >= 0) lang = primary;
    }
  }
  lang = lang || "en";
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  if (lang !== "it") document.documentElement.className += " lang-pending";
})();
