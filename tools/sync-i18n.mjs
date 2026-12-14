// Genera le parti statiche del sito a partire da js/i18n.js e js/data.js, cosi la pagina ha gia il testo al primo
// paint (niente salti di layout) e i motori di ricerca trovano una pagina per lingua.
//   index.html             testo statico in italiano + blocco SEO (pagina x-default: la lingua la sceglie js/boot.js)
//   <lingua>/index.html    una pagina per lingua (it, en, es, fr, de, pt), con lingua fissata dall'URL (data-lang)
//   sitemap.xml            tutte le pagine, con le alternative hreflang
// index.html e la sorgente: le pagine per lingua sono copie tradotte (percorsi con ../). Non modificarle a mano.
// Uso: node tools/sync-i18n.mjs        (scrive i file)
//      node tools/sync-i18n.mjs --check (esce con 1 se qualche file non e allineato)
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { t, setLang, LANGS, langTag } from "../js/i18n.js";
import { TITLES, META, titleName } from "../js/data.js";

const ORIGIN = "https://waitingfordoomsday.help";
const pageUrl = (code) => ORIGIN + "/" + (code ? code + "/" : "");
const OG_LOCALE = { it: "it_IT", en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE", pt: "pt_BR" };
const root = new URL("../", import.meta.url);

// Cache-busting: Cloudflare tiene CSS e JS in cache per ore, quindi un browser puo avere l'HTML nuovo con un
// js/i18n.js vecchio. Ogni riferimento a CSS/JS (nelle pagine e negli import tra moduli) porta ?v=<hash del contenuto
// di css/ e js/>: quando un file cambia cambia l'hash, quindi l'URL, e il browser lo riscarica. Stessa origine, quindi
// la CSP (script-src 'self'; style-src 'self') non cambia. L'hash ignora i ?v= gia scritti, cosi e stabile.
const ASSET_FILES = ["css", "js"].flatMap((d) => readdirSync(new URL(d + "/", root)).filter((f) => /\.(css|js)$/.test(f)).sort().map((f) => d + "/" + f));
const stripVersion = (s) => s.replace(/(\.(?:css|js))\?v=[0-9a-f]+/g, "$1");
const ASSET_VERSION = createHash("sha256").update(ASSET_FILES.map((f) => f + "\n" + stripVersion(readFileSync(new URL(f, root), "utf8"))).join("\n")).digest("hex").slice(0, 10);
/** Pagina HTML: ?v= su script, fogli di stile e modulepreload locali (anche con ../). */
function withAssetVersions(html) {
  return html.replace(/\b(href|src)="((?:\.\.\/)?(?:css|js)\/[^"]+?\.(?:css|js))(?:\?v=[0-9a-f]+)?"/g, '$1="$2?v=' + ASSET_VERSION + '"');
}
/** Modulo JS: ?v= sugli import statici e dinamici relativi. */
function withImportVersions(js) {
  return js.replace(/(\bfrom\s*|\bimport\s*\(\s*)(["'])(\.\.?\/[^"'?]+\.js)(?:\?v=[0-9a-f]+)?\2/g, '$1$2$3?v=' + ASSET_VERSION + '$2');
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const attr = (s) => esc(s).replace(/"/g, "&quot;").replace(/>/g, "&gt;");

function jsonLd(code, url) {
  const site = ORIGIN + "/";
  const items = TITLES.slice().sort((a, b) => a.order - b.order).map((x, i) => ({
    "@type": "ListItem", position: i + 1,
    item: x.type === "serie"
      ? (/\(season \d+\)$/i.test(x.title)
        ? { "@type": "TVSeason", name: titleName(x, code), datePublished: String(x.year), partOfSeries: { "@type": "TVSeries", name: x.title.replace(/\s*\(.*\)$/, "") } }
        : { "@type": "TVSeries", name: titleName(x, code), datePublished: String(x.year) })
      : { "@type": "Movie", name: titleName(x, code), datePublished: String(x.year), duration: "PT" + x.runtime + "M" },
  }));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": site + "#website", url: site, name: t("brand"), inLanguage: LANGS.map((l) => l.tag) },
      { "@type": "WebPage", "@id": url + "#webpage", url, name: t("meta.title"), description: t("meta.description"), inLanguage: langTag(),
        isPartOf: { "@id": site + "#website" }, primaryImageOfPage: ORIGIN + "/assets/og/og-" + code + ".jpg", mainEntity: { "@id": url + "#list" } },
      { "@type": "ItemList", "@id": url + "#list", name: t("list.label"), itemListOrder: "https://schema.org/ItemListOrderAscending", numberOfItems: items.length, itemListElement: items },
    ],
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Blocco SEO del <head>. code = lingua del testo; fixed = pagina con lingua nell'URL (false = la radice, x-default). */
function seoBlock(code, fixed) {
  setLang(code);
  const url = pageUrl(fixed ? code : "");
  const img = ORIGIN + "/assets/og/og-" + code + ".jpg";
  const lines = [
    "<title>" + esc(t("meta.title")) + "</title>",
    '<meta name="description" content="' + attr(t("meta.description")) + '">',
    '<link rel="canonical" href="' + url + '">',
    ...LANGS.map((l) => '<link rel="alternate" hreflang="' + l.tag + '" href="' + pageUrl(l.code) + '">'),
    '<link rel="alternate" hreflang="x-default" href="' + pageUrl("") + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="' + attr(t("brand")) + '">',
    '<meta property="og:title" content="' + attr(t("meta.title")) + '">',
    '<meta property="og:description" content="' + attr(t("meta.description")) + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:locale" content="' + OG_LOCALE[code] + '">',
    ...LANGS.filter((l) => l.code !== code).map((l) => '<meta property="og:locale:alternate" content="' + OG_LOCALE[l.code] + '">'),
    '<meta property="og:image" content="' + img + '">',
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="' + attr(t("meta.title")) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + attr(t("meta.title")) + '">',
    '<meta name="twitter:description" content="' + attr(t("meta.description")) + '">',
    '<meta name="twitter:image" content="' + img + '">',
    '<meta name="twitter:image:alt" content="' + attr(t("meta.title")) + '">',
    '<script type="application/ld+json">' + jsonLd(code, url) + "<\/script>",
  ];
  return "<!-- seo: generato da tools/sync-i18n.mjs -->\n  " + lines.join("\n  ") + "\n  <!-- /seo -->";
}


// Lista statica: le righe dei titoli sono gia nell'HTML, cosi il primo paint ha la lista completa e la sezione
// "Cosa ti sei perso" non salta quando parte js/main.js (che poi ricostruisce le righe identiche). Stesso markup di buildRow().
const CHECK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.6 4.6L19 7.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="square"></path></svg>';
function splitMin(min) { return { h: Math.floor(min / 60), m: Math.round(min % 60) }; }
function runtimeText(title) {
  const { h: hh, m } = splitMin(title.runtime);
  const series = title.type === "serie";
  const f = (k, v) => t(k).replace(/\{(\w+)\}/g, (_, n) => v[n]);
  if (hh && m) return f(series ? "runtime.series" : "runtime.film", { h: hh, m: String(m).padStart(2, "0") });
  if (hh) return f(series ? "runtime.seriesHours" : "runtime.filmHours", { h: hh });
  return f("runtime.filmMin", { m });
}
function staticList(code, prefix) {
  setLang(code);
  const rows = TITLES.slice().sort((a, b) => a.order - b.order).map((title, i) => {
    const nm = esc(titleName(title, code));
    const img = '<img class="row__img" src="' + prefix + 'assets/posters/sm/' + title.poster + '" srcset="' + prefix + 'assets/posters/sm/' + title.poster + ' 216w, ' + prefix + 'assets/posters/' + title.poster + ' 342w" sizes="4.5rem" width="216" height="324" alt="" loading="' + (i < 6 ? "eager" : "lazy") + '" decoding="async" draggable="false">';
    return '<li class="row" data-id="' + title.id + '" data-state="unseen"><button type="button" class="row__btn" aria-pressed="false"><span class="row__num" aria-hidden="true">' + (i + 1) + '</span><span class="row__poster" aria-hidden="true">' + img + '<span class="row__fallback">' + nm + '</span><span class="row__stamp">' + CHECK + '</span></span><span class="row__body"><span class="row__title">' + nm + '</span><span class="row__meta"><span>' + title.year + '</span><span class="row__dot" aria-hidden="true">·</span><span>' + esc(runtimeText(title)) + '</span></span></span><span class="row__status" aria-hidden="true"><span class="row__check">' + CHECK + '</span><span class="row__status-text">' + esc(t("row.toSee")) + '</span></span></button></li>';
  });
  return { list: '<ol class="list" id="list">\n          ' + rows.join("\n          ") + '\n        </ol>', count: t("list.count", { seen: 0, total: TITLES.length }) };
}
function withStaticList(html, code, prefix) {
  const { list, count } = staticList(code, prefix);
  return html
    .replace(/<ol class="list" id="list">(?:<\/ol>|[\s\S]*?<\/ol>)/, () => list)
    .replace(/(<p class="count" id="count" role="status">)[^<]*(<\/p>)/, (m, a, b) => a + esc(count) + b);
}

/** Testo statico (data-i18n), aria-label (data-i18n-aria) e blocco SEO nella lingua code. */
function translate(html, code, fixed) {
  setLang(code);
  return html
    .replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, _old, close) => open + esc(t(key)) + close)
    .replace(/<[a-z0-9]+\b[^>]*\bdata-i18n-aria="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/\baria-label="[^"]*"/, 'aria-label="' + attr(t(key)) + '"'))
    .replace(/(<button\b[^>]*\bid="download"[^>]*>)[^<]*(<\/button>)/, (m, open, close) => open + esc(t("ready.downloadSize", { w: 1080, h: 1350 })) + close)
    .replace(/<!-- seo:[\s\S]*?<!-- \/seo -->/, () => seoBlock(code, fixed));
}

/** Pagina per lingua: lingua fissata, pulsante della lingua premuto, percorsi relativi alla cartella superiore. */
function langPage(html, code) {
  return withStaticList(translate(html, code, true), code, "../")
    .replace(/<html lang="[^"]*"[^>]*>/, '<html lang="' + langTag() + '" data-lang="' + code + '">')
    .replace(/(<button\b[^>]*\bdata-lang="([a-z]+)"[^>]*\baria-pressed=")(true|false)"/g, (m, pre, c) => pre + (c === code) + '"')
    .replace(/\b(href|src)="(css|js|fonts|assets)\//g, '$1="../$2/');
}

function sitemap() {
  const alts = LANGS.map((l) => '    <xhtml:link rel="alternate" hreflang="' + l.tag + '" href="' + pageUrl(l.code) + '"/>').join("\n")
    + '\n    <xhtml:link rel="alternate" hreflang="x-default" href="' + pageUrl("") + '"/>';
  const urls = ["", ...LANGS.map((l) => l.code)].map((c) => "  <url>\n    <loc>" + pageUrl(c) + "</loc>\n    <lastmod>" + META.lastVerified + "</lastmod>\n" + alts + "\n  </url>");
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls.join("\n") + "\n</urlset>\n";
}

const src = readFileSync(new URL("index.html", root), "utf8");
const index = withAssetVersions(withStaticList(translate(src, "it", false), "it", ""));
const outputs = [["index.html", index], ...LANGS.map((l) => [l.code + "/index.html", langPage(index, l.code)]), ["sitemap.xml", sitemap()],
  ...ASSET_FILES.filter((f) => f.startsWith("js/")).map((f) => [f, withImportVersions(readFileSync(new URL(f, root), "utf8"))])];
setLang("it");

const stale = outputs.filter(([f, s]) => { const u = new URL(f, root); return !existsSync(u) || readFileSync(u, "utf8") !== s; }).map(([f]) => f);
if (process.argv.includes("--check")) {
  if (stale.length) { console.error("non allineati a js/i18n.js: " + stale.join(", ") + ". Esegui node tools/sync-i18n.mjs"); process.exit(1); }
  console.log("index.html, pagine per lingua, sitemap e versioni ?v= dei moduli: tutto allineato");
} else {
  for (const [f, s] of outputs) { const u = new URL(f, root); mkdirSync(new URL(".", u), { recursive: true }); writeFileSync(u, s); }
  console.log(stale.length ? "aggiornati: " + stale.join(", ") : "gia allineato");
}
