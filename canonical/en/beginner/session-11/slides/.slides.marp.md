---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# How a model learns from examples

Follow a complete learning loop without advanced math: example, prediction, error, small adjustment, repetition.

**Applied AI · beginner · Session 11**

**Learner check — How a model learns from examples:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Distinguish model training from model use.
- Explain the role of examples, error, and parameters.
- Run one simple numerical update.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. An example and a target
- 2. The prediction
- 3. Measure the error
- 4. Adjust one parameter
- 5. Repeat across many examples
- 6. Training ≠ conversation

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. An example and a target

An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal.

**Boundary — 1. An example and a target:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. The prediction

The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern.

**Learner check — 2. The prediction:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Measure the error

A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth.

`error = target − prediction`

**Prediction — 3. Measure the error:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Adjust one parameter

A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting.

`new weight = old weight + learning rate × error`

**Comparison — 4. Adjust one parameter:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Repeat across many examples

One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities.

**Boundary — 5. Repeat across many examples:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Training ≠ conversation

During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights.

**Learner check — 6. Training ≠ conversation:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

With weight 0.4, input 2, and target 1: prediction 0.8, error 0.2. With learning rate 0.1, the weight increases slightly. The lab shows the new prediction moving closer to 1.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: With weight 0.4, input 2, and target 1: prediction 0.8, error 0.2. With learning rate 0.1, the weight increases slightly. The lab shows the new prediction moving closer to 1. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/training-step.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth. Annotate every symbol before calculation. -->

---

# Validity boundary

This one-weight loop is a teaching model. Real models have many parameters, gradients, and optimizers.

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

<!-- Instructor notes: One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities. During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights. -->

---

# Synthesis

- An example and a target
- The prediction
- Measure the error
- Adjust one parameter
- Repeat across many examples
- Training ≠ conversation

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
