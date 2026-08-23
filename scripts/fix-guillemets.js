#!/usr/bin/env node
'use strict';
/**
 * Repair French guillemets left behind by the EN translation pass.
 *
 * The translator rewrote the opening « as a curly “ but left the closing »,
 * producing lines like:   “what does it do?” »
 *
 * Rule: only touch a » when the line has NO matching «. A genuine « … » pair
 * (still-French sample text inside a code block) is left alone.
 *
 * Usage: node scripts/fix-guillemets.js [--dry]
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const DRY = process.argv.includes('--dry');

function decks() {
  const out = [];
  for (const level of ['beginner', 'intermediate', 'advanced']) {
    const dir = path.join(ROOT, 'canonical/en', level);
    if (!fs.existsSync(dir)) continue;
    for (const s of fs.readdirSync(dir).filter(d => d.startsWith('session-')).sort()) {
      const md = path.join(dir, s, 'slides', 'slides.md');
      if (fs.existsSync(md)) out.push(md);
    }
  }
  return out;
}

let files = 0, total = 0;
for (const file of decks()) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let n = 0;
  const next = lines.map(line => {
    if (!line.includes('»') || line.includes('«')) return line;

    let out = line;
    // 1) closing » directly after an already-converted closing quote: ”  » -> ”
    out = out.replace(/([”"])\s*»/g, '$1');
    // 2) » right after sentence punctuation inside a quote: . »  -> .”
    out = out.replace(/([.!?,;:])\s*»/g, '$1”');
    // 3) any remaining bare » -> ”
    out = out.replace(/\s*»/g, '”');

    if (out !== line) n++;
    return out;
  });

  if (!n) continue;
  files++; total += n;
  console.log(`${String(n).padStart(3)}  ${path.relative(ROOT, file)}`);
  if (!DRY) fs.writeFileSync(file, next.join('\n'), 'utf8');
}
console.log(`\n${DRY ? '[dry] ' : ''}${total} lines repaired across ${files} decks`);
