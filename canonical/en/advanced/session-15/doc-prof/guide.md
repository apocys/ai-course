# Teacher guide — Chunking, causality, and parallel prefill

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Established mechanisms; numerical simplifications are pedagogical.

## Observable objectives

- Distinguish prefill and decoding.
- Trace state across chunks.
- Explain causal triangular structure.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Prefill and decode

Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism.

### 2. Naive recurrence

Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.

### 3. Split into chunks

A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk.

### 4. Causal triangle

Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint.

### 5. Incoming and outgoing state

Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality.

### 6. Chunk size

A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware.

## Demonstrated example

For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second.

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

Chunking improves execution; it does not automatically change the information capacity of state.
