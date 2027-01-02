#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Chronologeek — Radar des sorties
Agrège les sorties à venir (Star Wars, Marvel, DC, Avatar, Star Trek,
The Walking Dead, Assassin's Creed) depuis
plusieurs sources, croise avec les timelines déjà en ligne, et génère
radar.html.

Chaque source est isolée : si l'une casse, les autres continuent.
"""

import os, re, sys, json, html, hashlib, datetime, time, traceback
try:
    from zoneinfo import ZoneInfo
    TZ = ZoneInfo("Europe/Paris")
except Exception:
    TZ = None
import requests
from bs4 import BeautifulSoup

import radar_covers

TODAY = datetime.date.today()
HORIZON = TODAY + datetime.timedelta(days=540)   # on regarde 18 mois devant
# De combien la première sortie mondiale peut précéder la sortie US ou FR.
# Six semaines couvrent les avant-premières et les marchés qui ouvrent en
# avance ; au-delà, la sortie américaine n'est plus « à venir » pour personne.
FILM_LOOKBACK = datetime.timedelta(days=45)
TMDB_KEY = os.environ.get("TMDB_KEY", "")
UA = {"User-Agent": "Chronologeek-Radar/1.0 (+https://chronologeek.app)"}
# Fandom bloque les user-agents non navigateurs (403) : on se présente autrement
UA_BROWSER = {
    "User-Agent": ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                   "(KHTML, like Gecko) Chrome/126.0 Safari/537.36"),
    "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

UNIVERSES = {
    "starwars": {"label": "Star Wars",     "color": "#4d9fff", "file": "starwars.html"},
    "marvel":   {"label": "Marvel",        "color": "#e23636", "file": "marvel.html"},
    "dc":       {"label": "DC",            "color": "#f5c842", "file": "dc.html"},
    "avatar":   {"label": "Avatar",        "color": "#7dd3fc", "file": "avatar.html"},
    "startrek": {"label": "Star Trek",     "color": "#b48cf2", "file": "startrek.html"},
    "twd":      {"label": "The Walking Dead", "color": "#a8bf4f", "file": "walkingdead.html"},
    "assassinscreed": {"label": "Assassin's Creed", "color": "#d4a02c",
                       "file": "assassinscreed.html"},
    "witcher":  {"label": "The Witcher", "color": "#b0bec5", "file": "witcher.html"},
    "bladerunner": {"label": "Blade Runner", "color": "#ff5f1f", "file": "bladerunner.html"},
    "monsterverse": {"label": "Monsterverse", "color": "#d946ef", "file": "monsterverse.html"},
    "residentevil": {"label": "Resident Evil", "color": "#dc0000", "file": "residentevil.html"},
    # Branché le 13 décembre 2026 (demandé par Niko) : la suite de Rebirth est
    # annoncée sans date (TMDB 1714034). La carte entre le jour où elle en aura une.
    "jurassic": {"label": "Jurassic World", "color": "#45c46b", "file": "jurassicworld.html"},
    # Rien de daté aujourd'hui : Steam et Dark Horse les surveillent, et leur
    # agenda doit exister, la page « À venir » proposant de s'y abonner.
    "borderlands": {"label": "Borderlands", "color": "#ffe600", "file": "borderlands.html"},
    "zelda": {"label": "The Legend of Zelda", "color": "#43b02a", "file": "zelda.html"},
    "godofwar": {"label": "God of War", "color": "#ff9a1f", "file": "godofwar.html"},
    # Branché le 13 décembre 2026, à sa publication : 20th Century Studios et FX
    # (TMDB), Marvel Comics (le calendrier de marvel.com), Steam.
    "avp": {"label": "Alien / Predator", "color": "#a8f20c", "file": "alienpredator.html"},
}

# Sociétés recherchées par nom sur TMDB (les IDs sont résolus automatiquement)
TMDB_COMPANY_NAMES = {
    "starwars": ["Lucasfilm"],
    "marvel":   ["Marvel Studios", "Marvel Television", "Marvel Entertainment"],
    "dc":       ["DC Studios", "DC Films", "DC Entertainment", "DC Comics"],
    "avatar":   ["Avatar Studios", "Nickelodeon Animation Studio"],
    # AMC Studios produit toute la franchise, Skybound est la maison de Robert
    # Kirkman : ni l'une ni l'autre ne designe l'univers a elle seule, d'ou le
    # garde-fou de titre ci-dessous.
    "twd":      ["AMC Studios", "AMC Networks", "Skybound Entertainment"],
    # Ubisoft Film & Television porte les trois series Netflix ; « Ubisoft »
    # tout court ramene en plus les studios de jeux, qui produisent Rayman,
    # Splinter Cell, Far Cry et Mythic Quest. D'ou le garde-fou de titre
    # ci-dessous, comme pour Avatar et The Walking Dead.
    "assassinscreed": ["Ubisoft Film & Television", "Ubisoft"],
    # Alcon tient la franchise depuis 2049 — Black Lotus, puis Blade Runner 2099
    # (tv/171802), la raison de cette ligne. Il produit aussi tout le reste de
    # son catalogue : d'ou le garde-fou de titre ci-dessous.
    "bladerunner": ["Alcon Entertainment", "Alcon Television Group"],
    # Legendary porte le Monsterverse depuis Godzilla (2014), et Godzilla x Kong:
    # Supernova (movie/1288438, mars 2027) est la raison de cette ligne. Il
    # produit aussi Dune, Pacific Rim et le reste : garde-fou de titre ci-dessous.
    "monsterverse": ["Legendary Pictures", "Legendary Television"],
    # Universal et Amblin portent les films, DreamWorks Animation les séries
    # (Camp Cretaceous, Chaos Theory). Tous trois produisent bien plus que la
    # franchise : garde-fou de titre ci-dessous.
    "jurassic": ["Universal Pictures", "Amblin Entertainment", "DreamWorks Animation"],
    # 20th Century Studios porte les films (Romulus, Badlands), FX la série Alien:
    # Earth et sa saison 2. Les deux produisent bien plus : garde-fou ci-dessous.
    "avp": ["20th Century Studios", "FX Productions"],
}

# Quand la société couvre plus large que l'univers, le titre doit encore
# répondre à ce motif. **Nickelodeon Animation Studio produit tout le catalogue
# de la chaîne**, et « Avatar Studios » seul ne suffit pas : c'est Nickelodeon
# qui porte Seven Havens. Tant que le radar ne demandait que les séries dont la
# première est à venir, ça ne se voyait pas — il y en a peu. La lecture des
# épisodes interroge `air_date`, donc toutes celles qui diffusent, et
# SpongeBob SquarePants, The Patrick Star Show et Rock, Paper, Scissors sont
# arrivés au radar Avatar : douze épisodes le 13 août 2026.
#
# Lucasfilm, Marvel Studios et DC Studios ne désignent qu'un univers : eux
# n'ont pas besoin de garde-fou. C'est la même idée que `ST_TITRE`, que Star
# Trek applique à sa recherche par titre pour la même raison.
UNIVERS_TITRE = {
    "avatar": re.compile(r"\b(avatar|korra|aang|airbender)\b", re.I),
    # AMC Studios et AMC Networks portent Mad Men, Breaking Bad, Interview with
    # the Vampire et le reste du catalogue de la chaine : sans ce motif, la
    # lecture des episodes ramene toute la grille AMC au radar The Walking Dead.
    # Les quinze oeuvres de la timeline disent toutes « Walking Dead » —
    # « Fear the… », « Tales of the… », « The Walking Dead: Dead City ».
    "twd": re.compile(r"\bwalking dead\b", re.I),
    # Ubisoft produit tout son catalogue : sans ce motif, Rayman Minis,
    # Splinter Cell: Deathwatch, Side Quest et Mythic Quest arrivent au radar
    # Assassin's Creed. L'apostrophe est facultative — TMDB ecrit les deux.
    "assassinscreed": re.compile(r"\bassassin.?s creed\b", re.I),
    # Alcon produit The Expanse, Prisoners et le reste : seul ce qui s'appelle
    # « Blade Runner » entre au radar de la saga.
    "bladerunner": re.compile(r"\bblade runner\b", re.I),
    # Legendary produit Dune et Pacific Rim : seul ce qui nomme un Titan, Monarch
    # ou Skull Island entre au radar du Monsterverse.
    "monsterverse": re.compile(r"\b(godzilla|kong|monarch|monsterverse|skull island)\b", re.I),
    # Universal, Amblin et DreamWorks produisent tout leur catalogue : seul ce
    # qui s'appelle « Jurassic » entre au radar de la franchise.
    "jurassic": re.compile(r"\bjurassic\b", re.I),
    # 20th Century et FX produisent tout leur catalogue (Avatar, The Bear, Shōgun…) :
    # seul ce qui nomme la franchise entre au radar d'Alien / Predator.
    "avp": re.compile(r"\b(alien|aliens|predator|predators|prometheus)\b", re.I),
}


def hors_univers(uni, titre):
    """Un titre que la société a rapporté mais que l'univers ne reconnaît pas."""
    motif = UNIVERS_TITRE.get(uni)
    return bool(motif) and not motif.search(titre or "")

# Exclusions : jamais canon ou hors périmètre. Motifs testés sur "titre + type".
EXCLUDE = {
    # « A Novel Based on the Animated Film » est une novélisation qui ne dit pas
    # son nom : le motif noveli[sz]ation ne l'attrape pas. Même chose pour les
    # livres dérivés qui mettent le film entre parenthèses après leur titre
    # (« Meet Team Avatar (Avatar Aang: The Last Airbender) ») : le film cité
    # ainsi n'est jamais l'œuvre elle-même, c'est toujours un produit dérivé.
    # Les « Junior Novel » sont des romans pour enfants, hors périmètre. La
    # littérature young adult reste, elle : seules ses novélisations sautent,
    # attrapées par les motifs ci-dessus. Ne pas mordre sur les « Graphic
    # Novel », qui restent aussi.
    "avatar":   [r"noveli[sz]ation", r"a novel based on",
                 r"\(avatar aang: the last airbender\)",
                 r"junior novel"],
    # Visions Presents – The Ninth Jedi n'est pas canon. « The Book of Boba
    # Fett 1 » et les suivants ne sont pas non plus des sorties : c'est le
    # comic qui adapte la série, chapitre par chapitre, et la série est déjà
    # au guide. Le chiffre du numéro suffit à les distinguer — la série,
    # elle, n'en porte pas.
    # « The Hero Awakens » est un documentaire Disney+ sur le tournage de 1977
    # (Lucasfilm, mai 2027) : il parle de la saga, il n'en est pas. Ecarte le
    # 6 decembre 2026, demande par Niko.
    "starwars": [r"\blego\b", r"noveli[sz]ation", r"the ninth jedi",
                 r"\bthe book of boba fett \d", r"\bthe hero awakens\b"],
    # « Spidey and the Avengers: Halloween Team-Up! » est un special de
    # « Spidey and His Amazing Friends », l'animation prescolaire de Disney
    # Junior : hors du perimetre du guide, qui suit le MCU. Meme regle que
    # Teen Titans Go! et My Adventures with Superman cote DC. Le motif porte
    # sur « spidey », qui ne designe que cette serie — le guide ecrit
    # « Spider-Man » partout ailleurs.
    # « Iron Man and His Awesome Friends » est la serie suivante de Disney
    # Junior, meme regle (30 octobre 2026).
    # « The vigilante » et « Avengers:dark tomorrow(roblox) » sont des films de
    # fans rattaches a Marvel Studios sur TMDB (2 janvier 2027, demande par
    # Niko). « roblox » arretera les suivants du meme genre.
    "marvel":   [r"\blego\b", r"\bspidey\b", r"\bawesome friends\b",
                 r"^the vigilante\b", r"\bdark tomorrow\b", r"\broblox\b"],
    # Batman: Knightfall est un film d'animation du Tomorrowverse, hors du
    # périmètre du guide : la timeline DC suit les Elseworlds, l'Arrowverse,
    # le DCEU et le DCU, pas les longs métrages animés. Le motif attrape les
    # deux parties annoncées, et la saga comics du même nom, qui n'y est pas
    # davantage.
    #
    # Teen Titans Go! et My Adventures with Superman relèvent de la même règle,
    # et sont arrivés le 13 août 2026 par la lecture des épisodes : DC Studios
    # produit l'animation télé aussi, et interroger `air_date` la fait remonter
    # là où la seule date de première ne la montrait pas. Ni l'une ni l'autre
    # n'est au guide.
    #
    # Get Jiro est la même chose par une autre porte : l'adaptation animée du
    # roman graphique d'Anthony Bourdain, paru chez Vertigo. L'empreinte est
    # bien celle de DC, donc le studio la porte et TMDB la range sous lui —
    # mais il n'y a là ni personnage ni continuité DC, et le guide suit des
    # continuités, pas un catalogue d'éditeur. Un chef sushi dans un Los
    # Angeles post-apocalyptique n'a pas de place dans une timeline du
    # multivers.
    #
    # Krypto Saves the Day! (9 octobre 2026, à la demande de Niko) : des
    # courts métrages animés pour enfants autour du chien de Superman, même
    # règle que Teen Titans Go! — de l'animation hors des continuités suivies.
    #
    # The Batman et sa suite : Niko a retiré The Batman et The Penguin de la
    # timeline DC le 29 décembre 2026, la suite sort donc du radar.
    "dc":       [r"\blego\b", r"\bknightfall\b", r"\bthe batman\b",
                 r"\bteen titans go\b", r"\bmy adventures with superman\b",
                 r"\bget jiro\b", r"\bkrypto\b"],
    # Le guide Star Trek ne couvre que l'Alpha Canon — films et séries. Niko
    # l'écrit noir sur blanc dans « What's left out, and why ? » : romans,
    # comics et jeux vidéo sont du Beta Canon et restent dehors. TMDB ne
    # connaît ni romans ni comics, mais il range les captations de convention
    # et les making-of parmi les films ; ces motifs restent le garde-fou.
    #
    # « Star Trek: Legenden » est le cas que ST_TITRE ne peut pas attraper : son
    # titre commence bien par « Star Trek », et c'est pourtant la case de
    # programmation allemande sous laquelle Tele 5 rediffuse la franchise. Sa
    # fiche TMDB le dit sans le dire — ni genre, ni société, ni synopsis, ni
    # mot-clé, et cinquante « épisodes » en une saison, plusieurs par jour. Elle
    # a pollué les quatre premiers jours du radar le 11 septembre 2026, quinze
    # cartes contre deux pour Strange New Worlds.
    #
    # Ne pas essayer d'en tirer une règle sur les fiches pauvres : une annonce
    # fraîche en a une aussi, et c'est précisément ce que le radar doit voir.
    # C'est la même réponse que Get Jiro côté DC — on nomme l'intrus.
    "startrek": [r"\blego\b", r"\bidw\b", r"blu-ray", r"\bdvd\b",
                 r"\bissue \d", r"noveli[sz]ation", r"\blegenden\b"],
    # « Lanterns: The Official Podcast » n'est pas la série Lanterns : c'est
    # l'émission qui en parle, interviews de l'équipe à l'appui. TMDB la range
    # parmi les séries, et elle arrivait donc au radar à côté de la vraie.
    # Aucun des cinq guides ne suit de podcast — le motif vaut pour tous.
    # Un making-of n'est pas une sortie : c'est un supplément sur une œuvre
    # déjà au guide, et aucun des onze univers n'en suit. « Production Diary:
    # Making of 'The Kingdom of the Crystal Skull' » est arrivé au radar Star
    # Wars le 20 septembre 2026 — Lucasfilm produit aussi Indiana Jones, et
    # TMDB range ce documentaire de tournage parmi les films.
    "*":        [r"\bpodcast\b", r"\bproduction diary\b", r"\bmaking of\b",
                 r"\bbehind the scenes\b"],
}

# Avatar : seuls ces types de médias nous intéressent (le reste = goodies).
# Les films et les séries sont VOLONTAIREMENT absents : TMDB les fournit déjà,
# et l'Almanac les redonnait sous un autre libellé — d'où « Avatar: Seven
# Havens » en double, une fois par source. L'Almanac ne sert plus que pour
# l'écrit, que TMDB ne couvre pas.
AVATAR_KEEP = ("comic", "graphic novel", "comic story", "novel")
AVATAR_DROP = ("video game", "ttrpg", "coloring", "colouring", "color-by",
               "activity", "artbook", "scrapbook", "amigurumi", "pop-up",
               "audio drama", "website", "encyclopedia", "dictionary",
               "handbook", "miscellaneous", "tonie")

results = []      # {universe, title, date_txt, date_sort, kind, source}
report  = []      # lignes de diagnostic
excluded = []     # entrées filtrées par EXCLUDE


def log(msg):
    report.append(msg)
    print(msg)


# Corriger un type mal renseigné à la source (clé = titre en minuscules sans ponctuation)
KIND_OVERRIDE = {
    "hiding from the dark": "Roman jeunesse",   # roman middle grade, pas un jeu vidéo
}

# Titres à ne jamais traduire (le média sort sous son titre original en France).
# Mettre "" pour forcer le titre original, ou une chaîne pour imposer une VF précise.
TITLE_FR_OVERRIDE = {
    "man of tomorrow": "",
}
# Alphabets non latins : un « titre français » en japonais ou en russe est une erreur de source
_NON_LATIN = re.compile(r"[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af\u0400-\u04ff\u0590-\u06ff]")


def fr_title_ok(en_title, fr_title):
    """Filtre les titres FR douteux avant de les publier."""
    ov = TITLE_FR_OVERRIDE.get(_norm_title(en_title))
    if ov is not None:
        return ov
    if not fr_title or _norm_title(fr_title) == _norm_title(en_title):
        return ""
    if _NON_LATIN.search(fr_title):
        return ""
    return fr_title


def tmdb_country_dates(base, movie_id):
    """Dates de sortie US et FR d'un film. TMDB ne donne dans /discover que la
    « primary release date », qui est la première au monde : un film sorti en
    France avant les États-Unis affichait donc la date française côté anglais,
    et inversement. On va chercher les sorties pays par pays.

    Types TMDB : 1 première, 2 sortie limitée, 3 sortie nationale, 4 numérique,
    5 physique, 6 TV. On prend la sortie en salle, puis le numérique à défaut.
    """
    out = {}
    try:
        r = requests.get(f"{base}/movie/{movie_id}/release_dates",
                         timeout=20, headers=UA, params={"api_key": TMDB_KEY})
        r.raise_for_status()
        for entry in r.json().get("results", []):
            pays = entry.get("iso_3166_1")
            if pays not in ("US", "FR"):
                continue
            best = None
            for prefere in (3, 2, 1, 4):
                for rd in entry.get("release_dates", []):
                    if rd.get("type") == prefere:
                        best = parse_iso((rd.get("release_date") or "")[:10])
                        if best:
                            break
                if best:
                    break
            if best:
                out[pays] = best
    except Exception:
        pass
    return out


def add(universe, title, date_sort, date_txt, kind, source, precision="day", era="", syn="", wiki="", syn_fr="", title_fr="", date_sort_fr="", date_txt_fr="", ep=None, poster="", tmdb=0, media=""):
    title = re.sub(r"\s+", " ", (title or "")).strip(" –-—:")
    if not title:
        return
    title_fr = fr_title_ok(title, title_fr)
    kind = KIND_OVERRIDE.get(_norm_title(title), kind)
    blob = f"{title} {kind or ''}"
    for pat in EXCLUDE.get(universe, []) + EXCLUDE.get("*", []):
        if re.search(pat, blob, re.I):
            excluded.append(f"{universe}: {title}")
            return
    entry = {
        "universe": universe, "title": title, "date_sort": date_sort,
        "date_txt": date_txt, "kind": kind or "", "source": source,
        "precision": precision, "era": era, "syn": syn, "wiki": wiki,
        "syn_fr": syn_fr, "kindKey": kind_key(kind), "title_fr": title_fr,
        # Date de sortie française quand elle diffère. Vide = mêmes dates,
        # l'affichage retombe alors sur date_sort / date_txt.
        "date_sort_fr": date_sort_fr, "date_txt_fr": date_txt_fr,
    }
    # Saison, numéro et repère d'un épisode. Absent partout ailleurs : une
    # clé posée à `null` sur les huit cents autres entrées n'apprendrait rien
    # à la page et pèserait dans radar.json.
    # Copié : `PREMIERE` est un gabarit partagé, et une carte ne doit jamais
    # tenir le repère d'une autre.
    if ep:
        entry["ep"] = dict(ep)
    # L'affiche TMDB, en chemin nu (`/8Vt6.jpg`) : la page compose l'URL avec
    # la taille qu'elle veut. Écrire l'URL entière ici la répéterait quarante
    # fois dans un fichier qui tient en 28 Ko. Absente comme `ep` quand il n'y
    # en a pas — Wookieepedia et l'Avatar Almanac n'en ont aucune, et une clé
    # vide sur la moitié des entrées ne dit rien de plus qu'une clé absente.
    if poster:
        entry["poster"] = poster
    # La fiche TMDB, pour que la carte ouverte aille chercher ce que le radar
    # n'a pas à stocker : la note, les genres, la bande-annonce, et le synopsis
    # de l'épisode. La page fait l'appel elle-même, exactement comme les six
    # pages d'univers le font depuis toujours — la note change avec le temps,
    # et la figer dans un fichier régénéré chaque jour n'aurait rien apporté.
    # `media` vaut « movie » ou « tv » : c'est le segment d'URL de l'API.
    # Absents comme `ep` et `poster` hors TMDB — Wookieepedia et l'Avatar
    # Almanac n'ont pas de fiche.
    if tmdb:
        entry["tmdb"] = tmdb
        entry["media"] = media
    results.append(entry)
    # Rendue à l'appelant : la carte d'une série neuve reçoit après coup le
    # repère de son propre premier épisode. Voir `tmdb_episodes`.
    return entry


# ────────────────────────────────────────── SOURCE 1 : TMDB
def parse_iso(d):
    try:
        return datetime.date.fromisoformat(d)
    except Exception:
        return None


def tmdb_company_ids(name):
    """Résout un nom de société en IDs TMDB (évite les IDs en dur qui périment)."""
    try:
        r = requests.get("https://api.themoviedb.org/3/search/company", timeout=25,
                         headers=UA, params={"api_key": TMDB_KEY, "query": name})
        r.raise_for_status()
        out = []
        for c in r.json().get("results", [])[:4]:
            if name.lower().split()[0] in (c.get("name") or "").lower():
                out.append(c["id"])
        return out
    except Exception as e:
        log(f"TMDB      : recherche société '{name}' — {e}")
        return []


# ─────────────────────────── Les épisodes des séries qui diffusent déjà
# Une série en cours n'est plus une « sortie » : sa première est passée, et
# /discover, qui filtre sur `first_air_date`, ne la voit donc plus. Ses
# épisodes, eux, sortent chaque semaine — et c'est ce qu'un radar doit dire.
#
# TMDB ne les donne pas dans /discover : il faut la fiche de la série pour
# savoir quelle saison diffuse (`next_episode_to_air`), puis la saison entière
# pour en avoir la grille sur plusieurs semaines au lieu du seul suivant. Une
# saison coûte deux requêtes, une par langue.


# La carte d'une série est celle de sa PREMIÈRE : les deux `/discover/tv` du
# radar filtrent sur `first_air_date`, qui est par définition le jour du premier
# épisode. Le repère est donc connu sans rien demander de plus, et il est posé
# d'emblée — TMDB n'a pas toujours la grille d'une série pas encore diffusée,
# et « Avatar: Seven Havens » comme « VisionQuest » s'annonçaient sans mention.
# `tmdb_episodes` l'affine ensuite quand la grille existe.
PREMIERE = {"s": 1, "e": 1, "mark": "premiere"}


def tmdb_series_qui_diffusent(base, joined, cle="with_companies"):
    """Les séries dont un épisode reste à venir : {id: nom}.

    `air_date` porte sur les épisodes là où `first_air_date` porte sur la
    série : c'est le seul filtre de /discover qui retrouve une série au
    milieu de sa saison.

    `cle` vaut `with_companies` pour les quatre univers qui se désignent par
    leur studio, et `with_keywords` pour Star Trek, que Paramount ne suffit
    pas à isoler."""
    out = {}
    for page in (1, 2, 3):
        try:
            r = requests.get(base + "/discover/tv", timeout=25, headers=UA, params={
                "api_key": TMDB_KEY, cle: joined,
                "air_date.gte": TODAY.isoformat(),
                "air_date.lte": HORIZON.isoformat(),
                "sort_by": "first_air_date.desc",
                "language": "en-US", "include_adult": "false", "page": page,
            })
            r.raise_for_status()
            j = r.json()
        except Exception as e:
            log(f"Épisodes  : séries en diffusion — {e}")
            return out
        for it in j.get("results", []):
            out[it.get("id")] = it.get("name") or it.get("original_name") or ""
        if page >= j.get("total_pages", 1):
            break
    return out


def tmdb_saison(base, serie_id, saison):
    """Les épisodes d'une saison : (liste anglaise, {numéro: fiche française}).

    Les deux appels sont la même requête à `language` près, et l'appariement
    se fait par numéro d'épisode — jamais par rang dans la liste."""
    def une(lang):
        r = requests.get(f"{base}/tv/{serie_id}/season/{saison}", timeout=25,
                         headers=UA, params={"api_key": TMDB_KEY, "language": lang})
        r.raise_for_status()
        return r.json()
    en = une("en-US")
    try:
        fr = {e.get("episode_number"): e for e in une("fr-FR").get("episodes", [])}
    except Exception:
        fr = {}
    return en.get("episodes") or [], fr


def tmdb_episodes(base, uni, serie_id, nom, sauf_le=None):
    """Ajoute au radar les prochains épisodes d'une série.

    Renvoie `(compte, repère du premier)` — le second n'est rempli que si
    `sauf_le` a écarté un épisode, et c'est celui de la carte de la série."""
    zero = (0, None)
    try:
        r = requests.get(f"{base}/tv/{serie_id}", timeout=25, headers=UA,
                         params={"api_key": TMDB_KEY, "language": "en-US"})
        r.raise_for_status()
        fiche = r.json()
    except Exception as e:
        log(f"Épisodes  : fiche de {nom} — {e}")
        return zero
    saison = (fiche.get("next_episode_to_air") or {}).get("season_number")
    if saison is None:                      # plus rien à diffuser
        return zero
    try:
        eps, fr = tmdb_saison(base, serie_id, saison)
    except Exception as e:
        log(f"Épisodes  : saison {saison} de {nom} — {e}")
        return zero
    if not eps:
        return zero
    # Le dernier numéro connu ne fait une finale que si la saison est
    # complète : TMDB n'en liste parfois qu'une partie, et un épisode du
    # milieu se retrouverait alors annoncé comme la fin de la saison.
    attendus = next((s.get("episode_count") for s in (fiche.get("seasons") or [])
                     if s.get("season_number") == saison), None)
    dernier = max(e.get("episode_number") or 0 for e in eps) \
        if (attendus is None or attendus == len(eps)) else 0

    def repere(num, fin=0):
        """`fin` : le dernier episode du meme jour, quand il y en a plusieurs.

        Le repere de lot se lit sur ses deux bouts — un lot qui ouvre la
        saison est une premiere, un lot qui la ferme est une finale."""
        r = {"s": saison, "e": num,
             "mark": "premiere" if num == 1
                     else "finale" if dernier > 1 and (fin or num) == dernier
                     else ""}
        if fin and fin != num:
            r["eFin"] = fin
        return r

    # Une saison qui tombe d'un bloc n'est pas treize sorties : c'en est une.
    # *Avatar: Seven Havens* lâche ses treize épisodes le 09/10 — sans ce
    # regroupement, la journée du 09/10 comptait treize cartes au même nom,
    # que seul leur numéro distinguait. Le repère se met alors à `e:0`, que la
    # page lit comme « Saison entière » et écrit « S1 », sans numéro.
    #
    # La saison doit être COMPLÈTE pour qu'on l'annonce ainsi : TMDB n'en
    # liste parfois qu'une partie, et quatre épisodes du même jour sur treize
    # sont un lot, pas une saison. `attendus` fait foi quand la fiche le donne.
    fenetre = [(parse_iso(e.get("air_date") or ""), e) for e in eps]
    fenetre = [(d, e) for d, e in fenetre if d and TODAY <= d <= HORIZON]
    total = attendus if attendus is not None else len(eps)
    jours = {d for d, _ in fenetre}
    bloc = len(fenetre) > 1 and len(jours) == 1 and len(fenetre) == total
    if bloc:
        jour = next(iter(jours))
        entiere = {"s": saison, "e": 0, "mark": "saison"}
        # Le jour de la première, la carte de la série porte déjà la sortie :
        # on lui rend le repère et on n'ajoute rien.
        if sauf_le and jour == sauf_le:
            return 0, entiere
        f = fr.get(1) or {}
        e1 = fenetre[0][1]
        add(uni, nom, jour.isoformat(), jour.strftime("%d/%m/%Y"),
            "Épisode", "TMDB",
            syn=(e1.get("overview") or "").strip(),
            syn_fr=(f.get("overview") or "").strip(),
            ep=entiere, poster=fiche.get("poster_path") or "",
            tmdb=serie_id, media="tv")
        return 1, None

    # Plusieurs episodes le meme jour font UNE carte. *Avatar: Seven Havens*
    # sort par trois — E1 a E3 le 09/10, E4 a E6 le 16/10 — et le radar
    # alignait trois cartes au meme nom, au meme jour, que seul leur numero
    # distinguait. Le repere porte alors `eFin`, et la page ecrit « S1E01-03 ».
    # Ce n'est pas le cas de la saison entiere, traite plus haut : trois
    # episodes sur treize sont un lot, pas une saison.
    par_jour = {}
    for e in eps:
        d = parse_iso(e.get("air_date") or "")
        if not d or d < TODAY or d > HORIZON:
            continue
        par_jour.setdefault(d, []).append(e)

    n, premier = 0, None
    for d in sorted(par_jour):
        lot = sorted(par_jour[d], key=lambda x: x.get("episode_number") or 0)
        e = lot[0]
        num = e.get("episode_number") or 0
        fin = lot[-1].get("episode_number") or 0
        # La première d'une série neuve est déjà annoncée par la série
        # elle-même, le même jour et sous le même nom : deux cartes pour une
        # seule sortie. Mais son repère, lui, n'existe que là — sans quoi la
        # carte qui reste est la seule du radar à ne rien dire de son rang, et
        # « Lanterns » s'annonçait sans sa mention « Première ».
        if sauf_le and d == sauf_le:
            # Le plus PETIT numéro du jour, pas le dernier vu. Une saison
            # entière peut tomber d'un bloc — *Avatar: Seven Havens* lâche ses
            # treize épisodes le 09/10 — et la carte de la série annonçait
            # alors « Finale S1E13 » le jour de sa propre première.
            if premier is None or num < premier["e"]:
                premier = repere(num, fin)
            continue
        f = fr.get(num) or {}
        # Le titre de la carte est celui de la SÉRIE, et rien d'autre : la
        # saison et le numéro sont dans `ep`, que la page écrit sous le nom.
        # Accrocher le titre de l'épisode au nom donnait deux cartes qui ne se
        # ressemblaient pas — l'anglais rendait « Teen Titans Go! — "Teen
        # Titans Go to the Repair Shop (1)" » là où le français, faute de titre
        # traduit chez TMDB, rendait « Teen Titans Go! — « Épisode 45 » ».
        # Le repère S9E45 s'écrit pareil des deux côtés, lui.
        add(uni, nom,
            d.isoformat(), d.strftime("%d/%m/%Y"), "Épisode", "TMDB",
            syn=(e.get("overview") or "").strip(),
            syn_fr=(f.get("overview") or "").strip(),
            ep=repere(num, fin), poster=fiche.get("poster_path") or "",
            tmdb=serie_id, media="tv")
        n += 1
    return n, premier


def source_tmdb():
    if not TMDB_KEY:
        log("TMDB      : ⚠ pas de clé (secret TMDB_KEY absent)")
        return
    base = "https://api.themoviedb.org/3"
    total = 0
    for uni, names in TMDB_COMPANY_NAMES.items():
        ids = []
        for n in names:
            ids += tmdb_company_ids(n)
        ids = sorted(set(ids))
        if not ids:
            log(f"TMDB      : {uni} — aucune société trouvée")
            continue
        joined = "|".join(str(i) for i in ids)      # | = OU chez TMDB
        found = 0
        debuts = {}          # id TMDB -> date de première, pour les séries neuves
        for kind, path, datefield in (
            ("Film",  "/discover/movie", "primary_release_date"),
            ("Série", "/discover/tv",    "first_air_date"),
        ):
            # `primary_release_date` est la PREMIÈRE sortie au monde, pas la
            # sortie américaine ni la française. Filtrer dessus à partir
            # d'aujourd'hui fait disparaître un film avant sa propre date :
            # Spider-Man: Brand New Day, sorti le 28/07 sur un premier marché,
            # quittait le radar le 29 alors qu'il sortait le 29 en France et le
            # 31 aux États-Unis. On remonte donc la fenêtre dans le passé pour
            # les films, et c'est la date du pays, lue plus bas, qui tranche.
            # Les séries n'ont pas ce décalage : `first_air_date` fait foi.
            debut = TODAY - FILM_LOOKBACK if kind == "Film" else TODAY
            for page in (1, 2, 3):
                def query(lang):
                    r = requests.get(base + path, timeout=25, headers=UA, params={
                        "api_key": TMDB_KEY,
                        "with_companies": joined,
                        f"{datefield}.gte": debut.isoformat(),
                        f"{datefield}.lte": HORIZON.isoformat(),
                        "sort_by": f"{datefield}.asc",
                        "language": lang,
                        "include_adult": "false",
                        "page": page,
                    })
                    r.raise_for_status()
                    return r.json()
                try:
                    j = query("en-US")
                    try:                      # synopsis français (même requête, autre langue)
                        fr = {it.get("id"): ((it.get("overview") or "").strip(),
                                             (it.get("title") or it.get("name") or "").strip())
                              for it in query("fr-FR").get("results", [])}
                    except Exception:
                        fr = {}
                    for it in j.get("results", []):
                        if hors_univers(uni, it.get("title") or it.get("name")):
                            continue
                        raw = it.get("release_date") or it.get("first_air_date")
                        d = parse_iso(raw or "")
                        if not d:
                            continue
                        # Un film n'a pas la même date des deux côtés de
                        # l'Atlantique : la version anglaise annonce la sortie
                        # américaine, la française la sortie française.
                        d_fr = None
                        if kind == "Film":
                            pays = tmdb_country_dates(base, it.get("id"))
                            d = pays.get("US") or d
                            d_fr = pays.get("FR")
                        # Le jour de la sortie compte encore : l'entrée reste
                        # au radar le jour J et ne s'en va que le lendemain,
                        # et seulement quand les DEUX pays l'ont vue sortir.
                        # Chaque langue masque ensuite ce qui est déjà sorti
                        # chez elle, voir cg-upcoming.js.
                        if d < TODAY and (not d_fr or d_fr < TODAY):
                            continue
                        carte = add(uni, it.get("title") or it.get("name"), d.isoformat(),
                            d.strftime("%d/%m/%Y"), kind, "TMDB",
                            syn=(it.get("overview") or "").strip(),
                            syn_fr=fr.get(it.get("id"), ("", ""))[0],
                            title_fr=fr.get(it.get("id"), ("", ""))[1],
                            date_sort_fr=(d_fr.isoformat() if d_fr and d_fr != d else ""),
                            date_txt_fr=(d_fr.strftime("%d/%m/%Y") if d_fr and d_fr != d else ""),
                            ep=(PREMIERE if kind == "Série" else None),
                            poster=it.get("poster_path") or "",
                            tmdb=it.get("id") or 0,
                            media=("movie" if kind == "Film" else "tv"))
                        if kind == "Série":
                            debuts[it.get("id")] = (d, carte)
                        found += 1
                    if page >= j.get("total_pages", 1):
                        break
                except Exception as e:
                    log(f"TMDB      : erreur {uni} ({kind}) — {e}")
                    break
        # Puis les épisodes, série par série. `debuts` évite de doubler la
        # première d'une série neuve, déjà annoncée juste au-dessus, et garde
        # sa carte sous la main pour lui rendre le repère de cet épisode-là.
        eps = ecartees = 0
        for sid, snom in tmdb_series_qui_diffusent(base, joined).items():
            # Une fiche coûte trois requêtes : le titre se juge AVANT de la
            # demander, sans quoi le catalogue Nickelodeon entier est lu pour
            # être jeté ensuite.
            if hors_univers(uni, snom):
                ecartees += 1
                continue
            jour, carte = debuts.get(sid, (None, None))
            n, premier = tmdb_episodes(base, uni, sid, snom, sauf_le=jour)
            eps += n
            if carte and premier:
                carte["ep"] = premier
        if ecartees:
            log(f"TMDB      : {uni} — {ecartees} série(s) de la société écartée(s), "
                f"hors de l'univers")
        found += eps
        log(f"TMDB      : {uni} — sociétés {joined} → {found} entrée(s), "
            f"dont {eps} épisode(s)")
        total += found
    log(f"TMDB      : {total} entrée(s) au total")


# Films suivis par leur fiche TMDB, que les sociétés ne ramènent pas toujours.
# Le 7 décembre 2026, la fiche de Beyond the Spider-Verse a perdu ses sociétés de
# production : `/discover` ne la rendait plus, et le film a quitté le radar sans
# un mot. Un film qui n'a pas de société Marvel à lui (Sony) se pose ici.
TMDB_ATTENDUS = {"marvel": [911916]}        # Spider-Man: Beyond the Spider-Verse


def source_tmdb_attendus():
    if not TMDB_KEY:
        return
    base = "https://api.themoviedb.org/3"
    deja = {(e["universe"], e.get("tmdb")) for e in results}
    n = 0
    for uni, ids in TMDB_ATTENDUS.items():
        for mid in ids:
            if (uni, mid) in deja:
                continue
            try:
                fiche = {}
                for lang in ("en-US", "fr-FR"):
                    r = requests.get(f"{base}/movie/{mid}", timeout=20, headers=UA,
                                     params={"api_key": TMDB_KEY, "language": lang})
                    r.raise_for_status()
                    fiche[lang] = r.json()
                en, fr = fiche["en-US"], fiche["fr-FR"]
                pays = tmdb_country_dates(base, mid)
                d = pays.get("US") or parse_iso(en.get("release_date") or "")
                d_fr = pays.get("FR")
                if not d or d > HORIZON or (d < TODAY and (not d_fr or d_fr < TODAY)):
                    continue
                add(uni, en.get("title") or "", d.isoformat(), d.strftime("%d/%m/%Y"), "Film", "TMDB",
                    syn=(en.get("overview") or "").strip(),
                    syn_fr=(fr.get("overview") or "").strip(),
                    title_fr=(fr.get("title") or "").strip(),
                    date_sort_fr=(d_fr.isoformat() if d_fr and d_fr != d else ""),
                    date_txt_fr=(d_fr.strftime("%d/%m/%Y") if d_fr and d_fr != d else ""),
                    poster=en.get("poster_path") or "", tmdb=mid, media="movie")
                n += 1
            except Exception as e:
                log(f"TMDB      : fiche {mid} illisible — {str(e)[:80]}")
    log(f"TMDB      : {n} film(s) suivi(s) par leur fiche")


# ────────────────────────────────────────── SOURCE 2 : Avatar Almanac
MONTHS = {m: i for i, m in enumerate(
    ["january","february","march","april","may","june","july",
     "august","september","october","november","december"], 1)}


def loose_date(txt):
    """-> (tri, affichage, précision)  précision = day | month | vague | tba"""
    t = (txt or "").strip()
    if not t or t.upper() in ("TBA", "TBD"):
        return ("9999-99-99", "À confirmer", "tba")
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", t)          # ISO : 2026-10-14
    if m:
        try:
            d = datetime.date(*map(int, m.groups()))
            return (d.isoformat(), d.strftime("%d/%m/%Y"), "day")
        except ValueError:
            pass
    m = re.search(r"(\d{1,2})/(\d{1,2})/(\d{4})", t)      # 14/10/2026
    if m:
        try:
            d = datetime.date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
            return (d.isoformat(), d.strftime("%d/%m/%Y"), "day")
        except ValueError:
            pass
    m = re.match(r"([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})", t)
    if m and m.group(1).lower() in MONTHS:
        d = datetime.date(int(m.group(3)), MONTHS[m.group(1).lower()], int(m.group(2)))
        return (d.isoformat(), d.strftime("%d/%m/%Y"), "day")
    m = re.match(r"(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})", t)   # 29 September 2026
    if m and m.group(2).lower() in MONTHS:
        try:
            d = datetime.date(int(m.group(3)), MONTHS[m.group(2).lower()], int(m.group(1)))
            return (d.isoformat(), d.strftime("%d/%m/%Y"), "day")
        except ValueError:
            pass
    m = re.match(r"([A-Za-z]+)\s+(\d{4})", t)
    if m and m.group(1).lower() in MONTHS:
        y, mo = int(m.group(2)), MONTHS[m.group(1).lower()]
        return (f"{y:04d}-{mo:02d}-15", t, "month")
    m = re.search(r"(\d{4})", t)
    if m:
        return (f"{m.group(1)}-06-30", t, "vague")
    return ("9999-99-99", t, "tba")


def source_avatar_almanac():
    try:
        r = requests.get("https://avataralmanac.com/upcoming-releases/",
                         timeout=30, headers=UA)
        r.raise_for_status()
        soup = BeautifulSoup(r.text, "html.parser")
        heads = soup.find_all(re.compile(r"^h[3-5]$"))
        n = skipped = 0
        for h in heads:
            title = h.get_text(" ", strip=True)
            if not title or len(title) < 3:
                continue
            low = title.lower()
            if low.startswith(("table of", "color key", "upcoming", "what exactly",
                               "canon media", "comics", "about", "changelog")) \
               or re.fullmatch(r"\d{4} releases|undated releases", low):
                continue
            # parcours en ordre document (et pas en fratrie : WordPress imbrique les blocs)
            kind = date_raw = chrono = ""
            for el in h.find_all_next():
                if el.name and re.match(r"^h[1-5]$", el.name):
                    break
                if el.name not in ("p", "li", "figcaption", "div", "span"):
                    continue
                txt = el.get_text(" ", strip=True)
                # Les trois champs arrivent parfois dans le même bloc : « Media
                # Type: Graphic Novel Chronology: XX AG Release Date: … ». Le
                # type s'arrête au champ suivant, sans quoi la carte affichait
                # toute la ligne en guise de type (6 décembre 2026).
                if not kind:
                    m = re.search(r"Media Type:\s*(.+?)\s*(?=Chronology:|Release Date:|$)", txt)
                    if m:
                        kind = m.group(1).strip()[:60]
                # La chronologie de l'Almanac est la date dans l'univers
                # (« ~158 AG ») : elle devient la Période de la carte. « XX AG »
                # dit qu'elle n'est pas connue, et n'entre pas.
                if not chrono:
                    m = re.search(r"Chronology:\s*(.+?)\s*(?=Release Date:|Media Type:|$)", txt)
                    if m and re.search(r"\d", m.group(1)):
                        chrono = m.group(1).strip()[:30]
                if not date_raw:
                    m = re.search(r"Release Date:\s*(.+)$", txt)
                    if m:
                        date_raw = m.group(1).strip()[:40]
                if kind and date_raw:
                    break
            if not date_raw:
                continue
            k = kind.lower()
            if any(x in k for x in AVATAR_DROP) or not any(x in k for x in AVATAR_KEEP):
                skipped += 1
                continue
            ds, dt, prec = loose_date(date_raw)
            if prec not in ("day", "month"):      # pas de date confirmée -> on ignore
                skipped += 1
                continue
            if ds < TODAY.isoformat():
                continue
            add("avatar", title, ds, dt, kind, "Avatar Almanac", prec, era=chrono)
            for el in h.find_all_next():
                if el.name and re.match(r"^h[1-5]$", el.name):
                    break
                src = el.name == "img" and (el.get("data-lazy-src") or el.get("data-src") or el.get("src") or "")
                if src and src.startswith("https://"):
                    radar_covers.note("avatar", title, src.split("?")[0])
                    break
            n += 1
        log(f"Almanac   : {n} entrée(s) retenue(s), {skipped} écartée(s) "
            f"(goodies ou date non confirmée)")
    except Exception as e:
        log(f"Almanac   : ÉCHEC — {e}")


# ────────────────────────────────────────── SOURCE 3 : Wookieepedia
def fetch_wookiee_html():
    """Essaie l'API MediaWiki puis la page brute. Renvoie (html, méthode)."""
    api = ("https://starwars.fandom.com/api.php?action=parse"
           "&page=Timeline_of_canon_media&prop=text&format=json&formatversion=2")
    try:
        r = requests.get(api, timeout=45, headers=UA_BROWSER)
        if r.status_code == 200:
            txt = r.json().get("parse", {}).get("text", "")
            if isinstance(txt, dict):
                txt = txt.get("*", "")
            if txt:
                return txt, "API"
        else:
            log(f"Wookiee   : API → HTTP {r.status_code}")
    except Exception as e:
        log(f"Wookiee   : API indisponible — {e}")
    try:
        r = requests.get("https://starwars.fandom.com/wiki/Timeline_of_canon_media",
                         timeout=45, headers=UA_BROWSER)
        r.raise_for_status()
        return r.text, "HTML"
    except Exception as e:
        log(f"Wookiee   : page brute — {e}")
    return "", "aucune"


def source_wookieepedia():
    raw, how = fetch_wookiee_html()
    if not raw:
        log("Wookiee   : ÉCHEC — aucune méthode n'a abouti")
        return
    try:
        soup = BeautifulSoup(raw, "html.parser")
        n = 0
        # diagnostic : quelles classes portent réellement les lignes ?
        from collections import Counter
        cnt = Counter()
        for tr in soup.find_all("tr"):
            for c in (tr.get("class") or []):
                cnt[c] += 1
        if cnt:
            top = ", ".join(f"{c}×{k}" for c, k in cnt.most_common(12))
            log(f"Wookiee   : classes de lignes vues → {top}")
        else:
            log(f"Wookiee   : aucune classe sur les <tr> ({len(soup.find_all('tr'))} lignes)")
        dated = 0
        for tr in soup.find_all("tr"):
            blob = (" ".join(tr.get("class") or []) + " " + (tr.get("style") or "")
                    + " " + " ".join(
                        " ".join(c.get("class") or []) + " " + (c.get("style") or "")
                        for c in tr.find_all(["td", "th"]))).lower()
            # Les lignes non sorties portent un marqueur de classe ou un fond coloré.
            # On ne tranche PAS tout de suite : Wookieepedia retire ce marqueur le
            # jour même de la sortie, et l'entrée disparaissait donc du radar le
            # jour J au lieu du lendemain. La décision est reprise plus bas, une
            # fois la date de sortie connue.
            upcoming = bool(re.search(r"unpublished|unrelease|notyet|upcoming", blob))
            for sup in tr.find_all("sup"):      # appels de note [95]
                sup.decompose()
            klass = " ".join(tr.get("class") or []).lower()
            kind = ""
            for key, label in (("comic", "Comic"), ("videogame", "Jeu vidéo"),
                               ("tv", "Série"), ("film", "Film"),
                               ("junior", "Roman jeunesse"), ("young", "Young readers"),
                               ("novel", "Roman"), ("short", "Nouvelle"),
                               ("audio", "Audio"), ("promotional", "Promo"),
                               ("rpg", "JDR")):
                if re.search(rf"\b{key}\b", klass):
                    kind = label
                    break

            cells = [c.get_text(" ", strip=True) for c in tr.find_all(["td", "th"])]
            cells = [c for c in cells if c]
            if not cells:
                continue

            ERA = re.compile(r"^(c\.|ca\.|circa|approx\.?)?[~\u2020\d\s.,\u2013-]*\d\s*(BBY|ABY)\b", re.I)
            # date in-universe : la cellule qui parle en BBY/ABY
            era = next((c for c in cells if ERA.match(c)), "")

            # titre : premier lien qui n'est PAS une année in-universe
            title = wiki = ""
            for a in tr.find_all("a"):
                t = a.get_text(" ", strip=True)
                if len(t) > 3 and not ERA.match(t) and not re.fullmatch(r"[\d\W]+", t):
                    title = t
                    href = a.get("href") or ""
                    m = re.search(r"/wiki/([^?#]+)", href)
                    if m:
                        wiki = requests.utils.unquote(m.group(1)).replace("_", " ")
                    break
            if not title:
                cand = [c for c in cells if len(c) > 3 and not ERA.match(c)]
                if not cand:
                    continue
                title = max(cand, key=len)

            # date de sortie réelle : ISO, JJ/MM/AAAA ou "Month YYYY" — jamais BBY/ABY
            date_txt = ""
            for c in cells:
                if ERA.match(c):
                    continue
                if re.search(r"\d{4}-\d{2}-\d{2}|\d{1,2}/\d{1,2}/\d{4}", c) or \
                   re.search(r"(January|February|March|April|May|June|July|August|"
                             r"September|October|November|December)\s+\d", c, re.I):
                    date_txt = c
                    break
            ds, dt, prec = (loose_date(date_txt) if date_txt
                            else ("9999-99-99", "À confirmer", "tba"))
            if prec == "tba":          # pas de date de sortie connue -> on ignore
                continue
            # Une sortie reste au radar TANT QUE le jour J n'est pas passé, même
            # si le wiki l'a déjà basculée en « parue ». Elle s'en va le lendemain.
            if not upcoming and ds < TODAY.isoformat():
                continue
            era = re.sub(r"\[\s*\d+\s*\]", "", era).strip()
            add("starwars", title, ds, dt, kind, "Wookieepedia", prec, era, wiki=wiki)
            n += 1
            dated += 1

        msg = f"Wookiee   : {n} entrée(s) (via {how}), dont {dated} datée(s)"
        if n == 0:
            msg += "  ⚠ aucune ligne 'unreleased' — marqueur à revoir"
        log(msg)
    except Exception as e:
        log(f"Wookiee   : parsing — {e}")


# ────────────────────────────────────────── SOURCE 4 : TMDB, Star Trek
# Star Trek est passé un temps par le portail « TV and films » de Memory Alpha,
# faute de savoir l'isoler dans TMDB : les autres univers s'y trouvent par leur
# société de production, et Paramount produit tout le reste du catalogue — la
# recherche par société aurait ramené le cinéma entier.
#
# Mais un guide qui ne suit que des films et des séries n'a rien à aller
# chercher dans un wiki. TMDB les connaît mieux : dates de sortie par pays,
# synopsis dans les deux langues, et le découpage en épisodes que le portail
# annonçait à la main, une semaine à la fois. Ce que Memory Alpha donnait en
# plus — coffrets Blu-ray, comics IDW, romans — est justement ce que le guide
# écarte, puisqu'il ne couvre que l'Alpha Canon.
#
# La franchise se retrouve de deux façons, réunies puis dédoublonnées par
# main() sur (univers, titre) :
#   · le MOT-CLÉ TMDB « star trek », résolu dynamiquement comme les sociétés
#     le sont — un ID en dur périme ;
#   · la RECHERCHE PAR TITRE, parce qu'une annonce fraîche arrive souvent avant
#     que quiconque ait posé le mot-clé sur sa fiche.
#
# Les deux ensemble : le mot-clé attrape « Section 31 » si TMDB le range un
# jour sans « Star Trek » devant, le titre attrape ce qui vient d'être créé.
ST_MOTCLE = "star trek"
ST_TITRE = re.compile(r"^\s*star\s*trek\b", re.I)


def tmdb_keyword_ids(name):
    """Résout un mot-clé en IDs TMDB. Même règle que pour les sociétés :
    jamais d'ID écrit en dur, ils périment sans prévenir."""
    try:
        r = requests.get("https://api.themoviedb.org/3/search/keyword", timeout=25,
                         headers=UA, params={"api_key": TMDB_KEY, "query": name})
        r.raise_for_status()
        return [k["id"] for k in r.json().get("results", [])[:8]
                if _norm_title(k.get("name") or "") == _norm_title(name)]
    except Exception as e:
        log(f"Star Trek : recherche mot-clé '{name}' — {e}")
        return []


def _st_get(base, chemin, **params):
    """Une requête TMDB dans les deux langues. Renvoie (anglais, {id: français}).

    Les deux appels sont la même requête à `language` près : c'est ce que fait
    déjà `source_tmdb`, et ça garantit que les deux listes portent les mêmes
    fiches — un synopsis français apparié par id, jamais par rang."""
    def une(lang):
        r = requests.get(base + chemin, timeout=25, headers=UA,
                         params={"api_key": TMDB_KEY, "language": lang, **params})
        r.raise_for_status()
        return r.json()
    en = une("en-US")
    try:
        fr = {it.get("id"): it for it in une("fr-FR").get("results", [])}
    except Exception:
        fr = {}
    return en, fr


def st_catalogue(base, kw_ids):
    """Les films et les séries de la franchise, indexés par id TMDB.

    Chaque fiche est gardée avec son homologue français sous la clé `_fr` :
    l'appel qui la rapporte est le seul endroit où l'on tient les deux."""
    films, series = {}, {}

    def moisson(chemin, dest, pages, verifier_titre, **params):
        for page in pages:
            try:
                en, fr = _st_get(base, chemin, page=page, **params)
            except Exception as e:
                log(f"Star Trek : {chemin} p{page} — {e}")
                return
            for it in en.get("results", []):
                # Le mot-clé fait foi : ce qu'il rapporte est de la franchise.
                # La recherche par titre, elle, ramène aussi les documentaires
                # et les hommages — « The Center Seat: 55 Years of Star Trek »
                # n'est pas un épisode de Star Trek.
                if verifier_titre and not any(
                        ST_TITRE.match((it.get(c) or ""))
                        for c in ("name", "original_name", "title", "original_title")):
                    continue
                it["_fr"] = fr.get(it.get("id")) or {}
                dest.setdefault(it.get("id"), it)
            if page >= en.get("total_pages", 1):
                return

    if kw_ids:
        joined = "|".join(str(i) for i in kw_ids)      # | = OU chez TMDB
        # Même fenêtre que les autres univers : les films remontent de
        # FILM_LOOKBACK, parce que `primary_release_date` est la première
        # sortie AU MONDE et non la sortie américaine ou française. Voir le
        # commentaire de `source_tmdb`, c'est exactement le même piège.
        moisson("/discover/movie", films, (1, 2, 3), False,
                with_keywords=joined, include_adult="false",
                sort_by="primary_release_date.asc",
                **{"primary_release_date.gte": (TODAY - FILM_LOOKBACK).isoformat(),
                   "primary_release_date.lte": HORIZON.isoformat()})
        moisson("/discover/tv", series, (1, 2, 3), False,
                with_keywords=joined, include_adult="false",
                sort_by="first_air_date.asc",
                **{"first_air_date.gte": TODAY.isoformat(),
                   "first_air_date.lte": HORIZON.isoformat()})

    # La recherche par titre ignore les dates : c'est elle qui doit rapporter
    # les séries DÉJÀ diffusées, dont on veut le prochain épisode. Le tri par
    # date, lui, se fait plus bas, fiche par fiche.
    moisson("/search/movie", films, (1, 2), True, query="Star Trek", include_adult="false")
    moisson("/search/tv", series, (1, 2), True, query="Star Trek", include_adult="false")
    return films, series


def source_startrek():
    if not TMDB_KEY:
        log("Star Trek : ⚠ pas de clé (secret TMDB_KEY absent)")
        return
    base = "https://api.themoviedb.org/3"
    kw = tmdb_keyword_ids(ST_MOTCLE)
    if not kw:
        log("Star Trek : aucun mot-clé « star trek » trouvé — la recherche par "
            "titre prend seule le relais")
    films, series = st_catalogue(base, kw)

    n_film = n_serie = n_ep = 0
    for it in films.values():
        d = parse_iso(it.get("release_date") or "")
        if not d:
            continue
        # Un film n'a pas la même date des deux côtés de l'Atlantique.
        pays = tmdb_country_dates(base, it.get("id"))
        d = pays.get("US") or d
        d_fr = pays.get("FR")
        if d > HORIZON:
            continue
        # Le jour de la sortie compte encore : l'entrée s'en va le lendemain,
        # et seulement quand les DEUX pays l'ont vue sortir.
        if d < TODAY and (not d_fr or d_fr < TODAY):
            continue
        f = it.get("_fr") or {}
        add("startrek", it.get("title"), d.isoformat(), d.strftime("%d/%m/%Y"),
            "Film", "TMDB",
            syn=(it.get("overview") or "").strip(),
            syn_fr=(f.get("overview") or "").strip(),
            title_fr=(f.get("title") or "").strip(),
            date_sort_fr=(d_fr.isoformat() if d_fr and d_fr != d else ""),
            date_txt_fr=(d_fr.strftime("%d/%m/%Y") if d_fr and d_fr != d else ""),
            poster=it.get("poster_path") or "",
            tmdb=it.get("id") or 0, media="movie")
        n_film += 1

    # Les séries qui diffusent en ce moment, demandées à /discover comme pour
    # les quatre autres univers : c'est `air_date` qui les retrouve, jamais
    # `first_air_date`. Le mot-clé remplace la société — Paramount produit tout
    # le reste du catalogue, et chercher par studio ramènerait le cinéma entier.
    diffusent = {}
    if kw:
        diffusent = tmdb_series_qui_diffusent(
            base, "|".join(str(i) for i in kw), cle="with_keywords")

    for it in series.values():
        nom = it.get("name") or it.get("original_name") or ""
        f = it.get("_fr") or {}
        debut = parse_iso(it.get("first_air_date") or "")
        # Une série qui n'a pas commencé est elle-même une sortie.
        carte = None
        if debut and TODAY <= debut <= HORIZON:
            carte = add("startrek", nom, debut.isoformat(), debut.strftime("%d/%m/%Y"),
                        "Série", "TMDB",
                        syn=(it.get("overview") or "").strip(),
                        syn_fr=(f.get("overview") or "").strip(),
                        title_fr=(f.get("name") or "").strip(),
                        ep=PREMIERE, poster=it.get("poster_path") or "",
                        tmdb=it.get("id") or 0, media="tv")
            n_serie += 1
        # Une série sans date de début est une annonce sans grille : rien à
        # lire. Pour les autres, seule la fiche dit s'il reste un épisode à
        # venir, et c'est `next_episode_to_air` qui le dit.
        #
        # Il y avait ici une fenêtre de fraîcheur de trois ans, comptée depuis
        # la PREMIÈRE de la série : elle a fait tomber les six univers Star Trek
        # d'un coup au premier vrai passage, le 13 août 2026 — « 0 film(s),
        # 0 série(s), 0 épisode(s) — 27 fiche(s) série lues ». Strange New
        # Worlds a débuté en 2022 et diffuse aujourd'hui : l'âge d'une série ne
        # dit rien de ce qu'elle a encore à sortir. Le catalogue tient en une
        # trentaine de fiches, on les demande toutes.
        if not debut:
            continue
        diffusent.pop(it.get("id"), None)
        n, premier = tmdb_episodes(base, "startrek", it.get("id"), nom,
                                   sauf_le=(debut if debut >= TODAY else None))
        n_ep += n
        if carte and premier:
            carte["ep"] = premier

    # Ce que /discover a rapporté et que le catalogue n'avait pas. Le mot-clé
    # « star trek » est posé par les contributeurs de TMDB sur tout ce qui PARLE
    # de la franchise, pas seulement sur ce qui EN est : le 13 août 2026, il a
    # rapporté « A Captain's Log », S6E16, une émission d'entretiens. Le titre
    # doit donc répondre à `ST_TITRE` ici aussi — le même garde-fou que la
    # recherche par titre, et la même idée qu'`UNIVERS_TITRE` pour Avatar. Une
    # série de la franchise s'est toujours appelée « Star Trek: quelque chose ».
    hors = 0
    for sid, nom in diffusent.items():
        if not ST_TITRE.match(nom or ""):
            hors += 1
            continue
        n_ep += tmdb_episodes(base, "startrek", sid, nom)[0]

    log(f"Star Trek : {n_film} film(s), {n_serie} série(s), {n_ep} épisode(s) "
        f"— {len(films)} fiche(s) film et {len(series)} fiche(s) série lues, "
        f"{len(diffusent) - hors} série(s) en diffusion hors catalogue, "
        f"{hors} écartée(s) par le titre")
    if n_film + n_serie + n_ep == 0:
        log("Star Trek : ⚠ rien retenu — mot-clé, titres ou fenêtre à revoir")


# ────────────────────────────── SOURCE 5 : Assassin's Creed, la liste Kulurak
# Le huitieme univers ne se retrouve nulle part ailleurs. TMDB connait la serie
# Netflix (tv/209962) mais sans date de premiere, et ne sait rien des jeux :
# `source_tmdb` la verra le jour ou Netflix en annoncera une, pas avant. IMDb,
# que la fiche de la serie designe pourtant (tt13363220), sert un mur
# anti-robot AWS a toute requete — 202 et une page vide, meme depuis un
# navigateur : ce n'est pas une source qu'un script peut lire.
#
# Reste la liste que Niko a trouvee : la section « Upcoming Assassin's Creed
# releases » du blog de Kulurak sur le wiki Assassin's Creed, tenue a la main
# et a jour. C'est la meme mecanique que Wookieepedia pour Star Wars — un
# tableau de wiki, lu par l'API MediaWiki standard, l'API `/api/v1` de Fandom
# repondant 403.
#
# **Aujourd'hui elle ne rend rien, et c'est normal.** Sur ses huit lignes, une
# seule porte une date — Black Flag Resynced, sorti le 09/07/2026 — et les
# sept autres sont « TBA » : Hexe, Invictus, Jade, le jeu mobile Netflix et
# les trois series. `main()` ecarte les entrees sans date, et la page « A
# venir » n'affiche une colonne que pour les univers qui en ont au moins une.
# La colonne apparaitra donc toute seule le jour ou une date tombera, sans
# qu'on ait a y revenir.
AC_WIKI = "https://assassinscreed.fandom.com/api.php"
AC_BLOG = "User blog:Kulurak/Chronological order of Assassin's Creed franchise"
AC_SECTION = "==Upcoming Assassin's Creed releases=="

# Une ligne du tableau : la date sur sept colonnes fusionnees, le code de type
# dans une cellule coloree, puis le titre en italique.
AC_LIGNE = re.compile(
    r"\|\s*colspan=\"7\"[^|\n]*\|\s*(?P<date>[^|\n]+?)\s*\|\|"
    r"[^|\n]*\|\s*(?P<code>[A-Z]{1,3})\s*\|\|"
    r"\s*''(?P<titre>.+?)''")

# Les codes du tableau. MG (mobile game) compte comme un jeu : `kind_key`
# range « Jeu video » et « Jeu mobile » sous la meme cle.
AC_TYPES = {"VG": "Jeu vidéo", "MG": "Jeu mobile", "B": "Livre",
            "C": "Comic", "N": "Roman", "F": "Film"}


def ac_titre(brut):
    """[[Page|Affichage]] ou [[Page]] -> (affichage, page du wiki)."""
    m = re.match(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", brut.strip())
    if not m:
        return re.sub(r"[\[\]']", "", brut).strip(), ""
    page = m.group(1).strip()
    return (m.group(2) or page).strip(), page


def ac_intros(pages):
    """Le premier paragraphe de chaque page du wiki Assassin's Creed.

    `fill_wiki_synopses` ne sert que Star Wars — elle interroge
    starwars.fandom.com en dur. On lit donc ici, en un seul appel groupe."""
    if not pages:
        return {}
    try:
        r = requests.get(AC_WIKI, timeout=45, headers=UA_BROWSER, params={
            "action": "query", "prop": "revisions", "rvprop": "content",
            "rvslots": "main", "redirects": 1, "format": "json",
            "formatversion": 2, "titles": "|".join(pages)})
        r.raise_for_status()
        q = r.json().get("query", {})
        out = {}
        for pg in q.get("pages", []):
            revs = pg.get("revisions") or []
            if not revs:
                continue
            contenu = (revs[0].get("slots", {}).get("main", {}) or {}).get("content", "")
            out[(pg.get("title") or "").lower()] = clean_wikitext(contenu)
        # Le tableau du blog désigne trois pages par une redirection — « Hexe »
        # pour « Codename Hexe », « Live-action … television series » pour la
        # fiche Netflix. L'API les suit, mais rend le contenu sous le titre
        # d'arrivée : sans ce report, ces trois-là ressortaient sans synopsis.
        for pont in ("normalized", "redirects"):
            for r_ in q.get(pont, []):
                cible = (r_.get("to") or "").lower()
                if cible in out:
                    out.setdefault((r_.get("from") or "").lower(), out[cible])
        return out
    except Exception as e:
        log(f"AC        : synopsis — {str(e)[:120]}")
        return {}


def source_assassinscreed():
    try:
        r = requests.get(AC_WIKI, timeout=30, headers=UA_BROWSER, params={
            "action": "parse", "page": AC_BLOG, "prop": "wikitext",
            "format": "json", "formatversion": 2})
        r.raise_for_status()
        texte = r.json()["parse"]["wikitext"]
    except Exception as e:
        log(f"AC        : ÉCHEC lecture du blog — {str(e)[:140]}")
        return

    i = texte.find(AC_SECTION)
    if i < 0:
        log("AC        : section « Upcoming » introuvable — titre à revoir")
        return
    bloc = texte[i:]

    lignes = list(AC_LIGNE.finditer(bloc))
    if not lignes:
        log(f"AC        : aucune ligne lue dans {len(bloc)} signes — motif à revoir")
        return

    # Les pages du wiki, pour le synopsis. Une seule requête pour tout le lot.
    vues = []
    for m in lignes:
        _, page = ac_titre(m.group("titre"))
        if page:
            vues.append(page)
    intros = ac_intros(vues)

    n = sans_date = passees = 0
    for m in lignes:
        titre, page = ac_titre(m.group("titre"))
        if not titre:
            continue
        code = m.group("code")
        kind = AC_TYPES.get(code, "")
        # Le wiki range les trois productions Netflix sous « F », comme les
        # films : ce sont des séries, et leur titre le dit.
        if code == "F" and re.search(r"\b(television series|anime|series)\b", titre, re.I):
            kind = "Série"
        ds, dt, prec = loose_date(m.group("date"))
        if prec == "tba":
            sans_date += 1
            continue
        if ds < TODAY.isoformat():
            passees += 1
            continue
        add("assassinscreed", titre, ds, dt, kind, "Assassin's Creed Wiki", prec,
            syn=intros.get(page.lower(), ""))
        n += 1

    log(f"AC        : {n} sortie(s) datée(s) · {sans_date} sans date · "
        f"{passees} déjà sortie(s) — {len(lignes)} ligne(s) au tableau")


# ═══ THE WITCHER ════════════════════════════════════════════════════
# TMDB ne connaît rien de cet univers-là : sa timeline est faite de jeux, de
# livres et de comics, et la série Netflix est hors périmètre. RAWG, qui sert
# déjà les fiches de jeux des pages, ne suffit pas non plus — le 20 septembre
# 2026 il ignorait The Witcher 3 Remastered, à neuf jours de sa sortie, et
# datait Songs of the Past au 31 décembre 2027, une date de remplissage.
#
# La source est donc le **wiki Witcher**, lu par l'API MediaWiki standard —
# celle de Fandom, `/api/v1`, répond 403, comme pour Wookieepedia et le wiki
# Assassin's Creed. Ses infobox portent la date dans un champ, et une page de
# jeu porte toutes ses sorties sur une ligne, séparées par des `<br/>` :
#
#     |release_date = 19 May 2015<br/>15 October 2019 {{Small|Nintendo Switch}}
#                     <br/>29 September 2026 {{Small|Remastered, anticipated}}
#
# C'est ce qui fait qu'un remaster entre au radar sans qu'on ait à le nommer :
# il n'a pas de page à lui, seulement une date de plus sur celle du jeu. La
# mention entre accolades devient le sous-titre de la carte — « The Witcher 3:
# Wild Hunt — Remastered » —, sans quoi la carte annoncerait un jeu de 2015.
WI_WIKI = "https://witcher.fandom.com/api.php"
# Trois catégories, 112 pages : tout ce que la timeline suit. Une quatrième
# n'aurait pas à être devinée — le wiki range ce qu'il publie.
WI_CATEGORIES = {"Games": "Jeu vidéo", "The Witcher 3 expansions": "DLC",
                 "Books": "Livre", "Comics": "Comic"}
# Les champs de date des trois infobox.
# Le champ peut tenir sur plusieurs lignes : « 1st issue: May 26, 2021 », puis
# « 2nd issue: June 30, 2021 » dessous. Lu sur une seule, seul le premier numéro
# d'une série serait vu, jamais ceux à venir.
WI_DATE = re.compile(r"^\s*\|\s*(?:release_date|publication_date|published)\s*=(.*(?:\n(?!\s*[|}]).*)*)",
                     re.I | re.M)
WI_NUMERO = re.compile(r"(\d+)(?:st|nd|rd|th) issue", re.I)
# La mention qui suit une date : « {{Small|Remastered, anticipated}} ». Elle
# dit de quelle sortie il s'agit, et « anticipated » n'en fait pas partie.
WI_MENTION = re.compile(r"\{\{\s*small\s*\|([^{}]*)\}\}", re.I)
# Le wiki désigne les jeux par un modèle : « the upcoming third expansion for
# {{Tw3}} ». `clean_wikitext` retire les modèles, et la phrase sortait sur
# « for . » — on rend donc son nom au jeu avant de nettoyer.
WI_MODELES = {"tw1": "The Witcher", "tw2": "The Witcher 2: Assassins of Kings",
              "tw3": "The Witcher 3: Wild Hunt", "tw4": "The Witcher IV"}
# Une extension n'a pas le jeu dans son titre — la page s'appelle « Songs of
# the Past ». Sur une carte de radar, à côté de Star Wars et de Marvel, ce nom
# seul ne dit pas de quoi il s'agit.
WI_PREFIXE = {"DLC": "The Witcher 3: Wild Hunt — "}


def _wi_pages():
    """Les pages des trois catégories, avec leur type."""
    out = {}
    for cat, kind in WI_CATEGORIES.items():
        try:
            r = requests.get(WI_WIKI, timeout=30, headers=UA_BROWSER, params={
                "action": "query", "list": "categorymembers", "cmlimit": 500,
                "cmnamespace": 0, "cmtitle": f"Category:{cat}",
                "format": "json", "formatversion": 2})
            r.raise_for_status()
            for m in r.json().get("query", {}).get("categorymembers", []):
                out.setdefault(m["title"], kind)
        except Exception as e:
            log(f"Witcher   : catégorie {cat} illisible — {str(e)[:100]}")
    return out


def _wi_wikitexte(titres):
    """Le wikitexte des pages, par lots de cinquante."""
    out = {}
    for i in range(0, len(titres), 50):
        lot = titres[i:i + 50]
        try:
            r = requests.get(WI_WIKI, timeout=45, headers=UA_BROWSER, params={
                "action": "query", "prop": "revisions", "rvprop": "content",
                "rvslots": "main", "redirects": 1, "titles": "|".join(lot),
                "format": "json", "formatversion": 2})
            r.raise_for_status()
            for p in r.json().get("query", {}).get("pages", []):
                revs = p.get("revisions") or []
                if revs:
                    out[p["title"]] = (revs[0].get("slots", {})
                                       .get("main", {}) or {}).get("content", "")
        except Exception as e:
            log(f"Witcher   : lot de pages illisible — {str(e)[:100]}")
    return out


def source_witcher():
    pages = _wi_pages()
    if not pages:
        log("Witcher   : ÉCHEC — aucune page lue")
        return
    textes = _wi_wikitexte(list(pages))
    n = sans_date = passees = 0
    for titre, wikitexte in textes.items():
        kind = pages.get(titre, "")
        champ = WI_DATE.search(wikitexte)
        if not champ:
            continue
        lisible = re.sub(r"\{\{\s*(tw[1-4])\s*\}\}",
                         lambda m: WI_MODELES[m.group(1).lower()], wikitexte, flags=re.I)
        syn = clean_wikitext(lisible)
        # une page porte toutes ses sorties sur une ligne, séparées par <br/>
        for morceau in re.split(r"<br\s*/?>|\n", champ.group(1)):
            morceau = re.sub(r"<ref[^>]*>.*?</ref>|<ref[^>]*/>", " ", morceau, flags=re.S)
            numero = WI_NUMERO.search(morceau)
            mention = WI_MENTION.search(morceau)
            precision_txt = ""
            if mention:
                # « anticipated » dit que la date n'est pas encore tombée, pas
                # de quelle édition il s'agit : il ne va pas dans le titre.
                precision_txt = re.sub(r"\banticipated\b|^[,\s]+|[,\s]+$", "",
                                       mention.group(1), flags=re.I).strip(" ,")
            brut = re.sub(r"\{\{[^{}]*\}\}|\[\[|\]\]|'{2,}", " ", morceau)
            brut = re.sub(r"\s+", " ", brut).strip(" ,;")
            # « 1st issue: May 26, 2021 » : `loose_date` veut la date en tête,
            # sinon elle n'y voit que l'année et la série sort « sans date ».
            brut = re.sub(r"^\d+(?:st|nd|rd|th) issue:?\s*", "", brut, flags=re.I)
            if not brut:
                continue
            ds, dt, prec = loose_date(brut)
            # Une annee seule n'est pas une date de sortie. Le wiki ecrit
            # « 2027 {{small|anticipated}} » pour Songs of the Past : l'annonce
            # existe, la date non, et une carte qui affiche « 2027 » promet un
            # jour qui n'a pas ete donne. Elle paraitra le jour ou CD Projekt
            # datera l'extension — c'est la regle d'Assassin's Creed, dont la
            # colonne reste vide tant qu'aucune date n'est tombee.
            if prec != "day":
                sans_date += 1
                continue
            if ds < TODAY.isoformat():
                passees += 1
                continue
            if ds > HORIZON.isoformat():
                continue
            nom = WI_PREFIXE.get(kind, "") + titre
            if numero:
                nom = f"{nom} #{numero.group(1)}"
            if precision_txt:
                nom = f"{nom} — {precision_txt}"
            add("witcher", nom, ds, dt, kind, "Witcher Wiki", prec, syn=syn)
            n += 1
    log(f"Witcher   : {n} sortie(s) datée(s) · {sans_date} sans date · "
        f"{passees} déjà sortie(s) — {len(textes)} page(s) lue(s)")


# Blade Runner : TMDB porte les films et les séries, pas les comics de Titan. Le
# wiki les tient, série par série, dans un tableau : un lien « … #2 » et sa date.
BR_WIKI = "https://bladerunner.fandom.com/api.php"
# Le wiki écrit « TBA » ou garde une date périmée : `source_titan` passe après lui
# et l'emporte. Une table tenue à la main faisait ce travail jusqu'au 12 décembre
# 2026 ; Titan avait repoussé Die With Honor #3 du 13 janvier au 19 mai 2027, et
# le radar annonçait toujours janvier.


# God of War : des jeux seulement, que ni TMDB ni RAWG ne datent juste (RAWG
# met des dates de remplissage). Santa Monica annonce peu et de loin : la
# table tient ses dates, relevées dans ses annonces, et se corrige à la main
# au prochain report. God of War Laufey : annoncé le 2 juin 2026, daté au
# 16 février 2027, repoussé le 4 novembre 2026 au 20 mai 2027 (PS5).
GOW_ANNONCES = [
    {"title": "God of War Laufey", "date": "2027-05-20", "kind": "Jeu vidéo",
     "syn": "The first God of War where Kratos is not the hero: you play Laufey, "
            "called Faye, the Jötunn warrior, wife of Kratos and mother of Atreus. "
            "Set in the Everywhen, during God of War (2018) and Ragnarök, with "
            "Egyptian and Mongolian myths joining the Norse ones. PlayStation 5.",
     "syn_fr": "Le premier God of War dont Kratos n'est pas le héros : on y joue "
               "Laufey, dite Faye, la guerrière jötunn, épouse de Kratos et mère "
               "d'Atreus. Il se passe dans l'Everywhen, pendant God of War (2018) "
               "et Ragnarök, et les mythes égyptiens et mongols rejoignent ceux du "
               "Nord. PlayStation 5."},
]


def source_godofwar():
    n = 0
    for a in GOW_ANNONCES:
        ds, dt, prec = loose_date(a["date"])
        if prec != "day" or ds < TODAY.isoformat() or ds > HORIZON.isoformat():
            continue
        add("godofwar", a["title"], ds, dt, a["kind"], "Santa Monica Studio", prec,
            syn=a["syn"], syn_fr=a["syn_fr"])
        n += 1
    log(f"God of War: {n} sortie(s) annoncée(s)")


# Monsterverse : Legendary ne date pas ses comics, et ni TMDB ni un éditeur lu
# par script ne les tient. Relevé le 13 décembre 2026 sur Wikizilla et le wiki
# Godzilla (Fandom) : deux albums annoncés. La date de Lost Adventures vient de
# sa fiche Amazon (citée par les deux wikis) ; Day One n'a que « printemps 2027 »
# et attend son jour, à poser ici. Justice League vs. Godzilla vs. Kong 3 n'y
# est pas : le guide n'a pas les crossovers DC. Synopsis écrits ici, rien de
# l'éditeur.
MV_ANNONCES = [
    {"title": "Monarch: The Lost Adventures", "date": "2027-09-21", "kind": "Comic",
     "syn": "A graphic anthology set around the first season of Monarch: Legacy of Monsters: "
            "five new stories, from Billy Randa's ordeal aboard the USS Lawton to the founding "
            "of Monarch's base on Skull Island and Keiko's survival in Axis Mundi.",
     "syn_fr": "Une anthologie en bande dessinée autour de la première saison de Monarch: "
               "Legacy of Monsters : cinq histoires inédites, de l'épreuve de Billy Randa à "
               "bord de l'USS Lawton à la fondation de la base de Monarch sur Skull Island et "
               "à la survie de Keiko dans l'Axis Mundi."},
    {"title": "Godzilla x Kong: Supernova – Day One", "date": "", "kind": "Comic",
     "syn": "The graphic novel prequel to Godzilla x Kong: Supernova.",
     "syn_fr": "Le roman graphique qui ouvre Godzilla x Kong: Supernova."},
]


def source_monsterverse():
    n, attente = 0, []
    for a in MV_ANNONCES:
        ds, dt, prec = loose_date(a["date"]) if a["date"] else ("", "", "")
        if prec != "day":
            attente.append(a["title"])
            continue
        if ds < TODAY.isoformat() or ds > HORIZON.isoformat():
            continue
        add("monsterverse", a["title"], ds, dt, a["kind"], "Legendary Comics", prec,
            syn=a["syn"], syn_fr=a["syn_fr"])
        n += 1
    log(f"Monsterverse : {n} comic(s) daté(s)"
        + (f" · sans date : {', '.join(attente)}" if attente else ""))


# Resident Evil : des jeux et une anthologie animée. Trois cas, posés le
# 12 décembre 2026, après les Game Awards.
#  - `date` au jour : elle fait foi, relevée chez Capcom, et un report se corrige
#    ici à la main.
#  - *Veronica* attend sa date chez Steam, voir `STEAM_ATTENDUS`.
#  - *Fragments* vient de TMDB, voir `source_residentevil`.
RE_ANNONCES = [
    {"title": "Resident Evil Requiem: Echoes of Spencer", "date": "2027-03-19", "kind": "DLC",
     "syn": "The story expansion to Resident Evil Requiem, set in the winter of 2021, before the "
            "main game. You play Canine, a young member of Chris Redfield's Hound Wolf Squad, sent "
            "to find Umbrella founder Ozwell E. Spencer, long thought dead, and stranded alone in "
            "the ruins of Raccoon City. The Anniversary Edition, out the same day, adds the first "
            "three episodes of the animated series Resident Evil Fragments.",
     "syn_fr": "L'extension scénarisée de Resident Evil Requiem, qui se passe à l'hiver 2021, avant "
               "le jeu. On y joue Canine, jeune membre du Hound Wolf Squad de Chris Redfield, envoyé "
               "retrouver Ozwell E. Spencer, le fondateur d'Umbrella que l'on croyait mort, et "
               "coincé seul dans les ruines de Raccoon City. L'Anniversary Edition, qui sort le même "
               "jour, ajoute les trois premiers épisodes de la série animée Resident Evil Fragments."},
]
# TMDB date la série du 19 mars 2027 : ce jour-là, trois épisodes sur neuf sortent
# avec l'Anniversary Edition de Requiem. La vraie sortie est « 2027 », sans jour.
RE_FRAGMENTS = 345416
RE_FRAGMENTS_AVANT = "2027-03-19"
# Le radar de la veille, relu par `main()` : voir `reprend_veille`.
VEILLE = []


def source_residentevil():
    n, attente = 0, []
    for a in RE_ANNONCES:
        ds, dt, prec = loose_date(a["date"])
        if ds < TODAY.isoformat() or ds > HORIZON.isoformat():
            continue
        add("residentevil", a["title"], ds, dt, a["kind"], "Capcom", prec,
            syn=a["syn"], syn_fr=a["syn_fr"])
        n += 1
    try:
        n += re_fragments(attente)
    except Exception as e:
        log(f"Resident Evil : fiche TMDB de Fragments illisible — {str(e)[:80]}")
    log(f"Resident Evil : {n} sortie(s) datée(s)"
        + (f" · sans date : {', '.join(attente)}" if attente else ""))


def re_fragments(attente):
    """La série entre au radar au premier épisode daté d'après l'avant-première."""
    if not TMDB_KEY:
        return 0
    base = "https://api.themoviedb.org/3"
    r = requests.get(f"{base}/tv/{RE_FRAGMENTS}", timeout=25, headers=UA,
                     params={"api_key": TMDB_KEY, "language": "en-US"})
    r.raise_for_status()
    fiche = r.json()
    episodes, _ = tmdb_saison(base, RE_FRAGMENTS, 1)
    jours = sorted({d for d in [fiche.get("first_air_date")] + [e.get("air_date") for e in episodes]
                    if d and d != RE_FRAGMENTS_AVANT})
    if not jours:
        attente.append("Resident Evil Fragments")
        return 0
    jours = [d for d in jours if TODAY.isoformat() <= d <= HORIZON.isoformat()]
    if not jours:
        return 0
    ds, dt, prec = loose_date(jours[0])
    add("residentevil", "Resident Evil Fragments", ds, dt, "Série", "TMDB", prec,
        syn="Nine animated shorts, each by a different studio, telling untold stories from the "
            "world of the games, from Resident Evil 0 to Resident Evil Village.",
        syn_fr="Neuf courts animés, chacun confié à un studio différent, qui racontent des "
               "histoires inédites dans le monde des jeux, de Resident Evil 0 à Resident Evil Village.",
        poster=fiche.get("poster_path") or "", tmdb=RE_FRAGMENTS, media="tv")
    return 1


# ═══ STEAM ══════════════════════════════════════════════════════════
# Les jeux annoncés sans jour, univers par univers. La fiche Steam est relue
# chaque nuit, et le jeu entre au radar le jour où l'éditeur y pose une date
# exacte : « 2027 » ou « Q4 2027 » n'en est pas une. Posé le 12 décembre 2026.
#
#  - `app` : la fiche existe. Sans elle, `cherche` interroge la boutique et
#    `motif` reconnaît le titre : Hexe ou Eclipse n'ont pas encore de fiche.
#  - `motif` sert aussi de garde-fou : si un wiki a déjà rapporté l'œuvre, la
#    carte de Steam ne s'ajoute pas.
#  - Steam écrit parfois la veille de la date officielle, l'heure étant celle de
#    la côte ouest : à la première apparition, vérifier chez l'éditeur.
#  - Seuls les jeux que le guide suivrait y sont. Le remake de Knights of the Old
#    Republic est Legends, donc écarté ; God of War Laufey ne sort que sur PS5.
STEAM_ATTENDUS = [
    {"uni": "witcher", "app": 5660540, "title": "The Witcher 4", "kind": "Jeu vidéo",
     "motif": r"witcher (4|iv)\b",
     "syn": "The start of a new saga, with Ciri as the witcher on the Path.",
     "syn_fr": "Le début d'une nouvelle saga, où c'est Ciri la sorceleuse."},
    {"uni": "witcher", "app": 5006530, "title": "The Witcher 3: Wild Hunt — Songs of the Past",
     "kind": "DLC", "motif": r"songs of the past",
     "syn": "The third expansion of The Witcher 3: Wild Hunt, with Geralt back on the Path.",
     "syn_fr": "La troisième extension de The Witcher 3: Wild Hunt, où l'on retrouve Geralt."},
    {"uni": "witcher", "cherche": "the witcher remake", "motif": r"^the witcher:? remake",
     "kind": "Jeu vidéo"},
    {"uni": "residentevil", "app": 4824610, "title": "Resident Evil Veronica", "kind": "Jeu vidéo",
     "motif": r"resident evil:? veronica",
     "syn": "The remake of Resident Evil – Code: Veronica. Claire Redfield, held on Rockfort "
            "Island by the Ashford family, looks for a way out and for her brother Chris.",
     "syn_fr": "Le remake de Resident Evil – Code: Veronica. Claire Redfield, retenue sur l'île de "
               "Rockfort par la famille Ashford, cherche une issue et son frère Chris."},
    {"uni": "assassinscreed", "cherche": "assassin's creed hexe", "motif": r"\bhexe\b",
     "kind": "Jeu vidéo"},
    {"uni": "assassinscreed", "cherche": "assassin's creed invictus", "motif": r"\binvictus\b",
     "kind": "Jeu vidéo"},
    {"uni": "starwars", "cherche": "star wars eclipse", "motif": r"star wars:? eclipse",
     "kind": "Jeu vidéo"},
    {"uni": "starwars", "cherche": "star wars jedi",
     "motif": r"^star wars jedi: (?!survivor|fallen order)", "kind": "Jeu vidéo"},
    # La suite d'Alien: Isolation, annoncée par Creative Assembly sans date ni titre.
    {"uni": "avp", "cherche": "alien isolation", "motif": r"^alien:? isolation (2|ii)\b",
     "kind": "Jeu vidéo"},
    {"uni": "borderlands", "cherche": "borderlands 4 story pack",
     "motif": r"borderlands ?4.*story pack [3-9]", "kind": "DLC"},
]
# Ce que la boutique vend autour d'un jeu, et qui n'en est pas un.
STEAM_HORS = re.compile(r"soundtrack|artbook|art book|upgrade|demo|costume|bonus|deluxe|season pass|bundle", re.I)


def _steam(url, **params):
    r = requests.get(url, timeout=30, headers=UA, params={"cc": "US", "l": "english", **params})
    r.raise_for_status()
    return r.json() or {}


def _steam_titre(nom):
    """« STAR WARS Eclipse™ » -> « Star Wars Eclipse »."""
    nom = re.sub(r"[™®©]", " ", nom or "").replace("STAR WARS", "Star Wars")
    return re.sub(r"\s+([:,])|\s+", lambda m: m.group(1) or " ", nom).strip()


def steam_date(appid):
    """La date d'une fiche Steam, en ISO, ou "" tant qu'elle n'est pas au jour."""
    fiche = _steam("https://store.steampowered.com/api/appdetails", appids=appid).get(str(appid)) or {}
    return date_editeur(((fiche.get("data") or {}).get("release_date") or {}).get("date"))


def source_steam():
    n, attente, absents = 0, [], []
    for a in STEAM_ATTENDUS:
        motif = re.compile(a["motif"], re.I)
        if any(e["universe"] == a["uni"] and motif.search(e["title"]) for e in results):
            continue
        try:
            trouves = [(a["app"], a["title"])] if a.get("app") else [
                (i["id"], _steam_titre(i["name"]))
                for i in _steam("https://store.steampowered.com/api/storesearch/",
                                term=a["cherche"]).get("items", [])
                if motif.search(_steam_titre(i["name"])) and not STEAM_HORS.search(i["name"])]
            if not trouves:
                absents.append(a["cherche"])
            for appid, titre in trouves:
                jour = steam_date(appid)
                if not jour:
                    attente.append(titre)
                    continue
                if not TODAY.isoformat() <= jour <= HORIZON.isoformat():
                    continue
                ds, dt, prec = loose_date(jour)
                add(a["uni"], titre, ds, dt, a["kind"], "Steam", prec,
                    syn=a.get("syn", ""), syn_fr=a.get("syn_fr", ""))
                n += 1
        except Exception as e:
            log(f"Steam     : {a.get('title') or a['cherche']} illisible — {str(e)[:80]}")
    log(f"Steam     : {n} jeu(x) daté(s)"
        + (f" · sans date : {', '.join(attente)}" if attente else "")
        + (f" · pas encore de fiche : {', '.join(absents)}" if absents else ""))


# ═══ LES ÉDITEURS DE COMICS ═════════════════════════════════════════
# Un wiki n'écrit une sortie que le jour où quelqu'un y pense, et n'y revient pas
# quand elle est repoussée. L'éditeur, lui, vend le livre : sa date est la bonne.
# Posé le 12 décembre 2026, sur une remarque de Niko. Le premier passage a trouvé
# un album Witcher que le wiki ignorait, et trois dates périmées.
#
# Les deux passent **après** les wikis et l'emportent : même titre, même univers,
# la carte du wiki est remplacée. Star Wars et Avatar n'y sont pas : Wookieepedia
# et l'Avatar Almanac sont tenus à jour, et suivent aussi les romans.
DH_SITE = "https://www.darkhorse.com"
DH_UNIVERS = {"witcher": ("witcher", r"\bwitcher\b"),
              "godofwar": ("god of war", r"\bgod of war\b"),
              "assassinscreed": ("assassin's creed", r"\bassassin.?s creed\b"),
              "borderlands": ("borderlands", r"\bborderlands\b")}
TITAN_SITE = "https://titan-comics.com"
TITAN_UNIVERS = {"bladerunner": ("blade runner", r"\bblade runner\b"),
                 "assassinscreed": ("assassin's creed", r"\bassassin.?s creed\b")}
# Une réédition n'est pas une sortie, un livre d'art n'est pas une histoire.
EDITEUR_HORS = re.compile(r"\b(edition|omnibus|library|variant|coloring|art of|encyclopedia|treasury|"
                          r"collection|boxed|retrospective|compact|volume \d+|vol\. ?\d+)\b", re.I)
# Nos synopsis, écrits ici : rien n'est recopié de l'éditeur. Clé : `cle_editeur`.
EDITEUR_SYN = {
    "the witcher eternal flame": (
        "Geralt and Dandelion meet a halfling merchant, then a second one, his exact double: a "
        "doppler has taken his face and his business. The first of a series adapting Andrzej "
        "Sapkowski's Sword of Destiny.",
        "Geralt et Jaskier croisent un marchand halfelin, puis un second, son double exact : un "
        "doppler lui a pris son visage et ses affaires. Le premier d'une série qui adapte L'Épée "
        "de la providence, d'Andrzej Sapkowski."),
    "the witcher the last wish the complete collection": (
        "The six comic adaptations of The Last Wish in one volume, with a seventh never published "
        "before, The Voice of Reason.",
        "Les six adaptations en comics du Dernier Vœu en un volume, avec une septième inédite, "
        "La Voix de la raison."),
}


def date_editeur(txt):
    """« Dec. 22, 2026 », « 19 May 2027 », « Sep 24, 2027 » -> ISO, sinon ""."""
    m = re.fullmatch(r"\s*([A-Za-z]{3,9})\.? (\d{1,2}), (\d{4})\s*", txt or "")
    n = re.fullmatch(r"\s*(\d{1,2}) ([A-Za-z]{3,9})\.?,? (\d{4})\s*", txt or "")
    mois, jour, an = m.groups() if m else (n.group(2), n.group(1), n.group(3)) if n else ("", "", "")
    num = {k[:3]: v for k, v in MONTHS.items()}.get(mois[:3].lower())
    try:
        return datetime.date(int(an), num, int(jour)).isoformat() if num else ""
    except ValueError:
        return ""


def titre_editeur(txt):
    t = html.unescape(re.sub(r"<[^>]+>", " ", txt or ""))
    t = re.sub(r"\s+", " ", t).strip()
    t = re.sub(r"\s+(HC|TPB)$", "", t).replace("--", " — ")
    return re.sub(r"^Andrzej Sapkowski.s ", "", t)


def cle_editeur(titre):
    return normalize(titre_editeur((titre or "").replace("’", "'")))


def pose_editeur(uni, titre, jour, kind, source, neuf):
    """Corrige la carte du wiki, ou ajoute la sienne si `neuf`. Rend 1 si posée."""
    if not TODAY.isoformat() <= jour <= HORIZON.isoformat():
        return 0
    cle = cle_editeur(titre)
    ds, dt, prec = loose_date(jour)
    syn, syn_fr = EDITEUR_SYN.get(cle, ("", ""))
    for e in results:
        if e["universe"] == uni and cle_editeur(e["title"]) == cle:
            if e["date_sort"] != ds:
                log(f"{source} : {titre} — {e['date_txt']} corrigé en {dt}")
            e.update(title=titre, date_sort=ds, date_txt=dt, precision=prec, source=source)
            if syn:
                e.update(syn=syn, syn_fr=syn_fr)
            return 1
    # Un synopsis écrit dans `EDITEUR_SYN` vaut décision : la carte entre même
    # si `EDITEUR_HORS` l'écarte (le recueil The Last Wish, tranché le 6/12/2026).
    if not (neuf or syn):
        return 0
    add(uni, titre, ds, dt, kind, source, prec, syn=syn, syn_fr=syn_fr)
    return 1


def _page(url, **params):
    time.sleep(1)                           # « Crawl-delay: 1 » chez Titan
    r = requests.get(url, timeout=40, headers=UA, params=params)
    r.raise_for_status()
    return r.text


def reprend_veille(source, uni):
    """L'éditeur ne répond pas : ses cartes de la veille reprennent leur place."""
    for e in VEILLE:
        if e.get("source") == source and e["universe"] == uni and e["date_sort"] >= TODAY.isoformat():
            pose_editeur(uni, e["title"], e["date_sort"], e["kind"], source, True)


def source_darkhorse():
    n = lues = 0
    for uni, (q, motif) in DH_UNIVERS.items():
        try:
            # La recherche rend les plus récents d'abord.
            liste = _page(f"{DH_SITE}/search/browse/{requests.utils.quote(q)}/")
            liens = {}
            for u, t in re.findall(r'(?s)<a[^>]*href="(/(?:books|comics)/\d[^"]+)"[^>]*>(.*?)</a>', liste):
                liens[u] = titre_editeur(t) or liens.get(u, "")
            for u, titre in list(liens.items())[:14]:
                if not re.search(motif, titre, re.I) or re.search(r"variant", titre, re.I):
                    continue
                page = _page(DH_SITE + u)
                lues += 1
                m = re.search(r"Publication date:\s*</strong>\s*([^<]+)", page)
                jour = date_editeur(m.group(1)) if m else ""
                if not jour:
                    continue
                if jour < TODAY.isoformat():
                    break
                d = page.find('class="product-description"')
                desc = re.sub(r"<[^>]+>", " ", page[d:d + 4000]).split("Creators")[0] if d > 0 else ""
                # Un numéro, ou un album inédit : jamais la reprise de numéros parus.
                neuf = not EDITEUR_HORS.search(titre) and not re.search(r"\bcollect(s|ing)\b", desc, re.I) \
                    and bool(re.search(r"#\d+$", titre) or re.search(r"graphic novel", desc, re.I))
                n += pose_editeur(uni, titre, jour, "Comic", "Dark Horse", neuf)
                og = re.search(r'<meta[^>]+og:image"[^>]+content="([^"]+)"', page)
                radar_covers.note(uni, titre, og.group(1) if og else "")
        except Exception as e:
            log(f"Dark Horse : {uni} illisible — {str(e)[:80]}")
            reprend_veille("Dark Horse", uni)
    log(f"Dark Horse : {n} sortie(s) datée(s) — {lues} fiche(s) lue(s)")


def source_titan():
    n = vus = 0
    for uni, (q, motif) in TITAN_UNIVERS.items():
        try:
            page = _page(f"{TITAN_SITE}/comics/search/", q=q, o="-release_date")
            blocs = re.split(r'<li style="\s*--issue', page)[1:]
            if not blocs:
                raise ValueError("aucune fiche dans la page")
            for b in blocs:
                t = re.search(r'(?s)class="banner-link"[^>]*>(.*?)</a>', b)
                f = re.search(r"(?s)<dt>Format</dt>\s*<dd[^>]*>\s*([^<]*?)\s*</dd>", b)
                d = re.search(r"(?s)<dt>Release Date</dt>\s*<dd[^>]*>\s*([^<]*?)\s*</dd>", b)
                titre = titre_editeur(t.group(1)) if t else ""
                if not d or not re.search(motif, titre, re.I):
                    continue
                vus += 1
                neuf = bool(re.search(r"#\d+$", titre)) and (f.group(1) if f else "") == "Comic"
                n += pose_editeur(uni, titre, date_editeur(d.group(1)), "Comic", "Titan Comics", neuf)
                img = re.search(r'<img[^>]+?(?:data-src|src)="(https://[^"]+)"', b)
                radar_covers.note(uni, titre, img.group(1) if img else "")
        except Exception as e:
            log(f"Titan     : {uni} illisible — {str(e)[:80]}")
            reprend_veille("Titan Comics", uni)
    log(f"Titan     : {n} sortie(s) datée(s) — {vus} titre(s) lu(s)")


# Marvel publie Alien et Predator depuis 2021. Posé le 13 décembre 2026 avec
# l'univers. **Ni marvel.com ni Penguin Random House ne se lisent par un script** :
# le calendrier de marvel.com répond 403 à un robot qui se nomme, et le
# `robots.txt` de penguinrandomhouse.com interdit sa recherche. Ne pas contourner.
# La source est donc Xenopedia (avp.fandom.com), par l'API MediaWiki standard
# (celle de Fandom, `/api/v1`, répond 403) : les pages qui portent l'infobox
# « Comic Book » et l'éditeur Marvel Comics, une trentaine, lues en cinq
# requêtes. Le champ `released` donne une date par numéro (« June 10, 2026
# <small>(#3)</small> »), séparées par des `<br/>`. Seul un numéro ou un album
# de la franchise entre, jamais un crossover (« Predator Vs. Punisher »,
# « Alien, Predator & Planet of the Apes ») : le guide les écarte (« Crossovers
# with other sagas »). Un recueil ou un omnibus n'entre pas (`EDITEUR_HORS`).
XENO_API = "https://avp.fandom.com/api.php"
MARVEL_TITRE = re.compile(r"^(aliens?|predators?|prometheus)\b", re.I)
MARVEL_CROSSOVER = re.compile(r"\b(vs\.?|versus|kills|meets)\b|&|\bplanet of the apes\b", re.I)
MARVEL_AVP = re.compile(r"^aliens? vs\.? predators?\b", re.I)


def source_marvel():
    n = lus = 0
    try:
        liste = requests.get(XENO_API, timeout=30, headers=UA, params={
            "action": "query", "list": "embeddedin", "eititle": "Template:Infobox_Comic_Book",
            "eilimit": 500, "einamespace": 0, "format": "json"}).json()["query"]["embeddedin"]
        titres = [x["title"] for x in liste]
        for i in range(0, len(titres), 50):
            pages = requests.get(XENO_API, timeout=40, headers=UA, params={
                "action": "query", "titles": "|".join(titres[i:i + 50]), "prop": "revisions",
                "rvprop": "content", "rvslots": "main", "format": "json", "formatversion": 2,
            }).json()["query"]["pages"]
            for p in pages:
                t = ((p.get("revisions") or [{}])[0].get("slots") or {}).get("main", {}).get("content", "")
                ed = re.search(r"\|\s*publisher\s*=([^\n|]*)", t)
                if not ed or "Marvel Comics" not in ed.group(1):
                    continue
                titre = p["title"]
                if not MARVEL_TITRE.search(titre) or EDITEUR_HORS.search(titre) or \
                        (MARVEL_CROSSOVER.search(titre) and not MARVEL_AVP.search(titre)):
                    continue
                lus += 1
                sortie = re.search(r"\|\s*released\s*=([^\n|]*)", t)
                for ligne in re.split(r"<br\s*/?>", sortie.group(1) if sortie else ""):
                    num = re.search(r"\(#(\d+)\)", ligne)
                    brut = re.sub(r"<[^>]+>.*", "", ligne).replace("[[", "").replace("]]", "")
                    jour = date_editeur(re.sub(r"\(#\d+\)", "", brut))
                    if jour:
                        nom = f"{titre} #{num.group(1)}" if num else titre
                        n += pose_editeur("avp", nom, jour, "Comic", "Marvel Comics", True)
    except Exception as e:
        log(f"Marvel    : Xenopedia illisible — {str(e)[:80]}")
        reprend_veille("Marvel Comics", "avp")
    log(f"Marvel    : {n} sortie(s) datée(s) — {lus} série(s) Alien / Predator lue(s) sur Xenopedia")


def source_bladerunner():
    try:
        r = requests.get(BR_WIKI, timeout=30, headers=UA_BROWSER, params={
            "action": "query", "list": "categorymembers", "cmlimit": 100,
            "cmnamespace": 0, "cmtitle": "Category:Comic books",
            "format": "json", "formatversion": 2})
        r.raise_for_status()
        titres = [m["title"] for m in r.json().get("query", {}).get("categorymembers", [])]
    except Exception as e:
        log(f"Blade Runner : ÉCHEC — catégorie illisible — {str(e)[:100]}")
        return
    n = sans_date = passees = 0
    textes = {}
    for i in range(0, len(titres), 50):
        try:
            r = requests.get(BR_WIKI, timeout=45, headers=UA_BROWSER, params={
                "action": "query", "prop": "revisions", "rvprop": "content",
                "rvslots": "main", "redirects": 1, "titles": "|".join(titres[i:i + 50]),
                "format": "json", "formatversion": 2})
            r.raise_for_status()
            for p in r.json().get("query", {}).get("pages", []):
                revs = p.get("revisions") or []
                if revs:
                    textes[p["title"]] = (revs[0].get("slots", {})
                                          .get("main", {}) or {}).get("content", "")
        except Exception as e:
            log(f"Blade Runner : lot de pages illisible — {str(e)[:100]}")
    for wikitexte in textes.values():
        syn = clean_wikitext(wikitexte)
        for ligne in re.split(r"\n\|-", wikitexte):
            propre = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", ligne)
            propre = re.sub(r"'{2,}|align=\"?center\"?\s*\|", "", propre)
            cellules = [c.strip() for c in re.split(r"\n\|", propre) if c.strip()]
            if len(cellules) < 2 or not re.search(r"#\d+$", cellules[0]):
                continue
            nom = re.sub(r"\s+", " ", cellules[0])
            ds, dt, prec = loose_date(cellules[1])
            if prec != "day":
                sans_date += 1
                continue
            if ds < TODAY.isoformat():
                passees += 1
                continue
            if ds > HORIZON.isoformat():
                continue
            add("bladerunner", nom, ds, dt, "Comic", "Blade Runner Wiki", prec, syn=syn)
            n += 1
    log(f"Blade Runner : {n} numéro(s) daté(s) · {sans_date} sans date · "
        f"{passees} déjà sorti(s) — {len(textes)} page(s) lue(s)")


def normalize(s):
    s = html.unescape(s or "").lower()
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def clean_wikitext(txt):
    """Wikitexte -> première phrase lisible."""
    t = txt or ""
    t = re.sub(r"<!--.*?-->", " ", t, flags=re.S)
    t = re.sub(r"<ref[^>]*/>", " ", t)
    t = re.sub(r"<ref.*?</ref>", " ", t, flags=re.S)
    for _ in range(8):                       # modèles imbriqués {{...}}
        nt = re.sub(r"\{\{[^{}]*\}\}", " ", t)
        if nt == t:
            break
        t = nt
    for _ in range(6):                       # fichiers et images
        t = re.sub(r"\[\[(?:File|Image|Fichier):[^\[\]]*\]\]", " ", t, flags=re.I)
    t = re.sub(r"\{\|.*?\|\}", " ", t, flags=re.S)          # tableaux
    t = re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", t)      # [[cible|texte]]
    t = re.sub(r"\[\[([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"<[^>]+>", " ", t)
    t = t.replace(chr(39) * 3, "").replace(chr(39) * 2, "")  # gras / italique wiki
    for line in t.split("\n"):
        line = line.strip()
        if len(line) > 60 and not line.startswith(("=", "*", "|", "!", ":", ";")):
            line = re.sub(r"\s+", " ", line)
            return line[:400] + ("…" if len(line) > 400 else "")
    return ""


def _wiki_revisions(chunk):
    """Méthode 1 : wikitexte par lots via api.php."""
    r = requests.get("https://starwars.fandom.com/api.php", timeout=45,
                     headers=UA_BROWSER, params={
                         "action": "query", "prop": "revisions",
                         "rvprop": "content", "rvslots": "main", "redirects": 1,
                         "format": "json", "formatversion": 2,
                         "titles": "|".join(e["wiki"] for e in chunk),
                     })
    r.raise_for_status()
    out = {}
    for p in r.json().get("query", {}).get("pages", []):
        revs = p.get("revisions") or []
        if not revs:
            continue
        content = (revs[0].get("slots", {}).get("main", {}) or {}).get("content", "")
        out[(p.get("title") or "").lower()] = clean_wikitext(content)
    return out


def _wiki_parse_one(title):
    """Méthode 2 : rendu de la section d'intro, page par page."""
    r = requests.get("https://starwars.fandom.com/api.php", timeout=30,
                     headers=UA_BROWSER, params={
                         "action": "parse", "page": title, "prop": "text",
                         "section": 0, "redirects": 1,
                         "format": "json", "formatversion": 2,
                     })
    r.raise_for_status()
    txt = r.json().get("parse", {}).get("text", "")
    if isinstance(txt, dict):
        txt = txt.get("*", "")
    soup = BeautifulSoup(txt or "", "html.parser")
    for bad in soup.find_all(["sup", "table", "aside", "figure", "div"]):
        bad.decompose()
    for p in soup.find_all("p"):
        s2 = re.sub(r"\s+", " ", p.get_text(" ", strip=True))
        if len(s2) > 60:
            return s2[:400] + ("…" if len(s2) > 400 else "")
    return ""


def fill_wiki_synopses(entries):
    todo = [e for e in entries if e.get("wiki") and not e.get("syn")]
    if not todo:
        return
    got, used = 0, []
    for i in range(0, len(todo), 20):
        chunk = todo[i:i + 20]
        try:
            pages = _wiki_revisions(chunk)
            for e in chunk:
                txt = pages.get(e["wiki"].lower(), "")
                if txt:
                    e["syn"] = txt
                    got += 1
            if any(e.get("syn") for e in chunk) and "wikitexte" not in used:
                used.append("wikitexte")
        except Exception as ex:
            if i == 0:
                log(f"Résumés   : wikitexte KO — {str(ex)[:120]}")
    rest = [e for e in todo if not e.get("syn")][:60]
    if rest:
        ok = 0
        for e in rest:
            try:
                txt = _wiki_parse_one(e["wiki"])
                if txt:
                    e["syn"] = txt
                    got += 1
                    ok += 1
            except Exception as ex:
                if ok == 0 and e is rest[0]:
                    log(f"Résumés   : intro-page KO — {str(ex)[:120]}")
        if ok and "intro-page" not in used:
            used.append("intro-page")
    log(f"Résumés   : {got}/{len(todo)} synopsis Wookieepedia"
        + (f" (via {', '.join(used)})" if used else " — aucune méthode n'a répondu"))


# ────────────────────────────────────────── Rendu HTML
FR_WIKI = "https://starwars.fandom.com/fr/api.php"


def _norm_title(t):
    t = (t or "").lower()
    t = re.sub(r"\((roman|novel|comics?|bd|jeu|game|film|s[ée]rie)\)", " ", t)
    t = re.sub(r"[^a-z0-9]+", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def _clean_fr_title(t):
    """Retire le suffixe de désambiguïsation : « Legacy (roman) » -> « Legacy »."""
    return re.sub(r"\s*\((roman|nouvelle|comics?|bd|jeu vid[ée]o|jeu|film|s[ée]rie[^)]*|livre)\)\s*$",
                  "", t or "", flags=re.I).strip()


def _wiki_fr_langlinks(chunk):
    """Passe 1 : liens interlangue (absents sur Wookieepedia, gardés au cas où)."""
    r = requests.get("https://starwars.fandom.com/api.php", timeout=45,
                     headers=UA_BROWSER, params={
                         "action": "query", "prop": "langlinks",
                         "lllang": "fr", "lllimit": "max", "redirects": 1,
                         "format": "json", "formatversion": 2,
                         "titles": "|".join(e["wiki"] for e in chunk),
                     })
    r.raise_for_status()
    out = {}
    for p in r.json().get("query", {}).get("pages", []):
        for ll in (p.get("langlinks") or []):
            if ll.get("lang") == "fr" and ll.get("title"):
                out[(p.get("title") or "").lower()] = ll["title"]
    return out


def _fr_intros(titles):
    """Intro française par lots depuis la Wookieepedia FR."""
    out, titles = {}, [t for t in titles if t]
    for i in range(0, len(titles), 20):
        part = titles[i:i + 20]
        try:
            r = requests.get(FR_WIKI, timeout=45, headers=UA_BROWSER, params={
                "action": "query", "prop": "revisions", "rvprop": "content",
                "rvslots": "main", "redirects": 1,
                "format": "json", "formatversion": 2,
                "titles": "|".join(part),
            })
            r.raise_for_status()
            for p in r.json().get("query", {}).get("pages", []):
                if p.get("missing"):
                    continue
                revs = p.get("revisions") or []
                if not revs:
                    continue
                content = (revs[0].get("slots", {}).get("main", {}) or {}).get("content", "")
                txt = clean_wikitext(content)
                if txt:
                    out[_norm_title(p.get("title"))] = (p.get("title") or "", txt)
        except Exception as e:
            log(f"Résumés FR: lecture lot {i // 20 + 1} — {str(e)[:90]}")
    return out


def _fr_search(title):
    """Passe 3 : renvoie jusqu'à 3 pages candidates du wiki FR."""
    r = requests.get(FR_WIKI, timeout=30, headers=UA_BROWSER, params={
        "action": "query", "list": "search", "srsearch": f'"{title}"',
        "srlimit": 3, "format": "json", "formatversion": 2,
    })
    r.raise_for_status()
    return [h.get("title") for h in r.json().get("query", {}).get("search", []) if h.get("title")]


def _validate(en_title, fr_title, fr_text):
    """Accepte si le texte FR cite le titre anglais, ou si les titres se ressemblent."""
    from difflib import SequenceMatcher
    if not fr_text:
        return False
    if _norm_title(en_title) in _norm_title(fr_text):
        return True
    return SequenceMatcher(None, _norm_title(en_title), _norm_title(fr_title)).ratio() >= 0.78


def fill_wiki_synopses_fr(entries):
    """syn_fr pour les entrées Star Wars, en trois passes successives."""
    todo = [e for e in entries if e.get("wiki") and not e.get("syn_fr")]
    if not todo:
        return
    stats = {"langlinks": 0, "titre identique": 0, "recherche": 0}

    # passe 1 — liens interlangue
    mapping = {}
    for i in range(0, len(todo), 20):
        try:
            mapping.update(_wiki_fr_langlinks(todo[i:i + 20]))
        except Exception as e:
            if i == 0:
                log(f"Résumés FR: liens interlangue KO — {str(e)[:90]}")
            break

    # passe 2 — le titre anglais existe tel quel sur le wiki FR
    wanted = {}
    for e in todo:
        fr = mapping.get(e["wiki"].lower())
        wanted[e["wiki"]] = fr or e["wiki"]
    intros = _fr_intros(set(wanted.values()))
    for e in todo:
        hit = intros.get(_norm_title(wanted[e["wiki"]]))
        if hit:
            fr_title, txt = hit
            e["syn_fr"] = txt
            if fr_title and _norm_title(fr_title) != _norm_title(e["wiki"]):
                e["title_fr"] = _clean_fr_title(fr_title)
            stats["langlinks" if mapping.get(e["wiki"].lower()) else "titre identique"] += 1

    # passe 3 — recherche, validée sur le contenu de la page trouvée
    rest = [e for e in todo if not e.get("syn_fr")][:40]
    if rest:
        cands = {}
        for e in rest:
            try:
                hits = _fr_search(e["wiki"])
                if hits:
                    cands[e["wiki"]] = hits
            except Exception as ex:
                if e is rest[0]:
                    log(f"Résumés FR: recherche KO — {str(ex)[:90]}")
                break
        if cands:
            allc = {t for lst in cands.values() for t in lst}
            intros2 = _fr_intros(allc)
            for e in rest:
                for hit in cands.get(e["wiki"], []):
                    got2 = intros2.get(_norm_title(hit))
                    if got2 and _validate(e["wiki"], hit, got2[1]):
                        e["syn_fr"] = got2[1]
                        if got2[0] and _norm_title(got2[0]) != _norm_title(e["wiki"]):
                            e["title_fr"] = _clean_fr_title(got2[0])
                        stats["recherche"] += 1
                        break

    got = sum(1 for e in todo if e.get("syn_fr"))
    detail = ", ".join(f"{k}: {v}" for k, v in stats.items() if v)
    log(f"Résumés FR: {got}/{len(todo)} synopsis français"
        + (f" ({detail})" if detail else " — le wiki FR n'a pas ces pages"))


# Palette canonique du site (identique aux badges des timelines)
KIND_COLORS = {
    "film":    "#64b5f6",
    "tv":      "#81c784",
    "comic":   "#fb923c",
    "novel":   "#a78bfa",
    "game":    "#ffb74d",
    "book":    "#94a3b8",
    "video":   "#f472b6",
    "special": "#ffa726",
    "other":   "#6b7280",
}
KIND_LABELS_FR = {
    "film": "Film", "tv": "Série", "comic": "Comic", "novel": "Roman",
    "game": "Jeu vidéo", "book": "Livre", "video": "Vidéo",
    "special": "Spécial", "other": "Autre",
}
KIND_LABELS_EN = {
    "film": "Movie", "tv": "TV show", "comic": "Comic", "novel": "Novel",
    "game": "Video game", "book": "Book", "video": "Video",
    "special": "Special", "other": "Other",
}
_KIND_MATCH = (
    ("graphic", "comic"), ("comic", "comic"),
    ("jeu", "game"), ("game", "game"), ("dlc", "game"),
    ("jeunesse", "novel"), ("middle grade", "novel"),
    ("roman", "novel"), ("novel", "novel"),
    ("young", "novel"), ("junior", "novel"),
    ("nouvelle", "short"), ("short", "book"),
    ("audio", "video"), ("vidéo", "video"), ("video", "video"),
    ("livre", "book"), ("book", "book"),
    ("spécial", "special"), ("special", "special"), ("promo", "special"),
    ("épisode", "tv"), ("episode", "tv"), ("série", "tv"), ("serie", "tv"),
    ("tv", "tv"), ("mini", "tv"),
    ("film", "film"), ("movie", "film"),
)


def kind_key(kind):
    """Mot entier obligatoire : « jeu » ne doit pas matcher « jeunesse »."""
    k = (kind or "").lower()
    for token, key in _KIND_MATCH:
        if re.search(r'\b' + re.escape(token) + r'\b', k):
            return key
    return "other"


def kind_color(kind):
    return KIND_COLORS.get(kind_key(kind), KIND_COLORS["other"])


LEGEND = [(KIND_LABELS_FR[k], KIND_COLORS[k])
          for k in ("film", "tv", "comic", "novel", "game", "book", "video", "other")]


PAGE = """<!DOCTYPE html>
<html lang="fr"><head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="robots" content="noindex,nofollow"/>
<title>Radar des sorties — Chronologeek</title>
<style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:#08080f;color:#e8e8f0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;padding:1.4rem;max-width:1600px;margin:0 auto}}
h1{{font-size:1.4rem;letter-spacing:.02em}}
.sub{{color:#8a8aa0;font-size:.83rem;margin:.3rem 0 1rem}}
.legend{{display:flex;flex-wrap:wrap;gap:.8rem;margin-bottom:1.4rem;font-size:.72rem;color:#8a8aa0}}
.legend span{{display:flex;align-items:center;gap:.35rem}}
.legend i{{width:9px;height:9px;border-radius:2px;display:block}}
.grid{{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;align-items:start}}
.col{{min-width:0}}
.uni{{display:flex;align-items:center;gap:.5rem;font-weight:700;font-size:.95rem;padding:.5rem .2rem .7rem;position:sticky;top:0;background:#08080f;z-index:2}}
.dot{{width:9px;height:9px;border-radius:50%;flex-shrink:0}}
.count{{font-size:.72rem;color:#8a8aa0;font-weight:400}}
.row{{padding:.55rem .7rem;border:1px solid #23233a;border-left:3px solid #6b7280;border-radius:8px;margin-bottom:.4rem;background:#0d0d18}}
details.row{{cursor:pointer}}
details.row>summary{{list-style:none;display:block}}
details.row>summary::-webkit-details-marker{{display:none}}
details.row[open]{{background:#111120}}
details.row{{position:relative;padding-right:2.4rem}}
.chev{{position:absolute;right:.6rem;top:50%;transform:translateY(-50%);width:22px;height:22px;border-radius:50%;background:#1b1b2e;border:1px solid #3a3a58;color:#c9c9e0;font-size:.72rem;display:flex;align-items:center;justify-content:center;transition:all .18s}}
details.row:hover .chev{{border-color:#7c6af7;color:#fff}}
details.row[open] .chev{{background:#7c6af7;border-color:#7c6af7;color:#fff;transform:translateY(-50%) rotate(180deg)}}
.syn{{margin-top:.5rem;padding-top:.5rem;border-top:1px solid #23233a;color:#a8a8c0;font-size:.75rem;line-height:1.55;cursor:auto}}
.date{{font-variant-numeric:tabular-nums;color:#b9b9d0;font-size:.76rem}}
.t{{font-weight:600;font-size:.85rem;line-height:1.3;margin:.15rem 0}}
.meta{{color:#7f7f9a;font-size:.7rem;display:flex;justify-content:space-between;gap:.5rem}}
.rep{{margin-top:2rem;padding:.85rem 1rem;border:1px dashed #23233a;border-radius:10px;color:#8a8aa0;font-size:.75rem;line-height:1.65;white-space:pre-wrap;font-family:ui-monospace,monospace}}
@media(max-width:1200px){{.grid{{grid-template-columns:repeat(2,1fr)}}}}
@media(max-width:640px){{.grid{{grid-template-columns:1fr}}}}
</style></head><body>
<h1>Radar des sorties</h1>
<div class="sub">Généré le {gen} · {total} sortie(s) à venir</div>
<div class="legend">{legend}</div>
<div class="grid">{body}</div>
<div class="rep">{report}</div>
</body></html>"""


def render(entries):
    cols = []
    for uni, meta in UNIVERSES.items():
        sub = [e for e in entries if e["universe"] == uni]
        # radar.html est la page française : elle annonce la sortie française
        # quand elle existe, et se trie dessus. date_sort reste la date US.
        sub.sort(key=lambda e: (e.get("date_sort_fr") or e["date_sort"], e["title"]))
        rows = []
        for e in sub:
            col = kind_color(e["kind"])
            ep = e.get("ep") or {}
            # `e:0` marque la saison entière : elle n'a pas de numéro
            # d'épisode, et « S1E00 » ne voudrait rien dire.
            repere = ({"premiere": "Première", "finale": "Finale",
                       "saison": "Saison entière"}.get(ep.get("mark"), "")
                      + (f' S{ep["s"]}E{ep["e"]:02d}' if ep and ep["e"]
                         else f' S{ep["s"]}' if ep else "")).strip()
            head = (f'<div class="date">{html.escape(e.get("date_txt_fr") or e["date_txt"])}</div>'
                    f'<div class="t">{html.escape(e["title"])}</div>'
                    f'<div class="meta"><span>{html.escape(e["kind"] or "—")}'
                    f'{(" · " + html.escape(repere)) if repere else ""}</span>'
                    f'<span>{html.escape(e["era"] or "")}</span></div>')
            if e.get("syn"):
                rows.append(
                    f'<details class="row" style="border-left-color:{col}">'
                    f'<summary>{head}<span class="chev">▾</span></summary>'
                    f'<div class="syn">{html.escape(e["syn"])}</div></details>')
            else:
                rows.append(f'<div class="row" style="border-left-color:{col}">{head}</div>')
        cols.append(
            f'<div class="col"><div class="uni">'
            f'<span class="dot" style="background:{meta["color"]}"></span>'
            f'{meta["label"]} <span class="count">{len(sub)}</span></div>'
            + ("".join(rows) or '<div class="row" style="border-left-color:#23233a">'
                                '<div class="meta">Rien à venir</div></div>') + '</div>')
    return "".join(cols)


# ─── Les agendas ─────────────────────────────────────────────────────────
# Le radar se consultait ; il s'abonne maintenant aussi. Un fichier iCalendar
# par langue et par univers, dans `agenda/`, relu par Google Agenda, Apple
# Calendrier et Outlook deux ou trois fois par jour : les sorties y arrivent
# toutes seules, sans revenir sur le site. C'est le même raisonnement que le
# flux Atom du journal — un canal de retour qui ne dépend de personne.
#
# Quatre choses à savoir :
# - **La date suit la langue**, comme sur la page : l'agenda français prend
#   la sortie française, l'anglais la sortie américaine.
# - **Seules les dates au jour entrent.** Une sortie « en mars » posée le 15
#   se lirait comme une date promise.
# - **L'UID ne porte pas la date**, seulement l'univers, le titre et le
#   repère d'épisode : une sortie repoussée déplace son événement au lieu
#   d'en créer un second.
# - **Tous les fichiers existent toujours**, vides compris : un abonnement
#   pris sur un univers sans sortie datée doit rester valide jusqu'au jour
#   où une date tombe.
AGENDA_DIR = "agenda"
AGENDA_LIENS = {"fr": "https://chronologeek.app/fr/a-venir",
                "en": "https://chronologeek.app/upcoming"}
# DTSTAMP est obligatoire, mais une heure de génération changerait les
# dix-huit fichiers chaque nuit et ferait commiter le radar pour rien.
AGENDA_STAMP = "20260927T000000Z"
# Le libellé du radar est resté « Avatar » ; l'agenda porte le nom du site.
AGENDA_NOMS = {"avatar": "Avatar Legends"}
AGENDA_MARQUES = {
    "fr": {"premiere": "Première", "finale": "Finale", "saison": "Saison complète"},
    "en": {"premiere": "Premiere", "finale": "Finale", "saison": "Full season"},
}


def _ics_texte(s):
    s = (s or "").replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,")
    return s.replace("\r\n", "\\n").replace("\n", "\\n")


def _ics_plie(ligne):
    """Plie une ligne à 75 octets, sans couper un caractère UTF-8 en deux."""
    out, cur, taille = [], "", 0
    for ch in ligne:
        n = len(ch.encode("utf-8"))
        if taille + n > (75 if not out else 74):
            out.append(cur)
            cur, taille = "", 0
        cur += ch
        taille += n
    out.append(cur)
    return "\r\n ".join(out)


def _agenda_evenement(e, langue, avec_univers):
    fr = langue == "fr"
    jour = (e.get("date_sort_fr") if fr else "") or e["date_sort"]
    try:
        d = datetime.date.fromisoformat(jour)
    except ValueError:
        return None
    titre = (e.get("title_fr") if fr else "") or e["title"]
    ep = e.get("ep") or {}
    if ep:
        rep = f"S{ep.get('s', 0)}" + (f"E{ep['e']:02d}" if ep.get("e") else "")
        marque = AGENDA_MARQUES[langue].get(ep.get("mark") or "")
        titre = f"{titre} · {rep}" + (f" · {marque}" if marque else "")
    if avec_univers:
        titre = f"{AGENDA_NOMS.get(e['universe']) or UNIVERSES.get(e['universe'], {}).get('label', e['universe'])} · {titre}"
    syn = ((e.get("syn_fr") if fr else "") or e.get("syn") or "").strip()
    if len(syn) > 600:
        syn = syn[:600].rsplit(" ", 1)[0] + "…"
    desc = "\n\n".join(x for x in (e.get("kind", "") if fr else "", syn,
                                   AGENDA_LIENS[langue]) if x)
    cle = "|".join(str(x) for x in (e["universe"], normalize(e["title"]),
                                    ep.get("s", ""), ep.get("e", ""), e.get("kindKey", "")))
    uid = hashlib.sha1(cle.encode("utf-8")).hexdigest()[:20]
    lignes = [
        "BEGIN:VEVENT",
        f"UID:{uid}-{langue}@chronologeek.app",
        f"DTSTAMP:{AGENDA_STAMP}",
        f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
        f"DTEND;VALUE=DATE:{d + datetime.timedelta(days=1):%Y%m%d}",
        f"SUMMARY:{_ics_texte(titre)}",
        f"DESCRIPTION:{_ics_texte(desc)}",
        f"URL:{AGENDA_LIENS[langue]}",
        "TRANSP:TRANSPARENT",
        "END:VEVENT",
    ]
    return (jour, lignes)


def ecrire_agendas(entries):
    os.makedirs(AGENDA_DIR, exist_ok=True)
    noms = {"fr": "Chronologeek — sorties", "en": "Chronologeek — releases"}
    ecrits = 0
    for langue in ("fr", "en"):
        for uni in [None] + list(UNIVERSES):
            evs = []
            for e in entries:
                if e.get("precision") != "day" or (uni and e["universe"] != uni):
                    continue
                ev = _agenda_evenement(e, langue, uni is None)
                if ev:
                    evs.append(ev)
            evs.sort(key=lambda x: x[0])
            nom = noms[langue] + (f" · {AGENDA_NOMS.get(uni) or UNIVERSES[uni]['label']}" if uni else "")
            lignes = [
                "BEGIN:VCALENDAR", "VERSION:2.0",
                "PRODID:-//Chronologeek//Radar//" + langue.upper(),
                "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
                f"X-WR-CALNAME:{_ics_texte(nom)}",
                "REFRESH-INTERVAL;VALUE=DURATION:PT12H",
                "X-PUBLISHED-TTL:PT12H",
            ]
            for _, ev in evs:
                lignes += ev
            lignes.append("END:VCALENDAR")
            chemin = os.path.join(AGENDA_DIR, f"{langue}{'-' + uni if uni else ''}.ics")
            with open(chemin, "w", encoding="utf-8", newline="") as f:
                f.write("\r\n".join(_ics_plie(l) for l in lignes) + "\r\n")
            ecrits += 1
    log(f"Agendas   : {ecrits} fichier(s) dans {AGENDA_DIR}/")


# La date dans l'univers d'une sortie à venir, quand elle est connue par une
# annonce officielle : la carte l'affiche en « Période », comme les entrées de
# Wookieepedia. Clé : titre normalisé (`normalize`). Format de la timeline de
# l'univers, jamais traduit. Posé le 6 décembre 2026, demandé par Niko.
ERAS = {
    # Lucasfilm : cinq ans après L'Ascension de Skywalker (35 ABY).
    ("starwars", "star wars starfighter"): "c. 40 ABY",
    # Santa Monica : l'Everywhen, pendant God of War (2018) et Ragnarök.
    ("godofwar", "god of war laufey"): "Year 152+",
    # Synopsis officiel de Capcom : « In the winter of 2021… ».
    ("residentevil", "resident evil requiem echoes of spencer"): "2021",
    # Avatar Almanac, « Chronology: 399 AG » sur la saison 2 (Book 2: Discovery).
    # TMDB porte les épisodes, l'Almanac la date : elle vaut pour toute la
    # saison 2. À revoir quand la saison 3 sera datée.
    ("avatar", "avatar seven havens"): "399 AG",
}


def main():
    # `py radar.py --ics` refait les agendas depuis le radar.json en place,
    # sans rien demander au réseau.
    if "--ics" in sys.argv:
        with open("radar.json", encoding="utf-8") as f:
            ecrire_agendas(json.load(f))
        return
    # Un wiki qui ne répond pas ne veut pas dire qu'il n'y a plus rien à venir.
    # Le 20 octobre 2026, Fandom a rendu 503 à l'API et 403 à la page : les
    # treize comics et romans Star Wars ont disparu du radar d'un coup, sans
    # autre trace que deux lignes de journal. Une source wiki qui ne rend
    # aucune entrée reprend donc celles de la veille, tant qu'elles sont à
    # venir dans l'un des deux pays. TMDB n'y est pas : il sert six univers à
    # la fois, et une panne s'y verrait partout.
    try:
        with open("radar.json", encoding="utf-8") as f:
            veille = json.load(f)
    except Exception:
        veille = []
    VEILLE.extend(veille)
    WIKIS = {source_avatar_almanac: "Avatar Almanac", source_wookieepedia: "Wookieepedia",
             source_assassinscreed: "Assassin's Creed Wiki", source_witcher: "Witcher Wiki",
             source_bladerunner: "Blade Runner Wiki"}
    for fn in (source_tmdb, source_tmdb_attendus, source_avatar_almanac, source_wookieepedia,
               source_startrek, source_assassinscreed, source_witcher, source_bladerunner,
               source_godofwar, source_residentevil, source_monsterverse,
               source_darkhorse, source_titan, source_marvel, source_steam):
        avant = len(results)
        try:
            fn()
        except Exception:
            log(f"{fn.__name__} : crash inattendu\n{traceback.format_exc(limit=2)}")
        nom = WIKIS.get(fn)
        if nom and len(results) == avant:
            repris = [e for e in veille if e.get("source") == nom
                      and max(e.get("date_sort") or "", e.get("date_sort_fr") or "") >= TODAY.isoformat()]
            results.extend(repris)
            if repris:
                log(f"{nom} : rien lu — {len(repris)} entrée(s) reprise(s) du radar de la veille")

    # Dédoublonnage : même titre, même univers. Les épisodes portent tous le
    # nom de leur série et rien d'autre — c'est leur repère de saison qui les
    # distingue, sans quoi une saison entière se réduirait à une seule carte.
    seen, uniq = set(), []
    dropped = sum(1 for e in results if e["precision"] == "tba")
    for e in sorted([r for r in results if r["precision"] != "tba"],
                    key=lambda x: x["date_sort"]):
        ep = e.get("ep") or {}
        k = (e["universe"], normalize(e["title"]), ep.get("s"), ep.get("e"))
        if k in seen:
            continue
        seen.add(k)
        uniq.append(e)
    for e in uniq:
        era = ERAS.get((e["universe"], normalize(e["title"])))
        if era and not e.get("era"):
            e["era"] = era

    # Un film et une série qui portent le même nom, le même jour, dans le même
    # univers, ne sont pas deux sorties : c'est une fiche de trop chez TMDB.
    # « VisionQuest » est arrivé le 20 septembre 2026 en Film et en Série pour
    # le 14/10 — la fiche film, 0 minute, reprenait le synopsis de la série.
    # C'est la série qu'on garde : elle a ses épisodes, donc sa suite.
    series = {(e["universe"], normalize(e["title"]), e["date_sort"])
              for e in uniq if e.get("ep") or e["kindKey"] == "tv"}
    avant = len(uniq)
    uniq = [e for e in uniq
            if not (e["kindKey"] == "film" and not e.get("ep")
                    and (e["universe"], normalize(e["title"]), e["date_sort"]) in series)]
    if len(uniq) != avant:
        log(f"Doublons  : {avant - len(uniq)} fiche(s) film écartée(s) — "
            f"même titre et même jour qu'une série")

    fill_wiki_synopses(uniq)
    fill_wiki_synopses_fr(uniq)
    radar_covers.pose(uniq, log)
    if excluded:
        log(f"Exclus    : {len(excluded)} (LEGO / novélisations) — "
            + "; ".join(excluded[:6]) + ("…" if len(excluded) > 6 else ""))
    log(f"TOTAL     : {len(uniq)} sortie(s) datée(s) · {dropped} sans date écartée(s)")

    page = PAGE.format(
        gen=datetime.datetime.now(TZ).strftime("%d/%m/%Y à %H:%M"),
        total=len(uniq),
        legend="".join(f'<span><i style="background:{c}"></i>{l}</span>'
                       for l, c in LEGEND),
        body=render(uniq),
        report=html.escape("\n".join(report)))
    with open("radar.html", "w", encoding="utf-8") as f:
        f.write(page)
    with open("radar.json", "w", encoding="utf-8") as f:
        json.dump(uniq, f, ensure_ascii=False, indent=1)
    ecrire_agendas(uniq)
    print("radar.html généré")


if __name__ == "__main__":
    main()
