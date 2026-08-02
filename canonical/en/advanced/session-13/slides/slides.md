---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Linear attention and fixed-size matrix memory

Move from a growing token notebook to a fixed state matrix, then measure reads and interference.

---

# Objectives

- Use dot and outer products.
- Write and read a state matrix.
- Diagnose interference.

---

# Causal map

1. Matrix foundations → 2. Dot product → 3. Outer product → 4. Reading state → 5. Fixed memory → 6. Interference

---

# 1. Matrix foundations

A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications.

---

# 2. Dot product

A dot product summarizes vector alignment in one number. It compares a query and a key.

## `q·k=Σqᵢkᵢ`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A dot product summarizes vector alignment in one number. It compares a query and a key.

---

# 3. Outer product

Outer product k vᵀ produces a matrix: an associative write linking key and value directions.

## `S←S+k vᵀ`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Outer product k vᵀ produces a matrix: an associative write linking key and value directions.

---

# 4. Reading state

A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token.

## `y=qᵀS`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token.

---

# 5. Fixed memory

S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary.

---

# 6. Interference

Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination.

---

# Worked example

With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory.

---

# Causal lab

/interactives/curriculum/linear-delta-memory.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. Matrix foundations
- 2. Dot product
- 3. Outer product
- 4. Reading state
- 5. Fixed memory
- 6. Interference

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
