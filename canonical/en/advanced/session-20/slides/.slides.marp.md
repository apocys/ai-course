---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Residual streams and attention over depth

Understand residual dilution, retrieval of earlier states, and depth-checkpoint trade-offs.

---

# Objectives

- Trace a residual stream.
- Compute a depth mixture.
- Evaluate storage cost.

---

# Causal map

1. Residual connection → 2. Dilution → 3. Depth states → 4. Depth scores → 5. Blocking → 6. What this does not prove

---

# 1. Residual connection

A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training.

## `x_{l+1}=x_l+F_l(x_l)`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training.

---

# 2. Dilution

After many additions, useful information from an old layer remains present but mixed with many later transformations.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> After many additions, useful information from an old layer remains present but mixed with many later transformations.

---

# 3. Depth states

Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints.

---

# 4. Depth scores

A current-layer query can score earlier states, normalize scores, and mix corresponding values.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A current-layer query can score earlier states, normalize scores, and mix corresponding values.

---

# 5. Blocking

Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser.

---

# 6. What this does not prove

High weight on a layer indicates influence in this module, not a complete explanation of model reasoning.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> High weight on a layer indicates influence in this module, not a complete explanation of model reasoning.

---

# Worked example

Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two.

---

# Causal lab

/interactives/curriculum/moe-attnres.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source.

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

---

# Synthesis

- 1. Residual connection
- 2. Dilution
- 3. Depth states
- 4. Depth scores
- 5. Blocking
- 6. What this does not prove

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
