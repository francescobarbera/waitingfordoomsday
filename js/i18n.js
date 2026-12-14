// Tutte le stringhe dell'interfaccia, una sezione per lingua (it = lingua di riferimento).
// Per aggiungere una lingua: aggiungere la chiave qui sotto con le stesse chiavi di "it", i nomi e i riassunti
// dei titoli in data.js (names.<lingua>, text.<lingua>.recap) e il codice in LANGS e in js/boot.js.
// tests/i18n.test.mjs controlla che tutte le lingue abbiano le stesse chiavi e gli stessi segnaposto.

export const I18N = {
  "it": {
    "meta": {
      "title": "Pronto per Doomsday? Segna i film che hai visto",
      "description": "Segna nella lista i film e le serie Marvel che hai già visto: scopri quante ore ti mancano per Avengers: Doomsday e leggi il riassunto di quelli che ti sei perso."
    },
    "skip": "Vai al contenuto",
    "brand": "Pronto per Doomsday",
    "badgeFan": "Progetto di fan",
    "noscript": "Questo sito ha bisogno di JavaScript per funzionare.",
    "hero": {
      "titlePre": "Sei pronto per",
      "titleDoom": "Doomsday?"
    },
    "dock": {
      "label": "Tempo che ti manca",
      "leftMany": "Ti mancano",
      "leftOne": "Ti manca",
      "hoursMany": "{h} ore",
      "hoursOne": "1 ora",
      "minutes": "{m} min",
      "and": "e",
      "allSeen": "Hai visto tutto: sei pronto!"
    },
    "ready": {
      "meterLabel": "Sei pronto al",
      "meterValue": "{n} percento",
      "meterName": "Prontezza per Avengers: Doomsday",
      "scoreText": "Sei pronto al {n}%",
      "format": "Formato",
      "formatPost": "Post (1080×1350)",
      "formatStory": "Storia (1080×1920)",
      "downloadSize": "Scarica {w}×{h}",
      "share": "Condividi",
      "shareFailed": "Condivisione non riuscita: scarica l'immagine e condividila a mano.",
      "shareUnavailable": "Il tuo browser non supporta la condivisione diretta: scarica l'immagine.",
      "cardAlt": "Anteprima della card: sono pronto al {n}% per Avengers: Doomsday.",
      "formatBadge": "Badge (1080×1080)"
    },
    "card": {
      "brand": "PRONTO PER DOOMSDAY",
      "dateShort": "18.12.2026",
      "kicker": "SEI PRONTO AL",
      "pre": "PER",
      "doom": "DOOMSDAY",
      "statMissingMany": "Ti mancano {n} titoli",
      "statMissingOne": "Ti manca 1 titolo",
      "statAll": "Hai visto tutti i titoli.",
      "dateLong": "AL CINEMA DAL 18 DICEMBRE 2026",
      "legal": "Progetto di fan · non affiliato a Marvel/Disney",
      "shareText": "Sono pronto al {n}% per Avengers: Doomsday. E tu?",
      "shareTitle": "Pronto per Doomsday",
      "fileName": "pronto-per-doomsday-{w}x{h}.png",
      "tier0": "Recluta",
      "tier1": "Agente",
      "tier2": "Veterano",
      "tier3": "Avenger",
      "leftSuffix": "da guardare"
    },
    "footer": {
      "fanNote": "Progetto di fan, non affiliato a Marvel né a Disney.",
      "disclaimer": "Sito non ufficiale, non approvato da Marvel Studios o The Walt Disney Company. Marvel, Avengers e i titoli citati sono marchi dei rispettivi proprietari. Le locandine appartengono ai rispettivi titolari e sono usate solo a scopo illustrativo.",
      "sources": "Durate verificate il {date} su Wikipedia. Locandine da TMDB."
    },
    "lang": {
      "label": "Lingua"
    },
    "sheet": {
      "close": "Chiudi"
    },
    "list": {
      "label": "Film e serie da vedere, in ordine",
      "hint": "Tocca un titolo per segnarlo come visto.",
      "count": "{seen} di {total} visti",
      "reset": "Azzera",
      "resetConfirm": "Vuoi cancellare tutti i titoli segnati come visti?"
    },
    "row": {
      "seenStamp": "Visto",
      "seen": "Visto",
      "toSee": "Da vedere"
    },
    "missed": {
      "title": "Cosa ti sei perso",
      "intro": "Il riassunto dei titoli che non hai ancora segnato come visti.",
      "spoiler": "I riassunti svelano le trame dei film precedenti, non quella di Doomsday.",
      "ready": "Sei pronto per Doomsday!",
      "readyText": "Hai visto tutti i titoli della lista."
    },
    "runtime": {
      "film": "{h} h {m} min",
      "filmHours": "{h} h",
      "filmMin": "{m} min",
      "series": "Serie · {h} h {m} min",
      "seriesHours": "Serie · {h} h"
    }
  },
  "en": {
    "meta": {
      "title": "Ready for Doomsday? Mark the films you've seen",
      "description": "Mark the Marvel films and series you've already seen in the list: find out how many hours you still need for Avengers: Doomsday and read the recap of what you missed."
    },
    "skip": "Skip to content",
    "brand": "Ready for Doomsday",
    "badgeFan": "Fan project",
    "noscript": "This site needs JavaScript to work.",
    "lang": {
      "label": "Language"
    },
    "hero": {
      "titlePre": "Are you ready for",
      "titleDoom": "Doomsday?"
    },
    "dock": {
      "label": "Time you still need",
      "leftMany": "You still need",
      "leftOne": "You still need",
      "hoursMany": "{h} hours",
      "hoursOne": "1 hour",
      "minutes": "{m} min",
      "and": "and",
      "allSeen": "You've seen everything: you're ready!"
    },
    "ready": {
      "meterLabel": "Ready at",
      "meterValue": "{n} percent",
      "meterName": "Readiness for Avengers: Doomsday",
      "scoreText": "You are {n}% ready",
      "format": "Format",
      "formatPost": "Post (1080×1350)",
      "formatStory": "Story (1080×1920)",
      "downloadSize": "Download {w}×{h}",
      "share": "Share",
      "shareFailed": "Sharing failed: download the image and share it manually.",
      "shareUnavailable": "Your browser can't share directly: download the image.",
      "cardAlt": "Card preview: I'm {n}% ready for Avengers: Doomsday.",
      "formatBadge": "Badge (1080×1080)"
    },
    "card": {
      "brand": "READY FOR DOOMSDAY",
      "dateShort": "DEC 18, 2026",
      "kicker": "YOU ARE",
      "pre": "READY FOR",
      "doom": "DOOMSDAY",
      "statMissingMany": "{n} titles to go",
      "statMissingOne": "1 title to go",
      "statAll": "You've seen every title.",
      "dateLong": "IN THEATERS DECEMBER 18, 2026",
      "legal": "Fan project · not affiliated with Marvel/Disney",
      "shareText": "I'm {n}% ready for Avengers: Doomsday. What about you?",
      "shareTitle": "Ready for Doomsday",
      "fileName": "ready-for-doomsday-{w}x{h}.png",
      "tier0": "Recruit",
      "tier1": "Agent",
      "tier2": "Veteran",
      "tier3": "Avenger",
      "leftSuffix": "left to watch"
    },
    "footer": {
      "fanNote": "Fan project, not affiliated with Marvel or Disney.",
      "disclaimer": "Unofficial fan site, not endorsed by Marvel Studios or The Walt Disney Company. Marvel, Avengers and the titles mentioned are trademarks of their respective owners. Posters belong to their respective owners and are used for illustration only.",
      "sources": "Runtimes checked on {date} on Wikipedia. Posters from TMDB."
    },
    "sheet": {
      "close": "Close"
    },
    "list": {
      "label": "Films and series to watch, in order",
      "hint": "Tap a title to mark it as seen.",
      "count": "{seen} of {total} seen",
      "reset": "Reset",
      "resetConfirm": "Delete all titles marked as seen?"
    },
    "row": {
      "seenStamp": "Seen",
      "seen": "Seen",
      "toSee": "To watch"
    },
    "missed": {
      "title": "What you missed",
      "intro": "A recap of the titles you haven't marked as seen yet.",
      "spoiler": "The recaps reveal plots of the previous films, not of Doomsday.",
      "ready": "You're ready for Doomsday!",
      "readyText": "You've seen every title on the list."
    },
    "runtime": {
      "film": "{h} h {m} min",
      "filmHours": "{h} h",
      "filmMin": "{m} min",
      "series": "Series · {h} h {m} min",
      "seriesHours": "Series · {h} h"
    }
  },
  "es": {
    "meta": {
      "title": "¿Listo para Doomsday? Marca las películas que has visto",
      "description": "Marca en la lista las películas y series de Marvel que ya has visto: descubre cuántas horas te faltan para Avengers: Doomsday y lee el resumen de lo que te has perdido."
    },
    "skip": "Saltar al contenido",
    "brand": "Listo para Doomsday",
    "badgeFan": "Proyecto de fans",
    "noscript": "Este sitio necesita JavaScript para funcionar.",
    "lang": {
      "label": "Idioma"
    },
    "hero": {
      "titlePre": "¿Estás listo para",
      "titleDoom": "Doomsday?"
    },
    "dock": {
      "label": "Tiempo que te falta",
      "leftMany": "Te faltan",
      "leftOne": "Te falta",
      "hoursMany": "{h} horas",
      "hoursOne": "1 hora",
      "minutes": "{m} min",
      "and": "y",
      "allSeen": "Lo has visto todo: ¡estás listo!"
    },
    "ready": {
      "meterLabel": "Listo al",
      "meterValue": "{n} por ciento",
      "meterName": "Preparación para Avengers: Doomsday",
      "scoreText": "Estás listo al {n}%",
      "format": "Formato",
      "formatPost": "Publicación (1080×1350)",
      "formatStory": "Historia (1080×1920)",
      "downloadSize": "Descargar {w}×{h}",
      "share": "Compartir",
      "shareFailed": "No se pudo compartir: descarga la imagen y compártela a mano.",
      "shareUnavailable": "Tu navegador no permite compartir directamente: descarga la imagen.",
      "cardAlt": "Vista previa de la tarjeta: estoy listo al {n}% para Avengers: Doomsday.",
      "formatBadge": "Insignia (1080×1080)"
    },
    "card": {
      "brand": "LISTO PARA DOOMSDAY",
      "dateShort": "18.12.2026",
      "kicker": "ESTÁS LISTO AL",
      "pre": "PARA",
      "doom": "DOOMSDAY",
      "statMissingMany": "Te faltan {n} títulos",
      "statMissingOne": "Te falta 1 título",
      "statAll": "Has visto todos los títulos.",
      "dateLong": "EN CINES EL 18 DE DICIEMBRE DE 2026",
      "legal": "Proyecto de fans · sin afiliación con Marvel/Disney",
      "shareText": "Estoy listo al {n}% para Avengers: Doomsday. ¿Y tú?",
      "shareTitle": "Listo para Doomsday",
      "fileName": "listo-para-doomsday-{w}x{h}.png",
      "tier0": "Recluta",
      "tier1": "Agente",
      "tier2": "Veterano",
      "tier3": "Vengador",
      "leftSuffix": "por ver"
    },
    "footer": {
      "fanNote": "Proyecto de fans, sin afiliación con Marvel ni Disney.",
      "disclaimer": "Sitio no oficial, no aprobado por Marvel Studios ni The Walt Disney Company. Marvel, Avengers y los títulos citados son marcas de sus respectivos propietarios. Los pósters pertenecen a sus respectivos titulares y se usan solo como ilustración.",
      "sources": "Duraciones comprobadas el {date} en Wikipedia. Pósters de TMDB."
    },
    "sheet": {
      "close": "Cerrar"
    },
    "list": {
      "label": "Películas y series por ver, en orden",
      "hint": "Toca un título para marcarlo como visto.",
      "count": "{seen} de {total} vistos",
      "reset": "Borrar",
      "resetConfirm": "¿Quieres borrar todos los títulos marcados como vistos?"
    },
    "row": {
      "seenStamp": "Visto",
      "seen": "Visto",
      "toSee": "Por ver"
    },
    "missed": {
      "title": "Lo que te has perdido",
      "intro": "El resumen de los títulos que aún no has marcado como vistos.",
      "spoiler": "Los resúmenes revelan tramas de las películas anteriores, no la de Doomsday.",
      "ready": "¡Estás listo para Doomsday!",
      "readyText": "Has visto todos los títulos de la lista."
    },
    "runtime": {
      "film": "{h} h {m} min",
      "filmHours": "{h} h",
      "filmMin": "{m} min",
      "series": "Serie · {h} h {m} min",
      "seriesHours": "Serie · {h} h"
    }
  },
  "fr": {
    "meta": {
      "title": "Prêt pour Doomsday ? Coche les films que tu as vus",
      "description": "Coche dans la liste les films et séries Marvel que tu as déjà vus : découvre combien d'heures il te reste pour Avengers: Doomsday et lis le résumé de ce que tu as manqué."
    },
    "skip": "Aller au contenu",
    "brand": "Prêt pour Doomsday",
    "badgeFan": "Projet de fans",
    "noscript": "Ce site a besoin de JavaScript pour fonctionner.",
    "lang": {
      "label": "Langue"
    },
    "hero": {
      "titlePre": "Es-tu prêt pour",
      "titleDoom": "Doomsday ?"
    },
    "dock": {
      "label": "Temps qu'il te reste",
      "leftMany": "Il te reste",
      "leftOne": "Il te reste",
      "hoursMany": "{h} heures",
      "hoursOne": "1 heure",
      "minutes": "{m} min",
      "and": "et",
      "allSeen": "Tu as tout vu : tu es prêt !"
    },
    "ready": {
      "meterLabel": "Prêt à",
      "meterValue": "{n} pour cent",
      "meterName": "Préparation pour Avengers: Doomsday",
      "scoreText": "Tu es prêt à {n} %",
      "format": "Format",
      "formatPost": "Publication (1080×1350)",
      "formatStory": "Story (1080×1920)",
      "downloadSize": "Télécharger {w}×{h}",
      "share": "Partager",
      "shareFailed": "Partage impossible : télécharge l'image et partage-la à la main.",
      "shareUnavailable": "Ton navigateur ne permet pas le partage direct : télécharge l'image.",
      "cardAlt": "Aperçu de la carte : je suis prêt à {n} % pour Avengers: Doomsday.",
      "formatBadge": "Badge (1080×1080)"
    },
    "card": {
      "brand": "PRÊT POUR DOOMSDAY",
      "dateShort": "18.12.2026",
      "kicker": "TU ES PRÊT À",
      "pre": "POUR",
      "doom": "DOOMSDAY",
      "statMissingMany": "Il te manque {n} titres",
      "statMissingOne": "Il te manque 1 titre",
      "statAll": "Tu as vu tous les titres.",
      "dateLong": "AU CINÉMA LE 18 DÉCEMBRE 2026",
      "legal": "Projet de fans · non affilié à Marvel/Disney",
      "shareText": "Je suis prêt à {n} % pour Avengers: Doomsday. Et toi ?",
      "shareTitle": "Prêt pour Doomsday",
      "fileName": "pret-pour-doomsday-{w}x{h}.png",
      "tier0": "Recrue",
      "tier1": "Agent",
      "tier2": "Vétéran",
      "tier3": "Avenger",
      "leftSuffix": "à voir"
    },
    "footer": {
      "fanNote": "Projet de fans, non affilié à Marvel ni à Disney.",
      "disclaimer": "Site non officiel, non approuvé par Marvel Studios ni par The Walt Disney Company. Marvel, Avengers et les titres cités sont des marques de leurs propriétaires respectifs. Les affiches appartiennent à leurs titulaires respectifs et ne servent qu'à illustrer.",
      "sources": "Durées vérifiées le {date} sur Wikipédia. Affiches : TMDB."
    },
    "sheet": {
      "close": "Fermer"
    },
    "list": {
      "label": "Films et séries à voir, dans l'ordre",
      "hint": "Touche un titre pour le marquer comme vu.",
      "count": "{seen} sur {total} vus",
      "reset": "Effacer",
      "resetConfirm": "Effacer tous les titres marqués comme vus ?"
    },
    "row": {
      "seenStamp": "Vu",
      "seen": "Vu",
      "toSee": "À voir"
    },
    "missed": {
      "title": "Ce que tu as manqué",
      "intro": "Le résumé des titres que tu n'as pas encore marqués comme vus.",
      "spoiler": "Les résumés dévoilent l'intrigue des films précédents, pas celle de Doomsday.",
      "ready": "Tu es prêt pour Doomsday !",
      "readyText": "Tu as vu tous les titres de la liste."
    },
    "runtime": {
      "film": "{h} h {m} min",
      "filmHours": "{h} h",
      "filmMin": "{m} min",
      "series": "Série · {h} h {m} min",
      "seriesHours": "Série · {h} h"
    }
  },
  "de": {
    "meta": {
      "title": "Bereit für Doomsday? Markiere die Filme, die du gesehen hast",
      "description": "Markiere in der Liste die Marvel-Filme und -Serien, die du schon gesehen hast: Finde heraus, wie viele Stunden dir für Avengers: Doomsday noch fehlen, und lies die Zusammenfassung dessen, was du verpasst hast."
    },
    "skip": "Zum Inhalt springen",
    "brand": "Bereit für Doomsday",
    "badgeFan": "Fan-Projekt",
    "noscript": "Diese Seite braucht JavaScript, um zu funktionieren.",
    "lang": {
      "label": "Sprache"
    },
    "hero": {
      "titlePre": "Bist du bereit für",
      "titleDoom": "Doomsday?"
    },
    "dock": {
      "label": "Zeit, die dir noch fehlt",
      "leftMany": "Dir fehlen noch",
      "leftOne": "Dir fehlt noch",
      "hoursMany": "{h} Stunden",
      "hoursOne": "1 Stunde",
      "minutes": "{m} Min.",
      "and": "und",
      "allSeen": "Du hast alles gesehen: du bist bereit!"
    },
    "ready": {
      "meterLabel": "Bereit zu",
      "meterValue": "{n} Prozent",
      "meterName": "Bereitschaft für Avengers: Doomsday",
      "scoreText": "Du bist zu {n} % bereit",
      "format": "Format",
      "formatPost": "Beitrag (1080×1350)",
      "formatStory": "Story (1080×1920)",
      "downloadSize": "{w}×{h} herunterladen",
      "share": "Teilen",
      "shareFailed": "Teilen fehlgeschlagen: Lade das Bild herunter und teile es von Hand.",
      "shareUnavailable": "Dein Browser kann nicht direkt teilen: Lade das Bild herunter.",
      "cardAlt": "Vorschau der Karte: Ich bin zu {n} % bereit für Avengers: Doomsday.",
      "formatBadge": "Abzeichen (1080×1080)"
    },
    "card": {
      "brand": "BEREIT FÜR DOOMSDAY",
      "dateShort": "18.12.2026",
      "kicker": "DU BIST ZU",
      "pre": "BEREIT FÜR",
      "doom": "DOOMSDAY",
      "statMissingMany": "Dir fehlen {n} Titel",
      "statMissingOne": "Dir fehlt 1 Titel",
      "statAll": "Du hast alle Titel gesehen.",
      "dateLong": "AB 18. DEZEMBER 2026 IM KINO",
      "legal": "Fan-Projekt · nicht mit Marvel/Disney verbunden",
      "shareText": "Ich bin zu {n} % bereit für Avengers: Doomsday. Und du?",
      "shareTitle": "Bereit für Doomsday",
      "fileName": "bereit-fuer-doomsday-{w}x{h}.png",
      "tier0": "Rekrut",
      "tier1": "Agent",
      "tier2": "Veteran",
      "tier3": "Avenger",
      "leftSuffix": "noch anzusehen"
    },
    "footer": {
      "fanNote": "Fan-Projekt, nicht mit Marvel oder Disney verbunden.",
      "disclaimer": "Inoffizielle Fanseite, nicht von Marvel Studios oder The Walt Disney Company genehmigt. Marvel, Avengers und die genannten Titel sind Marken ihrer jeweiligen Inhaber. Die Poster gehören ihren jeweiligen Rechteinhabern und dienen nur der Illustration.",
      "sources": "Laufzeiten geprüft am {date} auf Wikipedia. Poster von TMDB."
    },
    "sheet": {
      "close": "Schließen"
    },
    "list": {
      "label": "Filme und Serien zum Ansehen, der Reihe nach",
      "hint": "Tippe einen Titel an, um ihn als gesehen zu markieren.",
      "count": "{seen} von {total} gesehen",
      "reset": "Zurücksetzen",
      "resetConfirm": "Alle als gesehen markierten Titel löschen?"
    },
    "row": {
      "seenStamp": "Gesehen",
      "seen": "Gesehen",
      "toSee": "Noch anzusehen"
    },
    "missed": {
      "title": "Was du verpasst hast",
      "intro": "Die Zusammenfassung der Titel, die du noch nicht als gesehen markiert hast.",
      "spoiler": "Die Zusammenfassungen verraten Handlungen der früheren Filme, nicht die von Doomsday.",
      "ready": "Du bist bereit für Doomsday!",
      "readyText": "Du hast alle Titel der Liste gesehen."
    },
    "runtime": {
      "film": "{h} Std. {m} Min.",
      "filmHours": "{h} Std.",
      "filmMin": "{m} Min.",
      "series": "Serie · {h} Std. {m} Min.",
      "seriesHours": "Serie · {h} Std."
    }
  },
  "pt": {
    "meta": {
      "title": "Pronto para Doomsday? Marque os filmes que você já viu",
      "description": "Marque na lista os filmes e séries da Marvel que você já viu: descubra quantas horas faltam para Vingadores: Doomsday e leia o resumo do que você perdeu."
    },
    "skip": "Pular para o conteúdo",
    "brand": "Pronto para Doomsday",
    "badgeFan": "Projeto de fãs",
    "noscript": "Este site precisa de JavaScript para funcionar.",
    "lang": {
      "label": "Idioma"
    },
    "hero": {
      "titlePre": "Você está pronto para",
      "titleDoom": "Doomsday?"
    },
    "dock": {
      "label": "Tempo que falta",
      "leftMany": "Faltam",
      "leftOne": "Falta",
      "hoursMany": "{h} horas",
      "hoursOne": "1 hora",
      "minutes": "{m} min",
      "and": "e",
      "allSeen": "Você viu tudo: está pronto!"
    },
    "ready": {
      "meterLabel": "Pronto em",
      "meterValue": "{n} por cento",
      "meterName": "Preparação para Vingadores: Doomsday",
      "scoreText": "Você está {n}% pronto",
      "format": "Formato",
      "formatPost": "Post (1080×1350)",
      "formatStory": "Story (1080×1920)",
      "downloadSize": "Baixar {w}×{h}",
      "share": "Compartilhar",
      "shareFailed": "Não foi possível compartilhar: baixe a imagem e compartilhe manualmente.",
      "shareUnavailable": "Seu navegador não compartilha direto: baixe a imagem.",
      "cardAlt": "Prévia do cartão: estou {n}% pronto para Vingadores: Doomsday.",
      "formatBadge": "Distintivo (1080×1080)"
    },
    "card": {
      "brand": "PRONTO PARA DOOMSDAY",
      "dateShort": "18.12.2026",
      "kicker": "VOCÊ ESTÁ",
      "pre": "PRONTO PARA",
      "doom": "DOOMSDAY",
      "statMissingMany": "Faltam {n} títulos",
      "statMissingOne": "Falta 1 título",
      "statAll": "Você viu todos os títulos.",
      "dateLong": "NOS CINEMAS EM 18 DE DEZEMBRO DE 2026",
      "legal": "Projeto de fãs · sem afiliação com Marvel/Disney",
      "shareText": "Estou {n}% pronto para Vingadores: Doomsday. E você?",
      "shareTitle": "Pronto para Doomsday",
      "fileName": "pronto-para-doomsday-{w}x{h}.png",
      "tier0": "Recruta",
      "tier1": "Agente",
      "tier2": "Veterano",
      "tier3": "Vingador",
      "leftSuffix": "para assistir"
    },
    "footer": {
      "fanNote": "Projeto de fãs, sem afiliação com a Marvel ou a Disney.",
      "disclaimer": "Site não oficial, não aprovado pela Marvel Studios nem pela The Walt Disney Company. Marvel, Vingadores e os títulos citados são marcas de seus respectivos proprietários. Os pôsteres pertencem aos respectivos titulares e são usados apenas para ilustração.",
      "sources": "Durações verificadas em {date} na Wikipédia. Pôsteres do TMDB."
    },
    "sheet": {
      "close": "Fechar"
    },
    "list": {
      "label": "Filmes e séries para assistir, em ordem",
      "hint": "Toque em um título para marcá-lo como visto.",
      "count": "{seen} de {total} vistos",
      "reset": "Zerar",
      "resetConfirm": "Quer apagar todos os títulos marcados como vistos?"
    },
    "row": {
      "seenStamp": "Visto",
      "seen": "Visto",
      "toSee": "Para ver"
    },
    "missed": {
      "title": "O que você perdeu",
      "intro": "O resumo dos títulos que você ainda não marcou como vistos.",
      "spoiler": "Os resumos revelam a trama dos filmes anteriores, não a de Doomsday.",
      "ready": "Você está pronto para Doomsday!",
      "readyText": "Você viu todos os títulos da lista."
    },
    "runtime": {
      "film": "{h} h {m} min",
      "filmHours": "{h} h",
      "filmMin": "{m} min",
      "series": "Série · {h} h {m} min",
      "seriesHours": "Série · {h} h"
    }
  }
};

export const LANGS = [
  { code: "it", short: "IT", name: "Italiano", tag: "it" },
  { code: "en", short: "EN", name: "English", tag: "en" },
  { code: "es", short: "ES", name: "Español", tag: "es" },
  { code: "fr", short: "FR", name: "Français", tag: "fr" },
  { code: "de", short: "DE", name: "Deutsch", tag: "de" },
  { code: "pt", short: "PT", name: "Português (Brasil)", tag: "pt-BR" },
];

export let LANG = "it";

export function setLang(code) {
  if (I18N[code]) LANG = code;
  return LANG;
}

export function langTag() {
  return LANGS.find((l) => l.code === LANG).tag;
}

export function t(key, params) {
  const parts = key.split(".");
  let v = I18N[LANG];
  for (const p of parts) { v = v == null ? undefined : v[p]; }
  if (typeof v !== "string") return key;
  if (!params) return v;
  return v.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
}
