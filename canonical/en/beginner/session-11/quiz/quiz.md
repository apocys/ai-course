# Quiz with answers — How a model learns from examples

### Question 1

Which statement correctly describes “1. An example and a target”?

- A. An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal.

---

### Question 2

Which statement correctly describes “2. The prediction”?

- A. The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern.

---

### Question 3

Which statement correctly describes “3. Measure the error”?

- A. A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth.

---

### Question 4

Which statement correctly describes “4. Adjust one parameter”?

- A. A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting.

---

### Question 5

Which statement correctly describes “5. Repeat across many examples”?

- A. One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities.

---

### Question 6

Which statement correctly describes “6. Training ≠ conversation”?

- A. During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights. This one-weight loop is a teaching model. Real models have many parameters, gradients, and optimizers.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. This one-weight loop is a teaching model. Real models have many parameters, gradients, and optimizers.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** This one-weight loop is a teaching model. Real models have many parameters, gradients, and optimizers.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. With weight 0.4, input 2, and target 1: prediction 0.8, error 0.2. With learning rate 0.1, the weight increases slightly. The lab shows the new prediction moving closer to 1.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** With weight 0.4, input 2, and target 1: prediction 0.8, error 0.2. With learning rate 0.1, the weight increases slightly. The lab shows the new prediction moving closer to 1.
