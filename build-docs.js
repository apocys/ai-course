#!/usr/bin/env node
/**
 * build-docs.js — Applied AI course
 * Renders every guide.md and exercises.md into a styled, readable HTML document
 * using the SpawnKit palette. Source .md files are left untouched.
 *
 *   <session>/doc-prof/guide.md      -> <session>/doc-prof/guide.html
 *   <session>/exercises/exercises.md -> <session>/exercises/exercises.html
 *
 * Uses markdown-it (already installed as a marp dependency). No new deps.
 * Usage: node build-docs.js
 */
const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');

const ROOT = __dirname;
const LEVELS = ['beginner', 'intermediate', 'advanced'];

const md = new MarkdownIt({ html: true, linkify: true, typographer: true, breaks: false });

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
.toolbar a { text-decoration:none; font-weight:700; font-size:.85rem; margin:0 .4rem; padding:.4rem 1rem; border-radius:8px; }
.toolbar a.back { background:var(--mint); color:var(--teal); }
.toolbar a.src { background:var(--copper); color:#fff; }
.content { max-width:820px; margin:0 auto; padding:2rem 1.4rem 4rem; }
.content h1 { color:var(--teal); font-size:1.9rem; margin:1.4rem 0 .4rem; }
.content h2 { color:var(--ink); border-bottom:3px solid var(--teal); padding-bottom:.3rem; margin:2rem 0 .6rem; font-size:1.4rem; }
.content h3 { color:var(--copper); margin:1.4rem 0 .4rem; font-size:1.15rem; }
.content h4 { color:var(--ink); margin:1rem 0 .3rem; }
.content p { margin:.6rem 0; }
.content strong { color:var(--teal); }
.content a { color:var(--teal); }
.content ul, .content ol { margin:.5rem 0 .8rem 1.4rem; }
.content li { margin:.3rem 0; }
.content ul li::marker { color:var(--teal); }
.content ol li::marker { color:var(--copper); font-weight:700; }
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
/* Interactive checkboxes */
.content input[type="checkbox"] {
  appearance:none; -webkit-appearance:none; width:1.15em; height:1.15em;
  border:2px solid var(--teal); border-radius:4px; vertical-align:middle;
  margin:0 .35em 0 0; cursor:pointer; position:relative; top:-.05em;
  transition: background .15s, border-color .15s;
}
.content input[type="checkbox"]:checked {
  background:var(--teal); border-color:var(--teal);
}
.content input[type="checkbox"]:checked::after {
  content:'✓'; color:#fff; font-size:.85em; font-weight:700;
  position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
}
.content input[type="checkbox"]:hover { border-color:var(--copper); }
.content li.task-list-item { list-style:none; margin-left:-1.4em; }
.content td input[type="checkbox"] { margin:0; }
footer { text-align:center; padding:1.4rem; color:#6b7684; font-size:.85rem; border-top:1px solid #dde4e2; }
`;

function page({ title, badge, kind, bodyHtml, backHref, srcHref }) {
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
  <div class="kind">${kind}</div>
</div>
<div class="toolbar">
  <a class="back" href="${backHref}">← Retour au programme</a>
  <a class="src" href="${srcHref}">📄 Source .md</a>
</div>
<div class="content">
${bodyHtml}
</div>
<footer>Applied AI Course Platform — Powered by SpawnKit · Instructeur : Yann Isola 🎭</footer>
</body>
</html>`;
}

const LEVEL_NAME = { beginner: 'Débutant 🟢', intermediate: 'Intermédiaire 🟡', advanced: 'Avancé 🔴' };
const DOCS = [
  { dir: 'doc-prof', file: 'guide.md', out: 'guide.html', kind: '📝 Guide du professeur' },
  { dir: 'exercises', file: 'exercises.md', out: 'exercises.html', kind: '✏️ Exercices' },
];

/**
 * Post-process rendered HTML to convert checkbox markers into real <input type="checkbox">.
 * Handles:
 *   ☐  → unchecked checkbox
 *   ☑ ✅ → checked checkbox
 *   [ ] in <li> → unchecked checkbox + task-list-item class
 *   [x] / [X] in <li> → checked checkbox + task-list-item class
 */
function makeCheckboxesClickable(html) {
  let id = 0;
  // 1. ☐ → unchecked checkbox (in tables and inline)
  html = html.replace(/☐/g, () => `<input type="checkbox" id="cb${++id}">`);
  // 2. ☑ or ✅ → checked checkbox
  html = html.replace(/[☑✅]/g, () => `<input type="checkbox" id="cb${++id}" checked>`);
  // 3. <li>[ ] ... → task list item with unchecked checkbox
  html = html.replace(/<li>\s*\[ \]/g, () => `<li class="task-list-item"><input type="checkbox" id="cb${++id}">`);
  // 4. <li>[x] ... or <li>[X] ... → task list item with checked checkbox
  html = html.replace(/<li>\s*\[[xX]\]/g, () => `<li class="task-list-item"><input type="checkbox" id="cb${++id}" checked>`);
  return html;
}

let built = 0, missing = 0;
for (const level of LEVELS) {
  const levelDir = path.join(ROOT, level);
  if (!fs.existsSync(levelDir)) continue;
  const sessions = fs.readdirSync(levelDir).filter(d => d.startsWith('session-')).sort();
  for (const sess of sessions) {
    const num = sess.replace('session-', '');
    for (const doc of DOCS) {
      const mdPath = path.join(levelDir, sess, doc.dir, doc.file);
      if (!fs.existsSync(mdPath)) { missing++; continue; }
      const src = fs.readFileSync(mdPath, 'utf8');
      let bodyHtml = md.render(src);
      // Post-process: make checkboxes interactive
      bodyHtml = makeCheckboxesClickable(bodyHtml);
      const html = page({
        title: `${doc.kind} — ${level}/${sess}`,
        badge: `Applied AI · ${LEVEL_NAME[level]} · Session ${parseInt(num, 10)}`,
        kind: doc.kind,
        bodyHtml,
        backHref: '/',
        srcHref: `/${level}/${sess}/${doc.dir}/${doc.file}`,
      });
      fs.writeFileSync(path.join(levelDir, sess, doc.dir, doc.out), html, 'utf8');
      built++;
    }
  }
}
console.log(`Rendered HTML docs: ${built}${missing ? ` (missing sources: ${missing})` : ''}`);
console.log('✅ Guides + exercises rendered.');
