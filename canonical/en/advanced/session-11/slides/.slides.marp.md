---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Pre-training systems and optimization

Connect the causal objective, cross-entropy, backpropagation, optimizer, mixed precision, parallelism, and checkpoints.

**Applied AI · advanced · Session 11**

**Learner check — Pre-training systems and optimization:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Compute cross-entropy loss.
- Trace gradient, optimizer, and update.
- Explain reliable checkpoint recovery.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Causal objective
- 2. Cross-entropy from logits
- 3. Backpropagation
- 4. Optimizer
- 5. Precision and parallelism
- 6. Complete checkpoint

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Causal objective

The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples.

`L = −Σ log p(x_t | x_<t)`

**Boundary — 1. Causal objective:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Cross-entropy from logits

Stable log-softmax subtracts log-sum-exp. Loss then selects the target log-probability. Larger logits matter only relative to others.

`CE(z,y)=−z_y+log Σ exp(z_j)`

**Learner check — 2. Cross-entropy from logits:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Stable log-softmax subtracts log-sum-exp. Loss then selects the target log-probability. Larger logits matter only relative to others. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Backpropagation

The chain rule computes how each parameter contributed to loss. Saved activations consume memory; activation checkpointing trades recomputation for memory.

**Prediction — 3. Backpropagation:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: The chain rule computes how each parameter contributed to loss. Saved activations consume memory; activation checkpointing trades recomputation for memory. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Optimizer

AdamW combines gradient moments, learning rate, and weight decay. Clipping can bound extreme gradients but does not repair faulty data or architecture.

**Comparison — 4. Optimizer:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: AdamW combines gradient moments, learning rate, and weight decay. Clipping can bound extreme gradients but does not repair faulty data or architecture. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Precision and parallelism

BF16 reduces tensor memory without storing every state at full precision. Data parallelism replicates weights; tensor and pipeline parallelism split other dimensions with communication.

**Boundary — 5. Precision and parallelism:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: BF16 reduces tensor memory without storing every state at full precision. Data parallelism replicates weights; tensor and pipeline parallelism split other dimensions with communication. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Complete checkpoint

Exact recovery requires weights, optimizer state, scheduler, optional scaler, data position, and random states. A weights-only file is not a complete training checkpoint.

**Learner check — 6. Complete checkpoint:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Exact recovery requires weights, optimizer state, scheduler, optional scaler, data position, and random states. A weights-only file is not a complete training checkpoint. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

For logits [2,1,0] and target 0, softmax ≈ [0.665,0.245,0.090], so CE ≈ 0.408. The lab changes learning rate, gradient, and weight, then shows fields required for recovery.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: For logits [2,1,0] and target 0, softmax ≈ [0.665,0.245,0.090], so CE ≈ 0.408. The lab changes learning rate, gradient, and weight, then shows fields required for recovery. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/optimizer-checkpoint.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples. Annotate every symbol before calculation. -->

---

# Validity boundary

Distributed performance depends on hardware, network, model size, and implementation; no lab estimate is a benchmark.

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

<!-- Instructor notes: BF16 reduces tensor memory without storing every state at full precision. Data parallelism replicates weights; tensor and pipeline parallelism split other dimensions with communication. Exact recovery requires weights, optimizer state, scheduler, optional scaler, data position, and random states. A weights-only file is not a complete training checkpoint. -->

---

# Synthesis

- Causal objective
- Cross-entropy from logits
- Backpropagation
- Optimizer
- Precision and parallelism
- Complete checkpoint

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
