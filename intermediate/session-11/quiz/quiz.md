# Quiz avec réponses — La chaîne complète de pré-formation

### Question 1

Quelle affirmation décrit correctement « 1. Collecter sans tout accepter » ?

- A. Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif.

---

### Question 2

Quelle affirmation décrit correctement « 2. Tokeniser » ?

- A. Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots.

---

### Question 3

Quelle affirmation décrit correctement « 3. Construire entrées et cibles » ?

- A. Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur.

---

### Question 4

Quelle affirmation décrit correctement « 4. Former des lots » ?

- A. Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée.

---

### Question 5

Quelle affirmation décrit correctement « 5. Perte et mise à jour » ?

- A. Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres.

---

### Question 6

Quelle affirmation décrit correctement « 6. Modèle de base et étapes suivantes » ?

- A. La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement. Un pipeline pédagogique omet le stockage distribué, la sécurité, les politiques de données et de nombreux contrôles de qualité indispensables en production.

---

### Question 7

Quelle conclusion respecte la limite de cette session ?

- A. Un pipeline pédagogique omet le stockage distribué, la sécurité, les politiques de données et de nombreux contrôles de qualité indispensables en production.
- B. Le mécanisme garantit un contexte infini, exact et gratuit.
- C. Le schéma suffit à prouver la valeur utilisateur.
- D. Toute implémentation portant le même nom a les mêmes performances.

**Réponse : A.** Un pipeline pédagogique omet le stockage distribué, la sécurité, les politiques de données et de nombreux contrôles de qualité indispensables en production.

---

### Question 8

Quel exemple est réellement calculé ou tracé dans cette session ?

- A. La phrase « Maya lit un livre » devient cinq tokens. Le lot utilise les quatre premiers comme entrées et les quatre derniers comme cibles. Si le modèle donne 0,25 à la bonne cible, la perte de cette position vaut −log(0,25) ≈ 1,386.
- B. Une promesse de benchmark sans matériel ni protocole.
- C. Une affirmation produit sans source primaire.
- D. Une analogie sans variables ni résultat observable.

**Réponse : A.** La phrase « Maya lit un livre » devient cinq tokens. Le lot utilise les quatre premiers comme entrées et les quatre derniers comme cibles. Si le modèle donne 0,25 à la bonne cible, la perte de cette position vaut −log(0,25) ≈ 1,386.
