# Exercises with solutions — Kimi Delta Attention: a bounded case study

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `input → state → output`.

<details><summary>Solution</summary>

Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product. Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity.

</details>

## Exercise 2 — Compute

For vector gate [0.9,0.2], the first channel retains almost all its trace while the second forgets quickly. The same delta correction can therefore have different temporal effects by channel. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

Exact Kimi K3 specifications are not claimed as verified in this lesson; they require an identifiable primary publication. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: Exact Kimi K3 specifications are not claimed as verified in this lesson; they require an identifiable primary publication. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
