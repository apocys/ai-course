# Quiz avec réponses — Attention linéaire et mémoire matricielle fixe

### Question 1

Quelle affirmation décrit correctement « 1. Fondations matricielles » ?

- A. Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides.

---

### Question 2

Quelle affirmation décrit correctement « 2. Produit scalaire » ?

- A. Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé.

---

### Question 3

Quelle affirmation décrit correctement « 3. Produit extérieur » ?

- A. Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur.

---

### Question 4

Quelle affirmation décrit correctement « 4. Lecture de l’état » ?

- A. Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token.

---

### Question 5

Quelle affirmation décrit correctement « 5. Mémoire fixe » ?

- A. La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé.

---

### Question 6

Quelle affirmation décrit correctement « 6. Interférence » ?

- A. Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable.
- B. Le mécanisme supprime toute limite de capacité et toute erreur.
- C. Il s’agit uniquement d’un changement d’interface sans effet causal.
- D. La formule garantit les performances d’un produit nommé.

**Réponse : A.** Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable. Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.

---

### Question 7

Quelle conclusion respecte la limite de cette session ?

- A. Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.
- B. Le mécanisme garantit un contexte infini, exact et gratuit.
- C. Le schéma suffit à prouver la valeur utilisateur.
- D. Toute implémentation portant le même nom a les mêmes performances.

**Réponse : A.** Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.

---

### Question 8

Quel exemple est réellement calculé ou tracé dans cette session ?

- A. Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Ajouter une clé [1,0,2] impossible révèle aussi pourquoi les contrôles de forme sont obligatoires.
- B. Une promesse de benchmark sans matériel ni protocole.
- C. Une affirmation produit sans source primaire.
- D. Une analogie sans variables ni résultat observable.

**Réponse : A.** Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Ajouter une clé [1,0,2] impossible révèle aussi pourquoi les contrôles de forme sont obligatoires.
