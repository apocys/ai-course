# Guide du professeur — DeltaNet : corriger la mémoire

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mécanismes établis; les simplifications numériques sont pédagogiques.

## Objectifs observables

- Calculer une erreur de mémoire.
- Appliquer une règle delta.
- Séparer poids rapides et paramètres entraînés.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Limite de l’addition

Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer.

### 2. Lire avant d’écrire

La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké.

`v̂=Sᵀk`

### 3. Erreur locale

La différence v−v̂ indique ce qui manque ou ce qui doit être effacé. Une erreur nulle évite une réécriture inutile.

`e=v−v̂`

### 4. Mise à jour delta

La correction β k eᵀ modifie surtout la direction sélectionnée par la clé. β contrôle la force d’écriture.

`S←S+βk(v−Sᵀk)ᵀ`

### 5. Poids rapides

S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents.

### 6. Orientations

Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes.

## Exemple démontré

Si S lit [0,6;0,2] pour une cible [1;0], l’erreur [0,4;−0,2] pilote seulement la correction manquante, contrairement à une addition complète de la cible.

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

La règle delta réduit certaines interférences; elle ne crée pas une capacité illimitée et sa stabilité dépend des clés, portes et normalisations.
