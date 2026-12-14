"""Screenshot in una cartella (default /workspace/waitingfordoomsday-shots), prefisso r5-.
Uso: python3 tools/shots.py [cartella]"""
import functools, http.server, json, os, socketserver, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else "/workspace/waitingfordoomsday-shots"
os.makedirs(OUT, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/" % srv.server_address[1]
SEEN = ["xmen", "x2", "avengers", "endgame", "loki1", "nwh"]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for lang, w, name in (("it", 390, "r5-top-some-seen-390-it.png"), ("en", 390, "r5-top-some-seen-390-en.png"), ("de", 320, "r5-top-some-seen-320-de.png")):
        ctx = b.new_context(viewport={"width": w, "height": 844 if w == 390 else 700}, device_scale_factor=2, is_mobile=True, has_touch=True, locale="it-IT", reduced_motion="reduce")
        ctx.add_init_script("localStorage.setItem('waitingfordoomsday:lang', %s); localStorage.setItem('waitingfordoomsday:v1', %s)" % (json.dumps(lang), json.dumps(json.dumps({"seen": SEEN}))))
        pg = ctx.new_page(); pg.goto(URL); pg.wait_for_selector("#list .row"); pg.wait_for_timeout(600)
        pg.screenshot(path=os.path.join(OUT, name)); print(name)
        ctx.close()
    b.close()
