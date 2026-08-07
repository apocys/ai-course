---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# Synthèse : architecture hybride long contexte

Assembler entraînement, Q/K/V, mémoires, caches, experts et chemins résiduels en un préfill puis un décodage complets.

**Applied AI · advanced · Session 21**

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Tracer le chemin complet d’un token.
- Justifier chaque composant.
- Produire un verdict de conception borné.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
AVANT : pré-formation fige embeddings, W_Q/K/V, routeurs, portes
════════════════════════════════════════════════════════════════
 texte ─▶ tokens ─▶ embeddings ─▶ FLUX RÉSIDUEL x₀
                                        │
 ┌────────────────────────────────────────▼──────────────────────┐
 │ BLOC ×48   (motif : 3 couches delta, puis 1 exacte)           │
 │  ┌───────────────┐         ┌───────────────┐                  │
 │  │ MÉLANGE SÉQ.  │  ou     │ ATTENTION MLA │ ← cache c_t      │
 │  │ état delta S  │         │ exacte, Q/K/V │   (1 Kio/token)  │
 │  │ (32 Kio fixe) │         └───────────────┘                  │
 │  └───────┬───────┘                 │                          │
 │          └────────────┬────────────┘                          │
 │                       ▼  ⊕ résiduel                           │
 │              ┌────────────────┐                               │
 │              │ ROUTEUR top-2  │──▶ E_i, E_j (+ partagé)       │
 │              └────────┬───────┘    capacité C, all-to-all     │
 │                       ▼  ⊕ résiduel                           │
 └───────────────────────┬───────────────────────────────────────┘
        checkpoints x₀,x₁₂,x₂₄,x₃₆ ──▶ mélange profondeur (softmax)
                         ▼
              norme ─▶ W_vocab ─▶ softmax ─▶ token suivant
 PRÉFILL : chunks parallèles remplissent caches + états
 DÉCODAGE : 1 token, lit le passé, met à jour S et le cache, boucle
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Avant l’inférence

La pré-formation apprend embeddings, projections, routeurs et portes. À l’inférence, ces paramètres sont appliqués; seuls contexte, caches et états rapides évoluent.

<!-- Notes formateur: Ouvrir la synthèse par un tri au tableau en deux colonnes, « figé » et « écrit maintenant », et faire placer les six objets par la salle. Toute confusion résiduelle sur ce point rend le reste de la séance inaudible. -->

---

# Contrôle — Avant l’inférence

> Le routeur, W_DKV et les portes sont figés à l’inférence ; seuls le cache MLA, l’état delta S et les checkpoints évoluent. Classez ces six objets en « appris hors ligne » et « écrit pendant la requête », puis dites lequel se remet à zéro entre deux conversations.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Entrée et représentation

Le texte devient tokens puis embeddings. Le flux résiduel transporte une représentation par position à travers les blocs.

<!-- Notes formateur: Faire suivre un seul token au feutre, du texte jusqu’à la sortie softmax, une personne par bloc du schéma. Le relais oblige chacun à nommer ce qui entre et ce qui sort de son étage. -->

---

# Contrôle — Entrée et représentation

> Le flux résiduel transporte un vecteur de 4096 par position à travers 48 blocs. Combien d’additions ce vecteur subit-il avant W_vocab dans cette conception, et quelle grandeur de la séance 20 cela vous fait-il craindre ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Mélange séquentiel

Une couche peut utiliser attention Q/K/V avec cache, mémoire delta fixe, ou une composition hybride. Chaque choix définit fidélité, croissance mémoire et parallélisme.

<!-- Notes formateur: Faire voter le motif exacte/delta avant de montrer le chiffre : « 1 sur 4, 1 sur 2, ou tout exact ? » Puis dévoiler 1,5 Gio contre 24 Gio. Le vote transforme un paramètre en décision assumée. -->

---

# Contrôle — Mélange séquentiel

> Le motif est « 3 couches delta puis 1 exacte », soit 12 exactes sur 48. Recalculez le cache pour un motif « 1 sur 2 » : quel poste passe de 1,5 Gio à quoi, et quel bénéfice de qualité justifierait ce doublement ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Experts

Le routeur envoie chaque token vers un petit sous-ensemble de FFN experts. Capacité et communication doivent être budgétées avec le calcul actif.

<!-- Notes formateur: Rappeler la séance 19 par une seule question : « où est le MoE dans ce budget mémoire ? » L’absence du ratio 21× dans le tableau est le point ; laisser le silence faire le travail. -->

---

# Contrôle — Experts

> Le tableau annonce 26 Md en poids pour 1,2 Md actifs par token. Ce ratio 21× apparaît-il quelque part dans le budget mémoire ci-dessus, et si non, dans quel budget distinct faut-il l’inscrire ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Profondeur et sortie

Les connexions résiduelles, éventuellement complétées par une récupération sur la profondeur, alimentent normalisation puis projection vocabulaire et softmax du prochain token.

<!-- Notes formateur: Présenter les 4 Gio de checkpoints comme une victoire avant de faire calculer leur part du total. Découvrir soi-même les 73 % vaut tous les avertissements sur les optimisations qui s’annulent. -->

---

# Contrôle — Profondeur et sortie

> Les 4 checkpoints de profondeur coûtent 4 Gio non bornés, soit 73 % du budget, contre 256 Mio fenêtrés à 8 192 tokens. Qu’est-ce que la fenêtre rend impossible à récupérer, et pour quelle tâche ce renoncement serait-il inacceptable ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Préfill puis décodage

Le préfill traite les tokens connus en parallèle par chunks et remplit caches/états. Chaque pas de décodage ajoute un token, lit le passé disponible, met à jour les états et recommence.

<!-- Notes formateur: Clore en exigeant un verdict borné, formulé en trois mesures nommées et un seuil chiffré. Refuser « ça dépend » comme réponse finale : le livrable de la séance est une hypothèse testable, pas une architecture. -->

---

# Contrôle — Préfill puis décodage

> Le préfill traite des chunks de 2048 positions, le décodage une seule. Le même code passe de FLOP-bound à bande-passante-bound : lequel des quatre postes du tableau domine chaque régime, et lequel mesureriez-vous en premier pour rendre le verdict de conception ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Conception bornée : couches d’attention exacte périodiques pour récupération fidèle, couches delta entre elles pour état fixe, MLA pour réduire le cache par token, MoE pour capacité conditionnelle, checkpoints de profondeur espacés. Le verdict dépend de mesures qualité/latence/mémoire sur la tâche réelle.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
CONCEPTION BORNÉE : 48 couches, 1 exacte sur 4 (12 exactes, 36 delta),
MLA (c divise le terme par token par 4), MoE top-2 + 1 partagé,
checkpoints de profondeur tous les 12. Contexte n = 131 072 tokens.

BASE DE RÉFÉRENCE — 48 couches d’attention pleine, 8 têtes KV, d_head=128, BF16
  par token/couche = 2 × 8 × 128 × 2 = 4 096 o = 4 Kio
  48 couches → 192 Kio/token
  × 131 072 tokens = 24 Gio                                   ❌ intenable

HYBRIDE — poste par poste
  12 couches exactes en MLA : 1 Kio/token/couche → 12 Kio/token
    × 131 072 = 1 572 864 Kio = 1 536 Mio = 1,5 Gio           ✅ ÷16
  36 couches delta, état fixe 128×128×2 = 32 Kio/couche
    36 × 32 Kio = 1 152 Kio ≈ 1,1 Mio, indépendant de n       ✅
  4 checkpoints, d_model = 4096, BF16, sur tout le contexte
    4 × 4096 × 2 o × 131 072 = 4 294 967 296 o = 4 Gio        ❌
  TOTAL = 1,5 + 0,001 + 4 = 5,5 Gio
  → le poste « profondeur », ajouté en dernier, pèse 73 % du budget
    et réintroduit exactement la croissance O(n) que MLA venait de
    diviser. Correctif borné : checkpoints sur la fenêtre récente
    (8 192 tokens) → 4 × 4096 × 2 × 8 192 = 256 Mio             ✅
  TOTAL RÉVISÉ = 1,5 Gio + 1,1 Mio + 256 Mio ≈ 1,76 Gio  (÷13,6 vs base)

CALCUL PAR PAS DE DÉCODAGE
  FFN : 64 experts × 0,4 Md, actifs (2 + 1) × 0,4 = 1,2 Md sur 26 Md
  mais la latence est cadencée par l’expert saturé et le all-to-all,
  pas par le ratio 21×.                                        ❌ piège

CONTRÔLE D’UNITÉS ET DE FORME
  1 Gio = 1 024 Mio ; 4 Kio ÷ 4 = 1 Kio (MLA), pas 4 Mio.
  Préfill : [chunk=2048, d_model] en parallèle → écrit 2048 entrées de cache.
  Décodage : [1, d_model] → écrit 1 entrée. Même code, batch 2048 contre 1 :
  le décodage est limité par la bande passante mémoire, pas par les FLOPs.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Budget mémoire par poste à 131 072 tokens, et ce qu’il achète

| Poste | Coût à n = 131 072 | Ce qu’il achète / son risque |
|---|---|---|
| 12 couches exactes + MLA | 1,5 Gio, O(n) | rappel fidèle des tokens lointains ; reste linéaire |
| 36 couches delta | ≈ 1,1 Mio, constant | longueur quasi gratuite ; interférence entre écritures |
| MoE top-2 + partagé | 26 Md en poids, 1,2 Md actifs | capacité conditionnelle ; latence all-to-all et rejets |
| 4 checkpoints profondeur | 4 Gio → 256 Mio si fenêtrés | récupération choisie ; réintroduit du O(n) si non borné |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/cache-mla-comparison.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « Cette architecture hybride est la bonne : elle combine le meilleur de chaque mécanisme. »

La trace montre le contraire d’un cumul d’avantages : MLA divise le cache par 16, puis les checkpoints de profondeur ajoutent 4 Gio et réintroduisent le O(n) tout juste éliminé — 73 % du budget pour le dernier composant ajouté. Un schéma est une hypothèse ; seuls des tests contrôlés qualité/latence/mémoire sur la tâche réelle décident. Aucun assemblage n’est universellement meilleur.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « Le modèle apprend pendant la conversation : le cache et l’état delta, c’est de la mémoire. »

Deux choses distinctes portent le même mot. Les poids appris hors ligne — embeddings, W_Q/K/V, W_DKV, routeur, experts — ne bougent pas d’un octet pendant l’inférence. Ce qui change est l’état de travail : cache MLA, état S, checkpoints, tous remis à zéro à la requête suivante. Le préfill remplit cet état, le décodage le lit et le met à jour ; rien de tout cela n’est un apprentissage.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

Il n’existe pas de meilleur assemblage universel. Un schéma est une hypothèse; seuls tests contrôlés, profils matériels et évaluations utilisateur établissent sa valeur.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mixte : mécanismes établis + choix de type Kimi K3 rapportés par la source.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 16.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: Les connexions résiduelles, éventuellement complétées par une récupération sur la profondeur, alimentent normalisation puis projection vocabulaire et softmax du prochain token. Le préfill traite les tokens connus en parallèle par chunks et remplit caches/états. Chaque pas de décodage ajoute un token, lit le passé disponible, met à jour les états et recommence. -->

---

# Synthèse

- Avant l’inférence
- Entrée et représentation
- Mélange séquentiel
- Experts
- Profondeur et sortie
- Préfill puis décodage

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
