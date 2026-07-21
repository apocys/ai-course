const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SESSION_FILES = [
  'webpage/index.html',
  'doc-prof/guide.md',
  'doc-prof/guide.html',
  'exercises/exercises.md',
  'exercises/exercises.html',
  'quiz/quiz.md',
  'quiz/quiz.html',
  'slides/slides.md',
  'slides/slides.html',
];
const SYSTEMS_CONCEPTS = ['tokenization', 'cpu-vs-gpu', 'quantization', 'kv-cache'];

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function loadBrowserGlobal(relativePath, globalName) {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read(relativePath), context, { filename: relativePath });
  return context.window[globalName];
}

test('all 30 French sessions have the complete learner and instructor artifact set', () => {
  const missing = [];
  for (const level of LEVELS) {
    for (let index = 1; index <= 10; index += 1) {
      const session = `session-${String(index).padStart(2, '0')}`;
      for (const file of SESSION_FILES) {
        const relativePath = path.join(level, session, file);
        if (!fs.existsSync(path.join(ROOT, relativePath))) missing.push(relativePath);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test('generated learner documents have mobile metadata and no visible Markdown title artifacts', () => {
  const defects = [];
  for (const level of LEVELS) {
    for (let index = 1; index <= 10; index += 1) {
      const session = `session-${String(index).padStart(2, '0')}`;
      for (const file of ['doc-prof/guide.html', 'exercises/exercises.html', 'quiz/quiz.html']) {
        const relativePath = path.join(level, session, file);
        const html = read(relativePath);
        if (!/<html\s+lang="fr"/i.test(html)) defects.push(`${relativePath}: missing lang=fr`);
        if (!/<meta\s+name="viewport"/i.test(html)) defects.push(`${relativePath}: missing viewport`);
        if (/<h[1-6][^>]*>[^<]*(?:\*\*|__)[^<]*<\/h[1-6]>/i.test(html)) {
          defects.push(`${relativePath}: visible Markdown emphasis in heading`);
        }
      }
    }
  }
  assert.deepEqual(defects, []);
});

test('English academy is complete and its manifest matches the section data', () => {
  const index = read('english/index.html');
  assert.match(index, /<html\s+lang="en"/i);
  assert.match(index, /href="\/fr\/"/i, 'English navigation must expose the French edition');

  const manifest = loadBrowserGlobal('english/data/manifest.js', 'COURSE_MANIFEST');
  assert.equal(manifest.sections.length, 9);
  assert.equal(manifest.total, 129);

  let actualTotal = 0;
  for (const section of manifest.sections) {
    const sectionFile = `english/data/${section.key}.js`;
    assert.ok(fs.existsSync(path.join(ROOT, sectionFile)), `${sectionFile} is missing`);
    const topics = loadBrowserGlobal(sectionFile, 'COURSE_SECTIONS')[section.key];
    assert.equal(topics.length, section.count, `${section.key} count mismatch`);
    actualTotal += topics.length;
  }
  assert.equal(actualTotal, manifest.total);
});

test('systems core teaches every requested concept at all three levels in both languages', () => {
  for (const locale of ['fr', 'en']) {
    for (const level of LEVELS) {
      const relativePath = `curriculum/systems-core/${locale}/${level}.md`;
      const source = read(relativePath).toLowerCase();
      for (const concept of SYSTEMS_CONCEPTS) {
        assert.match(source, new RegExp(`coverage:${concept}`), `${relativePath} does not teach ${concept}`);
      }
    }
  }
});

test('every English category has an explicit systems relevance map with evidence', () => {
  const manifest = loadBrowserGlobal('english/data/manifest.js', 'COURSE_MANIFEST');
  const map = loadBrowserGlobal('english/systems-map.js', 'SYSTEMS_RELEVANCE');
  assert.ok(map);

  for (const section of manifest.sections) {
    assert.ok(map[section.key], `${section.key} has no systems relevance entry`);
    for (const concept of SYSTEMS_CONCEPTS) {
      const entry = map[section.key][concept];
      assert.ok(entry, `${section.key} does not classify ${concept}`);
      assert.ok(['taught', 'reinforced', 'not-applicable'].includes(entry.status));
      assert.ok(entry.reason && entry.reason.length >= 20, `${section.key}/${concept} lacks rationale`);
      if (entry.status !== 'not-applicable') {
        assert.ok(entry.href && entry.href.startsWith('/'), `${section.key}/${concept} lacks evidence link`);
      }
    }
  }
});
