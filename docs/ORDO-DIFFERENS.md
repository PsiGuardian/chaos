# ORDO DIFFERENS — expérience 004

Hypothèse de recherche : une dynamique apparemment désordonnée peut posséder une représentation permettant des prédictions ou reconstructions moins coûteuses. Ce n'est pas une affirmation universelle. Distinguer destruction d'information, accessibilité observationnelle et coût computationnel. Une loi déterministe n'implique pas une représentation prédictive économique.

## Protocole

Application du chat d'Arnold A=[[2,1],[1,1]] sur le tore entier modulo 256. Son déterminant vaut 1; son inverse entier est [[1,-1],[-1,2]]. La dynamique continue sur le tore réel possède une direction expansive et une direction contractante (valeurs propres (3±sqrt(5))/2); la grille finie est une permutation périodique, pas une preuve de chaos asymptotique sur la grille. Population initiale uniforme sur les 256 points du carré 16x16 à l'origine. Observer des cases carrées de côtés 1,4,16,64,256, sans modifier la population. Pour une variable X uniforme sur les points et B la case contenant X, H(X)=H(B)+H(X|B)=8 bits; H(X|B)=sum_b (n_b/256) log2(n_b). Les logarithmes sont évalués en Float64. Cette identité suppose l'ensemble microscopique donné : le seul histogramme ne suffit pas à reconstruire cet ensemble, même si H(X|B)=0. Ni entropie thermodynamique ni mesure de difficulté algorithmique. Aucun bilan énergétique physique attribué à cette carte.

## Résultats

| Pas | Cases occupées (côté 16) | H(B) bits | H(X|B) bits |
|---:|---:|---:|---:|
| 0 | 1 | 0 | 8 |
| 2 | 12 | 3.233282 | 4.766718 |
| 4 | 74 | 5.919505 | 2.080495 |
| 6 | 213 | 7.655216 | 0.344784 |
| 12 | 256 | 8 | 0 |
| 21 | 223 | 7.733341 | 0.266659 |
| 30 | 189 | 7.456955 | 0.543045 |
| 192 | 1 | 0 | 8 |

Période de la matrice modulo 256 : 192 (vérification de toutes les puissances positives inférieures). Les entropies ne sont pas monotones. L'inverse retrouve les points originaux exactement, dans l'ordre initial, pour chaque observation. Exponentiation binaire modulaire avec BigInt : saut de 10^18 pas en 83 produits de matrices 2x2, puis une application par point; retour en 83 produits et une application par point. Aucun historique stocké. À module fixé, coût en opérations arithmétiques O(log |n| + N) au lieu de O(|n| N) pour n pas explicites et N points. La période connue permettrait de réduire encore l'exposant. Aucun benchmark CPU; ne pas assimiler nombre de produits et temps mesuré. La construction ne s'étend pas automatiquement aux applications non linéaires, aux interactions locales ou aux observations intermédiaires obligatoires.

Node.js 22.16.0 : 30/30 tests natifs, dont 6 nouveaux. Reproduction : npm test ; npm run ordo. Aucun raccordement à HYDROS ou Origins.

## Registre

ORD-01/02/03/04/05 : premiers résultats sur la carte linéaire et observations à cinq résolutions; ORD-06 : représentation par puissance matricielle qualifiée; ORD-07 : complexité arithmétique, coût CPU ouvert; ORD-08/09/10 : variables manquantes, extension aux systèmes non linéaires et réfutation générale ouverts. Étudier ensuite les perturbations non linéaires de la carte, le coût de reconstruction avec observations partielles et les régimes mécaniques de JANUA (Hénon-Heiles). Les cinq axes Angle, Énergie, Symétrie, Perte et Temps restent distincts.
