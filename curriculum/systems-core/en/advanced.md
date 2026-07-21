# Production inference optimization — advanced

> Goal: design and validate an inference stack under quality, latency, throughput, memory, and cost constraints.

<!-- coverage:tokenization -->
## Tokenizer correctness and throughput

Pin the tokenizer revision with the model revision and hash deployment artifacts. Validate special-token IDs, chat templates, Unicode normalization, truncation direction, and maximum sequence handling. Measure tokenizer CPU throughput separately: at high request rates, text preprocessing and JSON/schema handling can become visible bottlenecks even when generation runs on GPU.

Budget multimodal inputs in the model's native units: text tokens, image patches or visual tokens, audio frames, and video tokens. Character counts are not a capacity metric. Report input/output tokens per request alongside TTFT, time per output token, and end-to-end latency.

<!-- coverage:cpu-vs-gpu -->
## Hardware placement and bottlenecks

Prefill is compute-heavy and parallel; decode is sequential and often memory-bandwidth limited. Continuous batching improves aggregate utilization by mixing active sequences, but can worsen tail latency if scheduling is not bounded.

Compare CPU, GPU, and hybrid placement using identical artifacts and workloads. Include NUMA locality and memory channels for CPU, VRAM capacity and bandwidth for GPU, and PCIe/NVLink traffic for offload or tensor parallelism. Optimized kernels, not theoretical peak FLOPS, determine the real path.

Scale-up options include tensor parallelism, pipeline parallelism, and expert parallelism. Each adds communication overhead and failure modes. Prefer one device when it meets the service objective; distribute only with measured need.

<!-- coverage:quantization -->
## Quantization as a quality-controlled release

Distinguish weight-only quantization from weight-and-activation quantization and KV-cache quantization. AWQ preserves salient weight channels; GPTQ uses post-training error minimization; GGUF is a file/runtime ecosystem with multiple quantization schemes, not one algorithm. FP8 and INT8 paths depend strongly on accelerator and kernel support.

Release gate:

1. freeze model, tokenizer, prompts, and evaluation dataset;
2. compare baseline and candidate on task success, calibration, safety, tool calls, and structured outputs;
3. benchmark memory and latency under target context and concurrency;
4. segment regressions by language and task difficulty;
5. canary the candidate and retain the baseline for rollback.

A smaller file is not proof of lower latency. Dequantization overhead or unsupported operations can make a compressed model slower.

<!-- coverage:kv-cache -->
## KV-cache architecture and optimization

KV memory scales with active tokens and KV heads. GQA/MQA reduce KV heads; quantized KV storage reduces bytes per element at a potential quality cost. Paged attention stores cache in blocks to reduce allocator fragmentation and enables flexible scheduling. Continuous batching fills available compute as sequences arrive and finish.

Prefix caching reuses KV blocks for identical prompt prefixes—useful for stable system prompts and shared documents. Correctness requires cache keys to include every input that changes computed states: model revision, adapter, token IDs, positional settings, and relevant runtime configuration. Treat cross-tenant reuse as a security boundary.

FlashAttention optimizes attention computation and memory access; it is not the same as KV caching. Speculative decoding uses a draft model to propose tokens; accepted tokens reduce target-model decode steps but add complexity and draft-model memory.

Operational telemetry should include:

- allocated and used KV blocks;
- cache hit rate and prefix length reused;
- preemption, eviction, and recomputation counts;
- tokens waiting vs running;
- p50/p95/p99 TTFT and ITL by prompt-length bucket;
- throughput and quality by quantization profile.

## Capacity experiment

For each candidate runtime:

1. pin exact model/tokenizer/runtime revisions and artifact hashes;
2. test prompt lengths 512, 4k, and the intended long-context boundary;
3. test output lengths 64 and 512 at concurrency 1, 8, and 32;
4. record peak RAM/VRAM, cache utilization, throughput, TTFT, ITL, and errors;
5. run the same task evaluation at each precision;
6. stop admitting work before OOM through measured capacity limits.

## Architecture review questions

- Is the bottleneck prefill compute, decode bandwidth, KV memory, tokenizer CPU, or network time?
- Does quantization improve the real service objective without an unacceptable quality regression?
- Are CPU/GPU results based on identical workload and model quality?
- Is prefix-cache reuse safe across users and model/adaptor revisions?
- Can the deployment rollback to a verified baseline?
