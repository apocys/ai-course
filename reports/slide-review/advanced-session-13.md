# Review — advanced/session-13

Verdict: FIX-MINOR

> Note: these slides are generated from `curriculum-expansion/content.js`. All fixes below must be made in content.js, not in the rendered `slides.md`.

**Technical verification (passed):** every number recomputed and correct. k vᵀ=[[2,3],[0,0]]; S after write 2 = [[2,3],[5,1]]; reads [2,3]/[5,1]; collision write → [[11,12],[5,1]] and read [11,12]; mechanism-map numbers match the trace; KV-vs-S table complexities (O(n) memory, O(n) per-token cost, O(1) update) are correct. Check questions are genuinely distinct decision/diagnosis prompts, not re-nouned templates — good.

## Issues

1. **[BOTH] minor — "Carte du mécanisme / Mechanism map".** The arrow labeled `S ← S + k vᵀ ───▶` runs from the WRITE box into the READ box, implying the outer product feeds the read directly. In reality both operations act on a shared store S, which is never drawn as a box; the arrow is decorative in exactly the way the speaker note tells the instructor to flag ("Signaler toute flèche purement décorative"). Fix: draw S as a central box, with write arrow into it and read arrow out of it.

2. **[FR] minor — "Cas guidé — données".** "Ajouter une clé [1,0,2] impossible révèle aussi pourquoi…" is ungrammatical/clumsy French ("une clé impossible [1,0,2]" or "Tenter d'ajouter une clé [1,0,2]" would work). Also FR/EN drift: FR names the key `[1,0,2]`, EN says only "a three-dimensional key". Fix FR phrasing and restore the explicit key in EN for parity with the Check that reuses it.

3. **[EN] minor — "Worked case — full trace".** French spacing residue in EN: `read q=[1,0] :  y = qᵀS` (space before colon) and `write 1 : k=…` mirror the FR typography. English convention: `read q=[1,0]:`. Same pattern in the trace headers.

4. **[BOTH] minor — "Sources à vérifier / Sources to inspect".** The only external citation is Vaswani et al. 2017, which covers softmax attention, not linear attention with fixed matrix state. The primary source for this session's mechanism is Katharopoulos et al. 2020 ("Transformers are RNNs"). For a course that stresses evidence discipline, the sources slide should carry the mechanism's actual primary reference.

5. **[FR] minor — same slide.** English residue in French text: "…fourni par le propriétaire, **Chapter 8**." Should be "Chapitre 8".

6. **[BOTH] minor — "Défi de transfert / Transfer challenge".** The speaker notes are a verbatim concatenation of the bodies of slides 5 and 6 ("La taille de S dépend des dimensions choisies… une lecture peut récupérer une combinaison indésirable."). They add zero value over the deck and don't explain what the transfer task actually is; the slide body itself is the same generic three-liner across all five sessions. Write session-specific transfer instructions (e.g., "re-run the trace at d=3; predict which read degrades first").

Also noted (no action forced): the identical Check-slide instructor note ("Laisser trente secondes… / Allow thirty seconds…") repeats 6× per deck; a deliberate ritual, but one variant per deck referencing the specific expected wrong answer would earn its space.

**Counts:** blocker 0 · major 0 · minor 6
