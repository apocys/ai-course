---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Mixture-of-Experts : routage et capacité

Suivre scores de routeur, top-k, experts partagés/routés, capacité et communication.

**Applied AI · advanced · Session 19**

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Exécuter un routage top-k.
- Diagnostiquer une surcharge.
- Séparer paramètres totaux et actifs.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
           h_t (représentation du token t)
                      │
                      ▼
              ┌───────────────┐
              │    ROUTEUR    │  logits [2,1 ; 1,8 ; 0,2 ; …]
              └───────┬───────┘
                      ▼  softmax → [0,529 ; 0,392 ; 0,079]
              ┌───────────────┐
              │  TOP-k (k=2)  │  garde E1, E2
              └───────┬───────┘
        ┌─────────────┼─────────────┬──────────────┐
        ▼             ▼             ▼              ▼
   ┌────────┐   ┌────────┐    ┌────────┐    ┌──────────┐
   │ E1 C=5 │   │ E2 C=5 │    │ E3 C=5 │    │ PARTAGÉ  │
   │ 6 dem. │   │ 4 dem. │    │ 3 dem. │    │ toujours │
   │ ❌ 1   │   │   ok   │    │   ok   │    │  actif   │
   │ rejeté │   │        │    │        │    │          │
   └───┬────┘   └───┬────┘    └───┬────┘    └────┬─────┘
       └────────────┴─────────────┴──────────────┘
                      ▼  somme pondérée + résiduel
                   h_t′  (all-to-all retour si multi-GPU)
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Pourquoi des experts

Un bloc dense active les mêmes paramètres pour chaque token. Un MoE dispose de plusieurs sous-réseaux et n’en active qu’une partie, augmentant la capacité totale sans coût dense identique.

<!-- Notes formateur: Ouvrir par un vote : « 26 Md ou 1,2 Md — quel chiffre commandez-vous au fournisseur de GPU ? » Les deux chiffres ont un usage, et c’est la confusion entre les deux qui coûte des budgets réels. -->

---

# Contrôle — Pourquoi des experts

> Ici 26 Md de paramètres au total mais 1,2 Md actifs par token. Quelle grandeur détermine la mémoire du GPU au chargement, et laquelle détermine les FLOPs par token ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Routeur

Le routeur produit un score par expert à partir de la représentation du token. Ces scores sont des décisions apprises, pas des catégories humaines garanties.

<!-- Notes formateur: Faire calculer le softmax à la main une seule fois, puis effacer les scores et demander de deviner le domaine du token. L’impossibilité de répondre est l’enseignement, pas un échec de l’exercice. -->

---

# Contrôle — Routeur

> Le routeur donne [0,529 ; 0,392 ; 0,079] pour t1. Que se passerait-il si le troisième logit passait de 0,2 à 1,9 — quelle décision top-2 change, et le routeur a-t-il pour autant « compris » le token ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Top-k et mélange

Les k experts retenus calculent des sorties ensuite pondérées. Un expert partagé peut être toujours actif tandis que d’autres sont routés.

<!-- Notes formateur: Distribuer les 8 tokens à 4 apprenants « experts » physiquement dans la salle, avec 5 jetons chacun. Le débordement se vit mieux qu’il ne s’explique. -->

---

# Contrôle — Top-k et mélange

> Les poids renormalisés de t1 sont 0,574 et 0,426. Recalculez-les à partir de 0,529 et 0,392, puis dites ce que l’expert partagé ajoute à cette somme et pourquoi il n’entre pas dans le top-2.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Capacité

Chaque expert accepte un nombre limité de tokens par lot. Une concentration excessive entraîne débordement, files ou tokens abandonnés selon l’implémentation.

<!-- Notes formateur: Ne pas annoncer C = 5 : faire dériver la formule, puis laisser la salle découvrir que E1 en veut 6. Le rejet doit être une surprise calculée par eux. -->

---

# Contrôle — Capacité

> C = ceil(8×2/4 × 1,25) = 5 et E1 en demande 6. Recalculez C pour f = 1,0 puis f = 2,0 : combien de tokens sont rejetés dans chaque cas, et combien de slots restent vides ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Équilibrage

Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés.

<!-- Notes formateur: Poser le dilemme comme un curseur, pas comme un réglage : « poussez l’équilibrage jusqu’à 4/4/4/4 — qu’avez-vous cassé ? » Faire nommer la perte avant de donner le terme « spécialisation ». -->

---

# Contrôle — Équilibrage

> La répartition observée est 6/4/3/3 au lieu de 4/4/4/4. Une perte auxiliaire très forte la ramènerait à l’uniforme : qu’est-ce qui serait perdu si E1 était le seul expert utile pour ces tokens ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Communication

Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible.

<!-- Notes formateur: Faire dessiner les 4 GPU au tableau et tracer le trajet de t7 (E2 puis E4) aller-retour. Compter les flèches à voix haute recadre le débat « MoE = gratuit » en trente secondes. -->

---

# Contrôle — Communication

> 15 slots utilisés sur 20 réservés partent quand même sur le réseau. Si les 4 experts vivent sur 4 GPU, combien d’allers-retours all-to-all un seul token top-2 déclenche-t-il, et pourquoi 1,2 Md actifs ne garantissent pas la vitesse ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Scores [2,1;1,8;0,2] donnent après softmax environ [0,529;0,392;0,079]. Avec top-2, experts 1 et 2 sont actifs. Si l’expert 1 a déjà atteint sa capacité, le routeur doit appliquer la politique de débordement.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
LOT : T = 8 tokens, E = 4 experts, k = 2, facteur de capacité f = 1,25
CAPACITÉ C = ceil(T×k/E × f) = ceil(8×2/4 × 1,25) = ceil(5) = 5

ROUTEUR sur t1 : logits [2,1 ; 1,8 ; 0,2]
  exp = [8,166 ; 6,050 ; 1,221]   somme = 15,437
  softmax = [0,529 ; 0,392 ; 0,079]
  top-2 → E1, E2 ; poids renormalisés 0,529/0,921 = 0,574 et 0,426

AFFECTATIONS (ordre d’arrivée dans le lot) :
  t1 → E1,E2   t2 → E1,E3   t3 → E1,E2   t4 → E1,E4
  t5 → E1,E3   t6 → E1,E2   t7 → E2,E4   t8 → E3,E4

COMPTAGE      E1 = 6   E2 = 4   E3 = 3   E4 = 3   (total 16 = 8×2 ✅)

E2, E3, E4 ≤ 5 → acceptés                              ✅
E1 = 6 > C = 5 → le 6ᵉ arrivé (t6) est rejeté          ❌
  t6 ne reçoit que E2 : sa sortie ne porte que 0,426
  du mélange prévu ; 57,4 % du signal expert est perdu,
  seul le résiduel + l’expert partagé sauvent le token.

UTILISATION : E1 5/5=100 %  E2 4/5=80 %  E3 3/5=60 %  E4 3/5=60 %
  slots réservés 4×5 = 20, utilisés 15 → 25 % de padding payé au all-to-all

CONTRÔLE DE FORME : logits [T=8, E=4] → dispatch [E=4, C=5, d_model].
Un buffer [4, 4, d] refuserait E1 dès le 5ᵉ token : la capacité est une
dimension de tenseur, pas une politique optionnelle.

PARAMÈTRES : 64 experts routés × 0,4 Md + 1 partagé × 0,4 Md = 26 Md total
  actifs par token = (2 + 1) × 0,4 Md = 1,2 Md → ratio ≈ 21×
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Politiques de débordement quand E1 reçoit 6 tokens pour C = 5

| Politique | Ce qui arrive à t6 | Coût réel |
|---|---|---|
| Abandon (drop) | perd E1, garde 0,426 de mélange | qualité dégradée, latence stable |
| Report sur E2/E3 | traité par le 3ᵉ meilleur score | décision du routeur contournée |
| Capacité f = 2,0 (C = 8) | accepté, aucun rejet | 32 slots pour 16 tokens : 50 % de padding |
| File d’attente | traité au micro-lot suivant | all-to-all supplémentaire, latence en dents de scie |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/moe-attnres.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Chaque expert se spécialise dans un domaine : maths, code, français. »

Le routeur produit des logits appris ([2,1 ; 1,8 ; 0,2]), pas des étiquettes. Dans la trace, t1 et t3 partent tous deux vers E1+E2 sans partager de thème, et t6 finit chez E2 uniquement parce que E1 était plein. La spécialisation observée est statistique, souvent illisible, et modifiable par la seule perte d’équilibrage.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « 1,2 Md actifs sur 26 Md, donc c’est 21× plus rapide qu’un dense équivalent. »

Le ratio 21× ne concerne que les FLOPs. Les 26 Md doivent résider en mémoire, les 20 slots réservés (dont 25 % de padding) traversent le all-to-all dans les deux sens, et le pas est cadencé par l’expert le plus chargé — E1 à 100 % d’occupation. En pratique la latence est souvent dominée par la communication, pas par le calcul actif.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Les noms d’activations et nombres exacts d’experts attribués à un modèle nommé restent rapportés par la source tant qu’une preuve primaire n’est pas attachée.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix de type Kimi K3 rapportés par la source.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 14.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: Une perte auxiliaire encourage une répartition plus uniforme. Trop forte, elle peut combattre une spécialisation utile; trop faible, elle laisse des experts surchargés. Sur plusieurs dispositifs, les tokens doivent voyager vers leurs experts puis revenir. Le all-to-all peut dominer la latence même si le calcul actif semble faible. -->

---

# Synthèse

- Pourquoi des experts
- Routeur
- Top-k et mélange
- Capacité
- Équilibrage
- Communication

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
