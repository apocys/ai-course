# Applied AI course progress

**Status:** 🟡 deployment repair in progress; first activation rolled back cleanly after public asset-route failure
**Branch:** `watchtower/course-fusion-release`
**Production baseline:** `cf859ea8344d25d4c8c0aa7ba719819da4212e22`
**Current review candidate:** `watchtower/course-fusion-release` HEAD; exact commit is reported by the clean-tree proof

## FUSION REVIEW — 3/4 phases closed (75%)

1. [x] Restore and repair packet, citation, fallback, accessibility, and rollback defects
2. [x] Build reuse-first offline integration path: 268 replacements, 12 superior canonical retains, 10 I6 compositions, 60 contained dependencies, B8 unchanged
3. [x] Import exact-current independent entailment/compound review, regenerate the final manifest, and pass full repository/build/audit/packet gates
4. [>] YI authorized deployment; French approval anchor and integrated release landed; repair `/assets/*`, reverify, and reactivate exact release

## CURRENT FUSION PROOF

- First production activation reached exact-SHA loopback health, but public browser QA found French fusion assets returning 404; rollback to the prior revision was verified before repair.
- Root cause: the server reused the shared asset tree but exposed no `/assets/*` route. The repair reuses the existing contained `sendFile` helper and adds a regression test.
- Review worktree has zero canonical-tree diffs; production is unchanged and healthy on `cf859ea8344d25d4c8c0aa7ba719819da4212e22`.
- Primary source captures: 45/45; supplementary first-party captures: 11/11; arXiv full documents: 23/23; EN/FR review pairs: 150/150.
- Exact-current entailment ledger: 280/280 accepted — 170 atomic supported and 110 partially supported within 50 independently reviewed collectively-supported groups; unsupported 0; insufficient evidence 0.
- Full deterministic suite: 104/104 tests; build PASS; audit PASS with 0 critical and 0 warnings; packet verifier PASS; review-unit and entailment hashes reproduce exactly.
- Isolated integration regression passes; blanket replacement was rejected after exposing 12 canonical test failures and was replaced with the reuse-first 268/12/10 plan.
- Reuse-first integration regression passes without changing protected canonical bytes; the final preview manifest covers 487 files and verifies exactly.
- Browser smoke passes 12/12 desktop/390 px checks across retained, replaced, and composed EN/FR paths with zero overflow and zero console/page errors.
- Production host access is verified, but the active PM2 script resolves to a mutable checkout while `APP_REVISION` reports the earlier baseline. No restart is allowed until exact release-path parity is proven.

## FUSION BLOCKERS

- Named bilingual human semantic-parity/editorial approval does not exist; machine review cannot close this gate.
- French approval-anchor commit must land separately before any French content/baseline rotation commit.
- Exact-SHA immutable production activation remains unproved.

## HISTORICAL REBUILD STATE

## OVERALL — technical rebuild complete; editorial release incomplete

1. [x] Audit and reuse search
2. [x] RED acceptance suite and immutable-byte fixture
3. [x] Systems sessions, interactives, offline build boundary
4. [x] Canonical English corpus, index, server, audit, and full local QA
5. [x] Commit, push, deploy, and public parity proof
6. [x] AST-aware bilingual repair, publication, deployment, and public parity proof
7. [x] Strict all-literal JavaScript language gate, residual UI repair, publication, and live parity
8. [ ] Human editorial review and named sign-off across all 169 English learner-facing pages

## ACTIVE PHASE — phase 8, 0/169 pages human-approved

- [x] stricter all-literal AST language gate fails on the historical single-word `sont` defect, then passes
- [x] canonical English regenerated with deterministic learner-string translations and technical-literal exclusions; immutable French baseline 300/300
- [x] full local verify/security/VM parse/browser gates green
- [x] correction committed as `66546ca` and branch/`master` published
- [x] safe production deploy, exact-SHA parity, on-host gates, and public browser QA green

## CURRENT STEP

The concrete HyDE teaching gate is deployed and live-verified at `cours.spawnkit.ai` on product commit `7637dde02755dc0d0622d880178b2124ca3e94bc`. The next curriculum-wide blocker is unchanged: the English edition still requires named human editorial review; this technical gate does not approve the rest of the English course.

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
- Repair publication: branch `fix/canonical-bilingual-systems` and `master` both advanced to product commit `0a3bce7058254ecf61e9010674874bd8f5af6963`.
- Preserved repair rollback: previous checkout `ac3f2635ab815afafef84729e0e14990683b6dc2` archived under `/home/apocyz_runner/ai-course-deploy-backups/ac3f2635ab815afafef84729e0e14990683b6dc2`.
- Repair on-host gate: 18/18 tests, offline build, audit 0/0, dependency audit 0 vulnerabilities, clean checkout, and immutable French baseline 300/300 passed.
- Repair runtime parity: checkout, `origin/master`, PM2 `APP_REVISION`, loopback `/health`, and public `/health` matched `0a3bce7058254ecf61e9010674874bd8f5af6963`; PM2 was online on `127.0.0.1:3480`.
- Public Playwright repair QA passed 24/24 route/viewport checks with controls exercised, no console/page errors, and no horizontal overflow.
- Final correction RED: the all-literal AST gate failed on `canonical/en/beginner/session-03/webpage/index.html` because learner-visible `sont` had been hidden by the old filtering heuristic.
- Final correction GREEN: the gate inspects all extracted string/template content, excludes bounded technical/code fixtures explicitly, and passes after deterministic translation of residual learner UI without changing selectors, keys, event names, interpolation, code fixtures, or token fragments.
- Fresh final local gate: `npm run verify` passed 18/18; 121 extracted scripts parsed with `vm.Script` (21,864 AST literals); audit 0/0; dependency audit 0 vulnerabilities; French baseline 300/300 and zero French-tree diffs; known spacing defects 0.
- Fresh final local Playwright QA: 24/24 route/viewport checks and 337/337 route sweep passed at 1440×900 and 390×844 with controls exercised, no console/page errors, and no horizontal overflow.
- Final publication: branch `fix/canonical-bilingual-systems` and `master` advanced to product correction `66546caa47f0439d50bb23430703841c3159b64b`.
- Preserved final rollback: prior production `b666bf2b1642cb851fe4fe5d8e4423439eb27348` archived under `/home/apocyz_runner/ai-course-deploy-backups/b666bf2b1642cb851fe4fe5d8e4423439eb27348` before checkout changed.
- Final on-host gate: 18/18 tests, offline build, audit 0/0, dependency audit 0 vulnerabilities, clean checkout, and immutable French baseline 300/300 passed.
- Final live parity at product correction: checkout, `origin/master`, PM2 `APP_REVISION`, loopback `/health`, and public `/health` matched `66546caa47f0439d50bb23430703841c3159b64b`; PM2 owned `127.0.0.1:3480` and was online.
- Final public QA: 337/337 routes and 24/24 Playwright route/viewport checks passed with controls exercised, no console/page errors, and no horizontal overflow.

## REMAINING IN PHASE

- Human editorial review: 169/169 pages remain unapproved.
- Beginner Session 01 requires rewrite and re-review before approval.
- Every approval requires reviewer name, date, French meaning comparison, rendered-page review, interactive exercise, and responsive QA.

## BLOCKERS

- Local: none.
- Publication: none.
- Live: none.
- Editorial: blocking. No named human sign-off exists; the live English corpus is not accepted.

## NEXT

Prepare editorial-quality drafts session by session, then obtain and record named human approval. Do not mark the English edition complete or editorially approved from automated evidence.

## LOCAL CONTENT UPDATE — Session 4 robust RAG (not deployed)

- Added the bilingual intervention ladder: weak query → multi-query/HyDE → broad retrieval → cross-encoder reranking → evidence gate → answer or refusal.
- Added a dependency-free fourth interactive tab with both answer and refusal paths, explicit latency/cost/privacy/evaluation caveats, and a 390 px layout fix preventing the locale switch from covering the active tab.
- Added a failure-diagnosis exercise and Q11 distinguishing retrieval improvements from unsupported model self-correction.
- Corrected the Session 4 roadmap: Session 5 is Tools & Tool Calling, not an advanced-RAG continuation.
- Rebuilt FR/EN guides, exercises, quizzes, and 35-slide decks; repaired malformed English Marp boundaries so all 35 slides render.
- Local gate: `npm run verify` passed 25/25 tests; build audit reported 0 critical defects and 0 warnings; French baseline verified 300/300; `git diff --check` passed.
- Browser proof: FR and EN cascades returned explicit REFUS/REFUSE for an absent NGO-policy query at 390×844; four stages rendered, 390 px document width matched viewport, no console/page errors, and the locale switch did not overlap the active tab. English quiz rendered 11 questions with Q11 feedback; English deck rendered 35 sections with `lang="en"`.
- Concrete HyDE RED/GREEN: the bilingual test first failed because the cascade did not expose an invented answer, rank delta, or source correction; it now shows a deliberately wrong six-month probe, raw/multi-query/HyDE ranks 11/5/2, cross-encoder rank 1, and the cited three-month source truth.
- Missing-evidence route: an NGO query now generates NGO-specific reformulations and a visibly untrusted 20% discount probe, then refuses because no authorized source supports it; it no longer reuses the unrelated telework probe.
- Named loop boundary: FR/EN slides and trainer guides distinguish Corrective RAG, Adaptive RAG, and Self-RAG, while labeling model self-scores as routing signals rather than external evidence.
- Fresh local gate: `npm run verify` passed 31/31; build audit reported 0 critical defects and 0 warnings; `npm audit --audit-level=high` reported 0 vulnerabilities; `git diff --check` passed.
- Fresh browser matrix: FR + EN × 1440×900 + 390×844 exercised both answer and refusal paths; four stages activated, rank/probe/source markers rendered, horizontal overflow was 0 px, and console/page errors were 0.
- Production proof: Sycopa-US installed the exact detached product commit `7637dde02755dc0d0622d880178b2124ca3e94bc` behind `cours.spawnkit.ai`; target verification under Node 22.22.3 passed 31/31, build audit returned 0 critical defects and 0 warnings, and npm audit returned 0 vulnerabilities.
- Served-revision proof: both local target health and `https://cours.spawnkit.ai/health` returned revision `7637dde02755dc0d0622d880178b2124ca3e94bc`; the public English interactive SHA-256 matched the committed source exactly: `2bbaa01851b33cdc7b2ac21d8230bcda517df614cc71aa3fa47c5eb3e5860305`.
- Public learner-path proof: FR + EN × desktop + 390×844 exercised the answer and refusal routes. Each activated four stages, showed the invented probe/rank/source markers, returned the correct refusal for absent NGO evidence, produced 0 px horizontal overflow, and emitted no console/page errors. Visual readback found no clipping, overlap, or query/probe mismatch.
- Git boundary: the public runtime is pinned to product commit `7637dde`; it is not represented as `master`. At deployment time `origin/master` remained `3e672cb`, while the reviewed product lived on `fix/canonical-bilingual-systems`.
- Editorial boundary: this deploy proves only the scoped Session 4 technical gate. English editorial approval remains open and still requires a named human reviewer.
