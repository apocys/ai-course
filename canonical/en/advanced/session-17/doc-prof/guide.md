# Teacher guide — Kimi Delta Attention: a bounded case study

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Mixed: established mechanisms + source-reported Kimi K3-style choices.

## Observable objectives

- Explain per-channel decay.
- Assemble the conceptual KDA chain.
- Classify claims by evidence strength.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Established mechanism

Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product.

### 2. Per-channel decay

Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity.

### 3. Delta correction

Target corrects what memory already predicts for the current key. Combining with forgetting avoids both raw accumulation and total inertia.

### 4. Chunkwise execution

Block computation targets parallel prefill while carrying fixed state between blocks. It is an implementation strategy, not proof of quality.

### 5. Source-reported

The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”.

### 6. Evidence habit

Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence.

## Demonstrated example

For vector gate [0.9,0.2], the first channel retains almost all its trace while the second forgets quickly. The same delta correction can therefore have different temporal effects by channel.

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

Exact Kimi K3 specifications are not claimed as verified in this lesson; they require an identifiable primary publication.
