# Teacher guide — The complete pre-training pipeline

**Duration:** 120 minutes<br>
**Positioning:** Connect raw data, filtering, tokenization, batches, targets, loss, updates, and the base model.<br>
**Expected evidence:** Established mechanisms; numerical simplifications are pedagogical.

## Observable outcomes and preparation

- Trace one example from raw data to a batch.
- Build one-token-shifted targets.
- Separate pre-training, post-training, and evaluation.

Before class, the instructor runs the worked case and lab, prints the exercise packet, prepares a four-column board—assumption, prediction, observation, delta—and checks that every mathematical notation is paired with dimensions. The demonstration must not become slide reading.

## Diagnostic

1. Explain in one sentence: **Collect without accepting everything**. What observation would falsify your explanation?
2. Explain in one sentence: **Tokenize**. What observation would falsify your explanation?
3. Explain in one sentence: **Build inputs and targets**. What observation would falsify your explanation?

**Teaching decision:** if two of three answers remain nominal or lack a validity condition, rebuild the vocabulary with a numerical example before any formula. A fluent but unfalsifiable answer does not count as mastery.

## Timed plan

| Time | Activity | Observable evidence |
|---|---|---|
| 0–10 min | Individual diagnostic, then pair comparison | Three answers and one named uncertainty |
| 10–25 min | Situation and vocabulary | Annotated input → state → output diagram |
| 25–55 min | Develop the mechanism on the board | Shapes, assumptions, and intermediate calculation visible |
| 55–75 min | Worked case with deliberate errors | Reasoned correction, not only the right number |
| 75–95 min | Causal lab: predict, change one variable, run | Prediction / observation / delta table |
| 95–112 min | Exercises 1 and 2 with peer correction | Retained artifact and applied rubric |
| 112–120 min | Exit ticket and transfer | Mechanism, boundary, next experiment |

## Teaching notes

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

### Running the worked case

“Maya reads a book” becomes five tokens. The batch uses the first four as inputs and the last four as targets. If the model assigns 0.25 to the correct target, positional loss is −log(0.25) ≈ 1.386.

Do not reveal the result at once. Ask learners to predict the next operation, its shape, and the expected sign. After each line ask: “What changed? What stayed fixed? Which assumption did we use?” A calculation error repaired with a causal chain is worth more than a guessed result.

### Lab protocol

1. Write a qualitative and, where possible, numerical prediction before touching a control.
2. Change one variable only; retain a capture or record initial and final values.
3. Explain the delta through the mechanism, not “the tool did that.”
4. Test one boundary value and state where the model stops representing a real system.

## Misconceptions

| # | Observable misconception | Grounded correction | Probe |
|---|---|---|---|
| 1 | “Collect without accepting everything guarantees the outcome without assumptions or measurement.” | Raw data contains duplicates, secrets, spam, and uneven quality. Filtering, deduplication, licensing, and provenance are design steps, not late cleanup. | Ask for a counterexample, then restate the mechanism with its validity condition. |
| 2 | “Tokenize guarantees the outcome without assumptions or measurement.” | The tokenizer turns text into IDs. “A cat sleeps” becomes a token sequence whose boundaries do not always match words. | Ask for a counterexample, then restate the mechanism with its validity condition. |
| 3 | “Build inputs and targets guarantees the outcome without assumptions or measurement.” | For sequence [A,B,C,D], input is [A,B,C] and target [B,C,D]. Each position learns to predict the next token without seeing the future. | Ask for a counterexample, then restate the mechanism with its validity condition. |

> **Boundary to maintain:** A teaching pipeline omits distributed storage, security, data policies, and many production quality controls.

## Probing questions

1. If we remove or reverse **Collect without accepting everything**, which output changes first, and what observation would show it?
2. If we remove or reverse **Tokenize**, which output changes first, and what observation would show it?
3. If we remove or reverse **Build inputs and targets**, which output changes first, and what observation would show it?
4. If we remove or reverse **Form batches**, which output changes first, and what observation would show it?
5. If we remove or reverse **Loss and update**, which output changes first, and what observation would show it?
6. If we remove or reverse **Base model and later stages**, which output changes first, and what observation would show it?

## Assessment

| Level | Criterion |
|---|---|
| 0 | Repeats terms without connecting input, transformation, and output. |
| 1 | Describes the chain but checks neither shape nor assumption. |
| 2 | Executes the case, explains the result, and names one limitation. |
| 3 | Transfers to a new case, compares an alternative, and proposes a measurement that could invalidate the choice. |

**Exit threshold:** level 2 on the worked case and at least one exercise; a memorized formula without interpretation remains level 1.

## Observation and remediation protocol

During discussion, the instructor records evidence rather than impressions. Evidence of understanding contains a named object, a justified transformation, and a checkable consequence. If a learner gives the right result without a chain, ask for the preceding line. If the chain is coherent but the result is wrong, preserve the chain and isolate the arithmetic error. If vocabulary from another concept is used, compare both mechanisms in an input, state, output, cost, and boundary table. Remediation targets the first break only: vocabulary, shapes, operation, interpretation, or claim scope. After correction, use a neighboring case with a changed value; success on the same example does not prove transfer. For pair work, assign operator and verifier roles, then swap. The verifier does not supply the answer: they request an assumption, check the shape, and ask what observation could contradict the reasoning. The instructor retains the exit ticket and classifies the dominant break. The next session opens with a three-minute problem aimed at that break instead of repeating the whole lesson.

## Differentiation

- **Support:** provide shapes and the first transformation; let the learner complete interpretation and boundary.
- **Core path:** worked case without result, lab with one assigned variable, diagnostic exercise.
- **Extension:** change one assumption, compare two mechanisms, and define the metric that would decide between them.

## Post-session follow-up

Within twenty-four hours, return each annotated exit ticket with one priority, the exact resource to reopen, and a mini-case different from the worked case. Revision requires three items: a written prediction, a retained trace, and one sentence explaining the delta. At the next session, sample two submissions: one that repaired the break and one that remains ambiguous. Discuss them anonymously, then state the criterion that separates them. Do not use completion rate as evidence of mastery. Evidence of remediation is a correct chain on a new case with a stated boundary. If the same break appears in more than one third of the group, repair the support or demonstration before blaming learners.

Follow-up closes only when the new artifact shows the causal chain, check, and boundary—not merely when a file has been submitted.

## Sources and evidence boundary

- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

> **Scope:** Established mechanisms; numerical simplifications are pedagogical. These references support the session frame; they do not turn a reported product choice into an independently verified result.

## Exit ticket

In no more than six lines: mechanism; calculation or trace; observation; boundary; evidence level; next experiment. The instructor marks one priority causal break for revision.
