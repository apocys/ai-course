# Quiz avec réponses — Cache KV, mémoire récurrente, MLA et bas rang

### Question 1

Quelle affirmation décrit correctement « 1. Cache KV standard » ?

- A. Chaque token passé conserve clés et valeurs par couche. La récupération est fidèle aux représentations stockées, mais la mémoire croît avec la séquence.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Chaque token passé conserve clés et valeurs par couche. La récupération est fidèle aux représentations stockées, mais la mémoire croît avec la séquence.

---

### Question 2

Quelle affirmation décrit correctement « 2. État récurrent fixe » ?

- A. Un état matriciel résume le passé dans une taille indépendante du nombre de tokens. Il paie cette stabilité par compression et interférence.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Un état matriciel résume le passé dans une taille indépendante du nombre de tokens. Il paie cette stabilité par compression et interférence.

---

### Question 3

Quelle affirmation décrit correctement « 3. MLA » ?

- A. Multi-head Latent Attention compresse les informations K/V de chaque token dans une représentation latente, puis reconstruit les projections utiles. Le cache reste par token, mais plus étroit.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Multi-head Latent Attention compresse les informations K/V de chaque token dans une représentation latente, puis reconstruit les projections utiles. Le cache reste par token, mais plus étroit.

---

### Question 4

Quelle affirmation décrit correctement « 4. Factorisation bas rang » ?

- A. Une grande projection peut être factorisée via un goulot d’étranglement r. Le coût diminue si r est bien inférieur aux dimensions originales.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une grande projection peut être factorisée via un goulot d’étranglement r. Le coût diminue si r est bien inférieur aux dimensions originales.

---

### Question 5

Quelle affirmation décrit correctement « 5. MLA n’est pas mémoire fixe » ?

- A. MLA compresse chaque entrée du cache; il ne fusionne pas nécessairement tous les tokens dans un seul état. La longueur continue donc de compter.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** MLA compresse chaque entrée du cache; il ne fusionne pas nécessairement tous les tokens dans un seul état. La longueur continue donc de compter.

---

### Question 6

Quelle affirmation décrit correctement « 6. Bas rang n’est pas LoRA » ?

- A. LoRA ajoute des matrices bas rang entraînables pour adapter des poids souvent gelés. Une factorisation architecturale fait partie du chemin normal du modèle.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** LoRA ajoute des matrices bas rang entraînables pour adapter des poids souvent gelés. Une factorisation architecturale fait partie du chemin normal du modèle. Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle.

---

### Question 7

Quelle conclusion respecte la limite de cette session ?

- A. Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle.
- B. Le mécanisme garantit un contexte infini, exact et gratuit.
- C. Le schéma suffit à prouver la valeur utilisateur.
- D. Toute implémentation portant le même nom a les mêmes performances.

**Réponse : A.** Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle.

---

### Question 8

Quel exemple est réellement calculé ou tracé dans cette session ?

- A. Avec 32 couches, 8 têtes KV, d_head=128, BF16 et 4 096 tokens, le cache brut simplifié vaut 4 096×32×2×8×128×2 octets ≈ 1 Gio. Diviser la largeur latente par quatre réduit le terme par token, pas sa croissance linéaire.
- B. Une promesse de benchmark sans matériel ni protocole.
- C. Une affirmation produit sans source primaire.
- D. Une analogie sans variables ni résultat observable.

**Réponse : A.** Avec 32 couches, 8 têtes KV, d_head=128, BF16 et 4 096 tokens, le cache brut simplifié vaut 4 096×32×2×8×128×2 octets ≈ 1 Gio. Diviser la largeur latente par quatre réduit le terme par token, pas sa croissance linéaire.
