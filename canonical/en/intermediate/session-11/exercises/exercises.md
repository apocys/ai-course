# Exercises with solutions — The complete pre-training pipeline

**General instruction:** every answer must show data, transformation, result, one check, and one limitation. A bare number or copied definition is insufficient.

> **Starting data:** “Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.
>
> **Boundary to retain:** A teaching pipeline omits distributed storage, security, data policies, and many production quality controls.

## Exercise 1 — Calculated trace — Collect without accepting everything

Reproduce and annotate the chain `targets = tokens shifted left by one`. Append a sixth token to the five-token sequence. Trace input→target pairs before and after, then state what changes in the batch without claiming that this one example improves the model.

**Deliverable:** a data → operation → result → interpretation table, plus two sentences about the changed value.

<details><summary>Worked solution</summary>

“Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.

**Solved variant:** Five tokens produce four next-token pairs; six tokens produce five. The batch gains one supervised position and one computation step, but quality still depends on filtering, diversity, and many updates.

Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup. The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words. The minimum check covers dimensions, sign, and order of magnitude. If the observed change contradicts the prediction, locate the first operation whose direction changes instead of fixing only the final line.

</details>

### Rubric Exercise 1 — /10

| Criterion | Points |
|---|---:|
| Explicit data and shapes | 2 |
| Traceable calculation | 3 |
| Prediction before variation | 2 |
| Interpretation and check | 2 |
| Named limitation | 1 |

## Exercise 2 — Diagnose a seductive explanation — Build inputs and targets

A colleague claims: « Build inputs and targets proves the system will be accurate, fast, and stable in every context. »

1. Separate mechanism, assumption, observation, and conclusion.
2. Name two correct lesson elements and two unsupported extrapolations.
3. Propose a bounded experiment with controlled variable, metric, and stop threshold.
4. Rewrite the claim as one defensible sentence.

<details><summary>Reasoned solution</summary>

For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future. Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory. A teaching pipeline omits distributed storage, security, data policies, and many production quality controls.

The claim mixes a local relation with a global guarantee. A defensible version states only the observed mechanism, test conditions, and measured metric. Stop the test if shapes become invalid, the metric crosses the declared degradation threshold, or another variable changes.

</details>

### Rubric Exercise 2 — /10

2 points per element: separation, lesson grounding, extrapolations, protocol, and rewrite.

## Exercise 3 — Transfer test between two procedures — Loss and update

You must reproduce the worked case ““Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.” under two conditions. Option A uses the full chain through “Loss and update.” Option B is a transparent baseline that retains “Collect without accepting everything,” calculates the expected output directly, and does not use the compression or adjustment mechanism studied. Build a decision record containing:

- the starting values, changed value, and expected result;
- each option’s mechanism, without slogans;
- a prediction about error, output, or number of steps before execution;
- one case where your preferred procedure loses;
- an A/B protocol, metrics, and rollback threshold;
- a bounded verdict: choose, defer, or reject.

<details><summary>Elements of a strong solution</summary>

Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters. Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination. Established mechanisms; numerical simplifications are pedagogical.

A strong answer does not make the newer mechanism the default winner. It retains a measurable baseline, sets thresholds before testing, and separates component cost from whole-system behavior. The verdict names what remains uncertain and the next evidence that could change it.

</details>

### Rubric Exercise 3 — /15

| Criterion | Points |
|---|---:|
| Framing and baseline | 3 |
| Compared causal chains | 4 |
| Protocol and metrics | 4 |
| Rollback threshold | 2 |
| Bounded verdict | 2 |

## Extension

Repeat Exercise 3 with a new input and target. Double or halve the adjustable value, predict the direction of change, then state which observation would make you abandon the procedure.

## Review before submission

Review the packet as if another group had to reproduce it without speaking to you. Are all starting values or assumptions present? Are shapes or roles stated before operations? Does the prediction truly precede the observation? Is the result translated into behavior rather than left as an isolated number? Did you test a boundary value and identify a stop condition? Does the procedure or architecture choice retain a measurable baseline and a rollback threshold set before the test? Finally, highlight one sentence that states what is established, one that remains a hypothesis, and one measurement that could change your verdict. If any element is missing, the work is not reproducible.

## Reference appendix for correction

### 1. Collect without accepting everything

Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup.

### 2. Tokenize

The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words.

### 3. Build inputs and targets

For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future.

> **Working formula:** `targets = tokens shifted left by one`

### 4. Form batches

Several sequences are grouped into a batch. Padding, masks, and sequence length affect useful computation and memory.

### 5. Loss and update

Logits score possible tokens. Softmax produces probabilities; loss penalizes low probability on the target. Gradients distribute correction across parameters.

> **Working formula:** `loss = −log p(target token)`

### 6. Base model and later stages

Pre-training produces a base model. Instruction tuning and alignment then change behavior. A separate evaluation set measures capability without training contamination.

## Sources and evidence boundary

- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

> **Scope:** Established mechanisms; numerical simplifications are pedagogical. These references support the session frame; they do not turn a reported product choice into an independently verified result.
