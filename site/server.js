const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_PORT = 3480;
const COURSE_ROOT = path.resolve(__dirname, '..');
const CANONICAL_ROOT = path.join(COURSE_ROOT, 'canonical');
const ENGLISH_ROOT = path.join(CANONICAL_ROOT, 'en');
const LEVELS = [
  { id: 'beginner', name: 'Débutant', emoji: '🟢', description: 'Comprendre et pratiquer sans prérequis', systems: '/core/fr/beginner.html' },
  { id: 'intermediate', name: 'Intermédiaire', emoji: '🟡', description: 'Construire, évaluer et déployer des produits IA', systems: '/core/fr/intermediate.html' },
  { id: 'advanced', name: 'Avancé', emoji: '🔴', description: 'Architectures, fiabilité et optimisation en production', systems: '/core/fr/advanced.html' },
];
const SESSION_TITLES = {
  beginner: ["C’est quoi l’IA ?", 'Comment l’ordinateur comprend le langage', 'L’art du prompting', 'L’IA peut se tromper', 'L’IA multimodale', 'L’IA dans la vraie vie', 'Les règles du jeu', 'Mon premier assistant IA', 'L’IA et mes données', 'Projet final'],
  intermediate: ['Fondements : Transformers & Tokenisation', 'Prompting professionnel', 'Sortie structurée & évaluations', 'RAG : mémoire du modèle', 'Outils & tool calling', 'La boucle agentique', 'Multi-agents & MCP', 'Infrastructure & déploiement', 'Construire des produits IA', 'Gouvernance & projet final'],
  advanced: ['API Claude en profondeur', 'Tool use avancé', 'Agent SDK', 'Architecture multi-agents', 'MCP en profondeur', 'Agents de code & CI/CD', 'Prompt engineering avancé', 'Contexte & fiabilité', 'Scénarios d’architecture', 'Examen blanc & projet'],
};
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
};

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fileExists(relativePath) {
  return fs.existsSync(path.join(COURSE_ROOT, relativePath));
}

function sessionCard(level, index) {
  const number = String(index + 1).padStart(2, '0');
  const base = `${level.id}/session-${number}`;
  const items = [
    ['Cours', 'webpage/index.html'], ['Guide', 'doc-prof/guide.html'],
    ['Exercices', 'exercises/exercises.html'], ['Quiz', 'quiz/quiz.html'], ['Slides', 'slides/slides.html'],
  ].filter(([, file]) => fileExists(`${base}/${file}`));
  const links = items.map(([label, file], itemIndex) => `<a${itemIndex === 0 ? ' class="primary"' : ''} href="/fr/${base}/${file}">${label}</a>`).join('');
  return `<article class="session"><div><span>Session ${index + 1}</span><h3>${escapeHtml(SESSION_TITLES[level.id][index])}</h3></div><nav aria-label="Supports de la session ${index + 1}">${links}</nav></article>`;
}

function generateFrenchIndex() {
  const sections = LEVELS.map(level => `<section id="${level.id}" class="level"><header><div class="level-title"><b>${level.emoji}</b><div><p>${level.name}</p><h2>${escapeHtml(level.description)}</h2></div></div><a class="systems" href="${level.systems}">Systèmes IA : tokenizer, CPU/GPU, quantification, cache KV →</a></header><div class="sessions">${SESSION_TITLES[level.id].map((_, index) => sessionCard(level, index)).join('')}</div></section>`).join('');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Programme Applied AI bilingue : 30 sessions, supports, exercices, quiz et tronc commun systèmes."><title>Applied AI — Programme complet</title><style>
:root{--ink:#17212d;--teal:#0f7a6c;--mint:#e9f6f3;--paper:#f4f7f6;--line:#d7e2df;--copper:#a45125}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}.hero{padding:64px 20px 48px;color:#fff;background:linear-gradient(135deg,var(--ink),var(--teal))}.hero>div,.content{max-width:1080px;margin:auto}.top{display:flex;justify-content:space-between;align-items:center;gap:16px}.language{padding:8px 14px;border:1px solid rgba(255,255,255,.5);border-radius:999px;color:#fff;text-decoration:none;font-weight:750}.hero h1{font-size:clamp(2.3rem,6vw,4.8rem);line-height:1;margin:42px 0 14px}.hero .lead{max-width:680px;font-size:1.15rem;opacity:.88}.stats,.jump{display:flex;gap:9px;flex-wrap:wrap;margin-top:22px}.stats span,.jump a{padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.13);color:#fff;text-decoration:none}.content{padding:36px 16px 72px}.level{margin-bottom:52px;scroll-margin-top:16px}.level>header{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:22px;background:#fff;border:1px solid var(--line);border-radius:18px}.level-title{display:flex;gap:16px;align-items:center}.level-title b{font-size:2.2rem}.level-title p{margin:0;color:var(--teal);font-weight:850;text-transform:uppercase;letter-spacing:.08em}.level-title h2{margin:2px 0;font-size:1.25rem}.systems{max-width:380px;padding:10px 14px;border-radius:12px;background:var(--mint);color:var(--teal);font-weight:760;text-decoration:none}.sessions{display:grid;gap:9px;margin-top:12px}.session{display:grid;grid-template-columns:minmax(230px,1fr) minmax(360px,auto);gap:18px;align-items:center;padding:16px 18px;background:#fff;border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px}.session span{font-size:.75rem;color:var(--teal);font-weight:850;text-transform:uppercase}.session h3{margin:2px 0;font-size:1rem}.session nav{display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap}.session a{padding:6px 10px;border-radius:7px;background:#eef2f1;color:#344;text-decoration:none;font-size:.8rem;font-weight:700}.session a.primary{background:var(--teal);color:#fff}.session a:hover,.systems:hover{outline:2px solid var(--copper);outline-offset:1px}footer{padding:28px;text-align:center;color:#68747b;border-top:1px solid var(--line)}@media(max-width:760px){.hero{padding-top:32px}.level>header,.session{grid-template-columns:1fr;display:grid}.systems{max-width:none}.session nav{justify-content:flex-start}.session a{min-height:40px;display:inline-flex;align-items:center}.top{align-items:flex-start}}
</style></head><body><header class="hero"><div><div class="top"><strong>Applied AI · SpawnKit</strong><a class="language" href="/en/" hreflang="en">English edition</a></div><h1>Comprendre.<br>Construire. Déployer.</h1><p class="lead">Un parcours en 30 sessions, avec supports, exercices, quiz et un tronc commun dédié aux systèmes d’inférence.</p><div class="stats"><span>30 sessions</span><span>3 niveaux</span><span>150 supports</span><span>FR + EN</span></div><nav class="jump" aria-label="Niveaux">${LEVELS.map(level => `<a href="#${level.id}">${level.emoji} ${level.name}</a>`).join('')}</nav></div></header><main class="content">${sections}</main><footer>Applied AI Course · SpawnKit</footer></body></html>`;
}

function safeFile(root, relativePath) {
  if (path.isAbsolute(relativePath)) return null;
  // Reject any traversal segment before resolution. `relativePath` arrives
  // already percent-decoded, so `%2e%2e%2f` has become `../` by this point and
  // must be rejected explicitly — resolving it against a broad root (the repo
  // itself) would otherwise expose non-published files such as .git/config.
  if (relativePath.split(/[\\/]/).some(segment => segment === '..')) return null;
  const resolvedRoot = path.resolve(root);
  const candidate = path.resolve(resolvedRoot, `.${path.sep}${relativePath}`);
  if (candidate !== resolvedRoot && !candidate.startsWith(`${resolvedRoot}${path.sep}`)) return null;
  return candidate;
}

function sendFile(res, root, relativePath, htmlTransform) {
  const filePath = safeFile(root, relativePath);
  if (!filePath || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Not found'); return;
  }
  const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
  const headers = { 'Content-Type': type, 'Cache-Control': type.startsWith('text/html') ? 'no-cache' : 'public, max-age=300', 'X-Content-Type-Options': 'nosniff' };
  if (type.startsWith('text/html') && htmlTransform) {
    const html = htmlTransform(fs.readFileSync(filePath, 'utf8'));
    res.writeHead(200, headers); res.end(html); return;
  }
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
}

function sendFrenchMaterial(res, relativePath) {
  const englishPath = `/en/${relativePath}`;
  sendFile(res, COURSE_ROOT, relativePath, html => {
    // New bilingual artifacts already carry a reciprocal locale control. Avoid
    // injecting a second fixed switcher that can cover Quiz on narrow screens.
    if (/hreflang=["']en["']/i.test(html)) return html;
    const switcher = `<a class="locale-switch" hreflang="en" href="${escapeHtml(englishPath)}" style="position:fixed;z-index:9999;right:1rem;top:1rem;padding:.55rem .85rem;border-radius:999px;background:#fff;color:#0f7a6c;border:2px solid #0f7a6c;font:700 14px system-ui;text-decoration:none">English</a>`;
    return /<body\b[^>]*>/i.test(html) ? html.replace(/<body\b[^>]*>/i, match => `${match}${switcher}`) : html;
  });
}

function createServer() {
  return http.createServer((req, res) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { res.writeHead(400); res.end('Bad request'); return; }
    if (pathname.includes('\0')) { res.writeHead(400); res.end('Bad request'); return; }
    if (pathname === '/favicon.ico') {
      res.writeHead(204, { 'Cache-Control': 'public, max-age=86400' });
      res.end(); return;
    }
    if (pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ status: 'ok', service: 'ai-course', revision: process.env.APP_REVISION || 'unknown', locales: ['fr', 'en'] })); return;
    }
    if (pathname === '/en') { res.writeHead(308, { Location: '/en/' }); res.end(); return; }
    if (pathname === '/fr') { res.writeHead(308, { Location: '/fr/' }); res.end(); return; }
    if (pathname === '/' || pathname === '/fr/' || pathname === '/fr/index.html') { sendFile(res, path.join(CANONICAL_ROOT, 'fr'), 'index.html'); return; }
    if (pathname === '/en/' || pathname === '/en/index.html') { sendFile(res, ENGLISH_ROOT, 'index.html'); return; }
    if (pathname.startsWith('/en/')) { sendFile(res, ENGLISH_ROOT, pathname.slice(4)); return; }
    if (pathname.startsWith('/fr/')) { sendFrenchMaterial(res, pathname.slice(4)); return; }
    if (pathname.startsWith('/systems/')) { sendFile(res, COURSE_ROOT, pathname.slice(1)); return; }
    if (pathname.startsWith('/interactives/')) { sendFile(res, COURSE_ROOT, pathname.slice(1)); return; }
    if (pathname.startsWith('/maic/')) { sendFile(res, COURSE_ROOT, pathname.slice(1)); return; }
    if (pathname.startsWith('/core/')) { sendFile(res, COURSE_ROOT, pathname.slice(1)); return; }
    if (pathname.startsWith('/assets/')) { sendFile(res, COURSE_ROOT, pathname.slice(1)); return; }
    if (/^\/(beginner|intermediate|advanced)\//.test(pathname)) { sendFrenchMaterial(res, pathname.slice(1)); return; }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Not found');
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || DEFAULT_PORT);
  createServer().listen(port, '127.0.0.1', () => console.log(`ai-course listening on 127.0.0.1:${port}`));
}

module.exports = { createServer, generateFrenchIndex, safeFile };
