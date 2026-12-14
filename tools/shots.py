"""Screenshot a 390px in una cartella (default /workspace/adventures-shots).
Uso: python3 tools/shots.py [cartella]"""
import base64, functools, http.server, json, os, socketserver, sys, threading
from playwright.sync_api import sync_playwright
from PIL import Image
import io

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else "/workspace/adventures-shots"
os.makedirs(OUT, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/" % srv.server_address[1]
SEEN = ["xmen", "x2", "avengers", "endgame", "loki1", "nwh", "dw"]

def page(b, seen=None, lang=None, w=390, h=844):
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, is_mobile=True, has_touch=True, locale="it-IT", reduced_motion="reduce")
    if seen is not None: ctx.add_init_script("localStorage.setItem('adventures:v1', %s)" % json.dumps(json.dumps({"seen": seen})))
    if lang: ctx.add_init_script("localStorage.setItem('adventures:lang', %s)" % json.dumps(lang))
    pg = ctx.new_page(); pg.goto(URL); pg.wait_for_selector("#list .row"); pg.wait_for_timeout(500)
    return pg
def shot(pg, name, **kw): pg.screenshot(path=os.path.join(OUT, name), **kw); print(name)
def scroll(pg, sel, off=70):
    pg.evaluate("([s,o]) => window.scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY - o)", [sel, off]); pg.wait_for_timeout(600)
def load_all(pg):
    for y in range(0, 12000, 600):
        pg.evaluate("(y) => window.scrollTo(0, y)", y); pg.wait_for_timeout(100)
    pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(400)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = page(b, seen=[]); shot(pg, "r4-01-top-list-390-it.png")
    scroll(pg, "#list", 120); shot(pg, "r4-02-list-start-390-it.png"); pg.context.close()

    pg = page(b, seen=SEEN); shot(pg, "r4-03-top-some-seen-390-it.png")
    scroll(pg, "#list", 120); shot(pg, "r4-04-list-some-seen-390-it.png")
    # primo piano della barra in basso
    pg.screenshot(path=os.path.join(OUT, "r4-05-bottom-bar-closeup-390-it.png"), clip={"x": 0, "y": 844 - 110, "width": 390, "height": 110}); print("r4-05-bottom-bar-closeup-390-it.png")
    load_all(pg)
    scroll(pg, "#missed", 60); shot(pg, "r4-06-cosa-ti-sei-perso-390-it.png")
    pg.evaluate("window.scrollTo(0, document.querySelector('#missed').offsetTop + 700)"); pg.wait_for_timeout(500); shot(pg, "r4-07-cosa-ti-sei-perso-scroll-390-it.png")
    pg.click("#open-share"); pg.wait_for_selector("#sheet.is-open")
    pg.wait_for_function("() => document.getElementById('card').dataset.percent !== undefined", timeout=15000); pg.wait_for_timeout(500)
    shot(pg, "r4-08-share-sheet-post-390-it.png")
    pg.locator("input[value=story]").check(); pg.wait_for_timeout(700); shot(pg, "r4-09-share-sheet-story-390-it.png")
    for f in ("post", "story", "badge"):
        pg.locator("input[value=%s]" % f).check()
        pg.wait_for_function("(f) => document.getElementById('card').dataset.format === f", arg=f, timeout=15000); pg.wait_for_timeout(400)
        open(os.path.join(OUT, "r4-card-%s-it.png" % f), "wb").write(base64.b64decode(pg.evaluate("document.getElementById('card').toDataURL('image/png').split(',')[1]")))
    pg.context.close()

    pg = page(b, seen=SEEN, lang="en"); shot(pg, "r4-10-top-some-seen-390-en.png")
    scroll(pg, "#list", 120); shot(pg, "r4-11-list-some-seen-390-en.png")
    load_all(pg); scroll(pg, "#missed", 60); shot(pg, "r4-12-what-you-missed-390-en.png")
    pg.click("#open-share"); pg.wait_for_selector("#sheet.is-open"); pg.wait_for_timeout(900); shot(pg, "r4-13-share-sheet-390-en.png"); pg.context.close()

    pg = page(b, seen=SEEN, lang="de"); scroll(pg, "#list", 120); shot(pg, "r4-14-list-some-seen-390-de.png"); pg.context.close()
    pg = page(b, seen=SEEN, w=320, h=700); scroll(pg, "#list", 100); shot(pg, "r4-15-list-320px-it.png"); pg.context.close()

    allids = ["xmen","x2","firstavenger","avengers","civilwar","infinitywar","endgame","loki1","shangchi","nwh","dsmm","wakandaforever","loki2","dw","bnw","thunderbolts","ff","bnd"]
    pg = page(b, seen=allids); load_all(pg); scroll(pg, "#missed", 60); shot(pg, "r4-16-all-seen-ready-390-it.png"); pg.context.close()
    b.close()
