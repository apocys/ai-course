# Review — advanced/session-18

Verdict: FIX-MINOR

All fixes must be made in `curriculum-expansion/content.js` (decks are generated), not in the slide files.

Arithmetic independently recomputed and verified: 32×2×8×128×2 = 131 072 o = 128 Kio/token; 4 096×131 072 = 536 870 912 octets = 512 Mio (0,5 Gio) ✓ (FR "536 870 912 octets", EN "536,870,912 bytes = 512 MiB (0.5 GiB)" both present and correct); 131 072 tokens → 16 Gio ✓; MLA ÷4 → 32 Kio/token, 4 Gio @131 072, 16 Gio @524 288 ✓; fixed state 32×128×128×2 = 1 Mio ✓; low-rank 2×4096×512 = 4 194 304 (÷4) and r=2048 → 16 777 216 (zero gain), threshold d·m/(d+m) = 2048 ✓. Mechanism-map cache formula (t × layers × c × 2 B with c=512 → 32 KiB/token) is consistent with the ÷4 claim. ASCII diagram is intact in both languages. Check questions are genuinely distinct diagnosis/decision questions (INT8 factor, degradation vs constant state, memory→compute shift, threshold derivation, constant-vs-asymptotic gain, removability).

1. [BOTH] minor — "# Défi de transfert" / "# Transfer challenge". The instructor note is a verbatim paste of the body text of slides 5 and 6 ("MLA compresse chaque entrée du cache…", "LoRA ajoute des matrices bas rang…"). It adds zero value beyond earlier slides and reads like a template artifact. Fix in content.js: replace with an actual transfer prompt (e.g. "Have learners pick one assumption from the trace — d_head, latent width, or window — and pre-register the expected memory delta before running the lab").

2. [BOTH] minor — Check-slide speaker notes. All six "Contrôle —"/"Check —" slides carry the identical boilerplate note ("Laisser trente secondes… / Allow thirty seconds…"). The questions themselves are strong, but the notes add nothing slide-specific (e.g. the expected wrong answer to harvest differs per check: "INT8 removes a factor" vs "MLA is fixed memory"). Fix: one line per check naming the anticipated misconception.

3. [FR] minor — "# Sources à vérifier": "Dossier de cours bilingue fourni par le propriétaire, Chapter 13." English residue ("Chapter") in the French deck. Fix: "chapitre 13".

4. [FR] minor — "# Statut de preuve": "choix Kimi K3-style rapportés par la source" is a calqued English construction in French. Fix: "choix de type Kimi K3 rapportés par la source". (Also note: "Kimi K3" is not a verifiable public model name as of this review — the deck correctly flags it as source-reported, so this is acceptable, but worth a primary-source check before ship.)

5. [FR] minor — French punctuation before semicolons is inconsistent: "MLA compresse chaque entrée du cache; il ne fusionne pas…" (slide 5), "Dossier source fourni par le propriétaire; les détails…" (Sources) lack the (narrow non-breaking) space French typography requires before ";", while colons elsewhere are correctly spaced ("observables : trace"). Fix globally in content.js: use "&nbsp;;" or a narrow no-break space before ; ! ? in FR strings.

6. [EN] minor — Instructor note on "1. Standard KV cache": "no calculator, down to 128 KiB/token" — FR says "jusqu'à 128 Kio/token" (i.e. building up *to* the result). "Down to" suggests reduction and slightly inverts the sense. Fix: "…factor by factor, no calculator, until it lands on 128 KiB/token."
