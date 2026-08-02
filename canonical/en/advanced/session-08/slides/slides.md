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

## Slide sequence

**01**

### The problem: retrieve the right earlier record

Use one running sentence: Maya opened the red book because she needed it. At it , the model needs information associated with book , not merely the nearest word and not every earlier token equally. Analogy: a librarian receives a request, compares it with catalogue labels, and returns the content behind the best-matching labels. The analogy is useful only if we keep three roles separate: the request, the address, and

**02**

### Three learned views: Query, Key and Value

Each token starts with a hidden vector x . Three learned matrices make three projections: Q = xWQ , K = xWK , and V = xWV . The Query describes what the current position seeks. The Key advertises what an earlier position can match. The Value carries the information returned when that position receives weight. WQ, WK and WV are learned parameters, not hand-written labels. “Query asks, Key advertises, Value answers” is

**03**

### Worked trace: scores → weights → blended values

Use one two-dimensional head. Let the query at it be q=[1,1] . Keys are Maya [0,1] , opened [0.5,0.5] , book [1,1] , and she [0,0.8] . The scaled dot-product score is (q·k)/√d_head ; here √d_head=√2≈1.414 . The scores are approximately [0.707, 0.707, 1.414, 0.566] . Softmax converts them into positive weights summing to one: approximately [0.204, 0.204, 0.414, 0.177] . Values Maya [1,0] , opened [0,0.5] , book [0,1]

**04**

### Multiple heads and the causal mask

One matching space may be insufficient. Multi-head attention runs several learned Q/K/V systems in parallel. One head may become useful for reference, another for local syntax, another for topic continuity—but these human labels are illustrative, not guaranteed. Head outputs are concatenated and mixed through an output projection: MultiHead(x)=Concat(head₁,…,head_h)Wout . Decoder-only prediction also needs a causal m

**05**

### From attention arithmetic to runtime cost

Prefill processes the known prompt and creates reusable keys and values. Decode generates one new token at a time. A KV cache stores the earlier Key and Value vectors so they are not recomputed. For each new token, the model writes one new key/value record but may read the entire earlier cache. Analogy: prefill reads and indexes a case file; decode answers one follow-up at a time. The index avoids rereading every pag

## Quick checks

**1. Why are token IDs not used directly as Query vectors?**

### Answer and reasoning

Token IDs are arbitrary labels. Learned projections operate on hidden vectors so matching can use learned coordinates. Nearby ID numbers do not imply nearby meanings.

**2. Why divide a dot-product score by √d_head?**

### Answer and reasoning

As head width grows, unscaled dot products tend to grow in magnitude. Scaling keeps scores in a range where softmax does not become sharp merely because the vectors have more coordinates.

## Evidence boundaries and primary sources

Established mechanisms are linked to primary reports. Exact implementation and performance claims remain version- and hardware-dependent. The supplied educational document is a curriculum source packet, not authority for unverified product specifications.

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
