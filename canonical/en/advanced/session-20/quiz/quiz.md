# Quiz with answers — Residual streams and attention over depth

### Question 1

Which statement correctly describes “1. Residual connection”?

- A. A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training.

---

### Question 2

Which statement correctly describes “2. Dilution”?

- A. After many additions, useful information from an old layer remains present but mixed with many later transformations.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** After many additions, useful information from an old layer remains present but mixed with many later transformations.

---

### Question 3

Which statement correctly describes “3. Depth states”?

- A. Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints.

---

### Question 4

Which statement correctly describes “4. Depth scores”?

- A. A current-layer query can score earlier states, normalize scores, and mix corresponding values.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A current-layer query can score earlier states, normalize scores, and mix corresponding values.

---

### Question 5

Which statement correctly describes “5. Blocking”?

- A. Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser.

---

### Question 6

Which statement correctly describes “6. What this does not prove”?

- A. High weight on a layer indicates influence in this module, not a complete explanation of model reasoning.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** High weight on a layer indicates influence in this module, not a complete explanation of model reasoning. AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two.
