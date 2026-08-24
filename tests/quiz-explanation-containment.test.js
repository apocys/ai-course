'use strict';
/**
 * Quiz explanation containment.
 *
 * The explanation for each question sits in a `display:none` container that JS
 * reveals only after the learner answers. Raw HTML in a source must not be able
 * to defeat that, or the answer is visible before the learner responds.
 *
 * A previous fix neutralised structural closers (`</div>` and friends). It did
 * not cover `<style>`: CSS applies document-wide no matter where the tag sits,
 * so `<style>.quiz-explanation{display:block}</style>` re-reveals the container
 * from inside it without breaking any structure. Confirmed in Chromium —
 * computed display went `none` -> `block`.
 *
 * These tests assert on the built HTML. The Chromium check that established the
 * real learner impact is documented in the commit; this suite keeps it cheap.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const REPO = path.join(__dirname, '..');
const TARGET = path.join(REPO, 'build-quiz.js');

// build-quiz.js writes HTML at require time, so load only the library half:
// everything above the CSS block. Requiring it directly would mutate the repo.
function loadQuizLib() {
  const source = fs.readFileSync(TARGET, 'utf8');
  const cutoff = source.indexOf('/* ─── CSS');
  assert.notEqual(cutoff, -1, 'CSS marker missing — build-quiz.js layout changed');
  const lib = source.slice(0, cutoff) +
    '\nmodule.exports = { extractAnswerKey, buildQuizHtml };\n';
  const mod = { exports: {} };
  vm.runInNewContext(lib, {
    module: mod, exports: mod.exports, require,
    __dirname: REPO, __filename: TARGET, console,
  }, { filename: TARGET });
  return mod.exports;
}

const { extractAnswerKey, buildQuizHtml } = loadQuizLib();

const QUESTION = [
  '# Quiz',
  '',
  '### Question 1',
  '- A) Alpha',
  '- B) Beta',
  '',
  '**Réponse : B.**',
].join('\n');

function build(trailer) {
  const src = QUESTION + '\n' + trailer + '\n';
  return buildQuizHtml(src, extractAnswerKey(src));
}

// Tags that can reveal the container or run code from inside it.
const DANGEROUS = [
  ['style', '<style>.quiz-explanation{display:block !important}</style>'],
  ['script', '<script>document.querySelector(".quiz-explanation").style.display="block"</script>'],
  ['link', '<link rel="stylesheet" href="evil.css">'],
  ['meta', '<meta http-equiv="refresh" content="0;url=evil">'],
  ['iframe', '<iframe src="evil"></iframe>'],
];

for (const [name, trailer] of DANGEROUS) {
  test(`<${name}> in an explanation is escaped, not emitted as live markup`, () => {
    const html = build(trailer);
    assert.ok(
      !new RegExp(`<${name}\\b`, 'i').test(html),
      `a live <${name}> survived into the built page:\n${html.slice(html.indexOf('quiz-explanation'), html.indexOf('quiz-explanation') + 400)}`,
    );
    assert.match(html, new RegExp(`&lt;${name}`, 'i'), `<${name}> should render as escaped text`);
  });
}

test('an injected <style> cannot un-hide the explanation container', () => {
  const html = build('<style>.quiz-explanation{display:block !important}</style>');
  // The only display:block rule reaching .quiz-explanation must come from the
  // page stylesheet, never from question source text.
  assert.doesNotMatch(html, /<style>[^<]*quiz-explanation[^<]*display:\s*block/i);
  assert.match(html, /class="quiz-explanation" style="display:none"/);
});

test('structural closers stay neutralised (no regression on the earlier fix)', () => {
  const html = build('</div><p id="leak">Réponse : B</p><div>');
  assert.match(html, /&lt;\/div&gt;/);
  const explIdx = html.indexOf('quiz-explanation');
  const leakIdx = html.indexOf('id="leak"');
  assert.ok(leakIdx > explIdx, 'leak paragraph escaped the explanation container');
});

test('markup the course actually uses still renders', () => {
  // 215 canonical sources use <details>, <summary>, <br> and <img>. Escaping
  // must not touch them, or real explanations break.
  const html = build([
    '<details><summary>Plus de détail</summary>',
    '',
    'Ligne avec un saut<br>et une image <img src="schema.png" alt="schéma">',
    '</details>',
  ].join('\n'));
  assert.match(html, /<details>/);
  assert.match(html, /<summary>/);
  assert.match(html, /<br\s*\/?>/);
  assert.match(html, /<img[^>]+schema\.png/);
});

test('no canonical source relies on the blocked tags', () => {
  // If this ever fails, a real source started using one of these and the
  // escaping decision needs revisiting rather than silently mangling content.
  const roots = ['canonical'];
  const offenders = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (entry.name.endsWith('.md')) {
        const text = fs.readFileSync(p, 'utf8');
        if (/<\s*(style|script|link|meta|base|iframe|object|embed)\b/i.test(text)) {
          offenders.push(path.relative(REPO, p));
        }
      }
    }
  };
  for (const r of roots) {
    const abs = path.join(REPO, r);
    if (fs.existsSync(abs)) walk(abs);
  }
  assert.deepEqual(offenders, [], `sources now using blocked tags: ${offenders.join(', ')}`);
});
