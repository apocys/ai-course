# Exercises with solutions — Pre-training systems and optimization

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `L = −Σ log p(x_t | x_<t)`.

<details><summary>Solution</summary>

The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples. Stable log-softmax subtracts log-sum-exp. Loss then selects the target log-probability. Larger logits matter only relative to others.

</details>

## Exercise 2 — Compute

For logits [2,1,0] and target 0, softmax ≈ [0.665,0.245,0.090], so CE ≈ 0.408. The lab changes learning rate, gradient, and weight, then shows fields required for recovery. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

Distributed performance depends on hardware, network, model size, and implementation; no lab estimate is a benchmark. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: Distributed performance depends on hardware, network, model size, and implementation; no lab estimate is a benchmark. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
