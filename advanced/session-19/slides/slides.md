---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Mixture-of-Experts : routage et capacité

Suivre scores de routeur, top-k, experts partagés/routés, capacité et communication.

---

# Objectifs

- Exécuter un routage top-k.
- Diagnostiquer une surcharge.
- Séparer paramètres totaux et actifs.

---

# Carte causale

1. Pourquoi des experts → 2. Routeur → 3. Top-k et mélange → 4. Capacité → 5. Équilibrage → 6. Communication

---

# 1. Pourquoi des experts

Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique.

---

# 2. Routeur

Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties.

---

# 3. Top-k et mélange

Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés.

---

# 4. Capacité

Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation.

---

# 5. Équilibrage

Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés.

---

# 6. Communication

Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible.

---

# Exemple calculé

Scores [2,1;1,8;0,2] donnent après softmax environ [0,47;0,38;0,15]. Avec top-2, experts 1 et 2 sont actifs. Si l’expert 1 a déjà atteint sa capacité, le routeur doit appliquer la politique de débordement.

---

# Laboratoire causal

/interactives/curriculum/moe-attnres.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Les noms d’activations et nombres exacts d’experts attribués à un modèle nommé restent rapportés par la source tant qu’une preuve primaire n’est pas attachée.

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

---

# Synthèse

- 1. Pourquoi des experts
- 2. Routeur
- 3. Top-k et mélange
- 4. Capacité
- 5. Équilibrage
- 6. Communication

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
