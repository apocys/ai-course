---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Chunking, causality, and parallel prefill

Reconcile recurrent state and GPU parallelism through causal block computation.

**Applied AI · advanced · Session 15**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Distinguish prefill and decoding.
- Trace state across chunks.
- Explain causal triangular structure.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
PROMPT: 8 tokens, chunks of 4            PREFILL (parallel)
┌──────── CHUNK 1 : t1..t4 ────────┐   ┌──────── CHUNK 2 : t5..t8 ────────┐
│  M = tril(Q Kᵀ)   4×4            │   │  M = tril(Q Kᵀ)   4×4            │
│    ┌1 . . .┐   “ . ” = masked    │   │    ┌1 . . .┐                     │
│    │. 1 . .│     (future)        │   │    │. 1 . .│                     │
│    │1 . 1 .│                     │   │    │1 . 1 .│                     │
│    └. 1 . 1┘                     │   │    └. 1 . 1┘                     │
│  O = M·V + K·S₀                  │   │  O = M·V + K·S₄                  │
└───────────────┬──────────────────┘   └───────────────┬──────────────────┘
   S₀ = 0 ──────┤                            S₄ ───────┤
                ▼  S₄ = S₀ + K₁ᵀV₁                     ▼  S₈ = S₄ + K₂ᵀV₂
          S₄ = [[3,4],          ──SEQUENTIAL──▶  S₈ = [[4,5],
                [5,5]]           (one hop only)        [7,7]]

DECODE: 1 token → M is 1×1, all that remains is O = qᵀS  (no triangle)
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Prefill and decode

Prefill processes a whole prompt; decode then adds one token at a time. They share the mechanism but offer different parallelism.

<!-- Instructor notes: Have them mentally time both phases: “how many tokens in parallel at prefill? how many at decode?”. Until a learner states that asymmetry out loud, the rest of the session sounds like a gratuitous optimization. -->

---

# Check — Prefill and decode

> Prefill over the 8 tokens builds a 4×4 triangle per chunk. When decoding token 9, what is the size of that triangle, and which part of the computation disappears entirely?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Naive recurrence

Update S_t depends on S_{t−1}; strict token-by-token execution underuses large GPU matrix operations.

<!-- Instructor notes: Ask someone to perform all 8 updates out loud, one at a time. The felt tedium does the teaching better than any throughput chart. -->

---

# Check — Naive recurrence

> The recurrence requires S₈ after S₄. Why can the 8 updates not run in parallel, and why is the GPU nonetheless underused if you do them strictly one at a time?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Split into chunks

A chunk contains multiple tokens. The system computes permitted internal interactions in parallel, then passes summarized state to the next chunk.

<!-- Instructor notes: Physically split the board into two zones and forbid the right half from looking left except through a sticky note labeled “S₄”. That spatial constraint is exactly what the code does. -->

---

# Check — Split into chunks

> Move from C=4 to C=2 on these 8 tokens: how many intermediate states must be handed off, and do outputs o₅..o₈ change value? Justify with the numbers from the trace.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Causal triangle

Within a chunk, token i reads only positions ≤i. A lower-triangular matrix materializes this constraint.

<!-- Instructor notes: Erase one zero from the triangle and have the group hunt the bug. The expected answer is not “the number is wrong” but “token 5 read the future, and training will happily reward it”. -->

---

# Check — Causal triangle

> In the chunk-1 mask, entry (row 3, column 4) is 0 while k₃·k₄ = 0 as well. Do these two zeros have the same cause? What would happen if k₃·k₄ were 1?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Incoming and outgoing state

Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality.

<!-- Instructor notes: Have them write S₄ on a slip, flip the chunk-1 board over, then ask for o₅. What they spontaneously demand is exactly the information the state must carry. -->

---

# Check — Incoming and outgoing state

> Chunk 2 receives S₄ = [[3,4],[5,5]] and nothing else from the past. Rebuild o₅ = [3,5] separating the incoming term from the local term, then say what chunk 2 can no longer know about v₁ and v₃.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Chunk size

A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware.

<!-- Instructor notes: Have them compute C² for C = 16, 64, 128 and compare against a stated SRAM budget. Close on “there is no good C, there is a good C for this GPU” — the only honest conclusion. -->

---

# Check — Chunk size

> You double C from 64 to 128 on a GPU whose SRAM is already full. The scratch triangle scales as C²: by what factor does it grow, and why can throughput fall even though there are fewer transitions?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

For 8 tokens in chunks of 4, the first computes a 4×4 triangle then passes S₄. The second receives S₄, computes its local triangle, and produces S₈. No token in the first block can read the second.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
8 tokens, d=2, chunk C=4, q_t = k_t, S₀ = [[0,0],[0,0]]
  chunk 1: k=[1,0],[0,1],[1,0],[0,1]   v=[2,3],[5,1],[1,1],[0,4]
  chunk 2: k=[1,0],[0,1],[1,0],[0,1]   v=[0,1],[2,2],[1,0],[0,0]

── CHUNK 1 ───────────────────────────────────────────────────────
  Q Kᵀ masked to the lower triangle (i reads j ≤ i):
      ┌1 0 0 0┐
      │0 1 0 0│      the zeros above the diagonal are
      │1 0 1 0│      causality, not a numerically null value
      └0 1 0 1┘
  O = M·V + K·S₀ , with S₀=0:
    o₁=[2,3]  o₂=[5,1]  o₃=v₁+v₃=[3,4]  o₄=v₂+v₄=[5,5]
  outgoing state  S₄ = K₁ᵀV₁ = [[3,4],[5,5]]

── CHUNK 2 (receives S₄, never sees v₁..v₄ individually) ──────────
  inter-chunk term: q₅ᵀS₄ = [3,4]   ;  q₆ᵀS₄ = [5,5]
    o₅ = [3,4] + v₅        = [3,4]+[0,1] = [3,5]
    o₆ = [5,5] + v₆        = [5,5]+[2,2] = [7,7]
    o₇ = [3,4] + v₅+v₇     = [3,4]+[1,1] = [4,5]
    o₈ = [5,5] + v₆+v₈     = [5,5]+[2,2] = [7,7]
  S₈ = S₄ + K₂ᵀV₂ = [[3+1,4+1],[5+2,5+2]] = [[4,5],[7,7]]
  ✅ o₅..o₈ are EXACTLY those of the token-by-token recurrence

── ❌ BUG 1: dropping the incoming-state term ─────────────────────
  o₅ = v₅ = [0,1] instead of [3,5]: chunk 2 lost the whole prompt

── ❌ BUG 2: full mask instead of the triangle ────────────────────
  o₅ would include v₇: [3,4]+[0,1]+[1,0] = [4,5] ≠ [3,5]
  token 5 reads token 7 → future leakage, invisible during prefill,
  unreproducible at decode: perplexity drops “suspiciously well”

SHAPE CHECK: K(4×2)·Kᵀ(2×4) → M(4×4); M(4×4)·V(4×2) → O(4×2);
K(4×2)·S(2×2) → (4×2). Triangle scratch memory = C² = 16, not 4.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Choosing C: the same computation, two hardware regimes

| Criterion (8 tokens) | Small chunk, C=1 | Large chunk, C=8 |
|---|---|---|
| Sequential state transitions | 8 (no parallelism) | 1 (a single state hand-off) |
| Triangle scratch memory | C² = 1 per chunk | C² = 64 per chunk |
| Shape of matmuls sent to the GPU | vector × matrix, units idle | matrix × matrix, units saturated |
| Regime where it is the right pick | decode: one token at a time | prefill: full prompt available |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/chunk-gate-memory.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “Chunking is an approximation: you trade a little accuracy for speed.”

The trace contradicts it digit for digit: o₅..o₈ are [3,5],[7,7],[4,5],[7,7] with or without chunks. It is an exact algebraic reordering. What changes is memory cost (C²) and transition count — never the result.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “A bigger chunk is always faster, since there are fewer sequential steps.”

The scratch triangle grows as C²: from C=64 to C=128 it is multiplied by 4. Once it spills out of SRAM, throughput collapses despite fewer transitions. The optimum is a hardware fact, not a mathematical one.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

Chunking improves execution; it does not automatically change the information capacity of state.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 10.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: Each chunk reads accumulated prior state and produces local outputs plus a new state. Boundaries must lose neither order nor causality. A large chunk increases parallel work and temporary memory; a small chunk increases recurrent transitions. The right point depends on hardware. -->

---

# Synthesis

- Prefill and decode
- Naive recurrence
- Split into chunks
- Causal triangle
- Incoming and outgoing state
- Chunk size

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
