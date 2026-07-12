FIX

# SENTINEL_AUDIT — audit commits 7ed3322..6223a85

Repo audité : `/Users/apocys/.openclaw/workspace/tmp/cours-mission/repo`  
Commits audités : `e785186`, `0155e51`, `7300228`, `057ec5a`, `5491c10`, `e2be44f`, `6223a85`  
Méthode : `git show`, `rg`, `node build-docs.js`, `node build-slides.js`, `node build-quiz.js`, vérification d'existence des images via script Python `os.path.exists`.

## P0 — blocks ship

Aucun P0 trouvé. Les trois builds passent, les chemins d'images référencés résolvent, et aucun contenu clé ne manque au point de bloquer totalement la livraison.

## P1 — fix before delivery

### 1. `intermediate/session-08/quiz/quiz.html` et `intermediate/session-10/quiz/quiz.html` — artefact Markdown visible dans les titres de questions

**Issue.** Après régénération avec `node build-quiz.js`, les titres HTML de quiz contiennent des `**` parasites dans les `<h3>`, par exemple :

- `intermediate/session-08/quiz/quiz.html:420` : `Question 11 — Qu'est-ce que la *quantization* d'un modèle, et à quoi sert-elle ?**`
- `intermediate/session-08/quiz/quiz.html:449` : `Question 12 — ... Quelle approche est la plus raisonnable ?**`
- `intermediate/session-10/quiz/quiz.html:431` : `Question 11 — [Souveraineté institutionnelle] Pourquoi la liquidité de modèle ... ?**`

Commande vérifiée : `rg -n '<h3>.*\*\*</h3>|Question [0-9]+.*\*\*</h3>' intermediate/session-08/quiz/quiz.html intermediate/session-10/quiz/quiz.html beginner/session-05/quiz/quiz.html`.

**Impact.** Le contenu pédagogique est bon, mais le rendu livré fait brouillon sur les nouvelles questions quantization/Palantir. Steve Jobs ne shipperait pas un quiz avec les astérisques Markdown visibles.

**Suggested fix.** Corriger `build-quiz.js` pour stripper les `**` entourant les titres de questions avant rendu HTML, puis relancer `node build-quiz.js`. Ne pas patcher seulement les HTML générés, sinon le prochain build réintroduira le défaut.

### 2. `intermediate/session-08/quiz/quiz.md` — contenu MD et HTML désynchronisés dans le commit WS2

**Issue.** Le commit `5491c10` annonce : `WS2: add quantization teaching material (guide section + 3 slides + exercise + 2 quiz Q) in intermediate/session-08`, mais son diff ne modifie que :

- `intermediate/session-08/exercises/exercises.html`
- `intermediate/session-08/exercises/exercises.md`
- `intermediate/session-08/quiz/quiz.html`

Il ne modifie ni `intermediate/session-08/quiz/quiz.md`, ni les slides, ni le guide. La matière existe bien ensuite via `e2be44f` et le working tree final contient les bonnes questions, mais l'historique livré ne respecte pas le découpage annoncé et montre un HTML de quiz mis à jour sans source MD dans ce commit.

**Impact.** Ce n'est pas un bug runtime final, mais c'est un problème de traçabilité et de release hygiene : un reviewer qui inspecte le commit WS2 voit un changement généré sans source correspondante.

**Suggested fix.** Squasher/réordonner les commits de contenu quantization pour que le commit qui annonce guide/slides/quiz modifie réellement `guide.md`, `slides.md`, `quiz.md` et les HTML générés ensemble, ou renommer `5491c10` pour refléter ce qu'il fait vraiment.

### 3. `beginner/session-05/*`, `advanced/session-08/doc-prof/guide.md`, commit `e2be44f` — commit message misleading

**Issue.** `e2be44f` s'appelle `content: add quantization section (intermediate S08)`, mais le diff touche aussi massivement `beginner/session-05` avec les world models et `advanced/session-08`. Ce commit mélange Workstream 2 quantization et Workstream 3 world models.

**Impact.** Le contenu final est utile, mais la traçabilité est mauvaise. Pour une mission multi-workstream, le commit ne dit pas ce qu'il livre vraiment.

**Suggested fix.** Renommer ou scinder : un commit `content: add world models segment (beginner S05)` et un commit `content: add quantization section (intermediate S08 + advanced cross-ref)`.

## P2 — nice to have

### 1. `assets/palantir/diagram-p11.png`, `diagram-p12.png`, `diagram-p16.png`, `diagram-p17.png`, `diagram-p21.png` — assets présents mais non exploités

**Issue.** La mission mentionne 14 diagrammes Palantir extraits. Les 14 fichiers existent, mais le contenu final référence seulement 9 diagrammes uniques : p06, p07, p08, p10, p15, p19, p22, p24, p25. Les diagrammes p11, p12, p16, p17, p21 sont présents mais non utilisés dans les guides audités.

**Impact.** Pas bloquant : la tâche demandait d'intégrer des diagrammes pertinents, pas forcément les 14. Mais le brief d'audit dit « the Palantir content references 14 diagrams » alors que le contenu n'en référence pas 14. Il reste de la valeur pédagogique non exploitée : eval loop/model swap, model flywheel, on-prem stack, TEE attestation flow, granular permissions.

**Suggested fix.** Ajouter au moins p11/p12 dans `intermediate/session-10/doc-prof/guide.md` pour soutenir model liquidity/model flywheel, et p21 dans `advanced/session-04/doc-prof/guide.md` pour permissions granulaires. Garder p16/p17 optionnels si la session infra veut approfondir compute assurance.

### 2. `intermediate/session-10/doc-prof/guide.md` — Palantir progression bonne mais dense

**Issue.** La séquence souveraineté institutionnelle couvre model liquidity, context flywheel et audit en 8 minutes. C'est cohérent, quiz answerable, mais très condensé pour des apprenants intermédiaires.

**Impact.** Risque de survol : les concepts sont bons, mais le timing peut pousser le formateur à les réciter au lieu de les faire comprendre.

**Suggested fix.** Ajouter une mini-activité de 3 minutes : « votre fournisseur double ses prix demain, listez les 3 dépendances qui empêchent de basculer ». Cela ancre la model liquidity dans une situation concrète.

### 3. `beginner/session-05/doc-prof/guide.md` — Karpathy gap partiellement couvert, pas nommé

**Issue.** MISSION.md parle de world models via le transcript Pauly. Le contenu couvre bien l'idée Karpathy-compatible : vidéo, spatial intelligence, anticipation, image → vidéo → robotique, langage vs action. En revanche aucune référence explicite à Karpathy-style frames comme Software 2.0, LLM OS ou vibe coding n'apparaît. Ce n'était pas explicitement demandé par MISSION.md, mais la consigne d'audit demande d'évaluer ce gap.

**Impact.** Pas bloquant pour ce niveau débutant. Le fond « world models » est couvert dans un langage pédagogique. Pour un cours complet, il manque seulement un pont avancé vers les cadres Karpathy utilisés par les praticiens.

**Suggested fix.** Ajouter une note formateur ou un cross-ref avancé : « Pour les architectes : ce débat rejoint l'idée LLM-as-OS / Software 2.0, où le modèle devient une couche programmable par langage naturel. » Ne pas l'imposer aux débutants.

### 4. `advanced/session-01/doc-prof/guide.md`, `beginner/session-05/doc-prof/guide.md`, `intermediate/session-01/doc-prof/guide.md` — modèle facts cohérents mais volontairement volatils

**Issue.** Les noms et positionnements sont cohérents entre niveaux : GPT-5.6 Sol/Terra/Luna, Sol Ultra, Grok 4.5, Meta/Muse Spark 1.1, prix xAI, Meta Model API preview. Le cours signale bien « à re-vérifier » / volatil. Reste un point éditorial : `Meta Muse Spark 1.1` est parfois abrégé `Muse Spark 1.1` après première mention.

**Impact.** Acceptable, mais pour éviter l'ambiguïté en recherche plein texte ou en formation, uniformiser la première occurrence de chaque section en `Meta Muse Spark 1.1`.

**Suggested fix.** Garder les abréviations après première mention, mais garantir que chaque niveau contient une occurrence complète `Meta Muse Spark 1.1`.

## Vérifications détaillées

### Builds MD ↔ HTML

Commandes lancées depuis `/Users/apocys/.openclaw/workspace/tmp/cours-mission/repo` :

- `node build-docs.js` → `Rendered HTML docs: 60`, `✅ Guides + exercises rendered.`
- `node build-slides.js` → `Decks with existing frontmatter (kept body): 10`, `Decks normalized with new frontmatter: 20`, `HTML decks rendered: 30`, `✅ All slide decks rendered.`
- `node build-quiz.js` → `Quizzes rendered: 30`, `✅ All quizzes rendered.`

Spot-checks MD→HTML :

- `intermediate/session-08/doc-prof/guide.md` ↔ `.html` : quantization, `70 milliards`, `q4_K_M`, souveraineté institutionnelle présents.
- `intermediate/session-08/exercises/exercises.md` ↔ `.html` : exercice auto-hébergement 70B/Q4 et bande passante présent.
- `intermediate/session-08/quiz/quiz.md` ↔ `.html` : questions quantization et ZDR présentes, mais rendu `<h3>` avec `**` parasite.
- `intermediate/session-10/doc-prof/guide.md` ↔ `.html` : souveraineté institutionnelle, liquidité de modèle, context flywheel, `diagram-p22` présents.
- `advanced/session-04/doc-prof/guide.md` ↔ `.html` : model-agnostic, build by branching, `diagram-p19`, `diagram-p24` présents.
- `beginner/session-05/doc-prof/guide.md` ↔ `.html` : GPT-5.6, Grok 4.5, Muse Spark 1.1, world models présents.
- `advanced/session-01/doc-prof/guide.md` ↔ `.html` : OpenAI GPT-5.6, Meta Muse Spark 1.1, Sol Ultra présents.

### Palantir diagrams

Vérification par script Python sur toutes les balises `<img src>` contenant `palantir` ou `diagram-p` : 18 références MD/HTML, 0 broken.

Références utilisées et résolues :

- `/assets/palantir/diagram-p06.png` → OK
- `/assets/palantir/diagram-p07.png` → OK
- `/assets/palantir/diagram-p08.png` → OK
- `/assets/palantir/diagram-p10.png` → OK
- `/assets/palantir/diagram-p15.png` → OK
- `/assets/palantir/diagram-p19.png` → OK
- `/assets/palantir/diagram-p22.png` → OK
- `/assets/palantir/diagram-p24.png` → OK
- `/assets/palantir/diagram-p25.png` → OK

Aucun chemin `../palantir/...` référencé dans le contenu final audité. Aucun chemin cassé.

Les 14 assets listés dans MISSION.md existent dans `assets/palantir/` : p06, p07, p08, p10, p11, p12, p15, p16, p17, p19, p21, p22, p24, p25.

### Delivered vs announced

- `e785186 feat: interactive quiz HTML with radio buttons + score checking` : livré. Ajoute `build-quiz.js` et 30 `quiz.html`.
- `0155e51 feat: clickable checkboxes in exercises & guides` : livré, mais commit très large avec fichiers OpenClaw/AGENTS et beaucoup de HTML généré. Pas bloquant pour le contenu, mais bruyant.
- `7300228 content: model refresh July 2026...` : partiellement misleading, ajoute aussi les 14 diagrammes Palantir et transcript. Le model refresh est présent.
- `057ec5a WS1: refresh model panorama... across levels` : livré. Modifie beginner/intermediate/advanced sources et HTML.
- `5491c10 WS2: add quantization teaching material...` : annoncé trop large. Dans ce commit, guide/slides/quiz.md ne sont pas tous modifiés, seul exercise source + quiz HTML le sont.
- `e2be44f content: add quantization section...` : livré pour quantization, mais mélange aussi world models et cross-refs.
- `6223a85 content: Palantir institutional sovereignty...` : livré. Ajoute contenu Palantir dans intermediate S08/S10 et advanced S04, quiz S08/S10.

## Per-axis summary

1. **Model facts July 2026** — Cohérent entre beginner/intermediate/advanced : mêmes familles GPT-5.6 Sol/Terra/Luna, Grok 4.5, Meta Muse Spark 1.1, mêmes ordres de prix/positionnements, avec avertissements de volatilité.
2. **Pedagogy** — Quantization claire et actionnable ; Palantir clair mais dense ; quiz answerable depuis les guides ; exercice quantization aligné avec le guide.
3. **MD↔HTML sync** — Builds docs/slides/quiz passent et contenu récent présent en HTML ; défaut P1 : titres quiz HTML gardent des `**` Markdown.
4. **Palantir diagrams** — 0 chemin cassé ; 14 fichiers assets existent ; 9 diagrammes uniques référencés dans le contenu final.
5. **Delivered vs announced** — Contenu final majoritairement livré ; hygiene de commits imparfaite, surtout `5491c10`, `e2be44f`, `7300228`.
6. **Karpathy gap** — World models bien couverts au niveau débutant ; manque seulement un pont optionnel vers les cadres Karpathy/Software 2.0/LLM OS pour niveau avancé.
