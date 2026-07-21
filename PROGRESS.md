# Rebuild progress

**Status:** 🟢 verified and deployed
**Branch:** `fix/canonical-bilingual-systems`
**Production baseline:** `45c7fd384e4f66d3203c0eb32cab54a11885d38b`
**Release source:** current `master` / this final tracker commit

## OVERALL — 5/5 phases closed (100%)

1. [x] Audit and reuse search
2. [x] RED acceptance suite and immutable-byte fixture
3. [x] Systems sessions, interactives, offline build boundary
4. [x] Canonical English corpus, index, server, audit, and full local QA
5. [x] Commit, push, deploy, and public parity proof

## ACTIVE PHASE — phase 5, 5/5 exit gates closed (100%)

- [x] implementation commit: `19424a7`
- [x] dependency/security commit: `aa6a030`
- [x] branch and `master` published through GitHub SSH
- [x] production checkout fast-forwarded; on-host verify and PM2 revision parity green
- [x] live desktop + 390 px browser QA green

## CURRENT STEP

Mission closed. The final tracker commit is the release-only successor to `aa6a030`; product bytes were already live-verified before this status update.

## DONE WITH PROOF

- Reuse search: current repo, workspace translation utilities, Kira GitHub, npm registry, and open-source options were reviewed; existing French Markdown/Marp assets, Node server, `google-translate-api-x`, and Playwright were reused.
- RED/GREEN: canonical acceptance tests replaced the retired 129-topic academy assumptions; the reciprocal French/English route test failed before runtime link injection and passed after it.
- Canonical inventory: 30 English sessions × 5 rendered supports = 150 HTML supports, plus 150 translated Markdown sources, all checked in.
- Translation generation: Google batch path completed 300/300 artifacts with 27,367 cached segments and provider-isolated cache keys; cached replay completed with 0 network calls; normal build remains offline.
- Systems inventory: exactly 3 sessions × 5 supports × 2 locales = 30 HTML supports; course and quiz questions have adjacent `<details>` answers.
- Interactives: exactly 4 dependency-free HTML tools; no external JavaScript.
- Canonical local gate: `npm run verify` passed 17/17 tests, offline build, and audit with 0 critical defects / 0 heuristic warnings.
- Immutable French proof: the supplied `/tmp/ai-course-french-baseline.sha256` and checked-in fixture each verified 300/300 `OK`; no diff exists under `beginner/`, `intermediate/`, or `advanced/`.
- Static/security gates: `git diff --check` clean; credential-shaped token scan returned 0 matches; `npm audit --audit-level=high` returned 0 vulnerabilities after upgrading Playwright from 1.55.0 to 1.55.1.
- Preserved rollback: previous server and revision `45c7fd384e4f66d3203c0eb32cab54a11885d38b` saved under `/home/apocyz_runner/ai-course-deploy-backups/45c7fd384e4f66d3203c0eb32cab54a11885d38b`.
- On-host gate: 17/17 tests, offline build, audit, 0 production dependency vulnerabilities, clean checkout, and 300 French hashes passed.
- Runtime parity at product SHA `aa6a0306685984510c93071df38127994e212a49`: deployed checkout, `origin/master`, PM2 `APP_REVISION`, loopback `/health`, and public `/health` matched.
- Route sweeps: 337/337 loopback routes and 337/337 public routes returned HTTP 200, covering FR + EN canonical supports, both systems locales, four interactives, indexes, and a legacy French route.
- Browser QA: Playwright passed 30 checks against `https://cours.spawnkit.ai` at 1440×900 and 390×844 for FR, EN, all systems topics, all four interactives, keyboard disclosure, interaction updates, horizontal overflow, and console/page errors.

## REMAINING IN PHASE

None.

## BLOCKERS

- Local: none.
- Publication: none.
- Live: none.
- Editorial boundary: machine translation is checked in and structurally verified but still requires human editorial review; narrow marker checks are not line-by-line language approval or independent technical fact-checking.

## NEXT

Human editorial review can improve English phrasing without changing the verified course structure, immutable French corpus, or offline runtime boundary.
