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

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

function recursiveFiles(directory, prefix = '') {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    return entry.isDirectory()
      ? recursiveFiles(path.join(directory, entry.name), relative)
      : [relative];
  });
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
  const baselineBytes = fs.readFileSync(path.join(ROOT, 'tests/fixtures/pre-expansion-baseline.sha256'));
  assert.equal(sha256(baselineBytes), '2c61c3d0ad5b89f0c8128a7d63ef4e64e784f8a5376e713ded49b80888f8b213', 'baseline authority changed');
  const baseline = baselineBytes.toString('utf8').trim().split('\n');
  assert.equal(baseline.length, 634);
  const protectedPaths = [];
  for (const row of baseline) {
    const match = row.match(/^([a-f0-9]{64})  (.+)$/);
    assert.ok(match, `invalid baseline row: ${row}`);
    protectedPaths.push(match[2]);
    const actual = sha256(fs.readFileSync(path.join(ROOT, match[2])));
    assert.equal(actual, match[1], `protected existing artifact changed: ${match[2]}`);
  }
  assert.equal(new Set(protectedPaths).size, 634, 'baseline contains duplicate paths');

  const expectedSessionRoots = [];
  for (const locale of ['fr', 'en']) {
    for (const [level, numbers] of Object.entries(EXPANSION)) {
      for (const number of numbers) {
        const root = routeRoot(locale, level, number);
        expectedSessionRoots.push(root);
        const actualFiles = recursiveFiles(path.join(ROOT, root)).sort();
        assert.deepEqual(actualFiles, [...SUPPORTS, ...SOURCES].sort(), `${root} exact artifact inventory`);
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
        const quizQuestions = (quiz.match(/class="card quiz-question"/g) || []).length;
        const quizAnswers = (quiz.match(/<details class="answer">/g) || []).length;
        const explanations = (quiz.match(/class="explanation"/g) || []).length;
        assert.equal(quizQuestions, 8, `${root} exact quiz depth`);
        assert.equal(quizAnswers, quizQuestions, `${root} quiz answers`);
        assert.equal(explanations, quizQuestions, `${root} quiz explanations`);
        const slides = read(`${root}/slides/slides.html`);
        assert.ok((slides.match(/<section/g) || []).length >= 18, `${root} slide depth`);
      }
    }
  }
  const actualSessionRoots = [];
  for (const locale of ['fr', 'en']) for (const level of Object.keys(EXPANSION)) {
    const prefix = locale === 'fr' ? level : `canonical/en/${level}`;
    for (const entry of fs.readdirSync(path.join(ROOT, prefix), { withFileTypes: true })) {
      const match = entry.isDirectory() && entry.name.match(/^session-(\d+)$/);
      if (match && Number(match[1]) > 10) actualSessionRoots.push(`${prefix}/${entry.name}`);
    }
  }
  assert.deepEqual(actualSessionRoots.sort(), expectedSessionRoots.sort(), 'exact expansion-session inventory');
  assert.equal(actualSessionRoots.length, 26, '13 sessions must exist in both locales');
});

test('locale indexes expose 43 unique sessions and 215 unique support links without replacing old cards', () => {
  for (const locale of ['fr', 'en']) {
    const index = read(`canonical/${locale}/index.html`);
    const sessionCards = index.match(/class="session"/g) || [];
    const supportHrefs = [...index.matchAll(/class="support-link[^"]*" href="([^"]+)"/g)].map(match => match[1]);
    const courseHrefs = supportHrefs.filter(href => href.endsWith('/webpage/index.html'));
    assert.equal(sessionCards.length, 43, `${locale} session cards`);
    assert.equal(supportHrefs.length, 215, `${locale} support links`);
    assert.equal(new Set(supportHrefs).size, 215, `${locale} unique support links`);
    assert.equal(courseHrefs.length, 43, `${locale} course links`);
    assert.equal(new Set(courseHrefs).size, 43, `${locale} unique session routes`);
    assert.equal(courseHrefs.filter(href => href.includes('/beginner/')).length, 11, `${locale} beginner distribution`);
    assert.equal(courseHrefs.filter(href => href.includes('/intermediate/')).length, 11, `${locale} intermediate distribution`);
    assert.equal(courseHrefs.filter(href => href.includes('/advanced/')).length, 21, `${locale} advanced distribution`);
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
    const visible = stripScriptsAndStyles(page);
    assert.match(visible, /Maya/);
    assert.match(visible, /q=\[2,1\]|q\s*=\s*\[2,\s*1\]/i);
    assert.match(visible, /raw scores?:?\s*3 and 2|scores bruts\s*:?\s*3 et 2/i);
    assert.match(visible, /√4=2/);
    assert.match(visible, /1[.,]5[\s\S]*1/);
    assert.match(visible, /0[.,]62[\s\S]*0[.,]38/);
  }
});

test('supplied Chapters 8–16 map one-to-one to Advanced 13–21 with evidence labels', () => {
  const actualChapterDestinations = new Map();
  for (let session = 11; session <= 21; session += 1) {
    const page = read(`${routeRoot('fr', 'advanced', session)}/webpage/index.html`);
    const match = page.match(/data-source-chapter=["'](\d+)["']/);
    if (match) {
      assert.ok(!actualChapterDestinations.has(Number(match[1])), `chapter ${match[1]} has duplicate ownership`);
      actualChapterDestinations.set(Number(match[1]), session);
    }
  }
  assert.deepEqual([...actualChapterDestinations], [[8,13],[9,14],[10,15],[11,16],[12,17],[13,18],[14,19],[15,20],[16,21]]);
  for (const [session, chapter] of ARCHITECTURE_CHAPTERS) {
    for (const locale of ['fr', 'en']) {
      const page = read(`${routeRoot(locale, 'advanced', session)}/webpage/index.html`);
      assert.match(page, new RegExp(`data-source-chapter=["']${chapter}["']`));
      assert.match(page, /established|établi/i);
      if (chapter >= 12) assert.match(page, /source-reported|rapportés? par la source/i);
    }
  }
});

test('eight new bilingual causal labs are dependency-free and expose visible state changes', () => {
  const actualLabs = fs.readdirSync(path.join(ROOT, 'interactives/curriculum')).filter(name => name.endsWith('.html')).sort();
  assert.deepEqual(actualLabs, LABS.map(name => `${name}.html`).sort(), 'exact curriculum-lab inventory');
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
