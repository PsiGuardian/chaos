# ORIGO V.2 · OPPOSITIO — angle, symétrie et causalité numérique

Note d'investigation dans le cadre de CHAOS / ORDO DIFFERENS. **Statut : hypothèse à vérifier, non résultat expérimental qualifié.**

## 1. Pourquoi deux formes différentes à 92° ?

Les deux captures communiquées montrent une ouverture de 92°. La première, ORIGO V.2 · OPPOSITIO, présente une structure ramifiée dense avec des interruptions visibles près de son axe vertical. La seconde montre une construction ramifiée en forme de cœur, avec six niveaux de subdivision et 126 segments.

| Paramètre | ORIGO — OPPOSITIO | Construction fractale en cœur |
|---|---|---|
| Angle | 92° | 92° |
| Symétrie | 50/50 | Bilatérale visible |
| Énergie initiale | 1,98 affichée | Non indiquée |
| Perte par couple | 1,3 % | Non indiquée |
| Temps entre angles | 0,5 s | Non indiqué |
| Subdivisions | Propagation temporelle | 6 niveaux |
| Rencontres entre segments | Évoquées par les règles de l'interface | Non établies |
| Nombre de segments | Non visible | 126 |

À droite, la forme en cœur résulte principalement de la répétition géométrique d'une règle de subdivision. À gauche, la construction est soumise à des règles supplémentaires de propagation, de répartition énergétique, de pertes et de rencontres susceptibles de modifier sa trajectoire. Les règles exactes restent à confirmer dans le code.

**L'égalité des angles ne garantit donc pas l'égalité des formes.** Il faudrait également comparer la définition de l'angle, les longueurs et orientations des branches, leur profondeur, la géométrie des rencontres et le traitement des événements.

## 2. Pourquoi cette rupture verticale ?

Une hypothèse est liée à l'ordre informatique de création des angles. Lorsqu'une branche rencontre un angle déjà créé, elle peut subir une interruption alors que l'autre poursuit sa propagation. Si l'état du domaine est modifié immédiatement après chaque création, deux événements modélisés comme physiquement simultanés peuvent être traités comme deux événements successifs.

![Traitement successif et traitement simultané](images/origo-traitement-successif-simultane.svg)

*Illustration conceptuelle reprise du schéma explicatif initial : à gauche, une branche peut bénéficier d'une priorité informatique ; à droite, les rencontres sont évaluées selon les mêmes conditions. Les tracés ne sont ni des captures ni des résultats d'exécution d'ORIGO.*

Un traitement simultané peut reposer sur un état initial commun : proposer les événements d'une même échéance, détecter les rencontres entre propositions, résoudre les conflits selon une règle symétrique et valider les modifications ensemble. L'évaluation simultanée ne garantit pas, à elle seule, une résolution physique correcte ni l'absence de rupture.

Le code HTML exact d'ORIGO V.2 n'a pas été examiné pour cette note. La rupture visible peut également découler des règles géométriques, de la dissipation, d'une condition d'arrêt ou de la représentation graphique. Il n'est pas établi qu'elle soit causée par l'ordre informatique.

## 3. Rapport avec les cinq maîtres mots

| Principe | Piste d'investigation |
|---|---|
| Angle | Même valeur affichée, mais vérifier la convention géométrique. |
| Énergie | Répartition entre les branches et bilans des rencontres. |
| Symétrie | Invariance par réflexion des règles et des états. |
| Perte | Effet de la dissipation et des résidus numériques sur la propagation. |
| Temps | Échéances physiques et ordre informatique de résolution. |

Le temps pourrait constituer une variable déterminante, non à cause du temps physique lui-même, mais à cause de sa représentation informatique.

## 4. Protocole expérimental proposé

Reproduire la configuration visible : mode 2D, angle de 92°, énergie affichée de 1,98, symétrie 50/50, perte de 1,3 % par couple, intervalle de 0,5 s, option « angle créateur inverse » désactivée. Fixer la même durée et les mêmes règles, la même condition initiale et les mêmes tolérances.

| Expérience | Ordre de résolution |
|---|---|
| A | Gauche puis droite |
| B | Droite puis gauche |
| C | Ordre aléatoire avec graines reproductibles |
| D | Résolution simultanée des rencontres |

Mesurer le nombre de segments, leurs coordonnées et connexions, les rencontres, les interruptions, la distribution d'énergie et les pertes, le défaut de réflexion et la dépendance à l'ordre de parcours. Comparer les états à échéances identiques, et non le seul rendu.

Si les trois premières exécutions donnent des ruptures différentes tandis que la quatrième est indépendante de l'ordre informatique, cela indiquera une dissymétrie algorithmique dans les traitements successifs testés. Si les ruptures persistent, il faudra rechercher leur origine dans les règles géométriques et énergétiques elles-mêmes, sans exclure d'autres défauts numériques.

## 5. Registre

- ORD-21 : reproduire ORIGO V.2 · OPPOSITIO depuis le code source exact — ouvert.
- ORD-22 : comparer les ordres de résolution et le traitement simultané — ouvert.
- ORD-23 : mesurer la symétrie, les résidus, la topologie et les bilans énergétiques — ouvert.
- ORD-24 : déterminer si la structure discontinue possède une représentation reconstructible et économique — ouvert.

Aucune modification de HYDROS, d'ARKHÉ Origins ou du simulateur ORIGO. Aucune expérience comparative A–D exécutée dans ce lot documentaire.
