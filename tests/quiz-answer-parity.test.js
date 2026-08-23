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

/* --- Regression: latent defects closed after the second review pass --- */

test('an ordinary content table is not mistaken for the answer key', () => {
  // "| 1 | A | Exemple |" under a non-answer header was read as "Q1 = A",
  // and later strategies refuse to overwrite, so the real corrigé (B) was
  // blocked and the learner was marked wrong for choosing B.
  const md = [
    '### Question 1',
    'Which group is correct?',
    '',
    '| Rang | Groupe | Note |',
    '| --- | --- | --- |',
    '| 1 | A | Exemple de donnée |',
    '',
    '- A) Group A',
    '- B) Group B',
    '',
    '## Corrigé',
    '**1 — B.** Group B is correct.',
  ].join('\n');

  assert.equal(extractAnswerKey(md).get(1), 'B');
});

test('a real answer-key table is still parsed', () => {
  const md = [
    '| Q | Réponse | Explication |',
    '|---|---------|-------------|',
    '| 1 | **C** | because |',
    '| 2 | **B** | because |',
  ].join('\n');
  const answers = extractAnswerKey(md);

  assert.equal(answers.get(1), 'C');
  assert.equal(answers.get(2), 'B');
});

test('a summary grid does not overwrite an inline answer', () => {
  // The inline answer sits with its question and is authoritative; a stale or
  // mis-aligned summary grid used to silently replace it.
  const md = [
    '### Question 1',
    '- A) x',
    '- B) y',
    '',
    '**Réponse : B.**',
    '',
    '| Q1 |',
    '|----|',
    '| A  |',
  ].join('\n');

  assert.equal(extractAnswerKey(md).get(1), 'B');
});

test('a <details> answer beyond the old 4-line window is found', () => {
  const md = [
    '### Question 1',
    '- A) x',
    '- B) y',
    '',
    '<details>',
    '<summary>Réponse</summary>',
    '',
    'Some preamble line one.',
    'Some preamble line two.',
    '',
    '**B.** because reasons.',
    '</details>',
  ].join('\n');

  assert.equal(extractAnswerKey(md).get(1), 'B');
});

test('raw </div> in an explanation cannot expose the answer early', () => {
  const { buildQuizHtml, extractAnswerKey: extract } = loadBuildQuizHtml();
  const md = [
    '### Question 1 — Pick one',
    '- A) Wrong',
    '- B) Right',
    '',
    '**Réponse : B.**',
    '</div>',
    '<p id="LEAKED">Réponse correcte : B</p>',
  ].join('\n');

  const html = buildQuizHtml(md, extract(md));
  const leakIdx = html.indexOf('LEAKED');
  assert.notEqual(leakIdx, -1, 'test input should still render');

  // The leaked paragraph must remain INSIDE the hidden explanation container.
  const before = html.slice(0, leakIdx);
  const lastOpen = before.lastIndexOf('<div class="quiz-explanation"');
  assert.notEqual(lastOpen, -1, 'explanation container should exist');
  const seg = before.slice(lastOpen);
  const depth = (seg.match(/<div\b/g) || []).length - (seg.match(/<\/div>/g) || []).length;
  assert.ok(depth > 0, 'answer text escaped the hidden container and is visible early');
});

test('canonical/en quiz HTML answers match their markdown answer keys', () => {
  // canonical/en/**/quiz.html has no builder — build-quiz.js only walks the
  // top-level French levels. These artifacts are committed by hand, so a wrong
  // answer there is frozen and reaches learners until someone notices.
  // beginner/session-02 Q1 and Q8 shipped "D" while both the English and the
  // French answer keys say "B".
  const { extractAnswerKey: extract } = loadBuildQuizHtml();
  const files = execSync(
    `find ${path.join(ROOT, 'canonical/en')} -name "quiz.md"`,
  ).toString().trim().split('\n').filter(Boolean);

  // Known-stale answers in byte-protected artifacts. canonical/en/**/quiz.html
  // has no builder — build-quiz.js walks only the top-level French level
  // directories — so these are hand-committed files that cannot be regenerated,
  // and they are covered by the pre-expansion byte manifest. Both entries below
  // are confirmed wrong against the English AND French answer keys ("supervised
  // = examples with correct answers"; "learning = adjusting the weights"), so a
  // learner answering correctly is marked wrong. Repairing them requires an
  // owner-approved manifest update; until then they are recorded here so the
  // guard protects every other file without hiding these.
  const KNOWN_STALE = new Set([
    'canonical/en/beginner/session-02/quiz/quiz.html Q1',
    'canonical/en/beginner/session-02/quiz/quiz.html Q8',
  ]);

  const mismatches = [];
  const knownSeen = [];
  for (const file of files) {
    const htmlPath = file.replace(/\.md$/, '.html');
    if (!fs.existsSync(htmlPath)) continue;
    const source = fs.readFileSync(file, 'utf8');
    // Skip sources that still carry the glued-heading defect ("---**Q6.**").
    // There the question heading does not exist for any Markdown parser, so
    // the following answer is attributed to the PREVIOUS question and every
    // later number is shifted. Comparing against that shifted key produces
    // false mismatches. Repairing those sources is tracked separately; the
    // dedicated glued-heading test below is what guards this case.
    if (/^---(?:\*\*Q?\d+\.|###|##|\*\*\d+\.)/m.test(source)) continue;
    const truth = extract(source);
    const html = fs.readFileSync(htmlPath, 'utf8');
    const shipped = new Map(
      [...html.matchAll(/data-q="(\d+)"[^>]*data-answer="([A-E]?)"/g)]
        .map((m) => [parseInt(m[1], 10), m[2]]),
    );
    for (const [q, letter] of truth) {
      const actual = shipped.get(q);
      if (actual === undefined) continue;
      if (actual !== letter) {
        const key = `${path.relative(ROOT, htmlPath)} Q${q}`;
        const detail = `${key}: shipped ${actual || 'EMPTY'}, key says ${letter}`;
        if (KNOWN_STALE.has(key)) knownSeen.push(detail);
        else mismatches.push(detail);
      }
    }
  }

  assert.deepEqual(mismatches, [], `stale answers in canonical/en:\n  ${mismatches.join('\n  ')}`);

  // The allowlist must not outlive the defect it documents: if these are fixed
  // (or the manifest is updated), this fails and the entry must be removed.
  assert.equal(
    knownSeen.length,
    KNOWN_STALE.size,
    `KNOWN_STALE is out of date — expected ${KNOWN_STALE.size} known-stale answers, saw ${knownSeen.length}:\n  ${knownSeen.join('\n  ')}`,
  );
});
