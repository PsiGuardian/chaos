# CONSERVATIO · REVERSIBILITAS — expérience 003

Oscillateur harmonique adimensionné q'=p, p'=-q, énergie H=(q²+p²)/2. État initial (1,1/4), h=1/8, 1024 pas aller et autant au retour avec -h. Aucun historique de trajectoire utilisé pour le retour. Comparer la norme euclidienne de l'erreur finale aller à la solution analytique évaluée par sin/cos Float64, l'écart relatif maximal de l'énergie pendant l'aller, et l'erreur finale aller-retour. La référence analytique évaluée en Float64 n'est pas une référence arithmétique certifiée. Les erreurs très proches de la précision flottante incluent son erreur.

Méthodes : Euler explicite, Euler symplectique (kick puis drift), Verlet vitesse (kick-drift-kick), point milieu implicite résolu analytiquement pour le modèle linéaire, rotation analytique, Verlet entier à 12 et 40 bits fractionnaires. Ce dernier utilise BigInt sans débordement à largeur fixe : chaque cisaillement ajoute ou retranche une fonction entière déterministe de la coordonnée inchangée. L'arrondi rationnel au plus proche avec égalités éloignées de zéro est impair. Le cisaillement de signe opposé est donc son inverse exact; la composition palindromique donne V(-h)V(h)=I sur la grille. Aucune sauvegarde de résidus ou d'états antérieurs requise. C'est une méthode connue de construction d'intégrateurs réversibles; voir Rein et Tamayo, JANUS: a bit-wise reversible integrator for N-body dynamics, MNRAS 473 (2018), DOI 10.1093/mnras/stx2479. Ce prototype n'implémente pas JANUS pour N corps.

## Résultats natifs

Node.js 22.16.0. 24/24 tests, dont 8 nouveaux. Inversion exacte sur 10404 états/pas entiers testés (51² x 4). Énergie initiale 0.53125. Les distances q,p sont adimensionnées.

| Méthode | Erreur aller | Écart relatif maximal énergie | Erreur retour |
|---|---:|---:|---:|
| Euler | 2887.579782 | 7852063.217451 | 8093721.506145 |
| Euler symplectique | 0.1263866103 | 0.0865050645 | 0.0866755785 |
| Verlet Float64 | 0.08644854266 | 0.00367646287 | 4.55631255e-15 |
| Point milieu | 0.17119716188 | 5.76793515e-14 | 5.88431819e-14 |
| Rotation analytique Float64 | 5.11910341e-14 | 9.82220841e-14 | 9.76373455e-14 |
| Verlet entier 12 | 0.11245129479 | 0.01206297033 | 0 |
| Verlet entier 40 | 0.08644854277 | 0.00367646286 | 0 |

Les deux retours entiers sont contrôlés par égalité exacte des BigInt, pas uniquement par une distance Float64 arrondie. Le point milieu préserve l'énergie quadratique en arithmétique réelle mais modifie la fréquence. Verlet conserve une énergie quadratique modifiée H_h=(p²+(1-h²/4)q²)/2 en arithmétique réelle. Euler explicite multiplie H par 1+h² à chaque pas, même lors du retour. Euler symplectique n'est pas auto-adjoint: son inverse utilise l'ordre inverse des cisaillements, et non le même ordre avec -h. Le test mesure donc l'auto-adjonction numérique, pas une absence générale d'inverse.

Raffinement à durée fixe T=16 : erreurs Verlet pour h=1/8,1/16,1/32,1/64 : 0.01016758248, 0.00254227442, 0.00063559178, 0.00015889939. Point milieu : 0.02142393196, 0.00536547757, 0.00134196011, 0.00033552691. Le comportement est compatible avec l'ordre deux. Augmenter les bits sans réduire h ne supprime pas l'erreur de discrétisation.

Conclusion : retour exact, conservation d'un invariant et fidélité de la trajectoire sont des critères indépendants. L'inversion exacte ne démontre ni une trajectoire exacte ni une conservation de l'information physique. L'oscillateur est intégrable, non chaotique. Prochaine expérience : Hamiltonien non linéaire avec régimes réguliers/chaotiques, comparaison des exposants, de la réversibilité et de la convergence. Pas de calcul compensé général, de benchmark CPU, de précision adaptative ou d'intégration HYDROS dans ce lot.

Reproduction : npm test ; npm run reversibility.
