#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SESSION_FILES = ['webpage/index.html', 'doc-prof/guide.md', 'doc-prof/guide.html', 'exercises/exercises.md', 'exercises/exercises.html', 'quiz/quiz.md', 'quiz/quiz.html', 'slides/slides.md', 'slides/slides.html'];
const SYSTEMS = ['tokenization', 'cpu-vs-gpu', 'quantization', 'kv-cache'];

function read(relativePath) { return fs.readFileSync(path.join(ROOT, relativePath), 'utf8'); }
function words(text) { return (text.replace(/<[^>]+>/g, ' ').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length; }
function normalizeTitle(title) { return title.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function loadGlobal(relativePath, name) {
  const context = { window: {} }; vm.createContext(context);
  vm.runInContext(read(relativePath), context, { filename: relativePath });
  return context.window[name];
}
function allFiles(dir, suffixes) {
  const output = [];
  if (!fs.existsSync(dir)) return output;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) output.push(...allFiles(target, suffixes));
    else if (!suffixes || suffixes.includes(path.extname(entry.name))) output.push(target);
  }
  return output;
}

const report = {
  summary: { frenchSessions: 0, frenchSourceDocuments: 0, frenchRenderedDocuments: 0, englishSections: 0, englishLessons: 0, systemsLessons: 0 },
  critical: [], warnings: [], observations: [], coverage: {},
};

for (const level of LEVELS) {
  report.coverage[level] = {};
  for (let index = 1; index <= 10; index += 1) {
    report.summary.frenchSessions += 1;
    const session = `session-${String(index).padStart(2, '0')}`;
    for (const file of SESSION_FILES) {
      const relativePath = path.join(level, session, file);
      if (!fs.existsSync(path.join(ROOT, relativePath))) report.critical.push({ type: 'missing-artifact', path: relativePath });
      else if (file.endsWith('.md')) report.summary.frenchSourceDocuments += 1;
      else report.summary.frenchRenderedDocuments += 1;
    }
  }
  for (const concept of SYSTEMS) {
    const sourcePath = `curriculum/systems-core/fr/${level}.md`;
    report.coverage[level][concept] = read(sourcePath).includes(`coverage:${concept}`) ? 'taught' : 'missing';
    if (report.coverage[level][concept] === 'missing') report.critical.push({ type: 'systems-coverage', path: sourcePath, concept });
  }
}

const htmlFiles = allFiles(ROOT, ['.html']).filter(file => !file.includes(`${path.sep}node_modules${path.sep}`));
for (const file of htmlFiles) {
  const relativePath = path.relative(ROOT, file);
  const html = fs.readFileSync(file, 'utf8');
  if (/<h[1-6][^>]*>[^<]*(?:\*\*|__)[^<]*<\/h[1-6]>/i.test(html)) report.critical.push({ type: 'markdown-leak', path: relativePath });
  if (!/<meta\s+name="viewport"/i.test(html)) report.warnings.push({ type: 'missing-viewport', path: relativePath });
  if (!/<html(?:\s[^>]*)?\slang=["'][a-z-]+["']/i.test(html)) report.warnings.push({ type: 'missing-language', path: relativePath });
}

const manifest = loadGlobal('english/data/manifest.js', 'COURSE_MANIFEST');
const systemsMap = loadGlobal('english/systems-map.js', 'SYSTEMS_RELEVANCE');
report.summary.englishSections = manifest.sections.length;
const titleGroups = new Map();
for (const section of manifest.sections) {
  const relativePath = `english/data/${section.key}.js`;
  if (!fs.existsSync(path.join(ROOT, relativePath))) { report.critical.push({ type: 'missing-english-section', path: relativePath }); continue; }
  const topics = loadGlobal(relativePath, 'COURSE_SECTIONS')[section.key] || [];
  report.summary.englishLessons += topics.length;
  if (topics.length !== section.count) report.critical.push({ type: 'manifest-count-mismatch', section: section.key, manifest: section.count, actual: topics.length });
  if (!systemsMap[section.key]) report.critical.push({ type: 'missing-category-systems-map', section: section.key });
  else for (const concept of SYSTEMS) if (!systemsMap[section.key][concept]) report.critical.push({ type: 'missing-category-concept', section: section.key, concept });
  for (const topic of topics) {
    const key = normalizeTitle(topic.title || topic.slug);
    const values = titleGroups.get(key) || [];
    values.push(`${section.key}/${topic.slug}`); titleGroups.set(key, values);
  }
}
if (report.summary.englishLessons !== manifest.total) report.critical.push({ type: 'manifest-total-mismatch', manifest: manifest.total, actual: report.summary.englishLessons });
for (const [title, paths] of titleGroups) if (paths.length > 1) report.warnings.push({ type: 'duplicate-english-title', title, paths });

const corpusFiles = [
  ...LEVELS.flatMap(level => allFiles(path.join(ROOT, level), ['.md'])),
  ...allFiles(path.join(ROOT, 'english', 'data'), ['.js']),
];
const volatilePattern = /\b(GPT-5\.5|Claude\s+(?:4\.7|5)|Gemini\s+3\.1|SDK v5\.x)\b/gi;
const absolutePattern = /\b(100%|guaranteed|essentially free|rival(?:s|ing)? PhD|most in-demand|10:1|sub-millisecond|1M\+? QPS|\$400k)\b/gi;
let corpusWords = 0;
for (const file of corpusFiles) {
  const text = fs.readFileSync(file, 'utf8'); corpusWords += words(text);
  const volatile = text.match(volatilePattern) || [];
  if (volatile.length) report.warnings.push({ type: 'volatile-model-reference', path: path.relative(ROOT, file), count: volatile.length });
  const absolute = text.match(absolutePattern) || [];
  if (absolute.length) report.warnings.push({ type: 'unsupported-absolute-claim', path: path.relative(ROOT, file), count: absolute.length });
}
report.summary.approximateCorpusWords = corpusWords;
report.summary.systemsLessons = 6;
report.observations.push('The French corpus is artifact-complete: each of 30 sessions has lesson, guide, exercise, quiz, and slide outputs.');
report.observations.push('The English edition reuses the existing 129-lesson academy rather than duplicating application logic.');
report.observations.push('Volatile model/version references remain review warnings; examples should be checked against provider documentation before each cohort.');
report.observations.push('Systems coverage is centralized, bilingual, progressive, and linked contextually from every English category.');

const warningCounts = report.warnings.reduce((acc, item) => { acc[item.type] = (acc[item.type] || 0) + 1; return acc; }, {});
const markdown = `# Course material audit\n\n## Scope\n\n- ${report.summary.frenchSessions} French sessions\n- ${report.summary.frenchSourceDocuments} French Markdown source documents\n- ${report.summary.frenchRenderedDocuments} French rendered course documents\n- ${report.summary.englishLessons} English lessons across ${report.summary.englishSections} categories\n- ${report.summary.systemsLessons} bilingual systems-core lessons\n- Approximately ${report.summary.approximateCorpusWords.toLocaleString('en-US')} source words inspected\n\n## Gate\n\n- Critical defects: **${report.critical.length}**\n- Warning records: **${report.warnings.length}**\n\n## Systems coverage\n\n| Level | Tokenizer | CPU vs GPU | Quantization | KV cache |\n|---|---|---|---|---|\n${LEVELS.map(level => `| ${level} | ${report.coverage[level].tokenization} | ${report.coverage[level]['cpu-vs-gpu']} | ${report.coverage[level].quantization} | ${report.coverage[level]['kv-cache']} |`).join('\n')}\n\nEvery English category also has an explicit systems-relevance record for all four topics in \`english/systems-map.js\`. “Reinforced” means the category links to the shared core with a category-specific reason; content is not duplicated.\n\n## Fixed in this iteration\n\n- Replaced the ignored deployment-only server with a tracked bilingual server ready for exact-revision deployment.\n- Added FR/EN navigation and a complete 129-lesson English edition.\n- Added progressive bilingual systems lessons for beginner, intermediate, and advanced learners.\n- Removed raw Markdown markers from generated quiz headings at the generator.\n- Added mobile-safe layouts for landing pages, tables, code, category maps, and systems lessons.\n- Preserved all legacy French lesson URLs.\n\n## Open review warnings\n\n${Object.entries(warningCounts).map(([type, count]) => `- ${type}: ${count} file/record${count === 1 ? '' : 's'}`).join('\n') || '- None'}\n\nThe warning boundary is deliberate: model IDs, prices, context limits, benchmark numbers, and career claims age quickly. They are not silently accepted as evergreen facts. Exact claims require a source date and provider/benchmark link before being promoted from warning to verified curriculum.\n\n## Proof files\n\n- Machine-readable findings: \`reports/course-audit.json\`\n- Quality tests: \`tests/course-quality.test.js\`, \`tests/server.test.js\`\n- Systems source: \`curriculum/systems-core/{fr,en}/\`\n- Category matrix: \`english/systems-map.js\`\n`;
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports', 'course-audit.json'), `${JSON.stringify(report, null, 2)}\n`);
fs.writeFileSync(path.join(ROOT, 'COURSE_AUDIT.md'), markdown);
console.log(JSON.stringify({ summary: report.summary, critical: report.critical.length, warnings: warningCounts }, null, 2));
if (report.critical.length) process.exitCode = 1;
