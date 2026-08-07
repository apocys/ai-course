---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Mixture-of-Experts: routing and capacity

Trace router scores, top-k, shared/routed experts, capacity, and communication.

**Applied AI · advanced · Session 19**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Run top-k routing.
- Diagnose overload.
- Separate total and active parameters.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
           h_t (representation of token t)
                      │
                      ▼
              ┌───────────────┐
              │    ROUTER     │  logits [2.1, 1.8, 0.2, …]
              └───────┬───────┘
                      ▼  softmax → [0.529, 0.392, 0.079]
              ┌───────────────┐
              │  TOP-k (k=2)  │  keeps E1, E2
              └───────┬───────┘
        ┌─────────────┼─────────────┬──────────────┐
        ▼             ▼             ▼              ▼
   ┌────────┐   ┌────────┐    ┌────────┐    ┌──────────┐
   │ E1 C=5 │   │ E2 C=5 │    │ E3 C=5 │    │  SHARED  │
   │ 6 req. │   │ 4 req. │    │ 3 req. │    │  always  │
   │ ❌ 1   │   │   ok   │    │   ok   │    │   on     │
   │dropped │   │        │    │        │    │          │
   └───┬────┘   └───┬────┘    └───┬────┘    └────┬─────┘
       └────────────┴─────────────┴──────────────┘
                      ▼  weighted sum + residual
                   h_t′  (all-to-all return if multi-GPU)
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Why experts

A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost.

<!-- Instructor notes: Open with a vote: “26B or 1.2B — which number do you quote your GPU vendor?” Both numbers have a use, and confusing them is what wrecks real budgets. -->

---

# Check — Why experts

> Here 26B total parameters but 1.2B active per token. Which quantity determines GPU memory at load time, and which determines FLOPs per token?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. Router

Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.

<!-- Instructor notes: Have the softmax computed by hand exactly once, then erase the scores and ask them to guess the token’s domain. The impossibility of answering is the lesson, not a failed exercise. -->

---

# Check — Router

> The router gives [0.529, 0.392, 0.079] for t1. What if the third logit went from 0.2 to 1.9 — which top-2 decision changes, and has the router thereby “understood” the token?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Top-k and mixture

Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed.

<!-- Instructor notes: Physically hand the 8 tokens to 4 learner-“experts” in the room, 5 chips each. Overflow is better lived than explained. -->

---

# Check — Top-k and mixture

> The renormalized weights for t1 are 0.574 and 0.426. Recompute them from 0.529 and 0.392, then say what the shared expert adds to that sum and why it is not part of the top-2.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Capacity

Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation.

<!-- Instructor notes: Do not announce C = 5: derive the formula, then let the room discover that E1 wants 6. The drop must be a surprise they computed themselves. -->

---

# Check — Capacity

> C = ceil(8×2/4 × 1.25) = 5 and E1 requests 6. Recompute C for f = 1.0 then f = 2.0: how many tokens are dropped in each case, and how many slots stay empty?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Load balancing

Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts.

<!-- Instructor notes: Frame the dilemma as a slider, not a setting: “push balancing to 4/4/4/4 — what did you break?” Have them name the loss before you supply the word “specialization”. -->

---

# Check — Load balancing

> The observed split is 6/4/3/3 instead of 4/4/4/4. A very strong auxiliary loss would force it uniform: what would be lost if E1 were the only useful expert for those tokens?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Communication

Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small.

<!-- Instructor notes: Have the 4 GPUs drawn on the board and trace t7’s path (E2 then E4) there and back. Counting arrows aloud reframes the “MoE is free” debate in thirty seconds. -->

---

# Check — Communication

> 15 used slots out of 20 reserved still travel over the network. If the 4 experts live on 4 GPUs, how many all-to-all hops does a single top-2 token trigger, and why do 1.2B active parameters not guarantee speed?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

Scores [2.1,1.8,0.2] give softmax about [0.529,0.392,0.079]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
BATCH: T = 8 tokens, E = 4 experts, k = 2, capacity factor f = 1.25
CAPACITY C = ceil(T×k/E × f) = ceil(8×2/4 × 1.25) = ceil(5) = 5

ROUTER on t1: logits [2.1, 1.8, 0.2]
  exp = [8.166, 6.050, 1.221]   sum = 15.437
  softmax = [0.529, 0.392, 0.079]
  top-2 → E1, E2; renormalized weights 0.529/0.921 = 0.574 and 0.426

ASSIGNMENTS (arrival order within the batch):
  t1 → E1,E2   t2 → E1,E3   t3 → E1,E2   t4 → E1,E4
  t5 → E1,E3   t6 → E1,E2   t7 → E2,E4   t8 → E3,E4

COUNTS        E1 = 6   E2 = 4   E3 = 3   E4 = 3   (total 16 = 8×2 ✅)

E2, E3, E4 ≤ 5 → accepted                              ✅
E1 = 6 > C = 5 → the 6th arrival (t6) is dropped       ❌
  t6 only gets E2: its output carries just 0.426 of the
  intended mixture; 57.4% of the expert signal is lost,
  and only the residual + shared expert rescue the token.

UTILIZATION: E1 5/5=100%  E2 4/5=80%  E3 3/5=60%  E4 3/5=60%
  slots reserved 4×5 = 20, used 15 → 25% padding paid over all-to-all

SHAPE CHECK: logits [T=8, E=4] → dispatch [E=4, C=5, d_model].
A [4, 4, d] buffer would refuse E1 at its 5th token: capacity is a
tensor dimension, not an optional policy.

PARAMETERS: 64 routed experts × 0.4B + 1 shared × 0.4B = 26B total
  active per token = (2 + 1) × 0.4B = 1.2B → ratio ≈ 21×
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Overflow policies when E1 receives 6 tokens for C = 5

| Policy | What happens to t6 | Real cost |
|---|---|---|
| Drop | loses E1, keeps 0.426 of the mixture | degraded quality, stable latency |
| Reroute to E2/E3 | handled by the 3rd-best score | router decision overridden |
| Capacity f = 2.0 (C = 8) | accepted, nothing dropped | 32 slots for 16 tokens: 50% padding |
| Queue to next batch | processed in the next micro-batch | extra all-to-all, sawtooth latency |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/moe-attnres.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “Each expert specializes in a domain: math, code, French.”

The router emits learned logits ([2.1, 1.8, 0.2]), not labels. In the trace t1 and t3 both go to E1+E2 without sharing a topic, and t6 ends on E2 only because E1 was full. Observed specialization is statistical, often unreadable, and reshaped by the balancing loss alone.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “1.2B active out of 26B, so it is 21× faster than an equivalent dense model.”

The 21× ratio concerns FLOPs only. All 26B must sit in memory, the 20 reserved slots (25% of them padding) cross the all-to-all in both directions, and the step is paced by the busiest expert — E1 at 100% occupancy. In practice latency is often dominated by communication, not active compute.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 14.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts. Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small. -->

---

# Synthesis

- Why experts
- Router
- Top-k and mixture
- Capacity
- Load balancing
- Communication

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
