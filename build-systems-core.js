#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const MarkdownIt = require('markdown-it');

const ROOT = __dirname;
const LOCALES = ['fr', 'en'];
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const LABELS = {
  en: { home: 'Course home', other: 'Français', title: 'Inference Systems Core', levels: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' } },
  fr: { home: 'Accueil du cours', other: 'English', title: 'Tronc commun — systèmes d’inférence', levels: { beginner: 'Débutant', intermediate: 'Intermédiaire', advanced: 'Avancé' } },
};

function slugify(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function renderer() {
  const md = new MarkdownIt({ html: true, linkify: true, typographer: true });
  const original = md.renderer.rules.heading_open || ((tokens, index, options, env, self) => self.renderToken(tokens, index, options));
  md.renderer.rules.heading_open = (tokens, index, options, env, self) => {
    const next = tokens[index + 1];
    if (next && next.type === 'inline') tokens[index].attrSet('id', slugify(next.content));
    return original(tokens, index, options, env, self);
  };
  return md;
}

const CSS = `
:root{--ink:#17212d;--teal:#0f7a6c;--copper:#a45125;--mint:#e9f6f3;--paper:#f4f7f6;--line:#d7e2df}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.7 system-ui,-apple-system,Segoe UI,sans-serif}
nav{position:sticky;top:0;z-index:10;display:flex;justify-content:space-between;gap:12px;align-items:center;padding:12px max(16px,calc((100vw - 980px)/2));background:rgba(23,33,45,.96);color:#fff;backdrop-filter:blur(12px)}
nav a{color:#fff;text-decoration:none;font-weight:750}.switch{padding:6px 11px;border:1px solid rgba(255,255,255,.35);border-radius:999px}
header{background:linear-gradient(135deg,var(--ink),var(--teal));color:#fff;padding:54px 20px 42px}header>div,main{max-width:920px;margin:auto}header p{max-width:720px;opacity:.86}
.levels{display:flex;gap:8px;flex-wrap:wrap;margin-top:20px}.levels a{color:#fff;text-decoration:none;padding:7px 13px;border-radius:999px;background:rgba(255,255,255,.14)}.levels a[aria-current=page]{background:#fff;color:var(--teal)}
main{padding:34px 20px 72px;background:#fff}.coverage-anchor{display:block;scroll-margin-top:72px}h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.06;margin:0}h2{margin-top:2.7rem;padding-top:.4rem;color:var(--teal);border-bottom:3px solid var(--mint)}h3{color:var(--copper)}blockquote{margin:1.3rem 0;padding:10px 18px;background:var(--mint);border-left:5px solid var(--teal)}
code{padding:.1em .35em;border-radius:5px;background:var(--mint)}pre{overflow:auto;padding:18px;border-radius:12px;background:var(--ink);color:#fff}pre code{background:transparent}table{display:block;width:100%;overflow-x:auto;border-collapse:collapse;margin:1.2rem 0}th,td{min-width:150px;padding:10px 12px;border:1px solid var(--line);text-align:left}th{background:var(--teal);color:#fff}li{margin:.35rem 0}footer{text-align:center;padding:22px;color:#667}
@media(max-width:600px){body{font-size:16px}header{padding-top:38px}main{padding-inline:16px}nav{font-size:14px}h2{scroll-margin-top:72px}}
`;

function page(locale, level, source) {
  const labels = LABELS[locale];
  const otherLocale = locale === 'en' ? 'fr' : 'en';
  const md = renderer();
  const body = md.render(source.replace(/<!--\s*coverage:([a-z-]+)\s*-->/g, '<span id="coverage-$1" class="coverage-anchor"></span>'));
  const levelLinks = LEVELS.map(item => `<a href="/core/${locale}/${item}.html"${item === level ? ' aria-current="page"' : ''}>${labels.levels[item]}</a>`).join('');
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${labels.title}: tokenizer, CPU vs GPU, quantization and KV cache"><title>${labels.title} — ${labels.levels[level]}</title><style>${CSS}</style></head><body><nav><a href="/${locale}/">← ${labels.home}</a><a class="switch" href="/core/${otherLocale}/${level}.html" hreflang="${otherLocale}">${labels.other}</a></nav><header><div><p>${labels.title}</p><h1>${labels.levels[level]}</h1><div class="levels">${levelLinks}</div></div></header><main>${body}</main><footer>Applied AI · SpawnKit</footer></body></html>`;
}

let built = 0;
for (const locale of LOCALES) {
  for (const level of LEVELS) {
    const input = path.join(ROOT, 'curriculum', 'systems-core', locale, `${level}.md`);
    const output = path.join(ROOT, 'core', locale, `${level}.html`);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, page(locale, level, fs.readFileSync(input, 'utf8')));
    built += 1;
  }
}
console.log(`Systems core rendered: ${built}`);
