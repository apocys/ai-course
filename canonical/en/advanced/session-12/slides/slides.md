---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Q/K/V attention: from projections to causal output

Compute complete attention: W_Q, W_K, W_V, scores, √d_head, causal mask, softmax, value mixture, multi-head concatenation, and output projection.

**Applied AI · advanced · Session 12**

**Learner check — Q/K/V attention: from projections to causal output:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Distinguish query, key, and value.
- Run a complete numerical trace.
- Connect prefill, decode, and KV cache.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Three learned projections
- 2. Query-key compatibility
- 3. Scaling
- 4. Causal mask and softmax
- 5. Weighted value mixture
- 6. Multi-head, projection, and cache

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Three learned projections

Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix.

`Q=XW_Q, K=XW_K, V=XW_V`

**Boundary — 1. Three learned projections:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Query-key compatibility

Dot product q·k measures alignment. In “Maya put down the book… She picked it up”, one head can learn that the query for “She” aligns with the key for “Maya”.

**Learner check — 2. Query-key compatibility:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Dot product q·k measures alignment. In “Maya put down the book… She picked it up”, one head can learn that the query for “She” aligns with the key for “Maya”. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Scaling

As d_head grows, dot products can become large and saturate softmax. Dividing by √d_head keeps a more stable scale.

`S=QKᵀ/√d_head`

**Prediction — 3. Scaling:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: As d_head grows, dot products can become large and saturate softmax. Dividing by √d_head keeps a more stable scale. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Causal mask and softmax

Before softmax, future positions receive −∞. Softmax turns each permitted row into positive weights summing to 1.

`A=softmax(S+causal mask)`

**Comparison — 4. Causal mask and softmax:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Before softmax, future positions receive −∞. Softmax turns each permitted row into positive weights summing to 1. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Weighted value mixture

Output is AV: weights choose how much of each value passes. Scores are not themselves the retrieved content.

`O=AV`

**Boundary — 5. Weighted value mixture:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Output is AV: weights choose how much of each value passes. Scores are not themselves the retrieved content. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Multi-head, projection, and cache

Multiple heads compute different relations, their outputs are concatenated then projected by W_O. During decoding, past K/V are cached; the new query reads that cache without recomputing the prefix.

`MHA(X)=Concat(head₁…head_h)W_O`

**Learner check — 6. Multi-head, projection, and cache:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Multiple heads compute different relations, their outputs are concatenated then projected by W_O. During decoding, past K/V are cached; the new query reads that cache without recomputing the prefix. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

Reduced trace: q=[2,1], keys k_Maya=[1,1], k_book=[0,2]. Raw scores: 3 and 2; with d_head=4, division by √4=2 gives 1.5 and 1. An intermediate 2 × 4 multiplication illustrates the dimension check. Softmax ≈ [0.62,0.38]. Output mixes 62% of v_Maya and 38% of v_book. For an earlier position, the causal mask would remove every future key.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Reduced trace: q=[2,1], keys k_Maya=[1,1], k_book=[0,2]. Raw scores: 3 and 2; with d_head=4, division by √4=2 gives 1.5 and 1. An intermediate 2 × 4 multiplication illustrates the dimension check. Softmax ≈ [0.62,0.38]. Output mixes 62% of v_Maya and 38% of v_book. For an earlier position, the causal mask would remove every future key. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/qkv-attention.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix. Annotate every symbol before calculation. -->

---

# Validity boundary

Attention maps alone do not prove a causal explanation of the model’s overall behavior.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Output is AV: weights choose how much of each value passes. Scores are not themselves the retrieved content. Multiple heads compute different relations, their outputs are concatenated then projected by W_O. During decoding, past K/V are cached; the new query reads that cache without recomputing the prefix. -->

---

# Synthesis

- Three learned projections
- Query-key compatibility
- Scaling
- Causal mask and softmax
- Weighted value mixture
- Multi-head, projection, and cache

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
