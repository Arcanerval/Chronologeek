#!/usr/bin/env python3
"""Les versions légères des images du site (22 décembre 2026).

    py _proto/images-legeres.py            ce qui manque ou a changé
    py _proto/images-legeres.py --verifie  dit seulement ce qui manque

Une image posée dans images/ reste l'original. Pour chacune que le site nomme :

    images/p/   400 px de large   vignette d'œuvre (affichée 82 à 200 px)
    images/m/  1000 px de large   plaque d'ère, case d'accueil (290 à 520 px)
    images/n/   360 px de large   case du menu Univers (116 à 171 px)
    images/h/  le carré central   bannière du haut sur téléphone : l'écran est
               en hauteur, il n'en montre que le milieu
               (l'image entière pour ENTIERES : la voie choisie la décale)

`publier.mjs` le lance tout seul ; `images-legeres.mjs` pose les adresses dans
les pages. Sans version légère, une page garde l'original : rien ne casse.
"""
import hashlib
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ICI = Path(__file__).resolve().parent
IMAGES = ICI.parent / 'images'
REGISTRE = ICI / 'images-legeres.json'
NOM = re.compile(r'/images/([A-Za-z0-9_.-]+)\.webp')
# au téléphone, `pages.css` choisit l'endroit montré : une bande par voie (DC), Kirk (Star Trek), Rick et Michonne (TWD), Deckard (Blade Runner), l'Alien ou le Predator selon la voie
ENTIERES = {'dcmultivers', 'dcanimation', 'startrek', 'twd', 'bladerunnertimeline', 'alienpredatortimeline', 'zelda'}
FOND = re.compile(r'\.ln-bg\{[^}]*url\(/images/([A-Za-z0-9_.-]+)\.webp\)')


def nommees():
    toutes, fonds, menu = set(), set(), set()
    for f in [*ICI.glob('e-*.html'), *ICI.glob('data*.js'), *ICI.glob('*.mjs')]:
        t = f.read_text(encoding='utf-8', errors='ignore')
        toutes.update(NOM.findall(t))
        fonds.update(FOND.findall(t))
        if f.name == 'e-accueil.html':      # le fond tournant de l'accueil
            for ligne in t.splitlines():
                if ligne.lstrip().startswith('var U=['):
                    fonds.update(NOM.findall(ligne))
                    menu.update(NOM.findall(ligne))
    # les deux planches de l'écran d'arrivée ont déjà leur version de téléphone
    return toutes - {'arrivee', 'arrivee-m'}, fonds, menu


def plan(w, h, fond, menu=False):
    """Les versions utiles à une image de w × h."""
    out = {}
    if w > 500:
        out['p'] = 400
    if w > 1100:
        out['m'] = 1000
    if menu and w > 400:
        out['n'] = 360
    if fond and w > h * 1.15:
        out['h'] = min(w, h)
    return out


def traite(nom, fond, menu, avant, verifie):
    from PIL import Image
    src = IMAGES / f'{nom}.webp'
    if not src.exists():
        return nom, None, 0
    octets = src.read_bytes()
    marque = hashlib.md5(octets).hexdigest()[:10]
    with Image.open(src) as im:
        w, h = im.size
        if getattr(im, 'is_animated', False):
            return nom, None, 0
        voulu = plan(w, h, fond, menu)
        if not voulu:
            return nom, None, 0
        a_jour = avant and avant.get('de') == marque and set(avant['v']) == set(voulu) \
            and all((IMAGES / k / f'{nom}.webp').exists() for k in voulu)
        if a_jour:
            return nom, avant, 0
        if verifie:
            return nom, avant, 1
        im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
        gardees = []
        for k, large in voulu.items():
            if k == 'h':
                entiere = nom in ENTIERES
                x = 0 if entiere else (w - large) // 2
                v = im if entiere else im.crop((x, 0, x + large, h))
                if h > 960:
                    v = v.resize((round(v.width * 960 / h), 960), Image.LANCZOS)
            else:
                v = im.resize((large, round(h * large / w)), Image.LANCZOS)
            dest = IMAGES / k / f'{nom}.webp'
            dest.parent.mkdir(exist_ok=True)
            q = 72 if k in 'hn' else 78
            v.save(dest, 'WEBP', quality=q, method=6)
            # la bannière est ce qu'un téléphone attend : 130 Ko au plus, 200 entière
            while k == 'h' and dest.stat().st_size > (200_000 if nom in ENTIERES else 130_000) and q > 50:
                q -= 6
                v.save(dest, 'WEBP', quality=q, method=6)
            gardees.append(k)
        return nom, {'de': marque, 'v': gardees}, 1


def main():
    verifie = '--verifie' in sys.argv
    toutes, fonds, menu = nommees()
    avant = json.loads(REGISTRE.read_text(encoding='utf-8')) if REGISTRE.exists() else {}
    with ThreadPoolExecutor(6) as pool:
        r = list(pool.map(lambda n: traite(n, n in fonds, n in menu, avant.get(n), verifie), sorted(toutes)))
    n = sum(x[2] for x in r)
    if verifie:
        print(f'{n} image(s) sans version légère à jour')
        return 1 if n else 0
    table = {nom: e for nom, e, _ in r if e}
    # celles qui n'ont pas de vignette légère : le script de page doit les savoir
    table['_sans'] = [nom for nom, e, _ in r if (IMAGES / f'{nom}.webp').exists() and not (e and 'p' in e['v'])]
    REGISTRE.write_text('{\n' + ',\n'.join(f'{json.dumps(k)}: {json.dumps(v)}' for k, v in table.items()) + '\n}\n',
                        encoding='utf-8', newline='\n')
    print(f'{n} image(s) allégée(s), {len(table) - 1} au registre')
    return 0


sys.exit(main())
