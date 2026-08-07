---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: fr
---

# DeltaNet : corriger la mémoire

Remplacer l’écriture additive aveugle par lire, comparer, corriger.

**Applied AI · advanced · Session 14**

<!-- Notes formateur: Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie. -->

---

# Contrat de la séance

- Calculer une erreur de mémoire.
- Appliquer une règle delta.
- Séparer poids rapides et paramètres entraînés.

<!-- Notes formateur: Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif. -->

---

# Carte du mécanisme

```text
TOKEN t :  k=[1,0]   v=[9,9]        état hérité S = [[2,3],
                                                       [5,1]]
      │
      ▼
┌──────────────┐   ① LIRE      v̂ = Sᵀk = [2,3]
│   lecture    │───────────────────────────────┐
└──────────────┘                               ▼
                                 ┌───────────────────────┐
                                 │ ② COMPARER            │
                                 │   e = v − v̂ = [7,6]   │
                                 └───────────────────────┘
                                               │
      ┌────────────────────────────────────────┘
      ▼
┌──────────────────────────────────────────────┐
│ ③ CORRIGER    S ← S + β k eᵀ     (β = 1)     │
└──────────────────────────────────────────────┘
      │
      ▼
   S = [[9,9],      lecture q=[1,0] → [9,9]  ✅ remplacé
        [5,1]]      ligne 2 jamais touchée   ✅ préservée
```

<!-- Notes formateur: Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative. -->

---

# 1. Limite de l’addition

Ajouter k vᵀ à chaque occurrence peut renforcer une ancienne association au lieu de la remplacer.

<!-- Notes formateur: Ouvrir en réaffichant le S = [[11,12],[5,1]] de la séance précédente et demander « qu’est-ce qui aurait dû se passer ? » avant d’introduire la moindre formule. La règle delta doit arriver comme une réponse à un problème déjà ressenti. -->

---

# Contrôle — Limite de l’addition

> La séance 13 finissait sur S ligne 1 = [11,12] après avoir réécrit k=[1,0] avec v=[9,9]. Quelle information exacte a été perdue là, et pourquoi la simple addition ne peut jamais la récupérer ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 2. Lire avant d’écrire

La mémoire prédit d’abord la valeur actuelle associée à la clé. Cette lecture rend la correction dépendante de ce qui est déjà stocké.

`v̂=Sᵀk`

<!-- Notes formateur: Faire calculer v̂ = Sᵀk à la main pour deux clés, dont une non alignée. Ne pas commenter le second résultat : laisser le groupe constater que la lecture ne correspond à rien de stocké. -->

---

# Contrôle — Lire avant d’écrire

> Sur S = [[2,3],[5,1]], calculez v̂ = Sᵀk pour k=[0,1] puis pour k=[0,5;0,5]. Dans quel cas la lecture ne correspond à aucune valeur écrite, et qu’est-ce que cela dit du choix des clés ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 3. Erreur locale

La différence v−v̂ indique ce qui manque ou ce qui doit être effacé. Une erreur nulle évite une réécriture inutile.

`e=v−v̂`

<!-- Notes formateur: Insister sur le cas e=[0,0] par un vote à main levée : « la mémoire écrit-elle quelque chose ? » La moitié dira oui. C’est le moment où la différence avec l’addition devient viscérale. -->

---

# Contrôle — Erreur locale

> Un token arrive avec v = [9,9] alors que la mémoire prédit déjà v̂ = [9,9]. Écrivez e, écrivez k eᵀ, et dites précisément ce que la mémoire fait à ce pas.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 4. Mise à jour delta

La correction β k eᵀ modifie surtout la direction sélectionnée par la clé. β contrôle la force d’écriture.

`S←S+βk(v−Sᵀk)ᵀ`

<!-- Notes formateur: Faire prédire S pour β=0,5 avant de le calculer, puis demander la valeur de β qui annulerait l’erreur en un pas. Enchaîner immédiatement sur le cas D : la réponse « 1 » est fausse dès que ‖k‖≠1. -->

---

# Contrôle — Mise à jour delta

> Avec e = [7,6] et k = [1,0], donnez S après β=1 puis après β=0,5. Formulez ensuite la règle générale : quelle fraction de l’erreur reste après une mise à jour de force β ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 5. Poids rapides

S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents.

<!-- Notes formateur: Tracer deux colonnes au tableau, « change à chaque token » et « change à chaque pas de gradient », et faire ranger S, W_k, W_v, β, k. La confusion poids rapides / paramètres est ce qui bloque les séances 16 et 17. -->

---

# Contrôle — Poids rapides

> Pendant l’inférence, S passe de [[2,3],[5,1]] à [[9,9],[5,1]] entre deux tokens. Les matrices qui produisent k, v et β ont-elles bougé ? Classez chaque objet en « rapide » ou « lent » et justifiez.

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# 6. Orientations

Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes.

<!-- Notes formateur: Écrire volontairement la formule transposée au tableau et demander qui proteste. Conclure par une règle de séance : aucune formule n’est discutée sans que les formes soient écrites à côté. -->

---

# Contrôle — Orientations

> Une bibliothèque écrit S ← S + βe kᵀ au lieu de S ← S + βk eᵀ, et lit y = Sq. Le mécanisme est-il différent, ou est-ce la même chose transposée ? Quelle forme déclarer pour trancher ?

<!-- Notes formateur: Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement. -->

---

# Cas guidé — données

Si S lit [0,6;0,2] pour une cible [1;0], l’erreur [0,4;−0,2] pilote seulement la correction manquante, contrairement à une addition complète de la cible.

<!-- Notes formateur: Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération. -->

---

# Cas guidé — trace complète

```text
État hérité de la séance 13 (deux écritures orthogonales) :
  S = [[2,3],      ligne 1 ↔ clé [1,0]
       [5,1]]      ligne 2 ↔ clé [0,1]

── Cas A : réécrire la clé [1,0] avec v=[9,9], β=1 ──────────────
  v̂ = Sᵀk = 1·[2,3] + 0·[5,1] = [2,3]
  e  = v − v̂ = [9−2, 9−3] = [7,6]
  k eᵀ = [[7,6],[0,0]]
  S  = [[2+7, 3+6],[5,1]] = [[9,9],[5,1]]
  lecture q=[1,0] → [9,9]   ✅ ancienne valeur écrasée, pas empilée
  lecture q=[0,1] → [5,1]   ✅ l’autre association est intacte
  (rappel séance 13, addition brute : S = [[11,12],[5,1]] → ❌ [11,12])

── Cas B : token redondant, v = [9,9] déjà en mémoire ────────────
  v̂ = [9,9] → e = [0,0] → k eᵀ = 0 → S inchangée   ✅ pas de réécriture

── Cas C : β partiel, β=0,5 sur l’état de départ ─────────────────
  S = [[2+0,5·7, 3+0,5·6],[5,1]] = [[5,5 , 6],[5,1]]
  lecture q=[1,0] → [5,5 , 6]   ❌ ni [2,3] ni [9,9] : à mi-chemin

── Cas D : clé non normalisée k=[1,1], cible v=[1,0], β=1 ────────
  v̂ = Sᵀk = [2,3]+[5,1] = [7,4]   ;  e = [−6,−4]
  S = [[2−6, 3−4],[5−6, 1−4]] = [[−4,−1],[−1,−3]]
  lecture q=[1,1] → [−5,−4]   ❌ dépassement : ‖k‖² = 2, pas 1
  correction : le β qui annule l’erreur vaut 1/‖k‖² = 0,5

CONTRÔLE DE FORME : k(2×1) eᵀ(1×2) → correction 2×2 = forme de S.
β est un SCALAIRE ; si β sortait en vecteur (2), le produit βk est
déjà autre chose qu’un facteur d’intensité — l’implémentation ment.
```

<!-- Notes formateur: Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne. -->

---

# Écriture additive contre règle delta, sur le même flux de tokens

| Situation | Addition S ← S + k vᵀ | Delta S ← S + βk(v−Sᵀk)ᵀ |
|---|---|---|
| Clé [1,0] réécrite avec [9,9] | S ligne 1 = [11,12] (superposition) | S ligne 1 = [9,9] (remplacement) |
| Token redondant (v déjà stocké) | écrit quand même, double la trace | e=[0,0] : aucune écriture |
| Ce que consulte l’écriture | rien : k et v seulement | l’état courant S, via v̂=Sᵀk |
| Point de rupture | saturation par accumulation | clé non normalisée ou β mal calibré |

<!-- Notes formateur: Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production. -->

---

# Laboratoire causal

**Prédire → modifier une variable → exécuter → expliquer l’écart**

/interactives/curriculum/linear-delta-memory.html?lang=fr

<!-- Notes formateur: Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer. -->

---

# Erreur fréquente 1

> « La règle delta efface l’ancienne valeur et écrit la nouvelle. »

Elle n’efface rien : elle ajoute βk eᵀ. Le remplacement exact du cas A n’arrive que parce que β=1 et ‖k‖²=1. Le cas D, avec k=[1,1], dépasse la cible et lit [−5,−4] — la même formule, sans normalisation.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Erreur fréquente 2

> « β est un taux d’apprentissage, donc un hyperparamètre qu’on règle une fois. »

β est produit par le réseau à chaque token, comme k et v : c’est un poids rapide, pas un réglage. Il peut valoir 1 sur un token qui corrige et ~0 sur le token redondant du cas B, dans la même séquence.

<!-- Notes formateur: Faire produire le contre-exemple minimal par le groupe avant de donner la correction. -->

---

# Frontière de validité

La règle delta réduit certaines interférences; elle ne crée pas une capacité illimitée et sa stabilité dépend des clés, portes et normalisations.

<!-- Notes formateur: La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus. -->

---

# Statut de preuve

Mécanismes établis; les simplifications numériques sont pédagogiques.

<!-- Notes formateur: Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation. -->

---

# Sources à vérifier

- Dossier de cours bilingue fourni par le propriétaire, chapitre 9.
- Vaswani et al., Attention Is All You Need (2017).
- Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.

<!-- Notes formateur: Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme. -->

---

# Défi de transfert

Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.

<!-- Notes formateur: S évolue token par token pendant l’inférence : c’est un état rapide. Les matrices qui produisent k,v,β sont des paramètres appris plus lents. Les conventions ligne/colonne peuvent transposer toutes les formules sans changer le mécanisme. Une implémentation doit déclarer ses formes. -->

---

# Synthèse

- Limite de l’addition
- Lire avant d’écrire
- Erreur locale
- Mise à jour delta
- Poids rapides
- Orientations

<!-- Notes formateur: Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture. -->

---

# Ticket de sortie

**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**

<!-- Notes formateur: Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion. -->
