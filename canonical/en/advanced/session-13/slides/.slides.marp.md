---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Linear attention and fixed-size matrix memory

Move from a growing token notebook to a fixed state matrix, then measure reads and interference.

**Applied AI · advanced · Session 13**

**Learner check — Linear attention and fixed-size matrix memory:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Use dot and outer products.
- Write and read a state matrix.
- Diagnose interference.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Matrix foundations
- 2. Dot product
- 3. Outer product
- 4. Reading state
- 5. Fixed memory
- 6. Interference

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Matrix foundations

A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications.

**Boundary — 1. Matrix foundations:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Dot product

A dot product summarizes vector alignment in one number. It compares a query and a key.

`q·k=Σqᵢkᵢ`

**Learner check — 2. Dot product:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: A dot product summarizes vector alignment in one number. It compares a query and a key. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Outer product

Outer product k vᵀ produces a matrix: an associative write linking key and value directions.

`S←S+k vᵀ`

**Prediction — 3. Outer product:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Outer product k vᵀ produces a matrix: an associative write linking key and value directions. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Reading state

A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token.

`y=qᵀS`

**Comparison — 4. Reading state:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Fixed memory

S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary.

**Boundary — 5. Fixed memory:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Interference

Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination.

**Learner check — 6. Interference:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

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

<!-- Instructor notes: A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: A dot product summarizes vector alignment in one number. It compares a query and a key. Annotate every symbol before calculation. -->

---

# Validity boundary

Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 8.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary. Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination. -->

---

# Synthesis

- Matrix foundations
- Dot product
- Outer product
- Reading state
- Fixed memory
- Interference

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
