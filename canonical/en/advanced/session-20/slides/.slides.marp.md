---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Residual streams and attention over depth

Understand residual dilution, retrieval of earlier states, and depth-checkpoint trade-offs.

**Applied AI · advanced · Session 20**

**Learner check — Residual streams and attention over depth:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Trace a residual stream.
- Compute a depth mixture.
- Evaluate storage cost.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Residual connection
- 2. Dilution
- 3. Depth states
- 4. Depth scores
- 5. Blocking
- 6. What this does not prove

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Residual connection

A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training.

`x_{l+1}=x_l+F_l(x_l)`

**Boundary — 1. Residual connection:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Dilution

After many additions, useful information from an old layer remains present but mixed with many later transformations.

**Learner check — 2. Dilution:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: After many additions, useful information from an old layer remains present but mixed with many later transformations. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Depth states

Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints.

**Prediction — 3. Depth states:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Depth scores

A current-layer query can score earlier states, normalize scores, and mix corresponding values.

**Comparison — 4. Depth scores:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: A current-layer query can score earlier states, normalize scores, and mix corresponding values. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Blocking

Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser.

**Boundary — 5. Blocking:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. What this does not prove

High weight on a layer indicates influence in this module, not a complete explanation of model reasoning.

**Learner check — 6. What this does not prove:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: High weight on a layer indicates influence in this module, not a complete explanation of model reasoning. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/moe-attnres.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training. Annotate every symbol before calculation. -->

---

# Validity boundary

AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 15.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser. High weight on a layer indicates influence in this module, not a complete explanation of model reasoning. -->

---

# Synthesis

- Residual connection
- Dilution
- Depth states
- Depth scores
- Blocking
- What this does not prove

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
