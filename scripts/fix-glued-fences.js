#!/usr/bin/env node
/**
 * fix-glued-fences.js
 *
 * The English translation pass (canonical/en) dropped the newlines around code
 * fences, producing lines like:
 *
 *   Three **required** fields: `model`, `max_tokens`, `messages````bash
 *   ```⚠ Volatile model names — always check docs.anthropic.com
 *   ````output_tokens == max_tokens` → suspicion of truncation
 *
 * Marp then reads the ``` as inline code, never opens a real code block, and
 * swallows the `---` slide separators that follow. Result: English decks
 * collapse from ~32 slides to ~7.
 *
 * Splitting rule (a 4+ backtick run is a fence PLUS an adjacent inline-code
 * delimiter, and which side the extra backtick belongs to depends on fence
 * state):
 *   - outside a fence -> the fence is the LAST 3 backticks of the run; any
 *     extra leading backticks close inline code in the preceding prose.
 *   - inside a fence  -> the fence is the FIRST 3 backticks of the run; any
 *     extra trailing backticks open inline code in the following prose.
 *
 * Usage: node scripts/fix-glued-fences.js [--check]
 *   --check  report only, exit 1 if any glued fence remains (CI gate)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const CHECK_ONLY = process.argv.includes('--check');

// A fence's info string must START with an alphanumeric. Allowing '-' to lead
// makes "```---" (a closing fence glued to a slide separator) look like a
// fence with language "---", which silently hid 9 real defects.
const FENCE_OK = /^```([A-Za-z0-9][A-Za-z0-9_+-]*)?\s*$/;

function deckPaths() {
  const out = [];
  for (const base of [ROOT, path.join(ROOT, 'canonical', 'en')]) {
    for (const level of LEVELS) {
      const dir = path.join(base, level);
      if (!fs.existsSync(dir)) continue;
      for (const sess of fs.readdirSync(dir).filter(d => d.startsWith('session-')).sort()) {
        const md = path.join(dir, sess, 'slides', 'slides.md');
        if (fs.existsSync(md)) out.push(md);
      }
    }
  }
  return out;
}

function isGlued(line) {
  return line.includes('```') && !FENCE_OK.test(line);
}

function pushProse(out, text) {
  const t = text.replace(/\s+$/, '');
  if (t.trim()) out.push(t);
}

// Third glue variant: a slide separator glued to the heading that follows it,
// e.g. "---# Slide 8 — Strategy 1: summary". Marp reads that as an <h1> whose
// text starts with "---", so the slide break never happens and the deck loses
// a slide. Split into "---", blank line, heading.
const SEP_HEADING_GLUE = /^---(#{1,6}\s.*)$/m;

function splitSeparatorHeading(src) {
  const out = [];
  let inFence = false;
  for (const line of src.split('\n')) {
    if (/^```/.test(line)) { inFence = !inFence; out.push(line); continue; }
    const m = !inFence && SEP_HEADING_GLUE.exec(line);
    if (m) {
      out.push('---', '', m[1]);
      continue;
    }
    out.push(line);
  }
  return out.join('\n');
}

function fixText(src) {
  const out = [];
  let inFence = false;

  for (const line of src.split('\n')) {
    if (!isGlued(line)) {
      if (FENCE_OK.test(line)) inFence = !inFence;
      out.push(line);
      continue;
    }

    let rest = line;
    while (true) {
      const idx = rest.indexOf('```');
      if (idx === -1) { pushProse(out, rest); break; }

      let start = idx;
      while (start > 0 && rest[start - 1] === '`') start--;
      let end = idx;
      while (end < rest.length && rest[end] === '`') end++;
      const runLen = end - start;

      let before, after, fenceLang = '';
      if (!inFence) {
        before = rest.slice(0, start + (runLen - 3));
        after = rest.slice(end);
        const m = after.match(/^([A-Za-z0-9][A-Za-z0-9_+-]*)/);
        if (m) { fenceLang = m[1]; after = after.slice(m[1].length); }
      } else {
        before = rest.slice(0, start);
        after = rest.slice(start + 3);
      }

      pushProse(out, before);
      // Blank line before an OPENING fence keeps Marp's block parsing intact.
      // Never before a closing fence: that would add a stray blank line inside
      // the rendered code block.
      if (!inFence && out.length && out[out.length - 1].trim() !== '') out.push('');
      out.push('```' + fenceLang);
      inFence = !inFence;
      if (!inFence) out.push(''); // blank line after a closing fence
      rest = after;
      if (!rest.includes('```')) { pushProse(out, rest); break; }
    }
  }
  return out.join('\n');
}

let scanned = 0, changed = 0, problems = [];
for (const md of deckPaths()) {
  scanned++;
  const src = fs.readFileSync(md, 'utf8');
  const lines = src.split('\n');
  const bad = lines.filter(isGlued);
  const gluedHeadings = [];
  {
    let inFence = false;
    for (const l of lines) {
      if (/^```/.test(l)) { inFence = !inFence; continue; }
      if (!inFence && SEP_HEADING_GLUE.test(l)) gluedHeadings.push(l);
    }
  }
  if (!bad.length && !gluedHeadings.length) continue;
  const rel = path.relative(ROOT, md);
  const detail = [
    bad.length ? `${bad.length} glued fence line(s)` : null,
    gluedHeadings.length ? `${gluedHeadings.length} separator/heading glue` : null,
  ].filter(Boolean).join(', ');

  if (CHECK_ONLY) { problems.push(`${rel}: ${detail}`); continue; }

  const fixed = splitSeparatorHeading(fixText(src));
  const stillBad = fixed.split('\n').filter(isGlued);
  const fenceCount = (fixed.match(/^```/gm) || []).length;
  if (fenceCount % 2 !== 0) { problems.push(`${rel}: UNBALANCED fences after fix (${fenceCount})`); continue; }
  if (stillBad.length) { problems.push(`${rel}: ${stillBad.length} unresolved`); continue; }
  if (SEP_HEADING_GLUE.test(fixed)) { problems.push(`${rel}: separator/heading glue unresolved`); continue; }

  fs.writeFileSync(md, fixed, 'utf8');
  changed++;
  console.log(`fixed ${rel}: ${detail}`);
}

console.log(`\nScanned ${scanned} decks; ${CHECK_ONLY ? 'flagged' : 'fixed'} ${CHECK_ONLY ? problems.length : changed}.`);
if (problems.length) {
  console.log('\nOutstanding:');
  problems.forEach(p => console.log('  - ' + p));
  process.exit(1);
}
console.log('✅ No glued code fences or separator/heading glue.');
