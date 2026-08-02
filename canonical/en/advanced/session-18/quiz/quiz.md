# Quiz with answers — KV cache, recurrent memory, MLA, and low rank

### Question 1

Which statement correctly describes “1. Standard KV cache”?

- A. Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length.

---

### Question 2

Which statement correctly describes “2. Fixed recurrent state”?

- A. A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.

---

### Question 3

Which statement correctly describes “3. MLA”?

- A. Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower.

---

### Question 4

Which statement correctly describes “4. Low-rank factorization”?

- A. A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions.

---

### Question 5

Which statement correctly describes “5. MLA is not fixed memory”?

- A. MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters.

---

### Question 6

Which statement correctly describes “6. Low rank is not LoRA”?

- A. LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path.
- B. The mechanism removes every capacity limit and every error.
- C. It is only an interface change with no causal effect.
- D. The formula guarantees a named product’s performance.

**Answer : A.** LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path. Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint.

---

### Question 7

Which conclusion respects this session’s limitation?

- A. Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint.
- B. The mechanism guarantees infinite, exact, free context.
- C. The diagram alone proves user value.
- D. Every implementation with the same name has identical performance.

**Answer : A.** Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint.

---

### Question 8

Which example is actually calculated or traced in this session?

- A. With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes ≈ 1 GiB. Quartering latent width reduces the per-token term, not linear growth.
- B. A benchmark promise without hardware or protocol.
- C. A product claim without a primary source.
- D. An analogy without variables or an observable result.

**Answer : A.** With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes ≈ 1 GiB. Quartering latent width reduces the per-token term, not linear growth.
