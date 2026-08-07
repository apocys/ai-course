# Review — advanced/session-17

Verdict: FIX-MINOR

> Decks are generated from `curriculum-expansion/content.js` — all fixes below must be applied there, not in the generated `slides.md` files.

Numeric verification: **all arithmetic recomputed and correct.** Per-channel decay t+1/t+2/t+3 rows exact; half-lives ln(0.5)/ln(0.9)=6.58 and ln(0.5)/ln(0.2)=0.43 (ratio ≈15.3×); case B write on k=[0,1]: v̂=[0.200,0.040], e=[3.800,3.960], β=1 → channel-2 row exactly [4,4]; two decays later 4×0.2²=0.160 vs channel-1 analog 4×0.9²=3.240. All consistent between diagram, trace, checks, and table.

**Vendor-number labeling (special axis): PASS.** The deck is disciplined throughout — mechanism map splits "verifiable" vs "source-reported"; slide 5, the claims table, common error 1, validity boundary, evidence status, and sources slide all keep K3-style layer counts/ratios/performance as unverified source-reported claims and never state a specific vendor number as fact. No leakage found.

## Issues

1. **[BOTH] major — "Sources à vérifier" / "Sources to inspect" cites only Vaswani 2017.** Irrelevant to KDA, and it weakens the session's own thesis: the deck repeatedly says "no primary publication is attached to this course" while a primary source for Kimi Delta Attention exists (Kimi Linear / KDA technical report, arXiv 2510.26692; plus the Gated DeltaNet lineage from session 16). Either cite it (and upgrade the relevant claims from "source-reported" to "reported in vendor technical report — still unreplicated"), or state explicitly why it is deliberately excluded. As written, "aucune publication primaire attachée" reads as an omission rather than a stance. Fix in content.js citation list.

2. **[BOTH] major — check questions leak their own answers or forward-reference the trace.** "Check — Per-channel decay" asks "give both channel half-lives **(6.58 and 0.43)**" — the answers are printed inside the question, reducing it to arithmetic-free recall. "Check — Delta correction" quotes t+2 values ([4,4], 0.160) from the worked trace that appears only **later** in the deck ("Cas guidé — trace complète"). Fix: drop the parenthesized answers; either move the worked trace before the checks or make the delta-correction check self-contained (give a, k, v, β inside the question).

3. **[BOTH] minor — "Transfer challenge" speaker notes are a copy-paste artifact.** Notes verbatim concatenate the body text of slides 5 ("Source-reported") and 6 ("Evidence habit") instead of guidance for the transfer exercise. Same defect as session 16 — likely a generator template bug in content.js worth fixing once for all sessions.

4. **[BOTH] minor — claims-table speaker note is mis-transplanted.** "Have learners fill the final row before revealing it: **that trade-off is what decides in production**" was written for session 16's α-regime table; here the final row is "KDA improves long-context quality / Not evaluated" — not a production trade-off. Rewrite the note for the evidence-classification exercise (e.g., "have learners assign statuses before revealing the column").

5. **[FR] minor — English residue: "Chapter 12"** in "Dossier de cours bilingue…, Chapter 12" (FR deck should read "chapitre 12"). Same defect exists in session 16 FR ("Chapter 11") — generator-level string.

6. **[FR] minor — French punctuation spacing.** Missing space before `;`: "revendiquées comme vérifiées dans cette leçon; elles exigent…" (Frontière de validité) and "fourni par le propriétaire; les détails…" (Sources). FR typography requires a (narrow no-break) space before `;`.

7. **[FR] minor — mixed matrix separators.** As in session 16: `S₀ = [[2,3],[5,1]]` uses `,` (ambiguous with FR decimal comma — readable as 2,3 = 2.3) while decayed matrices use `;` (`[[1,80 ; 2,70]]`). Standardize on `;` in all FR matrices.

8. **[EN] minor — ASCII box border misalignment.** In the mechanism map, box ② line `│   S = S′ + β k (v − S′ᵀk)ᵀ│` has its right border one column early relative to the box's top/bottom edges (combining-character width issue around `S′ᵀ`). Cosmetic but visible in monospace render; pad the line in content.js. FR version aligns correctly.

## Positives (no action)

- All six checks are genuinely distinct decision/diagnosis questions (mechanism-vs-product separation, cost trade-off, correct-vs-retain distinction, exactness-vs-quality, meeting-phrasing exercise, evidence triage) — the "write the sentence you'd use in a meeting" check is a standout.
- Case C ("shape check": d_k gate on rows vs hypothetical d_v gate on columns) is a sharp, non-obvious clarification that preempts a real confusion.
- FR/EN parity is tight: no meaning drift, no calqued English, no French residue in EN.
- Speaker notes on slides 1, 5, and 6 add real facilitation value beyond the slide body (name-after-arithmetic sequencing, phrase-voting exercise, "which of YOUR slides is weakest").

## Counts

- Blockers: 0
- Major: 2 (issues 1–2)
- Minor: 6 (issues 3–8)
