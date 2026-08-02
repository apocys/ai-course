# Quiz with answers — Chunking, causality, and parallel prefill

### Question 1

Which statement correctly describes “1. Prefill and decode”?

- A. Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism.

---

### Question 2

Which statement correctly describes “2. Naive recurrence”?

- A. Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.

---

### Question 3

Which statement correctly describes “3. Split into chunks”?

- A. A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk.

---

### Question 4

Which statement correctly describes “4. Causal triangle”?

- A. Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint.

---

### Question 5

Which statement correctly describes “5. Incoming and outgoing state”?

- A. Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality.

---

### Question 6

Which statement correctly describes “6. Chunk size”?

- A. A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware. Chunking improves execution; it does not automatically change the information capacity of state.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. Chunking improves execution; it does not automatically change the information capacity of state.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** Chunking improves execution; it does not automatically change the information capacity of state.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second.
