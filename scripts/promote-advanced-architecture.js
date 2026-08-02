#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const {
  LOCALES, SUPPORTS, sessions, page, interactive, generatePreview,
} = require('../advanced-architecture-preview/generate');

const ROOT = path.resolve(__dirname, '..');
const DESTINATIONS = {
  course: 'webpage/index.html',
  guide: 'doc-prof/guide.html',
  exercises: 'exercises/exercises.html',
  quiz: 'quiz/quiz.html',
  slides: 'slides/slides.html',
};
const SOURCES = {
  guide: ['doc-prof/guide.md'],
  exercises: ['exercises/exercises.md'],
  quiz: ['quiz/quiz.md'],
  slides: ['slides/slides.md', 'slides/.slides.marp.md'],
};

function localeRoot(locale) {
  return locale === 'fr' ? ROOT : path.join(ROOT, 'canonical', 'en');
}

function sessionNumber(session) {
  return session.code.slice(1).padStart(2, '0');
}

function canonicalRoute(locale, session, support) {
  const prefix = locale === 'en' ? '/en' : '';
  return `${prefix}/advanced/session-${sessionNumber(session)}/${DESTINATIONS[support]}`;
}

function canonicalHtml(session, locale, support) {
  const other = locale === 'en' ? 'fr' : 'en';
  const otherRoute = canonicalRoute(other, session, support);
  return page(session, locale, support)
    .replace('data-preview-only="true"', 'data-canonical-course="true"')
    .replace(/<a class="locale"[\s\S]*?<\/a>/, `<a class="locale" hreflang="${other}" href="${otherRoute}">${locale === 'en' ? 'Français' : 'English'}</a>`)
    .replace(/<span class="badge">[\s\S]*?<\/span>/, `<span class="badge">${locale === 'en' ? 'Advanced architecture' : 'Architecture avancée'} · ${session.code}</span>`)
    .replaceAll('../../interactive/attention-memory-lab.html', '/interactives/attention-memory-lab.html');
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&times;/g, '×')
    .replace(/&rarr;/g, '→')
    .replace(/&le;/g, '≤')
    .replace(/&ge;/g, '≥')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function visibleMarkdown(html, marp = false) {
  const main = html.match(/<main>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) throw new Error('canonical page has no <main>');
  let text = main
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
    .replace(/<code>([\s\S]*?)<\/code>/gi, '`$1`')
    .replace(/<strong>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<em>([\s\S]*?)<\/em>/gi, '*$1*')
    .replace(/<summary>([\s\S]*?)<\/summary>/gi, '\n### $1\n')
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '\n$1\n')
    .replace(/<br\s*\/?\s*>/gi, '\n')
    .replace(/<[^>]+>/g, '\n');
  text = decodeEntities(text)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (marp) {
    text = text.replace(/^## /gm, '\n---\n\n## ');
    return `---\nmarp: true\nlang: ${/\bArchitecture notebook\b/.test(text) ? 'en' : 'fr'}\npaginate: true\n---\n\n${text}\n`;
  }
  return `${text}\n`;
}

function canonicalInteractive() {
  const teachingBoundary = '<section id="assumptions"><h2>Assumptions / Hypothèses</h2><p><strong>Formula / Formule:</strong> score(q, k) = q · k / √d; weightᵢ = exp(scoreᵢ) / Σⱼ exp(scoreⱼ); output = Σᵢ weightᵢ × valueᵢ.</p><p><strong>Approximation boundary / Limite de l’approximation:</strong> the vectors are fixed teaching fixtures. They expose causal masking, softmax weighting, value blending, and state-shape trade-offs; they do not reproduce learned projections, multi-head concatenation, or a production model.</p></section>';
  return interactive().replace('<section><h2 id="caveat-title">', `${teachingBoundary}<section><h2 id="caveat-title">`);
}

function promote() {
  generatePreview();
  const written = [];
  for (const locale of LOCALES) for (const session of sessions) for (const support of SUPPORTS) {
    const html = canonicalHtml(session, locale, support);
    const destination = path.join(localeRoot(locale), 'advanced', `session-${sessionNumber(session)}`, DESTINATIONS[support]);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, html);
    written.push(path.relative(ROOT, destination));
    for (const source of SOURCES[support] || []) {
      const sourcePath = path.join(localeRoot(locale), 'advanced', `session-${sessionNumber(session)}`, source);
      fs.mkdirSync(path.dirname(sourcePath), { recursive: true });
      fs.writeFileSync(sourcePath, visibleMarkdown(html, source.endsWith('.marp.md')));
      written.push(path.relative(ROOT, sourcePath));
    }
  }
  const interactivePath = path.join(ROOT, 'interactives', 'attention-memory-lab.html');
  fs.writeFileSync(interactivePath, canonicalInteractive());
  written.push(path.relative(ROOT, interactivePath));
  console.log(`Promoted ${written.length} canonical architecture artifacts (${new Set(written).size} unique).`);
}

if (require.main === module) promote();
module.exports = { canonicalHtml, canonicalInteractive, visibleMarkdown, promote };
