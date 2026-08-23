# Quiz avec réponses — Systèmes de pré-formation et optimisation

### Question 1

Résolvez la variante du cas guidé : Augmentez le logit cible de 2 à 2,4 en gardant les deux autres logits à 1 et 0. Recalculez softmax et entropie croisée pour la cible 0.

- A. Pour logits [2,1,0] et cible 0, softmax ≈ [0,665;0,245;0,090], donc CE ≈ 0,408. Le laboratoire modifie taux, gradient et poids, puis montre les champs nécessaires à une reprise.
- B. Les performances distribuées dépendent du matériel, du réseau, de la taille du modèle et de l’implémentation ; aucune estimation du laboratoire n’est un benchmark.
- C. Softmax passe d’environ [0,665;0,245;0,090] à [0,748;0,184;0,068]. La perte −log p(cible) passe d’environ 0,408 à 0,291 : augmenter le logit cible relativement aux autres réduit la perte.
- D. La log-softmax stabilisée soustrait le log-sum-exp. La perte choisit ensuite le log-probabilité de la cible. Des logits plus grands ne sont utiles que relativement aux autres.

**Réponse: C.** Softmax passe d’environ [0,665;0,245;0,090] à [0,748;0,184;0,068]. La perte −log p(cible) passe d’environ 0,408 à 0,291 : augmenter le logit cible relativement aux autres réduit la perte. La bonne réponse exécute la modification demandée et donne un résultat contrôlable; les autres textes ne ferment pas ce calcul ou cette trace.

---

### Question 2

Quel ordre causal relie correctement les trois premières étapes de « Systèmes de pré-formation et optimisation » ?

- A. Rétropropagation → Entropie croisée depuis les logits → Objectif causal
- B. Entropie croisée depuis les logits → Objectif causal → Rétropropagation
- C. Objectif causal → Rétropropagation → Entropie croisée depuis les logits
- D. Objectif causal → Entropie croisée depuis les logits → Rétropropagation

**Réponse: D.** Objectif causal → Entropie croisée depuis les logits → Rétropropagation La chaîne suit la progression enseignée; inverser les étapes fait utiliser une représentation ou un état avant sa production.

---

### Question 3

Si « Rétropropagation » est retiré, quelle méthode de diagnostic est défendable ?

- A. Conserver la même entrée, prédire la première sortie dépendante de « Rétropropagation », puis comparer la trace avant/après.
- B. Changer aussi les données pour amplifier la différence.
- C. Observer uniquement la dernière sortie et inventer la cause.
- D. Conclure que le système entier échoue avant toute mesure.

**Réponse: A.** Conserver la même entrée, prédire la première sortie dépendante de « Rétropropagation », puis comparer la trace avant/après. Une seule intervention et une prédiction préalable permettent d’attribuer l’écart au mécanisme retiré.

---

### Question 4

Quel verdict respecte la frontière de validité de cette session ?

- A. Le mécanisme garantit exactitude, vitesse et stabilité pour toute charge.
- B. Les performances distribuées dépendent du matériel, du réseau, de la taille du modèle et de l’implémentation ; aucune estimation du laboratoire n’est un benchmark.
- C. Un exemple réussi prouve la supériorité de l’architecture complète.
- D. Le nom du mécanisme suffit pour choisir la production.

**Réponse: B.** Les performances distribuées dépendent du matériel, du réseau, de la taille du modèle et de l’implémentation ; aucune estimation du laboratoire n’est un benchmark. La réponse correcte borne la conclusion; les autres transforment une relation locale en garantie globale.

---

### Question 5

Quelle preuve répond le mieux au statut annoncé pour « Systèmes de pré-formation et optimisation » ?

- A. La route charge sans erreur.
- B. Tous les apprenants ont ouvert le fichier.
- C. Mécanismes établis ; les simplifications numériques sont pédagogiques.
- D. Le même résultat est supposé sur tout matériel.

**Réponse: C.** Mécanismes établis ; les simplifications numériques sont pédagogiques. Une preuve produit ou mécanisme doit rester attribuée et mesurée; disponibilité et complétion ne prouvent pas la valeur.

---

### Question 6

Quand faut-il préférer une référence plus simple à « Précision et parallélisme » ?

- A. Jamais : le mécanisme le plus récent gagne par défaut.
- B. Dès qu’une seule métrique mémoire baisse, quelle que soit la qualité.
- C. Dès que le diagramme contient moins de composants.
- D. Quand un test contrôlé montre une qualité équivalente avec moins de mémoire, de latence ou de complexité.

**Réponse: D.** Quand un test contrôlé montre une qualité équivalente avec moins de mémoire, de latence ou de complexité. Le choix dépend d’un compromis mesuré sur la charge réelle, pas de la nouveauté ni d’une métrique isolée.

---

### Question 7

Un apprenant obtient le bon résultat mais ne peut pas expliquer « Entropie croisée depuis les logits ». Quelle reprise est la plus utile ?

- A. Reconstruire la première transformation manquante, annoter ses entrées et sorties, puis tester un cas voisin.
- B. Valider la réponse puisque le nombre final est correct.
- C. Donner le résultat final une seconde fois.
- D. Changer plusieurs variables et demander une intuition.

**Réponse: A.** Reconstruire la première transformation manquante, annoter ses entrées et sorties, puis tester un cas voisin. La reprise cible la première rupture causale et exige ensuite un transfert, au lieu de récompenser un résultat deviné.

---

### Question 8

Quel livrable démontre réellement l’objectif « Expliquer la reprise fiable depuis un checkpoint. » ?

- A. Une liste de termes sans relation causale.
- B. Une trace avec données de départ, transformations, résultat observé, limite et prochaine expérience.
- C. Une capture d’écran sans valeurs ni interprétation.
- D. Une affirmation confiante sans référence ni seuil.

**Réponse: B.** Une trace avec données de départ, transformations, résultat observé, limite et prochaine expérience. Le livrable correct rend le raisonnement reproductible et le verdict révisable par une mesure future.
