// node --test tests/
// SEO: pagine per lingua, meta, hreflang, Open Graph, JSON-LD, sitemap.xml, robots.txt (generati da tools/sync-i18n.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { I18N, LANGS } from "../js/i18n.js";
import { TITLES, titleName } from "../js/data.js";

const ORIGIN = "https://waitingfordoomsday.help";
const root = new URL("../", import.meta.url);
const read = (f) => readFileSync(new URL(f, root), "utf8");
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const meta = (html, attr, name) => { const m = html.match(new RegExp("<meta " + attr + '="' + name + '" content="([^"]*)">')); return m && unesc(m[1]); };
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

/** Dimensioni di un JPEG (marcatore SOF). */
function jpegSize(buf) {
  let i = 2;
  while (i < buf.length) {
    const marker = buf[i + 1], len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  return null;
}

const PAGES = [{ file: "index.html", code: "it", url: ORIGIN + "/", fixed: false }, ...LANGS.map((l) => ({ file: l.code + "/index.html", code: l.code, url: ORIGIN + "/" + l.code + "/", fixed: true }))];

for (const p of PAGES) {
  test("SEO " + p.file + ": titolo, descrizione, canonical, hreflang, Open Graph, Twitter", () => {
    const html = read(p.file), L = I18N[p.code], tag = LANGS.find((l) => l.code === p.code).tag;
    assert.equal(all(html, /<title>([^<]*)<\/title>/g).length, 1);
    assert.equal(unesc(html.match(/<title>([^<]*)<\/title>/)[1]), L.meta.title);
    assert.equal(meta(html, "name", "description"), L.meta.description);
    assert.deepEqual(all(html, /<link rel="canonical" href="([^"]+)">/g), [p.url]);
    const alts = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => [m[1], m[2]]));
    assert.deepEqual(alts, { ...Object.fromEntries(LANGS.map((l) => [l.tag, ORIGIN + "/" + l.code + "/"])), "x-default": ORIGIN + "/" });
    assert.equal(meta(html, "property", "og:url"), p.url);
    assert.equal(meta(html, "property", "og:title"), L.meta.title);
    assert.equal(meta(html, "name", "twitter:card"), "summary_large_image");
    const img = meta(html, "property", "og:image");
    assert.equal(img, ORIGIN + "/assets/og/og-" + p.code + ".jpg");
    assert.equal(meta(html, "name", "twitter:image"), img);
    assert.deepEqual(jpegSize(readFileSync(new URL(img.slice(ORIGIN.length + 1), root))), { w: 1200, h: 630 });
    if (p.fixed) assert.match(html, new RegExp('<html lang="' + tag + '" data-lang="' + p.code + '">'));
    else assert.match(html, /<html lang="it">/);
  });

  test("SEO " + p.file + ": JSON-LD con WebSite, WebPage e ItemList dei 18 titoli nella lingua", () => {
    const html = read(p.file);
    const blocks = all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
    assert.equal(blocks.length, 1);
    const graph = JSON.parse(blocks[0])["@graph"];
    assert.deepEqual(graph.map((x) => x["@type"]), ["WebSite", "WebPage", "ItemList"]);
    assert.equal(graph[1].url, p.url);
    const list = graph[2];
    assert.equal(list.numberOfItems, TITLES.length);
    const ordered = TITLES.slice().sort((a, b) => a.order - b.order);
    assert.deepEqual(list.itemListElement.map((x) => x.item.name), ordered.map((x) => titleName(x, p.code)));
    assert.deepEqual(list.itemListElement.map((x) => x.position), ordered.map((_, i) => i + 1));
  });

  test("HTML " + p.file + ": testo statico tradotto, un solo h1 in <main>, risorse locali esistenti", () => {
    const html = read(p.file), L = I18N[p.code];
    assert.equal(all(html, /<h1\b/g).length, 1);
    assert.ok(html.indexOf("<main") < html.indexOf("<h1") && html.indexOf("<h1") < html.indexOf("</main>"));
    assert.ok(html.includes(">" + L.hero.titleDoom.replace(/&/g, "&amp;") + "<"));
    const pressed = all(html, /data-lang="([a-z]+)"[^>]*aria-pressed="true"/g);
    assert.deepEqual(pressed, [p.code]);
    for (const ref of all(html, /\b(?:href|src)="((?:\.\.\/)?(?:css|js|fonts|assets)\/[^"]+)"/g)) {
      assert.ok(existsSync(new URL(ref, new URL(p.file, root))), p.file + ": manca " + ref);
    }
  });
}

test("sitemap.xml: tutte le pagine con le alternative hreflang; robots.txt la indica", () => {
  const xml = read("sitemap.xml");
  assert.deepEqual(all(xml, /<loc>([^<]+)<\/loc>/g), PAGES.map((p) => p.url));
  assert.equal(all(xml, /<xhtml:link rel="alternate"/g).length, PAGES.length * (LANGS.length + 1));
  assert.match(read("robots.txt"), /^Sitemap: https:\/\/waitingfordoomsday\.help\/sitemap\.xml$/m);
  assert.doesNotMatch(read("robots.txt"), /Disallow: \/\s*$/m);
});
