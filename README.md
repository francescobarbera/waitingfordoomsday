# Pronto per Doomsday (sito fan non ufficiale)

Pagina statica, **mobile first**, per prepararsi a *Avengers: Doomsday* (in sala dal 18 dicembre 2026 negli USA). Disponibile in italiano (predefinito), inglese, spagnolo, francese, tedesco e portoghese (Brasile).

Una griglia di locandine ufficiali, una per titolo (le stagioni delle serie incluse): tocchi per segnare "visto" e la percentuale di prontezza sale in tempo reale. Uno slider delle ore accende e numera le locandine del piano più corto (1, 2, 3...) e spegne le altre. Ogni locandina ha un riassunto brevissimo (2-3 frasi) da girare e marcare come "letto" (vale metà). "Condividi" è sempre nella barra in basso: foglio con anteprima dal vivo e tre formati (Post 1080×1350, Story 1080×1920, Badge 1080×1080 trasparente), azioni Condividi (Web Share con file) e Scarica.

Nessun framework, nessuna build, nessuna dipendenza a runtime: HTML + CSS + moduli JavaScript. Nessuna richiesta esterna (CSP `default-src 'self'`, nessuno stile inline).

## Avvio in locale

```bash
cd adventures
python3 -m http.server 8000     # poi http://localhost:8000
```

Serve un server HTTP (i moduli ES non funzionano da `file://`). Per metterlo online basta copiare la cartella su un hosting statico.

## Struttura

```
index.html              pagina (CSP via <meta>; il testo statico è allineato a i18n.js)
css/tokens.css          token del designer (palette, font, texture, movimento)
css/theme.css           alias dei token + variabili --card-* lette dalla card
css/style.css           layout mobile first e componenti
fonts/                  woff2 self-hosted (Cinzel, Source Sans 3, Big Shoulders Display)
assets/posters/         18 locandine WebP 342×513 + manifest.json (titolo → pagina e immagine di origine)
js/boot.js              script bloccante: sceglie la lingua prima del primo paint
js/main.js              interfaccia: griglia, tocco/pressione lunga, slider, riassunti, foglio di condivisione
js/plan.js              logica pura: prontezza, piano più corto (testata)
js/card.js              card su canvas: post, story, badge trasparente (legge i colori da theme.css)
js/data.js              titoli, anni, durate, riassunti per lingua, titoli ufficiali localizzati
js/i18n.js              tutte le stringhe per lingua (it, en, es, fr, de, pt) + LANGS, setLang, t
js/storage.js           localStorage: adventures:v1 (visti, letti, ore) e adventures:lang
tools/sync-i18n.mjs     riscrive il testo statico di index.html da i18n.js
tools/shots.py          genera gli screenshot mobile-first
tests/*.test.mjs        test unitari (node --test): piano, dati, locandine, i18n, scelta lingua
tests/e2e.py            end-to-end con Playwright (Chrome)
```

## Lingue

- Scelta: lingua salvata (`adventures:lang`) > prima lingua supportata di `navigator.languages` > inglese. L'italiano solo se è la prima supportata. `<html lang>` viene aggiornato (portoghese → `pt-BR`).
- Per aggiungere o correggere un testo: `js/i18n.js` (stesse chiavi in tutte le lingue, i segnaposto `{n}` devono coincidere: lo verifica `tests/i18n.test.mjs`), poi `node tools/sync-i18n.mjs`.
- Riassunti: `text.<lingua>.recap` in `js/data.js` (2-3 frasi, massimo 240 caratteri). Titoli localizzati: campo `names`, con ripiego sul titolo inglese.

## Locandine

Scaricate da TMDB (themoviedb.org) a 342 px e salvate come WebP in `assets/posters/`; `manifest.json` riporta per ogni titolo la pagina TMDB e l'URL dell'immagine. Nessun hotlink. Le locandine appartengono ai rispettivi proprietari (lo dice il footer).

## Punteggio

Visto = 100%, riassunto letto = 50%, titoli essenziali con peso maggiore degli utili; la percentuale è arrotondata per difetto e arriva a 100 solo con tutti i titoli visti. Con tutti gli essenziali visti compare la festa e il pulsante per creare la card.

## Test

```bash
node --test tests/*.test.mjs    # logica, dati, locandine, i18n, scelta lingua (Node 20+)
python3 tests/e2e.py            # end-to-end (serve playwright, Pillow e Chrome)
python3 tools/shots.py          # screenshot in /workspace/adventures-shots
```

L'e2e prova a 320/360/390 px: colonne (2 a 320, 3 da 360), nessun overflow, bersagli ≥ 44 px, dock sempre in basso con Condividi, tocco/persistenza, slider e numerazione, riassunti (pulsante, pressione lunga, tastiera), foglio di condivisione con i 3 PNG (dimensioni reali, trasparenza del badge), Web Share con file simulata, festa finale, auto-rilevamento e cambio di tutte le lingue, card di tutte le lingue senza testo fuori margine, movimento ridotto, nessuna richiesta esterna né errore in console.

## Verifica dei dati

Titoli, anni e durate controllati il 14 dicembre 2026 su Marvel.com «Countdown to Avengers: Doomsday» (via marvelmoviesorder.com) e Wikipedia. I titoli localizzati vengono dai collegamenti interlingua di Wikipedia. Le durate delle serie (Loki, 6 episodi a stagione) sono approssimate. La data del 18 dicembre è quella USA.

## Disclaimer

Sito fan non ufficiale, non affiliato né approvato da Marvel Studios o The Walt Disney Company. Le locandine appartengono ai rispettivi proprietari.
