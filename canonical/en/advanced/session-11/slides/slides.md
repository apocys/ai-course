---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Pre-training systems and optimization

Connect the causal objective, cross-entropy, backpropagation, optimizer, mixed precision, parallelism, and checkpoints.

---

# Objectives

- Compute cross-entropy loss.
- Trace gradient, optimizer, and update.
- Explain reliable checkpoint recovery.

---

# Causal map

1. Causal objective → 2. Cross-entropy from logits → 3. Backpropagation → 4. Optimizer → 5. Precision and parallelism → 6. Complete checkpoint

---

# 1. Causal objective

The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples.

## `L = −Σ log p(x_t | x_<t)`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples.

---

# 2. Cross-entropy from logits

Stable log-softmax subtracts log-sum-exp. Loss then selects the target log-probability. Larger logits matter only relative to others.

## `CE(z,y)=−z_y+log Σ exp(z_j)`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Stable log-softmax subtracts log-sum-exp. Loss then selects the target log-probability. Larger logits matter only relative to others.

---

# 3. Backpropagation

The chain rule computes how each parameter contributed to loss. Saved activations consume memory; activation checkpointing trades recomputation for memory.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> The chain rule computes how each parameter contributed to loss. Saved activations consume memory; activation checkpointing trades recomputation for memory.

---

# 4. Optimizer

AdamW combines gradient moments, learning rate, and weight decay. Clipping can bound extreme gradients but does not repair faulty data or architecture.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> AdamW combines gradient moments, learning rate, and weight decay. Clipping can bound extreme gradients but does not repair faulty data or architecture.

---

# 5. Precision and parallelism

BF16 reduces tensor memory without storing every state at full precision. Data parallelism replicates weights; tensor and pipeline parallelism split other dimensions with communication.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> BF16 reduces tensor memory without storing every state at full precision. Data parallelism replicates weights; tensor and pipeline parallelism split other dimensions with communication.

---

# 6. Complete checkpoint

Exact recovery requires weights, optimizer state, scheduler, optional scaler, data position, and random states. A weights-only file is not a complete training checkpoint.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Exact recovery requires weights, optimizer state, scheduler, optional scaler, data position, and random states. A weights-only file is not a complete training checkpoint.

---

# Worked example

For logits [2,1,0] and target 0, softmax ≈ [0.665,0.245,0.090], so CE ≈ 0.408. The lab changes learning rate, gradient, and weight, then shows fields required for recovery.

---

# Causal lab

/interactives/curriculum/optimizer-checkpoint.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

Distributed performance depends on hardware, network, model size, and implementation; no lab estimate is a benchmark.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. Causal objective
- 2. Cross-entropy from logits
- 3. Backpropagation
- 4. Optimizer
- 5. Precision and parallelism
- 6. Complete checkpoint

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
