"""Immagini di anteprima per i social (Open Graph / Twitter), 1200x630, una per lingua: assets/og/og-<lingua>.jpg.
Usa i font e i colori del sito (css/tokens.css) e sei locandine. Uso: python3 tools/og.py
Le pagine le citano nel blocco SEO generato da tools/sync-i18n.mjs."""
import functools, http.server, json, os, socketserver, subprocess, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "og")
os.makedirs(OUT, exist_ok=True)
CHROME = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
JS = """Promise.all([import('./js/i18n.js'), import('./js/data.js')]).then(([i, d]) => {
  const out = {};
  for (const l of i.LANGS) { i.setLang(l.code); out[l.code] = { tag: l.tag, pre: i.t('hero.titlePre'), doom: i.t('hero.titleDoom'), brand: i.t('brand'), fan: i.t('badgeFan'), label: i.t('list.label') }; }
  console.log(JSON.stringify({ text: out, count: d.TITLES.length }));
})"""
info = json.loads(subprocess.run(["node", "--input-type=module", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
POSTERS = ["avengers", "infinitywar", "endgame", "loki1", "nwh", "dw"]

def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;")

def html(x):
    posters = "".join('<img src="assets/posters/%s.webp" alt="">' % p for p in POSTERS)
    return """<!doctype html><html lang="%s"><head><meta charset="utf-8"><link rel="stylesheet" href="css/tokens.css"><style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{background:radial-gradient(ellipse at 30%% 0%%,rgba(68,240,140,.22),transparent 60%%),linear-gradient(180deg,var(--color-bg-deep),var(--color-bg));color:var(--color-text);font-family:var(--font-body);position:relative}
.frame{position:absolute;inset:24px;border:2px solid var(--color-brass);box-shadow:inset 0 0 0 6px var(--color-bg),inset 0 0 0 8px var(--color-brass-dark)}
.left{position:absolute;left:72px;top:70px;width:560px}
.brand{display:flex;align-items:center;gap:14px;font:700 22px/1 var(--font-display);letter-spacing:.12em;text-transform:uppercase;color:var(--color-brass-light)}
.brand svg{width:46px;height:46px}
h1{margin:52px 0 0;font-family:var(--font-display);text-transform:uppercase;line-height:1}
h1 .pre{display:block;font-size:30px;font-weight:700;letter-spacing:.22em}
h1 .doom{display:block;margin-top:18px;font-size:%dpx;font-weight:900;color:var(--color-accent);text-shadow:0 0 .4em rgba(68,240,140,.5);white-space:nowrap}
.label{margin-top:34px;font-size:28px;color:var(--color-text-muted)}
.label b{font-family:var(--font-numeric);font-weight:900;font-size:44px;color:var(--color-accent);margin-right:10px;vertical-align:-4px}
.foot{position:absolute;left:72px;bottom:62px;display:flex;gap:18px;align-items:center;font:700 20px/1 var(--font-body);letter-spacing:.06em;color:var(--color-text-muted)}
.fan{border:1px solid var(--color-border-strong);padding:7px 12px;text-transform:uppercase;font-size:16px}
.grid{position:absolute;right:64px;top:80px;display:grid;grid-template-columns:repeat(3,132px);gap:14px;transform:rotate(4deg)}
.grid img{width:132px;height:198px;object-fit:cover;border-radius:6px;box-shadow:0 0 0 2px var(--color-border-strong),0 10px 26px rgba(0,0,0,.6)}
</style></head><body><div class="frame"></div>
<div class="left"><div class="brand"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M24 7l17 17-17 17L7 24z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="24" cy="15" r="5.5" fill="currentColor"/><circle cx="33" cy="24" r="5.5" fill="currentColor"/><circle cx="24" cy="33" r="5.5" fill="currentColor"/><circle cx="15" cy="24" r="5.5" fill="currentColor"/></svg>%s</div>
<h1><span class="pre">%s</span><span class="doom">%s</span></h1>
<p class="label"><b>%d</b>%s</p></div>
<div class="foot"><span>waitingfordoomsday.help</span><span class="fan">%s</span></div>
<div class="grid">%s</div></body></html>""" % (x["tag"], 76 if len(x["doom"]) <= 9 else 68, esc(x["brand"]), esc(x["pre"]), esc(x["doom"]), info["count"], esc(x["label"]), esc(x["fan"]), posters)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/" % srv.server_address[1]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"]) if CHROME else p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    for code, x in info["text"].items():
        pg.route(URL + "__og.html", lambda r, req, x=x: r.fulfill(status=200, content_type="text/html; charset=utf-8", body=html(x)))
        pg.goto(URL + "__og.html"); pg.evaluate("document.fonts.ready"); pg.wait_for_function("[...document.images].every(i => i.complete)")
        path = os.path.join(OUT, "og-%s.jpg" % code)
        pg.screenshot(path=path, type="jpeg", quality=82)
        pg.unroute(URL + "__og.html")
        print(path, os.path.getsize(path))
    b.close()
