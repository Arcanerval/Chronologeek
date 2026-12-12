"""Les couvertures des volumes de comics, pour les fiches d'œuvres.

    py _proto/couvertures.py            télécharge celles qui manquent
    py _proto/couvertures.py --tout     les reprend toutes

`_proto/couvertures.json` (écrit à la main) donne, par identifiant d'entrée, ses
volumes `v` : l'ISBN `i`, les numéros contenus `n`, le libellé `l`. `r` nomme le
recueil quand l'histoire n'est qu'une partie du livre. Les images viennent de
Penguin Random House, qui distribue Titan, Dark Horse et Legendary et sert ses
couvertures par ISBN ; `w` est un fichier de Wikizilla, faute de volume relié.
Fandom et la Grand Comics Database refusent leurs images aux scripts (403).

Un ISBN inconnu rend une image de remplacement de 297 x 449 sans rien signaler :
elle est refusée ici, mais **regarder la couverture posée** — un ISBN faux
d'un chiffre rend le livre d'à côté.

Sortie : `images/couvertures/<isbn>.webp`, 480 px de large au plus.
"""
import io, json, sys, time, urllib.parse, urllib.request
from pathlib import Path
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / 'images' / 'couvertures'
LARGEUR = 480


def lit(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'cover-index-script'}), timeout=60).read()


def source(v):
    if 'i' in v:
        return f"https://images.penguinrandomhouse.com/cover/700jpg/{v['i']}"
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'titles': 'File:' + v['w'],
                                'prop': 'imageinfo', 'iiprop': 'url'})
    p = next(iter(json.loads(lit('https://wikizilla.org/w/api.php?' + q))['query']['pages'].values()))
    return p['imageinfo'][0]['url']


def main():
    SORTIE.mkdir(parents=True, exist_ok=True)
    table = json.loads((RACINE / '_proto' / 'couvertures.json').read_text(encoding='utf-8'))
    tout, fait, rate, vus = '--tout' in sys.argv, 0, [], set()
    for ident, c in table.items():
        for v in c['v']:
            nom = v.get('i') or v['f']
            cible = SORTIE / f'{nom}.webp'
            if nom in vus or (cible.exists() and not tout):
                continue
            vus.add(nom)
            try:
                im = Image.open(io.BytesIO(lit(source(v)))).convert('RGB')
                if im.size in ((297, 449), (297, 448)):
                    raise ValueError('image de remplacement')
                if im.width > LARGEUR:
                    im = im.resize((LARGEUR, round(im.height * LARGEUR / im.width)), Image.LANCZOS)
                im.save(cible, 'WEBP', quality=78, method=6)
                fait += 1
            except Exception as e:
                rate.append(f'{ident} {nom} ({e})')
            time.sleep(.25)
    print(f'{fait} couverture(s) posée(s), {len(rate)} manquée(s)')
    for r in rate:
        print('  ', r)
    return 1 if rate else 0


if __name__ == '__main__':
    sys.exit(main())
