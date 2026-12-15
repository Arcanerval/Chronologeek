### Ce qui s'édite, et ce qui se produit

**Les vingt-huit pages du site ne s'éditent pas.** Elles sont produites depuis
`_proto/` par `node _proto/publier.mjs`, et toute retouche faite directement dans
`starwars.html` est perdue à la publication suivante — sans erreur, sans message.

La chaîne, dans l'ordre :

```
_proto/e-*.html + _proto/data*.js        ← le français, écrit à la main
        │  node _proto/traduire.mjs           les données anglaises
        │  node _proto/traduire-pages.mjs     les pages anglaises
        ▼
_proto/en-*.html + _proto/data-*-en.js
        │  node _proto/publier.mjs
        ▼
26 pages + /data/ + app.js               ← le site, jamais édité à la main
```

Star Trek prend cette chaîne à l'envers : sa source est anglaise, et
`node _proto/traduire-startrek.mjs` en tire le français. Voir « Star Trek, la
chaîne inversée » plus bas. **The Walking Dead fait pareil** —
`en-twd.html` + `data-twd-en.js` sont la source, `node _proto/traduire-twd.mjs`
écrit `e-twd.html` et `data-twd.js`. Publié le 16 août 2026 sous
`/walkingdead` et `/fr/walkingdead`. **Dragon Age est le troisième** —
`en-dragonage.html` + `data-dragonage-en.js` sont la source,
`node _proto/traduire-dragonage.mjs` écrit `e-dragonage.html` et
`data-dragonage.js`. Publié le 20 août 2026 sous `/dragonage` et
`/fr/dragonage`. **Assassin's Creed est le quatrième** —
`en-assassinscreed.html` + `data-assassinscreed-en.js` sont la source,
`node _proto/traduire-assassinscreed.mjs` écrit `e-assassinscreed.html` et
`data-assassinscreed.js`. Publié le 25 août 2026 sous `/assassinscreed` et
`/fr/assassinscreed`. **DC Animation est le cinquième** —
`en-dcanimation.html` + `data-dcanimation-en.js` sont la source,
`node _proto/traduire-dcanimation.mjs` écrit `e-dcanimation.html` et
`data-dcanimation.js`. Publié le 4 septembre 2026 sous `/dcanimation` et
`/fr/dcanimation`. **Jurassic World est le sixième** —
`en-jurassic.html` + `data-jurassic-en.js` sont la source,
`node _proto/traduire-jurassic.mjs` écrit `e-jurassic.html` et
`data-jurassic.js`. Publié le 11 septembre 2026 sous `/jurassicworld` et
`/fr/jurassicworld` : le site compte trente pages et dix univers.
**The Witcher est le septième** — `en-witcher.html` + `data-witcher-en.js`
sont la source, `node _proto/traduire-witcher.mjs` écrit `e-witcher.html` et
`data-witcher.js`. Publié le 20 septembre 2026 sous `/witcher` et
`/fr/witcher` : le site compte trente-deux pages et onze univers.
**Resident Evil est le huitième** — `en-residentevil.html` + `data-re-en.js`
sont la source, `node _proto/traduire-residentevil.mjs` écrit
`e-residentevil.html` et `data-re.js`. Publié le 24 septembre 2026 sous
`/residentevil` et `/fr/residentevil` : le site compte trente-quatre pages
et douze univers. Trente œuvres en quatre phases, aucune traduite — Capcom
n'a jamais sorti un titre de la saga en français, et c'est la seule page du
site dont `RETROUVES` est vide.
**Blade Runner est le neuvième** — `en-bladerunner.html` +
`data-bladerunner-en.js` sont la source, `node _proto/traduire-bladerunner.mjs`
écrit `e-bladerunner.html` et `data-bladerunner.js`. Publié le 12 octobre 2026
sous `/bladerunner` et `/fr/bladerunner` : le site compte trente-six pages et
treize univers. Seize œuvres en trois ères — voir « Blade Runner, le treizième
univers » plus bas.
**Le Monsterverse est le dixième** — `en-monsterverse.html` +
`data-monsterverse-en.js` sont la source, `node _proto/traduire-monsterverse.mjs`
écrit `e-monsterverse.html` et `data-monsterverse.js`. Publié le 7 novembre 2026
sous `/monsterverse` et `/fr/monsterverse` : le site compte trente-huit pages et
quatorze univers. Voir « Le Monsterverse, le quatorzième univers » plus bas.
**Borderlands est le onzième** — `en-borderlands.html` +
`data-borderlands-en.js` sont la source, `node _proto/traduire-borderlands.mjs`
écrit `e-borderlands.html` et `data-borderlands.js`. Publié le 16 novembre
2026 sous `/borderlands`, `/fr/borderlands`, `/es/borderlands` et
`/pt/borderlands` : quinze univers. Voir « Borderlands, le quinzième univers »
plus bas.
**The Legend of Zelda est le douzième** — `en-zelda.html` + `data-zelda-en.js`
sont la source, `node _proto/traduire-zelda.mjs` écrit `e-zelda.html` et
`data-zelda.js`. Publié le 24 novembre 2026 sous `/zelda`, `/fr/zelda`,
`/es/zelda` et `/pt/zelda` : seize univers. Voir « The Legend of Zelda, le
seizième univers » plus bas.
**God of War est le treizième** — `en-godofwar.html` + `data-godofwar-en.js`
sont la source (écrite par `construire-godofwar.mjs`), `node _proto/traduire-godofwar.mjs`
écrit `e-godofwar.html` et `data-godofwar.js`. Publié le 6 décembre 2026 sous
`/godofwar`, `/fr/godofwar`, `/es/godofwar` et `/pt/godofwar` : dix-sept univers.
Voir « God of War, le dix-septième univers » plus bas.
**Alien / Predator est le quatorzième** — `en-avp.html` + `data-avp-en.js` sont
la source (écrite par `construire-avp.mjs`), `node _proto/traduire-avp.mjs` écrit
`e-avp.html` et `data-avp.js`. Publié le 13 décembre 2026 sous `/alienpredator`,
`/fr/alienpredator`, `/es/alienpredator` et `/pt/alienpredator` : dix-huit univers.
Voir « Alien / Predator, le dix-huitième univers » plus bas.

`py sync.py check` vérifie ensuite la parité des deux langues.

**Règle absolue : toute modification d'une page racine doit être répliquée dans `/fr/`.**
Elle tient toujours — elle est simplement assurée par la chaîne : on écrit en
français, l'anglais se déduit, et les deux sortent ensemble.
