# Guide du professeur — Cache KV, mémoire récurrente, MLA et bas rang

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

## Objectifs observables

- Calculer la croissance d’un cache KV.
- Comparer MLA et état fixe.
- Distinguer bas rang architectural et LoRA.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Cache KV standard

Chaque token passé conserve clés et valeurs par couche. La récupération est fidèle aux représentations stockées, mais la mémoire croît avec la séquence.

`bytes≈tokens×layers×2×heads×d_head×bytes/value`

### 2. État récurrent fixe

Un état matriciel résume le passé dans une taille indépendante du nombre de tokens. Il paie cette stabilité par compression et interférence.

### 3. MLA

Multi-head Latent Attention compresse les informations K/V de chaque token dans une représentation latente, puis reconstruit les projections utiles. Le cache reste par token, mais plus étroit.

### 4. Factorisation bas rang

Une grande projection peut être factorisée via un goulot d’étranglement r. Le coût diminue si r est bien inférieur aux dimensions originales.

`W≈AB, A∈R^{d×r}, B∈R^{r×m}`

### 5. MLA n’est pas mémoire fixe

MLA compresse chaque entrée du cache; il ne fusionne pas nécessairement tous les tokens dans un seul état. La longueur continue donc de compter.

### 6. Bas rang n’est pas LoRA

LoRA ajoute des matrices bas rang entraînables pour adapter des poids souvent gelés. Une factorisation architecturale fait partie du chemin normal du modèle.

## Exemple démontré

Avec 32 couches, 8 têtes KV, d_head=128, BF16 et 4 096 tokens, le cache brut simplifié vaut 4 096×32×2×8×128×2 octets ≈ 1 Gio. Diviser la largeur latente par quatre réduit le terme par token, pas sa croissance linéaire.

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

Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle.
