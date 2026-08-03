---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Synthesis: a hybrid long-context architecture

Assemble training, Q/K/V, memories, caches, experts, and residual paths into complete prefill and decode journeys.

**Applied AI · advanced · Session 21**

**Learner check — Synthesis: a hybrid long-context architecture:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Trace a token’s complete path.
- Justify every component.
- Produce a bounded design verdict.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Before inference
- 2. Input and representation
- 3. Sequence mixing
- 4. Experts
- 5. Depth and output
- 6. Prefill then decode

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Before inference

Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve.

**Boundary — 1. Before inference:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Input and representation

Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks.

**Learner check — 2. Input and representation:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Sequence mixing

A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism.

**Prediction — 3. Sequence mixing:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Experts

Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute.

**Comparison — 4. Experts:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Depth and output

Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax.

**Boundary — 5. Depth and output:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Prefill then decode

Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats.

**Learner check — 6. Prefill then decode:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

Bounded design: periodic exact-attention layers for faithful retrieval, delta layers between them for fixed state, MLA to reduce per-token cache, MoE for conditional capacity, and spaced depth checkpoints. Verdict depends on quality/latency/memory measurements on the real task.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Bounded design: periodic exact-attention layers for faithful retrieval, delta layers between them for fixed state, MLA to reduce per-token cache, MoE for conditional capacity, and spaced depth checkpoints. Verdict depends on quality/latency/memory measurements on the real task. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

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

<!-- Instructor notes: Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks. Annotate every symbol before calculation. -->

---

# Validity boundary

There is no universally best assembly. A diagram is a hypothesis; only controlled tests, hardware profiles, and user evaluations establish value.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 16.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax. Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats. -->

---

# Synthesis

- Before inference
- Input and representation
- Sequence mixing
- Experts
- Depth and output
- Prefill then decode

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
