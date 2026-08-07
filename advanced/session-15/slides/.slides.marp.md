---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Chunking, causalité et préfill parallèle

Réconcilier état récurrent et parallélisme GPU par calcul en blocs causaux.

**Applied AI · advanced · Session 15**

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Distinguer préfill et décodage.
- Tracer l’état entre chunks.
- Expliquer le triangle causal.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
PROMPT : 8 tokens, chunks de 4          PRÉFILL (parallèle)
┌──────── CHUNK 1 : t1..t4 ────────┐   ┌──────── CHUNK 2 : t5..t8 ────────┐
│  M = tril(Q Kᵀ)   4×4            │   │  M = tril(Q Kᵀ)   4×4            │
│    ┌1 . . .┐   « . » = masqué    │   │    ┌1 . . .┐                     │
│    │. 1 . .│     (futur)         │   │    │. 1 . .│                     │
│    │1 . 1 .│                     │   │    │1 . 1 .│                     │
│    └. 1 . 1┘                     │   │    └. 1 . 1┘                     │
│  O = M·V + K·S₀                  │   │  O = M·V + K·S₄                  │
└───────────────┬──────────────────┘   └───────────────┬──────────────────┘
   S₀ = 0 ──────┤                            S₄ ───────┤
                ▼  S₄ = S₀ + K₁ᵀV₁                     ▼  S₈ = S₄ + K₂ᵀV₂
          S₄ = [[3,4],          ───SÉQUENTIEL───▶ S₈ = [[4,5],
                [5,5]]           (1 seule passe)        [7,7]]

DÉCODAGE : 1 token → M est 1×1, il ne reste que O = q ᵀS  (aucun triangle)
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Préfill et décodage

Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme.

<!-- Notes formateur: Faire chronométrer mentalement les deux phases : « combien de tokens en parallèle au préfill ? combien au décodage ? ». Tant que cette asymétrie n’est pas dite par un apprenant, le reste de la séance sonne comme une optimisation gratuite. -->

---

# Contrôle — Préfill et décodage

> Le préfill des 8 tokens construit un triangle 4×4 par chunk. Au décodage du token 9, quelle est la taille de ce triangle, et quelle partie du calcul disparaît complètement ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Récurrence naïve

Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU.

<!-- Notes formateur: Demander à quelqu’un d’exécuter les 8 mises à jour à voix haute, une par une. La lenteur ressentie fait le travail pédagogique mieux qu’un graphique de débit. -->

---

# Contrôle — Récurrence naïve

> La récurrence exige S₈ après S₄. Pourquoi ne peut-on pas lancer les 8 mises à jour en parallèle, et pourquoi le GPU est-il malgré tout sous-utilisé si on les fait strictement une par une ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Découper en chunks

Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant.

<!-- Notes formateur: Découper le tableau physiquement en deux zones et interdire à la moitié droite de regarder la gauche autrement que par un post-it « S₄ ». Cette contrainte spatiale est ce que le code fait vraiment. -->

---

# Contrôle — Découper en chunks

> Passer de C=4 à C=2 sur ces 8 tokens : combien d’états intermédiaires faut-il transmettre, et les sorties o₅..o₈ changent-elles de valeur ? Justifiez avec les chiffres de la trace.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Triangle causal

Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte.

<!-- Notes formateur: Effacer un zéro du triangle et faire chercher le bug par le groupe. La bonne réponse attendue n’est pas « le nombre est faux » mais « le token 5 a lu le futur, et l’entraînement s’en félicitera ». -->

---

# Contrôle — Triangle causal

> Dans le masque du chunk 1, l’entrée (ligne 3, colonne 4) vaut 0 alors que k₃·k₄ = 0 aussi. Ces deux zéros ont-ils la même cause ? Que se passerait-il si k₃·k₄ valait 1 ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. État entrant et sortant

Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité.

<!-- Notes formateur: Faire écrire S₄ sur un papier, retourner le tableau du chunk 1, puis demander de calculer o₅. Ce qu’ils réclameront spontanément est exactement l’information que l’état doit transporter. -->

---

# Contrôle — État entrant et sortant

> Le chunk 2 reçoit S₄ = [[3,4],[5,5]] et rien d’autre du passé. Reconstituez o₅ = [3,5] en séparant le terme entrant du terme local, puis dites ce que le chunk 2 ne peut plus savoir sur v₁ et v₃.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Taille du chunk

Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel.

<!-- Notes formateur: Faire calculer C² pour C = 16, 64, 128 et comparer à un budget SRAM annoncé. Terminer sur « il n’y a pas de bon C, il y a un bon C pour ce GPU » — c’est la seule conclusion honnête. -->

---

# Contrôle — Taille du chunk

> Vous doublez C de 64 à 128 sur un GPU dont la SRAM est déjà pleine. Le triangle temporaire est en C² : par quel facteur augmente-t-il, et pourquoi le débit peut-il baisser alors qu’il y a moins de transitions ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Pour 8 tokens en chunks de 4, le premier calcule un triangle 4×4 puis transmet S₄. Le second reçoit S₄, calcule son triangle local et produit S₈. Aucun token du premier bloc ne peut lire le second.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
8 tokens, d=2, chunk C=4, q_t = k_t, S₀ = [[0,0],[0,0]]
  chunk 1 : k=[1,0],[0,1],[1,0],[0,1]   v=[2,3],[5,1],[1,1],[0,4]
  chunk 2 : k=[1,0],[0,1],[1,0],[0,1]   v=[0,1],[2,2],[1,0],[0,0]

── CHUNK 1 ───────────────────────────────────────────────────────
  Q Kᵀ masqué en triangle inférieur (i lit j ≤ i) :
      ┌1 0 0 0┐
      │0 1 0 0│      les zéros au-dessus de la diagonale
      │1 0 1 0│      sont la causalité, pas une valeur nulle
      └0 1 0 1┘
  O = M·V + K·S₀ ,  S₀=0 :
    o₁=[2,3]  o₂=[5,1]  o₃=v₁+v₃=[3,4]  o₄=v₂+v₄=[5,5]
  état sortant  S₄ = K₁ᵀV₁ = [[3,4],[5,5]]

── CHUNK 2 (reçoit S₄, ne voit jamais v₁..v₄ individuellement) ────
  terme inter-chunk : q₅ᵀS₄ = [3,4]   ;  q₆ᵀS₄ = [5,5]
    o₅ = [3,4] + v₅        = [3,4]+[0,1] = [3,5]
    o₆ = [5,5] + v₆        = [5,5]+[2,2] = [7,7]
    o₇ = [3,4] + v₅+v₇     = [3,4]+[1,1] = [4,5]
    o₈ = [5,5] + v₆+v₈     = [5,5]+[2,2] = [7,7]
  S₈ = S₄ + K₂ᵀV₂ = [[3+1,4+1],[5+2,5+2]] = [[4,5],[7,7]]
  ✅ o₅..o₈ sont EXACTEMENT ceux de la récurrence token par token

── ❌ ERREUR 1 : oublier le terme d’état entrant ──────────────────
  o₅ = v₅ = [0,1]  au lieu de [3,5] : le chunk 2 a perdu tout le prompt

── ❌ ERREUR 2 : masque plein au lieu du triangle ─────────────────
  o₅ inclurait v₇ : [3,4]+[0,1]+[1,0] = [4,5] ≠ [3,5]
  le token 5 lit le token 7 → fuite du futur, invisible en préfill,
  impossible à reproduire en décodage : la perplexité chute « trop bien »

CONTRÔLE DE FORME : K(4×2)·Kᵀ(2×4) → M(4×4) ; M(4×4)·V(4×2) → O(4×2) ;
K(4×2)·S(2×2) → (4×2). Mémoire temporaire du triangle = C² = 16, pas 4.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Choisir C : le même calcul, deux régimes matériels

| Critère (8 tokens) | Petit chunk, C=1 | Grand chunk, C=8 |
|---|---|---|
| Transitions d’état séquentielles | 8 (aucun parallélisme) | 1 (un seul passage d’état) |
| Triangle temporaire en mémoire | C² = 1 par chunk | C² = 64 par chunk |
| Forme des matmuls envoyées au GPU | vecteur × matrice, unités inactives | matrice × matrice, unités saturées |
| Régime où c’est le bon choix | décodage : 1 token à la fois | préfill : prompt entier disponible |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/chunk-gate-memory.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Le chunking est une approximation : on gagne de la vitesse en perdant un peu de précision. »

La trace le contredit chiffre pour chiffre : o₅..o₈ valent [3,5],[7,7],[4,5],[7,7] avec chunks comme sans. C’est une réorganisation algébrique exacte. Ce qui change est le coût mémoire (C²) et le nombre de transitions, jamais le résultat.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « Un chunk plus grand est toujours plus rapide, puisqu’il y a moins d’étapes séquentielles. »

Le triangle temporaire croît en C² : de C=64 à C=128, il est multiplié par 4. Dès qu’il déborde de la SRAM, le débit s’effondre malgré la réduction du nombre de transitions. L’optimum est matériel, pas mathématique.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Le chunking améliore l’exécution; il ne change pas automatiquement la capacité informationnelle de l’état.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 10.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité. Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel. -->

---

# Synthèse

- Préfill et décodage
- Récurrence naïve
- Découper en chunks
- Triangle causal
- État entrant et sortant
- Taille du chunk

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
