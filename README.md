# Applied AI Course

Canonical bilingual course served at `cours.spawnkit.ai`.

## Product routes

- `/fr/` — canonical French path: 3 levels × 10 sessions × 5 supports.
- `/en/` — structurally matched, checked-in English translation: 3 levels × 10 sessions × 5 supports.
- `/systems/{fr,en}/session-01/course.html` — tokenizers and token budgets.
- `/systems/{fr,en}/session-02/course.html` — CPU vs GPU and quantization.
- `/systems/{fr,en}/session-03/course.html` — KV-cache sizing and optimization.
- `/interactives/{tokenizer,cpu-gpu,quantization,kv-cache}.html` — dependency-free planning tools.

Legacy French material routes remain available. Existing files under `beginner/`, `intermediate/`, and `advanced/` are immutable and checked against `tests/fixtures/french-baseline.sha256` (300 files). French baseline approval is fail-closed: tests read approved paths and hashes from a reviewed approval-anchor commit, not from a manifest edited in the same content change. To change French material, first land a separate reviewed approval-anchor commit that updates `tests/fixtures/french-baseline-approvals.json`; only a later content/baseline commit may rotate the test anchor to that reviewed commit.

## Development

```bash
npm ci
npm run build       # offline; only canonical indexes and new systems artifacts
npm test
npm run audit
npm run verify
```

`npm run verify` checks exact course counts, locale links, responsive metadata, systems question/answer disclosures, interactive dependency boundaries, routes, and immutable French SHA-256 values.

## Translation boundary

English HTML and Markdown are checked in. `scripts/generate-english-course.py` is a one-time translation tool with provider-specific persistent caches, retries, throttling, and protected code/URL/formula handling; it is never called by normal build, test, or serve. The default `google-batch` provider uses `translate.googleapis.com` through `google-translate-api-x`. `TRANSLATION_PROVIDER=argos` is an explicit local fallback, stored in a separate cache so fallback output cannot silently contaminate a Google regeneration.

The generated English corpus requires human editorial review. Structural tests and narrow French-marker heuristics do **not** constitute line-by-line translation approval or a full technical fact-check. Formula outputs in the interactives are transparent approximations, not capacity, benchmark, latency, cost, tokenizer, or quality guarantees.

## Production

`site/server.js` listens on `127.0.0.1:3480`. Deploy an exact Git revision, run `npm ci && npm run verify`, restart PM2 with `APP_REVISION=<exact-sha> --update-env`, then verify source, deployed checkout, `/health`, public health, representative FR/EN/systems routes, and browser console/layout at desktop and 390 px independently.
