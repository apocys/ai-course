# Exercices corrigés — Cache KV, mémoire récurrente, MLA et bas rang

## Exercice 1 — Tracer

Reproduisez le mécanisme suivant, nommez chaque état et vérifiez les formes: `bytes≈tokens×layers×2×heads×d_head×bytes/value`.

<details><summary>Solution</summary>

Chaque token passé conserve clés et valeurs par couche. La récupération est fidèle aux représentations stockées, mais la mémoire croît avec la séquence. Un état matriciel résume le passé dans une taille indépendante du nombre de tokens. Il paie cette stabilité par compression et interférence.

</details>

## Exercice 2 — Calculer

Avec 32 couches, 8 têtes KV, d_head=128, BF16 et 4 096 tokens, le cache brut simplifié vaut 4 096×32×2×8×128×2 octets ≈ 1 Gio. Diviser la largeur latente par quatre réduit le terme par token, pas sa croissance linéaire. Refaites le calcul après avoir augmenté de 20 % la variable contrôlable; expliquez le sens du changement.

<details><summary>Solution</summary>

La procédure correcte est : écrire les valeurs, appliquer la formule dans l’ordre, contrôler les unités/formes, puis comparer la sortie. Une hausse de 20 % n’implique un effet linéaire que si la formule l’est localement.

</details>

## Exercice 3 — Décider

Proposez un cas où ce mécanisme est utile et un cas où son compromis est inacceptable. Citez la preuve qui manquerait avant une décision produit.

<details><summary>Solution</summary>

Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle. La décision exige au minimum une évaluation qualité, un profil mémoire/latence sur le matériel cible et une source primaire pour toute spécification nommée.

</details>

## Procédure de vérification

Avant de conclure, consignez les formes ou unités, la valeur avant intervention, la variable modifiée, la valeur après intervention et la limite de l’expérience. Cette trace permet à une autre personne de reproduire le calcul et de contredire une interprétation trop large.

## Défi — Contradiction

Un collègue affirme : « ce mécanisme prouve un contexte infini et sans perte ». Rédigez une réponse de quatre phrases : état, preuve, frontière, prochaine expérience.

<details><summary>Solution possible</summary>

L’état ou le cache a une taille et une règle définies. Le mécanisme montre comment l’information est écrite et lue, pas une conservation parfaite. La limite observée est : Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle. La prochaine preuve est un test de rappel contrôlé avec longueur et interférence croissantes.

</details>

## Barème et prolongement

- 1 point — chaîne causale correcte
- 1 point — calcul ou formes reproductibles
- 1 point — limite explicitement nommée
- 1 point — preuve suivante concrète

Prolongement : comparez ce mécanisme à une alternative de la session précédente en gardant fixes la tâche, la longueur et le matériel. Produisez un tableau qualité, mémoire, latence et risque de preuve.
