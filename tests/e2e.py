"""Test end-to-end (Playwright, Chrome). Mobile first: telefono 390x844 e larghezze 320/360.
Uso: python3 tests/e2e.py
"""
import base64, functools, http.server, io, json, os, socketserver, sys, tempfile, threading
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
DATA = json.loads(__import__("subprocess").run(["node", "-e", "import('./js/data.js').then(m=>console.log(JSON.stringify(m.TITLES.map(t=>({id:t.id,runtime:t.runtime,order:t.order})))))"], cwd=ROOT, capture_output=True, text=True).stdout)
DATA.sort(key=lambda t: t["order"])
IDS = [t["id"] for t in DATA]
RT = {t["id"]: t["runtime"] for t in DATA}
TOTAL = sum(RT.values())

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/" % srv.server_address[1]

results = []
def check(name, cond, extra=""):
    results.append((bool(cond), name))
    print(("PASS " if cond else "FAIL ") + name + ((" -> " + str(extra)) if (extra != "" and not cond) else ""))

def hm(minutes):
    return minutes // 60, minutes % 60

def new_page(b, locale="it-IT", w=390, h=844, reduced=True, init=None, langs=None, seen=None, lang=None, path=""):
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=True, has_touch=True, locale=locale,
                        reduced_motion="reduce" if reduced else "no-preference", accept_downloads=True)
    if langs: ctx.add_init_script("Object.defineProperty(navigator,'languages',{get:()=>%s})" % langs)
    if seen is not None: ctx.add_init_script("if(!localStorage.getItem('waitingfordoomsday:v1')) localStorage.setItem('waitingfordoomsday:v1', %s)" % json.dumps(json.dumps({"seen": seen})))
    if lang: ctx.add_init_script("localStorage.setItem('waitingfordoomsday:lang', %s)" % json.dumps(lang))
    if init: ctx.add_init_script(init)
    pg = ctx.new_page()
    pg.problems = []
    pg.hosts = set()
    pg.on("console", lambda m: pg.problems.append(m.text) if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: pg.problems.append("PAGEERR " + str(e)))
    pg.on("request", lambda r: pg.hosts.add(r.url.split("/")[2]) if r.url.startswith("http") else None)
    pg.goto(URL + path)
    pg.wait_for_selector("#list .row")
    pg.wait_for_timeout(250)
    return pg

def pct(pg): return int(pg.inner_text("#hero-pct"))
def seen_ids(pg): return pg.evaluate("[...document.querySelectorAll('#list .row[data-state=seen]')].map(e=>e.dataset.id)")
def tap(pg, i): pg.locator("#list .row__btn").nth(i).click()
def dock(pg): return " ".join(pg.inner_text("#dock-left").split())
def missed_ids(pg): return pg.evaluate("[...document.querySelectorAll('#missed-list .miss')].map(e=>e.dataset.id)")

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"]) if CHROME else p.chromium.launch(args=["--no-sandbox"])

    # ---------- layout mobile ----------
    for w in (320, 360, 390):
        pg = new_page(b, w=w, h=700)
        check("%dpx: nessun scroll orizzontale" % w, pg.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        small = pg.evaluate("""() => [...document.querySelectorAll('button, .langbar__btn')].filter(e => e.offsetParent !== null)
            .map(e => { const r = e.getBoundingClientRect(); return [e.id || e.className || e.tagName, Math.round(r.width), Math.round(r.height)]; })
            .filter(x => x[1] > 0 && (x[1] < 44 || x[2] < 44))""")
        check("%dpx: tutti i bersagli toccabili >= 44px" % w, not small, small)
        hb = pg.evaluate("(() => { const hd = document.querySelector('.site-head'); const r = hd.getBoundingClientRect(); const s = document.getElementById('open-share').getBoundingClientRect(); const t = document.querySelector('.headbar__time'); return [getComputedStyle(hd).position, Math.round(r.top), document.getElementById('dock').closest('header') !== null, s.top >= r.top && s.bottom <= r.bottom && s.width > 0, s.height >= 44, !document.querySelector('.dock'), getComputedStyle(document.body).paddingBottom, t ? t.scrollWidth <= t.clientWidth + 1 && t.getBoundingClientRect().height < parseFloat(getComputedStyle(t).fontSize) * 1.6 : true] })()")
        check("%dpx: intestazione sticky in alto con ore mancanti e Condividi" % w, hb[0] == "sticky" and hb[1] == 0 and hb[2] and hb[3] and hb[4], hb)
        check("%dpx: nessuna barra in basso e nessun padding inferiore" % w, hb[5] and hb[6] in ("0px", ""), hb)
        check("%dpx: il tempo sta su una riga" % w, hb[7], hb)
        check("%dpx: la barra dice a parole quanto manca" % w, dock(pg).lower().startswith("ti mancano") and "ore" in dock(pg), dock(pg))
        pg.context.close()

    for lang in ("de", "fr", "es", "pt", "en"):
        pg = new_page(b, w=320, h=700, lang=lang, seen=["xmen"])
        ok = pg.evaluate("(() => { const t = document.querySelector('.headbar__time'); return t.scrollWidth <= t.clientWidth + 1 && t.getBoundingClientRect().height < parseFloat(getComputedStyle(t).fontSize) * 1.6 && document.documentElement.scrollWidth <= innerWidth; })()")
        check("320px %s: il tempo nell'intestazione sta su una riga, nessun overflow" % lang, ok, pg.inner_text("#dock-left"))
        pg.context.close()
    pg = new_page(b, w=320, h=700, lang="de", seen=["xmen", "x2", "firstavenger", "avengers", "civilwar", "infinitywar", "endgame", "loki1", "shangchi", "nwh", "dsmm", "wakandaforever", "loki2", "dw", "bnw", "thunderbolts", "ff", "bnd", "visionquest"])
    check("320px de: 'Hai visto tutto' sta nell'intestazione senza overflow", pg.evaluate("document.documentElement.scrollWidth <= innerWidth") and pg.evaluate("(() => { const e = document.querySelector('.headbar__done'); const r = e.getBoundingClientRect(); return r.right <= document.getElementById('open-share').getBoundingClientRect().left && r.bottom <= document.querySelector('.site-head').getBoundingClientRect().bottom + 1 })()"), pg.inner_text("#dock-left"))
    pg.context.close()

    # ---------- lista ----------
    pg = new_page(b)
    check("lingua italiana da it-IT", pg.evaluate("document.documentElement.lang") == "it" and "doomsday" in pg.inner_text("h1").lower())
    check("lista di tutti i 19 titoli, in ordine di visione", pg.evaluate("[...document.querySelectorAll('#list .row')].map(e=>e.dataset.id)") == IDS)
    check("ogni riga ha locandina, titolo, anno e durata", pg.evaluate("""[...document.querySelectorAll('#list .row')].every(r => r.querySelector('.row__img') && r.querySelector('.row__title').textContent.trim() && /\\d{4}/.test(r.querySelector('.row__meta').textContent) && /(h|min)/.test(r.querySelector('.row__meta').textContent))"""))
    check("durata delle serie indicata come totale della stagione", "Serie" in pg.inner_text("#list .row[data-id=loki1] .row__meta") and "4 h 51" in pg.inner_text("#list .row[data-id=loki1] .row__meta"), pg.inner_text("#list .row[data-id=loki1] .row__meta"))
    check("nessuno slider, nessun piano, nessuna numerazione di piano, nessun pulsante i", pg.evaluate("!document.querySelector('input[type=range]') && !document.querySelector('.poster__info, #recap, .finale') && !document.querySelector('[data-plan]')"))
    check("nessuna distinzione essenziale/utile nella pagina", "ssenzial" not in pg.inner_text("body") and "tile" not in pg.inner_text("#list"))
    for y in range(0, 9000, 600):
        pg.evaluate("(y) => window.scrollTo(0, y)", y); pg.wait_for_timeout(120)
    pg.wait_for_timeout(600)
    pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(300)
    check("tutte le locandine caricate", pg.evaluate("[...document.querySelectorAll('.row__img')].every(i => i.complete && i.naturalWidth > 0)"))
    check("nessun host esterno", pg.hosts == {URL.split('/')[2]}, pg.hosts)
    check("nessun errore/avviso in console (CSP inclusa)", not pg.problems, pg.problems)
    check("tutti i pulsanti hanno un nome accessibile", pg.evaluate("[...document.querySelectorAll('button')].filter(b => !(b.getAttribute('aria-label') || b.textContent.trim())).length") == 0)
    check("lingue: il nome accessibile comincia con il codice visibile (IT Italiano, ...)", pg.evaluate("[...document.querySelectorAll('.langbar__btn')].every(b => !b.hasAttribute('aria-label') && b.textContent.startsWith(b.dataset.lang.toUpperCase() + ' ') && b.querySelector('.sr-only').textContent.trim().length > 3)"))
    check("un solo h1, dentro <main>; titoli senza salti", pg.evaluate("document.querySelectorAll('h1').length === 1 && !!document.querySelector('main h1')") and pg.evaluate("(() => { let prev = 0; for (const h of document.querySelectorAll('h1,h2,h3,h4')) { if (h.closest('[hidden]')) continue; const n = +h.tagName[1]; if (n > prev + 1) return false; prev = n; } return true })()"))
    ratios = pg.evaluate("[...document.querySelectorAll('#missed-list .miss__img')].map(i => { const r = i.getBoundingClientRect(); return Math.round(r.height / r.width * 100) / 100 })")
    check("'Cosa ti sei perso': locandine in proporzione 2:3 (non stirate)", ratios and all(abs(x - 1.5) < 0.05 for x in ratios), ratios[:3])

    pg.evaluate("window.scrollTo(0, 1500)"); pg.wait_for_timeout(300)
    check("scorrendo, l'intestazione resta in alto con Condividi", pg.evaluate("Math.round(document.querySelector('.site-head').getBoundingClientRect().top)") == 0 and pg.locator("#open-share").is_visible() and pg.evaluate("document.querySelector('.hud') === null"))
    pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(200)

    # ---------- segnare visto ----------
    h, m = hm(TOTAL)
    check("all'inizio 0%%, barra con il totale (%d h %d min)" % (h, m), pct(pg) == 0 and dock(pg).lower() == "ti mancano %d ore e %d min" % (h, m), (pct(pg), dock(pg)))
    tap(pg, 0)
    row = pg.locator("#list .row").first
    check("tocco = visto (aria-pressed, stato, etichetta Visto)", pg.locator("#list .row__btn").first.get_attribute("aria-pressed") == "true" and row.get_attribute("data-state") == "seen" and "visto" in row.inner_text().lower())
    check("progresso semplice: 1/19 = 5%", pct(pg) == 5, pct(pg))
    h, m = hm(TOTAL - RT["xmen"])
    check("la barra scala la durata del titolo visto", dock(pg).lower() == "ti mancano %d ore e %d min" % (h, m), dock(pg))
    check("stato salvato in localStorage", "xmen" in pg.evaluate("JSON.parse(localStorage.getItem('waitingfordoomsday:v1')).seen"))
    pg.reload(); pg.wait_for_selector("#list .row"); pg.wait_for_timeout(200)
    check("dopo il ricaricamento il visto resta", seen_ids(pg) == ["xmen"])
    tap(pg, 0)
    check("secondo tocco = non visto", pct(pg) == 0 and not seen_ids(pg))
    pg.locator("#list .row__btn").nth(1).focus()
    pg.keyboard.press("Enter")
    check("tastiera: Invio segna visto", seen_ids(pg) == ["x2"])
    pg.keyboard.press("Space")
    check("tastiera: Spazio toglie il visto", seen_ids(pg) == [])

    # ---------- cosa ti sei perso ----------
    check("all'inizio 'Cosa ti sei perso' elenca tutti i 19 titoli in ordine", missed_ids(pg) == IDS and pg.inner_text("#missed-h").lower() == "cosa ti sei perso")
    tap(pg, 0); tap(pg, 3)
    check("si aggiorna subito: spariscono i titoli visti", missed_ids(pg) == [i for i in IDS if i not in ("xmen", "avengers")], missed_ids(pg))
    check("ogni voce ha un riassunto di 2-3 frasi", pg.evaluate("""[...document.querySelectorAll('#missed-list .miss__text')].every(e => { const n = e.textContent.trim().split(/(?<=[.!?])\\s+/).length; return n >= 2 && n <= 3 && e.textContent.length <= 240 })"""))
    tap(pg, 0); tap(pg, 3)
    for i in range(len(IDS)): tap(pg, i)
    pg.wait_for_timeout(200)
    check("tutto visto: 100%", pct(pg) == 100, pct(pg))
    check("tutto visto: la barra dice che hai visto tutto", "hai visto tutto" in dock(pg).lower(), dock(pg))
    check("tutto visto: messaggio 'Sei pronto per Doomsday!' al posto dei riassunti", pg.locator("#missed-ready").is_visible() and not missed_ids(pg) and "pronto" in pg.inner_text("#missed-ready").lower())
    pg.on("dialog", lambda d: d.accept())
    pg.click("#reset"); pg.wait_for_timeout(200)
    check("Azzera riporta tutto a non visto", pct(pg) == 0 and not seen_ids(pg) and len(missed_ids(pg)) == len(IDS))

    # ---------- condivisione ----------
    check("Condividi visibile nell'intestazione anche a 0%", pg.locator("#open-share").is_visible())
    pg.click("#open-share")
    pg.wait_for_selector("#sheet.is-open")
    pg.wait_for_function("() => document.getElementById('card').dataset.percent !== undefined", timeout=15000)
    check("sheet aperto come dialogo, sfondo inerte", pg.get_attribute("#sheet .sheet__panel", "role") == "dialog" and pg.evaluate("document.querySelector('.site-head').inert"))
    dl = tempfile.mkdtemp()
    for fmt, (w, h) in {"post": (1080, 1350), "story": (1080, 1920), "badge": (1080, 1080)}.items():
        pg.locator("input[value=%s]" % fmt).check()
        pg.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=fmt, timeout=15000)
        pg.wait_for_timeout(150)
        with pg.expect_download() as d:
            pg.click("#download")
        path = os.path.join(dl, fmt + ".png")
        d.value.save_as(path)
        im = Image.open(path)
        check("%s: PNG scaricato %dx%d" % (fmt, w, h), im.format == "PNG" and im.size == (w, h), im.size)
        a = im.convert("RGBA")
        if fmt == "badge":
            corners = [a.getpixel(xy)[3] for xy in ((0, 0), (1079, 0), (0, 1079), (1079, 1079), (20, 540), (1060, 540))]
            check("badge: PNG trasparente agli angoli e opaco al centro", im.mode == "RGBA" and all(c == 0 for c in corners) and a.getpixel((540, 450))[3] == 255, corners)
    pg.keyboard.press("Escape"); pg.wait_for_timeout(100)
    check("Esc chiude il sheet, il fuoco torna su Condividi", pg.evaluate("document.activeElement.id") == "open-share" and not pg.locator("#sheet").is_visible())
    check("senza Web Share resta solo Scarica", pg.evaluate("document.getElementById('share').hidden"))
    pg.context.close()

    init = """
      window.__shared = null;
      navigator.canShare = (d) => !!(d && d.files && d.files.length);
      navigator.share = async (d) => { window.__shared = { files: (d.files || []).map(f => [f.name, f.type, f.size]), text: d.text }; };
    """
    ps = new_page(b, init=init)
    ps.click("#open-share"); ps.wait_for_selector("#sheet.is-open")
    ps.wait_for_function("() => document.getElementById('card').dataset.percent !== undefined", timeout=15000)
    for fmt in ("post", "story", "badge"):
        ps.locator("input[value=%s]" % fmt).check()
        ps.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=fmt, timeout=15000)
        ps.evaluate("window.__shared = null")
        ps.click("#share")
        ps.wait_for_function("() => window.__shared !== null", timeout=15000)
        sh = ps.evaluate("window.__shared")
        check("share %s: file PNG condiviso" % fmt, len(sh["files"]) == 1 and sh["files"][0][1] == "image/png" and sh["files"][0][2] > 2000, sh)
    ps.context.close()

    # ---------- completamento con coriandoli ----------
    pf = new_page(b, reduced=False)
    for i in range(len(IDS)):
        tap(pf, i); pf.wait_for_timeout(30)
    pf.wait_for_timeout(300)
    check("tutti visti: coriandoli", pf.locator("#confetti i").count() > 10)
    pf.context.close()

    # ---------- lingue ----------
    for locale, langs, code in (("de-DE", "['de-DE','en']", "de"), ("en-GB", "['en-GB']", "en"), ("es-ES", "['es-ES']", "es"), ("fr-FR", "['fr-FR']", "fr"), ("pt-BR", "['pt-BR']", "pt-BR"), ("ja-JP", "['ja-JP']", "en")):
        pl = new_page(b, locale=locale, langs=langs)
        check("auto-rilevamento %s -> html lang=%s" % (locale, code), pl.evaluate("document.documentElement.lang") == code)
        pl.context.close()
    seen7 = ["xmen", "x2", "avengers", "endgame", "loki1", "nwh", "dw"]
    expect = {"it": ("Cosa ti sei perso", "Ti mancano", "ore"), "en": ("What you missed", "You still need", "hours"), "es": ("Lo que te has perdido", "Te faltan", "horas"),
              "fr": ("Ce que tu as manqué", "Il te reste", "heures"), "de": ("Was du verpasst hast", "Dir fehlen noch", "Stunden"), "pt": ("O que você perdeu", "Faltam", "horas")}
    left = TOTAL - sum(RT[i] for i in seen7)
    hh, mm = hm(left)
    pl = new_page(b, seen=seen7)
    for code in ("it", "en", "es", "fr", "de", "pt"):
        if code != "it":
            pl.click(".langbar__btn[data-lang=%s]" % code); pl.wait_for_timeout(150)
        title, lead, hours = expect[code]
        check("%s: sezione '%s' tradotta" % (code, title), pl.inner_text("#missed-h").lower() == title.lower(), pl.inner_text("#missed-h"))
        d = dock(pl)
        check("%s: barra '%s %d ... %d'" % (code, lead, hh, mm), d.lower().startswith(lead.lower()) and str(hh) in d and str(mm) in d and hours in d, d)
        check("%s: riassunti nella lingua (%d voci)" % (code, 12), len(missed_ids(pl)) == 12)
        pl.click("#open-share"); pl.wait_for_selector("#sheet.is-open")
        for fmt in ("post", "story", "badge"):
            pl.locator("input[value=%s]" % fmt).check()
            pl.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=fmt, timeout=15000)
            pl.wait_for_timeout(150)
            data = pl.evaluate("document.getElementById('card').toDataURL('image/png').split(',')[1]")
            im = Image.open(io.BytesIO(base64.b64decode(data))).convert("RGBA")
            w, h = im.size
            if fmt == "badge":
                alpha = im.getchannel("A")
                strips = [alpha.crop((0, 0, 40, h)).getextrema()[1], alpha.crop((w - 40, 0, w, h)).getextrema()[1]]
                check("%s/badge: bordi trasparenti" % code, max(strips) == 0, strips)
            else:
                lum = im.convert("L")
                mx = max(lum.crop((0, 60, 50, h - 60)).getextrema()[1], lum.crop((w - 50, 60, w, h - 60)).getextrema()[1])
                check("%s/%s: nessun testo oltre i margini laterali (50px)" % (code, fmt), mx < 80, mx)
            if code in ("en", "de") and fmt == "story":
                im.save("/tmp/r4-card-%s-%s.png" % (code, fmt))
        pl.keyboard.press("Escape"); pl.wait_for_timeout(100)
    check("card EN e DE diverse (testo tradotto)", Image.open("/tmp/r4-card-en-story.png").tobytes() != Image.open("/tmp/r4-card-de-story.png").tobytes())
    pl.context.close()

    # ---------- migrazione delle vecchie chiavi (adventures:*) ----------
    legacy = "if(!sessionStorage.getItem('m')){sessionStorage.setItem('m','1');localStorage.setItem('adventures:v1',%s);localStorage.setItem('adventures:lang','de')}" % json.dumps(json.dumps({"seen": ["xmen", "x2"]}))
    pm = new_page(b, init=legacy)
    keys = pm.evaluate("[localStorage.getItem('adventures:v1'), localStorage.getItem('adventures:lang'), localStorage.getItem('waitingfordoomsday:lang')]")
    check("migrazione: i visti salvati con la chiave vecchia restano", seen_ids(pm) == ["xmen", "x2"], seen_ids(pm))
    check("migrazione: lingua migrata (de) e chiavi vecchie cancellate", pm.evaluate("document.documentElement.lang") == "de" and keys == [None, None, "de"], keys)
    pm.reload(); pm.wait_for_selector("#list .row"); pm.wait_for_timeout(200)
    check("migrazione: dopo il ricaricamento i dati restano", seen_ids(pm) == ["xmen", "x2"])
    pm.context.close()

    # ---------- pagine per lingua (/de/, /fr/, ...) ----------
    pd = new_page(b, locale="it-IT", path="de/", init="if(!sessionStorage.getItem('l')){sessionStorage.setItem('l','1');localStorage.setItem('waitingfordoomsday:lang','fr')}")
    check("/de/: lingua fissata dall'URL (vince sulla scelta salvata e sul browser)", pd.evaluate("document.documentElement.lang") == "de" and "lang-pending" not in pd.evaluate("document.documentElement.className"))
    check("/de/: testi, titolo e lista in tedesco", pd.inner_text("#missed-h").lower() == "was du verpasst hast" and pd.title().startswith("Bereit") and len(seen_ids(pd)) == 0 and pd.locator("#list .row").count() == len(IDS))
    pd.evaluate("window.scrollTo(0, document.body.scrollHeight)"); pd.wait_for_timeout(400); pd.evaluate("window.scrollTo(0, 0)")
    pd.wait_for_function("[...document.querySelectorAll('.row__img')].slice(0, 6).every(i => i.complete && i.naturalWidth > 0)", timeout=10000)
    check("/de/: locandine caricate con i percorsi relativi", pd.evaluate("[...document.querySelectorAll('.row__img')].slice(0, 6).every(i => i.naturalWidth > 0)"))
    tap(pd, 0)
    check("/de/: lo stato visto e lo stesso del resto del sito", "xmen" in pd.evaluate("JSON.parse(localStorage.getItem('waitingfordoomsday:v1')).seen"))
    with pd.expect_navigation():
        pd.click(".langbar__btn[data-lang=es]")
    pd.wait_for_selector("#list .row")
    check("/de/ -> ES apre /es/ e salva la lingua", pd.url.endswith("/es/") and pd.evaluate("document.documentElement.lang") == "es" and pd.evaluate("localStorage.getItem('waitingfordoomsday:lang')") == "es" and seen_ids(pd)[:1] == ["xmen"], [pd.url, pd.evaluate("document.documentElement.lang"), pd.evaluate("localStorage.getItem('waitingfordoomsday:lang')"), seen_ids(pd)])
    check("pagine per lingua: nessun errore in console", not pd.problems, pd.problems)
    pd.context.close()

    # ---------- credito nel footer: "Made by Francesco Barbera" -> LinkedIn, in inglese su tutte le pagine ----------
    CREDIT = """() => { const a = document.querySelector('#footer .footer-credit a'); if (!a) return null; const p = a.parentElement; const r = a.getBoundingClientRect();
        return { text: p.textContent.trim(), link: a.textContent.trim(), href: a.getAttribute('href'), rel: a.getAttribute('rel'), target: a.getAttribute('target'),
                 tag: a.tagName, disclaimerNearby: /Fan project, not affiliated/.test(document.getElementById('footer').textContent),
                 visible: r.width > 0 && r.height > 0, linkedinEmbeds: document.querySelectorAll('iframe, script[src*="linkedin"], link[href*="linkedin"], img[src*="linkedin"]').length,
                 inCards: /Made by/.test(document.getElementById('sheet').textContent) }; }"""
    for path in ("", "it/", "en/", "es/", "fr/", "de/", "pt/"):
        pc = new_page(b, path=path)
        c = pc.evaluate(CREDIT)
        ok = c is not None and c["text"] == "Made by Francesco Barbera" and c["link"] == "Francesco Barbera" and c["href"] == "https://www.linkedin.com/in/francescobarbera/" \
            and set((c["rel"] or "").split()) == {"me", "noopener"} and c["target"] == "_blank" and c["tag"] == "A" and c["visible"] and c["disclaimerNearby"] and c["linkedinEmbeds"] == 0 and not c["inCards"]
        check("/%s: footer 'Made by Francesco Barbera' -> linkedin.com/in/francescobarbera/, rel='me noopener', target=_blank, nessun embed LinkedIn" % path, ok, c)
        check("/%s: credito, nessun errore in console e nessun host esterno" % path, not pc.problems and pc.hosts == {URL.split('/')[2]}, [pc.problems, pc.hosts])
        pc.context.close()
    b.close()

bad = [n for ok, n in results if not ok]
print("\n%d/%d controlli superati" % (len(results) - len(bad), len(results)))
sys.exit(1 if bad else 0)
