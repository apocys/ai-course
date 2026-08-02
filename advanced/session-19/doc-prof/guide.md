# Guide du professeur — Mixture-of-Experts : routage et capacité

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

## Objectifs observables

- Exécuter un routage top-k.
- Diagnostiquer une surcharge.
- Séparer paramètres totaux et actifs.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Pourquoi des experts

Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique.

### 2. Routeur

Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties.

### 3. Top-k et mélange

Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés.

### 4. Capacité

Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation.

### 5. Équilibrage

Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés.

### 6. Communication

Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible.

## Exemple démontré

Scores [2,1;1,8;0,2] donnent après softmax environ [0,47;0,38;0,15]. Avec top-2, experts 1 et 2 sont actifs. Si l’expert 1 a déjà atteint sa capacité, le routeur doit appliquer la politique de débordement.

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

Les noms d’activations et nombres exacts d’experts attribués à un modèle nommé restent rapportés par la source tant qu’une preuve primaire n’est pas attachée.
