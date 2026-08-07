# Guide du professeur — Attention linéaire et mémoire matricielle fixe

**Durée:** 120 minutes<br>
**Positionnement:** Passer d’un carnet de tokens croissant à une matrice d’état fixe, puis mesurer la lecture et les interférences.<br>
**Preuve attendue:** Mécanismes établis ; les simplifications numériques sont pédagogiques.

## Résultats observables et préparation

- Manipuler produits scalaires et extérieurs.
- Écrire et lire une matrice d’état.
- Diagnostiquer l’interférence.

Avant la séance, le formateur exécute lui-même le cas guidé et le laboratoire, imprime le paquet d’exercices, prépare un tableau à quatre colonnes — hypothèse, prédiction, observation, écart — et vérifie que chaque notation mathématique est accompagnée de ses dimensions. La démonstration ne doit pas devenir une lecture de slides.

## Diagnostic

1. Expliquez en une phrase: **Fondations matricielles**. Quelle observation rendrait votre explication fausse ?
2. Expliquez en une phrase: **Produit scalaire**. Quelle observation rendrait votre explication fausse ?
3. Expliquez en une phrase: **Produit extérieur**. Quelle observation rendrait votre explication fausse ?

**Décision pédagogique:** si deux réponses sur trois restent nominales ou sans condition de validité, reprendre le vocabulaire avec un exemple numérique avant toute formule. Une réponse fluide mais non falsifiable n’est pas considérée comme acquise.

## Plan minuté

| Temps | Activité | Preuve observable |
|---|---|---|
| 0–10 min | Diagnostic individuel, puis comparaison en binôme | Trois réponses et une incertitude nommée |
| 10–25 min | Mise en situation et vocabulaire | Schéma entrée → état → sortie annoté |
| 25–55 min | Développement du mécanisme au tableau | Formes, hypothèses et calcul intermédiaire visibles |
| 55–75 min | Cas guidé, erreurs volontairement introduites | Correction argumentée, pas seulement le bon nombre |
| 75–95 min | Laboratoire causal : prédire, modifier une variable, exécuter | Tableau prédiction / observation / écart |
| 95–112 min | Exercices 1 et 2, correction croisée | Production conservée et barème appliqué |
| 112–120 min | Ticket de sortie et transfert | Mécanisme, frontière, prochaine expérience |

## Notes pédagogiques

## Chapitre 8 — Attention linéaire et mémoire matricielle de taille fixe

### 8.0 Les matrices depuis le début

But : comprendre les petits outils mathématiques utilisés à partir de ce chapitre. Un scalaire est un seul nombre, par exemple 3. Un vecteur est une liste ordonnée, par exemple [2, 5]. Une matrice est une grille rectangulaire de nombres. Sa forme s’écrit lignes × colonnes.

Imagine un vecteur comme le bulletin d’un élève et une matrice comme le registre de toute la classe. Les lignes peuvent représenter les élèves et les colonnes les matières.

**Étape par étape**

- A = [[1, 2, 3], [4, 5, 6]] possède 2 lignes et 3 colonnes : sa forme est donc 2 × 3.

- La transposée échange lignes et colonnes : transposer [2, 5] transforme une ligne en colonne.

- Un produit scalaire multiplie les éléments correspondants puis les additionne : [2, 3] · [4, 5] = 2×4 + 3×5 = 23.

- Un produit extérieur fabrique une grille : colonne [2, 3] × ligne [4, 5] = [[8, 10], [12, 15]].

- La multiplication matricielle répète des produits scalaires. Les formes doivent s’emboîter : (2 × 3)(3 × 4) donne (2 × 4).

**Exemple détaillé :** x = [2, 1] et W = [[3, 0], [4, 5]]. Alors xW = [2×3 + 1×4, 2×0 + 1×5] = [10, 5]. La matrice a mélangé les deux coordonnées d’entrée pour produire deux nouvelles coordonnées.

**Pourquoi c’est important :** Ces opérations sont la grammaire des réseaux neuronaux. Nous préciserons toujours ce que stocke une matrice et vérifierons sa forme.

**Vérification rapide :** quelle est la forme d’une grille de 4 lignes et 7 colonnes ? Réponse : 4 × 7.

### 8.1 D’un carnet qui grandit à un résumé de taille fixe

But : comprendre pourquoi l’attention ordinaire devient coûteuse. L’attention causale exacte conserve une clé et une valeur pour chaque jeton précédent. Pendant la génération, le cache clés-valeurs grandit donc avec la conversation.

L’attention exacte ressemble à la conservation de chaque ticket de caisse. L’attention linéaire essaie plutôt de maintenir un seul tableau comptable mis à jour.

**Étape par étape**

- Transformer chaque clé k avec une fonction de caractéristiques φ(k). Cette fonction change simplement les coordonnées avant la comparaison.

- Écrire l’association clé-valeur dans une matrice d’état S avec un produit extérieur : S ← S + φ(k) vᵀ.

- Lire avec une requête q : sortie ≈ φ(q)ᵀS. Un terme de normalisation peut aussi être utilisé.

- Les dimensions de S dépendent de la largeur de représentation, pas du nombre de jetons.

**Exemple détaillé :** partons de S = [[0,0],[0,0]]. Soit k = [1,0] et v = [3,4]. Le produit extérieur vaut [[3,4],[0,0]], donc le nouvel état S vaut [[3,4],[0,0]]. La requête q = [1,0] lit qᵀS = [3,4]. La requête [0,1] lit [0,0].

**Pourquoi c’est important :** La mémoire garde la même taille même après de nombreux jetons. Cela peut réduire la croissance de la mémoire et rendre le décodage récurrent efficace.

**Vérification rapide :** une mémoire de taille fixe signifie-t-elle une mémoire parfaite et illimitée ? Réponse : non. De nombreuses associations doivent partager la même grille limitée.

### 8.2 Interférence

But : comprendre la faiblesse principale d’une mémoire additive simple. Si deux clés pointent dans des directions proches, leurs écritures se chevauchent dans S. Une requête ultérieure peut récupérer un mélange.

Imagine plusieurs réponses écrites dans la même petite case d’un tableau blanc. L’encre se superpose.

**Étape par étape**

- Écrire k₁ = [1,0], v₁ = [1,0].

- Écrire k₂ = [1,1], v₂ = [0,1].

- L’état devient [[1,1],[0,1]].

- Lire avec q = [1,0] renvoie [1,1], et non la valeur originale [1,0]. La deuxième écriture a contaminé la première lecture.

**Exemple détaillé :** Ce petit exemple montre la diaphonie. Les vrais modèles utilisent des projections apprises, des portes, une normalisation et des règles de correction, mais une mémoire finie impose toujours des compromis.

**Pourquoi c’est important :** Nous avons besoin d’une règle d’écriture capable de corriger ce qu’une clé mémorise déjà, au lieu d’additionner sans fin.

**Vérification rapide :** pourquoi deux souvenirs peuvent-ils interférer ? Réponse : leurs directions de clé ne sont pas parfaitement séparées ; leurs écritures matricielles se chevauchent.

### Conduite du cas guidé

Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Tenter d’ajouter une clé [1,0,2] de dimension 3 révèle aussi pourquoi les contrôles de forme sont obligatoires.

Ne révélez pas le résultat en une fois. Faites annoncer la prochaine opération, sa forme et le signe attendu. Après chaque ligne, demandez : « Qu’est-ce qui a changé ? Qu’est-ce qui est resté fixe ? Quelle hypothèse avons-nous utilisée ? » Une erreur de calcul corrigée avec une chaîne causale vaut davantage qu’un résultat deviné.

### Protocole du laboratoire

1. Écrire une prédiction qualitative et, si possible, numérique avant de toucher le contrôle.
2. Modifier une seule variable; garder une capture ou relever les valeurs initiales et finales.
3. Expliquer l’écart avec le mécanisme, pas avec « l’outil a fait cela ».
4. Tester une valeur limite et dire où la maquette cesse de représenter un système réel.

## Idées fausses

| # | Idée fausse observable | Correction ancrée | Relance |
|---|---|---|---|
| 1 | « Fondations matricielles suffit à garantir le résultat, sans hypothèse ni mesure. » | Un vecteur est une liste ordonnée de d nombres ; une matrice organise lignes et colonnes (d_k × d_v). Les dimensions dictent les multiplications valides : ici k(2) et v(2) fabriquent S(2×2), et une clé [1;0;2] de dimension 3 est refusée avant tout calcul. | Demander un contre-exemple, puis faire reformuler le mécanisme avec sa condition de validité. |
| 2 | « Produit scalaire suffit à garantir le résultat, sans hypothèse ni mesure. » | Le produit scalaire résume l’alignement en un nombre : q·k = Σqᵢkᵢ. Ici q=[1,0] contre k=[1,0] donne 1 (aligné) ; contre k=[0,1] il donne 0 (orthogonal). C’est le mécanisme d’adressage : fort = concerné, nul = ignoré. | Demander un contre-exemple, puis faire reformuler le mécanisme avec sa condition de validité. |
| 3 | « Produit extérieur suffit à garantir le résultat, sans hypothèse ni mesure. » | Le produit extérieur k vᵀ fabrique une matrice : la ligne est sélectionnée par k, le contenu est porté par v. Pour k=[1,0] et v=[2,3] : k vᵀ = [[2,3],[0,0]] — la valeur est rangée sur la ligne 1, la ligne 2 reste vierge. L’écriture s’accumule : S ← S + k vᵀ. | Demander un contre-exemple, puis faire reformuler le mécanisme avec sa condition de validité. |

> **Frontière à maintenir:** Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.

## Questions de relance

1. Si nous supprimons ou inversons **Fondations matricielles**, quelle sortie change en premier, et quelle observation le montrerait ?
2. Si nous supprimons ou inversons **Produit scalaire**, quelle sortie change en premier, et quelle observation le montrerait ?
3. Si nous supprimons ou inversons **Produit extérieur**, quelle sortie change en premier, et quelle observation le montrerait ?
4. Si nous supprimons ou inversons **Lecture de l’état**, quelle sortie change en premier, et quelle observation le montrerait ?
5. Si nous supprimons ou inversons **Mémoire fixe**, quelle sortie change en premier, et quelle observation le montrerait ?
6. Si nous supprimons ou inversons **Interférence**, quelle sortie change en premier, et quelle observation le montrerait ?

## Évaluation

| Niveau | Critère |
|---|---|
| 0 | Répète des termes sans relier entrée, transformation et sortie. |
| 1 | Décrit la chaîne mais ne vérifie ni forme ni hypothèse. |
| 2 | Exécute le cas, explique le résultat et nomme une limite. |
| 3 | Transfère sur un cas inédit, compare une alternative et propose une mesure qui pourrait invalider son choix. |

**Seuil de sortie :** niveau 2 sur le cas guidé et au moins un exercice; une formule mémorisée sans interprétation reste niveau 1.

## Protocole d’observation et de reprise

Pendant les échanges, le formateur relève des preuves et non des impressions. Une preuve de compréhension contient un objet nommé, une transformation justifiée et une conséquence vérifiable. Si un apprenant donne le bon résultat sans chaîne, demander de reconstruire la ligne précédente. S’il donne une chaîne cohérente avec un résultat faux, conserver la chaîne et isoler l’erreur de calcul. S’il emploie le vocabulaire d’un autre concept, faire comparer les deux mécanismes dans un tableau entrée, état, sortie, coût et limite. La reprise se fait sur la première rupture seulement : vocabulaire, formes, opération, interprétation ou portée de l’affirmation. Après correction, proposer un cas voisin avec une valeur différente; la réussite sur le même exemple ne prouve pas le transfert. Pour le travail en binôme, attribuer les rôles « opérateur » et « vérificateur », puis les inverser. Le vérificateur ne donne pas la réponse : il exige une hypothèse, contrôle la forme et demande quelle observation pourrait contredire le raisonnement. Le formateur conserve le ticket de sortie et classe la rupture dominante. La séance suivante commence par un problème de trois minutes ciblant cette rupture, plutôt que par une répétition générale du cours.

## Différenciation

- **Soutien:** fournir les formes et la première transformation; laisser l’apprenant compléter l’interprétation et la limite.
- **Parcours nominal:** cas guidé sans résultat, laboratoire avec une variable imposée, exercice de diagnostic.
- **Prolongement:** changer une hypothèse, comparer deux mécanismes et définir la métrique qui déciderait entre eux.

## Suivi après la séance

Dans les vingt-quatre heures, renvoyer à chaque apprenant son ticket annoté avec une seule priorité, la ressource précise à rouvrir et un mini-cas différent du cas guidé. La reprise demande trois éléments : une prédiction écrite, une trace conservée et une phrase expliquant l’écart. Au cours suivant, échantillonner deux productions : une qui a réparé la rupture et une qui reste ambiguë. Les discuter sans nommer les auteurs, puis faire expliciter le critère qui distingue les deux. Ne pas utiliser le taux de complétion comme preuve de maîtrise. La preuve de reprise est une chaîne correcte sur un cas nouveau, accompagnée d’une limite. Si la même rupture apparaît chez plus d’un tiers du groupe, corriger le support ou la démonstration avant d’attribuer le problème aux apprenants.

Le suivi est clos seulement lorsque la nouvelle production montre la chaîne causale, la vérification et la frontière, et non lorsque le fichier a simplement été rendu.

## Sources et frontière de preuve

- Dossier de cours bilingue fourni par le propriétaire, chapitre 8.
- Katharopoulos et al., “Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention”, ICML (2020).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

> **Portée:** Mécanismes établis ; les simplifications numériques sont pédagogiques. Ces références soutiennent le cadre de la session; elles ne transforment pas un choix de produit rapporté en résultat indépendant.

## Ticket de sortie

En six lignes maximum : mécanisme; calcul ou trace; observation; frontière; niveau de preuve; prochaine expérience. Le formateur annote une seule rupture causale prioritaire pour la reprise.
