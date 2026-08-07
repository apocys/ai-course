# Review — advanced/session-20

Verdict: FIX-MAJOR

All fixes must be made in `curriculum-expansion/content.js` (decks are generated), not in the slide files.

Arithmetic independently recomputed: ‖x_l‖² ≈ 1 + 0,25·l → l=12: 4 (25 %), l=24: 7 (≈14,3 %), l=48: 13 (1/13 ≈ 7,7 %) ✓. Softmax of [2 ; 1 ; 0] → exp [7,389 ; 2,718 ; 1,000], sum 11,107 → [0,665 ; 0,245 ; 0,090] ✓. Degenerate [1;1;1] → [0,333…] ✓. Storage: 4096 tokens × 4096 × 2 o = 33 554 432 o = 32 Mio per checkpoint ✓; 48 → 1 536 Mio = 1,5 Gio ✓; 4 → 128 Mio ✓; every-4 → 12 × 32 = 384 Mio ✓. Check-question follow-ups verified: softmax [4;1;0] → [0,936 ; 0,047 ; 0,017] (x₀ falls 0,090 → 0,017), question well-posed. Checks are genuinely distinct (identity-path gradient, dilution vs erasure, checkpoint selection criterion, score perturbation, granularity loss, falsification of interpretability claims — the last one is notably good pedagogy).

1. [BOTH] major — "Carte du mécanisme" / "Mechanism map": the diagram writes "scores [0 ; 1 ; 2] sur {x₂₄,x₁₂,x₀} / softmax [0,67 ; 0,24 ; 0,09]" then "y = 0,67·x₂₄ + 0,24·x₁₂ + 0,09·x₀". Read positionally, x₂₄ has score 0, so its softmax weight is 0,09 — yet the diagram assigns it 0,67. The score list is reversed relative to the state list: softmax([0,1,2]) = [0,09 ; 0,24 ; 0,67], not [0,67 ; 0,24 ; 0,09]. The full trace uses the correct pairing ("scores [2, 1, 0]" over {x₂₄, x₁₂, x₀} → 0,665 on x₂₄). Fix in content.js: change the diagram to "scores [2 ; 1 ; 0] sur {x₂₄,x₁₂,x₀}" (both languages) so diagram, worked-case-data slide, and trace agree.

2. [BOTH] minor — "Cas guidé — données" / "Worked case — data": "en conservant 33 % des deux autres" / "retaining 33% from the other two" is ambiguous — 33 % is the *combined* share (0,09 + 0,24), not each. Fix: "…while the other two together retain 33%".

3. [BOTH] minor — "Cas guidé — données" says "Scores de profondeur [0;1;2]" while the trace slide uses [2 ; 1 ; 0]. Same values, opposite ordering convention two slides apart; combined with issue 1 this makes the ordering genuinely confusing. Fix: use [2 ; 1 ; 0] over {x₂₄, x₁₂, x₀} everywhere, or state the state list as {x₀, x₁₂, x₂₄} on the data slide.

4. [BOTH] minor — Dilution model consistency: the trace assumes ‖F_l‖ = 0,5 so each layer adds 0,25 to ‖x‖², which is fine, but the assumption "roughly orthogonal contributions" is doing all the work and is only mentioned inside the code block. The check slide ("Vérifiez ce 7,7 % avec ‖x_l‖² ≈ 1 + 0,25·l") never surfaces it. One clause on the check or dilution slide ("under the orthogonality assumption") would prevent learners from treating 7,7 % as exact.

5. [BOTH] minor — Check-slide speaker notes: identical boilerplate on all six checks ("Laisser trente secondes… / Allow thirty seconds…"); no slide-specific expected misconception. Same fix as sessions 18–19.

6. [FR] minor — "# Sources à vérifier": "Chapter 15" English residue. Fix: "chapitre 15".

7. [FR] minor — "choix Kimi K3-style" (Statut de preuve) is calqued English; and semicolons lack the French space ("étude de cas rapportée; ses détails…", "Dossier source fourni par le propriétaire; les détails…"). Fix: "de type Kimi K3" and add narrow no-break space before ";".

8. [BOTH] minor — "# Défi de transfert" / "# Transfer challenge": instructor note is a verbatim paste of slides 5 and 6 body text (blocking + non-proof). Generation artifact; replace with an actual transfer prompt (e.g. pick a checkpoint spacing, pre-register expected retrieval-quality loss, verify in the lab).
