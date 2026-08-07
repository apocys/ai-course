#!/usr/bin/env node
'use strict';
/**
 * Refresh the byte-baseline fixtures after an OWNER-APPROVED content change.
 *
 *   node scripts/refresh-baselines.js --check   # report drift, change nothing
 *   node scripts/refresh-baselines.js --apply "reason for this approved change"
 *
 * IMPORTANT — this rotates approval fixtures. Only run it for changes the owner
 * has explicitly approved. Never run it just to turn a red test green: the
 * whole point of these fixtures is to catch content drift nobody reviewed.
 *
 * After --apply you must still:
 *   1. commit the fixtures
 *   2. re-anchor APPROVAL_ANCHOR_REF / APPROVAL_ANCHOR_SHA256 in
 *      tests/canonical-course.test.js to that commit (printed for you)
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const FRENCH = 'tests/fixtures/french-baseline.sha256';
const PRE = 'tests/fixtures/pre-expansion-baseline.sha256';
const APPROVALS = 'tests/fixtures/french-baseline-approvals.json';

const APPLY = process.argv.includes('--apply');
const REASON = process.argv[process.argv.indexOf('--apply') + 1];
const sha = buf => crypto.createHash('sha256').update(buf).digest('hex');
const hashOf = rel => sha(fs.readFileSync(path.join(ROOT, rel)));

function rows(rel, sep) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8').trim().split('\n').map(line => {
    const m = line.match(/^([a-f0-9]{64})(\s+)(.+)$/);
    if (!m) throw new Error(`bad row in ${rel}: ${line}`);
    return { hash: m[1], sep: sep || m[2], file: m[3] };
  });
}

let drift = 0;
const report = [];
for (const rel of [FRENCH, PRE]) {
  const list = rows(rel);
  const changed = list.filter(r => hashOf(r.file) !== r.hash);
  drift += changed.length;
  report.push(`${rel}: ${changed.length}/${list.length} drifted`);
  if (APPLY) {
    const next = list.map(r => `${hashOf(r.file)}${r.sep}${r.file}`).join('\n') + '\n';
    fs.writeFileSync(path.join(ROOT, rel), next, 'utf8');
  }
}
console.log(report.join('\n'));

if (!APPLY) {
  console.log(drift ? '\nrun with --apply "<reason>" to accept (owner approval required)' : '\nno drift');
  process.exit(0);
}
if (!REASON || REASON.startsWith('--') || REASON.length < 15) {
  console.error('\nERROR: --apply requires a substantive reason string');
  process.exit(1);
}

// Rebuild the approval manifest so every drifted French path stays reviewed.
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, APPROVALS), 'utf8'));
const prior = new Map(manifest.approvedFrenchPaths.map(e => [e.path, e.reason]));
manifest.approvedFrenchPaths = rows(FRENCH)
  .map(r => r.file)
  .filter(f => {
    const spawn = require('node:child_process').spawnSync(
      'git', ['show', `${manifest.baseRef}:${f}`], { cwd: ROOT, encoding: 'buffer' });
    return spawn.status !== 0 || sha(spawn.stdout) !== hashOf(f);
  })
  .map(f => ({ path: f, sha256: hashOf(f), reason: prior.get(f) || REASON }))
  .sort((a, b) => a.path.localeCompare(b.path));

fs.writeFileSync(path.join(ROOT, APPROVALS), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(`\napprovedFrenchPaths: ${manifest.approvedFrenchPaths.length}`);
console.log(`pre-expansion authority sha256: ${sha(fs.readFileSync(path.join(ROOT, PRE)))}`);
console.log('\nNEXT: commit, then re-anchor APPROVAL_ANCHOR_REF/SHA256 to that commit:');
console.log(`  git add tests/fixtures && git commit -m "review(baseline): ..."`);
console.log(`  node -e "const c=require('child_process'),h=require('crypto');const r=c.execSync('git rev-parse HEAD').toString().trim();const b=c.execSync('git show '+r+':${APPROVALS}');console.log(r, h.createHash('sha256').update(b).digest('hex'))"`);
