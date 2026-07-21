# Rebuild progress

**Status:** 🟡 local implementation verified; publication and live gates active
**Branch:** `fix/canonical-bilingual-systems`
**Production baseline:** `45c7fd384e4f66d3203c0eb32cab54a11885d38b`

## OVERALL — 4/5 phases closed (80%)

1. [x] Audit and reuse search
2. [x] RED acceptance suite and immutable-byte fixture
3. [x] Systems sessions, interactives, offline build boundary
4. [x] Canonical English corpus, index, server, audit, and full local QA
5. [ ] Commit, push, deploy, and public parity proof

## ACTIVE PHASE — phase 5, 3/5 exit gates closed (60%)

- [x] logical implementation commit created: `19424a7`
- [x] branch and `master` pushed at `ca5d9224ead02d375d8dff78e0f1d850c8a72cae`
- [x] production checkout fast-forwarded to `ca5d9224ead02d375d8dff78e0f1d850c8a72cae`
- [ ] on-host verify, PM2 restart, revision parity, and route sweeps green
- [ ] live desktop + 390 px browser QA green

## CURRENT STEP

Close the Playwright advisory found by the first on-host install, verify the dependency patch, publish the final SHA, then restart PM2.

## DONE WITH PROOF

- On-host pre-restart gate at `ca5d922`: 17/17 tests, build, audit, and 300 French hashes passed. The install exposed `GHSA-7mvr-c777-76hp` in Playwright 1.55.0; Playwright is being pinned to patched 1.55.1 before restart.
- Implementation commit: `19424a7` (`feat(course): rebuild canonical bilingual systems curriculum`).
- Reuse search: current repo, workspace translation utilities, Kira GitHub, npm registry, and open-source options were reviewed; existing French Markdown/Marp assets, Node server, `google-translate-api-x`, and Playwright were reused.
- RED/GREEN: canonical acceptance tests replaced the retired 129-topic academy assumptions; the reciprocal French/English route test failed before runtime link injection and passed after it.
- Canonical inventory: 30 English sessions × 5 rendered supports = 150 HTML supports, plus 150 translated Markdown sources, all checked in.
- Translation generation: Google batch path completed 300/300 artifacts with 27,367 cached segments and provider-isolated cache keys; normal build remains offline.
- Systems inventory: exactly 3 sessions × 5 supports × 2 locales = 30 HTML supports; course and quiz questions have adjacent `<details>` answers.
- Interactives: exactly 4 dependency-free HTML tools; no external JavaScript.
- Canonical gate: `npm run verify` passed 17/17 tests, offline build, and audit with 0 critical defects / 0 heuristic warnings.
- Immutable French proof: `sha256sum -c /tmp/ai-course-french-baseline.sha256` returned 300/300 `OK`; fixture and supplied manifest are byte-identical.
- Static gates: `git diff --check` clean; credential-shaped token scan returned 0 matches; no diff under `beginner/`, `intermediate/`, or `advanced/`.
- Browser QA: Playwright passed 30 checks across 1440×900 and 390×844 for FR, EN, all systems topics, all four interactives, keyboard disclosure, interaction updates, horizontal overflow, and console/page errors.

## REMAINING IN PHASE

1. Verify and commit the Playwright 1.55.1 advisory fix.
2. Push the final SHA to the branch and `master`; fast-forward production once more.
3. Run the final on-host install, verify, audit, and French hash gate.
4. Restart PM2 with `APP_REVISION=<exact SHA> --update-env`; verify loopback/public health and SHA parity.
5. Sweep routes and repeat browser QA against `https://cours.spawnkit.ai`.

## BLOCKERS

- Local: none.
- Publication: pending commit and push.
- Live: pending exact pushed SHA; no deployment has been claimed.

## NEXT

Commit the locally verified tree, push the branch, and verify the remote SHA before deployment.
