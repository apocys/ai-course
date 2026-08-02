---
marp: true
theme: spawnkit
paginate: true
author: "Yann Isola"
lang: en
---

# Kimi Delta Attention: a bounded case study

Study a reported combination of delta correction, per-channel decay, and chunkwise computation without turning product numbers into established facts.

---

# Objectives

- Explain per-channel decay.
- Assemble the conceptual KDA chain.
- Classify claims by evidence strength.

---

# Causal map

1. Established mechanism → 2. Per-channel decay → 3. Delta correction → 4. Chunkwise execution → 5. Source-reported → 6. Evidence habit

---

# 1. Established mechanism

Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Delta memory reads, compares, and corrects. A decay gate controls inherited state. These ideas can be studied independently of a named product.

---

# 2. Per-channel decay

Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Instead of one α, a gate vector can retain some dimensions and forget others. This increases control and complexity.

---

# 3. Delta correction

Target corrects what memory already predicts for the current key. Combining with forgetting avoids both raw accumulation and total inertia.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Target corrects what memory already predicts for the current key. Combining with forgetting avoids both raw accumulation and total inertia.

---

# 4. Chunkwise execution

Block computation targets parallel prefill while carrying fixed state between blocks. It is an implementation strategy, not proof of quality.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Block computation targets parallel prefill while carrying fixed state between blocks. It is an implementation strategy, not proof of quality.

---

# 5. Source-reported

The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> The supplied document attributes this combination to a Kimi K3-style architecture. Without attached primary evidence, layer counts, ratios, and performance remain “source-reported”.

---

# 6. Evidence habit

Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence.

---

# Understanding check

Which variable changes directly in this step? What remains fixed?

> Separate: verifiable general equation, reported implementation choice, and experimental result. A more precise claim requires more precise evidence.

---

# Worked example

For vector gate [0.9,0.2], the first channel retains almost all its trace while the second forgets quickly. The same delta correction can therefore have different temporal effects by channel.

---

# Causal lab

/interactives/curriculum/chunk-gate-memory.html?lang=en

Change one variable, predict, run, explain the delta.

---

# Limitation

Exact Kimi K3 specifications are not claimed as verified in this lesson; they require an identifiable primary publication.

---

# Evidence status

Mixed: established mechanisms + source-reported Kimi K3-style choices.

---

# Synthesis

- 1. Established mechanism
- 2. Per-channel decay
- 3. Delta correction
- 4. Chunkwise execution
- 5. Source-reported
- 6. Evidence habit

---

# Exit ticket

Write: mechanism, evidence, boundary, next experiment.
