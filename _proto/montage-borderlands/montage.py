"""L'image du haut de Borderlands : Handsome Jack, Lilith et Moxxi (1er janvier 2027).

    py _proto/montage-borderlands/montage.py <sortie.png>

Sources dans images/originaux/montages/ : montage-borderlands-lilith-bl3, -jack-bl2 et -moxxi-hd (.webp).
Jack au centre (Niko). Lilith est agrandie juste assez pour sortir du cadre le logo Borderlands 3
de sa source. Filets blancs de la même épaisseur que DC et Jurassic World.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

O = Path(__file__).resolve().parents[2] / 'images' / 'originaux' / 'montages'
ouvre = lambda n: Image.open(O / f'montage-borderlands-{n}.webp').convert('RGB')
W, H, SS = 1920, 1080, 4
G, D = (538, 807), (1380, 1134)     # l'axe des deux filets, en haut et en bas
res = Image.new('RGB', (W, H))


def panneau(n, haut, sx, x, poly):
    """`n` en `haut` px de hauteur, calé en haut, sa place `sx` (part de la largeur) posée en `x`, découpé par `poly`"""
    im = ouvre(n)
    im = im.resize((round(im.width * haut / im.height), haut), Image.LANCZOS)
    c, m = Image.new('RGB', (W, H)), Image.new('L', (W * SS, H * SS))
    c.paste(im, (round(x - sx * im.width), 0))
    ImageDraw.Draw(m).polygon([(a * SS, b * SS) for a, b in poly], fill=255)
    res.paste(c, (0, 0), m.resize((W, H), Image.LANCZOS))


panneau('lilith-bl3', 1262, .635, 325, [(0, 0), (G[0], 0), (G[1], H), (0, H)])
panneau('jack-bl2', H, .5225, 966, [(G[0], 0), (D[0], 0), (D[1], H), (G[1], H)])
panneau('moxxi-hd', H, 0, D[1] - 2, [(D[0], 0), (W, 0), (W, H), (D[1], H)])

filets = Image.new('L', (W * SS, H * SS))
d = ImageDraw.Draw(filets)
for haut, bas in (G, D):
    d.line([(haut * SS, 0), (bas * SS, H * SS)], fill=255, width=6 * SS)
res.paste('white', (0, 0), filets.resize((W, H), Image.LANCZOS))
res.save(sys.argv[1])
