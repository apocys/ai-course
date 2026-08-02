---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Synthesis: a hybrid long-context architecture

Assemble training, Q/K/V, memories, caches, experts, and residual paths into complete prefill and decode journeys.

---

# Objectives

- Trace a token’s complete path.
- Justify every component.
- Produce a bounded design verdict.

---

# Causal map

1. Before inference → 2. Input and representation → 3. Sequence mixing → 4. Experts → 5. Depth and output → 6. Prefill then decode

---

# 1. Before inference

Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve.

---

# 2. Input and representation

Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks.

---

# 3. Sequence mixing

A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism.

---

# 4. Experts

Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute.

---

# 5. Depth and output

Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax.

---

# 6. Prefill then decode

Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats.

---

# Worked example

Bounded design: periodic exact-attention layers for faithful retrieval, delta layers between them for fixed state, MLA to reduce per-token cache, MoE for conditional capacity, and spaced depth checkpoints. Verdict depends on quality/latency/memory measurements on the real task.

---

# Causal lab

/interactives/curriculum/cache-mla-comparison.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

There is no universally best assembly. A diagram is a hypothesis; only controlled tests, hardware profiles, and user evaluations establish value.

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

---

# Synthesis

- 1. Before inference
- 2. Input and representation
- 3. Sequence mixing
- 4. Experts
- 5. Depth and output
- 6. Prefill then decode

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
