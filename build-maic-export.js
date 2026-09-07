/**
 * build-maic-export.js — export the beginner track as OpenMAIC Stage documents.
 *
 * The site stays canonical: this reads the same markdown the HTML is built from
 * and emits `@openmaic/dsl` Stage JSON so a session can be *played* by a
 * multi-agent classroom. Nothing here mutates course content.
 *
 * The beginner track accumulated four question formats and three answer-key
 * formats over time. Rather than normalise the source (which would churn every
 * published page), the parser accepts all of them and refuses to guess: a
 * session whose key count does not match its question count fails loudly.
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const TRACK = 'beginner';
const OUT_DIR = path.join(ROOT, 'maic');
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/** Reuse build-quiz.js's battle-tested answer-key extractor verbatim. */
function loadExtractAnswerKey() {
  const src = fs.readFileSync(path.join(ROOT, 'build-quiz.js'), 'utf8');
  const start = src.indexOf('function extractAnswerKey');
  const end = src.indexOf('\nfunction ', start + 10);
  if (start === -1 || end <= start) {
    throw new Error('extractAnswerKey not found in build-quiz.js');
  }
  return new Function(`${src.slice(start, end)}; return extractAnswerKey;`)();
}
const extractAnswerKey = loadExtractAnswerKey();

/** Strip markdown emphasis/code/links down to the plain sentence. */
function plain(s) {
  return s
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]*)\*\*/g, '$1')
    .replace(/\*([^*]*)\*/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    // Heading and blockquote markers: some decks nest "#"/"###" inside a slide
    // body, where they would render as a literal "#" in the player. Handle both
    // line-start markers and ones left mid-string after joining wrapped lines.
    .replace(/^\s*#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/(^|[\s—·])#{1,6}\s+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Parse questions from a quiz markdown file. Handles the three heading styles
 * present in the track:
 *   ### Question 3            /  ### Question 3 — topic
 *   **3. Question text?**
 *   **Q3. Question text?**
 * Options are `- A) text` or `- A. text`.
 */
function parseQuestions(src) {
  const lines = src.split('\n');
  const found = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let num = null;
    let inlineText = null;

    let m = line.match(/^###\s+(?:Question|Q)\s*(\d+)\s*(?:[—–:-]\s*(.*))?$/i);
    if (m) {
      // A "### Question 4 → **C**" line belongs to the answer key, not the quiz.
      if (/→|=>/.test(line)) continue;
      num = parseInt(m[1], 10);
    }
    if (num === null) {
      m = line.match(/^\*\*Q?(\d+)[.)]\s*(.+?)\*\*\s*$/);
      if (m) { num = parseInt(m[1], 10); inlineText = m[2]; }
    }
    if (num === null) continue;

    // Question text: inline with the heading, or the next non-empty bold line.
    let text = inlineText;
    let j = i + 1;
    if (!text) {
      while (j < lines.length && !lines[j].trim()) j++;
      if (j < lines.length) {
        const t = lines[j].trim();
        if (/^-\s+[A-E][.)]/.test(t)) { text = plain(line.replace(/^###\s*/, '')); }
        else { text = plain(t); j++; }
      }
    }
    if (!text) continue;

    // Collect options until the next heading or a horizontal rule.
    const options = [];
    for (let k = j; k < lines.length; k++) {
      const t = lines[k].trim();
      if (!t) continue;
      if (/^(###|##|---)/.test(t) && options.length) break;
      if (/^\*\*Q?\d+[.)]/.test(t) && options.length) break;
      const om = t.match(/^-\s+\*{0,2}([A-E])\*{0,2}[.)]\*{0,2}\s+(.*)$/);
      if (om) { options.push({ value: om[1].toUpperCase(), label: plain(om[2]) }); continue; }
      if (options.length) break;
    }
    if (options.length >= 2) found.push({ num, question: text, options });
  }

  // Deduplicate by question number, keeping the first occurrence (the quiz body
  // always precedes the corrigé).
  const byNum = new Map();
  for (const q of found) if (!byNum.has(q.num)) byNum.set(q.num, q);
  return [...byNum.values()].sort((a, b) => a.num - b.num);
}

/**
 * Explanations appear in five shapes across the track. Rather than rewrite the
 * source markdown (which would churn every published page), accept them all.
 */
function parseExplanations(src) {
  const out = new Map();
  const lines = src.split('\n');
  let pendingNum = null;   // "### Question 4 → **C**" defers its text to the next lines
  let inlineNum = 0;       // "**Réponse: A.**" follows the question it belongs to

  for (const raw of lines) {
    const line = raw.trim();

    // A deferred heading is waiting for its explanation body.
    if (pendingNum !== null) {
      if (!line) continue;
      if (/^(###|##|---)/.test(line)) { pendingNum = null; }
      else { out.set(pendingNum, plain(line)); pendingNum = null; continue; }
    }

    // | 1 | **B** | text |   and   | Q1 | **B** | text |
    let m = line.match(/^\|\s*Q?(\d+)\s*\|\s*\*{0,2}[A-E]\*{0,2}\s*\|\s*(.+?)\s*\|?\s*$/i);
    if (m) { out.set(parseInt(m[1], 10), plain(m[2])); continue; }

    // **1. B** — text   /   **Q1. B** — text
    m = line.match(/^\*\*Q?(\d+)[.)]?\s*[A-E]\*\*\s*[—–-]\s*(.+)$/);
    if (m) { out.set(parseInt(m[1], 10), plain(m[2])); continue; }

    // **1 — B.** text   (em-dash inside the bold span)
    m = line.match(/^\*\*Q?(\d+)\s*[—–-]\s*[A-E][.)]?\*\*\s*(.+)$/);
    if (m) { out.set(parseInt(m[1], 10), plain(m[2])); continue; }

    // ### Question 4 → **C**   with the explanation on the following line
    m = line.match(/^###\s+Question\s+(\d+)\s*(?:→|=>)\s*\*{0,2}[A-E]\*{0,2}\s*$/i);
    if (m) { pendingNum = parseInt(m[1], 10); continue; }

    // Track question order so a bare "**Réponse: A.** text" can be attributed.
    m = line.match(/^\*\*Q?(\d+)[.)]/) || line.match(/^###\s+(?:Question|Q)\s*(\d+)/i);
    if (m) { inlineNum = parseInt(m[1], 10); continue; }

    // **Réponse: A.** text   /   **Answer: A.** text
    m = line.match(/^\*\*(?:R[ée]ponse|Answer)\s*:\s*[A-E][.)]?\*\*\s*(.+)$/i);
    if (m && inlineNum) { out.set(inlineNum, plain(m[1])); inlineNum++; continue; }
  }
  return out;
}

/**
 * Slides carry the lesson spine. Keep the body, not just the heading: a deck of
 * 25 titled but empty slides would import cleanly and teach nothing.
 */
function parseSlides(mdPath) {
  if (!fs.existsSync(mdPath)) return [];
  const src = fs.readFileSync(mdPath, 'utf8');
  const lines = src.split('\n');
  const slides = [];
  let current = null;

  // Decks are not consistent: some break slides on "##", others on "#".
  // Assuming "##" silently exported 13 sessions as zero slides. Pick whichever
  // level this deck actually uses to separate slides.
  const h1 = (src.match(/^#\s+/gm) || []).length;
  const h2 = (src.match(/^##\s+/gm) || []).length;
  const marker = h2 >= h1 ? /^##\s+(.+)$/ : /^#\s+(.+)$/;

  for (const raw of lines) {
    const heading = raw.match(marker);
    if (heading) {
      if (current) slides.push(current);
      // "Slide 4 — La définition" is authoring bookkeeping. A teacher agent
      // reading that aloud sounds like a script, not a lesson: keep the meaning.
      const title = plain(heading[1]).replace(/^Slide\s+\d+\s*[—–-]\s*/i, '').trim();
      current = /^Les questions/i.test(title) ? null : { title, body: [], script: [] };
      continue;
    }
    if (!current) continue;

    const line = raw.trim();
    if (!line || /^[-*_]{3,}$/.test(line)) continue;
    if (/^!\[/.test(line)) continue;                 // images have no source file here

    // Presenter notes live in HTML comments. They belong to the teacher agent's
    // script, never on the slide a learner reads.
    const note = line.match(/^<!--\s*(?:Notes?\s*:)?\s*(.+?)\s*-->$/i);
    if (note) { current.script.push(plain(note[1])); continue; }
    if (/^<!--/.test(line) || /-->$/.test(line)) continue;

    // Authoring metadata (palette swatches, deck bookkeeping) is production
    // apparatus, not lesson content.
    if (/\(?\bPalette\s*:/i.test(line)) continue;
    if (/notes? du présentateur/i.test(line)) continue;
    if (/^\d+\s+slides?\s*·/i.test(line)) continue;

    // A markdown table flattened onto one line reads as "|---|---|" noise.
    // Drop the separator row and render each row as readable cells.
    if (/^\|?\s*:?-{2,}/.test(line.replace(/\|/g, '')) && line.includes('|')) continue;
    if (/^\|.*\|$/.test(line)) {
      const cells = line.split('|').slice(1, -1).map(c => plain(c)).filter(Boolean);
      if (cells.length) current.body.push(cells.join(' — '));
      continue;
    }
    if (/^```/.test(line)) continue;              // fence markers are not content

    const bullet = line.match(/^[-*+]\s+(.+)$/) || line.match(/^\d+[.)]\s+(.+)$/);
    const text = plain(bullet ? bullet[1] : line);
    if (text) current.body.push(text);
  }
  if (current) slides.push(current);
  return slides.filter(s => s.title);
}

/** Slide geometry, in the 1000x562.5 viewport OpenMAIC's renderer assumes. */
const SLIDE_THEME = {
  backgroundColor: '#ffffff',
  themeColors: ['#0f7a6c', '#a45125', '#17212d'],
  fontColor: '#17212d',
  fontName: 'system-ui',
};

function slideDoc(id, title, body, script) {
  const elements = [
    {
      id: `${id}-title`,
      type: 'text',
      left: 60,
      top: 60,
      width: 880,
      height: 90,
      rotate: 0,
      content: `<p><strong>${escapeXml(title)}</strong></p>`,
      defaultFontName: 'system-ui',
      defaultColor: '#0f7a6c',
      textType: 'title',
    },
  ];

  if (body.length) {
    const items = body
      .slice(0, 8)
      .map(t => `<li>${escapeXml(t)}</li>`)
      .join('');
    elements.push({
      id: `${id}-body`,
      type: 'text',
      left: 60,
      top: 175,
      width: 880,
      height: 320,
      rotate: 0,
      content: `<ul>${items}</ul>`,
      defaultFontName: 'system-ui',
      defaultColor: '#17212d',
      textType: 'content',
      lineHeight: 1.5,
    });
  }

  return {
    id,
    viewportSize: 1000,
    viewportRatio: 0.5625,
    theme: SLIDE_THEME,
    elements,
    ...(script && script.length ? { script: script.join(' ') } : {}),
  };
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Source files are titled by artifact ("Quiz — Session 1"), which names the
 * support, not the lesson. A classroom needs the subject, so prefer the deck's
 * opening content slide and fall back to the artifact title.
 */
function sessionTitle(src, fallback, slides) {
  const artifact = src.match(/^#\s+(.+)$/m);
  const label = artifact ? plain(artifact[1]) : fallback;
  const session = label.match(/Session\s+\d+/i);

  // Opening slides are often boilerplate ("La dernière fois…", the programme
  // banner, a recap). Those name the ritual, not the lesson — skip them and
  // take the first slide that states a subject.
  const BOILERPLATE =
    /^(pause|titre|la derni[èe]re fois|applied ai|programme|sommaire|plan|objectifs?|bienvenue|rappel|au menu|r[ée]cap)/i;
  const opening = (slides || []).find(s => s.title && !BOILERPLATE.test(s.title));

  if (opening) {
    const subject = opening.title
      .replace(/^[«"']\s*|\s*[»"']$/g, '')
      .replace(/\s*[:：]\s*$/, '')          // "L'affaire à juger :" is a lead-in
      .trim();
    // Don't restate the session number when the slide already carries one.
    if (!session || /Session\s+\d+/i.test(subject)) return subject;
    return `${subject} · ${session[0]}`;
  }
  // No usable deck: strip the artifact prefix so "Quiz avec réponses — X"
  // presents as the lesson X rather than as a file.
  return label.replace(/^(?:Quiz|Slides?|Exercices?|Corrigé)[^—–-]*[—–-]\s*/i, '').trim() || label;
}

function buildStage(sess) {
  const dir = path.join(ROOT, TRACK, sess);
  const quizPath = path.join(dir, 'quiz', 'quiz.md');
  if (!fs.existsSync(quizPath)) return { sess, skipped: 'no quiz.md' };

  const src = fs.readFileSync(quizPath, 'utf8');
  const questions = parseQuestions(src);
  const keys = extractAnswerKey(src);
  const notes = parseExplanations(src);
  const slides = parseSlides(path.join(dir, 'slides', 'slides.md'));

  const problems = [];
  if (!questions.length) problems.push('no questions parsed');
  for (const q of questions) {
    const key = keys.get(q.num);
    if (!key) { problems.push(`Q${q.num}: no answer key`); continue; }
    if (!q.options.some(o => o.value === key)) {
      problems.push(`Q${q.num}: key ${key} is not among its options`);
    }
  }

  const now = Date.now();
  const stageId = `${TRACK}-${sess}`;
  const scenes = [];
  let order = 0;
  const stageName = sessionTitle(src, `Session ${sess.replace('session-', '')}`, slides);

  slides.forEach((slide, i) => {
    const slideId = `${stageId}-sl-${i + 1}`;
    // A slide left titled just "Titre" tells a learner nothing; the opening
    // slide is the session itself, so name it after the session.
    if (/^titre$/i.test(slide.title)) slide.title = stageName;
    scenes.push({
      id: `${stageId}-slide-${i + 1}`,
      stageId,
      title: slide.title,
      order: order++,
      // The field is `canvas`. OpenMAIC's importer reads scene.content.canvas
      // (dsl SlideContent); `slide` is silently ignored and the scene imports
      // blank. validateStage does not catch this — it accepts either name.
      content: { type: 'slide', canvas: slideDoc(slideId, slide.title, slide.body, slide.script) },
    });
  });

  scenes.push({
    id: `${stageId}-quiz`,
    stageId,
    title: 'Quiz et corrigé',
    order: order++,
    content: {
      type: 'quiz',
      questions: questions.map(q => ({
        id: `${stageId}-q-${q.num}`,
        type: 'single',
        question: q.question,
        options: q.options,
        answer: keys.get(q.num) ? [keys.get(q.num)] : undefined,
        analysis: notes.get(q.num) || undefined,
        hasAnswer: Boolean(keys.get(q.num)),
        points: 1,
      })),
    },
  });

  const stage = {
    id: stageId,
    name: stageName,
    description: `Applied AI — niveau débutant · ${sess}`,
    createdAt: now,
    updatedAt: now,
    languageDirective: 'fr-FR',
    scenes,
  };

  return { sess, stage, problems, counts: { slides: slides.length, questions: questions.length } };
}

function main() {
  const sessions = fs
    .readdirSync(path.join(ROOT, TRACK))
    .filter(d => d.startsWith('session-'))
    .sort();

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const results = sessions.map(buildStage);
  const index = [];
  let failed = 0;

  for (const r of results) {
    if (r.skipped) { console.log(`- ${r.sess}: skipped (${r.skipped})`); continue; }
    if (r.problems.length) {
      failed++;
      console.log(`! ${r.sess}: ${r.problems.length} problem(s)`);
      r.problems.slice(0, 4).forEach(p => console.log(`    ${p}`));
      continue;
    }
    const file = `${r.stage.id}.json`;
    fs.writeFileSync(path.join(OUT_DIR, file), `${JSON.stringify(r.stage, null, 2)}\n`);
    index.push({
      id: r.stage.id,
      name: r.stage.name,
      file,
      scenes: r.stage.scenes.length,
      questions: r.counts.questions,
    });
    console.log(
      `  ${r.sess}: ${r.counts.slides} slides + ${r.counts.questions} questions -> ${file}`
    );
  }

  fs.writeFileSync(
    path.join(OUT_DIR, 'index.json'),
    `${JSON.stringify({ track: TRACK, generatedFrom: 'markdown', stages: index }, null, 2)}\n`
  );

  console.log(`\nstages written: ${index.length} | sessions with problems: ${failed}`);
  if (failed) process.exitCode = 1;
}

if (require.main === module) main();

module.exports = { parseQuestions, parseExplanations, buildStage, OUT_DIR };
