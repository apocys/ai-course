---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# The complete pre-training pipeline

Connect raw data, filtering, tokenization, batches, targets, loss, updates, and the base model.

---

# Objectives

- Trace one example from raw data to a batch.
- Build one-token-shifted targets.
- Separate pre-training, post-training, and evaluation.

---

# Causal map

1. Collect without accepting everything → 2. Tokenize → 3. Build inputs and targets → 4. Form batches → 5. Loss and update → 6. Base model and later stages

---

# 1. Collect without accepting everything

Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup.

---

# 2. Tokenize

The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words.

---

# 3. Build inputs and targets

For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future.

## `targets = tokens shifted left by one`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future.

---

# 4. Form batches

Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory.

---

# 5. Loss and update

Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters.

## `loss = −log p(target token)`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters.

---

# 6. Base model and later stages

Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination.

---

# Worked example

“Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.

---

# Causal lab

/interactives/curriculum/pretraining-pipeline.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

A teaching pipeline omits distributed storage, security, data policies, and many production quality controls.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. Collect without accepting everything
- 2. Tokenize
- 3. Build inputs and targets
- 4. Form batches
- 5. Loss and update
- 6. Base model and later stages

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
