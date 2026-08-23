# CONTENT_BRIEF.md — How to commission course content from a model

**Purpose:** you paste ONE block into Fable 5 (or any strong model) and get back content that
passes `npm run verify` on the first or second try, and that a human would actually want to
sit through.

You do not have to know how to prompt. Fill the 6 blanks in §2 and send it.

---

## 1. The two failure modes this brief exists to prevent

Everything in this repo has been broken twice, in exactly these two ways:

| Failure | What it looks like | What catches it |
|---|---|---|
| **Hollow deck** | Structurally perfect: right slide count, notes blocks present, headings canonical — and it teaches nothing. Prompts repeat, speaker notes restate the slide, prose is copy-pasted between sessions. | `npm run audit:substance` |
| **Ghost depth** | Word counts hit, sections present, but the "solution" is the lesson text pasted back, the quiz is definition-matching, the exercise has no real data. | `tests/curriculum-product-quality.test.js` |

So the brief below is written as *constraints a generator cannot satisfy by templating*.
Every rule is enforced by a script — if the model cheats, `npm run verify` fails.

---

## 2. THE PROMPT — copy from here, fill the 6 blanks, send

````
You are authoring one session of a professional AI course. The course ships bilingual
(French canonical, English mirror) and is graded by automated substance audits before
a human ever sees it. Templated filler is detected and rejected — write like a subject
expert preparing to teach live, not like a content generator.

## SESSION SPEC
- Level:            [BLANK 1 — beginner | intermediate | advanced]
- Session number:   [BLANK 2 — e.g. 14]
- Topic:            [BLANK 3 — e.g. "KV-cache and MLA: what actually gets stored"]
- Audience:         [BLANK 4 — e.g. "solution architects prepping Claude Certified Architect"]
- Duration:         [BLANK 5 — e.g. 2 h]
- Source material:  [BLANK 6 — paste chapter/notes, or write "none — use your own knowledge,
                     and mark every quantitative claim as verifiable or bounded"]

## DELIVERABLES — 5 files, in this order, in one reply
1. `slides.md`      (Marp deck)
2. `guide.md`       (instructor guide)
3. `exercises.md`   (exercise packet)
4. `quiz.md`        (8-question quiz)
5. `index.html`     (learner course page — self-contained HTML, no external scripts,
                     ends with a `Sources et frontière de preuve` section)

Wrap each file in its own fenced block, headed by the filename.

## MINIMUM DEPTH (measured in words, French / English)
- course page ≥ 700 / 620 · guide ≥ 1400 / 1250 · exercises ≥ 900 / 800 · slides ≥ 900 / 800.
Hit these with substance, never with padding — the substance audit runs after the word count.

## HARD RULES — all five files
- Language: French, unless I said English. Natural, professional register — not translated-feeling.
- Expand every acronym on first use: `SDK (Software Development Kit — kit de développement logiciel)`.
- Every quantitative claim is either (a) computed in front of the reader with the arithmetic
  shown, or (b) explicitly bounded: "ordre de grandeur", "selon la configuration". Never a
  confident number with no derivation.
- Any volatile fact (model IDs, package names, certification syllabi, prices) gets a `⚠` and
  "vérifier dans la documentation officielle".
- End slides/guide/exercises each with a `## Sources et frontière de preuve` section stating
  what is established, what is simplified for teaching, and what is unverified.
- NEVER reuse a sentence across two of the four files. If the exercise solution needs the
  lesson's idea, re-derive it in the exercise's own terms with the exercise's own numbers.

## 1. slides.md — Marp deck
- Frontmatter: `marp: true`, `theme: spawnkit`, `paginate: true`, `author: "Yann Isola"`, `lang: fr`.
- **≥ 18 slides** (separator is a line containing only `---`).
- Slide 1: title + one-sentence promise of what changes for the learner.
- Slide 2: 5–7 observable objectives, each starting with a verb you can grade
  (Décrire, Implémenter, Diagnostiquer, Arbitrer). Never "comprendre" or "connaître".
- **≥ 6 substance artefacts** spread through the deck. An artefact is: a runnable code block,
  a comparison table with ≥ 3 rows, an ASCII diagram (box-drawing chars, edges aligned —
  ragged frames get flagged), or a quoted real artefact. Assertions are not artefacts.
- **Check slides:** after each major section, one slide `# Contrôle — <section>` whose body is
  a `>` blockquote holding ONE question. Every check question must be *substantively different*
  from the others — same-shaped questions with swapped nouns are auto-detected and fail.
  A good check asks for a decision or a diagnosis, not a recall.
- **Speaker notes:** hidden HTML comments only — `<!-- Notes formateur: ... -->`.
  A note must add what is NOT on the slide: the misconception to expect, the wrong answer to
  harvest, the timing, the callback to a later session. A note that restates the slide body
  is a defect — over 20% of such notes fails the audit.
- At least one slide is an explicit **trap slide**: the plausible-but-wrong belief, named, then
  dismantled.

## 2. guide.md — instructor guide
Must contain these exact headings (they are asserted literally):
`Plan minuté`, `Diagnostic`, `Notes pédagogiques`, `Idées fausses`, `Évaluation`, `Différenciation`
- `Plan minuté`: a table summing exactly to the session duration, with format per block
  (plénière / binôme / atelier / restitution).
- `Diagnostic`: 3 opening questions that reveal prior knowledge, each with what a wrong answer
  tells you and how to adapt.
- `Idées fausses`: ≥ 4 misconceptions, each as *belief → why it's seductive → the counter-example
  that breaks it*.
- `Différenciation`: what to cut if the room is behind, what to add if it's ahead.

## 3. exercises.md — exercise packet
- **≥ 3 exercises**, headed exactly `## Exercice N — Titre`, each with: business context, cahier des charges, explicit constraints,
  a `### Barème — /10` scoring table, and a `<details><summary>` worked solution.
- A `> **Données de départ:**` block with REAL, concrete starting data (numbers, records,
  identifiers) that the exercises actually operate on.
- Each packet includes exactly one `**Variante résolue:**` line — a fully worked variant with
  numbers that appear NOWHERE else in the course. This is the anti-template canary.
- Include a `## Prolongement` extension for fast learners.
- Exercise 2 must be a *critique* exercise: an over-claiming statement the learner has to
  decompose into mechanism / hypothesis / observation / conclusion, then rewrite defensibly.
- Exercise 3 must be an *architecture decision*: two options, a prediction, a case where the
  preferred option loses, an A/B protocol with a rollback threshold, and a bounded verdict.

## 4. quiz.md — assessment
- **Exactly 8 questions**, answer format `**Réponse : C.**` followed by a 2–3 sentence
  justification that explains why each distractor is tempting.
- Answer key must use **≥ 3 distinct letters** and must not form a pattern.
- The 8 questions must cover 8 DIFFERENT assessment modes, one each, and each question's stem
  must contain its mode's exact French marker phrase (they are asserted literally):
  `Résolvez la variante` · `ordre causal` · `méthode de diagnostic` · `frontière de validité` ·
  `Quelle preuve` · `référence plus simple` · `Quelle reprise` · `Quel livrable`.
  (English mirror: `Solve the worked-case variant` · `causal order` · `diagnostic method` ·
  `validity boundary` · `Which evidence` · `simpler baseline` · `Which remediation` ·
  `Which submission`.)
- Banned phrases (regex-rejected): "Quelle explication décrit correctement…", "garantit à lui
  seul", "Il suffit de mémoriser", "guarantees global behavior", "Memorizing the name".
- Banned patterns: pure definition-matching, and distractors that are obviously absurd. Every
  wrong answer must be something a competent person could believe.

## SELF-CHECK BEFORE YOU ANSWER
Re-read your draft and answer these in one line each, at the very end of your reply:
1. Slide count? Substance artefact count and what they are?
2. Are all check questions substantively distinct — or just re-nouned?
3. Which speaker notes add nothing beyond the slide? Fix them before answering.
4. Does any sentence appear in two files? Rewrite it.
5. Is the `Variante résolue` number unique to this session?
6. Answer key letters, in order?
If any answer is unsatisfactory, fix it and re-check. Do not hand me a draft you'd flag.
````

---

## 3. What you do with the reply

```bash
cd ~/Projects/ai-course
L=advanced; S=session-14           # match BLANK 1 / BLANK 2
# paste the five blocks into:
#   $L/$S/slides/slides.md
#   $L/$S/doc-prof/guide.md
#   $L/$S/exercises/exercises.md
#   $L/$S/quiz/quiz.md
#   $L/$S/webpage/index.html
npm run build          # renders HTML + Marp deck
npm run audit          # structural + product-quality + substance
npm run verify         # everything, including tests
```

If `audit:substance` complains, paste its exact output back to the model with:
"Fix only these, keep everything else byte-identical." It converges in one pass.

**⚠ Generated-session trap:** `npm run build` starts with `generate-curriculum-expansion.js`,
which REGENERATES the 13 expansion sessions (beginner/intermediate session-11, advanced 13–21)
from `curriculum-expansion/content.js`. If your target is one of those, hand-pasted files will
be silently overwritten — the content must go into `content.js` instead. For all other sessions,
paste files directly as above.

---

## 4. Rules you must never let a model break

- **French sources under `beginner/`, `intermediate/`, `advanced/` are immutable** for already-
  reviewed sessions — SHA-256 pinned in `tests/fixtures/french-baseline.sha256`. New sessions
  are fine; edits to old ones fail the audit. That guard is deliberate.
- **English is a mirror, not an original.** `EDITORIAL_REVIEW.md` gate stays NOT PASSED until a
  named human reads a page against the French. No script and no model can flip it.
- **The audit is not the product.** Passing every gate means the content isn't obviously hollow.
  It does not mean it's good. Read one deck out loud before shipping a batch.

---

## 5. Prompting shortcuts, when you don't want the full brief

| You want | Say this |
|---|---|
| Just one deck, quick | "Use CONTENT_BRIEF.md §2, slides.md only, advanced/session-XX on <topic>." |
| Fix a flagged session | "audit:substance flagged advanced/session-XX with: <paste>. Fix only these, byte-identical elsewhere." |
| Raise the ceiling on an existing deck | "Read advanced/session-XX/slides/slides.md. Name the 3 weakest slides and why, then rewrite only those." |
| A whole new track | "Propose a 10-session arc on <domain>: per session, title, one-line promise, the artefact learners build. No content yet." |

The single highest-leverage instruction in this whole document is the self-check in §2.
Models that grade their own draft against explicit criteria before answering produce content
roughly one revision-round better than models that don't.
