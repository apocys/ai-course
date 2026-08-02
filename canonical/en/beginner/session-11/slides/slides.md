---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# How a model learns from examples

Follow a complete learning loop without advanced math: example, prediction, error, small adjustment, repetition.

---

# Objectives

- Distinguish model training from model use.
- Explain the role of examples, error, and parameters.
- Run one simple numerical update.

---

# Causal map

1. An example and a target → 2. The prediction → 3. Measure the error → 4. Adjust one parameter → 5. Repeat across many examples → 6. Training ≠ conversation

---

# 1. An example and a target

An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal.

---

# 2. The prediction

The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern.

---

# 3. Measure the error

A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth.

## `error = target − prediction`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth.

---

# 4. Adjust one parameter

A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting.

## `new weight = old weight + learning rate × error`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting.

---

# 5. Repeat across many examples

One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities.

---

# 6. Training ≠ conversation

During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights.

---

# Worked example

With weight 0.4, input 2, and target 1: prediction 0.8, error 0.2. With learning rate 0.1, the weight increases slightly. The lab shows the new prediction moving closer to 1.

---

# Causal lab

/interactives/curriculum/training-step.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

This one-weight loop is a teaching model. Real models have many parameters, gradients, and optimizers.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. An example and a target
- 2. The prediction
- 3. Measure the error
- 4. Adjust one parameter
- 5. Repeat across many examples
- 6. Training ≠ conversation

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
