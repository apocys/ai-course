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

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Calculer une décroissance.
- Interpréter une porte d’écriture.
- Comparer au principe des modèles d’état.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
état hérité   S_{t−1} = [[2,3],
                            [5,1]]
      │
      ▼
┌──────────────────────────┐   α_t = 0,8   ① DÉCROISSANCE
│  S′ = α_t · S_{t−1}      │   (porte, dépend du token)
└──────────────────────────┘
      │   S′ = [[1,6 ; 2,4],
      ▼         [4,0 ; 0,8]]
┌──────────────────────────┐   v̂ = S′ᵀk = [1,6 ; 2,4]
│  ② LIRE / COMPARER       │   e  = v − v̂ = [7,4 ; 6,6]
└──────────────────────────┘   (k=[1,0], v=[9,9])
      │
      ▼
┌──────────────────────────┐   β_t = 0,5   ③ PORTE D’ÉCRITURE
│  S_t = S′ + β_t k eᵀ     │   0 → ignorer, 1 → corriger à fond
└──────────────────────────┘
      │
      ▼   S_t = [[5,3 ; 5,7],
              [4,0 ; 0,8]]     demi-vie à α=0,8 ≈ 3,1 tokens
DEUX PORTES INDÉPENDANTES : α = ce que je garde, β = ce que j’inscris
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Pourquoi oublier

Sans décroissance, des associations anciennes occupent durablement la capacité et peuvent contaminer le présent. Oublier peut être une fonction, pas un défaut.

<!-- Notes formateur: Ne pas présenter l’oubli comme une contrainte technique. Demander d’abord un exemple vécu où se souvenir de tout serait nuisible (un changement d’adresse, une correction dans un mail). Le mécanisme se justifie ensuite tout seul. -->

---

# Contrôle — Pourquoi oublier

> Un document change de sujet au token 500 mais la mémoire garde les associations des 500 premiers. Décrivez une erreur de génération concrète que cela produit, puis dites quel mécanisme de la séance la corrige.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Porte de décroissance

Un coefficient α_t entre 0 et 1 réduit l’état avant la nouvelle écriture. Près de 1 conserve; près de 0 efface rapidement.

`S_t=α_t S_{t−1}+update_t`

<!-- Notes formateur: Faire calculer 0,8ⁿ à la calculatrice jusqu’à passer sous 0,1, puis introduire la demi-vie comme raccourci. L’ordre inverse — formule d’abord — ne laisse aucune trace mémorielle. -->

---

# Contrôle — Porte de décroissance

> Avec α = 0,8, une trace vaut 0,64 après deux pas. Combien de tokens pour qu’elle passe sous 0,1, et comment retrouvez-vous la demi-vie 3,1 à partir de α seul ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Porte d’écriture

β_t règle l’intensité de la correction delta. Le modèle peut ignorer une observation redondante ou inscrire fortement un changement important.

<!-- Notes formateur: Poser β=0 et β=1 sur un même exemple et faire chercher un token réel du corpus pour chacun. Tant que β reste un nombre abstrait, la « porte » n’est qu’un mot. -->

---

# Contrôle — Porte d’écriture

> Sur l’état décru S′ = [[1,6 ; 2,4],[4 ; 0,8]] avec e = [7,4 ; 6,6], donnez S pour β=0 puis β=1. Quel token du texte justifierait chacun de ces deux réglages ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Stabilité

Normalisation des clés, bornage des portes et ordre des opérations influencent la stabilité numérique. Les détails sont architecturaux, pas décoratifs.

<!-- Notes formateur: Écrire les deux ordres d’opérations au tableau sans dire lequel est le bon, faire calculer les deux, puis révéler l’écart 5,30 contre 4,40. C’est le moment où « détail d’implémentation » cesse d’être une excuse. -->

---

# Contrôle — Stabilité

> Comparez les cas B et D de la trace : [[5,30 ; 5,70]] contre [[4,40 ; 4,80]]. Un seul détail change — lequel ? Pourquoi un rapport qui écrit « S = αS + βk eᵀ » sans préciser l’ordre est-il irreproductible ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Capacité effective

La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ».

<!-- Notes formateur: Faire traduire un argument marketing de contexte long en demi-vie estimée. Exercice court, effet durable : ils ne reliront plus jamais une annonce de « contexte » de la même façon. -->

---

# Contrôle — Capacité effective

> La taille de S reste 2×2 dans toute la trace. Qu’est-ce qui a changé entre α=0,99 et α=0,80 si ce n’est pas la capacité physique ? Reformulez « contexte de 1 M de tokens » en une phrase avec une demi-vie.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Lien avec Mamba

Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative.

<!-- Notes formateur: Sur Mamba, résister à la tentation d’unifier. Demander explicitement « qu’est-ce que l’un fait que l’autre ne fait pas ? » et accepter un « je ne sais pas » collectif plutôt qu’une analogie fausse qu’ils répéteront. -->

---

# Contrôle — Lien avec Mamba

> Mamba et Gated DeltaNet ont tous deux un état récurrent et des contrôles dépendants de l’entrée. Nommez une chose que fait le pas B (v̂ = S′ᵀk, e = v − v̂) et que « état récurrent + porte » ne suffit pas à décrire.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Avec α=0,8, une trace de valeur 1 devient 0,8 puis 0,64 sans nouvelle écriture. Une correction β=0,5 n’ajoute ensuite que la moitié de l’erreur observée.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
S₀ = [[2,3],[5,1]]   (état hérité des séances 13-14)

── A. Décroissance seule, α = 0,8, aucune écriture ────────────────
  t+1 : S = 0,8·S₀        = [[1,60 ; 2,40],[4,00 ; 0,80]]
  t+2 : S = 0,8·S        = [[1,28 ; 1,92],[3,20 ; 0,64]]
  la trace de valeur 1 suit 1 → 0,80 → 0,64 → 0,512 …
  demi-vie : ln(0,5)/ln(0,8) = 3,106 → ≈ 3,1 tokens   ✅ borne mesurable

── B. Décroissance PUIS correction, α=0,8 β=0,5, k=[1,0] v=[9,9] ──
  S′  = [[1,60 ; 2,40],[4,00 ; 0,80]]
  v̂   = S′ᵀk = [1,60 ; 2,40]
  e   = [9−1,60 ; 9−2,40] = [7,40 ; 6,60]
  β k eᵀ = [[3,70 ; 3,30],[0 ; 0]]
  S₁  = [[5,30 ; 5,70],[4,00 ; 0,80]]
  lecture q=[1,0] → [5,30 ; 5,70]   ❌ pas [9,9]
  erreur résiduelle = [3,70 ; 3,30] = exactement (1−β)·e   ✅ prévisible
  ligne 2 : jamais écrite, mais décrue de 0,8 → l’oubli, lui, est GLOBAL

── C. ❌ Porte non bornée, α = 1,05 ────────────────────────────────
  1,05⁴⁰ ≈ 7,0   ;   1,05¹⁰⁰ ≈ 131,5
  sans écriture, l’état diverge : le bornage de α dans [0,1] n’est pas
  cosmétique, c’est ce qui rend la récurrence stable sur 100 000 tokens

── D. ❌ Ordre inversé : corriger PUIS décroître ───────────────────
  S = 0,8·([[2,3],[5,1]] + 0,5·k(v−S₀ᵀk)ᵀ) = 0,8·[[5,5 ; 6,0],[5,1]]
    = [[4,40 ; 4,80],[4,00 ; 0,80]]  ≠  [[5,30 ; 5,70],[4,00 ; 0,80]]
  la correction fraîche subit un oubli qu’elle n’a pas vécu : même
  formule, autre modèle. L’ordre est une décision d’architecture.

CONTRÔLE D’UNITÉS : α et β sont des scalaires SANS unité ; e est dans
l’unité de v ; α·S et βk eᵀ sont donc homogènes à S. Un α négatif ferait
osciller le signe de la mémoire — d’où la borne, pas seulement |α|≤1.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Régimes de la porte de décroissance et durée utile de la mémoire

| α_t | Demi-vie (tokens) | Comportement et risque |
|---|---|---|
| 0,99 | ≈ 69 | quasi-rétention : interférence accumulée, saturation |
| 0,80 | ≈ 3,1 | oubli rapide : bon pour un contexte local, perd le début |
| 0,50 | 1,0 | mémoire de travail : ne retient guère plus que le token précédent |
| 1,05 | aucune (divergence) | ×7 en 40 tokens, ×131 en 100 : NaN quasi assuré |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/chunk-gate-memory.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Oublier fait perdre de l’information, donc il faut garder α le plus près possible de 1. »

À α=0,99 la demi-vie est ≈ 69 tokens : les vieilles associations restent et se superposent aux nouvelles — c’est exactement l’interférence de la séance 13. La décroissance libère de la capacité ; elle ne détruit pas une mémoire par ailleurs infinie.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « Gated DeltaNet, c’est Mamba avec un autre nom. »

Le parallèle est conceptuel : état récurrent + contrôles dépendants de l’entrée. Mais l’étape v̂ = S′ᵀk puis e = v − v̂ suppose une lecture associative de l’état, ce que « modèle d’état » ne dit pas. Même famille de motivations, équations distinctes.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Le parallèle avec Mamba est conceptuel. Il ne faut pas conclure que Gated DeltaNet et Mamba sont interchangeables.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 11.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: La taille physique de S est fixe, mais la durée utile dépend de l’oubli et de la séparation des clés. Une demi-vie décrit mieux la mémoire qu’un slogan « contexte infini ». Les deux familles maintiennent un état récurrent et utilisent des contrôles dépendants de l’entrée. Elles ne partagent pas nécessairement la même équation ni la même interprétation associative. -->

---

# Synthèse

- Pourquoi oublier
- Porte de décroissance
- Porte d’écriture
- Stabilité
- Capacité effective
- Lien avec Mamba

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
