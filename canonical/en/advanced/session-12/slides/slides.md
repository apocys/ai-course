---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Q/K/V attention: from projections to causal output

Compute complete attention: W_Q, W_K, W_V, scores, √d_head, causal mask, softmax, value mixture, multi-head concatenation, and output projection.

---

# Objectives

- Distinguish query, key, and value.
- Run a complete numerical trace.
- Connect prefill, decode, and KV cache.

---

# Causal map

1. Three learned projections → 2. Query-key compatibility → 3. Scaling → 4. Causal mask and softmax → 5. Weighted value mixture → 6. Multi-head, projection, and cache

---

# 1. Three learned projections

Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix.

## `Q=XW_Q, K=XW_K, V=XW_V`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Each representation x produces q=xW_Q, k=xW_K, and v=xW_V. Query expresses what the position seeks; key describes how it can be found; value carries information to mix.

---

# 2. Query-key compatibility

Dot product q·k measures alignment. In “Maya put down the book… She picked it up”, one head can learn that the query for “She” aligns with the key for “Maya”.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Dot product q·k measures alignment. In “Maya put down the book… She picked it up”, one head can learn that the query for “She” aligns with the key for “Maya”.

---

# 3. Scaling

As d_head grows, dot products can become large and saturate softmax. Dividing by √d_head keeps a more stable scale.

## `S=QKᵀ/√d_head`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> As d_head grows, dot products can become large and saturate softmax. Dividing by √d_head keeps a more stable scale.

---

# 4. Causal mask and softmax

Before softmax, future positions receive −∞. Softmax turns each permitted row into positive weights summing to 1.

## `A=softmax(S+causal mask)`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Before softmax, future positions receive −∞. Softmax turns each permitted row into positive weights summing to 1.

---

# 5. Weighted value mixture

Output is AV: weights choose how much of each value passes. Scores are not themselves the retrieved content.

## `O=AV`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Output is AV: weights choose how much of each value passes. Scores are not themselves the retrieved content.

---

# 6. Multi-head, projection, and cache

Multiple heads compute different relations, their outputs are concatenated then projected by W_O. During decoding, past K/V are cached; the new query reads that cache without recomputing the prefix.

## `MHA(X)=Concat(head₁…head_h)W_O`

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Multiple heads compute different relations, their outputs are concatenated then projected by W_O. During decoding, past K/V are cached; the new query reads that cache without recomputing the prefix.

---

# Worked example

Reduced trace: q=[2,1], keys k_Maya=[1,1], k_book=[0,2]. Raw scores: 3 and 2; with d_head=4, division by √4=2 gives 1.5 and 1. An intermediate 2 × 4 multiplication illustrates the dimension check. Softmax ≈ [0.62,0.38]. Output mixes 62% of v_Maya and 38% of v_book. For an earlier position, the causal mask would remove every future key.

---

# Causal lab

/interactives/curriculum/qkv-attention.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

Attention maps alone do not prove a causal explanation of the model’s overall behavior.

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

---

# Synthesis

- 1. Three learned projections
- 2. Query-key compatibility
- 3. Scaling
- 4. Causal mask and softmax
- 5. Weighted value mixture
- 6. Multi-head, projection, and cache

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
