#!/usr/bin/env node
/**
 * build-slides.js — Applied AI course
 * 1. Normalizes every slides.md so it is a valid Marp deck using the shared SpawnKit theme.
 *    - Writes a normalized copy to <session>/slides/.slides.marp.md (source .md is left untouched).
 *    - Decks WITHOUT `marp: true` frontmatter get a frontmatter block prepended.
 *    - Decks WITH existing frontmatter are rewritten to use theme: spawnkit (keeps their body).
 * 2. Renders each normalized deck to <session>/slides/slides.html via marp-cli.
 *
 * Usage: node build-slides.js [--pdf]
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = __dirname;
const THEME = path.join(ROOT, 'themes', 'spawnkit.css');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const WANT_PDF = process.argv.includes('--pdf');

const FRONTMATTER = [
  '---',
  'marp: true',
  'theme: spawnkit',
  'paginate: true',
  'author: "Yann Isola"',
  '---',
  '',
].join('\n');

function hasMarpFrontmatter(src) {
  return /^---\s*\n[\s\S]*?\bmarp:\s*true\b[\s\S]*?\n---/.test(src);
}

/** Strip an existing frontmatter block (first --- ... --- at top) and return the body. */
function stripFrontmatter(src) {
  const m = src.match(/^---\s*\n[\s\S]*?\n---\s*\n?/);
  return m ? src.slice(m[0].length) : src;
}

function normalize(src) {
  const body = hasMarpFrontmatter(src) ? stripFrontmatter(src) : src;
  return FRONTMATTER + body;
}

let built = 0, normalizedNew = 0, kept = 0, errors = [];

for (const level of LEVELS) {
  const levelDir = path.join(ROOT, level);
  if (!fs.existsSync(levelDir)) continue;
  const sessions = fs.readdirSync(levelDir).filter(d => d.startsWith('session-')).sort();

  for (const sess of sessions) {
    const mdPath = path.join(levelDir, sess, 'slides', 'slides.md');
    if (!fs.existsSync(mdPath)) continue;

    const src = fs.readFileSync(mdPath, 'utf8');
    if (hasMarpFrontmatter(src)) kept++; else normalizedNew++;

    const normPath = path.join(levelDir, sess, 'slides', '.slides.marp.md');
    fs.writeFileSync(normPath, normalize(src), 'utf8');

    const htmlPath = path.join(levelDir, sess, 'slides', 'slides.html');
    try {
      execFileSync('npx', [
        'marp', normPath,
        '--theme-set', THEME,
        '--html',
        '--allow-local-files',
        '-o', htmlPath,
      ], { cwd: ROOT, stdio: 'pipe' });
      // marp-cli defaults to en-US in this environment. The course decks are
      // French; fix the document metadata without injecting a per-slide lang
      // directive that creates noisy data-lang/style churn in every SVG.
      const rendered = fs.readFileSync(htmlPath, 'utf8');
      fs.writeFileSync(htmlPath, rendered.replaceAll('lang="en-US"', 'lang="fr-FR"'), 'utf8');
      built++;

      if (WANT_PDF) {
        const pdfPath = path.join(levelDir, sess, 'slides', 'slides.pdf');
        execFileSync('npx', ['marp', normPath, '--theme-set', THEME, '--allow-local-files', '--pdf', '-o', pdfPath],
          { cwd: ROOT, stdio: 'pipe' });
      }
    } catch (e) {
      errors.push(`${level}/${sess}: ${e.message.split('\n')[0]}`);
    }
  }
}

console.log(`Decks with existing frontmatter (kept body): ${kept}`);
console.log(`Decks normalized with new frontmatter:        ${normalizedNew}`);
console.log(`HTML decks rendered:                          ${built}${WANT_PDF ? ' (+PDF)' : ''}`);
if (errors.length) {
  console.log(`\nERRORS (${errors.length}):`);
  errors.forEach(e => console.log('  - ' + e));
  process.exit(1);
}
console.log('\n✅ All slide decks rendered.');
