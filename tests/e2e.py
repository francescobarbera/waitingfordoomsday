"""Test end-to-end (Playwright, Chrome). Mobile first: telefono 390x844 e larghezze 320/360.
Uso: python3 tests/e2e.py   (serve il sito su una porta libera, nessun server esterno)
"""
import base64, functools, http.server, io, os, socketserver, struct, sys, tempfile, threading
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/" % srv.server_address[1]

results = []
def check(name, cond, extra=""):
    results.append((bool(cond), name))
    print(("PASS " if cond else "FAIL ") + name + ((" -> " + str(extra)) if (extra != "" and not cond) else ""))

CARD_PNG = "document.getElementById('card').toDataURL('image/png').split(',')[1]"
def card_img(pg):
    return Image.open(io.BytesIO(base64.b64decode(pg.evaluate(CARD_PNG)))).convert("RGBA")

def new_page(b, locale="it-IT", w=390, h=844, reduced=True, init=None, langs=None):
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=True, has_touch=True, locale=locale,
                        reduced_motion="reduce" if reduced else "no-preference", accept_downloads=True)
    if langs: ctx.add_init_script("Object.defineProperty(navigator,'languages',{get:()=>%s})" % langs)
    if init: ctx.add_init_script(init)
    pg = ctx.new_page()
    pg.problems = []
    pg.hosts = set()
    pg.on("console", lambda m: pg.problems.append(m.text) if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: pg.problems.append("PAGEERR " + str(e)))
    pg.on("request", lambda r: pg.hosts.add(r.url.split("/")[2]) if r.url.startswith("http") else None)
    pg.goto(URL)
    pg.wait_for_selector("#grid .poster")
    pg.wait_for_timeout(250)
    return pg

def pct(pg): return int(pg.inner_text("#hero-pct"))
def seen_ids(pg): return pg.evaluate("[...document.querySelectorAll('.poster[data-state=seen]')].map(e=>e.dataset.id)")
def tap(pg, i): pg.locator("#grid .poster__hit").nth(i).click()

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"]) if CHROME else p.chromium.launch(args=["--no-sandbox"])

    # ---------- layout mobile ----------
    for w, cols in ((320, 2), (360, 3), (390, 3)):
        pg = new_page(b, w=w, h=700)
        tops = pg.evaluate("[...document.querySelectorAll('#grid .poster')].map(e=>Math.round(e.getBoundingClientRect().top+scrollY))")
        n = sum(1 for t in tops if t == tops[0])
        check("griglia a %dpx: %d colonne" % (w, cols), n == cols, n)
        check("%dpx: nessun scroll orizzontale" % w, pg.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        small = pg.evaluate("""() => [...document.querySelectorAll('button, input[type=range], .langbar__btn')].filter(e => e.offsetParent !== null || e.id==='share')
            .map(e => { const r = e.getBoundingClientRect(); return [e.id || e.className || e.tagName, Math.round(r.width), Math.round(r.height)]; })
            .filter(x => x[1] > 0 && (x[1] < 44 || x[2] < 44))""")
        check("%dpx: tutti i bersagli toccabili >= 44px" % w, not small, small)
        dock = pg.evaluate("(() => { const r = document.getElementById('dock').getBoundingClientRect(); const s = document.getElementById('open-share').getBoundingClientRect(); return [Math.round(r.bottom), innerHeight, s.top >= r.top, s.bottom <= r.bottom, s.width > 0] })()")
        check("%dpx: dock sticky in basso con Condividi sempre visibile" % w, dock[0] == dock[1] and dock[2] and dock[3] and dock[4], dock)
        if w == 320:
            check("320px: slider ha almeno 100px", pg.evaluate("document.getElementById('hours').getBoundingClientRect().width") >= 100)

    # ---------- pagina italiana, interazioni ----------
    pg = new_page(b)
    check("lingua italiana da it-IT", pg.evaluate("document.documentElement.lang") == "it" and "doomsday" in pg.inner_text("h1").lower())
    check("18 locandine (16 essenziali + 2 utili)", pg.locator("#grid .poster").count() == 18 and pg.locator(".pbadge--must:not(.is-useful)").count() == 16)
    pg.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    pg.wait_for_timeout(500)
    pg.evaluate("window.scrollTo(0, 0)")
    pg.wait_for_timeout(300)
    loaded = pg.evaluate("[...document.querySelectorAll('.poster__img')].every(i => i.complete && i.naturalWidth > 0)")
    check("tutte le locandine caricate (nessun file mancante)", loaded)
    check("solo le prime 6 locandine sono eager, le altre lazy", pg.evaluate("[...document.querySelectorAll('.poster__img')].map(i => i.getAttribute('loading')).join()") == "eager,eager,eager,eager,eager,eager" + ",lazy" * 12)
    check("locandine con width/height", pg.evaluate("[...document.querySelectorAll('.poster__img')].every(i => i.width > 0 && i.getAttribute('height'))"))
    check("nessun host esterno (CSP self, niente hotlink)", pg.hosts == {URL.split('/')[2]}, pg.hosts)
    check("nessun errore/avviso in console (CSP inclusa)", not pg.problems, pg.problems)
    names = pg.evaluate("[...document.querySelectorAll('button')].filter(b => !(b.getAttribute('aria-label') || b.textContent.trim())).length")
    check("tutti i pulsanti hanno un nome accessibile", names == 0, names)
    check("locandine Loki S1 e S2 distinte", pg.evaluate("(() => { const a = document.querySelector('[data-id=loki1] img').src, b = document.querySelector('[data-id=loki2] img').src; return a !== b && a.includes('loki1') && b.includes('loki2') })()"))

    check("all'inizio 0%", pct(pg) == 0)
    pg.evaluate("window.scrollTo(0, 400)")
    tap(pg, 0)
    xm = pg.locator("#grid .poster").first
    check("tocco = visto (aria-pressed, timbro, stato)", pg.locator("#grid .poster__hit").first.get_attribute("aria-pressed") == "true" and xm.get_attribute("data-state") == "seen")
    p1 = pct(pg)
    check("la percentuale sale subito", p1 > 0, p1)
    check("segmenti dell'arco aggiornati", pg.evaluate("document.querySelectorAll('#hero-mini i.on').length") == round(p1 / 100 * 20))
    check("stato salvato in localStorage", "xmen" in pg.evaluate("JSON.parse(localStorage.getItem('adventures:v1')).seen"))
    pg.reload(); pg.wait_for_selector("#grid .poster"); pg.wait_for_timeout(200)
    check("dopo il ricaricamento il visto resta", seen_ids(pg) == ["xmen"] and pct(pg) == p1)
    tap(pg, 0)
    check("secondo tocco = non visto", pct(pg) == 0 and not seen_ids(pg))

    # slider ore: locandine accese e numerate in ordine, le altre spente
    pg.evaluate("window.scrollTo(0, 0)")
    pg.locator("#hours").fill("0")
    pg.wait_for_timeout(150)
    check("0 ore: nessuna locandina nel piano, tutte spente", pg.locator(".poster[data-plan=watch]").count() == 0 and pg.locator(".poster[data-plan=out]").count() == 18)
    pg.locator("#hours").fill("10")
    pg.wait_for_timeout(150)
    nums = pg.evaluate("[...document.querySelectorAll('.poster[data-plan=watch]')].map(e => [Number(e.querySelector('.pbadge--n').textContent), Number(e.dataset.id.length)])")
    seq = [n[0] for n in nums]
    check("10 ore: locandine in piano numerate 1,2,3...", seq == list(range(1, len(seq) + 1)) and 2 <= len(seq) <= 9, seq)
    check("le altre sono spente (data-plan=out)", pg.locator(".poster[data-plan=out]").count() == 18 - len(seq) - pg.locator(".poster[data-plan=extra]").count())
    pg.locator("#hours").fill("48")
    pg.wait_for_timeout(150)
    check("48 ore: tutti i 18 titoli nel piano (16 + 2 extra)", pg.locator(".poster[data-plan=watch]").count() == 16 and pg.locator(".poster[data-plan=extra]").count() == 2)
    check("riepilogo dock aggiornato", "18" in pg.inner_text("#plan-info"), pg.inner_text("#plan-info"))
    pg.locator("#hours").press("ArrowLeft")
    check("slider da tastiera (frecce)", float(pg.eval_on_selector("#hours", "e => e.value")) == 47.5)
    pg.locator("#hours").fill("10")

    # riassunto: pulsante i, pressione lunga, tastiera
    pg.locator("#grid .poster__info").nth(5).click()
    pg.wait_for_timeout(200)
    check("pulsante i apre il riassunto come dialogo", pg.locator("#rcard").is_visible() and pg.get_attribute("#rcard", "role") == "dialog")
    txt = pg.inner_text("#rcard-text")
    check("riassunto breve (<= 240 caratteri) in italiano", 40 < len(txt) <= 240, len(txt))
    check("sfondo inerte mentre il dialogo e aperto", pg.evaluate("document.getElementById('main').inert"))
    before = pct(pg)
    pg.click("#rcard-read")
    check("'Letto' vale la meta e aggiorna la percentuale", pct(pg) > before and pg.get_attribute("#rcard-read", "aria-pressed") == "true", (before, pct(pg)))
    check("badge ½ sulla locandina letta", pg.locator(".pbadge--half:not([hidden])").count() == 1)
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(100)
    check("Esc chiude e il fuoco torna sul pulsante i", not pg.locator("#rcard").is_visible() and pg.evaluate("document.activeElement.classList.contains('poster__info')"))
    box = pg.locator("#grid .poster__hit").nth(2).bounding_box()
    pg.mouse.move(box["x"] + 20, box["y"] + 20); pg.mouse.down(); pg.wait_for_timeout(750); pg.mouse.up()
    pg.wait_for_timeout(150)
    check("pressione lunga apre il riassunto senza segnare visto", pg.locator("#rcard").is_visible() and not seen_ids(pg))
    pg.keyboard.press("Escape")
    pg.evaluate("window.scrollTo(0, 500)")
    pg.locator("#grid .poster__hit").nth(1).focus()
    pg.keyboard.press("Space")
    check("tastiera: Spazio segna visto", seen_ids(pg) == ["x2"])
    pg.keyboard.press("Space")
    pg.keyboard.press("Tab"); pg.keyboard.press("Enter")
    pg.wait_for_timeout(150)
    check("tastiera: Tab+Invio sul pulsante i apre il riassunto", pg.locator("#rcard").is_visible())
    pg.keyboard.press("Escape")

    # ---------- condivisione: sheet, 3 formati, PNG ----------
    check("Condividi visibile nel dock anche a 0%", pg.locator("#open-share").is_visible())
    pg.click("#open-share")
    pg.wait_for_selector("#sheet.is-open")
    pg.wait_for_function("() => document.getElementById('card').dataset.percent !== undefined", timeout=15000)
    check("sheet aperto come dialogo, sfondo inerte", pg.get_attribute("#sheet .sheet__panel", "role") == "dialog" and pg.evaluate("document.querySelector('.dock').inert"))
    check("anteprima post 1080x1350", pg.evaluate("[document.getElementById('card').width, document.getElementById('card').height]") == [1080, 1350])
    dl = tempfile.mkdtemp()
    sizes = {"post": (1080, 1350), "story": (1080, 1920), "badge": (1080, 1080)}
    for fmt, (w, h) in sizes.items():
        pg.locator("input[value=%s]" % fmt).check()
        pg.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=fmt, timeout=15000)
        pg.wait_for_timeout(150)
        check("%s: canvas %dx%d" % (fmt, w, h), pg.evaluate("[document.getElementById('card').width, document.getElementById('card').height]") == [w, h])
        check("%s: etichetta del download con le dimensioni" % fmt, ("%d×%d" % (w, h)) in pg.inner_text("#download"))
        with pg.expect_download() as d:
            pg.click("#download")
        path = os.path.join(dl, fmt + ".png")
        d.value.save_as(path)
        im = Image.open(path)
        check("%s: PNG scaricato %dx%d" % (fmt, w, h), im.format == "PNG" and im.size == (w, h) and ("%dx%d" % (w, h)) in d.value.suggested_filename, (im.size, d.value.suggested_filename))
        a = im.convert("RGBA")
        if fmt == "badge":
            corners = [a.getpixel(xy)[3] for xy in ((0, 0), (1079, 0), (0, 1079), (1079, 1079), (20, 540), (1060, 540))]
            check("badge: PNG con canale alpha e angoli trasparenti", im.mode == "RGBA" and all(c == 0 for c in corners), (im.mode, corners))
            check("badge: centro opaco", a.getpixel((540, 450))[3] == 255)
        else:
            check("%s: PNG opaco" % fmt, a.getpixel((5, 5))[3] == 255)
    pg.locator("input[value=post]").check()
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(100)
    check("Esc chiude il sheet, il fuoco torna su Condividi", pg.evaluate("document.activeElement.id") == "open-share" and not pg.locator("#sheet").is_visible())
    check("senza Web Share il pulsante Condividi del sheet e nascosto (resta Scarica)", pg.evaluate("document.getElementById('share').hidden"))

    # ---------- Web Share con file ----------
    init = """
      window.__shared = null;
      navigator.canShare = (d) => !!(d && d.files && d.files.length);
      navigator.share = async (d) => { window.__shared = { files: (d.files || []).map(f => [f.name, f.type, f.size]), text: d.text, title: d.title }; };
    """
    ps = new_page(b, init=init)
    ps.click("#open-share"); ps.wait_for_selector("#sheet.is-open")
    check("con Web Share il pulsante Condividi del sheet e visibile", ps.locator("#share").is_visible())
    ps.wait_for_function("() => document.getElementById('card').dataset.percent !== undefined", timeout=15000)
    for fmt in ("post", "story", "badge"):
        ps.locator("input[value=%s]" % fmt).check()
        ps.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=fmt, timeout=15000)
        ps.evaluate("window.__shared = null")
        ps.click("#share")
        ps.wait_for_function("() => window.__shared !== null", timeout=15000)
        sh = ps.evaluate("window.__shared")
        check("share %s: file PNG condiviso con testo" % fmt, len(sh["files"]) == 1 and sh["files"][0][1] == "image/png" and sh["files"][0][2] > 2000 and sh["files"][0][0].endswith(".png") and "Doomsday" in sh["text"], sh)
    ps.context.close()

    # ---------- completamento: festa e Condividi ----------
    pf = new_page(b, reduced=False)
    order = pf.evaluate("[...document.querySelectorAll('#grid .poster')].map(e => !e.querySelector('.pbadge--must').classList.contains('is-useful'))")
    for i in range(18):
        pf.locator("#grid .poster__hit").nth(i).scroll_into_view_if_needed()
        tap(pf, i)
        pf.wait_for_timeout(40)
        if i == 17 or all((not m) or (j <= i) for j, m in enumerate(order)):
            if not pf.locator("#finale").is_visible():
                pf.wait_for_timeout(400)
            check("tutti gli essenziali visti: compare il banner finale con Condividi", pf.locator("#finale").is_visible(), i)
            check("coriandoli animati alla prima volta", pf.locator("#confetti i").count() > 10)
            break
    for j in range(18):
        if pf.locator("#grid .poster").nth(j).get_attribute("data-state") != "seen": tap(pf, j)
    pf.wait_for_timeout(1500)
    check("100% con tutti i 18 titoli visti", pct(pf) == 100, pct(pf))
    check("arco in stato completo", pf.evaluate("document.getElementById('hero-visual').classList.contains('is-complete')"))
    pf.click("#finale-cta")
    pf.wait_for_selector("#sheet.is-open")
    pf.wait_for_function("() => document.getElementById('card').dataset.percent === '100'", timeout=15000)
    pf.locator("input[value=badge]").check()
    pf.wait_for_function("() => document.getElementById('card').dataset.format === 'badge'", timeout=15000)
    check("badge al 100%: livello Avenger", pf.evaluate("document.getElementById('card').getAttribute('aria-label')").find("100") > 0)
    pf.context.close()

    # ---------- lingue ----------
    for locale, langs, code, word in (("de-DE", "['de-DE','en']", "de", "Bist du bereit"), ("en-GB", "['en-GB']", "en", "Are you ready"), ("es-ES", "['es-ES']", "es", "listo"), ("fr-FR", "['fr-FR']", "fr", "prêt"), ("pt-BR", "['pt-BR']", "pt-BR", "pronto"), ("ja-JP", "['ja-JP']", "en", "Are you ready")):
        pl = new_page(b, locale=locale, langs=langs)
        got = pl.evaluate("document.documentElement.lang")
        check("auto-rilevamento %s -> html lang=%s" % (locale, code), got == code and word.lower() in pl.inner_text("h1").lower(), (got, pl.inner_text("h1")))
        check("%s: lang-pending rimosso, testi tradotti" % locale, pl.evaluate("!document.documentElement.classList.contains('lang-pending')"))
        pl.context.close()
    pl = new_page(b, locale="it-IT", langs="['it-IT','en']")
    check("italiano se e la prima lingua supportata", pl.evaluate("document.documentElement.lang") == "it")
    loki_it = pl.inner_text("[data-id=loki1] .poster__cap")
    share_it = pl.inner_text("#open-share")
    for code, tag in (("en", "en"), ("es", "es"), ("fr", "fr"), ("de", "de"), ("pt", "pt-BR")):
        pl.click(".langbar__btn[data-lang=%s]" % code)
        pl.wait_for_timeout(120)
        check("selettore %s: <html lang>=%s, pulsante premuto" % (code, tag), pl.evaluate("document.documentElement.lang") == tag and pl.get_attribute(".langbar__btn[data-lang=%s]" % code, "aria-pressed") == "true")
        check("%s: Condividi tradotto e titolo Loki localizzato" % code, pl.inner_text("#open-share") != share_it and pl.inner_text("[data-id=loki1] .poster__cap") != loki_it or code == "en", (pl.inner_text("#open-share"), pl.inner_text("[data-id=loki1] .poster__cap")))
    check("la scelta e salvata (adventures:lang)", pl.evaluate("localStorage.getItem('adventures:lang')") == "pt")
    pl.reload(); pl.wait_for_selector("#grid .poster")
    check("dopo il ricaricamento resta pt-BR anche con browser in italiano", pl.evaluate("document.documentElement.lang") == "pt-BR")
    check("titolo ufficiale brasiliano", pl.inner_text("[data-id=endgame] .poster__cap").startswith("Vingadores"))
    pl.click(".langbar__btn[data-lang=it]")
    pl.wait_for_timeout(100)
    check("si torna all'italiano", pl.evaluate("document.documentElement.lang") == "it" and pl.inner_text("[data-id=loki1] .poster__cap") == loki_it)
    pl.context.close()

    # ---------- card in tutte le lingue: nessun testo fuori dai margini ----------
    pc = new_page(b, locale="it-IT")
    for i in (0, 1, 3, 4, 5, 6, 7, 8): tap(pc, i)
    for code in ("it", "en", "es", "fr", "de", "pt"):
        pc.click(".langbar__btn[data-lang=%s]" % code) if pc.locator("#sheet.is-open").count() == 0 else None
        pc.click("#open-share"); pc.wait_for_selector("#sheet.is-open")
        for fmt in ("post", "story", "badge"):
            pc.locator("input[value=%s]" % fmt).check()
            pc.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=fmt, timeout=15000)
            pc.wait_for_timeout(120)
            im = card_img(pc)
            w, h = im.size
            if fmt == "badge":
                alpha = im.getchannel("A")
                strips = [alpha.crop((0, 0, 40, h)).getextrema()[1], alpha.crop((w - 40, 0, w, h)).getextrema()[1], alpha.crop((0, 0, w, 20)).getextrema()[1]]
                check("%s/badge: contenuto dentro i margini, bordi trasparenti" % code, max(strips) == 0, strips)
            else:
                lum = im.convert("L")
                m = max(lum.crop((0, 60, 50, h - 60)).getextrema()[1], lum.crop((w - 50, 60, w, h - 60)).getextrema()[1])
                check("%s/%s: nessun testo oltre i margini laterali (50px)" % (code, fmt), m < 80, m)
            if code in ("en", "de") and fmt in ("post", "badge"):
                im.save("/tmp/card-%s-%s.png" % (code, fmt))
        label = pc.evaluate("document.getElementById('card').getAttribute('aria-label')")
        check("%s: anteprima con testo alternativo localizzato" % code, "%" in label)
        pc.keyboard.press("Escape"); pc.wait_for_timeout(100)
        pc.click(".langbar__btn[data-lang=%s]" % {"it": "en", "en": "es", "es": "fr", "fr": "de", "de": "pt", "pt": "it"}[code])
    pc.context.close()
    # card di EN e DE diverse tra loro
    a = Image.open("/tmp/card-en-post.png").tobytes(); d2 = Image.open("/tmp/card-de-post.png").tobytes()
    check("card EN e DE diverse (testo tradotto davvero)", a != d2)

    # ---------- movimento ridotto ----------
    pr = new_page(b, reduced=True)
    pr.locator("#grid .poster__info").first.click()
    pr.wait_for_timeout(60)
    check("movimento ridotto: retro del riassunto subito visibile, nessuna rotazione", pr.evaluate("getComputedStyle(document.querySelector('.rcard__flip')).transform") in ("none", "matrix(1, 0, 0, 1, 0, 0)") and pr.locator("#rcard-text").is_visible())
    pr.context.close()
    b.close()

bad = [n for ok, n in results if not ok]
print("\n%d/%d controlli superati" % (len(results) - len(bad), len(results)))
sys.exit(1 if bad else 0)
