#!/usr/bin/env python3
"""L'image du haut de The Walking Dead : Rick dans le troisième panneau (30 décembre 2026).

    uv run --with opencv-python-headless --with pillow --with pymatting python _proto/montage-twd/montage.py <sortie.png>

Sources dans images/originaux/ : twd-montage-base.webp (les panneaux) et twd-montage-rick.webp.
Le tracé suit le sabre et les cheveux de Michonne ; pymatting affine le bord.
"""
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
from pymatting import estimate_alpha_cf, estimate_foreground_ml

O = Path(__file__).resolve().parents[2] / 'images' / 'originaux'
ouvre = lambda n: np.asarray(Image.open(O / n).convert('RGB')).astype(np.float64) / 255
base, rick = ouvre('twd-montage-base.webp'), ouvre('twd-montage-rick.webp')
H, W = base.shape[:2]
X0, X1 = 807, 1195                      # l'intérieur du panneau, entre ses deux montants

# le fond visible du panneau : tout ce qui est au-dessus de Michonne, de sa main et du sabre
FOND = [(X0, 0), (X1, 0), (X1, 241), (1188, 239), (1175, 243), (1165, 239), (1152, 239), (1137, 243), (1122, 240),
        (1110, 245), (1098, 252), (1080, 258), (1065, 268), (1050, 278), (1037, 290), (1025, 305), (1013, 322),
        (1005, 338), (1001, 355), (997, 375), (992, 395), (983, 410), (973, 425), (965, 437), (960, 445), (952, 462),
        (945, 478), (938, 490), (935, 508), (930, 508), (897, 527), (900, 500), (905, 465), (912, 430), (921, 390),
        (929, 356), (936, 330), (940, 318), (938, 305), (941, 298), (941, 290), (935, 282), (925, 280), (915, 282),
        (903, 286), (897, 297), (888, 310), (883, 325), (880, 345), (875, 375), (868, 400), (864, 420), (860, 430),
        (852, 427), (846, 432), (842, 446), (838, 446), (830, 437), (822, 434), (812, 437), (812, 443), (818, 452),
        (824, 465), (829, 478), (826, 488), (819, 497), (815, 510), (814, 520), (X0, 528)]
m = np.zeros((H, W), np.uint8)
cv2.fillPoly(m, [np.array(FOND, np.int32)], 1)
# les montants et le bord haut ne sont pas des contours à affiner : on prolonge le fond au travers
plein = m.copy()
plein[:, X0 - 30:X0] = plein[:, X0:X0 + 1]
plein[:, X1 + 1:X1 + 31] = plein[:, X1:X1 + 1]
k = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
sur_fond = cv2.erode(plein, k(5), borderValue=1)
sur_devant = 1 - cv2.dilate(plein, k(4))
tri = np.full((H, W), .5)
tri[sur_fond == 1] = 0
tri[sur_devant == 1] = 1
z = np.s_[0:560, X0:X1 + 1]
alpha = np.ones((H, W))
alpha[z] = estimate_alpha_cf(base[z], tri[z])
devant = base.copy()
devant[z] = estimate_foreground_ml(base[z], alpha[z])

# Rick : ses yeux à hauteur de ceux des voisins, la bouche entre le sabre et les cheveux ; le revolver reste hors champ
E, CX, CY = .70, 992, 180
r = cv2.warpAffine(rick, np.array([[E, 0, CX - 830 * E], [0, E, CY - 285 * E]]), (W, H), flags=cv2.INTER_AREA)
# le vert du sous-bois passe au brun des autres panneaux
hsv = cv2.cvtColor(r.astype(np.float32), cv2.COLOR_RGB2HSV)
vert = np.clip((hsv[..., 0] - 42) / 18, 0, 1) * np.clip((280 - hsv[..., 0]) / 20, 0, 1)
gris = (r @ [.3, .59, .11])[..., None]
r = r * (1 - vert[..., None]) + gris * [1.0, .86, .72] * vert[..., None]
r = gris * .22 + r * .78
r = np.clip(r * [1.0, .95, .88], 0, 1)
# sa chemise s'assombrit derrière la main et le sabre, qui doivent se lire
r = r * (1 - .5 * np.clip((np.arange(H) - 300) / 130, 0, 1)[:, None, None])
# le bas de chaque panneau se fond dans l'ocre
t = np.clip((np.arange(H) - 330) / 420, 0, 1)[:, None, None] * .5
r = r * (1 - t) + np.array([.60, .43, .26]) * t

a = alpha[..., None]
res = base.copy()
res[z] = (devant * a + r * (1 - a))[z]
Image.fromarray((np.clip(res, 0, 1) * 255 + .5).astype(np.uint8)).save(sys.argv[1])
