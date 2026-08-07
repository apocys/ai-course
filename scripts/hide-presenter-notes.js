#!/usr/bin/env node
'use strict';
/**
 * Convert visible presenter-note blockquotes into hidden Marp HTML comments.
 *
 *   > Notes: ...              ->  <!-- Notes: ... -->
 *   > **Speaker notes:** ...  ->  <!-- Speaker notes: ... -->
 *
 * Handles multi-line blockquotes (continuation lines and lazy continuation).
 * Never touches quotes inside fenced code blocks, and never touches a
 * blockquote that is NOT a presenter note (real pull-quotes stay visible).
 *
 * Usage: node scripts/hide-presenter-notes.js [--dry] [path ...]
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const DRY = process.argv.includes('--dry');
const NOTE_RE = /^(\s*)>\s*\**\s*(Notes?|Speaker notes?|Instructor notes?|Notes orateur|Notes formateur)\**\s*:?\s*\**\s*:?\s*(.*)$/i;

function targets() {
  const explicit = process.argv.slice(2).filter(a => !a.startsWith('--'));
  if (explicit.length) return explicit.map(p => path.resolve(p));
  const out = [];
  for (const base of [ROOT, path.join(ROOT, 'canonical/en')]) {
    for (const level of ['beginner', 'intermediate', 'advanced']) {
      const dir = path.join(base, level);
      if (!fs.existsSync(dir)) continue;
      for (const sess of fs.readdirSync(dir).filter(d => d.startsWith('session-'))) {
        const md = path.join(dir, sess, 'slides', 'slides.md');
        if (fs.existsSync(md)) out.push(md);
      }
    }
  }
  return out;
}

function convert(src) {
  const lines = src.split('\n');
  const out = [];
  let inFence = false, changed = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) { inFence = !inFence; out.push(line); continue; }
    if (inFence) { out.push(line); continue; }

    const m = line.match(NOTE_RE);
    if (!m) { out.push(line); continue; }

    // Collect the whole blockquote: following '>' lines, plus lazy
    // continuation lines (non-blank, not a new block/heading/separator).
    const parts = [`${m[2]}: ${m[3]}`.trim()];
    let j = i + 1;
    for (; j < lines.length; j++) {
      const nxt = lines[j];
      if (/^\s*>/.test(nxt)) { parts.push(nxt.replace(/^\s*>\s?/, '').trim()); continue; }
      if (nxt.trim() === '' || /^\s*(#|---|```|[-*+]\s|\d+\.\s|\|)/.test(nxt)) break;
      parts.push(nxt.trim()); // lazy continuation
    }

    let text = parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
    text = text.replace(/^\*+|\*+$/g, '').trim();
    // A comment must not contain '--' (illegal inside an HTML comment).
    text = text.replace(/--+/g, '—');

    out.push(`${m[1]}<!-- ${text} -->`);
    changed++;
    i = j - 1;
  }
  return { text: out.join('\n'), changed };
}

let files = 0, total = 0;
for (const file of targets()) {
  const src = fs.readFileSync(file, 'utf8');
  const { text, changed } = convert(src);
  if (!changed) continue;

  // Safety: converting notes must not change the slide count.
  const count = s => s.replace(/```[\s\S]*?```/g, '').split(/\n---\s*\n/).length;
  if (count(src) !== count(text)) {
    console.error(`SKIP (slide count would change): ${path.relative(ROOT, file)}`);
    continue;
  }
  if (/<!--[^>]*<!--/.test(text)) {
    console.error(`SKIP (nested comment): ${path.relative(ROOT, file)}`);
    continue;
  }

  files++; total += changed;
  console.log(`${changed.toString().padStart(3)}  ${path.relative(ROOT, file)}`);
  if (!DRY) fs.writeFileSync(file, text, 'utf8');
}
console.log(`\n${DRY ? '[dry] ' : ''}${total} presenter notes hidden across ${files} files`);
