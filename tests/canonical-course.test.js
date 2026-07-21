const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SUPPORTS = [
  'webpage/index.html',
  'doc-prof/guide.html',
  'exercises/exercises.html',
  'quiz/quiz.html',
  'slides/slides.html',
];
const SOURCE_FILES = [
  'doc-prof/guide.md',
  'exercises/exercises.md',
  'quiz/quiz.md',
  'slides/slides.md',
  'slides/.slides.marp.md',
];
const SYSTEM_SUPPORTS = ['course.html', 'guide.html', 'exercises.html', 'quiz.html', 'slides.html'];

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function sessionPaths(root) {
  return LEVELS.flatMap(level => Array.from({ length: 10 }, (_, index) => {
    const session = `session-${String(index + 1).padStart(2, '0')}`;
    return SUPPORTS.map(support => `${root}/${level}/${session}/${support}`);
  })).flat();
}

function extractBodyText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|amp|lt|gt|quot|#\d+);/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

test('canonical English mirrors 30 French sessions with five supports and translated sources', () => {
  const routes = sessionPaths('canonical/en');
  assert.equal(routes.length, 150);
  for (const relativePath of routes) {
    assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} is missing`);
    const html = read(relativePath);
    assert.match(html, /<html\b[^>]*\blang=["']en["']/i, `${relativePath} is not lang=en`);
    assert.match(html, /hreflang=["']fr["']/i, `${relativePath} lacks a reciprocal French link`);
    assert.doesNotMatch(extractBodyText(html), /\b(?:Retour au programme|Guide du professeur|Exercices corrigés|Vérification rapide|Débutant|Intermédiaire|Avancé)\b/i, `${relativePath} retains a French UI/body marker`);
  }

  for (const level of LEVELS) {
    for (let index = 1; index <= 10; index += 1) {
      const session = `session-${String(index).padStart(2, '0')}`;
      for (const source of SOURCE_FILES) {
        const relativePath = `canonical/en/${level}/${session}/${source}`;
        assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} is missing`);
        assert.ok(read(relativePath).trim().length > 100, `${relativePath} is implausibly short`);
      }
    }
  }
});

test('canonical locale indexes expose identical 3 × 10 × 5 course structure and reciprocal links', () => {
  for (const locale of ['fr', 'en']) {
    const html = read(`canonical/${locale}/index.html`);
    assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${locale}["']`, 'i'));
    assert.match(html, new RegExp(`hreflang=["']${locale === 'fr' ? 'en' : 'fr'}["']`, 'i'));
    assert.equal((html.match(/class="session"/g) || []).length, 30, `${locale} session count`);
    assert.equal((html.match(/class="support-link/g) || []).length, 150, `${locale} support count`);
  }
});

test('exactly three systems sessions per locale expose all five supports and answer disclosures', () => {
  for (const locale of ['fr', 'en']) {
    const root = path.join(ROOT, 'systems', locale);
    const sessions = fs.readdirSync(root, { withFileTypes: true })
      .filter(entry => entry.isDirectory() && /^session-\d{2}$/.test(entry.name))
      .map(entry => entry.name)
      .sort();
    assert.deepEqual(sessions, ['session-01', 'session-02', 'session-03']);
    for (const session of sessions) {
      for (const support of SYSTEM_SUPPORTS) {
        const relativePath = `systems/${locale}/${session}/${support}`;
        assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} is missing`);
        const html = read(relativePath);
        assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${locale}["']`, 'i'));
        if (support === 'course.html' || support === 'quiz.html') {
          const questions = (html.match(/data-question\b/g) || []).length;
          const answers = (html.match(/<details\b[^>]*class="answer"/g) || []).length;
          assert.ok(questions > 0, `${relativePath} has no questions`);
          assert.equal(answers, questions, `${relativePath} question/answer cardinality`);
        }
      }
    }
  }
});

test('four dependency-free systems interactives expose assumptions, formulas, and caveats', () => {
  const expected = ['tokenizer', 'cpu-gpu', 'quantization', 'kv-cache'];
  const directory = path.join(ROOT, 'interactives');
  const files = fs.readdirSync(directory).filter(name => name.endsWith('.html')).sort();
  assert.deepEqual(files, expected.map(name => `${name}.html`).sort());
  for (const name of expected) {
    const html = read(`interactives/${name}.html`);
    assert.match(html, /<meta\s+name="viewport"/i);
    assert.match(html, /<script>/i);
    assert.doesNotMatch(html, /<script[^>]+src=/i);
    assert.doesNotMatch(html, /(?:src|href)=["']https?:\/\//i);
    assert.match(html, /(?:Assumptions|Hypothèses)/i);
    assert.match(html, /(?:Formula|Formule)/i);
    assert.match(html, /(?:approx|estimate|estimation|caveat|limite)/i);
    assert.match(html, /(?:input|button|select|textarea)\b/i);
  }
});

test('immutable French course bytes match the approved baseline manifest', () => {
  const baseline = fs.readFileSync(path.join(ROOT, 'tests/fixtures/french-baseline.sha256'), 'utf8').trim().split('\n');
  assert.equal(baseline.length, 300);
  for (const line of baseline) {
    const match = line.match(/^([a-f0-9]{64})\s+(.+)$/);
    assert.ok(match, `invalid baseline row: ${line}`);
    const [, expected, relativePath] = match;
    const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relativePath))).digest('hex');
    assert.equal(actual, expected, relativePath);
  }
});
