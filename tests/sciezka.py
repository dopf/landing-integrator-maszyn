"""Test głównej ścieżki landingu Synergy Engineering w Chrome bez okna.

Przechodzi to, co klient: strona główna -> kalkulator -> pytania -> wynik -> wycena -> wynik wyceny.
Zapisuje błędy JS, brakujące pliki, żądania do zewnętrznych serwerów i dane kontaktowe w adresie.

Użycie (z głównego folderu repo):
  python tests/sciezka.py                      # pliki z folderu repo, lokalny serwer
  python tests/sciezka.py --folder dist        # to, co opublikuje Netlify (po zbudowaniu dist)
  python tests/sciezka.py --url https://adres  # strona opublikowana
  dodatkowo: --zrzuty <folder>                 # zapisze zrzuty ekranu wyników

Wymaga: Python 3.9+, Google Chrome albo Microsoft Edge, pakiet websocket-client (pip install websocket-client).
Kod wyjścia: 0 = wszystko działa, 1 = są błędy (lista na końcu).
"""
import argparse, base64, json, os, shutil, socket, subprocess, sys, tempfile, time, urllib.request
from urllib.parse import urlparse

try:
    import websocket
except ImportError:
    sys.exit("Brakuje pakietu websocket-client. Zainstaluj: pip install websocket-client")

PAGES = ["index.html", "kalkulator.html", "oszacuj-koszt.html", "wynik.html", "wycena.html", "wycena-wynik.html"]
CONTACT = {"imie": "Test Testowy", "firma": "Firma Testowa", "email": "test@example.com", "telefon": "600 100 200"}
BROWSERS = [r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
            r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "google-chrome", "chromium", "chromium-browser"]


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close(); return port


def find_browser():
    for b in BROWSERS:
        if os.path.isfile(b) or shutil.which(b):
            return b if os.path.isfile(b) else shutil.which(b)
    sys.exit("Nie znaleziono Chrome ani Edge.")


class Browser:
    def __init__(self):
        self.port, self.profile = free_port(), tempfile.mkdtemp()
        self.proc = subprocess.Popen([find_browser(), "--headless=new", f"--remote-debugging-port={self.port}",
                                      f"--user-data-dir={self.profile}", "--no-first-run", "--window-size=1440,900", "about:blank"],
                                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        tabs = None
        for _ in range(100):
            try:
                tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{self.port}/json")); break
            except Exception:
                time.sleep(0.2)
        if tabs is None:
            sys.exit("Przeglądarka nie odpowiada.")
        page = [t for t in tabs if t["type"] == "page"][0]
        self.ws = websocket.create_connection(page["webSocketDebuggerUrl"], timeout=60)
        self.id, self.events = 0, []
        for m in ["Page.enable", "Runtime.enable", "Log.enable", "Network.enable"]:
            self.send(m)

    def send(self, method, **params):
        self.id += 1
        self.ws.send(json.dumps({"id": self.id, "method": method, "params": params}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == self.id:
                return msg.get("result", {})
            self.events.append(msg)

    def wait(self, sec):
        end = time.time() + sec
        self.ws.settimeout(0.2)
        while time.time() < end:
            try:
                self.events.append(json.loads(self.ws.recv()))
            except Exception:
                pass
        self.ws.settimeout(60)

    def js(self, expr):
        r = self.send("Runtime.evaluate", expression=expr, returnByValue=True, awaitPromise=True)
        return r.get("result", {}).get("value")

    def go(self, url, sec=2.5):
        self.send("Page.navigate", url=url); self.wait(sec)

    def shot(self, path):
        r = self.send("Page.captureScreenshot", format="png")
        with open(path, "wb") as f:
            f.write(base64.b64decode(r["data"]))

    def collect(self, base_host):
        """Zwraca (błędy, zewnętrzne hosty) z zdarzeń od ostatniego wywołania."""
        errors, external = [], set()
        for e in self.events:
            m, p = e.get("method"), e.get("params", {})
            if m == "Runtime.exceptionThrown":
                d = p["exceptionDetails"]
                errors.append("wyjątek JS: " + d.get("exception", {}).get("description", d.get("text", ""))[:160])
            elif m == "Log.entryAdded" and p["entry"]["level"] == "error" and "status of" not in p["entry"]["text"]:
                errors.append("błąd w konsoli: " + p["entry"]["text"][:160])
            elif m == "Network.responseReceived" and p["response"]["status"] >= 400:
                errors.append(f"HTTP {p['response']['status']}: {p['response']['url']}")
            elif m == "Network.loadingFailed" and not p.get("canceled"):
                errors.append(f"nie załadowano pliku ({p.get('type', '')}): {p.get('errorText', '')}")
            elif m == "Network.requestWillBeSent":
                host = urlparse(p["request"]["url"]).hostname
                if host and host != base_host:
                    external.add(host)
        self.events.clear()
        return errors, external

    def close(self):
        try:
            self.ws.close()
        finally:
            self.proc.kill(); time.sleep(0.5); shutil.rmtree(self.profile, ignore_errors=True)


STEP = """(function(contact){
  var s=[...document.querySelectorAll('section.step')].find(x=>!x.hidden);
  if(!s) return null;
  var names=new Set([...s.querySelectorAll('input[type=radio]')].filter(r=>r.offsetParent!==null).map(r=>r.name));
  names.forEach(n=>{ if(!s.querySelector('input[name="'+n+'"]:checked')){
    var r=[...s.querySelectorAll('input[name="'+n+'"]')].find(r=>r.offsetParent!==null); r&&r.click(); }});
  Object.keys(contact).forEach(k=>{var el=s.querySelector('#'+k); if(el){el.value=contact[k]; el.dispatchEvent(new Event('input',{bubbles:true}));}});
  var z=s.querySelector('#zgoda'); if(z&&!z.checked) z.click();
  var h=s.querySelector('h2'); var t=h?h.textContent.replace(/\\s+/g,' ').trim():'';
  document.getElementById('next').click();
  return t;
})(%s)""" % json.dumps(CONTACT)


def main():
    ap = argparse.ArgumentParser(description="Test głównej ścieżki landingu")
    ap.add_argument("--url", help="adres opublikowanej strony, np. https://nazwa.netlify.app")
    ap.add_argument("--folder", help="folder z plikami strony (domyślnie folder repo)")
    ap.add_argument("--zrzuty", help="folder na zrzuty ekranu")
    a = ap.parse_args()

    server = None
    if a.url:
        base = a.url.rstrip("/") + "/"
    else:
        folder = os.path.abspath(a.folder or os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
        port = free_port()
        server = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"], cwd=folder,
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        base = f"http://127.0.0.1:{port}/"
        time.sleep(0.5)
    host = urlparse(base).hostname
    if a.zrzuty:
        os.makedirs(a.zrzuty, exist_ok=True)

    problems, external = [], set()
    def check(label, ok, detail=""):
        print(("OK    " if ok else "BŁĄD  ") + label + (f" ({detail})" if detail else ""))
        if not ok:
            problems.append(label + (f": {detail}" if detail else ""))

    print(f"Test ścieżki: {base}\n")
    b = Browser()
    try:
        # 1. każda strona osobno
        for p in PAGES:
            b.go(base + p, 3.5 if p == "index.html" else 2.0)
            errs, ext = b.collect(host); external |= ext
            check(f"strona {p} otwiera się bez błędów", not errs, "; ".join(errs))
        fonts = b.js("document.fonts.check('16px Barlow') && document.fonts.check('600 16px \"Barlow Semi Condensed\"')")
        check("czcionki Barlow załadowane", bool(fonts))
        b.go(base + "index.html", 3)
        check("czcionki synergy-ui na stronie głównej załadowane", bool(b.js("document.fonts.check('16px Barlow') && document.fonts.check('600 16px \"Barlow Semi Condensed\"')")))
        # js/analityka.js jest na stronie, ale w teście (Chrome bez okna, adres lokalny) PostHog się nie uruchamia
        check("analityka dołączona, w teście wyłączona",
              bool(b.js("!!document.querySelector('script[src^=\"js/analityka.js\"]') && typeof window.posthog === 'undefined'")))
        b.collect(host)

        # 2. ścieżka kalkulatora (B2)
        href = b.js("(document.querySelector('.card-hero a.btn-primary[href=\"kalkulator.html\"], .card-hero a.btn-primary[href=\"/kalkulator\"]')||{}).href")
        check("przycisk na stronie głównej prowadzi do kalkulatora", bool(href))
        if href:
            b.go(href, 2)
            b.js("document.querySelector('a[href=\"oszacuj-koszt.html\"], a[href=\"/oszacuj-koszt\"]').click()"); b.wait(2)
        def walk(target):
            for _ in range(10):
                title = b.js(STEP); b.wait(1.2)
                path = b.js("location.pathname") or ""
                print(f"      krok: {title}")
                # Netlify przepisuje linki na adresy bez .html (/wynik zamiast wynik.html)
                if path.endswith(target) or path.endswith('/' + target[:-5]):
                    return True
            return False
        check("ścieżka kalkulatora dochodzi do wyniku", walk("wynik.html"))
        r = b.js("""({dzis:(document.getElementById('n-dzis')||{}).textContent,
          przyklad:!document.getElementById('dane-przykladowe').hidden, wiersze:document.querySelectorAll('#t-body tr').length})""") or {}
        check("wynik kalkulatora ma liczby z odpowiedzi", bool(r.get("dzis")) and not r.get("przyklad") and r.get("wiersze", 0) > 0,
              f"koszt dziś {r.get('dzis')}, wierszy {r.get('wiersze')}")
        if a.zrzuty:
            b.shot(os.path.join(a.zrzuty, "wynik-1440.png"))
        url_b2 = b.js("location.href")
        errs, ext = b.collect(host); external |= ext
        check("ścieżka kalkulatora bez błędów", not errs, "; ".join(errs))

        # 3. ścieżka wyceny (A)
        b.js("document.getElementById('do-wyceny').click()"); b.wait(2)
        check("ścieżka wyceny dochodzi do wyniku", walk("wycena-wynik.html"))
        r = b.js("""({cena:(document.getElementById('n-cena')||{}).textContent, termin:(document.getElementById('n-termin')||{}).textContent,
          zwrot:(document.getElementById('n-zwrot')||{}).textContent, przyklad:!document.getElementById('dane-przykladowe').hidden})""") or {}
        check("wynik wyceny ma cenę, termin i zwrot", all(r.get(k) for k in ("cena", "termin", "zwrot")) and not r.get("przyklad"),
              f"{r.get('cena')}, {r.get('termin')}, zwrot {r.get('zwrot')}")
        url_a = b.js("location.href") or ""
        leak = [v for v in ["test%40example", "test@example", "Testowy", "Firma+Testowa", "600+100"] if v in url_a]
        check("dane kontaktowe nie trafiają do adresu strony", not leak, ", ".join(leak))
        if a.zrzuty:
            b.shot(os.path.join(a.zrzuty, "wycena-wynik-1440.png"))
        errs, ext = b.collect(host); external |= ext
        check("ścieżka wyceny bez błędów", not errs, "; ".join(errs))

        # 4. telefon
        b.send("Emulation.setDeviceMetricsOverride", width=390, height=844, deviceScaleFactor=2, mobile=True)
        for u in [base + "index.html", url_b2, url_a]:
            b.go(u, 2.5)
            name = urlparse(u).path.rsplit("/", 1)[-1]
            check(f"telefon 390 px: {name} bez przewijania w bok", not b.js("document.documentElement.scrollWidth > innerWidth + 1"))
        if a.zrzuty:
            b.shot(os.path.join(a.zrzuty, "wycena-wynik-390.png"))
        errs, ext = b.collect(host); external |= ext
        check("telefon bez błędów", not errs, "; ".join(errs))
        b.send("Emulation.clearDeviceMetricsOverride")

        # 5. złe dane w adresie
        b.go(base + "wynik.html?transport=%3Cscript%3Ealert(1)%3C/script%3E&osoby=abc", 2)
        r = b.js("({przyklad:!document.getElementById('dane-przykladowe').hidden, s:document.querySelectorAll('main script').length})") or {}
        check("złe dane w adresie wyniku: dane przykładowe, bez wstrzykniętego kodu", r.get("przyklad") and r.get("s") == 0)
        b.go(base + "wycena-wynik.html?ladunek=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E&dlugosc=-5", 2)
        r = b.js("({przyklad:!document.getElementById('dane-przykladowe').hidden, img:document.querySelectorAll('main img[src=x]').length})") or {}
        check("złe dane w adresie wyceny: dane przykładowe, bez wstrzykniętego kodu", r.get("przyklad") and r.get("img") == 0)
        errs, ext = b.collect(host); external |= ext
        check("złe dane w adresie bez błędów", not errs, "; ".join(errs))

        check("strona nie łączy się z zewnętrznymi serwerami", not external, ", ".join(sorted(external)))
    finally:
        b.close()
        if server:
            server.kill()

    print("\nWYNIK: " + ("wszystko działa" if not problems else f"{len(problems)} błędów"))
    for p in problems:
        print("  - " + p)
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
