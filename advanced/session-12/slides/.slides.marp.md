---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Attention Q/K/V : des projections à la sortie causale

Calculer une attention complète : W_Q, W_K, W_V, scores, √d_head, masque causal, softmax, mélange des valeurs, multi-têtes et projection de sortie.

---

# Objectifs

- Distinguer requête, clé et valeur.
- Exécuter une trace numérique complète.
- Relier préfill, décodage et cache KV.

---

# Carte causale

1. Trois projections apprises → 2. Compatibilité requête-clé → 3. Mise à l’échelle → 4. Masque causal et softmax → 5. Mélange pondéré des valeurs → 6. Multi-têtes, projection et cache

---

# 1. Trois projections apprises

Chaque représentation x produit q=xW_Q, k=xW_K et v=xW_V. La requête exprime ce que la position cherche; la clé décrit comment elle peut être retrouvée; la valeur porte l’information à mélanger.

## `Q=XW_Q, K=XW_K, V=XW_V`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Chaque représentation x produit q=xW_Q, k=xW_K et v=xW_V. La requête exprime ce que la position cherche; la clé décrit comment elle peut être retrouvée; la valeur porte l’information à mélanger.

---

# 2. Compatibilité requête-clé

Le produit scalaire q·k mesure l’alignement. Dans « Maya posa le livre… Elle le reprit », une tête peut apprendre que la requête de « Elle » s’aligne avec la clé de « Maya ».

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le produit scalaire q·k mesure l’alignement. Dans « Maya posa le livre… Elle le reprit », une tête peut apprendre que la requête de « Elle » s’aligne avec la clé de « Maya ».

---

# 3. Mise à l’échelle

Quand d_head augmente, les produits scalaires peuvent devenir grands et saturer la softmax. Diviser par √d_head maintient une échelle plus stable.

## `S=QKᵀ/√d_head`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Quand d_head augmente, les produits scalaires peuvent devenir grands et saturer la softmax. Diviser par √d_head maintient une échelle plus stable.

---

# 4. Masque causal et softmax

Avant softmax, les positions futures reçoivent −∞. La softmax transforme chaque ligne autorisée en poids positifs qui somment à 1.

## `A=softmax(S+causal mask)`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Avant softmax, les positions futures reçoivent −∞. La softmax transforme chaque ligne autorisée en poids positifs qui somment à 1.

---

# 5. Mélange pondéré des valeurs

La sortie est AV : les poids choisissent combien de chaque valeur passe. Les scores ne sont pas eux-mêmes le contenu récupéré.

## `O=AV`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La sortie est AV : les poids choisissent combien de chaque valeur passe. Les scores ne sont pas eux-mêmes le contenu récupéré.

---

# 6. Multi-têtes, projection et cache

Plusieurs têtes calculent des relations différentes, leurs sorties sont concaténées puis projetées par W_O. En décodage, les K/V passés sont cachés; la nouvelle requête lit ce cache sans recalculer tout le préfixe.

## `MHA(X)=Concat(head₁…head_h)W_O`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Plusieurs têtes calculent des relations différentes, leurs sorties sont concaténées puis projetées par W_O. En décodage, les K/V passés sont cachés; la nouvelle requête lit ce cache sans recalculer tout le préfixe.

---

# Exemple calculé

Trace réduite : q=[2,1], clés k_Maya=[1,1], k_livre=[0,2]. Scores bruts : 3 et 2; avec d_head=4, division par √4=2 donne 1,5 et 1. Une multiplication intermédiaire 2 × 4 illustre le contrôle des dimensions. Softmax ≈ [0,62;0,38]. La sortie mélange 62 % de v_Maya et 38 % de v_livre. Pour une position antérieure, le masque causal supprimerait toute clé future.

---

# Laboratoire causal

/interactives/curriculum/qkv-attention.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Les cartes d’attention ne prouvent pas à elles seules une explication causale du comportement global du modèle.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Trois projections apprises
- 2. Compatibilité requête-clé
- 3. Mise à l’échelle
- 4. Masque causal et softmax
- 5. Mélange pondéré des valeurs
- 6. Multi-têtes, projection et cache

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
