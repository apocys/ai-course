# Exercises with solutions — Linear attention and fixed-size matrix memory

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `q·k=Σqᵢkᵢ`.

<details><summary>Solution</summary>

A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications. A dot product summarizes vector alignment in one number. It compares a query and a key.

</details>

## Exercise 2 — Compute

With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
