window.SYSTEMS_RELEVANCE = {
  foundations: {
    tokenization: { status: 'taught', href: '/core/en/beginner.html#coverage-tokenization', reason: 'Explains why models receive token IDs rather than words and why token counts affect cost and context.' },
    'cpu-vs-gpu': { status: 'taught', href: '/core/en/beginner.html#coverage-cpu-vs-gpu', reason: 'Introduces the latency, memory, power, availability, and workload trade-offs behind processor choice.' },
    quantization: { status: 'taught', href: '/core/en/beginner.html#coverage-quantization', reason: 'Introduces reduced numerical precision as a memory and speed trade-off rather than free compression.' },
    'kv-cache': { status: 'taught', href: '/core/en/beginner.html#coverage-kv-cache', reason: 'Builds the intuition that generated tokens reuse attention state while the cache consumes growing memory.' }
  },
  llms: {
    tokenization: { status: 'taught', href: '/core/en/intermediate.html#coverage-tokenization', reason: 'Connects tokenizer vocabulary, sequence length, multilingual text, throughput, and model compatibility.' },
    'cpu-vs-gpu': { status: 'reinforced', href: '/core/en/intermediate.html#coverage-cpu-vs-gpu', reason: 'Maps model size and arithmetic intensity to CPU-only, GPU-only, and hybrid inference decisions.' },
    quantization: { status: 'taught', href: '/core/en/intermediate.html#coverage-quantization', reason: 'Compares FP16, INT8, and 4-bit weight formats with quality, memory, and hardware support constraints.' },
    'kv-cache': { status: 'taught', href: '/core/en/intermediate.html#coverage-kv-cache', reason: 'Explains cache dimensions, context growth, concurrency pressure, and grouped-query attention.' }
  },
  'prompt-engineering': {
    tokenization: { status: 'reinforced', href: '/core/en/beginner.html#coverage-tokenization', reason: 'Shows why exact wording, whitespace, structured output, and language choice can change token budgets.' },
    'cpu-vs-gpu': { status: 'reinforced', href: '/core/en/intermediate.html#coverage-cpu-vs-gpu', reason: 'Connects prompt length and output targets to prefill/decode workloads and serving hardware.' },
    quantization: { status: 'reinforced', href: '/core/en/advanced.html#coverage-quantization', reason: 'Frames prompt evaluation as necessary when a lower-precision deployment changes model behavior.' },
    'kv-cache': { status: 'reinforced', href: '/core/en/advanced.html#coverage-kv-cache', reason: 'Connects stable prompt prefixes to prefix caching and warns that long contexts still consume cache memory.' }
  },
  'ai-tools': {
    tokenization: { status: 'reinforced', href: '/core/en/intermediate.html#coverage-tokenization', reason: 'Identifies tokenizer inspection and token counting as required tooling for reliable cost and context estimates.' },
    'cpu-vs-gpu': { status: 'taught', href: '/core/en/intermediate.html#coverage-cpu-vs-gpu', reason: 'Provides a benchmark-led hardware decision procedure for local runtimes and inference servers.' },
    quantization: { status: 'taught', href: '/core/en/intermediate.html#coverage-quantization', reason: 'Explains common deployment formats and why runtime, kernel, and calibration support must be checked.' },
    'kv-cache': { status: 'taught', href: '/core/en/advanced.html#coverage-kv-cache', reason: 'Covers paged allocation, continuous batching, cache telemetry, eviction, and prefix reuse.' }
  },
  embeddings: {
    tokenization: { status: 'reinforced', href: '/core/en/intermediate.html#coverage-tokenization', reason: 'Separates text tokenization from embedding dimensions and explains truncation before vector generation.' },
    'cpu-vs-gpu': { status: 'reinforced', href: '/core/en/intermediate.html#coverage-cpu-vs-gpu', reason: 'Distinguishes batch embedding acceleration on GPUs from economical low-volume CPU inference.' },
    quantization: { status: 'reinforced', href: '/core/en/advanced.html#coverage-quantization', reason: 'Separates model-weight quantization from vector product quantization and requires recall measurement.' },
    'kv-cache': { status: 'reinforced', href: '/core/en/beginner.html#coverage-kv-cache', reason: 'Clarifies that embedding encoders generally do not retain an autoregressive KV cache between generated tokens.' }
  },
  rag: {
    tokenization: { status: 'reinforced', href: '/core/en/intermediate.html#coverage-tokenization', reason: 'Uses tokenizer-aware chunk sizes and total prompt budgets instead of unreliable character counts.' },
    'cpu-vs-gpu': { status: 'reinforced', href: '/core/en/intermediate.html#coverage-cpu-vs-gpu', reason: 'Separates retrieval CPU work from embedding, reranking, and generation workloads that may benefit from GPUs.' },
    quantization: { status: 'reinforced', href: '/core/en/advanced.html#coverage-quantization', reason: 'Requires retrieval and answer-quality evaluation before adopting compressed generators or embedding indexes.' },
    'kv-cache': { status: 'reinforced', href: '/core/en/advanced.html#coverage-kv-cache', reason: 'Connects large retrieved contexts to prefill cost and cache memory, motivating context discipline.' }
  },
  agents: {
    tokenization: { status: 'reinforced', href: '/core/en/intermediate.html#coverage-tokenization', reason: 'Accounts for tool schemas, observations, memory, and loop history in an agent token budget.' },
    'cpu-vs-gpu': { status: 'reinforced', href: '/core/en/intermediate.html#coverage-cpu-vs-gpu', reason: 'Separates orchestration on CPUs from batched model inference and defines when local GPU serving pays off.' },
    quantization: { status: 'reinforced', href: '/core/en/advanced.html#coverage-quantization', reason: 'Requires task-level agent evaluations because compression can affect tool selection and structured output.' },
    'kv-cache': { status: 'reinforced', href: '/core/en/advanced.html#coverage-kv-cache', reason: 'Explains concurrency, session length, prefix reuse, and eviction for multi-agent serving.' }
  },
  multimodal: {
    tokenization: { status: 'reinforced', href: '/core/en/intermediate.html#coverage-tokenization', reason: 'Extends token budgeting to image patches, audio frames, and video tokens rather than text alone.' },
    'cpu-vs-gpu': { status: 'reinforced', href: '/core/en/intermediate.html#coverage-cpu-vs-gpu', reason: 'Connects vision and audio preprocessing plus tensor-heavy encoders to heterogeneous CPU and GPU pipelines.' },
    quantization: { status: 'reinforced', href: '/core/en/advanced.html#coverage-quantization', reason: 'Calls for modality-specific quality checks because vision encoders and language decoders may tolerate different precision.' },
    'kv-cache': { status: 'reinforced', href: '/core/en/advanced.html#coverage-kv-cache', reason: 'Shows how long multimodal sequences increase prefill and cache pressure during autoregressive decoding.' }
  },
  deployment: {
    tokenization: { status: 'taught', href: '/core/en/advanced.html#coverage-tokenization', reason: 'Defines tokenizer throughput, compatibility checks, and token-based service-level and cost metrics.' },
    'cpu-vs-gpu': { status: 'taught', href: '/core/en/advanced.html#coverage-cpu-vs-gpu', reason: 'Provides benchmark scenarios for latency, throughput, concurrency, energy, and hybrid offload.' },
    quantization: { status: 'taught', href: '/core/en/advanced.html#coverage-quantization', reason: 'Compares weight-only and activation quantization with calibration, kernel support, and rollback gates.' },
    'kv-cache': { status: 'taught', href: '/core/en/advanced.html#coverage-kv-cache', reason: 'Covers memory sizing, paged attention, prefix caching, continuous batching, and production telemetry.' }
  }
};
