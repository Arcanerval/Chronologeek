"""L'image du haut de Borderlands : Handsome Jack, Lilith et Moxxi (1er janvier 2027).

    py _proto/montage-borderlands/montage.py <sortie.png>

Sources dans images/originaux/ : montage-borderlands-base.webp (trois panneaux, gros montants
jaunes, Zane à droite) et montage-borderlands-moxxi.webp, qui remplace Zane. Jack et Lilith
sont agrandis de 3,5 % : ils couvrent les montants jaunes, refaits en filets blancs de la
même épaisseur que DC et Jurassic World.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

O = Path(__file__).resolve().parents[2] / 'images' / 'originaux'
base = Image.open(O / 'montage-borderlands-base.webp').convert('RGB')
moxxi = Image.open(O / 'montage-borderlands-moxxi.webp').convert('RGB')
W, H, SS = 1920, 1080, 4
E = W / base.width
# l'axe des deux montants, en haut et en bas
G, D = (561 * E, 841 * E), (1437 * E, 1181 * E)


def pose(im, e, ax, x, y=0):
    """`im` à l'échelle `e`, son abscisse `ax` posée en `x`, son haut en `y`"""
    return im.transform((W, H), Image.AFFINE, (1 / e, 0, ax - x / e, 0, 1 / e, -y / e), Image.BICUBIC)


def panneau(im, poly):
    m = Image.new('L', (W * SS, H * SS))
    ImageDraw.Draw(m).polygon([(x * SS, y * SS) for x, y in poly], fill=255)
    res.paste(im, (0, 0), m.resize((W, H), Image.LANCZOS))


K = E * 1.035
res = Image.new('RGB', (W, H))
panneau(pose(base, K, 0, 0), [(0, 0), (G[0], 0), (G[1], H), (0, H)])
panneau(pose(base, K, 1010, 1010 * E), [(G[0], 0), (D[0], 0), (D[1], H), (G[1], H)])
k = H / moxxi.height
panneau(pose(moxxi, k, 0, D[1] - 1), [(D[0], 0), (W, 0), (W, H), (D[1], H)])

filets = Image.new('L', (W * SS, H * SS))
d = ImageDraw.Draw(filets)
for haut, bas in (G, D):
    d.line([(haut * SS, 0), (bas * SS, H * SS)], fill=255, width=6 * SS)
res.paste('white', (0, 0), filets.resize((W, H), Image.LANCZOS))
res.save(sys.argv[1])
