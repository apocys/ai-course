# Exercises with solutions — Residual streams and attention over depth

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `x_{l+1}=x_l+F_l(x_l)`.

<details><summary>Solution</summary>

A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training. After many additions, useful information from an old layer remains present but mixed with many later transformations.

</details>

## Exercise 2 — Compute

Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
