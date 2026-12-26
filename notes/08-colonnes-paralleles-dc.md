# Pages en colonnes (DC, DC Animation, The Witcher, Zelda, Pokémon)

**Une branche à la fois, choisie aux onglets, à toutes les largeurs.** Côte à côte ou en carrousel, la colonne la plus haute donnait sa hauteur aux autres : des milliers de pixels vides.

- `.col.on:not([hidden])` : sans le `:not`, une branche décochée revient à l'écran. Idem `.ztabs button[hidden]{display:none}`.
- On arrive sur la branche la plus fournie, par décompte, sauf choix de Niko (`first:true`).
- Onglets collants dans leur zone. `--stick` **se mesure** (bas de la barre de filtres une fois collée, `ResizeObserver`), il ne s'écrit pas.
- Glissement au doigt : plus horizontal que vertical, plus de 55 px, moins de 700 ms, en `passive`, saute les branches décochées.
- **Rejoindre une entrée = ouvrir sa branche d'abord** (`reveal`) : « Reprendre », ancre, badges.
- La phrase d'aide est dans le `T` local de la page, pas dans `CG.t.swipe`.
