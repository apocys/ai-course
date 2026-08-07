---
title: "Claude API: Deep Dive"
subtitle: "Applied AI — Advanced Level · Session 1"
author: "Yann Isola"
theme: "ink #1A2230 / teal #0F7A6C / copper #B4612A / light-teal #E9F6F3 / bg #F4F7F6"
---

# Slide 1 — Title

## Claude API: Deep Dive
**Applied AI — Advanced Level · Session 1**
Yann Isola · Preparation *Claude Certified Architect*

<!-- Notes: Frame from the start — this session is not prompting, it's architecture. API contract, token economy, failure modes. -->

---

# Slide 2 — Session Objectives

- Build a complete API request and justify **each** parameter
- Interpret the 4 values of `stop_reason` → application logic
- Reason about the context window as **working memory**
- Master prompt caching (`cache_control`) and its ROI
- Implement SSE streaming (SSE = Server-Sent Events)
- Arbitrate synchronously / streaming / **API Batches**
- Design error handling: 429, backoff, `retry-after`

<!-- Notes: 7 objectives = 7 blocks. Everything is evaluated in MCQ certification. -->

---

# Slide 3 — The minimum contract

Three **required** fields: `model`, `max_tokens`, `messages`

```bash
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Bonjour"}]
  }'
```

⚠ Volatile model names — always check docs.anthropic.com

<!-- Notes: `anthropic-version` pins API contract. Without him → error. `max_tokens` has NO defect (pitfall Q1 of the quiz). -->

---

# Slide 4 — max_tokens: a ceiling, not a target

- The model can stop **before** the ceiling
- If it reaches it → response **truncated** with HTTP **200** ✅😱
- Billing = input tokens + output tokens (different rates, output ≈ 5× ⚠)

```json
"usage": {"input_tokens": 58, "output_tokens": 1024}
```

`output_tokens == max_tokens` → suspicion of truncation

<!-- Notes: Field anecdote: systems in production delivering truncated JSON for weeks due to failure to test stop_reason. Transition to slide 8. -->

---

# Slide 5 — Calling via Python SDK

```python
import anthropic
client = anthropic.Anthropic()  # lit ANTHROPIC_API_KEY

response = client.messages.create(
    model="claude-sonnet-4-5",        # ⚠
    max_tokens=1024,
    temperature=0.2,                   # tâche technique
    stop_sequences=["FIN_RAPPORT"],
    system="Analyste financier. Français, concis.",
    messages=[{"role": "user", "content": "..."}],
)
print(response.content[0].text)
print(response.usage, response.stop_reason)
```

<!-- Notes: SDK = Software Development Kit. Insist: log `usage` systematically (cost observability). `content` is an ARRAY of blocks. -->

---

# Slide 6 — Sampling Settings

| Parameter | Role | Reco architect |
|---------------|------|-----------------|
| `temperature` 0–1 | hazard | 0–0.3 extraction · 0.7–1 creative |
| `top_p` | nucleus sampling | do not combine with temperature |
| `top_k` | k most probable tokens | advanced cases only |
| `stop_sequences` | personalized stops | delimited exits |

**Certif trap:** `temperature: 0` ≠ perfect determinism

<!-- Notes: Correct wording: “strongly reduces variability”. Residual numerical non-determinism. -->

---

# Slide 7 — Three roles, three privileges

1. **`system`** — **privileged** channel (outside the messages table)
→ persona, rules, exit policy. Not “a disguised first message”
2. **`user`** — the caller: questions, documents, `tool_result`
3. **`assistant`** — the model… and the **prefilling**

Rule: strict alternation, first message = `user`
Two consecutive identical roles → **400**

<!-- Notes: The system prompt is treated with particular priority by the model — increased resistance to bypasses in user towers. Stateless API: Everything is returned on each call. -->

---

# Slide 8 — Prefilling: putting words in the model’s mouth

```python
messages=[
    {"role": "user", "content": "Liste 3 risques en JSON."},
    {"role": "assistant", "content": "{"}   # ← prefill
]
```

- Model **continues** from `{`
- Remove preambles (“Of course! Here…”)
- ⚠ The prefill is **not** in the response → re-prefix on client side

<!-- Notes: Live demo: same question with/without prefill. JSON = JavaScript Object Notation. Another use: forcing a choice of MCQ with prefill “The answer is (”. -->

---

# Slide 9 — stop_reason: the 4 signals

| `stop_reason` | Meaning | Reaction |
|---------------|---------------|---------|
| `end_turn` | natural ending | ✅ nominal |
| `max_tokens` | **truncated** (HTTP 200!) | alert / restart |
| `stop_sequence` | sequence encountered | read `response.stop_sequence` |
| `tool_use` | requested tool | execute → `tool_result` → loop |

<!-- Notes: LE slide certification. An architect writes a branch by value. max_tokens is NOT an HTTP error — self-detecting business state. -->

---

# Slide 10 — The canonical safeguard

```python
match response.stop_reason:
    case "end_turn":
        return extract_text(response)
    case "max_tokens":
        raise TruncatedResponseError(partial=...)
    case "stop_sequence":
        return parse_delimited(..., response.stop_sequence)
    case "tool_use":
        return handle_tool_loop(response)
    case _:
        raise UnexpectedStopReason(...)
```

<!-- Notes: The `case _` protects against future API values. To be written in exercise 1. -->

---

# Slide 11 — The context window = working memory

- ⚠ ~200,000 tokens (some models: 1M in beta)
- Contains EVERYTHING: system + history + docs + tools + results
- It's not "a limit" — it's what the model **knows** for this query

**3 consequences:** linear cost · lost in the middle · latency (TTFT)

<!-- Notes: TTFT = Time To First Token. Change of mental model: from “constraint” to “resource to be architected”. -->

---

# Slide 12 — Cost: the conversation that becomes quadratic

API **stateless** → full history is re-invoiced every round

```python
# 20 tours, 30k tokens d'historique moyen, 500 tokens de sortie
total = sum(cout(30_000, 500) for _ in range(20))
# ≈ 1,95 $ pour UNE conversation ⚠
```

× 10,000 users/day → **technical direction topic**

Parades: summary · sliding truncation · **prompt caching**

<!-- Notes: Sum of prefixes = quadratic growth. Natural transition to caching. -->

---

# Slide 13 — “Lost in the middle”

Recall of information according to its position in the context:

```
DÉBUT  ████████████  excellent
MILIEU ██████        dégradé   ← ne rien enterrer ici
FIN    ███████████   excellent
```

**Strategic placement:**
- Large documents → at the top
- Critical instructions + question → at the end
- Key instruction in the middle of 80k log tokens → ❌

<!-- Notes: Question to the group: “RAG with 40 chunks — where does the user question go?” » Answer: after the docs, possibly repeated. -->

---

# Slide 14 — Prompt caching: the principle

Reuse a **prefix already processed** via `cache_control`

⚠ Economy (volatile):
- **Reading (hit): ~10% of the price → −90%**
- **Writing: additional cost ~25%**
- TTL ~5 min ⚠, refreshed on each hit (1 h option ⚠)

Profitable from **2 requests**: 1.25 + 0.10 = 1.35 < 2.00

<!-- Notes: TTL = Time To Live. Have the group calculate the profitability before giving the answer. -->

---

# Slide 15 — cache_control: syntax

```python
system=[{
    "type": "text",
    "text": GROS_CONTEXTE,          # 50k tokens stables
    "cache_control": {"type": "ephemeral"}   # ← breakpoint
}]
```

```python
u = response.usage
u.cache_creation_input_tokens   # écrits (×1,25 ⚠)
u.cache_read_input_tokens       # lus (×0,10 ⚠)
u.input_tokens                  # non cachés, plein tarif
```

<!-- Notes: Three separate counters in usage — showing them is what allows you to verify that the cache is really working in prod. -->

---

# Slide 16 — Cache Invalidation Rules

- Prefix **exact**: a byte modified upstream → invalidated
- Order: `tools` → `system` → `messages`
- Minimum cacheable: ⚠ 1,024 tokens (otherwise ignored **silently**)
- Max **4 breakpoints** ⚠ per request

**Target design:** stable at the head, variable at the tail

<!-- Notes: Quiz trap Q7: modifying the last user message DOES NOT invalidate the cache (it is after the breakpoint). -->

---

# Slide 17 — Anti-pattern: the cache that costs more

```python
system = f"[{datetime.now()}] Tu es un assistant..."  # ❌
```

- Leading timestamp → never identical prefix
- 0% hits + 25% write overhead **on each call**
- Result: we pay **more** than without cache

<!-- Notes: Frequent real case. Same with a session ID, a nonce, a counter. Anything that varies goes AFTER the breakpoint. -->

---

# Slide 18 — Count before paying: count_tokens

```python
count = client.messages.count_tokens(
    model="claude-sonnet-4-5",   # ⚠ tokenizer par modèle
    system="...",
    messages=[{"role": "user", "content": doc}],
)
print(count.input_tokens)   # sans génération
```

- Each **model family has its tokenizer**
- ❌ Never reuse a tiktoken count (OpenAI) for Claude
- Orders of magnitude: ~3.5–4 car./token (English), a little denser in French

<!-- Notes: Uses: validate the window BEFORE paying, size max_tokens, internal chargeback. Pass the FULL request (system+messages+tools). -->

---

# Slide 19 — Streaming: why

- **UX**: first token in ~1 s instead of waiting 30 s
- Long generations: essential (HTTP timeouts)
- SSE = **Server-Sent Events**: unidirectional HTTP flow `text/event-stream`

```
event: content_block_delta
data: {"delta":{"type":"text_delta","text":"Le"}}
```

<!-- Notes: UX = User eXperience. SSE ≠ WebSocket: unidirectional, simple HTTP, proxy compatible (except buffering — see exercise 2C). -->

---

# Slide 20 — The HSE event cycle

```
message_start          ← id, model, usage d'ENTRÉE
content_block_start    ← ouverture bloc 0
content_block_delta ×n ← les morceaux de texte
content_block_stop     ← fermeture bloc 0
message_delta          ← stop_reason + output_tokens ★
message_stop           ← fin du flux
```

(+ `ping` keep-alive, + `error` possible during flow)

★ **Certificate trap: final metadata is in `message_delta`**

<!-- Notes: Demo: viewer of the session web page (offline). Run the “truncation” version to show stop_reason=max_tokens streaming. -->

---

# Slide 21 — Streaming: implementation

```python
with client.messages.stream(
    model="claude-sonnet-4-5", max_tokens=1024,   # ⚠
    messages=[...],
) as stream:
    for text in stream.text_stream:      # helper haut niveau
        print(text, end="", flush=True)
    final = stream.get_final_message()
    print(final.stop_reason)             # toujours vérifier !
```

Low level version: `stream=True` + loop on `event.type`
→ required for certification (exercise 2)

<!-- Notes: Even in streaming, max_tokens truncation exists. A front that nicely displays truncated text remains a bug. -->

---

# Slide 22 — API Batches: the 3rd execution mode

| Fashion | Latency | Cost | Usage |
|------|---------|------|-------|
| Synchronous | seconds | 100% | interactive |
| Streaming | TTFT ~1 s | 100% | interactive long |
| **Batch** | **24 hour SLA** ⚠ | **−50%** ⚠ | mass, non-urgent |

- Up to **100,000 requests** / ~256 MB ⚠ per batch
- In practice: often < 1 hour
- Results **unordered** → correlation by `custom_id` mandatory

<!-- Notes: SLA = Service Level Agreement. Use cases to find: nightly classification, CRM enrichment, massive evaluation of prompts. -->

---

# Slide 23 — Batch: code

```python
batch = client.messages.batches.create(requests=[
    {"custom_id": f"doc-{i}",            # clé de corrélation
     "params": {"model": "claude-haiku-4-5",   # ⚠ petit modèle
                "max_tokens": 512,
                "messages": [...]}}
    for i, doc in enumerate(documents)
])

for r in client.messages.batches.results(batch.id):
    if r.result.type == "succeeded": traiter(r.custom_id, ...)
    else: rejouer(r.custom_id, r.result)  # errored/expired/canceled
```

<!-- Notes: Final states: succeeded / errored / expired / canceled — a replay policy for everyone. Bonus: batch + caching CUMULATES (hits not guaranteed). -->

---

# Slide 24 — Error handling: taxonomy

| Code | Cause | Retry? |
|------|-------|---------|
| 400 | malformed query | ❌ correct |
| 401 / 403 | invalid key / no access | ❌ |
| 413 | request too big | ❌ reduce |
| **429** | **rate limit** (RPM/ITPM/OTPM) | ✅ backoff |
| 500 / 529 | internal / overload | ✅ backoff |

RPM = Requests Per Minute · ITPM/OTPM = Input/Output Tokens Per Minute

<!-- Notes: Three independent rate limit counters — you can be limited in output tokens while still being under the request limit. -->

---

# Slide 25 — Exponential backoff with jitter

```python
except anthropic.RateLimitError as e:
    retry_after = e.response.headers.get("retry-after")
    if retry_after:
        delai = float(retry_after)        # le serveur PRIME
    else:
        delai = min(60, 2**tentative) * random.uniform(0.5, 1.5)
    time.sleep(delai)
```

1. `retry-after` **bonus** on your formula
2. Mandatory **Jitter** (“thundering herd” effect)
3. The retry SDK already 2× by default → watch out for multiplicative layers

<!-- Notes: Bonus: `anthropic-ratelimit-*-remaining` headers for PROACTIVE throttling. Remember the opening question of the course (who has experienced a 429?). -->

---

# Slide 26 — Architect’s decision tree

```
Besoin temps réel ?
├── OUI → réponse longue ? → streaming SSE
│         réponse courte ? → synchrone
└── NON → volume massif ? → Batches API (−50 % ⚠)
                            + petit modèle
                            + prompt caching si préfixe commun
```

Always: guard `stop_reason` + backoff 429 + log of `usage`

<!-- Notes: Operational summary. The bottom three reflexes apply to all THREE modes. -->

---

# Slide 27 — The 7 certification pitfalls seen today

1. `max_tokens` mandatory, no default value
2. Truncation = HTTP **200** + `stop_reason: "max_tokens"`
3. The prefill is not included in the response
4. `temperature: 0` ≠ perfect determinism
5. Cache: exact prefix, `tools → system → messages`
6. `stop_reason` final streaming → **`message_delta`**
7. Unordered batch results → `custom_id`

<!-- Notes: Have a participant read this list out loud again. This is the revision checklist. -->

---

# Slide 28 — Next steps

- **Exercises:** robust client · low-level streaming · 80k emails batch pipeline
- **Quiz:** 10 certification MCQs (threshold 7/10)
- **Interactive page:** query builder + SSE viewer + token counter (offline)
- **Session 2:** tool use & agents — the loop `tool_use` → `tool_result` in depth

⚠ Permanent reflex: revalidate prices, limits and model names on docs.anthropic.com

<!-- Notes: Distribute exit tickets (5 questions, 3 min). Pick up at exit — they calibrate session 2 opening. -->