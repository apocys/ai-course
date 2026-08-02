---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# DeltaNet: correcting memory

Replace blind additive writing with read, compare, correct.

---

# Objectives

- Compute memory error.
- Apply a delta rule.
- Separate fast weights and trained parameters.

---

# Causal map

1. Limit of addition → 2. Read before writing → 3. Local error → 4. Delta update → 5. Fast weights → 6. Orientations

---

# 1. Limit of addition

Adding k vᵀ on every occurrence can strengthen an old association instead of replacing it.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Adding k vᵀ on every occurrence can strengthen an old association instead of replacing it.

---

# 2. Read before writing

Memory first predicts the current value associated with the key. This read makes correction depend on what is already stored.

## `v̂=Sᵀk`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Memory first predicts the current value associated with the key. This read makes correction depend on what is already stored.

---

# 3. Local error

Difference v−v̂ shows what is missing or must be erased. Zero error avoids unnecessary rewriting.

## `e=v−v̂`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Difference v−v̂ shows what is missing or must be erased. Zero error avoids unnecessary rewriting.

---

# 4. Delta update

Correction β k eᵀ mostly changes the direction selected by the key. β controls write strength.

## `S←S+βk(v−Sᵀk)ᵀ`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Correction β k eᵀ mostly changes the direction selected by the key. β controls write strength.

---

# 5. Fast weights

S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters.

---

# 6. Orientations

Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes.

---

# Worked example

If S reads [0.6,0.2] for target [1,0], error [0.4,−0.2] drives only the missing correction, unlike fully adding the target again.

---

# Causal lab

/interactives/curriculum/linear-delta-memory.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

The delta rule reduces some interference; it does not create unlimited capacity, and stability depends on keys, gates, and normalization.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. Limit of addition
- 2. Read before writing
- 3. Local error
- 4. Delta update
- 5. Fast weights
- 6. Orientations

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
