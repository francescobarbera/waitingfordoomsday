# Pronto per Avengers: Doomsday? (sito fan non ufficiale)

Pagina statica, in italiano, per prepararsi a *Avengers: Doomsday* (in sala dal 18 dicembre 2026 negli USA).
Due funzioni, nient'altro:

1. **Piano di recupero personale.** Spunti i titoli già visti (salvati in `localStorage`), dici quante ore hai, e ottieni il piano più corto: gli essenziali da guardare in ordine di uscita entro le tue ore. Per ogni essenziale che non fai in tempo c'è un riassunto da 2 minuti, scritto da noi, senza spoiler su Doomsday. Totale ore e progressi sempre visibili.
2. **Prontezza + card da condividere.** Percentuale pesata (visto = 100%, riassunto letto = 50%, gli essenziali pesano più degli utili). La card è un PNG disegnato con `<canvas>` in 1080×1350 (post) e 1080×1920 (storia), con download e Web Share API dove disponibile. Testo: «Sono pronto al N% per Avengers: Doomsday».

Nessun framework, nessuna build, nessuna dipendenza a runtime: HTML + CSS + moduli JavaScript. Nessuna richiesta esterna.

## Avvio in locale

```bash
cd adventures
python3 -m http.server 8000
# apri http://localhost:8000
```

Serve un server HTTP (i moduli ES non funzionano da `file://`). Per metterlo online basta copiare la cartella su un hosting statico (Cloudflare Pages, Netlify, GitHub Pages, nginx...). Non ci sono file da generare.

## Struttura

```
index.html            struttura della pagina (CSP restrittiva via <meta>; il testo statico è allineato a i18n.js)
css/theme.css         SOLO variabili: colori, font, raggi, colori della card. Qui lavora il designer
css/style.css         layout e componenti, usa solo le variabili del tema
js/main.js            interfaccia: rendering, eventi, download/condivisione
js/plan.js            logica pura: prontezza, piano più corto, countdown (testata)
js/card.js            disegno della card su canvas (legge colori/font da theme.css)
js/data.js            dati dei titoli: id, titolo, anno, tipo, durata, tier, peso, perché conta, riassunto
js/i18n.js            tutte le stringhe dell'interfaccia (oggetto I18N, ora solo "it")
js/storage.js         lettura/scrittura di localStorage (chiave adventures:v1)
tools/sync-i18n.mjs   facoltativo: riscrive il testo statico di index.html da i18n.js (evita salti di layout)
tests/plan.test.mjs   test unitari (node --test)
tests/i18n-sync.test.mjs   verifica che index.html sia allineato a i18n.js
tests/e2e.py          test end-to-end con Playwright (Python): serve il sito, prova le due funzioni, salva screenshot
```

## Cambiare il tema (designer)

Modificare solo `css/theme.css`:

- `--bg`, `--bg-elevated`, `--text`, `--text-muted`, `--accent`, `--on-accent`, ecc.: colori del sito. Mantenere contrasto ≥ 4,5:1 tra testo e sfondo e tra `--on-accent` e `--accent`.
- `--font-display`, `--font-body`: font. Con font locali, aggiungere `@font-face` in theme.css con file nella cartella del sito; con Google Fonts aggiungere il `<link>` in index.html e allargare `style-src`/`font-src` nella CSP.
- `--card-*`: colori della card condivisibile (il canvas li legge a ogni disegno).

Nessun logo, immagine, poster o font ufficiale Marvel: tutto il materiale grafico deve essere originale.

## Dati e testi

- Tutto in `js/data.js`: aggiungere/modificare un oggetto in `TITLES`. `tier` è `essential` (lista ufficiale Marvel «Countdown to Avengers: Doomsday») o `useful`.
- `order` = ordine di uscita (è anche l'ordine di visione consigliato); `weight` (1-5) è un nostro giudizio editoriale su quanto il titolo serve a Doomsday; non viene da nessuna fonte ufficiale.
- I riassunti sono scritti con parole nostre, senza spoiler su Doomsday (contengono però gli spoiler dei titoli precedenti, e la pagina lo dice).
- Per aggiungere l'inglese: aggiungere la chiave `en` in `I18N` (js/i18n.js), i testi `text.en` in data.js e cambiare `LANG`. Poi `node tools/sync-i18n.mjs`.

## Test

```bash
node --test tests/*.test.mjs   # logica e allineamento i18n (Node 20+)
python3 tests/e2e.py           # end-to-end (serve: pip install playwright e Chrome/Chromium; il percorso è in tests/e2e.py)
```

Il test e2e verifica: 16+2 titoli, nessun overflow a 320px, piano rispetta le ore, riassunti, persistenza dopo il ricarico, download PNG 1080×1350 e 1080×1920 (dimensioni reali), Web Share (simulata), tastiera, reset, nessuna richiesta esterna né errori in console. Gli screenshot vanno in `/workspace/adventures-shots/` (o nella cartella passata come argomento).

Lighthouse (14 dicembre 2026, sito servito con python http.server): prestazioni, accessibilità, best practice e SEO 100 sia su mobile sia su desktop.

## Verifica dei dati

Titoli, anni e durate controllati il 14 dicembre 2026 su:
- Marvel.com «Countdown to Avengers: Doomsday», tramite https://marvelmoviesorder.com/what-to-watch-before-avengers-doomsday/
- Wikipedia (EN), pagina di ciascun film/serie.

Le durate dei film coincidono tra le due fonti. Le durate delle serie (Loki, 6 episodi a stagione) sono approssimate in 288 minuti (≈ 4 h 48) come da marvelmoviesorder.com; Wikipedia riporta solo il numero di episodi. La data del 18 dicembre è quella USA: in Italia può cambiare.

## Disclaimer

Sito fan non ufficiale, non affiliato né approvato da Marvel Studios o The Walt Disney Company (il disclaimer è nel footer).
