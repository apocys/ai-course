---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# KV cache, recurrent memory, MLA, and low rank

Compare three memory budgets and distinguish per-token compression, fixed state, and low-rank factorization.

**Applied AI · advanced · Session 18**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Compute KV-cache growth.
- Compare MLA and fixed state.
- Distinguish architectural low rank from LoRA.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
TOKEN t: h_t (d_model = 4096)
      │
      ▼
┌──────────────────┐
│  W_DKV : d → c   │  latent compression (c = 512)
└────────┬─────────┘
         ▼
      c_t  (512 values)   ◀── THE ONLY THING CACHED
         │
   ┌─────┴─────┐
   ▼           ▼
┌───────┐  ┌───────┐
│ W_UK  │  │ W_UV  │  reconstruct c → heads
└───┬───┘  └───┬───┘
    ▼          ▼
   K_t        V_t  ──▶ exact attention over t tokens
───────────────────────────────────────────────────────
CACHE   = t × layers × c × 2 B     ← STILL LINEAR IN t
STATE S = layers × d_k × d_v × 2 B ← constant, never sees t
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Standard KV cache

Each past token retains keys and values per layer. Retrieval is faithful to stored representations, but memory grows with sequence length.

`bytes≈tokens×layers×2×heads×d_head×bytes/value`

<!-- Instructor notes: Have the computation written on the board factor by factor, no calculator, down to 128 KiB/token. Then have them double d_head aloud: the reflex “which factor moves” is the point of this slide. -->

---

# Check — Standard KV cache

> With layers=32, KV heads=8, d_head=128 and BF16, the cache is 128 KiB per token. Recompute that 131,072 factor by factor, then say which factor changes under INT8.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Fixed recurrent state

A matrix state summarizes the past in size independent of token count. It pays for stability with compression and interference.

<!-- Instructor notes: Ask before commenting: “at 524,288 tokens, how big is the state?” The answer “still 1 MiB” must come from the room, not the instructor — that is what makes the trade-off credible afterwards. -->

---

# Check — Fixed recurrent state

> The 1 MiB fixed state does not move between 4,096 and 524,288 tokens. Which quantity does degrade over that range, and when would you notice it in an output?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. MLA

Multi-head Latent Attention compresses each token’s K/V information into a latent representation, then reconstructs useful projections. Cache remains per-token but narrower.

<!-- Instructor notes: Have someone trace the diagram arrow with a marker: what is stored, what is recomputed? Do not move on until the room has pointed at c_t alone. -->

---

# Check — MLA

> MLA caches c_t (512 values) and reconstructs K_t and V_t via W_UK and W_UV. Which cost moves from memory to compute, and at which step — prefill or decode?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Low-rank factorization

A large projection can be factored through bottleneck r. Cost decreases when r is well below original dimensions.

`W≈AB, A∈R^{d×r}, B∈R^{r×m}`

<!-- Instructor notes: Hand out r = 2048 without comment and let the group discover the zero saving. A computed failure beats a stated rule; only then derive the threshold. -->

---

# Check — Low-rank factorization

> For W ∈ R^{4096×4096}, r=512 divides parameters by 4 but r=2048 saves nothing. Derive the threshold r = d·m/(d+m) and explain why it equals exactly 2048 here.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. MLA is not fixed memory

MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters.

<!-- Instructor notes: Provoke the error on purpose: take a show of hands on “is MLA fixed-memory?” before revealing 4 GiB → 16 GiB. The vote makes the correction stick. -->

---

# Check — MLA is not fixed memory

> Going from 131,072 to 524,288 tokens brings MLA back to 16 GiB, the original standard-cache budget. What kind of gain does per-token compression provide — constant or asymptotic?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Low rank is not LoRA

LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path.

<!-- Instructor notes: Write W ≈ AB once on the board and have two columns annotated: “trained from scratch / grafted onto frozen”, “immovable / mergeable”. Same algebra, two columns: that is the whole message. -->

---

# Check — Low rank is not LoRA

> W_DKV and W_UK sit in the model’s forward path and are trained with it; a LoRA adapter adds A and B beside frozen weights. Of the two, which can be removed afterwards without breaking the model?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

With 32 layers, 8 KV heads, d_head=128, BF16, and 4,096 tokens, simplified raw cache is 4,096×32×2×8×128×2 bytes = 536,870,912 bytes = 512 MiB (0.5 GiB). Quartering latent width reduces the per-token term, not linear growth.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
CONFIG: layers=32, KV heads=8, d_head=128, BF16 (2 B/value)

bytes ≈ tokens × layers × 2 × heads × d_head × 2

per token = 32 × 2 × 8 × 128 × 2 = 131,072 B = 128 KiB/token

t = 4,096    → 4,096 × 131,072 = 536,870,912 B = 512 MiB  ✅
t = 131,072  → 131,072 × 131,072 = 17,179,869,184 B = 16 GiB ✅
               (×32 tokens ⇒ ×32 memory: strictly linear)

MLA, latent width ÷ 4 → 32 KiB/token
t = 131,072  → 4 GiB        ✅ 4× less… but still linear
t = 524,288  → 16 GiB       ❌ the constant gain is eaten by ×4 tokens

FIXED STATE (d_k=d_v=128): 32 × 128 × 128 × 2 = 1 MiB
t = 4,096 → 1 MiB ; t = 524,288 → 1 MiB   ← independent of t

LOW RANK: W (4096×4096) = 16,777,216 params.
  r = 512  → 2 × 4096 × 512  =  4,194,304   ✅ ÷4
  r = 2048 → 2 × 4096 × 2048 = 16,777,216   ❌ zero gain (threshold r = d·m/(d+m))

UNIT CHECK: 512 MiB ≠ 512 MB. 1 GiB = 1,024 MiB = 2³⁰ B.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Three memory budgets at 131,072 tokens (32 layers, BF16)

| Mechanism | Memory at 131,072 tokens | What you pay |
|---|---|---|
| Standard KV cache | 16 GiB, O(n) growth | nothing in fidelity: exact recall |
| MLA (c ÷ 4) | 4 GiB, O(n) growth | K/V reconstruction on every read |
| Fixed recurrent state | 1 MiB, constant | compression and inter-token interference |
| Low rank r=512 on W | does not affect the cache | projection capacity capped at r |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/cache-mla-comparison.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “MLA turns the cache into fixed-size memory.”

MLA compresses each cache entry; it does not merge tokens. The cache stays one entry per token: 4 GiB at 131,072 tokens, 16 GiB at 524,288. Only a recurrent state (1 MiB here) is genuinely length-independent.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “The model’s low-rank factorization is just built-in LoRA.”

Same algebra (W ≈ AB), opposite roles. Here A and B are the model’s normal path, trained from scratch and never removable. LoRA adds a trainable low-rank delta beside frozen weights, to adapt after the fact and be merged or switched off at will.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

Simplified formulas omit alignment, quantization, buffers, and sharing details. They compare trends, not promise real footprint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 13.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: MLA compresses each cache entry; it does not necessarily merge all tokens into one state. Length therefore still matters. LoRA adds trainable low-rank matrices to adapt often-frozen weights. Architectural factorization is part of the model’s normal path. -->

---

# Synthesis

- Standard KV cache
- Fixed recurrent state
- MLA
- Low-rank factorization
- MLA is not fixed memory
- Low rank is not LoRA

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
