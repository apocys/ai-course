# Review — advanced/session-21

Verdict: FIX-MINOR

All fixes must be made in `curriculum-expansion/content.js` (decks are generated), not in the slide files.

Arithmetic independently recomputed and verified: baseline 2×8×128×2 = 4 096 o = 4 Kio/token/couche; ×48 = 192 Kio/token; ×131 072 = 24 Gio ✓. MLA 1 Kio/token/couche (consistent with session 18's c=512 × 2 o), 12 couches → 12 Kio/token → 1 572 864 Kio = 1,5 Gio, ÷16 vs baseline ✓. Delta state 128×128×2 = 32 Kio; 36×32 = 1 152 Kio ≈ 1,1 Mio ✓. Checkpoints 4×4096×2×131 072 = 4 294 967 296 o = 4 Gio ✓ (consistent with session 20's 32 Mio per 4 096-token checkpoint, scaled). 4/5,5 = 72,7 % ≈ 73 % ✓. Windowed 4×4096×2×8 192 = 256 Mio ✓. Revised total ≈ 1,76 Gio, 24/1,76 ≈ 13,6 ✓. MoE 64×0,4+0,4 = 26 Md, active 1,2 Md ✓. The "1 in 2" check answer (24 exact layers → 3 Gio, doubling) is consistent. Cross-session continuity (sessions 18–20 numbers reused correctly) is a genuine strength. ASCII diagrams intact in both languages; checkpoint set {x₀,x₁₂,x₂₄,x₃₆} correct for every-12 spacing over 48 layers. Check questions are distinct and high quality (frozen-vs-written sort, dilution callback to session 20, cache recomputation, ratio-vs-memory-budget, window trade-off, FLOP-bound vs bandwidth-bound).

1. [BOTH] minor — "Contrôle — Experts" / "Check — Experts": "Ce ratio 21× apparaît-il quelque part dans le budget mémoire ci-dessus" / "…in the memory budget above". At presentation time the memory-budget table has not yet been shown — it comes after the worked trace, several slides later. "Above/ci-dessus" is false in slide order. Fix: "dans le budget mémoire de la trace" / "in the trace's memory budget", or move the reference to "the table you will see".

2. [BOTH] minor — Mechanism map: block pattern says "3 couches delta, puis 1 exacte" and the diagram box labels the MLA branch "(1 Kio/token)" and delta "(32 Kio fixe)" — correct — but the checkpoint line reads "checkpoints x₀,x₁₂,x₂₄,x₃₆" while session 20 (explicitly recalled in check 2) used {x₀,x₁₂,x₂₄}. Not wrong, but a one-word bridge ("4 checkpoints this time, x₃₆ added") in the note would prevent a cross-session "which is it?" question.

3. [BOTH] minor — Memory-budget table row "MoE top-2 + partagé | 26 Md en poids, 1,2 Md actifs": mixing parameter counts into a table whose other rows are byte costs at n = 131 072 invites exactly the confusion the deck warns against. The check exploits this deliberately, but the table would be safer stating the byte figure too (26 Md × 2 o BF16 = 52 Gio of weights) so the row is commensurable. Suggested, not required.

4. [BOTH] minor — Check-slide speaker notes: identical boilerplate on all six checks ("Laisser trente secondes… / Allow thirty seconds…"); no slide-specific expected misconception. Same systemic fix as sessions 18–20.

5. [FR] minor — "# Sources à vérifier": "Chapter 16" English residue in the French deck. Fix: "chapitre 16".

6. [FR] minor — "choix Kimi K3-style" (Statut de preuve) is calqued English; semicolons lack the French space ("hypothèse; seuls tests contrôlés…", "Dossier source fourni par le propriétaire; les détails…"). Fix: "de type Kimi K3" and narrow no-break space before ";" — same systemic fix as the other three decks.

7. [BOTH] minor — "# Défi de transfert" / "# Transfer challenge": instructor note is again a verbatim concatenation of slides 5 and 6 body text. Generation artifact present in all four decks; fix once in the content.js template (e.g. prompt: change the exact/delta ratio or the checkpoint window, pre-register the memory delta, verify in the lab).
