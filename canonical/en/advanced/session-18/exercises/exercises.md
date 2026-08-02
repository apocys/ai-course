# Exercises with solutions — KV cache, recurrent memory, MLA, and low rank

## Exercise 1 — Trace

Reproduce this mechanism, name each state, and verify shapes: `bytes≈tokens×layers×2×heads×d_head×bytes/value`.

<details><summary>Solution</summary>

Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length. A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.

</details>

## Exercise 2 — Compute

With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes ≈ 1 GiB. Quartering latent width reduces the per-token term, not linear growth. Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.

<details><summary>Solution</summary>

Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.

</details>

## Exercise 3 — Decide

Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.

<details><summary>Solution</summary>

Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint. Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.

</details>

## Verification procedure

Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.

## Challenge — Contradiction

A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.

<details><summary>Possible solution</summary>

State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is: Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint. The next proof is a controlled retrieval test with increasing length and interference.

</details>

## Rubric and extension

- 1 point — correct causal chain
- 1 point — reproducible calculation or shapes
- 1 point — explicitly named limitation
- 1 point — concrete next evidence

Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.
