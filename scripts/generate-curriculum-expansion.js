#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { sessions } = require('../curriculum-expansion/content');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'curriculum-expansion/sources/architecture-chapters-08-16.md');
const SUPPORTS = [
  'webpage/index.html', 'doc-prof/guide.md', 'doc-prof/guide.html',
  'exercises/exercises.md', 'exercises/exercises.html',
  'quiz/quiz.md', 'quiz/quiz.html',
  'slides/slides.md', 'slides/.slides.marp.md', 'slides/slides.html',
];
const LABS = ['training-step','pretraining-pipeline','optimizer-checkpoint','qkv-attention','linear-delta-memory','chunk-gate-memory','cache-mla-comparison','moe-attnres'];
const allowed = new Set();
for (const session of sessions) for (const locale of ['fr','en']) {
  const prefix = locale === 'fr' ? '' : 'canonical/en/';
  for (const support of SUPPORTS) allowed.add(`${prefix}${session.level}/session-${String(session.number).padStart(2,'0')}/${support}`);
}
for (const lab of LABS) allowed.add(`interactives/curriculum/${lab}.html`);
allowed.add('curriculum-expansion/source-receipt.json');

function esc(value) { return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function loc(value, locale) { return value[locale]; }
function write(relativePath, content) {
  if (!allowed.has(relativePath)) throw new Error(`Refusing out-of-scope write: ${relativePath}`);
  const file = path.join(ROOT, relativePath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.endsWith('\n') ? content : `${content}\n`, 'utf8');
}
function routeRoot(session, locale) { return `${session.level}/session-${String(session.number).padStart(2,'0')}`; }
function localeHref(relative, locale) { return `/${locale}/${relative}`; }
function sourceLabel(source, locale) {
  if (locale === 'en') return source;
  const chapter = source.match(/Chapter (\d+)/);
  if (chapter) return `Dossier de cours bilingue fourni par le propriétaire, chapitre ${chapter[1]}.`;
  if (source.startsWith('Course source packet')) return 'Dossier source fourni par le propriétaire ; les détails d’un produit nommé restent rapportés par la source jusqu’à vérification primaire.';
  return source;
}
function supportNav(session, locale) {
  const root = routeRoot(session, locale);
  const labels = locale === 'fr' ? ['Cours','Guide','Exercices','Quiz','Slides'] : ['Course','Guide','Exercises','Quiz','Slides'];
  const files = ['webpage/index.html','doc-prof/guide.html','exercises/exercises.html','quiz/quiz.html','slides/slides.html'];
  return files.map((file,i)=>`<a href="${localeHref(`${root}/${file}`,locale)}">${labels[i]}</a>`).join('');
}
const CSS = `:root{--ink:#17212d;--teal:#0f7a6c;--mint:#e9f6f3;--paper:#f4f7f6;--line:#d7e2df;--copper:#a45125}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.65 system-ui,-apple-system,Segoe UI,sans-serif}header{padding:3rem 1.2rem;color:#fff;background:linear-gradient(135deg,var(--ink),var(--teal))}header>div,main{max-width:980px;margin:auto}h1{font-size:clamp(2rem,5vw,3.8rem);line-height:1.05}h2{margin-top:2.3rem;color:var(--teal)}h3{color:var(--copper)}nav{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1rem}nav a,.button{padding:.5rem .75rem;border-radius:.6rem;background:var(--mint);color:var(--teal);font-weight:750;text-decoration:none}.locale{background:#fff}.badge{display:inline-block;padding:.25rem .65rem;border:1px solid #ffffff88;border-radius:999px}main{padding:2rem 1rem 4rem;min-width:0}.card,.concept,details{padding:1rem 1.15rem;margin:1rem 0;background:#fff;border:1px solid var(--line);border-radius:12px;min-width:0;overflow-wrap:anywhere}.slide,article{min-width:0;overflow-wrap:anywhere}.formula{max-width:100%;padding:.8rem 1rem;background:var(--ink);color:#fff;border-radius:.6rem;font:600 1rem ui-monospace,monospace;overflow-x:auto;white-space:pre-wrap;word-break:break-word}.boundary{border-left:5px solid var(--copper)}details summary{cursor:pointer;font-weight:800}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.support-nav{position:sticky;top:0;z-index:5;padding:.65rem;background:#17212df2}.support-nav a{background:#fff}.quiz-choice{display:block;padding:.5rem;margin:.35rem 0;background:var(--mint);border-radius:.5rem}.explanation{padding:.7rem;background:#fff7ed;border-left:4px solid var(--copper)}footer{padding:2rem;text-align:center;color:#667}@media(max-width:680px){.grid{grid-template-columns:1fr}h1{overflow-wrap:anywhere}.support-nav{position:static}}`;
function shell(session, locale, kind, body) {
  const other = locale === 'fr' ? 'en' : 'fr';
  const root = routeRoot(session, locale);
  const title = loc(session.title,locale);
  const chapterAttr = session.chapter ? ` data-source-chapter="${session.chapter}"` : '';
  return `<!doctype html><html lang="${locale}"${chapterAttr}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} — ${esc(kind)}</title><style>${CSS}</style></head><body><nav class="support-nav">${supportNav(session,locale)}<a class="locale" hreflang="${other}" href="${localeHref(`${root}/${kind==='Course'||kind==='Cours'?'webpage/index.html':kind.includes('Guide')?'doc-prof/guide.html':kind.includes('Exercise')||kind.includes('Exercice')?'exercises/exercises.html':kind.includes('Quiz')?'quiz/quiz.html':'slides/slides.html'}`,other)}">${other==='fr'?'Français':'English'}</a></nav>${body}<footer>Applied AI Course · SpawnKit</footer></body></html>`;
}
function conceptsHtml(session,locale) {
  return session.concepts.map(item=>`<article class="concept"><h3>${esc(loc(item.title,locale))}</h3><p>${esc(loc(item.body,locale))}</p>${item.formula?`<div class="formula">${esc(item.formula)}</div>`:''}</article>`).join('');
}
function quickChecks(session,locale) {
  const fr=locale==='fr';
  const checks=[
    [fr?`Expliquez ${loc(session.concepts[0].title,locale).toLowerCase()} avec vos propres mots.`:`Explain ${loc(session.concepts[0].title,locale).toLowerCase()} in your own words.`,loc(session.concepts[0].body,locale)],
    [fr?'Quelle équation ou chaîne causale structure cette session ?':'Which equation or causal chain structures this session?',session.concepts.find(x=>x.formula)?.formula || loc(session.concepts[2].body,locale)],
    [fr?'Quelle limite empêche de sur-vendre ce mécanisme ?':'Which limitation prevents overclaiming this mechanism?',loc(session.limitation,locale)],
  ];
  return checks.map(([q,a],i)=>`<div data-question="${i+1}"><p><strong>${esc(q)}</strong></p><details class="answer"><summary>${fr?'Afficher la réponse':'Show answer'}</summary><p>${esc(a)}</p></details></div>`).join('');
}
function courseHtml(session,locale) {
  const fr=locale==='fr'; const root=routeRoot(session,locale);
  const levelLabel = fr ? ({ beginner: 'débutant', intermediate: 'intermédiaire', advanced: 'avancé' }[session.level]) : session.level;
  const body=`<header><div><span class="badge">${fr?'Niveau':'Level'} ${esc(levelLabel)} · Session ${session.number}</span><h1>${esc(loc(session.title,locale))}</h1><p>${esc(loc(session.summary,locale))}</p><nav><a class="locale" href="/interactives/curriculum/${session.lab}.html?lang=${locale}">${fr?'Ouvrir le laboratoire causal':'Open causal lab'}</a></nav></div></header><main><section><h2>${fr?'Objectifs':'Objectives'}</h2><ul>${session.objectives.map(x=>`<li>${esc(loc(x,locale))}</li>`).join('')}</ul></section><section><h2>${fr?'Mécanisme pas à pas':'Mechanism step by step'}</h2>${conceptsHtml(session,locale)}</section><section class="card"><h2>${fr?'Exemple calculé':'Worked example'}</h2><p>${esc(loc(session.worked,locale))}</p></section><section class="card boundary"><h2>${fr?'Limite et preuve':'Limitation and evidence'}</h2><p><strong>${fr?'Statut de preuve':'Evidence status'}:</strong> ${esc(loc(session.evidence,locale))}</p><p>${esc(loc(session.limitation,locale))}</p></section><section><h2>${fr?'Vérification rapide':'Quick checks'}</h2>${quickChecks(session,locale)}</section><section><h2>${fr?'Sources':'Sources'}</h2><ul>${session.sources.map(s=>`<li>${esc(sourceLabel(s,locale))}</li>`).join('')}</ul></section></main>`;
  return shell(session,locale,fr?'Cours':'Course',body);
}
function guideMarkdown(session,locale) {
  const fr=locale==='fr';
  return `# ${fr?'Guide du professeur':'Teacher guide'} — ${loc(session.title,locale)}\n\n## ${fr?'Cadre':'Frame'}\n\n- ${fr?'Durée':'Duration'}: 90 minutes\n- ${fr?'Prérequis':'Prerequisites'}: ${fr?'session précédente, algèbre indiquée dans la leçon':'previous session and algebra stated in the lesson'}\n- ${fr?'Preuve':'Evidence'}: ${loc(session.evidence,locale)}\n\n## ${fr?'Objectifs observables':'Observable objectives'}\n\n${session.objectives.map(x=>`- ${loc(x,locale)}`).join('\n')}\n\n## ${fr?'Déroulé':'Run of show'}\n\n1. 0–10 min — ${fr?'diagnostic et vocabulaire':'diagnostic and vocabulary'}\n2. 10–35 min — ${fr?'mécanisme au tableau, formes avant formules':'board mechanism, shapes before formulas'}\n3. 35–55 min — ${fr?'exemple calculé en binôme':'paired worked example'}\n4. 55–75 min — ${fr?'laboratoire causal; changer une variable à la fois':'causal lab; change one variable at a time'}\n5. 75–90 min — ${fr?'exercices, correction et ticket de sortie':'exercises, correction, and exit ticket'}\n\n## ${fr?'Notes conceptuelles':'Concept notes'}\n\n${session.concepts.map(x=>`### ${loc(x.title,locale)}\n\n${loc(x.body,locale)}${x.formula?`\n\n\`${x.formula}\``:''}`).join('\n\n')}\n\n## ${fr?'Exemple démontré':'Demonstrated example'}\n\n${loc(session.worked,locale)}\n\n## ${fr?'Idées fausses à intercepter':'Misconceptions to intercept'}\n\n- ${fr?'Une formule connue ne garantit pas une implémentation produit précise.':'A known formula does not guarantee a precise product implementation.'}\n- ${fr?'Un état fixe n’est ni parfait ni infini.':'A fixed state is neither perfect nor infinite.'}\n- ${fr?'Une visualisation explique une causalité locale, pas toute la conduite du modèle.':'A visualization explains local causality, not all model behavior.'}\n\n## ${fr?'Rubrique':'Assessment rubric'}\n\n- 0: ${fr?'répète le vocabulaire sans chaîne causale':'repeats vocabulary without a causal chain'}\n- 1: ${fr?'trace le mécanisme avec aide':'traces the mechanism with help'}\n- 2: ${fr?'calcule et explique une limite':'computes and explains one limitation'}\n- 3: ${fr?'compare une alternative et classe la preuve':'compares an alternative and classifies evidence'}\n\n## ${fr?'Frontière honnête':'Honest boundary'}\n\n${loc(session.limitation,locale)}\n`;
}
function exercisesMarkdown(session,locale) {
  const fr=locale==='fr'; const formula=session.concepts.find(x=>x.formula)?.formula || 'input → state → output';
  return `# ${fr?'Exercices corrigés':'Exercises with solutions'} — ${loc(session.title,locale)}\n\n## ${fr?'Exercice 1 — Tracer':'Exercise 1 — Trace'}\n\n${fr?'Reproduisez le mécanisme suivant, nommez chaque état et vérifiez les formes':'Reproduce this mechanism, name each state, and verify shapes'}: \`${formula}\`.\n\n<details><summary>${fr?'Solution':'Solution'}</summary>\n\n${loc(session.concepts[0].body,locale)} ${loc(session.concepts[1].body,locale)}\n\n</details>\n\n## ${fr?'Exercice 2 — Calculer':'Exercise 2 — Compute'}\n\n${loc(session.worked,locale)} ${fr?'Refaites le calcul après avoir augmenté de 20 % la variable contrôlable; expliquez le sens du changement.':'Redo the calculation after increasing the controllable variable by 20%; explain the direction of change.'}\n\n<details><summary>${fr?'Solution':'Solution'}</summary>\n\n${fr?'La procédure correcte est : écrire les valeurs, appliquer la formule dans l’ordre, contrôler les unités/formes, puis comparer la sortie. Une hausse de 20 % n’implique un effet linéaire que si la formule l’est localement.':'Correct procedure: write values, apply the formula in order, check units/shapes, then compare output. A 20% increase implies a linear effect only when the formula is locally linear.'}\n\n</details>\n\n## ${fr?'Exercice 3 — Décider':'Exercise 3 — Decide'}\n\n${fr?'Proposez un cas où ce mécanisme est utile et un cas où son compromis est inacceptable. Citez la preuve qui manquerait avant une décision produit.':'Propose one case where this mechanism is useful and one where its trade-off is unacceptable. Cite the evidence missing before a product decision.'}\n\n<details><summary>${fr?'Solution':'Solution'}</summary>\n\n${loc(session.limitation,locale)} ${fr?'La décision exige au minimum une évaluation qualité, un profil mémoire/latence sur le matériel cible et une source primaire pour toute spécification nommée.':'Decision requires at least quality evaluation, memory/latency profiling on target hardware, and a primary source for any named specification.'}\n\n</details>\n\n## ${fr?'Procédure de vérification':'Verification procedure'}\n\n${fr?'Avant de conclure, consignez les formes ou unités, la valeur avant intervention, la variable modifiée, la valeur après intervention et la limite de l’expérience. Cette trace permet à une autre personne de reproduire le calcul et de contredire une interprétation trop large.':'Before concluding, record shapes or units, the value before intervention, the changed variable, the value after intervention, and the experiment boundary. This trace lets another person reproduce the calculation and challenge an overbroad interpretation.'}\n\n## ${fr?'Défi — Contradiction':'Challenge — Contradiction'}\n\n${fr?'Un collègue affirme : « ce mécanisme prouve un contexte infini et sans perte ». Rédigez une réponse de quatre phrases : état, preuve, frontière, prochaine expérience.':'A colleague claims: “this mechanism proves infinite lossless context.” Write four sentences: state, evidence, boundary, next experiment.'}\n\n<details><summary>${fr?'Solution possible':'Possible solution'}</summary>\n\n${fr?'L’état ou le cache a une taille et une règle définies. Le mécanisme montre comment l’information est écrite et lue, pas une conservation parfaite. La limite observée est :':'State or cache has a defined size and rule. The mechanism shows how information is written and read, not perfect preservation. The observed limitation is:'} ${loc(session.limitation,locale)} ${fr?'La prochaine preuve est un test de rappel contrôlé avec longueur et interférence croissantes.':'The next proof is a controlled retrieval test with increasing length and interference.'}\n\n</details>\n\n## ${fr?'Barème et prolongement':'Rubric and extension'}\n\n- 1 point — ${fr?'chaîne causale correcte':'correct causal chain'}\n- 1 point — ${fr?'calcul ou formes reproductibles':'reproducible calculation or shapes'}\n- 1 point — ${fr?'limite explicitement nommée':'explicitly named limitation'}\n- 1 point — ${fr?'preuve suivante concrète':'concrete next evidence'}\n\n${fr?'Prolongement : comparez ce mécanisme à une alternative de la session précédente en gardant fixes la tâche, la longueur et le matériel. Produisez un tableau qualité, mémoire, latence et risque de preuve.':'Extension: compare this mechanism with an alternative from the previous session while holding task, length, and hardware fixed. Produce a table covering quality, memory, latency, and evidence risk.'}\n`;
}
function quizData(session,locale) {
  const fr=locale==='fr';
  const questions = session.concepts.map((item,i)=>({
    q: fr?`Quelle affirmation décrit correctement « ${loc(item.title,locale)} » ?`:`Which statement correctly describes “${loc(item.title,locale)}”?`,
    choices:[loc(item.body,locale),fr?'Le mécanisme supprime toute limite de capacité et toute erreur.':'The mechanism removes every capacity limit and every error.',fr?'Il s’agit uniquement d’un changement d’interface sans effet causal.':'It is only an interface change with no causal effect.',fr?'La formule garantit les performances d’un produit nommé.':'The formula guarantees a named product’s performance.'],
    answer:'A', explanation:`${loc(item.body,locale)} ${i===5?loc(session.limitation,locale):''}`.trim(),
  }));
  questions.push({
    q: fr?'Quelle conclusion respecte la limite de cette session ?':'Which conclusion respects this session’s limitation?',
    choices:[loc(session.limitation,locale),fr?'Le mécanisme garantit un contexte infini, exact et gratuit.':'The mechanism guarantees infinite, exact, free context.',fr?'Le schéma suffit à prouver la valeur utilisateur.':'The diagram alone proves user value.',fr?'Toute implémentation portant le même nom a les mêmes performances.':'Every implementation with the same name has identical performance.'],
    answer:'A', explanation:loc(session.limitation,locale),
  });
  questions.push({
    q: fr?'Quel exemple est réellement calculé ou tracé dans cette session ?':'Which example is actually calculated or traced in this session?',
    choices:[loc(session.worked,locale),fr?'Une promesse de benchmark sans matériel ni protocole.':'A benchmark promise without hardware or protocol.',fr?'Une affirmation produit sans source primaire.':'A product claim without a primary source.',fr?'Une analogie sans variables ni résultat observable.':'An analogy without variables or an observable result.'],
    answer:'A', explanation:loc(session.worked,locale),
  });
  return questions;
}
function quizMarkdown(session,locale) {
  const fr=locale==='fr';
  return `# ${fr?'Quiz avec réponses':'Quiz with answers'} — ${loc(session.title,locale)}\n\n${quizData(session,locale).map((q,i)=>`### Question ${i+1}\n\n${q.q}\n\n${q.choices.map((x,j)=>`- ${String.fromCharCode(65+j)}. ${x}`).join('\n')}\n\n**${fr?'Réponse':'Answer'} : ${q.answer}.** ${q.explanation}`).join('\n\n---\n\n')}\n`;
}
function quizHtml(session,locale) {
  const fr=locale==='fr'; const data=quizData(session,locale);
  const body=`<header><div><span class="badge">${fr?'Quiz':'Quiz'} · Session ${session.number}</span><h1>${esc(loc(session.title,locale))}</h1><p>${fr?'Choisissez une réponse, puis révélez l’explication.':'Choose an answer, then reveal the explanation.'}</p></div></header><main>${data.map((q,i)=>`<article class="card quiz-question" data-question="${i+1}" data-answer="${q.answer}"><h2>${i+1}. ${esc(q.q)}</h2>${q.choices.map((x,j)=>`<label class="quiz-choice"><input type="radio" name="q${i+1}" value="${String.fromCharCode(65+j)}"> <strong>${String.fromCharCode(65+j)}.</strong> ${esc(x)}</label>`).join('')}<details class="answer"><summary>${fr?'Afficher la réponse et le raisonnement':'Show answer and reasoning'}</summary><p class="explanation"><strong>${q.answer}.</strong> ${esc(q.explanation)}</p></details></article>`).join('')}</main>`;
  return shell(session,locale,'Quiz',body);
}
function slidesMarkdown(session,locale) {
  const fr=locale==='fr';
  const slides=[
    `# ${loc(session.title,locale)}\n\n${loc(session.summary,locale)}`,
    `# ${fr?'Objectifs':'Objectives'}\n\n${session.objectives.map(x=>`- ${loc(x,locale)}`).join('\n')}`,
    `# ${fr?'Carte causale':'Causal map'}\n\n${session.concepts.map(x=>loc(x.title,locale)).join(' → ')}`,
  ];
  for (const item of session.concepts) {
    slides.push(`# ${loc(item.title,locale)}\n\n${loc(item.body,locale)}${item.formula?`\n\n## \`${item.formula}\``:''}`);
    slides.push(`# ${fr?'Contrôle de compréhension':'Understanding check'}\n\n${fr?'Quelle variable change directement dans cette étape ? Que reste-t-il fixe ?':'Which variable changes directly in this step? What remains fixed?'}\n\n> ${loc(item.body,locale)}`);
  }
  slides.push(`# ${fr?'Exemple calculé':'Worked example'}\n\n${loc(session.worked,locale)}`);
  slides.push(`# ${fr?'Laboratoire causal':'Causal lab'}\n\n/interactives/curriculum/${session.lab}.html?lang=${locale}\n\n${fr?'Changer une variable, prédire, exécuter, expliquer le delta.':'Change one variable, predict, run, explain the delta.'}`);
  slides.push(`# ${fr?'Limite':'Limitation'}\n\n${loc(session.limitation,locale)}`);
  slides.push(`# ${fr?'Statut de preuve':'Evidence status'}\n\n${loc(session.evidence,locale)}`);
  slides.push(`# ${fr?'Synthèse':'Synthesis'}\n\n${session.concepts.map(x=>`- ${loc(x.title,locale)}`).join('\n')}`);
  slides.push(`# ${fr?'Ticket de sortie':'Exit ticket'}\n\n${fr?'Écrire : mécanisme, preuve, frontière, prochaine expérience.':'Write: mechanism, evidence, boundary, next experiment.'}`);
  return `---\nmarp: true\ntheme: spawnkit\npaginate: true\nauthor: "Yann Isola"\nlang: ${locale}\n---\n\n${slides.join('\n\n---\n\n')}\n`;
}
function slidesHtml(session,locale,md) {
  const sections=md.split(/\n---\n/).filter(x=>!x.startsWith('---\nmarp:')).slice(1);
  const body=`<header><div><span class="badge">${locale==='fr'?'Slides':'Slides'} · Session ${session.number}</span><h1>${esc(loc(session.title,locale))}</h1></div></header><main>${sections.map((s,i)=>`<section class="card slide"><p class="badge">${i+1}/${sections.length}</p><div>${esc(s).replace(/^# (.+)$/gm,'<h2>$1</h2>').replace(/^## (.+)$/gm,'<h3>$1</h3>').replace(/^- (.+)$/gm,'<p>• $1</p>').replace(/\n/g,'<br>')}</div></section>`).join('')}</main>`;
  return shell(session,locale,'Slides',body);
}
function markdownHtml(session,locale,kind,md) {
  const body=`<header><div><span class="badge">${esc(kind)} · Session ${session.number}</span><h1>${esc(loc(session.title,locale))}</h1></div></header><main><article class="card">${esc(md).replace(/^# (.+)$/gm,'<h1>$1</h1>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^- (.+)$/gm,'<p>• $1</p>').replace(/^\d+\. (.+)$/gm,'<p>$1</p>').replace(/&lt;details&gt;/g,'<details>').replace(/&lt;\/details&gt;/g,'</details>').replace(/&lt;summary&gt;(.+?)&lt;\/summary&gt;/g,'<summary>$1</summary>').replace(/\n/g,'<br>')}</article></main>`;
  return shell(session,locale,kind,body);
}
function labHtml(name) {
  const config={
    'training-step':['new weight = old weight + learning rate × error','weight','target'],
    'pretraining-pipeline':['loss = −log p(target)','probability','batch size'],
    'optimizer-checkpoint':['weight′ = weight − learning rate × gradient','gradient','learning rate'],
    'qkv-attention':['score = (q·k)/√d_head; weights = softmax(scores)','q·k','d_head'],
    'linear-delta-memory':['state′ = state + β(target − read)','current read','β'],
    'chunk-gate-memory':['chunks = ceil(tokens/chunk); trace′ = α×trace','tokens','chunk / α'],
    'cache-mla-comparison':['cache bytes ∝ tokens×width; recurrent state = constant','tokens','latent width'],
    'moe-attnres':['route = softmax(scores); depth mix = Σ weight×state','score A','score B'],
  }[name];
  const text = {
    'training-step': { title:['Étape d’entraînement','Training step'], a:['poids','weight'], b:['cible','target'], result:['Nouveau poids','New weight'] },
    'pretraining-pipeline': { title:['Pipeline de pré-formation','Pre-training pipeline'], a:['probabilité cible','target probability'], b:['taille du lot','batch size'], result:['Perte agrégée','Aggregate loss'] },
    'optimizer-checkpoint': { title:['Optimiseur et checkpoint','Optimizer and checkpoint'], a:['gradient','gradient'], b:['taux d’apprentissage','learning rate'], result:['Poids mis à jour','Updated weight'] },
    'qkv-attention': { title:['Attention Q/K/V','Q/K/V attention'], a:['score requête-clé A','query-key score A'], b:['score requête-clé B','query-key score B'], result:['Poids d’attention A','Attention weight A'] },
    'linear-delta-memory': { title:['Mémoire linéaire et delta','Linear and delta memory'], a:['lecture actuelle','current read'], b:['force β','strength β'], result:['État corrigé','Corrected state'] },
    'chunk-gate-memory': { title:['Chunks et portes mémoire','Chunks and memory gates'], a:['nombre de tokens','token count'], b:['taille du chunk','chunk size'], result:['Nombre de chunks','Chunk count'] },
    'cache-mla-comparison': { title:['Comparaison cache, MLA et état','Cache, MLA, and state comparison'], a:['tokens','tokens'], b:['largeur latente','latent width'], result:['Unités de cache','Cache units'] },
    'moe-attnres': { title:['Routage MoE et profondeur','MoE routing and depth'], a:['score A','score A'], b:['score B','score B'], result:['Poids routé A','Routed weight A'] },
  }[name];
  const assumption = name === 'qkv-attention'
    ? ['Maquette pédagogique déterministe; d_head est fixé à 64 et une variable change à la fois.','Deterministic teaching model; d_head is fixed at 64 and one variable changes at a time.']
    : ['Maquette pédagogique déterministe; une variable change à la fois.','Deterministic teaching model; one variable changes at a time.'];
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(text.title[1])} lab</title><style>${CSS}label{display:block;margin:1rem 0}.output{font-size:1.4rem;font-weight:800;color:var(--teal)}button,input{font:inherit;padding:.6rem}button{border:0;border-radius:.55rem;background:var(--teal);color:#fff;font-weight:800;cursor:pointer}button.locale{background:#fff;color:var(--teal);border:2px solid var(--teal)}input{width:100%;accent-color:var(--teal)}label output{float:right;font-weight:800;color:var(--teal)}</style></head><body><header><div><span class="badge">Causal lab · Laboratoire causal</span><h1 data-fr="${esc(text.title[0])}" data-en="${esc(text.title[1])}">${esc(text.title[0])}</h1><button id="lang-switch" class="locale">FR / EN</button></div></header><main><section class="card"><h2 data-fr="Hypothèses" data-en="Assumptions">Hypothèses / Assumptions</h2><p data-fr="${esc(assumption[0])}" data-en="${esc(assumption[1])}">${esc(assumption[0])}</p><h2 data-fr="Formule" data-en="Formula">Formule / Formula</h2><div class="formula">${esc(config[0])}</div><label><span data-fr="${esc(text.a[0])}" data-en="${esc(text.a[1])}">${esc(text.a[0])}</span> <output id="aval">40</output><input id="a" type="range" min="1" max="100" value="40"></label><label><span data-fr="${esc(text.b[0])}" data-en="${esc(text.b[1])}">${esc(text.b[0])}</span> <output id="bval">20</output><input id="b" type="range" min="1" max="100" value="20"></label><button id="run">Run / Exécuter</button><p class="output" id="output" aria-live="polite">—</p><h2 data-fr="Limite" data-en="Caveat">Limite / Caveat</h2><p data-fr="Cette sortie expose une relation causale locale; ce n’est ni un benchmark ni une spécification produit." data-en="This output exposes one local causal relation; it is neither a benchmark nor a product specification.">Cette sortie expose une relation causale locale; ce n’est ni un benchmark ni une spécification produit.</p></section></main><script>let locale=new URLSearchParams(location.search).get('lang')==='en'?'en':'fr';const labels=document.querySelectorAll('[data-fr]');function translate(){document.documentElement.lang=locale;for(const el of labels)el.textContent=el.dataset[locale]}function calculate(){const a=Number(document.querySelector('#a').value),b=Number(document.querySelector('#b').value);let value;switch('${name}'){case'training-step':value=a+(b/100)*(100-a);break;case'pretraining-pipeline':value=-Math.log(Math.max(a/100,.01))*b;break;case'optimizer-checkpoint':value=a-(b/100)*a;break;case'qkv-attention':{const scale=Math.sqrt(64),ea=Math.exp(a/scale),eb=Math.exp(b/scale);value=ea/(ea+eb);break;}case'linear-delta-memory':value=a+(b/100)*(100-a);break;case'chunk-gate-memory':value=Math.ceil(a/Math.max(b,1));break;case'cache-mla-comparison':value=a*b;break;default:value=Math.exp(a/20)/(Math.exp(a/20)+Math.exp(b/20));}document.querySelector('#aval').textContent=a;document.querySelector('#bval').textContent=b;document.querySelector('#output').textContent=(locale==='fr'?'${esc(text.result[0])} : ':'${esc(text.result[1])}: ')+value.toFixed(3)}document.querySelector('#run').addEventListener('click',calculate);document.querySelector('#lang-switch').addEventListener('click',()=>{locale=locale==='fr'?'en':'fr';translate();calculate()});document.querySelectorAll('input').forEach(x=>x.addEventListener('input',calculate));translate();calculate();</script></body></html>`;
}

if (!fs.existsSync(SOURCE)) throw new Error(`Missing checked-in source: ${SOURCE}`);
const sourceBytes=fs.readFileSync(SOURCE);
const expected='9a5fc86f670a4398b5159a699954553605524aeb92fe2fe691ba614f7c3c71f0';
const actual=crypto.createHash('sha256').update(sourceBytes).digest('hex');
if (actual!==expected) throw new Error(`Source hash mismatch: ${actual}`);
for (const session of sessions) for (const locale of ['fr','en']) {
  const root=(locale==='fr'?'':'canonical/en/')+routeRoot(session,locale);
  const guide=guideMarkdown(session,locale), exercises=exercisesMarkdown(session,locale), quiz=quizMarkdown(session,locale), slides=slidesMarkdown(session,locale);
  write(`${root}/webpage/index.html`,courseHtml(session,locale));
  write(`${root}/doc-prof/guide.md`,guide); write(`${root}/doc-prof/guide.html`,markdownHtml(session,locale,locale==='fr'?'Guide du professeur':'Teacher guide',guide));
  write(`${root}/exercises/exercises.md`,exercises); write(`${root}/exercises/exercises.html`,markdownHtml(session,locale,locale==='fr'?'Exercices corrigés':'Exercises with solutions',exercises));
  write(`${root}/quiz/quiz.md`,quiz); write(`${root}/quiz/quiz.html`,quizHtml(session,locale));
  write(`${root}/slides/slides.md`,slides); write(`${root}/slides/.slides.marp.md`,slides); write(`${root}/slides/slides.html`,slidesHtml(session,locale,slides));
}
for (const lab of LABS) write(`interactives/curriculum/${lab}.html`,labHtml(lab));
write('curriculum-expansion/source-receipt.json',JSON.stringify({schema:1,path:'curriculum-expansion/sources/architecture-chapters-08-16.md',bytes:sourceBytes.length,sha256:actual,chapters:[8,9,10,11,12,13,14,15,16]},null,2));
console.log(JSON.stringify({sessions:sessions.length,locales:2,htmlSupports:sessions.length*2*5,sourceArtifacts:sessions.length*2*5,labs:LABS.length,source:{bytes:sourceBytes.length,sha256:actual}},null,2));
