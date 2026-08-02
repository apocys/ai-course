# Quiz avec réponses — Synthèse : architecture hybride long contexte

### Question 1

Quelle affirmation décrit correctement « 1. Avant l’inférence » ?

- A. La pré-formation apprend embeddings, projections, routeurs et portes. À l’inférence, ces paramètres sont appliqués; seuls contexte, caches et états rapides évoluent.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** La pré-formation apprend embeddings, projections, routeurs et portes. À l’inférence, ces paramètres sont appliqués; seuls contexte, caches et états rapides évoluent.

---

### Question 2

Quelle affirmation décrit correctement « 2. Entrée et représentation » ?

- A. Le texte devient tokens puis embeddings. Le flux résiduel transporte une représentation par position à travers les blocs.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le texte devient tokens puis embeddings. Le flux résiduel transporte une représentation par position à travers les blocs.

---

### Question 3

Quelle affirmation décrit correctement « 3. Mélange séquentiel » ?

- A. Une couche peut utiliser attention Q/K/V avec cache, mémoire delta fixe, ou une composition hybride. Chaque choix définit fidélité, croissance mémoire et parallélisme.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une couche peut utiliser attention Q/K/V avec cache, mémoire delta fixe, ou une composition hybride. Chaque choix définit fidélité, croissance mémoire et parallélisme.

---

### Question 4

Quelle affirmation décrit correctement « 4. Experts » ?

- A. Le routeur envoie chaque token vers un petit sous-ensemble de FFN experts. Capacité et communication doivent être budgétées avec le calcul actif.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le routeur envoie chaque token vers un petit sous-ensemble de FFN experts. Capacité et communication doivent être budgétées avec le calcul actif.

---

### Question 5

Quelle affirmation décrit correctement « 5. Profondeur et sortie » ?

- A. Les connexions résiduelles, éventuellement complétées par une récupération sur la profondeur, alimentent normalisation puis projection vocabulaire et softmax du prochain token.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Les connexions résiduelles, éventuellement complétées par une récupération sur la profondeur, alimentent normalisation puis projection vocabulaire et softmax du prochain token.

---

### Question 6

Quelle affirmation décrit correctement « 6. Préfill puis décodage » ?

- A. Le préfill traite les tokens connus en parallèle par chunks et remplit caches/états. Chaque pas de décodage ajoute un token, lit le passé disponible, met à jour les états et recommence.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le préfill traite les tokens connus en parallèle par chunks et remplit caches/états. Chaque pas de décodage ajoute un token, lit le passé disponible, met à jour les états et recommence. Il n’existe pas de meilleur assemblage universel. Un schéma est une hypothèse; seuls tests contrôlés, profils matériels et évaluations utilisateur établissent sa valeur.
