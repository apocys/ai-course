# Guide du professeur — Systèmes de pré-formation et optimisation

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mécanismes établis; les simplifications numériques sont pédagogiques.

## Objectifs observables

- Calculer une perte d’entropie croisée.
- Suivre gradient, optimiseur et mise à jour.
- Expliquer la reprise fiable depuis un checkpoint.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Objectif causal

Le modèle maximise la vraisemblance du prochain token à chaque position autorisée par le masque causal. La perte moyenne agrège les positions et les exemples valides.

`L = −Σ log p(x_t | x_<t)`

### 2. Entropie croisée depuis les logits

La log-softmax stabilisée soustrait le log-sum-exp. La perte choisit ensuite le log-probabilité de la cible. Des logits plus grands ne sont utiles que relativement aux autres.

`CE(z,y)=−z_y+log Σ exp(z_j)`

### 3. Rétropropagation

La règle de chaîne calcule comment chaque paramètre a contribué à la perte. Les activations sauvegardées coûtent de la mémoire; le checkpointing d’activations échange du recalcul contre de la mémoire.

### 4. Optimiseur

AdamW combine moments des gradients, taux d’apprentissage et décroissance des poids. Le clipping peut borner des gradients extrêmes, mais ne répare pas une donnée ou une architecture défectueuse.

### 5. Précision et parallélisme

BF16 réduit la mémoire des tenseurs sans représenter tous les états en pleine précision. Le parallélisme de données réplique les poids; tensor/pipeline parallel répartissent d’autres dimensions avec communication.

### 6. Checkpoint complet

Une reprise exacte exige poids, état de l’optimiseur, scheduler, scaler éventuel, position dans les données et états aléatoires. Un fichier de poids seul n’est pas un checkpoint d’entraînement complet.

## Exemple démontré

Pour logits [2,1,0] et cible 0, softmax ≈ [0,665;0,245;0,090], donc CE ≈ 0,408. Le laboratoire modifie taux, gradient et poids, puis montre les champs nécessaires à une reprise.

## Idées fausses à intercepter

- Une formule connue ne garantit pas une implémentation produit précise.
- Un état fixe n’est ni parfait ni infini.
- Une visualisation explique une causalité locale, pas toute la conduite du modèle.

## Rubrique

- 0: répète le vocabulaire sans chaîne causale
- 1: trace le mécanisme avec aide
- 2: calcule et explique une limite
- 3: compare une alternative et classe la preuve

## Frontière honnête

Les performances distribuées dépendent du matériel, du réseau, de la taille du modèle et de l’implémentation; aucune estimation du laboratoire n’est un benchmark.
