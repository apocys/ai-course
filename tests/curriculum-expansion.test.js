const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const SUPPORTS = [
  'webpage/index.html',
  'doc-prof/guide.html',
  'exercises/exercises.html',
  'quiz/quiz.html',
  'slides/slides.html',
];
const SOURCES = [
  'doc-prof/guide.md',
  'exercises/exercises.md',
  'quiz/quiz.md',
  'slides/slides.md',
  'slides/.slides.marp.md',
];
const EXPANSION = {
  beginner: [11],
  intermediate: [11],
  advanced: Array.from({ length: 11 }, (_, index) => index + 11),
};
const ARCHITECTURE_CHAPTERS = new Map([
  [13, 8], [14, 9], [15, 10], [16, 11], [17, 12],
  [18, 13], [19, 14], [20, 15], [21, 16],
]);
const LABS = [
  'training-step', 'pretraining-pipeline', 'optimizer-checkpoint', 'qkv-attention',
  'linear-delta-memory', 'chunk-gate-memory', 'cache-mla-comparison', 'moe-attnres',
];

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function routeRoot(locale, level, number) {
  const prefix = locale === 'fr' ? '' : 'canonical/en/';
  return `${prefix}${level}/session-${String(number).padStart(2, '0')}`;
}

function stripScriptsAndStyles(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

test('expansion adds exactly 13 complete bilingual sessions without touching existing session bytes', () => {
  const baseline = read('tests/fixtures/pre-expansion-baseline.sha256').trim().split('\n');
  assert.equal(baseline.length, 634);
  for (const row of baseline) {
    const match = row.match(/^([a-f0-9]{64})  (.+)$/);
    assert.ok(match, `invalid baseline row: ${row}`);
    const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, match[2]))).digest('hex');
    assert.equal(actual, match[1], `protected existing artifact changed: ${match[2]}`);
  }

  let sessionCount = 0;
  for (const locale of ['fr', 'en']) {
    for (const [level, numbers] of Object.entries(EXPANSION)) {
      for (const number of numbers) {
        sessionCount += 1;
        const root = routeRoot(locale, level, number);
        for (const support of SUPPORTS) {
          const relativePath = `${root}/${support}`;
          assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} missing`);
          const html = read(relativePath);
          assert.match(html, new RegExp(`<html\\b[^>]*lang=["']${locale}(?:-[A-Z]+)?["']`, 'i'), `${relativePath} language`);
          assert.match(html, new RegExp(`hreflang=["']${locale === 'fr' ? 'en' : 'fr'}["']`, 'i'), `${relativePath} reciprocal locale`);
          assert.ok(stripScriptsAndStyles(html).length > 1000, `${relativePath} is implausibly shallow`);
        }
        for (const source of SOURCES) {
          const relativePath = `${root}/${source}`;
          assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} missing`);
          assert.ok(read(relativePath).length > 500, `${relativePath} source is implausibly shallow`);
        }
        const page = read(`${root}/webpage/index.html`);
        const questions = (page.match(/data-question/g) || []).length;
        const answers = (page.match(/<details[^>]*class=["'][^"']*answer/gi) || []).length;
        assert.ok(questions >= 3, `${root} needs at least three quick checks`);
        assert.equal(answers, questions, `${root} quick-check answers`);
        const quiz = read(`${root}/quiz/quiz.html`);
        assert.ok((quiz.match(/data-answer=/g) || []).length >= 6, `${root} quiz depth`);
        const slides = read(`${root}/slides/slides.html`);
        assert.ok((slides.match(/<section/g) || []).length >= 18, `${root} slide depth`);
      }
    }
  }
  assert.equal(sessionCount, 26, '13 sessions must exist in both locales');
});

test('locale indexes expose 43 sessions and 215 support links without replacing old cards', () => {
  for (const locale of ['fr', 'en']) {
    const index = read(`canonical/${locale}/index.html`);
    assert.equal((index.match(/class="session"/g) || []).length, 43, `${locale} session cards`);
    assert.equal((index.match(/class="support-link/g) || []).length, 215, `${locale} support links`);
    assert.match(index, /session-21\/webpage\/index\.html/);
  }
});

test('pre-training progression is distinct at beginner, intermediate, and advanced depth', () => {
  for (const locale of ['fr', 'en']) {
    const beginner = stripScriptsAndStyles(read(`${routeRoot(locale, 'beginner', 11)}/webpage/index.html`));
    const intermediate = stripScriptsAndStyles(read(`${routeRoot(locale, 'intermediate', 11)}/webpage/index.html`));
    const advanced = stripScriptsAndStyles(read(`${routeRoot(locale, 'advanced', 11)}/webpage/index.html`));
    assert.match(beginner, locale === 'fr' ? /exemple[\s\S]*prédiction[\s\S]*erreur[\s\S]*paramètre/i : /example[\s\S]*prediction[\s\S]*error[\s\S]*parameter/i);
    assert.match(intermediate, locale === 'fr' ? /filtrage[\s\S]*tokenisation[\s\S]*lot[\s\S]*perte/i : /filtering[\s\S]*tokenization[\s\S]*batch[\s\S]*loss/i);
    assert.match(advanced, /cross[- ]entropy|entropie croisée/i);
    assert.match(advanced, /backpropagation|rétropropagation/i);
    assert.match(advanced, /optimizer|optimiseur/i);
    assert.match(advanced, /checkpoint|point de contrôle/i);
    assert.notEqual(beginner, intermediate);
    assert.notEqual(intermediate, advanced);
  }
});

test('advanced Q/K/V session contains the complete numerical causal-attention mechanism', () => {
  for (const locale of ['fr', 'en']) {
    const page = read(`${routeRoot(locale, 'advanced', 12)}/webpage/index.html`);
    for (const marker of [
      /query|requête/i, /key|clé/i, /value|valeur/i, /W_Q/, /W_K/, /W_V/,
      /sqrt|√/, /softmax/i, /weighted|pondéré/i, /multi-head|multi-tête/i,
      /concaten|concatén/i, /output projection|projection de sortie/i, /causal|causal/i,
    ]) assert.match(page, marker);
    assert.match(page, /Maya/);
    assert.match(page, /2\s*[×x*]\s*4|2\s*\*\s*4|0\.5|0,5/, 'must include a numerical trace');
  }
});

test('supplied Chapters 8–16 map one-to-one to Advanced 13–21 with evidence labels', () => {
  const seen = new Set();
  for (const [session, chapter] of ARCHITECTURE_CHAPTERS) {
    for (const locale of ['fr', 'en']) {
      const page = read(`${routeRoot(locale, 'advanced', session)}/webpage/index.html`);
      assert.match(page, new RegExp(`data-source-chapter=["']${chapter}["']`));
      assert.match(page, /established|établi/i);
      if (chapter >= 12) assert.match(page, /source-reported|rapportés? par la source/i);
    }
    seen.add(chapter);
  }
  assert.deepEqual([...seen], [8, 9, 10, 11, 12, 13, 14, 15, 16]);
});

test('eight new bilingual causal labs are dependency-free and expose visible state changes', () => {
  for (const name of LABS) {
    const relativePath = `interactives/curriculum/${name}.html`;
    assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} missing`);
    const html = read(relativePath);
    assert.match(html, /<meta\s+name="viewport"/i);
    assert.doesNotMatch(html, /<script[^>]+src=/i);
    assert.doesNotMatch(html, /(?:src|href)=["']https?:\/\//i);
    assert.match(html, /lang-switch|locale/i);
    assert.match(html, /Assumptions|Hypothèses/i);
    assert.match(html, /Formula|Formule/i);
    assert.match(html, /Caveat|Limite/i);
    assert.match(html, /input|button|select/i);
    assert.match(html, /addEventListener/);
    assert.match(html, /aria-live/);
  }
});
