---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Cache KV, mémoire récurrente, MLA et bas rang

Comparer trois budgets mémoire et distinguer compression par token, état fixe et factorisation bas rang.

**Applied AI · advanced · Session 18**

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Calculer la croissance d’un cache KV.
- Comparer MLA et état fixe.
- Distinguer bas rang architectural et LoRA.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
TOKEN t : h_t (d_model = 4096)
      │
      ▼
┌──────────────────┐
│  W_DKV : d → c   │  compression latente (c = 512)
└────────┬─────────┘
         ▼
      c_t  (512 valeurs)   ◀── SEULE CHOSE MISE EN CACHE
         │
   ┌─────┴─────┐
   ▼           ▼
┌───────┐  ┌───────┐
│ W_UK  │  │ W_UV  │  reconstruction c → têtes
└───┬───┘  └───┬───┘
    ▼          ▼
   K_t        V_t  ──▶ attention exacte sur t tokens
───────────────────────────────────────────────────────
CACHE  = t × couches × c × 2 o     ← TOUJOURS LINÉAIRE EN t
ÉTAT S = couches × d_k × d_v × 2 o ← constant, ne voit pas t
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Cache KV standard

Chaque token passé conserve clés et valeurs par couche. La récupération est fidèle aux représentations stockées, mais la mémoire croît avec la séquence.

`bytes≈tokens×layers×2×heads×d_head×bytes/value`

<!-- Notes formateur: Faire poser le calcul au tableau facteur par facteur, sans calculatrice, jusqu’à 128 Kio/token. Puis demander de doubler d_head à voix haute : le réflexe « quel facteur bouge » est l’objectif de la diapositive. -->

---

# Contrôle — Cache KV standard

> Avec couches=32, têtes_KV=8, d_head=128 et BF16, le cache vaut 128 Kio par token. Recalculez ce 131 072 facteur par facteur, puis dites lequel disparaît si l’on passe en INT8.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. État récurrent fixe

Un état matriciel résume le passé dans une taille indépendante du nombre de tokens. Il paie cette stabilité par compression et interférence.

<!-- Notes formateur: Demander avant tout commentaire : « à 524 288 tokens, combien pèse l’état ? » La réponse « toujours 1 Mio » doit venir de la salle, pas de l’instructeur — c’est ce qui rend le compromis crédible ensuite. -->

---

# Contrôle — État récurrent fixe

> L’état fixe de 1 Mio ne bouge pas entre 4 096 et 524 288 tokens. Quelle quantité, elle, se dégrade sur cet intervalle, et à quel moment le remarqueriez-vous dans une sortie ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. MLA

Multi-head Latent Attention compresse les informations K/V de chaque token dans une représentation latente, puis reconstruit les projections utiles. Le cache reste par token, mais plus étroit.

<!-- Notes formateur: Faire tracer la flèche du schéma au feutre : qu’est-ce qui est stocké, qu’est-ce qui est recalculé ? Tant que la salle n’a pas désigné c_t seul, ne pas avancer. -->

---

# Contrôle — MLA

> MLA met en cache c_t (512 valeurs) et reconstruit K_t et V_t via W_UK et W_UV. Quel coût déplace-t-on de la mémoire vers le calcul, et à quel pas — préfill ou décodage ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Factorisation bas rang

Une grande projection peut être factorisée via un goulot d’étranglement r. Le coût diminue si r est bien inférieur aux dimensions originales.

`W≈AB, A∈R^{d×r}, B∈R^{r×m}`

<!-- Notes formateur: Donner r = 2048 sans le commenter et laisser le groupe découvrir le zéro gain. L’échec calculé vaut mieux que la règle énoncée ; ensuite seulement, faire dériver le seuil. -->

---

# Contrôle — Factorisation bas rang

> Pour W ∈ R^{4096×4096}, r=512 divise les paramètres par 4 mais r=2048 n’économise rien. Retrouvez le seuil r = d·m/(d+m) et expliquez pourquoi il vaut exactement 2048 ici.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. MLA n’est pas mémoire fixe

MLA compresse chaque entrée du cache; il ne fusionne pas nécessairement tous les tokens dans un seul état. La longueur continue donc de compter.

<!-- Notes formateur: Provoquer explicitement l’erreur : demander un vote à main levée sur « MLA est-il à mémoire fixe ? » avant de montrer les 4 Gio → 16 Gio. Le vote rend la correction mémorable. -->

---

# Contrôle — MLA n’est pas mémoire fixe

> Passer de 131 072 à 524 288 tokens ramène MLA à 16 Gio, soit le budget du cache standard de départ. Quel type de gain la compression par token offre-t-elle donc — constant ou asymptotique ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Bas rang n’est pas LoRA

LoRA ajoute des matrices bas rang entraînables pour adapter des poids souvent gelés. Une factorisation architecturale fait partie du chemin normal du modèle.

<!-- Notes formateur: Écrire W ≈ AB une seule fois au tableau et faire annoter deux colonnes : « entraîné depuis zéro / greffé sur gelé », « inamovible / fusionnable ». La même algèbre, deux colonnes : c’est tout le message. -->

---

# Contrôle — Bas rang n’est pas LoRA

> W_DKV et W_UK sont dans le chemin avant du modèle et entraînés avec lui ; une adaptation LoRA ajoute A et B à côté de poids gelés. Sur les deux, laquelle peut être retirée après coup sans casser le modèle ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Avec 32 couches, 8 têtes KV, d_head=128, BF16 et 4 096 tokens, le cache brut simplifié vaut 4 096×32×2×8×128×2 octets = 536 870 912 octets = 512 Mio (0,5 Gio). Diviser la largeur latente par quatre réduit le terme par token, pas sa croissance linéaire.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
CONFIG : couches=32, têtes_KV=8, d_head=128, BF16 (2 o/valeur)

bytes ≈ tokens × couches × 2 × têtes × d_head × 2

par token = 32 × 2 × 8 × 128 × 2 = 131 072 o = 128 Kio/token

t = 4 096    → 4 096 × 131 072 = 536 870 912 o = 512 Mio  ✅
t = 131 072  → 131 072 × 131 072 = 17 179 869 184 o = 16 Gio ✅
               (×32 tokens ⇒ ×32 mémoire : strictement linéaire)

MLA, largeur latente ÷ 4 → 32 Kio/token
t = 131 072  → 4 Gio        ✅ 4× moins… mais toujours linéaire
t = 524 288  → 16 Gio       ❌ le gain constant est ravalé par ×4 tokens

ÉTAT FIXE (d_k=d_v=128) : 32 × 128 × 128 × 2 = 1 Mio
t = 4 096 → 1 Mio ; t = 524 288 → 1 Mio   ← indépendant de t

BAS RANG : W (4096×4096) = 16 777 216 param.
  r = 512  → 2 × 4096 × 512  =  4 194 304   ✅ ÷4
  r = 2048 → 2 × 4096 × 2048 = 16 777 216   ❌ zéro gain (seuil r = d·m/(d+m))

CONTRÔLE D’UNITÉS : 512 Mio ≠ 512 Mo. 1 Gio = 1 024 Mio = 2³⁰ o.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Trois budgets mémoire à 131 072 tokens (32 couches, BF16)

| Mécanisme | Mémoire à 131 072 tokens | Ce que l’on paie |
|---|---|---|
| Cache KV standard | 16 Gio, croissance O(n) | rien en fidélité : rappel exact |
| MLA (c ÷ 4) | 4 Gio, croissance O(n) | reconstruction K/V à chaque lecture |
| État récurrent fixe | 1 Mio, constant | compression et interférence entre tokens |
| Bas rang r=512 sur W | n’affecte pas le cache | capacité de la projection plafonnée à r |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/cache-mla-comparison.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « MLA transforme le cache en mémoire de taille fixe. »

MLA compresse chaque entrée du cache, il ne fusionne pas les tokens. Le cache reste une entrée par token : 4 Gio à 131 072 tokens, 16 Gio à 524 288. Seul un état récurrent (1 Mio ici) est réellement indépendant de la longueur.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « La factorisation bas rang du modèle, c’est du LoRA intégré. »

Même algèbre (W ≈ AB), rôles opposés. Ici A et B sont le chemin normal du modèle, entraînés depuis zéro et jamais retirables. LoRA ajoute un delta bas rang entraînable à côté de poids gelés, pour adapter après coup et se fusionner ou se désactiver à volonté.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Les formules simplifiées omettent alignement, quantification, buffers et détails de partage. Elles servent à comparer des tendances, pas à promettre une empreinte réelle.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix de type Kimi K3 rapportés par la source.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 13.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: MLA compresse chaque entrée du cache; il ne fusionne pas nécessairement tous les tokens dans un seul état. La longueur continue donc de compter. LoRA ajoute des matrices bas rang entraînables pour adapter des poids souvent gelés. Une factorisation architecturale fait partie du chemin normal du modèle. -->

---

# Synthèse

- Cache KV standard
- État récurrent fixe
- MLA
- Factorisation bas rang
- MLA n’est pas mémoire fixe
- Bas rang n’est pas LoRA

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
