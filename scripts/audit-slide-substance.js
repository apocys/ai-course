#!/usr/bin/env node
/**
 * audit-slide-substance.js
 *
 * Catches HOLLOW decks that structural gates wave through.
 *
 * The existing gates ask "does a prompt exist? does a notes block exist? is the
 * layout canonical?" — all of which templated filler satisfies perfectly.
 * This one asks whether the content is actually SUBSTANTIVE and VARIED.
 *
 * Usage:  node scripts/audit-slide-substance.js [--json] [--strict]
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];

// A deck that teaches something concrete should show, not just assert.
const THRESHOLDS = {
  minDistinctPromptRatio: 0.55, // distinct learner prompts / total prompts
  maxNotesEchoRatio: 0.20,      // notes that merely restate the slide body
  minSubstanceMarkers: 3,       // code blocks + tables + diagrams, per deck
  maxCrossDeckTwinRatio: 0.30,  // identical prose lines shared with sibling decks
};

function listDecks() {
  const decks = [];
  for (const level of LEVELS) {
    const dir = path.join(ROOT, level);
    if (!fs.existsSync(dir)) continue;
    for (const s of fs.readdirSync(dir).filter(d => d.startsWith('session-')).sort()) {
      const md = path.join(dir, s, 'slides', 'slides.md');
      if (fs.existsSync(md)) decks.push({ id: `${level}/${s}`, level, md });
    }
  }
  return decks;
}

function slideBlocks(src) {
  return src.split(/\n---\n/).map(b => b.trim()).filter(Boolean);
}

function normalize(s) {
  return s.replace(/\s+/g, ' ').trim().toLowerCase();
}

/**
 * Learner prompts appear in two shapes across the corpus:
 *   1. inline:      **Label — Slide title :** body text
 *   2. check slide: a "# Contrôle — X" / "# Check — X" heading whose body is a
 *                   blockquote holding the question.
 * Both must be counted. If only shape 1 were extracted, a deck that moved its
 * prompts into check slides would score a vacuous 1.0 prompt-variety and the
 * template defect could return unnoticed.
 */
function extractPrompts(src) {
  const out = [];
  const re = /\*\*([^*]{2,60}?)\s*[—-]\s*[^*:]{2,90}?\s*:\*\*([^\n]+)/g;
  let m;
  while ((m = re.exec(src))) out.push({ label: m[1].trim(), body: normalize(m[2]) });

  for (const block of slideBlocks(src)) {
    if (!/^#\s+(Contrôle|Check)\s*[—-]/m.test(block)) continue;
    const quoted = block
      .split('\n')
      .filter(line => /^>\s*\S/.test(line))
      .map(line => normalize(line.replace(/^>\s*/, '')))
      .join(' ')
      .trim();
    if (quoted) out.push({ label: 'check', body: quoted });
  }
  return out;
}

function extractNotes(block) {
  const m = block.match(/<!--\s*Notes[^:]*:(.*?)-->/s);
  return m ? normalize(m[1]) : null;
}

function bodyText(block) {
  return block
    .replace(/<!--.*?-->/gs, '')
    .replace(/^#.*$/gm, '')
    .replace(/\*\*[^*]+\*\*[^\n]*/g, '')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 40);
}

function substanceMarkers(src) {
  // A deck earns "substance" by showing something concrete, not by asserting it.
  // Technical decks show code/tables/diagrams; non-technical decks show quoted
  // artefacts (real headlines, learner answers) and explicit visual directions.
  // Counting only the technical forms punished well-rated beginner decks, so
  // every mode of *showing* counts here.
  const code = (src.match(/```/g) || []).length / 2;
  const tableRows = (src.match(/^\s*\|/gm) || []).length;
  const diagram = (src.match(/[┌└│├─┐┘┬┴┼]/g) || []).length;
  const quotes = (src.match(/^>/gm) || []).length;
  const visuals = (src.match(/\*\*Visuel/g) || []).length;
  const images = (src.match(/!\[/g) || []).length;

  const tables = tableRows >= 3 ? Math.floor(tableRows / 3) : 0;
  const diagrams = diagram >= 12 ? 1 : 0;
  // Quotes and visual directions are cheaper signals than a code block, so they
  // are discounted: it takes several to equal one worked artefact.
  const quoted = Math.floor(quotes / 4);
  const visualDirections = Math.floor(visuals / 4);

  return {
    code,
    tables,
    diagrams,
    quotes: quoted,
    visuals: visualDirections,
    images,
    total: code + tables + diagrams + quoted + visualDirections + images,
  };
}

function analyze(deck, siblingProse) {
  const src = fs.readFileSync(deck.md, 'utf8');
  const blocks = slideBlocks(src);

  const prompts = extractPrompts(src);
  const distinct = new Set(prompts.map(p => p.body));
  const distinctPromptRatio = prompts.length ? distinct.size / prompts.length : 1;

  let notesTotal = 0;
  let notesEcho = 0;
  for (const b of blocks) {
    const note = extractNotes(b);
    if (!note) continue;
    notesTotal += 1;
    const echoed = bodyText(b).some(line => {
      const probe = normalize(line).slice(0, 60);
      return probe.length > 30 && note.includes(probe);
    });
    if (echoed) notesEcho += 1;
  }
  const notesEchoRatio = notesTotal ? notesEcho / notesTotal : 0;

  const prose = new Set(
    src.split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 60 && !/^[#\-*`<]/.test(l))
      .map(normalize)
  );
  let twins = 0;
  for (const line of prose) if ((siblingProse.get(line) || 0) > 1) twins += 1;
  const crossDeckTwinRatio = prose.size ? twins / prose.size : 0;

  const markers = substanceMarkers(src);

  const failures = [];
  if (prompts.length >= 6 && distinctPromptRatio < THRESHOLDS.minDistinctPromptRatio)
    failures.push(`only ${distinct.size} distinct prompts across ${prompts.length} instances (ratio ${distinctPromptRatio.toFixed(2)} < ${THRESHOLDS.minDistinctPromptRatio})`);
  if (notesEchoRatio > THRESHOLDS.maxNotesEchoRatio)
    failures.push(`${notesEcho}/${notesTotal} speaker notes merely restate the slide body (${(notesEchoRatio * 100).toFixed(0)}%)`);
  if (markers.total < THRESHOLDS.minSubstanceMarkers)
    failures.push(`only ${markers.total} substance markers (code=${markers.code} tables=${markers.tables} diagrams=${markers.diagrams} quotes=${markers.quotes} visuals=${markers.visuals} images=${markers.images}); needs >= ${THRESHOLDS.minSubstanceMarkers}`);
  if (crossDeckTwinRatio > THRESHOLDS.maxCrossDeckTwinRatio)
    failures.push(`${(crossDeckTwinRatio * 100).toFixed(0)}% of prose lines are duplicated in sibling decks`);

  return {
    id: deck.id,
    slides: blocks.length,
    prompts: prompts.length,
    distinctPrompts: distinct.size,
    distinctPromptRatio: +distinctPromptRatio.toFixed(2),
    notesEchoRatio: +notesEchoRatio.toFixed(2),
    substance: markers.total,
    crossDeckTwinRatio: +crossDeckTwinRatio.toFixed(2),
    failures,
  };
}

function main() {
  const json = process.argv.includes('--json');
  const decks = listDecks();

  // Build a cross-deck prose frequency map so we can spot copy-paste twins.
  const siblingProse = new Map();
  for (const d of decks) {
    const src = fs.readFileSync(d.md, 'utf8');
    const seen = new Set(
      src.split('\n')
        .map(l => l.trim())
        .filter(l => l.length > 60 && !/^[#\-*`<]/.test(l))
        .map(normalize)
    );
    for (const line of seen) siblingProse.set(line, (siblingProse.get(line) || 0) + 1);
  }

  const results = decks.map(d => analyze(d, siblingProse));
  const bad = results.filter(r => r.failures.length);

  if (json) {
    console.log(JSON.stringify({ decks: results.length, failing: bad.length, results }, null, 2));
  } else {
    console.log(`decks scanned: ${results.length}`);
    console.log(`decks failing substance audit: ${bad.length}\n`);
    const w = Math.max(...results.map(r => r.id.length));
    console.log(`${'deck'.padEnd(w)}  slides  prompt-var  notes-echo  substance  twins`);
    for (const r of results) {
      const flag = r.failures.length ? ' ❌' : ' ✅';
      console.log(
        `${r.id.padEnd(w)}  ${String(r.slides).padStart(6)}  ${String(r.distinctPromptRatio).padStart(10)}  ` +
        `${String(r.notesEchoRatio).padStart(10)}  ${String(r.substance).padStart(9)}  ${String(r.crossDeckTwinRatio).padStart(5)}${flag}`
      );
    }
    if (bad.length) {
      console.log('\n--- failures ---');
      for (const r of bad) {
        console.log(`\n${r.id}`);
        for (const f of r.failures) console.log(`   • ${f}`);
      }
    }
  }

  if (process.argv.includes('--strict') && bad.length) process.exit(1);
}

if (require.main === module) main();
module.exports = { analyze, listDecks, THRESHOLDS };
