# Quiz avec réponses — Chunking, causalité et préfill parallèle

### Question 1

Quelle affirmation décrit correctement « 1. Préfill et décodage » ?

- A. Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme.

---

### Question 2

Quelle affirmation décrit correctement « 2. Récurrence naïve » ?

- A. Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU.

---

### Question 3

Quelle affirmation décrit correctement « 3. Découper en chunks » ?

- A. Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant.

---

### Question 4

Quelle affirmation décrit correctement « 4. Triangle causal » ?

- A. Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte.

---

### Question 5

Quelle affirmation décrit correctement « 5. État entrant et sortant » ?

- A. Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité.

---

### Question 6

Quelle affirmation décrit correctement « 6. Taille du chunk » ?

- A. Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel. Le chunking améliore l’exécution; il ne change pas automatiquement la capacité informationnelle de l’état.

---

### Question 7

Quelle conclusion respecte la limite de cette session ?

- A. Le chunking améliore l’exécution; il ne change pas automatiquement la capacité informationnelle de l’état.
- B. Le mécanisme garantit un contexte infini, exact et gratuit.
- C. Le schéma suffit à prouver la valeur utilisateur.
- D. Toute implémentation portant le même nom a les mêmes performances.

**Réponse : A.** Le chunking améliore l’exécution; il ne change pas automatiquement la capacité informationnelle de l’état.

---

### Question 8

Quel exemple est réellement calculé ou tracé dans cette session ?

- A. Pour 8 tokens en chunks de 4, le premier calcule un triangle 4×4 puis transmet S₄. Le second reçoit S₄, calcule son triangle local et produit S₈. Aucun token du premier bloc ne peut lire le second.
- B. Une promesse de benchmark sans matériel ni protocole.
- C. Une affirmation produit sans source primaire.
- D. Une analogie sans variables ni résultat observable.

**Réponse : A.** Pour 8 tokens en chunks de 4, le premier calcule un triangle 4×4 puis transmet S₄. Le second reçoit S₄, calcule son triangle local et produit S₈. Aucun token du premier bloc ne peut lire le second.
