---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Cache KV, mémoire récurrente, MLA et bas rang

Comparer trois budgets mémoire et distinguer compression par token, état fixe et factorisation bas rang.

---

# Objectifs

- Calculer la croissance d’un cache KV.
- Comparer MLA et état fixe.
- Distinguer bas rang architectural et LoRA.

---

# Carte causale

1. Cache KV standard → 2. État récurrent fixe → 3. MLA → 4. Factorisation bas rang → 5. MLA n’est pas mémoire fixe → 6. Bas rang n’est pas LoRA

---

# 1. Cache KV standard

Chaque token passé conserve clés et valeurs par couche. La récupération est fidèle aux représentations stockées, mais la mémoire croît avec la séquence.

## `bytes≈tokens×layers×2×heads×d_head×bytes/value`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Chaque token passé conserve clés et valeurs par couche. La récupération est fidèle aux représentations stockées, mais la mémoire croît avec la séquence.

---

# 2. État récurrent fixe

Un état matriciel résume le passé dans une taille indépendante du nombre de tokens. Il paie cette stabilité par compression et interférence.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un état matriciel résume le passé dans une taille indépendante du nombre de tokens. Il paie cette stabilité par compression et interférence.

---

# 3. MLA

Multi-head Latent Attention compresse les informations K/V de chaque token dans une représentation latente, puis reconstruit les projections utiles. Le cache reste par token, mais plus étroit.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Multi-head Latent Attention compresse les informations K/V de chaque token dans une représentation latente, puis reconstruit les projections utiles. Le cache reste par token, mais plus étroit.

---

# 4. Factorisation bas rang

Une grande projection peut être factorisée via un goulot d’étranglement r. Le coût diminue si r est bien inférieur aux dimensions originales.

## `W≈AB, A∈R^{d×r}, B∈R^{r×m}`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une grande projection peut être factorisée via un goulot d’étranglement r. Le coût diminue si r est bien inférieur aux dimensions originales.

---

# 5. MLA n’est pas mémoire fixe

MLA compresse chaque entrée du cache; il ne fusionne pas nécessairement tous les tokens dans un seul état. La longueur continue donc de compter.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> MLA compresse chaque entrée du cache; il ne fusionne pas nécessairement tous les tokens dans un seul état. La longueur continue donc de compter.

---

# 6. Bas rang n’est pas LoRA

LoRA ajoute des matrices bas rang entraînables pour adapter des poids souvent gelés. Une factorisation architecturale fait partie du chemin normal du modèle.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> LoRA ajoute des matrices bas rang entraînables pour adapter des poids souvent gelés. Une factorisation architecturale fait partie du chemin normal du modèle.

---

# Exemple calculé

Avec 32 couches, 8 têtes KV, d_head=128, BF16 et 4 096 tokens, le cache brut simplifié vaut 4 096×32×2×8×128×2 octets ≈ 1 Gio. Diviser la largeur latente par quatre réduit le terme par token, pas sa croissance linéaire.

---

# Laboratoire causal

/interactives/curriculum/cache-mla-comparison.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle.

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

---

# Synthèse

- 1. Cache KV standard
- 2. État récurrent fixe
- 3. MLA
- 4. Factorisation bas rang
- 5. MLA n’est pas mémoire fixe
- 6. Bas rang n’est pas LoRA

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
