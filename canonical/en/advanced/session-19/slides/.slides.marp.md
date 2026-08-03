---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Mixture-of-Experts: routing and capacity

Trace router scores, top-k, shared/routed experts, capacity, and communication.

**Applied AI · advanced · Session 19**

**Learner check — Mixture-of-Experts: routing and capacity:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Run top-k routing.
- Diagnose overload.
- Separate total and active parameters.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Why experts
- 2. Router
- 3. Top-k and mixture
- 4. Capacity
- 5. Load balancing
- 6. Communication

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Why experts

A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost.

**Boundary — 1. Why experts:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Router

Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.

**Learner check — 2. Router:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Top-k and mixture

Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed.

**Prediction — 3. Top-k and mixture:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Capacity

Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation.

**Comparison — 4. Capacity:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Load balancing

Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts.

**Boundary — 5. Load balancing:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Communication

Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small.

**Learner check — 6. Communication:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

Scores [2.1,1.8,0.2] give softmax about [0.529,0.392,0.079]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Scores [2.1,1.8,0.2] give softmax about [0.529,0.392,0.079]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/moe-attnres.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories. Annotate every symbol before calculation. -->

---

# Validity boundary

Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 14.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts. Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small. -->

---

# Synthesis

- Why experts
- Router
- Top-k and mixture
- Capacity
- Load balancing
- Communication

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
