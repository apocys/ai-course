#!/usr/bin/env node
'use strict';
/**
 * Deck content audit — scans every slides.md / slides.html pair and reports
 * concrete, fixable defects. Read-only: prints findings, changes nothing.
 *
 * Checks per slide:
 *   notes-visible   presenter notes rendered as visible text (must be HTML comments)
 *   placeholder     leftover "[Image: ...]" / TODO / lorem text
 *   glued-fence     ``` glued to prose (silently swallows slide separators)
 *   overflow        slide body far too dense to read when projected
 *   no-heading      slide with body text but no heading
 *   empty           slide with (almost) no content
 *   fr-residue      French strings left inside an English deck
 *   fr-in-code      French text inside a code block / diagram in an English deck
 *   guillemet       orphan « or » left by the translation pass
 *   broken-img      image reference whose asset file does not exist
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const FENCE_OK = /^```([A-Za-z0-9][A-Za-z0-9_+-]*)?\s*$/;

// Words that are legitimately identical or common in EN technical prose.
const FR_ALLOW = new Set(['note', 'notes', 'attention', 'important', 'transition', 'question',
  'questions', 'sessions', 'session', 'format', 'source', 'sources', 'documents', 'document',
  'contexts', 'contexte', 'agent', 'agents', 'machine', 'simple', 'possible', 'exercise']);
const FR_MARKERS = /\b(?:le|la|les|des|une|un[e]?|est|sont|pour|avec|dans|vous|nous|qui|que|plus|mais|sur|par|pas|ce[st]?|leur|être|faire|c'est|d'un|d'une|l'|qu'il)\b/gi;

function decks() {
  const out = [];
  for (const [locale, base] of [['fr', ROOT], ['en', path.join(ROOT, 'canonical/en')]]) {
    for (const level of LEVELS) {
      const dir = path.join(base, level);
      if (!fs.existsSync(dir)) continue;
      for (const sess of fs.readdirSync(dir).filter(d => d.startsWith('session-')).sort()) {
        const md = path.join(dir, sess, 'slides', 'slides.md');
        const html = path.join(dir, sess, 'slides', 'slides.html');
        if (fs.existsSync(md)) out.push({ locale, level, sess, md, html });
      }
    }
  }
  return out;
}

function splitSlides(src) {
  // Drop YAML frontmatter, then split on '---' separators that sit outside
  // fenced code. Marp treats the frontmatter terminator as the first slide
  // boundary, so stripping it first keeps slide numbers aligned with Marp's.
  const body = src.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '');
  const slides = [];
  let cur = [], inFence = false;
  for (const line of body.split('\n')) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (!inFence && /^---\s*$/.test(line)) { slides.push(cur.join('\n')); cur = []; continue; }
    cur.push(line);
  }
  slides.push(cur.join('\n'));
  return slides;
}

// Text a learner actually sees: strip comments, fences, images, notes.
function visibleText(slide) {
  return slide
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ');
}

const findings = [];
function add(deck, slideNo, kind, detail) {
  findings.push({ deck: `${deck.locale}/${deck.level}/${deck.sess}`, slide: slideNo, kind, detail });
}

for (const deck of decks()) {
  const src = fs.readFileSync(deck.md, 'utf8');
  const slides = splitSlides(src);

  slides.forEach((slide, i) => {
    const no = i + 1;
    const vis = visibleText(slide);
    const words = (vis.match(/[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9''/-]*/g) || []);

    // visible presenter notes
    for (const m of slide.matchAll(/^\s*>\s*\*{0,2}(?:Notes?|Speaker notes?|Instructor notes?|Notes orateur|Notes formateur)/gim)) {
      add(deck, no, 'notes-visible', m[0].trim().slice(0, 60));
    }
    // placeholders
    for (const m of vis.matchAll(/\[Image\s*:[^\]]*\]|\bTODO\b|\bTBD\b|lorem ipsum|\bFIXME\b|\bXXX\b/gi)) {
      add(deck, no, 'placeholder', m[0].slice(0, 70));
    }
    // glued fences
    for (const line of slide.split('\n')) {
      if (line.includes('```') && !FENCE_OK.test(line.trim())) {
        add(deck, no, 'glued-fence', line.trim().slice(0, 70));
      }
    }
    // density / emptiness
    const headings = (slide.match(/^#{1,3}\s+\S/gm) || []).length;
    if (words.length > 165) add(deck, no, 'overflow', `${words.length} visible words`);
    if (words.length === 0 && !/!\[/.test(slide) && slide.trim()) add(deck, no, 'empty', 'no visible content');
    if (headings === 0 && words.length > 25) add(deck, no, 'no-heading', `${words.length} words, no heading`);

    // French residue in English decks
    if (deck.locale === 'en') {
      const hits = [...new Set((vis.match(FR_MARKERS) || []).map(w => w.toLowerCase()))]
        .filter(w => !FR_ALLOW.has(w));
      if (hits.length >= 3) add(deck, no, 'fr-residue', hits.slice(0, 6).join(' '));

      // French inside code blocks / ASCII diagrams (invisible to the check above,
      // which strips fences — but learners still read it on the projected slide).
      for (const fence of slide.match(/```[\s\S]*?```/g) || []) {
        for (const line of fence.split('\n')) {
          if (/^```/.test(line.trim())) continue;
          const fr = [...new Set((line.match(FR_MARKERS) || []).map(w => w.toLowerCase()))]
            .filter(w => !FR_ALLOW.has(w));
          const accents = /[àâçéèêëîïôûùÿœ]/i.test(line);
          if (fr.length >= 2 || (accents && fr.length >= 1)) {
            add(deck, no, 'fr-in-code', line.trim().slice(0, 70));
          }
        }
      }

      // orphan guillemets left by the translation pass
      for (const line of slide.split('\n')) {
        const o = (line.match(/«/g) || []).length, c = (line.match(/»/g) || []).length;
        if (o !== c) add(deck, no, 'guillemet', line.trim().slice(0, 70));
      }
    }

    // broken image references
    for (const m of slide.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
      const ref = m[1].split(/\s+/)[0];
      if (/^https?:/.test(ref)) continue;
      const abs = path.resolve(path.dirname(deck.md), ref);
      if (!fs.existsSync(abs)) add(deck, no, 'broken-img', ref.slice(-60));
    }
  });
}

const byKind = {};
for (const f of findings) (byKind[f.kind] ||= []).push(f);

console.log(`decks scanned: ${decks().length}`);
console.log(`findings: ${findings.length}\n`);
for (const kind of Object.keys(byKind).sort((a, b) => byKind[b].length - byKind[a].length)) {
  const list = byKind[kind];
  console.log(`## ${kind} (${list.length})`);
  const perDeck = {};
  for (const f of list) (perDeck[f.deck] ||= []).push(f);
  for (const d of Object.keys(perDeck).sort().slice(0, 12)) {
    const items = perDeck[d];
    console.log(`   ${d}: ${items.length}  e.g. slide ${items[0].slide} — ${items[0].detail}`);
  }
  if (Object.keys(perDeck).length > 12) console.log(`   … +${Object.keys(perDeck).length - 12} more decks`);
  console.log('');
}
fs.writeFileSync('/tmp/deck-audit.json', JSON.stringify(findings, null, 1));
