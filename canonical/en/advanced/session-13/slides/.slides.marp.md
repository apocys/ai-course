---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Linear attention and fixed-size matrix memory

Move from a growing token notebook to a fixed state matrix, then measure reads and interference.

**Applied AI · advanced · Session 13**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Use dot and outer products.
- Write and read a state matrix.
- Diagnose interference.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
WRITE (per token)                 READ (per query)
  k=[1,0]  v=[2,3]                   q=[1,0]
      │                                  │
      ▼                                  ▼
  ┌─────────────┐   S ← S + k vᵀ    ┌─────────────┐
  │   outer     │ ───────────────▶  │  y = qᵀS    │
  │   product   │                   │             │
  └─────────────┘                   └─────────────┘
      │                                  │
      ▼                                  ▼
   S = [[2,3],                        y = [2,3]
        [0,0]]
   FIXED SIZE (d_k × d_v)       ← does not grow with the sequence
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Matrix foundations

A vector is an ordered list; a matrix organizes rows and columns. Dimensions determine valid multiplications.

<!-- Instructor notes: Have dimensions written on the board before any operation. Explicitly reject one incompatible multiplication in front of the group: that reflex carries sessions 14 to 18, where shapes get harder to track mentally. Ask “what shape goes in, what shape comes out?” every time. -->

---

# Check — Matrix foundations

> S is 2×2 and you are handed k=[1,0,2]. Which multiplication fails exactly, which dimension must you fix first, and why must this check precede the calculation rather than follow it?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Dot product

A dot product summarizes vector alignment in one number. It compares a query and a key.

`q·k=Σqᵢkᵢ`

<!-- Instructor notes: Ask for the sign of the dot product before computing. Two orthogonal vectors give zero, and that zero is what makes addressing possible: without it every query would read every write. Have a learner state that consequence rather than announcing it. -->

---

# Check — Dot product

> For k=[0,1] and q=[1,0] the dot product q·k is 0. What will the query read at that address, why is this zero sought rather than suffered, and what would happen if every key were identical?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Outer product

Outer product k vᵀ produces a matrix: an associative write linking key and value directions.

`S←S+k vᵀ`

<!-- Instructor notes: Many confuse dot and outer products. Have learners name each output shape — a scalar versus a matrix — before moving on, and write both side by side. Left untreated here, this confusion reliably resurfaces in session 14 on the delta rule. -->

---

# Check — Outer product

> Write k vᵀ for k=[0,1] and v=[5,1], then give the full S. Which row of S changes, which stays untouched, and which property of k explains that localized write?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Reading state

A query reads memory through qᵀS. Unlike KV cache, stored rows do not grow with every token.

`y=qᵀS`

<!-- Instructor notes: Hide the result and take a show-of-hands prediction for y. The classic error is expecting the last written value instead of the sum the query reconstructs. Collecting one wrong prediction and repairing it publicly beats walking through the correct calculation. -->

---

# Check — Reading state

> After both orthogonal writes, predict y for q=[1,1] BEFORE computing, then check. Does the result match any actually stored value, and what does that teach you about what “reading” means here?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Fixed memory

S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary.

<!-- Instructor notes: Connect to product cost: have them compute KV cache memory at 100,000 tokens, then compare with S, unchanged. The numeric contrast carries the whole session and sets up session 18. Do not supply the result: have them produce it. -->

---

# Check — Fixed memory

> The sequence grows from 1,000 to 100,000 tokens. What happens to the size of S, what happens to a KV cache, and which of the two shows up on a production service’s memory bill?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Interference

Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination.

<!-- Instructor notes: Have learners construct an interference case themselves by choosing their own similar keys. A collision they built is retained far better than one they were shown, and makes “keys separated enough” concrete ahead of the session 16 gates. -->

---

# Check — Interference

> The third write reuses k=[1,0] and the read returns [11,12] instead of [2,3] or [9,9]. Name precisely the quantity that was lost, then propose a measurement that would detect this interference in production without inspecting S.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

With zero S, k=[1,0] and v=[2,3], the write gives [[2,3],[0,0]]. Query q=[1,0] reads [2,3]. Trying a three-dimensional key also reveals why shape checks are mandatory.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
S = [[0,0],      initial state (2×2), empty
     [0,0]]

write 1 : k=[1,0]  v=[2,3]
  k vᵀ = [[1*2, 1*3],   = [[2,3],
          [0*2, 0*3]]      [0,0]]
  S    = [[2,3],[0,0]]

write 2 : k=[0,1]  v=[5,1]         ORTHOGONAL key
  S    = [[2,3],[5,1]]

read q=[1,0] :  y = qᵀS = [2,3]    ✅ value 1 recovered exactly
read q=[0,1] :  y = qᵀS = [5,1]    ✅ value 2 recovered exactly

write 3 : k=[1,0]  v=[9,9]         REUSED key → collision
  S    = [[11,12],[5,1]]
read q=[1,0] :  y = [11,12]        ❌ neither [2,3] nor [9,9]: superposition

SHAPE CHECK: k(2) vᵀ(2) → S(2×2). A key [1,0,2] (3) is rejected.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Exact KV cache versus fixed matrix state

| Criterion | KV cache | State S (linear attention) |
|---|---|---|
| Memory for n tokens | grows as O(n) | constant, d_k × d_v |
| Recall of one token | exact | approximate, interference-prone |
| Cost per new token | O(n) (re-reads all) | O(1) (single update) |
| Breaking point | memory saturates on long context | similar keys → blended values |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/linear-delta-memory.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “Fixed-size memory = infinite context.”

S has a constant size, therefore constant information capacity: past that point writes superpose instead of accumulating cleanly. The trace shows it at write three, where [2,3] and [9,9] merge into [11,12]. A long context is not a preserved context: S always accepts a write, even when it can no longer discriminate.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “Reading qᵀS returns the value that was written.”

Only when keys are orthogonal — which is the case for the first two writes, and precisely why they read back exactly. With similar or reused keys the read returns a weighted blend: that is the definition of interference, not an implementation bug. The useful question is therefore never “is the value there?” but “are the keys separated enough?”

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

Fixed memory means neither perfect memory nor infinite context: capacity and interference remain bounded.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 8.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: S size depends on chosen dimensions, not directly on sequence length. This compression trades an exact trace for a superposed summary. Similar keys write in similar directions. Their values mix; a read may retrieve an unwanted combination. -->

---

# Synthesis

- Matrix foundations
- Dot product
- Outer product
- Reading state
- Fixed memory
- Interference

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
