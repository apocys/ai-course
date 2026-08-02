# Teacher guide — Gated DeltaNet and selective forgetting

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Established mechanisms; numerical simplifications are pedagogical.

## Observable objectives

- Compute decay.
- Interpret a write gate.
- Compare with state-space principles.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Why forget

Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect.

### 2. Decay gate

Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.

`S_t=α_t S_{t−1}+update_t`

### 3. Write gate

β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change.

### 4. Stability

Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative.

### 5. Effective capacity

Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan.

### 6. Connection to Mamba

Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation.

## Demonstrated example

With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error.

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

The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable.
