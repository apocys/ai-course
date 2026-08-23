# Review — advanced/session-11

Verdict: FIX-MINOR

> Note: these decks are generated. All fixes below must be applied in `curriculum-expansion/content.js`, not in the rendered `slides.md`.

1. **[BOTH] major — "Défi de transfert" / "Transfer challenge" speaker notes.** Verbatim copy-paste of the body text of slides 5 and 6 ("BF16 réduit la mémoire… checkpoint d'entraînement complet"). No facilitation content. Same generation bug as in the other three sessions — fix once in content.js.

2. **[BOTH] minor — "Carte du mécanisme" / "Mechanism map", ASCII alignment.** The first box's top edge is misaligned with its sides: FR `lot (B,T) ──▶ ┌` puts `┌` at column 14 while the `│ passe avant │` sides sit at column 16 (EN is off by one column: `┌` at 15, sides at 16). Every other box in the diagram aligns. Fix: pad the first line so `┌` sits directly above the `│`.

3. **[BOTH] minor — "Cas guidé — trace complète", resume section.** "pic de perte 1,9 puis retour" / "loss spike 1.9 then recovery" states an invented absolute number as if measured. Everywhere else the deck is careful to mark simplifications. Fix: qualify it ("un pic de perte transitoire, p. ex. de 0,4 → ~1,9 dans le laboratoire") or tie it to the lab explicitly.

4. **[BOTH] minor — "Contrôle — Optimiseur" / "Check — Optimizer".** Good question, but neither the slide, the trace, nor the notes anywhere state the expected answer (m+v in FP32 for 7B = 2 × 7e9 × 4 B ≈ 56 GB, ~3× the FP32 weights alone). The instructor note says "the gap between their estimate and the real total is the actual content of this slide" — yet the deck never provides the real total. Fix: put the 56 GB figure (and the weights-vs-total factor) in the lever table or the check note.

5. **[BOTH] minor — all six "Contrôle —"/"Check —" slides.** Questions are substantively distinct and excellent (denominator with padding, shift invariance, checkpointing trade-off, optimizer memory, BF16 accumulation, missing checkpoint fields) — but all six carry the identical boilerplate "thirty seconds / repair publicly" note. Fix: per-check expected answers (e.g. causal objective: divide by 5, not 8; dividing by 8 flattens the curve optimistically).

6. **[BOTH] minor — "Sources à vérifier" / "Sources to inspect".** Vaswani et al. (2017) is an attention paper; this session covers CE, AdamW, mixed precision, parallelism, checkpointing. Relevant sources would be Adam/AdamW (Kingma & Ba 2015; Loshchilov & Hutter 2019) and mixed-precision training (Micikevicius et al. 2018). Fix: cite those; keep Vaswani for session 12.

7. **[EN] minor — "Mechanism map".** "backward" alone as box label where FR has "rétropropag."; acceptable, but "│ saved / │ activations / │ (memory)" reads as three stacked fragments — mirrors FR, fine. No action needed beyond the alignment fix in issue 2. (Recorded to note the diagram was otherwise verified: arrows all meaningful, CHECKPOINT brace aligned.)

8. **[FR] minor — typography.** English-style semicolons without French spacing ("de la mémoire; le checkpointing…"); recurring generator-level issue across all FR decks.

Math verified correct: e²+e¹+e⁰ = 7.389+2.718+1.000 = 11.107; log(11.107)=2.408; CE=0.408; shift z+10 → −12+12.408=0.408 (invariance ✓); softmax [0.665, 0.245, 0.090] sums to 1; naive softmax overflow at z=1000 and max-subtraction fix ✓; ~30% recomputation cost for activation checkpointing is within the commonly cited range. ✔

Counts: 0 blocker / 1 major / 7 minor.
