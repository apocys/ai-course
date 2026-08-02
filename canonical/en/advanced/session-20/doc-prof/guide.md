# Teacher guide — Residual streams and attention over depth

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Mixed: established mechanisms + source-reported Kimi K3-style choices.

## Observable objectives

- Trace a residual stream.
- Compute a depth mixture.
- Evaluate storage cost.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Residual connection

A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training.

`x_{l+1}=x_l+F_l(x_l)`

### 2. Dilution

After many additions, useful information from an old layer remains present but mixed with many later transformations.

### 3. Depth states

Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints.

### 4. Depth scores

A current-layer query can score earlier states, normalize scores, and mix corresponding values.

### 5. Blocking

Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser.

### 6. What this does not prove

High weight on a layer indicates influence in this module, not a complete explanation of model reasoning.

## Demonstrated example

Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two.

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

AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source.
