#!/usr/bin/env node
'use strict';

// Dependency-free, read-only verification for the integration packet.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');

const packet = __dirname;
const repo = path.resolve(packet, '../..');
const expectedPacketFiles = [
  'integration-plan.md', 'canonical-before.sha256', 'preview-approved.sha256',
  'route-baseline.json', 'environment-baseline.json', 'mapping.json', 'verify-packet.js'
];
const failures = [];
const pass = message => console.log(`PASS ${message}`);
const fail = message => { failures.push(message); console.error(`FAIL ${message}`); };
const assert = (condition, message) => condition ? pass(message) : fail(message);
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const sha256 = file => hash(fs.readFileSync(file));
const relative = file => path.relative(repo, file).split(path.sep).join('/');
const readJson = name => JSON.parse(fs.readFileSync(path.join(packet, name), 'utf8'));
const runGit = args => cp.execFileSync('git', args, {cwd: repo, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024});
const runGitBytes = args => cp.execFileSync('git', args, {cwd: repo, maxBuffer: 32 * 1024 * 1024});
function walk(dir, output = []) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const file = path.join(dir, entry.name);
    if (file === packet || file.startsWith(`${packet}${path.sep}`)) continue;
    if (entry.isDirectory()) walk(file, output); else output.push(file);
  }
  return output;
}
function parseManifest(name) {
  const text = fs.readFileSync(path.join(packet, name), 'utf8');
  const lines = text.split('\n').filter(Boolean);
  const entries = lines.map((line, index) => {
    const match = line.match(/^([0-9a-f]{64})  (.+)$/);
    if (!match) { fail(`${name} line ${index + 1} has valid sha256sum syntax`); return null; }
    return {hash: match[1], path: match[2].replace(/^\.\//, '')};
  }).filter(Boolean);
  return entries;
}
function verifyHashes(name, expectedPaths, readBytes = entry => fs.readFileSync(path.join(repo, entry.path)), scopeLabel = 'current files') {
  const entries = parseManifest(name);
  assert(entries.length === expectedPaths.length, `${name} file count is ${expectedPaths.length}`);
  const paths = entries.map(entry => entry.path);
  assert(new Set(paths).size === paths.length, `${name} paths are unique`);
  assert(JSON.stringify(paths) === JSON.stringify(expectedPaths), `${name} path inventory exactly matches current scope`);
  let mismatch = 0;
  for (const entry of entries) {
    try { if (hash(readBytes(entry)) !== entry.hash) mismatch++; } catch { mismatch++; }
  }
  assert(mismatch === 0, `${name} hashes match all ${scopeLabel}`);
  return entries;
}

try {
  const actualPacketFiles = fs.readdirSync(packet, {withFileTypes: true}).filter(x => x.isFile()).map(x => x.name).sort();
  assert(JSON.stringify(actualPacketFiles) === JSON.stringify([...expectedPacketFiles].sort()), 'packet contains exactly the seven requested files');

  const env = readJson('environment-baseline.json');
  const baseline = env.repository.head;
  const canonicalAtBaseline = runGit(['ls-tree', '-r', '--name-only', '-z', baseline]).split('\0').filter(Boolean).sort();
  verifyHashes('canonical-before.sha256', canonicalAtBaseline, entry => runGitBytes(['show', `${baseline}:${entry.path}`]), 'pinned baseline blobs');
  const preview = walk(path.join(repo, 'fusion-preview')).map(relative).sort();
  verifyHashes('preview-approved.sha256', preview);

  const mapping = readJson('mapping.json');
  const routes = readJson('route-baseline.json');
  const rows = mapping.mappings;
  assert(Array.isArray(rows) && rows.length === 300, 'mapping has exactly 300 approved support coordinates');
  assert(new Set(rows.map(x => x.coordinate)).size === 300, 'all 300 support coordinates are unique');
  assert(rows.every(x => /^([BIA](?:10|[1-9])):[1-5]:(en|fr):(course|guide|exercises|quiz|slides)$/.test(x.coordinate)), 'coordinate syntax is valid');
  assert(rows.every(x => fs.existsSync(path.join(repo, x.previewSource)) && sha256(path.join(repo, x.previewSource))), 'every preview source exists and is hashable');
  assert(rows.every(x => x.previewSource === `fusion-preview/wave-${x.wave}/${x.language}/${x.level}-${String(Number(x.session.slice(1))).padStart(2, '0')}/${x.support}.html`), 'preview paths agree with wave/language/level/session/support metadata');

  const b8 = rows.filter(x => x.session === 'B8');
  assert(b8.length === 0, 'B8 has zero assigned preview coordinates');
  assert(mapping.gaps.length === 1 && mapping.gaps[0].session === 'B8' && mapping.gaps[0].status === 'unassigned-honest-gap', 'B8 honest gap is explicit');
  const i6 = rows.filter(x => x.session === 'I6');
  assert(i6.length === 20, 'I6 has 20 coordinates across two treatments');
  assert(new Set(i6.map(x => x.treatment)).size === 2 && ['W3-I6','W4-I6'].every(t => i6.some(x => x.treatment === t)), 'I6 treatments are exactly W3-I6 and W4-I6');
  assert(i6.filter(x => x.treatment === 'W3-I6').length === 10 && i6.filter(x => x.treatment === 'W4-I6').length === 10, 'each I6 treatment owns 10 bilingual support coordinates');

  const destinationPattern = /^(?:canonical\/en\/)?(beginner|intermediate|advanced)\/session-(?:0[1-9]|10)\/(?:webpage\/index|doc-prof\/guide|exercises\/exercises|quiz\/quiz|slides\/slides)\.html$/;
  assert(rows.every(x => destinationPattern.test(x.proposedCanonicalDestination)), 'every destination is contained in an approved canonical FR/EN course tree');
  assert(rows.every(x => !path.isAbsolute(x.proposedCanonicalDestination) && !x.proposedCanonicalDestination.split('/').includes('..')), 'destinations contain no absolute or traversal paths');
  assert(rows.every(x => x.language === 'en' ? x.proposedCanonicalDestination.startsWith('canonical/en/') : !x.proposedCanonicalDestination.startsWith('canonical/')), 'destination locale roots match mapping language');

  const byDestination = new Map();
  for (const row of rows) (byDestination.get(row.proposedCanonicalDestination) || byDestination.set(row.proposedCanonicalDestination, []).get(row.proposedCanonicalDestination)).push(row);
  const collisions = [...byDestination.entries()].filter(([, group]) => group.length > 1);
  assert(byDestination.size === 290 && collisions.length === 10, '300 coordinates resolve to 290 destinations with exactly 10 intentional overlaps');
  assert(collisions.every(([, group]) => group.length === 2 && group.every(x => x.session === 'I6') && new Set(group.map(x => x.treatment)).size === 2 && group.every(x => x.proposedOperation === 'compose-with-approved-dual-I6-treatment')), 'all overlaps are approved dual-I6 composition semantics');
  assert([...byDestination.values()].filter(g => g.length > 1 && g.some(x => x.session !== 'I6')).length === 0, 'zero non-I6 destination collisions');

  assert(rows.filter(x => x.language === 'fr').length === 150 && rows.filter(x => x.language === 'fr').every(x => x.frenchBaselineGate.startsWith('blocked-')), 'all 150 French mappings are fail-closed behind approval-anchor review');
  assert(rows.every(x => x.destinationExists === fs.existsSync(path.join(repo, x.proposedCanonicalDestination))), 'recorded destination existence matches the current tree');
  assert(routes.canonicalCourseRouteCount === 300 && routes.exactCanonicalCourseRoutes.length === 300, 'route inventory enumerates all 300 current canonical support routes');
  assert(routes.previewRouted === false && routes.proposedRoutingChange.startsWith('none'), 'route baseline confirms preview is unrouted and no route change is proposed');
  assert(env.secretsIncluded === false && env.repository.branch === 'jarvis/course-fusion-6-waves' && env.repository.head === 'cf859ea8344d25d4c8c0aa7ba719819da4212e22', 'environment baseline is secret-free and pinned to approved branch/HEAD');
} catch (error) {
  fail(`verification exception: ${error.stack || error.message}`);
}

if (failures.length) {
  console.error(`RESULT FAIL (${failures.length} failure${failures.length === 1 ? '' : 's'})`);
  process.exitCode = 1;
} else {
  console.log('RESULT PASS');
}
