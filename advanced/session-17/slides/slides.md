---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Kimi Delta Attention : étude de cas bornée

Étudier une combinaison rapportée de correction delta, décroissance par canal et calcul chunkwise sans transformer les chiffres produit en faits établis.

**Applied AI · advanced · Session 17**

**Question apprenant — Kimi Delta Attention : étude de cas bornée :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Expliquer la décroissance par canal.
- Assembler la chaîne KDA conceptuelle.
- Classer les affirmations par force de preuve.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Mécanisme établi
- 2. Décroissance par canal
- 3. Correction delta
- 4. Exécution chunkwise
- 5. Rapporté par la source
- 6. Habitude de preuve

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Mécanisme établi

Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé.

**Frontière — 1. Mécanisme établi :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Décroissance par canal

Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité.

**Question apprenant — 2. Décroissance par canal :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. Correction delta

La cible corrige ce que la mémoire prédit déjà pour la clé courante. La combinaison avec l’oubli évite accumulation brute et inertie totale.

**Prédiction — 3. Correction delta :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: La cible corrige ce que la mémoire prédit déjà pour la clé courante. La combinaison avec l’oubli évite accumulation brute et inertie totale. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Exécution chunkwise

Le calcul par blocs vise un préfill parallèle tout en transportant un état fixe entre blocs. C’est une stratégie d’implémentation, pas une preuve de qualité.

**Comparaison — 4. Exécution chunkwise :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Le calcul par blocs vise un préfill parallèle tout en transportant un état fixe entre blocs. C’est une stratégie d’implémentation, pas une preuve de qualité. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. Rapporté par la source

Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ».

**Frontière — 5. Rapporté par la source :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ». Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Habitude de preuve

Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise.

**Question apprenant — 6. Habitude de preuve :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

Pour une porte vectorielle [0,9;0,2], le premier canal conserve presque toute sa trace tandis que le second oublie rapidement. La même correction delta peut donc avoir des effets temporels différents par canal.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Pour une porte vectorielle [0,9;0,2], le premier canal conserve presque toute sa trace tandis que le second oublie rapidement. La même correction delta peut donc avoir des effets temporels différents par canal. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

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

<!-- Notes formateur: Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

Les spécifications exactes de Kimi K3 ne sont pas revendiquées comme vérifiées dans cette leçon; elles exigent une publication primaire identifiable.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, Chapter 12.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ». Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise. -->

---

# Synthèse

- Mécanisme établi
- Décroissance par canal
- Correction delta
- Exécution chunkwise
- Rapporté par la source
- Habitude de preuve

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
