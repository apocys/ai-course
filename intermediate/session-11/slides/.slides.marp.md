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

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Tracer un exemple de la donnée brute au lot.
- Construire des cibles décalées d’un token.
- Séparer pré-formation, post-entraînement et évaluation.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
TEXTE BRUT  « Maya lit un livre »
      │
      ▼
┌─────────────────┐  doublons, secrets, spam, licence, provenance
│  filtrage       │
└────────┬────────┘
         ▼
┌─────────────────┐  → [7412, 611, 145, 2380, 91]   5 tokens / 4 mots
│  tokenisation   │
└────────┬────────┘
         ▼
┌─────────────────┐  entrée [7412,  611, 145, 2380]
│  décalage de 1  │  cible  [ 611,  145, 2380,  91]
└────────┬────────┘
         ▼
┌─────────────────┐  B = 2, T = 4, padding + masque
│  formation lot  │
└────────┬────────┘
         ▼
 logits (B,T,V) → softmax → perte = −log p(cible) → gradients → mise à jour
         │
         ▼
 MODÈLE DE BASE ──▶ instruction tuning ──▶ alignement   │  éval. SÉPARÉE
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Collecter sans tout accepter

Les données brutes contiennent doublons, secrets, spam et contenu de qualité variable. Le filtrage, la déduplication, la licence et la provenance sont des étapes de conception, pas du ménage tardif.

<!-- Notes formateur: Ouvrir avec un échantillon réel non filtré projeté à l’écran (spam, doublon, clé d’API visible). Laisser la salle proposer les règles de rejet avant de nommer « déduplication » et « provenance ». -->

---

# Contrôle — Collecter sans tout accepter

> Le même article apparaît 3 000 fois dans le corpus brut. Décrivez l’effet sur les paramètres, puis dites pourquoi le retirer au filtrage coûte moins cher que le corriger après l’entraînement.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Tokeniser

Le tokenizer transforme le texte en identifiants. La séquence « un chat dort » devient une suite de tokens dont les frontières ne correspondent pas toujours aux mots.

<!-- Notes formateur: Faire tokeniser la phrase en direct dans un tokenizer en ligne et faire compter les tokens à voix haute. Le désaccord 5 tokens / 4 mots doit venir de leur écran, pas de la diapositive. -->

---

# Contrôle — Tokeniser

> « Maya lit un livre » donne 5 tokens pour 4 mots. Identifiez le mot qui a été coupé et expliquez pourquoi un compte de tokens supérieur au compte de mots change directement le coût du lot.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Construire entrées et cibles

Pour une séquence [A,B,C,D], l’entrée est [A,B,C] et la cible [B,C,D]. Chaque position apprend à prédire le token suivant sans regarder le futur.

`targets = tokens shifted left by one`

<!-- Notes formateur: Distribuer quatre cartons [A][B][C][D] et faire physiquement glisser la rangée cible d’un cran. Demander ensuite ce qui tombe du bord : c’est ce qui explique la position perdue. -->

---

# Contrôle — Construire entrées et cibles

> Pour [A,B,C,D], écrivez entrée et cible avec la règle « décalage gauche de 1 ». Puis appliquez un décalage de 2 : quelle position perd sa cible, et pourquoi la vérification de forme échoue-t-elle ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Former des lots

Plusieurs séquences sont regroupées dans un lot. Le padding, les masques et la longueur de séquence influencent le calcul utile et la mémoire consommée.

<!-- Notes formateur: Faire dessiner le lot 4+9 sur papier quadrillé, cases padées hachurées. Compter ensemble 18 puis 13 cases : le masque devient une évidence visuelle et non une règle à retenir. -->

---

# Contrôle — Former des lots

> Un lot contient une séquence de 4 tokens et une de 9. Donnez T, le nombre de positions padées, et dites ce que devient la perte moyenne si le masque n’exclut pas ces positions.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Perte et mise à jour

Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres.

`loss = −log p(target token)`

<!-- Notes formateur: Faire tracer −log(p) à la main pour p = 0,5 / 0,25 / 0,01. La pente qui s’envole près de zéro explique à elle seule pourquoi les erreurs confiantes coûtent si cher. -->

---

# Contrôle — Perte et mise à jour

> p(cible) = 0,25 donne une perte de 1,386. Recalculez pour 0,50 puis pour 0,01, et dites de combien la pénalité augmente entre 0,25 et 0,01.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Modèle de base et étapes suivantes

La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement.

<!-- Notes formateur: Poser la question du benchmark contaminé comme un cas d’arbitrage, pas comme une définition : « votre modèle passe de 61 à 89 % — quelle vérification faites-vous en premier ? » Laisser le débat courir. -->

---

# Contrôle — Modèle de base et étapes suivantes

> Une question de votre jeu d’évaluation figure aussi dans le corpus de pré-formation. Quel score devient ininterprétable, et à quelle étape du schéma la contamination aurait-elle dû être bloquée ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

La phrase « Maya lit un livre » devient cinq tokens. Le lot utilise les quatre premiers comme entrées et les quatre derniers comme cibles. Si le modèle donne 0,25 à la bonne cible, la perte de cette position vaut −log(0,25) ≈ 1,386.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
« Maya lit un livre » → 5 tokens : [Maya][ lit][ un][ liv][re] = [7412,611,145,2380,91]

entrée  = [7412,  611,  145, 2380]     (4 positions)
cible   = [ 611,  145, 2380,   91]     (décalage gauche de 1)

position 3 : le modèle doit prédire le token 2380 (« liv »)
  p(2380) = 0,25  →  perte = −log(0,25) = 1,386   ✅ finie, exploitable
  si p(2380) = 0,50  →  perte = 0,693             ✅ deux fois moins pénalisée
  si p(2380) = 0,01  →  perte = 4,605             ❌ le modèle est très surpris

LOT : séquence A = 4 tokens, séquence B = 9 tokens → T = 9, 5 positions padées
  perte moyenne SANS masque = somme / 18 positions   ❌ dilue avec du vide
  perte moyenne AVEC masque = somme / 13 positions   ✅ seules les cibles réelles

CONTRÔLE DE FORME : entrée (B=2, T=9) → logits (2, 9, V) → cibles (2, 9).
Un décalage de 2 laisserait la dernière position sans cible : (2, 8) ≠ (2, 9) → refus.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Où une décision de pipeline se paie plus tard

| Étape | Décision de conception | Ce qui casse si on la rate |
|---|---|---|
| Filtrage | Déduplication + provenance | Un document répété 3 000 fois est appris par cœur et fuit |
| Tokenisation | Vocabulaire et frontières | « livre » coupé en 2 tokens : coût et perte recalés sans prévenir |
| Lots | Longueur T, padding, masque | Le padding entre dans la perte moyenne et fausse la courbe |
| Évaluation | Jeu strictement séparé | Contamination : le score mesure la mémoire, pas la capacité |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/pretraining-pipeline.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Plus de données, c’est toujours mieux : on filtrera à la fin. »

Le filtrage est en tête du schéma pour une raison : une fois les 3 000 copies apprises, elles sont réparties dans tous les paramètres. Aucune étape ultérieure ne les retire — le post-entraînement ne fait que masquer le comportement.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « Une perte moyenne qui baisse prouve que le modèle progresse. »

Pas si le padding est compté : diviser par 18 au lieu de 13 fait baisser la moyenne sans qu’aucune prédiction ne s’améliore. Toujours vérifier le dénominateur avant de lire la courbe.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Un pipeline pédagogique omet le stockage distribué, la sécurité, les politiques de données et de nombreux contrôles de qualité indispensables en production.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: Les logits donnent un score par token possible. La softmax produit des probabilités; la perte pénalise la faible probabilité de la cible. Les gradients répartissent la correction entre les paramètres. La pré-formation produit un modèle de base. L’instruction tuning et l’alignement modifient ensuite son comportement. Un jeu d’évaluation séparé mesure les capacités sans contaminer l’entraînement. -->

---

# Synthèse

- Collecter sans tout accepter
- Tokeniser
- Construire entrées et cibles
- Former des lots
- Perte et mise à jour
- Modèle de base et étapes suivantes

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
