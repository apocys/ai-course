---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# La chaîne complète de pré-formation

Relier données brutes, filtrage, tokenisation, lots, cibles, perte, mises à jour et modèle de base.

---

# Objectifs

- Tracer un exemple de la donnée brute au lot.
- Construire des cibles décalées d’un token.
- Séparer pré-formation, post-entraînement et évaluation.

---

# Carte causale

1. Collecter sans tout accepter → 2. Tokeniser → 3. Construire entrées et cibles → 4. Former des lots → 5. Perte et mise à jour → 6. Modèle de base et étapes suivantes

---

# 1. Collecter sans tout accepter

Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif.

---

# 2. Tokeniser

Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots.

---

# 3. Construire entrées et cibles

Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur.

## `targets = tokens shifted left by one`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur.

---

# 4. Former des lots

Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée.

---

# 5. Perte et mise à jour

Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres.

## `loss = −log p(target token)`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres.

---

# 6. Modèle de base et étapes suivantes

La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement.

---

# Exemple calculé

La phrase « Maya lit un livre » devient cinq tokens. Le lot utilise les quatre premiers comme entrées et les quatre derniers comme cibles. Si le modèle donne 0,25 à la bonne cible, la perte de cette position vaut −log(0,25) ≈ 1,386.

---

# Laboratoire causal

/interactives/curriculum/pretraining-pipeline.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Un pipeline pédagogique omet le stockage distribué, la sécurité, les politiques de données et de nombreux contrôles de qualité indispensables en production.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Collecter sans tout accepter
- 2. Tokeniser
- 3. Construire entrées et cibles
- 4. Former des lots
- 5. Perte et mise à jour
- 6. Modèle de base et étapes suivantes

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
