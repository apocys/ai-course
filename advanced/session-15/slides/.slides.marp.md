---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Chunking, causalité et préfill parallèle

Réconcilier état récurrent et parallélisme GPU par calcul en blocs causaux.

---

# Objectifs

- Distinguer préfill et décodage.
- Tracer l’état entre chunks.
- Expliquer le triangle causal.

---

# Carte causale

1. Préfill et décodage → 2. Récurrence naïve → 3. Découper en chunks → 4. Triangle causal → 5. État entrant et sortant → 6. Taille du chunk

---

# 1. Préfill et décodage

Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme.

---

# 2. Récurrence naïve

Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU.

---

# 3. Découper en chunks

Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant.

---

# 4. Triangle causal

Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte.

---

# 5. État entrant et sortant

Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité.

---

# 6. Taille du chunk

Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel.

---

# Contrôle de compréhension

Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?

> Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel.

---

# Exemple calculé

Pour 8 tokens en chunks de 4, le premier calcule un triangle 4×4 puis transmet S₄. Le second reçoit S₄, calcule son triangle local et produit S₈. Aucun token du premier bloc ne peut lire le second.

---

# Laboratoire causal

/interactives/curriculum/chunk-gate-memory.html?lang=fr

Changer une variable, prédire, exécuter, expliquer le delta.

---

# Limite

Le chunking améliore l’exécution; il ne change pas automatiquement la capacité informationnelle de l’état.

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

---

# Synthèse

- 1. Préfill et décodage
- 2. Récurrence naïve
- 3. Découper en chunks
- 4. Triangle causal
- 5. État entrant et sortant
- 6. Taille du chunk

---

# Ticket de sortie

Écrire : mécanisme, preuve, frontière, prochaine expérience.
