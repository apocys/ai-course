#!/usr/bin/env node
/**
 * sync-en-illustrations.js
 *
 * The French beginner decks reference 35 generated illustrations via
 *   ![bg right:40%](../../../assets/<level>/<session>/<slug>.png)
 * while their English counterparts under canonical/en/ still carry the
 * original "[Image: ...]" placeholders from the authoring pass.
 *
 * The images are language-neutral (no text is rendered inside them, verified
 * when they were generated), so English reuses the exact same asset files.
 * No image generation, no cost.
 *
 * Substitution is POSITIONAL: the Nth placeholder in the English deck maps to
 * the Nth image reference in the French deck. That is only safe if the decks
 * agree on both the count AND the slide index of every image, so this script
 * verifies both and refuses to touch a deck that disagrees.
 *
 * Usage: node scripts/sync-en-illustrations.js [--check]
 *   --check  report only, exit 1 if any English placeholder remains
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const CHECK_ONLY = process.argv.includes('--check');

const IMAGE_REF = /!\[[^\]]*\]\([^)]*\)/g;
const PLACEHOLDER = /\[Image\s*:[^\]]*\]/g;

// Slide index of each match, so we can prove FR and EN put images on the same
// slides before substituting positionally.
function slideIndices(text, regex) {
  const out = [];
  for (const m of text.matchAll(regex)) {
    out.push(text.slice(0, m.index).split(/^---$/m).length);
  }
  return out;
}

function deckPairs() {
  const out = [];
  for (const level of LEVELS) {
    const dir = path.join(ROOT, level);
    if (!fs.existsSync(dir)) continue;
    for (const sess of fs.readdirSync(dir).filter(d => d.startsWith('session-')).sort()) {
      const fr = path.join(dir, sess, 'slides', 'slides.md');
      const en = path.join(ROOT, 'canonical', 'en', level, sess, 'slides', 'slides.md');
      if (fs.existsSync(fr) && fs.existsSync(en)) out.push({ level, sess, fr, en });
    }
  }
  return out;
}

let scanned = 0, changed = 0, replaced = 0;
const problems = [];
const remaining = [];

for (const { level, sess, fr, en } of deckPairs()) {
  scanned++;
  const frSrc = fs.readFileSync(fr, 'utf8');
  const enSrc = fs.readFileSync(en, 'utf8');

  const refs = frSrc.match(IMAGE_REF) || [];
  const holes = enSrc.match(PLACEHOLDER) || [];
  if (!holes.length) continue;

  const rel = `${level}/${sess}`;

  if (CHECK_ONLY) { remaining.push(`${rel}: ${holes.length} placeholder(s)`); continue; }

  if (refs.length !== holes.length) {
    problems.push(`${rel}: FR has ${refs.length} image refs but EN has ${holes.length} placeholders`);
    continue;
  }

  const frIdx = slideIndices(frSrc, IMAGE_REF);
  const enIdx = slideIndices(enSrc, PLACEHOLDER);
  const misaligned = frIdx.filter((v, i) => v !== enIdx[i]);
  if (misaligned.length) {
    problems.push(`${rel}: image slide positions differ (FR ${frIdx.join(',')} vs EN ${enIdx.join(',')})`);
    continue;
  }

  let i = 0;
  // English decks live two directories deeper (canonical/en/<level>/<sess>/slides)
  // than French ones (<level>/<sess>/slides), so a relative asset path copied
  // verbatim from French resolves to canonical/en/assets/... and 404s. Rewrite
  // each local path relative to the English deck's own directory.
  const enDir = path.dirname(en);
  const frDir = path.dirname(fr);
  const fixed = enSrc.replace(PLACEHOLDER, () => {
    const ref = refs[i++];
    return ref.replace(/\(([^)]*)\)/, (whole, target) => {
      if (/^(https?:|data:|\/)/.test(target)) return whole;
      const abs = path.resolve(frDir, target);
      let rebased = path.relative(enDir, abs).split(path.sep).join('/');
      if (!rebased.startsWith('.')) rebased = './' + rebased;
      return `(${rebased})`;
    });
  });

  // Every asset the substitution introduces must actually exist on disk.
  const missing = [];
  for (const m of fixed.matchAll(IMAGE_REF)) {
    const target = /\(([^)]*)\)/.exec(m[0])[1];
    if (/^https?:/.test(target)) continue;
    const abs = path.resolve(path.dirname(en), target);
    if (!fs.existsSync(abs)) missing.push(target);
  }
  if (missing.length) {
    problems.push(`${rel}: ${missing.length} asset(s) not found from the English path, e.g. ${missing[0]}`);
    continue;
  }

  if ((fixed.match(PLACEHOLDER) || []).length) {
    problems.push(`${rel}: placeholders remain after substitution`);
    continue;
  }

  fs.writeFileSync(en, fixed, 'utf8');
  changed++;
  replaced += holes.length;
  console.log(`synced canonical/en/${rel}: ${holes.length} illustration(s)`);
}

if (CHECK_ONLY) {
  console.log(`\nScanned ${scanned} deck pairs; ${remaining.length} deck(s) with placeholders.`);
  if (remaining.length) {
    console.log('\nOutstanding:');
    remaining.forEach(p => console.log('  - ' + p));
    process.exit(1);
  }
  console.log('✅ No English illustration placeholders.');
} else {
  console.log(`\nScanned ${scanned} deck pairs; synced ${changed} deck(s), ${replaced} illustration(s).`);
  if (problems.length) {
    console.log('\nOutstanding:');
    problems.forEach(p => console.log('  - ' + p));
    process.exit(1);
  }
  console.log('✅ English illustrations synced.');
}
