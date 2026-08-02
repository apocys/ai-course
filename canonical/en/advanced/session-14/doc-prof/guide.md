# Teacher guide — DeltaNet: correcting memory

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Established mechanisms; numerical simplifications are pedagogical.

## Observable objectives

- Compute memory error.
- Apply a delta rule.
- Separate fast weights and trained parameters.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Limit of addition

Adding k vᵀ on every occurrence can strengthen an old association instead of replacing it.

### 2. Read before writing

Memory first predicts the current value associated with the key. This read makes correction depend on what is already stored.

`v̂=Sᵀk`

### 3. Local error

Difference v−v̂ shows what is missing or must be erased. Zero error avoids unnecessary rewriting.

`e=v−v̂`

### 4. Delta update

Correction β k eᵀ mostly changes the direction selected by the key. β controls write strength.

`S←S+βk(v−Sᵀk)ᵀ`

### 5. Fast weights

S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters.

### 6. Orientations

Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes.

## Demonstrated example

If S reads [0.6,0.2] for target [1,0], error [0.4,−0.2] drives only the missing correction, unlike fully adding the target again.

## Misconceptions to intercept

- A known formula does not guarantee a precise product implementation.
- A fixed state is neither perfect nor infinite.
- A visualization explains local causality, not all model behavior.

## Assessment rubric

- 0: repeats vocabulary without a causal chain
- 1: traces the mechanism with help
- 2: computes and explains one limitation
- 3: compares an alternative and classifies evidence

## Honest boundary

The delta rule reduces some interference; it does not create unlimited capacity, and stability depends on keys, gates, and normalization.
