# Guide du professeur — Attention linéaire et mémoire matricielle fixe

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mécanismes établis; les simplifications numériques sont pédagogiques.

## Objectifs observables

- Manipuler produits scalaires et extérieurs.
- Écrire et lire une matrice d’état.
- Diagnostiquer l’interférence.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Fondations matricielles

Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides.

### 2. Produit scalaire

Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé.

`q·k=Σqᵢkᵢ`

### 3. Produit extérieur

Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur.

`S←S+k vᵀ`

### 4. Lecture de l’état

Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token.

`y=qᵀS`

### 5. Mémoire fixe

La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé.

### 6. Interférence

Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable.

## Exemple démontré

Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Ajouter une clé [1,0,2] impossible révèle aussi pourquoi les contrôles de forme sont obligatoires.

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

Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.
