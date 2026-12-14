"""Genera gli screenshot mobile-first in una cartella (default /workspace/adventures-shots).
Uso: python3 tools/shots.py [cartella]"""
import base64, functools, http.server, io, json, os, socketserver, sys, threading
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else "/workspace/adventures-shots"
os.makedirs(OUT, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/" % srv.server_address[1]
IDS = ["xmen", "x2", "firstavenger", "avengers", "civilwar", "infinitywar", "endgame", "loki1", "shangchi", "nwh", "dsmm"]
STATE = json.dumps({"seen": IDS[:8], "recap": ["loki1"], "hours": 10})

def page(b, w=390, h=844, locale="it-IT", seeded=True, reduced=True, dpr=2, mobile=True):
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=dpr, is_mobile=mobile, has_touch=mobile, locale=locale, reduced_motion="reduce" if reduced else "no-preference")
    if seeded: ctx.add_init_script("if(!localStorage.getItem('adventures:v1')) localStorage.setItem('adventures:v1', %s)" % json.dumps(STATE))
    pg = ctx.new_page(); pg.goto(URL); pg.wait_for_selector("#grid .poster"); pg.wait_for_timeout(400)
    return pg
def shot(pg, name, **kw): pg.screenshot(path=os.path.join(OUT, name), **kw); print(name)
def scroll_to_grid(pg, y=None):
    pg.evaluate("(y) => window.scrollTo(0, y)", y if y is not None else pg.evaluate("document.getElementById('grid').getBoundingClientRect().top + scrollY - 70"))
    pg.wait_for_timeout(500)
def open_sheet(pg, fmt):
    if pg.locator("#sheet.is-open").count() == 0:
        pg.click("#open-share"); pg.wait_for_selector("#sheet.is-open")
    pg.locator("input[value=%s]" % fmt).check()
    pg.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=fmt, timeout=15000)
    pg.wait_for_timeout(400)
def save_card(pg, name):
    data = pg.evaluate("document.getElementById('card').toDataURL('image/png').split(',')[1]")
    open(os.path.join(OUT, name), "wb").write(base64.b64decode(data)); print(name)
    return Image.open(io.BytesIO(base64.b64decode(data)))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = page(b, seeded=False); shot(pg, "m01-hero-0pct-it.png"); pg.context.close()
    pg = page(b); shot(pg, "m02-hero-47pct-it.png")
    scroll_to_grid(pg); shot(pg, "m03-grid-seen-stamps-it.png")
    pg.evaluate("window.scrollTo(0, 0)"); shot(pg, "m04-fullpage-it.png", full_page=True)
    scroll_to_grid(pg); pg.locator("#hours").fill("6"); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('.poster[data-plan=watch]').scrollIntoView({block:'center'})"); pg.wait_for_timeout(500); shot(pg, "m05-slider-6h-plan-numbered-it.png")
    pg.locator("#hours").fill("0"); pg.wait_for_timeout(300); pg.evaluate("document.querySelector('.poster[data-state=unseen]').scrollIntoView({block:'center'})"); pg.wait_for_timeout(400); shot(pg, "m06-slider-0h-only-recaps-it.png")
    pg.locator("#hours").fill("10"); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('.poster[data-state=unseen]').scrollIntoView({block:'center'})"); pg.locator(".poster[data-state=unseen] .poster__info").first.click(); pg.wait_for_timeout(700); shot(pg, "m07-recap-flip-it.png"); pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
    open_sheet(pg, "post"); shot(pg, "m08-share-sheet-post-it.png"); save_card(pg, "card-post-it.png")
    open_sheet(pg, "story"); shot(pg, "m09-share-sheet-story-it.png"); save_card(pg, "card-story-it.png")
    open_sheet(pg, "badge"); shot(pg, "m10-share-sheet-badge-it.png"); im = save_card(pg, "card-badge-it.png")
    chk = Image.new("RGBA", im.size, (90, 90, 100, 255)); chk.alpha_composite(im.convert("RGBA")); chk.convert("RGB").save(os.path.join(OUT, "card-badge-it-on-grey.png"))
    pg.context.close()
    for code, loc in (("en", "en-GB"), ("de", "de-DE"), ("es", "es-ES"), ("fr", "fr-FR"), ("pt", "pt-BR")):
        pg = page(b, locale=loc)
        scroll_to_grid(pg); shot(pg, "m11-grid-%s.png" % code)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(300); shot(pg, "m12-hero-%s.png" % code)
        if code in ("en", "de"):
            open_sheet(pg, "post"); shot(pg, "m13-sheet-post-%s.png" % code); save_card(pg, "card-post-%s.png" % code)
            open_sheet(pg, "story"); save_card(pg, "card-story-%s.png" % code)
            open_sheet(pg, "badge"); shot(pg, "m14-sheet-badge-%s.png" % code); im = save_card(pg, "card-badge-%s.png" % code)
            chk = Image.new("RGBA", im.size, (90, 90, 100, 255)); chk.alpha_composite(im.convert("RGBA")); chk.convert("RGB").save(os.path.join(OUT, "card-badge-%s-on-grey.png" % code))
        pg.context.close()
    pg = page(b, w=390); pg.click(".langbar__btn[data-lang=de]"); pg.wait_for_timeout(300); pg.evaluate("window.scrollTo(0,0)"); shot(pg, "m15-language-switch-de-from-it.png"); pg.context.close()
    for w in (320, 360):
        pg = page(b, w=w, h=700); shot(pg, "m16-hero-%dpx.png" % w); scroll_to_grid(pg); shot(pg, "m17-grid-%dpx.png" % w); pg.context.close()
    pg = page(b, seeded=False, reduced=False)
    order = pg.evaluate("[...document.querySelectorAll('#grid .poster')].map(e => !e.querySelector('.pbadge--must').classList.contains('is-useful'))")
    for i in range(18):
        pg.locator("#grid .poster__hit").nth(i).scroll_into_view_if_needed(); pg.locator("#grid .poster__hit").nth(i).click(); pg.wait_for_timeout(60)
    pg.wait_for_timeout(300); shot(pg, "m18-celebration-100pct.png")
    pg.wait_for_timeout(2500); pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(400); shot(pg, "m19-finale-100pct-hero.png"); pg.context.close()
    pg = page(b, w=1280, h=800, dpr=1, mobile=False); shot(pg, "d01-desktop-1280-hero.png"); scroll_to_grid(pg); shot(pg, "d02-desktop-1280-grid.png")
    pg.click("#open-share"); pg.wait_for_selector("#sheet.is-open"); pg.wait_for_timeout(700); shot(pg, "d03-desktop-1280-sheet.png"); pg.context.close()
    b.close()
