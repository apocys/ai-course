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

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Tracer un flux résiduel.
- Calculer un mélange sur la profondeur.
- Évaluer le coût de stockage.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
  x₀ ──┬───────────────────────────────────────────┐
        │                                           │ checkpoint
   ┌────▼────┐                                       │
   │  F₀(x)  │──▶ ⊕ ──▶ x₁ = x₀ + F₀(x₀)             │
   └─────────┘                                       │
             … 12 couches d’additions …              │
  x₁₂ ─┬──────────────────────────────────────────┐  │ checkpoint
   ┌───▼─────┐                                    │  │
   │ F₁₂(x)  │──▶ ⊕ ──▶ …                         │  │
   └─────────┘                                    │  │
             … 12 couches d’additions …           │  │
  x₂₄ ─┬───────────────────────────────────────┐  │  │ checkpoint
       │                                       │  │  │
   ┌───▼─────────┐   q₂₄                       ▼  ▼  ▼
   │ COUCHE 24   │──────▶ scores [0 ; 1 ; 2] sur {x₂₄,x₁₂,x₀}
   │  requête    │        softmax [0,67 ; 0,24 ; 0,09]
   └─────────────┘              │
                                ▼
                     y = 0,67·x₂₄ + 0,24·x₁₂ + 0,09·x₀
                                │
                                ▼  ⊕ résiduel → couche 25
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Connexion résiduelle

Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond.

`x_{l+1}=x_l+F_l(x_l)`

<!-- Notes formateur: Faire écrire la formule puis poser F_l ≡ 0 au tableau. Voir x₁₂ = x₀ apparaître fait comprendre le chemin identité plus vite que n’importe quel discours sur les gradients qui s’évanouissent. -->

---

# Contrôle — Connexion résiduelle

> Dans x_{l+1} = x_l + F_l(x_l), supposez F_l ≡ 0 sur douze couches. Que vaut x₁₂, et qu’est-ce que cela dit du gradient qui remonte par ce chemin ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Dilution

Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures.

<!-- Notes formateur: Faire deviner la part de x₀ à la couche 48 avant de la calculer. La salle annonce presque toujours « zéro » ; le 7,7 % obtenu ensuite installe la distinction dilution / effacement pour le reste de la séance. -->

---

# Contrôle — Dilution

> La part d’énergie de x₀ tombe de 100 % à 7,7 % entre la couche 0 et la couche 48. Vérifiez ce 7,7 % avec ‖x_l‖² ≈ 1 + 0,25·l, puis dites si l’information de x₀ a été effacée ou seulement diluée.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. États de profondeur

Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels.

<!-- Notes formateur: Demander à chacun de choisir trois indices de checkpoint parmi 48 et de justifier. Les désaccords dans la salle sont l’argument : il n’existe pas de placement canonique, seulement un compromis. -->

---

# Contrôle — États de profondeur

> On conserve {x₀, x₁₂, x₂₄} et pas les 45 autres états. Sur quel critère choisiriez-vous ces trois indices plutôt que {x₀, x₁, x₂}, et que perdez-vous exactement en ne gardant pas x₂₃ ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Scores sur la profondeur

Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes.

<!-- Notes formateur: Faire calculer le softmax de [2 ; 1 ; 0] à la main, puis remplacer par [1 ; 1 ; 1] sans prévenir. La bascule vers 0,333 doit être vécue comme une panne, pas lue comme un contre-exemple. -->

---

# Contrôle — Scores sur la profondeur

> Les scores [2 ; 1 ; 0] donnent [0,665 ; 0,245 ; 0,090]. Recalculez le softmax pour [4 ; 1 ; 0] : de combien x₀ recule-t-il, et le module a-t-il pour autant supprimé x₀ du flux ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Blocage

Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière.

<!-- Notes formateur: Poser la question en ingénieur, budget en main : « 1,5 Gio de checkpoints, ou 128 Mio ? » Faire justifier le choix par la tâche visée, pas par une préférence esthétique pour la finesse. -->

---

# Contrôle — Blocage

> Passer de 48 checkpoints (1,5 Gio) à 4 (128 Mio) divise le stockage par 12. Quelle question la couche 24 ne peut plus poser une fois qu’elle ne dispose plus que de x₀, x₁₂ et x₂₄ ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Ce que cela ne prouve pas

Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle.

<!-- Notes formateur: Terminer en demandant explicitement : « quelle expérience réfuterait votre interprétation du 0,665 ? » Refuser toute réponse qui ne propose pas une mesure ; c’est le seul garde-fou contre l’interprétabilité décorative. -->

---

# Contrôle — Ce que cela ne prouve pas

> Le poids 0,665 sur x₂₄ est mesuré, pas interprété. Proposez une observation qui contredirait la lecture « la couche 24 porte le raisonnement », en utilisant le cas dégénéré [0,333 ; 0,333 ; 0,333].

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Scores de profondeur [0;1;2] donnent softmax ≈ [0,09;0,24;0,67]. Le mélange privilégie le troisième checkpoint tout en conservant 33 % des deux autres.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
RÈGLE : x_{l+1} = x_l + F_l(x_l)

DILUTION (contributions approximativement orthogonales, ‖F_l‖ = 0,5)
  ‖x_l‖² ≈ ‖x₀‖² + l × 0,25   avec ‖x₀‖ = 1
  l = 0   → ‖x‖² = 1     part de x₀ = 100 %
  l = 12  → ‖x‖² = 4     part de x₀ = 25 %
  l = 24  → ‖x‖² = 7     part de x₀ ≈ 14,3 %
  l = 48  → ‖x‖² = 13    part de x₀ ≈ 7,7 %   ← présent, mais noyé

MÉLANGE SUR LA PROFONDEUR, checkpoints {x₂₄, x₁₂, x₀}, scores [2 ; 1 ; 0]
  exp = [7,389 ; 2,718 ; 1,000]   somme = 11,107
  softmax = [0,665 ; 0,245 ; 0,090]                 ✅ somme = 1,000
  y = 0,665·x₂₄ + 0,245·x₁₂ + 0,090·x₀
  x₀ pèse 9 % après le mélange contre 14,3 % de part d’énergie
  résiduelle : la récupération se choisit, elle ne se subit plus.

CAS DÉGÉNÉRÉ : scores [1,0 ; 1,0 ; 1,0]
  softmax = [0,333 ; 0,333 ; 0,333]                 ❌
  y = moyenne des trois checkpoints. Le module ne récupère rien :
  il refait, en plus cher, ce que le résiduel faisait déjà gratuitement.

COÛT DE STOCKAGE (d_model = 4096, 4 096 tokens, BF16)
  1 checkpoint = 4096 × 4096 × 2 = 33 554 432 o = 32 Mio
  48 couches toutes stockées → 48 × 32 Mio = 1 536 Mio = 1,5 Gio  ❌
  blocs de 12 → 4 checkpoints  → 128 Mio                          ✅ ÷12

CONTRÔLE DE FORME : q ∈ R^{4096}, états empilés [J=3, 4096]
  → scores [3] → poids [3] → y ∈ R^{4096}. Passer à J=4 change [3]→[4],
  jamais la dimension de y.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Granularité des checkpoints de profondeur (48 couches, 32 Mio l’unité)

| Espacement | Stockage | Qualité de récupération |
|---|---|---|
| Toutes les couches (48) | 1,5 Gio | la plus fine, scores quasi redondants entre voisines |
| Tous les 4 (12 états) | 384 Mio | fine, distingue encore début et fin de bloc |
| Tous les 12 (4 états) | 128 Mio | grossière : un seul point par phase de traitement |
| x₀ seul (1 état) | 32 Mio | aucun choix : le mélange dégénère en résiduel long |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/moe-attnres.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Après 48 couches, l’information de x₀ a été écrasée. »

Rien n’est écrasé : l’addition est conservatrice, x₄₈ contient toujours x₀ intégralement. Ce qui change est le rapport signal/bruit — 7,7 % de l’énergie contre 100 % au départ. C’est précisément pourquoi un mélange sur la profondeur peut le remonter à 9 % de poids explicite : il ne restaure pas une information perdue, il la resélectionne.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « Un poids de 0,665 sur x₂₄ prouve que la couche 24 fait le travail. »

Ce poids décrit l’influence de x₂₄ dans ce module de récupération précis, à cette couche, sur ce token. Il ne dit rien de ce que la couche 24 calcule, ni du chemin résiduel qui transporte x₂₄ de toute façon. Le cas [0,333 ; 0,333 ; 0,333] le montre : des poids parfaitement lisibles peuvent correspondre à un module qui n’explique strictement rien.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

AttnRes est présenté comme mécanisme de cours et étude de cas rapportée; ses détails exacts dans Kimi K3 nécessitent une source primaire.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix de type Kimi K3 rapportés par la source.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 15.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière. Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle. -->

---

# Synthèse

- Connexion résiduelle
- Dilution
- États de profondeur
- Scores sur la profondeur
- Blocage
- Ce que cela ne prouve pas

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
