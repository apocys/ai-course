const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SUPPORTS = ['webpage/index.html', 'doc-prof/guide.html', 'exercises/exercises.html', 'quiz/quiz.html', 'slides/slides.html'];

function read(relativePath) { return fs.readFileSync(path.join(ROOT, relativePath), 'utf8'); }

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
