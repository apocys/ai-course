---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Gated DeltaNet and selective forgetting

Add decay and write gates to correctable memory.

**Applied AI · advanced · Session 16**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Compute decay.
- Interpret a write gate.
- Compare with state-space principles.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
inherited state   S_{t−1} = [[2,3],
                                [5,1]]
      │
      ▼
┌──────────────────────────┐   α_t = 0.8   ① DECAY
│  S′ = α_t · S_{t−1}      │   (gate, token-dependent)
└──────────────────────────┘
      │   S′ = [[1.6, 2.4],
      ▼         [4.0, 0.8]]
┌──────────────────────────┐   v̂ = S′ᵀk = [1.6, 2.4]
│  ② READ / COMPARE        │   e  = v − v̂ = [7.4, 6.6]
└──────────────────────────┘   (k=[1,0], v=[9,9])
      │
      ▼
┌──────────────────────────┐   β_t = 0.5   ③ WRITE GATE
│  S_t = S′ + β_t k eᵀ     │   0 → ignore, 1 → correct fully
└──────────────────────────┘
      │
      ▼   S_t = [[5.3, 5.7],
              [4.0, 0.8]]      half-life at α=0.8 ≈ 3.1 tokens
TWO INDEPENDENT GATES: α = what I keep, β = what I write
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Why forget

Without decay, old associations occupy capacity and may contaminate the present. Forgetting can be a feature, not a defect.

<!-- Instructor notes: Do not present forgetting as a technical constraint. First ask for a lived example where remembering everything would hurt (a change of address, a correction in an email thread). The mechanism then justifies itself. -->

---

# Check — Why forget

> A document changes topic at token 500 but memory keeps the associations of the first 500. Describe one concrete generation error this produces, then name the mechanism from this session that fixes it.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Decay gate

Coefficient α_t between 0 and 1 shrinks state before a new write. Near 1 retains; near 0 erases quickly.

`S_t=α_t S_{t−1}+update_t`

<!-- Instructor notes: Have them punch 0.8ⁿ into a calculator until it drops below 0.1, then introduce half-life as the shortcut. The reverse order — formula first — leaves no memory trace. -->

---

# Check — Decay gate

> With α = 0.8, a trace is 0.64 after two steps. How many tokens until it falls below 0.1, and how do you recover the 3.1 half-life from α alone?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Write gate

β_t controls delta correction intensity. The model can ignore a redundant observation or strongly write an important change.

<!-- Instructor notes: Set β=0 and β=1 on the same example and have them find a real corpus token for each. As long as β stays an abstract number, “gate” is just a word. -->

---

# Check — Write gate

> On the decayed state S′ = [[1.6, 2.4],[4, 0.8]] with e = [7.4, 6.6], give S for β=0 then β=1. Which kind of token in the text would justify each of those two settings?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Stability

Key normalization, bounded gates, and operation order affect numerical stability. Details are architectural, not decorative.

<!-- Instructor notes: Write both operation orders on the board without saying which is right, have both computed, then reveal the 5.30 versus 4.40 gap. That is when “implementation detail” stops being an excuse. -->

---

# Check — Stability

> Compare cases B and D of the trace: [[5.30, 5.70]] versus [[4.40, 4.80]]. Only one detail changed — which? Why is a report writing “S = αS + βk eᵀ” without stating the order irreproducible?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Effective capacity

Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan.

<!-- Instructor notes: Have them translate a long-context marketing claim into an estimated half-life. Short exercise, lasting effect: they will never read a “context length” announcement the same way. -->

---

# Check — Effective capacity

> The size of S stays 2×2 throughout the trace. What changed between α=0.99 and α=0.80 if not physical capacity? Restate “1 M token context” as one sentence containing a half-life.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Connection to Mamba

Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation.

<!-- Instructor notes: On Mamba, resist the urge to unify. Ask explicitly “what does one do that the other does not?” and accept a collective “we don’t know” rather than a false analogy they will go on repeating. -->

---

# Check — Connection to Mamba

> Mamba and Gated DeltaNet both keep recurrent state with input-dependent controls. Name one thing step B does (v̂ = S′ᵀk, e = v − v̂) that “recurrent state + gate” alone does not describe.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

With α=0.8, a trace of value 1 becomes 0.8 then 0.64 without new writes. Correction β=0.5 then adds only half the observed error.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
S₀ = [[2,3],[5,1]]   (state inherited from sessions 13-14)

── A. Decay only, α = 0.8, no write ───────────────────────────────
  t+1 : S = 0.8·S₀        = [[1.60, 2.40],[4.00, 0.80]]
  t+2 : S = 0.8·S         = [[1.28, 1.92],[3.20, 0.64]]
  a trace of value 1 follows 1 → 0.80 → 0.64 → 0.512 …
  half-life: ln(0.5)/ln(0.8) = 3.106 → ≈ 3.1 tokens   ✅ measurable bound

── B. Decay THEN correction, α=0.8 β=0.5, k=[1,0] v=[9,9] ─────────
  S′  = [[1.60, 2.40],[4.00, 0.80]]
  v̂   = S′ᵀk = [1.60, 2.40]
  e   = [9−1.60, 9−2.40] = [7.40, 6.60]
  β k eᵀ = [[3.70, 3.30],[0, 0]]
  S₁  = [[5.30, 5.70],[4.00, 0.80]]
  read q=[1,0] → [5.30, 5.70]   ❌ not [9,9]
  residual error = [3.70, 3.30] = exactly (1−β)·e   ✅ predictable
  row 2: never written, yet decayed by 0.8 → forgetting is GLOBAL

── C. ❌ Unbounded gate, α = 1.05 ──────────────────────────────────
  1.05⁴⁰ ≈ 7.0   ;   1.05¹⁰⁰ ≈ 131.5
  with no write at all the state diverges: bounding α to [0,1] is not
  cosmetic, it is what keeps the recurrence stable over 100,000 tokens

── D. ❌ Reversed order: correct THEN decay ────────────────────────
  S = 0.8·([[2,3],[5,1]] + 0.5·k(v−S₀ᵀk)ᵀ) = 0.8·[[5.5, 6.0],[5,1]]
    = [[4.40, 4.80],[4.00, 0.80]]  ≠  [[5.30, 5.70],[4.00, 0.80]]
  the fresh correction suffers a decay it never lived through: same
  formula, different model. Ordering is an architectural decision.

UNIT CHECK: α and β are UNITLESS scalars; e carries the units of v;
so α·S and βk eᵀ are both homogeneous with S. A negative α would flip
the sign of memory each step — hence the bound, not merely |α|≤1.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Decay-gate regimes and the useful lifetime of memory

| α_t | Half-life (tokens) | Behaviour and risk |
|---|---|---|
| 0.99 | ≈ 69 | near-retention: accumulated interference, saturation |
| 0.80 | ≈ 3.1 | fast forgetting: good for local context, drops the opening |
| 0.50 | 1.0 | working memory: barely holds more than the previous token |
| 1.05 | none (divergence) | ×7 over 40 tokens, ×131 over 100: NaN nearly certain |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/chunk-gate-memory.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “Forgetting loses information, so α should be kept as close to 1 as possible.”

At α=0.99 the half-life is ≈ 69 tokens: old associations stay and superpose on new ones — precisely the session-13 interference. Decay frees capacity; it does not destroy an otherwise infinite memory.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “Gated DeltaNet is just Mamba under another name.”

The parallel is conceptual: recurrent state plus input-dependent controls. But the v̂ = S′ᵀk then e = v − v̂ step assumes an associative read of the state, which “state-space model” does not entail. Same family of motivations, distinct equations.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

The Mamba parallel is conceptual. It does not imply Gated DeltaNet and Mamba are interchangeable.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 11.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: Physical S size is fixed, but useful duration depends on forgetting and key separation. Half-life describes memory better than an “infinite context” slogan. Both families maintain recurrent state and use input-dependent controls. They do not necessarily share the same equation or associative interpretation. -->

---

# Synthesis

- Why forget
- Decay gate
- Write gate
- Stability
- Effective capacity
- Connection to Mamba

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
