# Exercises with solutions — Gated DeltaNet and selective forgetting

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `S_t=α_t S_{t−1}+update_t`.

<details><summary>Solution</summary>

Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect. Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.

</details>

## Exercise 2 — Compute

With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
