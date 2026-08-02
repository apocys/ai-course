---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Comment un modèle apprend à partir d’exemples

Suivre une boucle d’apprentissage complète sans calcul avancé : exemple, prédiction, erreur, petit ajustement, répétition.

---

# Objectifs

- Distinguer l’entraînement de l’utilisation d’un modèle.
- Expliquer le rôle des exemples, de l’erreur et des paramètres.
- Exécuter une mise à jour numérique simple.

---

# Carte causale

1. Un exemple et une cible → 2. La prédiction → 3. Mesurer l’erreur → 4. Ajuster un paramètre → 5. Répéter sur beaucoup d’exemples → 6. Entraînement ≠ conversation

---

# 1. Un exemple et une cible

Un exemple montre une entrée et la réponse attendue. Pour « le ciel est… », la cible peut être « bleu ». La cible ne donne pas une règle magique : elle fournit un signal de comparaison.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un exemple montre une entrée et la réponse attendue. Pour « le ciel est… », la cible peut être « bleu ». La cible ne donne pas une règle magique : elle fournit un signal de comparaison.

---

# 2. La prédiction

Le modèle utilise ses paramètres actuels pour proposer une réponse. Au début, sa prédiction peut être mauvaise parce que ses réglages ne capturent pas encore le motif.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le modèle utilise ses paramètres actuels pour proposer une réponse. Au début, sa prédiction peut être mauvaise parce que ses réglages ne capturent pas encore le motif.

---

# 3. Mesurer l’erreur

Une fonction de perte transforme l’écart entre prédiction et cible en un nombre. Une perte plus petite signifie ici une meilleure prédiction, pas une garantie de vérité générale.

## `error = target − prediction`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une fonction de perte transforme l’écart entre prédiction et cible en un nombre. Une perte plus petite signifie ici une meilleure prédiction, pas une garantie de vérité générale.

---

# 4. Ajuster un paramètre

Un paramètre est un réglage numérique appris. Nous le déplaçons légèrement dans une direction qui réduit l’erreur. Le pas doit rester assez petit pour apprendre sans dépasser la bonne zone.

## `new weight = old weight + learning rate × error`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un paramètre est un réglage numérique appris. Nous le déplaçons légèrement dans une direction qui réduit l’erreur. Le pas doit rester assez petit pour apprendre sans dépasser la bonne zone.

---

# 5. Répéter sur beaucoup d’exemples

Un seul exemple ne suffit pas. La pré-formation répète la boucle sur d’immenses collections, avec des lots variés, afin que les paramètres capturent des régularités réutilisables.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un seul exemple ne suffit pas. La pré-formation répète la boucle sur d’immenses collections, avec des lots variés, afin que les paramètres capturent des régularités réutilisables.

---

# 6. Entraînement ≠ conversation

Pendant une conversation, le modèle applique les paramètres déjà appris. Le contexte du chat influence la réponse courante, mais ne réécrit normalement pas les poids du modèle.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Pendant une conversation, le modèle applique les paramètres déjà appris. Le contexte du chat influence la réponse courante, mais ne réécrit normalement pas les poids du modèle.

---

# Exemple calculé

Avec poids 0,4, entrée 2 et cible 1 : prédiction 0,8, erreur 0,2. Avec un taux de 0,1, le poids augmente légèrement. Le laboratoire montre que la nouvelle prédiction se rapproche de 1.

---

# Laboratoire causal

/interactives/curriculum/training-step.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Cette boucle à un poids est une maquette pédagogique. Les vrais modèles ont de très nombreux paramètres, des gradients et des optimisateurs.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Un exemple et une cible
- 2. La prédiction
- 3. Mesurer l’erreur
- 4. Ajuster un paramètre
- 5. Répéter sur beaucoup d’exemples
- 6. Entraînement ≠ conversation

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
