---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# How a model learns from examples

Follow a complete learning loop without advanced math: example, prediction, error, small adjustment, repetition.

**Applied AI · beginner · Session 11**

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Distinguish model training from model use.
- Explain the role of examples, error, and parameters.
- Run one simple numerical update.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

```text
ONE EXAMPLE                       THE MODEL
 input  x = 2                      weight w = 0.4
 target y = 1
      │                                 │
      └────────────────┬────────────────┘
                       ▼
               ┌────────────────┐
               │  prediction    │   p = w × x = 0.8
               └───────┬────────┘
                       ▼
               ┌────────────────┐
               │  error         │   e = y − p = 0.2
               └───────┬────────┘
                       ▼
               ┌────────────────┐
               │  update        │   w ← w + 0.1 × e = 0.42
               └───────┬────────┘
                       │
      ┌────────────────┘  repeat over millions of examples
      ▼
 TRAINING: w changes       │   CONVERSATION: w is frozen, only context varies
```

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. An example and a target

An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal.

<!-- Instructor notes: Have the room write “what I give” and “what I expect” side by side for three of their own examples. Do not judge quality: the point is that they see the target as data, not an instruction. -->

---

# Check — An example and a target

> The target for “the sky is…” is “blue”. Propose a second example with a different target, and say what comparing the two teaches the model that one example alone cannot.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 2. The prediction

The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern.

<!-- Instructor notes: Have them compute 0.4 × 2 before revealing the result, then ask by show of hands whether 0.8 is “wrong”. Harvest the hesitation: it shows an imperfect prediction is not a failure. -->

---

# Check — The prediction

> With w = 0.4 and x = 2, the prediction is 0.8. Which value of w would give exactly the target 1, and how do you find it without running the loop?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 3. Measure the error

A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth.

`error = target − prediction`

<!-- Instructor notes: Ask for the sign of the error before its value. Have them test a prediction above the target (1.3) so the negative sign emerges in the room rather than on the slide. -->

---

# Check — Measure the error

> Here e = 1 − 0.8 = 0.20. What would e be if the prediction were 1.3? Give the sign and say which way the weight must then move.

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 4. Adjust one parameter

A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting.

`new weight = old weight + learning rate × error`

<!-- Instructor notes: Have them run the update by hand three times at rate 0.1, then rerun at 3. The 0.42 / 1.00 contrast must be lived on the board; do not hand them the conclusion. -->

---

# Check — Adjust one parameter

> With a rate of 0.1, w goes from 0.4 to 0.42. Redo the computation with a rate of 3, then the new prediction. Did the model get better or worse?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 5. Repeat across many examples

One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities.

<!-- Instructor notes: Ask how many steps it would take to reach w = 0.5 at rate 0.001. Let the order of magnitude surprise them: it is the best entry point to pre-training corpus scale. -->

---

# Check — Repeat across many examples

> After the update, w = 0.42. A second example has x = 1 and target 0.5. Compute prediction and error: why is a weight tuned on the first example not enough?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# 6. Training ≠ conversation

During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights.

<!-- Instructor notes: Run it live: correct the assistant in a chat, then open a fresh conversation and ask the same question. The observed relapse settles the debate better than any explanation. -->

---

# Check — Training ≠ conversation

> You correct the model in chat and its next answer improves. Did the weight 0.42 change? If not, where does the correction live, and what happens when you open a new conversation?

<!-- Instructor notes: Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly. -->

---

# Worked case — data

With weight 0.4, input 2, and target 1: prediction 0.8, error 0.2. With learning rate 0.1, the weight increases slightly. The lab shows the new prediction moving closer to 1.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — full trace

```text
Data: x = 2, target y = 1. Start: w = 0.4, learning rate = 0.1

step 1  p = 0.4 × 2 = 0.8      e = 1 − 0.8 = 0.20
        w = 0.4 + 0.1 × 0.20 = 0.42
step 2  p = 0.42 × 2 = 0.84    e = 1 − 0.84 = 0.16   ✅ error went down
        w = 0.42 + 0.1 × 0.16 = 0.436
step 3  p = 0.872              e = 0.128             ✅ converging toward w = 0.5

SAME EXAMPLE, RATE = 3 (step too large)
step 1  w = 0.4 + 3 × 0.20 = 1.00   p = 2.00   e = 1 − 2.00 = −1.00
step 2  w = 1.00 + 3 × (−1.00) = −2.00   p = −4.00   e = 5.00
        ❌ error explodes: the step overshoots the good zone every round

UNIT CHECK: e carries the unit of the target; rate × e is added to a weight, so
"rate" is unitless. A rate of 0.1 moves w by 2% of x here.
```

<!-- Instructor notes: Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line. -->

---

# Choosing the learning rate on this example

| Rate | w after one step (from 0.4) | What you observe |
|---|---|---|
| 0.001 | 0.4002 | Progress nearly invisible: thousands of steps needed |
| 0.1 | 0.42 | Steady error decrease: healthy regime |
| 1.0 | 0.60 | Jumps past 0.5 then back: oscillation |
| 3.0 | 1.00 | Divergence: error grows at every step |

<!-- Instructor notes: Have learners fill the final row before revealing it: that trade-off is what decides in production. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/training-step.html?lang=en

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

> “The model memorizes the right answer once you give it.”

The target is never stored: it only produces the number e = 0.20, which moves w from 0.4 to 0.42. No trace of “blue” enters the model — only a setting moves.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Common error 2

> “A bigger step means faster learning.”

The trace contradicts it: at rate 3, w jumps to 1.00 then −2.00 and the error goes from 0.20 to 5.00. Useful speed stops where the step overshoots the target.

<!-- Instructor notes: Have the group produce the smallest counterexample before giving the correction. -->

---

# Validity boundary

This one-weight loop is a teaching model. Real models have many parameters, gradients, and optimizers.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Established mechanisms; numerical simplifications are pedagogical.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

<!-- Instructor notes: One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities. During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights. -->

---

# Synthesis

- An example and a target
- The prediction
- Measure the error
- Adjust one parameter
- Repeat across many examples
- Training ≠ conversation

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
