# Teacher guide — KV cache, recurrent memory, MLA, and low rank

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Mixed: established mechanisms + source-reported Kimi K3-style choices.

## Observable objectives

- Compute KV-cache growth.
- Compare MLA and fixed state.
- Distinguish architectural low rank from LoRA.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Standard KV cache

Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length.

`bytes≈tokens×layers×2×heads×d_head×bytes/value`

### 2. Fixed recurrent state

A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.

### 3. MLA

Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower.

### 4. Low-rank factorization

A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions.

`W≈AB, A∈R^{d×r}, B∈R^{r×m}`

### 5. MLA is not fixed memory

MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters.

### 6. Low rank is not LoRA

LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path.

## Demonstrated example

With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes ≈ 1 GiB. Quartering latent width reduces the per-token term, not linear growth.

## Misconceptions to intercept

- A known formula does not guarantee a precise product implementation.
- A fixed state is neither perfect nor infinite.
- A visualization explains local causality, not all model behavior.

## Assessment rubric

- 0: repeats vocabulary without a causal chain
- 1: traces the mechanism with help
- 2: computes and explains one limitation
- 3: compares an alternative and classifies evidence

## Honest boundary

Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint.
