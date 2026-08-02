# Guide du professeur — Chunking, causalité et préfill parallèle

## Cadre

- Durée: 90 minutes
- Prérequis: session précédente, algèbre indiquée dans la leçon
- Preuve: Mécanismes établis; les simplifications numériques sont pédagogiques.

## Objectifs observables

- Distinguer préfill et décodage.
- Tracer l’état entre chunks.
- Expliquer le triangle causal.

## Déroulé

1. 0–10 min — diagnostic et vocabulaire
2. 10–35 min — mécanisme au tableau, formes avant formules
3. 35–55 min — exemple calculé en binôme
4. 55–75 min — laboratoire causal; changer une variable à la fois
5. 75–90 min — exercices, correction et ticket de sortie

## Notes conceptuelles

### 1. Préfill et décodage

Le préfill traite un prompt entier; le décodage ajoute ensuite un token à la fois. Ils partagent le mécanisme mais n’offrent pas le même parallélisme.

### 2. Récurrence naïve

Une mise à jour S_t dépend de S_{t−1}; exécuter strictement token après token sous-utilise les grandes opérations matricielles du GPU.

### 3. Découper en chunks

Un chunk contient plusieurs tokens. Le système calcule en parallèle les interactions internes autorisées, puis transmet un état résumé au chunk suivant.

### 4. Triangle causal

Dans un chunk, le token i ne lit que les positions ≤i. Une matrice triangulaire inférieure matérialise cette contrainte.

### 5. État entrant et sortant

Chaque chunk lit l’état accumulé avant lui et produit les sorties locales plus un nouvel état. Les frontières ne doivent perdre ni ordre ni causalité.

### 6. Taille du chunk

Un grand chunk augmente le travail parallèle et la mémoire temporaire; un petit chunk augmente les transitions récurrentes. Le bon point dépend du matériel.

## Exemple démontré

Pour 8 tokens en chunks de 4, le premier calcule un triangle 4×4 puis transmet S₄. Le second reçoit S₄, calcule son triangle local et produit S₈. Aucun token du premier bloc ne peut lire le second.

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

Le chunking améliore l’exécution; il ne change pas automatiquement la capacité informationnelle de l’état.
