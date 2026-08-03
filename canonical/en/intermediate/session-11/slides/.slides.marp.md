---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# The complete pre-training pipeline

Connect raw data, filtering, tokenization, batches, targets, loss, updates, and the base model.

**Applied AI · intermediate · Session 11**

**Learner check — The complete pre-training pipeline:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Trace one example from raw data to a batch.
- Build one-token-shifted targets.
- Separate pre-training, post-training, and evaluation.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Collect without accepting everything
- 2. Tokenize
- 3. Build inputs and targets
- 4. Form batches
- 5. Loss and update
- 6. Base model and later stages

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Collect without accepting everything

Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup.

**Boundary — 1. Collect without accepting everything:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Tokenize

The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words.

**Learner check — 2. Tokenize:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Build inputs and targets

For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future.

`targets = tokens shifted left by one`

**Prediction — 3. Build inputs and targets:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Form batches

Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory.

**Comparison — 4. Form batches:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Loss and update

Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters.

`loss = −log p(target token)`

**Boundary — 5. Loss and update:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Base model and later stages

Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination.

**Learner check — 6. Base model and later stages:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

“Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: “Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/pretraining-pipeline.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future. Annotate every symbol before calculation. -->

---

# Validity boundary

A teaching pipeline omits distributed storage, security, data policies, and many production quality controls.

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

<!-- Instructor notes: Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters. Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination. -->

---

# Synthesis

- Collect without accepting everything
- Tokenize
- Build inputs and targets
- Form batches
- Loss and update
- Base model and later stages

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
