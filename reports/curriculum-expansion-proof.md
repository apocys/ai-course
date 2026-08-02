# Curriculum expansion proof packet

Date: 2026-08-02
Branch: `watchtower/add-13-curriculum-sessions`
Base production-restoration commit: `546228a8a78b55528c47a661f141be9051b85a58`
State: **review candidate — not deployed**

## Delivered

- 13 additive sessions: Beginner 11, Intermediate 11, Advanced 11–21.
- French and English parity.
- Five rendered supports and five editable sources per session.
- 130 rendered support pages and 130 editable source artifacts.
- Eight dependency-free causal labs.
- Eight answer-bearing quiz questions per session (208 bilingual question blocks).
- Exact expansion-session, support-file, lab, index-route, chapter-owner, and baseline-authority assertions.
- Chapters 8–16 map one-to-one to Advanced 13–21.
- Checked-in owner source: 71,026 bytes, SHA-256 `9a5fc86f670a4398b5159a699954553605524aeb92fe2fe691ba614f7c3c71f0`.

## Executed proof

- `node --check scripts/generate-curriculum-expansion.js`: PASS.
- `npm run verify`: PASS, 105/105 tests.
- `sha256sum -c tests/fixtures/pre-expansion-baseline.sha256`: PASS, 634/634 protected prior artifacts unchanged.
- `git diff --check`: PASS.
- Course audit: 0 critical, 0 warnings.
- HTTP route sweep: 474/474.
- Playwright desktop/mobile/interaction checks: 272/272.
- Browser console errors: 0.
- Credential-shaped addition scan over new curriculum/generator code: 0 hits.

Machine-readable browser packet: `reports/curriculum-expansion-browser-qa.json`.

## Visual evidence

- `reports/evidence/curriculum-expansion/advanced-12-en-desktop.png` — SHA-256 `084af3468068dff41d64037bee934d78d40f457e8fb58abe95f06751d0e6ff5f`
- `reports/evidence/curriculum-expansion/advanced-21-mobile.png` — SHA-256 `cb02af0280a09fc4a0597e1fd8d8fdefac48762effde914761fe3e07ac8a7658`
- `reports/evidence/curriculum-expansion/index-fr-mobile.png` — SHA-256 `6db90fb3511749224a2ee15b11ea513a56ad09c440ebdc0be32717769c636cae`
- `reports/evidence/curriculum-expansion/qkv-lab-en.png` — SHA-256 `9510af668947d1821f861c111b5466e06a90de385c5ab127f0082d88cee4de30`

## Release boundary

This packet proves deterministic generation, byte preservation, route availability, rendering, interaction, and bounded evidence language. It does **not** constitute named-human editorial or technical approval and does not prove learner value. Production remains unchanged pending YI’s rendered review and explicit promotion decision.
