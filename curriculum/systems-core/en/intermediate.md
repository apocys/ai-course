# Inference systems — intermediate

> Goal: turn tokenization, hardware, quantization, and KV-cache concepts into deployment estimates and benchmark plans.

<!-- coverage:tokenization -->
## Tokenization and workload shape

Use the exact tokenizer tied to the model checkpoint. Tokenizer vocabulary and normalization affect sequence length, truncation, special tokens, multilingual cost, and structured-output reliability. A checkpoint and tokenizer are a compatibility pair; using the wrong tokenizer can make the model unusable.

Separate two phases:

- **prefill** processes all input tokens, is highly parallel, and usually benefits from GPU throughput;
- **decode** generates tokens sequentially, repeatedly reading weights and KV-cache state, and is often memory-bandwidth bound.

Track input tokens, output tokens, time to first token (TTFT), inter-token latency (ITL), and tokens per second. A single average latency hides these different bottlenecks.

<!-- coverage:cpu-vs-gpu -->
## CPU vs GPU and hybrid offload

CPU inference can be rational for small quantized models, low request rates, edge deployments, large system RAM, and workloads where accelerator rental would sit idle. GPUs usually win for dense tensor arithmetic, larger models, batching, and high concurrency—if the runtime has optimized kernels.

A model must fit weights plus runtime memory. A rough weight-only estimate is:

`weight memory ≈ parameter count × bits per weight / 8`

This excludes KV cache, activations, allocator overhead, runtime buffers, and sometimes unquantized layers. Measure resident memory rather than relying on this estimate.

Hybrid runtimes can offload selected layers to GPU and keep the rest in system RAM. This expands capacity but transfers across PCIe can reduce throughput. Benchmark complete requests, not only kernel speed.

<!-- coverage:quantization -->
## Quantization formats and validation

Common choices include FP16/BF16 baselines, INT8, and 4-bit weight-only formats. Techniques such as GPTQ, AWQ, GGUF quantization, and bitsandbytes target different runtimes and hardware. Format names alone do not guarantee compatible kernels.

Evaluate at least:

1. task quality against an unquantized baseline;
2. structured-output and tool-call validity;
3. TTFT and decode throughput;
4. peak memory at target context and concurrency;
5. cold-start and model-load time.

Quantization can reduce weight memory without reducing KV-cache memory. Increasing context or concurrency can therefore erase the apparent headroom.

<!-- coverage:kv-cache -->
## KV-cache sizing and concurrency

For standard multi-head attention, a useful conceptual estimate is:

`KV bytes ≈ active sequences × tokens × layers × 2 × KV heads × head dimension × bytes per element`

The factor 2 represents keys and values. Exact layouts differ by architecture and runtime. Multi-query attention (MQA) and grouped-query attention (GQA) use fewer KV heads than query heads and can reduce cache size.

Production consequences:

- longer contexts increase per-request memory;
- more concurrent sequences multiply cache demand;
- prefix caching can reuse identical prefixes, but only when the runtime recognizes the match;
- paged KV allocation reduces fragmentation; it does not make memory free;
- eviction or recomputation can protect capacity at a latency cost.

## Reproducible benchmark

Use a fixed model revision, tokenizer revision, runtime version, quantization file hash, and hardware description. Warm up the runtime, then test short and long prompts at concurrency 1, 4, and 16. Record p50/p95 TTFT, ITL, output throughput, peak RAM/VRAM, power where available, and task quality.

Do not compare CPU and GPU using different model sizes or output lengths. Do not call a demo benchmark production proof.

## Deployment exercise

You must serve a 7B model with 4,000 input tokens and 500 output tokens. Compare:

- CPU with a 4-bit model;
- one GPU with FP16;
- one GPU with 4-bit weights;
- a hosted API.

State assumptions, estimate weight memory, then measure. Recommend an option for low traffic and another for 20 concurrent users. Include a rollback gate if quality falls after quantization.
