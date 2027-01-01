"""L'image du haut de Borderlands : Handsome Jack, Lilith et Moxxi (1er janvier 2027).

    py _proto/montage-borderlands/montage.py <sortie.png>

Sources dans images/originaux/ : montage-borderlands-jack, -lilith et -moxxi (.webp).
Moxxi, trop nette à côté des deux autres, est adoucie (Niko). Filets blancs de la même
épaisseur que DC et Jurassic World.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

O = Path(__file__).resolve().parents[2] / 'images' / 'originaux'
ouvre = lambda n: Image.open(O / f'montage-borderlands-{n}.webp').convert('RGB')
W, H, SS = 1920, 1080, 4
G, D = (538, 807), (1380, 1134)     # l'axe des deux filets, en haut et en bas
res = Image.new('RGB', (W, H))


def panneau(n, e, sx, sy, x, y, poly, flou=0):
    """`n` à l'échelle `e`, son point (sx, sy) posé en (x, y), découpé par `poly`"""
    im = ouvre(n)
    g, h = sx - x / e, sy - y / e
    print(n, im.size, 'source montrée', [round(v) for v in (g, h, g + W / e, h + H / e)])
    im = im.transform((W, H), Image.AFFINE, (1 / e, 0, g, 0, 1 / e, h), Image.BICUBIC)
    if flou:
        im = im.filter(ImageFilter.GaussianBlur(flou))
    m = Image.new('L', (W * SS, H * SS))
    ImageDraw.Draw(m).polygon([(a * SS, b * SS) for a, b in poly], fill=255)
    res.paste(im, (0, 0), m.resize((W, H), Image.LANCZOS))


panneau('jack', 1.6, 475, 340, 345, 420, [(0, 0), (G[0], 0), (G[1], H), (0, H)])
panneau('lilith', 1.36, 430, 260, 968, 345, [(G[0], 0), (D[0], 0), (D[1], H), (G[1], H)])
k = H / ouvre('moxxi').height
panneau('moxxi', k, 0, 0, D[1] - 1, 0, [(D[0], 0), (W, 0), (W, H), (D[1], H)], flou=1.3)

filets = Image.new('L', (W * SS, H * SS))
d = ImageDraw.Draw(filets)
for haut, bas in (G, D):
    d.line([(haut * SS, 0), (bas * SS, H * SS)], fill=255, width=6 * SS)
res.paste('white', (0, 0), filets.resize((W, H), Image.LANCZOS))
res.save(sys.argv[1])
