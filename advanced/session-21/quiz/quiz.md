# Quiz avec réponses — Synthèse : architecture hybride long contexte

### Question 1

Résolvez la variante du cas guidé : Supprimez MLA du montage hybride et remplacez-le par un cache KV complet. Tracez le premier effet sur mémoire, fidélité de récupération et latence, sans supposer un gagnant universel.

- A. Le cache par token augmente parce que clés et valeurs ne sont plus comprimées. La récupération peut conserver davantage de détail, mais le trafic mémoire et la capacité nécessaire augmentent. Le verdict dépend de mesures qualité/latence/mémoire sur la charge réelle.
- B. Conception bornée : couches d’attention exacte périodiques pour récupération fidèle, couches delta entre elles pour état fixe, MLA pour réduire le cache par token, MoE pour capacité conditionnelle, checkpoints de profondeur espacés. Le verdict dépend de mesures qualité/latence/mémoire sur la tâche réelle.
- C. Il n’existe pas de meilleur assemblage universel. Un schéma est une hypothèse ; seuls tests contrôlés, profils matériels et évaluations utilisateur établissent sa valeur.
- D. Ce support est le flux résiduel : le texte devient tokens puis embeddings, et un vecteur de d_model = 4096 par position traverse les 48 blocs, chacun AJOUTANT sa contribution (session 20). Le flux est le bus de données de toute l’architecture.

**Réponse: A.** Le cache par token augmente parce que clés et valeurs ne sont plus comprimées. La récupération peut conserver davantage de détail, mais le trafic mémoire et la capacité nécessaire augmentent. Le verdict dépend de mesures qualité/latence/mémoire sur la charge réelle. La bonne réponse exécute la modification demandée et donne un résultat contrôlable; les autres textes ne ferment pas ce calcul ou cette trace.

---

### Question 2

Quel ordre causal relie correctement les trois premières étapes de « Synthèse : architecture hybride long contexte » ?

- A. Mélange séquentiel → Entrée et représentation → Avant l’inférence
- B. Entrée et représentation → Avant l’inférence → Mélange séquentiel
- C. Avant l’inférence → Entrée et représentation → Mélange séquentiel
- D. Avant l’inférence → Mélange séquentiel → Entrée et représentation

**Réponse: C.** Avant l’inférence → Entrée et représentation → Mélange séquentiel La chaîne suit la progression enseignée; inverser les étapes fait utiliser une représentation ou un état avant sa production.

---

### Question 3

Si « Mélange séquentiel » est retiré, quelle méthode de diagnostic est défendable ?

- A. Changer aussi les données pour amplifier la différence.
- B. Conserver la même entrée, prédire la première sortie dépendante de « Mélange séquentiel », puis comparer la trace avant/après.
- C. Observer uniquement la dernière sortie et inventer la cause.
- D. Conclure que le système entier échoue avant toute mesure.

**Réponse: B.** Conserver la même entrée, prédire la première sortie dépendante de « Mélange séquentiel », puis comparer la trace avant/après. Une seule intervention et une prédiction préalable permettent d’attribuer l’écart au mécanisme retiré.

---

### Question 4

Quel verdict respecte la frontière de validité de cette session ?

- A. Le mécanisme garantit exactitude, vitesse et stabilité pour toute charge.
- B. Un exemple réussi prouve la supériorité de l’architecture complète.
- C. Le nom du mécanisme suffit pour choisir la production.
- D. Il n’existe pas de meilleur assemblage universel. Un schéma est une hypothèse ; seuls tests contrôlés, profils matériels et évaluations utilisateur établissent sa valeur.

**Réponse: D.** Il n’existe pas de meilleur assemblage universel. Un schéma est une hypothèse ; seuls tests contrôlés, profils matériels et évaluations utilisateur établissent sa valeur. La réponse correcte borne la conclusion; les autres transforment une relation locale en garantie globale.

---

### Question 5

Quelle preuve répond le mieux au statut annoncé pour « Synthèse : architecture hybride long contexte » ?

- A. Mixte : mécanismes établis + choix de type Kimi K3 rapportés par la source.
- B. La route charge sans erreur.
- C. Tous les apprenants ont ouvert le fichier.
- D. Le même résultat est supposé sur tout matériel.

**Réponse: A.** Mixte : mécanismes établis + choix de type Kimi K3 rapportés par la source. Une preuve produit ou mécanisme doit rester attribuée et mesurée; disponibilité et complétion ne prouvent pas la valeur.

---

### Question 6

Quand faut-il préférer une référence plus simple à « Profondeur et sortie » ?

- A. Jamais : le mécanisme le plus récent gagne par défaut.
- B. Dès qu’une seule métrique mémoire baisse, quelle que soit la qualité.
- C. Quand un test contrôlé montre une qualité équivalente avec moins de mémoire, de latence ou de complexité.
- D. Dès que le diagramme contient moins de composants.

**Réponse: C.** Quand un test contrôlé montre une qualité équivalente avec moins de mémoire, de latence ou de complexité. Le choix dépend d’un compromis mesuré sur la charge réelle, pas de la nouveauté ni d’une métrique isolée.

---

### Question 7

Un apprenant obtient le bon résultat mais ne peut pas expliquer « Entrée et représentation ». Quelle reprise est la plus utile ?

- A. Valider la réponse puisque le nombre final est correct.
- B. Reconstruire la première transformation manquante, annoter ses entrées et sorties, puis tester un cas voisin.
- C. Donner le résultat final une seconde fois.
- D. Changer plusieurs variables et demander une intuition.

**Réponse: B.** Reconstruire la première transformation manquante, annoter ses entrées et sorties, puis tester un cas voisin. La reprise cible la première rupture causale et exige ensuite un transfert, au lieu de récompenser un résultat deviné.

---

### Question 8

Quel livrable démontre réellement l’objectif « Produire un verdict de conception borné. » ?

- A. Une liste de termes sans relation causale.
- B. Une capture d’écran sans valeurs ni interprétation.
- C. Une affirmation confiante sans référence ni seuil.
- D. Une trace avec données de départ, transformations, résultat observé, limite et prochaine expérience.

**Réponse: D.** Une trace avec données de départ, transformations, résultat observé, limite et prochaine expérience. Le livrable correct rend le raisonnement reproductible et le verdict révisable par une mesure future.
