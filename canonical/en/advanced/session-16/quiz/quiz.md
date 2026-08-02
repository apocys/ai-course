# Quiz with answers — Gated DeltaNet and selective forgetting

### Question 1

Which statement correctly describes “1. Why forget”?

- A. Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect.

---

### Question 2

Which statement correctly describes “2. Decay gate”?

- A. Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.

---

### Question 3

Which statement correctly describes “3. Write gate”?

- A. β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change.

---

### Question 4

Which statement correctly describes “4. Stability”?

- A. Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative.

---

### Question 5

Which statement correctly describes “5. Effective capacity”?

- A. Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan.

---

### Question 6

Which statement correctly describes “6. Connection to Mamba”?

- A. Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation. The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error.
