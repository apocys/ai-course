---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Mixture-of-Experts : routage et capacité

Suivre scores de routeur, top-k, experts partagés/routés, capacité et communication.

**Applied AI · advanced · Session 19**

**Question apprenant — Mixture-of-Experts : routage et capacité :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Exécuter un routage top-k.
- Diagnostiquer une surcharge.
- Séparer paramètres totaux et actifs.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Pourquoi des experts
- 2. Routeur
- 3. Top-k et mélange
- 4. Capacité
- 5. Équilibrage
- 6. Communication

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Pourquoi des experts

Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique.

**Frontière — 1. Pourquoi des experts :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Routeur

Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties.

**Question apprenant — 2. Routeur :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. Top-k et mélange

Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés.

**Prédiction — 3. Top-k et mélange :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Capacité

Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation.

**Comparaison — 4. Capacité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. Équilibrage

Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés.

**Frontière — 5. Équilibrage :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés. Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Communication

Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible.

**Question apprenant — 6. Communication :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

Scores [2,1;1,8;0,2] donnent après softmax environ [0,529;0,392;0,079]. Avec top-2, experts 1 et 2 sont actifs. Si l’expert 1 a déjà atteint sa capacité, le routeur doit appliquer la politique de débordement.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Scores [2,1;1,8;0,2] donnent après softmax environ [0,529;0,392;0,079]. Avec top-2, experts 1 et 2 sont actifs. Si l’expert 1 a déjà atteint sa capacité, le routeur doit appliquer la politique de débordement. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/moe-attnres.html?lang=fr

**Frontière — Laboratoire causal :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

Confondre une relation locale avec une garantie globale.

**Question apprenant — Erreur fréquente 1 :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

Les noms d’activations et nombres exacts d’experts attribués à un modèle nommé restent rapportés par la source tant qu’une preuve primaire n’est pas attachée.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, Chapter 14.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés. Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible. -->

---

# Synthèse

- Pourquoi des experts
- Routeur
- Top-k et mélange
- Capacité
- Équilibrage
- Communication

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
