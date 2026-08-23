'use strict';
/**
 * deck-assets.js — authored slide substance for the expansion sessions.
 *
 * WHY THIS FILE EXISTS
 * The expansion decks were rendered from a generic template: four learner
 * prompts rotating across every slide, speaker notes that restated the slide
 * body, and no code, tables, or diagrams at all. Structural gates passed;
 * learners rated the decks far below sessions 1-10. The fix is content, so
 * the per-session substance lives here as data and the renderer stays dumb.
 *
 * CONTRACT — every session key must supply:
 *   diagram   {fr,en}  ASCII mechanism diagram (rendered in a fenced block)
 *   trace     {fr,en}  worked numeric/step trace (rendered in a fenced block)
 *   table     {title:{fr,en}, headers:{fr:[],en:[]}, rows:{fr:[[..]],en:[[..]]}}
 *   prompts   [{fr,en}] one per concept, each specific to THAT concept
 *   misconceptions [{claim:{fr,en}, repair:{fr,en}}]  exactly 2, session-specific
 *   notes     [{fr,en}] one per concept — teaching moves, never a body restatement
 *
 * Prompts must be answerable only by someone who followed this session; a
 * prompt that would fit any deck is a template tell and the substance audit
 * (scripts/audit-slide-substance.js) is what keeps that honest.
 */

const assets = {};

assets['advanced-13'] = {
  diagram: {
    fr: `ÉCRITURE (token t)                    LECTURE (requête)
 k=[1,0]  v=[2,3]                        q=[1,0]
     │                                      │
     ▼                                      │
┌──────────────┐                            │
│ produit ext. │                            │
│    k vᵀ      │                            │
└──────┬───────┘                            │
       │ S ← S + k vᵀ                       ▼
       ▼                            ┌──────────────┐
┌──────────────────────┐    qᵀS     │   lecture    │
│  S  = [[2,3],        │ ─────────▶ │  y = qᵀS     │
│        [0,0]]        │            │  y = [2,3]   │
│  TAILLE FIXE d_k×d_v │            └──────────────┘
└──────────────────────┘
  toutes les écritures et lectures passent par S ;
  S ne grandit pas avec la séquence`,
    en: `WRITE (token t)                       READ (query)
 k=[1,0]  v=[2,3]                        q=[1,0]
     │                                      │
     ▼                                      │
┌──────────────┐                            │
│    outer     │                            │
│ product k vᵀ │                            │
└──────┬───────┘                            │
       │ S ← S + k vᵀ                       ▼
       ▼                            ┌──────────────┐
┌──────────────────────┐    qᵀS     │     read     │
│  S  = [[2,3],        │ ─────────▶ │  y = qᵀS     │
│        [0,0]]        │            │  y = [2,3]   │
│  FIXED SIZE d_k×d_v  │            └──────────────┘
└──────────────────────┘
  every write and every read goes through S;
  S does not grow with the sequence`,
  },
  trace: {
    fr: `S = [[0,0],      état initial (2×2), vide
     [0,0]]

écriture 1 : k=[1,0]  v=[2,3]
  k vᵀ = [[1*2, 1*3],   = [[2,3],
          [0*2, 0*3]]      [0,0]]
  S    = [[2,3],[0,0]]

écriture 2 : k=[0,1]  v=[5,1]      clé ORTHOGONALE
  S    = [[2,3],[5,1]]

lecture q=[1,0] :  y = qᵀS = [2,3]   ✅ valeur 1 récupérée exactement
lecture q=[0,1] :  y = qᵀS = [5,1]   ✅ valeur 2 récupérée exactement

écriture 3 : k=[1,0]  v=[9,9]      clé RÉUTILISÉE → collision
  S    = [[11,12],[5,1]]
lecture q=[1,0] :  y = [11,12]       ❌ ni [2,3] ni [9,9] : superposition

CONTRÔLE DE FORME : k(2) vᵀ(2) → S(2×2). Une clé [1,0,2] (3) est refusée.`,
    en: `S = [[0,0],      initial state (2×2), empty
     [0,0]]

write 1: k=[1,0]  v=[2,3]
  k vᵀ = [[1*2, 1*3],   = [[2,3],
          [0*2, 0*3]]      [0,0]]
  S    = [[2,3],[0,0]]

write 2: k=[0,1]  v=[5,1]         ORTHOGONAL key
  S    = [[2,3],[5,1]]

read q=[1,0]:  y = qᵀS = [2,3]    ✅ value 1 recovered exactly
read q=[0,1]:  y = qᵀS = [5,1]    ✅ value 2 recovered exactly

write 3: k=[1,0]  v=[9,9]         REUSED key → collision
  S    = [[11,12],[5,1]]
read q=[1,0]:  y = [11,12]        ❌ neither [2,3] nor [9,9]: superposition

SHAPE CHECK: k(2) vᵀ(2) → S(2×2). A key [1,0,2] (3) is rejected.`,
  },
  table: {
    title: { fr: 'Cache KV exact contre état matriciel fixe', en: 'Exact KV cache versus fixed matrix state' },
    headers: {
      fr: ['Critère', 'Cache KV', 'État S (attention linéaire)'],
      en: ['Criterion', 'KV cache', 'State S (linear attention)'],
    },
    rows: {
      fr: [
        ['Mémoire pour n tokens', 'croît en O(n)', 'constante, d_k × d_v'],
        ['Rappel d’un token isolé', 'exact', 'approché, sujet à interférence'],
        ['Coût par nouveau token', 'O(n) (relit tout)', 'O(1) (une mise à jour)'],
        ['Point de rupture', 'mémoire saturée en long contexte', 'clés proches → valeurs mélangées'],
      ],
      en: [
        ['Memory for n tokens', 'grows as O(n)', 'constant, d_k × d_v'],
        ['Recall of one token', 'exact', 'approximate, interference-prone'],
        ['Cost per new token', 'O(n) (re-reads all)', 'O(1) (single update)'],
        ['Breaking point', 'memory saturates on long context', 'similar keys → blended values'],
      ],
    },
  },
  prompts: [
    { fr: 'S mesure 2×2 et l’on vous donne k=[1,0,2]. Quelle multiplication échoue exactement, quelle dimension devez-vous corriger en premier, et pourquoi ce contrôle doit-il précéder tout calcul plutôt que le suivre ?', en: 'S is 2×2 and you are handed k=[1,0,2]. Which multiplication fails exactly, which dimension must you fix first, and why must this check precede the calculation rather than follow it?' },
    { fr: 'Pour k=[0,1] et q=[1,0], le produit scalaire q·k vaut 0. Que lira la requête à cette adresse, pourquoi ce zéro est-il recherché plutôt que subi, et que se passerait-il si toutes les clés étaient identiques ?', en: 'For k=[0,1] and q=[1,0] the dot product q·k is 0. What will the query read at that address, why is this zero sought rather than suffered, and what would happen if every key were identical?' },
    { fr: 'Écrivez k vᵀ pour k=[0,1] et v=[5,1], puis donnez S complet. Quelle ligne de S change, laquelle reste intacte, et quelle propriété de k explique cette localisation de l’écriture ?', en: 'Write k vᵀ for k=[0,1] and v=[5,1], then give the full S. Which row of S changes, which stays untouched, and which property of k explains that localized write?' },
    { fr: 'Après les deux écritures orthogonales, prédisez y pour q=[1,1] AVANT de calculer, puis vérifiez. Le résultat correspond-il à une valeur réellement stockée, et qu’est-ce que cela vous apprend sur ce que « lire » veut dire ici ?', en: 'After both orthogonal writes, predict y for q=[1,1] BEFORE computing, then check. Does the result match any actually stored value, and what does that teach you about what “reading” means here?' },
    { fr: 'La séquence passe de 1 000 à 100 000 tokens. Qu’arrive-t-il à la taille de S, qu’arrive-t-il à celle d’un cache KV, et laquelle des deux quantités apparaît dans la facture mémoire d’un service en production ?', en: 'The sequence grows from 1,000 to 100,000 tokens. What happens to the size of S, what happens to a KV cache, and which of the two shows up on a production service’s memory bill?' },
    { fr: 'La troisième écriture réutilise k=[1,0] et la lecture rend [11,12] au lieu de [2,3] ou [9,9]. Nommez précisément la quantité perdue, puis proposez une mesure qui détecterait cette interférence en production sans inspecter S.', en: 'The third write reuses k=[1,0] and the read returns [11,12] instead of [2,3] or [9,9]. Name precisely the quantity that was lost, then propose a measurement that would detect this interference in production without inspecting S.' },
  ],
  misconceptions: [
    {
      claim: { fr: '« Mémoire de taille fixe = contexte infini. »', en: '“Fixed-size memory = infinite context.”' },
      repair: { fr: 'La taille de S est constante, donc sa capacité informationnelle l’est aussi : au-delà, les écritures se superposent au lieu de s’ajouter proprement. La trace le montre dès la troisième écriture, où [2,3] et [9,9] fusionnent en [11,12]. Un contexte long n’est pas un contexte conservé : S accepte toujours d’écrire, même quand il ne peut plus distinguer.', en: 'S has a constant size, therefore constant information capacity: past that point writes superpose instead of accumulating cleanly. The trace shows it at write three, where [2,3] and [9,9] merge into [11,12]. A long context is not a preserved context: S always accepts a write, even when it can no longer discriminate.' },
    },
    {
      claim: { fr: '« La lecture qᵀS rend la valeur qui a été écrite. »', en: '“Reading qᵀS returns the value that was written.”' },
      repair: { fr: 'Seulement si les clés sont orthogonales — c’est le cas des deux premières écritures, et c’est pour cela qu’elles se relisent exactement. Avec des clés proches ou réutilisées, la lecture rend une combinaison pondérée : c’est la définition même de l’interférence, pas un bug d’implémentation. La question utile n’est donc jamais « la valeur est-elle là ? » mais « les clés sont-elles assez séparées ? ».', en: 'Only when keys are orthogonal — which is the case for the first two writes, and precisely why they read back exactly. With similar or reused keys the read returns a weighted blend: that is the definition of interference, not an implementation bug. The useful question is therefore never “is the value there?” but “are the keys separated enough?”' },
    },
  ],
  notes: [
    { fr: 'Faire écrire les dimensions au tableau avant toute opération. Refuser explicitement une multiplication incompatible devant le groupe : c’est le réflexe qui sauve les séances 14 à 18, où les formes deviennent plus difficiles à suivre de tête. Demander systématiquement « quelle forme entre, quelle forme sort ? ».', en: 'Have dimensions written on the board before any operation. Explicitly reject one incompatible multiplication in front of the group: that reflex carries sessions 14 to 18, where shapes get harder to track mentally. Ask “what shape goes in, what shape comes out?” every time.' },
    { fr: 'Demander le signe du produit scalaire avant tout calcul. Deux vecteurs orthogonaux donnent zéro, et c’est ce zéro qui rend l’adressage possible : sans lui, chaque requête lirait toutes les écritures. Faire formuler cette conséquence par un apprenant plutôt que l’annoncer.', en: 'Ask for the sign of the dot product before computing. Two orthogonal vectors give zero, and that zero is what makes addressing possible: without it every query would read every write. Have a learner state that consequence rather than announcing it.' },
    { fr: 'Beaucoup confondent produit scalaire et produit extérieur. Faire nommer la forme de sortie de chacun — un scalaire contre une matrice — avant de continuer, et écrire les deux côte à côte au tableau. La confusion non traitée ici réapparaît systématiquement en session 14 sur la règle delta.', en: 'Many confuse dot and outer products. Have learners name each output shape — a scalar versus a matrix — before moving on, and write both side by side. Left untreated here, this confusion reliably resurfaces in session 14 on the delta rule.' },
    { fr: 'Masquer le résultat et faire prédire y à main levée. L’erreur classique consiste à attendre la dernière valeur écrite plutôt que la somme que la requête reconstruit. Recueillir une prédiction fausse et la réparer publiquement vaut mieux que dérouler le calcul juste.', en: 'Hide the result and take a show-of-hands prediction for y. The classic error is expecting the last written value instead of the sum the query reconstructs. Collecting one wrong prediction and repairing it publicly beats walking through the correct calculation.' },
    { fr: 'Relier au coût produit : faire calculer la mémoire d’un cache KV à 100 000 tokens, puis la comparer à celle de S, inchangée. Le contraste chiffré porte toute la séance et prépare la session 18. Ne pas donner le résultat : le faire produire.', en: 'Connect to product cost: have them compute KV cache memory at 100,000 tokens, then compare with S, unchanged. The numeric contrast carries the whole session and sets up session 18. Do not supply the result: have them produce it.' },
    { fr: 'Faire construire un cas d’interférence par les apprenants eux-mêmes, en choisissant leurs propres clés proches. Une collision qu’ils ont fabriquée se retient bien mieux qu’une collision montrée, et rend la notion de « clés assez séparées » concrète avant les portes de la session 16.', en: 'Have learners construct an interference case themselves by choosing their own similar keys. A collision they built is retained far better than one they were shown, and makes “keys separated enough” concrete ahead of the session 16 gates.' },
  ],
  problemNotes: [
    {
      fr: 'Ouvrir par l’anecdote du broadcasting silencieux : un (3,) contre une (2,2) refuse, mais certaines formes fausses « marchent » et font n’importe quoi. Demander qui a déjà perdu une heure là-dessus — les mains levées installent le réflexe mieux qu’une règle.',
      en: 'Open with the silent-broadcasting anecdote: a (3,) against a (2,2) refuses, but some wrong shapes “work” and do nonsense. Ask who has lost an hour to this — the raised hands install the reflex better than a rule.',
    },
    {
      fr: 'Question d’accroche : « une mémoire sans adresses, à quoi ça ressemble ? ». Réponse visée : à une pile où tout se mélange. Garder cette image au tableau — l’interférence du dernier beat la recyclera telle quelle.',
      en: 'Hook question: “what does a memory without addresses look like?”. Target answer: a pile where everything blends. Keep that image on the board — the final interference beat will reuse it verbatim.',
    },
    {
      fr: 'Faire dessiner une matrice vide 2×2 et demander : « où ranger [2,3] pour que q=[1,0] la retrouve ? ». Les propositions spontanées (case (1,1) ? diagonale ?) font sentir le besoin d’une règle — k vᵀ EST cette règle.',
      en: 'Have them draw an empty 2×2 matrix and ask: “where do you file [2,3] so q=[1,0] finds it?”. The spontaneous proposals (cell (1,1)? the diagonal?) make the need for a rule felt — k vᵀ IS that rule.',
    },
    {
      fr: 'Demander d’abord : « combien d’opérations pour lire dans une liste de 100 000 entrées ? » puis « et dans une matrice ? ». Le contraste O(n)/O(1) doit précéder la formule, pas l’illustrer après coup.',
      en: 'Ask first: “how many operations to read from a 100,000-entry list?”, then “and from a matrix?”. The O(n)/O(1) contrast must precede the formula, not illustrate it afterwards.',
    },
    {
      fr: 'Faire estimer la mémoire d’un cache KV à 100 000 tokens avant d’afficher le support visuel. Les estimations s’étalent typiquement sur trois ordres de grandeur — c’est précisément le symptôme que cette session soigne.',
      en: 'Have the room estimate KV-cache memory at 100,000 tokens before showing the visual support. Estimates typically spread across three orders of magnitude — precisely the symptom this session treats.',
    },
    {
      fr: 'Rejouer la lecture [11,12] et demander : « qui a bugué ? ». Réponse visée : personne — l’addition a fait exactement son travail. Le malaise de cette réponse est le point d’entrée du beat ; ne pas le désamorcer trop vite.',
      en: 'Replay the [11,12] read and ask: “who had the bug?”. Target answer: nobody — the addition did exactly its job. The discomfort of that answer is the beat’s entry point; do not defuse it too early.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : k vᵀ (et qᵀS) échoue — k a 3 composantes contre 2 lignes de S ; on corrige d’abord d_k, la projection qui produit k. Le contrôle précède le calcul parce qu’une forme fausse peut s’exécuter par broadcasting et corrompre l’aval sans erreur. Erreur attendue : « on tronque k à deux composantes ».',
      en: 'Answer: k vᵀ (and qᵀS) fails — k has 3 components against S’s 2 rows; you fix d_k first, the projection that produces k. The check precedes the computation because a wrong shape can execute via broadcasting and corrupt downstream without an error. Expected wrong answer: “truncate k to two components”.',
    },
    {
      fr: 'Réponse : l’écriture posée sur k=[0,1] est invisible pour q=[1,0] — contribution nulle. Ce zéro est recherché : il isole les adresses. Si toutes les clés étaient identiques, chaque lecture rendrait la somme de toutes les valeurs — une mémoire à une seule case. Erreur attendue : « q·k = 0 est un bug ».',
      en: 'Answer: the write filed on k=[0,1] is invisible to q=[1,0] — zero contribution. That zero is sought: it isolates addresses. If every key were identical, every read would return the sum of all values — a one-cell memory. Expected wrong answer: “q·k = 0 is a bug”.',
    },
    {
      fr: 'Réponse : k vᵀ = [[0,0],[5,1]] ; la ligne 2 change (k₂ = 1), la ligne 1 reste intacte (k₁ = 0) — la localisation vient des zéros de k. Erreur attendue : transposer et poser [5,1] en colonne ; faire vérifier la forme 2×2 au tableau.',
      en: 'Answer: k vᵀ = [[0,0],[5,1]]; row 2 changes (k₂ = 1), row 1 stays untouched (k₁ = 0) — the localization comes from k’s zeros. Expected wrong answer: transposing and writing [5,1] as a column; have the 2×2 shape verified on the board.',
    },
    {
      fr: 'Réponse : y = [7,4] = [2,3] + [5,1] — aucune des valeurs stockées. « Lire » signifie combiner au prorata de q·k, pas retrouver. Erreur attendue : prédire [5,1], la dernière écriture — c’est exactement l’erreur que la prédiction à main levée doit faire émerger.',
      en: 'Answer: y = [7,4] = [2,3] + [5,1] — neither stored value. “Reading” means combining in proportion to q·k, not retrieving. Expected wrong answer: predicting [5,1], the last write — exactly the error the show-of-hands prediction should surface.',
    },
    {
      fr: 'Réponse : S reste à d_k × d_v ; le cache KV est multiplié par 100 (O(n)) ; c’est le cache qui apparaît sur la facture — voir le support visuel : 500 Kio → ≈ 49 Mio par tête et par couche, quand S reste à 32 Kio. Erreur attendue : « S grandit aussi, un peu ».',
      en: 'Answer: S stays at d_k × d_v; the KV cache is multiplied by 100 (O(n)); the cache is what shows up on the bill — see the visual support: 500 KiB → ≈ 49 MiB per head per layer, while S stays at 32 KiB. Expected wrong answer: “S grows a little too”.',
    },
    {
      fr: 'Réponse : la quantité perdue est la distinction entre les deux écritures — la somme est exacte, l’attribution est perdue. Mesure de production : un test de rappel contrôlé (insérer des paires clé→valeur connues, mesurer le taux de restitution exacte selon longueur et similarité des clés). Erreur attendue : proposer d’inspecter S, illisible en pratique.',
      en: 'Answer: the lost quantity is the distinction between the two writes — the sum is exact, the attribution is gone. Production measurement: a controlled recall test (insert known key→value pairs, measure exact-recall rate versus length and key similarity). Expected wrong answer: proposing to inspect S, unreadable in practice.',
    },
  ],
  conceptVisuals: {
    1: {
      body: {
        fr: '        k=[0,1]\n          ▲\n          │\n          │\n          └──────────▶ k=[1,0]   (aussi la direction de q)\n\nq=[1,0]·k=[1,0] = 1   → adresse sélectionnée\nq=[1,0]·k=[0,1] = 0   → adresse ignorée\nq=[1,1]·k=[1,0] = 1   → sélection partielle : q touche les DEUX lignes',
        en: '        k=[0,1]\n          ▲\n          │\n          │\n          └──────────▶ k=[1,0]   (also the direction of q)\n\nq=[1,0]·k=[1,0] = 1   → address selected\nq=[1,0]·k=[0,1] = 0   → address ignored\nq=[1,1]·k=[1,0] = 1   → partial selection: q touches BOTH rows',
      },
      note: {
        fr: 'Faire placer q=[1,1] sur le dessin : il est à 45° des deux axes, donc il lit les deux lignes à parts égales. La géométrie annonce le résultat [7,4] du contrôle suivant avant tout calcul.',
        en: 'Have q=[1,1] placed on the drawing: it sits at 45° from both axes, so it reads both rows equally. The geometry announces the next check’s [7,4] result before any computation.',
      },
    },
    2: {
      body: {
        fr: '            v = [ 2   3 ]\n\nk = [1]     ┌─────────┐\n    [0]     │  2   3  │  ← ligne allumée par k₁ = 1\n            │  0   0  │  ← ligne éteinte par k₂ = 0\n            └─────────┘\n\nk vᵀ : chaque case (i,j) = kᵢ × vⱼ',
        en: '            v = [ 2   3 ]\n\nk = [1]     ┌─────────┐\n    [0]     │  2   3  │  ← row lit by k₁ = 1\n            │  0   0  │  ← row switched off by k₂ = 0\n            └─────────┘\n\nk vᵀ: every cell (i,j) = kᵢ × vⱼ',
      },
      note: {
        fr: 'Faire remplir les quatre cases une par une avec la règle kᵢ × vⱼ avant de montrer le résultat. La ligne de zéros doit venir d’eux : c’est elle qui rend l’écriture « adressée ».',
        en: 'Have the four cells filled one by one with the kᵢ × vⱼ rule before showing the result. The row of zeros must come from them: it is what makes the write “addressed”.',
      },
    },
    4: {
      body: {
        fr: 'une couche, une tête, d = 128, BF16\n\n              cache KV (2·d·2 o/token)      état S (d×d×2 o)\n  1 000 t     500 Kio   ██                  32 Kio  ▏\n100 000 t     ≈ 49 Mio  ████████████        32 Kio  ▏  (inchangé)\n\nle cache paie chaque token ; S ne paie qu’une fois',
        en: 'one layer, one head, d = 128, BF16\n\n              KV cache (2·d·2 B/token)      state S (d×d×2 B)\n  1,000 t     500 KiB   ██                  32 KiB  ▏\n100,000 t     ≈ 49 MiB  ████████████        32 KiB  ▏  (unchanged)\n\nthe cache pays for every token; S pays once',
      },
      note: {
        fr: 'Faire refaire les deux multiplications à la calculatrice : 2×128×2×100 000 contre 128×128×2. Puis annoncer que la session 18 refera ce calcul à l’échelle d’un vrai modèle (32 couches, 8 têtes) — mêmes formules, facteurs en plus.',
        en: 'Have both multiplications redone on a calculator: 2×128×2×100,000 versus 128×128×2. Then announce that session 18 will redo this at real-model scale (32 layers, 8 heads) — same formulas, more factors.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Reprenez la trace en dimension 3 : k₁=[1;0;0], v₁=[2,3], k₂=[0;1;0], v₂=[5,1], puis une troisième écriture k₃=[0,7;0,7;0], v₃=[4,0].\n\n1. Donnez la nouvelle forme de S et justifiez-la.\n2. Prédisez quelle lecture (q=k₁ ou q=k₂) se dégrade, puis calculez les deux.\n3. Énoncez la règle générale : quand une écriture supplémentaire est-elle « gratuite » ?',
      en: 'Rerun the trace in dimension 3: k₁=[1;0;0], v₁=[2,3], k₂=[0;1;0], v₂=[5,1], then a third write k₃=[0.7;0.7;0], v₃=[4,0].\n\n1. Give the new shape of S and justify it.\n2. Predict which read (q=k₁ or q=k₂) degrades, then compute both.\n3. State the general rule: when is an extra write “free”?',
    },
    notes: {
      fr: 'Réponses : S devient 3×2 (d_k = 3, d_v = 2). Les DEUX lectures se dégradent — q=k₁ lit [4,8 ; 3] au lieu de [2,3] et q=k₂ lit [7,8 ; 1] au lieu de [5,1] : k₃ chevauche les deux adresses et y dépose 0,7 × [4,0] = [2,8 ; 0]. Règle : une écriture est gratuite si et seulement si sa clé est orthogonale à toutes les clés qu’on voudra encore relire. Idée fausse attendue : « seule la lecture la plus proche est touchée ». 10 minutes, binômes.',
      en: 'Answers: S becomes 3×2 (d_k = 3, d_v = 2). BOTH reads degrade — q=k₁ reads [4.8, 3] instead of [2,3] and q=k₂ reads [7.8, 1] instead of [5,1]: k₃ overlaps both addresses and deposits 0.7 × [4,0] = [2.8, 0] on each. Rule: an extra write is free if and only if its key is orthogonal to every key you still intend to read. Expected misconception: “only the nearest read is affected”. Ten minutes, pairs.',
    },
  },
};

assets['beginner-11'] = {
  "diagram": {
    "fr": "UN EXEMPLE                        LE MODÈLE\n entrée x = 2                      poids w = 0,4\n cible  y = 1\n      │                                 │\n      └────────────────┬────────────────┘\n                       ▼\n               ┌────────────────┐\n               │  prédiction    │   p = w × x = 0,8\n               └───────┬────────┘\n                       ▼\n               ┌────────────────┐\n               │  erreur        │   e = y − p = 0,2\n               └───────┬────────┘\n                       ▼\n               ┌────────────────┐\n               │  mise à jour   │   w ← w + 0,1 × e = 0,42\n               └───────┬────────┘\n                       │\n      ┌────────────────┘  répéter sur des millions d’exemples\n      ▼\n ENTRAÎNEMENT : w change   ‖   CONVERSATION : w est figé, seul le contexte varie",
    "en": "ONE EXAMPLE                       THE MODEL\n input  x = 2                      weight w = 0.4\n target y = 1\n      │                                 │\n      └────────────────┬────────────────┘\n                       ▼\n               ┌────────────────┐\n               │  prediction    │   p = w × x = 0.8\n               └───────┬────────┘\n                       ▼\n               ┌────────────────┐\n               │  error         │   e = y − p = 0.2\n               └───────┬────────┘\n                       ▼\n               ┌────────────────┐\n               │  update        │   w ← w + 0.1 × e = 0.42\n               └───────┬────────┘\n                       │\n      ┌────────────────┘  repeat over millions of examples\n      ▼\n TRAINING: w changes       ‖   CONVERSATION: w is frozen, only context varies"
  },
  "trace": {
    "fr": "Données : x = 2, cible y = 1. Départ : w = 0,4, taux = 0,1\n\npas 1  p = 0,4 × 2 = 0,8      e = 1 − 0,8 = 0,20\n       w = 0,4 + 0,1 × 0,20 = 0,42\npas 2  p = 0,42 × 2 = 0,84    e = 1 − 0,84 = 0,16   ✅ l’erreur a baissé\n       w = 0,42 + 0,1 × 0,16 = 0,436\npas 3  p = 0,872              e = 0,128             ✅ on converge vers w = 0,5\n\nMÊME EXEMPLE, TAUX = 3 (le pas est trop grand)\npas 1  w = 0,4 + 3 × 0,20 = 1,00   p = 2,00   e = 1 − 2,00 = −1,00\npas 2  w = 1,00 + 3 × (−1,00) = −2,00   p = −4,00   e = 5,00\n       ❌ l’erreur explose : le pas dépasse la bonne zone à chaque tour\n\nCONTRÔLE D’ÉCHELLE : toutes les grandeurs de cette maquette sont sans unité.\nLe pas 0,1 × 0,20 = 0,02 déplace w de 5 % de sa valeur (0,4 → 0,42),\nsoit 1 % de x, ou 2 % de la cible.",
    "en": "Data: x = 2, target y = 1. Start: w = 0.4, learning rate = 0.1\n\nstep 1  p = 0.4 × 2 = 0.8      e = 1 − 0.8 = 0.20\n        w = 0.4 + 0.1 × 0.20 = 0.42\nstep 2  p = 0.42 × 2 = 0.84    e = 1 − 0.84 = 0.16   ✅ error went down\n        w = 0.42 + 0.1 × 0.16 = 0.436\nstep 3  p = 0.872              e = 0.128             ✅ converging toward w = 0.5\n\nSAME EXAMPLE, RATE = 3 (step too large)\nstep 1  w = 0.4 + 3 × 0.20 = 1.00   p = 2.00   e = 1 − 2.00 = −1.00\nstep 2  w = 1.00 + 3 × (−1.00) = −2.00   p = −4.00   e = 5.00\n        ❌ error explodes: the step overshoots the good zone every round\n\nSCALE CHECK: every quantity in this toy model is dimensionless.\nThe step 0.1 × 0.20 = 0.02 moves w by 5% of its own value (0.4 → 0.42),\nwhich is 1% of x, or 2% of the target."
  },
  "table": {
    "title": {
      "fr": "Choisir le taux d’apprentissage sur cet exemple",
      "en": "Choosing the learning rate on this example"
    },
    "headers": {
      "fr": [
        "Taux",
        "w après un pas (départ 0,4)",
        "Ce que l’on observe"
      ],
      "en": [
        "Rate",
        "w after one step (from 0.4)",
        "What you observe"
      ]
    },
    "rows": {
      "fr": [
        [
          "0,001",
          "0,4002",
          "Progrès presque invisible : des milliers de pas nécessaires"
        ],
        [
          "0,1",
          "0,42",
          "Baisse régulière de l’erreur : régime sain"
        ],
        [
          "1,0",
          "0,60",
          "Saute au-delà de 0,5 puis revient : oscillation"
        ],
        [
          "3,0",
          "1,00",
          "Divergence : l’erreur grandit à chaque pas"
        ]
      ],
      "en": [
        [
          "0.001",
          "0.4002",
          "Progress nearly invisible: thousands of steps needed"
        ],
        [
          "0.1",
          "0.42",
          "Steady error decrease: healthy regime"
        ],
        [
          "1.0",
          "0.60",
          "Jumps past 0.5 then back: oscillation"
        ],
        [
          "3.0",
          "1.00",
          "Divergence: error grows at every step"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "La cible de « le ciel est… » est « bleu ». Proposez un deuxième exemple dont la cible serait différente, et dites ce que la comparaison des deux apprend au modèle qu’un seul exemple n’apprend pas.",
      "en": "The target for “the sky is…” is “blue”. Propose a second example with a different target, and say what comparing the two teaches the model that one example alone cannot."
    },
    {
      "fr": "Avec w = 0,4 et x = 2, la prédiction vaut 0,8. Quelle valeur de w donnerait exactement la cible 1, et comment la trouvez-vous sans faire tourner la boucle ?",
      "en": "With w = 0.4 and x = 2, the prediction is 0.8. Which value of w would give exactly the target 1, and how do you find it without running the loop?"
    },
    {
      "fr": "Ici e = 1 − 0,8 = 0,20. Que vaudrait e si la prédiction était 1,3 ? Donnez le signe et dites dans quel sens le poids doit alors bouger.",
      "en": "Here e = 1 − 0.8 = 0.20. What would e be if the prediction were 1.3? Give the sign and say which way the weight must then move."
    },
    {
      "fr": "Avec un taux de 0,1, w passe de 0,4 à 0,42. Refaites le calcul avec un taux de 3, puis la nouvelle prédiction. Le modèle s’est-il amélioré ou aggravé ?",
      "en": "With a rate of 0.1, w goes from 0.4 to 0.42. Redo the computation with a rate of 3, then the new prediction. Did the model get better or worse?"
    },
    {
      "fr": "Après convergence sur l’exemple A, w = 0,5. L’exemple B donne x = 1 et cible 0,7. Calculez prédiction et erreur avec ce poids « parfait » : que montre le résultat ?",
      "en": "After converging on example A, w = 0.5. Example B has x = 1 and target 0.7. Compute prediction and error with that “perfect” weight: what does the result show?"
    },
    {
      "fr": "Vous corrigez le modèle dans le chat et sa réponse suivante s’améliore. Le poids 0,42 a-t-il changé ? Si non, où vit la correction, et que se passe-t-il quand vous ouvrez une nouvelle conversation ?",
      "en": "You correct the model in chat and its next answer improves. Did the weight 0.42 change? If not, where does the correction live, and what happens when you open a new conversation?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Le modèle mémorise la bonne réponse quand on la lui donne. »",
        "en": "“The model memorizes the right answer once you give it the answer.”"
      },
      "repair": {
        "fr": "La cible n’est jamais stockée : elle sert uniquement à produire le nombre e = 0,20, qui déplace w de 0,4 à 0,42. Aucune trace de « bleu » n’entre dans le modèle — seul un réglage bouge.",
        "en": "The target is never stored: it only produces the number e = 0.20, which moves w from 0.4 to 0.42. No trace of “blue” enters the model — only a setting moves."
      }
    },
    {
      "claim": {
        "fr": "« Un pas plus grand fait apprendre plus vite. »",
        "en": "“A bigger step means faster learning.”"
      },
      "repair": {
        "fr": "La trace le contredit : avec un taux de 3, w saute à 1,00 puis à −2,00 et l’erreur passe de 0,20 à 5,00. La vitesse utile s’arrête là où le pas dépasse la cible.",
        "en": "The trace contradicts it: at rate 3, w jumps to 1.00 then −2.00 and the error goes from 0.20 to 5.00. Useful speed stops where the step overshoots the target."
      }
    }
  ],
  "notes": [
    {
      "fr": "Faire écrire au tableau, côte à côte, « ce que je donne » et « ce que j’attends » pour trois exemples proposés par la salle. Ne pas commenter la qualité : l’objectif est qu’ils voient que la cible est une donnée, pas une instruction.",
      "en": "Have the room write “what I give” and “what I expect” side by side for three of their own examples. Do not judge quality: the point is that they see the target as data, not an instruction."
    },
    {
      "fr": "Faire calculer 0,4 × 2 avant d’annoncer le résultat, puis demander à main levée si 0,8 est « faux ». Récolter les hésitations : elles montrent qu’une prédiction imparfaite n’est pas une panne.",
      "en": "Have them compute 0.4 × 2 before revealing the result, then ask by show of hands whether 0.8 is “wrong”. Harvest the hesitation: it shows an imperfect prediction is not a failure."
    },
    {
      "fr": "Demander le signe de l’erreur avant sa valeur. Faire tester une prédiction supérieure à la cible (1,3) pour que le signe négatif apparaisse en salle plutôt que dans la diapositive.",
      "en": "Ask for the sign of the error before its value. Have them test a prediction above the target (1.3) so the negative sign emerges in the room rather than on the slide."
    },
    {
      "fr": "Faire jouer la mise à jour trois fois à la main avec un taux de 0,1, puis relancer avec 3. Le contraste 0,42 / 1,00 doit être vécu au tableau ; ne pas donner la conclusion à l’avance.",
      "en": "Have them run the update by hand three times at rate 0.1, then rerun at 3. The 0.42 / 1.00 contrast must be lived on the board; do not hand them the conclusion."
    },
    {
      "fr": "Demander combien de pas il faudrait pour atteindre w = 0,5 avec un taux de 0,001. Laisser l’ordre de grandeur les surprendre : c’est la meilleure introduction à l’échelle des corpus de pré-formation.",
      "en": "Ask how many steps it would take to reach w = 0.5 at rate 0.001. Let the order of magnitude surprise them: it is the best entry point to pre-training corpus scale."
    },
    {
      "fr": "Faire l’expérience en direct : corriger l’assistant dans un chat, puis rouvrir une conversation vierge et reposer la même question. La rechute observée règle le débat mieux qu’une explication.",
      "en": "Run it live: correct the assistant in a chat, then open a fresh conversation and ask the same question. The observed relapse settles the debate better than any explanation."
    }
  ],
  problemNotes: [
    {
      fr: 'Lancer : « écrivez la règle qui complète n’importe quelle phrase française ». 60 secondes suffisent pour faire sentir l’impasse du catalogue ; garder une règle proposée pour la comparer au couple (x ; y) du beat suivant. Noter la prédiction initiale de la salle pour le ticket de sortie.',
      en: 'Open with: “write the rule that completes any English sentence”. Sixty seconds is enough to make the rule-catalogue dead end felt; keep one proposed rule to compare with the (x, y) pair on the next beat. Record the room’s opening prediction for the exit ticket.',
    },
    {
      fr: 'Question éclair : « que répond un modèle qui ne sait rien ? ». Réponse visée : n’importe quoi — mais un nombre. Beaucoup répondront « rien » : montrer qu’une sortie nulle est encore une sortie, et qu’on ne peut corriger que du chiffré. 2 minutes maximum.',
      en: 'Flash question: “what does a model that knows nothing answer?”. Target answer: anything — but a number. Many will say “nothing”: show that a zero output is still an output, and that only numbers can be corrected. Two minutes at most.',
    },
    {
      fr: 'Faire voter à main levée : 0,8 est-il « trop haut » ou « trop bas » ? Le vote force chacun à chercher la cible avant la formule. Garder le décompte au tableau : les erreurs de signe votées ici reviennent au beat de la mise à jour.',
      en: 'Take a show-of-hands vote: is 0.8 “too high” or “too low”? Voting forces everyone to locate the target before the formula. Keep the tally on the board: the sign errors voted here resurface on the update beat.',
    },
    {
      fr: 'Demander une proposition chiffrée : « vous bougez w de combien ? ». Recueillir trois valeurs typiques (0,1 ; 0,5 ; « directement à la valeur parfaite ») et les afficher sans commenter — la table des taux les départagera dans deux slides.',
      en: 'Ask for a number: “how far would you move w?”. Collect three typical values (0.1, 0.5, “straight to the perfect value”) and post them without comment — the rate table two slides ahead will settle the debate.',
    },
    {
      fr: 'Poser le piège avant la solution : « le modèle est parfait sur A ; que va-t-il faire sur B ? ». Laisser la salle prédire « il sera bon aussi » — c’est exactement l’idée fausse que ce beat démonte. Recueillir deux prédictions écrites.',
      en: 'Set the trap before the answer: “the model is perfect on A; what will it do on B?”. Let the room predict “it will be good there too” — that is precisely the misconception this beat dismantles. Collect two written predictions.',
    },
    {
      fr: 'Sonder l’expérience vécue : qui a déjà « corrigé » un assistant en chat ? Faire raconter la rechute dans une conversation neuve avant toute explication : l’anecdote vécue rend la distinction mémorable. Garder l’anecdote pour la démo en direct du beat suivant.',
      en: 'Poll lived experience: who has “corrected” an assistant in chat? Have someone recount the relapse in a fresh conversation before any explanation: the lived anecdote makes the distinction stick. Keep it for the live demo on the next beat.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse visée : un exemple dont la cible diffère, p. ex. « le gazon est… → vert ». Comparer les deux apprend que la sortie dépend de l’entrée, pas d’un mot favori global. Erreur fréquente : changer la phrase mais garder « bleu », ce qui n’oppose rien. 2 minutes en binôme, une réponse fausse réparée au tableau.',
      en: 'Target answer: an example whose target differs, e.g. “the grass is… → green”. Comparing the two teaches that the output depends on the input, not on one globally favorite word. Frequent miss: changing the sentence but keeping “blue”, which contrasts nothing. Two minutes in pairs, one wrong answer repaired on the board.',
    },
    {
      fr: 'Réponse : w = 0,5, en résolvant 1 = w × 2. Erreur fréquente : 0,4 + 0,2 = 0,6 — ajouter l’erreur au poids sans passer par le taux ni par x. Conclure : ici on sait résoudre ; avec des millions de poids on ne sait plus, et c’est précisément pour cela que la boucle existe.',
      en: 'Answer: w = 0.5, by solving 1 = w × 2. Frequent miss: 0.4 + 0.2 = 0.6 — adding the error to the weight without the rate or x. Close with: here we can solve directly; with millions of weights we cannot, and that is exactly why the loop exists.',
    },
    {
      fr: 'Réponse : e = 1 − 1,3 = −0,30 ; w doit descendre. Erreur fréquente : annoncer +0,30 en inversant cible − prédiction, donc pousser w vers le haut. Faire vérifier le signe sur la droite du support visuel avant de corriger quiconque.',
      en: 'Answer: e = 1 − 1.3 = −0.30; w must go down. Frequent miss: announcing +0.30 by flipping target − prediction, which would push w up. Have them verify the sign on the visual-support number line before correcting anyone.',
    },
    {
      fr: 'Réponse : w = 0,4 + 3 × 0,20 = 1,00, puis p = 2,00 et e = −1,00 : le modèle s’est aggravé. Erreur attendue : « plus grand = plus rapide ». Renvoyer à la table des taux : la ligne 3,0 diverge et la ligne 1,0 oscille déjà. 3 minutes, calcul individuel puis comparaison.',
      en: 'Answer: w = 0.4 + 3 × 0.20 = 1.00, then p = 2.00 and e = −1.00: the model got worse. Expected wrong answer: “bigger = faster”. Point back to the rate table: the 3.0 row diverges and the 1.0 row already oscillates. Three minutes, individual computation then comparison.',
    },
    {
      fr: 'Réponse : p = 0,5 × 1 = 0,5 et e = 0,7 − 0,5 = +0,20 — le poids parfait sur A se trompe de 0,20 sur B ; aucun w unique n’annule les deux erreurs, d’où le compromis w ≈ 0,54. Erreur attendue : « il suffit de continuer la boucle sur A ». Rappel : ce compromis devient la perte moyenne d’un lot en session intermédiaire 11.',
      en: 'Answer: p = 0.5 × 1 = 0.5 and e = 0.7 − 0.5 = +0.20 — the weight that is perfect on A is off by 0.20 on B; no single w cancels both errors, hence the compromise w ≈ 0.54. Expected wrong answer: “just keep looping on A”. Callback: this compromise becomes the batch-average loss in intermediate session 11.',
    },
    {
      fr: 'Réponse : non, w = 0,42 n’a pas bougé ; la correction vit dans la fenêtre de contexte et disparaît avec elle. Erreur fréquente : « il a appris de moi ». Si le matériel le permet, faire la démonstration en direct — chat corrigé, puis conversation neuve — avant de donner la réponse.',
      en: 'Answer: no, w = 0.42 did not move; the correction lives in the context window and vanishes with it. Frequent miss: “it learned from me”. If the room’s hardware allows, run the live demo — corrected chat, then fresh conversation — before giving the answer.',
    },
  ],
  conceptVisuals: {
    2: {
      body: {
        fr: 'axe des prédictions\n0 ─────────── 0,8 ───────────── 1 ───────────── 1,3 ─────▶\n               p              cible              p′\n\ne = 1 − 0,8 = +0,20   → w doit monter\ne = 1 − 1,3 = −0,30   → w doit descendre\n\nrègle : le signe de e pointe toujours vers la cible',
        en: 'prediction axis\n0 ─────────── 0.8 ───────────── 1 ───────────── 1.3 ─────▶\n               p              target             p′\n\ne = 1 − 0.8 = +0.20   → w must go up\ne = 1 − 1.3 = −0.30   → w must go down\n\nrule: the sign of e always points toward the target',
      },
      note: {
        fr: 'Faire placer une troisième prédiction (p. ex. 0,95) sur la droite et donner son erreur sans calcul écrit. La droite sert ensuite de juge de paix pour toutes les erreurs de signe de la séance.',
        en: 'Have them place a third prediction (e.g. 0.95) on the line and state its error without written computation. The line then serves as the referee for every sign error in the session.',
      },
    },
    4: {
      body: {
        fr: 'exemple A (x = 2, y = 1)    voudrait w = 0,5\nexemple B (x = 1, y = 0,7)  voudrait w = 0,7\n\n     tir de A                       tir de B\n w = 0,5 ◀─────────  w ≈ 0,54  ─────────▶ w = 0,7\n                       │\n        erreur A ≈ 0,08   erreur B ≈ 0,16\n\n aucune erreur nulle — mais les deux restent petites',
        en: 'example A (x = 2, y = 1)    wants w = 0.5\nexample B (x = 1, y = 0.7)  wants w = 0.7\n\n     pull of A                      pull of B\n w = 0.5 ◀─────────  w ≈ 0.54  ─────────▶ w = 0.7\n                       │\n         error A ≈ 0.08   error B ≈ 0.16\n\n neither error is zero — but both stay small',
      },
      note: {
        fr: 'Vérifier au tableau : avec w = 0,54, A prédit 1,08 (écart 0,08) et B prédit 0,54 (écart 0,16). Demander pourquoi le compromis est plus près de 0,5 que de 0,7 — A pèse plus car son x est plus grand.',
        en: 'Verify on the board: with w = 0.54, A predicts 1.08 (gap 0.08) and B predicts 0.54 (gap 0.16). Ask why the compromise sits closer to 0.5 than 0.7 — A pulls harder because its x is larger.',
      },
    },
    5: {
      body: {
        fr: 'ENTRAÎNEMENT (l’usine)            CONVERSATION (le guichet)\n┌──────────────────────┐          ┌──────────────────────┐\n│ exemples en masse    │          │ votre message        │\n│ w bouge : 0,4 → 0,42 │          │ w figé : 0,42        │\n│ coût : GPU, semaines │          │ le contexte varie    │\n└──────────────────────┘          └──────────────────────┘\n\n la correction du chat vit à droite : elle disparaît avec\n la fenêtre ; la gravure de gauche, elle, reste',
        en: 'TRAINING (the factory)            CONVERSATION (the counter)\n┌──────────────────────┐          ┌──────────────────────┐\n│ examples in bulk     │          │ your message         │\n│ w moves: 0.4 → 0.42  │          │ w frozen: 0.42       │\n│ cost: GPUs, weeks    │          │ context varies       │\n└──────────────────────┘          └──────────────────────┘\n\n the chat correction lives on the right: it vanishes with\n the window; the engraving on the left is what persists',
      },
      note: {
        fr: 'Faire classer trois événements — « le modèle répond », « le modèle est ré-entraîné », « vous corrigez dans le chat » — dans la bonne colonne. Le troisième est le piège : il va à droite, pas à gauche.',
        en: 'Have them sort three events — “the model answers”, “the model is retrained”, “you correct it in chat” — into the right column. The third is the trap: it belongs on the right, not the left.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Reprenez la boucle avec l’exemple B (x = 1 ; cible 0,7) en partant de w = 0,42.\n\n1. Prédisez le signe de e avant tout calcul.\n2. Faites deux pas à taux 0,1 et notez w après chacun.\n3. Décidez : quel taux garderiez-vous pour apprendre A et B ensemble, et quelle observation vous ferait revenir en arrière ?',
      en: 'Rerun the loop on example B (x = 1, target 0.7) starting from w = 0.42.\n\n1. Predict the sign of e before any computation.\n2. Take two steps at rate 0.1 and record w after each.\n3. Decide: which rate would you keep to learn A and B together, and which observation would make you roll back?',
    },
    notes: {
      fr: 'Réponses : e = +0,28 ; w passe à 0,448 puis 0,4732. Idée fausse attendue : « le modèle va atteindre 0,5 ET 0,7 » — faire constater que chaque pas sur B dégrade A (rappel du compromis w ≈ 0,54). Seuil de retour arrière raisonnable : l’erreur sur A dépasse 0,2. 8 à 10 minutes en binôme, calculatrice autorisée.',
      en: 'Answers: e = +0.28; w moves to 0.448 then 0.4732. Expected misconception: “the model will reach both 0.5 AND 0.7” — have them observe that every step on B degrades A (callback to the compromise w ≈ 0.54). A reasonable rollback threshold: error on A exceeding 0.2. Eight to ten minutes in pairs, calculators allowed.',
    },
  },
};

assets['intermediate-11'] = {
  "diagram": {
    "fr": "TEXTE BRUT  « Maya lit un livre »\n      │\n      ▼\n┌─────────────────┐  doublons, secrets, spam, licence, provenance\n│  filtrage       │\n└────────┬────────┘\n         ▼\n┌─────────────────┐  → [7412, 611, 145, 2380, 91]   5 tokens / 4 mots\n│  tokenisation   │\n└────────┬────────┘\n         ▼\n┌─────────────────┐  entrée [7412,  611, 145, 2380]\n│  décalage de 1  │  cible  [ 611,  145, 2380,  91]\n└────────┬────────┘\n         ▼\n┌─────────────────┐  B = 2, T = 9 (max du lot), padding + masque\n│  formation lot  │\n└────────┬────────┘\n         ▼\n logits (B,T,V) → softmax → perte = −log p(cible) → gradients → mise à jour\n         │\n         ▼\n MODÈLE DE BASE ──▶ instruction tuning ──▶ alignement   │  éval. SÉPARÉE",
    "en": "RAW TEXT  “Maya reads a book”\n      │\n      ▼\n┌─────────────────┐  duplicates, secrets, spam, licence, provenance\n│  filtering      │\n└────────┬────────┘\n         ▼\n┌─────────────────┐  → [7412, 611, 145, 2380, 91]   5 tokens / 4 words\n│  tokenization   │\n└────────┬────────┘\n         ▼\n┌─────────────────┐  input  [7412,  611, 145, 2380]\n│  shift by one   │  target [ 611,  145, 2380,  91]\n└────────┬────────┘\n         ▼\n┌─────────────────┐  B = 2, T = 9 (batch max), padding + mask\n│  batching       │\n└────────┬────────┘\n         ▼\n logits (B,T,V) → softmax → loss = −log p(target) → gradients → update\n         │\n         ▼\n BASE MODEL ──▶ instruction tuning ──▶ alignment      │  SEPARATE eval"
  },
  "trace": {
    "fr": "« Maya lit un livre » → 5 tokens : [Maya][ lit][ un][ liv][re] = [7412,611,145,2380,91]\n\nentrée  = [7412,  611,  145, 2380]     (4 positions)\ncible   = [ 611,  145, 2380,   91]     (décalage gauche de 1)\n\nposition 3 : le modèle doit prédire le token 2380 (« liv »)\n  p(2380) = 0,25  →  perte = −log(0,25) = 1,386   ✅ finie, exploitable\n  si p(2380) = 0,50  →  perte = 0,693             ✅ deux fois moins pénalisée\n  si p(2380) = 0,01  →  perte = 4,605             ❌ le modèle est très surpris\n\nLOT : séquence A = 4 positions (nos 5 tokens décalés), séquence B = 9 positions\n      → T = 9, 5 positions padées\n  perte moyenne SANS masque = somme / 18 positions   ❌ dilue avec du vide\n  perte moyenne AVEC masque = somme / 13 positions   ✅ seules les cibles réelles\n\nCONTRÔLE DE FORME : entrée (B=2, T=9) → logits (2, 9, V) → cibles (2, 9).\nUn décalage de 2 laisserait la dernière position sans cible : (2, 8) ≠ (2, 9) → refus.",
    "en": "“Maya reads a book” → 5 tokens: [Maya][ reads][ a][ bo][ok] = [7412,611,145,2380,91]\n\ninput   = [7412,  611,  145, 2380]     (4 positions)\ntarget  = [ 611,  145, 2380,   91]     (shifted left by 1)\n\nposition 3: the model must predict token 2380 (“bo”)\n  p(2380) = 0.25  →  loss = −log(0.25) = 1.386   ✅ finite, usable\n  if p(2380) = 0.50  →  loss = 0.693             ✅ half the penalty\n  if p(2380) = 0.01  →  loss = 4.605             ❌ the model is very surprised\n\nBATCH: sequence A = 4 positions (our 5 tokens, shifted), sequence B = 9 positions\n       → T = 9, 5 padded positions\n  mean loss WITHOUT mask = sum / 18 positions    ❌ diluted by emptiness\n  mean loss WITH mask    = sum / 13 positions    ✅ only real targets\n\nSHAPE CHECK: input (B=2, T=9) → logits (2, 9, V) → targets (2, 9).\nA shift of 2 would leave the last position targetless: (2, 8) ≠ (2, 9) → rejected."
  },
  "table": {
    "title": {
      "fr": "Où une décision de pipeline se paie plus tard",
      "en": "Where a pipeline decision gets paid for later"
    },
    "headers": {
      "fr": [
        "Étape",
        "Décision de conception",
        "Ce qui casse si on la rate"
      ],
      "en": [
        "Stage",
        "Design decision",
        "What breaks if you miss it"
      ]
    },
    "rows": {
      "fr": [
        [
          "Filtrage",
          "Déduplication + provenance",
          "Un document répété 3 000 fois est appris par cœur et fuit"
        ],
        [
          "Tokenisation",
          "Vocabulaire et frontières",
          "« livre » coupé en 2 tokens : coût et perte recalés sans prévenir"
        ],
        [
          "Lots",
          "Longueur T, padding, masque",
          "Le padding entre dans la perte moyenne et fausse la courbe"
        ],
        [
          "Évaluation",
          "Jeu strictement séparé",
          "Contamination : le score mesure la mémoire, pas la capacité"
        ]
      ],
      "en": [
        [
          "Filtering",
          "Deduplication + provenance",
          "A document repeated 3,000 times is memorized and leaks"
        ],
        [
          "Tokenization",
          "Vocabulary and boundaries",
          "“book” split into 2 tokens: cost and loss shift silently"
        ],
        [
          "Batching",
          "Length T, padding, mask",
          "Padding enters the mean loss and distorts the curve"
        ],
        [
          "Evaluation",
          "Strictly separate set",
          "Contamination: the score measures memory, not capability"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "Le même article apparaît 3 000 fois dans le corpus brut. Décrivez l’effet sur les paramètres, puis dites pourquoi le retirer au filtrage coûte moins cher que le corriger après l’entraînement.",
      "en": "The same article appears 3,000 times in the raw corpus. Describe the effect on parameters, then say why removing it at filtering costs less than fixing it after training."
    },
    {
      "fr": "« Maya lit un livre » donne 5 tokens pour 4 mots. Identifiez le mot qui a été coupé et expliquez pourquoi un compte de tokens supérieur au compte de mots change directement le coût du lot.",
      "en": "“Maya reads a book” yields 5 tokens for 4 words. Identify the word that got split and explain why a token count above the word count directly changes batch cost."
    },
    {
      "fr": "Pour [A,B,C,D], écrivez entrée et cible avec la règle « décalage gauche de 1 ». Puis appliquez un décalage de 2 : quelle position perd sa cible, et pourquoi la vérification de forme échoue-t-elle ?",
      "en": "For [A,B,C,D], write input and target using the shift-left-by-one rule. Then apply a shift of 2: which position loses its target, and why does the shape check fail?"
    },
    {
      "fr": "Un lot contient une séquence de 4 positions et une de 9. Donnez T, le nombre de positions padées, et dites ce que devient la perte moyenne si le masque n’exclut pas ces positions.",
      "en": "A batch holds one 4-position and one 9-position sequence. Give T, the number of padded positions, and say what happens to the mean loss if the mask does not exclude them."
    },
    {
      "fr": "p(cible) = 0,25 donne une perte de 1,386. Recalculez pour 0,50 puis pour 0,01, et dites de combien la pénalité augmente entre 0,25 et 0,01.",
      "en": "p(target) = 0.25 gives loss 1.386. Recompute for 0.50 and 0.01, and state how much the penalty grows between 0.25 and 0.01."
    },
    {
      "fr": "Une question de votre jeu d’évaluation figure aussi dans le corpus de pré-formation. Quel score devient ininterprétable, et à quelle étape du schéma la contamination aurait-elle dû être bloquée ?",
      "en": "A question from your evaluation set also appears in the pre-training corpus. Which score becomes uninterpretable, and at which stage of the diagram should the contamination have been blocked?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Plus de données, c’est toujours mieux : on filtrera à la fin. »",
        "en": "“More data is always better; we will filter at the end.”"
      },
      "repair": {
        "fr": "Le filtrage est en tête du schéma pour une raison : une fois les 3 000 copies apprises, elles sont réparties dans tous les paramètres. Aucune étape ultérieure ne les retire — le post-entraînement ne fait que masquer le comportement.",
        "en": "Filtering sits at the head of the diagram for a reason: once the 3,000 copies are learned they are spread across every parameter. No later stage removes them — post-training only masks the behavior."
      }
    },
    {
      "claim": {
        "fr": "« Une perte moyenne qui baisse prouve que le modèle progresse. »",
        "en": "“A falling mean loss proves the model is improving.”"
      },
      "repair": {
        "fr": "Pas si le padding est compté : diviser par 18 au lieu de 13 fait baisser la moyenne sans qu’aucune prédiction ne s’améliore. Toujours vérifier le dénominateur avant de lire la courbe.",
        "en": "Not if padding is counted: dividing by 18 instead of 13 lowers the mean without a single prediction improving. Always check the denominator before reading the curve."
      }
    }
  ],
  "notes": [
    {
      "fr": "Ouvrir avec un échantillon réel non filtré projeté à l’écran (spam, doublon, clé d’API visible). Laisser la salle proposer les règles de rejet avant de nommer « déduplication » et « provenance ».",
      "en": "Open with a real unfiltered sample on screen (spam, duplicate, a visible API key). Let the room propose rejection rules before you name “deduplication” and “provenance”."
    },
    {
      "fr": "Faire tokeniser la phrase en direct dans un tokenizer en ligne et faire compter les tokens à voix haute. Le désaccord 5 tokens / 4 mots doit venir de leur écran, pas de la diapositive.",
      "en": "Tokenize the sentence live in an online tokenizer and have them count aloud. The 5-tokens/4-words mismatch must come from their screen, not the slide."
    },
    {
      "fr": "Distribuer quatre cartons [A][B][C][D] et faire physiquement glisser la rangée cible d’un cran. Demander ensuite ce qui tombe du bord : c’est ce qui explique la position perdue.",
      "en": "Hand out four cards [A][B][C][D] and physically slide the target row by one. Then ask what falls off the edge: that is what explains the lost position."
    },
    {
      "fr": "Faire dessiner le lot 4+9 sur papier quadrillé, cases padées hachurées. Compter ensemble 18 puis 13 cases : le masque devient une évidence visuelle et non une règle à retenir.",
      "en": "Have them draw the 4+9 batch on grid paper with padded cells hatched. Count 18 then 13 cells together: the mask becomes visually obvious rather than a rule to memorize."
    },
    {
      "fr": "Faire tracer −log(p) à la main pour p = 0,5 / 0,25 / 0,01. La pente qui s’envole près de zéro explique à elle seule pourquoi les erreurs confiantes coûtent si cher.",
      "en": "Have them sketch −log(p) by hand for p = 0.5 / 0.25 / 0.01. The slope blowing up near zero alone explains why confident errors are so costly."
    },
    {
      "fr": "Poser la question du benchmark contaminé comme un cas d’arbitrage, pas comme une définition : « votre modèle passe de 61 à 89 % — quelle vérification faites-vous en premier ? » Laisser le débat courir.",
      "en": "Pose the contaminated benchmark as a judgment call, not a definition: “your model jumps from 61 to 89% — what do you check first?” Let the debate run."
    }
  ],
  problemNotes: [
    {
      fr: 'Projeter l’échantillon brut 60 secondes en silence avant toute consigne, puis demander : « qu’est-ce qui vous inquiète ici ? ». Attendu : spam et doublons ; la clé d’API passe souvent inaperçue — la pointer en dernier, c’est le vrai danger.',
      en: 'Project the raw sample for sixty silent seconds before any instruction, then ask: “what worries you here?”. Expected: spam and duplicates; the API key usually goes unnoticed — point it out last, it is the real danger.',
    },
    {
      fr: 'Écrire au tableau « le modèle lit des lettres ? des mots ? » et faire voter. La majorité vote « mots » — parfait : le beat suivant montre que la vraie réponse est « ni l’un ni l’autre ».',
      en: 'Write “does the model read letters? words?” on the board and take a vote. The majority votes “words” — perfect: the next beat shows the real answer is “neither”.',
    },
    {
      fr: 'Demander : « qui a étiqueté le web ? ». Laisser le silence durer, puis faire émerger que le texte s’étiquette lui-même par décalage. C’est le déclic central de la session — y consacrer trois pleines minutes.',
      en: 'Ask: “who labeled the web?”. Let the silence stretch, then draw out that text labels itself by shifting. This is the session’s central click — give it three full minutes.',
    },
    {
      fr: 'Faire estimer : « deux séquences, 4 et 9 positions — combien de cases GPU ? ». Les réponses 13 et 18 coexistent toujours ; garder les deux au tableau, le beat tranche entre elles.',
      en: 'Ask for an estimate: “two sequences, 4 and 9 positions — how many GPU cells?”. The answers 13 and 18 always coexist; keep both on the board, the beat decides between them.',
    },
    {
      fr: 'Question d’accroche : « le modèle met 1 % sur la bonne réponse — amende légère ou lourde ? ». Faire justifier la réponse avant de montrer la courbe en −log ; les intuitions linéaires vont se faire surprendre.',
      en: 'Hook question: “the model puts 1% on the right answer — light fine or heavy fine?”. Have them justify before showing the −log curve; linear intuitions are about to be surprised.',
    },
    {
      fr: 'Annoncer un faux triomphe : « notre modèle passe de 61 à 89 % ! ». Laisser la fête retomber quand quelqu’un demande d’où viennent les questions du test — si personne ne le demande, c’est le vrai diagnostic de la salle.',
      en: 'Announce a fake triumph: “our model jumps from 61 to 89%!”. Let the celebration deflate when someone asks where the test questions came from — if nobody asks, that is the room’s real diagnostic.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : les 3 000 copies tirent les poids vers la restitution par cœur et peuvent fuiter à l’inférence ; au filtrage, le retrait coûte une comparaison d’empreintes, après l’entraînement il faudrait ré-entraîner. Erreur attendue : « le modèle fera la moyenne tout seul ». Renvoyer à l’erreur fréquente 1.',
      en: 'Answer: the 3,000 copies pull the weights toward verbatim recall and can leak at inference; at filtering, removal costs one fingerprint comparison, after training it would cost a retraining run. Expected wrong answer: “the model will average it out by itself”. Point back to common error 1.',
    },
    {
      fr: 'Réponse : « livre » → [ liv][re]. Le coût — mémoire, calcul, facturation — se compte en tokens : +25 % sur cette phrase. Erreur attendue : désigner « Maya » parce qu’un prénom « semble rare » ; faire vérifier dans la trace, Maya tient en un token.',
      en: 'Answer: “book” → [ bo][ok]. Cost — memory, compute, billing — is counted in tokens: +25% on this sentence. Expected wrong answer: picking “Maya” because a name “seems rare”; have them check the trace, Maya fits in one token.',
    },
    {
      fr: 'Réponse : entrée [A,B,C], cible [B,C,D] ; avec un décalage de 2, D n’a plus de cible et les formes (2,8) ≠ (2,9) font refuser le lot. Erreur attendue : « on remplit la cible avec du PAD » — montrer qu’un PAD-cible entrerait dans la perte et la fausserait.',
      en: 'Answer: input [A,B,C], target [B,C,D]; with a shift of 2, D loses its target and shapes (2,8) ≠ (2,9) reject the batch. Expected wrong answer: “fill the target with PAD” — show that a PAD target would enter the loss and corrupt it.',
    },
    {
      fr: 'Réponse : T = 9 et 5 positions padées ; sans masque, la moyenne se divise par 18 et baisse artificiellement — c’est l’erreur fréquente 2. Erreur attendue : T = 13, en additionnant les longueurs au lieu de prendre le maximum.',
      en: 'Answer: T = 9 and 5 padded positions; without the mask the mean divides by 18 and drops artificially — that is common error 2. Expected wrong answer: T = 13, adding the lengths instead of taking the maximum.',
    },
    {
      fr: 'Réponse : 0,693 pour p = 0,50 et 4,605 pour p = 0,01 ; de 0,25 à 0,01 la pénalité monte de 1,386 à 4,605, soit +3,22. Erreur attendue : raisonner linéairement (« ×25 de probabilité en moins = ×25 de perte ») — la courbe est logarithmique.',
      en: 'Answer: 0.693 for p = 0.50 and 4.605 for p = 0.01; from 0.25 to 0.01 the penalty climbs from 1.386 to 4.605, i.e. +3.22. Expected wrong answer: linear reasoning (“25× less probability = 25× more loss”) — the curve is logarithmic.',
    },
    {
      fr: 'Réponse : le score du benchmark mesure désormais la mémoire, pas la capacité ; le blocage appartient au filtrage — empreintes croisées corpus/évaluation — tout en haut du schéma. Erreur attendue : « on retire la question après coup » ; le reste du jeu demeure suspect.',
      en: 'Answer: the benchmark score now measures memory, not capability; the block belongs at filtering — cross-fingerprinting corpus against evaluation — at the very top of the diagram. Expected wrong answer: “remove the question afterwards”; the rest of the set stays suspect.',
    },
  ],
  conceptVisuals: {
    0: {
      body: {
        fr: 'corpus brut : 100 000 documents      (proportions illustratives)\n   │  déduplication       − 24 000   (le même article ×3 000…)\n   ▼\n 76 000\n   │  secrets, licences   −  1 500\n   ▼\n 74 500\n   │  qualité, spam       − 14 500\n   ▼\ncorpus d’entraînement : 60 000 documents\n\nun document retiré ici = zéro gradient dépensé dessus',
        en: 'raw corpus: 100,000 documents        (illustrative proportions)\n   │  deduplication       − 24,000   (the same article ×3,000…)\n   ▼\n 76,000\n   │  secrets, licensing  −  1,500\n   ▼\n 74,500\n   │  quality, spam       − 14,500\n   ▼\ntraining corpus: 60,000 documents\n\na document removed here = zero gradients ever spent on it',
      },
      note: {
        fr: 'Faire estimer la part rejetée avant de dévoiler les nombres — la salle sous-estime presque toujours. Préciser que les proportions sont illustratives ; l’ordre des étages, lui, est réel : on retire le moins cher à détecter d’abord.',
        en: 'Have the room estimate the rejected share before revealing the numbers — it is almost always underestimated. State that proportions are illustrative; the stage order is real: cheapest-to-detect is removed first.',
      },
    },
    3: {
      body: {
        fr: 'T = 9 (longueur max du lot)\n\nséq. A   [7412][ 611][ 145][2380][ PAD][ PAD][ PAD][ PAD][ PAD]\nséq. B   [ ...][ ...][ ...][ ...][ ...][ ...][ ...][ ...][ ...]\nmasque A [   1][   1][   1][   1][   0][   0][   0][   0][   0]\n\npositions réelles = 4 + 9 = 13     cases du rectangle = 18\nperte moyenne = somme des pertes ÷ 13   (jamais ÷ 18)',
        en: 'T = 9 (batch max length)\n\nseq. A   [7412][ 611][ 145][2380][ PAD][ PAD][ PAD][ PAD][ PAD]\nseq. B   [ ...][ ...][ ...][ ...][ ...][ ...][ ...][ ...][ ...]\nmask A   [   1][   1][   1][   1][   0][   0][   0][   0][   0]\n\nreal positions = 4 + 9 = 13        rectangle cells = 18\nmean loss = sum of losses ÷ 13     (never ÷ 18)',
      },
      note: {
        fr: 'Faire surligner les cinq cases PAD et écrire « 0 » dessus à la main. Demander ensuite : « que vaut la moyenne si on divise quand même par 18 ? » — plus basse, sans aucun progrès. Le masque devient une évidence.',
        en: 'Have them highlight the five PAD cells and hand-write “0” on each. Then ask: “what does the mean become if we still divide by 18?” — lower, with zero progress. The mask becomes self-evident.',
      },
    },
    4: {
      body: {
        fr: 'perte = −log p(cible)\n\n4,6 ┤ ●  p = 0,01   « sûr et faux » coûte très cher\n    │\n    │\n1,4 ┤          ●  p = 0,25\n0,7 ┤               ●  p = 0,50\n0,0 ┤─────────────────────────● p = 1,00\n    └─────────────────────────────▶ p(cible)',
        en: 'loss = −log p(target)\n\n4.6 ┤ ●  p = 0.01   “confident and wrong” is very expensive\n    │\n    │\n1.4 ┤          ●  p = 0.25\n0.7 ┤               ●  p = 0.50\n0.0 ┤─────────────────────────● p = 1.00\n    └─────────────────────────────▶ p(target)',
      },
      note: {
        fr: 'Faire lire la courbe de droite à gauche : « pour diviser la perte par deux, il faut passer de 0,25 à 0,50 — mais de 0,01 à 0,25, on gagne 3,2 ». Les premiers pas d’un modèle rapportent énormément ; les derniers points de perte sont les plus chers.',
        en: 'Read the curve right to left: “halving the loss means going from 0.25 to 0.50 — but from 0.01 to 0.25 you gain 3.2”. A model’s first steps pay off enormously; the last points of loss are the most expensive.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Votre équipe reçoit 10 000 documents d’un nouveau domaine : des notices médicales.\n\n1. Choisissez UNE étape du schéma à durcir en premier et justifiez par un risque concret.\n2. Le tokenizer actuel coupe « paracétamol » en 4 tokens : chiffrez l’effet sur le coût d’une notice de 200 mots.\n3. Donnez le test qui vous ferait revenir en arrière avant d’entraîner.',
      en: 'Your team receives 10,000 documents from a new domain: medication leaflets.\n\n1. Pick ONE pipeline stage to harden first and justify it with a concrete risk.\n2. The current tokenizer splits “paracetamol” into 4 tokens: quantify the effect on the cost of a 200-word leaflet.\n3. State the test that would make you roll back before training.',
    },
    notes: {
      fr: 'Attendus : (1) filtrage — données personnelles et secret médical, le retrait tardif est impossible ; (2) 200 mots dépassent largement 250 tokens si le jargon se fragmente : +25 à +100 % selon la densité — accepter tout chiffrage argumenté ; (3) un rappel mesurable : taux de duplication, fuite d’identifiants, couverture du vocabulaire sur un échantillon. Idée fausse à récolter : « on durcit l’évaluation d’abord » — sans corpus propre, l’évaluation mesure du bruit. 10 minutes, groupes de trois.',
      en: 'Expected: (1) filtering — personal data and medical confidentiality, late removal is impossible; (2) 200 words far exceed 250 tokens once jargon fragments: +25 to +100% depending on density — accept any argued figure; (3) a measurable recall: duplication rate, identifier leakage, vocabulary coverage on a sample. Misconception to harvest: “harden evaluation first” — without a clean corpus, evaluation measures noise. Ten minutes, groups of three.',
    },
  },
};

assets['advanced-11'] = {
  "diagram": {
    "fr": "  lot (B,T) ──▶ ┌──────────────┐ logits z (B,T,V)\n                │  passe avant │────────────────┐\n                └──────┬───────┘                ▼\n                       │ activations     ┌────────────────────┐\n                       │ sauvegardées    │ CE = −z_y + logΣe^z│  L = 0,408\n                       │ (mémoire)       └─────────┬──────────┘\n                       ▼                           │\n                ┌──────────────┐  règle de chaîne  │\n                │ rétropropag. │◀──────────────────┘\n                └──────┬───────┘  g = ∂L/∂θ\n                       ▼\n                ┌──────────────┐  m, v par paramètre\n                │    AdamW     │  θ ← θ − lr·m̂/(√v̂+ε) − lr·λ·θ\n                └──────┬───────┘  calcul BF16 │ maître FP32\n                       ▼\n CHECKPOINT = θ + (m,v) + scheduler + scaler + position données + états RNG\n              └─ poids seuls = reprise APPROXIMATIVE, pas exacte ─┘",
    "en": " batch (B,T) ─▶ ┌──────────────┐ logits z (B,T,V)\n                │ forward pass │────────────────┐\n                └──────┬───────┘                ▼\n                       │ saved           ┌────────────────────┐\n                       │ activations     │ CE = −z_y + logΣe^z│  L = 0.408\n                       │ (memory)        └─────────┬──────────┘\n                       ▼                           │\n                ┌──────────────┐   chain rule      │\n                │ backward     │◀──────────────────┘\n                └──────┬───────┘  g = ∂L/∂θ\n                       ▼\n                ┌──────────────┐  m, v per parameter\n                │    AdamW     │  θ ← θ − lr·m̂/(√v̂+ε) − lr·λ·θ\n                └──────┬───────┘  BF16 compute │ FP32 master\n                       ▼\n CHECKPOINT = θ + (m,v) + scheduler + scaler + data position + RNG states\n              └─ weights only = APPROXIMATE resume, not exact ─┘"
  },
  "trace": {
    "fr": "logits z = [2, 1, 0], cible y = 0\n\nexp : e² = 7,389   e¹ = 2,718   e⁰ = 1,000   Σ = 11,107\nsoftmax        ≈ [0,665 ; 0,245 ; 0,090]     (somme = 1,000 ✅)\nCE = −z_y + log Σ e^z = −2 + log(11,107) = −2 + 2,408 = 0,408   ✅\n\nINVARIANCE PAR DÉCALAGE : z + 10 = [12, 11, 10]\n  −12 + log(e¹² + e¹¹ + e¹⁰) = −12 + 12,408 = 0,408   ✅ perte identique\n\nSOFTMAX NAÏVE, z = [1000, 999, 998]\n  exp(1000) → inf ;  inf/inf → NaN                     ❌ perte détruite\n  version stable : soustraire max(z) → [0,−1,−2] → 0,408 ✅\n\nREPRISE DEPUIS POIDS SEULS (étape 12 000)\n  m = 0, v = 0 → le premier pas AdamW est mal calibré\n  lr relancé au début du scheduler → pic de perte transitoire\n  (p. ex. 0,4 → ~1,9 dans le laboratoire), puis retour  ❌\n\nCONTRÔLE DE FORME : z (B,T,V) et y (B,T). La moyenne divise par le nombre de\npositions NON masquées, pas par B×T.",
    "en": "logits z = [2, 1, 0], target y = 0\n\nexp: e² = 7.389   e¹ = 2.718   e⁰ = 1.000   Σ = 11.107\nsoftmax       ≈ [0.665, 0.245, 0.090]       (sum = 1.000 ✅)\nCE = −z_y + log Σ e^z = −2 + log(11.107) = −2 + 2.408 = 0.408   ✅\n\nSHIFT INVARIANCE: z + 10 = [12, 11, 10]\n  −12 + log(e¹² + e¹¹ + e¹⁰) = −12 + 12.408 = 0.408   ✅ identical loss\n\nNAIVE SOFTMAX, z = [1000, 999, 998]\n  exp(1000) → inf;  inf/inf → NaN                      ❌ loss destroyed\n  stable version: subtract max(z) → [0,−1,−2] → 0.408  ✅\n\nRESUME FROM WEIGHTS ONLY (step 12,000)\n  m = 0, v = 0 → the first AdamW step is badly calibrated\n  lr restarted at the top of the scheduler → transient loss spike\n  (e.g. 0.4 → ~1.9 in the lab), then recovery  ❌\n\nSHAPE CHECK: z is (B,T,V) and y is (B,T). The mean divides by the number of\nUNMASKED positions, not by B×T."
  },
  "table": {
    "title": {
      "fr": "Leviers mémoire/débit en pré-formation : ce que chacun coûte",
      "en": "Memory/throughput levers in pre-training: what each one costs"
    },
    "headers": {
      "fr": [
        "Levier",
        "Ce qu’il gagne",
        "Ce qu’il coûte réellement"
      ],
      "en": [
        "Lever",
        "What it buys",
        "What it actually costs"
      ]
    },
    "rows": {
      "fr": [
        [
          "BF16 (calcul)",
          "Tenseurs deux fois plus légers, matmuls plus rapides",
          "Copie maître FP32 conservée ; accumulations sensibles"
        ],
        [
          "Checkpointing d’activations",
          "Mémoire d’activations fortement réduite",
          "Recalcul de la passe avant : ~30 % de temps en plus"
        ],
        [
          "Parallélisme de données",
          "Débit quasi linéaire en nombre de GPU",
          "Poids et états d’optimiseur répliqués sur chaque rang"
        ],
        [
          "Clipping de gradient",
          "Borne les pics de norme, évite les NaN",
          "Ne corrige ni une donnée sale ni une architecture instable"
        ]
      ],
      "en": [
        [
          "BF16 (compute)",
          "Half-size tensors, faster matmuls",
          "FP32 master copy kept; accumulations stay sensitive"
        ],
        [
          "Activation checkpointing",
          "Activation memory sharply reduced",
          "Forward recomputation: roughly 30% more time"
        ],
        [
          "Data parallelism",
          "Near-linear throughput in GPU count",
          "Weights and optimizer state replicated on every rank"
        ],
        [
          "Gradient clipping",
          "Bounds norm spikes, avoids NaNs",
          "Fixes neither dirty data nor an unstable architecture"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "L = −Σ log p(x_t | x_<t) sur un lot B = 2, T = 4 dont 3 positions sont padées. Sur combien de termes divisez-vous, et que devient la courbe si vous divisez par 8 ?",
      "en": "L = −Σ log p(x_t | x_<t) on a batch B = 2, T = 4 with 3 padded positions. How many terms do you divide by, and what happens to the curve if you divide by 8?"
    },
    {
      "fr": "CE(z,y) = −z_y + log Σ exp(z_j). Ajoutez +10 à chacun des logits [2,1,0] et recalculez : que vaut la perte, et quelle propriété de la log-softmax venez-vous de démontrer ?",
      "en": "CE(z,y) = −z_y + log Σ exp(z_j). Add +10 to each of the logits [2,1,0] and recompute: what is the loss, and which log-softmax property have you just demonstrated?"
    },
    {
      "fr": "Le checkpointing d’activations libère la mémoire des activations sauvegardées entre la passe avant et la rétropropagation. Que payez-vous en échange, et sur quel axe mesurez-vous le gain net ?",
      "en": "Activation checkpointing frees the memory of activations saved between forward and backward. What do you pay in exchange, and on which axis do you measure the net gain?"
    },
    {
      "fr": "AdamW conserve m et v par paramètre. Pour 7 milliards de paramètres en FP32, chiffrez la mémoire des seuls états d’optimiseur, et dites pourquoi compter les poids seuls sous-estime le besoin d’un facteur important.",
      "en": "AdamW keeps m and v per parameter. For 7 billion parameters in FP32, quantify optimizer-state memory alone, and say why counting weights only underestimates the requirement by a large factor."
    },
    {
      "fr": "En BF16 le calcul est en 16 bits mais une copie maître reste en FP32. Pourquoi ne pas tout passer en BF16 ? Nommez ce qui se dégrade en premier : la passe avant ou l’accumulation des mises à jour.",
      "en": "In BF16 compute is 16-bit but a master copy stays FP32. Why not move everything to BF16? Name what degrades first: the forward pass or the accumulation of updates."
    },
    {
      "fr": "Vous reprenez l’entraînement à l’étape 12 000 depuis un fichier de poids seul. Citez trois champs manquants du checkpoint et l’effet observable de chacun sur la courbe de perte des 200 pas suivants.",
      "en": "You resume training at step 12,000 from a weights-only file. Name three missing checkpoint fields and the observable effect of each on the loss curve over the next 200 steps."
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Des logits plus grands signifient une perte plus faible. »",
        "en": "“Larger logits mean lower loss.”"
      },
      "repair": {
        "fr": "La trace le réfute en une ligne : [2,1,0] et [12,11,10] donnent exactement 0,408. Seuls les écarts entre logits comptent ; l’échelle absolue disparaît dans le log-sum-exp.",
        "en": "The trace refutes it in one line: [2,1,0] and [12,11,10] both give exactly 0.408. Only logit differences matter; absolute scale cancels in the log-sum-exp."
      }
    },
    {
      "claim": {
        "fr": "« Le fichier .safetensors est mon checkpoint d’entraînement. »",
        "en": "“The .safetensors file is my training checkpoint.”"
      },
      "repair": {
        "fr": "C’est un checkpoint d’inférence. Sans m, v, scheduler, scaler, position dans les données et états RNG, la reprise à l’étape 12 000 repart avec m = v = 0 et produit un pic de perte, plus une répétition ou un saut d’échantillons.",
        "en": "That is an inference checkpoint. Without m, v, scheduler, scaler, data position, and RNG states, resuming at step 12,000 restarts with m = v = 0, producing a loss spike plus repeated or skipped samples."
      }
    }
  ],
  "notes": [
    {
      "fr": "Commencer par faire écrire les formes (B,T,V) et (B,T) au tableau, puis demander le dénominateur de la moyenne. Ceux qui répondent B×T tiennent le bug de comptage le plus fréquent en production — le laisser vivre une minute.",
      "en": "Start by writing shapes (B,T,V) and (B,T) on the board, then ask for the mean’s denominator. Those answering B×T are holding the most common production counting bug — let it live for a minute."
    },
    {
      "fr": "Faire calculer 0,408 à la main puis relancer avec z + 10 sans annoncer le résultat attendu. La surprise de l’égalité vaut mieux qu’une démonstration algébrique donnée d’avance.",
      "en": "Have them compute 0.408 by hand, then rerun with z + 10 without announcing the expected result. The surprise of equality beats an algebraic proof handed out in advance."
    },
    {
      "fr": "Faire dessiner la mémoire d’activations comme une pile qui grandit pendant la passe avant. Demander où couper la pile : le checkpointing devient un choix qu’ils font, pas une option de bibliothèque.",
      "en": "Have them draw activation memory as a stack growing through the forward pass. Ask where to cut the stack: checkpointing becomes a choice they make, not a library flag."
    },
    {
      "fr": "Faire chiffrer en salle le budget mémoire complet de 7 B en AdamW avant de montrer le tableau. L’écart entre leur estimation et le total réel est le vrai contenu de cette diapositive.",
      "en": "Have the room quantify the full AdamW memory budget for 7B before showing the table. The gap between their estimate and the real total is the actual content of this slide."
    },
    {
      "fr": "Poser le parallélisme comme un arbitrage de communication : demander ce qui traverse le réseau à chaque pas dans chacun des trois schémas. Refuser toute réponse en « c’est plus rapide ».",
      "en": "Frame parallelism as a communication trade-off: ask what crosses the network each step in each of the three schemes. Reject any answer of the form “it is faster”."
    },
    {
      "fr": "Distribuer une liste de champs de checkpoint dont trois manquent et faire diagnostiquer le symptôme attendu pour chacun. C’est l’exercice qui transfère le mieux vers un incident réel.",
      "en": "Hand out a checkpoint field list with three fields missing and have them diagnose the expected symptom of each. This is the exercise that transfers best to a real incident."
    }
  ],
  checkAnswers: [
    {
      fr: 'Réponse : diviser par 5 — les positions non masquées — jamais par 8. Diviser par 8 aplatit la courbe de façon optimiste sans qu’aucune prédiction ne s’améliore. Erreur attendue : B×T = 8. Rappel utile : même bug de dénominateur qu’en session intermédiaire 11 (18 contre 13).',
      en: 'Answer: divide by 5 — the unmasked positions — never by 8. Dividing by 8 flattens the curve optimistically while no prediction improves. Expected wrong answer: B×T = 8. Useful callback: the same denominator bug as intermediate session 11 (18 vs 13).',
    },
    {
      fr: 'Réponse : la perte reste exactement 0,408 — invariance par décalage de la log-softmax, seuls les écarts entre logits comptent. Erreur attendue : « des logits plus grands, donc perte plus faible ». Faire refaire la ligne de trace −12 + 12,408 avant de corriger.',
      en: 'Answer: the loss stays exactly 0.408 — shift invariance of the log-softmax; only logit differences matter. Expected wrong answer: “bigger logits, so lower loss”. Have them redo the trace line −12 + 12.408 before correcting.',
    },
    {
      fr: 'Réponse : on paie un recalcul de la passe avant, environ 30 % de temps en plus ; le gain net se mesure en mémoire d’activations libérée, donc en taille de lot ou de modèle rendue possible. Erreur attendue : « c’est gratuit puisque la mémoire baisse ».',
      en: 'Answer: you pay a forward recomputation, roughly 30% more time; the net gain is measured in freed activation memory, hence in feasible batch or model size. Expected wrong answer: “it is free since memory goes down”.',
    },
    {
      fr: 'Réponse : m + v en FP32 = 2 × 7 × 10⁹ × 4 octets ≈ 56 Go — deux fois les poids FP32 (28 Go) ; poids + états ≈ 84 Go, soit 3× les poids seuls. Erreurs attendues : compter un seul moment, ou oublier les 4 octets du FP32. L’écart entre leur estimation et 56 Go est le contenu du slide.',
      en: 'Answer: m + v in FP32 = 2 × 7 × 10⁹ × 4 bytes ≈ 56 GB — twice the FP32 weights (28 GB); weights + states ≈ 84 GB, i.e. 3× weights alone. Expected misses: counting one moment only, or forgetting FP32’s 4 bytes. The gap between their estimate and 56 GB is this slide’s content.',
    },
    {
      fr: 'Réponse : l’accumulation des mises à jour se dégrade en premier — les petits incréments disparaissent dans la mantisse courte du BF16 ; la copie maître FP32 les préserve. Erreur attendue : « la passe avant devient fausse » — elle tolère bien mieux la précision réduite.',
      en: 'Answer: the accumulation of updates degrades first — tiny increments vanish in BF16’s short mantissa; the FP32 master copy preserves them. Expected wrong answer: “the forward pass goes wrong” — it tolerates reduced precision far better.',
    },
    {
      fr: 'Réponse — trois champs et leurs symptômes : m,v absents → premier pas AdamW mal calibré ; scheduler absent → lr relancé, pic de perte transitoire ; position de données absente → échantillons répétés ou sautés ; états RNG absents → run non reproductible. Exiger l’effet observable sur 200 pas pour chaque champ cité.',
      en: 'Answer — three fields and their symptoms: missing m,v → badly calibrated first AdamW step; missing scheduler → lr restarts, transient loss spike; missing data position → repeated or skipped samples; missing RNG states → non-reproducible run. Require the observable 200-step effect for every field named.',
    },
  ],
  transfer: {
    body: {
      fr: 'Votre run de 7 B s’arrête à l’étape 12 000. Deux reprises possibles : A) fichier de poids seul, au bon pas ; B) checkpoint complet, mais vieux de 2 000 pas.\n\n1. Prédisez la courbe de perte des 200 premiers pas pour chaque option.\n2. Chiffrez le coût de chaque option (taille du checkpoint complet ; pas à rejouer).\n3. Choisissez, et fixez le seuil qui vous ferait changer d’avis.',
      en: 'Your 7B run dies at step 12,000. Two possible resumes: A) a weights-only file at the right step; B) a complete checkpoint that is 2,000 steps old.\n\n1. Predict the loss curve over the first 200 steps for each option.\n2. Cost each option (full checkpoint size; steps to replay).\n3. Choose, and set the threshold that would change your mind.',
    },
    notes: {
      fr: 'Attendus : A repart au bon pas mais m = v = 0 et scheduler relancé → pic transitoire puis récupération ; B rejoue 2 000 pas (coût GPU pur) avec une courbe saine. Chiffrage : checkpoint complet ≈ 28 Go de poids FP32 + 56 Go de moments ; B coûte 2 000 × coût/pas. Idée fausse à récolter : « les poids suffisent, l’optimiseur se recalibre vite » — vrai seulement à petit lr. Basculer vers B dès que le pic dépasse ~2× la perte courante. 8 minutes, binômes.',
      en: 'Expected: A resumes at the right step but with m = v = 0 and a restarted scheduler → transient spike then recovery; B replays 2,000 steps (pure GPU cost) with a healthy curve. Costing: full checkpoint ≈ 28 GB FP32 weights + 56 GB moments; B costs 2,000 × cost/step. Misconception to harvest: “weights are enough, the optimizer recalibrates quickly” — true only at small lr. Switch to B once the spike exceeds ~2× current loss. Eight minutes, pairs.',
    },
  },
};

assets['advanced-12'] = {
  "diagram": {
    "fr": "  Maya             livre            Elle\n x_Maya           x_livre          x_Elle       chaque token projette\n    │                │                │         SES propres q, k, v\n    ▼                ▼                ▼         (W_Q, W_K, W_V partagées)\n k_Maya=[1,1]     k_livre=[0,2]    q=[2,1]\n v_Maya=[1,0]     v_livre=[0,1]       │\n    │                │                │\n    └────────────────┴───────┬────────┘\n                             ▼\n        q(Elle)·k → scores bruts : 3 (Maya) et 2 (livre)\n                             │\n                    ┌─────────────────┐  d_head = 4 ; vecteurs\n                    │ ÷ √d_head : √4=2│  affichés en 2 dim\n                    └────────┬────────┘  (illustration tronquée)\n                             ▼   1,5  et  1,0\n                    ┌─────────────────┐\n                    │  masque causal  │  positions futures ← −∞\n                    └────────┬────────┘\n                             ▼\n                softmax → A = [0,62 ; 0,38]\n                             ▼\n        O = 0,62·v_Maya + 0,38·v_livre = [0,62 ; 0,38]\n                             ▼\n              Concat(tête₁…tête_h) ──▶ W_O\n          (en décodage : K/V lus depuis le cache)",
    "en": "  Maya             book             She\n x_Maya           x_book           x_She        every token projects\n    │                │                │         ITS own q, k, v\n    ▼                ▼                ▼         (shared W_Q, W_K, W_V)\n k_Maya=[1,1]     k_book=[0,2]     q=[2,1]\n v_Maya=[1,0]     v_book=[0,1]        │\n    │                │                │\n    └────────────────┴───────┬────────┘\n                             ▼\n        q(She)·k → raw scores: 3 (Maya) and 2 (book)\n                             │\n                    ┌─────────────────┐  d_head = 4; vectors\n                    │ ÷ √d_head: √4=2 │  shown in 2 dims\n                    └────────┬────────┘  (truncated illustration)\n                             ▼   1.5  and  1.0\n                    ┌─────────────────┐\n                    │   causal mask   │  future positions ← −∞\n                    └────────┬────────┘\n                             ▼\n                softmax → A = [0.62, 0.38]\n                             ▼\n        O = 0.62·v_Maya + 0.38·v_book = [0.62, 0.38]\n                             ▼\n              Concat(head₁…head_h) ──▶ W_O\n          (during decode: K/V read from the cache)"
  },
  "trace": {
    "fr": "q = [2,1]   k_Maya = [1,1]   k_livre = [0,2]   v_Maya = [1,0]   v_livre = [0,1]\n\nproduits scalaires : q·k_Maya = 2·1 + 1·1 = 3      q·k_livre = 2·0 + 1·2 = 2\nmise à l’échelle   : d_head = 4 (tête réelle ; vecteurs affichés tronqués à\n                     2 dim), √4 = 2  →  S = [1,5 ; 1,0]\n\nsoftmax : e^1,5 = 4,482   e^1,0 = 2,718   Σ = 7,200\n  A = [0,622 ; 0,378]      (somme = 1,000 ✅)\nO = A·V = 0,622·[1,0] + 0,378·[0,1] = [0,622 ; 0,378]   ✅\n\nSANS la division par √d_head : softmax(3 ; 2) = [0,731 ; 0,269]\n  ❌ distribution nettement plus piquée pour la même géométrie de vecteurs\n\nMASQUE CAUSAL, position de « Maya » (première du contexte)\n  (illustration : on donne à q_Maya les mêmes valeurs numériques [2,1])\n  scores autorisés = [q_Maya·k_Maya] = [3] ; k_livre ← −∞ → A = [1,000]\n  ✅ O = v_Maya = [1,0]\n  masque oublié → A = [0,622 ; 0,378] : la position lit un token FUTUR   ❌\n\nCONTRÔLE DE FORME : q(1×2) · Kᵀ(2×2) → S(1×2) ; A(1×2) · V(2×2) → O(1×2).\nMulti-têtes : h têtes × d_head = 4 → Concat(1×4h) puis W_O(4h × d_model).",
    "en": "q = [2,1]   k_Maya = [1,1]   k_book = [0,2]   v_Maya = [1,0]   v_book = [0,1]\n\ndot products : q·k_Maya = 2·1 + 1·1 = 3      q·k_book = 2·0 + 1·2 = 2\nscaling      : d_head = 4 (real head size; vectors shown truncated to\n               2 dims), √4 = 2  →  S = [1.5, 1.0]\n\nsoftmax: e^1.5 = 4.482   e^1.0 = 2.718   Σ = 7.200\n  A = [0.622, 0.378]       (sum = 1.000 ✅)\nO = A·V = 0.622·[1,0] + 0.378·[0,1] = [0.622, 0.378]   ✅\n\nWITHOUT dividing by √d_head: softmax(3, 2) = [0.731, 0.269]\n  ❌ a markedly sharper distribution for the very same vector geometry\n\nCAUSAL MASK, position of “Maya” (first in the context)\n  (illustration: q_Maya is given the same numeric values [2,1])\n  allowed scores = [q_Maya·k_Maya] = [3]; k_book ← −∞ → A = [1.000]\n  ✅ O = v_Maya = [1,0]\n  mask forgotten → A = [0.622, 0.378]: the position reads a FUTURE token  ❌\n\nSHAPE CHECK: q(1×2) · Kᵀ(2×2) → S(1×2); A(1×2) · V(2×2) → O(1×2).\nMulti-head: h heads × d_head = 4 → Concat(1×4h) then W_O(4h × d_model)."
  },
  "table": {
    "title": {
      "fr": "Préfill contre décodage avec cache KV",
      "en": "Prefill versus decode with a KV cache"
    },
    "headers": {
      "fr": [
        "Critère",
        "Préfill (n tokens d’un coup)",
        "Décodage (1 token, cache KV)"
      ],
      "en": [
        "Criterion",
        "Prefill (n tokens at once)",
        "Decode (1 token, KV cache)"
      ]
    },
    "rows": {
      "fr": [
        [
          "Q, K, V calculés",
          "n requêtes, n clés, n valeurs",
          "1 requête, 1 clé, 1 valeur ajoutées"
        ],
        [
          "Matrice de scores",
          "n × n, triangulaire par le masque",
          "1 × (n+1), une seule ligne"
        ],
        [
          "Facteur limitant",
          "Calcul (matmuls denses)",
          "Bande passante mémoire (relecture du cache)"
        ],
        [
          "Rôle du masque causal",
          "Indispensable : triangle futur mis à −∞ avant softmax",
          "Implicite : le cache ne contient que le passé"
        ]
      ],
      "en": [
        [
          "Q, K, V computed",
          "n queries, n keys, n values",
          "1 query, 1 key, 1 value appended"
        ],
        [
          "Score matrix",
          "n × n, triangular under the mask",
          "1 × (n+1), a single row"
        ],
        [
          "Limiting factor",
          "Compute (dense matmuls)",
          "Memory bandwidth (re-reading the cache)"
        ],
        [
          "Role of the causal mask",
          "Essential: future triangle set to −∞ before softmax",
          "Implicit: the cache holds only the past"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "q, k et v sortent tous du même x via W_Q, W_K et W_V. Si l’on impose W_Q = W_K, que devient le score d’une position avec elle-même, et pourquoi cela appauvrit-il la tête ?",
      "en": "q, k and v all come from the same x via W_Q, W_K, W_V. If you force W_Q = W_K, what happens to a position’s score with itself, and why does that impoverish the head?"
    },
    {
      "fr": "Avec q = [2,1], on obtient q·k_Maya = 3 et q·k_livre = 2. Construisez une clé qui ferait ignorer complètement « Maya » par « Elle », et justifiez géométriquement.",
      "en": "With q = [2,1] we get q·k_Maya = 3 and q·k_book = 2. Construct a key that would make “She” ignore “Maya” entirely, and justify it geometrically."
    },
    {
      "fr": "Ici d_head = 4, donc on divise par 2 : les scores 3 et 2 deviennent 1,5 et 1,0. Recalculez la softmax SANS division et chiffrez de combien le poids du premier token augmente.",
      "en": "Here d_head = 4, so we divide by 2: scores 3 and 2 become 1.5 and 1.0. Recompute the softmax WITHOUT the division and quantify how much the first token’s weight rises."
    },
    {
      "fr": "À la position de « Maya », première du contexte, quelles clés le masque autorise-t-il ? Donnez la ligne de softmax obtenue et expliquez pourquoi elle ne dépend d’aucun poids appris.",
      "en": "At the position of “Maya”, first in the context, which keys does the mask allow? Give the resulting softmax row and explain why it depends on no learned weight."
    },
    {
      "fr": "Avec A = [0,62 ; 0,38], v_Maya = [1,0] et v_livre = [0,1], calculez O. Pourquoi O n’est-il égal à aucune des deux valeurs stockées, et que cela dit-il sur « récupérer » un token ?",
      "en": "With A = [0.62, 0.38], v_Maya = [1,0] and v_book = [0,1], compute O. Why is O equal to neither stored value, and what does that say about “retrieving” a token?"
    },
    {
      "fr": "En décodage, le nouveau token ajoute 1 clé et 1 valeur par tête. Pour 32 têtes et 2 000 tokens déjà en cache, dites précisément ce qui est recalculé, ce qui est seulement relu, et où passe le temps.",
      "en": "During decode the new token appends 1 key and 1 value per head. For 32 heads and 2,000 tokens already cached, state precisely what is recomputed, what is merely re-read, and where the time goes."
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Le score d’attention le plus élevé désigne le mot que le modèle a récupéré. »",
        "en": "“The highest attention score names the word the model retrieved.”"
      },
      "repair": {
        "fr": "Le score 3 désigne une adresse, pas un contenu. La sortie est O = A·V = [0,622 ; 0,378], qui n’est ni v_Maya = [1,0] ni v_livre = [0,1] : le modèle lit un mélange, jamais un token.",
        "en": "A score of 3 names an address, not content. The output is O = A·V = [0.622, 0.378], which is neither v_Maya = [1,0] nor v_book = [0,1]: the model reads a blend, never a token."
      }
    },
    {
      "claim": {
        "fr": "« Diviser par √d_head est une astuce numérique cosmétique. »",
        "en": "“Dividing by √d_head is a cosmetic numerical trick.”"
      },
      "repair": {
        "fr": "Elle change la distribution effective : les mêmes vecteurs donnent [0,62 ; 0,38] avec la division et [0,73 ; 0,27] sans. À d_head grand, la softmax sature, les gradients s’annulent et la tête cesse d’apprendre.",
        "en": "It changes the effective distribution: the same vectors give [0.62, 0.38] with the division and [0.73, 0.27] without. At large d_head, softmax saturates, gradients vanish, and the head stops learning."
      }
    }
  ],
  "notes": [
    {
      "fr": "Faire jouer les trois rôles physiquement : trois apprenants tiennent q, k et v de la même position et annoncent à quoi sert leur vecteur. Les rôles ne s’oublient plus une fois incarnés.",
      "en": "Act the three roles out physically: three learners hold q, k and v of the same position and announce what their vector is for. Once embodied, the roles stop being confused."
    },
    {
      "fr": "Faire calculer q·k_Maya et q·k_livre avant d’afficher 3 et 2, puis demander de prédire quel token sera dominant. Le vote préalable rend la softmax lisible.",
      "en": "Have them compute q·k_Maya and q·k_book before revealing 3 and 2, then ask which token will dominate. The prior vote makes the softmax legible."
    },
    {
      "fr": "Afficher côte à côte [0,62 ; 0,38] et [0,73 ; 0,27] sans dire lequel est lequel, et faire deviner. La question « quelle version a divisé ? » ancre le rôle de √d_head mieux qu’une justification statistique.",
      "en": "Show [0.62, 0.38] and [0.73, 0.27] side by side without labels and have them guess. Asking “which one divided?” anchors √d_head better than a statistical justification."
    },
    {
      "fr": "Dessiner la matrice n × n et faire hachurer le triangle supérieur par la salle. Puis demander quelle valeur y mettre : « 0 » est la réponse fréquente et fausse — c’est −∞ AVANT softmax.",
      "en": "Draw the n × n matrix and have the room hatch the upper triangle. Then ask what value goes there: “0” is the frequent wrong answer — it is −∞ BEFORE softmax."
    },
    {
      "fr": "Faire calculer O au tableau, puis demander à voix haute : « quel mot le modèle a-t-il récupéré ? » Laisser quelqu’un répondre « Maya », puis confronter au vecteur [0,622 ; 0,378]. Ce moment porte la séance.",
      "en": "Compute O on the board, then ask aloud: “which word did the model retrieve?” Let someone answer “Maya”, then confront it with the vector [0.622, 0.378]. That moment carries the session."
    },
    {
      "fr": "Faire estimer la taille du cache KV pour 32 têtes, d_head = 128 et 2 000 tokens avant de parler d’optimisation. Le chiffre obtenu justifie à lui seul MQA, GQA et la quantisation du cache.",
      "en": "Have them estimate KV cache size for 32 heads, d_head = 128 and 2,000 tokens before any talk of optimization. The resulting number alone justifies MQA, GQA and cache quantization."
    }
  ],
  checkAnswers: [
    {
      fr: 'Réponse : le score d’une position avec elle-même devient q·q = ‖q‖² ≥ 0, systématiquement favorable : la tête se regarde elle-même et perd la liberté de chercher ce qui ne lui ressemble pas (la compatibilité devient symétrique). Erreur attendue : « rien ne change, ce sont deux matrices apprises ».',
      en: 'Answer: a position’s score with itself becomes q·q = ‖q‖² ≥ 0, systematically favorable: the head stares at itself and loses the freedom to look for what does not resemble it (compatibility turns symmetric). Expected wrong answer: “nothing changes, they are two learned matrices”.',
    },
    {
      fr: 'Réponse : une clé fortement anti-alignée avec q = [2,1], p. ex. k_Maya = [−4,−2] : q·k = −10 et le poids devient négligeable après softmax. Nuance à faire émerger : une clé orthogonale (q·k = 0) ne suffit PAS à annuler le poids — elle cesse seulement de le favoriser.',
      en: 'Answer: a key strongly anti-aligned with q = [2,1], e.g. k_Maya = [−4,−2]: q·k = −10 and the weight becomes negligible after softmax. Nuance to surface: an orthogonal key (q·k = 0) does NOT zero the weight — it merely stops favoring it.',
    },
    {
      fr: 'Réponse : softmax(3 ; 2) = [0,731 ; 0,269] contre [0,622 ; 0,378] avec division : le premier poids monte de +0,11. Erreur attendue : croire que l’ordre des tokens change — il ne change pas, seule la netteté de la distribution augmente.',
      en: 'Answer: softmax(3, 2) = [0.731, 0.269] versus [0.622, 0.378] with the division: the first weight rises by +0.11. Expected wrong answer: thinking the token order changes — it does not; only the sharpness of the distribution does.',
    },
    {
      fr: 'Réponse : seule k_Maya est autorisée → ligne softmax [1,000], indépendante de tout poids appris — une seule entrée non-(−∞) donne toujours 1 après normalisation. Erreur attendue : [0,62 ; 0,38], c’est-à-dire la ligne SANS masque, celle qui lit le futur.',
      en: 'Answer: only k_Maya is allowed → softmax row [1.000], independent of any learned weight — a single non-(−∞) entry always normalizes to 1. Expected wrong answer: [0.62, 0.38], i.e. the UNMASKED row, the one that reads the future.',
    },
    {
      fr: 'Réponse : O = [0,622 ; 0,378] — une combinaison qui n’est ni v_Maya ni v_livre : « récupérer » est toujours un mélange pondéré, jamais une copie de token. Erreur attendue : annoncer v_Maya parce que son poids domine. Renvoyer à l’erreur fréquente 1.',
      en: 'Answer: O = [0.622, 0.378] — a combination that is neither v_Maya nor v_book: “retrieval” is always a weighted blend, never a token copy. Expected wrong answer: announcing v_Maya because its weight dominates. Point back to common error 1.',
    },
    {
      fr: 'Réponse : recalculé = q, k, v du seul nouveau token, plus une ligne de scores 1×2001 par tête ; seulement relu = les 2 000 paires k/v × 32 têtes depuis le cache ; le temps part en bande passante mémoire, pas en calcul. Erreur attendue : « tout le préfixe est recalculé à chaque token ».',
      en: 'Answer: recomputed = q, k, v of the single new token, plus one 1×2001 score row per head; merely re-read = the 2,000 k/v pairs × 32 heads from the cache; the time goes to memory bandwidth, not compute. Expected wrong answer: “the whole prefix is recomputed at every token”.',
    },
  ],
  transfer: {
    body: {
      fr: 'Passez la même phrase de 2 à 3 clés : ajoutez k_chat = [1,0] et v_chat = [0,5 ; 0,5] au contexte.\n\n1. Avant tout calcul, prédisez si le poids de Maya monte ou descend.\n2. Recalculez scores (÷ √4), softmax et O.\n3. Comparez au cas à 2 clés : que dit ce déplacement sur l’idée « l’attention se dilue » ?',
      en: 'Grow the same sentence from 2 to 3 keys: add k_cat = [1,0] and v_cat = [0.5, 0.5] to the context.\n\n1. Before computing, predict whether Maya’s weight rises or falls.\n2. Recompute scores (÷ √4), softmax, and O.\n3. Compare with the 2-key case: what does the shift say about “attention diluting”?',
    },
    notes: {
      fr: 'Réponses : scores mis à l’échelle [1,5 ; 1,0 ; 1,0] → A ≈ [0,452 ; 0,274 ; 0,274] : le poids de Maya tombe de 0,622 à 0,452 sans qu’aucun vecteur de Maya n’ait changé — chaque nouvelle clé prend sa part du budget softmax (somme = 1). O ≈ [0,59 ; 0,41]. Idée fausse à récolter : « ajouter un token n’affecte que ce token ». 6 à 8 minutes, binômes.',
      en: 'Answers: scaled scores [1.5, 1.0, 1.0] → A ≈ [0.452, 0.274, 0.274]: Maya’s weight drops from 0.622 to 0.452 although none of Maya’s vectors changed — every new key takes its share of the softmax budget (sum = 1). O ≈ [0.59, 0.41]. Misconception to harvest: “adding a token only affects that token”. Six to eight minutes, pairs.',
    },
  },
};

assets['advanced-14'] = {
  "diagram": {
    "fr": "TOKEN t :  k=[1,0]   v=[9,9]        état hérité S = [[2,3],\n                                                       [5,1]]\n      │\n      ▼\n┌──────────────┐   ① LIRE      v̂ = Sᵀk = [2,3]\n│   lecture    │───────────────────────────────┐\n└──────────────┘                               ▼\n                                 ┌───────────────────────┐\n                                 │ ② COMPARER            │\n                                 │   e = v − v̂ = [7,6]   │\n                                 └───────────────────────┘\n                                               │\n      ┌────────────────────────────────────────┘\n      ▼\n┌──────────────────────────────────────────────┐\n│ ③ CORRIGER    S ← S + β k eᵀ     (β = 1)     │\n└──────────────────────────────────────────────┘\n      │\n      ▼\n   S = [[9,9],      lecture q=[1,0] → [9,9]  ✅ remplacé\n        [5,1]]      ligne 2 jamais touchée   ✅ préservée",
    "en": "TOKEN t :  k=[1,0]   v=[9,9]        inherited state S = [[2,3],\n                                                          [5,1]]\n      │\n      ▼\n┌──────────────┐   ① READ      v̂ = Sᵀk = [2,3]\n│   read       │───────────────────────────────┐\n└──────────────┘                               ▼\n                                 ┌───────────────────────┐\n                                 │ ② COMPARE             │\n                                 │   e = v − v̂ = [7,6]   │\n                                 └───────────────────────┘\n                                               │\n      ┌────────────────────────────────────────┘\n      ▼\n┌──────────────────────────────────────────────┐\n│ ③ CORRECT     S ← S + β k eᵀ     (β = 1)     │\n└──────────────────────────────────────────────┘\n      │\n      ▼\n   S = [[9,9],      read q=[1,0] → [9,9]   ✅ replaced\n        [5,1]]      row 2 never touched    ✅ preserved"
  },
  "trace": {
    "fr": "État hérité de la séance 13 (deux écritures orthogonales) :\n  S = [[2,3],      ligne 1 ↔ clé [1,0]\n       [5,1]]      ligne 2 ↔ clé [0,1]\n\n── Cas A : réécrire la clé [1,0] avec v=[9,9], β=1 ──────────────\n  v̂ = Sᵀk = 1·[2,3] + 0·[5,1] = [2,3]\n  e  = v − v̂ = [9−2, 9−3] = [7,6]\n  k eᵀ = [[7,6],[0,0]]\n  S  = [[2+7, 3+6],[5,1]] = [[9,9],[5,1]]\n  lecture q=[1,0] → [9,9]   ✅ ancienne valeur écrasée, pas empilée\n  lecture q=[0,1] → [5,1]   ✅ l’autre association est intacte\n  (rappel séance 13, addition brute : S = [[11,12],[5,1]] → ❌ [11,12])\n\n── Cas B : token redondant, v = [9,9] déjà en mémoire ────────────\n  v̂ = [9,9] → e = [0,0] → k eᵀ = 0 → S inchangée   ✅ pas de réécriture\n\n── Cas C : β partiel, β=0,5 sur l’état de départ ─────────────────\n  S = [[2+0,5·7 ; 3+0,5·6],[5,1]] = [[5,5 ; 6],[5,1]]\n  lecture q=[1,0] → [5,5 ; 6]   ❌ ni [2,3] ni [9,9] : à mi-chemin\n\n── Cas D : clé non normalisée k=[1,1], cible v=[1,0], β=1 ────────\n  v̂ = Sᵀk = [2,3]+[5,1] = [7,4]   ;  e = [−6,−4]\n  S = [[2−6, 3−4],[5−6, 1−4]] = [[−4,−1],[−1,−3]]\n  lecture q=[1,1] → [−5,−4]   ❌ dépassement : ‖k‖² = 2, pas 1\n  correction : le β qui annule l’erreur vaut 1/‖k‖² = 0,5\n\nCONTRÔLE DE FORME : k(2×1) eᵀ(1×2) → correction 2×2 = forme de S.\nβ est un SCALAIRE ; si β sortait en vecteur (2), le produit βk est\ndéjà autre chose qu’un facteur d’intensité — l’implémentation ment.",
    "en": "State inherited from session 13 (two orthogonal writes):\n  S = [[2,3],      row 1 ↔ key [1,0]\n       [5,1]]      row 2 ↔ key [0,1]\n\n── Case A: rewrite key [1,0] with v=[9,9], β=1 ──────────────────\n  v̂ = Sᵀk = 1·[2,3] + 0·[5,1] = [2,3]\n  e  = v − v̂ = [9−2, 9−3] = [7,6]\n  k eᵀ = [[7,6],[0,0]]\n  S  = [[2+7, 3+6],[5,1]] = [[9,9],[5,1]]\n  read q=[1,0] → [9,9]    ✅ old value overwritten, not stacked\n  read q=[0,1] → [5,1]    ✅ the other association is untouched\n  (session 13 raw addition, for contrast: S = [[11,12],[5,1]] → ❌ [11,12])\n\n── Case B: redundant token, v = [9,9] already stored ─────────────\n  v̂ = [9,9] → e = [0,0] → k eᵀ = 0 → S unchanged   ✅ no rewrite\n\n── Case C: partial β, β=0.5 from the starting state ──────────────\n  S = [[2+0.5·7, 3+0.5·6],[5,1]] = [[5.5, 6],[5,1]]\n  read q=[1,0] → [5.5, 6]   ❌ neither [2,3] nor [9,9]: halfway\n\n── Case D: unnormalized key k=[1,1], target v=[1,0], β=1 ─────────\n  v̂ = Sᵀk = [2,3]+[5,1] = [7,4];   e = [−6,−4]\n  S = [[2−6, 3−4],[5−6, 1−4]] = [[−4,−1],[−1,−3]]\n  read q=[1,1] → [−5,−4]   ❌ overshoot: ‖k‖² = 2, not 1\n  fix: the β that cancels the error is 1/‖k‖² = 0.5\n\nSHAPE CHECK: k(2×1) eᵀ(1×2) → 2×2 correction = shape of S.\nβ is a SCALAR; if it came out as a vector (2), βk is no longer an\nintensity factor at all — the implementation is lying about shapes."
  },
  "table": {
    "title": {
      "fr": "Écriture additive contre règle delta, sur le même flux de tokens",
      "en": "Additive writing versus the delta rule, on the same token stream"
    },
    "headers": {
      "fr": [
        "Situation",
        "Addition S ← S + k vᵀ",
        "Delta S ← S + βk(v−Sᵀk)ᵀ"
      ],
      "en": [
        "Situation",
        "Addition S ← S + k vᵀ",
        "Delta S ← S + βk(v−Sᵀk)ᵀ"
      ]
    },
    "rows": {
      "fr": [
        [
          "Clé [1,0] réécrite avec [9,9]",
          "S ligne 1 = [11,12] (superposition)",
          "S ligne 1 = [9,9] (remplacement)"
        ],
        [
          "Token redondant (v déjà stocké)",
          "écrit quand même, double la trace",
          "e=[0,0] : aucune écriture"
        ],
        [
          "Ce que consulte l’écriture",
          "rien : k et v seulement",
          "l’état courant S, via v̂=Sᵀk"
        ],
        [
          "Point de rupture",
          "saturation par accumulation",
          "clé non normalisée ou β mal calibré"
        ]
      ],
      "en": [
        [
          "Key [1,0] rewritten with [9,9]",
          "S row 1 = [11,12] (superposition)",
          "S row 1 = [9,9] (replacement)"
        ],
        [
          "Redundant token (v already stored)",
          "writes anyway, doubles the trace",
          "e=[0,0]: no write at all"
        ],
        [
          "What the write consults",
          "nothing: only k and v",
          "current state S, via v̂=Sᵀk"
        ],
        [
          "Breaking point",
          "saturation by accumulation",
          "unnormalized key or miscalibrated β"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "La séance 13 finissait sur S ligne 1 = [11,12] après avoir réécrit k=[1,0] avec v=[9,9]. Quelle information exacte a été perdue là, et pourquoi la simple addition ne peut jamais la récupérer ?",
      "en": "Session 13 ended with S row 1 = [11,12] after rewriting k=[1,0] with v=[9,9]. What exact information was lost there, and why can plain addition never recover it?"
    },
    {
      "fr": "Sur S = [[2,3],[5,1]], calculez v̂ = Sᵀk pour k=[0,1] puis pour k=[0,5;0,5]. Dans quel cas la lecture ne correspond à aucune valeur écrite, et qu’est-ce que cela dit du choix des clés ?",
      "en": "On S = [[2,3],[5,1]], compute v̂ = Sᵀk for k=[0,1] then for k=[0.5,0.5]. In which case does the read match no written value, and what does that say about key choice?"
    },
    {
      "fr": "Un token arrive avec v = [9,9] alors que la mémoire prédit déjà v̂ = [9,9]. Écrivez e, écrivez k eᵀ, et dites précisément ce que la mémoire fait à ce pas.",
      "en": "A token arrives with v = [9,9] while memory already predicts v̂ = [9,9]. Write e, write k eᵀ, and state precisely what memory does at that step."
    },
    {
      "fr": "Avec e = [7,6] et k = [1,0], donnez S après β=1 puis après β=0,5. Formulez ensuite la règle générale : quelle fraction de l’erreur reste après une mise à jour de force β ?",
      "en": "With e = [7,6] and k = [1,0], give S after β=1 then after β=0.5. Then state the general rule: what fraction of the error remains after an update of strength β?"
    },
    {
      "fr": "Pendant l’inférence, S passe de [[2,3],[5,1]] à [[9,9],[5,1]] entre deux tokens. Les matrices qui produisent k, v et β ont-elles bougé ? Classez chaque objet en « rapide » ou « lent » et justifiez.",
      "en": "During inference S goes from [[2,3],[5,1]] to [[9,9],[5,1]] between two tokens. Did the matrices producing k, v and β move? Sort each object into “fast” or “slow” and justify."
    },
    {
      "fr": "Une bibliothèque écrit S ← S + βe kᵀ au lieu de S ← S + βk eᵀ, et lit y = Sq. Le mécanisme est-il différent, ou est-ce la même chose transposée ? Quelle forme déclarer pour trancher ?",
      "en": "A library writes S ← S + βe kᵀ instead of S ← S + βk eᵀ, and reads y = Sq. Is the mechanism different, or the same thing transposed? Which shape must be declared to settle it?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« La règle delta efface l’ancienne valeur et écrit la nouvelle. »",
        "en": "“The delta rule erases the old value and writes the new one.”"
      },
      "repair": {
        "fr": "Elle n’efface rien : elle ajoute βk eᵀ. Le remplacement exact du cas A n’arrive que parce que β=1 et ‖k‖²=1. Le cas D, avec k=[1,1], dépasse la cible et lit [−5,−4] — la même formule, sans normalisation.",
        "en": "It erases nothing: it adds βk eᵀ. The exact replacement in case A only happens because β=1 and ‖k‖²=1. Case D, with k=[1,1], overshoots and reads [−5,−4] — the same formula, without normalization."
      }
    },
    {
      "claim": {
        "fr": "« β est un taux d’apprentissage, donc un hyperparamètre qu’on règle une fois. »",
        "en": "“β is a learning rate, so a hyperparameter you tune once.”"
      },
      "repair": {
        "fr": "β est produit par le réseau à chaque token, comme k et v : c’est un poids rapide, pas un réglage. Il peut valoir 1 sur un token qui corrige et ~0 sur le token redondant du cas B, dans la même séquence.",
        "en": "β is produced by the network at every token, like k and v: it is fast state, not a setting. It can be 1 on a correcting token and ~0 on the redundant token of case B, inside the same sequence."
      }
    }
  ],
  "notes": [
    {
      "fr": "Ouvrir en réaffichant le S = [[11,12],[5,1]] de la séance précédente et demander « qu’est-ce qui aurait dû se passer ? » avant d’introduire la moindre formule. La règle delta doit arriver comme une réponse à un problème déjà ressenti.",
      "en": "Open by re-displaying S = [[11,12],[5,1]] from the previous session and ask “what should have happened?” before introducing any formula. The delta rule must land as an answer to a pain they already felt."
    },
    {
      "fr": "Faire calculer v̂ = Sᵀk à la main pour deux clés, dont une non alignée. Ne pas commenter le second résultat : laisser le groupe constater que la lecture ne correspond à rien de stocké.",
      "en": "Have them compute v̂ = Sᵀk by hand for two keys, one of them misaligned. Do not comment on the second result: let the group discover that the read matches nothing stored."
    },
    {
      "fr": "Insister sur le cas e=[0,0] par un vote à main levée : « la mémoire écrit-elle quelque chose ? » La moitié dira oui. C’est le moment où la différence avec l’addition devient viscérale.",
      "en": "Force the e=[0,0] case with a show of hands: “does memory write anything?” Half will say yes. That is the moment the difference from addition becomes visceral."
    },
    {
      "fr": "Faire prédire S pour β=0,5 avant de le calculer, puis demander la valeur de β qui annulerait l’erreur en un pas. Enchaîner immédiatement sur le cas D : la réponse « 1 » est fausse dès que ‖k‖≠1.",
      "en": "Elicit a prediction for S at β=0.5 before computing, then ask which β would cancel the error in one step. Move straight to case D: the answer “1” is wrong the moment ‖k‖≠1."
    },
    {
      "fr": "Tracer deux colonnes au tableau, « change à chaque token » et « change à chaque pas de gradient », et faire ranger S, W_k, W_v, β, k. La confusion poids rapides / paramètres est ce qui bloque les séances 16 et 17.",
      "en": "Draw two columns on the board, “changes every token” and “changes every gradient step”, and have them sort S, W_k, W_v, β, k. Fast-weight versus parameter confusion is what blocks sessions 16 and 17."
    },
    {
      "fr": "Écrire volontairement la formule transposée au tableau et demander qui proteste. Conclure par une règle de séance : aucune formule n’est discutée sans que les formes soient écrites à côté.",
      "en": "Deliberately write the transposed formula on the board and see who objects. Close with a house rule: no formula is discussed unless its shapes are written next to it."
    }
  ],
  problemNotes: [
    {
      fr: 'Réafficher le S = [[11,12],[5,1]] de la session 13 et faire voter : « bug d’implémentation ou propriété mathématique ? ». Le vote « bug » est souvent majoritaire — parfait : le beat montre que l’addition a fait exactement ce qu’on lui a demandé.',
      en: 'Re-display session 13’s S = [[11,12],[5,1]] and take a vote: “implementation bug or mathematical property?”. “Bug” usually wins — perfect: the beat shows the addition did exactly what it was told.',
    },
    {
      fr: 'Demander : « avant de corriger quelqu’un, que faut-il savoir ? » — ce qu’il croit déjà. L’analogie pédagogique porte le beat : une mémoire se corrige comme un apprenant, en partant de sa réponse actuelle.',
      en: 'Ask: “before correcting someone, what must you know?” — what they currently believe. The teaching analogy carries the beat: a memory is corrected like a learner, starting from its present answer.',
    },
    {
      fr: 'Faire calculer e sur deux cas dégénérés d’abord : v̂ = v (rien à faire) et v̂ = 0 (tout à écrire). Les deux extrêmes rendent le cas général [7,6] immédiatement lisible.',
      en: 'Have e computed on two degenerate cases first: v̂ = v (nothing to do) and v̂ = 0 (write everything). The two extremes make the general case [7,6] immediately readable.',
    },
    {
      fr: 'Annoncer « une seule formule, trois boutons » et faire identifier les rôles avant de donner la décomposition : qui localise ? qui porte le contenu ? qui dose ? Les trois réponses (k, e, β) structurent le beat.',
      en: 'Announce “one formula, three dials” and have the roles identified before giving the breakdown: what localizes? what carries content? what sets the dose? The three answers (k, e, β) structure the beat.',
    },
    {
      fr: 'Question éclair : « pendant que vous parlez à un assistant, qu’est-ce qui change dans la machine ? ». Recueillir les réponses en vrac, puis les ranger dans les deux colonnes du support visuel.',
      en: 'Flash question: “while you talk to an assistant, what is changing inside the machine?”. Collect answers loosely, then sort them into the two columns of the visual support.',
    },
    {
      fr: 'Montrer les deux extraits de code côte à côte pendant 30 secondes et faire voter : « même mécanisme ou pas ? ». Noter le score du vote — on le comparera après le beat.',
      en: 'Show the two code snippets side by side for thirty seconds and vote: “same mechanism or not?”. Record the tally — it gets compared after the beat.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : l’attribution est perdue — rien n’indique que [11,12] = [2,3] + [9,9] plutôt qu’une autre décomposition ; une somme a une infinité d’antécédents, l’addition est donc irréversible. Erreur attendue : « on soustrait l’ancienne valeur » — encore faudrait-il la connaître.',
      en: 'Answer: attribution is lost — nothing says [11,12] = [2,3] + [9,9] rather than any other decomposition; a sum has infinitely many preimages, so addition is irreversible. Expected wrong answer: “subtract the old value” — you would need to still know it.',
    },
    {
      fr: 'Réponse : k=[0,1] lit [5,1], une valeur réellement stockée ; k=[0,5;0,5] lit 0,5·[2,3] + 0,5·[5,1] = [3,5 ; 2] — aucune valeur écrite. Le choix des clés décide si « lire » signifie récupérer ou mélanger. Erreur attendue : renormaliser le mélange pour « retrouver » une valeur.',
      en: 'Answer: k=[0,1] reads [5,1], a genuinely stored value; k=[0.5,0.5] reads 0.5·[2,3] + 0.5·[5,1] = [3.5, 2] — no written value. Key choice decides whether “reading” means retrieving or blending. Expected wrong answer: renormalizing the blend to “recover” a value.',
    },
    {
      fr: 'Réponse : e = [0,0], k eᵀ = [[0,0],[0,0]] — la mémoire ne fait RIEN, et c’est le comportement voulu sur un token redondant. Erreur attendue : « elle renforce l’association », le réflexe hérité de l’addition de la session 13.',
      en: 'Answer: e = [0,0], k eᵀ = [[0,0],[0,0]] — memory does NOTHING, and that is the desired behavior on a redundant token. Expected wrong answer: “it reinforces the association”, the reflex inherited from session 13’s addition.',
    },
    {
      fr: 'Réponse : β=1 → ligne 1 = [9,9] ; β=0,5 → [5,5 ; 6]. Règle : il reste (1 − β·‖k‖²) de l’erreur — ici ‖k‖² = 1, donc (1 − β). Erreur attendue : généraliser (1 − β) à toute clé en oubliant ‖k‖² ; le cas D la démentira deux slides plus loin.',
      en: 'Answer: β=1 → row 1 = [9,9]; β=0.5 → [5.5, 6]. Rule: (1 − β·‖k‖²) of the error remains — here ‖k‖² = 1, hence (1 − β). Expected wrong answer: generalizing (1 − β) to any key while forgetting ‖k‖²; case D refutes it two slides later.',
    },
    {
      fr: 'Réponse : non — W_k, W_v, W_β sont figées à l’inférence. Classement : S rapide ; k, v, β recalculés à chaque token à partir de paramètres lents ; W_* lentes. Erreur attendue : classer β en hyperparamètre — c’est l’erreur fréquente 2 du deck.',
      en: 'Answer: no — W_k, W_v, W_β are frozen at inference. Sorting: S fast; k, v, β recomputed each token from slow parameters; the W_* slow. Expected wrong answer: filing β as a hyperparameter — the deck’s common error 2.',
    },
    {
      fr: 'Réponse : même mécanisme transposé — déclarer la forme de S, (d_k×d_v) ou (d_v×d_k), tranche immédiatement ; vérifier ensuite que écriture ET lecture utilisent la même convention. Erreur attendue : déclarer le second code faux parce que « la formule du cours » est l’autre.',
      en: 'Answer: the same mechanism transposed — declaring S’s shape, (d_k×d_v) or (d_v×d_k), settles it immediately; then check that write AND read use the same convention. Expected wrong answer: declaring the second code wrong because “the course formula” is the other one.',
    },
  ],
  conceptVisuals: {
    0: {
      body: {
        fr: 'addition aveugle (s.13)            règle delta (s.14)\nk=[1,0] réécrit avec [9,9]         même token\n        │                                  │\n        ▼                                  ▼\nligne 1 : [2,3] + [9,9]            lit v̂ = [2,3], e = [7,6]\n        = [11,12]   ❌             écrit k eᵀ → [9,9]   ✅\n\nmélange des deux versions          remplacement propre',
        en: 'blind addition (s.13)              delta rule (s.14)\nk=[1,0] rewritten with [9,9]       same token\n        │                                  │\n        ▼                                  ▼\nrow 1 : [2,3] + [9,9]              reads v̂ = [2,3], e = [7,6]\n      = [11,12]   ❌               writes k eᵀ → [9,9]   ✅\n\na blend of both versions           a clean replacement',
      },
      note: {
        fr: 'Faire lire les deux colonnes de droite à gauche : le même token produit deux mémoires différentes. La seule différence de code est la lecture préalable — la faire souligner.',
        en: 'Read both columns right to left: the same token produces two different memories. The only code difference is the prior read — have it underlined.',
      },
    },
    3: {
      body: {
        fr: 'S ← S + β · k · eᵀ\n         │    │    │\n         │    │    └── QUOI corriger : e = v − v̂ = [7,6]\n         │    └─────── OÙ écrire : k = [1,0] → ligne 1 seule\n         └──────────── COMBIEN : β = 1 → tout ; β = 0,5 → moitié\n\nreste après un pas : (1 − β·‖k‖²) × e',
        en: 'S ← S + β · k · eᵀ\n         │    │    │\n         │    │    └── WHAT to correct: e = v − v̂ = [7,6]\n         │    └─────── WHERE to write: k = [1,0] → row 1 only\n         └──────────── HOW MUCH: β = 1 → all; β = 0.5 → half\n\nleft after one step: (1 − β·‖k‖²) × e',
      },
      note: {
        fr: 'Cacher les trois légendes et les faire retrouver. Puis tester la formule du reste sur le cas D : β = 1 mais ‖k‖² = 2 → reste (1 − 2) = −1 : le signe négatif EST le dépassement.',
        en: 'Hide the three captions and have them recovered. Then test the residual formula on case D: β = 1 but ‖k‖² = 2 → residual (1 − 2) = −1: the negative sign IS the overshoot.',
      },
    },
    4: {
      body: {
        fr: '                PARAMÈTRES (lents)      ÉTAT (rapide)\n                W_k, W_v, W_β           S\nchangent…       à l’entraînement        à chaque token\nà l’inférence   figés                   réécrit sans cesse\nportée          tous les contextes      cette séquence-ci\nanalogie        la grammaire apprise    la conversation en cours',
        en: '                PARAMETERS (slow)       STATE (fast)\n                W_k, W_v, W_β           S\nchange…         during training         at every token\nat inference    frozen                  rewritten constantly\nscope           every context           this very sequence\nanalogy         the learned grammar     the ongoing conversation',
      },
      note: {
        fr: 'Faire ranger dans le tableau les objets cités par la salle au début du beat, puis demander : « où vit une correction faite en chat ? ». Colonne de droite — c’est le rappel direct de la session débutant 11.',
        en: 'Sort the objects the room named at the start of the beat into the table, then ask: “where does a chat correction live?”. Right column — a direct callback to beginner session 11.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Rejouez le cas D avec la clé normalisée k = [1/√2 ; 1/√2] ≈ [0,707 ; 0,707], cible v = [1,0], β = 1, sur S = [[2,3],[5,1]].\n\n1. Prédisez : la lecture q = k après mise à jour atteindra-t-elle exactement [1,0] ?\n2. Calculez v̂, e, puis la lecture après correction.\n3. Concluez : que garantit ‖k‖ = 1, et que ne garantit-il PAS pour les autres clés ?',
      en: 'Replay case D with the normalized key k = [1/√2, 1/√2] ≈ [0.707, 0.707], target v = [1,0], β = 1, on S = [[2,3],[5,1]].\n\n1. Predict: will the read q = k after the update land exactly on [1,0]?\n2. Compute v̂, e, then the post-correction read.\n3. Conclude: what does ‖k‖ = 1 guarantee, and what does it NOT guarantee for the other keys?',
    },
    notes: {
      fr: 'Réponses : v̂ = 0,707·[7,4] ≈ [4,95 ; 2,83], e ≈ [−3,95 ; −2,83] ; comme β·‖k‖² = 1, la lecture q = k retombe exactement sur [1,0] — le dépassement du cas D disparaît. MAIS la correction s’écrit sur les DEUX lignes (k n’a aucun zéro) : les lectures q=[1,0] et q=[0,1] sont polluées. ‖k‖ = 1 garantit le remplacement exact sur CETTE clé ; l’isolation des autres vient de l’orthogonalité, pas de la norme. 10 minutes, binômes.',
      en: 'Answers: v̂ = 0.707·[7,4] ≈ [4.95, 2.83], e ≈ [−3.95, −2.83]; since β·‖k‖² = 1, the read q = k lands exactly on [1,0] — case D’s overshoot disappears. BUT the correction writes into BOTH rows (k has no zero): the reads q=[1,0] and q=[0,1] get polluted. ‖k‖ = 1 guarantees exact replacement on THIS key; isolation of the others comes from orthogonality, not from the norm. Ten minutes, pairs.',
    },
  },
};

assets['advanced-15'] = {
  "diagram": {
    "fr": "PROMPT : 8 tokens, chunks de 4          PRÉFILL (parallèle)\n┌──────── CHUNK 1 : t1..t4 ────────┐   ┌──────── CHUNK 2 : t5..t8 ────────┐\n│  M = tril(Q Kᵀ)   4×4            │   │  M = tril(Q Kᵀ)   4×4            │\n│    ┌1 . . .┐   « . » = masqué    │   │    ┌1 . . .┐                     │\n│    │0 1 . .│     (futur)         │   │    │0 1 . .│                     │\n│    │1 0 1 .│   « 0 » = q·k nul   │   │    │1 0 1 .│                     │\n│    └0 1 0 1┘     (autorisé)      │   │    └0 1 0 1┘                     │\n│  O = M·V + K·S₀                  │   │  O = M·V + K·S₄                  │\n└───────────────┬──────────────────┘   └───────────────┬──────────────────┘\n   S₀ = 0 ──────┤                            S₄ ───────┤\n                ▼  S₄ = S₀ + K₁ᵀV₁                     ▼  S₈ = S₄ + K₂ᵀV₂\n          S₄ = [[3,4],          ───SÉQUENTIEL───▶ S₈ = [[4,5],\n                [5,5]]           (1 seule passe)        [7,7]]\n\nDÉCODAGE : 1 token → M est 1×1, il ne reste que O = qᵀS  (aucun triangle)",
    "en": "PROMPT: 8 tokens, chunks of 4            PREFILL (parallel)\n┌──────── CHUNK 1 : t1..t4 ────────┐   ┌──────── CHUNK 2 : t5..t8 ────────┐\n│  M = tril(Q Kᵀ)   4×4            │   │  M = tril(Q Kᵀ)   4×4            │\n│    ┌1 . . .┐   “ . ” = masked    │   │    ┌1 . . .┐                     │\n│    │0 1 . .│     (future)        │   │    │0 1 . .│                     │\n│    │1 0 1 .│   “ 0 ” = zero q·k  │   │    │1 0 1 .│                     │\n│    └0 1 0 1┘     (allowed)       │   │    └0 1 0 1┘                     │\n│  O = M·V + K·S₀                  │   │  O = M·V + K·S₄                  │\n└───────────────┬──────────────────┘   └───────────────┬──────────────────┘\n   S₀ = 0 ──────┤                            S₄ ───────┤\n                ▼  S₄ = S₀ + K₁ᵀV₁                     ▼  S₈ = S₄ + K₂ᵀV₂\n          S₄ = [[3,4],          ──SEQUENTIAL──▶  S₈ = [[4,5],\n                [5,5]]           (one hop only)        [7,7]]\n\nDECODE: 1 token → M is 1×1, all that remains is O = qᵀS  (no triangle)"
  },
  "trace": {
    "fr": "8 tokens, d=2, chunk C=4, q_t = k_t, S₀ = [[0,0],[0,0]]\n  chunk 1 : k=[1,0],[0,1],[1,0],[0,1]   v=[2,3],[5,1],[1,1],[0,4]\n  chunk 2 : k=[1,0],[0,1],[1,0],[0,1]   v=[0,1],[2,2],[1,0],[0,0]\n\n── CHUNK 1 ───────────────────────────────────────────────────────\n  Q Kᵀ masqué en triangle inférieur (i lit j ≤ i) :\n      ┌1 0 0 0┐\n      │0 1 0 0│      les zéros au-dessus de la diagonale\n      │1 0 1 0│      sont la causalité, pas une valeur nulle\n      └0 1 0 1┘\n  O = M·V + K·S₀ ,  S₀=0 :\n    o₁=[2,3]  o₂=[5,1]  o₃=v₁+v₃=[3,4]  o₄=v₂+v₄=[5,5]\n  état sortant  S₄ = K₁ᵀV₁ = [[3,4],[5,5]]\n\n── CHUNK 2 (reçoit S₄, ne voit jamais v₁..v₄ individuellement) ────\n  terme inter-chunk : q₅ᵀS₄ = [3,4]   ;  q₆ᵀS₄ = [5,5]\n    o₅ = [3,4] + v₅        = [3,4]+[0,1] = [3,5]\n    o₆ = [5,5] + v₆        = [5,5]+[2,2] = [7,7]\n    o₇ = [3,4] + v₅+v₇     = [3,4]+[1,1] = [4,5]\n    o₈ = [5,5] + v₆+v₈     = [5,5]+[2,2] = [7,7]\n  S₈ = S₄ + K₂ᵀV₂ = [[3+1,4+1],[5+2,5+2]] = [[4,5],[7,7]]\n  ✅ o₅..o₈ sont EXACTEMENT ceux de la récurrence token par token\n\n── ❌ ERREUR 1 : oublier le terme d’état entrant ──────────────────\n  o₅ = v₅ = [0,1]  au lieu de [3,5] : le chunk 2 a perdu tout le prompt\n\n── ❌ ERREUR 2 : masque plein au lieu du triangle ─────────────────\n  o₅ inclurait v₇ : [3,4]+[0,1]+[1,0] = [4,5] ≠ [3,5]\n  le token 5 lit le token 7 → fuite du futur, invisible en préfill,\n  impossible à reproduire en décodage : la perplexité chute « trop bien »\n\nCONTRÔLE DE FORME : K(4×2)·Kᵀ(2×4) → M(4×4) ; M(4×4)·V(4×2) → O(4×2) ;\nK(4×2)·S(2×2) → (4×2). Mémoire temporaire du triangle = C² = 16, pas 4.",
    "en": "8 tokens, d=2, chunk C=4, q_t = k_t, S₀ = [[0,0],[0,0]]\n  chunk 1: k=[1,0],[0,1],[1,0],[0,1]   v=[2,3],[5,1],[1,1],[0,4]\n  chunk 2: k=[1,0],[0,1],[1,0],[0,1]   v=[0,1],[2,2],[1,0],[0,0]\n\n── CHUNK 1 ───────────────────────────────────────────────────────\n  Q Kᵀ masked to the lower triangle (i reads j ≤ i):\n      ┌1 0 0 0┐\n      │0 1 0 0│      the zeros above the diagonal are\n      │1 0 1 0│      causality, not a numerically null value\n      └0 1 0 1┘\n  O = M·V + K·S₀ , with S₀=0:\n    o₁=[2,3]  o₂=[5,1]  o₃=v₁+v₃=[3,4]  o₄=v₂+v₄=[5,5]\n  outgoing state  S₄ = K₁ᵀV₁ = [[3,4],[5,5]]\n\n── CHUNK 2 (receives S₄, never sees v₁..v₄ individually) ──────────\n  inter-chunk term: q₅ᵀS₄ = [3,4];   q₆ᵀS₄ = [5,5]\n    o₅ = [3,4] + v₅        = [3,4]+[0,1] = [3,5]\n    o₆ = [5,5] + v₆        = [5,5]+[2,2] = [7,7]\n    o₇ = [3,4] + v₅+v₇     = [3,4]+[1,1] = [4,5]\n    o₈ = [5,5] + v₆+v₈     = [5,5]+[2,2] = [7,7]\n  S₈ = S₄ + K₂ᵀV₂ = [[3+1,4+1],[5+2,5+2]] = [[4,5],[7,7]]\n  ✅ o₅..o₈ are EXACTLY those of the token-by-token recurrence\n\n── ❌ BUG 1: dropping the incoming-state term ─────────────────────\n  o₅ = v₅ = [0,1] instead of [3,5]: chunk 2 lost the whole prompt\n\n── ❌ BUG 2: full mask instead of the triangle ────────────────────\n  o₅ would include v₇: [3,4]+[0,1]+[1,0] = [4,5] ≠ [3,5]\n  token 5 reads token 7 → future leakage, invisible during prefill,\n  unreproducible at decode: perplexity drops “suspiciously well”\n\nSHAPE CHECK: K(4×2)·Kᵀ(2×4) → M(4×4); M(4×4)·V(4×2) → O(4×2);\nK(4×2)·S(2×2) → (4×2). Triangle scratch memory = C² = 16, not 4."
  },
  "table": {
    "title": {
      "fr": "Choisir C : le même calcul, deux régimes matériels",
      "en": "Choosing C: the same computation, two hardware regimes"
    },
    "headers": {
      "fr": [
        "Critère (8 tokens)",
        "Petit chunk, C=1",
        "Grand chunk, C=8"
      ],
      "en": [
        "Criterion (8 tokens)",
        "Small chunk, C=1",
        "Large chunk, C=8"
      ]
    },
    "rows": {
      "fr": [
        [
          "Transitions d’état séquentielles",
          "8 (aucun parallélisme)",
          "1 (un seul passage d’état)"
        ],
        [
          "Triangle temporaire en mémoire",
          "C² = 1 par chunk",
          "C² = 64 par chunk"
        ],
        [
          "Forme des matmuls envoyées au GPU",
          "vecteur × matrice, unités inactives",
          "matrice × matrice, unités saturées"
        ],
        [
          "Régime où c’est le bon choix",
          "décodage : 1 token à la fois",
          "préfill : prompt entier disponible"
        ]
      ],
      "en": [
        [
          "Sequential state transitions",
          "8 (no parallelism)",
          "1 (a single state hand-off)"
        ],
        [
          "Triangle scratch memory",
          "C² = 1 per chunk",
          "C² = 64 per chunk"
        ],
        [
          "Shape of matmuls sent to the GPU",
          "vector × matrix, units idle",
          "matrix × matrix, units saturated"
        ],
        [
          "Regime where it is the right pick",
          "decode: one token at a time",
          "prefill: full prompt available"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "Le préfill des 8 tokens construit un triangle 4×4 par chunk. Au décodage du token 9, quelle est la taille de ce triangle, et quelle partie du calcul disparaît complètement ?",
      "en": "Prefill over the 8 tokens builds a 4×4 triangle per chunk. When decoding token 9, what is the size of that triangle, and which part of the computation disappears entirely?"
    },
    {
      "fr": "La récurrence exige S₈ après S₄. Pourquoi ne peut-on pas lancer les 8 mises à jour en parallèle, et pourquoi le GPU est-il malgré tout sous-utilisé si on les fait strictement une par une ?",
      "en": "The recurrence requires S₈ after S₄. Why can the 8 updates not run in parallel, and why is the GPU nonetheless underused if you do them strictly one at a time?"
    },
    {
      "fr": "Passer de C=4 à C=2 sur ces 8 tokens : combien d’états intermédiaires faut-il transmettre, et les sorties o₅..o₈ changent-elles de valeur ? Justifiez avec les chiffres de la trace.",
      "en": "Move from C=4 to C=2 on these 8 tokens: how many intermediate states must be handed off, and do outputs o₅..o₈ change value? Justify with the numbers from the trace."
    },
    {
      "fr": "Dans le masque du chunk 1, l’entrée (ligne 3, colonne 4) vaut 0 alors que k₃·k₄ = 0 aussi. Ces deux zéros ont-ils la même cause ? Que se passerait-il si k₃·k₄ valait 1 ?",
      "en": "In the chunk-1 mask, entry (row 3, column 4) is 0 while k₃·k₄ = 0 as well. Do these two zeros have the same cause? What would happen if k₃·k₄ were 1?"
    },
    {
      "fr": "Le chunk 2 reçoit S₄ = [[3,4],[5,5]] et rien d’autre du passé. Reconstituez o₅ = [3,5] en séparant le terme entrant du terme local, puis dites ce que le chunk 2 ne peut plus savoir sur v₁ et v₃.",
      "en": "Chunk 2 receives S₄ = [[3,4],[5,5]] and nothing else from the past. Rebuild o₅ = [3,5] separating the incoming term from the local term, then say what chunk 2 can no longer know about v₁ and v₃."
    },
    {
      "fr": "Vous doublez C de 64 à 128 sur un GPU dont la SRAM est déjà pleine. Le triangle temporaire est en C² : par quel facteur augmente-t-il, et pourquoi le débit peut-il baisser alors qu’il y a moins de transitions ?",
      "en": "You double C from 64 to 128 on a GPU whose SRAM is already full. The scratch triangle scales as C²: by what factor does it grow, and why can throughput fall even though there are fewer transitions?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Le chunking est une approximation : on gagne de la vitesse en perdant un peu de précision. »",
        "en": "“Chunking is an approximation: you trade a little accuracy for speed.”"
      },
      "repair": {
        "fr": "La trace le contredit chiffre pour chiffre : o₅..o₈ valent [3,5],[7,7],[4,5],[7,7] avec chunks comme sans. C’est une réorganisation algébrique exacte. Ce qui change est le coût mémoire (C²) et le nombre de transitions, jamais le résultat.",
        "en": "The trace contradicts it digit for digit: o₅..o₈ are [3,5],[7,7],[4,5],[7,7] with or without chunks. It is an exact algebraic reordering. What changes is memory cost (C²) and transition count — never the result."
      }
    },
    {
      "claim": {
        "fr": "« Un chunk plus grand est toujours plus rapide, puisqu’il y a moins d’étapes séquentielles. »",
        "en": "“A bigger chunk is always faster, since there are fewer sequential steps.”"
      },
      "repair": {
        "fr": "Le triangle temporaire croît en C² : de C=64 à C=128, il est multiplié par 4. Dès qu’il déborde de la SRAM, le débit s’effondre malgré la réduction du nombre de transitions. L’optimum est matériel, pas mathématique.",
        "en": "The scratch triangle grows as C²: from C=64 to C=128 it is multiplied by 4. Once it spills out of SRAM, throughput collapses despite fewer transitions. The optimum is a hardware fact, not a mathematical one."
      }
    }
  ],
  "notes": [
    {
      "fr": "Faire chronométrer mentalement les deux phases : « combien de tokens en parallèle au préfill ? combien au décodage ? ». Tant que cette asymétrie n’est pas dite par un apprenant, le reste de la séance sonne comme une optimisation gratuite.",
      "en": "Have them mentally time both phases: “how many tokens in parallel at prefill? how many at decode?”. Until a learner states that asymmetry out loud, the rest of the session sounds like a gratuitous optimization."
    },
    {
      "fr": "Demander à quelqu’un d’exécuter les 8 mises à jour à voix haute, une par une. La lenteur ressentie fait le travail pédagogique mieux qu’un graphique de débit.",
      "en": "Ask someone to perform all 8 updates out loud, one at a time. The felt tedium does the teaching better than any throughput chart."
    },
    {
      "fr": "Découper le tableau physiquement en deux zones et interdire à la moitié droite de regarder la gauche autrement que par un post-it « S₄ ». Cette contrainte spatiale est ce que le code fait vraiment.",
      "en": "Physically split the board into two zones and forbid the right half from looking left except through a sticky note labeled “S₄”. That spatial constraint is exactly what the code does."
    },
    {
      "fr": "Effacer un zéro du triangle et faire chercher le bug par le groupe. La bonne réponse attendue n’est pas « le nombre est faux » mais « le token 5 a lu le futur, et l’entraînement s’en félicitera ».",
      "en": "Erase one zero from the triangle and have the group hunt the bug. The expected answer is not “the number is wrong” but “token 5 read the future, and training will happily reward it”."
    },
    {
      "fr": "Faire écrire S₄ sur un papier, retourner le tableau du chunk 1, puis demander de calculer o₅. Ce qu’ils réclameront spontanément est exactement l’information que l’état doit transporter.",
      "en": "Have them write S₄ on a slip, flip the chunk-1 board over, then ask for o₅. What they spontaneously demand is exactly the information the state must carry."
    },
    {
      "fr": "Faire calculer C² pour C = 16, 64, 128 et comparer à un budget SRAM annoncé. Terminer sur « il n’y a pas de bon C, il y a un bon C pour ce GPU » — c’est la seule conclusion honnête.",
      "en": "Have them compute C² for C = 16, 64, 128 and compare against a stated SRAM budget. Close on “there is no good C, there is a good C for this GPU” — the only honest conclusion."
    }
  ],
  problemNotes: [
    {
      fr: 'Chronométrer un vrai chat à main levée : « le premier mot met deux secondes, les suivants trente millisecondes — pourquoi ? ». La question du vécu utilisateur amorce mieux le beat que le vocabulaire préfill/décodage.',
      en: 'Time a real chat by show of hands: “the first word takes two seconds, the next ones thirty milliseconds — why?”. The lived-experience question primes the beat better than the prefill/decode vocabulary.',
    },
    {
      fr: 'Faire mimer la chaîne : huit apprenants, chacun ne calcule qu’après avoir reçu le papier du précédent. Pointer les sept qui attendent : « voilà le GPU ». L’image reste toute la séance.',
      en: 'Act out the chain: eight learners, each may compute only after receiving the previous one’s slip. Point at the seven who are waiting: “that is the GPU”. The image lasts the whole session.',
    },
    {
      fr: 'Demander : « que faudrait-il pour que la moitié droite du tableau travaille en même temps que la gauche ? ». Les propositions spontanées — copier le passé ? tout renvoyer ? — préparent la valeur d’un état unique S₄.',
      en: 'Ask: “what would it take for the right half of the board to work at the same time as the left?”. The spontaneous proposals — copy the past? resend everything? — set up the value of a single state S₄.',
    },
    {
      fr: 'Poser le piège avant la solution : « dans un bloc calculé d’un coup, qu’est-ce qui empêche t5 de lire t7 ? ». Réponse honnête : rien — sauf le masque. Laisser le malaise s’installer avant de montrer le triangle.',
      en: 'Set the trap before the solution: “in a block computed all at once, what stops t5 from reading t7?”. Honest answer: nothing — except the mask. Let the discomfort settle before showing the triangle.',
    },
    {
      fr: 'Écrire S₄ = [[3,4],[5,5]] au tableau et demander : « v₁ était [2,3] — où est-il ? ». Le silence est la leçon : il est dedans, mais plus séparable. Rappel explicite de la superposition de la session 13.',
      en: 'Write S₄ = [[3,4],[5,5]] on the board and ask: “v₁ was [2,3] — where is it?”. The silence is the lesson: it is in there, but no longer separable. An explicit callback to session 13’s superposition.',
    },
    {
      fr: 'Sonder : « chunk de 4, de 64, de 4 096 : qui dit mieux ? ». Faire voter pour un C avant d’exposer le compromis — voter force chacun à choisir un critère, et les critères divergents font le débat du beat.',
      en: 'Poll: “chunk of 4, of 64, of 4,096: any advance?”. Have them vote for a C before exposing the trade-off — voting forces everyone to pick a criterion, and the diverging criteria fuel the beat’s debate.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : le triangle devient 1×1, c’est-à-dire trivial — il ne reste que la lecture d’état O = qᵀS plus le terme local. Toute la machinerie chunkwise est une optimisation du préfill ; le décodage n’en profite pas. Erreur attendue : « un 4×4 avec du padding ».',
      en: 'Answer: the triangle becomes 1×1, i.e. trivial — only the state read O = qᵀS plus the local term remains. The whole chunkwise machinery is a prefill optimization; decode gains nothing from it. Expected wrong answer: “a 4×4 with padding”.',
    },
    {
      fr: 'Réponse : les mises à jour d’état forment une chaîne — les paralléliser telles quelles changerait le résultat ; mais une par une, chaque pas n’offre qu’un produit vecteur-matrice et les unités matricielles restent inoccupées. Nuance à exiger : le GPU n’est pas « lent », il est inoccupé.',
      en: 'Answer: the state updates form a chain — parallelizing them as-is would change the result; but one at a time, each step offers only a vector-matrix product and the matrix units sit idle. Nuance to demand: the GPU is not “slow”, it is idle.',
    },
    {
      fr: 'Réponse : chunks {1-2}{3-4}{5-6}{7-8} → transmettre S₂, S₄, S₆, soit trois passages au lieu d’un ; o₅..o₈ = [3,5],[7,7],[4,5],[7,7], inchangés — le chunking est exact, seule l’exécution change. Erreur attendue : « retrouver » des écarts d’arrondi imaginaires.',
      en: 'Answer: chunks {1-2}{3-4}{5-6}{7-8} → hand off S₂, S₄, S₆, three passes instead of one; o₅..o₈ = [3,5],[7,7],[4,5],[7,7], unchanged — chunking is exact, only the execution changes. Expected wrong answer: “finding” imaginary rounding differences.',
    },
    {
      fr: 'Réponse : causes différentes — (3,4) est au-dessus de la diagonale, interdite par la causalité ; k₃·k₄ = 0 est un zéro CALCULÉ qui avait le droit d’être non nul. Si k₃·k₄ valait 1, la case (4,3) — sous la diagonale — deviendrait 1, mais (3,4) resterait masquée. Erreur attendue : « c’est zéro partout, même chose ».',
      en: 'Answer: different causes — (3,4) sits above the diagonal, forbidden by causality; k₃·k₄ = 0 is a COMPUTED zero that was allowed to be nonzero. If k₃·k₄ were 1, cell (4,3) — below the diagonal — would become 1, but (3,4) would stay masked. Expected wrong answer: “it is zero everywhere, same thing”.',
    },
    {
      fr: 'Réponse : o₅ = q₅ᵀS₄ + v₅ = [3,4] + [0,1] = [3,5] — terme hérité plus terme local. Le chunk 2 ne peut plus savoir COMMENT [3,4] se décompose entre v₁ et v₃ : l’attribution est perdue à la frontière (superposition, session 13). Erreur attendue : croire v₁ et v₃ récupérables « quelque part » dans S₄.',
      en: 'Answer: o₅ = q₅ᵀS₄ + v₅ = [3,4] + [0,1] = [3,5] — inherited term plus local term. Chunk 2 can no longer know HOW [3,4] decomposes into v₁ and v₃: attribution is lost at the boundary (superposition, session 13). Expected wrong answer: believing v₁ and v₃ are recoverable “somewhere” in S₄.',
    },
    {
      fr: 'Réponse : C² passe de 4 096 à 16 384 — ×4 pour un doublement. Si la SRAM déborde, le triangle migre vers la mémoire lente et chaque accès coûte un ordre de grandeur de plus : le débit chute malgré deux fois moins de transitions. Erreur attendue : raisonner en FLOPs seuls, sans hiérarchie mémoire.',
      en: 'Answer: C² goes from 4,096 to 16,384 — ×4 for one doubling. If SRAM overflows, the triangle spills into slow memory and every access costs an order of magnitude more: throughput drops despite half the transitions. Expected wrong answer: reasoning in FLOPs alone, without the memory hierarchy.',
    },
  ],
  conceptVisuals: {
    1: {
      body: {
        fr: 'récurrence naïve : 8 pas séquentiels\nt1 ▶ t2 ▶ t3 ▶ t4 ▶ t5 ▶ t6 ▶ t7 ▶ t8    GPU : ~1 token utile/pas\n\nchunking C=4 : 2 pas séquentiels\n┌ t1 t2 t3 t4 ┐ ──S₄──▶ ┌ t5 t6 t7 t8 ┐   GPU : 4 tokens/pas\n└ en parallèle┘         └ en parallèle┘\n\nla dépendance demeure (S₈ après S₄) —\nmais elle ne porte plus chaque token',
        en: 'naive recurrence: 8 sequential steps\nt1 ▶ t2 ▶ t3 ▶ t4 ▶ t5 ▶ t6 ▶ t7 ▶ t8    GPU: ~1 useful token/step\n\nchunking C=4: 2 sequential steps\n┌ t1 t2 t3 t4 ┐ ──S₄──▶ ┌ t5 t6 t7 t8 ┐   GPU: 4 tokens/step\n└ in parallel ┘         └ in parallel ┘\n\nthe dependency remains (S₈ after S₄) —\nbut it no longer carries every token',
      },
      note: {
        fr: 'Faire compter les flèches ▶ de chaque régime : 7 contre 1. Puis demander ce que devient ce compte pour 8 000 tokens et C = 64 — la division du chemin critique est la seule chose que le chunking achète.',
        en: 'Have the ▶ arrows counted in each regime: 7 versus 1. Then ask what the count becomes for 8,000 tokens and C = 64 — dividing the critical path is the only thing chunking buys.',
      },
    },
    3: {
      body: {
        fr: '        colonne j (token lu)\n          1  2  3  4\n   ligne ┌1  .  .  .┐    « . » au-dessus de la diagonale :\n   i     │0  1  .  .│    interdit — c’est le futur\n  (token │1  0  1  .│\n   lisant└0  1  0  1┘    « 0 » en dessous : autorisé,\n                          produit scalaire nul\n\n  deux zéros visuellement proches, deux causes distinctes',
        en: '        column j (token read)\n          1  2  3  4\n    row  ┌1  .  .  .┐    “ . ” above the diagonal:\n    i    │0  1  .  .│    forbidden — that is the future\n (reading│1  0  1  .│\n  token) └0  1  0  1┘    “ 0 ” below: allowed,\n                          just a zero dot product\n\n  two visually similar zeros, two distinct causes',
      },
      note: {
        fr: 'Faire colorier les deux familles de zéros en deux couleurs avant d’énoncer la règle. Le contrôle « Ces deux zéros ont-ils la même cause ? » revient exactement là-dessus — cette diapositive est sa préparation.',
        en: 'Have the two families of zeros colored differently before stating the rule. The check “do these two zeros share a cause?” returns exactly here — this slide is its preparation.',
      },
    },
    5: {
      body: {
        fr: '   C      transitions (8/C)     triangle C²\n   1             8                    1\n   2             4                    4\n   4             2                   16\n   8             1                   64\n\n transitions ÷2  ⇔  triangle ×4\n l’optimum : le plus grand C dont le triangle tient en SRAM',
        en: '   C      transitions (8/C)     triangle C²\n   1             8                    1\n   2             4                    4\n   4             2                   16\n   8             1                   64\n\n transitions ÷2  ⇔  triangle ×4\n the optimum: the largest C whose triangle still fits in SRAM',
      },
      note: {
        fr: 'Faire prolonger la table jusqu’à C = 128 et donner un budget SRAM fictif (p. ex. 8 192 cases) : le groupe doit trouver seul le C qui déborde. La règle finale s’énonce alors sans aide.',
        en: 'Have the table extended to C = 128 with a fictional SRAM budget (e.g. 8,192 cells): the group must find on its own which C overflows. The final rule then states itself.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Refaites la trace complète avec C = 2 : chunks {t1,t2}{t3,t4}{t5,t6}{t7,t8}.\n\n1. Avant calcul : combien de passages d’état, et de quelle taille chacun ?\n2. Calculez S₂, S₄, S₆, puis vérifiez o₅..o₈ contre la trace en C = 4.\n3. Concluez : qu’est-ce qui a changé, et qu’est-ce qui n’a pas le droit de changer ?',
      en: 'Redo the full trace with C = 2: chunks {t1,t2}{t3,t4}{t5,t6}{t7,t8}.\n\n1. Before computing: how many state hand-offs, and of what size each?\n2. Compute S₂, S₄, S₆, then check o₅..o₈ against the C = 4 trace.\n3. Conclude: what changed, and what is not allowed to change?',
    },
    notes: {
      fr: 'Réponses : trois passages (S₂, S₄, S₆), chacun 2×2 — la taille de l’état ne dépend pas de C. S₂ = [[2,3],[5,1]] ; S₄ = [[3,4],[5,5]] (identique à la trace) ; S₆ = [[3,5],[7,7]]. o₅..o₈ = [3,5],[7,7],[4,5],[7,7] — inchangés : le chunking est exact (erreur fréquente 1). Ce qui change : le nombre de transitions et la taille des triangles (quatre 2×2 au lieu de deux 4×4). Idée fausse attendue : chercher des écarts d’arrondi. 12 minutes, binômes.',
      en: 'Answers: three hand-offs (S₂, S₄, S₆), each 2×2 — state size does not depend on C. S₂ = [[2,3],[5,1]]; S₄ = [[3,4],[5,5]] (identical to the trace); S₆ = [[3,5],[7,7]]. o₅..o₈ = [3,5],[7,7],[4,5],[7,7] — unchanged: chunking is exact (common error 1). What changes: transition count and triangle sizes (four 2×2 instead of two 4×4). Expected misconception: hunting for rounding differences. Twelve minutes, pairs.',
    },
  },
};

assets['advanced-16'] = {
  "diagram": {
    "fr": "état hérité   S_{t−1} = [[2 ; 3],\n                            [5 ; 1]]\n      │\n      ▼\n┌──────────────────────────┐   α_t = 0,8   ① DÉCROISSANCE\n│  S′ = α_t · S_{t−1}      │   (porte, dépend du token)\n└──────────────────────────┘\n      │   S′ = [[1,6 ; 2,4],\n      ▼         [4,0 ; 0,8]]\n┌──────────────────────────┐   v̂ = S′ᵀk = [1,6 ; 2,4]\n│  ② LIRE / COMPARER       │   e  = v − v̂ = [7,4 ; 6,6]\n└──────────────────────────┘   (k=[1,0], v=[9,9])\n      │\n      ▼\n┌──────────────────────────┐   β_t = 0,5   ③ PORTE D’ÉCRITURE\n│  S_t = S′ + β_t k eᵀ     │   0 → ignorer, 1 → corriger à fond\n└──────────────────────────┘\n      │\n      ▼   S_t = [[5,3 ; 5,7],\n              [4,0 ; 0,8]]     demi-vie à α=0,8 ≈ 3,1 tokens\nDEUX PORTES INDÉPENDANTES : α = ce que je garde, β = ce que j’inscris",
    "en": "inherited state   S_{t−1} = [[2,3],\n                                [5,1]]\n      │\n      ▼\n┌──────────────────────────┐   α_t = 0.8   ① DECAY\n│  S′ = α_t · S_{t−1}      │   (gate, token-dependent)\n└──────────────────────────┘\n      │   S′ = [[1.6, 2.4],\n      ▼         [4.0, 0.8]]\n┌──────────────────────────┐   v̂ = S′ᵀk = [1.6, 2.4]\n│  ② READ / COMPARE        │   e  = v − v̂ = [7.4, 6.6]\n└──────────────────────────┘   (k=[1,0], v=[9,9])\n      │\n      ▼\n┌──────────────────────────┐   β_t = 0.5   ③ WRITE GATE\n│  S_t = S′ + β_t k eᵀ     │   0 → ignore, 1 → correct fully\n└──────────────────────────┘\n      │\n      ▼   S_t = [[5.3, 5.7],\n              [4.0, 0.8]]      half-life at α=0.8 ≈ 3.1 tokens\nTWO INDEPENDENT GATES: α = what I keep, β = what I write"
  },
  "trace": {
    "fr": "S₀ = [[2 ; 3],[5 ; 1]]   (état hérité des séances 13-14)\n\n── A. Décroissance seule, α = 0,8, aucune écriture ────────────────\n  t+1 : S = 0,8·S₀        = [[1,60 ; 2,40],[4,00 ; 0,80]]\n  t+2 : S = 0,8·S        = [[1,28 ; 1,92],[3,20 ; 0,64]]\n  la trace de valeur 1 suit 1 → 0,80 → 0,64 → 0,512 …\n  demi-vie : ln(0,5)/ln(0,8) = 3,106 → ≈ 3,1 tokens   ✅ borne mesurable\n\n── B. Décroissance PUIS correction, α=0,8 β=0,5, k=[1,0] v=[9,9] ──\n  S′  = [[1,60 ; 2,40],[4,00 ; 0,80]]\n  v̂   = S′ᵀk = [1,60 ; 2,40]\n  e   = [9−1,60 ; 9−2,40] = [7,40 ; 6,60]\n  β k eᵀ = [[3,70 ; 3,30],[0 ; 0]]\n  S₁  = [[5,30 ; 5,70],[4,00 ; 0,80]]\n  lecture q=[1,0] → [5,30 ; 5,70]   ❌ pas [9,9]\n  erreur résiduelle = [3,70 ; 3,30] = exactement (1−β)·e   ✅ prévisible\n  ligne 2 : jamais écrite, mais décrue de 0,8 → l’oubli, lui, est GLOBAL\n\n── C. ❌ Porte non bornée, α = 1,05 ────────────────────────────────\n  1,05⁴⁰ ≈ 7,0   ;   1,05¹⁰⁰ ≈ 131,5\n  sans écriture, l’état diverge : le bornage de α dans [0,1] n’est pas\n  cosmétique, c’est ce qui rend la récurrence stable sur 100 000 tokens\n\n── D. ❌ Ordre inversé : corriger PUIS décroître ───────────────────\n  S = 0,8·([[2 ; 3],[5 ; 1]] + 0,5·k(v−S₀ᵀk)ᵀ) = 0,8·[[5,5 ; 6,0],[5 ; 1]]\n    = [[4,40 ; 4,80],[4,00 ; 0,80]]  ≠  [[5,30 ; 5,70],[4,00 ; 0,80]]\n  la correction fraîche subit un oubli qu’elle n’a pas vécu : même\n  formule, autre modèle. L’ordre est une décision d’architecture.\n\nCONTRÔLE D’UNITÉS : α et β sont des scalaires SANS unité ; e est dans\nl’unité de v ; α·S et βk eᵀ sont donc homogènes à S. Un α négatif ferait\nosciller le signe de la mémoire — d’où la borne, pas seulement |α|≤1.",
    "en": "S₀ = [[2,3],[5,1]]   (state inherited from sessions 13-14)\n\n── A. Decay only, α = 0.8, no write ───────────────────────────────\n  t+1 : S = 0.8·S₀        = [[1.60, 2.40],[4.00, 0.80]]\n  t+2 : S = 0.8·S         = [[1.28, 1.92],[3.20, 0.64]]\n  a trace of value 1 follows 1 → 0.80 → 0.64 → 0.512 …\n  half-life: ln(0.5)/ln(0.8) = 3.106 → ≈ 3.1 tokens   ✅ measurable bound\n\n── B. Decay THEN correction, α=0.8 β=0.5, k=[1,0] v=[9,9] ─────────\n  S′  = [[1.60, 2.40],[4.00, 0.80]]\n  v̂   = S′ᵀk = [1.60, 2.40]\n  e   = [9−1.60, 9−2.40] = [7.40, 6.60]\n  β k eᵀ = [[3.70, 3.30],[0, 0]]\n  S₁  = [[5.30, 5.70],[4.00, 0.80]]\n  read q=[1,0] → [5.30, 5.70]   ❌ not [9,9]\n  residual error = [3.70, 3.30] = exactly (1−β)·e   ✅ predictable\n  row 2: never written, yet decayed by 0.8 → forgetting is GLOBAL\n\n── C. ❌ Unbounded gate, α = 1.05 ──────────────────────────────────\n  1.05⁴⁰ ≈ 7.0   ;   1.05¹⁰⁰ ≈ 131.5\n  with no write at all the state diverges: bounding α to [0,1] is not\n  cosmetic, it is what keeps the recurrence stable over 100,000 tokens\n\n── D. ❌ Reversed order: correct THEN decay ────────────────────────\n  S = 0.8·([[2,3],[5,1]] + 0.5·k(v−S₀ᵀk)ᵀ) = 0.8·[[5.5, 6.0],[5,1]]\n    = [[4.40, 4.80],[4.00, 0.80]]  ≠  [[5.30, 5.70],[4.00, 0.80]]\n  the fresh correction suffers a decay it never lived through: same\n  formula, different model. Ordering is an architectural decision.\n\nUNIT CHECK: α and β are UNITLESS scalars; e carries the units of v;\nso α·S and βk eᵀ are both homogeneous with S. A negative α would flip\nthe sign of memory each step — hence the bound, not merely |α|≤1."
  },
  "table": {
    "title": {
      "fr": "Régimes de la porte de décroissance et durée utile de la mémoire",
      "en": "Decay-gate regimes and the useful lifetime of memory"
    },
    "headers": {
      "fr": [
        "α_t",
        "Demi-vie (tokens)",
        "Comportement et risque"
      ],
      "en": [
        "α_t",
        "Half-life (tokens)",
        "Behaviour and risk"
      ]
    },
    "rows": {
      "fr": [
        [
          "0,99",
          "≈ 69",
          "quasi-rétention : interférence accumulée, saturation"
        ],
        [
          "0,80",
          "≈ 3,1",
          "oubli rapide : bon pour un contexte local, perd le début"
        ],
        [
          "0,50",
          "1,0",
          "mémoire de travail : ne retient guère plus que le token précédent"
        ],
        [
          "1,05",
          "aucune (divergence)",
          "×7 en 40 tokens, ×131 en 100 : NaN quasi assuré"
        ]
      ],
      "en": [
        [
          "0.99",
          "≈ 69",
          "near-retention: accumulated interference, saturation"
        ],
        [
          "0.80",
          "≈ 3.1",
          "fast forgetting: good for local context, drops the opening"
        ],
        [
          "0.50",
          "1.0",
          "working memory: barely holds more than the previous token"
        ],
        [
          "1.05",
          "none (divergence)",
          "×7 over 40 tokens, ×131 over 100: NaN nearly certain"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "Un document change de sujet au token 500 mais la mémoire garde les associations des 500 premiers. Décrivez une erreur de génération concrète que cela produit, puis dites quel mécanisme de la séance la corrige.",
      "en": "A document changes topic at token 500 but memory keeps the associations of the first 500. Describe one concrete generation error this produces, then name the mechanism from this session that fixes it."
    },
    {
      "fr": "Avec α = 0,8, une trace vaut 0,64 après deux pas. Combien de tokens pour qu’elle passe sous 0,1, et comment retrouvez-vous la demi-vie 3,1 à partir de α seul ?",
      "en": "With α = 0.8, a trace is 0.64 after two steps. How many tokens until it falls below 0.1, and how do you recover the 3.1 half-life from α alone?"
    },
    {
      "fr": "Sur l’état décru S′ = [[1,6 ; 2,4],[4 ; 0,8]] avec e = [7,4 ; 6,6], donnez S pour β=0 puis β=1. Quel token du texte justifierait chacun de ces deux réglages ?",
      "en": "On the decayed state S′ = [[1.6, 2.4],[4, 0.8]] with e = [7.4, 6.6], give S for β=0 then β=1. Which kind of token in the text would justify each of those two settings?"
    },
    {
      "fr": "Deux implémentations partent de S₀ = [[2 ; 3],[5 ; 1]] avec α=0,8, β=0,5, k=[1,0], v=[9,9]. L’une décroît puis corrige : [[5,30 ; 5,70],[4,00 ; 0,80]]. L’autre corrige puis décroît : [[4,40 ; 4,80],[4,00 ; 0,80]]. Un seul détail change — lequel ? Pourquoi un rapport qui écrit « S = αS + βk eᵀ » sans préciser l’ordre est-il irreproductible ?",
      "en": "Two implementations start from S₀ = [[2,3],[5,1]] with α=0.8, β=0.5, k=[1,0], v=[9,9]. One decays then corrects: [[5.30, 5.70],[4.00, 0.80]]. The other corrects then decays: [[4.40, 4.80],[4.00, 0.80]]. Only one detail changed — which? Why is a report writing “S = αS + βk eᵀ” without stating the order irreproducible?"
    },
    {
      "fr": "La taille de S reste 2×2 dans toute la séance. À α=0,99, la demi-vie d’une trace vaut ≈ 69 tokens ; à α=0,80, ≈ 3,1. Qu’est-ce qui a changé si ce n’est pas la capacité physique ? Reformulez « contexte de 1 M de tokens » en une phrase contenant une demi-vie.",
      "en": "The size of S stays 2×2 throughout the session. At α=0.99 a trace’s half-life is ≈ 69 tokens; at α=0.80, ≈ 3.1. What changed if not physical capacity? Restate “1 M token context” as one sentence containing a half-life."
    },
    {
      "fr": "Mamba et Gated DeltaNet ont tous deux un état récurrent et des contrôles dépendants de l’entrée. Nommez une chose que fait l’étape lire-comparer (v̂ = S′ᵀk, e = v − v̂) et que « état récurrent + porte » ne suffit pas à décrire.",
      "en": "Mamba and Gated DeltaNet both keep recurrent state with input-dependent controls. Name one thing the read-and-compare step does (v̂ = S′ᵀk, e = v − v̂) that “recurrent state + gate” alone does not describe."
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Oublier fait perdre de l’information, donc il faut garder α le plus près possible de 1. »",
        "en": "“Forgetting loses information, so α should be kept as close to 1 as possible.”"
      },
      "repair": {
        "fr": "À α=0,99 la demi-vie est ≈ 69 tokens : les vieilles associations restent et se superposent aux nouvelles — c’est exactement l’interférence de la séance 13. La décroissance libère de la capacité ; elle ne détruit pas une mémoire par ailleurs infinie.",
        "en": "At α=0.99 the half-life is ≈ 69 tokens: old associations stay and superpose on new ones — precisely the session-13 interference. Decay frees capacity; it does not destroy an otherwise infinite memory."
      }
    },
    {
      "claim": {
        "fr": "« Gated DeltaNet, c’est Mamba avec un autre nom. »",
        "en": "“Gated DeltaNet is just Mamba under another name.”"
      },
      "repair": {
        "fr": "Le parallèle est conceptuel : état récurrent + contrôles dépendants de l’entrée. Mais l’étape v̂ = S′ᵀk puis e = v − v̂ suppose une lecture associative de l’état, ce que « modèle d’état » ne dit pas. Même famille de motivations, équations distinctes.",
        "en": "The parallel is conceptual: recurrent state plus input-dependent controls. But the v̂ = S′ᵀk then e = v − v̂ step assumes an associative read of the state, which “state-space model” does not entail. Same family of motivations, distinct equations."
      }
    }
  ],
  "notes": [
    {
      "fr": "Ne pas présenter l’oubli comme une contrainte technique. Demander d’abord un exemple vécu où se souvenir de tout serait nuisible (un changement d’adresse, une correction dans un mail). Le mécanisme se justifie ensuite tout seul.",
      "en": "Do not present forgetting as a technical constraint. First ask for a lived example where remembering everything would hurt (a change of address, a correction in an email thread). The mechanism then justifies itself."
    },
    {
      "fr": "Faire calculer 0,8ⁿ à la calculatrice jusqu’à passer sous 0,1, puis introduire la demi-vie comme raccourci. L’ordre inverse — formule d’abord — ne laisse aucune trace mémorielle.",
      "en": "Have them punch 0.8ⁿ into a calculator until it drops below 0.1, then introduce half-life as the shortcut. The reverse order — formula first — leaves no memory trace."
    },
    {
      "fr": "Poser β=0 et β=1 sur un même exemple et faire chercher un token réel du corpus pour chacun. Tant que β reste un nombre abstrait, la « porte » n’est qu’un mot.",
      "en": "Set β=0 and β=1 on the same example and have them find a real corpus token for each. As long as β stays an abstract number, “gate” is just a word."
    },
    {
      "fr": "Écrire les deux ordres d’opérations au tableau sans dire lequel est le bon, faire calculer les deux, puis révéler l’écart 5,30 contre 4,40. C’est le moment où « détail d’implémentation » cesse d’être une excuse.",
      "en": "Write both operation orders on the board without saying which is right, have both computed, then reveal the 5.30 versus 4.40 gap. That is when “implementation detail” stops being an excuse."
    },
    {
      "fr": "Faire traduire un argument marketing de contexte long en demi-vie estimée. Exercice court, effet durable : ils ne reliront plus jamais une annonce de « contexte » de la même façon.",
      "en": "Have them translate a long-context marketing claim into an estimated half-life. Short exercise, lasting effect: they will never read a “context length” announcement the same way."
    },
    {
      "fr": "Sur Mamba, résister à la tentation d’unifier. Demander explicitement « qu’est-ce que l’un fait que l’autre ne fait pas ? » et accepter un « je ne sais pas » collectif plutôt qu’une analogie fausse qu’ils répéteront.",
      "en": "On Mamba, resist the urge to unify. Ask explicitly “what does one do that the other does not?” and accept a collective “we don’t know” rather than a false analogy they will go on repeating."
    }
  ],
  problemNotes: [
    {
      fr: 'Ouvrir sur l’exemple vécu avant tout mécanisme : « votre interlocuteur a déménagé — que faites-vous de l’ancienne adresse ? ». La salle répond « je l’oublie » sans hésiter ; noter que personne ne considère cela comme une perte.',
      en: 'Open with the lived example before any mechanism: “your contact moved house — what do you do with the old address?”. The room answers “forget it” without hesitating; note that nobody counts that as a loss.',
    },
    {
      fr: 'Demander : « l’oubli doit-il aller à la même vitesse dans un SMS et dans un contrat ? ». Le non unanime justifie la porte APPRISE avant même d’en écrire la formule.',
      en: 'Ask: “should forgetting run at the same speed in a text message and in a contract?”. The unanimous no justifies the LEARNED gate before its formula is even written.',
    },
    {
      fr: 'Faire chercher deux tokens réels : un qui ne mérite pas d’écrire (« le ») et un qui l’exige (« en fait, le prix est passé à 9 »). Les deux exemples serviront de bornes β≈0 et β=1 pour tout le beat.',
      en: 'Have two real tokens found: one that deserves no write (“the”) and one that demands it (“actually, the price moved to 9”). The two examples serve as the β≈0 and β=1 anchors for the whole beat.',
    },
    {
      fr: 'Annoncer le chiffre avant l’explication : « 5 % d’écart sur α, et l’état est multiplié par 131 en 100 tokens ». Laisser l’énormité s’installer, puis demander d’où elle vient — la géométrie de l’exponentielle fait le travail.',
      en: 'Announce the number before the explanation: “5% off on α, and the state is multiplied by 131 within 100 tokens”. Let the enormity land, then ask where it comes from — exponential geometry does the work.',
    },
    {
      fr: 'Écrire au tableau « S : 2×2 hier, 2×2 aujourd’hui » et demander ce qui a bien pu changer. Le paradoxe apparent (même taille, autre mémoire) est l’accroche du beat — ne pas le résoudre trop vite.',
      en: 'Write “S: 2×2 yesterday, 2×2 today” on the board and ask what could possibly have changed. The apparent paradox (same size, different memory) is the beat’s hook — do not resolve it too fast.',
    },
    {
      fr: 'Afficher les deux argumentaires marketing (SSM / delta) côte à côte, mots identiques surlignés. Demander : « peut-on choisir sur cette base ? ». Le non collectif motive la recherche de la différence d’équation.',
      en: 'Show both marketing pitches (SSM / delta) side by side with identical words highlighted. Ask: “can you choose on this basis?”. The collective no motivates hunting for the equation-level difference.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse attendue : le nouveau sujet hérite d’associations de l’ancien — p. ex. un personnage disparu qui resurgit dans la génération ; le mécanisme correcteur est la porte de décroissance α. Erreur attendue : invoquer la règle delta seule — elle corrige une clé à la fois, pas l’accumulation globale.',
      en: 'Expected answer: the new topic inherits associations from the old one — e.g. a departed character resurfacing in generation; the corrective mechanism is the decay gate α. Expected wrong answer: invoking the delta rule alone — it corrects one key at a time, not global accumulation.',
    },
    {
      fr: 'Réponse : 0,8ⁿ < 0,1 → n = 11 tokens depuis l’écriture ; demi-vie = ln(0,5)/ln(0,8) = 3,106. Erreur attendue : raisonner linéairement (« encore deux fois deux pas ») sur un processus géométrique — renvoyer à la courbe du support visuel.',
      en: 'Answer: 0.8ⁿ < 0.1 → n = 11 tokens since the write; half-life = ln(0.5)/ln(0.8) = 3.106. Expected wrong answer: linear reasoning (“two more double-steps”) on a geometric process — point back to the visual-support curve.',
    },
    {
      fr: 'Réponse : β=0 → S = S′, aucune écriture (token redondant, « le ») ; β=1 → ligne 1 = [1,6+7,4 ; 2,4+6,6] = [9 ; 9] exactement (correction critique). Erreur attendue : appliquer la correction aussi à la ligne 2 — k = [1,0] ne la sélectionne pas.',
      en: 'Answer: β=0 → S = S′, no write (redundant token, “the”); β=1 → row 1 = [1.6+7.4, 2.4+6.6] = [9, 9] exactly (critical correction). Expected wrong answer: applying the correction to row 2 as well — k = [1,0] does not select it.',
    },
    {
      fr: 'Réponse : seul l’ORDRE change — décroître puis corriger contre corriger puis décroître ; dans le second cas la correction fraîche subit un oubli qu’elle n’a pas vécu. Sans l’ordre, « S = αS + βk eᵀ » ne dit ni ce que voit la lecture (S ou S′) ni qui subit α : les nombres sont irreproductibles. Erreur attendue : « les deux finissent par converger ».',
      en: 'Answer: only the ORDER changes — decay-then-correct versus correct-then-decay; in the second, the fresh correction suffers a decay it never lived through. Without the order, “S = αS + βk eᵀ” says neither what the read sees (S or S′) nor who undergoes α: the numbers are irreproducible. Expected wrong answer: “both eventually converge”.',
    },
    {
      fr: 'Réponse : la durée utile a changé, pas la capacité physique — demi-vie 69 contre 3,1 tokens. Reformulation attendue : « le contexte affiche 1 M de tokens, mais une trace non réécrite y survit ~69 tokens à α=0,99 ». Erreur attendue : répondre en gigaoctets.',
      en: 'Answer: the useful lifetime changed, not the physical capacity — half-life 69 versus 3.1 tokens. Expected restatement: “the context advertises 1 M tokens, but an unrewritten trace survives ~69 tokens at α=0.99”. Expected wrong answer: answering in gigabytes.',
    },
    {
      fr: 'Réponse : la lecture associative de l’état suivie de l’écriture de l’erreur — un simple « état récurrent + porte » décrit aussi un filtre qui ne lit jamais sa mémoire. Erreur attendue : répondre par un écart de performance rapporté plutôt que par une différence de mécanisme.',
      en: 'Answer: the associative read of the state followed by writing the error — a bare “recurrent state + gate” also describes a filter that never reads its memory. Expected wrong answer: answering with a reported performance gap instead of a mechanism difference.',
    },
  ],
  conceptVisuals: {
    1: {
      body: {
        fr: 'trace d’une écriture de valeur 1, sans réécriture (α = 0,8)\n\n1,00 ●\n0,80 │  ●\n0,64 │     ●\n0,51 │        ●\n     │           ●\n     │              ●  …\n0,10 ┤─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ● ─   franchi vers 11 tokens\n     └────────────────────────▶ tokens\n\ndemi-vie = ln(0,5)/ln(α) ≈ 3,1 tokens',
        en: 'trace of a value-1 write, never rewritten (α = 0.8)\n\n1.00 ●\n0.80 │  ●\n0.64 │     ●\n0.51 │        ●\n     │           ●\n     │              ●  …\n0.10 ┤─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ● ─   crossed around 11 tokens\n     └────────────────────────▶ tokens\n\nhalf-life = ln(0.5)/ln(α) ≈ 3.1 tokens',
      },
      note: {
        fr: 'Faire vérifier le point 0,10 à la calculatrice (0,8¹¹ ≈ 0,086) puis refaire la courbe de tête pour α = 0,99 : elle devient presque plate — c’est la ligne « quasi-rétention » de la table des régimes.',
        en: 'Have the 0.10 point checked on a calculator (0.8¹¹ ≈ 0.086), then re-sketch the curve mentally for α = 0.99: it goes nearly flat — the regime table’s “near-retention” row.',
      },
    },
    3: {
      body: {
        fr: 'même formule, deux ordres, deux modèles\n\n① décroître → corriger : S₁ = α·S₀ + β k e′ᵀ → [[5,30 ; 5,70],…]\n② corriger → décroître : S₁ = α·(S₀ + β k eᵀ) → [[4,40 ; 4,80],…]\n                                   ↑\n                 en ②, la correction fraîche subit\n                 un oubli qu’elle n’a pas vécu',
        en: 'same formula, two orders, two models\n\n① decay → correct : S₁ = α·S₀ + β k e′ᵀ → [[5.30, 5.70],…]\n② correct → decay : S₁ = α·(S₀ + β k eᵀ) → [[4.40, 4.80],…]\n                                  ↑\n                in ②, the fresh correction suffers\n                a decay it never lived through',
      },
      note: {
        fr: 'Préciser que e′ est l’erreur mesurée sur l’état décru S′, e celle mesurée sur S₀ : les deux ordres changent aussi ce que voit la lecture. Faire cocher dans un pseudo-code réel où se joue la différence.',
        en: 'Point out that e′ is the error measured on the decayed state S′, e the one measured on S₀: the two orders also change what the read sees. Have the difference located in a real pseudo-code listing.',
      },
    },
    4: {
      body: {
        fr: 'α           0,50           0,80           0,99\n            │              │              │\ndemi-vie    1 token        3,1 tokens     69 tokens\n            mémoire de     contexte       quasi-rétention,\n            travail        local          interférence accumulée\n\n« contexte 1 M de tokens » sans demi-vie :\nla longueur du papier, pas celle de la mémoire',
        en: 'α           0.50           0.80           0.99\n            │              │              │\nhalf-life   1 token        3.1 tokens     69 tokens\n            working        local          near-retention,\n            memory         context        accumulated interference\n\n“1 M token context” without a half-life:\nthe length of the paper, not of the memory',
      },
      note: {
        fr: 'Faire placer un cas d’usage réel sur la règle (dialogue court, résumé de rapport, base de code) avant de donner la lecture. Chaque placement exige de choisir une demi-vie — c’est l’exercice.',
        en: 'Have a real use case placed on the ruler (short dialogue, report summary, codebase) before giving the reading. Each placement forces choosing a half-life — that is the exercise.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Un assistant de support doit retenir le nom du client — posé une fois vers le token 20 — pendant environ 2 000 tokens d’échanges.\n\n1. Avec un α constant, quelle valeur faut-il pour garder ≥ 50 % de la trace à 2 000 tokens ? (résolvez α²⁰⁰⁰ = 0,5)\n2. Ce α est-il vivable pour le reste de la mémoire ? Citez le régime de la table.\n3. Proposez la solution par portes apprises : que doivent faire α_t et β_t aux moments clés ?',
      en: 'A support assistant must retain the customer’s name — stated once around token 20 — across roughly 2,000 tokens of conversation.\n\n1. With a constant α, what value keeps ≥ 50% of the trace at 2,000 tokens? (solve α²⁰⁰⁰ = 0.5)\n2. Is that α livable for the rest of the memory? Cite the regime from the table.\n3. Propose the learned-gate solution: what must α_t and β_t do at the key moments?',
    },
    notes: {
      fr: 'Réponses : (1) α = 0,5^(1/2000) ≈ 0,99965 — pratiquement 1 ; (2) non : c’est le régime « quasi-rétention » de la table — tout le reste s’accumule aussi, interférence et saturation garanties ; (3) portes apprises : α_t proche de 1 par défaut, abaissé aux changements de sujet, et β_t élevé quand le nom réapparaît — la vraie réponse est « réécrire ce qui doit durer », pas « ne jamais oublier ». Idée fausse à récolter : chercher LE α parfait. 10 minutes, binômes.',
      en: 'Answers: (1) α = 0.5^(1/2000) ≈ 0.99965 — practically 1; (2) no: that is the table’s “near-retention” regime — everything else accumulates too, interference and saturation guaranteed; (3) learned gates: α_t near 1 by default, lowered at topic changes, and β_t high whenever the name reappears — the real answer is “rewrite what must last”, not “never forget”. Misconception to harvest: hunting for THE perfect α. Ten minutes, pairs.',
    },
  },
};

assets['advanced-17'] = {
  "diagram": {
    "fr": "MÉCANISME (vérifiable)                 │  STATUT DE PREUVE\n                                       │\nS_{t−1} = [[2 ; 3],                    │\n           [5 ; 1]]                    │\n      │                                │\n      ▼                                │\n┌───────────────────────────┐          │  ✅ algèbre vérifiable\n│ ① DÉCROISSANCE PAR CANAL  │          │     par le lecteur\n│   a = [0,9 ; 0,2]         │          │\n│   S′ = diag(a)·S_{t−1}    │          │\n└───────────────────────────┘          │\n      │  S′ = [[1,80 ; 2,70],          │\n      ▼        [1,00 ; 0,20]]          │\n┌───────────────────────────┐          │  ✅ même règle qu’en 14\n│ ② LIRE, COMPARER, CORRIGER│          │\n│   S = S′ + β k (v − S′ᵀk)ᵀ│          │\n└───────────────────────────┘          │\n      │                                │\n      ▼                                │\n┌───────────────────────────┐          │  ❌ rapporté par la source\n│ ③ EXÉCUTION CHUNKWISE     │          │     (comptes de couches,\n│   assemblage « K3-style » │          │      ratios, performances)\n└───────────────────────────┘          │\n                                       │  ⚠ une affirmation plus\ndemi-vie canal 1 ≈ 6,6 tokens          │    précise exige une preuve\ndemi-vie canal 2 ≈ 0,43 token          │    plus précise",
    "en": "MECHANISM (verifiable)                │  EVIDENCE STATUS\n                                      │\nS_{t−1} = [[2,3],                     │\n           [5,1]]                     │\n      │                               │\n      ▼                               │\n┌──────────────────────────┐          │  ✅ algebra the reader\n│ ① PER-CHANNEL DECAY      │          │     can check\n│   a = [0.9, 0.2]         │          │\n│   S′ = diag(a)·S_{t−1}   │          │\n└──────────────────────────┘          │\n      │  S′ = [[1.80, 2.70],          │\n      ▼        [1.00, 0.20]]          │\n┌──────────────────────────┐          │  ✅ same rule as session 14\n│ ② READ, COMPARE, CORRECT │          │\n│  S = S′ + β k (v − S′ᵀk)ᵀ│          │\n└──────────────────────────┘          │\n      │                               │\n      ▼                               │\n┌──────────────────────────┐          │  ❌ source-reported\n│ ③ CHUNKWISE EXECUTION    │          │     (layer counts, ratios,\n│   “K3-style” assembly    │          │      performance figures)\n└──────────────────────────┘          │\n                                      │  ⚠ a more precise claim\nchannel-1 half-life ≈ 6.6 tokens      │    demands more precise\nchannel-2 half-life ≈ 0.43 token      │    evidence"
  },
  "trace": {
    "fr": "S₀ = [[2 ; 3],[5 ; 1]]   ligne i = canal de clé i\nporte VECTORIELLE a = [0,9 ; 0,2]  →  S ← diag(a)·S  (ligne i × a_i)\n\n── A. Décroissance par canal, trois pas sans écriture ─────────────\n  t+1 : [[1,800 ; 2,700],[1,000 ; 0,200]]\n  t+2 : [[1,620 ; 2,430],[0,200 ; 0,040]]\n  t+3 : [[1,458 ; 2,187],[0,040 ; 0,008]]\n  demi-vie canal 1 : ln(0,5)/ln(0,9) = 6,58 tokens\n  demi-vie canal 2 : ln(0,5)/ln(0,2) = 0,43 token\n  → rapport ≈ 15× entre deux canaux du MÊME état   ✅ c’est tout l’intérêt\n\n── B. Même correction delta, effets temporels différents ──────────\n  à t+2, écriture sur le canal 2 : k=[0,1], v=[4,4], β=1\n    v̂ = S′ᵀk = [0,200 ; 0,040]   ;  e = [3,800 ; 3,960]\n    S  = [[1,620 ; 2,430],[4,000 ; 4,000]]   ✅ correction exacte\n  deux pas plus tard, sans nouvelle écriture :\n    canal 2 → 4 × 0,2² = 0,160   ❌ presque tout est déjà parti\n    (la même écriture sur le canal 1 vaudrait 4 × 0,9² = 3,240)\n  « corrigé » et « conservé » sont donc deux propriétés distinctes.\n\n── C. Contrôle de forme ───────────────────────────────────────────\n  a a d_k = 2 composantes, une par LIGNE de S. Une porte de longueur\n  d_v mettrait diag(a) à droite et éteindrait des dimensions de valeur,\n  pas des adresses : autre mécanisme, mêmes symboles.\n  Coût : d_k portes par token au lieu de 1 scalaire.\n\n── D. ÉTIQUETAGE DES AFFIRMATIONS (l’exercice de la séance) ────────\n  « S ← diag(a)S + βk(v−S′ᵀk)ᵀ »          ✅ VÉRIFIABLE — refaites A et B\n  « une porte vectorielle coûte d_k valeurs/token, pas 1 » ✅ VÉRIFIABLE\n    — comptage direct\n  « l’architecture K3-style empile N couches KDA pour 1 couche\n    d’attention complète »                ❌ RAPPORTÉ — rapport technique\n    fournisseur (arXiv:2510.26692), non répliqué indépendamment ici\n  « KDA améliore la qualité en contexte long »  ❌ RÉSULTAT EXPÉRIMENTAL\n    — exige protocole, jeux de test, ablations, intervalles\n\nRÈGLE : ce qui est calculé ici est enseigné comme établi. Ce qui vient\ndu document fourni est enseigné comme « rapporté », avec l’étiquette.",
    "en": "S₀ = [[2,3],[5,1]]   row i = key channel i\nVECTOR gate a = [0.9, 0.2]  →  S ← diag(a)·S  (row i × a_i)\n\n── A. Per-channel decay, three steps with no write ────────────────\n  t+1 : [[1.800, 2.700],[1.000, 0.200]]\n  t+2 : [[1.620, 2.430],[0.200, 0.040]]\n  t+3 : [[1.458, 2.187],[0.040, 0.008]]\n  channel-1 half-life: ln(0.5)/ln(0.9) = 6.58 tokens\n  channel-2 half-life: ln(0.5)/ln(0.2) = 0.43 token\n  → ≈ 15× ratio between two channels of the SAME state   ✅ the whole point\n\n── B. Same delta correction, different temporal effect ────────────\n  at t+2, write on channel 2: k=[0,1], v=[4,4], β=1\n    v̂ = S′ᵀk = [0.200, 0.040]   ;  e = [3.800, 3.960]\n    S  = [[1.620, 2.430],[4.000, 4.000]]   ✅ exact correction\n  two steps later, with no further write:\n    channel 2 → 4 × 0.2² = 0.160   ❌ almost all of it is already gone\n    (the same write on channel 1 would be 4 × 0.9² = 3.240)\n  “corrected” and “retained” are therefore two distinct properties.\n\n── C. Shape check ─────────────────────────────────────────────────\n  a has d_k = 2 components, one per ROW of S. A gate of length d_v\n  would put diag(a) on the right and switch off value dimensions,\n  not addresses: different mechanism, identical symbols.\n  Cost: d_k gates per token instead of 1 scalar.\n\n── D. LABELLING THE CLAIMS (the exercise of this session) ─────────\n  “S ← diag(a)S + βk(v−S′ᵀk)ᵀ”             ✅ VERIFIABLE — redo A and B\n  “a vector gate costs d_k values/token, not 1”  ✅ VERIFIABLE\n    — direct counting\n  “the K3-style architecture stacks N KDA layers per full-attention\n    layer”                                 ❌ REPORTED — vendor technical\n    report (arXiv:2510.26692), not independently replicated here\n  “KDA improves long-context quality”      ❌ EXPERIMENTAL RESULT\n    — needs protocol, test sets, ablations, confidence intervals\n\nRULE: what is computed here is taught as established. What comes from\nthe supplied document is taught as “reported”, label attached."
  },
  "table": {
    "title": {
      "fr": "Classer chaque affirmation de la séance par force de preuve",
      "en": "Sorting every claim in this session by evidence strength"
    },
    "headers": {
      "fr": [
        "Affirmation",
        "Statut",
        "Ce qu’il faudrait pour la valider"
      ],
      "en": [
        "Claim",
        "Status",
        "What it would take to validate it"
      ]
    },
    "rows": {
      "fr": [
        [
          "S ← diag(a)·S puis correction delta",
          "Établi (algèbre)",
          "refaire le calcul : 2 → 1,80 → 1,62"
        ],
        [
          "Une porte par canal coûte d_k valeurs par token",
          "Établi (comptage)",
          "compter les sorties du réseau de portes"
        ],
        [
          "K3-style mêle couches KDA et attention complète dans un ratio donné",
          "Rapporté par la source",
          "réplication indépendante du rapport cité (arXiv:2510.26692)"
        ],
        [
          "KDA améliore la qualité en contexte long",
          "Non évalué ici",
          "protocole, jeux de test, ablations, variance"
        ]
      ],
      "en": [
        [
          "S ← diag(a)·S then delta correction",
          "Established (algebra)",
          "redo the arithmetic: 2 → 1.80 → 1.62"
        ],
        [
          "A per-channel gate costs d_k values per token",
          "Established (counting)",
          "count the outputs of the gating network"
        ],
        [
          "K3-style mixes KDA and full-attention layers at a given ratio",
          "Source-reported",
          "independent replication of the cited report (arXiv:2510.26692)"
        ],
        [
          "KDA improves long-context quality",
          "Not evaluated here",
          "protocol, test sets, ablations, variance"
        ]
      ]
    },
    "note": {
      "fr": "Faire attribuer les statuts de la colonne 2 par les apprenants, affirmation par affirmation, avant de révéler la colonne. Le désaccord attendu porte sur la ligne 3 : c’est exactement là que « rapporté » se distingue d’« établi ».",
      "en": "Have learners assign the column-2 statuses claim by claim before revealing the column. The expected disagreement is on row 3: that is exactly where “reported” separates from “established”."
    }
  },
  "prompts": [
    {
      "fr": "Reprenez la règle delta de la séance 14 et la porte de la séance 16 sans jamais prononcer « Kimi ». Que reste-t-il d’enseignable, et pourquoi cette partie ne dépend-elle d’aucune source produit ?",
      "en": "Take the delta rule from session 14 and the gate from session 16 without ever saying “Kimi”. What remains teachable, and why does that part depend on no product source?"
    },
    {
      "fr": "Avec a = [0,9 ; 0,2], calculez la demi-vie de chaque canal, puis le coût par token d’une porte vectorielle contre un α scalaire, pour d_k = 128. Le gain de finesse est-il gratuit ?",
      "en": "With a = [0.9, 0.2], compute each channel’s half-life, then the per-token cost of a vector gate versus a scalar α, for d_k = 128. Is the extra control free?"
    },
    {
      "fr": "Sur un canal dont la porte vaut a₂ = 0,2 : une correction β=1 (k=[0,1], v=[4,4]) le porte exactement à [4,4] ; deux pas plus tard, sans réécriture, il ne reste que 4×0,2² = 0,160. La correction a-t-elle échoué ? Distinguez « corriger » et « conserver » avec ces deux nombres.",
      "en": "On a channel whose gate is a₂ = 0.2: a β=1 correction (k=[0,1], v=[4,4]) brings it to exactly [4,4]; two steps later, with no rewrite, only 4×0.2² = 0.160 remains. Did the correction fail? Separate “correct” from “retain” using those two numbers."
    },
    {
      "fr": "Le calcul chunkwise a été démontré exact à la séance 15 (o₅ = [3,5] avec ou sans chunks). Qu’est-ce que cette exactitude prouve — et ne prouve pas — sur la qualité d’un modèle qui l’utilise ?",
      "en": "Chunkwise computation was shown exact in session 15 (o₅ = [3,5] with or without chunks). What does that exactness prove — and not prove — about the quality of a model using it?"
    },
    {
      "fr": "Le document fourni annonce un ratio de couches KDA/attention complète pour une architecture K3-style. Rédigez la phrase que vous emploieriez en réunion : elle doit transmettre l’information sans lui donner le statut de fait vérifié.",
      "en": "The supplied document states a KDA/full-attention layer ratio for a K3-style architecture. Write the sentence you would use in a meeting: it must convey the information without granting it verified-fact status."
    },
    {
      "fr": "Classez ces trois énoncés : (a) diag(a)·S décroît la ligne i par a_i ; (b) tel produit utilise ce mécanisme ; (c) il bat la référence de X %. Pour chacun, quelle preuve exigeriez-vous avant de le répéter ?",
      "en": "Sort these three statements: (a) diag(a)·S decays row i by a_i; (b) product P uses this mechanism; (c) it beats the baseline by X %. For each, what evidence would you require before repeating it?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Le cours décrit l’architecture de Kimi K3, donc c’est documenté. »",
        "en": "“The course describes the Kimi K3 architecture, so it is documented.”"
      },
      "repair": {
        "fr": "Le cours rapporte ce qu’un document fourni attribue à une architecture K3-style. La publication primaire est un rapport technique du fournisseur (arXiv:2510.26692), cité mais non répliqué ici. Les demi-vies 6,58 et 0,43 sont vérifiables au crayon ; les comptes de couches et les ratios ne le sont pas. « Rapporté par la source » n’est pas une formule de prudence, c’est le statut réel.",
        "en": "The course reports what a supplied document attributes to a K3-style architecture. The primary publication is a vendor technical report (arXiv:2510.26692), cited but not replicated here. The 6.58 and 0.43 half-lives are checkable with a pencil; layer counts and ratios are not. “Source-reported” is not hedging, it is the actual status."
      }
    },
    {
      "claim": {
        "fr": "« Une porte par canal est strictement meilleure qu’un α scalaire, sinon personne ne la mettrait dans un produit. »",
        "en": "“A per-channel gate is strictly better than a scalar α, otherwise nobody would ship it.”"
      },
      "repair": {
        "fr": "Deux problèmes. Le coût est réel : d_k portes par token contre 1, plus des contraintes de bornage sur chaque canal. Et « c’est dans un produit » n’est pas une preuve comparative — il faudrait une ablation à budget égal, absente ici. Le mécanisme est enseignable ; sa supériorité ne l’est pas.",
        "en": "Two problems. The cost is real: d_k gates per token versus 1, plus bounding constraints on every channel. And “it ships in a product” is not comparative evidence — you would need a compute-matched ablation, which is absent here. The mechanism is teachable; its superiority is not."
      }
    }
  ],
  "notes": [
    {
      "fr": "Commencer la séance en écrivant le mécanisme au tableau SANS le nom du produit, et ne l’introduire qu’après le calcul. Si le nom vient d’abord, tout ce qui suit hérite de son prestige — c’est précisément le biais que la séance combat.",
      "en": "Open by writing the mechanism on the board WITHOUT the product name, and introduce the name only after the arithmetic. If the name comes first, everything after inherits its prestige — exactly the bias this session fights."
    },
    {
      "fr": "Faire calculer les deux demi-vies (6,58 et 0,43) puis demander à quoi ressemblerait un vecteur de 128 portes. Le passage du jouet 2-canaux à l’échelle réelle doit être fait par eux, pas annoncé.",
      "en": "Have them compute both half-lives (6.58 and 0.43), then ask what a 128-gate vector would look like. The jump from the 2-channel toy to real scale must be made by them, not announced."
    },
    {
      "fr": "Faire réciter la chaîne lire-comparer-corriger de mémoire avant d’ajouter l’oubli. Si la séance 14 n’est pas solide, l’empilement KDA devient un mot magique plutôt qu’une composition.",
      "en": "Have them recite the read-compare-correct chain from memory before adding forgetting. If session 14 is shaky, the KDA stack becomes a magic word instead of a composition."
    },
    {
      "fr": "Rappeler explicitement le résultat de la séance 15 : le chunking est exact, donc il n’ajoute aucune qualité. Faire dire par le groupe pourquoi « calcul chunkwise » dans une annonce n’est pas un argument de performance.",
      "en": "Explicitly recall the session-15 result: chunking is exact, therefore it adds no quality. Have the group articulate why “chunkwise computation” in an announcement is not a performance argument."
    },
    {
      "fr": "Faire l’exercice à haute voix : chacun formule une phrase sur K3-style, le groupe vote « établi / rapporté / non évalué ». Corriger les formulations, pas les personnes. C’est un entraînement de langage, pas un test de connaissances.",
      "en": "Run it aloud: each person phrases a sentence about K3-style, the group votes “established / reported / not evaluated”. Correct the phrasing, not the person. This is language training, not a knowledge test."
    },
    {
      "fr": "Clore en appliquant l’étiquetage au cours lui-même : demander quelle affirmation de VOS diapositives est la plus faible en preuve. Un formateur qui accepte cette question enseigne mieux la discipline de preuve que dix diapositives sur le sujet.",
      "en": "Close by applying the labelling to the course itself: ask which claim on YOUR slides is weakest in evidence. An instructor who welcomes that question teaches evidence discipline better than ten slides about it."
    }
  ],
  problemNotes: [
    {
      fr: 'Écrire l’annonce complète au tableau — équation, ratio, benchmark — et demander : « qu’est-ce qu’on peut vérifier d’ici, sans réseau ? ». Le tri spontané de la salle donne le plan de la séance ; le garder affiché.',
      en: 'Write the full announcement on the board — equation, ratio, benchmark — and ask: “what can we verify from here, offline?”. The room’s spontaneous sort gives the session its outline; keep it posted.',
    },
    {
      fr: 'Question d’accroche : « avec UN bouton d’oubli, comment garder le nom du client et oublier la météo ? ». L’impossibilité ressentie crée le besoin du vecteur — c’est la limite exacte du α scalaire de la session 16.',
      en: 'Hook question: “with ONE forgetting dial, how do you keep the customer’s name and flush the weather?”. The felt impossibility creates the need for the vector — the exact limit of session 16’s scalar α.',
    },
    {
      fr: 'Faire parier : « une correction parfaite sur un canal rapide, que vaut-elle deux tokens plus tard ? ». Recueillir des paris chiffrés avant le calcul 4×0,2² — l’écart entre les paris et 0,160 est le beat.',
      en: 'Take bets: “a perfect correction on a fast channel — what is it worth two tokens later?”. Collect numeric bets before computing 4×0.2² — the gap between the bets and 0.160 is the beat.',
    },
    {
      fr: 'Demander qui se souvient du verdict de la session 15 (chunking exact). Si personne, le refaire en 60 secondes avec o₅ = [3,5] : ce beat n’a de sens qu’adossé à ce résultat.',
      en: 'Ask who remembers session 15’s verdict (chunking is exact). If nobody, redo it in sixty seconds with o₅ = [3,5]: this beat only makes sense leaning on that result.',
    },
    {
      fr: 'Distribuer trois phrases imprimées — équation, ratio, benchmark — et les faire coller sur une échelle de preuve affichée au mur. Les désaccords de placement SONT le contenu du beat ; ne pas trancher trop vite.',
      en: 'Hand out three printed sentences — equation, ratio, benchmark — and have them pinned on a wall-mounted evidence ladder. The placement disagreements ARE the beat’s content; do not adjudicate too fast.',
    },
    {
      fr: 'Jouer la réunion : un apprenant lit la phrase fusionnée, un autre l’interrompt poliment et la trie en trois statuts. Deux minutes, puis inverser les rôles — la compétence visée est verbale, pas conceptuelle.',
      en: 'Role-play the meeting: one learner reads the fused sentence, another politely interrupts and sorts it into three statuses. Two minutes, then swap roles — the target skill is verbal, not conceptual.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : tout le noyau reste — lire-comparer-corriger, portes, demi-vies : de l’algèbre recalculable, indépendante de tout produit. Erreur attendue : croire que sans le nom il ne reste « que de la théorie » — chaque nombre de la trace se refait au crayon.',
      en: 'Answer: the whole core remains — read-compare-correct, gates, half-lives: recomputable algebra, independent of any product. Expected wrong answer: believing that without the name only “theory” remains — every number in the trace can be redone with a pencil.',
    },
    {
      fr: 'Réponse : demi-vies ln(0,5)/ln(0,9) ≈ 6,58 tokens et ln(0,5)/ln(0,2) ≈ 0,43 ; coût : 128 valeurs de porte par token contre 1. Non, pas gratuit : production, bornage dans [0,1] et débogage canal par canal. Erreur attendue : oublier la contrainte de bornage (stabilité, session 16).',
      en: 'Answer: half-lives ln(0.5)/ln(0.9) ≈ 6.58 tokens and ln(0.5)/ln(0.2) ≈ 0.43; cost: 128 gate values per token versus 1. No, not free: production, bounding within [0,1], and per-channel debugging. Expected wrong answer: forgetting the bounding constraint (stability, session 16).',
    },
    {
      fr: 'Réponse : la correction n’a PAS échoué — elle a atteint exactement [4,4] ; c’est la rétention qui est courte (0,160 après deux pas de porte 0,2). Corriger = l’état atteint à t ; conserver = ce qui en survit à t+n. Erreur attendue : « il fallait un β plus grand » — β n’y change rien.',
      en: 'Answer: the correction did NOT fail — it landed exactly on [4,4]; retention is what is short (0.160 after two steps of a 0.2 gate). Correcting = the state reached at t; retaining = what survives at t+n. Expected wrong answer: “β should have been larger” — β changes nothing here.',
    },
    {
      fr: 'Réponse : l’exactitude prouve que le chunkwise n’abîme rien — mêmes nombres — donc aussi qu’il n’améliore rien : tout gain de qualité vient d’ailleurs. Erreur attendue : compter « préfill parallèle » comme un argument de qualité — c’est un argument de coût.',
      en: 'Answer: exactness proves chunkwise breaks nothing — same numbers — hence also improves nothing: any quality gain comes from elsewhere. Expected wrong answer: counting “parallel prefill” as a quality argument — it is a cost argument.',
    },
    {
      fr: 'Réponse type : « le rapport technique du fournisseur annonce un ratio de N couches KDA par couche d’attention ; c’est rapporté, non répliqué indépendamment — je le traite comme une hypothèse d’architecture ». Faire voter le groupe sur deux ou trois formulations ; refuser celles qui suppriment l’attribution.',
      en: 'Model answer: “the vendor technical report states a ratio of N KDA layers per attention layer; that is reported, not independently replicated — I treat it as an architecture hypothesis”. Have the group vote on two or three phrasings; reject those that drop the attribution.',
    },
    {
      fr: 'Réponse : (a) établi — refaire le calcul suffit ; (b) rapporté — exiger le rapport technique cité et son périmètre exact ; (c) non évalué — exiger protocole, jeux de test, ablations et variance avant de le répéter. Erreur attendue : exiger le même niveau de preuve pour les trois.',
      en: 'Answer: (a) established — redoing the arithmetic suffices; (b) reported — require the cited technical report and its exact scope; (c) not evaluated — require protocol, test sets, ablations, and variance before repeating it. Expected wrong answer: demanding the same evidence level for all three.',
    },
  ],
  conceptVisuals: {
    1: {
      body: {
        fr: 'trace de 1, sans réécriture        t :   0      1      2      3\ncanal 1 (a₁ = 0,9)                       1,000  0,900  0,810  0,729\ncanal 2 (a₂ = 0,2)                       1,000  0,200  0,040  0,008\n                                                ▲\ndemi-vies : 6,6 tokens contre 0,43 —     dès t=1, le canal 2\nun rapport de 15× dans le MÊME état      a déjà presque tout perdu',
        en: 'trace of 1, never rewritten        t :   0      1      2      3\nchannel 1 (a₁ = 0.9)                     1.000  0.900  0.810  0.729\nchannel 2 (a₂ = 0.2)                     1.000  0.200  0.040  0.008\n                                                ▲\nhalf-lives: 6.6 tokens versus 0.43 —     by t=1, channel 2 has\na 15× ratio inside the SAME state        already lost nearly all',
      },
      note: {
        fr: 'Faire compléter la colonne t=4 par la salle (0,656 et 0,0016), puis demander quel canal choisir pour un prénom, lequel pour un ton de phrase. Le choix par usage rend le vecteur concret.',
        en: 'Have the room fill in the t=4 column (0.656 and 0.0016), then ask which channel they would pick for a first name, which for a sentence’s tone. Choosing by use case makes the vector concrete.',
      },
    },
    4: {
      body: {
        fr: 'ÉCHELLE DE PREUVE — du plus fort au plus faible\n\n✅ refait au tableau       « diag(a)·S décroît la ligne i par a_i »\n✅ compté directement      « une porte/canal = d_k valeurs par token »\n⚠ rapport cité             « ratio de couches K3-style »\n   (non répliqué)            (arXiv:2510.26692, à vérifier)\n❌ non évalué ici          « + X % de qualité en contexte long »\n\nrègle : répéter une affirmation = hériter de sa charge de preuve',
        en: 'EVIDENCE LADDER — strongest to weakest\n\n✅ redone on the board     “diag(a)·S decays row i by a_i”\n✅ counted directly        “one gate/channel = d_k values per token”\n⚠ cited report             “K3-style layer ratio”\n   (not replicated)          (arXiv:2510.26692, to verify)\n❌ not evaluated here      “+ X% long-context quality”\n\nrule: repeating a claim = inheriting its burden of proof',
      },
      note: {
        fr: 'Faire placer sur l’échelle deux affirmations extérieures au cours (une du dernier communiqué lu par la salle). L’échelle n’est acquise que si elle fonctionne sur du matériel neuf.',
        en: 'Have two claims from outside the course placed on the ladder (one from the last press release the room read). The ladder is only learned once it works on fresh material.',
      },
    },
    5: {
      body: {
        fr: 'phrase entendue en réunion :\n« KDA décroît par canal, K3 l’empile 3:1, ça bat la référence de X % »\n                         │ tri │\n                         ▼\n(a) établi     : la décroissance par canal — recalculable ici\n(b) rapporté   : le ratio 3:1 — rapport fournisseur, à vérifier\n(c) non évalué : le X % — ni protocole ni réplication\n\nphrase défendable :\n« le mécanisme est vérifiable ; le ratio et le gain restent rapportés »',
        en: 'sentence heard in a meeting:\n“KDA decays per channel, K3 stacks it 3:1, it beats the baseline by X%”\n                         │ sort │\n                         ▼\n(a) established  : per-channel decay — recomputable here\n(b) reported     : the 3:1 ratio — vendor report, to verify\n(c) not evaluated: the X% — no protocol, no replication\n\ndefensible sentence:\n“the mechanism is verifiable; the ratio and the gain remain reported”',
      },
      note: {
        fr: 'Faire réécrire la phrase défendable par chacun avec ses propres mots, puis en lire trois à voix haute. La compétence visée est une phrase prononçable en réunion, pas une taxonomie.',
        en: 'Have everyone rewrite the defensible sentence in their own words, then read three aloud. The target skill is a sentence speakable in a meeting, not a taxonomy.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Le document fourni décrit une architecture K3-style : ratio de couches KDA/attention donné, gains annoncés.\n\n1. Rédigez trois phrases sur cette architecture — une par statut : établi, rapporté, non évalué.\n2. Pour la phrase « rapportée », listez les deux vérifications qui la feraient monter d’un cran.\n3. Décidez : sur quelle base votre équipe pourrait-elle prototyper KDA dès maintenant, sans attendre ces vérifications ?',
      en: 'The supplied document describes a K3-style architecture: a given KDA/attention layer ratio, announced gains.\n\n1. Write three sentences about this architecture — one per status: established, reported, not evaluated.\n2. For the “reported” sentence, list the two checks that would move it up one rung.\n3. Decide: on what basis could your team prototype KDA right now, without waiting for those checks?',
    },
    notes: {
      fr: 'Attendus : (1) p. ex. « diag(a)·S décroît chaque canal » / « le rapport annonce un ratio 3:1 » / « le gain long-contexte n’est pas évalué ici » ; (2) réplication indépendante + protocole publié (jeux de test, budget, ablations) ; (3) le mécanisme établi suffit pour prototyper — c’est le point clé : on peut construire sur (a) sans certifier (b) ni (c). Idée fausse à récolter : « tant que rien n’est vérifié, on ne peut rien faire ». 8 minutes, individuel puis mise en commun.',
      en: 'Expected: (1) e.g. “diag(a)·S decays each channel” / “the report states a 3:1 ratio” / “the long-context gain is not evaluated here”; (2) independent replication + published protocol (test sets, budget, ablations); (3) the established mechanism is enough to prototype — the key point: you can build on (a) without certifying (b) or (c). Misconception to harvest: “until it is verified, nothing can be done”. Eight minutes, solo then debrief.',
    },
  },
};

assets['advanced-18'] = {
  "diagram": {
    "fr": "TOKEN t : h_t (d_model = 4096)\n      │\n      ▼\n┌──────────────────┐\n│  W_DKV : d → c   │  compression latente (c = 512)\n└────────┬─────────┘\n         ▼\n      c_t  (512 valeurs)   ◀── SEULE CHOSE MISE EN CACHE\n         │\n   ┌─────┴─────┐\n   ▼           ▼\n┌───────┐  ┌───────┐\n│ W_UK  │  │ W_UV  │  reconstruction c → têtes\n└───┬───┘  └───┬───┘\n    ▼          ▼\n   K_t        V_t  ──▶ attention exacte sur t tokens\n───────────────────────────────────────────────────────\nCACHE  = t × couches × c × 2 o     ← TOUJOURS LINÉAIRE EN t\nÉTAT S = couches × d_k × d_v × 2 o ← constant, ne voit pas t",
    "en": "TOKEN t: h_t (d_model = 4096)\n      │\n      ▼\n┌──────────────────┐\n│  W_DKV : d → c   │  latent compression (c = 512)\n└────────┬─────────┘\n         ▼\n      c_t  (512 values)   ◀── THE ONLY THING CACHED\n         │\n   ┌─────┴─────┐\n   ▼           ▼\n┌───────┐  ┌───────┐\n│ W_UK  │  │ W_UV  │  reconstruct c → heads\n└───┬───┘  └───┬───┘\n    ▼          ▼\n   K_t        V_t  ──▶ exact attention over t tokens\n───────────────────────────────────────────────────────\nCACHE   = t × layers × c × 2 B     ← STILL LINEAR IN t\nSTATE S = layers × d_k × d_v × 2 B ← constant, never sees t"
  },
  "trace": {
    "fr": "CONFIG : couches=32, têtes_KV=8, d_head=128, BF16 (2 o/valeur)\n\nbytes ≈ tokens × couches × 2 × têtes × d_head × 2\n\npar token = 32 × 2 × 8 × 128 × 2 = 131 072 o = 128 Kio/token\n\nt = 4 096    → 4 096 × 131 072 = 536 870 912 o = 512 Mio  ✅\nt = 131 072  → 131 072 × 131 072 = 17 179 869 184 o = 16 Gio ✅\n               (×32 tokens ⇒ ×32 mémoire : strictement linéaire)\n\nMLA, largeur latente ÷ 4 → 32 Kio/token\nt = 131 072  → 4 Gio        ✅ 4× moins… mais toujours linéaire\nt = 524 288  → 16 Gio       ❌ le gain constant est ravalé par ×4 tokens\n\nÉTAT FIXE (d_k=d_v=128) : 32 × 128 × 128 × 2 = 1 Mio\nt = 4 096 → 1 Mio ; t = 524 288 → 1 Mio   ← indépendant de t\n\nBAS RANG : W (4096×4096) = 16 777 216 param.\n  r = 512  → 2 × 4096 × 512  =  4 194 304   ✅ ÷4\n  r = 2048 → 2 × 4096 × 2048 = 16 777 216   ❌ zéro gain (seuil r = d·m/(d+m))\n\nCONTRÔLE D’UNITÉS : 512 Mio ≠ 512 Mo. 1 Gio = 1 024 Mio = 2³⁰ o.",
    "en": "CONFIG: layers=32, KV heads=8, d_head=128, BF16 (2 B/value)\n\nbytes ≈ tokens × layers × 2 × heads × d_head × 2\n\nper token = 32 × 2 × 8 × 128 × 2 = 131,072 B = 128 KiB/token\n\nt = 4,096    → 4,096 × 131,072 = 536,870,912 B = 512 MiB  ✅\nt = 131,072  → 131,072 × 131,072 = 17,179,869,184 B = 16 GiB ✅\n               (×32 tokens ⇒ ×32 memory: strictly linear)\n\nMLA, latent width ÷ 4 → 32 KiB/token\nt = 131,072  → 4 GiB        ✅ 4× less… but still linear\nt = 524,288  → 16 GiB       ❌ the constant gain is eaten by ×4 tokens\n\nFIXED STATE (d_k=d_v=128): 32 × 128 × 128 × 2 = 1 MiB\nt = 4,096 → 1 MiB ; t = 524,288 → 1 MiB   ← independent of t\n\nLOW RANK: W (4096×4096) = 16,777,216 params.\n  r = 512  → 2 × 4096 × 512  =  4,194,304   ✅ ÷4\n  r = 2048 → 2 × 4096 × 2048 = 16,777,216   ❌ zero gain (threshold r = d·m/(d+m))\n\nUNIT CHECK: 512 MiB ≠ 512 MB. 1 GiB = 1,024 MiB = 2³⁰ B."
  },
  "table": {
    "title": {
      "fr": "Trois budgets mémoire à 131 072 tokens (32 couches, BF16)",
      "en": "Three memory budgets at 131,072 tokens (32 layers, BF16)"
    },
    "headers": {
      "fr": [
        "Mécanisme",
        "Mémoire à 131 072 tokens",
        "Ce que l’on paie"
      ],
      "en": [
        "Mechanism",
        "Memory at 131,072 tokens",
        "What you pay"
      ]
    },
    "rows": {
      "fr": [
        [
          "Cache KV standard",
          "16 Gio, croissance O(n)",
          "rien en fidélité : rappel exact"
        ],
        [
          "MLA (c ÷ 4)",
          "4 Gio, croissance O(n)",
          "reconstruction K/V à chaque lecture"
        ],
        [
          "État récurrent fixe",
          "1 Mio, constant",
          "compression et interférence entre tokens"
        ],
        [
          "Bas rang r=512 sur W",
          "n’affecte pas le cache",
          "capacité de la projection plafonnée à r"
        ]
      ],
      "en": [
        [
          "Standard KV cache",
          "16 GiB, O(n) growth",
          "nothing in fidelity: exact recall"
        ],
        [
          "MLA (c ÷ 4)",
          "4 GiB, O(n) growth",
          "K/V reconstruction on every read"
        ],
        [
          "Fixed recurrent state",
          "1 MiB, constant",
          "compression and inter-token interference"
        ],
        [
          "Low rank r=512 on W",
          "does not affect the cache",
          "projection capacity capped at r"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "Avec couches=32, têtes_KV=8, d_head=128 et BF16, le cache vaut 128 Kio par token. Recalculez ce 131 072 facteur par facteur, puis dites lequel disparaît si l’on passe en INT8.",
      "en": "With layers=32, KV heads=8, d_head=128 and BF16, the cache is 128 KiB per token. Recompute that 131,072 factor by factor, then say which factor changes under INT8."
    },
    {
      "fr": "L’état fixe de 1 Mio ne bouge pas entre 4 096 et 524 288 tokens. Quelle quantité, elle, se dégrade sur cet intervalle, et à quel moment le remarqueriez-vous dans une sortie ?",
      "en": "The 1 MiB fixed state does not move between 4,096 and 524,288 tokens. Which quantity does degrade over that range, and when would you notice it in an output?"
    },
    {
      "fr": "MLA met en cache c_t (512 valeurs) et reconstruit K_t et V_t via W_UK et W_UV. Quel coût déplace-t-on de la mémoire vers le calcul, et à quel pas — préfill ou décodage ?",
      "en": "MLA caches c_t (512 values) and reconstructs K_t and V_t via W_UK and W_UV. Which cost moves from memory to compute, and at which step — prefill or decode?"
    },
    {
      "fr": "Pour W ∈ R^{4096×4096}, r=512 divise les paramètres par 4 mais r=2048 n’économise rien. Retrouvez le seuil r = d·m/(d+m) et expliquez pourquoi il vaut exactement 2048 ici.",
      "en": "For W ∈ R^{4096×4096}, r=512 divides parameters by 4 but r=2048 saves nothing. Derive the threshold r = d·m/(d+m) and explain why it equals exactly 2048 here."
    },
    {
      "fr": "Passer de 131 072 à 524 288 tokens ramène MLA à 16 Gio, soit le budget du cache standard de départ. Quel type de gain la compression par token offre-t-elle donc — constant ou asymptotique ?",
      "en": "Going from 131,072 to 524,288 tokens brings MLA back to 16 GiB, the original standard-cache budget. What kind of gain does per-token compression provide — constant or asymptotic?"
    },
    {
      "fr": "W_DKV et W_UK sont dans le chemin avant du modèle et entraînés avec lui ; une adaptation LoRA ajoute A et B à côté de poids gelés. Sur les deux, laquelle peut être retirée après coup sans casser le modèle ?",
      "en": "W_DKV and W_UK sit in the model’s forward path and are trained with it; a LoRA adapter adds A and B beside frozen weights. Of the two, which can be removed afterwards without breaking the model?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« MLA transforme le cache en mémoire de taille fixe. »",
        "en": "“MLA turns the cache into fixed-size memory.”"
      },
      "repair": {
        "fr": "MLA compresse chaque entrée du cache, il ne fusionne pas les tokens. Le cache reste une entrée par token : 4 Gio à 131 072 tokens, 16 Gio à 524 288. Seul un état récurrent (1 Mio ici) est réellement indépendant de la longueur.",
        "en": "MLA compresses each cache entry; it does not merge tokens. The cache stays one entry per token: 4 GiB at 131,072 tokens, 16 GiB at 524,288. Only a recurrent state (1 MiB here) is genuinely length-independent."
      }
    },
    {
      "claim": {
        "fr": "« La factorisation bas rang du modèle, c’est du LoRA intégré. »",
        "en": "“The model’s low-rank factorization is just built-in LoRA.”"
      },
      "repair": {
        "fr": "Même algèbre (W ≈ AB), rôles opposés. Ici A et B sont le chemin normal du modèle, entraînés depuis zéro et jamais retirables. LoRA ajoute un delta bas rang entraînable à côté de poids gelés, pour adapter après coup et se fusionner ou se désactiver à volonté.",
        "en": "Same algebra (W ≈ AB), opposite roles. Here A and B are the model’s normal path, trained from scratch and never removable. LoRA adds a trainable low-rank delta beside frozen weights, to adapt after the fact and be merged or switched off at will."
      }
    }
  ],
  "notes": [
    {
      "fr": "Faire poser le calcul au tableau facteur par facteur, sans calculatrice, jusqu’à 128 Kio/token. Puis demander de doubler d_head à voix haute : le réflexe « quel facteur bouge » est l’objectif de la diapositive.",
      "en": "Have the computation written on the board factor by factor, no calculator, until it lands on 128 KiB/token. Then have them double d_head aloud: the reflex “which factor moves” is the point of this slide."
    },
    {
      "fr": "Demander avant tout commentaire : « à 524 288 tokens, combien pèse l’état ? » La réponse « toujours 1 Mio » doit venir de la salle, pas de l’instructeur — c’est ce qui rend le compromis crédible ensuite.",
      "en": "Ask before commenting: “at 524,288 tokens, how big is the state?” The answer “still 1 MiB” must come from the room, not the instructor — that is what makes the trade-off credible afterwards."
    },
    {
      "fr": "Faire tracer la flèche du schéma au feutre : qu’est-ce qui est stocké, qu’est-ce qui est recalculé ? Tant que la salle n’a pas désigné c_t seul, ne pas avancer.",
      "en": "Have someone trace the diagram arrow with a marker: what is stored, what is recomputed? Do not move on until the room has pointed at c_t alone."
    },
    {
      "fr": "Donner r = 2048 sans le commenter et laisser le groupe découvrir le zéro gain. L’échec calculé vaut mieux que la règle énoncée ; ensuite seulement, faire dériver le seuil.",
      "en": "Hand out r = 2048 without comment and let the group discover the zero saving. A computed failure beats a stated rule; only then derive the threshold."
    },
    {
      "fr": "Provoquer explicitement l’erreur : demander un vote à main levée sur « MLA est-il à mémoire fixe ? » avant de montrer les 4 Gio → 16 Gio. Le vote rend la correction mémorable.",
      "en": "Provoke the error on purpose: take a show of hands on “is MLA fixed-memory?” before revealing 4 GiB → 16 GiB. The vote makes the correction stick."
    },
    {
      "fr": "Écrire W ≈ AB une seule fois au tableau et faire annoter deux colonnes : « entraîné depuis zéro / greffé sur gelé », « inamovible / fusionnable ». La même algèbre, deux colonnes : c’est tout le message.",
      "en": "Write W ≈ AB once on the board and have two columns annotated: “trained from scratch / grafted onto frozen”, “immovable / mergeable”. Same algebra, two columns: that is the whole message."
    }
  ],
  problemNotes: [
    {
      fr: 'Ouvrir par la facture : « votre PM veut 131 072 tokens de contexte — combien de mémoire par requête ? ». Recueillir trois estimations avant tout calcul ; l’écart entre les réponses et 16 Gio structure toute la séance.',
      en: 'Open with the bill: “your PM wants 131,072 tokens of context — how much memory per request?”. Collect three estimates before any computation; the gap between the answers and 16 GiB structures the whole session.',
    },
    {
      fr: 'Rappel éclair des sessions 13-16 en une question : « quelle taille fait S après un million de tokens ? ». La réponse « la même » doit fuser de la salle — sinon, refaire soixante secondes de session 13 avant d’avancer.',
      en: 'Flash recall of sessions 13-16 in one question: “how big is S after a million tokens?”. “The same” must shoot back from the room — otherwise redo sixty seconds of session 13 before moving on.',
    },
    {
      fr: 'Question d’accroche : « peut-on payer moins par token sans renoncer au par-token ? ». Laisser la salle formuler l’espace du compromis — fidélité structurée contre coefficient — avant de prononcer « MLA ».',
      en: 'Hook question: “can you pay less per token without giving up per-token?”. Let the room articulate the trade-off space — structured fidelity versus coefficient — before saying “MLA”.',
    },
    {
      fr: 'Écrire 16 777 216 au tableau et demander : « couper W en deux matrices, ça gagne toujours ? ». Faire voter oui/non ; le vote prépare la découverte du seuil r = 2048 dans le beat.',
      en: 'Write 16,777,216 on the board and ask: “does splitting W into two matrices always save?”. Take a yes/no vote; the vote sets up the beat’s discovery of the r = 2048 threshold.',
    },
    {
      fr: 'Relire les deux annonces côte à côte : « cache compressé 4× » et « mémoire constante ». Demander qui budgète quoi à 524 288 tokens — les erreurs de budget récoltées sont le contenu du beat.',
      en: 'Reread the two announcements side by side: “4× compressed cache” and “constant memory”. Ask who budgets what at 524,288 tokens — the harvested budgeting errors are the beat’s content.',
    },
    {
      fr: 'Afficher W ≈ AB seul, sans contexte, et demander : « architecture ou adaptation ? ». L’impossibilité de répondre sans contexte EST la leçon du beat — la formuler explicitement à la fin.',
      en: 'Show W ≈ AB alone, with no context, and ask: “architecture or adaptation?”. The impossibility of answering without context IS the beat’s lesson — state it explicitly at the end.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : 32 × 2 × 8 × 128 × 2 = 131 072 o — couches × (K et V) × têtes × d_head × octets/valeur. En INT8, le dernier facteur passe de 2 à 1 : 64 Kio/token. Erreur attendue : « INT8 supprime un facteur » — non, il le divise par deux ; aucun facteur ne disparaît.',
      en: 'Answer: 32 × 2 × 8 × 128 × 2 = 131,072 B — layers × (K and V) × heads × d_head × bytes/value. Under INT8 the last factor goes from 2 to 1: 64 KiB/token. Expected wrong answer: “INT8 removes a factor” — no, it halves one; no factor disappears.',
    },
    {
      fr: 'Réponse : la qualité du rappel se dégrade (interférence accumulée), pas la mémoire ; on le remarque quand une lecture ancienne revient mélangée — d’où un test de rappel contrôlé, pas un moniteur de RAM. Erreur attendue : « rien ne se dégrade puisque la taille est constante ».',
      en: 'Answer: recall quality degrades (accumulated interference), not memory; you notice when an old read comes back blended — hence a controlled recall test, not a RAM monitor. Expected wrong answer: “nothing degrades since the size is constant”.',
    },
    {
      fr: 'Réponse : on déplace de la mémoire (cache 4× plus étroit) vers du calcul (reconstruction via W_UK/W_UV à chaque lecture) ; le surcoût pèse surtout au décodage, où chaque nouveau token relit tout le cache. Erreur attendue : « au préfill » — le préfill est déjà dominé par le calcul.',
      en: 'Answer: you move memory (a 4× narrower cache) into compute (reconstruction through W_UK/W_UV on every read); the overhead lands mostly at decode, where each new token re-reads the whole cache. Expected wrong answer: “at prefill” — prefill is already compute-bound.',
    },
    {
      fr: 'Réponse : coût factorisé r(d+m) < d·m ⇔ r < d·m/(d+m) ; avec d = m = 4096, r* = 4096/2 = 2048, et à r = 2048 l’égalité est exacte : zéro gain. Erreur attendue : croire le seuil à d/2 « par hasard » — faire refaire avec d = 4096, m = 1024 (r* ≈ 819).',
      en: 'Answer: factored cost r(d+m) < d·m ⇔ r < d·m/(d+m); with d = m = 4096, r* = 4096/2 = 2048, and at r = 2048 the equality is exact: zero gain. Expected wrong answer: assuming the threshold is d/2 “by luck” — redo it with d = 4096, m = 1024 (r* ≈ 819).',
    },
    {
      fr: 'Réponse : un gain constant — un facteur ÷4 sur une croissance qui reste linéaire ; l’ordre O(n) est inchangé. Erreur attendue : « asymptotique, puisque 4× moins à toute longueur » — c’est précisément la définition d’un gain constant. Renvoyer au support visuel : deux droites, coefficients différents.',
      en: 'Answer: a constant gain — a ÷4 factor on growth that stays linear; the O(n) order is unchanged. Expected wrong answer: “asymptotic, since it is 4× less at every length” — which is precisely the definition of a constant gain. Point to the visual: two straight lines, different coefficients.',
    },
    {
      fr: 'Réponse : l’adaptation LoRA est retirable — un delta posé à côté de poids gelés ; W_DKV et W_UK sont le chemin avant du modèle, les retirer le casse. Erreur attendue : confondre « LoRA peut être fusionné » (choix) avec « LoRA est indispensable » (faux), et l’inverse pour MLA.',
      en: 'Answer: the LoRA adapter is removable — a delta beside frozen weights; W_DKV and W_UK are the model’s forward path, removing them breaks it. Expected wrong answer: confusing “LoRA can be merged” (a choice) with “LoRA is required” (false), and the reverse for MLA.',
    },
  ],
  conceptVisuals: {
    3: {
      body: {
        fr: 'W : 4096 × 4096 = 16 777 216 paramètres\n\nr =  512 : 4096·512 + 512·4096   =  4 194 304   ✅ ÷ 4\nr = 1024 : 4096·1024 + 1024·4096 =  8 388 608   ✅ ÷ 2\nr = 2048 : 4096·2048 + 2048·4096 = 16 777 216   ❌ = W entier\n\nseuil : r* = d·m/(d+m) = 4096·4096/8192 = 2048\nau-delà du goulot d’équilibre, la « compression » coûte plus cher',
        en: 'W: 4096 × 4096 = 16,777,216 parameters\n\nr =  512 : 4096·512 + 512·4096   =  4,194,304   ✅ ÷ 4\nr = 1024 : 4096·1024 + 1024·4096 =  8,388,608   ✅ ÷ 2\nr = 2048 : 4096·2048 + 2048·4096 = 16,777,216   ❌ = all of W\n\nthreshold: r* = d·m/(d+m) = 4096·4096/8192 = 2048\npast the break-even bottleneck, the “compression” costs more',
      },
      note: {
        fr: 'Faire calculer la ligne r = 1024 par la salle avant de l’afficher, puis demander r* pour d = 4096, m = 1024 (≈ 819) : le seuil dépend des DEUX dimensions, pas d’une règle « moitié ».',
        en: 'Have the room compute the r = 1024 row before revealing it, then ask for r* at d = 4096, m = 1024 (≈ 819): the threshold depends on BOTH dimensions, not on a “half” rule.',
      },
    },
    4: {
      body: {
        fr: '                 4 096 t     131 072 t     524 288 t\ncache standard   512 Mio     16 Gio        64 Gio      droite, 128 Kio/t\nMLA (c ÷ 4)      128 Mio      4 Gio        16 Gio      droite, 32 Kio/t\nétat fixe          1 Mio      1 Mio         1 Mio      plate\n                              ▲\n     MLA à 524 288 t = cache standard à 131 072 t :\n     un coefficient se rattrape, une pente ne se rattrape pas',
        en: '                 4,096 t     131,072 t     524,288 t\nstandard cache   512 MiB     16 GiB        64 GiB      line, 128 KiB/t\nMLA (c ÷ 4)      128 MiB      4 GiB        16 GiB      line, 32 KiB/t\nfixed state        1 MiB      1 MiB         1 MiB      flat\n                              ▲\n     MLA at 524,288 t = standard cache at 131,072 t:\n     a coefficient can be caught up, a slope cannot',
      },
      note: {
        fr: 'Faire lire la table en diagonale : la case MLA à 524 288 égale la case standard à 131 072. Demander ensuite : « quelle ligne changerait si on passait c ÷ 8 ? » — seules les deux droites bougent, jamais la plate.',
        en: 'Read the table diagonally: the MLA cell at 524,288 equals the standard cell at 131,072. Then ask: “which row changes if we go to c ÷ 8?” — only the two lines move, never the flat one.',
      },
    },
    5: {
      body: {
        fr: 'même algèbre W ≈ A·B       MLA (architecture)     LoRA (adaptation)\n\nentraîné…                  depuis zéro            après coup\nà côté de…                 rien : c’est W         poids gelés\nretirable ?                jamais                 fusion ou retrait\nobjectif                   cache plus étroit      spécialiser à bas coût',
        en: 'same algebra W ≈ A·B      MLA (architecture)     LoRA (adaptation)\n\ntrained…                  from scratch           after the fact\nbeside…                   nothing: it IS W       frozen weights\nremovable?                never                  merge or detach\ngoal                      narrower cache         cheap specialization',
      },
      note: {
        fr: 'Masquer les en-têtes de colonnes et faire deviner, ligne par ligne, de quel côté chaque case appartient. Les hésitations sur « retirable ? » sont le vrai diagnostic de compréhension.',
        en: 'Hide the column headers and have each cell attributed row by row. Hesitations on “removable?” are the real comprehension diagnostic.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Choisissez UNE hypothèse de la trace — d_head, largeur latente c, ou longueur servie — et modifiez-la d’un facteur 2.\n\n1. Pré-enregistrez l’effet attendu sur le coût par token ET sur la mémoire à 131 072 tokens.\n2. Recalculez les deux chiffres et comparez à votre prédiction.\n3. Laquelle des trois modifications changerait aussi la qualité, et pourquoi les deux autres pas directement ?',
      en: 'Pick ONE assumption from the trace — d_head, latent width c, or served length — and change it by a factor of 2.\n\n1. Pre-register the expected effect on per-token cost AND on memory at 131,072 tokens.\n2. Recompute both figures and compare with your prediction.\n3. Which of the three changes would also affect quality, and why not the other two directly?',
    },
    notes: {
      fr: 'Réponses : d_head ×2 → 256 Kio/token et 32 Gio (qualité potentiellement touchée : têtes plus larges) ; c ÷2 → 16 Kio/token et 2 Gio (qualité touchée : reconstruction plus contrainte) ; longueur ÷2 → coût par token INCHANGÉ, mémoire 8 Gio (qualité touchée seulement si le contenu utile dépasse la fenêtre). Erreur à récolter : « diviser la longueur divise le coût par token ». Vérifier que chaque binôme a pré-enregistré avant de calculer. 10 minutes.',
      en: 'Answers: d_head ×2 → 256 KiB/token and 32 GiB (quality possibly affected: wider heads); c ÷2 → 16 KiB/token and 2 GiB (quality affected: a tighter reconstruction); length ÷2 → per-token cost UNCHANGED, memory 8 GiB (quality affected only if useful content exceeds the window). Error to harvest: “halving the length halves the per-token cost”. Check that every pair pre-registered before computing. Ten minutes.',
    },
  },
};

assets['advanced-19'] = {
  "diagram": {
    "fr": "           h_t (représentation du token t)\n                      │\n                      ▼\n              ┌───────────────┐  E = 4 logits par token ;\n              │    ROUTEUR    │  exemple de calcul sur 3 :\n              └───────┬───────┘  [2,1 ; 1,8 ; 0,2]\n                      ▼  softmax → [0,529 ; 0,392 ; 0,079]\n              ┌───────────────┐\n              │  TOP-k (k=2)  │  garde E1, E2\n              └───────┬───────┘\n      ┌──────────┬────┴─────┬──────────┬──────────┐\n      ▼          ▼          ▼          ▼          ▼\n ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌──────────┐\n │ E1 C=5 │ │ E2 C=5 │ │ E3 C=5 │ │ E4 C=5 │ │ PARTAGÉ  │\n │ 6 dem. │ │ 4 dem. │ │ 3 dem. │ │ 3 dem. │ │ toujours │\n │ ❌ 1   │ │   ok   │ │   ok   │ │   ok   │ │  actif   │\n │ rejeté │ │        │ │        │ │        │ │          │\n └───┬────┘ └───┬────┘ └───┬────┘ └───┬────┘ └────┬─────┘\n     └──────────┴──────────┴──────────┴───────────┘\n                      ▼  somme pondérée + résiduel\n                   h_t′  (all-to-all retour si multi-GPU)",
    "en": "           h_t (representation of token t)\n                      │\n                      ▼\n              ┌───────────────┐  E = 4 logits per token;\n              │    ROUTER     │  worked example over 3:\n              └───────┬───────┘  [2.1, 1.8, 0.2]\n                      ▼  softmax → [0.529, 0.392, 0.079]\n              ┌───────────────┐\n              │  TOP-k (k=2)  │  keeps E1, E2\n              └───────┬───────┘\n      ┌──────────┬────┴─────┬──────────┬──────────┐\n      ▼          ▼          ▼          ▼          ▼\n ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌──────────┐\n │ E1 C=5 │ │ E2 C=5 │ │ E3 C=5 │ │ E4 C=5 │ │  SHARED  │\n │ 6 req. │ │ 4 req. │ │ 3 req. │ │ 3 req. │ │  always  │\n │ ❌ 1   │ │   ok   │ │   ok   │ │   ok   │ │   on     │\n │dropped │ │        │ │        │ │        │ │          │\n └───┬────┘ └───┬────┘ └───┬────┘ └───┬────┘ └────┬─────┘\n     └──────────┴──────────┴──────────┴───────────┘\n                      ▼  weighted sum + residual\n                   h_t′  (all-to-all return if multi-GPU)"
  },
  "trace": {
    "fr": "LOT : T = 8 tokens, E = 4 experts, k = 2, facteur de capacité f = 1,25\nCAPACITÉ C = ceil(T×k/E × f) = ceil(8×2/4 × 1,25) = ceil(5) = 5\n\nROUTEUR sur t1 (exemple de calcul réduit à 3 experts ; le lot utilise E = 4) :\n  logits [2,1 ; 1,8 ; 0,2]\n  exp = [8,166 ; 6,050 ; 1,221]   somme = 15,437\n  softmax = [0,529 ; 0,392 ; 0,079]\n  top-2 → E1, E2 ; poids renormalisés 0,529/0,921 = 0,574 et 0,426\n\nAFFECTATIONS (ordre d’arrivée dans le lot) :\n  t1 → E1,E2   t2 → E1,E3   t3 → E1,E2   t4 → E1,E4\n  t5 → E1,E3   t6 → E1,E2   t7 → E2,E4   t8 → E3,E4\n\nCOMPTAGE      E1 = 6   E2 = 4   E3 = 3   E4 = 3   (total 16 = 8×2 ✅)\n\nE2, E3, E4 ≤ 5 → acceptés                              ✅\nE1 = 6 > C = 5 → le 6ᵉ arrivé (t6) est rejeté          ❌\n  (hypothèse d’illustration : t6 a les mêmes logits que t1)\n  t6 ne reçoit que E2 : sa sortie ne porte que 0,426\n  du mélange prévu ; 57,4 % du signal expert est perdu,\n  seul le résiduel + l’expert partagé sauvent le token.\n\nUTILISATION : E1 5/5=100 %  E2 4/5=80 %  E3 3/5=60 %  E4 3/5=60 %\n  slots réservés 4×5 = 20, utilisés 15 → 25 % de padding payé au all-to-all\n\nCONTRÔLE DE FORME : logits [T=8, E=4] → dispatch [E=4, C=5, d_model].\nUn buffer [4, 4, d] refuserait E1 dès le 5ᵉ token : la capacité est une\ndimension de tenseur, pas une politique optionnelle.\n\nPARAMÈTRES : 64 experts routés × 0,4 Md + 1 partagé × 0,4 Md = 26 Md total\n  actifs par token = (2 + 1) × 0,4 Md = 1,2 Md → ratio ≈ 21×",
    "en": "BATCH: T = 8 tokens, E = 4 experts, k = 2, capacity factor f = 1.25\nCAPACITY C = ceil(T×k/E × f) = ceil(8×2/4 × 1.25) = ceil(5) = 5\n\nROUTER on t1 (worked example reduced to 3 experts; the batch uses E = 4):\n  logits [2.1, 1.8, 0.2]\n  exp = [8.166, 6.050, 1.221]   sum = 15.437\n  softmax = [0.529, 0.392, 0.079]\n  top-2 → E1, E2; renormalized weights 0.529/0.921 = 0.574 and 0.426\n\nASSIGNMENTS (arrival order within the batch):\n  t1 → E1,E2   t2 → E1,E3   t3 → E1,E2   t4 → E1,E4\n  t5 → E1,E3   t6 → E1,E2   t7 → E2,E4   t8 → E3,E4\n\nCOUNTS        E1 = 6   E2 = 4   E3 = 3   E4 = 3   (total 16 = 8×2 ✅)\n\nE2, E3, E4 ≤ 5 → accepted                              ✅\nE1 = 6 > C = 5 → the 6th arrival (t6) is dropped       ❌\n  (illustration assumption: t6 shares t1’s logits)\n  t6 only gets E2: its output carries just 0.426 of the\n  intended mixture; 57.4% of the expert signal is lost,\n  and only the residual + shared expert rescue the token.\n\nUTILIZATION: E1 5/5=100%  E2 4/5=80%  E3 3/5=60%  E4 3/5=60%\n  slots reserved 4×5 = 20, used 15 → 25% padding paid over all-to-all\n\nSHAPE CHECK: logits [T=8, E=4] → dispatch [E=4, C=5, d_model].\nA [4, 4, d] buffer would refuse E1 at its 5th token: capacity is a\ntensor dimension, not an optional policy.\n\nPARAMETERS: 64 routed experts × 0.4B + 1 shared × 0.4B = 26B total\n  active per token = (2 + 1) × 0.4B = 1.2B → ratio ≈ 21×"
  },
  "table": {
    "title": {
      "fr": "Politiques de débordement quand E1 reçoit 6 tokens pour C = 5",
      "en": "Overflow policies when E1 receives 6 tokens for C = 5"
    },
    "headers": {
      "fr": [
        "Politique",
        "Ce qui arrive à t6",
        "Coût réel"
      ],
      "en": [
        "Policy",
        "What happens to t6",
        "Real cost"
      ]
    },
    "rows": {
      "fr": [
        [
          "Abandon (drop)",
          "perd E1, garde 0,426 du mélange (logits de t1 supposés)",
          "qualité dégradée, latence stable"
        ],
        [
          "Report sur E2/E3",
          "traité par le 3ᵉ meilleur score",
          "décision du routeur contournée"
        ],
        [
          "Capacité f = 2,0 (C = 8)",
          "accepté, aucun rejet",
          "32 slots pour 16 tokens : 50 % de padding"
        ],
        [
          "File d’attente",
          "traité au micro-lot suivant",
          "all-to-all supplémentaire, latence en dents de scie"
        ]
      ],
      "en": [
        [
          "Drop",
          "loses E1, keeps 0.426 of the mixture (t1’s logits assumed)",
          "degraded quality, stable latency"
        ],
        [
          "Reroute to E2/E3",
          "handled by the 3rd-best score",
          "router decision overridden"
        ],
        [
          "Capacity f = 2.0 (C = 8)",
          "accepted, nothing dropped",
          "32 slots for 16 tokens: 50% padding"
        ],
        [
          "Queue to next batch",
          "processed in the next micro-batch",
          "extra all-to-all, sawtooth latency"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "Ici 26 Md de paramètres au total mais 1,2 Md actifs par token. Quelle grandeur détermine la mémoire du GPU au chargement, et laquelle détermine les FLOPs par token ?",
      "en": "Here 26B total parameters but 1.2B active per token. Which quantity determines GPU memory at load time, and which determines FLOPs per token?"
    },
    {
      "fr": "Le routeur donne [0,529 ; 0,392 ; 0,079] pour t1. Que se passerait-il si le troisième logit passait de 0,2 à 1,9 — quelle décision top-2 change, et le routeur a-t-il pour autant « compris » le token ?",
      "en": "The router gives [0.529, 0.392, 0.079] for t1. What if the third logit went from 0.2 to 1.9 — which top-2 decision changes, and has the router thereby “understood” the token?"
    },
    {
      "fr": "Les poids renormalisés de t1 sont 0,574 et 0,426. Recalculez-les à partir de 0,529 et 0,392, puis dites ce que l’expert partagé ajoute à cette somme et pourquoi il n’entre pas dans le top-2.",
      "en": "The renormalized weights for t1 are 0.574 and 0.426. Recompute them from 0.529 and 0.392, then say what the shared expert adds to that sum and why it is not part of the top-2."
    },
    {
      "fr": "C = ceil(8×2/4 × 1,25) = 5 et E1 en demande 6. Recalculez C pour f = 1,0 puis f = 2,0 : combien de tokens sont rejetés dans chaque cas, et combien de slots restent vides ?",
      "en": "C = ceil(8×2/4 × 1.25) = 5 and E1 requests 6. Recompute C for f = 1.0 then f = 2.0: how many tokens are dropped in each case, and how many slots stay empty?"
    },
    {
      "fr": "La répartition observée est 6/4/3/3 au lieu de 4/4/4/4. Une perte auxiliaire très forte la ramènerait à l’uniforme : qu’est-ce qui serait perdu si E1 était le seul expert utile pour ces tokens ?",
      "en": "The observed split is 6/4/3/3 instead of 4/4/4/4. A very strong auxiliary loss would force it uniform: what would be lost if E1 were the only useful expert for those tokens?"
    },
    {
      "fr": "15 slots utilisés sur 20 réservés partent quand même sur le réseau. Si les 4 experts vivent sur 4 GPU, combien d’allers-retours all-to-all un seul token top-2 déclenche-t-il, et pourquoi 1,2 Md actifs ne garantissent pas la vitesse ?",
      "en": "15 used slots out of 20 reserved still travel over the network. If the 4 experts live on 4 GPUs, how many all-to-all hops does a single top-2 token trigger, and why do 1.2B active parameters not guarantee speed?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Chaque expert se spécialise dans un domaine : maths, code, français. »",
        "en": "“Each expert specializes in a domain: math, code, French.”"
      },
      "repair": {
        "fr": "Le routeur produit des logits appris ([2,1 ; 1,8 ; 0,2]), pas des étiquettes. Dans la trace, t1 et t3 partent tous deux vers E1+E2 sans partager de thème, et t6 finit chez E2 uniquement parce que E1 était plein. La spécialisation observée est statistique, souvent illisible, et modifiable par la seule perte d’équilibrage.",
        "en": "The router emits learned logits ([2.1, 1.8, 0.2]), not labels. In the trace t1 and t3 both go to E1+E2 without sharing a topic, and t6 ends on E2 only because E1 was full. Observed specialization is statistical, often unreadable, and reshaped by the balancing loss alone."
      }
    },
    {
      "claim": {
        "fr": "« 1,2 Md actifs sur 26 Md, donc c’est 21× plus rapide qu’un dense équivalent. »",
        "en": "“1.2B active out of 26B, so it is 21× faster than an equivalent dense model.”"
      },
      "repair": {
        "fr": "Le ratio 21× ne concerne que les FLOPs. Les 26 Md doivent résider en mémoire, les 20 slots réservés (dont 25 % de padding) traversent le all-to-all dans les deux sens, et le pas est cadencé par l’expert le plus chargé — E1 à 100 % d’occupation. En pratique la latence est souvent dominée par la communication, pas par le calcul actif.",
        "en": "The 21× ratio concerns FLOPs only. All 26B must sit in memory, the 20 reserved slots (25% of them padding) cross the all-to-all in both directions, and the step is paced by the busiest expert — E1 at 100% occupancy. In practice latency is often dominated by communication, not active compute."
      }
    }
  ],
  "notes": [
    {
      "fr": "Ouvrir par un vote : « 26 Md ou 1,2 Md — quel chiffre commandez-vous au fournisseur de GPU ? » Les deux chiffres ont un usage, et c’est la confusion entre les deux qui coûte des budgets réels.",
      "en": "Open with a vote: “26B or 1.2B — which number do you quote your GPU vendor?” Both numbers have a use, and confusing them is what wrecks real budgets."
    },
    {
      "fr": "Faire calculer le softmax à la main une seule fois, puis effacer les scores et demander de deviner le domaine du token. L’impossibilité de répondre est l’enseignement, pas un échec de l’exercice.",
      "en": "Have the softmax computed by hand exactly once, then erase the scores and ask them to guess the token’s domain. The impossibility of answering is the lesson, not a failed exercise."
    },
    {
      "fr": "Distribuer les 8 tokens à 4 apprenants « experts » physiquement dans la salle, avec 5 jetons chacun. Le débordement se vit mieux qu’il ne s’explique.",
      "en": "Physically hand the 8 tokens to 4 learner-“experts” in the room, 5 chips each. Overflow is better lived than explained."
    },
    {
      "fr": "Ne pas annoncer C = 5 : faire dériver la formule, puis laisser la salle découvrir que E1 en veut 6. Le rejet doit être une surprise calculée par eux.",
      "en": "Do not announce C = 5: derive the formula, then let the room discover that E1 wants 6. The drop must be a surprise they computed themselves."
    },
    {
      "fr": "Poser le dilemme comme un curseur, pas comme un réglage : « poussez l’équilibrage jusqu’à 4/4/4/4 — qu’avez-vous cassé ? » Faire nommer la perte avant de donner le terme « spécialisation ».",
      "en": "Frame the dilemma as a slider, not a setting: “push balancing to 4/4/4/4 — what did you break?” Have them name the loss before you supply the word “specialization”."
    },
    {
      "fr": "Faire dessiner les 4 GPU au tableau et tracer le trajet de t7 (E2 puis E4) aller-retour. Compter les flèches à voix haute recadre le débat « MoE = gratuit » en trente secondes.",
      "en": "Have the 4 GPUs drawn on the board and trace t7’s path (E2 then E4) there and back. Counting arrows aloud reframes the “MoE is free” debate in thirty seconds."
    }
  ],
  problemNotes: [
    {
      fr: 'Vote d’ouverture : « 26 Md ou 1,2 Md — lequel dimensionne votre commande de GPU ? ». Garder le décompte affiché : le beat montre que les deux chiffres servent, mais pas au même poste de budget.',
      en: 'Opening vote: “26B or 1.2B — which sizes your GPU order?”. Keep the tally posted: the beat shows both numbers matter, but on different budget lines.',
    },
    {
      fr: 'Demander d’abord : « comment VOUS aiguilleriez les tokens ? » — par langue ? par thème ? Les règles proposées sont toutes rigides : c’est le contraste voulu avec l’aiguillage appris du beat.',
      en: 'Ask first: “how would YOU route the tokens?” — by language? by topic? Every proposed rule is rigid: exactly the intended contrast with the beat’s learned switchboard.',
    },
    {
      fr: 'Question éclair : « pourquoi pas k = 64 ? pourquoi pas k = 1 ? ». Chaque extrême se réfute en une phrase — coût dense d’un côté, gradient fragile de l’autre. Le beat justifie le milieu.',
      en: 'Flash question: “why not k = 64? why not k = 1?”. Each extreme refutes itself in one sentence — dense cost on one side, fragile gradient on the other. The beat justifies the middle.',
    },
    {
      fr: 'Faire jouer la scène avant la formule : 4 apprenants-experts, 5 jetons chacun, 16 affectations à distribuer selon la trace. Le rejet de t6 doit ARRIVER physiquement avant d’être expliqué.',
      en: 'Stage it before the formula: 4 learner-experts, 5 chips each, 16 assignments dealt out per the trace. t6’s rejection must physically HAPPEN before being explained.',
    },
    {
      fr: 'Écrire 6/4/3/3 au tableau et demander : « faut-il forcer 4/4/4/4 ? ». Laisser le débat pour/contre s’installer deux minutes — ce débat est précisément le curseur que le beat formalise.',
      en: 'Write 6/4/3/3 on the board and ask: “should we force 4/4/4/4?”. Let the for/against debate run two minutes — that debate is precisely the slider the beat formalizes.',
    },
    {
      fr: 'Faire dessiner les 4 GPU et tracer le trajet complet de t7 (vers E2, vers E4, deux retours). Compter les traversées à voix haute AVANT d’introduire le mot « all-to-all ».',
      en: 'Have the 4 GPUs drawn and t7’s full path traced (to E2, to E4, two returns). Count the crossings aloud BEFORE introducing the word “all-to-all”.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : la mémoire au chargement suit les 26 Md — tous les experts résident ; les FLOPs par token suivent les 1,2 Md actifs. Erreur attendue, à récolter explicitement : « les 26 Md déterminent les FLOPs ». Les deux chiffres servent, sur deux postes différents.',
      en: 'Answer: load-time memory follows the 26B — every expert resides; FLOPs per token follow the 1.2B active. Expected wrong answer, worth harvesting explicitly: “the 26B determines FLOPs”. Both numbers matter, on two different budget lines.',
    },
    {
      fr: 'Réponse : logits [2,1 ; 1,8 ; 1,9] → softmax ≈ [0,391 ; 0,289 ; 0,320] : le top-2 devient E1 et E3 — E3 remplace E2. Et non, le routeur n’a rien « compris » : un score appris a bougé, la décision a basculé. Erreur attendue : chercher une explication sémantique au basculement.',
      en: 'Answer: logits [2.1, 1.8, 1.9] → softmax ≈ [0.391, 0.289, 0.320]: the top-2 becomes E1 and E3 — E3 replaces E2. And no, the router “understood” nothing: a learned score moved, the decision flipped. Expected wrong answer: hunting for a semantic explanation of the flip.',
    },
    {
      fr: 'Réponse : 0,529/0,921 = 0,574 et 0,392/0,921 = 0,426, avec 0,921 = 0,529 + 0,392. L’expert partagé s’ajoute hors renormalisation — toujours actif, il n’est pas en compétition : il traite tous les tokens. Erreur attendue : renormaliser sur les trois scores.',
      en: 'Answer: 0.529/0.921 = 0.574 and 0.392/0.921 = 0.426, with 0.921 = 0.529 + 0.392. The shared expert adds outside the renormalization — always on, it competes with nobody: it processes every token. Expected wrong answer: renormalizing over all three scores.',
    },
    {
      fr: 'Réponse : f = 1,0 → C = 4 : E1 rejette 2 tokens (6 − 4), 16 slots dont 14 remplis (2 vides) ; f = 2,0 → C = 8 : zéro rejet, 32 slots dont 16 utilisés (16 vides). Erreurs attendues : oublier le ceil, ou compter des rejets chez E2-E4 — seul E1 déborde.',
      en: 'Answer: f = 1.0 → C = 4: E1 drops 2 tokens (6 − 4), 16 slots with 14 filled (2 empty); f = 2.0 → C = 8: zero drops, 32 slots with 16 used (16 empty). Expected misses: forgetting the ceil, or counting drops at E2-E4 — only E1 overflows.',
    },
    {
      fr: 'Réponse : si E1 est réellement le meilleur pour ces tokens, forcer 4/4/4/4 les envoie vers des experts moins bons — la qualité paie l’uniformité. La perte d’équilibrage combat alors la spécialisation utile : c’est un curseur, pas un objectif. Erreur attendue : « l’uniforme est toujours la cible ».',
      en: 'Answer: if E1 genuinely is best for those tokens, forcing 4/4/4/4 sends them to worse experts — quality pays for uniformity. The balancing loss then fights useful specialization: it is a slider, not a goal. Expected wrong answer: “uniform is always the target”.',
    },
    {
      fr: 'Réponse : deux experts distants = deux allers + deux retours = quatre traversées réseau pour UN token ; et le buffer [E, C, d] voyage en entier, padding compris. Les 1,2 Md actifs mesurent le calcul, pas le réseau. Erreur attendue : « moins de FLOPs = plus rapide ».',
      en: 'Answer: two remote experts = two out + two back = four network crossings for ONE token; and the [E, C, d] buffer travels whole, padding included. The 1.2B active parameters measure compute, not the network. Expected wrong answer: “fewer FLOPs = faster”.',
    },
  ],
  conceptVisuals: {
    0: {
      body: {
        fr: '                    dense 26 Md        MoE 64 + 1 experts\nparamètres          26 Md              26 Md\nen mémoire GPU      26 Md              26 Md    ← identique !\nFLOPs par token     ∝ 26 Md            ∝ 1,2 Md (top-2 + partagé)\n\n                    ratio ≈ 21× — sur les FLOPs, et seulement là',
        en: '                    dense 26B          MoE 64 + 1 experts\nparameters          26B                26B\nin GPU memory       26B                26B      ← identical!\nFLOPs per token     ∝ 26B              ∝ 1.2B  (top-2 + shared)\n\n                    ratio ≈ 21× — on FLOPs, and only there',
      },
      note: {
        fr: 'Faire entourer la ligne « en mémoire GPU » : c’est elle qui casse l’intuition « MoE = petit modèle ». Revenir à cette ligne au beat communication, quand la latence s’ajoutera au tableau.',
        en: 'Have the “in GPU memory” row circled: it is the one that breaks the “MoE = small model” intuition. Return to this row in the communication beat, when latency joins the picture.',
      },
    },
    3: {
      body: {
        fr: 'buffer de dispatch [E, C, d]  avec C = 5\n\n       slot →   1     2     3     4     5     demandes\nE1             t1    t2    t3    t4    t5     6 → ❌ t6 rejeté\nE2             t1    t3    t6    t7     ·     4\nE3             t2    t5    t8     ·     ·     3\nE4             t4    t7    t8     ·     ·     3\n\n16 affectations, 20 slots : 15 remplis, 5 vides, 1 rejet',
        en: 'dispatch buffer [E, C, d]  with C = 5\n\n       slot →   1     2     3     4     5     requests\nE1             t1    t2    t3    t4    t5     6 → ❌ t6 dropped\nE2             t1    t3    t6    t7     ·     4\nE3             t2    t5    t8     ·     ·     3\nE4             t4    t7    t8     ·     ·     3\n\n16 assignments, 20 slots: 15 filled, 5 empty, 1 dropped',
      },
      note: {
        fr: 'Faire vérifier les comptes ligne par ligne contre la liste d’affectations de la trace, puis demander : « qui décide que c’est t6 qui saute, et pas t1 ? » — l’ordre d’arrivée, une décision d’implémentation, pas de qualité.',
        en: 'Have the counts checked row by row against the trace’s assignment list, then ask: “who decides t6 is the one to go, and not t1?” — arrival order, an implementation decision, not a quality one.',
      },
    },
    5: {
      body: {
        fr: 'trajet d’UN token top-2 (experts sur des GPU distincts)\n\n        t1 (top-2 : E1, E2)\nGPU d’origine ──▶ GPU(E1) ──▶ retour   ┐ deux allers-retours\nGPU d’origine ──▶ GPU(E2) ──▶ retour   ┘ par token top-2\n\nle buffer [4 experts × 5 slots] fait le même voyage —\n15 slots utiles et 5 vides paient le même all-to-all',
        en: 'the journey of ONE top-2 token (experts on separate GPUs)\n\n        t1 (top-2: E1, E2)\norigin GPU ──▶ GPU(E1) ──▶ return      ┐ two round trips\norigin GPU ──▶ GPU(E2) ──▶ return      ┘ per top-2 token\n\nthe [4 experts × 5 slots] buffer makes the same trip —\n15 useful slots and 5 empty ones pay the same all-to-all',
      },
      note: {
        fr: 'Faire multiplier : 8 tokens × 2 experts × 2 sens = 32 traversées pour un seul pas de couche MoE. Puis demander ce qui change si les 4 experts partagent un GPU — tout le beat tient dans cette réponse.',
        en: 'Have them multiply: 8 tokens × 2 experts × 2 directions = 32 crossings for a single MoE layer step. Then ask what changes if all 4 experts share one GPU — the whole beat sits in that answer.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Reprenez le lot de la trace (T = 8, E = 4, k = 2, f = 1,25).\n\n1. Pré-enregistrez : que devient le nombre de rejets si k passe à 1 (f inchangé) ? Et si f passe à 1,5 (k = 2) ?\n2. Calculez C et les rejets dans les deux cas, en réutilisant les affectations de la trace (premier expert de chaque paire pour k = 1).\n3. Concluez : lequel des deux leviers achète de la qualité, et avec quelle monnaie ?',
      en: 'Rerun the trace’s batch (T = 8, E = 4, k = 2, f = 1.25).\n\n1. Pre-register: what happens to the drop count if k goes to 1 (f unchanged)? And if f goes to 1.5 (k = 2)?\n2. Compute C and the drops in both cases, reusing the trace’s assignments (first expert of each pair for k = 1).\n3. Conclude: which of the two levers buys quality, and in what currency?',
    },
    notes: {
      fr: 'Réponses : k = 1 → C = ceil(8×1/4 × 1,25) = 3 ; la charge top-1 devient 6/1/1/0 et E1 rejette 3 tokens sur 6 — moins de calcul, plus de casse. f = 1,5 → C = 6 : zéro rejet, mais 24 slots pour 16 affectations = 33 % de padding payé au all-to-all. Conclusion attendue : f achète de la qualité (moins de rejets) en monnaie de padding et de latence ; k achète du calcul en monnaie de robustesse du mélange. Vérifier les pré-enregistrements avant tout calcul. 10 minutes.',
      en: 'Answers: k = 1 → C = ceil(8×1/4 × 1.25) = 3; the top-1 load becomes 6/1/1/0 and E1 drops 3 of its 6 — less compute, more breakage. f = 1.5 → C = 6: zero drops, but 24 slots for 16 assignments = 33% padding paid over the all-to-all. Expected conclusion: f buys quality (fewer drops) in the currency of padding and latency; k buys compute in the currency of mixture robustness. Check pre-registrations before any computation. Ten minutes.',
    },
  },
};

assets['advanced-20'] = {
  "diagram": {
    "fr": "  x₀ ──┬───────────────────────────────────────────┐\n        │                                           │ checkpoint\n   ┌────▼────┐                                       │\n   │  F₀(x)  │──▶ ⊕ ──▶ x₁ = x₀ + F₀(x₀)             │\n   └─────────┘                                       │\n             … 12 couches d’additions …              │\n  x₁₂ ─┬──────────────────────────────────────────┐  │ checkpoint\n   ┌───▼─────┐                                    │  │\n   │ F₁₂(x)  │──▶ ⊕ ──▶ …                         │  │\n   └─────────┘                                    │  │\n             … 12 couches d’additions …           │  │\n  x₂₄ ─┬───────────────────────────────────────┐  │  │ checkpoint\n       │                                       │  │  │\n   ┌───▼─────────┐   q₂₄                       ▼  ▼  ▼\n   │ COUCHE 24   │──────▶ scores [2 ; 1 ; 0] sur {x₂₄,x₁₂,x₀}\n   │  requête    │        softmax [0,67 ; 0,24 ; 0,09]\n   └─────────────┘              │\n                                ▼\n                     y = 0,67·x₂₄ + 0,24·x₁₂ + 0,09·x₀\n                                │\n                                ▼  ⊕ résiduel → couche 25",
    "en": "  x₀ ──┬───────────────────────────────────────────┐\n        │                                           │ checkpoint\n   ┌────▼────┐                                       │\n   │  F₀(x)  │──▶ ⊕ ──▶ x₁ = x₀ + F₀(x₀)             │\n   └─────────┘                                       │\n              … 12 layers of additions …             │\n  x₁₂ ─┬──────────────────────────────────────────┐  │ checkpoint\n   ┌───▼─────┐                                    │  │\n   │ F₁₂(x)  │──▶ ⊕ ──▶ …                         │  │\n   └─────────┘                                    │  │\n              … 12 layers of additions …          │  │\n  x₂₄ ─┬───────────────────────────────────────┐  │  │ checkpoint\n       │                                       │  │  │\n   ┌───▼─────────┐   q₂₄                       ▼  ▼  ▼\n   │  LAYER 24   │──────▶ scores [2, 1, 0] over {x₂₄,x₁₂,x₀}\n   │   query     │        softmax [0.67, 0.24, 0.09]\n   └─────────────┘              │\n                                ▼\n                     y = 0.67·x₂₄ + 0.24·x₁₂ + 0.09·x₀\n                                │\n                                ▼  ⊕ residual → layer 25"
  },
  "trace": {
    "fr": "RÈGLE : x_{l+1} = x_l + F_l(x_l)\n\nDILUTION (contributions approximativement orthogonales, ‖F_l‖ = 0,5)\n  ‖x_l‖² ≈ ‖x₀‖² + l × 0,25   avec ‖x₀‖ = 1\n  l = 0   → ‖x‖² = 1     part de x₀ = 100 %\n  l = 12  → ‖x‖² = 4     part de x₀ = 25 %\n  l = 24  → ‖x‖² = 7     part de x₀ ≈ 14,3 %\n  l = 48  → ‖x‖² = 13    part de x₀ ≈ 7,7 %   ← présent, mais noyé\n\nMÉLANGE SUR LA PROFONDEUR, checkpoints {x₂₄, x₁₂, x₀}, scores [2 ; 1 ; 0]\n  exp = [7,389 ; 2,718 ; 1,000]   somme = 11,107\n  softmax = [0,665 ; 0,245 ; 0,090]                 ✅ somme = 1,000\n  y = 0,665·x₂₄ + 0,245·x₁₂ + 0,090·x₀\n  x₀ pèse 9 % après le mélange contre 14,3 % de part d’énergie\n  résiduelle : la récupération se choisit, elle ne se subit plus.\n\nCAS DÉGÉNÉRÉ : scores [1,0 ; 1,0 ; 1,0]\n  softmax = [0,333 ; 0,333 ; 0,333]                 ❌\n  y = moyenne des trois checkpoints. Le module ne récupère rien :\n  il refait, en plus cher, ce que le résiduel faisait déjà gratuitement.\n\nCOÛT DE STOCKAGE (d_model = 4096, 4 096 tokens, BF16)\n  1 checkpoint = 4096 × 4096 × 2 = 33 554 432 o = 32 Mio\n  48 couches toutes stockées → 48 × 32 Mio = 1 536 Mio = 1,5 Gio  ❌\n  blocs de 12 → 4 checkpoints  → 128 Mio                          ✅ ÷12\n\nCONTRÔLE DE FORME : q ∈ R^{4096}, états empilés [J=3, 4096]\n  → scores [3] → poids [3] → y ∈ R^{4096}. Passer à J=4 change [3]→[4],\n  jamais la dimension de y.",
    "en": "RULE: x_{l+1} = x_l + F_l(x_l)\n\nDILUTION (roughly orthogonal contributions, ‖F_l‖ = 0.5)\n  ‖x_l‖² ≈ ‖x₀‖² + l × 0.25   with ‖x₀‖ = 1\n  l = 0   → ‖x‖² = 1     share of x₀ = 100%\n  l = 12  → ‖x‖² = 4     share of x₀ = 25%\n  l = 24  → ‖x‖² = 7     share of x₀ ≈ 14.3%\n  l = 48  → ‖x‖² = 13    share of x₀ ≈ 7.7%   ← present, but drowned\n\nDEPTH MIXTURE, checkpoints {x₂₄, x₁₂, x₀}, scores [2, 1, 0]\n  exp = [7.389, 2.718, 1.000]   sum = 11.107\n  softmax = [0.665, 0.245, 0.090]                   ✅ sums to 1.000\n  y = 0.665·x₂₄ + 0.245·x₁₂ + 0.090·x₀\n  x₀ weighs 9% after mixing versus a 14.3% share of residual energy:\n  retrieval is now chosen rather than merely endured.\n\nDEGENERATE CASE: scores [1.0, 1.0, 1.0]\n  softmax = [0.333, 0.333, 0.333]                   ❌\n  y = mean of the three checkpoints. The module retrieves nothing:\n  it redoes, more expensively, what the residual already did for free.\n\nSTORAGE COST (d_model = 4096, 4,096 tokens, BF16)\n  1 checkpoint = 4096 × 4096 × 2 = 33,554,432 B = 32 MiB\n  all 48 layers stored → 48 × 32 MiB = 1,536 MiB = 1.5 GiB   ❌\n  blocks of 12 → 4 checkpoints → 128 MiB                     ✅ ÷12\n\nSHAPE CHECK: q ∈ R^{4096}, stacked states [J=3, 4096]\n  → scores [3] → weights [3] → y ∈ R^{4096}. Moving to J=4 changes\n  [3]→[4], never the dimension of y."
  },
  "table": {
    "title": {
      "fr": "Granularité des checkpoints de profondeur (48 couches, 32 Mio l’unité)",
      "en": "Depth-checkpoint granularity (48 layers, 32 MiB each)"
    },
    "headers": {
      "fr": [
        "Espacement",
        "Stockage",
        "Qualité de récupération"
      ],
      "en": [
        "Spacing",
        "Storage",
        "Retrieval quality"
      ]
    },
    "rows": {
      "fr": [
        [
          "Toutes les couches (48)",
          "1,5 Gio",
          "la plus fine, scores quasi redondants entre voisines"
        ],
        [
          "Tous les 4 (12 états)",
          "384 Mio",
          "fine, distingue encore début et fin de bloc"
        ],
        [
          "Tous les 12 (4 états)",
          "128 Mio",
          "grossière : un seul point par phase de traitement"
        ],
        [
          "x₀ seul (1 état)",
          "32 Mio",
          "aucun choix : le mélange dégénère en résiduel long"
        ]
      ],
      "en": [
        [
          "Every layer (48)",
          "1.5 GiB",
          "finest, scores nearly redundant between neighbours"
        ],
        [
          "Every 4 (12 states)",
          "384 MiB",
          "fine, still separates block start from block end"
        ],
        [
          "Every 12 (4 states)",
          "128 MiB",
          "coarse: one point per processing phase"
        ],
        [
          "x₀ only (1 state)",
          "32 MiB",
          "no choice left: the mixture degenerates to a long residual"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "Dans x_{l+1} = x_l + F_l(x_l), supposez F_l ≡ 0 sur douze couches. Que vaut x₁₂, et qu’est-ce que cela dit du gradient qui remonte par ce chemin ?",
      "en": "In x_{l+1} = x_l + F_l(x_l), suppose F_l ≡ 0 for twelve layers. What is x₁₂, and what does that say about the gradient flowing back along that path?"
    },
    {
      "fr": "La part d’énergie de x₀ tombe de 100 % à 7,7 % entre la couche 0 et la couche 48. Vérifiez ce 7,7 % avec ‖x_l‖² ≈ 1 + 0,25·l (hypothèse : contributions orthogonales), puis dites si l’information de x₀ a été effacée ou seulement diluée.",
      "en": "The energy share of x₀ falls from 100% to 7.7% between layer 0 and layer 48. Verify that 7.7% using ‖x_l‖² ≈ 1 + 0.25·l (assumption: orthogonal contributions), then say whether x₀’s information was erased or merely diluted."
    },
    {
      "fr": "On conserve {x₀, x₁₂, x₂₄} et pas les 45 autres états. Sur quel critère choisiriez-vous ces trois indices plutôt que {x₀, x₁, x₂}, et que perdez-vous exactement en ne gardant pas x₂₃ ?",
      "en": "We keep {x₀, x₁₂, x₂₄} and not the other 45 states. On what criterion would you choose those three indices rather than {x₀, x₁, x₂}, and what exactly is lost by not keeping x₂₃?"
    },
    {
      "fr": "Les scores [2 ; 1 ; 0] donnent [0,665 ; 0,245 ; 0,090]. Recalculez le softmax pour [4 ; 1 ; 0] : de combien x₀ recule-t-il, et le module a-t-il pour autant supprimé x₀ du flux ?",
      "en": "Scores [2, 1, 0] give [0.665, 0.245, 0.090]. Recompute the softmax for [4, 1, 0]: how far does x₀ drop, and has the module thereby removed x₀ from the stream?"
    },
    {
      "fr": "Passer de 48 checkpoints (1,5 Gio) à 4 (128 Mio) divise le stockage par 12. Quelle question la couche 24 ne peut plus poser une fois qu’elle ne dispose plus que de x₀, x₁₂ et x₂₄ ?",
      "en": "Going from 48 checkpoints (1.5 GiB) to 4 (128 MiB) divides storage by 12. Which question can layer 24 no longer ask once only x₀, x₁₂ and x₂₄ remain available?"
    },
    {
      "fr": "Le poids 0,665 sur x₂₄ est mesuré, pas interprété. Proposez une observation qui contredirait la lecture « la couche 24 porte le raisonnement », en utilisant le cas dégénéré [0,333 ; 0,333 ; 0,333].",
      "en": "The 0.665 weight on x₂₄ is measured, not interpreted. Propose an observation that would contradict the reading “layer 24 carries the reasoning”, using the degenerate case [0.333, 0.333, 0.333]."
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Après 48 couches, l’information de x₀ a été écrasée. »",
        "en": "“After 48 layers, the information in x₀ has been overwritten.”"
      },
      "repair": {
        "fr": "Rien n’est écrasé : l’addition est conservatrice, x₄₈ contient toujours x₀ intégralement. Ce qui change est le rapport signal/bruit — 7,7 % de l’énergie contre 100 % au départ. C’est précisément pourquoi un mélange sur la profondeur peut le remonter à 9 % de poids explicite : il ne restaure pas une information perdue, il la resélectionne.",
        "en": "Nothing is overwritten: addition is conservative and x₄₈ still contains x₀ in full. What changes is the signal-to-noise ratio — 7.7% of energy versus 100% at the start. That is exactly why a depth mixture can lift it back to 9% explicit weight: it does not restore lost information, it re-selects it."
      }
    },
    {
      "claim": {
        "fr": "« Un poids de 0,665 sur x₂₄ prouve que la couche 24 fait le travail. »",
        "en": "“A 0.665 weight on x₂₄ proves layer 24 does the work.”"
      },
      "repair": {
        "fr": "Ce poids décrit l’influence de x₂₄ dans ce module de récupération précis, à cette couche, sur ce token. Il ne dit rien de ce que la couche 24 calcule, ni du chemin résiduel qui transporte x₂₄ de toute façon. Le cas [0,333 ; 0,333 ; 0,333] le montre : des poids parfaitement lisibles peuvent correspondre à un module qui n’explique strictement rien.",
        "en": "That weight describes x₂₄’s influence inside this particular retrieval module, at this layer, for this token. It says nothing about what layer 24 computes, nor about the residual path that carries x₂₄ regardless. The [0.333, 0.333, 0.333] case makes it plain: perfectly readable weights can belong to a module that explains nothing at all."
      }
    }
  ],
  "notes": [
    {
      "fr": "Faire écrire la formule puis poser F_l ≡ 0 au tableau. Voir x₁₂ = x₀ apparaître fait comprendre le chemin identité plus vite que n’importe quel discours sur les gradients qui s’évanouissent.",
      "en": "Have the formula written, then set F_l ≡ 0 on the board. Watching x₁₂ = x₀ emerge conveys the identity path faster than any talk about vanishing gradients."
    },
    {
      "fr": "Faire deviner la part de x₀ à la couche 48 avant de la calculer. La salle annonce presque toujours « zéro » ; le 7,7 % obtenu ensuite installe la distinction dilution / effacement pour le reste de la séance.",
      "en": "Have them guess x₀’s share at layer 48 before computing it. The room almost always says “zero”; the 7.7% that follows plants the dilution-versus-erasure distinction for the rest of the session."
    },
    {
      "fr": "Demander à chacun de choisir trois indices de checkpoint parmi 48 et de justifier. Les désaccords dans la salle sont l’argument : il n’existe pas de placement canonique, seulement un compromis.",
      "en": "Have each person pick three checkpoint indices out of 48 and justify them. The disagreements in the room are the argument: there is no canonical placement, only a trade-off."
    },
    {
      "fr": "Faire calculer le softmax de [2 ; 1 ; 0] à la main, puis remplacer par [1 ; 1 ; 1] sans prévenir. La bascule vers 0,333 doit être vécue comme une panne, pas lue comme un contre-exemple.",
      "en": "Have the softmax of [2, 1, 0] computed by hand, then swap in [1, 1, 1] without warning. The flip to 0.333 should be experienced as a failure, not read as a counterexample."
    },
    {
      "fr": "Poser la question en ingénieur, budget en main : « 1,5 Gio de checkpoints, ou 128 Mio ? » Faire justifier le choix par la tâche visée, pas par une préférence esthétique pour la finesse.",
      "en": "Pose it as an engineer with a budget: “1.5 GiB of checkpoints, or 128 MiB?” Make them justify the choice by the target task, not by an aesthetic preference for granularity."
    },
    {
      "fr": "Terminer en demandant explicitement : « quelle expérience réfuterait votre interprétation du 0,665 ? » Refuser toute réponse qui ne propose pas une mesure ; c’est le seul garde-fou contre l’interprétabilité décorative.",
      "en": "Close by asking outright: “what experiment would refute your reading of the 0.665?” Reject any answer that does not propose a measurement; it is the only guard against decorative interpretability."
    }
  ],
  problemNotes: [
    {
      fr: 'Ouvrir par l’histoire d’échec : « avant 2015, au-delà d’environ vingt couches, les réseaux étaient PIRES en entraînement comme en test ». Recueillir des hypothèses ; noter « gradient » au tableau dès qu’il apparaît — le beat le matérialise avec F ≡ 0.',
      en: 'Open with the failure story: “before 2015, past roughly twenty layers, networks got WORSE in training and in test”. Collect hypotheses; write “gradient” on the board the moment it appears — the beat makes it concrete with F ≡ 0.',
    },
    {
      fr: 'Faire voter avant tout calcul : « après 48 couches, que reste-t-il de x₀ — 0 %, 8 %, 50 % ? ». Le vote majoritaire pour « zéro » est le matériau du beat ; l’afficher pour y revenir après le 7,7 %.',
      en: 'Vote before any computation: “after 48 layers, how much of x₀ remains — 0%, 8%, 50%?”. The majority vote for “zero” is the beat’s raw material; post it and return to it after the 7.7%.',
    },
    {
      fr: 'Analogie d’accroche : un document sans historique de versions. « Comment revenir au brouillon d’origine ? » — impossible, sauf à avoir enregistré des copies en route. C’est exactement ce que le beat installe.',
      en: 'Hook analogy: a document with no version history. “How do you get back to the original draft?” — you cannot, unless you saved copies along the way. That is exactly what the beat installs.',
    },
    {
      fr: 'Rappeler la session 12 en une question : « les trois rôles q, k, v — qui s’en souvient ? ». La rotation tokens → profondeurs tient en une phrase si la base est là ; sinon, 90 secondes de rappel avant le beat.',
      en: 'Recall session 12 with one question: “the three roles q, k, v — who remembers?”. The tokens → depths rotation takes one sentence if the base is there; otherwise, ninety seconds of recall before the beat.',
    },
    {
      fr: 'Budget en main : « 1,5 Gio de photos pour UNE séquence — qui signe ? ». Personne ne signe. Le blocage arrive alors comme une nécessité comptable, pas comme une astuce d’implémentation.',
      en: 'Budget in hand: “1.5 GiB of snapshots for ONE sequence — who signs off?”. Nobody signs. Blocking then arrives as an accounting necessity, not an implementation trick.',
    },
    {
      fr: 'Jouer l’avocat de l’excès : présenter le 0,665 comme « la preuve que la couche 24 pense ». Laisser la salle démonter l’argument elle-même ; le beat fournit ensuite le vocabulaire de la lecture bornée.',
      en: 'Play the over-claimer: present the 0.665 as “proof that layer 24 thinks”. Let the room dismantle the argument itself; the beat then supplies the vocabulary of the bounded reading.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : x₁₂ = x₀ — le flux traverse inchangé, et le gradient remonte par le chemin identité sans atténuation (jacobienne = I). Erreur attendue : « x₁₂ = 0 », en confondant F ≡ 0 avec x ≡ 0.',
      en: 'Answer: x₁₂ = x₀ — the stream passes through unchanged, and the gradient flows back along the identity path unattenuated (Jacobian = I). Expected wrong answer: “x₁₂ = 0”, confusing F ≡ 0 with x ≡ 0.',
    },
    {
      fr: 'Réponse : ‖x₄₈‖² ≈ 1 + 48 × 0,25 = 13, part de x₀ = 1/13 ≈ 7,7 % — diluée, pas effacée : l’addition conserve tout, c’est le rapport signal/bruit qui chute. Rappeler que le chiffre vaut sous l’hypothèse d’orthogonalité (maquette). Erreur attendue : conclure « effacée » du chiffre faible.',
      en: 'Answer: ‖x₄₈‖² ≈ 1 + 48 × 0.25 = 13, x₀’s share = 1/13 ≈ 7.7% — diluted, not erased: addition keeps everything, it is the signal-to-noise ratio that drops. Recall the figure holds under the orthogonality assumption (toy model). Expected wrong answer: concluding “erased” from the small number.',
    },
    {
      fr: 'Réponse : un critère de couverture — {x₀, x₁₂, x₂₄} échantillonne des phases de traitement distinctes ; {x₀, x₁, x₂} stocke trois états quasi identiques. Sans x₂₃, tout adressage fin de la fin du bloc 12-24 disparaît : « juste avant x₂₄ » devient une question impossible. Erreur attendue : « les premières couches comptent le plus ».',
      en: 'Answer: a coverage criterion — {x₀, x₁₂, x₂₄} samples distinct processing phases; {x₀, x₁, x₂} stores three nearly identical states. Without x₂₃, fine addressing of the end of block 12-24 disappears: “just before x₂₄” becomes an unaskable question. Expected wrong answer: “the earliest layers matter most”.',
    },
    {
      fr: 'Réponse : softmax([4 ; 1 ; 0]) ≈ [0,936 ; 0,047 ; 0,017] — x₀ tombe de 0,090 à 0,017. Mais non : x₀ reste intégralement dans le flux résiduel ; le module a seulement cessé de le resélectionner. Erreur attendue : « x₀ est supprimé » — la confusion module/flux de l’erreur fréquente 1.',
      en: 'Answer: softmax([4, 1, 0]) ≈ [0.936, 0.047, 0.017] — x₀ falls from 0.090 to 0.017. But no: x₀ remains fully in the residual stream; the module merely stopped re-selecting it. Expected wrong answer: “x₀ is removed” — the module/stream confusion of common error 1.',
    },
    {
      fr: 'Réponse : toute question visant l’intérieur d’un bloc — par exemple « l’état juste avant la couche 20 » : entre x₁₂ et x₂₄, plus rien n’est adressable. Erreur attendue : répondre en Mio (le coût) au lieu de répondre en questions perdues (la granularité).',
      en: 'Answer: any question aimed inside a block — for instance “the state just before layer 20”: between x₁₂ and x₂₄ nothing is addressable any more. Expected wrong answer: answering in MiB (the cost) instead of in lost questions (the granularity).',
    },
    {
      fr: 'Réponse attendue : une mesure du type « sur un jeu contrôlé, les poids restent ≈ [0,333…] ET la performance ne bouge pas quand on retire le module » — des poids lisibles sans effet causal réfutent la lecture. Exiger une mesure ; refuser toute reformulation narrative.',
      en: 'Expected answer: a measurement like “on a controlled set, the weights stay ≈ [0.333…] AND performance does not move when the module is removed” — readable weights with no causal effect refute the reading. Demand a measurement; reject any narrative rephrasing.',
    },
  ],
  conceptVisuals: {
    1: {
      body: {
        fr: 'part de x₀ dans ‖x_l‖²   (hypothèse : contributions orthogonales)\n\n100 % ●\n      │\n 25 % ┤             ●\n14,3 %┤                      ●\n 7,7 %┤                               ●   présent, mais noyé\n      └────┬────────┬─────────┬───────┬─▶ couche\n           0       12        24      48\n\nl’addition n’efface rien : elle enterre',
        en: 'share of x₀ in ‖x_l‖²    (assumption: orthogonal contributions)\n\n100 % ●\n      │\n 25 % ┤             ●\n14.3 %┤                      ●\n 7.7 %┤                               ●   present, but drowned\n      └────┬────────┬─────────┬───────┬─▶ layer\n           0       12        24      48\n\naddition erases nothing: it buries',
      },
      note: {
        fr: 'Confronter la courbe au vote d’ouverture (« zéro ») : le point 7,7 % est bas mais n’est pas zéro, et c’est toute la différence — on peut resélectionner ce qui est enterré, pas ce qui est effacé.',
        en: 'Confront the curve with the opening vote (“zero”): the 7.7% point is low but not zero, and that is the whole difference — you can re-select what is buried, not what is erased.',
      },
    },
    3: {
      body: {
        fr: 'attention (s.12) : une position lit d’AUTRES TOKENS, même couche\nattention (s.20) : une couche lit d’AUTRES PROFONDEURS, même token\n\n   tokens ────────▶                 profondeur ────────▶\n   t1   t2   t3   t4                x₀    x₁₂    x₂₄\n                   ▲                                ▲\n               q (de t4)                    q (de la couche 24)\n\nmême mécanique : requête, scores, softmax, mélange',
        en: 'attention (s.12): a position reads OTHER TOKENS, same layer\nattention (s.20): a layer reads OTHER DEPTHS, same token\n\n   tokens ────────▶                 depth ────────▶\n   t1   t2   t3   t4                x₀    x₁₂    x₂₄\n                   ▲                                ▲\n               q (from t4)                  q (from layer 24)\n\nsame machinery: query, scores, softmax, mixture',
      },
      note: {
        fr: 'Faire nommer, pour la version profondeur, ce qui joue le rôle des clés et des valeurs (les états conservés, deux fois). La symétrie avec la session 12 doit être énoncée par un apprenant, pas par le slide.',
        en: 'Have someone name, for the depth version, what plays the roles of keys and values (the retained states, both times). The symmetry with session 12 must be stated by a learner, not by the slide.',
      },
    },
    5: {
      body: {
        fr: 'ce que 0,665 sur x₂₄ DIT           ce qu’il NE DIT PAS\n─────────────────────────          ─────────────────────────\ninfluence de x₂₄ dans CE           ce que la couche 24\nmodule, cette couche,              calcule réellement\nce token\n                                   que le raisonnement\npoids re-mesurable,                « habite » la couche 24\nexpérience reproductible\n                                   test : poids plats [0,333…]\n                                   → lisibles, zéro explication',
        en: 'what 0.665 on x₂₄ SAYS            what it does NOT say\n─────────────────────────          ─────────────────────────\nx₂₄’s influence inside THIS        what layer 24 actually\nmodule, this layer,                computes\nthis token\n                                   that the reasoning\nre-measurable weight,              “lives” in layer 24\nreproducible experiment\n                                   test: flat weights [0.333…]\n                                   → readable, zero explanation',
      },
      note: {
        fr: 'Faire ajouter une troisième colonne à l’oral : « quelle expérience départagerait ? » (ablation du module, sonde sur x₂₄, comparaison de tâches). Le tableau n’est complet qu’avec cette colonne-là.',
        en: 'Have a third column added aloud: “which experiment would decide?” (module ablation, probe on x₂₄, task comparison). The table is only complete with that column.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Votre budget de checkpoints est de 256 Mio pour 48 couches (32 Mio l’unité).\n\n1. Choisissez un placement — combien d’états, quels indices — et pré-enregistrez ce que votre choix rend impossible à récupérer.\n2. Incident : la couche 30 aurait eu besoin de l’état de la couche 18. Votre placement s’en sort-il ? Chiffrez l’écart avec la maquette de dilution.\n3. Donnez la mesure qui vous ferait changer de placement.',
      en: 'Your checkpoint budget is 256 MiB for 48 layers (32 MiB each).\n\n1. Choose a placement — how many states, which indices — and pre-register what your choice makes impossible to retrieve.\n2. Incident: layer 30 turns out to need the state of layer 18. Does your placement cope? Quantify the gap with the dilution toy model.\n3. State the measurement that would make you change placements.',
    },
    notes: {
      fr: 'Attendus : 8 états au maximum (256/32). Placement uniforme tous les 6 — x₀, x₆, …, x₄₂ — : la couche 30 lit x₁₈ exactement, l’incident est absorbé. Avec 4 états tous les 12, le plus proche est x₁₂ ou x₂₄ : 6 couches d’écart, soit ≈ 1,5 unité d’énergie ajoutée dans la maquette (0,25 × 6) entre l’état voulu et l’état disponible. Mesure de bascule : une sonde de reconstruction sur les couches réellement demandées, pas une intuition. Idée fausse à récolter : « denser au début » — la dilution rend surtout les PHASES TARDIVES difficiles à adresser. 10 minutes, binômes.',
      en: 'Expected: 8 states at most (256/32). Uniform placement every 6 — x₀, x₆, …, x₄₂ —: layer 30 reads x₁₈ exactly, the incident is absorbed. With 4 states every 12, the nearest is x₁₂ or x₂₄: 6 layers away, ≈ 1.5 added energy units in the toy model (0.25 × 6) between the wanted state and the available one. Switch measurement: a reconstruction probe on the layers actually requested, not an intuition. Misconception to harvest: “denser at the start” — dilution mostly makes LATE phases hard to address. Ten minutes, pairs.',
    },
  },
};

assets['advanced-21'] = {
  "diagram": {
    "fr": "AVANT : pré-formation fige embeddings, W_Q/K/V, routeurs, portes\n════════════════════════════════════════════════════════════════\n texte ─▶ tokens ─▶ embeddings ─▶ FLUX RÉSIDUEL x₀\n                                        │\n ┌────────────────────────────────────────▼──────────────────────┐\n │ BLOC ×48   (motif : 3 couches delta, puis 1 exacte)           │\n │  ┌───────────────┐         ┌───────────────┐                  │\n │  │ MÉLANGE SÉQ.  │  ou     │ ATTENTION MLA │ ← cache c_t      │\n │  │ état delta S  │         │ exacte, Q/K/V │   (1 Kio/token)  │\n │  │ (32 Kio fixe) │         └───────────────┘                  │\n │  └───────┬───────┘                 │                          │\n │          └────────────┬────────────┘                          │\n │                       ▼  ⊕ résiduel                           │\n │              ┌────────────────┐                               │\n │              │ ROUTEUR top-2  │──▶ E_i, E_j (+ partagé)       │\n │              └────────┬───────┘    capacité C, all-to-all     │\n │                       ▼  ⊕ résiduel                           │\n └───────────────────────┬───────────────────────────────────────┘\n        checkpoints x₀,x₁₂,x₂₄,x₃₆ ──▶ mélange profondeur (softmax)\n                         ▼\n              norme ─▶ W_vocab ─▶ softmax ─▶ token suivant\n PRÉFILL : chunks parallèles remplissent caches + états\n DÉCODAGE : 1 token, lit le passé, met à jour S et le cache, boucle",
    "en": "BEFORE: pre-training freezes embeddings, W_Q/K/V, routers, gates\n════════════════════════════════════════════════════════════════\n text ─▶ tokens ─▶ embeddings ─▶ RESIDUAL STREAM x₀\n                                        │\n ┌────────────────────────────────────────▼──────────────────────┐\n │ BLOCK ×48   (pattern: 3 delta layers, then 1 exact)           │\n │  ┌───────────────┐         ┌───────────────┐                  │\n │  │ SEQUENCE MIX  │  or     │ MLA ATTENTION │ ← c_t cache      │\n │  │ delta state S │         │ exact, Q/K/V  │   (1 KiB/token)  │\n │  │ (32 KiB fixed)│         └───────────────┘                  │\n │  └───────┬───────┘                 │                          │\n │          └────────────┬────────────┘                          │\n │                       ▼  ⊕ residual                           │\n │              ┌────────────────┐                               │\n │              │ top-2 ROUTER   │──▶ E_i, E_j (+ shared)        │\n │              └────────┬───────┘    capacity C, all-to-all     │\n │                       ▼  ⊕ residual                           │\n └───────────────────────┬───────────────────────────────────────┘\n        checkpoints x₀,x₁₂,x₂₄,x₃₆ ──▶ depth mixture (softmax)\n                         ▼\n               norm ─▶ W_vocab ─▶ softmax ─▶ next token\n PREFILL: parallel chunks fill caches + states\n DECODE: 1 token, reads the past, updates S and the cache, loops"
  },
  "trace": {
    "fr": "CONCEPTION BORNÉE : 48 couches, 1 exacte sur 4 (12 exactes, 36 delta),\nMLA (c divise le terme par token par 4), MoE top-2 + 1 partagé,\ncheckpoints de profondeur tous les 12. Contexte n = 131 072 tokens.\n\nBASE DE RÉFÉRENCE — 48 couches d’attention pleine, 8 têtes KV, d_head=128, BF16\n  par token/couche = 2 × 8 × 128 × 2 = 4 096 o = 4 Kio\n  48 couches → 192 Kio/token\n  × 131 072 tokens = 24 Gio                                   ❌ intenable\n\nHYBRIDE — poste par poste\n  12 couches exactes en MLA : 1 Kio/token/couche → 12 Kio/token\n    × 131 072 = 1 572 864 Kio = 1 536 Mio = 1,5 Gio           ✅ ÷16\n  36 couches delta, état fixe 128×128×2 = 32 Kio/couche\n    36 × 32 Kio = 1 152 Kio ≈ 1,1 Mio, indépendant de n       ✅\n  4 checkpoints, d_model = 4096, BF16, sur tout le contexte\n    4 × 4096 × 2 o × 131 072 = 4 294 967 296 o = 4 Gio        ❌\n  TOTAL = 1,5 + 0,001 + 4 = 5,5 Gio\n  → le poste « profondeur », ajouté en dernier, pèse 73 % du budget\n    et réintroduit exactement la croissance O(n) que MLA venait de\n    diviser. Correctif borné : checkpoints sur la fenêtre récente\n    (8 192 tokens) → 4 × 4096 × 2 × 8 192 = 256 Mio             ✅\n  TOTAL RÉVISÉ = 1,5 Gio + 1,1 Mio + 256 Mio ≈ 1,76 Gio  (÷13,6 vs base)\n\nCALCUL PAR PAS DE DÉCODAGE\n  FFN : 64 experts × 0,4 Md, actifs (2 + 1) × 0,4 = 1,2 Md sur 26 Md\n  mais la latence est cadencée par l’expert saturé et le all-to-all,\n  pas par le ratio 21×.                                        ❌ piège\n\nCONTRÔLE D’UNITÉS ET DE FORME\n  1 Gio = 1 024 Mio ; 4 Kio ÷ 4 = 1 Kio (MLA), pas 4 Mio.\n  Préfill : [chunk=2048, d_model] en parallèle → écrit 2048 entrées de cache.\n  Décodage : [1, d_model] → écrit 1 entrée. Même code, batch 2048 contre 1 :\n  le décodage est limité par la bande passante mémoire, pas par les FLOPs.",
    "en": "BOUNDED DESIGN: 48 layers, 1 exact in 4 (12 exact, 36 delta),\nMLA (c divides the per-token term by 4), MoE top-2 + 1 shared,\ndepth checkpoints every 12. Context n = 131,072 tokens.\n\nBASELINE — 48 full-attention layers, 8 KV heads, d_head=128, BF16\n  per token/layer = 2 × 8 × 128 × 2 = 4,096 B = 4 KiB\n  48 layers → 192 KiB/token\n  × 131,072 tokens = 24 GiB                                   ❌ untenable\n\nHYBRID — line by line\n  12 exact layers under MLA: 1 KiB/token/layer → 12 KiB/token\n    × 131,072 = 1,572,864 KiB = 1,536 MiB = 1.5 GiB           ✅ ÷16\n  36 delta layers, fixed state 128×128×2 = 32 KiB/layer\n    36 × 32 KiB = 1,152 KiB ≈ 1.1 MiB, independent of n       ✅\n  4 checkpoints, d_model = 4096, BF16, over the whole context\n    4 × 4096 × 2 B × 131,072 = 4,294,967,296 B = 4 GiB        ❌\n  TOTAL = 1.5 + 0.001 + 4 = 5.5 GiB\n  → the \"depth\" line item, added last, is 73% of the budget and\n    reintroduces exactly the O(n) growth MLA had just divided away.\n    Bounded fix: checkpoints over the recent window (8,192 tokens)\n    → 4 × 4096 × 2 × 8,192 = 256 MiB                           ✅\n  REVISED TOTAL = 1.5 GiB + 1.1 MiB + 256 MiB ≈ 1.76 GiB (÷13.6 vs baseline)\n\nCOMPUTE PER DECODE STEP\n  FFN: 64 experts × 0.4B, active (2 + 1) × 0.4 = 1.2B out of 26B\n  but latency is paced by the saturated expert and the all-to-all,\n  not by the 21× ratio.                                        ❌ trap\n\nUNIT AND SHAPE CHECK\n  1 GiB = 1,024 MiB; 4 KiB ÷ 4 = 1 KiB (MLA), not 4 MiB.\n  Prefill: [chunk=2048, d_model] in parallel → writes 2048 cache entries.\n  Decode: [1, d_model] → writes 1 entry. Same code, batch 2048 versus 1:\n  decode is memory-bandwidth bound, not FLOP bound."
  },
  "table": {
    "title": {
      "fr": "Budget mémoire par poste à 131 072 tokens, et ce qu’il achète",
      "en": "Memory budget by line item at 131,072 tokens, and what it buys"
    },
    "headers": {
      "fr": [
        "Poste",
        "Coût à n = 131 072",
        "Ce qu’il achète / son risque"
      ],
      "en": [
        "Line item",
        "Cost at n = 131,072",
        "What it buys / its risk"
      ]
    },
    "rows": {
      "fr": [
        [
          "12 couches exactes + MLA",
          "1,5 Gio, O(n)",
          "rappel fidèle des tokens lointains ; reste linéaire"
        ],
        [
          "36 couches delta",
          "≈ 1,1 Mio, constant",
          "longueur quasi gratuite ; interférence entre écritures"
        ],
        [
          "MoE top-2 + partagé",
          "26 Md en poids (≈ 52 Gio BF16), 1,2 Md actifs",
          "capacité conditionnelle ; latence all-to-all et rejets"
        ],
        [
          "4 checkpoints profondeur",
          "4 Gio → 256 Mio si fenêtrés",
          "récupération choisie ; réintroduit du O(n) si non borné"
        ]
      ],
      "en": [
        [
          "12 exact layers + MLA",
          "1.5 GiB, O(n)",
          "faithful recall of distant tokens; still linear"
        ],
        [
          "36 delta layers",
          "≈ 1.1 MiB, constant",
          "length nearly free; interference between writes"
        ],
        [
          "MoE top-2 + shared",
          "26B in weights (≈ 52 GiB BF16), 1.2B active",
          "conditional capacity; all-to-all latency and drops"
        ],
        [
          "4 depth checkpoints",
          "4 GiB → 256 MiB if windowed",
          "chosen retrieval; reintroduces O(n) if unbounded"
        ]
      ]
    }
  },
  "prompts": [
    {
      "fr": "Le routeur, W_DKV et les portes sont figés à l’inférence ; seuls le cache MLA, l’état delta S et les checkpoints évoluent. Classez ces six objets en « appris hors ligne » et « écrit pendant la requête », puis dites lequel se remet à zéro entre deux conversations.",
      "en": "The router, W_DKV and the gates are frozen at inference; only the MLA cache, the delta state S and the checkpoints evolve. Sort those six objects into “learned offline” and “written during the request”, then say which one resets between two conversations."
    },
    {
      "fr": "Le flux résiduel transporte un vecteur de 4096 par position à travers 48 blocs. Combien d’additions ce vecteur subit-il avant W_vocab dans cette conception, et quelle grandeur de la séance 20 cela vous fait-il craindre ?",
      "en": "The residual stream carries one 4096-vector per position through 48 blocks. How many additions does that vector undergo before W_vocab in this design, and which quantity from session 20 should that make you worry about?"
    },
    {
      "fr": "Le motif est « 3 couches delta puis 1 exacte », soit 12 exactes sur 48. Recalculez le cache pour un motif « 1 sur 2 » : quel poste passe de 1,5 Gio à quoi, et quel bénéfice de qualité justifierait ce doublement ?",
      "en": "The pattern is “3 delta layers then 1 exact”, i.e. 12 exact out of 48. Recompute the cache for a “1 in 2” pattern: which line item moves from 1.5 GiB to what, and what quality gain would justify that doubling?"
    },
    {
      "fr": "Le tableau annonce 26 Md en poids pour 1,2 Md actifs par token. Ce ratio 21× apparaît-il quelque part dans le budget mémoire de la trace, et si non, dans quel budget distinct faut-il l’inscrire ?",
      "en": "The table announces 26B in weights for 1.2B active per token. Does that 21× ratio appear anywhere in the trace’s memory budget, and if not, in which separate budget must it be entered?"
    },
    {
      "fr": "Les 4 checkpoints de profondeur coûtent 4 Gio non bornés, soit 73 % du budget, contre 256 Mio fenêtrés à 8 192 tokens. Qu’est-ce que la fenêtre rend impossible à récupérer, et pour quelle tâche ce renoncement serait-il inacceptable ?",
      "en": "The 4 depth checkpoints cost an unbounded 4 GiB, i.e. 73% of the budget, versus 256 MiB windowed to 8,192 tokens. What does the window make unretrievable, and for which task would that concession be unacceptable?"
    },
    {
      "fr": "Le préfill traite des chunks de 2048 positions, le décodage une seule. Le même code passe de FLOP-bound à bande-passante-bound : lequel des quatre postes du tableau domine chaque régime, et lequel mesureriez-vous en premier pour rendre le verdict de conception ?",
      "en": "Prefill handles 2048-position chunks, decode a single one. The same code goes from FLOP-bound to bandwidth-bound: which of the table’s four line items dominates each regime, and which would you measure first to deliver the design verdict?"
    }
  ],
  "misconceptions": [
    {
      "claim": {
        "fr": "« Cette architecture hybride est la bonne : elle combine le meilleur de chaque mécanisme. »",
        "en": "“This hybrid architecture is the right one: it combines the best of every mechanism.”"
      },
      "repair": {
        "fr": "La trace montre le contraire d’un cumul d’avantages : MLA divise le cache par 16, puis les checkpoints de profondeur ajoutent 4 Gio et réintroduisent le O(n) tout juste éliminé — 73 % du budget pour le dernier composant ajouté. Un schéma est une hypothèse ; seuls des tests contrôlés qualité/latence/mémoire sur la tâche réelle décident. Aucun assemblage n’est universellement meilleur.",
        "en": "The trace shows the opposite of stacked benefits: MLA divides the cache by 16, then the depth checkpoints add 4 GiB and reintroduce the very O(n) just eliminated — 73% of the budget for the last component added. A diagram is a hypothesis; only controlled quality/latency/memory tests on the real task decide. No assembly is universally best."
      }
    },
    {
      "claim": {
        "fr": "« Le modèle apprend pendant la conversation : le cache et l’état delta, c’est de la mémoire. »",
        "en": "“The model learns during the conversation: the cache and the delta state are memory.”"
      },
      "repair": {
        "fr": "Deux choses distinctes portent le même mot. Les poids appris hors ligne — embeddings, W_Q/K/V, W_DKV, routeur, experts — ne bougent pas d’un octet pendant l’inférence. Ce qui change est l’état de travail : cache MLA, état S, checkpoints, tous remis à zéro à la requête suivante. Le préfill remplit cet état, le décodage le lit et le met à jour ; rien de tout cela n’est un apprentissage.",
        "en": "Two different things share one word. Weights learned offline — embeddings, W_Q/K/V, W_DKV, router, experts — do not move by a single byte during inference. What changes is working state: MLA cache, state S, checkpoints, all zeroed at the next request. Prefill fills that state, decode reads and updates it; none of it is learning."
      }
    }
  ],
  "notes": [
    {
      "fr": "Ouvrir la synthèse par un tri au tableau en deux colonnes, « figé » et « écrit maintenant », et faire placer les six objets par la salle. Toute confusion résiduelle sur ce point rend le reste de la séance inaudible.",
      "en": "Open the synthesis with a two-column sort on the board, “frozen” and “written now”, and have the room place the six objects. Any leftover confusion here makes the rest of the session unintelligible."
    },
    {
      "fr": "Faire suivre un seul token au feutre, du texte jusqu’à la sortie softmax, une personne par bloc du schéma. Le relais oblige chacun à nommer ce qui entre et ce qui sort de son étage.",
      "en": "Have one token traced with a marker from text to the softmax output, one person per block of the diagram. The relay forces each learner to name what enters and what leaves their stage."
    },
    {
      "fr": "Faire voter le motif exacte/delta avant de montrer le chiffre : « 1 sur 4, 1 sur 2, ou tout exact ? » Puis dévoiler 1,5 Gio contre 24 Gio. Le vote transforme un paramètre en décision assumée.",
      "en": "Vote on the exact/delta pattern before revealing the number: “1 in 4, 1 in 2, or all exact?” Then unveil 1.5 GiB versus 24 GiB. The vote turns a hyperparameter into an owned decision."
    },
    {
      "fr": "Rappeler la séance 19 par une seule question : « où est le MoE dans ce budget mémoire ? » L’absence du ratio 21× dans le tableau est le point ; laisser le silence faire le travail.",
      "en": "Recall session 19 with a single question: “where is the MoE in this memory budget?” The absence of the 21× ratio from the table is the point; let the silence do the work."
    },
    {
      "fr": "Présenter les 4 Gio de checkpoints comme une victoire avant de faire calculer leur part du total. Découvrir soi-même les 73 % vaut tous les avertissements sur les optimisations qui s’annulent.",
      "en": "Present the 4 GiB of checkpoints as a win before having them compute its share of the total. Discovering the 73% yourself beats any warning about optimizations that cancel each other out."
    },
    {
      "fr": "Clore en exigeant un verdict borné, formulé en trois mesures nommées et un seuil chiffré. Refuser « ça dépend » comme réponse finale : le livrable de la séance est une hypothèse testable, pas une architecture.",
      "en": "Close by demanding a bounded verdict, phrased as three named measurements and one numeric threshold. Refuse “it depends” as a final answer: the session deliverable is a testable hypothesis, not an architecture."
    }
  ],
  problemNotes: [
    {
      fr: 'Ouvrir par la question piège entendue en réunion : « donc il apprend pendant qu’on lui parle ? ». Faire répondre la salle à chaud et garder les réponses affichées — le beat les reclasse toutes, une par une.',
      en: 'Open with the trap question heard in meetings: “so it learns while we talk to it?”. Get hot-take answers from the room and keep them posted — the beat re-files every one of them.',
    },
    {
      fr: 'Demander : « quel objet traverse TOUS les blocs ? », puis faire deviner sa taille (4096 par position) et son rôle de bus. Si le mot « résiduel » ne vient pas, trente secondes de rappel de la session 20 suffisent.',
      en: 'Ask: “which object crosses ALL the blocks?”, then have its size guessed (4096 per position) and its bus role named. If the word “residual” does not surface, thirty seconds of session-20 recall suffice.',
    },
    {
      fr: 'Faire voter le motif avant tout calcul : tout exact, tout delta, ou mélange ? Chaque camp donne sa raison — les chiffres du beat arbitrent ensuite (24 Gio / 1 Mio / 1,5 Gio).',
      en: 'Vote on the pattern before any computation: all exact, all delta, or a mix? Each camp states its reason — the beat’s numbers then arbitrate (24 GiB / 1 MiB / 1.5 GiB).',
    },
    {
      fr: 'Question de rappel de la session 19 : « le ratio 21×, il gouverne quoi déjà ? ». Attendu : les FLOPs, et seulement eux. Le beat replace ensuite le MoE dans ses trois budgets.',
      en: 'Session-19 recall question: “the 21× ratio — what does it govern again?”. Expected: FLOPs, and only FLOPs. The beat then re-files MoE into its three budgets.',
    },
    {
      fr: 'Présenter d’abord les checkpoints comme la victoire de la session 20, puis faire calculer leur coût sur 131 072 tokens AVANT d’afficher les 4 Gio. La chute — 73 % du budget — doit être découverte par la salle.',
      en: 'First present the checkpoints as session 20’s victory, then have their cost at 131,072 tokens computed BEFORE showing the 4 GiB. The punchline — 73% of the budget — must be discovered by the room.',
    },
    {
      fr: 'Demander : « votre benchmark mesure le débit de génération — que rate-t-il ? ». Attendu : la latence du premier token, donc le préfill. Les deux colonnes du support visuel structurent tout le beat.',
      en: 'Ask: “your benchmark measures generation throughput — what does it miss?”. Expected: first-token latency, hence prefill. The visual support’s two columns structure the whole beat.',
    },
  ],
  checkAnswers: [
    {
      fr: 'Réponse : appris hors ligne — routeur, W_DKV, portes ; écrit pendant la requête — cache MLA, état S, checkpoints ; et les trois derniers se remettent à zéro entre conversations. Erreur attendue : classer l’état delta en « appris » parce qu’il ressemble à des poids — rappel session 14 : poids rapides.',
      en: 'Answer: learned offline — router, W_DKV, gates; written during the request — MLA cache, state S, checkpoints; and all three reset between conversations. Expected wrong answer: filing the delta state under “learned” because it looks like weights — session 14 callback: fast weights.',
    },
    {
      fr: 'Réponse : environ 96 additions — deux par bloc, mélange puis FFN/MoE. La grandeur à craindre : la dilution de la session 20 — la part des contributions précoces s’effondre, et c’est précisément ce que les checkpoints de profondeur viendront corriger. Erreur attendue : 48, une seule addition par bloc.',
      en: 'Answer: roughly 96 additions — two per block, mixing then FFN/MoE. The quantity to fear: session 20’s dilution — early contributions’ share collapses, which is precisely what the depth checkpoints will correct. Expected wrong answer: 48, one addition per block.',
    },
    {
      fr: 'Réponse : 24 couches exactes × 1 Kio = 24 Kio/token → 3 Gio à 131 072 tokens : le poste cache double (1,5 → 3 Gio), les autres postes ne bougent pas. Justification exigible : un gain MESURÉ de rappel lointain sur la tâche réelle — pas « plus d’exact, c’est forcément mieux ». Erreur attendue : recalculer tout le budget au lieu du seul poste concerné.',
      en: 'Answer: 24 exact layers × 1 KiB = 24 KiB/token → 3 GiB at 131,072 tokens: the cache line item doubles (1.5 → 3 GiB), the other items do not move. Required justification: a MEASURED long-range recall gain on the real task — not “more exact must be better”. Expected wrong answer: recomputing the whole budget instead of the single affected item.',
    },
    {
      fr: 'Réponse : non — le 21× ne figure pas dans la mémoire de contexte : les 26 Md vivent dans le budget POIDS (≈ 52 Gio en BF16, ligne du tableau) et le 1,2 Md dans le budget CALCUL. Trois budgets, trois lignes distinctes. Erreur attendue : chercher le 21× dans la colonne cache.',
      en: 'Answer: no — the 21× does not sit in context memory: the 26B live in the WEIGHT budget (≈ 52 GiB in BF16, the table row) and the 1.2B in the COMPUTE budget. Three budgets, three separate lines. Expected wrong answer: hunting for the 21× in the cache column.',
    },
    {
      fr: 'Réponse : la fenêtre rend irrécupérable tout état de profondeur au-delà de 8 192 tokens en arrière — inacceptable pour une tâche qui cite le début d’un très long document (contrat, base de code). Pont utile : quatre checkpoints ici (x₃₆ ajouté) contre trois en session 20 — même espacement de 12, réseau plus profond. Erreur attendue : confondre fenêtre sur les tokens et sélection des couches.',
      en: 'Answer: the window makes any depth state more than 8,192 tokens back unretrievable — unacceptable for a task that cites the start of a very long document (contract, codebase). Useful bridge: four checkpoints here (x₃₆ added) versus three in session 20 — same spacing of 12, deeper network. Expected wrong answer: confusing the token window with the layer selection.',
    },
    {
      fr: 'Réponse : préfill — dominé par le calcul (attention en chunks, MoE) ; décodage — dominé par la relecture du cache MLA, donc la bande passante. Première mesure pour le verdict : le débit de décodage sous longueur croissante, là où cache et all-to-all se cumulent. Accepter toute réponse argumentée qui nomme UNE mesure par régime.',
      en: 'Answer: prefill — compute-dominated (chunked attention, MoE); decode — dominated by re-reading the MLA cache, hence bandwidth. First measurement for the verdict: decode throughput under growing length, where cache and all-to-all compound. Accept any argued answer that names ONE measurement per regime.',
    },
  ],
  conceptVisuals: {
    2: {
      body: {
        fr: 'motif « 3 delta, 1 exacte » répété 12 fois sur 48 couches\n\nD D D E   D D D E   D D D E   …        E = exacte sous MLA\n                                       D = delta, état fixe\ncache : 12 E × 1 Kio/token = 12 Kio/token → 1,5 Gio à 131 072 t\nétat  : 36 D × 32 Kio      ≈ 1,1 Mio      → indépendant de n\n\ntout E (48) : 24 Gio   ‖   tout D : ≈ 1,5 Mio, rappel approché\nle ratio E/D est le curseur fidélité ↔ mémoire',
        en: 'pattern “3 delta, 1 exact” repeated 12 times over 48 layers\n\nD D D E   D D D E   D D D E   …        E = exact under MLA\n                                       D = delta, fixed state\ncache: 12 E × 1 KiB/token = 12 KiB/token → 1.5 GiB at 131,072 t\nstate: 36 D × 32 KiB      ≈ 1.1 MiB      → independent of n\n\nall E (48): 24 GiB   ‖   all D: ≈ 1.5 MiB, approximate recall\nthe E/D ratio is the fidelity ↔ memory slider',
      },
      note: {
        fr: 'Faire recalculer la ligne cache pour un motif 1 sur 2 (24 E → 3 Gio) : c’est exactement le contrôle qui suit. Souligner que « tout E » n’utilise pas MLA dans la référence de la trace — d’où 24 Gio et non 6.',
        en: 'Have the cache row recomputed for a 1-in-2 pattern (24 E → 3 GiB): that is exactly the check that follows. Stress that “all E” does not use MLA in the trace’s baseline — hence 24 GiB, not 6.',
      },
    },
    4: {
      body: {
        fr: 'budget mémoire à 131 072 tokens — hybride de la trace\n\ncache MLA (12 E)      ██████ 1,5 Gio\nétat delta (36 D)     ▏ ≈ 1,1 Mio\ncheckpoints bruts     ████████████████ 4 Gio   ← 73 % du total\n  → fenêtrés 8 192 t  █ 256 Mio\n\ntotal révisé ≈ 1,76 Gio    (référence tout-exact : 24 Gio, ÷13,6)\nle dernier composant ajouté dominait la facture',
        en: 'memory budget at 131,072 tokens — the trace’s hybrid\n\nMLA cache (12 E)      ██████ 1.5 GiB\ndelta state (36 D)    ▏ ≈ 1.1 MiB\nraw checkpoints       ████████████████ 4 GiB   ← 73% of total\n  → windowed 8,192 t  █ 256 MiB\n\nrevised total ≈ 1.76 GiB   (all-exact baseline: 24 GiB, ÷13.6)\nthe last component added was dominating the bill',
      },
      note: {
        fr: 'Faire vérifier le 73 % (4 / 5,5) et le ÷13,6 (24 / 1,76) à la calculatrice. Puis demander : « quel poste réexplose si le contexte passe à 1 M ? » — le cache MLA, seule ligne encore en O(n).',
        en: 'Have the 73% (4 / 5.5) and the ÷13.6 (24 / 1.76) verified on a calculator. Then ask: “which line item re-explodes if context goes to 1 M?” — the MLA cache, the only line still O(n).',
      },
    },
    5: {
      body: {
        fr: 'PRÉFILL (une fois par requête)     DÉCODAGE (à chaque token)\n──────────────────────────────     ─────────────────────────────\nchunks de 2048 en parallèle        1 position\nremplit cache + états              relit cache + états, écrit 1\nlimité par : FLOPs                 limité par : bande passante\nmétrique : latence 1ᵉʳ token       métrique : tokens/seconde\n\n   un verdict de conception doit citer LES DEUX colonnes',
        en: 'PREFILL (once per request)         DECODE (at every token)\n──────────────────────────────     ─────────────────────────────\n2048-position chunks in parallel   1 position\nfills cache + states               re-reads cache + states, writes 1\nbound by: FLOPs                    bound by: memory bandwidth\nmetric: first-token latency        metric: tokens/second\n\n   a design verdict must cite BOTH columns',
      },
      note: {
        fr: 'Faire classer trois optimisations dans la bonne colonne : chunking (préfill), MLA (surtout décodage), quantisation du cache (décodage). Une optimisation mal classée est un benchmark mal lu.',
        en: 'Have three optimizations filed in the right column: chunking (prefill), MLA (mostly decode), cache quantization (decode). A misfiled optimization is a misread benchmark.',
      },
    },
  },
  transfer: {
    body: {
      fr: 'Votre équipe doit servir un contexte de 1 M de tokens avec le même budget mémoire (~2 Gio par requête).\n\n1. Reprenez les quatre postes du tableau : lesquels explosent à 1 M, lesquels tiennent ?\n2. Proposez UNE modification par poste qui explose, et nommez ce qu’elle sacrifie.\n3. Rendez un verdict borné : les trois mesures qui décideraient, et votre seuil de retour arrière.',
      en: 'Your team must serve a 1 M-token context on the same memory budget (~2 GiB per request).\n\n1. Revisit the table’s four line items: which ones explode at 1 M, which ones hold?\n2. Propose ONE change per exploding item, and name what it sacrifices.\n3. Deliver a bounded verdict: the three measurements that would decide, and your rollback threshold.',
    },
    notes: {
      fr: 'Attendus : (1) le cache MLA explose — 12 Kio/token × 1 048 576 ≈ 12 Gio ; les checkpoints fenêtrés tiennent (256 Mio, indépendants de n), l’état delta tient (1,1 Mio), les poids MoE ne bougent pas. (2) p. ex. motif 1 sur 8 (cache ÷2, rappel exact raréfié), c plus étroit (reconstruction plus contrainte), fenêtre d’attention exacte (perd le rappel lointain fidèle). (3) mesures : rappel long-contexte de type needle, débit de décodage à 1 M, mémoire pic ; seuil p. ex. « rappel < 95 % de la référence → retour arrière ». Idée fausse à récolter : « on garde tout et on quantise » — la quantisation divise par 2 à 4, pas par 8. 12 minutes, groupes de trois.',
      en: 'Expected: (1) the MLA cache explodes — 12 KiB/token × 1,048,576 ≈ 12 GiB; windowed checkpoints hold (256 MiB, independent of n), the delta state holds (1.1 MiB), MoE weights do not move. (2) e.g. a 1-in-8 pattern (cache ÷2, sparser exact recall), a narrower c (tighter reconstruction), a window on exact attention (loses faithful distant recall). (3) measurements: needle-style long-context recall, decode throughput at 1 M, peak memory; threshold e.g. “recall < 95% of baseline → roll back”. Misconception to harvest: “keep everything and quantize” — quantization divides by 2 to 4, not by 8. Twelve minutes, groups of three.',
    },
  },
};

module.exports = { assets };
