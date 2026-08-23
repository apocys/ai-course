# Review — advanced/session-12

Verdict: FIX-MAJOR

> Note: these decks are generated. All fixes below must be applied in `curriculum-expansion/content.js`, not in the rendered `slides.md`.

1. **[BOTH] major — d_head inconsistent with the vectors used (whole worked example).** q = [2,1] and the keys are 2-dimensional, so d_head = 2 and the scale factor should be √2 ≈ 1.414 (scores → 2.12 and 1.41). The deck instead asserts "d_head = 4, √4 = 2" ("Mise à l'échelle" check, mechanism map, worked case, full trace) — the head dimension does not match the vectors on the slide. The trace's own shape check even confirms dim 2: "q(1×2) · Kᵀ(2×2)". The convenient ÷2 was clearly chosen for round numbers, but as printed it teaches that √d_head is unrelated to the vector size. Fix in content.js: either use 4-dim toy vectors, or set d_head = 4 explicitly as "the real head size; our 2-dim vectors are a truncated illustration", or recompute with √2. Also fixes the muddled sentence "Une multiplication intermédiaire 2 × 4 illustre le contrôle des dimensions" (which multiplication? nothing in the trace is 2×4) and the trace line "h têtes × d_head = 4 → Concat(1×4h)".

2. **[BOTH] major — Mechanism map: k_Maya/v_Maya shown as projections of the wrong x.** The map's root is "x = représentation de « Elle »" and all three branches x·W_Q, x·W_K, x·W_V descend from it — but the K branch yields k_Maya and k_livre, and the V branch v_Maya/v_livre. Those come from *Maya's* and *livre's* representations, not from Elle's x. As drawn, the diagram teaches that one token's x produces the other tokens' keys/values — the core misconception this session exists to prevent. Fix: show three token columns (Maya, livre, Elle), each producing its own q/k/v, with Elle's q meeting Maya's/livre's k.

3. **[BOTH] major — "Défi de transfert" / "Transfer challenge" speaker notes.** Verbatim copy-paste of slides 5 and 6 body text ("La sortie est AV… sans recalculer tout le préfixe"). Same generation bug as the other three sessions; fix once in content.js.

4. **[BOTH] minor — "Préfill contre décodage" table, causal-mask row.** "annule tout le triangle futur" / "zeroes the whole future triangle" contradicts the deck's own emphatic teaching two slides earlier that the frequent wrong answer is "0" and the mask applies **−∞ before softmax**. "Annule/zeroes" reinvites exactly that error. Fix: "met le triangle futur à −∞ avant softmax" / "sets the future triangle to −∞ before softmax".

5. **[BOTH] minor — full trace, causal-mask block.** For "the position of Maya (first in context)" the trace silently reuses q = [2,1] — which was introduced as *Elle's* query — and computes the allowed score 3 = q·k_Maya. Compounds issue 2's confusion about whose vector is whose. Fix: label it q_Maya (with its own toy values) or state the reuse explicitly.

6. **[BOTH] minor — mechanism map, V branch dead-ends.** The v_Maya/v_livre branch has no edge continuing down; V silently reappears at "O = A·V" at the bottom. The q/k branches merge with `└───┬───┘` but V's path is visually orphaned. Fix: draw the V line down to the O node.

7. **[BOTH] minor — all six "Contrôle —"/"Check —" slides.** Questions are substantively distinct and strong (W_Q=W_K degeneracy, orthogonal-key construction, unscaled softmax quantification, mask-only first row, mixture-not-retrieval, prefill/decode cost split) — the best set of the four sessions. But all six carry the identical boilerplate "thirty seconds / repair publicly" note. Fix: add expected answers (e.g. scaling check: [0.73,0.27] vs [0.62,0.38], first weight +0.11).

8. **[EN] minor — full trace.** "a markedly **harder** distribution" is a calque of "plus dure"; English for a more peaked softmax is "sharper" (or "more peaked"). Fix accordingly.

9. **[FR] minor — typography.** English-style semicolons without French spacing ("les K/V passés sont cachés; la nouvelle requête…"); also "sont cachés" for "are cached" is an anglicism that reads as "are hidden" — prefer "sont mis en cache". Recurring generator-level issue.

Math verified correct: q·k_Maya = 2+1 = 3, q·k_livre = 0+2 = 2; e^1.5=4.482, e^1.0=2.718, Σ=7.200, A=[0.622,0.378] ✓; O=[0.622,0.378] ✓; unscaled softmax(3,2): e³=20.09, e²=7.389 → [0.731,0.269] ✓ (first weight +0.11); decode score row 1×(n+1) ✓. Vaswani et al. citation is actually on-topic for this session. ✔

Counts: 0 blocker / 3 major / 6 minor.
