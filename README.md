# CHAOS — laboratoire de dynamique numérique

CHAOS étudie la part des instabilités numériques attribuable à l'arithmétique, à la discrétisation et aux dynamiques intrinsèques. Projet autonome, sans dépendance à HYDROS ou ARKHÉ Origins. Les hypothèses doivent être falsifiables ; aucune hypothèse du CODEX GEOMETRIA n'est présumée vraie en dehors de son domaine démontré.

## Version 0.1.0 — INITIUM

Node.js 22+, aucune dépendance externe :

```sh
npm test
npm run experiment
```

La première expérience compare Float64, paire compensée de Float64 et référence par intervalles dyadiques BigInt à 512 bits, sur la suite logistique x -> 4x(1-x). Les décisions de dépassement du seuil utilisent des entiers exacts ; les valeurs décimales du rapport sont arrondies pour affichage. Le budget de défaut local et sa propagation majorée sont calculés séparément. La seconde expérience utilise la dynamique rationnelle exacte du doublement sur le cercle, équivariante par réflexion.

Voir [protocole et résultats](docs/INITIUM.md). Les cinq axes de recherche sont Angle, Énergie, Symétrie, Perte et Temps. Une suite logistique n'a pas d'énergie mécanique à conserver : ne pas inventer d'invariant physique pour cette expérience.

## Version 0.2.0 — DISSYMMETRIA

`npm run symmetry` compare deux repères mathématiquement équivalents à une référence dyadique exacte, dans quatre régimes de l'application en tente impaire. Mesure séparée des défauts de réflexion et de trajectoire. Voir [DISSYMMETRIA](docs/DISSYMMETRIA.md).

## Version 0.3.0 — CONSERVATIO · REVERSIBILITAS

`npm run reversibility` compare sept variantes d'intégration d'un oscillateur harmonique, avec retour temporel sans historique. Voir [CONSERVATIO](docs/CONSERVATIO.md) pour les résultats, la preuve de réversibilité des cisaillements entiers et les limites.

## Version 0.4.0 — ORDO DIFFERENS

`npm run ordo` mesure l'entropie à plusieurs résolutions et effectue des sauts temporels exacts par exponentiation matricielle modulaire. Voir [ORDO DIFFERENS](docs/ORDO-DIFFERENS.md).

## Étude ORIGO · OPPOSITIO

[Note sur les ruptures de segments à 92° et la résolution successive ou simultanée](docs/ORIGO-OPPOSITIO.md). Hypothèses et protocole expérimental à vérifier ; schéma comparatif vectoriel inclus.
