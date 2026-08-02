---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Gated DeltaNet et oubli sélectif

Ajouter décroissance et portes d’écriture à une mémoire correctible.

---

# Objectifs

- Calculer une décroissance.
- Interpréter une porte d’écriture.
- Comparer au principe des modèles d’état.

---

# Carte causale

1. Pourquoi oublier → 2. Porte de décroissance → 3. Porte d’écriture → 4. Stabilité → 5. Capacité effective → 6. Lien avec Mamba

---

# 1. Pourquoi oublier

Sans décroissance, des associations anciennes occupent durablement la capacité et peuvent contaminer le présent. Oublier peut être une fonction, pas un défaut.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Sans décroissance, des associations anciennes occupent durablement la capacité et peuvent contaminer le présent. Oublier peut être une fonction, pas un défaut.

---

# 2. Porte de décroissance

Un coefficient α_t entre 0 et 1 réduit l’état avant la nouvelle écriture. Près de 1 conserve; près de 0 efface rapidement.

## `S_t=α_t S_{t−1}+update_t`

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un coefficient α_t entre 0 et 1 réduit l’état avant la nouvelle écriture. Près de 1 conserve; près de 0 efface rapidement.

---

# 3. Porte d’écriture

β_t règle l’intensité de la correction delta. Le modèle peut ignorer une observation redondante ou inscrire fortement un changement important.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> β_t règle l’intensité de la correction delta. Le modèle peut ignorer une observation redondante ou inscrire fortement un changement important.

---

# 4. Stabilité

Normalisation des clés, bornage des portes et ordre des opérations influencent la stabilité numérique. Les détails sont architecturaux, pas décoratifs.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Normalisation des clés, bornage des portes et ordre des opérations influencent la stabilité numérique. Les détails sont architecturaux, pas décoratifs.

---

# 5. Capacité effective

La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ».

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ».

---

# 6. Lien avec Mamba

Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative.

---

# Exemple calculé

Avec α=0,8, une trace de valeur 1 devient 0,8 puis 0,64 sans nouvelle écriture. Une correction β=0,5 n’ajoute ensuite que la moitié de l’erreur observée.

---

# Laboratoire causal

/interactives/curriculum/chunk-gate-memory.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Le parallèle avec Mamba est conceptuel. Il ne faut pas conclure que Gated DeltaNet et Mamba sont interchangeables.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Pourquoi oublier
- 2. Porte de décroissance
- 3. Porte d’écriture
- 4. Stabilité
- 5. Capacité effective
- 6. Lien avec Mamba

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
