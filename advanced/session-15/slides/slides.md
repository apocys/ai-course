---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Chunking, causalité et préfill parallèle

Réconcilier état récurrent et parallélisme GPU par calcul en blocs causaux.

**Applied AI · advanced · Session 15**

**Question apprenant — Chunking, causalité et préfill parallèle :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Distinguer préfill et décodage.
- Tracer l’état entre chunks.
- Expliquer le triangle causal.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Préfill et décodage
- 2. Récurrence naïve
- 3. Découper en chunks
- 4. Triangle causal
- 5. État entrant et sortant
- 6. Taille du chunk

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Préfill et décodage

Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme.

**Frontière — 1. Préfill et décodage :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Récurrence naïve

Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU.

**Question apprenant — 2. Récurrence naïve :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. Découper en chunks

Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant.

**Prédiction — 3. Découper en chunks :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Triangle causal

Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte.

**Comparaison — 4. Triangle causal :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. État entrant et sortant

Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité.

**Frontière — 5. État entrant et sortant :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité. Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Taille du chunk

Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel.

**Question apprenant — 6. Taille du chunk :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

Pour 8 tokens en chunks de 4, le premier calcule un triangle 4×4 puis transmet S₄. Le second reçoit S₄, calcule son triangle local et produit S₈. Aucun token du premier bloc ne peut lire le second.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Pour 8 tokens en chunks de 4, le premier calcule un triangle 4×4 puis transmet S₄. Le second reçoit S₄, calcule son triangle local et produit S₈. Aucun token du premier bloc ne peut lire le second. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/chunk-gate-memory.html?lang=fr

**Frontière — Laboratoire causal :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

Confondre une relation locale avec une garantie globale.

**Question apprenant — Erreur fréquente 1 :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

Le chunking améliore l’exécution; il ne change pas automatiquement la capacité informationnelle de l’état.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, Chapter 10.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité. Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel. -->

---

# Synthèse

- Préfill et décodage
- Récurrence naïve
- Découper en chunks
- Triangle causal
- État entrant et sortant
- Taille du chunk

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
