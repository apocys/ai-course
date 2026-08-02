# Quiz with answers — Mixture-of-Experts: routing and capacity

### Question 1

Which statement correctly describes “1. Why experts”?

- A. A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost.

---

### Question 2

Which statement correctly describes “2. Router”?

- A. Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.

---

### Question 3

Which statement correctly describes “3. Top-k and mixture”?

- A. Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed.

---

### Question 4

Which statement correctly describes “4. Capacity”?

- A. Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation.

---

### Question 5

Which statement correctly describes “5. Load balancing”?

- A. Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts.

---

### Question 6

Which statement correctly describes “6. Communication”?

- A. Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small. Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. Scores [2.1,1.8,0.2] give softmax about [0.47,0.38,0.15]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** Scores [2.1,1.8,0.2] give softmax about [0.47,0.38,0.15]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy.
