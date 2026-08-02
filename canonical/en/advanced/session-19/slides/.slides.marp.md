---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Mixture-of-Experts: routing and capacity

Trace router scores, top-k, shared/routed experts, capacity, and communication.

---

# Objectives

- Run top-k routing.
- Diagnose overload.
- Separate total and active parameters.

---

# Causal map

1. Why experts → 2. Router → 3. Top-k and mixture → 4. Capacity → 5. Load balancing → 6. Communication

---

# 1. Why experts

A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost.

---

# 2. Router

Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.

---

# 3. Top-k and mixture

Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed.

---

# 4. Capacity

Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation.

---

# 5. Load balancing

Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts.

---

# 6. Communication

Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small.

---

# Worked example

Scores [2.1,1.8,0.2] give softmax about [0.47,0.38,0.15]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy.

---

# Causal lab

/interactives/curriculum/moe-attnres.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached.

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

---

# Synthesis

- 1. Why experts
- 2. Router
- 3. Top-k and mixture
- 4. Capacity
- 5. Load balancing
- 6. Communication

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
