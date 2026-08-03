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

**Learner check — Kimi Delta Attention: a bounded case study:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket. -->

---

# Session contract

- Explain per-channel decay.
- Assemble the conceptual KDA chain.
- Classify claims by evidence strength.

**Prediction — Session contract:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them. -->

---

# Mechanism map

- 1. Established mechanism
- 2. Per-channel decay
- 3. Delta correction
- 4. Chunkwise execution
- 5. Source-reported
- 6. Evidence habit

**Comparison — Mechanism map:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Connect every step to the next with a causal verb. Flag any merely decorative arrow. -->

---

# 1. Established mechanism

Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product.

**Boundary — 1. Established mechanism:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product. Have learners draw shapes before any operation, then reject one incompatible multiplication. -->

---

# 2. Per-channel decay

Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity.

**Learner check — 2. Per-channel decay:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity. Elicit sign or order of magnitude, calculate, then explain the delta. -->

---

# 3. Delta correction

Target corrects what memory already predicts for the current key. Combining with forgetting avoids both raw accumulation and total inertia.

**Prediction — 3. Delta correction:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Target corrects what memory already predicts for the current key. Combining with forgetting avoids both raw accumulation and total inertia. Compare this mechanism with the previous one using one shared input and two observable outputs. -->

---

# 4. Chunkwise execution

Block computation targets parallel prefill while carrying fixed state between blocks. It is an implementation strategy, not proof of quality.

**Comparison — 4. Chunkwise execution:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Block computation targets parallel prefill while carrying fixed state between blocks. It is an implementation strategy, not proof of quality. Hide the formula and rebuild an input → transformation → state → output chain. -->

---

# 5. Source-reported

The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”.

**Boundary — 5. Source-reported:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”. Test a boundary value; name what stays fixed and what stops being true. -->

---

# 6. Evidence habit

Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence.

**Learner check — 6. Evidence habit:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence. Ask for a counterexample and one measurement that distinguishes this mechanism from an alternative. -->

---

# Worked case — data

For vector gate [0.9,0.2], the first channel retains almost all its trace while the second forgets quickly. The same delta correction can therefore have different temporal effects by channel.

**Prediction — Worked case — data:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Hide the final result. Elicit sign, shape, and order of magnitude before every operation. -->

---

# Worked case — check

Check: **shapes · sign · order of magnitude · interpretation**

**Comparison — Worked case — check:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: For vector gate [0.9,0.2], the first channel retains almost all its trace while the second forgets quickly. The same delta correction can therefore have different temporal effects by channel. Locate an inconsistency at the first faulty step rather than repairing only the final line. -->

---

# Causal lab

**Predict → change one variable → run → explain the delta**

/interactives/curriculum/chunk-gate-memory.html?lang=en

**Boundary — Causal lab:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute. -->

---

# Common error 1

Confusing a local relation with a global guarantee.

**Learner check — Common error 1:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product. Ask for the smallest counterexample. -->

---

# Common error 2

Reciting a formula without checking shapes or assumptions.

**Prediction — Common error 2:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity. Annotate every symbol before calculation. -->

---

# Validity boundary

Exact Kimi K3 specifications are not claimed as verified in this lesson; they require an identifiable primary publication.

**Comparison — Validity boundary:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: The boundary is not a footnote: it defines the cases where the mechanism no longer suffices. -->

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

**Boundary — Evidence status:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision. -->

---

# Sources to inspect

- Owner-supplied bilingual course packet, Chapter 12.
- Vaswani et al., Attention Is All You Need (2017).
- Course source packet supplied by the owner; named-product details remain source-reported until primary verification.

**Learner check — Sources to inspect:** name the input, transformation, retained state, and output. Which arrow must be verified first, and what concrete trace would confirm it?

<!-- Instructor notes: Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it. -->

---

# Transfer challenge

Change one assumption. Compare a baseline. Define a metric and rollback threshold.

**Prediction — Transfer challenge:** before changing one variable, state the expected direction, measurement to retain, and one condition that would invalidate your explanation. Record the reason before observing the result.

<!-- Instructor notes: The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”. Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence. -->

---

# Synthesis

- Established mechanism
- Per-channel decay
- Delta correction
- Chunkwise execution
- Source-reported
- Evidence habit

**Comparison — Synthesis:** choose a simpler baseline, keep the same input, and define the metric and threshold that will decide between both options. State which option loses under the reversed constraint.

<!-- Instructor notes: Rebuild the chain without looking at the slides. Reopen only the first break. -->

---

# Exit ticket

**Mechanism · trace · observation · boundary · evidence · next experiment**

**Boundary — Exit ticket:** write one defensible claim, its current evidence level, and the next observation that could change your verdict. Separate what is measured from what remains a hypothesis.

<!-- Instructor notes: Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion. -->
