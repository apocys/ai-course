# How an AI model runs — beginner

> Goal: explain four systems ideas without requiring programming or algebra. After this lesson, you can ask better questions about speed, cost, privacy, and device choice.

<!-- coverage:tokenization -->
## 1. Tokenization: text becomes IDs

A language model does not receive words directly. A **tokenizer** splits text into pieces and maps each piece to a number. A token can be a short word, part of a long word, punctuation, or spaces. Different models can use different tokenizers, so the same sentence may have different token counts.

Token count matters because it affects:

- **context capacity**: instructions, documents, and the answer must fit a model's limit;
- **cost**: hosted APIs usually charge by input and output tokens;
- **speed**: more input tokens require more work before the first output token;
- **language fairness**: some languages may need more tokens than English for the same meaning.

Try it: compare a short sentence, a code sample, and the same sentence in two languages using the tokenizer supplied by the model provider. Record the counts; do not estimate from character count.

<!-- coverage:cpu-vs-gpu -->
## 2. CPU vs GPU: flexible worker vs parallel team

A **CPU** is a flexible processor. It is good at operating systems, application logic, small models, and tasks with branches. It is widely available and can use large amounts of ordinary RAM, but generation may be slow for large models.

A **GPU** has many smaller compute units that perform matrix operations in parallel. Neural networks contain many of those operations, so a supported GPU often produces more tokens per second. The limits are purchase or rental cost, power use, and GPU memory (VRAM).

Neither device is always best:

| Situation | Sensible first test |
|---|---|
| A small local model, low traffic | CPU |
| Interactive use with a larger model | GPU |
| Strict privacy and no GPU | Quantized model on CPU |
| Many simultaneous users | GPU server, measured under concurrency |

The right answer comes from a benchmark of the real model and workload, not from the processor label alone.

<!-- coverage:quantization -->
## 3. Quantization: smaller numbers, smaller model

Model weights are numbers. **Quantization** stores or computes with lower-precision numbers. For example, a model may move from 16-bit weights to 8-bit or 4-bit weights. This can reduce memory and sometimes improve speed, but it can also reduce output quality or fail to accelerate when the hardware lacks an optimized kernel.

Think of replacing exact measurements with rounded ones. A small rounding error may be harmless for one task and harmful for another. Therefore “4-bit” is not a quality guarantee. Compare outputs on a representative evaluation set before choosing it.

Do not confuse model quantization with vector-database product quantization. Both compress numerical data, but they compress different things and use different quality measures.

<!-- coverage:kv-cache -->
## 4. KV cache: remembering attention work

During generation, a transformer produces one token at a time. Without reuse, it would repeatedly recompute attention information for all earlier tokens. The **key-value cache (KV cache)** keeps that information for the active sequence.

The cache improves generation speed, but consumes memory. It grows with context length, generated length, number of active requests, model layers, and attention dimensions. A long-context claim therefore does not mean every server can serve many long conversations simultaneously.

Prompt caching and KV caching are related but not identical. KV cache is runtime state used while decoding. Provider “prompt caching” may persist or reuse a shared prefix across requests according to provider-specific rules.

## Decision checklist

1. Measure actual tokenizer counts.
2. Choose a model that fits the task, not the largest available model.
3. Benchmark CPU and GPU with the same prompts and output lengths.
4. Measure quality before and after quantization.
5. Test latency and memory at expected context length and concurrency.

## Quick check

- Why can two models count the same text differently?
- When can CPU inference be the better deployment?
- What evidence is required before calling a quantized model acceptable?
- Why can a long context window reduce server concurrency?
