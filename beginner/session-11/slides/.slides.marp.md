---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Comment un modèle apprend à partir d’exemples

Suivre une boucle d’apprentissage complète sans calcul avancé : exemple, prédiction, erreur, petit ajustement, répétition.

**Applied AI · beginner · Session 11**

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Distinguer l’entraînement de l’utilisation d’un modèle.
- Expliquer le rôle des exemples, de l’erreur et des paramètres.
- Exécuter une mise à jour numérique simple.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
UN EXEMPLE                        LE MODÈLE
 entrée x = 2                      poids w = 0,4
 cible  y = 1
      │                                 │
      └────────────────┬────────────────┘
                       ▼
               ┌────────────────┐
               │  prédiction    │   p = w × x = 0,8
               └───────┬────────┘
                       ▼
               ┌────────────────┐
               │  erreur        │   e = y − p = 0,2
               └───────┬────────┘
                       ▼
               ┌────────────────┐
               │  mise à jour   │   w ← w + 0,1 × e = 0,42
               └───────┬────────┘
                       │
      ┌────────────────┘  répéter sur des millions d’exemples
      ▼
 ENTRAÎNEMENT : w change   │   CONVERSATION : w est figé, seul le contexte varie
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Un exemple et une cible

Un exemple montre une entrée et la réponse attendue. Pour « le ciel est… », la cible peut être « bleu ». La cible ne donne pas une règle magique : elle fournit un signal de comparaison.

<!-- Notes formateur: Faire écrire au tableau, côte à côte, « ce que je donne » et « ce que j’attends » pour trois exemples proposés par la salle. Ne pas commenter la qualité : l’objectif est qu’ils voient que la cible est une donnée, pas une instruction. -->

---

# Contrôle — Un exemple et une cible

> La cible de « le ciel est… » est « bleu ». Proposez un deuxième exemple dont la cible serait différente, et dites ce que la comparaison des deux apprend au modèle qu’un seul exemple n’apprend pas.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. La prédiction

Le modèle utilise ses paramètres actuels pour proposer une réponse. Au début, sa prédiction peut être mauvaise parce que ses réglages ne capturent pas encore le motif.

<!-- Notes formateur: Faire calculer 0,4 × 2 avant d’annoncer le résultat, puis demander à main levée si 0,8 est « faux ». Récolter les hésitations : elles montrent qu’une prédiction imparfaite n’est pas une panne. -->

---

# Contrôle — La prédiction

> Avec w = 0,4 et x = 2, la prédiction vaut 0,8. Quelle valeur de w donnerait exactement la cible 1, et comment la trouvez-vous sans faire tourner la boucle ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Mesurer l’erreur

Une fonction de perte transforme l’écart entre prédiction et cible en un nombre. Une perte plus petite signifie ici une meilleure prédiction, pas une garantie de vérité générale.

`error = target − prediction`

<!-- Notes formateur: Demander le signe de l’erreur avant sa valeur. Faire tester une prédiction supérieure à la cible (1,3) pour que le signe négatif apparaisse en salle plutôt que dans la diapositive. -->

---

# Contrôle — Mesurer l’erreur

> Ici e = 1 − 0,8 = 0,20. Que vaudrait e si la prédiction était 1,3 ? Donnez le signe et dites dans quel sens le poids doit alors bouger.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Ajuster un paramètre

Un paramètre est un réglage numérique appris. Nous le déplaçons légèrement dans une direction qui réduit l’erreur. Le pas doit rester assez petit pour apprendre sans dépasser la bonne zone.

`new weight = old weight + learning rate × error`

<!-- Notes formateur: Faire jouer la mise à jour trois fois à la main avec un taux de 0,1, puis relancer avec 3. Le contraste 0,42 / 1,00 doit être vécu au tableau ; ne pas donner la conclusion à l’avance. -->

---

# Contrôle — Ajuster un paramètre

> Avec un taux de 0,1, w passe de 0,4 à 0,42. Refaites le calcul avec un taux de 3, puis la nouvelle prédiction. Le modèle s’est-il amélioré ou aggravé ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Répéter sur beaucoup d’exemples

Un seul exemple ne suffit pas. La pré-formation répète la boucle sur d’immenses collections, avec des lots variés, afin que les paramètres capturent des régularités réutilisables.

<!-- Notes formateur: Demander combien de pas il faudrait pour atteindre w = 0,5 avec un taux de 0,001. Laisser l’ordre de grandeur les surprendre : c’est la meilleure introduction à l’échelle des corpus de pré-formation. -->

---

# Contrôle — Répéter sur beaucoup d’exemples

> Après la mise à jour, w = 0,42. Un deuxième exemple donne x = 1 et cible 0,5. Calculez la prédiction et l’erreur : pourquoi un poids ajusté sur le premier exemple ne suffit-il pas ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Entraînement ≠ conversation

Pendant une conversation, le modèle applique les paramètres déjà appris. Le contexte du chat influence la réponse courante, mais ne réécrit normalement pas les poids du modèle.

<!-- Notes formateur: Faire l’expérience en direct : corriger l’assistant dans un chat, puis rouvrir une conversation vierge et reposer la même question. La rechute observée règle le débat mieux qu’une explication. -->

---

# Contrôle — Entraînement ≠ conversation

> Vous corrigez le modèle dans le chat et sa réponse suivante s’améliore. Le poids 0,42 a-t-il changé ? Si non, où vit la correction, et que se passe-t-il quand vous ouvrez une nouvelle conversation ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Avec poids 0,4, entrée 2 et cible 1 : prédiction 0,8, erreur 0,2. Avec un taux de 0,1, le poids augmente légèrement. Le laboratoire montre que la nouvelle prédiction se rapproche de 1.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
Données : x = 2, cible y = 1. Départ : w = 0,4, taux = 0,1

pas 1  p = 0,4 × 2 = 0,8      e = 1 − 0,8 = 0,20
       w = 0,4 + 0,1 × 0,20 = 0,42
pas 2  p = 0,42 × 2 = 0,84    e = 1 − 0,84 = 0,16   ✅ l’erreur a baissé
       w = 0,42 + 0,1 × 0,16 = 0,436
pas 3  p = 0,872              e = 0,128             ✅ on converge vers w = 0,5

MÊME EXEMPLE, TAUX = 3 (pas trop grand)
pas 1  w = 0,4 + 3 × 0,20 = 1,00   p = 2,00   e = 1 − 2,00 = −1,00
pas 2  w = 1,00 + 3 × (−1,00) = −2,00   p = −4,00   e = 5,00
       ❌ l’erreur explose : le pas dépasse la bonne zone à chaque tour

CONTRÔLE D’UNITÉS : e a l’unité de la cible ; le terme taux × e s’ajoute à un
poids, donc « taux » est sans unité. Un taux de 0,1 déplace w de 2 % de x ici.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Choisir le taux d’apprentissage sur cet exemple

| Taux | w après un pas (départ 0,4) | Ce que l’on observe |
|---|---|---|
| 0,001 | 0,4002 | Progrès presque invisible : des milliers de pas nécessaires |
| 0,1 | 0,42 | Baisse régulière de l’erreur : régime sain |
| 1,0 | 0,60 | Saute au-delà de 0,5 puis revient : oscillation |
| 3,0 | 1,00 | Divergence : l’erreur grandit à chaque pas |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/training-step.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Le modèle mémorise la bonne réponse quand on la lui donne. »

La cible n’est jamais stockée : elle sert uniquement à produire le nombre e = 0,20, qui déplace w de 0,4 à 0,42. Aucune trace de « bleu » n’entre dans le modèle — seul un réglage bouge.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « Un pas plus grand fait apprendre plus vite. »

La trace le contredit : avec un taux de 3, w saute à 1,00 puis à −2,00 et l’erreur passe de 0,20 à 5,00. La vitesse utile s’arrête là où le pas dépasse la cible.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Cette boucle à un poids est une maquette pédagogique. Les vrais modèles ont de très nombreux paramètres, des gradients et des optimisateurs.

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

<!-- Notes formateur: Un seul exemple ne suffit pas. La pré-formation répète la boucle sur d’immenses collections, avec des lots variés, afin que les paramètres capturent des régularités réutilisables. Pendant une conversation, le modèle applique les paramètres déjà appris. Le contexte du chat influence la réponse courante, mais ne réécrit normalement pas les poids du modèle. -->

---

# Synthèse

- Un exemple et une cible
- La prédiction
- Mesurer l’erreur
- Ajuster un paramètre
- Répéter sur beaucoup d’exemples
- Entraînement ≠ conversation

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
