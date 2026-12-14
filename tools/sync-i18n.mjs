// Genera le parti statiche del sito a partire da js/i18n.js e js/data.js, cosi la pagina ha gia il testo al primo
// paint (niente salti di layout) e i motori di ricerca trovano una pagina per lingua.
//   index.html             testo statico in italiano + blocco SEO (pagina x-default: la lingua la sceglie js/boot.js)
//   <lingua>/index.html    una pagina per lingua (it, en, es, fr, de, pt), con lingua fissata dall'URL (data-lang)
//   sitemap.xml            tutte le pagine, con le alternative hreflang
// index.html e la sorgente: le pagine per lingua sono copie tradotte (percorsi con ../). Non modificarle a mano.
// Uso: node tools/sync-i18n.mjs        (scrive i file)
//      node tools/sync-i18n.mjs --check (esce con 1 se qualche file non e allineato)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { t, setLang, LANGS, langTag } from "../js/i18n.js";
import { TITLES, META, titleName } from "../js/data.js";

const ORIGIN = "https://waitingfordoomsday.help";
const pageUrl = (code) => ORIGIN + "/" + (code ? code + "/" : "");
const OG_LOCALE = { it: "it_IT", en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE", pt: "pt_BR" };
const root = new URL("../", import.meta.url);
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
  return translate(html, code, true)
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
const index = translate(src, "it", false);
const outputs = [["index.html", index], ...LANGS.map((l) => [l.code + "/index.html", langPage(index, l.code)]), ["sitemap.xml", sitemap()]];
setLang("it");

const stale = outputs.filter(([f, s]) => { const u = new URL(f, root); return !existsSync(u) || readFileSync(u, "utf8") !== s; }).map(([f]) => f);
if (process.argv.includes("--check")) {
  if (stale.length) { console.error("non allineati a js/i18n.js: " + stale.join(", ") + ". Esegui node tools/sync-i18n.mjs"); process.exit(1); }
  console.log("index.html, pagine per lingua e sitemap: tutto allineato");
} else {
  for (const [f, s] of outputs) { const u = new URL(f, root); mkdirSync(new URL(".", u), { recursive: true }); writeFileSync(u, s); }
  console.log(stale.length ? "aggiornati: " + stale.join(", ") : "gia allineato");
}
