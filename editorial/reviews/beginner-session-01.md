# Beginner Session 01 — human editorial review packet

**Packet status:** draft ready for human review; not approved
**Scope:** canonical Beginner Session 01, five English supports and their checked-in sources
**French authority:** immutable files under `beginner/session-01/`; compared for meaning and not edited

## Artifacts reviewed

### Canonical French references (read-only)

- `beginner/session-01/webpage/index.html`
- `beginner/session-01/doc-prof/guide.html`
- `beginner/session-01/doc-prof/guide.md`
- `beginner/session-01/exercises/exercises.html`
- `beginner/session-01/exercises/exercises.md`
- `beginner/session-01/quiz/quiz.html`
- `beginner/session-01/quiz/quiz.md`
- `beginner/session-01/slides/slides.html`
- `beginner/session-01/slides/slides.md`
- `beginner/session-01/slides/.slides.marp.md`

### English draft artifacts (reviewed and edited)

- `canonical/en/beginner/session-01/webpage/index.html`
- `canonical/en/beginner/session-01/doc-prof/guide.html`
- `canonical/en/beginner/session-01/doc-prof/guide.md`
- `canonical/en/beginner/session-01/exercises/exercises.html`
- `canonical/en/beginner/session-01/exercises/exercises.md`
- `canonical/en/beginner/session-01/quiz/quiz.html`
- `canonical/en/beginner/session-01/quiz/quiz.md`
- `canonical/en/beginner/session-01/slides/slides.html`
- `canonical/en/beginner/session-01/slides/slides.md`
- `canonical/en/beginner/session-01/slides/.slides.marp.md`

Every learner-facing sentence in the five rendered English supports was read against the corresponding French support/source. Visible headings, labels, captions, answer feedback, quiz explanations, presenter notes, and JavaScript-rendered game strings were included.

## Representative corrections

- `She chooses your videos... without you seeing her.` → `It chooses videos for you... all without being visible.`
- `did this learned from examples? can it to make a mistake?` → `Did it learn from examples? Can it make a mistake?`
- `wrong with insurance` → `wrong with complete confidence`
- `an AI response is check` → `an AI response must be checked; never take it at face value`
- `We show him thousands of examples ... she finds the rules on her own` → `We show the program thousands of examples ... it finds the patterns on its own`
- `Here are 5 ... in order` (for a scrambled-order task) → `Here are 5 major moments ... out of order`
- `Failures. Deep Blue calculated...` → `Chess. Deep Blue calculated...`
- `HAS` answer labels → `A`
- Mixed English/French guillemets and doubled closing quotation marks → matched English curly quotation marks
- `The move that the experts took for a bug` → `The move experts initially mistook for an error`
- `millions of human parts, then parts against himself` → `human games and self-play`
- Concatenated headings such as `Part A ... Here are` and `Main activity#` → separate semantic headings and body copy
- Gendered pronouns for AI systems/chatbots (`he`, `she`, `him`, `her`) → neutral `it` where the referent is software
- Literal job labels and claims → idiomatic role descriptions, with volatile claims retained below for human/technical validation

## Semantic and technical questions for separate validation

These statements were preserved or carefully bounded for fidelity, but this packet does **not** certify them as facts. A human subject-matter reviewer must validate them against dated sources before approval:

1. The comparison between 1950-era computers and a present-day school calculator.
2. Deep Blue evaluating approximately 200 million chess positions per second and the simplified `brute force, not learning` characterization.
3. Go having more possible board positions than estimated atoms in the observable universe.
4. The exact description of AlphaGo's training inputs, self-play, match score, and the interpretation of move 37.
5. ChatGPT reaching 100 million users in two months and being the fastest technology adoption at that time.
6. The three-part `data → learning → prediction` model as a beginner teaching simplification; it does not describe every AI system literally.
7. Claims that specific recommendation, autocorrect, traffic, photo-filter, Shazam, and translation examples necessarily use learned models in every implementation.
8. Claims about chatbot data retention and the privacy guidance appropriate to each named provider.
9. The categorical treatment of present systems as narrow AI and general AI as science fiction; terminology and boundaries remain debated.
10. Employment claims about AI replacing tasks rather than jobs and the history/status of prompt engineering as a profession.
11. Statements that a chatbot has no awareness, desires, emotions, or understanding require careful philosophical and product-policy wording even when used as beginner guidance.
12. The claim that modern machine translation learns from millions of human-translated texts and the implied scale for all products.

## Browser paths

Local review origin: `http://127.0.0.1:3480`

- `/en/beginner/session-01/webpage/index.html`
- `/en/beginner/session-01/doc-prof/guide.html`
- `/en/beginner/session-01/exercises/exercises.html`
- `/en/beginner/session-01/quiz/quiz.html`
- `/en/beginner/session-01/slides/slides.html`

Reciprocal French paths:

- `/fr/beginner/session-01/webpage/index.html`
- `/fr/beginner/session-01/doc-prof/guide.html`
- `/fr/beginner/session-01/exercises/exercises.html`
- `/fr/beginner/session-01/quiz/quiz.html`
- `/fr/beginner/session-01/slides/slides.html`

## Automated evidence

Fresh verification on the draft working tree:

- Embedded-script syntax parse: `EMBEDDED_SCRIPT_PARSE_OK files=5 scripts=4`; each of the five HTML supports reported `PARSE_OK` (the guide and exercises contain no scripts).
- Desktop Playwright: 1440×900, all five English routes loaded with HTTP 200; course timeline, myth card, all 10 game questions, quiz scoring, document checkboxes, and slide navigation exercised.
- Mobile Playwright: 390×844, the same route and interaction set exercised.
- Browser result: `PLAYWRIGHT_OK checks=24 routes=5 viewports=2 consoleErrors=0 pageErrors=0 horizontalOverflow=0`.
- Relevant test suite: `npm test` → 19 tests, 19 passed, 0 failed.
- Diff hygiene: `git diff --check` → `DIFF_CHECK_OK`.
- French immutable baseline: `sha256sum -c tests/fixtures/french-baseline.sha256` → exit 0, 300/300 `OK`, 0 failed.
- French tree diff: `beginner/`, `intermediate/`, and `advanced/` → 0 changed paths.
- Residual rejected-copy scan: no English guillemets, `IA` answer labels, `HAS` labels, or known rejected phrases; remaining `???` is the intentional mystery-card label and remaining French text occurs only in internal JavaScript comments.

## Human review boundary

Automated checks, AI-assisted preparation, and this packet cannot approve the copy. The named reviewer must read the rendered English against the French authority, exercise the interactions, resolve or accept the technical questions above, and record the decision.

Human decision: pending
Reviewer:
Date:
