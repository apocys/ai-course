const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const SESSION = 'intermediate/session-04';

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function support(locale, relativePath) {
  return read(locale === 'fr' ? `${SESSION}/${relativePath}` : `canonical/en/${SESSION}/${relativePath}`);
}

function assertConcepts(text, label) {
  for (const concept of [
    /multi[- ]query/i,
    /HyDE|Hypothetical Document Embeddings/i,
    /rerank/i,
    /cross[- ]encoder/i,
    /evidence gate|porte de preuve/i,
  ]) assert.match(text, concept, `${label} lacks ${concept}`);
}

function bodyText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|amp|lt|gt|quot|#\d+);/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

test('French and English Session 4 teach the same robust-RAG intervention ladder', () => {
  for (const locale of ['fr', 'en']) {
    for (const relativePath of ['slides/slides.md', 'doc-prof/guide.md']) {
      const text = support(locale, relativePath);
      assertConcepts(text, `${locale}/${relativePath}`);
      assert.match(text, /latenc|latency/i, `${locale}/${relativePath} lacks latency boundary`);
      assert.match(text, /co[uû]t|cost/i, `${locale}/${relativePath} lacks cost boundary`);
      assert.match(text, /vie privée|confidential|privacy/i, `${locale}/${relativePath} lacks privacy boundary`);
      assert.match(text, /jeu de test|evaluation set/i, `${locale}/${relativePath} lacks evaluation-set boundary`);
    }
  }
  const enTerminology = [
    support('en', 'slides/slides.md'),
    support('en', 'doc-prof/guide.md'),
    support('en', 'exercises/exercises.md'),
    support('en', 'quiz/quiz.md'),
  ].join('\n');
  assert.doesNotMatch(
    enTerminology,
    /Generation Augmented by (?:Recovery|Retrieval)|\brecovery\b|\brecovered\b/i,
    'English RAG terminology must use retrieval/retrieved, not machine-translated recovery terms',
  );
});

test('the bilingual robust-RAG cascade is interactive, dependency-free, and caveated', () => {
  for (const locale of ['fr', 'en']) {
    const relativePath = locale === 'fr'
      ? `${SESSION}/webpage/index.html`
      : `canonical/en/${SESSION}/webpage/index.html`;
    const html = read(relativePath);
    assert.match(html, /data-tab="robust"/);
    assert.match(html, /id="tab-robust"/);
    assert.match(html, /id="robustQuery"/);
    assert.match(html, /id="robustRun"/);
    assert.match(html, /data-stage="(?:rewrite|retrieve|rerank|gate)"/);
    assertConcepts(html, relativePath);
    assert.match(html, /latenc|latency/i);
    assert.match(html, /co[uû]t|cost/i);
    assert.match(html, /confidential|privacy|vie privée/i);
    assert.doesNotMatch(html, /<script[^>]+src=/i);
    for (const script of [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1])) {
      assert.doesNotThrow(() => new vm.Script(script), `${relativePath} contains invalid JavaScript`);
    }
  }
});

test('exercise and quiz distinguish retrieval improvement from unsupported self-correction', () => {
  for (const locale of ['fr', 'en']) {
    const exercises = support(locale, 'exercises/exercises.md');
    const quiz = support(locale, 'quiz/quiz.md');
    assert.match(exercises, /vanilla RAG|RAG vanilla/i);
    assert.match(exercises, /multi[- ]query/i);
    assert.match(exercises, /rerank/i);
    assert.match(exercises, /jeu de test|evaluation set/i);
    assert.match(quiz, /Q11\./);
    assert.match(quiz, /auto[- ]correction|self[- ]correction/i);
    assert.match(quiz, /preuve externe|external evidence/i);
  }
});

test('generated bilingual supports stay synchronized with the edited sources', () => {
  for (const locale of ['', 'canonical/en/']) {
    const base = `${locale}intermediate/session-04`;
    const slidesHtml = read(`${base}/slides/slides.html`);
    const guideHtml = read(`${base}/doc-prof/guide.html`);
    const exercisesHtml = read(`${base}/exercises/exercises.html`);
    const quizHtml = read(`${base}/quiz/quiz.html`);

    assert.equal((slidesHtml.match(/<section\b/g) || []).length, 35, `${locale || 'fr/'} slide count`);
    assert.match(slidesHtml, locale ? /From vanilla RAG to robust RAG/ : /Du RAG vanilla au RAG robuste/);
    assert.match(guideHtml, /multi-query/i);
    assert.match(exercisesHtml, /HyDE/);
    assert.match(quizHtml, /data-q="11" data-answer="B"/);
    assert.equal((quizHtml.match(/class="quiz-question"/g) || []).length, 11);
  }

  const generatedPairs = [
    ['canonical/en/intermediate/session-04/doc-prof/guide.md', 'canonical/en/intermediate/session-04/doc-prof/guide.html', /closed-book exam vs open-book exam/i],
    ['canonical/en/intermediate/session-04/exercises/exercises.md', 'canonical/en/intermediate/session-04/exercises/exercises.html', /Part 5 — Prompt framing/i],
    ['canonical/en/intermediate/session-04/quiz/quiz.md', 'canonical/en/intermediate/session-04/quiz/quiz.html', /self-correction/i],
    ['canonical/en/intermediate/session-04/slides/slides.md', 'canonical/en/intermediate/session-04/slides/slides.html', /Vector search returns almost anything/i],
  ];
  for (const [sourcePath, htmlPath, marker] of generatedPairs) {
    assert.match(read(sourcePath), marker, `${sourcePath} missing source marker`);
    assert.match(bodyText(read(htmlPath)), marker, `${htmlPath} is stale against ${sourcePath}`);
  }
});

test('English Session 4 rejects reviewed machine-translation defects and French UI presets', () => {
  const englishSurfaces = [
    'canonical/en/intermediate/session-04/doc-prof/guide.md',
    'canonical/en/intermediate/session-04/doc-prof/guide.html',
    'canonical/en/intermediate/session-04/slides/slides.md',
    'canonical/en/intermediate/session-04/slides/slides.html',
    'canonical/en/intermediate/session-04/exercises/exercises.md',
    'canonical/en/intermediate/session-04/exercises/exercises.html',
    'canonical/en/intermediate/session-04/quiz/quiz.md',
    'canonical/en/intermediate/session-04/quiz/quiz.html',
    'canonical/en/intermediate/session-04/webpage/index.html',
  ];
  const badPatterns = [
    /PREDICTE/i,
    /For what \?/i,
    /lossyly|exam\.The|dissertation exam/i,
    /index finger/i,
    /Fixed commented/i,
    /Vectorial/i,
    /Showing the color/i,
    /has never been taken/i,
    /\bRECOVERED\b/i,
    /Combien de jours|Quel est le plafond|Que corrige|Quelle est la politique/i,
    /He doesn.t know|he.s inventing|WHY can.t he know|he responds with|authorizes him|\bHAS\b|©/,
    /INGESTION \(hors ligne|REQUÊTE \(en ligne|Découpage en chunks|Index vectoriel|Génération/i,
    /absent from the index\s*\.|model elegantly rejects|Before\s*<\/em>\s*;|because\./i,
    /up to 3 days of teleworking|condition so that|According to <b>[^<]+\([^)]*\)<\/b> :|Source :|Anchored in chunks/i,
    /less discriminating in research|seen in progress|cut out on (?:the )?structure/i,
  ];
  for (const relativePath of englishSurfaces) {
    const text = read(relativePath);
    for (const pattern of badPatterns) assert.doesNotMatch(text, pattern, `${relativePath} retains ${pattern}`);
  }

  const page = read('canonical/en/intermediate/session-04/webpage/index.html');
  const presetValues = [...page.matchAll(/<button class="preset" data-q="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(presetValues, [
    'How many days of telework per week?',
    'What is the reimbursement ceiling for a hotel abroad?',
    'What does version 12.3 fix?',
    'How many days of paternity leave?',
    'What is the pricing policy for NGOs?',
  ]);
  for (const value of presetValues) assert.doesNotMatch(value, /[àâçéèêëîïôùûüÿœ]|\b(?:Combien|Quel|Quelle|télétravail|étranger|corrige|congé)\b/i);
});

test('English robust-RAG page declares one complete cascade and no duplicates', () => {
  const page = read('canonical/en/intermediate/session-04/webpage/index.html');
  assert.equal((page.match(/data-tab="robust"/g) || []).length, 1);
  assert.equal((page.match(/id="tab-robust"/g) || []).length, 1);
  assert.equal((page.match(/id="robustQuery"/g) || []).length, 1);
  assert.equal((page.match(/id="robustRun"/g) || []).length, 1);
  assert.deepEqual([...page.matchAll(/<div class="robust-stage" data-stage="([^"]+)"/g)].map(match => match[1]), [
    'rewrite', 'retrieve', 'rerank', 'gate',
  ]);
  assert.match(page, /Multi-query, HyDE, and reranking add latency and cost/i);
  assert.match(page, /annotated evaluation set/i);
});

test('HyDE demonstration exposes the invented probe, rank delta, and source correction in both locales', () => {
  const cases = [
    {
      page: read('intermediate/session-04/webpage/index.html'),
      invented: /six mois/i,
      truth: /trois mois|3 mois/i,
      ranks: [/rang 11/i, /rang 5/i, /rang 2/i],
      warning: /peut être faux|volontairement non vérifiée/i,
    },
    {
      page: read('canonical/en/intermediate/session-04/webpage/index.html'),
      invented: /six months/i,
      truth: /three months|3 months/i,
      ranks: [/rank 11/i, /rank 5/i, /rank 2/i],
      warning: /may be wrong|intentionally unverified/i,
    },
  ];

  for (const { page, invented, truth, ranks, warning } of cases) {
    assert.match(page, /data-comparison="raw-multi-hyde"/i);
    assert.match(page, invented, 'HyDE probe must contain a concrete invented answer');
    assert.match(page, truth, 'evidence gate must replace the probe with source truth');
    assert.match(page, warning, 'invented HyDE text must be visibly marked untrusted');
    for (const rank of ranks) assert.match(page, rank, `missing retrieval comparison ${rank}`);
  }
});

test('French and English teaching notes distinguish corrective, adaptive, and self-RAG', () => {
  for (const locale of ['fr', 'en']) {
    const material = [
      support(locale, 'slides/slides.md'),
      support(locale, 'doc-prof/guide.md'),
    ].join('\n');
    for (const concept of [/Corrective RAG/i, /Adaptive RAG/i, /Self-RAG/i]) {
      assert.match(material, concept, `${locale} teaching notes lack ${concept}`);
    }
    assert.match(material, /signal de routage|routing signal/i);
    assert.match(material, /preuve externe|external evidence/i);
  }
});

test('Session 4 no longer promises a nonexistent RAG-focused Session 5', () => {
  for (const locale of ['fr', 'en']) {
    for (const relativePath of ['slides/slides.md', 'doc-prof/guide.md', 'quiz/quiz.md']) {
      const text = support(locale, relativePath);
      assert.doesNotMatch(text, /session (?:suivante|5)[^\n]*(?:rerank|évalu|evaluat|improv).*RAG/i);
    }
    assert.match(support(locale, 'slides/slides.md'), /Session 5[^\n]*(?:outils|tools)/i);
  }
});
