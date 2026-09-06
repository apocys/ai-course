#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SESSION_NUMBERS = {
  beginner: [1,2,3,4,5,6,7,8,9,10,11],
  intermediate: [1,2,3,4,5,6,7,8,9,10,11],
  advanced: Array.from({ length: 21 }, (_, index) => index + 1),
};
const SUPPORTS = ['webpage/index.html', 'doc-prof/guide.html', 'exercises/exercises.html', 'quiz/quiz.html', 'slides/slides.html'];
const SOURCES = ['doc-prof/guide.md', 'exercises/exercises.md', 'quiz/quiz.md', 'slides/slides.md', 'slides/.slides.marp.md'];
const SYSTEM_SUPPORTS = ['course.html', 'guide.html', 'exercises.html', 'quiz.html', 'slides.html'];
const report = { summary: { locales: 2, canonicalSessionsPerLocale: 43, supportsPerSession: 5, canonicalSupportsPerLocale: 215, englishMarkdownSources: 215, systemsSessionsPerLocale: 4, systemsSupportsPerLocale: 20, interactives: 12 }, critical: [], warnings: [], boundaries: [] };
function read(relativePath) { return fs.readFileSync(path.join(ROOT, relativePath), 'utf8'); }
function exists(relativePath) { return fs.existsSync(path.join(ROOT, relativePath)); }
function bodyText(html) { return html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); }
function editorialGate() {
  if (!exists('EDITORIAL_REVIEW.md')) return { gate: 'UNKNOWN', reviewed: '0 / 169', rejectedPacket: 'Beginner Session 01', errors: [] };
  const ledger = read('EDITORIAL_REVIEW.md');
  const gateLines = [...ledger.matchAll(/^(?:<!--\s*)?\*\*Release gate:\*\*\s*(.+?)(?:\s*-->)?$/gmi)].map(match => match[1].trim());
  const reviewedLines = [...ledger.matchAll(/^(?:<!--\s*)?\*\*Reviewed:\*\*\s*(\d+\s*\/\s*\d+)\b.*?(?:\s*-->)?$/gmi)].map(match => match[1].replace(/\s+/g, ' '));
  const errors = [];
  if (gateLines.length !== 1) errors.push({ type: 'editorial-release-gate-count', count: gateLines.length, values: gateLines });
  if (reviewedLines.length !== 1) errors.push({ type: 'editorial-reviewed-count', count: reviewedLines.length, values: reviewedLines });
  return {
    gate: gateLines.length === 1 ? gateLines[0] : 'UNKNOWN',
    reviewed: reviewedLines.length === 1 ? reviewedLines[0] : '0 / 169',
    rejectedPacket: 'Beginner Session 01',
    errors,
  };
}
for (const locale of ['fr', 'en']) {
  const index = `canonical/${locale}/index.html`;
  if (!exists(index)) report.critical.push({ type: 'missing-index', path: index });
  else {
    const html = read(index);
    if ((html.match(/class="session"/g) || []).length !== 43) report.critical.push({ type: 'session-count', path: index });
    if ((html.match(/class="support-link/g) || []).length !== 215) report.critical.push({ type: 'support-count', path: index });
  }
}
for (const level of LEVELS) for (const index of SESSION_NUMBERS[level]) {
  const session = `session-${String(index).padStart(2, '0')}`;
  for (const support of SUPPORTS) {
    const relativePath = `canonical/en/${level}/${session}/${support}`;
    if (!exists(relativePath)) { report.critical.push({ type: 'missing-english-support', path: relativePath }); continue; }
    const html = read(relativePath);
    if (!/<html\b[^>]*lang="en"/i.test(html)) report.critical.push({ type: 'wrong-language', path: relativePath });
    if (!/hreflang="fr"/i.test(html)) report.critical.push({ type: 'missing-locale-link', path: relativePath });
    if (!/<meta\s+name="viewport"/i.test(html)) report.critical.push({ type: 'missing-viewport', path: relativePath });
    if (/\b(?:Retour au programme|Guide du professeur|Vérification rapide|Débutant|Intermédiaire|Avancé)\b/i.test(bodyText(html))) report.warnings.push({ type: 'possible-french-ui-marker', path: relativePath });
  }
  for (const source of SOURCES) {
    const relativePath = `canonical/en/${level}/${session}/${source}`;
    if (!exists(relativePath)) report.critical.push({ type: 'missing-english-source', path: relativePath });
  }
}
for (const locale of ['fr', 'en']) {
  const root = path.join(ROOT, 'systems', locale);
  const sessions = exists(`systems/${locale}`) ? fs.readdirSync(root).filter(name => /^session-\d{2}$/.test(name)).sort() : [];
  if (JSON.stringify(sessions) !== JSON.stringify(['session-01', 'session-02', 'session-03', 'session-04'])) report.critical.push({ type: 'systems-session-count', locale, sessions });
  for (const session of sessions) for (const support of SYSTEM_SUPPORTS) {
    const relativePath = `systems/${locale}/${session}/${support}`;
    if (!exists(relativePath)) report.critical.push({ type: 'missing-systems-support', path: relativePath });
  }
}
for (const slug of ['tokenizer', 'cpu-gpu', 'quantization', 'kv-cache']) {
  const relativePath = `interactives/${slug}.html`;
  if (!exists(relativePath)) { report.critical.push({ type: 'missing-interactive', path: relativePath }); continue; }
  const html = read(relativePath);
  if (/<script[^>]+src=/i.test(html)) report.critical.push({ type: 'external-script', path: relativePath });
  if (!/(Formula|Formule)/i.test(html) || !/(Approximation|approximate)/i.test(html)) report.critical.push({ type: 'missing-estimate-boundary', path: relativePath });
}
for (const slug of ['training-step', 'pretraining-pipeline', 'optimizer-checkpoint', 'qkv-attention', 'linear-delta-memory', 'chunk-gate-memory', 'cache-mla-comparison', 'moe-attnres']) {
  const relativePath = `interactives/curriculum/${slug}.html`;
  if (!exists(relativePath)) { report.critical.push({ type: 'missing-interactive', path: relativePath }); continue; }
  const html = read(relativePath);
  if (/<script[^>]+src=/i.test(html)) report.critical.push({ type: 'external-script', path: relativePath });
  if (!/(Formula|Formule)/i.test(html) || !/(Caveat|Limite)/i.test(html)) report.critical.push({ type: 'missing-estimate-boundary', path: relativePath });
}
const baseline = read('tests/fixtures/french-baseline.sha256').trim().split('\n');
for (const row of baseline) {
  const [expected, relativePath] = row.split(/\s+/, 2);
  const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relativePath))).digest('hex');
  if (actual !== expected) report.critical.push({ type: 'immutable-french-byte-change', path: relativePath });
}
report.boundaries.push('The English corpus is a checked-in machine translation intended for editorial review; the audit does not claim line-by-line human translation approval.');
report.boundaries.push('Structural, locale, route, disclosure, dependency, and immutable-byte gates are automated. Technical statements have not received a full independent fact-check.');
report.boundaries.push('Interactive outputs are transparent approximations, not tokenizer, benchmark, capacity, cost, latency, or quality guarantees.');
report.boundaries.push('The 13-session expansion has structural and browser gates only; human editorial and technical sign-off remain required before production activation.');
const editorial = editorialGate();
report.critical.push(...editorial.errors);
const markdown = `# Course audit\n\n## Verified inventory\n\n- Canonical course: **43 sessions × 5 supports = 215 supports per locale**\n- English translated Markdown: **215 sources**\n- Systems path: **exactly 4 sessions × 5 supports = 20 supports per locale**\n- Interactives: **12 dependency-free HTML tools**\n- Protected pre-expansion baseline: **634 files checked by SHA-256 in the expansion test**\n- Reviewed French baseline: **${baseline.length} files checked by SHA-256**\n\n## Gate\n\n- Structural critical defects: **${report.critical.length}**\n- Human editorial gate: **${editorial.gate}**\n- Human-reviewed English pages: **${editorial.reviewed}**\n- Known rejected packet: **${editorial.rejectedPacket}**\n\n## Honest boundary\n\n- The English corpus is a checked-in machine translation and is not release-approved copy.\n- The 13-session expansion has structural and browser gates only; human editorial and technical sign-off remain required before production activation.\n- Structural, locale, route, disclosure, dependency, and immutable-byte gates are automated. Technical statements have not received a full independent fact-check.\n- Interactive outputs are transparent approximations, not tokenizer, benchmark, capacity, cost, latency, or quality guarantees.\n\n## Open editorial evidence\n\nLive Beginner Session 01 inspection found examples including:\n\n- \`did this learned from examples?\`\n- \`wrong with insurance\`\n- \`an AI response is check\`\n- literal pronoun carry-over and French punctuation spacing\n\nSee \`EDITORIAL_REVIEW.md\`. Automated heuristics may report zero markers while prose remains unacceptable; they cannot close the editorial gate.\n`;
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports/course-audit.json'), `${JSON.stringify(report, null, 2)}\n`);
fs.writeFileSync(path.join(ROOT, 'COURSE_AUDIT.md'), markdown);
console.log(JSON.stringify({ summary: report.summary, critical: report.critical.length, warnings: report.warnings.length }, null, 2));
if (report.critical.length) process.exitCode = 1;
