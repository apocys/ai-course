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

const FRONTMATTER_LINES = [
  '---',
  'marp: true',
  'theme: spawnkit',
  'paginate: true',
  'author: "Yann Isola"',
];

// NOTE: do NOT put `lang:` in the Marp frontmatter. Marp promotes it to a
// per-slide directive and stamps data-lang="…" + --lang:…; on every <section>,
// which rewrites all 86 decks byte-for-byte and trips the immutable-bytes
// gates. The document language is set by post-render replacement instead.
function frontmatter() {
  return [...FRONTMATTER_LINES, '---', ''].join('\n');
}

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
  return frontmatter() + body;
}

// Each entry: [directory containing session-* dirs, marp lang, isEnglish]
const DECK_ROOTS = [
  ...LEVELS.map(l => [path.join(ROOT, l), 'fr-FR', false, l]),
  ...LEVELS.map(l => [path.join(ROOT, 'canonical', 'en', l), 'en', true, l]),
];

// canonical/en decks carry a fixed reciprocal-locale pill back to the French
// deck. tests/course-quality.test.js asserts both `lang="en"` and
// `hreflang="fr"` on every English support, so re-inject it after marp render.
function localeSwitch(level, sess) {
  return `<a class="locale-switch" hreflang="fr" href="/fr/${level}/${sess}/slides/slides.html"`
    + ` style="position:fixed;z-index:9999;right:1rem;top:1rem;padding:.55rem .85rem;border-radius:999px;`
    + `background:#fff;color:#0f7a6c;border:2px solid #0f7a6c;font:700 14px system-ui;text-decoration:none">Français</a>`;
}

let built = 0, normalizedNew = 0, kept = 0, errors = [];

for (const [levelDir, htmlLang, isEnglish, levelName] of DECK_ROOTS) {
  const level = path.relative(ROOT, levelDir);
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
      // marp-cli derives the document language from the SYSTEM locale (here
      // fr_FR), not from a fixed en-US, so we must rewrite the <html> tag by
      // pattern rather than string-matching a hardcoded 'en-US'. Only the
      // <html> tag is touched: per-<section> lang attributes are left as marp
      // emitted them, which keeps the rendered bytes stable for the immutable
      // French baseline manifest.
      const rendered = fs.readFileSync(htmlPath, 'utf8');
      let out = rendered.replace(/(<html\b[^>]*?)\blang="[^"]*"/i, `$1lang="${htmlLang}"`);
      if (isEnglish) out = out.replace('<body>', `<body>${localeSwitch(levelName, sess)}`);
      fs.writeFileSync(htmlPath, out, 'utf8');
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
