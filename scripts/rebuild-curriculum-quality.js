#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const MarkdownIt = require('markdown-it');
const { sessions } = require('../curriculum-expansion/content');
const { assets: deckAssets } = require('../curriculum-expansion/deck-assets');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'curriculum-expansion/sources/architecture-chapters-08-16.md');
const THEME = path.join(ROOT, 'themes/spawnkit.css');
const md = new MarkdownIt({ html: true, linkify: true, typographer: true });
const keySequences = ['ABCDABCD', 'BCADBCAD', 'CDABCDAB', 'DABCDBAC', 'ACBDACBD', 'BDACBDAC', 'CADBCADB', 'DBCADBCA'];

const ui = {
  fr: {
    home: 'Accueil du cours', other: 'English', course: 'Cours', guide: 'Guide', exercises: 'Exercices', quiz: 'Quiz', slides: 'Slides',
    show: 'Afficher la réponse', source: 'Source .md', back: 'Retour au programme', teacher: 'Guide du professeur', packet: 'Exercices corrigés',
  },
  en: {
    home: 'Course home', other: 'Français', course: 'Course', guide: 'Guide', exercises: 'Exercises', quiz: 'Quiz', slides: 'Slides',
    show: 'Show answer', source: 'Markdown source', back: 'Back to course', teacher: 'Teacher guide', packet: 'Exercises with solutions',
  },
};
const DOC_CSS = `:root{--ink:#1A2230;--teal:#0F7A6C;--copper:#B4612A;--mint:#E9F6F3;--paper:#F4F7F6;--line:#d7e2df}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.7 'Segoe UI','Helvetica Neue',Arial,sans-serif}.doc-header{background:var(--ink);color:var(--mint);padding:1.6rem 1.5rem;text-align:center}.doc-header .badge{display:inline-block;background:var(--teal);color:#fff;padding:.2rem .8rem;border-radius:999px;font-size:.8rem;font-weight:700}.doc-header .kind{margin-top:.45rem}.toolbar{position:sticky;top:0;z-index:20;text-align:center;padding:.8rem;background:#fff;border-bottom:1px solid var(--line)}.toolbar a{display:inline-block;text-decoration:none;font-weight:700;font-size:.85rem;margin:.2rem .35rem;padding:.4rem 1rem;border-radius:8px}.toolbar .back{background:var(--mint);color:var(--teal)}.toolbar .src{background:var(--copper);color:#fff}.content{max-width:820px;margin:auto;padding:2rem 1.4rem 4rem;overflow-wrap:anywhere}.content h1{color:var(--teal);font-size:1.9rem}.content h2{color:var(--ink);border-bottom:3px solid var(--teal);padding-bottom:.3rem;margin:2rem 0 .6rem;font-size:1.4rem}.content h3{color:var(--copper);margin:1.4rem 0 .4rem}.content h4{color:var(--ink)}.content strong{color:var(--teal)}.content blockquote{border-left:6px solid var(--copper);background:var(--mint);margin:1rem 0;padding:.7rem 1.1rem;border-radius:8px}.content code{background:var(--mint);padding:.1em .35em;border-radius:5px;overflow-wrap:anywhere;word-break:break-word}.content pre{background:var(--ink);color:var(--mint);padding:1rem;border-radius:10px;overflow:auto}.content table{border-collapse:collapse;width:100%;margin:1rem 0;box-shadow:0 2px 8px #1a223014}.content th{background:var(--teal);color:#fff;text-align:left;padding:.6rem .9rem}.content td{padding:.55rem .9rem;border-top:1px solid #e2e8e6;background:#fff}.content details{background:#fff;border:1px solid var(--line);border-left:5px solid var(--teal);border-radius:9px;padding:.8rem 1rem;margin:.8rem 0}.content summary{cursor:pointer;font-weight:800}.content hr{border:0;border-top:2px dashed #cfdcd9;margin:1.6rem 0}footer{text-align:center;padding:1.4rem;color:#6b7684;border-top:1px solid var(--line)}@media(max-width:560px){.content{padding:1.2rem .9rem 3rem}.toolbar a{margin:.15rem}.content table{display:block;overflow:auto}}`;
const COURSE_CSS = `:root{--ink:#17212d;--teal:#0f7a6c;--mint:#e9f6f3;--paper:#f4f7f6;--line:#d7e2df;--copper:#a45125}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.68 system-ui,-apple-system,Segoe UI,sans-serif}header{padding:3.6rem 1.2rem;color:#fff;background:linear-gradient(135deg,var(--ink),var(--teal))}header>div,main{max-width:940px;margin:auto}header h1{font-size:clamp(2.2rem,6vw,4rem);line-height:1.04;margin:.7rem 0}header p{max-width:760px;font-size:1.12rem}nav{display:flex;gap:.55rem;flex-wrap:wrap;margin-top:1rem}nav a,.button{padding:.55rem .8rem;border-radius:.6rem;background:var(--mint);color:var(--teal);font-weight:800;text-decoration:none}main{padding:2rem 1rem 5rem}.card,.source-development,details{background:#fff;border:1px solid var(--line);border-radius:14px;padding:1rem 1.2rem;margin:1rem 0}.concept-development{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.concept-development>*{min-width:0}.concept-development .card{margin:0}.formula{font:700 1rem/1.5 ui-monospace,monospace;background:var(--ink);color:#fff;overflow-wrap:anywhere}.worked{border-left:6px solid var(--teal)}.caveat{border-left:6px solid var(--copper)}h2{color:var(--teal);margin-top:2.2rem}h3{color:var(--copper)}summary{cursor:pointer;font-weight:800}.meta{display:flex;gap:.4rem;flex-wrap:wrap}.meta span{background:#ffffff22;padding:.35rem .65rem;border-radius:999px}.source-development ul{padding-left:1.4rem}@media(max-width:680px){.concept-development{grid-template-columns:1fr}header{padding-top:2.4rem}}`;

function esc(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
function loc(value, locale) { return typeof value === 'string' ? value : value[locale]; }
function sessionDir(session, locale) {
  const base = locale === 'fr' ? ROOT : path.join(ROOT, 'canonical/en');
  return path.join(base, session.level, `session-${String(session.number).padStart(2, '0')}`);
}
function write(file, value) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, value, 'utf8'); }
function route(session, locale) { return `/${locale}/${session.level}/session-${String(session.number).padStart(2, '0')}`; }
function supportNav(session, locale) {
  const labels = ui[locale];
  const base = route(session, locale);
  return [['webpage/index.html', labels.course], ['doc-prof/guide.html', labels.guide], ['exercises/exercises.html', labels.exercises], ['quiz/quiz.html', labels.quiz], ['slides/slides.html', labels.slides]]
    .map(([file, label]) => `<a href="${base}/${file}">${label}</a>`).join('');
}

function chapterBlocks() {
  const source = fs.readFileSync(SOURCE, 'utf8');
  const starts = [...source.matchAll(/^# Chapter (\d+)\b/gm)];
  const result = new Map();
  starts.forEach((match, index) => result.set(Number(match[1]), source.slice(match.index, starts[index + 1]?.index || source.length).trim()));
  return result;
}
const chapters = chapterBlocks();

function localizedChapter(chapter, locale) {
  const lines = chapters.get(chapter).split('\n').filter((_, index, all) => {
    const recap = all.findIndex(line => /^# One-page bilingual recap/.test(line));
    return recap < 0 || index < recap;
  });
  const out = [];
  for (const line of lines) {
    if (locale === 'en') {
      if (/^## Chapitre|^### \d+\.\d+ /.test(line) || /^\*\*(?:FR|Exemple détaillé|Pourquoi c’est important|Vérification rapide)/.test(line) || /^\s+- FR:/.test(line)) continue;
      out.push(line
        .replace(/^- EN:\s*/, '- ')
        .replace(/^## (\d+\.\d+\s+)/, '### $1')
        .replace(/^\*\*Goal \/ But — EN:\*\*\s*/, '**Goal:** ')
        .replace(/^\*\*Intuition — EN:\*\*\s*/, '**Intuition:** ')
        .replace(/^\*\*Worked example — EN:\*\*\s*/, '**Worked example:** ')
        .replace(/^\*\*Why it matters — EN:\*\*\s*/, '**Why it matters:** ')
        .replace(/^\*\*Quick check — EN:\*\*\s*/, '**Quick check:** ')
        .replace(/^(\*\*(?:Goal|Intuition|Worked example|Why it matters|Quick check):\*\*)\s*(?:Goal|Intuition|Worked example|Why it matters|Quick check):\s*/i, '$1 ')
        .replace(/^\*\*Step-by-step \/ Étape par étape\*\*/, '**Step by step**'));
    } else {
      if (/^# Chapter|^## \d+\.\d+ /.test(line) || /^\*\*(?:Goal \/ But|Intuition|Worked example|Why it matters|Quick check)/.test(line) || /^- EN:/.test(line)) continue;
      out.push(line
        .replace(/^\s+- FR:\s*/, '- ')
        .replace(/^\*\*FR :\*\*\s*/, '')
        .replace(/^\*\*Exemple détaillé — FR:\*\*\s*/, '**Exemple détaillé :** ')
        .replace(/^\*\*Pourquoi c’est important — FR:\*\*\s*/, '**Pourquoi c’est important :** ')
        .replace(/^\*\*Vérification rapide — FR:\*\*\s*/, '**Vérification rapide :** ')
        .replace(/^(\*\*(?:Exemple détaillé|Pourquoi c’est important|Vérification rapide) :\*\*)\s*(?:Exemple détaillé|Pourquoi c’est important|Vérification rapide)\s*:\s*/i, '$1 ')
        .replace(/^\*\*Step-by-step \/ Étape par étape\*\*/, '**Étape par étape**'));
    }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
function teachingDevelopment(session, locale) {
  if (session.chapter) return localizedChapter(session.chapter, locale);
  return session.concepts.map(concept => `### ${loc(concept.title, locale)}\n\n${loc(concept.body, locale)}${concept.formula ? `\n\n> **${locale === 'fr' ? 'Formule de travail' : 'Working formula'}:** \`${concept.formula}\`` : ''}`).join('\n\n');
}
function sourceDevelopmentHtml(session, locale) {
  const rendered = md.render(localizedChapter(session.chapter, locale));
  const chunks = rendered.split(/(?=<h3>)/).filter(Boolean);
  return chunks.map((chunk, index) => index === 0
    ? `<div class="source-chapter-intro">${chunk}</div>`
    : `<article class="source-development" data-source-unit="${index}">${chunk}</article>`).join('');
}
function misconceptionRows(session, locale) {
  const fr = locale === 'fr';
  return session.concepts.slice(0, 3).map((concept, index) => {
    const title = loc(concept.title, locale).replace(/^\d+\.\s*/, '');
    const correction = loc(concept.body, locale);
    const belief = fr ? `« ${title} suffit à garantir le résultat, sans hypothèse ni mesure. »` : `“${title} guarantees the outcome without assumptions or measurement.”`;
    const probe = fr ? `Demander un contre-exemple, puis faire reformuler le mécanisme avec sa condition de validité.` : `Ask for a counterexample, then restate the mechanism with its validity condition.`;
    return `| ${index + 1} | ${belief} | ${correction} | ${probe} |`;
  }).join('\n');
}
function diagnosticQuestions(session, locale) {
  const fr = locale === 'fr';
  return session.concepts.slice(0, 3).map((concept, index) => `${index + 1}. ${fr ? 'Expliquez en une phrase' : 'Explain in one sentence'}: **${loc(concept.title, locale).replace(/^\d+\.\s*/, '')}**. ${fr ? 'Quelle observation rendrait votre explication fausse ?' : 'What observation would falsify your explanation?'}`).join('\n');
}
function localizedSource(source, locale) {
  if (locale === 'en') return source;
  if (/^Owner-supplied bilingual course packet/.test(source)) return source.replace('Owner-supplied bilingual course packet', 'Dossier de cours bilingue fourni par le propriétaire').replace(/Chapter (\d+)/, 'chapitre $1');
  if (/^Course source packet supplied by the owner/.test(source)) return 'Dossier source fourni par le propriétaire; les détails sur des produits nommés restent attribués à cette source jusqu’à vérification primaire.';
  return source;
}
function sourceMarkdown(session, locale) {
  const title = locale === 'fr' ? 'Sources et frontière de preuve' : 'Sources and evidence boundary';
  return `## ${title}\n\n${session.sources.map(source => `- ${localizedSource(source, locale)}`).join('\n')}\n\n> **${locale === 'fr' ? 'Portée' : 'Scope'}:** ${loc(session.evidence, locale)} ${locale === 'fr' ? 'Ces références soutiennent le cadre de la session; elles ne transforment pas un choix de produit rapporté en résultat indépendant.' : 'These references support the session frame; they do not turn a reported product choice into an independently verified result.'}`;
}
function sourceHtml(session, locale) {
  return `<section class="card evidence"><h2>${locale === 'fr' ? 'Sources et frontière de preuve' : 'Sources and evidence boundary'}</h2><ul>${session.sources.map(source => `<li>${esc(localizedSource(source, locale))}</li>`).join('')}</ul><p><strong>${locale === 'fr' ? 'Portée' : 'Scope'}:</strong> ${esc(loc(session.evidence, locale))}</p></section>`;
}
const bi = (fr, en) => ({ fr, en });
const exerciseVariants = {
  'beginner-11': {
    prompt: bi('Remplacez l’entrée 2 par 2,4 en gardant le poids 0,4 et la cible 1. Prédisez si l’erreur augmente ou diminue, puis recalculez prédiction et erreur avant toute mise à jour.', 'Replace input 2 with 2.4 while keeping weight 0.4 and target 1. Predict whether error increases or decreases, then recompute prediction and error before any update.'),
    solution: bi('La prédiction devient 0,4×2,4=0,96 et l’erreur cible−prédiction passe de 0,20 à 0,04. L’ajustement garde la même direction, mais son amplitude doit diminuer car le modèle est déjà plus proche de la cible.', 'Prediction becomes 0.4×2.4=0.96 and target-minus-prediction error falls from 0.20 to 0.04. The update keeps the same direction but should be smaller because the model is already closer to target.'),
  },
  'intermediate-11': {
    prompt: bi('Ajoutez un sixième token à la séquence de cinq tokens. Tracez les paires entrée→cible avant et après, puis indiquez ce qui change dans le lot sans prétendre que ce seul exemple améliore le modèle.', 'Append a sixth token to the five-token sequence. Trace input→target pairs before and after, then state what changes in the batch without claiming that this one example improves the model.'),
    solution: bi('Cinq tokens produisent quatre paires de prochain token; six tokens en produisent cinq. Le lot gagne une position supervisée et une étape de calcul, mais la qualité dépend encore du filtrage, de la diversité et de nombreuses mises à jour.', 'Five tokens produce four next-token pairs; six tokens produce five. The batch gains one supervised position and one computation step, but quality still depends on filtering, diversity, and many updates.'),
  },
  'advanced-11': {
    prompt: bi('Augmentez le logit cible de 2 à 2,4 en gardant les deux autres logits à 1 et 0. Recalculez softmax et entropie croisée pour la cible 0.', 'Increase the target logit from 2 to 2.4 while keeping the other logits at 1 and 0. Recompute softmax and cross-entropy for target 0.'),
    solution: bi('Softmax passe d’environ [0,665;0,245;0,090] à [0,748;0,184;0,068]. La perte −log p(cible) passe d’environ 0,408 à 0,291 : augmenter le logit cible relativement aux autres réduit la perte.', 'Softmax moves from about [0.665,0.245,0.090] to [0.748,0.184,0.068]. Loss −log p(target) falls from about 0.408 to 0.291: raising the target logit relative to the others reduces loss.'),
  },
  'advanced-12': {
    prompt: bi('Augmentez la première composante de q de 2 à 2,4, sans changer les clés. Recalculez les deux scores divisés par √4 et les poids d’attention.', 'Increase q’s first component from 2 to 2.4 without changing the keys. Recompute both scores divided by √4 and the attention weights.'),
    solution: bi('Les scores mis à l’échelle passent de [1,5;1] à [1,7;1]. Les poids softmax passent d’environ [0,622;0,378] à [0,668;0,332] : la clé Maya reçoit davantage de masse, sans devenir une certitude.', 'Scaled scores move from [1.5,1] to [1.7,1]. Softmax weights move from about [0.622,0.378] to [0.668,0.332]: the Maya key receives more mass without becoming certain.'),
  },
  'advanced-13': {
    prompt: bi('Dans l’écriture k=[1,0], remplacez v=[2,3] par v=[2,4;3]. Recalculez S puis la lecture avec q=[1,0].', 'For write k=[1,0], replace v=[2,3] with v=[2.4,3]. Recompute S and then read with q=[1,0].'),
    solution: bi('S devient [[2,4;3],[0;0]] et qᵀS lit [2,4;3]. Seule la première coordonnée de la valeur écrite change; la structure de sélection par k et q reste identique.', 'S becomes [[2.4,3],[0,0]] and qᵀS reads [2.4,3]. Only the first coordinate of the written value changes; selection through k and q is unchanged.'),
  },
  'advanced-14': {
    prompt: bi('Remplacez la première coordonnée de la cible [1;0] par 1,2, en gardant la lecture [0,6;0,2]. Recalculez l’erreur de correction.', 'Replace the first target coordinate in [1,0] with 1.2 while keeping readout [0.6,0.2]. Recompute correction error.'),
    solution: bi('L’erreur cible−lecture passe de [0,4;−0,2] à [0,6;−0,2]. La première correction augmente de 50 %, tandis que la seconde ne change pas; la règle corrige l’écart observé, pas toute la mémoire indistinctement.', 'Target-minus-read error moves from [0.4,−0.2] to [0.6,−0.2]. The first correction rises by 50% while the second is unchanged; the rule corrects observed error rather than rewriting all memory indiscriminately.'),
  },
  'advanced-15': {
    prompt: bi('Passez de 8 à 10 tokens avec des chunks de taille 4. Dessinez les chunks, les masques causaux locaux et les états transmis entre chunks.', 'Move from 8 to 10 tokens with chunk size 4. Draw the chunks, local causal masks, and states carried between chunks.'),
    solution: bi('Les chunks ont les tailles [4,4,2]. Les deux premiers utilisent des triangles 4×4; le dernier un triangle 2×2. L’état de fin S₄ puis S₈ traverse les frontières; aucune position ne peut lire un token futur.', 'Chunk sizes are [4,4,2]. The first two use 4×4 triangles; the last uses a 2×2 triangle. End states S₄ then S₈ cross boundaries; no position may read a future token.'),
  },
  'advanced-16': {
    prompt: bi('Augmentez α de 0,8 à 0,96 pour une trace initiale de 1 sans nouvelle écriture. Calculez les deux états suivants et comparez la rétention.', 'Increase α from 0.8 to 0.96 for an initial trace of 1 with no new write. Calculate the next two states and compare retention.'),
    solution: bi('Avec α=0,8, la trace donne 0,8 puis 0,64. Avec α=0,96, elle donne 0,96 puis 0,9216. La rétention augmente nettement, mais un α proche de 1 ralentit aussi l’oubli d’informations devenues inutiles.', 'With α=0.8 the trace becomes 0.8 then 0.64. With α=0.96 it becomes 0.96 then 0.9216. Retention rises sharply, but α near 1 also slows forgetting of stale information.'),
  },
  'advanced-17': {
    prompt: bi('Augmentez le second canal de la porte [0,9;0,2] à [0,9;0,24]. Comparez la trace retenue dans ce canal après un pas, les autres valeurs restant fixes.', 'Increase the second gate channel from [0.9,0.2] to [0.9,0.24]. Compare the trace retained in that channel after one step with all other values fixed.'),
    solution: bi('Pour une trace initiale 1, le second canal retient 0,24 au lieu de 0,20, soit 20 % de plus. Le premier canal reste à 0,9; la porte vectorielle modifie donc la mémoire canal par canal.', 'For an initial trace of 1, the second channel retains 0.24 instead of 0.20, which is 20% more. The first channel stays at 0.9, so the vector gate changes memory channel by channel.'),
  },
  'advanced-18': {
    prompt: bi('Doublez la longueur de contexte de 4 096 à 8 192 tokens, en gardant 32 couches, 8 têtes KV, d_head=128 et BF16. Recalculez le cache brut simplifié.', 'Double context length from 4,096 to 8,192 tokens while keeping 32 layers, 8 KV heads, d_head=128, and BF16. Recompute the simplified raw cache.'),
    solution: bi('Le cache passe de 536 870 912 octets (512 Mio) à 1 073 741 824 octets (1 Gio). La croissance est linéaire avec le nombre de tokens; MLA ou un état récurrent peuvent réduire des dimensions différentes mais changent aussi la fidélité ou le mode de récupération.', 'Cache grows from 536,870,912 bytes (512 MiB) to 1,073,741,824 bytes (1 GiB). Growth is linear in token count; MLA or recurrent state can reduce different dimensions but also changes fidelity or retrieval behavior.'),
  },
  'advanced-19': {
    prompt: bi('Augmentez le score du premier expert de 2,1 à 2,52 et gardez [1,8;0,2] pour les autres. Recalculez softmax et vérifiez si le top-2 change.', 'Increase the first expert score from 2.1 to 2.52 and keep [1.8,0.2] for the others. Recompute softmax and check whether top-2 changes.'),
    solution: bi('Les poids passent d’environ [0,529;0,392;0,079] à [0,631;0,307;0,062]. Les experts 1 et 2 restent top-2, mais la charge attendue se concentre davantage sur l’expert 1; la capacité et la politique de débordement deviennent plus critiques.', 'Weights move from about [0.529,0.392,0.079] to [0.631,0.307,0.062]. Experts 1 and 2 remain top-2, but expected load concentrates more on expert 1; capacity and overflow policy become more critical.'),
  },
  'advanced-20': {
    prompt: bi('Augmentez le score du troisième checkpoint de 2 à 2,4 dans [0;1;2]. Recalculez les poids softmax sur la profondeur.', 'Increase the third checkpoint score from 2 to 2.4 in [0,1,2]. Recompute depth-softmax weights.'),
    solution: bi('Les poids passent d’environ [0,090;0,245;0,665] à [0,068;0,184;0,748]. La récupération se concentre davantage sur le troisième checkpoint, tout en conservant une contribution non nulle des deux autres.', 'Weights move from about [0.090,0.245,0.665] to [0.068,0.184,0.748]. Retrieval concentrates more on the third checkpoint while retaining nonzero contributions from the other two.'),
  },
  'advanced-21': {
    prompt: bi('Supprimez MLA du montage hybride et remplacez-le par un cache KV complet. Tracez le premier effet sur mémoire, fidélité de récupération et latence, sans supposer un gagnant universel.', 'Remove MLA from the hybrid and replace it with a full KV cache. Trace the first effect on memory, retrieval fidelity, and latency without assuming a universal winner.'),
    solution: bi('Le cache par token augmente parce que clés et valeurs ne sont plus comprimées. La récupération peut conserver davantage de détail, mais le trafic mémoire et la capacité nécessaire augmentent. Le verdict dépend de mesures qualité/latence/mémoire sur la charge réelle.', 'Per-token cache grows because keys and values are no longer compressed. Retrieval may retain more detail, but memory traffic and capacity rise. The verdict depends on quality, latency, and memory measurements on the actual workload.'),
  },
};

function courseHtml(session, locale) {
  const fr = locale === 'fr';
  const labels = ui[locale];
  const other = locale === 'fr' ? 'en' : 'fr';
  const concepts = session.concepts.map(concept => `<article class="card"><h3>${esc(loc(concept.title, locale))}</h3>${concept.problem ? `<p><strong>${fr ? 'Le problème :' : 'The problem:'}</strong> ${esc(loc(concept.problem, locale))}</p><p><strong>${fr ? 'L’idée :' : 'The idea:'}</strong> ${esc(loc(concept.body, locale))}</p>` : `<p>${esc(loc(concept.body, locale))}</p>`}${concept.formula ? `<p class="formula">${esc(concept.formula)}</p>` : ''}${concept.price ? `<p><strong>${fr ? 'Pourquoi / à quel prix :' : 'Why / at what price:'}</strong> ${esc(loc(concept.price, locale))}</p>` : ''}<details><summary>${fr ? 'Vérification de compréhension' : 'Understanding check'}</summary><p>${fr ? 'Nommez l’entrée, l’état transformé, la sortie et une hypothèse nécessaire. Comparez ensuite votre chaîne à l’explication ci-dessus.' : 'Name the input, transformed state, output, and one required assumption. Then compare your chain with the explanation above.'}</p></details></article>`).join('');
  const source = session.chapter ? `<section data-source-chapter="${session.chapter}"><h2>${fr ? 'Développement depuis la source de cours' : 'Development from the course source'}</h2>${sourceDevelopmentHtml(session, locale)}</section>` : '';
  const quick = session.concepts.slice(0, 4).map((concept, index) => `<div data-question="${index + 1}"><details class="answer"><summary>${index + 1}. ${fr ? 'Que fait réellement' : 'What does'} ${esc(loc(concept.title, locale).replace(/^\d+\.\s*/, ''))}?</summary><p>${esc(loc(concept.body, locale))}</p></details></div>`).join('');
  const sources = sourceHtml(session, locale);
  const studyMethod = fr
    ? 'Travaillez cette session comme une enquête causale. Avant chaque formule ou interaction, écrivez ce que vous pensez voir changer et ce qui doit rester fixe. Pendant le calcul, conservez les unités, les formes et les valeurs intermédiaires : elles permettent de localiser une erreur sans recommencer au hasard. Après le résultat, traduisez le nombre ou l’état en une phrase sur le comportement du système. Terminez toujours par un contre-exemple ou une valeur limite. Cette discipline sépare la compréhension d’un mécanisme de la simple reconnaissance de son vocabulaire et rend le laboratoire reproductible par un autre apprenant.'
    : 'Study this session as a causal investigation. Before every formula or interaction, write what you expect to change and what must remain fixed. During the calculation, retain units, shapes, and intermediate values so an error can be located without restarting at random. After the result, translate the number or state into one sentence about system behavior. Always finish with a counterexample or boundary value. This discipline separates understanding a mechanism from merely recognizing its vocabulary and makes the lab reproducible by another learner. Record the evidence that changed your initial prediction.';
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(loc(session.title, locale))} — ${labels.course}</title><style>${COURSE_CSS}</style></head><body><header><div><nav><a href="/${locale}/">← ${labels.home}</a><a href="/${other}/${session.level}/session-${String(session.number).padStart(2, '0')}/webpage/index.html" hreflang="${other}">${labels.other}</a></nav><p>${session.level} · Session ${session.number}</p><h1>${esc(loc(session.title, locale))}</h1><p>${esc(loc(session.summary, locale))}</p><div class="meta"><span>120 min</span><span>${session.concepts.length} ${fr ? 'mécanismes' : 'mechanisms'}</span><span>${fr ? 'laboratoire causal' : 'causal lab'}</span></div><nav>${supportNav(session, locale)}</nav></div></header><main><section class="card"><h2>${fr ? 'Ce que vous saurez faire' : 'What you will be able to do'}</h2><ul>${session.objectives.map(objective => `<li>${esc(loc(objective, locale))}</li>`).join('')}</ul><p><a class="button" href="/interactives/curriculum/${session.lab}.html?lang=${locale}">${fr ? 'Ouvrir le laboratoire' : 'Open the lab'}</a></p></section><section class="card"><h2>${fr ? 'Méthode de travail' : 'Study method'}</h2><p>${studyMethod}</p></section><h2>${fr ? 'Construire le mécanisme pas à pas' : 'Build the mechanism step by step'}</h2><div class="concept-development">${concepts}</div>${source}<section class="card worked"><h2>${fr ? 'Cas guidé complet' : 'Complete worked case'}</h2><p>${esc(loc(session.worked, locale))}</p><p><strong>${fr ? 'Méthode de lecture' : 'Reading method'}:</strong> ${fr ? 'écrire les données, annoncer la forme de chaque objet, effectuer une seule transformation, puis interpréter le résultat avant de continuer.' : 'write the data, state every object shape, perform one transformation, and interpret the result before continuing.'}</p></section><section class="card caveat"><h2>${fr ? 'Frontière de validité' : 'Validity boundary'}</h2><p>${esc(loc(session.limitation, locale))}</p><p><strong>${fr ? 'Statut de preuve' : 'Evidence status'}:</strong> ${esc(loc(session.evidence, locale))}</p></section><section><h2>${fr ? 'Vérifications rapides' : 'Quick checks'}</h2>${quick}</section>${sources}</main><footer>Applied AI · SpawnKit · Yann Isola</footer></body></html>`;
}

function guideMarkdown(session, locale) {
  const fr = locale === 'fr';
  const title = loc(session.title, locale);
  const plan = fr
    ? `| Temps | Activité | Preuve observable |\n|---|---|---|\n| 0–10 min | Diagnostic individuel, puis comparaison en binôme | Trois réponses et une incertitude nommée |\n| 10–25 min | Mise en situation et vocabulaire | Schéma entrée → état → sortie annoté |\n| 25–55 min | Développement du mécanisme au tableau | Formes, hypothèses et calcul intermédiaire visibles |\n| 55–75 min | Cas guidé, erreurs volontairement introduites | Correction argumentée, pas seulement le bon nombre |\n| 75–95 min | Laboratoire causal : prédire, modifier une variable, exécuter | Tableau prédiction / observation / écart |\n| 95–112 min | Exercices 1 et 2, correction croisée | Production conservée et barème appliqué |\n| 112–120 min | Ticket de sortie et transfert | Mécanisme, frontière, prochaine expérience |`
    : `| Time | Activity | Observable evidence |\n|---|---|---|\n| 0–10 min | Individual diagnostic, then pair comparison | Three answers and one named uncertainty |\n| 10–25 min | Situation and vocabulary | Annotated input → state → output diagram |\n| 25–55 min | Develop the mechanism on the board | Shapes, assumptions, and intermediate calculation visible |\n| 55–75 min | Worked case with deliberate errors | Reasoned correction, not only the right number |\n| 75–95 min | Causal lab: predict, change one variable, run | Prediction / observation / delta table |\n| 95–112 min | Exercises 1 and 2 with peer correction | Retained artifact and applied rubric |\n| 112–120 min | Exit ticket and transfer | Mechanism, boundary, next experiment |`;
  return `# ${fr ? 'Guide du professeur' : 'Teacher guide'} — ${title}\n\n**${fr ? 'Durée' : 'Duration'}:** 120 minutes<br>\n**${fr ? 'Positionnement' : 'Positioning'}:** ${loc(session.summary, locale)}<br>\n**${fr ? 'Preuve attendue' : 'Expected evidence'}:** ${loc(session.evidence, locale)}\n\n## ${fr ? 'Résultats observables et préparation' : 'Observable outcomes and preparation'}\n\n${session.objectives.map(objective => `- ${loc(objective, locale)}`).join('\n')}\n\n${fr ? 'Avant la séance, le formateur exécute lui-même le cas guidé et le laboratoire, imprime le paquet d’exercices, prépare un tableau à quatre colonnes — hypothèse, prédiction, observation, écart — et vérifie que chaque notation mathématique est accompagnée de ses dimensions. La démonstration ne doit pas devenir une lecture de slides.' : 'Before class, the instructor runs the worked case and lab, prints the exercise packet, prepares a four-column board—assumption, prediction, observation, delta—and checks that every mathematical notation is paired with dimensions. The demonstration must not become slide reading.'}\n\n## ${fr ? 'Diagnostic' : 'Diagnostic'}\n\n${diagnosticQuestions(session, locale)}\n\n**${fr ? 'Décision pédagogique' : 'Teaching decision'}:** ${fr ? 'si deux réponses sur trois restent nominales ou sans condition de validité, reprendre le vocabulaire avec un exemple numérique avant toute formule. Une réponse fluide mais non falsifiable n’est pas considérée comme acquise.' : 'if two of three answers remain nominal or lack a validity condition, rebuild the vocabulary with a numerical example before any formula. A fluent but unfalsifiable answer does not count as mastery.'}\n\n## ${fr ? 'Plan minuté' : 'Timed plan'}\n\n${plan}\n\n## ${fr ? 'Notes pédagogiques' : 'Teaching notes'}\n\n${teachingDevelopment(session, locale)}\n\n### ${fr ? 'Conduite du cas guidé' : 'Running the worked case'}\n\n${loc(session.worked, locale)}\n\n${fr ? 'Ne révélez pas le résultat en une fois. Faites annoncer la prochaine opération, sa forme et le signe attendu. Après chaque ligne, demandez : « Qu’est-ce qui a changé ? Qu’est-ce qui est resté fixe ? Quelle hypothèse avons-nous utilisée ? » Une erreur de calcul corrigée avec une chaîne causale vaut davantage qu’un résultat deviné.' : 'Do not reveal the result at once. Ask learners to predict the next operation, its shape, and the expected sign. After each line ask: “What changed? What stayed fixed? Which assumption did we use?” A calculation error repaired with a causal chain is worth more than a guessed result.'}\n\n### ${fr ? 'Protocole du laboratoire' : 'Lab protocol'}\n\n1. ${fr ? 'Écrire une prédiction qualitative et, si possible, numérique avant de toucher le contrôle.' : 'Write a qualitative and, where possible, numerical prediction before touching a control.'}\n2. ${fr ? 'Modifier une seule variable; garder une capture ou relever les valeurs initiales et finales.' : 'Change one variable only; retain a capture or record initial and final values.'}\n3. ${fr ? 'Expliquer l’écart avec le mécanisme, pas avec « l’outil a fait cela ».' : 'Explain the delta through the mechanism, not “the tool did that.”'}\n4. ${fr ? 'Tester une valeur limite et dire où la maquette cesse de représenter un système réel.' : 'Test one boundary value and state where the model stops representing a real system.'}\n\n## ${fr ? 'Idées fausses' : 'Misconceptions'}\n\n| # | ${fr ? 'Idée fausse observable' : 'Observable misconception'} | ${fr ? 'Correction ancrée' : 'Grounded correction'} | ${fr ? 'Relance' : 'Probe'} |\n|---|---|---|---|\n${misconceptionRows(session, locale)}\n\n> **${fr ? 'Frontière à maintenir' : 'Boundary to maintain'}:** ${loc(session.limitation, locale)}\n\n## ${fr ? 'Questions de relance' : 'Probing questions'}\n\n${session.concepts.map((concept, index) => `${index + 1}. ${fr ? 'Si nous supprimons ou inversons' : 'If we remove or reverse'} **${loc(concept.title, locale).replace(/^\d+\.\s*/, '')}**, ${fr ? 'quelle sortie change en premier, et quelle observation le montrerait ?' : 'which output changes first, and what observation would show it?'}`).join('\n')}\n\n## ${fr ? 'Évaluation' : 'Assessment'}\n\n| ${fr ? 'Niveau' : 'Level'} | ${fr ? 'Critère' : 'Criterion'} |\n|---|---|\n| 0 | ${fr ? 'Répète des termes sans relier entrée, transformation et sortie.' : 'Repeats terms without connecting input, transformation, and output.'} |\n| 1 | ${fr ? 'Décrit la chaîne mais ne vérifie ni forme ni hypothèse.' : 'Describes the chain but checks neither shape nor assumption.'} |\n| 2 | ${fr ? 'Exécute le cas, explique le résultat et nomme une limite.' : 'Executes the case, explains the result, and names one limitation.'} |\n| 3 | ${fr ? 'Transfère sur un cas inédit, compare une alternative et propose une mesure qui pourrait invalider son choix.' : 'Transfers to a new case, compares an alternative, and proposes a measurement that could invalidate the choice.'} |\n\n${fr ? '**Seuil de sortie :** niveau 2 sur le cas guidé et au moins un exercice; une formule mémorisée sans interprétation reste niveau 1.' : '**Exit threshold:** level 2 on the worked case and at least one exercise; a memorized formula without interpretation remains level 1.'}\n\n## ${fr ? 'Protocole d’observation et de reprise' : 'Observation and remediation protocol'}\n\n${fr ? 'Pendant les échanges, le formateur relève des preuves et non des impressions. Une preuve de compréhension contient un objet nommé, une transformation justifiée et une conséquence vérifiable. Si un apprenant donne le bon résultat sans chaîne, demander de reconstruire la ligne précédente. S’il donne une chaîne cohérente avec un résultat faux, conserver la chaîne et isoler l’erreur de calcul. S’il emploie le vocabulaire d’un autre concept, faire comparer les deux mécanismes dans un tableau entrée, état, sortie, coût et limite. La reprise se fait sur la première rupture seulement : vocabulaire, formes, opération, interprétation ou portée de l’affirmation. Après correction, proposer un cas voisin avec une valeur différente; la réussite sur le même exemple ne prouve pas le transfert. Pour le travail en binôme, attribuer les rôles « opérateur » et « vérificateur », puis les inverser. Le vérificateur ne donne pas la réponse : il exige une hypothèse, contrôle la forme et demande quelle observation pourrait contredire le raisonnement. Le formateur conserve le ticket de sortie et classe la rupture dominante. La séance suivante commence par un problème de trois minutes ciblant cette rupture, plutôt que par une répétition générale du cours.' : 'During discussion, the instructor records evidence rather than impressions. Evidence of understanding contains a named object, a justified transformation, and a checkable consequence. If a learner gives the right result without a chain, ask for the preceding line. If the chain is coherent but the result is wrong, preserve the chain and isolate the arithmetic error. If vocabulary from another concept is used, compare both mechanisms in an input, state, output, cost, and boundary table. Remediation targets the first break only: vocabulary, shapes, operation, interpretation, or claim scope. After correction, use a neighboring case with a changed value; success on the same example does not prove transfer. For pair work, assign operator and verifier roles, then swap. The verifier does not supply the answer: they request an assumption, check the shape, and ask what observation could contradict the reasoning. The instructor retains the exit ticket and classifies the dominant break. The next session opens with a three-minute problem aimed at that break instead of repeating the whole lesson.'}\n\n## ${fr ? 'Différenciation' : 'Differentiation'}\n\n- **${fr ? 'Soutien' : 'Support'}:** ${fr ? 'fournir les formes et la première transformation; laisser l’apprenant compléter l’interprétation et la limite.' : 'provide shapes and the first transformation; let the learner complete interpretation and boundary.'}\n- **${fr ? 'Parcours nominal' : 'Core path'}:** ${fr ? 'cas guidé sans résultat, laboratoire avec une variable imposée, exercice de diagnostic.' : 'worked case without result, lab with one assigned variable, diagnostic exercise.'}\n- **${fr ? 'Prolongement' : 'Extension'}:** ${fr ? 'changer une hypothèse, comparer deux mécanismes et définir la métrique qui déciderait entre eux.' : 'change one assumption, compare two mechanisms, and define the metric that would decide between them.'}\n\n## ${fr ? 'Suivi après la séance' : 'Post-session follow-up'}\n\n${fr ? 'Dans les vingt-quatre heures, renvoyer à chaque apprenant son ticket annoté avec une seule priorité, la ressource précise à rouvrir et un mini-cas différent du cas guidé. La reprise demande trois éléments : une prédiction écrite, une trace conservée et une phrase expliquant l’écart. Au cours suivant, échantillonner deux productions : une qui a réparé la rupture et une qui reste ambiguë. Les discuter sans nommer les auteurs, puis faire expliciter le critère qui distingue les deux. Ne pas utiliser le taux de complétion comme preuve de maîtrise. La preuve de reprise est une chaîne correcte sur un cas nouveau, accompagnée d’une limite. Si la même rupture apparaît chez plus d’un tiers du groupe, corriger le support ou la démonstration avant d’attribuer le problème aux apprenants.' : 'Within twenty-four hours, return each annotated exit ticket with one priority, the exact resource to reopen, and a mini-case different from the worked case. Revision requires three items: a written prediction, a retained trace, and one sentence explaining the delta. At the next session, sample two submissions: one that repaired the break and one that remains ambiguous. Discuss them anonymously, then state the criterion that separates them. Do not use completion rate as evidence of mastery. Evidence of remediation is a correct chain on a new case with a stated boundary. If the same break appears in more than one third of the group, repair the support or demonstration before blaming learners.'}\n\n${fr ? 'Le suivi est clos seulement lorsque la nouvelle production montre la chaîne causale, la vérification et la frontière, et non lorsque le fichier a simplement été rendu.' : 'Follow-up closes only when the new artifact shows the causal chain, check, and boundary—not merely when a file has been submitted.'}\n\n${sourceMarkdown(session, locale)}\n\n## ${fr ? 'Ticket de sortie' : 'Exit ticket'}\n\n${fr ? 'En six lignes maximum : mécanisme; calcul ou trace; observation; frontière; niveau de preuve; prochaine expérience. Le formateur annote une seule rupture causale prioritaire pour la reprise.' : 'In no more than six lines: mechanism; calculation or trace; observation; boundary; evidence level; next experiment. The instructor marks one priority causal break for revision.'}\n`;
}

function exerciseMarkdown(session, locale) {
  const fr = locale === 'fr';
  const c = session.concepts;
  const formula = c.find(item => item.formula)?.formula || 'input → state → output';
  const numerical = /\d/.test(loc(session.worked, locale));
  const variant = exerciseVariants[`${session.level}-${session.number}`];
  if (!variant) throw new Error(`Missing exercise variant for ${session.level}-${session.number}`);
  const context = teachingDevelopment(session, locale);
  return `# ${fr ? 'Exercices corrigés' : 'Exercises with solutions'} — ${loc(session.title, locale)}\n\n**${fr ? 'Consigne générale' : 'General instruction'}:** ${fr ? 'chaque réponse doit montrer les données, la transformation, le résultat, une vérification et une limite. Un nombre seul ou une définition recopiée ne suffit pas.' : 'every answer must show data, transformation, result, one check, and one limitation. A bare number or copied definition is insufficient.'}\n\n> **${fr ? 'Données de départ' : 'Starting data'}:** ${loc(session.worked, locale)}\n>\n> **${fr ? 'Frontière à conserver' : 'Boundary to retain'}:** ${loc(session.limitation, locale)}\n\n## ${numerical ? (fr ? 'Exercice 1 — Trace calculée' : 'Exercise 1 — Calculated trace') : (fr ? 'Exercice 1 — Trace causale' : 'Exercise 1 — Causal trace')} — ${loc(c[0].title, locale).replace(/^\d+\.\s*/, '')}\n\n${fr ? 'Reproduisez puis commentez la chaîne' : 'Reproduce and annotate the chain'} \`${formula}\`. ${loc(variant.prompt, locale)}\n\n**${fr ? 'Livrable' : 'Deliverable'}:** ${numerical ? (fr ? 'un tableau données → opération → résultat → interprétation, plus deux phrases sur la valeur modifiée.' : 'a data → operation → result → interpretation table, plus two sentences about the changed value.') : (fr ? 'un tableau composant → information conservée → transformation → sortie, puis la trace avant/après suppression.' : 'a component → retained information → transformation → output table, followed by the before/after removal trace.')}\n\n<details><summary>${fr ? 'Solution guidée' : 'Worked solution'}</summary>\n\n${loc(session.worked, locale)}\n\n**${fr ? 'Variante résolue' : 'Solved variant'}:** ${loc(variant.solution, locale)}\n\n${loc(c[0].body, locale)} ${loc(c[1].body, locale)} ${numerical ? (fr ? 'La vérification minimale consiste à contrôler les dimensions, le signe et l’ordre de grandeur. Si la variation obtenue contredit la prédiction, localiser la première opération qui change de sens au lieu de corriger seulement la dernière ligne.' : 'The minimum check covers dimensions, sign, and order of magnitude. If the observed change contradicts the prediction, locate the first operation whose direction changes instead of fixing only the final line.') : (fr ? 'La vérification minimale contrôle que chaque flèche transporte une information nommée et que la sortie annoncée dépend réellement du composant supprimé. Si la prédiction échoue, localiser la première dépendance manquante.' : 'The minimum check confirms that every arrow carries named information and that the claimed output actually depends on the removed component. If the prediction fails, locate the first missing dependency.')}\n\n</details>\n\n### ${fr ? 'Barème Exercice 1 — /10' : 'Rubric Exercise 1 — /10'}\n\n| ${fr ? 'Critère' : 'Criterion'} | ${fr ? 'Points' : 'Points'} |\n|---|---:|\n| ${numerical ? (fr ? 'Données et formes explicites' : 'Explicit data and shapes') : (fr ? 'Composants, rôles et hypothèses explicites' : 'Explicit components, roles, and assumptions')} | 2 |\n| ${numerical ? (fr ? 'Calcul traçable' : 'Traceable calculation') : (fr ? 'Chaîne causale traçable' : 'Traceable causal chain')} | 3 |\n| ${numerical ? (fr ? 'Prédiction avant variation' : 'Prediction before variation') : (fr ? 'Prédiction avant suppression' : 'Prediction before removal')} | 2 |\n| ${fr ? 'Interprétation et vérification' : 'Interpretation and check'} | 2 |\n| ${fr ? 'Limite nommée' : 'Named limitation'} | 1 |\n\n## ${fr ? 'Exercice 2 — Diagnostic d’une explication séduisante' : 'Exercise 2 — Diagnose a seductive explanation'} — ${loc(c[2].title, locale).replace(/^\d+\.\s*/, '')}\n\n${fr ? 'Un collègue affirme' : 'A colleague claims'}: « ${loc(c[2].title, locale).replace(/^\d+\.\s*/, '')} ${fr ? 'prouve que le système sera exact, rapide et stable dans tous les contextes.' : 'proves the system will be accurate, fast, and stable in every context.'} »\n\n1. ${fr ? 'Séparez mécanisme, hypothèse, observation et conclusion.' : 'Separate mechanism, assumption, observation, and conclusion.'}\n2. ${fr ? 'Citez deux éléments corrects de la leçon et deux extrapolations non justifiées.' : 'Name two correct lesson elements and two unsupported extrapolations.'}\n3. ${fr ? 'Proposez une expérience bornée avec variable contrôlée, métrique et seuil d’arrêt.' : 'Propose a bounded experiment with controlled variable, metric, and stop threshold.'}\n4. ${fr ? 'Réécrivez l’affirmation en une phrase défendable.' : 'Rewrite the claim as one defensible sentence.'}\n\n<details><summary>${fr ? 'Solution argumentée' : 'Reasoned solution'}</summary>\n\n${loc(c[2].body, locale)} ${loc(c[3].body, locale)} ${loc(session.limitation, locale)}\n\n${fr ? 'L’affirmation mélange une relation locale et une garantie globale. Une version défendable décrit seulement le mécanisme observé, les conditions du test et la métrique relevée. Le test doit s’arrêter si les formes deviennent invalides, si la métrique se dégrade au-delà du seuil annoncé ou si une autre variable a changé.' : 'The claim mixes a local relation with a global guarantee. A defensible version states only the observed mechanism, test conditions, and measured metric. Stop the test if shapes become invalid, the metric crosses the declared degradation threshold, or another variable changes.'}\n\n</details>\n\n### ${fr ? 'Barème Exercice 2 — /10' : 'Rubric Exercise 2 — /10'}\n\n${fr ? '2 points par élément : séparation, ancrage dans la leçon, extrapolations, protocole, reformulation.' : '2 points per element: separation, lesson grounding, extrapolations, protocol, and rewrite.'}\n\n## ${session.level === 'advanced' ? (fr ? 'Exercice 3 — Décision d’architecture et transfert' : 'Exercise 3 — Architecture decision and transfer') : (fr ? 'Exercice 3 — Test de transfert entre deux procédures' : 'Exercise 3 — Transfer test between two procedures')} — ${loc(c[4].title, locale).replace(/^\d+\.\s*/, '')}\n\n${session.number === 21 && session.level === 'advanced' ? (fr ? 'Comparez deux architectures pour le même service long contexte. Option A est le montage hybride du cas guidé : attention exacte périodique, mémoire delta entre les couches, MLA, MoE et points de récupération en profondeur. Option B est une référence dense : attention exacte et FFN dense à chaque couche, cache KV non comprimé, sans routage ni récupération en profondeur. Construisez une fiche de décision comportant' : 'Compare two architectures for the same long-context service. Option A is the worked hybrid: periodic exact attention, delta memory between layers, MLA, MoE, and depth-retrieval checkpoints. Option B is a dense baseline: exact attention and a dense FFN at every layer, an uncompressed KV cache, with no routing or depth retrieval. Build a decision record containing') : (fr ? `Vous devez reproduire le cas guidé « ${loc(session.worked, locale)} » dans deux conditions. Option A utilise la chaîne complète jusqu’à « ${loc(c[4].title, locale).replace(/^\d+\.\s*/, '')} ». Option B est une référence transparente qui conserve « ${loc(c[0].title, locale).replace(/^\d+\.\s*/, '')} », calcule directement la sortie attendue et n’utilise pas le mécanisme de compression ou d’ajustement étudié. Construisez une fiche de décision comportant` : `You must reproduce the worked case “${loc(session.worked, locale)}” under two conditions. Option A uses the full chain through “${loc(c[4].title, locale).replace(/^\d+\.\s*/, '')}.” Option B is a transparent baseline that retains “${loc(c[0].title, locale).replace(/^\d+\.\s*/, '')},” calculates the expected output directly, and does not use the compression or adjustment mechanism studied. Build a decision record containing`)}:\n\n- ${session.level === 'advanced' ? (fr ? 'la charge et la contrainte dominante;' : 'the workload and dominant constraint;') : (fr ? 'les valeurs de départ, la valeur modifiée et le résultat attendu;' : 'the starting values, changed value, and expected result;')}\n- ${fr ? 'le mécanisme de chaque option, sans slogan;' : 'each option’s mechanism, without slogans;'}\n- ${session.level === 'advanced' ? (fr ? 'une prédiction qualité, mémoire ou latence;' : 'one quality, memory, or latency prediction;') : (fr ? 'une prédiction sur l’erreur, le résultat ou le nombre d’étapes avant l’exécution;' : 'a prediction about error, output, or number of steps before execution;')}\n- ${fr ? 'un cas où votre procédure préférée perd;' : 'one case where your preferred procedure loses;'}\n- ${fr ? 'un protocole A/B, métriques et seuil de retour arrière;' : 'an A/B protocol, metrics, and rollback threshold;'}\n- ${fr ? 'un verdict borné : choisir, différer ou refuser.' : 'a bounded verdict: choose, defer, or reject.'}\n\n<details><summary>${fr ? 'Éléments d’une bonne solution' : 'Elements of a strong solution'}</summary>\n\n${loc(c[4].body, locale)} ${loc(c[5].body, locale)} ${loc(session.evidence, locale)}\n\n${fr ? 'Une bonne réponse ne présente pas le mécanisme récent comme gagnant par défaut. Elle conserve une référence mesurable, fixe le seuil avant le test et distingue le coût du composant du comportement du système complet. Le verdict doit citer ce qui reste incertain et la prochaine preuve qui pourrait le modifier.' : 'A strong answer does not make the newer mechanism the default winner. It retains a measurable baseline, sets thresholds before testing, and separates component cost from whole-system behavior. The verdict names what remains uncertain and the next evidence that could change it.'}\n\n</details>\n\n### ${fr ? 'Barème Exercice 3 — /15' : 'Rubric Exercise 3 — /15'}\n\n| ${fr ? 'Critère' : 'Criterion'} | ${fr ? 'Points' : 'Points'} |\n|---|---:|\n| ${fr ? 'Cadrage et référence' : 'Framing and baseline'} | 3 |\n| ${fr ? 'Chaînes causales comparées' : 'Compared causal chains'} | 4 |\n| ${fr ? 'Protocole et métriques' : 'Protocol and metrics'} | 4 |\n| ${fr ? 'Seuil de retour arrière' : 'Rollback threshold'} | 2 |\n| ${fr ? 'Verdict borné' : 'Bounded verdict'} | 2 |\n\n## ${fr ? 'Prolongement' : 'Extension'}\n\n${session.level === 'advanced' ? (fr ? 'Refaites l’exercice 3 en inversant la contrainte dominante. Si vous aviez optimisé la mémoire, imposez maintenant une qualité minimale stricte; si vous aviez optimisé la fidélité, imposez une enveloppe mémoire divisée par deux. Identifiez le premier point du verdict qui change et la preuve nécessaire.' : 'Repeat Exercise 3 after reversing the dominant constraint. If you optimized memory, impose a strict quality floor; if you optimized fidelity, halve the memory budget. Identify the first part of the verdict that changes and the evidence required.') : (fr ? 'Refaites l’exercice 3 avec une nouvelle entrée et une nouvelle cible. Doublez ou divisez par deux la valeur ajustable, prédisez la direction du changement, puis dites à partir de quelle observation vous abandonneriez la procédure.' : 'Repeat Exercise 3 with a new input and target. Double or halve the adjustable value, predict the direction of change, then state which observation would make you abandon the procedure.')}\n\n## ${fr ? 'Relecture avant remise' : 'Review before submission'}\n\n${fr ? 'Relisez votre paquet comme si un autre groupe devait reproduire votre travail sans vous parler. Toutes les valeurs ou hypothèses de départ sont-elles présentes ? Les formes ou rôles sont-ils écrits avant les opérations ? La prédiction précède-t-elle réellement l’observation ? Le résultat est-il traduit en comportement plutôt que laissé comme nombre isolé ? Avez-vous testé une valeur limite et identifié une condition d’arrêt ? Le choix de procédure ou d’architecture conserve-t-il une référence mesurable et un seuil de retour arrière fixé avant le test ? Enfin, surlignez une phrase qui décrit ce qui est établi, une phrase qui reste une hypothèse et une mesure susceptible de changer votre verdict. Si l’un de ces éléments manque, le travail n’est pas reproductible.' : 'Review the packet as if another group had to reproduce it without speaking to you. Are all starting values or assumptions present? Are shapes or roles stated before operations? Does the prediction truly precede the observation? Is the result translated into behavior rather than left as an isolated number? Did you test a boundary value and identify a stop condition? Does the procedure or architecture choice retain a measurable baseline and a rollback threshold set before the test? Finally, highlight one sentence that states what is established, one that remains a hypothesis, and one measurement that could change your verdict. If any element is missing, the work is not reproducible.'}\n\n## ${fr ? 'Annexe de référence pour la correction' : 'Reference appendix for correction'}\n\n${context}\n\n${sourceMarkdown(session, locale)}\n`;
}

function quizData(session, locale, sessionIndex) {
  const fr = locale === 'fr';
  const keys = keySequences[sessionIndex % keySequences.length];
  const variant = exerciseVariants[`${session.level}-${session.number}`];
  if (!variant) throw new Error(`Missing quiz variant for ${session.level}-${session.number}`);
  const titles = session.concepts.map(concept => loc(concept.title, locale).replace(/^\d+\.\s*/, ''));
  const boundedArtifact = fr
    ? 'Une trace avec données de départ, transformations, résultat observé, limite et prochaine expérience.'
    : 'A trace with starting data, transformations, observed result, boundary, and next experiment.';
  const rows = [
    {
      q: fr ? `Résolvez la variante du cas guidé : ${loc(variant.prompt, locale)}` : `Solve the worked-case variant: ${loc(variant.prompt, locale)}`,
      correct: loc(variant.solution, locale),
      wrong: [loc(session.worked, locale), loc(session.limitation, locale), loc(session.concepts[1].body, locale)],
      why: fr ? 'La bonne réponse exécute la modification demandée et donne un résultat contrôlable; les autres textes ne ferment pas ce calcul ou cette trace.' : 'The correct answer executes the requested change and gives a checkable result; the other texts do not close this calculation or trace.',
    },
    {
      q: fr ? `Quel ordre causal relie correctement les trois premières étapes de « ${loc(session.title, locale)} » ?` : `Which causal order correctly connects the first three stages of “${loc(session.title, locale)}”?`,
      correct: `${titles[0]} → ${titles[1]} → ${titles[2]}`,
      wrong: [`${titles[2]} → ${titles[1]} → ${titles[0]}`, `${titles[1]} → ${titles[0]} → ${titles[2]}`, `${titles[0]} → ${titles[2]} → ${titles[1]}`],
      why: fr ? 'La chaîne suit la progression enseignée; inverser les étapes fait utiliser une représentation ou un état avant sa production.' : 'The chain follows the taught progression; reversing stages consumes a representation or state before it is produced.',
    },
    {
      q: fr ? `Si « ${titles[2]} » est retiré, quelle méthode de diagnostic est défendable ?` : `If “${titles[2]}” is removed, which diagnostic method is defensible?`,
      correct: fr ? `Conserver la même entrée, prédire la première sortie dépendante de « ${titles[2]} », puis comparer la trace avant/après.` : `Keep the same input, predict the first output that depends on “${titles[2]},” then compare the before/after trace.`,
      wrong: fr ? ['Changer aussi les données pour amplifier la différence.', 'Observer uniquement la dernière sortie et inventer la cause.', 'Conclure que le système entier échoue avant toute mesure.'] : ['Also change the data to amplify the difference.', 'Observe only the final output and invent the cause.', 'Conclude that the whole system fails before measuring.'],
      why: fr ? 'Une seule intervention et une prédiction préalable permettent d’attribuer l’écart au mécanisme retiré.' : 'One intervention and a prior prediction make the delta attributable to the removed mechanism.',
    },
    {
      q: fr ? `Quel verdict respecte la frontière de validité de cette session ?` : `Which verdict respects this session’s validity boundary?`,
      correct: loc(session.limitation, locale),
      wrong: fr ? ['Le mécanisme garantit exactitude, vitesse et stabilité pour toute charge.', 'Un exemple réussi prouve la supériorité de l’architecture complète.', 'Le nom du mécanisme suffit pour choisir la production.'] : ['The mechanism guarantees accuracy, speed, and stability for every workload.', 'One successful example proves the whole architecture is superior.', 'The mechanism name alone is enough for a production choice.'],
      why: fr ? 'La réponse correcte borne la conclusion; les autres transforment une relation locale en garantie globale.' : 'The correct answer bounds the conclusion; the others turn a local relation into a global guarantee.',
    },
    {
      q: fr ? `Quelle preuve répond le mieux au statut annoncé pour « ${loc(session.title, locale)} » ?` : `Which evidence best matches the stated status of “${loc(session.title, locale)}”?`,
      correct: loc(session.evidence, locale),
      wrong: fr ? ['La route charge sans erreur.', 'Tous les apprenants ont ouvert le fichier.', 'Le même résultat est supposé sur tout matériel.'] : ['The route loads without an error.', 'Every learner opened the file.', 'The same result is assumed on every hardware target.'],
      why: fr ? 'Une preuve produit ou mécanisme doit rester attribuée et mesurée; disponibilité et complétion ne prouvent pas la valeur.' : 'Product or mechanism evidence must remain attributed and measured; availability and completion do not prove value.',
    },
    {
      q: fr ? `Quand faut-il préférer une référence plus simple à « ${titles[4]} » ?` : `When should a simpler baseline be preferred to “${titles[4]}”?`,
      correct: fr ? 'Quand un test contrôlé montre une qualité équivalente avec moins de mémoire, de latence ou de complexité.' : 'When a controlled test shows equivalent quality with lower memory, latency, or complexity.',
      wrong: fr ? ['Jamais : le mécanisme le plus récent gagne par défaut.', 'Dès qu’une seule métrique mémoire baisse, quelle que soit la qualité.', 'Dès que le diagramme contient moins de composants.'] : ['Never: the newest mechanism wins by default.', 'As soon as one memory metric falls, regardless of quality.', 'As soon as the diagram contains fewer components.'],
      why: fr ? 'Le choix dépend d’un compromis mesuré sur la charge réelle, pas de la nouveauté ni d’une métrique isolée.' : 'The choice depends on a measured trade-off on the real workload, not novelty or one isolated metric.',
    },
    {
      q: fr ? `Un apprenant obtient le bon résultat mais ne peut pas expliquer « ${titles[1]} ». Quelle reprise est la plus utile ?` : `A learner gets the right result but cannot explain “${titles[1]}.” Which remediation is most useful?`,
      correct: fr ? 'Reconstruire la première transformation manquante, annoter ses entrées et sorties, puis tester un cas voisin.' : 'Rebuild the first missing transformation, label its inputs and outputs, then test a neighboring case.',
      wrong: fr ? ['Valider la réponse puisque le nombre final est correct.', 'Donner le résultat final une seconde fois.', 'Changer plusieurs variables et demander une intuition.'] : ['Accept the answer because the final number is correct.', 'Provide the final result a second time.', 'Change several variables and ask for an intuition.'],
      why: fr ? 'La reprise cible la première rupture causale et exige ensuite un transfert, au lieu de récompenser un résultat deviné.' : 'The remediation targets the first causal break and then requires transfer instead of rewarding a guessed result.',
    },
    {
      q: fr ? `Quel livrable démontre réellement l’objectif « ${loc(session.objectives[2], locale)} » ?` : `Which submission actually demonstrates the outcome “${loc(session.objectives[2], locale)}”?`,
      correct: boundedArtifact,
      wrong: fr ? ['Une liste de termes sans relation causale.', 'Une capture d’écran sans valeurs ni interprétation.', 'Une affirmation confiante sans référence ni seuil.'] : ['A list of terms without causal relations.', 'A screenshot without values or interpretation.', 'A confident claim without a baseline or threshold.'],
      why: fr ? 'Le livrable correct rend le raisonnement reproductible et le verdict révisable par une mesure future.' : 'The correct submission makes the reasoning reproducible and the verdict revisable by future measurement.',
    },
  ];
  return rows.map((row, index) => {
    const answer = keys[index];
    const choices = [...row.wrong];
    choices.splice(answer.charCodeAt(0) - 65, 0, row.correct);
    return { q: row.q, choices, answer, explanation: `${row.correct} ${row.why}` };
  });
}
function quizMarkdown(session, locale, sessionIndex) {
  const fr = locale === 'fr';
  return `# ${fr ? 'Quiz avec réponses' : 'Quiz with answers'} — ${loc(session.title, locale)}\n\n${quizData(session, locale, sessionIndex).map((question, index) => `### Question ${index + 1}\n\n${question.q}\n\n${question.choices.map((choice, choiceIndex) => `- ${String.fromCharCode(65 + choiceIndex)}. ${choice}`).join('\n')}\n\n**${fr ? 'Réponse' : 'Answer'}: ${question.answer}.** ${question.explanation}`).join('\n\n---\n\n')}\n`;
}
function quizHtml(session, locale, sessionIndex) {
  const fr = locale === 'fr';
  const data = quizData(session, locale, sessionIndex);
  const cards = data.map((question, index) => `<article class="card quiz-question" data-answer="${question.answer}"><h2>${index + 1}. ${esc(question.q)}</h2>${question.choices.map((choice, option) => { const letter = String.fromCharCode(65 + option); return `<label><input type="radio" name="q${index}" value="${letter}"><strong>${letter}</strong> ${esc(choice)}</label>`; }).join('')}<details class="answer"><summary>${ui[locale].show}</summary><p class="explanation"><strong>${question.answer}.</strong> ${esc(question.explanation)}</p></details></article>`).join('');
  const controls = `<div class="quiz-actions"><button id="check-quiz" type="button">${fr ? 'Vérifier mes réponses' : 'Check my answers'}</button><output id="quiz-result" aria-live="polite">${fr ? 'Aucune réponse vérifiée.' : 'No answers checked yet.'}</output></div>`;
  const script = `<script>(()=>{const button=document.getElementById('check-quiz');button.addEventListener('click',()=>{const cards=[...document.querySelectorAll('.quiz-question')];let answered=0,score=0;cards.forEach(card=>{card.classList.remove('correct','incorrect');const picked=card.querySelector('input:checked');if(!picked)return;answered++;const ok=picked.value===card.dataset.answer;score+=ok?1:0;card.classList.add(ok?'correct':'incorrect')});document.getElementById('quiz-result').textContent=${JSON.stringify(fr ? 'Score : ' : 'Score: ')}+score+'/'+cards.length+${JSON.stringify(fr ? ' · réponses données : ' : ' · answered: ')}+answered+'/'+cards.length})})()</script>`;
  const body = `<h1>${fr ? 'Quiz avec réponses' : 'Quiz with answers'} — ${esc(loc(session.title, locale))}</h1><p>${fr ? 'Répondez aux huit questions, puis vérifiez le score. Ouvrez ensuite uniquement les explications nécessaires à la reprise.' : 'Answer all eight questions, then check the score. Open only the explanations needed for remediation.'}</p>${cards}${controls}${script}`;
  const css = `${DOC_CSS}.quiz-question{background:#fff;border:1px solid var(--line);border-left:5px solid var(--teal);border-radius:12px;padding:1rem 1.2rem;margin:1rem 0}.quiz-question h2{border:0;margin-top:0}.quiz-question label{display:block;padding:.65rem;margin:.45rem 0;border:2px solid #e2e8e6;border-radius:8px;cursor:pointer}.quiz-question label:has(input:checked){border-color:var(--teal);background:var(--mint)}.quiz-question.correct{border-left-color:#19713e}.quiz-question.incorrect{border-left-color:#b42318}.quiz-question.correct label:has(input:checked){border-color:#19713e;background:#ecfdf3}.quiz-question.incorrect label:has(input:checked){border-color:#b42318;background:#fff1f0}.quiz-question input{accent-color:var(--teal)}.quiz-question details{margin-top:.8rem}.quiz-actions{display:flex;align-items:center;flex-wrap:wrap;gap:1rem;background:#fff;border:1px solid var(--line);border-radius:12px;padding:.9rem;margin-top:1.2rem;box-shadow:0 6px 24px #17212d18}.quiz-actions button{border:0;border-radius:999px;background:var(--teal);color:#fff;font-weight:800;padding:.75rem 1rem;cursor:pointer}.quiz-actions output{font-weight:800}`;
  return documentPage(session, locale, 'quiz', fr ? 'Quiz et corrigé' : 'Quiz and review', body, css);
}

function documentPage(session, locale, sourceKind, kind, body, css = DOC_CSS) {
  const labels = ui[locale];
  const other = locale === 'fr' ? 'en' : 'fr';
  const supportPath = sourceKind === 'guide' ? 'doc-prof/guide.html' : sourceKind === 'exercises' ? 'exercises/exercises.html' : 'quiz/quiz.html';
  const sourceDir = sourceKind === 'guide' ? 'doc-prof/guide.md' : sourceKind === 'exercises' ? 'exercises/exercises.md' : 'quiz/quiz.md';
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(kind)} — ${esc(loc(session.title, locale))}</title><style>${css}</style></head><body><div class="doc-header"><span class="badge">Applied AI · ${session.level} · Session ${session.number}</span><div class="kind">${esc(kind)} — ${esc(loc(session.title, locale))}</div></div><div class="toolbar"><a class="back" href="/${locale}/">← ${labels.back}</a><a class="back" href="${route(session, other)}/${supportPath}" hreflang="${other}">${ui[locale].other}</a><a class="src" href="${route(session, locale)}/${sourceDir}">${labels.source}</a></div><main class="content">${body}</main><footer>Applied AI · SpawnKit · Yann Isola</footer></body></html>`;
}
function markdownDocument(session, locale, kind, markdown) {
  const label = kind === 'guide' ? ui[locale].teacher : ui[locale].packet;
  return documentPage(session, locale, kind, label, md.render(markdown));
}

function slideMarkdown(session, locale) {
  const fr = locale === 'fr';
  const key = `${session.level}-${session.number}`;
  const asset = deckAssets[key];
  if (!asset) throw new Error(`Missing deck assets for ${key} — author them in curriculum-expansion/deck-assets.js`);
  const slides = [];
  // Notes are teaching moves, never a restatement of the slide body: echoing the
  // body is exactly what made these decks read as machine filler.
  const add = (title, visual, notes) => {
    slides.push(`# ${title}\n\n${visual}\n\n<!-- ${fr ? 'Notes formateur' : 'Instructor notes'}: ${String(notes).replaceAll('-->', '—>')} -->`);
  };
  const fence = body => `\`\`\`text\n${body}\n\`\`\``;

  // Beat mode: every concept carries the 4-beat arc (problem / idea / why-price
  // / optional visual). Legacy mode keeps the older concept+check layout for the
  // two sessions whose content predates the arc.
  const beatMode = session.concepts.every(concept => concept.problem && concept.price);
  const checkNote = index => {
    const authored = asset.checkAnswers?.[index];
    if (authored) return loc(authored, locale);
    return fr ? 'Laisser trente secondes d’écriture individuelle avant toute réponse orale. Recueillir une réponse fausse et la réparer publiquement.'
              : 'Allow thirty seconds of individual writing before any oral answer. Take one wrong answer and repair it publicly.';
  };

  add(loc(session.title, locale), `${loc(session.summary, locale)}\n\n**Applied AI · ${session.level} · Session ${session.number}**`,
    fr ? 'Poser le problème avant de nommer le mécanisme. Recueillir une prédiction initiale et la conserver pour le ticket de sortie.'
       : 'Frame the problem before naming the mechanism. Collect an initial prediction and retain it for the exit ticket.');

  if (!beatMode) {
    add(fr ? 'Contrat de la séance' : 'Session contract', session.objectives.map(objective => `- ${loc(objective, locale)}`).join('\n'),
      fr ? 'Ces objectifs sont observables : trace, calcul, comparaison. Une définition récitée ne clôt aucun objectif.'
         : 'These outcomes are observable: trace, calculation, comparison. A recited definition closes none of them.');
  }

  add(fr ? 'Carte du mécanisme' : 'Mechanism map', fence(loc(asset.diagram, locale)),
    fr ? 'Faire relier chaque étape à la suivante par un verbe causal. Signaler toute flèche purement décorative.'
       : 'Connect every step to the next with a causal verb. Flag any merely decorative arrow.');

  if (beatMode) {
    // Four-beat arc, one beat per slide: the check question closes the why/price
    // beat and its note carries the expected right and wrong answers.
    session.concepts.forEach((concept, index) => {
      const short = loc(concept.title, locale).replace(/^\d+\.\s*/, '');
      add(`${fr ? 'Le problème' : 'The problem'} — ${short}`, loc(concept.problem, locale), loc(asset.problemNotes[index], locale));
      add(`${fr ? 'L’idée' : 'The idea'} — ${short}`, `${loc(concept.body, locale)}${concept.formula ? `\n\n\`${concept.formula}\`` : ''}`, loc(asset.notes[index], locale));
      const prompt = asset.prompts[index];
      add(`${fr ? 'Pourquoi / à quel prix' : 'Why / at what price'} — ${short}`,
        `${loc(concept.price, locale)}${prompt ? `\n\n> ${fr ? 'Contrôle :' : 'Check:'} ${loc(prompt, locale)}` : ''}`, checkNote(index));
      const visual = asset.conceptVisuals?.[index];
      if (visual) add(`${fr ? 'Support visuel' : 'Visual support'} — ${short}`, fence(loc(visual.body, locale)), loc(visual.note, locale));
    });
  } else {
    // One concept slide + one concept-specific prompt slide, so the check can only
    // be answered by someone who followed THIS session.
    session.concepts.forEach((concept, index) => {
      const title = loc(concept.title, locale);
      add(title, `${loc(concept.body, locale)}${concept.formula ? `\n\n\`${concept.formula}\`` : ''}`, loc(asset.notes[index], locale));
      const prompt = asset.prompts[index];
      if (prompt) add(`${fr ? 'Contrôle' : 'Check'} — ${title.replace(/^\d+\.\s*/, '')}`, `> ${loc(prompt, locale)}`, checkNote(index));
    });
  }

  if (!beatMode) {
    add(fr ? 'Cas guidé — données' : 'Worked case — data', loc(session.worked, locale),
      fr ? 'Masquer le résultat final. Faire annoncer le signe, la forme et l’ordre de grandeur avant chaque opération.'
         : 'Hide the final result. Elicit sign, shape, and order of magnitude before every operation.');
  }

  add(fr ? 'Cas guidé — trace complète' : 'Worked case — full trace',
    beatMode ? `${loc(session.worked, locale)}\n\n${fence(loc(asset.trace, locale))}` : fence(loc(asset.trace, locale)),
    fr ? 'Dérouler ligne par ligne. Une incohérence se localise à la première étape fautive, pas seulement sur la dernière ligne.'
       : 'Walk line by line. Locate an inconsistency at the first faulty step, not only on the final line.');

  const table = asset.table;
  const headers = loc(table.headers, locale);
  const rows = loc(table.rows, locale);
  add(loc(table.title, locale),
    `| ${headers.join(' | ')} |\n|${headers.map(() => '---').join('|')}|\n${rows.map(row => `| ${row.join(' | ')} |`).join('\n')}`,
    table.note ? loc(table.note, locale)
      : fr ? 'Faire remplir la dernière ligne par les apprenants avant de la révéler : c’est le compromis qui décide en production.'
           : 'Have learners fill the final row before revealing it: that trade-off is what decides in production.');

  add(fr ? 'Laboratoire causal' : 'Causal lab',
    `**${fr ? 'Prédire → modifier une variable → exécuter → expliquer l’écart' : 'Predict → change one variable → run → explain the delta'}**\n\n/interactives/curriculum/${session.lab}.html?lang=${locale}`,
    fr ? 'Conserver les valeurs initiales et finales. Interdire les changements simultanés qui rendent l’écart impossible à attribuer.'
       : 'Retain initial and final values. Do not allow simultaneous changes that make the delta impossible to attribute.');

  if (beatMode) {
    add(fr ? 'Erreurs fréquentes' : 'Common errors',
      asset.misconceptions.map(item => `> ${loc(item.claim, locale)}\n\n${loc(item.repair, locale)}`).join('\n\n'),
      fr ? 'Pour chaque affirmation, faire produire le contre-exemple minimal par le groupe avant de donner la correction.'
         : 'For each claim, have the group produce the smallest counterexample before giving the correction.');
  } else {
    asset.misconceptions.forEach((item, index) => {
      add(`${fr ? 'Erreur fréquente' : 'Common error'} ${index + 1}`, `> ${loc(item.claim, locale)}\n\n${loc(item.repair, locale)}`,
        fr ? 'Faire produire le contre-exemple minimal par le groupe avant de donner la correction.'
           : 'Have the group produce the smallest counterexample before giving the correction.');
    });
  }

  if (beatMode) {
    add(fr ? 'Frontière, preuve et sources' : 'Boundary, evidence, and sources',
      `${loc(session.limitation, locale)}\n\n**${fr ? 'Statut de preuve :' : 'Evidence status:'}** ${loc(session.evidence, locale)}\n\n${session.sources.map(source => `- ${localizedSource(source, locale)}`).join('\n')}`,
      fr ? 'Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation.'
         : 'Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision.');
  } else {
    add(fr ? 'Frontière de validité' : 'Validity boundary', loc(session.limitation, locale),
      fr ? 'La limite n’est pas une note de bas de page : elle définit les cas où le mécanisme ne suffit plus.'
         : 'The boundary is not a footnote: it defines the cases where the mechanism no longer suffices.');

    add(fr ? 'Statut de preuve' : 'Evidence status', loc(session.evidence, locale),
      fr ? 'Séparer mécanisme vérifiable, choix d’implémentation rapporté et résultat expérimental. La précision de la preuve doit suivre celle de l’affirmation.'
         : 'Separate verifiable mechanism, reported implementation choice, and experimental result. Evidence precision must match claim precision.');

    add(fr ? 'Sources à vérifier' : 'Sources to inspect', session.sources.map(source => `- ${localizedSource(source, locale)}`).join('\n'),
      fr ? 'Attribuer chaque choix de produit au dossier fourni et conserver le statut rapporté tant qu’aucune source primaire indépendante ne le confirme.'
         : 'Attribute each product choice to the supplied packet and retain reported status until an independent primary source confirms it.');
  }

  if (asset.transfer) {
    add(fr ? 'Défi de transfert' : 'Transfer challenge', loc(asset.transfer.body, locale), loc(asset.transfer.notes, locale));
  } else {
    add(fr ? 'Défi de transfert' : 'Transfer challenge',
      fr ? 'Changer une hypothèse. Comparer une référence. Définir une métrique et un seuil de retour arrière.'
         : 'Change one assumption. Compare a baseline. Define a metric and rollback threshold.',
      `${loc(session.concepts[4].body, locale)} ${loc(session.concepts[5].body, locale)}`);
  }

  if (beatMode) {
    add(fr ? 'Synthèse et ticket de sortie' : 'Synthesis and exit ticket',
      `${session.concepts.map(concept => `- ${loc(concept.title, locale).replace(/^\d+\.\s*/, '')}`).join('\n')}\n\n**${fr ? 'Ticket : mécanisme · trace · observation · frontière · preuve · prochaine expérience' : 'Ticket: mechanism · trace · observation · boundary · evidence · next experiment'}**`,
      fr ? 'Faire reconstruire la chaîne sans regarder les slides, puis remplir le ticket en six lignes maximum. Comparer à la prédiction initiale du premier slide et nommer ce qui a réellement changé.'
         : 'Rebuild the chain without looking at the slides, then fill the ticket in at most six lines. Compare with the opening prediction and name what actually changed.');
  } else {
    add(fr ? 'Synthèse' : 'Synthesis', session.concepts.map(concept => `- ${loc(concept.title, locale).replace(/^\d+\.\s*/, '')}`).join('\n'),
      fr ? 'Faire reconstruire la chaîne sans regarder les slides. Réouvrir uniquement le premier point de rupture.'
         : 'Rebuild the chain without looking at the slides. Reopen only the first break.');

    add(fr ? 'Ticket de sortie' : 'Exit ticket',
      fr ? '**Mécanisme · trace · observation · frontière · preuve · prochaine expérience**' : '**Mechanism · trace · observation · boundary · evidence · next experiment**',
      fr ? 'Six lignes maximum. Comparer à la prédiction initiale et nommer ce qui a réellement changé. Citer une trace conservée qui permet à un pair de vérifier la conclusion.'
         : 'Six lines maximum. Compare with the initial prediction and name what actually changed. Cite one retained trace that lets a peer verify the conclusion.');
  }

  return `---\nmarp: true\ntheme: spawnkit\npaginate: true\nauthor: "Yann Isola"\nlang: ${locale}\n---\n\n${slides.join('\n\n---\n\n')}\n`;
}
function renderMarp(markdownPath, htmlPath, locale, session) {
  execFileSync('npx', ['marp', markdownPath, '--theme-set', THEME, '--html', '--allow-local-files', '-o', htmlPath], { cwd: ROOT, stdio: 'pipe' });
  const other = locale === 'fr' ? 'en' : 'fr';
  const alternate = `<link rel="alternate" hreflang="${other}" href="${route(session, other)}/slides/slides.html">`;
  const deckNav = `<nav class="deck-nav" aria-label="${locale === 'fr' ? 'Navigation du cours' : 'Course navigation'}"><a href="/${locale}/">← ${locale === 'fr' ? 'Cours' : 'Course'}</a><a href="${route(session, other)}/slides/slides.html" hreflang="${other}">${ui[locale].other}</a></nav>`;
  const deckNavCss = `<style>.deck-nav{position:fixed;z-index:2147483647;top:.65rem;right:.65rem;display:flex;gap:.35rem;font:700 12px/1.2 system-ui,sans-serif}.deck-nav a{background:#17212de8;color:#fff;text-decoration:none;padding:.48rem .68rem;border:1px solid #ffffff66;border-radius:999px;box-shadow:0 2px 10px #0003}.deck-nav a:focus-visible{outline:3px solid #f2b84b;outline-offset:2px}@media print{.deck-nav{display:none}}</style>`;
  const html = fs.readFileSync(htmlPath, 'utf8')
    .replaceAll('lang="en-US"', `lang="${locale === 'fr' ? 'fr-FR' : 'en-US'}"`)
    .replace('</head>', `${alternate}${deckNavCss}</head>`)
    .replace('<body>', `<body>${deckNav}`);
  fs.writeFileSync(htmlPath, html, 'utf8');
}

for (const [sessionIndex, session] of sessions.entries()) for (const locale of ['fr', 'en']) {
  const dir = sessionDir(session, locale);
  const guide = guideMarkdown(session, locale);
  const exercises = exerciseMarkdown(session, locale);
  const quiz = quizMarkdown(session, locale, sessionIndex);
  const slides = slideMarkdown(session, locale);
  write(path.join(dir, 'webpage/index.html'), courseHtml(session, locale));
  write(path.join(dir, 'doc-prof/guide.md'), guide);
  write(path.join(dir, 'doc-prof/guide.html'), markdownDocument(session, locale, 'guide', guide));
  write(path.join(dir, 'exercises/exercises.md'), exercises);
  write(path.join(dir, 'exercises/exercises.html'), markdownDocument(session, locale, 'exercises', exercises));
  write(path.join(dir, 'quiz/quiz.md'), quiz);
  write(path.join(dir, 'quiz/quiz.html'), quizHtml(session, locale, sessionIndex));
  write(path.join(dir, 'slides/slides.md'), slides);
  write(path.join(dir, 'slides/.slides.marp.md'), slides);
  renderMarp(path.join(dir, 'slides/.slides.marp.md'), path.join(dir, 'slides/slides.html'), locale, session);
}

console.log(JSON.stringify({ rebuiltSessions: sessions.length, locales: 2, supports: sessions.length * 2 * 5, layout: 'canonical-docs+marp', sourceChapters: [...chapters.keys()] }, null, 2));
