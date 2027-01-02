"""La banniere Alien / Predator, sans titre ni fumee (Niko, 2 janvier 2027) : les deux tetes
agrandies derriere les deux profils, le bas fondu au noir. Ecrit en 2000 px, a reduire a 1 920.

    py _proto/montage-avp/montage.py images/originaux/alienpredatortimeline-2027-01-02.webp 1.62 <sortie.png>
"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
src=Image.open(sys.argv[1]).convert('RGB');W,H=src.size
k=float(sys.argv[2]);out=sys.argv[3];dy=int(sys.argv[4]) if len(sys.argv)>4 else 0
def poly(pts,r=1.6):
    m=Image.new('L',(W*2,H*2),0);ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in pts],fill=255)
    return np.asarray(m.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(r)),float)/255
g=[(0,0),(418,0),(440,40),(468,82),(494,122),(520,152),(552,182),(585,216),(612,250),(634,288),(648,326),(658,366),(663,410),(661,460),(655,505),(645,560),(632,610),(618,662),(626,688),(612,706),(612,745),(596,756),(580,790),(566,850),(548,868),(560,1125),(0,1125)]
d=[(2000,0),(1480,0),(1462,45),(1440,100),(1420,150),(1400,195),(1384,245),(1374,300),(1366,360),(1368,425),(1372,460),(1372,505),(1380,540),(1408,572),(1440,560),(1478,600),(1484,650),(1500,694),(1476,740),(1444,790),(1452,830),(1500,900),(1560,985),(1640,1125),(2000,1125)]
fg=np.maximum(poly(g),poly(d))[...,None]
a=np.asarray(src,float)
# les deux tetes, agrandies, derriere les deux profils
cx,cy=1000,0
b=src.crop((600,0,1440,486));bw,bh=round(b.width*k),round(b.height*k)
b=b.resize((bw,bh),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,60,2))
c=Image.new('RGB',(W,H));c.paste(b,(round(cx+(600-cx)*k),dy));c=np.asarray(c,float)
y=np.arange(H)[:,None,None]
s=lambda v,p,q:np.clip((v-p)/(q-p),0,1)**2*(3-2*np.clip((v-p)/(q-p),0,1))
fond=c*(1-s(y,(dy+bh)*.66,(dy+bh)*.985))
# les flammes du bas a gauche restent, et s'eteignent vers le milieu
x=np.arange(W)[None,:,None]
fl=s(y,770,900)*(1-s(x,545,662))
fond=fond*(1-fl)+a*fl
r=a*fg+fond*(1-fg)
Image.fromarray(r.clip(0,255).astype('uint8')).save(out)
