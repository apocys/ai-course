---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# KV cache, recurrent memory, MLA, and low rank

Compare three memory budgets and distinguish per-token compression, fixed state, and low-rank factorization.

**Applied AI · advanced · Session 18**

**Learner check — KV cache, recurrent memory, MLA, and low rank:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Compute KV-cache growth.
- Compare MLA and fixed state.
- Distinguish architectural low rank from LoRA.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Standard KV cache
- 2. Fixed recurrent state
- 3. MLA
- 4. Low-rank factorization
- 5. MLA is not fixed memory
- 6. Low rank is not LoRA

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Standard KV cache

Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length.

`bytes≈tokens×layers×2×heads×d_head×bytes/value`

**Boundary — 1. Standard KV cache:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Fixed recurrent state

A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.

**Learner check — 2. Fixed recurrent state:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. MLA

Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower.

**Prediction — 3. MLA:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Low-rank factorization

A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions.

`W≈AB, A∈R^{d×r}, B∈R^{r×m}`

**Comparison — 4. Low-rank factorization:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. MLA is not fixed memory

MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters.

**Boundary — 5. MLA is not fixed memory:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Low rank is not LoRA

LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path.

**Learner check — 6. Low rank is not LoRA:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes = 536,870,912 bytes = 512 MiB (0.5 GiB). Quartering latent width reduces the per-token term, not linear growth.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes = 536,870,912 bytes = 512 MiB (0.5 GiB). Quartering latent width reduces the per-token term, not linear growth. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/cache-mla-comparison.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length. Annotate every symbol before calculation. -->

---

# Validity boundary

Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 13.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters. LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path. -->

---

# Synthesis

- Standard KV cache
- Fixed recurrent state
- MLA
- Low-rank factorization
- MLA is not fixed memory
- Low rank is not LoRA

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
