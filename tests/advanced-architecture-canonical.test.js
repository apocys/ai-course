const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const sessions = ['08', '09', '10'];
const supports = {
  course: 'webpage/index.html',
  guide: 'doc-prof/guide.html',
  exercises: 'exercises/exercises.html',
  quiz: 'quiz/quiz.html',
  slides: 'slides/slides.html',
};
const sources = ['doc-prof/guide.md', 'exercises/exercises.md', 'quiz/quiz.md', 'slides/slides.md', 'slides/.slides.marp.md'];
const roots = { fr: '', en: 'canonical/en/' };
const read = relative => fs.readFileSync(path.join(ROOT, relative), 'utf8');
const sha = relative => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relative))).digest('hex');

function canonicalPath(locale, session, suffix) {
  return `${roots[locale]}advanced/session-${session}/${suffix}`;
}

test('A8-A10 are canonical bilingual sessions with complete supports and source parity', () => {
  const required = {
    '08': [/Query|requête/i, /softmax/i, /causal/i, /multi-head|multi-tête/i],
    '09': [/state|état/i, /gate|porte|gating/i, /MoE|expert/i, /memory|mémoire/i],
    '10': [/architecture/i, /evidence|preuve/i, /source-reported|source.{0,40}fourni|document pédagogique fourni|supplied educational document|curriculum source packet/i],
  };
  for (const locale of ['fr', 'en']) for (const session of sessions) {
    for (const [support, suffix] of Object.entries(supports)) {
      const relative = canonicalPath(locale, session, suffix);
      const html = read(relative);
      assert.match(html, new RegExp(`<html lang="${locale}"`), relative);
      assert.match(html, /data-canonical-course="true"/, relative);
      assert.doesNotMatch(html, /data-preview-only|not yet canonical|pas encore canonique/i, relative);
      assert.match(html, new RegExp(`data-support="${support}"`), relative);
      assert.match(html, /<meta name="viewport"/, relative);
      const questions = (html.match(/data-quick-check=/g) || []).length;
      const answers = (html.match(/class="answer"/g) || []).length;
      assert.ok(questions >= 2, `${relative}: missing quick checks`);
      assert.equal(answers, questions, `${relative}: question/answer mismatch`);
      for (const term of required[session]) assert.match(html, term, `${relative}: missing ${term}`);
    }
    for (const suffix of sources) {
      const relative = canonicalPath(locale, session, suffix);
      const markdown = read(relative);
      assert.ok(markdown.length > 2500, `${relative}: thin source`);
      assert.match(markdown, /^## /m, relative);
      for (const term of required[session]) assert.match(markdown, term, `${relative}: source missing ${term}`);
    }
  }
});

test('Kimi remains a bounded source-reported illustration in A10 only', () => {
  for (const locale of ['fr', 'en']) for (const session of sessions) {
    const corpus = Object.values(supports).map(suffix => read(canonicalPath(locale, session, suffix))).join('\n');
    if (session === '10') {
      assert.match(corpus, /Kimi K3-style|de type Kimi K3/i);
      assert.match(corpus, /source-reported|source[^<]{0,40}fourni|document pédagogique fourni|supplied source/i);
    } else {
      assert.doesNotMatch(corpus, /Kimi/i);
    }
  }
});

test('canonical architecture promotion is byte-idempotent and the lab is routed locally', () => {
  const paths = [];
  for (const locale of ['fr', 'en']) for (const session of sessions) {
    paths.push(...Object.values(supports).map(suffix => canonicalPath(locale, session, suffix)));
    paths.push(...sources.map(suffix => canonicalPath(locale, session, suffix)));
  }
  paths.push('interactives/attention-memory-lab.html');
  const before = new Map(paths.map(relative => [relative, sha(relative)]));
  const result = spawnSync(process.execPath, ['scripts/promote-advanced-architecture.js'], { cwd: ROOT, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  for (const relative of paths) assert.equal(sha(relative), before.get(relative), `${relative}: promotion drift`);
  const lab = read('interactives/attention-memory-lab.html');
  assert.doesNotMatch(lab, /<script[^>]+src=/i);
  assert.match(lab, /Formula|Formule/i);
  assert.match(lab, /Approximation|approximation|toy arithmetic/i);
  for (const locale of ['fr', 'en']) {
    const course = read(canonicalPath(locale, '08', supports.course));
    assert.match(course, /href="\/interactives\/attention-memory-lab\.html"/);
  }
});
