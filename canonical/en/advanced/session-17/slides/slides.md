---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Kimi Delta Attention: a bounded case study

Study a reported combination of delta correction, per-channel decay, and chunkwise computation without turning product numbers into established facts.

**Applied AI · advanced · Session 17**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Explain per-channel decay.
- Assemble the conceptual KDA chain.
- Classify claims by evidence strength.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
MECHANISM (verifiable)                │  EVIDENCE STATUS
                                      │
S_{t−1} = [[2,3],                     │
           [5,1]]                     │
      │                               │
      ▼                               │
┌──────────────────────────┐          │  ✅ algebra the reader
│ ① PER-CHANNEL DECAY      │          │     can check
│   a = [0.9, 0.2]         │          │
│   S′ = diag(a)·S_{t−1}   │          │
└──────────────────────────┘          │
      │  S′ = [[1.80, 2.70],          │
      ▼        [1.00, 0.20]]          │
┌──────────────────────────┐          │  ✅ same rule as session 14
│ ② READ, COMPARE, CORRECT │          │
│   S = S′ + β k (v − S′ᵀk)ᵀ│         │
└──────────────────────────┘          │
      │                               │
      ▼                               │
┌──────────────────────────┐          │  ❌ source-reported
│ ③ CHUNKWISE EXECUTION    │          │     (layer counts, ratios,
│   “K3-style” assembly    │          │      performance figures)
└──────────────────────────┘          │
                                      │  ⚠ a more precise claim
channel-1 half-life ≈ 6.6 tokens      │    demands more precise
channel-2 half-life ≈ 0.43 token      │    evidence
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Established mechanism

Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product.

<!-- Instructor notes: Open by writing the mechanism on the board WITHOUT the product name, and introduce the name only after the arithmetic. If the name comes first, everything after inherits its prestige — exactly the bias this session fights. -->

---

# Check — Established mechanism

> Take the delta rule from session 14 and the gate from session 16 without ever saying “Kimi”. What remains teachable, and why does that part depend on no product source?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Per-channel decay

Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity.

<!-- Instructor notes: Have them compute both half-lives (6.58 and 0.43), then ask what a 128-gate vector would look like. The jump from the 2-channel toy to real scale must be made by them, not announced. -->

---

# Check — Per-channel decay

> With a = [0.9, 0.2], give both channel half-lives (6.58 and 0.43) and the per-token cost of a vector gate versus a scalar α, for d_k = 128. Is the extra control free?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Delta correction

Target corrects what memory already predicts for the current key. Combining with forgetting avoids both raw accumulation and total inertia.

<!-- Instructor notes: Have them recite the read-compare-correct chain from memory before adding forgetting. If session 14 is shaky, the KDA stack becomes a magic word instead of a composition. -->

---

# Check — Delta correction

> At t+2 the β=1 correction on k=[0,1] brings channel 2 to exactly [4,4]. Two steps later it is 0.160. Did the correction fail? Separate “correct” from “retain” using those two numbers.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Chunkwise execution

Block computation targets parallel prefill while carrying fixed state between blocks. It is an implementation strategy, not proof of quality.

<!-- Instructor notes: Explicitly recall the session-15 result: chunking is exact, therefore it adds no quality. Have the group articulate why “chunkwise computation” in an announcement is not a performance argument. -->

---

# Check — Chunkwise execution

> Chunkwise computation was shown exact in session 15 (o₅ = [3,5] with or without chunks). What does that exactness prove — and not prove — about the quality of a model using it?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Source-reported

The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”.

<!-- Instructor notes: Run it aloud: each person phrases a sentence about K3-style, the group votes “established / reported / not evaluated”. Correct the phrasing, not the person. This is language training, not a knowledge test. -->

---

# Check — Source-reported

> The supplied document states a KDA/full-attention layer ratio for a K3-style architecture. Write the sentence you would use in a meeting: it must convey the information without granting it verified-fact status.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Evidence habit

Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence.

<!-- Instructor notes: Close by applying the labelling to the course itself: ask which claim on YOUR slides is weakest in evidence. An instructor who welcomes that question teaches evidence discipline better than ten slides about it. -->

---

# Check — Evidence habit

> Sort these three statements: (a) diag(a)·S decays row i by a_i; (b) product P uses this mechanism; (c) it beats the baseline by X %. For each, what evidence would you require before repeating it?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

For vector gate [0.9,0.2], the first channel retains almost all its trace while the second forgets quickly. The same delta correction can therefore have different temporal effects by channel.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
S₀ = [[2,3],[5,1]]   row i = key channel i
VECTOR gate a = [0.9, 0.2]  →  S ← diag(a)·S  (row i × a_i)

── A. Per-channel decay, three steps with no write ────────────────
  t+1 : [[1.800, 2.700],[1.000, 0.200]]
  t+2 : [[1.620, 2.430],[0.200, 0.040]]
  t+3 : [[1.458, 2.187],[0.040, 0.008]]
  channel-1 half-life: ln(0.5)/ln(0.9) = 6.58 tokens
  channel-2 half-life: ln(0.5)/ln(0.2) = 0.43 token
  → ≈ 15× ratio between two channels of the SAME state   ✅ the whole point

── B. Same delta correction, different temporal effect ────────────
  at t+2, write on channel 2: k=[0,1], v=[4,4], β=1
    v̂ = S′ᵀk = [0.200, 0.040]   ;  e = [3.800, 3.960]
    S  = [[1.620, 2.430],[4.000, 4.000]]   ✅ exact correction
  two steps later, with no further write:
    channel 2 → 4 × 0.2² = 0.160   ❌ almost all of it is already gone
    (the same write on channel 1 would be 4 × 0.9² = 3.240)
  “corrected” and “retained” are therefore two distinct properties.

── C. Shape check ─────────────────────────────────────────────────
  a has d_k = 2 components, one per ROW of S. A gate of length d_v
  would put diag(a) on the right and switch off value dimensions,
  not addresses: different mechanism, identical symbols.
  Cost: d_k gates per token instead of 1 scalar.

── D. LABELLING THE CLAIMS (the exercise of this session) ─────────
  “S ← diag(a)S + βk(v−S′ᵀk)ᵀ”             ✅ VERIFIABLE — redo A and B
  “a vector gate costs d_k values/token, not 1”  ✅ VERIFIABLE
    — direct counting
  “the K3-style architecture stacks N KDA layers per full-attention
    layer”                                 ❌ SOURCE-REPORTED
    — no primary publication is attached to this course
  “KDA improves long-context quality”      ❌ EXPERIMENTAL RESULT
    — needs protocol, test sets, ablations, confidence intervals

RULE: what is computed here is taught as established. What comes from
the supplied document is taught as “reported”, label attached.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Sorting every claim in this session by evidence strength

| Claim | Status | What it would take to validate it |
|---|---|---|
| S ← diag(a)·S then delta correction | Established (algebra) | redo the arithmetic: 2 → 1.80 → 1.62 |
| A per-channel gate costs d_k values per token | Established (counting) | count the outputs of the gating network |
| K3-style mixes KDA and full-attention layers at a given ratio | Source-reported | an identifiable, cited primary publication |
| KDA improves long-context quality | Not evaluated here | protocol, test sets, ablations, variance |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/chunk-gate-memory.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “The course describes the Kimi K3 architecture, so it is documented.”

The course reports what a supplied document attributes to a K3-style architecture. No primary publication is attached here. The 6.58 and 0.43 half-lives are checkable with a pencil; layer counts and ratios are not. “Source-reported” is not hedging, it is the actual status.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “A per-channel gate is strictly better than a scalar α, otherwise nobody would ship it.”

Two problems. The cost is real: d_k gates per token versus 1, plus bounding constraints on every channel. And “it ships in a product” is not comparative evidence — you would need a compute-matched ablation, which is absent here. The mechanism is teachable; its superiority is not.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

Exact Kimi K3 specifications are not claimed as verified in this lesson; they require an identifiable primary publication.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 12.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”. Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence. -->

---

# Synthesis

- Established mechanism
- Per-channel decay
- Delta correction
- Chunkwise execution
- Source-reported
- Evidence habit

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
