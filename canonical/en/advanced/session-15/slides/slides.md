---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Chunking, causality, and parallel prefill

Reconcile recurrent state and GPU parallelism through causal block computation.

**Applied AI · advanced · Session 15**

**Learner check — Chunking, causality, and parallel prefill:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Distinguish prefill and decoding.
- Trace state across chunks.
- Explain causal triangular structure.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Prefill and decode
- 2. Naive recurrence
- 3. Split into chunks
- 4. Causal triangle
- 5. Incoming and outgoing state
- 6. Chunk size

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Prefill and decode

Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism.

**Boundary — 1. Prefill and decode:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Naive recurrence

Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.

**Learner check — 2. Naive recurrence:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Split into chunks

A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk.

**Prediction — 3. Split into chunks:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Causal triangle

Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint.

**Comparison — 4. Causal triangle:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Incoming and outgoing state

Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality.

**Boundary — 5. Incoming and outgoing state:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Chunk size

A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware.

**Learner check — 6. Chunk size:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/chunk-gate-memory.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations. Annotate every symbol before calculation. -->

---

# Validity boundary

Chunking improves execution; it does not automatically change the information capacity of state.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 10.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality. A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware. -->

---

# Synthesis

- Prefill and decode
- Naive recurrence
- Split into chunks
- Causal triangle
- Incoming and outgoing state
- Chunk size

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
