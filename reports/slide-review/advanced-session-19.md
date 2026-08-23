# Review — advanced/session-19

Verdict: FIX-MAJOR

All fixes must be made in `curriculum-expansion/content.js` (decks are generated), not in the slide files.

Arithmetic independently recomputed: softmax of logits [2,1 ; 1,8 ; 0,2] → exp = [8,166 ; 6,050 ; 1,221], sum 15,437, softmax = [0,529 ; 0,392 ; 0,079] ✓ (FR "0,529/0,392/0,079", EN "0.529/0.392/0.079" both correct). Renormalized top-2: 0,529/0,921 = 0,574 and 0,392/0,921 = 0,426 ✓. C = ceil(8×2/4 × 1,25) = 5 ✓. Assignment counts E1=6, E2=4, E3=3, E4=3, total 16 = 8×2 ✓. Utilization 15/20 = 75%, 25% padding ✓. Parameters 64×0,4 + 1×0,4 = 26 Md, active (2+1)×0,4 = 1,2 Md, ratio ≈ 21,7× ≈ 21× ✓. Capacity check answers (f=1,0 → C=4, 2 drops; f=2,0 → C=8, 0 drops, 16 empty slots) are internally consistent with the overflow table. Check questions are substantively distinct (memory vs FLOPs, logit perturbation, renormalization, capacity recomputation, balancing trade-off, communication hops).

1. [BOTH] major — "Cas guidé — trace complète" / "Worked case — full trace", "ROUTER on t1: logits [2.1, 1.8, 0.2]". The batch declares E = 4 experts, but the router emits only 3 logits and the softmax is normalized over 3. With 4 routed experts the router must produce 4 logits and the 4th enters the softmax denominator, changing all three published weights. As written, 0.529/0.392/0.079 is only valid for a 3-expert router. Fix in content.js: either state explicitly that E4's logit is shown truncated and give it (e.g. logits [2.1, 1.8, 0.2, −1.0]) with the softmax recomputed over 4, or reduce the routing example to E=3 and keep E=4 only for the capacity/assignment section with a note. The mechanism-map ellipsis "[2,1 ; 1,8 ; 0,2 ; …]" hints at more logits but the softmax line then shows exactly 3 values summing to 1 — same inconsistency.

2. [BOTH] major — same trace, drop analysis: "t6 ne reçoit que E2 : sa sortie ne porte que 0,426 du mélange prévu ; 57,4 % du signal expert est perdu" / "t6 only gets E2: its output carries just 0.426…". The weights 0.574/0.426 were computed from **t1's** logits; t6 has its own router logits, which are never given. Silently reusing t1's weights for t6 contradicts the deck's own "Common error 1" lesson (each token gets its own learned logits). Fix: either state "assume t6 has the same logits as t1" or give t6 its own logits and recompute. Same reuse appears in the overflow-policy table row "Drop | keeps 0.426 of the mixture".

3. [BOTH] major — "Carte du mécanisme" / "Mechanism map" ASCII diagram shows routed experts E1, E2, E3 plus SHARED, but the worked trace has **four** routed experts (E4 = 3 requests) plus a shared one. A learner cross-referencing diagram (3 routed) with trace (E=4, total 16 assignments) cannot reconcile the counts. Fix: add an E4 box (3 req., ok) or label the diagram "3 of 4 routed experts shown".

4. [BOTH] minor — Check-slide speaker notes: all six checks carry the identical boilerplate ("Laisser trente secondes… / Allow thirty seconds…"). Add one slide-specific line naming the expected wrong answer per check (e.g. "expect: 26B determines FLOPs" on check 1).

5. [FR] minor — "# Sources à vérifier": "Chapter 14" is English residue in the French deck. Fix: "chapitre 14".

6. [FR] minor — "# Statut de preuve": "choix Kimi K3-style" is a calqued English construction. Fix: "choix de type Kimi K3".

7. [FR] minor — Missing French (narrow non-breaking) space before ";" in running text, e.g. "Trop forte, elle peut combattre une spécialisation utile; trop faible…" and "Dossier source fourni par le propriétaire; les détails…". Colons are correctly spaced elsewhere; semicolons are not. Fix globally in content.js FR strings.

8. [BOTH] minor — "# Défi de transfert" / "# Transfer challenge": instructor note is a verbatim concatenation of the body text of slides 5 and 6 (balancing + communication). It adds no value and is visibly a generation artifact. Fix: replace with an actual transfer prompt tied to the lab (e.g. change f or k, pre-register expected drop count).
