# Exercises with solutions — Chunking, causality, and parallel prefill

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `input → state → output`.

<details><summary>Solution</summary>

Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism. Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.

</details>

## Exercise 2 — Compute

For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

Chunking improves execution; it does not automatically change the information capacity of state. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: Chunking improves execution; it does not automatically change the information capacity of state. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
