# Design: Additive 13-session bilingual curriculum expansion

## Problem

The live pre-fusion course must retain all existing 30 sessions and full slide decks. The missing curriculum is: pre-training at beginner/intermediate/advanced depth, complete Q/K/V attention at advanced depth, and the supplied Chapters 8–16 architecture progression as nine advanced sessions. Earlier promotion attempts rewrote canonical sessions; this design forbids replacement.

## Chosen approach

Add 13 sessions:

- Beginner 11 — How a model learns from examples
- Intermediate 11 — The complete pre-training pipeline
- Advanced 11 — Pre-training systems and optimization
- Advanced 12 — Q/K/V attention from projections to causal output
- Advanced 13 — Linear attention and fixed-size matrix memory
- Advanced 14 — DeltaNet: correcting memory
- Advanced 15 — Chunking, causal structure, and parallel prefill
- Advanced 16 — Gated DeltaNet and selective forgetting
- Advanced 17 — Kimi Delta Attention as a bounded case study
- Advanced 18 — KV cache, recurrent memory, MLA, and low-rank compression
- Advanced 19 — Mixture-of-Experts
- Advanced 20 — Residual streams and attention over depth
- Advanced 21 — Complete hybrid architecture synthesis

Every session exists in French and English with the normal five-support contract: learner webpage, teacher guide, exercises, quiz, and slides. Existing session-01 through session-10 bytes remain protected by `tests/fixtures/pre-expansion-baseline.sha256`.

## Sources and evidence boundaries

- Chapters 8–16: `/root/.hermes/cache/documents/doc_d832f27d2585_Kimi_K3_bilingual_from_Chapter_8.md`, 71,026 bytes, SHA-256 `9a5fc86f670a4398b5159a699954553605524aeb92fe2fe691ba614f7c3c71f0`.
- Prerequisites Chapters 1–7 and Q/K/V Chapter 6: `/root/.hermes/cache/documents/doc_7c038cbac5d5_Kimi_K3_bilingual_from_Chapter_8.docx`.
- Established mechanisms and source-reported named-product details must be visibly separated. Exact Kimi counts, schedules, activation formulas, benchmarks, speed, and memory claims are not verified product facts without primary evidence.

## Generator architecture

Create a scoped, deterministic expansion generator. It may write only:

- `beginner/session-11/**`
- `intermediate/session-11/**`
- `advanced/session-11/**` through `advanced/session-21/**`
- `canonical/en/` matching new session paths
- new expansion interactives
- locale indexes and route/build metadata explicitly needed to expose the new paths

The generator must assert its output allowlist before writing. It must not invoke the legacy broad locale generator against new files.

### Session content model

Each session record provides:

- `level`, `number`, `slug`
- localized `title`, `summary`, `objectives`, `sections`, `workedExample`, `limitations`, `quickChecks`, `sources`
- `evidenceClass`: `established`, `source_reported`, or mixed with per-section labels
- one interactive identifier where the mechanism needs causal visualization

### Artifact interface contract

For each locale/session:

- `webpage/index.html`: complete lesson, objectives, mechanism sequence, worked example, limitation, quick checks using keyboard-accessible `<details class="answer">`, sources, reciprocal locale link, and links to all supports.
- `doc-prof/guide.md|html`: timing, prerequisites, misconceptions, facilitation steps, demo notes, assessment rubric, evidence boundary.
- `exercises/exercises.md|html`: minimum three exercises, progressive difficulty, complete solutions.
- `quiz/quiz.md|html`: minimum six questions, every answer and explanation available in-page.
- `slides/slides.md|.slides.marp.md|slides.html`: minimum 18 substantive slides, mobile-safe Marp output, locale-correct `lang`.

### Interactive contract

New dependency-free bilingual HTML labs:

1. training-step
2. pretraining-pipeline
3. optimizer-checkpoint
4. qkv-attention
5. linear-delta-memory
6. chunk-gate-memory
7. cache-mla-comparison
8. moe-attnres

Every lab has keyboard controls, visible state change, assumptions, formulas, caveats, reciprocal locale state, and no external runtime dependency.

## Tests before implementation

RED tests must prove:

- exact 43-session locale index and 215 support links per locale;
- exact new 13-session × 2-locale × 5-support HTML matrix;
- source Markdown/rendered artifact presence and minimum depth;
- Q/K/V completeness tokens and numerical trace;
- pre-training progression differs by level;
- Chapters 8–16 each map to exactly one advanced destination;
- question/answer cardinality and quiz explanations;
- interactive dependency and state-change contract;
- all protected baseline hashes remain unchanged;
- production server exposes every new route.

## Release boundary

Build, tests, audits, full route sweep, and desktop/mobile browser QA run on an isolated local candidate. Publication is a review branch and canary artifact only. Production remains on restored SHA `546228a8a78b55528c47a661f141be9051b85a58` until the owner reviews the rendered candidate and explicitly authorizes activation.
