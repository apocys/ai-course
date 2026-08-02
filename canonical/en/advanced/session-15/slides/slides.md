---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Chunking, causality, and parallel prefill

Reconcile recurrent state and GPU parallelism through causal block computation.

---

# Objectives

- Distinguish prefill and decoding.
- Trace state across chunks.
- Explain causal triangular structure.

---

# Causal map

1. Prefill and decode → 2. Naive recurrence → 3. Split into chunks → 4. Causal triangle → 5. Incoming and outgoing state → 6. Chunk size

---

# 1. Prefill and decode

Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism.

---

# 2. Naive recurrence

Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.

---

# 3. Split into chunks

A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk.

---

# 4. Causal triangle

Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint.

---

# 5. Incoming and outgoing state

Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality.

---

# 6. Chunk size

A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware.

---

# Worked example

For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second.

---

# Causal lab

/interactives/curriculum/chunk-gate-memory.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

Chunking improves execution; it does not automatically change the information capacity of state.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. Prefill and decode
- 2. Naive recurrence
- 3. Split into chunks
- 4. Causal triangle
- 5. Incoming and outgoing state
- 6. Chunk size

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
