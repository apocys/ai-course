# Exercises with solutions — Mixture-of-Experts: routing and capacity

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `input → state → output`.

<details><summary>Solution</summary>

A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost. Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.

</details>

## Exercise 2 — Compute

Scores [2.1,1.8,0.2] give softmax about [0.47,0.38,0.15]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
