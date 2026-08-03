---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# DeltaNet: correcting memory

Replace blind additive writing with read, compare, correct.

**Applied AI · advanced · Session 14**

**Learner check — DeltaNet: correcting memory:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Compute memory error.
- Apply a delta rule.
- Separate fast weights and trained parameters.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Limit of addition
- 2. Read before writing
- 3. Local error
- 4. Delta update
- 5. Fast weights
- 6. Orientations

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Limit of addition

Adding k vᵀ on every occurrence can strengthen an old association instead of replacing it.

**Boundary — 1. Limit of addition:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Adding k vᵀ on every occurrence can strengthen an old association instead of replacing it. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Read before writing

Memory first predicts the current value associated with the key. This read makes correction depend on what is already stored.

`v̂=Sᵀk`

**Learner check — 2. Read before writing:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Memory first predicts the current value associated with the key. This read makes correction depend on what is already stored. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Local error

Difference v−v̂ shows what is missing or must be erased. Zero error avoids unnecessary rewriting.

`e=v−v̂`

**Prediction — 3. Local error:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Difference v−v̂ shows what is missing or must be erased. Zero error avoids unnecessary rewriting. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Delta update

Correction β k eᵀ mostly changes the direction selected by the key. β controls write strength.

`S←S+βk(v−Sᵀk)ᵀ`

**Comparison — 4. Delta update:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Correction β k eᵀ mostly changes the direction selected by the key. β controls write strength. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Fast weights

S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters.

**Boundary — 5. Fast weights:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Orientations

Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes.

**Learner check — 6. Orientations:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

If S reads [0.6,0.2] for target [1,0], error [0.4,−0.2] drives only the missing correction, unlike fully adding the target again.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: If S reads [0.6,0.2] for target [1,0], error [0.4,−0.2] drives only the missing correction, unlike fully adding the target again. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/linear-delta-memory.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Adding k vᵀ on every occurrence can strengthen an old association instead of replacing it. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Memory first predicts the current value associated with the key. This read makes correction depend on what is already stored. Annotate every symbol before calculation. -->

---

# Validity boundary

The delta rule reduces some interference; it does not create unlimited capacity, and stability depends on keys, gates, and normalization.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 9.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters. Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes. -->

---

# Synthesis

- Limit of addition
- Read before writing
- Local error
- Delta update
- Fast weights
- Orientations

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
