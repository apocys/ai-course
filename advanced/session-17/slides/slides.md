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

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Expliquer la décroissance par canal.
- Assembler la chaîne KDA conceptuelle.
- Classer les affirmations par force de preuve.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
MÉCANISME (vérifiable)                 │  STATUT DE PREUVE
                                       │
S_{t−1} = [[2,3],                      │
           [5,1]]                      │
      │                                │
      ▼                                │
┌───────────────────────────┐          │  ✅ algèbre vérifiable
│ ① DÉCROISSANCE PAR CANAL  │          │     par le lecteur
│   a = [0,9 ; 0,2]         │          │
│   S′ = diag(a)·S_{t−1}    │          │
└───────────────────────────┘          │
      │  S′ = [[1,80 ; 2,70],          │
      ▼        [1,00 ; 0,20]]          │
┌───────────────────────────┐          │  ✅ même règle qu’en 14
│ ② LIRE, COMPARER, CORRIGER│          │
│   S = S′ + β k (v − S′ᵀk)ᵀ│          │
└───────────────────────────┘          │
      │                                │
      ▼                                │
┌───────────────────────────┐          │  ❌ rapporté par la source
│ ③ EXÉCUTION CHUNKWISE     │          │     (comptes de couches,
│   assemblage « K3-style » │          │      ratios, performances)
└───────────────────────────┘          │
                                       │  ⚠ une affirmation plus
demi-vie canal 1 ≈ 6,6 tokens          │    précise exige une preuve
demi-vie canal 2 ≈ 0,43 token          │    plus précise
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Mécanisme établi

Une mémoire delta lit, compare et corrige. Une porte de décroissance contrôle l’héritage de l’état. Ces idées peuvent être étudiées indépendamment d’un produit nommé.

<!-- Notes formateur: Commencer la séance en écrivant le mécanisme au tableau SANS le nom du produit, et ne l’introduire qu’après le calcul. Si le nom vient d’abord, tout ce qui suit hérite de son prestige — c’est précisément le biais que la séance combat. -->

---

# Contrôle — Mécanisme établi

> Reprenez la règle delta de la séance 14 et la porte de la séance 16 sans jamais prononcer « Kimi ». Que reste-t-il d’enseignable, et pourquoi cette partie ne dépend-elle d’aucune source produit ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Décroissance par canal

Au lieu d’un seul α, un vecteur de portes peut conserver certaines dimensions et en oublier d’autres. Cela augmente la finesse mais aussi la complexité.

<!-- Notes formateur: Faire calculer les deux demi-vies (6,58 et 0,43) puis demander à quoi ressemblerait un vecteur de 128 portes. Le passage du jouet 2-canaux à l’échelle réelle doit être fait par eux, pas annoncé. -->

---

# Contrôle — Décroissance par canal

> Avec a = [0,9 ; 0,2], donnez les demi-vies des deux canaux (6,58 et 0,43) et le coût par token d’une porte vectorielle contre un α scalaire, pour d_k = 128. Le gain de finesse est-il gratuit ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Correction delta

La cible corrige ce que la mémoire prédit déjà pour la clé courante. La combinaison avec l’oubli évite accumulation brute et inertie totale.

<!-- Notes formateur: Faire réciter la chaîne lire-comparer-corriger de mémoire avant d’ajouter l’oubli. Si la séance 14 n’est pas solide, l’empilement KDA devient un mot magique plutôt qu’une composition. -->

---

# Contrôle — Correction delta

> À t+2, la correction β=1 sur k=[0,1] porte le canal 2 à exactement [4,4]. Deux pas plus tard il vaut 0,160. La correction a-t-elle échoué ? Distinguez « corriger » et « conserver » avec ces deux nombres.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Exécution chunkwise

Le calcul par blocs vise un préfill parallèle tout en transportant un état fixe entre blocs. C’est une stratégie d’implémentation, pas une preuve de qualité.

<!-- Notes formateur: Rappeler explicitement le résultat de la séance 15 : le chunking est exact, donc il n’ajoute aucune qualité. Faire dire par le groupe pourquoi « calcul chunkwise » dans une annonce n’est pas un argument de performance. -->

---

# Contrôle — Exécution chunkwise

> Le calcul chunkwise a été démontré exact à la séance 15 (o₅ = [3,5] avec ou sans chunks). Qu’est-ce que cette exactitude prouve — et ne prouve pas — sur la qualité d’un modèle qui l’utilise ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Rapporté par la source

Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ».

<!-- Notes formateur: Faire l’exercice à haute voix : chacun formule une phrase sur K3-style, le groupe vote « établi / rapporté / non évalué ». Corriger les formulations, pas les personnes. C’est un entraînement de langage, pas un test de connaissances. -->

---

# Contrôle — Rapporté par la source

> Le document fourni annonce un ratio de couches KDA/attention complète pour une architecture K3-style. Rédigez la phrase que vous emploieriez en réunion : elle doit transmettre l’information sans lui donner le statut de fait vérifié.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Habitude de preuve

Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise.

<!-- Notes formateur: Clore en appliquant l’étiquetage au cours lui-même : demander quelle affirmation de VOS diapositives est la plus faible en preuve. Un formateur qui accepte cette question enseigne mieux la discipline de preuve que dix diapositives sur le sujet. -->

---

# Contrôle — Habitude de preuve

> Classez ces trois énoncés : (a) diag(a)·S décroît la ligne i par a_i ; (b) tel produit utilise ce mécanisme ; (c) il bat la référence de X %. Pour chacun, quelle preuve exigeriez-vous avant de le répéter ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Pour une porte vectorielle [0,9;0,2], le premier canal conserve presque toute sa trace tandis que le second oublie rapidement. La même correction delta peut donc avoir des effets temporels différents par canal.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
S₀ = [[2,3],[5,1]]   ligne i = canal de clé i
porte VECTORIELLE a = [0,9 ; 0,2]  →  S ← diag(a)·S  (ligne i × a_i)

── A. Décroissance par canal, trois pas sans écriture ─────────────
  t+1 : [[1,800 ; 2,700],[1,000 ; 0,200]]
  t+2 : [[1,620 ; 2,430],[0,200 ; 0,040]]
  t+3 : [[1,458 ; 2,187],[0,040 ; 0,008]]
  demi-vie canal 1 : ln(0,5)/ln(0,9) = 6,58 tokens
  demi-vie canal 2 : ln(0,5)/ln(0,2) = 0,43 token
  → rapport ≈ 15× entre deux canaux du MÊME état   ✅ c’est tout l’intérêt

── B. Même correction delta, effets temporels différents ──────────
  à t+2, écriture sur le canal 2 : k=[0,1], v=[4,4], β=1
    v̂ = S′ᵀk = [0,200 ; 0,040]   ;  e = [3,800 ; 3,960]
    S  = [[1,620 ; 2,430],[4,000 ; 4,000]]   ✅ correction exacte
  deux pas plus tard, sans nouvelle écriture :
    canal 2 → 4 × 0,2² = 0,160   ❌ presque tout est déjà parti
    (la même écriture sur le canal 1 vaudrait 4 × 0,9² = 3,240)
  « corrigé » et « conservé » sont donc deux propriétés distinctes.

── C. Contrôle de forme ───────────────────────────────────────────
  a a d_k = 2 composantes, une par LIGNE de S. Une porte de longueur
  d_v mettrait diag(a) à droite et éteindrait des dimensions de valeur,
  pas des adresses : autre mécanisme, mêmes symboles.
  Coût : d_k portes par token au lieu de 1 scalaire.

── D. ÉTIQUETAGE DES AFFIRMATIONS (l’exercice de la séance) ────────
  « S ← diag(a)S + βk(v−S′ᵀk)ᵀ »          ✅ VÉRIFIABLE — refaites A et B
  « une porte vectorielle coûte d_k valeurs/token, pas 1 » ✅ VÉRIFIABLE
    — comptage direct
  « l’architecture K3-style empile N couches KDA pour 1 couche
    d’attention complète »                ❌ RAPPORTÉ PAR LA SOURCE
    — aucune publication primaire attachée à ce cours
  « KDA améliore la qualité en contexte long »  ❌ RÉSULTAT EXPÉRIMENTAL
    — exige protocole, jeux de test, ablations, intervalles

RÈGLE : ce qui est calculé ici est enseigné comme établi. Ce qui vient
du document fourni est enseigné comme « rapporté », avec l’étiquette.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Classer chaque affirmation de la séance par force de preuve

| Affirmation | Statut | Ce qu’il faudrait pour la valider |
|---|---|---|
| S ← diag(a)·S puis correction delta | Établi (algèbre) | refaire le calcul : 2 → 1,80 → 1,62 |
| Une porte par canal coûte d_k valeurs par token | Établi (comptage) | compter les sorties du réseau de portes |
| K3-style mêle couches KDA et attention complète dans un ratio donné | Rapporté par la source | une publication primaire identifiable, citée |
| KDA améliore la qualité en contexte long | Non évalué ici | protocole, jeux de test, ablations, variance |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/chunk-gate-memory.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Le cours décrit l’architecture de Kimi K3, donc c’est documenté. »

Le cours rapporte ce qu’un document fourni attribue à une architecture K3-style. Aucune publication primaire n’est attachée ici. Les demi-vies 6,58 et 0,43 sont vérifiables au crayon ; les comptes de couches et les ratios ne le sont pas. « Rapporté par la source » n’est pas une formule de prudence, c’est le statut réel.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « Une porte par canal est strictement meilleure qu’un α scalaire, sinon personne ne la mettrait dans un produit. »

Deux problèmes. Le coût est réel : d_k portes par token contre 1, plus des contraintes de bornage sur chaque canal. Et « c’est dans un produit » n’est pas une preuve comparative — il faudrait une ablation à budget égal, absente ici. Le mécanisme est enseignable ; sa supériorité ne l’est pas.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Les spécifications exactes de Kimi K3 ne sont pas revendiquées comme vérifiées dans cette leçon; elles exigent une publication primaire identifiable.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix de type Kimi K3 rapportés par la source.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 12.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: Le document fourni attribue cette combinaison à une architecture Kimi K3-style. Sans source primaire attachée, les comptes de couches, ratios et performances restent « rapportés par la source ». Séparer : équation générale vérifiable, choix d’implémentation rapporté, et résultat expérimental. Une affirmation plus précise exige une preuve plus précise. -->

---

# Synthèse

- Mécanisme établi
- Décroissance par canal
- Correction delta
- Exécution chunkwise
- Rapporté par la source
- Habitude de preuve

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
