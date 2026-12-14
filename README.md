# Pronto per Doomsday (sito fan non ufficiale)

Pagina statica, **mobile first**, per prepararsi a *Avengers: Doomsday* (in sala dal 18 dicembre 2026 negli USA). Disponibile in italiano (predefinito), inglese, spagnolo, francese, tedesco e portoghese (Brasile).

Una lista semplice di tutti i 19 film e serie, in ordine di visione, ognuno con locandina, titolo, anno e durata. Si tocca una riga per segnarla come vista. La percentuale in alto è il progresso semplice (titoli visti su 19). L'intestazione fissa in alto dice a parole quante ore mancano da guardare, cioè la somma delle durate di tutti i titoli non visti (per le serie la durata totale della stagione), per esempio «Ti mancano 27 ore e 30 min», e contiene il pulsante Condividi. In fondo, la sezione «Cosa ti sei perso» riassume in 2-3 frasi ogni titolo non ancora visto, in ordine, e si aggiorna subito; quando hai visto tutto mostra «Sei pronto per Doomsday!». Condividi apre un foglio con anteprima e tre formati (Post 1080×1350, Story 1080×1920, Badge 1080×1080 trasparente).

Nessun framework, nessuna build, nessuna dipendenza a runtime: HTML + CSS + moduli JavaScript. Nessuna richiesta esterna (CSP `default-src 'self'`, nessuno stile inline).

## Avvio in locale

```bash
cd waitingfordoomsday
python3 -m http.server 8000     # poi http://localhost:8000
```

Serve un server HTTP (i moduli ES non funzionano da `file://`). Per metterlo online basta copiare la cartella su un hosting statico.

## Struttura

```
index.html              pagina (CSP via <meta>; il testo statico è allineato a i18n.js); è la sorgente delle pagine per lingua
it/ en/ es/ fr/ de/ pt/ pagine per lingua generate da tools/sync-i18n.mjs (non modificarle a mano)
sitemap.xml robots.txt  sitemap (generata) con le alternative hreflang; robots.txt la indica
assets/og/              anteprime per i social 1200×630, una per lingua (tools/og.py)
css/tokens.css          token del designer (palette, font, texture, movimento)
css/theme.css           alias dei token + variabili --card-* lette dalla card
css/style.css           layout mobile first e componenti
fonts/                  woff2 self-hosted (Cinzel, Source Sans 3, Big Shoulders Display)
assets/posters/         19 locandine WebP 342×513 + manifest.json (titolo → pagina e immagine di origine); sm/ = versioni 216×324 per la lista (tools/posters-sm.py)
js/boot.js              script bloccante: sceglie la lingua prima del primo paint
js/main.js              interfaccia: lista, ore mancanti nell'intestazione, «Cosa ti sei perso», foglio di condivisione
js/plan.js              logica pura: progresso, minuti mancanti, titoli non visti (testata)
js/card.js              card su canvas: post, story, badge trasparente (legge i colori da theme.css)
js/data.js              titoli, anni, durate, riassunti per lingua, titoli ufficiali localizzati
js/i18n.js              tutte le stringhe per lingua (it, en, es, fr, de, pt) + LANGS, setLang, t
js/storage.js           localStorage: waitingfordoomsday:v1 (titoli visti) e waitingfordoomsday:lang
tools/sync-i18n.mjs     riscrive da i18n.js e data.js il testo statico e il blocco SEO di index.html, le pagine per lingua e sitemap.xml
tools/og.py             genera assets/og/og-<lingua>.jpg (Playwright)
tools/shots.py          genera gli screenshot a 390px
tests/*.test.mjs        test unitari (node --test): dati, durate, progresso, ore mancanti, locandine, i18n, scelta lingua
tests/e2e.py            end-to-end con Playwright (Chrome)
```

## Lingue

- Scelta: lingua salvata (`waitingfordoomsday:lang`) > prima lingua supportata di `navigator.languages` > inglese. L'italiano solo se è la prima supportata. `<html lang>` viene aggiornato (portoghese → `pt-BR`).
- URL: `/` sceglie la lingua come sopra (pagina `x-default`); `/it/`, `/en/`, `/es/`, `/fr/`, `/de/`, `/pt/` hanno la lingua fissata dall'URL (`data-lang` su `<html>`) e il testo già tradotto nell'HTML, così i motori di ricerca indicizzano ogni lingua. Su queste pagine i pulsanti lingua aprono la pagina della lingua scelta (e la salvano). Ogni pagina ha titolo, descrizione, canonical, hreflang, Open Graph/Twitter e JSON-LD (WebSite, WebPage, ItemList dei titoli): lo verifica `tests/seo.test.mjs`.
- Per aggiungere o correggere un testo: `js/i18n.js` (stesse chiavi in tutte le lingue, i segnaposto `{n}` devono coincidere: lo verifica `tests/i18n.test.mjs`), poi `node tools/sync-i18n.mjs` (e `python3 tools/og.py` se cambiano titolo, marchio o etichetta della lista). `tests/i18n-sync.test.mjs` fallisce se i file generati non sono allineati.
- Riassunti: `text.<lingua>.recap` in `js/data.js` (2-3 frasi, massimo 240 caratteri). Titoli localizzati: campo `names`, con ripiego sul titolo inglese.

## Dati salvati

Solo in `localStorage`, su questo dispositivo: `waitingfordoomsday:v1` (titoli visti, `{"seen": [id, ...]}`) e `waitingfordoomsday:lang` (lingua scelta). Fino al 14 dicembre 2026 le chiavi erano `adventures:v1` e `adventures:lang`: `js/boot.js` le migra una volta sola al primo caricamento (copia nella chiave nuova solo se questa è vuota e il dato vecchio è valido, poi cancella la vecchia; se lo storage non è disponibile o è pieno riprova la volta dopo). Test: `tests/storage.test.mjs`.

## Durate

Verificate il 14 dicembre 2026 su Wikipedia in inglese: il campo «Running time» della pagina di ogni film coincide con i valori usati. Per Loki si somma la durata di ogni episodio, presa dalla pagina dell'episodio: stagione 1 = 52+54+42+48+49+46 = 291 min; stagione 2 = 47+51+55+50+46+58 = 307 min. Totale dei 19 titoli: 3229 min (53 h 49 min). VisionQuest: somma degli 8 episodi su TMDB, 56+48+54+51+48+57+65+72 = 451 min.

## Locandine

Scaricate da TMDB (themoviedb.org) a 342 px e salvate come WebP in `assets/posters/`; `manifest.json` riporta per ogni titolo la pagina TMDB e l'URL dell'immagine. Nessun hotlink. Le locandine appartengono ai rispettivi proprietari (lo dice il footer).

## Test

```bash
node --test tests/*.test.mjs    # logica, dati, durate, locandine, i18n, scelta lingua (Node 20+)
python3 tests/e2e.py            # end-to-end (serve playwright, Pillow e Chrome)
python3 tools/shots.py          # screenshot in /workspace/waitingfordoomsday-shots
```

## Disclaimer

Sito fan non ufficiale, non affiliato né approvato da Marvel Studios o The Walt Disney Company. Le locandine appartengono ai rispettivi proprietari.
