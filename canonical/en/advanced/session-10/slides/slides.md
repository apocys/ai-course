## Learning path

- [The whole chain, with no magical box](#whole-chain)
- [One token during prefill and decode](#prefill-decode)
- [Decision canvas: match mechanism to pressure](#decision-canvas)
- [Bounded case study: one hybrid architecture narrative](#case-study)
- [Architecture project: defend one whole journey](#project)

## The whole chain, with no magical box

Follow one prompt through the architecture: text → token IDs → embeddings and position information → repeated sequence-mixing and per-token transformations → residual/depth pathways → normalization → output projection → logits → softmax probabilities → selected next token. Capability emerges from trained interactions among these parts; no single box is “the intelligence.”

**Newsroom analogy:** archives hold context, reporters retrieve relevant material, specialists analyze selected items, editors combine drafts, and the publisher chooses the next word. The analogy becomes misleading if we forget that every role is implemented by learned numerical transformations.

## One token during prefill and decode

During prefill, the known prompt exposes parallel matrix work. Exact-attention layers build per-token cache entries; recurrent layers process hardware-friendly chunks and carry a fixed-shape state; routed feed-forward layers send representations to selected experts. During decode, one new token updates recurrent states or appends cached records, then traverses experts and depth pathways before producing logits.

A hybrid architecture inherits both scaling behaviors: fixed recurrent state in some layers and token-growing cache in others. Decode speed depends on active parameters, state/cache traffic, expert communication, kernels and hardware—not one theoretical complexity label.

## Decision canvas: match mechanism to pressure

Start with the pressure, not a brand: exact old-token retrieval, very long decode, limited accelerator memory, conditional capacity, or deep-feature access. Then write five columns: mechanism; stored state; how state scales with tokens or layers; likely failure; measurement needed. Reject any proposal that lists components without a causal reason.

Example: a long-document assistant needs exact quotations and low memory. A defensible hybrid might keep selected exact-attention layers for precise records and use recurrent memory elsewhere. Measure quotation retrieval by distance, quality by task, bytes per active sequence, prefill throughput and decode latency. “Linear” or “sparse” alone is not a deployment verdict.

## Bounded case study: one hybrid architecture narrative

**Kimi is an illustration, not the course spine.** The official Kimi Linear report describes a hybrid architecture centered on Kimi Delta Attention, while the supplied educational packet uses the broader label “Kimi K3-style” for a chain that also discusses MLA, MoE and depth pathways. Use the case to ask which pressure each component addresses; do not turn one architecture into a universal recipe.

Safe claim: KDA is presented as a delta-style recurrent memory with finer learned decay and hardware-aware chunkwise computation. Unsafe without exact-version evidence: inventing layer counts, expert counts, schedules, activation equations, benchmark gains or component placement. Resolve such disputes with an official technical report or released implementation, not a diagram copied from commentary.

## Architecture project: defend one whole journey

Deliver one diagram and a four-minute defense. Trace a token from input to output. Label every stored state, its shape and scaling behavior. For each nontrivial component, name the lower-complexity baseline, the failure that motivated the addition, and the measurement that would justify keeping it. Include one deliberate removal: simplify the architecture and predict what breaks.

Evaluation rewards justified simplicity, causal trace quality, tensor/state clarity, evidence calibration and operational measurement. It penalizes brand-led design, unsupported product numbers and mechanisms included only because they sound advanced. The final question is practical: which architecture reaches the required quality, latency, memory and cost on the actual workload and hardware?

## Slide sequence

**01**

### The whole chain, with no magical box

Follow one prompt through the architecture: text → token IDs → embeddings and position information → repeated sequence-mixing and per-token transformations → residual/depth pathways → normalization → output projection → logits → softmax probabilities → selected next token. Capability emerges from trained interactions among these parts; no single box is “the intelligence.” Newsroom analogy: archives hold context, repo

**02**

### One token during prefill and decode

During prefill, the known prompt exposes parallel matrix work. Exact-attention layers build per-token cache entries; recurrent layers process hardware-friendly chunks and carry a fixed-shape state; routed feed-forward layers send representations to selected experts. During decode, one new token updates recurrent states or appends cached records, then traverses experts and depth pathways before producing logits. A hyb

**03**

### Decision canvas: match mechanism to pressure

Start with the pressure, not a brand: exact old-token retrieval, very long decode, limited accelerator memory, conditional capacity, or deep-feature access. Then write five columns: mechanism; stored state; how state scales with tokens or layers; likely failure; measurement needed. Reject any proposal that lists components without a causal reason. Example: a long-document assistant needs exact quotations and low memo

**04**

### Bounded case study: one hybrid architecture narrative

Kimi is an illustration, not the course spine. The official Kimi Linear report describes a hybrid architecture centered on Kimi Delta Attention, while the supplied educational packet uses the broader label “Kimi K3-style” for a chain that also discusses MLA, MoE and depth pathways. Use the case to ask which pressure each component addresses; do not turn one architecture into a universal recipe. Safe claim: KDA is pre

**05**

### Architecture project: defend one whole journey

Deliver one diagram and a four-minute defense. Trace a token from input to output. Label every stored state, its shape and scaling behavior. For each nontrivial component, name the lower-complexity baseline, the failure that motivated the addition, and the measurement that would justify keeping it. Include one deliberate removal: simplify the architecture and predict what breaks. Evaluation rewards justified simplici

## Quick checks

**1. Which component converts the final hidden vector into vocabulary scores?**

### Answer and reasoning

The output projection, often called the language-model head, produces one logit per vocabulary token. Softmax can then convert those logits into a probability distribution.

**2. Why is a hybrid architecture not automatically better?**

### Answer and reasoning

Every additional mechanism adds implementation, optimization, memory or communication cost. A hybrid earns its place only when measured failures justify those costs on the target workload.

## Evidence boundaries and primary sources

Established mechanisms are linked to primary reports. Exact implementation and performance claims remain version- and hardware-dependent. The supplied educational document is a curriculum source packet, not authority for unverified product specifications.

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Parallelizing Linear Transformers with the Delta Rule](https://arxiv.org/abs/2406.06484)
- [Kimi Linear technical report](https://arxiv.org/abs/2510.26692)
- [DeepSeek-V2 technical report](https://arxiv.org/abs/2405.04434)
- [Sparsely-Gated Mixture-of-Experts](https://arxiv.org/abs/1701.06538)
- [Attention Residuals technical report](https://arxiv.org/abs/2603.15031)
