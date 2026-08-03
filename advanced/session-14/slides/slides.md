---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# DeltaNet : corriger la mémoire

Remplacer l’écriture additive aveugle par lire, comparer, corriger.

**Applied AI · advanced · Session 14**

**Question apprenant — DeltaNet : corriger la mémoire :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Calculer une erreur de mémoire.
- Appliquer une règle delta.
- Séparer poids rapides et paramètres entraînés.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Limite de l’addition
- 2. Lire avant d’écrire
- 3. Erreur locale
- 4. Mise à jour delta
- 5. Poids rapides
- 6. Orientations

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Limite de l’addition

Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer.

**Frontière — 1. Limite de l’addition :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Lire avant d’écrire

La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké.

`v̂=Sᵀk`

**Question apprenant — 2. Lire avant d’écrire :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. Erreur locale

La différence v−v̂ indique ce qui manque ou ce qui doit être effacé. Une erreur nulle évite une réécriture inutile.

`e=v−v̂`

**Prédiction — 3. Erreur locale :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: La différence v−v̂ indique ce qui manque ou ce qui doit être effacé. Une erreur nulle évite une réécriture inutile. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Mise à jour delta

La correction β k eᵀ modifie surtout la direction sélectionnée par la clé. β contrôle la force d’écriture.

`S←S+βk(v−Sᵀk)ᵀ`

**Comparaison — 4. Mise à jour delta :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La correction β k eᵀ modifie surtout la direction sélectionnée par la clé. β contrôle la force d’écriture. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. Poids rapides

S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents.

**Frontière — 5. Poids rapides :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents. Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Orientations

Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes.

**Question apprenant — 6. Orientations :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

Si S lit [0,6;0,2] pour une cible [1;0], l’erreur [0,4;−0,2] pilote seulement la correction manquante, contrairement à une addition complète de la cible.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Si S lit [0,6;0,2] pour une cible [1;0], l’erreur [0,4;−0,2] pilote seulement la correction manquante, contrairement à une addition complète de la cible. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/linear-delta-memory.html?lang=fr

**Frontière — Laboratoire causal :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

Confondre une relation locale avec une garantie globale.

**Question apprenant — Erreur fréquente 1 :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

La règle delta réduit certaines interférences; elle ne crée pas une capacité illimitée et sa stabilité dépend des clés, portes et normalisations.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, Chapter 9.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents. Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes. -->

---

# Synthèse

- Limite de l’addition
- Lire avant d’écrire
- Erreur locale
- Mise à jour delta
- Poids rapides
- Orientations

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
