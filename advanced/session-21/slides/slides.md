---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Synthèse : architecture hybride long contexte

Assembler entraînement, Q/K/V, mémoires, caches, experts et chemins résiduels en un préfill puis un décodage complets.

---

# Objectifs

- Tracer le chemin complet d’un token.
- Justifier chaque composant.
- Produire un verdict de conception borné.

---

# Carte causale

1. Avant l’inférence → 2. Entrée et représentation → 3. Mélange séquentiel → 4. Experts → 5. Profondeur et sortie → 6. Préfill puis décodage

---

# 1. Avant l’inférence

La pré-formation apprend embeddings, projections, routeurs et portes. À l’inférence, ces paramètres sont appliqués; seuls contexte, caches et états rapides évoluent.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> La pré-formation apprend embeddings, projections, routeurs et portes. À l’inférence, ces paramètres sont appliqués; seuls contexte, caches et états rapides évoluent.

---

# 2. Entrée et représentation

Le texte devient tokens puis embeddings. Le flux résiduel transporte une représentation par position à travers les blocs.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le texte devient tokens puis embeddings. Le flux résiduel transporte une représentation par position à travers les blocs.

---

# 3. Mélange séquentiel

Une couche peut utiliser attention Q/K/V avec cache, mémoire delta fixe, ou une composition hybride. Chaque choix définit fidélité, croissance mémoire et parallélisme.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une couche peut utiliser attention Q/K/V avec cache, mémoire delta fixe, ou une composition hybride. Chaque choix définit fidélité, croissance mémoire et parallélisme.

---

# 4. Experts

Le routeur envoie chaque token vers un petit sous-ensemble de FFN experts. Capacité et communication doivent être budgétées avec le calcul actif.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le routeur envoie chaque token vers un petit sous-ensemble de FFN experts. Capacité et communication doivent être budgétées avec le calcul actif.

---

# 5. Profondeur et sortie

Les connexions résiduelles, éventuellement complétées par une récupération sur la profondeur, alimentent normalisation puis projection vocabulaire et softmax du prochain token.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Les connexions résiduelles, éventuellement complétées par une récupération sur la profondeur, alimentent normalisation puis projection vocabulaire et softmax du prochain token.

---

# 6. Préfill puis décodage

Le préfill traite les tokens connus en parallèle par chunks et remplit caches/états. Chaque pas de décodage ajoute un token, lit le passé disponible, met à jour les états et recommence.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le préfill traite les tokens connus en parallèle par chunks et remplit caches/états. Chaque pas de décodage ajoute un token, lit le passé disponible, met à jour les états et recommence.

---

# Exemple calculé

Conception bornée : couches d’attention exacte périodiques pour récupération fidèle, couches delta entre elles pour état fixe, MLA pour réduire le cache par token, MoE pour capacité conditionnelle, checkpoints de profondeur espacés. Le verdict dépend de mesures qualité/latence/mémoire sur la tâche réelle.

---

# Laboratoire causal

/interactives/curriculum/cache-mla-comparison.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Il n’existe pas de meilleur assemblage universel. Un schéma est une hypothèse; seuls tests contrôlés, profils matériels et évaluations utilisateur établissent sa valeur.

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

---

# Synthèse

- 1. Avant l’inférence
- 2. Entrée et représentation
- 3. Mélange séquentiel
- 4. Experts
- 5. Profondeur et sortie
- 6. Préfill puis décodage

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
