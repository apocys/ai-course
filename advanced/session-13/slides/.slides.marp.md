---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Attention linéaire et mémoire matricielle fixe

Passer d’un carnet de tokens croissant à une matrice d’état fixe, puis mesurer la lecture et les interférences.

---

# Objectifs

- Manipuler produits scalaires et extérieurs.
- Écrire et lire une matrice d’état.
- Diagnostiquer l’interférence.

---

# Carte causale

1. Fondations matricielles → 2. Produit scalaire → 3. Produit extérieur → 4. Lecture de l’état → 5. Mémoire fixe → 6. Interférence

---

# 1. Fondations matricielles

Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides.

---

# 2. Produit scalaire

Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé.

## `q·k=Σqᵢkᵢ`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé.

---

# 3. Produit extérieur

Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur.

## `S←S+k vᵀ`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur.

---

# 4. Lecture de l’état

Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token.

## `y=qᵀS`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token.

---

# 5. Mémoire fixe

La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé.

---

# 6. Interférence

Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable.

---

# Exemple calculé

Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Ajouter une clé [1,0,2] impossible révèle aussi pourquoi les contrôles de forme sont obligatoires.

---

# Laboratoire causal

/interactives/curriculum/linear-delta-memory.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Fondations matricielles
- 2. Produit scalaire
- 3. Produit extérieur
- 4. Lecture de l’état
- 5. Mémoire fixe
- 6. Interférence

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
