"""La planche de l'écran d'arrivée : une vignette debout par univers, dans l'ordre de `var U`.

    py _proto/planche-arrivee.py

Écrit images/arrivee.webp (320 × 480 par univers) et images/arrivee-m.webp, la même
en 224 × 336 pour le téléphone. Un univers de plus demande
sa ligne dans CADRES : (centre x, centre y, hauteur du cadre), en parts de l'image.
"""
import re, sys
from pathlib import Path
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
L, H = 320, 480
CADRES = {
    'sw': (.64, .5, 1), 'mcu': (.5, .42, .72), 'dc': (.64, .5, 1), 'avatar': (.79, .6, .8),
    'startrek': (.22, .5, .9), 'twd': (.51, .45, .85), 'dragonage': (.38, .45, .55),
    'assassinscreed': (.5, .62, .7), 'dcanimation': (.34, .46, .9), 'jurassic': (.52, .5, 1),
    'witcher': (.57, .46, .85), 'residentevil': (.83, .5, .95), 'bladerunner': (.68, .4, .8),
    'monsterverse': (.4, .5, 1), 'borderlands': (.5, .5, 1), 'zelda': (.62, .5, .9),
    'godofwar': (.47, .47, .94), 'avp': (.81, .5, 1), 'pokemon': (.5, .5, 1),
}

univers = re.findall(r'"u":"([^"]+)","total":\d+,"img":"([^"]+)"',
                     (RACINE / 'fr/index.html').read_text(encoding='utf8'))
manque = [u for u, _ in univers if u not in CADRES]
if not univers or manque:
    sys.exit(f'cadres manquants : {manque or "aucun univers lu"}')
planche = Image.new('RGB', (L * len(univers), H))
for k, (u, img) in enumerate(univers):
    im = Image.open(RACINE / img.lstrip('/')).convert('RGB')
    cx, cy, part = CADRES[u]
    h = im.height * part
    w = h * L / H
    x = min(max(cx * im.width - w / 2, 0), im.width - w)
    y = min(max(cy * im.height - h / 2, 0), im.height - h)
    planche.paste(im.resize((L, H), Image.LANCZOS, box=(x, y, x + w, y + h)), (k * L, 0))

petite = planche.resize((224 * len(univers), 336), Image.LANCZOS)
for nom, im, q in (('arrivee', planche, 58), ('arrivee-m', petite, 56)):
    sortie = RACINE / f'images/{nom}.webp'
    im.save(sortie, quality=q, method=6)
    print(f'{sortie.name} : {len(univers)} univers, {sortie.stat().st_size // 1024} Ko')
