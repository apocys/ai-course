# Review — beginner/session-11

Verdict: FIX-MAJOR

> Note: these decks are generated. All fixes below must be applied in `curriculum-expansion/content.js`, not in the rendered `slides.md`.

1. **[BOTH] major — "Cas guidé — trace complète" / "Worked case — full trace", unit-check line.** "Un taux de 0,1 déplace w de 2 % de x ici" / "A rate of 0.1 moves w by 2% of x here" is arithmetically wrong. Δw = 0.1 × 0.20 = 0.02; x = 2, so 2% of x is 0.04. The actual move is 1% of x (or 2% of the *target* 1, or 5% of w). Fix: change to "1 % de x" or reword to "2 % de la cible".

2. **[BOTH] minor — same unit-check block.** "le terme taux × e s'ajoute à un poids, donc « taux » est sans unité" is dimensionally false in its own framing: e carries the target's unit and w carries target/input units (p = w·x), so the rate would carry units of 1/x, not none. In this toy everything is unitless anyway, so the "unit check" proves nothing. Fix: either drop the unit-check paragraph or state honestly that all quantities here are dimensionless.

3. **[BOTH] major — "Contrôle — Répéter sur beaucoup d'exemples" / "Check — Repeat across many examples".** The chosen second example (x = 1, target 0.5) is *consistent* with the first: the converged weight w = 0.5 fits both perfectly (0.5×1 = 0.5). So the intended lesson "a weight tuned on one example is not enough" is contradicted by the numbers — training to convergence on example 1 alone WOULD solve example 2. The residual error 0.08 only exists because training stopped at w = 0.42. Fix in content.js: pick a second example that genuinely conflicts (e.g. x = 1, target 0.7), so no single w fits both and the "many examples ⇒ compromise" point actually holds.

4. **[FR] major — "Cas guidé — trace complète", line "MÊME EXEMPLE, TAUX = 3 (pas trop grand)".** In French this parses naturally as "not too large" — the exact opposite of the intended "step too large" (EN correctly says "step too large"). "pas" is fatally ambiguous here (negation vs. step). Fix: "(le pas est trop grand)" or "(pas d'apprentissage trop grand)".

5. **[BOTH] major — "Défi de transfert" / "Transfer challenge" speaker notes.** The instructor notes are a verbatim copy-paste of the body text of slides 5 and 6 ("Un seul exemple ne suffit pas… ne réécrit normalement pas les poids"). They give zero guidance for running the transfer challenge. This is a generation bug in content.js. Fix: write actual facilitation notes (what assumption to vary, what baseline, example rollback threshold).

6. **[BOTH] minor — all six "Contrôle —"/"Check —" slides.** The check *questions* themselves are genuinely distinct and well-anchored to the running numbers (good), but every one of the six carries the identical boilerplate note "Laisser trente secondes… réparer publiquement" / "Allow thirty seconds…". Repeated 6× it adds nothing after the first occurrence. Fix: give each check note the expected answer and the most likely wrong answer to repair.

7. **[BOTH] minor — "Sources à vérifier" / "Sources to inspect".** Vaswani et al. (2017) "Attention Is All You Need" is irrelevant to a beginner session on a one-weight update loop (no attention, no transformer content). Citing it here looks decorative. Fix: cite something on-topic (e.g. a gradient-descent primer) or drop it.

8. **[BOTH] minor — "Carte du mécanisme" diagram, last line.** The bare `│` between "ENTRAÎNEMENT : w change" and "CONVERSATION : …" reads as a dangling flow edge coming down from the update box rather than a visual divider. Diagram otherwise aligns correctly and the loop-back arrow is meaningful. Fix: replace with `‖` or a wider gap so it can't be mistaken for a connector.

9. **[EN] minor — "Common error 1".** "The model memorizes the right answer once you give it." drops the required second object — unnatural, calque of "quand on la lui donne". Fix: "…once you give it the answer" or "…when you hand it the answer."

10. **[FR] minor — "Statut de preuve" and elsewhere.** "Mécanismes établis; les simplifications…" uses an English-style semicolon with no preceding space; French typography wants a (thin) space before ';'. Same pattern in the other FR decks. Also `error = target − prediction` and `new weight = old weight + learning rate × error` are English-language formula lines inside the FR deck — if deliberate house style, fine, but flag for a decision.

Math verified correct: 0.4×2=0.8; e=0.2; w→0.42→0.436; p 0.84/0.872, e 0.16/0.128; rate-3 divergence trace (1.00, −2.00, e=5.00); learning-rate table (0.4002 / 0.42 / 0.60 oscillation — factor (1−2·lr) confirms permanent 0.4↔0.6 oscillation at lr=1 and divergence at lr=3). ✔

Counts: 0 blocker / 4 major / 6 minor.
