"""La bannière Alien / Predator, sans titre (Niko, 2 janvier 2027).

    py _proto/montage-avp/montage.py <jeu.png> <collection.webp> <sortie.png>

La même paire de têtes existe en deux visuels : en grand, le titre sur les mentons (le jeu) ;
en petit, mentons dégagés (« Collection »). La zone du titre du premier vient du second, mis à
l'échelle et aux couleurs. Rien d'inventé : ni fumée, ni trou noir. Sources dans images/originaux/.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

jeu = Image.open(sys.argv[1]).convert('RGB')
col = Image.open(sys.argv[2]).convert('RGB')
W, BAS = 1920, 984                      # sous 984, le titre de « Collection » commence
H = jeu.height
# x_jeu = sx * x_col + tx : chaque tête a été posée à part
POSES = {'alien': (2.370, 2.106, -1366.2, -11.7), 'predator': (2.379, 2.112, -1469.5, 5.9)}
G = np.asarray(jeu, float) / 255
yy, xx = np.mgrid[0:H, 0:W].astype(float)


def pose(p):
    sx, sy, tx, ty = p
    return np.asarray(col.transform((W, H), Image.AFFINE, (1 / sx, 0, -tx / sx, 0, 1 / sy, -ty / sy), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.1)), float) / 255


def flou(m, r):
    return np.asarray(Image.fromarray((np.clip(m, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), float) / 255


def traits(c):
    """linéaire et sans constante : le noir reste noir, et les blocs de compression ne ressortent pas"""
    l = c.mean(-1, keepdims=True)
    return np.concatenate([c, c * l], -1)


def couleurs(c, zone):
    """les teintes de « Collection » ramenées à celles du jeu, apprises là où les deux sont nets"""
    f = np.stack([flou(c[..., k], 3) for k in range(3)], -1)
    g = np.stack([flou(G[..., k], 3) for k in range(3)], -1)
    m, *_ = np.linalg.lstsq(traits(f[zone]), g[zone], rcond=None)
    return np.clip(traits(c) @ m, 0, 1)


a = couleurs(pose(POSES['alien']), (xx > 420) & (xx < 860) & (yy > 250) & (yy < 600))
p = couleurs(pose(POSES['predator']), (xx > 880) & (xx < 1480) & (yy > 250) & (yy < 600))
cote = np.clip((xx - 862) / 12, 0, 1)[..., None]
fond = a * (1 - cote) + p * cote

# la zone du titre et son halo, bords fondus
boite = lambda x0, y0, x1, y1: ((xx > x0) & (xx < x1) & (yy > y0) & (yy < y1)).astype(float)
m = np.maximum.reduce([boite(572, 596, 1352, 826), boite(890, 790, 1018, 880), boite(556, 826, 1374, H)])
m = flou(m, 9)[..., None]
r = G * (1 - m) + fond * m
# un reste de halo vert du titre, en bas de l'épaule
r *= 1 - .8 * np.exp(-((xx - 612) / 42) ** 2 - ((yy - 972) / 30) ** 2)[..., None]
Image.fromarray((r[:BAS].clip(0, 1) * 255).round().astype('uint8')).save(sys.argv[3])
