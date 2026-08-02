# Exercices corrigés — DeltaNet : corriger la mémoire

## Exercice 1 — Tracer

Reproduisez le mécanisme suivant, nommez chaque état et vérifiez les formes: `v̂=Sᵀk`.

<details><summary>Solution</summary>

Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer. La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké.

</details>

## Exercice 2 — Calculer

Si S lit [0,6;0,2] pour une cible [1;0], l’erreur [0,4;−0,2] pilote seulement la correction manquante, contrairement à une addition complète de la cible. Refaites le calcul après avoir augmenté de 20 % la variable contrôlable; expliquez le sens du changement.

<details><summary>Solution</summary>

La procédure correcte est : écrire les valeurs, appliquer la formule dans l’ordre, contrôler les unités/formes, puis comparer la sortie. Une hausse de 20 % n’implique un effet linéaire que si la formule l’est localement.

</details>

## Exercice 3 — Décider

Proposez un cas où ce mécanisme est utile et un cas où son compromis est inacceptable. Citez la preuve qui manquerait avant une décision produit.

<details><summary>Solution</summary>

La règle delta réduit certaines interférences; elle ne crée pas une capacité illimitée et sa stabilité dépend des clés, portes et normalisations. La décision exige au minimum une évaluation qualité, un profil mémoire/latence sur le matériel cible et une source primaire pour toute spécification nommée.

</details>

## Procédure de vérification

Avant de conclure, consignez les formes ou unités, la valeur avant intervention, la variable modifiée, la valeur après intervention et la limite de l’expérience. Cette trace permet à une autre personne de reproduire le calcul et de contredire une interprétation trop large.

## Défi — Contradiction

Un collègue affirme : « ce mécanisme prouve un contexte infini et sans perte ». Rédigez une réponse de quatre phrases : état, preuve, frontière, prochaine expérience.

<details><summary>Solution possible</summary>

L’état ou le cache a une taille et une règle définies. Le mécanisme montre comment l’information est écrite et lue, pas une conservation parfaite. La limite observée est : La règle delta réduit certaines interférences; elle ne crée pas une capacité illimitée et sa stabilité dépend des clés, portes et normalisations. La prochaine preuve est un test de rappel contrôlé avec longueur et interférence croissantes.

</details>

## Barème et prolongement

- 1 point — chaîne causale correcte
- 1 point — calcul ou formes reproductibles
- 1 point — limite explicitement nommée
- 1 point — preuve suivante concrète

Prolongement : comparez ce mécanisme à une alternative de la session précédente en gardant fixes la tâche, la longueur et le matériel. Produisez un tableau qualité, mémoire, latence et risque de preuve.
