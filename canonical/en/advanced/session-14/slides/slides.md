---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# DeltaNet: correcting memory

Replace blind additive writing with read, compare, correct.

**Applied AI · advanced · Session 14**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Compute memory error.
- Apply a delta rule.
- Separate fast weights and trained parameters.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
TOKEN t :  k=[1,0]   v=[9,9]        inherited state S = [[2,3],
                                                          [5,1]]
      │
      ▼
┌──────────────┐   ① READ      v̂ = Sᵀk = [2,3]
│   read       │───────────────────────────────┐
└──────────────┘                               ▼
                                 ┌───────────────────────┐
                                 │ ② COMPARE             │
                                 │   e = v − v̂ = [7,6]   │
                                 └───────────────────────┘
                                               │
      ┌────────────────────────────────────────┘
      ▼
┌──────────────────────────────────────────────┐
│ ③ CORRECT     S ← S + β k eᵀ     (β = 1)     │
└──────────────────────────────────────────────┘
      │
      ▼
   S = [[9,9],      read q=[1,0] → [9,9]   ✅ replaced
        [5,1]]      row 2 never touched    ✅ preserved
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Limit of addition

Adding k vᵀ on every occurrence can strengthen an old association instead of replacing it.

<!-- Instructor notes: Open by re-displaying S = [[11,12],[5,1]] from the previous session and ask “what should have happened?” before introducing any formula. The delta rule must land as an answer to a pain they already felt. -->

---

# Check — Limit of addition

> Session 13 ended with S row 1 = [11,12] after rewriting k=[1,0] with v=[9,9]. What exact information was lost there, and why can plain addition never recover it?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Read before writing

Memory first predicts the current value associated with the key. This read makes correction depend on what is already stored.

`v̂=Sᵀk`

<!-- Instructor notes: Have them compute v̂ = Sᵀk by hand for two keys, one of them misaligned. Do not comment on the second result: let the group discover that the read matches nothing stored. -->

---

# Check — Read before writing

> On S = [[2,3],[5,1]], compute v̂ = Sᵀk for k=[0,1] then for k=[0.5,0.5]. In which case does the read match no written value, and what does that say about key choice?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Local error

Difference v−v̂ shows what is missing or must be erased. Zero error avoids unnecessary rewriting.

`e=v−v̂`

<!-- Instructor notes: Force the e=[0,0] case with a show of hands: “does memory write anything?” Half will say yes. That is the moment the difference from addition becomes visceral. -->

---

# Check — Local error

> A token arrives with v = [9,9] while memory already predicts v̂ = [9,9]. Write e, write k eᵀ, and state precisely what memory does at that step.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Delta update

Correction β k eᵀ mostly changes the direction selected by the key. β controls write strength.

`S←S+βk(v−Sᵀk)ᵀ`

<!-- Instructor notes: Elicit a prediction for S at β=0.5 before computing, then ask which β would cancel the error in one step. Move straight to case D: the answer “1” is wrong the moment ‖k‖≠1. -->

---

# Check — Delta update

> With e = [7,6] and k = [1,0], give S after β=1 then after β=0.5. Then state the general rule: what fraction of the error remains after an update of strength β?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Fast weights

S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters.

<!-- Instructor notes: Draw two columns on the board, “changes every token” and “changes every gradient step”, and have them sort S, W_k, W_v, β, k. Fast-weight versus parameter confusion is what blocks sessions 16 and 17. -->

---

# Check — Fast weights

> During inference S goes from [[2,3],[5,1]] to [[9,9],[5,1]] between two tokens. Did the matrices producing k, v and β move? Sort each object into “fast” or “slow” and justify.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Orientations

Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes.

<!-- Instructor notes: Deliberately write the transposed formula on the board and see who objects. Close with a house rule: no formula is discussed unless its shapes are written next to it. -->

---

# Check — Orientations

> A library writes S ← S + βe kᵀ instead of S ← S + βk eᵀ, and reads y = Sq. Is the mechanism different, or the same thing transposed? Which shape must be declared to settle it?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

If S reads [0.6,0.2] for target [1,0], error [0.4,−0.2] drives only the missing correction, unlike fully adding the target again.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
State inherited from session 13 (two orthogonal writes):
  S = [[2,3],      row 1 ↔ key [1,0]
       [5,1]]      row 2 ↔ key [0,1]

── Case A: rewrite key [1,0] with v=[9,9], β=1 ──────────────────
  v̂ = Sᵀk = 1·[2,3] + 0·[5,1] = [2,3]
  e  = v − v̂ = [9−2, 9−3] = [7,6]
  k eᵀ = [[7,6],[0,0]]
  S  = [[2+7, 3+6],[5,1]] = [[9,9],[5,1]]
  read q=[1,0] → [9,9]    ✅ old value overwritten, not stacked
  read q=[0,1] → [5,1]    ✅ the other association is untouched
  (session 13 raw addition, for contrast: S = [[11,12],[5,1]] → ❌ [11,12])

── Case B: redundant token, v = [9,9] already stored ─────────────
  v̂ = [9,9] → e = [0,0] → k eᵀ = 0 → S unchanged   ✅ no rewrite

── Case C: partial β, β=0.5 from the starting state ──────────────
  S = [[2+0.5·7, 3+0.5·6],[5,1]] = [[5.5, 6],[5,1]]
  read q=[1,0] → [5.5, 6]   ❌ neither [2,3] nor [9,9]: halfway

── Case D: unnormalized key k=[1,1], target v=[1,0], β=1 ─────────
  v̂ = Sᵀk = [2,3]+[5,1] = [7,4]   ;  e = [−6,−4]
  S = [[2−6, 3−4],[5−6, 1−4]] = [[−4,−1],[−1,−3]]
  read q=[1,1] → [−5,−4]   ❌ overshoot: ‖k‖² = 2, not 1
  fix: the β that cancels the error is 1/‖k‖² = 0.5

SHAPE CHECK: k(2×1) eᵀ(1×2) → 2×2 correction = shape of S.
β is a SCALAR; if it came out as a vector (2), βk is no longer an
intensity factor at all — the implementation is lying about shapes.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Additive writing versus the delta rule, on the same token stream

| Situation | Addition S ← S + k vᵀ | Delta S ← S + βk(v−Sᵀk)ᵀ |
|---|---|---|
| Key [1,0] rewritten with [9,9] | S row 1 = [11,12] (superposition) | S row 1 = [9,9] (replacement) |
| Redundant token (v already stored) | writes anyway, doubles the trace | e=[0,0]: no write at all |
| What the write consults | nothing: only k and v | current state S, via v̂=Sᵀk |
| Breaking point | saturation by accumulation | unnormalized key or miscalibrated β |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/linear-delta-memory.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “The delta rule erases the old value and writes the new one.”

It erases nothing: it adds βk eᵀ. The exact replacement in case A only happens because β=1 and ‖k‖²=1. Case D, with k=[1,1], overshoots and reads [−5,−4] — the same formula, without normalization.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “β is a learning rate, so a hyperparameter you tune once.”

β is produced by the network at every token, like k and v: it is fast state, not a setting. It can be 1 on a correcting token and ~0 on the redundant token of case B, inside the same sequence.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

The delta rule reduces some interference; it does not create unlimited capacity, and stability depends on keys, gates, and normalization.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 9.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: S changes token by token during inference: it is fast state. Matrices producing k,v,β are slower trained parameters. Row/column conventions can transpose every formula without changing the mechanism. An implementation must declare shapes. -->

---

# Synthesis

- Limit of addition
- Read before writing
- Local error
- Delta update
- Fast weights
- Orientations

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
