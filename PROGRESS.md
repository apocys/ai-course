# Rebuild progress

**Status:** 🟡 bilingual repair locally verified; publication/deployment pending
**Branch:** `fix/canonical-bilingual-systems`
**Production baseline:** `45c7fd384e4f66d3203c0eb32cab54a11885d38b`
**Release source:** production remains pinned to `aa6a0306685984510c93071df38127994e212a49` until repair deployment

## OVERALL — 5/6 phases closed (83%)

1. [x] Audit and reuse search
2. [x] RED acceptance suite and immutable-byte fixture
3. [x] Systems sessions, interactives, offline build boundary
4. [x] Canonical English corpus, index, server, audit, and full local QA
5. [x] Commit, push, deploy, and public parity proof
6. [ ] AST-aware bilingual repair, publication, deployment, and public parity proof

## ACTIVE PHASE — phase 6, 3/5 exit gates closed (60%)

- [x] AST-aware JavaScript literal/template translation and regression gates
- [x] canonical English regenerated; immutable French baseline 300/300
- [x] full local verify/security/browser gates green
- [ ] repair committed and branch/`master` published
- [ ] safe production deploy, exact-SHA parity, and public browser QA green

## CURRENT STEP

Commit and publish the locally verified repair while production remains on `aa6a030`.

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
- Repair RED: the stricter learner-facing JavaScript test failed on French strings in beginner session 03 before implementation.
- Repair GREEN: Acorn/Acorn-walk now inspect actual string literals and template quasis while excluding comments, keys, selectors, events, CSS/technical bindings, interpolation, and protected tags/code/URLs/formulas.
- Generator stack handling now treats void elements correctly, preventing later visible prose from being stranded inside a stale `code`/`pre` scope.
- Fresh repair gate: `npm run verify` passed 18/18; audit reported 0 critical / 0 warnings; `npm audit --audit-level=high` found 0 vulnerabilities; `git diff --check` clean; immutable French baseline verified 300/300 with zero French-tree diffs.
- Local Playwright repair QA passed 24/24 route/viewport checks at 1440×900 and 390×844 across `/fr/`, `/en/`, beginner sessions 01–03, all three systems EN course pages, and all four interactives, with controls exercised, no console/page errors, and no horizontal overflow.

## REMAINING IN PHASE

1. Commit and publish the repair branch and `master`.
2. Deploy the exact published SHA with rollback preserved and on-host verification.
3. Prove checkout/origin/PM2/loopback/public SHA parity and rerun public browser QA.

## BLOCKERS

- Local: none.
- Publication: pending commit/push.
- Live: intentionally pinned to `aa6a030` pending publication and deploy gates.
- Editorial boundary: machine translation is checked in and structurally verified but still requires human editorial review; narrow marker checks are not line-by-line language approval or independent technical fact-checking.

## NEXT

Commit the verified repair and publish the exact commit to the branch and `master`.
