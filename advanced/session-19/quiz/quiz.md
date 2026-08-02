# Quiz avec réponses — Mixture-of-Experts : routage et capacité

### Question 1

Quelle affirmation décrit correctement « 1. Pourquoi des experts » ?

- A. Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique.

---

### Question 2

Quelle affirmation décrit correctement « 2. Routeur » ?

- A. Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties.

---

### Question 3

Quelle affirmation décrit correctement « 3. Top-k et mélange » ?

- A. Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés.

---

### Question 4

Quelle affirmation décrit correctement « 4. Capacité » ?

- A. Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation.

---

### Question 5

Quelle affirmation décrit correctement « 5. Équilibrage » ?

- A. Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés.

---

### Question 6

Quelle affirmation décrit correctement « 6. Communication » ?

- A. Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible. Les noms d’activations et nombres exacts d’experts attribués à un modèle nommé restent rapportés par la source tant qu’une preuve primaire n’est pas attachée.

---

### Question 7

Quelle conclusion respecte la limite de cette session ?

- A. Les noms d’activations et nombres exacts d’experts attribués à un modèle nommé restent rapportés par la source tant qu’une preuve primaire n’est pas attachée.
- B. Le mécanisme garantit un contexte infini, exact et gratuit.
- C. Le schéma suffit à prouver la valeur utilisateur.
- D. Toute implémentation portant le même nom a les mêmes performances.

**Réponse : A.** Les noms d’activations et nombres exacts d’experts attribués à un modèle nommé restent rapportés par la source tant qu’une preuve primaire n’est pas attachée.

---

### Question 8

Quel exemple est réellement calculé ou tracé dans cette session ?

- A. Scores [2,1;1,8;0,2] donnent après softmax environ [0,47;0,38;0,15]. Avec top-2, experts 1 et 2 sont actifs. Si l’expert 1 a déjà atteint sa capacité, le routeur doit appliquer la politique de débordement.
- B. Une promesse de benchmark sans matériel ni protocole.
- C. Une affirmation produit sans source primaire.
- D. Une analogie sans variables ni résultat observable.

**Réponse : A.** Scores [2,1;1,8;0,2] donnent après softmax environ [0,47;0,38;0,15]. Avec top-2, experts 1 et 2 sont actifs. Si l’expert 1 a déjà atteint sa capacité, le routeur doit appliquer la politique de débordement.
