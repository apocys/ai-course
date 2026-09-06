const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { extractLiterals } = require('../scripts/js-literals.cjs');

const ROOT = path.resolve(__dirname, '..');
const APPROVAL_ANCHOR_REF = '84be6ce2112a0af68efb88e854c71aece53bcef1';
const APPROVAL_ANCHOR_PATH = 'tests/fixtures/french-baseline-approvals.json';
const APPROVAL_ANCHOR_SHA256 = '71eb43d831b537ffdbf1f92d5fae10e38451916d97036290b2ec502b4fb3788d';
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SUPPORTS = [
  'webpage/index.html',
  'doc-prof/guide.html',
  'exercises/exercises.html',
  'quiz/quiz.html',
  'slides/slides.html',
];
const SOURCE_FILES = [
  'doc-prof/guide.md',
  'exercises/exercises.md',
  'quiz/quiz.md',
  'slides/slides.md',
  'slides/.slides.marp.md',
];
const SYSTEM_SUPPORTS = ['course.html', 'guide.html', 'exercises.html', 'quiz.html', 'slides.html'];
const TECHNICAL_LITERAL_VALUES = new Set([
  'sous', 'tu', 'és', 'ées', 'est', 'mon-projet', 'publieur', 'orchestrateur', 'juge',
]);

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function gitShow(ref, relativePath, encoding = 'buffer') {
  return require('node:child_process').spawnSync(
    'git', ['show', `${ref}:${relativePath}`], { cwd: ROOT, encoding },
  );
}

function loadReviewedFrenchBaselineApprovals() {
  const anchor = gitShow(APPROVAL_ANCHOR_REF, APPROVAL_ANCHOR_PATH);
  assert.equal(anchor.status, 0, `approval anchor ${APPROVAL_ANCHOR_REF}:${APPROVAL_ANCHOR_PATH} must exist`);
  const anchorHash = crypto.createHash('sha256').update(anchor.stdout).digest('hex');
  assert.equal(anchorHash, APPROVAL_ANCHOR_SHA256, 'reviewed approval-anchor bytes changed unexpectedly');
  return JSON.parse(anchor.stdout.toString('utf8'));
}

function sessionPaths(root) {
  return LEVELS.flatMap(level => Array.from({ length: 10 }, (_, index) => {
    const session = `session-${String(index + 1).padStart(2, '0')}`;
    return SUPPORTS.map(support => `${root}/${level}/${session}/${support}`);
  })).flat();
}

function extractBodyText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|amp|lt|gt|quot|#\d+);/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractScripts(html) {
  return [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
}

function learnerFacingScriptText(script, relativePath) {
  return extractLiterals(script)
    .filter(literal => {
      const value = literal.value;
      // Keep token fragments, code fixtures, prompt tags, and identifiers out of the
      // language gate. They are teaching/code data rather than learner-facing prose.
      if (/^\s+\p{L}+\s*$/u.test(value)) return false;
      if (TECHNICAL_LITERAL_VALUES.has(value)) return false;
      if (relativePath.includes('/intermediate/session-04/') && value === 'maison') return false;
      if (/<(?:strong|em|code|regles|format)\b/i.test(value)) return false;
      if (/^\s*\{[\s\S]*\}\s*$/.test(value)) return false;
      return true;
    })
    .map(literal => literal.value.replace(/<[^>]+>/g, ' ').trim())
    .filter(Boolean)
    .join(' ');
}

test('JavaScript literal inspection is AST-aware and excludes comments, keys, selectors, events, and interpolation', () => {
  const source = `
    // "commentaire français"
    const icon = "🤖";
    const state = { "clé-technique": "Bonjour tout le monde" };
    document.querySelector("#identifiant").addEventListener("click", () => {
      output.innerHTML = \`Réponse pour \${state.value}\`;
    });
  `;
  assert.deepEqual(extractLiterals(source).map(item => item.value), [
    '🤖',
    'Bonjour tout le monde',
    'Réponse pour ',
  ]);
});

test('canonical English mirrors 30 French sessions with five supports and translated sources', () => {
  const routes = sessionPaths('canonical/en');
  assert.equal(routes.length, 150);
  for (const relativePath of routes) {
    assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} is missing`);
    const html = read(relativePath);
    assert.match(html, /<html\b[^>]*\blang=["']en["']/i, `${relativePath} is not lang=en`);
    assert.match(html, /hreflang=["']fr["']/i, `${relativePath} lacks a reciprocal French link`);
    assert.doesNotMatch(
      extractBodyText(html),
      /\b(?:Retour au programme|Guide du professeur|Exercices corrigés|Vérification rapide|Débutant|Intermédiaire|Avancé|Aux étapes|Pour l'instructeur|Version sans écran|Version avec écrans|Un mini-procès|Un workflow enchaîne|Bonne nouvelle|n'existe pas dans)\b/i,
      `${relativePath} retains a French UI/body marker`,
    );
    assert.doesNotMatch(html, /\b(?:isartificial|wrongwith)\b/i, `${relativePath} contains a known lost-whitespace defect`);
    // Lost-whitespace defect: prose glued to an inline tag, e.g.
    // "…of events<strong>Sound familiar?</strong>". Single-letter emphasis is
    // excluded because acronym expansion (<strong>R</strong>ed,
    // <strong>G</strong>enerative) is correct typography, not a defect.
    const inlineTagGlue = /[A-Za-z](?:<\/(?:strong|em|code|b|i)>|<(?:strong|em|code|b|i)>)[A-Za-z]/g;
    const acronymInitial = /<(strong|em|b|i)>[A-Za-z]<\/\1>[a-z]/;
    const glueDefects = [...html.matchAll(inlineTagGlue)].filter(match => {
      const window = html.slice(Math.max(0, match.index - 20), match.index + match[0].length + 20);
      return !acronymInitial.test(window);
    });
    assert.equal(
      glueDefects.length,
      0,
      `${relativePath} loses whitespace at an inline prose tag: ${glueDefects.map(d => d[0]).join(', ')}`,
    );
    const scripts = extractScripts(html);
    for (const script of scripts) {
      assert.doesNotThrow(() => new vm.Script(script), `${relativePath} contains invalid JavaScript`);
    }
    assert.doesNotMatch(
      scripts.map(script => learnerFacingScriptText(script, relativePath)).join(' '),
      /\b(?:avec|pour|dans|sur|sous|vous|vos|votre|cette|sont|peut|doit|alors|parce|détection|réponse|indice|bravo|vrai|faux|suivant|reprendre|rejouer|terminé|exemples?|véhicules?|modèles?|données|jamais|raté|chien|chiens|pas|proche|choisi|scientifiques?|chercheurs?|atomes?|petits?|bonne|méthode|adaptée|encore|fonctionne|aujourd|hui|et|est|je|tu|nous|mon|ma|mes|ce|quoi|adore|aime|mange|joue|avoir|faire|dire|voir|bien|artificielle|artificiel|ordinateur|langage|texte|mot|mots|fois|chocolat|fromage|maison|temps|histoire|aucun|quelle|tous|contre|permanence|applis|chercheur|rédacteur|vérificateur|publieur|orchestrateur|juge|bouchons|fraude|soutenance|champs douteux|comment l['’]IA)\b/i,
      `${relativePath} retains learner-facing French in JavaScript`,
    );
  }

  for (const level of LEVELS) {
    for (let index = 1; index <= 10; index += 1) {
      const session = `session-${String(index).padStart(2, '0')}`;
      for (const source of SOURCE_FILES) {
        const relativePath = `canonical/en/${level}/${session}/${source}`;
        assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} is missing`);
        assert.ok(read(relativePath).trim().length > 100, `${relativePath} is implausibly short`);
      }
    }
  }
});

test('canonical locale indexes expose identical additive 43 × 5 course structure and reciprocal links', () => {
  for (const locale of ['fr', 'en']) {
    const html = read(`canonical/${locale}/index.html`);
    assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${locale}["']`, 'i'));
    assert.match(html, new RegExp(`hreflang=["']${locale === 'fr' ? 'en' : 'fr'}["']`, 'i'));
    assert.equal((html.match(/class="session"/g) || []).length, 43, `${locale} session count`);
    assert.equal((html.match(/class="support-link/g) || []).length, 215, `${locale} support count`);
  }
});

test('exactly four systems sessions per locale expose all five supports and answer disclosures', () => {
  for (const locale of ['fr', 'en']) {
    const root = path.join(ROOT, 'systems', locale);
    const sessions = fs.readdirSync(root, { withFileTypes: true })
      .filter(entry => entry.isDirectory() && /^session-\d{2}$/.test(entry.name))
      .map(entry => entry.name)
      .sort();
    assert.deepEqual(sessions, ['session-01', 'session-02', 'session-03', 'session-04']);
    for (const session of sessions) {
      for (const support of SYSTEM_SUPPORTS) {
        const relativePath = `systems/${locale}/${session}/${support}`;
        assert.ok(fs.existsSync(path.join(ROOT, relativePath)), `${relativePath} is missing`);
        const html = read(relativePath);
        assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${locale}["']`, 'i'));
        if (support === 'course.html' || support === 'quiz.html') {
          const questions = (html.match(/data-question\b/g) || []).length;
          const answers = (html.match(/<details\b[^>]*class="answer"/g) || []).length;
          assert.ok(questions > 0, `${relativePath} has no questions`);
          assert.equal(answers, questions, `${relativePath} question/answer cardinality`);
        }
      }
    }
  }
});

test('every systems quiz is self-marking with in-range answer keys', () => {
  for (const locale of ['fr', 'en']) {
    for (const session of ['session-01', 'session-02', 'session-03', 'session-04']) {
      const rel = `systems/${locale}/${session}/quiz.html`;
      const html = read(rel);
      const cards = html.match(/data-correct="(\d+)"/g) || [];
      assert.equal(cards.length, 10, `${rel} should expose 10 gradeable questions`);
      const radios = (html.match(/<input type="radio"/g) || []).length;
      assert.equal(radios, 40, `${rel} should expose 4 options per question`);
      for (let i = 0; i < 10; i += 1) {
        const key = Number(/data-correct="(\d+)"/.exec(cards[i])[1]);
        assert.ok(key >= 0 && key <= 3, `${rel} answer key out of range on question ${i + 1}`);
      }
      assert.match(html, /id="grade"/, `${rel} has no grading control`);
      assert.match(html, /id="score"/, `${rel} has no score readout`);
      assert.doesNotMatch(html, /<script[^>]+src=/i, `${rel} must stay dependency-free`);
    }
  }
});

test('five dependency-free systems interactives expose assumptions, formulas, and caveats in both locales', () => {
  const expected = ['tokenizer', 'cpu-gpu', 'quantization', 'kv-cache', 'context-budget'];
  const directory = path.join(ROOT, 'interactives');
  const files = fs.readdirSync(directory).filter(name => name.endsWith('.html')).sort();
  const wanted = expected.flatMap(name => [`${name}.html`, `${name}.fr.html`]).sort();
  assert.deepEqual(files, wanted);
  for (const name of expected) {
    for (const variant of [`${name}.html`, `${name}.fr.html`]) {
      const html = read(`interactives/${variant}`);
      assert.match(html, /<meta\s+name="viewport"/i);
      assert.match(html, /<script>/i);
      assert.doesNotMatch(html, /<script[^>]+src=/i);
      assert.doesNotMatch(html, /(?:src|href)=["']https?:\/\//i);
      assert.match(html, /(?:Assumptions|Hypothèses)/i);
      assert.match(html, /(?:Formula|Formule)/i);
      assert.match(html, /(?:approx|estimate|estimation|caveat|limite)/i);
      assert.match(html, /(?:input|button|select|textarea)\b/i);
      const locale = variant.endsWith('.fr.html') ? 'fr' : 'en';
      assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${locale}["']`, 'i'));
    }
  }
});

test('immutable French course bytes match the approved baseline manifest', () => {
  const baseline = fs.readFileSync(path.join(ROOT, 'tests/fixtures/french-baseline.sha256'), 'utf8').trim().split('\n');
  assert.equal(baseline.length, 300);
  for (const line of baseline) {
    const match = line.match(/^([a-f0-9]{64})\s+(.+)$/);
    assert.ok(match, `invalid baseline row: ${line}`);
    const [, expected, relativePath] = match;
    const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, relativePath))).digest('hex');
    assert.equal(actual, expected, relativePath);
  }
});

test('French baseline approval authority is anchored to the reviewed prior commit', () => {
  const manifest = loadReviewedFrenchBaselineApprovals();
  assert.equal(manifest.review?.taskId, 't_56395c1a');
  assert.equal(manifest.approvedFrenchPaths.length, 71);
});

test('French baseline changes require a reviewed path approval manifest', () => {
  const manifest = loadReviewedFrenchBaselineApprovals();
  assert.equal(manifest.schema, 1);
  assert.match(manifest.baseRef, /^[a-f0-9]{40}$/);
  assert.match(manifest.review?.taskId || '', /^t_[a-f0-9]{8}$/);
  assert.ok(manifest.review?.reviewedSource, 'manifest must record the reviewed source contract');

  const approved = new Map();
  for (const entry of manifest.approvedFrenchPaths || []) {
    assert.match(entry.path, /^(?:beginner|intermediate|advanced)\/session-\d{2}\//, `invalid approved path: ${entry.path}`);
    assert.match(entry.sha256, /^[a-f0-9]{64}$/);
    assert.ok(entry.reason && entry.reason.length >= 20, `missing approval reason for ${entry.path}`);
    assert.equal(approved.has(entry.path), false, `duplicate approval entry: ${entry.path}`);
    approved.set(entry.path, entry.sha256);
  }

  const baseline = fs.readFileSync(path.join(ROOT, 'tests/fixtures/french-baseline.sha256'), 'utf8').trim().split('\n');
  const baselineRows = new Map(baseline.map(line => {
    const [, expected, relativePath] = line.match(/^([a-f0-9]{64})\s+(.+)$/);
    return [relativePath, expected];
  }));
  const changedFrenchPaths = [];
  for (const [relativePath, expected] of baselineRows) {
    const base = gitShow(manifest.baseRef, relativePath);
    if (base.status !== 0) {
      changedFrenchPaths.push(relativePath);
      continue;
    }
    const baseHash = crypto.createHash('sha256').update(base.stdout).digest('hex');
    if (baseHash !== expected) changedFrenchPaths.push(relativePath);
  }

  assert.deepEqual(
    changedFrenchPaths.sort(),
    [...approved.keys()].sort(),
    'every French byte change versus the manifest base must be explicitly reviewed by path',
  );
  for (const relativePath of changedFrenchPaths) {
    assert.equal(approved.get(relativePath), baselineRows.get(relativePath), `${relativePath} approval hash does not match baseline`);
  }
});
