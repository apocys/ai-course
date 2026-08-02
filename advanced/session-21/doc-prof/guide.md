# Guide du professeur — Synthèse : architecture hybride long contexte

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

## Objectifs observables

- Tracer le chemin complet d’un token.
- Justifier chaque composant.
- Produire un verdict de conception borné.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Avant l’inférence

La pré-formation apprend embeddings, projections, routeurs et portes. À l’inférence, ces paramètres sont appliqués; seuls contexte, caches et états rapides évoluent.

### 2. Entrée et représentation

Le texte devient tokens puis embeddings. Le flux résiduel transporte une représentation par position à travers les blocs.

### 3. Mélange séquentiel

Une couche peut utiliser attention Q/K/V avec cache, mémoire delta fixe, ou une composition hybride. Chaque choix définit fidélité, croissance mémoire et parallélisme.

### 4. Experts

Le routeur envoie chaque token vers un petit sous-ensemble de FFN experts. Capacité et communication doivent être budgétées avec le calcul actif.

### 5. Profondeur et sortie

Les connexions résiduelles, éventuellement complétées par une récupération sur la profondeur, alimentent normalisation puis projection vocabulaire et softmax du prochain token.

### 6. Préfill puis décodage

Le préfill traite les tokens connus en parallèle par chunks et remplit caches/états. Chaque pas de décodage ajoute un token, lit le passé disponible, met à jour les états et recommence.

## Exemple démontré

Conception bornée : couches d’attention exacte périodiques pour récupération fidèle, couches delta entre elles pour état fixe, MLA pour réduire le cache par token, MoE pour capacité conditionnelle, checkpoints de profondeur espacés. Le verdict dépend de mesures qualité/latence/mémoire sur la tâche réelle.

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

Il n’existe pas de meilleur assemblage universel. Un schéma est une hypothèse; seuls tests contrôlés, profils matériels et évaluations utilisateur établissent sa valeur.
