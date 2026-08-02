# Six-wave preview integration plan and rollback packet

## Scope and status

Planning only. No canonical content, route, server, package metadata, PM2, Caddy, production, Git index, commit, push, PR, or deployment was changed.

Baseline:

- Repository: `/home/apocyz_runner/ai-course`
- Branch: `jarvis/course-fusion-6-waves`
- HEAD: `cf859ea8344d25d4c8c0aa7ba719819da4212e22`
- Remote fetch/push: `git@github.com:apocys/ai-course.git`
- Approved ownership: 300 coordinates, 30 treatments, 29 sessions, 2 languages, 5 supports
- Honest gap: B8 has no preview assignment and must remain unchanged
- Dual treatment: I6 has W3 world-model prediction-loop and W4 observable agentic-loop treatments; both must survive through explicit composition
- Current canonical support destinations: all 290 distinct proposed destinations already exist. Reuse-first smoke review proved that blanket replacement regresses working I1 learner interactives and the bilingual I4 robust-RAG cascade. The reviewed execution therefore retains those 12 superior canonical destinations, replaces 268 ordinary destinations, and explicitly composes 10 I6 destinations. It adds zero support destinations.
- Assets: copy only referenced approved assets/interactives into `canonical/en/assets/fusion/wave-N/{assets,interactive}/...` for English and `assets/fusion/wave-N/{assets,interactive}/...` for French. Rewrite references deterministically relative to each destination. The isolated smoke execution copied 60 referenced locale-specific dependencies and resolved 466 references with zero missing local targets; unreferenced catalog assets remain preview-only.
- Routes/server: leave unchanged. Existing `/fr/*` and `/en/*` containment already serves the proposed canonical destinations.
- B8 FR/EN supports, systems, interactives, core pages, indexes, legacy aliases, routing, server, package metadata, PM2, Caddy, and production: leave unchanged in the content-integration phase unless independently reviewed later.

## Evidence in this packet

- `canonical-before.sha256`: SHA-256 for all 720 files tracked at HEAD/worktree baseline.
- `preview-approved.sha256`: SHA-256 for the 360-file approved preview corpus, excluding this integration packet.
- `mapping.json`: all 300 support coordinates and their proposed canonical destinations.
- `route-baseline.json`: route rules and 300 exact current canonical support routes.
- `environment-baseline.json`: branch, HEAD, remotes, status, secret-free health evidence, and secret-free PM2 app metadata.
- `verify-packet.js`: dependency-free and read-only packet verifier.

## Mapping rules

1. Supports map as follows:
   - `course` → `webpage/index.html`
   - `guide` → `doc-prof/guide.html`
   - `exercises` → `exercises/exercises.html`
   - `quiz` → `quiz/quiz.html`
   - `slides` → `slides/slides.html`
2. English destination: `canonical/en/<level>/session-NN/<support-path>`.
3. French destination: `<level>/session-NN/<support-path>`; `/fr/*` already serves this legacy tree.
4. Ordinary treatment: one approved source replaces one existing destination.
5. I6: two sources intentionally target each language/support destination. Never copy in wave order and never permit last-writer-wins. Produce one reviewed composed artifact per support/language preserving the distinct W3 prediction-loop and W4 observable-agentic-loop sections, removing repetition, and making the split explicit.
6. B8: no mapping may be invented. Existing 10 bilingual B8 supports remain byte-for-byte unchanged.
7. Destination paths must remain inside the two approved course roots. No absolute paths, traversal, route additions, symlinks, or writes outside a reviewed execution worktree.

## Preconditions — all fail closed

Before any integration execution:

1. Re-run `node fusion-preview/integration-packet/verify-packet.js`; require `RESULT PASS`.
2. Require exact branch and HEAD above, or regenerate and review the entire packet.
3. Require a clean dedicated execution worktree. Do not execute over this untracked preview workspace.
4. Preserve the preview corpus from its manifest before moving/cleaning any worktree.
5. Require independent editorial sign-off on the ten composed I6 artifacts.
6. Require `scripts/integrate-fusion-preview.js` to use only the reviewed bilingual fusion asset namespaces, preserve its exact reuse boundary, and pass the isolated integration regression test.
7. Require `npm ci`, full `npm run verify`, all six wave audits/tests, and independent Sentinel to pass against a dry-run integration tree.
8. Require route inventory and representative FR/EN browser checks to remain valid without server/routing changes.
9. **Immutable French baseline gate:** French material is blocked. Per repository policy, first land a separate reviewed approval-anchor commit updating `tests/fixtures/french-baseline-approvals.json`. Only a later content/baseline commit may rotate the test anchor to that reviewed commit. The approval anchor, French content, and French baseline rotation must not be combined in one commit. If the reviewed anchor is absent or cannot be verified, execute no French writes.
10. Execution authorization and deployment authorization must be separate explicit approvals.

## Proposed phases

### Phase 0 — freeze and verify

- Verify packet hashes, branch, HEAD, mapping, health baseline, and destination containment.
- Create an isolated worktree from the exact baseline revision.
- Record a timestamped backup directory outside the checkout.

### Phase 1 — reviewed approval anchor (French only, separate commit/PR)

- Propose only the approval-anchor update required by repository policy.
- Obtain human review and land it independently.
- Stop. Do not include French content or baseline rotation.

### Phase 2 — offline integration worktree

- Copy 268 ordinary mapped preview supports to their destinations.
- Retain the 10 bilingual I4 supports and two bilingual I1 learner-course pages byte-for-byte because the existing canonical implementations have tested interactives that the static preview treatments do not replace safely.
- Generate ten explicit bilingual/support I6 compositions from both approved treatments; do not overwrite one with the other.
- Leave B8 unchanged.
- Copy only referenced approved assets/interactives into the reviewed language-contained fusion namespaces and rewrite references deterministically.
- Do not edit routes, server, package metadata, PM2, Caddy, or production.

### Phase 3 — content/baseline review

- Review every changed path against `mapping.json`.
- Confirm no files outside the approved destination/asset sets changed.
- Confirm all 150 French paths are covered by the already-landed approval anchor.
- Rotate the French test anchor only as permitted in this later commit.
- Run full verification, audits, link checks, accessibility checks, representative browser checks, and independent Sentinel.

### Phase 4 — execution gate

A reviewer may authorize commit/PR creation only after Phases 0–3 pass. This gate authorizes repository integration only; it does not authorize deployment, PM2 restart, Caddy changes, DNS changes, or production traffic changes.

### Phase 5 — deployment gate

Deployment requires a separate approval for an exact merged Git revision, a clean release checkout, `npm ci && npm run verify`, rollback backup presence, PM2 restart with `APP_REVISION=<exact-sha> --update-env`, and post-deploy checks of local/public health plus representative FR/EN/systems pages and desktop/390px browser layouts. No deployment is authorized by this packet.

## Exact proposed backup commands (do not run in this planning task)

```bash
set -euo pipefail
REPO=/home/apocyz_runner/ai-course
BASE=cf859ea8344d25d4c8c0aa7ba719819da4212e22
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BACKUP="/home/apocyz_runner/backups/ai-course-fusion-${STAMP}-${BASE}"
mkdir -p "$BACKUP"
cd "$REPO"
test "$(git rev-parse HEAD)" = "$BASE"
node fusion-preview/integration-packet/verify-packet.js
git bundle create "$BACKUP/repository.bundle" --all
git archive --format=tar "$BASE" | gzip -n > "$BACKUP/canonical-${BASE}.tar.gz"
tar --sort=name --mtime='UTC 1970-01-01' --owner=0 --group=0 --numeric-owner \
  --exclude='fusion-preview/integration-packet' \
  -czf "$BACKUP/preview-approved.tar.gz" fusion-preview/
cp fusion-preview/integration-packet/canonical-before.sha256 "$BACKUP/"
cp fusion-preview/integration-packet/preview-approved.sha256 "$BACKUP/"
cp fusion-preview/integration-packet/{mapping.json,route-baseline.json,environment-baseline.json,integration-plan.md,verify-packet.js} "$BACKUP/"
sha256sum "$BACKUP"/* > "$BACKUP/BACKUP.sha256"
sha256sum -c "$BACKUP/BACKUP.sha256"
```

Before executing those commands, preserve any untracked audit/test scripts separately if they are needed for the integration review; they are not part of the 360-file preview manifest.

## Exact proposed restore commands

### Restore an offline integration worktree before commit

```bash
set -euo pipefail
REPO=/home/apocyz_runner/ai-course
BASE=cf859ea8344d25d4c8c0aa7ba719819da4212e22
cd "$REPO"
git restore --source="$BASE" --staged --worktree -- \
  beginner intermediate advanced canonical/en
git clean -fd -- canonical/en beginner intermediate advanced
sha256sum -c fusion-preview/integration-packet/canonical-before.sha256
```

This is intentionally destructive to changes in the listed canonical course trees and must only run inside the dedicated integration worktree after confirming scope.

### Restore a release checkout after a failed deployment

```bash
set -euo pipefail
BASE=cf859ea8344d25d4c8c0aa7ba719819da4212e22
RELEASE=/home/apocyz_runner/releases/ai-course-${BASE}
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
EVIDENCE=/home/apocyz_runner/backups/ai-course-rollback-${STAMP}-${BASE}
mkdir -p "$EVIDENCE"
pm2 jlist > "$EVIDENCE/pm2-before.json"
git -C /home/apocyz_runner/ai-course worktree add --detach "$RELEASE" "$BASE"
cd "$RELEASE"
npm ci
npm run verify
EXPECTED_SCRIPT="$(readlink -f "$RELEASE/site/server.js")"
ACTIVE_SCRIPT="$(pm2 jlist | node -e 'const fs=require("fs"),p=JSON.parse(fs.readFileSync(0,"utf8")).find(x=>x.name==="ai-course");if(!p?.pm2_env?.pm_exec_path)process.exit(2);process.stdout.write(p.pm2_env.pm_exec_path)')"
ACTIVE_SCRIPT="$(readlink -f "$ACTIVE_SCRIPT")"
if [ "$ACTIVE_SCRIPT" != "$EXPECTED_SCRIPT" ]; then
  printf 'BLOCKED: active PM2 script %s does not resolve to verified rollback release %s\n' "$ACTIVE_SCRIPT" "$EXPECTED_SCRIPT" >&2
  printf 'Use only the established reviewed release-pointer/service activation procedure, then rerun this gate. No restart was performed.\n' >&2
  exit 42
fi
APP_REVISION="$BASE" pm2 restart ai-course --update-env
pm2 jlist > "$EVIDENCE/pm2-after.json"
curl -fsS http://127.0.0.1:3480/health | tee "$EVIDENCE/local-health.txt"
curl -fsS https://cours.spawnkit.ai/health | tee "$EVIDENCE/public-health.txt"
sha256sum "$EVIDENCE"/* > "$EVIDENCE/EVIDENCE.sha256"
sha256sum -c "$EVIDENCE/EVIDENCE.sha256"
```

The checkout creation and verification do **not** activate that release. The gate deliberately exits before restart unless PM2 already resolves to the verified baseline release through the established reviewed release-pointer/service mechanism. This packet does not invent or silently change that production mechanism. After activation, rerun the gate, verify PM2 metadata, both health endpoints, representative routes, and preserve the evidence directory.

## Rollback decision procedure

1. Stop before deployment for any hash, mapping, route, I6, B8, French approval-anchor, test, audit, accessibility, or browser mismatch.
2. In the isolated execution worktree, restore only the approved canonical trees from `BASE`, then validate `canonical-before.sha256`.
3. If a commit was created but not deployed, revert/drop it through normal reviewed Git history; never force-push shared branches.
4. If deployed, switch/recreate the exact baseline release, run verification, restart only `ai-course` with baseline `APP_REVISION`, and verify local/public health and representative routes.
5. Preserve logs, failed revision, packet, backup manifests, and health responses for postmortem. Do not delete evidence during rollback.

## Current blockers

- French integration is blocked until the separate reviewed approval-anchor commit exists and is independently verifiable.
- I6 cannot be integrated by direct copy: ten composed destination artifacts require explicit editorial construction and approval.
- Named bilingual human semantic-parity/editorial sign-off remains mandatory for the exact 150 EN/FR preview pairs and ten I6 compositions; automated review cannot close it.
- Production currently runs from a mutable checkout path while `APP_REVISION` identifies the earlier canonical baseline. Activation must move PM2 to an exact verified release checkout or otherwise prove exact served-source parity before restart.
- This workspace contains untracked preview/audit/test material; execution needs an isolated clean worktree and durable backup of approved untracked inputs.
- YI authorized the review-and-deployment objective on 2026-08-02. Exact-SHA production activation remains fail-closed until the named-human, French anchor, clean release, full verification, and served-revision gates pass.
