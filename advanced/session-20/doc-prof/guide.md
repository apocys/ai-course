# Guide du professeur — Flux résiduels et attention sur la profondeur

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mixte : mécanismes établis + choix Kimi K3-style rapportés par la source.

## Objectifs observables

- Tracer un flux résiduel.
- Calculer un mélange sur la profondeur.
- Évaluer le coût de stockage.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Connexion résiduelle

Une couche produit une transformation F(x_l) ajoutée au flux existant. Le chemin identité facilite propagation du signal et entraînement profond.

`x_{l+1}=x_l+F_l(x_l)`

### 2. Dilution

Après de nombreuses additions, une information utile d’une couche ancienne reste présente mais mélangée à beaucoup de transformations ultérieures.

### 3. États de profondeur

Conserver certains x_j fournit des points de récupération le long de la profondeur, analogues à des checkpoints informationnels.

### 4. Scores sur la profondeur

Une requête de couche courante peut scorer les états antérieurs, normaliser les scores et mélanger les valeurs correspondantes.

### 5. Blocage

Stocker chaque couche coûte cher. Regrouper les couches en blocs réduit le nombre de checkpoints mais rend la récupération plus grossière.

### 6. Ce que cela ne prouve pas

Une pondération élevée d’une couche indique son influence dans ce module, pas une explication complète du raisonnement du modèle.

## Exemple démontré

Scores de profondeur [0;1;2] donnent softmax ≈ [0,09;0,24;0,67]. Le mélange privilégie le troisième checkpoint tout en conservant 33 % des deux autres.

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

AttnRes est présenté comme mécanisme de cours et étude de cas rapportée; ses détails exacts dans Kimi K3 nécessitent une source primaire.
