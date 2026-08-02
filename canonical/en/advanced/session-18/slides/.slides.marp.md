---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# KV cache, recurrent memory, MLA, and low rank

Compare three memory budgets and distinguish per-token compression, fixed state, and low-rank factorization.

---

# Objectives

- Compute KV-cache growth.
- Compare MLA and fixed state.
- Distinguish architectural low rank from LoRA.

---

# Causal map

1. Standard KV cache → 2. Fixed recurrent state → 3. MLA → 4. Low-rank factorization → 5. MLA is not fixed memory → 6. Low rank is not LoRA

---

# 1. Standard KV cache

Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length.

## `bytes≈tokens×layers×2×heads×d_head×bytes/value`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length.

---

# 2. Fixed recurrent state

A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.

---

# 3. MLA

Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower.

---

# 4. Low-rank factorization

A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions.

## `W≈AB, A∈R^{d×r}, B∈R^{r×m}`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions.

---

# 5. MLA is not fixed memory

MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters.

---

# 6. Low rank is not LoRA

LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path.

---

# Worked example

With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes ≈ 1 GiB. Quartering latent width reduces the per-token term, not linear growth.

---

# Causal lab

/interactives/curriculum/cache-mla-comparison.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint.

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

---

# Synthesis

- 1. Standard KV cache
- 2. Fixed recurrent state
- 3. MLA
- 4. Low-rank factorization
- 5. MLA is not fixed memory
- 6. Low rank is not LoRA

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
