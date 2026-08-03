---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# La chaîne complète de pré-formation

Relier données brutes, filtrage, tokenisation, lots, cibles, perte, mises à jour et modèle de base.

**Applied AI · intermediate · Session 11**

**Question apprenant — La chaîne complète de pré-formation :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Tracer un exemple de la donnée brute au lot.
- Construire des cibles décalées d’un token.
- Séparer pré-formation, post-entraînement et évaluation.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Collecter sans tout accepter
- 2. Tokeniser
- 3. Construire entrées et cibles
- 4. Former des lots
- 5. Perte et mise à jour
- 6. Modèle de base et étapes suivantes

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Collecter sans tout accepter

Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif.

**Frontière — 1. Collecter sans tout accepter :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Tokeniser

Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots.

**Question apprenant — 2. Tokeniser :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. Construire entrées et cibles

Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur.

`targets = tokens shifted left by one`

**Prédiction — 3. Construire entrées et cibles :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Former des lots

Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée.

**Comparaison — 4. Former des lots :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. Perte et mise à jour

Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres.

`loss = −log p(target token)`

**Frontière — 5. Perte et mise à jour :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres. Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Modèle de base et étapes suivantes

La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement.

**Question apprenant — 6. Modèle de base et étapes suivantes :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

La phrase « Maya lit un livre » devient cinq tokens. Le lot utilise les quatre premiers comme entrées et les quatre derniers comme cibles. Si le modèle donne 0,25 à la bonne cible, la perte de cette position vaut −log(0,25) ≈ 1,386.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La phrase « Maya lit un livre » devient cinq tokens. Le lot utilise les quatre premiers comme entrées et les quatre derniers comme cibles. Si le modèle donne 0,25 à la bonne cible, la perte de cette position vaut −log(0,25) ≈ 1,386. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/pretraining-pipeline.html?lang=fr

**Frontière — Laboratoire causal :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

Confondre une relation locale avec une garantie globale.

**Question apprenant — Erreur fréquente 1 :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

Un pipeline pédagogique omet le stockage distribué, la sécurité, les politiques de données et de nombreux contrôles de qualité indispensables en production.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres. La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement. -->

---

# Synthèse

- Collecter sans tout accepter
- Tokeniser
- Construire entrées et cibles
- Former des lots
- Perte et mise à jour
- Modèle de base et étapes suivantes

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
