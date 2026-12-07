# DISSYMMETRIA — expérience 002

Hypothèse : une symétrie mathématique des lois ne suffit pas à garantir la fidélité des trajectoires numériques. Un changement de coordonnées exact en arithmétique réelle peut introduire un défaut de covariance numérique. Ces deux effets doivent être mesurés séparément.

## Protocole

Application impaire F_a(x)=a sign(x) min(|x|,1-|x|), sur [-1,1], avec a=1/2,1,3/2,2. Sur chaque branche affine, la valeur absolue de la pente vaut a; la continuité donne une constante globale de Lipschitz a. Pour a<1 le système contracte vers zéro; a=1 est neutre dans la branche centrale; a>1 introduit expansion et repliement. Cela ne constitue pas un certificat d'apériodicité de chaque orbite. En particulier la condition dyadique 1/8 atteint zéro dans le cas a=2.

Conditions initiales opposées +/-1/8. Trois chemins : Float64 centré, Float64 dans le repère z=1+x (application z'=1+F_a(z-1)), référence exacte sur la grille dyadique 2^-512. La référence refuse si une division n'est pas exacte; aucune approximation de la référence n'est admise. La grille suffit ici pour 160 pas. Les valeurs d'erreur et les seuils sont comparés en entiers BigInt, puis convertis en Float64 uniquement pour l'affichage. Le défaut de réflexion est |x_plus+x_minus|. Le défaut local est |q_next-F_a(q)|. Le budget par trajectoire est B_next=min(2,ceil(a*B)+defaut), en unités de la grille; le budget initial inclut l'encodage. La limite 2 provient du diamètre du domaine. Aucun bilan énergétique physique n'est attribué à cette application abstraite.

## Résultats natifs

Node.js 22.16.0, 16/16 tests (8 historiques, 8 nouveaux). Les bornes entières contiennent les erreurs exactes à chaque pas dans les quatre expériences. Les tests de réflexion couvrent 8196 cas sur grille et 4000 cas flottants. Les erreurs affichées sont arrondies.

| a | Erreur centree finale | Erreur decalee finale | Defaut de reflexion decale final |
|---:|---:|---:|---:|
| 0.5 | 0 | 8.552847072295026e-50 | 0 |
| 1 | 0 | 0 | 0 |
| 1.5 | 0.10329709190746912 | 0.11957634393313406 | 0.17525107692706698 |
| 2 | 0 | 0 | 0 |

Le défaut de réflexion centré est nul dans toutes ces expériences. Pour a=1.5, premier dépassement strict du seuil Float64 1e-6 : erreur centrée 109, erreur décalée 107, défaut de réflexion décalé 106. Ce ne sont pas des franchissements irréversibles. Le budget Lipschitz global finit par saturer à 2 et devient non informatif. Dans le régime contractant, l'encodage décalé finit par perdre la petite amplitude, tout en préservant la réflexion. Dans le régime a=2, l'orbite dyadique particulière est exactement représentable et atteint zéro; ne pas en conclure que toutes les orbites sont stables.

Le résultat est un contre-exemple à l'usage de la seule symétrie comme certificat de fidélité, et démontre un effet numérique du choix de coordonnées. Aucun résultat universel sur le chaos physique ou l'information perdue n'est revendiqué. Aucune mesure CPU comparative ni intégration HYDROS.

## Suite du registre

CHA-02, CHA-05, CHA-10 : deux régimes stables et deux expansifs, défaut de covariance et fidélité séparés. CHA-04 : référence dyadique exacte pour cette famille. CHA-06 : cycles artificiels et précision variable restent ouverts. CHA-07 : sélection de précision et coût ouvert. CHA-08/09 : EDO, Lorenz et double pendule restent ouverts. Prochaine expérience : propagation des défauts par direction et stabilité transverse, puis intégrateur d'un système hamiltonien avec invariant énergétique connu.

Reproduction : npm test ; npm run symmetry.
