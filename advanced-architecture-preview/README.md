# Advanced architecture curriculum review packet

This directory is a **review-only source packet** for a scoped replacement of Advanced sessions A8–A10. It is not canonical course content and is not deployed.

## Curriculum boundary

- **A8 — Q/K/V attention:** learned projections, scaled dot-product attention, softmax, weighted values, multi-head attention, causal masking, prefill/decode and KV cache.
- **A9 — efficient architecture chain:** linear/recurrent memory, interference, DeltaNet, gates, chunking, MLA, MoE and Attention Residuals.
- **A10 — architecture studio:** complete token journey, measurable trade-offs, project defense and one bounded named-architecture case study.

Kimi is used only as an illustration in A10. The official Kimi Linear report is the primary source for KDA. The supplied document’s broader “Kimi K3-style” wording is preserved only as a source-reported boundary; unverified counts, schedules, equations and benchmark claims are excluded.

## Artifact contract

- 3 sessions × 2 locales × 5 supports = **30 HTML support artifacts**
- 1 bilingual, dependency-free attention/memory lab
- 1 manifest with source receipt and generated-file hashes
- Every quick-verification question has a visible same-page answer and reasoning
- French is the intended canonical editorial source; English follows the same structure and requires named human editorial sign-off before release

## Rebuild and verify

```bash
node advanced-architecture-preview/generate.js
node --test tests/advanced-architecture-preview.test.js
```

The generator is deterministic. The test checks the artifact matrix, Q/K/V completeness, the full efficient-memory chain, Kimi’s bounded role, answer visibility, lab behavior contract, source SHA, and byte-for-byte regeneration.

## Promotion gate

Before replacing canonical A8–A10:

1. Named human review of the exact French learner/support artifacts.
2. Named human editorial sign-off for the English adaptation.
3. Narrow mapping from preview supports to canonical paths.
4. Immutable French manifest migration for only the approved A8–A10 files.
5. Full test/build/audit plus desktop and narrow-mobile browser QA.
6. Separate deployment authorization and public served-byte verification.
