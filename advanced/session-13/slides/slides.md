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

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Manipuler produits scalaires et extérieurs.
- Écrire et lire une matrice d’état.
- Diagnostiquer l’interférence.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
ÉCRITURE (par token)              LECTURE (par requête)
  k=[1,0]  v=[2,3]                   q=[1,0]
      │                                  │
      ▼                                  ▼
  ┌─────────────┐   S ← S + k vᵀ    ┌─────────────┐
  │  produit    │ ───────────────▶  │  y = qᵀS    │
  │  extérieur  │                   │             │
  └─────────────┘                   └─────────────┘
      │                                  │
      ▼                                  ▼
   S = [[2,3],                        y = [2,3]
        [0,0]]
   TAILLE FIXE (d_k × d_v)      ← ne grandit pas avec la séquence
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Fondations matricielles

Un vecteur est une liste ordonnée; une matrice organise lignes et colonnes. Les dimensions imposent quelles multiplications sont valides.

<!-- Notes formateur: Faire écrire les dimensions au tableau avant toute opération. Refuser explicitement une multiplication incompatible devant le groupe : c’est le réflexe qui sauve les séances 14 à 18, où les formes deviennent plus difficiles à suivre de tête. Demander systématiquement « quelle forme entre, quelle forme sort ? ». -->

---

# Contrôle — Fondations matricielles

> S mesure 2×2 et l’on vous donne k=[1,0,2]. Quelle multiplication échoue exactement, quelle dimension devez-vous corriger en premier, et pourquoi ce contrôle doit-il précéder tout calcul plutôt que le suivre ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Produit scalaire

Le produit scalaire résume l’alignement de deux vecteurs en un nombre. Il sert à comparer une requête et une clé.

`q·k=Σqᵢkᵢ`

<!-- Notes formateur: Demander le signe du produit scalaire avant tout calcul. Deux vecteurs orthogonaux donnent zéro, et c’est ce zéro qui rend l’adressage possible : sans lui, chaque requête lirait toutes les écritures. Faire formuler cette conséquence par un apprenant plutôt que l’annoncer. -->

---

# Contrôle — Produit scalaire

> Pour k=[0,1] et q=[1,0], le produit scalaire q·k vaut 0. Que lira la requête à cette adresse, pourquoi ce zéro est-il recherché plutôt que subi, et que se passerait-il si toutes les clés étaient identiques ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Produit extérieur

Le produit extérieur k vᵀ produit une matrice : une écriture associative reliant directions de clé et de valeur.

`S←S+k vᵀ`

<!-- Notes formateur: Beaucoup confondent produit scalaire et produit extérieur. Faire nommer la forme de sortie de chacun — un scalaire contre une matrice — avant de continuer, et écrire les deux côte à côte au tableau. La confusion non traitée ici réapparaît systématiquement en session 14 sur la règle delta. -->

---

# Contrôle — Produit extérieur

> Écrivez k vᵀ pour k=[0,1] et v=[5,1], puis donnez S complet. Quelle ligne de S change, laquelle reste intacte, et quelle propriété de k explique cette localisation de l’écriture ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Lecture de l’état

Une requête lit la mémoire par qᵀS. Contrairement au cache KV, le nombre de lignes stockées ne croît pas avec chaque token.

`y=qᵀS`

<!-- Notes formateur: Masquer le résultat et faire prédire y à main levée. L’erreur classique consiste à attendre la dernière valeur écrite plutôt que la somme que la requête reconstruit. Recueillir une prédiction fausse et la réparer publiquement vaut mieux que dérouler le calcul juste. -->

---

# Contrôle — Lecture de l’état

> Après les deux écritures orthogonales, prédisez y pour q=[1,1] AVANT de calculer, puis vérifiez. Le résultat correspond-il à une valeur réellement stockée, et qu’est-ce que cela vous apprend sur ce que « lire » veut dire ici ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Mémoire fixe

La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé.

<!-- Notes formateur: Relier au coût produit : faire calculer la mémoire d’un cache KV à 100 000 tokens, puis la comparer à celle de S, inchangée. Le contraste chiffré porte toute la séance et prépare la session 18. Ne pas donner le résultat : le faire produire. -->

---

# Contrôle — Mémoire fixe

> La séquence passe de 1 000 à 100 000 tokens. Qu’arrive-t-il à la taille de S, qu’arrive-t-il à celle d’un cache KV, et laquelle des deux quantités apparaît dans la facture mémoire d’un service en production ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Interférence

Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable.

<!-- Notes formateur: Faire construire un cas d’interférence par les apprenants eux-mêmes, en choisissant leurs propres clés proches. Une collision qu’ils ont fabriquée se retient bien mieux qu’une collision montrée, et rend la notion de « clés assez séparées » concrète avant les portes de la session 16. -->

---

# Contrôle — Interférence

> La troisième écriture réutilise k=[1,0] et la lecture rend [11,12] au lieu de [2,3] ou [9,9]. Nommez précisément la quantité perdue, puis proposez une mesure qui détecterait cette interférence en production sans inspecter S.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Avec S nul, k=[1,0] et v=[2,3], l’écriture donne [[2,3],[0,0]]. Une requête q=[1,0] lit [2,3]. Ajouter une clé [1,0,2] impossible révèle aussi pourquoi les contrôles de forme sont obligatoires.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
S = [[0,0],      état initial (2×2), vide
     [0,0]]

écriture 1 : k=[1,0]  v=[2,3]
  k vᵀ = [[1*2, 1*3],   = [[2,3],
          [0*2, 0*3]]      [0,0]]
  S    = [[2,3],[0,0]]

écriture 2 : k=[0,1]  v=[5,1]      clé ORTHOGONALE
  S    = [[2,3],[5,1]]

lecture q=[1,0] :  y = qᵀS = [2,3]   ✅ valeur 1 récupérée exactement
lecture q=[0,1] :  y = qᵀS = [5,1]   ✅ valeur 2 récupérée exactement

écriture 3 : k=[1,0]  v=[9,9]      clé RÉUTILISÉE → collision
  S    = [[11,12],[5,1]]
lecture q=[1,0] :  y = [11,12]       ❌ ni [2,3] ni [9,9] : superposition

CONTRÔLE DE FORME : k(2) vᵀ(2) → S(2×2). Une clé [1,0,2] (3) est refusée.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Cache KV exact contre état matriciel fixe

| Critère | Cache KV | État S (attention linéaire) |
|---|---|---|
| Mémoire pour n tokens | croît en O(n) | constante, d_k × d_v |
| Rappel d’un token isolé | exact | approché, sujet à interférence |
| Coût par nouveau token | O(n) (relit tout) | O(1) (une mise à jour) |
| Point de rupture | mémoire saturée en long contexte | clés proches → valeurs mélangées |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/linear-delta-memory.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Mémoire de taille fixe = contexte infini. »

La taille de S est constante, donc sa capacité informationnelle l’est aussi : au-delà, les écritures se superposent au lieu de s’ajouter proprement. La trace le montre dès la troisième écriture, où [2,3] et [9,9] fusionnent en [11,12]. Un contexte long n’est pas un contexte conservé : S accepte toujours d’écrire, même quand il ne peut plus distinguer.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « La lecture qᵀS rend la valeur qui a été écrite. »

Seulement si les clés sont orthogonales — c’est le cas des deux premières écritures, et c’est pour cela qu’elles se relisent exactement. Avec des clés proches ou réutilisées, la lecture rend une combinaison pondérée : c’est la définition même de l’interférence, pas un bug d’implémentation. La question utile n’est donc jamais « la valeur est-elle là ? » mais « les clés sont-elles assez séparées ? ».

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Mémoire fixe ne signifie ni mémoire parfaite ni contexte infini : capacité et interférence restent bornées.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 8.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: La taille de S dépend des dimensions choisies, pas directement de la longueur de séquence. Cette compression échange une trace exacte contre un résumé superposé. Des clés proches écrivent dans des directions similaires. Leurs valeurs se mélangent; une lecture peut récupérer une combinaison indésirable. -->

---

# Synthèse

- Fondations matricielles
- Produit scalaire
- Produit extérieur
- Lecture de l’état
- Mémoire fixe
- Interférence

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
