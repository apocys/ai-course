# Applied AI Course

Bilingual course served at `cours.spawnkit.ai`.

## Editions

- `/fr/`: 30-session French curriculum with course page, instructor guide, exercises, quiz, and slides for every session.
- `/en/`: 129-lesson English academy across nine categories.
- `/core/{fr,en}/{beginner,intermediate,advanced}.html`: shared inference-systems path covering tokenization, CPU vs GPU, quantization, and KV-cache optimization.

The English categories link to the shared systems core through `english/systems-map.js`. This keeps one technical source of truth while preserving category-specific relevance.

## Commands

```bash
npm ci
npm run build       # French documents, slides, quizzes, and systems core
npm run audit       # deterministic corpus audit + reports
npm test            # content, routing, locale, coverage, and 150-route sweep
npm run verify      # build + audit + tests
PORT=3480 node site/server.js
```

Health check:

```bash
curl -fsS http://127.0.0.1:3480/health
```

## Quality evidence

- Human audit: `COURSE_AUDIT.md`
- Machine report: `reports/course-audit.json`
- Corpus and curriculum assertions: `tests/course-quality.test.js`
- HTTP and route assertions: `tests/server.test.js`

A structural green does not certify volatile model IDs, prices, benchmark numbers, or career claims. Those remain warning records until source-dated against provider or benchmark documentation.

## Deployment

Production runs `site/server.js` on port `3480` behind the existing reverse proxy. Deploy an exact Git revision, run `npm ci`, `npm run verify`, restart the supervised `ai-course` process with `APP_REVISION=<git-sha>`, then verify `/health`, `/fr/`, `/en/`, and a systems deep link from the public hostname.
