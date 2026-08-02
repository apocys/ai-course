# Quiz with answers — Q/K/V attention: from projections to causal output

### Question 1

Which statement correctly describes “1. Three learned projections”?

- A. Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix.

---

### Question 2

Which statement correctly describes “2. Query-key compatibility”?

- A. Dot product q·k measures alignment. In “Maya put down the book… She picked it up”, one head can learn that the query for “She” aligns with the key for “Maya”.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Dot product q·k measures alignment. In “Maya put down the book… She picked it up”, one head can learn that the query for “She” aligns with the key for “Maya”.

---

### Question 3

Which statement correctly describes “3. Scaling”?

- A. As d_head grows, dot products can become large and saturate softmax. Dividing by √d_head keeps a more stable scale.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** As d_head grows, dot products can become large and saturate softmax. Dividing by √d_head keeps a more stable scale.

---

### Question 4

Which statement correctly describes “4. Causal mask and softmax”?

- A. Before softmax, future positions receive −∞. Softmax turns each permitted row into positive weights summing to 1.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Before softmax, future positions receive −∞. Softmax turns each permitted row into positive weights summing to 1.

---

### Question 5

Which statement correctly describes “5. Weighted value mixture”?

- A. Output is AV: weights choose how much of each value passes. Scores are not themselves the retrieved content.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Output is AV: weights choose how much of each value passes. Scores are not themselves the retrieved content.

---

### Question 6

Which statement correctly describes “6. Multi-head, projection, and cache”?

- A. Multiple heads compute different relations, their outputs are concatenated then projected by W_O. During decoding, past K/V are cached; the new query reads that cache without recomputing the prefix.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Multiple heads compute different relations, their outputs are concatenated then projected by W_O. During decoding, past K/V are cached; the new query reads that cache without recomputing the prefix. Attention maps alone do not prove a causal explanation of the model’s overall behavior.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. Attention maps alone do not prove a causal explanation of the model’s overall behavior.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** Attention maps alone do not prove a causal explanation of the model’s overall behavior.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. Reduced trace: q=[2,1], keys k_Maya=[1,1], k_book=[0,2]. Raw scores: 3 and 2; with d_head=4, division by √4=2 gives 1.5 and 1. An intermediate 2 × 4 multiplication illustrates the dimension check. Softmax ≈ [0.62,0.38]. Output mixes 62% of v_Maya and 38% of v_book. For an earlier position, the causal mask would remove every future key.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** Reduced trace: q=[2,1], keys k_Maya=[1,1], k_book=[0,2]. Raw scores: 3 and 2; with d_head=4, division by √4=2 gives 1.5 and 1. An intermediate 2 × 4 multiplication illustrates the dimension check. Softmax ≈ [0.62,0.38]. Output mixes 62% of v_Maya and 38% of v_book. For an earlier position, the causal mask would remove every future key.
