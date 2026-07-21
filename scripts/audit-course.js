#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SUPPORTS = ['webpage/index.html', 'doc-prof/guide.html', 'exercises/exercises.html', 'quiz/quiz.html', 'slides/slides.html'];
const SOURCES = ['doc-prof/guide.md', 'exercises/exercises.md', 'quiz/quiz.md', 'slides/slides.md', 'slides/.slides.marp.md'];
const SYSTEM_SUPPORTS = ['course.html', 'guide.html', 'exercises.html', 'quiz.html', 'slides.html'];
const report = { summary: { locales: 2, canonicalSessionsPerLocale: 30, supportsPerSession: 5, canonicalSupportsPerLocale: 150, englishMarkdownSources: 150, systemsSessionsPerLocale: 3, systemsSupportsPerLocale: 15, interactives: 4 }, critical: [], warnings: [], boundaries: [] };
function read(relativePath) { return fs.readFileSync(path.join(ROOT, relativePath), 'utf8'); }
function exists(relativePath) { return fs.existsSync(path.join(ROOT, relativePath)); }
function bodyText(html) { return html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); }
for (const locale of ['fr', 'en']) {
  const index = `canonical/${locale}/index.html`;
  if (!exists(index)) report.critical.push({ type: 'missing-index', path: index });
  else {
    const html = read(index);
    if ((html.match(/class="session"/g) || []).length !== 30) report.critical.push({ type: 'session-count', path: index });
    if ((html.match(/class="support-link/g) || []).length !== 150) report.critical.push({ type: 'support-count', path: index });
  }
}
for (const level of LEVELS) for (let index = 1; index <= 10; index += 1) {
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
  if (JSON.stringify(sessions) !== JSON.stringify(['session-01', 'session-02', 'session-03'])) report.critical.push({ type: 'systems-session-count', locale, sessions });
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
const baseline = read('tests/fixtures/french-baseline.sha256').trim().split('\n');
for (const row of baseline) {
  const [expected, relativePath] = row.split(/\s+/, 2);
  const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relativePath))).digest('hex');
  if (actual !== expected) report.critical.push({ type: 'immutable-french-byte-change', path: relativePath });
}
report.boundaries.push('The English corpus is a checked-in machine translation intended for editorial review; the audit does not claim line-by-line human translation approval.');
report.boundaries.push('Structural, locale, route, disclosure, dependency, and immutable-byte gates are automated. Technical statements have not received a full independent fact-check.');
report.boundaries.push('Interactive outputs are transparent approximations, not tokenizer, benchmark, capacity, cost, latency, or quality guarantees.');
const markdown = `# Course audit\n\n## Verified inventory\n\n- Canonical course: **30 sessions × 5 supports = 150 supports per locale**\n- English translated Markdown: **150 sources**\n- Systems path: **exactly 3 sessions × 5 supports = 15 supports per locale**\n- Interactives: **4 dependency-free HTML tools**\n- Immutable French baseline: **${baseline.length} files checked by SHA-256**\n\n## Gate\n\n- Critical defects: **${report.critical.length}**\n- Translation-review warnings: **${report.warnings.length}**\n\n## Honest boundary\n\n${report.boundaries.map(item => `- ${item}`).join('\n')}\n\n## Warning records\n\n${report.warnings.length ? report.warnings.map(item => `- ${item.type}: \`${item.path}\``).join('\n') : '- None detected by the narrow heuristic. This is not proof of human-level translation quality.'}\n`;
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports/course-audit.json'), `${JSON.stringify(report, null, 2)}\n`);
fs.writeFileSync(path.join(ROOT, 'COURSE_AUDIT.md'), markdown);
console.log(JSON.stringify({ summary: report.summary, critical: report.critical.length, warnings: report.warnings.length }, null, 2));
if (report.critical.length) process.exitCode = 1;
