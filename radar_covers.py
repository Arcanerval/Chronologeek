"""Les couvertures des comics et romans du radar.

`radar.py` appelle `pose()` en fin de course. Une sortie sans affiche TMDB reçoit `cover`,
le chemin d'une image du site :

1. `images/radar/<univers>-<titre>.webp`, si elle y est déjà : jamais reprise. Un fichier
   déposé à la main sous ce nom gagne donc toujours.
2. sinon elle est téléchargée : adresse relevée par la source (`note()`), visuel de presse
   écrit dans PRESSE, ou couverture de Penguin Random House par l'ISBN de Wookieepedia.
3. sinon l'image de la série ou de l'univers (REPLI), en attendant la vraie.

Fandom, marvel.com et la recherche de Penguin Random House refusent les scripts : ne pas
contourner. **Regarder chaque couverture neuve** : un ISBN faux d'un chiffre rend le livre
d'à côté.
"""
import io
import re
import unicodedata
from pathlib import Path

import requests

RACINE = Path(__file__).resolve().parent
DOSSIER = RACINE / "images" / "radar"
UA = {"User-Agent": "Chronologeek-Radar/1.0 (+https://chronologeek.app)"}
LARGEUR = 480
PRH = "https://images.penguinrandomhouse.com/cover/700jpg/"
_vu = {}

# Visuels de presse, quand ni l'éditeur ni le wiki ne donnent d'adresse lisible.
PRESSE = {
    "starwars-ahsoka-escape-from-thrawn-1": "https://www.comicsbeat.com/wp-content/uploads/2026/10/Star-Wars-Ahsoka-Escape-from-Thrawn-1-600x910.jpeg",
    "starwars-ahsoka-escape-from-thrawn-2": "https://aiptcomics.com/wp-content/uploads/2026/11/STWAHSOKATHRAWN2027002_cov.jpg",
}

# En attendant la vraie couverture : (univers, motif du titre, image du site).
REPLI = [
    ("starwars", r"ahsoka", "/images/ahsoka.webp"),
    ("bladerunner", r"tokyo nexus", "/images/tokyonexus.webp"),
    ("monsterverse", r"monarch", "/images/monarchlegacyofmonsters.webp"),
    ("residentevil", r"requiem", "/images/requiem.webp"),
    ("avatar", r"tempest of sonam", "/images/avatar.webp"),
    ("godofwar", r"", "/images/gowragnarok.webp"),
]


def cle(uni, titre):
    t = unicodedata.normalize("NFKD", titre).encode("ascii", "ignore").decode().lower()
    return uni + "-" + re.sub(r"[^a-z0-9]+", "-", t.replace("'", "")).strip("-")


def note(uni, titre, url):
    """Une source a vu passer l'adresse de la couverture."""
    if url and url.startswith("https://"):
        _vu.setdefault(cle(uni, titre), url)


def _isbn(titres):
    """Les ISBN que Wookieepedia écrit dans la fiche du livre."""
    out = {}
    for i in range(0, len(titres), 20):
        r = requests.get("https://starwars.fandom.com/api.php", timeout=45, headers=UA, params={
            "action": "query", "prop": "revisions", "rvprop": "content", "rvslots": "main",
            "redirects": 1, "format": "json", "formatversion": 2, "titles": "|".join(titres[i:i + 20])})
        r.raise_for_status()
        q = r.json().get("query", {})
        vers = {x["to"]: x["from"] for x in q.get("redirects", [])}
        for p in q.get("pages", []):
            txt = ((p.get("revisions") or [{}])[0].get("slots", {}).get("main", {}) or {}).get("content", "")
            m = re.search(r"\|\s*isbn\s*=[^\n]*?(97[89][\d-]{10,14})", txt)
            if m:
                out[vers.get(p["title"], p["title"])] = re.sub(r"\D", "", m.group(1))
    return out


def _telecharge(url, cible):
    from PIL import Image
    r = requests.get(url, timeout=40, headers=UA)
    r.raise_for_status()
    im = Image.open(io.BytesIO(r.content)).convert("RGB")
    # 297 x 449 : l'image de remplacement d'un ISBN inconnu. Une couverture est toujours debout.
    if im.size in ((297, 449), (297, 448)) or im.height < im.width * 1.2 or im.width < 180:
        raise ValueError(f"pas une couverture ({im.width} x {im.height})")
    if im.width > LARGEUR:
        im = im.resize((LARGEUR, round(im.height * LARGEUR / im.width)), Image.LANCZOS)
    DOSSIER.mkdir(parents=True, exist_ok=True)
    im.save(cible, "WEBP", quality=80, method=6)


def pose(entrees, log):
    sans = [e for e in entrees if not e.get("poster")]
    manque = [e for e in sans if not (DOSSIER / (cle(e["universe"], e["title"]) + ".webp")).exists()]
    try:
        isbn = _isbn([e["wiki"] for e in manque if e.get("wiki") and e["universe"] == "starwars"])
    except Exception as ex:
        isbn = {}
        log(f"Couvertures : Wookieepedia illisible — {str(ex)[:80]}")
    neuves, rate, repli = [], [], []
    for e in sans:
        k = cle(e["universe"], e["title"])
        cible = DOSSIER / f"{k}.webp"
        if not cible.exists():
            url = _vu.get(k) or PRESSE.get(k) or (PRH + isbn[e["wiki"]] if e.get("wiki") in isbn else "")
            if url:
                try:
                    _telecharge(url, cible)
                    neuves.append(k)
                except Exception as ex:
                    rate.append(f"{k} ({str(ex)[:60]})")
        if cible.exists():
            e["cover"] = f"/images/radar/{k}.webp"
            continue
        for uni, motif, image in REPLI:
            if uni == e["universe"] and re.search(motif, e["title"], re.I):
                e["cover"] = image
                repli.append(k)
                break
    log(f"Couvertures : {len(neuves)} neuve(s), {len(repli)} en attente"
        + (f" — à regarder : {', '.join(neuves)}" if neuves else "")
        + (f" — échec : {', '.join(rate)}" if rate else ""))
