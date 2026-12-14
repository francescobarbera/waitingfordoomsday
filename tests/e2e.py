"""Test end-to-end con Playwright (Python). Uso: python3 tests/e2e.py [cartella_screenshot]
Serve il sito in locale, prova le due funzioni e salva screenshot."""
import http.server, os, re, socketserver, struct, sys, threading, functools, json
from playwright.sync_api import sync_playwright, expect

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = sys.argv[1] if len(sys.argv) > 1 else "/workspace/adventures-shots"
os.makedirs(SHOTS, exist_ok=True)
PORT = 0

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
handler.log_message = lambda *a, **k: None
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a, **k): pass
socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(("127.0.0.1", PORT), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
PORT = srv.server_address[1]
URL = "http://127.0.0.1:%d/" % PORT

def png_size(path):
    with open(path, "rb") as f:
        head = f.read(24)
    assert head[:8] == b"\x89PNG\r\n\x1a\n", "non e un PNG"
    return struct.unpack(">II", head[16:24])

ok = []
def check(name, cond, extra=""):
    print(("PASS " if cond else "FAIL ") + name + (" " + str(extra) if extra else ""))
    ok.append(bool(cond))

SHARE_MOCK = """
window.__shared = null;
navigator.canShare = (d) => !!(d && d.files && d.files.length);
navigator.share = async (d) => { window.__shared = { text: d.text, title: d.title, files: (d.files||[]).map(f => ({name: f.name, type: f.type, size: f.size})) }; };
"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True, args=["--no-sandbox"])

    # ---------- MOBILE 320px ----------
    ctx = browser.new_context(viewport={"width": 320, "height": 700}, device_scale_factor=2, accept_downloads=True, locale="it-IT", reduced_motion="reduce")
    ctx.add_init_script(SHARE_MOCK)
    page = ctx.new_page()
    errors, requests = [], []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: requests.append(r.url))
    page.goto(URL)
    try:
        page.wait_for_selector("#list-essential li", timeout=5000)
    except Exception:
        print("ERRORI PAGINA:", errors, requests[:10]); raise

    check("16 essenziali + 2 utili in lista", page.locator("#list-essential li").count() == 16 and page.locator("#list-useful li").count() == 2)
    check("nessun overflow orizzontale a 320px", page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), page.evaluate("document.documentElement.scrollWidth"))
    check("lang=it e titolo", page.evaluate("document.documentElement.lang") == "it" and "Doomsday" in page.title())
    check("countdown", re.search(r"Mancano \d+ giorni|Manca 1 giorno|esce oggi|già in sala", page.inner_text("#countdown")) is not None, page.inner_text("#countdown"))
    page.screenshot(path=SHOTS + "/mobile-320-top.png")

    # stato iniziale
    check("score iniziale 0%", "0%" in page.inner_text("#score-text"))

    # spunta titoli visti
    for tid in ["avengers", "endgame", "nwh"]:
        page.check("#seen-" + tid)
    page.fill("#hours", "6")
    page.wait_for_timeout(200)
    score_txt = page.inner_text("#score-text")
    check("score cambia dopo i titoli visti", "0%" not in score_txt.replace("10%", "") or re.search(r"[1-9]\d?%", score_txt) is not None, score_txt)
    watch = page.locator("#plan-watch li")
    n_watch = watch.count()
    check("piano con titoli da guardare", n_watch >= 1, n_watch)
    watch_texts = [watch.nth(i).inner_text() for i in range(n_watch)]
    check("il piano non contiene titoli gia visti", not any("Endgame" in t or "The Avengers" in t or "No Way Home" in t for t in watch_texts), watch_texts)
    # somma durate del piano <= 6h
    plan_total = page.inner_text("#plan-summary")
    m = re.search(r"Totale del piano: (?:(\d+) h)? ?(?:(\d+) min)?, su 6 h", plan_total)
    mins = (int(m.group(1) or 0) * 60 + int(m.group(2) or 0)) if m else 99999
    check("totale piano <= 6 h", m is not None and mins <= 360, plan_total.replace("\n", " | "))
    n_recaps = page.locator("#recaps > li").count()
    check("riassunti per i titoli senza tempo", n_recaps >= 1, n_recaps)
    check("essenziali visti 3 su 16", "3 su 16" in plan_total)

    # persistenza
    saved = json.loads(page.evaluate("localStorage.getItem('adventures:v1')"))
    check("localStorage salvato", set(saved["seen"]) == {"avengers", "endgame", "nwh"} and saved["hours"] == 6, saved)

    # riassunto: apri, spunta letto
    before = int(re.search(r"(\d+)%", page.inner_text("#score-text")).group(1))
    first_recap = page.locator("#recaps > li").first
    first_recap.locator("summary").click()
    check("riassunto visibile e senza placeholder", len(first_recap.locator("p").nth(1).inner_text()) > 150)
    cb = first_recap.locator("input[type=checkbox]")
    cb.check()
    page.wait_for_timeout(200)
    after = int(re.search(r"(\d+)%", page.inner_text("#score-text")).group(1))
    check("riassunto letto alza la prontezza", after > before, (before, after))
    check("il riassunto resta aperto e col focus dopo il rerender", page.evaluate("document.activeElement.dataset.recap") is not None)
    page.locator("section").nth(1).screenshot(path=SHOTS + "/mobile-320-plan.png")
    page.locator("section").nth(2).screenshot(path=SHOTS + "/mobile-320-readiness.png")

    # ricarica: tutto persiste
    page.reload()
    page.wait_for_selector("#list-essential li")
    check("dopo reload: checkbox e ore persistono", page.is_checked("#seen-endgame") and page.input_value("#hours") == "6")
    check("dopo reload: score identico", int(re.search(r"(\d+)%", page.inner_text("#score-text")).group(1)) == after)

    # 0 ore -> solo riassunti
    page.fill("#hours", "0")
    page.wait_for_timeout(100)
    check("0 ore: nessuna lista 'da guardare'", page.locator("#plan-watch").count() == 0 and page.locator("#recaps > li").count() == 13)
    page.fill("#hours", "6")

    # ---------- CARD ----------
    page.wait_for_timeout(300)
    pct = int(re.search(r"(\d+)%", page.inner_text("#score-text")).group(1))
    check("card post 1080x1350", page.evaluate("[document.getElementById('card').width, document.getElementById('card').height]") == [1080, 1350])
    check("aria-label della card col punteggio", ("%d%%" % pct) in page.get_attribute("#card", "aria-label"))
    page.locator("#card").scroll_into_view_if_needed()
    page.screenshot(path=SHOTS + "/mobile-320-card.png")
    with page.expect_download() as d1:
        page.click("#download")
    f1 = SHOTS + "/card-post.png"; d1.value.save_as(f1)
    check("download post: PNG 1080x1350", png_size(f1) == (1080, 1350), png_size(f1))
    check("nome file post", d1.value.suggested_filename == "pronto-per-doomsday-1080x1350.png", d1.value.suggested_filename)

    page.check("input[name=format][value=story]")
    page.wait_for_timeout(300)
    check("card story 1080x1920", page.evaluate("[document.getElementById('card').width, document.getElementById('card').height]") == [1080, 1920])
    with page.expect_download() as d2:
        page.click("#download")
    f2 = SHOTS + "/card-story.png"; d2.value.save_as(f2)
    check("download story: PNG 1080x1920", png_size(f2) == (1080, 1920), png_size(f2))

    # condivisione (Web Share mockata)
    check("pulsante condividi visibile con Web Share", page.is_visible("#share"))
    page.click("#share")
    page.wait_for_function("() => window.__shared !== null", timeout=5000)
    shared = page.evaluate("window.__shared")
    print("share status:", repr(page.inner_text("#card-status")), shared)
    check("Web Share chiamata con file PNG e testo 'Sono pronto al N%'", shared and shared["files"] and shared["files"][0]["type"] == "image/png" and ("Sono pronto al %d%%" % pct) in shared["text"], shared)

    # navigazione da tastiera: Tab arriva al primo checkbox
    page.evaluate("localStorage.clear()")
    page.goto(URL); page.wait_for_selector("#list-essential li")
    for _ in range(12):
        page.keyboard.press("Tab")
        if page.evaluate("document.activeElement.id || ''").startswith("seen-"): break
    focused = page.evaluate("document.activeElement.id || document.activeElement.tagName")
    check("tastiera: focus raggiunge i controlli", focused.startswith("seen-") or focused == "SUMMARY", focused)
    page.keyboard.press("Space")
    check("tastiera: Spazio spunta il titolo", page.locator("input[data-id]:checked").count() == 1)

    # reset
    page.on("dialog", lambda dlg: dlg.accept())
    page.click("#reset")
    page.wait_for_timeout(100)
    check("reset azzera", page.locator("input[data-id]:checked").count() == 0 and "0%" in page.inner_text("#score-text"))

    # tutto visto -> 100%
    for el in page.locator("input[data-id]").all():
        el.check()
    check("tutto visto = 100%", "100%" in page.inner_text("#score-text"))

    # richieste esterne ed errori
    external = [u for u in requests if not u.startswith(URL) and not u.startswith("data:") and not u.startswith("blob:")]
    check("nessuna richiesta esterna", not external, external)
    check("nessun errore in console", not errors, errors)
    print("richieste totali (prima pagina):", len([u for u in requests if u.startswith(URL)]))
    ctx.close()

    # ---------- DESKTOP ----------
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="it-IT", reduced_motion="reduce")
    page = ctx.new_page()
    page.goto(URL); page.wait_for_selector("#list-essential li")
    for tid in ["xmen", "x2", "firstavenger", "avengers", "infinitywar", "endgame"]:
        page.check("#seen-" + tid)
    page.fill("#hours", "8")
    page.wait_for_timeout(500)
    page.screenshot(path=SHOTS + "/desktop-1280-full.png", full_page=True)
    page.screenshot(path=SHOTS + "/desktop-1280-top.png")
    ctx.close()
    browser.close()

srv.shutdown()
print("\nRISULTATO:", "TUTTO OK" if all(ok) else "CI SONO FALLIMENTI", "(%d/%d)" % (sum(ok), len(ok)))
sys.exit(0 if all(ok) else 1)
