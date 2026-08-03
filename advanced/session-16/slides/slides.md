---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Gated DeltaNet et oubli sélectif

Ajouter décroissance et portes d’écriture à une mémoire correctible.

**Applied AI · advanced · Session 16**

**Question apprenant — Gated DeltaNet et oubli sélectif :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Calculer une décroissance.
- Interpréter une porte d’écriture.
- Comparer au principe des modèles d’état.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Pourquoi oublier
- 2. Porte de décroissance
- 3. Porte d’écriture
- 4. Stabilité
- 5. Capacité effective
- 6. Lien avec Mamba

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Pourquoi oublier

Sans décroissance, des associations anciennes occupent durablement la capacité et peuvent contaminer le présent. Oublier peut être une fonction, pas un défaut.

**Frontière — 1. Pourquoi oublier :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Sans décroissance, des associations anciennes occupent durablement la capacité et peuvent contaminer le présent. Oublier peut être une fonction, pas un défaut. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Porte de décroissance

Un coefficient α_t entre 0 et 1 réduit l’état avant la nouvelle écriture. Près de 1 conserve; près de 0 efface rapidement.

`S_t=α_t S_{t−1}+update_t`

**Question apprenant — 2. Porte de décroissance :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Un coefficient α_t entre 0 et 1 réduit l’état avant la nouvelle écriture. Près de 1 conserve; près de 0 efface rapidement. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. Porte d’écriture

β_t règle l’intensité de la correction delta. Le modèle peut ignorer une observation redondante ou inscrire fortement un changement important.

**Prédiction — 3. Porte d’écriture :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: β_t règle l’intensité de la correction delta. Le modèle peut ignorer une observation redondante ou inscrire fortement un changement important. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Stabilité

Normalisation des clés, bornage des portes et ordre des opérations influencent la stabilité numérique. Les détails sont architecturaux, pas décoratifs.

**Comparaison — 4. Stabilité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Normalisation des clés, bornage des portes et ordre des opérations influencent la stabilité numérique. Les détails sont architecturaux, pas décoratifs. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. Capacité effective

La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ».

**Frontière — 5. Capacité effective :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ». Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Lien avec Mamba

Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative.

**Question apprenant — 6. Lien avec Mamba :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

Avec α=0,8, une trace de valeur 1 devient 0,8 puis 0,64 sans nouvelle écriture. Une correction β=0,5 n’ajoute ensuite que la moitié de l’erreur observée.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Avec α=0,8, une trace de valeur 1 devient 0,8 puis 0,64 sans nouvelle écriture. Une correction β=0,5 n’ajoute ensuite que la moitié de l’erreur observée. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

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

<!-- Notes formateur: Sans décroissance, des associations anciennes occupent durablement la capacité et peuvent contaminer le présent. Oublier peut être une fonction, pas un défaut. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Un coefficient α_t entre 0 et 1 réduit l’état avant la nouvelle écriture. Près de 1 conserve; près de 0 efface rapidement. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

Le parallèle avec Mamba est conceptuel. Il ne faut pas conclure que Gated DeltaNet et Mamba sont interchangeables.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, Chapter 11.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ». Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative. -->

---

# Synthèse

- Pourquoi oublier
- Porte de décroissance
- Porte d’écriture
- Stabilité
- Capacité effective
- Lien avec Mamba

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
