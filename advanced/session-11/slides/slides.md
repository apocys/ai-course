---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Systèmes de pré-formation et optimisation

Relier objectif causal, entropie croisée, rétropropagation, optimiseur, précision mixte, parallélisme et checkpoints.

---

# Objectifs

- Calculer une perte d’entropie croisée.
- Suivre gradient, optimiseur et mise à jour.
- Expliquer la reprise fiable depuis un checkpoint.

---

# Carte causale

1. Objectif causal → 2. Entropie croisée depuis les logits → 3. Rétropropagation → 4. Optimiseur → 5. Précision et parallélisme → 6. Checkpoint complet

---

# 1. Objectif causal

Le modèle maximise la vraisemblance du prochain token à chaque position autorisée par le masque causal. La perte moyenne agrège les positions et les exemples valides.

## `L = −Σ log p(x_t | x_<t)`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le modèle maximise la vraisemblance du prochain token à chaque position autorisée par le masque causal. La perte moyenne agrège les positions et les exemples valides.

---

# 2. Entropie croisée depuis les logits

La log-softmax stabilisée soustrait le log-sum-exp. La perte choisit ensuite le log-probabilité de la cible. Des logits plus grands ne sont utiles que relativement aux autres.

## `CE(z,y)=−z_y+log Σ exp(z_j)`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La log-softmax stabilisée soustrait le log-sum-exp. La perte choisit ensuite le log-probabilité de la cible. Des logits plus grands ne sont utiles que relativement aux autres.

---

# 3. Rétropropagation

La règle de chaîne calcule comment chaque paramètre a contribué à la perte. Les activations sauvegardées coûtent de la mémoire; le checkpointing d’activations échange du recalcul contre de la mémoire.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La règle de chaîne calcule comment chaque paramètre a contribué à la perte. Les activations sauvegardées coûtent de la mémoire; le checkpointing d’activations échange du recalcul contre de la mémoire.

---

# 4. Optimiseur

AdamW combine moments des gradients, taux d’apprentissage et décroissance des poids. Le clipping peut borner des gradients extrêmes, mais ne répare pas une donnée ou une architecture défectueuse.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> AdamW combine moments des gradients, taux d’apprentissage et décroissance des poids. Le clipping peut borner des gradients extrêmes, mais ne répare pas une donnée ou une architecture défectueuse.

---

# 5. Précision et parallélisme

BF16 réduit la mémoire des tenseurs sans représenter tous les états en pleine précision. Le parallélisme de données réplique les poids; tensor/pipeline parallel répartissent d’autres dimensions avec communication.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> BF16 réduit la mémoire des tenseurs sans représenter tous les états en pleine précision. Le parallélisme de données réplique les poids; tensor/pipeline parallel répartissent d’autres dimensions avec communication.

---

# 6. Checkpoint complet

Une reprise exacte exige poids, état de l’optimiseur, scheduler, scaler éventuel, position dans les données et états aléatoires. Un fichier de poids seul n’est pas un checkpoint d’entraînement complet.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une reprise exacte exige poids, état de l’optimiseur, scheduler, scaler éventuel, position dans les données et états aléatoires. Un fichier de poids seul n’est pas un checkpoint d’entraînement complet.

---

# Exemple calculé

Pour logits [2,1,0] et cible 0, softmax ≈ [0,665;0,245;0,090], donc CE ≈ 0,408. Le laboratoire modifie taux, gradient et poids, puis montre les champs nécessaires à une reprise.

---

# Laboratoire causal

/interactives/curriculum/optimizer-checkpoint.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Les performances distribuées dépendent du matériel, du réseau, de la taille du modèle et de l’implémentation; aucune estimation du laboratoire n’est un benchmark.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Objectif causal
- 2. Entropie croisée depuis les logits
- 3. Rétropropagation
- 4. Optimiseur
- 5. Précision et parallélisme
- 6. Checkpoint complet

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
