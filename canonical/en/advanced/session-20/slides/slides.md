---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Residual streams and attention over depth

Understand residual dilution, retrieval of earlier states, and depth-checkpoint trade-offs.

**Applied AI · advanced · Session 20**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Trace a residual stream.
- Compute a depth mixture.
- Evaluate storage cost.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
  x₀ ──┬───────────────────────────────────────────┐
        │                                           │ checkpoint
   ┌────▼────┐                                       │
   │  F₀(x)  │──▶ ⊕ ──▶ x₁ = x₀ + F₀(x₀)             │
   └─────────┘                                       │
              … 12 layers of additions …             │
  x₁₂ ─┬──────────────────────────────────────────┐  │ checkpoint
   ┌───▼─────┐                                    │  │
   │ F₁₂(x)  │──▶ ⊕ ──▶ …                          │  │
   └─────────┘                                    │  │
              … 12 layers of additions …          │  │
  x₂₄ ─┬───────────────────────────────────────┐  │  │ checkpoint
       │                                       │  │  │
   ┌───▼─────────┐   q₂₄                       ▼  ▼  ▼
   │  LAYER 24   │──────▶ scores [0, 1, 2] over {x₂₄,x₁₂,x₀}
   │   query     │        softmax [0.67, 0.24, 0.09]
   └─────────────┘              │
                                ▼
                     y = 0.67·x₂₄ + 0.24·x₁₂ + 0.09·x₀
                                │
                                ▼  ⊕ residual → layer 25
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Residual connection

A layer produces transformation F(x_l) added to the existing stream. Identity path helps signal propagation and deep training.

`x_{l+1}=x_l+F_l(x_l)`

<!-- Instructor notes: Have the formula written, then set F_l ≡ 0 on the board. Watching x₁₂ = x₀ emerge conveys the identity path faster than any talk about vanishing gradients. -->

---

# Check — Residual connection

> In x_{l+1} = x_l + F_l(x_l), suppose F_l ≡ 0 for twelve layers. What is x₁₂, and what does that say about the gradient flowing back along that path?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Dilution

After many additions, useful information from an old layer remains present but mixed with many later transformations.

<!-- Instructor notes: Have them guess x₀’s share at layer 48 before computing it. The room almost always says “zero”; the 7.7% that follows plants the dilution-versus-erasure distinction for the rest of the session. -->

---

# Check — Dilution

> The energy share of x₀ falls from 100% to 7.7% between layer 0 and layer 48. Verify that 7.7% using ‖x_l‖² ≈ 1 + 0.25·l, then say whether x₀’s information was erased or merely diluted.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Depth states

Retaining selected x_j provides retrieval points along depth, analogous to informational checkpoints.

<!-- Instructor notes: Have each person pick three checkpoint indices out of 48 and justify them. The disagreements in the room are the argument: there is no canonical placement, only a trade-off. -->

---

# Check — Depth states

> We keep {x₀, x₁₂, x₂₄} and not the other 45 states. On what criterion would you choose those three indices rather than {x₀, x₁, x₂}, and what exactly is lost by not keeping x₂₃?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Depth scores

A current-layer query can score earlier states, normalize scores, and mix corresponding values.

<!-- Instructor notes: Have the softmax of [2, 1, 0] computed by hand, then swap in [1, 1, 1] without warning. The flip to 0.333 should be experienced as a failure, not read as a counterexample. -->

---

# Check — Depth scores

> Scores [2, 1, 0] give [0.665, 0.245, 0.090]. Recompute the softmax for [4, 1, 0]: how far does x₀ drop, and has the module thereby removed x₀ from the stream?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Blocking

Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser.

<!-- Instructor notes: Pose it as an engineer with a budget: “1.5 GiB of checkpoints, or 128 MiB?” Make them justify the choice by the target task, not by an aesthetic preference for granularity. -->

---

# Check — Blocking

> Going from 48 checkpoints (1.5 GiB) to 4 (128 MiB) divides storage by 12. Which question can layer 24 no longer ask once only x₀, x₁₂ and x₂₄ remain available?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. What this does not prove

High weight on a layer indicates influence in this module, not a complete explanation of model reasoning.

<!-- Instructor notes: Close by asking outright: “what experiment would refute your reading of the 0.665?” Reject any answer that does not propose a measurement; it is the only guard against decorative interpretability. -->

---

# Check — What this does not prove

> The 0.665 weight on x₂₄ is measured, not interpreted. Propose an observation that would contradict the reading “layer 24 carries the reasoning”, using the degenerate case [0.333, 0.333, 0.333].

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

Depth scores [0,1,2] give softmax ≈ [0.09,0.24,0.67]. The mixture favors the third checkpoint while retaining 33% from the other two.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
RULE: x_{l+1} = x_l + F_l(x_l)

DILUTION (roughly orthogonal contributions, ‖F_l‖ = 0.5)
  ‖x_l‖² ≈ ‖x₀‖² + l × 0.25   with ‖x₀‖ = 1
  l = 0   → ‖x‖² = 1     share of x₀ = 100%
  l = 12  → ‖x‖² = 4     share of x₀ = 25%
  l = 24  → ‖x‖² = 7     share of x₀ ≈ 14.3%
  l = 48  → ‖x‖² = 13    share of x₀ ≈ 7.7%   ← present, but drowned

DEPTH MIXTURE, checkpoints {x₂₄, x₁₂, x₀}, scores [2, 1, 0]
  exp = [7.389, 2.718, 1.000]   sum = 11.107
  softmax = [0.665, 0.245, 0.090]                   ✅ sums to 1.000
  y = 0.665·x₂₄ + 0.245·x₁₂ + 0.090·x₀
  x₀ weighs 9% after mixing versus a 14.3% share of residual energy:
  retrieval is now chosen rather than merely endured.

DEGENERATE CASE: scores [1.0, 1.0, 1.0]
  softmax = [0.333, 0.333, 0.333]                   ❌
  y = mean of the three checkpoints. The module retrieves nothing:
  it redoes, more expensively, what the residual already did for free.

STORAGE COST (d_model = 4096, 4,096 tokens, BF16)
  1 checkpoint = 4096 × 4096 × 2 = 33,554,432 B = 32 MiB
  all 48 layers stored → 48 × 32 MiB = 1,536 MiB = 1.5 GiB   ❌
  blocks of 12 → 4 checkpoints → 128 MiB                     ✅ ÷12

SHAPE CHECK: q ∈ R^{4096}, stacked states [J=3, 4096]
  → scores [3] → weights [3] → y ∈ R^{4096}. Moving to J=4 changes
  [3]→[4], never the dimension of y.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Depth-checkpoint granularity (48 layers, 32 MiB each)

| Spacing | Storage | Retrieval quality |
|---|---|---|
| Every layer (48) | 1.5 GiB | finest, scores nearly redundant between neighbours |
| Every 4 (12 states) | 384 MiB | fine, still separates block start from block end |
| Every 12 (4 states) | 128 MiB | coarse: one point per processing phase |
| x₀ only (1 state) | 32 MiB | no choice left: the mixture degenerates to a long residual |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/moe-attnres.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “After 48 layers, the information in x₀ has been overwritten.”

Nothing is overwritten: addition is conservative and x₄₈ still contains x₀ in full. What changes is the signal-to-noise ratio — 7.7% of energy versus 100% at the start. That is exactly why a depth mixture can lift it back to 9% explicit weight: it does not restore lost information, it re-selects it.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “A 0.665 weight on x₂₄ proves layer 24 does the work.”

That weight describes x₂₄’s influence inside this particular retrieval module, at this layer, for this token. It says nothing about what layer 24 computes, nor about the residual path that carries x₂₄ regardless. The [0.333, 0.333, 0.333] case makes it plain: perfectly readable weights can belong to a module that explains nothing at all.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

AttnRes is presented as a course mechanism and source-reported case study; exact Kimi K3 details require a primary source.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 15.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: Storing every layer is expensive. Grouping layers into blocks reduces checkpoints but makes retrieval coarser. High weight on a layer indicates influence in this module, not a complete explanation of model reasoning. -->

---

# Synthesis

- Residual connection
- Dilution
- Depth states
- Depth scores
- Blocking
- What this does not prove

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
