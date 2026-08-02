## Learning path

- [Two memory strategies](#two-memories)
- [Interference and the DeltaNet correction](#delta)
- [Gates and chunks: remember selectively, compute efficiently](#gates-chunks)
- [MLA and MoE solve different bottlenecks](#mla-moe)
- [Depth pathways and the architecture decision](#depth)

## Two memory strategies

Exact softmax attention resembles a video archive: each earlier token keeps a Key and Value record. A recurrent linear-attention state resembles meeting notes: many events share one fixed-size summary matrix `S`. Exact records grow with the number of tokens and preserve direct access. A fixed-size state does not grow with token count, but several associations must share the same limited grid.

Linear attention writes an association with an outer product, for example `S ← S + φ(k)vᵀ`, and reads with `φ(q)ᵀS`. The dimensions of S depend on representation width, not history length. Fixed-size does **not mean unlimited perfect memory**; compression trades storage growth for interference and information loss.

## Interference and the DeltaNet correction

**Whiteboard analogy:** additive memory writes every answer into a limited grid. Similar keys write in overlapping regions, so later reads retrieve mixtures. DeltaNet asks what the state already returns before writing. It computes `v_old=kᵀS`, error `e=v−v_old`, then writes only the correction: `S ← S + βkeᵀ`.

If memory already returns the desired value, the error is zero. If the answer changes from `[2,3]` to `[5,1]`, the update writes `[3,−2]` rather than blindly adding `[5,1]`. The state acts as fast weights: temporary numbers updated while reading this sequence, distinct from model parameters learned across training data.

## Gates and chunks: remember selectively, compute efficiently

A learned gate controls retention and writing. A simple decay `S ← αS` lets old influence fade; a gated delta update then corrects the relevant association. Channel-wise decay can let one coordinate retain a long topic while another refreshes local syntax. That flexibility does not create free capacity—it decides how limited capacity is spent.

Recurrent updates are naturally sequential. Chunking groups perhaps 64 tokens into hardware-friendly matrix work during prefill while carrying the final state into the next chunk. A lower-triangular causal structure ensures token 12 cannot use token 13. Chunking reorganizes computation; it does not weaken causality or turn approximate memory into exact retrieval.

## MLA and MoE solve different bottlenecks

**MLA** compresses per-token attention records into a smaller learned latent and reconstructs head-specific forms when needed. It is a zipped folder per token: smaller than expanded copies, but the number of folders still grows with tokens. MLA is therefore not the same as one fixed recurrent state for the whole past.

**Mixture-of-Experts (MoE)** addresses per-token feed-forward capacity. A router scores experts, selects a small top-k set, runs only them, and combines their outputs. The hospital analogy is useful: reception routes each patient to a few specialists. But routers can overload one expert, and moving tokens between devices can dominate runtime. Total parameters, active parameters and communication are separate quantities.

## Depth pathways and the architecture decision

Standard residual connections preserve a running draft: `x_next=x+F(x)`. In very deep stacks, useful earlier features may become difficult to recover from the accumulated stream. Attention Residuals (AttnRes) treat earlier layer outputs as records and learn a weighted retrieval over depth. This can improve selective access, but it costs memory and communication; blockwise variants keep coarser checkpoints.

No component wins universally. Choose by the failure and hardware budget: exact records favor precise token access; recurrent memory favors bounded state; MLA reduces bytes per cached token; MoE adds conditional specialist capacity; AttnRes changes access across depth. The useful architecture diagram labels what each mechanism stores, how its state scales, and which evidence supports the claimed benefit.

## Slide sequence

**01**

### Two memory strategies

Exact softmax attention resembles a video archive: each earlier token keeps a Key and Value record. A recurrent linear-attention state resembles meeting notes: many events share one fixed-size summary matrix S . Exact records grow with the number of tokens and preserve direct access. A fixed-size state does not grow with token count, but several associations must share the same limited grid. Linear attention writes a

**02**

### Interference and the DeltaNet correction

Whiteboard analogy: additive memory writes every answer into a limited grid. Similar keys write in overlapping regions, so later reads retrieve mixtures. DeltaNet asks what the state already returns before writing. It computes v_old=kᵀS , error e=v−v_old , then writes only the correction: S ← S + βkeᵀ . If memory already returns the desired value, the error is zero. If the answer changes from [2,3] to [5,1] , the upd

**03**

### Gates and chunks: remember selectively, compute efficiently

A learned gate controls retention and writing. A simple decay S ← αS lets old influence fade; a gated delta update then corrects the relevant association. Channel-wise decay can let one coordinate retain a long topic while another refreshes local syntax. That flexibility does not create free capacity—it decides how limited capacity is spent. Recurrent updates are naturally sequential. Chunking groups perhaps 64 token

**04**

### MLA and MoE solve different bottlenecks

MLA compresses per-token attention records into a smaller learned latent and reconstructs head-specific forms when needed. It is a zipped folder per token: smaller than expanded copies, but the number of folders still grows with tokens. MLA is therefore not the same as one fixed recurrent state for the whole past. Mixture-of-Experts (MoE) addresses per-token feed-forward capacity. A router scores experts, selects a s

**05**

### Depth pathways and the architecture decision

Standard residual connections preserve a running draft: x_next=x+F(x) . In very deep stacks, useful earlier features may become difficult to recover from the accumulated stream. Attention Residuals (AttnRes) treat earlier layer outputs as records and learn a weighted retrieval over depth. This can improve selective access, but it costs memory and communication; blockwise variants keep coarser checkpoints. No componen

## Quick checks

**1. Why can two memories interfere in a fixed-size state?**

### Answer and reasoning

Their keys are not perfectly separate, so their outer-product writes overlap in the same limited matrix. A later query can retrieve a mixture rather than one original value.

**2. What does the delta rule write?**

### Answer and reasoning

It writes the difference between the desired value and the value currently retrieved for that key. If the retrieved value is already correct, the update is zero.

## Evidence boundaries and primary sources

Established mechanisms are linked to primary reports. Exact implementation and performance claims remain version- and hardware-dependent. The supplied educational document is a curriculum source packet, not authority for unverified product specifications.

- [Parallelizing Linear Transformers with the Delta Rule](https://arxiv.org/abs/2406.06484)
- [DeepSeek-V2 technical report](https://arxiv.org/abs/2405.04434)
- [Sparsely-Gated Mixture-of-Experts](https://arxiv.org/abs/1701.06538)
- [Attention Residuals technical report](https://arxiv.org/abs/2603.15031)
