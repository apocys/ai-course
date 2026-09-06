#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const diagrams = require('./systems-diagrams.js');
const rich01 = require('./systems-session-01-content.js');
const rich02 = require('./systems-session-02-content.js');
const rich03 = require('./systems-session-03-content.js');
const rich04 = require('./systems-session-04-content.js');

// Attach the second diagram of each session to the slide that argues for it.
// Done by index here rather than inside the content files so the pedagogical
// text and its illustration stay separately reviewable.
for (const [pack, slideIndex, diagram] of [
  [rich01, 8, 'contextBudget'],   // "everything in the window is billed"
  [rich02, 8, 'memoryStack'],     // "what the estimate leaves out"
  [rich03, 9, 'memoryStack'],     // "where the estimate stops being linear"
]) {
  for (const locale of ['en', 'fr']) {
    if (pack[locale].slides[slideIndex]) pack[locale].slides[slideIndex].diagram = diagram;
  }
}
const rich04fr = require('./systems-session-04-content.fr.js');

const TOOL_NAMES = {
  '/interactives/tokenizer.html': { en: 'tokenizer', fr: 'tokenizer' },
  '/interactives/cpu-gpu.html': { en: 'CPU vs GPU', fr: 'CPU et GPU' },
  '/interactives/quantization.html': { en: 'quantization', fr: 'quantification' },
  '/interactives/kv-cache.html': { en: 'KV cache', fr: 'cache KV' },
  '/interactives/context-budget.html': { en: 'context budget', fr: 'budget de contexte' },
};

const ROOT = __dirname;
const SYSTEM_ROOT = path.join(ROOT, 'systems');
const INTERACTIVE_ROOT = path.join(ROOT, 'interactives');
const CSS = `:root{--ink:#17212d;--teal:#0f7a6c;--mint:#e9f6f3;--paper:#f4f7f6;--line:#cfddda;--copper:#a45125}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.65 system-ui,-apple-system,Segoe UI,sans-serif}header{background:linear-gradient(135deg,var(--ink),var(--teal));color:#fff;padding:3.5rem 1.2rem}header>div,main{max-width:900px;margin:auto}header a{color:#fff}h1{font-size:clamp(2rem,6vw,3.6rem);line-height:1.05;margin:.7rem 0}main{padding:2rem 1rem 5rem}nav{display:flex;gap:.6rem;flex-wrap:wrap}nav a,.button{padding:.55rem .8rem;border-radius:.6rem;background:var(--mint);color:var(--teal);font-weight:750;text-decoration:none}section,.card,details{background:#fff;border:1px solid var(--line);border-radius:14px;padding:1rem 1.2rem;margin:1rem 0}h2{color:var(--teal);margin-top:2rem}code{background:var(--mint);padding:.12rem .3rem;border-radius:.25rem}pre{overflow:auto;background:var(--ink);color:#fff;padding:1rem;border-radius:.7rem}.answer{border-left:5px solid var(--teal)}summary{cursor:pointer;font-weight:800}.question{margin-bottom:.35rem;font-weight:750}.formula{font:700 1rem/1.5 ui-monospace,monospace;background:var(--ink);color:#fff}.caveat{border-left:5px solid var(--copper)}ul,ol{padding-left:1.4rem}footer{text-align:center;padding:2rem}@media(max-width:520px){header{padding-top:2.2rem}section,.card,details{padding:.85rem}nav a{flex:1 1 42%;text-align:center}}`;
const RICH_CSS = `table{width:100%;border-collapse:collapse;margin:1rem 0;font-size:.94rem}th,td{border:1px solid var(--line);padding:.5rem .6rem;text-align:left;vertical-align:top}th{background:var(--mint);color:var(--teal)}tbody tr:nth-child(even){background:#fafcfb}.slide{border-left:5px solid var(--teal)}.kicker{margin:0;font-size:.75rem;font-weight:850;letter-spacing:.08em;text-transform:uppercase;color:var(--copper)}.objectives{background:var(--mint);border-left:5px solid var(--teal);border-radius:0 10px 10px 0;padding:1rem 1.25rem;margin:1.25rem 0}.objectives h2{margin:.15rem 0 .5rem}.objectives ul{margin:0;padding-left:1.1rem}.objectives li{margin:.3rem 0}.practise{border-top:2px solid var(--line);margin-top:2rem;padding-top:1rem}.options{list-style:none;padding:0;margin:.6rem 0}.options li{margin:.35rem 0}.options label{display:flex;gap:.55rem;align-items:flex-start;padding:.5rem .6rem;border:1px solid var(--line);border-radius:8px;cursor:pointer}.options label:hover{background:var(--mint)}.options input{margin-top:.25rem;flex:none}[data-q].right{border-left:5px solid #1b7f5a}[data-q].wrong{border-left:5px solid #b03a2e}.verdict{font-weight:800;margin:.5rem 0 0}[data-q].right .verdict{color:#1b7f5a}[data-q].wrong .verdict{color:#b03a2e}.quizbar{display:flex;gap:.6rem;flex-wrap:wrap;margin:1.5rem 0}.button.ghost{background:transparent;color:var(--teal);border:1px solid var(--teal)}.score{font-size:1.5rem;font-weight:850;color:var(--teal);margin:.5rem 0 1.5rem}@media(max-width:520px){table,thead,tbody,th,td,tr{display:block}thead{display:none}td{border:none;border-bottom:1px solid var(--line)}}`;

const copy = {
  en: {
    home: 'Course home', other: 'Français', course: 'Learner course', guide: 'Instructor guide', exercises: 'Exercises', quiz: 'Quiz & review', slides: 'Slides', quick: 'Quick check', answer: 'Show answer', assumptions: 'Assumptions', formula: 'Formula', caveat: 'Approximation boundary', interactive: 'Open the interactive', session: 'Systems session', objectives: 'Learning objectives', materials: 'Materials', timing: 'Minute-by-minute plan', pitfalls: 'Common pitfalls', keyMessages: 'Key messages to land', answerKey: 'Answer key', scoring: 'Scoring', notes: 'Presenter notes', solution: 'Worked solution', why: 'Why it matters', youWillLearn: 'What you will be able to do', duration: '2-hour session', practise: 'Practise this', practiseBody: 'Work the three labs, then check yourself against the 10-question quiz.', toLabs: 'Go to the exercises', toQuiz: 'Take the quiz', questionCount: 'questions', grade: 'Check my answers', reset: 'Clear', right: 'Correct', wrong: 'Not this one — see the explanation', unanswered: 'Not answered yet', unansweredCount: 'left unanswered',
  },
  fr: {
    home: 'Accueil du cours', other: 'English', course: 'Cours apprenant', guide: 'Guide formateur', exercises: 'Exercices', quiz: 'Quiz et corrigé', slides: 'Diapositives', quick: 'Vérification rapide', answer: 'Afficher la réponse', assumptions: 'Hypothèses', formula: 'Formule', caveat: 'Limite de l’estimation', interactive: 'Ouvrir l’outil interactif', session: 'Session systèmes', objectives: 'Objectifs pédagogiques', materials: 'Matériel nécessaire', timing: 'Déroulé minute par minute', pitfalls: 'Pièges fréquents', keyMessages: 'Messages clés à faire passer', answerKey: 'Corrigé', scoring: 'Barème', notes: 'Notes du présentateur', solution: 'Corrigé détaillé', why: 'Pourquoi c’est important', youWillLearn: 'Ce que vous saurez faire', duration: 'Séance de 2 heures', practise: 'Mettre en pratique', practiseBody: 'Faites les trois ateliers, puis vérifiez-vous avec le quiz de 10 questions.', toLabs: 'Aller aux exercices', toQuiz: 'Passer le quiz', questionCount: 'questions', grade: 'Corriger mes réponses', reset: 'Effacer', right: 'Correct', wrong: 'Ce n’est pas celle-ci — voir l’explication', unanswered: 'Pas encore répondu', unansweredCount: 'sans réponse',
  },
};

const content = {
  en: [
    {
      title: 'Tokenizers and token budgets', interactive: '/interactives/tokenizer.html', rich: rich01.en,
      intro: 'A tokenizer maps text to token IDs before a language model sees it. Token budgets constrain context, output, latency, and cost.',
      sections: [
        ['Tokens are model-specific', 'A token may be a word, a word fragment, punctuation, whitespace, or bytes. The same text can have different counts across tokenizers. Use the exact tokenizer and chat template paired with the model revision.'],
        ['Budget the whole request', 'Count system instructions, conversation history, tool schemas, retrieved passages, user input, and reserved output. If the total exceeds the context window, choose an explicit truncation or summarization policy.'],
        ['Operational checks', 'Pin model and tokenizer revisions. Test multilingual text, code, emoji, special tokens, and truncation direction. Measure counts with the real tokenizer; character-based estimates are planning aids only.'],
      ],
      checks: [['Can two models assign different token counts to the same sentence?', 'Yes. Vocabulary, normalization, and segmentation rules differ by tokenizer.'], ['What must fit in the context window?', 'The complete serialized request plus the output tokens reserved for generation.']],
      exercise: ['Estimate a 4,000-character prompt with the approximation tool.', 'Measure it with the intended model tokenizer.', 'Explain the difference and reserve output headroom.'],
      guide: 'Demonstrate one English sentence, one French sentence, and one code sample. Do not present the approximation as an exact tokenizer.',
    },
    {
      title: 'CPU vs GPU and quantization', interactive: '/interactives/cpu-gpu.html', interactive2: '/interactives/quantization.html', rich: rich02.en,
      intro: 'Hardware fit depends on workload shape. Quantization can reduce model-weight memory, but compatibility, latency, and task quality still require measurement.',
      sections: [
        ['CPU and GPU roles', 'CPUs excel at general control flow, preprocessing, and modest workloads. GPUs expose many parallel arithmetic units and high memory bandwidth for dense tensor operations. Prefill is highly parallel; autoregressive decode remains sequential across token positions.'],
        ['Memory estimate', 'A first weight-memory estimate is parameters × bits per weight ÷ 8. It excludes KV cache, activations, allocator overhead, runtime buffers, metadata, and sometimes unquantized layers.'],
        ['Quantization release gate', 'Compare the quantized candidate with a higher-precision baseline on representative tasks. Record quality, time to first token, inter-token latency, throughput, peak memory, hardware, runtime, and artifact hash.'],
      ],
      checks: [['Does a smaller model file guarantee lower latency?', 'No. Kernel support, dequantization, workload, and hardware can make a smaller artifact slower.'], ['Does weight quantization automatically shrink KV cache?', 'No. KV-cache precision and weight precision are separate choices.']],
      exercise: ['Estimate weights for a 7B model at 16, 8, and 4 bits.', 'Choose CPU and GPU benchmark cases at concurrency 1 and 8.', 'Define a quality rollback threshold before testing.'],
      guide: 'Keep workload, prompts, runtime, and quality rubric fixed while comparing hardware or precision. Separate estimates from measured resident memory.',
    },
    {
      title: 'KV-cache sizing and optimization', interactive: '/interactives/kv-cache.html', rich: rich03.en,
      intro: 'The key-value cache stores attention state for tokens already processed. It speeds decoding but grows with context and concurrent sequences.',
      sections: [
        ['Sizing model', 'A common decoder-only estimate is 2 × layers × KV heads × head dimension × cached tokens × bytes per element. Multiply by active sequences when caches are independent. Architectures and runtimes vary.'],
        ['Optimization levers', 'Bound context, batch requests deliberately, use grouped-query or multi-query attention when the model supports it, page cache blocks, reuse verified shared prefixes, and evaluate lower cache precision separately from weight quantization.'],
        ['Measure the service', 'Track time to first token, inter-token latency, output throughput, cache occupancy, eviction/recompute rate, and p50/p95 latency at realistic context distributions and concurrency.'],
      ],
      checks: [['What happens to KV memory when active context doubles?', 'Under the simplified linear estimate, it approximately doubles.'], ['Is provider prompt caching identical to a request’s runtime KV cache?', 'No. Provider prefix reuse has provider-specific persistence and eligibility rules.']],
      exercise: ['Estimate cache memory for short and long contexts.', 'Repeat at concurrency 1, 8, and 32.', 'Propose a bounded-context or prefix-reuse experiment and define success metrics.'],
      guide: 'State architecture assumptions before using the formula. Compare the estimate with runtime telemetry and discuss fragmentation and implementation overhead.',
    },
    {
      title: 'Choosing an LLM surface: chat, search, code, and voice', interactive: '/interactives/context-budget.html', interactive2: '/interactives/tokenizer.html', rich: rich04.en,
      intro: 'Consumer LLM products expose the same underlying models through different surfaces. Each surface changes what enters the context window, what the model may call, and what the operator must verify.',
      sections: [
        ['Surfaces are context policies', 'A plain chat turn is a self-contained token stream with a knowledge cutoff. A search surface injects retrieved passages. A code surface injects repository files. A document surface injects an uploaded corpus. Choosing a surface is choosing what occupies the context window, not merely which button to press.'],
        ['Retrieval shifts the failure mode', 'Without retrieval the risk is stale or fabricated recall. With retrieval the risk moves to source quality, passage selection, and unfaithful summarization. Retrieval reduces staleness; it does not remove the need to open the cited source and confirm the claim.'],
        ['Delegated computation and code execution', 'When a surface can execute code, arithmetic and data work leave the token stream and run in an interpreter. This removes mental-arithmetic errors but introduces a new checkable artifact: the emitted program. Read the code, not only the number it printed. Extrapolations beyond the observed data range remain assumptions.'],
        ['Operating cost and persistence', 'Longer context costs more and decodes more slowly, so bound what you paste. Memory, custom instructions, and saved configurations persist state across sessions: they are convenience features and a privacy surface, and they should be reviewed rather than accumulated silently.'],
      ],
      checks: [
        ['Does enabling a search tool make an answer trustworthy?', 'No. It changes the failure mode from stale recall to source and summarization quality. The cited source still has to be opened and checked.'],
        ['Why prefer a code-executing surface for arithmetic?', 'The computation runs in an interpreter instead of being predicted token by token, and it leaves an inspectable program as the artifact to review.'],
        ['What is the cost of pasting a very long document into context?', 'Higher price per turn and slower decoding, since attention and decoding scale with the tokens held in the window.'],
      ],
      exercise: [
        'Take one factual question and answer it on a no-retrieval surface, then on a retrieval surface. Record both answers.',
        'Open every cited source and mark each claim supported, unsupported, or unverifiable.',
        'Run one arithmetic task on a code-executing surface, read the emitted program, and state one assumption that the number alone would have hidden.',
      ],
      guide: 'Demonstrate with a question whose answer changed recently, so the knowledge-cutoff gap is observable rather than asserted. Require learners to open at least one citation and report an unsupported claim. This session is a practitioner survey of product surfaces, not an architecture lesson: keep vendor comparisons descriptive and dated, since consumer features change quickly.',
      attribution: { text: 'Framing informed by Andrej Karpathy, “How I use LLMs” (public lecture). Concepts here are restated and adapted for this course; the original is the authoritative source.', href: 'https://www.youtube.com/watch?v=EWvNQjAaOHw' },
    },
  ],
};
content.fr = [
  { ...content.en[0], rich: rich01.fr, title: 'Tokenizers et budgets de tokens', intro: 'Un tokenizer transforme le texte en identifiants de tokens avant son traitement par le modèle. Les budgets bornent contexte, sortie, latence et coût.', sections: [['Les tokens dépendent du modèle', 'Un token peut être un mot, un fragment, une ponctuation, un espace ou des octets. Utilisez le tokenizer exact et le gabarit de chat associés à la révision du modèle.'], ['Budgéter toute la requête', 'Comptez les instructions système, l’historique, les schémas d’outils, les passages récupérés, la saisie et la sortie réservée. Définissez une politique explicite de troncature ou de résumé.'], ['Contrôles opérationnels', 'Figez les révisions. Testez plusieurs langues, le code, les emoji, les tokens spéciaux et la troncature. Mesurez avec le vrai tokenizer ; l’estimation par caractères reste approximative.']], checks: [['Deux modèles peuvent-ils compter différemment la même phrase ?', 'Oui. Le vocabulaire, la normalisation et la segmentation varient selon le tokenizer.'], ['Que doit contenir la fenêtre de contexte ?', 'La requête sérialisée complète et les tokens réservés à la sortie.']], exercise: ['Estimer une entrée de 4 000 caractères.', 'La mesurer avec le tokenizer du modèle visé.', 'Expliquer l’écart et réserver la sortie.'], guide: 'Comparer une phrase française, une phrase anglaise et du code. Ne jamais présenter l’approximation comme le tokenizer exact.' },
  { ...content.en[1], rich: rich02.fr, title: 'CPU, GPU et quantification', intro: 'Le choix matériel dépend de la forme de la charge. La quantification peut réduire la mémoire des poids, mais compatibilité, latence et qualité doivent être mesurées.', sections: [['Rôles CPU et GPU', 'Le CPU convient au contrôle, au prétraitement et aux charges modestes. Le GPU offre beaucoup d’unités parallèles et une forte bande passante pour les tenseurs. Le prefill est parallèle ; le décodage reste séquentiel entre positions.'], ['Estimation mémoire', 'Une première estimation des poids vaut paramètres × bits par poids ÷ 8. Elle exclut cache KV, activations, surcoût de l’allocateur, buffers et parfois des couches non quantifiées.'], ['Porte de sortie quantifiée', 'Comparer au modèle de référence sur des tâches représentatives. Relever qualité, TTFT, latence inter-token, débit, pic mémoire, matériel, runtime et hash de l’artefact.']], checks: [['Un fichier plus petit garantit-il une latence plus basse ?', 'Non. Kernels, déquantification, charge et matériel peuvent inverser le résultat.'], ['Quantifier les poids réduit-il automatiquement le cache KV ?', 'Non. La précision des poids et celle du cache sont deux choix distincts.']], exercise: ['Estimer les poids d’un modèle 7B en 16, 8 et 4 bits.', 'Définir des cas CPU/GPU à concurrence 1 et 8.', 'Fixer un seuil de retour arrière qualité.'], guide: 'Garder charge, prompts, runtime et grille qualité constants. Séparer estimations et mémoire résidente mesurée.' },
  { ...content.en[2], rich: rich03.fr, title: 'Dimensionnement et optimisation du cache KV', intro: 'Le cache clé-valeur conserve l’état d’attention des tokens déjà traités. Il accélère le décodage mais croît avec le contexte et les séquences concurrentes.', sections: [['Modèle de taille', 'Une estimation courante vaut 2 × couches × têtes KV × dimension de tête × tokens en cache × octets par élément. Multiplier par les séquences actives lorsque les caches sont indépendants.'], ['Leviers d’optimisation', 'Borner le contexte, regrouper les requêtes, utiliser GQA/MQA si le modèle le permet, paginer les blocs, réutiliser les préfixes vérifiés et évaluer séparément une précision de cache réduite.'], ['Mesurer le service', 'Suivre TTFT, latence inter-token, débit, occupation du cache, évictions/recalculs et latences p50/p95 avec des contextes et une concurrence réalistes.']], checks: [['Que devient la mémoire KV si le contexte actif double ?', 'Dans l’estimation linéaire simplifiée, elle double approximativement.'], ['Le prompt caching fournisseur est-il identique au cache KV actif ?', 'Non. La réutilisation de préfixe suit des règles propres au fournisseur.']], exercise: ['Estimer la mémoire pour des contextes courts et longs.', 'Répéter à concurrence 1, 8 et 32.', 'Proposer une expérience de contexte borné ou de préfixe partagé.'], guide: 'Énoncer les hypothèses d’architecture puis comparer avec la télémétrie du runtime, y compris fragmentation et surcoût.' },
];
content.fr.push({ ...content.en[3],
  title: 'Choisir une surface LLM : chat, recherche, code et voix', rich: rich04fr.fr,
  intro: 'Les produits LLM grand public exposent les mêmes modèles à travers des surfaces différentes. Chaque surface modifie ce qui entre dans la fenêtre de contexte, ce que le modèle peut appeler, et ce que l’opérateur doit vérifier.',
  sections: [
    ['Une surface est une politique de contexte', 'Un tour de chat simple est un flux de tokens autonome, borné par la date de coupure des connaissances. Une surface de recherche y injecte des passages récupérés. Une surface de code y injecte des fichiers du dépôt. Une surface documentaire y injecte un corpus déposé. Choisir une surface, c’est choisir ce qui occupe la fenêtre de contexte, pas seulement cliquer sur un bouton.'],
    ['La récupération déplace le mode de défaillance', 'Sans récupération, le risque est un rappel périmé ou fabriqué. Avec récupération, le risque se déplace vers la qualité des sources, la sélection des passages et la fidélité du résumé. La récupération réduit l’obsolescence ; elle ne dispense pas d’ouvrir la source citée et de confirmer l’affirmation.'],
    ['Calcul délégué et exécution de code', 'Quand une surface peut exécuter du code, le calcul et le travail sur données quittent le flux de tokens pour s’exécuter dans un interpréteur. Cela supprime les erreurs de calcul mental mais introduit un nouvel artefact vérifiable : le programme émis. Lisez le code, pas seulement le nombre affiché. Toute extrapolation au-delà des données observées reste une hypothèse.'],
    ['Coût d’exploitation et persistance', 'Un contexte plus long coûte plus cher et décode plus lentement : bornez ce que vous collez. Mémoire, instructions personnalisées et configurations enregistrées persistent entre les sessions : ce sont des commodités autant qu’une surface de confidentialité, à réviser plutôt qu’à accumuler silencieusement.'],
  ],
  checks: [
    ['Activer un outil de recherche rend-il une réponse fiable ?', 'Non. Cela déplace le mode de défaillance du rappel périmé vers la qualité des sources et du résumé. La source citée doit toujours être ouverte et vérifiée.'],
    ['Pourquoi préférer une surface exécutant du code pour un calcul ?', 'Le calcul s’exécute dans un interpréteur au lieu d’être prédit token par token, et il laisse un programme inspectable comme artefact à relire.'],
    ['Quel est le coût de coller un très long document dans le contexte ?', 'Un prix par tour plus élevé et un décodage plus lent, car l’attention et le décodage croissent avec les tokens maintenus dans la fenêtre.'],
  ],
  exercise: [
    'Poser une même question factuelle sur une surface sans récupération, puis sur une surface avec récupération. Consigner les deux réponses.',
    'Ouvrir chaque source citée et marquer chaque affirmation : étayée, non étayée ou invérifiable.',
    'Exécuter un calcul sur une surface exécutant du code, lire le programme émis, et énoncer une hypothèse que le seul nombre aurait masquée.',
  ],
  guide: 'Démontrer avec une question dont la réponse a changé récemment, afin que l’écart lié à la date de coupure soit observable et non asserté. Exiger que les apprenants ouvrent au moins une citation et signalent une affirmation non étayée. Cette session est un panorama praticien des surfaces produit, pas une leçon d’architecture : garder les comparaisons entre fournisseurs descriptives et datées, car ces fonctionnalités évoluent vite.',
  attribution: { text: 'Cadrage inspiré d’Andrej Karpathy, « How I use LLMs » (conférence publique). Les concepts sont ici reformulés et adaptés pour ce cours ; l’original fait autorité.', href: 'https://www.youtube.com/watch?v=EWvNQjAaOHw' },
});

function escapeHtml(value) { return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function shell(locale, index, kind, body, script) {
  const labels = copy[locale]; const item = content[locale][index]; const other = locale === 'en' ? 'fr' : 'en';
  const links = [['course.html', labels.course], ['guide.html', labels.guide], ['exercises.html', labels.exercises], ['quiz.html', labels.quiz], ['slides.html', labels.slides]];
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(item.title)} — ${escapeHtml(kind)}</title><style>${CSS}${item.rich ? RICH_CSS + diagrams.DIAGRAM_CSS : ''}</style></head><body><header><div><nav><a href="/${locale}/">← ${labels.home}</a><a href="/systems/${other}/session-${String(index + 1).padStart(2, '0')}/${kind === labels.course ? 'course.html' : kind === labels.guide ? 'guide.html' : kind === labels.exercises ? 'exercises.html' : kind === labels.quiz ? 'quiz.html' : 'slides.html'}" hreflang="${other}">${labels.other}</a></nav><p>${labels.session} ${index + 1}/4 · ${kind}</p><h1>${escapeHtml(item.title)}</h1><nav>${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</nav></div></header><main>${body}</main><footer>Applied AI · SpawnKit</footer>${script ? `<script>${script}</script>` : ''}</body></html>`;
}
function details(labels, question, answer) { return `<div class="card" data-question><p class="question">${escapeHtml(question)}</p><details class="answer"><summary>${labels.answer}</summary><p>${escapeHtml(answer)}</p></details></div>`; }
function table(rows, head) { return `<table><thead><tr>${head.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`; }
function richCourseOpen(labels, item) {
  if (!item.rich) return '';
  return `<section class="objectives"><h2>${labels.youWillLearn}</h2><p class="kicker">${labels.duration}</p>`
    + `<ul>${item.rich.objectives.map(o => `<li>${escapeHtml(o)}</li>`).join('')}</ul></section>`;
}

function richCourseClose(labels, item) {
  if (!item.rich) return '';
  return `<section class="practise"><h2>${labels.practise}</h2><p>${labels.practiseBody}</p>`
    + `<p><a href="exercises.html">${labels.toLabs}</a> · <a href="quiz.html">${labels.toQuiz}</a></p></section>`;
}

function richGuide(labels, item) {
  if (!item.rich) return '';
  const r = item.rich;
  return `<section><h2>${labels.objectives}</h2><ol>${r.objectives.map(o => `<li>${escapeHtml(o)}</li>`).join('')}</ol></section>`
    + `<section><h2>${labels.materials}</h2><ul>${r.materials.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul></section>`
    + `<section><h2>${labels.timing}</h2>${table(r.timing, r.timingHead)}</section>`
    + `<section><h2>${labels.keyMessages}</h2><ol>${r.keyMessages.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ol></section>`
    + `<section><h2>${labels.pitfalls}</h2>${r.pitfalls.map(([p, fix]) => `<div class="card"><p class="question">${escapeHtml(p)}</p><p>${escapeHtml(fix)}</p></div>`).join('')}</section>`;
}
function richExercises(labels, item) {
  if (!item.rich) return '';
  return item.rich.labs.map(lab => `<section><h2>${escapeHtml(lab.title)}</h2><p><b>${escapeHtml(lab.meta)}</b></p><p>${escapeHtml(lab.brief)}</p>${lab.table ? table(lab.table, lab.tableHead) : ''}${lab.steps ? `<ol>${lab.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>` : ''}<details class="answer"><summary>${labels.solution}</summary><p>${escapeHtml(lab.solution)}</p></details></section>`).join('');
}
function richQuiz(labels, item) {
  if (!item.rich) return '';
  const q = item.rich.quiz;
  return `<section><p>${escapeHtml(item.rich.quizIntro)}</p></section>`
    + `<form id="quiz">`
    + q.map((row, i) => `<div class="card" data-question data-q="${i}" data-correct="${row.correct}"><p class="question">${i + 1}. ${escapeHtml(row.q)}</p><ul class="options">${row.options.map((o, oi) => `<li><label><input type="radio" name="q${i}" value="${oi}"> <span>${String.fromCharCode(65 + oi)}) ${escapeHtml(o)}</span></label></li>`).join('')}</ul><p class="verdict" hidden></p><details class="answer"><summary>${labels.answer}</summary><p><b>${String.fromCharCode(65 + row.correct)}</b> — ${escapeHtml(row.why)}</p></details></div>`).join('')
    + `<p class="quizbar"><button type="button" id="grade" class="button">${labels.grade}</button> <button type="button" id="reset" class="button ghost">${labels.reset}</button></p>`
    + `<p id="score" class="score" hidden aria-live="polite"></p></form>`
    + `<section><h2>${labels.scoring}</h2><p>${escapeHtml(item.rich.scoring)}</p>`
    + `<p><a href="course.html">${labels.course}</a> · <a href="exercises.html">${labels.toLabs}</a></p></section>`;
}
function quizScript(labels) {
  return `(function(){
var form=document.getElementById('quiz');if(!form)return;
var cards=[].slice.call(form.querySelectorAll('[data-q]'));
var score=document.getElementById('score');
function clear(){cards.forEach(function(c){c.classList.remove('right','wrong');var v=c.querySelector('.verdict');v.hidden=true;v.textContent='';});score.hidden=true;}
document.getElementById('grade').addEventListener('click',function(){
  var good=0,missing=0;
  cards.forEach(function(c){
    var picked=c.querySelector('input:checked');
    var v=c.querySelector('.verdict');
    c.classList.remove('right','wrong');
    if(!picked){missing++;v.hidden=false;v.textContent=${JSON.stringify(labels.unanswered)};return;}
    var ok=Number(picked.value)===Number(c.getAttribute('data-correct'));
    if(ok){good++;c.classList.add('right');v.textContent=${JSON.stringify(labels.right)};}
    else{c.classList.add('wrong');v.textContent=${JSON.stringify(labels.wrong)};c.querySelector('details').open=true;}
    v.hidden=false;
  });
  score.hidden=false;
  score.textContent=good+' / '+cards.length+(missing?' — '+missing+' '+${JSON.stringify(labels.unansweredCount)}:'');
});
document.getElementById('reset').addEventListener('click',function(){[].slice.call(form.querySelectorAll('input[type=radio]')).forEach(function(r){r.checked=false;});cards.forEach(function(c){c.querySelector('details').open=false;});clear();});
})();`;
}
function richSlides(labels, item) {
  if (!item.rich) return '';
  return item.rich.slides.map((s, i) => `<section class="slide"><p class="kicker">${i + 1}/${item.rich.slides.length}</p><h2>${escapeHtml(s.title)}</h2>${s.body ? `<p>${escapeHtml(s.body)}</p>` : ''}${s.bullets ? `<ul>${s.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}${s.table ? table(s.table, s.tableHead) : ''}${s.diagram && item.rich.diagrams && item.rich.diagrams[s.diagram] ? diagrams[s.diagram](item.rich.diagrams[s.diagram]) : ''}<details class="answer"><summary>${labels.notes}</summary><p>${escapeHtml(s.notes)}</p></details></section>`).join('');
}
function buildSystems() {
  for (const locale of ['fr', 'en']) for (let index = 0; index < 4; index += 1) {
    const labels = copy[locale]; const item = content[locale][index]; const dir = path.join(SYSTEM_ROOT, locale, `session-${String(index + 1).padStart(2, '0')}`); fs.mkdirSync(dir, { recursive: true });
    const sections = item.sections.map(([title, body]) => `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(body)}</p></section>`).join('');
    const toolHref = (href) => (locale === 'fr' ? href.replace(/\.html$/, '.fr.html') : href);
    const toolLabel = (href) => `${labels.interactive}${TOOL_NAMES[href] ? ` — ${TOOL_NAMES[href][locale]}` : ''}`;
    const toolButtons = `<p><a class="button" href="${toolHref(item.interactive)}">${toolLabel(item.interactive)}</a>${item.interactive2 ? ` <a class="button" href="${toolHref(item.interactive2)}">${toolLabel(item.interactive2)}</a>` : ''}</p>`;
    const tools = `${toolButtons}${item.attribution ? `<section class="caveat"><p>${escapeHtml(item.attribution.text)} <a href="${item.attribution.href}" rel="noopener noreferrer" target="_blank">${escapeHtml(item.attribution.href)}</a></p></section>` : ''}`;
    fs.writeFileSync(path.join(dir, 'course.html'), shell(locale, index, labels.course, `<p>${escapeHtml(item.intro)}</p>${item.rich && item.rich.diagrams && item.rich.hero ? diagrams[item.rich.hero](item.rich.diagrams[item.rich.hero]) : ''}${richCourseOpen(labels, item)}${sections}${tools}<h2>${labels.quick}</h2>${item.checks.map(check => details(labels, ...check)).join('')}${richCourseClose(labels, item)}`));
    fs.writeFileSync(path.join(dir, 'guide.html'), shell(locale, index, labels.guide, item.rich ? richGuide(labels, item) : `<section><h2>${labels.assumptions}</h2><p>${escapeHtml(item.guide)}</p><h2>60 min</h2><ol><li>10 min — framing</li><li>20 min — concepts</li><li>20 min — measured activity</li><li>10 min — review</li></ol></section>`));
    fs.writeFileSync(path.join(dir, 'exercises.html'), shell(locale, index, labels.exercises, item.rich ? `${richExercises(labels, item)}${toolButtons}` : `<section><ol>${item.exercise.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol><details class="answer"><summary>${labels.answer}</summary><p>${escapeHtml(item.checks.map(check => check[1]).join(' '))}</p></details></section>`));
    fs.writeFileSync(path.join(dir, 'quiz.html'), shell(locale, index, labels.quiz, item.rich ? richQuiz(labels, item) : item.checks.concat([[locale === 'en' ? 'What evidence closes this lesson?' : 'Quelle preuve clôt cette leçon ?', locale === 'en' ? 'A measured result with assumptions, exact revisions, and a quality check.' : 'Un résultat mesuré avec hypothèses, révisions exactes et contrôle qualité.']]).map(check => details(labels, ...check)).join(''), item.rich ? quizScript(labels) : ''));
    fs.writeFileSync(path.join(dir, 'slides.html'), shell(locale, index, labels.slides, item.rich ? richSlides(labels, item) : `<section><h2>${escapeHtml(item.intro)}</h2></section>${item.sections.map(([title, body]) => `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(body)}</p></section>`).join('')}<section class="caveat"><h2>${labels.caveat}</h2><p>${escapeHtml(item.guide)}</p></section>`));
  }
}

const interactiveData = {
  tokenizer: { title: 'Tokenizer approximation', controls: '<label>Text<textarea id="text" rows="5">Language models split text into tokens.</textarea></label>', formula: 'rough tokens ≈ characters ÷ 4 (English prose planning heuristic)', script: `const t=document.querySelector('#text').value;const chips=t.match(/\\w+|[^\\w\\s]/gu)||[];document.querySelector('#result').innerHTML='<b>'+chips.length+' rough pieces</b><div class="chips">'+chips.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><p>Character heuristic: ≈ '+round(t.length/4,0)+' tokens.</p>';` },
  'cpu-gpu': { title: 'CPU/GPU workload comparison', controls: '<label>Parallel work items <input id="items" type="range" min="1" max="1024" value="128"></label><label>Branching <select id="branch"><option value="low">Low</option><option value="high">High</option></select></label>', formula: 'illustrative parallel utilization = min(work items ÷ assumed lanes, 1)', script: `const n=+document.querySelector('#items').value,b=document.querySelector('#branch').value;const cpu=Math.min(n/16,1)*(b==='high'?1:.75),gpu=Math.min(n/512,1)*(b==='high'?.35:1);document.querySelector('#result').innerHTML='<b>Illustrative fit, not a benchmark</b><p>CPU utilization index '+round(cpu*100,0)+'%; GPU '+round(gpu*100,0)+'%.</p><p>'+(gpu>cpu?'This regular parallel shape favors GPU evaluation.':'This small or branch-heavy shape favors CPU evaluation.')+'</p>';` },
  quantization: { title: 'Quantization memory estimate', controls: '<label>Parameters (billions) <input id="params" type="number" min="0.1" max="1000" step="0.1" value="7"></label><label>Bits per weight <select id="bits"><option>16</option><option>8</option><option selected>4</option></select></label>', formula: 'weight bytes ≈ parameters × bits per weight ÷ 8', script: `const p=+document.querySelector('#params').value,b=+document.querySelector('#bits').value,m=p*b/8;document.querySelector('#result').innerHTML='<b>Approximate weight payload: '+round(m,1)+' GB (decimal)</b><p>Relative precision-risk indicator: '+(b>=16?'baseline':b>=8?'moderate validation':'strong validation required')+'.</p>';` },
  'kv-cache': { title: 'KV-cache sizing estimate', controls: '<label>Layers <input id="layers" type="number" value="32" min="1"></label><label>KV heads <input id="heads" type="number" value="8" min="1"></label><label>Head dimension <input id="dim" type="number" value="128" min="1"></label><label>Context tokens <input id="tokens" type="number" value="4096" min="1"></label><label>Concurrent sequences <input id="seq" type="number" value="8" min="1"></label><label>Bytes/element <select id="bytes"><option>2</option><option>1</option></select></label><label><input id="reuse" type="checkbox"> Assume 50% prefix reuse</label>', formula: 'bytes ≈ 2 × layers × KV heads × head dimension × cached tokens × bytes/element × sequences', script: `const v=id=>+document.querySelector('#'+id).value;let bytes=2*v('layers')*v('heads')*v('dim')*v('tokens')*v('bytes')*v('seq');if(document.querySelector('#reuse').checked)bytes*=.5;document.querySelector('#result').innerHTML='<b>Approximate KV memory: '+round(bytes/1073741824,2)+' GiB</b><p>Prefix reuse is modeled as an idealized 50% reduction.</p>';` },
  'context-budget': {
    title: 'Context budget planner',
    titleFr: 'Planificateur de budget de contexte',
    controls: '<label>Context window (tokens) <input id="win" type="number" value="8192" min="256" step="256"></label><label>System prompt <input id="sys" type="number" value="400" min="0"></label><label>Tool schemas <input id="tools" type="number" value="600" min="0"></label><label>Conversation history <input id="hist" type="number" value="1500" min="0"></label><label>Retrieved passages <input id="rag" type="number" value="2000" min="0"></label><label>User question <input id="user" type="number" value="150" min="0"></label><label>Reserved for the answer <input id="out" type="number" value="800" min="0"></label>',
    formula: 'headroom = context window − (system + tools + history + retrieved + question + reserved output)',
    script: `const v=id=>+document.querySelector('#'+id).value;const win=v('win');const parts=[['System prompt',v('sys')],['Tool schemas',v('tools')],['History',v('hist')],['Retrieved',v('rag')],['Question',v('user')],['Reserved output',v('out')]];const used=parts.reduce((a,b)=>a+b[1],0);const left=win-used;const pct=Math.min(used/win*100,100);document.querySelector('#result').innerHTML='<b>'+(left>=0?'Fits: '+left+' tokens of headroom':'Over budget by '+(-left)+' tokens')+'</b><p>'+used+' of '+win+' tokens committed ('+round(pct,0)+'%).</p><div class="bar"><span style="width:'+round(pct,1)+'%;background:'+(left>=0?'#1b7f5a':'#b03a2e')+'"></span></div><table><thead><tr><th>Part</th><th>Tokens</th><th>Share</th></tr></thead><tbody>'+parts.map(p=>'<tr><td>'+p[0]+'</td><td>'+p[1]+'</td><td>'+round(p[1]/win*100,1)+'%</td></tr>').join('')+'</tbody></table><p>'+(left<0?'Cut the largest movable part first: retrieved passages and history are usually the only ones you control per request.':'Headroom absorbs a longer question or an extra retrieved passage.')+'</p>';`,
  },
};
const INTERACTIVE_FR = {
  tokenizer: {
    title: 'Approximation de tokenizer',
    controls: '<label>Texte<textarea id="text" rows="5">Les modèles de langue découpent le texte en tokens.</textarea></label>',
    formula: 'tokens approximatifs ≈ caractères ÷ 4 (heuristique de planification, prose anglaise)',
  },
  'cpu-gpu': {
    title: 'Comparaison de charge CPU/GPU',
    controls: '<label>Éléments de travail parallèles <input id="items" type="range" min="1" max="1024" value="128"></label><label>Branchements <select id="branch"><option value="low">Faibles</option><option value="high">Élevés</option></select></label>',
    formula: 'utilisation parallèle illustrative = min(éléments ÷ voies supposées, 1)',
  },
  quantization: {
    title: 'Estimation mémoire de quantification',
    controls: '<label>Paramètres (milliards) <input id="params" type="number" min="0.1" max="1000" step="0.1" value="7"></label><label>Bits par poids <select id="bits"><option>16</option><option>8</option><option selected>4</option></select></label>',
    formula: 'octets des poids ≈ paramètres × bits par poids ÷ 8',
  },
  'kv-cache': {
    title: 'Estimation de taille du cache KV',
    controls: '<label>Couches <input id="layers" type="number" value="32" min="1"></label><label>Têtes KV <input id="heads" type="number" value="8" min="1"></label><label>Dimension de tête <input id="dim" type="number" value="128" min="1"></label><label>Tokens de contexte <input id="tokens" type="number" value="4096" min="1"></label><label>Séquences simultanées <input id="seq" type="number" value="8" min="1"></label><label>Octets/élément <select id="bytes"><option>2</option><option>1</option></select></label><label><input id="reuse" type="checkbox"> Supposer 50 % de réutilisation de préfixe</label>',
    formula: 'octets ≈ 2 × couches × têtes KV × dimension de tête × tokens en cache × octets/élément × séquences',
  },
  'context-budget': {
    title: 'Planificateur de budget de contexte',
    controls: '<label>Fenêtre de contexte (tokens) <input id="win" type="number" value="8192" min="256" step="256"></label><label>Invite système <input id="sys" type="number" value="400" min="0"></label><label>Schémas d’outils <input id="tools" type="number" value="600" min="0"></label><label>Historique de conversation <input id="hist" type="number" value="1500" min="0"></label><label>Passages récupérés <input id="rag" type="number" value="2000" min="0"></label><label>Question utilisateur <input id="user" type="number" value="150" min="0"></label><label>Réservé pour la réponse <input id="out" type="number" value="800" min="0"></label>',
    formula: 'marge = fenêtre de contexte − (système + outils + historique + passages + question + sortie réservée)',
  },
};

const SCRIPT_FR = {
  tokenizer: `const t=document.querySelector('#text').value;const chips=t.match(/\\w+|[^\\w\\s]/gu)||[];document.querySelector('#result').innerHTML='<b>'+chips.length+' fragments approximatifs</b><div class="chips">'+chips.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><p>Heuristique par caractères : ≈ '+round(t.length/4,0)+' tokens.</p>';`,
  'cpu-gpu': `const n=+document.querySelector('#items').value,b=document.querySelector('#branch').value;const cpu=Math.min(n/16,1)*(b==='high'?1:.75),gpu=Math.min(n/512,1)*(b==='high'?.35:1);document.querySelector('#result').innerHTML='<b>Ordre de grandeur illustratif, pas un benchmark</b><p>Indice d’utilisation CPU '+round(cpu*100,0)+' % ; GPU '+round(gpu*100,0)+' %.</p><p>'+(gpu>cpu?'Cette forme parallèle régulière favorise une évaluation GPU.':'Cette forme petite ou riche en branchements favorise une évaluation CPU.')+'</p>';`,
  quantization: `const p=+document.querySelector('#params').value,b=+document.querySelector('#bits').value,m=p*b/8;document.querySelector('#result').innerHTML='<b>Charge approximative des poids : '+round(m,1)+' Go (décimal)</b><p>Indicateur relatif de risque de précision : '+(b>=16?'référence':b>=8?'validation modérée':'validation approfondie requise')+'.</p>';`,
  'kv-cache': `const v=id=>+document.querySelector('#'+id).value;let bytes=2*v('layers')*v('heads')*v('dim')*v('tokens')*v('bytes')*v('seq');if(document.querySelector('#reuse').checked)bytes*=.5;document.querySelector('#result').innerHTML='<b>Mémoire KV approximative : '+round(bytes/1073741824,2)+' Gio</b><p>La réutilisation de préfixe est modélisée par une réduction idéalisée de 50 %.</p>';`,
  'context-budget': `const v=id=>+document.querySelector('#'+id).value;const win=v('win');const parts=[['Invite système',v('sys')],['Schémas d’outils',v('tools')],['Historique',v('hist')],['Passages récupérés',v('rag')],['Question',v('user')],['Sortie réservée',v('out')]];const used=parts.reduce((a,b)=>a+b[1],0);const left=win-used;const pct=Math.min(used/win*100,100);document.querySelector('#result').innerHTML='<b>'+(left>=0?'Tient : '+left+' tokens de marge':'Dépassement de '+(-left)+' tokens')+'</b><p>'+used+' tokens engagés sur '+win+' ('+round(pct,0)+' %).</p><div class="bar"><span style="width:'+round(pct,1)+'%;background:'+(left>=0?'#1b7f5a':'#b03a2e')+'"></span></div><table><thead><tr><th>Élément</th><th>Tokens</th><th>Part</th></tr></thead><tbody>'+parts.map(p=>'<tr><td>'+p[0]+'</td><td>'+p[1]+'</td><td>'+round(p[1]/win*100,1)+' %</td></tr>').join('')+'</tbody></table><p>'+(left<0?'Coupez d’abord la plus grande partie mobile : les passages récupérés et l’historique sont généralement les seuls que vous contrôlez par requête.':'La marge absorbe une question plus longue ou un passage récupéré supplémentaire.')+'</p>';`,
};

function buildInteractives() {
  fs.mkdirSync(INTERACTIVE_ROOT, { recursive: true });
  const chrome = {
    en: { back: '← Course', otherHref: '/fr/', other: 'Cours français', tagline: 'Dependency-free planning aid · keyboard accessible · responsive', assumptions: 'Assumptions', formula: 'Formula', caveat: 'Approximation only. Real tokenizers, kernels, architectures, runtimes, cache sharing, metadata, fragmentation, and quality vary. Measure the exact target system; do not use this estimate as a capacity or quality guarantee.', switchTo: 'Français' },
    fr: { back: '← Cours', otherHref: '/en/', other: 'English course', tagline: 'Aide au dimensionnement sans dépendance · accessible au clavier · responsive', assumptions: 'Hypothèses', formula: 'Formule', caveat: 'Approximation uniquement. Les tokenizers, noyaux, architectures, runtimes, partages de cache, métadonnées, fragmentations et niveaux de qualité réels varient. Mesurez le système cible exact ; n’utilisez pas cette estimation comme garantie de capacité ou de qualité.', switchTo: 'English' },
  };
  for (const [slug, spec] of Object.entries(interactiveData)) {
    for (const locale of ['en', 'fr']) {
      const fr = INTERACTIVE_FR[slug];
      const isFr = locale === 'fr' && fr;
      const title = isFr ? fr.title : spec.title;
      const controls = isFr ? fr.controls : spec.controls;
      const formula = isFr ? fr.formula : spec.formula;
      const script = isFr && SCRIPT_FR[slug] ? SCRIPT_FR[slug] : spec.script;
      const c = chrome[locale];
      const alt = locale === 'en' ? `${slug}.fr.html` : `${slug}.html`;
      const page = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>${CSS}label{display:block;font-weight:750;margin:1rem 0}input,select,textarea{display:block;width:100%;max-width:38rem;margin-top:.35rem;padding:.65rem;font:inherit}.chips{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.7rem}.chips span{background:var(--mint);padding:.2rem .45rem;border-radius:.4rem}.bar{background:var(--mint);border-radius:.4rem;height:1.1rem;overflow:hidden;margin:.6rem 0;max-width:38rem}.bar span{display:block;height:100%}table{width:100%;max-width:38rem;border-collapse:collapse;margin:1rem 0}th,td{border:1px solid var(--line);padding:.4rem .55rem;text-align:left}th{background:var(--mint)}</style></head><body><header><div><nav><a href="/${locale}/">${c.back}</a><a href="${alt}" hreflang="${locale === 'en' ? 'fr' : 'en'}">${c.switchTo}</a></nav><h1>${title}</h1><p>${c.tagline}</p></div></header><main><section>${controls}</section><section id="result" aria-live="polite"></section><section><h2>${c.assumptions}</h2><p class="formula">${c.formula} : ${formula}</p><p class="caveat">${c.caveat}</p></section></main><script>const round=(n,d)=>Number(n).toFixed(d);const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));function update(){${script}}document.querySelectorAll('input,select,textarea').forEach(el=>el.addEventListener('input',update));update();</script></body></html>`;
      fs.writeFileSync(path.join(INTERACTIVE_ROOT, locale === 'en' ? `${slug}.html` : `${slug}.fr.html`), page);
    }
  }
}
buildSystems();
buildInteractives();
console.log(`Generated 40 systems supports and ${Object.keys(interactiveData).length} interactives.`);
