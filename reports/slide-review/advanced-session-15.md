# Review — advanced/session-15

Verdict: FIX-MINOR

> Note: generated from `curriculum-expansion/content.js` — all fixes go into content.js, not slides.md.

**Technical verification (passed):** full trace recomputed. Chunk 1: o₁..o₄ = [2,3],[5,1],[3,4],[5,5]; S₄ = Σkᵢvᵢᵀ = [[3,4],[5,5]] ✓. Chunk 2: q₅ᵀS₄=[3,4], q₆ᵀS₄=[5,5]; o₅=[3,5], o₆=[7,7], o₇=[4,5], o₈=[7,7]; S₈=[[4,5],[7,7]] ✓. Bug-1 and Bug-2 counterfactuals correct (full mask adds only v₇ since q₅·k₆=q₅·k₈=0 → [4,5]). Shape check and C² arithmetic correct. Check questions are distinct diagnosis/prediction items — good.

## Issues

1. **[BOTH] major — "Carte du mécanisme / Mechanism map", mask legend.** The legend says `« . » = masqué (futur)` / `" . " = masked (future)`, but in the displayed matrix several dots are BELOW the diagonal — (2,1), (3,2), (4,1), (4,3) — where the entry is a permitted-but-zero dot product (e.g. q₂·k₁ = e₂·e₁ = 0), not a causal mask. This is exactly the confusion the deck's own "Check — Triangle causal" is built to dispel ("Ces deux zéros ont-ils la même cause ?"), and the worked trace fixes it correctly by printing real 0s with the comment "the zeros above the diagonal are causality". Fix: in the map, use `.` only above the diagonal and `0` for computed zeros below it, or change the legend.

2. **[FR] minor — same slide.** `O = q ᵀS` (decode line) has a stray space inside `qᵀS`; EN has it right.

3. **[EN] minor — "Worked case — full trace".** French punctuation residue: `q₅ᵀS₄ = [3,4]   ;  q₆ᵀS₄ = [5,5]` — space before the semicolon. Normalize to English spacing.

4. **[FR] minor — "Sources à vérifier".** English residue: "Chapter 10" → "Chapitre 10".

5. **[BOTH] minor — sources slide.** Vaswani 2017 does not cover chunkwise/parallel forms of linear attention. The checkable primary references are Katharopoulos et al. 2020 and Yang et al. 2024 (gated linear attention / chunkwise parallel form); citing only Vaswani undercuts the deck's own evidence-discipline stance.

6. **[BOTH] minor — "Défi de transfert / Transfer challenge".** Speaker notes are again a verbatim concatenation of slide-5 and slide-6 bodies; no actual transfer task is specified. Suggest a concrete one (e.g., "redo the trace at C=2 and count handoffs; verify o₅..o₈ unchanged" — which would also close the loop with Check — Découper en chunks, currently the only check whose answer is never demonstrated anywhere).

**Counts:** blocker 0 · major 1 · minor 5
