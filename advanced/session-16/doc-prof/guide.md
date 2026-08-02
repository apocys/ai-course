# Guide du professeur — Gated DeltaNet et oubli sélectif

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mécanismes établis; les simplifications numériques sont pédagogiques.

## Objectifs observables

- Calculer une décroissance.
- Interpréter une porte d’écriture.
- Comparer au principe des modèles d’état.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Pourquoi oublier

Sans décroissance, des associations anciennes occupent durablement la capacité et peuvent contaminer le présent. Oublier peut être une fonction, pas un défaut.

### 2. Porte de décroissance

Un coefficient α_t entre 0 et 1 réduit l’état avant la nouvelle écriture. Près de 1 conserve; près de 0 efface rapidement.

`S_t=α_t S_{t−1}+update_t`

### 3. Porte d’écriture

β_t règle l’intensité de la correction delta. Le modèle peut ignorer une observation redondante ou inscrire fortement un changement important.

### 4. Stabilité

Normalisation des clés, bornage des portes et ordre des opérations influencent la stabilité numérique. Les détails sont architecturaux, pas décoratifs.

### 5. Capacité effective

La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ».

### 6. Lien avec Mamba

Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative.

## Exemple démontré

Avec α=0,8, une trace de valeur 1 devient 0,8 puis 0,64 sans nouvelle écriture. Une correction β=0,5 n’ajoute ensuite que la moitié de l’erreur observée.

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

Le parallèle avec Mamba est conceptuel. Il ne faut pas conclure que Gated DeltaNet et Mamba sont interchangeables.
