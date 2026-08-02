const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname, '..');
const preview = path.join(root, 'fusion-preview', 'wave-1');
const sessions = ['beginner-01','beginner-02','beginner-03','intermediate-01'];
const languages = ['en','fr'];
const supports = ['course','guide','exercises','quiz','slides'];
const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const strip = html => html.replace(/<style>[\s\S]*?<\/style>/g,' ').replace(/<script>[\s\S]*?<\/script>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/gi,' ').replace(/\s+/g,' ').toLowerCase();
const supportText = (lang,id,support) => strip(read(preview,lang,id,`${support}.html`));
const sectionBodies = (html, cls) => [...html.matchAll(new RegExp(`<section[^>]*class="[^"]*${cls}[^"]*"[^>]*>([\\s\\S]*?)<\\/section>`,'g'))].map(m=>strip(m[1]));
const hash = value => crypto.createHash('sha256').update(value).digest('hex');

const concepts = {
 'beginner-01': [/operational|opérationnel/,/model|modèle/,/assistant/,/agent/,/robot/,/rule|règle/,/machine learning|apprentissage automatique/,/hybrid|hybride/,/ground|ancrage/,/fluen|fluid/,/sentien/],
 'beginner-02': [/raw crawl|crawl brut/,/extract/,/filter|filtr/,/dedup|dédup/,/provenance/,/composition|mixture|mélange/,/contamin/,/leakage|fuite/,/pre-training|pré-entraînement/,/post-training|post-entraînement/,/inference|inférence/,/markov/,/transformer/,/context/,/token/,/document/,/tb/],
 'beginner-03': [/token/,/identifi|\bids?\b/,/embedding/,/contextual|contextuel/,/distribution/,/static|statique/,/polysem|polysém|bank|grue/,/attention/,/retrieval|recherche/,/truth|vérité/],
 'intermediate-01': [/residual|résidu/,/normalization|normalisation/,/self-attention|auto-attention/,/feed-forward/,/loss|perte/,/backprop|rétroprop/,/update|mise à jour/,/inference|inférence/,/kv cache|cache kv/,/scal|échelle/,/memori|mémori/,/generalization|généralisation/,/raw crawl|crawl brut/,/token/,/document/,/tb/]
};

test('contains exactly 40 generated bilingual support artifacts', () => {
 let count=0;
 for(const lang of languages) for(const id of sessions) for(const support of supports){
  const file=path.join(preview,lang,id,`${support}.html`); assert.ok(fs.existsSync(file),file); count++;
  const html=read(file); assert.match(html,/data-preview-only="true"/); assert.match(html,/AI draft|Brouillon IA/);
  for(const step of ['hook','analogy','mechanism','why','boundary','worked','challenge','feedback','transfer','recap']) assert.match(html,new RegExp(`data-step="${step}"`),`${file} lacks structured ${step}`);
 }
 assert.equal(count,40);
});

test('every support teaches its session concept set semantically', () => {
 for(const lang of languages) for(const id of sessions) for(const support of supports){
  const body=supportText(lang,id,support);
  for(const re of concepts[id]) assert.match(body,re,`${lang}/${id}/${support} lacks ${re}`);
  assert.doesNotMatch(body,/44t filtered web data|60% (?:is|est) english/i);
 }
});

test('quizzes are genuinely distinct, session-specific, and option-feedback complete', () => {
 for(const lang of languages){
  const hashes=[];
  for(const id of sessions){
   const html=read(preview,lang,id,'quiz.html');
   const questions=sectionBodies(html,'question');
   assert.ok(questions.length>=5,`${lang}/${id} has ${questions.length} questions`);
   hashes.push(hash(questions.join('|')));
   for(const [i,q] of questions.entries()){
    const optionCount=(q.match(/correct|distractor|distracteur/g)||[]).length;
    assert.ok(optionCount>=4,`${lang}/${id} Q${i+1} lacks option-specific feedback`);
   }
   for(const re of concepts[id]) assert.match(questions.join(' '),re,`${lang}/${id} questions lack ${re}`);
  }
  assert.equal(new Set(hashes).size,4,`${lang} quiz bodies are not distinct`);
 }
});

test('B2 Markov/local-neighbor contrast appears in all five supports with example, challenge, feedback, and boundary', () => {
 for(const lang of languages) for(const support of supports){
  const body=supportText(lang,'beginner-02',support);
  assert.match(body,/markov/); assert.match(body,/local|neighbor|voisin/); assert.match(body,/long-range|longer|distant|lointain/); assert.match(body,/transformer/);
  assert.match(body,/worked example|exemple guidé/); assert.match(body,/challenge|défi/); assert.match(body,/feedback|retour explicatif/); assert.match(body,/boundary|limite de l’analogie/);
 }
});

test('visual mapping is correct and reusable assets are accessible', () => {
 const mapping={'beginner-01':'operational-distinctions.svg','beginner-02':'fog-constellation.svg','beginner-03':'embedding-context.svg','intermediate-01':'transformer-flow.svg'};
 for(const lang of languages) for(const [id,asset] of Object.entries(mapping)) for(const support of supports){
  const html=read(preview,lang,id,`${support}.html`); assert.ok(html.includes(`../../assets/${asset}`),`${lang}/${id}/${support} wrong visual`);
 }
 for(const asset of ['operational-distinctions.svg','data-refinery.svg','fog-constellation.svg','embedding-context.svg','transformer-flow.svg']){
  const svg=read(preview,'assets',asset); assert.match(svg,/<title(?:\s[^>]*)?>/); assert.match(svg,/<desc(?:\s[^>]*)?>/);
 }
});

test('guides have session-specific pedagogy and no untranslated mechanism phrase', () => {
 for(const lang of languages){
  const guideHashes=[];
  for(const id of sessions){
   const body=supportText(lang,id,'guide'); guideHashes.push(hash(body));
   for(const re of [/misconception|idées fausses/,/checks for understanding|vérifications de compréhension/,/expected learner questions|questions attendues/,/differentiation|différenciation/,/rubric|grille/,/120 minutes/]) assert.match(body,re);
   if(id!=='beginner-02'&&id!=='intermediate-01') assert.doesNotMatch(body,/label stage and unit|étiqueter étape.et.unité/);
  }
  assert.equal(new Set(guideHashes).size,4);
 }
 for(const id of sessions) assert.doesNotMatch(read(preview,'fr',id,'guide.html'),/Mécanisme with|with visual|Speaker note|Worked diagnosis/);
});

test('exercise blocks and dedicated answer keys differ by session', () => {
 for(const lang of languages){
  const third=[];
  for(const id of sessions){
   const html=read(preview,lang,id,'exercises.html'); const ex=sectionBodies(html,'exercise');
   assert.equal(ex.length,3); assert.match(ex.join(' '),/dedicated answer key|corrigé dédié/); third.push(hash(ex[2]));
   for(const re of concepts[id].slice(0,6)) assert.match(ex.join(' '),re,`${lang}/${id} exercises lack ${re}`);
  }
  assert.equal(new Set(third).size,4,`${lang} Exercise 3 blocks repeat`);
 }
});

test('French B3 uses grue and translation choice rather than false banque river polysemy', () => {
 for(const support of supports){
  const body=supportText('fr','beginner-03',support);
  assert.match(body,/grue/); assert.match(body,/oiseau/); assert.match(body,/machine/); assert.match(body,/bank/); assert.match(body,/banque/); assert.match(body,/rive/);
  assert.doesNotMatch(body,/(?:banque (?:signifie|désigne|veut dire).{0,40}(?:rive|bord de rivière))|(?:(?:rive|bord de rivière).{0,40}(?:est un sens|est le sens).{0,20}banque)/);
 }
 const en=supportText('en','beginner-03','course'); assert.match(en,/cross-language|translation/);
});

test('interactive is semantically bilingual, explicit-DOM, accessible, and dependency-free', () => {
 const html=read(preview,'interactive','context-lab.html');
 for(const token of ['Context representation lab','Laboratoire de représentation contextuelle','Wetland: wings','Marais : ailes','Building site: load','Chantier : charge','Select a context','Choisissez un contexte','Static fallback','Solution statique','aria-live="polite"','<noscript>','@media(max-width:390px)','@media(prefers-reduced-motion:reduce)','touch-action']) assert.ok(html.includes(token),`interactive lacks ${token}`);
 assert.match(html,/getElementById\('languageButton'\)/); assert.match(html,/getElementById\('birdButton'\)/); assert.match(html,/addEventListener\('click'/);
 assert.doesNotMatch(html,/<script[^>]+src=|https?:\/\/.*\.js|\sonclick\s*=/);
 for(const id of ['languageButton','birdButton','machineButton','status']) assert.match(html,new RegExp(`const ${id}=document\\.getElementById\\('${id}'\\)`));
});

test('citations are relevant: full factual set only where corpus facts are taught', () => {
 const ids=['2406.17557','2506.20920','2407.21783','2307.09288'];
 for(const lang of languages) for(const id of sessions) for(const support of supports){
  const html=read(preview,lang,id,`${support}.html`);
  if(id==='beginner-02'||id==='intermediate-01') for(const source of ids) assert.ok(html.includes(source),`${lang}/${id}/${support} lacks ${source}`);
  else { for(const source of ids) assert.ok(!html.includes(source),`${lang}/${id}/${support} has padded ${source}`); assert.match(strip(html),/no corpus.statistic is needed|aucune statistique de corpus n.est nécessaire/); }
 }
});

test('deterministic semantic audit passes with 40 artifacts', () => {
 const audit=require('../scripts/audit-fusion-wave1.js'); const result=audit.auditWave1(root);
 assert.equal(result.artifacts,40); assert.equal(result.errors.length,0,result.errors.join('\n'));
});
