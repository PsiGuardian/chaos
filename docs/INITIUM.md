# INITIUM — expérience 001

Hypothèse H1 : la conservation de résidus arithmétiques repousse la divergence numérique. H2 (à réfuter ou préciser) : toute instabilité chaotique résulte d'un défaut de symétrie ou de conservation numérique. Distinguer symétrie des lois, symétrie des états, stabilité et chaos. Référence scientifique : Klöwer et al., Scientific Reports 13, 11410 (2023), DOI 10.1038/s41598-023-37004-4. Axes du CODEX XLIII (Angle, Énergie, Symétrie, Perte, Temps), Le-Cartel b288c389bd927fb71e5a3d2a111a3909df02c8df.

## Protocole

Même condition initiale dyadique exacte 1/8, même application logistique, 160 itérations, seuil binaire64 de 1e-6. A : expression Float64. B : deux composantes Float64, TwoSum et produit de Dekker, corrections de produits croisés. C/D : intervalle dyadique à 512 bits, extrêmes exacts de la parabole (incluant le maximum en 1/2), division entière arrondie vers l'extérieur. La référence encadre la trajectoire réelle, elle n'est pas une trajectoire exacte unique. Les encodages des nombres flottants sont exacts lorsque la grille dyadique est suffisamment fine ; sinon refus. Le dépassement est établi par comparaison entière de la distance minimale à l'intervalle et du seuil encodé. Les nombres décimaux du JSON sont uniquement des observations arrondies. Le budget global majoré utilise B(n+1)=min(1,4B(n)+d(n)), où d est une borne du défaut local, puisque la dérivée de l'application a une norme au plus 4 sur [0,1]. Le budget peut devenir très pessimiste. L'estimation de Lyapunov est une moyenne flottante des logarithmes des dérivées sur les milieux des intervalles, pas un certificat d'exposant asymptotique. Ne pas l'utiliser lorsque l'intervalle est large ou approche le point critique. La paire compensée n'est pas une arithmétique exacte et n'élimine pas tout arrondi. Aucun solveur d'EDO ni coût CPU comparatif n'est qualifié ici.

## Résultat (Node.js 22.16.0)

8/8 tests natifs passent. Premier dépassement certifié de 1e-6 : Float64 41, compensé 98. Largeur de l'intervalle final 6.168789153925103e-109. Exposant fini estimé 0.6952553401109641 par itération (ln 2 = 0.6931471805599453). Le premier dépassement n'est pas un franchissement irréversible : les trajectoires peuvent se rapprocher ensuite. A l'itération 40, erreur Float64 4.6720072479715905e-7, compensée 4.7274265177556706e-24. Le budget global Float64 a déjà saturé à 1 ; celui compensé vaut environ 3.8268872541555014e-13. Les données détaillées sont régénérables avec npm run experiment.

## Contre-exemple exact

Sur R/Z, T(x)=2x mod 1 et R(x)=-x mod 1 vérifient T(R(x))=R(T(x)). Avec x0=1/3 et y0=1/3+2^-80, les deux trajectoires sont calculées exactement par entiers modulo 3*2^80. Leur distance circulaire double à chaque itération jusqu'à 1/2 à l'itération 79. Une loi symétrique peut amplifier une perturbation sans erreur arithmétique ; ces deux trajectoires rationnelles sont éventuellement périodiques, pas une preuve par simulation d'une orbite apériodique. La dynamique du doublement sur le cercle est un exemple classique de système chaotique. Ce test contredit l'identification générale de l'instabilité à un défaut de symétrie des lois, pas l'étude de ruptures de symétrie d'états particuliers.

## Registre

- CHA-01 : laboratoire indépendant, implémenté.
- CHA-02 : distinction des défauts numériques et de l'instabilité intrinsèque, première expérience qualifiée.
- CHA-03 : exposant de Lyapunov fini, partiel.
- CHA-04 : référence par intervalles entiers, premier modèle qualifié.
- CHA-05 : horizon numérique, première expérience qualifiée.
- CHA-06 : étude des cycles numériques, ouverte.
- CHA-07 : précision adaptative et coût complet, ouvert.
- CHA-08 : Lorenz, intégrateurs et étude de convergence temporelle, ouvert.
- CHA-09 : double pendule, invariants et intégration symplectique, ouvert.
- CHA-10 : catalogue des symétries, mesures de rupture et tests de réfutation, ouvert.

Aucun lien d'exécution avec HYDROS ; RESIDUUM reste un chantier distinct. Licence à décider avec le propriétaire du dépôt.
