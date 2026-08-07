---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Synthesis: a hybrid long-context architecture

Assemble training, Q/K/V, memories, caches, experts, and residual paths into complete prefill and decode journeys.

**Applied AI · advanced · Session 21**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Trace a token’s complete path.
- Justify every component.
- Produce a bounded design verdict.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
BEFORE: pre-training freezes embeddings, W_Q/K/V, routers, gates
════════════════════════════════════════════════════════════════
 text ─▶ tokens ─▶ embeddings ─▶ RESIDUAL STREAM x₀
                                        │
 ┌────────────────────────────────────────▼──────────────────────┐
 │ BLOCK ×48   (pattern: 3 delta layers, then 1 exact)           │
 │  ┌───────────────┐         ┌───────────────┐                  │
 │  │ SEQUENCE MIX  │  or     │ MLA ATTENTION │ ← c_t cache      │
 │  │ delta state S │         │ exact, Q/K/V  │   (1 KiB/token)  │
 │  │ (32 KiB fixed)│         └───────────────┘                  │
 │  └───────┬───────┘                 │                          │
 │          └────────────┬────────────┘                          │
 │                       ▼  ⊕ residual                           │
 │              ┌────────────────┐                               │
 │              │ top-2 ROUTER   │──▶ E_i, E_j (+ shared)        │
 │              └────────┬───────┘    capacity C, all-to-all     │
 │                       ▼  ⊕ residual                           │
 └───────────────────────┬───────────────────────────────────────┘
        checkpoints x₀,x₁₂,x₂₄,x₃₆ ──▶ depth mixture (softmax)
                         ▼
               norm ─▶ W_vocab ─▶ softmax ─▶ next token
 PREFILL: parallel chunks fill caches + states
 DECODE: 1 token, reads the past, updates S and the cache, loops
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Before inference

Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve.

<!-- Instructor notes: Open the synthesis with a two-column sort on the board, “frozen” and “written now”, and have the room place the six objects. Any leftover confusion here makes the rest of the session unintelligible. -->

---

# Check — Before inference

> The router, W_DKV and the gates are frozen at inference; only the MLA cache, the delta state S and the checkpoints evolve. Sort those six objects into “learned offline” and “written during the request”, then say which one resets between two conversations.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Input and representation

Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks.

<!-- Instructor notes: Have one token traced with a marker from text to the softmax output, one person per block of the diagram. The relay forces each learner to name what enters and what leaves their stage. -->

---

# Check — Input and representation

> The residual stream carries one 4096-vector per position through 48 blocks. How many additions does that vector undergo before W_vocab in this design, and which quantity from session 20 should that make you worry about?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Sequence mixing

A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism.

<!-- Instructor notes: Vote on the exact/delta pattern before revealing the number: “1 in 4, 1 in 2, or all exact?” Then unveil 1.5 GiB versus 24 GiB. The vote turns a hyperparameter into an owned decision. -->

---

# Check — Sequence mixing

> The pattern is “3 delta layers then 1 exact”, i.e. 12 exact out of 48. Recompute the cache for a “1 in 2” pattern: which line item moves from 1.5 GiB to what, and what quality gain would justify that doubling?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Experts

Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute.

<!-- Instructor notes: Recall session 19 with a single question: “where is the MoE in this memory budget?” The absence of the 21× ratio from the table is the point; let the silence do the work. -->

---

# Check — Experts

> The table announces 26B in weights for 1.2B active per token. Does that 21× ratio appear anywhere in the memory budget above, and if not, in which separate budget must it be entered?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Depth and output

Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax.

<!-- Instructor notes: Present the 4 GiB of checkpoints as a win before having them compute its share of the total. Discovering the 73% yourself beats any warning about optimizations that cancel each other out. -->

---

# Check — Depth and output

> The 4 depth checkpoints cost an unbounded 4 GiB, i.e. 73% of the budget, versus 256 MiB windowed to 8,192 tokens. What does the window make unretrievable, and for which task would that concession be unacceptable?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Prefill then decode

Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats.

<!-- Instructor notes: Close by demanding a bounded verdict, phrased as three named measurements and one numeric threshold. Refuse “it depends” as a final answer: the session deliverable is a testable hypothesis, not an architecture. -->

---

# Check — Prefill then decode

> Prefill handles 2048-position chunks, decode a single one. The same code goes from FLOP-bound to bandwidth-bound: which of the table’s four line items dominates each regime, and which would you measure first to deliver the design verdict?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

Bounded design: periodic exact-attention layers for faithful retrieval, delta layers between them for fixed state, MLA to reduce per-token cache, MoE for conditional capacity, and spaced depth checkpoints. Verdict depends on quality/latency/memory measurements on the real task.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
BOUNDED DESIGN: 48 layers, 1 exact in 4 (12 exact, 36 delta),
MLA (c divides the per-token term by 4), MoE top-2 + 1 shared,
depth checkpoints every 12. Context n = 131,072 tokens.

BASELINE — 48 full-attention layers, 8 KV heads, d_head=128, BF16
  per token/layer = 2 × 8 × 128 × 2 = 4,096 B = 4 KiB
  48 layers → 192 KiB/token
  × 131,072 tokens = 24 GiB                                   ❌ untenable

HYBRID — line by line
  12 exact layers under MLA: 1 KiB/token/layer → 12 KiB/token
    × 131,072 = 1,572,864 KiB = 1,536 MiB = 1.5 GiB           ✅ ÷16
  36 delta layers, fixed state 128×128×2 = 32 KiB/layer
    36 × 32 KiB = 1,152 KiB ≈ 1.1 MiB, independent of n       ✅
  4 checkpoints, d_model = 4096, BF16, over the whole context
    4 × 4096 × 2 B × 131,072 = 4,294,967,296 B = 4 GiB        ❌
  TOTAL = 1.5 + 0.001 + 4 = 5.5 GiB
  → the "depth" line item, added last, is 73% of the budget and
    reintroduces exactly the O(n) growth MLA had just divided away.
    Bounded fix: checkpoints over the recent window (8,192 tokens)
    → 4 × 4096 × 2 × 8,192 = 256 MiB                           ✅
  REVISED TOTAL = 1.5 GiB + 1.1 MiB + 256 MiB ≈ 1.76 GiB (÷13.6 vs baseline)

COMPUTE PER DECODE STEP
  FFN: 64 experts × 0.4B, active (2 + 1) × 0.4 = 1.2B out of 26B
  but latency is paced by the saturated expert and the all-to-all,
  not by the 21× ratio.                                        ❌ trap

UNIT AND SHAPE CHECK
  1 GiB = 1,024 MiB; 4 KiB ÷ 4 = 1 KiB (MLA), not 4 MiB.
  Prefill: [chunk=2048, d_model] in parallel → writes 2048 cache entries.
  Decode: [1, d_model] → writes 1 entry. Same code, batch 2048 versus 1:
  decode is memory-bandwidth bound, not FLOP bound.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Memory budget by line item at 131,072 tokens, and what it buys

| Line item | Cost at n = 131,072 | What it buys / its risk |
|---|---|---|
| 12 exact layers + MLA | 1.5 GiB, O(n) | faithful recall of distant tokens; still linear |
| 36 delta layers | ≈ 1.1 MiB, constant | length nearly free; interference between writes |
| MoE top-2 + shared | 26B in weights, 1.2B active | conditional capacity; all-to-all latency and drops |
| 4 depth checkpoints | 4 GiB → 256 MiB if windowed | chosen retrieval; reintroduces O(n) if unbounded |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/cache-mla-comparison.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “This hybrid architecture is the right one: it combines the best of every mechanism.”

The trace shows the opposite of stacked benefits: MLA divides the cache by 16, then the depth checkpoints add 4 GiB and reintroduce the very O(n) just eliminated — 73% of the budget for the last component added. A diagram is a hypothesis; only controlled quality/latency/memory tests on the real task decide. No assembly is universally best.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “The model learns during the conversation: the cache and the delta state are memory.”

Two different things share one word. Weights learned offline — embeddings, W_Q/K/V, W_DKV, router, experts — do not move by a single byte during inference. What changes is working state: MLA cache, state S, checkpoints, all zeroed at the next request. Prefill fills that state, decode reads and updates it; none of it is learning.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

There is no universally best assembly. A diagram is a hypothesis; only controlled tests, hardware profiles, and user evaluations establish value.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 16.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax. Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats. -->

---

# Synthesis

- Before inference
- Input and representation
- Sequence mixing
- Experts
- Depth and output
- Prefill then decode

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
