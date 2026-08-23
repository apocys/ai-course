# Slide review — expansion sessions 11+ (FR + EN) — 2026-08-07

13/13 sessions reviewed (both locales). One report per session in this directory.
Decks are generated: all fixes belong in `curriculum-expansion/content.js`, then `npm run build`.

## Verdicts

| Session | Verdict | Blocker | Major | Minor |
|---|---|---:|---:|---:|
| beginner/session-11 | **FIX-MAJOR** | 0 | 4 | 6 |
| intermediate/session-11 | FIX-MINOR | 0 | 1 | 6 |
| advanced/session-11 | FIX-MINOR | 0 | 1 | 7 |
| advanced/session-12 | **FIX-MAJOR** | 0 | 3 | 6 |
| advanced/session-13 | FIX-MINOR | 0 | — | — |
| advanced/session-14 | FIX-MINOR | 0 | — | — |
| advanced/session-15 | FIX-MINOR | 0 | — | — |
| advanced/session-16 | FIX-MINOR | 0 | 2 | 5 |
| advanced/session-17 | FIX-MINOR | 0 | 2 | 6 |
| advanced/session-18 | FIX-MINOR | 0 | 0 | 6 |
| advanced/session-19 | **FIX-MAJOR** | 0 | 3 | 5 |
| advanced/session-20 | **FIX-MAJOR** | 0 | 1 | 7 |
| advanced/session-21 | FIX-MINOR | 0 | 0 | 7 |

Sensitive arithmetic independently verified correct: session-18 KV-cache (536 870 912 octets = 512 Mio),
session-19 softmax weights (0,529/0,392/0,079), session-16/17 decay chains and half-lives.

## Top technical majors (fix first)

1. **beginner-11** — unit-check says lr=0.1 moves w by "2% of x"; it's 1%. Second example (x=1, y=0.5)
   is consistent with the converged weight, undermining the "one example isn't enough" lesson.
2. **advanced-12** — d_head=4 contradicts the 2-dim vectors used everywhere (√d_head should be √2);
   mechanism map derives Maya's k/v from Elle's x — teaches the exact misconception the session targets;
   mask table says "zeroes" the future triangle, contradicting the deck's own "−∞, not 0" teaching.
3. **advanced-19** — router emits 3 logits while batch declares E=4 experts; t1 weights silently reused
   for t6 drop analysis (contradicts the deck's own "Common error 1"); map shows 3 experts vs 4 in trace.
4. **advanced-16** — sources slide cites only Vaswani 2017, Gated DeltaNet paper missing; check questions
   forward-reference cases B/D before they appear.

## Systemic generator bugs (one fix in content.js → all 13 sessions)

1. "Défi de transfert / Transfer challenge" speaker notes are verbatim copies of earlier slide bodies.
2. All check-slide ("Contrôle") speaker notes are the same 6× boilerplate.
3. FR punctuation anglicized: missing narrow space before `;`/`:`, English-style semicolon lists.
4. "Chapter N" untranslated English residue in FR decks (sessions 16–18 at least).
5. Vaswani (2017) cited on sessions where it is off-topic; per-session canonical papers missing.
6. Matrix notation ambiguity in FR: `[[2,3]]` reads as decimal commas; use `;` or spaces as separators.
