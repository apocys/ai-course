const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const BASE = path.join(ROOT, 'advanced-architecture-preview');
const LOCALES = ['fr', 'en'];
const SESSIONS = ['advanced-08', 'advanced-09', 'advanced-10'];
const SUPPORTS = ['course', 'guide', 'exercises', 'quiz', 'slides'];

function read(...parts) { return fs.readFileSync(path.join(BASE, ...parts), 'utf8'); }
function strip(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
function sha(file) { return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'); }
function generatedFiles() {
  return LOCALES.flatMap(locale => SESSIONS.flatMap(session => SUPPORTS.map(support =>
    path.join(BASE, locale, session, `${support}.html`),
  ))).concat([
    path.join(BASE, 'interactive', 'attention-memory-lab.html'),
    path.join(BASE, 'manifest.json'),
  ]);
}

test('advanced architecture preview exposes the complete bilingual 3 × 5 support matrix', () => {
  const files = generatedFiles();
  assert.equal(files.length, 32);
  for (const file of files) assert.ok(fs.existsSync(file), path.relative(ROOT, file));
  for (const locale of LOCALES) for (const session of SESSIONS) for (const support of SUPPORTS) {
    const html = read(locale, session, `${support}.html`);
    assert.match(html, new RegExp(`<html\\b[^>]*lang=["']${locale}["']`, 'i'));
    assert.match(html, /data-preview-only="true"/);
    assert.match(html, new RegExp(`data-session="A${Number(session.slice(-2))}"`));
    assert.match(html, new RegExp(`data-support="${support}"`));
    assert.doesNotMatch(html, /<script[^>]+src=|<link[^>]+stylesheet=/i);
    assert.ok(strip(html).length > (support === 'slides' ? 1200 : 2200), `${locale}/${session}/${support} is thin`);
  }
});

test('A8 teaches complete Q/K/V attention rather than a heatmap label', () => {
  const en = strip(read('en', 'advanced-08', 'course.html'));
  const fr = strip(read('fr', 'advanced-08', 'course.html'));
  for (const term of ['Query', 'Key', 'Value', 'WQ', 'WK', 'WV', 'scaled dot-product', '√d_head', 'softmax', 'weighted', 'multi-head', 'causal mask']) {
    assert.match(en, new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), term);
  }
  for (const term of ['requête', 'clé', 'valeur', 'WQ', 'WK', 'WV', 'produit scalaire', '√d_head', 'softmax', 'pondérée', 'multi-têtes', 'masque causal']) {
    assert.match(fr, new RegExp(term, 'i'), term);
  }
  assert.match(en, /Maya[\s\S]*book[\s\S]*it/i);
  assert.match(fr, /Maya[\s\S]*livre[\s\S]*pronom « en »/i);
});

test('A9 follows the efficient-memory architecture chain with explicit trade-offs', () => {
  const corpus = LOCALES.map(locale => strip(read(locale, 'advanced-09', 'course.html'))).join(' ');
  for (const term of ['linear attention', 'attention linéaire', 'fixed-size', 'taille fixe', 'DeltaNet', 'delta', 'gated', 'porte', 'chunk', 'bloc', 'MLA', 'MoE', 'expert', 'AttnRes', 'résid']) {
    assert.match(corpus, new RegExp(term, 'i'), term);
  }
  assert.match(corpus, /interference|interférence/i);
  assert.match(corpus, /does not mean unlimited perfect memory|ne signifie pas une mémoire parfaite et illimitée/i);
});

test('A10 is architecture-first and keeps Kimi inside a bounded case study', () => {
  for (const locale of LOCALES) {
    const html = read(locale, 'advanced-10', 'course.html');
    const title = (html.match(/<title>([^<]+)/i) || [])[1] || '';
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '';
    assert.doesNotMatch(`${title} ${h1}`, /Kimi/i);
    assert.match(html, /data-case-study="kimi"/);
    assert.match(html, /data-evidence-state="source-reported"/);
    assert.match(strip(html), locale === 'en'
      ? /illustration, not the course spine/i
      : /illustration, pas l’axe du cours/i);
    assert.match(strip(html), locale === 'en'
      ? /official technical report or released implementation/i
      : /rapport technique officiel ou une implémentation publiée/i);
    assert.ok((html.match(/Kimi/gi) || []).length <= 8, `${locale} over-focuses Kimi`);
  }
});

test('every quick check exposes a same-page answer with reasoning', () => {
  for (const locale of LOCALES) for (const session of SESSIONS) for (const support of SUPPORTS) {
    const html = read(locale, session, `${support}.html`);
    const questions = (html.match(/data-quick-check=/g) || []).length;
    const answers = (html.match(/<details\b[^>]*class="answer"/g) || []).length;
    assert.ok(questions >= (support === 'slides' ? 2 : 3), `${locale}/${session}/${support} lacks checks`);
    assert.equal(answers, questions, `${locale}/${session}/${support} answer cardinality`);
    for (const answer of html.matchAll(/<details\b[^>]*class="answer"[^>]*>[\s\S]*?<\/details>/g)) {
      assert.ok(strip(answer[0]).length > 90, `${locale}/${session}/${support} has a shallow answer`);
    }
  }
});

test('the lab is dependency-free, bilingual, keyboard-operable, and exposes causal state changes', () => {
  const html = read('interactive', 'attention-memory-lab.html');
  assert.match(html, /<meta\s+name="viewport"/i);
  assert.doesNotMatch(html, /<script[^>]+src=|(?:src|href)=["']https?:\/\//i);
  for (const id of ['scenario', 'query', 'mask', 'memory-mode', 'run', 'scores', 'weights', 'output', 'memory-state']) {
    assert.match(html, new RegExp(`id=["']${id}["']`), id);
  }
  assert.match(html, /addEventListener\(["']click["']/);
  assert.match(html, /addEventListener\(["']change["']/);
  assert.match(html, /aria-live=["']polite["']/);
  for (const phrase of ['Run attention', 'Calculer l’attention', 'Exact records', 'Enregistrements exacts', 'Compressed state', 'État comprimé']) {
    assert.match(html, new RegExp(phrase, 'i'));
  }
});

test('source receipt preserves the supplied document boundary', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.equal(manifest.schema, 1);
  assert.equal(manifest.source.sha256, 'ca9826b272c2467307f2ac8db95cd0150b4e876503ca73351601f3021b8a6f65');
  assert.equal(manifest.source.bilingualFromChapter, 8);
  assert.deepEqual(manifest.destinations, ['A8', 'A9', 'A10']);
  assert.equal(manifest.publicationState, 'review_only');
  assert.equal(manifest.namedArchitectureEvidence, 'source_reported');
});

test('generator output is deterministic', () => {
  const before = Object.fromEntries(generatedFiles().map(file => [file, sha(file)]));
  const run = cp.spawnSync(process.execPath, [path.join(BASE, 'generate.js')], { cwd: ROOT, encoding: 'utf8' });
  assert.equal(run.status, 0, `${run.stdout}\n${run.stderr}`);
  const after = Object.fromEntries(generatedFiles().map(file => [file, sha(file)]));
  assert.deepEqual(after, before);
});
