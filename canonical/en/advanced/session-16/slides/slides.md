---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Gated DeltaNet and selective forgetting

Add decay and write gates to correctable memory.

**Applied AI · advanced · Session 16**

**Learner check — Gated DeltaNet and selective forgetting:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Compute decay.
- Interpret a write gate.
- Compare with state-space principles.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Why forget
- 2. Decay gate
- 3. Write gate
- 4. Stability
- 5. Effective capacity
- 6. Connection to Mamba

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Why forget

Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect.

**Boundary — 1. Why forget:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Decay gate

Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.

`S_t=α_t S_{t−1}+update_t`

**Learner check — 2. Decay gate:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Write gate

β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change.

**Prediction — 3. Write gate:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Stability

Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative.

**Comparison — 4. Stability:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Effective capacity

Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan.

**Boundary — 5. Effective capacity:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Connection to Mamba

Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation.

**Learner check — 6. Connection to Mamba:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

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

<!-- Instructor notes: Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly. Annotate every symbol before calculation. -->

---

# Validity boundary

The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 11.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan. Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation. -->

---

# Synthesis

- Why forget
- Decay gate
- Write gate
- Stability
- Effective capacity
- Connection to Mamba

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
