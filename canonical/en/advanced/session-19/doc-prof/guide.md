# Teacher guide — Mixture-of-Experts: routing and capacity

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Mixed: established mechanisms + source-reported Kimi K3-style choices.

## Observable objectives

- Run top-k routing.
- Diagnose overload.
- Separate total and active parameters.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Why experts

A dense block activates the same parameters for every token. MoE has multiple subnetworks and activates only some, increasing total capacity without identical dense cost.

### 2. Router

Router produces a score per expert from token representation. Scores are learned decisions, not guaranteed human categories.

### 3. Top-k and mixture

Selected k experts compute outputs that are then weighted. A shared expert may always be active while others are routed.

### 4. Capacity

Each expert accepts limited tokens per batch. Excess concentration causes overflow, queues, or dropped tokens depending on implementation.

### 5. Load balancing

Auxiliary loss encourages more uniform distribution. Too strong may fight useful specialization; too weak permits overloaded experts.

### 6. Communication

Across devices, tokens travel to experts and back. All-to-all can dominate latency even when active compute looks small.

## Demonstrated example

Scores [2.1,1.8,0.2] give softmax about [0.47,0.38,0.15]. With top-2, experts 1 and 2 are active. If expert 1 has reached capacity, routing must apply the overflow policy.

## Misconceptions to intercept

- A known formula does not guarantee a precise product implementation.
- A fixed state is neither perfect nor infinite.
- A visualization explains local causality, not all model behavior.

## Assessment rubric

- 0: repeats vocabulary without a causal chain
- 1: traces the mechanism with help
- 2: computes and explains one limitation
- 3: compares an alternative and classifies evidence

## Honest boundary

Activation names and exact expert counts attributed to a named model remain source-reported until primary evidence is attached.
