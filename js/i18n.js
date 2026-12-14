// Tutte le stringhe dell'interfaccia, una sezione per lingua (it = lingua di riferimento).
// Per aggiungere una lingua: aggiungere la chiave qui sotto con le stesse chiavi di "it", i nomi e i riassunti
// dei titoli in data.js (names.<lingua>, text.<lingua>.recap) e il codice in LANGS e in js/boot.js.
// tests/i18n.test.mjs controlla che tutte le lingue abbiano le stesse chiavi e gli stessi segnaposto.

export const I18N = {
  "it": {
    "meta": {
      "title": "Pronto per Doomsday? Tocca le locandine che hai visto",
      "description": "Tocca le locandine dei film e delle serie Marvel che hai già visto e scopri quanto sei pronto per Avengers: Doomsday. Slider delle ore, riassunti brevissimi e card da condividere."
    },
    "skip": "Vai al contenuto",
    "brand": "Pronto per Doomsday",
    "badgeFan": "Progetto di fan",
    "noscript": "Questo sito ha bisogno di JavaScript per funzionare.",
    "hero": {
      "titlePre": "Sei pronto per",
      "titleDoom": "Doomsday?"
    },
    "grid": {
      "label": "Locandine",
      "legend": "Essenziale",
      "count": "{seen}/{total}",
      "countLabel": "{seen} titoli essenziali visti su {total}",
      "reset": "Azzera",
      "resetConfirm": "Vuoi cancellare titoli visti, riassunti letti e ore inserite?",
      "spoiler": "Le schede svelano le trame dei film precedenti, non quella di Doomsday."
    },
    "poster": {
      "seenStamp": "Visto",
      "essential": "Essenziale",
      "readBadge": "Riassunto letto",
      "descSeen": "Visto",
      "descToSee": "Da vedere",
      "descWatch": "Nel piano, numero {n}",
      "descExtra": "Extra se avanzi tempo",
      "descOut": "Fuori dal piano: leggi il riassunto",
      "info": "Riassunto: {title}",
      "close": "Torna alla locandina",
      "read": "Letto"
    },
    "dock": {
      "label": "Ore a disposizione",
      "unit": "h",
      "minus": "Meno mezz'ora",
      "plus": "Più mezz'ora",
      "summary": "{n} titoli · {p}%",
      "summaryOne": "1 titolo · {p}%",
      "summaryNone": "Riassunti · {p}%",
      "valueText": "{h} ore: {n} titoli nel piano, prontezza prevista {p} percento"
    },
    "finale": {
      "text": "Sei pronto!",
      "cta": "Crea la card"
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
      "statMissingMany": "Ti mancano {n} titoli essenziali",
      "statMissingOne": "Ti manca 1 titolo essenziale",
      "statAll": "Hai visto tutti i titoli essenziali.",
      "dateLong": "AL CINEMA DAL 18 DICEMBRE 2026",
      "listMore": "+{n} riassunti da 2 min",
      "listRecapsOnly": "Leggi i riassunti da 2 min dei titoli che ti mancano.",
      "cta": "Fai anche tu il piano di recupero",
      "legal": "Progetto di fan · non affiliato a Marvel/Disney",
      "shareText": "Sono pronto al {n}% per Avengers: Doomsday. E tu?",
      "shareTitle": "Pronto per Doomsday",
      "fileName": "pronto-per-doomsday-{w}x{h}.png",
      "tier0": "Recluta",
      "tier1": "Agente",
      "tier2": "Veterano",
      "tier3": "Avenger"
    },
    "footer": {
      "fanNote": "Progetto di fan, non affiliato a Marvel né a Disney.",
      "disclaimer": "Sito non ufficiale, non approvato da Marvel Studios o The Walt Disney Company. Marvel, Avengers e i titoli citati sono marchi dei rispettivi proprietari. Le locandine appartengono ai rispettivi titolari e sono usate solo a scopo illustrativo.",
      "sources": "Dati verificati il {date} su Marvel.com e Wikipedia (durate delle serie approssimate). Locandine da TMDB."
    },
    "lang": {
      "label": "Lingua"
    },
    "sheet": {
      "close": "Chiudi"
    }
  },
  "en": {
    "meta": {
      "title": "Ready for Doomsday? Tap the posters you've seen",
      "description": "Tap the posters of the Marvel films and series you've already seen and find out how ready you are for Avengers: Doomsday. Hours slider, tiny recaps and a shareable card."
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
    "grid": {
      "label": "Posters",
      "legend": "Essential",
      "count": "{seen}/{total}",
      "countLabel": "{seen} of {total} essential titles seen",
      "reset": "Reset",
      "resetConfirm": "Delete seen titles, read recaps and hours?",
      "spoiler": "The cards reveal plots of the previous films, not of Doomsday."
    },
    "poster": {
      "seenStamp": "Seen",
      "essential": "Essential",
      "readBadge": "Recap read",
      "descSeen": "Seen",
      "descToSee": "To watch",
      "descWatch": "In your plan, number {n}",
      "descExtra": "Extra if you have time left",
      "descOut": "Not in your plan: read the recap",
      "info": "Recap: {title}",
      "close": "Back to the poster",
      "read": "Read"
    },
    "dock": {
      "label": "Hours available",
      "unit": "h",
      "minus": "Half an hour less",
      "plus": "Half an hour more",
      "summary": "{n} titles · {p}%",
      "summaryOne": "1 title · {p}%",
      "summaryNone": "Recaps · {p}%",
      "valueText": "{h} hours: {n} titles in your plan, expected readiness {p} percent"
    },
    "finale": {
      "text": "You're ready!",
      "cta": "Create the card"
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
      "statMissingMany": "{n} essential titles to go",
      "statMissingOne": "1 essential title to go",
      "statAll": "You've seen all the essential titles.",
      "dateLong": "IN THEATERS DECEMBER 18, 2026",
      "listMore": "+{n} 2-min recaps",
      "listRecapsOnly": "Read the 2-min recaps of the titles you're missing.",
      "cta": "Make your own catch-up plan",
      "legal": "Fan project · not affiliated with Marvel/Disney",
      "shareText": "I'm {n}% ready for Avengers: Doomsday. What about you?",
      "shareTitle": "Ready for Doomsday",
      "fileName": "ready-for-doomsday-{w}x{h}.png",
      "tier0": "Recruit",
      "tier1": "Agent",
      "tier2": "Veteran",
      "tier3": "Avenger"
    },
    "footer": {
      "fanNote": "Fan project, not affiliated with Marvel or Disney.",
      "disclaimer": "Unofficial fan site, not endorsed by Marvel Studios or The Walt Disney Company. Marvel, Avengers and the titles mentioned are trademarks of their respective owners. Posters belong to their respective owners and are used for illustration only.",
      "sources": "Data checked on {date} on Marvel.com and Wikipedia (series runtimes are approximate). Posters from TMDB."
    },
    "sheet": {
      "close": "Close"
    }
  },
  "es": {
    "meta": {
      "title": "¿Listo para Doomsday? Toca los pósters que ya has visto",
      "description": "Toca los pósters de las películas y series de Marvel que ya has visto y descubre cuánto te falta para Avengers: Doomsday. Control de horas, resúmenes breves y una tarjeta para compartir."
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
    "grid": {
      "label": "Pósters",
      "legend": "Esencial",
      "count": "{seen}/{total}",
      "countLabel": "{seen} de {total} títulos esenciales vistos",
      "reset": "Borrar",
      "resetConfirm": "¿Quieres borrar los títulos vistos, los resúmenes leídos y las horas?",
      "spoiler": "Las fichas revelan tramas de las películas anteriores, no la de Doomsday."
    },
    "poster": {
      "seenStamp": "Visto",
      "essential": "Esencial",
      "readBadge": "Resumen leído",
      "descSeen": "Visto",
      "descToSee": "Por ver",
      "descWatch": "En tu plan, número {n}",
      "descExtra": "Extra si te sobra tiempo",
      "descOut": "Fuera de tu plan: lee el resumen",
      "info": "Resumen: {title}",
      "close": "Volver al póster",
      "read": "Leído"
    },
    "dock": {
      "label": "Horas disponibles",
      "unit": "h",
      "minus": "Media hora menos",
      "plus": "Media hora más",
      "summary": "{n} títulos · {p}%",
      "summaryOne": "1 título · {p}%",
      "summaryNone": "Resúmenes · {p}%",
      "valueText": "{h} horas: {n} títulos en tu plan, preparación prevista {p} por ciento"
    },
    "finale": {
      "text": "¡Estás listo!",
      "cta": "Crear la tarjeta"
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
      "statMissingMany": "Te faltan {n} títulos esenciales",
      "statMissingOne": "Te falta 1 título esencial",
      "statAll": "Has visto todos los títulos esenciales.",
      "dateLong": "EN CINES EL 18 DE DICIEMBRE DE 2026",
      "listMore": "+{n} resúmenes de 2 min",
      "listRecapsOnly": "Lee los resúmenes de 2 min de los títulos que te faltan.",
      "cta": "Haz también tu plan de repaso",
      "legal": "Proyecto de fans · sin afiliación con Marvel/Disney",
      "shareText": "Estoy listo al {n}% para Avengers: Doomsday. ¿Y tú?",
      "shareTitle": "Listo para Doomsday",
      "fileName": "listo-para-doomsday-{w}x{h}.png",
      "tier0": "Recluta",
      "tier1": "Agente",
      "tier2": "Veterano",
      "tier3": "Vengador"
    },
    "footer": {
      "fanNote": "Proyecto de fans, sin afiliación con Marvel ni Disney.",
      "disclaimer": "Sitio no oficial, no aprobado por Marvel Studios ni The Walt Disney Company. Marvel, Avengers y los títulos citados son marcas de sus respectivos propietarios. Los pósters pertenecen a sus respectivos titulares y se usan solo como ilustración.",
      "sources": "Datos comprobados el {date} en Marvel.com y Wikipedia (duraciones de las series aproximadas). Pósters de TMDB."
    },
    "sheet": {
      "close": "Cerrar"
    }
  },
  "fr": {
    "meta": {
      "title": "Prêt pour Doomsday ? Touche les affiches que tu as vues",
      "description": "Touche les affiches des films et séries Marvel que tu as déjà vus et découvre ton niveau de préparation pour Avengers: Doomsday. Curseur d'heures, résumés ultra courts et carte à partager."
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
    "grid": {
      "label": "Affiches",
      "legend": "Essentiel",
      "count": "{seen}/{total}",
      "countLabel": "{seen} titres essentiels vus sur {total}",
      "reset": "Effacer",
      "resetConfirm": "Effacer les titres vus, les résumés lus et les heures ?",
      "spoiler": "Les fiches dévoilent l'intrigue des films précédents, pas celle de Doomsday."
    },
    "poster": {
      "seenStamp": "Vu",
      "essential": "Essentiel",
      "readBadge": "Résumé lu",
      "descSeen": "Vu",
      "descToSee": "À voir",
      "descWatch": "Dans ton plan, numéro {n}",
      "descExtra": "Bonus s'il te reste du temps",
      "descOut": "Hors plan : lis le résumé",
      "info": "Résumé : {title}",
      "close": "Retour à l'affiche",
      "read": "Lu"
    },
    "dock": {
      "label": "Heures disponibles",
      "unit": "h",
      "minus": "Une demi-heure de moins",
      "plus": "Une demi-heure de plus",
      "summary": "{n} titres · {p} %",
      "summaryOne": "1 titre · {p} %",
      "summaryNone": "Résumés · {p} %",
      "valueText": "{h} heures : {n} titres dans ton plan, préparation prévue {p} pour cent"
    },
    "finale": {
      "text": "Tu es prêt !",
      "cta": "Créer la carte"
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
      "statMissingMany": "Il te manque {n} titres essentiels",
      "statMissingOne": "Il te manque 1 titre essentiel",
      "statAll": "Tu as vu tous les titres essentiels.",
      "dateLong": "AU CINÉMA LE 18 DÉCEMBRE 2026",
      "listMore": "+{n} résumés de 2 min",
      "listRecapsOnly": "Lis les résumés de 2 min des titres qui te manquent.",
      "cta": "Fais toi aussi ton plan de rattrapage",
      "legal": "Projet de fans · non affilié à Marvel/Disney",
      "shareText": "Je suis prêt à {n} % pour Avengers: Doomsday. Et toi ?",
      "shareTitle": "Prêt pour Doomsday",
      "fileName": "pret-pour-doomsday-{w}x{h}.png",
      "tier0": "Recrue",
      "tier1": "Agent",
      "tier2": "Vétéran",
      "tier3": "Avenger"
    },
    "footer": {
      "fanNote": "Projet de fans, non affilié à Marvel ni à Disney.",
      "disclaimer": "Site non officiel, non approuvé par Marvel Studios ni par The Walt Disney Company. Marvel, Avengers et les titres cités sont des marques de leurs propriétaires respectifs. Les affiches appartiennent à leurs titulaires respectifs et ne servent qu'à illustrer.",
      "sources": "Données vérifiées le {date} sur Marvel.com et Wikipédia (durées des séries approximatives). Affiches : TMDB."
    },
    "sheet": {
      "close": "Fermer"
    }
  },
  "de": {
    "meta": {
      "title": "Bereit für Doomsday? Tippe die Poster an, die du gesehen hast",
      "description": "Tippe die Poster der Marvel-Filme und -Serien an, die du schon gesehen hast, und finde heraus, wie bereit du für Avengers: Doomsday bist. Stunden-Regler, Mini-Zusammenfassungen und teilbare Karte."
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
    "grid": {
      "label": "Poster",
      "legend": "Wichtig",
      "count": "{seen}/{total}",
      "countLabel": "{seen} von {total} wichtigen Titeln gesehen",
      "reset": "Zurücksetzen",
      "resetConfirm": "Gesehene Titel, gelesene Zusammenfassungen und Stunden löschen?",
      "spoiler": "Die Karten verraten Handlungen der früheren Filme, nicht die von Doomsday."
    },
    "poster": {
      "seenStamp": "Gesehen",
      "essential": "Wichtig",
      "readBadge": "Zusammenfassung gelesen",
      "descSeen": "Gesehen",
      "descToSee": "Noch anzusehen",
      "descWatch": "In deinem Plan, Nummer {n}",
      "descExtra": "Extra, wenn noch Zeit bleibt",
      "descOut": "Nicht im Plan: lies die Zusammenfassung",
      "info": "Zusammenfassung: {title}",
      "close": "Zurück zum Poster",
      "read": "Gelesen"
    },
    "dock": {
      "label": "Verfügbare Stunden",
      "unit": "h",
      "minus": "Eine halbe Stunde weniger",
      "plus": "Eine halbe Stunde mehr",
      "summary": "{n} Titel · {p} %",
      "summaryOne": "1 Titel · {p} %",
      "summaryNone": "Texte · {p} %",
      "valueText": "{h} Stunden: {n} Titel im Plan, erwartete Bereitschaft {p} Prozent"
    },
    "finale": {
      "text": "Du bist bereit!",
      "cta": "Karte erstellen"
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
      "statMissingMany": "Dir fehlen {n} wichtige Titel",
      "statMissingOne": "Dir fehlt 1 wichtiger Titel",
      "statAll": "Du hast alle wichtigen Titel gesehen.",
      "dateLong": "AB 18. DEZEMBER 2026 IM KINO",
      "listMore": "+{n} Kurzfassungen à 2 Min.",
      "listRecapsOnly": "Lies die 2-Minuten-Zusammenfassungen der fehlenden Titel.",
      "cta": "Mach auch du deinen Aufholplan",
      "legal": "Fan-Projekt · nicht mit Marvel/Disney verbunden",
      "shareText": "Ich bin zu {n} % bereit für Avengers: Doomsday. Und du?",
      "shareTitle": "Bereit für Doomsday",
      "fileName": "bereit-fuer-doomsday-{w}x{h}.png",
      "tier0": "Rekrut",
      "tier1": "Agent",
      "tier2": "Veteran",
      "tier3": "Avenger"
    },
    "footer": {
      "fanNote": "Fan-Projekt, nicht mit Marvel oder Disney verbunden.",
      "disclaimer": "Inoffizielle Fanseite, nicht von Marvel Studios oder The Walt Disney Company genehmigt. Marvel, Avengers und die genannten Titel sind Marken ihrer jeweiligen Inhaber. Die Poster gehören ihren jeweiligen Rechteinhabern und dienen nur der Illustration.",
      "sources": "Daten geprüft am {date} auf Marvel.com und Wikipedia (Laufzeiten der Serien ungefähr). Poster von TMDB."
    },
    "sheet": {
      "close": "Schließen"
    }
  },
  "pt": {
    "meta": {
      "title": "Pronto para Doomsday? Toque nos pôsteres que você já viu",
      "description": "Toque nos pôsteres dos filmes e séries da Marvel que você já viu e descubra o quanto está pronto para Vingadores: Doomsday. Controle de horas, resumos curtinhos e um cartão para compartilhar."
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
    "grid": {
      "label": "Pôsteres",
      "legend": "Essencial",
      "count": "{seen}/{total}",
      "countLabel": "{seen} de {total} títulos essenciais vistos",
      "reset": "Zerar",
      "resetConfirm": "Quer apagar os títulos vistos, os resumos lidos e as horas?",
      "spoiler": "As fichas revelam a trama dos filmes anteriores, não a de Doomsday."
    },
    "poster": {
      "seenStamp": "Visto",
      "essential": "Essencial",
      "readBadge": "Resumo lido",
      "descSeen": "Visto",
      "descToSee": "Para ver",
      "descWatch": "No seu plano, número {n}",
      "descExtra": "Extra se sobrar tempo",
      "descOut": "Fora do plano: leia o resumo",
      "info": "Resumo: {title}",
      "close": "Voltar ao pôster",
      "read": "Lido"
    },
    "dock": {
      "label": "Horas disponíveis",
      "unit": "h",
      "minus": "Meia hora a menos",
      "plus": "Meia hora a mais",
      "summary": "{n} títulos · {p}%",
      "summaryOne": "1 título · {p}%",
      "summaryNone": "Resumos · {p}%",
      "valueText": "{h} horas: {n} títulos no plano, preparação prevista de {p} por cento"
    },
    "finale": {
      "text": "Você está pronto!",
      "cta": "Criar o cartão"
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
      "statMissingMany": "Faltam {n} títulos essenciais",
      "statMissingOne": "Falta 1 título essencial",
      "statAll": "Você viu todos os títulos essenciais.",
      "dateLong": "NOS CINEMAS EM 18 DE DEZEMBRO DE 2026",
      "listMore": "+{n} resumos de 2 min",
      "listRecapsOnly": "Leia os resumos de 2 min dos títulos que faltam.",
      "cta": "Faça também o seu plano de recuperação",
      "legal": "Projeto de fãs · sem afiliação com Marvel/Disney",
      "shareText": "Estou {n}% pronto para Vingadores: Doomsday. E você?",
      "shareTitle": "Pronto para Doomsday",
      "fileName": "pronto-para-doomsday-{w}x{h}.png",
      "tier0": "Recruta",
      "tier1": "Agente",
      "tier2": "Veterano",
      "tier3": "Vingador"
    },
    "footer": {
      "fanNote": "Projeto de fãs, sem afiliação com a Marvel ou a Disney.",
      "disclaimer": "Site não oficial, não aprovado pela Marvel Studios nem pela The Walt Disney Company. Marvel, Vingadores e os títulos citados são marcas de seus respectivos proprietários. Os pôsteres pertencem aos respectivos titulares e são usados apenas para ilustração.",
      "sources": "Dados verificados em {date} na Marvel.com e na Wikipédia (durações das séries aproximadas). Pôsteres do TMDB."
    },
    "sheet": {
      "close": "Fechar"
    }
  }
};

/** Lingue disponibili: codice breve per il selettore, nome nella lingua stessa, tag per <html lang> e Intl. */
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
