# Review — advanced/session-16

Verdict: FIX-MINOR

> Decks are generated from `curriculum-expansion/content.js` — all fixes below must be applied there, not in the generated `slides.md` files.

Numeric verification: **all arithmetic recomputed and correct.** Decay chain 0.8→0.64→0.512; half-lives ln(0.5)/ln(α) → 3.106 (α=0.8), 68.97≈69 (α=0.99), 1.0 (α=0.5); case B (S′, v̂=[1.6,2.4], e=[7.4,6.6], βkeᵀ=[[3.7,3.3],[0,0]], S₁=[[5.3,5.7],[4.0,0.8]], residual=(1−β)e); case C (1.05⁴⁰≈7.04, 1.05¹⁰⁰≈131.5); case D ([[4.40,4.80],[4.00,0.80]]). Check-question answer (0.8ⁿ<0.1 → n=11) is well-posed.

## Issues

1. **[BOTH] major — "Sources à vérifier" / "Sources to inspect".** The only academic citation is Vaswani et al. 2017 (Attention Is All You Need), which is irrelevant to this session; the actual primary source — Yang et al., *Gated Delta Networks* (arXiv 2412.06464 / ICLR 2025) — and the DeltaNet lineage (Schlag et al. 2021) are absent. A session teaching Gated DeltaNet that cites only the 2017 transformer paper undermines the deck's own "evidence status" discipline. Fix: replace/augment the citation list in content.js with the Gated DeltaNet paper (and optionally Mamba, Gu & Dao 2023, given slide 6).

2. **[BOTH] major — forward references in check questions.** "Contrôle — Stabilité"/"Check — Stability" asks learners to compare "cases B and D of the trace ([[5.30, 5.70]] vs [[4.40, 4.80]])", and "Contrôle — Capacité effective" contrasts α=0.99 vs α=0.80 — but the labeled trace (cases A–D) and the α-regime table only appear **later** in the deck ("Cas guidé — trace complète", regime table). Presented linearly, students are quizzed on material they haven't seen; case-D values and the 0.99 row exist nowhere before the check. Same for "Contrôle — Lien avec Mamba" naming "le pas B". Fix: either move the worked trace before the check slides, or rewrite these checks to be self-contained (state both matrices/settings inside the question, as "Check — Write gate" already does).

3. **[BOTH] minor — "Défi de transfert" / "Transfer challenge" speaker notes are a copy-paste artifact.** The notes verbatim duplicate the body text of slides 5 ("Capacité effective") and 6 ("Lien avec Mamba") instead of giving facilitation guidance for the transfer exercise. Adds zero value and looks machine-assembled. Fix: replace with an actual note (e.g., which assumption to change, what a good rollback metric looks like).

4. **[FR] minor — ambiguous decimal-comma vs list-comma notation.** The FR deck uses `;` as the in-row separator when decimals appear (`[[1,6 ; 2,4]]`) but plain `,` for integer matrices: `S_{t−1} = [[2,3],[5,1]]`, `0,8·[[5,5 ; 6,0],[5,1]]`. A French reader can parse `[[2,3],[5,1]]` as the scalars 2,3 and 5,1 (=2.3, 5.1). Fix: use `;` separators uniformly in all FR matrices (`[[2 ; 3],[5 ; 1]]`).

5. **[FR] minor — French punctuation spacing.** Missing (narrow no-break) space before `;` in prose: "Près de 1 conserve; près de 0 efface" (slide 2) and "Mécanismes établis; les simplifications…" (Statut de preuve). FR typography requires a space before `;`. Fix in content.js FR strings.

6. **[BOTH] minor — "Statut de preuve"/"Evidence status" slide is under-specified.** One line ("Established mechanisms; numerical simplifications are pedagogical") doesn't say *which* claims are established vs. illustrative (e.g., the specific gate parameterization, the [0,1] bound rationale). The speaker note carries the real content; the slide body should name at least one item per category.

7. **[FR] minor — English residue: "Chapter 11"** in "Dossier de cours bilingue…, Chapter 11" — should be "chapitre 11". Same generator-level string defect exists in session 17 FR ("Chapter 12").

## Positives (no action)

- All six check questions are substantively distinct diagnosis/decision questions (generation-error prediction, half-life recovery, β regime justification, order-of-operations forensics, capacity reframing, mechanism differentiation) — no rote-recall duplicates.
- ASCII mechanism map and worked-trace block are internally consistent, aligned, and numerically correct in both languages.
- FR/EN parity is tight: no meaning drift, no French residue in EN, no calqued English detected.
- Case D correctly demonstrates order sensitivity and the "(1−β)·e residual" observation is exact.

## Counts

- Blockers: 0
- Major: 2 (issues 1–2)
- Minor: 5 (issues 3–7)
