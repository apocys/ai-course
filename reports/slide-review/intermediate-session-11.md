# Review — intermediate/session-11

Verdict: FIX-MINOR

> Note: these decks are generated. All fixes below must be applied in `curriculum-expansion/content.js`, not in the rendered `slides.md`.

1. **[BOTH] major — "Défi de transfert" / "Transfer challenge" speaker notes.** The instructor notes are a verbatim concatenation of the body text of slides 5 and 6 ("Les logits donnent un score… sans contaminer l'entraînement"). Zero facilitation value; clearly a generation bug in content.js (same bug in all four reviewed sessions). Fix: replace with real notes (which assumption to vary, example baseline, rollback threshold).

2. **[BOTH] minor — "Carte du mécanisme" vs "Cas guidé — trace complète".** The mechanism map's batching box says "B = 2, T = 4, padding + masque", but the worked trace and the shape check use B = 2, T = 9 ("entrée (B=2, T=9) → logits (2, 9, V)"). A learner following the diagram into the trace hits two different T values for the "same" pipeline. Fix: make the map say T = 9 (or annotate that T is per-batch max length, here 9).

3. **[BOTH] minor — "2. Tokeniser" / "2. Tokenize".** The concept slide introduces « un chat dort » / "A cat sleeps", while the map, the check, and the whole worked case use "Maya lit un livre". The instructor note on that slide says to tokenize "la phrase" live and expect the 5-tokens/4-words mismatch — which only holds for the Maya sentence. Fix: use the Maya sentence on the concept slide too, or make the note name the sentence explicitly.

4. **[BOTH] minor — token/position count conflation in the trace.** "Maya lit un livre" is introduced as **5 tokens**, but the batch line calls it "séquence A = **4 tokens**" (it is 4 *positions* after the shift). The 13-real-positions arithmetic (4+9=13, 18 total) is internally consistent only if "tokens" silently means "aligned input/target positions". Fix: say "4 positions" for sequence A, or state the convention once ("a sequence of L tokens yields L−1 training positions").

5. **[BOTH] minor — all six "Contrôle —"/"Check —" slides.** The questions themselves are substantively distinct and well-designed (duplication effect, split-word cost, shift-2 shape failure, mask denominator, loss recompute, contamination diagnosis) — good. But all six carry the identical boilerplate note "Laisser trente secondes… réparer publiquement". Fix: per-check notes should contain the expected answer and the predictable wrong answer (e.g. for the loss check: 0.693 / 4.605, growth ≈ +3.22).

6. **[BOTH] minor — "Sources à vérifier" / "Sources to inspect".** Vaswani et al. (2017) is about attention architecture; this session is entirely about the data pipeline (filtering, tokenization, batching, loss). Citation looks decorative. Fix: cite a data-pipeline/pre-training-corpus source (e.g. a dataset-curation paper) or drop.

7. **[FR] minor — typography.** English-style semicolons without spacing throughout ("des probabilités; la perte…", "modèle de base. L'instruction tuning et l'alignement…"). French typography expects a space before ';'. Recurring across all FR decks — fix once in the content.js generator.

Math verified correct: −ln(0.25)=1.386, −ln(0.5)=0.693 (exactly half), −ln(0.01)=4.605, penalty growth 0.25→0.01 = +3.22; batch T=9, 5 padded, 18 vs 13 denominators; shift-2 shape (2,8)≠(2,9). ✔ Common-error slides are genuinely anchored to the trace numbers (18 vs 13; 3,000 copies) — good.

Counts: 0 blocker / 1 major / 6 minor.
