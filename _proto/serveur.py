# serveur.py — sert le site comme GitHub Pages, pour vérifier avant de pousser.
#
# http.server ne connaît pas les URL sans extension : /starwars renvoie 404
# alors que le site en ligne sert starwars.html. Toute la navigation de la
# refonte passe par ces URL — sans ce mappage, la vérification locale ne
# prouve rien.
#
# `--faq` ajoute aux données les FAQ proposées, pas encore publiées
# (faq-univers.mjs). Le site sur le disque n'en porte rien.
import http.server, os, socketserver, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8951
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APERCU = os.path.join(RACINE, "_proto", "faq", "apercu") if "--faq" in sys.argv else None


class Pages(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=RACINE, **k)

    def translate_path(self, path):
        chemin = super().translate_path(path)
        if os.path.isdir(chemin):
            index = os.path.join(chemin, "index.html")
            if os.path.exists(index):
                return index
        if not os.path.exists(chemin) and not os.path.splitext(chemin)[1]:
            avec = chemin + ".html"
            if os.path.exists(avec):
                return avec
        return chemin

    def do_GET(self):
        nom = os.path.basename(self.path.split("?")[0])
        plus = APERCU and self.path.startswith("/data/") and os.path.join(APERCU, nom)
        if not plus or not os.path.exists(plus):
            return super().do_GET()
        corps = b""
        for f in (os.path.join(RACINE, "data", nom), plus):
            with open(f, "rb") as h:
                corps += h.read()
        self.send_response(200)
        self.send_header("Content-Type", "text/javascript; charset=utf-8")
        self.send_header("Content-Length", str(len(corps)))
        self.end_headers()
        self.wfile.write(corps)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        code = args[1] if len(args) > 1 else ""
        if str(code).startswith(("4", "5")):
            sys.stderr.write("%s %s\n" % (self.path, code))


class Serveur(socketserver.ThreadingTCPServer):
    # Sans fils d'exécution, une page qui demande trente ressources les obtient
    # une par une : la vérification met des minutes au lieu de secondes.
    allow_reuse_address = True
    daemon_threads = True
    # Cinq connexions en attente par défaut : au-delà, Windows refuse, et l'image manque.
    request_queue_size = 128


with Serveur(("", PORT), Pages) as srv:
    print(f"Chronologeek sur http://localhost:{PORT}/")
    srv.serve_forever()
