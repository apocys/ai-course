# Quiz with answers — Pre-training systems and optimization

### Question 1

Which statement correctly describes “1. Causal objective”?

- A. The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** The model maximizes next-token likelihood at every position permitted by the causal mask. Mean loss aggregates valid positions and examples.

---

### Question 2

Which statement correctly describes “2. Cross-entropy from logits”?

- A. Stable log-softmax subtracts log-sum-exp. Loss then selects the target log-probability. Larger logits matter only relative to others.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Stable log-softmax subtracts log-sum-exp. Loss then selects the target log-probability. Larger logits matter only relative to others.

---

### Question 3

Which statement correctly describes “3. Backpropagation”?

- A. The chain rule computes how each parameter contributed to loss. Saved activations consume memory; activation checkpointing trades recomputation for memory.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** The chain rule computes how each parameter contributed to loss. Saved activations consume memory; activation checkpointing trades recomputation for memory.

---

### Question 4

Which statement correctly describes “4. Optimizer”?

- A. AdamW combines gradient moments, learning rate, and weight decay. Clipping can bound extreme gradients but does not repair faulty data or architecture.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** AdamW combines gradient moments, learning rate, and weight decay. Clipping can bound extreme gradients but does not repair faulty data or architecture.

---

### Question 5

Which statement correctly describes “5. Precision and parallelism”?

- A. BF16 reduces tensor memory without storing every state at full precision. Data parallelism replicates weights; tensor and pipeline parallelism split other dimensions with communication.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** BF16 reduces tensor memory without storing every state at full precision. Data parallelism replicates weights; tensor and pipeline parallelism split other dimensions with communication.

---

### Question 6

Which statement correctly describes “6. Complete checkpoint”?

- A. Exact recovery requires weights, optimizer state, scheduler, optional scaler, data position, and random states. A weights-only file is not a complete training checkpoint.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Exact recovery requires weights, optimizer state, scheduler, optional scaler, data position, and random states. A weights-only file is not a complete training checkpoint. Distributed performance depends on hardware, network, model size, and implementation; no lab estimate is a benchmark.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. Distributed performance depends on hardware, network, model size, and implementation; no lab estimate is a benchmark.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** Distributed performance depends on hardware, network, model size, and implementation; no lab estimate is a benchmark.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. For logits [2,1,0] and target 0, softmax ≈ [0.665,0.245,0.090], so CE ≈ 0.408. The lab changes learning rate, gradient, and weight, then shows fields required for recovery.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** For logits [2,1,0] and target 0, softmax ≈ [0.665,0.245,0.090], so CE ≈ 0.408. The lab changes learning rate, gradient, and weight, then shows fields required for recovery.
