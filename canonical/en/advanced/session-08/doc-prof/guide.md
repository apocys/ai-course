## Learning path

- [The problem: retrieve the right earlier record](#problem)
- [Three learned views: Query, Key and Value](#projections)
- [Worked trace: scores → weights → blended values](#numeric-trace)
- [Multiple heads and the causal mask](#heads-mask)
- [From attention arithmetic to runtime cost](#runtime)

## The problem: retrieve the right earlier record

Use one running sentence: **Maya opened the red book because she needed it.** At *it*, the model needs information associated with *book*, not merely the nearest word and not every earlier token equally.

**Analogy:** a librarian receives a request, compares it with catalogue labels, and returns the content behind the best-matching labels. The analogy is useful only if we keep three roles separate: the request, the address, and the returned content.

## Three learned views: Query, Key and Value

Each token starts with a hidden vector `x`. Three learned matrices make three projections: `Q = xWQ`, `K = xWK`, and `V = xWV`. The **Query** describes what the current position seeks. The **Key** advertises what an earlier position can match. The **Value** carries the information returned when that position receives weight.

WQ, WK and WV are learned parameters, not hand-written labels. “Query asks, Key advertises, Value answers” is a memory hook—not a claim that a coordinate has a tidy human meaning.

## Worked trace: scores → weights → blended values

Use one two-dimensional head. Let the query at *it* be `q=[1,1]`. Keys are Maya `[0,1]`, opened `[0.5,0.5]`, book `[1,1]`, and she `[0,0.8]`. The scaled dot-product score is `(q·k)/√d_head`; here `√d_head=√2≈1.414`.

The scores are approximately `[0.707, 0.707, 1.414, 0.566]`. Softmax converts them into positive weights summing to one: approximately `[0.204, 0.204, 0.414, 0.177]`. Values Maya `[1,0]`, opened `[0,0.5]`, book `[0,1]`, and she `[0.8,0]` are blended by those weights. The weighted output is approximately `[0.346,0.516]`, carrying strong book/object information plus smaller person/action context.

The model does not pick one database row. Attention makes a weighted mixture. That expressiveness is also a limitation: a bright weight is not a complete causal explanation.

## Multiple heads and the causal mask

One matching space may be insufficient. Multi-head attention runs several learned Q/K/V systems in parallel. One head may become useful for reference, another for local syntax, another for topic continuity—but these human labels are illustrative, not guaranteed. Head outputs are concatenated and mixed through an output projection: `MultiHead(x)=Concat(head₁,…,head_h)Wout`.

Decoder-only prediction also needs a **causal mask**. Before softmax, future positions receive a score near negative infinity, making their weights zero. The position predicting *book* may inspect its prefix, never the answer to its right. The mask is a correctness condition, not a speed trick.

## From attention arithmetic to runtime cost

**Prefill** processes the known prompt and creates reusable keys and values. **Decode** generates one new token at a time. A KV cache stores the earlier Key and Value vectors so they are not recomputed. For each new token, the model writes one new key/value record but may read the entire earlier cache.

**Analogy:** prefill reads and indexes a case file; decode answers one follow-up at a time. The index avoids rereading every page, yet the shelf of index cards still grows with the conversation. This leads naturally to A9: can memory stay useful without retaining a full card for every token?

## 120-minute facilitation plan

0–12: reconstruct the running example. 12–35: manipulate the first numerical trace. 35–55: predict the limitation before revealing the next mechanism. 55–75: use the lab in pairs. 75–95: compare two architecture states. 95–112: defend one design removal. 112–120: answer the final check from memory.

### Misconceptions to repair

- A mechanism name explains a model. Repair: require state, update rule, scaling and evidence.
- Lower theoretical complexity guarantees faster runtime. Repair: measure kernels, traffic, communication and workload.
- A named architecture is a universal recipe. Repair: begin from the pressure and compare with a simpler baseline.

## Quick checks

**1. Why are token IDs not used directly as Query vectors?**

### Answer and reasoning

Token IDs are arbitrary labels. Learned projections operate on hidden vectors so matching can use learned coordinates. Nearby ID numbers do not imply nearby meanings.

**2. Why divide a dot-product score by √d_head?**

### Answer and reasoning

As head width grows, unscaled dot products tend to grow in magnitude. Scaling keeps scores in a range where softmax does not become sharp merely because the vectors have more coordinates.

**3. Does the largest attention weight prove complete causality?**

### Answer and reasoning

No. It identifies a strong contribution inside one attention computation. Other heads, layers, residual paths and nonlinear transformations also affect the output.

**4. What exactly does the KV cache save?**

### Answer and reasoning

It saves previously computed Key and Value vectors for attention layers. It avoids recomputing them, but ordinary per-token cache storage still grows with context length.

## Evidence boundaries and primary sources

Established mechanisms are linked to primary reports. Exact implementation and performance claims remain version- and hardware-dependent. The supplied educational document is a curriculum source packet, not authority for unverified product specifications.

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
