---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Attention linéaire et mémoire matricielle fixe

Passer d’un carnet de tokens croissant à une matrice d’état fixe, puis mesurer la lecture et les interférences.

**Applied AI · advanced · Session 13**

**Question apprenant — Attention linéaire et mémoire matricielle fixe :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Manipuler produits scalaires et extérieurs.
- Écrire et lire une matrice d’état.
- Diagnostiquer l’interférence.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Fondations matricielles
- 2. Produit scalaire
- 3. Produit extérieur
- 4. Lecture de l’état
- 5. Mémoire fixe
- 6. Interférence

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Fondations matricielles

Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides.

**Frontière — 1. Fondations matricielles :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Produit scalaire

Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé.

`q·k=Σqᵢkᵢ`

**Question apprenant — 2. Produit scalaire :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. Produit extérieur

Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur.

`S←S+k vᵀ`

**Prédiction — 3. Produit extérieur :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Lecture de l’état

Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token.

`y=qᵀS`

**Comparaison — 4. Lecture de l’état :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. Mémoire fixe

La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé.

**Frontière — 5. Mémoire fixe :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé. Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Interférence

Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable.

**Question apprenant — 6. Interférence :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Ajouter une clé [1,0,2] impossible révèle aussi pourquoi les contrôles de forme sont obligatoires.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Ajouter une clé [1,0,2] impossible révèle aussi pourquoi les contrôles de forme sont obligatoires. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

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

<!-- Notes formateur: Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, Chapter 8.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé. Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable. -->

---

# Synthèse

- Fondations matricielles
- Produit scalaire
- Produit extérieur
- Lecture de l’état
- Mémoire fixe
- Interférence

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
