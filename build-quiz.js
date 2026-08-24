#!/usr/bin/env node
/**
 * build-quiz.js — Applied AI course
 * Renders every quiz.md into an interactive HTML quiz page with:
 *   - Radio buttons for MCQ answers
 *   - "Vérifier mes réponses" button to reveal correct/incorrect
 *   - Hidden explanations revealed on check
 *   - Same SpawnKit palette as guides & exercises
 *
 * Handles two quiz formats:
 *   Format A (beginner): questions grouped at top, corrigé table at bottom
 *   Format B (intermediate/advanced): answer+explanation inline after each question
 *
 * Usage: node build-quiz.js
 */
const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');

const ROOT = __dirname;
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const LEVEL_NAME = { beginner: 'Débutant 🟢', intermediate: 'Intermédiaire 🟡', advanced: 'Avancé 🔴' };

const md = new MarkdownIt({ html: true, linkify: true, typographer: true, breaks: false });

/* ─── Answer-key extraction ───────────────────────────────────────── */

/**
 * Parse the markdown source and extract the correct answer letter per question.
 * Returns a Map<questionNumber, correctLetter>.
 *
 * Recognises:
 *   **Réponse : B.**       (inline, after question block)
 *   **Answer: B.**         (English course edition)
 *   **✅ Réponse : B.**    (inline variant)
 *   | 1 | **B** | ...      (corrigé table row)
 *   | 1 | B | ...          (corrigé table row, no bold)
 */
function extractAnswerKey(src) {
  const answers = new Map();

  // --- Strategy 1: corrigé table ---
  // Match rows like  | 1 | **B** |  or  | Q1 | **B** |  or  | Question 1 | B | ... |
  // Only inside a table whose header actually announces an answer key. Any
  // two-column content table starting "| 1 | A |" (a ranking, a glossary, a
  // worked example) was otherwise read as the answer key, and because later
  // strategies refuse to overwrite an existing entry, that false answer then
  // blocked the real corrigé — the learner is marked wrong for the right choice.
  const srcLines = src.split('\n');
  let m;
  const answerTableHeader =
    /répons|answer|corrig|solution|bonne\s*r|correct/i;
  let inAnswerTable = false;
  for (let i = 0; i < srcLines.length; i++) {
    const line = srcLines[i];
    if (!line.trim().startsWith('|')) { inAnswerTable = false; continue; }
    // Separator row (|---|-----|) keeps the current table state.
    if (/^\|[\s:|-]+\|?\s*$/.test(line)) continue;
    const row = line.match(/^\|\s*(?:Q(?:uestion)?\s*)?(\d+)\s*\|\s*\*{0,2}([A-E])\*{0,2}\s*\|/);
    // A header row announces an answer key. Test this BEFORE treating the line
    // as data, but a numbered data row is never a header.
    if (!row && answerTableHeader.test(line)) { inAnswerTable = true; continue; }
    if (!inAnswerTable) continue;
    if (row) answers.set(parseInt(row[1], 10), row[2].toUpperCase());
  }

  // --- Strategy 2: inline answer lines ---
  // Match lines like  **Réponse : B.**  or  **✅ Réponse : B.**  or  **Answer: B.**
  // We associate each with the most recent ### Question N / ### QN / **QN.** heading.
  const lines = src.split('\n');
  let currentQ = null;
  for (const line of lines) {
    // Detect question heading: ### Question 3  or  ### Q3.  or  ### Q3 —
    // h2 is accepted only when it names a question explicitly ("## Question 3",
    // "## Q3"); a bare "## Domain 2 — ..." section header must not be read as
    // question 2.
    const qMatch = line.match(/^###\s+(?:Question\s+)?Q?(\d+)/i)
      || line.match(/^##\s+(?:Question\s+|Q)(\d+)\b/i);
    if (qMatch) { currentQ = parseInt(qMatch[1], 10); continue; }
    // Detect bold-number question heading: **Q1.** or **1. question**
    const boldQMatch = line.match(/^\*\*Q?(\d+)\.\*{0,2}\s+/);
    if (boldQMatch) { currentQ = parseInt(boldQMatch[1], 10); continue; }
    // Detect answer line. The English course edition writes "Answer: B." — a
    // French-only pattern silently yielded ZERO answers for every EN quiz.
    const aMatch = line.match(/\*{0,2}(?:✅\s*)?(?:[Rr]éponses?|[Aa]nswers?)\s*:\s*\*{0,2}\s*([A-E])\b/);
    if (aMatch && currentQ != null) {
      answers.set(currentQ, aMatch[1].toUpperCase());
    }
  }

  // --- Strategy 3: quick-correction grid table ---
  // | Q1 | Q2 | Q3 | ... |
  // | B  | C  | B  | ... |
  // Answers are mapped to the question numbers named in the HEADER row, not to
  // cell position. Position-indexing (idx + 1) broke two real cases: a grid
  // starting at Q5 produced nothing, and a leading label cell ("Réponse | A |
  // B") shifted every answer onto the wrong question.
  const gridHeaderRe = /^\|[^|]*\bQ\d+\b/m;
  if (gridHeaderRe.test(src)) {
    const gridLines = src.split('\n');
    for (let i = 0; i < gridLines.length - 1; i++) {
      const headerCells = gridLines[i].split('|').map((c) => c.trim());
      const qNums = headerCells.map((c) => {
        const hit = c.match(/^\**\s*Q(\d+)\s*\**$/i);
        return hit ? parseInt(hit[1], 10) : null;
      });
      if (!qNums.some((n) => n !== null)) continue;

      let dataLine = gridLines[i + 1];
      if (dataLine && /^\|[\s]*-/.test(dataLine)) dataLine = gridLines[i + 2];
      if (!dataLine) continue;

      const dataCells = dataLine.split('|').map((c) => c.trim());
      for (let c = 0; c < Math.min(qNums.length, dataCells.length); c++) {
        const qn = qNums[c];
        if (qn === null) continue;
        const letter = dataCells[c].replace(/\*/g, '').trim().toUpperCase();
        // Do not clobber an answer already found next to its own question.
        // The grid is a summary; an inline "**Réponse : B.**" is authoritative,
        // and a stale or mis-aligned grid row used to silently overwrite it.
        if (/^[A-E]$/.test(letter) && !answers.has(qn)) answers.set(qn, letter);
      }
    }
  }

  // --- Strategy 4: corrigé lines like **1 — B.** or **1. B** or **Q1 → B.** ---
  // Matches: **1 — B.**  **1. B**  **Q1 → B.**  **Q1 — B.**
  // Also handles multi-answer keys (**7 — A, B and C.**), recording the first
  // letter, and keys glued directly to the end of the previous paragraph with
  // no separating whitespace ("...zero benefit.**10 — B.**"), which occurs in
  // the real course files. The preceding character must not be a word char or
  // '*', so bold runs inside prose are not mistaken for answer keys.
  // The letter must be a STANDALONE answer token, i.e. the bold run ends right
  // after it (**1. B**) or it is followed by punctuation/dash before prose.
  // Without that anchor this also matched ordinary question headings whose text
  // happens to start with a capital A–E word — "**9. An AI obtains 99.9%...**"
  // was read as "Q9 = A", silently overwriting the real answer.
  const corrigeLineRe =
    /(?<![\w*])\*\*Q?(\d+)[\s.—→-]+([A-E])(?:\s*,\s*[A-E])*(?:\s+(?:and|et)\s+[A-E])?(?:\.\s*)?\*\*/gm;
  while ((m = corrigeLineRe.exec(src)) !== null) {
    const num = parseInt(m[1], 10);
    if (!answers.has(num)) answers.set(num, m[2].toUpperCase());
  }

  // --- Strategy 5: <details><summary>Réponse</summary> followed by **B.** ---
  // Track question numbers by ### heading, then find <details> blocks
  {
    let qNum = null;
    for (let i = 0; i < lines.length; i++) {
      const qh = lines[i].match(/^###\s+(?:Question\s+)?Q?(\d+)/i);
      if (qh) { qNum = parseInt(qh[1], 10); continue; }
      if (qNum && /<details>/.test(lines[i])) {
        // Scan to the END of the <details> block, not a fixed 4-line window.
        // A short preamble before the bold letter pushed the answer out of the
        // old window and the question silently ended up with no answer at all.
        for (let j = i + 1; j < lines.length; j++) {
          if (/<\/details>/.test(lines[j])) break;
          const dm = lines[j].match(/^\*\*([A-E])\.?\*\*/);
          if (dm) {
            if (!answers.has(qNum)) answers.set(qNum, dm[1].toUpperCase());
            break;
          }
        }
      }
    }
  }

  // --- Strategy 6: answer carried on the heading line itself ---
  // Real formats in the EN course edition:
  //   ### Question 10 → **B**
  //   ### Q1 — Answer: C
  //   ### Question 3 - Réponse : B
  // These sit in a "Corrected with explanations" section and were invisible to
  // every other strategy, leaving whole sessions with no answers at all.
  const headingAnswerRe =
    /^###\s+(?:Question\s+)?Q?(\d+)\s*[—–\-→:]+\s*(?:(?:[Rr]éponses?|[Aa]nswers?)\s*:\s*)?\*{0,2}([A-E])\*{0,2}\s*$/gm;
  while ((m = headingAnswerRe.exec(src)) !== null) {
    answers.set(parseInt(m[1], 10), m[2].toUpperCase());
  }

  return answers;
}

/* ─── Markdown → interactive quiz HTML ────────────────────────────── */

/**
 * Parse quiz.md into structured question blocks, then render interactive HTML.
 * Falls back to plain styled markdown for non-parseable quizzes.
 */
function buildQuizHtml(src, answers) {
  // Split by question headings
  const questionBlocks = [];
  const lines = src.split('\n');
  let header = [];       // everything before the first question
  let current = null;     // { num, title, body[], choices[], explanation }
  let inExplanation = false;
  let inCorrige = false;
  let corrigeCurrentQ = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Detect corrigé / grille section — stop collecting questions.
    // The trigger words must appear in a SECTION heading, not inside a question
    // heading, and only near the start of the heading text. A real question
    // ("### Q9 — The #1 tool selection lever ... most effective correction
    // lever") contains the word "correction" in its body and silently ended the
    // quiz at Q8, dropping 22 of 30 questions from the rendered output.
    const corrigeHeading = line.match(/^#{1,3}\s+(.*)$/);
    const isQuestionHeading = corrigeHeading
      && /^(?:Question\s+|Q)\d+\b/i.test(corrigeHeading[1].trim());
    if (corrigeHeading && !isQuestionHeading
        && /^[^A-Za-z0-9]{0,4}(?:Corrigé|Grille|Score|🏆|Correction|Quick correction)/i
          .test(corrigeHeading[1].trim())) {
      inCorrige = true;
      if (current) { questionBlocks.push(current); current = null; }
      continue;
    }
    if (inCorrige) {
      // Extract explanations from corrigé lines and attach to matching question
      // Pattern 1: **1. B** — explanation  or  **Q1 → B.** explanation
      const corrMatch = line.match(/^\*\*Q?(\d+)[\s.—→-]+([A-E])\.?\*{0,2}[\s.—→-]*(.*)/);
      if (corrMatch) {
        const qn = parseInt(corrMatch[1], 10);
        const explanation = corrMatch[3] || '';
        const block = questionBlocks.find(b => b.num === qn);
        if (block && block.explanationLines.length === 0) {
          block.explanationLines.push(`**Réponse : ${corrMatch[2]}.**` + (explanation ? ' ' + explanation : ''));
        }
        corrigeCurrentQ = qn;
        continue;
      }
      // Pattern 2: ### Question N → **B**  (heading-based corrigé)
      const corrHeading = line.match(/^###\s+(?:Question\s+)?Q?(\d+)\s*[→——-]+\s*\*{0,2}([A-E])\*{0,2}/);
      if (corrHeading) {
        const qn = parseInt(corrHeading[1], 10);
        const block = questionBlocks.find(b => b.num === qn);
        if (block && block.explanationLines.length === 0) {
          block.explanationLines.push(`**Réponse : ${corrHeading[2]}.**`);
        }
        if (!answers.has(qn)) answers.set(qn, corrHeading[2].toUpperCase());
        corrigeCurrentQ = qn;
        continue;
      }
      // Pattern 3: ### QN — Réponse : C  (intermediate corrigé headings)
      const corrRespHeading = line.match(/^###\s+Q?(\d+)\s*[——-]+\s*Réponse\s*:\s*([A-E])/);
      if (corrRespHeading) {
        const qn = parseInt(corrRespHeading[1], 10);
        const block = questionBlocks.find(b => b.num === qn);
        if (block && block.explanationLines.length === 0) {
          block.explanationLines.push(`**Réponse : ${corrRespHeading[2]}.**`);
        }
        if (!answers.has(qn)) answers.set(qn, corrRespHeading[2].toUpperCase());
        corrigeCurrentQ = qn;
        continue;
      }
      // Continuation lines of corrigé explanation (attach to current question)
      if (corrigeCurrentQ && line.trim() && !line.startsWith('#')) {
        const block = questionBlocks.find(b => b.num === corrigeCurrentQ);
        if (block) block.explanationLines.push(line);
      }
      if (line.trim() === '' && corrigeCurrentQ) corrigeCurrentQ = null;
      continue;
    }

    // Detect question heading:
    //   ### Question 3  or  ### Q3. — ...
    //   ## Question 3   (h2 is accepted too: an h2-only quiz previously
    //                    produced zero question blocks and fell back to plain
    //                    markdown, which renders the answer key VISIBLE to the
    //                    learner before they answer)
    //   **1. Question text**  (bold-number style used in some beginner quizzes)
    //   **Q10.** Question text
    // h2 must say "Question N"/"QN" explicitly. A bare "## Domain 2 — ..."
    // section header must NOT be read as question 2: doing so truncated a real
    // 30-question quiz at Q8, dropping 22 questions from the output.
    let qMatch = line.match(/^###\s+((?:Question\s+)?Q?(\d+).*)/i)
      || line.match(/^##\s+((?:Question\s+|Q)(\d+)\b.*)/i);
    if (!qMatch) {
      // Bold-number heading: **1. Question text**  or  **Q10.** Question text
      const boldQ = line.match(/^\*\*Q?(\d+)\.\*{0,2}\s+(.+?)\s*$/);
      if (boldQ) {
        qMatch = [line, `Question ${boldQ[1]} — ${boldQ[2]}`, boldQ[1]];
      }
    }
    if (qMatch) {
      if (current) questionBlocks.push(current);
      current = {
        num: parseInt(qMatch[2], 10),
        title: qMatch[1],
        bodyLines: [],
        choices: [],
        explanationLines: [],
      };
      inExplanation = false;
      continue;
    }

    if (!current) {
      header.push(line);
      continue;
    }

    // Detect inline answer/explanation line — hide it
    if (/\*{0,2}(?:✅\s*)?[Rr]éponses?\s*:\s*\*{0,2}\s*[A-E]/i.test(line)) {
      inExplanation = true;
      current.explanationLines.push(line);
      continue;
    }
    // Detect <details><summary>Réponse</summary> block
    if (/<details>\s*<summary>.*[Rr]éponse/.test(line)) {
      inExplanation = true;
      continue; // skip the <details> tag itself
    }
    if (inExplanation && /<\/details>/.test(line)) {
      inExplanation = false;
      continue;
    }
    if (inExplanation && !line.startsWith('### ') && !line.startsWith('---') && !/^\*\*Q?\d+\./.test(line)) {
      current.explanationLines.push(line);
      continue;
    }
    if (line.trim() === '---') {
      inExplanation = false;
      continue;
    }

    // Detect choice line: - A) ... or - A. ... or - **A.** ...
    const choiceMatch = line.match(/^-\s+\*{0,2}([A-E])[.)]\*{0,2}\s*(.*)/);
    if (choiceMatch) {
      current.choices.push({ letter: choiceMatch[1].toUpperCase(), text: choiceMatch[2] });
      continue;
    }

    // Regular body line
    current.bodyLines.push(line);
  }
  if (current) questionBlocks.push(current);

  // If we couldn't parse any questions, fall back to plain rendered markdown
  if (questionBlocks.length === 0) {
    return md.render(src);
  }

  // Render header
  let html = md.render(header.join('\n'));

  // Render each question as an interactive card
  for (const q of questionBlocks) {
    const correctLetter = answers.get(q.num);
    const bodyRendered = md.render(q.bodyLines.join('\n'));
    // The explanation lives inside a display:none container that JS reveals
    // only after the learner answers. MarkdownIt runs with html:true, so a raw
    // </div> in the source closed .quiz-explanation and pushed the answer text
    // OUTSIDE the hidden container, exposing it before the learner responded.
    // Neutralise structural closers here; inline markup and <details> blocks,
    // which the course legitimately uses, still render.
    //
    // Closers are not the only escape. <style> needs no structural break at all:
    // CSS applies document-wide regardless of where the tag sits, so a source
    // carrying <style>.quiz-explanation{display:block}</style> re-reveals the
    // hidden container from INSIDE it. Verified in Chromium: computed display
    // went none -> block. <script> and <link> reach the same result, and <meta>
    // can navigate. Escape those tags outright: no course source uses them
    // (0 occurrences across 215 canonical/**/*.md), while <details>, <summary>,
    // <br> and <img> — which the course does use — are untouched.
    const explanationSafe = q.explanationLines
      .join('\n')
      .replace(/<\/\s*(div|section|main|article|aside|body|html|form)\s*>/gi,
        (t) => escHtml(t))
      .replace(/<\/?\s*(style|script|link|meta|base|iframe|object|embed)\b[^>]*>/gi,
        (t) => escHtml(t));

    const explanationRendered = q.explanationLines.length
      ? md.render(explanationSafe)
      : (correctLetter ? `<p><strong>Réponse : ${correctLetter}</strong></p>` : '');
    // Question titles are Markdown in the source. Render emphasis/code instead of
    // leaking raw ** or backticks into the learner-facing heading. Some legacy
    // whole-line bold questions leave a trailing ** after parsing; trim it first.
    const titleRendered = md.renderInline(q.title.replace(/\*\*\s*$/, '').trim());

    html += `<div class="quiz-question" data-q="${q.num}" data-answer="${correctLetter || ''}">
  <h3>${titleRendered}</h3>
  ${bodyRendered}
  <div class="quiz-choices">`;

    for (const c of q.choices) {
      const cid = `q${q.num}_${c.letter}`;
      html += `
    <label class="quiz-choice" data-letter="${c.letter}">
      <input type="radio" name="q${q.num}" value="${c.letter}" id="${cid}">
      <span class="quiz-letter">${c.letter}</span>
      <span class="quiz-text">${md.renderInline(c.text)}</span>
    </label>`;
    }

    html += `
  </div>
  <div class="quiz-explanation" style="display:none">
    ${explanationRendered}
  </div>
</div>\n`;
  }

  // Score + check button
  html += `
<div class="quiz-controls">
  <button id="checkBtn" onclick="checkQuiz()">✅ Vérifier mes réponses</button>
  <button id="resetBtn" onclick="resetQuiz()" style="display:none">🔄 Recommencer</button>
  <div id="scoreBoard" class="quiz-score" style="display:none"></div>
</div>`;

  return html;
}

function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ─── CSS ─────────────────────────────────────────────────────────── */

const CSS = `
:root {
  --ink:#1A2230; --teal:#0F7A6C; --copper:#B4612A; --mint:#E9F6F3; --paper:#F4F7F6;
}
* { box-sizing: border-box; }
body {
  margin:0; background:var(--paper); color:var(--ink);
  font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif; line-height:1.7;
}
.doc-header {
  background:var(--ink); color:var(--mint); padding:1.6rem 1.5rem; text-align:center;
}
.doc-header .badge {
  display:inline-block; background:var(--teal); color:#fff; padding:.2rem .8rem;
  border-radius:999px; font-size:.8rem; font-weight:600; margin-bottom:.6rem;
}
.doc-header .kind { font-size:1rem; opacity:.9; }
.toolbar { text-align:center; padding:.8rem; background:#fff; border-bottom:1px solid #dde4e2; position:sticky; top:0; z-index:20; }
.toolbar a, .toolbar button { text-decoration:none; font-weight:700; font-size:.85rem; margin:0 .4rem; padding:.4rem 1rem; border-radius:8px; border:none; cursor:pointer; }
.toolbar a.back { background:var(--mint); color:var(--teal); }
.toolbar a.src { background:var(--copper); color:#fff; }
.content { max-width:820px; margin:0 auto; padding:2rem 1.4rem 4rem; }
.content h1 { color:var(--teal); font-size:1.9rem; margin:1.4rem 0 .4rem; }
.content h2 { color:var(--ink); border-bottom:3px solid var(--teal); padding-bottom:.3rem; margin:2rem 0 .6rem; font-size:1.4rem; }
.content h3 { color:var(--copper); margin:1.4rem 0 .4rem; font-size:1.15rem; }
.content p { margin:.6rem 0; }
.content strong { color:var(--teal); }
.content a { color:var(--teal); }
.content ul, .content ol { margin:.5rem 0 .8rem 1.4rem; }
.content li { margin:.3rem 0; }
.content blockquote {
  border-left:6px solid var(--copper); background:var(--mint);
  margin:1rem 0; padding:.7rem 1.1rem; border-radius:8px;
}
.content code {
  background:var(--mint); color:var(--ink); border-radius:5px; padding:.1em .35em; font-size:.9em;
}
.content pre { background:var(--ink); color:var(--mint); border-radius:10px; padding:1rem 1.2rem; overflow:auto; }
.content pre code { background:transparent; color:var(--mint); }
.content table { border-collapse:collapse; width:100%; margin:1rem 0; box-shadow:0 2px 8px rgba(26,34,48,.08); border-radius:8px; overflow:hidden; }
.content th { background:var(--teal); color:#fff; text-align:left; padding:.6rem .9rem; }
.content td { padding:.55rem .9rem; border-top:1px solid #e2e8e6; background:#fff; }
.content tr:nth-child(even) td { background:#fafcfb; }
.content hr { border:none; border-top:2px dashed #cfdcd9; margin:1.6rem 0; }
.content img { max-width:100%; border-radius:8px; }
footer { text-align:center; padding:1.4rem; color:#6b7684; font-size:.85rem; border-top:1px solid #dde4e2; }

/* ── Quiz-specific styles ── */
.quiz-question {
  background:#fff; border-radius:12px; padding:1.2rem 1.4rem; margin:1.4rem 0;
  box-shadow:0 2px 8px rgba(26,34,48,.06); border-left:4px solid var(--teal);
  transition: border-color .3s;
}
.quiz-question.correct { border-left-color:#2E7D32; background:#f0faf0; }
.quiz-question.incorrect { border-left-color:#C62828; background:#fdf2f2; }
.quiz-question h3 { margin-top:0; }

.quiz-choices { display:flex; flex-direction:column; gap:6px; margin:.8rem 0; }
.quiz-choice {
  display:flex; align-items:center; gap:10px; padding:.55rem .9rem;
  border:2px solid #e2e8e6; border-radius:8px; cursor:pointer;
  transition: all .15s; background:#fff;
}
.quiz-choice:hover { border-color:var(--teal); background:var(--mint); }
.quiz-choice input[type="radio"] { display:none; }
.quiz-choice input[type="radio"]:checked ~ .quiz-letter {
  background:var(--teal); color:#fff; border-color:var(--teal);
}
.quiz-choice input[type="radio"]:checked ~ .quiz-text { font-weight:600; }
.quiz-choice.selected { border-color:var(--teal); background:var(--mint); }
.quiz-choice.chosen-correct { border-color:#2E7D32; background:#e8f5e9; }
.quiz-choice.chosen-incorrect { border-color:#C62828; background:#ffebee; }
.quiz-choice.reveal-correct { border-color:#2E7D32; background:#e8f5e9; }
.quiz-choice.locked { pointer-events:none; }
.quiz-letter {
  display:inline-flex; align-items:center; justify-content:center;
  width:2rem; height:2rem; border-radius:50%; border:2px solid #cfdcd9;
  font-weight:700; font-size:.85rem; flex-shrink:0; transition:all .15s;
  color:var(--ink); background:#fff;
}
.quiz-text { flex:1; }

.quiz-explanation {
  margin-top:.8rem; padding:.8rem 1rem; background:var(--mint);
  border-radius:8px; border-left:4px solid var(--copper);
  font-size:.92rem;
}
.quiz-explanation p:first-child { margin-top:0; }

.quiz-controls { text-align:center; margin:2rem 0; }
.quiz-controls button {
  padding:.7rem 2rem; border:none; border-radius:10px;
  font-size:1rem; font-weight:700; cursor:pointer; margin:.3rem;
  transition: all .15s;
}
#checkBtn { background:var(--teal); color:#fff; }
#checkBtn:hover { background:#0c6357; transform:translateY(-1px); }
#resetBtn { background:var(--copper); color:#fff; }
#resetBtn:hover { background:#8f4d1f; }
.quiz-score {
  margin-top:1rem; font-size:1.2rem; font-weight:700;
  padding:1rem; border-radius:10px;
}
.quiz-score.perfect { background:#e8f5e9; color:#2E7D32; }
.quiz-score.good { background:#fff8e1; color:#F57F17; }
.quiz-score.retry { background:#ffebee; color:#C62828; }
`;

/* ─── JavaScript for interactivity ────────────────────────────────── */

const QUIZ_JS = `
<script>
// Select choice on click
document.querySelectorAll('.quiz-choice').forEach(label => {
  label.addEventListener('click', () => {
    const radio = label.querySelector('input[type="radio"]');
    if (radio.disabled) return;
    radio.checked = true;
    label.closest('.quiz-choices').querySelectorAll('.quiz-choice').forEach(l => l.classList.remove('selected'));
    label.classList.add('selected');
  });
});

function checkQuiz() {
  const questions = document.querySelectorAll('.quiz-question');
  let correct = 0, total = 0;
  questions.forEach(q => {
    const answer = q.dataset.answer;
    if (!answer) return;
    total++;
    const selected = q.querySelector('input[type="radio"]:checked');
    const choices = q.querySelectorAll('.quiz-choice');

    // Lock all radios
    q.querySelectorAll('input[type="radio"]').forEach(r => r.disabled = true);
    choices.forEach(c => c.classList.add('locked'));

    // Highlight correct answer
    choices.forEach(c => {
      if (c.dataset.letter === answer) c.classList.add('reveal-correct');
    });

    if (selected && selected.value === answer) {
      correct++;
      q.classList.add('correct');
      selected.closest('.quiz-choice').classList.add('chosen-correct');
    } else {
      q.classList.add('incorrect');
      if (selected) selected.closest('.quiz-choice').classList.add('chosen-incorrect');
    }

    // Show explanation
    const expl = q.querySelector('.quiz-explanation');
    if (expl) expl.style.display = 'block';
  });

  const pct = total ? Math.round(100 * correct / total) : 0;
  const board = document.getElementById('scoreBoard');
  board.style.display = 'block';
  board.className = 'quiz-score ' + (pct >= 90 ? 'perfect' : pct >= 60 ? 'good' : 'retry');

  let emoji = pct >= 90 ? '🏆' : pct >= 70 ? '👍' : pct >= 50 ? '💪' : '📚';
  board.innerHTML = emoji + ' ' + correct + ' / ' + total + ' — ' + pct + '%';

  document.getElementById('checkBtn').style.display = 'none';
  document.getElementById('resetBtn').style.display = 'inline-block';
}

function resetQuiz() {
  document.querySelectorAll('.quiz-question').forEach(q => {
    q.classList.remove('correct', 'incorrect');
    q.querySelectorAll('input[type="radio"]').forEach(r => { r.checked = false; r.disabled = false; });
    q.querySelectorAll('.quiz-choice').forEach(c => {
      c.classList.remove('selected', 'chosen-correct', 'chosen-incorrect', 'reveal-correct', 'locked');
    });
    const expl = q.querySelector('.quiz-explanation');
    if (expl) expl.style.display = 'none';
  });
  document.getElementById('scoreBoard').style.display = 'none';
  document.getElementById('checkBtn').style.display = 'inline-block';
  document.getElementById('resetBtn').style.display = 'none';
}
</script>`;

/* ─── Page template ───────────────────────────────────────────────── */

function quizPage({ title, badge, bodyHtml, backHref, srcHref }) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<style>${CSS}</style>
</head>
<body>
<div class="doc-header">
  <span class="badge">${badge}</span>
  <div class="kind">❓ Quiz interactif</div>
</div>
<div class="toolbar">
  <a class="back" href="${backHref}">← Retour au programme</a>
  <a class="src" href="${srcHref}">📄 Source .md</a>
</div>
<div class="content">
${bodyHtml}
</div>
<footer>Applied AI Course Platform — Powered by SpawnKit · Instructeur : Yann Isola 🎭</footer>
${QUIZ_JS}
</body>
</html>`;
}

/* ─── Main build loop ─────────────────────────────────────────────── */

let built = 0, missing = 0, fallback = 0;

for (const level of LEVELS) {
  const levelDir = path.join(ROOT, level);
  if (!fs.existsSync(levelDir)) continue;
  const sessions = fs.readdirSync(levelDir).filter(d => d.startsWith('session-')).sort();

  for (const sess of sessions) {
    const num = sess.replace('session-', '');
    const mdPath = path.join(levelDir, sess, 'quiz', 'quiz.md');
    if (!fs.existsSync(mdPath)) { missing++; continue; }

    const src = fs.readFileSync(mdPath, 'utf8');
    const answers = extractAnswerKey(src);
    const bodyHtml = buildQuizHtml(src, answers);

    const html = quizPage({
      title: `❓ Quiz — ${level}/${sess}`,
      badge: `Applied AI · ${LEVEL_NAME[level]} · Session ${parseInt(num, 10)}`,
      bodyHtml,
      backHref: '/',
      srcHref: `/${level}/${sess}/quiz/quiz.md`,
    });

    fs.writeFileSync(path.join(levelDir, sess, 'quiz', 'quiz.html'), html, 'utf8');
    built++;
    if (answers.size === 0) fallback++;
  }
}

console.log(`Quizzes rendered: ${built}`);
if (missing) console.log(`Missing sources: ${missing}`);
if (fallback) console.log(`⚠ Quizzes without parseable answer keys (plain render): ${fallback}`);
console.log('✅ All quizzes rendered.');
