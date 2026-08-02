# Teacher guide — Synthesis: a hybrid long-context architecture

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Mixed: established mechanisms + source-reported Kimi K3-style choices.

## Observable objectives

- Trace a token’s complete path.
- Justify every component.
- Produce a bounded design verdict.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. Before inference

Pre-training learns embeddings, projections, routers, and gates. At inference, these parameters are applied; only context, caches, and fast states evolve.

### 2. Input and representation

Text becomes tokens then embeddings. Residual stream carries one representation per position through blocks.

### 3. Sequence mixing

A layer may use Q/K/V attention with cache, fixed delta memory, or a hybrid composition. Each choice defines fidelity, memory growth, and parallelism.

### 4. Experts

Router sends each token to a small subset of expert FFNs. Capacity and communication must be budgeted alongside active compute.

### 5. Depth and output

Residual connections, optionally complemented by depth retrieval, feed normalization then vocabulary projection and next-token softmax.

### 6. Prefill then decode

Prefill processes known tokens in parallel chunks and fills caches/states. Each decode step adds one token, reads available past, updates states, and repeats.

## Demonstrated example

Bounded design: periodic exact-attention layers for faithful retrieval, delta layers between them for fixed state, MLA to reduce per-token cache, MoE for conditional capacity, and spaced depth checkpoints. Verdict depends on quality/latency/memory measurements on the real task.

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

There is no universally best assembly. A diagram is a hypothesis; only controlled tests, hardware profiles, and user evaluations establish value.
