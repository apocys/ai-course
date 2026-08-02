---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Gated DeltaNet and selective forgetting

Add decay and write gates to correctable memory.

---

# Objectives

- Compute decay.
- Interpret a write gate.
- Compare with state-space principles.

---

# Causal map

1. Why forget → 2. Decay gate → 3. Write gate → 4. Stability → 5. Effective capacity → 6. Connection to Mamba

---

# 1. Why forget

Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect.

---

# 2. Decay gate

Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.

## `S_t=α_t S_{t−1}+update_t`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.

---

# 3. Write gate

β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change.

---

# 4. Stability

Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative.

---

# 5. Effective capacity

Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan.

---

# 6. Connection to Mamba

Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation.

---

# Worked example

With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error.

---

# Causal lab

/interactives/curriculum/chunk-gate-memory.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. Why forget
- 2. Decay gate
- 3. Write gate
- 4. Stability
- 5. Effective capacity
- 6. Connection to Mamba

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
