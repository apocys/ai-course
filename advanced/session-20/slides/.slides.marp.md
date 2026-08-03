---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Flux résiduels et attention sur la profondeur

Comprendre dilution résiduelle, récupération d’états antérieurs et compromis de checkpoints de profondeur.

**Applied AI · advanced · Session 20**

**Question apprenant — Flux résiduels et attention sur la profondeur :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Demander une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Tracer un flux résiduel.
- Calculer un mélange sur la profondeur.
- Évaluer le coût de stockage.

**Prédiction — Contrat de la séance :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

- 1. Connexion résiduelle
- 2. Dilution
- 3. États de profondeur
- 4. Scores sur la profondeur
- 5. Blocage
- 6. Ce que cela ne prouve pas

**Comparaison — Carte du mécanisme :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Connexion résiduelle

Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond.

`x_{l+1}=x_l+F_l(x_l)`

**Frontière — 1. Connexion résiduelle :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond. Faire dessiner les formes avant toute opération, puis refuser une multiplication incompatible. -->

---

# 2. Dilution

Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures.

**Question apprenant — 2. Dilution :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures. Faire prédire le signe ou l’ordre de grandeur, calculer, puis expliquer l’écart. -->

---

# 3. États de profondeur

Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels.

**Prédiction — 3. États de profondeur :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels. Comparer ce mécanisme au précédent avec une seule entrée identique et deux sorties observables. -->

---

# 4. Scores sur la profondeur

Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes.

**Comparaison — 4. Scores sur la profondeur :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes. Masquer la formule et demander une chaîne entrée → transformation → état → sortie. -->

---

# 5. Blocage

Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière.

**Frontière — 5. Blocage :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière. Tester une valeur limite; faire nommer ce qui reste fixe et ce qui cesse d’être vrai. -->

---

# 6. Ce que cela ne prouve pas

Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle.

**Question apprenant — 6. Ce que cela ne prouve pas :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle. Demander un contre-exemple et une mesure qui distinguerait ce mécanisme d’une alternative. -->

---

# Cas guidé — données

Scores de profondeur [0;1;2] donnent softmax ≈ [0,09;0,24;0,67]. Le mélange privilégie le troisième checkpoint tout en conservant 33 % des deux autres.

**Prédiction — Cas guidé — données :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — contrôle

Contrôler: **formes · signe · ordre de grandeur · interprétation**

**Comparaison — Cas guidé — contrôle :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Scores de profondeur [0;1;2] donnent softmax ≈ [0,09;0,24;0,67]. Le mélange privilégie le troisième checkpoint tout en conservant 33 % des deux autres. Une incohérence doit être localisée à la première étape fautive, pas corrigée seulement sur la dernière ligne. -->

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

<!-- Notes formateur: Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond. Demander le contre-exemple minimal. -->

---

# Erreur fréquente 2

Réciter une formule sans vérifier les formes ni les hypothèses.

**Prédiction — Erreur fréquente 2 :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond. Faire annoter chaque symbole avant le calcul. -->

---

# Frontière de validité

AttnRes est présenté comme mécanisme de cours et étude de cas rapportée; ses détails exacts dans Kimi K3 nécessitent une source primaire.

**Comparaison — Frontière de validité :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

**Frontière — Statut de preuve :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, Chapter 15.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

**Question apprenant — Sources à vérifier :** nommez l’entrée, la transformation, l’état conservé et la sortie. Quelle flèche doit être vérifiée en premier ?

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

**Prédiction — Défi de transfert :** avant de modifier une variable, annoncez le sens du changement attendu, la mesure à relever et une condition qui invaliderait votre explication.

<!-- Notes formateur: Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière. Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle. -->

---

# Synthèse

- Connexion résiduelle
- Dilution
- États de profondeur
- Scores sur la profondeur
- Blocage
- Ce que cela ne prouve pas

**Comparaison — Synthèse :** choisissez une référence plus simple, gardez la même entrée et définissez la métrique ainsi que le seuil qui décideront entre les deux options.

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

**Frontière — Ticket de sortie :** écrivez une affirmation défendable, son niveau de preuve actuel et la prochaine observation susceptible de changer votre verdict.

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
