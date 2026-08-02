# Guide du professeur — Kimi Delta Attention : étude de cas bornée

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

## Objectifs observables

- Expliquer la décroissance par canal.
- Assembler la chaîne KDA conceptuelle.
- Classer les affirmations par force de preuve.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Mécanisme établi

Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé.

### 2. Décroissance par canal

Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité.

### 3. Correction delta

La cible corrige ce que la mémoire prédit déjà pour la clé courante. La combinaison avec l’oubli évite accumulation brute et inertie totale.

### 4. Exécution chunkwise

Le calcul par blocs vise un préfill parallèle tout en transportant un état fixe entre blocs. C’est une stratégie d’implémentation, pas une preuve de qualité.

### 5. Rapporté par la source

Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ».

### 6. Habitude de preuve

Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise.

## Exemple démontré

Pour une porte vectorielle [0,9;0,2], le premier canal conserve presque toute sa trace tandis que le second oublie rapidement. La même correction delta peut donc avoir des effets temporels différents par canal.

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

Les spécifications exactes de Kimi K3 ne sont pas revendiquées comme vérifiées dans cette leçon; elles exigent une publication primaire identifiable.
