"""Lokalny serwer podglądu: jak `python -m http.server`, ale każe przeglądarce sprawdzać, czy plik się zmienił.

Użycie: python serve_nocache.py PORT KATALOG
"""
import functools
import http.server
import sys


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # przeglądarka może trzymać kopię, ale przed użyciem pyta serwer (304, gdy plik bez zmian)
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


if __name__ == "__main__":
    port, directory = int(sys.argv[1]), sys.argv[2]
    handler = functools.partial(NoCacheHandler, directory=directory)
    http.server.ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
