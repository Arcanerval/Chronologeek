# panneau : fichier, echelle (hauteur source -> k fois la hauteur), centre x du sujet dans la source (0-1), centre x voulu dans l'image (0-1), decalage haut (0-1 de la hauteur source), miroir
import sys
from PIL import Image,ImageDraw
W,H=1920,1080;SS=4;Z=W/1600
def panneau(base,poly,f,k,sx,cx,oy=0,mir=False):
    im=Image.open(f).convert('RGB')
    if mir: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    e=H*k/im.height;im=im.resize((round(im.width*e),round(im.height*e)),Image.LANCZOS)
    x=round(cx*W-sx*im.width);y=-round(oy*im.height)
    g=min(p[0] for p in poly)*W;d=max(p[0] for p in poly)*W
    print(f,'agrandi x%.2f'%e,'OK' if x<=g+1 and x+im.width>=d-1 and y+im.height>=H else 'TROU gauche %d droite %d bas %d'%(x-g,d-x-im.width,H-y-im.height))
    c=Image.new('RGB',(W,H));c.paste(im,(x,y))
    m=Image.new('L',(W*SS,H*SS));ImageDraw.Draw(m).polygon([(a*W*SS,b*H*SS) for a,b in poly],fill=255)
    base.paste(c,(0,0),m.resize((W,H),Image.LANCZOS))
def montage(out,a,b,c,L=((.395,.197),(.604,.801))):
    (g,h),(m,n)=L
    B=Image.new('RGB',(W,H))
    for p,x in(([(0,0),(g,0),(h,1),(0,1)],a),([(g,0),(m,0),(n,1),(h,1)],b),([(m,0),(1,0),(1,1),(n,1)],c)):panneau(B,p,*x)
    l=Image.new('L',(W*SS,H*SS));d=ImageDraw.Draw(l)
    for u,v in L:d.line([(u*W*SS,-9),(v*W*SS,H*SS+9)],fill=255,width=round(5*Z*SS))
    B.paste('white',(0,0),l.resize((W,H),Image.LANCZOS));B.save(out)
O='images/originaux/montages/'
S=sys.argv[1]+'/'
N=O+'montage-'
# DC : Batman et Superman (BvS) détourés, ils débordent de leur bande par-dessus les filets.
# Contours relevés à la main sur montage-bvs.webp (2000 x 1125), côté extérieur seulement :
# à l'intérieur de la bande, la photo est au même endroit dessous.
BAT=[(86,1130),(98,1060),(112,1000),(126,935),(141,880),(156,820),(176,770),(206,715),(246,670),(291,630),(341,590),(371,565),(386,550),(404,515),(419,485),(441,455),(470,452),(520,458),(562,462),(564,435),(576,400),(596,360),(616,335),(621,312),(631,275),(646,245),(666,215),(696,183),(721,155),(746,125),(760,104),(790,121),(820,146)]
SUP=[(1400,157),(1440,161),(1480,179),(1520,206),(1549,241),(1573,276),(1588,296),(1602,326),(1604,360),(1598,400),(1595,430),(1582,470),(1567,505),(1557,527),(1562,555),(1577,590),(1598,613),(1625,623),(1650,623),(1690,641),(1730,671),(1769,711),(1799,733),(1833,761),(1858,801),(1883,871),(1903,931),(1923,991),(1938,1061),(1949,1130)]
def lisse(P,n=8):
    r=[]
    for i in range(len(P)-1):
        p0,p1,p2,p3=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,len(P)-1)]
        for j in range(n):
            t=j/n
            r.append(tuple(.5*(2*p1[c]+(p2[c]-p0[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t*t+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*t**3) for c in(0,1)))
    return r+[P[-1]]
def bvs(out,k=.85,sx=.545):
    from PIL import ImageFilter
    src=Image.open(N+'bvs.webp').convert('RGB');e=H*k/src.height
    f=src.resize((round(src.width*e),round(H*k)),Image.LANCZOS);X,Y=round(W/2-sx*f.width),H-f.height
    fond=Image.new('RGB',(W,H));fond.paste(f,(X,Y))
    # le haut manque : pluie prise à gauche de Batman, fondue avant la pointe de l'oreille
    pl=src.crop((0,0,620,320));q=480*Z/620;pl=pl.resize((round(480*Z),round(320*q)),Image.LANCZOS)
    m=Image.new('L',pl.size)
    for y in range(pl.height):m.paste(max(0,min(255,round(255*(Y+58*Z-y)/(50*Z)))),(0,y,pl.width,y+1))
    fond.paste(pl,(W//2-round(240*Z),0),m)
    B=Image.open(out).convert('RGB');L=((.395,.197),(.604,.801))
    c=Image.new('L',(W*SS,H*SS));ImageDraw.Draw(c).polygon([(.395*W*SS,0),(.604*W*SS,0),(.801*W*SS,H*SS),(.197*W*SS,H*SS)],fill=255)
    B.paste(fond,(0,0),c.resize((W,H),Image.LANCZOS))
    l=Image.new('L',(W*SS,H*SS));d=ImageDraw.Draw(l)
    for u,v in L:d.line([(u*W*SS,-9),(v*W*SS,H*SS+9)],fill=255,width=round(5*Z*SS))
    B.paste('white',(0,0),l.resize((W,H),Image.LANCZOS))
    c=Image.new('L',(W*SS,H*SS));d=ImageDraw.Draw(c)
    for P,fin in((BAT,[(900,250),(900,1130)]),(SUP,[(1250,1130),(1250,200)])):
        d.polygon([((X+x*e)*SS,(Y+y*e)*SS) for x,y in lisse(P)+fin],fill=255)
    c=c.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.7*Z))
    B.paste(fond,(0,0),c);B.save(out)
montage(S+'dc.png',(N+'arrow.webp',1.04,.4,.14),(N+'bvs.webp',1,.57,.5),(N+'superman.webp',1.05,.5,.845,.02))
bvs(S+'dc.png')
# DC Animation : triangle du milieu inversé et centré (Niko), Wonder Woman entre, Supergirl sort.
montage(S+'dca.png',(N+'jlu.webp',1,.353,0),(N+'constantine.webp',1.1,.47,.5,.0),(N+'arkhamknight.webp',1,.64,.857),((.239,.4375),(.761,.5625)))
# Un bout de cape de Red Tornado dépassait en haut à gauche : recouvert avec le ciel d'à côté.
im=Image.open(S+'dca.png').convert('RGB')
r=lambda v:round(v*Z)
def raye(y0,y1):return im.crop((0,r(y0),r(42),r(y1))).resize((r(42),1),Image.BOX)
haut,bas=raye(34,44),raye(108,118)
for y in range(r(44),r(108)):im.paste(Image.blend(haut,bas,(y-r(44))/(r(108)-r(44))),(0,y))
im.save(S+'dca.png')
for n in('dc','dca'):Image.open(S+n+'.png').save('_proto/montage-dc/'+n+'.webp',quality=92,method=6)
