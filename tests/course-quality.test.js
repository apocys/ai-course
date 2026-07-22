const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SUPPORTS = ['webpage/index.html', 'doc-prof/guide.html', 'exercises/exercises.html', 'quiz/quiz.html', 'slides/slides.html'];

function read(relativePath) { return fs.readFileSync(path.join(ROOT, relativePath), 'utf8'); }

function parseMarkdownRows(markdown) {
  const rows = [];
  let headers = null;
  for (const line of markdown.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) {
      headers = null;
      continue;
    }

    const cells = trimmed.split('|').slice(1, -1).map(cell => cell.trim());
    if (cells.every(cell => /^:?-{3,}:?$/.test(cell))) continue;
    if (!headers) {
      headers = cells;
      continue;
    }

    rows.push(Object.fromEntries(headers.map((header, index) => [header, cells[index] || ''])));
  }
  return rows;
}

function supportCount(row) {
  if ('Supports' in row) return Number(row.Supports);
  if ('Surface' in row) return 1;
  return 0;
}

function assertHonestEditorialLedger(ledger) {
  const gateLines = [...ledger.matchAll(/^(?:<!--\s*)?\*\*Release gate:\*\*\s*(.+?)(?:\s*-->)?$/gmi)].map(match => match[1].trim());
  assert.deepEqual(gateLines, ['NOT PASSED']);

  const reviewedLines = [...ledger.matchAll(/^(?:<!--\s*)?\*\*Reviewed:\*\*\s*(\d+)\s*\/\s*(\d+)\b.*?(?:\s*-->)?$/gmi)];
  assert.equal(reviewedLines.length, 1, 'expected exactly one reviewed count');
  const declaredReviewed = Number(reviewedLines[0][1]);
  const declaredTotal = Number(reviewedLines[0][2]);
  assert.equal(declaredReviewed, 0);
  assert.equal(declaredTotal, 169);

  const rows = parseMarkdownRows(ledger).filter(row => 'Status' in row);
  assert.equal(rows.length, 37);

  const totalSupports = rows.reduce((sum, row) => sum + supportCount(row), 0);
  assert.equal(totalSupports, declaredTotal);

  const approvedRows = rows.filter(row => /^approved$/i.test(row.Status));
  assert.equal(approvedRows.length, 0);
  const approvedSupports = approvedRows.reduce((sum, row) => sum + supportCount(row), 0);
  assert.equal(approvedSupports, declaredReviewed);

  const canonicalRows = rows.filter(row => 'Level' in row && 'Session' in row && 'Supports' in row);
  assert.equal(canonicalRows.length, 30);
  assert.equal(canonicalRows.reduce((sum, row) => sum + supportCount(row), 0), 150);
  const systemRows = rows.filter(row => 'Scope' in row && 'Session' in row && 'Supports' in row);
  assert.equal(systemRows.length, 3);
  assert.equal(systemRows.reduce((sum, row) => sum + supportCount(row), 0), 15);
  const surfaceRows = rows.filter(row => 'Surface' in row);
  assert.equal(surfaceRows.length, 4);

  for (const row of rows) {
    assert.match(row.Status, /^(?:pending|draft ready)$/i, `unsupported editorial status: ${JSON.stringify(row)}`);
    assert.equal(row.Reviewer, '—', `unapproved row has reviewer: ${JSON.stringify(row)}`);
    assert.equal(row.Date, '—', `unapproved row has date: ${JSON.stringify(row)}`);
  }
}

test('all 30 immutable French sessions retain five rendered supports', () => {
  const missing = [];
  for (const level of LEVELS) for (let index = 1; index <= 10; index += 1) {
    const session = `session-${String(index).padStart(2, '0')}`;
    for (const support of SUPPORTS) if (!fs.existsSync(path.join(ROOT, level, session, support))) missing.push(`${level}/${session}/${support}`);
  }
  assert.deepEqual(missing, []);
});

test('all 150 canonical English supports are responsive, English, and locally linked', () => {
  const defects = [];
  for (const level of LEVELS) for (let index = 1; index <= 10; index += 1) {
    const session = `session-${String(index).padStart(2, '0')}`;
    for (const support of SUPPORTS) {
      const relativePath = `canonical/en/${level}/${session}/${support}`;
      const html = read(relativePath);
      if (!/<html\b[^>]*lang="en"/i.test(html)) defects.push(`${relativePath}: lang`);
      if (!/<meta\s+name="viewport"/i.test(html)) defects.push(`${relativePath}: viewport`);
      if (!/hreflang="fr"/i.test(html)) defects.push(`${relativePath}: reciprocal locale`);
      if (/<script[^>]+src=["']https?:/i.test(html)) defects.push(`${relativePath}: external script`);
      if (/<h[1-6][^>]*>[^<]*(?:\*\*|__)[^<]*<\/h[1-6]>/i.test(html)) defects.push(`${relativePath}: markdown leak`);
    }
  }
  assert.deepEqual(defects, []);
});

test('normal build is offline and never regenerates immutable French directories', () => {
  const packageJson = JSON.parse(read('package.json'));
  assert.doesNotMatch(packageJson.scripts.build, /build-(?:docs|slides|quiz)\.js/);
  assert.doesNotMatch(packageJson.scripts.build, /translate|generate-english/i);
  assert.match(packageJson.scripts.build, /build-course-index\.js/);
  assert.match(packageJson.scripts.build, /build-learning-systems\.js/);
});

test('human editorial approval is explicit and attributable', () => {
  const ledger = read('EDITORIAL_REVIEW.md');
  assertHonestEditorialLedger(ledger);
});

test('human editorial approval rejects malformed ledgers', () => {
  const honestLedger = read('EDITORIAL_REVIEW.md');
  assert.doesNotThrow(() => assertHonestEditorialLedger(honestLedger));
  const assertRejectsLedger = (ledger, expected) => assert.throws(() => assertHonestEditorialLedger(ledger), expected);

  const withoutRows = honestLedger.replace(/\n## Canonical course[\s\S]*$/, '\n');
  assertRejectsLedger(withoutRows, /37/);

  const fakeTotals = honestLedger.replace('**Reviewed:** 0 / 169', '**Reviewed:** 0 / 999');
  assertRejectsLedger(fakeTotals, /169/);

  const fakeSupportCount = honestLedger.replace('| Beginner | 02 | 5 | pending |', '| Beginner | 02 | 99 | pending |');
  assertRejectsLedger(fakeSupportCount, /169/);

  const hiddenPassed = `${honestLedger}\n**Release gate:** PASSED\n`;
  assertRejectsLedger(hiddenPassed, /NOT PASSED/);

  const duplicateIdenticalRelease = `${honestLedger}\n**Release gate:** NOT PASSED\n`;
  assertRejectsLedger(duplicateIdenticalRelease, /NOT PASSED/);

  const duplicateConflictingRelease = `${honestLedger}\n**Release gate:** PASSED\n`;
  assertRejectsLedger(duplicateConflictingRelease, /NOT PASSED/);

  const duplicateIdenticalReviewed = `${honestLedger}\n**Reviewed:** 0 / 169 learner-facing English pages\n`;
  assertRejectsLedger(duplicateIdenticalReviewed, /exactly one reviewed/);

  const duplicateConflictingReviewed = `${honestLedger}\n**Reviewed:** 169 / 169 learner-facing English pages\n`;
  assertRejectsLedger(duplicateConflictingReviewed, /exactly one reviewed/);

  const htmlCommentPassed = `${honestLedger}\n<!-- **Release gate:** PASSED -->\n`;
  assertRejectsLedger(htmlCommentPassed, /NOT PASSED/);

  const htmlCommentReviewed = `${honestLedger}\n<!-- **Reviewed:** 0 / 169 learner-facing English pages -->\n`;
  assertRejectsLedger(htmlCommentReviewed, /exactly one reviewed/);

  const pendingWithReviewer = honestLedger.replace('| Beginner | 02 | 5 | pending | — | — | — |', '| Beginner | 02 | 5 | pending | QA | 2026-07-22 | — |');
  assertRejectsLedger(pendingWithReviewer, /unapproved row has reviewer/);

  const malformedStatus = honestLedger.replace('| Beginner | 02 | 5 | pending |', '| Beginner | 02 | 5 | approved-ish |');
  assertRejectsLedger(malformedStatus, /unsupported editorial status/);

  const approvedRowWithoutReviewedCount = honestLedger.replace('| Beginner | 02 | 5 | pending | — | — | — |', '| Beginner | 02 | 5 | approved | QA | 2026-07-22 | — |');
  assertRejectsLedger(approvedRowWithoutReviewedCount, /0/);

  const tableHeaderTrick = `${honestLedger}\n| Status | Reviewer | Date | Supports |\n| --- | --- | --- | --- |\n| approved | QA | 2026-07-22 | 169 |\n`;
  assertRejectsLedger(tableHeaderTrick, /37/);

  const missingStatusColumn = honestLedger.replace('| Level | Session | Supports | Status | Reviewer | Date |', '| Level | Session | Supports | Reviewer | Date |');
  assertRejectsLedger(missingStatusColumn, /37/);
});
