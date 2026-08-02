---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# DeltaNet : corriger la mémoire

Remplacer l’écriture additive aveugle par lire, comparer, corriger.

---

# Objectifs

- Calculer une erreur de mémoire.
- Appliquer une règle delta.
- Séparer poids rapides et paramètres entraînés.

---

# Carte causale

1. Limite de l’addition → 2. Lire avant d’écrire → 3. Erreur locale → 4. Mise à jour delta → 5. Poids rapides → 6. Orientations

---

# 1. Limite de l’addition

Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer.

---

# 2. Lire avant d’écrire

La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké.

## `v̂=Sᵀk`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké.

---

# 3. Erreur locale

La différence v−v̂ indique ce qui manque ou ce qui doit être effacé. Une erreur nulle évite une réécriture inutile.

## `e=v−v̂`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La différence v−v̂ indique ce qui manque ou ce qui doit être effacé. Une erreur nulle évite une réécriture inutile.

---

# 4. Mise à jour delta

La correction β k eᵀ modifie surtout la direction sélectionnée par la clé. β contrôle la force d’écriture.

## `S←S+βk(v−Sᵀk)ᵀ`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La correction β k eᵀ modifie surtout la direction sélectionnée par la clé. β contrôle la force d’écriture.

---

# 5. Poids rapides

S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents.

---

# 6. Orientations

Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes.

---

# Exemple calculé

Si S lit [0,6;0,2] pour une cible [1;0], l’erreur [0,4;−0,2] pilote seulement la correction manquante, contrairement à une addition complète de la cible.

---

# Laboratoire causal

/interactives/curriculum/linear-delta-memory.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

La règle delta réduit certaines interférences; elle ne crée pas une capacité illimitée et sa stabilité dépend des clés, portes et normalisations.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Limite de l’addition
- 2. Lire avant d’écrire
- 3. Erreur locale
- 4. Mise à jour delta
- 5. Poids rapides
- 6. Orientations

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
