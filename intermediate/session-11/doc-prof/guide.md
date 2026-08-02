# Guide du professeur — La chaîne complète de pré-formation

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mécanismes établis; les simplifications numériques sont pédagogiques.

## Objectifs observables

- Tracer un exemple de la donnée brute au lot.
- Construire des cibles décalées d’un token.
- Séparer pré-formation, post-entraînement et évaluation.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Collecter sans tout accepter

Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif.

### 2. Tokeniser

Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots.

### 3. Construire entrées et cibles

Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur.

`targets = tokens shifted left by one`

### 4. Former des lots

Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée.

### 5. Perte et mise à jour

Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres.

`loss = −log p(target token)`

### 6. Modèle de base et étapes suivantes

La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement.

## Exemple démontré

La phrase « Maya lit un livre » devient cinq tokens. Le lot utilise les quatre premiers comme entrées et les quatre derniers comme cibles. Si le modèle donne 0,25 à la bonne cible, la perte de cette position vaut −log(0,25) ≈ 1,386.

## Idées fausses à intercepter

- Une formule connue ne garantit pas une implémentation produit précise.
- Un état fixe n’est ni parfait ni infini.
- Une visualisation explique une causalité locale, pas toute la conduite du modèle.

## Rubrique

- 0: répète le vocabulaire sans chaîne causale
- 1: trace le mécanisme avec aide
- 2: calcule et explique une limite
- 3: compare une alternative et classe la preuve

## Frontière honnête

Un pipeline pédagogique omet le stockage distribué, la sécurité, les politiques de données et de nombreux contrôles de qualité indispensables en production.
