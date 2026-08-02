# Exercices corrigés — Kimi Delta Attention : étude de cas bornée

## Exercice 1 — Tracer

Reproduisez le mécanisme suivant, nommez chaque état et vérifiez les formes: `input → state → output`.

<details><summary>Solution</summary>

Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé. Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité.

</details>

## Exercice 2 — Calculer

Pour une porte vectorielle [0,9;0,2], le premier canal conserve presque toute sa trace tandis que le second oublie rapidement. La même correction delta peut donc avoir des effets temporels différents par canal. Refaites le calcul après avoir augmenté de 20 % la variable contrôlable; expliquez le sens du changement.

<details><summary>Solution</summary>

La procédure correcte est : écrire les valeurs, appliquer la formule dans l’ordre, contrôler les unités/formes, puis comparer la sortie. Une hausse de 20 % n’implique un effet linéaire que si la formule l’est localement.

</details>

## Exercice 3 — Décider

Proposez un cas où ce mécanisme est utile et un cas où son compromis est inacceptable. Citez la preuve qui manquerait avant une décision produit.

<details><summary>Solution</summary>

Les spécifications exactes de Kimi K3 ne sont pas revendiquées comme vérifiées dans cette leçon; elles exigent une publication primaire identifiable. La décision exige au minimum une évaluation qualité, un profil mémoire/latence sur le matériel cible et une source primaire pour toute spécification nommée.

</details>

## Procédure de vérification

Avant de conclure, consignez les formes ou unités, la valeur avant intervention, la variable modifiée, la valeur après intervention et la limite de l’expérience. Cette trace permet à une autre personne de reproduire le calcul et de contredire une interprétation trop large.

## Défi — Contradiction

Un collègue affirme : « ce mécanisme prouve un contexte infini et sans perte ». Rédigez une réponse de quatre phrases : état, preuve, frontière, prochaine expérience.

<details><summary>Solution possible</summary>

L’état ou le cache a une taille et une règle définies. Le mécanisme montre comment l’information est écrite et lue, pas une conservation parfaite. La limite observée est : Les spécifications exactes de Kimi K3 ne sont pas revendiquées comme vérifiées dans cette leçon; elles exigent une publication primaire identifiable. La prochaine preuve est un test de rappel contrôlé avec longueur et interférence croissantes.

</details>

## Barème et prolongement

- 1 point — chaîne causale correcte
- 1 point — calcul ou formes reproductibles
- 1 point — limite explicitement nommée
- 1 point — preuve suivante concrète

Prolongement : comparez ce mécanisme à une alternative de la session précédente en gardant fixes la tâche, la longueur et le matériel. Produisez un tableau qualité, mémoire, latence et risque de preuve.
