# Review — advanced/session-14

Verdict: FIX-MINOR

> Note: generated from `curriculum-expansion/content.js` — all fixes go into content.js, not slides.md.

**Technical verification (passed):** all four trace cases recomputed and correct. Case A: v̂=[2,3], e=[7,6], S→[[9,9],[5,1]]. Case B: e=0, no write. Case C: β=0.5 → [[5.5,6],[5,1]]. Case D: v̂=[7,4], e=[−6,−4], S=[[−4,−1],[−1,−3]], read q=[1,1]→[−5,−4]; the claim β*=1/‖k‖²=0.5 checks out (v̂'=v̂+β‖k‖²e ⇒ 2β=1). Residual-fraction rule (1−β) consistent. Mechanism map numbers match. Check questions are genuinely distinct (diagnosis, prediction, classification, convention-disambiguation) — good.

## Issues

1. **[FR] major — "Cas guidé — trace complète", Case C.** `S = [[2+0,5·7, 3+0,5·6],[5,1]] = [[5,5 , 6],[5,1]]` uses the comma simultaneously as French decimal separator (0,5 / 5,5) and as list separator inside the same brackets. `[5,5 , 6]` is genuinely ambiguous at a glance (three entries or two?). Sessions 16–17 solve this with semicolons (`[1,6 ; 2,4]`); session 14 should adopt the same convention throughout (also in Check — Mise à jour delta "β=0,5" contexts and the data slide). Line 190 `lecture q=[1,0] → [5,5 , 6]` has the same problem.

2. **[FR] minor — notation inconsistency within the deck.** Check — Lire avant d'écrire writes `k=[0,5;0,5]` (semicolon convention) while the full trace uses bare commas. Pick one convention (semicolons) for every FR vector/matrix with decimals.

3. **[EN] minor — "Worked case — full trace".** French typography residue: `v̂ = Sᵀk = [2,3]+[5,1] = [7,4]   ;  e = [−6,−4]` — space before the semicolon (also `Case A: rewrite…` headers use `── Case A: …` fine, but `read q=[1,0] →` lines mirror FR spacing). Normalize to English punctuation.

4. **[FR] minor — "Sources à vérifier".** English residue: "Chapter 9" should be "Chapitre 9".

5. **[BOTH] minor — sources slide.** Vaswani 2017 is not the primary source for the delta rule / fast weights. Schlag, Irie & Schmidhuber 2021 ("Linear Transformers Are Secretly Fast Weight Programmers") and Yang et al. 2024 (DeltaNet) are the checkable references this session actually teaches.

6. **[BOTH] minor — "Défi de transfert / Transfer challenge".** Speaker notes are a verbatim concatenation of the bodies of slides 5 and 6; no transfer task is actually specified. Same generic-template defect as sessions 13/15/16/17 — write a session-specific challenge (e.g., "re-run case D with normalized k=[1/√2,1/√2] and predict the read").

**Counts:** blocker 0 · major 1 · minor 5
