# Exercices corrigés — Attention Q/K/V : des projections à la sortie causale

## Exercice 1 — Tracer

Reproduisez le mécanisme suivant, nommez chaque état et vérifiez les formes: `Q=XW_Q, K=XW_K, V=XW_V`.

<details><summary>Solution</summary>

Chaque représentation x produit q=xW_Q, k=xW_K et v=xW_V. La requête exprime ce que la position cherche; la clé décrit comment elle peut être retrouvée; la valeur porte l’information à mélanger. Le produit scalaire q·k mesure l’alignement. Dans « Maya posa le livre… Elle le reprit », une tête peut apprendre que la requête de « Elle » s’aligne avec la clé de « Maya ».

</details>

## Exercice 2 — Calculer

Trace réduite : q=[2,1], clés k_Maya=[1,1], k_livre=[0,2]. Scores bruts : 3 et 2; avec d_head=4, division par √4=2 donne 1,5 et 1. Une multiplication intermédiaire 2 × 4 illustre le contrôle des dimensions. Softmax ≈ [0,62;0,38]. La sortie mélange 62 % de v_Maya et 38 % de v_livre. Pour une position antérieure, le masque causal supprimerait toute clé future. Refaites le calcul après avoir augmenté de 20 % la variable contrôlable; expliquez le sens du changement.

<details><summary>Solution</summary>

La procédure correcte est : écrire les valeurs, appliquer la formule dans l’ordre, contrôler les unités/formes, puis comparer la sortie. Une hausse de 20 % n’implique un effet linéaire que si la formule l’est localement.

</details>

## Exercice 3 — Décider

Proposez un cas où ce mécanisme est utile et un cas où son compromis est inacceptable. Citez la preuve qui manquerait avant une décision produit.

<details><summary>Solution</summary>

Les cartes d’attention ne prouvent pas à elles seules une explication causale du comportement global du modèle. La décision exige au minimum une évaluation qualité, un profil mémoire/latence sur le matériel cible et une source primaire pour toute spécification nommée.

</details>

## Procédure de vérification

Avant de conclure, consignez les formes ou unités, la valeur avant intervention, la variable modifiée, la valeur après intervention et la limite de l’expérience. Cette trace permet à une autre personne de reproduire le calcul et de contredire une interprétation trop large.

## Défi — Contradiction

Un collègue affirme : « ce mécanisme prouve un contexte infini et sans perte ». Rédigez une réponse de quatre phrases : état, preuve, frontière, prochaine expérience.

<details><summary>Solution possible</summary>

L’état ou le cache a une taille et une règle définies. Le mécanisme montre comment l’information est écrite et lue, pas une conservation parfaite. La limite observée est : Les cartes d’attention ne prouvent pas à elles seules une explication causale du comportement global du modèle. La prochaine preuve est un test de rappel contrôlé avec longueur et interférence croissantes.

</details>

## Barème et prolongement

- 1 point — chaîne causale correcte
- 1 point — calcul ou formes reproductibles
- 1 point — limite explicitement nommée
- 1 point — preuve suivante concrète

Prolongement : comparez ce mécanisme à une alternative de la session précédente en gardant fixes la tâche, la longueur et le matériel. Produisez un tableau qualité, mémoire, latence et risque de preuve.
