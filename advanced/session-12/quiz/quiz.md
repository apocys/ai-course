# Quiz avec réponses — Attention Q/K/V : des projections à la sortie causale

### Question 1

Quelle affirmation décrit correctement « 1. Trois projections apprises » ?

- A. Chaque représentation x produit q=xW_Q, k=xW_K et v=xW_V. La requête exprime ce que la position cherche; la clé décrit comment elle peut être retrouvée; la valeur porte l’information à mélanger.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Chaque représentation x produit q=xW_Q, k=xW_K et v=xW_V. La requête exprime ce que la position cherche; la clé décrit comment elle peut être retrouvée; la valeur porte l’information à mélanger.

---

### Question 2

Quelle affirmation décrit correctement « 2. Compatibilité requête-clé » ?

- A. Le produit scalaire q·k mesure l’alignement. Dans « Maya posa le livre… Elle le reprit », une tête peut apprendre que la requête de « Elle » s’aligne avec la clé de « Maya ».
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le produit scalaire q·k mesure l’alignement. Dans « Maya posa le livre… Elle le reprit », une tête peut apprendre que la requête de « Elle » s’aligne avec la clé de « Maya ».

---

### Question 3

Quelle affirmation décrit correctement « 3. Mise à l’échelle » ?

- A. Quand d_head augmente, les produits scalaires peuvent devenir grands et saturer la softmax. Diviser par √d_head maintient une échelle plus stable.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Quand d_head augmente, les produits scalaires peuvent devenir grands et saturer la softmax. Diviser par √d_head maintient une échelle plus stable.

---

### Question 4

Quelle affirmation décrit correctement « 4. Masque causal et softmax » ?

- A. Avant softmax, les positions futures reçoivent −∞. La softmax transforme chaque ligne autorisée en poids positifs qui somment à 1.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Avant softmax, les positions futures reçoivent −∞. La softmax transforme chaque ligne autorisée en poids positifs qui somment à 1.

---

### Question 5

Quelle affirmation décrit correctement « 5. Mélange pondéré des valeurs » ?

- A. La sortie est AV : les poids choisissent combien de chaque valeur passe. Les scores ne sont pas eux-mêmes le contenu récupéré.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** La sortie est AV : les poids choisissent combien de chaque valeur passe. Les scores ne sont pas eux-mêmes le contenu récupéré.

---

### Question 6

Quelle affirmation décrit correctement « 6. Multi-têtes, projection et cache » ?

- A. Plusieurs têtes calculent des relations différentes, leurs sorties sont concaténées puis projetées par W_O. En décodage, les K/V passés sont cachés; la nouvelle requête lit ce cache sans recalculer tout le préfixe.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Plusieurs têtes calculent des relations différentes, leurs sorties sont concaténées puis projetées par W_O. En décodage, les K/V passés sont cachés; la nouvelle requête lit ce cache sans recalculer tout le préfixe. Les cartes d’attention ne prouvent pas à elles seules une explication causale du comportement global du modèle.

---

### Question 7

Quelle conclusion respecte la limite de cette session ?

- A. Les cartes d’attention ne prouvent pas à elles seules une explication causale du comportement global du modèle.
- B. Le mécanisme garantit un contexte infini, exact et gratuit.
- C. Le schéma suffit à prouver la valeur utilisateur.
- D. Toute implémentation portant le même nom a les mêmes performances.

**Réponse : A.** Les cartes d’attention ne prouvent pas à elles seules une explication causale du comportement global du modèle.

---

### Question 8

Quel exemple est réellement calculé ou tracé dans cette session ?

- A. Trace réduite : q=[2,1], clés k_Maya=[1,1], k_livre=[0,2]. Scores bruts : 3 et 2; avec d_head=4, division par √4=2 donne 1,5 et 1. Une multiplication intermédiaire 2 × 4 illustre le contrôle des dimensions. Softmax ≈ [0,62;0,38]. La sortie mélange 62 % de v_Maya et 38 % de v_livre. Pour une position antérieure, le masque causal supprimerait toute clé future.
- B. Une promesse de benchmark sans matériel ni protocole.
- C. Une affirmation produit sans source primaire.
- D. Une analogie sans variables ni résultat observable.

**Réponse : A.** Trace réduite : q=[2,1], clés k_Maya=[1,1], k_livre=[0,2]. Scores bruts : 3 et 2; avec d_head=4, division par √4=2 donne 1,5 et 1. Une multiplication intermédiaire 2 × 4 illustre le contrôle des dimensions. Softmax ≈ [0,62;0,38]. La sortie mélange 62 % de v_Maya et 38 % de v_livre. Pour une position antérieure, le masque causal supprimerait toute clé future.
