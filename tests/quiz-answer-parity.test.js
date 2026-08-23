const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

// build-quiz.js runs a full build (and WRITES quiz.html files) at top level,
// so lift the pure answer-key parser out of the source instead of importing it.
function loadExtractAnswerKey() {
  const src = fs.readFileSync(path.join(ROOT, 'build-quiz.js'), 'utf8');
  const start = src.indexOf('function extractAnswerKey');
  const end = src.indexOf('/* ─── Markdown → interactive quiz HTML');
  assert.ok(start !== -1 && end > start, 'extractAnswerKey not found in build-quiz.js');
  // eslint-disable-next-line no-new-func
  return new Function(`${src.slice(start, end)}; return extractAnswerKey;`)();
}

const extractAnswerKey = loadExtractAnswerKey();

/* --- Regression: answer-parity defects found 2026-08-23 (adversarial review)
   Every case below returned a MISSING or WRONG answer before the fix, which
   reaches learners as an unanswerable or incorrectly-marked question. --- */

test('parses English "Answer: B." keys (EN course edition)', () => {
  const md = [
    '### Q1 — Stopping the agentic loop',
    '- A. wrong',
    '- B. right',
    '',
    '**Answer: B.** Because the contract is controlled by stop_reason.',
  ].join('\n');

  assert.equal(extractAnswerKey(md).get(1), 'B');
});

test('does not read a capital letter in question prose as the answer', () => {
  // "**9. An AI obtains...**" previously matched as "Q9 = A" and overwrote the
  // real key further down the file.
  const md = [
    '**9. An AI obtains 99.9% success on training but 60% on new examples?**',
    '',
    '- A) Underfitting',
    '- B) Overfitting',
    '',
    '**9. B** — The gap between training and test score is overfitting.',
  ].join('\n');

  assert.equal(extractAnswerKey(md).get(9), 'B');
});

test('maps grid answers by header label, not cell position', () => {
  // A leading label cell used to shift every answer onto the wrong question.
  const md = [
    '| Q1 | Q2 | Q3 |',
    '|----|----|----|',
    '| A  | B  | C  |',
  ].join('\n');
  const answers = extractAnswerKey(md);

  assert.equal(answers.get(1), 'A');
  assert.equal(answers.get(2), 'B');
  assert.equal(answers.get(3), 'C');
});

test('reads a grid that does not start at Q1', () => {
  const md = [
    '| Q5 | Q6 | Q7 |',
    '|----|----|----|',
    '| A  | B  | C  |',
  ].join('\n');
  const answers = extractAnswerKey(md);

  assert.equal(answers.get(5), 'A');
  assert.equal(answers.get(6), 'B');
  assert.equal(answers.get(7), 'C');
});

test('reads answers carried on the heading line', () => {
  const md = [
    '### Question 10 → **B**',
    'The three golden rules of the final project.',
    '',
    '### Q1 — Answer: C',
    'Reformulating an email is a transformation of text.',
  ].join('\n');
  const answers = extractAnswerKey(md);

  assert.equal(answers.get(10), 'B');
  assert.equal(answers.get(1), 'C');
});

test('reads multi-answer keys and keys glued to the previous paragraph', () => {
  const md = [
    '**6 — A.** Working memory is ephemeral.**7 — A, B and C.** The canonical trio.',
  ].join('\n');
  const answers = extractAnswerKey(md);

  assert.equal(answers.get(6), 'A');
  assert.equal(answers.get(7), 'A');
});

test('recognises h2 question headings instead of exposing the answer key', () => {
  // An h2-only quiz produced zero question blocks and fell back to rendering
  // the raw markdown, showing the correct answer before the learner responded.
  const md = [
    '## Question 1 — Pick one',
    '- A) Wrong',
    '- B) Right',
    '',
    '**Réponse : B.**',
  ].join('\n');

  assert.equal(extractAnswerKey(md).get(1), 'B');
});

test('every question in every shipped quiz resolves to an answer', () => {
  const files = execSync(
    `find ${ROOT} -name "quiz.md" -not -path "*/node_modules/*"`,
  ).toString().trim().split('\n').filter(Boolean);

  const gaps = [];
  for (const file of files) {
    const md = fs.readFileSync(file, 'utf8');
    const questions = new Set();
    for (const line of md.split('\n')) {
      const h = line.match(/^###?\s+(?:Question\s+)?Q?(\d+)/i);
      if (h) questions.add(parseInt(h[1], 10));
      const b = line.match(/^\*\*Q?(\d+)\.\*{0,2}\s+/);
      if (b) questions.add(parseInt(b[1], 10));
    }
    if (!questions.size) continue;
    const answers = extractAnswerKey(md);
    const missing = [...questions].filter((q) => !answers.has(q)).sort((a, b) => a - b);
    if (missing.length) {
      gaps.push(`${path.relative(ROOT, file)}: Q${missing.join(', Q')}`);
    }
  }

  assert.deepEqual(gaps, [], `quiz questions with no answer:\n  ${gaps.join('\n  ')}`);
});

/* --- Regression: defects from the second adversarial review pass --- */

function loadBuildQuizHtml() {
  const Module = require('node:module');
  const file = path.join(ROOT, 'build-quiz.js');
  // build-quiz.js executes its whole build at top level and WRITES quiz.html
  // files. Compiling it as-is inside a test mutates the repo and breaks the
  // immutable-bytes baseline check. Take only the pure functions, up to the
  // start of the build driver.
  const full = fs.readFileSync(file, 'utf8');
  const cut = full.indexOf('/* ─── Main build loop');
  const src = (cut === -1 ? full : full.slice(0, cut)).replace(/^#!.*\n/, '');
  const m = new Module('build-quiz-test');
  m.paths = Module._nodeModulePaths(ROOT);
  m._compile(`${src}\nmodule.exports = { buildQuizHtml, extractAnswerKey };`, file);
  return m.exports;
}

test('a question whose text contains "correction" does not end the quiz', () => {
  // "### Q9 — ... most effective correction lever" matched the corrigé-section
  // detector and truncated a real 30-question quiz at Q8.
  const { buildQuizHtml, extractAnswerKey } = loadBuildQuizHtml();
  const md = [
    '### Q1 — First',
    '- A) One',
    '- B) Two',
    '',
    '**Answer: A.** because.',
    '',
    '### Q9 — The #1 tool selection lever. Which is the most effective correction lever first?',
    '- A) Upgrade the model',
    '- B) Rewrite the tool descriptions',
    '',
    '**Answer: B.** because.',
  ].join('\n');

  const html = buildQuizHtml(md, extractAnswerKey(md));
  assert.ok(html.includes('data-q="1"'), 'Q1 should render');
  assert.ok(html.includes('data-q="9"'), 'Q9 must not be swallowed by corrigé detection');
});

test('a "## Domain N" section header is not treated as question N', () => {
  const { buildQuizHtml, extractAnswerKey } = loadBuildQuizHtml();
  const md = [
    '### Q1 — First',
    '- A) One',
    '- B) Two',
    '',
    '**Answer: A.** because.',
    '',
    '## Domain 2 — Tool design & MCP integration (Q2–Q3)',
    '',
    '### Q2 — Second',
    '- A) One',
    '- B) Two',
    '',
    '**Answer: B.** because.',
  ].join('\n');

  const answers = extractAnswerKey(md);
  assert.equal(answers.get(2), 'B', 'Q2 answer must come from the question, not the section header');
  const html = buildQuizHtml(md, answers);
  assert.ok(html.includes('data-q="2"'), 'Q2 should render');
});

test('every question in every shipped quiz renders into the HTML', () => {
  const { buildQuizHtml, extractAnswerKey } = loadBuildQuizHtml();
  const files = execSync(
    `find ${ROOT} -name "quiz.md" -not -path "*/node_modules/*"`,
  ).toString().trim().split('\n').filter(Boolean);

  const dropped = [];
  for (const file of files) {
    const md = fs.readFileSync(file, 'utf8');
    const questions = new Set();
    for (const line of md.split('\n')) {
      const h = line.match(/^###?\s+(?:Question\s+)?Q?(\d+)/i);
      if (h) questions.add(parseInt(h[1], 10));
      const b = line.match(/^\*\*Q?(\d+)\.\*{0,2}\s+/);
      if (b) questions.add(parseInt(b[1], 10));
    }
    if (!questions.size) continue;
    const html = buildQuizHtml(md, extractAnswerKey(md));
    for (const q of questions) {
      if (!html.includes(`data-q="${q}"`)) {
        dropped.push(`${path.relative(ROOT, file)} Q${q}`);
      }
    }
  }

  assert.deepEqual(dropped, [], `questions missing from rendered HTML:\n  ${dropped.join('\n  ')}`);
});
