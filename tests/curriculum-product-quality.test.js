#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const ROOT = path.resolve(__dirname, '..');
const EXPANSION = {
  beginner: [11],
  intermediate: [11],
  advanced: Array.from({ length: 11 }, (_, index) => index + 11),
};
const LOCALES = [
  { code: 'fr', root: ROOT, min: { course: 700, guide: 1400, exercises: 900, slides: 900 } },
  { code: 'en', root: path.join(ROOT, 'canonical/en'), min: { course: 620, guide: 1250, exercises: 800, slides: 800 } },
];

function read(...parts) { return fs.readFileSync(path.join(...parts), 'utf8'); }
function words(text) {
  return (text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .match(/[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9’'/-]*/g) || []).length;
}
function slideCount(markdown) { return markdown.split(/\n---\n/g).length - 1; }
function answerKey(markdown) {
  return [...markdown.matchAll(/\*\*(?:Réponse|Answer)\s*:\s*([A-D])\./g)].map(match => match[1]);
}

const failures = [];
function gate(label, fn) {
  try { fn(); }
  catch (error) { failures.push(`${label}: ${error.message}`); }
}

for (const locale of LOCALES) {
  const keySequences = [];
  const variantSolutions = [];
  for (const [level, numbers] of Object.entries(EXPANSION)) for (const number of numbers) {
    const session = path.join(locale.root, level, `session-${String(number).padStart(2, '0')}`);
    const label = `${locale.code}/${level}/session-${number}`;
    const course = read(session, 'webpage/index.html');
    const guideMd = read(session, 'doc-prof/guide.md');
    const guideHtml = read(session, 'doc-prof/guide.html');
    const exercisesMd = read(session, 'exercises/exercises.md');
    const exercisesHtml = read(session, 'exercises/exercises.html');
    const quizMd = read(session, 'quiz/quiz.md');
    const quizHtml = read(session, 'quiz/quiz.html');
    const slidesMd = read(session, 'slides/slides.md');
    const slidesHtml = read(session, 'slides/slides.html');

    gate(`${label} learner-course depth`, () => assert.ok(words(course) >= locale.min.course, `${words(course)} < ${locale.min.course} words`));
    gate(`${label} instructor-guide depth`, () => assert.ok(words(guideMd) >= locale.min.guide, `${words(guideMd)} < ${locale.min.guide} words`));
    gate(`${label} exercise depth`, () => assert.ok(words(exercisesMd) >= locale.min.exercises, `${words(exercisesMd)} < ${locale.min.exercises} words`));
    gate(`${label} slide depth`, () => assert.ok(words(slidesMd) >= locale.min.slides, `${words(slidesMd)} < ${locale.min.slides} words`));

    gate(`${label} canonical document layout`, () => {
      for (const [kind, html] of [['guide', guideHtml], ['exercises', exercisesHtml]]) {
        assert.match(html, /class="doc-header"/, `${kind} lacks canonical document header`);
        assert.match(html, /class="toolbar"/, `${kind} lacks canonical toolbar`);
        assert.match(html, /class="content"/, `${kind} lacks canonical content container`);
      }
    });
    gate(`${label} real Marp deck`, () => {
      assert.match(slidesHtml, /data-marpit-svg|marp-vocab/, 'slides.html is not a rendered Marp deck');
      assert.ok(slideCount(slidesMd) >= 16, `${slideCount(slidesMd)} < 16 slides`);
    });
    gate(`${label} instructor apparatus`, () => {
      for (const heading of locale.code === 'fr'
        ? ['Plan minuté', 'Diagnostic', 'Notes pédagogiques', 'Idées fausses', 'Évaluation', 'Différenciation']
        : ['Timed plan', 'Diagnostic', 'Teaching notes', 'Misconceptions', 'Assessment', 'Differentiation']) {
        assert.ok(guideMd.includes(heading), `missing ${heading}`);
      }
    });
    gate(`${label} authentic exercise packet`, () => {
      assert.ok((exercisesMd.match(/^## (?:Exercice|Exercise) /gm) || []).length >= 3, 'fewer than three exercises');
      assert.ok((exercisesMd.match(/<details>/g) || []).length >= 3, 'fewer than three worked solutions');
      assert.match(exercisesMd, locale.code === 'fr' ? /Barème/ : /Rubric/);
      assert.match(exercisesMd, locale.code === 'fr' ? /Prolongement/ : /Extension/);
      assert.match(exercisesMd, locale.code === 'fr' ? /Données de départ/ : /Starting data/);
      const solved = exercisesMd.match(locale.code === 'fr' ? /\*\*Variante résolue:\*\*\s*([^\n]+)/ : /\*\*Solved variant:\*\*\s*([^\n]+)/);
      assert.ok(solved, 'exercise packet lacks a concrete solved variant');
      variantSolutions.push(solved[1]);
    });
    gate(`${label} evidence labels`, () => {
      const heading = locale.code === 'fr' ? /Sources et frontière de preuve/ : /Sources and evidence boundary/;
      assert.match(course, heading, 'course lacks source boundary');
      assert.match(guideMd, heading, 'guide lacks source boundary');
      assert.match(exercisesMd, heading, 'exercises lack source boundary');
    });
    gate(`${label} quiz interaction`, () => {
      assert.match(quizHtml, /<h1>/, 'quiz lacks a primary heading');
      assert.match(quizHtml, /id="check-quiz"/, 'quiz lacks scoring action');
      assert.match(quizHtml, /id="quiz-result" aria-live="polite"/, 'quiz lacks accessible score feedback');
      assert.doesNotMatch(quizHtml, /\.quiz-actions\{[^}]*position:sticky/, 'quiz action bar can cover answers');
    });
    if (locale.code === 'en') gate(`${label} English-only editorial pass`, () => {
      for (const text of [guideMd, exercisesMd]) assert.doesNotMatch(text, /\| Niveau \||\| Critère \||Barème|Vérification rapide\s*:|\bFR\s+[—:]/, 'French residue found in English support');
    });

    const key = answerKey(quizMd);
    keySequences.push(key.join(''));
    gate(`${label} quiz answer-key quality`, () => {
      assert.equal(key.length, 8, `${key.length} != 8 answers`);
      assert.ok(new Set(key).size >= 3, `answer key is patterned: ${key.join('')}`);
      assert.doesNotMatch(quizMd, /guarantees global behavior|garantit à lui seul|Memorizing the name|Il suffit de mémoriser/i, 'generic distractor template returned');
      assert.doesNotMatch(quizMd, /Which explanation correctly describes|Quelle explication décrit correctement/, 'quiz collapsed to definition matching');
      for (const marker of (locale.code === 'fr'
        ? [/Résolvez la variante/, /ordre causal/, /méthode de diagnostic/, /frontière de validité/, /Quelle preuve/, /référence plus simple/, /Quelle reprise/, /Quel livrable/]
        : [/Solve the worked-case variant/, /causal order/, /diagnostic method/, /validity boundary/, /Which evidence/, /simpler baseline/, /Which remediation/, /Which submission/])) assert.match(quizMd, marker, `quiz lacks assessment mode ${marker}`);
    });

    gate(`${label} learner-safe deck chrome`, () => {
      assert.match(slidesMd, /<!-- (?:Notes formateur|Instructor notes):/, 'presenter notes are not hidden comments');
      assert.doesNotMatch(slidesHtml, /<blockquote>[\s\S]{0,300}(?:Notes formateur|Instructor notes):/, 'presenter notes are visible on slides');
      assert.match(slidesHtml, /class="deck-nav"/, 'deck lacks course navigation');
      assert.match(slidesHtml, new RegExp(`href="${locale.code === 'fr' ? '/en/' : '/fr/'}`), 'deck lacks locale navigation');
    });

    if (level === 'advanced' && number >= 13) gate(`${label} owner-source development`, () => {
      assert.match(course, new RegExp(`data-source-chapter="${number - 5}"`));
      assert.ok((course.match(/class="source-development"/g) || []).length >= 2, 'source chapter not developed into course sections');
    });
    if (level === 'advanced' && number === 21) gate(`${label} qualitative synthesis exercises`, () => {
      const firstExercise = exercisesMd.split(/^## (?:Exercice|Exercise) 2/m)[0];
      assert.doesNotMatch(firstExercise, /20\s*%/, 'qualitative architecture trace asks for a nonexistent numerical variation');
      assert.match(firstExercise, locale.code === 'fr' ? /Trace causale/ : /Causal trace/);
      assert.match(exercisesMd, locale.code === 'fr' ? /référence dense/ : /dense baseline/);
    });
    if (level === 'advanced' && number === 18) gate(`${label} KV-cache arithmetic`, () => {
      const expected = locale.code === 'fr' ? /536 870 912 octets = 512 Mio \(0,5 Gio\)/ : /536,870,912 bytes = 512 MiB \(0\.5 GiB\)/;
      const stale = locale.code === 'fr' ? /4 096×32×2×8×128×2 octets ≈ 1 Gio/ : /4,096×32×2×8×128×2 bytes ≈ 1 GiB/;
      for (const support of [course, guideMd, exercisesMd, quizMd, slidesMd]) {
        assert.match(support, expected, 'support lacks the correct 4096-token cache value');
        assert.doesNotMatch(support, stale, 'support retained the incorrect 1 GiB baseline');
      }
    });
    if (level === 'advanced' && number === 19) gate(`${label} MoE softmax arithmetic`, () => {
      assert.match(course, locale.code === 'fr' ? /0,529;0,392;0,079/ : /0\.529,0\.392,0\.079/);
      assert.doesNotMatch(course, locale.code === 'fr' ? /0,47;0,38;0,15/ : /0\.47,0\.38,0\.15/);
    });
  }
  gate(`${locale.code} non-identical answer keys`, () => assert.ok(new Set(keySequences).size >= 6, 'too few distinct quiz key sequences'));
  gate(`${locale.code} session-authored solved variants`, () => assert.equal(new Set(variantSolutions).size, 13, 'solved exercise variants are not unique by session'));
}

if (failures.length) {
  console.error(`Curriculum product-quality gate failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log('Curriculum product-quality gate passed: depth, canonical layout, Marp, pedagogy, exercises, and assessment patterns.');
