# Quiz avec réponses — Gated DeltaNet et oubli sélectif

### Question 1

Résolvez la variante du cas guidé : Augmentez α de 0,8 à 0,96 pour une trace initiale de 1 sans nouvelle écriture. Calculez les deux états suivants et comparez la rétention.

- A. Avec α=0,8, une trace de valeur 1 devient 0,8 puis 0,64 sans nouvelle écriture. Une correction β=0,5 n’ajoute ensuite que la moitié de l’erreur observée.
- B. Le parallèle avec Mamba est conceptuel. Il ne faut pas conclure que Gated DeltaNet et Mamba sont interchangeables.
- C. Une porte α_t ∈ [0,1], produite à chaque token, multiplie l’état avant l’écriture : S′ = α_t·S_{t−1}. À 0,8, une trace suit 1 → 0,8 → 0,64, et sa demi-vie vaut ln(0,5)/ln(0,8) ≈ 3,1 tokens. Le modèle apprend quand serrer ou ouvrir la porte.
- D. Avec α=0,8, la trace donne 0,8 puis 0,64. Avec α=0,96, elle donne 0,96 puis 0,9216. La rétention augmente nettement, mais un α proche de 1 ralentit aussi l’oubli d’informations devenues inutiles.

**Réponse: D.** Avec α=0,8, la trace donne 0,8 puis 0,64. Avec α=0,96, elle donne 0,96 puis 0,9216. La rétention augmente nettement, mais un α proche de 1 ralentit aussi l’oubli d’informations devenues inutiles. La bonne réponse exécute la modification demandée et donne un résultat contrôlable; les autres textes ne ferment pas ce calcul ou cette trace.

---

### Question 2

Quel ordre causal relie correctement les trois premières étapes de « Gated DeltaNet et oubli sélectif » ?

- A. Porte d’écriture → Porte de décroissance → Pourquoi oublier
- B. Pourquoi oublier → Porte de décroissance → Porte d’écriture
- C. Porte de décroissance → Pourquoi oublier → Porte d’écriture
- D. Pourquoi oublier → Porte d’écriture → Porte de décroissance

**Réponse: B.** Pourquoi oublier → Porte de décroissance → Porte d’écriture La chaîne suit la progression enseignée; inverser les étapes fait utiliser une représentation ou un état avant sa production.

---

### Question 3

Si « Porte d’écriture » est retiré, quelle méthode de diagnostic est défendable ?

- A. Changer aussi les données pour amplifier la différence.
- B. Observer uniquement la dernière sortie et inventer la cause.
- C. Conserver la même entrée, prédire la première sortie dépendante de « Porte d’écriture », puis comparer la trace avant/après.
- D. Conclure que le système entier échoue avant toute mesure.

**Réponse: C.** Conserver la même entrée, prédire la première sortie dépendante de « Porte d’écriture », puis comparer la trace avant/après. Une seule intervention et une prédiction préalable permettent d’attribuer l’écart au mécanisme retiré.

---

### Question 4

Quel verdict respecte la frontière de validité de cette session ?

- A. Le parallèle avec Mamba est conceptuel. Il ne faut pas conclure que Gated DeltaNet et Mamba sont interchangeables.
- B. Le mécanisme garantit exactitude, vitesse et stabilité pour toute charge.
- C. Un exemple réussi prouve la supériorité de l’architecture complète.
- D. Le nom du mécanisme suffit pour choisir la production.

**Réponse: A.** Le parallèle avec Mamba est conceptuel. Il ne faut pas conclure que Gated DeltaNet et Mamba sont interchangeables. La réponse correcte borne la conclusion; les autres transforment une relation locale en garantie globale.

---

### Question 5

Quelle preuve répond le mieux au statut annoncé pour « Gated DeltaNet et oubli sélectif » ?

- A. La route charge sans erreur.
- B. Tous les apprenants ont ouvert le fichier.
- C. Le même résultat est supposé sur tout matériel.
- D. Établis : règle delta, décroissance exponentielle et demi-vies calculées ici. Pédagogiques : les valeurs α, β et les matrices 2×2 de la trace. Rapportés : les choix de portes exacts des modèles nommés.

**Réponse: D.** Établis : règle delta, décroissance exponentielle et demi-vies calculées ici. Pédagogiques : les valeurs α, β et les matrices 2×2 de la trace. Rapportés : les choix de portes exacts des modèles nommés. Une preuve produit ou mécanisme doit rester attribuée et mesurée; disponibilité et complétion ne prouvent pas la valeur.

---

### Question 6

Quand faut-il préférer une référence plus simple à « Capacité effective » ?

- A. Jamais : le mécanisme le plus récent gagne par défaut.
- B. Quand un test contrôlé montre une qualité équivalente avec moins de mémoire, de latence ou de complexité.
- C. Dès qu’une seule métrique mémoire baisse, quelle que soit la qualité.
- D. Dès que le diagramme contient moins de composants.

**Réponse: B.** Quand un test contrôlé montre une qualité équivalente avec moins de mémoire, de latence ou de complexité. Le choix dépend d’un compromis mesuré sur la charge réelle, pas de la nouveauté ni d’une métrique isolée.

---

### Question 7

Un apprenant obtient le bon résultat mais ne peut pas expliquer « Porte de décroissance ». Quelle reprise est la plus utile ?

- A. Valider la réponse puisque le nombre final est correct.
- B. Donner le résultat final une seconde fois.
- C. Reconstruire la première transformation manquante, annoter ses entrées et sorties, puis tester un cas voisin.
- D. Changer plusieurs variables et demander une intuition.

**Réponse: C.** Reconstruire la première transformation manquante, annoter ses entrées et sorties, puis tester un cas voisin. La reprise cible la première rupture causale et exige ensuite un transfert, au lieu de récompenser un résultat deviné.

---

### Question 8

Quel livrable démontre réellement l’objectif « Comparer au principe des modèles d’état. » ?

- A. Une trace avec données de départ, transformations, résultat observé, limite et prochaine expérience.
- B. Une liste de termes sans relation causale.
- C. Une capture d’écran sans valeurs ni interprétation.
- D. Une affirmation confiante sans référence ni seuil.

**Réponse: A.** Une trace avec données de départ, transformations, résultat observé, limite et prochaine expérience. Le livrable correct rend le raisonnement reproductible et le verdict révisable par une mesure future.
