# Quiz avec réponses — Flux résiduels et attention sur la profondeur

### Question 1

Quelle affirmation décrit correctement « 1. Connexion résiduelle » ?

- A. Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond.

---

### Question 2

Quelle affirmation décrit correctement « 2. Dilution » ?

- A. Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures.

---

### Question 3

Quelle affirmation décrit correctement « 3. États de profondeur » ?

- A. Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels.

---

### Question 4

Quelle affirmation décrit correctement « 4. Scores sur la profondeur » ?

- A. Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes.

---

### Question 5

Quelle affirmation décrit correctement « 5. Blocage » ?

- A. Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière.

---

### Question 6

Quelle affirmation décrit correctement « 6. Ce que cela ne prouve pas » ?

- A. Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle. AttnRes est présenté comme mécanisme de cours et étude de cas rapportée; ses détails exacts dans Kimi K3 nécessitent une source primaire.

---

### Question 7

Quelle conclusion respecte la limite de cette session ?

- A. AttnRes est présenté comme mécanisme de cours et étude de cas rapportée; ses détails exacts dans Kimi K3 nécessitent une source primaire.
- B. Le mécanisme garantit un contexte infini, exact et gratuit.
- C. Le schéma suffit à prouver la valeur utilisateur.
- D. Toute implémentation portant le même nom a les mêmes performances.

**Réponse : A.** AttnRes est présenté comme mécanisme de cours et étude de cas rapportée; ses détails exacts dans Kimi K3 nécessitent une source primaire.

---

### Question 8

Quel exemple est réellement calculé ou tracé dans cette session ?

- A. Scores de profondeur [0;1;2] donnent softmax ≈ [0,09;0,24;0,67]. Le mélange privilégie le troisième checkpoint tout en conservant 33 % des deux autres.
- B. Une promesse de benchmark sans matériel ni protocole.
- C. Une affirmation produit sans source primaire.
- D. Une analogie sans variables ni résultat observable.

**Réponse : A.** Scores de profondeur [0;1;2] donnent softmax ≈ [0,09;0,24;0,67]. Le mélange privilégie le troisième checkpoint tout en conservant 33 % des deux autres.
