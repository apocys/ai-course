# Teacher guide — The complete pre-training pipeline

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Established mechanisms; numerical simplifications are pedagogical.

## Observable objectives

- Trace one example from raw data to a batch.
- Build one-token-shifted targets.
- Separate pre-training, post-training, and evaluation.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Collect without accepting everything

Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup.

### 2. Tokenize

The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words.

### 3. Build inputs and targets

For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future.

`targets = tokens shifted left by one`

### 4. Form batches

Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory.

### 5. Loss and update

Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters.

`loss = −log p(target token)`

### 6. Base model and later stages

Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination.

## Demonstrated example

“Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.

## Misconceptions to intercept

- A known formula does not guarantee a precise product implementation.
- A fixed state is neither perfect nor infinite.
- A visualization explains local causality, not all model behavior.

## Assessment rubric

- 0: repeats vocabulary without a causal chain
- 1: traces the mechanism with help
- 2: computes and explains one limitation
- 3: compares an alternative and classifies evidence

## Honest boundary

A teaching pipeline omits distributed storage, security, data policies, and many production quality controls.
