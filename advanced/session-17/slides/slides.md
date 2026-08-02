---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Kimi Delta Attention : étude de cas bornée

Étudier une combinaison rapportée de correction delta, décroissance par canal et calcul chunkwise sans transformer les chiffres produit en faits établis.

---

# Objectifs

- Expliquer la décroissance par canal.
- Assembler la chaîne KDA conceptuelle.
- Classer les affirmations par force de preuve.

---

# Carte causale

1. Mécanisme établi → 2. Décroissance par canal → 3. Correction delta → 4. Exécution chunkwise → 5. Rapporté par la source → 6. Habitude de preuve

---

# 1. Mécanisme établi

Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé.

---

# 2. Décroissance par canal

Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité.

---

# 3. Correction delta

La cible corrige ce que la mémoire prédit déjà pour la clé courante. La combinaison avec l’oubli évite accumulation brute et inertie totale.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La cible corrige ce que la mémoire prédit déjà pour la clé courante. La combinaison avec l’oubli évite accumulation brute et inertie totale.

---

# 4. Exécution chunkwise

Le calcul par blocs vise un préfill parallèle tout en transportant un état fixe entre blocs. C’est une stratégie d’implémentation, pas une preuve de qualité.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le calcul par blocs vise un préfill parallèle tout en transportant un état fixe entre blocs. C’est une stratégie d’implémentation, pas une preuve de qualité.

---

# 5. Rapporté par la source

Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ».

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ».

---

# 6. Habitude de preuve

Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise.

---

# Exemple calculé

Pour une porte vectorielle [0,9;0,2], le premier canal conserve presque toute sa trace tandis que le second oublie rapidement. La même correction delta peut donc avoir des effets temporels différents par canal.

---

# Laboratoire causal

/interactives/curriculum/chunk-gate-memory.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Les spécifications exactes de Kimi K3 ne sont pas revendiquées comme vérifiées dans cette leçon; elles exigent une publication primaire identifiable.

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

---

# Synthèse

- 1. Mécanisme établi
- 2. Décroissance par canal
- 3. Correction delta
- 4. Exécution chunkwise
- 5. Rapporté par la source
- 6. Habitude de preuve

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
