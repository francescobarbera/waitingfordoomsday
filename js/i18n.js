// Tutte le stringhe dell'interfaccia. Per aggiungere l'inglese: aggiungere la chiave "en" e
// i testi dei titoli in data.js (text.en), poi cambiare LANG (o leggerla da navigator.language).

export const I18N = {
  it: {
    meta: {
      title: "Pronto per Avengers: Doomsday? Il tuo piano di recupero",
      description: "Spunta i titoli Marvel che hai già visto, dì quante ore hai e ottieni il piano più corto per arrivare pronto ad Avengers: Doomsday. Con riassunti senza spoiler su Doomsday e una card da condividere.",
    },
    skip: "Vai al contenuto",
    noscript: "Questo sito ha bisogno di JavaScript per funzionare.",
    hero: {
      kicker: "Avengers: Doomsday · 18 dicembre 2026",
      title: "Sei pronto per Doomsday?",
      lead: "Segna cosa hai già visto, dicci quante ore hai e ti diamo il piano più corto per arrivare preparato. Per i titoli che non fai in tempo, un riassunto di 2 minuti.",
      countdownMany: "Mancano {n} giorni all'uscita.",
      countdownOne: "Manca 1 giorno all'uscita.",
      countdownToday: "Il film esce oggi.",
      countdownPast: "Il film è già in sala.",
      dateNote: "Data di uscita negli Stati Uniti (Marvel.com): in Italia può variare di un giorno o due.",
      spoilerNote: "I riassunti non rivelano nulla di Doomsday, ma raccontano i punti chiave dei titoli precedenti, quindi contengono spoiler di quei film.",
    },
    seen: {
      title: "1. Cosa hai già visto",
      lead: "Spunta i titoli che hai visto. Le tue scelte restano salvate su questo dispositivo.",
      essentialTitle: "Essenziali (lista ufficiale Marvel)",
      usefulTitle: "Utili, ma non indispensabili",
      seenLabel: "Visto",
      why: "Perché conta",
      reset: "Azzera i miei dati",
      resetConfirm: "Vuoi cancellare titoli visti, riassunti letti e ore inserite?",
      typeFilm: "Film",
      typeSerie: "Serie (6 episodi)",
      tierEssential: "Essenziale",
      tierUseful: "Utile",
    },
    plan: {
      title: "2. Il tuo piano",
      hoursLabel: "Quante ore hai prima del film?",
      hoursHelp: "Anche a metà ore, ad esempio 7,5.",
      progressTitle: "I tuoi progressi",
      progressText: "Essenziali visti: {seen} su {total}",
      remainingText: "Per vedere tutti gli essenziali che ti mancano servono {time}.",
      allDone: "Hai visto tutti i titoli essenziali. Sei pronto.",
      watchTitle: "Da guardare, in ordine",
      watchEmpty: "Con queste ore non entra nessun titolo essenziale: leggi i riassunti qui sotto.",
      watchTotal: "Totale del piano: {time}, su {budget} a disposizione.",
      projected: "Se guardi il piano e leggi tutti i riassunti arrivi al {n}%.",
      extrasTitle: "Se ti avanza tempo",
      extrasLead: "Titoli utili che entrano nel tempo che resta:",
      recapsTitle: "Non fai in tempo: leggi il riassunto",
      recapsLead: "Due minuti a titolo, con quello che serve per Doomsday. Se lo leggi, il titolo conta per metà nella tua prontezza.",
      recapsOptionalTitle: "Facoltativi",
      recapRead: "Ho letto il riassunto",
      recapReadDone: "Riassunto letto, vale il 50%",
      readMinutes: "Lettura: circa 2 minuti",
      timeHM: "{h} h {m} min",
      timeH: "{h} h",
      timeM: "{m} min",
      minutesShort: "min",
    },
    ready: {
      title: "3. La tua prontezza",
      scoreLabel: "Prontezza per Avengers: Doomsday",
      scoreText: "Sei pronto al {n}%",
      explain: "Un titolo visto vale per intero, un riassunto letto per metà. I titoli essenziali pesano più di quelli utili, e quelli più legati a Doomsday pesano di più.",
      verdict0: "Si parte da zero: c'è tutto il tempo per recuperare.",
      verdict1: "Un buon inizio, continua così.",
      verdict2: "Sei a metà strada.",
      verdict3: "Ci sei quasi.",
      verdict4: "Prontissimo: Doomsday ti aspetta.",
      cardTitle: "Card da condividere",
      format: "Formato",
      formatPost: "Post (1080×1350)",
      formatStory: "Storia (1080×1920)",
      download: "Scarica PNG",
      downloadSize: "Scarica {w}×{h}",
      share: "Condividi",
      shareFailed: "Condivisione non riuscita: scarica l'immagine e condividila a mano.",
      shareUnavailable: "Il tuo browser non supporta la condivisione diretta: scarica l'immagine.",
      cardAlt: "Anteprima della card: sono pronto al {n}% per Avengers: Doomsday.",
    },
    card: {
      kicker: "AVENGERS: DOOMSDAY · 18 DICEMBRE 2026",
      headline: "Sono pronto al {n}% per Avengers: Doomsday",
      statSeen: "{seen} su {total} titoli essenziali visti",
      statRecaps: "{n} riassunti letti",
      statRecapOne: "1 riassunto letto",
      footer: "Sito fan non ufficiale",
      shareText: "Sono pronto al {n}% per Avengers: Doomsday. E tu?",
      shareTitle: "Sono pronto per Doomsday",
      fileName: "pronto-per-doomsday-{w}x{h}.png",
    },
    footer: {
      disclaimer: "Sito fan non ufficiale. Non è affiliato né approvato da Marvel Studios o The Walt Disney Company. Marvel, Avengers e i titoli citati sono marchi dei rispettivi proprietari. Testi originali, nessuna immagine o logo ufficiale.",
      sources: "Titoli, anni e durate verificati il {date} su Marvel.com (lista «Countdown to Avengers: Doomsday») e Wikipedia. Le durate delle serie sono approssimate.",
    },
  },
};

export const LANG = "it";

export function t(key, params) {
  const parts = key.split(".");
  let v = I18N[LANG];
  for (const p of parts) { v = v == null ? undefined : v[p]; }
  if (typeof v !== "string") return key;
  if (!params) return v;
  return v.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
}
