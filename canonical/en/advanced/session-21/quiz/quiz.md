# Quiz with answers — Synthesis: a hybrid long-context architecture

### Question 1

Which statement correctly describes “1. Before inference”?

- A. Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve.

---

### Question 2

Which statement correctly describes “2. Input and representation”?

- A. Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks.

---

### Question 3

Which statement correctly describes “3. Sequence mixing”?

- A. A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism.

---

### Question 4

Which statement correctly describes “4. Experts”?

- A. Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute.

---

### Question 5

Which statement correctly describes “5. Depth and output”?

- A. Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax.

---

### Question 6

Which statement correctly describes “6. Prefill then decode”?

- A. Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats. There is no universally best assembly. A diagram is a hypothesis; only controlled tests, hardware profiles, and user evaluations establish value.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. There is no universally best assembly. A diagram is a hypothesis; only controlled tests, hardware profiles, and user evaluations establish value.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** There is no universally best assembly. A diagram is a hypothesis; only controlled tests, hardware profiles, and user evaluations establish value.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. Bounded design: periodic exact-attention layers for faithful retrieval, delta layers between them for fixed state, MLA to reduce per-token cache, MoE for conditional capacity, and spaced depth checkpoints. Verdict depends on quality/latency/memory measurements on the real task.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** Bounded design: periodic exact-attention layers for faithful retrieval, delta layers between them for fixed state, MLA to reduce per-token cache, MoE for conditional capacity, and spaced depth checkpoints. Verdict depends on quality/latency/memory measurements on the real task.
