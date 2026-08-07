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

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Trace one example from raw data to a batch.
- Build one-token-shifted targets.
- Separate pre-training, post-training, and evaluation.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
RAW TEXT  “Maya reads a book”
      │
      ▼
┌─────────────────┐  duplicates, secrets, spam, licence, provenance
│  filtering      │
└────────┬────────┘
         ▼
┌─────────────────┐  → [7412, 611, 145, 2380, 91]   5 tokens / 4 words
│  tokenization   │
└────────┬────────┘
         ▼
┌─────────────────┐  input  [7412,  611, 145, 2380]
│  shift by one   │  target [ 611,  145, 2380,  91]
└────────┬────────┘
         ▼
┌─────────────────┐  B = 2, T = 4, padding + mask
│  batching       │
└────────┬────────┘
         ▼
 logits (B,T,V) → softmax → loss = −log p(target) → gradients → update
         │
         ▼
 BASE MODEL ──▶ instruction tuning ──▶ alignment      │  SEPARATE eval
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Collect without accepting everything

Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup.

<!-- Instructor notes: Open with a real unfiltered sample on screen (spam, duplicate, a visible API key). Let the room propose rejection rules before you name “deduplication” and “provenance”. -->

---

# Check — Collect without accepting everything

> The same article appears 3,000 times in the raw corpus. Describe the effect on parameters, then say why removing it at filtering costs less than fixing it after training.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Tokenize

The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words.

<!-- Instructor notes: Tokenize the sentence live in an online tokenizer and have them count aloud. The 5-tokens/4-words mismatch must come from their screen, not the slide. -->

---

# Check — Tokenize

> “Maya reads a book” yields 5 tokens for 4 words. Identify the word that got split and explain why a token count above the word count directly changes batch cost.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Build inputs and targets

For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future.

`targets = tokens shifted left by one`

<!-- Instructor notes: Hand out four cards [A][B][C][D] and physically slide the target row by one. Then ask what falls off the edge: that is what explains the lost position. -->

---

# Check — Build inputs and targets

> For [A,B,C,D], write input and target using the shift-left-by-one rule. Then apply a shift of 2: which position loses its target, and why does the shape check fail?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Form batches

Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory.

<!-- Instructor notes: Have them draw the 4+9 batch on grid paper with padded cells hatched. Count 18 then 13 cells together: the mask becomes visually obvious rather than a rule to memorize. -->

---

# Check — Form batches

> A batch holds one 4-token and one 9-token sequence. Give T, the number of padded positions, and say what happens to the mean loss if the mask does not exclude them.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Loss and update

Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters.

`loss = −log p(target token)`

<!-- Instructor notes: Have them sketch −log(p) by hand for p = 0.5 / 0.25 / 0.01. The slope blowing up near zero alone explains why confident errors are so costly. -->

---

# Check — Loss and update

> p(target) = 0.25 gives loss 1.386. Recompute for 0.50 and 0.01, and state how much the penalty grows between 0.25 and 0.01.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Base model and later stages

Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination.

<!-- Instructor notes: Pose the contaminated benchmark as a judgment call, not a definition: “your model jumps from 61 to 89% — what do you check first?” Let the debate run. -->

---

# Check — Base model and later stages

> A question from your evaluation set also appears in the pre-training corpus. Which score becomes uninterpretable, and at which stage of the diagram should the contamination have been blocked?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

“Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
“Maya reads a book” → 5 tokens: [Maya][ reads][ a][ bo][ok] = [7412,611,145,2380,91]

input   = [7412,  611,  145, 2380]     (4 positions)
target  = [ 611,  145, 2380,   91]     (shifted left by 1)

position 3: the model must predict token 2380 (“bo”)
  p(2380) = 0.25  →  loss = −log(0.25) = 1.386   ✅ finite, usable
  if p(2380) = 0.50  →  loss = 0.693             ✅ half the penalty
  if p(2380) = 0.01  →  loss = 4.605             ❌ the model is very surprised

BATCH: sequence A = 4 tokens, sequence B = 9 tokens → T = 9, 5 padded positions
  mean loss WITHOUT mask = sum / 18 positions    ❌ diluted by emptiness
  mean loss WITH mask    = sum / 13 positions    ✅ only real targets

SHAPE CHECK: input (B=2, T=9) → logits (2, 9, V) → targets (2, 9).
A shift of 2 would leave the last position targetless: (2, 8) ≠ (2, 9) → rejected.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Where a pipeline decision gets paid for later

| Stage | Design decision | What breaks if you miss it |
|---|---|---|
| Filtering | Deduplication + provenance | A document repeated 3,000 times is memorized and leaks |
| Tokenization | Vocabulary and boundaries | “book” split into 2 tokens: cost and loss shift silently |
| Batching | Length T, padding, mask | Padding enters the mean loss and distorts the curve |
| Evaluation | Strictly separate set | Contamination: the score measures memory, not capability |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/pretraining-pipeline.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “More data is always better; we will filter at the end.”

Filtering sits at the head of the diagram for a reason: once the 3,000 copies are learned they are spread across every parameter. No later stage removes them — post-training only masks the behavior.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “A falling mean loss proves the model is improving.”

Not if padding is counted: dividing by 18 instead of 13 lowers the mean without a single prediction improving. Always check the denominator before reading the curve.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

A teaching pipeline omits distributed storage, security, data policies, and many production quality controls.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters. Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination. -->

---

# Synthesis

- Collect without accepting everything
- Tokenize
- Build inputs and targets
- Form batches
- Loss and update
- Base model and later stages

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
