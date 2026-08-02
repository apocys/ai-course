# Guide du professeur — Comment un modèle apprend à partir d’exemples

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mécanismes établis; les simplifications numériques sont pédagogiques.

## Objectifs observables

- Distinguer l’entraînement de l’utilisation d’un modèle.
- Expliquer le rôle des exemples, de l’erreur et des paramètres.
- Exécuter une mise à jour numérique simple.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Un exemple et une cible

Un exemple montre une entrée et la réponse attendue. Pour « le ciel est… », la cible peut être « bleu ». La cible ne donne pas une règle magique : elle fournit un signal de comparaison.

### 2. La prédiction

Le modèle utilise ses paramètres actuels pour proposer une réponse. Au début, sa prédiction peut être mauvaise parce que ses réglages ne capturent pas encore le motif.

### 3. Mesurer l’erreur

Une fonction de perte transforme l’écart entre prédiction et cible en un nombre. Une perte plus petite signifie ici une meilleure prédiction, pas une garantie de vérité générale.

`error = target − prediction`

### 4. Ajuster un paramètre

Un paramètre est un réglage numérique appris. Nous le déplaçons légèrement dans une direction qui réduit l’erreur. Le pas doit rester assez petit pour apprendre sans dépasser la bonne zone.

`new weight = old weight + learning rate × error`

### 5. Répéter sur beaucoup d’exemples

Un seul exemple ne suffit pas. La pré-formation répète la boucle sur d’immenses collections, avec des lots variés, afin que les paramètres capturent des régularités réutilisables.

### 6. Entraînement ≠ conversation

Pendant une conversation, le modèle applique les paramètres déjà appris. Le contexte du chat influence la réponse courante, mais ne réécrit normalement pas les poids du modèle.

## Exemple démontré

Avec poids 0,4, entrée 2 et cible 1 : prédiction 0,8, erreur 0,2. Avec un taux de 0,1, le poids augmente légèrement. Le laboratoire montre que la nouvelle prédiction se rapproche de 1.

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

Cette boucle à un poids est une maquette pédagogique. Les vrais modèles ont de très nombreux paramètres, des gradients et des optimisateurs.
